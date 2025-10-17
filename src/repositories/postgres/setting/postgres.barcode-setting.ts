import { type Executor, db } from '@/integrations/drizzle/db';
import { barcodeSettings } from '@/integrations/drizzle/schemas/setting';
import { wrapError } from '@/lib/error';
import { getPaginationResponse } from '@/lib/pagination';
import { and, asc, count, desc, eq, ilike, or } from 'drizzle-orm';

export async function createBarcodeSetting(
	barcodeSetting: any,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.insert(barcodeSettings)
			.values(barcodeSetting)
			.returning({ id: barcodeSettings.id });
		return result[0].id ?? null;
	} catch (e) {
		throw wrapError(e, 'barcodeSettingPostgresRepository.createBarcodeSetting');
	}
}

export async function getBarcodeSettingById(
	id: number,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select()
			.from(barcodeSettings)
			.where(eq(barcodeSettings.id, id));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(e, 'barcodeSettingPostgresRepository.getBarcodeSettingById');
	}
}

export async function getBarcodeSettingList(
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
					return [sortDirection(barcodeSettings.id)];
				case 'name':
					return [sortDirection(barcodeSettings.name)];
				case 'description':
					return [sortDirection(barcodeSettings.description)];
				case 'isDefault':
					return [sortDirection(barcodeSettings.isDefault)];
				default:
					return [sortDirection(barcodeSettings.id)];
			}
		})();

		const baseWhere = [];

		if (pageInfo.search) {
			baseWhere.push(or(ilike(barcodeSettings.name, `%${pageInfo.search}%`)));
		}

		const [{ count: total }] = await executor
			.select({ count: count() })
			.from(barcodeSettings)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined);

		const query = executor
			.select({
				id: barcodeSettings.id,
				name: barcodeSettings.name,
				description: barcodeSettings.description,
				isDefault: barcodeSettings.isDefault,
			})
			.from(barcodeSettings)
			.where(baseWhere.length > 0 ? and(...baseWhere) : undefined)
			.orderBy(...sortBy);

		if (pageInfo.pageSize > 0) {
			query.limit(limit).offset(offset);
		}

		const result = await query;

		return {
			barcodeSettings: result,
			pagination: getPaginationResponse(pageInfo, Number(total)),
		};
	} catch (e) {
		throw wrapError(e, 'barcodeSettingPostgresRepository.getBarcodeSettingList');
	}
}

export async function getBarcodeSettingOptions(executor: Executor = db) {
	try {
		const result = await executor
			.select({
				label: barcodeSettings.name,
				value: barcodeSettings.id,
			})
			.from(barcodeSettings);
		return result;
	} catch (e) {
		throw wrapError(
			e,
			'barcodeSettingPostgresRepository.getBarcodeSettingOptions',
		);
	}
}

export async function updateBarcodeSettingById(
	barcodeSettingId: number,
	data: any,
	executor: Executor = db,
) {
	try {
		await executor
			.update(barcodeSettings)
			.set(data)
			.where(eq(barcodeSettings.id, barcodeSettingId));
	} catch (e) {
		throw wrapError(
			e,
			'barcodeSettingPostgresRepository.updateBarcodeSettingById',
		);
	}
}

export async function deleteBarcodeSettingById(
	barcodeSettingId: number,
	executor: Executor = db,
) {
	try {
		await executor
			.delete(barcodeSettings)
			.where(eq(barcodeSettings.id, barcodeSettingId));
	} catch (e) {
		throw wrapError(
			e,
			'barcodeSettingPostgresRepository.deleteBarcodeSettingById',
		);
	}
}
export async function checkDuplicateBarcodeSetting(
	barcodeSettingName: string,
	executor: Executor = db,
) {
	try {
		const result = await executor
			.select({ id: barcodeSettings.id })
			.from(barcodeSettings)
			.where(eq(barcodeSettings.name, barcodeSettingName));
		return result.length > 0;
	} catch (e) {
		throw wrapError(
			e,
			'barcodeSettingPostgresRepository.checkDuplicateBarcodeSettingName',
		);
	}
}

export const unsetDefaultBarcodeSetting = async (executor: Executor = db) => {
	try {
		await executor
			.update(barcodeSettings)
			.set({ isDefault: false })
			.where(eq(barcodeSettings.isDefault, true));
	} catch (e) {
		throw wrapError(
			e,
			'barcodeSettingPostgresRepository.unsetDefaultBarcodeSetting',
		);
	}
};

export async function getDefaultBarcodeSetting(executor: Executor = db) {
	try {
		const result = await executor
			.select()
			.from(barcodeSettings)
			.where(eq(barcodeSettings.isDefault, true));
		return result[0] ?? null;
	} catch (e) {
		throw wrapError(
			e,
			'barcodeSettingPostgresRepository.getDefaultBarcodeSetting',
		);
	}
}
