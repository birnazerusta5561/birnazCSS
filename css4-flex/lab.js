// FLEX LABORATUVARI - öğrenciler butonlara basar, kutular ve kod anında değişir
var DEF = { dir:'row', wrap:'nowrap', jc:'flex-start', ai:'stretch', ac:'stretch', gap:'0', n:4, w:'100' };
var DEFITEM = { grow:'0', shrink:'1', order:'0', self:'auto' };
var RENK = ['#f2a93b','#5bb5a2','#d9487a','#8e7cc3','#4aa8e8','#e8742c','#9bc53d','#e55934','#2ec4b6','#ff9f1c','#7b9acc','#c77dff'];
var PAD = [14,34,22,48,18,40,26,52,20,36,30,44];

var KAPSAYICI = [
  { key:'dir',  prop:'flex-direction',  vals:['row','row-reverse','column','column-reverse'] },
  { key:'wrap', prop:'flex-wrap',       vals:['nowrap','wrap','wrap-reverse'] },
  { key:'jc',   prop:'justify-content', vals:['flex-start','center','flex-end','space-between','space-around','space-evenly'] },
  { key:'ai',   prop:'align-items',     vals:['stretch','flex-start','center','flex-end','baseline'] },
  { key:'ac',   prop:'align-content',   vals:['stretch','flex-start','center','flex-end','space-between','space-around'] },
  { key:'gap',  prop:'gap',             vals:['0','10','20','40'], unit:'px' },
  { key:'w',    prop:'width (kutu)',    vals:['auto','80','100','150','200'], unit:'px' }
];
var ELEMAN = [
  { key:'grow',   prop:'flex-grow',  vals:['0','1','2','3'] },
  { key:'shrink', prop:'flex-shrink',vals:['1','0'] },
  { key:'order',  prop:'order',      vals:['-1','0','1','2','3'] },
  { key:'self',   prop:'align-self', vals:['auto','flex-start','center','flex-end','stretch'] }
];

var ACIKLAMA = {
 'flex-direction:row':'Kutular soldan sağa dizilir. Ana eksen yataydır (varsayılan).',
 'flex-direction:row-reverse':'Kutular sağdan sola dizilir. Sıra ters döner.',
 'flex-direction:column':'Kutular yukarıdan aşağıya dizilir. Ana eksen artık dikeydir!',
 'flex-direction:column-reverse':'Kutular aşağıdan yukarıya dizilir.',
 'flex-wrap:nowrap':'Kutular tek satırda kalır. Sığmazsa sıkışırlar (varsayılan).',
 'flex-wrap:wrap':'Kutular sığmayınca alt satıra geçer. Kutu sayısını artırarak dene.',
 'flex-wrap:wrap-reverse':'Satırlar ters sırada, alttan yukarı doğru oluşur.',
 'justify-content:flex-start':'Kutular ana eksenin başına yaslanır (varsayılan).',
 'justify-content:center':'Kutular ana eksende ortalanır.',
 'justify-content:flex-end':'Kutular ana eksenin sonuna yaslanır.',
 'justify-content:space-between':'İlk kutu başta, son kutu sonda; kalan boşluk kutuların arasına eşit bölünür.',
 'justify-content:space-around':'Her kutunun iki yanında eşit boşluk olur. Kenarlardaki boşluk, aradakinin yarısıdır.',
 'justify-content:space-evenly':'Kenarlar dahil tüm boşluklar birbirine eşittir.',
 'align-items:stretch':'Kutular çapraz eksende kapsayıcıyı doldurur (yüksekliği yoksa) - varsayılan.',
 'align-items:flex-start':'Kutular çapraz eksenin başına (üste) yaslanır.',
 'align-items:center':'Kutular çapraz eksende ortalanır. Dikey ortalamanın sırrı budur!',
 'align-items:flex-end':'Kutular çapraz eksenin sonuna (alta) yaslanır.',
 'align-items:baseline':'Kutuların yazıları aynı çizgiye (taban çizgisi) hizalanır.',
 'align-content:stretch':'Birden fazla satır varsa satırlar boşluğu paylaşır (varsayılan). Sadece wrap açıkken fark edilir.',
 'align-content:flex-start':'Satırlar yukarıda toplanır. Sadece wrap açıkken ve birden çok satır varsa çalışır.',
 'align-content:center':'Satırlar dikeyde ortalanır. (wrap + birden çok satır gerekir)',
 'align-content:flex-end':'Satırlar aşağıda toplanır. (wrap + birden çok satır gerekir)',
 'align-content:space-between':'Satırlar arasına boşluk konur. (wrap + birden çok satır gerekir)',
 'align-content:space-around':'Her satırın etrafında eşit boşluk. (wrap + birden çok satır gerekir)',
 'gap:0':'Kutular arasında boşluk yok.',
 'gap:10':'Kutular arasında 10px boşluk. margin yazmaya gerek kalmaz!',
 'gap:20':'Kutular arasında 20px boşluk.',
 'gap:40':'Kutular arasında 40px boşluk.',
 'width:auto':'Kutuların genişliği yazısına göre belirlenir.',
 'width:80':'Her kutunun genişliği 80px.',
 'width:100':'Her kutunun genişliği 100px.',
 'width:150':'Her kutunun genişliği 150px. Geniş kutular nowrap iken sıkışır!',
 'width:200':'Her kutunun genişliği 200px. Wrap kapalıysa kutular küçülür.',
 'flex-grow:0':'Kutu büyümez (varsayılan).',
 'flex-grow:1':'Kutu, boş kalan yeri paylaşarak büyür.',
 'flex-grow:2':'Kutu, boş yerden 2 kat pay alır.',
 'flex-grow:3':'Kutu, boş yerden 3 kat pay alır.',
 'flex-shrink:1':'Yer dar olursa kutu küçülebilir (varsayılan).',
 'flex-shrink:0':'Kutu asla küçülmez. Yer dar olursa taşar.',
 'order:-1':'Kutu herkesten önce, en başa gelir.',
 'order:0':'Kutu normal sırasında kalır (varsayılan).',
 'order:1':'Kutu order değeri 0 olanların arkasına geçer.',
 'order:2':'Kutu daha da arkaya geçer.',
 'order:3':'Kutu en sona gider.',
 'align-self:auto':'Kutu kapsayıcının align-items değerine uyar (varsayılan).',
 'align-self:flex-start':'Sadece bu kutu çapraz eksenin başına gider.',
 'align-self:center':'Sadece bu kutu çapraz eksende ortalanır.',
 'align-self:flex-end':'Sadece bu kutu çapraz eksenin sonuna gider.',
 'align-self:stretch':'Sadece bu kutu çapraz ekseni doldurur.'
};

var state, items, secili = 0, sonDegisen = '';

function sifirla(){
  state = {}; for (var k in DEF) state[k] = DEF[k];
  items = []; for (var i = 0; i < 12; i++){ var o = {}; for (var j in DEFITEM) o[j] = DEFITEM[j]; items.push(o); }
  secili = 0; sonDegisen = '';
  state.gap = '10';
  kur(); ciz();
}

function dugmeYap(kutuId, liste, hedef){
  var kap = document.getElementById(kutuId); kap.innerHTML = '';
  for (var i = 0; i < liste.length; i++){
    var g = liste[i];
    var satir = document.createElement('div'); satir.className = 'kontrol';
    var et = document.createElement('p'); et.className = 'kontrol-ad'; et.textContent = g.prop; satir.appendChild(et);
    var bk = document.createElement('div'); bk.className = 'dugmeler';
    for (var v = 0; v < g.vals.length; v++){
      var b = document.createElement('button'); b.type = 'button';
      b.textContent = g.vals[v] + (g.unit && g.vals[v] != 'auto' ? g.unit : '');
      b.setAttribute('data-key', g.key); b.setAttribute('data-val', g.vals[v]); b.setAttribute('data-prop', g.prop);
      b.onclick = (function(hedef, g, val){ return function(){
        if (hedef == 'k') state[g.key] = val; else items[secili][g.key] = val;
        sonDegisen = g.prop.replace(' (kutu)','') + ':' + val;
        ciz();
      }; })(hedef, g, g.vals[v]);
      bk.appendChild(b);
    }
    satir.appendChild(bk); kap.appendChild(satir);
  }
}
function kur(){ dugmeYap('kap-kontrol', KAPSAYICI, 'k'); dugmeYap('elm-kontrol', ELEMAN, 'e'); }

function ciz(){
  var on = document.getElementById('onizleme');
  on.style.display = 'flex';
  on.style.flexDirection = state.dir;
  on.style.flexWrap = state.wrap;
  on.style.justifyContent = state.jc;
  on.style.alignItems = state.ai;
  on.style.alignContent = state.ac;
  on.style.gap = state.gap + 'px';
  on.innerHTML = '';
  for (var i = 0; i < state.n; i++){
    var k = document.createElement('div');
    k.className = 'lab-kutu' + (i == secili ? ' secili' : '');
    k.textContent = (i + 1);
    k.style.backgroundColor = RENK[i % RENK.length];
    k.style.paddingBlock = PAD[i % PAD.length] + 'px';
    if (state.w != 'auto') k.style.width = state.w + 'px';
    k.style.flexGrow = items[i].grow;
    k.style.flexShrink = items[i].shrink;
    k.style.order = items[i].order;
    k.style.alignSelf = items[i].self;
    k.onclick = (function(ix){ return function(){ secili = ix; sonDegisen = ''; ciz(); }; })(i);
    on.appendChild(k);
  }
  // seçili düğmeleri boyat
  var bs = document.querySelectorAll('#kap-kontrol button');
  for (var a = 0; a < bs.length; a++) bs[a].className = (state[bs[a].getAttribute('data-key')] == bs[a].getAttribute('data-val')) ? 'aktif' : '';
  bs = document.querySelectorAll('#elm-kontrol button');
  for (a = 0; a < bs.length; a++) bs[a].className = (items[secili][bs[a].getAttribute('data-key')] == bs[a].getAttribute('data-val')) ? 'aktif' : '';
  document.getElementById('secili-no').textContent = secili + 1;
  document.getElementById('sayi').textContent = state.n;

  var yatay = (state.dir == 'row' || state.dir == 'row-reverse');
  document.getElementById('eksen-bilgi').innerHTML =
    '<b style="color:#c0392b">Ana eksen: ' + (yatay ? '→ yatay' : '↓ dikey') + '</b> &nbsp; | &nbsp; <b style="color:#2457d6">Çapraz eksen: ' + (yatay ? '↓ dikey' : '→ yatay') + '</b>' +
    '<br>justify-content ana ekseni, align-items çapraz ekseni hizalar.';

  var ac = sonDegisen && ACIKLAMA[sonDegisen] ? ACIKLAMA[sonDegisen] : 'Soldaki düğmelerden birine bas, kutuların nasıl değiştiğini izle!';
  document.getElementById('aciklama').textContent = ac;

  kodYaz();
  gorevKontrol();
}

function kodYaz(){
  var s = [], i;
  s.push('<span class="sel">#kapsayici</span> {');
  s.push('&nbsp;&nbsp;display: flex;');
  var sat = [['dir','flex-direction'],['wrap','flex-wrap'],['jc','justify-content'],['ai','align-items'],['ac','align-content']];
  for (i = 0; i < sat.length; i++){
    var key = sat[i][0], prop = sat[i][1];
    if (state[key] != DEF[key]) s.push(satirKod('&nbsp;&nbsp;' + prop + ': ' + state[key] + ';', prop + ':' + state[key]));
  }
  if (state.gap != '0') s.push(satirKod('&nbsp;&nbsp;gap: ' + state.gap + 'px;', 'gap:' + state.gap));
  s.push('}');
  if (state.w != 'auto') {
    s.push('<span class="sel">.kutu</span> {');
    s.push(satirKod('&nbsp;&nbsp;width: ' + state.w + 'px;', 'width:' + state.w));
    s.push('}');
  }
  for (i = 0; i < state.n; i++){
    var it = items[i], ic = [];
    if (it.grow != '0') ic.push(['flex-grow', it.grow]);
    if (it.shrink != '1') ic.push(['flex-shrink', it.shrink]);
    if (it.order != '0') ic.push(['order', it.order]);
    if (it.self != 'auto') ic.push(['align-self', it.self]);
    if (ic.length){
      s.push('<span class="sel">.kutu' + (i + 1) + '</span> {');
      for (var j = 0; j < ic.length; j++) s.push(satirKod('&nbsp;&nbsp;' + ic[j][0] + ': ' + ic[j][1] + ';', ic[j][0] + ':' + ic[j][1]));
      s.push('}');
    }
  }
  document.getElementById('kod').innerHTML = s.join('<br>');
}
function satirKod(metin, anahtar){ return anahtar == sonDegisen ? '<span class="yeni">' + metin + '</span>' : metin; }

// ===== GÖREVLER =====
var GOREVLER = [
  { ad:'Kutuları yatayda ortala (justify-content: center)', f:function(){ return state.jc == 'center' && yatayMi() && state.n >= 2; } },
  { ad:'Kutuları hem yatayda hem dikeyde ortala (justify-content ve align-items: center)', f:function(){ return state.jc == 'center' && state.ai == 'center'; } },
  { ad:'Kutuları kenarlara dağıt (justify-content: space-between)', f:function(){ return state.jc == 'space-between'; } },
  { ad:'Kutuları alt alta diz (flex-direction: column)', f:function(){ return state.dir == 'column'; } },
  { ad:'Kutuları 8 yap, sığmayanlar alt satıra geçsin (flex-wrap: wrap)', f:function(){ return state.wrap == 'wrap' && state.n >= 8; } },
  { ad:'2 numaralı kutuyu order ile en sona gönder', f:function(){ return state.n >= 3 && items[1].order != '0' && Number(items[1].order) > 0; } },
  { ad:'Bir kutuya flex-grow: 1 ver, boş yeri doldursun', f:function(){ for (var i = 0; i < state.n; i++) if (items[i].grow != '0') return true; return false; } },
  { ad:'Tek bir kutuyu align-self ile diğerlerinden ayır', f:function(){ for (var i = 0; i < state.n; i++) if (items[i].self != 'auto') return true; return false; } }
];
function yatayMi(){ return state.dir == 'row' || state.dir == 'row-reverse'; }
var tamamlanan = {};
function gorevKontrol(){
  var ul = document.getElementById('gorevler'); ul.innerHTML = ''; var say = 0;
  for (var i = 0; i < GOREVLER.length; i++){
    var ok = GOREVLER[i].f(); if (ok) { tamamlanan[i] = true; }
    var li = document.createElement('li');
    li.className = tamamlanan[i] ? 'bitti' : '';
    li.textContent = (tamamlanan[i] ? '✔ ' : '☐ ') + GOREVLER[i].ad;
    ul.appendChild(li); if (tamamlanan[i]) say++;
  }
  document.getElementById('puan').textContent = say + ' / ' + GOREVLER.length + ' görev tamam' + (say == GOREVLER.length ? ' - Tebrikler, flex ustasısın!' : '');
}

function kutuSayisi(d){
  state.n = Math.max(1, Math.min(12, state.n + d)); if (secili >= state.n) secili = state.n - 1;
  sonDegisen = ''; ciz();
}
window.onload = function(){
  document.getElementById('az').onclick = function(){ kutuSayisi(-1); };
  document.getElementById('cok').onclick = function(){ kutuSayisi(1); };
  document.getElementById('sifirla').onclick = function(){ tamamlanan = tamamlanan; sifirla(); };
  document.getElementById('gorev-sifirla').onclick = function(){ tamamlanan = {}; ciz(); };
  sifirla();
};
