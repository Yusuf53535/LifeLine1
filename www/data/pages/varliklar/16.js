function openAssets(){
  if(S.dead)return;
  if(S.age<18)return modal("Varlıklar","Varlık almak için 18 yaşında olmalısın.",[{t:"Kapat",p:1}]);
  PG=[];pgOpen(()=>{
    const tot=S.assets.reduce((a,n)=>a+((ALLA.find(x=>x.n===n)||{c:0}).c),0);
    return {title:"VARLIKLAR",
      intro:`<div class="row cur"><span class="ic">🏦</span><span class="tx"><b>Toplam değer: ${TL(tot)}</b><small>${S.assets.length?esc(S.assets.join(", ")):"Henüz hiçbir şeyin yok"}</small></span></div>`,
      rows:ASSETS.filter(c=>c.t!=="Tekneler"&&c.t!=="Lüks Eşyalar").map(c=>({ic:c.ic,t:c.t,d:c.d,f:()=>c.social?openSocialMedia():c.fin?openFinance():pgOpen(()=>({title:c.t.toUpperCase(),rows:c.items.map(x=>S.assets.includes(x.n)
        ?{ic:"✅",t:x.n,d:"Sahipsin · satış değeri "+TL(sellVal(x))+" · "+LX("durum %","condition %")+cond(x.n),ch:"",f:()=>modal(x.n,"Satış değeri "+TL(x.c*.85),[{t:"Sat",p:1,f:()=>{S.p+=Math.round(x.c*.85);removeOneAsset(x.n);line(x.n+" satıldı. (+"+TL(x.c*.85)+")","gold");render()}},{t:"Vazgeç"}])}
        :{ic:c.ic,t:x.n,d:TL(x.c)+" · "+fxTxt(x.fx),f:()=>modal(x.n,"Fiyat: "+TL(x.c),[{t:"Satın al",p:1,f:()=>{
          if(S.p<x.c){line("Yeterli paran yok: "+x.n,"bad");return}
          S.p-=x.c;S.assets.push(x.n);apply(x.fx);line(x.n+" satın aldın. (-"+TL(x.c)+", "+fxTxt(x.fx)+")","good");render()}},{t:"Vazgeç"}])})}))}))};
  });
}
