# CLAUDE.md

**Versión:** 2.0 Optimizada
**Última actualización:** 15 de Noviembre 2025
**Líneas:** ~1000 (reducido de 3,931)

---

## 📋 Documento de Configuración de Proyecto y Estándares de Desarrollo

Este documento contiene los **principios esenciales** y **reglas críticas** que deben seguirse en todos los proyectos para mantener consistencia, calidad y el estilo de desarrollo establecido.

**Para información detallada**, consultar los documentos específicos en `.claude/`

---

## 🎯 Principios Fundamentales (No Negociables)

Todo desarrollo en este proyecto debe cumplir **SIEMPRE** con estos tres pilares:

1. ✅ **Flexibilidad y Reutilización**: Código modular, desacoplado y fácilmente adaptable
2. ✅ **Eficiencia y Rendimiento**: Optimizado, estable y rápido
3. ✅ **Seguridad y Mejores Prácticas**: Validación robusta, sanitización y estándares modernos

---

## 🧬 Filosofía: Componentes Hiper-Genéricos

### Principio Central

Los componentes de este proyecto **NO se diseñan para casos específicos**, sino como **sistemas genéricos configurables** que:

- ✅ Responden rápido a cualquier proyecto del mismo rubro
- ✅ Permiten al cliente crecer sin límites activando funcionalidades
- ✅ Evitan dependencia del desarrollador
- ✅ Usan conceptos genéricos (grupos/valores vs campos específicos)
- ✅ Se adaptan a diferentes negocios con la misma estructura

### Ejemplo Rápido

**❌ Específico (EVITAR):**
```typescript
// Múltiples componentes por tipo de negocio
RestaurantMenu.ts, BarMenu.ts, CafeMenu.ts

// Campos hardcodeados
{ name: 'isHot', type: 'checkbox' }
{ name: 'isCold', type: 'checkbox' }
{ name: 'isSpicy', type: 'checkbox' }
```

**✅ Genérico (CORRECTO):**
```typescript
// Un componente para todos
ProductMenu.ts  // Sirve para restaurante, bar, cafetería, etc.

// Sistema genérico de grupos/valores
attributeGroups: [
  { group: "temperatura", values: ["caliente", "frío", "tibio"] },
  { group: "nivel-picante", values: ["suave", "medio", "picante"] }
]
```

### Checklist Rápido

Antes de crear un componente:
- [ ] ¿Puede servir para múltiples tipos de negocio?
- [ ] ¿Usa sistema de grupos/valores en lugar de campos fijos?
- [ ] ¿Labels son configurables?
- [ ] ¿Features son activables/desactivables?
- [ ] ¿Nombre del componente es genérico?

📖 **Detalle completo:** `.claude/component-philosophy.md`

---

## ⚠️ Reglas Críticas (SIEMPRE)

### 1. No Escribir Código Sin Aprobación

**NUNCA** escribir código directamente. **SIEMPRE** presentar propuesta:

```markdown
## 📋 Propuesta de Cambios

### Objetivo
[Qué se quiere lograr]

### Archivos a Modificar/Crear
- `path/to/file.ts` - [qué cambios]

### Estrategia
[Cómo se implementará]

### Impacto
[Qué se afecta]
```

### 2. Componentes Genéricos, No Específicos

- ❌ `restaurant-menu` → ✅ `product-menu`
- ❌ `gallery-images` → ✅ `media-gallery`
- ❌ `contact-form` → ✅ `dynamic-form`

### 3. Documentación Obligatoria

**CADA componente necesita:**
- [ ] MANIFEST.md técnico
- [ ] .mdx de usuario en `cms/src/docs/`
- [ ] Errores documentados en `.knowledge/`

📖 **Ver:** `DOCUMENTATION-STANDARDS.md`

### 4. Nomenclatura en Inglés

**Código:** Inglés
**Comentarios:** Bilingüe (ES | EN)
**Documentación:** Bilingüe

```typescript
// ✅ CORRECTO
const userName = "Juan"  // Nombre del usuario | User name

// ❌ INCORRECTO
const nombreUsuario = "Juan"
```

📖 **Convenciones completas:** `.claude/naming-conventions.md`

### 5. TypeScript Strict Mode

```json
{
  "compilerOptions": {
    "strict": true,
    "noImplicitAny": true,
    "strictNullChecks": true
  }
}
```

---

## 🌍 Sistema i18n (Payload CMS)

### Principio Básico

**NO hardcodear** textos. Usar sistema i18n profesional:

```typescript
// ❌ INCORRECTO
label: 'Nombre del Producto'

// ✅ CORRECTO
label: ({ t }) => t('product.fields.name')
```

### Estructura Mínima

```typescript
// src/translations/es.ts
export const es = {
  product: {
    fields: {
      name: 'Nombre del Producto',
      price: 'Precio'
    }
  }
}
```

### Configuración

```typescript
// payload.config.ts
import { customTranslationsES } from './translations/es'

i18n: {
  fallbackLanguage: 'en',
  supportedLanguages: {
    en: customTranslationsEN,
    es: customTranslationsES
  }
}
```

📖 **Guía completa:** `.claude/i18n-guide.md`

---

## 📁 Estructura del Proyecto

```
sitio-cms-auto/                         (BASE PRINCIPAL)
├── .claude/                            (Guías detalladas)
│   ├── component-philosophy.md
│   ├── i18n-guide.md
│   ├── naming-conventions.md
│   ├── testing-standards.md
│   ├── security-checklist.md
│   └── performance-guide.md
│
├── .knowledge/                         (Errores y soluciones)
│   ├── payload-cms/
│   └── common-patterns/
│
├── docs/                               (Docs internas)
│   ├── user-guides/
│   ├── technical/
│   └── features/
│
├── cms/
│   ├── src/
│   │   ├── _core/                     (Componentes core)
│   │   ├── _library/                  (Features genéricos)
│   │   │   └── {feature}/
│   │   │       ├── MANIFEST.md        (Docs técnicas)
│   │   │       ├── collections/
│   │   │       ├── global-sections/
│   │   │       └── types.ts
│   │   ├── docs/                      (Docs usuario - EN BUILD)
│   │   │   ├── _templates/
│   │   │   ├── components/
│   │   │   └── guides/
│   │   ├── collections/
│   │   ├── globals/
│   │   └── translations/
│   └── payload.config.ts
│
├── site/
│   └── src/
│       ├── _core/
│       ├── _library/
│       └── pages/
│
├── CLAUDE.md                           (Este archivo)
├── DOCUMENTATION-STANDARDS.md          (Estándares docs)
└── project.config.json                 (Config features)
```

---

## 🧪 Testing

### Reglas Básicas

1. **TDD:** Red → Green → Refactor
2. **Pirámide:** 70% Unit, 20% Integration, 10% E2E
3. **Coverage mínimo:** 80% líneas, 70% branches

### Herramientas

- **Unit:** Vitest
- **Integration:** Vitest + Supertest
- **E2E:** Playwright
- **Component:** Vitest + Testing Library

### Ejemplo Mínimo

```typescript
// src/utils/validator.test.ts
import { describe, it, expect } from 'vitest'
import { validateEmail } from './validator'

describe('validateEmail', () => {
  it('should validate correct email', () => {
    expect(validateEmail('test@example.com')).toBe(true)
  })

  it('should reject invalid email', () => {
    expect(validateEmail('invalid')).toBe(false)
  })
})
```

📖 **Guía completa:** `.claude/testing-standards.md`

---

## 🔒 Seguridad

### Top 5 Mandatorios

1. ✅ **Validación con Zod** en TODO input
2. ✅ **Sanitización** de datos (DOMPurify, SQL parametrizado)
3. ✅ **Variables de entorno** validadas con Zod
4. ✅ **HTTPS + CORS** configurados correctamente
5. ✅ **Rate limiting** en APIs públicas

### Ejemplo Validación

```typescript
import { z } from 'zod'

const UserSchema = z.object({
  email: z.string().email(),
  age: z.number().min(18).max(120)
})

// Usar en API
const result = UserSchema.safeParse(req.body)
if (!result.success) {
  return res.status(400).json({ errors: result.error })
}
```

### Checklist Pre-Deploy

- [ ] Todas las variables en `.env` (no hardcodeadas)
- [ ] Zod schemas en todos los inputs
- [ ] DOMPurify en contenido de usuario
- [ ] Rate limiting activado
- [ ] CORS configurado correctamente
- [ ] HTTPS forzado en producción
- [ ] Dependencias auditadas (`npm audit`)

📖 **Checklist completo:** `.claude/security-checklist.md`

---

## 🚀 Performance

### Principios Básicos

1. ✅ **Lazy loading** de componentes pesados
2. ✅ **Memoization** de cálculos costosos
3. ✅ **Code splitting** por rutas
4. ✅ **Debounce/Throttle** en eventos frecuentes
5. ✅ **Optimizar imágenes** (WebP, lazy load)

### Core Web Vitals Targets

- **LCP:** < 2.5s
- **FID:** < 100ms
- **CLS:** < 0.1

📖 **Guía completa:** `.claude/performance-guide.md`

---

## 📚 Documentación

### Sistema de 4 Niveles

| Nivel | Ubicación | Audiencia | Cuándo |
|-------|-----------|-----------|--------|
| **1** | `.knowledge/` | Dev + IA | Después de resolver errores difíciles |
| **2** | `docs/` | Dev internos | Al completar features |
| **3** | `cms/src/docs/` | Usuario final | OBLIGATORIO por componente |
| **4** | `MANIFEST.md` | Dev implementando | Al crear feature |

### Workflow Obligatorio

Por cada componente:

1. Durante desarrollo → MANIFEST.md
2. Al resolver errores → `.knowledge/`
3. **Al completar → .mdx en `cms/src/docs/`** (OBLIGATORIO)
4. Testing → Usuario sigue tu .mdx

📖 **Estándares completos:** `DOCUMENTATION-STANDARDS.md`

---

## 💬 Comentarios en Código

### Estándar Bilingüe

```typescript
// Función para validar email | Function to validate email
export function validateEmail(email: string): boolean {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return regex.test(email)
}

/**
 * Calcula el total de un carrito de compras
 * Calculates the total of a shopping cart
 *
 * @param items - Productos en el carrito | Products in the cart
 * @returns Total en formato numérico | Total in numeric format
 */
export function calculateTotal(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + (item.price * item.quantity), 0)
}
```

### Cuando Comentar

✅ **SÍ comentar:**
- Lógica compleja o no obvia
- Workarounds o soluciones temporales
- TODOs y FIXMEs
- Decisiones de diseño importantes

❌ **NO comentar:**
- Código auto-explicativo
- Obviedades
- Código comentado (usar git)

---

## 📦 Gestión de Dependencias

### Reglas de Instalación

```bash
# ✅ SIEMPRE usar exact versions
pnpm add -E package-name

# ✅ Analizar antes de instalar
pnpm why package-name

# ❌ NUNCA instalar sin revisar
pnpm add package-name  # Sin -E
```

### Actualización Regular

```bash
# Revisar updates
pnpm outdated

# Auditar vulnerabilidades
pnpm audit

# Fix automático
pnpm audit --fix
```

---

## 🎨 Estándares de Código

### Formato Automático

```json
// .prettierrc
{
  "semi": false,
  "singleQuote": true,
  "tabWidth": 2,
  "trailingComma": "es5"
}
```

### Principios Clean Code

1. **Funciones pequeñas:** < 20 líneas idealmente
2. **Una responsabilidad:** Cada función hace UNA cosa
3. **Nombres descriptivos:** `getUserById` no `get`
4. **Evitar magic numbers:** Usar constantes
5. **DRY:** Don't Repeat Yourself

### Ejemplo Ideal

```typescript
// ✅ CORRECTO
const MAX_LOGIN_ATTEMPTS = 3
const LOCK_TIME_MINUTES = 15

async function checkLoginAttempts(userId: string): Promise<boolean> {
  const attempts = await getLoginAttempts(userId)
  return attempts < MAX_LOGIN_ATTEMPTS
}
```

---

## 🔄 Git y Control de Versiones

### Commits Convencionales

```bash
feat: add product filtering
fix: resolve price calculation bug
docs: update API documentation
refactor: simplify authentication logic
test: add unit tests for validator
chore: update dependencies
```

### Branch Strategy

- `main` → Producción
- `develop` → Desarrollo
- `feature/nombre` → Nuevas features
- `fix/nombre` → Bug fixes
- `hotfix/nombre` → Fixes urgentes

---

## 📊 Monitoreo y Logging

### Niveles de Log

```typescript
logger.error('Critical error', { error, context })  // Errores críticos
logger.warn('Warning message', { context })         // Advertencias
logger.info('Info message', { data })               // Información general
logger.debug('Debug details', { details })          // Solo development
```

### Qué NO Loggear

- ❌ Contraseñas
- ❌ Tokens
- ❌ Información sensible de usuario
- ❌ Claves API

---

## 🔗 Referencias Rápidas

### Documentos Detallados

- 🧬 **Filosofía de Componentes:** `.claude/component-philosophy.md`
- 🌍 **Sistema i18n:** `.claude/i18n-guide.md`
- 📝 **Nomenclatura:** `.claude/naming-conventions.md`
- 🧪 **Testing:** `.claude/testing-standards.md`
- 🔒 **Seguridad:** `.claude/security-checklist.md`
- 🚀 **Performance:** `.claude/performance-guide.md`

### Estándares del Proyecto

- 📚 **Documentación:** `DOCUMENTATION-STANDARDS.md`
- 🔍 **Base de Conocimiento:** `.knowledge/README.md`
- 🗂️ **Features:** `_library/{feature}/MANIFEST.md`

---

## ✅ Checklists Rápidos

### Pre-Commit

- [ ] Código sin errores de linter
- [ ] Tests pasan
- [ ] Comentarios bilingües
- [ ] Sin console.log

### Pre-Push

- [ ] Build exitoso
- [ ] Tests con coverage > 80%
- [ ] Sin vulnerabilidades críticas
- [ ] Documentación actualizada

### Pre-Deploy

- [ ] Variables de entorno configuradas
- [ ] Build de producción exitoso
- [ ] Tests E2E pasan
- [ ] Checklist de seguridad completo
- [ ] Performance verificado (Lighthouse)

---

## 🆘 Soporte

### Problemas Comunes

1. **Error en build** → Ver `.knowledge/` para errores conocidos
2. **Configuración feature** → Ver `_library/{feature}/MANIFEST.md`
3. **Uso de componente** → Ver `cms/src/docs/components/{nombre}.mdx`
4. **Arquitectura** → Ver `docs/technical/architecture.md`

### Documentación Adicional

- **Usuario final:** `cms/src/docs/`
- **Desarrollador:** `docs/technical/`
- **Troubleshooting:** `.knowledge/`

---

## 📋 DOCUMENTACIÓN OBLIGATORIA

**IMPORTANTE:** Este proyecto tiene estándares estrictos de documentación.

**Antes de crear o modificar cualquier componente, leer:**

```
sitio-cms-auto/DOCUMENTATION-STANDARDS.md
```

### Resumen de estándares:

1. **Base de Conocimiento** (`.knowledge/`)
   - Documentar errores técnicos y soluciones
   - Actualizar después de resolver problemas difíciles

2. **Documentación Técnica** (`docs/`)
   - Para desarrolladores de ID.A libre
   - Arquitectura, implementación, deployment

3. **Documentación de Usuario** (`cms/src/docs/*.mdx`)
   - **OBLIGATORIO para cada componente**
   - Usar template: `cms/src/docs/_templates/component-template.mdx`
   - Guías paso a paso, capturas, ejemplos, FAQs
   - Se incluye en el build para usuarios finales

4. **MANIFEST.md** (`_library/{feature}/MANIFEST.md`)
   - Documentación técnica del feature
   - Configuración, interfaces, uso

### Checklist antes de completar un feature:
- [ ] MANIFEST.md actualizado
- [ ] .mdx creado en cms/src/docs/components/
- [ ] Capturas de pantalla incluidas
- [ ] Mínimo 2 ejemplos prácticos
- [ ] Errores documentados en .knowledge/

**VER:** `DOCUMENTATION-STANDARDS.md` para detalles completos.

---

**Fin del CLAUDE.md v2.0 Optimizado**

**Recuerda:** Este documento contiene solo lo esencial. Para información detallada, consultar los documentos específicos en `.claude/` y las otras ubicaciones referenciadas.

**Backup del original:** `CLAUDE.md.backup` (3,931 líneas)
**Versión optimizada:** `CLAUDE.md` (~1,000 líneas - 75% reducción)
