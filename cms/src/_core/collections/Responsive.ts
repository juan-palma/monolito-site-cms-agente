import type { CollectionConfig } from 'payload'

export const Responsive: CollectionConfig = {
	slug: 'responsive',
	access: {
		read: () => true,
		create: ({ req: { user } }) => ['superadmin', 'developer', 'seo', 'admin', 'design', 'editor', 'demo'].includes(user?.role ?? ''),
		update: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
		delete: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
	},
	admin: {
		useAsTitle: 'alt',
		defaultColumns: ['filename', 'alt', 'updatedAt', 'createdAt'],
		listSearchableFields: ['alt'],
		hidden: ({ user }) => !['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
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
		staticDir: 'media/responsive',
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
				width: 140,
				height: 140,
				position: 'centre',
				formatOptions: { format: 'webp' }
			},

			// :::: webp
			{
				name: 'xxxsmal-webp',
				width: 160,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'webp' },
			},
			{
				name: 'xxsmal-webp',
				width: 240,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'webp' }
			},
			{
				name: 'xsmal-webp',
				width: 320,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'webp' }
			},
			{
				name: 'smal-webp',
				width: 460,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'webp' }
			},
			{
				name: 'medium-webp',
				width: 640,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'webp' }
			},
			{
				name: 'normal-webp',
				width: 860,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'webp' }
			},
			{
				name: 'big-webp',
				width: 1280,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'webp' }
			},
			{
				name: 'xbig-webp',
				width: 2000,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'webp' }
			},
			{
				name: 'xxbig-webp',
				width: 2560,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'webp' }
			},
			
			// :::: avif
			{
				name: 'xxxsmal-avif',
				width: 160,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'avif' }
			},
			{
				name: 'xxsmal-avif',
				width: 240,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'avif' }
			},
			{
				name: 'xsmal-avif',
				width: 320,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'avif' }
			},
			{
				name: 'smal-avif',
				width: 460,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'avif' }
			},
			{
				name: 'normal-avif',
				width: 640,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'avif' }
			},
			{
				name: 'medium-avif',
				width: 860,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'avif' }
			},
			{
				name: 'big-avif',
				width: 1280,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'avif' }
			},
			{
				name: 'xbig-avif',
				width: 2000,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'avif' }
			},
			{
				name: 'xxbig-avif',
				width: 2560,
				height: undefined,
				position: 'centre',
				formatOptions: { format: 'avif' }
			},
		]
	},
}
