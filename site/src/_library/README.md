# Biblioteca de Componentes para Site

Esta carpeta contiene componentes reutilizables que corresponden a los features del CMS.

## Estructura de un Feature

Cada feature debe estar en su propia carpeta con la siguiente estructura:

```
feature-name/
├── manifest.json              # Metadatos del feature (mismo que en CMS)
├── FeatureSection.astro       # Componente principal
├── FeatureSection.css         # (Opcional) Estilos del componente
├── components/                # (Opcional) Subcomponentes
│   └── SubComponent.astro
└── README.md                  # Documentación del feature
```

## Convenciones de Nomenclatura

- **Componente principal**: `{FeatureName}Section.astro`
- **Estilos**: `{FeatureName}Section.css`
- **Props interface**: `{FeatureName}SectionProps`

## Props Estándar

Todos los componentes de sección deben aceptar:

```typescript
interface StandardSectionProps {
  data: any;           // Datos desde el global de Payload
  region?: string;     // Idioma actual (ej: "es-MX", "en-US")
}
```

## Importación de Componentes CORE

Los componentes deben importar desde `_core`:

```astro
---
import Section from "../../_core/layouts/Section.astro";
import TagPicture from "../../_core/ui/TagPicture.astro";
---
```

## Features Disponibles

_(Esta lista se actualizará automáticamente)_

<!-- AUTO-GENERATED-LIST -->
- 🏗️ _En construcción..._
<!-- /AUTO-GENERATED-LIST -->
