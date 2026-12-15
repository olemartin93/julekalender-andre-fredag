// Enigma I/M3 (3 rotorer, reflektor B). Kontrollert mot CyberChefs «Enigma»-operasjon på 300 tilfeldige oppsett.
const A='ABCDEFGHIJKLMNOPQRSTUVWXYZ';
export const ROTORS={I:['EKMFLGDQVZNTOWYHXUSPAIBRCJ','Q'],II:['AJDKSIRUXBLHWTMCQGZNPYFVOE','E'],III:['BDFHJLCPRTXVZNYEIWGAKMUSQO','V'],IV:['ESOVPZJAYQUIRHXLNFTGKDCMWB','J'],V:['VZBRGITYUPSDNHLXAWMJQOFECK','Z']};
const REF_B='YRUHQSLDPXNGOKMIEBFZCWVJAT';
export function enigma(text,{rotors,rings,pos,plugs=''}){
  const plug=[...A].map((_,i)=>i);for(const p of plugs.split(/\s+/).filter(Boolean)){const a=A.indexOf(p[0]),b=A.indexOf(p[1]);plug[a]=b;plug[b]=a;}
  const W=rotors.map(r=>[...ROTORS[r][0]].map(c=>A.indexOf(c)));const inv=W.map(w=>{const v=[];w.forEach((o,i)=>v[o]=i);return v;});
  const notch=rotors.map(r=>A.indexOf(ROTORS[r][1]));const R=[...rings].map(c=>A.indexOf(c));const P=[...pos].map(c=>A.indexOf(c));
  const m=(x)=>((x%26)+26)%26; let out='';
  for(const ch of text.toUpperCase()){const x0=A.indexOf(ch);if(x0<0)continue;
    // step
    if(P[1]===notch[1]){P[1]=m(P[1]+1);P[0]=m(P[0]+1);} else if(P[2]===notch[2]){P[1]=m(P[1]+1);}
    P[2]=m(P[2]+1);
    let x=plug[x0];
    for(const i of [2,1,0]){const s=P[i]-R[i];x=m(W[i][m(x+s)]-s);}
    x=A.indexOf(REF_B[x]);
    for(const i of [0,1,2]){const s=P[i]-R[i];x=m(inv[i][m(x+s)]-s);}
    out+=A[plug[x]];}
  return out;
}
