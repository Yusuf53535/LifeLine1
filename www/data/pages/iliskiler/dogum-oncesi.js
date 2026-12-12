// Aynı yıl içinde ilerleyen doğum öncesi karar; karar verilmeden çocuk eklenmez.
function beginPrenatalReview(child,parent){
 if(S.pendingPregnancy)return openPrenatalReview();
 S.pendingPregnancy={id:'pregnancy:'+child.id,child,parent:{n:parent.n,f:parent.f,id:parent.id,from:parent.from},age:S.age,
  detected:!!child.disability&&Math.random()<.65,reviewed:false,consent:S.f===1||S.f===true||Math.random()<.75};
 queueLifeSave();openPrenatalReview();
}
function prenatalParent(record){
 const p=record.parent;
 return S.partner&&S.partner.n===p.n&&(p.from==null||S.partner.from===p.from)?S.partner:(S.people||[]).find(q=>q.id===(p.id??p.from))||null;
}
function prenatalValid(id){return S&&!S.dead&&S.pendingPregnancy?.id===id}
function prenatalText(record){
 const condition=record.detected?supportDetails(record.child):null;
 return (condition?'Doğum öncesi değerlendirmede '+condition.name.toLocaleLowerCase('tr-TR')+' ile ilişkili olabilecek bir bulgu var.':'Değerlendirmede belirgin bir bulgu saptanmadı.')+
  '\nTarama kesin tanı değildir; bazı destek ihtiyaçları doğumdan sonra anlaşılabilir.'+
  (record.reviewed?'\nUzman görüşmesi tamamlandı. İzlem ve destek seçeneklerini konuştunuz.':'')+
  (!record.consent?'\nGebeliği taşıyan partnerin sonlandırmayı istemiyor.':'');
}
function openPrenatalReview(){
 const record=S?.pendingPregnancy;if(!record||S.dead)return;
 const life=S,id=record.id,cost=Math.max(1,Math.round(2000*wm()));
 const valid=()=>S===life&&prenatalValid(id);
 const buttons=[
  {t:'Gebeliği sürdür',p:1,f:()=>{if(valid())completePrenatalPregnancy(id)}},
  {t:record.reviewed?'Uzman görüşü alındı':'Uzmanla görüş',sub:record.reviewed?'Destek planını değerlendirdiniz':TL(cost),f:()=>{
   if(!valid())return;if(record.reviewed)return openPrenatalReview();
   if(S.p<cost)return modal('Uzman görüşü','Bu görüşme için yeterli paran yok.',[{t:'Geri dön',p:1,f:openPrenatalReview}]);
   S.p-=cost;record.reviewed=true;queueLifeSave();openPrenatalReview();
  }}
 ];
 if(record.consent)buttons.push({t:'Gebeliği sonlandır',f:()=>{
  if(!valid())return;
  modal('Gebeliği sonlandır','Bu kararla doğum gerçekleşmeyecek. Kararını onaylıyor musun?',[
   {t:'Kararımı onayla',f:()=>{if(valid())endPrenatalPregnancy(id)}},{t:'Geri dön',p:1,f:openPrenatalReview}
  ]);
 }});
 buttons.push({t:'Daha sonra karar ver',f:()=>{if(valid())queueLifeSave()}});
 modal('Doğum öncesi değerlendirme',prenatalText(record),buttons);
}
function completePrenatalPregnancy(id){
 if(!prenatalValid(id))return false;
 const record=S.pendingPregnancy,child=record.child,parent=prenatalParent(record);
 S.pendingPregnancy=null;
 if((S.people||[]).some(p=>p.id===child.id))child.id=++PID;
 S.people.push(child);
 if(parent&&!parent.dead)parent.b=cl(parent.b+10);
 apply({m:12});line(child.n+' dünyaya geldi! ('+(child.f?'Kızın':'Oğlun')+')','gold');
 render();queueLifeSave();nameKid(child,true);return true;
}
function endPrenatalPregnancy(id){
 if(!prenatalValid(id)||!S.pendingPregnancy.consent)return false;
 const record=S.pendingPregnancy;
 (S.pregnancyHistory??=[]).unshift({age:S.age,outcome:'terminated',finding:record.detected});S.pregnancyHistory=S.pregnancyHistory.slice(0,20);
 S.pendingPregnancy=null;line('Gebelik sonlandırıldı.','info');render();queueLifeSave();return true;
}
const pgOpenBeforePrenatal=pgOpen;pgOpen=function(builder){return pgOpenBeforePrenatal(()=>{
 const page=builder();if(S?.pendingPregnancy&&['AKTİVİTELER','ACTIVITIES'].includes(page.title))page.rows.unshift({ic:'🩺',t:'Doğum öncesi değerlendirme',d:'Bekleyen gebelik kararı',f:openPrenatalReview});return page;
})};
const yearBeforePrenatal=nextYear;nextYear=function(){if(S?.pendingPregnancy&&!S.dead){openPrenatalReview();return}return yearBeforePrenatal()};
const renderBeforePrenatal=render;render=function(){if(S?.pendingPregnancy)PID=Math.max(PID,Number(S.pendingPregnancy.child.id)||0);return renderBeforePrenatal()};
$('next').onclick=nextYear;
