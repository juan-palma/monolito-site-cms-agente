# Documentación para Usuario Final

Esta carpeta contiene la documentación que será accesible para los usuarios finales del sistema CMS.

## 📋 Propósito

Proporcionar guías, tutoriales y ejemplos para que los clientes puedan:
- Aprender a usar cada componente del sistema
- Entender las funcionalidades disponibles
- Resolver problemas comunes
- Ver ejemplos prácticos de casos de uso

## 🏗️ Estructura

```
cms/src/docs/
├── README.md                    # Este archivo
├── components/                  # Documentación por componente
│   ├── product-menu.mdx        # Cómo usar el menú de productos
│   ├── sliders.mdx             # Cómo usar los sliders
│   └── ...
├── guides/                      # Guías generales
│   ├── getting-started.mdx     # Primeros pasos
│   ├── content-management.mdx  # Gestión de contenido
│   └── ...
└── videos/                      # Links a videos tutoriales
    └── video-list.md
```

## 📝 Formato: .mdx (Markdown Extended)

Los archivos usan formato `.mdx` que permite:

### Ventajas de .mdx:
- ✅ **Markdown estándar** - Fácil de escribir y leer
- ✅ **Componentes React** - Elementos interactivos
- ✅ **Ejemplos en vivo** - Mostrar componentes reales
- ✅ **Código con highlight** - Sintaxis coloreada
- ✅ **Imágenes y videos** - Multimedia embebido

### Ejemplo básico:

```mdx
# Cómo crear productos

## Paso 1: Ir a Productos

Navega a la sección de productos desde el menú lateral.

<Screenshot src="/img/docs/products-menu.png" alt="Menú de productos" />

## Paso 2: Crear nuevo

Haz clic en el botón "Create New".

<InteractiveButton label="Create New Product" />

## Código de ejemplo

Si necesitas consultar la API:

```typescript
const products = await payload.find({
  collection: 'product-menu',
  where: { isActive: { equals: true } }
});
```

## Video tutorial

<VideoEmbed id="abc123" title="Cómo crear productos" />
```

## 🔐 Acceso

Esta documentación:
- **Se incluye en el build** - Va en producción
- **Protegida por login** - Solo usuarios autenticados
- **Accesible desde el admin panel** - Menú de ayuda
- **Personalizable por proyecto** - Se puede ajustar según necesidad

## 🎯 Audiencia

**Usuario final:** Clientes que usarán el CMS día a día
- Editores de contenido
- Administradores del sitio
- Personal de marketing
- Gerentes

**NO es para:**
- Desarrolladores (ver `/docs/` en raíz)
- Configuración técnica (ver `MANIFEST.md` en `_library/`)
- Troubleshooting (ver `/.knowledge/`)

## 📐 Estándar de Documentación

Cada componente debe tener:

### 1. Archivo .mdx en `components/`
```
cms/src/docs/components/{nombre-componente}.mdx
```

### 2. Estructura mínima:
- **Título y descripción** - Qué es y para qué sirve
- **Capturas de pantalla** - Dónde encontrarlo en el admin
- **Guía paso a paso** - Cómo usarlo
- **Ejemplos prácticos** - Casos de uso reales
- **Preguntas frecuentes** - Problemas comunes
- **Tips y mejores prácticas** - Recomendaciones

### 3. Formato consistente:
- Usar emojis para secciones (📋 🎯 ⚠️ ✅)
- Capturas de pantalla en español
- Lenguaje claro, no técnico
- Ejemplos del mundo real

## 🔄 Workflow de Creación

Cuando se crea/modifica un componente:

1. **Durante desarrollo** - Desarrollador documenta en MANIFEST.md
2. **Antes de completar** - Crear .mdx en `cms/src/docs/components/`
3. **Agregar a menú** - Registrar en sistema de navegación
4. **Testing** - Usuario prueba siguiendo la documentación
5. **Deploy** - Sale con el build automáticamente

## 🚀 Implementación Futura

### Fase 1 (Actual)
- ✅ Estructura de carpetas creada
- ✅ README con estándar definido
- ⏳ Archivos .mdx por crear

### Fase 2 (Siguiente)
- Configurar procesador MDX en Next.js
- Crear componentes interactivos (Screenshot, VideoEmbed, etc.)
- Integrar en admin panel con menú "Ayuda"

### Fase 3 (Futuro)
- Búsqueda en documentación
- Sistema de feedback ("¿Te fue útil?")
- Versiones de docs por release
- Docs multiidioma

## 📝 Template para Nuevos Componentes

Ver: `cms/src/docs/_templates/component-template.mdx`

---

**Nota Importante:** Esta documentación se despliega CON el proyecto. Asegúrate de que:
- No incluye información sensible
- Las rutas de imágenes son correctas
- Los videos están en URLs públicas o protegidas
- El contenido está en el idioma del cliente (español por defecto)
