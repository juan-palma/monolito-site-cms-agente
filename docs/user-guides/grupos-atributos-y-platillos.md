# Guía de Usuario: Grupos de Atributos y Platillos

**Fecha:** 15 de Noviembre 2025
**Versión:** 2.0.0

---

## 🎯 Introducción

En la FASE 2.1 se implementaron dos nuevas secciones en el panel admin del CMS:

1. **Configuración → Grupos de Atributos**
2. **Productos → Platillos**

Esta guía explica qué son, para qué sirven, y cómo usarlos.

---

## 📋 Sección 1: Grupos de Atributos

### ¿Qué son?

Los **Grupos de Atributos** son categorías personalizables que te permiten clasificar y etiquetar tus productos sin necesidad de programación.

### ¿Para qué sirven?

Imagina que tienes un restaurante y quieres que tus platillos muestren:
- 🌡️ **Temperatura:** Caliente, Frío, Tibio
- 🌶️ **Nivel de Picante:** Suave, Medio, Picante, Muy Picante
- 🥗 **Restricciones Dietéticas:** Vegano, Sin Gluten, Sin Lactosa
- 🍗 **Ingrediente Principal:** Pollo, Res, Cerdo, Pescado, Vegetariano

En lugar de tener campos fijos que solo funcionen para restaurantes, el sistema te permite **crear tus propios grupos** con los valores que necesites.

### Ventajas

✅ **Flexibilidad total** - Crea tantos grupos como necesites
✅ **Sin código** - Todo desde el panel admin
✅ **Multiidioma** - Soporte para español e inglés
✅ **Visual** - Puedes agregar íconos y colores
✅ **Filtrable** - Habilita filtros en el frontend

### ¿Cómo crear un Grupo de Atributos?

#### Paso 1: Ir a Configuración → Grupos de Atributos

En el panel lateral izquierdo, busca la sección "Configuración" y haz clic en "Grupos de Atributos".

#### Paso 2: Hacer clic en "Create New"

En la esquina superior derecha, haz clic en el botón "Create New Attribute Group".

#### Paso 3: Llenar los campos

**Nombre del Grupo** (requerido)
- Identificador único en formato kebab-case
- Ejemplo: `temperatura`, `nivel-picante`, `restricciones-dieteticas`
- ⚠️ Solo minúsculas, sin espacios, separado por guiones

**Nombre de Visualización** (opcional)
- El nombre amigable que verán los usuarios
- Ejemplo: "Temperatura", "Nivel de Picante"
- 🌍 Multiidioma: puedes tener versiones en español e inglés

**Valores Posibles** (requerido, mínimo 1)
- Aquí defines todos los valores posibles para este grupo
- Por cada valor puedes configurar:
  - **Valor:** Identificador (ej: `caliente`, `frio`)
  - **Valor de Visualización:** Nombre amigable (ej: "Caliente ☕", "Frío 🧊")
  - **Ícono:** Emoji o ícono opcional (ej: "🌶️", "🥗", "🔥")
  - **Color:** Código hexadecimal para etiquetas (ej: `#FF5733`)

**Habilitar Filtros**
- ✅ Activado: Este grupo aparecerá como filtro en el frontend
- ❌ Desactivado: Solo se mostrará como información del producto

**Orden de Clasificación** (opcional)
- Número que determina el orden en que aparecen los filtros
- Números menores aparecen primero

**Activo**
- ✅ Activado: El grupo está disponible para usar
- ❌ Desactivado: No aparecerá en las opciones

#### Paso 4: Guardar

Haz clic en "Save" para crear el grupo.

### Ejemplos de Grupos de Atributos

#### Ejemplo 1: Restaurante

```
Grupo: temperatura
- Caliente ☕
- Tibio 🌡️
- Frío 🧊
- Helado ❄️

Grupo: nivel-picante
- Suave 🟢
- Medio 🟡
- Picante 🟠
- Muy Picante 🔴

Grupo: restricciones-dieteticas
- Vegano 🌱
- Vegetariano 🥗
- Sin Gluten 🚫🌾
- Sin Lactosa 🚫🥛
- Kosher ✡️
```

#### Ejemplo 2: Cafetería

```
Grupo: tipo-cafe
- Espresso
- Americano
- Cappuccino
- Latte
- Mocha

Grupo: origen
- Colombia 🇨🇴
- Brasil 🇧🇷
- Etiopía 🇪🇹
- Guatemala 🇬🇹

Grupo: tostado
- Claro
- Medio
- Oscuro
```

---

## 🍽️ Sección 2: Platillos (Productos)

### ¿Qué son?

Los **Platillos** (o Productos) son los ítems que aparecerán en tu menú o catálogo en el sitio web.

**Nota:** El nombre "Platillos" se configuró específicamente para restaurantes, pero el sistema es genérico. En otros proyectos puede llamarse "Productos", "Bebidas", "Artículos", etc.

### ¿Para qué sirven?

Esta colección te permite:
- Crear productos/platillos con nombre, descripción y precio
- Subir imagen principal para cada producto
- Asignar grupos de atributos (temperatura, ingredientes, etc.)
- Controlar qué productos están activos/visibles
- Organizar tu catálogo de manera estructurada

### ¿Cómo crear un Platillo?

#### Paso 1: Ir a Productos → Platillos

En el panel lateral izquierdo, busca la sección "Productos" y haz clic en "Platillos".

#### Paso 2: Hacer clic en "Create New"

En la esquina superior derecha, haz clic en "Create New Product Menu".

#### Paso 3: Llenar los campos

**Campos Básicos:**

**Nombre del Producto** (requerido)
- El nombre que verán los clientes
- Ejemplo: "Tacos al Pastor", "Enchiladas Verdes"
- 🌍 Multiidioma: versiones en español e inglés

**Descripción Corta** (opcional)
- Resumen breve de 1-2 líneas
- Aparece en las tarjetas de producto
- Ejemplo: "Deliciosos tacos con carne marinada, piña y cilantro"

**Imagen Principal** (opcional)
- Foto principal del producto
- Se mostrará en listas y detalles
- **Tip:** Usa imágenes de buena calidad, preferiblemente 1200x900px

**Precio** (requerido en esta configuración)
- Precio base del producto
- Ejemplo: 89.00
- No incluyas el símbolo de moneda, solo el número

**Descripción Detallada** (opcional)
- Descripción completa con formato rico (negritas, listas, etc.)
- Usa el editor para dar formato al texto

**Grupos de Atributos** (opcional)
- Aquí asignas los grupos que creaste anteriormente
- Por ejemplo:
  - **Grupo:** temperatura → **Valores:** Caliente
  - **Grupo:** nivel-picante → **Valores:** Medio
  - **Grupo:** ingrediente-principal → **Valores:** Cerdo

**Nota:** Puedes agregar múltiples valores para el mismo grupo. Por ejemplo, un platillo puede ser tanto "Vegano" como "Sin Gluten".

**Configuración de Visualización:**

Esta sección controla cómo se muestra el producto en el frontend.

**Producto Activo** (sidebar derecho)
- ✅ Activado: El producto aparece en el sitio
- ❌ Desactivado: Oculto (útil para productos temporales)

#### Paso 4: Guardar

Haz clic en "Save" para crear el platillo.

### Ejemplo Completo: Crear un Platillo

```
Nombre: Tacos al Pastor
Descripción Corta: Tradicionales tacos de cerdo marinado con piña y cilantro
Precio: 89.00

Grupos de Atributos:
- temperatura: Caliente
- nivel-picante: Medio
- ingrediente-principal: Cerdo
- restricciones-dieteticas: (ninguna)

Producto Activo: ✅ Sí
```

---

## 🔄 ¿Cómo se conectan ambas secciones?

```
┌─────────────────────────┐
│ Grupos de Atributos     │
│ (Configuración)         │
├─────────────────────────┤
│ • temperatura           │
│   - Caliente            │
│   - Frío                │
│   - Tibio               │
│                         │
│ • nivel-picante         │
│   - Suave               │
│   - Medio               │
│   - Picante             │
└─────────────┬───────────┘
              │
              │ Se usan en...
              ↓
┌─────────────────────────┐
│ Platillos               │
│ (Productos)             │
├─────────────────────────┤
│ Tacos al Pastor         │
│ • temperatura: Caliente │
│ • nivel-picante: Medio  │
│                         │
│ Ensalada César          │
│ • temperatura: Frío     │
│ • nivel-picante: Suave  │
└─────────────────────────┘
```

**Proceso:**
1. Primero creas los **Grupos de Atributos** con sus valores
2. Luego creas los **Platillos** y les asignas valores de esos grupos
3. En el frontend, los usuarios podrán filtrar por esos atributos

---

## ❓ Preguntas Frecuentes

### ¿Por qué no vi estas secciones antes?

Estas secciones se agregaron en la **FASE 2.1** como parte del sistema de "product-menu" genérico. No estaban en la planeación inicial porque el sistema evolucionó de un "menú de restaurante" específico a un "sistema de productos" genérico que puede usarse para cualquier tipo de negocio.

### ¿Son obligatorios los Grupos de Atributos?

No. Son opcionales. Puedes crear productos sin asignarles ningún grupo de atributos. Son útiles cuando quieres:
- Ofrecer filtros en el frontend
- Mostrar características específicas de productos
- Permitir búsquedas por atributos

### ¿Puedo cambiar "Platillos" a "Productos"?

Sí, esto se configura en el archivo `payload.config.ts`. Un desarrollador puede cambiar:

```typescript
labels: {
  singular: 'Producto',  // antes: 'Platillo'
  plural: 'Productos'    // antes: 'Platillos'
}
```

### ¿Los atributos se muestran automáticamente en el sitio web?

Depende de cómo el desarrollador haya configurado el frontend. Los atributos están disponibles para mostrarse, pero el diseño y presentación se configura en los componentes de Astro.

### ¿Puedo tener productos sin precio?

Sí, en la configuración actual el precio es opcional. Si no ingresas precio, el producto se mostrará sin él (útil para productos "bajo pedido" o "consultar precio").

### ¿Puedo agregar más campos a los productos?

Sí, pero requiere modificar la configuración en `payload.config.ts`. Un desarrollador puede activar features adicionales como:
- Variantes (tamaños, paquetes)
- Historia del producto
- Galería de imágenes
- Descuentos

---

## 🎓 Próximos Pasos

1. ✅ **Crear Grupos de Atributos** que necesites para tu negocio
2. ✅ **Crear algunos Platillos de prueba** con diferentes atributos
3. ✅ **Verificar en el frontend** cómo se muestran (ver siguiente sección)
4. ✅ **Ajustar y refinar** según necesites

---

## 🔍 ¿Por qué no se ven productos en el frontend?

Si ya creaste productos pero no aparecen en el sitio web, las posibles causas son:

### 1. No has creado productos todavía
- Ve a Productos → Platillos
- Haz clic en "Create New"
- Llena los campos y guarda

### 2. Los productos están inactivos
- Edita el producto
- Verifica que "Producto Activo" esté ✅ marcado
- Guarda los cambios

### 3. El filtro de categorías está activo
En PageHome global hay un campo llamado "Categorías a Mostrar" (areas):
- Si está vacío: muestra TODOS los productos
- Si tiene valores: solo muestra productos de esas categorías

**Solución:** Deja el campo vacío o asegúrate de que los productos tengan las categorías correctas.

### 4. Problemas de caché
- Reinicia el servidor de desarrollo: Ctrl+C y luego `pnpm run dev`
- Limpia la caché del navegador: Ctrl+Shift+R (Windows) o Cmd+Shift+R (Mac)

### 5. Error en la consulta a la base de datos
- Revisa la terminal del servidor
- Busca errores relacionados con "product-menu" o "cmsCollections"

---

## 📞 Soporte

Si tienes dudas o problemas:
1. Revisa esta guía completa
2. Consulta la documentación técnica en `/docs/technical/`
3. Contacta al equipo de desarrollo

---

**Última actualización:** 15 de Noviembre 2025
**Siguiente actualización:** Cuando se agreguen nuevas features
