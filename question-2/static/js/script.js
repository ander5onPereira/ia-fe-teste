let view = 'card';

// Função para renderizar a visualização dos usuários
function render() {
  const users = document.getElementById('users');

  const listIcon = document.getElementById('list-icon');
  const gridIcon = document.getElementById('grid-icon');

  if (view === 'list') {
    users.classList.add('list');

    listIcon.style.display = 'none';
    gridIcon.style.display = 'inline-block';
  } else {
    users.classList.remove('list');

    listIcon.style.display = 'inline-block';
    gridIcon.style.display = 'none';
  }

  lucide.createIcons();
}

// Função para alternar entre as visualizações de cartão e lista
function toggleView() {
  view = view === 'card' ? 'list' : 'card';

  render();
}

// Renderiza a visualização inicial quando o conteúdo da página for carregado
document.addEventListener('DOMContentLoaded', () => {
  render();
});
