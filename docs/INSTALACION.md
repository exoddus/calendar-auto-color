# Guía de Instalación Completa - Calendar Auto-Color

## Parte 1: Google Apps Script (obligatorio)

### Paso 1.1: Crear el Spreadsheet

1. Ve a [sheets.google.com](https://sheets.google.com)
2. Crea un **nuevo spreadsheet en blanco**
3. Renómbralo a "Calendar Auto-Color" (o el nombre que prefieras)

### Paso 1.2: Abrir el editor de Apps Script

1. En el spreadsheet, ve a **Extensiones > Apps Script**
2. Se abrirá una nueva pestaña con el editor de código
3. Verás un archivo `Code.gs` con una función vacía

### Paso 1.3: Copiar el código

1. Borra el contenido existente (`function myFunction() { }`)
2. Copia todo el contenido del archivo `apps-script/Code.gs`
3. Pégalo en el editor
4. Guarda el proyecto (Ctrl+S o Cmd+S)

### Paso 1.4: Autorizar permisos

1. En el editor de Apps Script, selecciona la función `initializeSpreadsheet` en el dropdown superior
2. Haz clic en el botón **Ejecutar** (▶)
3. Aparecerá un diálogo de permisos:
   - Clic en **"Revisar permisos"**
   - Selecciona tu cuenta de Google
   - Clic en **"Avanzado"** (abajo a la izquierda)
   - Clic en **"Ir a Calendar Auto-Color (no seguro)"**
   - Clic en **"Permitir"**

### Paso 1.5: Configurar calendarios

1. Vuelve a tu spreadsheet (verás nuevas hojas: "Reglas" y "Logs")
2. Verás un nuevo menú **Calendar Auto-Color** en la barra superior
3. Haz clic en **Calendar Auto-Color > Cargar mis calendarios**
4. Se creará la hoja "Calendarios" con todos tus calendarios
5. En la columna "Activo", cambia a **"No"** los que NO quieras procesar

### Paso 1.6: Configurar reglas

Ve a la hoja **"Reglas"** y añade tus reglas:

| Palabra Clave | Color ID | Buscar En | Activa |
|---------------|----------|-----------|--------|
| reunión | 9 | titulo | Sí |
| urgente | 11 | ambos | Sí |
| 1:1 | 7 | titulo | Sí |
| doctor | 4 | ambos | Sí |
| vacaciones | 2 | titulo | Sí |

#### Referencia de colores

| ID | Color | Descripción |
|----|-------|-------------|
| 1 | Lavanda | Azul lavanda suave |
| 2 | Salvia | Verde salvia |
| 3 | Uva | Morado uva |
| 4 | Flamingo | Rosa flamingo |
| 5 | Banana | Amarillo banana |
| 6 | Mandarina | Naranja mandarina |
| 7 | Pavo real | Azul pavo real |
| 8 | Grafito | Gris grafito |
| 9 | Arándano | Azul arándano |
| 10 | Albahaca | Verde albahaca |
| 11 | Tomate | Rojo tomate |

### Paso 1.7: Activar los triggers

1. Ve a **Calendar Auto-Color > Configurar triggers**
2. Verás un mensaje confirmando cuántos triggers se crearon

**¡Listo!** A partir de ahora, cuando crees o edites un evento, se coloreará automáticamente.

---

## Parte 2: Extensión Chrome (opcional)

La extensión te permite gestionar reglas visualmente sin abrir el spreadsheet.

### Paso 2.1: Obtener el ID del spreadsheet

El ID está en la URL de tu spreadsheet:
```
https://docs.google.com/spreadsheets/d/[ESTE-ES-EL-ID]/edit
```
Cópialo, lo necesitarás más adelante.

### Paso 2.2: Crear credenciales en Google Cloud

1. Ve a [console.cloud.google.com](https://console.cloud.google.com)
2. Crea un proyecto nuevo (o usa uno existente)
3. Ve a **APIs y servicios > Biblioteca**
4. Busca **"Google Sheets API"** y haz clic en **Habilitar**
5. Ve a **APIs y servicios > Credenciales**
6. Clic en **Crear credenciales > ID de cliente OAuth**
7. Si es la primera vez, configura la pantalla de consentimiento:
   - Tipo: Externo
   - Nombre de la app: Calendar Auto-Color
   - Email de soporte: tu email
   - Guarda y continúa
8. Vuelve a Credenciales y crea el ID de cliente OAuth
9. Selecciona **"Extensión de Chrome"**
10. Guarda el **Client ID** que te genera (algo como `123456789-abc.apps.googleusercontent.com`)

### Paso 2.3: Configurar la extensión

1. Abre el archivo `extension/manifest.json`
2. Busca la línea con `TU_CLIENT_ID.apps.googleusercontent.com`
3. Reemplázala con tu Client ID real:

```json
"oauth2": {
  "client_id": "123456789-abc.apps.googleusercontent.com",
  "scopes": [
    "https://www.googleapis.com/auth/spreadsheets"
  ]
}
```

### Paso 2.4: Cargar la extensión en Chrome

1. Abre Chrome y ve a `chrome://extensions/`
2. Activa **"Modo de desarrollador"** (esquina superior derecha)
3. Haz clic en **"Cargar descomprimida"**
4. Navega y selecciona la carpeta `extension` del proyecto
5. La extensión aparecerá en la lista
6. Copia el **ID de la extensión** que aparece debajo del nombre

### Paso 2.5: Añadir el ID de extensión a las credenciales

1. Vuelve a Google Cloud Console > Credenciales
2. Edita tu ID de cliente OAuth
3. En "ID de la aplicación", pega el ID de tu extensión
4. Guarda

### Paso 2.6: Usar la extensión

1. Haz clic en el icono de la extensión en la barra de Chrome
2. Ingresa el ID de tu spreadsheet
3. Haz clic en **"Conectar con Google"**
4. Autoriza el acceso cuando Google lo solicite
5. ¡Ya puedes gestionar tus reglas visualmente!

---

## Verificar que funciona

1. Ve a [Google Calendar](https://calendar.google.com)
2. Crea un nuevo evento con una palabra clave en el título (ej: "Reunión de equipo")
3. Guarda el evento
4. Espera unos segundos (el trigger puede tardar hasta 30 segundos)
5. Recarga la página de Calendar
6. El evento debería tener el color asignado según tu regla
7. Revisa la hoja **"Logs"** en tu spreadsheet para ver el registro de la acción

---

## Solución de problemas

### El evento no se colorea

1. Verifica que el calendario esté marcado como "Activo" en la hoja Calendarios
2. Revisa que la regla esté marcada como "Sí" en la columna Activa
3. Confirma que la palabra clave coincide (no importan mayúsculas/minúsculas)
4. Revisa la hoja Logs para ver si hay errores

### El trigger no funciona

1. Ve a **Calendar Auto-Color > Eliminar triggers**
2. Luego ve a **Calendar Auto-Color > Configurar triggers**
3. Verifica que se crearon los triggers correctamente

### Error de permisos

1. Ve a Apps Script > Ejecutar > Ejecutar función > `initializeSpreadsheet`
2. Autoriza nuevamente cuando se solicite

### La extensión no conecta

1. Verifica que el Client ID sea correcto en manifest.json
2. Asegúrate de haber añadido el ID de extensión en Google Cloud
3. Verifica que la API de Google Sheets esté habilitada

---

## Actualizar reglas

### Desde el Spreadsheet
Simplemente edita la hoja "Reglas". Los cambios se aplican inmediatamente.

### Desde la Extensión
1. Abre el popup de la extensión
2. Edita, añade o elimina reglas
3. Los cambios se sincronizan automáticamente con el spreadsheet
