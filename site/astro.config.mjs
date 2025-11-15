// @ts-check
import { defineConfig, fontProviders } from 'astro/config';
import node from '@astrojs/node'
import svelte from '@astrojs/svelte';
import mdx from '@astrojs/mdx';
import partytown from '@astrojs/partytown';
import sitemap from '@astrojs/sitemap';

import { loadEnv } from '../config/loadEnv.js';
import tailwindcss from '@tailwindcss/vite';
loadEnv(['ASTRO_SITE']);

// https://astro.build/config
const siteURL = process.env.ASTRO_SITE || '';
export default defineConfig({
	//base: '/web',
	site: siteURL,

	trailingSlash: 'always',
	output: 'server',

	adapter: node({
		mode: 'standalone',
	}),

	i18n: {
		locales: [
			{
				path: 'es-MX',
				codes: ['es-MX', 'es', 'es_MX']
			},
			//{
			//	path: 'es-ar',
			//	codes: ['es_AR', 'es-AR']
			//},
			//{
			//	path: 'es-es',
			//	codes: ['es_ES', 'es-ES']
			//},
			{
				path: 'en-US',
				codes: ['en-US', 'en', 'en_US']
			},
			{
				path: 'en',
				codes: ['en-US', 'en', 'en_US']
			}
		],
		defaultLocale: "es-MX",
		fallback: {
			en: "es-MX"
		},
		routing: {
			prefixDefaultLocale: true,
			redirectToDefaultLocale: true,
			fallbackType: "rewrite"
		}
	},

	integrations: [
		svelte(),
		mdx(),
		partytown(),
		sitemap({
			filter: (page) =>
				page !== `${siteURL}/en-construccion/` &&
				page !== `${siteURL}/test/`,
		}),
	],
	experimental: {
		preserveScriptOrder: true,
		fonts: [
			{
				provider: fontProviders.google(),
				name: "Sen",
				styles: ["normal"],
				weights: [400, 800],
				subsets: ["latin"],
				cssVariable: "--font-sen"
			},
			{
				provider: fontProviders.google(),
				name: "Barlow Condensed",
				styles: ["normal"],
				weights: [100, 500, 600, 800],
				subsets: ["latin"],
				cssVariable: "--font-barlow-condensed"
			},
			//{
			//	provider: fontProviders.google(),
			//	name: "Tangerine",
			//	styles: ["normal"],
			//	weights: [400, 700],
			//	subsets: ["latin"],
			//	cssVariable: "--font-tangerine"
			//},
			{
				provider: "local",
				name: "Literata",
				cssVariable: "--font-literata",
				variants: [
					{
						weight: 400,
						style: "normal",
						src: ["./src/assets/fonts/Literata_18pt-Regular.woff2"],
						display: "swap",
					},
					{
						weight: 700,
						style: "normal",
						src: ["./src/assets/fonts/Literata_24pt-Bold.woff2"],
						display: "swap",
					},
					{
						weight: 700,
						style: "italic",
						src: ["./src/assets/fonts/Literata_24pt-BoldItalic.woff2"],
						display: "optional",
					}
				]
			},
			//{
			//	provider: "local",
			//	name: "Shockwave",
			//	cssVariable: "--font-shockwave",
			//	variants: [
			//		{
			//			weight: 400,
			//			style: "normal",
			//			src: ["./src/assets/fonts/Shockwave.woff2"],
			//			display: "optional",
			//		}
			//	]
			//},
		]
	},

	vite: {
		plugins: [tailwindcss()]
	}
});