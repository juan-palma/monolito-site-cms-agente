// lib/imageHelper.js
/// (1 + (overflow / 100))

function getOrientation(name) {
	if (!name) return null;
	if (name.endsWith('-FPortrait')) return 'portrait';
	if (name.endsWith('-FLandscape')) return 'landscape';
	return null;
}

function sortByWidth(a, b) {
	return a.width - b.width;
}

function buildSrcSet(sizesArray, mimeType) {
	return sizesArray
		.filter(s => s.mimeType === mimeType)
		.map(s => `${s.url} ${s.width}w`)
		.join(', ');
}
function buildSizes(size){
	if (size && typeof size === 'string' && size.trim() !== '') {
		return size;
	} else{
		return null
	}
}

const formatPriority = ['image/avif', 'image/webp', 'image/jpeg', 'image/png'];

export function processImageData(imageInput, options={}) {
	if (!imageInput) return { sources: [], fallbackImage: null };
	// 👇 Si recibo un array → tomar la primera imagen
	//    o podrías hacer un map si quieres procesarlas todas
	const imageData = Array.isArray(imageInput) ? imageInput[0] : imageInput;
	if (!imageData) return { sources: [], fallbackImage: null };

	//Preparar variables de las opciones:
	const overflow = options?.overflow || false;
	const size = options?.size || false;

	const groupedByOrientation = {
		portrait: [],
		landscape: [],
		none: []
	};

	if (imageData.sizes) {
		for (const [key, size] of Object.entries(imageData.sizes)) {
			if (!size || !size.url || !size.width || !size.height) continue;
			if (key.toLowerCase().includes('thumbnail')) continue;
			
			const orientation = getOrientation(key) || 'none';
			groupedByOrientation[orientation].push({
				name: key,
				url: size.url,
				width: size.width,
				height: size.height,
				mimeType: size.mimeType
			});
		}
	}

	Object.keys(groupedByOrientation).forEach(orient =>
		groupedByOrientation[orient].sort(sortByWidth)
	);

	let sources = [];

	for (const fmt of formatPriority) {
		for (const orient of ['portrait', 'landscape', 'none']) {
			const group = groupedByOrientation[orient];
			if (!group || group.length === 0) continue;
			const srcset = buildSrcSet(group, fmt);
			if (!srcset) continue;

			const sourceObj = {
				type: fmt,
				srcset,
				sizes: null,
				media: null
			};

			if (orient === 'portrait') sourceObj.media = '(orientation: portrait)';
			else if (orient === 'landscape') sourceObj.media = '(orientation: landscape)';

			sourceObj.sizes = buildSizes(size);

			sources.push(sourceObj);
		}
	}

	let fallbackImage = null;

	outer: for (const fmt of formatPriority) {
		for (const group of Object.values(groupedByOrientation)) {
			const matches = group.filter(s => s.mimeType === fmt);
			if (matches.length > 0) {
				fallbackImage = matches.reduce((prev, curr) =>
					prev.width < curr.width ? prev : curr
				);
				fallbackImage.alt = imageData.alt || '';
				break outer;
			}
		}
	}

	if (!fallbackImage) {
		fallbackImage = {
			url: imageData.url,
			alt: imageData.alt,
			width: imageData.width,
			height: imageData.height,
			mimeType: imageData.mimeType || 'image/jpeg'
		};
	}

	return { sources, fallbackImage };
}
