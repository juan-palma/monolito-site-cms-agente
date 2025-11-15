// Archivo de traducciones en español | Spanish translations file
// Este archivo contiene todas las traducciones custom para el panel admin en español
// This file contains all custom translations for the admin panel in Spanish

import { esTranslations } from '@payloadcms/translations/languages/es'

// Importar traducciones de features | Import feature translations
import { productMenuTranslationsES } from './_library/product-menu/es'

// Usar spread para incluir todas las traducciones base | Use spread to include all base translations
// Y luego agregar/sobrescribir las personalizadas | Then add/override custom ones
const custom = {
  system: {
    welcome: 'Bienvenido a tu Panel de Administración',
    documentation: 'Documentación',
    userGuide: 'Guía de Usuario',
    products: 'Productos',
    content: 'Contenido',
    settings: 'Configuración',
    configuration: 'Configuración',
  },
  navigation: {
    mainMenu: 'Menú Principal',
    collections: 'Colecciones',
    globals: 'Globales',
  },
}

const features = {
  productMenu: productMenuTranslationsES,
  // Aquí se agregarán más features | More features will be added here
  // mediaGallery: mediaGalleryTranslationsES,
  // heroSection: heroSectionTranslationsES,
  // dynamicForm: dynamicFormTranslationsES,
}

export const customTranslationsES = {
  ...esTranslations,
  general: {
    ...esTranslations.general,
    dashboard: 'Panel de Control',
  },
  custom,
  features,
}
