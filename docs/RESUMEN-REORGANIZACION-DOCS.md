# Resumen: Reorganización de Documentación

**Fecha:** 15 de Noviembre 2025
**Contexto:** Corrección de estructura de documentación según feedback del usuario

---

## 🎯 Problema Identificado

La documentación se creó inicialmente en `/monorepo/.knowledge/` y `/monorepo/docs/`, pero debía estar en:

**`/sitio-cms-auto/`** - Que es la **BASE PRINCIPAL** del sistema

### Razón:

`sitio-cms-auto/` es:
- ✅ La raíz del sistema de templates
- ✅ Donde se diseñan y crean componentes
- ✅ La copia que se corrige y reestructura
- ✅ De donde se **clonan** nuevos proyectos
- ✅ De donde se **copian selectivamente** componentes según tipo de proyecto

---

## ✅ Correcciones Aplicadas

### 1. Movido .knowledge/ a la raíz correcta

**De:** `/monorepo/.knowledge/`
**A:** `/sitio-cms-auto/.knowledge/`

**Propósito:** Documentar errores técnicos y soluciones mientras se trabaja en esta base

**Contiene:**
- `payload-cms/i18n-errors.md` - Errores de i18n documentados
- `common-patterns/frontend-cms-integration.md` - Patrón de integración
- README.md con guía de uso

### 2. Movido docs/ a la raíz correcta

**De:** `/monorepo/docs/`
**A:** `/sitio-cms-auto/docs/`

**Propósito:** Documentación técnica interna para desarrolladores de ID.A libre

**Contiene:**
- `user-guides/grupos-atributos-y-platillos.md` - Guía de usuario
- `RESUMEN-FASE-2.1.md` - Resumen de fase completada
- Estructura para technical/ y features/

### 3. Creada estructura cms/src/docs/

**Ubicación:** `/sitio-cms-auto/cms/src/docs/`

**Propósito:** Documentación para usuario final (se incluye en build)

**Características CLAVE:**
- ✅ **Dentro del CMS** - Protegida por login del admin panel
- ✅ **En el build** - Sale en producción
- ✅ **Formato .mdx** - Markdown + componentes React interactivos
- ✅ **Para usuarios finales** - Guías no técnicas

**Estructura creada:**
```
cms/src/docs/
├── README.md                         # Explicación del sistema
├── _templates/
│   └── component-template.mdx        # Plantilla estándar ⭐
├── components/                       # Docs por componente
├── guides/                           # Guías generales
└── videos/                           # Links a tutoriales
```

---

## 📚 Sistema de Documentación Definitivo

### Jerarquía de Documentación:

```
sitio-cms-auto/                                    (RAÍZ DEL PROYECTO)
│
├── .knowledge/                                    (Nivel 1: Troubleshooting)
│   ├── payload-cms/
│   │   └── i18n-errors.md                        ← Errores técnicos
│   └── common-patterns/
│       └── frontend-cms-integration.md           ← Patrones probados
│
├── docs/                                          (Nivel 2: Docs Internas)
│   ├── user-guides/
│   │   └── grupos-atributos-y-platillos.md      ← Guías de usuario
│   ├── technical/                                ← Arquitectura, deployment
│   └── features/                                 ← Docs por feature
│
├── cms/src/docs/                                  (Nivel 3: Docs de Usuario)
│   ├── _templates/
│   │   └── component-template.mdx               ← Plantilla estándar ⭐
│   ├── components/                              ← .mdx por componente
│   ├── guides/                                  ← Primeros pasos, etc.
│   └── videos/                                  ← Tutoriales en video
│
├── cms/src/_library/{feature}/
│   └── MANIFEST.md                               (Nivel 4: Docs de Feature)
│                                                 ← Config técnica del feature
│
└── DOCUMENTATION-STANDARDS.md                     (Reglas y estándares) ⭐
```

---

## 🎯 Quién Usa Qué Documentación

| Audiencia | Ubicación | Formato | Propósito |
|-----------|-----------|---------|-----------|
| **Agentes IA** | `.knowledge/` | .md | Evitar errores, patrones |
| **Desarrolladores ID.A** | `docs/technical/` | .md | Arquitectura, implementación |
| **Desarrolladores ID.A** | `_library/*/MANIFEST.md` | .md | Configurar features |
| **Usuarios Finales** | `cms/src/docs/` | .mdx | Aprender a usar el sistema |
| **Clientes** | `docs/user-guides/` | .md | Guías antes de deployment |

---

## 📋 Estándar Obligatorio para Componentes

### Al crear/modificar un componente:

#### 1. Durante Desarrollo
- [ ] Documentar en MANIFEST.md (en `_library/`)
- [ ] Anotar decisiones técnicas en comentarios

#### 2. Al Resolver Errores
- [ ] Documentar errores difíciles en `.knowledge/`
- [ ] Incluir solución aplicada

#### 3. Al Completar Implementación
- [ ] **CREAR .mdx en `cms/src/docs/components/`** ← OBLIGATORIO
- [ ] Usar template: `component-template.mdx`
- [ ] Incluir mínimo:
  - Título y descripción
  - Guía paso a paso
  - 2+ capturas de pantalla
  - 2+ ejemplos prácticos
  - Preguntas frecuentes
  - Problemas comunes
  - Tips y mejores prácticas

#### 4. Testing
- [ ] Usuario de prueba sigue la documentación
- [ ] Verificar claridad de capturas
- [ ] Ajustar según feedback

---

## 📝 Formato .mdx - Características

### ¿Qué es .mdx?

Markdown Extended: Markdown + Componentes React

### Ejemplo:

```mdx
# Cómo Crear Productos

## Paso 1: Ubicación

Navega al menú de productos:

<Screenshot
  src="/img/docs/product-menu/ubicacion.png"
  alt="Ubicación del menú"
/>

## Paso 2: Demo Interactivo

Prueba el formulario aquí:

<InteractiveDemo component="ProductForm" />

## Video Tutorial

<VideoEmbed id="abc123" title="Crear productos" />

## Código de Ejemplo

```typescript
const product = await payload.create({
  collection: 'product-menu',
  data: {
    name: 'Tacos al Pastor',
    price: 89
  }
});
```
```

### Ventajas:
- ✅ Interactivo (botones, forms, demos)
- ✅ Multimedia (imágenes, videos)
- ✅ Código con highlighting
- ✅ Componentes custom
- ✅ Fácil de escribir (Markdown)

---

## 🚀 Próximos Pasos

### Inmediato (FASE 2.1)
- [x] Estructura reorganizada
- [x] Templates creados
- [x] Estándares documentados
- [ ] Crear primer .mdx de ejemplo (product-menu)

### Fase 2.2 o posterior
- [ ] Configurar procesador MDX en Next.js
- [ ] Crear componentes interactivos (Screenshot, VideoEmbed, etc.)
- [ ] Integrar menú "Documentación" en admin panel
- [ ] Sistema de navegación en docs

### Futuro
- [ ] Búsqueda en documentación
- [ ] Sistema de feedback
- [ ] Versionado de docs
- [ ] Multiidioma

---

## 📖 Documentos Clave Creados

### 1. DOCUMENTATION-STANDARDS.md ⭐
**Ubicación:** `/sitio-cms-auto/DOCUMENTATION-STANDARDS.md`

**Contiene:**
- Contexto del proyecto base
- Estructura completa de documentación
- Workflow obligatorio
- Checklist por componente
- Formato .mdx explicado
- Reglas de oro

**IMPORTANTE:** Este documento debe ser consultado por desarrolladores y agentes IA antes de iniciar cualquier desarrollo.

### 2. component-template.mdx ⭐
**Ubicación:** `/sitio-cms-auto/cms/src/docs/_templates/component-template.mdx`

**Contiene:**
- Plantilla completa para docs de usuario
- Estructura estándar
- Secciones obligatorias
- Ejemplos de cada sección

**Uso:** Copiar y adaptar para cada componente nuevo.

### 3. Actualizado CLAUDE.md
**Agregado:** Sección al final con referencia a DOCUMENTATION-STANDARDS.md

---

## ✅ Verificación de Estructura

### Comandos para verificar:

```bash
# Verificar .knowledge/ en raíz correcta
ls -la /Users/juan/Sites/_Plantillas/monorepo/sitio-cms-auto/.knowledge/

# Verificar docs/ en raíz correcta
ls -la /Users/juan/Sites/_Plantillas/monorepo/sitio-cms-auto/docs/

# Verificar docs de usuario en CMS
ls -la /Users/juan/Sites/_Plantillas/monorepo/sitio-cms-auto/cms/src/docs/

# Ver template
cat /Users/juan/Sites/_Plantillas/monorepo/sitio-cms-auto/cms/src/docs/_templates/component-template.mdx
```

---

## 💡 Puntos Clave para Recordar

### 1. sitio-cms-auto/ es la BASE
- Aquí se trabaja y documenta todo
- De aquí se clonan proyectos
- Los componentes se copian selectivamente

### 2. Documentación en 4 niveles
- `.knowledge/` - Troubleshooting técnico
- `docs/` - Interna para desarrolladores
- `cms/src/docs/` - Usuario final (build)
- `MANIFEST.md` - Por feature

### 3. .mdx es para usuario final
- Se incluye en el build
- Protegida por login
- Formato interactivo
- No técnico

### 4. OBLIGATORIO documentar
- Cada componente necesita su .mdx
- Usar template estándar
- Incluir capturas y ejemplos
- Antes de marcar como completo

---

## 📞 Referencias

**Estándares completos:**
`/sitio-cms-auto/DOCUMENTATION-STANDARDS.md`

**Template de componente:**
`/sitio-cms-auto/cms/src/docs/_templates/component-template.mdx`

**Base de conocimiento:**
`/sitio-cms-auto/.knowledge/README.md`

**Docs internas:**
`/sitio-cms-auto/docs/README.md`

**Docs de usuario:**
`/sitio-cms-auto/cms/src/docs/README.md`

---

**Preparado por:** Claude Code
**Fecha:** 15 de Noviembre 2025
**Siguiente acción:** Crear primer .mdx de ejemplo para product-menu
