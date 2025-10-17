import { type Executor, db } from '@/integrations/drizzle/db';
import {
	departments,
	designations,
	payrolls,
} from '@/integrations/drizzle/schemas/hrm';
import { users } from '@/integrations/drizzle/schemas/user';
import { wrapError } from '@/lib/error';
import { asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createPayroll(payroll: any, executor: Executor = db) {
	try {
		const result = await executor
			.insert(payrolls)
			.values(payroll)
			.returning({ id: payrolls.id });

		return result[0].id;
	} catch (e) {
		throw wrapError(e, 'payrollPostgresRepository.createPayroll');
	}
}

export async function getPayrollById(id: number, executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(payrolls)
			.where(eq(payrolls.id, id));

		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'payrollPostgresRepository.getPayrollById');
	}
}

export async function getPayrollList(pageInfo: any, executor: Executor = db) {
	try {
		const limit = pageInfo.pageSize;
		const offset = (pageInfo.page - 1) * pageInfo.pageSize;
		const sortDirection = pageInfo.sortDirection === 'asc' ? asc : desc;

		const sortBy = (() => {
			switch (pageInfo.sortBy) {
				case 'id':
					return [sortDirection(payrolls.id)];
				case 'userId':
					return [sortDirection(payrolls.userId)];
				case 'employee':
					return [sortDirection(users.firstName), sortDirection(users.lastName)];
				case 'referenceNumber':
					return [sortDirection(payrolls.referenceNumber)];
				case 'department':
					return [sortDirection(departments.name)];
				case 'designation':
					return [sortDirection(designations.name)];
				case 'period':
					return [sortDirection(payrolls.period)];
				case 'total':
					return [sortDirection(payrolls.total)];
				case 'grossAmount':
					return [sortDirection(payrolls.grossAmount)];
				case 'paymentStatus':
					return [sortDirection(payrolls.paymentStatus)];
				default:
					return [sortDirection(payrolls.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.search) {
			baseWhere.push(
				or(
					ilike(users.firstName, `%${pageInfo.search}%`),
					ilike(payrolls.referenceNumber, `%${pageInfo.search}%`),
					ilike(payrolls.total, `%${pageInfo.search}%`),
				),
			);
		}
	} catch (e) {
		throw wrapError(e, 'payrollPostgresRepository.getPayrollList');
	}
}
