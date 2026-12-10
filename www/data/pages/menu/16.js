function readSlot(i){try{return JSON.parse(localStorage.getItem(slotKey(i)))}catch(e){return null}}

function slotModal(i){
  const d=readSlot(i);
  const b=[{t:"Buraya kaydet",sub:S.name+" · "+S.age+" yaş",f:()=>{writeSlot(i);drawMenu()}}];
  if(d){b.push({t:"Yükle",sub:d.S.name+" · "+d.S.age+" yaş",f:()=>{SNAP=[];S=d.S;$("log").innerHTML=d.log;$("log").scrollTop=1e9;render();$("mnu").classList.remove("on");mv="main"}});
    b.push({t:"Sil",f:()=>{try{localStorage.removeItem(slotKey(i))}catch(e){}drawMenu()}})}
  b.push({t:"Vazgeç",p:1});
  modal("Yuva "+(i+1),d?"Bu yuvada kayıtlı bir hayat var.":"Bu yuva boş.",b);
}

function drawMenu(){
  const row=(k,ic,a,b)=>`<button class="row" data-k="${k}"><span class="ic">${ic}</span><span class="tx"><b>${a}</b><small>${b}</small></span><span class="ch">›</span></button>`;
  let t="MENÜ",body="";
  if(mv==="main")body=row("save","💾","Kaydet / Yükle","3 kayıt yuvası")+row("new","🧑","Yeni Karakter","Yeni bir hayata başla")+row("store","🛍️","Mağaza","Yakında")+row("settings","⚙️","Ayarlar","Dil ve oyun sesleri");
  else if(mv==="save"){t="KAYDET / YÜKLE";body=[0,1,2].map(i=>{const d=readSlot(i);return row("s"+i,"💾","Yuva "+(i+1),d?esc(d.S.name)+" · "+d.S.age+" yaş · "+new Date(d.t).toLocaleDateString("tr-TR"):"Boş")}).join("")}
  else if(mv==="settings"){t="AYARLAR";body=row("langpg","🌐","Dil",LANG==="en"?"English":"Türkçe")+row("sound",GAME_AUDIO.enabled?"🔊":"🔇",LANG==="en"?"Game sounds":"Oyun sesleri",LANG==="en"?(GAME_AUDIO.enabled?"On · Tap to mute":"Off · Tap to enable"):(GAME_AUDIO.enabled?"Açık · Kapatmak için dokun":"Kapalı · Açmak için dokun"))}
  else if(mv==="lang"){t="DİL";body=row("lang-tr","🇹🇷","Türkçe",LANG==="tr"?"Seçili ✓":"")+row("lang-en","🇬🇧","English",LANG==="en"?"Seçili ✓":"")}
  else if(mv==="new"){t="YENİ KARAKTER";body=`<div class="fm"><label for="nn">Ad Soyad</label><input id="nn" maxlength="24" placeholder="Boş bırakırsan rastgele"><label>Cinsiyet</label>${chips("ng",[["","Rastgele"],["m","Erkek"],["f","Kadın"]],NS.g)}<label>Ülke</label>${ddHtml("ndd",[["","Rastgele","🎲"]].concat(Object.keys(CD).map(k=>[k,k,CD[k].flag])),NS.co)}<label>Şehir</label>${ddHtml("ncd",[["","Rastgele","🎲"]].concat(NS.co?CD[NS.co].cities.map(c=>[c,c,"📍"]):[]),NS.c)}<button class="go" id="ngo">Hayata başla</button></div>`}
  else{t="MAĞAZA";body=`<div class="fm" style="text-align:center;padding-top:40px"><div style="font-size:54px">🛍️</div><div style="font-size:24px;font-weight:800;margin:10px 0 6px">Yakında gelecek</div><small style="color:var(--mut);font-size:14px">Şimdilik DLC yok.</small></div>`}
  $("mnu").innerHTML=`<div class="oh"><button class="x" id="mx" aria-label="Geri">✕</button><h2>${t}</h2></div><div class="ol">${body}</div>`;
  $("mx").onclick=()=>{if(mv==="main")$("mnu").classList.remove("on");else{mv=mv==="lang"?"settings":"main";drawMenu()}};
  $("mnu").querySelectorAll("[data-k]").forEach(b=>{const k=b.dataset.k;b.onclick=()=>{
    if(k==="save"||k==="new"||k==="store"||k==="settings"){if(k==="new")NS={g:"",co:"",c:"",n:""};mv=k;drawMenu()}
    else if(k==="langpg"){mv="lang";drawMenu()}
    else if(k==="sound"){setGameAudioEnabled(!GAME_AUDIO.enabled);const resumed=unlockGameAudio();if(resumed&&resumed.then)resumed.then(()=>playGameSound("click")).catch(()=>{});else playGameSound("click");drawMenu()}
    else if(k.startsWith("lang-"))setLang(k.slice(5))
    else if(k[0]==="s")slotModal(+k[1]);
    else buy(k.slice(1))}});
  if($("ngo")){const nn=$("nn");nn.value=NS.n;
    [["ng","g"]].forEach(([id,k])=>{$(id).querySelectorAll(".chip").forEach(e=>e.onclick=()=>{
      NS.n=nn.value;NS[k]=e.dataset.v;if(k==="co")NS.c="";drawMenu()})})}
  [["ndd","co"],["ncd","c"]].forEach(([id,k])=>{const dd=$(id);if(!dd)return;
    $(id+"b").onclick=()=>{const o=dd.classList.contains("open");document.querySelectorAll(".dd.open").forEach(x=>x.classList.remove("open"));if(!o)dd.classList.add("open")};
    dd.querySelectorAll(".ddo").forEach(e=>e.onclick=()=>{NS.n=$("nn").value;NS[k]=e.dataset.v;if(k==="co")NS.c="";dd.classList.remove("open");setTimeout(drawMenu,230)})});
  const go=$("ngo");if(go)go.onclick=()=>{
    const name=($("nn").value||"").replace(/[<>&"]/g,"").trim().slice(0,24),g=NS.g,city=NS.c,co=NS.co||R(Object.keys(CD));
    modal("Yeni karakter","Mevcut hayatın kayıtlı değilse kaybolur.",[{t:"Başla",p:1,f:()=>{
      start({name:name||undefined,f:g===""?undefined:g==="f",city:city||undefined,country:co});$("mnu").classList.remove("on");$("occ").classList.remove("on");$("rls").classList.remove("on");mv="main"}},{t:"Vazgeç"}])};
}
