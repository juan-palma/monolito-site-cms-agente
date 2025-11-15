# Product Menu Feature - CMS Manifest

## Descripción | Description

Sistema genérico y configurable para menús de productos. Aplicable a restaurantes, bares, cafeterías, panaderías, dulcerías, etc. Utiliza el patrón factory para crear collections adaptables según las necesidades del negocio.

Generic and configurable system for product menus. Applicable to restaurants, bars, cafes, bakeries, candy stores, etc. Uses the factory pattern to create adaptable collections based on business needs.

## Versión | Version

**2.0.0** - Sistema genérico con grupos de atributos y configuración hiper-flexible

## Archivos | Files

### Collections

- **`collections/attribute-groups.ts`** - Collection para definir grupos de atributos genéricos (temperatura, ingredientes, restricciones dietéticas, etc.)
- **`collections/product-collection.ts`** - Factory function que genera la collection de productos con configuración personalizable

### Global Sections

- **`global-sections/menu-section-fields.ts`** - Factory function para generar los fields de la sección de menú en PageHome

### Types

- **`types.ts`** - Exporta interfaces y tipos (ProductCollectionConfig, MenuSectionConfig)
- **`index.ts`** - Punto de entrada que exporta collections, factories y tipos

## Traducciones | Translations

### Archivos de traducción | Translation files

- **`../../translations/_library/product-menu/en.ts`** - Traducciones en inglés
- **`../../translations/_library/product-menu/es.ts`** - Traducciones en español

### Estructura de traducciones | Translation structure

```typescript
{
  collection: { singular, plural, description },
  attributeGroups: { singular, plural, description, fields, help },
  fields: { name, price, mainImage, attributeGroups, variants, ... },
  tabs: { basic, variants, attributes, display, story, media },
  groups: { basicInfo, media, pricing, organization, advanced },
  help: { shortDescriptionHelp, detailedDescriptionHelp, ... },
  validation: { nameRequired, priceInvalid, priceNegative, ... }
}
```

## Configuración | Configuration

### ProductCollectionConfig

Define las características activables del feature:

```typescript
{
  labels: {
    singular: string  // "Producto", "Platillo", "Bebida", "Artículo"
    plural: string    // "Productos", "Platillos", "Bebidas", "Artículos"
  },
  features: {
    showVariants: boolean            // Variantes (tamaños, paquetes)
    showDiscounts: boolean           // Sistema de descuentos
    enableAttributeGroups: boolean   // Grupos de atributos genéricos
    enableMiniatureDesc: boolean     // Descripción corta adicional
    enableDetailedView: boolean      // Vista detallada/landing page
    enableMedia: boolean             // Imágenes/videos
    enableRichDescription: boolean   // Descripción rica con formato
    enableStoryMode: boolean         // Historia del producto
  },
  display: {
    requireImage: boolean            // Imagen obligatoria
    showPriceByDefault: boolean      // Mostrar precio siempre
    enablePopupDetail: boolean       // Modal con info completa
  }
}
```

### MenuSectionConfig

Define las características de la sección en PageHome:

```typescript
{
  enableCategoryFilter: boolean    // Filtro por categorías
  enableIntroText: boolean         // Texto introductorio
  enableDecoratorImage: boolean    // Imagen decoradora
  enableClosingText: boolean       // Texto de cierre
}
```

## Uso | Usage

### En payload.config.ts

```typescript
import { AttributeGroups, createProductCollection } from './_library/product-menu'
import type { ProductCollectionConfig } from './_library/product-menu'

const productMenuConfig: ProductCollectionConfig = {
  labels: { singular: 'Platillo', plural: 'Platillos' },
  features: {
    showVariants: false,
    showDiscounts: false,
    enableAttributeGroups: true,
    enableMiniatureDesc: false,
    enableDetailedView: false,
    enableMedia: true,
    enableRichDescription: true,
    enableStoryMode: false
  },
  display: {
    requireImage: false,
    showPriceByDefault: true,
    enablePopupDetail: false
  }
}

const ProductMenu = createProductCollection(productMenuConfig)

export default buildConfig({
  collections: [
    AttributeGroups,
    ProductMenu,
    // ... otras collections
  ]
})
```

### En PageHome global

```typescript
import { createMenuSectionFields } from '../_library/product-menu'

{
  name: 'menu',
  type: 'group',
  fields: createMenuSectionFields({
    enableCategoryFilter: true,
    enableIntroText: true,
    enableDecoratorImage: true,
    enableClosingText: true
  })
}
```

## Sistema de Atributos Genérico | Generic Attributes System

El sistema de grupos de atributos permite crear características ilimitadas sin código:

### Ejemplos de grupos | Group examples

- **temperatura** → caliente, frío, tibio, helado
- **ingredientes** → pollo, res, cerdo, pescado, vegetariano
- **restricciones-dieteticas** → vegano, sin gluten, sin lactosa, kosher
- **tamaño-porcion** → individual, para compartir, familiar
- **nivel-picante** → suave, medio, picante, muy picante
- **origen** → local, importado, orgánico, artesanal

### Beneficios | Benefits

1. **Sin límites** - Crea tantos grupos como necesites
2. **Sin código** - Todo desde el admin panel
3. **Multiidioma** - displayValue con `localized: true`
4. **Visual** - Iconos y colores personalizables
5. **Filtrable** - enableFiltering para mostrar en frontend
6. **Ordenable** - sortOrder para control de presentación

## Dependencias | Dependencies

### Payload Collections requeridas

- `media` - Para imágenes principales
- `responsive` - Para imágenes responsive

### Paquetes npm

- `@payloadcms/translations` - Sistema i18n oficial de Payload

## Integración con Frontend

Ver `site/src/_library/product-menu/MANIFEST.md` para detalles del componente Astro y estilos CSS.

## Notas de Migración | Migration Notes

### Desde restaurant-menu v1.0.0

1. Cambiar import de `collections/Menu` a `_library/product-menu`
2. Usar factory `createProductCollection(config)` en vez de collection directa
3. Actualizar referencias de `'menu'` a `'product-menu'` en cmsCollections
4. Cambiar campos específicos (ej: `imagePrincipal`, `precio`) a genéricos (`mainImage`, `price`)
5. Migrar características hardcoded a attribute groups
6. Actualizar traducciones de `restaurant` a `product-menu`

## Filosofía de Diseño | Design Philosophy

### Hiper-Generic Pattern

Este feature sigue la filosofía de **componentes hiper-genéricos**:

- **NO específico** - No "RestaurantMenu", sino "ProductMenu"
- **Escalable** - Crece con el negocio sin cambios de código
- **Configurable** - Todo activable desde config
- **Grupo:Valor** - Sistema infinitamente extensible vs campos hardcoded

### Ejemplos de uso | Use cases

- **Restaurante** → Platillos con temperatura, ingredientes, nivel picante
- **Bar** → Bebidas con tipo, alcohol%, temperatura
- **Cafetería** → Productos con origen, tostado, tamaño
- **Panadería** → Artículos con tipo masa, relleno, tamaño
- **Dulcería** → Dulces con sabor, textura, origen

## Licencia | License

Propiedad de ID.A libre - Uso interno y proyectos cliente
