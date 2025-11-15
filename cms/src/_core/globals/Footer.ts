import { GlobalConfig } from 'payload'

export const Footer: GlobalConfig = {
	slug: 'footer',
	access: {
		read: () => true, // Permitir acceso público de lectura
		update: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
	},
	fields: [
		{
			name: 'body',
			label: 'Información para esta sección web',
			type: 'group',
			fields: [
				{
					type: 'collapsible',
					label: 'CONTACTO',
					admin: {
						className: 'ida-card-collapsible',
					},
					fields: [
						{
							name: 'footer',
							label: 'SECCIÓN CONTACTO',
							type: 'group',
							admin: {
								hideGutter: true,
							},
							fields: [
								{
									name: 'h2',
									label: 'Titulo o texto para el bloque de contactos (Opcional segun el diseño)',
									type: 'text',
									localized: true,
								},
								{
									name: 'contacts',
									label: 'Datos de Contacto',
									type: 'relationship',
									relationTo: 'contacts', // ← este es el slug de tu colección
									hasMany: true,          // ← puedes elegir uno o varios
								},
								{
									label: 'Subsección para sucursales',
									type: 'group',
									fields:[
										{
											name: 'title_tels',
											label: 'Titulo sobre telefonos',
											type: 'text',
											localized: true,
										},
										{
											name: 'branche',
											label: 'Sucursales',
											type: 'relationship',
											relationTo: 'branche', // ← este es el slug de tu colección
											hasMany: true,          // ← puedes elegir uno o varios
										},
									]
								},
								{
									name: 'images',
									label: 'Imagenes para el Footer',
									type: 'group',
									admin: {
										hideGutter: true,
										className: 'ida-constant ida-constant-cols-4',
									},
									fields: [
										{
											name: 'logo_footer',
											label: 'Logo Footer',
											type: 'upload',
											relationTo: 'media',
										},
										{
											name: 'fondo_footer',
											label: 'Fondo Footer',
											type: 'upload',
											relationTo: 'relleno',
										},
									]
								},
							],
						},
					]
				},
				
				{
					type: 'collapsible',
					label: 'POLÍTICAS Y CONDICIONES',
					admin: {
						className: 'ida-card-collapsible',
					},
					fields: [
						{
							name: 'policies',
							label: 'SECCIÓN POLÍTICAS Y CONDICIONES',
							type: 'group',
							admin: {
								hideGutter: true,
							},
							fields: [
								{
									name: 'h2',
									label: 'Titulo de la sección H2',
									type: 'text',
									localized: true,
								},
								{
									name: 'text',
									label: 'Texto de la sección',
									type: 'richText',
									localized: true,
								},
								{
									name: 'derechos',
									label: 'Texto Derechos Reservados',
									type: 'richText',
									localized: true,
								}
							],
						},
					]
				},
			],
		},
		//{
		//	name: 'extras',
		//	label: 'Extras',
		//	type: 'group',
		//	fields: [
		//		{
		//			type: 'row',
		//			fields: [
		//			]
		//		}
		//	]
		//}
	],
}