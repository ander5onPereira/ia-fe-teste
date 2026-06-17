const form = document.getElementById('contactForm');
const customAlert = document.getElementById('customAlert');
const alertMessage = customAlert.querySelector('.custom-alert__message');
const alertClose = customAlert.querySelector('.custom-alert__close');
let alertTimeout;

function showCustomAlert(message) {
  alertMessage.textContent = message;
  customAlert.classList.add('show');

  clearTimeout(alertTimeout);
  alertTimeout = setTimeout(() => {
    customAlert.classList.remove('show');
  }, 3600);
}

alertClose.addEventListener('click', () => {
  customAlert.classList.remove('show');
  clearTimeout(alertTimeout);
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  showCustomAlert('Mensagem enviada com sucesso!');
  form.reset();
});