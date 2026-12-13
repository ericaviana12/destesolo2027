const toggle=document.querySelector('.menu-toggle');const nav=document.querySelector('.nav');
if(toggle&&nav){toggle.addEventListener('click',()=>{const open=nav.classList.toggle('open');toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',open?'Fechar menu':'Abrir menu');toggle.textContent=open?'×':'☰';});}
/* Marca o item ativo do menu. Funciona com /tabela e com /tabela.html. */
const slug=p=>(p.split('/').pop()||'index').replace(/\.html$/,'')||'index';
const current=slug(location.pathname);
document.querySelectorAll('.nav a').forEach(a=>{if(slug(a.getAttribute('href'))===current){a.classList.add('active');a.setAttribute('aria-current','page');}});
const year=document.querySelector('[data-year]');if(year)year.textContent=new Date().getFullYear();
