/* Stickmo: header fits narrow phones – "Create" moves next to the tagline, so the language list and the PRO button are always fully visible. */
(() => {
const st = document.createElement('style');
st.textContent = '#createBtn,#proBtn{white-space:nowrap;flex:0 0 auto}#lang{min-width:0}.logo small{white-space:nowrap}' +
  '@media (max-width:560px){.tagrow{display:flex;align-items:center;gap:10px;margin-top:8px}.tagrow .tag{flex:1;margin:0;min-width:0}.top{gap:8px}#lang{flex:0 1 auto}}' +
  '@media (max-width:379px){.logo{gap:7px;font-size:19px}.logo small{font-size:10px}#lang{padding:7px 4px}#proBtn{padding:8px 10px}}';
document.head.appendChild(st);
const tag = document.getElementById('tag'), btn = document.getElementById('createBtn'), sel = document.getElementById('lang');
if(!tag || !btn || !sel) return;
const row = document.createElement('div'); row.className = 'tagrow';
tag.parentNode.insertBefore(row, tag); row.appendChild(tag);
const mq = matchMedia('(max-width:560px)');
const place = () => { if(mq.matches) row.appendChild(btn); else sel.parentNode.insertBefore(btn, sel); };
place(); mq.addEventListener ? mq.addEventListener('change', place) : mq.addListener(place);
})();
