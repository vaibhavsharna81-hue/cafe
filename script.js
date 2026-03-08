/* ============================================================
   NIOR CAFÉ — SCRIPT.JS
   ============================================================ */

document.addEventListener('DOMContentLoaded', () => {

  /* ── Page Loader ── */
  window.addEventListener('load', () => {
    setTimeout(() => {
      document.getElementById('loader')?.classList.add('hidden');
    }, 2400);
  });

  /* ── Custom Cursor ── */
  const cur  = document.getElementById('cursor');
  const ring = document.getElementById('cursorRing');
  if (cur && ring) {
    let mx = 0, my = 0, rx = 0, ry = 0;
    document.addEventListener('mousemove', e => { mx = e.clientX; my = e.clientY; });
    (function animCursor() {
      rx += (mx - rx) * 0.1;
      ry += (my - ry) * 0.1;
      cur.style.transform  = `translate(${mx - 6}px,${my - 6}px)`;
      ring.style.transform = `translate(${rx - 18}px,${ry - 18}px)`;
      requestAnimationFrame(animCursor);
    })();
    document.querySelectorAll('a,button,.tab-btn,.card-add,.slider-btn,.slider-dot,.gallery-item').forEach(el => {
      el.addEventListener('mouseenter', () => { ring.style.transform = `translate(${rx-18}px,${ry-18}px) scale(1.5)`; });
      el.addEventListener('mouseleave', () => { ring.style.transform = `translate(${rx-18}px,${ry-18}px) scale(1)`; });
    });
  }

  /* ── Navbar scroll ── */
  const navbar = document.getElementById('navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      navbar.classList.toggle('scrolled', window.scrollY > 50);
    });
  }

  /* ── Mobile hamburger ── */
  const ham   = document.getElementById('hamburger');
  const mob   = document.getElementById('mobileMenu');
  const ov    = document.getElementById('overlay');
  if (ham && mob && ov) {
    const closeMenu = () => {
      ham.classList.remove('open');
      mob.classList.remove('open');
      ov.classList.remove('open');
    };
    ham.addEventListener('click', () => {
      ham.classList.toggle('open');
      mob.classList.toggle('open');
      ov.classList.toggle('open');
    });
    ov.addEventListener('click', closeMenu);
    document.querySelectorAll('.mob-link').forEach(l => l.addEventListener('click', closeMenu));
  }

  /* ── Hero parallax on mouse ── */
  const heroVisual = document.querySelector('.hero-visual');
  const heroCup    = document.querySelector('.hero-cup');
  if (heroVisual && heroCup) {
    heroVisual.addEventListener('mousemove', e => {
      const r = heroVisual.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width  - 0.5) * 22;
      const y = ((e.clientY - r.top)  / r.height - 0.5) * 22;
      heroCup.style.transform = `translateY(-50%) translateY(${y * -0.65}px) translateX(${x * 0.4}px)`;
    });
    heroVisual.addEventListener('mouseleave', () => {
      heroCup.style.transform = 'translateY(-50%)';
    });
  }

  /* ── Menu tabs ── */
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const cat = btn.dataset.cat;
      document.querySelectorAll('.menu-card').forEach(card => {
        card.classList.toggle('visible', cat === 'all' || card.dataset.cat === cat);
      });
    });
  });

  /* ── 3D Card Tilt ── */
  document.querySelectorAll('.menu-card').forEach(card => {
    card.addEventListener('mousemove', e => {
      const r = card.getBoundingClientRect();
      const x = ((e.clientX - r.left) / r.width  - 0.5) * 20;
      const y = ((e.clientY - r.top)  / r.height - 0.5) * 20;
      card.style.transform = `perspective(900px) rotateY(${x}deg) rotateX(${-y}deg) translateZ(14px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateZ(0)';
    });
  });

  /* ── Testimonials Slider ── */
  let tIndex = 0;
  const track = document.getElementById('tTrack');
  const dots  = document.querySelectorAll('.slider-dot');
  const tCards = document.querySelectorAll('.testimonial-card');
  const visCount = () => window.innerWidth > 1000 ? 3 : window.innerWidth > 650 ? 2 : 1;
  const maxIdx   = () => Math.max(0, tCards.length - visCount());

  function goTo(i) {
    tIndex = Math.max(0, Math.min(i, maxIdx()));
    if (!track) return;
    const gap    = 24;
    const wrap   = track.parentElement.offsetWidth;
    const cardW  = (wrap - gap * (visCount() - 1)) / visCount();
    track.style.transform = `translateX(-${tIndex * (cardW + gap)}px)`;
    dots.forEach((d, j) => d.classList.toggle('active', j === tIndex));
  }

  document.getElementById('tPrev')?.addEventListener('click', () => goTo(tIndex - 1));
  document.getElementById('tNext')?.addEventListener('click', () => goTo(tIndex + 1));
  dots.forEach(d => d.addEventListener('click', () => goTo(+d.dataset.i)));
  setInterval(() => goTo(tIndex >= maxIdx() ? 0 : tIndex + 1), 5000);
  window.addEventListener('resize', () => goTo(tIndex));

  /* ── Reservation form ── */
  const rDate = document.getElementById('rDate');
  if (rDate) rDate.setAttribute('min', new Date().toISOString().split('T')[0]);

  /* ── Scroll Reveal ── */
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        e.target.classList.add('revealed');
        revealObs.unobserve(e.target); // fire once
      }
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('[data-reveal]').forEach(el => revealObs.observe(el));

  /* ── Smooth anchor scroll for all internal links ── */
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

});

/* ── Reservation submit (global so onclick="" works) ── */
function submitReservation() {
  const vals = ['rName','rPhone','rDate','rTime','rGuests'].map(id => document.getElementById(id)?.value);
  if (vals.some(v => !v)) {
    alert('Please fill in all required fields.');
    return;
  }
  document.getElementById('reserveForm').style.display = 'none';
  document.getElementById('formSuccess').style.display  = 'block';
}