// Carousel functionality
let currentSlide = 1;
let slideInterval;
const totalSlides = 4;

// Initialize carousel when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initializeCarousel();
  startAutoSlide();
});

function initializeCarousel() {
  // Set first slide as active
  showSlide(1);
}

function showSlide(slideNumber) {
  // Hide all slides and contents
  const slides = document.querySelectorAll('.carousel-slide');
  const contents = document.querySelectorAll('.slide-content');
  const indicators = document.querySelectorAll('.indicator');
  
  slides.forEach(slide => slide.classList.remove('active'));
  contents.forEach(content => content.classList.remove('active'));
  indicators.forEach(indicator => indicator.classList.remove('active'));
  
  // Show current slide
  const currentSlideElement = document.querySelector(`.carousel-slide[data-slide="${slideNumber}"]`);
  const currentContent = document.querySelector(`.slide-content.slide-${slideNumber}`);
  const currentIndicator = document.querySelectorAll('.indicator')[slideNumber - 1];
  
  if (currentSlideElement) currentSlideElement.classList.add('active');
  if (currentContent) currentContent.classList.add('active');
  if (currentIndicator) currentIndicator.classList.add('active');
  
  currentSlide = slideNumber;
}

function nextSlide() {
  currentSlide = currentSlide >= totalSlides ? 1 : currentSlide + 1;
  showSlide(currentSlide);
}

function previousSlide() {
  currentSlide = currentSlide <= 1 ? totalSlides : currentSlide - 1;
  showSlide(currentSlide);
}

function goToSlide(slideNumber) {
  showSlide(slideNumber);
  resetAutoSlide();
}

function startAutoSlide() {
  slideInterval = setInterval(nextSlide, 5000); // Change slide every 5 seconds
}

function stopAutoSlide() {
  clearInterval(slideInterval);
}

function resetAutoSlide() {
  stopAutoSlide();
  startAutoSlide();
}

// Menu hamburger functionality
function toggleMenu() {
  const menuOverlay = document.getElementById('menuOverlay');
  menuOverlay.classList.toggle('active');
  
  // Prevent body scroll when menu is open
  if (menuOverlay.classList.contains('active')) {
    document.body.style.overflow = 'hidden';
    stopAutoSlide(); // Pause carousel when menu is open
  } else {
    document.body.style.overflow = '';
    startAutoSlide(); // Resume carousel when menu is closed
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

// Pause carousel on hover
const carouselSection = document.querySelector('.carousel-section');
if (carouselSection) {
  carouselSection.addEventListener('mouseenter', stopAutoSlide);
  carouselSection.addEventListener('mouseleave', startAutoSlide);
}

// Touch support for mobile
let touchStartX = 0;
let touchEndX = 0;

if (carouselSection) {
  carouselSection.addEventListener('touchstart', function(e) {
    touchStartX = e.changedTouches[0].screenX;
  });

  carouselSection.addEventListener('touchend', function(e) {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });
}

function handleSwipe() {
  if (touchEndX < touchStartX - 50) {
    nextSlide(); // Swipe left - next slide
    resetAutoSlide();
  }
  if (touchEndX > touchStartX + 50) {
    previousSlide(); // Swipe right - previous slide
    resetAutoSlide();
  }
}

// Keyboard navigation
document.addEventListener('keydown', function(e) {
  if (e.key === 'Escape') {
    const menuOverlay = document.getElementById('menuOverlay');
    if (menuOverlay.classList.contains('active')) {
      toggleMenu();
    }
  }
  
  // Arrow keys for carousel navigation
  if (document.getElementById('menuOverlay').classList.contains('active')) return;
  
  if (e.key === 'ArrowLeft') {
    previousSlide();
    resetAutoSlide();
  } else if (e.key === 'ArrowRight') {
    nextSlide();
    resetAutoSlide();
  }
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

// Add loading animation for images
document.addEventListener('DOMContentLoaded', function() {
  const images = document.querySelectorAll('img');
  images.forEach(img => {
    img.addEventListener('load', function() {
      this.classList.add('loaded');
    });
    img.addEventListener('error', function() {
      // Handle image loading error
      console.warn('Image failed to load:', this.src);
    });
  });
});

// Preload carousel images for smoother transitions
function preloadImages() {
  const slides = document.querySelectorAll('.carousel-slide img');
  slides.forEach(slide => {
    const img = new Image();
    img.src = slide.src;
  });
}

// Initialize preloading
preloadImages();

// Add visibility change handling to pause/resume carousel
document.addEventListener('visibilitychange', function() {
  if (document.hidden) {
    stopAutoSlide();
  } else {
    startAutoSlide();
  }
});
