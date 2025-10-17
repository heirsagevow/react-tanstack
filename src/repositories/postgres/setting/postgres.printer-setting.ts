import { type Executor, db } from '@/integrations/drizzle/db';
import { printerSettings } from '@/integrations/drizzle/schemas/setting';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createPrinterSetting(
	printerSetting: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(printerSettings)
			.values(printerSetting)
			.returning({ id: printerSettings.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'printerSettingPostgresRepository.createPrinterSetting');
	}
}

export async function getPrinterSettingById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(printerSettings)
			.where(eq(printerSettings.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'printerSettingPostgresRepository.getPrinterSettingById');
	}
}

export async function getPrinterSettingList(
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
					return [sortDirection(printerSettings.id)];
				case 'name':
					return [sortDirection(printerSettings.name)];
				case 'connectionType':
					return [sortDirection(printerSettings.connectionType)];
				case 'capabilityProfile':
					return [sortDirection(printerSettings.capabilityProfile)];
				case 'charactersPerLine':
					return [sortDirection(printerSettings.charactersPerLine)];
				case 'ipAddress':
					return [sortDirection(printerSettings.ipAddress)];
				case 'port':
					return [sortDirection(printerSettings.port)];
				default:
					return [sortDirection(printerSettings.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.search) {
			baseWhere.push(
				or(
					ilike(printerSettings.name, `%${pageInfo.search}%`),
					ilike(printerSettings.connectionType, `%${pageInfo.search}%`),
					ilike(printerSettings.ipAddress, `%${pageInfo.search}%`),
				),
			);
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(printerSettings)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: printerSettings.id,
				name: printerSettings.name,
				connectionType: printerSettings.connectionType,
				capabilityProfile: printerSettings.capabilityProfile,
				charactersPerLine: printerSettings.charactersPerLine,
				ipAddress: printerSettings.ipAddress,
				port: printerSettings.port,
			})
			.from(printerSettings)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			printerSettings: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'printerSettingPostgresRepository.getPrinterSettingList');
	}
}

export async function getPrinterSettingOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: printerSettings.name,
				value: printerSettings.id,
			})
			.from(printerSettings);

		return result;
	} catch (e) {
		throw wrapError(
			e,
			'printerSettingPostgresRepository.getPrinterSettingOptions',
		);
	}
}

export async function updatePrinterSettingById(
	printerSettingId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(printerSettings)
			.set(data)
			.where(eq(printerSettings.id, printerSettingId));
	} catch (e) {
		throw wrapError(
			e,
			'printerSettingPostgresRepository.updatePrinterSettingById',
		);
	}
}

export async function deletePrinterSettingById(
	printerSettingId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(printerSettings)
			.where(eq(printerSettings.id, printerSettingId));
	} catch (e) {
		throw wrapError(
			e,
			'printerSettingPostgresRepository.deletePrinterSettingById',
		);
	}
}

export async function checkDuplicatePrinterSetting(
	printerSettingName: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: printerSettings.id })
			.from(printerSettings)
			.where(eq(printerSettings.name, printerSettingName));
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'printerSettingPostgresRepository.checkDuplicatePrinterSettingName',
		);
	}
}
