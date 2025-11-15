// utils/tagSchemas.ts
import { z } from 'astro:content';

export const attributeSchema = z.object({
	attributeTag: z.string(),
	valueAttributeTag: z.string(),
	id: z.string().optional()
});

export const metaTagSchema = z.object({
	attributes: z.array(attributeSchema),
	valueTag: z.string().optional(),
	carga: z.string().optional(),
	id: z.string().optional()
});