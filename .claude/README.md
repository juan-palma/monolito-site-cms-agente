# Documentos Detallados de Estándares

**Versión:** 2.0
**Fecha:** 15 de Noviembre 2025

---

## 📚 Propósito de esta Carpeta

Esta carpeta contiene **documentación detallada** de estándares de desarrollo que complementan el archivo `CLAUDE.md` principal.

### ¿Por qué está separado?

El `CLAUDE.md` original tenía **3,931 líneas** y excedía el límite de tokens que Claude puede procesar de una vez. Al separar en documentos específicos:

✅ CLAUDE.md ahora tiene **~621 líneas** (85% reducción)
✅ Información completa preservada en archivos especializados
✅ Búsqueda y navegación más rápida
✅ Mantenimiento más sencillo

---

## 📄 Documentos Disponibles

### 1. component-philosophy.md (11KB)
**Tema:** Filosofía de Componentes Hiper-Genéricos y Escalables

**Contiene:**
- Principio central de diseño genérico
- Ejemplos detallados: específico vs genérico
- Sistema de grupos/valores
- Escalabilidad por niveles (básico → avanzado)
- Principios de diseño genérico
- Implementación con factory functions
- Beneficios para cliente y desarrollo
- Nomenclatura de componentes
- Checklist completo
- Casos de estudio

**Cuándo consultar:**
- Antes de crear un nuevo componente
- Al diseñar una nueva feature
- Para entender el patrón grupo:valor

---

### 2. i18n-guide.md (16KB)
**Tema:** Sistema de Internacionalización (i18n) en Payload CMS

**Contiene:**
- Principio: Multi-idioma profesional
- Enfoque correcto vs incorrecto
- Estructura de traducciones
- Configuración en payload.config.ts
- Archivos de traducciones base
- Traducciones por feature
- Uso en Collections
- Uso en componentes Client y Server
- Validaciones con mensajes traducidos
- Diferencia i18n vs Localization
- Convenciones de nomenclatura
- TypeScript type safety
- Beneficios y reglas

**Cuándo consultar:**
- Al configurar sistema i18n
- Crear nuevas traducciones
- Problemas con textos hardcodeados
- Agregar nuevo idioma

---

### 3. naming-conventions.md (1.4KB)
**Tema:** Convenciones de Nomenclatura

**Contiene:**
- Filosofía universal de nombres
- Tabla de convenciones por tipo
- Ejemplos aplicados por tecnología
- Estructura de archivos y carpetas

**Cuándo consultar:**
- Al nombrar variables, funciones, clases
- Crear nuevos archivos o carpetas
- Dudas sobre camelCase vs kebab-case
- Revisar consistencia de nombres

---

### 4. testing-standards.md (6.3KB)
**Tema:** Estándares de Testing y TDD

**Contiene:**
- Filosofía de Testing (TDD)
- Estrategia: Unit, Integration, E2E
- Pirámide de Testing
- Herramientas recomendadas
- Estructura de tests
- Ejemplos completos con Vitest
- Tests de integración
- Coverage mínimo requerido
- Buenas prácticas

**Cuándo consultar:**
- Al escribir tests
- Configurar framework de testing
- Dudas sobre qué testear
- Revisar coverage

---

### 5. security-checklist.md (4.6KB)
**Tema:** Checklist de Seguridad y Mejores Prácticas

**Contiene:**
- Mandatorios en TODO proyecto
- TypeScript strict mode
- Validación con Zod (ejemplos)
- Sanitización de inputs
- Autenticación y autorización
- Manejo de errores
- Variables de entorno
- Checklist pre-deploy completo

**Cuándo consultar:**
- Antes de cada deploy
- Al manejar datos de usuario
- Configurar autenticación
- Auditoría de seguridad

---

### 6. performance-guide.md (2.4KB)
**Tema:** Guía de Optimización y Rendimiento

**Contiene:**
- Principios de performance
- Ejemplos de optimización en React
- Optimización de bundles
- Core Web Vitals targets
- Técnicas de memoization
- Code splitting

**Cuándo consultar:**
- Optimizar aplicación lenta
- Antes de deploy a producción
- Revisar Core Web Vitals
- Implementar lazy loading

---

## 🔄 Relación con CLAUDE.md

```
CLAUDE.md (Principal - ~621 líneas)
│
├─ Principios esenciales
├─ Reglas críticas
├─ Resúmenes ejecutivos
└─ REFERENCIAS a .claude/*.md
    │
    ├─→ component-philosophy.md (detalle completo)
    ├─→ i18n-guide.md (detalle completo)
    ├─→ naming-conventions.md (detalle completo)
    ├─→ testing-standards.md (detalle completo)
    ├─→ security-checklist.md (detalle completo)
    └─→ performance-guide.md (detalle completo)
```

---

## 📖 Cómo Usar Esta Documentación

### Para Claude (IA)

1. **Inicio de sesión:** Lee `CLAUDE.md` completo
2. **Necesita detalle:** Consulta documento específico en `.claude/`
3. **Duda específica:** Busca en el archivo relevante

**Ventaja:** El archivo principal cabe en contexto, los detalles se cargan bajo demanda.

### Para Desarrolladores

1. **Quick reference:** `CLAUDE.md`
2. **Guía completa:** Archivos en `.claude/`
3. **Implementación:** Copiar ejemplos de aquí
4. **Estudio profundo:** Leer documento completo

---

## 🔍 Búsqueda Rápida

### Tengo una pregunta sobre...

**Componentes genéricos** → `component-philosophy.md`
**Traducciones** → `i18n-guide.md`
**Nombres de variables** → `naming-conventions.md`
**Tests** → `testing-standards.md`
**Seguridad** → `security-checklist.md`
**Optimización** → `performance-guide.md`

### Necesito un ejemplo de...

**Factory function** → `component-philosophy.md` líneas 296-324
**i18n en collection** → `i18n-guide.md` líneas 110-140
**Test unitario** → `testing-standards.md` líneas 81-110
**Validación Zod** → `security-checklist.md` líneas 15-50
**Optimización React** → `performance-guide.md` líneas 15-45

---

## 📝 Mantenimiento

### Al actualizar estándares:

1. ¿Es un cambio en principio fundamental?
   - **SÍ:** Actualizar `CLAUDE.md` + archivo detallado
   - **NO:** Solo actualizar archivo detallado

2. ¿Agrega nuevo estándar?
   - Crear nuevo archivo en `.claude/`
   - Agregar referencia en `CLAUDE.md`
   - Actualizar este README

3. ¿Corrige error en ejemplo?
   - Actualizar solo archivo específico
   - No requiere cambio en `CLAUDE.md`

---

## 📊 Estadísticas

| Documento | Líneas | Tamaño | Secciones |
|-----------|--------|--------|-----------|
| component-philosophy.md | ~400 | 11KB | 12 |
| i18n-guide.md | ~606 | 16KB | 18 |
| naming-conventions.md | ~48 | 1.4KB | 3 |
| testing-standards.md | ~228 | 6.3KB | 9 |
| security-checklist.md | ~173 | 4.6KB | 3 |
| performance-guide.md | ~87 | 2.4KB | 4 |
| **TOTAL** | **~1,542** | **~42KB** | **49** |

**Original CLAUDE.md:**
- Líneas: 3,931
- Tamaño: 168KB
- Secciones: 245

**Optimización lograda:**
- ✅ 85% reducción en archivo principal
- ✅ 100% de contenido preservado
- ✅ Mejor organización
- ✅ Búsqueda más rápida

---

## 🔗 Ver También

- **CLAUDE.md** - Documento principal optimizado
- **DOCUMENTATION-STANDARDS.md** - Estándares de documentación del proyecto
- **.knowledge/** - Base de conocimiento de errores y soluciones
- **docs/** - Documentación técnica interna

---

## 💡 Tips

1. **Busca antes de leer todo:** Usa Ctrl+F en el archivo específico
2. **Ejemplos primero:** Ve directo a los ejemplos de código
3. **Checklists son oro:** Úsalos antes de commits/deploys
4. **Regresa a CLAUDE.md:** Para el overview general

---

**Última actualización:** 15 de Noviembre 2025
**Mantenido por:** ID.A libre
**Versión:** 2.0 (Optimizada)
