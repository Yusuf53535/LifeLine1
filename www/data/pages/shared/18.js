

const TRAITS=["Sadık","Esprili","Sinirli","Cömert","Cimri","Tembel","Çalışkan","Maceracı","Utangaç","Kıskanç","Flörtöz"];
const pfOf=P=>P.f===undefined?!S.f:P.f;


const nodeOf=x=>({n:x.n,f:x.f,role:x.role,age:x.pa,dead:!!x.dead});
function gpNodes(){
  if(S.gp&&S.gp.length)return S.gp.map(x=>{const a=x.age0+S.age;return{n:x.n,f:x.f,role:x.role,age:Math.min(a,x.dth),dead:a>=x.dth}});
  return S.people.filter(x=>x.role==="Büyükanne"||x.role==="Büyükbaba").map(nodeOf);
}





const pf2=x=>pface({dead:x.dead,pa:x.age,f:x.f});
const tnode=(x,tag,cls)=>`<div class="tn ${cls||""}${x.dead?" dead":""}"><span class="e">${pf2(x)}</span><span class="tt"><b>${esc(x.n)}</b><small>${esc(tag||x.role||"")}${x.age!=null?" · "+x.age+" yaşında"+(x.dead?" · †":""):""}</small></span></div>`;
const tcard=(title,items)=>items.length?`<div class="tg"><h3>${title}</h3>${items.join("")}</div>`:"";



/* ===== olaylar: teklifler, aldatma ===== */
