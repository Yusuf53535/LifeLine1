

const rk=j=>{if(!j)return j;j.b0=j.b0||j.n;j.rk=j.rk||0;j.ry=j.ry||0;return j};

const _jw=jobWork;
jobWork=function(){
  const j=rk(S.job);if(!j)return;
  if(j.part||j.mil)return _jw();
  modal(j.n,LX("Basamak ","Level ")+(j.rk+1)+"/6 · "+(j.rk<5?LX("Sonraki: ","Next: ")+RK[j.rk+1]+j.b0:LX("Zirvedesin","You're at the top"))+"\n"+LX("Basamakta geçen yıl: ","Years at this level: ")+j.ry+" · "+LX("Performans: ","Performance: ")+S.perf+"%",[
    {t:LX("Terfi iste","Ask for a promotion"),sub:LX("Performans ve kıdeme bağlı","Depends on performance and seniority"),f:()=>promote(false)},
    {t:LX("Diğer işlemler","Other actions"),f:_jw},...OK]);
};
/* --- dünya olayları --- */
