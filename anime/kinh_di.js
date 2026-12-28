(() => {
  const pair = (a, b = '#30304d') => [a, b];
  const role = (id, ten, base, extra) => VAI[id] = {...VAI[base], ...extra, id, ten, goi: [ten.toLowerCase(), id]};
  role('kdi_an', 'An giao hàng', 'nam', {ao:pair('#e87932','#934333'),aoK:'so_mi',quan:pair('#343442'),toc:0,giong:'Hải Đăng'});
  role('kdi_vy', 'Vy điều dưỡng', 'y_ta', {ao:pair('#94c5c9','#597b95'),quan:pair('#374453'),toc:3,mat:{nu:1,kinh:1},giong:'Ngọc Linh'});
  role('kdi_huy', 'Huy thợ điện', 'ban_nam', {ao:pair('#52814c','#33463f'),quan:pair('#5b5c67'),toc:5,giong:'Quốc Tuấn'});
  role('kdi_man', 'Bà Mận chủ trọ', 'ba', {ao:pair('#85538b','#50395d'),aoK:'hoa',giong:'Đoan Trang'});
  role('kdi_nhi', 'Nhi áo vàng', 'be_gai', {ao:pair('#f0cd69','#b38b50'),quan:pair('#6584a8'),giong:'Quỳnh Anh'});
  role('kdi_loc', 'Ông Lộc trong gương', 'ong', {ao:pair('#899ba7','#586675'),da:pair('#c9d7dd','#8295ac'),giong:'Thanh Bình',kdi:'guong'});
  role('kdi_khau', 'Khâu Miệng', 'yeu_quai', {sc:1.16,giong:'Phạm Tuyên',kdi:'khau'});
  role('kdi_dem', 'Bà Đếm Bóng', 'ba', {sc:.93,giong:'Mai Anh',kdi:'dem'});
  role('kdi_cho', 'Chó Giấy', 'yeu_quai', {sc:.75,giong:'Thiện Minh',kdi:'cho'});
  const poses = {'đếm bóng':'giơ tay','rình rập':'đi','áp tay vào gương':'đưa tay','đóng dấu':'nhìn tay','lật sổ':'nhìn tay','soi đèn':'giơ cao','ném khăn':'đưa tay','châm lửa':'đưa tay','bóng lệch':'bình thường'};
  for (const [name, base] of Object.entries(poses)) CUCHI[name] = u => CUCHI[base] ? CUCHI[base](u,3) : {};
  CUCHI['đóng dấu'] = u => {const k=.5-.5*Math.cos(Math.min(u,1.6)*Math.PI/1.6);return{P:[.13,.43-.25*k,.38,.9,-.5,-.1],T:[-.13,.24,.34,-.9,-.5,-.1],than:[.12*k,0,0],dau:[.18,0,0]};};
  CUCHI['lật sổ'] = u => ({T:[-.12,.31,.33,-.9,-.5,-.1],P:[.12+.08*Math.sin(u*2),.34,.35,.9,-.5,-.1],hc:1,dau:[.22,0,0]});
  CUCHI['soi đèn'] = u => ({P:[.19+.11*Math.sin(u*1.2),.56,.31,.9,-.5,-.1],dau:[.02,.15*Math.sin(u*1.2),0]});
  CUCHI['ném khăn'] = u => ({P:[.18+.23*Math.sin(Math.min(u,1)*Math.PI),.32+.25*Math.sin(Math.min(u,1)*Math.PI),.27+.19*Math.sin(Math.min(u,1)*Math.PI),.9,-.5,-.1],than:[-.08,0,0]});
  const originalHeldParser=docCam;
  docCam=function(text){return Object.prototype.hasOwnProperty.call(poses,text)?null:originalHeldParser(text);};
  vat('kdi_tho','thỏ vải',['con thỏ vải'],'hai',L=>{
    const c='#cfb799';L.mem(0,.02,0,.11,.14,.08,c,0,1);L.mem(0,.22,-.01,.10,.105,.08,c,0,1);
    for(const side of[-1,1]){L.mem(side*.055,.39,0,.033,.13,.025,c,0,1);L.mem(side*.12,.05,0,.045,.075,.04,c,0,1);L.mem(side*.07,-.11,-.02,.045,.05,.06,c,0,1);}
    L.mem(.035,.235,-.087,.014,.017,.01,'#292232',0,1);L.mem(-.035,.235,-.087,.011,.006,.01,'#775b50',0,1);L.mem(0,.20,-.09,.012,.01,.01,'#775b50',0,1);
  });
  vat('kdi_so','sổ đỏ',['sổ giữ tên','sổ trọ'],'hai',(L,A)=>{
    L.hop(-.18,-.08,-.025,.18,.28,.025,'#792539');
    mpA(L,-.17,-.07,-.027,.17,.27,A(g=>{g.fillStyle='#792539';g.fillRect(0,0,256,256);g.strokeStyle='#d6b36b';g.lineWidth=7;g.strokeRect(18,18,220,220);g.fillStyle='#f4dfb2';g.font='900 40px T';g.fillText('SỔ TRỌ',128,65);g.font='700 31px T';g.fillText('GIỮ TÊN',128,111);g.strokeStyle='#e9c998';for(let i=0;i<4;i++){g.beginPath();g.moveTo(45,145+i*21);g.lineTo(212-i*13,145+i*21);g.stroke();}}));
  });
  vat('kdi_dau','con dấu đỏ',['dấu đỏ','dấu nhận chủ'],'mot',L=>{L.hop(-.07,-.025,-.055,.07,.025,.055,'#a22c38');L.mem(0,.09,0,.042,.09,.042,'#66452f',0,1);});
  vat('kdi_khan','khăn viết chữ',['khăn mực'],'mot',(L,A)=>{L.hop(-.15,-.10,-.012,.15,.22,.012,'#d7c9a6');mpA(L,-.15,-.10,-.014,.15,.22,A(g=>{g.fillStyle='#d7c9a6';g.fillRect(0,0,256,256);g.fillStyle='#382c39';g.font='900 38px T';g.fillText('MỰC ĐEN',128,90);g.fillText('ĐI THEO',128,155);}));});
  vat('kdi_den','đèn pin',['cây đèn pin'],'mot',L=>{L.hop(-.035,-.05,-.035,.035,.20,.035,'#404951');L.mem(0,.22,0,.065,.045,.065,'#d6bc67',0,1);});
  vat('kdi_kep','kẹp sắt',['kẹp kim loại'],'mot',L=>{L.hop(-.085,-.05,-.03,.085,.01,.03,'#8a949e');for(const x of[-.055,.055])L.hop(x-.012,0,-.012,x+.012,.16,.012,'#bac3cb');L.hop(-.068,.145,-.012,.068,.17,.012,'#bac3cb');});
  vat('kdi_trung','hai quả trứng',['trứng gà'],'hai',L=>{for(const x of[-.055,.055])L.mem(x,.10,-.01,.045,.065,.045,'#e9ddc4',0,1);});
  const corridor=(L, kind)=>{
    const floor=kind==='cong'?'#777b80':'#5c5866', wall='#777480';
    L.hop(-2.4,-.16,-1,2.4,0,8.6,floor);L.hop(-2.6,0,8.3,2.6,3.2,8.6,wall);
    if(kind!=='cong') {L.hop(-2.6,0,-.1,-2.4,3.2,8.5,wall);L.hop(2.4,0,-.1,2.6,3.2,8.5,wall);}
    for(const z of[2.3,4.8,7.1])for(const side of[-1,1]){
      const x=side*2.34;L.hop(x-.06,0,z-.55,x+.06,2.3,z+.55,'#45374b');L.hop(x-.07,.95,z+.25,x+.07,1.02,z+.31,'#b49752');
    }
    L.hop(-.62,0,8.15,.62,2.4,8.3,'#372a3e');L.hop(-.07,.95,8.1,.02,1.02,8.15,'#bea05c');
    for(const z of[2.6,5.2,7.8]){L.hop(-.34,2.96,z-.10,.34,3.05,z+.10,'#e6d2a2');}
    if(kind==='kho')for(let i=0;i<7;i++)L.hop(.9,0,4.5+i*.43,2.3,(i+1)*.23,4.93+i*.43,'#77747e');
    if(kind==='so'){L.hop(-.95,.68,4.5,.95,.82,5.2,'#624433');for(const x of[-.8,.8])for(const z of[4.6,5.1])L.hop(x-.04,0,z-.04,x+.04,.7,z+.04,'#493629');}
    if(kind==='cong')for(let x=-2.2;x<=2.2;x+=.28)L.hop(x-.025,0,6.2,x+.025,2.5,6.26,'#303744');
  };
  const scenes=[['kdi_hanh','Hành lang mất tên','hanh',['hành lang xóm trọ','hành lang mất tên']],['kdi_kho','Kho dưới cầu thang','kho',['kho dưới cầu thang']],['kdi_so','Phòng giữ sổ','so',['phòng giữ sổ','phòng bà mận']],['kdi_cong','Cổng xóm trọ','cong',['cổng xóm trọ']]];
  for(const[id,ten,kind,aliases]of scenes){KHO[id]={ten,kenh:'duhoc',buoi:['nha'],den:[0,2.8,2],sang:2.1,troi:0,loc:'dem',nui:0,cam:{y:1.25},cs:.6,cw:[0,1.3,6],thu:['kdi_an',0,2.9,0],hat:['bui'],anh(g){g.fillStyle='#777480';g.fillRect(0,0,1400,1400);},dung(L){corridor(L,kind);}};NOI_[id]=aliases;}
  let now=0;
  const originalFrame=veKB;veKB=function(t){now=t;return originalFrame(t);};
  const active=(id,name)=>{if(!TL_)return false;const c=TL_.canh.find(c=>now>=c.t0&&now<c.t1);if(!c)return false;return Object.values(c.P).some(p=>p.vai===id&&((p.ev.filter(e=>e.t<=now).pop()||{}).cu||[]).includes(name));};
  const originalDraw=Nguoi3D.prototype.ve;
  Nguoi3D.prototype.ve=function(cam,d,face,o={}){
    const k=o.vai||VAI.nam, special=k.kdi, fire=active(k.id,'châm lửa'), shadow=active(k.id,'bóng lệch');
    if(!special&&!shadow&&!fire)return originalDraw.call(this,cam,d,face,o);
    const w=this.c.width,h=this.c.height,c=this._kdiC||(this._kdiC=cvs(w,h));if(c.width!==w||c.height!==h){c.width=w;c.height=h;}const g=c.getContext('2d');g.clearRect(0,0,w,h);
    const cy=Math.cos(d.yaw),sy=Math.sin(d.yaw),project=p=>{const X=(p[0]*cy+p[2]*sy)*d.sc+d.vt[0],Y=p[1]*d.sc+d.vt[1],Z=(-p[0]*sy+p[2]*cy)*d.sc+d.vt[2],s=cam.f/Math.max(.2,Z-cam.z);return[w/2+(X-cam.x)*s,cam.hor-(Y-cam.y)*s];};
    const foot=project([0,0,0]),s=cam.f/Math.max(.2,d.vt[2]-cam.z)*d.sc/220;
    if(special==='guong'||!special){const image=originalDraw.call(this,cam,d,face,o);if(special==='guong'){
      g.save();g.translate(foot[0],foot[1]);g.scale(s,s);g.fillStyle='rgba(19,31,50,.78)';g.strokeStyle='#ac9bb8';g.lineWidth=9;g.beginPath();g.roundRect(-145,-475,290,490,13);g.fill();g.stroke();g.restore();g.globalAlpha=.59;g.drawImage(image,0,-Math.sin(now*2)*s*6);g.globalAlpha=1;
    }else{if(shadow){const q=this._kdiB||(this._kdiB=cvs(w,h)),a=q.getContext('2d');a.clearRect(0,0,w,h);a.drawImage(image,0,0);a.globalCompositeOperation='source-in';a.fillStyle='#131020';a.fillRect(0,0,w,h);a.globalCompositeOperation='source-over';g.globalAlpha=.48;g.drawImage(q,Math.sin(now*1.7-1.2)*s*35+s*40,0);g.globalAlpha=1;}g.drawImage(image,0,0);if(fire){const b=project(d.J[5].map((x,i)=>(x+d.J[8][i])/2));g.save();g.translate(b[0],b[1]);g.scale(s,s);for(let i=0;i<7;i++){const x=(i-3)*13,y=Math.sin(now*9+i)*7;g.fillStyle=i%2?'#ffe882':'#f18a38';g.beginPath();g.moveTo(x-13,y+12);g.quadraticCurveTo(x-21,y-15,x+Math.sin(now*8+i)*11,y-56-i%3*12);g.quadraticCurveTo(x+19,y-16,x+13,y+12);g.fill();}g.restore();}}return c;}
    g.save();g.translate(foot[0],foot[1]);g.scale(s,s);g.lineJoin=g.lineCap='round';g.strokeStyle='#251e2e';g.lineWidth=5;
    const path=(points,fill)=>{g.beginPath();points.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.closePath();g.fillStyle=fill;g.fill();g.stroke();};
    const ellipse=(x,y,rx,ry,fill)=>{g.beginPath();g.ellipse(x,y,rx,ry,0,0,Math.PI*2);g.fillStyle=fill;g.fill();g.stroke();};
    const line=(p,color,width=5)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.strokeStyle=color;g.lineWidth=width;g.stroke();g.strokeStyle='#251e2e';g.lineWidth=5;};
    const point=i=>{const p=project(d.J[i]);return[(p[0]-foot[0])/s,(p[1]-foot[1])/s];};
    if(special==='khau'){
      path([[-66,-244],[63,-244],[105,-22],[62,-5],[28,-17],[-15,-3],[-103,-15]],'#c6b995');
      for(let i=0;i<15;i++){const x=-67+(i%4)*37,y=-224+Math.floor(i/4)*57;path([[x,y],[x+32,y-4],[x+35,y+48],[x-2,y+44]],i%2?'#e7d7b0':'#c5b58f');line([[x+5,y+12],[x+24,y+9]],'#947c68',2);line([[x+5,y+22],[x+26,y+20]],'#947c68',2);}
      for(const[a,b,e]of[[3,4,5],[6,7,8]]){const P=[point(a),point(b),point(e)];line(P,'#251e2e',19);line(P,'#b9b5a7',11);const[x,y]=P[2];for(let j=0;j<4;j++)line([[x-7+j*5,y],[x-8+j*7,y+32+Math.sin(now*2+j)*4],[x-2+j*7,y+37]],'#b9b5a7',4);}
      ellipse(0,-338,62,94,'#dad4bd');ellipse(-24,-351,12,17,'#221b2b');ellipse(24,-351,12,17,'#221b2b');path([[-5,-330],[5,-330],[0,-316]],'#282131');
      line([[-31,-295],[31,-295]],'#a8313b',4);for(let i=-25;i<=25;i+=10)line([[i,-302],[i+3,-287]],'#a8313b',3);
      path([[-100,-411],[0,-450],[100,-411],[52,-399],[-55,-399]],'#dbccaa');
      ellipse(21,-235,33,31,'#b18a40');ellipse(21,-235,23,22,'#40312d');ellipse(21,-235,9,10,'#a58b55');
    }else if(special==='dem'){
      const bob=Math.sin(now*1.5)*4;g.translate(0,bob);path([[-63,-246],[63,-246],[104,-17],[56,-5],[8,-14],[-43,-5],[-102,-17]],'#343039');
      path([[-94,-335],[-62,-407],[0,-431],[63,-407],[94,-335],[71,-199],[26,-221],[0,-264],[-29,-219],[-78,-196]],'#aa9054');
      ellipse(0,-339,44,65,'#ded6c2');
      for(const side of[-1,1]){const x=side*69,y=-324;ellipse(x,y,25,33,'#dfd5bd');for(let j=0;j<5;j++){const a=(-2.55+j*.28)*side,raised=.25+.75*Math.max(0,Math.sin(now*1.9-j*.8)),len=27+raised*30;line([[x+side*(j-2)*8,y-15],[x+Math.sin(a)*len,y-25-Math.abs(Math.cos(a))*len]],'#251e2e',12);line([[x+side*(j-2)*8,y-15],[x+Math.sin(a)*len,y-25-Math.abs(Math.cos(a))*len]],'#dfd5bd',7);}}
    }else{
      const stride=Math.sin(now*7)*18;
      for(const [x,phase]of[[-70,1],[60,-1],[-30,-1],[100,1]])path([[x,-154],[x+phase*stride,-64],[x+phase*stride+15,-5],[x+phase*stride-14,-5],[x-18,-71]],'#d2c5a7');
      path([[-83,-235],[90,-221],[119,-129],[-89,-126]],'#e4d5b3');
      path([[-105,-284],[-157,-234],[-99,-197],[-43,-241]],'#e7d8b8');path([[-133,-273],[-147,-325],[-101,-282]],'#e7d8b8');path([[-83,-274],[-59,-319],[-52,-263]],'#e7d8b8');
      path([[-153,-231],[-122,-176],[-42,-202],[-63,-242]],'#3b3035');path([[-147,-224],[-110,-162],[-33,-201],[-40,-210],[-107,-182]],'#cfbea0');
      for(let i=0;i<6;i++){const x=-132+i*13;line([[x,-225],[x+6,-210],[x+9,-226]],'#c1c4c6',3);}
      line([[100,-217],[145,-256],[137,-310],[112,-329]],'#251e2e',25);line([[100,-217],[145,-256],[137,-310],[112,-329]],'#e7d8b8',18);
      for(let i=0;i<6;i++)line([[-60+i*25,-212],[-52+i*25,-147]],'#9c8976',2);ellipse(-97,-257,6,6,'#9d3039');
    }
    g.restore();return c;
  };
})();
