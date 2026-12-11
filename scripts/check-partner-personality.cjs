const vm=require('node:vm'),{loadGame,root}=require('./check-game-data.cjs');
const {context}=loadGame(root,true);
vm.runInContext(`(()=>{
 const verify=(ok,message)=>{if(!ok)throw Error(message)};
 const events=EV.filter(e=>e.personalityEvent);
 verify(events.length===300,'Tam 300 kişilik olayı');
 verify(new Set(events.map(e=>e.t)).size===300,'Olay başlıkları benzersiz');
 verify(PARTNER_PERSONALITIES.length===50,'50 kişilik');
 S={name:'Test',age:30,p:100000,m:50,h:80,g:50,z:50,home:'Türkiye',city:'Bursa',people:[],seen:[],once:[],f:0,orient:'straight',partner:{n:'Deniz Test',pa:30,b:50,f:1}};
 const ids=ensurePartnerPersonality(S.partner).slice();
 verify(ids.length===3,'Normal sevgilinin kişiliği');
 const saved=JSON.stringify(S);S=JSON.parse(saved);verify(JSON.stringify(ensurePartnerPersonality(S.partner))===JSON.stringify(ids),'Kayıt kişiliği korur');
 const q=Pn('Arkadaş','Ece Test',1,30,80);S.people.push(q);ensurePartnerPersonality(q);S.partner={n:q.n,f:1,pa:30,from:q.id,b:70};
 verify(JSON.stringify(ensurePartnerPersonality(S.partner))===JSON.stringify(q.personalityTraits),'Tanışıklık kişiliği korunur');
 for(let id=0;id<50;id++){
  S.partner={n:'Ece Test',pa:30,b:60,f:1,personalityTraits:[id]};ensurePartnerPersonality(S.partner);
  const own=events.filter(e=>e.personalityTrait===id);verify(own.length===6,'Kişilik başına altı olay');
  for(const event of own){verify(event.f(),'Doğru özellikte olay açılır');verify(event.c.length>=2&&event.c.length<=4,'Seçenek sınırı');verify(event.d().includes(PARTNER_PERSONALITIES[id][0]),'Özellik açıklanır')}
 }
 S.partner={n:'Deniz Test',pa:30,b:50,f:1,personalityTraits:[14,7,23]};
 const event=events.find(e=>e.personalityTrait===14),wrong=events.find(e=>!ensurePartnerPersonality(S.partner).includes(e.personalityTrait));
 verify(!wrong.f(),'Alakasız kişiliğin olayı açılmaz');
 modal=()=>{};line=()=>{};queueLifeSave=()=>{};
 event.d();const before=S.partner.b;event.c[0].run();verify(S.partner.b>before,'Seçim ilişkiyi etkiler');const after=S.partner.b;event.c[0].run();verify(S.partner.b===after,'Tekrarlı sonuç engellenir');
 const memory=relationMemory(S.partner);verify(memory.entries.length>0,'Olay geçmişe yazılır');
 const partner=S.partner,oldIds=partner.personalityTraits.slice();const former=archiveFormerPartner(partner,false);
 verify(JSON.stringify(former.personalityTraits)===JSON.stringify(oldIds),'Ayrılık kişiliği korur');
 S.partner={n:'Başka',pa:30,b:50,f:1};event.c[0].run();verify(S.partner.b===50,'Eski pencere yeni partneri etkilemez');
 S.partner=null;verify(events.every(e=>!e.f()),'Partnersiz kişilik olayı yok');
 S.partner=partner;S.married=true;verify(partnerPersonalityHtml(S.partner).includes('Cimri'),'Eş kartında kişilik');
 for(let n=0;n<200;n++){const p={n:'Kişi '+n,f:n%2};const a=ensurePartnerPersonality(p);verify(a.length===3&&new Set(a).size===3,'Üç farklı özellik');verify(!PERSONALITY_OPPOSITES.some(pair=>pair.every(i=>a.includes(i))),'Zıt özellikler birlikte atanmaz')}
})()`,context);
console.log('300 olay, kişilik koşulları, kayıt, ayrılık, eş görünümü ve seçim etkileri geçti.');
