const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle?.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
});
nav?.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle?.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();
document.querySelectorAll('.tab').forEach(t=>t.addEventListener('click',()=>{document.querySelectorAll('.tab').forEach(x=>x.setAttribute('aria-selected',String(x===t)));document.querySelectorAll('.panel').forEach(p=>p.hidden=p.id!==t.dataset.panel);}));

document.getElementById('cf')?.addEventListener('submit',e=>{e.preventDefault();const f=e.target,to='patelpreeti0612@gmail.com',su=encodeURIComponent('Portfolio message from '+f.n.value),bd=encodeURIComponent(f.m.value+'\n\n'+f.n.value+' ('+f.e.value+')'),st=document.getElementById('fs');
st.innerHTML='Tap to send: <a href="mailto:'+to+'?subject='+su+'&body='+bd+'">Open my email app</a> or <a href="https://mail.google.com/mail/?view=cm&to='+to+'&su='+su+'&body='+bd+'" target="_blank" rel="noreferrer">Compose in Gmail</a>';st.hidden=false;});
