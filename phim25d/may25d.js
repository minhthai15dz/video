const PHIM25D={fps:24,renderer:'WebGL 2.5D'};
const phong25=veCanh, camera25=mayQuay, doc25=docKB;
docKB=function(s,o={}){
 const fx=s.match(/^\s*HIỆU ỨNG\s*:\s*(.+)$/im);
 const kb=doc25(s.replace(/^\s*HIỆU ỨNG\s*:.*$/gim,''),o);
 kb.hieuUng25=fx?fx[1].toLowerCase():'bụi';return kb;
};
mayQuay=function(s,c,D,P,t){
 const cam=camera25(s,c,D,P,t),u=Math.max(0,Math.min(1,(t-s.t0)/Math.max(.1,s.t1-s.t0))),ease=u*u*(3-2*u);
 return {...cam,x:cam.x+.09*(ease-.5),z:cam.z+.08*ease};
};
veCanh=function(S,g,cam,people,t,o={}){
 phong25(S,g,cam,[],t,{...o,giu:undefined});
 const N=KN.N,fixed={x:0,y:1.35,z:0,f:1500,hor:975};
 for(const n of [...people].sort((a,b)=>b.d.vt[2]-a.d.vt[2])){
  const pos=n.d.vt,anchor=pj(cam,pos),ratio=anchor[2]/500;
  if(ratio<=0)continue;
  const base=pj(cam,[pos[0],0,pos[2]]);
  if(!n.khongBong){g.save();g.fillStyle='rgba(5,5,20,.30)';g.beginPath();
  g.ellipse(base[0],base[1],Math.max(1,anchor[2]*.29*n.d.sc),Math.max(1,anchor[2]*.055),0,0,Math.PI*2);g.fill();g.restore();}
  N.anh(N.tS,n.ao||aoCua(n.vai));
  const image=N.ve(fixed,{...n.d,vt:[0,0,3]},n.mat(),{vien:6,khongBaLo:n.balo?0:1,vai:VAI[n.vai]||VAI.nam,non:n.non,MS:[1,1,1],MB:[.92,.93,1],RIM:[.9,.8,.7]});
  g.drawImage(image,anchor[0]-W*.5*ratio,anchor[1]-1650*ratio,W*ratio,H*ratio);
  if(n.do&&!n.d.hc)veCam(S,g,cam,n,{...BUOI[S.b]},o);
 }
 const fx=KB_.hieuUng25||'bụi';
 if(/bụi/.test(fx))HAT.bui(g,cam,t);
 if(/sương/.test(fx))HAT.suong(g,cam,t);
 if(/đèn chớp/.test(fx)){
  const beat=(t%5+5)%5,strength=beat>3.9&&beat<4.2?.26*(.5+.5*Math.sin(t*44)):0;
  g.save();g.fillStyle='rgba(7,9,22,'+strength+')';g.fillRect(0,0,W,H);g.restore();
 }
};

