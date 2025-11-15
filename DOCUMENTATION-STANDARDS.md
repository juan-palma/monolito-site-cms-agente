# Estándares de Documentación - Sistema de Templates Modular

**Versión:** 1.0.0
**Fecha:** 15 de Noviembre 2025
**Aplica a:** Todos los componentes, features y módulos del sistema

---

## 🎯 Contexto del Proyecto

**sitio-cms-auto/** es la **BASE PRINCIPAL** del sistema de templates modular.

### Propósito:
- ✅ Es la raíz desde donde se diseñan y desarrollan todos los componentes
- ✅ Se corrige, rediseña y reestructura aquí primero
- ✅ De aquí se **clonan** proyectos nuevos
- ✅ Se **copian selectivamente** solo los componentes necesarios según el tipo de proyecto

### Objetivo:
Crear un sistema:
- 📦 **Eficiente** - Código optimizado y performante
- 🔌 **Desacoplado** - Componentes independientes
- ♻️ **Reutilizable** - Fácil de clonar y adaptar
- 📐 **Modular** - Seleccionar solo lo necesario por proyecto

---

## 📁 Estructura de Documentación

### 1. Base de Conocimiento (.knowledge/)

**Ubicación:** `/sitio-cms-auto/.knowledge/`

**Propósito:** Documentar errores, soluciones y aprendizajes técnicos

**Audiencia:** Desarrolladores y Agentes IA trabajando en el proyecto

**Contenido:**
- Errores comunes y sus soluciones
- Patrones que funcionan
- Troubleshooting técnico
- Lecciones aprendidas
- Referencias rápidas

**Estructura:**
```
.knowledge/
├── README.md
├── payload-cms/
│   ├── i18n-errors.md
│   ├── validation-patterns.md
│   └── factory-patterns.md
├── astro/
│   ├── component-patterns.md
│   └── ssr-gotchas.md
├── common-patterns/
│   ├── typescript-strict.md
│   ├── frontend-cms-integration.md
│   └── monorepo-structure.md
└── i18n/
    ├── payload-i18n.md
    └── best-practices.md
```

**Cuándo crear/actualizar:**
- ✅ Después de resolver un error difícil
- ✅ Al encontrar un patrón que funciona bien
- ✅ Al cometer un error que costó tiempo/créditos
- ✅ Antes de empezar un nuevo feature (revisar existentes)

---

### 2. Documentación Técnica Interna (/docs/)

**Ubicación:** `/sitio-cms-auto/docs/`

**Propósito:** Documentación detallada para desarrolladores de ID.A libre

**Audiencia:** Desarrolladores internos y agentes IA

**Contenido:**
- Arquitectura del sistema
- Guías de implementación
- API references
- Deployment guides
- Decisiones de diseño

**Estructura:**
```
docs/
├── README.md
├── user-guides/                      # Ver sección 3
├── technical/
│   ├── architecture-overview.md
│   ├── payload-config-guide.md
│   ├── astro-integration.md
│   └── deployment.md
└── features/
    ├── product-menu.md
    ├── sliders.md
    └── ...
```

**Cuándo crear/actualizar:**
- ✅ Al completar un feature nuevo
- ✅ Al modificar arquitectura existente
- ✅ Cambios en proceso de deployment
- ✅ Decisiones técnicas importantes

---

### 3. Documentación de Usuario Final (cms/src/docs/)

**Ubicación:** `/sitio-cms-auto/cms/src/docs/`

**Propósito:** Guías para usuarios finales del sistema CMS

**Audiencia:** Clientes, editores de contenido, administradores

**Formato:** `.mdx` (Markdown Extended con componentes React)

**Características:**
- ✅ **Se incluye en el build** - Va a producción
- ✅ **Protegida por login** - Solo usuarios autenticados
- ✅ **Accesible desde admin panel** - Menú de ayuda
- ✅ **Interactiva** - Componentes React embebidos
- ✅ **Multimedia** - Capturas, videos, demos

**Estructura:**
```
cms/src/docs/
├── README.md
├── _templates/
│   └── component-template.mdx        # Plantilla estándar
├── components/
│   ├── product-menu.mdx
│   ├── sliders.mdx
│   ├── banners.mdx
│   └── ...
├── guides/
│   ├── getting-started.mdx
│   ├── content-management.mdx
│   └── ...
└── videos/
    └── video-list.md
```

**Cuándo crear/actualizar:**
- ✅ **OBLIGATORIO** al crear cualquier componente nuevo
- ✅ **OBLIGATORIO** al modificar funcionalidad existente
- ✅ Antes de marcar feature como "completo"
- ✅ Después de recibir feedback de usuarios

---

### 4. Documentación de Feature (MANIFEST.md)

**Ubicación:** Dentro de cada feature en `_library/{feature}/`

**Ejemplo:** `cms/src/_library/product-menu/MANIFEST.md`
           `site/src/_library/product-menu/MANIFEST.md`

**Propósito:** Documentación técnica específica del feature

**Audiencia:** Desarrolladores implementando el feature

**Contenido:**
- Configuración disponible
- Interfaces TypeScript
- Ejemplos de uso
- Opciones de integración
- Dependencias
- Filosofía de diseño

**Cuándo crear/actualizar:**
- ✅ **OBLIGATORIO** al crear feature nuevo
- ✅ Al agregar opciones de configuración
- ✅ Cambios en interfaces públicas
- ✅ Al finalizar FASE de desarrollo

---

## 📋 Workflow Obligatorio para Componentes

### Al Crear/Modificar un Componente:

#### Paso 1: Durante Desarrollo
- [ ] Documentar decisiones técnicas en comentarios de código
- [ ] Crear/actualizar MANIFEST.md con configuración

#### Paso 2: Al Completar Implementación
- [ ] Verificar que MANIFEST.md está completo
- [ ] Documentar errores encontrados en `.knowledge/`
- [ ] Crear archivo `.mdx` en `cms/src/docs/components/`

#### Paso 3: Documentación de Usuario
- [ ] Usar template `component-template.mdx`
- [ ] Incluir capturas de pantalla
- [ ] Escribir guía paso a paso
- [ ] Agregar ejemplos prácticos
- [ ] Incluir preguntas frecuentes
- [ ] Tips y mejores prácticas

#### Paso 4: Testing
- [ ] Usuario de prueba sigue la documentación
- [ ] Verificar que screenshots son claros
- [ ] Confirmar que ejemplos funcionan
- [ ] Ajustar según feedback

#### Paso 5: Deploy
- [ ] Documentación incluida en build
- [ ] Accesible desde admin panel
- [ ] Links funcionando correctamente

---

## 📝 Formato .mdx (Documentación de Usuario)

### ¿Por qué .mdx?

**Ventajas:**
- ✅ Markdown estándar (fácil de escribir)
- ✅ Componentes React embebidos
- ✅ Elementos interactivos
- ✅ Ejemplos en vivo
- ✅ Código con syntax highlighting
- ✅ Imágenes y videos multimedia

### Componentes Disponibles (Futuro)

```mdx
# Título de la Documentación

## Captura de pantalla
<Screenshot
  src="/img/docs/product-menu/ubicacion.png"
  alt="Ubicación del menú"
  caption="Encontrarás el menú en el panel lateral"
/>

## Demo interactivo
<InteractiveDemo
  component="ProductForm"
  initialData={{ name: "Ejemplo", price: 99 }}
/>

## Video embebido
<VideoEmbed
  id="abc123"
  title="Cómo crear productos"
  duration="5:30"
/>

## Código con highlighting
```typescript
const products = await payload.find({
  collection: 'product-menu',
  where: { isActive: { equals: true } }
});
```

## Botón interactivo
<InteractiveButton
  label="Crear Nuevo Producto"
  action="create"
/>

## Alerta/Warning
<Alert type="warning">
⚠️ Asegúrate de guardar los cambios antes de salir
</Alert>

## Callout
<Callout type="tip">
💡 **Tip:** Usa nombres descriptivos para tus productos
</Callout>
```

---

## ✅ Checklist de Documentación por Componente

Antes de marcar un componente como "completo", verificar:

### Documentación Técnica
- [ ] MANIFEST.md creado/actualizado en `_library/{feature}/`
- [ ] Interfaces TypeScript documentadas
- [ ] Ejemplos de configuración incluidos
- [ ] Dependencias listadas
- [ ] Instrucciones de integración claras

### Documentación de Usuario
- [ ] Archivo .mdx creado en `cms/src/docs/components/`
- [ ] Usa template estándar (`component-template.mdx`)
- [ ] Título y descripción clara del componente
- [ ] Capturas de pantalla incluidas
- [ ] Guía paso a paso completa
- [ ] Mínimo 2 ejemplos prácticos
- [ ] Preguntas frecuentes (mínimo 3)
- [ ] Sección de problemas comunes
- [ ] Tips y mejores prácticas

### Base de Conocimiento
- [ ] Errores encontrados documentados en `.knowledge/`
- [ ] Soluciones probadas incluidas
- [ ] Patrones útiles agregados

### Testing
- [ ] Usuario de prueba siguió la documentación exitosamente
- [ ] Screenshots son claros y en español
- [ ] Ejemplos funcionan correctamente
- [ ] Links internos funcionan

---

## 🚫 Errores Comunes a Evitar

### ❌ NO HACER:

1. **Documentar al final**
   - ❌ Dejar documentación para cuando "el código esté listo"
   - ✅ Documentar mientras desarrollas

2. **Usar lenguaje técnico en docs de usuario**
   - ❌ "Esta collection usa factory pattern con dependency injection"
   - ✅ "Este componente te permite crear productos fácilmente"

3. **Capturas de pantalla en inglés**
   - ❌ Screenshots del admin en inglés
   - ✅ Todo en español para usuario final

4. **Documentación incompleta**
   - ❌ Solo explicar lo básico
   - ✅ Cubrir casos de uso, problemas comunes, tips

5. **No actualizar documentación existente**
   - ❌ Modificar feature sin actualizar docs
   - ✅ Docs y código siempre sincronizados

6. **Olvidar .knowledge/**
   - ❌ Resolver error y no documentarlo
   - ✅ Cada error difícil va a .knowledge/

---

## 🎯 Beneficios de Este Sistema

### Para Desarrolladores:
- ✅ No repetir errores
- ✅ Onboarding más rápido
- ✅ Patrones probados disponibles
- ✅ Troubleshooting más eficiente

### Para Agentes IA:
- ✅ Conocimiento contextual del proyecto
- ✅ Evitar errores documentados
- ✅ Seguir patrones establecidos
- ✅ Menos créditos en correcciones

### Para Usuarios Finales:
- ✅ Aprenden a usar el sistema rápidamente
- ✅ Resuelven dudas sin soporte
- ✅ Ejemplos claros y prácticos
- ✅ Menos frustración

### Para la Empresa:
- ✅ Menos tiempo en soporte
- ✅ Proyectos más rápidos de implementar
- ✅ Calidad consistente
- ✅ Conocimiento preservado

---

## 🔄 Ciclo de Vida de la Documentación

```
┌─────────────────────────────────────────────────────────────┐
│ 1. PLANEAR FEATURE                                          │
│    - Revisar .knowledge/ para evitar errores               │
│    - Revisar MANIFEST.md de features similares             │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────────────────────┐
│ 2. DESARROLLAR                                              │
│    - Documentar decisiones en comentarios                  │
│    - Ir creando MANIFEST.md                                │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────────────────────┐
│ 3. RESOLVER ERRORES                                         │
│    - Documentar errores difíciles en .knowledge/           │
│    - Documentar soluciones aplicadas                       │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────────────────────┐
│ 4. COMPLETAR IMPLEMENTACIÓN                                 │
│    - Finalizar MANIFEST.md                                 │
│    - Crear .mdx en cms/src/docs/                           │
│    - Agregar capturas de pantalla                          │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────────────────────┐
│ 5. TESTING CON USUARIO                                      │
│    - Usuario sigue documentación .mdx                      │
│    - Identificar puntos confusos                           │
│    - Ajustar documentación                                 │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────────────────────┐
│ 6. DEPLOY                                                   │
│    - Documentación incluida en build                       │
│    - Accesible desde admin panel                           │
└─────────────────┬───────────────────────────────────────────┘
                  │
                  ↓
┌─────────────────────────────────────────────────────────────┐
│ 7. MANTENIMIENTO                                            │
│    - Actualizar docs cuando cambie el feature             │
│    - Agregar preguntas frecuentes basadas en feedback     │
│    - Mejorar ejemplos según casos reales                  │
└─────────────────────────────────────────────────────────────┘
```

---

## 📚 Referencias

- **Template de componente:** `cms/src/docs/_templates/component-template.mdx`
- **Ejemplo completo:** `cms/src/docs/components/product-menu.mdx` (pendiente)
- **Base de conocimiento:** `.knowledge/README.md`
- **Docs internas:** `docs/README.md`

---

## 🔧 Implementación Futura

### Fase 1 (Actual - FASE 2.1)
- ✅ Estructura de carpetas definida
- ✅ Templates creados
- ✅ Estándares documentados
- ⏳ Primer .mdx de ejemplo (product-menu)

### Fase 2 (FASE 2.2 o posterior)
- Configurar procesador MDX en Next.js
- Crear componentes interactivos (Screenshot, VideoEmbed, etc.)
- Integrar en admin panel con menú "Documentación"
- Sistema de navegación en docs

### Fase 3 (Futuro)
- Búsqueda en documentación
- Sistema de feedback ("¿Fue útil?")
- Versionado de docs por release
- Documentación multiidioma

---

## ⚡ Reglas de Oro

1. **NUNCA marcar un feature como completo sin su .mdx**
2. **SIEMPRE documentar errores que cuesten >30min en .knowledge/**
3. **SIEMPRE usar template estándar para nuevos .mdx**
4. **SIEMPRE incluir mínimo 2 capturas de pantalla**
5. **SIEMPRE escribir para usuarios no técnicos**
6. **SIEMPRE actualizar docs cuando cambies el código**

---

**Este documento debe ser consultado por desarrolladores y agentes IA antes de iniciar cualquier desarrollo de componente nuevo o modificación de existente.**

**Última actualización:** 15 de Noviembre 2025
**Versión:** 1.0.0
