/**
 * Calendar Auto-Color - Popup Script
 */

// Google Calendar color palette
const COLORS = [
  { id: '1', name: 'Lavanda', hex: '#7986cb' },
  { id: '2', name: 'Salvia', hex: '#33b679' },
  { id: '3', name: 'Uva', hex: '#8e24aa' },
  { id: '4', name: 'Flamingo', hex: '#e67c73' },
  { id: '5', name: 'Banana', hex: '#f6bf26' },
  { id: '6', name: 'Mandarina', hex: '#f4511e' },
  { id: '7', name: 'Pavo real', hex: '#039be5' },
  { id: '8', name: 'Grafito', hex: '#616161' },
  { id: '9', name: 'Arándano', hex: '#3f51b5' },
  { id: '10', name: 'Albahaca', hex: '#0b8043' },
  { id: '11', name: 'Tomate', hex: '#d50000' }
];

// State
let state = {
  connected: false,
  spreadsheetId: null,
  accessToken: null,
  rules: [],
  calendars: []
};

// DOM Elements
const elements = {
  connectionStatus: document.getElementById('connection-status'),
  statusText: document.querySelector('.status-text'),
  setupSection: document.getElementById('setup-section'),
  mainSection: document.getElementById('main-section'),
  spreadsheetId: document.getElementById('spreadsheet-id'),
  connectBtn: document.getElementById('connect-btn'),
  rulesList: document.getElementById('rules-list'),
  calendarsList: document.getElementById('calendars-list'),
  ruleForm: document.getElementById('rule-form'),
  formTitle: document.getElementById('form-title'),
  ruleIndex: document.getElementById('rule-index'),
  keyword: document.getElementById('keyword'),
  colorSelect: document.getElementById('color-select'),
  colorPicker: document.getElementById('color-picker'),
  searchIn: document.getElementById('search-in'),
  addRuleBtn: document.getElementById('add-rule-btn'),
  saveRuleBtn: document.getElementById('save-rule-btn'),
  cancelRuleBtn: document.getElementById('cancel-rule-btn'),
  refreshCalendarsBtn: document.getElementById('refresh-calendars-btn'),
  syncBtn: document.getElementById('sync-btn'),
  disconnectBtn: document.getElementById('disconnect-btn'),
  loading: document.getElementById('loading'),
  toast: document.getElementById('toast'),
  tabs: document.querySelectorAll('.tab'),
  tabContents: document.querySelectorAll('.tab-content')
};

// Initialize
document.addEventListener('DOMContentLoaded', init);

async function init() {
  setupColorPicker();
  setupEventListeners();
  await loadState();
  updateUI();
}

function setupColorPicker() {
  elements.colorPicker.innerHTML = COLORS.map(color => `
    <div class="color-swatch ${color.id === '1' ? 'selected' : ''}"
         data-color-id="${color.id}"
         style="background: ${color.hex}"
         title="${color.name}">
    </div>
  `).join('');

  elements.colorPicker.addEventListener('click', (e) => {
    const swatch = e.target.closest('.color-swatch');
    if (swatch) {
      document.querySelectorAll('.color-swatch').forEach(s => s.classList.remove('selected'));
      swatch.classList.add('selected');
      elements.colorSelect.value = swatch.dataset.colorId;
    }
  });
}

function setupEventListeners() {
  // Connect
  elements.connectBtn.addEventListener('click', handleConnect);

  // Tabs
  elements.tabs.forEach(tab => {
    tab.addEventListener('click', () => switchTab(tab.dataset.tab));
  });

  // Rules
  elements.addRuleBtn.addEventListener('click', () => showRuleForm());
  elements.saveRuleBtn.addEventListener('click', handleSaveRule);
  elements.cancelRuleBtn.addEventListener('click', hideRuleForm);

  // Calendars
  elements.refreshCalendarsBtn.addEventListener('click', refreshCalendars);

  // Footer
  elements.syncBtn.addEventListener('click', syncData);
  elements.disconnectBtn.addEventListener('click', handleDisconnect);
}

// State Management
async function loadState() {
  return new Promise((resolve) => {
    chrome.storage.local.get(['spreadsheetId', 'rules', 'calendars'], (result) => {
      if (result.spreadsheetId) {
        state.spreadsheetId = result.spreadsheetId;
        state.rules = result.rules || [];
        state.calendars = result.calendars || [];
        state.connected = true;
      }
      resolve();
    });
  });
}

async function saveState() {
  return new Promise((resolve) => {
    chrome.storage.local.set({
      spreadsheetId: state.spreadsheetId,
      rules: state.rules,
      calendars: state.calendars
    }, resolve);
  });
}

// UI Updates
function updateUI() {
  // Connection status
  elements.connectionStatus.className = `status ${state.connected ? 'connected' : 'disconnected'}`;
  elements.statusText.textContent = state.connected ? 'Conectado' : 'No conectado';

  // Sections
  elements.setupSection.classList.toggle('hidden', state.connected);
  elements.mainSection.classList.toggle('hidden', !state.connected);

  if (state.connected) {
    renderRules();
    renderCalendars();
  }
}

function renderRules() {
  if (state.rules.length === 0) {
    elements.rulesList.innerHTML = `
      <div class="empty-state">
        <p>No hay reglas configuradas</p>
        <button class="btn primary small" onclick="showRuleForm()">Crear primera regla</button>
      </div>
    `;
    return;
  }

  elements.rulesList.innerHTML = state.rules.map((rule, index) => {
    const color = COLORS.find(c => c.id === String(rule.colorId)) || COLORS[0];
    const searchInText = {
      'titulo': 'Título',
      'descripcion': 'Descripción',
      'ambos': 'Título y descripción'
    }[rule.searchIn] || 'Ambos';

    return `
      <div class="rule-item" data-index="${index}">
        <div class="rule-color" style="background: ${color.hex}" title="${color.name}"></div>
        <div class="rule-info">
          <div class="rule-keyword">${escapeHtml(rule.keyword)}</div>
          <div class="rule-meta">${searchInText}</div>
        </div>
        <div class="rule-toggle ${rule.active ? 'active' : ''}" data-action="toggle" data-index="${index}"></div>
        <div class="rule-actions">
          <button data-action="edit" data-index="${index}">Editar</button>
          <button data-action="delete" data-index="${index}">X</button>
        </div>
      </div>
    `;
  }).join('');

  // Event delegation for rule actions
  elements.rulesList.addEventListener('click', handleRuleAction);
}

function renderCalendars() {
  if (state.calendars.length === 0) {
    elements.calendarsList.innerHTML = `
      <div class="empty-state">
        <p>No hay calendarios cargados</p>
      </div>
    `;
    return;
  }

  elements.calendarsList.innerHTML = state.calendars.map((cal, index) => `
    <div class="calendar-item">
      <input type="checkbox"
             id="cal-${index}"
             ${cal.active ? 'checked' : ''}
             data-index="${index}"
             onchange="handleCalendarToggle(${index}, this.checked)">
      <label for="cal-${index}" class="calendar-name">${escapeHtml(cal.name)}</label>
    </div>
  `).join('');
}

// Tab switching
function switchTab(tabName) {
  elements.tabs.forEach(t => t.classList.toggle('active', t.dataset.tab === tabName));
  elements.tabContents.forEach(c => c.classList.toggle('active', c.id === `${tabName}-tab`));
}

// Rule Form
function showRuleForm(index = -1) {
  const isEdit = index >= 0;
  const rule = isEdit ? state.rules[index] : { keyword: '', colorId: '1', searchIn: 'ambos', active: true };

  elements.formTitle.textContent = isEdit ? 'Editar regla' : 'Nueva regla';
  elements.ruleIndex.value = index;
  elements.keyword.value = rule.keyword;
  elements.searchIn.value = rule.searchIn;
  elements.colorSelect.value = rule.colorId;

  // Update color picker
  document.querySelectorAll('.color-swatch').forEach(s => {
    s.classList.toggle('selected', s.dataset.colorId === String(rule.colorId));
  });

  elements.ruleForm.classList.remove('hidden');
  elements.keyword.focus();
}

function hideRuleForm() {
  elements.ruleForm.classList.add('hidden');
  elements.keyword.value = '';
  elements.ruleIndex.value = '-1';
}

// Handlers
async function handleConnect() {
  const spreadsheetId = elements.spreadsheetId.value.trim();
  if (!spreadsheetId) {
    showToast('Ingresa el ID del spreadsheet', 'error');
    return;
  }

  showLoading();

  try {
    // Get auth token
    const token = await getAuthToken();
    state.accessToken = token;
    state.spreadsheetId = spreadsheetId;

    // Try to read from spreadsheet
    await syncData();

    state.connected = true;
    await saveState();
    updateUI();
    showToast('Conectado correctamente', 'success');
  } catch (error) {
    console.error('Connection error:', error);
    showToast('Error al conectar: ' + error.message, 'error');
  } finally {
    hideLoading();
  }
}

async function handleDisconnect() {
  if (!confirm('¿Desconectar y borrar datos locales?')) return;

  chrome.storage.local.clear(() => {
    state = {
      connected: false,
      spreadsheetId: null,
      accessToken: null,
      rules: [],
      calendars: []
    };
    updateUI();
    showToast('Desconectado', 'success');
  });
}

function handleRuleAction(e) {
  const action = e.target.dataset.action;
  const index = parseInt(e.target.dataset.index);

  if (action === 'edit') {
    showRuleForm(index);
  } else if (action === 'delete') {
    if (confirm('¿Eliminar esta regla?')) {
      state.rules.splice(index, 1);
      saveAndSync();
    }
  } else if (action === 'toggle') {
    state.rules[index].active = !state.rules[index].active;
    saveAndSync();
  }
}

async function handleSaveRule() {
  const keyword = elements.keyword.value.trim();
  if (!keyword) {
    showToast('Ingresa una palabra clave', 'error');
    return;
  }

  const rule = {
    keyword,
    colorId: elements.colorSelect.value,
    searchIn: elements.searchIn.value,
    active: true
  };

  const index = parseInt(elements.ruleIndex.value);

  if (index >= 0) {
    state.rules[index] = { ...state.rules[index], ...rule };
  } else {
    state.rules.push(rule);
  }

  hideRuleForm();
  await saveAndSync();
}

window.handleCalendarToggle = async function(index, checked) {
  state.calendars[index].active = checked;
  await saveAndSync();
};

async function refreshCalendars() {
  showLoading();
  try {
    const calendars = await fetchCalendarsFromSheet();
    state.calendars = calendars;
    await saveState();
    renderCalendars();
    showToast('Calendarios actualizados', 'success');
  } catch (error) {
    showToast('Error al cargar calendarios', 'error');
  } finally {
    hideLoading();
  }
}

// API Functions
function getAuthToken() {
  return new Promise((resolve, reject) => {
    chrome.identity.getAuthToken({ interactive: true }, (token) => {
      if (chrome.runtime.lastError) {
        reject(new Error(chrome.runtime.lastError.message));
      } else {
        resolve(token);
      }
    });
  });
}

async function syncData() {
  showLoading();
  try {
    if (!state.accessToken) {
      state.accessToken = await getAuthToken();
    }

    // Fetch rules from spreadsheet
    const rules = await fetchRulesFromSheet();
    state.rules = rules;

    // Fetch calendars
    const calendars = await fetchCalendarsFromSheet();
    state.calendars = calendars;

    await saveState();
    updateUI();
    showToast('Sincronizado', 'success');
  } catch (error) {
    console.error('Sync error:', error);
    showToast('Error al sincronizar', 'error');
  } finally {
    hideLoading();
  }
}

async function fetchRulesFromSheet() {
  const response = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${state.spreadsheetId}/values/Reglas!A2:D100`,
    {
      headers: { 'Authorization': `Bearer ${state.accessToken}` }
    }
  );

  if (!response.ok) {
    throw new Error('Error al leer reglas');
  }

  const data = await response.json();
  const values = data.values || [];

  return values.map(row => ({
    keyword: row[0] || '',
    colorId: row[1] || '1',
    searchIn: row[2] || 'ambos',
    active: row[3] !== 'No' && row[3] !== 'FALSE' && row[3] !== false
  })).filter(r => r.keyword);
}

async function fetchCalendarsFromSheet() {
  const response = await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${state.spreadsheetId}/values/Calendarios!A2:C100`,
    {
      headers: { 'Authorization': `Bearer ${state.accessToken}` }
    }
  );

  if (!response.ok) {
    throw new Error('Error al leer calendarios');
  }

  const data = await response.json();
  const values = data.values || [];

  return values.map(row => ({
    id: row[0] || '',
    name: row[1] || '',
    active: row[2] === 'Sí' || row[2] === 'TRUE' || row[2] === true
  })).filter(c => c.id);
}

async function saveRulesToSheet() {
  const values = state.rules.map(r => [
    r.keyword,
    r.colorId,
    r.searchIn,
    r.active ? 'Sí' : 'No'
  ]);

  // Clear and update
  await fetch(
    `https://sheets.googleapis.com/v4/spreadsheets/${state.spreadsheetId}/values/Reglas!A2:D100:clear`,
    {
      method: 'POST',
      headers: { 'Authorization': `Bearer ${state.accessToken}` }
    }
  );

  if (values.length > 0) {
    await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${state.spreadsheetId}/values/Reglas!A2:D${values.length + 1}?valueInputOption=RAW`,
      {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${state.accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ values })
      }
    );
  }
}

async function saveCalendarsToSheet() {
  const values = state.calendars.map(c => [
    c.id,
    c.name,
    c.active ? 'Sí' : 'No'
  ]);

  if (values.length > 0) {
    await fetch(
      `https://sheets.googleapis.com/v4/spreadsheets/${state.spreadsheetId}/values/Calendarios!A2:C${values.length + 1}?valueInputOption=RAW`,
      {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${state.accessToken}`,
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({ values })
      }
    );
  }
}

async function saveAndSync() {
  showLoading();
  try {
    await saveRulesToSheet();
    await saveCalendarsToSheet();
    await saveState();
    renderRules();
    renderCalendars();
    showToast('Guardado', 'success');
  } catch (error) {
    console.error('Save error:', error);
    showToast('Error al guardar', 'error');
  } finally {
    hideLoading();
  }
}

// Utilities
function showLoading() {
  elements.loading.classList.remove('hidden');
}

function hideLoading() {
  elements.loading.classList.add('hidden');
}

function showToast(message, type = '') {
  elements.toast.textContent = message;
  elements.toast.className = `toast ${type}`;
  elements.toast.classList.remove('hidden');

  setTimeout(() => {
    elements.toast.classList.add('hidden');
  }, 3000);
}

function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

// Expose for inline handlers
window.showRuleForm = showRuleForm;
