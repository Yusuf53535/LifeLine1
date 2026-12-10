function teamSportTrial(sport){
  if(!canStartCareer()||S.dead)return;
  const cfg=TEAM_SPORTS[sport];if(!cfg)return;
  if(S.age<18||S.uni||S.jail>0)return modal(cfg.name,"18 yaşında, öğrenci olmayan ve hapiste olmayan kişiler seçmelere katılabilir.",[{t:"Tamam",p:1}]);
  modal("Pozisyonunu seç",LOC().ctry+" · "+cfg.name,cfg.positions.map(position=>({t:position,f:()=>modal("Takım seçmeleri",LOC().ctry+" · "+position+". Seçmeler ücretsiz; sağlık "+cfg.health+"+ olmalı.",[{t:"Seçmelere katıl",p:1,f:()=>runTeamSportTrial(sport,position)},{t:"Vazgeç"}])})).concat([{t:"Vazgeç"}]));
}

function openTeamSportTable(){
  pgOpen(()=>{const f=S.job&&S.job.teamSport;if(!f)return{title:"LİG TABLOSU",rows:[]};const l=TEAM_SPORT_LEAGUES[f.league],rank=f.table.slice().sort((a,b)=>b.p-a.p||b.g-a.g||(b.a-b.y)-(a.a-a.y));
    return{title:"LİG TABLOSU",intro:'<div class="row cur"><span class="tx"><b>'+esc(l.country+" · "+l.name)+'</b><small>Sezon '+f.season+' · '+(f.completed?'Sezon tamamlandı':'Sezon başlangıcı')+'</small></span></div><div style="overflow-x:auto"><table style="width:100%;text-align:center;font-size:12px"><thead><tr>'+['#','Takım','O','G','M',f.sport==='basketball'?'Sayı farkı':'Set farkı','P'].map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody>'+rank.map((r,i)=>'<tr style="background:'+(r.team===f.team?'rgba(192,132,252,.3)':'transparent')+'"><td>'+(i+1)+'</td><td style="text-align:left;padding:10px 4px">'+esc(r.team)+(r.team===f.team?' ⭐':'')+'</td>'+[r.o,r.g,r.m,r.a-r.y,r.p].map(n=>'<td>'+n+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>',rows:[]};
  });
}

function teamSportJobPage(){
  PG=[];pgOpen(()=>{const j=S.job,f=j&&j.teamSport;if(!f)return{title:"İŞİM",rows:[]};const l=TEAM_SPORT_LEAGUES[f.league];return{title:"SPOR KARİYERİ",jobDetails:true,intro:'<div class="row cur"><span class="tx"><b>'+esc(f.team)+'</b><small>'+esc(l.country+" · "+l.name+" · "+f.position)+' · '+TL(j.s)+'/yıl · Performans: '+S.perf+'%</small></span></div>',rows:[
    {ic:"🏆",t:"Lig tablosu",d:"Takımlar ve puan durumu",f:openTeamSportTable},
    {ic:"💪",t:"Antrenman yap",d:"Bu yıl bir kez · Performans artar",f:()=>{if(S.worked)return modal("Antrenman","Bu yıl zaten antrenman yaptın.",[{t:"Tamam",p:1}]);S.worked=true;S.perf=cl(S.perf+rnd(6,12));apply({h:2,m:2});render();pgDraw()}},
    {ic:"🚪",t:"Takımdan ayrıl",d:f.team,f:()=>modal("Takımdan ayrıl","Sözleşmeni bitirmek istediğine emin misin?",[{t:"Ayrıl",f:()=>{line(f.team+" takımından ayrıldın.");S.job=null;PG=[];$("pg").classList.remove("on");render();drawOcc()}},{t:"Vazgeç",p:1}])}
  ]}});
}
