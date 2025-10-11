// Smooth scrolling for navigation links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector(this.getAttribute('href')).scrollIntoView({
      behavior: 'smooth'
    });
  });
});

// Enhanced product hover animations
const productCards = document.querySelectorAll('.product-card');
productCards.forEach(card => {
  card.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-15px) rotate(1deg)';
    this.style.boxShadow = '0 15px 35px rgba(0,0,0,0.3), 0 5px 20px rgba(212, 175, 55, 0.3)';
  });

  card.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) rotate(0)';
    this.style.boxShadow = '0 8px 25px rgba(0,0,0,0.15)';
  });
});

// Header scroll effect
window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  if (window.scrollY > 100) {
    header.style.background = 'rgba(22, 21, 21, 0.98)';
    header.style.padding = '5px 0';
    header.style.boxShadow = '0 5px 20px rgba(0,0,0,0.3)';
  } else {
    header.style.background = 'rgba(22, 21, 21, 0.95)';
    header.style.padding = '10px 0';
    header.style.boxShadow = 'none';
  }
});

// Enhanced scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('animated');
      
      // Add staggered animation for product cards
      if (entry.target.classList.contains('product-card')) {
        const index = Array.from(document.querySelectorAll('.product-card')).indexOf(entry.target);
        entry.target.style.transitionDelay = `${index * 0.2}s`;
      }
      
      // Add special animation for about image
      if (entry.target.classList.contains('about-image')) {
        entry.target.style.animation = 'fadeInRight 1s ease-out, float 6s ease-in-out infinite 1s';
      }
    }
  });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.animate-on-scroll').forEach(el => {
  observer.observe(el);
});

// Add pulse animation to logo on scroll
window.addEventListener('scroll', function() {
  const logo = document.querySelector('.logo-icon');
  if (window.scrollY > 50) {
    logo.classList.add('pulse-animation');
  } else {
    logo.classList.remove('pulse-animation');
  }
});

// Enhanced hover effect to social media icons
const socialIcons = document.querySelectorAll('.social-links a');
socialIcons.forEach(icon => {
  icon.addEventListener('mouseenter', function() {
    this.style.transform = 'translateY(-5px) scale(1.1)';
    this.style.boxShadow = '0 10px 20px rgba(0,0,0,0.3)';
  });
  
  icon.addEventListener('mouseleave', function() {
    this.style.transform = 'translateY(0) scale(1)';
    this.style.boxShadow = '0 4px 15px rgba(0,0,0,0.1)';
  });
});

// Enhanced typing effect to hero subtitle
const heroSubtitle = document.querySelector('.hero-subtitle');
const originalText = heroSubtitle.textContent;
heroSubtitle.textContent = '';

let i = 0;
function typeWriter() {
  if (i < originalText.length) {
    heroSubtitle.textContent += originalText.charAt(i);
    i++;
    setTimeout(typeWriter, 100);
  }
}

// Coffee bean animation creation
function createCoffeeBeans() {
  const heroSection = document.querySelector('.hero');
  for (let i = 0; i < 15; i++) {
    const bean = document.createElement('div');
    bean.classList.add('coffee-bean');
    bean.style.left = Math.random() * 100 + 'vw';
    bean.style.top = Math.random() * 100 + 'vh';
    bean.style.animationDelay = Math.random() * 5 + 's';
    bean.style.transform = `scale(${Math.random() * 0.5 + 0.5})`;
    heroSection.appendChild(bean);
  }
}

// Parallax effect for hero image
window.addEventListener('scroll', function() {
  const scrolled = window.pageYOffset;
  const heroImage = document.querySelector('.hero img');
  if (heroImage) {
    heroImage.style.transform = `translateY(${scrolled * 0.5}px)`;
  }
});

// Image loading animation
const images = document.querySelectorAll('img');
images.forEach(img => {
  img.classList.add('image-shadow');
  img.addEventListener('load', function() {
    this.style.opacity = '1';
    this.style.transform = 'scale(1)';
  });
  img.style.opacity = '0';
  img.style.transform = 'scale(0.9)';
  img.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Button click animations
const buttons = document.querySelectorAll('.btn');
buttons.forEach(button => {
  button.addEventListener('click', function(e) {
    e.preventDefault();
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
      this.style.transform = '';
    }, 200);
  });
});

// Text highlight animation on scroll
const textElements = document.querySelectorAll('.about-text p, .product-desc');
textElements.forEach((text, index) => {
  text.style.transition = 'all 0.5s ease';
  text.style.transitionDelay = `${index * 0.1}s`;
});

// Start animations after page loads
window.addEventListener('load', function() {
  setTimeout(typeWriter, 1000);
  createCoffeeBeans();
  
  // Add loaded class to body for final animations
  document.body.classList.add('loaded');
  
  // Animate hero image
  const heroImage = document.querySelector('.hero img');
  if (heroImage) {
    setTimeout(() => {
      heroImage.style.animation = 'fadeInRight 1s ease-out, float 6s ease-in-out infinite';
    }, 500);
  }
});

// Mouse move parallax effect
document.addEventListener('mousemove', function(e) {
  const heroContent = document.querySelector('.hero-content');
  const heroImage = document.querySelector('.hero img');
  
  if (heroContent && heroImage) {
    const moveX = (e.clientX - window.innerWidth / 2) / 50;
    const moveY = (e.clientY - window.innerHeight / 2) / 50;
    
    heroContent.style.transform = `translate(${moveX * 0.5}px, ${moveY * 0.5}px)`;
    heroImage.style.transform = `translate(${moveX}px, ${moveY}px)`;
  }
});

// Seasonal greeting animation
function showSeasonalGreeting() {
  const months = new Date().getMonth();
  const greetings = [
    "☕ Warm up with our winter specials!",
    "🌸 Spring blooms, fresh coffee!",
    "☀️ Summer iced coffee delights!",
    "🍂 Fall flavors are here!"
  ];
  
  const greeting = greetings[Math.floor(months / 3)];
  const greetingElement = document.createElement('div');
  greetingElement.style.cssText = `
    position: fixed;
    top: 20px;
    right: 20px;
    background: var(--coffee-gold);
    color: white;
    padding: 15px 20px;
    border-radius: 10px;
    z-index: 1001;
    animation: slideInFromTop 0.5s ease-out;
    box-shadow: 0 5px 15px rgba(0,0,0,0.3);
  `;
  greetingElement.textContent = greeting;
  
  document.body.appendChild(greetingElement);
  
  setTimeout(() => {
    greetingElement.style.animation = 'slideInFromTop 0.5s ease-out reverse';
    setTimeout(() => {
      document.body.removeChild(greetingElement);
    }, 500);
  }, 3000);
}

// Uncomment the line below to enable seasonal greetings
// setTimeout(showSeasonalGreeting, 2000);