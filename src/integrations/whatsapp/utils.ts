// import { WhatsAppService } from './index';

// /**
//  * WhatsApp webhook handler functions using Meta Cloud API
//  */

// /**
//  * Handle webhook verification (GET request)
//  */
// export function handleVerification(
// 	mode: string | null,
// 	token: string | null,
// 	challenge: string | null,
// ): { status: number; body: string } {
// 	if (!mode || !token || !challenge) {
// 		console.error('WhatsApp webhook verification: Missing parameters');
// 		return { status: 400, body: 'Bad Request' };
// 	}

// 	const verificationResult = WhatsAppService.verifyWebhook(
// 		mode,
// 		token,
// 		challenge,
// 	);

// 	if (verificationResult) {
// 		return { status: 200, body: verificationResult };
// 	}

// 	return { status: 403, body: 'Forbidden' };
// }

// /**
//  * Handle incoming webhook messages (POST request)
//  */
// export async function handleIncomingMessage(
// 	body: any,
// ): Promise<{ status: number; body: string }> {
// 	try {
// 		const result = WhatsAppService.processWebhook(body);

// 		if (!result.success) {
// 			console.error('WhatsApp webhook processing failed:', result.error);
// 			return { status: 400, body: result.error || 'Bad Request' };
// 		}

// 		// Process each message
// 		if (result.messages && result.messages.length > 0) {
// 			for (const message of result.messages) {
// 				await processMessage(message);
// 			}
// 		}

// 		return { status: 200, body: 'OK' };
// 	} catch (error) {
// 		console.error('WhatsApp webhook handler error:', error);
// 		return { status: 500, body: 'Internal Server Error' };
// 	}
// }

// /**
//  * Process individual message
//  */
// async function processMessage(message: any): Promise<void> {
// 	try {
// 		console.log(
// 			`Processing WhatsApp message from ${message.from}:`,
// 			message.type,
// 		);

// 		// Mark message as read
// 		await WhatsAppService.markAsRead(message.id);

// 		// Handle different message types
// 		switch (message.type) {
// 			case 'text':
// 				await handleTextMessage(message);
// 				break;
// 			case 'image':
// 				await handleImageMessage(message);
// 				break;
// 			case 'document':
// 				await handleDocumentMessage(message);
// 				break;
// 			case 'audio':
// 				await handleAudioMessage(message);
// 				break;
// 			case 'video':
// 				await handleVideoMessage(message);
// 				break;
// 			default:
// 				console.log(`Unhandled message type: ${message.type}`);
// 		}
// 	} catch (error) {
// 		console.error('Error processing message:', error);
// 	}
// }

// /**
//  * Handle text messages
//  */
// async function handleTextMessage(message: any): Promise<void> {
// 	const text = message.text?.body?.toLowerCase() || '';
// 	const from = message.from;

// 	console.log(`Text message from ${from}: ${text}`);

// 	// Simple auto-reply logic (you can customize this)
// 	if (text.includes('hello') || text.includes('hi')) {
// 		await WhatsAppService.sendTextMessage({
// 			to: from,
// 			message: 'Hello! Thank you for contacting us. How can we help you today?',
// 		});
// 	} else if (text.includes('help')) {
// 		await WhatsAppService.sendTextMessage({
// 			to: from,
// 			message:
// 				'Here are some things I can help you with:\n• General information\n• Support\n• Orders\n\nPlease let me know what you need!',
// 		});
// 	} else {
// 		await WhatsAppService.sendTextMessage({
// 			to: from,
// 			message: 'Thank you for your message. Our team will get back to you soon!',
// 		});
// 	}
// }

// /**
//  * Handle image messages
//  */
// async function handleImageMessage(message: any): Promise<void> {
// 	const from = message.from;
// 	const imageId = message.image?.id;
// 	const caption = message.image?.caption || '';

// 	console.log(`Image message from ${from}, ID: ${imageId}, Caption: ${caption}`);

// 	// You can download and process the image here
// 	if (imageId) {
// 		const mediaResult = await WhatsAppService.getMediaUrl(imageId);
// 		if (mediaResult.success && mediaResult.url) {
// 			console.log(`Image URL: ${mediaResult.url}`);
// 			// Download and process the image if needed
// 		}
// 	}

// 	await WhatsAppService.sendTextMessage({
// 		to: from,
// 		message: 'Thank you for sharing the image! Our team will review it shortly.',
// 	});
// }

// /**
//  * Handle document messages
//  */
// async function handleDocumentMessage(message: any): Promise<void> {
// 	const from = message.from;
// 	const documentId = message.document?.id;
// 	const filename = message.document?.filename || 'document';
// 	const caption = message.document?.caption || '';

// 	console.log(
// 		`Document message from ${from}, ID: ${documentId}, Filename: ${filename}, Caption: ${caption}`,
// 	);

// 	// You can download and process the document here
// 	if (documentId) {
// 		const mediaResult = await WhatsAppService.getMediaUrl(documentId);
// 		if (mediaResult.success && mediaResult.url) {
// 			console.log(`Document URL: ${mediaResult.url}`);
// 			// Download and process the document if needed
// 		}
// 	}

// 	await WhatsAppService.sendTextMessage({
// 		to: from,
// 		message: `Thank you for sharing the document "${filename}". We'll review it and get back to you.`,
// 	});
// }

// /**
//  * Handle audio messages
//  */
// async function handleAudioMessage(message: any): Promise<void> {
// 	const from = message.from;
// 	const audioId = message.audio?.id;
// 	const isVoice = message.audio?.voice || false;

// 	console.log(`Audio message from ${from}, ID: ${audioId}, Voice: ${isVoice}`);

// 	// You can download and process the audio here
// 	if (audioId) {
// 		const mediaResult = await WhatsAppService.getMediaUrl(audioId);
// 		if (mediaResult.success && mediaResult.url) {
// 			console.log(`Audio URL: ${mediaResult.url}`);
// 			// Download and process the audio if needed
// 		}
// 	}

// 	const messageType = isVoice ? 'voice message' : 'audio file';
// 	await WhatsAppService.sendTextMessage({
// 		to: from,
// 		message: `Thank you for the ${messageType}! We'll listen to it and respond accordingly.`,
// 	});
// }

// /**
//  * Handle video messages
//  */
// async function handleVideoMessage(message: any): Promise<void> {
// 	const from = message.from;
// 	const videoId = message.video?.id;
// 	const caption = message.video?.caption || '';

// 	console.log(`Video message from ${from}, ID: ${videoId}, Caption: ${caption}`);

// 	// You can download and process the video here
// 	if (videoId) {
// 		const mediaResult = await WhatsAppService.getMediaUrl(videoId);
// 		if (mediaResult.success && mediaResult.url) {
// 			console.log(`Video URL: ${mediaResult.url}`);
// 			// Download and process the video if needed
// 		}
// 	}

// 	await WhatsAppService.sendTextMessage({
// 		to: from,
// 		message: 'Thank you for the video! Our team will review it shortly.',
// 	});
// }

// /**
//  * WhatsApp utility functions using Meta Cloud API
//  */

// /**
//  * Send notification to multiple recipients
//  */
// export async function sendBroadcast({
// 	recipients,
// 	message,
// }: {
// 	recipients: string[];
// 	message: string;
// }): Promise<{ success: number; failed: number; errors: string[] }> {
// 	let success = 0;
// 	let failed = 0;
// 	const errors: string[] = [];

// 	for (const recipient of recipients) {
// 		try {
// 			const result = await WhatsAppService.sendTextMessage({
// 				to: recipient,
// 				message,
// 			});

// 			if (result.success) {
// 				success++;
// 			} else {
// 				failed++;
// 				errors.push(`${recipient}: ${result.error}`);
// 			}

// 			// Add delay to avoid rate limiting (Meta Cloud API has rate limits)
// 			await new Promise((resolve) => setTimeout(resolve, 100));
// 		} catch (error) {
// 			failed++;
// 			const errorMessage =
// 				error instanceof Error ? error.message : 'Unknown error';
// 			errors.push(`${recipient}: ${errorMessage}`);
// 		}
// 	}

// 	return { success, failed, errors };
// }

// /**
//  * Send order confirmation using Meta Cloud API
//  */
// export async function sendOrderConfirmation({
// 	to,
// 	orderNumber,
// 	orderTotal,
// 	orderItems,
// }: {
// 	to: string;
// 	orderNumber: string;
// 	orderTotal: number;
// 	orderItems: Array<{ name: string; quantity: number; price: number }>;
// }): Promise<{ success: boolean; error?: string }> {
// 	let itemsList = '';
// 	for (const item of orderItems) {
// 		itemsList += `• ${item.name} (${item.quantity}x) - $${item.price.toFixed(2)}\n`;
// 	}

// 	const message = `✅ *Order Confirmed!*

// Order #: ${orderNumber}
// Total: $${orderTotal.toFixed(2)}

// Items:
// ${itemsList}

// Thank you for your order! We'll notify you when it's ready for pickup/delivery.`;

// 	return WhatsAppService.sendTextMessage({
// 		to,
// 		message,
// 	});
// }

// /**
//  * Send appointment reminder using Meta Cloud API
//  */
// export async function sendAppointmentReminder({
// 	to,
// 	appointmentDate,
// 	appointmentTime,
// 	service,
// }: {
// 	to: string;
// 	appointmentDate: string;
// 	appointmentTime: string;
// 	service: string;
// }): Promise<{ success: boolean; error?: string }> {
// 	const message = `🗓️ *Appointment Reminder*

// Date: ${appointmentDate}
// Time: ${appointmentTime}
// Service: ${service}

// Please arrive 15 minutes early. If you need to reschedule, please let us know at least 24 hours in advance.`;

// 	return WhatsAppService.sendTextMessage({
// 		to,
// 		message,
// 	});
// }

// /**
//  * Send payment reminder using Meta Cloud API
//  */
// export async function sendPaymentReminder({
// 	to,
// 	invoiceNumber,
// 	amount,
// 	dueDate,
// }: {
// 	to: string;
// 	invoiceNumber: string;
// 	amount: number;
// 	dueDate: string;
// }): Promise<{ success: boolean; error?: string }> {
// 	const message = `💰 *Payment Reminder*

// Invoice: ${invoiceNumber}
// Amount: $${amount.toFixed(2)}
// Due Date: ${dueDate}

// Please make your payment before the due date to avoid late fees. If you have any questions, please contact us.`;

// 	return WhatsAppService.sendTextMessage({
// 		to,
// 		message,
// 	});
// }

// /**
//  * Send welcome message with template (Meta Cloud API supports message templates)
//  */
// export async function sendWelcomeTemplate({
// 	to,
// 	customerName,
// }: {
// 	to: string;
// 	customerName: string;
// }): Promise<{ success: boolean; error?: string }> {
// 	// This uses a template message - you need to create and approve templates in Meta Business Manager
// 	return WhatsAppService.sendTemplateMessage({
// 		to,
// 		templateName: 'welcome_message', // Replace with your approved template name
// 		languageCode: 'en_US',
// 		components: [
// 			{
// 				type: 'body',
// 				parameters: [
// 					{
// 						type: 'text',
// 						text: customerName,
// 					},
// 				],
// 			},
// 		],
// 	});
// }

// /**
//  * Send OTP verification using template (Meta Cloud API)
//  */
// export async function sendOTPVerification({
// 	to,
// 	otpCode,
// }: {
// 	to: string;
// 	otpCode: string;
// }): Promise<{ success: boolean; error?: string }> {
// 	// This uses a template message - you need to create and approve OTP templates in Meta Business Manager
// 	return WhatsAppService.sendTemplateMessage({
// 		to,
// 		templateName: 'otp_verification', // Replace with your approved template name
// 		languageCode: 'en_US',
// 		components: [
// 			{
// 				type: 'body',
// 				parameters: [
// 					{
// 						type: 'text',
// 						text: otpCode,
// 					},
// 				],
// 			},
// 		],
// 	});
// }

// // Re-export the main service
// export { WhatsAppService } from './index';
