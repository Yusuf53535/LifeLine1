function entryExam(){
  const nm=EXAMN[S.home]||"Giriş Sınavı";
  if(S.age<18)return modal("Giriş sınavı","Giriş sınavına 18 yaşında girilir.",OK);
  if(S.uni)return modal("Giriş sınavı","Zaten üniversite okuyorsun.",OK);
  if(S.yksYear===S.age)return modal("Giriş sınavı","Bu yıl zaten başvurdun. Yeni sınav gelecek yıl.",OK);
  const sc=cl(Math.round(S.gpa*.45+S.z*.35+S.tyt*.2+rnd(-5,5)));
  S.yksScore=sc;S.yksYear=S.age;apply({m:-3});
  line(nm+" sınavına girdin. Puanın: "+sc+" (-3 mutluluk)",sc>=50?"gold":"bad");
  modal("Giriş sınavı sonuçları",nm+" puanın: "+sc+"\nOkul performansı: "+S.gpa+"%\nZeka: "+S.z,[{t:"Bölüm tercihi yap",sub:"Puanına uygun bölümler",p:1,f:pickDept},{t:"Şimdilik kapat"}]);
  render();
}

function edu(){
  const ab=ABR();
  if(S.age<18)return modal("Eğitim","Üniversite için 18 yaşında olmalısın."+(ab?"":" YKS'ye 18 yaşında girebilirsin."),OK);
  if(S.uni)return modal("Eğitim","Zaten üniversite okuyorsun.",OK);
  if(S.advancedStudy)return academicMenu();
  const took=S.yksYear===S.age,nm=EXAMN[S.home]||"Giriş Sınavı";
  const b=[{t:ab?"Giriş sınavına gir":"YKS'ye gir",sub:took?"Bu yıl girdin":ab?nm+" · Yılda bir kez":"Yılda bir kez · Puan hazırlığına bağlı",f:yksExam},
    {t:ab?"Giriş sınavına hazırlan":"YKS'ye hazırlan",sub:ab?"Hazırlık "+S.tyt+"%":"TYT "+S.tyt+"% · AYT "+S.ayt+"%",f:prepYks}];
  if(took)b.push({t:"Bölüm tercihi yap",sub:(ab?"Sınav puanın: ":"YKS puanın: ")+S.yksScore,f:pickDept});
  if(academicDegrees().length)b.push({t:"Diplomalar ve lisansüstü eğitim",sub:"Yüksek lisans ve doktora",f:academicMenu});
  b.push(...OK);
  modal("Eğitim",S.yksScore==null?(ab?"Üniversiteye girmek için önce giriş sınavına girmelisin.":"Üniversiteye girmek için önce YKS'ye girmelisin."):(ab?"Son sınav puanın: ":"Son YKS puanın: ")+S.yksScore+(took?"":" (eski sınav, tercih için yeniden girmelisin)"),b);
}
