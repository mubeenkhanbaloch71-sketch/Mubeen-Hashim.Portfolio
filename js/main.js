/* ============================================================
   Shared behaviour — header scroll state, mobile menu, reveal
   animations, back-to-top, FAQ accordion, filters, search.
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* Header scroll state */
  const header = document.getElementById('site-header');
  const onScroll = () => {
    if (window.scrollY > 30) header.classList.add('scrolled');
    else header.classList.remove('scrolled');
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Mobile menu */
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');
  if (menuToggle && navLinks) {
    menuToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      const icon = menuToggle.querySelector('i');
      icon.className = navLinks.classList.contains('open') ? 'ri-close-line' : 'ri-menu-3-line';
    });
    navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      navLinks.classList.remove('open');
      const icon = menuToggle.querySelector('i');
      if (icon) icon.className = 'ri-menu-3-line';
    }));
  }

  /* Active nav link by current page */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-link').forEach(a => {
    const href = a.getAttribute('href');
    if (href === path || (path === '' && href === 'index.html')) a.classList.add('active');
  });

  /* Scroll reveal */
  const revealEls = document.querySelectorAll('.reveal:not(.in)');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -60px 0px' });
    revealEls.forEach(el => io.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add('in'));
  }

  /* Back to top button visibility (optional floating button) */
  const backTop = document.querySelectorAll('.back-top');
  backTop.forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  });

  /* FAQ accordion */
  document.querySelectorAll('.faq-item').forEach(item => {
    const q = item.querySelector('.faq-q');
    const a = item.querySelector('.faq-a');
    if (!q || !a) return;
    q.addEventListener('click', () => {
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(other => {
        if (other !== item) {
          other.classList.remove('open');
          other.querySelector('.faq-a').style.maxHeight = null;
        }
      });
      item.classList.toggle('open', !isOpen);
      a.style.maxHeight = !isOpen ? a.scrollHeight + 'px' : null;
    });
  });

  /* Project / blog filter buttons */
  document.querySelectorAll('.filter-group').forEach(group => {
    const buttons = group.querySelectorAll('.filter-btn');
    buttons.forEach(btn => {
      btn.addEventListener('click', () => {
        buttons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.dataset.filter;
        const targetGrid = document.querySelector(group.dataset.target);
        if (!targetGrid) return;
        targetGrid.querySelectorAll('[data-category]').forEach(card => {
          const show = filter === 'all' || card.dataset.category === filter;
          card.style.display = show ? '' : 'none';
        });
      });
    });
  });

  /* Simple search filter (matches title text) */
  document.querySelectorAll('.search-box input').forEach(input => {
    input.addEventListener('input', () => {
      const term = input.value.trim().toLowerCase();
      const targetSel = input.dataset.target;
      const targetGrid = targetSel ? document.querySelector(targetSel) : null;
      if (!targetGrid) return;
      targetGrid.querySelectorAll('[data-title]').forEach(card => {
        const match = card.dataset.title.toLowerCase().includes(term);
        card.style.display = match ? '' : 'none';
      });
    });
  });

  /* Demo form submit handler (any form with .demo-form) */
  document.querySelectorAll('.demo-form').forEach(form => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const status = form.querySelector('.form-status');
      if (status) status.style.display = 'block';
      form.reset();
    });
  });

  /* Magnetic effect on primary buttons (desktop only, subtle) */
  if (window.matchMedia('(pointer:fine)').matches) {
    document.querySelectorAll('.btn-primary').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const r = btn.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.12;
        const y = (e.clientY - r.top - r.height / 2) * 0.25;
        btn.style.transform = `translate(${x}px, ${y}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* Table of contents active link tracking (blog details page) */
  const tocLinks = document.querySelectorAll('.toc a');
  if (tocLinks.length) {
    const targets = Array.from(tocLinks).map(a => document.querySelector(a.getAttribute('href'))).filter(Boolean);
    const tocObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const id = '#' + entry.target.id;
          tocLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === id));
        }
      });
    }, { rootMargin: '-20% 0px -60% 0px' });
    targets.forEach(t => tocObserver.observe(t));
  }

});
