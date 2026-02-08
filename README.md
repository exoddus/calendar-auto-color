# Calendar Auto-Color

Colorea automáticamente tus eventos de Google Calendar según palabras clave en el título o descripción. Los cambios son **permanentes** en el evento, no solo visuales.

## Cómo funciona

```
Creas un evento con "reunión" en el título
        ↓
El trigger de Apps Script detecta el cambio
        ↓
Busca coincidencias con tus reglas
        ↓
Aplica el color configurado (ej: Arándano)
        ↓
El evento queda coloreado permanentemente
```

## Componentes

| Componente | Descripción |
|------------|-------------|
| **Google Apps Script** | Lógica de coloreo, triggers automáticos |
| **Google Spreadsheet** | Almacena reglas y configuración de calendarios |
| **Extensión Chrome** | UI para gestionar reglas visualmente |

## Instalación rápida

### 1. Apps Script (obligatorio)

1. Crea un [nuevo Google Spreadsheet](https://sheets.google.com)
2. Ve a **Extensiones > Apps Script**
3. Copia el contenido de [`apps-script/Code.gs`](apps-script/Code.gs)
4. Ejecuta `initializeSpreadsheet` y autoriza
5. Usa el menú **Calendar Auto-Color > Cargar mis calendarios**
6. Configura tus reglas en la hoja "Reglas"
7. Ejecuta **Calendar Auto-Color > Configurar triggers**

Ver instrucciones detalladas: [`apps-script/INSTALL.md`](apps-script/INSTALL.md)

### 2. Extensión Chrome (opcional)

La extensión te permite gestionar las reglas sin abrir el spreadsheet.

1. Configura credenciales OAuth en Google Cloud Console
2. Carga la extensión en `chrome://extensions/`
3. Conecta con tu spreadsheet

Ver instrucciones detalladas: [`extension/INSTALL.md`](extension/INSTALL.md)

## Configuración de reglas

### Ejemplo de reglas

| Palabra Clave | Color | Buscar En | Activa |
|---------------|-------|-----------|--------|
| reunión | 9 (Arándano) | titulo | Sí |
| urgente | 11 (Tomate) | ambos | Sí |
| 1:1 | 7 (Pavo real) | titulo | Sí |
| vacaciones | 2 (Salvia) | titulo | Sí |
| doctor | 4 (Flamingo) | ambos | Sí |

### Colores disponibles

| ID | Color | Hex |
|----|-------|-----|
| 1 | Lavanda | #7986cb |
| 2 | Salvia | #33b679 |
| 3 | Uva | #8e24aa |
| 4 | Flamingo | #e67c73 |
| 5 | Banana | #f6bf26 |
| 6 | Mandarina | #f4511e |
| 7 | Pavo real | #039be5 |
| 8 | Grafito | #616161 |
| 9 | Arándano | #3f51b5 |
| 10 | Albahaca | #0b8043 |
| 11 | Tomate | #d50000 |

## Características

- **Cambios permanentes**: Modifica el `colorId` real del evento
- **Triggers automáticos**: Funciona cuando creas o editas eventos
- **Múltiples calendarios**: Selecciona cuáles procesar
- **Búsqueda flexible**: En título, descripción o ambos
- **Case insensitive**: "Reunión" y "reunión" coinciden igual
- **Logging**: Registro de acciones en el spreadsheet
- **UI visual**: Extensión para gestionar sin código

## Limitaciones

- Google Apps Script tiene límite de 6 minutos por ejecución
- Los triggers de calendario no indican qué evento específico cambió
- Máximo ~50 eventos procesados por trigger para evitar timeouts
- La extensión requiere configurar OAuth en Google Cloud (gratuito)

## Estructura del proyecto

```
calendar-auto-color/
├── README.md
├── PROGRESS.md
├── apps-script/
│   ├── Code.gs
│   └── INSTALL.md
└── extension/
    ├── manifest.json
    ├── INSTALL.md
    ├── icons/
    ├── popup/
    └── src/
```

## Desarrollo

### Requisitos
- Cuenta de Google
- Chrome (para la extensión)

### Testing
1. Crea un evento de prueba con una palabra clave
2. Verifica en la hoja "Logs" que se procesó
3. Confirma que el color cambió en Google Calendar

## Licencia

MIT
