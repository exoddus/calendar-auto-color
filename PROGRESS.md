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

### Fase 3: Pulido y documentación ✅
- [x] README principal con visión general
- [x] Documentación completa de instalación (docs/INSTALACION.md)
- [x] Iconos PNG generados (16, 48, 128)
- [x] Script de generación de iconos

---

## Historial de commits

| Fecha | Commit | Descripción |
|-------|--------|-------------|
| 2026-02-08 | 299058c | Fase 1: Google Apps Script + Spreadsheet |
| 2026-02-08 | 5af144d | Fase 2: Extensión de navegador |
| 2026-02-08 | pending | Fase 3: README y documentación final |

---

## Estructura del proyecto

```
calendar-auto-color/
├── README.md                # Documentación principal
├── PROGRESS.md              # Este archivo
├── apps-script/
│   ├── Code.gs              # Script principal de Google Apps Script
│   └── INSTALL.md           # Instrucciones de instalación
└── extension/
    ├── manifest.json        # Configuración de la extensión
    ├── INSTALL.md           # Instrucciones de instalación
    ├── icons/
    │   └── icon.svg         # Icono placeholder
    ├── popup/
    │   ├── popup.html       # UI del popup
    │   ├── popup.css        # Estilos
    │   └── popup.js         # Lógica del popup
    └── src/
        └── background.js    # Service worker
```

---

## Estado: COMPLETADO ✅

El proyecto está listo para usar. Sigue las instrucciones en README.md para instalarlo.

### Mejoras futuras opcionales
- [x] Convertir icon.svg a PNGs (16, 48, 128) ✅
- [ ] Publicar en Chrome Web Store
- [ ] Tests automatizados
- [ ] Soporte para regex en palabras clave
- [ ] Prioridad de reglas (primera coincidencia gana vs última)
- [ ] Notificaciones cuando se colorea un evento
