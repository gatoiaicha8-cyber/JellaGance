// Responsive Navbar Toggle
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Product Carousel Scroll
const carousel = document.querySelector('.carousel-inner');
const prev = document.querySelector('.carousel-prev');
const next = document.querySelector('.carousel-next');

next.addEventListener('click', () => {
  carousel.scrollBy({ left: 300, behavior: 'smooth' });
});

prev.addEventListener('click', () => {
  carousel.scrollBy({ left: -300, behavior: 'smooth' });
});

// Contact Form Submission (Simple Feedback)
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  alert('Thank you for contacting us! We’ll get back to you soon.');
  contactForm.reset();
});