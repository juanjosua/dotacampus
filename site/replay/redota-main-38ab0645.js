(()=>{"use strict";var e,t,a,r={3025(e,t,a){var r=a(9471),n=a(9834),l=a(4988),o=a(842),i=a(2866),s=a(4080),c=a(4576),m=a(5923),d=a(3539),u=a(3763),p=a(979),h=a(7515),g=a(725),f=a(2210),b=a(300);const E=()=>{const e=(0,s.W6)(),[t,a]=(0,f.$S)(()=>g.A.models.Match.query.orderBy("endedAt").reverse().toArray()),n=(0,r.useCallback)(()=>{e.push("/matches/find")},[e]),l=(0,r.useCallback)(()=>{e.push("/matches/select")},[e]);let o=null;if(!a){const e=t.reduce((e,t)=>e+t.replay.size,0);o=Math.round(e/1e6)}const i=r.createElement(p.A,{to:"/matches/find/5712001132"},"searching for a professional game"),c=r.createElement(d.pG,null,r.createElement(d.Ay,{fancy:!0,onClick:n},"Find replay by match ID"),r.createElement(d.Ay,{fancy:!0,onClick:l},"Select local replay file"));return r.createElement(r.Fragment,null,!a&&!t.length&&r.createElement(h.A,{kind:"instructions"},"Get started by ",i,"."),!a&&t.length>5&&c,!a&&t.map(e=>r.createElement(b.A,{key:e.uuid,match:e})),c,o>0&&r.createElement(r.Fragment,null,r.createElement("p",null,"The above replays take up approximately ",r.createElement("strong",null,o," MB")," of storage space in your browser. Use the trash cans to get rid of unwanted replays."),r.createElement("p",null,r.createElement("strong",null,"Note:")," Your browser may perform house keeping and remove replay data. Keep a copy if you need them.")))},y=o.Ay.div``,A=()=>r.createElement(y,null,r.createElement("h2",null,"Matches"),r.createElement(u.A,{context:"database"},r.createElement(E,null)));var _=a(2048);const w=o.Ay.aside``,v=()=>{const e=r.createElement(p.A,{to:"https://github.com/dotabuff/manta"},"Dotabuff"),t=r.createElement(p.A,{to:"https://github.com/timkurvers/redota"},r.createElement(_.A,{brand:!0,name:"github"})," GitHub"),a=r.createElement(p.A,{to:"https://moddota.com"},"ModDota"),n=r.createElement(p.A,{to:"https://www.opendota.com"},"OpenDota"),l=r.createElement(p.A,{to:"https://github.com/skadistats/clarity"},"Skadistats");return r.createElement(w,null,r.createElement("h2",null,"What is this?"),r.createElement("p",null,"Watch a Dota 2 match on a 2D map in your browser. Search a match ID, or upload a replay file from your Dota folder (steamapps/common/dota 2 beta/game/dota/replays)."),r.createElement("p",null,"Valve keeps replay files for about two weeks, so match ID search only works for recent games. The file is parsed in your browser and never uploaded."),r.createElement("p",null,"The viewer is based on ReDota, an open-source project on ",t,"."),r.createElement("h2",null,"Performance"),r.createElement("p",null,"Real-time playback of replays can be taxing on your machine, but should be performant in recent versions of modern browsers."),r.createElement("h2",null,"Attribution"),r.createElement("p",null,"ReDota is a heavily derived project and stands on the shoulders of giants, notably parsers by ",e," and ",l,"."),r.createElement("p",null,"Special thanks to community members from ",n," and ",a," who assisted in deciphering replay specifics."))},k=o.Ay.div`
  width: 2px;
  background: linear-gradient(
    to bottom,
    rgba(151, 151, 151, 0) 0%, rgba(151, 151, 151, .15) 10%,
    rgba(151, 151, 151, .15) 90%, rgba(151, 151, 151, 0) 100%
  );
  margin: 0 20px;
`,x=o.Ay.div``,D=(0,o.Ay)(m.A)`
  @media screen and (min-width: 900px) {
    ${x} {
      display: flex;
      flex-direction: row-reverse;
    }

    ${y} {
      width: 76%;
    }

    ${w} {
      width: 24%;
    }
  }
`,T=e=>{const{children:t}=e;return(0,c.P)(),r.createElement(D,null,r.createElement(x,null,r.createElement(v,null),r.createElement(k,null),r.createElement(A,null)),t)},C=(0,o.Ay)(m.A)`
  text-align: center;
`,S=()=>((0,c.A)("404"),r.createElement(C,null,r.createElement("h2",null,"404 Not Found"),r.createElement("p",null,"Exist, this page does not."))),I=(0,l.Ay)(()=>Promise.all([a.e(121),a.e(234),a.e(652),a.e(115)]).then(a.bind(a,2565))),$=(0,l.Ay)(()=>Promise.all([a.e(121),a.e(234),a.e(652),a.e(731)]).then(a.bind(a,8454))),F=(0,l.Ay)(()=>Promise.all([a.e(121),a.e(234),a.e(652),a.e(731)]).then(a.bind(a,5256))),O=(0,l.Ay)(()=>Promise.all([a.e(121),a.e(234),a.e(652),a.e(731)]).then(a.bind(a,3972))),P=(0,l.Ay)(()=>Promise.all([a.e(121),a.e(234),a.e(652),a.e(115)]).then(a.bind(a,9073))),M=(0,l.Ay)(()=>Promise.all([a.e(121),a.e(234),a.e(652),a.e(115)]).then(a.bind(a,8464))),N=o.Ay.div`
  box-sizing: content-box;
  letter-spacing: 0.5px;
`,z=()=>r.createElement(N,null,r.createElement(i.I9,null,r.createElement(s.dO,null,r.createElement(s.qh,{exact:!0,path:["/","/matches","/matches/find/:prefill?","/matches/select"]},r.createElement(T,null,r.createElement(s.qh,{path:"/matches/find/:prefill?"},r.createElement(P,null)),r.createElement(s.qh,{path:"/matches/select"},r.createElement(M,null)))),r.createElement(s.qh,{path:"/r/:id"},r.createElement(F,null)),r.createElement(s.qh,{path:"/progress"},r.createElement(O,null)),r.createElement(s.qh,{path:"/matches/:id/report"},r.createElement($,null)),r.createElement(s.qh,{path:"/matches/:id"},r.createElement(I,null)),r.createElement(s.qh,null,r.createElement(S,null)))));window.addEventListener("unhandledrejection",({reason:e})=>{if("ChunkLoadError"!==e?.name)return;const t=Number(sessionStorage.getItem("chunk-reload"));Date.now()-t<6e4||(sessionStorage.setItem("chunk-reload",Date.now()),window.location.reload())});const j=document.querySelector("#container");n.render(r.createElement(z,null),j)},3539(e,t,a){a.d(t,{Ay:()=>m,OV:()=>i,pG:()=>c});var r=a(9471),n=a(842),l=a(7643);function o(){return o=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)({}).hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},o.apply(null,arguments)}const i=n.Ay.button`
  appearance: none;
  background: none;
  border: none;
  color: #FFFFFF;
  text-align: center;
  font-size: 1rem;
  cursor: pointer;

  ${e=>e.fancy&&n.AH`
    background: #610606;
    box-shadow: inset 1px 1px 0 0 #B60A0A, inset -1px -1px 0 0 #410404;
    border-radius: 6px;
    padding: 6px 40px;
    margin: .5em 1em 1em;
    font-family: 'Galdeano', sans-serif;
    text-shadow: 1px 1px 0 #942020, -1px -1px 1px #000000;

    ${!e.disabled&&n.AH`
      &:hover, &:focus {
        filter: saturate(125%);
      }
    `}
  `}

  ${e=>e.disabled&&n.AH`
    filter: brightness(50%);
    cursor: not-allowed;
  `}
`,s=(0,n.Ay)(l.z)`
  margin-top: .8125rem;

  ${i} {
    margin: 1em;
  }
`,c=e=>r.createElement(s,o({justify:"center"},e)),m=e=>{const{label:t,...a}=e,n={};return t&&(n["aria-label"]=t,n.title=t),r.createElement(i,o({type:"button"},a,n))}},1805(e,t,a){a.d(t,{A:()=>s});var r=a(9471),n=a(842),l=a(979);const o=n.Ay.div`
  display: block;
  position: relative;
  padding: 20px;
  border-radius: 5px;
  background: #820000;
  border: 1px solid #FF0000;
  color: #FFFFFF;
  text-shadow: 1px 1px 1px #000000;
  text-align: left;

  h3 {
    margin-top: 0;
  }

  details {
    margin-top: 1.5em;
  }

  summary {
    cursor: pointer;
  }

  pre {
    max-height: 15em;
    padding-left: 1.5em;
    overflow: auto;
    white-space: pre-wrap;
    font-size: .8rem;
    text-shadow: none;
  }
`,i=n.Ay.div`
  padding: 1.25em;
`,s=e=>{const{context:t,error:a}=e,n=r.createElement(l.A,{to:"https://github.com/timkurvers/redota/issues",grayscale:!0},"open an issue"),{name:s,message:c}=a,m=`${s?`${s}: `:""}${c}\n`;let{stack:d}=a;return d&&(d=d.startsWith(m)?d.replace(m,""):d.replace(/^/gm,"    at ")),r.createElement(i,null,r.createElement(o,null,r.createElement("h3",null,"Whoops, an error occurred!"),"database"===t&&r.createElement(r.Fragment,null,r.createElement("p",null,"ReDota stores match and replay data in a local database in your browser and unfortunately something went wrong trying to access it."),r.createElement("p",null,"Please note that private / incognito mode is ",r.createElement("strong",null,"NOT")," supported in Mozilla Firefox and Safari as these browsers restrict access or lack features while in this mode.")),r.createElement("p",null,"If you believe this to be a bug in the replay viewer, please ",n,"."),r.createElement("details",null,r.createElement("summary",null,"Technical details"),r.createElement("pre",null,m,d))))}},3763(e,t,a){a.d(t,{A:()=>o});var r=a(9471),n=a(1805);class l extends r.Component{constructor(e){super(e),this.state={error:null}}static getDerivedStateFromError(e){return{error:e}}render(){const{children:e,context:t}=this.props,{error:a}=this.state;return a?r.createElement(n.A,{context:t,error:a}):e}}const o=l},2048(e,t,a){a.d(t,{A:()=>l});var r=a(9471);const n=a(842).Ay.i``,l=e=>{const{brand:t,className:a="",name:l,title:o}=e,i=`${t?"fab":"fas"} fa-${l} ${a}`;return r.createElement(n,{className:i,title:o})}},979(e,t,a){a.d(t,{A:()=>c});var r=a(9471),n=a(842),l=a(2866);function o(){return o=Object.assign?Object.assign.bind():function(e){for(var t=1;t<arguments.length;t++){var a=arguments[t];for(var r in a)({}).hasOwnProperty.call(a,r)&&(e[r]=a[r])}return e},o.apply(null,arguments)}const i=(0,n.Ay)(l.N_)`
  color: #f58220;
  text-decoration: none;

  &:hover, &:focus {
    color: #ffd98a;
  }

  ${e=>e.grayscale&&n.AH`
    color: #CCC;
    border-bottom: 1px solid currentColor;

    &:hover, &:focus {
      color: #FFF;
    }
  `}
`,s=e=>{const{to:t}=e;return t.startsWith("http")?r.createElement(i,o({as:"a",href:t},e)):r.createElement(i,e)},c=r.memo(s)},7886(e,t,a){a.d(t,{A:()=>n});var r=a(9471);const n=()=>r.createElement("span",{style:{display:"inline-flex",alignItems:"center",gap:"0.5em"}},r.createElement("img",{alt:"",src:"/logo.png",width:"34",height:"34"}),r.createElement("span",{style:{color:"#f2b33d",fontWeight:700}},"Dotacampus Replay"))},7515(e,t,a){a.d(t,{A:()=>o});var r=a(9471),n=a(842);const l=n.Ay.p`
  color: #BBB;
  text-align: center;

  ${e=>"error"===e.kind&&n.AH`
    color: #e3402a;
  `}

  ${e=>"warning"===e.kind&&n.AH`
    color: #B08C00;
  `}
`,o=e=>{const{children:t,kind:a="notice"}=e;return r.createElement(l,{kind:a},t)}},3066(e,t,a){a.d(t,{Lf:()=>E,PB:()=>y,mD:()=>A,ME:()=>f,tp:()=>_,QS:()=>v});var r=a(9471),n=a(842);const l="./images",o="https://cdn.cloudflare.steamstatic.com/apps/dota2/images",i=["ancient_rock_golem_weakening_aura","berserker_troll_break","black_drake_magic_amplification_aura","creep_irresolute","creep_piercing","creep_siege","enraged_wildkin_hurricane","fel_beast_haunt","flagbearer_creep_aura_effect","forest_troll_high_priest_heal_amp_aura","frogmen_arm_of_the_deep","frogmen_congregation_of_the_deep","frogmen_riverborn_aura","frogmen_tendrils_of_the_deep","frogmen_water_bubble_large","frogmen_water_bubble_medium","frogmen_water_bubble_small","frostbitten_golem_time_warp_aura","furbolg_enrage_attack_speed","furbolg_enrage_damage","giant_wolf_intimidate","harpy_scout_take_off","hill_troll_rally","ice_shaman_incendiary_bomb","kobold_disarm","kobold_tunneler_prospecting","miniboss_alleviation","miniboss_unyielding_shield","miniboss_radiance","miniboss_reflect","ogre_bruiser_ogre_smash","roshan_grab_and_throw","roshan_revengeroar","warpine_raider_seed_shot"],s={bex:["portrait","icon"],dawnbreaker:["portrait","landscape","icon"],kez:["icon"],largo:["icon"],marci:["portrait","icon"],muerta:["portrait","icon"],primal_beast:["portrait","icon"],ringmaster:["icon"]},c=["npc_dota_neutral_ancient_frog","npc_dota_neutral_ancient_frog_mage","npc_dota_neutral_froglet","npc_dota_neutral_froglet_mage","npc_dota_neutral_grown_frog","npc_dota_neutral_grown_frog_mage","npc_dota_neutral_tadpole"],m=["npc_dota_base_additive","npc_dota_base","npc_dota_broodmother_web","npc_dota_companion","npc_dota_thinker"],d="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==",u=e=>{if(!e)return d;let t=`${o}/dota_react`;return i.includes(e)&&(t=l),`${t}/abilities/${e}.png`},p=(e,t)=>{if(!e)return d;const a=e.replace("npc_dota_hero_","");let r=null;switch(t){case"portrait":r="_vert.jpg";break;default:case"landscape":r="_sb.png";break;case"icon":r="_icon.png"}let n=o;return s[a]?.includes(t)&&(n=l),`${n}/heroes/${a}${r}`},h=e=>{if(!e)return d;let t=e.replace("item_","");return t.startsWith("recipe_")&&(t="recipe"),`${o}/dota_react/items/${t}.png`},g=e=>`${o}/dota_react/teams/${e}.png`,f=n.Ay.img`
  user-select: none;
`,b=e=>{const{alt:t,src:a,title:n,onError:l}=e,o=(0,r.useCallback)(e=>{e.preventDefault()},[]);return r.createElement(f,{src:a,draggable:"false",alt:t,title:n,onError:l,onDragStart:o})},E=r.memo(e=>{const{name:t,refname:a}=e;return r.createElement(b,{alt:t,src:u(a),title:t})}),y=r.memo(e=>{const{refname:t,variant:a}=e;return r.createElement(b,{src:p(t,a)})}),A=r.memo(e=>{const{name:t,refname:a}=e;return r.createElement(b,{alt:t,src:h(a),title:t})}),_=r.memo(e=>{const{alt:t,teamID:a}=e,[n,l]=(0,r.useState)(!1);return n?r.createElement("span",null,t):r.createElement(b,{alt:t,src:g(a),title:t,onError:()=>l(!0)})}),w=r.memo(e=>{const{refname:t,variant:a}=e,n=((e,t)=>{if(!e||m.includes(e))return d;switch(t){case"portrait":return c.includes(e)?`${l}/portraits/missing.png`:`${l}/portraits/${e}.jpg`;case"icon":return`${l}/icons/${e}.png`;default:return null}})(t,a);return n?r.createElement(b,{src:n}):null}),v=r.memo(e=>{const{unit:t,unit:{refname:a},variant:n}=e;return"hero"===t.type?r.createElement(y,{refname:a,variant:n}):r.createElement(w,{refname:a,variant:n})})},7643(e,t,a){a.d(t,{T:()=>l,z:()=>n});var r=a(842);const n=r.Ay.div.withConfig({shouldForwardProp:e=>"wrap"!==e})`
  display: flex;
  flex-direction: row;

  ${e=>"center"===e.justify&&r.AH`
    justify-content: center;
  `}

  ${e=>e.wrap&&r.AH`
    flex-wrap: wrap;
  `}
`,l=(0,r.Ay)(n)`
  flex-direction: column;
`},2781(e,t,a){a.d(t,{A:()=>s,q:()=>o});var r=a(9471),n=a(842),l=a(3066);const o=n.Ay.div`
  padding: 0 10px;
  text-align: center;

  ${l.ME} {
    max-width: 40px;
  }
`,i=e=>{const{alt:t,teamID:a}=e;return r.createElement(o,null,r.createElement(l.tp,{alt:t,teamID:a}))},s=r.memo(i)},8260(e,t,a){a.d(t,{A:()=>l,F:()=>n});var r=a(9471);const n=a(842).Ay.span``,l=e=>{let{time:t}=e;const a=t<0?"-":"";t=Math.abs(t);const l=t/3600|0;t%=3600;const o=t/60|0;t%=60;const i=0|t;return r.createElement(n,null,a,l>0&&r.createElement(r.Fragment,null,l,":"),`00${o}`.slice(-2),":",`00${i}`.slice(-2),a?" ":"")}},4576(e,t,a){a.d(t,{A:()=>s,P:()=>i});var r=a(9471),n=a(4080);const l=document.title,o=(e=null)=>{const t=(0,n.zy)();(0,r.useEffect)(()=>{document.title=e?`${e} | Dotacampus Replay`:l},[t,e])},i=o,s=o},300(e,t,a){a.d(t,{A:()=>x});var r=a(9471),n=a(842),l=a(3539);const o=n.Ay.span`
  white-space: nowrap;
`,i=e=>{const{date:t}=e;return t?r.createElement(o,null,t.toLocaleString("en-US",{year:"numeric",month:"short",day:"numeric"})):"-"};var s=a(2048),c=a(979),m=a(2781),d=a(8260),u=a(6241),p=a(3066),h=a(7643),g=a(3087);const f=(0,n.Ay)(h.z)`
  padding: 12px 15px;
  background: rgba(255, 255, 255, .02);
  border-radius: 10px;
  margin: 6px 0;
  align-items: center;

  &:nth-child(2n) {
    background: rgba(255, 255, 255, .04);
  }

  &:hover {
    background: rgba(255, 255, 255, .06);
  }

  @media screen and (max-width: 600px) {
    flex-wrap: wrap;
  }
`,b=(0,n.Ay)(h.z)`
  height: 26px;
  align-items: center;
  justify-content: flex-end;
  font-size: 0.8rem;

  ${m.q}, ${h.z} {
    height: 100%;
  }

  ${p.ME} {
    height: 100%;
    margin-right: 2px;
    vertical-align: middle;
  }

  i + ${h.z} {
    margin-left: 10px;
  }

  & + & {
    margin-top: 2px;
  }
`,E=e=>{const{team:t,isWinner:a}=e,{name:n,players:l,proID:o}=t;return r.createElement(b,null,a&&r.createElement(s.A,{name:"trophy",title:"Winner"}),o>0&&r.createElement(m.A,{alt:n,teamID:o}),r.createElement(h.z,null,l.map((e,t)=>r.createElement(p.PB,{key:e.hero||t,refname:e.hero,variant:"landscape"}))))},y=(0,n.Ay)(h.T)`
  border-left: 1px solid rgba(151, 151, 151, .15);
  margin-left: 18px;
  padding-left: 10px;

  ${l.OV} {
    opacity: .5;
    padding: 5px 10px;

    &:hover, &:focus {
      opacity: 1;
    }
  }
`,A=n.Ay.div`
  min-width: 90px;
  text-align: center;
  white-space: nowrap;

  @media screen and (max-width: 700px) {
    display: none;
  }
`,_=(0,n.Ay)(h.T)`
  flex-grow: 1;
`,w=(0,n.Ay)(h.z)``,v=n.Ay.div`
  opacity: .25;
  margin-left: .5em;
`,k=(0,n.Ay)(h.T)`
  min-width: 340px;
  min-height: 54px;

  /* phones: the lineup takes its own line under the match details instead of widening the page */
  @media screen and (max-width: 600px) {
    min-width: 0;
    width: 100%;
    order: 3;
    margin-top: 8px;
  }
`,x=e=>{const{match:t,isPreview:a=!1}=e,{id:n,duration:o,endedAt:m,gameMode:p,label:h,patch:b,radiant:x,dire:D,winningTeamID:T}=t,C=(0,r.useCallback)(()=>{const e=document.createElement("a");e.setAttribute("download",t.replay.filename),e.setAttribute("href",URL.createObjectURL(t.replay.blob)),e.click()},[t]),S=(0,r.useCallback)(()=>{t.delete()},[t]);return r.createElement(f,null,r.createElement(_,null,!a&&r.createElement(c.A,{to:`/matches/${n}`},h),!a&&r.createElement(c.A,{to:`/matches/${n}/report`},"Coach report"),u.A[p]?.name,r.createElement(w,null,r.createElement(i,{date:m}),b&&r.createElement(v,null,b.name))),r.createElement(A,null,r.createElement(d.A,{time:o})),r.createElement(k,{justify:"center"},x&&r.createElement(E,{team:x,isWinner:T===g.y}),D&&r.createElement(E,{team:D,isWinner:T===g.dl})),!a&&r.createElement(y,null,r.createElement(l.Ay,{onClick:C,label:"Download replay"},r.createElement(s.A,{name:"file-download"})),r.createElement(l.Ay,{onClick:S,label:"Remove match"},r.createElement(s.A,{name:"trash-alt"}))))}},5923(e,t,a){a.d(t,{A:()=>p});var r=a(9471),n=a(842),l=a(2048),o=a(979),i=a(7886);const s=n.Ay.div`
  position: relative;
  max-width: 1000px;
  padding: 0 64px;
  margin: 0 auto;
  text-shadow: 1px 1px 1px #000000;

  h1, h2 {
    margin-top: 1.5em;
    font-weight: normal;
    font-size: 1.625rem;
  }

  @media screen and (max-width: 1128px) {
    padding: 0 25px;
  }
`,c=n.Ay.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  z-index: 0;
  opacity: .5;
  overflow: hidden;

  &:before {
    content: '';
    display: block;
    width: 100%;
    height: 100%;
    position: absolute;
    top: 0;
    left: 0;
    z-index: 1;
    background:
      linear-gradient(to right, #0E0E0E 0%, rgba(14, 14, 14, 0.00) 10%, rgba(14, 14, 14, 0.00) 90%, #0E0E0E 100%),
      linear-gradient(to bottom, rgba(14, 14, 14, 0.00) 0%, #0E0E0E 82%);
  }
`,m=n.Ay.div`
  position: relative;
  z-index: 2;
`,d=n.Ay.header`
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: center;
  padding-top: 2.75em;

  h1, p {
    margin: 0;
  }

  p {
    font-family: 'Galdeano', sans-serif;
    font-size: 1.125rem;
    color: #D4D4D4;
    letter-spacing: 1.15px;
  }
`,u=n.Ay.div`
  opacity: .25;
  padding: 2em 0;
  text-align: center;

  p {
    font-size: .75rem;
  }
`,p=e=>{const{children:t,className:a}=e,n=r.createElement(o.A,{to:"https://github.com/timkurvers/redota/#legalese",grayscale:!0},"legal and resource attributions"),p=r.createElement(o.A,{to:"https://github.com/timkurvers/redota/compare/v1.14.0...v1.15.0",grayscale:!0},"v1.15.0");return r.createElement(s,null,r.createElement(d,null,r.createElement(o.A,{to:"/"},r.createElement(i.A,null)),r.createElement("p",null,"Watch any Dota 2 match in the browser. ",r.createElement("a",{href:"/",style:{color:"#f2b33d"}},"Back to Dotacampus")," · ",r.createElement(o.A,{to:"/progress"},"My progress"))),r.createElement(c,null,r.createElement("img",{src:"./images/backdrop.jpg",alt:""})),r.createElement(m,{className:a},t),r.createElement(u,null,r.createElement("p",null,r.createElement("strong",null,"Viewer based on ReDota ",p," by Tim Kurvers (MIT licence)")),r.createElement("p",null,"Dota 2 is a registered trademark of Valve Corporation.",r.createElement("br",null),"Image resources, lore and other references are property of Valve Corporation."),r.createElement("p",null,"See additional ",n," on ",r.createElement(l.A,{brand:!0,name:"github"})," GitHub.")))}},3087(e,t,a){a.d(t,{Dq:()=>n,F6:()=>l,Hg:()=>o,T3:()=>p,T4:()=>i,dl:()=>m,tV:()=>r,tp:()=>s,y:()=>c});const r=16384,n=128,l={[-1]:"#DDDDDD",0:"#3375FF",1:"#66FFBF",2:"#BF00BF",3:"#F3F00B",4:"#FF6B00",5:"#FE86C2",6:"#A1B447",7:"#65D9F7",8:"#008321",9:"#A46900"},o={UNKNOWN:0,NOT_YET_CONNECTED:1,CONNECTED:2,DISCONNECTED:3,ABANDONED:4,LOADING:5,FAILED:6},i={INIT:0,WAIT_FOR_PLAYERS_TO_LOAD:1,HERO_SELECTION:2,STRATEGY_TIME:3,PRE_GAME:4,GAME_IN_PROGRESS:5,POST_GAME:6,DISCONNECT:7,PREGAME:4,START:5,END:6},s=1,c=2,m=3,d=4,u=5,p={[c]:"#23B200",[m]:"#B21000",[d]:"#CAAA32",[u]:"#CCCCCC"}},725(e,t,a){a.d(t,{A:()=>p});var r=a(5830),n=(a(7947),a(3087)),l=a(1081);const o=[{id:"7.33",size:19134,backdrop:{size:4700,offset:{x:-1.2,y:-.3}}},{id:"7.38",size:19134,backdrop:{size:4700,offset:{x:-1.2,y:-.3}}},{id:"7.40",size:19134,backdrop:{size:4700,offset:{x:-1.2,y:-.3}}}],i=[];let s=0;for(const e of l.F6){const t=s+1,a=o[t];e.name===a?.id&&(s=t),i.unshift({...e,date:new Date(e.date),map:o[s]})}const c=i;let m=null;const d="matches",u=new r.default("redota");u.version(1).stores({matches:"$$uuid, &matchID, endedAt"}),u.models={Match:class{constructor(){this.uuid=void 0,this.replay=null,this.matchID=null,this.leagueID=null,this.duration=null,this.createdAt=new Date,this.endedAt=null,this.winningTeamID=null,this.teams={}}get id(){return this.matchID||this.uuid}get label(){return this.matchID||this.replay.filename}get radiant(){return this.teams[n.y]}get dire(){return this.teams[n.dl]}get patch(){return c.find(e=>this.endedAt>=e.date)||c[0]}get winner(){return this.teams[this.winningTeamID]}delete(){return m[d].delete(this.uuid)}async update(e){const{default:t}=await Promise.all([a.e(121),a.e(234),a.e(652),a.e(115)]).then(a.bind(a,5363));this.replay={filename:e.name,size:e.size,blob:e};const r=new t(await e.arrayBuffer()),{summary:n}=r,l=n.gameInfo?.dota;if(this.duration=n.playbackTime,l){this.matchID=l.matchId,this.leagueID=l.leagueid,this.endedAt=new Date(1e3*l.endTime),this.gameMode=l.gameMode,this.winningTeamID=l.gameWinner,this.teams={};for(const e of l.playerInfo){const t=e.gameTeam;let a=this.teams[t];a||(a={name:null,proID:null,players:[]},this.teams[t]=a),a.players.push({hero:e.heroName})}this.radiant&&(this.radiant.name=l.radiantTeamTag,this.radiant.proID=l.radiantTeamId),this.dire&&(this.dire.name=l.direTeamTag,this.dire.proID=l.direTeamId)}else this.matchID=null,this.leagueID=null,this.endedAt=new Date(e.lastModified),this.gameMode=-1,this.winningTeamID=null}async refresh(){return this.replay&&await this.update(this.replay.blob),this.save()}save(){return m[d].put(this)}static get query(){return m[d]}static connect(e){return m=e,m[d].mapToClass(this),this}}.connect(u)};const p=u},6241(e,t,a){a.d(t,{A:()=>r});const r={0:{name:"Unknown"},1:{name:"All Pick"},2:{name:"Captains Mode"},3:{name:"Random Draft"},4:{name:"Single Draft"},5:{name:"All Random"},6:{name:"Intro"},7:{name:"Diretide"},8:{name:"Reverse Captains Mode"},9:{name:"The Greeviling"},10:{name:"Tutorial"},11:{name:"Mid Only"},12:{name:"Least Played"},13:{name:"Limited Heroes"},14:{name:"Compendium"},15:{name:"Custom"},16:{name:"Captains Draft"},17:{name:"Balanced Draft"},18:{name:"Ability Draft"},19:{name:"Custom Game"},20:{name:"All Random Deathmatch"},21:{name:"1v1 Solo Mid"},22:{name:"Ranked All Pick"},23:{name:"Turbo"},24:{name:"Mutation"},25:{name:"Coaches Challenge"}}},2210(e,t,a){a.d(t,{Zu:()=>i,$S:()=>m,EE:()=>r.v,V1:()=>p,K7:()=>h.A,vh:()=>f});var r=a(9284),n=a(9471),l=a(5668),o=a.n(l);const i=(e,...t)=>{const[a,r]=(0,n.useState)(null);if(a)throw a;return o()(async()=>{try{await e()}catch(e){r(e)}},...t)};var s=a(7757);const c=Symbol("awaiting db result"),m=(e,t=[])=>{const a=(0,s.useLiveQuery)(e,t,c),r=a===c;return[r?null:a,r]};var d=a(3087);const u=new URLSearchParams(window.location.search).has("debug"),p=(e,{startAt:t=null,focusSlot:a=null}={})=>{const[r,l]=(0,n.useState)({relX:0,relY:0,width:0,height:0}),[o,i]=(0,n.useState)(-1),[s,c]=(0,n.useState)(!1),[m,p]=(0,n.useState)(1),[h,g]=(0,n.useState)(null),f=-1===o,b=f?r:e?.players.get(o)?.camera;(0,n.useEffect)(()=>{if(e.on("warn",console.warn),e.start(),e.jumpTo(d.T4.PRE_GAME),e.seek(e.tick+e.ticksPerSecond),null!==t){e.jumpTo(d.T4.GAME_IN_PROGRESS);const a=e.tick-(e.game.clockTime||0)*e.ticksPerSecond,r=Math.round(a+t*e.ticksPerSecond);r-e.tick>1e3&&e.jump(r);for(let a=0;a<5e3&&e.parser.parsing&&(e.game.clockTime??-1/0)<t;a++)e.seek(e.tick+e.ticksPerSecond)}if(null!==a){const t=e.players.find(e=>e.isPlayer&&e.slot===a);t&&i(t.id)}},[e]),(0,n.useEffect)(()=>{if(!e||!s)return;let t,a=performance.now(),r=e.tick;const n=l=>{(e.tick>r+1||e.tick<r-1)&&(r=e.tick),r+=Math.min(l-a,100)/1e3*e.ticksPerSecond*m,a=l,Math.floor(r)>e.tick&&e.seek(Math.floor(r)),!e.parser.parsing||e.tick>=e.lastTick?c(!1):t=requestAnimationFrame(n)};return t=requestAnimationFrame(n),()=>cancelAnimationFrame(t)},[e,s,m]);const E=e?.units.find(e=>e.handle===h),y=(0,n.useCallback)(t=>{const a=t-e.tick;a>=0&&a<1e3?e.seek(t):e.jump(t)},[e]),A=(0,n.useCallback)(e=>{e===h&&f&&l(e=>({...e,relX:E.position.relX,relY:E.position.relY})),g(e)},[f,h,E,l,g]);return((e,t)=>{(0,n.useEffect)(()=>{u&&(window.redota={replay:e,selectedUnit:t})},[e,t])})(e,E),{camera:b,cameraID:o,isFreeCamera:f,playbackSpeed:m,playing:s,requestTick:y,selectedUnit:E,setCameraID:i,setFreeCamera:l,setPlaybackSpeed:p,setPlaying:c,setSelection:A}};var h=a(4576);const g=()=>{const{innerWidth:e,innerHeight:t}=window;return{width:e,height:t}},f=()=>{const[e,t]=(0,n.useState)(g());return(0,n.useEffect)(()=>{const e=()=>{t(g())};return window.addEventListener("resize",e),()=>window.removeEventListener("resize",e)},[t]),[e]}}},n={};function l(e){var t=n[e];if(void 0!==t)return t.exports;var a=n[e]={exports:{}};return r[e].call(a.exports,a,a.exports,l),a.exports}l.m=r,e=[],l.O=(t,a,r,n)=>{if(!a){var o=1/0;for(m=0;m<e.length;m++){for(var[a,r,n]=e[m],i=!0,s=0;s<a.length;s++)(!1&n||o>=n)&&Object.keys(l.O).every(e=>l.O[e](a[s]))?a.splice(s--,1):(i=!1,n<o&&(o=n));if(i){e.splice(m--,1);var c=r();void 0!==c&&(t=c)}}return t}n=n||0;for(var m=e.length;m>0&&e[m-1][2]>n;m--)e[m]=e[m-1];e[m]=[a,r,n]},l.n=e=>{var t=e&&e.__esModule?()=>e.default:()=>e;return l.d(t,{a:t}),t},l.d=(e,t)=>{for(var a in t)l.o(t,a)&&!l.o(e,a)&&Object.defineProperty(e,a,{enumerable:!0,get:t[a]})},l.f={},l.e=e=>Promise.all(Object.keys(l.f).reduce((t,a)=>(l.f[a](e,t),t),[])),l.u=e=>"redota-"+({115:"parser+viewer",234:"protobuf",731:"coach"}[e]||e)+"-"+{115:"a8e5c98a",234:"a0d1af94",652:"50940288",731:"f1025f9a"}[e]+".js",l.g=function(){if("object"==typeof globalThis)return globalThis;try{return this||new Function("return this")()}catch(e){if("object"==typeof window)return window}}(),l.o=(e,t)=>Object.prototype.hasOwnProperty.call(e,t),t={},a="dotacampus-replay:",l.l=(e,r,n,o)=>{if(t[e])t[e].push(r);else{var i,s;if(void 0!==n)for(var c=document.getElementsByTagName("script"),m=0;m<c.length;m++){var d=c[m];if(d.getAttribute("src")==e||d.getAttribute("data-webpack")==a+n){i=d;break}}i||(s=!0,(i=document.createElement("script")).charset="utf-8",l.nc&&i.setAttribute("nonce",l.nc),i.setAttribute("data-webpack",a+n),i.src=e),t[e]=[r];var u=(a,r)=>{i.onerror=i.onload=null,clearTimeout(p);var n=t[e];if(delete t[e],i.parentNode&&i.parentNode.removeChild(i),n&&n.forEach(e=>e(r)),a)return a(r)},p=setTimeout(u.bind(null,void 0,{type:"timeout",target:i}),12e4);i.onerror=u.bind(null,i.onerror),i.onload=u.bind(null,i.onload),s&&document.head.appendChild(i)}},l.r=e=>{"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},(()=>{var e;l.g.importScripts&&(e=l.g.location+"");var t=l.g.document;if(!e&&t&&(t.currentScript&&"SCRIPT"===t.currentScript.tagName.toUpperCase()&&(e=t.currentScript.src),!e)){var a=t.getElementsByTagName("script");if(a.length)for(var r=a.length-1;r>-1&&(!e||!/^http(s?):/.test(e));)e=a[r--].src}if(!e)throw new Error("Automatic publicPath is not supported in this browser");e=e.replace(/^blob:/,"").replace(/#.*$/,"").replace(/\?.*$/,"").replace(/\/[^\/]+$/,"/"),l.p=e})(),(()=>{var e={792:0};l.f.j=(t,a)=>{var r=l.o(e,t)?e[t]:void 0;if(0!==r)if(r)a.push(r[2]);else{var n=new Promise((a,n)=>r=e[t]=[a,n]);a.push(r[2]=n);var o=l.p+l.u(t),i=new Error;l.l(o,a=>{if(l.o(e,t)&&(0!==(r=e[t])&&(e[t]=void 0),r)){var n=a&&("load"===a.type?"missing":a.type),o=a&&a.target&&a.target.src;i.message="Loading chunk "+t+" failed.\n("+n+": "+o+")",i.name="ChunkLoadError",i.type=n,i.request=o,r[1](i)}},"chunk-"+t,t)}},l.O.j=t=>0===e[t];var t=(t,a)=>{var r,n,[o,i,s]=a,c=0;if(o.some(t=>0!==e[t])){for(r in i)l.o(i,r)&&(l.m[r]=i[r]);if(s)var m=s(l)}for(t&&t(a);c<o.length;c++)n=o[c],l.o(e,n)&&e[n]&&e[n][0](),e[n]=0;return l.O(m)},a=self.webpackChunkdotacampus_replay=self.webpackChunkdotacampus_replay||[];a.forEach(t.bind(null,0)),a.push=t.bind(null,a.push.bind(a))})(),l.nc=void 0;var o=l.O(void 0,[121,628],()=>l(3025));o=l.O(o)})();