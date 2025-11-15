// src/components/payload/CustomLogin.tsx
import React from 'react';

// ⬇️  ➜  Importa el componente de cliente directamente
import SyncBoxSize from './SyncBoxSize';
import MeshOverlay from './MeshOverlay';
import './CustomLogin.css';

type Props = {
	payload: { config: { serverURL: string } };
};

export default async function CustomLogin({ payload: { config } }: Props) {

	// 1. Fetch de fondo en el servidor
	let images: string[] = [];
	try {
		const res = await fetch(new URL('/api/background', config.serverURL), {
			cache: 'no-store',
		});
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		images = await res.json();
	} catch (err) {
		console.error('Error fetching background images:', err);
	}

	// 2. Imagen aleatoria
	const randomSrc =
		images.length > 0
			? images[Math.floor(Math.random() * images.length)]
			: undefined;

	// 3. Render
	return (
		<div className="backLoginIDA relative w-full h-full overflow-hidden">
			<div className="imgContainer">
				{randomSrc && (
					<img
						src={randomSrc}
						alt="Fondo login"
						className="w-full h-full object-cover animate-fadeIn"
					/>
				)}
			</div>
			<MeshOverlay
				size={9}
				gap={4}
				edgeScale={.8}
				innerHole={30}
				cursorRadius={550}
				cursorStrength={1.3}
				color="#000000aa"
			/>

			<div id="backBoxLogin">
				<div className="grano"></div>
				<div className="marco"></div>
				<span className="loading">Loadin...</span>
			</div>

			<div className="powerByLogin">
				<span>Panel Implementado y Mantenido por: <a href='https://idalibre.com' target='_blank'>ID.A libre S.A de C.V.</a></span>
			</div>

			{/* Componente cliente que sincroniza tamaños */}
			<SyncBoxSize />
		</div>
	);
}
