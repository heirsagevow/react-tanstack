import { z } from 'zod';

export const leaveActivity = z.object({
	id: z.number().int().positive(),
	leaveId: z.number().int().positive(),
	action: z.string(),
	note: z.string().nullable(),
	createdBy: z.string(),
	createdAt: z.date(),
});
