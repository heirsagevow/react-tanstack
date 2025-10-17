import { cfg } from '@/lib/config';
import {
	AbortMultipartUploadCommand,
	CompleteMultipartUploadCommand,
	CreateMultipartUploadCommand,
	DeleteObjectCommand,
	GetObjectCommand,
	PutObjectCommand,
	S3Client,
	S3ServiceException,
	UploadPartCommand,
} from '@aws-sdk/client-s3';
import { getSignedUrl } from '@aws-sdk/s3-request-presigner';

const CHUNK_SIZE = 5 * 1024 * 1024;
const MAX_FILE_SIZE = 5 * 1024 * 1024 * 1024;
const DEFAULT_URL_EXP = 24 * 60 * 60; // 1 day

interface UploadProgress {
	loaded: number;
	total: number;
}

type ProgressCallback = (progress: UploadProgress) => void;

interface UploadOptions {
	contentType?: string;
	cacheControl?: string;
	onProgress?: ProgressCallback;
}

export const client = new S3Client({
	forcePathStyle: true,
	region: cfg.S3_REGION,
	endpoint: cfg.S3_ENDPOINT,
	credentials: {
		accessKeyId: cfg.S3_ACCESS_KEY,
		secretAccessKey: cfg.S3_SECRET_KEY,
	},
});

class S3UploadError extends Error {
	constructor(
		message: string,
		public readonly bucketName: string,
		public readonly key: string,
		public readonly originalError?: Error,
	) {
		super(message);
		this.name = 'S3UploadError';
	}
}

export async function uploadFile(
	file: File,
	bucketName: string,
	key: string,
	options: UploadOptions = {},
): Promise<void> {
	const {
		contentType = file.type,
		cacheControl = 'no-cache',
		onProgress,
	} = options;

	if (file.size > MAX_FILE_SIZE) {
		throw new S3UploadError(
			`File size exceeds maximum allowed size of ${MAX_FILE_SIZE} bytes`,
			bucketName,
			key,
		);
	}

	const arrayBuffer = await file.arrayBuffer();
	const fileSize = arrayBuffer.byteLength;

	if (fileSize > CHUNK_SIZE) {
		await uploadLargeFile(arrayBuffer, fileSize, bucketName, key, {
			contentType,
			cacheControl,
			onProgress,
		});
	} else {
		await uploadSmallFile(arrayBuffer, fileSize, bucketName, key, {
			contentType,
			cacheControl,
			onProgress,
		});
	}
}

async function uploadLargeFile(
	arrayBuffer: ArrayBuffer,
	fileSize: number,
	bucketName: string,
	key: string,
	options: UploadOptions,
): Promise<void> {
	const { contentType, cacheControl, onProgress } = options;
	let uploadId: string | undefined;

	try {
		const createMultipartUpload = await client.send(
			new CreateMultipartUploadCommand({
				Bucket: bucketName,
				Key: key,
				ContentType: contentType,
				CacheControl: cacheControl,
			}),
		);

		uploadId = createMultipartUpload.UploadId;
		if (!uploadId) {
			throw new S3UploadError('Failed to get upload ID', bucketName, key);
		}

		const parts: { ETag: string; PartNumber: number }[] = [];
		let partNumber = 1;
		let uploadedBytes = 0;

		for (let start = 0; start < fileSize; start += CHUNK_SIZE) {
			const end = Math.min(start + CHUNK_SIZE, fileSize);
			const chunk = arrayBuffer.slice(start, end);

			const uploadPart = await client.send(
				new UploadPartCommand({
					Bucket: bucketName,
					Key: key,
					UploadId: uploadId,
					PartNumber: partNumber,
					Body: new Uint8Array(chunk),
				}),
			);

			if (!uploadPart.ETag) {
				throw new S3UploadError('Failed to get ETag for part', bucketName, key);
			}

			parts.push({
				ETag: uploadPart.ETag,
				PartNumber: partNumber,
			});

			uploadedBytes += chunk.byteLength;
			onProgress?.({ loaded: uploadedBytes, total: fileSize });

			partNumber++;
		}

		await client.send(
			new CompleteMultipartUploadCommand({
				Bucket: bucketName,
				Key: key,
				UploadId: uploadId,
				MultipartUpload: { Parts: parts },
			}),
		);

		onProgress?.({ loaded: fileSize, total: fileSize });
	} catch (error) {
		if (uploadId) {
			try {
				await client.send(
					new AbortMultipartUploadCommand({
						Bucket: bucketName,
						Key: key,
						UploadId: uploadId,
					}),
				);
			} catch (abortError) {
				console.error('Failed to abort multipart upload:', abortError);
			}
		}

		if (error instanceof S3ServiceException) {
			throw new S3UploadError(
				`S3 error: ${error.name}: ${error.message}`,
				bucketName,
				key,
				error,
			);
		}
		throw new S3UploadError(
			'Failed to upload file',
			bucketName,
			key,
			error instanceof Error ? error : undefined,
		);
	}
}

async function uploadSmallFile(
	arrayBuffer: ArrayBuffer,
	fileSize: number,
	bucketName: string,
	key: string,
	options: UploadOptions,
): Promise<void> {
	const { contentType, cacheControl, onProgress } = options;

	try {
		await client.send(
			new PutObjectCommand({
				Bucket: bucketName,
				Key: key,
				Body: new Uint8Array(arrayBuffer),
				ContentType: contentType,
				CacheControl: cacheControl,
			}),
		);

		onProgress?.({ loaded: fileSize, total: fileSize });
	} catch (error) {
		if (error instanceof S3ServiceException) {
			throw new S3UploadError(
				`S3 error: ${error.name}: ${error.message}`,
				bucketName,
				key,
				error,
			);
		}
		throw new S3UploadError(
			'Failed to upload file',
			bucketName,
			key,
			error instanceof Error ? error : undefined,
		);
	}
}

export async function getPrivateUrl(
	bucketName: string,
	key: string,
	expiresIn = DEFAULT_URL_EXP,
): Promise<string | null> {
	try {
		const command = new GetObjectCommand({
			Bucket: bucketName,
			Key: key,
		});

		return await getSignedUrl(client, command, { expiresIn });
	} catch (error) {
		if (error instanceof S3ServiceException) {
			if (error.name === 'NoSuchKey') {
				return null;
			}
			throw new S3UploadError(
				`Failed to generate URL: ${error.name}: ${error.message}`,
				bucketName,
				key,
				error,
			);
		}
		throw new S3UploadError(
			'Failed to generate URL',
			bucketName,
			key,
			error instanceof Error ? error : undefined,
		);
	}
}

export function getPublicUrl(bucketName: string, key: string): string {
	const endpoint = cfg.S3_ENDPOINT;
	const supabaseMatch = endpoint.match(
		/https:\/\/([^\.]+)\.storage\.supabase\.co/,
	);

	if (supabaseMatch) {
		const projectRef = supabaseMatch[1];
		return `https://${projectRef}.supabase.co/storage/v1/object/public/${bucketName}/${key}`;
	}

	throw new Error('This function is only for Supabase public buckets');
}

export async function deleteObject(
	bucketName: string,
	key: string,
): Promise<void> {
	try {
		await client.send(
			new DeleteObjectCommand({
				Bucket: bucketName,
				Key: key,
			}),
		);
	} catch (error) {
		if (error instanceof S3ServiceException) {
			throw new S3UploadError(
				`Failed to delete object: ${error.name}: ${error.message}`,
				bucketName,
				key,
				error,
			);
		}
		throw new S3UploadError(
			'Failed to delete object',
			bucketName,
			key,
			error instanceof Error ? error : undefined,
		);
	}
}
