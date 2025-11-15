// Archivo de traducciones en inglés | English translations file
// Este archivo contiene todas las traducciones custom para el panel admin en inglés
// This file contains all custom translations for the admin panel in English

import type { NestedKeysStripped } from '@payloadcms/translations'
import { enTranslations } from '@payloadcms/translations/languages/en'

// Importar traducciones de features | Import feature translations
import { productMenuTranslationsEN } from './_library/product-menu/en'

// Usar spread para incluir todas las traducciones base | Use spread to include all base translations
// Y luego agregar/sobrescribir las personalizadas | Then add/override custom ones
const custom = {
  system: {
    welcome: 'Welcome to your Admin Panel',
    documentation: 'Documentation',
    userGuide: 'User Guide',
    products: 'Products',
    content: 'Content',
    settings: 'Settings',
    configuration: 'Configuration',
  },
  navigation: {
    mainMenu: 'Main Menu',
    collections: 'Collections',
    globals: 'Globals',
  },
}

const features = {
  productMenu: productMenuTranslationsEN,
  // Aquí se agregarán más features | More features will be added here
  // mediaGallery: mediaGalleryTranslationsEN,
  // heroSection: heroSectionTranslationsEN,
  // dynamicForm: dynamicFormTranslationsEN,
}

export const customTranslationsEN = {
  ...enTranslations,
  general: {
    ...enTranslations.general,
    dashboard: 'Control Panel',
  },
  custom,
  features,
}

// Tipos para TypeScript | Types for TypeScript
export type CustomTranslationsObject = typeof customTranslationsEN
export type CustomTranslationsKeys = NestedKeysStripped<CustomTranslationsObject>
