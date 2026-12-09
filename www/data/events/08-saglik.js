// Olay tanımları. Alan açıklamaları: data/README.md
// Kayıt uyumluluğu için mevcut olay başlıklarını (t) değiştirirken dikkat edin.
const DIS = [
  ["zat", LX("Zatürre", "Pneumonia"), 3, 8, 15000, 1],
  ["dia", LX("Diyabet", "Diabetes"), 30, 2, 20000],
  ["tan", LX("Yüksek tansiyon", "High blood pressure"), 40, 2, 12000],
  ["kalp", LX("Kalp hastalığı", "Heart disease"), 45, 4, 60000],
  ["kan", LX("Kanser", "Cancer"), 30, 5, 250000],
  ["dep", LX("Depresyon", "Depression"), 14, 2, 8000],
].map(([id, n, a, sev, c, ac]) => ({ id, n, a, sev, c, ac }));

DIS.push(...[["bobrek","Kronik böbrek hastalığı","Chronic kidney disease",35,4,48000,0.025],["akciger","Akciğer fibrozisi","Pulmonary fibrosis",40,5,76000,0.045],["losemi","Lösemi","Leukemia",12,6,210000,0.06],["kalpyet","Kalp yetmezliği","Heart failure",42,6,125000,0.065],["siroz","Siroz","Cirrhosis",30,6,88000,0.048],["menenjit","Menenjit","Meningitis",8,6,52000,0.045],["astim","Astım","Asthma",5,2,12500,0],["migren","Kronik migren","Chronic migraine",13,2,9000,0],["romatoid","Romatoid artrit","Rheumatoid arthritis",20,3,32000,0],["anemi","Kronik anemi","Chronic anemia",12,2,11000,0],["parkinson","Parkinson hastalığı","Parkinson disease",50,4,65000,0.018],["epilepsi","Epilepsi","Epilepsy",8,3,28000,0]].map(([id,tr,en,a,sev,c,fatality])=>({id,n:LX(tr,en),a,sev,c,fatality,newCondition:true})));

DIS.push(...[
 ["ms","Multipl skleroz",18,2,42000,.008,0,0],
 ["crohn","Crohn hastalığı",16,2,30000,.004,0,0],
 ["lupus","Lupus",16,3,48000,.012,0,0],
 ["hepatit","Kronik hepatit",18,3,36000,.015,3,.18],
 ["lenfoma","Lenfoma",15,4,180000,.035,3,.24],
 ["tuberk","Tüberküloz",10,3,44000,.02,2,.55],
 ["motor","Motor nöron hastalığı",40,4,90000,.055,0,0],
 ["kardiyom","Kardiyomiyopati",25,3,72000,.025,0,0]
].map(([id,n,a,sev,c,fatality,minYears,recovery])=>({id,n,a,sev,c,fatality,minYears,recovery,newCondition:true})));
