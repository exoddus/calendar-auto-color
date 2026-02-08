/**
 * Calendar Auto-Color
 * Colorea automáticamente eventos de Google Calendar según palabras clave.
 *
 * Instalación:
 * 1. Abre este Spreadsheet
 * 2. Extensiones > Apps Script
 * 3. Copia este código
 * 4. Ejecuta setupTriggers() una vez
 */

// ============================================
// CONFIGURACIÓN
// ============================================

const CONFIG = {
  RULES_SHEET: 'Reglas',
  CALENDARS_SHEET: 'Calendarios',
  LOGS_SHEET: 'Logs',
  MAX_LOGS: 500 // Máximo de logs a mantener
};

// ============================================
// FUNCIONES PRINCIPALES
// ============================================

/**
 * Procesa un evento y le asigna color según las reglas configuradas.
 * @param {GoogleAppsScript.Calendar.CalendarEvent} event - Evento a procesar
 * @param {string} calendarId - ID del calendario
 * @returns {boolean} - true si se aplicó algún color
 */
function processEvent(event, calendarId) {
  const rules = getRules();
  const title = event.getTitle().toLowerCase();
  const description = (event.getDescription() || '').toLowerCase();

  for (const rule of rules) {
    if (!rule.active) continue;

    const keyword = rule.keyword.toLowerCase();
    let matches = false;

    // Verificar coincidencia según configuración
    if (rule.searchIn === 'titulo' || rule.searchIn === 'ambos') {
      if (title.includes(keyword)) matches = true;
    }
    if (rule.searchIn === 'descripcion' || rule.searchIn === 'ambos') {
      if (description.includes(keyword)) matches = true;
    }

    if (matches) {
      try {
        event.setColor(String(rule.colorId));
        logAction(event.getTitle(), `Color aplicado: ${rule.colorId}`, `Regla: "${rule.keyword}"`);
        return true;
      } catch (error) {
        logAction(event.getTitle(), 'Error al aplicar color', error.toString());
        return false;
      }
    }
  }

  return false;
}

/**
 * Trigger principal: se ejecuta cuando se modifica un calendario.
 * @param {Object} e - Evento del trigger
 */
function onCalendarChange(e) {
  const calendarId = e.calendarId;

  // Verificar si el calendario está activo
  if (!isCalendarActive(calendarId)) {
    return;
  }

  // Obtener eventos recientes (última hora) para procesar cambios
  const calendar = CalendarApp.getCalendarById(calendarId);
  if (!calendar) return;

  const now = new Date();
  const oneHourAgo = new Date(now.getTime() - 60 * 60 * 1000);

  // Buscar eventos que fueron modificados recientemente
  // Nota: CalendarApp no tiene getUpdatedEvents, procesamos eventos futuros
  const futureEvents = calendar.getEvents(now, new Date(now.getTime() + 365 * 24 * 60 * 60 * 1000));

  // Solo procesar los primeros 50 eventos para evitar timeouts
  const eventsToProcess = futureEvents.slice(0, 50);

  for (const event of eventsToProcess) {
    // Verificar si el evento ya tiene un color asignado manualmente
    // Si no queremos sobrescribir colores manuales, descomentar:
    // if (event.getColor()) continue;

    processEvent(event, calendarId);
  }
}

/**
 * Procesa todos los eventos futuros de los calendarios activos.
 * Útil para aplicar reglas a eventos existentes.
 */
function processAllFutureEvents() {
  const calendars = getActiveCalendars();
  let processed = 0;
  let colored = 0;

  for (const cal of calendars) {
    const calendar = CalendarApp.getCalendarById(cal.id);
    if (!calendar) continue;

    const now = new Date();
    const futureDate = new Date(now.getTime() + 90 * 24 * 60 * 60 * 1000); // 90 días
    const events = calendar.getEvents(now, futureDate);

    for (const event of events) {
      processed++;
      if (processEvent(event, cal.id)) {
        colored++;
      }
    }
  }

  SpreadsheetApp.getUi().alert(
    `Procesamiento completado:\n- Eventos revisados: ${processed}\n- Eventos coloreados: ${colored}`
  );
}

// ============================================
// GESTIÓN DE REGLAS
// ============================================

/**
 * Obtiene todas las reglas del spreadsheet.
 * @returns {Array<Object>} - Array de reglas
 */
function getRules() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.RULES_SHEET);

  if (!sheet) return [];

  const data = sheet.getDataRange().getValues();
  const rules = [];

  // Saltar encabezado (fila 1)
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    if (row[0]) { // Si hay palabra clave
      rules.push({
        keyword: row[0],
        colorId: row[1],
        searchIn: row[2] || 'ambos',
        active: row[3] !== false && row[3] !== 'FALSE' && row[3] !== 'No'
      });
    }
  }

  return rules;
}

// ============================================
// GESTIÓN DE CALENDARIOS
// ============================================

/**
 * Obtiene los calendarios activos.
 * @returns {Array<Object>} - Array de calendarios activos
 */
function getActiveCalendars() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName(CONFIG.CALENDARS_SHEET);

  if (!sheet) return [];

  const data = sheet.getDataRange().getValues();
  const calendars = [];

  // Saltar encabezado
  for (let i = 1; i < data.length; i++) {
    const row = data[i];
    if (row[0] && row[2] !== false && row[2] !== 'FALSE' && row[2] !== 'No') {
      calendars.push({
        id: row[0],
        name: row[1],
        active: true
      });
    }
  }

  return calendars;
}

/**
 * Verifica si un calendario está activo.
 * @param {string} calendarId - ID del calendario
 * @returns {boolean}
 */
function isCalendarActive(calendarId) {
  const calendars = getActiveCalendars();
  return calendars.some(cal => cal.id === calendarId);
}

/**
 * Llena la hoja de calendarios con todos los calendarios del usuario.
 */
function populateCalendars() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.CALENDARS_SHEET);

  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.CALENDARS_SHEET);
  }

  // Limpiar y poner encabezados
  sheet.clear();
  sheet.appendRow(['Calendar ID', 'Nombre', 'Activo']);

  // Obtener todos los calendarios
  const calendars = CalendarApp.getAllCalendars();

  for (const calendar of calendars) {
    sheet.appendRow([
      calendar.getId(),
      calendar.getName(),
      'Sí'
    ]);
  }

  // Formato
  sheet.getRange(1, 1, 1, 3).setFontWeight('bold');
  sheet.autoResizeColumns(1, 3);

  SpreadsheetApp.getUi().alert(`Se encontraron ${calendars.length} calendarios.`);
}

// ============================================
// LOGGING
// ============================================

/**
 * Registra una acción en la hoja de logs.
 */
function logAction(eventTitle, action, result) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName(CONFIG.LOGS_SHEET);

  if (!sheet) {
    sheet = ss.insertSheet(CONFIG.LOGS_SHEET);
    sheet.appendRow(['Fecha', 'Evento', 'Acción', 'Resultado']);
    sheet.getRange(1, 1, 1, 4).setFontWeight('bold');
  }

  // Añadir log
  sheet.insertRowAfter(1);
  sheet.getRange(2, 1, 1, 4).setValues([[
    new Date(),
    eventTitle,
    action,
    result
  ]]);

  // Limpiar logs antiguos
  const lastRow = sheet.getLastRow();
  if (lastRow > CONFIG.MAX_LOGS + 1) {
    sheet.deleteRows(CONFIG.MAX_LOGS + 2, lastRow - CONFIG.MAX_LOGS - 1);
  }
}

// ============================================
// SETUP Y MENÚ
// ============================================

/**
 * Crea el menú personalizado en el spreadsheet.
 */
function onOpen() {
  const ui = SpreadsheetApp.getUi();
  ui.createMenu('Calendar Auto-Color')
    .addItem('Cargar mis calendarios', 'populateCalendars')
    .addItem('Procesar eventos futuros', 'processAllFutureEvents')
    .addSeparator()
    .addItem('Configurar triggers', 'setupTriggers')
    .addItem('Eliminar triggers', 'removeTriggers')
    .addSeparator()
    .addItem('Ver instrucciones', 'showInstructions')
    .addToUi();
}

/**
 * Configura los triggers para los calendarios activos.
 */
function setupTriggers() {
  // Primero eliminar triggers existentes
  removeTriggers();

  const calendars = getActiveCalendars();

  if (calendars.length === 0) {
    SpreadsheetApp.getUi().alert(
      'No hay calendarios activos.\n\n' +
      'Usa el menú "Calendar Auto-Color > Cargar mis calendarios" primero.'
    );
    return;
  }

  let triggersCreated = 0;

  for (const cal of calendars) {
    try {
      ScriptApp.newTrigger('onCalendarChange')
        .forUserCalendar(cal.id)
        .onEventUpdated()
        .create();
      triggersCreated++;
    } catch (error) {
      logAction(cal.name, 'Error creando trigger', error.toString());
    }
  }

  SpreadsheetApp.getUi().alert(
    `Triggers configurados: ${triggersCreated} de ${calendars.length} calendarios.`
  );
}

/**
 * Elimina todos los triggers del proyecto.
 */
function removeTriggers() {
  const triggers = ScriptApp.getProjectTriggers();
  for (const trigger of triggers) {
    if (trigger.getHandlerFunction() === 'onCalendarChange') {
      ScriptApp.deleteTrigger(trigger);
    }
  }
}

/**
 * Muestra instrucciones de uso.
 */
function showInstructions() {
  const html = HtmlService.createHtmlOutput(`
    <h2>Calendar Auto-Color - Instrucciones</h2>

    <h3>1. Configurar Reglas</h3>
    <p>En la hoja "Reglas", añade filas con:</p>
    <ul>
      <li><b>Palabra clave:</b> texto a buscar</li>
      <li><b>Color ID:</b> número del 1 al 11</li>
      <li><b>Buscar en:</b> titulo, descripcion, o ambos</li>
      <li><b>Activa:</b> Sí o No</li>
    </ul>

    <h3>2. Seleccionar Calendarios</h3>
    <p>Usa "Cargar mis calendarios" y marca "Sí" en los que quieras procesar.</p>

    <h3>3. Activar Triggers</h3>
    <p>Ejecuta "Configurar triggers" para que funcione automáticamente.</p>

    <h3>Colores disponibles</h3>
    <table border="1" cellpadding="5">
      <tr><td>1</td><td>Lavanda</td></tr>
      <tr><td>2</td><td>Salvia</td></tr>
      <tr><td>3</td><td>Uva</td></tr>
      <tr><td>4</td><td>Flamingo</td></tr>
      <tr><td>5</td><td>Banana</td></tr>
      <tr><td>6</td><td>Mandarina</td></tr>
      <tr><td>7</td><td>Pavo real</td></tr>
      <tr><td>8</td><td>Grafito</td></tr>
      <tr><td>9</td><td>Arándano</td></tr>
      <tr><td>10</td><td>Albahaca</td></tr>
      <tr><td>11</td><td>Tomate</td></tr>
    </table>
  `).setWidth(400).setHeight(500);

  SpreadsheetApp.getUi().showModalDialog(html, 'Instrucciones');
}

/**
 * Inicializa el spreadsheet con las hojas necesarias.
 */
function initializeSpreadsheet() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  // Crear hoja de Reglas si no existe
  let rulesSheet = ss.getSheetByName(CONFIG.RULES_SHEET);
  if (!rulesSheet) {
    rulesSheet = ss.insertSheet(CONFIG.RULES_SHEET);
    rulesSheet.appendRow(['Palabra Clave', 'Color ID', 'Buscar En', 'Activa']);
    rulesSheet.getRange(1, 1, 1, 4).setFontWeight('bold');

    // Ejemplos
    rulesSheet.appendRow(['reunión', 9, 'titulo', 'Sí']);
    rulesSheet.appendRow(['urgente', 11, 'ambos', 'Sí']);
    rulesSheet.appendRow(['1:1', 7, 'titulo', 'Sí']);

    // Validación para Color ID
    const colorRule = SpreadsheetApp.newDataValidation()
      .requireNumberBetween(1, 11)
      .build();
    rulesSheet.getRange('B2:B100').setDataValidation(colorRule);

    // Validación para Buscar En
    const searchRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['titulo', 'descripcion', 'ambos'])
      .build();
    rulesSheet.getRange('C2:C100').setDataValidation(searchRule);

    // Validación para Activa
    const activeRule = SpreadsheetApp.newDataValidation()
      .requireValueInList(['Sí', 'No'])
      .build();
    rulesSheet.getRange('D2:D100').setDataValidation(activeRule);

    rulesSheet.autoResizeColumns(1, 4);
  }

  // Crear hoja de Logs si no existe
  let logsSheet = ss.getSheetByName(CONFIG.LOGS_SHEET);
  if (!logsSheet) {
    logsSheet = ss.insertSheet(CONFIG.LOGS_SHEET);
    logsSheet.appendRow(['Fecha', 'Evento', 'Acción', 'Resultado']);
    logsSheet.getRange(1, 1, 1, 4).setFontWeight('bold');
  }

  SpreadsheetApp.getUi().alert('Spreadsheet inicializado correctamente.');
}
