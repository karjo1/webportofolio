/* Smooth active section + mobile menu */

const sections = Array.from(document.querySelectorAll('section[data-section]'));
const navLinks = Array.from(document.querySelectorAll('.nav-links a[data-nav]'));
const mobileMenu = document.querySelector('.mobile-menu');
const toggleBtn = document.querySelector('[data-toggle="menu"]');

function setActiveById(id){
  navLinks.forEach(a => {
    const active = a.getAttribute('href') === `#${id}`;
    if(active) a.classList.add('active');
    else a.classList.remove('active');
  });
}

function getMostVisibleSection(){
  const viewportH = window.innerHeight || document.documentElement.clientHeight;
  let best = { id: null, ratio: 0 };

  for(const sec of sections){
    const rect = sec.getBoundingClientRect();
    const visible = Math.max(0, Math.min(rect.bottom, viewportH) - Math.max(rect.top, 0));
    const ratio = visible / Math.max(1, rect.height);
    if(ratio > best.ratio){
      best = { id: sec.dataset.section, ratio };
    }
  }
  return best.id;
}

function syncActive(){
  const id = getMostVisibleSection();
  if(id) setActiveById(id);
}

// Mobile menu toggle
if(toggleBtn && mobileMenu){
  toggleBtn.addEventListener('click', () => {
    const isOpen = mobileMenu.classList.toggle('open');
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
  });

  mobileMenu.addEventListener('click', (e) => {
    const link = e.target.closest('a[data-nav]');
    if(!link) return;
    mobileMenu.classList.remove('open');
    toggleBtn.setAttribute('aria-expanded', 'false');
  });
}

// Init
window.addEventListener('scroll', () => {
  // lightweight: only update when scrolling
  syncActive();
}, { passive: true });

document.addEventListener('DOMContentLoaded', () => {
  syncActive();
});

