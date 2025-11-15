import type { GeneralSite } from "cms";

interface Props {
  dataGlobal: GeneralSite;
}

export function generateCssVariables(dataGlobal: GeneralSite): string {
  const { fonts = {}, colors = [], parameters = {} } = dataGlobal['general-site'] || {};

  // Procesar colores - convertir array a objeto
  const processedColors = Array.isArray(colors)
    ? {}
    : colors?.color?.reduce((acc, colorObj) => {
        const cleanName = colorObj.colorName;
        const colorHex = colorObj.colorHex;
        if (cleanName && colorHex) {
          acc[cleanName] = colorHex;
        }
        return acc;
      }, {} as Record<string, string>) || {};

  const defaultColors = {
    "--ida-color-first": '#d4951a',
    "--ida-color-second": '#525246',
    "--ida-color-fifth": '#eeeeee',
    "--ida-color-links-over": "#d4951a",
    "--colorIdaNaranja": "#D3932D",
    "--colorIdaVerde": "#4C4F45",
    "--colorIdaBlack": "#1B1C1A",

    "--ida-color-text": "#666",
    "--ida-color-text-dark": "#fff",
   
    "--ida-color-main-first": "#d4951a",
    "--ida-color-main-second": "#525246",
    "--ida-color-main-tirth": "transparent",
    "--ida-color-main-first-dark": "#d4951a",
    "--ida-color-main-second-dark": "#4C4F45",
    "--ida-color-main-tirth-dark": "transparent",

    "--ida-color-back-first": "#1B1C1A",
    "--ida-color-back-second": "#4C4F45",
    "--ida-color-back-tirth": "transparent",
    "--ida-color-back-first-dark": "#1B1C1A",
    "--ida-color-back-second-dark": "#4C4F45",
    "--ida-color-back-tirth-dark": "transparent",
    ...processedColors
  };

  // Procesar parameters - convertir a unidades CSS
  const defaultSpacing = {
    "maxSizeMainContainer": '1440px',
    "marginGlobal": '3vw',
    "spaceSection": "6em",
    "titleSize": "6em",
    "textSize": "1em",
    ...parameters
  };

  // Generar CSS variables
  return `
/*
    *Main CSS para implementacion directa de sitios.
    
    *La adaptacion del bolierplate y este codigo son esfuerzo del equipo de ID.A libre S.A de C.V.
    *con agradecimientos especiales a Juan Palma encargado de la conceptualización, desarrollo he implementacion.
*/

:root {
    /* Colors */
    ${Object.entries(defaultColors).map(([name, value]) => `${name}: ${value};`).join('\n   ')}
    --ida-color-principal: var(--ida-color-second);

    /* Spacing */
    ${Object.entries(defaultSpacing).map(([name, value]) => `--${name}: ${value};`).join('\n    ')}

    /* Use Fonts */
    ${Object.entries(fonts?.use || {}).map(([name, value]) => `--${name}: ${value};`).join('\n    ')}

    /* Container max width */
    --container-max-width: ${parameters?.maxSizeMainContainer || '1440px'};
    --anchoContainer: calc(100vw - (var(--marginGlobal) * 2));
}

/* CMS Basic Parametters and Colors */

/* Spacing utilities */
@-ms-viewport {
    width: device-width;
    zoom: 1.0;
    max-zoom: 1.0;
}

@viewport {
    width: device-width;
    zoom: 1.0;
    max-zoom: 1.0;
}

html{
    overflow-x: hidden;
}
html h1, html h2, html h3, html h4, html h5, html h6{
    font-family: var(--fontTitles);
    font-weight: 700;
    margin: 0;
    color: var(--ida-color-main-first);
    margin-bottom: 6px;
    -webkit-text-stroke: thin;
}
html h1, html h2, html h3{
    font-size: clamp(32px, var(--titleSize), 218px);
    line-height: 1.1;
}
body, button, input, select, textarea, ::after, ::before, a{
    font-family: var(--fontText);
    font-weight: 500;
    line-height: 1.24;
    letter-spacing: 0.01em;
    color: var(--ida-color-text);
    font-size: var(--textSize);
}
body{
    font-synthesis: none;
    text-rendering: optimizeLegibility;
    -webkit-font-smoothing: antialiased;
    overflow-x: hidden;
    overflow-y: auto;
}
i::before{
    font-family: inherit;
    font-weight: inherit;
}
*, ::before, ::after {
    box-sizing: border-box;
}
a{text-decoration: none;}
a:hover{
    transition: color 300ms cubic-bezier(0.265, 0.010, 0.005, 1.650) ;
    color: var(--ida-color-main-first);
    color: var(--ida-color-links-over);
}

/*Cajas o contenedores basicos para cada seccion*/
main.hero{
    width: 100%;
    min-height: calc(100dvh - 46px);
    position: relative;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: flex-start;
}
.section{
    position: relative;
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
}
.anchoFull{
    width: 100vw;
    position: relative;
}
.boxWrap{
    width: var(--anchoContainer);
    position: relative;
}
.boxWrapLimit{
    width: var(--anchoContainer);
    max-width: var(--container-max-width);
    position: relative;
}
.boxWrapNoLimit{
    width: 100vw;
    max-width: 100vw;
    position: relative;
}
.anchoFullInner{
    width: 100vw;
    position: relative;
    margin-left: calc(var(--marginGlobal) * -1);
}
#bodyContainer {
    width: 100%;
    min-height: 100vh;
    position: relative;
    display: flex;
    flex-wrap: wrap;
    justify-content: flex-start;
    align-items: flex-start;
    overflow-x: hidden;
    overflow-y: auto;
}
.backFull{
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0px;
    left: 0px;
}
.sectionSpace{
    width: 100%;
    min-height: var(--spaceSection);
}
.genetalTitle{
    font-family: var(--fontTitles2)
}

p{
    margin: 0 0 .4em 0;
    margin-bottom: .4em;
}
p:last-of-type {
    margin-bottom: 0;
}

figure{
}
    figure picture{
        width: fit-content;
        height: fit-content;
        display: flex;
        justify-content: center;
        align-items: center;
    }
        /*
        figure img{
            width: 100%;
            height: 100%;
            object-fit: contain;
            object-position: center;
        }
        */


/*Estilos para slider con swiper*/
:root{
  --swiper-navigation-color: var(--ida-color-main-first);
  --swiper-theme-color: var(--ida-color-main-first);
  --swiper-pagination-color: var(--ida-color-main-first);
  --swiper-theme-color: var(--ida-color-main-first);
}

  `;
}
