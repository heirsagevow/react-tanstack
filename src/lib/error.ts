class WrappedError extends Error {
	originalError: Error;

	constructor(message: string, originalError: Error) {
		// Chain the messages - if originalError is also WrappedError, chain the messages
		const chainedMessage =
			originalError instanceof WrappedError
				? `${message}: ${originalError.message}`
				: `${message}: ${originalError.message}`;

		super(chainedMessage);
		this.name = 'WrappedError';
		this.originalError = originalError;

		// Optionally preserve stack trace
		if (originalError.stack) {
			this.stack = `${this.stack}\nCaused by: ${originalError.stack}`;
		}
	}
}

// Helper function
export function wrapError(err: unknown, message: string): WrappedError {
	if (err instanceof Error) {
		return new WrappedError(message, err);
	}
	return new WrappedError(message, new Error(String(err)));
}
