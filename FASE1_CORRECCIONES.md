# Correcciones Post-FASE 1

**Fecha:** 2024-11-14
**Contexto:** Después de mover componentes a `_core/`, se encontraron errores de imports relativos

---

## 🔧 Errores Corregidos

### 1. **GeneralSite.ts - Import de runCreateCss**

**Error:**
```
Module not found: Can't resolve '../utils/runCreateCss'
```

**Archivo:** `cms/src/_core/globals/GeneralSite.ts`

**Corrección:**
```typescript
// Antes
import { runCreateCss } from '../utils/runCreateCss';

// Después
import { runCreateCss } from '../../utils/runCreateCss';
```

**Razón:** Al mover de `globals/` a `_core/globals/`, se agregó un nivel más de profundidad.

---

### 2. **Nav.astro - Import de NavMenu**

**Error:**
```
Could not import `../components/ui/NavMenu.svelte`
```

**Archivo:** `site/src/_core/layouts/Nav.astro`

**Correcciones:**
```typescript
// Antes
import NavMenu from '../components/ui/NavMenu.svelte';
import '../components/ui/NavMenu.css'

// Después
import NavMenu from '../../components/ui/NavMenu.svelte';
import '../../components/ui/NavMenu.css'
```

**Razón:** Al mover de `layouts/` a `_core/layouts/`, se agregó un nivel más de profundidad.

---

### 3. **Footer.astro - Import de MainFooter**

**Error:**
```
Could not import `../components/site/MainFooter.astro`
```

**Archivo:** `site/src/_core/layouts/Footer.astro`

**Corrección:**
```typescript
// Antes
import MainFooter from '../components/site/MainFooter.astro';

// Después
import MainFooter from '../../components/site/MainFooter.astro';
```

**Razón:** Al mover de `layouts/` a `_core/layouts/`, se agregó un nivel más de profundidad.

---

## ✅ Verificación de Imports en _core/

Se revisaron todos los archivos en `_core/` y se confirmó que los siguientes imports son **CORRECTOS**:

### CMS (`cms/src/_core/`)
- ✅ `collections/Users.ts` - Sin imports relativos externos
- ✅ `collections/Media.ts` - Sin imports relativos externos
- ✅ `collections/Responsive.ts` - Sin imports relativos externos
- ✅ `globals/System.ts` - Sin imports relativos externos
- ✅ `globals/GeneralSite.ts` - Import corregido ✓
- ✅ `globals/Footer.ts` - Sin imports relativos externos

### Site (`site/src/_core/`)

**Layouts:**
- ✅ `layouts/Layout.astro` - Todos los imports usan `../../` correctamente
- ✅ `layouts/Section.astro` - Sin imports externos
- ✅ `layouts/SectionNoMargin.astro` - Sin imports externos
- ✅ `layouts/Nav.astro` - Imports corregidos ✓
- ✅ `layouts/Footer.astro` - Import corregido ✓

**UI:**
- ✅ `ui/TagPicture.astro` - Usa `../../lib/imageSourceFilter` ✓
- ✅ `ui/TagImg.astro` - Sin imports externos
- ✅ `ui/Loader.astro` - Usa `../../assets/img/ajax.webp` ✓

---

## 📋 Patrón de Rutas Relativas

### Desde `_core/collections/` o `_core/globals/`
```
cms/src/_core/globals/File.ts
└─> ../../utils/        → cms/src/utils/
└─> ../../collections/  → cms/src/collections/
```

### Desde `_core/layouts/`
```
site/src/_core/layouts/File.astro
└─> ../../layouts/      → site/src/layouts/
└─> ../../components/   → site/src/components/
└─> ../../utils/        → site/src/utils/
└─> ../../lib/          → site/src/lib/
└─> ../../assets/       → site/src/assets/
└─> ../../stores/       → site/src/stores/
└─> ../../types/        → site/src/types/
```

### Desde `_core/ui/`
```
site/src/_core/ui/File.astro
└─> ../../lib/          → site/src/lib/
└─> ../../assets/       → site/src/assets/
```

---

## 🎯 Regla General

**Cuando un archivo está en `_core/`:**
- Si el target está en la raíz de `src/`, usar `../../target/`
- Si el target está en otro subdirectorio de `src/`, usar `../../target/`
- **Nunca** usar `../` desde `_core/` (sube solo un nivel, no sale de `_core/`)

**Fórmula:**
```
Desde: src/_core/SUBDIRECTORY/file.ts
Hacia: src/TARGET/
Ruta:  ../../TARGET/
```

---

### 4. **BtnWhatsApp.astro - Import de TagImg**

**Error:**
```
Could not import `./TagImg.astro`
```

**Archivo:** `site/src/components/ui/BtnWhatsApp.astro`

**Corrección:**
```typescript
// Antes
import TagImg from "./TagImg.astro";

// Después
import TagImg from "../../_core/ui/TagImg.astro";
```

**Razón:** `TagImg.astro` fue movido de `components/ui/` a `_core/ui/`.

---

### 5. **Slide.astro - Import de TagPicture**

**Error:**
```
Could not import TagPicture from "../ui/TagPicture.astro"
```

**Archivo:** `site/src/components/ui/Slide.astro`

**Corrección:**
```typescript
// Antes
import TagPicture from "../ui/TagPicture.astro";

// Después
import TagPicture from "../../_core/ui/TagPicture.astro";
```

**Razón:** `TagPicture.astro` fue movido de `components/ui/` a `_core/ui/`.

---

## ✅ Estado Final

Todos los imports en `_core/` han sido verificados y corregidos. El proyecto debería correr sin errores en:
- ✅ `pnpm dev:cms`
- ✅ `pnpm dev:site`

---

## 📝 Lección Aprendida

Al mover archivos a subdirectorios más profundos (`_core/`), **SIEMPRE** hay que:
1. ✅ Verificar imports desde el archivo movido
2. ✅ Agregar un `../` adicional por cada nivel agregado
3. ✅ Buscar en TODOS los archivos del directorio movido
4. ✅ Probar la compilación antes de considerar completo

---

**Corregido por:** Claude Code
**Fecha:** 2024-11-14
**Versión:** 1.0.1
