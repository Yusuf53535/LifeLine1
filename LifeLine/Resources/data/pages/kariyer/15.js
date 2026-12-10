function drawOcc(){
  const cur=S.job?`<button class="row cur" data-k="w"><span class="ic">💼</span><span class="tx"><b>${S.job.n}</b><small>Performans: ${S.perf}% · ${TL(S.job.s)}/yıl</small><div class="pf"><i style="width:${S.perf}%"></i></div></span><span class="ch">›</span></button>`
   :`<div class="row cur"><span class="ic">💼</span><span class="tx"><b>Şu an işsizsin</b><small>Aşağıdan bir iş seç</small></span></div>`;
  $("occ").innerHTML=`<div class="who"><div class="wi"><div id="name2" style="color:var(--ac);font-weight:800;font-size:19px">${S.name}</div><div id="meta">${stage()}</div></div><div class="mn"><div style="color:${S.p<0?"var(--red)":"var(--gold)"};font-weight:800;font-size:22px">${TL(S.p)}</div><small>Banka Bakiyesi</small></div></div>
  <div class="oh"><button class="x" id="occx" aria-label="Kapat">✕</button><h2>MESLEKLER</h2></div>
  <div class="ol">${uniRow()}${cur}${ROWS.map((r,i)=>(S.uni||S.age<18)&&i===0?"":`<button class="row" data-k="${i}"><span class="ic">${r[0]}</span><span class="tx"><b>${r[1]}</b><small>${i===0?(S.advancedStudy?S.advancedStudy.title+" · Tez ve ilerleme":"Üniversite sınavı, bölüm ve lisansüstü eğitim"):r[2]}</small></span><span class="ch">›</span></button>`).join("")}</div>`;
  $("occx").onclick=()=>$("occ").classList.remove("on");
  $("occ").querySelectorAll("[data-k]").forEach(b=>{const k=b.dataset.k;b.onclick=()=>k==="u"?openUni():k==="w"?jobWork():ROWS[k][3]()});
}

function openOcc(){if(S.dead)return;if(S.jail>0)return modal("Hapistesin","Hapisteyken iş arayamazsın.",[{t:"Kapat",p:1}]);drawOcc();$("occ").classList.add("on")}
