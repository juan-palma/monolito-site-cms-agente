# Product Menu Feature - Site Manifest

## Descripción | Description

Componente frontend genérico para mostrar menús de productos. Completamente responsive y configurable para cualquier tipo de negocio: restaurantes, bares, cafeterías, panaderías, dulcerías, etc.

Generic frontend component to display product menus. Fully responsive and configurable for any type of business: restaurants, bars, cafes, bakeries, candy stores, etc.

## Versión | Version

**2.0.0** - Componente genérico con soporte para grupos de atributos

## Archivos | Files

### Componentes | Components

- **`components/MenuSection.astro`** - Componente principal de sección de menú

### Estilos | Styles

- **`styles/MenuSection.css`** - Estilos del componente (separados del HTML según filosofía del proyecto)

## Estructura del Componente | Component Structure

### Props Interface

```typescript
interface Props {
  data: {
    h2?: string                    // Título de la sección
    text?: any                     // Texto introductorio (Lexical JSON)
    areas?: string                 // Categorías a mostrar (separadas por coma)
    images?: {
      decorador?: any              // Imagen decoradora al final
    }
    textIconoEnd?: any             // Texto de cierre (Lexical JSON)
  }
}
```

### Características | Features

- ✅ **Grid responsive** - 1/2/3 columnas según viewport
- ✅ **Lazy loading** - Imágenes cargadas bajo demanda
- ✅ **Animaciones** - Transiciones suaves en hover
- ✅ **Accesibilidad** - Respeta prefers-reduced-motion
- ✅ **i18n** - Soporte multi-idioma con Astro.currentLocale
- ✅ **Filtrado** - Por categorías vía parámetro `areas`
- ✅ **Opcional** - Texto intro, decorador, texto cierre condicionales

## Uso | Usage

### En index.astro (PageHome)

```astro
---
import MenuSection from './_library/product-menu/components/MenuSection.astro'

const pageHomeData = await getPayloadData('page-home', currentLocale)
---

<MenuSection data={pageHomeData.menu} />
<MenuSection data={pageHomeData.antojo} />
```

### Estructura de datos esperada | Expected data structure

```typescript
{
  h2: "Nuestro Menú",
  text: { root: { ... } },  // Lexical JSON
  areas: "desayunos,comidas,cenas",
  images: {
    decorador: {
      url: "/media/leaf.png",
      alt: "Hoja decorativa",
      width: 80,
      height: 80
    }
  },
  textIconoEnd: { root: { ... } }  // Lexical JSON
}
```

## Estilos CSS | CSS Styles

### Variables CSS utilizadas | CSS variables used

```css
--ida-color-main-first    /* Color principal para precios */
--ida-color-text-main     /* Color de texto principal */
```

### Clases principales | Main classes

- `.menuGlobalWrap` - Grid contenedor de productos
- `.menuItem` - Tarjeta individual de producto
- `.prodName` - Nombre del producto
- `.precio` - Precio del producto
- `.prodDesc` - Descripción corta
- `.info` - Texto introductorio/cierre
- `.end` - Contenedor de sección de cierre

### Responsive breakpoints

- **Desktop** (>768px) - 3 columnas
- **Tablet** (481-768px) - 2 columnas
- **Mobile** (≤480px) - 1 columna

## Integración con CMS | CMS Integration

### Collection slug

El componente consulta la collection `'product-menu'` vía `cmsCollections.get()`:

```typescript
const products = await cmsCollections.get('product-menu', data?.areas, region)
```

### Campos utilizados | Fields used

```typescript
{
  name: string              // Nombre del producto
  mainImage: Media          // Imagen principal (responsive)
  price: number             // Precio (opcional)
  shortDescription: string  // Descripción corta (opcional)
  isActive: boolean         // Estado activo
}
```

## Personalización | Customization

### Para diferentes tipos de negocio | For different business types

El componente es genérico, solo cambiar labels en la configuración CMS:

- **Restaurante** → "Platillos" / "Dishes"
- **Bar** → "Bebidas" / "Drinks"
- **Cafetería** → "Productos" / "Products"
- **Panadería** → "Artículos" / "Items"
- **Dulcería** → "Dulces" / "Candies"

### Modificar layout del grid

En `MenuSection.astro` línea 48:

```astro
<div class="menuGlobalWrap w-full pt-8 pb-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-10">
```

Cambiar a:
- `md:grid-cols-4` para 4 columnas desktop
- `lg:grid-cols-5` para 5 columnas en pantallas grandes
- `gap-6` para menor espaciado

### Personalizar aspect ratio de imágenes

En `MenuSection.css` línea 35:

```css
#product-menu picture {
  aspect-ratio: 12/9;  /* Cambiar a 1/1, 16/9, 4/3, etc. */
}
```

## Dependencias | Dependencies

### CORE Components requeridos

- `Section.astro` - Layout de sección
- `TagPicture.astro` - Componente de imagen responsive

### Utilidades | Utilities

- `renderLexicalToHTML()` - Parser de Lexical JSON a HTML
- `cmsCollections.get()` - Obtener datos de Payload

### Imports CSS

El componente importa sus estilos:

```astro
import "../styles/MenuSection.css"
```

## Accesibilidad | Accessibility

### Implementado | Implemented

- ✅ Imágenes con alt text
- ✅ Semántica HTML correcta (figure, p)
- ✅ Respeta `prefers-reduced-motion`
- ✅ Contraste de colores adecuado
- ✅ Textos legibles (font-size >= 0.95rem)

### Mejoras futuras | Future improvements

- [ ] Atributo `role` en elementos interactivos
- [ ] `aria-label` en precios para screen readers
- [ ] Teclado navegable para popups (si se implementan)

## Performance

### Optimizaciones | Optimizations

- ✅ Lazy loading de imágenes (TagPicture)
- ✅ CSS separado (no inline styles)
- ✅ Sin JavaScript adicional (estático)
- ✅ Aspect ratio nativo (sin layout shift)

### Métricas esperadas | Expected metrics

- **LCP** < 2.5s (con imágenes optimizadas)
- **FID** < 100ms (componente estático)
- **CLS** = 0 (aspect ratio definido)

## Testing

### Escenarios a probar | Test scenarios

1. ✅ Con productos (grid completo)
2. ✅ Sin productos (estado vacío)
3. ✅ Con/sin imagen decoradora
4. ✅ Con/sin texto introductorio
5. ✅ Con/sin texto de cierre
6. ✅ Filtrado por categorías (areas)
7. ✅ Multi-idioma (es-MX, en-US)
8. ✅ Productos sin precio
9. ✅ Productos sin imagen

## Migración | Migration

### Desde Menu.astro (v1.0.0)

**Cambios en imports:**

```diff
- import Menu from "../../components/site/Menu.astro"
+ import MenuSection from "../../_library/product-menu/components/MenuSection.astro"
```

**Cambios en cmsCollections:**

```diff
- const menu = await cmsCollections.get('menu', data?.areas, region)
+ const products = await cmsCollections.get('product-menu', data?.areas, region)
```

**Cambios en campos:**

```diff
- m.imagePrincipal  → product.mainImage
- m.precio          → product.price
```

**CSS id selector:**

```diff
- #menu  → #product-menu
```

## Notas Técnicas | Technical Notes

### Por qué CSS separado | Why separate CSS

Siguiendo la filosofía del proyecto documentada en CLAUDE.md:

- ✅ Más fácil de revisar cambios en Git
- ✅ No mezcla estructura con presentación
- ✅ Reutilizable entre componentes
- ✅ Cacheable por el navegador

### Por qué Tailwind + CSS | Why Tailwind + CSS

- **Tailwind** - Para utilidades (flex, grid, spacing, colors)
- **CSS file** - Para estilos complejos del componente

### Renderizado | Rendering

Componente renderizado en el servidor (SSR) por Astro. No requiere JavaScript client-side.

## Licencia | License

Propiedad de ID.A libre - Uso interno y proyectos cliente
