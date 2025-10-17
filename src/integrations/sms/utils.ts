// import { ZenzivaService } from './zenziva';

// /**
//  * Zenziva SMS utility functions for common business use cases
//  */

// /**
//  * Send bulk SMS with progress tracking
//  */
// export async function sendBulkSMSWithProgress({
// 	recipients,
// 	message,
// 	onProgress,
// 	delayMs = 1000,
// }: {
// 	recipients: string[];
// 	message: string;
// 	onProgress?: (progress: {
// 		current: number;
// 		total: number;
// 		percentage: number;
// 	}) => void;
// 	delayMs?: number;
// }): Promise<{
// 	success: number;
// 	failed: number;
// 	results: Array<{
// 		to: string;
// 		success: boolean;
// 		messageId?: string;
// 		error?: string;
// 	}>;
// }> {
// 	let successCount = 0;
// 	let failedCount = 0;
// 	const results: Array<{
// 		to: string;
// 		success: boolean;
// 		messageId?: string;
// 		error?: string;
// 	}> = [];

// 	for (let i = 0; i < recipients.length; i++) {
// 		const recipient = recipients[i];

// 		try {
// 			const result = await ZenzivaService.sendSMS({
// 				to: recipient,
// 				message,
// 			});

// 			if (result.success) {
// 				successCount++;
// 				results.push({
// 					to: recipient,
// 					success: true,
// 					messageId: result.data?.messageId,
// 				});
// 			} else {
// 				failedCount++;
// 				results.push({
// 					to: recipient,
// 					success: false,
// 					error: result.error,
// 				});
// 			}

// 			// Report progress
// 			if (onProgress) {
// 				onProgress({
// 					current: i + 1,
// 					total: recipients.length,
// 					percentage: Math.round(((i + 1) / recipients.length) * 100),
// 				});
// 			}

// 			// Add delay between messages
// 			if (delayMs > 0 && i < recipients.length - 1) {
// 				await new Promise((resolve) => setTimeout(resolve, delayMs));
// 			}
// 		} catch (error) {
// 			failedCount++;
// 			const errorMessage =
// 				error instanceof Error ? error.message : 'Unknown error';
// 			results.push({
// 				to: recipient,
// 				success: false,
// 				error: errorMessage,
// 			});
// 		}
// 	}

// 	return {
// 		success: successCount,
// 		failed: failedCount,
// 		results,
// 	};
// }

// /**
//  * Send customer welcome SMS
//  */
// export async function sendWelcomeSMS({
// 	to,
// 	customerName,
// 	companyName = 'ERP System',
// }: {
// 	to: string;
// 	customerName: string;
// 	companyName?: string;
// }): Promise<{ success: boolean; error?: string }> {
// 	const message = `Selamat datang ${customerName}! Terima kasih telah bergabung dengan ${companyName}. Kami siap melayani Anda dengan sepenuh hati.`;

// 	const result = await ZenzivaService.sendSMS({
// 		to,
// 		message,
// 		smsType: 'masking',
// 	});

// 	return {
// 		success: result.success,
// 		error: result.error,
// 	};
// }

// /**
//  * Send order status update SMS
//  */
// export async function sendOrderStatusSMS({
// 	to,
// 	customerName,
// 	orderNumber,
// 	status,
// 	trackingNumber,
// }: {
// 	to: string;
// 	customerName: string;
// 	orderNumber: string;
// 	status: string;
// 	trackingNumber?: string;
// }): Promise<{ success: boolean; error?: string }> {
// 	let message = `Halo ${customerName}, pesanan ${orderNumber} Anda ${status}.`;

// 	if (trackingNumber) {
// 		message += ` No. resi: ${trackingNumber}.`;
// 	}

// 	message += ' Terima kasih atas kepercayaan Anda.';

// 	const result = await ZenzivaService.sendSMS({
// 		to,
// 		message,
// 		smsType: 'masking',
// 	});

// 	return {
// 		success: result.success,
// 		error: result.error,
// 	};
// }

// /**
//  * Send stock alert to admin/staff
//  */
// export async function sendStockAlertSMS({
// 	adminPhones,
// 	productName,
// 	currentStock,
// 	minStock,
// }: {
// 	adminPhones: string[];
// 	productName: string;
// 	currentStock: number;
// 	minStock: number;
// }): Promise<{
// 	success: number;
// 	failed: number;
// }> {
// 	const message = `🚨 ALERT STOK RENDAH: ${productName} tersisa ${currentStock} unit (min: ${minStock}). Segera lakukan restok!`;

// 	const results = await ZenzivaService.sendBulkSMS({
// 		recipients: adminPhones,
// 		message,
// 		smsType: 'masking',
// 		delayMs: 500,
// 	});

// 	return {
// 		success: results.success,
// 		failed: results.failed,
// 	};
// }

// /**
//  * Send birthday greeting SMS
//  */
// export async function sendBirthdayGreeting({
// 	to,
// 	customerName,
// 	promoCode,
// 	companyName = 'ERP System',
// }: {
// 	to: string;
// 	customerName: string;
// 	promoCode?: string;
// 	companyName?: string;
// }): Promise<{ success: boolean; error?: string }> {
// 	let message = `🎉 Selamat Ulang Tahun ${customerName}! Semoga panjang umur dan sehat selalu.`;

// 	if (promoCode) {
// 		message += ` Dapatkan diskon special dengan kode: ${promoCode}.`;
// 	}

// 	message += ` Salam hangat dari ${companyName}.`;

// 	const result = await ZenzivaService.sendSMS({
// 		to,
// 		message,
// 		smsType: 'masking',
// 	});

// 	return {
// 		success: result.success,
// 		error: result.error,
// 	};
// }

// /**
//  * Send daily sales report to management
//  */
// export async function sendDailySalesReport({
// 	managementPhones,
// 	date,
// 	totalSales,
// 	totalOrders,
// 	topProduct,
// }: {
// 	managementPhones: string[];
// 	date: string;
// 	totalSales: number;
// 	totalOrders: number;
// 	topProduct: string;
// }): Promise<{
// 	success: number;
// 	failed: number;
// }> {
// 	const formattedSales = new Intl.NumberFormat('id-ID', {
// 		style: 'currency',
// 		currency: 'IDR',
// 	}).format(totalSales);

// 	const message = `📊 Laporan Harian ${date}: Penjualan ${formattedSales} dari ${totalOrders} pesanan. Produk terlaris: ${topProduct}. Terima kasih tim!`;

// 	const results = await ZenzivaService.sendBulkSMS({
// 		recipients: managementPhones,
// 		message,
// 		smsType: 'masking',
// 		delayMs: 500,
// 	});

// 	return {
// 		success: results.success,
// 		failed: results.failed,
// 	};
// }

// /**
//  * Send system maintenance notification
//  */
// export async function sendMaintenanceNotification({
// 	recipients,
// 	maintenanceDate,
// 	maintenanceTime,
// 	estimatedDuration,
// }: {
// 	recipients: string[];
// 	maintenanceDate: string;
// 	maintenanceTime: string;
// 	estimatedDuration: string;
// }): Promise<{
// 	success: number;
// 	failed: number;
// }> {
// 	const message = `🔧 Pemberitahuan: Sistem akan maintenance pada ${maintenanceDate} jam ${maintenanceTime} selama ${estimatedDuration}. Mohon maaf atas ketidaknyamanannya.`;

// 	const results = await ZenzivaService.sendBulkSMS({
// 		recipients,
// 		message,
// 		smsType: 'masking',
// 		delayMs: 1000,
// 	});

// 	return {
// 		success: results.success,
// 		failed: results.failed,
// 	};
// }

// /**
//  * Send employee shift reminder
//  */
// export async function sendShiftReminder({
// 	to,
// 	employeeName,
// 	shiftDate,
// 	shiftTime,
// 	location,
// }: {
// 	to: string;
// 	employeeName: string;
// 	shiftDate: string;
// 	shiftTime: string;
// 	location: string;
// }): Promise<{ success: boolean; error?: string }> {
// 	const message = `👋 Halo ${employeeName}, reminder shift Anda besok ${shiftDate} jam ${shiftTime} di ${location}. Jangan lupa hadir tepat waktu. Terima kasih!`;

// 	const result = await ZenzivaService.sendSMS({
// 		to,
// 		message,
// 		smsType: 'masking',
// 	});

// 	return {
// 		success: result.success,
// 		error: result.error,
// 	};
// }

// /**
//  * Send customer satisfaction survey
//  */
// export async function sendSatisfactionSurvey({
// 	to,
// 	customerName,
// 	orderNumber,
// 	surveyLink,
// }: {
// 	to: string;
// 	customerName: string;
// 	orderNumber: string;
// 	surveyLink: string;
// }): Promise<{ success: boolean; error?: string }> {
// 	const message = `Halo ${customerName}, bagaimana pengalaman Anda dengan pesanan ${orderNumber}? Mohon luangkan waktu untuk mengisi survey: ${surveyLink}. Feedback Anda sangat berharga!`;

// 	const result = await ZenzivaService.sendSMS({
// 		to,
// 		message,
// 		smsType: 'masking',
// 	});

// 	return {
// 		success: result.success,
// 		error: result.error,
// 	};
// }

// /**
//  * Send flash sale notification
//  */
// export async function sendFlashSaleNotification({
// 	recipients,
// 	productName,
// 	originalPrice,
// 	salePrice,
// 	endTime,
// 	linkOrCode,
// }: {
// 	recipients: string[];
// 	productName: string;
// 	originalPrice: number;
// 	salePrice: number;
// 	endTime: string;
// 	linkOrCode: string;
// }): Promise<{
// 	success: number;
// 	failed: number;
// }> {
// 	const formattedOriginalPrice = new Intl.NumberFormat('id-ID', {
// 		style: 'currency',
// 		currency: 'IDR',
// 	}).format(originalPrice);

// 	const formattedSalePrice = new Intl.NumberFormat('id-ID', {
// 		style: 'currency',
// 		currency: 'IDR',
// 	}).format(salePrice);

// 	const discount = Math.round(
// 		((originalPrice - salePrice) / originalPrice) * 100,
// 	);

// 	const message = `⚡ FLASH SALE! ${productName} diskon ${discount}%! Dari ${formattedOriginalPrice} jadi ${formattedSalePrice}. Berakhir ${endTime}. Buruan: ${linkOrCode}`;

// 	const results = await ZenzivaService.sendBulkSMS({
// 		recipients,
// 		message,
// 		smsType: 'masking',
// 		delayMs: 2000, // Longer delay for promotional messages
// 	});

// 	return {
// 		success: results.success,
// 		failed: results.failed,
// 	};
// }

// /**
//  * Send emergency alert to staff
//  */
// export async function sendEmergencyAlert({
// 	staffPhones,
// 	alertMessage,
// 	location,
// 	contactPerson,
// }: {
// 	staffPhones: string[];
// 	alertMessage: string;
// 	location: string;
// 	contactPerson: string;
// }): Promise<{
// 	success: number;
// 	failed: number;
// }> {
// 	const message = `🚨 ALERT DARURAT: ${alertMessage} di ${location}. Segera hubungi ${contactPerson} untuk koordinasi lebih lanjut.`;

// 	const results = await ZenzivaService.sendBulkSMS({
// 		recipients: staffPhones,
// 		message,
// 		smsType: 'masking',
// 		delayMs: 100, // Quick delivery for emergency
// 	});

// 	return {
// 		success: results.success,
// 		failed: results.failed,
// 	};
// }

// /**
//  * Validate multiple phone numbers
//  */
// export function validatePhoneNumbers(phoneNumbers: string[]): {
// 	valid: string[];
// 	invalid: string[];
// } {
// 	const valid: string[] = [];
// 	const invalid: string[] = [];

// 	for (const phone of phoneNumbers) {
// 		// Indonesian mobile numbers: 62 + 8xx + 8-12 digits
// 		const cleaned = phone.replace(/\D/g, '');
// 		let formatted = cleaned;

// 		if (cleaned.startsWith('62')) {
// 			formatted = cleaned;
// 		} else if (cleaned.startsWith('0')) {
// 			formatted = `62${cleaned.substring(1)}`;
// 		} else if (cleaned.startsWith('8')) {
// 			formatted = `62${cleaned}`;
// 		}

// 		if (/^628[0-9]{8,12}$/.test(formatted)) {
// 			valid.push(formatted);
// 		} else {
// 			invalid.push(phone);
// 		}
// 	}

// 	return { valid, invalid };
// }

// /**
//  * Format phone number for display
//  */
// export function formatPhoneForDisplay(phoneNumber: string): string {
// 	const cleaned = phoneNumber.replace(/\D/g, '');

// 	if (cleaned.startsWith('62')) {
// 		// Convert to local format for display
// 		const local = `0${cleaned.substring(2)}`;
// 		// Format as 08xx-xxxx-xxxx
// 		return local.replace(/(\d{4})(\d{4})(\d+)/, '$1-$2-$3');
// 	}

// 	return phoneNumber;
// }

// /**
//  * Calculate SMS cost estimation
//  */
// export function calculateSMSCost({
// 	messageLength,
// 	recipientCount,
// 	costPerSMS = 150, // Average cost in IDR
// }: {
// 	messageLength: number;
// 	recipientCount: number;
// 	costPerSMS?: number;
// }): {
// 	smsCount: number;
// 	totalCost: number;
// 	costPerRecipient: number;
// } {
// 	// Each SMS can contain 160 characters
// 	const smsPerMessage = Math.ceil(messageLength / 160);
// 	const totalSMS = smsPerMessage * recipientCount;
// 	const totalCost = totalSMS * costPerSMS;

// 	return {
// 		smsCount: totalSMS,
// 		totalCost,
// 		costPerRecipient: smsPerMessage * costPerSMS,
// 	};
// }

// // Re-export the main service
// export { ZenzivaService } from './zenziva';
