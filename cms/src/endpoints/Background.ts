import type { Endpoint, PayloadRequest } from 'payload';
import { headersWithCors } from 'payload';

/* --- cache en memoria --- */
let cached: string[] | null = null;
let expires = 0;               // epoch‑ms

/**
 * Refreshes the background images cache from CloudFront
 * @param domain CloudFront domain
 * @param ttlMs Cache TTL in milliseconds
 * @param timestamp Current timestamp
 */
async function refreshBackgroundCache(domain: string, ttlMs: number, timestamp: number): Promise<void> {
  const res = await fetch(
    `https://${domain}/backgrounds.json`,
    { cache: 'no-store' },
  );
  
  if (!res.ok) throw new Error(`CF fetch ${res.status}`);

  try {
	// Parse the JSON response and update cache
	cached = await res.json();
	expires = timestamp + ttlMs;
  } catch (error) {
	// Type guard for error to safely access message property
	const errorMsg = error instanceof Error ? error.message : String(error);
	console.error('Error parsing backgrounds JSON:', error);
	throw new Error(`Failed to parse backgrounds data: ${errorMsg}`);
  }
}

export const Background: Endpoint = {     	// 👈 tipado explícito
	path: '/background',                            // responderá /api/background
	method: 'get',
	handler: async (req: PayloadRequest) => {
		try {
			const CF_DOMAIN = process.env.CF_DOMAIN;
			if (!CF_DOMAIN) throw new Error('CF_DOMAIN env no definida');

			/* TTL: 1 min en dev, 1 día en prod */
			const TTL_MS = process.env.NODE_ENV === 'development' ? 60_000 : 86_400_000;

			const now = Date.now();
			if (!cached || now > expires) {
				await refreshBackgroundCache(CF_DOMAIN, TTL_MS, now);
			}

			return Response.json(
				cached,
				{ headers: headersWithCors({ headers: new Headers(), req }) },
			);
		} catch (error) {
			console.error('Background endpoint error:', error);
			return Response.json(
				{ error: 'Failed to retrieve background images' },
				{ 
					status: 500, 
					headers: headersWithCors({ headers: new Headers(), req }) 
				}
			);
		}
	},
}