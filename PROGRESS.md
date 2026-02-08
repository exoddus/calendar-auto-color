# Calendar Auto-Color - Registro de Progreso

## Configuración elegida
- **Almacenamiento de reglas**: Google Spreadsheet
- **Calendarios**: Seleccionables por el usuario
- **Eventos a procesar**: Solo nuevos/editados (triggers automáticos)
- **Tipo de matching**: Contiene texto (substring)

---

## Fases del proyecto

### Fase 1: Google Apps Script + Spreadsheet ✅
- [x] Crear estructura del spreadsheet de reglas
- [x] Script principal con lógica de coloreo
- [x] Función para leer reglas del spreadsheet
- [x] Función para procesar evento y asignar color
- [x] Configurar triggers (onCreate, onUpdate)
- [x] Hoja de configuración de calendarios activos
- [x] Menú personalizado en el spreadsheet
- [x] Instrucciones de instalación

### Fase 2: Extensión de navegador ✅
- [x] Estructura básica de la extensión (manifest.json)
- [x] Popup UI para gestionar reglas
- [x] Conexión con Google Sheets API
- [x] CRUD de reglas desde la extensión
- [x] Selector de calendarios
- [x] Vista previa de colores
- [x] Instrucciones de instalación

### Fase 3: Pulido y documentación 🔄
- [ ] README principal con visión general
- [ ] Manejo de errores robusto
- [ ] Validaciones adicionales
- [ ] Iconos PNG finales (actualmente SVG placeholder)

---

## Historial de commits

| Fecha | Commit | Descripción |
|-------|--------|-------------|
| 2026-02-08 | 299058c | Fase 1: Google Apps Script + Spreadsheet |
| 2026-02-08 | pending | Fase 2: Extensión de navegador |

---

## Estructura del proyecto

```
calendar-auto-color/
├── PROGRESS.md              # Este archivo
├── apps-script/
│   ├── Code.gs              # Script principal de Google Apps Script
│   └── INSTALL.md           # Instrucciones de instalación
├── extension/
│   ├── manifest.json        # Configuración de la extensión
│   ├── INSTALL.md           # Instrucciones de instalación
│   ├── icons/
│   │   └── icon.svg         # Icono placeholder
│   ├── popup/
│   │   ├── popup.html       # UI del popup
│   │   ├── popup.css        # Estilos
│   │   └── popup.js         # Lógica del popup
│   └── src/
│       └── background.js    # Service worker
└── docs/                    # Documentación adicional
```

---

## Notas técnicas

### Colores disponibles en Google Calendar (colorId)
| ID | Color |
|----|-------|
| 1  | Lavanda |
| 2  | Salvia |
| 3  | Uva |
| 4  | Flamingo |
| 5  | Banana |
| 6  | Mandarina |
| 7  | Pavo real |
| 8  | Grafito |
| 9  | Arándano |
| 10 | Albahaca |
| 11 | Tomate |

### Flujo de datos
```
Usuario crea evento → Trigger detecta cambio → Apps Script lee reglas →
Busca coincidencias → Aplica colorId al evento → Log en spreadsheet
```

### Flujo de la extensión
```
Usuario abre popup → Lee reglas de Sheets API → Muestra UI →
Usuario modifica regla → Guarda en Sheets API → Apps Script usa nuevas reglas
```

### Pendiente para producción
- [ ] Convertir icon.svg a PNGs (16, 48, 128)
- [ ] Publicar en Chrome Web Store (opcional)
- [ ] Tests automatizados
