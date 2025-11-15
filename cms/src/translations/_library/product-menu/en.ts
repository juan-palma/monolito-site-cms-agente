// Traducciones en inglés para el feature Product Menu | English translations for Product Menu feature
// Este archivo contiene todas las traducciones del componente genérico de menú de productos
// This file contains all translations for the generic product menu component

export const productMenuTranslationsEN = {
  // Collection labels
  collection: {
    singular: 'Product',
    plural: 'Products',
    description: 'Manage your products, menus, and offerings',
  },

  // Attribute Groups Collection
  attributeGroups: {
    singular: 'Attribute Group',
    plural: 'Attribute Groups',
    description: 'Define attribute groups to classify and filter products',

    fields: {
      groupName: 'Group Name',
      displayName: 'Display Name',
      values: 'Possible Values',
      value: 'Value',
      displayValue: 'Display Value',
      icon: 'Icon',
      color: 'Color',
      enableFiltering: 'Enable Filtering',
      sortOrder: 'Sort Order',
      isActive: 'Active',
    },

    help: {
      groupNameHelp: 'Unique identifier for this group (e.g., "temperature", "ingredients", "dietary-restrictions")',
      displayNameHelp: 'User-friendly name displayed in filters and labels',
      valuesHelp: 'List of all possible values for this group',
      valueHelp: 'Individual value (e.g., "hot", "cold", "spicy", "vegan")',
      displayValueHelp: 'User-friendly value name for display',
      iconHelp: 'Optional icon or emoji for this value (e.g., "🌶️" for spicy)',
      colorHelp: 'Optional color code for tags/badges (e.g., "#FF5733")',
      enableFilteringHelp: 'Show this group as a filter option in the frontend',
      sortOrderHelp: 'Order in which this group appears in filters (lower numbers appear first)',
      isActiveHelp: 'Inactive groups won\'t be available for selection',
    },
  },

  // Field labels
  fields: {
    name: 'Product Name',
    shortDescription: 'Short Description',
    detailedDescription: 'Detailed Description',
    price: 'Price',
    mainImage: 'Main Image',
    isActive: 'Active Product',

    // Attribute Groups System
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

    // Display Settings
    displaySettings: 'Display Settings',
    enablePopup: 'Enable Detail Popup',
    hasDetailPage: 'Has Detail Page',

    // Story Mode
    story: 'Product Story',
    storyDescription: 'Tell the story behind this product',
  },

  // Tab labels
  tabs: {
    basic: 'Basic',
    variants: 'Variants',
    attributes: 'Attributes',
    display: 'Display',
    story: 'Story',
    media: 'Media',
  },

  // Group labels
  groups: {
    basicInfo: 'Basic Information',
    media: 'Media',
    pricing: 'Pricing',
    organization: 'Organization',
    advanced: 'Advanced',
  },

  // Help text and descriptions
  help: {
    shortDescriptionHelp: 'Brief summary (1-2 lines) for product cards',
    detailedDescriptionHelp: 'Complete description with formatting',
    attributeGroupsHelp: 'First create Attribute Groups, then assign them here',
    variantsHelp: 'Add different versions like sizes or packages',
    storyHelp: 'Share the history, origin, or special details about this product',
    priceHelp: 'Base price of the product',
    mainImageHelp: 'Main product image displayed in lists and details',
  },

  // Validation messages
  validation: {
    nameRequired: 'Product name is required',
    priceInvalid: 'Please enter a valid price',
    priceNegative: 'Price cannot be negative',
    imageRequired: 'Product image is required',
    groupRequired: 'Please select an attribute group',
    valueRequired: 'Please enter a value',
  },
}
