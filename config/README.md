# Configuración del Proyecto

Esta carpeta contiene la configuración centralizada del proyecto.

## Archivos

### `project.config.json`

Archivo principal de configuración que define:
- **Metadata del proyecto**: nombre, versión, tipo
- **Core components**: componentes base siempre presentes
- **Features habilitados**: qué módulos están activos
- **Secciones de PageHome**: orden y configuración
- **Configuración de locale**: idiomas soportados

### `loadEnv.js`

Utilidad para cargar variables de entorno desde archivos `.env`.

## Estructura de project.config.json

```json
{
  "project": {
    "name": "Nombre del proyecto",
    "version": "1.0.0",
    "type": "restaurant|corporate|blog|ecommerce",
    "description": "Descripción"
  },

  "features": {
    "feature-id": {
      "enabled": true|false,
      "config": {
        // Configuración específica del feature
      }
    }
  },

  "pageHome": {
    "sections": [
      {
        "id": "feature-id",
        "order": 1,
        "data": "campo-en-global",
        "enabled": true
      }
    ]
  }
}
```

## Próximas Fases

### Fase 2: Modularización
- Cada feature tendrá su propio manifest.json
- Los features se extraerán a `_library/`

### Fase 3: Generación Dinámica
- PageHome.ts se generará automáticamente desde este config
- Hero.astro cargará componentes dinámicamente

### Fase 4: CLI
- `pnpm project:init` - Inicializar nuevo proyecto
- `pnpm project:add feature-name` - Agregar feature
- `pnpm project:remove feature-name` - Remover feature
