document.addEventListener('DOMContentLoaded', () => {
  // 1. Initialize Lucide Icons
  if (typeof lucide !== 'undefined') {
    lucide.createIcons();
  }

  // 2. Scroll-dependent Header Styling
  const header = document.getElementById('main-header');
  if (header) {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        header.className = 'fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#111827] shadow-2xl shadow-black/40 border-b border-white/5';
      } else {
        header.className = 'fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-[#111827]/95 backdrop-blur-sm';
      }
    };
    window.addEventListener('scroll', handleScroll);
    // Initial check
    handleScroll();
  }

  // 3. Mobile Menu Toggle
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const menuIcon = document.getElementById('menu-icon');
  const closeIcon = document.getElementById('close-icon');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', () => {
      const isHidden = mobileMenu.classList.contains('hidden');
      if (isHidden) {
        // Open
        mobileMenu.classList.remove('hidden');
        setTimeout(() => {
          mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px';
          mobileMenu.style.opacity = '1';
        }, 10);
        if (menuIcon) menuIcon.classList.add('hidden');
        if (closeIcon) closeIcon.classList.remove('hidden');
      } else {
        // Close
        mobileMenu.style.maxHeight = '0px';
        mobileMenu.style.opacity = '0';
        const transitionEndHandler = () => {
          mobileMenu.classList.add('hidden');
          mobileMenu.removeEventListener('transitionend', transitionEndHandler);
        };
        mobileMenu.addEventListener('transitionend', transitionEndHandler);
        // Fallback if transition event doesn't fire
        setTimeout(() => {
          if (!mobileMenu.style.maxHeight || mobileMenu.style.maxHeight === '0px') {
            mobileMenu.classList.add('hidden');
          }
        }, 350);
        if (menuIcon) menuIcon.classList.remove('hidden');
        if (closeIcon) closeIcon.classList.add('hidden');
      }
    });
  }

  // 4. Navbar Logo Fallback
  const logo = document.getElementById('navbar-logo');
  const logoFallback = document.getElementById('navbar-logo-fallback');
  if (logo && logoFallback) {
    logo.addEventListener('error', () => {
      logo.style.display = 'none';
      logoFallback.classList.remove('hidden');
      logoFallback.style.display = 'flex';
    });
    // Trigger if already broken before listener registered
    if (logo.complete && logo.naturalWidth === 0) {
      logo.dispatchEvent(new Event('error'));
    }
  }

  // 5. Dynamic Copyright Year
  const copyrightYear = document.getElementById('copyright-year');
  if (copyrightYear) {
    copyrightYear.textContent = new Date().getFullYear();
  }

  // 6. Portfolio Category Filtering
  const filterButtons = document.querySelectorAll('.portfolio-tab');
  const portfolioItems = document.querySelectorAll('.portfolio-item');

  if (filterButtons.length > 0 && portfolioItems.length > 0) {
    filterButtons.forEach(button => {
      button.addEventListener('click', () => {
        const filter = button.getAttribute('data-filter');

        // Reset active styling on all tabs
        filterButtons.forEach(btn => {
          btn.className = 'portfolio-tab px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border border-gray-200 text-gray-600 hover:border-[#0980e4] hover:text-[#0980e4] hover:bg-[#0980e4]/5';
        });

        // Set active styling on clicked tab
        button.className = 'portfolio-tab px-4 py-2 rounded-full text-sm font-medium transition-all duration-200 border bg-[#0980e4] text-white border-[#0980e4]';

        // Filter Grid Items
        portfolioItems.forEach(item => {
          const category = item.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            item.style.display = 'flex';
            setTimeout(() => {
              item.style.opacity = '1';
              item.style.transform = 'scale(1)';
            }, 20);
          } else {
            item.style.opacity = '0';
            item.style.transform = 'scale(0.95)';
            const transitionEnd = () => {
              if (item.style.opacity === '0') {
                item.style.display = 'none';
              }
              item.removeEventListener('transitionend', transitionEnd);
            };
            item.addEventListener('transitionend', transitionEnd);
            // Fallback
            setTimeout(() => {
              if (item.style.opacity === '0') {
                item.style.display = 'none';
              }
            }, 300);
          }
        });
      });
    });
  }

  // 7. FAQ Accordion (Contact Page)
  const faqTriggers = document.querySelectorAll('.faq-trigger');
  if (faqTriggers.length > 0) {
    faqTriggers.forEach(trigger => {
      trigger.addEventListener('click', () => {
        const parent = trigger.closest('.faq-item');
        const content = parent.querySelector('.faq-content');
        const icon = trigger.querySelector('.faq-icon');
        const isCollapsed = content.classList.contains('hidden');

        // Close all other items
        document.querySelectorAll('.faq-item').forEach(item => {
          if (item !== parent) {
            const itemContent = item.querySelector('.faq-content');
            const itemIcon = item.querySelector('.faq-icon');
            if (itemContent && !itemContent.classList.contains('hidden')) {
              itemContent.style.maxHeight = '0px';
              if (itemIcon) itemIcon.style.transform = 'rotate(0deg)';
              const endHandler = () => {
                itemContent.classList.add('hidden');
                itemContent.removeEventListener('transitionend', endHandler);
              };
              itemContent.addEventListener('transitionend', endHandler);
              setTimeout(() => {
                itemContent.classList.add('hidden');
              }, 250);
            }
          }
        });

        if (isCollapsed) {
          // Open current item
          content.classList.remove('hidden');
          setTimeout(() => {
            content.style.maxHeight = content.scrollHeight + 'px';
            if (icon) icon.style.transform = 'rotate(90deg)';
          }, 10);
        } else {
          // Close current item
          content.style.maxHeight = '0px';
          if (icon) icon.style.transform = 'rotate(0deg)';
          const endHandler = () => {
            content.classList.add('hidden');
            content.removeEventListener('transitionend', endHandler);
          };
          content.addEventListener('transitionend', endHandler);
          setTimeout(() => {
            content.classList.add('hidden');
          }, 250);
        }
      });
    });
  }

  // 8. Contact Form Asynchronous Handling
  const contactForm = document.getElementById('contact-form');
  const formView = document.getElementById('form-view');
  const contactSuccess = document.getElementById('contact-success');
  const submitBtn = document.getElementById('form-submit-btn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();

      // Set submitting state
      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.innerHTML = `
          <div class="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin"></div>
          <span>Sending...</span>
        `;
      }

      // Simulate sending brief (1.5 seconds delay)
      setTimeout(() => {
        if (formView && contactSuccess) {
          formView.classList.add('hidden');
          contactSuccess.classList.remove('hidden');
          contactSuccess.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
      }, 1500);
    });
  }
});
