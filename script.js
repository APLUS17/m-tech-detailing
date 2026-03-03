/* ============================================
   M-Tech Detailing — Interactions & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // --- Scroll-Triggered Reveal Animations ---
    const revealElements = document.querySelectorAll('.reveal');

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.15,
        rootMargin: '0px 0px -40px 0px'
    });

    revealElements.forEach(el => revealObserver.observe(el));


    // --- Header Scroll Effect ---
    const header = document.getElementById('header');
    let lastScroll = 0;

    const handleHeaderScroll = () => {
        const scrollY = window.scrollY;
        if (scrollY > 60) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
        lastScroll = scrollY;
    };

    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll(); // run on load


    // --- Sticky Mobile CTA ---
    const stickyCta = document.getElementById('sticky-cta');
    const heroSection = document.getElementById('hero');

    if (stickyCta && heroSection) {
        const stickyObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (!entry.isIntersecting) {
                    stickyCta.classList.add('visible');
                } else {
                    stickyCta.classList.remove('visible');
                }
            });
        }, {
            threshold: 0,
            rootMargin: '-100px 0px 0px 0px'
        });

        stickyObserver.observe(heroSection);
    }


    // --- Smooth Scroll for Anchor Links ---
    document.querySelectorAll('a[href^="#"]').forEach(link => {
        link.addEventListener('click', (e) => {
            const targetId = link.getAttribute('href');
            if (targetId === '#') return;

            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });

                // Close mobile nav if open
                const nav = document.getElementById('nav');
                if (nav) nav.classList.remove('open');
            }
        });
    });


    // --- Mobile Nav Toggle ---
    const mobileToggle = document.getElementById('mobile-toggle');
    const nav = document.getElementById('nav');

    if (mobileToggle && nav) {
        mobileToggle.addEventListener('click', () => {
            nav.classList.toggle('open');
            mobileToggle.classList.toggle('active');
        });
    }


    // --- Quote Form Handling ---
    const quoteForm = document.getElementById('quote-form');

    if (quoteForm) {
        quoteForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('name').value.trim();
            const phone = document.getElementById('phone').value.trim();
            const vehicle = document.getElementById('vehicle').value.trim();
            const service = document.getElementById('service').value;
            const message = document.getElementById('message').value.trim();

            if (!name || !phone || !vehicle || !service) {
                alert('Please fill in all required fields.');
                return;
            }

            // Build the SMS body
            const smsBody = encodeURIComponent(
                `Hi M-Tech! I'd like a quote.\n` +
                `Name: ${name}\n` +
                `Vehicle: ${vehicle}\n` +
                `Service: ${service}\n` +
                (message ? `Notes: ${message}\n` : '')
            );

            // Attempt to open SMS/text
            const smsLink = `sms:+15551234567?body=${smsBody}`;

            // Show success state
            const submitBtn = quoteForm.querySelector('.form-submit .btn-primary');
            const originalHTML = submitBtn.innerHTML;
            submitBtn.innerHTML = `
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
        Sending...
      `;
            submitBtn.style.background = 'var(--success)';
            submitBtn.style.boxShadow = '0 4px 20px rgba(0, 200, 83, 0.35)';
            submitBtn.disabled = true;

            setTimeout(() => {
                window.location.href = smsLink;

                // Reset after redirect
                setTimeout(() => {
                    submitBtn.innerHTML = `
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>
            Quote Request Sent!
          `;
                    submitBtn.style.background = 'var(--success)';

                    setTimeout(() => {
                        submitBtn.innerHTML = originalHTML;
                        submitBtn.style.background = '';
                        submitBtn.style.boxShadow = '';
                        submitBtn.disabled = false;
                        quoteForm.reset();
                    }, 3000);
                }, 500);
            }, 600);
        });
    }


    // --- Phone Number Auto-Formatting ---
    const phoneInput = document.getElementById('phone');

    if (phoneInput) {
        phoneInput.addEventListener('input', (e) => {
            let value = e.target.value.replace(/\D/g, '');
            if (value.length > 10) value = value.slice(0, 10);

            if (value.length >= 7) {
                value = `(${value.slice(0, 3)}) ${value.slice(3, 6)}-${value.slice(6)}`;
            } else if (value.length >= 4) {
                value = `(${value.slice(0, 3)}) ${value.slice(3)}`;
            } else if (value.length >= 1) {
                value = `(${value}`;
            }

            e.target.value = value;
        });
    }


    // --- Service Card Hover Stats (Extra Polish) ---
    document.querySelectorAll('.service-card').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.setProperty('--hover-y', '-4px');
        });
        card.addEventListener('mouseleave', () => {
            card.style.setProperty('--hover-y', '0px');
        });
    });

});
