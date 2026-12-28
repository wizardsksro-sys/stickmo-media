/* Stickmo: free version = visible "stickmo.app" badge in the bottom corner + a tappable link in the shared message. Pro = nothing added. */
(() => {
const LINK = 'https://stickmo.app/play';
const CARD = { sk:'Pošli aj ty takú pohľadnicu', cs:'Pošli taky takovou pohlednici', en:'Send a card like this too', de:'Schick auch so eine Karte', es:'Envía tú también una postal así', pl:'Wyślij też taką kartkę' };
const WISH = { sk:'Pošli aj ty taký vinš', cs:'Pošli taky takové přání', en:'Send a greeting like this too', de:'Schick auch so einen Gruß', es:'Envía tú también una felicitación así', pl:'Wyślij też takie życzenia' };
const MADE = { sk:'Vytvorené v Stickmo', cs:'Vytvořeno ve Stickmo', en:'Made with Stickmo', de:'Erstellt mit Stickmo', es:'Hecho con Stickmo', pl:'Zrobione w Stickmo' };

/* badge: the picture is drawn a little smaller, so the badge never covers it */
const K = .93, orig = window.renderScene, tmp = document.createElement('canvas'), tc = tmp.getContext('2d');
window.renderScene = function(c, W, H, R, o, t){
  if(!o || !o.mark) return orig(c, W, H, R, o, t);
  const w = Math.round(W*K), h = Math.round(H*K), S = Math.min(W, H);
  if(tmp.width !== w || tmp.height !== h){ tmp.width = w; tmp.height = h; }
  orig(tc, w, h, R, { ...o, mark:false }, t);
  c.save(); c.clearRect(0, 0, W, H);
  if(o.bg && o.bg !== 'none'){ c.fillStyle = o.bg; c.fillRect(0, 0, W, H); }
  c.drawImage(tmp, Math.round((W - w)/2), 0);
  c.font = `900 ${S*.044}px ${FONT}`; if('letterSpacing' in c) c.letterSpacing = '0px';
  const bh = S*.064, bw = c.measureText('stickmo.app').width + bh*1.45, x = W - bw - S*.015, y = H - bh - S*.012, a = x + bh*.42, m = y + bh/2;
  c.fillStyle = '#ff5a36'; c.beginPath(); c.arc(x + bh/2, m, bh/2, Math.PI/2, Math.PI*1.5); c.arc(x + bw - bh/2, m, bh/2, -Math.PI/2, Math.PI/2); c.closePath(); c.fill();
  c.fillStyle = '#fff'; c.beginPath(); c.moveTo(a, m - bh*.24); c.lineTo(a + bh*.42, m); c.lineTo(a, m + bh*.24); c.closePath(); c.fill();
  c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('stickmo.app', a + bh*.6, m + S*.002);
  c.restore();
};

/* link in the message */
const N = window.Navigator && Navigator.prototype, share = N && N.share;
if(share) N.share = function(d){
  try {
    if(!pro && d && d.files && d.files.length && !d.text && !d.url){
      const f = d.files[0], l = CARD[lang] ? lang : 'en';
      const s = f.type.startsWith('video/') ? WISH : /pohladnica/.test(f.name) ? CARD : MADE;
      const x = { ...d, text: s[l] + ' 👉 ' + LINK };
      if(!this.canShare || this.canShare(x)) d = x;
    }
  } catch(e){}
  return share.call(this, d);
};
})();
