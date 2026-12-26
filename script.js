const menuButton=document.querySelector('.menu-toggle'),nav=document.querySelector('.nav-links');
menuButton.addEventListener('click',()=>{const opened=nav.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(opened));});
document.querySelectorAll('.nav-links a').forEach(a=>a.addEventListener('click',()=>{
  nav.classList.remove('open');menuButton.setAttribute('aria-expanded','false');
  document.querySelectorAll('.nav-links .nav-link').forEach(link=>{link.classList.remove('active');link.removeAttribute('aria-current')});
  a.classList.add('active');a.setAttribute('aria-current','page');
}));
const navSections=[...document.querySelectorAll('main section[id]')];
const navObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting){
      const active=document.querySelector('.nav-links a[href="#'+entry.target.id+'"]');
      if(active){
        document.querySelectorAll('.nav-links .nav-link').forEach(link=>{link.classList.remove('active');link.removeAttribute('aria-current')});
        active.classList.add('active');active.setAttribute('aria-current','page');
      }
    }
  });
},{rootMargin:'-35% 0px -55% 0px'});
navSections.forEach(section=>navObserver.observe(section));
document.getElementById('year').textContent=new Date().getFullYear();
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const box=document.createElement('div');box.className='lightbox';box.innerHTML='<button aria-label="Close image">×</button><img alt="Expanded SRM Properties gallery image">';document.body.appendChild(box);
const image=box.querySelector('img');const close=()=>{box.classList.remove('open');document.body.style.overflow=''};
document.querySelectorAll('.gallery-item').forEach(item=>item.addEventListener('click',()=>{image.src=item.dataset.full;image.alt=item.querySelector('img').alt;box.classList.add('open');document.body.style.overflow='hidden'}));
box.querySelector('button').addEventListener('click',close);box.addEventListener('click',e=>{if(e.target===box)close()});document.addEventListener('keydown',e=>{if(e.key==='Escape')close()});

// Premium hero cross-fade between the villa and plotted-layout visuals.
const heroSlides = [...document.querySelectorAll('.hero-slide')];
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (heroSlides.length > 1 && !reduceMotion) {
  let currentHeroSlide = 0;
  window.setInterval(() => {
    heroSlides[currentHeroSlide].classList.remove('is-active');
    currentHeroSlide = (currentHeroSlide + 1) % heroSlides.length;
    heroSlides[currentHeroSlide].classList.add('is-active');
  }, 6500);
}
