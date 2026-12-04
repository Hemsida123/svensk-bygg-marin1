(()=>{'use strict';
const $=(s,p=document)=>p.querySelector(s),$$=(s,p=document)=>[...p.querySelectorAll(s)];
const toggle=$('.menu-toggle'),menu=$('#mobile-menu');
function setMenu(open){if(!menu)return;menu.hidden=!open;toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Stäng meny':'Öppna meny');document.body.classList.toggle('menu-open',open);if(open)$('a',menu)?.focus();else toggle.focus();}
toggle?.addEventListener('click',()=>setMenu(menu.hidden));
menu?.addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
document.addEventListener('keydown',e=>{if(menu&&!menu.hidden){if(e.key==='Escape')setMenu(false);if(e.key==='Tab'){const fs=[toggle,...$$('a,button',menu)],first=fs[0],last=fs.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}}});
matchMedia('(min-width:1101px)').addEventListener('change',e=>{if(e.matches&&menu&&!menu.hidden)setMenu(false)});
$$('[data-slide]').forEach(button=>button.addEventListener('click',()=>{const target=button.dataset.slide;$$('[data-slide]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));$$('.hero-slide').forEach(slide=>{slide.hidden=slide.id!==target;slide.classList.toggle('is-active',slide.id===target)});}));
let ticking=false;function scrolled(){document.body.classList.toggle('scrolled',scrollY>15);ticking=false}addEventListener('scroll',()=>{if(!ticking){requestAnimationFrame(scrolled);ticking=true}},{passive:true});scrolled();
const dialog=$('.lightbox'),links=$$('.gallery-open');let current=0,opener;
function showImage(){const l=links[current],img=$('img',dialog);img.src=l.href;img.alt=l.dataset.caption;$('.lightbox-caption',dialog).textContent=l.dataset.caption;$('.lightbox-counter',dialog).textContent=(current+1)+' / '+links.length;}
links.forEach((a,i)=>a.addEventListener('click',e=>{if(!dialog?.showModal)return;e.preventDefault();current=i;opener=a;showImage();dialog.showModal();document.body.style.overflow='hidden'}));
$('.lightbox-close')?.addEventListener('click',()=>dialog.close());$$('[data-dir]',dialog||document).forEach(b=>b.addEventListener('click',()=>{current=(current+Number(b.dataset.dir)+links.length)%links.length;showImage()}));dialog?.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){current=(current+(e.key==='ArrowRight'?1:links.length-1))%links.length;showImage()}});dialog?.addEventListener('close',()=>{document.body.style.overflow='';opener?.focus()});
const hero=$('.hero'),dock=$('.mobile-dock');if(hero&&dock&&'IntersectionObserver' in window){new IntersectionObserver(([entry])=>dock.classList.toggle('visible',!entry.isIntersecting),{threshold:0}).observe(hero)}
})();
/* A native POST works on GitHub Pages; no browser-side credentials. */
(()=>{'use strict';
const form=document.querySelector('.enquiry-form');if(!form)return;
const status=form.querySelector('.form-status'),submit=form.querySelector('[type=submit]'),attachment=form.querySelector('[type=file]');
const script=[...document.scripts].find(s=>s.src.includes('script.js'));if(script&&location.protocol!=='file:')form.elements._next.value=new URL('tack.html',script.src).href;
const clear=()=>{submit.disabled=false;submit.textContent='Skicka förfrågan';form.removeAttribute('aria-busy')};
addEventListener('pageshow',clear);
form.addEventListener('input',e=>{e.target.setCustomValidity?.('');e.target.removeAttribute('aria-invalid');status.textContent=''});
function fileError(){const f=attachment.files[0];return f&&(f.size===0?'Filen är tom. Välj en annan fil.':f.size>8*1024*1024?'Filen är för stor. Välj en fil som är högst 8 MB.':!(/\.(jpe?g|png|webp|pdf)$/i.test(f.name)&&['image/jpeg','image/png','image/webp','application/pdf',''].includes(f.type))?'Välj en JPG, PNG, WebP eller PDF.':'')||''}
attachment.addEventListener('change',()=>{const error=fileError();attachment.setCustomValidity(error);status.textContent=error;if(error)attachment.setAttribute('aria-invalid','true');else attachment.removeAttribute('aria-invalid')});
form.addEventListener('invalid',e=>{e.target.setAttribute('aria-invalid','true');status.textContent='Kontrollera de markerade fälten innan du skickar.'},true);
form.addEventListener('submit',e=>{
for(const el of form.querySelectorAll('input:not([type=file]):not([type=hidden]),textarea'))el.value=el.value.trim();
const message=form.querySelector('textarea');message.setCustomValidity(message.value.length<10?'Beskriv ditt uppdrag med minst 10 tecken.':'');attachment.setCustomValidity(fileError());
if(!form.reportValidity()){e.preventDefault();return}
if(!navigator.onLine){e.preventDefault();status.textContent='Du verkar vara offline. Kontrollera anslutningen och försök igen. Dina uppgifter finns kvar.';return}
if(['localhost','127.0.0.1'].includes(location.hostname)||location.protocol==='file:'){e.preventDefault();status.textContent='Förhandsvisning: inget skickades. Formuläret skickar först när sidan är uppladdad och mottagaradressen har aktiverats.';return}
submit.disabled=true;submit.textContent='Skickar …';form.setAttribute('aria-busy','true');status.textContent='Du går vidare till säker skickning. En robotkontroll kan visas.';
setTimeout(()=>{clear();status.textContent='Om du inte har kommit vidare, kontrollera anslutningen och försök igen eller ring Stellan.'},45000);
});})();
