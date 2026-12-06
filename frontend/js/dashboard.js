const token = localStorage.getItem('token');
const usuario = JSON.parse(localStorage.getItem('usuario'));

if (!token || !usuario) {
  window.location.href = 'index.html';
}

const hoy = new Date();
const vencimiento = new Date(usuario.fechaVencimiento);
const diasRestantes = Math.ceil((vencimiento - hoy) / (1000 * 60 * 60 * 24));

document.getElementById('nombreTop').textContent = usuario.nombre;
document.getElementById('avatarTop').textContent = usuario.nombre.charAt(0).toUpperCase();

function toggleMenu(el) { el.parentElement.classList.toggle('open'); }

function cerrarSesion() {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
  window.location.href = 'index.html';
}

function marcarActivo(el) {
  document.querySelectorAll('.menu-link').forEach(l => l.classList.remove('active'));
  if (el) el.classList.add('active');
}

// ===== BOTÓN WHATSAPP DINÁMICO =====
const WHATSAPP_NUM = '593994942079';

function btnWhatsApp(mensaje, etiqueta = 'Contactar por WhatsApp') {
  const url = `https://wa.me/${WHATSAPP_NUM}?text=${encodeURIComponent(mensaje)}`;
  return `<a class="tool-btn whatsapp" href="${url}" target="_blank" style="margin-top:18px;">💬 ${etiqueta} →</a>`;
}

function cargarSeccion(seccion, el) {
  const c = document.getElementById('contenidoPrincipal');
  const t = document.getElementById('topbarTitle');
  marcarActivo(el);

  // ============ DASHBOARD ============
  if (seccion === 'dashboard') {
    t.textContent = 'Dashboard';
    c.innerHTML = `
      <div class="page-header">
        <div class="eyebrow">Centro de Control</div>
        <h1>Bienvenido, ${usuario.nombre.split(' ')[0]} 👋</h1>
        <p>Tu plataforma JC PRO TRADING — todo lo que necesitas para operar con disciplina</p>
      </div>
      <div class="stats-grid">
        <div class="stat-box"><div class="stat-label">Días restantes</div><div class="stat-value gold">${diasRestantes > 0 ? diasRestantes : 0}</div></div>
        <div class="stat-box"><div class="stat-label">Estado</div><div class="stat-value ${diasRestantes > 0 ? 'green' : 'red'}">${diasRestantes > 0 ? 'Activo' : 'Vencido'}</div></div>
        <div class="stat-box"><div class="stat-label">Herramientas</div><div class="stat-value">3</div></div>
        <div class="stat-box"><div class="stat-label">Comunidad</div><div class="stat-value">3</div></div>
      </div>

      <h2 class="section-title">🛠️ Mis Herramientas</h2>
      <div class="modules-grid">
        <div class="tool-card">
          <div class="tool-icon">📈</div>
          <div class="tool-title">Indicador TradingView</div>
          <div class="tool-desc">Señales BUY/SELL en tiempo real con porcentaje de confianza.</div>
          <a class="tool-btn tv" href="https://es.tradingview.com/script/XcoUSVe1/" target="_blank">Abrir indicador →</a>
          <div class="tool-info">💡 Para ver las señales, pídele al <strong>administrador</strong> tu propia licencia.</div>
          ${btnWhatsApp('Hola JC PRO 👋, necesito mi licencia personal para activar el indicador TradingView. ¿Me puedes ayudar?', 'Solicitar licencia')}
        </div>
        <div class="tool-card">
          <div class="tool-icon">📊</div>
          <div class="tool-title">Dashboard de Trading</div>
          <div class="tool-desc">Panel personal con estadísticas y seguimiento de operaciones.</div>
          <a class="tool-btn" href="https://jcprotrading.netlify.app/" target="_blank">Abrir dashboard →</a>
          <div class="tool-info">🔑 Contraseña de acceso: <span class="code">JC2026PRO</span></div>
          ${btnWhatsApp('Hola JC PRO 👋, tengo un problema con el Dashboard de Trading, ¿me puedes ayudar?', 'Reportar problema')}
        </div>
        <div class="tool-card">
          <div class="tool-icon">🧮</div>
          <div class="tool-title">Calculadora Excel</div>
          <div class="tool-desc">Calcula tu lote ideal según el riesgo permitido por operación.</div>
          <a class="tool-btn" href="https://jc-pro.onrender.com/login.html" target="_blank">Acceder →</a>
          <div class="tool-info">📩 Solicítala al administrador si aún no tienes acceso.</div>
          ${btnWhatsApp('Hola JC PRO 👋, necesito acceso a la Calculadora Excel de gestión de riesgo.', 'Solicitar calculadora')}
        </div>
      </div>

      <h2 class="section-title">🌐 Comunidad</h2>
      <div class="modules-grid">
        <div class="tool-card">
          <div class="tool-icon">💬</div>
          <div class="tool-title">Grupo WhatsApp</div>
          <div class="tool-desc">Únete a nuestra comunidad exclusiva de traders JC PRO.</div>
          <a class="tool-btn whatsapp" href="https://chat.whatsapp.com/Frg5CgXyM7RKduE5fqHvYV" target="_blank">Unirme al grupo →</a>
          <div class="tool-info">📜 Reglas: respetar la comunidad, no hacer spam, cuidar los mensajes enviados.</div>
        </div>
        <div class="tool-card">
          <div class="tool-icon">🤝</div>
          <div class="tool-title">Network Marketing</div>
          <div class="tool-desc">Regístrate como referido y gana comisiones reales.</div>
          <a class="tool-btn" href="https://jc-pro.onrender.com/login.html" target="_blank">Registrarme →</a>
          <div class="tool-info">💰 Comisión: <strong>$25 por cada referido</strong> · Contacto admin: <strong>0994942079</strong></div>
          ${btnWhatsApp('Hola JC PRO 👋, quiero unirme al equipo de Network Marketing. ¿Cómo puedo registrarme?', 'Unirme al Network')}
        </div>
        <div class="tool-card">
          <div class="tool-icon">💹</div>
          <div class="tool-title">Panel Exness</div>
          <div class="tool-desc">Abre tu cuenta con mi link y obtén beneficios exclusivos.</div>
          <a class="tool-btn exness" href="https://one.toexness.com/boarding/sign-up/303589/a/p2rmuv2v9t?lng=es" target="_blank">Abrir cuenta →</a>
          <div class="tool-info">🎁 Beneficios en la <strong>mensualidad e inscripción</strong> al registrarte con mi link.</div>
          ${btnWhatsApp('Hola JC PRO 👋, tengo dudas sobre cómo registrarme en Exness con tu link.', 'Dudas Exness')}
        </div>
      </div>

      <h2 class="section-title">🎓 Educación</h2>
      <div class="modules-grid">
        <div class="tool-card">
          <div class="tool-icon">🎓</div>
          <div class="tool-title">Portal Educativo JC PRO</div>
          <div class="tool-desc">Accede a la academia oficial con cursos, lecciones y material formativo exclusivo.</div>
          <a class="tool-btn kartra" href="https://treztrading.kartra.com/portal/OJFNRhKLeHlF/post/199" target="_blank">Ir al portal →</a>
          <div class="tool-info">🔐 Para obtener <strong>usuario y contraseña</strong>, solicítalos al administrador.</div>
          ${btnWhatsApp('Hola JC PRO 👋, estoy interesado en tu educación. ¿Me puedes ayudar con los datos de acceso al portal educativo?', 'Solicitar acceso educación')}
        </div>
      </div>

      <h2 class="section-title">📚 Documentación</h2>
      <div class="modules-grid">
        <div class="tool-card">
          <div class="tool-icon">📖</div>
          <div class="tool-title">Reglas del Indicador</div>
          <div class="tool-desc">Manual operativo oficial: instalación, señales y gestión de riesgo.</div>
          <button class="tool-btn" onclick="cargarSeccion('reglas')">Ver manual →</button>
        </div>
        <div class="tool-card">
          <div class="tool-icon">🏆</div>
          <div class="tool-title">5 Reglas de Oro</div>
          <div class="tool-desc">Disciplina y rentabilidad para traders de élite.</div>
          <button class="tool-btn" onclick="cargarSeccion('reglasoro')">Ver reglas →</button>
        </div>
      </div>

      <div class="motivation-card">
        <span class="mot-icon">🎯</span>
        <h2>El indicador funciona. La pregunta es: ¿tú estás listo para seguirlo?</h2>
        <p>Las señales de JC PRO TRADING están diseñadas para darte una ventaja real en el mercado. Pero una señal sin disciplina es solo ruido. Cuando respetas el Stop Loss, operas solo con confianza +60%, gestionas tu riesgo al 1-2% y mantienes la calma en las rachas malas, <strong style="color:#C9A227;">el indicador empieza a trabajar para ti</strong>, no contra ti.</p>
        <p>No operes con emociones. Opera con el sistema. La constancia vence al talento, y la disciplina construye cuentas rentables.</p>
        <div class="mot-sign">— JC PRO TRADING —</div>
      </div>
    `;
  }

  // ============ INDICADOR ============
  if (seccion === 'indicador') {
    t.textContent = 'Indicador TradingView';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Herramienta Principal</div><h1>📈 Indicador JC PRO TRADING</h1><p>Tu herramienta principal de señales en tiempo real</p></div>
      <div class="card">
        <h3>🔧 ¿Cómo activarlo?</h3>
        <ol class="steps-list">
          <li>Abre tu plataforma TradingView e inicia sesión en tu cuenta.</li>
          <li>Accede a la sección <strong>Indicadores</strong> en la barra superior.</li>
          <li>Ve a la pestaña <strong>Scripts con Invitación Solo</strong> y selecciona <strong>JC PRO Trading</strong>.</li>
          <li>Haz clic en el indicador para agregarlo a tu gráfico actual.</li>
        </ol>
        <div class="note-box">💡 <strong>Importante:</strong> Para ver las señales del indicador, pídele al administrador que te asigne tu propia licencia para iniciar con el indicador.</div>
        <div style="margin-top:26px;"><a class="tool-btn tv" href="https://es.tradingview.com/script/XcoUSVe1/" target="_blank">Ir al indicador en TradingView →</a></div>
        ${btnWhatsApp('Hola JC PRO 👋, necesito mi licencia personal para activar el indicador TradingView. ¿Me puedes ayudar?', 'Solicitar licencia del indicador')}
      </div>
    `;
  }

  // ============ DASHBOARD TRADING ============
  if (seccion === 'dashboardtrading') {
    t.textContent = 'Dashboard de Trading';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Estadísticas</div><h1>📊 Dashboard de Trading</h1><p>Accede a tu panel personal de estadísticas</p></div>
      <div class="card">
        <h3>🔑 Acceso al Dashboard</h3>
        <p style="color:var(--muted);font-size:14px;line-height:1.8;margin-bottom:18px;">Ingresa a tu dashboard personal para ver tus estadísticas, seguimiento de operaciones y métricas de rendimiento.</p>
        <div class="tool-info" style="margin-bottom:22px;">🔑 Contraseña de acceso: <span class="code">JC2026PRO</span></div>
        <a class="tool-btn" href="https://jcprotrading.netlify.app/" target="_blank">Abrir Dashboard →</a>
        ${btnWhatsApp('Hola JC PRO 👋, tengo un problema con el Dashboard de Trading, ¿me puedes ayudar?', 'Reportar problema del dashboard')}
      </div>
    `;
  }

  // ============ CALCULADORA ============
  if (seccion === 'calculadora') {
    t.textContent = 'Calculadora Excel';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Gestión de Riesgo</div><h1>🧮 Calculadora Excel</h1><p>Gestión de riesgo profesional en una sola hoja</p></div>
      <div class="card">
        <h3>¿Para qué sirve?</h3>
        <p style="color:var(--muted);font-size:14px;line-height:1.8;margin-bottom:18px;">Calcula tu lote ideal según el tamaño de tu cuenta y el riesgo permitido por operación (1%-2%). Nunca vuelvas a arriesgar de más.</p>
        <div class="note-box">📩 Si aún no tienes acceso a la calculadora, contáctate con el administrador al <strong>0994942079</strong>.</div>
        <div style="margin-top:26px;"><a class="tool-btn" href="https://jc-pro.onrender.com/login.html" target="_blank">Acceder al sistema →</a></div>
        ${btnWhatsApp('Hola JC PRO 👋, necesito acceso a la Calculadora Excel de gestión de riesgo.', 'Solicitar calculadora')}
      </div>
    `;
  }

  // ============ WHATSAPP ============
  if (seccion === 'whatsapp') {
    t.textContent = 'Grupo WhatsApp';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Comunidad</div><h1>💬 Comunidad WhatsApp</h1><p>El corazón de JC PRO TRADING</p></div>
      <div class="card">
        <h3>Únete a nuestra comunidad exclusiva de traders</h3>
        <p style="color:var(--muted);font-size:14px;line-height:1.8;margin-bottom:22px;">Aquí se comparten señales, análisis, dudas resueltas y el crecimiento de todos los miembros. Estás a un clic de entrar.</p>
        <a class="tool-btn whatsapp" href="https://chat.whatsapp.com/Frg5CgXyM7RKduE5fqHvYV" target="_blank">Unirme al grupo →</a>
        <h3 style="margin-top:30px;">📜 Reglas del grupo</h3>
        <ul class="checklist">
          <li>Respetar a todos los miembros de la comunidad.</li>
          <li>No hacer spam ni publicidad no autorizada.</li>
          <li>Cuidar y valorar los mensajes que se envían.</li>
        </ul>
      </div>
    `;
  }

  // ============ NETWORK ============
  if (seccion === 'network') {
    t.textContent = 'Network Marketing';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Gana Comisiones</div><h1>🤝 Network Marketing</h1><p>Gana dinero recomendando JC PRO TRADING</p></div>
      <div class="card">
        <h3>Regístrate como referido</h3>
        <p style="color:var(--muted);font-size:14px;line-height:1.8;margin-bottom:18px;">Únete a nuestro equipo de network marketing y gana comisiones reales por cada persona que traigas a la comunidad.</p>
        <div class="tool-info" style="margin-bottom:22px;">💰 Comisión: <strong>$25 por cada referido</strong> · 📞 Contacto administración: <strong>0994942079</strong></div>
        <a class="tool-btn" href="https://jc-pro.onrender.com/login.html" target="_blank">Ir al registro de referidos →</a>
        ${btnWhatsApp('Hola JC PRO 👋, quiero unirme al equipo de Network Marketing. ¿Cómo puedo registrarme?', 'Unirme al Network Marketing')}
      </div>
    `;
  }

  // ============ EXNESS ============
  if (seccion === 'exness') {
    t.textContent = 'Panel Exness';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Bróker Oficial</div><h1>💹 Panel Exness</h1><p>Tu bróker oficial con beneficios exclusivos</p></div>
      <div class="card">
        <h3>Abre tu cuenta con mi link</h3>
        <p style="color:var(--muted);font-size:14px;line-height:1.8;margin-bottom:22px;">Regístrate en Exness usando mi link de referido y obtén beneficios exclusivos en la mensualidad y la inscripción.</p>
        <a class="tool-btn exness" href="https://one.toexness.com/boarding/sign-up/303589/a/p2rmuv2v9t?lng=es" target="_blank">Abrir cuenta en Exness →</a>
        ${btnWhatsApp('Hola JC PRO 👋, tengo dudas sobre cómo registrarme en Exness con tu link.', 'Dudas sobre Exness')}
      </div>
    `;
  }

  // ============ EDUCACIÓN ============
  if (seccion === 'educacion') {
    t.textContent = 'Educación';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Academia JC PRO</div><h1>🎓 Educación</h1><p>Tu portal de formación exclusivo</p></div>
      <div class="card">
        <h3>Portal Educativo JC PRO TRADING</h3>
        <p style="color:var(--muted);font-size:14px;line-height:1.8;margin-bottom:18px;">Accede a la academia oficial con cursos, lecciones y material formativo exclusivo para dominar el indicador y el trading profesional.</p>
        <div class="note-box">🔐 <strong>Importante:</strong> Para obtener tu <strong>usuario y contraseña</strong> del portal educativo, solicítalos al administrador: <strong>0994942079</strong></div>
        <div style="margin-top:26px;"><a class="tool-btn kartra" href="https://treztrading.kartra.com/portal/OJFNRhKLeHlF/post/199" target="_blank">Ir al portal educativo →</a></div>
        ${btnWhatsApp('Hola JC PRO 👋, estoy interesado en tu educación. ¿Me puedes ayudar con los datos de acceso al portal educativo?', 'Solicitar acceso a educación')}
      </div>
    `;
  }

  // ============ REGLAS ============
  if (seccion === 'reglas') {
    t.textContent = 'Reglas del Indicador';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Manual Operativo Oficial</div><h1>📖 Reglas del Indicador</h1><p>Guía rápida oficial de JC PRO TRADING</p></div>
      <div class="card">
        <h3>🔧 Instalación del Indicador</h3>
        <ol class="steps-list">
          <li>Abre tu plataforma TradingView e inicia sesión en tu cuenta.</li>
          <li>Accede a la sección <strong>Indicadores</strong> en la barra superior.</li>
          <li>Ve a la pestaña <strong>Scripts con Invitación Solo</strong> y selecciona <strong>JC PRO Trading</strong>.</li>
          <li>Haz clic en el indicador para agregarlo a tu gráfico actual.</li>
        </ol>
      </div>
      <div class="card">
        <h3>📡 Lectura e Interpretación de Señales</h3>
        <p style="color:var(--muted);font-size:14px;line-height:1.7;margin-bottom:18px;">El indicador emite alertas operativas en tiempo real acompañadas de un porcentaje de confianza que mide la probabilidad técnica del movimiento.</p>
        <table class="conf-table">
          <thead><tr><th>Nivel de Confianza</th><th>Fuerza</th><th>Acción Recomendada</th></tr></thead>
          <tbody>
            <tr><td><span class="badge badge-active">80% o más</span></td><td>Muy Fuerte</td><td>Alta probabilidad. Confirmación óptima para entrada.</td></tr>
            <tr><td><span class="badge badge-gold">60% - 79%</span></td><td>Buena</td><td>Señal válida. Se sugiere validar con estructura de mercado.</td></tr>
            <tr><td><span class="badge badge-expired">Menos de 60%</span></td><td>Débil</td><td>Riesgo elevado. Evaluar con cautela o descartar.</td></tr>
          </tbody>
        </table>
        <div class="tool-info" style="margin-top:18px;">🟢 <strong>BUY:</strong> Entrada de compra (tendencia alcista identificada) · 🔴 <strong>SELL:</strong> Entrada de venta (tendencia bajista identificada)</div>
      </div>
      <div class="card">
        <h3>🛡️ Reglas de Gestión de Riesgo</h3>
        <p style="color:var(--muted);font-size:14px;line-height:1.7;margin-bottom:14px;">El cumplimiento estricto de estas reglas es indispensable para garantizar la rentabilidad y sostenibilidad de tu capital a largo plazo.</p>
        <ul class="checklist">
          <li><strong>Límite por operación:</strong> Nunca arriesgues más del 2% del saldo total de tu cuenta en una sola orden.</li>
          <li><strong>Toma de ganancias parcial (TP1):</strong> Cierra el 50% de la posición al alcanzar el primer Take Profit.</li>
          <li><strong>Protección a Breakeven:</strong> Inmediatamente al cobrar TP1, ajusta tu Stop Loss al precio de entrada.</li>
          <li><strong>Seguimiento (TP2):</strong> Deja correr el 50% restante hasta el Take Profit 2 para maximizar el beneficio.</li>
        </ul>
      </div>
      <div class="card">
        <h3>📦 Activos Sugeridos y Temporalidades</h3>
        <table class="conf-table">
          <thead><tr><th>Activo</th><th>Símbolo</th><th>Temporalidad</th></tr></thead>
          <tbody>
            <tr><td>Oro</td><td>XAUUSD</td><td>M15 (15 minutos)</td></tr>
            <tr><td>Plata</td><td>XAGUSD</td><td>M15 (15 minutos)</td></tr>
            <tr><td>Petróleo WTI</td><td>USOIL</td><td>M15 (15 minutos)</td></tr>
            <tr><td>Bitcoin</td><td>BTCUSD</td><td>H1 (1 hora)</td></tr>
            <tr><td>Dow Jones</td><td>US30</td><td>M5 (5 minutos)</td></tr>
            <tr><td>NASDAQ 100</td><td>USTEC/NAS100</td><td>M5 (5 minutos)</td></tr>
          </tbody>
        </table>
      </div>
      <div class="card">
        <h3>⏰ Horarios Operativos de Mayor Liquidez</h3>
        <table class="conf-table">
          <thead><tr><th>Sesión</th><th>Horario (GMT-5)</th><th>Recomendación</th></tr></thead>
          <tbody>
            <tr><td>Londres</td><td>07:00 - 10:00</td><td>Alta liquidez en metales y divisas europeas.</td></tr>
            <tr><td>Nueva York</td><td>13:00 - 16:00</td><td>Gran volatilidad en índices y criptomonedas.</td></tr>
          </tbody>
        </table>
        <div class="note-box">⚠️ <strong>Nota de precaución:</strong> Evita abrir operaciones minutos antes o después de publicaciones de noticias de alto impacto económico.</div>
      </div>
      <div class="card">
        <h3>🎧 Soporte y Comunidad</h3>
        <div class="tool-info">💬 <strong>WhatsApp:</strong> +593 994942079<br>✈️ <strong>Telegram:</strong> 0994942079</div>
        ${btnWhatsApp('Hola JC PRO 👋, tengo una duda sobre las reglas del indicador. ¿Me puedes ayudar?', 'Duda sobre las reglas')}
      </div>
      <div class="disclaimer-box">
        <strong>Descargo de responsabilidad:</strong> El trading de instrumentos financieros involucra un riesgo significativo y puede no ser adecuado para todo tipo de inversor. El indicador JC PRO TRADING es una herramienta de análisis técnico y apoyo visual, no constituye un servicio de asesoría financiera ni garantiza rendimientos económicos. Opera bajo tu propia responsabilidad y criterio.
      </div>
    `;
  }

  // ============ REGLAS DE ORO ============
  if (seccion === 'reglasoro') {
    t.textContent = '5 Reglas de Oro';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Guía de Rentabilidad y Disciplina</div><h1>🏆 Las 5 Reglas de Oro de JC PRO TRADING</h1><p>Para traders de élite</p></div>
      <div class="motivation-card" style="margin-top:0;margin-bottom:28px;">
        <h2 style="font-size:22px;">El 90% de los traders pierden dinero</h2>
        <p>No por falta de señales, sino por <strong style="color:#C9A227;">falta de disciplina</strong>. Si sigues estas 5 reglas, estarás en el <strong style="color:#C9A227;">10% que sí gana</strong>.</p>
      </div>
      <div class="rule-card"><div class="rule-number">1</div><span class="rule-medal">🥇</span><div class="rule-title">Respeta el Stop Loss (SL) SIEMPRE</div><div class="rule-text">El SL no es una sugerencia, es tu <strong>cinturón de seguridad</strong>. Nunca, bajo ninguna circunstancia, muevas tu Stop Loss en contra de la operación. Si el indicador dice que el SL es 3600, es 3600. Aceptar una pérdida pequeña hoy te salva de perder toda tu cuenta mañana.</div></div>
      <div class="rule-card"><div class="rule-number">2</div><span class="rule-medal">🥈</span><div class="rule-title">Solo opera señales con +60% de Confianza</div><div class="rule-text">Nuestro indicador te da un % de confianza.<br>• <strong>Menos del 60%:</strong> Ignórala, el mercado está indeciso.<br>• <strong>60% - 79%:</strong> Opera con riesgo normal (1%).<br>• <strong>80% - 100%:</strong> Operación de alta probabilidad.<br>La paciencia paga más que la ansiedad.</div></div>
      <div class="rule-card"><div class="rule-number">3</div><span class="rule-medal">🥉</span><div class="rule-title">La Regla del "2 por Día"</div><div class="rule-text">Si pierdes <strong>2 operaciones seguidas en un mismo día</strong>, cierra la plataforma. El mercado no se va a ir, pero tu capital sí si intentas "vengarte" del mercado. Mañana será otro día.</div></div>
      <div class="rule-card"><div class="rule-number">4</div><span class="rule-medal">🏅</span><div class="rule-title">Gestión de Riesgo Sagrada (1% a 2%)</div><div class="rule-text">Nunca arriesgues más del <strong>1% o 2% de tu capital total en una sola operación</strong>. Si tienes una cuenta de $1,000, tu pérdida máxima por operación debe ser $10 o $20. Esto garantiza que puedes tener una racha de 10 pérdidas seguidas y aun así sobrevivir.</div></div>
      <div class="rule-card"><div class="rule-number">5</div><span class="rule-medal">🎖️</span><div class="rule-title">No operes en "Zona Roja" (Noticias)</div><div class="rule-text">Revisa el calendario económico (Forex Factory o Investing). Si hay noticias de alto impacto (3 toros rojos) sobre el USD, el Oro o el BTC, <strong>no operes 30 minutos antes ni después</strong>. La volatilidad rompe cualquier indicador.</div></div>
      <div class="card">
        <h3>✅ Checklist Pre-Operación</h3>
        <p style="color:var(--muted);font-size:14px;line-height:1.7;margin-bottom:14px;">Antes de cada clic en "Comprar" o "Vender", hazte estas 4 preguntas:</p>
        <ul class="checklist">
          <li>¿El indicador me dio una señal clara (BUY/SELL)?</li>
          <li>¿El % de confianza es mayor al 60%?</li>
          <li>¿He calculado mi lote para arriesgar solo el 1% o 2%?</li>
          <li>¿No hay noticias de alto impacto en los próximos 30 minutos?</li>
        </ul>
        <div class="note-box">Si respondiste <strong>"SÍ" a las 4</strong>, ejecuta la operación sin miedo. Si fallaste en alguna, <strong>NO OPERES</strong>.</div>
      </div>
      <div class="motivation-card">
        <span class="mot-icon">🔥</span>
        <h2>La disciplina es tu mayor ventaja competitiva</h2>
        <p>Cualquiera puede abrir una operación. Solo el trader disciplinado la cierra con ganancia. El indicador JC PRO te da las señales; <strong style="color:#C9A227;">tu trabajo es ejecutarlas con reglas</strong>. Respeta el Stop Loss, opera solo con confianza alta, protege tu capital y mantén la calma. Haz esto y el mercado te premiará.</p>
        <p style="color:#C9A227;font-weight:600;">No busques el trade perfecto. Busca ser el trader perfecto.</p>
        <div class="mot-sign">— JC PRO TRADING —</div>
      </div>
    `;
  }

  // ============ SUSCRIPCIÓN ============
  if (seccion === 'suscripcion') {
    t.textContent = 'Mi Suscripción';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Tu Membresía</div><h1>💳 Mi Suscripción</h1><p>Detalles de tu membresía</p></div>
      <div class="stats-grid" style="margin-bottom:22px;">
        <div class="stat-box"><div class="stat-label">Plan</div><div class="stat-value" style="font-size:18px;">JC PRO Premium</div></div>
        <div class="stat-box"><div class="stat-label">Estado</div><div class="stat-value ${diasRestantes > 0 ? 'green' : 'red'}" style="font-size:18px;">${diasRestantes > 0 ? 'Activo' : 'Vencido'}</div></div>
        <div class="stat-box"><div class="stat-label">Vencimiento</div><div class="stat-value" style="font-size:18px;">${new Date(usuario.fechaVencimiento).toLocaleDateString('es-ES')}</div></div>
        <div class="stat-box"><div class="stat-label">Días restantes</div><div class="stat-value gold" style="font-size:18px;">${diasRestantes > 0 ? diasRestantes : 0}</div></div>
      </div>
      <div class="card">
        <h3>¿Necesitas renovar tu membresía?</h3>
        <p style="color:var(--muted);font-size:14px;line-height:1.8;margin-bottom:18px;">Contacta directamente al administrador para renovar tu suscripción y mantener todos tus accesos activos.</p>
        ${btnWhatsApp('Hola JC PRO 👋, quiero renovar mi suscripción. ¿Me puedes indicar los pasos a seguir?', 'Renovar suscripción')}
      </div>
    `;
  }

  // ============ SOPORTE ============
  if (seccion === 'soporte') {
    t.textContent = 'Soporte';
    c.innerHTML = `
      <div class="page-header"><div class="eyebrow">Estamos para ti</div><h1>🎧 Soporte Técnico</h1><p>¿Necesitas ayuda? Contáctanos directamente</p></div>
      <div class="card">
        <h3>📞 Canales de contacto directo</h3>
        <div class="tool-info" style="margin-bottom:14px;">💬 <strong>WhatsApp:</strong> +593 994942079</div>
        <div class="tool-info" style="margin-bottom:14px;">✈️ <strong>Telegram:</strong> 0994942079</div>
        <div class="tool-info" style="margin-bottom:22px;">🌐 <strong>Comunidad:</strong> <a href="https://chat.whatsapp.com/Frg5CgXyM7RKduE5fqHvYV" target="_blank" style="color:#128C7E;font-weight:700;">Unirse al grupo de WhatsApp →</a></div>
        <h3 style="margin-top:24px;">⚡ Reportar un problema técnico</h3>
        <p style="color:var(--muted);font-size:14px;line-height:1.8;margin-bottom:18px;">Si tienes un problema técnico con la plataforma, el indicador o cualquier herramienta, presiona el botón y se abrirá WhatsApp con un mensaje predefinido.</p>
        ${btnWhatsApp('Hola JC PRO 👋, vengo porque tengo un problema de soporte técnico. ¿Me puedes ayudar?', 'Reportar problema técnico')}
      </div>
      <div class="card">
        <h3>🎓 ¿Interesado en la educación?</h3>
        <p style="color:var(--muted);font-size:14px;line-height:1.8;margin-bottom:18px;">Solicita acceso al portal educativo con cursos y material formativo exclusivo.</p>
        ${btnWhatsApp('Hola JC PRO 👋, estoy interesado en tu educación. ¿Me puedes ayudar con los datos de acceso?', 'Solicitar educación')}
      </div>
      <div class="card">
        <h3>🔑 ¿Necesitas tu licencia del indicador?</h3>
        <p style="color:var(--muted);font-size:14px;line-height:1.8;margin-bottom:18px;">Si aún no tienes tu licencia personal para el indicador TradingView, solicítala aquí.</p>
        ${btnWhatsApp('Hola JC PRO 👋, necesito mi licencia personal para activar el indicador TradingView.', 'Solicitar licencia')}
      </div>
    `;
  }
}

cargarSeccion('dashboard', document.querySelector('.menu-link.active'));