# Documentación del Sistema

Este directorio contiene toda la documentación del sistema de templates modular.

## Estructura de Documentación

### 📘 `/docs/user-guides/` - Guías para Usuarios Finales

**Audiencia:** Clientes, editores de contenido, administradores del sitio

**Contenido:**
- Guías paso a paso con capturas de pantalla
- Casos de uso comunes
- Preguntas frecuentes
- Tutoriales en video (links)

**Ejemplos:**
- `como-agregar-productos.md`
- `crear-grupos-atributos.md`
- `gestionar-menu-restaurante.md`

---

### 🔧 `/docs/technical/` - Documentación Técnica

**Audiencia:** Desarrolladores implementando o modificando el sistema

**Contenido:**
- Arquitectura del sistema
- Guías de integración
- API references
- Deployment guides

**Ejemplos:**
- `architecture-overview.md`
- `payload-config-guide.md`
- `astro-integration.md`
- `deployment.md`

---

### 📦 `/docs/features/` - Documentación de Features

**Audiencia:** Desarrolladores evaluando o implementando features específicos

**Contenido:**
- Overview de cada feature
- Configuración disponible
- Ejemplos de uso
- Casos de implementación

**Nota:** Cada feature también tiene su `MANIFEST.md` técnico en `_library/{feature}/MANIFEST.md`

---

## Diferencia con .knowledge/

| Aspecto | `/docs/` | `/.knowledge/` |
|---------|----------|----------------|
| **Propósito** | Documentación formal y completa | Aprendizajes y errores específicos |
| **Audiencia** | Usuarios y desarrolladores | Desarrolladores y agentes IA |
| **Formato** | Estructurado, completo, profesional | Notas, troubleshooting, patterns |
| **Contenido** | Cómo usar el sistema | Cómo evitar errores comunes |
| **Ejemplo** | "Guía completa de Grupos de Atributos" | "Error: key not found en i18n" |

---

## Cómo Contribuir

1. **Documentación de usuario:** Incluir capturas de pantalla, ser claro y conciso
2. **Documentación técnica:** Incluir código de ejemplo, diagramas cuando sea posible
3. **Mantener actualizado:** Revisar docs cuando se actualicen features
4. **Links cruzados:** Referenciar otras secciones de documentación relevante

---

## Estado Actual

- ✅ Estructura creada
- ✅ Base de conocimiento (.knowledge/) iniciada
- ⏳ Guías de usuario pendientes (siguiente paso)
- ⏳ Documentación técnica completa pendiente
- ⏳ Documentación de features en progreso (MANIFEST.md parciales)
