<script>
	import { onMount } from "svelte";
	import gsap from "gsap";
	import { ScrollTrigger } from "gsap/ScrollTrigger";
	import { openPopup } from "../../stores/popup";
	import { processImageData } from "../../lib/imageSourceFilter";

	export let imageData = []; // Array de URLs de imágenes
	const plainImageData = JSON.parse(JSON.stringify(imageData));

	let grid; // referencia al contenedor de la galería

	onMount(async () => {
		if (typeof window !== "undefined") {
			gsap.registerPlugin(ScrollTrigger);
		}

		if (!grid) return;

		const columns = [...grid.querySelectorAll(".idaColGal2")];
		const items = columns.map((column, pos) => {
			return [...column.querySelectorAll("figure")].map((item) => ({
				element: item,
				column: pos,
				wrapper: item,
				image: item.querySelector("img"),
			}));
		});

		const mergedItems = items.flat();

		// Animación columna central
		gsap.to(columns[1], {
			ease: "none",
			scrollTrigger: {
				trigger: grid,
				start: "clamp(top 82%)",
				end: "clamp(bottom top)",
				scrub: 1,
			},
			yPercent: -20,
		});

		// Animación ítems laterales
		mergedItems.forEach((item) => {
			if (item.column === 1) return;

			gsap.to(item.wrapper, {
				ease: "none",
				startAt: {
					transformOrigin:
						item.column === 0 ? "0% 100%" : "100% 100%",
				},
				scrollTrigger: {
					trigger: item.element,
					start: "clamp(top 82%)",
					end: "clamp(bottom top)",
					scrub: 1,
				},
				rotation: item.column === 0 ? -6 : 6,
				xPercent: item.column === 0 ? -10 : 10,
			});
		});
	});
</script>

<!--{@debug sources};-->

<div class="idaColumns" bind:this={grid}>
	{#each [0, 1, 2] as col}
		<div class="idaColGal2">
			{#each imageData.filter((_, i) => i % 3 === col) as img}
				{@const { sources, fallbackImage } = processImageData(img)}
				<figure>
					<button
						on:click={(e) =>
							openPopup({
								content: `<img src="${e.target.dataset.hi}" class="fotoGal" style="max-width: 100%; max-height: 100%;" />`,
							})}
					>
						<picture aria-label={img.alt}>
							{#each sources as source (source.srcset)}
								<source
									type={source.type}
									srcset={source.srcset}
									{...source.media
										? { media: source.media }
										: {}}
								/>
							{/each}
							<img
								src={fallbackImage.url}
								alt={fallbackImage.alt}
								width={fallbackImage.width}
								height={fallbackImage.height}
								loading="lazy"
								decoding="async"
								fetchpriority="auto"
								data-hi={img.url}
							/>
						</picture>
					</button>
				</figure>
			{/each}
		</div>
	{/each}
</div>

<style>
	.idaColumns {
		width: 100%;
		height: fit-content;
		position: relative;
		display: flex;
		gap: 16px;
		justify-content: space-between;
	}
	.idaColumns .idaColGal2 {
		width: 100%;
		height: fit-content;
		display: flex;
		flex-direction: column;
		gap: 16px;
		cursor: pointer;
	}
	.idaColumns figure {
		width: 100%;
		height: auto;
		aspect-ratio: 1/1;
		overflow: hidden;
		border-radius: 32px;
		box-shadow: 2px 4px 13px 0px #00000066;
		contain: layout paint style;
		will-change: transform, opacity;
		cursor: pointer;
	}
	.idaColGal2 figure picture {
		cursor: pointer;
		transition:
			filter 0.3s ease-in-out,
			opacity 0.3s ease;
	}
	.idaColumns figure button {
		appearance: none;
		width: 100%;
		height: 100%;
		border: 0px none transparent;
		background: none;
		padding: 0px;
		margin: 0px;
		cursor: pointer;
	}
	.idaColumns figure img {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
		contain: layout paint style;
		will-change: transform, opacity;
		transition: transform 0.3s ease-in-out;
		cursor: pointer;
	}
	.idaColumns:hover .idaColGal2 figure:not(:hover) picture {
		opacity: 0.8;
		filter: blur(1px) grayscale(0.3) contrast(0.8);
	}
	.idaColumns .idaColGal2 figure picture:hover img {
		transform: scale(1.06);
	}

	@media screen and (orientation: portrait) {
		.idaColumns,
		.idaColumns .idaColGal2 {
			gap: 8px;
		}
		.idaColumns figure {
			border-radius: 8px;
			box-shadow: 1px 3px 10px 0px #00000055;
		}
	}
</style>
