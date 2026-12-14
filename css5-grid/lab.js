// GRID LABORATUVARI
var DEF = { cols:'repeat(3, 1fr)', rows:'auto', gap:'10', ji:'stretch', ai:'stretch', jc:'start', ac:'start', flow:'row', n:6 };
var DEFITEM = { col:'auto', row:'auto', js:'auto', as:'auto' };
var RENK = ['#f2a93b','#5bb5a2','#d9487a','#8e7cc3','#4aa8e8','#e8742c','#9bc53d','#e55934','#2ec4b6','#ff9f1c','#7b9acc','#c77dff'];
var KAPSAYICI = [
  { key:'cols', prop:'grid-template-columns', vals:['repeat(3, 1fr)','repeat(4, 1fr)','1fr 2fr','100px 1fr 1fr','repeat(3, 80px)','repeat(auto-fill, minmax(100px, 1fr))'] },
  { key:'rows', prop:'grid-template-rows', vals:['auto','80px 120px','repeat(2, 100px)','repeat(3, 60px)'] },
  { key:'gap',  prop:'gap', vals:['0','10','20','40'], unit:'px' },
  { key:'ji',   prop:'justify-items', vals:['stretch','start','center','end'] },
  { key:'ai',   prop:'align-items', vals:['stretch','start','center','end'] },
  { key:'jc',   prop:'justify-content', vals:['start','center','end','space-between','space-around','space-evenly'] },
  { key:'ac',   prop:'align-content', vals:['start','center','end','space-between','space-around','space-evenly'] },
  { key:'flow', prop:'grid-auto-flow', vals:['row','column','row dense'] }
];
var ELEMAN = [
  { key:'col', prop:'grid-column', vals:['auto','span 2','span 3','1 / -1','2 / 4'] },
  { key:'row', prop:'grid-row', vals:['auto','span 2','span 3'] },
  { key:'js',  prop:'justify-self', vals:['auto','start','center','end','stretch'] },
  { key:'as',  prop:'align-self', vals:['auto','start','center','end','stretch'] }
];
var ACIKLAMA = {
 'grid-template-columns:repeat(3, 1fr)':'3 eşit sütun oluşur. 1fr = boş yerin 1 payı.',
 'grid-template-columns:repeat(4, 1fr)':'4 eşit sütun oluşur. repeat(4, 1fr) yazmak 1fr 1fr 1fr 1fr yazmakla aynıdır.',
 'grid-template-columns:1fr 2fr':'2 sütun: ikincisi birincinin 2 katı genişliğinde.',
 'grid-template-columns:100px 1fr 1fr':'İlk sütun sabit 100px, kalan yeri diğer iki sütun eşit paylaşır.',
 'grid-template-columns:repeat(3, 80px)':'3 sütun, her biri 80px. Izgara kapsayıcıdan dar kalır, justify-content ile oynayabilirsin!',
 'grid-template-columns:repeat(auto-fill, minmax(100px, 1fr))':'Sığdığı kadar sütun açılır, her sütun en az 100px olur. Tarayıcıyı küçültürsen sütun sayısı kendiliğinden azalır!',
 'grid-template-rows:auto':'Satır yüksekliği içeriğe göre belirlenir (varsayılan).',
 'grid-template-rows:80px 120px':'1. satır 80px, 2. satır 120px. Sonraki satırlar içeriğe göre otomatik olur.',
 'grid-template-rows:repeat(2, 100px)':'2 satır, her biri 100px.',
 'grid-template-rows:repeat(3, 60px)':'3 satır, her biri 60px.',
 'gap:0':'Hücreler arasında boşluk yok.','gap:10':'Satır ve sütunlar arasında 10px boşluk.','gap:20':'Satır ve sütunlar arasında 20px boşluk.','gap:40':'Satır ve sütunlar arasında 40px boşluk.',
 'justify-items:stretch':'Kutular hücrenin genişliğini doldurur (varsayılan).',
 'justify-items:start':'Kutular hücrenin soluna yaslanır (yatay).',
 'justify-items:center':'Kutular hücre içinde yatayda ortalanır.',
 'justify-items:end':'Kutular hücrenin sağına yaslanır.',
 'align-items:stretch':'Kutular hücrenin yüksekliğini doldurur (varsayılan).',
 'align-items:start':'Kutular hücrenin üstüne yaslanır (dikey). Satır yüksekliği fazlaysa fark edersin.',
 'align-items:center':'Kutular hücre içinde dikeyde ortalanır.',
 'align-items:end':'Kutular hücrenin altına yaslanır.',
 'justify-content:start':'Izgara kapsayıcının soluna yaslanır (varsayılan). Sütunlar sabit genişlikteyse fark edilir.',
 'justify-content:center':'Tüm ızgara yatayda ortalanır. (Sütunlar sabit genişlikte olmalı, örn. 80px)',
 'justify-content:end':'Tüm ızgara sağa yaslanır. (Sabit genişlikli sütun gerekir)',
 'justify-content:space-between':'Sütunlar arasına eşit boşluk konur, kenarlara konmaz. (Sabit genişlikli sütun gerekir)',
 'justify-content:space-around':'Her sütunun iki yanına eşit boşluk konur. (Sabit genişlikli sütun gerekir)',
 'justify-content:space-evenly':'Tüm boşluklar eşit olur. (Sabit genişlikli sütun gerekir)',
 'align-content:start':'Izgara yukarıda toplanır (varsayılan). Satırlar sabit yükseklikteyse fark edilir.',
 'align-content:center':'Tüm ızgara dikeyde ortalanır. (Satırlar sabit yükseklikte olmalı, örn. 100px)',
 'align-content:end':'Tüm ızgara aşağı yaslanır. (Sabit yükseklikli satır gerekir)',
 'align-content:space-between':'Satırlar arasına boşluk konur. (Sabit yükseklikli satır gerekir)',
 'align-content:space-around':'Her satırın etrafına eşit boşluk. (Sabit yükseklikli satır gerekir)',
 'align-content:space-evenly':'Tüm boşluklar eşit. (Sabit yükseklikli satır gerekir)',
 'grid-auto-flow:row':'Kutular satır satır dizilir (varsayılan).',
 'grid-auto-flow:column':'Kutular sütun sütun dizilir. Satır sayısını grid-template-rows ile belirlemelisin.',
 'grid-auto-flow:row dense':'Boş kalan hücreler sonraki küçük kutularla doldurulur. Kutulara span verip dene.',
 'grid-column:auto':'Kutu 1 sütun kaplar (varsayılan).',
 'grid-column:span 2':'Kutu 2 sütun genişliğinde olur.',
 'grid-column:span 3':'Kutu 3 sütun genişliğinde olur.',
 'grid-column:1 / -1':'Kutu 1. çizgiden son çizgiye kadar uzanır: tüm satırı kaplar!',
 'grid-column:2 / 4':'Kutu 2. çizgiden 4. çizgiye kadar, yani 2 sütun kaplar.',
 'grid-row:auto':'Kutu 1 satır kaplar (varsayılan).',
 'grid-row:span 2':'Kutu 2 satır yüksekliğinde olur.',
 'grid-row:span 3':'Kutu 3 satır yüksekliğinde olur.',
 'justify-self:auto':'Kutu kapsayıcının justify-items değerine uyar.',
 'justify-self:start':'Sadece bu kutu hücrenin soluna yaslanır.','justify-self:center':'Sadece bu kutu yatayda ortalanır.','justify-self:end':'Sadece bu kutu hücrenin sağına yaslanır.','justify-self:stretch':'Sadece bu kutu hücrenin genişliğini doldurur.',
 'align-self:auto':'Kutu kapsayıcının align-items değerine uyar.',
 'align-self:start':'Sadece bu kutu hücrenin üstüne yaslanır.','align-self:center':'Sadece bu kutu dikeyde ortalanır.','align-self:end':'Sadece bu kutu hücrenin altına yaslanır.','align-self:stretch':'Sadece bu kutu hücrenin yüksekliğini doldurur.'
};
var state, items, secili = 0, sonDegisen = '', tamamlanan = {};
function sifirla(){
  state = {}; for (var k in DEF) state[k] = DEF[k]; state.gap = '10';
  items = []; for (var i = 0; i < 12; i++){ var o = {}; for (var j in DEFITEM) o[j] = DEFITEM[j]; items.push(o); }
  secili = 0; sonDegisen = ''; kur(); ciz();
}
function dugmeYap(kutuId, liste, hedef){
  var kap = document.getElementById(kutuId); kap.innerHTML = '';
  for (var i = 0; i < liste.length; i++){
    var g = liste[i], satir = document.createElement('div'); satir.className = 'kontrol';
    var et = document.createElement('p'); et.className = 'kontrol-ad'; et.textContent = g.prop; satir.appendChild(et);
    var bk = document.createElement('div'); bk.className = 'dugmeler';
    for (var v = 0; v < g.vals.length; v++){
      var b = document.createElement('button'); b.type = 'button';
      b.textContent = g.vals[v] + (g.unit ? g.unit : '');
      b.setAttribute('data-key', g.key); b.setAttribute('data-val', g.vals[v]);
      b.onclick = (function(hedef, g, val){ return function(){
        if (hedef == 'k') state[g.key] = val; else items[secili][g.key] = val;
        sonDegisen = g.prop + ':' + val; ciz();
      }; })(hedef, g, g.vals[v]);
      bk.appendChild(b);
    }
    satir.appendChild(bk); kap.appendChild(satir);
  }
}
function kur(){ dugmeYap('kap-kontrol', KAPSAYICI, 'k'); dugmeYap('elm-kontrol', ELEMAN, 'e'); }
function ciz(){
  var on = document.getElementById('onizleme');
  on.style.display = 'grid';
  on.style.gridTemplateColumns = state.cols;
  on.style.gridTemplateRows = state.rows == 'auto' ? '' : state.rows;
  on.style.gap = state.gap + 'px';
  on.style.justifyItems = state.ji; on.style.alignItems = state.ai;
  on.style.justifyContent = state.jc; on.style.alignContent = state.ac;
  on.style.gridAutoFlow = state.flow;
  on.innerHTML = '';
  for (var i = 0; i < state.n; i++){
    var k = document.createElement('div');
    k.className = 'lab-kutu' + (i == secili ? ' secili' : '');
    k.textContent = (i + 1);
    k.style.backgroundColor = RENK[i % RENK.length];
    k.style.paddingBlock = '14px';
    k.style.gridColumn = items[i].col; k.style.gridRow = items[i].row;
    k.style.justifySelf = items[i].js; k.style.alignSelf = items[i].as;
    k.onclick = (function(ix){ return function(){ secili = ix; sonDegisen = ''; ciz(); }; })(i);
    on.appendChild(k);
  }
  var bs = document.querySelectorAll('#kap-kontrol button'), a;
  for (a = 0; a < bs.length; a++) bs[a].className = (state[bs[a].getAttribute('data-key')] == bs[a].getAttribute('data-val')) ? 'aktif' : '';
  bs = document.querySelectorAll('#elm-kontrol button');
  for (a = 0; a < bs.length; a++) bs[a].className = (items[secili][bs[a].getAttribute('data-key')] == bs[a].getAttribute('data-val')) ? 'aktif' : '';
  document.getElementById('secili-no').textContent = secili + 1;
  document.getElementById('sayi').textContent = state.n;
  document.getElementById('eksen-bilgi').innerHTML = '<b style="color:#2457d6">Sütun: ↔ yatay (justify)</b> &nbsp;|&nbsp; <b style="color:#c0392b">Satır: ↕ dikey (align)</b><br>Grid iki yönlüdür: hem sütunları hem satırları sen belirlersin.';
  document.getElementById('aciklama').textContent = (sonDegisen && ACIKLAMA[sonDegisen]) ? ACIKLAMA[sonDegisen] : 'Soldaki düğmelerden birine bas, ızgaranın nasıl değiştiğini izle!';
  kodYaz(); gorevKontrol();
}
function sk(m, anahtar){ return anahtar == sonDegisen ? '<span class="yeni">' + m + '</span>' : m; }
function kodYaz(){
  var s = ['<span class="sel">#kapsayici</span> {', '&nbsp;&nbsp;display: grid;'], i;
  var L = [['cols','grid-template-columns'],['rows','grid-template-rows'],['ji','justify-items'],['ai','align-items'],['jc','justify-content'],['ac','align-content'],['flow','grid-auto-flow']];
  s.push(sk('&nbsp;&nbsp;grid-template-columns: ' + state.cols + ';', 'grid-template-columns:' + state.cols));
  for (i = 1; i < L.length; i++) if (state[L[i][0]] != DEF[L[i][0]]) s.push(sk('&nbsp;&nbsp;' + L[i][1] + ': ' + state[L[i][0]] + ';', L[i][1] + ':' + state[L[i][0]]));
  if (state.gap != '0') s.push(sk('&nbsp;&nbsp;gap: ' + state.gap + 'px;', 'gap:' + state.gap));
  s.push('}');
  var M = [['col','grid-column'],['row','grid-row'],['js','justify-self'],['as','align-self']];
  for (i = 0; i < state.n; i++){
    var ic = [];
    for (var j = 0; j < M.length; j++) if (items[i][M[j][0]] != 'auto') ic.push([M[j][1], items[i][M[j][0]]]);
    if (ic.length){
      s.push('<span class="sel">.kutu' + (i + 1) + '</span> {');
      for (j = 0; j < ic.length; j++) s.push(sk('&nbsp;&nbsp;' + ic[j][0] + ': ' + ic[j][1] + ';', ic[j][0] + ':' + ic[j][1]));
      s.push('}');
    }
  }
  document.getElementById('kod').innerHTML = s.join('<br>');
}
function herhangi(key, test){ for (var i = 0; i < state.n; i++) if (test(items[i][key])) return true; return false; }
var GOREVLER = [
  { ad:'4 eşit sütun yap (grid-template-columns: repeat(4, 1fr))', f:function(){ return state.cols == 'repeat(4, 1fr)'; } },
  { ad:'İlk sütun 100px, diğerleri esnek olsun (100px 1fr 1fr)', f:function(){ return state.cols == '100px 1fr 1fr'; } },
  { ad:'Bir kutu 2 sütun kaplasın (grid-column: span 2)', f:function(){ return herhangi('col', function(v){ return v == 'span 2' || v == '2 / 4'; }); } },
  { ad:'Bir kutu 2 satır kaplasın (grid-row: span 2)', f:function(){ return herhangi('row', function(v){ return v == 'span 2'; }); } },
  { ad:'Bir kutu tüm satırı kaplasın (grid-column: 1 / -1)', f:function(){ return herhangi('col', function(v){ return v == '1 / -1'; }); } },
  { ad:'Tüm kutuları hücrelerinde ortala (justify-items ve align-items: center)', f:function(){ return state.ji == 'center' && state.ai == 'center'; } },
  { ad:'Boşluğu 20px veya 40px yap (gap)', f:function(){ return state.gap == '20' || state.gap == '40'; } },
  { ad:'Sütunları 80px yap ve ızgarayı yatayda ortala (repeat(3, 80px) + justify-content: center)', f:function(){ return state.cols == 'repeat(3, 80px)' && state.jc == 'center'; } }
];
function gorevKontrol(){
  var ul = document.getElementById('gorevler'); ul.innerHTML = ''; var say = 0;
  for (var i = 0; i < GOREVLER.length; i++){
    if (GOREVLER[i].f()) tamamlanan[i] = true;
    var li = document.createElement('li'); li.className = tamamlanan[i] ? 'bitti' : '';
    li.textContent = (tamamlanan[i] ? '✔ ' : '☐ ') + GOREVLER[i].ad; ul.appendChild(li); if (tamamlanan[i]) say++;
  }
  document.getElementById('puan').textContent = say + ' / ' + GOREVLER.length + ' görev tamam' + (say == GOREVLER.length ? ' - Tebrikler, grid ustasısın!' : '');
}
function kutuSayisi(d){ state.n = Math.max(1, Math.min(12, state.n + d)); if (secili >= state.n) secili = state.n - 1; sonDegisen = ''; ciz(); }
window.onload = function(){
  document.getElementById('az').onclick = function(){ kutuSayisi(-1); };
  document.getElementById('cok').onclick = function(){ kutuSayisi(1); };
  document.getElementById('sifirla').onclick = sifirla;
  document.getElementById('gorev-sifirla').onclick = function(){ tamamlanan = {}; ciz(); };
  sifirla();
};
