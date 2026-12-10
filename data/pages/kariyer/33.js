function ensureCareerProgress(){
  const job=S&&S.job;if(!job||job.sport||job.football||job.teamSport)return null;
  if(!job.career){
    job.career={base:job.b0||job.n,years:Math.max(0,job.ry||0),rankYears:Math.max(0,job.ry||0),level:Math.max(0,job.rk||0),lastAge:S.age};
    if(job.career.base==="Subay")job.mil=1;
  }
  const ladder=careerLadder(job),c=job.career;c.level=Math.min(c.level,ladder.length-1);
  job.b0=c.base;job.rk=c.level;job.ry=c.rankYears;job.n=ladder[c.level];return c;
}

function careerPromotionRequirements(){
  const c=ensureCareerProgress();if(!c)return null;
  return{years:S.job.mil?(c.base==="Subay"?Math.min(5,2+Math.floor(c.level/2)):2+Math.floor(c.level/3)):2+Math.floor(c.level/3),performance:S.job.mil?Math.min(85,55+c.level*4):Math.min(80,55+c.level*5)};
}

function promoteCareer(auto){
  const c=ensureCareerProgress();if(!c)return;
  const job=S.job,ladder=careerLadder(job),need=careerPromotionRequirements();
  if(c.level>=ladder.length-1){if(!auto)modal("Terfi", "Kariyerindeki en üst seviyedesin.",[{t:"Kapat",p:1}]);return false}
  if(c.rankYears<need.years||S.perf<need.performance){if(!auto)modal("Terfi şartları","Bu seviyede "+need.years+" yıl çalışmalı ve en az %"+need.performance+" performansa sahip olmalısın. Kıdemin: "+c.rankYears+" yıl.",[{t:"Kapat",p:1}]);return false}
  if(!auto){if(job.promotionAskedAge===S.age)return modal("Terfi","Bu yıl zaten terfi istedin.",[{t:"Kapat",p:1}]);job.promotionAskedAge=S.age}
  c.level++;c.rankYears=0;job.rk=c.level;job.ry=0;job.n=ladder[c.level];job.s=Math.round(job.s*(job.mil?1.06:1.05));
  if(typeof H==="function")H().promo++;apply({m:5});
  const message="Yeni "+(job.mil?"rütben":"unvanın")+": "+job.n+". Yıllık brüt maaş: "+TL(job.s)+".";
  line(message,"gold");render();
  queueResultNotice(job.mil?"Rütben yükseldi":"Terfi aldın",message);return true;
}

function advanceCareerProgress(){
  const c=ensureCareerProgress();if(!c||c.lastAge>=S.age||S.jail>0)return;
  const elapsed=S.age-c.lastAge;c.lastAge=S.age;c.years+=elapsed;c.rankYears+=elapsed;S.job.ry=c.rankYears;
  const need=careerPromotionRequirements();
  // Qualified workers progress automatically; low performance delays promotion.
  if(c.rankYears>=need.years&&S.perf>=need.performance)promoteCareer(true);
}
