import type { CollectionConfig } from 'payload'

export const Posts: CollectionConfig = {
	slug: 'posts',
	admin: {
		useAsTitle: 'title',
		defaultColumns: ['title'], // columnas visibles
	},
	access: {
		read: () => true,
		create: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
		update: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
		delete: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
	},
	fields: [
		{
			name: 'title',
			label: 'Title',
			type: 'text',
			required: true,
			localized: true,
		},
	],
}