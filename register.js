/**
 * register.js — Lógica da página de registro (register.html)
 */

(function () {
  const form        = document.getElementById('register-form');
  const fullnameEl  = document.getElementById('fullname');
  const usernameEl  = document.getElementById('username');
  const passwordEl  = document.getElementById('password');
  const alertBox    = document.getElementById('alert-box');
  const btnRegister = document.getElementById('btn-register');
  const btnText     = document.getElementById('btn-text');
  const btnSpinner  = document.getElementById('btn-spinner');

  function showAlert(message, type = 'error') {
    alertBox.textContent = message;
    alertBox.className   = `alert ${type}`;
  }

  function hideAlert() {
    alertBox.className = 'alert hidden';
  }

  function validateField(input, errorId, message) {
    const errEl = document.getElementById(errorId);
    if (!input.value.trim()) {
      input.classList.add('invalid');
      errEl.textContent = message;
      return false;
    }
    input.classList.remove('invalid');
    errEl.textContent = '';
    return true;
  }

  fullnameEl.addEventListener('input', () => {
    fullnameEl.classList.remove('invalid');
    document.getElementById('error-fullname').textContent = '';
    hideAlert();
  });

  usernameEl.addEventListener('input', () => {
    usernameEl.classList.remove('invalid');
    document.getElementById('error-username').textContent = '';
    hideAlert();
  });

  passwordEl.addEventListener('input', () => {
    passwordEl.classList.remove('invalid');
    document.getElementById('error-password').textContent = '';
    hideAlert();
  });

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    hideAlert();

    const validName    = validateField(fullnameEl, 'error-fullname', 'Informe seu nome completo.');
    const validUser    = validateField(usernameEl, 'error-username', 'Informe um usuário.');
    const validPass    = validateField(passwordEl, 'error-password', 'Informe uma senha.');
    if (!validName || !validUser || !validPass) {
      return;
    }

    btnRegister.disabled  = true;
    btnText.textContent   = 'Cadastrando…';
    btnSpinner.classList.remove('hidden');

    try {
      await AuthService.register(
        fullnameEl.value,
        usernameEl.value,
        passwordEl.value,
        false
      );
      window.location.href = 'dashboard.html';
    } catch (error) {
      showAlert(error.message || 'Erro ao cadastrar. Tente novamente.');
    } finally {
      btnRegister.disabled = false;
      btnText.textContent  = 'Cadastrar';
      btnSpinner.classList.add('hidden');
    }
  });
})();
