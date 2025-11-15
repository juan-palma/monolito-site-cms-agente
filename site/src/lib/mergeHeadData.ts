import { z } from 'astro:content';
import type { GeneralSite, PageHome } from "cms";

// Definir el esquema Zod para validar los atributos
const attributeSchema = z.object({
	attributeTag: z.string(),
	valueAttributeTag: z.string(),
	id: z.string().optional(),
});

const metaTagSchema = z.object({
	attributes: z.array(attributeSchema),
	carga: z.string().optional(),
	id: z.string().optional(),
});

// Definir tipos para las etiquetas
interface Tag {
	attributes: Array<{ attributeTag: string; valueAttributeTag: string; id?: string }>;
	carga?: string;
	id?: string | null;
}

// Interfaz para tipar los datos de entrada y salida
interface HeadData {
	headsBase: {
		title: string;
		description: string;
		metaImage?: any | null;
		favicon?: Array<{ attributes: Array<{ attributeTag: string; valueAttributeTag: string; id?: string }> }>;
		canonical?: string | null;
	};
	metas: { meta: Tag[] };
	links: { link: Tag[] };
	scripts: { script: Tag[] };
	css: { css: Tag[] };
}

//type HeadData = GeneralSite["head"] | PageHome["head"];
type headsBase = GeneralSite["head"]["headsBase"] | PageHome["head"]["headsBase"];

// Función para fusionar los datos y separar por carga
function mergeHeadData(global: HeadData, local: HeadData, pageUrl: string): {
	head: HeadData;
	body: HeadData;
	footer: HeadData;
	headsBase: headsBase;
} {
	// Fusionar headsBase
	const mergedHeadsBase: HeadData["headsBase"] = {
		title: local.headsBase.title || global.headsBase.title,
		description: local.headsBase.description || global.headsBase.description,
		metaImage: local.headsBase.metaImage || global.headsBase.metaImage || {},
		favicon: local.headsBase.favicon?.length ? local.headsBase.favicon : global.headsBase.favicon || [],
		canonical: global.headsBase.canonical || local.headsBase.canonical || pageUrl
	};

	// Crear meta para description
	const descriptionMeta: Tag | null = mergedHeadsBase.description
		? {
			attributes: [
				{ attributeTag: "name", valueAttributeTag: "description" },
				{ attributeTag: "content", valueAttributeTag: mergedHeadsBase.description },
			],
			carga: "head",
			id: "description-meta",
		}
		: null;

	// Crear link para canonical
	const canonicalLink: Tag | null = mergedHeadsBase.canonical
		? {
			attributes: [
				{ attributeTag: "rel", valueAttributeTag: "canonical" },
				{ attributeTag: "href", valueAttributeTag: mergedHeadsBase.canonical },
			],
			carga: "head",
			id: "canonical-link",
		}
		: null;

	// Crear metas automáticas para og:url, og:title, og:description
	const ogUrlMeta: Tag | null = mergedHeadsBase.canonical
		? {
			attributes: [
				{ attributeTag: "property", valueAttributeTag: "og:url" },
				{ attributeTag: "content", valueAttributeTag: mergedHeadsBase.canonical },
			],
			carga: "head",
			id: "og-url-meta",
		}
		: null;

	const ogTitleMeta: Tag | null = mergedHeadsBase.title
		? {
			attributes: [
				{ attributeTag: "property", valueAttributeTag: "og:title" },
				{ attributeTag: "content", valueAttributeTag: mergedHeadsBase.title },
			],
			carga: "head",
			id: "og-title-meta",
		}
		: null;

	const ogDescriptionMeta: Tag | null = mergedHeadsBase.description
		? {
			attributes: [
				{ attributeTag: "property", valueAttributeTag: "og:description" },
				{ attributeTag: "content", valueAttributeTag: mergedHeadsBase.description },
			],
			carga: "head",
			id: "og-description-meta",
		}
		: null;

	const ogImageMeta: Tag | null = mergedHeadsBase.metaImage.url
		? {
			attributes: [
				{ attributeTag: "property", valueAttributeTag: "og:image" },
				{ attributeTag: "content", valueAttributeTag: mergedHeadsBase.metaImage.url },
			],
			carga: "head",
			id: "og-image-meta",
		}
		: null;
	const ogImageAltMeta: Tag | null = mergedHeadsBase.metaImage.alt
		? {
			attributes: [
				{ attributeTag: "property", valueAttributeTag: "og:image:alt" },
				{ attributeTag: "content", valueAttributeTag: mergedHeadsBase.metaImage.alt },
			],
			carga: "head",
			id: "og-image-alt-meta",
		}
		: null;
	const ogImageTypeMeta: Tag | null = mergedHeadsBase.metaImage.mimeType
		? {
			attributes: [
				{ attributeTag: "property", valueAttributeTag: "og:image:type" },
				{ attributeTag: "content", valueAttributeTag: mergedHeadsBase.metaImage.mimeType },
			],
			carga: "head",
			id: "og-image-type-meta",
		}
		: null;

	// Fusionar metas
	const globalMetas = global.metas.meta || [];
	const localMetas = local.metas.meta || [];
	const mergedMetas: Tag[] = [];

	// Mapa para rastrear metas con property (como og:...)
	const propertyMap = new Map<string, Tag>();

	// Agregar metas globales al mapa (para og:...)
	globalMetas.forEach((meta) => {
		const property = meta.attributes.find((attr) => attr.attributeTag === "property")?.valueAttributeTag;
		if (property && property.startsWith("og:")) {
			propertyMap.set(property, meta);
		} else {
			mergedMetas.push(meta);
		}
	});

	// Sobrescribir o agregar metas locales (og: usa solo la local si existe)
	localMetas.forEach((meta) => {
		const property = meta.attributes.find((attr) => attr.attributeTag === "property")?.valueAttributeTag;
		if (property && property.startsWith("og:")) {
			propertyMap.set(property, meta); // Sobrescribe la global si existe
		} else {
			mergedMetas.push(meta); // Agrega otras metas locales
		}
	});

	// Agregar metas og: del mapa, pero solo si no fueron sobrescritas
	if (ogUrlMeta && !propertyMap.has("og:url")) propertyMap.set("og:url", ogUrlMeta);
	if (ogTitleMeta && !propertyMap.has("og:title")) propertyMap.set("og:title", ogTitleMeta);
	if (ogDescriptionMeta && !propertyMap.has("og:description")) propertyMap.set("og:description", ogDescriptionMeta);
	if (ogImageMeta && !propertyMap.has("og:image")) propertyMap.set("og:image", ogImageMeta);
	if (ogImageAltMeta && !propertyMap.has("og:image:alt")) propertyMap.set("og:image:alt", ogImageAltMeta);
	if (ogImageTypeMeta && !propertyMap.has("og:image:type")) propertyMap.set("og:image:type", ogImageTypeMeta);

	// Agregar todas las metas del mapa (og:...) al array
	propertyMap.forEach((meta) => mergedMetas.push(meta));

	// Agregar descriptionMeta si existe
	if (descriptionMeta) {
		mergedMetas.push(descriptionMeta);
	}

	// Ordenar metas: charset y viewport primero, luego og:..., luego el resto
	const sortedMetas = mergedMetas.sort((a, b) => {
		const aIsCharset = a.attributes.some((attr) => attr.attributeTag === "charset");
		const bIsCharset = b.attributes.some((attr) => attr.attributeTag === "charset");
		const aIsViewport = a.attributes.some(
			(attr) => attr.attributeTag === "name" && attr.valueAttributeTag === "viewport"
		);
		const bIsViewport = b.attributes.some(
			(attr) => attr.attributeTag === "name" && attr.valueAttributeTag === "viewport"
		);
		const aIsOg = a.attributes.some((attr) => attr.attributeTag === "property" && attr.valueAttributeTag.startsWith("og:"));
		const bIsOg = b.attributes.some((attr) => attr.attributeTag === "property" && attr.valueAttributeTag.startsWith("og:"));

		if (aIsCharset && !bIsCharset) return -1;
		if (!aIsCharset && bIsCharset) return 1;
		if (aIsViewport && !bIsViewport) return -1;
		if (!aIsViewport && bIsViewport) return 1;
		if (aIsOg && !bIsOg) return -1;
		if (!aIsOg && bIsOg) return 1;
		return 0;
	});

	// Fusionar links, scripts y css (global primero, luego local)
	const mergedLinks: Tag[] = [...(global.links.link || []), ...(canonicalLink ? [canonicalLink] : []), ...(local.links.link || [])];
	const mergedScripts: Tag[] = [...(global.scripts.script || []), ...(local.scripts.script || [])];
	const mergedCss: Tag[] = [...(global.css.css || []), ...(local.css.css || [])];

	// Separar por carga
	const head: HeadData = {
		headsBase: mergedHeadsBase,
		metas: { meta: [] },
		links: { link: [] },
		scripts: { script: [] },
		css: { css: [] },
	};
	const body: HeadData = {
		headsBase: mergedHeadsBase,
		metas: { meta: [] },
		links: { link: [] },
		scripts: { script: [] },
		css: { css: [] },
	};
	const footer: HeadData = {
		headsBase: mergedHeadsBase,
		metas: { meta: [] },
		links: { link: [] },
		scripts: { script: [] },
		css: { css: [] },
	};

	// Asignar metas
	sortedMetas.forEach((meta) => {
		const section = meta.carga || "head";
		if (section === "head") head.metas.meta.push(meta);
		else if (section === "body") body.metas.meta.push(meta);
		else if (section === "footer") footer.metas.meta.push(meta);
	});

	// Asignar links
	mergedLinks.forEach((link) => {
		const section = link.carga || "head";
		if (section === "head") head.links.link.push(link);
		else if (section === "body") body.links.link.push(link);
		else if (section === "footer") footer.links.link.push(link);
	});

	// Asignar scripts
	mergedScripts.forEach((script) => {
		const section = script.carga || "head";
		if (section === "head") head.scripts.script.push(script);
		else if (section === "body") body.scripts.script.push(script);
		else if (section === "footer") footer.scripts.script.push(script);
	});

	// Asignar css
	mergedCss.forEach((css) => {
		const section = css.carga || "head";
		if (section === "head") head.css.css.push(css);
		else if (section === "body") body.css.css.push(css);
		else if (section === "footer") footer.css.css.push(css);
	});

	return { head, body, footer, headsBase: mergedHeadsBase };
}

export { mergeHeadData/*, HeadData, Tag */ };