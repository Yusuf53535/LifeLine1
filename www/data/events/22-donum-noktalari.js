// Kayıtlarda yalnızca sahne kimliği, seçim ve yaş tutulur.
const LONG_MEMORIES={
 credit:['Kimin fikri?','Bilim fuarında arkadaşının maketi ödül aldı. Sunucu yanlışlıkla sadece senin adını okudu.',
 ['Mikrofonu paylaş','Ödülü birlikte aldınız. Fotoğrafta ikiniz de gözlerinizi kapatmışsınız.','Eski ekip','Fuardaki arkadaşın yıllar sonra bir atölye açtı. Açılış konuşmasını birlikte yapmanızı istiyor.','Birlikte sahneye çık','Bu kez ikiniz de fotoğrafta gözlerinizi açık tuttunuz.'],
 ['Alkışları kabul et','Gazeteye tek başına çıktın. Arkadaşın kupaya bile bakmadı.','Arşivden çıkan isim','Arkadaşın maketin ilk çizimlerini okulun mezunlar sayfasına koydu. Gazete senden açıklama istedi.','Emeğini teslim et','Gazete yıllar sonra düzeltme yayımladı. Arkadaşın ilk kez mesajına cevap verdi.']],
 radio:['Okul radyosu','Eski bir kasette okulun ilk radyo yayınını buldun. Arka yüzde müdürün komik bir ses denemesi var.',
 ['Kaseti arşive bırak','Kasete tarih atıp kütüphaneciye verdin.','Kayıp frekans','Okulun yıl dönümünde o kaydı buldular. İlk sunucu hâlâ mikrofona çıkmaktan çekiniyor.','Yayını birlikte sun','Eski sunucuyla bir saat sohbet ettin. Yayın bitince ikiniz de stüdyodan çıkmak istemediniz.'],
 ['Taklidi teneffüste çal','Müdürün “bir iki, bir iki” sözü okulun sloganı oldu.','Bir iki, bir iki','Emekli müdür o kaydın kopyasını arıyor. Meğer fonda annesinin sesi varmış.','Kaydı bulmasına yardım et','Arşivdeki uğultunun arasından bir kahkaha duyuldu. Müdür sana uzun uzun teşekkür etti.']],
 mural:['Boş duvar','Mahalle duvarına çizdiğin resmin son köşesi boş kaldı.',
 ['Mahalledekilere fırça ver','Duvar rengârenk el izleriyle doldu.','Yıkım kararı','Eski duvar yıkılacak. Çocukluğundaki küçük el izlerinin sahipleri son kez buluşuyor.','İzleri fotoğraflayıp paylaş','Albümde yıllardır görüşmeyen iki kardeş birbirini buldu.'],
 ['Kendi imzanı at','İmzan neredeyse resimden büyük oldu.','İmzan hâlâ orada','Bir kafe imzanı logosuna çevirmiş. Sahibi bunun eski bir marka olduğunu sanıyor.','Hikâyeyi anlat','Menünün ilk sayfasında artık duvarın gerçek hikâyesi yazıyor.']],
 seed:['Bahçedeki son ağaç','Okulun bahçesindeki dut ağacının yerine otopark yapılacak.',
 ['İmza topla','Otopark bir araç küçüldü. Ağaç kaldı.','Dut lekesi','Okulun yeni müdürü gölgesinde ders yapılan ağaca senin adını vermek istiyor.','Bir açık hava dersi ver','Dersin sonunda herkesin defterinde mor bir leke vardı.'],
 ['Bir dalını sakla','Dal evdeki saksıda kök saldı.','Geri dönen dal','Eski bahçeye yeniden ağaç dikilecek. Okul, dutun hâlâ sende olup olmadığını sordu.','Bir fidan gönder','Eski ağacın dalından yetişen fidan aynı köşeye dikildi.']],
 letter:['Geleceğe mektup','Öğretmenin yıllar sonra açılacak bir zarf dağıttı.',
 ['Hayalini yaz','Kâğıda küçük bir sahne çizdin.','Zarfın içindeki sahne','Mektubun eline ulaştı. Aynı gün mahalle tiyatrosu amatör oyuncu arıyor.','Seçmelere gir','Bir ağaç rolü aldın. En azından bu kez sahnedesin.'],
 ['En büyük korkunu yaz','“Bir gün herkes beni unutursa?” diye yazdın.','Unutulmadın','Zarfın arkasını sınıftaki herkes imzalamış. Bir telefon numarası hâlâ okunuyor.','Numarayı ara','Daha adını söylemeden sesini tanıdı.']]
};
const EARLY_MEMORIES={
 stageFear:['Donup kaldın','Şiirin ortasında bir dizeyi unuttun. Ön sıradakiler gülünce sesin çıkmadı.',
 'Öğretmenden yardım iste','İlk kelimeyi fısıldadı. Şiiri birlikte bitirdiniz.','Sahneden in','Bahçede tek başına şiirin tamamını hatırladın.',
 'Mikrofon sırası','Bir etkinliğin sunucusu hastalandı. Kalabalık karşısında o günü hatırladın.','Bir arkadaşınla sun','İlk cümlenin ardından sesin yerine geldi.','Kısa bir konuşma yap','Kâğıdı elinde tuttun ama bakmana gerek kalmadı.'],
 trust:['Sınıf grubunun dışında','Doğum günü fotoğraflarında sınıftaki herkesi gördün. Sana kimse haber vermemiş.',
 'Yakın birine anlat','Bir arkadaşın yanına gelip seni dinledi.','Belli etme','Bütün gün telefonuna bakıp durdun.',
 'Eksik davetiye','Bir buluşma planlanıyor. Mesaj sana yine en son geldi.','Davet edenle konuş','Grubun eski numarana yazdığını öğrendin.','Kendi buluşmanı planla','Küçük bir masada gerçekten istediğin insanlarla buluştun.'],
 moving:['Koliler arasında','Bir gecede taşınmanız gerekti. En sevdiğin eşyaların hangi kutuda olduğunu bile bilmiyorsun.',
 'Kutuları birlikte işaretle','Bir yetişkinle her kutuya küçük bir resim çizdin.','Bir çanta hazırla','En sevdiğin üç şeyi çantanda tuttun.',
 'Anahtar teslimi','Yakının taşınırken yardım istedi. Kapıdaki koliler seni o geceye götürdü.','Birlikte liste yap','Kutular yeni odalarına karışmadan ulaştı.','Önce önemli eşyaları ayır','İlk gece lazım olan her şey tek çantadaydı.'],
 pressure:['Kırmızı kalem','Çok çalıştığın sınavdan düşük not aldın. Kâğıdın bütün sınıfın önünde okundu.',
 'Birlikte gözden geçir','Bir arkadaşınla hangi soruda takıldığını buldun.','Defteri kapat','Notunu söylememek için gün boyu konuyu değiştirdin.',
 'Yeniden sınav','Bir kursun son aşamasında çalışmaların topluluk önünde değerlendirilecek.','Önceden prova iste','Birlikte prova yapınca hatanın nerede olduğunu gördün.','Yazılı yorum iste','Bu kez kâğıttaki notun yanında neyi iyi yaptığın da yazıyordu.'],
 loss:['Boş kalan sıra','En yakın sıra arkadaşın vedalaşamadan başka bir şehre gitmiş.',
 'Bir mektup gönder','İki hafta sonra renkli bir kart geldi.','Defterini sakla','Son sayfadaki ortak çiziminizi yıllarca sakladın.',
 'Veda günü','Sevdiğin biri başka bir ülkeye taşınıyor. Yine veda edememekten çekindin.','Bir veda gecesi düzenle','Aynı şakaya son kez değil, bir sonraki görüşmeye kadar güldünüz.','Bir anı defteri hazırla','Son sayfayı bir sonraki buluşma için boş bıraktınız.']
};
function turningBook(){
 return S.turningBook??={records:[],auditAge:-10};
}
function turnChoice(t,m,fx,run){return {t,m,fx,run}}
function turnEvent(t,d,c){return {t,d,c,a:[0,160],hideOdds:true}}
function memoryStart(early){
 const book=turningBook(),key=early?'early':'teen',data=early?EARLY_MEMORIES:LONG_MEMORIES;
 const id=R(Object.keys(data)),r=data[id];
 return turnEvent(r[0],r[1],[0,1].map(i=>{
  const [t,m]=early?r.slice(2+i*2):r[2+i];
  return turnChoice(t,m,early?{m:-2}:i?{m:2}:{z:1},()=>{
   book[key]={id,i,age:S.age,due:early?rnd(22,32):S.age+25};
   book.records.push({age:S.age,t:r[0],d:t});
  });
 }));
}
function memoryReturn(early){
 const book=turningBook(),item=early?book.early:book.teen;
 const r=(early?EARLY_MEMORIES:LONG_MEMORIES)[item.id];
 const [choice,,title,desc,action,result]=early?[r[2+item.i*2],null,r[6],r[7],r[8+item.i*2],r[9+item.i*2]]:r[2+item.i];
 const recap=item.age+' yaşında “'+choice+'” demiştin.';
 const options=early?[
  [action,result,{m:4},-7],
  ['Ne hissettiğini anlat','Seni dinleyen biriyle geçmişi konuşmak iyi geldi.',{m:2,z:1},-4],
  ['Bugün ara ver','Kendine zaman ayırdın. Bu kararı bugün vermek zorunda değilsin.',{h:2},-2]
 ]:[
  [action,result,{m:5},-3],
  ['Hikâyeyi yazıya dök','İlk kez o gün olanları başka birinin gözünden de düşündün.',{z:3},0],
  ['Geçmişte bırak','Bu defa bugünkü planlarına sadık kaldın.',{h:1,m:1},0]
 ];
 if(early&&item.support)options.push(['Güvendiğin kişiyi ara','Önceden konuştuğunuz planı birlikte uyguladınız.',{m:5},-10]);
 return turnEvent(title,recap+'\n\n'+desc,options.map(([t,m,fx,stress])=>turnChoice(t,m,fx,()=>{
  item.closed=true;
  const p=lifePlan();p.stress=cl(p.stress+stress+(early&&item.i===1&&!item.support?6:0));
  book.records.push({age:S.age,t:title,d:recap+' '+m});
  line('🦋 '+recap);
 })));
}
function crossroads(){
 const b=turningBook(),p=lifePlan(),partner=S.partner,options=[];
 function add(t,m,fx,run){
  options.push(turnChoice(t,m,fx,()=>{
   b.midlife=S.age;
   b.records.push({age:S.age,t:'Orta yaş krizi',d:t+' · '+m});
   run();
  }));
 }
 if(S.job&&hasRegularEmployment()&&!S.uni&&!S.job.mil&&!S.job.part){
  const jobs=countryJobListings().filter(j=>j.n!==(S.job.b0||S.job.n)&&j.n!==S.job.n&&j.n!=='Subay'&&!j.mil&&(j.z||0)<=S.z&&j.s>0);
  if(jobs.length){
   const job=R(jobs),salary=Math.round(job.s*wm());
   add('Meslek değiştir · '+job.n+' · '+TL(salary)+'/yıl','Yeni mesleğine başlangıç seviyesinden girdin.',{m:4},()=>{
    markEmploymentExit('resigned');S.job={...job,s:salary};S.cw=[];S.perf=50;
    delete S.unemployment;p.pace=1;p.stress=cl(p.stress+7);
   });
  }
 }
 const cost=Math.round(Math.min(S.p*.15,90000*wm()));
 if(cost>=5000*wm()){
  const trip=R(['Bir haftalık yelken turu','Dağ evinde bir hafta','Fotoğrafçılık kampı']);
  add(trip+' · '+TL(cost),'Bir haftalığına telefonunu kapattın. Dönüşte hesap özetin seni bekliyordu.',{p:-cost,m:7},()=>{p.stress=cl(p.stress-14)});
 }
 if(partner&&!partner.dead){
  add((S.married?'Eşin ':'Sevgilin ')+partner.n+' ile geleceğinizi konuş','İkiniz de uzun süredir ertelediğiniz konuları açtınız.',{},()=>{
   if(S.partner!==partner)return;
   const close=Math.random()<.35+partner.b/200;
   partner.b=cl(partner.b+(close?10:-9));apply({m:close?4:-3});
   line(close?'Birlikte yeni bir plan yaptınız.':'Gelecekten farklı şeyler istediğinizi fark ettiniz.');
  });
 }
 if(options.length<3)add('Çocukluk hayaline dön','Yarım kalan bir defteri açıp ilk hikâyeni tamamladın.',{z:2,m:3},()=>{
  p.skills[3]=cl((p.skills[3]||0)+6);line('Yazarlık becerin gelişti.');
 });
 add('Bir süre yavaşla','Kendine daha çok zaman ayırmaya karar verdin.',{h:2},()=>{
  p.stress=cl(p.stress-10);p.focus='rest';p.pace=0;line('Yıllık planın dinlenmeye, çalışma tempon düşük seviyeye geçti.');
 });
 return turnEvent('Orta yaş krizi',R(['Eski bir fotoğrafta bugünkü yaşını “çok uzak” diye tarif etmişsin. Bu hayatı hâlâ sen mi seçiyorsun?','Bir mezunlar buluşmasında herkes ne kadar mutlu olduğunu anlatıyor. Eve dönünce kendi hayatını sorguladın.','Takvimde gelecek beş yılın geçen beş yıla çok benzediğini fark ettin.']),options);
}
function reviewExposure(){
 const homes=syncPropertyUnits().reduce((v,u)=>v+propertyValue(u),0);
 const stocks=S.px&&S.inv?portVal():0;
 const firm=S.biz?Math.max(0,bizVal(S.biz)*(1-(S.biz.share||0))-(S.biz.loan||0)):0;
 const value=Math.max(0,Math.round(S.p+stocks+homes+firm));
 const scale=value/Math.max(1,1000000*wm());
 const chance=scale<1?0:Math.min(.24,.02+Math.log2(scale)*.035);
 return {value,chance,prepared:(S.turningBook?.preparedUntil??-1)>=S.age};
}
function reviewRow(){
 const info=reviewExposure(),b=turningBook();
 const ready=info.prepared;
 return planRow('🧾','Vergi dosyası · '+TL(info.value),
  'Nakit, portföy, konut ve şirket payı · '+(ready?b.preparedUntil+' yaşına kadar hazır':info.chance?'Belgeleri üç yıl için düzenle · +3 stres · Ceza riski düşer':'Denetim eşiğinin altında'),
  ready||!info.chance||S.jail?null:()=>{
   if(S.dead||S.jail||S.turningBook!==b||b.preparedUntil>=S.age)return;
   b.preparedUntil=S.age+3;lifePlan().stress=cl(lifePlan().stress+3);planRefresh();
  });
}
function taxReview(info){
 const b=turningBook(),rate=info.prepared ? .2 :.52;
 const fine=Math.max(1,Math.round(info.value*rnd(12,32)/1000));
 const fee=Math.min(Math.round(14000*wm()),Math.ceil(fine*.15));
 function reply(t,amount,odds,charge=0){
  return turnChoice(t,'Dosya incelendi.',{},()=>{
   b.auditAge=S.age;
   const loss=Math.random()<odds?amount:0;
   S.p-=loss+charge;
   if(charge)line('Uzman ücreti '+TL(charge)+'.');
   const msg=odds===1?'Uzlaşma ile dosya '+TL(loss)+' ödenerek kapandı.':loss?'Eksik kayıtlardan dolayı '+TL(loss)+' tahsil edildi.':'Dosya ek ödeme çıkmadan kapandı.';
   line(msg,loss?'bad':'good');
   b.records.push({age:S.age,t:'Vergi denetimi',d:t+' · '+msg});
  });
 }
 const advisor='Uzmanla incele · '+TL(fee);
 const choices=[reply(info.prepared?'Hazır belgeleri sun':'Kayıtları kendin incele',fine,rate)];
 if(S.p>=fee)choices.push(reply(advisor,Math.ceil(fine*.55),rate*.45,fee));
 choices.push(reply('Uzlaş · '+TL(Math.ceil(fine*.24)),Math.ceil(fine*.24),1));
 return turnEvent('Vergi denetimi','Denetime giren varlıkların toplamı '+TL(info.value)+'. '+(info.prepared?'Belgelerin düzenli.':'Bazı belgeler dağınık.')+' Olası ek ödeme en fazla '+TL(fine)+'.',choices);
}
// Geçmişten gelen sahneler bekler. Yeni teklifler aynı yıl ikinci pencere açmaz.
function longTermScene(gap){
 if(!S||S.dead||S.jail||gap<2)return null;
 const b=turningBook(),a=S.age;
 if(b.teen&&!b.teen.closed&&a>=b.teen.due)return memoryReturn(false);
 if(b.early&&!b.early.closed&&a>=b.early.due)return memoryReturn(true);
 if(!b.early&&a>=8&&a<=13&&Math.random()<.32)return memoryStart(true);
 if(!b.teen&&a>=15&&a<=17)return memoryStart(false);
 if(!b.midlife&&a>=38&&a<=53&&Math.random()<(lifePlan().stress>=60 ? .42 :.21))return crossroads();
 if(a>=18&&a-b.auditAge>=5){
  const info=reviewExposure();
  if(info.chance&&Math.random()<info.chance)return taxReview(info);
 }
 return null;
}
function openTurningBook(){
 pgOpen(()=>{
  const b=turningBook(),item=b.early;
  const rows=b.records.slice().reverse().map(r=>planRow('🦋',r.age+' yaş · '+r.t,r.d));
  if(item&&!item.closed&&!item.support)rows.unshift(planRow('💬','Güvendiğin biriyle konuş','Zor anını paylaş. İleride bu kişiden destek isteyebilirsin.',()=>{
   if(S.turningBook!==b||item.support||item.closed||S.dead||S.jail)return;
   item.support=true;lifePlan().stress=cl(lifePlan().stress-4);
   b.records.push({age:S.age,t:'Yanında biri var',d:'Geçmişini anlattın. Zorlandığında konuşmak için sözleştiniz.'});
   planRefresh();
  }));
  return {title:'DÖNÜM NOKTALARI',rows};
 });
}
