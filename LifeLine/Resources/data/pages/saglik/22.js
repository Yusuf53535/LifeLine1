function dTreat(){
  const L1=(S.dis||[]).filter(x=>!x.t&&!dget(x.id).ac);
  if(!L1.length)return modal(LX("Hastane","Hospital"),LX("Tedavi gereken kronik bir hastalığın yok.","You have no chronic illness that needs treatment."),OK);
  modal(LX("Hastane","Hospital"),LX("Hangi hastalık için tedavi olacaksın?","Which illness will you get treated for?"),L1.map(x=>{const d=dget(x.id),c=Math.round(d.c*CF());
    return{t:d.n,sub:TL(c),f:()=>{if(S.p<c){line(LX("Tedavi için yeterli paran yok.","You can't afford the treatment."),"bad");return}S.p-=c;x.t=1;apply({h:3});line(d.n+LX(" için tedaviye başladın."," – you started treatment.")+" (-"+TL(c)+")","good");render()}}}).concat(OK));
}
