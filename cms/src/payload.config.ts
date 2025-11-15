// storage-adapter-import-placeholder
import { mongooseAdapter } from '@payloadcms/db-mongodb';
import { fileURLToPath } from 'node:url';
import path from 'path';
import { payloadCloudPlugin } from '@payloadcms/payload-cloud';
import { lexicalEditor } from '@payloadcms/richtext-lexical';
import { buildConfig } from 'payload';
import sharp from 'sharp';

import { loadEnv } from '../../config/loadEnv.js';
loadEnv(['PAYLOAD_SECRET', 'DATABASE_URI']);

// Importar traducciones base de Payload | Import base Payload translations
import { en } from '@payloadcms/translations/languages/en'
import { es } from '@payloadcms/translations/languages/es'

// Importa tus colecciones y configuraciones
import { Background } from './endpoints/Background';

// CORE Globals - Siempre requeridos
import { System } from './_core/globals/System';
import { GeneralSite } from './_core/globals/GeneralSite';
import { Footer } from './_core/globals/Footer';

// Project-specific Globals
import { PageHome } from './globals/PageHome';

// CORE Collections - Siempre requeridas
import { Users } from './_core/collections/Users';
import { Media } from './_core/collections/Media';
import { Responsive } from './_core/collections/Responsive';

// Project-specific Collections
import { Gallery } from './collections/Gallery';
import { Relleno } from './collections/Relleno';
//import { Posts } from './collections/Posts';
import { Sliders } from './collections/Sliders';
import { Banners } from './collections/Banners';
import { Contacts } from './collections/Contacts';
import { Branche } from './collections/Branche';
import { Menu } from './collections/Menu';

// _library Collections - Product Menu Feature
import { AttributeGroups, createProductCollection } from './_library/product-menu';
import type { ProductCollectionConfig } from './_library/product-menu';

import { runCreateCss } from './utils/runCreateCss';

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

// Configuración del feature Product Menu desde project.config.json
const productMenuConfig: ProductCollectionConfig = {
	labels: {
		singular: 'Platillo',
		plural: 'Platillos'
	},
	features: {
		showVariants: false,
		showDiscounts: false,
		enableAttributeGroups: true,
		enableMiniatureDesc: false,
		enableDetailedView: false,
		enableMedia: true,
		enableRichDescription: true,
		enableStoryMode: false
	},
	display: {
		requireImage: false,
		showPriceByDefault: true,
		enablePopupDetail: false
	}
};

// Crear la collection Product Menu con la configuración
const ProductMenu = createProductCollection(productMenuConfig);

// Función para parsear los dominios CORS desde variables de entorno
const getCorsOrigins = () => {
	const isDev = process.env.NODE_ENV === 'development';
	const corsEnvVar = isDev ? 'DOMAIN_CORS_DEV' : 'DOMAIN_CORS';
	const corsString = process.env[corsEnvVar] || process.env.PAYLOAD_PUBLIC_SERVER_URL || '';

	return corsString.split(',').map(origin => origin.trim()).filter(Boolean);
};

export default buildConfig({
	serverURL: process.env.PAYLOAD_PUBLIC_SERVER_URL || '',
	cors: getCorsOrigins(),
	csrf: getCorsOrigins(),
	admin: {
		user: Users.slug,
		importMap: {
			baseDir: path.resolve(dirname),
		},
		components: {
			beforeLogin: ['/components/payload/CustomLogin'],
			graphics: {
				Logo: '/components/payload/CustomLogo',
				Icon: '/components/payload/CustomIcon',
			},
		},
		avatar: 'default',
		meta: {
			title: 'Panel CMS',
			description: 'Panel de administración del sitio web',
			titleSuffix: ' - By ID.A libre',
			icons: [
				{
					rel: 'icon',
					type: 'image/png',
					url: '/img/favicon.png',
				},
				{
					rel: 'apple-touch-icon',
					type: 'image/png',
					url: '/img/apple-touch-icon.png',
				},
			],
		},
	},

	endpoints: [Background],
	collections: [
		// CORE Collections
		Users,
		Media,
		Responsive,
		// _library Collections
		AttributeGroups,
		ProductMenu,
		// Project-specific Collections
		Gallery,
		Relleno,
		Sliders,
		Banners,
		Contacts,
		Branche,
		Menu
	],
	globals: [System, GeneralSite, PageHome, Footer],

	editor: lexicalEditor({
		admin: {
			hideGutter: false,
			placeholder: 'Contenido aqui...'
		},
	}),

	secret: process.env.PAYLOAD_SECRET || '',

	typescript: {
		outputFile: path.resolve(dirname, 'payload-types.ts'),
	},

	db: mongooseAdapter({
		url: process.env.DATABASE_URI || '',
	}),

	i18n: {
		fallbackLanguage: 'en',
		supportedLanguages: { en, es },
	},

	localization: {
		locales: [
			{ label: 'Eng USA', code: 'en-US' },
			{ label: 'Esp México', code: 'es-MX' }
		],
		defaultLocale: 'es-MX',
		fallback: true,
	},

	sharp,
	plugins: [
		payloadCloudPlugin(),
		//initCreateCssPlugin(),
		// storage-adapter-placeholder
	],

	onInit: async payload => {
		const req = { payload } as any;
		await runCreateCss(req).catch(console.error);
		//console.log('CSS generado al iniciar Payload');
	},

	// Configuraciones adicionales para producción
	upload: {
		limits: {
			fileSize: 5000000, // 5MB
		},
		//configuracion recomendada para la cache 
		//staticURL: '/media',
		//staticDir: 'media',
		// 👇 Aquí
		//headers: {
		//	'Cache-Control': 'public, max-age=86400, immutable'
		//}
	},

	//jobs: {
	//	tasks: [
	//		{
	//			slug: 'createAstroCss',
	//			handler: path.resolve(dirname, 'src/tasks/frontCssCMS.ts') + '#createAstroCss',
	//		},
	//	],
	//},
})


