// import { cfg } from '@/lib/config';

// interface WhatsAppMessage {
// 	to: string;
// 	type: 'text' | 'template' | 'image' | 'document' | 'audio' | 'video';
// 	text?: {
// 		body: string;
// 		preview_url?: boolean;
// 	};
// 	template?: {
// 		name: string;
// 		language: {
// 			code: string;
// 		};
// 		components?: Array<{
// 			type: string;
// 			parameters: Array<{
// 				type: string;
// 				text?: string;
// 				image?: { link: string };
// 				document?: { link: string; filename: string };
// 			}>;
// 		}>;
// 	};
// 	image?: {
// 		link: string;
// 		caption?: string;
// 	};
// 	document?: {
// 		link: string;
// 		filename: string;
// 		caption?: string;
// 	};
// 	audio?: {
// 		link: string;
// 	};
// 	video?: {
// 		link: string;
// 		caption?: string;
// 	};
// }

// interface WhatsAppResponse {
// 	messaging_product: string;
// 	contacts: Array<{
// 		input: string;
// 		wa_id: string;
// 	}>;
// 	messages: Array<{
// 		id: string;
// 	}>;
// }

// interface WhatsAppError {
// 	error: {
// 		message: string;
// 		type: string;
// 		code: number;
// 		error_data?: {
// 			messaging_product: string;
// 			details: string;
// 		};
// 		error_subcode?: number;
// 		fbtrace_id: string;
// 	};
// }

// class WhatsAppBusinessService {
// 	private readonly baseURL: string;
// 	private readonly accessToken: string;
// 	private readonly phoneNumberId: string;
// 	private readonly apiVersion: string;

// 	constructor() {
// 		this.accessToken = cfg.WHATSAPP_ACCESS_TOKEN;
// 		this.phoneNumberId = cfg.WHATSAPP_PHONE_NUMBER_ID;
// 		this.apiVersion = cfg.WHATSAPP_API_VERSION;
// 		this.baseURL = `https://graph.facebook.com/${this.apiVersion}/${this.phoneNumberId}`;
// 	}

// 	/**
// 	 * Send a text message
// 	 */
// 	async sendTextMessage({
// 		to,
// 		message,
// 		previewUrl = false,
// 	}: {
// 		to: string;
// 		message: string;
// 		previewUrl?: boolean;
// 	}): Promise<{ success: boolean; data?: WhatsAppResponse; error?: string }> {
// 		const payload: WhatsAppMessage = {
// 			to: this.formatPhoneNumber(to),
// 			type: 'text',
// 			text: {
// 				body: message,
// 				preview_url: previewUrl,
// 			},
// 		};

// 		return this.sendMessage(payload);
// 	}

// 	/**
// 	 * Send a template message
// 	 */
// 	async sendTemplateMessage({
// 		to,
// 		templateName,
// 		languageCode = 'en_US',
// 		components = [],
// 	}: {
// 		to: string;
// 		templateName: string;
// 		languageCode?: string;
// 		components?: Array<{
// 			type: string;
// 			parameters: Array<{
// 				type: string;
// 				text?: string;
// 				image?: { link: string };
// 				document?: { link: string; filename: string };
// 			}>;
// 		}>;
// 	}): Promise<{ success: boolean; data?: WhatsAppResponse; error?: string }> {
// 		const payload: WhatsAppMessage = {
// 			to: this.formatPhoneNumber(to),
// 			type: 'template',
// 			template: {
// 				name: templateName,
// 				language: {
// 					code: languageCode,
// 				},
// 				components,
// 			},
// 		};

// 		return this.sendMessage(payload);
// 	}

// 	/**
// 	 * Send an image
// 	 */
// 	async sendImage({
// 		to,
// 		imageUrl,
// 		caption,
// 	}: {
// 		to: string;
// 		imageUrl: string;
// 		caption?: string;
// 	}): Promise<{ success: boolean; data?: WhatsAppResponse; error?: string }> {
// 		const payload: WhatsAppMessage = {
// 			to: this.formatPhoneNumber(to),
// 			type: 'image',
// 			image: {
// 				link: imageUrl,
// 				caption,
// 			},
// 		};

// 		return this.sendMessage(payload);
// 	}

// 	/**
// 	 * Send a document
// 	 */
// 	async sendDocument({
// 		to,
// 		documentUrl,
// 		filename,
// 		caption,
// 	}: {
// 		to: string;
// 		documentUrl: string;
// 		filename: string;
// 		caption?: string;
// 	}): Promise<{ success: boolean; data?: WhatsAppResponse; error?: string }> {
// 		const payload: WhatsAppMessage = {
// 			to: this.formatPhoneNumber(to),
// 			type: 'document',
// 			document: {
// 				link: documentUrl,
// 				filename,
// 				caption,
// 			},
// 		};

// 		return this.sendMessage(payload);
// 	}

// 	/**
// 	 * Send an audio file
// 	 */
// 	async sendAudio({
// 		to,
// 		audioUrl,
// 	}: {
// 		to: string;
// 		audioUrl: string;
// 	}): Promise<{ success: boolean; data?: WhatsAppResponse; error?: string }> {
// 		const payload: WhatsAppMessage = {
// 			to: this.formatPhoneNumber(to),
// 			type: 'audio',
// 			audio: {
// 				link: audioUrl,
// 			},
// 		};

// 		return this.sendMessage(payload);
// 	}

// 	/**
// 	 * Send a video
// 	 */
// 	async sendVideo({
// 		to,
// 		videoUrl,
// 		caption,
// 	}: {
// 		to: string;
// 		videoUrl: string;
// 		caption?: string;
// 	}): Promise<{ success: boolean; data?: WhatsAppResponse; error?: string }> {
// 		const payload: WhatsAppMessage = {
// 			to: this.formatPhoneNumber(to),
// 			type: 'video',
// 			video: {
// 				link: videoUrl,
// 				caption,
// 			},
// 		};

// 		return this.sendMessage(payload);
// 	}

// 	/**
// 	 * Mark message as read
// 	 */
// 	async markAsRead(
// 		messageId: string,
// 	): Promise<{ success: boolean; error?: string }> {
// 		try {
// 			const response = await fetch(`${this.baseURL}/messages`, {
// 				method: 'POST',
// 				headers: {
// 					Authorization: `Bearer ${this.accessToken}`,
// 					'Content-Type': 'application/json',
// 				},
// 				body: JSON.stringify({
// 					messaging_product: 'whatsapp',
// 					status: 'read',
// 					message_id: messageId,
// 				}),
// 			});

// 			if (!response.ok) {
// 				const errorData: WhatsAppError = await response.json();
// 				console.error('WhatsApp mark as read failed:', errorData.error);
// 				return { success: false, error: errorData.error.message };
// 			}

// 			console.log('Message marked as read:', messageId);
// 			return { success: true };
// 		} catch (error) {
// 			const errorMessage =
// 				error instanceof Error ? error.message : 'Unknown error';
// 			console.error('WhatsApp mark as read failed:', errorMessage, error);
// 			return { success: false, error: errorMessage };
// 		}
// 	}

// 	/**
// 	 * Get media URL
// 	 */
// 	async getMediaUrl(
// 		mediaId: string,
// 	): Promise<{ success: boolean; url?: string; error?: string }> {
// 		try {
// 			const response = await fetch(
// 				`https://graph.facebook.com/${this.apiVersion}/${mediaId}`,
// 				{
// 					method: 'GET',
// 					headers: {
// 						Authorization: `Bearer ${this.accessToken}`,
// 					},
// 				},
// 			);

// 			if (!response.ok) {
// 				const errorData: WhatsAppError = await response.json();
// 				console.error('WhatsApp get media URL failed:', errorData.error);
// 				return { success: false, error: errorData.error.message };
// 			}

// 			const data = await response.json();
// 			return { success: true, url: data.url };
// 		} catch (error) {
// 			const errorMessage =
// 				error instanceof Error ? error.message : 'Unknown error';
// 			console.error('WhatsApp get media URL failed:', errorMessage, error);
// 			return { success: false, error: errorMessage };
// 		}
// 	}

// 	/**
// 	 * Download media
// 	 */
// 	async downloadMedia(
// 		mediaUrl: string,
// 	): Promise<{ success: boolean; data?: ArrayBuffer; error?: string }> {
// 		try {
// 			const response = await fetch(mediaUrl, {
// 				method: 'GET',
// 				headers: {
// 					Authorization: `Bearer ${this.accessToken}`,
// 				},
// 			});

// 			if (!response.ok) {
// 				return {
// 					success: false,
// 					error: `HTTP ${response.status}: ${response.statusText}`,
// 				};
// 			}

// 			const data = await response.arrayBuffer();
// 			return { success: true, data };
// 		} catch (error) {
// 			const errorMessage =
// 				error instanceof Error ? error.message : 'Unknown error';
// 			console.error('WhatsApp download media failed:', errorMessage, error);
// 			return { success: false, error: errorMessage };
// 		}
// 	}

// 	/**
// 	 * Verify webhook token
// 	 */
// 	verifyWebhook(mode: string, token: string, challenge: string): string | null {
// 		const verifyToken = cfg.WHATSAPP_WEBHOOK_VERIFY_TOKEN;

// 		if (mode === 'subscribe' && token === verifyToken) {
// 			console.log('WhatsApp webhook verified successfully');
// 			return challenge;
// 		}

// 		console.error('WhatsApp webhook verification failed');
// 		return null;
// 	}

// 	/**
// 	 * Process incoming webhook
// 	 */
// 	processWebhook(body: any): {
// 		success: boolean;
// 		messages?: Array<{
// 			id: string;
// 			from: string;
// 			timestamp: string;
// 			type: string;
// 			text?: { body: string };
// 			image?: { id: string; mime_type: string; sha256: string; caption?: string };
// 			document?: {
// 				id: string;
// 				mime_type: string;
// 				sha256: string;
// 				filename: string;
// 				caption?: string;
// 			};
// 			audio?: { id: string; mime_type: string; sha256: string; voice: boolean };
// 			video?: { id: string; mime_type: string; sha256: string; caption?: string };
// 		}>;
// 		error?: string;
// 	} {
// 		try {
// 			if (!body.entry || !Array.isArray(body.entry)) {
// 				return { success: false, error: 'Invalid webhook payload' };
// 			}

// 			const messages: any[] = [];

// 			for (const entry of body.entry) {
// 				if (entry.changes) {
// 					for (const change of entry.changes) {
// 						if (change.field === 'messages' && change.value?.messages) {
// 							messages.push(...change.value.messages);
// 						}
// 					}
// 				}
// 			}

// 			if (messages.length === 0) {
// 				return { success: true, messages: [] };
// 			}

// 			console.log('Processed WhatsApp messages:', messages.length);
// 			return { success: true, messages };
// 		} catch (error) {
// 			const errorMessage =
// 				error instanceof Error ? error.message : 'Unknown error';
// 			console.error('WhatsApp webhook processing failed:', errorMessage, error);
// 			return { success: false, error: errorMessage };
// 		}
// 	}

// 	/**
// 	 * Core method to send any type of message
// 	 */
// 	private async sendMessage(
// 		payload: WhatsAppMessage,
// 	): Promise<{ success: boolean; data?: WhatsAppResponse; error?: string }> {
// 		try {
// 			// Validate phone number
// 			if (!this.validatePhoneNumber(payload.to)) {
// 				return {
// 					success: false,
// 					error: `Invalid phone number format: ${payload.to}`,
// 				};
// 			}

// 			const requestBody = {
// 				messaging_product: 'whatsapp',
// 				recipient_type: 'individual',
// 				...payload,
// 			};

// 			const response = await fetch(`${this.baseURL}/messages`, {
// 				method: 'POST',
// 				headers: {
// 					Authorization: `Bearer ${this.accessToken}`,
// 					'Content-Type': 'application/json',
// 				},
// 				body: JSON.stringify(requestBody),
// 			});

// 			if (!response.ok) {
// 				const errorData: WhatsAppError = await response.json();
// 				console.error('WhatsApp message send failed:', errorData.error);
// 				return { success: false, error: errorData.error.message };
// 			}

// 			const data: WhatsAppResponse = await response.json();
// 			console.log('WhatsApp message sent successfully:', data.messages[0]?.id);
// 			return { success: true, data };
// 		} catch (error) {
// 			const errorMessage =
// 				error instanceof Error ? error.message : 'Unknown error';
// 			console.error('WhatsApp message send failed:', errorMessage, error);
// 			return { success: false, error: errorMessage };
// 		}
// 	}

// 	/**
// 	 * Format phone number to WhatsApp format (without + and spaces)
// 	 */
// 	private formatPhoneNumber(phoneNumber: string): string {
// 		// Remove all non-digit characters except +
// 		let formatted = phoneNumber.replace(/[^\d+]/g, '');

// 		// Remove + if present
// 		if (formatted.startsWith('+')) {
// 			formatted = formatted.substring(1);
// 		}

// 		return formatted;
// 	}

// 	/**
// 	 * Validate phone number format
// 	 */
// 	private validatePhoneNumber(phoneNumber: string): boolean {
// 		const formatted = this.formatPhoneNumber(phoneNumber);
// 		// Basic validation: should be 10-15 digits
// 		return /^\d{10,15}$/.test(formatted);
// 	}
// }

// // Export singleton instance
// export const WhatsAppService = new WhatsAppBusinessService();

// // Export types for external use
// export type { WhatsAppMessage, WhatsAppResponse, WhatsAppError };
