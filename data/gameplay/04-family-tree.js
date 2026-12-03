// Dikey soy ağacı: aile kolları, kuşaklar ve mevcut karakter.
function familyTreeSurname(people,fallback){const person=people.find(p=>p&&p.n);return person?person.n.split(" ").slice(1).join(" ")||fallback:fallback}
function familyTreeCard(person,tag,highlight){
  const age=Number.isFinite(person.age)?person.age:Number.isFinite(person.pa)?person.pa:null;
  const face=pface({f:person.f,pa:age===null?30:age,dead:false});
  return '<article class="family-person '+(highlight?'family-person-self ':'')+(person.dead?'family-person-dead':'')+'"><span class="family-person-face">'+face+'</span><span class="family-person-info"><b>'+esc(person.n)+'</b><small><span aria-hidden="true">♡</span> '+esc(tag||person.role||"Aile üyesi")+'</small>'+(person.job?'<small><span aria-hidden="true">▣</span> '+esc(person.job)+'</small>':'')+(age!==null?'<small><span aria-hidden="true">▦</span> '+age+' yaşında'+(person.dead?' · Vefat etti':'')+'</small>':person.dead?'<small>Vefat etti</small>':'')+'</span></article>';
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
</style>`;
treeHtml=function(){
  const ancestors=S.anc||[],current={me:{n:S.name,f:S.f,age:S.age,dead:S.dead,job:S.job?S.job.n:""},spouse:S.partner?{n:S.partner.n,f:pfOf(S.partner),married:S.married,age:typeof relationshipAge==="function"?relationshipAge(S.partner):null}:null,sibs:(S.people||[]).filter(p=>/kardeş/.test(p.role)).map(nodeOf),kids:(S.people||[]).filter(p=>p.role==="Oğul"||p.role==="Kız").map(nodeOf)};
  const generations=[...ancestors,current],parents=ancestors.length?ancestors[0].parents||[]:(S.people||[]).filter(p=>p.role==="Anne"||p.role==="Baba").map(nodeOf),grandparents=ancestors.length?ancestors[0].gp||[]:gpNodes();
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
    html+='<div class="family-tree-center">'+familyTreeCard({...generation.me,dead:isCurrent?generation.me.dead:true},isCurrent?'Sen':'Önceki karakterin',isCurrent)+'</div>';
    if(generation.spouse)html+=familyTreeConnector(false)+'<div class="family-tree-center">'+familyTreeCard(generation.spouse,generation.spouse.married?'Eşin':'Sevgilin')+'</div>';
    const next=generations[index+1],children=(generation.kids||[]).filter(p=>!next||p.n!==next.me.n);
    if(children.length)html+=familyTreeConnector(false)+'<section class="family-children"><h3>Çocuklar</h3><div class="family-tree-pair">'+children.map(p=>familyTreeCard(p)).join('')+'</div></section>';
    if(next)html+=familyTreeConnector(false);
  });
  return html+'</div>';
};
