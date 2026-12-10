
const $=id=>document.getElementById(id);
const R=a=>a[Math.floor(Math.random()*a.length)];
const rnd=(a,b)=>Math.floor(Math.random()*(b-a+1))+a;
const cl=v=>Math.max(0,Math.min(100,Math.round(v)));
const CTR={"Türkiye":{c:"₺",r:1},"ABD":{c:"$",r:42},"Almanya":{c:"€",r:48},"İngiltere":{c:"£",r:56},"Japonya":{c:"¥",r:.28},"BAE":{c:"AED",r:11.4}};
const LOC=()=>(S&&S.loc)||{city:S?S.city:"",ctry:(S&&S.home)||"Türkiye"};
const TL=n=>{const c=CTR[LOC().ctry]||CTR["Türkiye"],v=n/c.r;return v.toLocaleString(LANG==="en"?"en-US":"tr-TR",{maximumFractionDigits:Math.abs(v)>=1000?0:2})+" "+c.c};
const ST=[["h","Sağlık","#d1495b"],["m","Mutluluk","#edae49"],["z","Zeka","#0f8b8d"],["g","Görünüm","#7b6cd9"]];
const MALE=["Ahmet","Mehmet","Mustafa","Ali","Hüseyin","Hasan","İbrahim","İsmail","Yusuf","Murat","Emre","Can","Burak","Kerem","Deniz","Oğuz","Eren","Furkan","Berk","Arda","Kaan","Mert","Onur","Serkan","Tolga","Volkan","Barış","Cem","Ege","Emir","Enes","Efe","Hakan","Halil","Kadir","Metin","Ozan","Selim","Semih","Tuna","Uğur","Umut","Yiğit","Alperen","Bora","Çağan","Doruk","Gökhan","Koray","Levent","Okan","Orhan","Rüzgar","Sinan","Taner","Utku","Yasin","Zafer","Batuhan","Mete","Caner","Erdem"],FEM=["Ayşe","Fatma","Hatice","Elif","Zeynep","Defne","Merve","Ece","Selin","Deniz","Esra","Büşra","Gamze","Gizem","Pınar","Seda","Sibel","Tuğba","Yağmur","Zehra","Aslı","Aylin","Bengü","Burcu","Cansu","Derya","Dilara","Duygu","Ebru","Ezgi","Fidan","Gül","Hande","İpek","Kübra","Melis","Melek","Nazlı","Naz","Nehir","Özge","Pelin","Rabia","Sena","Sude","Şule","Tuana","Yaren","Yasemin","Beren","Ceren","Damla","Eylül","Irmak","İrem","Lale","Nisa","Ada","Asya","Azra"];
const SUR=["Yılmaz","Kaya","Demir","Çelik","Şahin","Aydın","Öztürk","Arslan","Yıldız","Yıldırım","Özdemir","Aksoy","Aslan","Doğan","Kılıç","Çetin","Kara","Koç","Kurt","Özkan","Şimşek","Polat","Erdoğan","Güneş","Aktaş","Korkmaz","Çakır","Bulut","Tekin","Taş","Ünal","Güler","Acar","Avcı","Bozkurt","Özer","Kaplan","Karaca","Yavuz","Turan","Duman","Erdem","Coşkun","Sönmez","Uçar","Bayrak","Tunç","Akın","Yalçın","Başaran","Eren","Işık","Keskin","Sarı","Toprak","Altun","Gündüz","Bayram","Karahan","Yaman"];
const CITY=["İstanbul","Ankara","İzmir","Bursa","Trabzon","Gaziantep","Konya","Antalya","Mardin"];
