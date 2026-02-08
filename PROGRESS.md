# Calendar Auto-Color - Registro de Progreso

## Configuración elegida
- **Almacenamiento de reglas**: Google Spreadsheet
- **Calendarios**: Seleccionables por el usuario
- **Eventos a procesar**: Solo nuevos/editados (triggers automáticos)
- **Tipo de matching**: Contiene texto (substring)

---

## Fases del proyecto

### Fase 1: Google Apps Script + Spreadsheet
- [ ] Crear estructura del spreadsheet de reglas
- [ ] Script principal con lógica de coloreo
- [ ] Función para leer reglas del spreadsheet
- [ ] Función para procesar evento y asignar color
- [ ] Configurar triggers (onCreate, onUpdate)
- [ ] Hoja de configuración de calendarios activos
- [ ] Menú personalizado en el spreadsheet
- [ ] Testing manual

### Fase 2: Extensión de navegador
- [ ] Estructura básica de la extensión (manifest.json)
- [ ] Popup UI para gestionar reglas
- [ ] Conexión con Google Sheets API
- [ ] CRUD de reglas desde la extensión
- [ ] Selector de calendarios
- [ ] Vista previa de colores

### Fase 3: Pulido y documentación
- [ ] Documentación de instalación
- [ ] Manejo de errores robusto
- [ ] Logs de actividad
- [ ] Optimizaciones de rendimiento

---

## Historial de commits

| Fecha | Commit | Descripción |
|-------|--------|-------------|
| - | - | Proyecto iniciado |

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

### Estructura del Spreadsheet
- **Hoja "Reglas"**: palabra_clave | color_id | buscar_en (titulo/descripcion/ambos) | activa
- **Hoja "Calendarios"**: calendar_id | nombre | activo
- **Hoja "Logs"**: fecha | evento | accion | resultado
