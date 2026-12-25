function relationshipListBar(value){
  const bond=cl(Number(value)||0);
  return '<span class="list-relationship"><span class="list-relationship-track" role="progressbar" aria-label="İlişki" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+bond+'"><i style="width:'+bond+'%"></i></span><span class="list-relationship-value">'+bond+'%</span></span>';
}

function orientMenu(){
  modal("Cinsel yönelim","Kimlerle ilişki kurmak istediğini seç. Tanışacağın ve sevgili olabileceğin kişileri belirler.",
   Object.keys(OR).map(k=>({t:OR[k],sub:S.orient===k?"Şu an seçili":"",f:()=>{S.orient=k;line("Cinsel yöneliminin "+OR[k]+" olduğuna karar verdin.");render()}})).concat([{t:"Kapat",p:1}]));
}

function haveKid(P,opp){
  if(S.pendingPregnancy)return openPrenatalReview();
  if(opp&&(S.age<18||relationshipAge(P)<18))return;
  if((S.people||[]).filter(x=>!x.dead&&(x.role==="Oğul"||x.role==="Kız")).length>=5){line("Zaten kalabalık bir ailen var, daha fazla çocuğa bakamazsın.","bad");return}
  if(S.kidYear===S.age){line("Bu yıl zaten denedin, gelecek yıl tekrar dene.","bad");return}
  if(opp){
    if(S.age>50){line("Bu yaştan sonra çocuk sahibi olmak mümkün görünmüyor.","bad");return}
    S.kidYear=S.age;
    const ch=Math.max(.05,Math.min(.8,.5+(S.married?.15:0)+(S.age<=30?.1:0)-(S.age>35?.15:0)-(S.age>42?.25:0)));
    if(Math.random()>=ch){apply({m:-2});line("Bu yıl çocuk sahibi olamadınız. (-2 mutluluk)","bad");render();return}
    if(S.p>=30000)S.p-=30000;
  }else{
    if(S.p<200000){line("Evlat edinmek için yeterli paran yok.","bad");return}
    S.kidYear=S.age;S.p-=200000;
  }
  const f=Math.random()<.5,sn=S.name.split(" ")[1]||"",n=FN(f)+" "+sn;
  const kq=Pn(f?"Kız":"Oğul",n,f?1:0,0,85);kq.par=P.n;kq.parF=pfOf(P);kq.biologicalParentsRelated=!!(opp&&allowedMarriageRelative(P));if(opp){birthTraits(kq,P);assignBirthSupport(kq,P);beginPrenatalReview(kq,P);return}S.people.push(kq);
  P.b=cl(P.b+10);apply({m:12});
  line((opp?n+" dünyaya geldi!":n+" ailene katıldı!")+" ("+(f?"Kızın":"Oğlun")+") (+12 mutluluk, -"+TL(opp?30000:200000)+")","gold");
  render();nameKid(kq,opp);
}

