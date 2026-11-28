const langToggle=document.getElementById('langToggle');
const menuToggle=document.getElementById('menuToggle');
const nav=document.getElementById('nav');
let lang='bn';
function setLanguage(next){
  lang=next;
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-bn][data-en]').forEach(el=>{
    el.innerHTML=el.dataset[lang];
  });
  langToggle.textContent=lang==='bn'?'EN':'বাংলা';
}
langToggle.addEventListener('click',()=>setLanguage(lang==='bn'?'en':'bn'));
menuToggle.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
