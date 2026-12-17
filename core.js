(function(g){
const vlq=n=>{const b=[n&127];while(n>>=7)b.unshift((n&127)|128);return b};
const PROG={piano:0,organ:19,pluck:105,bass:33,strings:48,lead:80};
function midi(tracks,bpm){const PPQ=480,u16=n=>[n>>8&255,n&255],u32=n=>[n>>>24,n>>16&255,n>>8&255,n&255];
const chunk=(id,d)=>[...[...id].map(c=>c.charCodeAt(0)),...u32(d.length),...d];
const mpq=Math.round(6e7/bpm);
let out=chunk('MThd',[0,1,...u16(tracks.length+1),...u16(PPQ)]).concat(chunk('MTrk',[0,255,81,3,mpq>>16&255,mpq>>8&255,mpq&255,0,255,47,0]));
tracks.forEach((t,ci)=>{const c=Math.min(15,ci<9?ci:ci+1),ev=[];
t.notes.forEach(n=>{ev.push([Math.round(n.t*PPQ),1,[0x90|c,n.m,90]],[Math.round((n.t+n.d)*PPQ),0,[0x80|c,n.m,0]])});
ev.sort((a,b)=>a[0]-b[0]||a[1]-b[1]);
let d=[0,0xC0|c,PROG[t.ins]||0],last=0;ev.forEach(([k,,b])=>{d.push(...vlq(k-last),...b);last=k});d.push(0,255,47,0);
out=out.concat(chunk('MTrk',d))});
return Uint8Array.from(out)}
function wav(chs,sr){const n=chs[0].length,c=chs.length,b=new Uint8Array(44+n*c*2),v=new DataView(b.buffer),s=(o,t)=>[...t].forEach((x,i)=>v.setUint8(o+i,x.charCodeAt(0)));
s(0,'RIFF');v.setUint32(4,36+n*c*2,true);s(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,c,true);v.setUint32(24,sr,true);v.setUint32(28,sr*c*2,true);v.setUint16(32,c*2,true);v.setUint16(34,16,true);s(36,'data');v.setUint32(40,n*c*2,true);
let o=44;for(let i=0;i<n;i++)for(let k=0;k<c;k++){const x=Math.max(-1,Math.min(1,chs[k][i]));v.setInt16(o,x<0?x*32768:x*32767,true);o+=2}return b}
g.IV=Object.assign(g.IV||{},{vlq,midi,wav});if(typeof module!='undefined')module.exports=g.IV;
})(typeof window!='undefined'?window:globalThis);
