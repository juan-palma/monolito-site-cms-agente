import type { CollectionConfig } from 'payload'

export const Gallery: CollectionConfig = {
	slug: 'gallery',
	access: {
		read: () => true,
		create: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
		update: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
		delete: ({ req: { user } }) => ['superadmin', 'developer', 'admin', 'design', 'editor'].includes(user?.role ?? ''),
	},
	admin: {
		useAsTitle: 'alt',
		defaultColumns: ['filename', 'alt', 'updatedAt', 'createdAt'],
		listSearchableFields: ['alt'],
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
		staticDir: 'media/gallery',
		displayPreview: true,
		modifyResponseHeaders: ({ headers }) => {
			const newHeaders = new Headers(headers)
			newHeaders.set('Cache-Control', 'public, max-age=31536000, immutable')
			return newHeaders
		},
		adminThumbnail: 'cubeSmall',
    	mimeTypes: ['image/*'],
		imageSizes: [
			{
				name: 'cubeSmall',
				width: 320,
				height: 320,
				position: 'centre',
				formatOptions: { format: 'webp' }
			},
			{
				name: 'cubeMedium',
				width: 640,
				height: 640,
				position: 'centre',
				formatOptions: { format: 'webp' }
			},
			{
				name: 'cubeNormal',
				width: 1024,
				height: 1024,
				position: 'centre',
				formatOptions: { format: 'webp' }
			},
			{
				name: 'cubeSmallAvif',
				width: 320,
				height: 320,
				position: 'centre',
				formatOptions: { format: 'avif' }
			},
			{
				name: 'cubeMediumAvif',
				width: 640,
				height: 640,
				position: 'centre',
				formatOptions: { format: 'avif' }
			},
			{
				name: 'cubeNormalAvif',
				width: 1024,
				height: 1024,
				position: 'centre',
				formatOptions: { format: 'avif' }
			}
		]
	},
}
