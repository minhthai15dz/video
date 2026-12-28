function veKhung(frame, fps=24) {
 if(!Number.isFinite(frame)||!Number.isFinite(fps)||fps<=0)throw Error('Khung hình không hợp lệ');
 return veKB(Math.max(0,Math.floor(frame))/fps);
}

function ganPhuDe(nhip) {
 if(!Array.isArray(nhip))return;
 const aligned=[];
 for(const event of TL_.noi){
  const groups=nhip[event.i];
  if(!groups||!groups.length)continue;
  const next=TL_.noi.find(n=>n.t>event.t);
  const limit=next?next.t:TL_.T;
  for(const group of groups){
   const t0=Math.max(event.t,event.t+group.t0),t1=Math.min(limit,event.t+group.t1);
   if(t1>t0)aligned.push({...group,t0,t1,can:1});
  }
 }
 TL_.phude=TL_.phude.filter(p=>!(nhip[p.i]&&nhip[p.i].length)).concat(aligned).sort((a,b)=>a.t0-b.t0);
 return TL_.phude;
}

