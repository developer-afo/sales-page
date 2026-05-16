import './input.css';

const nav = document.getElementById('nav');
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

function setNavScrolled() {
  if (!nav) return;
  nav.classList.toggle('border-white/10', window.scrollY > 8);
  nav.classList.toggle('bg-surface/90', window.scrollY > 8);
  nav.classList.toggle('backdrop-blur-xl', window.scrollY > 8);
}

menuBtn?.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('hidden');
  menuBtn.setAttribute('aria-expanded', String(!open));
});

mobileMenu?.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.add('hidden');
    menuBtn?.setAttribute('aria-expanded', 'false');
  });
});

window.addEventListener('scroll', setNavScrolled, { passive: true });
setNavScrolled();

document.querySelectorAll('[data-billing]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const mode = btn.dataset.billing;
    document.querySelectorAll('[data-billing]').forEach((b) => {
      b.classList.toggle('bg-white/10', b.dataset.billing === mode);
      b.classList.toggle('text-white', b.dataset.billing === mode);
      b.classList.toggle('text-gray-400', b.dataset.billing !== mode);
    });
    document.querySelectorAll('[data-plan]').forEach((card) => {
      card.classList.toggle('hidden', card.dataset.plan !== mode);
    });
  });
});

document.querySelectorAll('[data-faq]').forEach((trigger) => {
  trigger.addEventListener('click', () => {
    const item = trigger.closest('[data-faq-item]');
    const panel = item?.querySelector('[data-faq-panel]');
    const expanded = trigger.getAttribute('aria-expanded') === 'true';

    document.querySelectorAll('[data-faq-item]').forEach((other) => {
      if (other === item) return;
      other.querySelector('[data-faq]')?.setAttribute('aria-expanded', 'false');
      other.querySelector('[data-faq-panel]')?.classList.add('hidden');
      other.querySelector('[data-faq-icon]')?.classList.remove('rotate-180');
    });

    trigger.setAttribute('aria-expanded', String(!expanded));
    panel?.classList.toggle('hidden', expanded);
    item?.querySelector('[data-faq-icon]')?.classList.toggle('rotate-180', !expanded);
  });
});

document.querySelectorAll('[data-tool-tab]').forEach((tab) => {
  tab.addEventListener('click', () => {
    const category = tab.dataset.toolTab;
    document.querySelectorAll('[data-tool-tab]').forEach((t) => {
      t.classList.toggle('border-accent', t.dataset.toolTab === category);
      t.classList.toggle('bg-accent/10', t.dataset.toolTab === category);
      t.classList.toggle('text-white', t.dataset.toolTab === category);
      t.classList.toggle('border-transparent', t.dataset.toolTab !== category);
      t.classList.toggle('text-gray-400', t.dataset.toolTab !== category);
    });
    document.querySelectorAll('[data-tool-panel]').forEach((panel) => {
      panel.classList.toggle('hidden', panel.dataset.toolPanel !== category);
    });
  });
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-fade-up');
        entry.target.style.opacity = '1';
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
);

document.querySelectorAll('[data-reveal]').forEach((el) => {
  el.style.opacity = '0';
  observer.observe(el);
});
