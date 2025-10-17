import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse } from 'csv-parse/sync';
import { eq, inArray } from 'drizzle-orm';
import { redis } from '../redis';
import { db, pool } from './db';
import * as userSchema from './schemas/user';

const __dirname = dirname(fileURLToPath(import.meta.url));

type Permission = {
	id: number;
	label: string;
	resource: string;
	action: string;
};

type PermissionComparison = {
	toAdd: Permission[];
	toUpdate: Permission[];
	toDelete: Permission[];
	unchanged: Permission[];
};

function loadPermissionsFromCSV(): Permission[] {
	console.log('Loading permissions from CSV...');

	const csvData = parse(
		readFileSync(join(__dirname, 'seeds', 'data', 'permissions.csv')),
		{
			columns: true,
			skip_empty_lines: true,
		},
	);

	return csvData.map((row: Record<string, string>) => ({
		id: Number.parseInt(row.id, 10),
		label: row.label,
		resource: row.resource,
		action: row.action,
	}));
}

async function getCurrentPermissions(): Promise<Permission[]> {
	console.log('Fetching current permissions from database...');

	const currentPermissions = await db
		.select({
			id: userSchema.permissions.id,
			label: userSchema.permissions.label,
			resource: userSchema.permissions.resource,
			action: userSchema.permissions.action,
		})
		.from(userSchema.permissions);

	return currentPermissions;
}

function comparePermissions(
	csvPermissions: Permission[],
	dbPermissions: Permission[],
): PermissionComparison {
	const dbPermissionsMap = new Map(dbPermissions.map((p) => [p.id, p]));
	const csvPermissionsMap = new Map(csvPermissions.map((p) => [p.id, p]));

	const toAdd: Permission[] = [];
	const toUpdate: Permission[] = [];
	const unchanged: Permission[] = [];

	for (const csvPerm of csvPermissions) {
		const dbPerm = dbPermissionsMap.get(csvPerm.id);

		if (!dbPerm) {
			toAdd.push(csvPerm);
		} else {
			const needsUpdate =
				dbPerm.label !== csvPerm.label ||
				dbPerm.resource !== csvPerm.resource ||
				dbPerm.action !== csvPerm.action;

			if (needsUpdate) {
				toUpdate.push(csvPerm);
			} else {
				unchanged.push(csvPerm);
			}
		}
	}

	const toDelete: Permission[] = [];
	for (const dbPerm of dbPermissions) {
		if (!csvPermissionsMap.has(dbPerm.id)) {
			toDelete.push(dbPerm);
		}
	}

	return { toAdd, toUpdate, toDelete, unchanged };
}

async function clearAllSessionRoles(): Promise<void> {
	try {
		console.log('Clearing session-role cache...');

		const keys = await redis.keys('session-role:*');

		if (keys.length > 0) {
			await redis.del(keys);
			console.log(`   • Cleared ${keys.length} session-role entries`);
		}
	} catch (error) {
		console.error('Error clearing session-role cache:', error);
	}
}

async function syncSuperAdminRolePermissions(): Promise<void> {
	try {
		console.log('Syncing superadmin role permissions...');

		const allPermissions = await db
			.select({ id: userSchema.permissions.id })
			.from(userSchema.permissions);

		await db
			.delete(userSchema.rolePermissions)
			.where(eq(userSchema.rolePermissions.roleId, 1));

		if (allPermissions.length > 0) {
			const superAdminRolePermissions = allPermissions.map((permission) => ({
				roleId: 1,
				permissionId: permission.id,
			}));

			await db
				.insert(userSchema.rolePermissions)
				.values(superAdminRolePermissions);

			console.log(
				`   • Assigned ${allPermissions.length} permissions to superadmin`,
			);
		}
	} catch (error) {
		console.error('Error syncing superadmin role permissions:', error);
		throw error;
	}
}

async function applyPermissionChanges(
	comparison: PermissionComparison,
	dryRun = false,
): Promise<void> {
	if (dryRun) {
		console.log('DRY RUN MODE - No changes will be applied');
		return;
	}

	await db.transaction(async (tx) => {
		if (comparison.toAdd.length > 0) {
			console.log(`Adding ${comparison.toAdd.length} permissions...`);
			await tx.insert(userSchema.permissions).values(
				comparison.toAdd.map((p) => ({
					id: p.id,
					label: p.label,
					resource: p.resource,
					action: p.action,
					createdBy: 'system',
				})),
			);
		}

		if (comparison.toUpdate.length > 0) {
			console.log(`Updating ${comparison.toUpdate.length} permissions...`);

			for (const perm of comparison.toUpdate) {
				await tx
					.update(userSchema.permissions)
					.set({
						label: perm.label,
						resource: perm.resource,
						action: perm.action,
						updatedBy: 'system',
						updatedAt: new Date(),
					})
					.where(eq(userSchema.permissions.id, perm.id));
			}
		}

		if (comparison.toDelete.length > 0) {
			console.log(`Deleting ${comparison.toDelete.length} permissions...`);

			const idsToDelete = comparison.toDelete.map((p) => p.id);

			await tx
				.delete(userSchema.rolePermissions)
				.where(inArray(userSchema.rolePermissions.permissionId, idsToDelete));

			await tx
				.delete(userSchema.permissions)
				.where(inArray(userSchema.permissions.id, idsToDelete));
		}
	});
}

function printSummary(comparison: PermissionComparison): void {
	console.log('\nPermission Sync Summary:');
	console.log('─'.repeat(40));
	console.log(`Unchanged: ${comparison.unchanged.length}`);
	console.log(`Added: ${comparison.toAdd.length}`);
	console.log(`Updated: ${comparison.toUpdate.length}`);
	console.log(`Deleted: ${comparison.toDelete.length}`);
	console.log('─'.repeat(40));

	const totalChanges =
		comparison.toAdd.length +
		comparison.toUpdate.length +
		comparison.toDelete.length;
	if (totalChanges === 0) {
		console.log('No changes needed - permissions are already in sync!');
	} else {
		console.log(`Total changes applied: ${totalChanges}`);
	}
}

async function renewPermissions(dryRun = false): Promise<void> {
	try {
		console.log('Starting permission renewal process...\n');

		if (dryRun) {
			console.log('DRY RUN MODE ENABLED - No changes will be applied\n');
		}

		// Load data
		const csvPermissions = loadPermissionsFromCSV();
		const dbPermissions = await getCurrentPermissions();

		console.log(`Found ${csvPermissions.length} permissions in CSV`);
		console.log(`Found ${dbPermissions.length} permissions in database\n`);

		// Compare and identify changes
		const comparison = comparePermissions(csvPermissions, dbPermissions);

		// Show what will be changed
		if (
			comparison.toAdd.length > 0 ||
			comparison.toUpdate.length > 0 ||
			comparison.toDelete.length > 0
		) {
			console.log('Changes detected:');

			if (comparison.toAdd.length > 0) {
				console.log(`\nPermissions to add (${comparison.toAdd.length}):`);
				for (const p of comparison.toAdd) {
					console.log(`   • ${p.label} (${p.resource}.${p.action})`);
				}
			}

			if (comparison.toUpdate.length > 0) {
				console.log(`\nPermissions to update (${comparison.toUpdate.length}):`);
				for (const p of comparison.toUpdate) {
					console.log(`   • ${p.label} (${p.resource}.${p.action})`);
				}
			}

			if (comparison.toDelete.length > 0) {
				console.log(`\nPermissions to delete (${comparison.toDelete.length}):`);
				for (const p of comparison.toDelete) {
					console.log(`   • ${p.label} (${p.resource}.${p.action})`);
				}
			}

			if (!dryRun) {
				console.log('\nApplying changes...');
				await applyPermissionChanges(comparison, dryRun);
			}
		}

		// Always update superadmin permissions and clear cache
		if (!dryRun) {
			console.log('\nUpdating superadmin permissions...');
			await syncSuperAdminRolePermissions();

			console.log('\nClearing session cache...');
			await clearAllSessionRoles();
		} else {
			console.log(
				'\nWould also update superadmin permissions and clear session cache',
			);
		}

		// Print summary
		printSummary(comparison);

		if (dryRun) {
			console.log('\nDRY RUN completed - No changes were applied!');
		} else {
			console.log('\nPermission renewal completed successfully!');
		}
	} catch (error) {
		console.error('Permission renewal failed:', error);
		throw error;
	}
}

async function closeDatabase(): Promise<void> {
	try {
		await pool.end();
		console.log('Database connection closed');
	} catch (error) {
		console.error('Error closing database:', error);
	}

	try {
		await redis.quit();
		console.log('Redis connection closed');
	} catch (error) {
		console.error('Error closing Redis:', error);
	}
} // Export the main function
export { renewPermissions };

// Allow running this script directly
if (import.meta.url === `file://${process.argv[1]}`) {
	const isDryRun =
		process.argv.includes('--dry-run') || process.argv.includes('-d');
	renewPermissions(isDryRun)
		.then(async () => {
			console.log('Completed, cleaning up...');
			await closeDatabase();
			process.exit(0);
		})
		.catch(async (err) => {
			console.error('Failed:', err);
			await closeDatabase();
			process.exit(1);
		});
}
