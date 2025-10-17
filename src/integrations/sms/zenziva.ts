// import { cfg } from '@/lib/config';

// /**
//  * Zenziva SMS Response Interface
//  */
// interface ZenzivaResponse {
// 	status: string;
// 	text: string;
// 	balance?: string;
// 	messageId?: string;
// 	to?: string;
// }

// /**
//  * Zenziva SMS Status Response
//  */
// interface ZenzivaStatusResponse {
// 	messageId: string;
// 	to: string;
// 	status: string;
// 	text: string;
// }

// /**
//  * SMS Types supported by Zenziva
//  */
// type SMSType = 'reguler' | 'masking';

// /**
//  * Zenziva Subdomains
//  */
// type ZenzivaSubdomain = 'reguler' | 'gsm' | 'masking';

// /**
//  * Zenziva SMS Service Class
//  * Official SMS gateway provider in Indonesia
//  */
// class ZenzivaSMSService {
// 	private readonly userkey: string;
// 	private readonly passkey: string;
// 	private readonly subdomain: ZenzivaSubdomain;
// 	private readonly baseURL: string;
// 	private readonly smsType: SMSType;

// 	constructor() {
// 		this.userkey = cfg.ZENZIVA_USERKEY;
// 		this.passkey = cfg.ZENZIVA_PASSKEY;
// 		this.subdomain = cfg.ZENZIVA_SUBDOMAIN as ZenzivaSubdomain;
// 		this.smsType = cfg.ZENZIVA_SMS_TYPE as SMSType;
// 		this.baseURL = `https://${this.subdomain}.zenziva.net/apps/smsapi.php`;
// 	}

// 	/**
// 	 * Send single SMS
// 	 */
// 	async sendSMS({
// 		to,
// 		message,
// 		smsType = this.smsType,
// 	}: {
// 		to: string;
// 		message: string;
// 		smsType?: SMSType;
// 	}): Promise<{ success: boolean; data?: ZenzivaResponse; error?: string }> {
// 		try {
// 			// Validate phone number
// 			const formattedNumber = this.formatPhoneNumber(to);
// 			if (!this.validatePhoneNumber(formattedNumber)) {
// 				return { success: false, error: `Invalid phone number format: ${to}` };
// 			}

// 			// Validate message length
// 			if (message.length === 0) {
// 				return { success: false, error: 'Message cannot be empty' };
// 			}

// 			if (message.length > 1000) {
// 				return { success: false, error: 'Message too long (max 1000 characters)' };
// 			}

// 			const params = new URLSearchParams({
// 				userkey: this.userkey,
// 				passkey: this.passkey,
// 				nohp: formattedNumber,
// 				pesan: message,
// 			});

// 			// Add SMS type specific parameters
// 			if (smsType === 'masking') {
// 				params.append('nama', 'SMS Gateway'); // Your company name for masking
// 			}

// 			const url =
// 				smsType === 'masking'
// 					? 'https://masking.zenziva.net/apps/smsapi.php'
// 					: this.baseURL;

// 			const response = await fetch(`${url}?${params.toString()}`, {
// 				method: 'GET',
// 				headers: {
// 					'User-Agent': 'Zenziva-SMS-Client/1.0',
// 				},
// 			});

// 			if (!response.ok) {
// 				return {
// 					success: false,
// 					error: `HTTP ${response.status}: ${response.statusText}`,
// 				};
// 			}

// 			const responseText = await response.text();
// 			const data = this.parseResponse(responseText);

// 			if (data.status === '1' || data.status === 'success') {
// 				console.log('SMS sent successfully to:', formattedNumber);
// 				return { success: true, data };
// 			}
// 			console.error('Zenziva SMS failed:', data.text);
// 			return { success: false, error: data.text };
// 		} catch (error) {
// 			const errorMessage =
// 				error instanceof Error ? error.message : 'Unknown error';
// 			console.error('Zenziva SMS send failed:', errorMessage, error);
// 			return { success: false, error: errorMessage };
// 		}
// 	}

// 	/**
// 	 * Send SMS to multiple recipients (batch)
// 	 */
// 	async sendBulkSMS({
// 		recipients,
// 		message,
// 		smsType = this.smsType,
// 		delayMs = 1000, // Delay between messages to avoid rate limiting
// 	}: {
// 		recipients: string[];
// 		message: string;
// 		smsType?: SMSType;
// 		delayMs?: number;
// 	}): Promise<{
// 		success: number;
// 		failed: number;
// 		results: Array<{
// 			to: string;
// 			success: boolean;
// 			messageId?: string;
// 			error?: string;
// 		}>;
// 	}> {
// 		let successCount = 0;
// 		let failedCount = 0;
// 		const results: Array<{
// 			to: string;
// 			success: boolean;
// 			messageId?: string;
// 			error?: string;
// 		}> = [];

// 		for (const recipient of recipients) {
// 			try {
// 				const result = await this.sendSMS({
// 					to: recipient,
// 					message,
// 					smsType,
// 				});

// 				if (result.success) {
// 					successCount++;
// 					results.push({
// 						to: recipient,
// 						success: true,
// 						messageId: result.data?.messageId,
// 					});
// 				} else {
// 					failedCount++;
// 					results.push({
// 						to: recipient,
// 						success: false,
// 						error: result.error,
// 					});
// 				}

// 				// Add delay between messages
// 				if (delayMs > 0) {
// 					await new Promise((resolve) => setTimeout(resolve, delayMs));
// 				}
// 			} catch (error) {
// 				failedCount++;
// 				const errorMessage =
// 					error instanceof Error ? error.message : 'Unknown error';
// 				results.push({
// 					to: recipient,
// 					success: false,
// 					error: errorMessage,
// 				});
// 			}
// 		}

// 		return {
// 			success: successCount,
// 			failed: failedCount,
// 			results,
// 		};
// 	}

// 	/**
// 	 * Check SMS balance
// 	 */
// 	async checkBalance(): Promise<{
// 		success: boolean;
// 		balance?: string;
// 		error?: string;
// 	}> {
// 		try {
// 			const params = new URLSearchParams({
// 				userkey: this.userkey,
// 				passkey: this.passkey,
// 				balance: '1',
// 			});

// 			const response = await fetch(`${this.baseURL}?${params.toString()}`, {
// 				method: 'GET',
// 				headers: {
// 					'User-Agent': 'Zenziva-SMS-Client/1.0',
// 				},
// 			});

// 			if (!response.ok) {
// 				return {
// 					success: false,
// 					error: `HTTP ${response.status}: ${response.statusText}`,
// 				};
// 			}

// 			const responseText = await response.text();
// 			const data = this.parseResponse(responseText);

// 			if (data.status === '1' && data.balance) {
// 				console.log('SMS balance:', data.balance);
// 				return { success: true, balance: data.balance };
// 			}
// 			console.error('Failed to get balance:', data.text);
// 			return { success: false, error: data.text };
// 		} catch (error) {
// 			const errorMessage =
// 				error instanceof Error ? error.message : 'Unknown error';
// 			console.error('Zenziva balance check failed:', errorMessage, error);
// 			return { success: false, error: errorMessage };
// 		}
// 	}

// 	/**
// 	 * Send OTP SMS
// 	 */
// 	async sendOTP({
// 		to,
// 		otpCode,
// 		companyName = 'ERP System',
// 		expiryMinutes = 5,
// 	}: {
// 		to: string;
// 		otpCode: string;
// 		companyName?: string;
// 		expiryMinutes?: number;
// 	}): Promise<{ success: boolean; data?: ZenzivaResponse; error?: string }> {
// 		const message = `Kode OTP Anda: ${otpCode}. Berlaku selama ${expiryMinutes} menit. Jangan bagikan kode ini kepada siapapun. - ${companyName}`;

// 		return this.sendSMS({
// 			to,
// 			message,
// 			smsType: 'masking', // Use masking for OTP to look more professional
// 		});
// 	}

// 	/**
// 	 * Send transaction notification
// 	 */
// 	async sendTransactionNotification({
// 		to,
// 		transactionType,
// 		amount,
// 		transactionId,
// 		timestamp,
// 	}: {
// 		to: string;
// 		transactionType: string;
// 		amount: number;
// 		transactionId: string;
// 		timestamp: Date;
// 	}): Promise<{ success: boolean; data?: ZenzivaResponse; error?: string }> {
// 		const formattedAmount = new Intl.NumberFormat('id-ID', {
// 			style: 'currency',
// 			currency: 'IDR',
// 		}).format(amount);

// 		const formattedTime = timestamp.toLocaleString('id-ID', {
// 			timeZone: 'Asia/Jakarta',
// 		});

// 		const message = `Transaksi ${transactionType} sebesar ${formattedAmount} berhasil. ID: ${transactionId}. Waktu: ${formattedTime}. Terima kasih.`;

// 		return this.sendSMS({
// 			to,
// 			message,
// 			smsType: 'masking',
// 		});
// 	}

// 	/**
// 	 * Send appointment reminder
// 	 */
// 	async sendAppointmentReminder({
// 		to,
// 		customerName,
// 		appointmentDate,
// 		appointmentTime,
// 		service,
// 		location,
// 	}: {
// 		to: string;
// 		customerName: string;
// 		appointmentDate: string;
// 		appointmentTime: string;
// 		service: string;
// 		location: string;
// 	}): Promise<{ success: boolean; data?: ZenzivaResponse; error?: string }> {
// 		const message = `Halo ${customerName}, reminder jadwal ${service} Anda pada ${appointmentDate} jam ${appointmentTime} di ${location}. Mohon datang tepat waktu. Terima kasih.`;

// 		return this.sendSMS({
// 			to,
// 			message,
// 			smsType: 'masking',
// 		});
// 	}

// 	/**
// 	 * Send payment reminder
// 	 */
// 	async sendPaymentReminder({
// 		to,
// 		customerName,
// 		invoiceNumber,
// 		amount,
// 		dueDate,
// 	}: {
// 		to: string;
// 		customerName: string;
// 		invoiceNumber: string;
// 		amount: number;
// 		dueDate: string;
// 	}): Promise<{ success: boolean; data?: ZenzivaResponse; error?: string }> {
// 		const formattedAmount = new Intl.NumberFormat('id-ID', {
// 			style: 'currency',
// 			currency: 'IDR',
// 		}).format(amount);

// 		const message = `Halo ${customerName}, tagihan ${invoiceNumber} sebesar ${formattedAmount} akan jatuh tempo pada ${dueDate}. Mohon segera lakukan pembayaran. Terima kasih.`;

// 		return this.sendSMS({
// 			to,
// 			message,
// 			smsType: 'masking',
// 		});
// 	}

// 	/**
// 	 * Send promotional SMS
// 	 */
// 	async sendPromotion({
// 		recipients,
// 		promoTitle,
// 		promoDescription,
// 		validUntil,
// 		promoCode,
// 	}: {
// 		recipients: string[];
// 		promoTitle: string;
// 		promoDescription: string;
// 		validUntil: string;
// 		promoCode?: string;
// 	}): Promise<{
// 		success: number;
// 		failed: number;
// 		results: Array<{
// 			to: string;
// 			success: boolean;
// 			error?: string;
// 		}>;
// 	}> {
// 		let message = `🎉 ${promoTitle}! ${promoDescription}. Berlaku hingga ${validUntil}.`;

// 		if (promoCode) {
// 			message += ` Gunakan kode: ${promoCode}.`;
// 		}

// 		message += ' S&K berlaku.';

// 		return this.sendBulkSMS({
// 			recipients,
// 			message,
// 			smsType: 'masking',
// 			delayMs: 2000, // 2 second delay for promotional messages
// 		});
// 	}

// 	/**
// 	 * Format phone number to Indonesian format
// 	 */
// 	private formatPhoneNumber(phoneNumber: string): string {
// 		// Remove all non-digit characters
// 		const formatted = phoneNumber.replace(/\D/g, '');

// 		// Handle different formats
// 		if (formatted.startsWith('62')) {
// 			// Already in international format without +
// 			return formatted;
// 		}
// 		if (formatted.startsWith('0')) {
// 			// Local format (08xx) - convert to international
// 			return `62${formatted.substring(1)}`;
// 		}
// 		if (formatted.startsWith('8')) {
// 			// Missing leading 0
// 			return `62${formatted}`;
// 		}

// 		return formatted;
// 	}

// 	/**
// 	 * Validate Indonesian phone number
// 	 */
// 	private validatePhoneNumber(phoneNumber: string): boolean {
// 		// Indonesian mobile numbers: 62 + 8xx + 8-12 digits
// 		const indonesianMobileRegex = /^628[0-9]{8,12}$/;
// 		return indonesianMobileRegex.test(phoneNumber);
// 	}

// 	/**
// 	 * Parse Zenziva response text
// 	 */
// 	private parseResponse(responseText: string): ZenzivaResponse {
// 		try {
// 			// Zenziva sometimes returns XML, sometimes plain text
// 			if (responseText.includes('<status>')) {
// 				// XML format
// 				const statusMatch = responseText.match(/<status>(\d+)<\/status>/);
// 				const textMatch = responseText.match(/<text>(.*?)<\/text>/);
// 				const balanceMatch = responseText.match(/<balance>(.*?)<\/balance>/);
// 				const messageIdMatch = responseText.match(/<messageId>(.*?)<\/messageId>/);
// 				const toMatch = responseText.match(/<to>(.*?)<\/to>/);

// 				return {
// 					status: statusMatch ? statusMatch[1] : '0',
// 					text: textMatch ? textMatch[1] : 'Unknown error',
// 					balance: balanceMatch ? balanceMatch[1] : undefined,
// 					messageId: messageIdMatch ? messageIdMatch[1] : undefined,
// 					to: toMatch ? toMatch[1] : undefined,
// 				};
// 			}
// 			if (responseText.includes('=')) {
// 				// URL encoded format
// 				const params = new URLSearchParams(responseText);
// 				return {
// 					status: params.get('status') || '0',
// 					text: params.get('text') || 'Unknown error',
// 					balance: params.get('balance') || undefined,
// 					messageId: params.get('messageId') || undefined,
// 					to: params.get('to') || undefined,
// 				};
// 			}
// 			// Plain text format
// 			return {
// 				status: '0',
// 				text: responseText.trim() || 'Unknown response format',
// 			};
// 		} catch (error) {
// 			return {
// 				status: '0',
// 				text: 'Failed to parse response',
// 			};
// 		}
// 	}

// 	/**
// 	 * Get SMS delivery status (if supported)
// 	 */
// 	async getDeliveryStatus(messageId: string): Promise<{
// 		success: boolean;
// 		status?: string;
// 		error?: string;
// 	}> {
// 		try {
// 			const params = new URLSearchParams({
// 				userkey: this.userkey,
// 				passkey: this.passkey,
// 				messageid: messageId,
// 			});

// 			const response = await fetch(`${this.baseURL}?${params.toString()}`, {
// 				method: 'GET',
// 				headers: {
// 					'User-Agent': 'Zenziva-SMS-Client/1.0',
// 				},
// 			});

// 			if (!response.ok) {
// 				return {
// 					success: false,
// 					error: `HTTP ${response.status}: ${response.statusText}`,
// 				};
// 			}

// 			const responseText = await response.text();
// 			const data = this.parseResponse(responseText);

// 			if (data.status === '1') {
// 				return { success: true, status: data.text };
// 			}
// 			return { success: false, error: data.text };
// 		} catch (error) {
// 			const errorMessage =
// 				error instanceof Error ? error.message : 'Unknown error';
// 			return { success: false, error: errorMessage };
// 		}
// 	}

// 	/**
// 	 * Test connection to Zenziva
// 	 */
// 	async testConnection(): Promise<{ success: boolean; error?: string }> {
// 		try {
// 			const balanceResult = await this.checkBalance();
// 			return balanceResult;
// 		} catch (error) {
// 			const errorMessage =
// 				error instanceof Error ? error.message : 'Unknown error';
// 			return { success: false, error: errorMessage };
// 		}
// 	}
// }

// // Export singleton instance
// export const ZenzivaService = new ZenzivaSMSService();

// // Export types for external use
// export type {
// 	ZenzivaResponse,
// 	ZenzivaStatusResponse,
// 	SMSType,
// 	ZenzivaSubdomain,
// };
