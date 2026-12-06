// Tanışılan okul/iş arkadaşlarının çoğu nötr, az bir kısmı iyi veya kötüdür.
function peerStartingBond(){const roll=Math.random();return roll<.15?rnd(5,25):roll<.3?rnd(65,85):rnd(45,65)}

// Kurgusal seçim ve ülke yönetimi simülasyonu.
function presidencyState(){
 return S.presidency??={support:38,economy:55,treasury:55,tax:25,relations:65,policy:"Dengeli",war:false};
}
function presidencyEligible(){
 return !S.dead&&S.age>=35&&!S.uni&&!(S.jail>0)&&!S.job&&!S.biz;
}
const specialCareerRow=ROWS.find(row=>row[1]==="Özel Kariyerler");
spec=function(){
 pgOpen(()=>({title:"ÖZEL KARİYERLER",rows:[
  {ic:"🏛️",t:"Cumhurbaşkanlığı",d:"Aday ol, kampanya yürüt ve seçime gir",f:openPresidency}
 ]}));
};
if(specialCareerRow)specialCareerRow[3]=spec;
function openPresidency(){
 if(S.job?.president)return presidentOffice();
 pgOpen(()=>{
  const state=presidencyState();
  return {title:"CUMHURBAŞKANLIĞI",intro:'<div class="sports-stats">'+(state.candidate?'<b>Aday anketi %'+state.support+'</b>':'')+'<p>Adaylık için 35 yaşını doldurmalı, işinden ayrılmış olmalı ve aktif bir işletme yönetmemelisin.</p></div>',rows:!state.candidate?[{ic:"🗳️",t:"Adaylığını açıkla",d:"Kampanya ve anketleri aç",f:()=>{if(!presidencyEligible())return modal("Adaylık","Adaylık koşullarını karşılamalısın.",[{t:"Kapat",p:1}]);state.candidate=true;render();pgDraw()}}]:[
   {ic:"📣",t:"Meydan buluşması",d:"Yılda bir · Halk desteği +8",f:()=>campaignPresidency(8,"Meydan buluşması")},
   {ic:"🎙️",t:"Açık oturum",d:"Yılda bir · Destek zekâya göre değişir",f:()=>campaignPresidency(S.z>=60?11:4,"Açık oturum")},
   {ic:"🗳️",t:"Seçime gir",d:"Yılda bir · Kazanma ihtimali halk desteğine bağlı",f:runPresidencyElection}
  ]};
 });
}
function campaignPresidency(gain,title){
 const state=presidencyState();
 if(!presidencyEligible()||state.campaignAge===S.age)return modal(title,"Adaylık koşullarını karşılamalısın. Kampanya yılda bir kez yapılabilir.",[{t:"Kapat",p:1}]);
 state.campaignAge=S.age;state.support=cl(state.support+gain);
 render();pgDraw();modal(title,"Halk desteğin %"+state.support+" oldu.",[{t:"Kapat",p:1}]);
}
function runPresidencyElection(){
 const life=S,state=presidencyState();
 if(!presidencyEligible()||state.electionAge===S.age)return modal("Seçim","Adaylık koşullarını karşılamalısın. Seçime yılda bir kez girebilirsin.",[{t:"Kapat",p:1}]);
 modal("Cumhurbaşkanlığı seçimi","Anket desteği %"+state.support+". Adaylığını kesinleştiriyor musun?",[
  {t:"Seçime gir",p:1,f:()=>{
   if(S!==life||!presidencyEligible()||state.electionAge===S.age)return;
   state.electionAge=S.age;
   const vote=Math.min(99,Math.max(1,state.support+rnd(-10,10)));
   if(vote>50){
    S.job={n:"Cumhurbaşkanı",s:Math.round(1800000*wm()),president:true};
    state.candidate=false;state.termEnd=S.age+5;S.perf=50;
    line("%"+vote+" oyla Cumhurbaşkanı seçildin.","gold");
    PG=[];render();drawOcc();presidentOffice();
   }else{
    line("Seçimde %"+vote+" oy aldın ve seçilemedin.","bad");
    render();pgDraw();
   }
   modal("Seçim sonucu",vote>50?"%"+vote+" oyla Cumhurbaşkanı seçildin.":"Oy oranın %"+vote+". Gelecek yıl tekrar aday olabilirsin.",[{t:"Kapat",p:1}]);
  }},{t:"Vazgeç"}
 ]);
}
const presidencyPolicies={
 "Dengeli":{growth:1,budget:0,support:0},
 "Kamu yatırımı":{growth:4,budget:-5,support:2},
 "Tasarruf":{growth:-2,budget:5,support:-2}
};
function presidentOffice(){
 const life=S,job=S.job;
 const valid=()=>S===life&&!S.dead&&S.job===job&&job?.president;
 const state=presidencyState();
 const decide=(title,description,options)=>modal(title,description,options.map(([t,applyDecision])=>({t,f:()=>{
  if(!valid())return;
  applyDecision();line(title+" · "+t,"gold");render();pgDraw();
 }})).concat([{t:"Vazgeç",p:1}]));
 pgOpen(()=>({title:"CUMHURBAŞKANLIĞI",jobDetails:true,
  intro:'<div class="sports-stats"><b>Görev süresi '+Math.max(0,state.termEnd-S.age)+' yıl</b><p>Destek %'+state.support+' · Ekonomi '+state.economy+'/100 · Hazine '+state.treasury+'/100</p><p>Diplomasi '+state.relations+'/100 · '+(state.war?'Çatışma sürüyor':'Barış dönemi')+'</p></div>',
  rows:[
   {ic:"🧾",t:"Vergi oranı",d:"Şu an %"+state.tax,f:()=>decide("Vergi oranı","Düşük vergi desteği, yüksek vergi hazineyi artırabilir.",[15,25,35,45].map(rate=>["%"+rate,()=>{state.tax=rate}]))},
   {ic:"📊",t:"Ekonomi politikası",d:state.policy,f:()=>decide("Ekonomi politikası","Kararın yıllık büyümeyi, hazineyi ve halk desteğini etkiler.",Object.keys(presidencyPolicies).map(policy=>[policy,()=>{state.policy=policy}]))},
   {ic:"🕊️",t:state.war?"Barış ilan et":"Savaş ilan et",d:state.war?"Çatışmayı sonlandır":"Kurgusal sınır krizi · Hazine ve diplomasiye maliyeti var",f:()=>{
    const wasAtWar=state.war;
    decide(wasAtWar?"Barış ilanı":"Savaş ilanı",wasAtWar?"Diplomatik görüşmeleri yeniden başlat.":"İlan, yıllık bütçe ve diplomasi puanlarını düşürür.",[
     [wasAtWar?"Barışı onayla":"İlanı onayla",()=>{
      if(state.war===wasAtWar)state.war=!wasAtWar;
     }]
    ]);
   }}
  ]}));
}
const jobWorkBeforePresidency=jobWork;
jobWork=function(){if(S.job?.president){PG=[];return presidentOffice()}return jobWorkBeforePresidency()};
const nextYearBeforePresidency=nextYear;
nextYear=function(){
 const life=S,age=S?.age,result=nextYearBeforePresidency();
 if(S!==life||!S||S.dead||S.age<=age||!S.job?.president)return result;
 const state=presidencyState(),policy=presidencyPolicies[state.policy]||presidencyPolicies.Dengeli,tax=(state.tax-25)/5;
 state.economy=cl(state.economy+policy.growth-Math.max(0,tax)-(state.war?3:0));
 state.treasury=cl(state.treasury+policy.budget+tax-(state.war?8:0));
 state.support=cl(state.support+policy.support-tax+(state.economy>=60?2:0)-(state.war?4:0));
 state.relations=cl(state.relations+(state.war?-7:2));
 line("Yönetim yılı · Destek %"+state.support+" · Ekonomi "+state.economy+"/100 · Hazine "+state.treasury+"/100","gold");
 if(S.age>=state.termEnd){
  S.job=null;PG=[];state.war=false;drawOcc();pgDraw();
  queueResultNotice("Görev süresi doldu","Beş yıllık dönemin sona erdi. Özel Kariyerler'den tekrar aday olabilirsin.");
 }
 render();
 return result;
};
$("next").onclick=nextYear;

// Kurgu ülkedeki bürokrasi ve yönetim üzerine siyasi hiciv.
const presidentialSatire=[
 ["Boş vaat deposu","Arşiv boş vaatleri imha etmek istiyor. Hukuk müşaviri, yerine getirilmedikleri için hâlâ yürürlükte sayıldıklarını söylüyor."],
 ["Acil toplantı ihalesi","Kriz komitesi, krizin aciliyetini incelemek için üç aylık ihale açtı. Bu arada kriz kendi çözümünü bulup başka ülkeye taşındı."],
 ["İstatistik makası","Ekonomi danışmanı grafiğin düşen kısmını makasla kesti. Kalan parçayı 'kesintisiz büyüme' diye basına dağıtmak istiyor."],
 ["Kayıp istifa dilekçesi","Bir memurun istifa dilekçesi kayboldu. İnsan kaynakları, memurun üç haftadır binaya uğramamasını uzaktan çalışma başarısı olarak kaydetti."],
 ["Tasarruf töreni","Tasarruf planının açılışına orkestralı bir tören yazılmış."],
 ["Koltuk devir teslimi","Yeni devlet dairesinin ilk bütçesi makam koltuklarına ayrılmış."],
 ["Yolun açılışının açılışı","Yolun üçüncü açılışı için konvoy hazır. Protokol araçlarının törene ulaşabileceği tek güzergâh, halkın yıllardır kullandığı toprak yol."],
 ["Vergi makbuzu müzesi","Vatandaşlar vergi makbuzlarını müzeye koydu. Kültür Bakanlığı giriş biletinden vergi alırsa serginin kendini finanse edeceğini hesapladı."],
 ["Sessizlik komisyonu","Gürültüyü inceleyen komisyon üç megafon satın aldı."],
 ["İsrafla mücadele kataloğu","İsraf raporu yaldızlı özel baskıyla masaya geldi."],
 ["Kötü haber zarfı","Zarfın üstünde 'Açılmazsa kriz sayılmaz' yazıyor."],
 ["Bütçe açığının portresi","Açık o kadar büyüdü ki basın fotoğrafında kendisine yer ayrıldı."],
 ["Enflasyon pastası","Geçen yılın bütçesiyle bu yıl açılış pastasının yalnızca mumu alınabiliyor."],
 ["Banttan alkış","Salonda kimse alkışlamayınca ses teknisyeni kayıttan alkış çaldı. Kayıttaki tek gerçek ses, uzatma kablosuna takılan danışmanın küfrü."],
 ["Kriz raf ömrü","Rafa kaldırılan kriz dosyasının son kullanma tarihi geçmiş."],
 ["Şeffaflık perdesi","Şeffaflık komisyonunun tutanakları gizli. Hangi gerekçeyle gizli olduklarını açıklayan belge de gizli."],
 ["Sanal kuyruk","Dijital hizmet sırasındaki vatandaşlar fiziksel kuyrukta buluştu."],
 ["Hedef cetveli","Hedef tutmayınca panodaki cetvelin ölçeğini değiştirmişler."],
 ["Basın çevirisi","Bülten, 'aksama' kelimesini 'esnek çalışma' diye çevirmiş."],
 ["Halkla ilişkiler asansörü","Şikâyet kutusu bakım gerekçesiyle yalnızca yukarı çıkıyor."],
 ["İş bitirme belgesi","Yüklenici binayı kâğıt üzerinde bitirdiğini söylüyor. Kâğıdın yağmurda ıslanmaması için de geçici çatı ihalesi istemiş."],
 ["Müfettişin masası","Müfettiş kendi masasını bulmak için tutanak yazdı."],
 ["Kamu bankı","Yeni parkta ilk bank, oturma izni tabelasıyla açıldı."],
 ["Otobüs durağı rekoru","Hiç otobüs gelmeyen hat dakiklik ödülü aldı. Ödülü almaya giden ulaşım müdürü taksi fişini kamuya ödetti."],
 ["Evrak taşıma arabası","Kâğıtsız ofis projesi, yeni evrak arabası satın aldı."],
 ["Danışmanın danışmanı","Danışman, danışmanlık yükünü azaltmak için bir danışman tuttu."],
 ["Kapanış raporu açılışı","Kapanış raporunu tanıtmak için yeni çalışma grubu kurulmuş."],
 ["Mühür mesaisi","İşler bitti ama mühürden sorumlu daire mesaiye kaldı."],
 ["Çukur belgeseli","Onarılmayan çukurun onuncu yılı kutlanıyor. Belediye, açılış pastasını güvenlik nedeniyle çukurun öbür tarafına taşıyamadı."],
 ["Tutanak mezarlığı","Bodrumdaki eski tutanaklara raf numarası yerine mezar taşı kodu vermişler."],
 ["Beyan konfetisi","Formun reddedildiğini bildiren ekranda yanlışlıkla konfeti patlıyor."],
 ["Klima diplomasisi","İki heyet sıcaklığı 22 dereceye indirmeyi yılın anlaşması ilan etti."],
 ["Tarafsız çay","İki birim ortak toplantıda çayın hangi dairenin demliğinde demleneceğini tartışıyor."],
 ["Karar defteri tatilde","Karar defteri kayıp. Evrak servisi yıllık izinde olduğunu yazmış."],
 ["Şikâyet kuyruğu ödülü","En uzun süre bekleyen vatandaşa bekleme salonunun adı verilecek."],
 ["Aydınlatma projesi","Enerji tasarrufu sunumu için binanın bütün ışıklarını açmışlar."],
 ["Yedek plan arşivi","A planı çalışmayınca B planının da yıllardır fotokopide beklediği ortaya çıktı."],
 ["Görev tanımı yoklaması","Üç birim aynı odadan sorumlu. Hiçbirinde anahtar yok."],
 ["Kamera karşısında icraat","Kamera kapanınca çukurun kapatılmadığı görüldü."],
 ["Gecikme bülteni","Gecikmeye ilişkin açıklama da gecikmiş."],
 ["Makam saksısı","Sulama talimatı dört imza beklerken saksıdaki bitki kurudu."],
 ["Kâğıt tasarrufu yarışı","Tasarruf yarışmasına başvuru için on iki sayfalık form gerekiyor."],
 ["Duyuru alt yazısı","Hükümet sözcüsünün 'yakında' sözü ekranda 'belirsiz bir gelecekte' diye çevrildi."],
 ["Sıfır hata panosu","Hataları kaydeden sistem çalışmadığı için pano tertemiz."],
 ["Geri dönüşüm ödülü","Daire geçen yılın raporunu yeni kapakla tekrar bastı ve ödüle başvurdu."],
 ["Bütçe hesap makinesi","Hazine hesap makinesinin eksi tuşu kırıldı. Yedek parça talebi bütçe fazlası görülünce reddedildi."],
 ["Acil telefon numarası","Acil hattı arayanlar önce üç dakika başarı özeti dinliyor. Kayıtta bekleme süresinin kısaldığını söyleyen bölüm tam dört dakika sürüyor."],
 ["Kurdele stoğu","İnşaatlar gecikince kurdele stoğu inşaata ayrılan alanı kaplamış."],
 ["Gölge bütçe","Yaz sıcağında bekleyen vatandaşlara gölge gerekmiş. Bütçede yalnızca tente açılışı var."],
 ["Takvim değişikliği","Hedef tarihi kaçınca birim takvimden o günü sildi. Ertesi gün, toplantı odası kiralayan tek kişi takvime alınmamış temizlik görevlisiydi."]
];
EV.push(...presidentialSatire.map(([t,d])=>({
 a:[35,120],t,d,f:()=>Boolean(S.job?.president&&S.age<presidencyState().termEnd),
 c:[
  {t:"Sorunu açıkla ve düzelt",m:"Sorunu kabul edip düzeltme işini başlattın.",fx:{m:1},run:()=>{const state=presidencyState();state.support=cl(state.support+2);state.treasury=cl(state.treasury-1)}},
  {t:"Başarı bülteni çıkar",m:"Bülten olumlu çıktı. Konuyu ilk duyan vatandaşlar aynı fikirde değildi.",fx:{m:-1},run:()=>{const state=presidencyState();state.support=cl(state.support-3)}}
 ]
})));

// Additional destinations use the neutral simulation economy until locally balanced.
const additionalBirthCountries=[
 ["AF","Afganistan","Kabil","Herat"],["DZ","Cezayir","Cezayir","Oran"],["AD","Andorra","Andorra la Vella","Escaldes-Engordany"],
 ["AO","Angola","Luanda","Benguela"],["AR","Arjantin","Buenos Aires","Córdoba"],["AW","Aruba","Oranjestad","San Nicolas"],
 ["AU","Avustralya","Sidney","Melbourne"],["AT","Avusturya","Viyana","Salzburg"],["BS","Bahamalar","Nassau","Freeport"],
 ["BD","Bangladeş","Dakka","Chattogram"],["BE","Belçika","Brüksel","Anvers"],["BZ","Belize","Belmopan","Belize City"],
 ["BO","Bolivya","La Paz","Sucre"],["BR","Brezilya","São Paulo","Rio de Janeiro"],["CA","Kanada","Toronto","Vancouver"],
 ["CL","Şili","Santiago","Valparaíso"],["CN","Çin","Pekin","Şanghay"],["CO","Kolombiya","Bogotá","Medellín"],
 ["CR","Kosta Rika","San José","Cartago"],["HR","Hırvatistan","Zagreb","Split"],["CU","Küba","Havana","Santiago de Cuba"],
 ["CZ","Çekya","Prag","Brno"],["DK","Danimarka","Kopenhag","Aarhus"],["DJ","Cibuti","Cibuti","Tadjoura"],
 ["DO","Dominik Cumhuriyeti","Santo Domingo","Santiago de los Caballeros"],["CD","Demokratik Kongo Cumhuriyeti","Kinşasa","Lubumbashi"],
 ["EC","Ekvador","Quito","Guayaquil"],["EG","Mısır","Kahire","İskenderiye"],["SV","El Salvador","San Salvador","Santa Ana"],
 ["EE","Estonya","Tallinn","Tartu"],["ET","Etiyopya","Addis Ababa","Dire Dawa"],["FI","Finlandiya","Helsinki","Tampere"],
 ["GE","Gürcistan","Tiflis","Batum"],["GR","Yunanistan","Atina","Selanik"],["GT","Guatemala","Guatemala City","Quetzaltenango"],
 ["GY","Guyana","Georgetown","Linden"],["HT","Haiti","Port-au-Prince","Cap-Haïtien"],["HK","Hong Kong","Hong Kong"],
 ["HU","Macaristan","Budapeşte","Debrecen"],["IN","Hindistan","Yeni Delhi","Mumbai"],["ID","Endonezya","Cakarta","Surabaya"],
 ["IR","İran","Tahran","Şiraz"],["IQ","Irak","Bağdat","Basra"],["IE","İrlanda","Dublin","Cork"],
 ["IL","İsrail","Tel Aviv","Hayfa"],["JM","Jamaika","Kingston","Montego Bay"],["JO","Ürdün","Amman","Akabe"],
 ["KZ","Kazakistan","Astana","Almatı"],["KE","Kenya","Nairobi","Mombasa"],["KW","Kuveyt","Kuveyt","Havalli"],
 ["LB","Lübnan","Beyrut","Trablusşam"],["MY","Malezya","Kuala Lumpur","George Town"],["MX","Meksika","Mexico City","Guadalajara"],
 ["MC","Monako","Monako"],["MN","Moğolistan","Ulan Batur","Erdenet"],["MA","Fas","Rabat","Kazablanka"],
 ["NP","Nepal","Katmandu","Pokhara"],["NZ","Yeni Zelanda","Wellington","Auckland"],["NI","Nikaragua","Managua","León"],
 ["NG","Nijerya","Abuja","Lagos"],["NO","Norveç","Oslo","Bergen"],["PK","Pakistan","İslamabad","Lahor"],
 ["PA","Panama","Panama City","Colón"],["PG","Papua Yeni Gine","Port Moresby","Lae"],["PY","Paraguay","Asunción","Encarnación"],
 ["PE","Peru","Lima","Cusco"],["PH","Filipinler","Manila","Cebu"],["PL","Polonya","Varşova","Kraków"],
 ["PT","Portekiz","Lizbon","Porto"],["PR","Porto Riko","San Juan","Ponce"],["QA","Katar","Doha","Al Wakrah"],
 ["RO","Romanya","Bükreş","Cluj-Napoca"],["RU","Rusya","Moskova","St. Petersburg"],["WS","Samoa","Apia","Salelologa"],
 ["SA","Suudi Arabistan","Riyad","Cidde"],["RS","Sırbistan","Belgrad","Novi Sad"],["SG","Singapur","Singapur"],
 ["SK","Slovakya","Bratislava","Košice"],["ZA","Güney Afrika","Cape Town","Johannesburg"],["KR","Güney Kore","Seul","Busan"],
 ["SE","İsveç","Stockholm","Göteborg"],["CH","İsviçre","Bern","Zürih"],["SY","Suriye","Şam","Halep"],
 ["TW","Tayvan","Taipei","Kaohsiung"],["TH","Tayland","Bangkok","Chiang Mai"],["TN","Tunus","Tunus","Sfax"],
 ["UG","Uganda","Kampala","Entebbe"],["UA","Ukrayna","Kyiv","Lviv"],["UY","Uruguay","Montevideo","Salto"],
 ["VE","Venezuela","Karakas","Maracaibo"],["VN","Vietnam","Hanoi","Ho Chi Minh City"],["ZW","Zimbabve","Harare","Bulawayo"]
];
for(const [code,country,...cities] of additionalBirthCountries){
 if(CD[country])continue;
 const flag=String.fromCodePoint(...[...code].map(letter=>127397+letter.charCodeAt(0)));
 CD[country]={cities,flag,w:1.15,cf:1.1,rent:24000,fare:30000};
 FLAG[country]=flag;
 CTR[country]={c:"₺",r:1};
 ECON_PROFILES[country]={...ECON_PROFILES["Türkiye"],inflation:.045};
}

const localSatireStories=[
 ["Türkiye","Metrobüste hayalet durak","Ulaşım raporu, aracın boş olduğu tek anı buldu. Fotoğraf sabaha karşı bakım garajında çekilmiş.",
  "Fotoğrafın saatini sor","Garajın şehir içi durak olmadığı ortaya çıktı. Raporun kapağını değiştirdiler.",
  "Fotoğrafı hatıra diye sakla","Bir daha o kadar boş bir metrobüs görmedin."],
 ["Japonya","Gecikme belgesinin gecikmesi","Tren gecikince iş yerine göstermek için belge istedin. Sistemde belge yaklaşık bir saat sonra açılacak.",
  "Saatin ekran görüntüsünü al","Puantaj görevlisi ekran görüntüsünde saati görünce belgeyi beklemedi.",
  "Belgenin gelmesini bekle","İş yerine trenin gecikmesinden uzun süren bir belge süreci anlatmak zorunda kaldın."],
 ["Hollanda","Bisikletin otopark cezası","İstasyondaki bisiklet otoparkı o kadar dolu ki sistem senin bisikleti, yanındaki bisiklete park etmiş sayıyor.",
  "Görevliye yer numarasını göster","Görevli çizgiyi tekrar ölçtü. İkinizin de park cezası iptal oldu.",
  "Bisikleti başka çıkışa taşı","Bisikleti bulmak için tren yolculuğundan daha uzun yürüdün."],
 ["Fransa","Baget boyu ihale cetveli","Mahalle şenliği için tek bir baget ölçüsü istenmiş. Fırıncılar süre dolmadan cetveli bitirememiş.",
  "Boy yerine tadı oylat","Yarışma kurtuldu. Ölçüm masasında kalan tek şey birkaç kırıntı.",
  "Cetveli ödül olarak ver","Jüri cetveli kazanana verdi. Kazanan onu mutfakta hamur kesmek için kullanıyor."],
 ["İngiltere","Yağmurun evrakı","Belediye, çatıdan akan suyu bildirmek için sızıntının tarihini istiyor. Forma tek bir gün yazılabiliyor.",
  "En son damlayı kaydet","Yetkili bunu yeni başvuru sayınca eski dosyayı kapattı.",
  "Başlangıç gününü yaz","Yetkili olayın çok eski olduğunu söyledi. Tavandaki leke itiraz için hâlâ yerinde."],
 ["Almanya","Kayıp bavulun dakikliği","Trenin iptal edildi ama bagaj takip sistemi bavulun perona tam vaktinde ulaştığını gösteriyor.",
  "Bavulun bulunduğu perona git","Bavulu görevli odasında buldun. Sistemde bir sonraki trenle seyahat ediyor görünüyordu.",
  "İptal kaydını göster","Görevli bavulu sistemden düşürdü. Sonra onu raftan indirmek için ikinci bir kayıt açtı."],
 ["İtalya","Eski taşın yeni ruhsatı","Mahallede kaldırım onarılırken eski taş ortaya çıktı. Onarım durdu, çukur için geçici gezi rotası çizildi.",
  "Rotaya açıklama ekle","‘Ayağınıza dikkat edin’ yazısı kazının ilk kalıcı eseri oldu.",
  "Mahalle toplantısına katıl","Toplantıda herkes taşın korunmasını istedi. Kimse çukurun adresini üstlenmedi."],
 ["İspanya","Gölgenin açılışı","Yaz sıcağında beklenen gölgelik için tören var. Gölgelik, tören saati güneş öte yanda olduğu için tek kişiyi gölgelemiyor.",
  "Açılış saatini değiştir","Günün ilerleyen saatinde ilk kez gerçek gölgeye kurdele bağlandı.",
  "Gölgeyi gösteren fotoğraf iste","Fotoğrafçı boş kaldırıma şemsiye tutup resmi kayda geçirdi."],
 ["ABD","Toplantı otoparkı","Belediye, park yeri azlığı için toplantı yaptı. Katılanların yarısı park yeri bulamadığı için toplantıya yetişemedi.",
  "Uzaktan katılım öner","Bir sonraki toplantıda insanlar arabalarından bağlanarak ilk kez yeterli çoğunluğu sağladı.",
  "Arabayla gelenleri say","Tutanakta katılım düşük göründü. Otoparkın dışındaki kuyruk tutanağa girmedi."],
 ["BAE","Klimanın dışarı testi","Alışveriş merkezinin enerji raporunda iç ve dış sıcaklık karşılaştırılmış. Dış ölçüm de klimalı girişte alınmış.",
  "Sensörün yerini göster","Görevliler sensörü dışarı taşıyınca raporun başlığını değiştirmek zorunda kaldı.",
  "Ölçümü yeniden iste","İkinci ölçümde sensör güneşte ısındı. Raporun üzerindeki ‘ılıman koşullar’ satırı silindi."]
];
EV.push(...localSatireStories.map(([country,t,d,first,firstResult,second,secondResult])=>({
 a:[12,120],t,d,f:()=>S.home===country,
 c:[{t:first,m:firstResult,fx:{z:1}},{t:second,m:secondResult,fx:{m:1}}]
})));

EV.push({
 a:[18,120], t:"Gece sirenleri", adultOnly:true, once:true,
 f:()=>S.home==="Afganistan"&&(S.loc?.ctry||S.home)==="Afganistan"&&Math.random()<.08,
 d:"Gece mahallede sirenler çaldı. Yakınlarda patlamalar duyuluyor.",
 c:[
  {t:"Devam et",m:"Bombardımandan sağ çıktın, ama o gecenin korkusu kolay geçmedi.",fx:{m:-8},
   run:()=>{if(Math.random()<.15)die("Bombardımanda hayatını kaybetti.");}}
 ]
});

// Original career loops with short annual decisions.
const extraSpecialCareers=[
 {id:"actor",name:"Oyunculuk",icon:"🎬",skill:"z",entry:"Seçmeye gir",projects:["Reklam rolü","Dizi rolü","Film başrolü"]},
 {id:"model",name:"Modellik",icon:"📸",skill:"g",entry:"Ajans görüşmesine git",projects:["Katalog çekimi","Kampanya çekimi","Podyum işi"]},
 {id:"mafia",name:"Mafya",icon:"🕶️",skill:"z",entry:"Grupla tanış",projects:["Alt kademe görevi","Ekip sorumluluğu","Yönetim görevi"]},
 {id:"music",name:"Müzisyenlik",job:"Müzisyen",icon:"🎵",skill:"g",entry:"Müzik kariyerine başla",offer:"Şarkı veya konser",projects:["İlk tekliyi çıkar","Yerel konser ver","Albüm turnesine çık"],prep:["Solo çalış","Gruba katıl"],prepText:"Solo işlerde gelir daha yüksek. Grubun desteği başarı ihtimalini artırır."},
 {id:"space",name:"Astronotluk",job:"Astronot",icon:"🚀",skill:"z",entry:"Uzay eğitimine başvur",offer:"Uzay görevleri",projects:["Eğitim uçuşu","Yörünge deneyi","Uzun istasyon görevi"],prep:["Simülatör eğitimi","Bilim hazırlığı"],prepText:"Simülatör görev şansını, bilim hazırlığı ise araştırma ödemesini artırır."},
 {id:"director",name:"Film Yönetmenliği",job:"Film yönetmeni",icon:"🎞️",skill:"z",entry:"İlk senaryonu sun",offer:"Senaryo seç ve filmi çek",projects:["Kısa film","Bağımsız film","Uzun metraj"],prep:["Düşük bütçe","Yüksek bütçe"],prepText:"Yüksek bütçe gişe potansiyelini artırır ama çekim masrafı daha pahalıdır.",cost:25000},
 {id:"racing",name:"Yarışçılık",job:"Yarış pilotu",icon:"🏁",skill:"h",entry:"Pilot seçmesine gir",offer:"Yarışa katıl",projects:["Kulüp yarışı","Bölgesel yarış","Şampiyona"],prep:["Standart araç","Aracı geliştir"],prepText:"Geliştirme ücretlidir. Yarışta daha iyi derece şansı verir."},
 {id:"zoo",name:"Hayvanat Bahçesi",job:"Hayvanat bahçesi yöneticisi",icon:"🦒",skill:"z",entry:"Bahçeyi aç",offer:"Hayvan ve sergi seç",projects:["Kuş alanı","Sulak alan sergisi","Büyük memeliler alanı"],prep:["Standart bakım","Geniş bakım bütçesi"],prepText:"Geniş bakım bütçesi ziyaretçi memnuniyetini artırır, işletme giderini yükseltir.",cost:22000},
 {id:"agent",name:"Gizli Ajan Ajansı",job:"Ajan ajansı yöneticisi",icon:"🕵️",skill:"z",entry:"Ajansı kur",offer:"Kurgusal görev seç",projects:["Kayıp dosyayı bul","Müze tatbikatı","Sahte kimlikli oyuncuyu bul"],prep:["Küçük ekip","Uzman ekip"],prepText:"Uzman ekip koordinasyonu güçlendirir, her görevde ek maliyet getirir.",cost:12000}
];
const specialCareerCatalog=()=>[
 {ic:"🏛️",t:"Cumhurbaşkanlığı",d:"Aday ol ve seçime gir",f:openPresidency},
 ...extraSpecialCareers.map(c=>({ic:c.icon,t:c.name,d:"Kariyere başla ve teklifler al",f:()=>openExtraCareer(c)}))
];
spec=function(){pgOpen(()=>({title:"ÖZEL KARİYERLER",rows:specialCareerCatalog()}))};
if(specialCareerRow)specialCareerRow[3]=spec;

function openExtraCareer(c){
 const life=S;
 const message=(title,body)=>modal(title,body,[{t:"Kapat",p:1}]);
 const active=()=>S===life&&!S.dead&&S.job?.specialCareer?.id===c.id;
 pgOpen(()=>{
  if(S!==life||S.dead)return{title:c.name.toUpperCase(),rows:[]};
  const state=S.job?.specialCareer;
  if(!active())return{title:c.name.toUpperCase(),rows:[{ic:c.icon,t:c.entry,d:"18 yaş ve üzeri · Yılda bir deneme",f:()=>{
   if(S!==life||S.dead||S.age<18||S.jail>0||S.uni||S.job||S.biz)return message(c.name,"Başlamak için yetişkin, işsiz ve serbest olmalısın.");
   const attempts=S.specialCareerAttempts??={};
   if(attempts[c.id]===S.age)return message(c.name,"Bu yıl zaten başvurdun.");
   attempts[c.id]=S.age;
   if(Math.random()>=.25+cl(S[c.skill])/150)return message(c.name,"Bu yıl başvurun kabul edilmedi.");
   S.job={n:c.job||(c.id==="actor"?"Oyuncu":c.id==="model"?"Model":"Yeraltı grubu üyesi"),s:0,specialCareer:{id:c.id,experience:0}};
   S.perf=55;line(c.name+" kariyerine başladın.","good");render();drawOcc();pgDraw();
  }}]};
  const rank=Math.min(2,Math.floor(state.experience/3));
  const preparation=state.preparation||0;
  const enhanced=preparation===1;
  const cost=Math.round(((c.cost||0)*(enhanced?2:1)+(c.id==="racing"&&enhanced?18000:0))*wm());
  const teamBonus=(c.id==="music"&&enhanced)||(c.id==="space"&&!enhanced)||(enhanced&&["director","racing","zoo","agent"].includes(c.id));
  return{title:c.name.toUpperCase(),jobDetails:true,intro:'<div class="sports-stats"><p>Tamamlanan işler: '+state.experience+' · Seviye '+(rank+1)+'</p></div>',rows:[
   ...(c.prep?[{ic:"⚙️",t:"Hazırlık",d:c.prep[preparation],f:()=>modal(c.name,c.prepText,c.prep.map((label,index)=>({
    t:label,f:()=>{if(active()){state.preparation=index;render();pgDraw()}}
   })).concat([{t:"Vazgeç",p:1}]))}]:[]),
   {ic:"📋",t:c.offer||(c.id==="mafia"?"Görevleri incele":"Teklifleri incele"),d:"Yılda bir proje"+(cost?" · Maliyet "+TL(cost):""),f:()=>{
    if(!active()||state.workAge===S.age)return message(c.name,"Bu yıl yeni bir iş alamazsın.");
    modal("Gelen teklifler","İşi seç. Ücret ve deneyim sonuca bağlı.",c.projects.slice(0,rank+1).map((name,index)=>({
     t:name,sub:"Hazırlık masrafı: "+TL(cost+Math.round((6500+index*9500)*wm())),f:()=>{
      if(!active()||state.workAge===S.age)return;
      const projectCost=cost+Math.round((6500+index*9500)*wm());
      if(S.p<projectCost)return message(c.name,"Bu işin masrafını karşılayacak bakiyen yok.");
      state.workAge=S.age;S.p-=projectCost;
      if(c.id==="mafia"&&Math.random()<.07+index*.045){
       jailTerm(rnd(1,3),"Yeraltı görevi soruşturması");render();drawOcc();pgDraw();
       return message("Soruşturma","Mahkeme ceza verdi ve gruptaki görevin sona erdi.");
      }
      const success=Math.random()<.43+cl(S[c.skill])/210-index*.035+(teamBonus?.09:0);
      const payoutFactor=c.id==="music"&&enhanced?.85:c.id==="director"&&enhanced?1.45:c.id==="space"&&enhanced?1.15:1;
      const payout=Math.round((success?38000+index*36000:2500)*payoutFactor*wm());
      S.p+=payout;state.experience+=success?1:0;S.perf=cl(S.perf+(success?5:-4));
      if(success&&["actor","model","music","director","racing"].includes(c.id))changePublicity(2+index);
      const outcomes={
       music:["Dinleyiciler çalışmanı beğendi.","Beklediğin ilgiyi göremedin."],
       space:["Görev hedefini tamamladın.","Verilerin bir bölümü kullanılamadı. Görev erken sona erdi."],
       director:["Film gişede başarılı oldu.","Film beklenen gişeyi yapmadı."],
       racing:["Yarışı podyumda bitirdin.","Yarışı podyum dışında tamamladın."],
       zoo:["Sergi ilgi gördü ve bilet satışı arttı.","Sergi beklenen ziyaretçiyi çekmedi."],
       agent:["Ekibin tatbikat hedefini tamamladı.","Tatbikat süre dolmadan tamamlanamadı."]
      };
      const result=outcomes[c.id]?.[success?0:1]||(success?"İşi başarıyla tamamladın.":"İş beklediğin gibi gitmedi. Yalnızca temel ücret ödendi.");
      line(result+" "+TL(payout),success?"good":"bad");render();pgDraw();
      message(name,result+" Gelir: "+TL(payout)+" · Masraf: "+TL(projectCost)+" · Net: "+TL(payout-projectCost));
     }
    })).concat([{t:"Vazgeç",p:1}]));
   }},
   {ic:"🚪",t:"Kariyerden ayrıl",d:"Mevcut görevini bırak",f:()=>modal("Kariyerden ayrıl","Bu kariyeri bırakmak istiyor musun?",[
    {t:"Ayrıl",f:()=>{if(active()){S.job=null;render();drawOcc();pgDraw()}}},{t:"Vazgeç",p:1}
   ])}
  ]};
 });
}
const jobWorkBeforeExtraCareers=jobWork;
jobWork=function(){
 const career=extraSpecialCareers.find(c=>c.id===S.job?.specialCareer?.id);
 if(career){PG=[];return openExtraCareer(career)}
 return jobWorkBeforeExtraCareers();
};
const hasEmploymentBeforeExtraCareers=hasRegularEmployment;
hasRegularEmployment=function(){return !S.job?.specialCareer&&hasEmploymentBeforeExtraCareers()};

const tenantPlans=[
 {label:"Düzenli ödemeli kiracı",rate:.85,defaultChance:.025,damage:.04},
 {label:"Standart teklif",rate:1,defaultChance:.065,damage:.09},
 {label:"Yüksek kira teklifi",rate:1.2,defaultChance:.17,damage:.15}
];
function openTenantManagement(){
 const life=S;
 pgOpen(()=>({title:"KİRACI YÖNETİMİ",rows:S!==life?[]:syncPropertyUnits().map(unit=>({
  ic:"🔑",t:unit.name+" · #"+unit.id,
  d:unit.rented?(tenantPlans[unit.tenant]?.label||"Mevcut kiracı")+" · Yıllık "+TL(tenantRent(unit)):"Boş · Durum %"+unit.condition,
  f:()=>manageTenant(life,unit)
 }))}));
}
function tenantRent(unit){return Math.round(propertyRent(unit)*(tenantPlans[unit.tenant]?.rate||1))}
function manageTenant(life,unit){
 const valid=()=>S===life&&!S.dead&&syncPropertyUnits().includes(unit);
 if(!valid())return;
 if(unit.rented)return modal("Kiracın","Yıllık kira: "+TL(tenantRent(unit)),[
  {t:"Kira sözleşmesini bitir",f:()=>{if(valid()){unit.rented=false;delete unit.tenant;updatePropertyRentFlags();line("Kira sözleşmesi sona erdi.");render();pgDraw()}}},
  {t:"Kapat",p:1}
 ]);
 if(unit.condition<30)return modal("Kiraya ver","Aday kabul etmeden önce evi restore et.",[{t:"Kapat",p:1}]);
 modal("Kiracı seç","Yüksek kira teklifinde ödeme ve bakım riski artıyor.",tenantPlans.map((plan,index)=>({
  t:plan.label,sub:"Yıllık "+TL(Math.round(propertyRent(unit)*plan.rate)),f:()=>{
   if(!valid()||unit.rented||unit.condition<30)return;
   unit.tenant=index;unit.rented=true;updatePropertyRentFlags();line(unit.name+" için yeni kiracıyla anlaştın.","good");render();pgDraw();
  }
 })).concat([{t:"Vazgeç",p:1}]));
}
collectPropertyRent=function(){
 if(!S||S.propertyRentAge===S.age)return 0;
 S.propertyRentAge=S.age;
 let sum=0;
 for(const unit of syncPropertyUnits()){
  if(!unit.rented){delete unit.tenant;continue}
  const plan=tenantPlans[unit.tenant]||tenantPlans[1];
  if(Math.random()<plan.defaultChance){line(unit.name+" kiracısı bu yıl ödeme yapmadı.","bad");continue}
  if(Math.random()<plan.damage){unit.condition=Math.max(5,unit.condition-rnd(8,18));line(unit.name+" bakım gerektiriyor.","bad")}
  sum+=tenantRent(unit);
 }
 return sum;
};
const pgOpenBeforeTenantManagement=pgOpen;
pgOpen=function(builder){
 return pgOpenBeforeTenantManagement(()=>{
  const page=builder();
  if(S&&!S.dead&&["VARLIKLAR","MÜLKLERİM","ASSETS","MY PROPERTIES"].includes(page.title)&&syncPropertyUnits().length){
   page.rows.push({ic:"🔑",t:"Kiracı yönetimi",d:"Kiracı seç, sözleşmeleri ve kira gelirini gör",f:openTenantManagement});
  }
  return page;
 });
};

function openPrisonActivities(){
 const life=S;
 const available=()=>S===life&&!S.dead&&S.jail>0;
 if(!available())return;
 pgOpen(()=>{
  if(!available())return{title:"HAPİSHANE",rows:[]};
  const prison=S.prisonActivities??={bond:40,used:{}};
  const activity=(ic,t,d,key,act)=>({
   ic,t,d:prison.used[key]===S.age?"Bu yıl tamamlandı":d,
   disabled:prison.used[key]===S.age,
   f:()=>{
    if(!available()||prison.used[key]===S.age)return;
    prison.used[key]=S.age;
    const result=act();
    line(result,"good");render();pgDraw();
    modal(t,result,[{t:"Kapat",p:1}]);
   }
  });
  return{title:"HAPİSHANE",intro:'<div class="sports-stats"><b>Kalan ceza: '+S.jail+' yıl</b><p>Koğuş ilişkileri: %'+prison.bond+'</p></div>',rows:[
   activity("🧰","Atölyede çalış","Küçük ücret kazan · Yorucu","work",()=>{
    const fee=Math.round(4500*wm());S.p+=fee;apply({h:-2});
    return "Atölyede çalışıp "+TL(fee)+" kazandın.";
   }),
   activity("📚","Derse katıl","Zekâyı geliştir","study",()=>{
    apply({z:3});return "Kütüphane dersinde yeni konular öğrendin.";
   }),
   activity("💬","Koğuşta sohbet et","Diğer mahkûmlarla bağ kur","social",()=>{
    const wentWell=Math.random()<.65+prison.bond/400;
    prison.bond=cl(prison.bond+(wentWell?7:-4));apply({m:wentWell?3:-1});
    return wentWell?"Koğuşta ortak bir konu bulup sohbet ettiniz.":"Sohbet gerildi. Konuyu uzatmadan odana döndün.";
   }),
   activity("🏃","Avluda egzersiz yap","Sağlığını destekle","exercise",()=>{
    apply({h:3,m:1});return "Avluda yürüyüp egzersiz yaptın.";
   })
  ]};
 });
}
const activitiesBeforePrison=openActs;
openActs=function(){
 if(S&&!S.dead&&S.jail>0){PG=[];return openPrisonActivities()}
 return activitiesBeforePrison();
};
$("act").onclick=openActs;

function openLifeCult(){
 const life=S;
 const active=()=>S===life&&!S.dead&&!(S.jail>0);
 const refresh=()=>{render();pgDraw()};
 const eligible=()=>active()&&S.age>=18;
 const respond=(title,text)=>modal(title,text,[{t:"Kapat",p:1}]);
 pgOpen(()=>{
  if(!active())return{title:"TARİKAT",rows:[]};
  const group=S.lifeCult;
  if(!group){
   const inherited=S.pendingLifeCult;
   return {title:"TARİKAT",rows:inherited?[
    {ic:"🗝️",t:"Yönetimi devral",d:inherited.members+" üye · "+inherited.generation+". nesil",f:()=>{
     if(!eligible()||S.pendingLifeCult!==inherited)return respond("Devir","Yönetimi devralmak için 18 yaşını doldurmalısın.");
     S.lifeCult=inherited;delete S.pendingLifeCult;line("Ailenden kalan tarikatı devraldın.","gold");refresh();
    }},
    {ic:"🚪",t:"Devri reddet",d:"Topluluk kendi yönetimini seçer",f:()=>modal("Devri reddet","Yönetimi topluluğa bırakmak istiyor musun?",[
     {t:"Reddet",f:()=>{if(eligible()&&S.pendingLifeCult===inherited){delete S.pendingLifeCult;refresh()}}},
     {t:"Vazgeç",p:1}
    ])}
   ]:[{ic:"🕯️",t:"Tarikat kur",d:"Kurgusal topluluk · 18 yaş ve üzeri",f:()=>{
    if(!eligible())return respond("Tarikat","Topluluğu kurmak için 18 yaşını doldurmalısın.");
    if(!S.lifeCult&&!S.pendingLifeCult){S.lifeCult={generation:1,members:3,morale:55,fee:0,treasury:0,actions:{}};line("Üç üyeyle küçük bir topluluk kurdun.","gold");refresh()}
   }}]};
  }
  const valid=()=>eligible()&&S.lifeCult===group;
  const action=(ic,t,d,key,applyAction)=>({ic,t,d,disabled:group.actions[key]===S.age,f:()=>{
   if(!valid()||group.actions[key]===S.age)return;
   group.actions[key]=S.age;const result=applyAction();
   line(result,"good");refresh();respond(t,result);
  }});
  return {title:"TARİKAT",intro:'<div class="sports-stats"><b>'+group.generation+'. nesil · '+group.members+' üye</b><p>Moral %'+group.morale+' · Kasa '+TL(group.treasury)+'</p></div>',rows:[
   action("📣","Tanışma toplantısı yap","Yeni üyeler katılabilir","invite",()=>{
    const joined=rnd(0,Math.max(1,Math.round(group.morale/16)));
    group.members+=joined;return joined?joined+" kişi topluluğa katıldı.":"Bu toplantıda yeni üye çıkmadı.";
   }),
   action("🗣️","Üye toplantısı yap","Üye moralini yükselt","meeting",()=>{
    group.morale=cl(group.morale+8);return "Üyelerin görüşlerini dinledin. Topluluğun morali yükseldi.";
   }),
   {ic:"🧾",t:"Aidatı ayarla",d:"Üye başına yıllık "+TL(group.fee),f:()=>modal("Yıllık aidat","Yüksek aidat kasayı büyütür ama bazı üyeler ayrılabilir.",[0,500,1500].map(fee=>({
    t:TL(fee),f:()=>{if(valid()){group.fee=fee;refresh()}}
   })).concat([{t:"Vazgeç",p:1}]))}
  ]};
 });
}
spec=function(){
 pgOpen(()=>({title:"ÖZEL KARİYERLER",rows:[
  ...specialCareerCatalog(),
  {ic:"🕯️",t:"Tarikat",d:S.pendingLifeCult?"Aileden kalan yönetim teklifi":"Topluluğu kur ve yönet",f:openLifeCult}
 ]}));
};
if(specialCareerRow)specialCareerRow[3]=spec;

const nextYearBeforeLifeCult=nextYear;
nextYear=function(){
 const life=S,age=S?.age,result=nextYearBeforeLifeCult();
 if(S!==life||!S||S.dead||S.age<=age||!S.lifeCult)return result;
 const group=S.lifeCult;
 const pressure=group.fee===1500?6:group.fee===500?2:0;
 group.morale=cl(group.morale-pressure);
 const departures=group.morale<40?Math.min(group.members,Math.max(1,Math.floor(group.members*.12))):0;
 group.members-=departures;
 group.treasury+=group.members*group.fee;
 if(departures)line(departures+" üye topluluktan ayrıldı.","bad");
 if(group.fee)line("Topluluk kasasına yıllık "+TL(group.members*group.fee)+" aidat girdi.","gold");
 render();pgDraw();return result;
};
$("next").onclick=nextYear;
const continueBeforeLifeCult=contAs;
contAs=function(child){
 const life=S,group=life?.lifeCult||life?.pendingLifeCult;
 const result=continueBeforeLifeCult(child);
 if(S!==life&&group){
  S.pendingLifeCult={...group,generation:group.generation+1,actions:{}};
  line("Ailenden kalan tarikatın yönetim teklifi Özel Kariyerler menüsünde.","gold");
  render();
 }
 return result;
};

function openDeveloperMenu(){
 if(!S||S.dead)return;
 const life=S;
 const edit=(title,current,min,max,save)=>{
  modal(title,"Bir sayı gir.",[{t:"Uygula",p:1,f:()=>{
   const value=input.valueAsNumber;
   if(S!==life||S.dead||!Number.isInteger(value)||value<min||value>max)return;
   save(value);render();pgDraw();
  }},{t:"Vazgeç"}]);
  const input=document.createElement("input");
  input.type="number";input.min=min;input.max=max;input.value=current;
  input.setAttribute("aria-label",title);
  $("sheet").querySelector("p").after(input);
 };
 pgOpen(()=>({title:"DEV MENÜSÜ",rows:[
  {ic:"⏳",t:"Yaş",d:String(S.age),f:()=>edit("Yaş",S.age,0,120,v=>{S.age=v})},
  {ic:"💰",t:"Bakiye",d:TL(S.p),f:()=>edit("Bakiye",S.p,-1000000000,1000000000,v=>{S.p=v})},
  {ic:"⚖️",t:"Onur",d:honorScore()+"%",f:()=>edit("Onur",honorScore(),0,100,v=>{S.honor=v})},
  {ic:"🌍",t:"Ülke değiştir",d:S.home,f:()=>pgOpen(()=>({title:"TEST ÜLKESİ",rows:Object.entries(CD).map(([country,data])=>({
   ic:data.flag,t:country,d:data.cities[0],f:()=>{
    if(S!==life||S.dead)return;
    HOME=country;S.home=country;S.city=data.cities[0];S.loc={city:S.city,ctry:country};render();PG.pop();pgDraw();
   }
  }))}))},
  {ic:"🧪",t:"Olay tetikle",d:"Yaşa ve duruma uygun olaylar",f:()=>pgOpen(()=>({title:"TEST OLAYLARI",rows:[...new Map(EV.filter(e=>eventAllowedForAge(e,S.age)&&S.age>=e.a[0]&&S.age<=e.a[1]&&(!TRO.includes(e.t)||S.home==="Türkiye")&&(!e.f||e.f())).map(e=>[e.t,e])).values()].map(e=>({
   ic:"📋",t:e.t,d:"Olayı aç",f:()=>{if(S===life&&!S.dead)choose(e)}
  }))}))},
  {ic:"🏛️",t:"Cumhurbaşkanlığı",d:"Adaylık ekranını aç",f:openPresidency},
  {ic:"📖",t:"Hayat Özeti",d:"Test önizlemesi",f:()=>{
   showLifeSummary([{t:"Kapat",p:1}]);
   const hero=$("sheet").querySelector(".life-summary-hero small");
   if(hero)hero.textContent=S.age+" yaş · Test önizlemesi";
  }}
 ]}));
}
const drawMenuBeforeDeveloperTools=drawMenu;
drawMenu=function(){
 const result=drawMenuBeforeDeveloperTools();
 if(mv!=="settings")return result;
 const list=$("mnu").querySelector(".ol");
 if(!list)return result;
 const button=document.createElement("button");
 button.type="button";
 button.className="row";
 button.innerHTML='<span class="ic">🧪</span><span class="tx"><b>Dev Menüsü</b><small>Test araçlarını aç</small></span><span class="ch">›</span>';
 button.onclick=()=>{
  if(!S||S.dead)return;
  $("mnu").classList.remove("on");
  PG=[];openDeveloperMenu();
 };
 list.appendChild(button);
 return result;
};

/* Friend circles and household debt. */
function circleMembers(){
 return S.people.filter(person=>!person.dead&&/arkadaş/i.test(person.role)&&!/kardeş/i.test(person.role));
}
function updateFriendCircle(){
 const circle=S.friendCircle??={bond:60,lastAge:S.age};
 const members=circleMembers();
 if(circle.conflict){
  const conflict=circle.conflict;
  if(!conflict.ids.every(id=>members.some(person=>person.id===id)))delete circle.conflict;
  else if(S.age>conflict.age+1){
   circle.bond=cl(circle.bond-8);
   delete circle.conflict;
   line("Arkadaş grubundaki anlaşmazlık çözülmeden kapandı.","bad");
  }
 }
 if(members.length<3||circle.conflict||S.age-circle.lastAge<3||Math.random()>.32)return;
 const first=R(members),second=R(members.filter(person=>person!==first));
 circle.conflict={ids:[first.id,second.id],age:S.age,topic:R(["planların son anda iptal edilmesi","ortak masrafın paylaşılması","özel bir mesajın başkasına anlatılması"])};
 circle.lastAge=S.age;
 line(first.n+" ile "+second.n+" tartıştı. Arkadaş grubunda bir karar bekleniyor.","bad");
}
function openFriendCircle(){
 const life=S;
 const circle=S.friendCircle??={bond:60,lastAge:S.age};
 pgOpen(()=>{
  const members=circleMembers(),conflict=circle.conflict;
  const [first,second]=conflict?.ids.map(id=>members.find(person=>person.id===id))||[];
  const rows=[{ic:"👥",t:"Grup uyumu %"+circle.bond,d:members.length+" arkadaş · Grup kararları diğer arkadaşlarla bağını da etkiler",disabled:true}];
  if(first&&second)rows.push({
   ic:"💬",t:esc(first.n)+" ve "+esc(second.n)+" tartışıyor",d:conflict.topic,
   f:()=>{
    const decide=choice=>{
     if(S!==life||S.dead||S.jail>0||circle.conflict!==conflict||!circleMembers().includes(first)||!circleMembers().includes(second))return;
     delete circle.conflict;
     if(choice==="mediate"){
      const success=Math.random()<.35+circle.bond/250+(first.b+second.b)/1000;
      first.b=cl(first.b+(success?6:-3));second.b=cl(second.b+(success?6:-3));
      circle.bond=cl(circle.bond+(success?14:-5));
      line(success?"Arkadaşların ortak bir çözüm buldu.":"Arabuluculuk işe yaramadı.",success?"good":"bad");
     }else if(choice==="neutral"){
      first.b=cl(first.b-2);second.b=cl(second.b-2);circle.bond=cl(circle.bond-5);
      line("Tarafsız kaldın. Grupta gerginlik devam ediyor.");
     }else{
      const other=choice===first?second:first;
      choice.b=cl(choice.b+12);other.b=cl(other.b-15);circle.bond=cl(circle.bond-10);
      for(const friend of circleMembers())if(friend!==first&&friend!==second)friend.b=cl(friend.b-3);
      line(choice.n+" tarafını tuttun. "+other.n+" ve grubun geri kalanı sana biraz mesafe koydu.");
     }
     render();pgDraw();
    };
    modal("Arkadaş anlaşmazlığı",first.n+" ve "+second.n+" arasında tartışma çıktı. Konu: "+conflict.topic+".",[
     {t:"Aralarını yap",f:()=>decide("mediate")},{t:first.n+" tarafını tut",f:()=>decide(first)},
     {t:second.n+" tarafını tut",f:()=>decide(second)},{t:"Tarafsız kal",f:()=>decide("neutral")},...OK
    ]);
   }
  });
  else rows.push({ic:"🤝",t:"Açık anlaşmazlık yok",d:members.length<3?"Anlaşmazlık çıkması için en az üç arkadaş gerekiyor.":"Yeni anlaşmazlıklar yaş ilerledikçe ortaya çıkabilir.",disabled:true});
  return {title:"ARKADAŞ GRUBU",rows};
 });
}
const drawRelBeforeFriendCircle=drawRel;
drawRel=function(){
 drawRelBeforeFriendCircle();
 if(!S||S.dead||!circleMembers().length)return;
 const button=document.createElement("button");
 button.type="button";button.className="row";
 button.textContent=S.friendCircle?.conflict?"👥 Arkadaş grubu · Anlaşmazlık var":"👥 Arkadaş grubu";
 button.onclick=()=>{$("rls").classList.remove("on");PG=[];openFriendCircle()};
 $("rls").querySelector(".ol")?.appendChild(button);
};

function creditState(){return S.credit??={score:65,loan:null,blockedUntil:0}}
function creditTerms(){
 const credit=creditState();
 const flow=financeCashflow(),available=Math.max(0,flow.annualIncome-flow.expenses*12);
 return {rate:.09+(100-credit.score)/500,limit:Math.floor(Math.min(available*1.6,flow.annualIncome*.65)/1000)*1000};
}
function creditInstallment(amount,rate,years){
 return Math.ceil(amount*rate/(1-(1+rate)**(-years)));
}
function creditPayment(amount){
 const credit=creditState(),loan=credit.loan;
 const paid=Math.min(amount,loan.balance);
 S.p-=paid;loan.balance-=paid;
 if(loan.balance<=0){credit.loan=null;line("Kredi borcu kapandı.","gold")}
 return paid;
}
function liquidateCreditAsset(){
 const unit=syncPropertyUnits().sort((a,b)=>propertyValue(a)-propertyValue(b))[0];
 if(unit){
  const proceeds=Math.round(propertyValue(unit)*.8);
  removeOneAsset(unit.name);
  S.propertyUnits=S.propertyUnits.filter(item=>item!==unit);
  delete S.rent?.[unit.name];updatePropertyRentFlags();
  updateHousingStatus();
  return {name:unit.name,proceeds};
 }
 const name=S.assets.find(asset=>!HOMES.includes(asset)&&ALLA.some(item=>item.n===asset&&item.c>0));
 if(name){
  removeOneAsset(name);
  return {name,proceeds:Math.round(ALLA.find(item=>item.n===name).c*.55)};
 }
 if(S.inv&&portVal()>0){
  const proceeds=Math.round(portVal());
  for(const key of Object.keys(S.inv)){S.inv[key]=0;if(S.cost)S.cost[key]=0}
  return {name:"Yatırım portföyü",proceeds};
 }
 return null;
}
function collectCreditAsset(){
 const asset=liquidateCreditAsset();
 if(!asset)return false;
 S.p+=asset.proceeds;
 const paid=creditPayment(asset.proceeds);
 line("Haciz: "+asset.name+" satıldı. Borca "+TL(paid)+" aktarıldı.","bad");
 return true;
}
function advanceCreditYear(){
 const credit=S.credit,loan=credit?.loan;
 if(!credit)return;
 if(!loan){credit.score=Math.min(100,credit.score+3);return}
 if(loan.lastAge>=S.age)return;
 loan.lastAge=S.age;
 loan.balance+=Math.round(loan.balance*(loan.rate+(loan.missed?.03:0)));
 const due=Math.min(loan.balance,loan.installment);
 if(S.p>=due){
  creditPayment(due);loan.missed=0;credit.score=cl(credit.score+4);
  line("Yıllık kredi taksiti: -"+TL(due));
  return;
 }
 loan.missed++;credit.score=cl(credit.score-12);
 line("Kredi taksiti ödenemedi · Gecikme "+loan.missed+" yıl.","bad");
 if(loan.missed>=2&&!collectCreditAsset())line("Hacze uygun varlık bulunamadı. Borç devam ediyor.","bad");
}
function openCreditDesk(){
 const life=S;
 const valid=()=>S===life&&!S.dead&&S.age>=18&&S.jail<=0;
 const refresh=()=>{render();pgDraw()};
 pgOpen(()=>{
  const credit=creditState(),loan=credit.loan;
  const rows=[{ic:"📊",t:"Kredi puanı "+credit.score+"/100",d:credit.blockedUntil>S.age?credit.blockedUntil+" yaşına kadar kredi başvurusu kapalı":"Ödemeler ve gecikmeler kredi puanını etkiler.",disabled:true}];
  if(!loan){
   const terms=creditTerms();
   rows.push({ic:"🏦",t:"Kredi başvurusu",d:"Tahmini limit "+TL(terms.limit)+" · Yıllık faiz %"+(terms.rate*100).toFixed(1),disabled:!valid()||credit.score<35||credit.blockedUntil>S.age||terms.limit<10000,f:()=>{
    const offers=[.5,1].map((fraction,index)=>{
     const amount=Math.floor(terms.limit*fraction/1000)*1000,years=index===0?3:5;
     const installment=creditInstallment(amount,terms.rate,years);
     return {t:TL(amount)+" · "+years+" yıl",sub:"Yıllık taksit "+TL(installment),f:()=>{
      if(!valid()||credit.loan||credit.score<35||credit.blockedUntil>S.age||creditTerms().limit<amount)return;
      credit.loan={balance:amount,rate:terms.rate,installment,missed:0,lastAge:S.age,restructured:false};
      S.p+=amount;line("Kredi hesabına "+TL(amount)+" yatırıldı.","gold");refresh();
     }};
    }).filter((offer,index)=>index!==0||terms.limit>=20000);
    modal("Kredi teklifleri","İlk taksit bir sonraki yaş ilerlemesinde alınır.",offers.concat(OK));
   }});
  }else{
   const isCurrent=()=>valid()&&credit.loan===loan;
   rows.push(
    {ic:"💳",t:"Kalan borç "+TL(loan.balance),d:"Yıllık taksit "+TL(loan.installment)+" · Gecikme "+loan.missed+" yıl",disabled:true},
    {ic:"💸",t:"Erken ödeme",d:"Bir taksit öde veya borcu kapat",f:()=>{
     const option=(label,amount)=>({t:label,sub:TL(amount),f:()=>{
      if(!isCurrent())return;
      if(S.p<Math.min(amount,loan.balance))return modal("Ödeme","Yeterli nakdin yok.",OK);
      const paid=creditPayment(amount);loan.missed=0;credit.score=cl(credit.score+2);line("Krediye "+TL(paid)+" erken ödeme yaptın.","gold");refresh();
     }});
     const options=loan.balance>loan.installment?[option("Bir taksit tutarında öde",loan.installment)]:[];
     modal("Erken ödeme","Erken ödeme kalan anaparayı düşürür.",[...options,option("Borcu kapat",loan.balance),...OK]);
    }},
    {ic:"🧾",t:"Yeniden yapılandır",d:loan.restructured?"Bu kredi zaten yapılandırıldı.":"Beş yıllık yeni taksit planı · %2 işlem bedeli",disabled:loan.restructured||!loan.missed,f:()=>{
     if(!isCurrent()||loan.restructured||!loan.missed)return;
     modal("Yeniden yapılandırma","İşlem bedeli borca eklenir. Yeni taksit "+TL(creditInstallment(Math.ceil(loan.balance*1.02),loan.rate,5))+".",[
      {t:"Yeni planı kabul et",f:()=>{
       if(!isCurrent()||loan.restructured||!loan.missed)return;
       loan.balance=Math.ceil(loan.balance*1.02);loan.installment=creditInstallment(loan.balance,loan.rate,5);
       loan.missed=0;loan.restructured=true;line("Kredin yeniden yapılandırıldı.");refresh();
      }},...OK
     ]);
    }},
    {ic:"⚖️",t:"İflas başvurusu",d:"En az iki gecikme · Nakit ve varlıklar borca gider · 5 yıl kredi kısıtı",disabled:loan.missed<2,f:()=>{
     if(!isCurrent()||loan.missed<2)return;
     modal("İflas başvurusu","Mevcut nakit ve satılabilir varlıklar borca aktarılır. Karşılanamayan kredi bakiyesi silinir ve kredi puanın düşer.",[
      {t:"İflası onayla",f:()=>{
       if(!isCurrent()||loan.missed<2)return;
       if(S.p>0)creditPayment(S.p);
       while(credit.loan&&collectCreditAsset()){ /* Apply proceeds until the loan closes or assets run out. */ }
       const discharged=credit.loan?.balance||0;
       credit.loan=null;credit.score=20;credit.blockedUntil=S.age+5;
       line("İflas tamamlandı. Silinen kredi borcu "+TL(discharged)+".","bad");refresh();
      }},...OK
     ]);
    }}
   );
  }
  return {title:"KREDİ VE BORÇLAR",rows};
 });
}
const pgOpenBeforeCreditDesk=pgOpen;
pgOpen=function(builder){
 return pgOpenBeforeCreditDesk(()=>{
  const page=builder();
  if(S.age>=18&&["FİNANS","FINANCE"].includes(page.title))page.rows.push({
   ic:"🏦",t:"Kredi ve borçlar",d:S.credit?.loan?"Kalan borç "+TL(S.credit.loan.balance):"Kredi teklifleri ve kredi puanı",f:openCreditDesk
  });
  return page;
 });
};
const nextYearBeforeCirclesAndCredit=nextYear;
nextYear=function(){
 const life=S,age=S?.age,jailed=S?.jail>0,result=nextYearBeforeCirclesAndCredit();
 if(S!==life||!S||S.dead||S.age<=age)return result;
 advanceCreditYear();
 if(!jailed&&circleMembers().length>=3)updateFriendCircle();
 render();pgDraw();return result;
};
$("next").onclick=nextYear;
