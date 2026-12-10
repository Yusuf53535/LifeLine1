function edu(){
  if(S.age<18)return modal("Eğitim","Üniversite için 18 yaşında olmalısın.",OK);
  if(S.uni)return modal("Eğitim","Zaten üniversite okuyorsun.",OK);
  modal("Eğitim","Üniversite 4 yıl sürer, bu sürede tam zamanlı çalışamazsın.",[{t:"Üniversiteye başla",sub:"-5.000 ₺",f:()=>{
    if(S.p<5000){line("Kayıt için yeterli paran yok.","bad");return}
    S.p-=5000;S.uni=true;S.uniEnd=S.age+4;if(S.job&&!S.job.part)S.job=null;line("Üniversiteye kayıt oldun.","gold");render();pickDept()}},...OK]);
}
