import type { CollectionConfig } from 'payload'

export const Contacts: CollectionConfig = {
	slug: 'contacts',
	admin: {
		useAsTitle: 'texto',
		defaultColumns: ['texto', 'icono', 'callToAction'],
	},
	access: {
		read: () => true, // Permitir acceso público de lectura
		create: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
		update: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
		delete: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
	},
	fields: [
		{
			name: 'texto',
			label: 'Texto para el boton',
			type: 'text',
			localized: true,
		},
		{
			name: 'icono',
			label: 'Icono',
			type: 'upload',
			relationTo: 'media',
		},
		{
			name: 'callToAction',
			label: 'Si desea que los metodos de contacto sean boton coloque la url o la accion href (solo texto)',
			type: 'text'
		}
	],
}