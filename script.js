$(document).ready(function() {
  console.log("Mobile menu script loaded");
  
  // Create overlay element
  const overlay = $('<div class="nav-overlay"></div>');
  $('body').append(overlay);
  
  // Cache elements
  const $burgerBtn = $('.burger-menu');
  const $navLinks = $('.nav-links');
  const $body = $('body');
  const $overlay = $('.nav-overlay');
  
  // Toggle menu function
  function toggleMenu() {
    const isOpen = $burgerBtn.hasClass('open');
    
    if (!isOpen) {
      // Open menu
      $burgerBtn.addClass('open');
      $navLinks.addClass('open');
      $overlay.addClass('active');
      $body.addClass('menu-open');
      $burgerBtn.attr('aria-expanded', 'true');
    } else {
      // Close menu
      $burgerBtn.removeClass('open');
      $navLinks.removeClass('open');
      $overlay.removeClass('active');
      $body.removeClass('menu-open');
      $burgerBtn.attr('aria-expanded', 'false');
    }
  }
  
  // Close menu function
  function closeMenu() {
    $burgerBtn.removeClass('open');
    $navLinks.removeClass('open');
    $overlay.removeClass('active');
    $body.removeClass('menu-open');
    $burgerBtn.attr('aria-expanded', 'false');
  }
  
  // Burger button click
  $burgerBtn.on('click', function(e) {
    e.stopPropagation();
    toggleMenu();
  });
  
  // Close menu when clicking overlay
  $overlay.on('click', function() {
    closeMenu();
  });
  
  // Close menu when clicking on a nav link
  $('.nav-links a').on('click', function() {
    if ($(window).width() <= 768) {
      closeMenu();
    }
  });
  
  // Close menu with Escape key
  $(document).on('keydown', function(e) {
    if (e.key === 'Escape' && $burgerBtn.hasClass('open')) {
      closeMenu();
    }
  });
  
  // Close menu when window is resized to desktop
  $(window).on('resize', function() {
    if ($(window).width() > 768 && $burgerBtn.hasClass('open')) {
      closeMenu();
    }
  });
  
  // Add active class to current page
  const currentPage = window.location.pathname.split('/').pop();
  $('.nav-links a').each(function() {
    const href = $(this).attr('href');
    if (href === currentPage || (currentPage === '' && href === 'index.html')) {
      $(this).addClass('active');
    }
  });
  
  console.log("Mobile menu initialization complete");
});

let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("active", i === index);
    dots[i].classList.toggle("active", i === index);
  });
}

setInterval(() => {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}, 4000);
