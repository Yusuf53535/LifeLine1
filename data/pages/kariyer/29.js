function jobExtra(r){
  const j=S.job;if(!j)return;const i=r.rows.findIndex(x=>x.ic==="🚪"),cc=Math.round(j.s*.04);
  r.rows.splice(i<0?r.rows.length:i,0,
   ro8("🎓",L8("Kurs / sertifika","Course / certificate"),TL(cc)+L8(" · Performans ve zeka artar"," · Boosts performance and smarts"),rp(()=>{
     if(S.courseY===S.age){line(L8("Bu yıl zaten bir kursa katıldın.","You already took a course this year."),"bad");return}
     if(S.p<cc){line(L8("Yeterli paran yok.","Not enough money."),"bad");return}
     S.courseY=S.age;S.p-=cc;const g=rnd(5,9);S.perf=cl(S.perf+g);apply({z:2,m:-1});S.certs=(S.certs||0)+1;
     line(L8("Kursa katıldın. (-","You took a course. (-")+TL(cc)+", +"+g+"% "+L8("performans","performance")+", "+fxTxt({z:2,m:-1})+")","good");render()})),
   ro8("🤝",L8("Mülakata katıl","Interview elsewhere"),L8("Daha yüksek maaşlı teklif alabilirsin","You may land a better-paid offer"),rp(()=>{
     if(S.intvY===S.age){line(L8("Bu yıl zaten mülakatlara girdin.","You already interviewed this year."),"bad");return}
     S.intvY=S.age;const ch=Math.min(.75,.15+S.perf/250+S.z/400+(S.grad?.08:0)+Math.min(.15,(S.certs||0)*.03)+Math.max(0,...(S.advancedDegrees||[]).filter(d=>j.d?.includes(d.id)).map(d=>d.level*.04)));
     if(Math.random()<ch){const up=rnd(5,10);S.job.s=Math.round(S.job.s*(1+up/100));S.perf=50;S.cw=[];S.cwJob=null;apply({m:6});
       line(L8("Başka bir şirketten daha iyi bir teklif aldın! Maaşın arttı: %","You got a better offer from another company! Your salary rose: %")+up+" · "+TL(S.job.s)+" ("+fxTxt({m:6})+")","gold")}
     else{apply({m:-2});line(L8("Mülakattan olumlu dönüş alamadın.","The interview didn't lead to an offer.")+" ("+fxTxt({m:-2})+")","bad")}
     render()})));
}
