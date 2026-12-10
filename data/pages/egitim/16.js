function academicDegrees(){
 if(S.grad&&!S.uni&&S.dept)recordCompletedDegree(S.dept,S.deptN);
 return S.previousDegrees||[];
}

function academicMenu(){
 if(S.age<18||S.uni||S.dead)return;
 const a=S.advancedStudy;
 const degrees=academicDegrees();
 const summary=degrees.map(d=>d.name+" · Lisans"+(advancedLevel(d.id)>=1?" · Yüksek lisans":"")+(advancedLevel(d.id)>=2?" · Doktora":"")).join("\n");
 if(a)return modal(a.title+" · "+a.name,a.done+"/"+a.years+" yıl tamamlandı. İşine devam edebilirsin. Her yıl tez çalışması yapmak zekânı geliştirir. Mezuniyet için en az "+a.required+" çalışma gerekli.\nTez ilerlemesi "+a.research+"/"+a.required,[
 {t:"Tez üzerine çalış",sub:a.last===S.age?"Bu yıl çalıştın":"Yılda bir kez · Stres +6",f:()=>{
 if(S.advancedStudy!==a||a.last===S.age)return;
 a.last=S.age;a.research++;S.z=cl(S.z+2);lifePlan().stress=cl(lifePlan().stress+6);line(a.name+" tezinde ilerledin.");render();academicMenu();
 }},
 {t:"Programı bırak",f:()=>modal("Kaydını sil","İlerlemen silinecek. Kayıt ücreti iade edilmeyecek.",[{t:"Bırak",f:()=>{if(S.advancedStudy===a){delete S.advancedStudy;render();drawOcc()}}},{t:"Vazgeç",f:academicMenu}])},...OK]);
 const choices=[];
 for(const d of degrees){
  const level=advancedLevel(d.id)+1;if(level>2)continue;
  const title=level===1?"Yüksek lisans":"Doktora",years=level*2,required=level,fee=educationCost(level*24000);
  choices.push({t:title+" · "+d.name,sub:years+" yıl · Tek seferlik "+TL(fee),f:()=>modal(title,d.name+" alanında en az "+required+" yıl tez çalışması yapmalısın. Çalışırken okuyabilirsin. Kayıt ücreti "+TL(fee)+".",[
   {t:"Kaydol",f:()=>{
    if(S.dead||S.uni||S.advancedStudy||advancedLevel(d.id)!==level-1)return;
    if(S.p<fee)return modal(title,"Kayıt ücreti için yeterli paran yok.",OK);
    S.p-=fee;S.advancedStudy={id:d.id,name:d.name,title,level,years,required,done:0,research:0};
    line(d.name+" alanında "+title+" programına başladın.");render();drawOcc();academicMenu();
   }},{t:"Vazgeç",f:academicMenu}
  ])});
 }
 modal("Diplomalar ve lisansüstü eğitim",summary||"Önce bir lisans bölümünden mezun olmalısın.",[...choices,...OK]);
}

function advanceAcademicStudy(){
 const a=S.advancedStudy;if(!a||S.dead||S.jail>0||a.year===S.age)return;
 a.year=S.age;a.done=Math.min(a.years,a.done+1);
 if(a.done<a.years)return;
 if(a.research<a.required){line("Mezuniyetin uzadı. Eğitim menüsünden tezine çalışmalısın.");return}
 (S.advancedDegrees??=[]).push({id:a.id,name:a.name,level:a.level,age:S.age});
 S.z=cl(S.z+3);delete S.advancedStudy;
 line(a.name+" alanında "+a.title+" diplomanı aldın!","gold");
}

function recordCompletedDegree(id,name){
 if(!id)return;
 const degrees=S.previousDegrees??=[];
 if(!degrees.some(degree=>degree.id===id))degrees.push({id,name});
}

function mkClass(big){
  S.cls=[];
  for(let i=big?rnd(18,24):rnd(12,18);i>0;i--){const f=Math.random()<.5;S.cls.push(Pn("Sınıf arkadaşı",FN(f)+" "+SN(),f?1:0,Math.max(5,S.age+rnd(-1,1)),peerStartingBond()))}
}

function pickDept(){
  const life=S,age=S.age;
  if(S.dead||S.uni||S.advancedStudy||age<18||S.yksYear!==age)return;
  modal("Bölüm seç",(ABR()?"Sınav puanın: ":"YKS puanın: ")+yks()+". Kayıt "+TL(educationCost(5000))+". Eğitim dört yıl sürer."+(S.job&&!S.job.part?" Kaydolursan tam zamanlı işinden ayrılacaksın.":""),DEPTS.slice().sort((a,b)=>b.y-a.y).map(d=>({t:d.n,sub:"Puan "+d.y+"+ · "+d.d+(d.y>yks()?" (puanın yetmiyor)":""),f:()=>{
    if(S!==life||S.dead||S.uni||S.advancedStudy||S.age!==age||S.yksYear!==age)return;
    if(S.p<educationCost(5000))return modal("Üniversiteye kayıt","Kayıt ücreti için yeterli paran yok.",OK);
    if(yks()<d.y){line(d.n+" için puanın yetmedi.","bad");pickDept();return}
    if(S.grad)recordCompletedDegree(S.dept,S.deptN);
    S.uni=true;S.uniEnd=age+4;S.dept=d.id;S.deptN=d.n;S.gpa=60;mkClass();S.p-=educationCost(5000);if(S.job&&!S.job.part)S.job=null;if(d.id==="sanat")apply({m:5});
    line(d.n+" bölümünü kazandın! Sınıfında "+S.cls.length+" kişi var.","gold");render();askFamily()}})).concat([{t:"Vazgeç",p:1,f:()=>{if(S!==life||S.uni)return;line("Üniversiteye kaydolmaktan vazgeçtin.");render()}}]));
}

function askFamily(){
  modal("Üniversite masrafları","Yurt, yemek ve kitap masraflarını ailene sorabilirsin. Ailenin durumu ve aranızdaki ilişki kararı etkiler.",[
   {t:"Ailemden iste",p:1,f:()=>{
     const ok=Math.random()<[.05,.6,.95][S.fam]*(.5+parAvg()/200);
     if(ok){S.famPays=true;line("Ailen üniversite masraflarını karşılayacak.","gold")}
     else line("Ailen masrafları karşılayamayacağını söyledi.","bad");render()}},
   {t:"Kendim karşılarım",p:1,f:()=>line("Masrafları kendin karşılayacaksın.")}]);
}

function study(){
  const b=[{t:"Ders çalış",sub:"Not artar · -2 mutluluk, -1 sağlık",f:()=>{
    if(S.studied){line("Bu yıl zaten çok çalıştın.","bad");return}
    S.studied=true;const g=rnd(6,12);S.gpa=cl(S.gpa+g);apply({m:-2,h:-1,z:1});
    line("Derslerine çalıştın. (+"+g+"% not, -2 mutluluk, -1 sağlık, +1 zeka)","good");render()}}];
  if(S.age>=14&&S.age<18&&!ABR()){
    for(const [k,flag,n] of (ABR()?[["tyt","tytD","Giriş sınavı"]]:[["tyt","tytD","TYT"],["ayt","aytD","AYT"]]))
      b.push({t:n+" çalış",sub:"Sınav puanını artırır · -3 mutluluk, -1 sağlık",f:()=>{
        if(S[flag]){line("Bu yıl "+n+"'ye zaten çok çalıştın.","bad");return}
        S[flag]=true;const g=rnd(10,16);S[k]=cl(S[k]+g);apply({m:-3,h:-1});
        line(n+" çalıştın. (+"+g+"% "+n+", -3 mutluluk, -1 sağlık)","good");render()}});
  }
  b.push(...OK);modal("Daha çok çalış","Bu yıl ne çalışacaksın?",b);
}

function schoolClubKey(){return S.uni&&S.dept?"uni:"+S.dept+":"+S.uniEnd:S.age<10?"primary":S.age<14?"middle":"high"}

function openSchoolClub(id){
  pgOpen(()=>{const club=currentSchoolClubs().find(c=>c.id===id),it=SCHA.find(c=>c.id===id);
    return {title:it?it.t:"KULÜP",rows:club?[{ic:"👥",t:"Kulüptekiler",d:club.members.length+" kişi",f:()=>openSchoolClubMembers(id)}]:[]}});
}

function openSchoolClubMembers(id){
  pgOpen(()=>{const club=currentSchoolClubs().find(c=>c.id===id);
    return {title:"KULÜPTEKİLER",rows:club?club.members.map(q=>{const age=q.pa+S.age-club.joinedAge;return {ic:q.f?"👩":"👨",t:q.n,d:age+" yaşında · Kulüp üyesi",f:()=>modal(q.n,age+" yaşında · Kulüp üyesi",[{t:"Kapat",p:1}])}}):[]}});
}

function schoolClubRows(){return currentSchoolClubs().map(club=>{const it=SCHA.find(x=>x.id===club.id);return {ic:it?it.ic:"🎭",t:it?it.t:"Kulüp",d:"Katıldığın kulüp · "+club.members.length+" kişi",f:()=>openSchoolClub(club.id)}})}

function schoolClubCards(){return schoolClubRows().map((club,i)=>`<button class="row cur" data-school-club="${i}"><span class="ic">${club.ic}</span><span class="tx"><b>${esc(club.t)}</b><small>${esc(club.d)}</small></span><span class="ch">›</span></button>`).join("")}

function openSchAct(){
  pgOpen(()=>({title:"OKUL AKTİVİTELERİ",rows:SCHA.filter(x=>S.age>=x.a).map(it=>{const joined=currentSchoolClubs().some(c=>c.id===it.id);
    return {ic:it.ic,t:it.t,d:joined?"Katıldın · Kulübü aç":"Ücretsiz · "+fxTxt(it.fx),f:()=>{if(joined)return openSchoolClub(it.id);
      modal(it.t,"Ücretsiz katılmak ister misin? ("+fxTxt(it.fx)+")",[{t:"Katıl",p:1,f:()=>joinSchoolClub(it)},{t:"Vazgeç"}])}}})}));
}

function openUni(){
  PG=[];pgOpen(()=>{
    const hs=S.age>=14&&S.age<18,uni=S.uni&&S.dept;
    return {title:"OKUL",
      intro:uniRow().replace('data-k="u"',"")+schoolClubCards()+(hs&&!ABR()?hsInfo():"")+(uni&&S.famPays?`<div class="row cur"><span class="ic">👪</span><span class="tx"><b>Masrafları ailen ödüyor</b></span></div>`:""),
      rows:[{ic:"📚",t:"Daha çok çalış",d:"Notunu yükselt"+(hs&&!ABR()?", TYT ve AYT'ye çalış":""),f:study},
        {ic:"🎭",t:"Okul aktiviteleri",d:"Kulüp, spor, tiyatro",f:openSchAct},
        {ic:"👥",t:"Sınıfım",d:S.cls.length+" sınıf arkadaşı",f:openClass}]
      .concat(uni?[{ic:"🚪",t:"Okulu bırak",d:"Üniversiteyi bırak",f:()=>modal("Okulu bırak","Emin misin? Diploma alamazsın.",[{t:"Bırak",f:()=>{
        S.uni=false;S.famPays=false;S.dept=null;S.cls=[];apply({m:-5});PG=[];$("pg").classList.remove("on");line("Üniversiteyi bıraktın. (-5 mutluluk)","bad");render()}},{t:"Vazgeç",p:1}])}]:[])};
  });
}

function openClass(){
  pgOpen(()=>({title:"SINIFIM",
    intro:`<div class="row cur"><span class="ic">🏫</span><span class="tx"><b>${S.uni?S.deptN:stage()}</b><small>${gradeStr()} · ${S.cls.length} sınıf arkadaşı</small></span></div>`,
    rows:S.cls.filter(q=>!q.dead).map(q=>({ic:pface(q),t:q.n,bond:q.b,d:(S.partner&&S.partner.from===q.id?"Sevgilin":q.friend?"Arkadaşın":"Sınıf arkadaşın")+" · "+q.pa+" yaşında",f:()=>classmate(q)}))}));
}

function yksExam(){
  if(S.age<18)return modal("YKS","YKS'ye 18 yaşında girilir.",OK);
  if(S.uni)return modal("YKS","Zaten üniversite okuyorsun.",OK);
  if(S.yksYear===S.age)return modal("YKS","Bu yıl zaten sınava girdin. Yeni sınav gelecek yıl.",OK);
  const tp=cl(S.z*.6+S.tyt*.6+rnd(-6,6)),ap=cl(S.z*.5+S.ayt*.8+rnd(-6,6)),sc=cl(Math.round(tp*.3+ap*.45+S.gpa*.25));
  S.yksScore=sc;S.yksYear=S.age;apply({m:-3});
  line("YKS'ye girdin. Puanın: "+sc+" (-3 mutluluk)",sc>=50?"gold":"bad");
  modal("YKS Sonuçları","TYT: "+Math.round(tp*1.2)+"/120 net\nAYT: "+Math.round(ap*.8)+"/80 net\nDiploma notu: "+S.gpa+"%\nYKS puanın: "+sc,[{t:"Bölüm tercihi yap",sub:"Puanına uygun bölümler",p:1,f:pickDept},{t:"Şimdilik kapat"}]);
  render();
}

function prepYks(){
  const b=[];
  for(const [k,flag,n] of (ABR()?[["tyt","tytD","Giriş sınavı"]]:[["tyt","tytD","TYT"],["ayt","aytD","AYT"]]))
    b.push({t:n+" çalış",sub:"Hazırlık: "+S[k]+"% · -3 mutluluk, -1 sağlık",f:()=>{
      if(S[flag]){line("Bu yıl "+n+"'ye zaten çok çalıştın.","bad");return}
      S[flag]=true;const g=rnd(10,16);S[k]=cl(S[k]+g);apply({m:-3,h:-1});
      line(n+" çalıştın. (+"+g+"% "+n+", -3 mutluluk, -1 sağlık)","good");render()}});
  b.push(...OK);modal("YKS hazırlık","Ne çalışacaksın? Tahmini puanın: "+yksCalc().s,b);
}

function edu(){
  if(S.age<18)return modal("Eğitim","Üniversite için 18 yaşında olmalısın. YKS'ye 18 yaşında girebilirsin.",OK);
  if(S.uni)return modal("Eğitim","Zaten üniversite okuyorsun.",OK);
  const took=S.yksYear===S.age,b=[
    {t:"YKS'ye gir",sub:took?"Bu yıl girdin":"Yılda bir kez · Puan hazırlığına bağlı",f:yksExam},
    {t:"YKS'ye hazırlan",sub:"TYT "+S.tyt+"% · AYT "+S.ayt+"%",f:prepYks}];
  if(took)b.push({t:"Bölüm tercihi yap",sub:"YKS puanın: "+S.yksScore,f:pickDept});
  b.push(...OK);
  modal("Eğitim",S.yksScore==null?"Üniversiteye girmek için önce YKS'ye girmelisin.":"Son YKS puanın: "+S.yksScore+(took?"":" (eski sınav, tercih için yeniden girmelisin)"),b);
}
