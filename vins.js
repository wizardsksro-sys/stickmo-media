/* Stickmo: seasonal video greeting for everyone (no Pro needed). Shows a card above the library while an item in SEASONS is active. */
(() => {
const BASE = document.currentScript.src.replace(/[^/]*$/, '') + 'vins/';
/* from / to = local time, "to" is the first moment when it is no longer shown */
const SEASONS = [{ id:'novyrok', pro:true, from:new Date(2026, 11, 27), to:new Date(2027, 0, 7), bg:'linear-gradient(120deg,#24135c,#7a2a9e)', ink:'#fff', pill:'#ffd866', back:'#24135c',
  /* where the videos are: one small commit per language (CDN limit 50 MB), '*' = all others */
  src:{ sk:'1e7a8bec871f0a905e3d5c1d50209c340eb61630', cs:'855571a9d49f9e089d1212fecdf9034132623f81', en:'cbef25ae851dae5a022eec2bb58189679de5fca3', de:'9bd8e1e0b23d31fc66f69b49d44a085e648abe06', es:'ceaa16ed0c26799765db089a66c1144347c78e39', pl:'717a82a555cb77c385acb12e9725a2414dbafac5' },
  /* single videos with a commit of their own */
  only:{ peniaze:'70b71e16bcc639137e472625beb5f37d791e6c3f' },
  /* [file, name, first moment when it is no longer offered] */
  items:{ cs:[['','Pohoda'],['six','Six Seven'],['chut','Dobrou chuť'],['partia','Parta'],['laska','Láska'],['kalendar','Kalendář'],['starosti','Bez starostí'],['anjel','Anděl'],['polnoc','Půlnoc']],
    en:[['peniaze','So much money',new Date(2027, 0, 1)],['','Good vibes'],['six','Six Seven'],['chut','Eat the cake'],['partia','Best friends'],['laska','Love'],['kalendar','Calendar'],['starosti','No worries'],['anjel','Angel'],['polnoc','Midnight']],
    de:[['','Gute Laune'],['six','Six Seven'],['chut','Guten Hunger'],['partia','Clique'],['laska','Liebe'],['kalendar','Kalender'],['starosti','Ohne Sorgen'],['anjel','Engel'],['polnoc','Mitternacht']],
    es:[['','Buena vida'],['six','Six Seven'],['chut','Buen provecho'],['partia','Amigos'],['laska','Amor'],['kalendar','Calendario'],['starosti','Sin penas'],['anjel','Ángel'],['polnoc','Medianoche']],
    pl:[['','Luz'],['six','Six Seven'],['chut','Smacznego'],['partia','Paczka'],['laska','Miłość'],['kalendar','Kalendarz'],['starosti','Bez trosk'],['anjel','Anioł'],['polnoc','Północ']],
    sk:[['peniaze','Nechcem machrovať',new Date(2027, 0, 1)],['','Pohoda'],['six','Six Seven'],['chut','Dobrá chuť'],['partia','Partia'],['laska','Láska'],['kalendar','Kalendár'],['starosti','Bez starostí'],['anjel','Anjel'],['polnoc','Polnoc']] },
  t:{ sk:['Pošli novoročný vinš','Vyber si z 9 veselých videí s hudbou 🎉'], cs:['Pošli novoroční přání','Vyber si z 9 veselých videí s hudbou 🎉'], en:['Send a New Year wish','Pick one of 9 funny videos with music 🎉'],
      de:['Schick einen Neujahrsgruß','Wähle aus 9 lustigen Videos mit Musik 🎉'], es:['Envía una felicitación de Año Nuevo','Elige entre 9 vídeos divertidos con música 🎉'], pl:['Wyślij życzenia noworoczne','Wybierz jeden z 9 wesołych filmów z muzyką 🎉'] } },
{ id:'vianoce', from:new Date(2026, 11, 1), to:new Date(2026, 11, 27), bg:'linear-gradient(120deg,#8d1525,#d2323f)', ink:'#fff', pill:'#ffd866',
  t:{ sk:['Pošli vianočný vinš','Video s hudbou pre niekoho, koho máš rád ❤️'], cs:['Pošli vánoční přání','Video s hudbou pro někoho, koho máš rád ❤️'], en:['Send a Christmas wish','A video with music for someone you love ❤️'],
      de:['Schick einen Weihnachtsgruß','Ein Video mit Musik für jemanden, den du magst ❤️'], es:['Envía una felicitación navideña','Un vídeo con música para alguien a quien quieres ❤️'], pl:['Wyślij życzenia świąteczne','Film z muzyką dla kogoś, kogo lubisz ❤️'] } }];
const OPEN = { sk:'Pozrieť a poslať', cs:'Podívat se a poslat', en:'Watch and send', de:'Ansehen und senden', es:'Ver y enviar', pl:'Zobacz i wyślij' };
const LOAD = { sk:'Načítavam…', cs:'Načítám…', en:'Loading…', de:'Wird geladen…', es:'Cargando…', pl:'Ładowanie…' };
const NET = { sk:'Vinš sa nenačítal. Skontroluj internet a skús to znova.', cs:'Přání se nenačetlo. Zkontroluj internet a zkus to znovu.', en:'The greeting did not load. Check your connection and try again.', de:'Der Gruß wurde nicht geladen. Prüfe das Internet und versuche es erneut.', es:'La felicitación no se ha cargado. Revisa la conexión e inténtalo de nuevo.', pl:'Życzenia się nie wczytały. Sprawdź internet i spróbuj ponownie.' };
const SAVED = { sk:'Vinš je uložený v telefóne. Pošli ho z galérie alebo zo stiahnutých súborov.', cs:'Přání je uložené v telefonu. Pošli ho z galerie nebo ze stažených souborů.', en:'Saved to your phone. Send it from your gallery or downloads.', de:'Auf dem Handy gespeichert. Sende es aus der Galerie oder den Downloads.', es:'Guardado en tu móvil. Envíalo desde la galería o las descargas.', pl:'Zapisano w telefonie. Wyślij z galerii lub pobranych plików.' };
const now = new Date(), S = SEASONS.find(s => now >= s.from && now < s.to);
const grid = document.getElementById('grid'), langEl = document.getElementById('lang');
if(!S || !grid || !langEl) return;
const lg = () => S.t[langEl.value] ? langEl.value : 'en';

const css = document.createElement('style');
css.textContent = '.vcard{display:flex;align-items:center;gap:14px;width:100%;text-align:left;border:0;border-radius:18px;padding:10px 14px 10px 10px;margin:0 0 14px;color:' + S.ink + ';background:' + S.bg + ';cursor:pointer;font:inherit}.vcard[hidden]{display:none}' +
 '.vcard img{width:76px;height:112px;object-fit:cover;border-radius:12px;flex:0 0 auto;background:rgba(255,255,255,.15)}.vcard b{display:block;font-size:18px;font-weight:900;line-height:1.15}.vcard span{display:block;font-size:13px;line-height:1.35;margin:5px 0 9px}.vcard i{display:inline-block;font-style:normal;font-weight:800;font-size:13px;background:' + S.pill + ';color:#4a0b15;border-radius:999px;padding:6px 13px}' +
 '.vplay{display:block;width:auto;max-width:100%;height:min(58vh,560px);aspect-ratio:9/16;margin:0 auto;border-radius:16px;background:' + (S.back || '#7d1220') + '}.vnav{display:flex;align-items:center;justify-content:center;gap:14px;margin:0}.vnav[hidden]{display:none}.vnav b{min-width:150px;text-align:center;font-size:15px;line-height:1.25}.vnav b small{display:block;font-weight:600;font-size:12px;opacity:.65}.vnav button{width:46px;height:42px;border:0;border-radius:14px;background:var(--chip,#efe9e0);color:#1b1e25;font-size:24px;font-weight:900;line-height:1;cursor:pointer}.vpick .vplay{height:min(52vh,560px)}.vnote{margin:0;text-align:center;font-size:13px;line-height:1.4;min-height:18px}';
document.head.appendChild(css);

const card = document.createElement('button'); card.type = 'button'; card.className = 'vcard'; card.id = 'vcard';
card.innerHTML = '<img alt=""><div><b></b><span></span><i></i></div>';
grid.parentNode.insertBefore(card, grid);
const veil = document.createElement('div'); veil.className = 'veil'; veil.id = 'vVeil'; veil.hidden = true;
veil.innerHTML = '<div class="sheet" role="dialog" aria-modal="true" aria-labelledby="vTitle" style="max-width:440px;grid-template-columns:1fr"><div class="bar"><h2 id="vTitle"></h2><button class="x" id="vClose" type="button" aria-label="×">×</button></div><video class="vplay" id="vVid" playsinline loop controls></video><div class="vnav" id="vNav"><button id="vPrev" type="button" aria-label="‹">‹</button><b id="vName" aria-live="polite"></b><button id="vNext" type="button" aria-label="›">›</button></div><p class="vnote" id="vNote" role="status"></p><div id="vActs"></div></div>';
document.body.appendChild(veil);
const $v = id => document.getElementById(id), vid = $v('vVid'), note = $v('vNote');
const send = $('#send').cloneNode(false), save = $('#save').cloneNode(false); send.id = 'vSend'; save.id = 'vSave';
const acts = $('#acts').cloneNode(false); acts.id = 'vActs'; acts.hidden = false; $v('vActs').replaceWith(acts); acts.append(send, save);

const files = {}, urls = {};
/* Pro gets the file without the stickmo.app mark */
let at = 0;
const dir = k => { const l = k.slice(0, 2), o = Object.keys(S.only || {}).find(i => k.includes('-' + i)), h = o ? S.only[o] : S.src && (S.src[l] || S.src['*']); return h && /@[0-9a-f]{40}\//.test(BASE) ? BASE.replace(/@[0-9a-f]{40}\//, '@' + h + '/') : BASE; };
const list = l => ((S.items && S.items[l]) || [['','']]).filter(i => !i[2] || new Date() < i[2]), item = l => list(l)[at % list(l).length][0];
const base = l => l + (item(l) ? '-' + item(l) : ''), key = l => base(l) + (S.pro && pro ? '-pro' : '');
const first = l => l + (list(l)[0][0] ? '-' + list(l)[0][0] : '');
function load(l){ return files[l] || (files[l] = fetch(dir(l) + S.id + '-' + l + '.mp4').then(r => { if(!r.ok) throw new Error(r.status); return r.blob(); }).then(b => new File([b], 'stickmo-' + S.id + '-' + l.slice(0, 2) + '.mp4', { type:'video/mp4' })).catch(e => { delete files[l]; throw e; })); }
let file = null, turn = 0;
function paint(){ const l = lg(); card.querySelector('img').src = dir(first(l)) + S.id + '-' + first(l) + '.jpg'; card.querySelector('b').textContent = S.t[l][0]; card.querySelector('span').textContent = S.t[l][1].replace(/\b9\b/, list(l).length); card.querySelector('i').textContent = OPEN[l]; $v('vTitle').textContent = S.t[l][0]; send.textContent = T('send'); save.textContent = T('save'); }
async function open(){
  const l = lg(), my = ++turn; paint(); file = null; send.disabled = save.disabled = true; note.textContent = LOAD[l];
  vid.removeAttribute('src'); vid.poster = dir(base(l)) + S.id + '-' + base(l) + '.jpg'; nav(l); veil.hidden = false;
  if(sheetState() !== 'vins') history.pushState({ sheet:'vins' }, '');
  try { const k = key(l), f = await load(k); if(my !== turn) return; file = f; vid.src = urls[k] || (urls[k] = URL.createObjectURL(f)); note.textContent = ''; send.disabled = save.disabled = false; vid.play().catch(() => {}); }
  catch(e){ if(my === turn) note.textContent = NET[l]; }
}
function nav(l){ const a = list(l), one = a.length < 2, i = at % a.length; $v('vNav').hidden = one; veil.classList.toggle('vpick', !one); $v('vName').innerHTML = one ? '' : a[i][1] + '<small>' + (i + 1) + ' / ' + a.length + '</small>'; }
function step(d){ const n = list(lg()).length; if(n < 2) return; at = (at % n + d + n) % n; open(); }
$v('vPrev').onclick = () => step(-1); $v('vNext').onclick = () => step(1);
let sx = null, sy = 0;
vid.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive:true });
vid.addEventListener('touchend', e => { if(sx === null) return; const t = e.changedTouches[0], dx = t.clientX - sx, dy = t.clientY - sy; sx = null; if(Math.abs(dx) > 60 && Math.abs(dx) > 2*Math.abs(dy)) step(dx < 0 ? 1 : -1); }, { passive:true });
function hide(){ turn++; vid.pause(); veil.hidden = true; }
function close(){ if(sheetState() === 'vins') history.back(); else hide(); }
card.onclick = () => { at = 0; open(); }; $v('vClose').onclick = close; veil.onclick = e => { if(e.target === veil) close(); };
addEventListener('popstate', () => { if(sheetState() !== 'vins' && !veil.hidden) hide(); });
document.addEventListener('keydown', e => { if(e.key === 'Escape' && !veil.hidden) close(); });
send.onclick = async () => {
  if(!file) return; vid.pause();
  if(navigator.canShare && navigator.canShare({ files:[file] })){
    try { await navigator.share({ files:[file] }); note.textContent = T('shared'); return; }
    catch(e){ if(e.name === 'AbortError') return; }
  }
  download(file, file.name); note.textContent = SAVED[lg()];
};
save.onclick = () => { if(file){ download(file, file.name); note.textContent = SAVED[lg()]; } };

/* only in "All" and "Holidays", and not while searching */
const q = document.getElementById('q');
function show(){ const h = !['all', 'xmas'].includes(cat) || !!(q && q.value.trim()); if(card.hidden !== h) card.hidden = h; }
langEl.addEventListener('change', () => setTimeout(() => { paint(); show(); }, 0));
if(q) q.addEventListener('input', () => setTimeout(show, 0));
document.addEventListener('click', () => setTimeout(show, 0));
paint(); show();
})();
