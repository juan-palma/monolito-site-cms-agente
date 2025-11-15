import { GlobalConfig } from 'payload';
import fs from 'fs/promises';
import path from 'path';
import { runCreateCss } from '../../utils/runCreateCss';

export const GeneralSite: GlobalConfig = {
	slug: 'general-site',
	admin: {
		hidden: ({ user }) => !['superadmin', 'developer', 'seo', 'admin', 'design'].includes(user?.role ?? ''),
	},
	access: {
		read: () => true, // Permitir acceso público de lectura
		update: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design'].includes(user?.role ?? ''),
	},
	hooks: {
		afterChange: [
			async ({ doc, req }) => {
				await runCreateCss(req);
			},
		],
	},
	fields: [
		{ //Bloque Colapsable "Cabeceras"
			label: 'Cabecera (Head)',
			type: 'collapsible',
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
									name: 'charset',
									label: 'Tipo de codificación de caractéres para el sitio "charset"',
									type: 'text',
									required: true,
									defaultValue: 'utf8',
								},
								{
									name: 'title',
									label: 'Titulo de la Pagina',
									type: 'text',
									required: true,
									localized: true,
								},
								{
									name: 'description',
									label: 'Descripcion de la Pagina',
									type: 'text',
									required: true,
									localized: true,
								},
								{
									name: 'metaImage', // required
									type: 'upload', // required
									relationTo: 'media', // required
									filterOptions: {
										mimeType: { contains: 'image' },
									},
								},
								{
									name: 'favicon',
									label: 'Favicons:',
									type: 'array',
									admin: {
										className: 'ida-array-cols',
									},
									fields: [
										{
											name: 'rel',
											label: 'Tipo de rel',
											type: 'select',
											options: [
												{ label: 'icon', value: 'icon' },
												{ label: 'apple-touch-icon', value: 'apple-touch-icon' },
												{ label: 'mask-icon', value: 'mask-icon' },
											],
											admin: {
												width: '35%',
											},
											defaultValue: 'icon',
											required: true,
										},
										{
											name: 'href',
											label: 'Elemento del atributo href',
											type: 'upload',
											relationTo: 'media',
											filterOptions: {
												mimeType: { contains: 'image' },
											},
											required: true
										},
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
																{ label: 'size', value: 'size' },
															],
															admin: {
																width: '35%',
															},
															defaultValue: 'type',
															required: true,
														},
														{
															name: 'valueAttributeTag',
															label: 'Valor para el atributo del Tag',
															type: 'text',
															required: true,
															admin: {
																width: '65%',
																placeholder: 'Ej: Valor del atributo del meta',
															},
														},
													],
												},
											],
										},
									],
								},
							]
						},
						{
							type: 'group',
							label: 'Etiquetas adiconales para el head Global',
							fields: [
								{
									type: 'tabs',
									tabs: [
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
																			required: true,
																		},
																		{
																			name: 'valueAttributeTag',
																			label: 'Valor para el atributo del Tag',
																			type: 'text',
																			required: true,
																			localized: true,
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
																			required: true,
																		},
																		{
																			name: 'valueAttributeTag',
																			label: 'Valor para el atributo del Tag',
																			type: 'text',
																			required: true,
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
																			required: true,
																		},
																		{
																			name: 'valueAttributeTag',
																			label: 'Valor para el atributo del Tag',
																			type: 'text',
																			required: true,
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
															localized: true,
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
																			required: true,
																		},
																		{
																			name: 'valueAttributeTag',
																			label: 'Valor para el atributo del Tag',
																			type: 'text',
																			required: true,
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
									],
								},
							]
						}
					],
				},
			],
		}, // Fin "Cabeceras"
		{
			name: 'general-site',
			label: 'Información para esta sección web',
			type: 'group',
			fields: [
				{
					type: 'collapsible',
					label: 'Barra de Navegación',
					admin: {
						className: 'ida-card-collapsible',
						condition: (data, siblingData, { user }) => ['superadmin', 'developer', 'admin'].includes(user?.role ?? '')
					},
					fields: [
						{
							name: 'marca',
							label: 'Valores para el logo y marca en la barra de navegación',
							type: 'group',
							admin: {
								hideGutter: true,
							},
							fields: [
								{
									name: 'logo_nav',
									label: 'Logo barra de navegación',
									type: 'upload',
									relationTo: 'media',
								},
								{
									name: 'brandText',
									label: 'Texto de marca (nombre o slogan)',
									type: 'text',
									localized: true,
								},

							],
						},
						{
							name: 'menuBlock',
							label: 'Menu Block',
							type: 'group',
							admin: {
								hideGutter: true,
								className: 'separator-top',
							},
							fields: [
								{
									name: 'menus',
									label: 'Elementos del menú de navegación',
									type: 'array',
									minRows: 0,
									maxRows: 10,
									admin: {
										className: 'ida-array-cols-3',
									},
									fields: [
										{
											name: 'menuText',
											label: 'Texto del botón o enlace',
											type: 'text',
											required: true,
											localized: true,
										},
										{
											name: 'menuLink',
											label: 'Enlace o URL del botón o enlace',
											type: 'text',
										},
										{
											type: 'row',
											fields: [
												{
													name: 'idCSS',
													label: 'ID',
													type: 'text',
													admin: {
														width: '33.33%',
													},
												},
												{
													name: 'className',
													label: 'Class',
													type: 'text',
													admin: {
														width: '33.33%',
													},
												},
												{
													name: 'newTab',
													label: '_blank',
													type: 'checkbox',
													defaultValue: false,
													admin: {
														width: '33.33%',
													},
												},
											],
											admin: {
												className: 'ida-row-align-end',
											},
										}
									],
								}
							],
						},
					]
				},
				{
					type: 'collapsible',
					label: 'Funciones del sitio',
					admin: {
						className: 'ida-card-collapsible',
						condition: (data, siblingData, { user }) => ['superadmin', 'developer', 'admin'].includes(user?.role ?? '')
					},
					fields: [
						{
							name: 'funciones',
							label: 'Funciones que puede activar para su sitio',
							type: 'group',
							admin: {
								hideGutter: true,
							},
							fields: [
								{
									name: 'botonFlotante',
									label: 'Boton Flotante de contacto',
									type: 'relationship',
									relationTo: 'contacts',
								},
							],
						},
					]
				},
				{
					type: 'collapsible',
					label: 'PALETA DE COLORES',
					admin: {
						className: 'ida-card-collapsible',
						condition: (data, siblingData, { user }) => ['superadmin', 'developer', 'design',].includes(user?.role ?? '')
					},
					fields: [
						{
							name: 'colors',
							label: 'SECCIÓN PALETA DE COLORES',
							type: 'group',
							admin: {
								hideGutter: true,
							},
							fields: [
								{
									name: 'color',
									label: 'Colores:',
									type: 'array',
									admin: {
										className: 'ida-array-cols-4',
									},
									fields: [
										{
											name: 'colorName',
											label: 'Nombre del color (formato css)',
											type: 'text',
										},
										{
											name: 'colorHex',
											label: 'Color Hexadecimal',
											type: 'text',
											admin: {
												components: {
													Field: '/components/payload/dashboard/fields/ColorPicker',
												},
											}
										}
									]
								},
							],
						},
					]
				},
				{
					type: 'collapsible',
					label: 'MARGENES Y ESPACIOS',
					admin: {
						className: 'ida-card-collapsible',
						condition: (data, siblingData, { user }) => ['superadmin', 'developer', 'design'].includes(user?.role ?? '')
					},
					fields: [
						{
							name: 'parameters',
							label: 'SECCIÓN MARGENES Y ESPACIOS',
							type: 'group',
							admin: {
								hideGutter: true,
								className: 'ida-constant ida-constant-cols-6',
							},
							fields: [
								{
									name: 'maxSizeMainContainer', // required
									label: 'Tamaño maximo Box Main', // required
									type: 'text', // required
								},
								{
									name: 'marginGlobal', // required
									label: 'Margen lateral', // required
									type: 'text', // required
								},
								{
									name: 'spaceSection', // required
									label: 'Espacio secciones', // required
									type: 'text', // required
								},
								{
									name: 'titleSize', // required
									label: 'Tamaño Titulos', // required
									type: 'text', // required
								},
								{
									name: 'textSize', // required
									label: 'Tamaño de textos', // required
									type: 'text', // required
								},
							],
						},
					]
				},
				{
					type: 'collapsible',
					label: 'TIPOGRAFÍA',
					admin: {
						className: 'ida-card-collapsible',
						condition: (data, siblingData, { user }) => ['superadmin', 'developer', 'design'].includes(user?.role ?? '')
					},
					fields: [
						{
							label: 'SECCIÓN TIPOGRAFÍA',
							type: 'group',
							name: 'fonts',
							admin: {
								description: 'Debe usar el nombre de una fuente previamente instalada en la seccion header en la subseccion links, sigue las instrucciones de tu proveedor de fuentes web como Google Fonts.',
								hideGutter: true,
							},
							fields: [
								//{
								//	name: 'font',
								//	label: 'Instalar fuentes:',
								//	type: 'array',
								//	admin: {
								//		className: 'ida-array-cols',
								//	},
								//	fields: [
								//		{
								//			name: 'fontUrl',
								//			label: 'Import:',
								//			type: 'text',
								//		},
								//		{
								//			name: 'fontName',
								//			label: 'Nombre:',
								//			type: 'text',
								//		}
								//	]
								//},
								{
									name: 'use',
									label: 'Asignar fuentes',
									type: 'group',
									admin: {
										hideGutter: true,
										className: 'ida-constant ida-constant-cols-4',
									},
									fields: [
										{
											name: 'fontTitles',
											label: 'Fuente para los titulos (h1-h6)',
											type: 'text',
										},
										{
											name: 'fontTitles2',
											label: 'Fuente alternativa Titulos',
											type: 'text',
										},
										{
											name: 'fontText',
											label: 'Fuente body text',
											type: 'text',
										},
										{
											name: 'fontCite',
											label: 'Fuente para frases',
											type: 'text',
										},
										{
											name: 'fontResalt',
											label: 'Fuente para resaltar',
											type: 'text',
										},
									]
								}

							],
						},
					]
				},
			],
		},
		{
			type: 'collapsible',
			label: 'Sección para ID.A',
			admin: {
				className: 'ida-card-collapsible',
				condition: (data, siblingData, { user }) => ['superadmin', 'developer'].includes(user?.role ?? '')
			},
			fields: [
				{
					name: 'idalibre',
					label: 'Sección para ID.A libre - Datos de desarrollador',
					type: 'group',
					access: {
						read: () => true, // Todos pueden ver
						create: ({ req: { user } }) => ['superadmin', 'developer'].includes(user?.role ?? ''),
						update: ({ req: { user } }) => ['superadmin', 'developer'].includes(user?.role ?? ''),
					},
					fields: [
						{
							name: 'textFooter',
							label: 'Texto general para el pie del footer',
							type: 'text',
							localized: true,
						},
						{
							name: 'textPowerby',
							label: 'Texto Title del PowerBy',
							type: 'text',
							localized: true,
						},
						{
							name: 'textFooterLink',
							label: 'Link de la empresa Desarrolladora',
							type: 'text',
						}
					]
				}
			]
		},
	],
}