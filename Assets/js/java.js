const header = document.querySelector("header");
window.addEventListener ("scroll" , function(){
    header.classList.toggle ("sticky" , this.window.scrollY > 0);
})

  const menuIcon = document.getElementById('menu-icons');
  const navList = document.querySelector('nav ul');

  menuIcon.addEventListener('click', () => {
    navList.classList.toggle('show');
  });

