/**
 * Prime Nest - Main JavaScript
 * Converted from React/Next.js to vanilla JavaScript
 */

// ===== DOM Ready =====
document.addEventListener('DOMContentLoaded', function() {
  initHeader();
  initMobileMenu();
  initAccordions();
  initForms();
  initDashboard();
  initScrollAnimations();
});

// ===== Header Functionality =====
function initHeader() {
  const header = document.querySelector('.header');
  if (!header) return;

  // Add shadow on scroll
  window.addEventListener('scroll', function() {
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });
}

// ===== Mobile Menu =====
function initMobileMenu() {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const mobileNav = document.querySelector('.mobile-nav');
  const mobileNavLinks = document.querySelectorAll('.mobile-nav-link');

  if (!mobileMenuBtn || !mobileNav) return;

  mobileMenuBtn.addEventListener('click', function() {
    const isOpen = mobileNav.classList.contains('active');
    mobileNav.classList.toggle('active');
    
    // Update button icon
    const icon = mobileMenuBtn.querySelector('svg');
    if (icon) {
      icon.innerHTML = isOpen ? getMenuIcon() : getCloseIcon();
    }
  });

  // Close menu when clicking a link
  mobileNavLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      mobileNav.classList.remove('active');
    });
  });
}

function getMenuIcon() {
  return '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"/>';
}

function getCloseIcon() {
  return '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>';
}

// ===== Accordions =====
function initAccordions() {
  const accordionHeaders = document.querySelectorAll('.accordion-header');

  accordionHeaders.forEach(function(header) {
    header.addEventListener('click', function() {
      const item = header.closest('.accordion-item');
      const isActive = item.classList.contains('active');

      // Close all other accordion items in the same accordion
      const accordion = item.closest('.accordion');
      if (accordion) {
        accordion.querySelectorAll('.accordion-item').forEach(function(otherItem) {
          if (otherItem !== item) {
            otherItem.classList.remove('active');
          }
        });
      }

      // Toggle current item
      item.classList.toggle('active');
    });
  });
}

// ===== Form Handling =====
function initForms() {
  initContactForm();
  initLoginForm();
  initSignupForm();
  initPasswordToggle();
}

function initContactForm() {
  const contactForm = document.getElementById('contact-form');
  if (!contactForm) return;

  contactForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = contactForm.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Show loading state
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending...';

    // Simulate form submission
    setTimeout(function() {
      // Show success message
      const formContainer = contactForm.closest('.contact-form-card');
      if (formContainer) {
        formContainer.innerHTML = `
          <div class="card-body">
            <div class="contact-success">
              <div class="contact-success-icon">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M20 6L9 17l-5-5"/>
                </svg>
              </div>
              <h3 class="contact-success-title">Message Sent!</h3>
              <p class="contact-success-text">Thank you for reaching out. We'll get back to you within 24 hours.</p>
              <button onclick="location.reload()" class="btn btn-outline">Send Another Message</button>
            </div>
          </div>
        `;
      }
    }, 1000);
  });
}

function initLoginForm() {
  const loginForm = document.getElementById('login-form');
  if (!loginForm) return;

  loginForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const submitBtn = loginForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Signing in...';

    // Simulate login
    setTimeout(function() {
      window.location.href = 'dashboard.html';
    }, 1000);
  });
}

function initSignupForm() {
  const signupForm = document.getElementById('signup-form');
  if (!signupForm) return;

  let currentStep = 1;
  const step1 = document.getElementById('signup-step-1');
  const step2 = document.getElementById('signup-step-2');
  const progressSteps = document.querySelectorAll('.progress-step');

  // Password validation
  const passwordInput = document.getElementById('password');
  if (passwordInput) {
    passwordInput.addEventListener('input', function() {
      validatePassword(this.value);
    });
  }

  // Role selection
  const roleOptions = document.querySelectorAll('.role-option');
  roleOptions.forEach(function(option) {
    option.addEventListener('click', function() {
      roleOptions.forEach(function(opt) {
        opt.classList.remove('selected');
      });
      this.classList.add('selected');
      document.getElementById('selected-role').value = this.dataset.role;
    });
  });

  signupForm.addEventListener('submit', function(e) {
    e.preventDefault();

    if (currentStep === 1) {
      // Move to step 2
      if (step1) step1.style.display = 'none';
      if (step2) step2.style.display = 'block';
      progressSteps[1].classList.add('active');
      currentStep = 2;
      return;
    }

    // Final submit
    const submitBtn = signupForm.querySelector('button[type="submit"]');
    submitBtn.disabled = true;
    submitBtn.textContent = 'Creating account...';

    setTimeout(function() {
      window.location.href = 'dashboard.html';
    }, 1000);
  });

  // Back button
  const backBtn = document.getElementById('signup-back');
  if (backBtn) {
    backBtn.addEventListener('click', function() {
      if (step2) step2.style.display = 'none';
      if (step1) step1.style.display = 'block';
      progressSteps[1].classList.remove('active');
      currentStep = 1;
    });
  }
}

function validatePassword(password) {
  const requirements = [
    { id: 'req-length', met: password.length >= 8 },
    { id: 'req-uppercase', met: /[A-Z]/.test(password) },
    { id: 'req-number', met: /[0-9]/.test(password) },
    { id: 'req-special', met: /[^A-Za-z0-9]/.test(password) }
  ];

  requirements.forEach(function(req) {
    const el = document.getElementById(req.id);
    if (el) {
      if (req.met) {
        el.classList.add('met');
        el.classList.remove('unmet');
      } else {
        el.classList.remove('met');
        el.classList.add('unmet');
      }
    }
  });
}

function initPasswordToggle() {
  const toggleBtns = document.querySelectorAll('.password-toggle');

  toggleBtns.forEach(function(btn) {
    btn.addEventListener('click', function() {
      const input = this.closest('.password-input-wrapper').querySelector('input');
      const isPassword = input.type === 'password';
      
      input.type = isPassword ? 'text' : 'password';
      
      // Update icon
      this.innerHTML = isPassword ? getEyeOffIcon() : getEyeIcon();
    });
  });
}

function getEyeIcon() {
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>';
}

function getEyeOffIcon() {
  return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24"/><line x1="1" y1="1" x2="23" y2="23"/></svg>';
}

// ===== Dashboard Functionality =====
function initDashboard() {
  const sidebar = document.querySelector('.sidebar');
  const sidebarOverlay = document.querySelector('.sidebar-overlay');
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');

  if (!sidebar) return;

  // Mobile menu toggle
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', function() {
      sidebar.classList.toggle('open');
      if (sidebarOverlay) {
        sidebarOverlay.classList.toggle('active');
      }
    });
  }

  // Close sidebar when clicking overlay
  if (sidebarOverlay) {
    sidebarOverlay.addEventListener('click', function() {
      sidebar.classList.remove('open');
      this.classList.remove('active');
    });
  }

  // Close sidebar when clicking a link on mobile
  const sidebarLinks = sidebar.querySelectorAll('.sidebar-link');
  sidebarLinks.forEach(function(link) {
    link.addEventListener('click', function() {
      if (window.innerWidth < 1024) {
        sidebar.classList.remove('open');
        if (sidebarOverlay) {
          sidebarOverlay.classList.remove('active');
        }
      }
    });
  });
}

// ===== Scroll Animations =====
function initScrollAnimations() {
  const animateElements = document.querySelectorAll('[data-animate]');

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-slide-up');
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1
    });

    animateElements.forEach(function(el) {
      observer.observe(el);
    });
  } else {
    // Fallback for older browsers
    animateElements.forEach(function(el) {
      el.classList.add('animate-slide-up');
    });
  }
}

// ===== Utility Functions =====
function formatCurrency(amount) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD'
  }).format(amount);
}

function formatDate(date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric'
  }).format(new Date(date));
}

// ===== Export for use in other scripts =====
window.PrimeNest = {
  formatCurrency: formatCurrency,
  formatDate: formatDate
};
