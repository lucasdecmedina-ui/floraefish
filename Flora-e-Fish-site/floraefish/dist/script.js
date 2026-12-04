document.documentElement.classList.add('js-ready');
const menuButton=document.querySelector('.menu-toggle'),menu=document.querySelector('#menu');
function closeMenu(){menuButton.setAttribute('aria-expanded','false');menuButton.setAttribute('aria-label','Abrir menu');menu.classList.remove('is-open');document.body.classList.remove('menu-open')}
menuButton.addEventListener('click',()=>{const open=menuButton.getAttribute('aria-expanded')!=='true';menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');menu.classList.toggle('is-open',open);document.body.classList.toggle('menu-open',open)});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){closeMenu();menuButton.focus()}});
window.matchMedia('(min-width:801px)').addEventListener('change',e=>{if(e.matches)closeMenu()});
const observer='IntersectionObserver' in window?new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.08}):null;
document.querySelectorAll('.reveal').forEach(el=>observer?observer.observe(el):el.classList.add('visible'));
document.querySelectorAll('[data-whatsapp]').forEach(a=>a.href='https://wa.me/5513997416851?text='+encodeURIComponent(a.dataset.whatsapp));
const video=document.querySelector('#aquarium'),motionButton=document.querySelector('#motion-toggle'),allVideos=[...document.querySelectorAll('video')],reduced=window.matchMedia('(prefers-reduced-motion:reduce)');
let manuallyPaused=reduced.matches;
function syncMotion(){allVideos.forEach(v=>{if(manuallyPaused||document.hidden)v.pause();else v.play().catch(()=>{})});motionButton.querySelector('use').setAttribute('href',manuallyPaused?'#play':'#pause');motionButton.querySelector('span').textContent=manuallyPaused?'Reproduzir vídeo':'Pausar vídeo';motionButton.setAttribute('aria-label',manuallyPaused?'Reproduzir vídeos de fundo':'Pausar vídeos de fundo')}
motionButton.addEventListener('click',()=>{manuallyPaused=!manuallyPaused;syncMotion()});
reduced.addEventListener('change',e=>{manuallyPaused=e.matches;syncMotion()});document.addEventListener('visibilitychange',syncMotion);syncMotion();
if('IntersectionObserver' in window){const videoObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting&&!manuallyPaused&&!document.hidden)e.target.play().catch(()=>{});else e.target.pause()}),{threshold:.01});allVideos.forEach(v=>videoObserver.observe(v))}
const storefront=document.querySelector('.store-photo img');storefront.addEventListener('error',()=>{storefront.hidden=true;document.querySelector('.store-photo-fallback').hidden=false});
document.querySelector('#year').textContent=new Date().getFullYear();
