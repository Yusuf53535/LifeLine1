// Yeni olayları aşağıdaki beş tabloda düzenleyebilirsiniz.
function consequenceTargets(key){
 const people=[...new Set([S.partner,...(S.people||[])].filter(p=>p&&!p.dead))];
 if(key.startsWith("relation")||key==="former"){
  return people.filter(p=>{
   const memory=p.relationshipMemory;
   if(key==="former")return p.historyId&&p!==S.partner&&S.partner?.from!==p.id;
   if(!memory?.entries?.length&&!memory?.milestones?.length)return false;
   if(key==="relation_positive")return memory.trust>=65;
   if(key==="relation_hurt")return memory.trust<45;
   if(key==="relation_old")return [...memory.entries,...(memory.milestones||[])].some(e=>S.age-e.age>=5);
   return true;
  });
 }
 if(key.startsWith("parent"))return people.filter(p=>{
  if(!["Oğul","Kız"].includes(p.role))return false;
  if(key==="parent_adult")return p.pa>=18;
  if(p.pa<3||p.pa>=18)return false;
  if(key==="parent_young")return p.pa<=9;
  if(key==="parent_teen")return p.pa>=10;
  if(["parent_strict","parent_supportive","parent_distant"].includes(key))return upbringing(p).style===key.slice(7);
  return true;
 });
 if(key.startsWith("case_"))return (S.investigations||[]).filter(c=>c.status===({case_open:"open",case_cold:"cold",case_charged:"charged"})[key]);
 if(key.startsWith("ret_")){
  const r=pensionLedger();
  if(key==="ret_work")return r.claimed&&S.job?[S]:[];
  if(key==="ret_wait")return !r.claimed&&S.age>=45&&r.credits.length?[S]:[];
  if(!r.claimed||S.job)return [];
  if(key==="ret_early")return r.earlyReduction>0?[S]:[];
  if(key==="ret_cross")return Object.keys(r.award||{}).some(c=>c!==S.home)?[S]:[];
  return [S];
 }
 if(key.startsWith("country")){
  if(key==="country_student")return S.uni?[S]:[];
  if(key==="country_health")return S.dis?.length?[S]:[];
  if(key==="country_public")return countryLife().key==="public"?[S]:[];
  if(key==="country_market")return countryLife().key==="market"?[S]:[];
  if(key==="country_cross")return pensionLedger().credits.some(c=>c.country!==S.home)?[S]:[];
  if(key==="country_work")return S.job?[S]:[];
  if(key==="country_support")return unemploymentExpectedAnnual()>0?[S]:[];
  return [S];
 }
 return [];
}
function consequenceEffects(spec,target,key){
 let trust=0;
 for(const [,kind,number] of spec.matchAll(/([a-z]+)(-?\d+)/g)){
  const value=Number(number);
  if(kind==="b"){target.b=cl(target.b+value);continue}
  if(kind==="t"){trust+=value;continue}
  if(kind==="c"||kind==="d"||kind==="i"){
   const u=upbringing(target),field=({c:"confidence",d:"discipline",i:"independence"})[kind];u[field]=cl(u[field]+value);continue;
  }
  if(kind==="e"){target.evidence=cl(target.evidence+value);continue}
  if(kind==="s"){lifePlan().stress=cl(lifePlan().stress+value);continue}
  apply({[kind]:kind==="p"?Math.round(value*Math.max(.05,wm())):value});
 }
 return trust;
}
function consequenceText(text,target,key){
 return text.replaceAll("{name}",target.n||"Yakının").replaceAll("{case}",target.label||"dosyan");
}
const consequenceTitles=new Set();
const consequenceVariants={
 "Özür taslağı":[1,"Eski tartışma yeniden açıldı, bu kez durup ara verdiniz.","b-2s4"],
 "Aynı masaya davet":[1,"Eski konu beklediğinden sert bir tartışmaya döndü.","b-3t-2s4"],
 "Güven sınırı":[0,"İyi niyetini anladı ama henüz açılmak istemedi.","b1s2"],
 "Ortak dostun düğünü":[0,"Sınırları konuşurken yeni bir kırgınlık ortaya çıktı.","b-2s3"],
 "Küçük güven oyu":[0,"Emanet iş beklediğinden uzun sürdü. Günü yetiştirmek zordu.","b2s5h-1"],
 "Hobi vitrini":[1,"Ödünç ekipman beklediğin gibi çıkmadı, hevesin kırıldı.","z1m-2"],
 "Ücretsiz uzman":[0,"Kısa görüşme, biriken sorularla bütün gününü aldı.","m1h-2s3"],
 "Eski ekip yemeği":[0,"Sohbet eski iş tartışmasına döndü.","p-1300m-2s3"],
 "Gezide tempo farkı":[2,"Kendi rotanda kaybolunca gün planladığından yorucu geçti.","z1h-2s2"],
 "Yeni dost grubu":[0,"Sohbet beklediğin kadar açılmadı, yine de ilk adımı attın.","z1m-1"],
 "Meslek hayali":[1,"Uzman da farklı yollar önerdi. Yeni sorularla döndünüz.","p-1400z1s3"],
 "Cesur deneme":[0,"İlk deneme zor geçti. Hevesini toparlaması gerekti.","c1b2s2"],
 "Küçük yalan":[0,"Konuşmak doğruyu hemen söylemesini sağlamadı.","d1s2"],
 "İlk arkadaş gezisi":[0,"Planı birkaç kez değiştirmek zorunda kaldınız.","d2s3"],
 "Çocukluğun hesabı":[0,"Dinlemek eski yarayı hemen kapatmadı ama konuşmayı kesmediniz.","t2m-2s4"],
 "Yeni uzman raporu":[0,"İnceleme beklediğinden karmaşık çıktı, ek sorular oluştu.","p-2800e2s3"],
 "Kayıt tarihinin itirazı":[0,"Kontrol, dosyada başka bir belirsizliği ortaya çıkardı.","e2s3"],
 "Eski tanık geri dönüyor":[1,"Yeni bir resmî açıklama dosyaya daha fazla ilgi çekti.","e4s3"],
 "Savunma klasörü":[0,"Düzenleme sırasında kaçırılmış bir ayrıntı bulundu.","e2z1s3"],
 "Yeni görevli telefonu":[0,"Bilgiyi teyit etmeye çalışırken ikinci bir yazı daha geldi.","e2s3"],
 "Hizmet karşılaştırması":[0,"Koşulları okudukça yeni bir ek ücret fark ettin.","z2s3"],
 "Yeni alanın yoğunluğu":[1,"Etkinlikte gördüklerin beklentilerini karşılamadı.","p-1100z1m-2"],
 "Kayıt döneminde sıra":[0,"Sistem kesintisi hazırlıklı olmana rağmen seni bekletti.","z1s3"],
 "Farklı sağlayıcılar":[1,"Görüşme bütün sorularını çözmedi, araştırmaya devam ettin.","p-1800z1s2"],
 "Yerel hayata alışmak":[2,"Birleştirdiğin düzen her işte çalışmadı. Yeniden ayarladın.","z2s2"]
};
function registerConsequenceTable(rows,system){
 for(const row of rows.trim().split("\n")){
  let [key,t,d,...raw]=row.split("|");
  if(raw.length<3||raw.length>4)throw Error("Olay seçeneği: "+t);
  if(EV.some(e=>e.t===t))t=system+" · "+t;
  if(EV.some(e=>e.t===t)||consequenceTitles.has(t))throw Error("Tekrarlı olay: "+t);
  consequenceTitles.add(t);
  const options=raw.map(text=>{const [t,m,fx,alternate,alternateFx,chance]=text.split("~");return {t,m,fx,alternate,alternateFx,chance:Number(chance||.25)}});
  const originalTitle=row.split("|")[1],variation=consequenceVariants[originalTitle];
  if(variation)Object.assign(options[variation[0]],{alternate:variation[1],alternateFx:variation[2],chance:.3});
  EV.push({a:[18,120],t,d,adultOnly:true,hideOdds:true,consequence:{key,system,options},f:()=>consequenceTargets(key).length>0,c:options.map(o=>({t:o.t,m:o.m,fx:{}}))});
 }
}
const chooseBeforeConsequences=choose;
choose=function(event){
 if(!event.consequence)return chooseBeforeConsequences(event);
 if(!S||S.dead||S.jail>0||!eventAllowedForAge(event,S.age))return;
 const candidates=consequenceTargets(event.consequence.key);if(!candidates.length)return;
 const target=R(candidates),life=S,age=S.age,key=event.consequence.key;
 let answered=false;
 S.seen.push(event.t);if(S.seen.length>10)S.seen.shift();
 (S.eventLastAge??={})[event.t]=age;
 const story=consequenceText(event.d,target,key);
 const draw=notice=>modal(event.t,(notice?notice+"\n\n":"")+story,event.consequence.options.map(o=>{
  const amount=o.fx.match(/p(-?\d+)/),cost=amount?Math.max(0,-Number(amount[1])*Math.max(.05,wm())):0;
  return {t:o.t,sub:cost?"Masraf: "+TL(Math.round(cost)):undefined,f:()=>{
   if(answered||S!==life||S.dead||S.age!==age||!consequenceTargets(key).includes(target))return;
   if(cost>0&&cost>S.p)return draw("Bu seçim için yeterli paran yok. Başka bir seçenek seçebilirsin.");
   answered=true;
   const alternative=o.alternate&&Math.random()<o.chance;
   runResultBarAction(()=>{
    const trust=consequenceEffects(alternative?o.alternateFx:o.fx,target,event.t);
    if(key.startsWith("relation")||key==="former"||key.startsWith("parent"))
     rememberRelationship(target,"event:"+event.t,consequenceText(alternative?o.alternate:o.m,target,key),trust);
    const message=consequenceText(alternative?o.alternate:o.m,target,key);
    line(message);render();queueLifeSave();
    if(S.h<=0){die("Sağlığın tükendi.");return}
    modal("Olay sonucu",message,[{t:"Kapat",p:1}]);
   },"İlişki sonucu");
  }};
 }));
 draw();
};


registerConsequenceTable(`relation_any|Eski sözün tarihi|{name}, yıllar önce verdiğin sözü hatırlatıyor.|Sözümü tut~Bu kez takvim de sana uydu.~p-1200b5t4|Gecikmeyi açıkla~Küçük bir kırgınlık kaldı.~b-2z1|Konuyu değiştir~Konu değişti, hafıza değişmedi.~b-4t-3
relation_positive|İlk aranan kişi|{name} zor gününde önce seni aramış.|Vakit ayır~Konuşma uzadı, yalnızlığı azaldı.~b5t3s2|Yarına söz ver~Takviminde ona yer açtın.~b2s1|İlgilenme~Başka bir numara arandı.~b-5t-4
relation_hurt|Özür taslağı|{name}, eski tartışmanız hakkında uzun bir mesaj yazmış.|Özür dile~Savunmaya geçmeden konuşabildiniz.~b5t5m-2|Yüz yüze konuş~Zor bir akşam açıklık getirdi.~p-800b4s3|Cevapsız bırak~Okundu işareti son söz oldu.~b-5t-4
relation_old|Fotoğrafın arkasında|{name}, eski fotoğrafınızdaki notu bulmuş.|O günü anlat~Farklı ayrıntılar hatırladınız.~b4m3|Kopyasını yaptır~Fotoğraf duvarda yerini aldı.~p-600b5|Geçiştir~Fotoğraf geri kutuya girdi.~b-2m-1
relation_any|Borç değil hatıra|{name}, geçmişte verdiğin desteği unutmamış.|Yemek ye~Hesaptan uzun bir sohbet çıktı.~p-900b4t2|Teşekkürü kabul et~İyilik hesap defterine dönüşmedi.~b3m2|Karşılık iste~Teşekkür pazarlığa dönüştü.~b-5t-6
relation_hurt|Aynı masaya davet|{name}, aranız kötüyken ortak yemeğe çağrılmış.|Selam ver~İlk dakikalar zorlu geçti.~b3t2s3|Yanına otur~Eski konuyu dinleyerek konuştunuz.~b5s5|Yemeğe gitme~Mesafe kapanmadı.~b-3m-2
relation_any|Yanlış alıntı|{name}, senin hakkında söylenen bir sözü iletiyor.|Aslını birlikte sor~Söz yolda büyümüş.~b3z2s2|Hesap sor~Açıklamadan önce yeni kırgınlık oluştu.~b-4t-3|Büyütme~Söylentiyi yaymadın, rahatsız oldun.~m-2honor2
relation_positive|Yedek anahtar|{name}, güvendiği için anahtarını sana bırakıyor.|Emaneti kabul et~Küçük anahtar sorumluluk getirdi.~t4s1|Kibarca reddet~Sınırını açık söyledin.~b1z1|Başkalarına anlat~Güven gösterisi mahalle haberine dönüştü.~b-6t-8
relation_any|Takvimdeki boşluk|{name}, önemli gününü yine unuttuğunu fark etmiş.|Telafi et~Bu kez alarm da kurdun.~p-1000b5t2|Hatayı kabul et~Bahane üretmemeni değerli buldu.~b2honor2|Hatırlatması gerektiğini söyle~Takvim yerine ilişkiyi suçladın.~b-5t-3
relation_old|Eski alışkanlık|{name}, eski buluşmalarınızı yeniden öneriyor.|Bir gün ayır~Aynı yere değişmiş insanlar gittiniz.~b5m3h-1|Kısa buluş~Alışkanlığın küçük parçası döndü.~p-500b3|Geçmişte bırak~Biraz üzüldü.~b-2m-1
relation_hurt|Savunma cümlesi|{name}, her özründen sonra bahane geldiğini söylüyor.|Sadece dinle~Bu kez sözünü kesmedin.~b5t4s2|Niyetimi anlat~Etki hemen silinmedi.~b1m-2|Alınganlıkla suçla~Savunman yeni sorun oldu.~b-6t-5
relation_any|Emanet eşya|{name}, yıllardır sende duran eşyasını istiyor.|Bakımını yaptır~Gösterdiğin özeni fark etti.~p-700b4t3|Geri götür~Emanet evini buldu.~b2s1|Yine ertele~Eşya küçük, güven kaybı büyüktü.~b-3t-4
relation_positive|Referans telefonu|{name}, sana referans olmaya hazır.|Deneyimimi dürüstçe anlat~Vereceği örnekler netleşti.~b3t3z1|Yemek ısmarla~Sohbet başvurunun dışına taştı.~p-800b4|Abartmasını iste~Referansla kurgu arasına sınır koydu.~b-4t-5
relation_any|Habersiz iptal|{name}, iptal ettiğin plan için hazırlık yapmış.|Masrafına katkı yap~Yükü tek başına taşımadı.~p-1500b4t2|Yeni tarih öner~Güven biraz beklemede kaldı.~b2s1|Bir plan işte de~Önem verdiği şeyi küçülttün.~b-6t-4
relation_hurt|Başkasından duymak|{name}, önemli haberini başkasından öğrendi.|Onu dinle~Haberden çok yerini merak etmiş.~b4t3s2|Gecikmeyi anlat~Kırgınlığın bir kısmı çözüldü.~b2m-1|Kaynağını sorgula~Duygu yerine kaynağa takıldın.~b-4t-3
relation_old|Biriken mesajlar|{name}, cevapsız mesajlarından sonra yazmayı bırakmış.|Telefon aç~İlk konu aradan geçen zamandı.~b5t3s2|Uzun mesaj yaz~İlk adımı yazıyla attın.~b3z1|Böyle kalsın~Sessizlik alışkanlık oldu.~b-4t-2
relation_any|Ortak arkadaş arası|{name}, bir tartışmada tarafını soruyor.|İkisini de dinle~Hakemlik yorucu çıktı.~z2s4b1|Koşulsuz savun~Yakınlaştınız, vicdanın rahat etmedi.~b4honor-3|Karışma~Sınırın net, desteğin az bulundu.~b-2s-2
relation_positive|Hastane bekleyişi|{name}, randevusuna yalnız gitmek istemiyor.|Yanında bekle~Sıra ilerlemedi, yakınlığınız ilerledi.~b5t4h-1|Ulaşımını karşıla~Yol derdi azaldı.~p-700b4|İşim var de~Başkasından yardım istedi.~b-3t-2
relation_any|Özel şaka|{name}, özel şakanızı kalabalıkta anlatmana kızmış.|Sınırı kabul et~Şakanın sınırını birlikte çizdiniz.~t4b2|Kalabalıkta özür dile~Mahcubiyet kısa, etkisi uzun oldu.~honor3b3m-2|Şakayı büyüt~Kalabalık güldü, ilişkiniz gülmedi.~m2b-6t-6
relation_hurt|Güven sınırı|{name}, bazı şeyleri artık paylaşmadığını söylüyor.|Alan bırak~Anlatmasını zorlamadın.~t4b2|Sakladıklarını sor~Sohbet sorguya dönüştü.~b-4t-3|Mesafe ver~Gerilim düştü, yakınlık bekledi.~s-2b-1
relation_old|Çocukluk tanığı|{name}, unuttuğun eski bir iyiliğini anlatıyor.|Hatırla~Küçük davranışın uzun yaşadığını gördün.~b4m4|Teşekkür et~Hikâyede ikinizin de payı vardı.~b5t2|Önemli değildi de~Neden önemli olduğunu dinledin.~z2m1
relation_any|Açık hesap|{name}, ortak masrafları hep ödediğini düşünüyor.|Birlikte hesapla~Rakamlar sohbeti sakinleştirdi.~z2b2s2|Bu kez öde~Somut bir adım attın.~p-1800b4t2|Dostlukta hesap olmaz de~Hesabı yine ona bıraktın.~b-5t-4
relation_positive|Önemli sır|{name}, yalnız sana anlattığı bir konuyu açıyor.|Sırrını koru~Güveniniz sessizce güçlendi.~t5honor2|Yardım önermeden dinle~Kararı ona bıraktın.~b3z2|Tanıdığına anlat~İyi niyet gizliliği geri getirmedi.~b-7t-10
relation_any|Beklenmeyen övgü|{name}, kalabalıkta seni biraz abartarak övüyor.|Nazikçe düzelt~Övgüyü ve gerçeği korudun.~honor3t2|Teşekkür et~Hikâyenin süsünü üzerinde taşıdın.~m3honor-1|Daha da süsle~Ortak bir efsane yazdınız.~b2honor-4
relation_hurt|Üçüncü özür|{name}, aynı davranış için özrünü artık yeterli bulmuyor.|Somut sınır koy~İlk kez neyin değişeceği belli oldu.~t5b2s3|Zaman iste~Söz yerine davranış bekliyor.~b-1m-2|Özür diledim ya de~Özür yeni tartışma oldu.~b-5t-6
relation_any|Taşınma kolisi|{name}, ağır kolilerin başında seni bekliyor.|Yardıma git~Belin yoruldu, dostluk hafifledi.~h-2b5t3|Nakliyeye katkı yap~Başka biçimde destek oldun.~p-2200b4|Son anda vazgeç~Eksik kalan yalnız kol gücü değildi.~b-4t-3
relation_old|Aynı şarkı|{name}, eski günlerinizi hatırlatan şarkıyı gönderdi.|Arayıp konuş~Şarkıdan uzun sohbet ettiniz.~b4m3|Anıyla cevap ver~Küçük mesaj mesafeyi azalttı.~b3z1|Sadece beğen~Sohbetin kapısı az açıldı.~m1b-1
relation_positive|Zor karar desteği|{name}, görüşüne gerçekten ihtiyaç duyuyor.|Seçenekleri konuş~Kararı ona bıraktın.~b4t3z1|Kesin yol söyle~Sorumluluğun ağırlığını hissettin.~b3s4|Kendin bilirsin de~Bağımsız kaldı, yalnız hissetti.~b-2honor1
relation_any|Ortak tatil bütçesi|{name}, pahalı planına yetişemiyor.|Planı küçült~Birlikte olmanın fiyatı düştü.~m2b4|Farkı öde~Maddi fark duvar olmadı.~p-3500b5t2|Ayrı git~Tatil ayrı, kırgınlık ortaktı.~b-4m2
relation_hurt|Kırılan sınır|{name}, habersiz ziyaret istemediğini yine söylüyor.|Önceden aramayı kabul et~Küçük sınır rahatlık getirdi.~t4b3|Bir süre uğrama~Gerilim düştü, görüşmeler azaldı.~s-2b-1|Yakınız biz de~Yakınlığı izin yerine kullandın.~b-5t-5
relation_old|Geçmişteki borç|{name}, eski borcun kapandığını farklı hatırlıyor.|Kayıtlara bak~Hafızalarınız arasına belge koydunuz.~z2s3b1|Payımdan vazgeç~İlişki için hesabı kapattın.~p-1200b4|Üzerine git~Küçük hesap anıları gölgeledi.~b-5s4
relation_any|Son anda ihtiyaç|{name}, dinlenmek istediğin gün yardım istiyor.|Bir saat ayır~Destek verip sınır koydun.~b4h-1|Başka gün öner~İhtiyacını başka biriyle çözdü.~b1s-1|Cevap verme~Yorgunluğun anlaşılmadı, sessizlik hatırlandı.~b-4t-3
relation_positive|Senin tarafında|{name}, sen yokken seni savunmuş.|Teşekkür et~Çabasının görüldüğünü hissetti.~b4t3|Aynı desteği söz ver~Sözün sorumluluk getirdi.~b3s1|Gerek yoktu de~Emeğini küçülttüğünü düşündü.~b-2m1
relation_any|Dostça eleştiri|{name}, son davranışını kırıcı bulmuş.|Örneğini dinle~Hoş değildi ama işe yaradı.~z2t3m-2|Düşünmek iste~Tartışmayı büyütmeden ara verdiniz.~b1s1|Kusurlarını say~Konuşma envantere döndü.~b-6t-4
relation_hurt|Sofrada mesafe|{name}, aynı sofrada pek konuşmuyor.|Sessizce halini sor~Kapı az da olsa aralandı.~b3t2|Herkesin önünde sor~Özel mesele seyirci buldu.~b-5t-4|Akşam mesaj at~Konu sakin bir yerde açıldı.~b2s2
relation_old|Geç gelen teşekkür|{name}, eski bir desteğini yeni öğrenmiş.|Konuş~Unutulmuş emek yerini buldu.~b5m3|Abartılmasını isteme~Minnet baskıya dönüşmedi.~t3honor2|Bunca yıl neredeydin de~Teşekkür savunmaya dönüştü.~b-4m-2
relation_any|Fotoğraflardan silinmek|{name}, fotoğraflarından kaldırılmasına takılmış.|Nedenini açıkla~Fotoğraftan çok yerini soruyormuş.~b3z1|Yeni fotoğraf çek~Görüntü yenilendi, konu yumuşadı.~p-300b4|Takıntı yapma de~Küçük gördüğün mesele büyüdü.~b-5t-2
relation_positive|Birlikte kutlama|{name}, başarını kutlamak için hazırlanmış.|Katıl~Birlikte sevinmek iyi geldi.~b5m4p-500|Kısa uğra~Seni görmek yine sevindirdi.~b3h-1|İşim var de~Hazırlık başka güne kaldı.~b-3m-1
relation_any|Ortak eşyanın sırası|{name}, birlikte aldığınız eşyanın kullanımından rahatsız.|Düzen kur~Sorun sahiplikten çok sıraymış.~b3z1|Bakımını karşıla~Ortak kullanım rahatladı.~p-1700b4|Ben aldım de~Ortak eşya tek kişilik oldu.~b-5t-3
relation_hurt|İlk adımı kim atsın|{name}, senin de aramanı bekliyor.|Ben arayayım~Haklılıktan önce sesini duydun.~b4t3|Sıra onda kalsın~Beklemekte ikiniz de kararlıydınız.~b-3m-2|Kısa mesaj at~Büyük konuşmaya küçük başlangıç yaptın.~b2z1
former|Eski planın bileti|{name}, ilişkinizden kalan biletleri bulmuş.|Birlikte çöz~Yeni tartışmadan hesabı kapattınız.~b3t2s2|Payımı bırak~Kendi payından vazgeçtin.~p-900b4|Hakkım diye diret~Biletin süresi doldu, tartışma sürdü.~b-4t-3
former|Ortak dostun düğünü|{name} ile aynı düğüne davet edildiniz.|Önceden konuş~Akşamın sınırlarını belirlediniz.~b3t3|Ayrı masada otur~Kimse açıklama yapmak zorunda kalmadı.~m1b-1|Kıskandırmaya çalış~İlgi ilişkiye iyi gelmedi.~b-6t-5
former|Eski fotoğrafların yeri|{name}, ortak fotoğraflarınızı ne yapacağını soruyor.|Birlikte karar ver~Geçmişe sakin bakabildiniz.~b4t2m-1|Kopyaları paylaş~Anılar rehin kalmadı.~b3z1|Değersiz say~Sözün fotoğraflardan derin iz bıraktı.~b-5t-4
former|Yarım kalan özür|{name}, ayrılırken söylediğin cümleyi unutmamış.|Özür dile~Geçmişin yükü biraz hafifledi.~b5t5m-2|Niyetimi anlat~Açıklamanın hepsi teselli olmadı.~b1s3|Defterleri kapat de~Onun için kapanmadığını gördün.~b-4t-4
former|Tesadüfi karşılaşma|{name} ile beklenmedik yerde karşılaştın.|Kısa sohbet et~Sakin karşılaşma bir anıyı yumuşattı.~b3m2|Kahve teklif et~Geçmişi konuşmak yordu.~p-500b4s3|Görmezden gel~Yoluna devam ettin, soğukluk kaldı.~b-3m-1
former|Doğum günü mesajı|{name}, uzun aradan sonra seni kutladı.|İçten cevap ver~Buzdan biraz aldı.~b4t2|Kısaca teşekkür et~Sınırlarını korudun.~b1m1|Hesap sor~Kutlama eski tartışmaya döndü.~b-5t-3
relation_any|Birlikte susmak|{name}, çözüm değil yanında durmanı istiyor.|Yanında kal~Tavsiye vermeden destek oldun.~b5t3h-1|Çözüm listesi çıkar~Liste iyiydi, ihtiyacı farklıydı.~z2b-2|Sonra konuşalım de~Yalnız kalmasına engel olamadın.~b-3m-1
relation_old|Saklanan mektup|{name}, eski mektubunu hâlâ saklıyor.|Yenisini yaz~Söyleyeceklerin bitmemiş.~b4t3z1|Birlikte oku~Bazı cümlelere güldünüz.~b3m3|Dalga geç~İçtenlik savunmaya dönüştü.~b-4t-4
relation_positive|Küçük güven oyu|{name}, önemli bir işini sana emanet ediyor.|Zaman ayır~Kendi günün sıkıştı, emanet yetişti.~b5t4s3|Sınırımı anlat~Ne yapabileceğini açık söyledin.~t3b1|Söz verip unut~Takvimden önce güven eksildi.~b-6t-7
relation_hurt|Yeni başlangıcın şartı|{name}, söz yerine değişiklik görmek istiyor.|Somut adım at~Neyin değişeceği belli oldu.~b4t4s2|Yavaş ilerle~Hız yerine tutarlılık seçtiniz.~b2t3|Artık unut de~Unutmak emirle gerçekleşmedi.~b-5t-6`,"İlişki geçmişi");

registerConsequenceTable(`ret_any|İlk pazartesi boşluğu|İlk kez pazartesi alarmın çalmadı. Sonra ne yapacağını düşündün.|Kendime program yap~Boşluk küçük bir rutine dönüştü.~z2m3|Eski ekibi ara~İş konuşmadan da görüşebildiniz.~m4s1|Bütün gün yat~Dinlendin ama günler birbirine benzedi.~h1m-2
ret_any|Aylık hesabı|Market sepeti emekli aylığından hızlı büyümüş.|Bütçeyi yenile~Küçük giderleri fark ettin.~z3s2|Alışkanlıkları azalt~Hesap rahatladı, keyfin azaldı.~m-3s-2|Tasarruftan karşıla~Düzenini korudun, birikimin azaldı.~p-2800m2
ret_early|Kalıcı yüzde|Erken emeklilik kesintisi bu ay yine gözüne battı.|Planı küçült~Aylığına uygun bir düzen kurdun.~z2m-2|Birikimden kullan~Bu ay rahat ettin, kaygın arttı.~p-3500s3|Eşya masrafını ertele~Ödemen bekledi, ihtiyacın kaldı.~m-2s1
ret_wait|Prim dökümü|Emeklilik hesabına bakınca beklediğinden az katkı yılı gördün.|Kayıtları incele~Hangi yılların eksik olduğunu anladın.~z3s2|Çalışmayı sürdürmeye karar ver~Hedefin netleşti, sabrın sınandı.~m-2s2|Kararı ertele~Hesap aynı yerde bekledi.~m1s2
ret_work|İki farklı hayat|Emeklilik hakkın var ama hâlâ çalışıyorsun. Arkadaşların plan yapıyor.|Takvimi ayır~İşle sosyal yaşamı biraz dengeledin.~m3h-1|Önce işi seç~Sorumlulukların yetişti, davet kaçtı.~perf3m-3|İzin günü planla~Dinlenmeyi takvime yazdın.~z2s-2
ret_any|Unvanın yokluğu|Bir form mesleğini soruyor. Emekli yazmak garip geldi.|Eski mesleğimi ekle~Geçmişinin bitmediğini hissettin.~m3z1|Sadece emekli yaz~Yeni dönemi olduğu gibi kabul ettin.~m4|Formu başkasına bırak~Küçük soru canını fazla sıktı.~m-2s1
ret_any|Ücretsiz uzman|Eski işyerin emekli bilgini ücretsiz istiyor.|Kısa yardım et~Bilgin işe yaradı, vaktin gitti.~m3h-1|Ücretli görüşme öner~Uzmanlığının değerini hatırlattın.~z2s1|Kibarca reddet~Boş zamanın sana kaldı.~m2honor1
ret_any|Sabah yürüyüş grubu|Mahallede yürüyüş yapanlar seni çağırıyor.|Gruba katıl~Yeni rutinin dışarıda başladı.~h3m3|Kendi saatimde yürü~Hareket ettin, kalabalığa girmedin.~h2s-1|Evde kal~Rahatın yerinde, günün durağandı.~m1h-1
ret_any|Eski ekip yemeği|Çalışırken sevmediğin toplantının yemekli haline davetlisin.|Katıl~Bu kez sunum yoktu, anılar vardı.~p-1300m4|Kısa uğra~Sohbete yetiştin, yorulmadın.~p-500m2|Gitme~Masraf etmedin, biraz dışarıda kaldın.~m-2
ret_cross|İki ülkede evrak|Katkıların farklı ülkelerde. Dökümleri karşılaştırmak yoruyor.|Belgeleri düzenle~Haklarının nereden geldiği netleşti.~z3s3|Yardım al~İşi daha kolay takip ettin.~p-1800s-2|Gelecek aya bırak~Evraklar rafta çoğaldı.~s3m-1
ret_any|Torun gibi komşu|Komşunun çocuğuna göz kulak olman isteniyor.|Bir öğleden sonra ayır~Ev hareketlendi, sen yoruldun.~m4h-2|Süre sınırı koy~Yardım edip dinlenmeye vakit bıraktın.~z1m2|Yapamayacağını söyle~Sınırını korudun, biraz suçlu hissettin.~s-1m-2
ret_any|Hobi vitrini|Yeni hobi güzel görünüyor, ekipman fiyatı iş hayatını özletiyor.|Başlangıç seti al~Hevesine küçük bir bütçe ayırdın.~p-2200m4|Ödünç dene~Sevip sevmediğini masrafsız öğrendin.~z2m2|Şimdilik vazgeç~Bütçen korundu, hevesin azaldı.~m-2
ret_any|Her gün hafta sonu|Her gün boş olunca hafta sonunun da tadı değişti.|Haftalık hedef koy~Günlere yeniden biçim verdin.~z2m3|Küçük gezi yap~Alışılmış çevreden çıktın.~p-1700m4|Kendiliğinden aksın~Dinlendin ama plansızlık huzursuz etti.~h1s2
ret_early|Akraba hesabı|Bir akraban erken emekli olduğun için sürekli boş olduğunu düşünüyor.|Sınır koy~Boş vaktinin ortak mal olmadığını anlattın.~s-3honor1|Bir işe yardım et~İş bitince senin günün de bitti.~m2h-2|Görmezden gel~İstekler azalmadı, sabrın azaldı.~m-3s2
ret_any|Aylık günü telaşı|Ödemeler aylığın gelmesinden önce aynı haftaya yığılmış.|Takvimi düzenle~Gelecek ay için nefes açtın.~z2s2|Birikimden tamamla~Gecikme yaşamadın.~p-2400s-2|Bir ödemeyi ertele~Bu ay rahatladın, gelecek ayı düşündün.~s3m-1
ret_wait|Son yılların baskısı|İşyerinde senden sonra başlayacak kişi konuşuluyor, sen henüz hazır değilsin.|Haklarımı hesapla~Kararını dedikodudan ayırdın.~z3s1|Mesleğe sarıl~Kendini gösterdin ama yoruldun.~perf4h-2|Konuyu açma~Belirsizlik masanda kaldı.~s4m-2
ret_any|Davet yağmuru|Emekli olduktan sonra bütün gündüz davetleri sana gelmeye başladı.|Birini seç~Sosyal kaldın, programı taşırmadın.~m3z1|Hepsine yetiş~Güzel görüştün, dinlenemedin.~p-1800m4h-3|Hepsini reddet~Vaktin kaldı, yalnız hissettin.~s-1m-3
ret_any|Eski servis durağı|Alışkanlıkla eski servis durağına yürüdün.|Yolu yürüyüşe çevir~Refleksini yeni rutine dönüştürdün.~h2m2|Eski işyerine uğra~Bazı masalar değişmişti.~p-400m2s2|Eve dön~Geçişin sandığından zor olduğunu hissettin.~m-2z1
ret_any|Komşunun yatırım tüyosu|Komşun emekli birikimini tek işe koymanı öneriyor.|Ayrıntıları sor~Sunum uzadı, somut bilgi azdı.~z3s1|Küçük danışma ücreti öde~Riskleri daha açık gördün.~p-900z2|Teklifi kapat~Birikimin yerinde kaldı, sohbet kısaldı.~m-1s-2
ret_cross|Yabancı para hatırası|Eski ülkendeki yaşamını anlatırken aylıkların alım gücünü kıyaslıyorsun.|Gerçek bütçeyi çıkar~Hatırayla bugünü ayırabildin.~z3m-1|Küçük özlem alışverişi yap~Tanıdık tatlar eve geldi.~p-1600m3|Kıyaslamayı bırak~Bugünkü düzenine döndün.~s-2m1
ret_any|Gönüllü ders|Mahalle merkezi mesleğini gençlere anlatmanı istiyor.|Ders ver~Deneyimin işe yaradı, hazırlık yordu.~m4z1h-1|Tek oturum öner~Sınırını koyarak katkı verdin.~m3honor2|Reddet~Takvimin korundu, fırsatı kaçırdın.~m-1s-1
ret_any|Eski iş telefonu|Yıllardır taşıdığın iş telefonunu kapatmak zor geldi.|Numarayı kapat~Sürekli ulaşılabilir olmaktan çıktın.~s-4m1|Kişisel hatta geçir~Alışkanlık sürdü, masraf arttı.~p-800m2|Bir ay daha bekle~Karar sonraki aya kaldı.~s2m-1
ret_early|Daha uzun plan|Erken emeklilik, birikiminin daha uzun yetmesini gerektiriyor.|Ayrıntılı hesap yap~Küçük kalemlerin toplamını gördün.~z3s2|Harcamayı azalt~Güvenlik payın arttı, keyfin azaldı.~s-2m-3|Bu ay düzeni bozma~Rahatın sürdü, hesabın azaldı.~p-3000m2
ret_any|Tamirat ustası beklentisi|Ailen artık evdeki her işi senin yapacağını düşünüyor.|Bir işi üstlen~Evin küçük sorunu çözüldü.~h-2m3|Uzman çağır~Vaktini korudun, para harcadın.~p-2000s-2|Görevleri paylaş~Ev işi ortak gündeme geldi.~z2s1
ret_any|Yeni dost grubu|Bir emekli kulübünün sohbetine katıldın, herkes eski unvanını söylüyor.|Kendimi hobimle tanıt~Sohbet unvanlardan uzaklaştı.~m3z1|Eski unvanımı söyle~Ortak hikâyeler buldun.~m2s1|Sessizce dinle~İnsanları tanıdın, biraz çekindin.~z2m-1
ret_any|Sağlık için bütçe|Takip randevularının ulaşım masrafı birikmiş.|Önceden planla~Aynı güne birkaç işi sığdırdın.~z2s2|Ulaşımı kolaylaştır~Yol daha az yordu.~p-1500h1|Masrafları kısmaya çalış~Yorucu yolu seçtin.~h-2m-1
ret_wait|Bir yıl daha fikri|Bir yıl daha çalışmak mı, daha erken dinlenmek mi karar veremiyorsun.|Hesapları karşılaştır~Seçimin bedeli netleşti.~z3s1|Ailemle konuş~Kararı yalnız taşımadın.~m3s-1|Şimdilik düşünme~Kısa süre rahatladın, belirsizlik kaldı.~m1s2
ret_any|Maaş dili alışkanlığı|Aylığına hâlâ maaş deyince biri seni düzeltiyor.|Gül geç~Kelime yüzünden gününü harcamadın.~m2s-1|Aradaki farkı konuş~Konu kazançtan yaşam düzenine döndü.~z2m1|Tartışmayı büyüt~Terminoloji canını sıktı.~m-3s2
ret_any|Aile gezisinin taksidi|Aile gezisi bütçene göre pahalı kalıyor.|Daha uygun plan öner~Herkesin gelebileceği bir gün buldunuz.~z2m3|Kendi payımı öde~Anıya katıldın, bütçe daraldı.~p-3200m4|Bu kez katılma~Paran kaldı, fotoğraflarda eksiktin.~m-3
ret_cross|Eski ülkeden mektup|Çalıştığın ülkeden eski bir kayıt dökümü geldi.|Dosyaya kaldır~Haklarının izini daha iyi tuttun.~z2s1|Tercüme desteği al~Satırları daha rahat anladın.~p-1100z2|Okumayı ertele~Zarf çekmecede seni bekledi.~s2m-1
ret_any|Az eşya düşüncesi|Yıllardır kullanmadığın iş kıyafetleri dolabı dolduruyor.|Bağışla~Bir dönem başkasının işine yaradı.~honor3m2|Hatıraları ayır~Geçmişini biraz daha hafif taşıdın.~z1m3|Hepsini sakla~Dolap dolu, hatıralar yakındı.~m2s1
ret_any|Uyku saati kayması|Ertesi gün iş olmayınca geceler uzamaya başladı.|Saat belirle~Rutinin bedenine iyi geldi.~h3m-1|Gündüz uykusunu azalt~Geceyi düzene sokmak zorladı.~h2s2|Böyle devam et~Özgürlüğün keyifli, yorgunluğu gerçekti.~m2h-3
ret_work|Emekli ama çalışan|İş arkadaşların hem tecrübene hem boş vaktine güveniyor.|Görev sınırını çiz~Tecrüben görev listesine dönüşmedi.~s-3perf-1|Ek işi üstlen~Ekip rahatladı, sen yoruldun.~perf5h-2|Mentorluk saati koy~Yardımını düzenli hale getirdin.~perf3z1s1
ret_any|Eski uzmanlığın kursu|Kendi alanındaki yeni terimleri anlamakta zorlandın.|Kısa kurs al~Mesleğinle yeniden tanıştın.~p-1700z4|Gençlerden dinle~Kelimeler deneyimle buluştu.~z3m1|İlgilenme~Eski bilgin yerinde kaldı, yenisi uzaklaştı.~m1z-1
ret_any|Mahallede her iş|Bir dilekçe yazılacaksa artık seni buluyorlar.|Bir kez yardım et~Yazıyı bitirdin, günün kısaldı.~honor2z1h-1|Gün belirle~Yardımın sınırı oldu.~z2s-2|Reddet~Dinlendin ama biraz rahatsız oldun.~h1m-1
ret_early|Aynı aylıkla yeni fiyat|Erken emeklilik seçimin, fiyat artınca yeniden konuşuluyor.|Harcama planını göster~Kararının hesabını yapmış olduğunu anlattın.~z2s2|Konuyu kapat~Tartışma bitti, düşüncen sürdü.~m-1s1|Ufak kaçamak yap~Hesabı bir günlüğüne unuttun.~p-1400m3
ret_any|Gezide tempo farkı|Gezi grubunun programı dinlenmekten çok yarışa benziyor.|Yarım gün katıl~Hem gördün hem nefes aldın.~p-900m3h-1|Hepsine yetiş~Çok yer gördün, çok yoruldun.~p-1600m4h-3|Kendi rotamı çiz~Temponu kendin seçtin.~z2h1m1
ret_wait|Kariyer dosyasını kapatmak|Masandaki eski belgeleri kaldırırken emekliliği düşündün.|Ayıklamaya başla~Yeni döneme küçük yer açtın.~m2z2|Hatıra dosyası yap~Emeğini görünür kıldın.~m3s1|Hiç dokunma~Masa aynı, soru yerindeydi.~m-1s2
ret_any|Evde ortak ritim|Evde daha çok bulunman ailenin alışkanlıklarını değiştirdi.|Birlikte program yap~Aynı evi paylaşmayı yeniden öğrendiniz.~m3z1s1|Kendime alan ayır~Biraz yalnızlık iyi geldi.~s-3m1|Her işe karış~Ev kalabalık gelmeye başladı.~m-3s3
ret_any|Aylık abonelik sayımı|Küçük aboneliklerin toplamı büyük görünmeye başladı.|Gereksizleri kapat~Ne kullandığını fark ettin.~z3s1|Birini hobiye ayır~Harcamayı daha anlamlı seçtin.~p-700m3|Hepsi kalsın~Kolaylık devam etti, hesap yoruldu.~p-1200m1
ret_any|Gençlerin iş soruları|Bir genç, senin döneminde iş bulmanın daha kolay olduğunu söylüyor.|Dönemleri karşılaştır~İki taraf da biraz yeni şey öğrendi.~z3m1|Sadece tavsiye ver~Niyetin iyi, cevabın fazla genel kaldı.~m1s1|Tembellikten söz et~Sohbet kısa, aradaki mesafe uzun oldu.~m-3honor-1
ret_cross|Uzaktaki eski ekip|Yurt dışındaki eski çalışma arkadaşların çevrim içi buluşuyor.|Katıl~Saat farkına rağmen konuştunuz.~m4h-1|Kayıt iste~Hikâyeleri sonradan dinledin.~m2z1|Pas geç~Akşamın sana kaldı, biraz özledin.~s-1m-1
ret_any|Gönüllülüğün sınırı|Gönüllü işin zamanla haftanı doldurdu.|Görevi paylaş~Katkın sürdü, yükün azaldı.~honor2s-2|Bir süre daha dayan~İşler yürüdü, sen yoruldun.~honor3h-3|Ara ver~Dinlendin, yarım bıraktığını düşündün.~h2m-1
ret_any|İndirim kartı kuyruğu|Bir indirim için uzun sıraya girdin. Kazançla zamanı kıyaslıyorsun.|Bekle~Kartı aldın, günün bir kısmı gitti.~z1h-1m1|Başka gün gel~Sıra kararını erteletti.~s-1m-1|Ulaşımı ödeyip vazgeç~Zamanını geri aldın.~p-300m2
ret_any|Emekli sofrasında kıyas|Masadaki herkes aldığı aylığı konuşmaya başladı.|Bütçeden söz et~Rakam yarışını yaşam meselesine çevirdin.~z2m2|Rakamımı paylaş~Merak giderildi, kıyas bitmedi.~m-1s2|Konuyu değiştir~Sofra biraz daha rahatladı.~s-2m1
ret_work|Son proje beklentisi|Yönetici deneyimin yüzünden yeni projeyi sana bırakmak istiyor.|Süre sınırı koy~Katkın net bir çerçeveye girdi.~perf3s1|Tam üstlen~İş ilerledi, dinlenmen ertelendi.~perf5h-3|Kabul etme~Vaktini korudun, ekip zorlandı.~s-3perf-2
ret_any|Eski takvim boşaldı|Takvimindeki iş yıldönümleri artık sana görev getirmiyor.|Yeni günler ekle~Kutlayacak başka şeyler buldun.~m3z1|Eski tarihleri sakla~Geçmişinle bağını korudun.~m2s1|Takvimi tamamen boşalt~Ferahlıkla amaçsızlık birlikte geldi.~s-2m-1
ret_wait|Yakın arkadaş emekli oldu|Arkadaşın yeni düzenini anlatırken sen kalan yılları sayıyorsun.|Kendi hesabıma bak~Kıyas yerine plan yaptın.~z3m-1|Birlikte kutla~Sevincini paylaşmak iyi geldi.~p-900m4|Mesafe koy~Kıskançlığını besleyen bir sessizlik kaldı.~m-3s2
ret_any|Sağlam bir acil bütçe|Küçük arıza, beklenmedik giderlere ayırdığın parayı hatırlattı.|Tamir ettir~Yedek bütçe işini yaptı.~p-1800s-2|Geçici çözüm bul~Masraf azaldı, iş uzadı.~p-500s3|Bir süre kullanma~Paran kaldı, konforun azaldı.~m-2z1
ret_any|Yeni dönemin anlamı|Biri emeklilikte ne yaptığını sorunca cevabını düşünüyorsun.|Yeni hedef seç~Günlerin kendi amacını buldu.~m4z2|Dinlenmeyi savun~Her günün üretim raporu olmadığını hatırladın.~m3honor1|Kendimi yetersiz gör~Eski ölçüyü yeni hayata taşıdın.~m-4s3`,"Emeklilik");

registerConsequenceTable(`parent_young|Kendi bağcığı|{name}, ayakkabısını yardım almadan bağlamak istiyor.|Sabırla bekle~Geç kaldınız ama kendisi başardı.~c3i3s2|Birlikte yap~Güvenerek tekrar denedi.~b3d1|Hızla ben yapayım~Yetiştiniz, deneme yarım kaldı.~c-2i-2
parent_young|Duvar resmi sergisi|{name}, çizim için kâğıt yerine duvarı seçmiş.|Birlikte temizle~Hatanın sonucunu birlikte gördünüz.~d3b2s2|Boyayı yenile~Duvar düzeldi, sınırı yeniden anlattın.~p-1500d2|Sadece azarla~Duvar aynı kaldı, hevesi azaldı.~c-3b-3
parent_young|Okula giriş gözyaşı|{name}, okul kapısında senden ayrılmak istemiyor.|Kısa ritüel kur~Vedayı daha güvenli hissetti.~b4c3s2|Öğretmenle konuş~Birlikte geçiş planladınız.~c2d1|Aceleyle bırak~Güne huzursuz başladı.~c-3b-2
parent_young|Küçük yalan|{name}, kırılan bardağı hayali arkadaşına yüklüyor.|Dürüstlüğü konuş~Doğruyu söylemek biraz kolaylaştı.~t3d2|Birlikte toparla~Hatanın telafi edilebildiğini gördü.~d2b2|Ağır tepki ver~Sonraki hatasını saklamayı düşündü.~t-4c-2
parent_young|İlk harçlık sınavı|{name}, bütün harçlığını aynı gün bitirmiş.|Bütçe oyunu kur~Parayı bekletmeyi denedi.~d3z1|Ek para ver~Sevindi, sınır pek öğrenilmedi.~p-400b3d-1|Hiç açıklama yapma~Yoksunluğu kuralla karıştırdı.~b-2c-1
parent_young|Korkulu gece|{name}, gece tek başına uyumaktan korkuyor.|Yanında biraz kal~Güvende hissedip uyudu.~b4c2h-1|Küçük gece lambası al~Kendi odasına alışması kolaylaştı.~p-600i2c2|Korkacak ne var de~Korkusunu paylaşması zorlaştı.~c-3t-3
parent_young|Sürekli sorular|{name}, neden sorusunu bugün bırakmıyor.|Birlikte araştır~Merakı bir oyuna dönüştü.~c3z2s2|Akşama zaman ayır~Sorularının önemli olduğunu hissetti.~b3d1|Soru sormayı kes de~Sessizlik geldi, merak saklandı.~c-3b-2
parent_young|Oyuncağı paylaşmak|{name}, sevdiği oyuncağı kimseye vermek istemiyor.|Sınırını konuş~Paylaşmayla zorlanmayı ayırdınız.~c2i2|Sırayla oyun kur~Sıra beklemeyi denedi.~d3b1|Elinden al~Paylaşma zorunluluğa dönüştü.~b-3c-2
parent_young|Kendi kıyafeti|{name}, birbiriyle hiç uymayan kıyafetleri seçti.|Seçimine izin ver~Kendi kararına güveni arttı.~i3c2|İki seçenek sun~Sınır içinde karar verdi.~d2i1|Ben seçeyim de~Hazırlık hızlandı, isteği azaldı.~i-3b-1
parent_young|Hata yapan yetişkin|{name}, senin verdiğin sözü unuttuğunu fark etti.|Özür dile~Yetişkinlerin de sorumluluk aldığını gördü.~t4b3|Telafi günü planla~Söz takvime girdi.~p-800b4s1|Konuyu küçült~Sözünün ağırlığı biraz azaldı.~t-4b-2
parent_teen|Kapalı oda kapısı|{name}, odasına girmeden önce kapıyı çalmanı istiyor.|Sınırına saygı duy~Özel alanını anlatmak kolaylaştı.~t4i3|Ortak kurallar konuş~İkiniz de sınırı öğrendiniz.~d2b2s1|Kapı burada benim de~Odasından çok aranız kapandı.~b-5t-4
parent_teen|Kulüp tercihi|{name}, senin seçtiğin kulüp yerine başka birini istiyor.|Kendi seçimini destekle~Etkinliğe daha istekli gitti.~c3i3|Bir dönem denesin de~Kararını deneyimle tarttı.~d2c2|Benim dediğim olsun~Katıldı ama hevesi azaldı.~d2b-4i-2
parent_teen|Notların arkasında|{name} düşük notunu gösterirken senden çekiniyor.|Nerede zorlandığını sor~Sorunu saklamadan anlattı.~t4d2s2|Ders desteği al~Çalışma düzeni biraz oturdu.~p-2200d3|Başkalarıyla kıyasla~Not konuşması kişiliğine döndü.~c-4b-3
parent_teen|İlk arkadaş gezisi|{name}, arkadaşlarıyla sensiz bir gezi istiyor.|Planı birlikte yap~Güvenle sorumluluğu dengelediniz.~i3d2t2|Kısa süre izin ver~Küçük bir bağımsızlık alanı açıldı.~i2d1|Hiç dinlemeden reddet~Plan iptal oldu, kırgınlık kaldı.~i-2b-4
parent_teen|Ekran saati pazarlığı|{name}, telefon sınırını değiştirmek istiyor.|Birlikte takvim yap~Kurala katılması takibi kolaylaştırdı.~d3t2|Deneme haftası öner~Kendi düzenini ölçtü.~d2i2|Telefonu aniden al~Süre azaldı, çatışma arttı.~d1b-4t-3
parent_teen|İlk kazanç fikri|{name}, küçük bir işte deneyim kazanmak istiyor.|Uygun seçenekleri araştır~Hevesi somut plana dönüştü.~d3i2s2|Yalnız okul önemli de~Derse odaklandı, isteğini erteledi.~d2i-2b-2|Kendi çözsün de~Bağımsızlaştı ama desteksiz hissetti.~i3b-3
parent_teen|Gizli kötü not|{name}, sınav sonucunu senden saklamış.|Neden korktuğunu sor~Notun arkasındaki endişeyi duydun.~t4c2|Yeni çalışma planı kur~Takip etmeyi birlikte denediniz.~d3s2|Sadece cezayı artır~Yeni sonuçları saklamak daha cazip oldu.~d1t-5
parent_teen|Arkadaşını beğenmemek|{name}, sevmediğin bir arkadaşıyla görüşüyor.|Önce tanış~Yargından önce insanı gördün.~t3z2|Kaygını açık anlat~Sınırını dinledi, kararını korudu.~b1i2|Görüşmesini yasakla~Görüşmelerden sana daha az söz etti.~b-4t-5
parent_teen|Meslek hayali|{name}, ailenin alıştığı işlerden farklı bir meslek istiyor.|Araştırmasına yardım et~Hayalin gereklerini birlikte gördünüz.~c3i2z1|Bir uzmana danış~Gerçekçi bilgi hevesine yön verdi.~p-1400d2c2|Bu işten para kazanılmaz de~Hayali kadar sana anlatma isteği de küçüldü.~c-4b-3
parent_teen|Yalnız kalmak istemesi|{name}, aile etkinliğine gelmek yerine yalnız kalmak istiyor.|Nedenini dinle~Biraz alanın ilişkiyi bozmadığını gördün.~b3t2|Bir saat katılmasını iste~Orta bir yol buldunuz.~d2i1|Bencillikle suçla~Etkinlik kalabalık, sohbet sessiz geçti.~b-4c-2
parent_strict|Mükemmel olma korkusu|{name}, küçük hata yapınca bile çok geriliyor.|Beklentiyi yumuşat~Başarının tek ölçü olmadığını duydu.~c4b3d-1|Sadece sonuçları konuş~Düzen arttı, kaygı sürdürdü.~d3c-2|Daha çok baskı yap~Çalıştı ama kendine güveni azaldı.~d2c-4b-3
parent_strict|Kuralsız bir gün|{name}, bir gününü kendi planlamak istiyor.|Bir deneme günü ver~Kendi kararının sonucunu gördü.~i4c2|Birlikte planla~Kontrolü kısmen paylaştınız.~d2i2|Kurallar değişmez de~Düzen korundu, mesafe büyüdü.~d2b-4i-2
parent_strict|Saklanan hobi|{name}, eleştirileceğini düşündüğü için hobisini gizlemiş.|İlgi göster~Anlatmak için biraz cesaret buldu.~c4t4|Bütçe sınırı koyarak destekle~Hobisine küçük alan açtın.~p-1000c3d1|Vakit kaybı de~Hobi değil, paylaşma isteği azaldı.~c-4t-4
parent_strict|İtiraz etmeyi öğrenmek|{name}, ilk kez bir kararına açıkça karşı çıkıyor.|İtirazını dinle~Ayrı düşünmenin mümkün olduğunu gördü.~i3t3|Gerekçemi açıkla~Kuralın nedenini daha iyi anladı.~d2b1|Sorgulamasını engelle~Sessizleşti, ikna olmadı.~b-4i-3
parent_strict|Başarının gölgesi|{name}, iyi notuna sevinecekken bir sonraki sınavdan söz ettin.|Başarısını kutla~Emeğinin görüldüğünü hissetti.~c4b4|Küçük bir ödül ver~Kutlama çalışmanın arasına girdi.~p-900c3|Daha iyisini bekle~Hedef büyüdü, sevinç küçüldü.~d2c-3
parent_supportive|Sınırın neresi|{name}, anlayışını sürekli erteleme izni sanmaya başlamış.|Net tarih belirle~Destekle sorumluluğu ayırdınız.~d4t1|Birlikte başla~İlk adımı atmak kolaylaştı.~d3b2s2|Yine ertelemesine izin ver~Yakınlığınız sürdü, düzeni dağıldı.~b2d-3
parent_supportive|Cesur deneme|{name}, başarısız olabileceği bir yarışmaya katılmak istiyor.|Cesaretlendir~Sonuçtan önce denemeyi öğrendi.~c4i2|Hazırlık bütçesi ayır~İmkânı arttı, beklentisi de büyüdü.~p-1700d2c3|Risk alma de~Kendini deneme fırsatı ertelendi.~i-2c-3
parent_supportive|Fazla yardım|{name}, kolay bir işi bile sana bırakıyor.|Kendi denemesini bekle~Yapabildiğini fark etti.~i4c2|İlk adımı göster~Yardımı tamamlamak yerine başlattın.~d2i2|İşi yine yap~Rahat etti ama bağımlılığı arttı.~b2i-3
parent_supportive|Başkalarının eleştirisi|Bir akraba, {name} için fazla yumuşak olduğunu söylüyor.|Çocuğunun yanında dur~Desteğinin koşulsuz olduğunu hissetti.~t4c3|Özelden değerlendirme yap~Konuyu onun önünde büyütmedin.~z2b2|Akrabaya katıl~Beklemediği yalnızlık hissetti.~b-4c-3
parent_supportive|Kendine ait hedef|{name}, senin övgünden bağımsız bir hedef seçmiş.|Merakla dinle~Onaydan çok ilgi gördü.~i3c3|Plan kurmasına yardım et~Heves düzen kazandı.~d3b2|Kendi hedefimi öner~Niyetin iyi, alanı daraldı.~i-2b-2
parent_distant|Görülmeyen gösteri|{name}, okul gösterisini kaçırmana artık alışmış gibi davranıyor.|Yeni tarih için söz ver~Bu kez takvime gerçek yer ayırdın.~b4t3s2|Kaydını birlikte izle~Geç de olsa emeğini gördün.~b3c2|Zaten küçük etkinlikti de~Gösteriden çok kendini küçük hissetti.~c-4t-5
parent_distant|Yardımı başkasından istemek|{name}, zorlandığı konuyu başka bir yetişkine anlatmış.|Buna sevinip konuş~Destek ağını rakip görmedin.~b3t3|Birlikte vakit ayır~Sana da açılabileceğini gösterdin.~b4h-1|Neden bana gelmedin de~Soru güven yerine baskı oldu.~b-4t-3
parent_distant|Kendi kendine büyümek|{name}, çoğu işini tek başına hallettiğini söylüyor.|Emeklerini fark et~Güçlü görünürken de ilgiye ihtiyacı varmış.~b4c3|Bir görevini paylaş~Bağımsızlığını elinden almadan yardım ettin.~b3t2s2|O zaman sorun yok de~Sözleri duyuldu, ihtiyacı duyulmadı.~b-4t-4
parent_distant|Sessiz akşam yemeği|{name}, gününü anlatmadan odasına gidiyor.|Kısa sohbet başlat~İlk cevaplar kısa, kapı açıktı.~b3t2|Birlikte yemek hazırla~Konuşma işin arasından çıktı.~p-500b4d1|Kendi haline bırak~Sessizlik biraz daha yerleşti.~b-3t-2
parent_distant|Unutulan veli görüşmesi|{name}, öğretmeninle yine görüşmediğini öğrenmiş.|Yeni görüşme iste~Takip etmeye başladığını gösterdin.~b4d2s2|Öğretmeni ara~Eksikleri öğrendin ama mahcubiyet kaldı.~z2b2|Sonra ilgilenirim de~Sözün bekleme listesine girdi.~t-4d-2
parent_any|Ödülün ölçüsü|{name}, her iyi davranıştan sonra ödül bekliyor.|Davranışı konuş~Ödülle sorumluluğu ayırmaya başladınız.~d3z1|Küçük ödül ver~Mutlu oldu, alışkanlık sürdü.~p-700b3|Tüm ödülleri kaldır~Sınır keskin geldi.~d2b-3
parent_any|Kardeş kıyası|{name}, aile içinde başka çocukla kıyaslandığını hissediyor.|Kendi gücünü anlat~Ayrı bir insan olarak görüldü.~c4t3|Birlikte etkinlik yap~Kıyasın dışında zaman buldunuz.~p-600b4|Örnek alsın de~Hedef yerine yetersizlik hissetti.~c-4b-3
parent_any|Evin sorumluluğu|{name}, yaşına uygun bir ev işini yapmak istemiyor.|Görevi birlikte seç~Sorumluluğa biraz sahip çıktı.~d3i1|İlk seferi birlikte yap~Başlaması kolaylaştı.~d2b2s1|İşi üstlen~Tartışma bitti, alışkanlık oluşmadı.~b1d-3
parent_any|Hatalı tavsiye|{name}, senin tavsiyene uyup zor durumda kalmış.|Payımı kabul et~Yanılmanın güveni bitirmediğini gördü.~t4c2|Birlikte telafi et~Sorumluluğu paylaşarak toparladınız.~p-1200b4d1|Beni yanlış anladın de~Hatasını tek başına taşımış oldu.~t-5c-2
parent_any|Kendi bütçesi|{name}, harçlığını yönetmek için küçük defter tutuyor.|İlgiyle takip et~Kontrol edilmeden destek gördü.~d3c2|Başlangıç desteği ver~Planını denemek için alan buldu.~p-800d2i2|Her satırı denetle~Hesap tuttu, rahatlığı azaldı.~d2b-3i-2
parent_teen|Evdeki fikir ayrılığı|{name}, seninkinden farklı bir görüş savunuyor.|Nedenini sor~Tartışma düşünmeye dönüştü.~i3z2t2|Kendi görüşümü anlat~Ayrılığın konuşulabildiğini gördü.~d1b2|Konuyu yasakla~Fikir değişmedi, konuşma bitti.~i-2t-4
parent_teen|Herkesin önünde eleştiri|{name}, onu kalabalıkta düzeltmene içerlemiş.|Özelden özür dile~Mahremiyet sınırını kabul ettin.~t4c2|Herkesin önünde telafi et~Emeği kadar mahcubiyeti de görüldü.~b3honor2|Abartma de~Duygusu da eleştirilmiş oldu.~c-3b-4
parent_teen|Sorumluluk denemesi|{name}, bir hafta aile alışverişini planlamak istiyor.|Bütçeyi paylaş~Kendi kararlarının karşılığını gördü.~d3i3|Birlikte liste yap~Planı sahiplenmesi kolaylaştı.~d2b2|Gerek yok de~Deneme fırsatı kapanmış oldu.~i-3c-1
parent_teen|İlk büyük başarısızlık|{name}, çok istediği bir hedefe ulaşamamış.|Yanında dur~Sonuçla değerinin aynı olmadığını hissetti.~c4t3|Yeni plan çıkar~Üzüntüden sonra yol gördü.~d3s2|Daha çok çalışsaydın de~Disiplinden çok yetersizlik hissetti.~c-4b-3
parent_any|Çocuğun seni savunması|{name}, başkasının yanında seni savunmuş.|Teşekkür et~Desteği karşılık buldu.~b4c2|Yükümü ona bırakma~Seni korumak zorunda olmadığını anlattın.~t3c2|Hep böyle yap de~Sorumluluğu yaşından büyük hissetti.~b-2s2
parent_adult|Çocukluğun hesabı|{name}, yetiştirme tarzın hakkında konuşmak istiyor.|Dinle~Eski deneyimini savunmadan duydun.~b5t4s3|Kendi zorluklarımı anlat~Birbirinizi anlamaya çalıştınız.~b2z2|Nankörlükle suçla~Geçmişin yanına yeni kırgınlık eklendi.~b-6t-6
parent_adult|Kendi evinin kuralı|{name}, kendi evinde senin kurallarını istemiyor.|Sınırına saygı duy~Yetişkinliğini kabul ettin.~b4t4|Önceden konuş~Beklentiler netleşti.~b2s1|Ben bilirim de~Evin kapısından önce sohbet kapandı.~b-5t-4
parent_adult|Destek mi kontrol mü|{name}, maddi yardımının kararlara karışma hakkı vermediğini söylüyor.|Şartları kaldır~Desteğin daha güvenli hissettirdi.~b5t4m-1|Bütçe sınırı koy~Para ile karar alanını ayırdınız.~b2z2|Yardımı baskı yap~Maddi güç ilişkinizi zedeledi.~b-6t-7
parent_adult|Senin seçmediğin yol|{name}, çocukluk planınızdan farklı bir hayat kurmuş.|Merakla sor~Kendi başarısını anlatabildi.~b4t3|Benzerlikleri bul~Ayrı yollarda ortak şeyler gördünüz.~b3m2|Eski planı hatırlat~Yeni hayatı eksik bulunmuş gibi geldi.~b-4c-2
parent_adult|Bir yetişkinden özür|{name}, geçmişteki bir hatanı açıkça adlandırıyor.|Özür dile~Unutmak yerine anlamaya başladınız.~b5t5m-2|Telafi yolu sor~Somut bir adım konuşabildiniz.~b4s3|O zamanlar öyleydi de~Bağlamı anlattın, kırgınlığı duymadın.~b-4t-4`,"Çocuk yetiştirme");

registerConsequenceTable(`case_open|Yıllar sonra arama|{case} için beklemediğin bir görüşme talebi geldi.|Avukata danış~Soruları önceden değerlendirdin.~p-2200e-2s2|Görüşmeye katıl~Bazı ayrıntıları açıklamak zorladı.~e2s4|Resmî bildirimi bekle~Belirsizlik sürmeye devam etti.~s3m-1
case_open|Eski görüntünün saati|{case} içindeki bir kaydın zamanı tartışılıyor.|İnceleme iste~Kayıttaki çelişki dosyaya girdi.~p-1800e-3|Hatırladığını anlat~Açıklaman yeni sorular getirdi.~e2s3|Avukatın yanıtlasın~İletişim daha düzenli yürüdü.~p-1400s-2
case_open|Tanığın tereddüdü|{case} hakkındaki bir tanık bazı ayrıntılardan emin değil.|Resmî inceleme iste~Belirsizlik kayda geçti.~e-2s2|Avukatla değerlendir~Söylenenlerin kapsamını anladın.~p-1500z2|Bekle~Tanığın netleşmesini beklemek yordu.~s3m-1
case_open|İşyerine gelen yazı|{case} hakkında işyerine bir belge ulaşmış.|Durumu kısaca açıkla~İşle dosya arasına sınır koydun.~s3honor2|İzin günü ayır~İşlerini kendin takip ettin.~m-2z2|Hiç konuşma~Belirsizlik söylentiye dönüştü.~m-3s3
case_open|Dosya numarası karmaşası|{case} için iki farklı numara veriliyor.|Kayıtları karşılaştır~Karışıklık düzeltildi.~z3s2|Yardım al~İş yükünü biraz paylaştın.~p-1100s-2|Sonraya bırak~Bir evrak daha beklemeye girdi.~s3m-1
case_open|Yakının sorusu|{case} yüzünden evde sorular başladı.|Açık konuş~Zor bir konuşma yaptın.~honor2s4|Sınırlarını anlat~Her ayrıntıyı paylaşmadan bilgi verdin.~z2m-1|Sert tepki ver~Dosyadan bağımsız yeni gerilim oluştu.~m-4s3
case_open|Belgenin eski sürümü|{case} içindeki bir belgenin önceki sürümü bulundu.|Uzman incelemesi iste~Tutarsızlık daha açık göründü.~p-2400e-3|Notlarını avukata ver~Bilgiyi doğru yere ulaştırdın.~z2e-1|Karışmamayı seç~Yeni sürümün etkisi belirsiz kaldı.~e2s2
case_open|İfade yorgunluğu|{case} için aynı soruları yeniden cevaplıyorsun.|Ara verip toparlan~Daha sakin düşünmeye çalıştın.~h1s-2|Bütün ayrıntıları zorla~Yorgunluk anlatımını karıştırdı.~h-2e2|Yanında destek bul~Takibi tek başına taşımadın.~p-1200s-3
case_open|Gazetede küçük haber|{case} yerel haberlerde birkaç satır olmuş.|Açıklamayı avukata bırak~Söyleyeceklerin ölçülü kaldı.~p-1700s-2|Kendim yorum yapayım~Sözlerin yeni tartışma doğurdu.~e2m-3|Yorum yapma~Haberin geçmesini bekledin.~s3m-1
case_open|Eski adres mektubu|{case} hakkındaki bildirim eski adresine gitmiş.|Adresini güncelle~Takip daha düzenli hale geldi.~z2s1|Belgeleri toplat~Karışıklığı yardımla çözdün.~p-800s-1|Ertele~Hangi evrağın eksik olduğunu bilemedin.~s4m-1
case_open|Unutulan ayrıntı|{case} hakkında hatırlamadığın küçük bir ayrıntı soruluyor.|Hatırlamadığını söyle~Belirsizliği olduğu gibi kayda geçirdin.~honor2s2|Kayıtları incelet~Birkaç noktayı netleştirdin.~p-1900e-2|Tahminde bulun~Tahminin başka kayıtla çelişti.~e4s3
case_open|Duruşma takvimi söylentisi|{case} için yakında dava açılacağı konuşuluyor.|Resmî bilgi al~Söylentiyle dosyayı ayırdın.~z2s-1|Avukata danış~Olası süreci daha iyi anladın.~p-1300s-2|Söylentileri izle~Her haber yeni stres getirdi.~s5m-2
case_open|Yeni uzman raporu|{case} hakkında bir rapor dosyaya eklendi.|Raporu incelet~Zayıf noktaları resmî yoldan sordun.~p-2800e-3|Özetini iste~Detayların önemini öğrendin.~z3s2|Okumayı ertele~Bilmediğin şey rahatlatmadı.~s3e1
case_open|Dosya taşıyan gün|{case} için evrak toplamak bütün gününü aldı.|Düzenli klasör kur~Sonraki adımlar kolaylaştı.~z3h-1|Profesyonel yardım al~Zamanını satın aldın.~p-1600s-3|Günü yarıda bırak~Dinlendin, iş tamamlanmadı.~h1s2
case_open|Tanıdığın yorumu|Bir tanıdık {case} hakkında kesin konuşuyor.|Söylentiyi düzelt~Konuyu büyütmeden sınır koydun.~honor2s2|Tartışmaya gir~Dosyadan çok tavrın konuşuldu.~m-3s4|Mesafe koy~Sohbetten uzaklaştın.~s-2m-1
case_open|Eski ödeme kaydı|{case} ile ilgili eski bir ödeme açıklığa kavuşmayı bekliyor.|Resmî döküm iste~Eksik ayrıntı bulundu.~p-900e-2|Avukatla sırala~Maddi kayıtları daha iyi anladın.~p-1200z2|Sonra ilgilen~Karışıklık sürdü.~e2s3
case_open|Bekleyen telefon|{case} için bir arama beklerken her zil irkiltiyor.|İletişim saati belirle~Bekleyiş günün tamamını kaplamadı.~z2s-3|Yanında destek iste~Kaygını yalnız taşımadın.~m2s-2|Sürekli kontrol et~Telefon sustu, kaygın susmadı.~h-1s4
case_open|Dosyaya eklenen isim|{case} içinde yeni bir kişinin ifadesi var.|İçeriği resmî yoldan öğren~Ne söylendiğini daha net gördün.~z2s2|Hukuki görüş al~İfadenin etkisini değerlendirdin.~p-2300e-2|Söylentiyle yetin~Eksik bilgi kaygıyı arttırdı.~s4m-2
case_open|Kayıt tarihinin itirazı|{case} içindeki bir tarihin yanlış olabileceği söylendi.|Düzeltme talep et~Takvimdeki çelişki araştırıldı.~e-2s3|Uzman desteği al~Ayrıntılı rapor için bütçe ayırdın.~p-2600e-3|Önemsiz say~Küçük tarih dosyada kaldı.~e2m-1
case_open|Açık dosyanın gölgesi|{case} kapanmadıkça uzun vadeli planlarına odaklanamıyorsun.|Takip günü koy~Dosyayı günün dışına biraz taşıdın.~z2s-3|Kısa mola ver~Kaygı tamamen gitmedi, dinlendin.~p-1200h2|Her şeyi durdur~Planlarınla birlikte moralin de bekledi.~m-4s3
case_cold|Rafa kalkan dosya haberi|{case} işlem görmüyor ama tamamen kapanmış değil.|Belgeleri düzenli sakla~Belirsizliğe rağmen düzen kurdun.~z2s1|Avukattan durum özeti al~Dosyanın sınırını daha iyi anladın.~p-1500s-2|Kesin bitti say~Rahatladın, kaydın durduğunu unuttun.~m2e2
case_cold|Arşivde yeni tarama|{case} içindeki evrakların yeniden tarandığı haberini aldın.|Resmî durumu sor~Haberi doğru çerçeveye oturttun.~z2s1|Hukuki destek al~Yeni kayıtları değerlendirdin.~p-1700e-1|Haberi büyüt~Kendi kaygın çevrene de yayıldı.~s4m-2
case_cold|Eski tanık geri dönüyor|{case} döneminden biri yeniden konuşmaya başlamış.|Avukata bilgi ver~Olasılığı kayıtlı bir yoldan değerlendirdin.~p-1800s-1|Resmî gelişmeyi bekle~Bir süre daha belirsiz kaldın.~s3m-1|Kesin konuş~Sözlerin merakı arttırdı.~e3s3
case_cold|Kapanmamış çekmece|{case} evraklarını taşınırken yeniden gördün.|Ayrı klasöre koy~Kaydı kaybetmeden geçmişe yer açtın.~z2m1|Belgeleri incelet~Eksikleri daha erken fark ettin.~p-1600e-2|Kutuyu kapat~Bir süre düşünmemeyi seçtin.~m1s2
case_cold|Yıldönümü haberi|{case} olayının yıldönümünde eski haberler paylaşılıyor.|Yorum yapma~Gündemin geçmesini bekledin.~s2m-1|Hukuki açıklama iste~Sözlerin ölçülü bir çerçevede kaldı.~p-1400s-1|Sosyal medyada tartış~Eski konu yeni ilgi çekti.~e3s4
case_cold|Eski kaydın sorusu|Bir kurum {case} durumunu açıklayan evrak istiyor.|Resmî belge al~Belirsizlik evrakla sınırlandı.~p-700z2|Yardım al~Süreçle tek başına uğraşmadın.~p-1300s-2|Başvuruyu ertele~İş bekledi, masraf etmedin.~m-2s1
case_cold|Dosya numarasını unutmak|{case} için doğru numarayı bulamadın.|Arşivini tara~Geçmişin dağınıklığını topladın.~z3h-1|Resmî kopya iste~Doğru kayda ulaştın.~p-800s-1|Uğraşma~Küçük bir belirsizlik daha kaldı.~s2m-1
case_cold|Yarım kalan açıklama|Bir yakınından {case} hakkında dolaylı sorular geliyor.|Bildiklerini anlat~Belirsizliği paylaşmak zor geldi.~honor2s3|Sınır koy~Dosyayı aile sohbetinden ayırdın.~z2m-1|Sert çık~Sorunun yanına kırgınlık eklendi.~m-4s2
case_cold|İnternette eski başlık|{case} ile ilgili bir başlık arama sonuçlarında kalmış.|Yanlışları resmî bildir~İtirazını kayıt altına aldın.~p-1100honor2|Konuyu takip gününe bırak~Her gün bakmamayı seçtin.~s-3z1|Sürekli ara~Sonuçlar değişmedi, moralin düştü.~m-3s4
case_cold|Eski avukatın emekliliği|{case} ile ilgilenen uzmanın işi bıraktığını öğrendin.|Dosya devrini iste~Takip yeni bir elde sürdü.~p-2000s-1|Kopyalarını düzenle~Kendi arşivini güçlendirdin.~z3s2|Gereksiz gör~Şimdilik masraf yoktu, belirsizlik arttı.~s3e1
case_cold|Yıllar sonra aynı sokak|{case} ile bağdaştırdığın yere tesadüfen gittin.|Sakinçe yoluna devam et~Mekânın etkisini fark ettin.~m1s2|Bir yakınımla konuş~Kaygını paylaşabildin.~m3s-2|Günü iptal et~Kaçınmak o an rahatlattı.~s-2m-2
case_cold|Birbirini tutmayan anılar|{case} hakkında anlatılan eski hikâyeler değişiyor.|Kaynakları ayır~Anıyla kaydı karıştırmamaya çalıştın.~z3s1|Uzman görüşü al~Çelişkilerin önemini değerlendirdin.~p-1800e-2|Her söylentiye cevap ver~İlgi dosyanın çevresinde toplandı.~e3s4
case_cold|Resmî yazı korkusu|Başka konudaki bir mektubu {case} sanıp irkildin.|Mektubu dikkatle oku~Kaygının ne kadar sürdüğünü fark ettin.~z2s-2|Destek görüşmesi yap~Günlük hayatına biraz döndün.~p-1000m3|Açmayı ertele~Basit bir iş de bekledi.~s3m-1
case_cold|Arşiv masrafı|{case} için eski belgelerin kopyası ücretli.|Kopyaları al~Takibi kolaylaştırdın.~p-900z2|Gerekli olanları seç~Masrafı küçültüp düzen kurdun.~p-300z2s1|Alma~Paran kaldı, eksiklik sürdü.~s2m-1
case_cold|İsimsiz yorum|{case} haberinin altında seni tanıdığını söyleyen biri var.|Resmî kanaldan bildir~Yorumu doğrudan tartışmaya çevirmedin.~honor2s2|Avukata ilet~İçeriği değerlendirmeye aldınız.~p-1300e-1|Cevap yetiştir~Yorumlar çoğaldı.~e3m-2
case_charged|Duruşma öncesi hafta|{case} için bekleyiş uykunu bozuyor.|Düzenli dinlen~Görüşmeye daha toparlanmış gittin.~h2s-2|Destek görüşmesi al~Kaygını paylaşabildin.~p-1200m3|Bütün gece dosya oku~Ayrıntı arttı, dikkatin azaldı.~z1h-3s3
case_charged|Savunma klasörü|{case} belgelerinin karışık olduğunu gördün.|Birlikte sırala~Savunmayı takip etmek kolaylaştı.~z2e-2s2|Profesyonel düzenleme al~Vaktini korudun.~p-1900e-2|Olduğu gibi bırak~Görüşmeler daha yorucu geçti.~s3e1
case_charged|Yakınların bekleyişi|{case} yüzünden evde herkes gergin.|Takvimi paylaş~Belirsizlik biraz azaldı.~honor2m1|Konuşma saati ayır~Kaygıyı birlikte taşıdınız.~m2s-1|Konuyu yasakla~Sorular kaybolmadı, yalnızlaştı.~m-4s3
case_charged|Son dakika belge|{case} içinde yeni bir evrak sunuldu.|İnceleme için başvur~Ayrıntıları anlamaya çalıştın.~p-2100e-2|Avukatın özetlesin~Panik yerine bilgi aldın.~p-1300s-2|Önemsiz say~Kaçırdığın nokta sonradan soruldu.~e3s2
case_charged|Duruşmaya ulaşım|{case} günü ulaşım planın bozuldu.|Erken yola çık~Zamanın vardı, yoruldun.~h-1s-1|Alternatif ulaşım al~Koşuşturmayı masrafla azalttın.~p-1700s-2|Son ana bırak~Yetiştin ama gerildin.~s5m-2
case_charged|Karmaşık ifade|{case} hakkında yazılan bir cümleyi yanlış anladığını fark ettin.|Açıklamasını sor~Neyi imzaladığını daha iyi anladın.~z3e-1|Uzmanla değerlendir~Belirsizliği yardım alarak çözdün.~p-1500e-2|Soruyu yut~Kafa karışıklığı duruşmaya kaldı.~e2s3
case_charged|Kamuoyu gürültüsü|{case} hakkındaki yorumlar duruşmadan hızlı ilerliyor.|Yorumlardan uzaklaş~Dosyaya odaklanabildin.~s-3m1|Hukuki açıklama yap~Söylentiyi ölçülü yanıtladın.~p-2300s1|Herkese cevap ver~Tartışmalar yeni sorular doğurdu.~e3m-3
case_charged|Bekleme salonu|{case} duruşması ertelendi, bütün gün bekledin.|Sakin bir plan yap~Yeni tarihe göre düzen kurdun.~z2s1|Yakınımla konuş~Bekleyişi yalnız taşımadın.~m2s-2|Günü öfkeyle geçir~Takvim değişmedi, moralin düştü.~m-4s4
case_charged|Eski kayıt karşılaştırması|{case} için iki belgenin çeliştiği görüldü.|Resmî karşılaştırma iste~Çelişki dosyada yerini aldı.~p-2000e-3|Özet hazırlat~Ayrıntılar daha anlaşılır oldu.~p-1000z2|Takip etme~Fırsatın etkisi sınırlı kaldı.~e1s2
case_charged|Son görüşmenin bedeli|{case} öncesi ek danışma ücreti gerekiyor.|Görüşmeyi yap~Hazırlığını biraz güçlendirdin.~p-2600e-3|Sorularımı daralt~Daha az masrafla önemli noktaları sordun.~p-900e-1|Ek görüşme yapma~Bütçeni korudun, kaygın kaldı.~s3m-1
case_open|Takvimde iki tarih|{case} görüşmesi başka bir sorumluluğunla çakıştı.|Öncelikleri düzenle~İki işi bir plana soktun.~z2s3|Yardım al~Bir işini başkası üstlendi.~p-1100s-1|Diğer planı iptal et~Dosyaya yetiştin, keyfin kaçtı.~m-3s1
case_open|Düzeltme dilekçesi|{case} içinde adın yanlış bir ayrıntıyla eşleştirilmiş.|Düzeltme iste~Yanlışlık resmî olarak incelendi.~e-2s2|Uzman yardımı al~Konuyu daha açık anlattın.~p-1800e-3|Sonra ilgilen~Hata bir süre daha kaldı.~e2s3
case_cold|Yeni görevli telefonu|{case} dosyasını başka biri devralmış.|Kayıtları teyit et~Kimle iletişim kuracağını öğrendin.~z2s1|Avukata bırak~Takibi paylaştın.~p-1200s-2|Söylenti say~Belirsiz bir ihtimali yok saydın.~m1e2
case_open|Dosyadan kopuk hayat|{case} yüzünden başka sorunlarını ertelediğini fark ettin.|Haftayı böl~Dosyaya ve hayatına ayrı yer verdin.~z2s-2|Küçük mola ver~Biraz dinlenebildin.~p-800h2|Her şeyi dosyaya bağla~Kontrol duygun arttı, hayatın daraldı.~s4m-3
case_charged|Karar beklerken|{case} için henüz sonuç yok. Kesin konuşanların sayısı artıyor.|Resmî sonucu bekle~Söylentiye göre davranmadın.~honor2s1|Destek çevresi kur~Bekleyişte yalnız kalmadın.~m3s-2|Tahminlere kapıl~Her yeni yorum kaygını değiştirdi.~s5m-2`,"Suç soruşturmaları");

registerConsequenceTable(`country_any|Yerel fiyat defteri|Aynı ürünün burada farklı fiyatlandırıldığını fark ettin.|Birim fiyatları karşılaştır~Bütçeyi etiketlerden daha iyi anladın.~z3s1|Alıştığım markayı al~Tanıdıklık biraz pahalıya geldi.~p-1300m2|Alışverişi azalt~Masrafı kıstın, seçeneklerin azaldı.~m-2s-1
country_public|Randevu sırası|Kamu desteği masrafını azaltıyor ama sıra beklemen gerekiyor.|Takvimi önceden kur~Bekleyişi hayatına sığdırdın.~z2s2|Ulaşımı kolaylaştır~Randevu günü daha az yoruldun.~p-1200h1|Sırayı düşünerek geril~Gider azaldı, kaygı azalmadı.~s4m-2
country_market|Paketin kapsamı|Özel hizmet paketinde beklediğin bir kalem yok.|Koşulları incele~Neye para verdiğin netleşti.~z3s2|Danışma desteği al~Eksik bilgiyi satın aldın.~p-1700s-1|Tam paketi seç~Belirsizlik azaldı, masraf arttı.~p-3200m2
country_student|Öğrenim bütçesi|Buradaki üniversite giderleri hesabından farklı çıktı.|Yıllık plan yap~Küçük kalemleri topladın.~z2s2|Kullanılmış kaynak al~Masrafı düşürüp çalışmaya devam ettin.~p-900a2|Yeni malzemeyi seç~Düzenli kaynakların bütçeni sıktı.~p-2400a3
country_work|İlanların yeni yılı|Ülkendeki iş ilanları yeni dönemde değişti.|Seçenekleri karşılaştır~Hangi işlere uyduğunu gördün.~z3s1|Başvuru dosyası hazırlat~Sunumun daha düzenli oldu.~p-1500m1|Eski listede ısrar et~Fırsatlar değişti, planın değişmedi.~m-2s2
country_health|Takip masrafı dökümü|Hastalık takibinde hangi kalemi senin ödediğin net değil.|Dökümü iste~Destekle kişisel gideri ayırdın.~z3s2|Yardım al~Faturayı daha kolay anladın.~p-1300s-2|Olduğu gibi öde~Takibi aksatmadın, bütçe daraldı.~p-2200m-1
country_public|Destek başvuru günü|Bir kamu hizmeti için evrak toplaman gerekiyor.|Belgeleri sırala~Başvuru daha düzenli ilerledi.~z2s3|Kopyaları hazırlat~Zamandan kazanıp masraf ettin.~p-800s-1|Başka güne bırak~İhtiyaç sürdü, işlem bekledi.~s2m-1
country_market|Hizmet karşılaştırması|Aynı hizmet için üç farklı paket öneriliyor.|Kalemleri karşılaştır~En büyük paketin şart olmadığını gördün.~z3s1|Temel paketi seç~İhtiyacını karşıladın, fazlasından vazgeçtin.~p-1500m1|En genişini al~Konfor arttı, hesap ağırlaştı.~p-3500m3
country_cross|Eski ülkeden istenen kayıt|Önceki çalıştığın yerden belge getirmen isteniyor.|Kayıtları düzenle~Geçmiş haklarını takip edebildin.~z3s2|Tercüme desteği al~Ayrıntıları daha rahat okudun.~p-1900s-1|İşlemi ertele~Kırtasiye işi aklında kaldı.~s3m-1
country_any|Ulaşım alışkanlığı|Yaşadığın yerde günlük yolculuk bütçenin önemli kısmı olmuş.|Güzergâhı değiştir~Yolu yeniden öğrendin.~z2h-1|Konforlu seçeneği kullan~Daha az yoruldun, fazla ödedin.~p-1700h2|Daha çok yürü~Masraf azaldı, yol uzadı.~h2s2
country_student|Kampüs desteği listesi|Üniversitede hangi hizmetin öğrenim giderine dahil olduğunu bilmiyorsun.|Öğrenci birimine sor~Kapsamı daha iyi öğrendin.~z2a1|Birlikte araştır~Diğer öğrencilerle bilgiyi paylaştın.~m2a2|Ek hizmet al~Daha rahat çalıştın, masraf ettin.~p-1600a3
country_health|Tedaviye ulaşım|Takip randevusuna gidiş dönüş, tedavinin kendisi kadar uğraştırıyor.|Günü birleştir~Birkaç işi aynı yola sığdırdın.~z2s2|Ulaşım desteği al~Yol daha az yorucu oldu.~p-1500h1|Ucuz yolu seç~Bütçeyi korurken yoruldun.~h-2m-1
country_public|Sıra numarasının saati|Kamu kurumundaki işlem için sabah erken gelmen önerildi.|Erken git~İşini gördün, uykundan oldun.~h-1z1|Dijital sırayı dene~Yeni yöntemi öğrendin.~z3s1|Başka gün seç~Günün rahatladı, işlem uzadı.~s2m1
country_market|Faturadaki küçük satır|Hizmet bedelinin altında küçük bir ek ücret var.|Açıklama iste~Neye karşılık olduğunu öğrendin.~z2s2|Paket değiştir~Daha sade bir hizmet aldın.~p-900m-1|Aynen devam et~Kolaylık sürdü, toplam büyüdü.~p-1800m1
country_work|İş piyasasının yönü|Bu yıl ilanların çoğu alışık olmadığın alanlara kaymış.|Yeni beceri araştır~Farklı bir yol görmeye başladın.~z3s2|Mesleki etkinliğe katıl~İnsanlarla tanışıp yoruldun.~p-1200m2h-1|Mevcut işe odaklan~Düzenini korudun, seçenekleri dar tuttun.~perf3m-1
country_any|Kira ile mesafe|Daha ucuz yaşam alanı, daha uzun yol anlamına geliyor.|Bütçeyi kıyasla~Zamanı da hesaba kattın.~z3s1|Deneme yolculuğu yap~Rakamların günlük karşılığını gördün.~p-500h-1|Alışkanlığı koru~Düzen bozulmadı, masraf sürüyor.~p-1400m1
country_cross|İki düzen arasında|Önceki çalıştığın ülkenin alışkanlıkları burada aynı işlemiyor.|Yerel düzeni öğren~Kıyas yerine bilgi topladın.~z3s1|Bir tanıdıktan yardım al~Uyum daha kolay oldu.~m2s-2|Eski düzeni savun~Haklılığın işini hızlandırmadı.~m-2s3
country_student|Ek kaynak pazarı|Ders malzemelerinin fiyatı öğrenciler arasında gündem olmuş.|Kaynak paylaş~Hem çalışıp hem tasarruf ettiniz.~a3honor2|İkinci el ara~Aramak zaman aldı.~p-700a2s1|Yeni set al~Kaynakların tam, bütçen dardı.~p-2500a3
country_health|Destek kapsamının sınırı|Tedavinin bazı giderleri için kişisel ödeme gerekiyor.|Kalemleri planla~Önündeki ayları daha net gördün.~z2s2|Bu ay birikimden öde~Takip sürdü, birikim azaldı.~p-2700s-1|Diğer harcamayı kıs~Tedaviye yer açtın, keyif azaldı.~m-3honor1
country_any|Yıllık gider listesi|Ülkendeki yaşam giderlerini ilk kez ayrıntılı topladın.|Planı güncelle~Küçük harcamalar görünür oldu.~z3s1|Bir kolaylığı bırak~Bütçe rahatladı, günlük hayat zorlaştı.~s2m-2|Mevcut düzeni koru~Alışkanlıklarını bütçenle finanse ettin.~p-1800m2
country_public|Ortak hizmet günü|Mahallede kamu hizmetlerini tanıtan bir etkinlik var.|Katıl~Hangi desteğe ulaşabileceğini öğrendin.~z3h-1|Bilgiyi çevrim içi oku~Temel başlıkları anladın.~z2s1|İlgilenme~Günün sana kaldı, bazı seçenekleri kaçırdın.~m1z-1
country_market|Kolaylığın aboneliği|Özel hizmet, işlem kolaylığı için aylık paket öneriyor.|Koşulları karşılaştır~Kolaylığın toplam fiyatını gördün.~z3s1|Bir süre dene~Vakit kazandın, ücret ödedin.~p-1200m2|Paket alma~İşlemleri kendin yürüttün.~s3z1
country_support|Destek bitmeden plan|İşsizlik desteğinin süresi sınırlı olduğunu hatırladın.|Başvuru takvimi kur~Kalan zamanı daha iyi böldün.~z3s2|Kısa beceri çalışması yap~Bir sonraki adım için hazırlandın.~p-1000z3|Düşünmeyi ertele~Bugün rahatladın, kaygı birikti.~m1s3
country_support|Geçici gelirin düzeni|İşsizlik desteği varken bütçeni nasıl kullanacağını düşünüyorsun.|Öncelikleri ayır~Temel giderlere alan açtın.~z2s-1|Küçük moral günü yap~Biraz nefes aldın.~p-800m3|Eski harcamayı sürdür~Alışkanlık devam etti, bütçe daraldı.~p-2000s2
country_support|Yeni iş görüşmesine yol|Bir görüşmeye gitmek için ek ulaşım masrafı gerekiyor.|Yola bütçe ayır~Fırsata hazırlandın.~p-1200z1|Daha ucuz rota kur~Masrafı kıstın, yoruldun.~h-1z2|Önce ayrıntı iste~Belirsizliği azaltıp karar verdin.~z3s1
country_any|Fiyatın yerel dili|Etiketlerdeki birim ve paket bilgileri alıştığından farklı.|Bir kereliğine araştır~Sonraki alışverişler kolaylaştı.~z3s1|Tanıdık ürünü al~Karışıklığı para vererek çözdün.~p-900m1|Acele karar ver~Beklediğinden küçük paketle döndün.~p-600m-2
country_student|Dersle çalışma dengesi|Öğrenim giderlerini karşılamak için zamanını bölmen gerekiyor.|Çalışma planı yap~Derslerini düzene soktun.~a3s3|Daha uygun kaynak seç~Maliyeti düşürüp devam ettin.~p-700a1|Dinlenmeye zaman ayır~Toparlandın, programın biraz sarktı.~h2a-2
country_health|Takip dosyasının taşınması|Başka bir hizmet noktasına geçerken sağlık kayıtlarını topluyorsun.|Kopyaları düzenle~Takip için gerekli bilgiler hazırlandı.~z3s2|Yardım al~Evrak yükünü paylaştın.~p-1400s-2|Son güne bırak~Görüşme öncesi koşturdun.~h-1s4
country_public|Düşük ücret uzun liste|Uygun fiyatlı bir hizmetin bekleme listesi beklediğinden uzun.|Önceden planla~Günlük hayatını sıraya göre ayarladın.~z2s1|Özel kolaylık al~Zamanını masrafla korudun.~p-2600s-2|Sürekli sırayı kontrol et~Liste az değişti, kaygın arttı.~s4m-2
country_market|Farklı sağlayıcılar|Hizmetini değiştirmek daha uygun görünüyor ama koşullar karışık.|Ayrıntıları oku~Fiyatla kapsamı ayırdın.~z3s2|Danışma al~Kararı daha güvenli değerlendirdin.~p-1800z2|Alıştığım yerde kal~Belirsizlik az, bedel daha yüksekti.~p-2200m1
country_work|Başvurunun sunumu|Yerel iş ilanları farklı bir özgeçmiş düzeni bekliyor.|Dosyamı yenile~Deneyimini daha anlaşılır sundun.~z3s1|Uzman yardımı al~Hazırlık kolaylaştı.~p-1600m1|Eskisini kullan~Bazı açıklamaları ayrıca yapmak gerekti.~s3m-1
country_any|Küçük sosyal destek|Yerel dayanışma grubunun ne yaptığını ilk kez öğrendin.|Gönüllü ol~İnsanlarla tanışıp emek verdin.~honor3m2h-1|Küçük katkı yap~Kaynağını paylaşmayı seçtin.~p-1000honor3|Bilgiyi paylaş~Desteğin görünürlüğünü artırdın.~honor2z1
country_cross|Eski katkı dökümünün kopyası|Yabancı çalışma yıllarının belgesi okunaksız gelmiş.|Yeni kopya iste~Kayıtlar daha anlaşılır oldu.~z2s2|Tercüme ettir~Ayrıntıları daha rahat takip ettin.~p-1700z2|Şimdilik bekle~İşlem zihninde yer tuttu.~s3m-1
country_student|Kayıt döneminde sıra|Üniversite işlemleriyle diğer öğrencilerin işleri aynı güne yığılmış.|Erken hazırlan~Bekleyişi daha rahat geçirdin.~a1z2h-1|Belgeleri önceden çoğalt~Tekrar koşmak zorunda kalmadın.~p-500s-1|Son güne bırak~Masraf azdı, telaş fazlaydı.~s4m-2
country_health|Aylık ilaç bütçesi|Takip giderlerini başka harcamalarla aynı gün ödemen gerekiyor.|Bütçeyi böl~Öncelikler daha net göründü.~z3s1|Birikimden karşıla~Düzeni bozmadın.~p-2000s-2|Keyif harcamasını ertele~Tedaviye yer açtın.~m-3honor1
country_any|Resmî işlem molası|İşlem günü beklemek günlük planını bozmuş.|Kitap götür~Bekleyişte bir şey öğrendin.~z3m1|Ek ulaşım masrafı yap~İşleri aynı güne sıkıştırdın.~p-900s-1|Günü iptal et~Dinlendin, dosya bekledi.~h1s2
country_public|Hizmeti ilk kez kullanmak|Daha önce yararlanmadığın destekli bir hizmeti deniyorsun.|Görevliye sor~Sistemi daha iyi anladın.~z2s1|Bir tanıdıkla git~İlk adımı birlikte attınız.~m2h-1|İşlemi ertele~Alışkanlığının dışına çıkmadın.~s1m-1
country_market|Hızlı hizmet farkı|Aynı işlem için hızlı seçenek daha pahalı.|Standart sırayı seç~Paranı koruyup bekledin.~s2z1|Hızlısını al~Günün açıldı, hesabın azaldı.~p-2400m2|Başka sağlayıcı ara~Aramaya zaman ayırdın.~z2h-1
country_work|İlanın eksik şartı|Bir iş ilanında ülkene özgü bir belge şartı açık yazılmamış.|Koşulu sor~Boşa hazırlanmadan bilgi aldın.~z3s1|Belge düzenleme desteği al~Hazırlık masrafıyla uğraşı azalttın.~p-1400s-1|Başka ilan seç~Fırsatı bıraktın, belirsizliği azalttın.~m-1s-1
country_any|Mevsimlik gider|Yaşadığın yerdeki mevsim değişimi bütçene yeni kalem ekliyor.|Önceden hazırla~Masrafı planına yaydın.~z2s1|Daha iyi ekipman al~Konforun arttı.~p-2600h1|Geçici çözüm seç~Masraf azaldı, rahatın da azaldı.~p-700m-1
country_cross|İki yerde kalan alışkanlık|Eski ülkenin giderlerini bugünkü bütçene göre hatırlıyorsun.|Kayıtları karşılaştır~Hatıranın rakamlara uymadığını gördün.~z3m-1|Küçük bir tanıdık tat al~Özlemini hafiflettin.~p-1200m3|Kıyaslamaya ara ver~Bugünkü düzenine döndün.~s-2m1
country_student|Uygun öğrenim imkânı|Ülkendeki öğrenim desteğinin ayrıntılarını yeni fark ettin.|Koşulları araştır~Hangi giderin sana kaldığını öğrendin.~z3a1|Öğrenci grubuna katıl~Bilgiyi paylaşarak ilerledin.~m2a2|Kendi yöntemimi sürdür~Düzenin değişmedi, bazı kolaylıkları kaçırdın.~a1s1
country_health|Takip gününde yorgunluk|Ucuz ulaşım seçeneği tedavi gününü fazla uzatıyor.|Daha rahat git~Masrafla yorgunluk arasında seçim yaptın.~p-1400h2|Erken hazırlan~Günü daha kontrollü böldün.~z2s1|Aynı yolu sürdür~Bütçeyi korudun, yoruldun.~h-2m-1
country_any|Komşuların bütçe tüyosu|Komşular yerel giderleri azaltmanın yollarını anlatıyor.|Birlikte araştır~Söylentiyle bilgiyi ayırdın.~z3m1|Küçük bir öneriyi dene~Ne işe yaradığını gördün.~p-600z2|Kendi düzenimde kal~Alışkanlığını bozmadın.~m1s1
country_public|Kamu duyurusunun dili|Bir hizmet duyurusu anlaşılır olmaktan uzak.|Açıklama iste~Küçük sorular büyük belirsizliği azalttı.~z3s1|Yardımla başvur~İşlem daha az yordu.~p-700s-2|Uğraşmayı bırak~Vakit kazandın, imkânı kullanmadın.~m-1s-1
country_market|Fiyat karşılığı ilgi|Bir hizmette her ek görüşmenin ayrı bedeli var.|Soruları önceden yaz~Aldığın zamanı daha iyi kullandın.~z3s1|Ek görüşme al~Bilgiyi tamamlamak için ödeme yaptın.~p-2100z2|Temel görüşmeyle yetin~Paranı korudun, birkaç soru kaldı.~s2m-1
country_any|Yerel hayata alışmak|Günlük işleri yapış biçimin çevrendekilerden farklı kalıyor.|Merakla öğren~Alışkanlıkların biraz esnedi.~z3m1|Kendi usulümü koru~Tanıdık düzen seni rahatlattı.~m2s1|İkisini birleştir~İşe yarayan küçük bir rutin kurdun.~z2s-1
country_support|Desteğin son haftaları|Geçici desteğin biteceği tarih yaklaşmış.|Temel bütçe hazırla~Sonraki dönemi daha net gördün.~z3s2|Görüşme hazırlığına yatırım yap~Başvuruya daha hazır hissettin.~p-1300z2|Konuyu düşünme~Bugün rahat, yarın belirsiz kaldı.~m1s4
country_work|Yeni alanın yoğunluğu|Ülkendeki iş piyasasında bir alan öne çıkıyor.|Becerilerimi kıyasla~Geçişin ne gerektirdiğini gördün.~z3s1|Tanıtım etkinliğine git~Bilgi ve yeni insanlarla döndün.~p-1100m2h-1|Mevcut işimi geliştir~Alan değiştirmeden güçlenmeye çalıştın.~perf3s2
country_any|Yaşam standardı seçimi|Çevrendeki harcamalara ayak uydurmak bütçeni zorluyor.|Kendi ölçümü belirle~Kıyasın baskısı biraz azaldı.~z2s-2|Bir küçük lüks seç~Her şeye değil bir şeye bütçe ayırdın.~p-1700m3|Çevreme yetişmeye çalış~Görünüm rahat, hesap gergindi.~p-3500s3`,"Ülke koşulları");
