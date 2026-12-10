function footballCountry(){return LOC().ctry}

function footballEligibility(){
  if(!canStartCareer())return false;
  if(S.dead)return false;
  const message=S.f?"Bu seçmeler erkek futbol takımları içindir.":S.age<18||S.uni?"18 yaşında olmalı ve öğrenci olmamalısın.":S.jail>0?"Hapisteyken seçmelere katılamazsın.":null;
  if(message){modal("Futbol seçmeleri",message,[{t:"Tamam",p:1}]);return false}
  return true;
}

function footballTrial(){
  if(!footballEligibility())return;
  const country=footballCountry();
  modal("Pozisyonunu seç",country+" seçmeleri için hangi pozisyonda oynuyorsun?",FOOTBALL_POSITIONS.map(position=>({t:position,f:()=>{
    if(!footballEligibility())return;
    S.footballPosition=position;render();
    modal("Profesyonel futbolcu",footballCountry()+" · "+position+". Seçmeler ücretsiz; sağlık 70+ olmalı. Teklifler çoğunlukla ikinci ligden gelir.",[{t:"Seçmelere katıl",p:1,f:()=>runFootballTrial(position)},{t:"Pozisyonu değiştir",f:footballTrial},{t:"Vazgeç"}]);
  }})).concat([{t:"Vazgeç",p:1}]));
}

function openFootballTable(){
  pgOpen(()=>{const f=S.job&&S.job.football;if(!f)return{title:"LİG TABLOSU",rows:[]};
    const table=rankFootballTable(f);
    const header='<div class="row cur"><span class="ic">🏆</span><span class="tx"><b>'+esc(FOOTBALL_LEAGUES[f.league].country+" · "+FOOTBALL_LEAGUES[f.league].name)+'</b><small>Sezon '+f.season+' · '+(f.completed?'Sezon tamamlandı':'Sezon başlangıcı')+'</small></span></div>';
    const grid='<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;font-size:12px;text-align:center"><thead><tr>'+['#','Takım','O','G','B','M','AV','P'].map(x=>'<th style="padding:8px 4px">'+x+'</th>').join('')+'</tr></thead><tbody>'+table.map((t,i)=>'<tr style="background:'+(t.team===f.team?'rgba(192,132,252,.3)':'rgba(255,255,255,.04)')+';border-bottom:1px solid rgba(255,255,255,.12)"><td style="padding:9px 4px">'+(i+1)+'</td><td style="text-align:left;padding:9px 4px">'+esc(t.team)+(t.team===f.team?' ⭐':'')+'</td>'+[t.o,t.g,t.b,t.m,t.a-t.y,t.p].map(x=>'<td style="padding:9px 4px">'+x+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>';
    return{title:"LİG TABLOSU",intro:header+grid,rows:[]};
  });
}

function footballJobPage(){
  PG=[];pgOpen(()=>{const j=S.job,f=j&&j.football;if(!f)return{title:"İŞİM",rows:[]};return{title:"FUTBOL KARİYERİ",intro:'<div class="row cur"><span class="ic">⚽</span><span class="tx"><b>'+esc(f.team)+'</b><small>'+esc(FOOTBALL_LEAGUES[f.league].country+" · "+FOOTBALL_LEAGUES[f.league].name)+' · '+esc(f.position||S.footballPosition||"Pozisyon seçilmedi")+' · '+TL(j.s)+'/yıl · Performans: '+S.perf+'%</small></span></div>',rows:[
    {ic:"🏆",t:"Lig tablosu",d:"Takımlar, maçlar ve puan durumu",f:openFootballTable},
    {ic:"💪",t:"Antrenman yap",d:"Performans artar · Bu yıl bir kez",f:()=>{if(S.worked)return modal("Antrenman","Bu yıl zaten antrenman yaptın.",[{t:"Tamam",p:1}]);S.worked=true;S.perf=cl(S.perf+rnd(6,12));apply({h:2,m:2});line("Takım antrenmanına katıldın, performansın arttı.","good");render();pgDraw()}},
    {ic:"🚪",t:"Takımdan ayrıl",d:f.team,f:()=>modal("Takımdan ayrıl","Sözleşmeni bitirmek istediğine emin misin?",[{t:"Ayrıl",f:()=>{line(f.team+" takımından ayrıldın.");S.job=null;PG=[];$("pg").classList.remove("on");render();drawOcc()}},{t:"Vazgeç",p:1}])}
  ]}});
}
