import { type Executor, db } from '@/integrations/drizzle/db';
import { allowanceDeductions } from '@/integrations/drizzle/schemas/hrm';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, gte, ilike, lte, or } from 'drizzle-orm';

export async function createAllowanceDeduction(
	data: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(allowanceDeductions)
			.values(data)
			.returning({ id: allowanceDeductions.id });
		return result[0]?.id ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'allowanceDeductionPostgresRepository.createAllowanceDeduction',
		);
	}
}

export async function getAllowanceDeductionById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(allowanceDeductions)
			.where(eq(allowanceDeductions.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'allowanceDeductionPostgresRepository.getAllowanceDeductionById',
		);
	}
}

export async function getAllowanceDeductionList(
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
					return [sortDirection(allowanceDeductions.id)];
				case 'description':
					return [sortDirection(allowanceDeductions.description)];
				case 'type':
					return [sortDirection(allowanceDeductions.type)];
				case 'ammountType':
					return [sortDirection(allowanceDeductions.ammountType)];
				case 'ammount':
					return [sortDirection(allowanceDeductions.ammount)];
				case 'applicableDate':
					return [sortDirection(allowanceDeductions.applicableDate)];
				default:
					return [sortDirection(allowanceDeductions.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.type) {
			baseWhere.push(eq(allowanceDeductions.type, pageInfo.type));
		}
		if (pageInfo.ammountType) {
			baseWhere.push(eq(allowanceDeductions.ammountType, pageInfo.ammountType));
		}
		if (pageInfo.startDate && pageInfo.endDate) {
			baseWhere.push(
				and(
					gte(allowanceDeductions.applicableDate, pageInfo.startDate),
					lte(allowanceDeductions.applicableDate, pageInfo.endDate),
				),
			);
		}
		if (pageInfo.search) {
			const searchTerm = `%${pageInfo.search}%`;
			baseWhere.push(
				or(
					ilike(allowanceDeductions.description, searchTerm),
					ilike(allowanceDeductions.type, searchTerm),
				),
			);
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(allowanceDeductions)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: allowanceDeductions.id,
				description: allowanceDeductions.description,
				type: allowanceDeductions.type,
				ammountType: allowanceDeductions.ammountType,
				ammount: allowanceDeductions.ammount,
				applicableDate: allowanceDeductions.applicableDate,
				createdBy: allowanceDeductions.createdBy,
				createdAt: allowanceDeductions.createdAt,
				updatedBy: allowanceDeductions.updatedBy,
				updatedAt: allowanceDeductions.updatedAt,
			})
			.from(allowanceDeductions)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			allowanceDeductions: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(
			e,
			'allowanceDeductionPostgresRepository.getAllowanceDeductionList',
		);
	}
}

export async function updateAllowanceDeductionById(
	id: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(allowanceDeductions)
			.set(data)
			.where(eq(allowanceDeductions.id, id));
	} catch (e) {
		throw wrapError(
			e,
			'allowanceDeductionPostgresRepository.updateAllowanceDeductionById',
		);
	}
}

export async function deleteAllowanceDeductionById(
	id: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(allowanceDeductions)
			.where(eq(allowanceDeductions.id, id));
	} catch (e) {
		throw wrapError(
			e,
			'allowanceDeductionPostgresRepository.deleteAllowanceDeductionById',
		);
	}
}

export async function checkDuplicateAllowanceDeductionDescription(
	description: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(allowanceDeductions)
			.where(and(eq(allowanceDeductions.description, description)));
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'allowanceDeductionPostgresRepository.checkDuplicateAllowanceDeductionDescription',
		);
	}
}
