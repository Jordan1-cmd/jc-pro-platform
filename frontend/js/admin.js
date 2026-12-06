const API_URL = 'https://jc-pro-platform.onrender.com/api';
const token = localStorage.getItem('token');
const usuario = JSON.parse(localStorage.getItem('usuario'));

if (!token || !usuario || usuario.rol !== 'admin') {
  window.location.href = 'index.html';
}

let clientesData = [];

const TRASH_ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>';

function cargarClientes() {
  fetch(`${API_URL}/admin/clientes`, { headers: { 'Authorization': `Bearer ${token}` } })
  .then(res => res.json())
  .then(data => { clientesData = data.clientes || []; renderTabla(); });
}

function renderTabla() {
  const tbody = document.getElementById('tablaClientes');
  if (!tbody) return;
  if (clientesData.length === 0) {
    tbody.innerHTML = `<tr><td colspan="7"><div class="empty-state"><div class="empty-icon">👥</div><p>Aún no hay clientes registrados. Registra tu primer cliente.</p></div></td></tr>`;
    return;
  }
  tbody.innerHTML = clientesData.map(c => `
    <tr>
      <td style="font-weight:700;">${c.nombre}</td>
      <td>${c.email}</td>
      <td>${new Date(c.fechaRegistro).toLocaleDateString('es-ES')}</td>
      <td>${new Date(c.fechaVencimiento).toLocaleDateString('es-ES')}</td>
      <td>${c.diasRestantes} días</td>
      <td><span class="badge ${c.vencido?'badge-expired':'badge-active'}">${c.vencido?'Vencido':'Activo'}</span></td>
      <td style="white-space:nowrap;">
        <button class="btn-action btn-gold" onclick="renovar('${c._id}')">Renovar</button>
        <button class="btn-action btn-trash" title="Eliminar cliente" onclick="eliminar('${c._id}')">${TRASH_ICON} Eliminar</button>
      </td>
    </tr>
  `).join('');
}

async function renovar(id) {
  const meses = prompt('¿Cuántos meses deseas renovar?');
  if (!meses || isNaN(meses)) return;
  await fetch(`${API_URL}/admin/cliente/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
    body: JSON.stringify({ mesesRenovacion: parseInt(meses) })
  });
  cargarClientes();
}

async function eliminar(id) {
  const cliente = clientesData.find(c => c._id === id);
  if (!confirm(`🗑️ ¿Eliminar a ${cliente ? cliente.nombre : 'este cliente'}? Esta acción es permanente.`)) return;
  await fetch(`${API_URL}/admin/cliente/${id}`, {
    method: 'DELETE',
    headers: { 'Authorization': `Bearer ${token}` }
  });
  cargarClientes();
}

function cerrarSesion() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
  window.location.href = 'index.html';
}

function cargarSeccionAdmin(seccion, el) {
  const c = document.getElementById('contenidoAdmin');
  const t = document.getElementById('topbarTitle');
  document.querySelectorAll('.menu-link').forEach(l => l.classList.remove('active'));
  if (el) el.classList.add('active');

  if (seccion === 'clientes') {
    t.textContent = 'Gestión de Clientes';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Control Total</div><h1>👥 Gestión de Clientes</h1><p>Administra todos los clientes registrados en la plataforma</p></div>
      <div class="card">
        <div class="table-wrapper">
          <table class="data-table">
            <thead><tr><th>Nombre</th><th>Correo</th><th>Registro</th><th>Vencimiento</th><th>Días</th><th>Estado</th><th>Acciones</th></tr></thead>
            <tbody id="tablaClientes"></tbody>
          </table>
        </div>
      </div>
    `;
    cargarClientes();
  } else if (seccion === 'registro') {
    t.textContent = 'Registrar Cliente';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Nueva Membresía</div><h1>➕ Registrar Nuevo Cliente</h1><p>Crea una nueva cuenta con accesos personalizados</p></div>
      <div class="card">
        <div id="alertaRegistro"></div>
        <form id="formRegistro">
          <div class="form-grid">
            <div class="input-field"><label>Nombre completo</label><input type="text" id="regNombre" required></div>
            <div class="input-field"><label>Correo electrónico</label><input type="email" id="regEmail" required></div>
          </div>
          <div class="form-grid">
            <div class="input-field"><label>Contraseña</label><input type="password" id="regPassword" required></div>
            <div class="input-field"><label>Meses de suscripción</label><input type="number" id="regMeses" value="1" min="1" required></div>
          </div>
          <div class="section-label">📦 Módulos a incluir</div>
          <div class="checks-grid">
            <label class="check-item"><input type="checkbox" id="acc_indicador"> 📈 Indicador TradingView</label>
            <label class="check-item"><input type="checkbox" id="acc_calculadora"> 🧮 Calculadora Excel</label>
            <label class="check-item"><input type="checkbox" id="acc_dashboard"> 📊 Dashboard Trading</label>
            <label class="check-item"><input type="checkbox" id="acc_scanner"> 🎯 Scanner Zonas</label>
            <label class="check-item"><input type="checkbox" id="acc_network"> 🤝 Network Marketing</label>
            <label class="check-item"><input type="checkbox" id="acc_codigos"> 🔑 Panel Códigos</label>
          </div>
          <button type="submit" class="btn-submit" style="margin-top:26px;max-width:260px;">Registrar Cliente</button>
        </form>
      </div>
    `;
    document.getElementById('formRegistro').addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = {
        nombre: document.getElementById('regNombre').value,
        email: document.getElementById('regEmail').value,
        password: document.getElementById('regPassword').value,
        mesesSuscripcion: document.getElementById('regMeses').value,
        accesos: {
          indicadorTradingView: document.getElementById('acc_indicador').checked,
          calculadoraExcel: document.getElementById('acc_calculadora').checked,
          dashboardWeb: document.getElementById('acc_dashboard').checked,
          scannerZonasClaves: document.getElementById('acc_scanner').checked,
          networkMarketing: document.getElementById('acc_network').checked,
          panelCodigos: document.getElementById('acc_codigos').checked
        }
      };
      const res = await fetch(`${API_URL}/admin/registro-cliente`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(data)
      });
      const resultado = await res.json();
      const alerta = document.getElementById('alertaRegistro');
      if (res.ok) {
        alerta.innerHTML = `<div class="alert-box alert-success">✅ ${resultado.mensaje}</div>`;
        document.getElementById('formRegistro').reset();
      } else {
        alerta.innerHTML = `<div class="alert-box alert-error">❌ ${resultado.mensaje}</div>`;
      }
    });
  } else if (seccion === 'estadisticas') {
    t.textContent = 'Estadísticas';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Resumen General</div><h1>📊 Estadísticas</h1><p>Métricas de la plataforma</p></div>
      <div class="stats-grid">
        <div class="stat-box"><div class="stat-label">Total Clientes</div><div class="stat-value" id="statTotal">—</div></div>
        <div class="stat-box"><div class="stat-label">Activos</div><div class="stat-value green" id="statActivos">—</div></div>
        <div class="stat-box"><div class="stat-label">Vencidos</div><div class="stat-value red" id="statVencidos">—</div></div>
      </div>
    `;
    fetch(`${API_URL}/admin/clientes`, { headers: { 'Authorization': `Bearer ${token}` } })
      .then(res => res.json())
      .then(data => {
        document.getElementById('statTotal').textContent = data.total || 0;
        document.getElementById('statActivos').textContent = data.clientes.filter(c => !c.vencido).length;
        document.getElementById('statVencidos').textContent = data.clientes.filter(c => c.vencido).length;
      });
  } else if (seccion === 'configuracion') {
    t.textContent = 'Configuración';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Ajustes del Sistema</div><h1>⚙️ Configuración</h1><p>Personaliza tu plataforma</p></div>
      <div class="card"><h3>🎓 Portal Educativo</h3><p style="color:var(--muted);font-size:14px;line-height:1.8;">Link: <a href="https://treztrading.kartra.com/portal/OJFNRhKLeHlF/post/199" target="_blank" style="color:var(--gold);font-weight:700;">treztrading.kartra.com/portal/OJFNRhKLeHlF/post/199</a></p><div class="alert-box alert-success" style="margin-top:16px;">🔐 Los clientes deben solicitar usuario y contraseña al administrador: <strong>0994942079</strong></div></div>
    `;
  }
}

cargarSeccionAdmin('clientes', document.querySelector('.menu-link.active'));