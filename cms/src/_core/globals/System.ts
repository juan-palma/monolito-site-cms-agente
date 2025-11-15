import { GlobalConfig } from 'payload';

export const System: GlobalConfig = {
	slug: 'system',
	admin: {
		hidden: ({ user }) => !['superadmin', 'developer'].includes(user?.role ?? ''),
	},
	access: {
		read: () => true, // Permitir acceso público de lectura
		update: ({ req: { user } }) => ['superadmin', 'developer'].includes(user?.role ?? ''),
	},
	fields: [
		{ //Bloque Colapsable "Cabeceras"
			label: 'Cabecera (Head)',
			type: 'collapsible',
			fields: [
				{
					name: 'head',
					label: 'Sección Head de la pagina',
					type: 'group',
					fields: [
						{
							type:'text',
							name:'nombreArchivoCSS',
							label:'Nombre del css Head generado por el CMS',
							admin:{
								readOnly:true
							}
						}
					],
				},
			],
		}, // Fin "Cabeceras"
	],
}