function start(o){
  o=o&&(o.name!==undefined||o.f!==undefined||o.city!==undefined||o.country!==undefined)?o:{};
  const f=o.f!==undefined?o.f:Math.random()<.5;
  HOME=o.country||R(Object.keys(CD));S=null;
  S={name:o.name||FN(f,HOME)+" "+SN(HOME),f,city:o.city||(HOME==="Türkiye"?R(CITY):R(CD[HOME].cities)),home:HOME,age:0,h:rnd(65,95),m:rnd(55,90),z:rnd(30,85),g:rnd(30,90),
     p:0,job:null,uni:false,grad:false,cause:"",dead:false,hist:[],people:[],partner:null,married:false,seen:[],once:[],assets:[],perf:50,worked:false,gigN:0,orient:"straight",cls:[],dept:null,gpa:60,fam:(r=>r<.18?0:r<.8?1:2)(Math.random()),street:false,famPays:false,tyt:0,ayt:0,jail:0};
  S.loc={city:S.city,ctry:S.home};S.people=mkPeople();S.anc=[];S.gp=mkGP();$("log").innerHTML="";
  PG=[];$("pg").classList.remove("on");
  if(META.owned.includes("zengin")){S.fam=2;S.p+=2000000;S.g=cl(S.g+10)}
  if(META.owned.includes("dahi"))S.z=rnd(90,100);
  if(META.owned.includes("sporcu")){S.h=rnd(95,100);S.g=cl(S.g+10)}
  yr();line(`${S.city} (${S.home}) şehrinde doğdun. Ailen seni "${S.name.split(" ")[0]}" diye çağırıyor.`,"gold");
  render();
}
