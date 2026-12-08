// Run with node tests/long-run.cjs from the repository root.
// Isolated Turkish household and annual plan scenarios, not complete playthroughs.
const fs=require('fs'),html=fs.readFileSync('index.html','utf8'),limits=fs.readFileSync('data/gameplay/01-limits-and-balance.js','utf8');
function cut(a,b){let i=html.lastIndexOf(a),j=html.indexOf(b,i);if(i<0||j<0)throw Error(a);return html.slice(i,j)}
const code=[
 limits.slice(limits.indexOf('const GAME_BALANCE'),limits.indexOf('function annualActionCounts')),
 'function pushHard(){'+cut('S.worked=true;const g=','apply({m:-3,h:-2})')+'}',
 cut('const lifeTracks=', 'const pgOpenBeforeAdoption'),
 cut('function salaryBreakdown','function incomeSalary'),
 cut('function yearlyCost(nn){','return{p:parts,t:parts.reduce')+'return {t:parts.reduce((a,x)=>a+x[1],0)}}',
 cut('if(S.job){S.perf=cl(S.perf+rnd(-6,3));','S.worked=false').replace(/^/,'function review(){')+'}'
].join('\n');
const run=Function('mode','seed','html',code+simulate.toString().split('seed){')[1].slice(0,-1));
console.log('scenario | cash (million wage-indexed TL) | burnouts | offers | jobless years | negative years');
for(const mode of ['normal','intense','rest','gig','family','idle','rotate','low','active','gigRest']){
 let r=Array.from({length:500},(_,i)=>run(mode,i+1,html));
 console.log(mode,...r[0].map((_,i)=>+(r.reduce((a,x)=>a+x[i],0)/r.length).toFixed(2)));
}
function simulate(mode,html,seed){
 const Math=Object.create(globalThis.Math);Math.random=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 const CD={'Türkiye':{w:1,cf:1}},ECON_PROFILES={'Türkiye':{inflation:.16,tax:[.12,.20,.28,.35],social:.10}};
 const e={wages:1,prices:1,inflation:.16,housingPrices:1},state={history:[]};
 const countryEconomy=()=>e,economyState=()=>state,housingPriceIndex=()=>1,wm=()=>e.wages,careerCountry=()=>'Türkiye',TL=String;
 const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1)),cl=x=>Math.max(0,Math.min(100,x)),availableOwnedHome=()=>false,syncPropertyUnits=()=>[];
 let burns=0,offers=0,jobless=0,negative=0;
 const line=t=>{if(t.startsWith('Tükendin'))burns++},hasRegularEmployment=()=>!!S.job,ensureCareerProgress=()=>({rankYears:3});
 const S={age:24,p:mode==='idle'?20000000:0,job:mode==='idle'?null:{s:mode==='low'?240000:480000},perf:65,assets:[],people:[],m:80,h:80,g:50,married:mode==='family'};
 const p=lifePlan();p.skills[0]=80;p.jobs[0]=3;
 for(let y=0;y<40;y++){
 S.age++;advanceEconomy();
 S.people=S.married?[y,y-3].filter(pa=>pa>=0&&pa<18).map(pa=>({role:'Kız',pa,b:50})):[];
 p.pace=['intense','rest'].includes(mode)?2:mode==='rotate'&&p.stress<40?2:1;
 S.worked=false;if(mode==='active'&&S.job)pushHard();
 p.focus=mode==='gigRest'?(p.stress>=55?'rest':'g02'):mode==='rest'||mode==='rotate'&&p.stress>=40?'rest':mode==='gig'?'g02':'free';
 planYear();const once=JSON.stringify([S.p,p.stress,S.perf,p.jobs]);planYear();if(once!==JSON.stringify([S.p,p.stress,S.perf,p.jobs]))throw Error("duplicate year");
 if(S.job?.outsideOffer){offers++;S.job.s=S.job.outsideOffer.pay;S.perf=50}
 if(S.job)S.p+=salaryBreakdown(S.job.s).net;else jobless++;
 S.p-=yearlyCost().t;review();if(S.p<0)negative++;
 if(!Number.isFinite(S.p)||p.stress<0||p.stress>100)throw Error(mode);
 }
 // Mean ending cash in millions of wage-indexed TL, burnouts, offers,
 // years without employment (no reapplication), years below zero.
 return [S.p/e.wages/1e6,burns,offers,jobless,negative];
}