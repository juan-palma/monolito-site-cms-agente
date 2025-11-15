<script>
	import { onMount, onDestroy, tick } from "svelte";
	import gsap from "gsap";
	import {
		popup,
		requestClosePopup,
		closePopup,
	} from "../../stores/popup.js"; // <-- ajusta según tu estructura

	let state = { open: false, title: "", content: "", call:"" };
	let mounted = false; // controla el montaje real en DOM
	let popupEl, backdropEl;
	let unsub;

	// Animaciones (solo usan elementos cuando existen)
	function animateIn() {
		if (!popupEl || !backdropEl) return;
		gsap.killTweensOf([popupEl, backdropEl]);
		gsap.fromTo(backdropEl, { opacity: 0 }, { opacity: 1, duration: 0.25 });
		gsap.fromTo(
			popupEl,
			{ yPercent: -10, opacity: 0, scale: 0.90 },
			{
				yPercent: -0,
				opacity: 1,
				scale: 1,
				duration: 0.42,
				ease: "power2.out",
			},
		);
	}

	function animateOut() {
		if (!popupEl || !backdropEl) {
			mounted = false;
			return;
		}
		gsap.killTweensOf([popupEl, backdropEl]);
		const tl = gsap.timeline({
			defaults: { duration: 0.22, ease: "power2.in" },
			onComplete: () => {
				// desmontar y limpiar contenido una vez terminó la animación
				mounted = false;
				// limpieza final del store (por si quedó contenido)
				closePopup();
			},
		});
		tl.to(popupEl, { yPercent: -10, opacity: 0, scale: 0.90 }, 0);
		tl.to(backdropEl, { opacity: 0 }, 0);
	}

	function backdropClick(e) {
		if (e.target === e.currentTarget) requestClosePopup();
	}

	// IMPORTANT: suscripción *solo en cliente* (onMount)
	onMount(() => {
		unsub = popup.subscribe(async (v) => {
			state = v;
			if (v.open) {
				if (!mounted) {
					mounted = true;
					await tick(); // esperar a que el DOM pinte
				}
				animateIn();
			} else {
				if (mounted) {
					animateOut();
				}
			}
		});
	});

	onDestroy(() => {
		if (unsub) unsub();
	});
</script>

{#if mounted}
	<div
		class="popup-backdrop"
	></div>

	<div
		class="container"
		bind:this={backdropEl}
		role="button"
		tabindex="0"
		on:click={backdropClick}
		on:keydown={(e) => e.key === "Enter" && backdropClick(e)}
	>
		
		<div
			class="popup"
			bind:this={popupEl}
			role="dialog"
			aria-modal="true"
			aria-label={state?.title || "popup"}
		>
			<div class={`popupInfo ${state.className}`}>
				{#if state?.title}
					<h2 class="popup-title">{state.title}</h2>
				{/if}
				<div class="popup-content">
					{@html state?.content || ""}
				</div>
				{#if state?.call}
					<div class="callToAction">
						<a href={state.call}>Click</a>
					</div>
				{/if}
			</div>

			<div class="popup-actions">
				<button on:click={requestClosePopup} aria-label="Cerrar ventana emergente"></button>
			</div>
		</div>
	</div>
{/if}

<style>
	.popup-backdrop {
		position: fixed;
		inset: 0;
		background: rgba(0, 0, 0, 0.4);
		z-index: 9999;
		-webkit-backdrop-filter: saturate(50%) blur(12px);
		backdrop-filter: saturate(50%) blur(12px);
	}
	.container{
		width: 100dvw;
		height: 100dvh;
		position: fixed;
		top: 0px;
		left: 0px;
		display: flex;
		justify-content: center;
		align-items: center;
		z-index: 10000;
	}
		.popup {
			position: relative;
			text-align: center;
			background: #fff;
			border-radius: 0.75rem;
			width: fit-content;
			height: fit-content;
			max-width: 94dvw;
			max-height: 90dvh;
			box-shadow: 0 20px 40px rgba(0, 0, 0, 0.25);
			padding: 1.5rem;
			display: flex;
			justify-content: center;
			align-items: center;
		}
			.popupInfo{
				max-height: calc(90dvh - 2.5em);
				overflow-y: scroll;
			}
				
				.popup-title {
					font-size: clamp(28px, calc(var(--titleSize) * .0), 134px);
					margin: 0 0 0.75rem 0;
				}
				.popup-actions {
					margin-top: 1rem;
					text-align: right;
				}
				.popup-actions button {
					width: 30px;
					aspect-ratio: 1/1;
					height: auto;
					position: absolute;
					top: 0px;
					right: 0px;
					transform: translate(25%, -25%);
					line-height: 1;
					font-size: 130%;
					font-weight: 500;
					font-family: sans-serif;
					padding: 0px 14px 5px 16px;
					display: flex;
					justify-content: center;
					align-items: center;
					text-align: center;
					border-radius: 8px;
					border: 0px none transparent;
					cursor: pointer;
					transition: all 0.3s ease-in-out;
					box-shadow: 2px 2px 6px #00000066;
				}
					.popup-actions button::before, .popup-actions button::after {
							content: '';
							position: absolute;
							top: 50%;
							left: 50%;
							width: 50%;
							height: 2px;
							background-color: currentColor;
					}
					.popup-actions button::before {
						transform: translate(-50%, -50%) rotate(45deg);
					}
					
					.popup-actions button::after {
						transform: translate(-50%, -50%) rotate(-45deg);
					}
				.popup-actions button:hover {
					background-color: var(--ida-color-fifth);
					color: var(--ida-color-first);
				}
					.popup-actions button:hover::before, .popup-actions button:hover::after{
						background-color: var(--ida-color-first);
					}

				.callToAction a {
					position: relative;
					width: fit-content;
					appearance: none;
					display: inline-flex;
					margin: 0 auto;
					margin-top: 38px;
					margin-bottom: 16px;
					padding: 5px 24px;
					background-color: var(--ida-color-fifth);
					border-radius: 22px;
					color: var(--ida-color-text-dark);
					font-family: 'Aleo';
					transition: color 0.3s ease-in-out, background-color 0.3s ease-in-out;
				}
				.callToAction a:hover{
					background-color: var(--ida-color-fourth);
				}
				.popup-content {
					width: fit-content;
					height: fit-content;
				}


@media screen and (orientation:portrait){
	
}

</style>
