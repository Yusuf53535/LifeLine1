// Kaydır: kayıt içinde kalan profiller, eşleşmeler ve yıllık kullanım sınırları.
const DATING_TRAITS = [
 ['İyi dinleyici','Cevabını hazırlamak yerine seni dinler.'],
 ['Sadık','Şarjı bitse de ortadan kaybolmaz.'],
 ['Meraklı','Her konunun devamını merak eder.'],
 ['Sabırlı','Yavaş gelen mesajı kişisel algılamaz.'],
 ['Romantik','Takvime bakmadan çiçek alır.'],
 ['Dürüst','Profilindeki yaş gerçekten kendi yaşı.'],
 ['Girişken','İlk mesajı evrene havale etmez.'],
 ['Çekingen','Üç taslaktan sonra merhaba yazar.'],
 ['Maceracı','Tatil planında dönüş bileti ayrıntıdır.'],
 ['Ev kuşu','En sevdiği mekân kendi koltuğu.'],
 ['Kitap kurdu','Başucu kitabının gerçekten ayracı var.'],
 ['Hayvan dostu','Sokaktaki kediler referans olabilir.'],
 ['Planlı','Spontane buluşmayı üç gün önce ayarlar.'],
 ['Dağınık','Anahtarını bulmak günlük sporudur.'],
 ['Tutumlu','İlk buluşmada indirim kodu arar.'],
 ['Cömert','Hesap gelince telefonuna gömülmez.'],
 ['Rekabetçi','Masa oyununda ilişkinizi riske atabilir.'],
 ['Uzlaşmacı','Son sözü söylemekten çok anlaşmayı sever.'],
 ['Kıskanç','Son görülmeyi hava durumu gibi takip eder.'],
 ['Bağımsız','Birlikte olmak için kendini kaybetmez.'],
 ['İnce düşünceli','Sevdiğin şarkıyı hatırlar.'],
 ['Dobra','Filtresi kahve makinesinde kalmış.'],
 ['Hayalperest','Beş yıllık planında deniz kenarı var.'],
 ['Gerçekçi','Deniz kenarının kirasını da hesaplar.'],
 ['Gece kuşu','Günaydını öğleden sonra söyler.'],
 ['Erkenci','Alarmını hafta sonu da affetmez.'],
 ['Müzik tutkunu','Ruh hâline ayrı çalma listesi açar.'],
 ['Yemek meraklısı','Menüyü senden önce araştırmıştır.'],
 ['Sporcu','Asansöre depar atar.'],
 ['Sakin','Trafikte kendi iç belgeselini izler.'],
 ['Dramatik','Geç gelen kahveyi üç perdelik anlatır.'],
 ['Şakacı','Ciddi konuşmayı da güldürerek bitirir.'],
 ['Kara mizahçı','Hayat limon verince vasiyetine ekler.'],
 ['Cenaze networkçüsü','Başın sağ olsun derken kartvizit uzatır.'],
 ['Kriz komedyeni','Tahliye çantasında kötü espri taşır.'],
 ['Felaket tellalı','Güzel havada bile kıyamet payı bırakır.'],
 ['Kurumsal romantik','İlişkinin ilk çeyrek raporunu çıkarır.'],
 ['Kırmızı bayrak koleksiyoncusu','Eski ilişkilerini müze diye anlatır.'],
 ['Profesyonel mağdur','Yağmur bile özellikle ona yağar.'],
 ['Algoritma çocuğu','Zevklerini keşfet sayfası yetiştirmiş.'],
 ['Komplo gurmesi','Garsonun susmasını bile delil sayar.'],
 ['Vicdan muhasebecisi','İyilikleri fişiyle saklar.'],
 ['Sessiz istifacı','Tartışmadan önce duygusal mesaiyi bitirir.'],
 ['Motivasyon esnafı','Borç isterken bile potansiyeline inanır.'],
 ['Duygusal bürokrat','Sarılmak için eksik belge arar.'],
 ['Geçmiş arkeoloğu','Üç yıl önceki mesajı kazıp çıkarır.'],
 ['Özür ekonomisti','Bir özrü bütün tartışmalarda kullanır.'],
 ['İyimser','Batan gemide manzaranın tadını çıkarır.'],
 ['Kötümser','Can yeleğinin garantisini sorar.'],
 ['Kendisiyle barışık','Profil fotoğrafını altı saat rötuşlamaz.']
];
function datingAvailable(){return S&&!S.dead&&S.age>=18&&!S.jail}
function datingState(){
 if(!S.datingApp)S.datingApp={year:S.age,swipes:0,deck:[],matches:[],notice:'Sağa kaydır: beğen. Sola kaydır: geç.'};
 const d=S.datingApp;
 if(d.year!==S.age){d.year=S.age;d.swipes=0;d.deck=[];d.notice='Yeni yıl, yeni profiller.'}
 return d;
}
function datingPerson(p){return S.partner&&S.partner.from===p.id?S.partner:S.people.find(q=>q.id===p.id)||p}
function datingAge(p){return p.pa+Math.max(0,S.age-p.createdAge)}
function datingProfile(){
 const f=pickG(),pa=Math.max(18,Math.min(100,S.age+rnd(-6,6)));
 const p=Pn('Arkadaş',FN(f)+' '+SN(),f,pa,rnd(35,55));
 const ids=Array.from({length:DATING_TRAITS.length},(_,i)=>i);
 p.personalityTraits=[];for(let i=0;i<3;i++)p.personalityTraits.push(ids.splice(rnd(0,ids.length-1),1)[0]);
 p.createdAge=S.age;p.city=LOC().city;p.appOrigin=true;
 p.bio=R(['İyi bir sohbet, kötü bir espriden başlayabilir.','Bir kahve içelim; hayat planını sonra konuşuruz.','Fotoğraf eski değil, ışık iyiydi.','Beraber gülebileceğim birini arıyorum.','Özgeçmiş değil, tanışma mesajı bekliyorum.','Ailem artık uygulamayı kapatmamı istiyor.']);
 p.hobby=R(['Müzik ve konserler','Yürüyüş ve kahve','Sinema ve mutfak deneyleri','Kitaplar ve sakin akşamlar','Seyahat ve yeni tatlar']);
 return p;
}
function datingCurrent(){const d=datingState();if(!d.deck.length&&d.swipes<20)d.deck.push(datingProfile());return d.deck[0]}
function datingSwipe(direction,expectedId){
 if(!datingAvailable()||!['left','right'].includes(direction))return false;
 const d=datingState(),p=d.deck[0];if(!p||p.id!==expectedId||d.swipes>=20)return false;
 d.deck.shift();d.swipes++;
 if(direction==='right'&&Math.random()<Math.min(.8,.35+(S.g||0)/300)){
 d.matches.unshift(p);if(d.matches.length>30)d.matches.pop();d.notice=p.n+' ile eşleştin! Eşleşmelerinden sohbet başlat.';
 }else d.notice=direction==='right'?'Beğenin gönderildi. Her beğeni karşılıklı olmayabilir.':'Bu profili geçtin.';
 queueLifeSave();return true;
}
function datingSwipeDirection(dx,dy){return Math.abs(dx)>=75&&Math.abs(dx)>Math.abs(dy)*1.3?(dx>0?'right':'left'):null}
function datingTalk(id){
 if(!datingAvailable())return false;const p=datingState().matches.find(x=>x.id===id);if(!p)return false;
 const q=datingPerson(p);if(q.dead||q.appTalkYear===S.age)return false;
 q.appTalkYear=S.age;q.b=cl(q.b+rnd(6,13));p.b=q.b;
 datingState().notice=p.n+': '+R(['Bu sefer sohbet sadece “naber” ile bitmedi.','Aynı şarkıyı sevdiğinizi fark ettiniz.','Kötü esprine gülmesi iyiye işaret.']);
 queueLifeSave();return true;
}
function datingAsk(id){
 if(!datingAvailable())return;
 const p=datingState().matches.find(x=>x.id===id);if(!p)return;
 if(S.partner)return modal('Flört uygulaması','Bir ilişkin var. Çıkma teklifinden önce mevcut ilişkin hakkında karar vermelisin.',OK);
 const q=datingPerson(p);if(q.dead||q.appAskYear===S.age)return;
 q.pa=datingAge(p);if(q===p)p.createdAge=S.age;q.appAskYear=S.age;
 if(!S.people.some(x=>x.id===q.id))S.people.push(q);
 askOut(q);
 if(S.partner&&S.partner.from===q.id){S.partner.personalityTraits=p.personalityTraits.slice();S.partner.appOrigin=true;p.b=S.partner.b}
 queueLifeSave();pgDraw();
}
function datingTraitHtml(p){return p.personalityTraits.map(i=>'<span class="dating-tag" title="'+esc(DATING_TRAITS[i][1])+'">'+esc(DATING_TRAITS[i][0])+'</span>').join('')}
function datingPage(){
 const d=datingState(),p=datingCurrent();
 const card=p?'<article id="dating-card" class="dating-card" tabindex="0" aria-label="'+esc(p.n)+'. Sol ok geç, sağ ok beğen."><div class="dating-portrait">'+(p.f?'👩':'👨')+'<small>📍 '+esc(p.city)+'</small></div><div class="dating-detail"><h2>'+esc(p.n)+', '+datingAge(p)+'</h2><p>'+esc(p.bio)+'</p><small>'+esc(p.hobby)+'</small><div class="dating-tags">'+datingTraitHtml(p)+'</div>'+p.personalityTraits.map(i=>'<p class="dating-trait-note">'+esc(DATING_TRAITS[i][1])+'</p>').join('')+'</div></article><div class="dating-actions"><button id="dating-pass" aria-label="Profili geç">✕ Geç</button><button id="dating-like" aria-label="Profili beğen">♥ Beğen</button></div>':'<div class="dating-empty">Bu yılın kaydırma hakkı bitti. Eşleşmelerinle konuşabilir, yeni yılda tekrar keşfedebilirsin.</div>';
 return {title:'KAYDIR · FLÖRT',intro:'<section class="dating-app"><p class="dating-status" role="status">'+esc(d.notice)+'</p><small>'+d.swipes+'/20 yıllık kaydırma · Ücretsiz · 18+</small>'+card+'</section>',rows:[{ic:'💬',t:'Eşleşmelerim',d:d.matches.length+' eşleşme',f:()=>pgOpen(datingMatches)}]};
}
function datingMatches(){
 const rows=datingState().matches.map(p=>{const q=datingPerson(p);return {ic:p.f?'👩':'👨',t:esc(p.n),d:datingAge(p)+' yaş · '+(q.dead?'Vefat etti':S.partner&&S.partner.from===p.id?'Sevgilin':'Eşleşme'),f:()=>pgOpen(()=>datingMatchPage(p.id))}});
 if(!rows.length)rows.push({ic:'💌',t:'Henüz eşleşme yok',d:'Keşfet bölümünden profilleri beğen.',f:()=>{}});
 return {title:'EŞLEŞMELERİM',rows};
}
function datingMatchPage(id){
 const p=datingState().matches.find(x=>x.id===id),q=datingPerson(p),partner=S.partner&&S.partner.from===id;
 return {title:esc(p.n),intro:'<div class="dating-detail"><p>'+esc(p.bio)+'</p><div class="dating-tags">'+datingTraitHtml(p)+'</div></div>',rows:[
 {ic:'💬',t:'Sohbet et',d:q.appTalkYear===S.age?'Bu yıl konuştunuz':'Birbirinizi tanıyın',disabled:q.dead||q.appTalkYear===S.age,f:()=>{datingTalk(id);pgDraw()}},
 {ic:'♥',t:partner?'Sevgilin':'Çıkma teklif et',d:S.partner&&!partner?'Önce mevcut ilişkin hakkında karar ver':q.appAskYear===S.age?'Bu yıl teklif ettin':'Cevabı kesin değil',disabled:!!q.dead||!!S.partner||q.appAskYear===S.age,f:()=>datingAsk(id)},
 {ic:'✕',t:'Eşleşmeyi kaldır',d:'Mevcut arkadaşlık veya ilişkin devam eder.',f:()=>{S.datingApp.matches=S.datingApp.matches.filter(x=>x.id!==id);queueLifeSave();PG.pop();pgDraw()}}
 ]};
}
function openDatingApp(){
 if(!datingAvailable())return modal('Flört uygulaması',S.age<18?'Flört uygulamasını 18 yaşından itibaren kullanabilirsin.':'Şu anda uygulamayı kullanamazsın.',OK);
 pgOpen(datingPage);
}
const datingOriginalOpen=pgOpen;pgOpen=function(builder){return datingOriginalOpen(()=>{const page=builder();if(['AKTİVİTELER','ACTIVITIES'].includes(page.title))page.rows.unshift({ic:'💘',t:'Flört uygulaması',d:'Profilleri kaydır, eşleş, tanış · 18+',f:openDatingApp});return page})};
const datingOriginalDraw=pgDraw;pgDraw=function(){
 const result=datingOriginalDraw();if($('pg').dataset.pageTitle!=='KAYDIR · FLÖRT')return result;
 const p=datingState().deck[0],card=document.getElementById('dating-card');if(!p||!card)return result;
 const swipe=dir=>{if(datingSwipe(dir,p.id))pgDraw()};
 $('dating-pass').onclick=()=>swipe('left');$('dating-like').onclick=()=>swipe('right');
 let start=null;
 card.onpointerdown=e=>{if(e.isPrimary===false||e.button>0)return;start={x:e.clientX,y:e.clientY,id:e.pointerId};card.setPointerCapture(e.pointerId)};
 card.onpointermove=e=>{if(!start||e.pointerId!==start.id)return;const dx=e.clientX-start.x;card.style.transform='translateX('+Math.max(-120,Math.min(120,dx))+'px) rotate('+(dx/25)+'deg)'};
 card.onpointerup=e=>{if(!start||e.pointerId!==start.id)return;const dir=datingSwipeDirection(e.clientX-start.x,e.clientY-start.y);start=null;card.style.transform='';if(dir)swipe(dir)};
 card.onpointercancel=()=>{start=null;card.style.transform=''};
 card.onkeydown=e=>{if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();swipe(e.key==='ArrowRight'?'right':'left')}};
 return result;
};
