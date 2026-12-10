// İsimlere ilişki bilgisini olay metninde ekler.
function relationshipRoleLabel(person){
 if(person===S.partner||(S.partner&&person.id!=null&&S.partner.from===person.id))return S.married?"Eşin":"Sevgilin";
 if(S.biz?.partnership?.personId===person.id&&person.n===S.biz.partnership.name)return "İş ortağın";
 const labels={"Anne":"Annen","Baba":"Baban","Oğul":"Oğlun","Kız":"Kızın","Kız kardeş":"Kız kardeşin","Erkek kardeş":"Erkek kardeşin","Arkadaş":"Arkadaşın","İş arkadaşı":"İş arkadaşın","Çalışan":"Çalışanın","İş ortağı":"İş ortağın","Eski iş ortağı":"Eski iş ortağın","Eski eş":"Eski eşin","Eski sevgili":"Eski sevgilin","Patron":"Patronun","Sınıf arkadaşı":"Sınıf arkadaşın","Kuzen":"Kuzenin","Teyze":"Teyzen","Hala":"Halan","Dayı":"Dayın","Amca":"Amcan","Büyükanne":"Büyükannen","Büyükbaba":"Büyükbaban","Üvey kardeş":"Üvey kardeşin","Gelin":"Gelinin","Damat":"Damadın"};
 return person.role==="Düşman"||person.enemy?"Düşmanın":labels[person.role]||person.role||"Tanıdığın";
}
function relationshipNamedText(value){
 if(typeof value!=="string"||!S)return value;
 const people=[S.partner,...(S.people||[]),...(S.cls||[]),...(S.cw||[]),...(S.formerPartners||[])].filter(p=>p&&p.n&&p.n!==S.name);
 const names=new Map();
 for(const p of people)if(!names.has(p.n))names.set(p.n,relationshipRoleLabel(p));
 // Resolve each match from the original text once, including overlapping surnames.
 const all=[...names.keys()].sort((a,b)=>b.length-a.length);
 if(!all.length)return value;
 const escape=s=>s.replace(/[.*+?^${}()|[\]\\]/g,"\\$&");
 const regex=new RegExp("(^|[^\\p{L}\\p{N}_])("+all.map(escape).join("|")+")(?![\\p{L}\\p{N}_])","gu");
 return value.replace(regex,(whole,before,name,offset,text)=>{
  if(/^\s*\(/.test(text.slice(offset+whole.length)))return whole;
  return before+name+" ("+names.get(name)+")";
 });
}
const lineBeforeRelationNames=line;
line=function(text,kind){return lineBeforeRelationNames(relationshipNamedText(text),kind)};
const modalBeforeRelationNames=modal;
modal=function(title,text,buttons){return modalBeforeRelationNames(relationshipNamedText(title),relationshipNamedText(text),buttons)};

$("next").onclick=nextYear;
