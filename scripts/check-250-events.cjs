const vm=require("node:vm"),{loadGame,root}=require("./check-game-data.cjs");
const {context}=loadGame(root,true);
vm.runInContext(`(()=>{
 const assert=(ok,msg)=>{if(!ok)throw Error(msg)};
 let buttons=[],message="";
 modal=(t,d,b)=>{buttons=b;message=d};line=()=>{};render=()=>{};queueLifeSave=()=>{};
 runResultBarAction=f=>f();die=()=>{throw Error("Beklenmeyen ölüm")};
 const events=EV.filter(e=>e.consequence),groups={};
 assert(events.length===250,"Toplam olay");
 for(const e of events){groups[e.consequence.system]=(groups[e.consequence.system]||0)+1;assert(EV.filter(x=>x.t===e.t).length===1,"Tekrarlı başlık "+e.t)}
 assert(Object.keys(groups).length===5&&Object.values(groups).every(n=>n===50),"Sistem başına olay");
 function setup(key){
  const country=key==="country_market"?"ABD":"Almanya";
  S={name:"Oyuncu",age:70,p:1000000,m:60,h:70,z:60,honor:50,gpa:60,perf:60,home:country,city:CD[country].cities[0],jail:0,people:[],assets:[],cls:[],cw:[],dis:[],seen:[],once:[],retirement:{claimed:true,credits:[{age:40,country:"Türkiye",base:300000,social:30000}],award:{"Türkiye":100000},earlyReduction:.3}};
  const person=Pn(key==="former"?"Eski eş":key.startsWith("parent")?"Kız":"Arkadaş","Ada Kaya",1,key==="parent_young"?7:key==="parent_adult"?25:14,60);
  person.relationshipMemory={trust:key==="relation_hurt"?30:80,entries:[{age:40,kind:"gift",text:"Hediye verdin.",trust:3}],milestones:[],actions:{}};
  if(key==="former")person.historyId=1;
  if(key.startsWith("parent"))upbringing(person).style=key.slice(7);
  S.people=[person];
  if(key==="ret_work"||key==="country_work")S.job={n:"Kasiyer",s:400000};
  if(key==="ret_wait"){S.age=55;S.retirement.claimed=false}
  if(key==="country_student")S.uni=true;
  if(key==="country_health")S.dis=[{id:"dia",t:1}];
  if(key==="country_support"){S.retirement.claimed=false;S.unemployment={country,startAge:S.age,years:2,paidYears:0,annual:1000}}
  if(key.startsWith("case_"))S.investigations=[{label:"Eski dosya",status:({case_open:"open",case_cold:"cold",case_charged:"charged"})[key],evidence:40}];
 }
 let choices=0,alternatives=0;
 for(const e of events){
  assert(e.c.length>=3&&e.c.length<=4,"Seçenek sayısı");
  for(let index=0;index<e.c.length;index++){
   setup(e.consequence.key);Math.random=()=>.99;assert(e.f(),"Koşul "+e.t);
   const oldAward=JSON.stringify(S.retirement.award);
   choose(e);const selected=buttons[index];assert(selected,"Buton "+e.t);selected.f();
   assert(Number.isFinite(S.p)&&Number.isFinite(S.m)&&S.m>=0&&S.m<=100,"Sonuç "+e.t);
   assert(JSON.stringify(S.retirement.award)===oldAward,"Kazanılmış aylık değişti");
   const after=JSON.stringify(S);selected.f();assert(JSON.stringify(S)===after,"Çifte seçim "+e.t);
   if(e.consequence.options[index].alternate){setup(e.consequence.key);Math.random=()=>0;choose(e);buttons[index].f();alternatives++}
   choices++;
  }
 }
 const paid=events.find(e=>e.consequence.options.some(o=>/p-/.test(o.fx)));
 setup(paid.consequence.key);S.p=-100;choose(paid);const paidIndex=paid.consequence.options.findIndex(o=>/p-/.test(o.fx));buttons[paidIndex].f();assert(S.p===-100&&buttons.length>=3,"Yetersiz para seçimleri kapattı");
 const free=buttons.find((b,i)=>!/p-/.test(paid.consequence.options[i].fx));free.f();assert(S.p===-100,"Ücretsiz seçimde para");
 setup(events[0].consequence.key);choose(events[0]);const old=buttons[0];S.age++;const unchanged=JSON.stringify(S);old.f();assert(JSON.stringify(S)===unchanged,"Eski yaş seçimi");
 console.log("250 olay, sistem başına 50 kayıt, "+choices+" seçim ve "+alternatives+" alternatif sonuç geçti.");
})()`,context);
