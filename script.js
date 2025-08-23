const menuButton = document.getElementById('menuicon');
const menuIcon = menuButton.querySelector('i');
const hiddenMenu = document.getElementById('hiddenmenu');

menuButton.addEventListener('click', () => {
  hiddenMenu.classList.toggle('open');

  // Toggle icon between bars and cross
  if (menuIcon.classList.contains('fa-bars')) {
    menuIcon.classList.remove('fa-bars');
    menuIcon.classList.add('fa-xmark');
  } else {
    menuIcon.classList.remove('fa-xmark');
    menuIcon.classList.add('fa-bars');
  }
});
