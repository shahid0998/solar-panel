/* -------------------------------------------------------------
 * Kashmir Solar Power - Premium Interactive Script
 * Features: GSAP ScrollTrigger Animations, Solar Calculations,
 *           Mobile Menu, Custom Accordion, Smooth Count-ups,
 *           Contact Handler, Parallax Effects & Particles
 * ------------------------------------------------------------- */

document.addEventListener('DOMContentLoaded', () => {
  initHeader();
  initMobileMenu();
  initCalculator();
  initFAQ();
  initContactForm();
  initHeroParticles();

  // Wait for GSAP to load (it's deferred)
  const waitForGSAP = setInterval(() => {
    if (typeof gsap !== 'undefined' && typeof ScrollTrigger !== 'undefined') {
      clearInterval(waitForGSAP);
      gsap.registerPlugin(ScrollTrigger);
      initGSAPAnimations();
    }
  }, 50);
});

/* -------------------------------------------------------------
 * 1. Header scroll effect
 * ------------------------------------------------------------- */
function initHeader() {
  const header = document.querySelector('.main-header');
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };
  
  window.addEventListener('scroll', handleScroll);
  handleScroll();
}

/* -------------------------------------------------------------
 * 2. Mobile Drawer Navigation Menu
 * ------------------------------------------------------------- */
function initMobileMenu() {
  const menuToggleBtn = document.getElementById('menuToggleBtn');
  const mobileNav = document.getElementById('mobileNav');
  const mobileLinks = document.querySelectorAll('.mobile-link');
  
  const toggleMenu = () => {
    menuToggleBtn.classList.toggle('active');
    mobileNav.classList.toggle('active');
    document.body.classList.toggle('overflow-hidden');
  };
  
  menuToggleBtn.addEventListener('click', toggleMenu);
  
  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      menuToggleBtn.classList.remove('active');
      mobileNav.classList.remove('active');
      document.body.classList.remove('overflow-hidden');
    });
  });
}

/* -------------------------------------------------------------
 * 3. GSAP ScrollTrigger Animation Engine
 * ------------------------------------------------------------- */
function initGSAPAnimations() {
  // ---- Hero Section Animations ----
  const heroText = document.querySelector('[data-gsap="hero-text"]');
  const heroImage = document.querySelector('[data-gsap="hero-image"]');

  if (heroText) {
    const heroTL = gsap.timeline({ defaults: { ease: 'power3.out' } });
    
    heroTL
      .from(heroText.querySelector('.hero-tag'), {
        opacity: 0,
        y: 30,
        duration: 0.6
      })
      .from(heroText.querySelector('.hero-title'), {
        opacity: 0,
        y: 50,
        duration: 0.8,
        clipPath: 'inset(100% 0% 0% 0%)'
      }, '-=0.3')
      .from(heroText.querySelector('.hero-subtitle'), {
        opacity: 0,
        y: 30,
        duration: 0.6
      }, '-=0.4')
      .from(heroText.querySelectorAll('.hero-actions .btn'), {
        opacity: 0,
        y: 20,
        stagger: 0.12,
        duration: 0.5
      }, '-=0.3');
  }

  if (heroImage) {
    gsap.from(heroImage, {
      opacity: 0,
      scale: 0.85,
      x: 80,
      duration: 1.2,
      ease: 'power3.out',
      delay: 0.3
    });

    // Parallax scroll on hero image
    const parallaxImg = heroImage.querySelector('.hero-image-parallax');
    if (parallaxImg) {
      gsap.to(parallaxImg, {
        y: -60,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero-section',
          start: 'top top',
          end: 'bottom top',
          scrub: 1.5
        }
      });
    }

    // Shimmer sweep
    const shimmer = heroImage.querySelector('.hero-shimmer');
    if (shimmer) {
      gsap.to(shimmer, {
        x: '200%',
        duration: 2.5,
        delay: 1.2,
        ease: 'power2.inOut',
        repeat: -1,
        repeatDelay: 4
      });
    }
  }

  // ---- Section Headers Animation ----
  document.querySelectorAll('[data-gsap="section"]').forEach(section => {
    const header = section.querySelector('.section-header');
    if (header) {
      const subtitle = header.querySelector('.section-subtitle');
      const title = header.querySelector('.section-title');
      const bar = header.querySelector('.title-bar');

      const headerTL = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          end: 'top 40%',
          toggleActions: 'play none none none'
        }
      });

      if (subtitle) {
        headerTL.from(subtitle, {
          opacity: 0,
          y: 20,
          duration: 0.5,
          ease: 'power2.out'
        });
      }
      if (title) {
        headerTL.from(title, {
          opacity: 0,
          y: 40,
          duration: 0.7,
          ease: 'power3.out'
        }, '-=0.25');
      }
      if (bar) {
        headerTL.from(bar, {
          scaleX: 0,
          transformOrigin: 'center center',
          duration: 0.6,
          ease: 'power2.out'
        }, '-=0.3');
      }
    }

    // Animate whole section content (non-cards)
    const sectionContent = section.querySelector('.calculator-container, .faq-accordion-wrapper, .contact-card-wrapper');
    if (sectionContent) {
      gsap.from(sectionContent, {
        opacity: 0,
        y: 60,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionContent,
          start: 'top 85%',
          toggleActions: 'play none none none'
        }
      });
    }
  });

  // ---- Staggered Card Animations ----
  document.querySelectorAll('[data-gsap="card"]').forEach(card => {
    const delay = parseFloat(card.dataset.gsapDelay) || 0;
    
    gsap.from(card, {
      opacity: 0,
      y: 80,
      rotateX: 8,
      scale: 0.92,
      duration: 0.8,
      delay: delay,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: card,
        start: 'top 88%',
        toggleActions: 'play none none none'
      }
    });
  });

  // ---- FAQ Items Staggered Reveal ----
  const faqItems = document.querySelectorAll('.faq-item');
  if (faqItems.length) {
    gsap.from(faqItems, {
      opacity: 0,
      x: -40,
      stagger: 0.1,
      duration: 0.6,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: '.faq-accordion-wrapper',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });
  }

  // ---- Contact Card Split Animation ----
  const contactDetails = document.querySelector('.contact-details');
  const contactForm = document.querySelector('.contact-form-panel');
  
  if (contactDetails && contactForm) {
    const contactTL = gsap.timeline({
      scrollTrigger: {
        trigger: '.contact-card-wrapper',
        start: 'top 80%',
        toggleActions: 'play none none none'
      }
    });

    contactTL
      .from(contactDetails, {
        opacity: 0,
        x: -60,
        duration: 0.8,
        ease: 'power3.out'
      })
      .from(contactForm, {
        opacity: 0,
        x: 60,
        duration: 0.8,
        ease: 'power3.out'
      }, '-=0.5');
  }

  // ---- Footer Rise Animation ----
  const footer = document.querySelector('.main-footer');
  if (footer) {
    gsap.from(footer.querySelectorAll('.footer-brand-column, .footer-links-column'), {
      opacity: 0,
      y: 40,
      stagger: 0.15,
      duration: 0.7,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: footer,
        start: 'top 90%',
        toggleActions: 'play none none none'
      }
    });
  }

  // ---- Parallax Background Sections ----
  document.querySelectorAll('.calculator-section, .faq-section').forEach(section => {
    gsap.to(section, {
      backgroundPosition: '50% 30%',
      ease: 'none',
      scrollTrigger: {
        trigger: section,
        start: 'top bottom',
        end: 'bottom top',
        scrub: 2
      }
    });
  });

  // ---- Product Card Hover Tilt (Mouse based) ----
  document.querySelectorAll('.product-card, .benefit-card').forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      gsap.to(card, {
        rotateX: rotateX,
        rotateY: rotateY,
        transformPerspective: 1000,
        duration: 0.4,
        ease: 'power2.out'
      });
    });

    card.addEventListener('mouseleave', () => {
      gsap.to(card, {
        rotateX: 0,
        rotateY: 0,
        duration: 0.6,
        ease: 'power2.out'
      });
    });
  });

  // ---- Smooth progress indicator on scroll ----
  const progressBar = document.createElement('div');
  progressBar.className = 'scroll-progress-bar';
  document.body.appendChild(progressBar);

  gsap.to(progressBar, {
    scaleX: 1,
    transformOrigin: 'left center',
    ease: 'none',
    scrollTrigger: {
      trigger: document.body,
      start: 'top top',
      end: 'bottom bottom',
      scrub: 0.3
    }
  });
}

/* -------------------------------------------------------------
 * 4. Floating Solar Particles in Hero
 * ------------------------------------------------------------- */
function initHeroParticles() {
  const container = document.getElementById('heroParticles');
  if (!container) return;

  const particleCount = 18;
  
  for (let i = 0; i < particleCount; i++) {
    const particle = document.createElement('div');
    particle.className = 'hero-particle';
    
    // Randomize size, position, animation
    const size = Math.random() * 6 + 3;
    const posX = Math.random() * 100;
    const posY = Math.random() * 100;
    const animDuration = Math.random() * 8 + 6;
    const animDelay = Math.random() * 5;
    const brightness = Math.random() * 0.4 + 0.2;
    
    particle.style.cssText = `
      width: ${size}px;
      height: ${size}px;
      left: ${posX}%;
      top: ${posY}%;
      animation-duration: ${animDuration}s;
      animation-delay: ${animDelay}s;
      opacity: ${brightness};
    `;
    
    container.appendChild(particle);
  }
}

/* -------------------------------------------------------------
 * 5. Solar Savings Calculator Logic
 * ------------------------------------------------------------- */
function initCalculator() {
  const billRange = document.getElementById('billRange');
  const billValText = document.getElementById('billValText');
  const typeResidential = document.getElementById('typeResidential');
  const typeCommercial = document.getElementById('typeCommercial');
  
  const outCapacity = document.getElementById('outCapacity');
  const outPanels = document.getElementById('outPanels');
  const outAnnualSavings = document.getElementById('outAnnualSavings');
  const outPayback = document.getElementById('outPayback');
  const outTrees = document.getElementById('outTrees');
  const outCarbon = document.getElementById('outCarbon');
  const outSubsidy = document.getElementById('outSubsidy');
  const subsidyBox = document.getElementById('subsidyBox');

  // Track previous calculated states for animated transition counting
  let prevValues = {
    capacity: 0,
    panels: 0,
    annualSavings: 0,
    payback: 0,
    trees: 0,
    carbon: 0,
    subsidy: 0
  };

  const calculateSolar = () => {
    const monthlyBill = parseInt(billRange.value, 10);
    const isResidential = typeResidential.checked;
    
    billValText.textContent = monthlyBill.toLocaleString('en-IN');
    
    // Average J&K tariff: ~5.5 INR/kWh. Monthly consumed kWh = Bill / 5.5
    const monthlyKwh = monthlyBill / 5.5;
    
    // Recommended capacity: Kashmir has approx 4.2 peak sunlight hours.
    // System efficiency ratio is ~0.8. Required kW = (MonthlyKwh / 30) / (4.2 * 0.8)
    let capacityKw = (monthlyKwh / 30) / (4.2 * 0.8);
    
    // Custom rounding for real-world setups
    if (capacityKw < 1.0) {
      capacityKw = 1.0; // Min 1kW system
    } else if (capacityKw <= 3.0) {
      capacityKw = Math.round(capacityKw * 2) / 2; // Step by 0.5kW
    } else {
      capacityKw = Math.round(capacityKw); // Step by 1kW
    }
    
    // Panels required: Assuming high-efficiency monocrystalline 450W (0.45kW) panels
    const panelsNeeded = Math.ceil(capacityKw / 0.45);
    
    // Estimated Annual Savings: Solar systems cover roughly 90% of electricity bill
    const annualSavingsInr = Math.round(monthlyBill * 12 * 0.90);
    
    // Central PM Surya Ghar Subsidies:
    // 1 kW = 33,000 INR
    // 2 kW = 66,000 INR
    // 3 kW+ = 78,000 INR (Capped)
    let subsidyInr = 0;
    if (isResidential) {
      if (capacityKw >= 3) {
        subsidyInr = 78000;
      } else if (capacityKw >= 2) {
        subsidyInr = 66000;
      } else if (capacityKw >= 1) {
        subsidyInr = 33000;
      }
      subsidyBox.style.display = 'flex';
    } else {
      subsidyInr = 0;
      subsidyBox.style.display = 'none'; // Commercial doesn't have direct PM Surya Ghar subsidy
    }
    
    // Payback Period:
    // Approximate installation cost per kW in Kashmir = 60,000 INR
    const totalCost = capacityKw * 60000;
    const netCost = totalCost - subsidyInr;
    
    // Payback in years = Net Cost / Annual Savings
    let paybackYears = netCost / annualSavingsInr;
    paybackYears = Math.round(paybackYears * 10) / 10; // 1 decimal place
    
    // Clamp payback values for realistic display
    if (paybackYears < 3.2) paybackYears = 3.2;
    if (paybackYears > 5.5) paybackYears = 5.5;
    
    // Environmental Impact:
    // 1 kW system saves approx 1,100 kg CO2 per year in J&K coal-heavy grid offsets.
    const annualCarbonSavedKg = Math.round(capacityKw * 1100);
    // 1 mature tree absorbs ~22 kg of CO2 per year
    const matureTreesPlanted = Math.round(annualCarbonSavedKg / 22);

    // Animate output changes
    animateNumber(outCapacity, prevValues.capacity, capacityKw, 300, 1, ' kW');
    animateNumber(outPanels, prevValues.panels, panelsNeeded, 300, 0, ' panels');
    animateNumber(outAnnualSavings, prevValues.annualSavings, annualSavingsInr, 300, 0, '₹ ', true);
    animateNumber(outPayback, prevValues.payback, paybackYears, 300, 1, ' Years');
    animateNumber(outTrees, prevValues.trees, matureTreesPlanted, 300, 0, '');
    animateNumber(outCarbon, prevValues.carbon, annualCarbonSavedKg, 300, 0, '');
    
    if (isResidential) {
      animateNumber(outSubsidy, prevValues.subsidy, subsidyInr, 300, 0, '', true);
    }

    // Save current state for next animation cycle
    prevValues = {
      capacity: capacityKw,
      panels: panelsNeeded,
      annualSavings: annualSavingsInr,
      payback: paybackYears,
      trees: matureTreesPlanted,
      carbon: annualCarbonSavedKg,
      subsidy: subsidyInr
    };
  };

  // Event Listeners for inputs
  billRange.addEventListener('input', calculateSolar);
  typeResidential.addEventListener('change', calculateSolar);
  typeCommercial.addEventListener('change', calculateSolar);
  
  // Trigger initial calculation
  calculateSolar();
}

/* Helper to animate numbers dynamically */
function animateNumber(element, start, end, duration, decimals = 0, suffix = '', prefixStyle = false) {
  let startTimestamp = null;
  const step = (timestamp) => {
    if (!startTimestamp) startTimestamp = timestamp;
    const progress = Math.min((timestamp - startTimestamp) / duration, 1);
    const currentValue = progress * (end - start) + start;
    
    let formattedValue = currentValue.toFixed(decimals);
    if (decimals === 0) {
      formattedValue = Math.round(currentValue);
    }
    
    if (prefixStyle) {
      // If prefixStyle is active, format as currency (e.g. ₹ 48,000)
      const numericVal = parseFloat(formattedValue);
      element.textContent = suffix + numericVal.toLocaleString('en-IN');
    } else {
      element.textContent = formattedValue + suffix;
    }
    
    if (progress < 1) {
      window.requestAnimationFrame(step);
    }
  };
  window.requestAnimationFrame(step);
}

/* -------------------------------------------------------------
 * 6. FAQ Accordion Animation
 * ------------------------------------------------------------- */
function initFAQ() {
  const faqQuestions = document.querySelectorAll('.faq-question');
  
  faqQuestions.forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.parentElement;
      const answer = btn.nextElementSibling;
      const isActive = item.classList.contains('active');
      
      // Close other active FAQ items
      document.querySelectorAll('.faq-item').forEach(otherItem => {
        if (otherItem !== item && otherItem.classList.contains('active')) {
          otherItem.classList.remove('active');
          otherItem.querySelector('.faq-answer').style.maxHeight = null;
        }
      });
      
      if (!isActive) {
        item.classList.add('active');
        // Set dynamic max-height based on content height for a perfectly fluid transition
        answer.style.maxHeight = answer.scrollHeight + 'px';
      } else {
        item.classList.remove('active');
        answer.style.maxHeight = null;
      }
    });
  });
}

/* -------------------------------------------------------------
 * 7. Lead Contact Form & Modal Manager
 * ------------------------------------------------------------- */
function initContactForm() {
  // CONFIGURATION: Set your real Gmail address here to receive leads in real-time!
  const RECEIVER_EMAIL = "shahidfirdous0998@gmail.com"; 

  const quoteForm = document.getElementById('quoteForm');
  const formSubmitBtn = document.getElementById('formSubmitBtn');
  const btnText = formSubmitBtn.querySelector('.btn-text');
  const spinner = formSubmitBtn.querySelector('.spinner');
  
  const successModal = document.getElementById('successModal');
  const closeModalBtn = document.getElementById('closeModalBtn');
  
  quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Show spinner loading indicator
    formSubmitBtn.disabled = true;
    btnText.style.opacity = '0.3';
    spinner.style.display = 'inline-block';
    
    // Extract input values
    const name = document.getElementById('userName').value;
    const phone = document.getElementById('userPhone').value;
    const email = document.getElementById('userEmail').value;
    const district = document.getElementById('userDistrict').value;
    const solution = document.getElementById('systemSelect').value;
    const message = document.getElementById('userMessage').value;

    // Send asynchronous AJAX request to FormSubmit endpoint
    fetch(`https://formsubmit.co/ajax/${RECEIVER_EMAIL}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json"
      },
      body: JSON.stringify({
        Name: name,
        Phone: phone,
        Email: email,
        District: district,
        Solution: solution,
        Message: message,
        _subject: "🌞 New Inquiry: Kashmir Solar Power Website!"
      })
    })
    .then(response => {
      if (response.ok) {
        return response.json();
      }
      throw new Error("Form submission failed");
    })
    .then(data => {
      // Reset button state
      formSubmitBtn.disabled = false;
      btnText.style.opacity = '1';
      spinner.style.display = 'none';
      
      // Open Success Modal Overlay
      successModal.classList.add('active');
      
      // Clear form inputs
      quoteForm.reset();
    })
    .catch(err => {
      console.error("Submission error:", err);
      alert("Oops! Something went wrong while submitting the form. Please check your internet connection or try again.");
      
      // Reset button state on error
      formSubmitBtn.disabled = false;
      btnText.style.opacity = '1';
      spinner.style.display = 'none';
    });
  });
  
  // Close modal when close button is clicked
  closeModalBtn.addEventListener('click', () => {
    successModal.classList.remove('active');
  });
  
  // Close modal when clicking outside card overlay
  successModal.addEventListener('click', (e) => {
    if (e.target === successModal) {
      successModal.classList.remove('active');
    }
  });
}
