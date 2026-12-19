'use strict';
// A pair of little articulated bears. All limbs are drawn relative to their shoulders.
let prior=null,pose=null;
let bearRAF=0,bearCTX,petAction='',zero=0,stillMode=false;
function stopBears(){cancelAnimationFrame(bearRAF);bearRAF=0;bearCTX=null}
function startBears(motion){
 const el=document.getElementById('teddies');if(!el)return;
 prior=pose=null;bearCTX=el.getContext('2d');petAction='';zero=performance.now();setBearMotion(motion)
}
function setBearMotion(on){if(!bearCTX)return;stillMode=!on;cancelAnimationFrame(bearRAF);paintBears(performance.now())}
function playBearAction(id,motion){
 if(!bearCTX)return;prior=motion?pose:null;petAction=id;zero=performance.now();setBearMotion(motion)
}
function paintBears(now){
 const c=bearCTX;if(!c)return;
 let age=(now-zero)/1000;
 const t=stillMode?2.15:age,pi=Math.PI,clamp=x=>Math.max(0,Math.min(x,1)),smooth=x=>(x=clamp(x),x*x*(3-2*x)),mix=(x,y,u)=>x+(y-x)*u;
 const beat=(a,b,k,d)=>smooth((t-a)/(b-a))*(1-smooth((t-k)/(d-k)));
 let hug=petAction?beat(.08,.96,3.55,4.52):0, cuddle=hug;
 let lift=petAction==='lift'?beat(1.05,1.82,2.88,3.56):0;
 let kiss=['cheek','forehead'].includes(petAction)?beat(.77,1.42,2.65,3.32):0;
 let high=petAction==='forehead'?kiss:0,low=petAction==='cheek'?kiss:0;
 // If another gesture begins mid-hug, continue from the exact last pose.
 if(prior&&!stillMode){
  const r=smooth(t/.65);
  hug=mix(prior.hug,1,r)*(1-smooth((t-3.55)/.97));
  cuddle=hug;
  lift=mix(prior.lift,lift,r);
  high=mix(prior.high,high,r);
  low=mix(prior.low,low,r);
  kiss=high+low
 }
 const float=stillMode?0:Math.sin(now*.0028)*1.8;
 let bob=petAction==='lift'?beat(.83,1.02,1.03,1.34)*8:0;
 let up=lift*(52+float*1.2)+ (petAction==='lift'?beat(1.44,1.78,1.8,2.18)*5:0);
 if(prior&&!stillMode){bob=mix(prior.bob,bob,smooth(t/.4));up=mix(prior.up,up,smooth(t/.4))}
 const sway=stillMode?0:Math.sin(now*.003)*2.8*hug;
 pose={hug,lift,high,low,bob,up};
 c.setTransform(2,0,0,2,0,0);c.clearRect(0,0,460,330);
 const edge='#4a281e',brown='#be8256',latte='#ffe6be',ivory='#fff1da',blush='#f49391';
 c.lineJoin='round';c.lineCap='round';
 function draw(p,fill,stroke=edge,lw=3.6){if(fill){c.fillStyle=fill;c.fill(p)}if(stroke){c.strokeStyle=stroke;c.lineWidth=lw;c.stroke(p)}}
 function oval(x,y,rx,ry,fill,stroke=null,w=3.6,angle=0){let p=new Path2D();p.ellipse(x,y,rx,ry,angle,0,2*pi);draw(p,fill,stroke,w)}
 function curve(d,fill,stroke=edge,w=3.6){draw(new Path2D(d),fill,stroke,w)}
 function heart(x,y,s,color,turn=0){
 c.save();c.translate(x,y);c.rotate(turn);c.scale(s,s);curve('M0 10C-2 8-14 1-11 -6C-10 -12-3 -12 0 -6C4 -13 12 -11 12 -4C12 1 5 7 0 10Z',color,null);c.restore()
 }
 function fur(y,h,small){
 let g=c.createLinearGradient(0,y-h,0,y+h);g.addColorStop(0,small?'#fffdf2':'#e6b47c');g.addColorStop(.66,small?'#fff1d8':'#d49865');g.addColorStop(1,small?'#f4cfaa':'#bc784c');return g
 }
 const halo=c.createRadialGradient(230,175,10,230,175,218);halo.addColorStop(0,'#e8846345');halo.addColorStop(.66,'#da765514');halo.addColorStop(1,'#da765500');oval(230,172,231,158,halo);
 for(let [x,y,size] of [[50,146,7],[85,59,5],[151,38,8],[370,65,7],[412,213,6],[62,224,4],[395,121,4]]){
 c.save();c.translate(x,y);let k=size*(1+Math.sin(x+(stillMode?0:now*.0029))*.16);c.scale(k,k);curve('M0 -1.6Q.12 -.1 1 0Q.1 .1 0 1.6Q-.1 .1 -1 0Q-.1 -.1 0 -1.6','#ffdd9fc2',null);c.restore()
 }
 const ax=139+47*hug+sway,bx=321-49*hug+sway,ay=227+bob-2*lift,by=235-up+bob;
 const ahx=ax-3-13*hug+20*high+6*low,ahy=134+float+bob+2*hug-25*high+15*low-8*lift;
 const bhx=bx+2+17*hug+7*low,bhy=156+float*.72-up+bob+1.5*hug+4*low+9*high;
 oval(ax,288,63,9,'#0f060784');oval(bx,288,57-17*lift,8-3*lift,'#0f060777');
 function leg(x,y,r,small,rot){
 c.save();c.translate(x,y);c.rotate(rot);oval(0,0,r,r+5,fur(0,23,small),edge);c.restore()
 }
 function body(x,y,small){
 let s=small?.90:1;
 c.save();c.translate(x,y);c.scale(s,s);
 oval(small?43:-43,11,15,14,small?'#f7dabe':brown,edge);
 leg(-24,39,19,small,small?.18*lift:0);leg(24+lift*(small?8:0),39-(small?7:0)*lift,19,small,small?-.2-.57*lift:0);
 let top=-54-(small?0:24*high);
 curve('M-43 27 C-56 4 -43 -38 -27 '+top+' Q0 '+(top-18)+' 27 '+top+' C43 -39 56 3 43 27 Q40 36 32 39 Q0 47 -32 39 Q-40 36 -43 27Z',fur(0,54,small),edge);
 oval(0,8,30,32,small?'#fffcf1':latte);
 c.restore()
 }
 function paw(sx,sy,ex,ey,bend,small){
 let p=new Path2D();p.moveTo(sx,sy);p.quadraticCurveTo((sx+ex)/2,(sy+ey)/2+bend,ex,ey);
 let w=small?25:29;draw(p,null,edge,w+7);draw(p,null,small?'#fff0d4':'#d19562',w);
 oval(sx,sy,w/2+2,w/2+2,small?'#fff0d4':'#d19562');
 }
 // The far arms pass behind the other bear. The front arms wrap around.
 paw(ax+30,ay-28,mix(ax+43,bx+24,hug),mix(ay+1,by-18,hug),-13,false);
 paw(bx-27,by-22,mix(bx-40,ax-9,hug),mix(by+1,ay-19,hug),-12,true);
 body(ax,ay,false);body(bx,by,true);
 paw(bx+30,by-16,mix(bx+27,ax+5,cuddle),mix(by+6,ay-21-18*lift,hug),13-12*lift,true);
 paw(ax-31,ay-22,mix(ax-29,bx+1,hug),mix(ay+6,by+2,hug),11+20*hug-8*lift,false);
 function head(x,y,small,angle,profile){
 c.save();c.translate(x,y);c.rotate(angle);
 let s=small?.89:1;c.scale(s,s);
 const eyeClosed=smooth((hug-.32)/.58);
 for(let side of [-1,1]){
 let earX=side*46-9*profile,earY=-40+2*side;
 oval(earX,earY,21,21,fur(earY,21,small),edge);oval(earX,earY+1,12,12,small?'#f3afa1':'#955036');
 }
 curve('M-66 4C-66 -32 -41 -55 -1 -55C43 -55 66 -32 66 4C66 36 42 53 0 53C-42 53 -66 36 -66 4Z',fur(0,55,small));
 if(small){
 c.save();c.translate(44,-43);c.rotate(.28);
 curve('M0 0 Q-24 -22 -22 -1T-1 4 Q21 21 21 1T0 0Z','#eb747c',edge,3);
 oval(0,1,6,7,'#ffaca0',edge,2.5);c.restore()
 }
 let face=small?-13:13, noseX=face+46*profile;
 for(let side of [-1,1]){
 let k=side==1?1-profile:1;if(k<.025)continue;
 let ex=face+side*22+(side===1?17:41)*profile,ey=1;
 oval(ex+side*8,14,10*k,5.8,blush);
 let blink=stillMode?0:Math.pow(Math.max(0,Math.cos((now*.001+(small?.07:.24))*1.31)),410);
 let shut=Math.max(blink,eyeClosed);
 // One eyelid per eye. Never superimpose an arc over a pupil.
 if(shut<.65){
  const squash=smooth(shut/.65);
  oval(ex,ey,(4.5+.6*squash)*k,6.3-4.65*squash,edge);
  if(shut<.27)oval(ex-1.1,ey-2,1.5*k,1.6*(1-shut/.27),'#fff9e7')
 }else{
  let a=smooth((shut-.65)/.35);
  let p=new Path2D();p.moveTo(ex-(3.45+2.55*a)*k,ey);p.quadraticCurveTo(ex,ey+a*7,ex+(3.45+2.55*a)*k,ey);draw(p,null,edge,3.3)
 }
 }
 oval(noseX-3*profile,14,17-5*profile,13.5,small?'#fffaf1':'#ffdfb0');
 oval(noseX,9,5.6,3.75,edge);
 if(profile>.68){oval(noseX+5,16,4.8,3.1,'#9d493a')}
 else{c.save();c.translate(noseX,11);curve('M0 0Q-1 12 -9 7M0 0Q1 12 9 7',null,edge,2.85);c.restore()}
 c.restore()
 }
 head(bhx,bhy,true,-hug*.105+.09*low,0);head(ahx,ahy,false,.10*hug+.05*high-.09*low,kiss);
 if(hug>.05){
 const a=stillMode?1:smooth((hug-.55)/.45);
 c.save();c.globalAlpha=clamp(hug*1.4)*a;
 for(let [x,y,r,tw] of [[231,46,1.38,.15],[267,29,.68,-.18],[207,24,.54,.08]]){
 heart(x,y+21*(1-a)+Math.sin(3*t+x)*2-10*lift-7*high,r*(.68+.32*a),'#fa8f92',tw)}
 c.restore()
 }
 if(kiss>.25){c.save();c.globalAlpha=kiss;heart(ahx+71,ahy-18,.69,'#fa707b',.26);c.restore()}
 if(!stillMode)bearRAF=requestAnimationFrame(paintBears)
}
