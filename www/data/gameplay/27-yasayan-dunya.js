// Kayıtlar kişiye, şirkete ve mülk birimine bağlıdır.
function lifeFriend(q){
 return !!q&&!q.dead&&!q.enemy&&q!==S.partner&&!(q.id!=null&&q.id===S.partner?.from)&&
  (q.friend===true||/^(Arkadaş|En yakın arkadaş)$/i.test(q.role));
}
function friendYear(){
 if(S.socialTick===S.age)return;
 S.socialTick=S.age;
 const news=[],needs=[];
 for(const q of S.people||[]){
  if(!lifeFriend(q))continue;
  if(S.age>=12&&q.pa>=12)observeFriend(q);
  if(q.pa<18)continue;
  const f=q.friendStoryData??={wealth:1,history:[]};
  if(f.request?.age<S.age)delete f.request;
  const roll=Math.random();
  let msg='';
  if(!f.spouse&&roll<.085){
   f.spouse=FN(Math.random()<.5)+' '+SN();msg=f.spouse+' ile evlendi.';
  }else if(f.spouse&&roll<.028){
   msg=f.spouse+' ile boşandı.';delete f.spouse;
  }else if(roll>=.09&&roll<.19&&f.wealth<3){
   f.wealth++;msg=f.wealth===3?'Şirketini sattı ve zengin oldu.':'İyi bir işe girip birikim yaptı.';
  }else if(roll>=.19&&roll<(.19+(S.downturn?.age===S.age ? .18 : .055))&&f.wealth>0){
   f.wealth--;msg=f.wealth?'Birikiminin bir kısmını kaybetti.':'İşini kaybetti ve geçim sıkıntısına düştü.';
  }
  if(msg){f.history.unshift(q.pa+' yaş · '+msg);f.history.length=Math.min(4,f.history.length);news.push(q.n+' (arkadaşın) '+msg)}
  if(!q.friendPattern?.distance&&f.wealth===0&&q.b>=30&&S.age>=18&&!S.jail&&S.age-(f.asked??-10)>=4)needs.push(q);
 }
 if(needs.length&&Math.random()<.45){
  const q=R(needs),f=q.friendStoryData;
  f.asked=S.age;f.request={age:S.age,cost:Math.max(1,Math.round(rnd(2,8)*1000*wm()))};
  line(q.n+' (arkadaşın) taşınma masrafları için yardım istedi. Bu yıl İlişkilerden yanıtlayabilirsin.');
 }else if(news.length)line(R(news));
}
function socialLifeRows(q){
 if(!q||q.dead)return [];
 if(q.heredity&&['Oğul','Kız'].includes(q.role)){
  const {g,z,risks}=q.heredity;
  return [{ic:'🧬',t:'Aileden gelen özellikler',d:'Görünüş %'+g+' · Zekâ %'+z+(risks.length?' · Yatkınlık: '+risks.map(id=>dget(id)?.n).join(', '):''),disabled:true}];
 }
 if(!lifeFriend(q)||q.pa<18)return [];
 const f=q.friendStoryData??={wealth:1,history:[]},a=f.request;
 const rows=[{ic:'🏡',t:(f.spouse?'Evli · '+f.spouse:'Bekâr')+' · '+['Geçim sıkıntısı','Geçiniyor','Varlıklı','Zengin'][f.wealth],d:f.history.join(' / ')||'Henüz önemli bir gelişme yok.',disabled:true}];
 if(!a||a.age!==S.age||S.jail)return rows;
 function answer(mode){
  if(f.request!==a||S.age!==a.age||S.dead||S.jail||!S.people.includes(q)||!lifeFriend(q))return;
  if(mode===1&&S.p<a.cost)return;
  delete f.request;
  if(mode===1){S.p-=a.cost;f.wealth=1}
  if(mode===2)apply({m:-2});
  q.b=cl(q.b+[ -2,9,5 ][mode]);
  const note=['Yardım isteğini geri çevirdin.','Taşınmasına '+TL(a.cost)+' katkı yaptın.','Kolileri birlikte taşıdınız.'][mode];
  f.history.unshift(q.pa+' yaş · '+note);line(q.n+' · '+note);render();pgDraw();queueLifeSave();
 }
 rows.push({ic:'📦',t:'Taşınma masrafına destek ol',d:TL(a.cost),disabled:S.p<a.cost,f:()=>answer(1)},
 {ic:'💪',t:'Taşınmasına yardım et',d:'−2 mutluluk',f:()=>answer(2)},
 {ic:'💬',t:'Bu sefer olmaz de',d:'İsteği geri çevir',f:()=>answer(0)});
 return rows;
}
function birthTraits(child,parent){
 const trait=k=>cl(Math.round((S[k]+(Number.isFinite(parent[k])?parent[k]:rnd(30,90)))/2)+rnd(-10,10));
 const pool=new Set([...(S.familyRisks||[]),...(S.dis||[]).map(q=>q.id),...(parent.heredity?.risks||[])]);
 const risks=[...pool].filter(id=>['dia','tan','astim','migren','egzama','sedef','glokom','rhinitis','ibs'].includes(id)&&dget(id)&&Math.random()<.55);
 child.heredity={g:trait('g'),z:trait('z'),risks};
}
function successionKids(){
 return (S.people||[]).filter(q=>!q.dead&&q.id!=null&&['Oğul','Kız'].includes(q.role)&&q.pa>=16);
}
function familyDirector(b){
 return successionKids().find(q=>q.id===b.directorId&&q.pa>=18);
}
function familyBoard(b){
 pgOpen(()=>{
  if(S.biz!==b||S.dead)return {title:'AİLE ŞİRKETİ',rows:[]};
  const kids=successionKids(),manager=familyDirector(b),age=S.age;
  const rows=[{ic:'🏢',t:'Yönetici · '+(manager?.n||S.name),d:'16 yaşında eğitim başlar. 18 yaş ve iki yıllık eğitimle yönetim devredilebilir. Mülkiyet sende kalır.',disabled:true}];
  function change(id){
   if(S.biz!==b||S.age!==age||S.dead)return;
   const q=kids.find(k=>k.id===id);
   if(id!=null&&(!q||q.dead||q.pa<18||!(b.training?.[id]>=2)))return;
   b.directorId=id;
   line(b.n+' yönetimini '+(q?q.n+' devraldı.':'geri aldın.'),'gold');render();pgDraw();queueLifeSave();
  }
  if(manager)rows.push({ic:'🔑',t:'Yönetimi geri al',d:'Şirketi yeniden sen yönet',f:()=>change(null)});
  if(!kids.length)rows.push({ic:'🎓',t:'Henüz uygun çocuk yok',d:'Çocuğun 16 yaşına geldiğinde burada görünür.',disabled:true});
  for(const q of kids){
   const years=b.training?.[q.id]||0,fee=Math.max(1,Math.round(5000*wm()));
   if(years<3)rows.push({ic:'🎓',t:q.n+' · '+q.pa+' yaş · Eğit '+years+'/3',d:b.trainedAge===age?'Bu yıl eğitim verildi':TL(fee)+' · Yılda bir eğitim',disabled:b.trainedAge===age||S.p<fee,f:()=>{
    if(S.biz!==b||S.dead||q.dead||age!==S.age||b.trainedAge===age||S.p<fee||!successionKids().includes(q))return;
    b.trainedAge=age;b.training??={};b.training[q.id]=years+1;S.p-=fee;q.b=cl(q.b+3);
    line(q.n+' · '+['Müşteri ilişkileri','Bütçe yönetimi','Tedarik planlaması'][years]+' eğitimini tamamladı. −'+TL(fee));render();pgDraw();queueLifeSave();
   }});
   if(q!==manager&&years>=2)rows.push({ic:'💼',t:q.n+' yönetimi devralsın',d:q.pa<18?'18 yaşını bekle':'Eğitim '+years+'/3 · Şirketin geliri ve zararı sana ait',disabled:q.pa<18,f:()=>change(q.id)});
  }
  return {title:'AİLE ŞİRKETİ',rows};
 });
}
function directorYear(b){
 if(b.directorId==null||b.directorAge===S.age)return;
 b.directorAge=S.age;
 const q=familyDirector(b);
 if(!q){delete b.directorId;line('Şirketin yönetimi tekrar sana geçti.');return}
 const years=b.training[q.id],bad=Math.random()<(years===3 ? .09:.19);
 b.mod??={};b.mod.rev=(b.mod.rev||0)+(bad?-.08:years===3 ? .06:.04);
 if(bad)line(q.n+' (şirket yöneticisi) sipariş tahminini tutturamadı. Satışlar olumsuz etkilendi.','bad');
}

function economicShock(){
 if(S.age<18||S.shockTick===S.age)return;
 S.shockTick=S.age;
 const country=S.home||'Türkiye',old=S.bubble;
 if(old&&S.age>=old.end){
  countryEconomy(old.country).housingPrices*=.76;
  line(old.country+' konut balonu patladı. Konut fiyatları %24 geriledi.','bad');
  delete S.bubble;S.shockAge=S.age;return;
 }
 if(old||S.age-(S.shockAge??-10)<4||Math.random()>=.115)return;
 S.shockAge=S.age;
 const kind=R(['jobs','stocks','homes']);
 if(kind==='homes'){
  housingPriceIndex(country);countryEconomy(country).housingPrices*=1.25;
  S.bubble={country,end:S.age+rnd(2,4)};
  line(country+' konut piyasasında fiyatlar %25 sıçradı. Uzmanlar balon uyarısı yaptı.');return;
 }
 if(kind==='stocks'){
  S.stockCrash={age:S.age,drop:rnd(22,39)};
  line('Borsada panik satışları başladı. Hisseler sert düşüyor.','bad');return;
 }
 S.downturn={age:S.age};
 S.eco=Math.min(.78,S.eco||1);
 line('İşsizlik arttı. Şirketler kadrolarını daraltıyor.','bad');
 if(S.job&&!S.jail&&!S.job.mil&&!S.job.sport&&!S.job.special&&!S.job.athlete&&Math.random()<(S.perf>=70 ? .08 :.23)){
  line(S.job.n+' pozisyonun kapatıldı. İşini kaybettin.','bad');
  markEmploymentExit('dismissed');S.job=null;S.cw=[];apply({m:-6});
 }
}
function rentalFile(u){
 return u.leaseHistory??={name:FN(Math.random()<.5)+' '+SN(),years:0,good:0,owed:0,damage:0};
}
function tenantSummary(u){
 const t=rentalFile(u);
 return t.name+' · '+t.years+' yıl · '+t.good+' yıl üst üste sorunsuz · Birikmiş borç '+TL(t.owed)+' · Hasar '+t.damage+' kez'+(t.repairCredit?' · Tamir alacağı '+TL(t.repairCredit):'')+(t.careThrough>t.years?' · Bakımlı':'');
}
function settleTenant(u){
 const t=rentalFile(u),plan=tenantPlans[u.tenant]||tenantPlans[1],rent=tenantRent(u);
 const tag=u.name+' #'+u.id+' · '+t.name;
 t.years++;
 const stable=t.good>=3 ? .5 :1;
 const missed=Math.random()<plan.defaultChance*stable+(S.downturn?.age===S.age ? .07 :0);
 const damage=Math.random()<plan.damage*stable*(t.careThrough>=t.years ? .5 : 1);
 let paid=missed?0:rent;
 if(missed){t.owed+=rent;line(tag+' kirayı ödeyemedi. Toplam borç '+TL(t.owed)+'.','bad')}
 else if(t.owed&&Math.random()<(t.plan ? .85 :.33)){
  const part=Math.min(t.owed,Math.ceil(rent*(t.plan ? .5 :1)));
  paid+=part;t.owed-=part;line(tag+' geçmiş borcundan '+TL(part)+' ödedi.','good');
  if(!t.owed)delete t.plan;
 }
 if(damage){
  const loss=Math.min(Math.max(0,u.condition-5),Math.random()<.15?rnd(28,44):rnd(7,16));
  u.condition-=loss;t.damage++;
  line(tag+' eve zarar verdi. Durum −'+loss+' puan.','bad');
 }
 t.good=missed||damage?0:t.good+1;
 if(t.good===3)line(tag+' üç yıldır sorunsuz. Ödeme ve hasar riski yarıya indi.','good');
 if(t.repairCredit&&paid>0){
  const credit=Math.min(paid,t.repairCredit);
  paid-=credit;t.repairCredit-=credit;line(tag+' tamir alacağı kiradan düşüldü. −'+TL(credit));
 }
 return paid;
}
