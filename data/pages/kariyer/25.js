function promote(auto){
  const j=rk(S.job),need=55+j.rk*7,T=LX("Terfi","Promotion");
  if(j.rk>=5)return modal(T,LX("Zaten kariyerin zirvesindesin.","You are already at the top of your career."),OK);
  if(!auto){
    if(j.ry<2)return modal(T,LX("Terfi için bu basamakta en az 2 yıl çalışmalısın.","You must work at least 2 years at this level to be promoted."),OK);
    if(S.perf<need)return modal(T,LX("Terfi için performansın en az şu kadar olmalı: %","Your performance must be at least: %")+need,OK);
    if(Math.random()>.35+S.perf/250+(S.grad?.1:0)){apply({m:-3});j.ry=1;line(LX("Terfi talebin reddedildi.","Your promotion request was rejected.")+" ("+fxTxt({m:-3})+")","bad");render();return}
  }
  j.rk++;j.ry=0;j.n=RK[j.rk]+j.b0;j.s=Math.round(j.s*1.25);H().promo++;apply({m:6});
  line(LX("Terfi ettin! Yeni unvanın: ","You were promoted! Your new title: ")+j.n+" · "+TL(j.s)+" ("+fxTxt({m:6})+")","gold");render();
}
