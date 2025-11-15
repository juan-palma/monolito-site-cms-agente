import { getPayload } from 'payload';
import { config } from 'cms';

import type { PayloadRequest, Where } from 'payload';



export const cmsCollections = {
	get: async function (collection = "", cat = '', reg = "es-MX") {
		if(collection === undefined || collection === ""){return;}
		// Permitir cat vacío para algunas collections como product-menu
		// Allow empty cat for some collections like product-menu
		if(cat === undefined) cat = '';
		
		const clean = cat.replace(/\s+/g, '').toLowerCase();
		//console.log(clean);

		const incomingArgs = {
			collection: collection,
			depth: 2,
			limit: 0,
			pagination: false,
			sort: 'createdAt',
			locale: reg,
		}

		switch (collection) {
			case 'sliders':
				if(cat !== 'all'){
					const query: Where = {
						'settings.areas': {
							in: clean
						}
					};
					incomingArgs.where = query;
				}
				break;
			
			case 'menu':
				if(cat !== 'all'){
					const searchValues = cat.split(',').map(v => v.trim());
					const query: Where = {
						'settings.categories.category': {
							in: searchValues
						}
					};
					incomingArgs.where = query;
				}
				break;

			case 'product-menu':
				// Si cat está vacío o es 'all', mostrar todos los productos activos
				// If cat is empty or 'all', show all active products
				const productQuery: Where = {
					isActive: {
						equals: true
					}
				};

				// Si cat tiene valores, filtrar por esos valores en areas
				// If cat has values, filter by those values in areas
				if(cat && cat !== 'all'){
					const searchValues = cat.split(',').map(v => v.trim());
					// Nota: Ajustar el campo según cómo se implemente el filtro de categorías
					// Note: Adjust the field based on how category filter is implemented
					// Por ahora mostrar todos los activos
					// For now show all active ones
				}

				incomingArgs.where = productQuery;
				break;

			default:
				break;
		}
		
		
		

		const payload = await getPayload({ config });
		const result = await payload.find(incomingArgs);
		//const result = await payload.find({
		//	collection: collection,
		//	depth: 2,
		//	limit: 0,
		//	pagination: false,
		//	where: query,
		//	sort: 'createdAt',
		//	locale: reg,
		//});

		//console.log(result);
		return result;
	}
}