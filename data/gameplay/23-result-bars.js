// Sonuç pop-up'ındaki gerçek değişimler; seçim ekranlarına bar eklenmez.
const RESULT_BAR_FIELDS=[['m','Mutluluk','😊','#e4a650'],['h','Sağlık','❤️','#f56f99'],['z','Zekâ','🧠','#60c78a'],['g','Görünüm','✨','#ffd464']];
function resultStatSnapshot(life){
 if(!life)return null;
 const snapshot=Object.fromEntries(RESULT_BAR_FIELDS.map(([key])=>[key,Number(life[key])||0]));
 snapshot.bonds=(life.people||[]).filter(p=>!p.dead).map(p=>({id:p.id,person:p,before:Number(p.b)||0}));
 if(life.partner)snapshot.bonds.push({partner:true,person:life.partner,before:Number(life.partner.b)||0});
 return snapshot;
}
function resultStatChanges(before,life){
 if(!before||!life)return[];
 const rows=RESULT_BAR_FIELDS.map(([key,label,icon,color])=>({key,label,icon,color,before:before[key],after:Number(life[key])||0,delta:(Number(life[key])||0)-before[key]})).filter(row=>row.delta);
 for(const bond of before.bonds||[]){const person=bond.partner?life.partner:(life.people||[]).find(p=>p===bond.person||(bond.id!==undefined&&p.id===bond.id));if(!person||person.dead||bond.partner&&person!==bond.person)continue;const after=Number(person.b)||0,delta=after-bond.before;if(delta)rows.push({key:'bond',label:'İlişki · '+person.n,icon:'❤️',color:'#e4a650',before:bond.before,after,delta})}
 return rows;
}
let resultApplyBefore=null,resultApplyLife=null;
function currentResultChanges(){if(resultAction&&resultAction.life===S)return resultStatChanges(resultAction.before,S);return resultApplyLife===S?resultStatChanges(resultApplyBefore,S):[]}
const applyBeforeResultBars=apply;
apply=function(effects){if(!resultApplyBefore||resultApplyLife!==S){resultApplyBefore=resultStatSnapshot(S);resultApplyLife=S;queueMicrotask(()=>{resultApplyBefore=null;resultApplyLife=null})}return applyBeforeResultBars(effects)};
function resultBarsHTML(changes){return '<section class="result-bars" aria-label="Özellik değişimleri">'+changes.map(r=>'<div class="result-bar'+(r.delta<0?' loss':'')+'"><div class="result-bar-head"><span>'+r.icon+' '+esc(r.label)+'</span><strong>'+(r.delta>0?'+':'')+r.delta+' · %'+r.after+'</strong></div><div class="result-bar-track"><span class="result-bar-fill" style="width:'+cl(r.after)+'%;background:'+r.color+'"></span><span class="result-bar-change" style="left:'+cl(Math.min(r.before,r.after))+'%;width:'+Math.abs(cl(r.after)-cl(r.before))+'%"></span></div></div>').join('')+'</section>'}
function drawResultBars(changes){
 const sheet=$('sheet');
 sheet.querySelector('.result-bars')?.remove();
 const text=sheet.querySelector('p')?.textContent||'';
 const rows=(changes||[]).filter(row=>{
  if(row.key!=='bond')return true;
  const name=row.label.slice('İlişki · '.length);
  return row.delta&&name&&text.includes(name);
 });
 if(!rows.length)return;
 const box=document.createElement('div');box.innerHTML=resultBarsHTML(rows);sheet.insertBefore(box,sheet.querySelector('button'));
}
function resultPopupHasOnlyCloseButton(){const buttons=Array.from($('sheet').querySelectorAll('button'));return $('modal').classList.contains('on')&&buttons.length===1&&/^(Kapat|Tamam|Close|OK)$/i.test(buttons[0].textContent.trim())}
// Sayısal etkiler barlarda gösterilir.
function naturalResultText(text){return String(text||'').replace(/\s*\(([^()]*)\)/g,(whole,content)=>{
 const parts=content.split(/[,;]\s*/);
 return parts.every(part=>/^[+−-]?\d[\d.]*\s*(?:%\s*)?(?:mutluluk|sağlık|zekâ|zeka|görünüm|bağ|ilişki|stres|performans|şöhret|itibar)(?:\s|$)/i.test(part.trim())||/^(?:bağ|ilişki) (?:azaldı|arttı)$/i.test(part.trim()))?'':whole;
}).trim()}
function naturalResultTitle(title){
 const names={'İşlem sonucu':'Hayatından bir an','İlişki sonucu':'Aranızda geçenler','Tanışma sonucu':'Yeni bir tanışma','Olay sonucu':'Kararının sonucu'};
 return names[title]||String(title).replace(/ sonucu$/,'');
}
// Keep prices and warnings while removing numeric stat previews from choice captions.
function popupChoiceCaption(caption){
 if(!caption)return caption;
 const stat=/^[+−-]\s*\d[\d.,]*\s*%?\s*(?:mutluluk|sağlık|zekâ|zeka|görünüm|onur|bağ|ilişki|stres|performans|şöhret|itibar|happiness|health|smarts|looks|honor|bond|relationship|stress|performance|fame|reputation)$/i;
 return String(caption).split(/\s*(?:[,;](?!\d)|·)\s*/).filter(part=>!stat.test(part.trim())).join(' · ');
}
const modalBeforeResultBars=modal;
modal=function(title,text,buttons){if(naturalResultTitle(title)==='Hayatından bir an'&&buttons.length===1&&!buttons[0].f&&/^(Kapat|Tamam|Close|OK)$/i.test(buttons[0].t))return;const changes=currentResultChanges(),result=modalBeforeResultBars(naturalResultTitle(title),naturalResultText(text),buttons.map(button=>button.sub?{...button,sub:popupChoiceCaption(button.sub)}:button));if(changes.length&&buttons.length===1&&!buttons[0].f)drawResultBars(changes);return result};

// Tanışma, aktiviteler ve kişi eylemleri sonucu doğrudan kuyruğa alınır.
function runResultBarAction(callback,title){
 const life=S,before=resultStatSnapshot(S),count=resultNotices.length,version=resultModalVersion;
 const messages=[],previousLine=line;
 line=function(text,color){messages.push(String(text));return previousLine(text,color)};
 let result;try{result=callback()}finally{line=previousLine}
 if(S!==life||!S||S.dead)return result;
 const changes=resultStatChanges(before,S);if(!changes.length)return result;
 const pending=resultNotices.slice(count).find(n=>n.life===life);
 if(pending)pending.statChanges=changes;
 else if(version!==resultModalVersion){if(resultPopupHasOnlyCloseButton())drawResultBars(changes)}
 else if(title&&naturalResultTitle(title)!=='Hayatından bir an')queueResultNotice(title,messages.length?messages.join('\n'):'Günün nasıl geçtiğine bir göz at.',undefined,undefined,changes);
 return result;
}
const meetBeforeResultBars=meet;
meet=function(){return runResultBarAction(meetBeforeResultBars,'Yeni bir tanışma')};
const doActBeforeResultBars=doAct;
doAct=function(item){return runResultBarAction(()=>doActBeforeResultBars(item),item.t)};

// Save only records observed in this life. Older saves gain tracking as play continues.
const renderBeforeLifeSummary=render;
render=function(){
 if(S&&!S.dead){
  const friends=(S.people||[]).filter(person=>!person.dead&&/arkadaş/i.test(person.role));
  for(const friend of friends){
   const history=S.lifeFriendships??={};
   const key=friend.id+":"+friend.n;
   const record=history[key]??={name:friend.n,start:S.age,end:S.age};
   record.end=S.age;
  }
 }
 return renderBeforeLifeSummary();
};

const recapHumorTitles=new Set(humorScenarios.map(([,title])=>title));
const chooseBeforeLifeSummary=choose;
choose=function(event){
 if(!recapHumorTitles.has(event.t))return chooseBeforeLifeSummary(event);
 return chooseBeforeLifeSummary({...event,c:event.c.map(choice=>({...choice,run:()=>{
  const counts=S.lifeFunnyEvents??={};
  counts[event.t]=(counts[event.t]||0)+1;
  choice.run?.();
 }}))});
};

const recapFamilyMemories=[
 ["Birbirimizi anlamak bazen çok zordu.","Aramızdaki mesafeyi kapatamadığımıza üzülüyorum.","Güzel anlarımız oldu ama kırgınlıklarımız da kaldı.","Önemli günlerde yanında olmasını isterdim.","Birbirimize söyleyemediğimiz çok şey vardı."],
 ["Her konuda anlaşamazdık ama birlikte güldüğümüz günleri unutmayacağım.","Bazen uzak düşerdik. Sonra bir telefonla yeniden konuşmaya başlardık.","Bazen sözünü unutsa da elinden geldiğince yardım ederdi.","Aile yemeklerinde anlattığı hikâyeler aklımda kaldı.","Birlikte yaptığımız küçük şeyleri daha çok hatırlıyorum."],
 ["Derdimi uzatmadan dinler, ne hissettiğimi anlamaya çalışırdı.","İhtiyacım olduğunda bir telefon kadar yakındı.","Başardığım küçük şeyleri bile kutlamayı bilirdi.","Ne kadar meşgul olursa olsun bana vakit ayırırdı.","En sıradan günlerde bile birlikte gülecek bir şey bulurduk."]
];

[["Her tavsiyesi bir azar gibi başlardı.","Bir kere haklı olduğumu kabul etmişti, tarihini hatırlıyorum.","Aramızdaki son tartışmayı şimdi gereksiz buluyorum.","Bana uğramak yerine hep selam yollardı.","Bazen beni dinledi, çoğu zaman cevabını hazırladı.","Yıllarca aynı konuda birbirimizi ikna edemedik.","Birlikte gülmeyi, anlaşmaktan daha iyi becerirdik.","Akşam yemeğine geç kalınca hep beni suçlardı.","Sorunları çözmek yerine bazen üzerlerini örterdik.","Kalabalıkta gülerdi, yalnız kalınca az konuşurdu.","İkimiz de ilk telefonu ötekinin açmasını bekledik.","Kırgınlığım vardı, özlem de var.","En zor zamanımda ne diyeceğini bilemedi.","Birbirimize bazı şeyleri geç söyledik.","Aramızdaki mesafe bazen bir şehirden fazlaydı."],["Çayı koyup demlenmesini beklemezdi.","Bir tarifi üç kişiye üç farklı şekilde anlatırdı.","Eski telefonunu hâlâ yedek telefon diye saklardı.","Dışarı çıkarken hava durumuna değil cama bakardı.","Pazar alışverişinde hep fazladan bir poşet taşırdı.","Bir şarkıyı yalnızca nakaratından bilirdi.","Kumandayı ararken genelde üzerinde otururdu.","Ne zaman erken gelse yanlış tarihte geldiğini düşünürdük.","Bir şey tamir ederken artan vidayı saklardı.","Evdeki bütün kupaların ayrı bir hikâyesi vardı.","Haritayı açmadan önce hep yanlış sokağa girerdi.","Bana ödünç verdiği kitabı benden önce unuttu.","Aile fotoğrafında herkese bak der, kendisi gözünü kapatırdı.","Faturaları ödedikten sonra kendine tatlı ısmarlardı.","Bir filmi beğenmezse sonunu yine de izlerdi.","Sofrada son lokmayı kimseye bırakmazdı.","Bayram mesajını her yıl biraz daha kısa yazardı."],["Ne zaman bir kapı kapansa benimle yan sokaktaki kapıyı arardı.","Eve geç döneceksem ışığı açık bırakırdı.","En kötü haberimi duyduğunda yargılamadan yanıma oturdu.","Birlikte beklediğimiz otobüsleri bile özleyeceğim.","Sevdiğim yemeği benim söylememe gerek kalmadan yapardı.","Başaramadığım işlerde bile bana emek verdiğimi hatırlatırdı.","Bana zor günlerde önce su içmeyi, sonra düşünmeyi öğretti.","Eleştirisi bile yanında kalacağını hissettirirdi.","Neşeli olduğumu sesimi duyar duymaz anlardı.","Benim için ayırdığı vakti hiç borç saymadı.","Gece uyanıp kapıyı kontrol etmesi şimdi bana huzur veriyor.","Öğrendiğim şeyi ilk ona anlatmak isterdim.","Başım sıkıştığında benden uzun açıklama istemezdi.","Doğum günümü bir hafta önceden hatırlatırdı.","Evden çıkınca cebimde notunu bulduğum günleri özlüyorum.","Beraber diktiğimiz ağaca bakmaya devam edeceğim.","Herkes giderken ben kalayım mı diye sorardı.","Bana verdiği en güzel şey güven duygusuydu."]].forEach((comments,index)=>recapFamilyMemories[index].push(...comments));
function recapRow(label,value){
 return '<div><dt>'+esc(label)+'</dt><dd>'+esc(String(value))+'</dd></div>';
}
function showLifeSummary(actions=deathBtns()){
 const life=S,people=life.people||[];
 const family=people.filter(person=>!person.dead&&/^(Anne|Baba|Oğul|Kız)$|kardeş|torun/i.test(person.role));
 if(life.partner&&!life.partner.dead)family.unshift({...life.partner,role:life.married?"Eş":"Partner"});
 const children=people.filter(person=>person.role==="Oğul"||person.role==="Kız");
 const closest=[...people.filter(p=>!p.dead),...(life.partner&&!life.partner.dead?[life.partner]:[])]
  .filter(person=>Number.isFinite(person.b)).sort((a,b)=>b.b-a.b)[0];
 const longest=Object.values(life.lifeFriendships||{}).sort((a,b)=>(b.end-b.start)-(a.end-a.start))[0];
 const funny=Object.entries(life.lifeFunnyEvents||{}).sort((a,b)=>b[1]-a[1])[0];
 const assets=(life.assets||[]).reduce((counts,name)=>counts.set(name,(counts.get(name)||0)+1),new Map());
 let assetTotal=0;
 const estateRows=[recapRow("Nakit",TL(Math.max(0,life.p)))];
 for(const [name,count] of assets){
  const asset=ALLA.find(item=>item.n===name);
  const value=HOMES.includes(name)?syncPropertyUnits().filter(u=>u.name===name).reduce((v,u)=>v+propertyValue(u),0):asset?sellVal(asset)*count:null;
  if(value!==null)assetTotal+=value;
  estateRows.push(recapRow(name+(count>1?" × "+count:""),value===null?"Değer kaydı yok":TL(value)));
 }
 if(life.p<0)estateRows.push(recapRow("Borç",TL(life.p)));
 const heirs=children.filter(c=>!c.dead);
 if(heirs.length){
  const estate=splitHomeEstate(heirs);
  estateRows.push(recapRow("Miras kesintisi",TL(estate.settlement)));
  for(const h of estate.shares)estateRows.push(recapRow(h.child.n,h.units.map(u=>u.name+" "+u.layout+(u.rented?" (kirada)":"")).concat((h.cash<0?"Denkleştirme borcu ":"Nakit ")+TL(Math.abs(h.cash))).join(" · ")));
  estateRows.push(recapRow("Kesinti sonrası toplam",TL(estate.net)));
 }
 const summary=lineageProgress();
 const stats=[recapRow("Aile mirası",(1+(S.anc?.length||0))+". nesil · "+summary.done+" hedef · "+summary.b.points+" puan"),recapRow("Son bakiye",TL(life.p)),recapRow("Çocuk",children.length),recapRow("Varlık",(life.assets||[]).length)];
 if(life.job?.coach?.sport==="football"){
  stats.push(recapRow("Teknik direktörlük sezonu",life.job.coach.years||0));
  const table=life.job.coach.table||[];
  if(table.length){
   const place=rankFootballTable({table}).findIndex(row=>row.team===life.job.coach.team);
   if(place>=0)stats.push(recapRow("Son lig sırası",(place+1)+"."));
  }
 }
 if(life.eventLastAge)stats.push(recapRow("Karşılaşılan farklı olay",Object.keys(life.eventLastAge).length));
 const personal=[];
 if(closest)personal.push(recapRow("En yakın olduğun kişi",closest.n));
 if(longest&&longest.end>longest.start)personal.push(recapRow("En uzun dostluğun",longest.name+" · "+(longest.end-longest.start)+" yıl"));
 if(funny)personal.push(recapRow("Hayatının komik rekoru",funny[0]+" · "+funny[1]+" kez"));
 const quotes=family.map((person,index)=>{
  const memories=recapFamilyMemories[person.b<40?0:person.b<70?1:2];
  return '<li><strong>'+esc(person.n)+'</strong> <small>'+esc(person.role)+'</small><blockquote>“'+esc(memories[(life.age+index)%memories.length])+'”</blockquote></li>';
 }).join('');
 const list=(title,rows)=>'<section><h3>'+title+'</h3><dl>'+rows.join('')+'</dl></section>';
 modal("Hayat Özeti","",actions);
 const body=$("sheet").querySelector("p");
 if(!body)return;
 body.outerHTML='<div class="life-summary"><style>'+
 '.life-summary{margin-bottom:16px;text-align:left;color:#f5f1eb}.life-summary section{margin-top:18px}'+
 '.life-summary h3{margin:0 0 8px;font-size:15px}.life-summary-hero{padding:14px;border:1px solid #59452f;border-radius:16px;background:#2a221d}'+
 '.life-summary-hero strong{font-size:22px;display:block}.life-summary small{color:#e4b57b}.life-summary-hero p{margin:7px 0 0}'+
 '.life-summary dl,.life-summary ul{margin:0;padding:3px 10px;background:#202124;border:1px solid #343235;border-radius:12px;list-style:none}'+
 '.life-summary dl div{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:8px;padding:8px 0}.life-summary dt{color:#ccc7bf}'+
 '.life-summary dd{margin:0;text-align:right;font-weight:700;overflow-wrap:anywhere}.life-summary li{padding:8px 0}'+
 '.life-summary dl div+div,.life-summary li+li{border-top:1px solid #343235}.life-summary blockquote{margin:5px 0 0;padding-left:8px;border-left:2px solid #9c7143;color:#d4cec6}'+
 '.life-summary section:last-child dl div:last-child{color:#f2c280;font-weight:700}'+
 '</style><div class="life-summary-hero"><strong>'+esc(life.name)+'</strong><small>'+life.age+' yaşında vefat etti</small>'+
 (lifePersonality(life)?'<p><small>'+esc(lifePersonality(life))+'</small></p>':'')+
 (life.job?.n?'<p>Son meslek · '+esc(life.job.n)+'</p>':'')+(life.cause?'<p>'+esc(life.cause)+'</p>':'')+'</div>'+
 list("Hayatından rakamlar",stats)+(personal.length?list("Hayatına özel",personal):'')+
 (quotes?'<section><h3>Ailesi onu nasıl hatırlıyor?</h3><ul>'+quotes+'</ul></section>':'')+
 list("Kalan miras",[...estateRows,recapRow("Kesinti öncesi toplam",TL(life.p+assetTotal))])+'</div>';
}
dm=showLifeSummary;
die=function(cause){
 S.dead=true;S.cause=cause;
 line(cause+" "+S.name.split(" ")[0]+" "+S.age+" yaşında hayatını kaybetti.","bad");
 dm();
};
