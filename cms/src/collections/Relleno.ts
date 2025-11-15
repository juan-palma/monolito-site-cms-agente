import type { CollectionConfig } from 'payload'

export const Relleno: CollectionConfig = {
	slug: 'relleno',
	access: {
		read: () => true,
		create: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor', 'demo'].includes(user?.role ?? ''),
		update: ({ req: { user } }) => ['superadmin', 'developer', 'design'].includes(user?.role ?? ''),
		delete: ({ req: { user } }) => ['superadmin', 'developer', 'design'].includes(user?.role ?? ''),
	},
	admin: {
		useAsTitle: 'alt',
		defaultColumns: ['filename', 'alt', 'updatedAt', 'createdAt'],
		listSearchableFields: ['alt'],
		hidden: ({ user }) => !['superadmin', 'developer','design'].includes(user?.role ?? ''),
	},
	fields: [
		{
			name: 'alt',
			type: 'text',
			required: true,
			localized: true,
		},
	],
	upload: {
		staticDir: 'media/relleno',
		displayPreview: true,
		crop: true,
    	focalPoint: true,
		modifyResponseHeaders: ({ headers }) => {
			const newHeaders = new Headers(headers)
			newHeaders.set('Cache-Control', 'public, max-age=31536000, immutable')
			return newHeaders
		},
		adminThumbnail: 'thumbnail',
		mimeTypes: ['image/*'],
		imageSizes: [
			{
				name: 'thumbnail',
				width: 320,
				height: 320,
				position: 'centre',
				formatOptions: { format: 'webp' }
			},

			//Lanscape
			// :::: webp
			{
				name: 'smal-webp-FLandscape',
				width: 400,
				height: 225,
				position: 'centre',
				formatOptions: { format: 'webp' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'medium-webp-FLandscape',
				width: 800,
				height: 450,
				position: 'centre',
				formatOptions: { format: 'webp' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'normal-webp-FLandscape',
				width: 1280,
				height: 720,
				position: 'centre',
				formatOptions: { format: 'webp' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'big-webp-FLandscape',
				width: 2000,
				height: 1125,
				position: 'centre',
				formatOptions: { format: 'webp' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'xbig-webp-FLandscape',
				width: 2560,
				height: 1440,
				position: 'centre',
				formatOptions: { format: 'webp' },
				fit: 'cover',
  				withoutEnlargement: false,
			},

			// :::: avif
			{
				name: 'smal-avif-FLandscape',
				width: 400,
				height: 225,
				position: 'centre',
				formatOptions: { format: 'avif' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'medium-avif-FLandscape',
				width: 800,
				height: 450,
				position: 'centre',
				formatOptions: { format: 'avif' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'normal-avif-FLandscape',
				width: 1280,
				height: 720,
				position: 'centre',
				formatOptions: { format: 'avif' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'big-avif-FLandscape',
				width: 2000,
				height: 1125,
				position: 'centre',
				formatOptions: { format: 'avif' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'xbig-avif-FLandscape',
				width: 2560,
				height: 1440,
				position: 'centre',
				formatOptions: { format: 'avif' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			
			//Portrait
			// :::: webp
			{
				name: 'smal-webp-FPortrait',
				width: 225,
				height: 400,
				position: 'centre',
				formatOptions: { format: 'webp' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'medium-webp-FPortrait',
				width: 450,
				height: 800,
				position: 'centre',
				formatOptions: { format: 'webp' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'normal-webp-FPortrait',
				width: 720,
				height: 1280,
				position: 'centre',
				formatOptions: { format: 'webp' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'big-webp-FPortrait',
				width: 1125,
				height: 2000,
				position: 'centre',
				formatOptions: { format: 'webp' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'xbig-webp-FPortrait',
				width: 1440,
				height: 2560,
				position: 'centre',
				formatOptions: { format: 'webp' },
				fit: 'cover',
  				withoutEnlargement: false,
			},

			// :::: avi
			{
				name: 'smal-avif-FPortrait',
				width: 225,
				height: 400,
				position: 'centre',
				formatOptions: { format: 'avif' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'medium-avif-FPortrait',
				width: 450,
				height: 800,
				position: 'centre',
				formatOptions: { format: 'avif' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'normal-avif-FPortrait',
				width: 720,
				height: 1280,
				position: 'centre',
				formatOptions: { format: 'avif' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'big-avif-FPortrait',
				width: 1125,
				height: 2000,
				position: 'centre',
				formatOptions: { format: 'avif' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
			{
				name: 'xbig-avif-FPortrait',
				width: 1440,
				height: 2560,
				position: 'centre',
				formatOptions: { format: 'avif' },
				fit: 'cover',
  				withoutEnlargement: false,
			},
		]
	},
}
