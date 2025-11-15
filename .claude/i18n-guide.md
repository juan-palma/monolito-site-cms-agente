# Sistema de Internacionalización (i18n) en Payload CMS

---

**Metadata:**
- **Source:** CLAUDE.md.backup
- **Category:** Internationalization
- **Last Updated:** 2025-11-15
- **Related:** Payload CMS, TypeScript, i18n

---

### Principio: Multi-Idioma Profesional, No Hardcoding

**PayloadCMS soporta más de 30 idiomas** de forma nativa mediante `@payloadcms/translations`. En lugar de hardcodear labels bilingües en cada campo, usamos el sistema i18n profesional de Payload.

### ❌ Enfoque Incorrecto (Hard

coded Bilingüe)

```typescript
// ❌ NO HACER: Labels bilingües hardcodeados
{
  name: 'name',
  label: 'Nombre | Name',  // Limitado a 2 idiomas, no escalable
  type: 'text'
}

{
  name: 'price',
  label: 'Precio | Price',
  type: 'number'
}
```

**Problemas:**
- Limitado a 2 idiomas máximo
- No aprovecha capacidades de Payload
- Difícil de mantener
- No sigue estándares profesionales
- Mezclado en el código

### ✅ Enfoque Correcto (i18n Profesional)

```typescript
// ✅ CORRECTO: Sistema i18n con traducciones centralizadas
{
  name: 'name',
  label: ({ t }) => t('features:productMenu.fields.name'),
  type: 'text'
}

{
  name: 'price',
  label: ({ t }) => t('features:productMenu.fields.price'),
  type: 'number'
}
```

**Ventajas:**
- Soporta infinitos idiomas
- Traducciones centralizadas por feature
- Type-safe con TypeScript
- Profesional y escalable
- Fácil mantenimiento

---

### Estructura de Traducciones

```
cms/src/
├── translations/
│   ├── index.ts                      # Exporta todas las traducciones
│   ├── en.ts                         # Inglés (base)
│   ├── es.ts                         # Español
│   ├── de.ts                         # Alemán (opcional)
│   ├── fr.ts                         # Francés (opcional)
│   ├── types.ts                      # Tipos compartidos
│   └── _library/
│       ├── product-menu/
│       │   ├── en.ts                 # Traducciones EN del feature
│       │   └── es.ts                 # Traducciones ES del feature
│       ├── media-gallery/
│       │   ├── en.ts
│       │   └── es.ts
│       └── [otro-feature]/
│           ├── en.ts
│           └── es.ts
```

---

### Configuración en payload.config.ts

```typescript
import { buildConfig } from 'payload'
import { en } from '@payloadcms/translations/languages/en'
import { es } from '@payloadcms/translations/languages/es'
import { de } from '@payloadcms/translations/languages/de'

// Traducciones custom | Custom translations
import { customTranslationsEN } from './translations/en'
import { customTranslationsES } from './translations/es'

export default buildConfig({
  // ... resto de configuración

  // i18n para el Admin Panel | i18n for Admin Panel
  i18n: {
    fallbackLanguage: 'en',  // Idioma por defecto | Default language

    // Idiomas soportados | Supported languages
    supportedLanguages: {
      en,   // Inglés (built-in de Payload)
      es,   // Español (built-in de Payload)
      de,   // Alemán (opcional)
    },

    // Traducciones personalizadas | Custom translations
    translations: {
      en: customTranslationsEN,
      es: customTranslationsES,
    },
  },

  // NOTA: localization es diferente (para contenido multi-idioma)
  // NOTE: localization is different (for multi-language content)
  localization: {
    locales: ['en', 'es-MX', 'en-US'],
    defaultLocale: 'es-MX',
    fallback: true,
  },
})
```

---

### Archivo de Traducciones Base

**`cms/src/translations/en.ts`:**

```typescript
import type { NestedKeysStripped } from '@payloadcms/translations'
import { enTranslations } from '@payloadcms/translations/languages/en'

// Importar traducciones de features | Import feature translations
import { productMenuTranslationsEN } from './_library/product-menu/en'

export const customTranslationsEN = {
  // Sobrescribir traducciones default de Payload | Override Payload defaults
  general: {
    ...enTranslations.general,
    dashboard: 'Control Panel',  // Override "Dashboard"
  },

  // Traducciones globales custom | Global custom translations
  custom: {
    system: {
      welcome: 'Welcome to your Admin Panel',
      documentation: 'Documentation',
      userGuide: 'User Guide',
      products: 'Products',
    },
  },

  // Traducciones por feature | Feature translations
  features: {
    productMenu: productMenuTranslationsEN,
    // mediaGallery: mediaGalleryTranslationsEN,
    // heroSection: heroSectionTranslationsEN,
  },
}

// Tipos para TypeScript | Types for TypeScript
export type CustomTranslationsObject = typeof customTranslationsEN
export type CustomTranslationsKeys = NestedKeysStripped<CustomTranslationsObject>
```

**`cms/src/translations/es.ts`:**

```typescript
import { esTranslations } from '@payloadcms/translations/languages/es'
import { productMenuTranslationsES } from './_library/product-menu/es'

export const customTranslationsES = {
  general: {
    ...esTranslations.general,
    dashboard: 'Panel de Control',
  },

  custom: {
    system: {
      welcome: 'Bienvenido a tu Panel de Administración',
      documentation: 'Documentación',
      userGuide: 'Guía de Usuario',
      products: 'Productos',
    },
  },

  features: {
    productMenu: productMenuTranslationsES,
  },
}
```

---

### Traducciones por Feature

**`cms/src/translations/_library/product-menu/en.ts`:**

```typescript
export const productMenuTranslationsEN = {
  // Collection labels
  collection: {
    singular: 'Product',
    plural: 'Products',
    description: 'Manage your products, menus, and offerings',
  },

  // Field labels
  fields: {
    name: 'Product Name',
    shortDescription: 'Short Description',
    detailedDescription: 'Detailed Description',
    price: 'Price',
    mainImage: 'Main Image',
    isActive: 'Active Product',

    // Attribute Groups
    attributeGroups: 'Attribute Groups',
    attributeGroupsDescription: 'Organize product characteristics using custom groups',
    group: 'Group',
    selectedValues: 'Selected Values',
    value: 'Value',

    // Variants
    variants: 'Variants',
    variantsDescription: 'Product variations such as sizes, packages, or versions',
    variantName: 'Variant Name',
    variantPrice: 'Variant Price',
  },

  // Tab labels
  tabs: {
    variants: 'Variants',
    attributes: 'Attributes',
  },

  // Group labels
  groups: {
    basicInfo: 'Basic Information',
    media: 'Media',
    pricing: 'Pricing',
  },

  // Help text
  help: {
    shortDescriptionHelp: 'Brief summary (1-2 lines) for product cards',
    attributeGroupsHelp: 'First create Attribute Groups, then assign them here',
  },

  // Validation messages
  validation: {
    nameRequired: 'Product name is required',
    priceInvalid: 'Please enter a valid price',
    imageRequired: 'Product image is required',
  },
}
```

**`cms/src/translations/_library/product-menu/es.ts`:**

```typescript
export const productMenuTranslationsES = {
  collection: {
    singular: 'Producto',
    plural: 'Productos',
    description: 'Gestiona tus productos, menús y ofertas',
  },

  fields: {
    name: 'Nombre del Producto',
    shortDescription: 'Descripción Corta',
    detailedDescription: 'Descripción Detallada',
    price: 'Precio',
    mainImage: 'Imagen Principal',
    isActive: 'Producto Activo',

    attributeGroups: 'Grupos de Atributos',
    attributeGroupsDescription: 'Organiza las características del producto usando grupos personalizados',
    group: 'Grupo',
    selectedValues: 'Valores Seleccionados',
    value: 'Valor',

    variants: 'Variantes',
    variantsDescription: 'Variaciones del producto como tamaños, paquetes o versiones',
    variantName: 'Nombre de la Variante',
    variantPrice: 'Precio de la Variante',
  },

  tabs: {
    variants: 'Variantes',
    attributes: 'Atributos',
  },

  groups: {
    basicInfo: 'Información Básica',
    media: 'Multimedia',
    pricing: 'Precios',
  },

  help: {
    shortDescriptionHelp: 'Resumen breve (1-2 líneas) para tarjetas de producto',
    attributeGroupsHelp: 'Primero crea Grupos de Atributos, luego asígnalos aquí',
  },

  validation: {
    nameRequired: 'El nombre del producto es obligatorio',
    priceInvalid: 'Por favor ingresa un precio válido',
    imageRequired: 'La imagen del producto es obligatoria',
  },
}
```

---

### Uso en Collections

```typescript
import type { CollectionConfig } from 'payload'

export const Products: CollectionConfig = {
  slug: 'products',

  // Labels con función que recibe i18n | Labels using function that receives i18n
  labels: {
    singular: ({ t }) => t('features:productMenu.collection.singular'),
    plural: ({ t }) => t('features:productMenu.collection.plural'),
  },

  admin: {
    useAsTitle: 'name',

    // Descripción traducida | Translated description
    description: ({ t }) => t('features:productMenu.collection.description'),

    // Group traducido | Translated group
    group: ({ t }) => t('custom:system.products'),
  },

  fields: [
    {
      name: 'name',
      type: 'text',
      required: true,

      // Label traducido | Translated label
      label: ({ t }) => t('features:productMenu.fields.name'),

      // Validación con mensaje traducido | Validation with translated message
      validate: (value, { req, t }) => {
        if (!value) {
          return t('features:productMenu.validation.nameRequired')
        }
        return true
      },
    },

    {
      name: 'price',
      type: 'number',
      label: ({ t }) => t('features:productMenu.fields.price'),

      // Admin con help text traducido | Admin with translated help text
      admin: {
        description: ({ t }) => t('features:productMenu.help.priceHelp'),
      },

      validate: (value, { req, t }) => {
        if (value < 0) {
          return t('features:productMenu.validation.priceInvalid')
        }
        return true
      },
    },

    // Grupos y tabs traducidos | Translated groups and tabs
    {
      type: 'group',
      name: 'details',
      label: ({ t }) => t('features:productMenu.groups.basicInfo'),
      fields: [
        // ... campos del grupo
      ],
    },

    {
      type: 'tabs',
      tabs: [
        {
          label: ({ t }) => t('features:productMenu.tabs.variants'),
          name: 'variants',
          description: ({ t }) => t('features:productMenu.fields.variantsDescription'),
          fields: [
            // ... campos del tab
          ],
        },
      ],
    },
  ],
}
```

---

### Uso en Componentes Custom (Client)

```tsx
'use client'

import React from 'react'
import { useTranslation } from '@payloadcms/ui'
import type { CustomTranslationsObject, CustomTranslationsKeys } from '../translations/en'

export const MyComponent: React.FC = () => {
  // Hook con tipos custom | Hook with custom types
  const { t, i18n } = useTranslation<CustomTranslationsObject, CustomTranslationsKeys>()

  return (
    <div>
      <h1>{t('custom:system.documentation')}</h1>
      <p>{t('custom:system.welcome')}</p>

      {/* Idioma actual | Current language */}
      <p>Language: {i18n.language}</p>

      {/* Traducción de feature | Feature translation */}
      <h2>{t('features:productMenu.collection.plural')}</h2>
    </div>
  )
}
```

---

### Uso en Componentes Server

```tsx
import React from 'react'
import { getTranslation } from '@payloadcms/translations'

export default async function MyServerComponent({ i18n }) {
  const title = getTranslation(
    { en: 'Products', es: 'Productos' },
    i18n
  )

  return <h1>{title}</h1>
}
```

---

### Validaciones con Mensajes Traducidos

```typescript
{
  name: 'email',
  type: 'email',
  label: ({ t }) => t('fields:email'),
  validate: (value, { req, t }) => {
    if (!value) {
      // Usar traducción built-in de Payload | Use Payload built-in translation
      return t('validation:required')
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      // Usar traducción custom | Use custom translation
      return t('validation:invalidEmail')
    }

    return true
  },
}
```

---

### Diferencia: i18n vs Localization

**IMPORTANTE**: Son dos conceptos diferentes en Payload:

#### i18n (Interfaz del Admin Panel)
```typescript
i18n: {
  supportedLanguages: { en, es, de },  // Idiomas del panel admin
  translations: { ... }                 // Traducciones de labels, botones, mensajes
}
```

**Propósito:** Traduce la **interfaz** del panel admin (labels, botones, mensajes de error).

#### Localization (Contenido Multi-Idioma)
```typescript
localization: {
  locales: ['en', 'es-MX', 'en-US'],   // Idiomas del contenido
  defaultLocale: 'es-MX',
}

// En fields:
{
  name: 'title',
  type: 'text',
  localized: true,  // Este campo se guarda en múltiples idiomas
}
```

**Propósito:** Permite guardar **contenido** en múltiples idiomas (el texto que el usuario final ve).

---

### Idiomas Disponibles en Payload

Payload soporta más de 30 idiomas built-in:

```typescript
import { en } from '@payloadcms/translations/languages/en'   // Inglés
import { es } from '@payloadcms/translations/languages/es'   // Español
import { de } from '@payloadcms/translations/languages/de'   // Alemán
import { fr } from '@payloadcms/translations/languages/fr'   // Francés
import { pt } from '@payloadcms/translations/languages/pt'   // Portugués
import { it } from '@payloadcms/translations/languages/it'   // Italiano
import { ja } from '@payloadcms/translations/languages/ja'   // Japonés
import { zh } from '@payloadcms/translations/languages/zh'   // Chino
import { ar } from '@payloadcms/translations/languages/ar'   // Árabe
import { ru } from '@payloadcms/translations/languages/ru'   // Ruso
// ... y muchos más
```

[Lista completa](https://github.com/payloadcms/payload/tree/main/packages/translations/src/languages)

---

### Convenciones de Nomenclatura para Traducciones

#### Estructura de Keys

```typescript
// Patrón: categoria:subcategoria.propiedad
t('features:productMenu.fields.name')
t('custom:system.welcome')
t('validation:required')
```

#### Organización Jerárquica

```typescript
{
  features: {                          // Categoría: features
    productMenu: {                     // Subcategoría: productMenu
      collection: { ... },             // Grupo: collection
      fields: { ... },                 // Grupo: fields
      validation: { ... },             // Grupo: validation
    },
    mediaGallery: { ... },
  },
  custom: {                            // Categoría: custom
    system: { ... },
    navigation: { ... },
  },
}
```

---

### TypeScript: Type Safety Completo

```typescript
// types.ts
export type CustomTranslationsObject = typeof customTranslationsEN
export type CustomTranslationsKeys = NestedKeysStripped<CustomTranslationsObject>

// En componentes:
const { t } = useTranslation<CustomTranslationsObject, CustomTranslationsKeys>()

// Autocompletado completo:
t('features:productMenu.fields.')  // ← Muestra: name, price, mainImage, etc.
```

---

### Beneficios del Sistema i18n Profesional

✅ **Escalable**: Soporte para infinitos idiomas
✅ **Type-Safe**: Autocompletado y validación en TypeScript
✅ **Centralizado**: Traducciones organizadas por feature
✅ **Profesional**: Estándar de la industria
✅ **Mantenible**: Fácil actualizar traducciones
✅ **Reutilizable**: Traducciones compartidas entre features
✅ **Extensible**: Agregar idiomas sin modificar código
✅ **Built-in**: Aprovecha las 30+ traducciones de Payload

---

### Reglas para i18n

1. ✅ **NUNCA hardcodear labels bilingües** (`"Nombre | Name"`)
2. ✅ **SIEMPRE usar funciones de traducción** (`({ t }) => t('key')`)
3. ✅ **Organizar por feature** (`_library/product-menu/en.ts`)
4. ✅ **Usar TypeScript types** para autocompletado
5. ✅ **Validaciones traducidas** con `t()` en validate
6. ✅ **Separar i18n de localization** (interfaz vs contenido)

---

## Reference

This guide was extracted from the main CLAUDE.md documentation. For the complete project documentation, refer to:
- **Full Documentation:** `/Users/juan/Sites/_Plantillas/monorepo/sitio-cms-auto/CLAUDE.md.backup`
- **Project Root:** `/Users/juan/Sites/_Plantillas/monorepo/sitio-cms-auto/`
