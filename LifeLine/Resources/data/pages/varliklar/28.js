function openOwned(name){
  const x=ALLA.find(z=>z.n===name);if(!x)return;const home=HOMES.includes(name);
  pgOpen(()=>{S.rent=S.rent||{};const rented=!!S.rent[name],inc=Math.round(x.c*.05),sv=Math.round(x.c*.85),rows=[];
    if(home)rows.push({ic:"🔑",t:rented?L7("Kiracıyı çıkar","Evict tenant"):L7("Kiraya ver","Rent it out"),d:rented?L7("Şu an kirada · yıllık ","Currently rented · yearly ")+TL(inc):L7("Yıllık kira geliri: ","Yearly rent income: ")+TL(inc),
      f:rp(()=>{if(rented){delete S.rent[name];line(name+L7(" için kiracı çıkarıldı."," – tenant removed."),"bad")}else{S.rent[name]=1;line(name+L7(" kiraya verildi. Yıllık gelir: "," rented out. Yearly income: ")+TL(inc),"gold")}render()})});
    rows.push({ic:"🏷️",t:L7("Sat","Sell"),d:L7("Satış değeri ","Sell value ")+TL(sv),f:()=>modal(name,L7("Satış değeri ","Sell value ")+TL(sv),[{t:L7("Sat","Sell"),p:1,f:rp(()=>{S.p+=sv;removeOneAsset(name);if(!assetCount(name))delete S.rent[name];PG.pop();line(name+L7(" satıldı. (+"," sold. (+")+TL(sv)+")","gold");render()})},{t:L7("Vazgeç","Cancel")}])});
    return{title:name,intro:'<div class="row cur"><span class="ic">'+(home?"🏠":"💎")+'</span><span class="tx"><b>'+esc(name)+'</b><small>'+L7("Değer: ","Value: ")+TL(x.c)+(home?' · '+L7("Kira: ","Rent: ")+(rented?L7("Kirada","Rented"):L7("Boş","Empty")):"")+'</small></span></div>',rows}})}
