/* Stickmo pack 12: New Year 2027 postcards (8 line-art GIFs). Same vector engine as pack 11; negative width = line in paper colour. */
(() => {
const BASE = ((document.currentScript && document.currentScript.src) || '').replace(/[^/]*$/, '');
const FILES = [BASE + 'pack12.bin'];
const N = 24, DUR = 1.68, DEF = '#192d8c';
const ITEMS = [["pohladnica_ny_siet", "party", "Šťastný nový rok 2027!", "Šťastný nový rok 2027!", "Happy New Year 2027!", "Frohes neues Jahr 2027!", "¡Feliz Año Nuevo 2027!", "Szczęśliwego Nowego Roku 2027!", 48], ["pohladnica_ny_kocur_skate", "party", "Šťastný nový rok 2027!", "Šťastný nový rok 2027!", "Happy New Year 2027!", "Frohes neues Jahr 2027!", "¡Feliz Año Nuevo 2027!", "Szczęśliwego Nowego Roku 2027!", 48], ["pohladnica_ny_auto", "party", "Šťastný nový rok 2027!", "Šťastný nový rok 2027!", "Happy New Year 2027!", "Frohes neues Jahr 2027!", "¡Feliz Año Nuevo 2027!", "Szczęśliwego Nowego Roku 2027!", 48], ["pohladnica_ny_nahoda", "party", "Šťastný nový rok 2027!", "Šťastný nový rok 2027!", "Happy New Year 2027!", "Frohes neues Jahr 2027!", "¡Feliz Año Nuevo 2027!", "Szczęśliwego Nowego Roku 2027!", 96], ["pohladnica_ny_tanec", "party", "Šťastný nový rok 2027!", "Šťastný nový rok 2027!", "Happy New Year 2027!", "Frohes neues Jahr 2027!", "¡Feliz Año Nuevo 2027!", "Szczęśliwego Nowego Roku 2027!", 48], ["pohladnica_ny_smola", "party", "Šťastný nový rok 2027!", "Šťastný nový rok 2027!", "Happy New Year 2027!", "Frohes neues Jahr 2027!", "¡Feliz Año Nuevo 2027!", "Szczęśliwego Nowego Roku 2027!", 96], ["pohladnica_ny_dohoda", "party", "Šťastný nový rok 2027!", "Šťastný nový rok 2027!", "Happy New Year 2027!", "Frohes neues Jahr 2027!", "¡Feliz Año Nuevo 2027!", "Szczęśliwego Nowego Roku 2027!", 48], ["pohladnica_ny_gauc", "party", "Šťastný nový rok 2027!", "Šťastný nový rok 2027!", "Happy New Year 2027!", "Frohes neues Jahr 2027!", "¡Feliz Año Nuevo 2027!", "Szczęśliwego Nowego Roku 2027!", 96]];
const DATA = {};
async function load(f){
  try{
    const r = await fetch(f); const ds = new DecompressionStream('deflate-raw');
    const txt = await new Response(r.body.pipeThrough(ds)).text();
    const j = JSON.parse(txt); for(const k in j) DATA[k] = expand(j[k]);
  }catch(e){ console.warn('pack12', f, e); }
}
function undl(t, c){ if(t !== 'l' || c.length <= 2) return c; const o = c.slice(); for(let i = 2; i < o.length; i++) o[i] += o[i - 2]; return o; }
function full(e){ return [e[0], undl(e[0], e[1]), ...e.slice(2)]; }
function expand(g){
  const s = (g.s || []).map(full), frames = []; let prev = null;
  for(const f of g.f){
    const cur = f.map((e, j) => {
      if(e === 0) return prev[j];
      if(typeof e[0] === 'number'){ const p = prev[j]; return [p[0], p[1].map((v, i) => v + e[i]), ...p.slice(2)]; }
      return full(e);
    });
    frames.push(cur); prev = cur;
  }
  return { s, f: frames };
}
const DEG = Math.PI/180;
function draw(c, ops, ink, bg){
  for(const op of ops){
    const t = op[0], a = op[1], w = op[2];
    if(t === 'l' && w < 0){ c.save(); if(bg === 'none') c.globalCompositeOperation = 'destination-out'; c.lineWidth = -w; c.strokeStyle = bg === 'none' ? '#000' : bg; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(a[0], a[1]); for(let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]); c.stroke(); c.restore(); continue; }
    c.lineWidth = Math.max(w, .6); c.strokeStyle = ink; c.lineCap = 'round'; c.lineJoin = 'round';
    if(t === 'l'){ c.beginPath(); c.moveTo(a[0], a[1]); for(let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]); if(a.length === 2) c.lineTo(a[0] + .01, a[1]); c.stroke(); }
    else if(t === 'e' || t === 'a' || t === 'c'){
      const cx = (a[0] + a[2])/2, cy = (a[1] + a[3])/2, rx = Math.max(.1, Math.abs(a[2] - a[0])/2), ry = Math.max(.1, Math.abs(a[3] - a[1])/2);
      c.beginPath();
      if(t === 'e'){ c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI*2); const f = op[3];
        if(f === 1){ c.fillStyle = ink; c.fill(); } else if(f === 2) fillBg(c, bg); if(f !== 2) c.stroke(); }
      else { c.ellipse(cx, cy, rx, ry, 0, op[3]*DEG, op[4]*DEG); if(t === 'c'){ c.closePath(); const f = op[5]; if(f === 1){ c.fillStyle = ink; c.fill(); } else if(f === 2) fillBg(c, bg); } c.stroke(); }
    }
    else if(t === 'p'){ c.beginPath(); c.moveTo(a[0], a[1]); for(let i = 2; i < a.length; i += 2) c.lineTo(a[i], a[i + 1]); c.closePath(); const f = op[3]; if(f === 1){ c.fillStyle = ink; c.fill(); } else if(f === 2) fillBg(c, bg); }
    else if(t === 'r'){ const f = op[3]; c.beginPath(); c.rect(a[0], a[1], a[2] - a[0], a[3] - a[1]);
      if(f === 1){ c.fillStyle = ink; c.fill(); } else if(f === 2) fillBg(c, bg); else c.stroke(); }
    else if(t === 't'){ const sz = op[3], sw = op[4] || 0; c.font = `900 ${sz}px ${FONT}`; c.textAlign = 'center'; c.textBaseline = 'middle';
      if(sw){ c.lineWidth = sw*2; c.strokeStyle = ink; c.strokeText(op[2], a[0], a[1]); }
      c.fillStyle = bg === 'none' ? '#fff' : bg; c.fillText(op[2], a[0], a[1]); }
  }
}
function fillBg(c, bg){ if(bg === 'none'){ c.save(); c.globalCompositeOperation = 'destination-out'; c.fillStyle = '#000'; c.fill(); c.restore(); } else { c.fillStyle = bg; c.fill(); } }
function scene(id){
  return (c, W, H, t, o) => {
    const bg = o.bg || '#ffffff';
    if(bg !== 'none'){ c.fillStyle = bg; c.fillRect(0, 0, W, H); }
    let ink = o.color && o.color !== 'outline' ? o.color : (o.color === 'outline' ? INK : DEF);
    if(bg === '#1b1e25' && (ink === INK || ink === DEF || ink === '#1b1e25')) ink = '#ffffff';
    const hasText = !!(o.text && o.text.trim());
    const sc = hasText ? Math.min(W, H*.76)/320 : Math.min(W, H)/320;
    const ox = (W - 320*sc)/2, oy = hasText ? 0 : (H - 320*sc)/2;
    const g = DATA[id];
    if(g){ const fi = Math.floor((t/DUR)*N) % g.f.length; c.save(); c.translate(ox, oy); c.scale(sc, sc);
      draw(c, g.s, ink, bg); draw(c, g.f[fi], ink, bg); c.restore(); }
    drawLabel(c, W, H, o.text, t/DUR);
  };
}
const items = ITEMS.map(r => ({ id: 'sm_' + r[0], cat: r[1], dur: DUR*((r[8] || N)/N), scene: scene(r[0]), figs: [{ color: DEF }], fx: [], texts: r.slice(2, 8), gen: false }));
items.forEach(R => { TXT[R.id] = R.texts; REACTS.push(R); });
window.PACK12 = items;
FILES.forEach(load);
})();
