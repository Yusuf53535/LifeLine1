function severeIllnessRisk(disease,treated){return disease.fatality*(treated?.28:1)}

function advanceSeriousIllnesses(){
 if(S.illnessTickAge===S.age)return false;S.illnessTickAge=S.age;
 const recovered=new Set();
 for(const status of S.dis||[]){
  const disease=dget(status.id);if(!disease?.newCondition)continue;
  status.years=(status.years||0)+1;
  if(status.t&&disease.minYears&&status.years>=disease.minYears&&Math.random()<disease.recovery){
   recovered.add(status.id);line(disease.n+" tedavisi sonrası hastalığın aktif dönemi sona erdi.","good");continue;
  }
  const progression=disease.fatality?Math.min(2,1+(status.years-1)*.04):1;
  const damage=status.t?Math.max(1,Math.round(disease.sev*.25)):disease.sev;
  apply({h:-damage});
  if(status.t){const fee=Math.round(disease.c*CF()/4);S.p-=fee;line(disease.n+" takip ve tedavi gideri: -"+TL(fee))}
  if(disease.fatality&&Math.random()<severeIllnessRisk(disease,status.t)*progression){
   die(disease.n+" komplikasyonları nedeniyle hayatını kaybettin.");return true;
  }
  if(S.h<=0){die(disease.n+" nedeniyle sağlığın tükendi.");return true}
  line(disease.n+" · "+status.years+". yıl · "+(status.t?"Tedavi sürüyor":"Tedavi uygulanmıyor")+" · -"+damage+" sağlık","bad");
 }
 S.dis=(S.dis||[]).filter(x=>!recovered.has(x.id));return false;
}

function onset(treat){
  const d=S.dp,c=Math.round(d.c*CF());S.dis=S.dis||[];H().dis.push(d.n);
  if(treat&&S.p>=c){S.p-=c;
    if(Math.random()<(d.minYears?0:d.ac?1:d.id==="kan"?.35:.1)){line(LX("Tedavi işe yaradı, tamamen iyileştin. (-","Treatment worked and you fully recovered. (-")+TL(c)+")","good");return}
    S.dis.push({id:d.id,t:1});line(LX("Tedaviye başladın, hastalık kontrol altında. (-","You started treatment and the illness is under control. (-")+TL(c)+")","good")}
  else{if(treat)line(LX("Tedavi için yeterli paran yok.","You can't afford the treatment."),"bad");S.dis.push({id:d.id,t:0});line(LX("Tedavi olmadın, hastalık ilerleyebilir.","You skipped treatment; the illness may get worse."),"bad")}
}
