const form = document.getElementById('contactForm');
const customAlert = document.getElementById('customAlert');
const alertMessage = customAlert.querySelector('.custom-alert__message');
const alertClose = customAlert.querySelector('.custom-alert__close');
let alertTimeout;

// Função para exibir o alerta personalizado
function showCustomAlert(message) {
  alertMessage.textContent = message;
  customAlert.classList.add('show');

  // Limpa o timeout anterior, se houver, para evitar múltiplos alertas se o usuário enviar o formulário várias vezes rapidamente
  clearTimeout(alertTimeout);
  alertTimeout = setTimeout(() => {
    customAlert.classList.remove('show');
  }, 3600);
}

// Evento de clique para fechar o alerta
alertClose.addEventListener('click', () => {
  customAlert.classList.remove('show');
  clearTimeout(alertTimeout);
});

// Evento de envio do formulário
form.addEventListener('submit', (e) => {
  e.preventDefault();
  showCustomAlert('Mensagem enviada com sucesso!');
  form.reset();
});
