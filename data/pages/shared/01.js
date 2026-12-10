
window.addEventListener("error",function(e){try{var l=document.getElementById("ld");if(l)l.style.display="none";var d=document.createElement("div");d.style.cssText="position:fixed;left:8px;right:8px;top:8px;z-index:99;background:#7f1d1d;color:#fff;padding:10px;border-radius:10px;font:12px/1.4 monospace;word-break:break-all";d.textContent="HATA: "+e.message+" (satır "+e.lineno+":"+e.colno+")";document.body.appendChild(d)}catch(x){}});
setTimeout(function(){var l=document.getElementById("ld");if(l)l.style.display="none"},6000);
