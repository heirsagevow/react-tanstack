import { type Executor, db } from '@/integrations/drizzle/db';
import { roles, userRoles } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createRole(role: any, executor: Executor = db) {
	try {
		const result = await executor
			.insert(roles)
			.values(role)
			.returning({ id: roles.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'rolePostgresRepository.createRole');
	}
}

export async function getRoleById(id: number, executor: Executor = db) {
	try {
		const result = await executor.select().from(roles).where(eq(roles.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'rolePostgresRepository.getRoleById');
	}
}

export async function getRoleByRoleName(
	roleName: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(roles)
			.where(eq(roles.name, roleName));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'rolePostgresRepository.getRoleByRoleName');
	}
}

export async function getRoleByUserId(userId: number, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(roles)
			.leftJoin(userRoles, eq(userRoles.roleId, roles.id))
			.where(eq(userRoles.userId, userId));
		return result[0]?.roles ?? null;
	} catch (e) {
		throw wrapError(e, 'rolePostgresRepository.getRoleByUserId');
	}
}

export async function getRoleList(pageInfo: any, executor: Executor = db) {
	try {
		const limit = pageInfo.pageSize;
		const offset = (pageInfo.page - 1) * pageInfo.pageSize;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(roles.id)];
				case 'name':
					return [sortDirection(roles.name)];
				case 'description':
					return [sortDirection(roles.description)];
				case 'isServiceStaff':
					return [sortDirection(roles.isServiceStaff)];
				case 'isActive':
					return [sortDirection(roles.isActive)];
				default:
					return [sortDirection(roles.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.isActive === true || pageInfo.isActive === false) {
			baseWhere.push(eq(roles.isActive, pageInfo.isActive));
		}

		if (pageInfo.search) {
			baseWhere.push(or(ilike(roles.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(roles)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: roles.id,
				name: roles.name,
				description: roles.description,
				isServiceStaff: roles.isServiceStaff,
				isActive: roles.isActive,
			})
			.from(roles)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			roles: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'rolePostgresRepository.getRoleList');
	}
}

export async function getRoleOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: roles.name,
				value: roles.id,
			})
			.from(roles)
			.where(eq(roles.isActive, true));
		return result;
	} catch (e) {
		throw wrapError(e, 'rolePostgresRepository.getRoleOptions');
	}
}

export async function updateRoleById(
	roleId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor.update(roles).set(data).where(eq(roles.id, roleId));
	} catch (e) {
		throw wrapError(e, 'rolePostgresRepository.updateRoleById');
	}
}

export async function deleteRoleById(roleId: number, executor: Executor = db) {
	try {
		await executor.delete(roles).where(eq(roles.id, roleId));
	} catch (e) {
		throw wrapError(e, 'rolePostgresRepository.deleteRoleById');
	}
}

export async function checkDuplicateRoleName(
	roleName: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: roles.id })
			.from(roles)
			.where(eq(roles.name, roleName))
			.limit(1);
		return result.length > 0;
	} catch (e) {
		throw wrapError(e, 'rolePostgresRepository.checkDuplicateRoleName');
	}
}
