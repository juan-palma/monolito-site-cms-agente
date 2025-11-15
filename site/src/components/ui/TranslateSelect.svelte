<script>
	// src/components/LanguageSelect.svelte
	export let lenguajes;
	export let id;

	// Función para cambiar idioma
	function changeLanguage(event) {
		const newLang = event.target.value;
		window.location.href = "/" + newLang + "/";
	}
</script>

<select
	{id}
	class="changeLang"
	name="changeRegion"
	aria-label="Selecciona el Idioma"
	on:change={changeLanguage}
>
	{#each lenguajes.locales as language}
		<option value={language.code} selected={language.code === lenguajes.currentLocale} >
			{language.label}
		</option>
	{/each}
</select>

<style>
	#idiomasBtn {
		width: -webkit-fit-content;
		align-self: flex-end;
	}	

	select.changeLang {
		position: relative;
		appearance: none;
		font-size: 84%;
		border: none 0px transparent;
		background-color: #efefef;
		padding: 4px 11px;
		border-radius: 5px;

		background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='m6 8 4 4 4-4'/%3e%3c/svg%3e");
		background-position: right 0.5rem center;
		background-repeat: no-repeat;
		background-size: 1.5em 1.5em;
		
		/* Asegurar espacio para la flecha */
		padding-right: 30px;
		cursor: pointer;
	}

	select.changeLang:focus-visible{
		border: none;
		outline: none;
	}
	select.changeLang:hover{
		transition: background-color 300ms cubic-bezier(0.265, 0.010, 0.005, 1.650) ;
		background-color: var(--ida-color-main-first);
	}

	@media screen and (orientation:portrait){
		#idiomasBtn {
			align-self: flex-end;
		}
			select.changeLang {
				background-color: #fff;
			}
	}
</style>
