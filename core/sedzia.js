/* Sędzia: z punktów ciała (33 punkty modelu Pose) liczy powtórzenia i mówi, czy były pełne. Bez ekranu i aparatu,
   żeby dało się go sprawdzać na nagraniach. Wejście: czas w sekundach, punkty obrazu i punkty w metrach. */
const kat=(a,b,c)=>{const u=[a.x-b.x,a.y-b.y,a.z-b.z],w=[c.x-b.x,c.y-b.y,c.z-b.z],d=u[0]*w[0]+u[1]*w[1]+u[2]*w[2];
 return Math.acos(Math.max(-1,Math.min(1,d/(Math.hypot(...u)*Math.hypot(...w)||1))))*180/Math.PI};
const st=(a,b)=>({x:(a.x+b.x)/2,y:(a.y+b.y)/2,z:(a.z+b.z)/2});
const skala=(x,od,do_)=>(x-od)/(do_-od);

/* Kąt widziany na obrazie. Model źle ocenia głębię, więc kąty łokcia i uda to średnia z obrazu i z punktów w metrach. */
const kat2=(a,b,c,prop)=>{const u=[(a.x-b.x)*prop,a.y-b.y],w=[(c.x-b.x)*prop,c.y-b.y];return Math.acos(Math.max(-1,Math.min(1,(u[0]*w[0]+u[1]*w[1])/(Math.hypot(...u)*Math.hypot(...w)||1))))*180/Math.PI};
/* Największa wartość z ostatnich sekund: długość uda i ręki, gdy są proste. */
class Szczyt{constructor(s){this.s=s;this.q=[]}daj(t,v){while(this.q.length&&this.q.at(-1)[1]<=v)this.q.pop();this.q.push([t,v]);while(this.q.length>1&&this.q[0][0]<t-this.s)this.q.shift();return this.q[0][1]}}
export class Miarka{constructor(){this.udo=new Szczyt(12);this.reka=new Szczyt(12);this.sztanga=new Szczyt(12)}
 krok(t,lm,w,prop){return miary(lm,w,prop,t,this)}}

/* Miary z jednej klatki. Oś y w dół, jak w modelu. */
export function miary(lm,w,prop,t=0,mk=null){
 const v=i=>lm[i].visibility??1,waz=(l,p,vl,vp)=>{vl=vl**3+1e-6;vp=vp**3+1e-6;return(l*vl+p*vp)/(vl+vp)};
 const udo=(b,k)=>Math.asin(Math.max(-1,Math.min(1,(w[k].y-w[b].y)/(Math.hypot(w[k].x-w[b].x,w[k].y-w[b].y,w[k].z-w[b].z)||1))))*180/Math.PI;
 const bark=st(w[11],w[12]),bio=st(w[23],w[24]),dt=Math.hypot(bark.x-bio.x,bark.y-bio.y,bark.z-bio.z)||1;
 const vr=[Math.min(v(13),v(15)),Math.min(v(14),v(16))],vn=[Math.min(v(23),v(25)),Math.min(v(24),v(26))];
 const lokL=(kat(w[11],w[13],w[15])+kat2(lm[11],lm[13],lm[15],prop))/2,lokP=(kat(w[12],w[14],w[16])+kat2(lm[12],lm[14],lm[16],prop))/2,kolL=kat(w[23],w[25],w[27]),kolP=kat(w[24],w[26],w[28]);
 const dl=(b,l,n)=>Math.hypot(w[b].x-w[l].x,w[b].y-w[l].y,w[b].z-w[l].z)+Math.hypot(w[n].x-w[l].x,w[n].y-w[l].y,w[n].z-w[l].z)||1;
 const bi={x:(lm[23].x+lm[24].x)/2*prop,y:(lm[23].y+lm[24].y)/2},ba={x:(lm[11].x+lm[12].x)/2*prop,y:(lm[11].y+lm[12].y)/2},na={x:(lm[15].x+lm[16].x)/2*prop,y:(lm[15].y+lm[16].y)/2};
 const u3=waz(udo(23,25),udo(24,26),vn[0],vn[1]),du=((lm[25].y-lm[23].y)+(lm[26].y-lm[24].y))/2,u2=mk?Math.asin(Math.max(-1,Math.min(1,du/(mk.udo.daj(t,du)||1))))*180/Math.PI:u3;
 const wr=(vr[0]>=vr[1]?lm[15].y-lm[11].y:lm[16].y-lm[12].y),reka=mk?wr/(mk.reka.daj(t,wr)||1):1,sztanga=mk?-wr/(Math.max(.02,mk.sztanga.daj(t,-wr))):1;
 return{
  udo:(u3+u2)/2,reka,sztanga,kolano:waz(kolL,kolP,vn[0],vn[1]),
  lok:waz(lokL,lokP,vr[0],vr[1]),lokL,lokP,vL:vr[0],vP:vr[1],
  ramie:waz(kat(w[13],w[11],w[23]),kat(w[14],w[12],w[24]),vr[0],vr[1]),
  dlon:waz((w[11].y-w[15].y)/dl(11,13,15),(w[12].y-w[16].y)/dl(12,14,16),vr[0],vr[1]),
  nos:(st(w[15],w[16]).y-w[0].y)/dt,
  tulow:Math.acos(Math.max(-1,Math.min(1,(bio.y-bark.y)/dt)))*180/Math.PI,
  biodro:waz(kat(w[11],w[23],w[25]),kat(w[12],w[24],w[26]),vn[0],vn[1]),
  dlonKol:waz((w[25].y-w[15].y)/dt,(w[26].y-w[16].y)/dt,vr[0],vr[1]),
  wid:Math.min(Math.max(v(11),v(12)),Math.max(v(23),v(24))),nogi:Math.max(vn[0],vn[1]),rece:Math.max(vr[0],vr[1]),
  krzywo:Math.abs(udo(23,25)-udo(24,26)),bi,ba,na,dt:Math.hypot(bi.x-ba.x,bi.y-ba.y)}}

/* Ruchy: p to postęp powtórzenia, 0 = pozycja startowa, 1 = powtórzenie pełne.
   gora: liczone od razu przy pełnym zakresie (wyciskanie, podciąganie); reszta po powrocie. */
export const RUCHY={
 przysiad:{n:'Przysiad',p:m=>skala(m.udo,72,26),brama:m=>m.tulow<65,zle:['Połówka. Nie liczę.','Za płytko.','To był ukłon, nie przysiad.']},
 pompka:{n:'Pompki',cisza:.4,p:m=>skala(m.reka,.95,.6),brama:m=>m.tulow>50,zle:['Połówka. Nie liczę.','Klatka niżej.','Podłoga jest niżej.']},
 lawka:{n:'Wyciskanie leżąc',p:m=>skala(m.sztanga,.93,.65),brama:m=>m.tulow>55&&m.dlon>.25,zle:['Nie dotknęło klatki.','Połówka. Nie liczę.']},
 uginanie:{n:'Uginanie',gora:1,cisza:.4,p:m=>Math.max(m.vL>.4?skala(m.lokL,150,88):-1,m.vP>.4?skala(m.lokP,150,88):-1),brama:m=>m.tulow<40&&m.ramie<60,zle:['Połówka. Nie liczę.','Do końca w górę.']},
 ohp:{n:'Wyciskanie nad głowę',gora:1,p:m=>Math.min(skala(m.dlon,.1,.72),skala(m.lok,75,152)),brama:m=>m.dlon>.05&&m.tulow<45,zle:['Bez wyprostu. Nie liczę.','Do końca w górę.']},
 bok:{n:'Wznosy bokiem',gora:1,p:m=>skala(m.ramie,24,70),brama:m=>m.tulow<40&&m.lok>95&&m.dlon<.35,zle:['Połówka. Nie liczę.','Wyżej łokcie.']},
 drazek:{n:'Podciąganie',gora:1,p:m=>skala(m.nos,-.36,.05),brama:m=>m.dlon>-.1,zle:['Broda nad drążek.','Połówka. Nie liczę.']},
 ciag:{n:'Martwy ciąg',p:m=>skala(m.biodro,155,95),brama:()=>true,zle:['Połówka. Nie liczę.','Niżej.']}
};

/* Licznik jednego ruchu: góra–dół z histerezą. Zwraca zdarzenie przy zakończonej próbie. */
class Licznik{
 constructor(k){this.k=k;this.r=RUCHY[k];this.zer()}
 zer(){this.stan=0;this.spok=0;this.max=0;this.min=9;this.t0=0;this.tm=0}
 krok(t,m){const p0=this.r.p(m),dt=t-(this.pw??t);this.pw=t;this.p=this.p===undefined||dt>1?p0:this.p+(p0-this.p)*(1-Math.exp(-dt/.09));const p=this.p; // wygładzanie w czasie, więc działa tak samo przy 8 i 30 klatkach na sekundę
  if(!this.r.brama(m)){if(++this.zla>4)this.zer();return null}this.zla=0;
  if(this.stan===0){if(p<.3)this.spok+=t-(this.pt??t);this.pt=t;if(p<this.min)this.min=p;if(p<.15||p<=this.min)this.t0=t;
   if(p>.38&&p-this.min>.3){this.stan=1;this.pt=undefined;if(this.r.cisza&&this.spok<this.r.cisza&&!this.byly)this.nagle=1;else{this.nagle=0;this.byly=1}this.max=p;this.tm=t;this.licz=0}return null}
  if(p>this.max){this.max=p;this.tm=t}
  if(this.r.gora&&!this.licz&&p>=1){this.licz=1;return this.zdarz(t,1)}
  const koniec=p<.3||(this.max-p>.45);
  if(koniec){const bylo=this.licz,max=this.max;this.stan=0;this.min=p;
   if(bylo){this.t0=t;return null}
   const e=max>=1?this.zdarz(t,1):max>.42?this.zdarz(t,0):null;this.t0=t;return e}
  return null}
 zdarz(t,ok){if(this.nagle)return null;return{typ:'powt',ruch:this.k,ok:!!ok,max:+this.max.toFixed(2),t,t0:this.t0,czas:t-this.t0,tm:this.tm}}
}
const POLA=['udo','kolano','lok','ramie','dlon','tulow','biodro','dlonKol'];
/* Zakres każdej miary w trakcie powtórzenia. */
const zakres=(h,od,tm)=>{const q=h.filter(x=>x.t>=od-.6);const d={n:q.length,dt:0};const z=f=>{const v=q.map(f).sort((a,b)=>a-b),k=v.length>8?1:0;return[v[k],v[v.length-1-k],v[v.length>>1]]};
 for(const k of POLA)d[k]=z(x=>x.m[k]);d.biX=z(x=>x.m.bi.x);d.baY=z(x=>x.m.ba.y);d.naY=z(x=>x.m.na.y);d.dt=z(x=>x.m.dt)[1];
 const s=f=>{const v=h.filter(x=>Math.abs(x.t-tm)<.3).map(f).sort((a,b)=>a-b);return v[v.length>>1]??0};d.krzywo=s(x=>x.m.krzywo);d.dlonDol=s(x=>x.m.dlon);return d};

/* Który to ruch, sądząc po tym, co się ruszało w trakcie powtórzenia. */
export function rozpoznaj(d){const z=k=>d[k][1]-d[k][0],dt=d.dt||.2;
 if(d.tulow[0]>48)return d.dlon[2]>.25?'lawka':'pompka';
 if((d.biX[1]-d.biX[0])>dt*1.3)return null;
 if(z('kolano')>24&&z('udo')>18)return d.krzywo>30?null:d.dlonKol[0]<.18&&d.lok[2]>112&&d.dlonDol<-.8?'ciag':'przysiad';
 if(z('biodro')>40&&d.dlonKol[0]<.1&&d.dlonDol<-.8)return'ciag';
 if(d.dlon[1]>.3&&z('dlon')>.2)return d.baY[1]-d.baY[0]>(d.naY[1]-d.naY[0])?'drazek':'ohp';
 if(z('ramie')>30&&z('lok')<50&&d.lok[0]>95)return'bok';
 if(z('lok')>35&&d.lok[1]>118&&z('kolano')<30&&d.ramie[1]<62)return'uginanie';
 return null}

/* Cała obsługa: kto stoi przed telefonem, co robi, ile razy, kiedy skończył.
   krok() zwraca listę zdarzeń: widze, ruch, powt, koniec, niewidze. ruch: z planu, a bez niego rozpoznany sam. */
export class Sedzia{
 constructor({ruch=null,ruchy=null,teraz=null,przerwa=6}={}){this.plan=ruch;this.teraz=teraz;this.przerwa=przerwa;this.mk=new Miarka();this.l=(ruch?[ruch]:ruchy?.length?ruchy:Object.keys(RUCHY)).map(k=>new Licznik(k));this.widzi=0;this.brak=0;this.tak=0;this.nowa()}
 nowa(){this.zd={};this.glos=this.teraz?{[this.teraz]:.8}:{};this.h??=[];this.ruch=this.plan||this.teraz;this.seria=[];this.ost=null;this.idzie=0}
 krok(t,lm,w,prop){const wy=[];
  const m=lm&&w?this.mk.krok(t,lm,w,prop):null,dobrze=m&&m.wid>.5&&m.dt>.05;
  if(!dobrze){this.brak+=t-(this.pt??t);this.pt=t;this.tak=0;
   if(this.brak>2&&this.widzi){this.widzi=0;if(this.seria.length)wy.push(this.zamknij(t));wy.push({typ:'niewidze',t})}return wy}
  this.tak+=t-(this.pt??t);this.pt=t;this.brak=0;this.m=m;this.h.push({t,m});while(this.h[0].t<t-12)this.h.shift();
  if(!this.widzi&&this.tak>.5){this.widzi=1;this.od=t;wy.push({typ:'widze',t})}
  for(const l of this.l){const e=l.krok(t,m);if(!e||!this.widzi||e.t0<this.od-.3)continue;const szybko=t-(l.po??-9)<.75;l.po=t;if(szybko||(!l.r.gora&&e.czas>14))continue; // za szybko na powtórzenie albo ktoś usiadł
   const d=e.d=zakres(this.h,e.t0,e.tm),c=rozpoznaj(d);
   const chodzi=d.tulow[1]<60&&d.biX[1]-d.biX[0]>d.dt*1.3;
   if(chodzi||(c!==l.k&&l.k!==this.ruch))continue;
   (this.zd[l.k]??=[]).push(e);if(c===l.k)this.glos[l.k]=(this.glos[l.k]||0)+(e.ok?1:.6);
   const naj=Object.keys(this.glos).sort((a,b)=>this.glos[b]-this.glos[a])[0];
   const ile=k=>this.zd[k]?.length||0,trzyma=this.ruch===this.teraz&&ile(this.ruch)>=ile(naj)-1&&ile(this.ruch); // ćwiczenie z kolejki zostaje, dopóki samo nadąża z liczeniem
   if(!this.plan&&naj&&this.ruch!==naj&&!trzyma&&(!this.ruch||this.glos[naj]>(this.glos[this.ruch]||0)+.5)){this.ruch=naj;this.seria=this.zd[naj];wy.push({typ:'ruch',ruch:naj,t})}
   if(l.k!==this.ruch)continue;
   this.seria=this.zd[l.k];this.ost=t;wy.push({...e,nr:this.seria.filter(x=>x.ok).length,zle:this.seria.filter(x=>!x.ok).length})}
  if(this.seria.length&&this.l.every(l=>l.k!==this.ruch||!l.stan)&&t-this.ost>this.przerwa)wy.push(this.zamknij(t));
  return wy}
 postep(){const l=this.l.find(l=>l.k===this.ruch);return l?Math.max(0,l.p||0):0}
 zamknij(t){const s=this.seria,ok=s.filter(x=>x.ok),r={typ:'koniec',ruch:this.ruch,ok:ok.length,zle:s.length-ok.length,powt:s,t};
  const g=RUCHY[this.ruch].gora,cz=ok.map(x=>g?x.tm-x.t0:x.t-x.tm).filter(x=>x>.15);r.czasy=cz;const sr=cz.slice(0,-1).sort((a,b)=>a-b)[cz.length-1>>1];r.zwolnil=cz.length>3?cz.at(-1)/sr-1:0;
  this.nowa();this.l.forEach(l=>{l.zer();l.byly=0});return r}
}
export{Licznik,kat};
