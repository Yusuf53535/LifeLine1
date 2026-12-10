




if(typeof promote==="function")promote=promoteCareer;

const renderBeforeCareerProgress=render;
render=function(){ensureCareerProgress();return renderBeforeCareerProgress()};
const nextYearBeforeCareerProgress=nextYear;
nextYear=function(){const life=S,job=S&&S.job,age=S&&S.age,result=nextYearBeforeCareerProgress();if(S===life&&S&&!S.dead&&S.age>age&&S.job===job){advanceCareerProgress();render()}return result};
$("next").onclick=nextYear;
const pgOpenBeforeCareerProgress=pgOpen;
pgOpen=function(builder){return pgOpenBeforeCareerProgress(()=>{
  const page=builder();if(!S||!S.job||!["İŞİM","MY JOB"].includes(page.title))return page;
  const c=ensureCareerProgress();if(!c)return page;
  const ladder=careerLadder(S.job),need=careerPromotionRequirements(),top=c.level>=ladder.length-1;
  const next=top?"En üst seviyedesin.":"Sonraki: "+ladder[c.level+1]+" · "+need.years+" yıl kıdem · Performans %"+need.performance+"+";
  page.intro+='<div class="row cur"><span class="ic">'+(S.job.mil?'🎖️':'📈')+'</span><span class="tx"><b>'+c.years+' yıl '+(S.job.mil?'hizmet':'deneyim')+'</b><small>Bu seviyede '+c.rankYears+' yıl · '+esc(next)+'</small></span></div>';
  page.rows=page.rows.filter(row=>!['Terfi iste','Ask for a promotion'].includes(row.t));
  if(!top)page.rows.unshift({ic:S.job.mil?"🎖️":"📈",t:S.job.mil?"Rütbe yükseltme talebi":"Terfi iste",d:next,f:()=>promoteCareer(false)});
  return page;
})};
const SOCIAL_PLATFORMS=[{id:"instagram",name:"Instalife",icon:"📸",followersLabel:"Takipçi",postsLabel:"Gönderi",verifyFollowers:10000,verifyPosts:5,description:"Fotoğraflarını paylaş, takipçi kazan."},{id:"tiktok",name:"TickLife",icon:"🎵",followersLabel:"Takipçi",postsLabel:"Video",verifyFollowers:25000,verifyPosts:8,description:"Kısa videolar paylaş, viral ol."},{id:"youtube",name:"TubeLife",icon:"▶️",followersLabel:"Abone",postsLabel:"Video",verifyFollowers:100000,verifyPosts:10,description:"Videolar oluştur, abonelerini artır."},{id:"lifefans",adult:true,noFollowing:true,name:"LifeFans",icon:"💎",followersLabel:"Abone",postsLabel:"Gönderi",verifyFollowers:1000,verifyPosts:5,description:"Abonelerine özel içerikler paylaş. · 18+"},{id:"lifehub",adult:true,noFollowing:true,name:"LifeHub",icon:"🌐",followersLabel:"Takipçi",postsLabel:"Video",verifyFollowers:5000,verifyPosts:8,description:"Yetişkinlere yönelik video platformu. · 18+"}];




function createSocialAccount(id,value=""){
  if(!socialAdultAccess(id))return modal("18+ platform", "Bu platformda hesap açmak için 18 yaşında olmalısın.",[{t:"Kapat",p:1}]);
  const platform=SOCIAL_PLATFORMS.find(p=>p.id===id),life=S;if(!platform||!S||S.dead)return;
  modal(platform.name+" hesabı aç","Hesabının adı ne olsun?",[{t:"Hesap aç",p:1,f:()=>{
    if(S!==life||S.dead)return;
    const name=$("social-account-name").value.trim();
    if(!name)return createSocialAccount(id);
    S.socialMedia=S.socialMedia||{};if(S.socialMedia[id])return openSocialAccount(id);
    S.socialMedia[id]={name,followers:0,following:0,posts:0,year:S.age,yearPosts:0};
    line(platform.name+" hesabını açtın: "+name,"good");render();pgDraw();openSocialAccount(id);
  }},{t:"Vazgeç"}]);
  const form=document.createElement("div");form.className="fm";
  const label=document.createElement("label");label.textContent="Hesap adı";
  const input=document.createElement("input");input.id="social-account-name";input.type="text";input.maxLength=30;input.placeholder="Hesabına bir isim ver";input.value=value;input.autocomplete="off";
  const error=document.createElement("small");error.textContent="1–30 karakter";
  form.append(label,input,error);$("sheet").querySelector("p").after(form);
  const button=$("sheet").querySelector("button");button.disabled=!input.value.trim();
  input.oninput=()=>{button.disabled=!input.value.trim()};input.onkeydown=e=>{if(e.key==="Enter"&&input.value.trim()){e.preventDefault();button.click()}};input.focus();
}

function viewSocialProfile(id){
  const account=S&&S.socialMedia&&S.socialMedia[id],platform=SOCIAL_PLATFORMS.find(p=>p.id===id);if(!account||!platform)return;
  const stats=[Number(account.posts||0).toLocaleString("tr-TR")+" "+platform.postsLabel.toLocaleLowerCase("tr-TR"),Number(account.followers||0).toLocaleString("tr-TR")+" "+platform.followersLabel.toLocaleLowerCase("tr-TR")];
  if(!platform.noFollowing)stats.push(Number(account.following||0).toLocaleString("tr-TR")+" takip edilen");
  modal(account.name||S.name,platform.name+" profilin\n\n"+stats.join("\n")+"\n\nBu yıl "+(account.yearPosts||0)+"/3 paylaşım",[{t:"Kapat",p:1}]);
}
document.addEventListener("click",e=>{const button=e.target.closest("[data-social-profile]");if(button)viewSocialProfile(button.dataset.socialProfile)});



function applySocialVerification(id){
  const life=S,account=S.socialMedia&&S.socialMedia[id],platform=SOCIAL_PLATFORMS.find(p=>p.id===id);if(!account||!platform||S.dead)return;
  if(account.verified)return modal("Mavi tik","Hesabın zaten doğrulanmış.",[{t:"Kapat",p:1}]);
  if(account.followers<platform.verifyFollowers||account.posts<platform.verifyPosts)return;
  if(account.verificationYear===S.age)return modal("Mavi tik","Bu yıl başvuru yaptın. Gelecek yıl yeniden deneyebilirsin.",[{t:"Kapat",p:1}]);
  modal("Mavi tik başvurusu",platform.name+" için "+platform.verifyFollowers.toLocaleString("tr-TR")+" "+platform.followersLabel.toLocaleLowerCase("tr-TR")+" ve "+platform.verifyPosts+" "+platform.postsLabel.toLocaleLowerCase("tr-TR")+" gerekiyor. Başvuru ücretsiz.",[{t:"Başvur",p:1,f:()=>{
    if(S!==life||S.dead||S.socialMedia[id]!==account||account.verified||account.verificationYear===S.age||account.followers<platform.verifyFollowers||account.posts<platform.verifyPosts)return;
    account.verificationYear=S.age;account.verified=true;
    const text="Başvurun onaylandı! "+platform.name+" hesabına mavi tik eklendi.";line(text,"good");render();pgDraw();modal("Mavi tik sonucu",text,[{t:"Kapat",p:1}]);
  }},{t:"Vazgeç"}]);
}



function setLifeFansSubscription(){
  const life=S,account=S.socialMedia&&S.socialMedia.lifefans;if(!account||S.dead||S.age<18)return;
  let selected=Math.min(500,Math.max(0,Math.round(lifeFansMonthlyFee(account))));
  modal("LifeFans abonelik ücreti","Aylık ücretini sürükleyerek belirle. Platform %20 komisyon alır; kalan gelir yıl geçince hesabına yatırılır. Yüksek ücret abone kazanmayı yavaşlatır.",[{t:"Kaydet",p:1,f:()=>{
    if(S!==life||S.dead||S.socialMedia.lifefans!==account)return;
    account.subscriptionFee=selected;render();pgDraw();modal("Abonelik ücreti",selected?"Aylık ücretin "+TL(selected)+" olarak belirlendi.":"Aboneliğin ücretsiz olarak belirlendi.",[{t:"Kapat",p:1}]);
  }},{t:"Vazgeç"}]);
  const box=document.createElement("div");box.className="subscription-slider";
  const label=document.createElement("label");label.htmlFor="lifefans-fee-slider";label.textContent="Aylık abonelik ücreti";
  const output=document.createElement("output");output.htmlFor="lifefans-fee-slider";output.className="subscription-slider-value";output.setAttribute("aria-live","polite");
  const slider=document.createElement("input");slider.type="range";slider.id="lifefans-fee-slider";slider.min="0";slider.max="500";slider.step="1";slider.value=String(selected);
  const limits=document.createElement("div");limits.className="subscription-slider-limits";limits.innerHTML="<span>Ücretsiz</span><span>"+TL(500)+" / ay</span>";
  const update=()=>{selected=Math.min(500,Math.max(0,Math.round(Number(slider.value)||0)));output.textContent=selected?TL(selected)+" / ay":"Ücretsiz";slider.setAttribute("aria-valuetext",output.textContent);slider.style.setProperty("--fee-progress",(selected/5)+"%")};
  slider.oninput=update;update();box.append(label,output,slider,limits);$("sheet").querySelector("p").after(box);
}

ASSETS.push({ic:"📱",t:"Sosyal Medya",d:"Hesaplarını ve takipçilerini yönet",social:1,items:[]});


const HOME_LAYOUTS={"1+1":.82,"2+1":1,"3+1":1.22,"4+1":1.48};
function homeType(name){
 if(/villa|yalı|köşk|konak/i.test(name))return "Villa / konak";
 if(/müstakil|köy|çiftlik|yazlık/i.test(name))return "Müstakil ev";
 if(/dubleks|penthouse/i.test(name))return "Dubleks daire";
 return "Apartman dairesi";
}
function defaultHomeLayout(name){
 return name==="Stüdyo daire"?"1+1":homeType(name)==="Apartman dairesi"?"2+1":"3+1";
}



function buyHomeCopy(name){
 const house=ALLA.find(asset=>asset.n===name),life=S;
 if(!house||!HOMES.includes(name))return;
 let bought=false;
 modal(name,homeType(name)+" · Oda planını seç.",Object.keys(HOME_LAYOUTS).filter(layout=>name!=="Stüdyo daire"||layout==="1+1").map(layout=>{
  const price=Math.round(propertyBasePrice({name,layout}));
  return {t:layout,sub:TL(price),f:()=>{
   if(bought||S!==life||S.dead)return;
   if(S.p<price)return modal("Ev satın al","Yeterli paran yok.",OK);
   const units=syncPropertyUnits();
   bought=true;S.p-=price;S.assets.push(name);
   units.push({id:++S.propertySequence,name,layout,condition:100,rented:false,location:housingLocation(LOC())});
   updatePropertyRentFlags();apply(house.fx);
   line(name+" · "+layout+" satın aldın. (-"+TL(price)+")","good");render();pgDraw();
  }};
 }).concat(OK));
}
const pgOpenBeforeHomeCopies=pgOpen;
pgOpen=function(builder){return pgOpenBeforeHomeCopies(()=>{
  const page=builder();
  const houseCategory=ASSETS.find(category=>category.items.some(item=>HOMES.includes(item.n)));
  if(houseCategory&&page.title===houseCategory.t.toUpperCase())page.rows.forEach(row=>{
    if(HOMES.includes(row.t)){const house=ALLA.find(a=>a.n===row.t);row.ic="🏠";row.ch="›";row.d=homeType(house.n)+" · "+TL(house.c)+" baz fiyat";row.f=()=>buyHomeCopy(row.t)}
  });
  return page;
})};
function homeIcon(name){
  const icons={"Köy evi":"🏡","Kırsal müstakil ev":"🌳","Stüdyo daire":"🏢","Daire":"🏙️","Bahçeli müstakil ev":"🌷","Dubleks":"🏘️","Rezidans dairesi":"🌆","Deniz manzaralı yazlık":"🏖️","Çiftlik evi":"🚜","Villa":"🏛️","Taş konak":"🏰","Penthouse":"🌃","Boğaz köşkü":"🌉","Yalı":"🌊"};return icons[name]||"🏠";
}



function updatePropertyRentFlags(){
  S.rent=S.rent||{};const units=syncPropertyUnits();
  [...new Set(units.map(u=>u.name))].forEach(name=>{if(units.filter(u=>u.name===name).every(u=>u.rented))S.rent[name]=1;else delete S.rent[name]});
}

openMyAssets=function(){
  pgOpen(()=>{
    const units=syncPropertyUnits(),others=S.assets.filter(n=>!HOMES.includes(n)),counts={};
    const total=units.reduce((sum,u)=>sum+propertyValue(u),0),rent=units.filter(u=>u.rented).reduce((sum,u)=>sum+propertyRent(u),0);
    const orderedUnits=units.map(unit=>({unit,number:counts[unit.name]=(counts[unit.name]||0)+1})).sort((a,b)=>propertyValue(b.unit)-propertyValue(a.unit));
    const rows=orderedUnits.map(({unit,number})=>{return{ic:homeIcon(unit.name),t:unit.name+" · "+number,d:propertyDescription(unit)+" · Durum %"+unit.condition+" · Değer "+TL(propertyValue(unit))+" · "+(unit.rented?"Kirada":"Boş"),f:()=>openPropertyUnit(unit.id)}});
    others.forEach(name=>{const x=ALLA.find(a=>a.n===name);if(x)rows.push({ic:"🚗",t:name,d:"Değer "+TL(x.c),f:()=>typeof openOwned==="function"?openOwned(name):null})});
    return{title:"MÜLKLERİM",intro:'<div class="row cur"><span class="ic">🗝️</span><span class="tx"><b>'+units.length+' ev</b><small>Evlerin satış değeri: '+TL(total)+' · Yıllık kira geliri: '+TL(rent)+'</small></span></div>',rows};
  });
};

const openOwnedBeforePropertyUnits=openOwned;
openOwned=function(name){
 if(!HOMES.includes(name))return openOwnedBeforePropertyUnits(name);
 const units=syncPropertyUnits().filter(unit=>unit.name===name);
 if(units.length===1)return openPropertyUnit(units[0].id);
 return pgOpen(()=>({title:name,rows:syncPropertyUnits().filter(unit=>unit.name===name).map((unit,index)=>({
  ic:homeIcon(name),t:name+" · "+(index+1),d:propertyDescription(unit)+" · "+(unit.rented?"Kirada":"Boş"),f:()=>openPropertyUnit(unit.id)
 }))}));
};
const pgOpenBeforePropertyUnits=pgOpen;
pgOpen=function(builder){return pgOpenBeforePropertyUnits(()=>{const page=builder();
  if(page.rows)page.rows.forEach(row=>{if(HOMES.includes(row.t))row.ic=homeIcon(row.t)});

  return page;
})};

const renderBeforeFameBar=render;
render=function(){
  const result=renderBeforeFameBar();
  if(!S)return result;
  const fame=overallFame();S.fame=fame;
  if(fame<=0&&!S.biz&&(!S.socialMedia||!Object.keys(S.socialMedia).length))return result;
  const row=document.createElement("div");row.className="sr fame";
  row.innerHTML='<em>Şöhret</em><u>⭐</u><div class="sb"><b style="width:'+fame+'%"></b><span>'+fame+'%</span></div>';
  $("bars").appendChild(row);return result;
};
const SOCIAL_POST_TYPES=[
 {id:"daily",name:"📸 Günlük hayat",risk:.15,boost:1},
 {id:"comedy",name:"😂 Eğlenceli paylaşım",risk:.22,boost:1.4},
 {id:"tutorial",name:"💡 Bilgilendirici içerik",risk:.12,boost:1.1},
 {id:"trend",name:"🔥 Trend / akım",risk:.28,boost:1.7},
 {id:"opinion",name:"💬 Tartışmalı yorum",risk:.45,boost:2}
];



function chooseSocialPost(id){
  if(!socialAdultAccess(id))return;
  const account=S.socialMedia&&S.socialMedia[id];if(!account||S.dead)return;
  if(account.year!==S.age){account.year=S.age;account.yearPosts=0}
  if(account.yearPosts>=3)return modal("İçerik paylaş","Bu yıl üç paylaşım yaptın. Gelecek yıl tekrar paylaşabilirsin.",[{t:"Kapat",p:1}]);
  modal("İçerik paylaş","Nasıl bir gönderi paylaşmak istiyorsun? Paylaşımına gelen tepkiye göre takipçi kazanabilir veya kaybedebilirsin.",socialPostTypes(id).map(type=>({t:type.name,f:()=>publishSocialPost(id,type.id)})).concat([{t:"Vazgeç"}]));
}
function publishSocialPost(id,typeId){
  const account=S.socialMedia&&S.socialMedia[id],type=socialPostTypes(id).find(t=>t.id===typeId),platform=SOCIAL_PLATFORMS.find(p=>p.id===id);
  if(!account||!type||!platform||S.dead||!socialAdultAccess(id))return;
  if(account.year!==S.age){account.year=S.age;account.yearPosts=0}
  if(account.yearPosts>=3)return chooseSocialPost(id);
  const privatePost=platform.adult&&((account.audience||(id==="lifefans"?"subscribers":"public"))!=="public");
  account.posts++;account.yearPosts++;
  const before=account.followers,negative=Math.random()<type.risk,viral=!negative&&Math.random()<.08;
  let delta=negative?-Math.max(1,Math.round(before*(.02+Math.random()*.06))):Math.round((rnd(30,180)*(1+(S.g+S.z)/200)+before*(.02+Math.random()*.06))*type.boost*(viral?4:1));
  if(privatePost&&delta>0)delta=Math.round(delta*.35);
  if(id==="lifefans"&&delta>0)delta=Math.round(delta*(lifeFansMonthlyFee(account)>0?GAME_BALANCE.paidFanAcquisition:1)/(1+lifeFansMonthlyFee(account)/100));
  account.followers=Math.max(0,before+delta);delta=account.followers-before;
  apply({m:delta<0?-2:1});
  const text=platform.name+" · "+type.name+"\n"+(viral?"Gönderin viral oldu! ":negative?"Paylaşımın beklediğin tepkiyi almadı. ":"Paylaşımın beğenildi. ")+(delta>0?delta.toLocaleString("tr-TR")+" "+platform.followersLabel.toLocaleLowerCase("tr-TR")+" kazandın.":delta<0?(-delta).toLocaleString("tr-TR")+" "+platform.followersLabel.toLocaleLowerCase("tr-TR")+" kaybettin.":platform.followersLabel+" sayın değişmedi.")+"\nToplam: "+account.followers.toLocaleString("tr-TR")+" "+platform.followersLabel.toLocaleLowerCase("tr-TR")+".";
  line(text.replace(/\n/g," "),delta<0?"bad":"good");render();pgDraw();modal("Paylaşım sonucu",text,[{t:"Kapat",p:1}]);maybeSocialSponsorship(id);
}
function maybeSocialSponsorship(id){
  const life=S,account=S.socialMedia&&S.socialMedia[id],platform=SOCIAL_PLATFORMS.find(p=>p.id===id);
  if(!account||!platform||S.dead||S.age<18||account.followers<1000||S.brandOfferYear===S.age)return;
  const chance=Math.min(.8,.2+Math.log10(account.followers/1000+1)*.18);if(Math.random()>=chance)return;
  S.brandOfferYear=S.age;
  const brand=R(["MaviRota Giyim","NovaTek","FreshUp","FitNova","Luna Bakım","PixelBox"]);
  const fee=Math.round(Math.min(100000,500+account.followers*(.025+Math.random()*.025))*(CD[S.home]||CD["Türkiye"]).w);
  const offer={brand,fee,year:S.age,status:"pending"};account.brandOffer=offer;
  queueResultNotice("Marka iş birliği",brand+", "+platform.name+" hesabında reklam paylaşman için "+TL(fee)+" teklif ediyor. Kabul ediyor musun?",[
    {t:"İş birliğini kabul et",p:1,f:()=>{
      if(S!==life||S.dead||!S.socialMedia||S.socialMedia[id]!==account||offer.status!=="pending")return;
      if(S.age!==offer.year){offer.status="expired";return modal("İş birliği","Bu teklifin süresi doldu.",[{t:"Kapat",p:1}])}
      offer.status="accepted";S.p+=fee;account.posts++;
      const text=brand+" iş birliğinden "+TL(fee)+" kazandın.";line(text,"gold");render();pgDraw();modal("İş birliği sonucu",text,[{t:"Kapat",p:1}]);
    }},
    {t:"Reddet",f:()=>{if(S!==life||offer.status!=="pending")return;offer.status="rejected";line(brand+" teklifini reddettin.");render()}}
  ]);
}
function advanceSocialMedia(){
  if(!S.socialMedia||S.dead||S.socialGrowthAge===S.age)return;
  S.socialGrowthAge=S.age;const messages=[];
  Object.entries(S.socialMedia).forEach(([id,account])=>{
    const active=account.year===S.age-1?(account.yearPosts||0):0;
    const before=account.followers;
    let gain=Math.round(rnd(2,10)+active*rnd(5,20)+account.followers*(active?.01+Math.random()*.03:.002+Math.random()*.008));
    if(id==="lifefans"){const fee=lifeFansMonthlyFee(account);gain=Math.round(gain*(fee>0?GAME_BALANCE.paidFanAcquisition:1)/(1+fee/100));if(fee>0)gain-=Math.round(account.followers*(GAME_BALANCE.fanChurn+Math.min(.20,fee/2500)))}
    account.followers=Math.max(0,account.followers+gain);gain=account.followers-before;account.year=S.age;account.yearPosts=0;
    const platform=SOCIAL_PLATFORMS.find(p=>p.id===id);messages.push((platform?platform.name:id)+": "+(gain>=0?"+":"")+gain.toLocaleString("tr-TR")+" "+(platform?platform.followersLabel.toLocaleLowerCase("tr-TR"):"takipçi")+" · Toplam "+account.followers.toLocaleString("tr-TR"));
    if(id==="lifefans"&&lifeFansMonthlyFee(account)>0&&S.age>=18){const income=Math.round(lifeFansAnnualRevenue(account,(before+account.followers)/2));S.p+=income;account.subscriptionIncome=income;messages.push("LifeFans abonelik geliri: +"+TL(income)+" (%20 komisyon sonrası)")}
  });
  if(messages.length){line("Sosyal medya: "+messages.join(" · "),"good");render()}
  Object.keys(S.socialMedia).forEach(maybeSocialSponsorship);
}
const nextYearBeforeSocialGrowth=nextYear;
nextYear=function(){const life=S,age=S&&S.age,result=nextYearBeforeSocialGrowth();if(S&&S===life&&!S.dead&&S.age>age){advanceSocialMedia();render()}return result};
$("next").onclick=nextYear;
const nextYearBeforePortfolioHistory=nextYear;
nextYear=function(){recordPortfolioPoint();const life=S,age=S&&S.age,result=nextYearBeforePortfolioHistory();if(S&&S===life&&S.age>age)recordPortfolioPoint();return result};
$("next").onclick=nextYear;
