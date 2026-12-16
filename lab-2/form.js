const form = document.getElementById('form');
const username = document.getElementById('username');
const email = document.getElementById('email');
const password = document.getElementById('password');
const confirmation = document.getElementById('confirmation');
const rules = document.querySelectorAll('#password-rules li');
const formError = document.getElementById('form-error');
const passwordChecks = [
  value => /\p{Ll}/u.test(value),
  value => /\p{Lu}/u.test(value),
  value => /\d/.test(value),
  value => Array.from(value).length >= 8,
];

function checkPassword() {
  const checks = passwordChecks.map(check => check(password.value));
  checks.forEach((passed, index) => {
    rules[index].style.listStyleType = passed ? '"✓  "' : '"✗  "';
  });
  return checks.every(Boolean);
}

function showError(input, message) {
  input.setAttribute('aria-invalid', String(Boolean(message)));
  document.getElementById(input.id + '-error').textContent = message;
  return !message;
}

password.addEventListener('input', checkPassword);

form.addEventListener('submit', event => {
  event.preventDefault();
  formError.textContent = '';

  const name = username.value.trim();
  const address = email.value.trim();
  const strongPassword = checkPassword();

  const valid = [
    showError(username, name ? '' : 'Введите имя пользователя.'),
    showError(email, address && email.validity.valid ? '' : 'Введите корректный email.'),
    showError(password, strongPassword ? '' : 'Пароль должен соответствовать всем требованиям.'),
    showError(confirmation, confirmation.value && confirmation.value === password.value
      ? '' : 'Повторите пароль. Значения должны совпадать.'),
  ].every(Boolean);

  if (!valid) {
    form.querySelector('[aria-invalid="true"]').focus();
    return;
  }

  try {
    sessionStorage.setItem('lab-2-registration', JSON.stringify({ name, email: address }));
  } catch {
    formError.textContent = 'Не удалось сохранить данные. Откройте страницу через локальный сервер.';
    return;
  }

  window.location.href = 'result.html';
});
