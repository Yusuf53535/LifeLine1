// İlişkiler: kişi kartı ve yıllık sınırları olan eylemler.
function relationshipAge(person, fallback) {
  if (Number.isFinite(person.pa)) return person.pa;
  if (Number.isFinite(person.age)) return person.age;
  const source = [...(S.people || []), ...(S.cls || []), ...(S.cw || [])].find(
    (p) => p.id === person.from,
  );
  return source && Number.isFinite(source.pa)
    ? source.pa
    : fallback && Number.isFinite(fallback.pa)
      ? fallback.pa
      : S.age;
}
function relationshipFamily(person) {
  return /Anne|Baba|kardeş|Oğul|Kız|Yeğen|Kuzen|Dede|Nine|Büyükanne|Büyükbaba|Amca|Teyze|Hala|Dayı/i.test(
    person.kinshipRole || person.role || "",
  );
}
function requestRelationshipMoney(person) {
  if (S.relationshipMoneyYear === S.age)
    return modal(
      "Para iste",
      "Bu yıl zaten maddi yardım istedin. Gelecek yıl tekrar deneyebilirsin.",
      [{ t: "Kapat", p: 1 }],
    );
  S.relationshipMoneyYear = S.age;
  if (person.b >= 50 && Math.random() < Math.max(.05,person.b / 180+(relationshipTrust(person)-50)/250)) {
    const parent = person.role === "Anne" || person.role === "Baba",
      amount = Math.round(rnd(parent ? 300 : 150, parent ? 1500 : 500) * Math.min(2, wm()));
    S.p += amount;
    person.b = cl(person.b - 5);
    line(person.n + " sana " + TL(amount) + " verdi.", "gold");
  } else {
    person.b = cl(person.b - 7);
    line(person.n + " para vermeyi reddetti.", "bad");
  }
  render();
}
function openRelationshipPerson(original) {
  if (!original || !S || S.dead) return;
  const life = S;
  const current = () =>
    S.partner &&
    (S.partner === original || (original.id !== undefined && S.partner.from === original.id))
      ? S.partner
      : original;
  const identity = original.id !== undefined ? "id:" + original.id : "name:" + original.n;
  const action = (ic, title, description, kind, callback, disabled = false) => {
    const limit = GAME_BALANCE.relationshipLimits[kind],
      key = "relation:" + identity + ":" + kind;
    const remaining = limit ? annualActionRemaining(key, limit) : null;
    return {
      ic,
      t: title,
      d: description + (limit ? " · " + remaining + "/" + limit + " hak" : ""),
      disabled: disabled || remaining === 0,
      f: () => {
        if (S !== life || S.dead) return;
        const person = current();
        if (!person || person.dead) return;
        if (limit && !useAnnualAction(key, limit)) return;
        const scroller = $("pg").querySelector(".ol"),
          position = scroller ? scroller.scrollTop : 0;
        runResultBarAction(()=>{const before=person.b;callback(person);rememberRelationshipAction(person,kind,before)}, "İlişki sonucu");
        render();
        pgDraw();
        const fresh = $("pg").querySelector(".ol");
        if (fresh) fresh.scrollTop = position;
      },
    };
  };
  pgOpen(() => {
    if (S !== life) return { title: "KİŞİ", rows: [] };
    const person = current(),
      partner = person === S.partner,
      age = relationshipAge(person, original),
      family = relationshipFamily(original),
      adult = S.age >= 18 && age >= 18,
      role = partner ? (S.married ? "Eşin" : "Sevgilin") : person.enemy?"Düşman":person.role || "Tanıdığın";
    const bond = cl(person.b || 0),
      face = pface({ pa: age, f: person.f, dead: person.dead });
    const intro='<section class="relationship-profile"><span class="relationship-avatar">'+face+'</span><div class="relationship-profile-info"><strong>'+esc(person.n)+'</strong><div class="relationship-detail"><span aria-hidden="true">♡</span><span>'+esc(role)+' · '+age+' yaşında'+(person.dead?' · Vefat etti':'')+'</span></div><div class="relationship-detail relationship-detail-job"><span aria-hidden="true">💼</span><span>'+esc(typeof pjob==="function"?pjob(person):"")+'</span></div><div class="relationship-bond-box"><span>İlişki</span><div class="relationship-bond-track"><i style="width:'+bond+'%"></i></div><b>'+bond+'%</b></div></div></section>'+(typeof childSupportHtml==='function'?childSupportHtml(person):'')+((partner||person.personalityTraits)&&typeof partnerPersonalityHtml==='function'?partnerPersonalityHtml(person):'');
    if (person.dead) return { title: "KİŞİ", intro, rows: [] };
    const rows = [
      action("💬", "Sohbet et", "İlişkinizi güçlendir", "chat", (p) => {
        p.b = cl(p.b + 4);
        apply({ m: 1 });
        line(p.n + " ile sohbet ettin.", "good");
      }),
      action("🌟", "İltifat et", "Güzel bir söz söyle", "compliment", (p) => {
        p.b = cl(p.b + 5);
        apply({ m: 1 });
        line(p.n + " iltifatına sevindi.", "good");
      }),
      action("💢", "Hakaret et", "İlişkiniz zarar görür", "insult", (p) => {
        p.b = cl(p.b - 15);
        apply({ m: -2 });
        line(p.n + " hakaretin yüzünden kırıldı.", "bad");
      }),
    ];
    if (S.age >= 18)
      rows.push(
        action("🎁", "Hediye al", TL(partner ? 5000 : 2000), "gift", (p) => {
          const cost = partner ? 5000 : 2000;
          if (S.p < cost) {
            const counts = annualActionCounts();
            counts["relation:" + identity + ":gift"]--;
            return modal("Hediye al", "Yeterli paran yok.", [{ t: "Kapat", p: 1 }]);
          }
          S.p -= cost;
          p.b = cl(p.b + 10);
          apply({ m: 2 });
          line(p.n + " için hediye aldın. (-" + TL(cost) + ")", "good");
        }),
      );
    if(typeof kinshipAndSupportRows==='function')rows.push(...kinshipAndSupportRows(person,partner));
    if (!partner && !person.historyId && (!family || /^(kuzen|uzak akraba|uzak kuzen)$/i.test((person.role||"").trim())) && datingAgeAllowed(S.age,age))
      rows.push(
        action(
          "💌",
          "Çıkma teklif et",
          S.partner ? "Önce mevcut ilişkini bitirmelisin" : "Şansınız bağınıza ve görünümüne bağlı",
          "proposal",
          (p) => askOut(p),
          !!S.partner,
        ),
      );
    if (partner) {
      rows.push(
        action(
          "🌹",
          "Randevuya çık",
          S.age >= 18 ? TL(2000) : "Birlikte vakit geçir",
          "date",
          (p) => {
            if (S.age >= 18 && S.p < 2000) {
              annualActionCounts()["relation:" + identity + ":date"]--;
              return modal("Randevu", "Yeterli paran yok.", [{ t: "Kapat", p: 1 }]);
            }
            if (S.age >= 18) S.p -= 2000;
            p.b = cl(p.b + 8);
            apply({ m: 4 });
            line(p.n + " ile randevuya çıktın.", "good");
          },
        ),
      );
      if (adult && canOpenIntimacy(person)) {
        rows.push(action("❤️","Seviş","Korunma tercihini seç","love",p=>openAdultIntimacy(p)));
        if ((person.f??!S.f)===S.f&&person.b>=50)
          rows.push(action("👶","Evlat edin","Maliyet: "+TL(200000),"adopt",()=>openAdoption(),S.kidYear===S.age));
      }
      if (!S.married)
        rows.push(
          action("💍", "Evlen", !adult || S.age < 18 ? "Evlenmek için 18 yaşında, partnerin de yetişkin olmalı" : TL(400000) + " · Kabul ihtimali ilişkinize bağlı", "marry", (p) => {
            if (!adult || S.age < 18 || !marriageKinshipAllowed(p)) return;
            if (S.p < 400000)
              return modal("Evlen", "Düğün için yeterli paran yok.", [{ t: "Kapat", p: 1 }]);
            if (p.b < 60 && Math.random() >= Math.max(.05, cl(p.b) / 100)) {
              line(p.n + " evlenme teklifini reddetti. İlişkinizi güçlendirip tekrar deneyebilirsin.", "bad");
              return modal("Evlenme teklifi", p.n + " şu an evlenmeye hazır olmadığını söyledi.", [{ t: "Kapat", p: 1 }]);
            }
            offerMarriageTerms(life,p);
          }, !adult || S.age < 18),
        );
      rows.push(
        action("💔", S.married?"Boşan":"İlişkiyi bitir", S.married?"Boşanma ve mal paylaşımı":"Ayrılmak istediğini söyle", "breakup", (p) =>
          modal("İlişkiyi bitir", p.n + " ile ayrılmak istiyor musun?", [
            {
              t: "Ayrıl",
              p: 1,
              f: () => {
                if (S !== life || S.partner !== p) return;
                endPlayerRelationship();
                apply({ m: -8 });
                line(p.n + " ile ayrıldınız.", "bad");
                PG.pop();
                render();
                pgDraw();
                drawRel();
              },
            },
            { t: "Vazgeç" },
          ]),
        ),
      );
    }
    if (S.age >= 12 && age >= 18)
      rows.push(
        action(
          "💸",
          "Para iste",
          "Yılda bir kez maddi yardım iste",
          "money",
          requestRelationshipMoney,
          S.relationshipMoneyYear === S.age,
        ),
      );
    if(S.age>=12)
      rows.push(action("💵","Para ver","Miktarı seç · Kişi başına yılda bir","gift-money",giveRelationshipMoney,
        S.relationshipMoneyGifts?.year===S.age&&S.relationshipMoneyGifts.keys.includes(relationshipMoneyKey(person))));
    if(adult&&S.partner&&!partner&&!family&&!person.enemy&&person!==S.affair){
      rows.push(action("❤️","Seviş",S.married?"Eşin öğrenebilir":"Sevgilin öğrenebilir","secret-intimacy",p=>openAdultIntimacy(p)));
    }
    if(!partner&&!family&&person!==S.affair&&age>=18&&S.age>=18){
      rows.push(action(person.enemy?"🤝":"⚡",person.enemy?"Barışmayı dene":"Düşman ilan et",
        person.enemy?"Aranızdaki gerilimi azalt":"Aranızdaki husumeti açıkça kabul et","enemy",p=>{
          if(p.enemy){if(Math.random()<.55){p.enemy=false;p.b=Math.max(35,p.b);line(p.n+" barışmayı kabul etti.","good")}else line(p.n+" barışmayı reddetti.","bad")}
          else makeLifeEnemy(p);
        }));
    }
    rows.push(...outingRows(original),...friendClues(original),...socialLifeRows(original),...relationshipMemoryRows(original),...parentingRows(original),...formerPartnerRows(original),...staffRelationshipRows(original));
    return { title: "KİŞİ", intro, rows };
  });
}
person = function (q) {
  return openRelationshipPerson(q);
};
partnerMenu = function () {
  return openRelationshipPerson(S.partner);
};

// Partnerin bilinen yaşı da yıl ilerledikçe güncellenir.
const nextYearBeforeRelationshipAges=nextYear;
nextYear=function(){const life=S,age=S&&S.age,partner=S&&S.partner,result=nextYearBeforeRelationshipAges();if(S&&S===life&&S.age>age&&S.partner===partner&&partner&&Number.isFinite(partner.pa))partner.pa+=S.age-age;return result};
$("next").onclick=nextYear;

// Marriage terms use game values. Legacy marriages use the default shared arrangement.
function marriageAssetValue(name){
 const asset=ALLA.find(item=>item.n===name);
 return asset?sellVal(asset):0;
}
function recordMarriageTerms(protectedAssets){
 S.marriageTerms={protectedAssets,protectedCash:protectedAssets?Math.max(0,S.p):0,
  protectedItems:protectedAssets?(S.assets||[]).slice():[]};
}
function offerMarriageTerms(life,partner,fee=400000){
 modal("Evlilik şartları","Mal paylaşımını seç. Sözleşme, evlilik öncesi birikim ve eşyaları korur. Evlilik sırasında biriken değer yine paylaşılır.",[
  {t:"Evlilik sözleşmesi yap",p:1,f:()=>finishMarriage(life,partner,true,fee)},
  {t:"Standart paylaşımı seç",f:()=>finishMarriage(life,partner,false,fee)},
  {t:"Vazgeç"}
 ]);
}
function finishMarriage(life,partner,protectedAssets,fee){
 if(S!==life||S.dead||S.partner!==partner||S.married||S.p<fee||S.age<18||relationshipAge(partner)<18||!marriageKinshipAllowed(partner))return;
 S.p-=fee;S.married=true;recordMarriageTerms(protectedAssets);
 partner.b=cl(partner.b+10);apply({m:10});
 line(partner.n+" ile evlendiniz. "+(protectedAssets?"Evlilik sözleşmesi kaydedildi.":"Standart mal paylaşımı seçildi."),"good");
 render();pgDraw();drawRel();
}
function settlePlayerDivorce(){
 const terms=S.marriageTerms,protectedItems=new Map();
 for(const name of terms?.protectedItems||[])protectedItems.set(name,(protectedItems.get(name)||0)+1);
 const shared=(S.assets||[]).map((name,index)=>({name,index})).filter(({name})=>{
  const exempt=protectedItems.get(name)||0;
  if(exempt)protectedItems.set(name,exempt-1);
  return !exempt;
 });
 const spendable=Math.max(0,S.p-(terms?.protectedCash||0));
 const target=Math.floor((spendable+shared.reduce((sum,item)=>sum+marriageAssetValue(item.name),0))/2);
 let available=spendable;
 const sold=[];
 while(available<target&&shared.length){
  const item=shared.pop(),value=marriageAssetValue(item.name);
  if(value<=0)continue;
  available+=value;S.p+=value;sold.push(item.index);
 }
 if(sold.length)S.assets=S.assets.filter((_,index)=>!sold.includes(index));
 S.p-=target;S.marriageTerms=null;
 line("Boşanma paylaşımı: "+TL(target)+" eşine ayrıldı."+(sold.length?" Payı karşılamak için "+sold.length+" varlık satıldı.":""),"bad");
}
function endPlayerRelationship(){
 if(S.married)settlePlayerDivorce();
 S.partner=null;S.married=false;S.affair=null;
}
function canOpenIntimacy(person){
 if(!person||person.dead||S.dead||S.age<18||relationshipAge(person)<18)return false;
 if(allowedMarriageRelative(person))return S.partner===person;
 if(relationshipFamily(person)||!marriageKinshipAllowed(person))return false;
 return S.partner===person||!!(S.partner&&S.people.includes(person)&&!person.enemy);
}
function openAdultIntimacy(person){
 const life=S,age=S.age;
 const valid=()=>S===life&&S.age===age&&canOpenIntimacy(person);
 if(!valid())return;
 let answered=false;
 const choose=protectedChoice=>()=>{
  if(answered||!valid())return;
  answered=true;
  if(person!==S.partner&&Math.random()>.25+cl(person.b||0)/120){
   line(person.n+" teklifini kabul etmedi.","bad");render();pgDraw();return;
  }
  if(person!==S.partner){
   const exposure=S.affair?.sourceId===person.id?S.affair.exposure||0:0;
   const previous=S.affair?.sourceId===person.id&&S.affair?.withPartner===S.partner?.n?S.affair:null;
   S.affair={...previous,since:previous?.since??S.age,withPartner:S.partner?.n,n:person.n,pa:relationshipAge(person),sourceId:person.id,exposure:Math.min(4,exposure+1)};
  }
  person.b=cl(person.b+5);apply({m:4});
  line(person.n+" ile yakınlaştın.","good");
  if(!protectedChoice&&(person.f??!S.f)!==S.f&&S.kidYear!==S.age)haveKid(person,true);
  render();pgDraw();
 };
 modal("Korunma tercihi",person.n+" ile yakınlaşırken korunmak ister misin?",[
  {t:"Korun",p:1,f:choose(true)},{t:"Korunma",f:choose(false)},{t:"Vazgeç"}
 ]);
}
function announceAffairDiscovery(spouse){
 const affair=S.affair,life=S,married=S.married,label=married?"Eşin":"Sevgilin";
 if(spouse&&affair)affair.exposed=true;
 if(spouse&&affair)rememberRelationship(spouse,"betrayal","Gizli ilişkin ortaya çıktı.",-25);
 if(!spouse||!affair)return;
 queueLifeChoice(label+" gizli ilişkiyi öğrendi",spouse.n+" ile konuşman gerekiyor. Gizli ilişkiniz ortaya çıktı.",[
  {t:"Kalması için yalvar",p:1,run:()=>{
   S.affair=null;
   if(Math.random()<.05+cl(spouse.b)*.003){spouse.b=cl(spouse.b-25);return label+" bir şans daha verdi. Güvenini geri kazanman zaman alacak."}
   endPlayerRelationship();return married?"Eşin ayrılmaya karar verdi. Boşanma paylaşımı yapıldı.":"Sevgilin ayrılmaya karar verdi.";
  }},
  {t:"Zaman iste",run:()=>{
   spouse.b=cl(spouse.b-18);
   if(Math.random()<.8-cl(spouse.b)*.004){endPlayerRelationship();return married?"Eşin beklemek istemedi. Boşandınız.":"Sevgilin beklemek istemedi. Ayrıldınız."}
   affair.exposure=0;return label+" düşünmek için zaman tanıdı ama aranızdaki güven sarsıldı.";
  }},
  {t:married?"Boşanmayı kabul et":"Ayrılmayı kabul et",run:()=>{endPlayerRelationship();return married?"Evliliğiniz sona erdi. Mal paylaşımı yapıldı.":"İlişkiniz sona erdi."}}
 ],()=>S===life&&S.married===married&&S.partner===spouse&&S.affair===affair);
}
function makeLifeEnemy(person){
 person.enemy=true;person.b=Math.min(person.b??20,20);
 if(!(S.people||[]).includes(person))S.people.push(person);
 line(person.n+" artık sana düşman.","bad");
}
function annualLifeEnemy(){
 if(S.age<18)return;
 const others=(S.people||[]).filter(p=>!p.dead&&!relationshipFamily(p));
 let enemy=others.find(p=>p.enemy);
 if(!enemy&&Math.random()<.055){
  enemy=others.length?R(others):Pn("Tanıdık",FN(false)+" "+SN(),0,S.age,15);
  makeLifeEnemy(enemy);
  queueResultNotice("Yeni bir düşman",enemy.n+" ufak bir yanlış anlaşılmayı kişisel bir meseleye çevirdi.");
  return;
 }
 if(!enemy)return;
 const roll=Math.random();
 if(roll<.006){
  queueLifeChoice("Düşmanın saldırdı",enemy.n+" seni öldürmeye çalıştı. Çevrendekiler saldırıyı fark etti.",[
   {t:"Yardım iste",p:1,run:()=>{apply({h:-8,m:-5});return "Çevredekiler yardım çağırdı. Olayı yaralı atlattın."}},
   {t:"Oradan uzaklaş",run:()=>{apply({h:-5,m:-7});return "Güvenli bir yere ulaştın, ama yaşadığın korku kolay geçmedi."}}
  ],()=>enemy.enemy&&!enemy.dead);
 }else if(roll<.18){
  queueLifeChoice("Düşmanın sana sataştı",enemy.n+" hakkında asılsız bir söylenti yayıyor.",[
   {t:"Sakin kal",p:1,run:()=>{apply({m:-2});return "Söylentiye karşılık vermedin. Konu bir süre sonra dağıldı."}},
   {t:"Doğrudan konuş",run:()=>{enemy.b=cl(enemy.b+5);return "Söylentinin doğru olmadığını söyledin. Gerginlik biraz azaldı."}}
  ],()=>enemy.enemy&&!enemy.dead);
 }
}
const nextYearBeforeMarriageAndEnemies=nextYear;
nextYear=function(){
 const life=S,age=S?.age,spouse=S?.partner,wasMarried=S?.married;
 const result=nextYearBeforeMarriageAndEnemies();
 if(S!==life||!S||S.dead||S.age<=age)return result;
 if(wasMarried&&spouse&&!S.partner){
  settlePlayerDivorce();S.affair=null;
 }
 if(S.jail>0||S.prisonYear===S.age)return result;
 if(S.partner&&S.affair){
  if(Number.isFinite(S.affair.pa))S.affair.pa+=S.age-age;
  if(Math.random()<.07+.04*(S.affair.exposure||0))announceAffairDiscovery(S.partner);
 }
 annualLifeEnemy();render();
 return result;
};
$("next").onclick=nextYear;

function reactToAdultAccount(life,spouse,id,account){
 const platform=id==="lifefans"?"LifeFans":"LifeHub";
 const valid=()=>S===life&&!S.dead&&S.age>=18&&S.married&&S.partner===spouse&&S.socialMedia?.[id]===account;
 if(!valid())return;
 const concerned=spouse.b<65;
 queueLifeChoice("Eşin "+platform+" hesabını öğrendi",
  spouse.n+(concerned?" hesabı görünce bunu neden önceden konuşmadığınızı sordu.":" hesabı fark etti ve ilişkinizde hangi sınırların önemli olduğunu konuşmak istiyor."),[
  {t:"Açıkça konuş",p:1,run:()=>{
   spouse.b=cl(spouse.b+(concerned?-4:2));
   return concerned?"Eşin dinledi ama konunun kapanması için zamana ihtiyacı olduğunu söyledi.":"Birbirinizi dinlediniz ve paylaşım sınırlarınızı konuştunuz.";
  }},
  {t:"Hesabı kapat",run:()=>{
   delete S.socialMedia[id];spouse.b=cl(spouse.b+3);
   PG.pop();pgDraw();
   return platform+" hesabını kapattın. Eşin konuyu birlikte ele aldığınız için rahatladı.";
  }},
  {t:"Hesabı açık tutacağını söyle",run:()=>{
   spouse.b=cl(spouse.b-(concerned?15:7));
   return "Hesap açık kaldı. Eşin bu kararın aranızdaki güveni etkilediğini söyledi.";
  }}
 ],valid);
}

const modalBeforeSpouseAccountReaction=modal;
modal=function(title,text,buttons){
 const id=title==="LifeFans hesabı aç"?"lifefans":title==="LifeHub hesabı aç"?"lifehub":null;
 const life=S,spouse=life?.married?life.partner:null;
 if(!id||!spouse||life.socialMedia?.[id])return modalBeforeSpouseAccountReaction(title,text,buttons);
 return modalBeforeSpouseAccountReaction(title,text,buttons.map(button=>button.t!=="Hesap aç"||!button.f?button:{
  ...button,f:()=>{
   button.f();
   const account=life.socialMedia?.[id];
   if(account)reactToAdultAccount(life,spouse,id,account);
  }
 }));
};

const GROUP_BOND_LIMIT=2;
function groupBondTargets(life){
 const targets=new Map();
 for(const person of [life.partner,...life.people,...(life.cls||[]),...(life.cw||[])]){
  if(!person||person.dead||person.enemy||person===life.affair)continue;
  const key=person.from??person.id??person;
  if(!targets.has(key))targets.set(key,person);
 }
 return Array.from(targets.values()).filter(person=>person.b<100);
}
function groupBondUses(life){return life.groupBondYear===life.age?(life.groupBondUses||0):0}
function improveGroupBonds(life){
 if(S!==life||life.dead||life.age<5||life.jail>0)return false;
 const targets=groupBondTargets(life),used=groupBondUses(life);
 if(used>=GROUP_BOND_LIMIT||!targets.length)return false;
 life.groupBondYear=life.age;life.groupBondUses=used+1;
 for(const person of targets)person.b=cl(person.b+4);
 return true;
}
const drawRelBeforeGroupBond=drawRel;
drawRel=function(){
 const result=drawRelBeforeGroupBond(),life=S,list=$("rls").querySelector(".ol");
 if(!list||!life||life.dead||life.age<5||life.jail>0)return result;
 const remaining=GROUP_BOND_LIMIT-groupBondUses(life);
 const button=document.createElement("button");
 button.type="button";button.className="row";
 button.textContent="🤝 Herkesle ilişki geliştir · "+remaining+"/"+GROUP_BOND_LIMIT+" hak";
 button.disabled=remaining<=0||!groupBondTargets(life).length;
 button.onclick=()=>{
  if(!improveGroupBonds(life))return;
  line("Çevrendeki insanlarla vakit geçirdin. İlişkilerin güçlendi.","good");render();drawRel();
 };
 list.prepend(button);return result;
};
function relationshipMoneyKey(person){return person.from??person.id??person.n}
function giveRelationshipMoney(person){
 const life=S,age=S.age,key=relationshipMoneyKey(person);
 const valid=()=>S===life&&!life.dead&&life.age===age&&life.age>=12&&!(life.jail>0)&&!person.dead&&
  [life.partner,...life.people,...(life.cls||[]),...(life.cw||[])].includes(person)&&
  !(life.relationshipMoneyGifts?.year===age&&life.relationshipMoneyGifts.keys.includes(key));
 if(!valid())return;
 modal("Para ver",person.n+" için karşılıksız destek miktarını seç.",[
  ...[1000,5000,15000].map((amount,index)=>({t:TL(amount),f:()=>{
   if(!valid())return;
   if(life.p<amount)return modal("Para ver","Yeterli paran yok.",[{t:"Kapat",p:1}]);
   if(life.relationshipMoneyGifts?.year!==age)life.relationshipMoneyGifts={year:age,keys:[]};
   life.relationshipMoneyGifts.keys.push(key);
   life.p-=amount;person.b=cl(person.b+[3,5,8][index]);
   rememberRelationship(person,"financial-support","Zor gününde "+TL(amount)+" maddi destek verdin.",6);
   line(person.n+" adlı kişiye "+TL(amount)+" verdin.","good");render();pgDraw();
  }})),{t:"Vazgeç"}
 ]);
}

