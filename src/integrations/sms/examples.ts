// /**
//  * Zenziva SMS Integration Examples
//  *
//  * This file demonstrates how to use the Zenziva SMS integration
//  * Make sure to set up your environment variables first:
//  *
//  * ZENZIVA_USERKEY=your_userkey
//  * ZENZIVA_PASSKEY=your_passkey
//  * ZENZIVA_SUBDOMAIN=reguler (or gsm, masking)
//  * ZENZIVA_SMS_TYPE=reguler (or masking)
//  */

// import {
// 	calculateSMSCost,
// 	formatPhoneForDisplay,
// 	sendBirthdayGreeting,
// 	sendBulkSMSWithProgress,
// 	sendDailySalesReport,
// 	sendEmergencyAlert,
// 	sendFlashSaleNotification,
// 	sendMaintenanceNotification,
// 	sendOrderStatusSMS,
// 	sendSatisfactionSurvey,
// 	sendShiftReminder,
// 	sendStockAlertSMS,
// 	sendWelcomeSMS,
// 	validatePhoneNumbers,
// } from './utils';
// import { ZenzivaService } from './zenziva';

// /**
//  * Example: Send basic SMS
//  */
// export async function exampleBasicSMS() {
// 	console.log('📱 Testing basic SMS...');

// 	const result = await ZenzivaService.sendSMS({
// 		to: '08123456789', // Will be automatically converted to 628123456789
// 		message: 'Hello from ERP System! This is a test message.',
// 	});

// 	if (result.success) {
// 		console.log('✅ SMS sent successfully');
// 		console.log('Message ID:', result.data?.messageId);
// 	} else {
// 		console.error('❌ Failed to send SMS:', result.error);
// 	}
// }

// /**
//  * Example: Send masking SMS (branded SMS)
//  */
// export async function exampleMaskingSMS() {
// 	console.log('📱 Testing masking SMS...');

// 	const result = await ZenzivaService.sendSMS({
// 		to: '628123456789',
// 		message:
// 			'Selamat! Pesanan Anda telah dikonfirmasi. Terima kasih telah berbelanja di toko kami.',
// 		smsType: 'masking', // This will show your company name as sender
// 	});

// 	if (result.success) {
// 		console.log('✅ Masking SMS sent successfully');
// 	} else {
// 		console.error('❌ Failed to send masking SMS:', result.error);
// 	}
// }

// /**
//  * Example: Send OTP
//  */
// export async function exampleOTPSMS() {
// 	console.log('📱 Testing OTP SMS...');

// 	const otpCode = Math.floor(100000 + Math.random() * 900000).toString();

// 	const result = await ZenzivaService.sendOTP({
// 		to: '628123456789',
// 		otpCode,
// 		companyName: 'ERP System',
// 		expiryMinutes: 5,
// 	});

// 	if (result.success) {
// 		console.log('✅ OTP SMS sent successfully');
// 		console.log('OTP Code:', otpCode);
// 	} else {
// 		console.error('❌ Failed to send OTP SMS:', result.error);
// 	}
// }

// /**
//  * Example: Send bulk SMS with progress tracking
//  */
// export async function exampleBulkSMS() {
// 	console.log('📱 Testing bulk SMS...');

// 	const recipients = [
// 		'08123456789',
// 		'08234567890',
// 		'08345678901',
// 		'08456789012',
// 	];

// 	const result = await sendBulkSMSWithProgress({
// 		recipients,
// 		message:
// 			'Promo spesial! Diskon 25% untuk semua produk. Berlaku sampai akhir bulan!',
// 		onProgress: (progress) => {
// 			console.log(
// 				`Progress: ${progress.current}/${progress.total} (${progress.percentage}%)`,
// 			);
// 		},
// 		delayMs: 1000, // 1 second delay between messages
// 	});

// 	console.log(
// 		`✅ Bulk SMS completed: ${result.success} sent, ${result.failed} failed`,
// 	);

// 	if (result.failed > 0) {
// 		console.log('Failed recipients:');
// 		const failedResults = result.results.filter((r) => !r.success);
// 		for (const r of failedResults) {
// 			console.log(`  - ${r.to}: ${r.error}`);
// 		}
// 	}
// }

// /**
//  * Example: Send welcome message to new customer
//  */
// export async function exampleWelcomeMessage() {
// 	console.log('📱 Testing welcome message...');

// 	const result = await sendWelcomeSMS({
// 		to: '628123456789',
// 		customerName: 'John Doe',
// 		companyName: 'ERP System',
// 	});

// 	if (result.success) {
// 		console.log('✅ Welcome SMS sent successfully');
// 	} else {
// 		console.error('❌ Failed to send welcome SMS:', result.error);
// 	}
// }

// /**
//  * Example: Send order status update
//  */
// export async function exampleOrderStatusUpdate() {
// 	console.log('📱 Testing order status update...');

// 	const result = await sendOrderStatusSMS({
// 		to: '628123456789',
// 		customerName: 'John Doe',
// 		orderNumber: 'ORD-12345',
// 		status: 'sedang dikirim',
// 		trackingNumber: 'JNE123456789',
// 	});

// 	if (result.success) {
// 		console.log('✅ Order status SMS sent successfully');
// 	} else {
// 		console.error('❌ Failed to send order status SMS:', result.error);
// 	}
// }

// /**
//  * Example: Send transaction notification
//  */
// export async function exampleTransactionNotification() {
// 	console.log('📱 Testing transaction notification...');

// 	const result = await ZenzivaService.sendTransactionNotification({
// 		to: '628123456789',
// 		transactionType: 'Pembayaran',
// 		amount: 150000,
// 		transactionId: 'TRX-789012',
// 		timestamp: new Date(),
// 	});

// 	if (result.success) {
// 		console.log('✅ Transaction SMS sent successfully');
// 	} else {
// 		console.error('❌ Failed to send transaction SMS:', result.error);
// 	}
// }

// /**
//  * Example: Send appointment reminder
//  */
// export async function exampleAppointmentReminder() {
// 	console.log('📱 Testing appointment reminder...');

// 	const result = await ZenzivaService.sendAppointmentReminder({
// 		to: '628123456789',
// 		customerName: 'Jane Doe',
// 		appointmentDate: '15 September 2025',
// 		appointmentTime: '10:00',
// 		service: 'Konsultasi Bisnis',
// 		location: 'Office ERP System Jakarta',
// 	});

// 	if (result.success) {
// 		console.log('✅ Appointment reminder SMS sent successfully');
// 	} else {
// 		console.error('❌ Failed to send appointment reminder SMS:', result.error);
// 	}
// }

// /**
//  * Example: Send payment reminder
//  */
// export async function examplePaymentReminder() {
// 	console.log('📱 Testing payment reminder...');

// 	const result = await ZenzivaService.sendPaymentReminder({
// 		to: '628123456789',
// 		customerName: 'John Doe',
// 		invoiceNumber: 'INV-2025-001',
// 		amount: 500000,
// 		dueDate: '20 September 2025',
// 	});

// 	if (result.success) {
// 		console.log('✅ Payment reminder SMS sent successfully');
// 	} else {
// 		console.error('❌ Failed to send payment reminder SMS:', result.error);
// 	}
// }

// /**
//  * Example: Send promotional campaign
//  */
// export async function examplePromotionalCampaign() {
// 	console.log('📱 Testing promotional campaign...');

// 	const recipients = ['628123456789', '628234567890', '628345678901'];

// 	const result = await ZenzivaService.sendPromotion({
// 		recipients,
// 		promoTitle: 'Flash Sale Weekend',
// 		promoDescription: 'Diskon hingga 50% untuk semua kategori produk',
// 		validUntil: '17 September 2025',
// 		promoCode: 'FLASH50',
// 	});

// 	console.log(
// 		`✅ Promotional campaign completed: ${result.success} sent, ${result.failed} failed`,
// 	);
// }

// /**
//  * Example: Send stock alert to admin
//  */
// export async function exampleStockAlert() {
// 	console.log('📱 Testing stock alert...');

// 	const adminPhones = [
// 		'628111222333', // Manager
// 		'628444555666', // Warehouse staff
// 	];

// 	const result = await sendStockAlertSMS({
// 		adminPhones,
// 		productName: 'Laptop ASUS ROG',
// 		currentStock: 2,
// 		minStock: 5,
// 	});

// 	console.log(
// 		`✅ Stock alert sent: ${result.success} delivered, ${result.failed} failed`,
// 	);
// }

// /**
//  * Example: Send birthday greeting
//  */
// export async function exampleBirthdayGreeting() {
// 	console.log('📱 Testing birthday greeting...');

// 	const result = await sendBirthdayGreeting({
// 		to: '628123456789',
// 		customerName: 'Sarah Doe',
// 		promoCode: 'BDAY20',
// 		companyName: 'ERP System',
// 	});

// 	if (result.success) {
// 		console.log('✅ Birthday greeting SMS sent successfully');
// 	} else {
// 		console.error('❌ Failed to send birthday greeting SMS:', result.error);
// 	}
// }

// /**
//  * Example: Send daily sales report
//  */
// export async function exampleDailySalesReport() {
// 	console.log('📱 Testing daily sales report...');

// 	const managementPhones = [
// 		'628777888999', // CEO
// 		'628111222333', // Sales Manager
// 	];

// 	const result = await sendDailySalesReport({
// 		managementPhones,
// 		date: '11 September 2025',
// 		totalSales: 15750000,
// 		totalOrders: 47,
// 		topProduct: 'Laptop Gaming ASUS',
// 	});

// 	console.log(
// 		`✅ Daily report sent: ${result.success} delivered, ${result.failed} failed`,
// 	);
// }

// /**
//  * Example: Send flash sale notification
//  */
// export async function exampleFlashSaleNotification() {
// 	console.log('📱 Testing flash sale notification...');

// 	const vipCustomers = ['628123456789', '628234567890', '628345678901'];

// 	const result = await sendFlashSaleNotification({
// 		recipients: vipCustomers,
// 		productName: 'iPhone 15 Pro',
// 		originalPrice: 20000000,
// 		salePrice: 17000000,
// 		endTime: '23:59 hari ini',
// 		linkOrCode: 'bit.ly/flash-iphone',
// 	});

// 	console.log(
// 		`✅ Flash sale notification sent: ${result.success} delivered, ${result.failed} failed`,
// 	);
// }

// /**
//  * Example: Check SMS balance
//  */
// export async function exampleCheckBalance() {
// 	console.log('📱 Testing balance check...');

// 	const result = await ZenzivaService.checkBalance();

// 	if (result.success) {
// 		console.log('✅ Balance check successful');
// 		console.log('Current balance:', result.balance);
// 	} else {
// 		console.error('❌ Failed to check balance:', result.error);
// 	}
// }

// /**
//  * Example: Phone number validation
//  */
// export async function examplePhoneValidation() {
// 	console.log('📱 Testing phone validation...');

// 	const phoneNumbers = [
// 		'08123456789', // Valid
// 		'628234567890', // Valid
// 		'8345678901', // Valid (missing 0)
// 		'12345', // Invalid
// 		'+62812345678', // Valid
// 		'0812345', // Invalid (too short)
// 	];

// 	const validation = validatePhoneNumbers(phoneNumbers);

// 	console.log('✅ Phone validation results:');
// 	console.log('Valid numbers:', validation.valid);
// 	console.log('Invalid numbers:', validation.invalid);

// 	// Test formatting for display
// 	console.log('\nFormatted for display:');
// 	for (const phone of validation.valid) {
// 		console.log(`${phone} → ${formatPhoneForDisplay(phone)}`);
// 	}
// }

// /**
//  * Example: Calculate SMS cost
//  */
// export async function exampleCostCalculation() {
// 	console.log('📱 Testing cost calculation...');

// 	const message =
// 		'Selamat! Pesanan Anda telah dikonfirmasi dengan nomor ORD-12345. Estimasi pengiriman 2-3 hari kerja. Terima kasih telah berbelanja di toko kami!';
// 	const recipientCount = 1000;

// 	const cost = calculateSMSCost({
// 		messageLength: message.length,
// 		recipientCount,
// 		costPerSMS: 150, // IDR per SMS
// 	});

// 	console.log('✅ Cost calculation:');
// 	console.log(`Message length: ${message.length} characters`);
// 	console.log(`Recipients: ${recipientCount}`);
// 	console.log(`SMS per message: ${cost.smsCount / recipientCount}`);
// 	console.log(`Total SMS: ${cost.smsCount}`);
// 	console.log(
// 		`Cost per recipient: IDR ${cost.costPerRecipient.toLocaleString('id-ID')}`,
// 	);
// 	console.log(`Total cost: IDR ${cost.totalCost.toLocaleString('id-ID')}`);
// }

// /**
//  * Example: Test connection
//  */
// export async function exampleTestConnection() {
// 	console.log('📱 Testing Zenziva connection...');

// 	const result = await ZenzivaService.testConnection();

// 	if (result.success) {
// 		console.log('✅ Zenziva connection is working properly');
// 	} else {
// 		console.error('❌ Zenziva connection failed:', result.error);
// 	}
// }

// /**
//  * Example: Emergency alert system
//  */
// export async function exampleEmergencyAlert() {
// 	console.log('📱 Testing emergency alert...');

// 	const staffPhones = [
// 		'628111222333', // Security
// 		'628444555666', // Manager
// 		'628777888999', // Admin
// 	];

// 	const result = await sendEmergencyAlert({
// 		staffPhones,
// 		alertMessage: 'Kebakaran di gudang lantai 2',
// 		location: 'Gudang Utama Jakarta',
// 		contactPerson: 'Pak Security (08111222333)',
// 	});

// 	console.log(
// 		`✅ Emergency alert sent: ${result.success} delivered, ${result.failed} failed`,
// 	);
// }

// /**
//  * Example: Employee shift reminder
//  */
// export async function exampleShiftReminder() {
// 	console.log('📱 Testing shift reminder...');

// 	const result = await sendShiftReminder({
// 		to: '628123456789',
// 		employeeName: 'Ahmad Santoso',
// 		shiftDate: '12 September 2025',
// 		shiftTime: '08:00-17:00',
// 		location: 'Toko Cabang Surabaya',
// 	});

// 	if (result.success) {
// 		console.log('✅ Shift reminder SMS sent successfully');
// 	} else {
// 		console.error('❌ Failed to send shift reminder SMS:', result.error);
// 	}
// }

// /**
//  * Example: Customer satisfaction survey
//  */
// export async function exampleSatisfactionSurvey() {
// 	console.log('📱 Testing satisfaction survey...');

// 	const result = await sendSatisfactionSurvey({
// 		to: '628123456789',
// 		customerName: 'Maria Sari',
// 		orderNumber: 'ORD-67890',
// 		surveyLink: 'survey.erpSystem.com/s/67890',
// 	});

// 	if (result.success) {
// 		console.log('✅ Satisfaction survey SMS sent successfully');
// 	} else {
// 		console.error('❌ Failed to send satisfaction survey SMS:', result.error);
// 	}
// }

// /**
//  * Example: System maintenance notification
//  */
// export async function exampleMaintenanceNotification() {
// 	console.log('📱 Testing maintenance notification...');

// 	const allUsers = [
// 		'628123456789',
// 		'628234567890',
// 		'628345678901',
// 		'628456789012',
// 	];

// 	const result = await sendMaintenanceNotification({
// 		recipients: allUsers,
// 		maintenanceDate: '15 September 2025',
// 		maintenanceTime: '02:00-06:00',
// 		estimatedDuration: '4 jam',
// 	});

// 	console.log(
// 		`✅ Maintenance notification sent: ${result.success} delivered, ${result.failed} failed`,
// 	);
// }

// /**
//  * Run all examples
//  */
// export async function runAllExamples() {
// 	console.log('🚀 Running all Zenziva SMS examples...\n');

// 	// Basic functionality
// 	await exampleTestConnection();
// 	await exampleCheckBalance();
// 	await examplePhoneValidation();
// 	await exampleCostCalculation();

// 	console.log(`\n${'='.repeat(50)}\n`);

// 	// Message sending examples
// 	await exampleBasicSMS();
// 	await exampleMaskingSMS();
// 	await exampleOTPSMS();
// 	await exampleWelcomeMessage();
// 	await exampleOrderStatusUpdate();
// 	await exampleTransactionNotification();

// 	console.log(`\n${'='.repeat(50)}\n`);

// 	// Business communications
// 	await exampleAppointmentReminder();
// 	await examplePaymentReminder();
// 	await exampleBirthdayGreeting();
// 	await exampleShiftReminder();
// 	await exampleSatisfactionSurvey();

// 	console.log(`\n${'='.repeat(50)}\n`);

// 	// Bulk messaging
// 	await exampleBulkSMS();
// 	await examplePromotionalCampaign();
// 	await exampleFlashSaleNotification();
// 	await exampleMaintenanceNotification();

// 	console.log(`\n${'='.repeat(50)}\n`);

// 	// Administrative alerts
// 	await exampleStockAlert();
// 	await exampleDailySalesReport();
// 	await exampleEmergencyAlert();

// 	console.log('\n✅ All examples completed successfully!');
// }

// /**
//  * Error handling example
//  */
// export async function exampleErrorHandling() {
// 	console.log('📱 Testing error handling...');

// 	try {
// 		// Test with invalid phone number
// 		const result1 = await ZenzivaService.sendSMS({
// 			to: '123', // Invalid phone number
// 			message: 'This should fail',
// 		});

// 		console.log(
// 			'Invalid phone test:',
// 			result1.success ? 'Unexpected success' : `Expected error: ${result1.error}`,
// 		);

// 		// Test with empty message
// 		const result2 = await ZenzivaService.sendSMS({
// 			to: '628123456789',
// 			message: '', // Empty message
// 		});

// 		console.log(
// 			'Empty message test:',
// 			result2.success ? 'Unexpected success' : `Expected error: ${result2.error}`,
// 		);

// 		// Test with very long message
// 		const longMessage = 'A'.repeat(1500); // Too long
// 		const result3 = await ZenzivaService.sendSMS({
// 			to: '628123456789',
// 			message: longMessage,
// 		});

// 		console.log(
// 			'Long message test:',
// 			result3.success ? 'Unexpected success' : `Expected error: ${result3.error}`,
// 		);
// 	} catch (error) {
// 		console.error('Unexpected error in error handling test:', error);
// 	}
// }

// /**
//  * Performance testing
//  */
// export async function examplePerformanceTest() {
// 	console.log('📱 Testing performance with multiple recipients...');

// 	const recipients = Array.from(
// 		{ length: 10 },
// 		(_, i) => `628123456${(789 + i).toString().padStart(3, '0')}`,
// 	);

// 	const startTime = Date.now();

// 	const result = await sendBulkSMSWithProgress({
// 		recipients,
// 		message: 'Performance test message - please ignore',
// 		onProgress: (progress) => {
// 			const elapsed = ((Date.now() - startTime) / 1000).toFixed(2);
// 			console.log(
// 				`Progress: ${progress.current}/${progress.total} (${progress.percentage}%) - ${elapsed}s`,
// 			);
// 		},
// 		delayMs: 500, // Faster for testing
// 	});

// 	const totalTime = ((Date.now() - startTime) / 1000).toFixed(2);
// 	const avgTimePerMessage = (
// 		Number.parseFloat(totalTime) / recipients.length
// 	).toFixed(2);

// 	console.log(`✅ Performance test completed in ${totalTime}s`);
// 	console.log(`Average time per message: ${avgTimePerMessage}s`);
// 	console.log(
// 		`Success rate: ${((result.success / recipients.length) * 100).toFixed(1)}%`,
// 	);
// }
