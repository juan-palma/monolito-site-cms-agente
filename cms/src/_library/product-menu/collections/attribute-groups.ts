// Collection para definir grupos de atributos personalizados | Collection to define custom attribute groups
// Permite al usuario crear sus propios grupos desde el panel admin | Allows user to create their own groups from admin panel
// Ejemplo: "temperatura" con valores ["caliente", "frío", "tibio"] | Example: "temperature" with values ["hot", "cold", "warm"]

import type { CollectionConfig } from 'payload'

export const AttributeGroups: CollectionConfig = {
  slug: 'attribute-groups',

  labels: {
    singular: 'Grupo de Atributos',
    plural: 'Grupos de Atributos',
  },

  admin: {
    useAsTitle: 'groupName',
    defaultColumns: ['groupName', 'enableFiltering', 'updatedAt'],
    description: 'Define grupos de atributos para clasificar y filtrar productos',
    group: 'Configuración',
  },

  access: {
    read: () => true,
    create: ({ req: { user } }) => ['superadmin', 'developer', 'admin'].includes(user?.role ?? ''),
    update: ({ req: { user } }) => ['superadmin', 'developer', 'admin'].includes(user?.role ?? ''),
    delete: ({ req: { user } }) => ['superadmin', 'developer', 'admin'].includes(user?.role ?? ''),
  },

  fields: [
    {
      name: 'groupName',
      type: 'text',
      required: true,
      unique: true,
      label: 'Nombre del Grupo',
      admin: {
        description: 'Identificador único para este grupo (ej: "temperatura", "ingredientes", "restricciones-dieteticas")',
      },
      validate: (value: string | null | undefined) => {
        if (!value) return 'El nombre del grupo es requerido'
        if (!/^[a-z]+(-[a-z]+)*$/.test(value)) {
          return 'El nombre debe estar en formato kebab-case (ej: "restricciones-dieteticas")'
        }
        return true
      },
    },
    {
      name: 'displayName',
      type: 'text',
      localized: true,
      label: 'Nombre de Visualización',
      admin: {
        description: 'Nombre amigable mostrado en filtros y etiquetas',
      },
    },
    {
      name: 'values',
      type: 'array',
      required: true,
      minRows: 1,
      label: 'Valores Posibles',
      admin: {
        description: 'Lista de todos los valores posibles para este grupo',
      },
      fields: [
        {
          name: 'value',
          type: 'text',
          required: true,
          label: 'Valor',
          admin: {
            description: 'Valor individual (ej: "caliente", "frío", "picante", "vegano")',
          },
          validate: (value: string | null | undefined) => {
            if (!value) return 'El valor es requerido'
            return true
          },
        },
        {
          name: 'displayValue',
          type: 'text',
          localized: true,
          label: 'Valor de Visualización',
          admin: {
            description: 'Nombre amigable del valor para mostrar',
          },
        },
        {
          name: 'icon',
          type: 'text',
          label: 'Ícono',
          admin: {
            description: 'Ícono o emoji opcional para este valor (ej: "🌶️" para picante)',
          },
        },
        {
          name: 'color',
          type: 'text',
          label: 'Color',
          admin: {
            description: 'Código de color opcional para etiquetas (ej: "#FF5733")',
          },
          validate: (value: string | null | undefined) => {
            if (value && !/^#[0-9A-Fa-f]{6}$/.test(value)) {
              return 'El color debe ser un código hexadecimal válido (ej: #FF5733)'
            }
            return true
          },
        },
      ],
    },
    {
      name: 'enableFiltering',
      type: 'checkbox',
      defaultValue: true,
      label: 'Habilitar Filtros',
      admin: {
        description: 'Mostrar este grupo como opción de filtro en el frontend',
      },
    },
    {
      name: 'sortOrder',
      type: 'number',
      label: 'Orden de Clasificación',
      admin: {
        description: 'Orden en que aparece este grupo en los filtros (números menores aparecen primero)',
      },
    },
    {
      name: 'isActive',
      type: 'checkbox',
      defaultValue: true,
      label: 'Activo',
      admin: {
        description: 'Los grupos inactivos no estarán disponibles para selección',
      },
    },
  ],

  timestamps: true,
}
