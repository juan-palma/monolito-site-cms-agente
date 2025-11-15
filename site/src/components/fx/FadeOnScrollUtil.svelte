<script>
	import { onMount, onDestroy } from "svelte";
	import { fadeOnScroll } from "/src/utils/fx/fadeOnScroll.js";

	let cleanup;
	let timeoutId;

	onMount(async () => {
		const gsap = (await import("gsap")).default;
		const ScrollTrigger = (await import("gsap/ScrollTrigger")).default;
		if (typeof window !== "undefined") {
			gsap.registerPlugin(ScrollTrigger);
		}

		function onWindowLoad() {
			timeoutId = setTimeout(() => {
				cleanup = fadeOnScroll();
			}, 500);

			window.removeEventListener("load", onWindowLoad);
		}

		// Si la página ya cargó, ejecutar inmediatamente
		if (document.readyState === "complete") {
			onWindowLoad();
		} else {
			// Sino, escuchar el evento 'load' del window
			window.addEventListener("load", onWindowLoad);
		}
	});

	onDestroy(() => {
		if (cleanup) cleanup();
		if (timeoutId) clearTimeout(timeoutId);
		//return () => window.removeEventListener("load", onWindowLoad);
	});
</script>
