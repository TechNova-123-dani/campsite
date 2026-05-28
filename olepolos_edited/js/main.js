/* ============================================================
   OLEPOLOS CAMPSITE — GLOBAL JS v2  (no custom cursor)
   ============================================================ */

// ─── LOADER ───
window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  if (!loader) return;
  const pct = loader.querySelector('.loader-percent');
  let p = 0;
  const t = setInterval(() => {
    p += Math.random() * 18;
    if (p >= 100) { p = 100; clearInterval(t); }
    if (pct) pct.textContent = Math.floor(p) + '%';
    setTimeout(() => {
      loader.classList.add('hidden');
      document.body.style.overflow = '';
    }, 400);
  }, 180);
  document.body.style.overflow = 'hidden';
});

// ─── SCROLL PROGRESS & NAVBAR ───
window.addEventListener('scroll', () => {
  const s = window.scrollY;
  const h = document.documentElement.scrollHeight - window.innerHeight;
  const progress = document.querySelector('.scroll-progress');
  if (progress) progress.style.transform = `scaleX(${s / h})`;
  const nav = document.querySelector('.navbar');
  if (nav) nav.classList.toggle('scrolled', s > 60);
});

// ─── HAMBURGER NAV ───
function openMenu() {
  document.querySelector('.nav-mobile-menu')?.classList.add('open');
  document.querySelector('.nav-overlay')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeMenu() {
  document.querySelector('.nav-mobile-menu')?.classList.remove('open');
  document.querySelector('.nav-overlay')?.classList.remove('open');
  document.body.style.overflow = '';
}
document.querySelector('.nav-hamburger')?.addEventListener('click', openMenu);
document.querySelector('.nav-overlay')?.addEventListener('click', closeMenu);
document.querySelector('.nav-close')?.addEventListener('click', closeMenu);

// ─── ACTIVE NAV LINK ───
const currentPage = window.location.pathname.split('/').pop() || 'index.html';
document.querySelectorAll('.nav-links a, .nav-mobile-menu a').forEach(link => {
  const href = link.getAttribute('href');
  if (href && (href === currentPage || (currentPage === '' && href === 'index.html'))) {
    link.classList.add('active');
  }
});

// ─── SCROLL ANIMATIONS ───
const aosEls = document.querySelectorAll('[data-aos]');
if (aosEls.length) {
  const obs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        const delay = parseInt(e.target.getAttribute('data-aos-delay') || 0);
        setTimeout(() => e.target.classList.add('aos-animate'), delay);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
  aosEls.forEach(el => obs.observe(el));
}

// ─── BOOKING MODAL ───
function openBookingModal() {
  document.getElementById('bookingModal')?.classList.add('open');
  document.body.style.overflow = 'hidden';
}
function closeBookingModal() {
  document.getElementById('bookingModal')?.classList.remove('open');
  document.body.style.overflow = '';
}
document.querySelectorAll('[data-book]').forEach(btn => btn.addEventListener('click', e => { e.preventDefault(); openBookingModal(); }));
document.querySelector('#bookingModal .modal-close')?.addEventListener('click', closeBookingModal);
document.getElementById('bookingModal')?.addEventListener('click', e => {
  if (e.target === e.currentTarget) closeBookingModal();
});

// ─── WHATSAPP BOOKING FORM ───
document.getElementById('bookingForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const f = e.currentTarget;
  const name     = f.querySelector('[name="name"]')?.value || '';
  const country  = f.querySelector('[name="country"]')?.value || '';
  const checkin  = f.querySelector('[name="checkin"]')?.value || '';
  const checkout = f.querySelector('[name="checkout"]')?.value || '';
  const guests   = f.querySelector('[name="guests"]')?.value || '';
  const exp      = f.querySelector('[name="experience"]')?.value || '';
  const msg = encodeURIComponent(
    `Hello Olepolos Campsite! 🌍\n\nI would like to inquire about accommodation, safaris and trekking experiences.\n\n` +
    `📋 *Booking Details:*\n• Name: ${name}\n• Country: ${country}\n• Check-in: ${checkin}\n` +
    `• Check-out: ${checkout}\n• Guests: ${guests}\n• Experience: ${exp}\n\nPlease confirm availability. Thank you! 🦁`
  );
  window.open(`https://wa.me/254725259186?text=${msg}`, '_blank');
  closeBookingModal();
});

// ─── COUNTER ANIMATION ───
function animateCounter(el) {
  const target = parseInt(el.getAttribute('data-target') || 0);
  const suffix = el.getAttribute('data-suffix') || '';
  const duration = 2200;
  const start = performance.now();
  (function update(now) {
    const p = Math.min((now - start) / duration, 1);
    const ease = 1 - Math.pow(1 - p, 3);
    el.textContent = Math.floor(ease * target) + suffix;
    if (p < 1) requestAnimationFrame(update);
  })(start);
}
const cntObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting && !e.target.classList.contains('counted')) {
      e.target.classList.add('counted');
      animateCounter(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('.stat-number[data-target]').forEach(el => cntObs.observe(el));

// ─── FLOATING EMBERS ───
function createEmbers(container) {
  if (!container) return;
  for (let i = 0; i < 20; i++) {
    const em = document.createElement('div');
    em.className = 'ember';
    em.style.cssText = `left:${Math.random()*100}%;bottom:${Math.random()*30}%;--dur:${5+Math.random()*8}s;--delay:${Math.random()*6}s;width:${2+Math.random()*5}px;height:${2+Math.random()*5}px;background:${Math.random()>0.5?'#FF5733':'#FFC300'};`;
    container.appendChild(em);
  }
}
document.querySelectorAll('.particles-wrap').forEach(createEmbers);

// ─── SMOOTH SCROLL ───
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const t = document.querySelector(a.getAttribute('href'));
    if (t) { e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
  });
});

// ─── THEME TOGGLE ───
document.querySelector('.theme-toggle')?.addEventListener('click', function() {
  document.body.classList.toggle('light-safari');
  this.textContent = document.body.classList.contains('light-safari') ? '🌙' : '☀️';
});

// ─── 3D TILT CARDS ───
document.querySelectorAll('[data-tilt]').forEach(card => {
  card.addEventListener('mousemove', e => {
    const r = card.getBoundingClientRect();
    const x = ((e.clientX - r.left) / r.width - 0.5) * 14;
    const y = ((e.clientY - r.top) / r.height - 0.5) * -14;
    card.style.transform = `perspective(800px) rotateX(${y}deg) rotateY(${x}deg) translateY(-6px)`;
  });
  card.addEventListener('mouseleave', () => {
    card.style.transition = 'transform 0.5s ease';
    card.style.transform = 'perspective(800px) rotateX(0) rotateY(0) translateY(0)';
  });
  card.addEventListener('mouseenter', () => { card.style.transition = 'none'; });
});

// ─── GALLERY LIGHTBOX ───
function initLightbox() {
  const images = document.querySelectorAll('.gallery-img');
  if (!images.length) return;
  const lb = document.createElement('div');
  lb.style.cssText = 'position:fixed;inset:0;background:rgba(0,0,0,0.96);z-index:99999;display:flex;align-items:center;justify-content:center;opacity:0;visibility:hidden;transition:all 0.4s ease;padding:1rem;';
  lb.innerHTML = `
    <button style="position:absolute;top:1.5rem;right:1.5rem;background:rgba(255,195,0,0.15);border:1px solid rgba(255,195,0,0.4);color:#FFC300;font-size:1.2rem;width:44px;height:44px;border-radius:50%;cursor:pointer;">✕</button>
    <button class="lb-prev" style="position:absolute;left:1.5rem;top:50%;transform:translateY(-50%);background:rgba(255,195,0,0.15);border:1px solid rgba(255,195,0,0.4);color:#FFC300;font-size:2rem;width:52px;height:52px;border-radius:50%;cursor:pointer;">‹</button>
    <img style="max-width:90vw;max-height:88vh;object-fit:contain;border-radius:12px;box-shadow:0 20px 80px rgba(0,0,0,0.9);" src="" alt="">
    <button class="lb-next" style="position:absolute;right:1.5rem;top:50%;transform:translateY(-50%);background:rgba(255,195,0,0.15);border:1px solid rgba(255,195,0,0.4);color:#FFC300;font-size:2rem;width:52px;height:52px;border-radius:50%;cursor:pointer;">›</button>`;
  document.body.appendChild(lb);
  const img = lb.querySelector('img');
  const arr = Array.from(images);
  let cur = 0;
  const show = i => { cur = (i + arr.length) % arr.length; img.src = arr[cur].src; img.alt = arr[cur].alt || ''; };
  arr.forEach((im, i) => { im.style.cursor = 'zoom-in'; im.addEventListener('click', () => { show(i); lb.style.opacity='1'; lb.style.visibility='visible'; document.body.style.overflow='hidden'; }); });
  const close = () => { lb.style.opacity='0'; lb.style.visibility='hidden'; document.body.style.overflow=''; };
  lb.querySelector('button').addEventListener('click', close);
  lb.querySelector('.lb-prev').addEventListener('click', () => show(cur - 1));
  lb.querySelector('.lb-next').addEventListener('click', () => show(cur + 1));
  lb.addEventListener('click', e => { if (e.target === lb) close(); });
  document.addEventListener('keydown', e => {
    if (lb.style.visibility === 'visible') {
      if (e.key === 'ArrowLeft') show(cur - 1);
      if (e.key === 'ArrowRight') show(cur + 1);
      if (e.key === 'Escape') close();
    }
  });
}
initLightbox();

// ─── PARALLAX ───
window.addEventListener('scroll', () => {
  const y = window.scrollY;
  document.querySelectorAll('[data-parallax]').forEach(el => {
    const speed = parseFloat(el.getAttribute('data-parallax') || 0.3);
    el.style.transform = `translateY(${y * speed}px)`;
  });
});

// ─── TYPED TEXT ───
document.querySelectorAll('[data-typed]').forEach(el => {
  const words = JSON.parse(el.getAttribute('data-typed') || '[]');
  if (!words.length) return;
  let wi = 0, ci = 0, del = false;
  function type() {
    const w = words[wi];
    el.textContent = del ? w.slice(0, --ci) : w.slice(0, ++ci);
    if (!del && ci === w.length) { del = true; setTimeout(type, 2000); return; }
    if (del && ci === 0) { del = false; wi = (wi + 1) % words.length; }
    setTimeout(type, del ? 60 : 110);
  }
  type();
});

// ─── EMAIL FORM ───
document.getElementById('contactForm')?.addEventListener('submit', async e => {
  e.preventDefault();
  const f = e.currentTarget;
  const btn = f.querySelector('[type="submit"]');
  if (btn) { btn.textContent = 'Sending...'; btn.disabled = true; }
  try {
    const r = await fetch('https://formsubmit.co/ajax/olepoloscampsite@gmail.com', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
      body: JSON.stringify({
        name: f.querySelector('[name="name"]')?.value,
        email: f.querySelector('[name="email"]')?.value,
        subject: f.querySelector('[name="subject"]')?.value || 'Website Inquiry',
        message: f.querySelector('[name="message"]')?.value,
      })
    });
    if (r.ok) {
      const div = document.createElement('div');
      div.style.cssText = 'background:rgba(27,77,46,0.2);border:1px solid rgba(27,77,46,0.5);color:#4A8F5F;border-radius:12px;padding:1.5rem;text-align:center;font-family:Poppins,sans-serif;font-size:0.9rem;';
      div.textContent = '🎉 Message sent! We\'ll be in touch within 24 hours.';
      f.innerHTML = ''; f.appendChild(div);
    } else throw new Error();
  } catch {
    if (btn) { btn.textContent = 'Send Message'; btn.disabled = false; }
    alert('Please email us at olepoloscampsite@gmail.com');
  }
});
