const assert=require('node:assert/strict'),vm=require('node:vm');
const {loadGame,root}=require('./check-game-data.cjs');
const {context}=loadGame(root,true);
vm.runInContext(`(()=>{
 const verify=(v,m)=>{if(!v)throw Error(m)};
 verify(DATING_TRAITS.length===50&&new Set(DATING_TRAITS.map(t=>t[0])).size===50,'50 benzersiz özellik');
 S={age:17,people:[],f:0,orient:'straight',city:'Bursa',home:'Türkiye',g:50};
 verify(!datingAvailable(),'Yaş sınırı');S.age=25;
 for(const orient of ['straight','gay','bi']){S.orient=orient;for(let i=0;i<50;i++){const p=datingProfile();verify(p.pa>=18&&okG(p.f),'Profil yaş/yönelim');verify(new Set(p.personalityTraits).size===3,'Profil özellikleri')}}
 S.orient='straight';const originalRandom=Math.random;Math.random=()=>0;
 const p=datingCurrent();verify(datingSwipe('right',p.id),'Beğen');verify(!datingSwipe('right',p.id),'Çift tıklama');
 verify(datingState().matches.length===1,'Eşleşme');verify(datingTalk(p.id),'Sohbet');verify(!datingTalk(p.id),'Sohbet sınırı');
 S=JSON.parse(JSON.stringify(S));verify(datingState().matches[0].id===p.id,'Kayıt');
 for(let i=1;i<20;i++){const q=datingCurrent();verify(datingSwipe('left',q.id),'Kaydır')}
 verify(!datingCurrent()&&datingState().swipes===20,'Yıllık sınır');
 S.age++;verify(datingState().swipes===0&&datingCurrent(),'Yıl yenilenmesi');
 verify(datingAge(datingState().matches[0])===p.pa+1,'Profil yaşlanması');
 verify(datingSwipeDirection(90,10)==='right'&&datingSwipeDirection(-90,10)==='left','Yatay hareket');
 verify(!datingSwipeDirection(20,100)&&!datingSwipeDirection(90,100),'Dikey hareket kaydırmasın');
 modal=()=>{};let asked=0;askOut=q=>{asked++;S.partner={from:q.id,n:q.n,b:q.b}};render=()=>{};pgDraw=()=>{};queueLifeSave=()=>{};
 const match=datingState().matches[0];datingAsk(match.id);verify(asked===1&&S.partner.personalityTraits.length===3,'Çıkma teklifi');
 datingAsk(match.id);verify(asked===1,'Mevcut partner korunmalı');
 S.jail=1;verify(!datingTalk(match.id)&&!datingSwipe('left',datingCurrent().id),'Hapis sınırı');Math.random=originalRandom;
})()`,context);
assert(true);console.log('Flört uygulaması: yaş, yönelim, kayıt, eşleşme, ilişki ve kaydırma kontrolleri geçti.');
