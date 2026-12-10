

/* --- hayat özeti --- */

const _db=deathBtns;deathBtns=function(){const b=_db();b.splice(b.length-1,0,{t:LX("📜 Hayat özeti","📜 Life summary"),sub:LX("Hayatının özeti","Review your life"),f:openSummary});return b};
const _dmn=drawMenu;drawMenu=function(){_dmn();if(mv==="main"){const ol=$("mnu").querySelector(".ol"),b=document.createElement("button");b.className="row";b.innerHTML='<span class="ic">📜</span><span class="tx"><b>'+LX("Hayat Özeti","Life Summary")+'</b><small>'+LX("Hayatının şu ana kadarki özeti","Your life so far")+'</small></span><span class="ch">›</span>';b.onclick=()=>{$("mnu").classList.remove("on");openSummary()};ol.insertBefore(b,ol.firstChild)}};
/* --- yıllık döngü --- */
