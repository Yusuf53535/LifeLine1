function nameKid(q,opp){
  NOPOP=true;
  const sn=q.n.split(" ").slice(1).join(" "),fn=q.n.split(" ")[0];
  const s=$("sheet");s.style.animation="none";void s.offsetWidth;s.style.animation="";
  s.innerHTML=`<h2></h2><p></p><input type="text" id="kn" maxlength="20" aria-label="İsim"><button class="p" id="kok" style="margin-top:10px;text-align:center">Adı koy</button><button id="kra" style="text-align:center">Rastgele bırak</button>`;
  s.querySelector("h2").textContent=q.f?"Kızına isim ver":"Oğluna isim ver";
  s.querySelector("p").textContent=(opp?"Çocuğun dünyaya geldi!":"Evlatlığın ailene katıldı!")+" Ona bir isim ver.";
  const inp=$("kn");inp.value=fn;
  $("kok").onclick=()=>{const v=(inp.value||"").replace(/[<>&"]/g,"").trim().slice(0,20);
    if(v){q.n=v+(sn?" "+sn:"");line("Çocuğuna "+q.n+" adını verdin.","gold")}
    $("modal").classList.remove("on");render()};
  $("kra").onclick=()=>{$("modal").classList.remove("on");render()};
  $("modal").classList.add("on");
}
