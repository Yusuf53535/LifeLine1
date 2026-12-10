



function freshFootballTable(league){return FOOTBALL_LEAGUES[league].teams.map(team=>({team,o:0,g:0,b:0,m:0,a:0,y:0,p:0}))}

function runFootballTrial(position){
  if(!footballEligibility())return;
  if(!FOOTBALL_POSITIONS.includes(position))return footballTrial();
  if(S.h<70)return modal("Futbol seçmeleri","Seçmelere katılmak için sağlığın en az 70 olmalı.",[{t:"Tamam",p:1}]);
  const country=footballCountry(),life=S;
  const leagues=Object.keys(FOOTBALL_LEAGUES).filter(k=>FOOTBALL_LEAGUES[k].country===country);
  if(!leagues.length)return modal("Futbol seçmeleri","Bu ülkede futbol seçmeleri bulunamadı.",[{t:"Tamam",p:1}]);
  if(Math.random()>=Math.min(.9,.65+(S.h-70)/100)){line("Futbol seçmelerinden bu kez geçemedin.","bad");render();return modal("Seçme sonucu","Bu kez bir takımdan teklif gelmedi. Sağlığını geliştirip tekrar deneyebilirsin.",[{t:"Tamam",p:1}])}
  const roll=Math.random(),hasSuper=leagues.some(k=>FOOTBALL_LEAGUES[k].tier===0),tier=roll<.9?2:hasSuper&&roll>=.98?0:1,league=R(leagues.filter(k=>FOOTBALL_LEAGUES[k].tier===tier));
  const team=R(FOOTBALL_LEAGUES[league].teams),salary=Math.round((tier===0?rnd(1500000,3300000):tier===1?rnd(650000,1400000):rnd(300000,700000))*(CD[country]||CD["Türkiye"]).w*countryEconomy(country).wages);
  modal("Takım teklifi",team+" seni "+position+" olarak kadrosuna istiyor! "+country+" · "+FOOTBALL_LEAGUES[league].name+" · Yıllık maaş: "+TL(salary),[{t:"Takıma katıl",p:1,f:()=>{
    if(S!==life||!footballEligibility())return;
    if(footballCountry()!==country)return modal("Takım teklifi","Seçmelere katıldığın ülkeye geri dönmelisin.",[{t:"Tamam",p:1}]);
    S.footballPosition=position;
    S.job={n:"Profesyonel futbolcu · "+team,s:salary,sport:1,football:{team,league,country,position,season:1,completed:false,table:freshFootballTable(league)}};S.perf=50;
    line(team+" ile "+position+" olarak sözleşme imzaladın! ("+country+" · "+FOOTBALL_LEAGUES[league].name+")","gold");render();drawOcc();pgDraw();
    modal("Takıma katıldın",team+" oyuncususun. Meslekler > İşim üzerinden lig tablosunu görebilirsin.",[{t:"Tamam",p:1}]);
  }},{t:"Reddet"}]);
}
function simulateFootballSeason(){
  const f=S.job&&S.job.football;if(!f)return;
  if(f.completed){f.season++;f.table=freshFootballTable(f.league)}
  
  for(let i=0;i<f.table.length;i++)for(let j=i+1;j<f.table.length;j++)for(let leg=0;leg<2;leg++){
    const a=f.table[i],b=f.table[j],score=sportsFootballScore(a.team,b.team,Math.random,{team:f.team,performance:S.perf,home:leg?b.team:a.team}),ga=score.ga,gb=score.gb;a.o++;b.o++;a.a+=ga;a.y+=gb;b.a+=gb;b.y+=ga;
    if(ga>gb){a.g++;a.p+=3;b.m++}else if(gb>ga){b.g++;b.p+=3;a.m++}else{a.b++;b.b++;a.p++;b.p++}
  }
  f.completed=true;const ranked=rankFootballTable(f),place=ranked.findIndex(t=>t.team===f.team)+1;
  line(f.team+" sezonu "+place+". sırada tamamladı. ("+ranked[place-1].p+" puan)","gold");
}
function rankFootballTable(f){return f.table.slice().sort((a,b)=>b.p-a.p||(b.a-b.y)-(a.a-a.y)||b.a-a.a||a.team.localeCompare(b.team))}


function canStartCareer(){
  if(!S.job)return true;
  modal("Önce işinden ayrıl",S.job.n+" olarak çalışıyorsun. Başka bir işe veya spor takımına geçmeden önce Meslekler > İşim bölümünden istifa etmelisin.",[{t:"Tamam",p:1}]);return false;
}
// Fictional game pools inspired by NBA, European clubs and SV.LEAGUE.
// https://www.nba.com/teams https://www.cev.eu/club/ https://www.svleague.jp/en/
// Two game tiers per country; these pools are not official league memberships.
