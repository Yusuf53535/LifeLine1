// Dikey soy ağacı: aile kolları, kuşaklar ve mevcut karakter.
function familyTreeSurname(people,fallback){const person=people.find(p=>p&&p.n);return person?person.n.split(" ").slice(1).join(" ")||fallback:fallback}
function familyTreeCard(person,tag,highlight){
  const age=Number.isFinite(person.age)?person.age:Number.isFinite(person.pa)?person.pa:null;
  const face=pface({f:person.f,pa:age===null?30:age,dead:false});
  return '<article class="family-person '+(highlight?'family-person-self ':'')+(person.dead?'family-person-dead':'')+'"><span class="family-person-face">'+face+'</span><span class="family-person-info"><b>'+esc(person.n)+'</b><small><span aria-hidden="true">♡</span> '+esc(tag||person.role||"Aile üyesi")+'</small>'+(person.job?'<small><span aria-hidden="true">▣</span> '+esc(person.job)+'</small>':'')+(age!==null?'<small><span aria-hidden="true">▦</span> '+age+' yaşında'+(person.dead?' · Vefat etti':'')+'</small>':person.dead?'<small>Vefat etti</small>':'') +(person.familyLife?'<small>'+esc([person.familyLife.job,person.familyLife.city,person.familyLife.romance].filter(Boolean).join(' · '))+'</small>':'')+(personalityLabels.has(person.trait)?'<small class="family-trait">'+esc(person.trait)+'</small>':'')+'</span></article>';
}
function familyTreeConnector(split){return '<div class="family-connector '+(split?'family-connector-fork':'')+'" aria-hidden="true"><i></i><span></span></div>'}
const familyTreeTheme=`<style>
#pg[data-page-title="SOY AĞACI"] .oh h2{color:#e4a650;letter-spacing:1px}
.family-tree-vertical{--family-line:#80613e;--family-border:#38312b;--family-muted:#aaa8af;color:#f2ece3;padding:6px 0 28px}
.family-tree-vertical .family-person{background:linear-gradient(145deg,#262322,#1b1b1e);border-radius:14px;min-height:74px;box-sizing:border-box}
.family-tree-vertical .family-person-face{background:#31271e;border-color:#785937}
.family-tree-vertical .family-person-info small>span{color:#d5a569}
.family-tree-vertical h3{color:#d5a569;line-height:1.4;overflow-wrap:anywhere}
.family-tree-vertical .family-side h3::before,.family-tree-vertical .family-side h3::after{background:var(--family-line);opacity:.55}
.family-tree-vertical .family-connector span{background:#d5a569}
.family-tree-vertical .family-person-self{border-color:#c08e54;background:linear-gradient(145deg,#3b2d20,#242023);box-shadow:0 5px 18px #0005}
.family-tree-vertical .family-person-self .family-person-face{border-color:#e4a650;box-shadow:none}
.family-tree-vertical .family-person-self b{color:#f1c28b}
.family-tree-vertical .family-person-dead{background:#1b1b1e}
.family-tree-vertical .family-person-dead .family-person-info small:last-child{color:#aaa8af}
.family-tree-vertical .family-tree-pair>.family-person:only-child{width:min(245px,85%)}
.family-tree-vertical .family-siblings{margin:0 0 16px}

.family-tree-vertical{padding:14px 0 30px}
.family-tree-vertical .family-grandparents,.family-tree-vertical .family-tree-pair{gap:10px}
.family-tree-vertical .family-side{padding:8px;box-sizing:border-box;border:1px solid #342b24;border-radius:18px;background:#171617}
.family-tree-vertical .family-side h3{flex-direction:column;gap:4px;margin:2px 0 4px;letter-spacing:.55px}
.family-tree-vertical .family-side h3::before,.family-tree-vertical .family-side h3::after{display:none}
.family-tree-vertical .family-side-label{color:#b9b0a5;font-size:9px;font-weight:500;letter-spacing:0;text-transform:none}
.family-tree-vertical .family-person{gap:8px;min-height:66px;padding:9px 8px;background:linear-gradient(150deg,#292422,#1b1a1d)}
.family-tree-vertical .family-person-face{width:34px;height:34px;font-size:23px}
.family-tree-vertical .family-person-info b{font-size:12px}
.family-tree-vertical .family-person-info small{margin-top:3px}
.family-tree-vertical .family-generation-label{margin:0 0 8px;text-align:center;font-size:10px;letter-spacing:.8px;text-transform:uppercase}
.family-tree-vertical .family-person-self{width:min(290px,94%);min-height:84px;padding:12px;background:linear-gradient(135deg,#493520,#241e20);border-color:#d6a260}
.family-tree-vertical .family-person-self .family-person-face{width:44px;height:44px;font-size:28px}
.family-tree-vertical .family-person-self b{font-size:15px}
@media(max-width:360px){
 .family-tree-vertical .family-side{padding:5px}
 .family-tree-vertical .family-person{padding:7px 5px;gap:5px}
 .family-tree-vertical .family-person-face{width:28px;height:28px;font-size:19px}
}

.family-tree-vertical .family-couple{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;position:relative}
.family-tree-vertical .family-couple::before{content:"";position:absolute;left:50%;top:50%;width:14px;height:1px;transform:translateX(-50%);background:var(--family-line)}
.family-tree-vertical .family-couple>.family-person{width:auto;min-width:0}
.family-tree-vertical .family-person-info .family-trait{color:#f1c28b}
</style>`;
treeHtml=function(){
  const ancestors=S.anc||[],current={me:{n:S.name,f:S.f,age:S.age,dead:S.dead,trait:lifePersonality(S),job:S.job?S.job.n:""},spouse:S.partner?{n:S.partner.n,f:pfOf(S.partner),married:S.married,age:typeof relationshipAge==="function"?relationshipAge(S.partner):null}:null,sibs:(S.people||[]).filter(p=>/kardeş/.test(p.role)).map(familyLifeTreeNode),kids:(S.people||[]).filter(p=>p.role==="Oğul"||p.role==="Kız").map(familyLifeTreeNode)};
  const generations=[...ancestors,current],parents=ancestors.length?ancestors[0].parents||[]:(S.people||[]).filter(p=>p.role==="Anne"||p.role==="Baba").map(familyLifeTreeNode),grandparents=ancestors.length?ancestors[0].gp||[]:gpNodes();
  let html=familyTreeTheme+'<div class="family-tree-vertical">';
  if(grandparents.length){
    const sides=[grandparents.slice(0,2),grandparents.slice(2)];
    html+='<div class="family-grandparents">'+sides.map((side,index)=>'<section class="family-side"><h3>'+esc(familyTreeSurname(side,index?'Anne tarafı':'Baba tarafı'))+' ailesi<span class="family-side-label">'+(index?'Anne tarafı':'Baba tarafı')+'</span></h3>'+side.map(p=>familyTreeCard(p)).join('')+'</section>').join('')+'</div>';
    html+=familyTreeConnector(true);
  }
  if(parents.length){
    const ordered=parents.slice().sort((a,b)=>(a.role==='Baba'?-1:a.role==='Anne'?1:0)-(b.role==='Baba'?-1:b.role==='Anne'?1:0));
    html+='<h3 class="family-generation-label">Ebeveynler</h3><div class="family-tree-pair">'+ordered.map(p=>familyTreeCard(p)).join('')+'</div>'+familyTreeConnector(true);
  }
  generations.forEach((generation,index)=>{
    const isCurrent=index===generations.length-1;
    if(generation.sibs&&generation.sibs.length)html+='<section class="family-siblings"><h3>Kardeşler</h3><div class="family-tree-pair">'+generation.sibs.map(p=>familyTreeCard(p)).join('')+'</div></section>';
    const characterCard=familyTreeCard({...generation.me,dead:isCurrent?generation.me.dead:true},isCurrent?'Sen':'Önceki karakterin',isCurrent);
    html+=generation.spouse
      ?'<div class="family-couple">'+characterCard+familyTreeCard(generation.spouse,generation.spouse.married?'Eşin':'Sevgilin')+'</div>'
      :'<div class="family-tree-center">'+characterCard+'</div>';
    const next=generations[index+1],children=(generation.kids||[]).filter(p=>!next||p.n!==next.me.n);
    if(children.length)html+=familyTreeConnector(false)+'<section class="family-children"><h3>Çocuklar</h3><div class="family-tree-pair">'+children.map(p=>familyTreeCard(p)).join('')+'</div></section>';
    if(next)html+=familyTreeConnector(false);
  });
  return html+'</div>';
};

// Recalculate the living character's description from choices and milestones.
const personalityLabels=new Set("Lider|Şöhretli|Suçlu|Acımasız|Vicdanlı|Fedakâr|Analitik|Savurgan|Çözümcü|Aileci|İşkolik|Tükenmiş|Girişimci|Akademisyen|Bilge|Yetenekli|Atletik|Sosyal|Yalnız|Borçlu|Varlıklı|Azimli|Hayırsever|Dürüst|Asi|Çalışkan|Öğrenci|Emektar|Sakin|Dost canlısı|Hırslı|Şanssız|Sanatçı|Araştırmacı|Sportif|Bağımsız|İyimser".split("|"));
function lifePersonality(life){
 if(!life||life.age<18)return "";
 const p=life.lifePlan||{},people=(life.people||[]).filter(x=>!x.dead);
 const friends=people.filter(x=>x.friend||x.role==="Arkadaş"),kids=people.filter(x=>["Oğul","Kız"].includes(x.role));
 const [style,count]=Object.entries(life.decisionHistory||{}).sort((a,b)=>b[1]-a[1])[0]||[];
 const habits={selfish:"Acımasız",fair:"Vicdanlı",caring:"Fedakâr",analytical:"Analitik",spender:"Savurgan",practical:"Çözümcü"};
 if(life.jail>0)return "Suçlu";
 if(life.job?.president)return "Lider";
 if(life.fame>=75)return "Şöhretli";
 if(p.stress>=85)return "Tükenmiş";
 if(life.honor<20)return "Asi";
 if(count>=3&&habits[style])return habits[style];
 if(life.advancedDegrees?.some(d=>d.level===2))return "Bilge";
 if(life.advancedStudy)return "Araştırmacı";
 if(p.focus==="family"&&kids.some(x=>x.b>=70))return "Aileci";
 if(p.pace===2&&life.job)return "İşkolik";
 if(life.biz)return "Girişimci";
 if(life.job?.sport||life.job?.teamSport)return "Atletik";
 if(p.skills?.[0]>=80||p.skills?.[3]>=80)return "Sanatçı";
 if(p.skills?.some(x=>x>=75))return "Yetenekli";
 if(friends.length>=5)return "Sosyal";
 if(life.p< -100000)return "Borçlu";
 if(life.p>=10000000)return "Varlıklı";
 if(life.honor>=80)return "Dürüst";
 if(kids.length&&kids.every(x=>x.b>=75))return "Aileci";
 if(life.job&&life.perf>=85)return "Çalışkan";
 if(life.uni)return "Öğrenci";
 if(p.focus==="sport")return "Sportif";
 if(life.z>=85)return "Analitik";
 if(life.age>=65)return "Emektar";
 if(friends.some(x=>x.b>=75))return "Dost canlısı";
 if(life.m>=85)return "İyimser";
 if(!people.length&&!life.partner)return "Yalnız";
 if(life.job)return "Bağımsız";
 return "Sakin";
}
const genRecBeforePersonality=genRec;
genRec=function(){
 const record=genRecBeforePersonality();
 record.me.trait=lifePersonality(S);
 return record;
};

function familyLifeTreeNode(person){
 const node=nodeOf(person);
 if(person.familyLife)node.familyLife={...person.familyLife};
 return node;
}
const genRecBeforeFamilyProfiles=genRec;
genRec=function(){
 const record=genRecBeforeFamilyProfiles();
 for(const [key,filter] of [["sibs",p=>/kardeş/.test(p.role)],["kids",p=>p.role==="Oğul"||p.role==="Kız"]]){
  record[key]=(S.people||[]).filter(filter).map(familyLifeTreeNode);
 }
 return record;
};

const renderBeforeLifeSubtitle=render;
render=function(){
 const result=renderBeforeLifeSubtitle();
 const trait=S?lifePersonality(S):"",meta=$("meta");
 if(meta&&trait){const subtitle=document.createElement("span");subtitle.style.display="block";subtitle.textContent=trait;meta.appendChild(subtitle)}
 return result;
};
