function assetCount(name){return S.assets.filter(n=>n===name).length}

function removeOneAsset(name){const index=S.assets.indexOf(name);if(index>=0)S.assets.splice(index,1)}

function propertyLayout(unit){return unit.layout||defaultHomeLayout(unit.name)}

function propertyBasePrice(unit){
 return ALLA.find(asset=>asset.n===unit.name).c*HOME_LAYOUTS[propertyLayout(unit)]/HOME_LAYOUTS[defaultHomeLayout(unit.name)];
}

function propertyDescription(unit){
 const loc=unit.location;
 return homeType(unit.name)+" · "+propertyLayout(unit)+(loc?" · "+esc([loc.district,loc.city,loc.country].filter(Boolean).join(", ")):"");
}

function syncPropertyUnits(){
  if(!S)return[];
  S.propertyUnits=Array.isArray(S.propertyUnits)?S.propertyUnits:[];S.propertySequence=Math.max(S.propertySequence||0,...S.propertyUnits.map(unit=>Number(unit.id)||0));
  const counts={};S.assets.filter(n=>HOMES.includes(n)).forEach(n=>counts[n]=(counts[n]||0)+1);
  const kept={};S.propertyUnits=S.propertyUnits.filter(unit=>{kept[unit.name]=(kept[unit.name]||0)+1;return kept[unit.name]<=(counts[unit.name]||0)});
  Object.keys(counts).forEach(name=>{let count=S.propertyUnits.filter(u=>u.name===name).length;const legacyRent=count===0&&!!S.rent?.[name];while(count<counts[name]){S.propertyUnits.push({id:++S.propertySequence,name,condition:S.cond?.[name]??100,rented:legacyRent&&count===0});count++}});
  for(const unit of S.propertyUnits)unit.location??=housingLocation(LOC());
  return S.propertyUnits;
}

function propertyValue(unit){return Math.round(propertyBasePrice(unit)*(.55+.45*unit.condition/100)*.85)}

function propertyRent(unit){return Math.round(propertyBasePrice(unit)*.032*(.5+unit.condition/200))}

function collectPropertyRent(){
  if(!S||S.propertyRentAge===S.age)return 0;S.propertyRentAge=S.age;
  let total=0;syncPropertyUnits().filter(u=>u.rented).forEach(unit=>{
    if(Math.random()<.06){line(unit.name+" kiracısı bu yıl ödeme yapmadı.","bad");return}
    let rent=propertyRent(unit);
    if(Math.random()<.15){
      unit.condition=Math.max(5,unit.condition-rnd(8,18));
      const repair=Math.round(rent*.45);
      rent-=repair;
      line(unit.name+" acil onarımı için kiradan "+TL(repair)+" kesildi.","bad");
    }else if(Math.random()<.16){
      rent=Math.round(rent*.67);
      line(unit.name+" dört ay boş kaldı.","bad");
    }
    total+=rent;
  });return total;
}

function openPropertyUnit(id){
  pgOpen(()=>{const units=syncPropertyUnits(),unit=units.find(u=>u.id===id);if(!unit)return{title:"MÜLK",rows:[]};
    const number=units.filter(u=>u.name===unit.name).findIndex(u=>u.id===id)+1,value=propertyValue(unit),repair=Math.max(500,Math.round(propertyBasePrice(unit)*.12*(100-unit.condition)/100));
    return{title:unit.name+" · "+number,intro:'<div class="row cur"><span class="ic">'+homeIcon(unit.name)+'</span><span class="tx"><b>'+esc(unit.name)+' · '+number+'</b><small>'+propertyDescription(unit)+' · Durum %'+unit.condition+' · '+(unit.rented?'Kirada':'Boş')+'</small></span></div>',rows:[
      {ic:"🔑",t:unit.rented?"Kiracıyı çıkar":"Kiraya ver",d:"Yıllık "+TL(propertyRent(unit)),f:()=>{
        if(!syncPropertyUnits().some(u=>u.id===id))return;
        if(!unit.rented&&unit.condition<30)return modal("Kiralama","Önce evi restore etmelisin.",[{t:"Kapat",p:1}]);
        unit.rented=!unit.rented;updatePropertyRentFlags();line(unit.name+" · "+number+(unit.rented?" kiraya verildi.":" kiracısı çıkarıldı."),"good");render();pgDraw();
      }},
      {ic:"🛠️",t:"Restore et",d:unit.condition===100?"Mükemmel durumda":TL(repair),f:()=>{
        if(unit.condition===100)return;
        modal("Restore et","Bu evin bakım bedeli: "+TL(repair),[{t:"Restore et",p:1,f:()=>{
          if(!syncPropertyUnits().some(u=>u.id===id))return;
          if(S.p<repair)return modal("Restore et","Yeterli paran yok.",[{t:"Kapat",p:1}]);S.p-=repair;unit.condition=100;line(unit.name+" · "+number+" restore edildi.","good");render();pgDraw();
        }},{t:"Kapat"}]);
      }},
      {ic:"🏷️",t:"Bu evi sat",d:TL(value),f:()=>modal("Evi sat","Yalnızca "+unit.name+" · "+number+" satılacak. Satış değeri: "+TL(value),[{t:"Sat",p:1,f:()=>{
        if(!syncPropertyUnits().some(u=>u.id===id))return;
        removeOneAsset(unit.name);S.propertyUnits=S.propertyUnits.filter(u=>u.id!==id);S.p+=value;
        if(!assetCount(unit.name)){if(S.rent)delete S.rent[unit.name];if(S.cond)delete S.cond[unit.name]}
        updatePropertyRentFlags();line(unit.name+" · "+number+" satıldı. (+"+TL(value)+")","gold");PG.pop();render();pgDraw();
      }},{t:"Kapat"}])}
    ]};
  });
}
