// Factory function para crear la collection de productos | Factory function to create products collection
// Sistema genérico configurable para menús de restaurantes, bares, cafeterías, pastelerías, etc.
// Generic configurable system for restaurant, bar, cafe, bakery menus, etc.

import type { CollectionConfig } from 'payload'

// Interfaz de configuración | Configuration interface
export interface ProductCollectionConfig {
  // Personalización de labels | Label customization
  labels: {
    singular: string  // "Producto", "Platillo", "Bebida", "Artículo"
    plural: string    // "Productos", "Platillos", "Bebidas", "Artículos"
  }

  // Funcionalidades activables | Activatable features
  features: {
    showVariants: boolean            // Sistema de variantes (tamaños, paquetes) | Variants system (sizes, packages)
    showDiscounts: boolean           // Sistema de descuentos | Discount system
    enableAttributeGroups: boolean   // Sistema de grupos/valores genéricos | Generic groups/values system
    enableMiniatureDesc: boolean     // Descripción corta adicional | Additional short description
    enableDetailedView: boolean      // Vista detallada/landing page | Detailed view/landing page
    enableMedia: boolean             // Imágenes/videos | Images/videos
    enableRichDescription: boolean   // Descripción rica con formato | Rich formatted description
    enableStoryMode: boolean         // Historia/trayectoria del producto | Product story/background
  }

  // Configuración de visualización | Display configuration
  display: {
    requireImage: boolean            // Imagen obligatoria | Image required
    showPriceByDefault: boolean      // Mostrar precio siempre | Always show price
    enablePopupDetail: boolean       // Modal con info completa | Modal with full info
  }
}

// Factory function que genera la collection | Factory function that generates the collection
export function createProductCollection(config: ProductCollectionConfig): CollectionConfig {
  return {
    slug: 'product-menu',

    // Labels configurables con i18n | Configurable labels with i18n
    labels: {
      singular: config.labels.singular,
      plural: config.labels.plural,
    },

    admin: {
      useAsTitle: 'name',
      defaultColumns: ['mainImage', 'name', 'price', 'isActive'],

      // Descripción traducida | Translated description
      description: 'Administra tus productos, menús y ofertas',

      // Group traducido | Translated group
      group: 'Productos',
    },

    // Control de acceso | Access control
    access: {
      read: () => true,
      create: ({ req: { user } }) =>
        ['superadmin', 'developer', 'admin', 'editor'].includes(user?.role ?? ''),
      update: ({ req: { user } }) =>
        ['superadmin', 'developer', 'admin', 'editor'].includes(user?.role ?? ''),
      delete: ({ req: { user } }) =>
        ['superadmin', 'developer', 'admin'].includes(user?.role ?? ''),
    },

    fields: [
      // ===== CAMPOS BASE (SIEMPRE PRESENTES) | BASE FIELDS (ALWAYS PRESENT) =====

      {
        name: 'name',
        type: 'text',
        required: true,
        localized: true, // Contenido multi-idioma | Multi-language content

        label: 'Nombre del Producto',

        validate: (value: string | null | undefined) => {
          if (!value) {
            return 'El nombre del producto es obligatorio'
          }
          return true
        },
      },

      {
        name: 'shortDescription',
        type: 'textarea',
        localized: true,

        label: 'Descripción Corta',

        admin: {
          description: 'Resumen breve (1-2 líneas) para tarjetas de producto',
        },
      },

      // ===== MULTIMEDIA Y PRECIO | MEDIA AND PRICING =====

      ...(config.features.enableMedia
        ? [
            {
              type: 'row' as const,
              fields: [
                {
                  name: 'mainImage',
                  type: 'upload' as const,
                  relationTo: 'responsive' as const,
                  required: config.display.requireImage,

                  label: 'Imagen Principal',

                  admin: {
                    width: '50%',
                    description: 'Imagen principal del producto mostrada en listas y detalles',
                  },

                  validate: (value: any) => {
                    if (config.display.requireImage && !value) {
                      return 'La imagen del producto es obligatoria'
                    }
                    return true
                  },
                },

                {
                  name: 'price',
                  type: 'number' as const,
                  required: config.display.showPriceByDefault,

                  label: 'Precio',

                  admin: {
                    width: '50%',
                    description: 'Precio base del producto',
                  },

                  validate: (value: number | null | undefined) => {
                    if (config.display.showPriceByDefault && value === undefined) {
                      return 'Por favor ingresa un precio válido'
                    }

                    if (value !== undefined && value !== null && value < 0) {
                      return 'El precio no puede ser negativo'
                    }

                    return true
                  },
                },
              ],
            },
          ]
        : [
            {
              name: 'price',
              type: 'number' as const,
              required: config.display.showPriceByDefault,

              label: 'Precio',

              validate: (value: number | null | undefined) => {
                if (config.display.showPriceByDefault && value === undefined) {
                  return 'Por favor ingresa un precio válido'
                }

                if (value !== undefined && value !== null && value < 0) {
                  return 'El precio no puede ser negativo'
                }

                return true
              },
            },
          ]),

      // ===== DESCRIPCIÓN DETALLADA (OPCIONAL) | DETAILED DESCRIPTION (OPTIONAL) =====

      ...(config.features.enableRichDescription
        ? [
            {
              name: 'detailedDescription',
              type: 'richText' as const,
              localized: true,

              label: 'Descripción Detallada',

              admin: {
                description: 'Descripción completa con formato',
              },
            },
          ]
        : []),

      // ===== SISTEMA DE ATRIBUTOS GENÉRICO | GENERIC ATTRIBUTES SYSTEM =====

      ...(config.features.enableAttributeGroups
        ? [
            {
              name: 'attributeGroups',
              type: 'array' as const,

              label: 'Grupos de Atributos',

              admin: {
                description: 'Organiza las características del producto usando grupos personalizados',
              },

              fields: [
                {
                  name: 'group',
                  type: 'relationship' as const,
                  relationTo: 'attribute-groups' as const,
                  required: true,

                  label: 'Grupo',

                  validate: (value: any) => {
                    if (!value) {
                      return 'Por favor selecciona un grupo de atributos'
                    }
                    return true
                  },
                },

                {
                  name: 'selectedValues',
                  type: 'array' as const,
                  required: true,
                  minRows: 1,

                  label: 'Valores Seleccionados',

                  fields: [
                    {
                      name: 'value',
                      type: 'text' as const,
                      required: true,

                      label: 'Valor',

                      validate: (value: string | null | undefined) => {
                        if (!value) {
                          return 'Por favor ingresa un valor'
                        }
                        return true
                      },
                    },
                  ],
                },
              ],
            },
          ]
        : []),

      // ===== VARIANTES (CONDICIONAL) | VARIANTS (CONDITIONAL) =====

      ...(config.features.showVariants
        ? [
            {
              type: 'tabs' as const,
              tabs: [
                {
                  label: 'Variantes',
                  name: 'variants',
                  description: 'Variaciones del producto como tamaños, paquetes o versiones',

                  fields: [
                    {
                      name: 'variant',
                      type: 'array' as const,

                      label: 'Variantes',

                      admin: {
                        description: 'Agrega diferentes versiones como tamaños o paquetes',
                      },

                      fields: [
                        {
                          name: 'name',
                          type: 'text' as const,
                          localized: true,
                          required: true,

                          label: 'Nombre de Variante',
                        },

                        {
                          name: 'price',
                          type: 'number' as const,
                          required: true,

                          label: 'Precio de Variante',

                          validate: (value: number | null | undefined) => {
                            if (value !== null && value !== undefined && value < 0) {
                              return 'El precio no puede ser negativo'
                            }
                            return true
                          },
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ]
        : []),

      // ===== HISTORIA DEL PRODUCTO (CONDICIONAL) | PRODUCT STORY (CONDITIONAL) =====

      ...(config.features.enableStoryMode
        ? [
            {
              type: 'collapsible' as const,
              label: 'Historia del Producto',

              fields: [
                {
                  name: 'story',
                  type: 'richText' as const,
                  localized: true,

                  label: 'Historia del Producto',

                  admin: {
                    description: 'Comparte la historia, origen o detalles especiales sobre este producto',
                  },
                },
              ],
            },
          ]
        : []),

      // ===== CONFIGURACIÓN DE VISUALIZACIÓN | DISPLAY SETTINGS =====

      {
        type: 'group',
        name: 'displaySettings',
        label: 'Configuración de Visualización',

        fields: [
          ...(config.display.enablePopupDetail
            ? [
                {
                  name: 'enablePopup',
                  type: 'checkbox' as const,
                  defaultValue: false,

                  label: 'Habilitar Popup de Detalle',
                },
              ]
            : []),

          ...(config.features.enableDetailedView
            ? [
                {
                  name: 'hasDetailPage',
                  type: 'checkbox' as const,
                  defaultValue: false,

                  label: 'Tiene Página de Detalle',
                },
              ]
            : []),
        ],
      },

      // ===== ESTADO ACTIVO | ACTIVE STATE =====

      {
        name: 'isActive',
        type: 'checkbox',
        defaultValue: true,

        label: 'Producto Activo',

        admin: {
          position: 'sidebar',
        },
      },
    ],

    // Timestamps automáticos | Automatic timestamps
    timestamps: true,
  }
}
