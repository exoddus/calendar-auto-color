# Instalación de la Extensión Calendar Auto-Color

## Requisitos previos

1. Haber completado la [instalación del Apps Script](../apps-script/INSTALL.md)
2. Tener el ID del spreadsheet (está en la URL)

## Paso 1: Crear credenciales de Google Cloud

1. Ve a [Google Cloud Console](https://console.cloud.google.com/)
2. Crea un nuevo proyecto o selecciona uno existente
3. Ve a **APIs y servicios > Credenciales**
4. Haz clic en **Crear credenciales > ID de cliente OAuth**
5. Selecciona **Extensión de Chrome**
6. Añade el ID de tu extensión (lo obtendrás en el paso 2)
7. Guarda el **Client ID** generado

## Paso 2: Configurar la extensión

1. Abre `manifest.json`
2. Reemplaza `TU_CLIENT_ID.apps.googleusercontent.com` con tu Client ID real

```json
"oauth2": {
  "client_id": "123456789-abc123.apps.googleusercontent.com",
  "scopes": [
    "https://www.googleapis.com/auth/spreadsheets"
  ]
}
```

## Paso 3: Habilitar la API de Google Sheets

1. En Google Cloud Console, ve a **APIs y servicios > Biblioteca**
2. Busca "Google Sheets API"
3. Haz clic en **Habilitar**

## Paso 4: Cargar la extensión en Chrome

1. Abre Chrome y ve a `chrome://extensions/`
2. Activa el **Modo desarrollador** (esquina superior derecha)
3. Haz clic en **Cargar descomprimida**
4. Selecciona la carpeta `extension` de este proyecto

## Paso 5: Obtener el ID de la extensión

1. Después de cargar la extensión, verás su ID en la tarjeta
2. Copia el ID (ej: `abcdefghijklmnopqrstuvwxyz123456`)
3. Vuelve a Google Cloud Console y añádelo a las credenciales OAuth

## Paso 6: Usar la extensión

1. Haz clic en el icono de la extensión en la barra de Chrome
2. Ingresa el ID de tu spreadsheet
3. Haz clic en **Conectar con Google**
4. Autoriza el acceso
5. ¡Gestiona tus reglas desde la extensión!

## Notas

### Encontrar el ID del Spreadsheet

El ID está en la URL de Google Sheets:

```
https://docs.google.com/spreadsheets/d/[ESTE-ES-EL-ID]/edit
```

### Iconos

La extensión necesita iconos. Puedes crear los tuyos o usar placeholders:

- `icons/icon16.png` - 16x16 píxeles
- `icons/icon48.png` - 48x48 píxeles
- `icons/icon128.png` - 128x128 píxeles

### Permisos requeridos

- `identity`: Para autenticación con Google
- `storage`: Para guardar configuración local
- `host_permissions`: Acceso a la API de Google Sheets

## Solución de problemas

### "Error al conectar"
- Verifica que el Client ID sea correcto
- Asegúrate de haber añadido el ID de la extensión en Cloud Console
- La API de Google Sheets debe estar habilitada

### "No autorizado"
- Revoca el token y vuelve a conectar
- Verifica los scopes en el manifest

### La extensión no aparece
- Verifica que no haya errores en `chrome://extensions/`
- Revisa la consola del service worker para errores
