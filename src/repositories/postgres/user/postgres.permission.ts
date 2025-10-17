import { type Executor, db } from '@/integrations/drizzle/db';
import {
	permissions,
	rolePermissions,
} from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function getPermissionsByRoleId(
	roleId: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(permissions)
			.leftJoin(
				rolePermissions,
				eq(rolePermissions.permissionId, permissions.id),
			)
			.where(eq(rolePermissions.roleId, roleId))
			.orderBy(asc(permissions.label));
		return result.map((row) => row.permissions);
	} catch (e) {
		throw wrapError(e, 'permissionPostgresRepository.getPermissionsByRoleId');
	}
}

export async function getPermissionList(
	pageInfo: any,
	executor: Executor = db,
) {
	try {
		const limit = pageInfo.pageSize;
		const offset = (pageInfo.page - 1) * pageInfo.pageSize;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(permissions.id)];
				case 'label':
					return [sortDirection(permissions.label)];
				case 'resource':
					return [sortDirection(permissions.resource)];
				case 'action':
					return [sortDirection(permissions.action)];
				default:
					return [sortDirection(permissions.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.group) {
			baseWhere.push(eq(permissions.resource, pageInfo.group));
		}

		if (pageInfo.search) {
			baseWhere.push(or(ilike(permissions.label, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(permissions)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: permissions.id,
				label: permissions.label,
				resource: permissions.resource,
				action: permissions.action,
			})
			.from(permissions)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			permissions: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'permissionPostgresRepository.getPermissionList');
	}
}
