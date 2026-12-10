function sportsCareer(){
  pgOpen(()=>({title:"SPOR KARİYERİ",intro:`<div class="row cur"><span class="ic">🏅</span><span class="tx"><b>Spor kariyeri</b><small>${S.age<18?"Profesyonel kariyer için 18 yaşında olmalısın.":S.uni?"Profesyonel kariyer için öğrenci olmamalısın.":"Bir branş seç ve takım seçmelerine katıl."}</small></span></div>`,
    rows:S.age<18||S.uni?[]:SPORTS.map(x=>({ic:x.ic,t:x.n,d:"Takım ve ligine göre sözleşme · Sağlık "+x.h+"+",f:()=>{
      if(S.dead||S.age<18||S.uni||!canStartCareer())return;
      if(x.n==="Profesyonel futbolcu")return footballTrial();
      return teamSportTrial(x.ic==="🏀"?"basketball":"volleyball");
    }}))}));
}
