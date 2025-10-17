// import { cfg } from '@/lib/config';
// import { render } from '@react-email/components';
// import nodemailer from 'nodemailer';
// import type { Transporter } from 'nodemailer';

// class SMTPEmailService {
// 	private transporter: Transporter;

// 	constructor() {
// 		this.transporter = nodemailer.createTransport({
// 			host: cfg.SMTP_HOST,
// 			port: cfg.SMTP_PORT,
// 			secure: cfg.SMTP_SECURE === 'true',
// 			auth: {
// 				user: cfg.SMTP_USER,
// 				pass: cfg.SMTP_PASS,
// 			},
// 			connectionTimeout: cfg.SMTP_TIMEOUT,
// 			socketTimeout: cfg.SMTP_TIMEOUT,
// 			pool: true,
// 			maxConnections: 5,
// 			maxMessages: 100,
// 		});
// 	}

// 	async send({
// 		to,
// 		subject,
// 		template,
// 		from = cfg.SMTP_SENDER,
// 		attachments = [],
// 	}: {
// 		to: string | string[];
// 		subject: string;
// 		template: React.ReactElement;
// 		from?: string;
// 		attachments?: Array<{
// 			filename: string;
// 			content: Buffer | string;
// 			contentType?: string;
// 		}>;
// 	}) {
// 		try {
// 			// Validate email addresses
// 			const emailList = Array.isArray(to) ? to : [to];
// 			for (const email of emailList) {
// 				if (!this.validateEmail(email)) {
// 					throw new Error(`Invalid email address: ${email}`);
// 				}
// 			}

// 			if (!this.validateEmail(from)) {
// 				throw new Error(`Invalid sender email address: ${from}`);
// 			}

// 			const html = await render(template);

// 			const result = await this.transporter.sendMail({
// 				from,
// 				to: Array.isArray(to) ? to.join(',') : to,
// 				subject,
// 				html,
// 				attachments: attachments.map((att) => ({
// 					filename: att.filename,
// 					content: att.content,
// 					contentType: att.contentType,
// 				})),
// 			});

// 			console.log('Email sent successfully:', result.messageId);
// 			return { success: true, data: result };
// 		} catch (error) {
// 			const errorMessage =
// 				error instanceof Error ? error.message : 'Unknown error';
// 			console.error('SMTP send failed:', errorMessage, error);
// 			return { success: false, error: errorMessage };
// 		}
// 	}

// 	private validateEmail(email: string): boolean {
// 		const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// 		return emailRegex.test(email);
// 	}

// 	async sendPlainText({
// 		to,
// 		subject,
// 		text,
// 		from = cfg.SMTP_SENDER,
// 	}: {
// 		to: string | string[];
// 		subject: string;
// 		text: string;
// 		from?: string;
// 	}) {
// 		try {
// 			// Validate email addresses
// 			const emailList = Array.isArray(to) ? to : [to];
// 			for (const email of emailList) {
// 				if (!this.validateEmail(email)) {
// 					throw new Error(`Invalid email address: ${email}`);
// 				}
// 			}

// 			if (!this.validateEmail(from)) {
// 				throw new Error(`Invalid sender email address: ${from}`);
// 			}

// 			const result = await this.transporter.sendMail({
// 				from,
// 				to: Array.isArray(to) ? to.join(',') : to,
// 				subject,
// 				text,
// 			});

// 			console.log('Plain text email sent successfully:', result.messageId);
// 			return { success: true, data: result };
// 		} catch (error) {
// 			const errorMessage =
// 				error instanceof Error ? error.message : 'Unknown error';
// 			console.error('SMTP plain text send failed:', errorMessage, error);
// 			return { success: false, error: errorMessage };
// 		}
// 	}

// 	async verifyConnection(): Promise<{ success: boolean; error?: string }> {
// 		try {
// 			const verified = await this.transporter.verify();
// 			if (verified) {
// 				console.log('SMTP server connection verified successfully');
// 				return { success: true };
// 			}
// 			console.error('SMTP server verification returned false');
// 			return { success: false, error: 'Server verification returned false' };
// 		} catch (error) {
// 			const errorMessage =
// 				error instanceof Error ? error.message : 'Unknown verification error';
// 			console.error('SMTP verification failed:', errorMessage, error);
// 			return { success: false, error: errorMessage };
// 		}
// 	}

// 	async close(): Promise<void> {
// 		try {
// 			this.transporter.close();
// 			console.log('SMTP transporter closed successfully');
// 		} catch (error) {
// 			console.error('Error closing SMTP transporter:', error);
// 		}
// 	}

// 	isIdle(): boolean {
// 		return this.transporter.isIdle();
// 	}
// }

// export const EmailService = new SMTPEmailService();
