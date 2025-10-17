import { type Executor, db } from '@/integrations/drizzle/db';
import { roles, userRoles, users } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createUser(user: any, executor: Executor = db) {
	try {
		const result = await executor
			.insert(users)
			.values(user)
			.returning({ id: users.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'userPostgresRepository.createUser');
	}
}

export async function getUserById(userId: number, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(users)
			.where(eq(users.id, userId))
			.limit(1);
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'userPostgresRepository.getUserByUserId');
	}
}

export async function getUserByUsername(
	username: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(users)
			.where(eq(users.username, username))
			.limit(1);
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'userPostgresRepository.getUserByUsername');
	}
}

export async function getUserByEmail(email: string, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(users)
			.where(eq(users.email, email))
			.limit(1);
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'userPostgresRepository.getUserByEmail');
	}
}

export async function getUserList(pageInfo: any, executor: Executor = db) {
	try {
		const limit = pageInfo.pageSize;
		const offset =
			pageInfo.pageSize > 0 ? (pageInfo.page - 1) * pageInfo.pageSize : 0;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(users.id)];
				case 'username':
					return [sortDirection(users.username)];
				case 'name':
					return [sortDirection(users.firstName), sortDirection(users.lastName)];
				case 'roleName':
					return [sortDirection(roles.name)];
				case 'email':
					return [sortDirection(users.email)];
				case 'isActive':
					return [sortDirection(users.isActive)];
				default:
					return [sortDirection(users.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.isActive === true || pageInfo.isActive === false) {
			baseWhere.push(eq(users.isActive, pageInfo.isActive));
		}

		if (pageInfo.roleId) {
			baseWhere.push(eq(userRoles.roleId, pageInfo.roleId));
		}

		if (pageInfo.search) {
			const searchTerm = `%${pageInfo.search}%`;
			baseWhere.push(
				or(
					ilike(users.username, searchTerm),
					ilike(users.firstName, searchTerm),
					ilike(users.lastName, searchTerm),
				),
			);
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(users)
			.leftJoin(userRoles, eq(users.id, userRoles.userId))
			.leftJoin(roles, eq(userRoles.roleId, roles.id))
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: users.id,
				username: users.username,
				firstName: users.firstName,
				lastName: users.lastName,
				roleId: roles.id,
				roleName: roles.name,
				email: users.email,
				profileImageUrl: users.profileImageUrl,
				isActive: users.isActive,
			})
			.from(users)
			.leftJoin(userRoles, eq(users.id, userRoles.userId))
			.leftJoin(roles, eq(userRoles.roleId, roles.id))
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			users: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'userPostgresRepository.getUserList');
	}
}

export async function updateUserById(
	userId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor.update(users).set(data).where(eq(users.id, userId));
	} catch (e) {
		throw wrapError(e, 'userPostgresRepository.updateUserById');
	}
}

export async function deleteUserById(userId: number, executor: Executor = db) {
	try {
		await executor.delete(users).where(eq(users.id, userId));
	} catch (e) {
		throw wrapError(e, 'userPostgresRepository.deleteUserById');
	}
}

export async function checkDuplicateUsername(
	username: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: users.id })
			.from(users)
			.where(eq(users.username, username))
			.limit(1);
		return result.length > 0;
	} catch (e) {
		throw wrapError(e, 'userPostgresRepository.checkDuplicateUsername');
	}
}
