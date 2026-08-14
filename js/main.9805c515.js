/**
 * Salvaje Bakery - Interactive Enhancements
 */

document.addEventListener('DOMContentLoaded', () => {

  /* --- Mobile Navigation Toggle --- */
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (burgerBtn && mobileNav) {
    burgerBtn.addEventListener('click', () => {
      mobileNav.classList.toggle('active');
      document.body.style.overflow = mobileNav.classList.contains('active') ? 'hidden' : '';
    });

    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  /* --- Category Tabs Switching --- */
  const tabBtns = document.querySelectorAll('.tab-btn');
  const categoryPanels = document.querySelectorAll('.menu-category-panel');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetCategory = btn.getAttribute('data-category');

      // Update Active Tab Button
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      // Show Corresponding Category Panel
      categoryPanels.forEach(panel => {
        if (panel.id === targetCategory) {
          panel.classList.add('active');
        } else {
          panel.classList.remove('active');
        }
      });
    });
  });

  /* --- Header Scroll Style Adjustments --- */
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.style.boxShadow = '0 10px 30px rgba(0,0,0,0.5)';
    } else {
      header.style.boxShadow = 'none';
    }
  });

  /* --- Dynamic Today Hours Status --- */
  const todayHoursEl = document.getElementById('todayHours');
  if (todayHoursEl) {
    const dayNames = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
    const now = new Date();
    const currentDay = now.getDay(); // 0 is Sunday, 1 is Monday...

    if (currentDay === 1) { // Monday
      todayHoursEl.textContent = 'Lunes: CERRADO';
      todayHoursEl.style.color = '#E85A2A';
    } else {
      todayHoursEl.textContent = `${dayNames[currentDay]}: 8:00 - 21:00 hs (Abierto)`;
      todayHoursEl.style.color = '#7CFF6B';
    }
  }

});