(() => {
  const root=document.getElementById('intro'); if(!root||!window.__intro||window.__introOver)return;
  // ---------- palco: 16:9 no desktop, 9:16 no celular ----------
  const c=document.getElementById('intro-c'), g=c.getContext('2d',{alpha:false});
  const land = innerWidth >= innerHeight;
  const CURTA=!/[?&]intro/.test(location.search);   // primeira visita: versão curta, entra sozinha no site; botão Abertura: filme completo
  const clamp0=(x,a,b)=>Math.max(a,Math.min(b,x));
  const AR=(root.clientWidth||innerWidth)/(root.clientHeight||innerHeight);  // palco no formato exato da tela (sem faixas)
  const W = land?Math.round(1080*clamp0(AR,1.33,2.4)):1080, H = land?1080:Math.round(1080/clamp0(AR,0.42,0.75)); c.width=W; c.height=H;
  // encaixe exato (contain) calculado aqui: nada de esticar/achatar em navegador nenhum
  function fitCanvas(){ const vw=root.clientWidth||innerWidth, vh=root.clientHeight||innerHeight, k=Math.min(vw/W,vh/H);
    c.style.width=(W*k)+'px'; c.style.height=(H*k)+'px'; c.style.left=((vw-W*k)/2)+'px'; c.style.top=((vh-H*k)/2)+'px'; }
  fitCanvas(); addEventListener('resize',fitCanvas);
  const L=document.createElement('canvas'); L.width=W; L.height=H; const p=L.getContext('2d',{alpha:false});
  const S=Math.min(W,H)/1080, CX=W/2, CY=H/2, MAXW=W*0.84; let YS=1;  // celular: tipo alto/condensado
  const ACID='#00e5c3';
  const WHITE='#f5f5f2', BLACK='#0a0a0a';
  const F='"Space Mono", ui-monospace, monospace';

  // ---------- easing ----------
  const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), mix=(a,b,x)=>a+(b-a)*x;
  const eoExpo=x=>{x=clamp(x);return x>=1?1:1-Math.pow(2,-10*x)};
  const eiExpo=x=>{x=clamp(x);return x<=0?0:Math.pow(2,10*x-10)};
  const eoBack=(x,s=1.7)=>{x=clamp(x);const c3=s+1;return 1+c3*Math.pow(x-1,3)+s*Math.pow(x-1,2)};
  const eio=x=>{x=clamp(x);return x<.5?8*x*x*x*x:1-Math.pow(-2*x+2,4)/2};

  function font(sz,wt=700){ p.font=`${wt} ${sz}px ${F}`; }
  let TRK=-0.085; const TRK0=-0.085, BOLD=0;  // BOLD: engrossa o traço (fração do tamanho)
   // espaçamento -20
  function tw(s,sz){ font(sz); return p.measureText(s).width+TRK*sz*(s.length-1); }
  function fit(s,maxW,cap){ const w=tw(s,cap); return w>maxW?Math.floor(cap*maxW/w):cap; }

  // ---------- logo FAL. STUDIO (vetor; isótipo 979×405 + STUDIO, caixa 979×536) ----------
  const FAL=new Path2D('M0,134h55v-8C55,56,104,0,170,0h435v93H210c-20,0-35,15-35,41h350c46,0,74,27,74,65v110h23V0h107v309h133v96H289c-45,0-73-26-73-67v-25c0-38,33-64,73-64h198v-31H175v187H55v-187H0v-84ZM331,304h156v38h-156v-38Z');
  // STUDIO (logo FAL. STUDIO; caixa 979×536)
  const STU=new Path2D(); [[294.6596,533,0.03966823,'M1286 406Q1286 199 1132.5 89.5Q979 -20 682 -20Q411 -20 257.0 76.0Q103 172 59 367L344 414Q373 302 457.0 251.5Q541 201 690 201Q999 201 999 389Q999 449 963.5 488.0Q928 527 863.5 553.0Q799 579 616 616Q458 653 396.0 675.5Q334 698 284.0 728.5Q234 759 199.0 802.0Q164 845 144.5 903.0Q125 961 125 1036Q125 1227 268.5 1328.5Q412 1430 686 1430Q948 1430 1079.5 1348.0Q1211 1266 1249 1077L963 1038Q941 1129 873.5 1175.0Q806 1221 680 1221Q412 1221 412 1053Q412 998 440.5 963.0Q469 928 525.0 903.5Q581 879 752 842Q955 799 1042.5 762.5Q1130 726 1181.0 677.5Q1232 629 1259.0 561.5Q1286 494 1286 406Z'],[365.6141,533,0.03966823,'M773 1181V0H478V1181H23V1409H1229V1181Z'],[432.0069,533,0.03966823,'M723 -20Q432 -20 277.5 122.0Q123 264 123 528V1409H418V551Q418 384 497.5 297.5Q577 211 731 211Q889 211 974.0 301.5Q1059 392 1059 561V1409H1354V543Q1354 275 1188.5 127.5Q1023 -20 723 -20Z'],[507.4439,533,0.03966823,'M1393 715Q1393 497 1307.5 334.5Q1222 172 1065.5 86.0Q909 0 707 0H137V1409H647Q1003 1409 1198.0 1229.5Q1393 1050 1393 715ZM1096 715Q1096 942 978.0 1061.5Q860 1181 641 1181H432V228H682Q872 228 984.0 359.0Q1096 490 1096 715Z'],[582.8810,533,0.03966823,'M137 0V1409H432V0Z'],[622.2200,533,0.03966823,'M1507 711Q1507 491 1420.0 324.0Q1333 157 1171.0 68.5Q1009 -20 793 -20Q461 -20 272.5 175.5Q84 371 84 711Q84 1050 272.0 1240.0Q460 1430 795 1430Q1130 1430 1318.5 1238.0Q1507 1046 1507 711ZM1206 711Q1206 939 1098.0 1068.5Q990 1198 795 1198Q597 1198 489.0 1069.5Q381 941 381 711Q381 479 491.5 345.5Q602 212 793 212Q991 212 1098.5 342.0Q1206 472 1206 711Z']].forEach(([x,y,k,d])=>STU.addPath(new Path2D(d),new DOMMatrix([k,0,0,-k*1.0735,x,y])));
  function fal(cx,cy,h,col,dot,a=1){ if(a<=0||h<=0)return; const s=h/536; p.save(); p.globalAlpha*=a; p.translate(cx-979*s/2,cy-h/2); p.scale(s,s); p.fillStyle=col; p.fill(FAL,'evenodd'); p.fill(STU); p.fillStyle=dot; p.fillRect(883,309,96,96); p.restore(); }

  // ---------- letra a letra (drop / pop / roll) ----------
  function line(s,y,sz,col,t,t0,o={}){
    const stg=o.stg??0.055, dur=o.dur??0.42, mode=o.mode||'drop', align=o.align||'center';
    font(sz); p.textBaseline='middle'; p.textAlign='left';
    const total=p.measureText(s).width+TRK*sz*(s.length-1);
    let x = align==='center' ? -total/2 : align==='left' ? 0 : -total;
    for(let i=0;i<s.length;i++){
      const ch=s[i], cw=p.measureText(ch).width, lt=t-(t0+i*stg);
      if(lt>0){
        const e=eoBack(lt/dur,1.5), a=clamp(lt/0.05);
        let dx=0,dy=0,sc=1,rot=0;
        if(mode==='drop'){ dy=(1-e)*-sz*1.1; sc=mix(1.7,1,eoExpo(lt/dur)); }
        else if(mode==='pop'){ sc=mix(0.15,1,e); dy=(1-e)*sz*0.25; }
        else if(mode==='roll'){ dx=(1-e)*sz*1.0; rot=(1-eoExpo(lt/dur))*1.6; }
        p.save(); p.globalAlpha=a; p.translate(x+cw/2+dx, y+dy); if(rot)p.rotate(rot); p.scale(sc,sc*YS);
        p.fillStyle=(ch==='.'&&o.dot)?o.dot:col; p.fillText(ch,-cw/2,0);
        if(BOLD){ p.strokeStyle=p.fillStyle; p.lineWidth=sz*BOLD; p.lineJoin='round'; p.strokeText(ch,-cw/2,0); } p.restore();
      }
      x+=cw+TRK*sz;
    }
    return total;
  }

  // ---------- cubo 3D: face A sobe pro topo, face B entra na frente ----------
  function face(top,h,fh,sh,anchorBottom,fn){
    if(h<0.5)return; p.save(); p.translate(anchorBottom?-sh*h:0, top); p.transform(1,0,sh,1,0,0); p.scale(1,h/fh); p.translate(0,fh/2); fn(); p.restore();
  }
  function box(fA,fB,fhA,fhB,e){
    const hA=fhA*mix(1,0.42,e), hB=fhB*e, shA=mix(0,0.9,e), shB=mix(-0.55,0,e);
    const bStart=mix(fhA/2,-fhB/2,e), top=bStart-hA;
    face(top,hA,fhA,shA,true,fA); face(bStart,hB,fhB,shB,false,fB);
  }

  // ---------- foto ----------
  const figImg=new Image(); if(!CURTA)figImg.src='assets/img/intro-cruzado.webp';      // braços cruzados
  const fig2Img=new Image(); if(!CURTA)fig2Img.src='assets/img/intro-aberto.webp'; // braços abertos
  let fig=figImg, fig2=fig2Img;
  // base da foto dissolve (sem corte seco)
  function fadeBottom(img,frac){ if(!img.naturalWidth)return img; const cv=document.createElement('canvas'); cv.width=img.naturalWidth; cv.height=img.naturalHeight; const x=cv.getContext('2d'); x.drawImage(img,0,0);
    x.globalCompositeOperation='destination-out'; const y0=cv.height*(1-frac), gr=x.createLinearGradient(0,y0,0,cv.height); gr.addColorStop(0,'rgba(0,0,0,0)'); gr.addColorStop(1,'rgba(0,0,0,1)'); x.fillStyle=gr; x.fillRect(0,y0,cv.width,cv.height-y0); return cv; }
  function photo(img,cx,bottom,h,a,rot=0,sc=1,bright=1){
    const iw=img.naturalWidth||img.width, ih=img.naturalHeight||img.height; if(!iw||a<=0)return; const w=h*iw/ih;
    p.save(); p.globalAlpha=clamp(a); p.translate(cx,bottom-h/2); if(rot)p.rotate(rot); if(sc!==1)p.scale(sc,sc);
    if(bright!==1)p.filter=`brightness(${bright.toFixed(2)})`; p.drawImage(img,-w/2,-h/2,w,h); p.restore();
  }

  // ===== CENA 0 · preto · isótipo FAL com grid de construção =====
  const FX=[0,55,175,210,289,331,487,525,599,622,729,862,883,979], FY=[0,93,134,199,218,249,309,342,405,473,533];
  const SX=[297,345.7,366.5,414.4,436.9,485.7,512.9,562.7,588.3,600,625.6,682];
  const FE=[[170,126,115,126],[210,134,35,41],[525,199,74,65],[289,338,73,67],[289,313,73,64]];
  function s0(t){
    const wF= land? Math.min(W*0.36,H*0.62*979/536) : W*0.64, s=wF/979, ox=CX-wF/2, oy=CY-536*s/2, EXT=150;
    const lw=Math.max(1.2,1.6*S)/s;
    p.save(); p.translate(ox,oy); p.scale(s,s);
    // módulo de fundo (1u = 96, o tamanho do ponto)
    const mg=clamp((t-0.1)/0.6)*(1-clamp((t-2.6)/0.5)*0.6);
    if(mg>0){ p.globalAlpha=0.07*mg; p.strokeStyle=WHITE; p.lineWidth=lw*0.8; p.beginPath();
      const x0=-ox/s, x1=(W-ox)/s, y0=-oy/s, y1=(H-oy)/s;
      for(let x=883-96*Math.ceil((883-x0)/96);x<=x1;x+=96){ p.moveTo(x,y0); p.lineTo(x,y1); }
      for(let y=309-96*Math.ceil((309-y0)/96);y<=y1;y+=96){ p.moveTo(x0,y); p.lineTo(x1,y); }
      p.stroke(); }
    // linhas de construção: desenham a partir do centro
    const fade=1-clamp((t-2.55)/0.55)*0.55;
    p.strokeStyle=ACID; p.lineWidth=lw;
    FX.forEach((x,i)=>{ const q=eoExpo((t-0.25-i*0.035)/0.7); if(q<=0)return; const h=(405/2+EXT)*q*(x>=297&&x<=682?1.3:1);
      p.globalAlpha=0.55*fade; p.beginPath(); p.moveTo(x,405/2-h); p.lineTo(x,405/2+h); p.stroke(); });
    // grid do STUDIO: verticais nas bordas das letras, a partir da linha de base
    SX.forEach((x,i)=>{ const q=eoExpo((t-0.6-i*0.03)/0.6); if(q<=0)return; const h=(536-405+EXT*0.5)*q;
      p.globalAlpha=0.45*fade; p.beginPath(); p.moveTo(x,503-h/2-30); p.lineTo(x,503+h/2+30); p.stroke(); });
    FY.forEach((y,i)=>{ const q=eoExpo((t-0.35-i*0.04)/0.7); if(q<=0)return; const w2=(979/2+EXT)*q;
      p.globalAlpha=0.55*fade; p.beginPath(); p.moveTo(979/2-w2,y); p.lineTo(979/2+w2,y); p.stroke(); });
    // curvas (elipses) e diagonais do ponto
    p.strokeStyle=WHITE; FE.forEach(([x,y,rx,ry],i)=>{ const q=eio((t-0.7-i*0.07)/0.7); if(q<=0)return;
      p.globalAlpha=0.4*fade; p.beginPath(); p.ellipse(x,y,rx,ry,0,-Math.PI/2,-Math.PI/2+Math.PI*2*q); p.stroke(); });
    { const q=eoExpo((t-1.0)/0.5); if(q>0){ p.globalAlpha=0.5*fade; p.strokeStyle=ACID; p.beginPath();
      p.moveTo(883,309); p.lineTo(883+96*q,309+96*q); p.moveTo(979,309); p.lineTo(979-96*q,309+96*q); p.stroke(); } }
    // contorno do isótipo se desenhando, depois o preenchimento e o ponto
    const qo=clamp((t-0.95)/0.75), qf=eoExpo((t-1.65)/0.45);
    if(qo>0){ const L=7000; p.globalAlpha=1-qf*0.999; p.strokeStyle=WHITE; p.lineWidth=lw*1.3; p.setLineDash([L,L]); p.lineDashOffset=L*(1-eio(qo)); p.stroke(FAL); p.lineWidth=lw*0.9; p.stroke(STU); p.setLineDash([]); }
    if(qf>0){ p.globalAlpha=qf; p.fillStyle=WHITE; p.fill(FAL,'evenodd'); p.fill(STU); }
    { const q=clamp((t-1.95)/0.4); if(q>0){ const k=eoBack(q,2.2); p.globalAlpha=Math.min(1,q*3); p.fillStyle=ACID;
      p.save(); p.translate(931,357); p.scale(k,k); p.fillRect(-48,-48,96,96); p.restore(); } }
    // cotas discretas
    const ql=clamp((t-1.2)/0.4)*fade; if(ql>0){ p.globalAlpha=0.6*ql; p.fillStyle=ACID; p.font=`400 ${Math.round((land?16:30)/s)}px ${F}`;
      p.textAlign='center'; p.textBaseline='bottom'; p.fillText('1u',931,309-14);
      p.textAlign='left'; p.textBaseline='top'; p.fillStyle=WHITE; p.globalAlpha=0.45*ql; p.fillText('fal. studio / grid de construção', -EXT, 536+EXT*0.45); }
    p.restore(); p.globalAlpha=1;
  }

  // ===== CENA 1 · branco · Ricochet + cubo =====
  function s1(t){ YS=land?1:2.1;
    const sz=fit('imaginação',MAXW,200*S), gap=sz*1.0*YS, fh=gap*2;
    const szB=fit('movimento.',MAXW*0.94,999), SYB=1.45, fhB=szB*0.8*SYB*YS;
    const roll=eio((t-1.75)/0.6);
    let rot=mix(0,-0.15,roll), sc=1, dx=0, dy=0;
    const te=t-2.75; if(te>0){ const q=eiExpo(te/0.5); rot+=q*-2.6; sc=mix(1,0.25,q); dx=q*-W*0.2; dy=q*H*0.65; }
    // o cubo inclina as faces: no celular em pé a face de cima escapava pela esquerda.
    // mede o contorno girado e, só se precisar, recentraliza e reduz o conjunto por igual (letra mantém a proporção)
    if(roll>0){ const e=roll, wA=Math.max(tw('imaginação',sz),tw('identidade',sz)), wB=tw('movimento.',szB);
      const hA=fh*mix(1,0.42,e), hB=fhB*e, shA=mix(0,0.9,e), shB=mix(-0.55,0,e), bS=mix(fh/2,-fhB/2,e), tp=bS-hA;
      const pts=[]; for(const sx of [-1,1]){ pts.push([sx*wA/2-shA*hA,tp],[sx*wA/2,bS],[sx*wB/2,bS],[sx*wB/2+shB*hB,bS+hB]); }
      const r0=mix(0,-0.15,roll), cr=Math.cos(r0), sr=Math.sin(r0), xs=pts.map(([x,y])=>x*cr-y*sr), mn=Math.min(...xs), mx=Math.max(...xs);
      const k=Math.min(1,(W*0.92)/(mx-mn)); sc*=k; dx-=(mn+mx)/2*sc; }
    p.save(); p.translate(CX+dx,CY+dy); p.rotate(rot); p.scale(sc,sc);
    const fA=()=>{ line('imaginação',-gap/2,sz,BLACK,t,0.05,{mode:'drop'}); line('identidade',gap/2,sz,BLACK,t,0.72,{mode:'drop',stg:0.05}); };
    const fB=()=>{ p.save(); p.scale(1,SYB); line('movimento.',0,szB,BLACK,99,0); p.restore(); };
    if(roll<=0) fA(); else box(fA,fB,fh,fhB,roll);
    p.restore();
  }

  // ===== CENA 2 · preto · TwistReveal =====
  function s2(t){ YS=land?1:2.3;
    const szA=fit('além do',MAXW*0.7,150*S), szB=fit('óbvio.',land?W*0.62:MAXW*0.78,340*S);
    const wA=tw('além do',szA), wB=tw('óbvio.',szB);
    const cap=szB*0.74*YS, lsc=cap/wA, thick=szA*lsc*0.8*YS, gap=szB*0.09;
    const compW=thick+gap+wB, left=CX-compW/2;
    const k=eio((t-0.8)/0.65);
    // complemento: "além do óbvio." vira "o óbvio é só o começo." (o "óbvio" e o ponto são reaproveitados)
    const PH=CURTA?99:2.4, m=eio((t-PH)/0.5), gone=eio((t-PH)/0.35);
    const off=(str,sz)=> str? tw(str,sz)+TRK*sz : 0;
    const TF= land? TRK0 : -0.135;   // celular: letras mais juntas
    TRK=TF;
    const L= land? ['o óbvio é','só o começo.'] : ['o óbvio','é só o','começo.'];
    const szF=Math.min(fit(L.reduce((a,x)=>tw(x,szB)>tw(a,szB)?x:a),MAXW*0.94,szB), H*(land?0.62:0.7)/(L.length*0.95*YS)), lhF=szF*(land?0.95:0.8)*YS;
    const yF=i=>CY+(i-(L.length-1)/2)*lhF, xF=i=>CX-tw(L[i],szF)/2;
    const d0x=left+thick+gap+(TRK=TRK0,tw('óbvio',szB)+TRK0*szB); TRK=TF;
    let erot=0,esc=1,edx=0; const te=t-(PH+1.3); if(te>0){ const q=eiExpo(te/0.5); erot=q*3.4; esc=mix(1,0.12,q); edx=q*W*0.08; }
    const tw2=t-1.95, wob= tw2>0 ? 0.08*Math.sin(tw2*6.5)*Math.exp(-tw2*0.9) : 0;
    p.save(); p.translate(CX+edx,CY); p.rotate(erot+wob); p.scale(esc,esc); p.translate(-CX,-CY);
      const lx=mix(CX,left+thick/2,k), lr=-k*(Math.PI*2+Math.PI/2), ls=mix(1,lsc,k);
      TRK=TRK0;
      if(gone<1){ p.save(); p.globalAlpha=1-gone; p.translate(lx,CY+gone*szB*0.12*YS); p.rotate(lr); p.scale(ls,ls); line('além do',0,szA,WHITE,t,0.05,{mode:'pop',stg:0.06}); p.restore(); p.globalAlpha=1; }
      if(t<PH){ p.save(); p.translate(left+thick+gap,CY); line('óbvio.',0,szB,WHITE,t,1.2,{mode:'pop',stg:0.07,align:'left',dur:0.45,dot:ACID}); p.restore(); }
      else {
        // "óbvio" desliza e se ajusta ao seu lugar na frase
        TRK=TF; const x0=left+thick+gap, x1=xF(0)+off('o ',szF), sc=mix(1,szF/szB,m);
        TRK=mix(TRK0,TF,m); p.save(); p.translate(mix(x0,x1,m),mix(CY,yF(0),m)); p.scale(sc,sc); line('óbvio',0,szB,WHITE,99,0,{align:'left'}); p.restore(); TRK=TF;
        // o ponto turquesa sai do "óbvio." e vai fechar o "começo."
        const li=L.length-1, cx0=xF(li)+(land?off('só o ',szF):0), d1x=cx0+off('começo',szF), dq=eoExpo((t-(PH+0.2))/0.75), dsc=mix(1,szF/szB,dq);
        p.save(); p.translate(mix(d0x,d1x,dq),mix(CY,yF(li),dq)+Math.sin(Math.PI*dq)*-lhF*0.35); p.scale(dsc,dsc); line('.',0,szB,ACID,99,0,{align:'left'}); p.restore();
        // entrada breve das palavras novas
        p.save(); p.translate(xF(0),yF(0)); line('o',0,szF,WHITE,t,PH+0.3,{mode:'pop',align:'left',dur:0.35}); p.restore();
        if(land){ p.save(); p.translate(xF(0)+off('o óbvio ',szF),yF(0)); line('é',0,szF,WHITE,t,PH+0.38,{mode:'drop',align:'left',dur:0.35}); p.restore();
          p.save(); p.translate(xF(1),yF(1)); line('só o',0,szF,WHITE,t,PH+0.44,{mode:'drop',stg:0.04,align:'left',dur:0.35}); p.restore(); }
        else { p.save(); p.translate(xF(1),yF(1)); line('é só o',0,szF,WHITE,t,PH+0.38,{mode:'drop',stg:0.04,align:'left',dur:0.35}); p.restore(); }
        p.save(); p.translate(cx0,yF(li)); line('começo',0,szF,ACID,t,PH+0.55,{mode:'drop',stg:0.045,align:'left',dur:0.38}); p.restore();
      }
    p.restore(); TRK=TRK0;
  }

  // ===== CENA 3 · branco · RollingOut + foto =====
  const ROLE=['direção','criativa','motion','design'];
  function s3(t){ YS=land?1:1.5;
    const gx= land? W*0.33 : CX, gy= land? CY : H*0.29;
    let szN=fit('Fábinho', land?W*0.4:MAXW, 175*S);
    let szR=fit('criativa', land?W*0.25:MAXW*0.52, 125*S);
    // retrato: o conjunto (cargo + nome/papéis) precisa caber acima da foto; em tablet de pé reduz proporcionalmente
    if(!land){ const est=szR*0.98*YS*4 + szN*0.24*3.6; const sc=Math.min(1,(H*0.35)/est); szN*=sc; szR*=sc; }
    // geometria do conjunto; o isótipo (acima do nome) vira uma coluna à esquerda quando o nome gira e entra na largura
    const geo=()=>{ const wN=Math.max(tw('Fábinho',szN),tw('Amaral',szN)), lineR=szR*0.98*YS, hR=lineR*4, wR=Math.max(...ROLE.map(s=>tw(s,szR)));
      const lsc=(hR*0.96)/wN, thick=szN*1.72*lsc*0.92*YS, gap=szR*0.14, lh=szN*0.34*YS, yL=szN*0.9*YS+lh*0.7;
      const ext=Math.max(0,(yL+lh/2)*lsc-thick/2); return {wN,lineR,hR,wR,lsc,thick,gap,lh,yL,ext,compW:ext+thick+gap+wR}; };
    let G=geo();
    if(!land&&G.compW>W*0.94){ const sc=W*0.94/G.compW; szN*=sc; szR*=sc; G=geo(); }   // só se não couber: reduz tudo por igual
    const {wN,lineR,hR,wR,lsc,thick,gap,lh:LH,yL:YL,ext}=G, compW=G.compW, left=gx-compW/2+ext;
    const k=eio((t-1.05)/0.55), corner=eio((t-3.0)/0.5);
    let erot=0,edx=0,edy=0,esc=1; const te=t-3.8; if(te>0){ const q=eiExpo(te/0.48); erot=q*-1.7; edx=q*-W*0.55; edy=q*H*0.45; esc=mix(1,0.55,q); }
    // ---- choque das fotos ----
    const HIT=2.6, dt=t-HIT;
    const shake= dt>0 ? 16*S*Math.exp(-dt*16)*Math.sin(dt*95) : 0;          // tranco de câmera
    p.save(); p.translate(shake, shake*0.6);
    const px= land? W*0.77 : CX, ph= land? H*0.95 : H*0.54, pb= H;
    // A (cruzado): sobe, e no impacto estoura em luz e é arremessado
    const pe=eoBack((t-0.25)/0.7,1.15), pa=clamp((t-0.25)/0.12);
    if(dt<0.45){ const kk= dt>0 ? eoExpo(dt/0.32) : 0;
      photo(fig, px - kk*W*0.16, pb+(1-pe)*ph*0.8 - kk*H*0.06, ph, pa*(1-kk), -kk*0.4, 1+kk*0.18, 1+kk*14); }
    // B (aberto): entra voando acelerando, bate, recua e assenta; depois sai
    if(t>2.3){ const q=clamp((t-2.3)/(HIT-2.3)), start=W+ph*0.6;
      let bx = dt<0 ? mix(start, px-W*0.02, Math.pow(q,2.6)) : px - W*0.02*Math.exp(-dt*9)*Math.cos(dt*20);
      let brot = dt<0 ? mix(0.25,0,q) : 0.05*Math.exp(-dt*7)*Math.sin(dt*16);
      const tp=t-3.8; if(tp>0) bx+=eiExpo(tp/0.45)*W*0.75;
      photo(fig2, bx, pb, ph, 1, brot); }
    p.save(); p.translate(gx+edx,gy+edy); p.rotate(erot); p.scale(esc,esc); p.translate(-gx,-gy);
      const nx=mix(gx,left+thick/2,k), nr=-k*Math.PI/2, ns=mix(1,lsc,k);
      p.save(); p.translate(nx,gy); p.transform(1,corner*0.17,0,1,0,0); p.rotate(nr); p.scale(ns,ns);
        line('Fábinho',-szN*0.4*YS,szN,BLACK,t,0.05,{mode:'roll',stg:0.05});
        line('Amaral',szN*0.4*YS,szN,BLACK,t,0.4,{mode:'roll',stg:0.05});
        // isótipo discreto acima do nome: entra depois do nome, cai suave
        { const la=eoExpo(clamp((t-0.55)/0.45)); fal(0,-YL-(1-la)*LH*0.6,LH*1.15,BLACK,ACID,la); }
      p.restore();
      // cargo abaixo do nome: acompanha o conjunto (embaixo do nome; depois, embaixo dos papéis)
      { const ST=land?['Creative Director & Multidisciplinary Designer']:['Creative Director &','Multidisciplinary Designer'];
        const maxS=land?Math.min(compW*1.15,MAXW):MAXW*0.92; font(10,400); const w10=Math.max(...ST.map(x=>p.measureText(x).width));
        const szS=Math.min(szN*(land?0.17:0.24), 10*maxS/w10), sa=eoExpo(clamp((t-0.7)/0.4));
        const drop=(1-sa)*szS*0.6;
        // paisagem: desliza de baixo do nome para baixo dos papéis; retrato: troca para cima do conjunto (embaixo fica o retrato)
        const spots= land ? [[gy+mix(szN*0.98*YS, hR*0.56, k)+szS*0.9, 1]]
                          : [[gy+szN*0.98*YS+szS*0.9, 1-clamp(k*2)], [gy-hR*0.5-szS*(ST.length*1.3+0.8), clamp(k*2-1)]];
        if(sa>0){ p.save(); font(szS,400); p.fillStyle=BLACK; p.textAlign='center'; p.textBaseline='middle';
          if('letterSpacing' in p)p.letterSpacing=(-0.02*szS).toFixed(1)+'px';
          spots.forEach(([y,al])=>{ if(al<=0)return; p.globalAlpha=sa*0.82*al; ST.forEach((x,i)=>p.fillText(x,gx,y+drop+i*szS*1.3)); });
          if('letterSpacing' in p)p.letterSpacing='0px'; p.restore(); } }
      p.save(); p.translate(left+thick+gap,gy); p.transform(1,-corner*0.13,0,1,0,0);
        ROLE.forEach((s,i)=>line(s,(i-1.5)*lineR,szR,BLACK,t,1.45+i*0.2,{mode:'roll',stg:0.035,align:'left',dur:0.36}));
      p.restore();
    p.restore();
    p.restore(); // tranco
    // flash do impacto (estoura em branco e some)
    if(dt>0 && dt<0.35){ p.save(); p.setTransform(1,0,0,1,0,0); p.globalAlpha=0.95*Math.exp(-dt*12); p.fillStyle= dt<0.07 ? ACID : '#ffffff'; p.fillRect(0,0,W,H); p.restore(); }
  }

  // ===== CENA 4 · preto · BuildImpact + CTA =====
  function s4(t){ YS=land?1:1.9; t+=1.7;   // sem o "veja o trabalho": a cena começa direto em "portfólio"
    // tela final: PORTFÓLIO em destaque + nome, área e apoio (CTAs em HTML)
    const TL=['portfólio'];   // o "além do óbvio" fica para o fim do Manifesto, sem repetir
    const szP=Math.min(...TL.map(s=>fit(s,MAXW,300*S)), H*(land?0.3:0.4)/(TL.length*0.98*YS)), lh=szP*(land?1:0.98)*YS;
    const py= (land? CY-10*S : CY-H*0.0) - (TL.length-1)*lh/2;
    const tw2=t-2.7, wob= tw2>0 ? -0.06*Math.sin(tw2*9)*Math.exp(-tw2*3.2) : 0;
    p.save(); p.translate(CX,py+(TL.length-1)*lh/2); p.rotate(wob); p.translate(0,-(TL.length-1)*lh/2);
      TL.forEach((s,k)=>line(s,k*lh,szP,WHITE,t,2.15+k*0.3,{mode:'drop',stg:0.05,dur:0.4}));
    p.restore();
    // só o isótipo FAL (branco, ponto turquesa) acima de "portfólio"; os botões ficam em HTML
    const ma=clamp((t-2.75)/0.4);
    if(ma>0){ const hF=Math.round((land?62:84)*S), gapF=szP*(land?0.22:0.2), up=(1-eoExpo(ma))*hF*0.5;
      fal(CX, py-szP*0.52*YS-gapF-hF*0.575+up, hF*1.15, WHITE, ACID, ma); }
  }

  // ---------- timeline + corte diagonal entre cenas ----------
  const SC=CURTA?[{d:2.75,bg:BLACK,f:s2},{d:1.95,bg:BLACK,f:s4,last:true}]:[{d:3.4,bg:BLACK,f:s0},{d:3.45,bg:WHITE,f:s1},{d:4.45,bg:BLACK,f:s2},{d:4.4,bg:WHITE,f:s3},{d:2.3,bg:BLACK,f:s4,last:true}];
  const TOTAL=SC.reduce((a,s)=>a+s.d,0), CTA_T=CURTA?Infinity:TOTAL-0.75;
  function at(t){ let a=0,i=0; for(;i<SC.length-1;i++){ if(t<a+SC[i].d)break; a+=SC[i].d; } return {i,tl:t-a}; }
  // tela dividida preto | verde: entra fechando, sai cada cor para um lado
  const TIN=0.2, TOUT=0.32, OPEN=0.42;
  function split(q,out){ const p=g; q=clamp(q); if(!out&&q<=0||out&&q>=1)return; p.setTransform(1,0,0,1,0,0); p.globalAlpha=1;
    const e=out?eio(q):eio(q);
    if(land){ const hw=W/2+2;
      const by= out?0:-(1-e)*H, gy= out?0:(1-e)*H, bx= out?-e*hw:0, gx= out?e*hw:0;
      p.fillStyle=BLACK; p.fillRect(bx-1,by,hw,H); p.fillStyle=ACID; p.fillRect(W/2+gx-1,gy,hw+1,H);
    } else { const hh=H/2+2;
      const bx= out?0:-(1-e)*W, gx= out?0:(1-e)*W, by= out?-e*hh:0, gy= out?e*hh:0;
      p.fillStyle=BLACK; p.fillRect(bx,by-1,W,hh); p.fillStyle=ACID; p.fillRect(gx,H/2+gy-1,W,hh+1);
    }
  }
  function render(t){
    t=clamp(t,0,TOTAL); const {i,tl}=at(t), s=SC[i];
    p.setTransform(1,0,0,1,0,0); p.globalAlpha=1; p.fillStyle=s.bg; p.fillRect(0,0,W,H);
    s.f(tl);
  }
  function panels(t){   // desenhado por cima, sem motion blur: borda limpa
    t=clamp(t,0,TOTAL); const {i,tl}=at(t), s=SC[i];
    if(i===0 && tl<OPEN+0.08) split((tl-0.08)/OPEN,true);           // abre o filme
    else if(i>0 && tl<TOUT) split(tl/TOUT,true);                     // sai: preto p/ um lado, verde p/ o outro
    if(!s.last && tl>s.d-TIN) split((tl-(s.d-TIN))/TIN,false);       // fecha a cena
  }
  // motion blur real: média de sub-frames (obturador), como no After Effects
  const N=7, SHUT=0.042, SPEED=1.6;   // ritmo geral (1 = original)
  function frame(t){
    for(let k=0;k<N;k++){ render(Math.max(0,t-SHUT*(k/(N-1)))); g.globalAlpha=1/(k+1); g.drawImage(L,0,0); }
    g.globalAlpha=1; panels(t);
  }

  // ---------- controle (site) ----------
  const cta=document.getElementById('intro-cta'), acts=document.getElementById('intro-actions'), talk=document.getElementById('intro-talk'), skip=document.getElementById('intro-skip');
  let start=0, raf=0, elapsed=0, playing=false, lastBg='', ended=false;
  function paint(t){
    frame(t);
    const bg=SC[at(clamp(t,0,TOTAL-1e-4)).i].bg;
    if(bg!==lastBg){ root.style.background=bg; root.classList.toggle('dark',bg===BLACK); lastBg=bg; }
    acts.classList.toggle('on', t>=CTA_T);
  }
  function tick(now){ if(!playing)return; elapsed=(now-start)/1000*SPEED; if(elapsed>=TOTAL){ paint(TOTAL); playing=false; ended=true; if(CURTA)setTimeout(done,350); return; } paint(elapsed); raf=requestAnimationFrame(tick); }
  function done(){ playing=false; cancelAnimationFrame(raf); window.__introDone(); }
  skip.addEventListener('click',done);
  cta.addEventListener('click',e=>{ e.preventDefault(); done(); });
  talk.addEventListener('click',()=>{ done(); });   // abre o WhatsApp e já libera o site por trás
  addEventListener('keydown',e=>{ if(e.key==='Escape'||(ended&&(e.key==='Enter'||e.key===' '||e.key==='ArrowDown'||e.key==='PageDown'))) done(); });
  root.addEventListener('wheel',e=>{ if(ended&&e.deltaY>0) done(); },{passive:true});
  let ty=0; root.addEventListener('touchstart',e=>{ ty=e.touches[0].clientY; },{passive:true});
  root.addEventListener('touchmove',e=>{ if(ended&&ty-e.touches[0].clientY>40) done(); },{passive:true});
  document.addEventListener('visibilitychange',()=>{ if(document.hidden){ if(playing){ cancelAnimationFrame(raf); playing='paused'; } } else if(playing==='paused'){ playing=true; start=performance.now()-elapsed*1000/SPEED; raf=requestAnimationFrame(tick); } });
  if(location.search.indexOf('introtest')>-1){ window.__btSeek=t=>{ cancelAnimationFrame(raf); playing=false; paint(t); }; window.__btTotal=TOTAL; }
  const fontsReady=document.fonts&&document.fonts.load ? Promise.all([document.fonts.load(`700 100px "Space Mono"`),document.fonts.load(`400 24px "Space Mono"`)]).catch(()=>{}) : Promise.resolve();
  const imgReady=Promise.all((CURTA?[]:[figImg,fig2Img]).map(im=>im.decode?im.decode().catch(()=>{}):Promise.resolve())).then(()=>{ fig=fadeBottom(figImg,0.24); fig2=fadeBottom(fig2Img,0.24); });
  Promise.all([fontsReady,imgReady]).then(()=>{
    if(window.__introOver)return;
    window.__introStarted=true; root.classList.add('run');
    if(location.search.indexOf('introtest')>-1){ paint(0); return; }
    playing=true; start=performance.now(); raf=requestAnimationFrame(tick);
  });
})();
