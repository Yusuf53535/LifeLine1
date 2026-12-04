// Sakatlık, kadro rolü, sözleşme ve spor sonrası antrenörlük.
function athleteState(){const c=sportsContractContext();if(!c)return null;
 const f=c.career;f.contractUntil=f.contractUntil??S.age+3;f.availability=f.availability??1;return c;
}
function prepareAthleteSeason(){
 const c=athleteState();if(!c||c.career.preparedAge===S.age)return;
 const f=c.career;f.preparedAge=S.age;
 if(f.injury&&f.injury.untilAge<=S.age){f.injury=null;queueResultNotice('Sakatlığı atlattın','Yeniden tam antrenmanlara katılabiliyorsun.',[{t:'Kapat',p:1}])}
 if(S.age>32)S.perf=cl(S.perf-2);
 if(!f.injury&&Math.random()<.06+Math.max(0,80-S.h)/500){
  const months=rnd(2,8);f.injury={name:R(['Ayak bileği burkulması','Kas zorlanması','Diz zorlanması']),months,untilAge:S.age+1};apply({h:-3});
  queueResultNotice('Sporcu sakatlığı',f.injury.name+' yaşadın. Yaklaşık '+months+' ay sahalardan uzak kalacaksın; bu sezon daha az maç oynayacaksın.',[{t:'Kapat',p:1}]);
 }
 f.playingStatus=S.perf<45||S.perf<clubStrength(c.job.football?'football':f.sport,f.team)*.65?'Yedek':'İlk kadro';
 f.availability=(f.playingStatus==='Yedek'?.5:1)*(f.injury?Math.max(.2,1-f.injury.months/12):1);
 if(f.playingStatus==='Yedek')queueResultNotice('Yedek kadrodasın','Performansın nedeniyle bu sezon daha az süre alacaksın. Antrenman yaparak ilk kadro şansını artırabilirsin.',[{t:'Kapat',p:1}]);
}
function retireAthlete(){
 const c=athleteState();if(!c||S.dead)return;const sport=c.job.football?'football':c.career.sport;
 S.retiredSports=S.retiredSports||{};S.retiredSports[sport]={team:c.career.team,position:c.career.position,performance:S.perf,age:S.age};
 line(c.career.team+' takımındaki oyunculuk kariyerini bitirdin.','gold');S.job=null;PG=[];render();drawOcc();pgDraw();
 queueResultNotice('Sporculuktan emekli oldun','İstersen aynı branşta antrenör olarak çalışmaya devam edebilirsin.',[{t:'Antrenörlüğe geç',p:1,f:()=>startSportsCoaching(sport)},{t:'Kapat'}]);
}
function startSportsCoaching(sport){
 if(!S||S.dead||!S.retiredSports||!S.retiredSports[sport]||!canStartCareer())return;
 if(S.biz)return modal('Önce işletmeni bırak','Antrenörlüğe başlamadan önce işletmeni satmalı veya kapatmalısın.',[{t:'Kapat',p:1}]);
 if(S.age<18||S.uni||S.jail>0)return modal('Antrenörlük','Öğrenci veya hapisteyken antrenörlüğe başlayamazsın.',[{t:'Kapat',p:1}]);
 const leagues=sport==='football'?FOOTBALL_LEAGUES:TEAM_SPORT_LEAGUES,country=LOC().ctry;
 const ids=Object.keys(leagues).filter(id=>leagues[id].country===country&&(sport==='football'||leagues[id].sport===sport));if(!ids.length)return;
 const old=S.retiredSports[sport],id=ids.find(id=>leagues[id].teams.includes(old.team))||ids[0],team=leagues[id].teams.includes(old.team)?old.team:R(leagues[id].teams);
 S.job={n:(sport==='football'?'Futbol':sport==='basketball'?'Basketbol':'Voleybol')+' antrenörü · '+team,s:Math.round((240000+old.performance*3500)*wm()),coach:{sport,league:id,country,team,table:[],years:0}};S.perf=cl(old.performance*.7);line(team+' için antrenör olarak çalışmaya başladın.','gold');render();drawOcc();coachJobPage();
}
const FOOTBALL_COACH_STYLES={
 balanced:{label:'Dengeli',description:'Standart gol temposu',tempo:1},
 attacking:{label:'Hücum futbolu',description:'İki takım da daha fazla gol fırsatı bulur',tempo:1.16},
 defensive:{label:'Savunma futbolu',description:'İki takım da daha az gol fırsatı bulur',tempo:.84}
};
const FOOTBALL_COACH_TRAINING={
 attack:{label:'Bitiricilik',description:'Takımın gol üretimini artırır',attack:1.08},
 defense:{label:'Savunma organizasyonu',description:'Rakibin gol üretimini azaltır',defense:.92},
 fitness:{label:'Kondisyon',description:'Sezon boyunca takım gücüne +2',strength:2}
};
const FOOTBALL_FORMATIONS={
 '4-3-3':{label:'4-3-3',description:'Hücum +%7 · Rakip hücumu +%5',attack:1.07,defense:1.05},
 '4-2-3-1':{label:'4-2-3-1',description:'Dengeli diziliş',attack:1,defense:1},
 '5-3-2':{label:'5-3-2',description:'Hücum −%5 · Rakip hücumu −%7',attack:.95,defense:.93}
};
// Mevcut kayıtlardaki transferlerin sezon etkisini korur.
const LEGACY_FOOTBALL_SIGNINGS=[
 {name:'Deniz Akın',position:'Santrfor',rating:80,fee:3600000,strength:1.8,attack:1.04},
 {name:'Kerem Erdem',position:'Orta saha',rating:75,fee:2400000,strength:1.4},
 {name:'Mert Kaya',position:'Stoper',rating:78,fee:3000000,strength:1.6,defense:.96}
];
function footballCoachPlan(coach,age){
 return {
  style:FOOTBALL_COACH_STYLES[coach.style]||FOOTBALL_COACH_STYLES.balanced,
  formation:FOOTBALL_FORMATIONS[coach.formation]||FOOTBALL_FORMATIONS['4-2-3-1'],
  signings:LEGACY_FOOTBALL_SIGNINGS.filter(player=>coach.signings?.includes(player.name)),
  training:coach.trainingAge===age?FOOTBALL_COACH_TRAINING[coach.training]:null
 };
}
function footballCoachRows(life,job){
 const coach=job.coach;
 const valid=()=>S===life&&S.job===job&&!S.dead;
 const select=(title,options,save)=>modal(title,'Gelecek sezon için bir seçenek belirle.',Object.entries(options).map(([key,option])=>({
  t:option.label+' · '+option.description,f:()=>{if(valid()){save(key);render();pgDraw()}}
 })).concat([{t:'Vazgeç',p:1}]));
 const plan=footballCoachPlan(coach,S.age);
 return [
  {ic:'📐',t:'Diziliş',d:plan.formation.label,f:()=>select('Diziliş',FOOTBALL_FORMATIONS,key=>{coach.formation=key})},
  {ic:'⚙️',t:'Oyun anlayışı',d:plan.style.label,f:()=>select('Oyun anlayışı',FOOTBALL_COACH_STYLES,key=>{coach.style=key})},
  {ic:'🎯',t:'Antrenman odağı',d:plan.training?.label||'Gelecek sezon için bir alan seç',f:()=>select('Antrenman odağı',FOOTBALL_COACH_TRAINING,key=>{coach.training=key;coach.trainingAge=S.age})},
  {ic:'📊',t:'Rakip analizi',d:'Ligindeki takımların güç sıralaması',f:()=>pgOpen(()=>({
   title:'RAKİP ANALİZİ',rows:(!valid()?[]:FOOTBALL_LEAGUES[coach.league].teams)
    .map(team=>({team,strength:clubStrength('football',team)}))
    .sort((a,b)=>b.strength-a.strength)
    .map(({team,strength})=>({ic:'⚽',t:team,d:'Takım gücü · '+Math.round(strength)+'/100'}))
  }))}
 ];
}
function coachJobPage(){const life=S,job=S.job;PG=[];pgOpen(()=>{const j=S.job,c=j&&j.coach;if(!c||S!==life||S.job!==job)return{title:'ANTRENÖRLÜK',rows:[]};return{title:c.sport==='football'?'TEKNİK DİREKTÖRLÜK':'ANTRENÖRLÜK',jobDetails:true,intro:'<div class="sports-stats"><b>'+esc(c.team)+'</b><p>Antrenörlük yılı: '+c.years+' · Performans: '+S.perf+'%</p></div>',rows:[...(c.sport==='football'?footballCoachRows(life,job):[]),{ic:'📋',t:'Takım antrenmanı',d:'Yılda 1 · Performans +6',f:()=>{if(S!==life||S.job!==job||S.dead)return;if(S.worked)return modal('Antrenman','Bu yıl zaten çalıştın.',[{t:'Kapat',p:1}]);S.worked=true;S.perf=cl(S.perf+6);line('Takımının hazırlığını geliştirdin.','good');render();pgDraw()}},{ic:'🏆',t:'Lig tablosu',d:'Takımının son sezon sonuçları',f:()=>pgOpen(()=>({title:'LİG TABLOSU',intro:c.table.length?europeanTableHtml(c.table,c.team):'<div class="sports-stats"><p>İlk sezon sonunda tablo görünecek.</p></div>',rows:[]}))},{ic:'🚪',t:'İstifa et',d:'Antrenörlükten ayrıl',f:()=>{if(S!==life||S.job!==job||S.dead)return;S.job=null;PG=[];render();drawOcc();pgDraw()}}]}})}
function finishAthleteSeason(){
 const c=athleteState();if(!c)return;const f=c.career,sport=c.job.football?'football':f.sport;
 const maxAge=sport==='football'?42:sport==='basketball'?45:43;
 if(S.age>=maxAge){retireAthlete();return}
 if(S.age>=35&&f.retirementNoticeAge!==S.age){f.retirementNoticeAge=S.age;queueLifeChoice('Kariyerinin sonraki adımı','Oyunculuğa devam etmek veya emekli olup antrenörlüğe geçmek ister misin?',[{t:'Oynamaya devam et',p:1,run:()=> 'Oyunculuğa bir sezon daha devam etmeye karar verdin.'},{t:'Emekli ol',run:()=>{retireAthlete();return null}}],()=>S.job===c.job)}
 if(S.age>=f.contractUntil&&f.contractNoticeAge!==S.age){
  f.contractNoticeAge=S.age;f.expiredContract=true;
  queueLifeChoice('Sözleşmen sona erdi',f.team+' ile sözleşmen bitti. '+(S.perf>=40?'Kulüp iki yıllık yenileme öneriyor.':'Kulüp performansın nedeniyle sözleşmeni yenilemiyor.'),S.perf>=40?[{t:'İki yıl uzat',p:1,run:()=>{f.contractUntil=S.age+2;f.expiredContract=false;return 'Sözleşmeni aynı maaşla iki yıl uzattın.'}},{t:'Takımdan ayrıl',run:()=>{S.job=null;PG=[];drawOcc();return 'Sözleşmeni yenilemeyip takımdan ayrıldın.'}}]:[{t:'Takımdan ayrıl',p:1,run:()=>{S.job=null;PG=[];drawOcc();return 'Sözleşmen sona erdi; yeni bir işe veya takıma başvurabilirsin.'}}],()=>S.job===c.job);
 }
}
const simulateFootballBeforeAthleteLife=simulateFootballSeason;
simulateFootballSeason=function(){prepareAthleteSeason();const result=simulateFootballBeforeAthleteLife();finishAthleteSeason();return result};
const simulateTeamSportBeforeAthleteLife=simulateTeamSportSeason;
simulateTeamSportSeason=function(){prepareAthleteSeason();const result=simulateTeamSportBeforeAthleteLife();finishAthleteSeason();return result};
const acceptSportsOfferBeforeAthleteLife=acceptSportsOffer;
acceptSportsOffer=function(life,job,offer){const valid=sportsOfferValid(life,job,offer),result=acceptSportsOfferBeforeAthleteLife(life,job,offer);if(valid&&S===life&&S.job===job){const c=athleteState();c.career.contractUntil=S.age+3;c.career.expiredContract=false;render();pgDraw()}return result};
const jobWorkBeforeCoaching=jobWork;
jobWork=function(){if(S.job&&S.job.coach)return coachJobPage();return jobWorkBeforeCoaching()};
const pgOpenBeforeAthleteLife=pgOpen;
pgOpen=function(builder){return pgOpenBeforeAthleteLife(()=>{const page=builder(),c=athleteState();
 if(c&&(page.title==='FUTBOL KARİYERİ'||page.title==='SPOR KARİYERİ'&&page.jobDetails)){
 const f=c.career,life=S,job=c.job;page.extraJobIntro='<div class="sports-stats"><b>Oyuncu durumu</b><p>'+esc(f.playingStatus||'İlk kadro')+' · Sözleşme: '+Math.max(0,f.contractUntil-S.age)+' yıl</p>'+(f.injury?'<p>'+esc(f.injury.name)+' · Rehabilitasyon sürüyor</p>':'')+'</div>';
 const training=page.rows.find(r=>r.t==='Antrenman yap');if(training&&f.injury&&f.injury.untilAge>S.age){training.disabled=true;training.d='Sakatlık nedeniyle dinlenmelisin.'}
 if(f.injury)page.rows.push({ic:'🩺',t:'Rehabilitasyon',d:'Yılda 1 · '+TL(Math.round(10000*wm())),f:()=>{if(S!==life||S.job!==job||S.dead)return;const fee=Math.round(10000*wm());if(f.rehabAge===S.age||S.p<fee)return modal('Rehabilitasyon','Bu yıl zaten rehabilitasyon aldın veya bakiyen yetersiz.',[{t:'Kapat',p:1}]);f.rehabAge=S.age;S.p-=fee;f.injury.months=Math.max(0,f.injury.months-2);f.availability=Math.min(1,f.availability+.15);apply({h:3});line('Rehabilitasyon programını tamamladın.','good');render();pgDraw()}});
 page.rows.push({ic:'🧢',t:'Sporculuktan emekli ol',d:'Antrenörlük kariyerine geçebilirsin',f:()=>{const life=S,job=c.job;modal('Oyunculuğu bırak','Sporculuktan emekli olmak istiyor musun?',[{t:'Emekli ol',f:()=>{if(S===life&&S.job===job)retireAthlete()}},{t:'Vazgeç',p:1}])}});
 }
 if(page.title==='SPOR KARİYERİ'&&!page.jobDetails&&!S.job&&S.retiredSports)Object.keys(S.retiredSports).forEach(sport=>page.rows.push({ic:'🧢',t:({football:'Futbol',basketball:'Basketbol',volleyball:'Voleybol'})[sport]+' antrenörlüğü',d:'Oyunculuk deneyimini takımına aktar',f:()=>startSportsCoaching(sport)}));
 return page;
})};

const coachSatireStories=[
 ["Yenilmezlik serisi","Yönetim, mağlubiyetleri arşivden kaldırıp yenilmezlik serisi başlatmış."],
 ["Kupa gölgesi","Vitrin boş kalınca kulüp duvara kupa gölgesi boyatıyor."],
 ["Başarı primi","Yönetim galibiyet primlerini ödemediği için muhasebeye tasarruf primi veriyor."],
 ["Boş tribün rekoru","Satılmayan koltukları da biletli sayan sistem, boş tribüne gişe rekoru yazmış."],
 ["Taktik cenazesi","Yardımcın çöpe attığın taktik kâğıdına siyah kurdele bağlamış."],
 ["Isınma şampiyonluğu","Ligde son sıradaki takım için en iyi ısınma kupası yaptırılmış."],
 ["Sponsorluk molası","Sponsor, oyuncular su içerken şişeye dönüp teşekkür etmelerini istiyor."],
 ["Yönetim kurulu penaltısı","Başkan oyuncuya penaltı öğreteceğini söyledi. İlk şutu toplantı odasının camına gitti."],
 ["İkinci yarı raporu","Yardımcın kötü geçen ilk yarıyı 'sezon öncesi çalışma' diye işaretlemiş."],
 ["Çimlerin istifası","Saha görevlisi su bütçesi kesilince çimlere kıdem tazminatı hesaplamış."],
 ["Yağmur protokolü","Çatı akıyor. Yönetim yağmurun stada protokolsüz girdiğini tutanağa geçirdi."],
 ["Kaptanın gömleği","Kaptan pazarlamaya forma için poz verdi. Maaşı gecikince fotoğrafın ücretini istedi."],
 ["Geciken otobüs","Takım otobüsü gelmedi. Yönetim bunu deplasmanda gol yemediğimiz ilk hafta diye duyurdu."],
 ["Yedek kulübesi primi","Yedek kulübesinin yeni koltukları, bütün rezerv kadrodan pahalıya mal olmuş."],
 ["Duvar pası sigortası","Duvar antrenmanda çatladı. Sigorta hasarın takım oyunu kapsamına girmediğini söylüyor."],
 ["Derbi sessizliği","Basın görevlisi derbi sonrası üç dakikalık sessizliği kapsamlı maç analizi olarak yükledi."],
 ["Skor tabelası bakımı","Tabela bizim golleri gösteriyor ama rakibin gollerinde sigorta atıyor. Başkan garantiye vermek istemiyor."],
 ["Pilot takım","Yönetim altyapıya pilot takım demiş. Malzemeci ertesi gün kokpit koltuğu sipariş etmiş."],
 ["Şut raporu","Topların yarısı tesisin dışına gitti. Şut isabeti raporunda komşu otopark hedef sayılmış."],
 ["Kamp listesi","Deplasman kampı için yastık listesi hazırlanmış. Otel rezervasyonu listede yok."],
 ["Kara liste","Takımın taktik tahtası karaya boyanmış. Yardımcın bunu savunma planı sanıp rakibe karşı uygulamak istiyor."],
 ["Botların bileti","Sahte hesaplar galibiyeti kutladı. Bilet gişesi ilk kez botlara loca satmaya hazırlanıyor."],
 ["Resmî özür formu","Taraftarın özrünü kabul etmesi için kulüp beş sayfalık başvuru formu çıkardı."],
 ["Yanlış rakip videosu","İki saat rakip analizi yaptınız. Video aynı formalı bir okul takımına ait çıktı."],
 ["Stadyum koridoru","Kulüp yönetimi uzun vadeli planını koridora astı. Duvar badanası ertesi güne sipariş verilmiş."],
 ["Kondisyon testi ihalesi","Kondisyon testi için alınan yeni saat, oyunculardan daha erken yoruluyor."],
 ["Hakem raporu fotokopisi","İtiraz dilekçesinin yanlışlıkla 40 kopyası basıldı. Hepsini imzalamanı bekliyorlar."],
 ["Formanın yası","Malzemeci küçülen formaları siyah poşete koyup depo defterinden düşmüş."],
 ["Rakipsiz taktik","Analist rakibin otobüsü bozulursa kusursuz işleyecek bir plan hazırladı."],
 ["Açılış maçının açılışı","Yönetim açılış maçı öncesi saha açılışı, onun öncesi kurdele açılışı istiyor."],
 ["Çift vardiyalı maskot","Maskot ödeme almayınca ikinci yarıda rakip takımın maskotu olarak çıktı."],
 ["Gizli antrenman","Kulüp gizli idmanın yerini pankarta yazmış. Pankartı oyunculara göstermeyi unutmuşlar."],
 ["Reklam panosu savunması","Pano, antrenman sırasında iki şutu durdurdu. Sponsor ilk on bire girmek istiyor."],
 ["Kornerin tapusu","Stadyum işletmesi korner köşesini ayrı kiralayıp her kullanımda fatura kesmek istiyor."],
 ["Protokol tribünü","En iyi görüş açısını protokole ayırdılar. Protokolün maçı izlemeye gelmeyeceği bildirildi."],
 ["Kadro toplantısı yemekli","Başkan ilk kadroyu açıklamadan önce üç çeşit tatlı sipariş etti. Oyuncular hâlâ kapıda."],
 ["Kamera açısı","Yenilgi videosundan kaleyi kesince yayın ekibi savunmayı kusursuz buldu."],
 ["Soğuk duş ihalesi","Sıcak su bozuldu. Yönetim bunu kurumsal dayanıklılık eğitimi diye duyurdu."],
 ["Saha çizgisi tasarrufu","Boyadan tasarruf etmek için ceza sahasının yarısını çizmişler."],
 ["Kayıp antrenman topu","Çalının altındaki top, dört sezon sonra kulüp envanterine yeni alım olarak kaydedildi."],
 ["Moral yoklaması","Morali düşük olan oyuncular ankete katılmadığı için takım moral rekoru kırmış."],
 ["Sarı kart panosu","Yönetim disiplin tablosundaki sarıları sponsorun marka rengi diye kutluyor."],
 ["Gol sevinci provası","Pazarlama ekibi gol sevincini üç haftadır prova ettiriyor. Gol çalışmasına vakit kalmadı."],
 ["Bilet indirimi","Biletin fiyatını ikiye katlayıp yarı fiyat kampanyası ilan etmişler."],
 ["Altın krampon standı","Kulüp gol kralı çıkaramadı ama satış ekibi kramponu altına boyayıp standa koydu."],
 ["Form raporu diyeti","Analist tüm kötü istatistikleri silerek raporu bir sayfaya indirdi."],
 ["Fikstür takvimi","Kulüp, kendi evindeki maçı deplasman diye basıp taraftara yolculuk paketi sattı."],
 ["Saha lambası nöbeti","Bozuk projektör için nöbet yazılmış. Nöbetçi el fenerini kaleye tutmakla görevli."],
 ["Malzeme odası devir teslimi","Depoyu teslim alan görevli eksik topu odanın manevi mirası olarak kayda geçirdi."],
 ["Menajerlik kahvesi","Toplantıya oyuncu gelmedi. Menajer kahveyi imza bonusu olarak hesabına yazdırmak istiyor."],
 ["Maaş takvimi","Muhasebe takviminde maaş günü yalnızca örnek ekran görüntüsü olarak var."],
 ["Lig puanı taksidi","Finans müdürü puan silme cezasını taksite bağlamak için dilekçe hazırlamış."],
 ["Boş soyunma odası","Gazeteci odadaki sessizliği disiplin sandı. Oyuncular yanlış tesise gitmişti."],
 ["Servis yemini","Takım şoförü navigasyonda rakibin stat adını görünce buna deplasman yemini dedi."],
 ["Kulüp marşı denetimi","Denetim, marşın ikinci kıtasının bütçesiz seslendirildiğini tespit etti."],
 ["Haftanın oyuncusu baskısı","Matbaa oyuncunun adını yanlış bastı. Kulüp ödülü o isimde birini bularak vermeyi düşünüyor."],
 ["Ölü top çalışması","Kulübün duran top planı o kadar eski ki arşiv görevlisi ona ölüm belgesi hazırladı."],
 ["Kadro planı rehin","Oyuncu planı çekmecede kilitli. Kırtasiye bütçesi açılmadan yedek anahtar yapılamıyor."],
 ["Ses yalıtımlı basın odası","Basın odasına ses yalıtımı yapıldı. Mikrofonu içeri almayı unutmuşlar."],
 ["Sakatlık raporunun sakatlığı","Sağlık raporunun yazıcısı bozuldu. Rapor için üç hafta rapor istendi."],
 ["Formanın suçu","Yeni forma uğursuz ilan edildi. Yönetim aynı desenin deplasman versiyonunu sipariş etti."],
 ["Rekabet bütçesi","Başkan rakipten daha iyi görünmek için skorbordu iki kat büyüttürdü. Sonuç artık iki kat uzaktan okunuyor."],
 ["Gölge antrenmanı","Sıcak günlerde oyuncuları gölgeye çağırdın. Sponsor gölgenin üstünde logosu yok diye itiraz etti."],
 ["Kupa kargoda","Sergi kupasının kutusu kayıp. Kulüp, boş vitrinin altına kargo takip kodu yazmış."],
 ["Son dakika kahvesi","Yardımcın son dakikada değişiklik diye bağırdı. Elindeki liste kahve siparişiydi."],
 ["Köşe bayrağı terfisi","Kulüp personel açığını kapatmak için bir köşe bayrağını saha sorumlusu ilan etti."],
 ["Manşet taslağı","Basın ekibi yenilgi için 'üç puana başka açıdan bakış' başlığını hazırladı."],
 ["Saha fotoğrafı","Saha fotoğrafındaki çamur dijital olarak silindi. Oyuncular ertesi gün hâlâ çamura battı."],
 ["Yönetim toplantısı kaptanı","Toplantıyı kimin yöneteceği tartışılırken maç başladı. Teknik ekip kararı devre arasına bıraktı."],
 ["Takımın nabzı","Kulüp nabız ölçerleri test etti. En yüksek değer prim bordrosu açılınca görüldü."],
 ["Kırık sandalyenin sözleşmesi","Bir sandalye devrildi. Demirbaş sorumlusu sözleşmesi bitmeden kadro dışı bırakamayız diyor."],
 ["Federasyon zarfı","Kulüp cezanın yazılı olduğu zarfı açılış davetiyesi sanıp tören düzenledi."],
 ["Pas yüzdesi makyajı","Analist kaleciye yapılan geri pasları gol hazırlığı diye etiketledi."],
 ["Kaygan zemin tabelası","Tabelayı sahaya koydular. Antrenman boyunca en etkili presi tabela yaptı."],
 ["Takım yemeği yoklaması","Takım yemeğine sponsordan çok kişi geldi. Futbolcular menünün arka sayfasına sığdı."],
 ["Dış saha ağırlama paketi","Deplasman otelinde herkes için oda vardı. Otel başka şehirdeydi."],
 ["Kırmızı halı provası","Oyunculara kırmızı halıda nasıl duracaklarını öğrettiler. Halı saha çizgisini kapatıyor."],
 ["Bir dakikalık strateji","Yönetim strateji toplantısına bir dakika ayırdı. Sunum videosunun reklamı otuz saniye sürdü."],
 ["Bedava deneme idmanı","Kulüp ücretsiz antrenman duyurdu. Ücret, çıkışta yıkanan çorap başına alınıyor."],
 ["Rakip gözlem bütçesi","Gözlemciye dürbün almak pahalı bulundu. Yöneticiler rakibin özetini kendi sponsor reklamlarından çıkardı."],
 ["Kadro silgisi","Bir oyuncunun ismini listeden silince yanlışlıkla mevkisini de silmişler. Maç boyunca o mevki boş kaldı."],
 ["Yaşlanan gol ağı","Ağ delindi. Yönetim, ağın topu geçirmesini açık oyun felsefesiyle açıklıyor."],
 ["Ertelenen özür","Geçen haftaki özür metni, kime özür dileneceği konusunda mutabakat çıkmadığı için ertelendi."],
 ["Pano aboneliği","Taktik tahtasının markeri abonelik istiyor. İlk hamle ücretsiz, ikinci hamle ücretli."],
 ["Zamlı aidat","Taraftara daha iyi kulüp deneyimi için aidat zammı yapıldı. Yeni deneyim, daha uzun çağrı kuyruğu."],
 ["Yedek kalecinin eldiveni","Yedek eldiven kiralandı. Sözleşmede topa dokunursa temizlik ücreti var."],
 ["Protokolsüz yağmurluk","Yağmurluklar locaya dağıtıldı. Oyun alanındaki tek kuru şey dikişleri su geçiren kulüp bayrağı."],
 ["Fazladan soyunma dolabı","Yeni dolabı kupa için yaptırdılar. Malzemeci içinde eski tazminat dilekçelerini buldu."],
 ["Çıkış röportajı","Kulüp soyunma odasının çıkışına röportaj masası koydu. İstifa eden yardımcı trafik nedeniyle çıkamadı."],
 ["İlk galibiyet davetiyesi","Başkan ilk galibiyetin kutlaması için tarih bastırdı. Matbaa tarihi sezon sonrasına yazmış."],
 ["Kiralık çim gölgesi","Bakım şirketi sahadaki gölgenin çim kullanımına dahil olmadığını bildirdi."],
 ["Takım dizilimi provası","Oyuncular dizilimi sahada doğru kurdu. Başkan, fotoğrafta uzunlar arkada diye taktiği değiştirmek istedi."],
 ["Büyüklük söyleşisi","Yönetim kulübün büyüklüğünü göstermek için bütün borçları aynı slayta sığdırmayı denedi."],
 ["Uzatma süresi lokantası","Stattaki lokanta uzatma dakikalarına ek servis ücreti koydu."],
 ["Çıkmayan skor fişi","Tabela kâğıdı bitince skor yazılamadı. Yönetim mağlubiyetin resmî belgesi olmadığını savunuyor."],
 ["Teslim edilmeyen deplasman","Servis takip uygulaması takımı teslim edildi gösteriyor. Takım mola tesisinde hâlâ otobüsü bekliyor."],
 ["Maç sonrası enkaz toplantısı","Yönetim mağlubiyeti değerlendirmek için toplandı. Tek alınan karar, bir sonraki yenilgiye daha büyük salon tutmak."],
 ["Yeni sezonun eski planı","Plan dosyası yeni diye geldi. İçinden üç yıl önce kovulan antrenörün yapışkan notu çıktı."],
 ["Soyunma odası bütçe açığı","Buz paketi bütçesi bitti. Muhasebe oyuncuların birbirine soğuk davranmasını ücretsiz çözüm olarak yazdı."],
 ["Son düdüğün emekliliği","Düdük yıllardır aynı. Görevli, kulübün sözünü tuttuğu tek şeyin onun emeklilik yaşı olduğunu söylüyor."]
];
EV.push(...coachSatireStories.map(([t,d],index)=>({
 a:[18,120],t,d,f:()=>Boolean(S.job?.coach),
 c:[
  {t:["Hatayı açıkça kabul et","Ekiple işi düzelt","Kulüp yönetiminden açıklama iste","Taraftara gerçeği anlat"][index%4],
   m:"Meseleyi saklamadan ele aldın. Kulüp içinde homurdananlar oldu ama ekip kararını destekledi.",fx:{m:1},run:()=>{if(S.job?.coach)S.perf=cl(S.perf+2)}},
  {t:["Basına başarı diye anlat","Bir sonraki toplantıya ertele","Raporun üstünü kapat","Bunu kulüp geleneği ilan et"][index%4],
   m:"Yönetim açıklamayı alkışladı. Ekip, sorunun yanı sıra artık açıklamayla da uğraşıyor.",fx:{m:-1},run:()=>{if(S.job?.coach)S.perf=cl(S.perf-2)}}
 ]
})));
