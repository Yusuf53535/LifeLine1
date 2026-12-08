// Dikey soy ağacı: aile kolları, kuşaklar ve mevcut karakter.
function familyTreeSurname(people,fallback){const person=people.find(p=>p&&p.n);return person?person.n.split(" ").slice(1).join(" ")||fallback:fallback}
function familyTreeCard(person,tag,highlight){
  const age=Number.isFinite(person.age)?person.age:Number.isFinite(person.pa)?person.pa:null;
  const face=pface({f:person.f,pa:age===null?30:age,dead:false});
  return '<article class="family-person '+(highlight?'family-person-self ':'')+(person.dead?'family-person-dead':'')+'"><span class="family-person-face">'+face+'</span><span class="family-person-info"><b>'+esc(person.n)+'</b><small><span aria-hidden="true">♡</span> '+esc(tag||person.role||"Aile üyesi")+'</small>'+(person.job?'<small><span aria-hidden="true">▣</span> '+esc(person.job)+'</small>':'')+(age!==null?'<small><span aria-hidden="true">▦</span> '+age+' yaşında'+(person.dead?' · Vefat etti':'')+'</small>':person.dead?'<small>Vefat etti</small>':'') +(person.familyLife?'<small>'+esc([person.familyLife.job,person.familyLife.city,person.familyLife.romance].filter(Boolean).join(' · '))+'</small>':'')+(person.trait?'<small class="family-trait">'+esc(person.trait)+'</small>':'')+'</span></article>';
}
function familyTreeConnector(split){return '<div class="family-connector '+(split?'family-connector-fork':'')+'" aria-hidden="true"><i></i><span></span></div>'}
const familyTreeTheme=`<style>
#pg[data-page-title="SOY AĞACI"] .oh h2{color:#e4a650;letter-spacing:1px}
.family-tree-vertical{--family-line:#80613e;--family-border:#38312b;--family-muted:#aaa8af;color:#f2ece3;padding:6px 0 28px}
.family-tree-vertical .family-person{background:linear-gradient(145deg,#262322,#1b1b1e);border-radius:14px;min-height:74px;box-sizing:border-box}
.family-tree-vertical .family-person-face{background:#31271e;border-color:#785937}
.family-tree-vertical .family-person-info small>span{color:#d5a569}
.family-tree-vertical h3{color:#d5a569;line-height:1.4;overflow-wrap:anywhere}
.family-tree-vertical .family-side h3::before,.family-tree-vertical .family-side h3::after{background:var(--family-line);opacity:.55}
.family-tree-vertical .family-connector span{background:#d5a569}
.family-tree-vertical .family-person-self{border-color:#c08e54;background:linear-gradient(145deg,#3b2d20,#242023);box-shadow:0 5px 18px #0005}
.family-tree-vertical .family-person-self .family-person-face{border-color:#e4a650;box-shadow:none}
.family-tree-vertical .family-person-self b{color:#f1c28b}
.family-tree-vertical .family-person-dead{background:#1b1b1e}
.family-tree-vertical .family-person-dead .family-person-info small:last-child{color:#aaa8af}
.family-tree-vertical .family-tree-pair>.family-person:only-child{width:min(245px,85%)}
.family-tree-vertical .family-siblings{margin:0 0 16px}

.family-tree-vertical{padding:14px 0 30px}
.family-tree-vertical .family-grandparents,.family-tree-vertical .family-tree-pair{gap:10px}
.family-tree-vertical .family-side{padding:8px;box-sizing:border-box;border:1px solid #342b24;border-radius:18px;background:#171617}
.family-tree-vertical .family-side h3{flex-direction:column;gap:4px;margin:2px 0 4px;letter-spacing:.55px}
.family-tree-vertical .family-side h3::before,.family-tree-vertical .family-side h3::after{display:none}
.family-tree-vertical .family-side-label{color:#b9b0a5;font-size:9px;font-weight:500;letter-spacing:0;text-transform:none}
.family-tree-vertical .family-person{gap:8px;min-height:66px;padding:9px 8px;background:linear-gradient(150deg,#292422,#1b1a1d)}
.family-tree-vertical .family-person-face{width:34px;height:34px;font-size:23px}
.family-tree-vertical .family-person-info b{font-size:12px}
.family-tree-vertical .family-person-info small{margin-top:3px}
.family-tree-vertical .family-generation-label{margin:0 0 8px;text-align:center;font-size:10px;letter-spacing:.8px;text-transform:uppercase}
.family-tree-vertical .family-person-self{width:min(290px,94%);min-height:84px;padding:12px;background:linear-gradient(135deg,#493520,#241e20);border-color:#d6a260}
.family-tree-vertical .family-person-self .family-person-face{width:44px;height:44px;font-size:28px}
.family-tree-vertical .family-person-self b{font-size:15px}
@media(max-width:360px){
 .family-tree-vertical .family-side{padding:5px}
 .family-tree-vertical .family-person{padding:7px 5px;gap:5px}
 .family-tree-vertical .family-person-face{width:28px;height:28px;font-size:19px}
}

.family-tree-vertical .family-couple{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;position:relative}
.family-tree-vertical .family-couple::before{content:"";position:absolute;left:50%;top:50%;width:14px;height:1px;transform:translateX(-50%);background:var(--family-line)}
.family-tree-vertical .family-couple>.family-person{width:auto;min-width:0}
.family-tree-vertical .family-person-info .family-trait{color:#f1c28b}
</style>`;
treeHtml=function(){
  const ancestors=S.anc||[],current={me:{n:S.name,f:S.f,age:S.age,dead:S.dead,trait:lifePersonality(S),job:S.job?S.job.n:""},spouse:S.partner?{n:S.partner.n,f:pfOf(S.partner),married:S.married,age:typeof relationshipAge==="function"?relationshipAge(S.partner):null}:null,sibs:(S.people||[]).filter(p=>/kardeş/.test(p.role)).map(familyLifeTreeNode),kids:(S.people||[]).filter(p=>p.role==="Oğul"||p.role==="Kız").map(familyLifeTreeNode)};
  const generations=[...ancestors,current],parents=ancestors.length?ancestors[0].parents||[]:(S.people||[]).filter(p=>p.role==="Anne"||p.role==="Baba").map(familyLifeTreeNode),grandparents=ancestors.length?ancestors[0].gp||[]:gpNodes();
  let html=familyTreeTheme+'<div class="family-tree-vertical">';
  if(grandparents.length){
    const sides=[grandparents.slice(0,2),grandparents.slice(2)];
    html+='<div class="family-grandparents">'+sides.map((side,index)=>'<section class="family-side"><h3>'+esc(familyTreeSurname(side,index?'Anne tarafı':'Baba tarafı'))+' ailesi<span class="family-side-label">'+(index?'Anne tarafı':'Baba tarafı')+'</span></h3>'+side.map(p=>familyTreeCard(p)).join('')+'</section>').join('')+'</div>';
    html+=familyTreeConnector(true);
  }
  if(parents.length){
    const ordered=parents.slice().sort((a,b)=>(a.role==='Baba'?-1:a.role==='Anne'?1:0)-(b.role==='Baba'?-1:b.role==='Anne'?1:0));
    html+='<h3 class="family-generation-label">Ebeveynler</h3><div class="family-tree-pair">'+ordered.map(p=>familyTreeCard(p)).join('')+'</div>'+familyTreeConnector(true);
  }
  generations.forEach((generation,index)=>{
    const isCurrent=index===generations.length-1;
    if(generation.sibs&&generation.sibs.length)html+='<section class="family-siblings"><h3>Kardeşler</h3><div class="family-tree-pair">'+generation.sibs.map(p=>familyTreeCard(p)).join('')+'</div></section>';
    const characterCard=familyTreeCard({...generation.me,dead:isCurrent?generation.me.dead:true},isCurrent?'Sen':'Önceki karakterin',isCurrent);
    html+=generation.spouse
      ?'<div class="family-couple">'+characterCard+familyTreeCard(generation.spouse,generation.spouse.married?'Eşin':'Sevgilin')+'</div>'
      :'<div class="family-tree-center">'+characterCard+'</div>';
    const next=generations[index+1],children=(generation.kids||[]).filter(p=>!next||p.n!==next.me.n);
    if(children.length)html+=familyTreeConnector(false)+'<section class="family-children"><h3>Çocuklar</h3><div class="family-tree-pair">'+children.map(p=>familyTreeCard(p)).join('')+'</div></section>';
    if(next)html+=familyTreeConnector(false);
  });
  return html+'</div>';
};

// A stable title based on the life the player actually lived.
const lifePersonalityGroups=[
 [life=>life.job?.president||life.presidency?.termEnd,
  "Kurdele Kesme Uzmanı|Vaat Deposu Bekçisi|Bütçe Açığı Şairi|Anketle Uyanan|Komisyon Koleksiyoncusu|Makam Koltuğu Müdavimi|Vergi Takvimi Sevdalısı|Kriz Bülteni Yazarı|Basın Odası Sakini|İhale Takvimi Cambazı|Tutanak İmparatoru|Yarım Proje Açılışçısı|Grafik Makyajcısı|Protokol Meraklısı|Rapor Rafı Koruyucusu|Tasarruf Töreni Mimarı|Hazine Nabzı Ölçer|Toplantı Erteleme Ustası|Süslü Dosya Diplomatı|Gündemi Mesaiye Bırakan"],
 [life=>life.job?.coach,
  "Yedek Kulübesi Filozofu|Boş Vitrin Bekçisi|Kadro Tahtası Düşünürü|Düdüğün Son Sahibi|Maç Sonu Bahane Uzmanı|Yönetim Toplantısı Gazisi|Deplasman Oteli Dedektifi|Skor Tabelası Tamircisi|Gol Sevinci Yönetmeni|Korner Bayrağı Danışmanı|Soyunma Odası Psikoloğu|Taktik Defteri Nöbetçisi|Fikstürle Kavgalı|Prim Bordrosu Şüphelisi|Maskotun Menajeri|Duran Top Tarihçisi|Devre Arası Vaizi|Üç Puanın Peşinde|Çim Bütçesi Muhafızı|Forma Laneti Araştırmacısı"],
 [life=>life.job?.sport||Object.keys(life.retiredSports||{}).length,
  "Kramponla Doğan|Buz Paketi Müdavimi|Isınma Şampiyonu|Soyunma Dolabı Sakini|Yedek Forma Koleksiyoncusu|Son Düdük Sprinteri|Kondisyon Testi Hayaleti|Maaş Günü Nöbetçisi|Su Şişesi Patatesi|Sakatlık Raporu Gazisi|Gıcırdayan Ayakkabı|Deplasman Bavulu|Saha Kenarı Maratoncusu|Skor Panosu Muhasebecisi|İdman Yeleği Müdavimi|Sezon Sonu Göçmeni|Prim Peşinde Koşan|Otobüste Uyuyan Yıldız|Forma Numarası Mirasçısı|Kronometreyle Yaşlanan"],
 [life=>life.biz,
  "Fiş Rulosu Baronu|Tedarikçi Pazarlığı Ustası|Yazar Kasa Nöbetçisi|Kâr Marjı Şüphelisi|Kira Günü Kaçağı|Faturayla Kavgalı|Tabela Açılışçısı|Stok Sayımı Filozofu|Depo Anahtarı Bekçisi|Müşteri Yorumları Müdavimi|Zam Listesi Şairi|Vergi Dairesi Misafiri|İndirim Etiketi Cambazı|Toptancı Çayı Uzmanı|Bozuk Para Toplayıcısı|Maliyet Tablosu Kâhini|Personel Çizelgesi Koleksiyoncusu|Kepenk Açma Gazisi|Defter Borcu Tarihçisi|Nakit Akışı Nöbetçisi"],
 [life=>life.jail>0||life.honor<35,
  "Vicdanı Mesai Dışında|Özür Dilekçesi Müdavimi|Kötü Fikir Danışmanı|Mazeretler Müdürü|Güven Kredisi Bitmiş|Kırmızı Bayrak Koleksiyoncusu|Plan B’ye Mahkûm|Aile Grubunda Sessize Alınmış|Sözünün Vade Tarihi Geçmiş|Tutarsızlık Ustası|Kayıp Sorumluluk Dedektifi|İkinci Şans Müdavimi|Yanlış Kararın Gönüllüsü|Bahane Arşivcisi|Hesap Verme Kaçağı|Pişmanlık Defteri Yazarı|Gölgesine Bile Borçlu|Kötü Örnek Kurulu Üyesi|Sözlerini Geri Çağıran|Vicdanı Bakımda"],
 [life=>life.p<0,
  "Eksi Bakiye Aristokratı|Bozuklukla Servet Kuran|Faiz Takvimi Tutkunu|Kart Ekstresi Şairi|Çay Hesabı Stratejisti|Son Taksit Efsanesi|Maaş Gelmeden Harcayan|Cüzdanında Yankı Var|Bütçe Mezarlığı Bekçisi|Kuruş Parkuru Şampiyonu|Kırık Kumbara Filozofu|Taksit Arkeoloğu|Kredi Bildirimi Müdavimi|Faizle Yaşlanan|Kira Gününün Düşmanı|Ay Sonu Kâhini|Banka Mesajı Koleksiyoncusu|Hesap Makinesi Yorgunu|Bütçesi İzinli|Kumbaradan Avans Alan"],
 [life=>life.p>=3000000,
  "Kumbara Milyoneri|Faiz Kahvaltıcısı|Tapu Dosyası Müdavimi|Virgül Saymayı Seven|Kasası Kalabalık|Banka Koltuğu Eskiten|Portföyle Uyuyan|Bütçe Defteri Baroneti|Pahalı Fiş Koleksiyoncusu|Kasa Şifresi Filozofu|Kâr Tablosu Bekçisi|Hisse Panosu Seyircisi|Hesap Özeti Şampiyonu|Lüks Alışveriş Mazlumuydu|Kasada Ağır Çeken|Varlık Envanteri Yazarı|Tapu Harcı Gazisi|Parayı Sayarken Yaşlanan|Bozukluğu Yatırıma Bağlayan|Nakit Akışı Romantiği"],
 [life=>life.honor>=65,
  "İade Fişi Kahramanı|Güvenilir Komşu|Apartman Kasası Koruyucusu|Kayıp Cüzdan Kurdu|Doğruyu Söyleme Müdavimi|Vicdanı Fazla Mesai Yapan|Hesabı Açık Tutan|Başkasının Hakkını Yazan|Şikâyet Kutusu Arabulucusu|Borç Defterine Sadık|Emanet Anahtar Bekçisi|Sessiz İyilikçi|Mahallenin Son Tanığı|Adil Sıra Muhafızı|Teşekkür Notu Biriktiren|Övgüyü Paylaştıran|Sözünün Makbuzu Olan|Kavga Ayırma Gönüllüsü|Güveni Faize Koyan|Emeğin Avukatı"],
 [life=>(life.people||[]).filter(p=>p.role==="Oğul"||p.role==="Kız").length>=2,
  "Aile Grubu Moderatörü|Bebek Bezi Gazisi|Pazar Kahvaltısı Mareşali|Koltuk Kumandası Arabulucusu|Oyuncak Enkazı Uzmanı|Uyku Borcu Koleksiyoncusu|Ev Ödevi Denetçisi|Çocuk Koltuğu Ustası|Doğum Günü Takvimi Bekçisi|Evden Çıkış Komitesi Başkanı|Son Kurabiye Hakemi|Aile Albümü Arşivcisi|Gece Nöbeti Müdavimi|Beslenme Çantası Filozofu|Kardeş Kavgaları Hakemi|Kaybolan Çorap Sorumlusu|Çocukça Pazarlık Uzmanı|Bayram Harçlığı Bakanı|Aile Mesaisi Şampiyonu|Salon Tabanı Oyuncak Mayıncısı"],
 [()=>true,
  "Sessizce Yaşlandı|Uzaktan Kumanda Dedektifi|Son Çayı Bekleyen|Mahallenin Çay Müdavimi|Asansör Komşusu|Oturma Odası Filozofu|Yanlış Kata İnen|Geç Kalmaya Erken Başlayan|Çorap Eşleştirme Gazisi|Dolapta Kahve Arayan|Kendine Mesaj Atan|Takvim Yaprağı Biriktiren|Kahvaltıyı Toplantıya Çeviren|Pencere Düeti Ustası|Gündelik Hayat Müdavimi|Markette Fiş Bekçisi|Komşu Zili Şüphelisi|Yarım Kalan Liste Yazarı|Çay Molası Savunucusu|Son Lokma Diplomatı"]
];
function lifePersonality(life){
 if(life.age<18)return "";
 const titles=lifePersonalityGroups.find(([matches])=>matches(life))[1].split("|");
 const seed=[...String(life.name||"")].reduce((hash,char)=>(Math.imul(hash,31)+char.codePointAt(0))>>>0,0);
 const title=titles[seed%titles.length];
 const footnotes=["(kendi beyanı)","(aile itiraz ediyor)","(kanıtlar tartışmalı)","(deneme sürümü)","(alkış isteğe bağlı)","(tutanakta yazıyor)","(itiraz süresi doldu)"];
 return title+" "+footnotes[Math.floor(seed/titles.length)%footnotes.length];
}
const genRecBeforePersonality=genRec;
genRec=function(){
 const record=genRecBeforePersonality();
 record.me.trait=lifePersonality(S);
 return record;
};

function familyLifeTreeNode(person){
 const node=nodeOf(person);
 if(person.familyLife)node.familyLife={...person.familyLife};
 return node;
}
const genRecBeforeFamilyProfiles=genRec;
genRec=function(){
 const record=genRecBeforeFamilyProfiles();
 for(const [key,filter] of [["sibs",p=>/kardeş/.test(p.role)],["kids",p=>p.role==="Oğul"||p.role==="Kız"]]){
  record[key]=(S.people||[]).filter(filter).map(familyLifeTreeNode);
 }
 return record;
};

const renderBeforeLifeSubtitle=render;
render=function(){
 const result=renderBeforeLifeSubtitle();
 const trait=S?lifePersonality(S):"",meta=$("meta");
 if(meta&&trait){const subtitle=document.createElement("span");subtitle.style.display="block";subtitle.textContent=trait;meta.appendChild(subtitle)}
 return result;
};
