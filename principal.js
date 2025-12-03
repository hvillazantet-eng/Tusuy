// Animación de entrada suave
document.addEventListener('DOMContentLoaded', () => {
  // Animar elementos al cargar
  const imageWrapper = document.querySelector('.image-wrapper');
  const contentBox = document.querySelector('.content-box');
  
  if (imageWrapper) {
    imageWrapper.style.animation = 'float 3s ease-in-out infinite';
  }

  // Smooth scroll para enlaces internos
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  // Efecto hover mejorado en botones de redes
  const socialBtns = document.querySelectorAll('.social-btn');
  socialBtns.forEach(btn => {
    btn.addEventListener('mouseenter', function() {
      this.style.transform = 'translateY(-4px) scale(1.05)';
    });
    btn.addEventListener('mouseleave', function() {
      this.style.transform = 'translateY(0) scale(1)';
    });
  });

  // Detección de scroll para efectos (opcional)
  let scrolled = false;
  window.addEventListener('scroll', () => {
    if (!scrolled) {
      scrolled = true;
      // Aquí puedes añadir más efectos de scroll
    }
  });
});
