const menus = () => Array.from(document.querySelectorAll('details.menu'));

document.addEventListener('toggle', (event) => {
  if (event.target.matches('details.menu') && event.target.open) {
    for (const other of menus()) {
      if (other !== event.target) other.open = false;
    }
  }
}, true);

document.addEventListener('click', (event) => {
  for (const menu of menus()) {
    if (menu.open && !menu.contains(event.target)) menu.open = false;
  }
});

document.addEventListener('keydown', (event) => {
  if (event.key !== 'Escape') return;
  for (const menu of menus()) {
    if (menu.open) {
      menu.open = false;
      menu.querySelector('summary').focus();
    }
  }
});

document.addEventListener('click', (event) => {
  if (event.target.closest('details.menu a')) {
    event.target.closest('details.menu').open = false;
  }
});
