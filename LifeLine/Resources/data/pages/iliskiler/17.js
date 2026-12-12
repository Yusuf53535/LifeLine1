function askOut(q){
  if(!datingAgeAllowed(S.age,q.pa)||q.dead||!romanceKinshipAllowed(q))return;

  if(S.partner)return modal(q.n,"Zaten bir ilişkin var. Önce ilişkiyi bitirmelisin.",OK);
  if(!okG(q.f))return modal(q.n,"Bu kişi cinsel yönelimine uygun değil. Yönelimini Aktiviteler > Kimlik bölümünden değiştirebilirsin.",OK);
  let message;
  if(q.b<40){q.b=cl(q.b-3);apply({m:-2});line(message=q.n+" ile aranız iyi olmadığı için teklifini kabul etmedi. Önce ilişkinizi geliştir. (-2 mutluluk)","bad")}else if(Math.random()<.25+S.g/250+q.b/200){
    ensurePartnerPersonality(q);
    S.partner={n:q.n,b:cl(Math.max(55,q.b)),f:q.f,pa:q.pa,from:q.id,kinshipRole:q.kinshipRole||(/^(Kuzen|Uzak akraba|Uzak kuzen)$/i.test(q.role||'')?q.role:null),personalityTraits:q.personalityTraits.slice(),personalityVersion:2};
    rememberRelationship(q,"relationship","İlişkiniz başladı.",5);
    S.people=S.people.filter(x=>x!==q||!!S.partner.kinshipRole);
    apply({m:8});line(message=q.n+" teklifini kabul etti, çıkmaya başladınız! (+8 mutluluk)","gold");
  }else{
    q.b=cl(q.b-8);apply({m:-2});line(message=q.n+" teklifini kabul etmedi. (-2 mutluluk, bağ azaldı)","bad");
  }
  render();
  modal(S.partner&&S.partner.from===q.id?"Çıkmaya başladınız!":"Teklifini kabul etmedi",message,[{t:"Tamam",p:1}]);
}

function relWrap(b){b.forEach(x=>{if(x.f)x.f=rp(x.f)})}

