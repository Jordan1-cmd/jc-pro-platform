const API_URL = 'https://jc-pro-platform.onrender.com/api';

document.getElementById('formLogin').addEventListener('submit', async (e) => {
  e.preventDefault();
  const email = document.getElementById('email').value.trim();
  const password = document.getElementById('password').value;
  const alerta = document.getElementById('alerta');
  const btn = e.target.querySelector('button');
  
  btn.disabled = true;
  btn.textContent = 'Iniciando sesión...';
  alerta.innerHTML = '';
  
  try {
    const res = await fetch(`${API_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    
    if (!res.ok) {
      alerta.innerHTML = `<div class="alert-box alert-error">${data.mensaje}</div>`;
      btn.disabled = false;
      btn.textContent = 'Iniciar sesión';
      return;
    }
    
    localStorage.setItem('token', data.token);
    localStorage.setItem('usuario', JSON.stringify(data.usuario));
    
    if (data.usuario.rol === 'admin') {
      window.location.href = 'admin.html';
    } else {
      window.location.href = 'dashboard.html';
    }
  } catch (error) {
    alerta.innerHTML = `<div class="alert-box alert-error">Error de conexión con el servidor</div>`;
    btn.disabled = false;
    btn.textContent = 'Iniciar sesión';
  }
});