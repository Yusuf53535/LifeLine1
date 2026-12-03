// Kulüp gücü + küçük yıllık form + sınırlı oyuncu katkısı; rastgele sürprizler korunur.
function clubStrength(sport,team){return CLUB_STRENGTHS[sport]&&CLUB_STRENGTHS[sport][team]||70}
function sportsMatchStrength(sport,team,player){
 let hash=0;for(const c of team+":"+(S?.age??0))hash=(hash*31+c.charCodeAt(0))>>>0;
 const career=S&&S.job&&(S.job.football||S.job.teamSport);const availability=career&&career.team===team?career.availability??1:1;
 return clubStrength(sport,team)+(sport==='football'?hash%5-2:hash%7-3)+(player&&player.team===team?Math.max(-3,Math.min(3,((Number(player.performance)||50)-50)*.06*availability)):0);
}
function sportsPoisson(mean,random){let n=0,p=1;const limit=Math.exp(-mean);do{n++;p*=Math.max(.000001,Math.min(.999999,random()))}while(p>limit&&n<12);return Math.min(8,n-1)}
function sportsFootballScore(a,b,random=Math.random,player){
 const coaching=player&&(player.team===a||player.team===b)?player.plan:null;
 const training=coaching?.training;
 const signings=coaching?.signings||[];
 const strengthBonus=(training?.strength||0)+signings.reduce((sum,player)=>sum+player.strength,0);
 const difference=sportsMatchStrength('football',a,player)-sportsMatchStrength('football',b,player)
   +strengthBonus*(player?.team===a?1:-1);
 const tempo=coaching?.style.tempo||1;
 const mean=(team,gap)=>{
  const side=player?.team===team?'attack':'defense';
  const focus=(training?.[side]||1)*(coaching?.formation?.[side]||1)
    *signings.reduce((factor,player)=>factor*(player[side]||1),1);
  const home=player?.home===team?1.1:1;
  return Math.max(.22,Math.min(3.8,1.25*Math.exp(gap/24)*home*tempo*focus));
 };
 const ga=sportsPoisson(mean(a,difference),random);
 const gb=sportsPoisson(mean(b,-difference),random);
 return {ga,gb};
}
function sportsTeamScore(sport,a,b,random=Math.random,player){
 const difference=sportsMatchStrength(sport,a,player)-sportsMatchStrength(sport,b,player);
 if(sport==='basketball'){
   const pace=80+Math.round(random()*18),margin=Math.round(difference*.7+(random()+random()-1)*28);
   let ga=Math.max(45,pace+Math.round(margin/2)),gb=Math.max(45,pace-Math.round(margin/2));
   if(ga===gb){if(random()<1/(1+Math.exp(-difference/10)))ga++;else gb++}return {ga,gb};
 }
 let ga=0,gb=0;const chance=Math.max(.12,Math.min(.88,1/(1+Math.exp(-difference/14))));
 while(ga<3&&gb<3){if(random()<chance)ga++;else gb++}return {ga,gb};
}
