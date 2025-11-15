import { GlobalConfig } from 'payload';
import { Field } from 'payload';

// _library imports - Product Menu Feature
import { createMenuSectionFields } from '../_library/product-menu';

const sliderOptions = [
	{
		type: 'group',
		admin: {
			hideGutter: false,
			className: 'ida-constant ida-constant-cols-4',
		},
		fields: [
			{
				name: 'categoria',
				label: 'Categoria(s)',
				type: 'text',
				localized: true,
			},
			{
				name: 'mostrarMobile',
				label: 'Cuantos mostrar (Moviles):',
				type: 'number',
				defaultValue: 1,
				admin: {
					step: 1,
				},
			},
			{
				name: 'mostrarTablet',
				label: 'Cuantos mostrar (Tabletas):',
				type: 'number',
				defaultValue: 1,
				admin: {
					step: 1,
				},
			},
			{
				name: 'mostrarDesktop',
				label: 'Cuantos mostrar (Escritorio):',
				type: 'number',
				defaultValue: 1,
				admin: {
					step: 1,
				},
			},
			{
				name: 'space',
				label: 'Separacion entre cada uno:',
				type: 'number',
				defaultValue: 0,
				admin: {
					step: 2,
				},
			},
			{
				name: 'velocidad',
				label: 'Velocidad de la trancicion (en milisegundos)',
				type: 'number',
				defaultValue: 600,
				admin: {
					step: 100,
				},
			},
			{
				name: 'retraso',
				label: 'Tiempo de espera entre tansicion y transicion (en milisegundos)',
				type: 'number',
				defaultValue: 10000,
				admin: {
					step: 500,
				},
			},
		],
	},
	//{
	//	name: 'images',
	//	label: 'elementos graficos para los sliders',
	//	type: 'group',
	//	admin: {
	//		hideGutter: true,
	//		className: 'ida-constant ida-constant-cols-3',
	//	},
	//	fields: [
	//		{
	//			name: 'icono_back',
	//			label: 'Icono o flecha para el boton Anterior',
	//			type: 'upload',
	//			relationTo: 'media',
	//		},
	//		{
	//			name: 'icono_next',
	//			label: 'Icono o flecha para el boton Siguiente',
	//			type: 'upload',
	//			relationTo: 'relleno',
	//		},
	//		{
	//			name: 'icono_bullet',
	//			label: 'Icono para los Bullets de la cantidad de items del sliders',
	//			type: 'upload',
	//			relationTo: 'relleno',
	//		}
	//	],
	//},
] satisfies Field[];

export const PageHome: GlobalConfig = {
	slug: 'PageHome',
	access: {
		read: () => true, // Permitir acceso público de lectura
		//update: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
	},
	fields: [
		{ //Bloque Colapsable "Cabeceras"
			label: 'Cabecera (Head)',
			type: 'collapsible',
			access: {
				read: () => true, // Permitir acceso público de lectura
				update: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
			},
			admin: {
				condition: (data, siblingData, { user }) => ['superadmin', 'developer', 'seo'].includes(user?.role ?? '')
			},
			fields: [
				{
					name: 'head',
					label: 'Sección Head de la pagina',
					type: 'group',
					access: {
						read: () => true, // Todos pueden ver
						create: ({ req: { user } }) => ['superadmin', 'developer', 'seo'].includes(user?.role ?? ''),
						update: ({ req: { user } }) => ['superadmin', 'developer', 'seo'].includes(user?.role ?? ''),
					},
					fields: [
						{
							name: 'headsBase',
							label: 'Cabeceras Basicas',
							type: 'group',
							fields: [
								{
									name: 'uiDescriptionIDA',
									type: 'ui',
									custom: { text: 'De forma automatica con los valores de los campos (Titulo, Descripción, Meta Imagen y Canonical) se crearán las etiquetas "meta property" para los valores (og:title, og:description, og:url, og:image he og:image:alt), no necesita construirlas. Puede crear más metas relacionadas a redes sociales libremente, si agrega más metas de tipo "imagen", copie en el valor del atrubuto comandolo de la url de la imagen en su sección de imagenes en "Colecciones"' },
									admin: {
										components: {
											Field: '/components/custom/DescrpitionField'
										}
									}
								},
								{
									name: 'title',
									label: 'Titulo de la Pagina',
									type: 'text',
									localized: true,
								},
								{
									name: 'description',
									label: 'Descripcion de la Pagina',
									type: 'text',
									localized: true,
								},
								{
									name: 'metaImage',
									type: 'upload',
									relationTo: 'media',
									filterOptions: {
										mimeType: { contains: 'image' },
									},
								},
								{
									name: 'canonical',
									label: 'URL Canonical',
									type: 'text',
									localized: true,
								},
							]
						},
						{
							type: 'collapsible',
							label: 'Etiquetas adiconales para esta seccion o pagina',
							fields: [{
								type: 'tabs',
								tabs: [
									{	// Tab para CSS Tags
										label: 'CSS',
										name: 'css',
										description: 'Bloque para crear etiquetas (tags) de tipo "Style CSS" en el Head de esta seccion o pagina en esta WEB',
										fields: [
											{
												name: 'css',
												label: 'Tags tipo Style CSS:',
												type: 'array',
												fields: [
													{
														name: 'attributes',
														label: 'Atributos del Tag',
														type: 'array',
														fields: [
															{
																type: 'row',
																fields: [
																	{
																		name: 'attributeTag',
																		label: 'Tipo de atributo del Tag',
																		type: 'select',
																		options: [
																			{ label: 'type', value: 'type' },
																			{ label: 'media', value: 'async' },
																			{ label: 'title', value: 'defer' },
																			{ label: 'nonce', value: 'nonce' },
																			{ label: 'blocking', value: 'blocking' },

																		],
																		admin: {
																			width: '35%',
																		},
																		defaultValue: 'src',
																	},
																	{
																		name: 'valueAttributeTag',
																		label: 'Valor para el atributo del Tag',
																		type: 'text',
																		admin: {
																			width: '65%',
																			placeholder: 'Ej: Valor del atributo del Tag',
																		},
																	},

																],
															},
														],
													},
													{
														name: 'valueTag',
														label: 'Tu codigo CSS:',
														type: 'code',
														admin: {
															language: 'css',
															width: '100%',
														},
													},
													{
														type: 'row',
														fields: [
															{
																name: 'carga',
																label: 'En que sección cargar tu etiqueta',
																type: 'radio',
																options: [
																	{
																		label: 'Hader',
																		value: 'head',
																	},
																	{
																		label: 'Body',
																		value: 'body',
																	},
																	{
																		label: 'Footer',
																		value: 'footer',
																	},
																],
																defaultValue: 'head',
																admin: {
																	layout: 'horizontal',
																},
															},
														]
													},
												],
											},
										],
									}, // FIN tab CSS
									{	// Tab para Script Tags
										label: 'SCRIPTS',
										name: 'scripts',
										description: 'Bloque para crear etiquetas (tags) de tipo "Scripts" en el Head de esta seccion o pagina en esta WEB',
										fields: [
											{
												name: 'script',
												label: 'Tags tipo Script:',
												type: 'array',
												fields: [
													{
														name: 'attributes',
														label: 'Atributos del Tag',
														type: 'array',
														fields: [
															{
																type: 'row',
																fields: [
																	{
																		name: 'attributeTag',
																		label: 'Tipo de atributo del Tag',
																		type: 'select',
																		options: [
																			{ label: 'src', value: 'src' },
																			{ label: 'type', value: 'type' },
																			{ label: 'async', value: 'async' },
																			{ label: 'defer', value: 'defer' },
																			{ label: 'crossorigin', value: 'crossorigin' },
																			{ label: 'integrity', value: 'integrity' },
																			{ label: 'referrerpolicy', value: 'referrerpolicy' },
																			{ label: 'nonce', value: 'nonce' },
																			{ label: 'fetchpriority', value: 'fetchpriority' },
																			{ label: 'blocking', value: 'blocking' },

																		],
																		admin: {
																			width: '35%',
																		},
																		defaultValue: 'src',
																	},
																	{
																		name: 'valueAttributeTag',
																		label: 'Valor para el atributo del Tag',
																		type: 'text',
																		admin: {
																			width: '65%',
																			placeholder: 'Ej: Valor del atributo del Tag',
																		},
																	},

																],
															},
														],
													},
													{
														name: 'valueTag',
														label: 'Valor o contenido del Tag',
														type: 'code',
														admin: {
															language: 'javascript',
															width: '100%',
														},
													},
													{
														type: 'row',
														fields: [
															{
																name: 'carga',
																label: 'En que sección cargar tu etiqueta',
																type: 'radio',
																options: [
																	{
																		label: 'Hader',
																		value: 'head',
																	},
																	{
																		label: 'Body',
																		value: 'body',
																	},
																	{
																		label: 'Footer',
																		value: 'footer',
																	},
																],
																defaultValue: 'head',
																admin: {
																	layout: 'horizontal',
																},
															},
														]
													},
												],
											},
										],
									}, // FIN tab Script
									{	// Tab para Link Tags
										label: 'LINKS',
										name: 'links',
										description: 'Bloque para crear etiquetas (tags) de tipo "Links" en el Head de esta seccion o pagina en esta WEB',
										fields: [
											{
												name: 'link',
												label: 'Tags tipo Link:',
												type: 'array',
												fields: [
													{
														name: 'attributes',
														label: 'Atributos del Tag',
														type: 'array',
														fields: [
															{
																type: 'row',
																fields: [
																	{
																		name: 'attributeTag',
																		label: 'Tipo de atributo del Tag',
																		type: 'select',
																		options: [
																			{ label: 'rel', value: 'rel' },
																			{ label: 'href', value: 'href' },
																			{ label: 'as', value: 'as' },
																			{ label: 'type', value: 'type' },
																			{ label: 'crossorigin', value: 'crossorigin' },
																			{ label: 'sizes', value: 'sizes' },
																			{ label: 'media', value: 'media' },
																		],
																		admin: {
																			width: '35%',
																		},
																		defaultValue: 'rel',
																	},
																	{
																		name: 'valueAttributeTag',
																		label: 'Valor para el atributo del Tag',
																		type: 'text',
																		admin: {
																			width: '65%',
																			placeholder: 'Ej: Valor del atributo del Tag',
																		},
																	},
																],
															},
														],
													},
													{
														type: 'row',
														fields: [
															{
																name: 'carga',
																label: 'En que sección cargar tu etiqueta',
																type: 'radio',
																options: [
																	{
																		label: 'Hader',
																		value: 'head',
																	},
																	{
																		label: 'Body',
																		value: 'body',
																	},
																	{
																		label: 'Footer',
																		value: 'footer',
																	},
																],
																defaultValue: 'head',
																admin: {
																	layout: 'horizontal',
																},
															},
														]
													},
												],
											},
										],
									}, // FIN tab Links
									{ // Tab para Meta Tags
										label: 'METAS',
										name: 'metas',
										description: 'Bloque para crear etiquetas (tags) de tipo "Meta" en el Head de esta seccion o pagina en esta WEB',
										fields: [
											{
												name: 'meta',
												label: 'Tags tipo Meta:',
												type: 'array',
												fields: [
													{
														name: 'attributes',
														label: 'Atributos del Tag',
														type: 'array',
														fields: [
															{
																type: 'row',
																fields: [
																	{
																		name: 'attributeTag',
																		label: 'Tipo de atributo del Tag',
																		type: 'select',
																		options: [
																			{ label: 'name', value: 'name' },
																			{ label: 'content', value: 'content' },
																			{ label: 'property', value: 'property' },
																			{ label: 'charset', value: 'charset' },
																			{ label: 'http-equiv', value: 'http-equiv' },
																		],
																		admin: {
																			width: '35%',
																		},
																		defaultValue: 'name',
																	},
																	{
																		name: 'valueAttributeTag',
																		label: 'Valor para el atributo del Tag',
																		type: 'text',
																		admin: {
																			width: '65%',
																			placeholder: 'Ej: Valor del atributo del Tag',
																		},
																	},
																],
															},
														],
													},
												],
											},
										],
									}, // FIN tab Meta
								],
							},]
						},
					],
				},
			],
		}, // Fin "Cabeceras"
		{
			name: 'body',
			label: 'Información para esta sección web',
			type: 'group',
			fields: [
				{
					type: 'collapsible',
					label: 'INICIO',
					admin: {
						className: 'ida-card-collapsible',
					},
					fields: [
						{
							name: 'intro',
							label: 'SECCIÓN INICIO',
							type: 'group',
							access: {
								read: () => true, // Opcional: quién puede verlo
								update: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
								create: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
							},
							admin: {
								hideGutter: true,
							},
							fields: [
								{
									name: 'h1',
									label: 'Titulo principal del sitio H1',
									type: 'text',
									localized: true,
								},
								{
									type: 'collapsible',
									label: 'OPCIONES DEL SLIDER',
									admin: {
										className: 'ida-card-collapsible',

									},
									fields: [
										{
											name: 'settings',
											label: 'SECCIÓN OPCIONES DEL SLIDER',
											type: 'group',
											admin: {
												hideGutter: true,
												description: 'Opciones o Parametros que controlan el Slider de esta seccion.',
											},
											fields: sliderOptions,
										},
									]
								},
							],
						},

					]
				},
				{
					type: 'collapsible',
					label: 'ENTRADA',
					admin: {
						className: 'ida-card-collapsible',
					},
					fields: [
						{
							name: 'entrada',
							label: 'SECCIÓN ENTRADA',
							type: 'group',
							access: {
								read: () => true, // Opcional: quién puede verlo
								update: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
								create: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
							},
							admin: {
								hideGutter: true,
							},
							fields: [
								{
									name: 'saludo',
									label: 'Texto de saludo',
									type: 'text',
									localized: true,
								},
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
									name: 'images',
									label: 'Imagenes:',
									type: 'array',
									admin: {
										className: 'ida-array-cols-4',
									},
									fields: [
										{
											name: 'image',
											label: 'Imagen',
											type: 'upload',
											relationTo: 'responsive',
										},
									]
								},
							],
						},
					]
				},
				{
					type: 'collapsible',
					label: 'DEMO',
					admin: {
						className: 'ida-card-collapsible ida-demo',
					},
					fields: [
						{
							name: 'demo',
							label: 'SECCIÓN DEMO',
							type: 'group',
							access: {
								read: () => true, // Opcional: quién puede verlo
								update: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor', 'demo'].includes(user?.role ?? ''),
								create: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor', 'demo'].includes(user?.role ?? ''),
							},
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
									name: 'images',
									label: 'Imagenes:',
									type: 'array',
									admin: {
										className: 'ida-array-cols-4',
									},
									fields: [
										{
											name: 'image',
											label: 'Imagen',
											type: 'upload',
											relationTo: 'responsive',
										},
									]
								},
								{
									type: 'collapsible',
									label: 'Estilos de la sección',
									fields: [
										{
											name: 'styles',
											label: 'Estilos del sección',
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
							],
						},
					]
				},
				{
					type: 'collapsible',
					label: 'INFORMACIÓN EXTRA',
					admin: {
						className: 'ida-card-collapsible',
					},
					fields: [
						{
							name: 'extra',
							label: 'SECCIÓN INFORMACIÓN EXTRA',
							type: 'group',
							access: {
								read: () => true, // Opcional: quién puede verlo
								update: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
								create: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
							},
							admin: {
								hideGutter: true,
							},
							fields: [
								{
									name: 'h2',
									label: 'Titulo de la sección (opcional, segun el diseño)',
									type: 'text',
									localized: true,
								},
								{
									type: 'collapsible',
									label: 'OPCIONES DEL SLIDER',
									admin: {
										className: 'ida-card-collapsible',

									},
									fields: [
										{
											name: 'settings',
											label: 'SECCIÓN OPCIONES DEL SLIDER',
											type: 'group',
											admin: {
												hideGutter: true,
												description: 'Opciones o Parametros que controlan el Slider de esta seccion.',
											},
											fields: sliderOptions,
										},
									]
								},
							],
						},
					]
				},
				{
					type: 'collapsible',
					label: 'MENÚ',
					admin: {
						className: 'ida-card-collapsible',
					},
					fields: [
						{
							name: 'menu',
							label: 'SECCIÓN MENU',
							type: 'group',
							access: {
								read: () => true, // Opcional: quién puede verlo
								update: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
								create: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
							},
							admin: {
								hideGutter: true,
							},
							fields: createMenuSectionFields({
								enableCategoryFilter: true,
								enableIntroText: true,
								enableDecoratorImage: true,
								enableClosingText: true
							}),
						},
					]
				},
				{
					type: 'collapsible',
					label: 'DESTACADOS',
					admin: {
						className: 'ida-card-collapsible',
					},
					fields: [
						{
							name: 'destacados',
							label: 'SECCIÓN DESTACADOS',
							type: 'group',
							access: {
								read: () => true, // Opcional: quién puede verlo
								update: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
								create: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
							},
							admin: {
								hideGutter: true,
							},
							fields: [
								{
									name: 'h2',
									label: 'Titulo de la sección (opcional, segun el diseño)',
									type: 'text',
									localized: true,
								},
								{
									type: 'collapsible',
									label: 'OPCIONES DEL SLIDER',
									admin: {
										className: 'ida-card-collapsible',

									},
									fields: [
										{
											name: 'settings',
											label: 'SECCIÓN OPCIONES DEL SLIDER',
											type: 'group',
											admin: {
												hideGutter: true,
												description: 'Opciones o Parametros que controlan el Slider de esta seccion.',
											},
											fields: sliderOptions,
										},
									]
								},
							],
						},
					]
				},
				{
					type: 'collapsible',
					label: 'QUÉ NOS HACE DIFERENTES',
					admin: {
						className: 'ida-card-collapsible',
					},
					fields: [
						{
							name: 'diferentes',
							label: 'SECCIÓN QUÉ NOS HACE DIFERENTES',
							type: 'group',
							access: {
								read: () => true, // Opcional: quién puede verlo
								update: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
								create: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
							},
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
									name: 'diferencia',
									label: 'Diferencias:',
									type: 'array',
									admin: {
										className: 'ida-array-cols-3',
									},
									fields: [
										{
											name: 'icono',
											label: 'Icono o grafico del bloque',
											type: 'upload',
											relationTo: 'media',
										},
										{
											name: 'text',
											label: 'Texto de la sección',
											type: 'richText',
											localized: true,
										}
									]
								},
							],
						},
					]
				},
				{
					type: 'collapsible',
					label: 'OFERTAS',
					admin: {
						className: 'ida-card-collapsible',
					},
					fields: [
						{
							name: 'ofertas',
							label: 'SECCIÓN OFERTAS',
							type: 'group',
							access: {
								read: () => true, // Opcional: quién puede verlo
								update: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
								create: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
							},
							admin: {
								hideGutter: true,
							},
							fields: [
								{
									name: 'h2',
									label: 'Titulo de la sección (opcional, segun el diseño)',
									type: 'text',
									localized: true,
								},
								{
									type: 'collapsible',
									label: 'OPCIONES DEL SLIDER',
									admin: {
										className: 'ida-card-collapsible',

									},
									fields: [
										{
											name: 'settings',
											label: 'SECCIÓN OPCIONES DEL SLIDER',
											type: 'group',
											admin: {
												hideGutter: true,
												description: 'Opciones o Parametros que controlan el Slider de esta seccion.',
											},
											fields: sliderOptions,
										},
									]
								},
							],
						},
					]
				},
				{
					type: 'collapsible',
					label: '¿HAMBRE O ANTOJO?',
					admin: {
						className: 'ida-card-collapsible',
					},
					fields: [
						{
							name: 'antojo',
							label: 'SECCIÓN ¿HAMBRE O ANTOJO?',
							type: 'group',
							access: {
								read: () => true, // Opcional: quién puede verlo
								update: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
								create: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
							},
							admin: {
								hideGutter: true,
							},
							fields: createMenuSectionFields({
								enableCategoryFilter: true,
								enableIntroText: true,
								enableDecoratorImage: true,
								enableClosingText: true
							}),
						},
					]
				},
			],
		},
		{
			name: 'extras',
			label: 'Extras',
			type: 'group',
			access: {
				read: () => true, // Opcional: quién puede verlo
				update: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
				create: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
			},
			fields: [
				{
					type: 'row',
					fields: [
						{
							name: 'showBanners',
							label: 'Mostrar Banners en esta pagina o sección',
							type: 'checkbox'
						}
					]
				}
			]
		}
	],
}