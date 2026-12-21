"use strict";(self.webpackChunkdotacampus_replay=self.webpackChunkdotacampus_replay||[]).push([[115],{8653(e,t,a){a.d(t,{A:()=>l,q:()=>r});var n=a(9471);const r=a(842).Ay.form`
  text-align: center;
`,l=e=>n.createElement(r,e)},3756(e,t,a){a.d(t,{A:()=>u});var n=a(9471),r=a(9834),l=a(842),o=a(3539),i=a(2048);const s=document.querySelector("#modal"),c=l.Ay.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  z-index: 2;
  box-sizing: content-box;
  letter-spacing: 0.5px;
`,m=l.Ay.div`
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  right: 0;
  background: rgba(0, 0, 0, .75);
`,p=(0,l.Ay)(o.Ay)`
  position: absolute;
  top: 0;
  right: 0;
  padding: 7px 10px;
  font-size: 1.25em;
  opacity: .5;

  &:hover, &:focus {
    opacity: 1;
  }
`,d=l.Ay.div`
  position: absolute;
  top: 50%;
  left: 50%;
  padding: 0px 20px 10px;
  transform: translate(-50%, -50%);
  background: rgba(17, 17, 17, .75);
  border: 2px solid #333;
  border-radius: 10px;
  text-align: center;
`,u=e=>{const{children:t,onClose:a}=e,l=(0,n.useRef)();return(0,n.useEffect)(()=>{l.current.focus()},[l]),r.createPortal(n.createElement(c,{ref:l},n.createElement(m,{onClick:a}),n.createElement(d,null,n.createElement(p,{label:"Close",onClick:a},n.createElement(i.A,{name:"times-circle"})),t)),s)}},7574(e,t,a){a.d(t,{A:()=>l});var n=a(9471);const r=a(842).Ay.div`
  min-width: 350px;
`,l=e=>{const{children:t,onDone:a}=e,[l,o]=(0,n.useState)([]),i=l.length,s=(0,n.useCallback)(e=>{o(l.slice(0,e))},[o,l]),c=(0,n.useCallback)((e,t)=>{o(l.slice(0,e).concat(t))},[o,l]),m=(0,n.useCallback)(()=>{o(l.slice(0,-1))},[o,l]),p=(0,n.useCallback)(()=>{o([])},[o]),d=t.map((e,t)=>n.cloneElement(e,{input:l[t-1],key:t,invalidate:s.bind(null,t),next:c.bind(null,t),prev:m,reset:p}));(0,n.useEffect)(()=>{i===d.length&&a()},[i,a,d]);const u=d[i];return n.createElement(r,null,u)}},2565(e,t,a){a.r(t),a.d(t,{default:()=>yt});var n=a(9471),r=a(842),l=a(4080),o=a(652),i=a(2215),s=a(2210),c=a(3568);const m=r.Ay.div`
  position: absolute;
  bottom: 1px;
  right: 4px;
  font-size: 0.85em;
  pointer-events: none;

  ${e=>"health"===e.type&&r.AH`
    left: 4px;
    right: initial;
    color: #FF1A1A;
  `}

  ${e=>"mana"===e.type&&r.AH`
    color: #65D9F7;
  `}
`,p=e=>{const{type:t,value:a}=e;return n.createElement(m,{type:t},a)},d=r.Ay.div`
  ${e=>!e.active&&r.AH`
    filter: grayscale(100%) brightness(80%);

    ${e.translucentWhenInactive&&r.AH`
      opacity: 0.8;
    `}
  `}
`,u=r.Ay.span`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  z-index: 2;
  pointer-events: none;
`,h=e=>{const{children:t,remaining:a}=e,r=a>0;return n.createElement(n.Fragment,null,r&&n.createElement(u,null,Math.ceil(a)),n.createElement(d,{active:!r},t))};var g=a(3066);const y=r.Ay.div`
  position: relative;
  width: 60px;
  height: 60px;
  border: 2px solid #333;
  border-color: #666 #444 #333 #555;
  outline: 1px solid #111;
  background: black;

  ${e=>e.isPassive&&r.AH`
    width: 55px;
    height: 55px;
    margin-top: 4px;
    outline: none;
    border-width: 1px;
    border-color: #111 #333 #444 #111;
  `}

  ${e=>!e.isTrained&&r.AH`
    border-color: #333;
  `}

  ${g.ME} {
    display: block;
    width: 100%;
    height: 100%;
  }
`,x=(0,i.P)(e=>{const{className:t,ability:a}=e;return n.createElement(y,{className:t,isPassive:a.isPassive,isTrained:a.isTrained},n.createElement(h,{remaining:a.cooldown.remaining},a.healthCost>0&&n.createElement(p,{type:"health",value:a.healthCost}),a.manaCost>0&&n.createElement(p,{type:"mana",value:a.manaCost}),n.createElement(g.Lf,{name:a.name,refname:a.refname})))});var b=a(3087);const E=r.Ay.div`
  position: absolute;
  z-index: 1;
`,f=r.Ay.div`
  position: absolute;
  top: 50%;
  left: 50%;
  z-index: 2;
  transform: translate(-50%, -50%);

  span {
    margin: 5px;
  }
`,v=r.Ay.div`
  position: relative;
  margin: 4px 0px 0px;
  background: rgba(0, 0, 0, .4);
  border-radius: 4px;
  text-align: center;
  pointer-events: none;

  ${e=>"default"===e.size&&r.AH`
    height: 25px;

    ${E} {
      border-radius: 4px;
      top: 1px;
      bottom: 1px;
      left: 1px;
      right: 1px;
    }
  `}

  ${e=>"mini"===e.size&&r.AH`
    height: 4px;
    margin: 1px auto;

    ${E} {
      height: 100%;
    }
  `}
`,A=e=>{let{color:t}=e;const{max:a,value:r,size:l="default",teamID:o,type:i}=e,s=r/a*100|0;return"health"===i?t=b.T3[o]:"mana"===i&&(t="#466DDC"),n.createElement(v,{size:l},"default"===l&&a>0&&n.createElement(f,null,0|r,n.createElement("span",null,"/"),0|a),n.createElement(E,{style:{background:t,width:`${s}%`}}))};var k=a(3539);const w=e=>n.createElement("select",e);a(1805);var C=a(3763),$=a(8653),D=a(2048),z=a(7643);const S=r.Ay.div`
  position: relative;
  width: 50px;
  height: 38px;
  border: 1px solid #333;
  border-color: #333 #444 #555 #333;
  background: black;

  ${g.ME} {
    display: block;
    width: 100%;
    height: 100%;
  }

  ${e=>e.rounded&&r.AH`
    width: 38px;
    border-radius: 50%;
    overflow: hidden;

    ${g.ME} {
      width: 50px;
      transform: translate(-6px, 0);
    }
  `}
`,F=(0,i.P)(e=>{const{className:t,item:a,rounded:r=!1}=e;return n.createElement(S,{className:t,rounded:r},a&&n.createElement(h,{remaining:a.cooldown.remaining},n.createElement(g.mD,{name:a.name,refname:a.refname}),a.charges>0&&n.createElement(p,{value:a.charges}),!a.charges&&a.manaCost>0&&n.createElement(p,{type:"mana",value:a.manaCost}),a.annotation&&n.createElement(p,{value:a.annotation})))}),P=(0,r.Ay)(z.z)`
  align-content: flex-start;
  margin: 9px;

  ${S} {
    margin: 1px;
  }
`,I=(0,i.P)(e=>{const{items:t,wrap:a}=e;return n.createElement(P,{wrap:a},t.map((e,t)=>n.createElement(F,{key:t,item:e})))}),M=F;var T=a(9024);const R=r.Ay.div`
  position: relative;
  width: ${e=>2*e.radius}px;
  height: ${e=>2*e.radius}px;
  background: rgba(0, 0, 0, .75);
  border-radius: 50%;
  color: #FFCC00;
  font-weight: bold;
  text-align: center;
  line-height: 30px;
  pointer-events: none;

  svg {
    transform: rotate(-90deg);
  }

  span {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    text-align: center;
    letter-spacing: 0px;

    ${e=>"small"===e.size&&r.AH`
      font-size: 0.7em;
    `}
  }
`,H=e=>{const{children:t,size:a="default",xp:r}=e;let l=20,o=3;"small"===a&&(l=10,o=2);const i=T.Oz[t-1],s=T.Oz[t],c=s?(r-i)/(s-i):1,m=l-o,p=2*m*Math.PI,d=p-c*p;return n.createElement(R,{radius:l,size:a},n.createElement("svg",{height:2*l,width:2*l},n.createElement("circle",{stroke:"#FFCC00",fill:"transparent",strokeWidth:o,strokeDasharray:`${p} ${p}`,style:{strokeDashoffset:d},r:m,cx:l,cy:l})),n.createElement("span",null,t))},N=n.memo(H);var q=a(979);a(7886),a(3756),a(7515);const B=r.Ay.div`
  height: 3px;
  border-color: black;
  border-width: 1px;
  border-style: none none solid none;

  ${e=>"vertical"===e.direction&&r.AH`
    height: auto;
    width: 3px;
    border-style: solid none solid solid;
  `}
`,L=e=>{const{color:t,direction:a="horizontal"}=e;return n.createElement(B,{direction:a,style:{background:t}})},_=n.memo(L),X=r.Ay.div`
  white-space: nowrap;
`,U=r.Ay.span`
  color: #CCC;

  &:after {
    content: '.';
  }
`,W=r.Ay.span``,Y=e=>{const{player:t}=e,{color:a,name:r,team:l}=t,o=l?.tag;return n.createElement(X,null,o&&n.createElement(U,null,o),n.createElement(W,{style:{color:a}},r))},O=n.memo(Y);var j=a(2781),Z=a(8260);a(7574);const G=r.Ay.div`
  width: 25px;
  border-radius: 50%;
  position: absolute;
  transform: translate(-50%, 50%);
  pointer-events: none;

  img {
    display: block;
  }
`,V=(0,i.P)(e=>{const{selected:t,unit:a}=e,{isDead:r,position:{relX:l,relY:o}}=a,i=a instanceof c.lq;return r?null:n.createElement(G,{selected:t,style:{left:100*l+"%",bottom:100*o+"%"}},i&&n.createElement(g.PB,{refname:a.refname,variant:"icon"}))}),Q=r.Ay.div`
  width: 250px;
  height: 250px;
  position: absolute;
  bottom: 0;
  left: 0;
  z-index: 5;
  background: rgba(0, 0, 0, .5);
  border: 1px solid rgba(0, 0, 0, .5);

  @media screen and (max-width: 600px) {
    width: 150px;
    height: 150px;
    bottom: 60px;
  }
  border-left-color: black;
  border-bottom-color: black;
  border-top-right-radius: 15px;
  cursor: pointer;
  overflow: hidden;

  img {
    width: 100%;
    z-index: 1;
  }

  ${G} {
    z-index: 2;
  }
`,J=r.Ay.div`
  position: absolute;
  bottom: 50%;
  left: 50%;
  width: 100%;

  > img {
    display: block;
    transform: translate(-50%, 50%);
  }
`,K=r.Ay.div`
  position: absolute;
  z-index: 100;
  background: rgba(255, 255, 255, .45);
  pointer-events: none;
  transform: translate(-50%, 50%);
`,ee=(0,i.P)(e=>{const{camera:t,isFreeCamera:a,patch:r,selectedUnit:l,setFreeCamera:o,units:i}=e,{map:s}=r,[m,p]=(0,n.useState)(!1),d=(0,n.useRef)(null),u=(0,n.useCallback)(e=>{if(e.preventDefault(),!a)return;p(!0);const{width:t,height:n}=d.current,r=d.current.getBoundingClientRect(),l=e.clientX-r.x-t/2,i=e.clientY-r.y-n/2;o(e=>({...e,relX:l/t,relY:-i/n}))},[a,o]),h=(0,n.useCallback)(e=>{e.preventDefault(),a&&p(!1)},[a,p]),g=(0,n.useCallback)(e=>{if(!a||!m)return;const{movementX:t,movementY:n}=e,{width:r,height:l}=d.current;o(e=>({...e,relX:e.relX+t/r,relY:e.relY+-n/l}))},[m,a,o]),y=i.filter(e=>e instanceof c.lq);return n.createElement(Q,{onMouseDown:u,onMouseUp:h,onMouseMove:g,onMouseOut:h},n.createElement(J,null,n.createElement("img",{ref:d,src:`./images/minimap/${s.id}.webp`,draggable:"false",alt:`Dota 2 minimap v${s.id}`}),n.createElement(K,{style:{left:100*t.relX+"%",bottom:100*t.relY+"%",width:100*t.width+"%",height:100*t.height+"%"}}),y.map(e=>n.createElement(V,{key:e.handle,selected:l===e,unit:e}))))}),te=r.Ay.div`
  padding: 7px 7px;
  position: absolute;
  top: 54px;
  right: 10px;
  z-index: 6;
  background: rgba(0, 0, 0, .5);
  text-align: center;
`,ae=(0,i.P)(e=>{const{label:t,players:a}=e;return a.length?n.createElement("optgroup",{label:t},a.map(e=>n.createElement("option",{key:e.id,value:e.id},e.hero?.name||e.name))):null}),ne=(0,i.P)(e=>{const{cameraID:t,players:a,setCameraID:r}=e,l=a.filter(e=>e.teamID===b.y),o=a.filter(e=>e.teamID===b.dl),i=a.filter(e=>e.isBroadcaster),s=(0,n.useCallback)(e=>{r(+e.target.value)},[r]);return n.createElement(te,null,n.createElement(w,{onChange:s,value:t},n.createElement("option",{value:-1},"Free camera"),n.createElement(ae,{label:"Radiant",players:l}),n.createElement(ae,{label:"Dire",players:o}),n.createElement(ae,{label:"Broadcasters",players:i})))}),re=(0,r.Ay)(z.T)`
  margin: 11px 6px 14px;
  justify-content: space-between;
`,le=r.Ay.div`
  flex: 1;
  min-width: 3px;
  max-width: 8px;
  height: 3px;
  margin: 0 3px;
  background: #444444;
  box-shadow: 1px 1px 1px #111,
              -1px 1px 1px #111,
              1px -1px 1px #111,
              -1px -1px 1px #111;

  ${e=>e.acquired&&r.AH`
    background: #FFCC00;
  `}
`,oe=(0,i.P)(e=>{const{ability:t}=e,{level:a,maxLevel:r}=t,l=new Array(r).fill();return n.createElement(re,null,n.createElement(d,{active:a>=1},n.createElement(x,{ability:t})),n.createElement(z.z,{justify:"center"},l.map((e,t)=>n.createElement(le,{key:t,acquired:t<a}))))}),ie=(0,r.Ay)(z.z)`
  flex: 1;
`,se=(0,i.P)(e=>{const{abilities:t=[]}=e;return n.createElement(ie,null,t.map(e=>e.isVisible&&n.createElement(oe,{key:e.handle,ability:e})))}),ce=(0,r.Ay)(z.T)`
  position: relative;
  align-content: flex-start;
  width: 180px;
  padding-right: 50px;
`,me=r.Ay.div`
  position: absolute;
  top: 30px;
  right: 6px;
`,pe=r.Ay.div`
  position: absolute;
  top: 112px;
  right: 6px;
`,de=(0,i.P)(e=>{const{backpack:t,inventory:a,neutralItem:r,teleportScroll:l}=e;return n.createElement(ce,null,n.createElement(I,{items:a,wrap:!0}),t&&n.createElement(d,{active:!1},n.createElement(I,{items:t})),n.createElement(me,null,n.createElement(M,{item:r,rounded:!0})),n.createElement(pe,null,n.createElement(M,{item:l,rounded:!0})))}),ue=n.memo(de),he=r.Ay.div`
  color: #FFCC00;
  text-align: center;
  text-transform: uppercase;
`,ge=e=>{const{children:t}=e;return n.createElement(he,null,t)},ye=n.memo(ge),xe=r.Ay.div`
  position: relative;
  width: 138px;
  cursor: pointer;

  ${g.ME} {
    width: 138px;
  }

  ${u} {
    font-size: 2em;
  }
`,be=(0,i.P)(e=>{const{onClick:t,unit:a}=e,{isDead:r,respawnCooldown:l}=a,o=n.createElement(g.QS,{unit:a,variant:"portrait"}),i=l?n.createElement(h,{remaining:l.remaining},o):n.createElement(d,{active:!r},o);return n.createElement(xe,{onClick:t},i)}),Ee=(0,r.Ay)(z.z)`
  height: 160px;
  padding-bottom: 65px;
  position: absolute;
  bottom: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  background: rgba(0, 0, 0, .5);
  border: 1px solid rgba(0, 0, 0, .5);
  border-top-left-radius: 2px;

  ${he} {
    position: absolute;
    top: -25px;
    left: 69px;
    transform: translateX(-50%);
  }

  ${R} {
    position: absolute;
    left: 0;
    bottom: 75px;
    z-index: 1;
    transform: translateX(-50%);
  }

  ${xe} {
    margin-right: 8px;
  }
`,fe=(0,r.Ay)(z.T)`
  min-width: 260px;
  margin: 0 10px;
`,ve=(0,i.P)(e=>{const{selectedUnit:t,setSelection:a}=e;if(!t)return null;const{handle:r,name:l,hp:o,hpMax:i,mana:m,manaMax:p,level:d,teamID:u,xp:h,abilities:g,backpack:y,inventory:x,neutralItem:b,teleportScroll:E}=t;(0,s.EE)("esc",()=>{a(null)},[a]);const f=(0,n.useCallback)(()=>{a(r)},[r,a]),v=t instanceof c.lq;return n.createElement(Ee,null,n.createElement(ye,null,l),v&&n.createElement(N,{xp:h},d),n.createElement(be,{unit:t,onClick:f}),n.createElement(fe,null,n.createElement(se,{abilities:g}),n.createElement(A,{type:"health",value:o,max:i,teamID:u}),n.createElement(A,{type:"mana",value:m,max:p})),x&&n.createElement(ue,{backpack:y,inventory:x,neutralItem:b,teleportScroll:E}))});var Ae=a(3951);const ke=(0,r.Ay)(z.z)`
  align-items: stretch;
  height: 28px;
  margin-top: 2px;

  ${g.ME} {
    height: 100%;
    box-sizing: border-box;
    border: 1px solid #000;
  }
`,we=r.Ay.div`
  flex: 1;
  display: flex;
  align-items: center;
  height: 100%;
  position: relative;
  padding-left: 10px;
`,Ce=(0,i.P)(e=>{const{children:t,player:a}=e,{color:r,hero:l,teamID:o}=a,i=b.T3[o],s=`linear-gradient(to right, ${i}AA, ${i}00)`;return n.createElement(ke,{style:{backgroundImage:s}},n.createElement(_,{color:r,direction:"vertical"}),n.createElement(g.PB,{refname:l.refname,variant:"landscape"}),n.createElement(we,null,t))}),$e=(0,i.P)(e=>{const{definition:t,players:a}=e;return a.map(e=>n.createElement(Ce,{key:e.id,player:e},t.renderer(e)))}),De=r.Ay.div`
  display: flex;
  align-items: center;
  position: absolute;
  width: 100%;
  top: 50%;
  left: 0;
  height: 11px;
  transform: translate(0, -50%);
  mask-image: linear-gradient(to right, transparent 0%, #000F 50%);
`,ze=r.Ay.div`
  position: relative;
  border: 1px solid #0007;
  border-style: solid none solid none;
  height: 3px;

  &:after {
    display: block;
    content: '';
    position: absolute;
    top: 50%;
    right: 0;
    width: 9px;
    height: 9px;
    border: 1px solid #0009;
    border-radius: 50%;
    background-color: inherit;
    background-image: radial-gradient(#FFF5, #0000);
    transform: translate(0%, -50%);
  }
`,Se=r.Ay.div`
  position: relative;
  z-index: 2;
`,Fe=(0,i.P)(e=>{const{definition:t,players:a}=e,r=a.map(e=>t.value(e)),l=Math.max(...r)||1;return a.map((e,t)=>{const a=b.T3[e.teamID],o=r[t]/l*100|0;return n.createElement(Ce,{key:e.id,player:e},n.createElement(De,null,n.createElement(ze,{style:{background:a,width:`${o}%`}})),n.createElement(Se,null,r[t]))})}),Pe={kda:{label:"Kills / Deaths / Assists",hotkey:"Q",sort:(0,Ae.p$)((0,Ae.DN)("kda"),(0,Ae.DN)("kills"),(0,Ae.DN)("deaths"),(0,Ae.DN)("assists")),renderer:e=>`${e.kills} / ${e.deaths} / ${e.assists}`},lhd:{label:"Last Hits / Denies",hotkey:"W",sort:(0,Ae.p$)((0,Ae.DN)("lastHits"),(0,Ae.DN)("denies")),renderer:e=>`${e.lastHits} / ${e.denies}`},level:{label:"Hero Level",hotkey:"E",sort:(0,Ae.DN)("level"),value:e=>e.level},xpm:{label:"XP Per Minute",hotkey:"R",sort:(0,Ae.DN)("xpm"),value:e=>e.xpm},gold:{label:"Current Gold",hotkey:"T",sort:(0,Ae.DN)("gold"),value:e=>e.gold},networth:{label:"Net Worth",hotkey:"Y",sort:(0,Ae.DN)("networth"),value:e=>e.networth},gpm:{label:"Gold Per Minute",hotkey:"U",sort:(0,Ae.DN)("gpm"),value:e=>e.gpm}},Ie=r.Ay.div`
  position: absolute;
  top: 54px;
  left: 10px;
  z-index: 6;

  ${$.q} {
    padding: 7px 7px;
    background: rgba(0, 0, 0, .5);
    margin-bottom: 6px;
  }

  ${k.OV} {
    width: 30px;
  }
`,Me=(0,Ae.eG)("teamID"),Te=(0,i.P)(e=>{const{players:t}=e,[a,r]=(0,n.useState)("sorted"),[l,o]=(0,n.useState)("lhd"),i=Pe[l],c=(0,n.useCallback)(()=>{"collapsed"===a?r("sorted"):"sorted"===a?r("split"):"split"===a&&r("collapsed")},[a,r]),m=(0,n.useCallback)(e=>{l===e?c():(o(e),"collapsed"===a&&r("sorted"))},[c,a,l,r,o]);for(const[e,{hotkey:t}]of Object.entries(Pe))(0,s.EE)(`${t}`,()=>{m(e)},[m]);(0,s.EE)("S",()=>{r("sorted"===a?"split":"sorted")},[a,r]),(0,s.EE)("A",()=>{r("collapsed")},[r]);const p=(0,n.useCallback)(e=>{m(e.target.value)},[m]);let d=null;if("collapsed"!==a){const e=t.filter(e=>e.isPlayer&&e.hero),r="split"===a,l=Array.from(e).sort((0,Ae.p$)(r?Me:null,i.sort)),o=i.value?Fe:$e;d=n.createElement(o,{definition:i,players:l})}return n.createElement(Ie,null,n.createElement($.A,null,n.createElement(w,{onChange:p,value:l},Object.entries(Pe).map(([e,{label:t,hotkey:a}])=>n.createElement("option",{key:e,value:e},t,a?` [${a}]`:""))),n.createElement(k.Ay,{onClick:c},"collapsed"===a&&n.createElement(D.A,{name:"eye-slash"}),"sorted"===a&&n.createElement(D.A,{name:"sort-amount-down"}),"split"===a&&n.createElement(D.A,{name:"sort"}))),d)}),Re=(0,r.Ay)(z.z)`
  display: flex;
  align-items: center;
  width: 500px;
  padding: 7px 7px;
  position: absolute;
  bottom: 10px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 6;
  background: rgba(0, 0, 0, .5);
  border-radius: 100px;
  text-align: center;

  @media screen and (max-width: 520px) {
    width: calc(100vw - 16px);
    box-sizing: border-box;
    font-size: .8rem;

    > * {
      margin: auto 2px;
    }

    input[type=range] {
      min-width: 0;
      flex: 1;
    }
  }

  > * {
    margin: auto 5px;
  }

  input {
    width: 100%;
  }

  ${k.OV} {
    width: 50px;

    @media screen and (max-width: 520px) {
      width: 32px;
    }
  }
`,He=(0,i.P)(e=>{const{playbackSpeed:t,playing:a,replay:{lastTick:r,tick:l,ticksPerSecond:o},requestTick:i,setPlaying:c,setPlaybackSpeed:m}=e,p=(0,n.useCallback)(e=>{m(+e.target.value)},[m]),d=(0,n.useCallback)(()=>{c(!a)},[a,c]),u=(0,n.useCallback)(e=>{i(+e.target.value)},[i]);(0,s.EE)("space",e=>{e.preventDefault(),c(!a)},[a,c]),(0,s.EE)("left",()=>i(Math.max(0,e.replay.tick-10*o)),[i,o]),(0,s.EE)("right",()=>i(Math.min(r,e.replay.tick+10*o)),[i,o,r]);const h=(0,n.useCallback)(()=>{i(Math.max(0,l-10*o))},[i,l,o]),g=(0,n.useCallback)(()=>{i(Math.min(r,l+10*o))},[i,l,o,r]);return n.createElement(Re,null,n.createElement(k.Ay,{onClick:h,label:"Jump backwards 10s"},n.createElement(D.A,{name:"step-backward"})),n.createElement(k.Ay,{onClick:d},n.createElement(D.A,{name:a?"pause":"play"})),n.createElement(k.Ay,{onClick:g,label:"Jump forwards 10s"},n.createElement(D.A,{name:"step-forward"})),n.createElement("input",{type:"range",min:0,max:r,step:1,value:l,onChange:u}),n.createElement("div",{style:{whiteSpace:"nowrap"}},n.createElement(Z.A,{time:l/30})," / ",n.createElement(Z.A,{time:r/30})),n.createElement(w,{onChange:p,value:t},n.createElement("option",{value:"0.25"},"0.25x"),n.createElement("option",{value:"0.5"},"0.5x"),n.createElement("option",{value:"1"},"1x"),n.createElement("option",{value:"1.5"},"1.5x"),n.createElement("option",{value:"2"},"2x"),n.createElement("option",{value:"4"},"4x"),n.createElement("option",{value:"8"},"8x"),n.createElement("option",{value:"16"},"16x")))}),Ne=(0,r.Ay)(D.A).attrs(()=>({name:"sun",title:"Day"}))`
  color: #FFCC00;
  font-size: 1.25em;
`,qe=(0,r.Ay)(D.A).attrs(()=>({name:"moon",title:"Night"}))`
  color: #00CCFF;
  font-size: 1.25em;
`,Be=(0,r.Ay)(D.A).attrs(()=>({name:"pause-circle",title:"Paused"}))``,Le=r.Ay.div`
  position: relative;
  min-width: 92px;
  margin-bottom: -10px;

  svg {
    display: block;

    path {
      fill: #111;
    }
  }

  ${Z.F} {
    position: absolute;
    bottom: 6px;
    left: 50%;
    transform: translate(-50%, 0);
  }

  ${Ne}, ${qe}, ${Be} {
    position: absolute;
    top: 8px;
    left: 50%;
    transform: translate(-50%, 0);
    font-size: 1.25em;
  }
`,_e=(0,i.P)(e=>{const{game:t}=e,{clockTime:a,isDay:r,isNight:l,isPaused:o}=t;return n.createElement(Le,null,n.createElement("svg",{width:"92px",height:"58px",viewBox:"0 0 92 58"},n.createElement("path",{d:"M91.3636488,0 L78.8648919,49.483871 C77.7664824,54.1871992 77.7664824,58 71.3699917,58 L20.3175243,58 C13.9210336,58 13.9210336,54.1871992 12.8226241,49.483871 L0.323867269,0 C0.323867269,0 91.3636488,0 91.3636488,0 Z"})),o&&n.createElement(Be,null),!o&&r&&n.createElement(Ne,null),!o&&l&&n.createElement(qe,null),n.createElement(Z.A,{time:a}))}),Xe=(0,r.Ay)(D.A).attrs(()=>({name:"plug"}))`
  color: #FF1700;
  font-size: 1.25em;
`,Ue=r.Ay.div`
  position: relative;
  min-width: 59px;
  cursor: pointer;
  margin-left: 1px;

  &:last-child {
    margin-right: 1px;
  }

  ${Xe} {
    position: absolute;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
  }
`,We=r.Ay.div`
  width: 5px;
  height: 5px;
  position: absolute;
  bottom: 7px;
  left: 50%;
  z-index: 2;
  background-color: #23B200;
  border: 1px solid #008321;
  outline: 1px solid #222;
  transform: translate(-50%, 0) rotate(45deg);

  ${e=>!e.ability.isReady&&r.AH`
    background-color: #222;
    border-color: #444 #555 #444 #333;
  `}
`,Ye=(0,i.P)(e=>{const{hero:t,setSelection:a}=e,{color:r,handle:l,hp:o,hpMax:i,mana:c,manaMax:m,player:p,refname:u,respawnCooldown:y,teamID:x,ultimateAbility:b}=t,E=(p.slot+1)%10;(0,s.EE)(`${E}`,()=>{a(l)},[l,a]);const f=(0,n.useCallback)(()=>{a(l)},[l,a]);return n.createElement(Ue,{onClick:f},n.createElement(_,{color:r}),n.createElement(d,{active:p.isConnected},n.createElement(h,{remaining:y.remaining},n.createElement(g.PB,{refname:u,variant:"landscape"}),n.createElement(A,{type:"health",size:"mini",value:o,max:i,teamID:x}),n.createElement(A,{type:"mana",size:"mini",value:c,max:m}),b&&n.createElement(We,{ability:b}))),!p.isConnected&&n.createElement(Xe,null))}),Oe=(0,r.Ay)(z.z)`
  img {
    display: block;
  }
`,je=(0,i.P)(e=>{const{heroes:t,setSelection:a}=e;return n.createElement(Oe,null,t.map(e=>n.createElement(Ye,{key:e.handle,hero:e,setSelection:a})))}),Ze=r.Ay.div`
  min-width: 50px;
  font-weight: bold;
  font-size: 1.1em;
  text-align: center;
`,Ge=e=>{const{value:t}=e;return n.createElement(Ze,null,t)},Ve=n.memo(Ge),Qe=(0,r.Ay)(z.z)`
  align-items: center;
  min-height: 48px;
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  z-index: 5;
  background: rgba(0, 0, 0, .5);

  /* ten portraits and the clock are about 860 px wide: scale the bar down on narrow screens */
  @media screen and (max-width: 900px) { zoom: .8; }
  @media screen and (max-width: 720px) { zoom: .6; }
  @media screen and (max-width: 540px) { zoom: .43; }
  @media screen and (max-width: 380px) { zoom: .36; }
`,Je=(0,i.P)(e=>{const{game:t,setSelection:a,teams:r}=e,l=r.byID.get(b.y),o=r.byID.get(b.dl);return l&&o?n.createElement(Qe,null,l.isProTeam&&n.createElement(j.A,{alt:l.name,teamID:l.proID}),n.createElement(je,{heroes:l.heroes,setSelection:a}),n.createElement(Ve,{value:l.kills}),n.createElement(_e,{game:t}),n.createElement(Ve,{value:o.kills}),n.createElement(je,{heroes:o.heroes,setSelection:a}),o.isProTeam&&n.createElement(j.A,{alt:o.name,teamID:o.proID})):null}),Ke=e=>{const{children:t}=e;return n.createElement(n.Fragment,null,t)},et=r.Ay.div`
  position: absolute;
  // Adding an additional 8% to place the camera a bit higher up for comfort
  bottom: 58%;
  left: 50%;
`,tt=r.Ay.div`
  position: relative;

  > img {
    position: relative;
    display: block;
  }
`,at=r.Ay.div`
  width: 300px;
  position: absolute;
  bottom: 0;
  left: 0;
  transform: translate(-50%, 50%);
  text-align: center;

  p {
    margin: 10px 10px;
  }
`,nt=n.forwardRef((e,t)=>{const{children:a,patch:r,style:l}=e,{map:o}=r;return n.createElement(et,{style:l},n.createElement(tt,null,n.createElement(at,null,n.createElement("p",null,"Loading the Dota 2 map background..."),n.createElement("p",null,"If it never loads, your browser may not support the WebP image format."),n.createElement("p",null,"¯\\_(ツ)_/¯")),n.createElement("img",{ref:t,src:`./images/map/${o.id}.webp`,alt:`Dota 2 map v${o.id}`,style:{transform:`translate(${-50+o.backdrop.offset.x}%, ${50+o.backdrop.offset.y}%)`,width:`${o.backdrop.size}px`,height:`${o.backdrop.size}px`}}),a))}),rt=(0,r.Ay)(d)`
  width: 32px;
  height: 32px;
  border-radius: 50%;
  ${e=>e.isIllusion&&e.active&&r.AH`
    filter: sepia(100%) hue-rotate(190deg) saturate(500%);
  `}
  ${e=>"hero"===e.type&&r.AH`
    z-index: 2;
    ${()=>e.active&&!e.isIllusion&&r.AH`
      z-index: 3;
    `}
  `}
  ${e=>"building"===e.type&&r.AH`
    padding: 5px;
  `}
  ${e=>e.isLarge&&r.AH`
    padding: 10px;
  `}
  border: 3px solid ${e=>e.color}DD;
  ${e=>e.selected&&r.AH`
    border-color: white;
    z-index: 4;
  `}
  position: absolute;
  transform: translate(-50%, 50%);
  background: ${e=>e.color}AA;
  box-shadow: 1px 1px 1px #111;

  ${e=>!e.isPhantom&&r.AH`
    cursor: pointer;
  `}

  ${e=>e.isPhantom&&r.AH`
    width: 16px;
    height: 16px;
  `}

  ${g.ME} {
    display: block;
  }

  ${R} {
    position: absolute;
    bottom: 0;
    left: 0;
    transform: translate(-20%, 20%);
  }

  ${X} {
    position: absolute;
    top: -22px;
    left: 50%;
    transform: translateX(-50%);
  }
`,lt=r.Ay.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;

  &:after {
    content: '';
    position: absolute;
    top: 50%;
    right: -12px;
    width: 0;
    height: 0;
    border-top: 10px solid transparent;
    border-bottom: 10px solid transparent;
    border-left: 12px solid currentColor;
    transform: translate(0, -50%);
  }
`,ot=(0,i.P)(e=>{const{selected:t,unit:a}=e;let{color:r,rotation:l}=a;return null===l?null:(t&&(r="white"),l*=-1,n.createElement(lt,{style:{color:r,transform:`rotate(${l}deg`}}))}),it=(0,i.P)(e=>{const{selected:t,setSelection:a,unit:r}=e,{color:l,handle:o,isDead:i,isIllusion:s,isPhantom:m,isWaitingToSpawn:p,position:{relX:d,relY:u}}=r,h=(0,n.useCallback)(()=>{a(o)},[o,a]);if(p)return null;const y=r instanceof c.lq,x=y||r instanceof c.tI&&!r.isTower||"npc_dota_miniboss"===r.refname||"npc_dota_roshan"===r.refname;return n.createElement(rt,{active:!i,translucentWhenInactive:!0,color:l,onClick:m?void 0:h,isIllusion:s,isLarge:x,isPhantom:m,selected:t,style:{left:100*d+"%",bottom:100*u+"%"},type:r.type},!m&&n.createElement(ot,{selected:t,unit:r}),n.createElement(g.QS,{unit:r,variant:"icon"}),y&&n.createElement(n.Fragment,null,n.createElement(N,{xp:r.xp,size:"small"},r.level),r.player&&n.createElement(O,{player:r.player})))}),st=r.Ay.div`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 2;
  overflow: hidden;
  background-image:
    linear-gradient(45deg, #222 25%, transparent 25%),
    linear-gradient(-45deg, #222 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #222 75%),
    linear-gradient(-45deg, transparent 75%, #222 75%);
  background-size: 20px 20px;
  background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
  cursor: ${e=>e.dragging?"grabbing":"grab"};
`,ct=(0,i.P)(e=>{const{camera:t,isFreeCamera:a,patch:r,selectedUnit:l,setFreeCamera:o,setSelection:i,units:c}=e,[m,p]=(0,n.useState)(!1),d=(0,n.useRef)(null),[u]=(0,s.vh)();(0,n.useEffect)(()=>{const e=d.current?.width,t=d.current?.height;o(a=>({...a,width:e?u.width/e:0,height:t?u.height/t:0}))},[o,u]);const h=(0,n.useCallback)(e=>e.preventDefault(),[]),g=(0,n.useCallback)(e=>{e.preventDefault(),a&&p(!0)},[a,p]),y=(0,n.useCallback)(e=>{e.preventDefault(),a&&p(!1)},[a,p]),x=(0,n.useCallback)(e=>{if(!a||!m)return;const{movementX:t,movementY:n}=e,{width:r,height:l}=d.current;o(e=>({...e,relX:e.relX+-t/r,relY:e.relY+n/l}))},[m,a,o]),{relX:b,relY:E}=t;return n.createElement(st,{dragging:m,onDoubleClick:h,onMouseDown:g,onMouseUp:y,onMouseMove:x},n.createElement(nt,{patch:r,ref:d,style:{transform:`translate(${100*-b}%, ${100*E}%)`}},c.map(e=>n.createElement(it,{key:e.handle,unit:e,selected:l===e,setSelection:i}))))}),mt=r.Ay.div`
  width: 100%;
  height: 100%;
`,pt=(0,i.P)(({replay:e,startAt:t=null,focusSlot:a=null})=>{const{camera:r,cameraID:l,isFreeCamera:o,playbackSpeed:i,playing:c,requestTick:m,selectedUnit:p,setCameraID:d,setFreeCamera:u,setPlaybackSpeed:h,setPlaying:g,setSelection:y}=(0,s.V1)(e,{startAt:t,focusSlot:a});return n.createElement(mt,null,n.createElement(Ke,null,n.createElement(ee,{camera:r,isFreeCamera:o,patch:e.patch,setFreeCamera:u,units:e.units}),n.createElement(ne,{cameraID:l,players:e.players,setCameraID:d}),p&&n.createElement(ve,{key:p.handle,selectedUnit:p,setSelection:y}),n.createElement(Te,{players:e.players}),n.createElement(He,{playbackSpeed:i,playing:c,replay:e,setPlaybackSpeed:h,setPlaying:g,requestTick:m}),n.createElement(Je,{game:e.game,teams:e.teams,setSelection:y})),n.createElement(ct,{camera:r,isFreeCamera:o,patch:e.patch,selectedUnit:p,setFreeCamera:u,setSelection:y,units:e.units}))});var dt=a(725);const ut=(0,r.Ay)(q.A)`
  position: absolute;
  top: 16px;
  right: 15px;
  z-index: 5;

  /* the hero bar is centred at the top: on medium screens it reaches the corner, so the links sit above the timeline */
  @media screen and (min-width: 601px) and (max-width: 1440px) {
    top: auto;
    bottom: 64px;
  }

  @media screen and (max-width: 600px) {
    top: 26px;
    font-size: .85rem;
  }

  i {
    position: relative;
    top: 1px;
  }
`,ht=r.Ay.div`
  /* a full-screen app: the map pans inside, the page itself never scrolls */
  position: fixed;
  inset: 0;
  overflow: hidden;
  text-shadow: 1px 1px 1px #111,
               -1px 1px 1px #111,
               1px -1px 1px #111,
               -1px -1px 1px #111;
`,gt=()=>{const e=(0,l.W6)(),{id:t}=(0,l.g)(),a=new URLSearchParams((0,l.zy)().search),r=a.has("t")?+a.get("t"):null,i=a.has("p")?+a.get("p"):null,c=/^\d+$/.test(t),[m,p]=(0,n.useState)(null);return(0,s.K7)(`Match ${t}`),(0,s.Zu)(async()=>{let a;if(a=c?await dt.A.models.Match.query.get({matchID:+t}):await dt.A.models.Match.query.get({uuid:t}),!a)return void(c?e.push(`/matches/find/${t}`):e.push("/"));const n=await a.replay.blob.arrayBuffer();p(new o.A(n,{patch:a.patch}))},()=>{},[t,c]),m?n.createElement(ht,null,n.createElement(ut,{to:"/"},n.createElement(D.A,{name:"times"})," Close Replay"),n.createElement(ut,{to:`/matches/${t}/report`,style:{right:"140px"}},"Coach report"),n.createElement(C.A,{context:"replay"},n.createElement(pt,{replay:m,startAt:r,focusSlot:i}))):null},yt=()=>n.createElement(C.A,{context:"database"},n.createElement(gt,null))},9073(e,t,a){a.r(t),a.d(t,{default:()=>c});var n=a(9471),r=a(4080),l=a(3756),o=a(7574),i=a(4576),s=a(4829);const c=()=>{(0,i.A)("Find match");const e=(0,r.W6)(),{prefill:t}=(0,r.g)(),a=(0,n.useCallback)(()=>{e.push("/")},[e]);return n.createElement(l.A,{onClose:a},n.createElement("h2",null,"Find replay by match ID"),n.createElement(o.A,{onDone:a},n.createElement(s.Nw,{prefill:t}),n.createElement(s.sA,null),n.createElement(s.Fd,null),n.createElement(s.$b,null),n.createElement(s.jw,null),n.createElement(s.uF,null)))}},8464(e,t,a){a.r(t),a.d(t,{default:()=>c});var n=a(9471),r=a(4080),l=a(3756),o=a(7574),i=a(4576),s=a(4829);const c=()=>{(0,i.A)("Select replay");const e=(0,r.W6)(),t=(0,n.useCallback)(()=>{e.push("/")},[e]);return n.createElement(l.A,{onClose:t},n.createElement("h2",null,"Select local replay file"),n.createElement(o.A,{onDone:t},n.createElement(s.w1,null),n.createElement(s.$b,null),n.createElement(s.jw,null),n.createElement(s.uF,null)))}},4829(e,t,a){a.d(t,{sA:()=>u,Nw:()=>b,uF:()=>v,jw:()=>k,$b:()=>$,Fd:()=>D,w1:()=>F});var n=a(9471),r=a(3539),l=a(300),o=a(7515),i=a(725),s=a(8266),c=a(3087),m=a(9024);const p=(e,t={})=>{const a=s.CancelToken.source(),n=()=>s.request({timeout:1e4,method:"get",...t,cancelToken:a.token,url:e});return n.cancel=()=>{a.cancel()},n};var d=a(2210);const u=e=>{const{input:t,next:a,prev:s}=e,[u,h]=(0,n.useState)(null),[g,y]=(0,n.useState)(null),x=g?.replayURL,b=(0,n.useRef)(null);(0,d.Zu)(async()=>{if(await i.A.models.Match.query.get({matchID:t}))return void h("That match is already on your dashboard.");const e=await(a=t,p(`https://api.opendota.com/api/matches/${a}`,void 0));var a;let n;b.current=e;try{n=await e()}catch(e){return void(404===e.response?.status?h("That match does not exist (yet)."):429===e.response?.status?h("OpenDota query quota reached. Try again later."):h("Search failed. Try again later."))}const r={replayURL:(l=n.data).replay_url,matchID:l.match_id,leagueID:l.leagueid,duration:l.duration,endedAt:new Date(1e3*(l.start_time+l.duration)),winningTeamID:l.radiant_win?c.y:c.dl,radiant:{name:l.radiant_team?.tag,proID:l.radiant_team?.team_id,players:l.players.filter(e=>e.isRadiant).map(e=>({hero:m.RG[e.hero_id]?.name}))},dire:{name:l.dire_team?.tag,proID:l.dire_team?.team_id,players:l.players.filter(e=>!e.isRadiant).map(e=>({hero:m.RG[e.hero_id]?.name}))}};var l;y(r)},()=>{b.current?.cancel()},[t]);const E=(0,n.useCallback)(()=>{x&&a(x)},[a,x]);return n.createElement(n.Fragment,null,!g&&!u&&n.createElement(o.A,null,"Searching for match..."),g&&n.createElement(n.Fragment,null,n.createElement("p",null,"Is this the match you are looking for?"),n.createElement(l.A,{match:g,isPreview:!0}),!x&&n.createElement(n.Fragment,null,n.createElement(o.A,{kind:"error"},"No replay is available for this match."),n.createElement(r.Ay,{fancy:!0,onClick:s},"Back")),x&&n.createElement(n.Fragment,null,n.createElement(r.pG,null,n.createElement(r.Ay,{fancy:!0,onClick:E},"Yes, load this replay"),n.createElement(r.Ay,{fancy:!0,onClick:s},"Back")),n.createElement(o.A,null,n.createElement("strong",null,"Note:")," The replay for this match will be downloaded automatically.",n.createElement("br",null),"Replays are typically between 40 MB and 120 MB in size."))),u&&n.createElement(n.Fragment,null,n.createElement(o.A,{kind:"error"},u),n.createElement(r.Ay,{fancy:!0,onClick:s},"Back")))};var h=a(842),g=a(8653),y=a(979);const x=(0,h.Ay)(g.A)`
  // TODO: Refactor this into some generic text input component
  input {
    display: block;
    border: 0;
    border-radius: 4px;
    padding: 0.4em 0.8em;
    margin: .5em auto;
  }
`,b=e=>{const{invalidate:t,next:a,prefill:l=""}=e,[i,s]=(0,n.useState)(l),c=/^\d+$/.test(i),m=(0,n.useCallback)(e=>{s(e.target.value),t()},[t]),p=(0,n.useCallback)(async e=>{e.preventDefault(),t(),a(+i)},[t,i,a]),d=(0,n.useRef)();(0,n.useEffect)(()=>{d.current.focus()},[d]);const u=n.createElement(y.A,{to:"https://www.opendota.com"},"OpenDota");return n.createElement(x,{onSubmit:p},n.createElement("input",{type:"input",maxLength:"15",onChange:m,pattern:"\\d+",placeholder:"Match ID",ref:d,required:!0,value:i}),n.createElement(r.Ay,{fancy:!0,type:"submit",disabled:!c},"Search"),n.createElement(o.A,null,n.createElement("strong",null,"Note:")," This will request match data from ",u,"."))};var E=a(1805);const f="PBDEMS2\0",v=e=>{const{input:t,next:a}=e,[[r,l],s]=(0,n.useState)([]),[c,m]=(0,n.useState)(null);return(0,d.Zu)(async()=>{if(s([]),m(null),!await(async e=>{const{length:t}=f;return!(e.size<t)&&await e.slice(0,8).text()===f})(t))return void m("Not a valid Dota 2 replay file.");const e=new i.A.models.Match;try{await e.update(t)}catch(e){return void s([e,"parser"])}const{matchID:n}=e;if(n&&await i.A.models.Match.query.get({matchID:n}))m("That match is already on your dashboard.");else{try{await e.save()}catch(e){return void s([e,"database"])}a(e)}},[t]),n.createElement(n.Fragment,null,!c&&n.createElement(o.A,null,"Please wait..."),c&&n.createElement(o.A,{kind:"error"},c),r&&n.createElement(E.A,{error:r,context:l}))};function A(){return new Worker(a.p+"redota-bzip2-decompressor-075eff81.worker.js")}const k=e=>{const{input:t,next:a,reset:l}=e,[i,s]=(0,n.useState)(null),[c,m]=(0,n.useState)(0),p=(0,n.useRef)(null);return(0,d.Zu)(async()=>{if(!await(async e=>{const{length:t}="BZh";return!(e.size<t)&&"BZh"===await e.slice(0,t).text()})(t))return void a(t);const e=new A;p.current=e,e.addEventListener("error",t=>{s(t),e.terminate()}),e.addEventListener("message",n=>{const{data:r}=n;if("progress"===r.type)m(r.processed/r.total*100|0);else if("complete"===r.type){const{result:n}=r,l=t.name.replace(/\.bz2$/,""),o=new File([n],l,{lastModified:t.lastModified});e.terminate(),a(o)}});const n=await t.arrayBuffer();e.postMessage(n,[n])},()=>{p.current?.terminate()},[t]),n.createElement(n.Fragment,null,!i&&n.createElement(n.Fragment,null,n.createElement(o.A,null,"Decompressing replay file...",n.createElement("br",null),c,"%"),n.createElement(r.Ay,{fancy:!0,onClick:l},"Cancel")),i&&n.createElement(E.A,{error:i}))};function w(){return new Worker(a.p+"redota-zstd-decompressor-01837066.worker.js")}const C=[40,181,47,253],$=e=>{const{input:t,next:a,reset:l}=e,[i,s]=(0,n.useState)(null),[c,m]=(0,n.useState)(0),p=(0,n.useRef)(null);return(0,d.Zu)(async()=>{if(!await(async e=>{const{length:t}=C;if(e.size<t)return!1;const a=new Uint8Array(await e.slice(0,t).arrayBuffer());return C.every((e,t)=>a[t]===e)})(t))return void a(t);const e=new w;p.current=e,e.addEventListener("error",t=>{s(t),e.terminate()}),e.addEventListener("message",n=>{const{data:r}=n;if("progress"===r.type)m(r.processed/r.total*100|0);else if("complete"===r.type){const{result:n}=r,l=t.name.replace(/\.zstd?$/,""),o=new File([n],l,{lastModified:t.lastModified});e.terminate(),a(o)}else"error"===r.type&&(s(r.error),e.terminate())}),e.postMessage(t)},()=>{p.current?.terminate()},[t]),n.createElement(n.Fragment,null,!i&&n.createElement(n.Fragment,null,n.createElement(o.A,null,"Decompressing replay file...",n.createElement("br",null),c,"%"),n.createElement(r.Ay,{fancy:!0,onClick:l},"Cancel")),i&&n.createElement(E.A,{error:i}))},D=e=>{const{input:t,next:a,reset:l}=e,[i,s]=(0,n.useState)(null),[c,m]=(0,n.useState)(0),u=(0,n.useRef)(null);return(0,d.Zu)(async()=>{const e=((e,t)=>p(`/api/replay?replay=${encodeURIComponent(e)}`,{...t,responseType:"blob",timeout:0}))(t,{onDownloadProgress:e=>{e.lengthComputable&&m(e.loaded/e.total*100|0)}});let n;u.current=e;try{n=await e()}catch(e){return void(404===e.response?.status?s("Replay data for this match is not yet or no longer available."):s("Replay data could not be retrieved. Try again later."))}const r=t.split("/").pop(),l=new File([n.data],r,{lastModified:new Date(Date.parse(n.headers["last-modified"]))});a(l)},()=>{u.current?.cancel()},[t]),n.createElement(n.Fragment,null,!i&&n.createElement(n.Fragment,null,n.createElement(o.A,null,"Downloading replay file...",n.createElement("br",null),c,"%"),n.createElement(r.pG,null,n.createElement(r.Ay,{fancy:!0,onClick:l},"Cancel"))),i&&n.createElement(n.Fragment,null,n.createElement(o.A,{kind:"error"},i),n.createElement(r.Ay,{fancy:!0,onClick:l},"Back")))};var z=a(2048);const S=h.Ay.div`
  text-align: left;
  border-top: 1px solid rgba(125, 125, 125, .25);
  color: gray;

  p {
    margin-top: 1.5em;
  }

  pre {
    margin-left: 1.5em;
    font-size: .8em;
  }
`,F=e=>{const{invalidate:t,next:a}=e,r=(0,n.useCallback)(e=>{const n=e.target.files[0];n?a(n):t()},[t,a]);return n.createElement(g.A,null,n.createElement("input",{type:"file",onChange:r,accept:".dem,.bz2,.zst,.zstd"}),n.createElement("p",null,n.createElement("strong",null,"Note:")," The replay file you select is never uploaded to any server."),n.createElement(S,null,n.createElement("p",null,"Where to find your local Dota 2 replay files?"),n.createElement("p",null,n.createElement(z.A,{brand:!0,name:"windows"})," Windows:",n.createElement("pre",null,"C:\\Program Files (x86)\\Steam\\SteamApps\\common\\dota 2 beta\\dota\\replays")),n.createElement("p",null,n.createElement(z.A,{brand:!0,name:"apple"})," macOS:",n.createElement("pre",null,"~/Library/Application Support/Steam/steamapps/common/dota 2 beta/game/dota/replays")),n.createElement("p",null,n.createElement(z.A,{brand:!0,name:"linux"})," Linux:",n.createElement("pre",null,"~/.local/share/Steam/steamapps/common/dota 2 beta/game/dota/replays"))))}}}]);