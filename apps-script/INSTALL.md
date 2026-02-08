# Instalación de Calendar Auto-Color (Apps Script)

## Paso 1: Crear el Spreadsheet

1. Ve a [Google Sheets](https://sheets.google.com)
2. Crea un nuevo spreadsheet
3. Nómbralo "Calendar Auto-Color"

## Paso 2: Añadir el Script

1. En el spreadsheet, ve a **Extensiones > Apps Script**
2. Borra el código de ejemplo (`function myFunction() {}`)
3. Copia y pega todo el contenido de `Code.gs`
4. Guarda el proyecto (Ctrl+S o Cmd+S)

## Paso 3: Autorizar

1. Ejecuta la función `initializeSpreadsheet` desde el editor:
   - Selecciona `initializeSpreadsheet` en el dropdown
   - Haz clic en "Ejecutar"
2. Google pedirá permisos:
   - Haz clic en "Revisar permisos"
   - Selecciona tu cuenta
   - Haz clic en "Avanzado" > "Ir a Calendar Auto-Color (no seguro)"
   - Haz clic en "Permitir"

## Paso 4: Configurar

1. Vuelve al Spreadsheet (se habrá creado la hoja "Reglas")
2. Usa el menú **Calendar Auto-Color > Cargar mis calendarios**
3. En la hoja "Calendarios", marca con "Sí" los calendarios que quieras procesar
4. Configura tus reglas en la hoja "Reglas"

## Paso 5: Activar

1. Usa el menú **Calendar Auto-Color > Configurar triggers**
2. ¡Listo! Los eventos nuevos se colorearán automáticamente

## Estructura del Spreadsheet

### Hoja "Reglas"
| Palabra Clave | Color ID | Buscar En | Activa |
|---------------|----------|-----------|--------|
| reunión       | 9        | titulo    | Sí     |
| urgente       | 11       | ambos     | Sí     |
| 1:1           | 7        | titulo    | Sí     |

### Hoja "Calendarios"
| Calendar ID | Nombre | Activo |
|-------------|--------|--------|
| tu@email.com | Mi calendario | Sí |

### Hoja "Logs"
Registro automático de acciones realizadas.

## Colores Disponibles

| ID | Color | Uso sugerido |
|----|-------|--------------|
| 1  | Lavanda | Personal |
| 2  | Salvia | Opcional |
| 3  | Uva | Creativo |
| 4  | Flamingo | Social |
| 5  | Banana | Recordatorios |
| 6  | Mandarina | Importante |
| 7  | Pavo real | 1:1 / Meetings |
| 8  | Grafito | Bloqueado |
| 9  | Arándano | Reuniones |
| 10 | Albahaca | Completado |
| 11 | Tomate | Urgente |

## Solución de Problemas

### El trigger no funciona
- Verifica que el calendario esté marcado como activo
- Revisa los logs en la hoja "Logs"
- Reintenta: Eliminar triggers > Configurar triggers

### No se aplica el color
- Verifica que la regla esté marcada como "Sí" en Activa
- Revisa que "Buscar En" sea correcto (titulo/descripcion/ambos)
- La palabra clave es case-insensitive

### Límites
- Google Apps Script tiene límite de 6 minutos por ejecución
- Máximo ~50 eventos procesados por trigger
