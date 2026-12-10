// Kumar ekranı. Miktar alanı ve oyun sonuçları burada düzenlenir.
let casinoViewToken=0,casinoBusy=false,casinoVisit=null;
function casinoBetLimit(gid){
 const balance=Math.max(0,Math.floor(S.p));
 const multiplier=gid==="rs"?36:gid==="sl"?20:2;
 return Math.max(0,Math.min(balance,Math.floor((Number.MAX_SAFE_INTEGER-balance)/(multiplier-1))));
}
function casinoFinish(){
 casinoViewToken++;
 if(casinoVisit&&casinoVisit.life===S&&casinoVisit.rounds){
  const v=casinoVisit;
  line("Kumarhane · "+v.rounds+" oyun · Net "+(v.net>=0?"+":"")+TL(v.net),v.net>=0?"gold":"bad");
 }
 casinoVisit=null;
 $("modal").classList.remove("on");
 queueLifeSave();
}
function casPlay(gid,arg,bet){
 const G=CAS[gid];
 if(casinoBusy||!G||!S||S.dead||S.age<18||S.jail>0)return;
 const fail=message=>{const node=$("cres");if(node)node.textContent=message;return false};
 const amount=Number(bet);
 if(!Number.isSafeInteger(amount)||amount<1)return fail("En az 1 olan tam bir miktar yaz.");
 if(!Number.isSafeInteger(Math.floor(S.p))||S.p<amount)return fail("Bakiyenden fazla oynayamazsın.");
 if(amount>casinoBetLimit(gid))return fail("Bu bahsin olası kazancı oyunun sayı sınırını aşıyor. Daha küçük bir miktar yaz.");
 if(G.num&&(!Number.isInteger(arg)||arg<0||arg>36))return fail("0 ile 36 arasında bir sayı seç.");
 if(!G.num&&gid!=="sl"&&!G.opts.some(o=>o.a===arg))return fail("Önce bir seçim yap.");
 casinoBusy=true;
 try{
  const r=G.roll(arg);
  if(!Number.isFinite(r.mult)||r.mult<0||r.mult>36)throw new Error("Geçersiz kumar sonucu");
  const back=Number((BigInt(amount)*BigInt(Math.round(r.mult*10))+5n)/10n);
  const net=back-amount,next=S.p+net;
  if(!Number.isSafeInteger(Math.floor(next)))return fail("Bu tutar oyunun sayı sınırını aşıyor.");
  S.p=next;apply({m:net>0?2:net<0?-3:0});
  if(!casinoVisit||casinoVisit.life!==S||casinoVisit.age!==S.age)casinoVisit={life:S,age:S.age,rounds:0,net:0};
  casinoVisit.rounds++;casinoVisit.net+=net;
  const stats=S.gamblingStats??={rounds:0,net:0};
  stats.rounds++;stats.net+=net;
  const msg=r.txt+(net>0?" Kazandın! +"+TL(net):net<0?" Kaybettin. -"+TL(-net):" Bahsin geri geldi.");
  render();queueLifeSave();
  // Natural death checks belong to birthdays, not each casino button click.
  casino(gid,msg,amount);
  return true;
 }finally{casinoBusy=false}
}
function casino(gid,msg,prev){
 const G=CAS[gid];
 if(!G||!S||S.dead||S.age<18||S.jail>0)return;
 const max=casinoBetLimit(gid);
 if(max<1){line(S.p<1?"Kumar oynamak için paran yok.":"Bakiyen oyunun sayı sınırına ulaştı.","bad");casinoFinish();return}
 const token=++casinoViewToken,life=S,age=S.age;
 const initial=Math.max(1,Math.min(max,Number.isSafeInteger(prev)?prev:Math.min(1000,max)));
 const sheet=$("sheet");
 sheet.innerHTML='<h2>'+G.ic+" "+G.n+'</h2><p>'+G.d+'</p>'+
 '<label for="ba">Bahis miktarı</label><input type="number" id="ba" min="1" max="'+max+'" step="1" value="'+initial+'" inputmode="numeric">'+
 '<div class="bet"><input type="range" id="br" min="0" max="100" step="0.1" value="0" aria-label="Bahis miktarı"><div class="bm"><span>1</span><span>'+TL(max)+'</span></div></div>'+
 '<button id="call">Tüm bakiyeyle oyna</button>'+
 (G.num?'<label for="cn">Sayın (0–36)</label><input type="number" id="cn" min="0" max="36" step="1" value="7">':"")+
 '<div class="cres" id="cres"></div><div class="cgrid" id="cg"></div><button class="p" id="cx">Kapat</button>';
 const amount=$("ba"),range=$("br"),active=()=>S===life&&!S.dead&&S.age===age&&token===casinoViewToken;
 const slide=()=>{const v=Number(amount.value);range.value=max===1?0:Math.max(0,Math.min(100,Math.log(Math.max(1,v))/Math.log(max)*100))};
 amount.oninput=slide;slide();
 range.oninput=()=>{amount.value=Math.max(1,Math.min(max,Math.round(Math.pow(max,Number(range.value)/100))))};
 $("call").onclick=()=>{if(!active())return;amount.value=max;slide()};
 $("cres").textContent=msg||"Miktarı yaz veya çubuğu kaydır. Bahis bakiyenden düşer.";
 for(const option of G.opts){
  const button=document.createElement("button");button.textContent=option.t;
  button.onclick=()=>{if(active())casPlay(gid,G.num?Number($("cn").value):option.a,Number(amount.value))};
  $("cg").appendChild(button);
 }
 $("cx").onclick=casinoFinish;
 $("modal").classList.add("on");
}
