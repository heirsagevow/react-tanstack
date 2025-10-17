import * as s3 from '@/integrations/s3';
import { cfg } from '@/lib/config';
import { wrapError } from '@/lib/error';
import { getContentType, getExtension } from '@/lib/file';
import { toKebabCase } from '@/lib/string';
import sanitize from 'sanitize-filename';

const bucket = cfg.S3_PRIVATE_BUCKET;
const exp = 24 * 60 * 60; // 1 day

export async function uploadFile(file: File) {
	try {
		const key = createKey(file.name);
		const contentType = getContentType(file.name);

		await s3.uploadFile(file, bucket, key, {
			contentType: contentType,
		});

		return key;
	} catch (e) {
		throw wrapError(e, 'productS3Repository.uploadFile');
	}
}

export async function getUrl(key: string) {
	try {
		return await s3.getPublicUrl(bucket, key);
	} catch (e) {
		throw wrapError(e, 'productS3Repository.getUrl');
	}
}

export async function deleteFile(key: string) {
	try {
		return await s3.deleteObject(bucket, key);
	} catch (e) {
		throw wrapError(e, 'productS3Repository.deleteFile');
	}
}

function createKey(fileName: string) {
	const appName = toKebabCase(cfg.APP_NAME);
	const appEnv = toKebabCase(cfg.APP_ENV);
	const timestamp = Date.now();
	const sanitizedName = sanitize(fileName);
	const ext = getExtension(fileName);
	const baseName = sanitizedName.replace(`.${ext}`, '');

	return `${appName}/${appEnv}/product-images/${baseName}-${timestamp}.${ext}`;
}
