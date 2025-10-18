document.addEventListener('DOMContentLoaded', function() {
  const hamburger = document.getElementById('hamburger');
  const navbarMenu = document.getElementById('navbarMenu');
  
  if (!hamburger || !navbarMenu) {
    console.error('Hamburger or navbar menu element not found');
    return;
  }
  
  hamburger.addEventListener('click', function(event) {
    event.stopPropagation();
    hamburger.classList.toggle('open');
    navbarMenu.classList.toggle('active');
  });
      
  const menuItems = navbarMenu.querySelectorAll('a');
  menuItems.forEach(item => {
    item.addEventListener('click', function() {
      hamburger.classList.remove('open');
      navbarMenu.classList.remove('active');
    });
  });
      
  document.addEventListener('click', function(event) {
    const isClickInsideNavbar = navbarMenu.contains(event.target) || hamburger.contains(event.target);
    
    if (!isClickInsideNavbar && navbarMenu.classList.contains('active')) {
      hamburger.classList.remove('open');
      navbarMenu.classList.remove('active');
    }
  });

  const greetingElement = document.getElementById('greeting');
  if (greetingElement) {
    const hours = new Date().getHours();
    let greeting;
    
    if (hours < 12) {
      greeting = 'Good Morning';
    } else if (hours < 17) {
      greeting = 'Good Afternoon';
    } else {
      greeting = 'Good Evening';
    }
    
    greetingElement.textContent = greeting;
  } else {
    console.error('Greeting element not found');
  }
});