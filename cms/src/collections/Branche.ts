import type { CollectionConfig } from 'payload'

export const Branche: CollectionConfig = {
	slug: 'branche',
	admin: {
		useAsTitle: 'name',
		defaultColumns: ['name', 'address'],
	},
	access: {
		read: () => true, // Permitir acceso público de lectura
		create: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
		update: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
		delete: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
	},
	fields: [
		{
			name: 'name',
			label: 'Nombre de la sucursal',
			type: 'text',
			localized: true,
			required: true,
		},
		{
			name: 'address',
			label: 'Texto de la sección',
			type: 'richText',
			localized: true,
		},
		{
			name: 'telefonos',
			label: 'Telefonos:',
			type: 'array',
			admin: {
				className: 'ida-array-cols-4',
			},
			fields: [
				{
					name: 'icono',
					label: 'Icono (opcional)',
					type: 'upload',
					relationTo: 'media',
				},
				{
					name: 'tel',
					label: 'Numero de teléfono',
					type: 'text',
					localized: true,
				},
				{
					name: 'tipo',
					label: 'Tipo de numero telefonico:',
					type: 'select',
					options: [
						{ label: 'Fijo', value: 'fijo' },
						{ label: 'Celular', value: 'mobile' },
						{ label: 'WhatsApp', value: 'whastsapp' },
					],
				},
			]
		},
		{
			name: 'callToAction',
			label: 'Si desea que los metodos de contacto sean boton coloque la url o la accion href (solo texto)',
			type: 'text'
		}
	],
}