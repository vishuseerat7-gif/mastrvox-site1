
(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root=$('#root'),block=$('#block'),stage=$('#stage'),fan=$('#fan'),logo=$('#logo'),shine=$('#shine'),zr=$('#zr'),cv=$('#fx'),ctx=cv.getContext('2d');
  var coarse=matchMedia('(pointer: coarse)').matches;
  if(coarse)$('#hintt').textContent='Tap the logo';

  var wm=$('.l.word img').src;$('#footword').src=wm;var hw=$('#hword');if(hw)hw.src=wm;
  var tk='';for(var q=0;q<2;q++)['SEO','Social Media','Performance Ads','Content','Branding','Websites'].forEach(function(t){tk+='<span>'+t+'</span>'});
  tk+=tk;$('#tick').innerHTML=tk;

  /* ═══ peacock tail: procedural, ultra-detailed feathers on canvas ═══ */
  var BX=500,BY=640,eyes=[],fx=fan.getContext('2d'),KC=1,SPR={};
  function rr(n){var x=Math.sin(n*127.1+311.7)*43758.5453;return x-Math.floor(x)}
  var TE=.82;
  function hwf(t,Wm){var w=Wm*(.16+.84*Math.sin(Math.PI*Math.pow(Math.min(1,t),2.4)));return t>.93?w*Math.max(0,(1-t)/.07):w}
  var ST=[[0,[120,8,8]],[.3,[176,20,20]],[.48,[205,42,30]],[.56,[246,222,150]],[.7,[252,238,182]],[.78,[228,152,52]],[.95,[190,102,26]],[1.03,[255,212,84]],[1.16,[255,198,70]]];
  function zc(d){if(d>=1.16)return null;for(var i=1;i<ST.length;i++)if(d<=ST[i][0]){var a=ST[i-1],b=ST[i],f=(d-a[0])/(b[0]-a[0]);return[a[1][0]+(b[1][0]-a[1][0])*f,a[1][1]+(b[1][1]-a[1][1])*f,a[1][2]+(b[1][2]-a[1][2])*f]}return ST[ST.length-1][1]}
  function bake(Lm,R,seed,k,CV){
    var Wm=R*1.42,Rx=R*1.05,Ry=R*1.3,ey0=-TE*Lm;
    function xs(t){return CV*t*t}
    var W=Math.ceil((2*(Wm*1.9+CV)+30)*k),H=Math.ceil((Lm+30)*k),c=document.createElement('canvas');c.width=W;c.height=H;
    var g=c.getContext('2d'),baseY=H-6*k;g.translate(W/2-CV*.5*k,baseY);g.scale(k,k);g.lineCap='round';
    var N=900,s,i,j,t,tt,r,hw,y,ex,ey,cxp,cyp,sx,h,l,gr,pass,lw,M=9,u,bl,px0,py0,px1,py1,d,col,fj,z,reach,xe=xs(TE);
    var zs=[1.16,1.03,.95,.78,.7,.56,.48,.3];
    for(i=0;i<zs.length;i++){col=zc(zs[i]-.02)||[255,198,70];g.beginPath();g.ellipse(xe,ey0,Rx*zs[i],Ry*zs[i],0,0,6.2832);g.fillStyle='rgba('+col[0]+','+col[1]+','+col[2]+',.82)';g.fill()}
    for(pass=0;pass<2;pass++){
      for(i=0;i<N;i++){
        t=.01+(i+rr(seed*9+i))/N*.98;y=-t*Lm;sx=xs(t);
        for(s=-1;s<=1;s+=2){
          r=rr(seed*1000+i*2+(s>0?1:0));
          hw=hwf(t,Wm);if(hw<.5)continue;
          h=t<.4?28+t*22:t<.8?37+(t-.4)*6:39+(t-.8)*20;
          l=(t<.4?32:36+t*12)+(r-.5)*26;
          if(pass===0){
            /* loose wisps hanging outside the vane (edges + lower part), like the separated barbs on a real train feather */
            if(r<.55||t>.88)continue;
            reach=hw*(1.2+r*.8);tt=Math.min(.97,t+hw/Lm*(1.4+r));ex=s*reach+xs(tt);ey=-tt*Lm+ (t<.5?(.5-t)*40:0);cxp=sx+s*reach*.9;cyp=y+(ey-y)*.3;
            g.strokeStyle='hsla('+(h+2)+',80%,'+(l*.95)+'%,.5)';g.lineWidth=.45;g.beginPath();g.moveTo(sx,y);g.quadraticCurveTo(cxp,cyp,ex,ey);g.stroke();continue}
          /* main barb: leaves the (curved) rachis, sweeps outward then up, tip lands on the vane outline */
          tt=Math.min(.994,t+hw/Lm*2.6*(1-.3*t));reach=hwf(tt,Wm)*(.92+.08*r);
          ex=s*reach+xs(tt);ey=-tt*Lm;ey+=(r-.5)*5;ex+=(rr(seed*77+i*3+s)-.5)*3;cxp=sx+s*reach*(.74+.12*rr(seed*31+i));cyp=y+(ey-y)*(.2+.1*r)+(r-.5)*7;
          lw=.3+r*.42;
          g.strokeStyle='rgba(60,14,0,.12)';g.lineWidth=lw+.45;g.beginPath();g.moveTo(sx,y);g.quadraticCurveTo(cxp,cyp,ex,ey);g.stroke();
          if(t>.5){
            px0=sx;py0=y;fj=.86+.28*r;
            for(j=1;j<=M;j++){u=j/M;bl=1-u;px1=bl*bl*sx+2*u*bl*cxp+u*u*ex;py1=bl*bl*y+2*u*bl*cyp+u*u*ey;
              d=Math.hypot(((px0+px1)/2-xe)/Rx,(((py0+py1)/2)-ey0)/Ry);z=zc(d);
              g.strokeStyle=z?'rgba('+Math.min(255,z[0]*fj|0)+','+Math.min(255,z[1]*fj|0)+','+Math.min(255,z[2]*fj|0)+','+(d<1.0?.8:.92)+')'
                :'hsla('+(h+4)+',96%,'+(l*(.78+.35*u))+'%,.92)';
              g.lineWidth=lw;g.beginPath();g.moveTo(px0,py0);g.lineTo(px1,py1);g.stroke();px0=px1;py0=py1}
          }else{
            gr=g.createLinearGradient(sx,y,ex,ey);
            gr.addColorStop(0,'hsla('+(h-8)+',75%,22%,.95)');gr.addColorStop(.4,'hsla('+(h-3)+',88%,'+(l*.88)+'%,.95)');
            gr.addColorStop(.8,'hsla('+h+',96%,'+l+'%,.95)');gr.addColorStop(1,'hsla('+(48+r*6)+',100%,'+(62+r*10)+'%,.85)');
            g.strokeStyle=gr;g.lineWidth=lw;g.beginPath();g.moveTo(sx,y);g.quadraticCurveTo(cxp,cyp,ex,ey);g.stroke();
          }
          /* frayed tip: each barb splits into fine filaments */
          if(r>.3){g.strokeStyle='hsla('+(h+8)+',90%,'+(l+16)+'%,.5)';g.lineWidth=.22;g.beginPath();var fa=Math.atan2(ey-cyp,ex-cxp);for(var q=-1;q<=1;q+=2){g.moveTo(ex,ey);g.lineTo(ex+Math.cos(fa+q*.45)*(3+r*4),ey+Math.sin(fa+q*.45)*(3+r*4))}g.stroke()}
          /* herringbone barbules */
          if(r>.12){g.strokeStyle='hsla('+(h+6)+',95%,'+(l+14)+'%,.3)';g.lineWidth=.2;g.beginPath();
            for(u=.1;u<.97;u+=.09){bl=1-u;var bx=bl*bl*sx+2*u*bl*cxp+u*u*ex,by=bl*bl*y+2*u*bl*cyp+u*u*ey,tx=2*bl*(cxp-sx)+2*u*(ex-cxp),ty=2*bl*(cyp-y)+2*u*(ey-cyp),tl=Math.hypot(tx,ty)||1;tx/=tl;ty/=tl;
              g.moveTo(bx,by);g.lineTo(bx+(tx*.55-ty*.83)*1.6+tx*1.6,by+(ty*.55+tx*.83)*1.6+ty*1.6);
              g.moveTo(bx,by);g.lineTo(bx+(tx*.55+ty*.83)*1.6+tx*1.6,by+(ty*.55-tx*.83)*1.6+ty*1.6)}
            g.stroke()}
        }
      }
    }
    /* slim curved rachis: dark bronze at the base, bright gold higher up, hidden inside the eye */
    gr=g.createLinearGradient(0,0,0,-Lm);gr.addColorStop(0,'#5a3608');gr.addColorStop(.4,'#b8801c');gr.addColorStop(.6,'rgba(240,200,100,.85)');gr.addColorStop(.72,'rgba(240,200,100,0)');gr.addColorStop(.95,'rgba(240,200,100,0)');gr.addColorStop(1,'rgba(240,200,100,0)');
    g.strokeStyle=gr;g.lineWidth=.95;g.beginPath();g.moveTo(0,4);for(i=0;i<=40;i++){t=i/40*.995;g.lineTo(xs(t),-t*Lm)}g.stroke();
    g.setTransform(1,0,0,1,0,0);
    if('filter' in g){var tmp=document.createElement('canvas');tmp.width=W;tmp.height=H;var tg=tmp.getContext('2d');tg.filter='blur('+(2.2*k)+'px)';tg.drawImage(c,0,0);g.globalCompositeOperation='destination-over';g.globalAlpha=.55;g.drawImage(tmp,0,0);g.globalAlpha=1}
    g.globalCompositeOperation='source-atop';
    var sh=g.createLinearGradient(0,baseY,W,baseY-Lm*k*.5);
    sh.addColorStop(0,'rgba(255,230,140,0)');sh.addColorStop(.45,'rgba(255,245,190,.2)');sh.addColorStop(.6,'rgba(255,236,160,0)');sh.addColorStop(1,'rgba(255,200,90,.08)');
    g.fillStyle=sh;g.fillRect(0,0,W,H);
    g.globalCompositeOperation='destination-in';
    var fd=g.createLinearGradient(0,baseY,0,baseY-Lm*k*.1);fd.addColorStop(0,'rgba(0,0,0,.2)');fd.addColorStop(1,'rgba(0,0,0,1)');g.fillStyle=fd;g.fillRect(0,0,W,H);
    return{c:c,W:W,H:H,baseY:baseY,Lm:Lm,k:k,CV:CV,ox:CV*.5}
  }
  function ell(g,rx,ry,fill){g.beginPath();g.ellipse(0,0,rx,ry,0,0,6.2832);g.fillStyle=fill;g.fill()}
  function rad(g,x,y,r0,r1,stops,sy){var q=g.createRadialGradient(x,y,r0,x,y,r1);for(var i=0;i<stops.length;i+=2)q.addColorStop(stops[i],stops[i+1]);return q}
  function drawGaze(g,R,px,py,near,blink,lid){
    var rx=R,ry=R*1.3,sq=Math.max(.15,1-blink*.85-lid*1.1),sc=.26+.07*near;
    g.save();g.translate(px*.7,py*.7);g.scale(1,sq);
    var q=g.createRadialGradient(0,0,0,0,0,rx*sc*2.1);q.addColorStop(0,'rgba(22,0,0,.97)');q.addColorStop(.55,'rgba(40,2,2,.9)');q.addColorStop(1,'rgba(60,4,4,0)');
    g.beginPath();g.ellipse(0,0,rx*sc*2.1,ry*sc*2.1,0,0,6.2832);g.fillStyle=q;g.fill();
    g.beginPath();g.ellipse(-rx*.1,-ry*.12,rx*.07,ry*.05,-.5,0,6.2832);g.fillStyle='rgba(255,255,255,.7)';g.fill();
    g.restore()}

  function build(){return;var S=stage.clientWidth||600,dpr=Math.min(window.devicePixelRatio||1,1.75),w=Math.round(S*dpr);fan.width=fan.height=w;KC=w/1000;SPR={B:[],F:[]};
    for(var v=0;v<3;v++){SPR.B.push(bake(440,34,v+1,KC,[14,26,38][v]))}
    eyes.forEach(function(e){e.spr=SPR[e.row][e.vi]})}
  var n,i,fi=0,idx=0;
  function add(row,i,a,L,R,kk,vi){var r0=a*Math.PI/180;eyes.push({a:a,rad:r0,L:L,x:BX+L*Math.sin(r0),y:BY-L*Math.cos(r0),R:R,row:row,kk:kk,vi:vi,o:0,v:0,f:0,bt:-9e9,bd:Math.abs(a)*7+(row==='F'?40:0),ph:rr(i*7+(row==='F'?99:0))*6.28,idx:idx++,near:0,lx:0,ly:0})}
  build();var rz;addEventListener('resize',function(){clearTimeout(rz);rz=setTimeout(build,250)});

  var cx=BX,cy=900,pcx=cx,pcy=cy,lastMove=0,vis=true,openAt=null,smx=0,smy=0;
  function aim(clientX,clientY){var r=fan.getBoundingClientRect();cx=(clientX-r.left)/r.width*1000;cy=(clientY-r.top)/r.height*1000;lastMove=performance.now()}
  function kick(amp){eyes.forEach(function(e,j){setTimeout(function(){e.v+=(j%2?1:-1)*amp},j*16)})}
  function eob(c){var u=c-1;return 1+2.70158*u*u*u+1.70158*u*u}
  function tick(now){
    requestAnimationFrame(tick);if(!vis||document.hidden)return;
    if(openAt===null){if(root.classList.contains('open'))openAt=reduce?-9e5:now;else{fx.setTransform(1,0,0,1,0,0);fx.clearRect(0,0,fan.width,fan.height);return}}
    var mvx=cx-pcx,mvy=cy-pcy;pcx=cx;pcy=cy;
    var mx=parseFloat(stage.style.getPropertyValue('--mx'))||0,my=parseFloat(stage.style.getPropertyValue('--my'))||0;smx+=(mx-smx)*.08;smy+=(my-smy)*.08;
    var idle=now-lastMove,sleep=idle>4000?Math.min(1,(idle-4000)/1800)*.5:0;
    fx.setTransform(1,0,0,1,0,0);fx.clearRect(0,0,fan.width,fan.height);fx.setTransform(KC,0,0,KC,0,0);
    for(var row=0;row<2;row++){
      var rw=row?'F':'B',ox=row?9*smx:-12*smx,oy=row?6*smy:-7*smy;
      for(var j=0;j<eyes.length;j++){var e=eyes[j];if(e.row!==rw)continue;
        var q=Math.max(0,Math.min(1.2,(now-openAt-e.idx*38)/1150)),qe=q>=1.2?1:eob(Math.min(1,q)),al=Math.min(1,q*2.6);if(al<=0)continue;
        var dx=cx-e.x,dy=cy-e.y,dist=Math.hypot(dx,dy),near=Math.exp(-Math.pow(dist/300,2)),touch=Math.exp(-Math.pow(dist/120,2));
        var ux=Math.sin(e.rad),uy=-Math.cos(e.rad),cr=ux*dy-uy*dx,side=cr>0?-1:1;
        var target=side*touch*13,push=(-mvx*uy+mvy*ux)*touch*.05;
        e.v+=(target-e.o)*.03+push*.5;e.v*=.935;e.o+=e.v;
        var sw=Math.sin(now/1500+e.ph),ang=(e.a+smx*e.kk*.5)*qe+sw*.25,bend=e.o+Math.sin(now/1500+e.ph*1.3)*1.3,sc=.12+.88*Math.min(1,qe);
        var mir=e.a<0?-1:1,sp=e.spr,r=e.L/sp.Lm,ns=16,SH=Math.ceil(sp.H/ns),k=sp.k,sy,sh,dt,db,tc;
        fx.save();fx.globalAlpha=al;fx.translate(BX+ox,BY+oy);fx.rotate(ang*Math.PI/180);fx.scale(sc*mir,sc);
        for(sy=0;sy<sp.H;sy+=SH){sh=Math.min(SH,sp.H-sy);dt=sp.baseY-sy;if(dt<=0)continue;db=dt-sh;tc=Math.max(0,Math.min(1,((dt+db)/2)/(sp.Lm*k)));
          fx.drawImage(sp.c,0,sy,sp.W,sh,-sp.W/2/k+sp.ox+bend*tc*tc+Math.sin(now/620+e.ph+tc*4.6)*2.6*Math.pow(tc,2),-dt/k*r,sp.W/k,sh/k*r+.7)}
        /* eye at the bent tip */
        var cb=bend+sp.CV,bx=cb*TE*TE+Math.sin(now/620+e.ph+TE*4.6)*2.6*TE*TE,byy=e.L*TE,tb=Math.atan2(2*cb*TE,e.L),aR=ang*Math.PI/180;fx.translate(bx,-byy);fx.rotate(tb);
        var th=aR+tb*mir,cs=Math.cos(th),sn=Math.sin(th),wx=BX+ox+sc*(bx*mir*Math.cos(aR)+byy*Math.sin(aR)),wy=BY+oy+sc*(bx*mir*Math.sin(aR)-byy*Math.cos(aR));
        var ddx=cx-wx,ddy=cy-wy,lx=ddx*cs+ddy*sn,ly=-ddx*sn+ddy*cs,d=Math.hypot(lx,ly)||1,m=e.R*.2*Math.min(1,d/230);
        var bt=now-e.bt,bl=bt>0&&bt<420?1-Math.abs(bt-210)/210:0,want=Math.max(sleep,.16*(1-near)*(idle<4000?1:0));e.f+=(want-e.f)*.12;
        drawGaze(fx,e.R,lx/d*m*mir,ly/d*m*1.1,near,bl,e.f);
        fx.restore()}
    }
  }
  requestAnimationFrame(tick);
  new IntersectionObserver(function(en){vis=en[0].isIntersecting},{threshold:0}).observe(block);

  /* ═══ interactions ═══ */
  var lr;
  function setMouse(e){var r=block.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;
    stage.style.setProperty('--mx',Math.max(-1,Math.min(1,x*2)).toFixed(3));stage.style.setProperty('--my',Math.max(-1,Math.min(1,y*2)).toFixed(3))}
  addEventListener('pointermove',function(e){if(e.pointerType==='touch')return;aim(e.clientX,e.clientY);
    var b=logo.getBoundingClientRect(),hx=((e.clientX-(b.left+b.width/2))/(innerWidth*.4)),hy=((e.clientY-(b.top+b.height*.2))/(innerHeight*.4));
    logo.style.setProperty('--hx',Math.max(-1,Math.min(1,hx)).toFixed(3));logo.style.setProperty('--hy',Math.max(-1,Math.min(1,hy)).toFixed(3));
    if(block.matches(':hover'))setMouse(e)},{passive:true});
  block.addEventListener('pointerleave',function(){stage.style.setProperty('--mx',0);stage.style.setProperty('--my',0);logo.style.setProperty('--sp',0)});
  block.addEventListener('pointerenter',function(){logo.style.setProperty('--sp',1)});

  function blinkWave(){var nw=performance.now();eyes.forEach(function(e){e.bt=nw+e.bd})}
  function burst(x,y){shine.classList.remove('zap');logo.classList.remove('zap');zr.classList.remove('go');void block.offsetWidth;shine.classList.add('zap');logo.classList.add('zap');zr.classList.add('go');
    
    blinkWave();kick(7);sparks(x,y,46,5.6,.12);sparks(x,y,18,2.6,.05)}
  block.addEventListener('click',function(e){var r=block.getBoundingClientRect();if(coarse)aim(e.clientX,e.clientY);burst(e.clientX-r.left,e.clientY-r.top)});
  block.setAttribute('tabindex','0');block.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();burst(block.offsetWidth/2,block.offsetHeight*.55)}});
  setInterval(function(){if(!document.hidden&&root.classList.contains('open'))blinkWave()},6500);

  /* ═══ canvas: dust + sparks inside the block ═══ */
  var W=0,H=0,dpr=Math.min(devicePixelRatio||1,2),parts=[],dust=[],t0=performance.now();
  function size(){W=block.offsetWidth;H=block.offsetHeight;cv.width=W*dpr;cv.height=H*dpr;ctx.setTransform(dpr,0,0,dpr,0,0);while(dust.length<34)dust.push(mkD(true))}
  function mkD(i){return{x:Math.random()*W,y:i?Math.random()*H:H+8,r:Math.random()*1.6+.5,v:Math.random()*.3+.1,ph:Math.random()*6.28,dx:(Math.random()-.5)*.15}}
  function sparks(x,y,n,pw,g){for(var i=0;i<n;i++){var a=Math.random()*6.283,s=(Math.random()*.7+.3)*pw;parts.push({x:x,y:y,vx:Math.cos(a)*s,vy:Math.sin(a)*s-pw*.25,g:g,life:1,d:Math.random()*.014+.01,r:Math.random()*2+.8})}}
  function frame(now){ctx.clearRect(0,0,W,H);ctx.globalCompositeOperation='lighter';
    var k=reduce?1:Math.min(1,Math.max(0,(now-t0-1800)/1200));
    for(var i=0;i<dust.length;i++){var d=dust[i];d.y-=d.v;d.x+=d.dx+Math.sin(now/1500+d.ph)*.1;if(d.y<-8){dust[i]=mkD(false);continue}
      ctx.fillStyle='rgba(255,215,120,'+((.25+.35*Math.pow(Math.sin(now/700+d.ph),2))*k).toFixed(3)+')';ctx.beginPath();ctx.arc(d.x,d.y,d.r,0,6.283);ctx.fill()}
    for(var j=parts.length-1;j>=0;j--){var p=parts[j];p.x+=p.vx;p.y+=p.vy;p.vy+=p.g;p.vx*=.985;p.life-=p.d;if(p.life<=0){parts.splice(j,1);continue}
      var gr=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.r*4);gr.addColorStop(0,'rgba(255,240,180,'+p.life.toFixed(2)+')');gr.addColorStop(1,'rgba(245,184,46,0)');
      ctx.fillStyle=gr;ctx.beginPath();ctx.arc(p.x,p.y,p.r*4,0,6.283);ctx.fill()}
    ctx.globalCompositeOperation='source-over';requestAnimationFrame(frame)}
  size();addEventListener('resize',size);requestAnimationFrame(frame);

  /* ═══ intro sequence ═══ */
  function open(){root.classList.add('open')}
  if(reduce){root.classList.remove('play');open();root.classList.add('live')}
  else{
    setTimeout(function(){var bw=function(f,g){return{x:W*f,y:H*g}}},0);
    setTimeout(function(){sparks(W/2,H*.62,40,5,.12)},1500);
    setTimeout(open,2000);
    setTimeout(function(){sparks(W/2,H*.5,60,6.2,.03)},2100);
    setTimeout(function(){root.classList.add('live')},4300);
    setTimeout(blinkWave,4000);
  }


  /* ═══ mini logo in header tile ═══ */
  (function(){var ml=$('#ml');['head','body','f1','f2','f3'].forEach(function(k){var s=$('#logo .l.'+k);if(!s)return;var c=s.cloneNode(true);c.className='l';ml.appendChild(c)})})();

  /* ═══ VIRAL REELS: PS5-style fan carousel ═══ */
  (function(){
    var cf=$('#cf'),ps=$('#ps'),dotsEl=$('#dots');
    var D=[
      {c:'Streetwear Drop',t:'Cyber-Gold Rebellion',d:'Kinetic type, beat-synced cuts and a hook in the first 1.5 seconds.',amb:'#c9921a',glow:'rgba(245,184,46,.55)',tag:'Streetwear'},
      {c:'Brand Launch',t:'MASTRVOX Identity Reveal',d:'A logo reveal built to be remembered, with sound design and a clean call to action.',amb:'#c80b0b',glow:'rgba(230,30,30,.6)',tag:'Brand'},
      {c:'Food & Cafe',t:'Fresh Brew Friday',d:'Appetite-first close-ups, quick pacing and offers that drive walk-ins.',amb:'#e0801f',glow:'rgba(255,150,40,.55)',tag:'Cafe'},
      {c:'Real Estate',t:'Skyline Walkthrough',d:'Cinematic property tours edited for saves, shares and enquiries.',amb:'#c4380e',glow:'rgba(230,90,30,.55)',tag:'Property'},
      {c:'Beauty',t:'Golden Hour Glow',d:'Texture-led product storytelling with creator-style hooks and clear offers.',amb:'#e8b04a',glow:'rgba(255,214,120,.6)',tag:'Beauty'}];
    var eyeSvg='<svg class="eye" viewBox="-60 -80 120 160"><ellipse rx="52" ry="72" fill="#7a0000"/><ellipse rx="44" ry="62" fill="#f5b82e" stroke="#fff3c4" stroke-width="2"/><ellipse rx="33" ry="46" fill="#c4000f"/><ellipse rx="22" ry="31" fill="#fff4d6"/><ellipse rx="13" ry="19" fill="#8a0000"/><circle r="7" fill="#220000"/><circle cx="-3" cy="-4" r="2.4" fill="#fff"/></svg>';
    function art(i){switch(i){
      case 0:return '<div class="art a0"><i class="sun"></i><i class="band"></i><span class="big">DROP</span></div>';
      case 1:return '<div class="art a1"><i class="rg"></i><div class="lg" id="plg"></div></div>';
      case 2:return '<div class="art a2"><i class="ball"></i><span class="big">FRESH</span><svg viewBox="0 0 120 130"><path d="M30 24c-8 10 8 14 0 26M52 18c-8 10 8 14 0 26M74 24c-8 10 8 14 0 26" fill="none" stroke="#9a0000" stroke-width="5" stroke-linecap="round"/><path d="M14 62h88l-8 46a20 20 0 0 1-20 16H42a20 20 0 0 1-20-16z" fill="#7a0000"/><path d="M102 74h8a14 14 0 0 1 0 30h-12" fill="none" stroke="#7a0000" stroke-width="8"/><ellipse cx="58" cy="62" rx="44" ry="8" fill="#f5b82e"/></svg></div>';
      case 3:return '<div class="art a3"><i class="moon"></i><span class="big">HOME</span><svg viewBox="0 0 300 190" preserveAspectRatio="xMidYMax slice"><g fill="#f5b82e" opacity=".92"><rect x="10" y="90" width="42" height="100"/><rect x="58" y="50" width="36" height="140"/><rect x="100" y="110" width="50" height="80"/><rect x="156" y="30" width="40" height="160"/><rect x="202" y="80" width="44" height="110"/><rect x="252" y="120" width="40" height="70"/></g><g fill="#7a1010"><rect x="20" y="104" width="8" height="10"/><rect x="34" y="104" width="8" height="10"/><rect x="68" y="66" width="8" height="10"/><rect x="68" y="90" width="8" height="10"/><rect x="166" y="48" width="8" height="10"/><rect x="180" y="72" width="8" height="10"/><rect x="166" y="96" width="8" height="10"/><rect x="214" y="98" width="8" height="10"/><rect x="228" y="122" width="8" height="10"/><rect x="112" y="128" width="8" height="10"/></g></svg></div>';
      case 4:return '<div class="art a4">'+eyeSvg+'<span class="big">GLOW</span></div>';}}
    D.forEach(function(d,i){var el=document.createElement('div');el.className='pc';el.setAttribute('role','group');el.setAttribute('aria-label','Reel '+(i+1)+' of '+D.length+': '+d.t);
      el.innerHTML=art(i)+'<div class="pshade"></div><span class="chip l">'+d.tag+'</span><span class="chip r">9:16 &middot; Sample</span>'
        +'<button class="pplay" aria-label="Play preview" tabindex="-1"><svg class="pp" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg><svg class="pa" viewBox="0 0 24 24"><path d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button>'
        +'<div class="pcap"><small>'+d.c+'</small><b>'+d.t+'</b><div class="pbar"><i></i></div></div>';
      el._d=d;el._i=i;el._prev=0;cf.appendChild(el);
      var b=document.createElement('button');b.setAttribute('aria-label','Go to reel '+(i+1));b.addEventListener('click',function(){go(i)});dotsEl.appendChild(b)});
    // logo poster: clone real logo layers
    var plg=$('#plg');if(plg){$$('#logo .l').forEach(function(s){var c=s.cloneNode(true);c.className='l';plg.appendChild(c)})}
    var cards=$$('.pc',cf),dots=$$('button',dotsEl),N=D.length,cur=1,tmr=null,hover=false,vis=true;
    function lay(init){var cw=cards[0].offsetWidth,sp=cw*(innerWidth<700?.55:.8);
      cards.forEach(function(c,i){var d=((i-cur)%N+N)%N;if(d>N/2)d-=N;var a=Math.abs(d),wrap=Math.abs(d-c._prev)>2.5;
        if(wrap&&!init){c.classList.add('nt')}
        var x=d*sp+(a>1?Math.sign(d)*cw*.04:0);
        c.style.setProperty('--x',x+'px');c.style.setProperty('--z',(-a*150)+'px');c.style.setProperty('--ry',(-d*(innerWidth<700?30:36))+'deg');
        c.style.setProperty('--s',(1-a*.11).toFixed(3));c.style.setProperty('--b',(a*2.4)+'px');c.style.setProperty('--br',(1-a*.2).toFixed(2));
        c.style.setProperty('--o',a>2?0:1);c.style.setProperty('--zi',10-a);c.style.setProperty('--glow',c._d.glow);
        c.classList.toggle('act',d===0);c.style.pointerEvents=a>2?'none':'auto';c.setAttribute('aria-hidden',a>1?'true':'false');
        if(d!==0)c.classList.remove('playing');
        c._prev=d;
        if(wrap&&!init){void c.offsetWidth;c.classList.remove('nt')}});
      var D0=D[cur];ps.style.setProperty('--amb',D0.amb);$('#ic').textContent=D0.c;$('#it').textContent=D0.t;$('#id').textContent=D0.d;
      $('#st').innerHTML='Now showing: <b>Reel '+(cur+1)+' of '+N+'</b> &bull; '+D0.c+' &bull; 9:16';dots.forEach(function(b,i){b.classList.toggle('on',i===cur)})}
    function go(i){cur=((i%N)+N)%N;lay();restart()}
    function next(){go(cur+1)}function prev(){go(cur-1)}
    $('#cnext').addEventListener('click',next);$('#cprev').addEventListener('click',prev);
    cards.forEach(function(c,i){c.addEventListener('click',function(){if(moved)return;if(i!==cur){go(i)}else c.classList.toggle('playing')})});
    cf.addEventListener('keydown',function(e){if(e.key==='ArrowRight'){e.preventDefault();next()}else if(e.key==='ArrowLeft'){e.preventDefault();prev()}else if(e.key===' '||e.key==='Enter'){e.preventDefault();cards[cur].classList.toggle('playing')}});
    var sx=0,dx=0,down=false,moved=false;
    cf.addEventListener('pointerdown',function(e){down=true;moved=false;sx=e.clientX;dx=0;cf.classList.add('drag')});
    addEventListener('pointermove',function(e){if(!down)return;dx=e.clientX-sx;if(Math.abs(dx)>8)moved=true});
    addEventListener('pointerup',function(){if(!down)return;down=false;cf.classList.remove('drag');if(dx>55)prev();else if(dx<-55)next();setTimeout(function(){moved=false},30)});
    var wl=0;cf.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>12){e.preventDefault();var n=Date.now();if(n-wl>450){wl=n;e.deltaX>0?next():prev()}}},{passive:false});
    function restart(){clearInterval(tmr);if(reduce)return;tmr=setInterval(function(){if(!hover&&vis&&!document.hidden&&!down)next()},5600)}
    ps.addEventListener('pointerenter',function(){hover=true});ps.addEventListener('pointerleave',function(){hover=false});
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(ps);
    addEventListener('resize',function(){lay(true)});
    lay(true);restart();
  })();

  /* ═══ nav: gold pill + scrollspy + reveal ═══ */
  var menu=$('#menu'),pill=$('#pill'),links=$$('#menu a'),m2=$$('#mmenu a'),active='home',order=['home','services','reels','work','process','pricing','contact'];
  function place(el){if(!el)return;links.forEach(function(a){a.classList.toggle('under',a===el)});pill.style.width=el.offsetWidth+'px';pill.style.transform='translateX('+el.offsetLeft+'px)'}
  function cur(){return links.filter(function(a){return a.dataset.go===active})[0]}
  function setActive(id){active=id;links.concat(m2).forEach(function(a){a.classList.toggle('on',a.dataset.go===id)});place(cur())}
  links.forEach(function(a){a.addEventListener('mouseenter',function(){place(a)});a.addEventListener('focus',function(){place(a)})});
  menu.addEventListener('mouseleave',function(){place(cur())});addEventListener('resize',function(){place(cur())});
  document.fonts&&document.fonts.ready.then(function(){place(cur())});place(cur());
  var bg=$('#burger'),mm=$('#mmenu');bg.addEventListener('click',function(){var o=mm.classList.toggle('open');bg.setAttribute('aria-expanded',o)});
  function go(id){var t=document.getElementById(id);if(!t)return;setActive(id);t.scrollIntoView({behavior:reduce?'auto':'smooth',block:'start'});mm.classList.remove('open');bg.setAttribute('aria-expanded','false')}
  $$('[data-go]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();e.stopPropagation();go(a.dataset.go)})});
  window.__sa=setActive;var hdr=$('#hdr');
  function spy(){hdr.classList.toggle('sc',scrollY>6);if(window.__pgv)return;var y=scrollY+innerHeight*.35,id='home';order.forEach(function(k){var e=document.getElementById(k);if(e&&e.offsetTop<=y)id=k});
    if(innerHeight+scrollY>=document.body.scrollHeight-4)id='contact';if(id!==active)setActive(id)}
  addEventListener('scroll',spy,{passive:true});spy();
  if('IntersectionObserver' in window&&!reduce){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.12});$$('.rv').forEach(function(e,i){e.style.setProperty('--rd',(i%6)*.05+'s');io.observe(e)})}
  else $$('.rv').forEach(function(e){e.classList.add('in')});
})();


(function(){
  var hx=document.getElementById('hx');if(!hx)return;var fs=parseFloat(getComputedStyle(hx).fontSize)||100;addEventListener('resize',function(){fs=parseFloat(getComputedStyle(hx).fontSize)||100});
  var eyes=[].slice.call(hx.querySelectorAll('.hl.eyl .o')),cx=null,cy=null,last=0,tx=0,ty=0,px=0,py=0,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  addEventListener('pointermove',function(e){cx=e.clientX;cy=e.clientY;last=performance.now()},{passive:true});
  function frame(now){
    requestAnimationFrame(frame);
    var r=hx.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
    var HW=hx.offsetWidth,HH=hx.offsetHeight,CX=r.left+r.width/2,CY=r.top+r.height/2,T=new DOMMatrixReadOnly(getComputedStyle(hx).transform),det=(T.a*T.d-T.b*T.c)||1;
    var live=cx!==null&&now-last<2400;
    if(live){var ddx=cx-CX,ddy=cy-CY;tx=HW/2+(T.d*ddx-T.c*ddy)/det;ty=HH/2+(-T.b*ddx+T.a*ddy)/det}else{tx=HW*(.5+.46*Math.sin(now/2100));ty=HH*(.5+.34*Math.sin(now/1500+1))}
    px+=(tx-px)*.12;py+=(ty-py)*.12;
    hx.style.setProperty('--sh',(-(now/55)%230).toFixed(1));hx.style.setProperty('--hx',px.toFixed(1)+'px');hx.style.setProperty('--hy',py.toFixed(1)+'px');
    /* the O's are eyes: pupils follow the cursor (or the roaming light when idle) */
    var gx=live?cx:CX+T.a*(px-HW/2)+T.c*(py-HH/2),gy=live?cy:CY+T.b*(px-HW/2)+T.d*(py-HH/2);
    for(var i=0;i<eyes.length;i++){var o=eyes[i],b=o.getBoundingClientRect(),w=b.width||1,ex=b.left+w/2,ey=b.top+b.height/2,dx=gx-ex,dy=gy-ey,d=Math.hypot(dx,dy)||1,m=Math.min(fs*.05,d/40);
      var g=o.querySelector('.pu');if(g)g.style.transform='translate('+(dx/d*m).toFixed(2)+'px,'+(dy/d*m*.85).toFixed(2)+'px)'}
  }
  if(!reduce)requestAnimationFrame(frame);else{hx.style.setProperty('--hx','50%');hx.style.setProperty('--hy','50%')}
})();


(function(){var h=document.getElementById('hdr'),hero=document.getElementById('home');if(!h||!hero)return;
function f(){void 0}
addEventListener('scroll',f,{passive:true});addEventListener('resize',f);f()})();


(function(){
  var cv=document.getElementById('net'),hero=document.getElementById('home');if(!cv||!hero)return;
  var c=cv.getContext('2d'),W=0,H=0,dpr=1,P=[],mx=-999,my=-999,last=0,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches,coarse=matchMedia('(pointer:coarse)').matches;
  function R(){var r=hero.getBoundingClientRect();W=r.width;H=r.height;dpr=Math.min(devicePixelRatio||1,2);cv.width=W*dpr;cv.height=H*dpr;c.setTransform(dpr,0,0,dpr,0,0);
    var n=Math.min(coarse?46:120,Math.round(W*H/9500));P=[];for(var i=0;i<n;i++){P.push({x:Math.random()*W,y:Math.random()*H,vx:(Math.random()-.5)*.42,vy:(Math.random()-.5)*.42,r:.9+Math.random()*1.9,w:Math.random()<.22})}}
  function sm(a,b,x){x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}
  addEventListener('pointermove',function(e){var r=hero.getBoundingClientRect();mx=e.clientX-r.left;my=e.clientY-r.top;last=performance.now()},{passive:true});
  addEventListener('resize',R);R();
  function draw(now){
    requestAnimationFrame(draw);
    var r=hero.getBoundingClientRect();if(r.bottom<0||r.top>innerHeight)return;
    var live=now-last<2600,gx=mx,gy=my;
    if(!live){gx=W*(.5+.44*Math.sin(now/2600));gy=H*(.5+.3*Math.sin(now/1900+1.3))}
    c.clearRect(0,0,W,H);
    var cx=W/2,L=Math.max(110,W*.095),M=Math.max(150,W*.13);
    for(var i=0;i<P.length;i++){var p=P[i];
      var dx=p.x-gx,dy=p.y-gy,d=Math.hypot(dx,dy);
      if(d<130&&d>0){var f=(130-d)/130*.9;p.vx+=dx/d*f*.06;p.vy+=dy/d*f*.06}
      p.vx*=.992;p.vy*=.992;var s=Math.hypot(p.vx,p.vy);if(s<.1){p.vx+=(Math.random()-.5)*.03;p.vy+=(Math.random()-.5)*.03}
      p.x+=p.vx;p.y+=p.vy;if(p.x<-10)p.x=W+10;else if(p.x>W+10)p.x=-10;if(p.y<-10)p.y=H+10;else if(p.y>H+10)p.y=-10;
      p.a=.18+.82*sm(W*.17,W*.33,Math.abs(p.x-cx))}
    c.lineWidth=1;
    for(i=0;i<P.length;i++){var a=P[i];
      for(var j=i+1;j<P.length;j++){var b=P[j],ddx=a.x-b.x,ddy=a.y-b.y,dd=ddx*ddx+ddy*ddy;if(dd<L*L){var al=(1-Math.sqrt(dd)/L)*.34*Math.min(a.a,b.a);c.strokeStyle='rgba(255,208,110,'+al.toFixed(3)+')';c.beginPath();c.moveTo(a.x,a.y);c.lineTo(b.x,b.y);c.stroke()}}
      var md=Math.hypot(a.x-gx,a.y-gy);if(md<M){var am=(1-md/M)*.75;c.strokeStyle='rgba(255,236,170,'+am.toFixed(3)+')';c.beginPath();c.moveTo(a.x,a.y);c.lineTo(gx,gy);c.stroke()}
    }
    for(i=0;i<P.length;i++){p=P[i];var g=Math.max(0,1-Math.hypot(p.x-gx,p.y-gy)/M);
      c.fillStyle=p.w?'rgba(255,246,220,'+(.55*p.a+g*.4).toFixed(3)+')':'rgba(255,196,80,'+(.7*p.a+g*.3).toFixed(3)+')';
      c.beginPath();c.arc(p.x,p.y,p.r+g*1.6,0,6.283);c.fill();
      if(p.r>2.1){c.fillStyle='rgba(255,170,60,'+(.12*p.a).toFixed(3)+')';c.beginPath();c.arc(p.x,p.y,p.r*4,0,6.283);c.fill()}}
    /* soft cursor glow */
    var rg=c.createRadialGradient(gx,gy,0,gx,gy,M*.9);rg.addColorStop(0,'rgba(255,200,100,.16)');rg.addColorStop(1,'rgba(255,200,100,0)');c.fillStyle=rg;c.fillRect(gx-M,gy-M,M*2,M*2);
  }
  if(!reduce)requestAnimationFrame(draw);
})();


(function(){
  var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return [].slice.call((r||document).querySelectorAll(s))};
  var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
  /* hero: make the two headline lines the same width */
  var hx=$('#hx');
  function fit(){if(!hx)return;hx.style.setProperty('--l1','1');var w=$$('.hl.base .wd',hx);if(w.length<2)return;var a=w[0].getBoundingClientRect().width,b=w[1].getBoundingClientRect().width;if(a>0)hx.style.setProperty('--l1',(b/a).toFixed(4))}
  fit();addEventListener('resize',fit);document.fonts&&document.fonts.ready.then(fit);
  /* counters */
  function count(el){var to=parseFloat(el.dataset.count),dec=+el.dataset.dec||0,suf=el.dataset.suf||'',t0=null;
    function f(ts){if(t0===null)t0=ts;var p=Math.min(1,(ts-t0)/1700),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec)+suf;if(p<1)requestAnimationFrame(f)}
    if(reduce){el.textContent=to.toFixed(dec)+suf}else requestAnimationFrame(f)}
  if('IntersectionObserver' in window){var co=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){count(e.target);co.unobserve(e.target)}})},{threshold:.4});$$('[data-count]').forEach(function(e){co.observe(e)})}else $$('[data-count]').forEach(count);
  /* about: words light up with scroll */
  var ld=$('#lede'),ws=ld?$$('.w',ld):[];
  function lite(){if(!ld)return;var r=ld.getBoundingClientRect(),p=(innerHeight*.82-r.top)/(r.height+innerHeight*.28);p=Math.max(0,Math.min(1,p));var n=Math.round(p*ws.length);ws.forEach(function(w,i){w.classList.toggle('on',i<n)})}
  if(reduce)ws.forEach(function(w){w.classList.add('on')});else{addEventListener('scroll',lite,{passive:true});addEventListener('resize',lite);lite()}
  /* accordions */
  $$('.acc').forEach(function(acc){var items=$$('.ai',acc);items.forEach(function(it){var b=$('button',it);b.addEventListener('click',function(){var o=it.classList.contains('open');items.forEach(function(x){x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')});if(!o){it.classList.add('open');b.setAttribute('aria-expanded','true')}});if(window.matchMedia&&matchMedia('(hover:hover) and (pointer:fine)').matches){it.addEventListener('mousemove',function(e){if(it.classList.contains('open')||Date.now()<(acc._lk||0)||(e.movementX===0&&e.movementY===0))return;items.forEach(function(x){x.classList.remove('open');$('button',x).setAttribute('aria-expanded','false')});it.classList.add('open');b.setAttribute('aria-expanded','true');acc._lk=Date.now()+560})}})});
  /* process stepper (auto-advances while visible) */
  var stl=$('#stl'),sbar=$('#sbar'),sps=$$('.sp'),btns=$$('#stl button'),cur=0,t0=performance.now(),hold=false,DUR=6000,sec=$('#process'),vis=true;
  function setStep(i){cur=i;btns.forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-selected',k===i)});sps.forEach(function(s,k){s.classList.toggle('on',k===i)});t0=performance.now();
    if(window.innerWidth<=980){var b=btns[i];stl.scrollTo({left:b.offsetLeft-20,behavior:'smooth'})}}
  btns.forEach(function(b,i){b.addEventListener('click',function(){setStep(i)})});
  if(sec){sec.addEventListener('mouseenter',function(){hold=true});sec.addEventListener('mouseleave',function(){hold=false;t0=performance.now()});
    if('IntersectionObserver' in window)new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(sec);
    (function tick(now){requestAnimationFrame(tick);if(!vis||reduce){return}if(hold){t0=now-(parseFloat(sbar.style.width||0)/100)*DUR;return}var p=(now-t0)/DUR;if(p>=1){setStep((cur+1)%sps.length);p=0}sbar.style.width=(p*100).toFixed(1)+'%'})(performance.now())}
  /* mobile sticky CTA */
  var fc=$('#fcta'),ct=$('#contact'),hero=$('#home');
  function sc(){if(!fc)return;var past=scrollY>innerHeight*.8,r=ct.getBoundingClientRect(),inCt=r.top<innerHeight*.6;fc.classList.toggle('show',past&&!inCt)}
  addEventListener('scroll',sc,{passive:true});sc();
})();

/* hero intro video: pick desktop or mobile file */
(function(){var v=document.getElementById('xhv');if(!v)return;var m=matchMedia('(max-width:700px)').matches;
v.poster=m?'./media/hero-intro-m.jpg':'./media/hero-intro.jpg';v.src=m?'./media/hero-intro-m.mp4':'./media/hero-intro.mp4';v.muted=true;
var go=function(){var q=v.play();if(q&&q.catch)q.catch(function(){})};v.addEventListener('canplay',go,{once:true});go();
document.addEventListener('visibilitychange',function(){if(!document.hidden)go()});})();
