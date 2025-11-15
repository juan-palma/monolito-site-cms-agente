import { formatListDrawerSlug } from '@payloadcms/ui/elements/ListDrawer'
import { flushAllTraces } from 'next/dist/trace'
import type { CollectionConfig } from 'payload'

export const Sliders: CollectionConfig = {
	slug: 'sliders',
	admin: {
		useAsTitle: 'name',
		defaultColumns: ['name', 'settings.areas', 'callToAction', 'settings.activo'],
	},
	access: {
		read: () => true, // Permitir acceso público de lectura
		create: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
		update: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
		delete: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
	},
	fields: [
		{
			type: 'group',
			label: 'Información del Slider',
			fields: [
				{
					name: 'name',
					label: 'Nombre del slider',
					type: 'text',
					localized: true,
				},
				{
					name: 'info',
					label: 'Bloque de Texto del Slider',
					type: 'richText',
					localized: true,
				},
				{
					name: 'images',
					label: 'Elementos gráficos para los sliders',
					type: 'group',
					admin: {
						hideGutter: true,
						className: 'ida-constant-off ida-constant-cols-1',
					},
					fields: [
						{
							name: 'imagePrincipal',
							label: 'Imagen Principal del slider',
							type: 'upload',
							relationTo: 'responsive',
						},
						{
							name: 'hovers',
							label: 'Imagenes Flotantes',
							type: 'array',
							fields: [
								{
									type: 'group',
									name: 'hover',
									label: 'Imagen Hover',
									admin: {
										hideGutter: true,
										className: 'ida-constant ida-constant-cols-2',
									},
									fields: [
										{
											type: 'group',
											fields: [
												{
													name: 'image',
													label: 'Imagen Hover',
													type: 'upload',
													relationTo: 'responsive',
												},
												{
													name: 'position',
													label: 'Posición de la imagen',
													type: 'select',
													options: [
														{ label: 'Por debajo', value: 'below' },
														{ label: 'Por encima', value: 'on' },
													],
													defaultValue: 'below',
												},
											],
										},
									],
								},
							],
						},
						{
							name: 'maxWidth',
							label: 'Limite maximo del ancho del bloque de imagenes',
							type: 'text',
						},
					],
				},
			]
		},
		{
			type: 'collapsible',
			label: 'Estilos del Sliders',
			fields: [
				{
					name: 'styles',
					label: 'Estilos del slider',
					type: 'group',
					admin: {
						hideGutter: false,
						className: 'ida-constant ida-constant-cols-3',
					},
					fields: [
						{
							name: 'background_image',
							label: 'Imagen de fondo (opcional)',
							type: 'upload',
							relationTo: 'relleno',
						},
						{
							name: 'background_color',
							label: 'Color de fondo (opcional)',
							type: 'text',
							admin: {
								components: {
									Field: '/components/payload/dashboard/fields/ColorPicker',
								},
							}
						},
						{
							name: 'titleColor',
							label: 'Color para el titulo (opcional)',
							type: 'text',
							admin: {
								components: {
									Field: '/components/payload/dashboard/fields/ColorPicker',
								},
							}
						},
						{
							name: 'textColor',
							label: 'Color de textos (opcional)',
							type: 'text',
							admin: {
								components: {
									Field: '/components/payload/dashboard/fields/ColorPicker',
								},
							}
						}
					],
				},
			]
		},
		{
			type: 'collapsible',
			label: 'Configuración del Slider',
			fields: [
				{
					type: 'group',
					name: 'settings',
					label: 'Configuraciónes del Slider',
					admin: {
						hideGutter: false,
					},
					fields: [
						{
							name: 'areas', // required
							type: 'select', // required
							index: true,
							admin: {
								placeholder: 'Elja una area',
								description: 'Selecciona el area al que pertenece este slider',
							},
							options: [
								{ label: 'Inicio', value: 'inicio', },
								{ label: 'Extra', value: 'extra', },
								{ label: 'Destacada', value: 'destacada', },
								{ label: 'Ofertas', value: 'ofertas', },
							],
						},
						{
							name: 'callToAction',
							label: 'Call to Action del slider (opcional)',
							type: 'text',
							admin: {
								width: '33%',
							}
						},
						{
							type: "group",
							fields: [
								{
									type: 'row',
									admin: {
										className: 'ida-constant',
									},
									fields: [
										{
											name: 'justifyBlock',
											label: 'Alineacion de los Bloques Info-Imagen',
											type: 'select',
											options: [
												{ label: 'Center', value: 'center' },
												{ label: 'Izquierda', value: 'flex-start' },
												{ label: 'Derecha', value: 'flex-end' },
												{ label: 'Espacio enmedio', value: 'space-between' },
												{ label: 'Espacio Repartido', value: 'space-evenly' },
											],
											admin: {
												width: '35%',
											},
											defaultValue: 'center',
										},
										{
											name: 'justifyContent',
											label: 'Alineacion de elementos dentro de Info',
											type: 'select',
											options: [
												{ label: 'Center', value: 'center' },
												{ label: 'Izquierda', value: 'flex-start' },
												{ label: 'Derecha', value: 'flex-end' },
											],
											admin: {
												width: '35%',
											},
											defaultValue: 'center',
										},
										{
											name: 'justifyImage',
											label: 'Alineacion de la Imagen',
											type: 'select',
											options: [
												{ label: 'Center', value: 'center' },
												{ label: 'Izquierda', value: 'flex-start' },
												{ label: 'Derecha', value: 'flex-end' },
											],
											admin: {
												width: '35%',
											},
											defaultValue: 'center',
										},
										{
											name: 'limite50', // required
											type: 'checkbox', // required
											label: 'Limitar Bloques a un 50%',
											defaultValue: true,
											admin: {
												width: '33%',
											}
										},
										{
											name: 'invertir', // required
											type: 'checkbox', // required
											label: 'Invertir el orden a "Imagen - Texto',
											defaultValue: false,
											admin: {
												width: '33%',
											}
										},
										{
											name: 'igualado', // required
											type: 'checkbox', // required
											label: 'Igualar Ancho de los Bloques',
											defaultValue: false,
											admin: {
												width: '33%',
											}
										},
										{
											name: 'absoluto', // required
											type: 'checkbox', // required
											label: 'Imagenes en modo Absoluto',
											defaultValue: false,
											admin: {
												width: '33%',
											}
										},
										{
											name: 'unaLinea', // required
											type: 'checkbox', // required
											label: '1 Columna en mobiles',
											defaultValue: false,
											admin: {
												width: '33%',
											}
										},
										{
											name: 'unaLineaD', // required
											type: 'checkbox', // required
											label: '1 Columna en Escritorio',
											defaultValue: false,
											admin: {
												width: '33%',
											}
										},
									],
								},
							]
						},
						{
							type: "group",
							fields: [
								{
									name: 'activo', // required
									type: 'checkbox', // required
									label: 'activo',
									defaultValue: true,
								},
							]
						}
					]
				},
			]
		},
	],
}