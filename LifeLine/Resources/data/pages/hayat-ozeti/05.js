function die(c){
  S.dead=true;S.cause=c;
  const nm=S.name.split(" ")[0];
  line(c+" "+nm+" "+S.age+" yaşında hayatını kaybetti.","bad");
  modal("Hayatın sona erdi",`${S.name}, ${S.age} yaşında vefat etti. Son durum: ${TL(S.p)}, sağlık ${S.h}, mutluluk ${S.m}, zeka ${S.z}${S.job?", mesleği "+S.job.n:""}.`,deathBtns());
}
