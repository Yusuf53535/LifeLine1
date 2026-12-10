function relMenu(){
  if(S.dead)return;
  const a=S.age,P=S.partner,b=[];
  const d=(t,sub,f)=>b.push({t,sub,f});
  const pay=c=>{if(a>=18){if(S.p<c){line("Yeterli paran yok.","bad");return false}S.p-=c}return true};
  d("Anneyle vakit geçir","Bağ: "+S.rel.anne+"/100",()=>{S.rel.anne=cl(S.rel.anne+8);apply({m:3});line("Annenle çay içip sohbet ettin. (+3 mutluluk)","good");render()});
  d("Babanla vakit geçir","Bağ: "+S.rel.baba+"/100",()=>{S.rel.baba=cl(S.rel.baba+8);apply({m:3});line("Babanla maç izledin. (+3 mutluluk)","good");render()});
  if(a>=5)d("Arkadaşınla buluş","Bağ: "+S.rel.arkadas+"/100"+(a>=18?" · -500 ₺":""),()=>{if(!pay(500))return;S.rel.arkadas=cl(S.rel.arkadas+10);apply({m:5});line("Arkadaşınla buluştun. (+5 mutluluk)","good");render()});
  if(a>=16&&!P)d("Biriyle tanış","Görünümün şansını etkiler",()=>{
    if(Math.random()<.25+S.g/200){const pf=pickG(),n=FN(pf).split(" ")[0];S.partner={n,b:rnd(40,60),f:pf,pa:S.age};apply({m:8});line(n+" ile tanıştın ve çıkmaya başladınız. (+8 mutluluk)","good")}
    else{apply({m:-3});line("Kimse ilgilenmedi. (-3 mutluluk)","bad")}render()});
  if(P){
    d("Randevuya çık","Bağ: "+P.b+"/100"+(a>=18?" · -2.000 ₺":""),()=>{if(!pay(2000))return;P.b=cl(P.b+10);apply({m:8});line(P.n+" ile güzel bir akşam geçirdin. (+8 mutluluk)","good");render()});
    if(!S.married&&a>=20&&P.b>=60)d("Evlen","Düğün 400.000 ₺",()=>{if(S.p<400000){line("Düğün için yeterli paran yok.","bad");return}S.p-=400000;S.married=true;P.b=cl(P.b+15);apply({m:12});line(P.n+" ile evlendiniz! (+12 mutluluk)","gold");render()});
    d("İlişkiyi bitir",P.n,()=>{line(P.n+" ile yollarınızı ayırdınız. (-8 mutluluk)","bad");apply({m:-8});S.partner=null;S.married=false;render();check()});
  }
  b.push({t:"Kapat",p:1});
  modal("İlişkiler",P?(S.married?"Eşin: ":"Sevgilin: ")+P.n+" · bağ "+P.b+"/100":"Şu an yalnızsın.",b);
}
