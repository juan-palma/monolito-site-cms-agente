// Traducciones en español para el feature Product Menu | Spanish translations for Product Menu feature
// Este archivo contiene todas las traducciones del componente genérico de menú de productos
// This file contains all translations for the generic product menu component

export const productMenuTranslationsES = {
  // Collection labels
  collection: {
    singular: 'Producto',
    plural: 'Productos',
    description: 'Gestiona tus productos, menús y ofertas',
  },

  // Attribute Groups Collection
  attributeGroups: {
    singular: 'Grupo de Atributos',
    plural: 'Grupos de Atributos',
    description: 'Define grupos de atributos para clasificar y filtrar productos',

    fields: {
      groupName: 'Nombre del Grupo',
      displayName: 'Nombre de Visualización',
      values: 'Valores Posibles',
      value: 'Valor',
      displayValue: 'Valor de Visualización',
      icon: 'Ícono',
      color: 'Color',
      enableFiltering: 'Habilitar Filtros',
      sortOrder: 'Orden de Clasificación',
      isActive: 'Activo',
    },

    help: {
      groupNameHelp: 'Identificador único para este grupo (ej., "temperatura", "ingredientes", "restricciones-dieteticas")',
      displayNameHelp: 'Nombre amigable mostrado en filtros y etiquetas',
      valuesHelp: 'Lista de todos los valores posibles para este grupo',
      valueHelp: 'Valor individual (ej., "caliente", "frío", "picante", "vegano")',
      displayValueHelp: 'Nombre amigable del valor para mostrar',
      iconHelp: 'Ícono o emoji opcional para este valor (ej., "🌶️" para picante)',
      colorHelp: 'Código de color opcional para etiquetas (ej., "#FF5733")',
      enableFilteringHelp: 'Mostrar este grupo como opción de filtro en el frontend',
      sortOrderHelp: 'Orden en que aparece este grupo en los filtros (números menores aparecen primero)',
      isActiveHelp: 'Los grupos inactivos no estarán disponibles para selección',
    },
  },

  // Field labels
  fields: {
    name: 'Nombre del Producto',
    shortDescription: 'Descripción Corta',
    detailedDescription: 'Descripción Detallada',
    price: 'Precio',
    mainImage: 'Imagen Principal',
    isActive: 'Producto Activo',

    // Attribute Groups System
    attributeGroups: 'Grupos de Atributos',
    attributeGroupsDescription: 'Organiza las características del producto usando grupos personalizados',
    group: 'Grupo',
    selectedValues: 'Valores Seleccionados',
    value: 'Valor',

    // Variants
    variants: 'Variantes',
    variantsDescription: 'Variaciones del producto como tamaños, paquetes o versiones',
    variantName: 'Nombre de la Variante',
    variantPrice: 'Precio de la Variante',

    // Display Settings
    displaySettings: 'Configuración de Visualización',
    enablePopup: 'Habilitar Popup de Detalle',
    hasDetailPage: 'Tiene Página de Detalle',

    // Story Mode
    story: 'Historia del Producto',
    storyDescription: 'Cuenta la historia detrás de este producto',
  },

  // Tab labels
  tabs: {
    basic: 'Básico',
    variants: 'Variantes',
    attributes: 'Atributos',
    display: 'Visualización',
    story: 'Historia',
    media: 'Multimedia',
  },

  // Group labels
  groups: {
    basicInfo: 'Información Básica',
    media: 'Multimedia',
    pricing: 'Precios',
    organization: 'Organización',
    advanced: 'Avanzado',
  },

  // Help text and descriptions
  help: {
    shortDescriptionHelp: 'Resumen breve (1-2 líneas) para tarjetas de producto',
    detailedDescriptionHelp: 'Descripción completa con formato',
    attributeGroupsHelp: 'Primero crea Grupos de Atributos, luego asígnalos aquí',
    variantsHelp: 'Agrega diferentes versiones como tamaños o paquetes',
    storyHelp: 'Comparte la historia, origen o detalles especiales sobre este producto',
    priceHelp: 'Precio base del producto',
    mainImageHelp: 'Imagen principal del producto mostrada en listas y detalles',
  },

  // Validation messages
  validation: {
    nameRequired: 'El nombre del producto es obligatorio',
    priceInvalid: 'Por favor ingresa un precio válido',
    priceNegative: 'El precio no puede ser negativo',
    imageRequired: 'La imagen del producto es obligatoria',
    groupRequired: 'Por favor selecciona un grupo de atributos',
    valueRequired: 'Por favor ingresa un valor',
  },
}
