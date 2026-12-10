

const dget=id=>DIS.find(x=>x.id===id);


const dpick=()=>{const L1=DIS.filter(d=>S.age>=d.a&&(d.id!=="endometriozis"||S.f)&&!(S.dis||[]).some(x=>x.id===d.id));const regular=L1.filter(d=>!d.fatality);return L1.length?R(regular.length&&Math.random()<.85?regular:L1):null};

