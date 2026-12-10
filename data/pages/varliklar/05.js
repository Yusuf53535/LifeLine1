function assetMenu(){
  if(S.dead)return;
  if(S.age<18){modal("Varlıklar","Varlık almak için 18 yaşında olmalısın.",[{t:"Kapat",p:1}]);return}
  const b=AST.filter(x=>!S.assets.includes(x.n)).map(x=>({t:x.n,sub:TL(x.c)+" · "+fxTxt(x.fx),f:()=>{
    if(S.p<x.c){line("Yeterli paran yok: "+x.n,"bad");return}
    S.p-=x.c;S.assets.push(x.n);apply(x.fx);line(x.n+" satın aldın. (-"+TL(x.c)+", "+fxTxt(x.fx)+")","good");render()}}));
  b.push({t:"Kapat",p:1});
  modal("Varlıklar",S.assets.length?"Sahip olduklarım: "+S.assets.join(", "):"Henüz hiçbir şeyin yok.",b);
}
