let registration;

try {
  registration = JSON.parse(sessionStorage.getItem('lab-2-registration'));
} catch {
  document.getElementById('message').textContent = 'Не удалось прочитать данные формы.';
}

if (registration) {
  document.getElementById('name').textContent = registration.name;
  document.getElementById('email').textContent = registration.email;
  document.getElementById('details').hidden = false;
  document.getElementById('message').textContent = 'Данные формы успешно прошли проверку.';

  const mail = document.getElementById('mail');
  const subject = encodeURIComponent('Подтверждение регистрации');
  const body = encodeURIComponent(`Здравствуйте, ${registration.name}! Подтвердите регистрацию ответом на это письмо.`);
  const address = encodeURIComponent(registration.email).replace('%40', '@');
  mail.href = `mailto:${address}?subject=${subject}&body=${body}`;
  mail.hidden = false;
}
