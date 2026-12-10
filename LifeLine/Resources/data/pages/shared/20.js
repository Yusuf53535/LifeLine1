

/* ===== v4: hastalık, mahkeme, işletme, dünya olayları, terfi, özet ===== */
let TXREADY=false;function reg(k,v){if(/^\s|[\s(+:%-]$/.test(k)){for(let i=PH.length-1;i>=0;i--)if(PH[i][0]===k)PH.splice(i,1);PH.push([k,v]);if(TXREADY)PH.sort((a,b)=>b[0].length-a[0].length)}else EX[k]=v;WR=null}
const TX={},LX=(a,b)=>{if(TX[a]!==b){TX[a]=b;reg(a,b)}return a};
const H=()=>S.hx=S.hx||{peak:0,jobs:[],crimes:0,jailY:0,promo:0,biz:[],wev:[],dis:[]};
const mkt=f=>{S.eco=Math.max(.5,Math.min(1.5,(S.eco||1)*(f<1?f:1+(f-1)*.5)));if(S.px)Object.keys(S.px).forEach(k=>S.px[k]*=f)};
const wlth=()=>S.p+S.assets.reduce((t,n)=>t+((ALLA.find(x=>x.n===n)||{c:0}).c),0);
const nn=()=>LX("Yok","None");
/* --- hastalıklar --- */
