// Partner ve flört profilleri aynı, kayıtla taşınan kişilik kataloğunu kullanır.
const PARTNER_PERSONALITIES=[
 ['İyi dinleyici','Cevap sırasını beklemek yerine gerçekten dinler.'],
 ['Sadık','Zor günde de aynı takımda kalır.'],
 ['Meraklı','Bir soruyla başlayıp belgeselle bitirir.'],
 ['Sabırlı','Bekleme müziğine henüz dava açmadı.'],
 ['Romantik','Sıradan bir salıya anlam yükleyebilir.'],
 ['Dürüst','Gerçeği söylemek için uygun kampanya beklemez.'],
 ['Girişken','İlk adımı kaderin stajyerine bırakmaz.'],
 ['Çekingen','Merhaba mesajının üçüncü taslağında.'],
 ['Maceracı','Konfor alanıyla uzaktan akraba.'],
 ['İçedönük','Kalabalıktan sonra sessizlikle şarj olur.'],
 ['Entelektüel','Kahvenin yanında dipnot sunabilir.'],
 ['Şefkatli','İhtiyacı fark eder, yanında durur.'],
 ['Planlı','Spontane güne takvim daveti gönderir.'],
 ['Dağınık','Anahtar aramayı gündelik spor sayar.'],
 ['Cimri','Hesap gelince romantizme tasarruf uygular.'],
 ['Cömert','Paylaşırken alkış şartı aramaz.'],
 ['Rekabetçi','Monopoly masasından aile mahkemesine geçebilir.'],
 ['Uzlaşmacı','Son sözü değil, ortak yolu arar.'],
 ['Kıskanç','Son görülmeyi ekonomik gösterge gibi izler.'],
 ['Bağımsız','Sevmek için kendi hayatını kapatmaz.'],
 ['Düşünceli','Küçük ayrıntıları büyük laflardan önce görür.'],
 ['Dobra','Sözlerine ambalaj bütçesi ayırmaz.'],
 ['Hayalperest','Beş yıllık planında deniz kenarı var.'],
 ['Gerçekçi','O deniz kenarının kirasını sorar.'],
 ['Enerjik','Dinlenmeye giderken de üç iş çıkarır.'],
 ['Disiplinli','Hevesi olmayınca da başladığını sürdürür.'],
 ['Duygusal','Bir şarkı bütün gününün rengini değiştirebilir.'],
 ['Keyfine düşkün','Konforundan tasarruf etmeyi sevmez.'],
 ['Hırslı','Başarı çizgisi durmadan yer değiştirir.'],
 ['Sakin','Trafikte içinden belgesel anlatır.'],
 ['Dramatik','Geç kalan kahveyi üç perde anlatır.'],
 ['Esprili','Sessizliği kötü bir espriyle kurtarabilir.'],
 ['Alaycı','Hayatın absürtlüğüne gülerek dayanır.'],
 ['Fırsatçı','İşine gelince tesadüfleri çok sever.'],
 ['Soğukkanlı','Krizde önce çıkış kapısını bulur.'],
 ['Kaygılı','En kötü ihtimale de yedek plan kurar.'],
 ['Kontrolcü','Ortak hayatı tek kişilik yönetim sanabilir.'],
 ['Dürtüsel','Düşünmeden önce onay düğmesine basabilir.'],
 ['Alıngan','Kısa mesaja uzun anlam yükleyebilir.'],
 ['Gösterişçi','Manzaradan önce paylaşım açısını arar.'],
 ['Kuşkucu','Sürprize bile iki doğrulama ister.'],
 ['Hesapçı','İyiliklerin de muhasebesini tutabilir.'],
 ['Mesafeli','Yakınlıkta kendi hızını korur.'],
 ['İyimser','Batan gemide bile manzarayı fark eder.'],
 ['Gelenekçi','Alışılmış yolları daha güvenli bulur.'],
 ['Kin tutan','Eski tartışmaları arşivden çıkarabilir.'],
 ['Gururlu','İlk adımı atmakta zorlanabilir.'],
 ['Kötümser','Can yeleğinin garantisini sorar.'],
 ['Sorumlu','Verdiği sözü ajandasız da hatırlar.'],
 ['Özgüvenli','Kendi değerini her alkışa bağlamaz.']
];
const PERSONALITY_OPPOSITES=[[0,42],[3,37],[5,33],[6,7],[8,9],[12,13],[14,15],[16,17],[18,19],[21,38],[22,23],[24,29],[25,37],[26,34],[28,27],[29,30],[35,43],[43,47],[3,30],[6,9],[7,49],[8,35],[12,37],[13,25],[15,41],[17,36],[17,45],[19,36],[20,33],[23,37],[29,35],[29,37],[30,34],[34,35],[34,37],[35,49],[37,48],[38,49],[40,43],[42,4],[45,3]];
function ensurePartnerPersonality(person){
 if(!person)return [];
 const source=person===S.partner&&person.from!=null?(S.people||[]).find(p=>p.id===person.from):null;
 let ids=(person.personalityTraits||source?.personalityTraits||[]).filter(i=>Number.isInteger(i)&&i>=0&&i<PARTNER_PERSONALITIES.length);
 const compatible=id=>!ids.includes(id)&&!PERSONALITY_OPPOSITES.some(pair=>pair.includes(id)&&pair.some(i=>ids.includes(i)));
 const saved=ids;ids=[];
 for(const id of saved)if(compatible(id))ids.push(id);
 let seed=2166136261;for(const ch of String(person.n)+'|'+String(person.id??person.from??'')+'|'+String(person.f))seed=Math.imul(seed^ch.charCodeAt(0),16777619)>>>0;
 const candidates=Array.from({length:50},(_,i)=>i);
 while(ids.length<3&&candidates.length){seed=(Math.imul(seed,1664525)+1013904223)>>>0;const id=candidates.splice(seed%candidates.length,1)[0];if(compatible(id))ids.push(id)}
 person.personalityTraits=ids.slice(0,3);person.personalityVersion=2;
 if(source){source.personalityTraits=person.personalityTraits.slice();source.personalityVersion=2}
 return person.personalityTraits;
}
function partnerPersonalityHtml(person){
 const ids=ensurePartnerPersonality(person);
 return '<div class="partner-personality"><strong>Kişilik</strong><div class="dating-tags">'+ids.map(i=>'<span class="dating-tag" title="'+esc(PARTNER_PERSONALITIES[i][1])+'">'+esc(PARTNER_PERSONALITIES[i][0])+'</span>').join('')+'</div></div>';
}
const renderBeforePersonality=render;render=function(){if(S?.partner)ensurePartnerPersonality(S.partner);
 if(S&&S.traitRules!==3){
  for(const p of [...(S.people||[]),...(S.formerPartners||[]),...(S.datingApp?.matches||[]),...(S.datingApp?.deck||[])])if(p?.personalityTraits)ensurePartnerPersonality(p);
  S.traitRules=3;
 }return renderBeforePersonality()};
const archiveBeforePersonality=archiveFormerPartner;archiveFormerPartner=function(partner,married){
 if(partner)ensurePartnerPersonality(partner);const person=archiveBeforePersonality(partner,married);
 if(person&&partner){person.personalityTraits=partner.personalityTraits.slice();person.personalityVersion=2}return person;
};
