document.addEventListener('DOMContentLoaded', function() {
  const menu = document.querySelector('#menu');
  const menuBtn = document.createElement('button');
  menuBtn.textContent = '☰';
  menuBtn.style.position = 'fixed';
  menuBtn.style.top = '10px';
  menuBtn.style.left = '10px';
  menuBtn.style.zIndex = '1000';
  document.body.appendChild(menuBtn);

  menuBtn.addEventListener('click', function() {
    document.body.classList.toggle('is-menu-visible');
    menu.style.display = document.body.classList.contains('is-menu-visible') ? 'block' : 'none';
  });

  menu.style.display = 'none';
});
