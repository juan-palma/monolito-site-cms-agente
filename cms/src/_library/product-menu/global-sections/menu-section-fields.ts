// Factory function para crear los fields de la sección de menú en PageHome
// Factory function to create menu section fields in PageHome
// Reutilizable en cualquier Global que necesite una sección de menú | Reusable in any Global that needs a menu section

import type { Field} from 'payload'

// Interfaz de configuración | Configuration interface
export interface MenuSectionConfig {
  enableCategoryFilter: boolean    // Filtro por categorías | Category filter
  enableIntroText: boolean          // Texto introductorio | Intro text
  enableDecoratorImage: boolean     // Imagen decoradora | Decorator image
  enableClosingText: boolean        // Texto de cierre | Closing text
}

// Factory function que genera los fields | Factory function that generates fields
export function createMenuSectionFields(config: MenuSectionConfig): Field[] {
  const fields: Field[] = [
    // Título de la sección | Section title
    {
      name: 'h2',
      type: 'text',
      localized: true,
      label: 'Título de Sección',
      admin: {
        description: 'Título principal para la sección del menú',
      },
    },
  ]

  // Texto introductorio (condicional) | Intro text (conditional)
  if (config.enableIntroText) {
    fields.push({
      name: 'text',
      type: 'richText',
      localized: true,
      label: 'Texto de Sección',
      admin: {
        description: 'Texto introductorio para la sección',
      },
    })
  }

  // Filtro de categorías (condicional) | Category filter (conditional)
  if (config.enableCategoryFilter) {
    fields.push({
      name: 'areas',
      type: 'text',
      localized: true,
      label: 'Categorías a Mostrar',
      admin: {
        description: 'Lista de categorías separadas por comas para mostrar (dejar vacío para todas)',
      },
    })
  }

  // Imagen decoradora (condicional) | Decorator image (conditional)
  if (config.enableDecoratorImage) {
    fields.push({
      name: 'images',
      type: 'group',
      label: 'Imágenes',
      admin: {
        hideGutter: true,
        className: 'ida-constant ida-constant-cols-4',
      },
      fields: [
        {
          name: 'decorador',
          type: 'upload',
          relationTo: 'media',
          label: 'Imagen Decoradora',
          admin: {
            description: 'Imagen decorativa o gráfico para cierre',
          },
        },
      ],
    })
  }

  // Texto de cierre (condicional) | Closing text (conditional)
  if (config.enableClosingText) {
    fields.push({
      name: 'textIconoEnd',
      type: 'richText',
      localized: true,
      label: 'Texto de Cierre',
      admin: {
        description: 'Texto que acompaña el ícono/imagen de cierre',
      },
    })
  }

  return fields
}
