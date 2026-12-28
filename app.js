const byId=id=>document.getElementById(id);
const filter=byId('filter');
filter.oninput=()=>{
 const query=filter.value.trim().toLowerCase();
 document.querySelectorAll('.year li').forEach(row=>row.hidden=!row.textContent.toLowerCase().includes(query));
 document.querySelectorAll('.year').forEach(group=>group.hidden=!group.querySelector('li:not([hidden])'));
 byId('empty').hidden=!!document.querySelector('.year li:not([hidden])');
};
document.querySelectorAll('[data-summary]').forEach(button=>button.onclick=()=>{
 const text=byId(button.dataset.summary);
 text.hidden=!text.hidden;
 button.setAttribute('aria-expanded',!text.hidden);
});
function menu(open){
 byId('navigation').classList.toggle('show',open);
 byId('toggle').setAttribute('aria-expanded',open);
}
byId('toggle').onclick=()=>menu(!byId('navigation').classList.contains('show'));
document.addEventListener('keydown',event=>{if(event.key==='Escape')menu(false)});
const homeTitle=document.title;
function route(){
 menu(false);
 const hash=location.hash||'#home';
 const all=hash==='#publications';
 byId('overview').hidden=all;
 byId('publications').hidden=!all;
 document.title=all?'Publications | Hantao Yu':homeTitle;
 document.querySelectorAll('.nav-link').forEach(link=>{
  if(link.hash===hash)link.setAttribute('aria-current','page');
  else link.removeAttribute('aria-current');
 });
 if(all){filter.value='';filter.oninput()}
 if(['#industry','#research','#news'].includes(hash))byId(hash.slice(1)).scrollIntoView();
 else window.scrollTo(0,0);
}
window.addEventListener('hashchange',route);
document.querySelectorAll('a[href^="#"]').forEach(link=>link.addEventListener('click',e=>{
 if(link.hash===location.hash){e.preventDefault();route()}
}));
route();

byId('email').addEventListener('click',()=>{
 const user=['hantao','yu'].join('.');
 const domain=['columbia','edu'].join('.');
 window.location.href='mailto:'+user+'@'+domain;
});
