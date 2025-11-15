import type { CollectionConfig } from 'payload'

export const Banners: CollectionConfig = {
	slug: 'banners',
	admin: {
		useAsTitle: 'title',
		defaultColumns: ['title', 'textButton', 'info', 'callToAction'],
	},
	access: {
		read: () => true, // Permitir acceso público de lectura
		create: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
		update: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
		delete: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
	},
	fields: [
		{
			name: 'title',
			label: 'Titulo',
			type: 'text',
			localized: true,
		},
		{
			name: 'info',
			label: 'Texto del Banner',
			type: 'richText',
			localized: true,
		},
		{
			name:'callToAction',
			label:'Si desea un boton coloque la accion o url del boton (solo texto)',
			type:'text'
		},
		{
			name: 'textButton',
			label: 'Texto del Botón',
			type: 'richText',
			localized: true,
		}
	],
}