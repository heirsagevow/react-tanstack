import 'dotenv/config';
import { createEnv } from '@t3-oss/env-core';
import { z } from 'zod';

export const cfg = createEnv({
	server: {
		APP_NAME: z.string(),
		APP_ENV: z.string(),
		APP_SECRET: z.string(),

		DATABASE_URL: z.string(),

		REDIS_HOST: z.string(),
		REDIS_PORT: z.string().transform(Number).default('6379'),
		REDIS_USERNAME: z.string().default('default'),
		REDIS_PASSWORD: z.string(),

		S3_REGION: z.string(),
		S3_ENDPOINT: z.string(),
		S3_ACCESS_KEY: z.string(),
		S3_SECRET_KEY: z.string(),
		S3_PRIVATE_BUCKET: z.string(),
		S3_PUBLIC_BUCKET: z.string(),

		SESSION_EXPIRES_IN: z.string().transform(Number).default('900'), // 7 days
		SESSION_ABSOLUTE_EXPIRES_IN: z.string().transform(Number).default('604800'), // 7 days

		// SMTP_HOST: z.string(),
		// SMTP_PORT: z.string().transform(Number).default('587'),
		// SMTP_SECURE: z.string().default('false'), // true for 465, false for other ports
		// SMTP_USER: z.string(),
		// SMTP_PASS: z.string(),
		// SMTP_TIMEOUT: z.string().transform(Number).default('10000'), // in milliseconds
		// SMTP_SENDER: z.string().email().default(''),

		// WhatsApp Business API Configuration
		// WHATSAPP_ACCESS_TOKEN: z.string(),
		// WHATSAPP_PHONE_NUMBER_ID: z.string(),
		// WHATSAPP_BUSINESS_ACCOUNT_ID: z.string(),
		// WHATSAPP_WEBHOOK_VERIFY_TOKEN: z.string(),
		// WHATSAPP_API_VERSION: z.string().default('v21.0'),

		// // Zenziva SMS Configuration
		// ZENZIVA_USERKEY: z.string(),
		// ZENZIVA_PASSKEY: z.string(),
		// ZENZIVA_SUBDOMAIN: z.string().default('reguler'), // reguler, gsm, masking
		// ZENZIVA_SMS_TYPE: z.string().default('reguler'), // reguler, masking
	},
	runtimeEnv: process.env,
});
