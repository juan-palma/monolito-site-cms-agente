import { withPayload } from '@payloadcms/next/withPayload'

/** @type {import('next').NextConfig} */
const nextConfig = {
	/**
	 * Origins allowed during development
	 */
	allowedDevOrigins: process.env.NODE_ENV === 'development'
		? [
			'http://192.168.100.100:3000',
			'http://localhost:3000',
			'http://localhost:4321',
			'http://127.0.0.1:3000',
			'https://sitio-cms-demo.cliente.work'
		]
		: [], // En producción no necesitas allowedDevOrigins

	/**
	 * CORS headers para producción y desarrollo 
	 */
	async headers() {
		const corsOrigins = process.env.NODE_ENV === 'development'
			? process.env.DOMAIN_CORS_DEV?.split(',').map(origin => origin.trim()) || []
			: process.env.DOMAIN_CORS?.split(',').map(origin => origin.trim()) || []

		return [
			{
				source: '/api/:path*',
				headers: [
					{
						key: 'Access-Control-Allow-Origin',
						value: process.env.NODE_ENV === 'development' ? '*' : corsOrigins.join(',')
					},
					{ key: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, DELETE, OPTIONS' },
					{ key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
					{ key: 'Access-Control-Allow-Credentials', value: 'true' },
				],
			},
			{
				// Para el panel de admin
				source: '/admin/:path*',
				headers: [
					{
						key: 'Access-Control-Allow-Origin',
						value: process.env.PAYLOAD_PUBLIC_SERVER_URL || 'https://sitio-cms-demo.cliente.work'
					},
					{ key: 'Access-Control-Allow-Methods', value: 'GET, POST, PUT, DELETE, OPTIONS' },
					{ key: 'Access-Control-Allow-Headers', value: 'Content-Type, Authorization' },
					{ key: 'Access-Control-Allow-Credentials', value: 'true' },
				],
			},
		]
	},

	/**
	 * Custom webpack configuration
	 */
	webpack: (webpackConfig) => {
		webpackConfig.resolve.extensionAlias = {
			'.cjs': ['.cts', '.cjs'],
			'.js': ['.ts', '.tsx', '.js', '.jsx'],
			'.mjs': ['.mts', '.mjs'],
		}
		return webpackConfig
	},

	/**
	 * Standalone output for containerized deployments
	 */
	output: 'standalone',

	/**
	 * Configuración adicional para el panel admin
	 */
	//async rewrites() {
	//	return [
	//		{
	//			source: '/panel/:path*',
	//			destination: '/admin/:path*', // Redirige /panel a la ruta admin de Payload
	//		},
	//	]
	//},
}

export default withPayload(nextConfig, { devBundleServerPackages: false })