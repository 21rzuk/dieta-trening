/* ---------- kreska pod zakładką ---------- */
import {calm,na,$} from './ruch.js?v=1.51.1';
let zakB=null;
function kreska({tab:t}){const b=$('#nav [aria-current=true]');if(!b)return;if(zakB&&zakB.t!==t&&!calm()){const x=b.getBoundingClientRect(),d=zakB.x-(x.left+x.width/2);b.animate([{transform:`translateX(${d}px)`},{transform:`translateX(${d/2}px) scaleX(${(Math.abs(d)/26).toFixed(2)})`,offset:.42},{transform:'none'}],{duration:340,easing:'cubic-bezier(.4,0,.2,1)',pseudoElement:'::after'});const s=b.querySelector('svg');if(s)s.animate([{transform:'translateY(5px) scale(.86)'},{transform:'translateY(-3px) scale(1.08)',offset:.6},{transform:'none'}],{duration:320,easing:'ease-out'})}
  const x=b.getBoundingClientRect();zakB={t,x:x.left+x.width/2}}
na('po',kreska);
