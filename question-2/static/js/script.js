let view = 'card';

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

function toggleView() {
  view = view === 'card' ? 'list' : 'card';

  render();
}

document.addEventListener('DOMContentLoaded', () => {
  render();
});
