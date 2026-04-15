// ==================== TOGGLE PASSWORD VISIBILITY ====================
function togglePass(id, btn) {
  const input = document.getElementById(id);
  const eyeOpen = btn.querySelector('.eye-open');
  const eyeClosed = btn.querySelector('.eye-closed');
  
  if (!input || !eyeOpen || !eyeClosed) return;
  
  if (input.type === 'password') {
    input.type = 'text';
    eyeOpen.style.display = 'none';
    eyeClosed.style.display = 'block';
  } else {
    input.type = 'password';
    eyeOpen.style.display = 'block';
    eyeClosed.style.display = 'none';
  }
}

// ==================== STEP NAVIGATION ====================
let currentStep = 1;

function nextStep(step) {
  console.log('nextStep llamado con step:', step, 'currentStep:', currentStep);
  
  // Validar campos del paso actual
  const currentPanel = document.getElementById(`step-${currentStep}`);
  console.log('currentPanel encontrado:', currentPanel);
  if (!currentPanel) return;
  
  const inputs = currentPanel.querySelectorAll('input[required]');
  
  for (let input of inputs) {
    if (!input.value.trim()) {
      input.focus();
      showToast('error', 'Campos requeridos', 'Por favor completa todos los campos.');
      return;
    }
  }
  
  // Ocultar paso actual (con blur)
  currentPanel.style.opacity = '0';
  currentPanel.style.visibility = 'hidden';
  currentPanel.style.transform = 'translateY(15px) scale(0.98)';
  currentPanel.style.pointerEvents = 'none';
  currentPanel.style.filter = 'blur(5px)';
  currentPanel.classList.remove('active');
  
  // Actualizar indicadores
  const currentDot = document.getElementById(`step-dot-${currentStep}`);
  if (currentDot) {
    currentDot.classList.remove('active');
    currentDot.style.background = 'var(--gold)';
  }
  
  if (currentStep < 3) {
    const currentLine = document.getElementById(`step-line-${currentStep}`);
    if (currentLine) currentLine.style.background = 'var(--gold)';
  }
  
  // Mostrar nuevo paso (sin blur)
  currentStep = step;
  const nextPanel = document.getElementById(`step-${currentStep}`);
  if (nextPanel) {
    nextPanel.style.opacity = '1';
    nextPanel.style.visibility = 'visible';
    nextPanel.style.transform = 'translateY(0) scale(1)';
    nextPanel.style.pointerEvents = 'auto';
    nextPanel.style.filter = 'blur(0)';
    nextPanel.classList.add('active');
  }
  
  const nextDot = document.getElementById(`step-dot-${currentStep}`);
  if (nextDot) nextDot.classList.add('active');
}

function prevStep(step) {
  // Ocultar paso actual (con blur)
  const currentPanel = document.getElementById(`step-${currentStep}`);
  if (currentPanel) {
    currentPanel.style.opacity = '0';
    currentPanel.style.visibility = 'hidden';
    currentPanel.style.transform = 'translateY(15px) scale(0.98)';
    currentPanel.style.pointerEvents = 'none';
    currentPanel.style.filter = 'blur(5px)';
    currentPanel.classList.remove('active');
  }
  
  // Quitar estilos de pasos futuros
  for (let i = step + 1; i <= 3; i++) {
    const dot = document.getElementById(`step-dot-${i}`);
    if (dot) {
      dot.classList.remove('active');
      dot.style.background = '';
    }
    if (i <= 2) {
      const line = document.getElementById(`step-line-${i}`);
      if (line) line.style.background = '';
    }
  }
  
  // Mostrar paso anterior (sin blur)
  currentStep = step;
  const prevPanel = document.getElementById(`step-${currentStep}`);
  if (prevPanel) {
    prevPanel.style.opacity = '1';
    prevPanel.style.visibility = 'visible';
    prevPanel.style.transform = 'translateY(0) scale(1)';
    prevPanel.style.pointerEvents = 'auto';
    prevPanel.style.filter = 'blur(0)';
    prevPanel.classList.add('active');
  }
  
  const prevDot = document.getElementById(`step-dot-${currentStep}`);
  if (prevDot) prevDot.classList.add('active');
}

// ==================== PASSWORD STRENGTH METER ====================
document.addEventListener('DOMContentLoaded', function() {
  const passInput = document.getElementById('reg-pass');
  const strengthMeter = document.getElementById('strengthMeter');
  const strengthText = document.getElementById('strengthText');

  if (passInput && strengthMeter && strengthText) {
    passInput.addEventListener('input', function() {
      const val = this.value;
      let score = 0;

      const hasLength = val.length >= 8;
      const hasUpper = /[A-Z]/.test(val);
      const hasLower = /[a-z]/.test(val);
      const hasNumber = /[0-9]/.test(val);

      const reqLength = document.getElementById('req-length');
      const reqUpper = document.getElementById('req-upper');
      const reqLower = document.getElementById('req-lower');
      const reqNumber = document.getElementById('req-number');

      if (reqLength) reqLength.classList.toggle('req-met', hasLength);
      if (reqUpper) reqUpper.classList.toggle('req-met', hasUpper);
      if (reqLower) reqLower.classList.toggle('req-met', hasLower);
      if (reqNumber) reqNumber.classList.toggle('req-met', hasNumber);

      if (hasLength) score++;
      if (hasUpper) score++;
      if (hasLower) score++;
      if (hasNumber) score++;

      strengthMeter.className = 'strength-meter';
      if (val.length === 0) {
        strengthText.textContent = 'Ingresa una contraseña';
      } else if (score <= 1) {
        strengthMeter.classList.add('strength-weak');
        strengthText.textContent = 'Muy débil';
      } else if (score === 2) {
        strengthMeter.classList.add('strength-fair');
        strengthText.textContent = 'Débil';
      } else if (score === 3) {
        strengthMeter.classList.add('strength-good');
        strengthText.textContent = 'Buena';
      } else {
        strengthMeter.classList.add('strength-strong');
        strengthText.textContent = 'Excelente';
      }
    });
  }

  // Avatar upload
  const avatarInput = document.getElementById('avatarInput');
  console.log('avatarInput encontrado:', avatarInput);
  if (avatarInput) {
    avatarInput.addEventListener('change', function(e) {
      console.log('Archivo seleccionado:', e.target.files);
      const file = e.target.files[0];
      if (file) {
        console.log('Archivo a procesar:', file.name, file.type, file.size);
        const reader = new FileReader();
        reader.onload = function(ev) {
          console.log('FileReader onload, resultado length:', ev.target.result.length);
          const preview = document.querySelector('.avatar-preview');
          console.log('preview encontrado:', preview);
          if (preview) {
            preview.innerHTML = `<img src="${ev.target.result}" style="width:100%;height:100%;object-fit:cover;border-radius:50%;" alt="Avatar preview">`;
            showToast('success', 'Imagen cargada', 'Tu foto de perfil se ha actualizado.');
          }
        };
        reader.onerror = function(err) {
          console.error('FileReader error:', err);
        };
        reader.readAsDataURL(file);
      } else {
        console.log('No se seleccionó ningún archivo');
      }
    });
  }
});

// ==================== TOAST NOTIFICATIONS ====================
function showToast(type, title, message) {
  const container = document.getElementById('toastContainer');
  if (!container) return;
  
  const toast = document.createElement('div');
  toast.className = `toast toast-${type}`;
  
  const iconSvg = type === 'success' 
    ? '<svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>'
    : '<svg viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>';
  
  toast.innerHTML = `
    <div class="toast-icon">${iconSvg}</div>
    <div class="toast-content">
      <h4>${title}</h4>
      <p>${message}</p>
    </div>
  `;
  
  container.appendChild(toast);
  
  requestAnimationFrame(() => {
    toast.classList.add('show');
  });
  
  setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.remove(), 400);
  }, 3500);
}

// ==================== CONFETTI EFFECT ====================
function createConfetti() {
  const container = document.getElementById('confettiContainer');
  if (!container) return;
  
  const colors = ['#c9a84c', '#e8d48b', '#e85d26', '#ff8c42', '#22c55e', '#f59e0b', '#a08030'];
  
  for (let i = 0; i < 60; i++) {
    const confetti = document.createElement('div');
    confetti.className = 'confetti';
    confetti.style.left = Math.random() * 100 + 'vw';
    confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
    confetti.style.width = (Math.random() * 8 + 4) + 'px';
    confetti.style.height = (Math.random() * 8 + 4) + 'px';
    confetti.style.borderRadius = Math.random() > 0.5 ? '50%' : '2px';
    confetti.style.animationDelay = (Math.random() * 1.5) + 's';
    confetti.style.animationDuration = (Math.random() * 2 + 2) + 's';
    
    container.appendChild(confetti);
    
    requestAnimationFrame(() => {
      confetti.classList.add('active');
    });
    
    setTimeout(() => confetti.remove(), 4500);
  }
}

// ==================== VALIDACIONES ====================
function validateStep1AndNext() {
  console.log('Validando Paso 1...');
  const username = document.getElementById('reg-user');
  const email = document.getElementById('reg-email');
  const errorDiv = document.getElementById('step1-error');
  
  // Validar nombre
  if (!username || !username.value.trim()) {
    if (errorDiv) {
      errorDiv.textContent = 'Por favor ingresa tu nombre completo.';
      errorDiv.style.display = 'block';
    }
    if (username) username.focus();
    return;
  }
  
  if (username.value.trim().length < 3) {
    if (errorDiv) {
      errorDiv.textContent = 'El nombre debe tener al menos 3 caracteres.';
      errorDiv.style.display = 'block';
    }
    if (username) username.focus();
    return;
  }
  
  // Validar email
  if (!email || !email.value.trim()) {
    if (errorDiv) {
      errorDiv.textContent = 'Por favor ingresa tu correo electrónico.';
      errorDiv.style.display = 'block';
    }
    if (email) email.focus();
    return;
  }
  
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!emailRegex.test(email.value.trim())) {
    if (errorDiv) {
      errorDiv.textContent = 'Por favor ingresa un correo electrónico válido (ejemplo@dominio.com).';
      errorDiv.style.display = 'block';
    }
    if (email) email.focus();
    return;
  }
  
  // Ocultar error si existe
  if (errorDiv) errorDiv.style.display = 'none';
  
  console.log('Paso 1 validado correctamente');
  nextStep(2);
}

function validatePasswordMatch() {
  const pass = document.getElementById('reg-pass');
  const confirm = document.getElementById('reg-pass-confirm');
  const errorDiv = document.getElementById('password-error');
  
  if (!pass || !confirm) return;
  
  if (confirm.value && pass.value !== confirm.value) {
    if (errorDiv) {
      errorDiv.textContent = 'Las contraseñas no coinciden.';
      errorDiv.style.display = 'block';
    }
  } else {
    if (errorDiv) errorDiv.style.display = 'none';
  }
}

function validateAndNextStep(step) {
  console.log('Validando antes de paso', step);
  const pass = document.getElementById('reg-pass');
  const confirm = document.getElementById('reg-pass-confirm');
  const errorDiv = document.getElementById('password-error');
  
  if (!pass || !pass.value) {
    showToast('error', 'Campo requerido', 'Por favor ingresa una contraseña.');
    if (pass) pass.focus();
    return;
  }
  
  if (pass.value.length < 8) {
    showToast('error', 'Contraseña muy corta', 'La contraseña debe tener al menos 8 caracteres.');
    if (pass) pass.focus();
    return;
  }
  
  // Verificar requisitos de contraseña
  const hasUpper = /[A-Z]/.test(pass.value);
  const hasLower = /[a-z]/.test(pass.value);
  const hasNumber = /[0-9]/.test(pass.value);
  
  if (!hasUpper || !hasLower || !hasNumber) {
    showToast('error', 'Contraseña débil', 'La contraseña debe contener al menos una mayúscula, una minúscula y un número.');
    if (pass) pass.focus();
    return;
  }
  
  if (!confirm || !confirm.value) {
    showToast('error', 'Campo requerido', 'Por favor confirma tu contraseña.');
    if (confirm) confirm.focus();
    return;
  }
  
  if (pass.value !== confirm.value) {
    if (errorDiv) {
      errorDiv.textContent = 'Las contraseñas no coinciden.';
      errorDiv.style.display = 'block';
    }
    showToast('error', 'Contraseñas no coinciden', 'Asegúrate de que ambas contraseñas sean iguales.');
    if (confirm) confirm.focus();
    return;
  }
  
  if (errorDiv) errorDiv.style.display = 'none';
  console.log('Validación exitosa, pasando al paso', step);
  nextStep(step);
}

function validateLoginForm() {
  console.log('Validando formulario de login');
  const username = document.getElementById('login-user');
  const password = document.getElementById('login-pass');
  
  if (!username || !username.value.trim()) {
    showToast('error', 'Campo requerido', 'Por favor ingresa tu usuario.');
    if (username) username.focus();
    return false;
  }
  
  if (!password || !password.value.trim()) {
    showToast('error', 'Campo requerido', 'Por favor ingresa tu contraseña.');
    if (password) password.focus();
    return false;
  }
  
  if (password.value.length < 3) {
    showToast('error', 'Contraseña muy corta', 'La contraseña debe tener al menos 3 caracteres.');
    if (password) password.focus();
    return false;
  }
  
  console.log('Login validado correctamente');
  return true;
}

function validateRegisterForm() {
  console.log('Validando formulario completo de registro');
  
  // Validar paso 1
  const username = document.getElementById('reg-user');
  const email = document.getElementById('reg-email');
  
  if (!username || !username.value.trim() || username.value.trim().length < 3) {
    showToast('error', 'Datos incompletos', 'Por favor completa tu nombre correctamente.');
    currentStep = 1;
    showStep(1);
    return false;
  }
  
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  if (!email || !emailRegex.test(email.value.trim())) {
    showToast('error', 'Correo inválido', 'Por favor ingresa un correo electrónico válido.');
    currentStep = 1;
    showStep(1);
    return false;
  }
  
  // Validar paso 2
  const pass = document.getElementById('reg-pass');
  const confirm = document.getElementById('reg-pass-confirm');
  
  if (!pass || pass.value.length < 8) {
    showToast('error', 'Contraseña inválida', 'La contraseña debe tener al menos 8 caracteres.');
    currentStep = 2;
    showStep(2);
    return false;
  }
  
  const hasUpper = /[A-Z]/.test(pass.value);
  const hasLower = /[a-z]/.test(pass.value);
  const hasNumber = /[0-9]/.test(pass.value);
  
  if (!hasUpper || !hasLower || !hasNumber) {
    showToast('error', 'Contraseña débil', 'La contraseña debe cumplir todos los requisitos.');
    currentStep = 2;
    showStep(2);
    return false;
  }
  
  if (pass.value !== confirm.value) {
    showToast('error', 'Contraseñas no coinciden', 'Asegúrate de que ambas contraseñas sean iguales.');
    currentStep = 2;
    showStep(2);
    return false;
  }
  
  // Validar paso 3
  const terms = document.getElementById('termsCheck');
  if (!terms || !terms.checked) {
    showToast('error', 'Términos requeridos', 'Debes aceptar los términos de servicio para continuar.');
    currentStep = 3;
    showStep(3);
    return false;
  }
  
  console.log('Formulario de registro validado correctamente');
  return true;
}

function showStep(step) {
  // Mostrar un paso específico y ocultar los demás
  for (let i = 1; i <= 3; i++) {
    const panel = document.getElementById(`step-${i}`);
    if (panel) {
      if (i === step) {
        panel.style.opacity = '1';
        panel.style.visibility = 'visible';
        panel.style.transform = 'translateY(0) scale(1)';
        panel.style.pointerEvents = 'auto';
        panel.style.filter = 'blur(0)';
        panel.classList.add('active');
      } else {
        panel.style.opacity = '0';
        panel.style.visibility = 'hidden';
        panel.style.transform = 'translateY(15px) scale(0.98)';
        panel.style.pointerEvents = 'none';
        panel.style.filter = 'blur(5px)';
        panel.classList.remove('active');
      }
    }
    
    const dot = document.getElementById(`step-dot-${i}`);
    if (dot) {
      if (i === step) {
        dot.classList.add('active');
      } else if (i < step) {
        dot.classList.remove('active');
        dot.style.background = 'var(--gold)';
      } else {
        dot.classList.remove('active');
        dot.style.background = '';
      }
    }
  }
  
  for (let i = 1; i <= 2; i++) {
    const line = document.getElementById(`step-line-${i}`);
    if (line) {
      line.style.background = i < step ? 'var(--gold)' : '';
    }
  }
  
  currentStep = step;
}

// ==================== EXPORTAR FUNCIONES GLOBALMENTE ====================
window.nextStep = nextStep;
window.prevStep = prevStep;
window.togglePass = togglePass;
window.showToast = showToast;
window.createConfetti = createConfetti;
window.validateStep1AndNext = validateStep1AndNext;
window.validateAndNextStep = validateAndNextStep;
window.validatePasswordMatch = validatePasswordMatch;
window.validateLoginForm = validateLoginForm;
window.validateRegisterForm = validateRegisterForm;
window.showStep = showStep;
console.log('autenticacion.js cargado, funciones disponibles:', { nextStep: typeof nextStep, prevStep: typeof prevStep, togglePass: typeof togglePass, validateStep1AndNext: typeof validateStep1AndNext });
