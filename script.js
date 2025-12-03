// script.js - LHLS interactive behaviors

// NAV toggle (mobile)
document.addEventListener('click', (e) => {
  if (e.target.matches('.nav-toggle')) {
    const nav = document.querySelector('.nav-links');
    if (!nav) return;
    nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
  }
});

// add scrolled class to navbar on scroll
window.addEventListener('scroll', () => {
  const navbar = document.querySelector('.navbar');
  if (!navbar) return;
  if (window.scrollY > 40) navbar.classList.add('scrolled'); else navbar.classList.remove('scrolled');
});

// reveal sections on scroll
function revealSections() {
  document.querySelectorAll('.section').forEach(sec => {
    const top = sec.getBoundingClientRect().top;
    if (top < window.innerHeight - 120) sec.classList.add('visible');
  });
}
window.addEventListener('scroll', revealSections);
window.addEventListener('load', revealSections);

// simple carousel auto-scroll for testimonials
(function(){
  const carousel = document.querySelector('.carousel');
  if (!carousel) return;
  let pos = 0;
  setInterval(()=> {
    pos += 280;
    if (pos > carousel.scrollWidth) pos = 0;
    try { carousel.scrollTo({left: pos, behavior: 'smooth'}); } catch(e){}
  }, 3000);
})();

// gallery lightbox
document.addEventListener('click', (e) => {
  const img = e.target.closest('.gallery-grid img');
  if (!img) return;
  const src = img.getAttribute('src');
  const overlay = document.createElement('div');
  overlay.className = 'lightbox-overlay';
  overlay.innerHTML = `<div class="lightbox-inner"><img src="${src}" alt="Preview"><button class="lightbox-close" style="position:absolute;top:18px;right:18px;background:transparent;border:0;color:#fff;font-size:28px;cursor:pointer">✕</button></div>`;
  document.body.appendChild(overlay);
  overlay.querySelector('.lightbox-close').addEventListener('click', ()=> document.body.removeChild(overlay));
  overlay.addEventListener('click', (ev)=> { if (ev.target === overlay) document.body.removeChild(overlay); });
});

// contact form (no backend) - display message
document.addEventListener('submit', (e) => {
  if (!e.target.matches('#contactForm')) return;
  e.preventDefault();
  const msg = document.getElementById('formMessage');
  if (msg) {
    msg.textContent = 'Message sent! We will contact you shortly.';
    msg.style.color = 'var(--pink-primary)';
  }
  e.target.reset();
  setTimeout(()=> { if (msg) msg.textContent = ''; }, 4500);
});