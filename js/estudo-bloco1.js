const button=document.querySelector('.menu');const nav=document.querySelector('#navegacao');
function closeMenu(){button.setAttribute('aria-expanded','false');nav.classList.remove('is-open');button.setAttribute('aria-label','Abrir menu');}
button.addEventListener('click',()=>{const open=button.getAttribute('aria-expanded')!=='true';button.setAttribute('aria-expanded',String(open));button.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');nav.classList.toggle('is-open',open);});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeMenu();});
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',closeMenu));
