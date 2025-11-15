import type { CollectionConfig } from 'payload'

export const Users: CollectionConfig = {
	slug: 'users',
	admin: {
		useAsTitle: 'username',
	},
	auth: {
		loginWithUsername: {
			allowEmailLogin: true, // default: false
			requireEmail: true, // default: false
		},
	},
	access: {
		// Solo superadmin puede crear usuarios
		read: ({ req: { user } }) => {
			if (!user) return false;
			if (user.role === 'superadmin') return true;
			return { id: { equals: user.id } }; // Usuarios solo se ven a sí mismos
		},
		create: ({ req: { user } }) => Boolean(user && user.role === 'superadmin'),
		update: ({ req: { user } }) => Boolean(user && user.role === 'superadmin'),
		delete: ({ req: { user } }) => Boolean(user && user.role === 'superadmin')
	},
	fields: [
		{
			name: 'role',
			type: 'select',
			options: [
				{ label: 'Super Admin', value: 'superadmin' },
				{ label: 'Developer', value: 'developer' },
				{ label: 'Administrador', value: 'admin' },
				{ label: 'SEO', value: 'seo' },
				{ label: 'Diseñador', value: 'design' },
				{ label: 'Editor', value: 'editor' },
				{ label: 'Auditor', value: 'auditor' },
				{ label: 'Demo', value: 'demo' }
			],
			defaultValue: 'editor',
			required: true,
			admin: {
				condition: (data, siblingData, { user }) => Boolean(user && user.role === 'superadmin'),
			},
			access: {
				read: () => true,
				create: ({ req: { user } }) => Boolean(user && user.role === 'superadmin'),
				update: ({ req: { user } }) => Boolean(user && user.role === 'superadmin')
			},
		},
	],

}
