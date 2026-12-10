function activities(){
  if(S.dead)return;
  const a=S.age,b=[];
  const run=(fx,msg,cost)=>()=>{
    if(cost&&S.p<cost){line("Yeterli paran yok.","bad");return}
    apply(fx);line(msg+" ("+fxTxt(fx)+")",fx.h<0||fx.m<0?"bad":"good");render();check()};
  if(a>=5){
    b.push({t:"Kitap oku",sub:"+3 zeka, +2 mutluluk",f:run({z:3,m:2},"Kitap okudun.")});
    b.push({t:"Spor yap",sub:"+4 sağlık, +2 görünüm",f:run({h:4,g:2},"Spor yaptın.")});
    b.push({t:"Arkadaşlarla vakit geçir",sub:"+6 mutluluk, -500 ₺",f:run({m:6,p:-500},"Arkadaşlarla çay içtin.",500)});
  }
  if(a>=10)b.push({t:"Doktora git",sub:"+8 sağlık, -3.000 ₺",f:run({h:8,p:-3000},"Check-up yaptırdın.",3000)});
  if(a>=16)b.push({t:"Kuaför / bakım",sub:"+6 görünüm, -2.000 ₺",f:run({g:6,p:-2000},"Bakım yaptırdın.",2000)});
  if(a>=18){
    b.push({t:"Şans oyunu oyna",sub:"1.000 ₺ risk, %40 şansla kazan",f:()=>{
      if(S.p<1000){line("Yeterli paran yok.","bad");return}
      if(Math.random()<.4){S.p+=2500;line("Kazandın! +"+TL(1500),"gold")}else{S.p-=1000;S.m=cl(S.m-3);line("Kaybettin. -"+TL(1000),"bad")}render()}});
  }
  b.push({t:"Kapat",p:1});
  modal("Aktiviteler","Ne yapmak istersin?",b);
}
