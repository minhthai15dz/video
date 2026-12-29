(()=>{
 const role=(id,ten,base,more)=>VAI[id]={...VAI[base],id,ten,goi:[ten.toLowerCase(),id],...more};
 role('ck_em','Người em Cây khế','trai_ngheo',{ao:['#518778','#315951'],quan:['#544735','#302d2c'],giong:'Hải Đăng'});
 role('ck_vo','Vợ người em','co_tam',{ao:['#c97779','#824c63'],quan:['#394b68','#25344b'],giong:'Ngọc Linh'});
 role('ck_anh','Người anh Cây khế','phu_ong',{ao:['#874f94','#55375e'],giong:'Quốc Tuấn'});
 role('ck_chim','Chim thần','yeu_quai',{ckBird:1,sc:1.05,giong:'Thiện Minh'});
 const poses={
  'hái khế':u=>({P:[.24,.70+.09*Math.sin(u*2.7),.26,.9,-.5,0],T:[-.15,.22,.34,-.9,-.5,0],dau:[-.12,0,0]}),
  'may túi':u=>({T:[-.13,.22,.34,-.9,-.5,0],P:[.13+.055*Math.sin(u*7),.24+.045*Math.cos(u*7),.34,.9,-.5,0],than:[.12,0,0],dau:[.28,0,0],hc:1}),
  'nhặt vàng':u=>({P:[.20,.10+.19*(.5+.5*Math.sin(u*3)),.39,.9,-.5,0],T:[-.14,.15,.31,-.9,-.5,0],than:[.3,0,0],dau:[.25,0,0],hc:1}),
  'nhét vàng':u=>({P:[.15,.16+.15*(.5+.5*Math.cos(u*4)),.35,.9,-.5,0],T:[-.14,.15,.30,-.9,-.5,0],than:[.16,0,0],dau:[.2,0,0],hc:1}),
  'trút vàng':u=>({P:[.25,.28,.28,.9,-.5,.5],T:[-.15,.32,.32,-.9,-.5,.5],than:[.19,0,.08*Math.sin(u*4)],dau:[.2,0,0],hc:1}),
  'cưỡi chim':u=>({hong:.40,bT:[-.17,.11,.25,1.15],bP:[.17,.11,.25,1.15],T:[-.18,.28,.33,-.9,-.5,0],P:[.18,.28,.33,.9,-.5,0],than:[.10,0,.025*Math.sin(u*3)]}),
  'tưới cây':u=>({P:[.24,.18,.42,.9,-.5,.5],T:[-.14,.19,.30,-.9,-.5,0],than:[.2,0,0],dau:[.2,0,0]}),
  'vỗ cánh':()=>({}), 'ăn khế':()=>({}), 'chao cánh':()=>({})
 };
 Object.assign(CUCHI,poses);
 const held=docCam;
 docCam=function(text){return poses[text]||text==='chống nạnh'?null:held(text);};
 NET.push(['ngac',['sửng sốt']],['buon',['ngượng ngùng']],['vua',['tham lam']],['lanh',['quyết tâm']]);
 vat('ck_khe','quả khế',['khế vàng','trái khế'],'mot',L=>{
  for(let i=0;i<5;i++){const a=i*Math.PI*2/5;L.mem(Math.cos(a)*.033,.07,Math.sin(a)*.033,.026,.10,.026,'#e5c642',0,1);}
  L.ong([0,.16,0],[.015,.20,0],.008,.004,'#59854a');
 });
 const bag=(large,full)=>(L)=>{
  L.mem(0,.06,0,large?.23:.12,large?.28:.16,large?.16:.09,'#b79165',0,1);
  L.ong([-.075,.18,0],[0,.30,0],.012,.012,'#745238');
  L.ong([0,.30,0],[.075,.18,0],.012,.012,'#745238');
  if(full)for(let i=0;i<7;i++)L.hop(-.09+(i%3)*.065,.13+Math.floor(i/3)*.04,-.055,.0+(i%3)*.065,.17+Math.floor(i/3)*.04,.04,'#edbd43');
 };
 vat('ck_tui3','túi ba gang',['túi nhỏ'],'xach',bag(false,false));
 vat('ck_tuilon','túi lớn',['túi nhiều ngăn'],'xach',bag(true,true));
 vat('ck_va','thỏi vàng',['vàng','cục vàng'],'mot',L=>{L.hop(-.08,0,-.045,.08,.07,.045,'#edbd43');L.hop(-.055,.07,-.032,.055,.10,.032,'#ffe18b');});
 vat('ck_tuivang','túi vàng',['túi đầy vàng'],'hai',bag(false,true));
 const star=(L,x,y,z,s)=>{for(let i=0;i<5;i++){const a=i*Math.PI*2/5;L.mem(x+Math.cos(a)*s*.32,y,z+Math.sin(a)*s*.32,s*.24,s,s*.24,'#e4c54b',0,1);}};
 const garden=KHO.nha_tranh;
 KHO.ck_vuon={...garden,ten:'Vườn khế',thu:['ck_em',-.40,2.5,0],dung(L,b){
  garden.dung(L,b);
  cayTan(L,1.05,4.2,{h:2.25,r:1.4,k:6,n:20,s:352});
  for(let i=0;i<17;i++){const a=i*2.399,x=1.05+Math.cos(a)*(.45+(i%4)*.18),y=1.7+(i%5)*.14,z=3.6+Math.sin(a)*.5;star(L,x,y,z,.11);}
 }};
 KHO.ck_dao={...KHO.ben_song,ten:'Đảo vàng',thu:['ck_em',-.4,2.6,0],hat:{sang:['bui'],chieu:['bui'],dem:['dom']},dung(L){
  L.hop(-40,-.55,-5,40,-.50,80,'#5eafb4');
  L.mem(0,-.42,3.6,5,.43,5,'#e5c997',0,1);
  for(let i=0;i<14;i++)L.mem(-4+(i%4)*2.1,.1+(i%3)*.16,5+Math.floor(i/4)*1.1,.9,.7,.8,'#a6a19c',0,1);
  for(let i=0;i<35;i++){const x=-2.2+(i%7)*.68,z=3.4+Math.floor(i/7)*.75,y=.03+(i%3)*.04;L.hop(x,y,z,x+.22,y+.11,z+.13,'#e9b841');L.hop(x+.035,y+.11,z+.02,x+.18,y+.15,z+.11,'#ffe290');}
 }};
 KHO.ck_bay={...KHO.nui_tien,ten:'Biển mây',thu:['ck_em',0,2.8,0],hat:{sang:['suong'],chieu:['suong'],dem:['dom']},dung(L){
  L.hop(-60,-2,-10,60,-1.95,100,'#71bbc9');
  for(let i=0;i<20;i++){const x=-12+(i%5)*6,z=7+Math.floor(i/5)*8;L.mem(x,-.5+(i%3)*.3,z,2.3,.4,1.2,'#f7eee0',0,1);}
 }};
 NOI_.ck_vuon=['vườn khế','sân khế','gốc khế'];
 NOI_.ck_dao=['đảo vàng','bãi vàng','đảo kho báu'];
 NOI_.ck_bay=['biển mây','trên lưng chim','bay qua biển'];
 const parse=docKB;
 docKB=function(s,o={}){
  const kb=parse(s,o);
  if(/khế/i.test(s)){
   for(const [name,id] of [['Em','ck_em'],['Vợ em','ck_vo'],['Anh','ck_anh']])if(kb.vai[name])kb.vai[name]=id;
   kb.vai.Chim='ck_chim';
   for(const c of kb.canh)if(/^ck_/.test(c.id)&&!c.ds.includes('Chim'))c.ds.push('Chim');
  }
  return kb;
 };
 let now=0;
 const frame=veKB;
 veKB=function(t){now=t;return frame(t);};
 const active=(p,t)=>{const e=p.ev.filter(e=>e.t<=t).at(-1);return e?{cu:e.cu,u:t-e.t}:{cu:[],u:0};};
 const camera=mayQuay;mayQuay=function(s,c,D,P,t){const cam=camera(s,c,D,P,t);return c.id==='ck_vuon'&&P.length>=3?{...cam,z:cam.z-.75}:cam;};
 const drawBird=(g,x,y,scale,t,mode,speak)=>{
  g.save();g.translate(x,y);g.scale(scale,scale);g.lineWidth=5;g.lineJoin='round';g.strokeStyle='#4c3340';
  const shape=(pts,color)=>{g.beginPath();pts.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=color;g.fill();g.stroke();};
  const oval=(x,y,rx,ry,color)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fillStyle=color;g.fill();g.stroke();};
  const flap=Math.sin(t*4)*.60,tilt=mode==='chao cánh'?Math.sin(t*7)*.12:0;
  g.rotate(tilt);
  shape([[-140,-50],[-250,-10],[-190,15],[-270,28],[-130,35]],'#d17d43');
  for(const side of [-1,1]){g.save();g.translate(-15,-80);g.rotate(side*(.40+flap));
   shape([[0,25],[side*95,-80],[side*200,-165],[side*190,-115],[side*145,-90],[side*180,-105],[side*148,-58],[side*105,-20],[side*90,22]],side===-1?'#ce9757':'#f3cc7a');g.restore();}
  oval(-5,-45,145,72,'#e9b466');
  oval(105,-116,65,72,'#f6dc9a');
  shape([[155,-125],[210,-102],[156,-96]],'#cc6b38');
  shape([[156,-91],[203,-99+(speak?12*Math.abs(Math.sin(t*11)):0)],[156,-78]],'#e18a41');
  oval(125,-126,9,12,'#2f2934');
  shape([[63,-176],[63,-208],[91,-183],[107,-214],[122,-181],[141,-196],[142,-166]],'#d58541');
  if(mode==='ăn khế'){g.save();g.translate(196,-92);g.rotate(t*2);shape([[0,-17],[6,-5],[18,-4],[9,5],[12,17],[0,10],[-12,17],[-9,5],[-18,-4],[-6,-5]],'#e6ce45');g.restore();}
  for(const x of [-45,48]){g.beginPath();g.moveTo(x,13);g.lineTo(x+2,37);g.lineTo(x+22,39);g.stroke();}
  g.restore();
 };
 const render=Nguoi3D.prototype.ve;
 Nguoi3D.prototype.ve=function(cam,d,face,o={}){
  if(!(o.vai||{}).ckBird)return render.call(this,cam,d,face,o);
  const canvas=this._ckBird||(this._ckBird=cvs(W,H)),g=canvas.getContext('2d');g.clearRect(0,0,W,H);
  const c=TL_&&TL_.canh.find(c=>now>=c.t0&&now<c.t1),p=c&&Object.values(c.P).find(p=>VAI[p.vai]?.ckBird),a=p?active(p,now):{cu:[]};
  const pos=pj(cam,d.vt),scale=pos[2]*(d.sc||1)/300;
  drawBird(g,pos[0],pos[1]-40*scale,scale,now,a.cu.includes('ăn khế')?'ăn khế':a.cu.includes('chao cánh')?'chao cánh':'bay',p&&p.noi.some(([a,b])=>now>=a&&now<b));
  return canvas;
 };
 const scene=veCanh;
 veCanh=function(S,g,cam,people,t,o={}){
  const flying=people.filter(n=>active(n.p,t).cu.includes('cưỡi chim'));
  if(flying.length){
   people.forEach(n=>n.khongBong=1);
   const bird=people.find(n=>VAI[n.vai]?.ckBird);
   if(bird)for(const n of flying)n.d={...n.d,vt:[bird.d.vt[0]-.10,bird.d.vt[1]+.62,bird.d.vt[2]-.16]};
  }
  scene(S,g,cam,people,t,o);
  for(const n of people){
   const a=active(n.p,t),pos=pj(cam,n.d.vt),sc=pos[2];
   if(a.cu.includes('nhặt vàng')||a.cu.includes('nhét vàng')){
    const wrist=pj(cam,raNgoai(n.d,n.d.J[8]));g.save();g.translate(wrist[0],wrist[1]);g.rotate(-.15);
    g.fillStyle='#efc24e';g.strokeStyle='#775430';g.lineWidth=2;g.fillRect(-sc*.045,-sc*.023,sc*.09,sc*.046);g.strokeRect(-sc*.045,-sc*.023,sc*.09,sc*.046);g.restore();
   }
   if(a.cu.includes('trút vàng'))for(let i=0;i<9;i++){const u=(a.u*.65+i*.11)%1;g.save();g.translate(pos[0]+sc*(.10+Math.sin(i*3)*.12),pos[1]-sc*(.78-u*.67));g.rotate(u*2+i);g.fillStyle='#ecc14d';g.strokeStyle='#83613b';g.lineWidth=2;g.fillRect(-sc*.027,-sc*.014,sc*.054,sc*.028);g.strokeRect(-sc*.027,-sc*.014,sc*.054,sc*.028);g.restore();}
   if(a.cu.includes('tưới cây')){g.save();g.strokeStyle='rgba(160,222,249,.75)';g.lineWidth=2;for(let i=0;i<12;i++){const u=(a.u+i/12)%1;g.beginPath();g.moveTo(pos[0]+sc*(.25+u*.16),pos[1]-sc*(.65-u*.5));g.lineTo(pos[0]+sc*(.25+u*.16),pos[1]-sc*(.62-u*.5));g.stroke();}g.restore();}
  }
 };
})();

