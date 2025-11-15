# Biblioteca de Features para CMS

Esta carpeta contiene módulos reutilizables que se pueden integrar en diferentes proyectos.

## Estructura de un Feature

Cada feature debe estar en su propia carpeta con la siguiente estructura:

```
feature-name/
├── manifest.json          # Metadatos y configuración del feature
├── collection.ts          # (Opcional) Collection de Payload
├── global-section.ts      # (Opcional) Sección para agregar a globals
├── endpoint.ts            # (Opcional) Endpoint custom
└── README.md             # Documentación del feature
```

## Schema del Manifest

```json
{
  "id": "feature-name",
  "version": "1.0.0",
  "name": "Feature Name",
  "description": "Descripción del feature",
  "category": "category-name",
  "tags": ["tag1", "tag2"],

  "dependencies": {
    "cms": {
      "collections": ["CollectionName"],
      "globals": ["GlobalName"]
    },
    "site": {
      "components": ["ComponentName"],
      "layouts": ["LayoutName"]
    }
  },

  "provides": {
    "cms": {
      "collections": ["NewCollection"],
      "globalSections": ["section-name"],
      "endpoints": ["endpoint-path"]
    },
    "site": {
      "components": ["ComponentName"],
      "styles": ["ComponentName.css"]
    }
  },

  "configuration": {
    "optionName": {
      "type": "boolean|string|number",
      "default": "defaultValue",
      "description": "Descripción de la opción"
    }
  },

  "files": {
    "cms": ["file1.ts", "file2.ts"],
    "site": ["Component.astro", "Component.css"]
  }
}
```

## Categorías Disponibles

- `core` - Componentes base del sistema
- `content` - Gestión de contenido (blog, posts, etc.)
- `e-commerce` - Funcionalidades de comercio (productos, carrito, etc.)
- `media` - Galerías, sliders, multimedia
- `communication` - Contacto, formularios, chat
- `location` - Mapas, sucursales, ubicaciones
- `ui` - Componentes de interfaz
- `navigation` - Navegación y menús

## Cómo Crear un Nuevo Feature

1. Crear carpeta con el nombre del feature (kebab-case)
2. Crear `manifest.json` con los metadatos
3. Implementar los archivos necesarios (collection.ts, global-section.ts, etc.)
4. Documentar en README.md del feature
5. Probar en un proyecto de prueba antes de integrar

## Features Disponibles

_(Esta lista se actualizará automáticamente)_

<!-- AUTO-GENERATED-LIST -->
- 🏗️ _En construcción..._
<!-- /AUTO-GENERATED-LIST -->
