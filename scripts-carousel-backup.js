// Menu hamburger functionality
function toggleMenu() {
  const menuOverlay = document.getElementById('menuOverlay');
  menuOverlay.classList.toggle('active');
  
  // Prevent body scroll when menu is open
  if (menuOverlay.classList.contains('active')) {
    document.body.style.overflow = 'hidden';
  } else {
    document.body.style.overflow = '';
  }
}

// Close menu when clicking on overlay background
document.getElementById('menuOverlay').addEventListener('click', function(e) {
  if (e.target === this) {
    toggleMenu();
  }
});

// Close menu when clicking on a menu link
document.querySelectorAll('.menu-link').forEach(link => {
  link.addEventListener('click', function() {
    const menuOverlay = document.getElementById('menuOverlay');
    if (menuOverlay.classList.contains('active')) {
      toggleMenu();
    }
  });
});

// Contact form handling
function handleContactSubmit(event) {
  event.preventDefault();
  const btn = event.target.querySelector('button[type="submit"]');
  const originalText = btn.textContent;
  
  btn.textContent = 'Messaggio inviato';
  btn.style.background = '#10b981';
  btn.style.borderColor = '#10b981';
  
  setTimeout(() => {
    btn.textContent = originalText;
    btn.style.background = '';
    btn.style.borderColor = '';
    event.target.reset();
  }, 3000);
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href !== '#') {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  });
});

// Keyboard navigation for menu
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    const menuOverlay = document.getElementById('menuOverlay');
    if (menuOverlay.classList.contains('active')) {
      toggleMenu();
    }
  }
});

// Add loading animation for images
document.addEventListener('DOMContentLoaded', function() {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('load', function() {
      this.classList.add('loaded');
    });
  });
});
