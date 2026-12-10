const vm=require("node:vm");
const {loadGame,root}=require("./check-game-data.cjs");
const result=loadGame(root,true);
vm.runInContext(`(()=>{
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 let logs=0;
 line=()=>{logs++};render=()=>{};queueLifeSave=()=>{};check=()=>{throw Error("Kumar eyleminde yıllık ölüm kontrolü")};
 S={age:30,p:1000000000,m:60,h:70,z:50,assets:[],people:[],dis:[],home:"Türkiye",plan:{}};
 const state=S;
 // A session includes 10,000 sequential plays across all games and no growing log.
 let seed=41;Math.random=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296);
 for(let i=0;i<10000;i++){const gid=["yt","rk","rs","sl"][i%4],arg=gid==="yt"?"Yazı":gid==="rk"?"Kırmızı":gid==="rs"?7:undefined;assert(casPlay(gid,arg,1),"Tur "+i)}
 assert(S.gamblingStats.rounds===10000,"Tur sayısı");
 assert(logs===0,"Her turda günlük şişti");
 const cash=S.p;
 for(const bet of [0,-5,NaN,Infinity,1.5,Number.MAX_SAFE_INTEGER+1,cash+1])assert(casPlay("yt","Yazı",bet)!==true,"Geçersiz bahis");
 assert(casPlay("rs",37,1)!==true,"Geçersiz sayı");
 assert(casPlay("missing","Yazı",1)!==true,"Geçersiz oyun");
 assert(S.p===cash,"Geçersiz bahis parayı değiştirdi");
 S.age=17;assert(casPlay("yt","Yazı",1)!==true,"Yaş sınırı");S.age=30;
 S.p=50000001;Math.random=()=>0;assert(casPlay("yt","Yazı",30000001),"20 milyon üstü bahis");assert(S.p===80000002,"Büyük bahis hesabı");
 S.p=1;assert(casPlay("yt","Yazı",1),"1 para birimi");assert(S.p===2,"Küçük bahis hesabı");
 S.p=1000;const roll=CAS.sl.roll;CAS.sl.roll=()=>({mult:.8,txt:"test"});casPlay("sl",undefined,7);assert(S.p===999,"Kesirli ödeme yuvarlama");CAS.sl.roll=roll;
 S.p=Number.MAX_SAFE_INTEGER-1;assert(casPlay("rs",7,36)!==true,"Taşma koruması");
 S=state;S.p=10000;casinoFinish();assert(logs===1,"Seans özeti");
 const satire=EV.filter(e=>shortSatireRows.some(row=>row[1]===e.t));
 assert(satire.length===40&&satire.every(e=>e.c.length===3),"Yeni olay yapısı");
 const retired=["Makale ortaklığı","Sözlü itirazı","Saha çalışması","Denetim haftası","Vergi dosyası","Sözleşme boşluğu","Tapu sınırı","Sigorta istisnası","Borç kapatma vaadi","Sahte kefillik","Kimlik karışıklığı","Sızan veriler","Emeklilik kaydı","Kasa açığı","Kapanmayan hesap"];
 assert(!EV.some(e=>retired.includes(e.t)),"Eski karmaşık olay kaldı");
 let decisions=0;
 for(const ev of satire){
  S={age:ev.a[0],p:10000,h:65,m:60,z:50,gpa:60,honor:50,perf:50,home:"Türkiye",people:[],assets:[],job:{s:480000},biz:{rep:50,mor:60},partner:{b:50},uni:ev.a[0]>=18,lifePlan:{stress:50}};
  assert(ev.f(),"Uygunluk "+ev.t);
  for(const choice of ev.c){choice.run();assert(Number.isFinite(S.p)&&Number.isFinite(S.m),"Olay sonucu "+ev.t);decisions++}
 }
 assert(BT.some(b=>b[0]==="Kumarhane"&&b[1]>0&&b[2]<.3),"Kumarhane işletmesi");
 let page;
 rp=f=>f;canStartCareer=()=>true;pgOpen=builder=>{page=builder()};bizPage=()=>{};
 S={age:30,p:100000000,home:"Türkiye",people:[],assets:[],h:65,m:65,z:60};
 bizOpen();const casinoRow=page.rows.find(row=>row.t==="Kumarhane");
 assert(casinoRow,"Kurulum listesinde kumarhane yok");casinoRow.f();
 assert(S.biz?.n==="Kumarhane"&&S.p<100000000&&S.biz.hist.length===0,"Kumarhane kurulumu");
 S.biz.emp=3;assert(businessStaff(S.biz).length===3,"Kumarhane çalışanları");
 console.log("10.000 kumar turu, geçersiz miktarlar, 20 milyon üstü bahis, sayı taşması ve "+decisions+" hiciv seçimi geçti.");
})()`,result.context);
