function rentIncomeYear(n,x){
  S.cond=S.cond||{};
  if(Math.random()<.06){line(n+L8(" kiracısı bu yıl kirayı ödemedi."," – the tenant didn't pay rent this year."),"bad");return 0}
  if(Math.random()<.1){const d=rnd(8,18);S.cond[n]=Math.max(5,cond(n)-d);line(n+L8(" kiracısı eve zarar verdi. (durum -%"," – the tenant damaged the property. (condition -%")+d+")","bad")}
  return rentInc(x);
}

function openMyAssets(){
  pgOpen(()=>{
    S.rent=S.rent||{};
    const own=S.assets.filter(n=>getA(n)),tot=own.reduce((t,n)=>t+sellVal(getA(n)),0),ri=own.filter(n=>S.rent[n]).reduce((t,n)=>t+rentInc(getA(n)),0);
    return{title:L8("MÜLKLERİM","MY PROPERTIES"),
     intro:'<div class="row cur"><span class="ic">🗝️</span><span class="tx"><b>'+L8("Toplam satış değeri: ","Total sale value: ")+TL(tot)+'</b><small>'+(own.length?L8("Yıllık kira geliri: ","Yearly rent income: ")+TL(ri):L8("Henüz mülkün yok","You own no properties yet"))+'</small></span></div>',
     rows:[...new Set(own)].map(n=>{const x=getA(n);return ro8(ICO[kindOf(n)],n,assetCount(n)+" adet · "+L8("Durum %","Condition %")+cond(n)+" · "+L8("Değer: ","Value: ")+TL(sellVal(x))+(S.rent[n]?" · "+L8("Kirada","Rented"):""),()=>openOwned(n))})}});
}
