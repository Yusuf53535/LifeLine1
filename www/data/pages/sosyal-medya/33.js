function socialPlatformIcon(id){
  if(id==="lifefans")return '<svg viewBox="0 0 36 36" aria-hidden="true"><circle cx="14" cy="22" r="8" fill="none" stroke="currentColor" stroke-width="3"/><path d="M19 15l8-9h6l-4 5 3 3-5 5-3-3-4 4" fill="currentColor"/></svg>';
  if(id==="lifehub")return '<span class="social-platform-wordmark">LifeHub</span>';
  const camera='<path d="M10 9l4-3h9l3 3h3a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H7a3 3 0 0 1-3-3V12a3 3 0 0 1 3-3z" fill="none" stroke="currentColor" stroke-width="2"/><path d="M18 13l2 4 4 1-4 2-2 4-2-4-4-2 4-1z" fill="currentColor"/><path d="M26 14h2" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
  const video='<path d="M10 5h16a5 5 0 0 1 5 5v16a5 5 0 0 1-5 5H10a5 5 0 0 1-5-5V10a5 5 0 0 1 5-5z" fill="none" stroke="currentColor" stroke-width="2" transform="rotate(-8 18 18)"/><path d="M14 12l12 6-12 6z" fill="currentColor"/><path d="M9 27h5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>';
  const music='<path d="M7 10v16M12 6v24M18 12v12M25 6l-7 12h8l-7 12 12-15h-8l6-9z" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>';
  return '<svg viewBox="0 0 36 36" aria-hidden="true">'+(id==="instagram"?camera:id==="youtube"?video:music)+'</svg>';
}

function socialCompactNumber(value){const n=Math.max(0,Number(value)||0);return n>=1000000?(n/1000000).toFixed(1).replace(/\.0$/,"")+"M":n>=10000?(n/1000).toFixed(1).replace(/\.0$/,"")+"K":n.toLocaleString("tr-TR")}

function socialPlatformCard(platform,account){
  const text=platform.description;
  if(account)socialFollowing(account);
  const stats=account?[[account.followers,platform.followersLabel],[account.following,"Takip edilen"],[account.posts,platform.postsLabel]]:[];
  const visibleStats=platform.noFollowing?stats.filter((_,i)=>i!==1):stats;
  const counters=account?'<span class="social-platform-counters '+(platform.noFollowing?'social-counters-two':'')+'">'+visibleStats.map(([value,label])=>'<span><b>'+socialCompactNumber(value)+'</b><small>'+label+'</small></span>').join("")+'</span>':'';
  return '<span class="social-platform-top"><span class="social-platform-icon">'+socialPlatformIcon(platform.id)+'</span><span class="social-platform-copy"><strong>'+platform.name+'</strong><span>'+text+'</span>'+(!account?'<small class="social-platform-create">Ücretsiz hesap aç</small>':'')+'</span><span class="social-platform-arrow" aria-hidden="true">›</span></span>'+counters;
}

function openSocialMedia(){
  pgOpen(()=>({title:"SOSYAL MEDYA",rows:SOCIAL_PLATFORMS.map(platform=>{
    const account=S.socialMedia&&S.socialMedia[platform.id];
    return{cardClass:"social-platform-card social-platform-"+platform.id,html:socialPlatformCard(platform,account),f:()=>openSocialAccount(platform.id)};
  })}));
}

function socialProfileCard(account,platform){
  socialFollowing(account);
  const name=account.name||S.name;
  const handle=name.toLocaleLowerCase("tr-TR").replace(/\u0131/g,"i").normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9_.]/g,"")||"hesabim";
  const stats=[[account.posts,platform.postsLabel],[account.followers,platform.followersLabel],[account.following||0,"Takip Edilen"]];
  const visibleStats=platform.noFollowing?stats.filter((_,i)=>i!==2):stats;
  return '<section class="social-profile social-profile-'+platform.id+'"><div class="social-profile-heading"><span class="social-profile-avatar"><span class="social-profile-avatar-inner">'+esc($("av").textContent||(S.f?"\uD83D\uDC69":"\uD83D\uDC68"))+'</span></span><div class="social-profile-identity"><strong>'+esc(name)+(account.verified?'<span class="social-verified" aria-label="Do\u011frulanm\u0131\u015f hesap">&#10003;</span>':'')+'</strong><span class="social-profile-handle">@'+esc(handle)+'</span><span class="social-profile-platform">'+(socialPlatformIcon(platform.id))+' '+platform.name+' hesabın</span></div><button class="social-profile-more" data-social-profile="'+platform.id+'" aria-label="Hesap bilgileri">⋯</button></div><div class="social-profile-stats '+(platform.noFollowing?'social-counters-two':'')+'">'+visibleStats.map(([value,label])=>'<div><b>'+Number(value||0).toLocaleString("tr-TR")+'</b><span>'+label+'</span></div>').join("")+'</div></section>';
}

function socialKnownPeople(){
  const list=[...(S.people||[]),...(S.cls||[]),...(S.cw||[])];if(S.partner)list.push(S.partner);
  const seen=new Set();return list.filter(q=>q&&!q.dead&&q.n).map(q=>({person:q,key:q.from!==undefined?"person:"+q.from:q.id!==undefined?"person:"+q.id:"name:"+q.n})).filter(q=>{if(seen.has(q.key))return false;seen.add(q.key);return true});
}

function socialFollowing(account){
  if(!Array.isArray(account.followingIds)){account.followingBase=Number(account.following)||0;account.followingIds=[]}
  account.following=(account.followingBase||0)+account.followingIds.length;return account.followingIds;
}

function openSocialFollowing(id){
  const life=S;if(!S.socialMedia||!S.socialMedia[id]||S.dead)return;
  pgOpen(()=>{const account=S.socialMedia&&S.socialMedia[id];if(!account||S!==life)return{title:"TAKİP ET",rows:[]};
    const following=socialFollowing(account),people=socialKnownPeople();
    return{title:"TAKİP ET",intro:'<div class="row cur"><span class="ic">\uD83D\uDC65</span><span class="tx"><b>Tanıdıkların</b><small>'+(people.length?'Takip etmek istediğin kişiyi seç.':'Henüz takip edebileceğin bir tanıdığın yok.')+'</small></span></div>',rows:people.map(({person:q,key})=>{
      const follows=following.includes(key);return{ic:pface({dead:false,pa:q.pa===undefined?(q.age===undefined?S.age:q.age):q.pa,f:q.f}),t:q.n,d:(q.role||(q===S.partner?(S.married?"Eşin":"Sevgilin"):"Tanıdığın"))+" · "+(follows?"Takip ediyorsun":"Takip et"),ch:follows?"✓":"+",f:()=>{
        if(S!==life||S.dead)return;const current=S.socialMedia&&S.socialMedia[id];if(!current)return;
        const ids=socialFollowing(current),index=ids.indexOf(key);if(index<0)ids.push(key);else ids.splice(index,1);socialFollowing(current);
        const text=q.n+(index<0?" adlı kişiyi takip etmeye başladın.":" adlı kişiyi takipten çıktın.");line(text,"good");render();pgDraw();modal("Takip",text,[{t:"Kapat",p:1}]);
      }};
    })};
  });
}

function socialVerificationRow(id,account){
  const platform=SOCIAL_PLATFORMS.find(p=>p.id===id),target=platform.verifyFollowers,requiredPosts=platform.verifyPosts;
  const followers=Math.max(0,Number(account.followers)||0),posts=Math.max(0,Number(account.posts)||0),ready=followers>=target&&posts>=requiredPosts,percent=Math.min(100,followers/target*100),label=platform.followersLabel.toLocaleLowerCase("tr-TR"),postLabel=platform.postsLabel.toLocaleLowerCase("tr-TR");
  const description=account.verified?"Hesabın doğrulandı":account.verificationYear===S.age?"Gelecek yıl yeniden başvurabilirsin":ready?"Şartlar tamamlandı · Ücretsiz başvur":target.toLocaleString("tr-TR")+" "+label+" ve "+requiredPosts+" "+postLabel+" gerekli · "+Math.min(posts,requiredPosts)+"/"+requiredPosts+" "+postLabel;
  return{ic:"✔️",t:"Mavi tik başvurusu",d:description,disabled:!!account.verified||!ready||account.verificationYear===S.age,after:'<div class="verification-progress"><div class="verification-progress-label"><span>'+target.toLocaleString("tr-TR")+' '+label+' hedefine ulaş</span><b>'+followers.toLocaleString("tr-TR")+' / '+target.toLocaleString("tr-TR")+'</b></div><div class="verification-progress-track" role="progressbar" aria-label="'+platform.followersLabel+' hedefi" aria-valuemin="0" aria-valuemax="'+target+'" aria-valuenow="'+Math.min(target,followers)+'"><i style="width:'+percent+'%"></i></div></div>',f:()=>applySocialVerification(id)};
}

function lifeFansAnnualRevenue(account,audience){
  const fee=lifeFansMonthlyFee(account);
  const conversion=.06/(1+fee/250);
  return Math.round(Math.max(0,audience)*conversion*fee*12*.8);
}

function lifeFansMonthlyFee(account){return Math.max(0,Number(account.subscriptionFee)||0)}

function openSocialAccount(id){
  if(!socialAdultAccess(id))return modal("18+ platform","Bu platformu kullanmak için 18 yaşında olmalısın.",[{t:"Kapat",p:1}]);
  const platform=SOCIAL_PLATFORMS.find(p=>p.id===id);if(!platform)return;
  S.socialMedia=S.socialMedia||{};
  if(!S.socialMedia[id])return createSocialAccount(id);
  pgOpen(()=>{const account=S.socialMedia[id];if(!account)return{title:platform.name.toUpperCase(),rows:[]};
    if(account.year!==S.age){account.year=S.age;account.yearPosts=0}
    return{title:platform.name.toUpperCase(),intro:socialProfileCard(account,platform)+(platform.adult?'<div class="social-adult-intro">'+(id==="lifefans"?'Abonelere özel paylaşım alanın.':'Video kanalın · 18+')+'</div>':''),rows:[
      {ic:"\uD83D\uDC65",t:"Takip et",d:"Tanıdıklarını bul ve takip et",f:()=>openSocialFollowing(id)},
      socialVerificationRow(id,account),
      ...(id==="lifefans"?[{ic:"💳",t:"Abonelik ücreti",d:lifeFansMonthlyFee(account)?TL(lifeFansMonthlyFee(account))+" / ay · %20 platform komisyonu":"Ücretsiz abonelik · Aylık ücretini belirle",f:setLifeFansSubscription}]:[]),
      {ic:"\u2728",t:"İçerik paylaş",d:"Yılda üç kez · Gönderi türünü seç",f:()=>chooseSocialPost(id)}
    ].filter(r=>!(platform.noFollowing&&r.t==="Takip et")).concat(platform.adult?[{ic:"⚙️",t:"Gönderi ayarları",d:(account.audience||(id==="lifefans"?"subscribers":"public"))==="subscribers"?"Yalnızca aboneler":account.audience==="unlisted"?"Listelenmemiş video":"Herkese açık",f:()=>openSocialPostSettings(id)}]:[])};
  });
}

function socialFame(){
  const accounts=S&&S.socialMedia?Object.values(S.socialMedia):[];
  const followers=accounts.reduce((sum,a)=>sum+Math.max(0,Number(a.followers)||0),0);
  return Math.min(100,Math.round(Math.sqrt(followers/1000000)*100));
}

function socialPostTypes(id){
  if(id==="lifefans")return[{id:"fanphoto",name:"📷 Fotoğraf paylaşımı",risk:.15,boost:1.2},{id:"fanvideo",name:"🎬 Özel video",risk:.2,boost:1.5},{id:"backstage",name:"✨ Kamera arkası",risk:.12,boost:1},{id:"fanlive",name:"🔴 Abonelere canlı yayın",risk:.25,boost:1.7}];
  if(id==="lifehub")return[{id:"hubvideo",name:"🎬 Video yükle",risk:.23,boost:1.5},{id:"hubclip",name:"▶️ Kısa klip",risk:.18,boost:1.2},{id:"hubseries",name:"📺 Video serisi",risk:.27,boost:1.8},{id:"hubpreview",name:"🎞️ Tanıtım videosu",risk:.12,boost:1}];
  return SOCIAL_POST_TYPES;
}

function socialAdultAccess(id){const platform=SOCIAL_PLATFORMS.find(p=>p.id===id);return !platform||!platform.adult||S.age>=18}

function openSocialPostSettings(id){
  const life=S,account=S.socialMedia&&S.socialMedia[id];if(!account||!socialAdultAccess(id)||S.dead)return;
  const fans=id==="lifefans";
  const options=fans?[{id:"subscribers",name:"Yalnızca aboneler"},{id:"public",name:"Herkese açık tanıtım"}]:[{id:"public",name:"Herkese açık"},{id:"unlisted",name:"Listelenmemiş video"}];
  modal("Gönderi ayarları",fans?"Yeni paylaşımlarını kimler görebilsin?":"Yüklediğin videoların görünürlüğünü seç.",options.map(o=>({t:o.name,p:account.audience===o.id?1:0,f:()=>{
    if(S!==life||S.dead||S.socialMedia[id]!==account)return;account.audience=o.id;render();pgDraw();modal("Gönderi ayarları",o.name+" seçildi.",[{t:"Kapat",p:1}]);
  }})).concat([{t:"Vazgeç"}]));
}
