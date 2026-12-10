function openInvestments(){
  initMkt();pgOpen(()=>({title:"YATIRIM YAP",rows:[
    {ic:"📊",t:"Portföyüm",d:"Toplam değer: "+TL(portVal())+" · Dağılım ve kâr / zarar",f:openPortfolio},
    {ic:"🏛️",t:"Hisse Senetleri",d:"Şirket hisseleri ve temettüler",f:()=>openMkt("HİSSE SENETLERİ",STOCKS)},
    {ic:"🥇",t:"Fon, Altın ve Döviz",d:"Altın, döviz ve yatırım fonları",f:()=>openMkt("FON VE ALTIN",FUNDS)},
    {ic:"₿",t:"Kripto Paralar",d:"Yüksek risk ve dalgalanma",f:()=>openMkt("KRİPTO PARALAR",COINS)},
    {ic:"💥",t:"Tüm portföyü sat",d:TL(portVal()),f:sellInvestmentPortfolio}
  ]}));
}

function portfolioHoldings(){
  initMkt();const colors=["#b499ee","#58d4bd","#f4c46b","#78b0ef","#ee91b8","#c4db8f","#a1a7ef","#f0a37a","#6ed3df","#cf9bdd","#adbcce","#d1a980","#8dc6a1"];
  return MK_ALL.map((m,i)=>({id:m.id,name:m.n,value:Math.max(0,(S.inv[m.id]||0)*S.px[m.id]),color:i<colors.length?colors[i]:"hsl("+Math.round((i*137.508)%360)+" 65% 70%)"})).filter(h=>h.value>0);
}

function portfolioSliceLabel(name,share,x,y){
  const words=name.split(/\s+/),lines=[];let current="";
  words.forEach(word=>{if(current&&(current+" "+word).length>16){lines.push(current);current=word}else current+=(current?" ":"")+word});if(current)lines.push(current);
  const nameLines=lines.slice(0,3);if(lines.length>3)nameLines[2]+="…";
  const percent="%"+(share*100).toFixed(1).replace(/\.0$/,"");
  const top=y-(nameLines.length*10)/2;
  return '<text class="portfolio-slice-label" x="'+x+'" y="'+top+'" text-anchor="middle" fill="#161b29" font-size="9" font-weight="700" pointer-events="none"><tspan x="'+x+'" font-size="11" font-weight="900">'+percent+'</tspan>'+nameLines.map(line=>'<tspan x="'+x+'" dy="10">'+esc(line)+'</tspan>').join('')+'</text>';
}

function portfolioAllocation(){
  const holdings=portfolioHoldings(),total=holdings.reduce((sum,h)=>sum+h.value,0);let angle=-Math.PI/2;
  const slices=holdings.map(h=>{
    const share=h.value/total,end=angle+share*Math.PI*2,middle=(angle+end)/2;
    const point=a=>[100+86*Math.cos(a),100+86*Math.sin(a)];const start=point(angle),finish=point(end);
    const shape=share>.999999?'<circle cx="100" cy="100" r="86" fill="'+h.color+'">':'<path d="M100 100 L'+start.join(' ')+' A86 86 0 '+(share>.5?1:0)+' 1 '+finish.join(' ')+' Z" fill="'+h.color+'">';
    const tooltip=esc(h.name)+': '+TL(h.value)+' (%'+(share*100).toFixed(1)+')';
    const label=share>=.08?portfolioSliceLabel(h.name,share,share>.999999?100:100+55*Math.cos(middle),share>.999999?95:100+55*Math.sin(middle)):'';
    angle=end;return '<g class="portfolio-slice" tabindex="0" role="img" aria-label="'+tooltip+'">'+shape+'<title>'+tooltip+'</title>'+(share>.999999?'</circle>':'</path>')+label+'</g>';
  }).join('');
  const chart='<svg class="portfolio-pie" viewBox="0 0 200 200" role="img" aria-label="Yatırımların değerlerine göre portföy dağılımı">'+(holdings.length?slices:'<circle cx="100" cy="100" r="86" fill="#38334e"/>')+'</svg>';
  const legend=holdings.length?holdings.map(h=>'<div class="portfolio-holding"><span class="finance-dot" style="background:'+h.color+'"></span><span>'+esc(h.name)+'</span><b>'+TL(h.value)+'<small>%'+(h.value/total*100).toFixed(1)+'</small></b></div>').join(''):'<p class="portfolio-empty">Henüz yatırımın yok. Yatırım yaptığında dağılımın burada görünecek.</p>';
  return '<section class="finance-summary"><div class="finance-summary-heading"><strong>Portföy dağılımı</strong><small>Her dilim, yatırımının portföydeki payını gösterir.</small></div><div class="portfolio-donut-wrap">'+chart+'</div><div class="portfolio-pie-total"><small>Toplam değer</small><b>'+TL(total)+'</b></div><div class="portfolio-holdings">'+legend+'</div></section>';
}

function portfolioHistoryPoints(range){
  const map=new Map();(S.pfh||[]).forEach(p=>{if(Number.isFinite(p.y)&&Number.isFinite(p.v)&&Number.isFinite(p.c)&&p.y>=S.age-range&&p.y<=S.age)map.set(p.y,{age:p.y,profit:p.v-p.c})});
  map.set(S.age,{age:S.age,profit:Math.round(portVal()-portCost())});return [...map.values()].sort((a,b)=>a.age-b.age);
}

function portfolioProfitChart(range){
  const points=portfolioHistoryPoints(range),values=points.map(p=>p.profit),low=Math.min(0,...values),high=Math.max(0,...values),pad=Math.max(1,(high-low)*.12),min=low-pad,max=high+pad;
  const x=age=>40+(age-(S.age-range))/range*266,y=value=>20+(max-value)/(max-min)*140;
  const path=points.map((p,i)=>(i?'L':'M')+x(p.age).toFixed(2)+' '+y(p.profit).toFixed(2)).join(' ');
  const current=points[points.length-1].profit,color=current<0?'#ff8b9f':'#58d4bd';
  const grid=[max,(max+min)/2,min].map(v=>'<line x1="40" x2="306" y1="'+y(v)+'" y2="'+y(v)+'" stroke="#ffffff0c"/><text x="3" y="'+(y(v)+4)+'" fill="#aaa0bd" font-size="9">'+esc(socialCompactNumber(Math.abs(v)))+(v<0?'-':'')+'</text>').join('');
  const svg='<svg class="portfolio-line-svg" viewBox="0 0 326 190" role="img" aria-label="Son '+range+' yılda portföy kâr zarar grafiği">'+grid+'<line x1="40" x2="306" y1="'+y(0)+'" y2="'+y(0)+'" stroke="#bca9d044" stroke-dasharray="4 4"/><path d="'+path+'" fill="none" stroke="'+color+'" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>'+points.map(p=>'<circle cx="'+x(p.age)+'" cy="'+y(p.profit)+'" r="3" fill="'+color+'"><title>'+p.age+' yaş: '+TL(p.profit)+'</title></circle>').join('')+'<text x="40" y="183" fill="#aaa0bd" font-size="10">'+range+' yıl önce</text><text x="306" y="183" fill="#aaa0bd" font-size="10" text-anchor="end">Şimdi</text></svg>';
  return '<section class="finance-summary portfolio-chart"><div class="finance-summary-heading"><strong>Portföy kâr / zarar</strong><small>Güncel: '+(current>0?'+':'')+TL(current)+'</small></div><div class="portfolio-ranges">'+[1,2,5,10].map(n=>'<button data-portfolio-range="'+n+'" class="'+(n===range?'active':'')+'" aria-pressed="'+(n===range)+'">'+n+' yıl</button>').join('')+'</div>'+svg+'<small class="portfolio-chart-note">'+(points.length<2?'Yıl geçtikçe geçmiş verilerin oluşacak.':'Kayıtlı yılların yatırım değeri − alış maliyeti. Temettüler dahil değildir.')+'</small></section>';
}

function openPortfolio(){initMkt();portfolioChartRange=1;recordPortfolioPoint();pgOpen(()=>({title:"PORTFÖYÜM",intro:portfolioAllocation()+portfolioProfitChart(portfolioChartRange),rows:[]}))}

function openFinance(){
  initMkt();pgOpen(()=>{const flow=financeCashflow(),economy=countryEconomy(S.home||"Türkiye");
    const stats=[["Yıllık enflasyon","%"+(economy.inflation*100).toFixed(1),""],["Yıllık net gelir",TL(flow.annualIncome),"income"],["Aylık net gelir",TL(flow.income),"income"],["Aylık gider",TL(flow.expenses),"expense"],["Aylık net",(flow.net>0?"+":"")+TL(flow.net),flow.net<0?"expense":"income"]];
    return{title:"FİNANS",intro:financeDonut(flow)+'<section class="finance-mini">'+stats.map(([label,value,color])=>'<div><span>'+label+'</span><b class="'+color+'">'+value+'</b></div>').join("")+'</section>',rows:[{ic:"📈",t:"Yatırım yap",d:"Hisse, fon, altın, döviz ve kripto · Portföy yönetimi",f:openInvestments}]};
  });
}

function openMkt(title,list){
  pgOpen(()=>({title,intro:`<div class="row cur"><span class="ic">💰</span><span class="tx"><b>Nakit: ${TL(S.p)}</b><small>Fiyatlar her yıl değişir</small></span></div>`,
   rows:list.map(m=>{const px=S.px[m.id],u=S.inv[m.id]||0,pp=S.pxPrev[m.id],ch=pp?Math.round((px/pp-1)*100):0;
    return{ic:m.ic,t:m.n+" ("+m.s+")",d:"Fiyat "+TL(px)+" · Yıllık "+(ch>=0?"+":"")+ch+"%"+(u>0?" · Elinde "+fmtU(u)+" adet ("+TL(u*px)+")":""),f:()=>trade(m.id)}})}));
}
