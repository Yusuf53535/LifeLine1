function doAct(it){
  if(S.age<it.a)return modal(it.t,it.a+" yaşından sonra yapabilirsin.",[{t:"Kapat",p:1}]);
  if(it.special==="orient")return orientMenu();
  if(it.special==="travel")return travel();
  if(S.jail>0)return modal(it.t,"Hapisteyken bunu yapamazsın.",[{t:"Kapat",p:1}]);
  if(it.crime)return crime(it);
  if(it.special==="kill")return pickTarget(false);
  if(it.special==="hit")return pickTarget(true);
  if(it.cas)return casino(it.cas);
  if(it.gamble){
    const [bet,pr,mul]=it.gamble;
    if(S.p<bet){line("Yeterli paran yok.","bad");return}
    if(Math.random()<pr){const g=Math.round(bet*(mul-1));S.p+=g;line("Kazandın! (+"+TL(g)+")","gold")}
    else{S.p-=bet;S.m=cl(S.m-3);line("Kaybettin. (-"+TL(bet)+", -3 mutluluk)","bad")}
    render();return}
  const cost=S.age>=18?(it.c||0):0;
  if(cost>0&&S.p<cost){line("Yeterli paran yok.","bad");return}
  S.p-=cost;
  let fx=it.fx,msg=it.msg;
  if(it.risk&&Math.random()<it.risk[0]){fx=it.risk[1];msg="İşlem kötü sonuçlandı."}
  apply(fx);
  line(msg+" ("+(cost?"-"+TL(cost)+", ":"")+fxTxt(fx)+")",(fx.h<0||fx.m<0)?"bad":"good");
  render();check();
  if(it.popup&&!S.dead)modal(it.t,msg+" ("+fxTxt(fx)+")",[{t:"Tamam",p:1}]);
}

function openActs(){
  if(S.dead)return;
  PG=[];pgOpen(()=>({title:"AKTİVİTELER",rows:[...(tripsAllowed()?[{ic:"🧭",t:"Bugün ne yapsak?",d:S.tripAlbum?.done===S.age?"Bu yılın anısını gör":"3 ücretsiz plan · Tek başına veya birlikte",f:openDayTrips}]:[]),{ic:"🩺",t:"Sağlık günlüğü",d:"Hastalıklar, tedavi ve yıllık etkiler",f:openHealthJournal},...(hobbyAllowed()?[{ic:"🎨",t:"Hobiler",d:"Beceri geliştir, yarış ve madalya kazan",f:openHobbyClub}]:[]),...ACTS.map(c=>({ic:c.ic,t:c.t,d:c.d,f:()=>pgOpen(()=>({title:c.t.toUpperCase(),rows:c.items.map(it=>({
    ic:c.ic,t:it.t,d:it.special==="orient"?"Şu an: "+OR[S.orient]:it.special==="travel"?"Şu an: "+LOC().city:it.crime?"Yakalanırsan hapse girersin":it.special==="kill"?"Çok ağır sonuçları var":it.special==="investigation-files"?"Açık ve geçmiş suç dosyalarını gör":it.special==="hit"?"Bedel: "+TL(500000)+" ve üzeri":it.cas?"Bahsi sen belirle":it.gamble?"Şansını dene · %"+Math.round(it.gamble[1]*100)+" kazanma":((it.c&&S.age>=18?TL(it.c)+" · ":"")+fxTxt(it.fx||{})+(S.age<it.a?" · "+it.a+"+ yaş":"")),f:()=>doAct(it)}))}))}))]}));
}
