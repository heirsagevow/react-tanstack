// /**
//  * WhatsApp Integration Examples using Meta Cloud API
//  *
//  * This file demonstrates how to use the WhatsApp Business API integration
//  * Make sure to set up your environment variables first:
//  *
//  * WHATSAPP_ACCESS_TOKEN=your_access_token
//  * WHATSAPP_PHONE_NUMBER_ID=your_phone_number_id
//  * WHATSAPP_BUSINESS_ACCOUNT_ID=your_business_account_id
//  * WHATSAPP_WEBHOOK_VERIFY_TOKEN=your_webhook_verify_token
//  * WHATSAPP_API_VERSION=v21.0 (optional, defaults to v21.0)
//  */

// import { WhatsAppService } from './index';
// import {
// 	handleIncomingMessage,
// 	handleVerification,
// 	sendAppointmentReminder,
// 	sendBroadcast,
// 	sendOrderConfirmation,
// } from './utils';

// /**
//  * Example: Send a simple text message
//  */
// export async function exampleSendText() {
// 	const result = await WhatsAppService.sendTextMessage({
// 		to: '628123456789', // Phone number in international format without +
// 		message: 'Hello from our ERP system! How can we help you today?',
// 		previewUrl: true, // Enable URL preview if message contains links
// 	});

// 	if (result.success) {
// 		console.log('Message sent successfully:', result.data?.messages[0]?.id);
// 	} else {
// 		console.error('Failed to send message:', result.error);
// 	}
// }

// /**
//  * Example: Send a template message (requires pre-approved template)
//  */
// export async function exampleSendTemplate() {
// 	const result = await WhatsAppService.sendTemplateMessage({
// 		to: '628123456789',
// 		templateName: 'hello_world', // This is a default template provided by Meta
// 		languageCode: 'en_US',
// 	});

// 	if (result.success) {
// 		console.log(
// 			'Template message sent successfully:',
// 			result.data?.messages[0]?.id,
// 		);
// 	} else {
// 		console.error('Failed to send template message:', result.error);
// 	}
// }

// /**
//  * Example: Send an image
//  */
// export async function exampleSendImage() {
// 	const result = await WhatsAppService.sendImage({
// 		to: '628123456789',
// 		imageUrl: 'https://example.com/image.jpg',
// 		caption: 'Check out our new product!',
// 	});

// 	if (result.success) {
// 		console.log('Image sent successfully:', result.data?.messages[0]?.id);
// 	} else {
// 		console.error('Failed to send image:', result.error);
// 	}
// }

// /**
//  * Example: Send a document
//  */
// export async function exampleSendDocument() {
// 	const result = await WhatsAppService.sendDocument({
// 		to: '628123456789',
// 		documentUrl: 'https://example.com/invoice.pdf',
// 		filename: 'invoice_12345.pdf',
// 		caption: 'Your invoice is ready!',
// 	});

// 	if (result.success) {
// 		console.log('Document sent successfully:', result.data?.messages[0]?.id);
// 	} else {
// 		console.error('Failed to send document:', result.error);
// 	}
// }

// /**
//  * Example: Send order confirmation
//  */
// export async function exampleOrderConfirmation() {
// 	const result = await sendOrderConfirmation({
// 		to: '628123456789',
// 		orderNumber: 'ORD-12345',
// 		orderTotal: 125.5,
// 		orderItems: [
// 			{ name: 'Product A', quantity: 2, price: 50.0 },
// 			{ name: 'Product B', quantity: 1, price: 25.5 },
// 		],
// 	});

// 	if (result.success) {
// 		console.log('Order confirmation sent successfully');
// 	} else {
// 		console.error('Failed to send order confirmation:', result.error);
// 	}
// }

// /**
//  * Example: Send appointment reminder
//  */
// export async function exampleAppointmentReminder() {
// 	const result = await sendAppointmentReminder({
// 		to: '628123456789',
// 		appointmentDate: 'September 15, 2025',
// 		appointmentTime: '10:00 AM',
// 		service: 'Dental Cleaning',
// 	});

// 	if (result.success) {
// 		console.log('Appointment reminder sent successfully');
// 	} else {
// 		console.error('Failed to send appointment reminder:', result.error);
// 	}
// }

// /**
//  * Example: Send broadcast message to multiple recipients
//  */
// export async function exampleBroadcast() {
// 	const result = await sendBroadcast({
// 		recipients: ['628123456789', '628987654321', '628555666777'],
// 		message:
// 			'🎉 Special promotion! Get 20% off on all products this weekend only!',
// 	});

// 	console.log(
// 		`Broadcast results: ${result.success} sent, ${result.failed} failed`,
// 	);
// 	if (result.errors.length > 0) {
// 		console.log('Errors:', result.errors);
// 	}
// }

// /**
//  * Example: Webhook handler for Express.js route
//  */
// export function setupWebhookRoutes(app: any) {
// 	// Webhook verification (GET request)
// 	app.get('/webhooks/whatsapp', (req: any, res: any) => {
// 		const mode = req.query['hub.mode'];
// 		const token = req.query['hub.verify_token'];
// 		const challenge = req.query['hub.challenge'];

// 		const result = handleVerification(mode, token, challenge);
// 		res.status(result.status).send(result.body);
// 	});

// 	// Webhook message handler (POST request)
// 	app.post('/webhooks/whatsapp', async (req: any, res: any) => {
// 		const result = await handleIncomingMessage(req.body);
// 		res.status(result.status).send(result.body);
// 	});
// }

// /**
//  * Example: Test WhatsApp connection by sending a test message
//  */
// export async function exampleTestConnection() {
// 	try {
// 		// Test connection by trying to send a message to a test number
// 		const result = await WhatsAppService.sendTextMessage({
// 			to: '628123456789', // Replace with a test phone number
// 			message: 'Connection test - please ignore',
// 		});

// 		if (result.success) {
// 			console.log('✅ WhatsApp connection is working properly');
// 		} else {
// 			console.error('❌ WhatsApp connection failed:', result.error);
// 		}
// 	} catch (error) {
// 		console.error('❌ WhatsApp connection test error:', error);
// 	}
// }

// /**
//  * Example usage in your application
//  */
// export async function runExamples() {
// 	console.log('🚀 Testing WhatsApp Integration...');

// 	// First, test the connection
// 	await exampleTestConnection();

// 	// Send different types of messages
// 	await exampleSendText();
// 	await exampleSendTemplate();
// 	await exampleSendImage();
// 	await exampleSendDocument();

// 	// Send business-specific messages
// 	await exampleOrderConfirmation();
// 	await exampleAppointmentReminder();

// 	// Send broadcast message
// 	await exampleBroadcast();

// 	console.log('✅ All examples completed');
// }

// /**
//  * Error handling example
//  */
// export async function exampleErrorHandling() {
// 	try {
// 		const result = await WhatsAppService.sendTextMessage({
// 			to: 'invalid-phone-number',
// 			message: 'This will fail',
// 		});

// 		if (!result.success) {
// 			console.error('Expected error:', result.error);
// 		}
// 	} catch (error) {
// 		console.error('Unexpected error:', error);
// 	}
// }

// /**
//  * Rate limiting example
//  */
// export async function exampleRateLimit() {
// 	const phoneNumbers = ['628123456789', '628987654321'];

// 	for (const phone of phoneNumbers) {
// 		await WhatsAppService.sendTextMessage({
// 			to: phone,
// 			message: 'Bulk message with rate limiting',
// 		});

// 		// Add delay between messages to respect rate limits
// 		await new Promise((resolve) => setTimeout(resolve, 1000));
// 	}
// }
