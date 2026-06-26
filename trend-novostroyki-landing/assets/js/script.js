const progressLine = document.querySelector('.scroll-progress span');
const navLinks = [...document.querySelectorAll('.nav a')];
const sections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);

function updateScrollUi(){
  const scrollTop = window.scrollY || document.documentElement.scrollTop;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? Math.min(scrollTop / docHeight, 1) : 0;
  if(progressLine) progressLine.style.width = `${progress * 100}%`;

  let currentId = '';
  sections.forEach(section => {
    if(section.getBoundingClientRect().top <= 140) currentId = section.id;
  });
  navLinks.forEach(link => link.classList.toggle('active', link.getAttribute('href') === `#${currentId}`));
}

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, {threshold: 0.12});

document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

const countObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(!entry.isIntersecting) return;
    const el = entry.target;
    const target = Number(el.dataset.count || 0);
    if(!target) return;
    const duration = 900;
    const start = performance.now();
    const initialText = el.textContent;
    function tick(now){
      const p = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('ru-RU');
      if(p < 1) requestAnimationFrame(tick);
      else if(target === 8) el.textContent = '8';
    }
    requestAnimationFrame(tick);
    countObserver.unobserve(el);
  });
}, {threshold: 0.45});

document.querySelectorAll('[data-count]').forEach(el => countObserver.observe(el));

updateScrollUi();
window.addEventListener('scroll', updateScrollUi, {passive:true});
window.addEventListener('resize', updateScrollUi);
