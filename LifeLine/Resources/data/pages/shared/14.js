


function runTeamSportTrial(sport,position){
  if(!canStartCareer()||S.dead)return;
  const cfg=TEAM_SPORTS[sport];if(!cfg||!cfg.positions.includes(position))return;
  if(S.age<18||S.uni||S.jail>0)return teamSportTrial(sport);
  if(S.h<cfg.health)return modal(cfg.name,"Sağlığın en az "+cfg.health+" olmalı.",[{t:"Tamam",p:1}]);
  const country=LOC().ctry,life=S;
  if(Math.random()>=Math.min(.9,.65+(S.h-cfg.health)/100))return modal("Seçme sonucu","Bu kez teklif gelmedi. Tekrar deneyebilirsin.",[{t:"Tamam",p:1}]);
  const tier=Math.random()<.9?2:1,ids=Object.keys(TEAM_SPORT_LEAGUES).filter(id=>{const l=TEAM_SPORT_LEAGUES[id];return l.country===country&&l.sport===sport&&l.tier===tier});
  if(!ids.length)return modal("Seçmeler","Bu ülkede takım bulunamadı.",[{t:"Tamam",p:1}]);
  const league=R(ids),l=TEAM_SPORT_LEAGUES[league],team=R(l.teams),salary=Math.round(cfg.salary*(tier===1?(.20+Math.random()*.28):(.05+Math.random()*.08))*(CD[country]||CD["Türkiye"]).w*countryEconomy(country).wages);
  modal("Takım teklifi",team+" seni "+position+" olarak istiyor! "+country+" · "+l.name+" · Yıllık "+TL(salary),[{t:"Takıma katıl",p:1,f:()=>{
    if(S!==life||!canStartCareer()||S.dead)return;
    if(LOC().ctry!==country||S.age<18||S.uni||S.jail>0)return modal("Takım teklifi","Teklifi kabul etmek için seçmelere katıldığın ülkede ve seçmelere uygun durumda olmalısın.",[{t:"Tamam",p:1}]);
    S.job={n:cfg.name+" · "+team,s:salary,sport:1,teamSport:{sport,country,league,team,position,season:1,completed:false,table:l.teams.map(team=>({team,o:0,g:0,m:0,a:0,y:0,p:0}))}};S.perf=50;
    line(team+" takımına "+position+" olarak katıldın!","gold");render();drawOcc();pgDraw();modal("Takıma katıldın","İşim bölümünden lig tablosunu görebilirsin.",[{t:"Tamam",p:1}]);
  }},{t:"Reddet"}]);
}
function simulateTeamSportSeason(){
  const f=S.job&&S.job.teamSport;if(!f)return;
  if(f.completed){f.season++;f.table=TEAM_SPORT_LEAGUES[f.league].teams.map(team=>({team,o:0,g:0,m:0,a:0,y:0,p:0}))}
  for(let i=0;i<f.table.length;i++)for(let j=i+1;j<f.table.length;j++)for(let leg=0;leg<2;leg++){
    const a=f.table[i],b=f.table[j];let ga,gb;
    const score=sportsTeamScore(f.sport,a.team,b.team,Math.random,{team:f.team,performance:S.perf});ga=score.ga;gb=score.gb;
    a.o++;b.o++;a.a+=ga;a.y+=gb;b.a+=gb;b.y+=ga;
    const win=ga>gb?a:b,loss=ga>gb?b:a;win.g++;loss.m++;
    if(f.sport==="basketball"){win.p+=2;loss.p++}else{win.p+=Math.min(ga,gb)===2?2:3;loss.p+=Math.min(ga,gb)===2?1:0}
  }
  f.completed=true;const rank=f.table.slice().sort((a,b)=>b.p-a.p||b.g-a.g||(b.a-b.y)-(a.a-a.y));line(f.team+" sezonu "+(rank.findIndex(t=>t.team===f.team)+1)+". sırada tamamladı.","gold");
}


