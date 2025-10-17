import CryptoJS from 'crypto-js';
import { cfg } from './config';

/**
 * Encrypts a string using AES encryption
 */
export function encrypt(text: string): string {
	return CryptoJS.AES.encrypt(text, cfg.APP_SECRET).toString();
}

/**
 * Decrypts a string using AES encryption
 */
export function decrypt(encryptedText: string): string {
	const bytes = CryptoJS.AES.decrypt(encryptedText, cfg.APP_SECRET);
	return bytes.toString(CryptoJS.enc.Utf8);
}

/**
 * Encrypts data for URL-safe transmission
 */
export function encryptUrlSafe(text: string): string {
	const encrypted = encrypt(text);
	return Buffer.from(encrypted).toString('base64url');
}

/**
 * Decrypts data from URL-safe transmission
 */
export function decryptUrlSafe(encryptedText: string): string {
	const encrypted = Buffer.from(encryptedText, 'base64url').toString();
	return decrypt(encrypted);
}
