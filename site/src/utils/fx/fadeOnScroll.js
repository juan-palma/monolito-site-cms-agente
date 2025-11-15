// src/utils/fx/fadeOnScroll.js
import gsap from 'gsap';
//import { ScrollTrigger } from 'gsap/ScrollTrigger';
//gsap.registerPlugin(ScrollTrigger);

export function fadeOnScroll(selector = '.idaAniFade', scope = document) {
	const ctx = gsap.context(() => {
		const elementos = gsap.utils.toArray(selector, scope);

		elementos.forEach((el) => {
			const direccion = el.dataset.direccion || 'izquierda';
			const duracion = parseFloat(el.dataset.duracion) || 0.65;
			const distancia = parseInt(el.dataset.distancia) || 68;
			const grupoRetraso = parseFloat(el.dataset.grupoRetraso) || 0.15;
			const retraso = parseFloat(el.dataset.retraso) || 0;

			let propiedad, polaridad;
			if (direccion === 'derecha' || direccion === 'izquierda') {
				propiedad = 'x';
				polaridad = direccion === 'derecha' ? 1 : -1;
			} else {
				propiedad = 'y';
				polaridad = direccion === 'arriba' ? -1 : 1;
			}

			const valor = distancia * polaridad;
			const objeto = el.classList.contains('idaAniFadeGrupo')
				? el.querySelectorAll(`.${el.dataset.grupo}`)
				: el;

			gsap.set(objeto, {
				[propiedad]: valor,
				autoAlpha: 0,
			});

			gsap.to(objeto, {
				scrollTrigger: {
					trigger: el,
					start: 'top 72%',
					end: 'top 92%',
					toggleActions: 'play none reverse none',
					//invalidateOnRefresh: true,
					anticipatePin: 1,
					//fastScrollEnd: true,
				},
				duration: duracion,
				ease: 'power3.out',
				[propiedad]: 0,
				autoAlpha: 1,
				delay: retraso,
				stagger: grupoRetraso,
				overwrite: 'auto', // Previene conflictos de animaciones
			});

			
			//gsap.to(objeto, {
			//	scrollTrigger: {
			//		trigger: el,
			//		start: 'top 85%', // Ajustado para un trigger más suave
			//		end: 'top 30%',
			//		toggleActions: 'play none reverse none', // Más estable que 'restart'
			//		markers: false, // Desactiva después de desarrollo
			//		anticipatePin: 1,
			//		fastScrollEnd: true,
			//	},
			//	duration: duracion,
			//	ease: 'power3.out', // Power3.out suele ser más suave para entradas
			//	[propiedad]: 0,
			//	autoAlpha: 1,
			//	delay: retraso,
			//	stagger: {
			//		amount: grupoRetraso,
			//		from: 'start' // Define la dirección del stagger
			//	},
			//	overwrite: 'auto', // Previene conflictos de animaciones
			//});
		});
	}, scope);

	// Retornamos función de limpieza para usar si es necesario
	return () => ctx.revert();
}
