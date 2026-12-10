function adoptionBlock(life){
 if(life.dead||life.age<18||life.jail>0)return "Evlat edinmek için yetişkin ve serbest olmalısın.";
 if(life.kidYear===life.age)return "Bu yıl aile kurma hakkını kullandın.";
 if(life.people.filter(person=>!person.dead&&["Kız","Oğul"].includes(person.role)).length>=5)return "Ailende zaten beş çocuk var.";
 if(life.p<ADOPTION_COST)return "Evlat edinmek için yeterli paran yok.";
 return "";
}

function completeAdoption(life,profile){
 if(S!==life||life.adoptionProfiles?.age!==life.age||!life.adoptionProfiles.children.includes(profile)||adoptionBlock(life))return false;
 const surname=life.name.split(" ").slice(-1)[0];
 const child=Pn(profile.female?"Kız":"Oğul",profile.name+" "+surname,profile.female?1:0,profile.age,85);
 if(life.partner&&relationshipAge(life.partner)>=18){child.par=life.partner.n;child.parF=pfOf(life.partner);life.partner.b=cl(life.partner.b+10)}
 life.p-=ADOPTION_COST;life.kidYear=life.age;life.people.push(child);apply({m:12});
 line(child.n+" ailene katıldı. (-"+TL(ADOPTION_COST)+")","gold");render();pgDraw();return true;
}

function openAdoption(){
 const life=S;
 if(life.age<18||life.dead||life.jail>0)return;
 if(life.adoptionProfiles?.age!==life.age)life.adoptionProfiles={age:life.age,children:[[1,true],[4,false],[7,true],[10,false]].map(([age,female])=>({age,female,name:FN(female).split(" ")[0]}))};
 pgOpen(()=>{
  if(S!==life||life.dead)return {title:"EVLAT EDİNME",rows:[]};
  const blocked=adoptionBlock(life);
  return {title:"EVLAT EDİNME",rows:[
   ...(blocked?[{ic:"ℹ️",t:blocked,d:"Başvuru ücreti "+TL(ADOPTION_COST),disabled:true}]:[]),
   ...life.adoptionProfiles.children.map(profile=>({ic:"👤",t:esc(profile.name),d:profile.age+" yaş · "+(profile.female?"Kız":"Erkek")+" · "+TL(ADOPTION_COST),disabled:!!blocked,f:()=>{
    if(S!==life||adoptionBlock(life))return;
    modal("Evlat edin",profile.name+" ailenize katılsın mı? Başvuru ücreti "+TL(ADOPTION_COST)+".",[
     {t:"Evlat edin",p:1,f:()=>completeAdoption(life,profile)},{t:"Vazgeç"}
    ]);
   }}))
  ]};
 });
}
