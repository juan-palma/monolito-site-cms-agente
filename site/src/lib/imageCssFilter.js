export function generateResponsiveBackground(sizes, format = null, selector = null) {	
	if (!sizes || Object.keys(sizes).length === 0) return '';
	// Separar las imágenes por orientación
	const landscapeSizes = [];
	const portraitSizes = [];
	const noOrientationSizes = [];

	// Clasificar las imágenes según su orientación
	Object.entries(sizes).forEach(([name, size]) => {
		// Ignorar thumbnails y valores null
		if (name.toLowerCase().includes('thumbnail') ||
			!size || !size.url || !size.width || !size.height) return;

		// Filtrar por formato si se especificó
		if (format && size.mimeType) {
			const actualFormat = size.mimeType.split('/')[1];
			if (!actualFormat.toLowerCase().includes(format.toLowerCase())) return;
		}

		// Clasificar por orientación
		if (name.includes('-FLandscape')) {
			landscapeSizes.push({ name, ...size });
		} else if (name.includes('-FPortrait')) {
			portraitSizes.push({ name, ...size });
		} else {
			noOrientationSizes.push({ name, ...size });
		}
	});

	// Si no hay selector (uso inline), devolver solo la imagen más pequeña
	if (!selector) {
		// Encontrar la imagen más pequeña entre todas las categorías
		const allSizes = [...noOrientationSizes, ...landscapeSizes, ...portraitSizes];
		if (allSizes.length === 0) return '';

		const smallestSize = allSizes.sort((a, b) => a.width - b.width)[0];
		return `background-image: url('${smallestSize.url}');`;
	}

	// Función auxiliar para generar CSS con media queries (solo cuando hay selector)
	const generateCSSForSizes = (sizesCollection, orientation = null) => {
		if (sizesCollection.length === 0) return '';

		// Ordenar por ancho ascendente
		const sortedSizes = [...sizesCollection].sort((a, b) => a.width - b.width);
		let cssRules = [];

		// Valor por defecto (sin media query) con el tamaño más pequeño
		if(orientation === 'landscape') {
			const smallestSize = sortedSizes[0];
			cssRules.push(`${selector} { background-image: url('${smallestSize.url}'); }`);
		}
		

		// Generar media queries para los demás tamaños
		const mediaQueries = sortedSizes.map((size, index) => {
			if (index === 0 && orientation === 'landscape') return null; // Saltar el primero (ya usado por defecto)

			let mediaCondition = '';

			if (orientation) {
				// Para orientación: usar min-width con orientación
				mediaCondition = `(min-width: ${size.width}px) and (orientation: ${orientation.toLowerCase()})`;
			} else {
				// Para sin orientación: usar min-width solamente
				mediaCondition = `(min-width: ${size.width}px)`;
			}

			return `@media ${mediaCondition} { ${selector} { background-image: url('${size.url}'); } }`;
		}).filter(Boolean);
		
		return cssRules.concat(mediaQueries).join(' ');
	};

	// Generar CSS para cada categoría (solo cuando hay selector)
	const landscapeCSS = generateCSSForSizes(landscapeSizes, 'landscape');
	const portraitCSS = generateCSSForSizes(portraitSizes, 'portrait');
	const noOrientationCSS = generateCSSForSizes(noOrientationSizes);


	// Combinar todo el CSS
	return [noOrientationCSS, landscapeCSS, portraitCSS].filter(css => css !== '').join(' ');
}

// Ejemplos de uso:
// Para uso inline (sin media queries):
// const inlineStyle = generateResponsiveBackground(sizes, 'webp');
// <div style={inlineStyle}></div>

// Para uso con selector (con media queries):
// const css = generateResponsiveBackground(sizes, 'webp', '#inicio .fondoGradiente');
// <style>{css}</style>