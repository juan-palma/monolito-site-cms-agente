<script lang="ts">
	/* ────────────────────────────────────────────────
     IMPORTS Y REGISTRO GSAP
  ──────────────────────────────────────────────── */
	import { onMount, onDestroy } from "svelte";
	import gsap from "gsap";
	import ScrollToPlugin from "gsap/ScrollToPlugin";
	import TranslateSelect from "./TranslateSelect.svelte";
	import AdminBtn from "./AdminBtn.svelte";
	import Fa from 'svelte-fa';
	import { faBars, faXmark } from '@fortawesome/free-solid-svg-icons';


	/* ────────────────────────────────────────────────
     PROPS (soporta items o links)
  ──────────────────────────────────────────────── */
	export let items:
		| { label: string; href: string; target: string; idCSS?:string; className?: string }[]
		| undefined;
	export let links:
		| { label: string; href: string; target: string; idCSS?:string; className?: string }[]
		| undefined;

	export let lenguajes:
		| { locales: []; currentLocale: string; }[];


	/*  si el padre pasa «links», úsalo.
      si no pasa nada, caemos en los enlaces por defecto  */
	if (!items) items = links;
	//if (!items || items.length === 0) {
	//  items = [
	//    { label: 'Inicio',     href: '#slider'     },
	//    { label: 'Nosotros',   href: '#elegirnos'  },
	//    { label: 'Contacto',   href: '#contacto'   }
	//  ];
	//}

	/* ────────────────────────────────────────────────
     ESTADO Y REFERENCIAS
  ──────────────────────────────────────────────── */
	let open = false; // menú móvil abierto/cerrado
	let mobileBox: HTMLElement; // <div id="menuBoxMobile">
	const removers: (() => void)[] = [];

	/* ────────────────────────────────────────────────
     TOGGLE / CLOSE
  ──────────────────────────────────────────────── */
	function toggle() {
		open = !open;
		mobileBox.classList.toggle("activo");
	}
	function close() {
		open = false;
		mobileBox.classList.remove("activo");
	}

	/* ────────────────────────────────────────────────
     LISTENERS GSAP SCROLL SUAVE
  ──────────────────────────────────────────────── */
	onMount(() => {
		gsap.registerPlugin(ScrollToPlugin);
		// solo los enlaces del componente
		const desktop = document.querySelectorAll<HTMLAnchorElement>(
			"#menuBox .scrollingTo",
		);
		const mobile = document.querySelectorAll<HTMLAnchorElement>(
			"#menuMobileBox .scrollingTo",
		);

		//let smoother = ScrollSmoother.create({
		//	smooth: 1, // how long (in seconds) it takes to "catch up" to the native scroll position
		//	effects: true, // looks for data-speed and data-lag attributes on elements
		//	smoothTouch: 0.1, // much shorter smoothing time on touch devices (default is NO smoothing on touch devices)
		//});

		[...desktop, ...mobile].forEach((link) => {
			const handler = (e: Event) => {
				const href = link.getAttribute("href");
				if (!href?.startsWith("#")) return; // externo => navegador normal

				e.preventDefault();
				const target = document.querySelector(href);
				
				if (target) {
					gsap.to(window, {
						duration: 1.2,
						scrollTo: { y: target, offsetY: 100 },
						ease: "power3.inOut",
					});

					close(); // cierra el menú móvil tras hacer scroll
				}
			};

			link.addEventListener("click", handler);
			removers.push(() => link.removeEventListener("click", handler));
		});
	});

	onDestroy(() => removers.forEach((fn) => fn()));
</script>

<!-- Menú de escritorio -->

<div class="onlyDesktopG">
	<ul id="menuBox">
		{#each items as item, i}
			<li class:activoOFF={i === 0}>
				<a
					id={item.idCSS}
					href={item.href}
					class={`scrollingTo prevenir ${item.className || ''}`}
					target={item.target}
				>
				{item.label}
				</a>
			</li>
		{/each}
	</ul>
	<div id="idiomasBtn">
		<TranslateSelect 
			{lenguajes} 
			id="desktop-language-select" 
		/>
	</div>
	<AdminBtn />
</div>

<!-- Menú móvil (botón + lista) -->
<div id="menuBoxMobile" class="onlyMobileG" bind:this={mobileBox}>
	<!-- Lista móvil -->

	<div id="menuMobileBox" class="">
		<div class="contener">
			<AdminBtn />
			<div id="idiomasBtn">
				<TranslateSelect
					{lenguajes}
					id="mobile-language-select"
				/>
			</div>
			<ul>
				{#each items as item}
					<li>
						<a
							id={`${item.idCSS}Mobile`}
							href={item.href}
							class="scrollingTo"
							target={item.target}
							on:click={close}
						>
							{item.label}
						</a>
					</li>
				{/each}
			</ul>
		</div>
	</div>

	<!-- Botón hamburguesa / cerrar -->
	<button
		id="menuMobileBtn"
		class="hamburger"
		aria-label="Abrir menú"
		aria-expanded={open}
		aria-controls="menuMobileBox"
	>
		<span
			id="imgMenuMobile"
			class="iconosMobileMenu"
			aria-hidden={!open}
			on:click={toggle}
		>
			<Fa icon={faBars} />	
		</span>
		<span
			id="imgClose"
			class="iconosMobileMenu"
			aria-hidden={open}
			on:click={toggle}
		>
			<Fa icon={faXmark} />
		</span>
	</button>
</div>
