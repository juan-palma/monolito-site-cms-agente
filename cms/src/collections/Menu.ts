import type { CollectionConfig } from 'payload'

export const Menu: CollectionConfig = {
	slug: 'menu',
	admin: {
		useAsTitle: 'name',
		defaultColumns: ['imagePrincipal', 'name', 'precio', 'settings.categories'],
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
			label: 'Información del Producto',
			fields: [
				{
					name: 'name',
					label: 'Nombre del Producto',
					type: 'text',
					localized: true,
					required: true,
				},
				{
					name: 'description',
					label: 'Descripcion del Producto',
					type: 'richText',
					localized: true,
					required: false,
				},
				{
					type: 'row',
					fields: [
						{
							name: 'imagePrincipal',
							label: 'Imagen Principal del Producto',
							type: 'upload',
							relationTo: 'responsive',
							admin: {
								width: '50%',
							},
						},
						{
							name: 'precio',
							label: 'Costo:',
							type: 'number',
							required: false,
							admin: {
								width: '50%',
							},
						},
					],
				},
				{
					type: 'tabs',
					tabs: [
						{
							label: 'Atributos',
							name: 'attributes',
							description: 'En al seccion de ATRIBUTOS o INFORMACION ADICIONAL podra declarar cualidades adicionale para enlistar sobre el platillo, cosas como si inclye cierto condimento o producto que las personas deben de conoer antes de elgir este producto o cariantes que no generan un cambio de precio en el producto como si se puede servir "Frio" o "Caliente"',
							fields: [
								{
									name: 'atributo',
									label: 'Atributo',
									type: 'array',
									fields: [
										{
											type: 'row',
											fields: [
												{
													name: 'attributeType',
													label: 'Nombre o tipo de atributo',
													type: 'select',
													options: [
														{ label: 'Tamaño', value: 'Size' },
														{ label: 'Complemento', value: 'complement' },
														{ label: 'Temperatura', value: 'temp' },
														{ label: 'Contiene', value: 'contains' },
													],
													admin: {
														width: '25%',
													},
													required: true,
												},
												{
													name: 'valueAttribute',
													label: 'Valor para el atributo',
													type: 'text',
													required: true,
													admin: {
														width: '75%',
														placeholder: 'Ej: Valor del atributo',
													},
												},
											],
										},
									],
								},
							]
						},
						{
							label: 'Variantes',
							name: 'variants',
							description: 'Las VARIANTES pueden ser usadas para generar versiones de este producto como "Paquetes" o versiones de tamaño como: "Grande" y "Chico" o cualquier otra variacion que altere el precio o costo de este producto.',
							fields: [
								{
									name: 'variant',
									label: 'Varieante',
									type: 'array',
									fields: [
										{
											name: 'name',
											label: 'Nombre de la Variante',
											type: 'text',
											localized: true,
											required: true,
										},
										{
											name: 'description',
											label: 'Descripcion De la variante',
											type: 'richText',
											localized: true,
											required: true,
										},
										{
											type: 'row',
											fields: [
												{
													name: 'imagePrincipal',
													label: 'Imagen Principal de la Variante',
													type: 'upload',
													relationTo: 'responsive',
													admin: {
														width: '50%',
													},
												},
												{
													name: 'precio',
													label: 'Costo:',
													type: 'number',
													required: true,
													admin: {
														step: 1,
														width: '50%',
													},
												},
											],
										},
										{
											type: 'collapsible',
											label: 'OPCIÓNES DEL LA VARIANTE',
											fields: [
												{
													type: 'group',
													name: 'settings',
													label: 'Opciónes del Variante',
													admin: {
														hideGutter: true,
														className: 'ida-constant ida-constant-cols-4',
													},
													fields: [
														{
															name: 'discount',
															label: 'Descuento (en %)',
															type: 'number',
															admin: {
																step: 1,
															},
														},
														{
															name: 'disountActivo', // required
															type: 'checkbox', // required
															label: 'activo',
															defaultValue: true,
														},
													]
												},
											]
										},
									],
								},
								
							]
						}
					]
				},
			]
		},
		{
			type: 'collapsible',
			label: 'DATOS DE LA MINIATURA',
			fields: [
				{
					name: 'miniature',
					label: 'Informacion corta para la minuatura.',
					type: 'group',
					admin: {
						hideGutter: false,
						className: 'ida-constant ida-constant-cols-2',
						description:'Si la descripcion inicial es muy extensa o detallada y desea una version mas compacta para su miniatura puede optar por colocar una "Descripcion corta". si la deja en blanco se tomara una porcion de la descripcion general de este Producto. En el campo "Link del Producto", coloque la URL del sito de su producto o un valor "auto" o "popup", si desea que se genere el link de forma automatica, un aviso emergente con mas informacion, o dejelo vacio si no existe o existira una pagina para el producto o mas informacion a mostrar. (la funcion de "auto" y "popup" debe de solicitarse al equipo de desarrollo del sistema de no estar habilitadas)',
					},
					fields: [
						{
							name: 'description',
							label: 'Descripcion corta para la miniatura',
							type: 'richText',
							localized: true,
						},
						{
							name: 'link',
							label: 'Link del producto (opcional o "auto").',
							type: 'text',
							localized: true,
						},
					],
				},
			]
		},
		{
			type: 'collapsible',
			label: 'OPCIÓNES DEL PRODUCTO',
			fields: [
				{
					type: 'group',
					name: 'settings',
					label: 'Opciónes del Producto',
					admin: {
						hideGutter: false,
						description:'Agrege todas las categorias que le puedan ayudan a clasificar o agrupar su producto como podia ser ("Mexicana", "China", "Vegana", "Postres", "Desayunos", "Bebidas Alcoholicas", etc.), esto creara una lista con la que podra solicitar a su desarrollador o area de sistemas filtrar o mostrar en su producto',
					},
					fields: [
						{
							name: 'categories',
							label: 'Categoría',
							type: 'array',
							admin: {
								className: 'ida-array-cols-3',
							},
							fields:[
								{
									name: 'category',
									label: 'Categoría',
									type: 'text',
									localized: true,
									required: true,
									index:true
								},
							]
						},
						{
							type: 'group',
							admin: {
								hideGutter: true,
								className: 'ida-constant ida-constant-cols-4',
							},
							fields:[
								{
									name: 'discount',
									label: 'Descuento (en %)',
									type: 'number',
									admin: {
										step: 1,
									},
								},
								{
									name: 'disountActivo', // required
									type: 'checkbox', // required
									label: 'activo',
									defaultValue: true,
								},
							]
						},
					]
				},
			]
		},
		{
			name: 'extras',
			label: 'Extras:',
			type: 'group',
			admin: {
				hideGutter: true,
				className: 'ida-constant ida-constant-cols-4',
			},
			fields: [
				{
					name: 'activo', // required
					type: 'checkbox', // required
					label: 'Producto activo',
					defaultValue: true,
				},
			]
		}
		
	],
}