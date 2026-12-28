// Aile ilerlemesi kayıtla birlikte geri sarılır. Her yaşamın kendi hedef defteri vardır.
const LINEAGE_PROJECTS=[
 ['garden','Aile bahçesi','Birlikte dinlen','Yorgunluk azalır, sağlığın güçlenir.'],
 ['book','Aile kütüphanesi','Okuma günü düzenle','Zekân ve bir ek iş becerin gelişir.'],
 ['heart','Buluşma evi','Aile sofrası kur','Yakınlarınla bağın güçlenir, kaygın azalır.'],
 ['cup','Spor kulübü','Takımla antrenman yap','Koşu becerin ve özgüvenin artar.']
];
const LINEAGE_LEVELS=[2,4,7];
const LINEAGE_ART={
 tree:'M12 21v-8m0 4-6-5m6 5 6-5M12 13V8M5 12a3 3 0 1 1 2-5.2A5 5 0 0 1 17 7a3 3 0 1 1 2 5M8 21h8',
 heart:'M20.8 5.6a5.5 5.5 0 0 0-8 .1l-.8.9-.8-.9a5.5 5.5 0 1 0-8 7.6L12 22l8.8-8.7a5.5 5.5 0 0 0 0-7.7Z',
 cup:'M6 3h12v6a6 6 0 0 1-12 0ZM6 5H2v2a5 5 0 0 0 5 5m11-7h4v2a5 5 0 0 1-5 5m-5 3v5m-4 1h8',
 garden:'M12 21v-6C12 8 15 4 22 4c0 7-3 11-10 11Zm0 3C5 18 2 15 2 9c6 0 10 3 10 9Z',
 book:'M12 6Q7 3 2 5v15q5-2 10 1 5-3 10-1V5q-5-2-10 1Zm0 0v15',
 star:'m12 2 3 6.5 7 1-5 5 1.2 7L12 18l-6.2 3.5 1.2-7-5-5 7-1Z',
 work:'M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2Zm4 0V5q0-2 2-2h4q2 0 2 2v2M2 12q10 5 20 0m-10 1v3',
 pin:'M9 3h6l1 7 3 3v2H5v-2l3-3ZM12 15v7',
 check:'M4 12l5 5L20 6',arrow:'M9 5l7 7-7 7',wallet:'M20 7H5a2 2 0 0 1 0-4h13v4M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1V8a1 1 0 0 0-1-1m1 5h-6v4h6',
 users:'M14 21v-2a6 5 0 0 0-12 0v2M8 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8Zm9-7a4 4 0 0 1 0 7.5M18 15q4 1 4 6',
 compass:'M22 12a10 10 0 1 1-20 0 10 10 0 0 1 20 0Zm-5-5-3.5 6.5L7 17l3.5-6.5Z',
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0Zm-2 5 6 6',
 close:'M6 6l12 12M18 6 6 18'
};
function lineageIcon(id){
 return '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+LINEAGE_ART[id]+'"/></svg>';
}
function lineageState(){
 return S.lineage??={points:0,levels:{},badges:{},earned:{},pinnable:null};
}
function lineageGoals(){
 const hb=S.hobbyBook||{},skills=Object.values(hb.skills||{}),p=S.lifePlan||{},trip=S.tripAlbum||{};
 const memories=S.turningBook?.records||[],kin=(S.people||[]).filter(q=>!q.dead);
 const years=Object.values(S.lifeFriendships||{}).map(f=>f.end-f.start);
 const kids=kin.filter(q=>['Oğul','Kız'].includes(q.role));
 return [
  ['trip','compass','İlk keşifler','Aktivitelerden üç farklı geziye çık.',new Set((trip.entries||[]).map(e=>e.id)).size,3],
  ['hobby','cup','İlk ustalık','Bir hobide %75 beceriye ulaş.',Math.max(0,...skills),75],
  ['promise','heart','Sözünün eri','İlişki kartlarından verdiğin üç gezi sözünü tut.',memories.filter(r=>r.t==='Sözünü tuttun.').length,3],
  ['bond','users','Eski dostlar','Bir dostluğu 15 yıl sürdür.',Math.max(0,...years),15],
  ['family','tree','Kalabalık sofra','Aynı anda dört kişiyle en az %80 yakınlığa ulaş.',kin.filter(q=>q.b>=80).length,4],
  ['school','book','İki diploma','İki farklı üniversite bölümünden mezun ol.',S.previousDegrees?.length||0,2],
  ['trade','work','Serbest usta','Yıllık plan üzerinden sekiz ek iş teslim et.',(p.jobs||[]).reduce((a,b)=>a+b,0),8],
  ['years','work','Emektar','Emeklilik kaydında 20 yıl prim biriktir.',S.retirement?.credits?.length||0,20],
  ['medals','cup','Kupa rafı','Hobi yarışmalarından beş madalya kazan.',hb.trophies?.length||0,5],
  ['mentor','users','Usta ve çırak','Aile şirketinde bir çocuğa üç eğitim ver.',Math.max(0,...Object.values(S.biz?.training||{})),3],
  ['co','work','Köklü şirket','İşletmeni 12 faaliyet yılı boyunca ayakta tut.',S.biz?.yrs||0,12],
  ['club','star','Tribünlerin sesi','Spor kariyerinde 100 maça çık.',Object.values(S.sportsStatistics||{}).reduce((n,s)=>n+(s.matches||0),0),100],
  ['peace','garden','Dengeli yaşam','18 yaşından sonra beş yıl üst üste sağlığını ve mutluluğunu %70 üstünde tut.',S.lineage?.streak||0,5],
  ['keepsake','compass','Hatıra avcısı','Gezi albümünde 12 farklı hatıra biriktir.',trip.collected?.length||0,12],
  ['famous','star','Adını duyur','Şöhretini %80 seviyesine çıkar.',S.fame||0,80],
  ['tenancy','wallet','İyi ev sahibi','Bir kiracıyla altı sorunsuz yılı peş peşe tamamla.',Math.max(0,...(S.propertyUnits||[]).filter(u=>u.rented).map(u=>u.leaseHistory?.good||0)),6],
  ['parent','heart','Yıllar sonra','Yetişkin bir çocuğunla en az %90 yakınlığa ulaş.',Math.max(0,...kids.filter(q=>q.pa>=18).map(q=>q.b||0)),90],
  ['explore','book','Yaşanmışlık','Dönüm noktalarına on iki anı ekle.',memories.length,12],
  ['master','star','Çok yönlü','Üç ayrı hobide en üst beceriye ulaş.',skills.filter(v=>v>=100).length,3],
  ['long','garden','Bir asra doğru','Seksen beşinci doğum gününü gör.',S.age,85]
 ].map(([id,icon,title,hint,value,target])=>({id,icon,title,hint,value:Math.min(target,Math.max(0,Math.floor(value||0))),target}));
}
function lineageProgress(){
 const b=lineageState(),goals=lineageGoals();
 for(const g of goals){
  if(g.value>=g.target&&b.earned[g.id]==null){
   b.earned[g.id]=S.age;
   b.badges[g.id]=(b.badges[g.id]||0)+1;
   b.points+=b.badges[g.id]===1?2:1;
  }
  g.done=b.earned[g.id]!=null;
  if(g.done)g.value=g.target;
 }
 if(b.letter&&!b.letter.completed&&b.earned[b.letter.id]!=null){
  b.letter.completed=true;b.points+=3;
 }
 const active=goals.filter(g=>!g.done);
 const tracked=active.find(g=>g.id===b.pinnable)||active.find(g=>g.id===b.letter?.id)||active.reduce((pick,g)=>!pick||(g.id!=="long"?g.value/g.target:0)>(pick.id!=="long"?pick.value/pick.target:0)?g:pick,null);
 return {b,goals,tracked,done:goals.length-active.length};
}
function lineageBirthday(){
 const b=lineageState();
 if(b.birthday===S.age)return;
 b.birthday=S.age;
 b.streak=S.age>=18&&S.h>70&&S.m>70?(b.streak||0)+1:0;
}
function lineageSummary(){
 const {b,done}=lineageProgress();
 return {done,earned:{...b.earned},balance:Math.round(S.p),cause:S.cause||'',projects:b.work||0,
  trips:S.tripAlbum?.entries?.length||0,stars:S.hobbyBook?.trophies?.length||0,
  memories:(S.turningBook?.records||[]).slice(-4).map(r=>({age:r.age,t:r.t,d:r.d}))};
}
function passLineage(old){
 const b=old.lineage;
 if(!b)return;
 S.lineage={letter:b.nextLetter?{id:b.nextLetter,from:old.name}:null,points:b.points,levels:{...b.levels},badges:{...b.badges},earned:{},pinnable:null};
}
function lineageRecord(record){
 record.me.archive=lineageSummary();
 return record;
}
function lineageMeter(value,target){
 return '<span class="lg-meter"><i style="width:'+Math.min(100,100*value/target)+'%"></i></span>';
}
function lineageHero(state){
 const {b,done,goals}=state;
 return '<div class="lg-hero"><div class="lg-crest">'+lineageIcon('tree')+'</div><div><small>'+(1+(S.anc?.length||0))+'. NESİL</small><strong>'+esc(S.name)+'</strong><span>'+done+'/'+goals.length+' hedef · '+Object.keys(b.badges).length+' farklı rozet</span></div><b>'+b.points+'<small>PUAN</small></b></div>';
}
function lineageRow(icon,title,hint,meta,progress=''){
 return '<span class="lg-ico">'+lineageIcon(icon)+'</span><span class="lg-text"><b>'+esc(title)+'</b><small>'+esc(hint)+'</small>'+progress+'</span><span class="lg-side">'+meta+'</span>';
}
function lineageGoalRows({b,goals,tracked}){
 const score=g=>g.done?-1:g===tracked?2:g.value/g.target;
 const rows=[{cardClass:'lg-info',disabled:true,html:'Hedefe dokunarak ana ekrana sabitle. Ailede ilk başarı 2 puan, sonraki nesillerde aynı başarı 1 puan kazandırır.'}];
 for(const g of goals.sort((a,b)=>score(b)-score(a))){
  const selected=g===tracked;
  rows.push({cardClass:'lg-item'+(selected?' lg-active':'')+(g.done?' lg-done':''),disabled:g.done,
   html:lineageRow(g.done?'check':g.icon,g.title,g.done?b.earned[g.id]+' yaşında tamamlandı · Ailede '+b.badges[g.id]+' kez':g.hint,
     g.done?'✓':(b.pinnable===g.id?lineageIcon('pin'):'')+g.value+'/'+g.target,g.done?'':lineageMeter(g.value,g.target)),
   f:()=>{b.pinnable=b.pinnable===g.id?null:g.id;lineageRefresh()}});
 }
 return rows;
}
function lineageRefresh(){
 render();pgDraw();queueLifeSave();
}
function lineageProjects({b}){
 const can=S.age>=10&&!S.jail&&!S.dead,age=S.age;
 const rows=[{cardClass:'lg-info',disabled:true,html:'Puanlarını aile projelerine yatır. Her proje üç seviye gelişir ve çocuklarına kalır. 10 yaşından itibaren yılda bir projeden yararlanabilirsin.'}];
 const next=(b.lastWork??5)+5;
 rows.push({cardClass:'lg-item',disabled:!can||age<next,
  html:lineageRow('work','Aileye katkı',!can?'10 yaşından itibaren, hapiste değilken':age<next?'Sonraki katkı · '+next+' yaş':'Beş yılda bir emek ver · +5 stres','+1 puan'),
  f:()=>{
   if(!can||S.lineage!==b||age!==S.age||age<(b.lastWork??5)+5)return;
   b.lastWork=age;b.work=(b.work||0)+1;b.points++;lifePlan().stress=cl(lifePlan().stress+5);
   line('Aile projelerine emek verdin. +1 miras puanı, +5 stres.','gold');lineageRefresh();
  }});
 for(const [id,iconTitle,action,hint] of LINEAGE_PROJECTS){
  const lv=b.levels[id]||0,cost=LINEAGE_LEVELS[lv];
  rows.push({cardClass:'lg-item',disabled:!cost||b.points<cost||S.dead||S.jail,
   html:lineageRow(id,iconTitle+' · '+lv+'/3',hint,cost?(lv?'Geliştir':'Kur')+'<br>'+cost+' puan':'Tamam',lineageMeter(lv,3)),
   f:()=>modal(iconTitle,(lv?'Seviye '+(lv+1)+' için ':'Kurmak için ')+cost+' puan harcansın mı?',[
    {t:'Onayla',p:1,f:()=>{
     if(S.lineage!==b||S.dead||S.jail||!cost||b.points<cost||(b.levels[id]||0)!==lv)return;
     b.points-=cost;b.levels[id]=lv+1;
     line(iconTitle+' · '+(lv+1)+'. seviye açıldı.','gold');lineageRefresh();
    }},{t:'Vazgeç'}
   ])});
  if(lv)rows.push({cardClass:'lg-use',disabled:!can||b.used===age,
   html:'<b>'+action+'</b><small>'+(!can?'Şu an kullanılamıyor':b.used===age?'Bu yıl kullanıldı':'Seviye '+lv+' ›')+'</small>',
   f:()=>{
    if(!can||S.lineage!==b||S.dead||S.jail||age!==S.age||b.used===age)return;
    b.used=age;
    const x=innerLife(),p=lifePlan(),boost=2+lv*2;
    let note;
    if(id==='garden'){
     x.fatigue=cl(x.fatigue-boost);apply({h:lv});note='Yorgunluk −'+boost+' · Sağlık +'+lv;
    }else if(id==='book'){
     const i=p.skills.indexOf(Math.min(...p.skills));
     p.skills[i]=cl(p.skills[i]+boost);apply({z:lv});note=lifeTracks[i][1]+' +'+boost+' · Zekâ +'+lv;
    }else if(id==='heart'){
     const family=new Set([S.partner,...(S.people||[]).filter(q=>/^(Anne|Baba|Kız|Oğul)$|kardeş/i.test(q.role))]);
     let count=0;
     for(const q of family)if(q&&!q.dead&&Number.isFinite(q.b)){q.b=cl(q.b+boost);count++}
     emotionalImpact(-boost,0);note='Kaygı −'+boost+' · '+count+' kişiyle bağın güçlendi.';
    }else{
     const h=hobbyBook();h.skills.run=cl((h.skills.run||0)+boost);emotionalImpact(0,lv);
     note='Koşu +'+boost+' · Özgüven +'+lv;
    }
    line(iconTitle+' · '+note,'good');lineageRefresh();modal(iconTitle,note,OK);
   }});
 }
 return rows;
}
function lineageFamily({b,goals}){
 const family=[...(S.anc||[]).map(r=>r.me),{n:S.name,age:S.age,city:S.city,job:S.job?.n,archive:lineageSummary()}];
 const rows=[{cardClass:'lg-info',html:'<b>Aile koleksiyonu · '+Object.keys(b.badges).length+'/'+goals.length+'</b>'+lineageMeter(Object.keys(b.badges).length,goals.length)+'Her nesilde farklı hedefleri deneyerek yeni rozetler kazan. Geçmişi görmek için bir isme dokun.',disabled:true}];
 rows.push(...lineageLetterRows(b,goals));
 for(let i=family.length-1;i>=0;i--){
  const person=family[i],a=person.archive;
  rows.push({cardClass:'lg-item',html:lineageRow('users',(i+1)+'. '+person.n,[person.age+' yaş',person.job,person.city].filter(Boolean).join(' · '),a?a.done+' hedef ›':'Arşiv ›'),
   f:()=>pgOpen(()=>({title:'YAŞAM ARŞİVİ',rows:[
    {cardClass:'lg-item',html:lineageRow('tree',person.n,[person.age+' yaş',person.trait,person.job,person.city].filter(Boolean).join(' · '),'#'+(i+1)),disabled:true},
    ...(a?[
     {cardClass:'lg-info',html:'<b>'+esc(TL(a.balance))+'</b>'+a.trips+' gezi · '+a.stars+' madalya · '+a.projects+' aile katkısı'+(a.cause?'<br>'+esc(a.cause):''),disabled:true},
     ...a.memories.slice().reverse().map(r=>({cardClass:'lg-item',html:lineageRow('book',r.t,r.d,r.age+' yaş'),disabled:true})),
     ...goals.filter(g=>a.earned[g.id]!=null).map(g=>({cardClass:'lg-item',html:lineageRow('check',g.title,g.hint,a.earned[g.id]+' yaş'),disabled:true}))
    ]:[{html:'Bu nesil için yalnızca eski soy ağacı bilgileri kayıtlı.',cardClass:'lg-info',disabled:true}])
   ]}))});
 }
 rows.push({html:lineageRow('tree','Soy ağacı','Akrabalık bağlarını incele',lineageIcon('arrow')),cardClass:'lg-item',f:openTree});
 return rows;
}
function openLineage(tab='goals'){
 if(!S||S.dead)return;
 const build=()=>{
  const state=lineageProgress();
  const tabs=[['goals','Hedefler'],['projects','Projeler'],['family','Nesiller']];
  const intro=lineageHero(state)+'<div class="lg-tabs">'+tabs.map(([k,t])=>'<button data-family-tab="'+k+'" aria-pressed="'+(tab===k)+'">'+t+'</button>').join('')+'</div>';
  return {title:'AİLE MİRASI',intro,rows:({goals:lineageGoalRows,projects:lineageProjects,family:lineageFamily})[tab](state)};
 };
 PG=[];pgOpen(build);
 $('pg').addEventListener('click',lineageTabClick);
}
function lineageTabClick(event){
 const key=event.target.closest('[data-family-tab]')?.dataset.familyTab;
 if(key&&['goals','projects','family'].includes(key))openLineage(key);
}
function lineagePaint(){
 if(!S)return;
 const {b,tracked,done,goals}=lineageProgress(),el=$('legacyBtn');
 const total=goals.length;
 const label=tracked?tracked.title:'Tüm hedefler tamam';
 const count=tracked?tracked.value+'/'+tracked.target:done+'/'+total;
 const hash=[S.anc?.length,label,count,b.points].join('|');
 $('money').dataset.wide=String($('money').textContent.length>12);
 if(el.dataset.state===hash)return;
 el.dataset.state=hash;
 el.innerHTML='<span class="lg-crest">'+lineageIcon('tree')+'</span><span class="lg-track"><small>Aile mirası · '+((S.anc?.length||0)+1)+'. nesil</small><b>'+label+' <em>'+count+'</em></b>'+lineageMeter(tracked?.value??done,tracked?.target??total)+'</span><strong>'+lineageIcon('star')+b.points+'</strong>'+lineageIcon('arrow');
 el.setAttribute('aria-label','Aile mirası, '+label+' '+count+', '+b.points+' puan');
}
const lineagePreviousRender=render;
render=function(){const result=lineagePreviousRender();lineagePaint();return result};
$('legacyBtn').onclick=()=>openLineage();
// Arama sonuçları günlükten ayrı tutulur. Arama durumu kayıtlara yazılmaz.
function filterLifeLog(){
 organizeHistoryCards();
 const query=$('lifeQuery').value.trim().toLocaleLowerCase('tr-TR');
 const hits=$('lifeHits');
 hits.innerHTML='';
 const cards=Array.from($('log').querySelectorAll('.year-card')).reverse();
 let count=0;
 for(const card of cards){
  const date=card.querySelector('.yr')?.textContent||'';
  const byAge=/^\d+$/.test(query)&&Number(date.match(/\d+/)?.[0])===Number(query);
  const lines=Array.from(card.querySelectorAll('.ln')).filter(l=>!query||byAge||l.textContent.toLocaleLowerCase('tr-TR').includes(query));
  if(!lines.length)continue;
  const button=document.createElement('button');
  button.innerHTML='<b>'+esc(date)+'</b><span>'+esc(lines[0].textContent)+'</span>';
  button.onclick=()=>{
   toggleLifeSearch(false);
   const node=query&&!byAge?lines[0]:card;
   const log=$('log');
   log.scrollTop+=node.getBoundingClientRect().top-log.getBoundingClientRect().top-10;
   node.animate?.([{backgroundColor:'#fab95640'},{backgroundColor:'transparent'}],{duration:1050});
  };
  hits.appendChild(button);count++;
 }
 if(!count)hits.textContent='Eşleşen bir anı bulunamadı.';
 hits.scrollTop=0;
}
function toggleLifeSearch(open){
 $('app').classList.toggle('life-search',open);
 $('lifeFind').setAttribute('aria-expanded',String(open));
 $('lifeQuery').value='';
 if(open){filterLifeLog();$('lifeQuery').focus()}else $('lifeQuery').blur();
}
$('lifeFind').onclick=()=>toggleLifeSearch(true);
$('lifeCancel').onclick=()=>toggleLifeSearch(false);
$('lifeQuery').oninput=filterLifeLog;
$('lifeQuery').onkeydown=e=>{if(e.key==='Escape')toggleLifeSearch(false)};
$('lifeLatest').onclick=()=>{$('log').scrollTop=1e9};
$('log').addEventListener('scroll',()=>{
 const l=$('log');$('lifeLatest').hidden=l.scrollHeight-l.scrollTop-l.clientHeight<70;
});

// Mektup ödülü yalnızca bir sonraki nesilde ve yalnızca bir defa verilir.
const FAMILY_LETTERS={
 promise:'Büyük planlardan önce küçük sözlerini tut. Sevdiklerin bunu unutmaz.',
 medals:'Vitrinde sana da yer ayırdım. İlk yenilginden sonra bir daha dene.',
 trade:'Bir gün kendi emeğinle bir şey üret. Nereden başladığını hatırla.',
 keepsake:'Albümün boş sayfaları senin. Gitmediğim yerlere git, hatıra biriktir.',
 co:'Bir tabela asmak kolay. O ışıkları yıllarca açık tutmanı isterim.',
 peace:'Kendine iyi baktığın yıllar, bana bırakacağın en güzel haber olacak.',
 school:'İlk seçtiğin mesleğe mahkûm değilsin. İki ayrı alanda eğitim al.',
 bond:'Zaman hızla geçiyor. Eski bir dostunun sesini unutma.'
};
function lineageLetterRows(b,goals){
 const waiting=b.letter,rows=[];
 if(waiting){
  const g=goals.find(g=>g.id===waiting.id);
  rows.push({cardClass:'lg-item lg-active',disabled:true,
   html:lineageRow('book','Mektup · '+waiting.from,FAMILY_LETTERS[g.id]+' '+g.hint,waiting.completed?'+3 ✓':g.value+'/'+g.target,lineageMeter(g.value,g.target))});
 }
 const outgoing=goals.find(g=>g.id===b.nextLetter);
 rows.push({cardClass:'lg-item',html:lineageRow('book',outgoing?'Mektubu değiştir':'Geleceğe mektup',outgoing?outgoing.title+' · Sonraki nesil bu hedefi tamamlayınca 3 ek puan alır.':'Çocuğunla devam ettiğinde açılacak bir hedef seç. Ödül 3 ek puan.',lineageIcon('arrow')),
  f:()=>pgOpen(()=>({title:'GELECEĞE MEKTUP',rows:Object.entries(FAMILY_LETTERS).map(([id,message])=>{
   const g=goals.find(x=>x.id===id);
   return {cardClass:'lg-item',html:lineageRow(g.icon,g.title,message+' '+g.hint,b.nextLetter===id?'✓':'›'),f:()=>{
    if(S.dead||S.lineage!==b)return;
    b.nextLetter=id;PG.pop();lineageRefresh();
   }};
  })}))});
 return rows;
}
function lifeListSearch(root,placeholder){
 if(root.id==='pg'&&!root.classList.contains('on'))return;
 const list=root.querySelector('.ol');
 if(!list||list.querySelector('.life-filter'))return;
 const items=Array.from(list.children);
 if(items.filter(e=>e.matches('button.row')).length<6)return;
 const wrap=document.createElement('div');
 wrap.className='life-filter';
 wrap.innerHTML=lineageIcon('search')+'<input type="search" aria-label="'+placeholder+'" placeholder="'+placeholder+'"><span></span>';
 const field=wrap.querySelector('input');
 const normalize=v=>v.toLocaleLowerCase('tr-TR').normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ı/g,'i');
 field.oninput=()=>{
  const query=normalize(field.value.trim());
  let count=0;
  for(const item of items){
   const row=item.matches('button.row');
   const show=!query||row&&normalize(item.textContent).includes(query);
   item.classList.toggle('life-not-found',!show);
   if(row&&show)count++;
  }
  wrap.querySelector('span').textContent=query?(count||'Sonuç yok'):'';
  list.scrollTop=0;
 };
 list.prepend(wrap);
}
const lineageDrawPage=pgDraw;
pgDraw=function(){
 const result=lineageDrawPage(),root=$('pg');
 if(['AKTİVİTELER','ACTIVITIES','VARLIKLAR','ASSETS','MÜLKLERİM','MY PROPERTIES'].includes(root.dataset.pageTitle))lifeListSearch(root,'Listede ara');
 return result;
};
const lineageDrawRelations=drawRel;
drawRel=function(){
 const result=lineageDrawRelations();
 lifeListSearch($('rls'),'İsim veya yakınlık ara');
 return result;
};
new MutationObserver(()=>{
 if($('app').classList.contains('life-search'))filterLifeLog();
 else $('log').scrollTop=1e9;
}).observe($('log'),{childList:true});
document.addEventListener('click',e=>{
 if($('app').classList.contains('life-search')&&e.target.closest('#app>nav,#app>.top,#legacyBtn,#app>.who'))toggleLifeSearch(false);
},true);
