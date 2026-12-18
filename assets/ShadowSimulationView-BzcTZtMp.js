const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/shadow-projection-debug-publisher-CZeKziOm.js","assets/index-w_b9Prml.js","assets/vendor-react-core-ByPU7Wkd.js","assets/vendor-cismap-Cq9Cc0AO.js","assets/vendor-ui-BI8v92BA.js","assets/vendor-ui-icons-DuX-uER0.js","assets/vendor-cismap-DkbRfJbX.css","assets/vendor-maplibre-7kBxlO2O.js","assets/vendor-leaflet-CxoT6OeI.js","assets/index-D0rGFXgo.css","assets/shadow-sun-vector-l494DyOh.js","assets/ShadowProjectionDebugView-CGsCImfM.js","assets/ViewStateVisualizer-BbAFqW3W.js","assets/ShadowSimulationDisplaySettingsPanel-eaNH924S.js","assets/ShadowSimulationCurveSettings-DjifZeeN.js"])))=>i.map(i=>d[i]);
import{T as Br,aB as Ui,aC as rr,aD as Xo,aE as Rl,aF as Hr,V as zr,aG as ys,aH as se,aI as He,aJ as Ye,aK as nr,aL as Ht,aM as Pe,aN as Ur,aO as Tt,aP as xi,aQ as ws,aR as rt,aS as Jn,aT as ki,a3 as Al,aU as Ml,aV as Gi,aW as Zo,aX as xe,aY as Qt,aZ as Jt,a_ as Ei,a$ as Cl,b0 as Il,b1 as Dl,b2 as Ot,j as A,b3 as vn,b4 as Qo,b5 as Nl,b6 as Wr,b7 as re,b8 as ut,$ as x,b9 as Pl,X as Be,ba as Jo,bb as Ol,bc as Ll,bd as ec,be as zi,bf as tc,bg as L,a2 as Ts,bh as rc,bi as Sa,bj as _s,bk as ya,bl as Fl,bm as wa,bn as Bl,bo as Hl,bp as Ul,bq as ic,a6 as xs,br as kl,bs as nc,bt as Gl,bu as Mt,bv as zl,bw as bi,bx as Wl,by as Vl,c as Ue,r as Ta,K as sc,bz as jl,a5 as $l,bA as Sn,bB as Yl,bC as ql,bD as yi,bE as ac,bF as er,bG as Kl,bH as es,bI as Es,bJ as oc,bK as Xl,bL as Zl,bM as ir,bN as Ql,bO as Jl,bP as _a,bQ as eu,bR as tu,bS as bs,bT as At,bU as Vr,bV as Ri,U as Rs,ay as Ve,bW as cc,bX as ai,bY as ru,bZ as iu,b_ as nu,b$ as xa,c0 as Ea,c1 as su,c2 as _e,c3 as lc,aj as au,c4 as yn,c5 as wn,c6 as ou,c7 as uc,c8 as cu,c9 as lu,ca as uu,cb as du,cc as ba,cd as Sr,ce as hu,cf as Tn,cg as _n,ch as mu,b as pu,d as fu,al as gu,ci as vu,ah as Ai,cj as Su,ck as Ra,aw as dc,cl as hc,cm as yu,cn as wu,co as Tu,cp as _u,cq as xu,cr as Eu,ax as bu,cs as Ru,ct as Au,cu as Mu,cv as Cu,cw as Aa}from"./index-w_b9Prml.js";import{g as Iu,r as G}from"./vendor-react-core-ByPU7Wkd.js";import{F as wt,X as Du,bO as Nu,Y as Pu,C as Ou,y as mc,bh as Lu,bi as Fu,b2 as Bu,i as Hu,j as Uu}from"./vendor-ui-icons-DuX-uER0.js";import"./vendor-cismap-Cq9Cc0AO.js";import{K as ku,L as Gu,N as zu,d as Wu}from"./vendor-ui-BI8v92BA.js";const Ma=20;class Vu{constructor(e,r=256*1024**2){this.renderer=e,this.maximumBytes=r,this.quad.frustumCulled=!1,this.scene.add(this.quad)}target=null;key=null;broken=!1;captures=0;reuses=0;scene=new Br;camera=new Ui;material=new rr({glslVersion:Hr,uniforms:{color:{value:null},depth:{value:null}},vertexShader:`out vec2 uvCopy;
      void main() { uvCopy = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,fragmentShader:`
      layout(location = 0) out highp vec4 outputColor;
      in vec2 uvCopy;
      uniform sampler2D color;
      uniform sampler2D depth;
      void main() {
        vec4 value = texture(color, uvCopy);
        if (value.a == 0.0) discard;
        #ifdef TONE_MAPPING
          value.rgb = toneMapping(value.rgb);
        #endif
        outputColor = linearToOutputTexel(value);
        // Offscreen capture uses [0,1]; restore the host framebuffer's actual
        // depth range, including MapLibre's reserved overlay range.
        gl_FragDepth = mix(gl_DepthRange.near, gl_DepthRange.far, texture(depth, uvCopy).r);
      }`,depthTest:!0,depthFunc:Rl,depthWrite:!0,transparent:!0,blending:Xo});quad=new zr(new ys(2,2),this.material);get stats(){return{captures:this.captures,reuses:this.reuses,bytes:this.target?this.target.width*this.target.height*Ma:0,broken:this.broken}}invalidate(){this.key=null}render(e,r,i,n){var v,S;const s=this.renderer;if(this.broken||!Number.isInteger(r)||!Number.isInteger(i)||r<1||i<1||r>s.capabilities.maxTextureSize||i>s.capabilities.maxTextureSize||r*i*Ma>this.maximumBytes||!s.extensions.has("EXT_color_buffer_float"))return this.releaseTarget(),n(),!1;const o=s.getRenderTarget(),a=s.getActiveCubeFace(),c=s.getActiveMipmapLevel(),l=s.getViewport(new se),u=s.getScissor(new se),d=s.getScissorTest(),m=s.getClearColor(new He),f=s.getClearAlpha(),g=s.autoClear,p=()=>{s.setRenderTarget(o,a,c),s.setViewport(l),s.setScissor(u),s.setScissorTest(d),s.setClearColor(m,f),s.autoClear=g};try{if(((v=this.target)==null?void 0:v.width)!==r||((S=this.target)==null?void 0:S.height)!==i){this.releaseTarget(),this.target=new Ye(r,i,{type:Tt,format:Ur,minFilter:Pe,magFilter:Pe,depthTexture:new nr(r,i,Ht),samples:0});try{s.initRenderTarget(this.target)}catch{return this.broken=!0,this.releaseTarget(),p(),n(),!1}}const _=JSON.stringify([e,r,i,s.outputColorSpace,s.toneMapping,s.toneMappingExposure,o==null?void 0:o.texture.colorSpace]);return s.autoClear=!1,this.key!==_?(this.key=null,s.setRenderTarget(this.target),s.setViewport(new se(0,0,r,i)),s.setScissorTest(!1),s.setClearColor(0,0),s.clear(!0,!0,!1),n(),this.key=_,this.captures+=1):this.reuses+=1,p(),s.autoClear=!1,this.material.uniforms.color.value=this.target.texture,this.material.uniforms.depth.value=this.target.depthTexture,s.render(this.scene,this.camera),!0}catch(_){throw this.invalidate(),_}finally{p()}}releaseTarget(){var e,r,i;(r=(e=this.target)==null?void 0:e.depthTexture)==null||r.dispose(),(i=this.target)==null||i.dispose(),this.target=null,this.key=null}dispose(){this.releaseTarget(),this.broken=!0,this.material.dispose(),this.quad.geometry.dispose()}}const Ca=(t,e,r,i,n)=>{const s=i+e,o=Math.floor(s),a=s-o;if(o===0)return{dateState:t,yearDayProgress:a};const c=n?{year:t.year,dayOfYear:(t.dayOfYear-1+o)%xi(t.year)+1}:Jn(t,o);return{dateState:(n?{...t,...c}:ki({...t,...c},r))??t,yearDayProgress:a}},Ia=(t,e,r,i,n)=>{if(!n)return{dateState:{...t,minutes:(t.minutes+e)%1440},yearDayProgress:0};const s=ws(t,r),o=Math.ceil(s.sunriseMinutes),a=Math.floor(s.sunsetMinutes),l=(i&&(t.minutes<o||t.minutes>a)?o:t.minutes)+e;return{dateState:{...t,minutes:l>a?o+(i?(l-o)%Math.max(1,a-o):0):l},yearDayProgress:0}},ju=(t,e,r,i,n,s={})=>{const o=e??r;if(!(t!=null&&t.enabled)||!t.isAnimating)return{dateState:o,yearDayProgress:n};const a=s.elapsedMs!==void 0,c=(t.animationMode??rt.DAY)===rt.YEAR,l=t.animationDaylightOnly!==!1,u=t.animationCycleSeconds;if(a&&u!==void 0&&u>0){const m=Math.max(0,s.elapsedMs??0)/(u*1e3);if(c)return Ca(o,m*xi(o.year),i,n,!0);const f=ws(o,i),g=l?Math.max(1,f.sunsetMinutes-f.sunriseMinutes):1440;return Ia(o,m*g,i,!0,l)}const d=(t.animationSpeed??4)*(a?Math.max(0,s.elapsedMs??0)*60/1e3:1);return c?Ca(o,d/(a?4:2),i,n,a):Ia(o,d,i,a,l)},oi=3,$u=.5,ot=64,Da=.01,Na=(t,e,r)=>Math.min(r**2,Math.max(ot**2,Math.floor(t!==void 0&&Number.isFinite(t)&&t>0?t:e))),Pa=(t,e)=>{const{mapSize:r,maxMapSize:i,elevationSine:n,sunDiscGuardMeters:s,groundTexelFit:o}=e,a=t.right-t.left+2*s,c=t.top-t.bottom+2*s,l=Math.max(Da,Math.abs(n)),d=2*(o?oi+$u:oi);let m=r,f=r,g=!1,p=!1;const v=e.groundTexelTargetMeters;if(v!==void 0&&(!Number.isFinite(v)||v<=0))throw new RangeError("Shadow ground texel target must be positive and finite");if(v!==void 0){const $=O=>Math.max(ot,2**Math.ceil(Math.log2(O))),V=$(a/v+d),oe=$(c/(v*l)+d);m=Math.min(i,V),f=Math.min(i,oe),g=m<V||f<oe}else if(o){const $=a*l/c,V=e.mapTexelBudget??r*r,oe=d*($+1),O=V-d*d,z=2*O/(oe+Math.sqrt(oe**2+4*$*O)),k=$*z+d,K=z+d;g=k>i||K>i;const fe=Math.max(a,c)/(r-d),ce=Math.min(r,Math.max(ot,Math.ceil((a/fe+d)/ot)*ot)),me=Math.min(r,Math.max(ot,Math.ceil((c/fe+d)/ot)*ot));p=k<ce||K<me;const we=Math.min(Math.max(k,ce,V/i),i,V/me),U=q=>Math.floor(q/ot+1e-9)*ot;m=Math.max(ce,U(we)),f=Math.max(me,U(Math.min(i,V/m)))}const S=e.mapDimensions;S&&(p||(p=m!==S.width||f!==S.height),m=S.width,f=S.height);const _=a/Math.max(1,m-d),M=c/Math.max(1,f-d),D=Math.max(_,M,Number.EPSILON),C=o?_:D,R=o?M:D,I=Math.round((t.left+t.right)/2/C)*C,F=Math.round((t.bottom+t.top)/2/R)*R,b=C*m,P=R*f;return{left:I-b/2,right:I+b/2,bottom:F-P/2,top:F+P/2,mapWidth:m,mapHeight:f,metersPerTexelX:C,metersPerTexelY:R,guardMetersX:C*oi,guardMetersY:R*oi,groundTexelWidthMeters:C,groundTexelHeightMeters:Math.abs(n)>Number.EPSILON?R/Math.abs(n):1/0,groundTexelFitLimited:o&&(g||p||Math.abs(n)<Da)}},Yu=(t,e,r)=>{if(r<=0)return{planarMeters:0,depthMeters:0};const i=Math.sqrt(Math.max(0,1-e**2)),n=i>Math.sin(r)?Math.asin(Math.sin(r)/i):Math.PI;return{planarMeters:2*t*Math.sin(Math.min(Math.PI,n+r)/2),depthMeters:2*t*Math.sin(r/2)}},kr=Al(.53/2),qu=Math.PI*(3-Math.sqrt(5)),Ku=(t,e)=>{const r=Math.max(1,Math.floor(e)),i=(Math.floor(t)%r+r)%r,n=kr*Math.sqrt((i+.5)/r),s=i*qu;return{angularRadius:n,tangentA:Math.cos(s)*n,tangentB:Math.sin(s)*n}},Xu=t=>{const e=Math.floor(t/2)+1,r=t%2===0?1:-1;return[r*(e*.7548776662466927%1-.5),r*(e*.5698402909980532%1-.5)]};var yr={},wr={},Oa;function Zu(){if(Oa)return wr;Oa=1,Object.defineProperty(wr,"__esModule",{value:!0}),wr.default=void 0;var t={items_per_page:"/ Seite",jump_to:"Gehe zu",jump_to_confirm:"bestätigen",page:"Seite",prev_page:"Vorherige Seite",next_page:"Nächste Seite",prev_5:"5 Seiten zurück",next_5:"5 Seiten vor",prev_3:"3 Seiten zurück",next_3:"3 Seiten vor",page_size:"Page Size"};return wr.default=t,wr}var Tr={},_r={},xr={},xn={exports:{}},La;function Qu(){return La||(La=1,(function(t){var e=Ml();function r(n,s){var o=Object.keys(n);if(Object.getOwnPropertySymbols){var a=Object.getOwnPropertySymbols(n);s&&(a=a.filter(function(c){return Object.getOwnPropertyDescriptor(n,c).enumerable})),o.push.apply(o,a)}return o}function i(n){for(var s=1;s<arguments.length;s++){var o=arguments[s]!=null?arguments[s]:{};s%2?r(Object(o),!0).forEach(function(a){e(n,a,o[a])}):Object.getOwnPropertyDescriptors?Object.defineProperties(n,Object.getOwnPropertyDescriptors(o)):r(Object(o)).forEach(function(a){Object.defineProperty(n,a,Object.getOwnPropertyDescriptor(o,a))})}return n}t.exports=i,t.exports.__esModule=!0,t.exports.default=t.exports})(xn)),xn.exports}var Er={},Fa;function Ju(){return Fa||(Fa=1,Object.defineProperty(Er,"__esModule",{value:!0}),Er.commonLocale=void 0,Er.commonLocale={yearFormat:"YYYY",dayFormat:"D",cellMeridiemFormat:"A",monthBeforeYear:!0}),Er}var Ba;function ed(){if(Ba)return xr;Ba=1;var t=Gi().default;Object.defineProperty(xr,"__esModule",{value:!0}),xr.default=void 0;var e=t(Qu()),r=Ju(),i=(0,e.default)((0,e.default)({},r.commonLocale),{},{locale:"de_DE",today:"Heute",now:"Jetzt",backToToday:"Zurück zu Heute",ok:"OK",clear:"Zurücksetzen",month:"Monat",year:"Jahr",timeSelect:"Zeit wählen",dateSelect:"Datum wählen",monthSelect:"Wähle einen Monat",yearSelect:"Wähle ein Jahr",decadeSelect:"Wähle ein Jahrzehnt",dateFormat:"D.M.YYYY",dateTimeFormat:"D.M.YYYY HH:mm:ss",previousMonth:"Vorheriger Monat (PageUp)",nextMonth:"Nächster Monat (PageDown)",previousYear:"Vorheriges Jahr (Ctrl + left)",nextYear:"Nächstes Jahr (Ctrl + right)",previousDecade:"Vorheriges Jahrzehnt",nextDecade:"Nächstes Jahrzehnt",previousCentury:"Vorheriges Jahrhundert",nextCentury:"Nächstes Jahrhundert"});return xr.default=i,xr}var br={},Ha;function pc(){if(Ha)return br;Ha=1,Object.defineProperty(br,"__esModule",{value:!0}),br.default=void 0;const t={placeholder:"Zeit auswählen",rangePlaceholder:["Startzeit","Endzeit"]};return br.default=t,br}var Ua;function fc(){if(Ua)return _r;Ua=1;var t=Gi().default;Object.defineProperty(_r,"__esModule",{value:!0}),_r.default=void 0;var e=t(ed()),r=t(pc());const i={lang:Object.assign({placeholder:"Datum auswählen",rangePlaceholder:["Startdatum","Enddatum"],shortWeekDays:["So","Mo","Di","Mi","Do","Fr","Sa"],shortMonths:["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"]},e.default),timePickerLocale:Object.assign({},r.default)};return _r.default=i,_r}var ka;function td(){if(ka)return Tr;ka=1;var t=Gi().default;Object.defineProperty(Tr,"__esModule",{value:!0}),Tr.default=void 0;var e=t(fc());return Tr.default=e.default,Tr}var Ga;function rd(){if(Ga)return yr;Ga=1;var t=Gi().default;Object.defineProperty(yr,"__esModule",{value:!0}),yr.default=void 0;var e=t(Zu()),r=t(td()),i=t(fc()),n=t(pc());const s="${label} ist nicht gültig. ${type} erwartet",o={locale:"de",Pagination:e.default,DatePicker:i.default,TimePicker:n.default,Calendar:r.default,global:{placeholder:"Bitte auswählen"},Table:{filterTitle:"Filter-Menü",filterConfirm:"OK",filterReset:"Zurücksetzen",filterEmptyText:"Keine Filter",filterSearchPlaceholder:"Suche in Filtern",filterCheckall:"Alle auswählen",selectAll:"Selektiere Alle",selectInvert:"Selektion Invertieren",selectionAll:"Wählen Sie alle Daten aus",sortTitle:"Sortieren",emptyText:"Keine Daten",expand:"Zeile erweitern",collapse:"Zeile reduzieren",triggerDesc:"Klicken zur absteigenden Sortierung",triggerAsc:"Klicken zur aufsteigenden Sortierung",cancelSort:"Klicken zum Abbrechen der Sortierung"},Tour:{Next:"Weiter",Previous:"Zurück",Finish:"Fertig"},Modal:{okText:"OK",cancelText:"Abbrechen",justOkText:"OK"},Popconfirm:{okText:"OK",cancelText:"Abbrechen"},Transfer:{titles:["",""],searchPlaceholder:"Suchen",itemUnit:"Eintrag",itemsUnit:"Einträge",remove:"Entfernen",selectCurrent:"Alle auf aktueller Seite auswählen",removeCurrent:"Auswahl auf aktueller Seite aufheben",selectAll:"Alle auswählen",removeAll:"Auswahl aufheben",selectInvert:"Auswahl umkehren"},Upload:{uploading:"Hochladen...",removeFile:"Datei entfernen",uploadError:"Fehler beim Hochladen",previewFile:"Dateivorschau",downloadFile:"Download-Datei"},Empty:{description:"Keine Daten"},Text:{edit:"Bearbeiten",copy:"Kopieren",copied:"Kopiert",expand:"Erweitern"},Form:{defaultValidateMessages:{default:"Feld-Validierungsfehler: ${label}",required:"Bitte geben Sie ${label} an",enum:"${label} muss eines der folgenden sein [${enum}]",whitespace:"${label} darf kein Leerzeichen sein",date:{format:"${label} ist ein ungültiges Datumsformat",parse:"${label} kann nicht in ein Datum umgewandelt werden",invalid:"${label} ist ein ungültiges Datum"},types:{string:s,method:s,array:s,object:s,number:s,date:s,boolean:s,integer:s,float:s,regexp:s,email:s,url:s,hex:s},string:{len:"${label} muss genau ${len} Zeichen lang sein",min:"${label} muss mindestens ${min} Zeichen lang sein",max:"${label} darf höchstens ${max} Zeichen lang sein",range:"${label} muss zwischen ${min} und ${max} Zeichen lang sein"},number:{len:"${label} muss gleich ${len} sein",min:"${label} muss mindestens ${min} sein",max:"${label} darf maximal ${max} sein",range:"${label} muss zwischen ${min} und ${max} liegen"},array:{len:"Es müssen ${len} ${label} sein",min:"Es müssen mindestens ${min} ${label} sein",max:"Es dürfen maximal ${max} ${label} sein",range:"Die Anzahl an ${label} muss zwischen ${min} und ${max} liegen"},pattern:{mismatch:"${label} entspricht nicht dem ${pattern} Muster"}}},Image:{preview:"Vorschau"},QRCode:{expired:"QR-Code abgelaufen",refresh:"Aktualisieren"}};return yr.default=o,yr}var En,za;function id(){return za||(za=1,En=rd()),En}var nd=id();const sd=Iu(nd),Wi=(t,e,r)=>ki(e,r)??t,ad=(t,e,r,i)=>Wi(t,{...t,year:e,dayOfYear:r},i),od=(t,e,r=new Date)=>{const i=Zo(r,t.timeZone);return Wi(t,{...i,minutes:t.minutes},e)},cd=(t,e,r=new Date)=>{const i=Zo(r,t.timeZone);return ki(i,e)??t},ts=new WeakMap,gc=t=>{let e=ts.get(t);return e||(e={owners:new Set,listeners:new Set},ts.set(t,e)),e},ld=t=>{const e=G.useMemo(()=>Symbol("shadow-time-control"),[t]),r=G.useCallback(i=>{if(!t)return;const n=gc(t),s=n.owners.size>0;i?n.owners.add(e):n.owners.delete(e),s!==n.owners.size>0&&n.listeners.forEach(o=>o())},[t,e]);return G.useEffect(()=>()=>r(!1),[r]),r},ud=t=>{const e=G.useCallback(i=>{if(!t)return()=>{};const{listeners:n}=gc(t);return n.add(i),()=>{n.delete(i)}},[t]),r=G.useCallback(()=>{var i;return t!==null&&(((i=ts.get(t))==null?void 0:i.owners.size)??0)>0},[t]);return G.useSyncExternalStore(e,r,()=>!1)},dd=(t,e)=>({latitude:(t==null?void 0:t.latitude)??e.latitude,longitude:(t==null?void 0:t.longitude)??e.longitude}),hd=(t,e)=>t.latitude===e.latitude&&t.longitude===e.longitude,Wa=(t,e,r)=>{const i=t==null?void 0:t.getCenter();return dd(i?{latitude:i.lat,longitude:i.lng}:null,{latitude:e,longitude:r})},vc=(t,e,r)=>{const[i,n]=G.useState(()=>Wa(t,e,r));return G.useEffect(()=>{const s=()=>{const o=Wa(t,e,r);n(a=>hd(a,o)?a:o)};if(s(),!!t)return t.on(xe.MOVE_END,s),()=>{t.off(xe.MOVE_END,s)}},[e,r,t]),i},Rr="flex h-9 min-w-0 items-center justify-center whitespace-nowrap rounded-md border border-neutral-300 bg-white px-1 text-center text-sm text-neutral-800 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40",Sc="h-8 whitespace-nowrap border-r border-neutral-300 px-3 text-sm text-neutral-700 transition-colors last:border-r-0 hover:text-amber-700",Ug=[{label:"120 FPS",value:Qt.FPS_120},{label:"60 FPS",value:Qt.FPS_60},{label:"30 FPS",value:Qt.FPS_30},{label:"Ultra",value:Qt.ULTRA}],kg=[{label:"0,25 px",value:.25},{label:"0,5 px",value:.5},{label:"1 px",value:1},{label:"2 px",value:2},{label:"4 px",value:4}],Gg=[{value:Jt.HDR_16,label:"HDR · 16 Bit (Experiment)"},{value:Jt.HDR_16_32,label:"HDR · 16/32 Bit (Standard)"},{value:Jt.HDR_32,label:"HDR · 32 Bit (ohne MSAA)"},{value:Jt.SDR_8,label:"SDR · 8 Bit (Experiment)"}],md=t=>`${String(t).padStart(2,"0")}:00`,pd=(t,e,r)=>({"--shadow-range-progress":`${r>e?Math.max(0,Math.min(100,(t-e)/(r-e)*100)):0}%`});var wi={exports:{}},fd=wi.exports,Va;function gd(){return Va||(Va=1,(function(t,e){(function(r,i){t.exports=i(ku())})(fd,(function(r){function i(c){return c&&typeof c=="object"&&"default"in c?c:{default:c}}var n=i(r),s={s:"ein paar Sekunden",m:["eine Minute","einer Minute"],mm:"%d Minuten",h:["eine Stunde","einer Stunde"],hh:"%d Stunden",d:["ein Tag","einem Tag"],dd:["%d Tage","%d Tagen"],M:["ein Monat","einem Monat"],MM:["%d Monate","%d Monaten"],y:["ein Jahr","einem Jahr"],yy:["%d Jahre","%d Jahren"]};function o(c,l,u){var d=s[u];return Array.isArray(d)&&(d=d[l?0:1]),d.replace("%d",c)}var a={name:"de",weekdays:"Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag".split("_"),weekdaysShort:"So._Mo._Di._Mi._Do._Fr._Sa.".split("_"),weekdaysMin:"So_Mo_Di_Mi_Do_Fr_Sa".split("_"),months:"Januar_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember".split("_"),monthsShort:"Jan._Feb._März_Apr._Mai_Juni_Juli_Aug._Sept._Okt._Nov._Dez.".split("_"),ordinal:function(c){return c+"."},weekStart:1,yearStart:4,formats:{LTS:"HH:mm:ss",LT:"HH:mm",L:"DD.MM.YYYY",LL:"D. MMMM YYYY",LLL:"D. MMMM YYYY HH:mm",LLLL:"dddd, D. MMMM YYYY HH:mm"},relativeTime:{future:"in %s",past:"vor %s",s:o,m:o,mm:o,h:o,hh:o,d:o,dd:o,M:o,MM:o,y:o,yy:o}};return n.default.locale(a,null,!0),a}))})(wi)),wi.exports}gd();const yc=[{minimumElevationDegrees:Cl,color:"#d97706",label:"Tag"},{minimumElevationDegrees:-6,color:"#a8a29e",label:"Bürgerliche Dämmerung"},{minimumElevationDegrees:-12,color:"#64748b",label:"Nautische Dämmerung"},{minimumElevationDegrees:-18,color:"#334155",label:"Astronomische Dämmerung"}],ja="#0f172a",$a=`${yc.map(({label:t})=>t).join(" · ")} · Nacht`,vd=({config:t,libreMap:e,state:r,setState:i,dateState:n,setDateState:s,onTimeInteractionChange:o,showYearSlider:a=!1,compact:c=!1})=>{var q;const{latitude:l=Ei.latitude,longitude:u=Ei.longitude}=t??{},d=ld(e),m=N=>{d(N),o==null||o(N)},f=vc(e,l,u),[g,p]=G.useState(!1),v=n,S=v==null?void 0:v.year,_=v==null?void 0:v.timeZone,M=v==null?void 0:v.minutes,D=G.useMemo(()=>new Intl.DateTimeFormat("de-DE",{timeZone:_,timeZoneName:"short"}),[_]),{latitude:C,longitude:R}=f,I=G.useMemo(()=>a&&!c&&S&&_?yc.map(N=>({...N,windows:Il({year:S,timeZone:_},{latitude:C,longitude:R},{minimumElevationDegrees:N.minimumElevationDegrees})})):[],[a,c,S,_,C,R]),F=G.useMemo(()=>{var De,Ne;const N=[];let H="";const he=((De=I[0])==null?void 0:De.windows.length)??0;for(let ae=0;ae<he;ae+=1){const Ee=((Ne=I.find(({windows:j})=>{const Q=j[ae];return Q.polarDay||!Q.polarNight&&M!==void 0&&M>=Q.sunriseMinutes&&M<=Q.sunsetMinutes}))==null?void 0:Ne.color)??ja;if(Ee===H)continue;const Se=ae===0?0:(ae-.5)/(he-1)*100;H&&N.push(`${H} ${Se}%`),N.push(`${Ee} ${Se}%`),H=Ee}return N.length?`linear-gradient(to right, ${N.join(", ")}, ${H} 100%)`:void 0},[I,M]),b=G.useMemo(()=>{var N;return v?((N=I[0])==null?void 0:N.windows[v.dayOfYear-1])??ws(v,f):null},[f,v,I]),P=G.useMemo(()=>v?Gu(new Date(Date.UTC(v.year,0,v.dayOfYear))).locale("de"):null,[v]);if(!r||!v||!b||!P)return null;const $=a&&!c?(q=D.formatToParts(Dl(v)).find(({type:N})=>N==="timeZoneName"))==null?void 0:q.value:void 0,V=r.animationDaylightOnly===!1?0:Math.ceil(b.sunriseMinutes),oe=r.animationDaylightOnly===!1?1439:Math.floor(b.sunsetMinutes),O=Ot(Math.ceil(b.sunriseMinutes)),z=Ot(Math.floor(b.sunsetMinutes)),k=Ot(b.solarNoonMinutes),K=b.polarDay?1440:b.polarNight?0:Math.round(Math.max(0,b.sunsetMinutes-b.sunriseMinutes)),fe=`${Math.floor(K/60)} h ${String(K%60).padStart(2,"0")} min`,ce=[...I.flatMap(({windows:N,color:H})=>{const he=N[v.dayOfYear-1];if(he.polarNight)return[];const De=he.polarDay?0:he.sunriseMinutes/1440*100,Ne=he.polarDay?100:he.sunsetMinutes/1440*100;return`linear-gradient(to right, transparent 0 ${De}%, ${H} ${De}% ${Ne}%, transparent ${Ne}% 100%)`}),ja].join(", "),me=N=>{s(a?N:Wi(v,N,f))},we={onPointerDown:N=>{N.currentTarget.setPointerCapture(N.pointerId),m(!0)},onPointerUp:()=>m(!1),onPointerCancel:()=>m(!1),onLostPointerCapture:()=>m(!1),onKeyDown:N=>{["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"].includes(N.key)&&m(!0)},onKeyUp:()=>m(!1),onBlur:()=>m(!1)},U=N=>{const H=!!(r.isAnimating&&(r.animationMode??rt.DAY)===N),he=N===rt.YEAR,De=a?he?"Jahreslauf":"Tageslauf":"Animation";return A.jsx("button",{type:"button",className:`${he&&a?"shadow-simulation-header-year-play":"shadow-simulation-header-play"} flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600 hover:bg-amber-100`,"aria-label":`${De} ${H?"pausieren":"starten"}`,"aria-pressed":H,onClick:()=>i({...r,enabled:a?!0:r.enabled,animationMode:N,isAnimating:!H}),children:A.jsx(wt,{icon:H?Lu:Fu})})};return A.jsx("div",{className:`shadow-simulation-header-controls text-sm text-neutral-700${a?" shadow-simulation-dual-time":""}${c?" shadow-simulation-dual-time--compact":""}`,"data-test-id":"shadow-simulation-header-controls",children:A.jsxs("div",{className:"shadow-simulation-header-layout",children:[A.jsxs("div",{className:"shadow-simulation-header-date grid grid-cols-[28px_minmax(0,118px)_28px] items-center",children:[A.jsx("button",{type:"button",className:"flex h-9 w-7 items-center justify-center rounded-full hover:bg-neutral-100","aria-label":"Vorheriger Tag",hidden:a,onClick:()=>me({...v,...Jn(v,-1)}),children:A.jsx(wt,{icon:Du})}),A.jsxs("div",{className:"relative min-w-0 justify-self-center",children:[A.jsxs("button",{type:"button",className:"flex h-9 max-w-full items-center gap-1.5 whitespace-nowrap rounded-md px-1 tabular-nums hover:bg-neutral-100","aria-label":"Datum auswählen",title:vn(v),"aria-expanded":g,onClick:()=>p(!0),children:[A.jsx(wt,{icon:Nu,className:"shrink-0 text-neutral-500"}),A.jsx("span",{className:"truncate",children:vn(v,a&&!c)})]}),a&&!c&&A.jsxs("span",{className:"shadow-simulation-day-length",title:"Zeit zwischen Sonnenaufgang und Sonnenuntergang",children:["Tageslänge ",fe]}),A.jsx(zu,{open:g,value:P,locale:sd.DatePicker,format:"D. MMMM YYYY",allowClear:!1,inputReadOnly:!0,getPopupContainer:N=>N.parentElement??N,onOpenChange:p,onChange:N=>{N&&(me({...v,year:N.year(),dayOfYear:Qo(N.year(),N.month(),N.date())}),p(!1))},className:"pointer-events-none absolute left-0 top-full h-0 w-0 overflow-hidden p-0 opacity-0","aria-label":"Datum auswählen"})]}),A.jsx("button",{type:"button",className:"flex h-9 w-7 items-center justify-center rounded-full hover:bg-neutral-100","aria-label":"Nächster Tag",hidden:a,onClick:()=>me({...v,...Jn(v,1)}),children:A.jsx(wt,{icon:Pu})})]}),a&&U(rt.YEAR),a&&!c&&A.jsxs("div",{className:"shadow-simulation-header-year-range shadow-simulation-slider",title:$a,style:{"--shadow-range-background":F},children:[A.jsx("input",{...we,type:"range",min:1,max:xi(v.year),step:1,value:v.dayOfYear,onChange:N=>me({...v,dayOfYear:Number(N.currentTarget.value)}),className:"shadow-simulation-range cursor-pointer","aria-label":"Tag des Jahres","aria-valuetext":vn(v),"data-test-id":"shadow-simulation-ribbon-year"}),A.jsx("div",{className:"shadow-simulation-slider-ticks","aria-hidden":"true",children:Nl(v.year).map(({dayOfYear:N,label:H},he)=>A.jsx("span",{style:{left:`${(N-1)/(xi(v.year)-1)*100}%`},title:H,children:he%3===0?H.slice(0,3):null},N))})]}),A.jsx("span",{className:"shadow-simulation-header-divider h-7 w-px bg-neutral-200","aria-hidden":"true",hidden:a}),A.jsxs("label",{className:"shadow-simulation-header-time m-0 flex h-9 w-fit cursor-pointer items-center gap-1.5 rounded-md px-1 hover:bg-neutral-100",children:[A.jsx(wt,{icon:Ou,className:"shrink-0 text-neutral-500"}),A.jsx("input",{type:"time",value:Ot(a?Math.floor(v.minutes):v.minutes),min:Ot(a?0:V),max:Ot(a?1439:oe),step:60,onClick:N=>{try{N.currentTarget.showPicker()}catch{return}},onChange:N=>{const[H,he]=N.currentTarget.value.split(":").map(Number);!Number.isFinite(H)||!Number.isFinite(he)||me({...v,minutes:H*60+he})},className:"shadow-simulation-time-input w-[46px] cursor-pointer bg-transparent p-0 text-sm font-medium leading-none tabular-nums text-neutral-800 outline-none","aria-label":"Uhrzeit auswählen","data-test-id":"shadow-simulation-time-input"}),$&&A.jsx("span",{className:"shadow-simulation-time-zone",title:v.timeZone,children:$})]}),(!a||!c)&&A.jsxs("div",{className:"shadow-simulation-header-range shadow-simulation-slider",title:a?$a:void 0,style:a?{"--shadow-range-background":ce}:void 0,children:[A.jsx("input",{...we,type:"range",min:a?0:V,max:a?1440:oe,step:1,value:v.minutes,disabled:a&&b.polarNight,onChange:N=>{const H={...v,minutes:Number(N.currentTarget.value)},he=a?ki(H,f):H;he&&me(he)},className:"shadow-simulation-range cursor-pointer",style:a?void 0:pd(v.minutes,V,oe),"aria-label":"Uhrzeit","aria-valuetext":a?`${Ot(Math.floor(v.minutes))}; Sonnenaufgang ${O}, Sonnenhöchststand ${k}, Sonnenuntergang ${z}`:void 0,"data-test-id":"shadow-simulation-ribbon-time"}),a&&A.jsxs(A.Fragment,{children:[A.jsx("div",{className:"shadow-simulation-sun-markers","aria-hidden":"true",children:[{minutes:b.sunriseMinutes,label:"Sonnenaufgang",time:O,direction:1},{minutes:b.solarNoonMinutes,label:"Sonnenhöchststand",time:k,direction:0},{minutes:b.sunsetMinutes,label:"Sonnenuntergang",time:z,direction:-1}].filter(({direction:N})=>N===0||!b.polarDay&&!b.polarNight).map(N=>A.jsxs("span",{style:{left:`${N.minutes/1440*100}%`},title:`${N.label} ${N.time}`,children:[N.direction===0?A.jsx(wt,{icon:mc}):A.jsxs("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[A.jsx("path",{d:"M1 12h14M4 12a4 4 0 0 1 8 0M1 8l1.5 1M15 8l-1.5 1M3 4l1 1M13 4l-1 1M8 1v5"}),A.jsx("path",{d:N.direction===1?"m6 3 2-2 2 2":"m6 4 2 2 2-2"})]}),A.jsx("span",{className:"shadow-simulation-sun-time",children:N.time})]},N.label))}),A.jsx("div",{className:"shadow-simulation-slider-ticks","aria-hidden":"true",children:Array.from({length:25},(N,H)=>A.jsx("span",{style:{left:`${H/24*100}%`},children:H%6===0?String(H).padStart(2,"0"):null},H))})]})]}),U(a?rt.DAY:r.animationMode??rt.DAY)]})})},Sd=({value:t,onChange:e})=>A.jsx("div",{role:"group","aria-label":"Animationsgeschwindigkeit",className:"flex shrink-0 overflow-hidden rounded-md border border-neutral-300",children:[1,4,12].map(r=>A.jsxs("button",{type:"button",className:`${Sc} px-3 ${t===r?"bg-amber-50 font-medium text-amber-700":"bg-white"}`,"aria-pressed":t===r,onClick:()=>e(r),children:[r,"×"]},r))}),yd=1e3/30,wd=250,Td=({dateState:t,setDateState:e,location:r,shadowState:i,onFrame:n,realtime:s=!1})=>{const o=G.useRef(null),a=G.useRef(null),c=G.useRef(t),l=G.useRef(t),u=G.useRef(e),d=G.useRef(n);l.current=t,u.current=e,d.current=n;const{animationMode:m,animationSpeed:f,animationCycleSeconds:g,animationDaylightOnly:p,enabled:v,isAnimating:S}=i,_=v&&(S??!1);return G.useEffect(()=>{const M=t!==c.current;if(c.current=t,!!M){if(t===a.current){_||(o.current=null);return}o.current=null}},[_,t]),G.useEffect(()=>{if(!_)return;const M={animationMode:m,animationSpeed:f,animationCycleSeconds:g,animationDaylightOnly:p,enabled:v,isAnimating:S};let D=0,C=performance.now(),R=C;const I=V=>{a.current=V,u.current(V)},F=V=>{const oe=o.current??l.current,O=ju(M,oe,oe,r,D,s?{elapsedMs:V-R}:void 0);R=V,D=O.yearDayProgress,o.current=O.dateState,d.current(O.dateState),V-C>=wd&&(C=V,I(O.dateState))};let b=0;const P=V=>{F(V),b=requestAnimationFrame(P)},$=s?void 0:window.setInterval(()=>F(performance.now()),yd);return s&&(b=requestAnimationFrame(P)),()=>{$!==void 0&&window.clearInterval($),s&&cancelAnimationFrame(b);const V=o.current;V&&V!==a.current&&I(V)}},[_,m,f,g,p,v,S,r,s]),o},Ya=new WeakMap,qa=(t,e,r,i,n="shadow-and-color")=>{const s=()=>r.render(t,i);if(e===void 0)return s(),!0;const o=t.getObjectById(e);if(!o)return!1;let a=Ya.get(o);if(!a){const l=new Set;o.traverse(u=>l.add(u)),Ya.set(o,l),a=l}if(n==="color-only"){const l=new Set;for(let d=o.parent;d;d=d.parent)l.add(d);const u=[];t.traverse(d=>{d.isMesh&&d.visible&&!a.has(d)&&!l.has(d)&&(u.push(d),d.visible=!1)});try{return s(),!0}finally{for(const d of u)d.visible=!0}}const c=r.renderBufferDirect;r.renderBufferDirect=function(...l){const[u,,,,d]=l;u===i&&d.isMesh&&!a.has(d)||c.apply(this,l)};try{return s(),!0}finally{r.renderBufferDirect=c}},Ka=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]],_d=({min:t,max:e})=>[new x(t.x,t.y,t.z),new x(e.x,t.y,t.z),new x(t.x,e.y,t.z),new x(e.x,e.y,t.z),new x(t.x,t.y,e.z),new x(e.x,t.y,e.z),new x(t.x,e.y,e.z),new x(e.x,e.y,e.z)],xd=t=>[t.coordinateSystem===Pl?0:-1,1].flatMap(r=>[-1,1].flatMap(i=>[-1,1].map(n=>new x(n,i,r).unproject(t)))),bn=(t,e,r)=>t.every(i=>i.distanceToPoint(e)>=-r),Xa=(t,e,r)=>e.x>=t.min.x-r&&e.x<=t.max.x+r&&e.y>=t.min.y-r&&e.y<=t.max.y+r&&e.z>=t.min.z-r&&e.z<=t.max.z+r,rs=(t,e,r)=>{t.some(i=>i.distanceToSquared(e)<=r)||t.push(e)},Za=(t,e,r,i,n,s)=>{const o=e.clone().sub(t);for(const a of r){const c=a.distanceToPoint(t),l=a.distanceToPoint(e),u=c-l;if(Math.abs(u)<=Number.EPSILON)continue;const d=c/u;if(d<0||d>1)continue;const m=t.clone().addScaledVector(o,d);i(m)&&rs(n,m,s)}},wc=(t,e,r=1e-6)=>{if(e.isEmpty())return[];t.updateMatrixWorld(!0);const i=new Wr().setFromProjectionMatrix(new re().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);if(!i.intersectsBox(e))return[];const n=r*r,s=_d(e),o=xd(t),a=[];for(const l of s)bn(i.planes,l,r)&&rs(a,l,n);for(const l of o)Xa(e,l,r)&&rs(a,l,n);for(const[l,u]of Ka)Za(s[l],s[u],i.planes,d=>bn(i.planes,d,r),a,n);const c=[new ut(new x(1,0,0),-e.min.x),new ut(new x(-1,0,0),e.max.x),new ut(new x(0,1,0),-e.min.y),new ut(new x(0,-1,0),e.max.y),new ut(new x(0,0,1),-e.min.z),new ut(new x(0,0,-1),e.max.z)];for(const[l,u]of Ka)Za(o[l],o[u],c,d=>Xa(e,d,r)&&bn(i.planes,d,r),a,n);return a},Tc=(t,e)=>{const r=jr(t).map(a=>new se(a.x,a.y,a.z,1).applyMatrix4(e));if(r.some(a=>a.w<=0))return new se(0,0,1,1);const i=Math.max(0,(Math.min(...r.map(a=>a.x/a.w))+1)/2),n=Math.max(0,(Math.min(...r.map(a=>a.y/a.w))+1)/2),s=Math.min(1,(Math.max(...r.map(a=>a.x/a.w))+1)/2),o=Math.min(1,(Math.max(...r.map(a=>a.y/a.w))+1)/2);return new se(i,n,Math.max(0,s-i),Math.max(0,o-n))},jr=t=>[t.min.x,t.max.x].flatMap(e=>[t.min.y,t.max.y].flatMap(r=>[t.min.z,t.max.z].map(i=>new x(e,r,i)))),_c=(t,e,r)=>{const i=e.elements,n=jr(t).map(a=>new se(a.x,a.y,a.z,1).applyMatrix4(e)),s=Math.min(...n.map(a=>a.w));if(s<=0)return 1/0;let o=0;for(const[a,c]of[[0,r.x],[1,r.y]])for(let l=0;l<3;l+=1){const u=Math.max(...n.map(d=>Math.abs(i[l*4+a]*d.w-(a===0?d.x:d.y)*i[l*4+3])));o+=(c*.5*u/(s*s))**2}return Math.sqrt(o)},Ed=(t,e,r,i)=>{if(!(i>0&&Number.isFinite(i))||!(r.x>0&&r.y>0))throw new RangeError("Shadow page projection requires a positive pixel target and viewport");const n=new re().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),s=new Set;for(const{id:a,bounds:c}of t){if(s.has(a)||c.isEmpty()||![...c.min.toArray(),...c.max.toArray()].every(Number.isFinite))throw new RangeError("Receiver cells require unique IDs and finite, nonempty bounds");s.add(a)}const o=new Wr().setFromProjectionMatrix(n);return t.filter(({bounds:a})=>o.intersectsBox(a)).map(a=>({...a,screenBounds:Tc(a.bounds,n),groundTexelTargetMeters:Math.max(1e-9,i/_c(a.bounds,n,r))}))},bd=(t,e,r,i,n)=>t.clone().union(t.clone().translate(e.clone().normalize().multiplyScalar(r))).expandByScalar(2*r*Math.sin(i/2)+n),Rd=(t,e)=>t.flatMap(({bounds:r})=>wc(e,r).length>0?jr(r):[]),ci={WEST:"west",EAST:"east",SOUTH:"south",NORTH:"north"},Ar=({bounds:t})=>(t.max.x-t.min.x)*(t.max.z-t.min.z),Ad=(t,e)=>t.min.z===e.min.z&&t.max.z===e.max.z&&(t.max.x===e.min.x||e.max.x===t.min.x)||t.min.x===e.min.x&&t.max.x===e.max.x&&(t.max.z===e.min.z||e.max.z===t.min.z),Md=t=>{const e=new Map(t.map(i=>[i.id,i]));let r=!0;for(;r;){r=!1;for(const i of e.values()){if(Math.min(i.bounds.max.x-i.bounds.min.x,i.bounds.max.z-i.bounds.min.z)>=i.fragmentMergeWidthMeters)continue;const s=Ar(i),o=[...e.values()].filter(a=>a!==i&&(Ar(a)>s||Ar(a)===s&&a.id<i.id)&&Ad(i.bounds,a.bounds)).sort((a,c)=>Ar(c)-Ar(a)||(a.id<c.id?-1:a.id>c.id?1:0))[0];if(o){e.set(o.id,{...o,bounds:o.bounds.clone().union(i.bounds)}),e.delete(i.id),r=!0;break}}}return[...e.values()].map(({id:i,bounds:n})=>({id:i,bounds:n}))},Rn=t=>({west:t.min.x,east:t.max.x,south:t.min.z,north:t.max.z}),xc=(t,e)=>t.west<e.east&&t.east>e.west&&t.south<e.north&&t.north>e.south,Cd=(t,e,r)=>{if(!xc(t,e))return[t];const i=Math.max(t.west,e.west),n=Math.min(t.east,e.east),s=Math.max(t.south,e.south),o=Math.min(t.north,e.north);return[{...t,east:i,side:ci.WEST},{...t,west:n,side:ci.EAST},{west:i,east:n,south:t.south,north:s,side:ci.SOUTH},{west:i,east:n,south:o,north:t.north,side:ci.NORTH}].filter(a=>a.west<a.east&&a.south<a.north).map(({side:a,...c})=>({...c,splitPath:[...t.splitPath,r,a]}))},Id=t=>{const e=new Set;for(const{id:n,bounds:s}of t){if(e.has(n)||s.isEmpty()||![...s.min.toArray(),...s.max.toArray()].every(Number.isFinite))throw new RangeError("Receiver tiles require unique IDs and finite bounds");e.add(n)}const r=[...t].sort((n,s)=>n.id<s.id?-1:n.id>s.id?1:0);if(r.every(({receiverObjectId:n})=>n!==void 0))return r;const i=r.flatMap(({id:n,bounds:s},o)=>{const a=Rn(s);return a.west===a.east||a.south===a.north?[]:r.slice(0,o).reduce((l,u)=>l.flatMap(d=>Cd(d,Rn(u.bounds),u.id)),[{...a,splitPath:[]}]).map(l=>{const u=r.reduce((d,m)=>xc(l,Rn(m.bounds))?[Math.min(d[0],m.bounds.min.y),Math.max(d[1],m.bounds.max.y)]:d,[s.min.y,s.max.y]);return{fragmentMergeWidthMeters:l.splitPath.length===0?0:Math.max(.1,.01*Math.min(a.east-a.west,a.north-a.south)),id:l.splitPath.length===0?n:JSON.stringify([n,...l.splitPath]),bounds:new Be(new x(l.west,u[0],l.south),new x(l.east,u[1],l.north))}})});return Md(i)},Dd=(t,e=16)=>{if(!Number.isInteger(e)||e<=0||t.length===0)return[];const i=t.reduce((c,l)=>c.union(l.bounds),new Be).getCenter(new x),n=new Set(t.map(({id:c})=>c)),s=new Map;for(const c of t){const l=c.bounds.max.x-c.bounds.min.x;if(!(l>0&&Number.isFinite(l)))continue;const u=Math.round(c.bounds.min.x/l),d=Math.round(c.bounds.min.z/l);for(let m=-1;m<=1;m+=1)for(let f=-1;f<=1;f+=1){const g=`${l}:${u+m}:${d+f}`;n.has(g)||s.has(g)||s.set(g,{id:g,bounds:c.bounds.clone().translate(new x(m*l,0,f*l))})}}const o=Array.from({length:8},()=>[]);for(const c of s.values()){const l=c.bounds.getCenter(new x).sub(i),u=(Math.round(Math.atan2(l.z,l.x)/(Math.PI/4))+8)%8;o[u].push(c)}for(const c of o)c.sort((l,u)=>l.bounds.distanceToPoint(i)-u.bounds.distanceToPoint(i)||l.id.localeCompare(u.id));const a=[];for(let c=0;a.length<e;c+=1){const l=o.flatMap(u=>u[c]?[u[c]]:[]);if(l.length===0)break;a.push(...l.slice(0,e-a.length))}return a},Nd=(t,e)=>{const r=t.getCenter(new x);let i=null,n=1/0;for(const s of e){const o=s.receiverBounds.distanceToPoint(r);o<n&&Number.isInteger(s.terrainLevel)&&(n=o,i=s.terrainLevel)}return i};/**
 * postprocessing v6.39.5 build Wed Sep 09 2026
 * https://github.com/pmndrs/postprocessing
 * Copyright 2015-2026 Raoul van Rüschen
 * @license Zlib
 */var Pd=(()=>{const t=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]),r=new rc;return r.setAttribute("position",new Sa(t,3)),r.setAttribute("uv",new Sa(e,2)),r})(),Od=class is{static get fullscreenGeometry(){return Pd}constructor(e="Pass",r=new Br,i=new Ts){this.name=e,this.renderer=null,this.scene=r,this.camera=i,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){const r=this.fullscreenMaterial;r!==null&&(r.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(e){let r=this.screen;r!==null?r.material=e:(r=new zr(is.fullscreenGeometry,e),r.frustumCulled=!1,this.scene===null&&(this.scene=new Br),this.scene.add(r),this.screen=r)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,r=ec){}render(e,r,i,n,s){throw new Error("Render method not implemented!")}setSize(e,r){}initialize(e,r,i){}dispose(){for(const e of Object.keys(this)){const r=this[e];(r instanceof Ye||r instanceof zi||r instanceof tc||r instanceof is)&&this[e].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},Ec={NONE:0,DEPTH:1},ne={ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},Ld="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Fd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}",Bd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Hd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ud="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",kd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Gd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",zd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Wd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Vd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",jd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",$d="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Yd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",qd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Kd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Xd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Zd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Qd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Jd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",eh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",th="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",rh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ih="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}",nh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",sh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ah="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",oh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ch="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",lh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",uh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}",dh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",hh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",mh=new Map([[ne.ADD,Ld],[ne.ALPHA,Fd],[ne.AVERAGE,Bd],[ne.COLOR,Hd],[ne.COLOR_BURN,Ud],[ne.COLOR_DODGE,kd],[ne.DARKEN,Gd],[ne.DIFFERENCE,zd],[ne.DIVIDE,Wd],[ne.DST,null],[ne.EXCLUSION,Vd],[ne.HARD_LIGHT,jd],[ne.HARD_MIX,$d],[ne.HUE,Yd],[ne.INVERT,qd],[ne.INVERT_RGB,Kd],[ne.LIGHTEN,Xd],[ne.LINEAR_BURN,Zd],[ne.LINEAR_DODGE,Qd],[ne.LINEAR_LIGHT,Jd],[ne.LUMINOSITY,eh],[ne.MULTIPLY,th],[ne.NEGATION,rh],[ne.NORMAL,ih],[ne.OVERLAY,nh],[ne.PIN_LIGHT,sh],[ne.REFLECT,ah],[ne.SATURATION,oh],[ne.SCREEN,ch],[ne.SOFT_LIGHT,lh],[ne.SRC,uh],[ne.SUBTRACT,dh],[ne.VIVID_LIGHT,hh]]),ph=class extends Jo{constructor(t,e=1){super(),this._blendFunction=t,this.opacity=new L(e)}getOpacity(){return this.opacity.value}setOpacity(t){this.opacity.value=t}get blendFunction(){return this._blendFunction}set blendFunction(t){this._blendFunction=t,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(t){this.blendFunction=t}getShaderCode(){return mh.get(this.blendFunction)}},fh=class extends Jo{constructor(t,e,{attributes:r=Ec.NONE,blendFunction:i=ne.NORMAL,defines:n=new Map,uniforms:s=new Map,extensions:o=null,vertexShader:a=null}={}){super(),this.name=t,this.renderer=null,this.attributes=r,this.fragmentShader=e,this.vertexShader=a,this.defines=n,this.uniforms=s,this.extensions=o,this.blendMode=new ph(i),this.blendMode.addEventListener("change",c=>this.setChanged()),this._inputColorSpace=Ol,this._outputColorSpace=Ll}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(t){this._inputColorSpace=t,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t,this.setChanged()}set mainScene(t){}set mainCamera(t){}getName(){return this.name}setRenderer(t){this.renderer=t}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(t){this.attributes=t,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(t){this.fragmentShader=t,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(t){this.vertexShader=t,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(t,e=ec){}update(t,e,r){}setSize(t,e){}initialize(t,e,r){}dispose(){for(const t of Object.keys(this)){const e=this[t];(e instanceof Ye||e instanceof zi||e instanceof tc||e instanceof Od)&&this[t].dispose()}}},gh="Invariant failed";function Mi(t,e){if(!t)throw new Error(gh)}const vh=new x;function bc(t,e,r=new x,i){const{x:n,y:s,z:o}=t,a=e.x,c=e.y,l=e.z,u=n*n*a,d=s*s*c,m=o*o*l,f=u+d+m,g=Math.sqrt(1/f);if(!Number.isFinite(g))return;const p=vh.copy(t).multiplyScalar(g);if(f<((i==null?void 0:i.centerTolerance)??.1))return r.copy(p);const v=p.multiply(e).multiplyScalar(2);let S=(1-g)*t.length()/(v.length()/2),_=0,M,D,C,R;do{S-=_,M=1/(1+S*a),D=1/(1+S*c),C=1/(1+S*l);const I=M*M,F=D*D,b=C*C,P=I*M,$=F*D,V=b*C;R=u*I+d*F+m*b-1,_=R/((u*P*a+d*$*c+m*V*l)*-2)}while(Math.abs(R)>1e-12);return r.set(n*M,s*D,o*C)}const Kt=new x,An=new x,Mn=new x,ns=class{constructor(e,r,i){this.radii=new x(e,r,i)}get minimumRadius(){return Math.min(this.radii.x,this.radii.y,this.radii.z)}get maximumRadius(){return Math.max(this.radii.x,this.radii.y,this.radii.z)}get flattening(){return 1-this.minimumRadius/this.maximumRadius}get eccentricity(){return Math.sqrt(this.eccentricitySquared)}get eccentricitySquared(){const e=this.maximumRadius**2,r=this.minimumRadius**2;return(e-r)/e}reciprocalRadii(e=new x){const{x:r,y:i,z:n}=this.radii;return e.set(1/r,1/i,1/n)}reciprocalRadiiSquared(e=new x){const{x:r,y:i,z:n}=this.radii;return e.set(1/r**2,1/i**2,1/n**2)}projectOnSurface(e,r=new x,i){return bc(e,this.reciprocalRadiiSquared(),r,i)}getSurfaceNormal(e,r=new x){return r.multiplyVectors(this.reciprocalRadiiSquared(Kt),e).normalize()}getEastNorthUpVectors(e,r=new x,i=new x,n=new x){this.getSurfaceNormal(e,n),r.set(-e.y,e.x,0).normalize(),i.crossVectors(n,r).normalize()}getEastNorthUpFrame(e,r=new re){const i=Kt,n=An,s=Mn;return this.getEastNorthUpVectors(e,i,n,s),r.makeBasis(i,n,s).setPosition(e)}getNorthUpEastFrame(e,r=new re){const i=Kt,n=An,s=Mn;return this.getEastNorthUpVectors(e,i,n,s),r.makeBasis(n,s,i).setPosition(e)}getIntersection(e,r=new x){const i=this.reciprocalRadii(Kt),n=An.copy(i).multiply(e.origin),s=Mn.copy(i).multiply(e.direction),o=n.lengthSq(),a=s.lengthSq(),c=n.dot(s),l=c**2-a*(o-1);if(o===1)return r.copy(e.origin);if(o>1){if(c>=0||l<0)return;const u=Math.sqrt(l),d=(-c-u)/a,m=(-c+u)/a;return e.at(Math.min(d,m),r)}if(o<1){const u=c**2-a*(o-1),d=Math.sqrt(u),m=(-c+d)/a;return e.at(m,r)}if(c<0)return e.at(-c/a,r)}getOsculatingSphereCenter(e,r,i=new x){Mi(this.radii.x===this.radii.y);const n=this.radii.x**2,s=this.radii.z**2,o=Kt.set(e.x/n,e.y/n,e.z/s).normalize();return i.copy(o.multiplyScalar(-r).add(e))}getNormalAtHorizon(e,r,i=new x){Mi(this.radii.x===this.radii.y);const n=this.radii.x**2,s=this.radii.z**2,o=e,a=r;let c=(o.x*a.x+o.y*a.y)/n+o.z*a.z/s;c/=(o.x**2+o.y**2)/n+o.z**2/s;const l=Kt.copy(a).multiplyScalar(-c).add(e);return i.set(l.x/n,l.y/n,l.z/s).normalize()}};ns.WGS84=new ns(6378137,6378137,6356752314245179e-9);let dt=ns;const li=new x,Qa=new x,Dr=class ss{constructor(e=0,r=0,i=0){this.longitude=e,this.latitude=r,this.height=i}set(e,r,i){return this.longitude=e,this.latitude=r,i!=null&&(this.height=i),this}clone(){return new ss(this.longitude,this.latitude,this.height)}copy(e){return this.longitude=e.longitude,this.latitude=e.latitude,this.height=e.height,this}equals(e){return e.longitude===this.longitude&&e.latitude===this.latitude&&e.height===this.height}setLongitude(e){return this.longitude=e,this}setLatitude(e){return this.latitude=e,this}setHeight(e){return this.height=e,this}normalize(){return this.longitude<ss.MIN_LONGITUDE&&(this.longitude+=Math.PI*2),this}setFromECEF(e,r){const i=((r==null?void 0:r.ellipsoid)??dt.WGS84).reciprocalRadiiSquared(li),n=bc(e,i,Qa,r);if(n==null)throw new Error(`Could not project position to ellipsoid surface: ${e.toArray()}`);const s=li.multiplyVectors(n,i).normalize();this.longitude=Math.atan2(s.y,s.x),this.latitude=Math.asin(s.z);const o=li.subVectors(e,n);return this.height=Math.sign(o.dot(e))*o.length(),this}toECEF(e=new x,r){const i=(r==null?void 0:r.ellipsoid)??dt.WGS84,n=li.multiplyVectors(i.radii,i.radii),s=Math.cos(this.latitude),o=Qa.set(s*Math.cos(this.longitude),s*Math.sin(this.longitude),Math.sin(this.latitude)).normalize();return e.multiplyVectors(n,o),e.divideScalar(Math.sqrt(o.dot(e))).add(o.multiplyScalar(this.height))}fromArray(e,r=0){return this.longitude=e[r],this.latitude=e[r+1],this.height=e[r+2],this}toArray(e=[],r=0){return e[r]=this.longitude,e[r+1]=this.latitude,e[r+2]=this.height,e}*[Symbol.iterator](){yield this.longitude,yield this.latitude,yield this.height}};Dr.MIN_LONGITUDE=-Math.PI,Dr.MAX_LONGITUDE=Math.PI,Dr.MIN_LATITUDE=-Math.PI/2,Dr.MAX_LATITUDE=Math.PI/2;let Rc=Dr;class Sh extends _s{load(e,r,i,n){const s=new kl(this.manager);s.setResponseType("arraybuffer"),s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(this.withCredentials),s.load(e,o=>{Mi(o instanceof ArrayBuffer);try{r(o)}catch(a){n!=null?n(a):console.error(a),this.manager.itemError(e)}},i,n)}}const yh="This is not an object",wh="This is not a Float16Array object",Ja="This constructor is not a subclass of Float16Array",Ac="The constructor property value is not an object",Th="Species constructor didn't return TypedArray object",_h="Derived constructor created TypedArray object which was too small length",Or="Attempting to access detached ArrayBuffer",as="Cannot convert undefined or null to object",os="Cannot mix BigInt and other types, use explicit conversions",eo="@@iterator property is not callable",to="Reduce of empty array with no initial value",xh="The comparison function must be either a function or undefined",Cn="Offset is out of bounds";function pe(t){return(e,...r)=>ze(t,e,r)}function cr(t,e){return pe(sr(t,e).get)}const{apply:ze,construct:Nr,defineProperty:Eh,get:In,getOwnPropertyDescriptor:sr,getPrototypeOf:$r,has:cs,ownKeys:Mc,set:ro,setPrototypeOf:Cc}=Reflect,bh=Proxy,{EPSILON:Rh,MAX_SAFE_INTEGER:io,isFinite:Ic,isNaN:ar}=Number,{iterator:ht,species:Ah,toStringTag:As,for:Mh}=Symbol,or=Object,{create:Vi,defineProperty:Yr,freeze:Ch,is:no}=or,ls=or.prototype,Ih=ls.__lookupGetter__?pe(ls.__lookupGetter__):(t,e)=>{if(t==null)throw ve(as);let r=or(t);do{const i=sr(r,e);if(i!==void 0)return _t(i,"get")?i.get:void 0}while((r=$r(r))!==null)},_t=or.hasOwn||pe(ls.hasOwnProperty),Dc=Array,Nc=Dc.isArray,ji=Dc.prototype,Dh=pe(ji.join),Nh=pe(ji.push),Ph=pe(ji.toLocaleString),Ms=ji[ht],Oh=pe(Ms),{abs:Lh,trunc:Pc}=Math,$i=ArrayBuffer,Fh=$i.isView,Oc=$i.prototype,Bh=pe(Oc.slice),Hh=cr(Oc,"byteLength"),us=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:null,Uh=us&&cr(us.prototype,"byteLength"),Cs=$r(Uint8Array),kh=Cs.from,Ie=Cs.prototype,Gh=Ie[ht],zh=pe(Ie.keys),Wh=pe(Ie.values),Vh=pe(Ie.entries),jh=pe(Ie.set),so=pe(Ie.reverse),$h=pe(Ie.fill),Yh=pe(Ie.copyWithin),ao=pe(Ie.sort),Mr=pe(Ie.slice),qh=pe(Ie.subarray),Me=cr(Ie,"buffer"),Lt=cr(Ie,"byteOffset"),ue=cr(Ie,"length"),Lc=cr(Ie,As),Kh=Uint8Array,We=Uint16Array,oo=(...t)=>ze(kh,We,t),Is=Uint32Array,Xh=Float32Array,Ut=$r([][ht]()),Yi=pe(Ut.next),Zh=pe((function*(){})().next),Qh=$r(Ut),Jh=DataView.prototype,em=pe(Jh.getUint16),ve=TypeError,Dn=RangeError,Fc=WeakSet,Bc=Fc.prototype,tm=pe(Bc.add),rm=pe(Bc.has),qi=WeakMap,Ds=qi.prototype,Ci=pe(Ds.get),im=pe(Ds.has),Ns=pe(Ds.set),Hc=new qi,nm=Vi(null,{next:{value:function(){const t=Ci(Hc,this);return Yi(t)}},[ht]:{value:function(){return this}}});function Pr(t){if(t[ht]===Ms&&Ut.next===Yi)return t;const e=Vi(nm);return Ns(Hc,e,Oh(t)),e}const Uc=new qi,kc=Vi(Qh,{next:{value:function(){const t=Ci(Uc,this);return Zh(t)},writable:!0,configurable:!0}});for(const t of Mc(Ut))t!=="next"&&Yr(kc,t,sr(Ut,t));function co(t){const e=Vi(kc);return Ns(Uc,e,t),e}function Ii(t){return t!==null&&typeof t=="object"||typeof t=="function"}function lo(t){return t!==null&&typeof t=="object"}function Di(t){return Lc(t)!==void 0}function ds(t){const e=Lc(t);return e==="BigInt64Array"||e==="BigUint64Array"}function sm(t){try{return Nc(t)?!1:(Hh(t),!0)}catch{return!1}}function Gc(t){if(us===null)return!1;try{return Uh(t),!0}catch{return!1}}function am(t){return sm(t)||Gc(t)}function uo(t){return Nc(t)?t[ht]===Ms&&Ut.next===Yi:!1}function om(t){return Di(t)?t[ht]===Gh&&Ut.next===Yi:!1}function ui(t){if(typeof t!="string")return!1;const e=+t;return t!==e+""||!Ic(e)?!1:e===Pc(e)}const Ni=Mh("__Float16Array__");function cm(t){if(!lo(t))return!1;const e=$r(t);if(!lo(e))return!1;const r=e.constructor;if(r===void 0)return!1;if(!Ii(r))throw ve(Ac);return cs(r,Ni)}const hs=1/Rh;function lm(t){return t+hs-hs}const zc=6103515625e-14,um=65504,Wc=.0009765625,ho=Wc*zc,dm=Wc*hs;function hm(t){const e=+t;if(!Ic(e)||e===0)return e;const r=e>0?1:-1,i=Lh(e);if(i<zc)return r*lm(i/ho)*ho;const n=(1+dm)*i,s=n-(n-i);return s>um||ar(s)?r*(1/0):r*s}const Vc=new $i(4),jc=new Xh(Vc),$c=new Is(Vc),et=new We(512),tt=new Kh(512);for(let t=0;t<256;++t){const e=t-127;e<-24?(et[t]=0,et[t|256]=32768,tt[t]=24,tt[t|256]=24):e<-14?(et[t]=1024>>-e-14,et[t|256]=1024>>-e-14|32768,tt[t]=-e-1,tt[t|256]=-e-1):e<=15?(et[t]=e+15<<10,et[t|256]=e+15<<10|32768,tt[t]=13,tt[t|256]=13):e<128?(et[t]=31744,et[t|256]=64512,tt[t]=24,tt[t|256]=24):(et[t]=31744,et[t|256]=64512,tt[t]=13,tt[t|256]=13)}function ct(t){jc[0]=hm(t);const e=$c[0],r=e>>23&511;return et[r]+((e&8388607)>>tt[r])}const Ps=new Is(2048);for(let t=1;t<1024;++t){let e=t<<13,r=0;for(;(e&8388608)===0;)e<<=1,r-=8388608;e&=-8388609,r+=947912704,Ps[t]=e|r}for(let t=1024;t<2048;++t)Ps[t]=939524096+(t-1024<<13);const lr=new Is(64);for(let t=1;t<31;++t)lr[t]=t<<23;lr[31]=1199570944;lr[32]=2147483648;for(let t=33;t<63;++t)lr[t]=2147483648+(t-32<<23);lr[63]=3347054592;const Yc=new We(64);for(let t=1;t<64;++t)t!==32&&(Yc[t]=1024);function de(t){const e=t>>10;return $c[0]=Ps[Yc[e]+(t&1023)]+lr[e],jc[0]}function yt(t){const e=+t;return ar(e)||e===0?0:Pc(e)}function Nn(t){const e=yt(t);return e<0?0:e<io?e:io}function di(t,e){if(!Ii(t))throw ve(yh);const r=t.constructor;if(r===void 0)return e;if(!Ii(r))throw ve(Ac);return r[Ah]??e}function Lr(t){if(Gc(t))return!1;try{return Bh(t,0,0),!1}catch{}return!0}function mo(t,e){const r=ar(t),i=ar(e);if(r&&i)return 0;if(r)return 1;if(i||t<e)return-1;if(t>e)return 1;if(t===0&&e===0){const n=no(t,0),s=no(e,0);if(!n&&s)return-1;if(n&&!s)return 1}return 0}const Os=2,Pi=new qi;function tr(t){return im(Pi,t)||!Fh(t)&&cm(t)}function le(t){if(!tr(t))throw ve(wh)}function hi(t,e){const r=tr(t),i=Di(t);if(!r&&!i)throw ve(Th);if(typeof e=="number"){let n;if(r){const s=X(t);n=ue(s)}else n=ue(t);if(n<e)throw ve(_h)}if(ds(t))throw ve(os)}function X(t){const e=Ci(Pi,t);if(e!==void 0){const n=Me(e);if(Lr(n))throw ve(Or);return e}const r=t.buffer;if(Lr(r))throw ve(Or);const i=Nr(mt,[r,t.byteOffset,t.length],t.constructor);return Ci(Pi,i)}function po(t){const e=ue(t),r=[];for(let i=0;i<e;++i)r[i]=de(t[i]);return r}const qc=new Fc;for(const t of Mc(Ie)){if(t===As)continue;const e=sr(Ie,t);_t(e,"get")&&typeof e.get=="function"&&tm(qc,e.get)}const mm=Ch({get(t,e,r){return ui(e)&&_t(t,e)?de(In(t,e)):rm(qc,Ih(t,e))?In(t,e):In(t,e,r)},set(t,e,r,i){return ui(e)&&_t(t,e)?ro(t,e,ct(r)):ro(t,e,r,i)},getOwnPropertyDescriptor(t,e){if(ui(e)&&_t(t,e)){const r=sr(t,e);return r.value=de(r.value),r}return sr(t,e)},defineProperty(t,e,r){return ui(e)&&_t(t,e)&&_t(r,"value")&&(r.value=ct(r.value)),Eh(t,e,r)}});let mt=class Ce{constructor(e,r,i){let n;if(tr(e))n=Nr(We,[X(e)],new.target);else if(Ii(e)&&!am(e)){let o,a;if(Di(e)){o=e,a=ue(e);const c=Me(e);if(Lr(c))throw ve(Or);if(ds(e))throw ve(os);const l=new $i(a*Os);n=Nr(We,[l],new.target)}else{const c=e[ht];if(c!=null&&typeof c!="function")throw ve(eo);c!=null?uo(e)?(o=e,a=e.length):(o=[...e],a=o.length):(o=e,a=Nn(o.length)),n=Nr(We,[a],new.target)}for(let c=0;c<a;++c)n[c]=ct(o[c])}else n=Nr(We,arguments,new.target);const s=new bh(n,mm);return Ns(Pi,s,n),s}static from(e,...r){const i=this;if(!cs(i,Ni))throw ve(Ja);if(i===Ce){if(tr(e)&&r.length===0){const u=X(e),d=new We(Me(u),Lt(u),ue(u));return new Ce(Me(Mr(d)))}if(r.length===0)return new Ce(Me(oo(e,ct)));const c=r[0],l=r[1];return new Ce(Me(oo(e,function(u,...d){return ct(ze(c,this,[u,...Pr(d)]))},l)))}let n,s;const o=e[ht];if(o!=null&&typeof o!="function")throw ve(eo);if(o!=null)uo(e)?(n=e,s=e.length):om(e)?(n=e,s=ue(e)):(n=[...e],s=n.length);else{if(e==null)throw ve(as);n=or(e),s=Nn(n.length)}const a=new i(s);if(r.length===0)for(let c=0;c<s;++c)a[c]=n[c];else{const c=r[0],l=r[1];for(let u=0;u<s;++u)a[u]=ze(c,l,[n[u],u])}return a}static of(...e){const r=this;if(!cs(r,Ni))throw ve(Ja);const i=e.length;if(r===Ce){const s=new Ce(i),o=X(s);for(let a=0;a<i;++a)o[a]=ct(e[a]);return s}const n=new r(i);for(let s=0;s<i;++s)n[s]=e[s];return n}keys(){le(this);const e=X(this);return zh(e)}values(){le(this);const e=X(this);return co((function*(){for(const r of Wh(e))yield de(r)})())}entries(){le(this);const e=X(this);return co((function*(){for(const[r,i]of Vh(e))yield[r,de(i)]})())}at(e){le(this);const r=X(this),i=ue(r),n=yt(e),s=n>=0?n:i+n;if(!(s<0||s>=i))return de(r[s])}with(e,r){le(this);const i=X(this),n=ue(i),s=yt(e),o=s>=0?s:n+s,a=+r;if(o<0||o>=n)throw Dn(Cn);const c=new We(Me(i),Lt(i),ue(i)),l=new Ce(Me(Mr(c))),u=X(l);return u[o]=ct(a),l}map(e,...r){le(this);const i=X(this),n=ue(i),s=r[0],o=di(i,Ce);if(o===Ce){const c=new Ce(n),l=X(c);for(let u=0;u<n;++u){const d=de(i[u]);l[u]=ct(ze(e,s,[d,u,this]))}return c}const a=new o(n);hi(a,n);for(let c=0;c<n;++c){const l=de(i[c]);a[c]=ze(e,s,[l,c,this])}return a}filter(e,...r){le(this);const i=X(this),n=ue(i),s=r[0],o=[];for(let l=0;l<n;++l){const u=de(i[l]);ze(e,s,[u,l,this])&&Nh(o,u)}const a=di(i,Ce),c=new a(o);return hi(c),c}reduce(e,...r){le(this);const i=X(this),n=ue(i);if(n===0&&r.length===0)throw ve(to);let s,o;r.length===0?(s=de(i[0]),o=1):(s=r[0],o=0);for(let a=o;a<n;++a)s=e(s,de(i[a]),a,this);return s}reduceRight(e,...r){le(this);const i=X(this),n=ue(i);if(n===0&&r.length===0)throw ve(to);let s,o;r.length===0?(s=de(i[n-1]),o=n-2):(s=r[0],o=n-1);for(let a=o;a>=0;--a)s=e(s,de(i[a]),a,this);return s}forEach(e,...r){le(this);const i=X(this),n=ue(i),s=r[0];for(let o=0;o<n;++o)ze(e,s,[de(i[o]),o,this])}find(e,...r){le(this);const i=X(this),n=ue(i),s=r[0];for(let o=0;o<n;++o){const a=de(i[o]);if(ze(e,s,[a,o,this]))return a}}findIndex(e,...r){le(this);const i=X(this),n=ue(i),s=r[0];for(let o=0;o<n;++o){const a=de(i[o]);if(ze(e,s,[a,o,this]))return o}return-1}findLast(e,...r){le(this);const i=X(this),n=ue(i),s=r[0];for(let o=n-1;o>=0;--o){const a=de(i[o]);if(ze(e,s,[a,o,this]))return a}}findLastIndex(e,...r){le(this);const i=X(this),n=ue(i),s=r[0];for(let o=n-1;o>=0;--o){const a=de(i[o]);if(ze(e,s,[a,o,this]))return o}return-1}every(e,...r){le(this);const i=X(this),n=ue(i),s=r[0];for(let o=0;o<n;++o)if(!ze(e,s,[de(i[o]),o,this]))return!1;return!0}some(e,...r){le(this);const i=X(this),n=ue(i),s=r[0];for(let o=0;o<n;++o)if(ze(e,s,[de(i[o]),o,this]))return!0;return!1}set(e,...r){le(this);const i=X(this),n=yt(r[0]);if(n<0)throw Dn(Cn);if(e==null)throw ve(as);if(ds(e))throw ve(os);if(tr(e))return jh(X(this),X(e),n);if(Di(e)){const c=Me(e);if(Lr(c))throw ve(Or)}const s=ue(i),o=or(e),a=Nn(o.length);if(n===1/0||a+n>s)throw Dn(Cn);for(let c=0;c<a;++c)i[c+n]=ct(o[c])}reverse(){le(this);const e=X(this);return so(e),this}toReversed(){le(this);const e=X(this),r=new We(Me(e),Lt(e),ue(e)),i=new Ce(Me(Mr(r))),n=X(i);return so(n),i}fill(e,...r){le(this);const i=X(this);return $h(i,ct(e),...Pr(r)),this}copyWithin(e,r,...i){le(this);const n=X(this);return Yh(n,e,r,...Pr(i)),this}sort(e){le(this);const r=X(this),i=e!==void 0?e:mo;return ao(r,(n,s)=>i(de(n),de(s))),this}toSorted(e){le(this);const r=X(this);if(e!==void 0&&typeof e!="function")throw new ve(xh);const i=e!==void 0?e:mo,n=new We(Me(r),Lt(r),ue(r)),s=new Ce(Me(Mr(n))),o=X(s);return ao(o,(a,c)=>i(de(a),de(c))),s}slice(e,r){le(this);const i=X(this),n=di(i,Ce);if(n===Ce){const g=new We(Me(i),Lt(i),ue(i));return new Ce(Me(Mr(g,e,r)))}const s=ue(i),o=yt(e),a=r===void 0?s:yt(r);let c;o===-1/0?c=0:o<0?c=s+o>0?s+o:0:c=s<o?s:o;let l;a===-1/0?l=0:a<0?l=s+a>0?s+a:0:l=s<a?s:a;const u=l-c>0?l-c:0,d=new n(u);if(hi(d,u),u===0)return d;const m=Me(i);if(Lr(m))throw ve(Or);let f=0;for(;c<l;)d[f]=de(i[c]),++c,++f;return d}subarray(e,r){le(this);const i=X(this),n=di(i,Ce),s=new We(Me(i),Lt(i),ue(i)),o=qh(s,e,r),a=new n(Me(o),Lt(o),ue(o));return hi(a),a}indexOf(e,...r){le(this);const i=X(this),n=ue(i);let s=yt(r[0]);if(s===1/0)return-1;s<0&&(s+=n,s<0&&(s=0));for(let o=s;o<n;++o)if(_t(i,o)&&de(i[o])===e)return o;return-1}lastIndexOf(e,...r){le(this);const i=X(this),n=ue(i);let s=r.length>=1?yt(r[0]):n-1;if(s===-1/0)return-1;s>=0?s=s<n-1?s:n-1:s+=n;for(let o=s;o>=0;--o)if(_t(i,o)&&de(i[o])===e)return o;return-1}includes(e,...r){le(this);const i=X(this),n=ue(i);let s=yt(r[0]);if(s===1/0)return!1;s<0&&(s+=n,s<0&&(s=0));const o=ar(e);for(let a=s;a<n;++a){const c=de(i[a]);if(o&&ar(c)||c===e)return!0}return!1}join(e){le(this);const r=X(this),i=po(r);return Dh(i,e)}toLocaleString(...e){le(this);const r=X(this),i=po(r);return Ph(i,...Pr(e))}get[As](){if(tr(this))return"Float16Array"}};Yr(mt,"BYTES_PER_ELEMENT",{value:Os});Yr(mt,Ni,{});Cc(mt,Cs);const Oi=mt.prototype;Yr(Oi,"BYTES_PER_ELEMENT",{value:Os});Yr(Oi,ht,{value:Oi.values,writable:!0,configurable:!0});Cc(Oi,Ie);function pm(t,e,...r){return de(em(t,e,...Pr(r)))}function fo(t){return t instanceof Int8Array||t instanceof Uint8Array||t instanceof Uint8ClampedArray||t instanceof Int16Array||t instanceof Uint16Array||t instanceof Int32Array||t instanceof Uint32Array||t instanceof mt||t instanceof Float32Array||t instanceof Float64Array}class fm extends _s{constructor(e,r){super(r),this.parser=e}load(e,r,i,n){const s=new Sh(this.manager);s.setRequestHeader(this.requestHeader),s.setPath(this.path),s.setWithCredentials(this.withCredentials),s.load(e,o=>{try{r(this.parser(o))}catch(a){n!=null?n(a):console.error(a),this.manager.itemError(e)}},i,n)}}function gm(t){const e=t instanceof Int8Array?Fl:t instanceof Uint8Array?wa:t instanceof Uint8ClampedArray?wa:t instanceof Int16Array?Bl:t instanceof Uint16Array?Hl:t instanceof Int32Array?Ul:t instanceof Uint32Array?Ht:t instanceof mt?ic:t instanceof Float32Array?Tt:t instanceof Float64Array?Tt:null;return Mi(e!=null),e}class Pn extends _s{constructor(e,r,i={},n){super(n),this.textureClass=e,this.parser=r,this.options={format:Ur,minFilter:ya,magFilter:ya,...i}}load(e,r,i,n){const s=new this.textureClass,o=new fm(this.parser,this.manager);return o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(this.withCredentials),o.load(e,a=>{s.image.data=a instanceof mt?new Uint16Array(a.buffer):a;const{width:c,height:l,depth:u,...d}=this.options;c!=null&&(s.image.width=c),l!=null&&(s.image.height=l),"depth"in s.image&&u!=null&&(s.image.depth=u),s.type=gm(a),Object.assign(s,d),s.needsUpdate=!0,r==null||r(s)},i,n),s}}const Li=xs.clamp,ms=xs.degToRad;function vm(t,e,r,i=0,n=1){return xs.mapLinear(t,e,r,i,n)}function Sm(t){return Math.min(Math.max(t,0),1)}function Re(t){return(e,r)=>{e instanceof zi?Object.defineProperty(e,r,{enumerable:!0,get(){var i;return((i=this.defines)==null?void 0:i[t])!=null},set(i){var n;i!==this[r]&&(i?(this.defines??(this.defines={}),this.defines[t]="1"):(n=this.defines)==null||delete n[t],this.needsUpdate=!0)}}):Object.defineProperty(e,r,{enumerable:!0,get(){return this.defines.has(t)},set(i){i!==this[r]&&(i?this.defines.set(t,"1"):this.defines.delete(t),this.setChanged())}})}}function go(t){return typeof t=="number"?Math.floor(t):typeof t=="string"?parseInt(t,10):typeof t=="boolean"?+t:0}function ym(t,{min:e=Number.MIN_SAFE_INTEGER,max:r=Number.MAX_SAFE_INTEGER}={}){return(i,n)=>{i instanceof zi?Object.defineProperty(i,n,{enumerable:!0,get(){var o;const s=(o=this.defines)==null?void 0:o[t];return s!=null?go(s):0},set(s){const o=this[n];s!==o&&(this.defines??(this.defines={}),this.defines[t]=Li(s,e,r).toFixed(0),this.needsUpdate=!0)}}):Object.defineProperty(i,n,{enumerable:!0,get(){const s=this.defines.get(t);return s!=null?go(s):0},set(s){const o=this[n];s!==o&&(this.defines.set(t,Li(s,e,r).toFixed(0)),this.setChanged())}})}}const wm=/^[ \t]*#include +"([\w\d./]+)"/gm;function Ki(t,e){return t.replace(wm,(r,i)=>{const n=i.split("/").reduce((s,o)=>typeof s!="string"&&s!=null?s[o]:void 0,e);if(typeof n!="string")throw new Error(`Could not find include for ${i}.`);return Ki(n,e)})}let mi;function Tm(){if(mi!=null)return mi;const t=new Uint32Array([268435456]);return mi=new Uint8Array(t.buffer,t.byteOffset,t.byteLength)[0]===0,mi}function _m(t,e,r,i=!0){if(i===Tm())return new e(t);const n=Object.assign(new DataView(t),{getFloat16(o,a){return pm(this,o,a)}}),s=new e(n.byteLength/e.BYTES_PER_ELEMENT);for(let o=0,a=0;o<s.length;++o,a+=e.BYTES_PER_ELEMENT)s[o]=n[r](a,i);return s}const On=(t,e)=>_m(t,mt,"getFloat16",e);const xm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*(?:i\s*\+\+|\+\+\s*i)\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Em(t,e,r,i){let n="";for(let s=parseInt(e,10);s<parseInt(r,10);++s)n+=i.replace(/\[\s*i\s*\]/g,`[${s}]`).replace(/UNROLLED_LOOP_INDEX/g,`${s}`);return n}function bm(t){return t.replace(xm,Em)}const Rm=`// Reference: https://github.com/mrdoob/three.js/blob/r171/examples/jsm/csm/CSMShader.js

#ifndef SHADOW_CASCADE_COUNT
#error "SHADOW_CASCADE_COUNT macro must be defined."
#endif // SHADOW_CASCADE_COUNT

int getCascadeIndex(
  const mat4 viewMatrix,
  const vec3 worldPosition,
  const vec2 intervals[SHADOW_CASCADE_COUNT],
  const float near,
  const float far
) {
  vec4 viewPosition = viewMatrix * vec4(worldPosition, 1.0);
  float depth = viewZToOrthographicDepth(viewPosition.z, near, far);
  vec2 interval;
  #pragma unroll_loop_start
  for (int i = 0; i < 4; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
    interval = intervals[i];
    if (depth >= interval.x && depth < interval.y) {
      return UNROLLED_LOOP_INDEX;
    }
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
  }
  #pragma unroll_loop_end
  return SHADOW_CASCADE_COUNT - 1;
}

int getFadedCascadeIndex(
  const mat4 viewMatrix,
  const vec3 worldPosition,
  const vec2 intervals[SHADOW_CASCADE_COUNT],
  const float near,
  const float far,
  const float jitter
) {
  vec4 viewPosition = viewMatrix * vec4(worldPosition, 1.0);
  float depth = viewZToOrthographicDepth(viewPosition.z, near, far);

  vec2 interval;
  float intervalCenter;
  float closestEdge;
  float margin;
  int nextIndex = -1;
  int prevIndex = -1;
  float alpha;

  #pragma unroll_loop_start
  for (int i = 0; i < 4; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
    interval = intervals[i];
    intervalCenter = (interval.x + interval.y) * 0.5;
    closestEdge = depth < intervalCenter ? interval.x : interval.y;
    margin = closestEdge * closestEdge * 0.5;
    interval += margin * vec2(-0.5, 0.5);

    #if UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    if (depth >= interval.x && depth < interval.y) {
      prevIndex = nextIndex;
      nextIndex = UNROLLED_LOOP_INDEX;
      alpha = saturate(min(depth - interval.x, interval.y - depth) / margin);
    }
    #else // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    // Don't fade out the last cascade.
    if (depth >= interval.x) {
      prevIndex = nextIndex;
      nextIndex = UNROLLED_LOOP_INDEX;
      alpha = saturate((depth - interval.x) / margin);
    }
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT - 1
    #endif // UNROLLED_LOOP_INDEX < SHADOW_CASCADE_COUNT
  }
  #pragma unroll_loop_end

  return jitter <= alpha
    ? nextIndex
    : prevIndex;
}
`,Am=`// cSpell:words logdepthbuf

#ifdef DEPTH_PACKING
float readDepthValue(const sampler2D depthBuffer, const vec2 uv) {
  #if DEPTH_PACKING == 3201
  return unpackRGBAToDepth(texture(depthBuffer, uv));
  #else // DEPTH_PACKING == 3201
  return texture(depthBuffer, uv).r;
  #endif // DEPTH_PACKING == 3201
}
#endif // DEPTH_PACKING

float reverseLogDepth(const float depth, const float near, const float far) {
  #if defined(USE_LOGDEPTHBUF) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
  float d = pow(2.0, depth * log2(far + 1.0)) - 1.0;
  float a = far / (far - near);
  float b = far * near / (near - far);
  return a + b / d;
  #else // defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
  return depth;
  #endif // defined(USE_LOGARITHMIC_DEPTH_BUFFER) || defined(USE_LOGARITHMIC_DEPTH_BUFFER)
}

float linearizeDepth(const float depth, const float near, const float far) {
  float ndc = depth * 2.0 - 1.0;
  return 2.0 * near * far / (far + near - ndc * (far - near));
}
`,Mm=`// Reference: https://advances.realtimerendering.com/s2014/index.html#_NEXT_GENERATION_POST

float interleavedGradientNoise(const vec2 coord) {
  const vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
  return fract(magic.z * fract(dot(coord, magic.xy)));
}
`,Cm=`#if !defined(saturate)
#define saturate(a) clamp(a, 0.0, 1.0)
#endif // !defined(saturate)

float remap(const float x, const float min1, const float max1, const float min2, const float max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec2 remap(const vec2 x, const vec2 min1, const vec2 max1, const vec2 min2, const vec2 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec3 remap(const vec3 x, const vec3 min1, const vec3 max1, const vec3 min2, const vec3 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

vec4 remap(const vec4 x, const vec4 min1, const vec4 max1, const vec4 min2, const vec4 max2) {
  return min2 + (x - min1) / (max1 - min1) * (max2 - min2);
}

float remapClamped(
  const float x,
  const float min1,
  const float max1,
  const float min2,
  const float max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec2 remapClamped(
  const vec2 x,
  const vec2 min1,
  const vec2 max1,
  const vec2 min2,
  const vec2 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec3 remapClamped(
  const vec3 x,
  const vec3 min1,
  const vec3 max1,
  const vec3 min2,
  const vec3 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

vec4 remapClamped(
  const vec4 x,
  const vec4 min1,
  const vec4 max1,
  const vec4 min2,
  const vec4 max2
) {
  return clamp(min2 + (x - min1) / (max1 - min1) * (max2 - min2), min2, max2);
}

// Implicitly remap to 0 and 1
float remap(const float x, const float min1, const float max1) {
  return (x - min1) / (max1 - min1);
}

vec2 remap(const vec2 x, const vec2 min1, const vec2 max1) {
  return (x - min1) / (max1 - min1);
}

vec3 remap(const vec3 x, const vec3 min1, const vec3 max1) {
  return (x - min1) / (max1 - min1);
}

vec4 remap(const vec4 x, const vec4 min1, const vec4 max1) {
  return (x - min1) / (max1 - min1);
}

float remapClamped(const float x, const float min1, const float max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec2 remapClamped(const vec2 x, const vec2 min1, const vec2 max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec3 remapClamped(const vec3 x, const vec3 min1, const vec3 max1) {
  return saturate((x - min1) / (max1 - min1));
}

vec4 remapClamped(const vec4 x, const vec4 min1, const vec4 max1) {
  return saturate((x - min1) / (max1 - min1));
}
`,Im=`// Reference: https://jcgt.org/published/0003/02/01/paper.pdf

vec2 signNotZero(vec2 v) {
  return vec2(v.x >= 0.0 ? 1.0 : -1.0, v.y >= 0.0 ? 1.0 : -1.0);
}

vec2 packNormalToVec2(vec3 v) {
  vec2 p = v.xy * (1.0 / (abs(v.x) + abs(v.y) + abs(v.z)));
  return v.z <= 0.0
    ? (1.0 - abs(p.yx)) * signNotZero(p)
    : p;
}

vec3 unpackVec2ToNormal(vec2 e) {
  vec3 v = vec3(e.xy, 1.0 - abs(e.x) - abs(e.y));
  if (v.z < 0.0) {
    v.xy = (1.0 - abs(v.yx)) * signNotZero(v.xy);
  }
  return normalize(v);
}
`,Dm=`float raySphereFirstIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  return discriminant < 0.0
    ? -1.0
    : (-b - sqrt(discriminant)) * 0.5;
}

float raySphereFirstIntersection(const vec3 origin, const vec3 direction, const float radius) {
  return raySphereFirstIntersection(origin, direction, vec3(0.0), radius);
}

vec4 raySphereFirstIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  return mix((-b - sqrt(max(vec4(0.0), discriminant))) * 0.5, vec4(-1.0), mask);
}

vec4 raySphereFirstIntersection(const vec3 origin, const vec3 direction, const vec4 radius) {
  return raySphereFirstIntersection(origin, direction, vec3(0.0), radius);
}

float raySphereSecondIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  return discriminant < 0.0
    ? -1.0
    : (-b + sqrt(discriminant)) * 0.5;
}

float raySphereSecondIntersection(const vec3 origin, const vec3 direction, const float radius) {
  return raySphereSecondIntersection(origin, direction, vec3(0.0), radius);
}

vec4 raySphereSecondIntersection(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  return mix((-b + sqrt(max(vec4(0.0), discriminant))) * 0.5, vec4(-1.0), mask);
}

vec4 raySphereSecondIntersection(const vec3 origin, const vec3 direction, const vec4 radius) {
  return raySphereSecondIntersection(origin, direction, vec3(0.0), radius);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const float radius,
  out float intersection1,
  out float intersection2
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  float c = dot(a, a) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  if (discriminant < 0.0) {
    intersection1 = -1.0;
    intersection2 = -1.0;
    return;
  } else {
    float Q = sqrt(discriminant);
    intersection1 = (-b - Q) * 0.5;
    intersection2 = (-b + Q) * 0.5;
  }
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const float radius,
  out float intersection1,
  out float intersection2
) {
  raySphereIntersections(origin, direction, vec3(0.0), radius, intersection1, intersection2);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec3 center,
  const vec4 radius,
  out vec4 intersection1,
  out vec4 intersection2
) {
  vec3 a = origin - center;
  float b = 2.0 * dot(direction, a);
  vec4 c = dot(a, a) - radius * radius;
  vec4 discriminant = b * b - 4.0 * c;
  vec4 mask = step(discriminant, vec4(0.0));
  vec4 Q = sqrt(max(vec4(0.0), discriminant));
  intersection1 = mix((-b - Q) * 0.5, vec4(-1.0), mask);
  intersection2 = mix((-b + Q) * 0.5, vec4(-1.0), mask);
}

void raySphereIntersections(
  const vec3 origin,
  const vec3 direction,
  const vec4 radius,
  out vec4 intersection1,
  out vec4 intersection2
) {
  raySphereIntersections(origin, direction, vec3(0.0), radius, intersection1, intersection2);
}
`,Nm=`vec3 screenToView(
  const vec2 uv,
  const float depth,
  const float viewZ,
  const mat4 projectionMatrix,
  const mat4 inverseProjectionMatrix
) {
  vec4 clip = vec4(vec3(uv, depth) * 2.0 - 1.0, 1.0);
  float clipW = projectionMatrix[2][3] * viewZ + projectionMatrix[3][3];
  clip *= clipW;
  return (inverseProjectionMatrix * clip).xyz;
}
`,Pm=`// Reference: https://www.gamedev.net/tutorials/programming/graphics/contact-hardening-soft-shadows-made-fast-r4906/

vec2 vogelDisk(const int index, const int sampleCount, const float phi) {
  const float goldenAngle = 2.39996322972865332;
  float r = sqrt(float(index) + 0.5) / sqrt(float(sampleCount));
  float theta = float(index) * goldenAngle + phi;
  return r * vec2(cos(theta), sin(theta));
}
`,Om=Rm,Lm=Am,Fm=Mm,Bm=Cm,Hm=Im,Kc=Dm,Um=Nm,km=Pm,Gm="eac103980f20c0956f2d3215833e73514be08462",Ln=`https://media.githubusercontent.com/media/takram-design-engineering/three-geospatial/${Gm}/packages/atmosphere/assets`,Xi=64,Zi=16,Ls=32,Fs=128,Bs=32,Hs=8,zm=Hs*Bs,Wm=Fs,Vm=Ls,Qi=256,Ji=64,Fi=1/1e3,jm=new x;function en(t,e,r,i){const n=r.projectOnSurface(t,jm);return n!=null?r.getOsculatingSphereCenter(n,e,i).negate():i.setScalar(0)}const Us=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/functions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 *
 * Precomputed Atmospheric Scattering
 * Copyright (c) 2008 INRIA
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

Number ClampCosine(const Number mu) {
  return clamp(mu, Number(-1.0), Number(1.0));
}

Length ClampDistance(const Length d) {
  return max(d, 0.0 * m);
}

Length ClampRadius(const AtmosphereParameters atmosphere, const Length r) {
  return clamp(r, atmosphere.bottom_radius, atmosphere.top_radius);
}

Length SafeSqrt(const Area a) {
  return sqrt(max(a, 0.0 * m2));
}

Length DistanceToTopAtmosphereBoundary(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  Area discriminant = r * r * (mu * mu - 1.0) +
      atmosphere.top_radius * atmosphere.top_radius;
  return ClampDistance(-r * mu + SafeSqrt(discriminant));
}

Length DistanceToBottomAtmosphereBoundary(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  Area discriminant = r * r * (mu * mu - 1.0) +
      atmosphere.bottom_radius * atmosphere.bottom_radius;
  return ClampDistance(-r * mu - SafeSqrt(discriminant));
}

bool RayIntersectsGround(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  return mu < 0.0 && r * r * (mu * mu - 1.0) +
      atmosphere.bottom_radius * atmosphere.bottom_radius >= 0.0 * m2;
}

Number GetTextureCoordFromUnitRange(const Number x, const int texture_size) {
  return 0.5 / Number(texture_size) + x * (1.0 - 1.0 / Number(texture_size));
}

vec2 GetTransmittanceTextureUvFromRMu(const AtmosphereParameters atmosphere,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  // Distance to top atmosphere boundary for a horizontal ray at ground level.
  Length H = sqrt(atmosphere.top_radius * atmosphere.top_radius -
      atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the horizon.
  Length rho =
      SafeSqrt(r * r - atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the top atmosphere boundary for the ray (r,mu), and its minimum
  // and maximum values over all mu - obtained for (r,1) and (r,mu_horizon).
  Length d = DistanceToTopAtmosphereBoundary(atmosphere, r, mu);
  Length d_min = atmosphere.top_radius - r;
  Length d_max = rho + H;
  Number x_mu = (d - d_min) / (d_max - d_min);
  Number x_r = rho / H;
  return vec2(GetTextureCoordFromUnitRange(x_mu, TRANSMITTANCE_TEXTURE_WIDTH),
              GetTextureCoordFromUnitRange(x_r, TRANSMITTANCE_TEXTURE_HEIGHT));
}

DimensionlessSpectrum GetTransmittanceToTopAtmosphereBoundary(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  vec2 uv = GetTransmittanceTextureUvFromRMu(atmosphere, r, mu);
  // @shotamatsuda: Added for the precomputation stage in half-float precision.
  #ifdef TRANSMITTANCE_PRECISION_LOG
  // Manually interpolate the transmittance instead of the optical depth.
  const vec2 size = vec2(TRANSMITTANCE_TEXTURE_WIDTH, TRANSMITTANCE_TEXTURE_HEIGHT);
  const vec3 texel_size = vec3(1.0 / size, 0.0);
  vec2 coord = (uv * size) - 0.5;
  vec2 i = (floor(coord) + 0.5) * texel_size.xy;
  vec2 f = fract(coord);
  vec4 t1 = exp(-texture(transmittance_texture, i));
  vec4 t2 = exp(-texture(transmittance_texture, i + texel_size.xz));
  vec4 t3 = exp(-texture(transmittance_texture, i + texel_size.zy));
  vec4 t4 = exp(-texture(transmittance_texture, i + texel_size.xy));
  return DimensionlessSpectrum(mix(mix(t1, t2, f.x), mix(t3, t4, f.x), f.y));
  #else // TRANSMITTANCE_PRECISION_LOG
  return DimensionlessSpectrum(texture(transmittance_texture, uv));
  #endif // TRANSMITTANCE_PRECISION_LOG
}

DimensionlessSpectrum GetTransmittance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu, const Length d,
    const bool ray_r_mu_intersects_ground) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  assert(d >= 0.0 * m);

  Length r_d = ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
  Number mu_d = ClampCosine((r * mu + d) / r_d);

  if (ray_r_mu_intersects_ground) {
    return min(
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r_d, -mu_d) /
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r, -mu),
        DimensionlessSpectrum(1.0));
  } else {
    return min(
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r, mu) /
        GetTransmittanceToTopAtmosphereBoundary(
            atmosphere, transmittance_texture, r_d, mu_d),
        DimensionlessSpectrum(1.0));
  }
}

DimensionlessSpectrum GetTransmittanceToSun(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const Length r, const Number mu_s) {
  Number sin_theta_h = atmosphere.bottom_radius / r;
  Number cos_theta_h = -sqrt(max(1.0 - sin_theta_h * sin_theta_h, 0.0));
  return GetTransmittanceToTopAtmosphereBoundary(
          atmosphere, transmittance_texture, r, mu_s) *
      smoothstep(-sin_theta_h * atmosphere.sun_angular_radius / rad,
                 sin_theta_h * atmosphere.sun_angular_radius / rad,
                 mu_s - cos_theta_h);
}

InverseSolidAngle RayleighPhaseFunction(const Number nu) {
  InverseSolidAngle k = 3.0 / (16.0 * PI * sr);
  return k * (1.0 + nu * nu);
}

InverseSolidAngle MiePhaseFunction(const Number g, const Number nu) {
  InverseSolidAngle k = 3.0 / (8.0 * PI * sr) * (1.0 - g * g) / (2.0 + g * g);
  return k * (1.0 + nu * nu) / pow(1.0 + g * g - 2.0 * g * nu, 1.5);
}

vec4 GetScatteringTextureUvwzFromRMuMuSNu(const AtmosphereParameters atmosphere,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu >= -1.0 && mu <= 1.0);
  assert(mu_s >= -1.0 && mu_s <= 1.0);
  assert(nu >= -1.0 && nu <= 1.0);

  // Distance to top atmosphere boundary for a horizontal ray at ground level.
  Length H = sqrt(atmosphere.top_radius * atmosphere.top_radius -
      atmosphere.bottom_radius * atmosphere.bottom_radius);
  // Distance to the horizon.
  Length rho =
      SafeSqrt(r * r - atmosphere.bottom_radius * atmosphere.bottom_radius);
  Number u_r = GetTextureCoordFromUnitRange(rho / H, SCATTERING_TEXTURE_R_SIZE);

  // Discriminant of the quadratic equation for the intersections of the ray
  // (r,mu) with the ground (see RayIntersectsGround).
  Length r_mu = r * mu;
  Area discriminant =
      r_mu * r_mu - r * r + atmosphere.bottom_radius * atmosphere.bottom_radius;
  Number u_mu;
  if (ray_r_mu_intersects_ground) {
    // Distance to the ground for the ray (r,mu), and its minimum and maximum
    // values over all mu - obtained for (r,-1) and (r,mu_horizon).
    Length d = -r_mu - SafeSqrt(discriminant);
    Length d_min = r - atmosphere.bottom_radius;
    Length d_max = rho;
    u_mu = 0.5 - 0.5 * GetTextureCoordFromUnitRange(d_max == d_min ? 0.0 :
        (d - d_min) / (d_max - d_min), SCATTERING_TEXTURE_MU_SIZE / 2);
  } else {
    // Distance to the top atmosphere boundary for the ray (r,mu), and its
    // minimum and maximum values over all mu - obtained for (r,1) and
    // (r,mu_horizon).
    Length d = -r_mu + SafeSqrt(discriminant + H * H);
    Length d_min = atmosphere.top_radius - r;
    Length d_max = rho + H;
    u_mu = 0.5 + 0.5 * GetTextureCoordFromUnitRange(
        (d - d_min) / (d_max - d_min), SCATTERING_TEXTURE_MU_SIZE / 2);
  }

  Length d = DistanceToTopAtmosphereBoundary(
      atmosphere, atmosphere.bottom_radius, mu_s);
  Length d_min = atmosphere.top_radius - atmosphere.bottom_radius;
  Length d_max = H;
  Number a = (d - d_min) / (d_max - d_min);
  Length D = DistanceToTopAtmosphereBoundary(
      atmosphere, atmosphere.bottom_radius, atmosphere.mu_s_min);
  Number A = (D - d_min) / (d_max - d_min);
  // An ad-hoc function equal to 0 for mu_s = mu_s_min (because then d = D and
  // thus a = A), equal to 1 for mu_s = 1 (because then d = d_min and thus
  // a = 0), and with a large slope around mu_s = 0, to get more texture
  // samples near the horizon.
  Number u_mu_s = GetTextureCoordFromUnitRange(
      max(1.0 - a / A, 0.0) / (1.0 + a), SCATTERING_TEXTURE_MU_S_SIZE);

  Number u_nu = (nu + 1.0) / 2.0;
  return vec4(u_nu, u_mu_s, u_mu, u_r);
}

vec2 GetIrradianceTextureUvFromRMuS(const AtmosphereParameters atmosphere,
    const Length r, const Number mu_s) {
  assert(r >= atmosphere.bottom_radius && r <= atmosphere.top_radius);
  assert(mu_s >= -1.0 && mu_s <= 1.0);
  Number x_r = (r - atmosphere.bottom_radius) /
      (atmosphere.top_radius - atmosphere.bottom_radius);
  Number x_mu_s = mu_s * 0.5 + 0.5;
  return vec2(GetTextureCoordFromUnitRange(x_mu_s, IRRADIANCE_TEXTURE_WIDTH),
              GetTextureCoordFromUnitRange(x_r, IRRADIANCE_TEXTURE_HEIGHT));
}

IrradianceSpectrum GetIrradiance(
    const AtmosphereParameters atmosphere,
    const IrradianceTexture irradiance_texture,
    const Length r, const Number mu_s) {
  vec2 uv = GetIrradianceTextureUvFromRMuS(atmosphere, r, mu_s);
  return IrradianceSpectrum(texture(irradiance_texture, uv));
}
`,ks=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/definitions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

#define assert(x)

#define Length float
#define Wavelength float
#define Angle float
#define SolidAngle float
#define Power float
#define LuminousPower float

#define Number float
#define InverseLength float
#define Area float
#define Volume float
#define NumberDensity float
#define Irradiance float
#define Radiance float
#define SpectralPower float
#define SpectralIrradiance float
#define SpectralRadiance float
#define SpectralRadianceDensity float
#define ScatteringCoefficient float
#define InverseSolidAngle float
#define LuminousIntensity float
#define Luminance float
#define Illuminance float

// A generic function from Wavelength to some other type.
#define AbstractSpectrum vec3
// A function from Wavelength to Number.
#define DimensionlessSpectrum vec3
// A function from Wavelength to SpectralPower.
#define PowerSpectrum vec3
// A function from Wavelength to SpectralIrradiance.
#define IrradianceSpectrum vec3
// A function from Wavelength to SpectralRadiance.
#define RadianceSpectrum vec3
// A function from Wavelength to SpectralRadianceDensity.
#define RadianceDensitySpectrum vec3
// A function from Wavelength to ScatteringCoefficient.
#define ScatteringSpectrum vec3

// A position in 3D (3 length values).
#define Position vec3
// A unit direction vector in 3D (3 unit-less values).
#define Direction vec3
// A vector of 3 luminance values.
#define Luminance3 vec3
// A vector of 3 illuminance values.
#define Illuminance3 vec3

#define TransmittanceTexture sampler2D
#define AbstractScatteringTexture sampler3D
#define ReducedScatteringTexture sampler3D
#define ScatteringTexture sampler3D
#define ScatteringDensityTexture sampler3D
#define IrradianceTexture sampler2D

const Length m = 1.0;
const Wavelength nm = 1.0;
const Angle rad = 1.0;
const SolidAngle sr = 1.0;
const Power watt = 1.0;
const LuminousPower lm = 1.0;

#if !defined(PI)
const float PI = 3.14159265358979323846;
#endif // !defined(PI)

const Length km = 1000.0 * m;
const Area m2 = m * m;
const Volume m3 = m * m * m;
const Angle pi = PI * rad;
const Angle deg = pi / 180.0;
const Irradiance watt_per_square_meter = watt / m2;
const Radiance watt_per_square_meter_per_sr = watt / (m2 * sr);
const SpectralIrradiance watt_per_square_meter_per_nm = watt / (m2 * nm);
const SpectralRadiance watt_per_square_meter_per_sr_per_nm = watt / (m2 * sr * nm);
const SpectralRadianceDensity watt_per_cubic_meter_per_sr_per_nm = watt / (m3 * sr * nm);
const LuminousIntensity cd = lm / sr;
const LuminousIntensity kcd = 1000.0 * cd;
const Luminance cd_per_square_meter = cd / m2;
const Luminance kcd_per_square_meter = kcd / m2;

struct DensityProfileLayer {
  Length width;
  Number exp_term;
  InverseLength exp_scale;
  InverseLength linear_term;
  Number constant_term;
};

struct DensityProfile {
  DensityProfileLayer layers[2];
};

// See AtmosphereParameter.ts for further details.
struct AtmosphereParameters {
  IrradianceSpectrum solar_irradiance;
  Angle sun_angular_radius;
  Length bottom_radius;
  Length top_radius;
  DensityProfile rayleigh_density;
  ScatteringSpectrum rayleigh_scattering;
  DensityProfile mie_density;
  ScatteringSpectrum mie_scattering;
  ScatteringSpectrum mie_extinction;
  Number mie_phase_function_g;
  DensityProfile absorption_density;
  ScatteringSpectrum absorption_extinction;
  DimensionlessSpectrum ground_albedo;
  Number mu_s_min;
};
`,Gs=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/functions.glsl

/**
 * Copyright (c) 2017 Eric Bruneton
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 *
 * Precomputed Atmospheric Scattering
 * Copyright (c) 2008 INRIA
 * All rights reserved.
 *
 * Redistribution and use in source and binary forms, with or without
 * modification, are permitted provided that the following conditions
 * are met:
 * 1. Redistributions of source code must retain the above copyright
 *    notice, this list of conditions and the following disclaimer.
 * 2. Redistributions in binary form must reproduce the above copyright
 *    notice, this list of conditions and the following disclaimer in the
 *    documentation and/or other materials provided with the distribution.
 * 3. Neither the name of the copyright holders nor the names of its
 *    contributors may be used to endorse or promote products derived from
 *    this software without specific prior written permission.
 *
 * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
 * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
 * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
 * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
 * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
 * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
 * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
 * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
 * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
 * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF
 * THE POSSIBILITY OF SUCH DAMAGE.
 */

#ifdef COMBINED_SCATTERING_TEXTURES
vec3 GetExtrapolatedSingleMieScattering(
    const AtmosphereParameters atmosphere, const vec4 scattering) {
  // Algebraically this can never be negative, but rounding errors can produce
  // that effect for sufficiently short view rays.
  // @shotamatsuda: Avoid division by infinitesimal values.
  // See https://github.com/takram-design-engineering/three-geospatial/issues/47
  if (scattering.r < 1e-5) {
    return vec3(0.0);
  }
  return scattering.rgb * scattering.a / scattering.r *
	    (atmosphere.rayleigh_scattering.r / atmosphere.mie_scattering.r) *
	    (atmosphere.mie_scattering / atmosphere.rayleigh_scattering);
}
#endif // COMBINED_SCATTERING_TEXTURES

IrradianceSpectrum GetCombinedScattering(
    const AtmosphereParameters atmosphere,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground,
    out IrradianceSpectrum single_mie_scattering) {
  vec4 uvwz = GetScatteringTextureUvwzFromRMuMuSNu(
      atmosphere, r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  Number tex_coord_x = uvwz.x * Number(SCATTERING_TEXTURE_NU_SIZE - 1);
  Number tex_x = floor(tex_coord_x);
  Number lerp = tex_coord_x - tex_x;
  vec3 uvw0 = vec3((tex_x + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  vec3 uvw1 = vec3((tex_x + 1.0 + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
#ifdef COMBINED_SCATTERING_TEXTURES
  vec4 combined_scattering =
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp;
  IrradianceSpectrum scattering = IrradianceSpectrum(combined_scattering);
  single_mie_scattering =
      GetExtrapolatedSingleMieScattering(atmosphere, combined_scattering);
#else // COMBINED_SCATTERING_TEXTURES
  IrradianceSpectrum scattering = IrradianceSpectrum(
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp);
  single_mie_scattering = IrradianceSpectrum(
      texture(single_mie_scattering_texture, uvw0) * (1.0 - lerp) +
      texture(single_mie_scattering_texture, uvw1) * lerp);
#endif // COMBINED_SCATTERING_TEXTURES
  return scattering;
}

// @shotamatsuda: Added for reading higher-order scattering texture.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
IrradianceSpectrum GetScattering(
    const AtmosphereParameters atmosphere,
    const ReducedScatteringTexture scattering_texture,
    const Length r, const Number mu, const Number mu_s, const Number nu,
    const bool ray_r_mu_intersects_ground) {
  vec4 uvwz = GetScatteringTextureUvwzFromRMuMuSNu(
      atmosphere, r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  Number tex_coord_x = uvwz.x * Number(SCATTERING_TEXTURE_NU_SIZE - 1);
  Number tex_x = floor(tex_coord_x);
  Number lerp = tex_coord_x - tex_x;
  vec3 uvw0 = vec3((tex_x + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  vec3 uvw1 = vec3((tex_x + 1.0 + uvwz.y) / Number(SCATTERING_TEXTURE_NU_SIZE),
      uvwz.z, uvwz.w);
  IrradianceSpectrum scattering = IrradianceSpectrum(
      texture(scattering_texture, uvw0) * (1.0 - lerp) +
      texture(scattering_texture, uvw1) * lerp);
  return scattering;
}
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE

RadianceSpectrum GetSkyRadiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    Position camera, const Direction view_ray, const Length shadow_length,
    const Direction sun_direction,
    out DimensionlessSpectrum transmittance) {
  // Compute the distance to the top atmosphere boundary along the view ray,
  // assuming the viewer is in space (or NaN if the view ray does not intersect
  // the atmosphere).
  Length r = length(camera);
  Length rmu = dot(camera, view_ray);
  // @shotamatsuda: Use SafeSqrt instead.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/26
  Length distance_to_top_atmosphere_boundary = -rmu -
      SafeSqrt(rmu * rmu - r * r +
          atmosphere.top_radius * atmosphere.top_radius);
  // If the viewer is in space and the view ray intersects the atmosphere, move
  // the viewer to the top atmosphere boundary (along the view ray):
  if (distance_to_top_atmosphere_boundary > 0.0 * m) {
    camera = camera + view_ray * distance_to_top_atmosphere_boundary;
    r = atmosphere.top_radius;
    rmu += distance_to_top_atmosphere_boundary;
  } else if (r > atmosphere.top_radius) {
    // If the view ray does not intersect the atmosphere, simply return 0.
    transmittance = DimensionlessSpectrum(1.0);
    return RadianceSpectrum(0.0 * watt_per_square_meter_per_sr_per_nm);
  }
  // Compute the r, mu, mu_s and nu parameters needed for the texture lookups.
  Number mu = rmu / r;
  Number mu_s = dot(camera, sun_direction) / r;
  Number nu = dot(view_ray, sun_direction);

  // @shotamatsuda: For rendering points below the bottom atmosphere.
  #ifdef GROUND
  bool ray_r_mu_intersects_ground = RayIntersectsGround(atmosphere, r, mu);
  #else // GROUND
  bool ray_r_mu_intersects_ground = false;
  #endif // GROUND

  transmittance = ray_r_mu_intersects_ground ? DimensionlessSpectrum(0.0) :
      GetTransmittanceToTopAtmosphereBoundary(
          atmosphere, transmittance_texture, r, mu);
  IrradianceSpectrum single_mie_scattering;
  IrradianceSpectrum scattering;
  if (shadow_length == 0.0 * m) {
    scattering = GetCombinedScattering(
        atmosphere, scattering_texture, single_mie_scattering_texture,
        r, mu, mu_s, nu, ray_r_mu_intersects_ground,
        single_mie_scattering);
  } else {
    // Case of light shafts (shadow_length is the total length noted l in our
    // paper): we omit the scattering between the camera and the point at
    // distance l, by implementing Eq. (18) of the paper (shadow_transmittance
    // is the T(x,x_s) term, scattering is the S|x_s=x+lv term).
    Length d = shadow_length;
    Length r_p =
        ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
    Number mu_p = (r * mu + d) / r_p;
    Number mu_s_p = (r * mu_s + d * nu) / r_p;

    scattering = GetCombinedScattering(
        atmosphere, scattering_texture, single_mie_scattering_texture,
        r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground,
        single_mie_scattering);
    DimensionlessSpectrum shadow_transmittance =
        GetTransmittance(atmosphere, transmittance_texture,
            r, mu, shadow_length, ray_r_mu_intersects_ground);
    // @shotamatsuda: Occlude only single Rayleigh scattering by the shadow.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    IrradianceSpectrum higher_order_scattering = GetScattering(
        atmosphere, higher_order_scattering_texture,
        r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground);
    IrradianceSpectrum single_scattering = scattering - higher_order_scattering;
    scattering = single_scattering * shadow_transmittance + higher_order_scattering;
#else // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    scattering = scattering * shadow_transmittance;
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
    single_mie_scattering = single_mie_scattering * shadow_transmittance;
  }
  return scattering * RayleighPhaseFunction(nu) + single_mie_scattering *
      MiePhaseFunction(atmosphere.mie_phase_function_g, nu);
}

// @shotamatsuda: Returns the point on the ray closest to the origin.
vec3 ClosestPointOnRay(const Position camera, const Position point) {
  Position ray = point - camera;
  Number t = clamp(-dot(camera, ray) / dot(ray, ray), 0.0, 1.0);
  return camera + t * ray;
}

vec2 RaySphereIntersections(
    const Position camera, const Direction direction, const Length radius) {
  float b = 2.0 * dot(direction, camera);
  float c = dot(camera, camera) - radius * radius;
  float discriminant = b * b - 4.0 * c;
  float Q = sqrt(discriminant);
  return vec2(-b - Q, -b + Q) * 0.5;
}

// @shotamatsuda: Clip the view ray at the bottom atmosphere boundary.
bool ClipAtBottomAtmosphere(
    const AtmosphereParameters atmosphere,
    const Direction view_ray, inout Position camera, inout Position point) {
  const Length eps = 0.0;
  Length bottom_radius = atmosphere.bottom_radius + eps;
  Length r_camera = length(camera);
  Length r_point = length(point);
  bool camera_below = r_camera < bottom_radius;
  bool point_below = r_point < bottom_radius;

  vec2 t = RaySphereIntersections(camera, view_ray, bottom_radius);
  Position intersection = camera + view_ray * (camera_below ? t.y : t.x);
  camera = camera_below ? intersection : camera;
  point = point_below ? intersection : point;

  return camera_below && point_below;
}

RadianceSpectrum GetSkyRadianceToPoint(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const ReducedScatteringTexture scattering_texture,
    const ReducedScatteringTexture single_mie_scattering_texture,
    Position camera, Position point, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  // @shotamatsuda: Avoid artifacts when the ray does not intersect the top
  // atmosphere boundary.
  if (length(ClosestPointOnRay(camera, point)) > atmosphere.top_radius) {
    transmittance = vec3(1.0);
    return vec3(0.0);
  }

  Direction view_ray = normalize(point - camera);
  if (ClipAtBottomAtmosphere(atmosphere, view_ray, camera, point)) {
    transmittance = vec3(1.0);
    return vec3(0.0);
  }

  // Compute the distance to the top atmosphere boundary along the view ray,
  // assuming the viewer is in space (or NaN if the view ray does not intersect
  // the atmosphere).
  Length r = length(camera);
  Length rmu = dot(camera, view_ray);
  // @shotamatsuda: Use SafeSqrt instead.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/26
  Length distance_to_top_atmosphere_boundary = -rmu -
      SafeSqrt(rmu * rmu - r * r +
          atmosphere.top_radius * atmosphere.top_radius);
  // If the viewer is in space and the view ray intersects the atmosphere, move
  // the viewer to the top atmosphere boundary (along the view ray):
  if (distance_to_top_atmosphere_boundary > 0.0 * m) {
    camera = camera + view_ray * distance_to_top_atmosphere_boundary;
    r = atmosphere.top_radius;
    rmu += distance_to_top_atmosphere_boundary;
  }

  // Compute the r, mu, mu_s and nu parameters for the first texture lookup.
  Number mu = rmu / r;
  Number mu_s = dot(camera, sun_direction) / r;
  Number nu = dot(view_ray, sun_direction);
  Length d = length(point - camera);
  bool ray_r_mu_intersects_ground = RayIntersectsGround(atmosphere, r, mu);

  // @shotamatsuda: Hack to avoid rendering artifacts near the horizon, due to
  // finite atmosphere texture resolution and finite floating point precision.
  // See: https://github.com/ebruneton/precomputed_atmospheric_scattering/pull/32
  if (!ray_r_mu_intersects_ground) {
    Number mu_horizon = -SafeSqrt(1.0 -
        (atmosphere.bottom_radius * atmosphere.bottom_radius) / (r * r));
    const Number eps = 0.004;
    mu = max(mu, mu_horizon + eps);
  }

  transmittance = GetTransmittance(atmosphere, transmittance_texture,
      r, mu, d, ray_r_mu_intersects_ground);

  IrradianceSpectrum single_mie_scattering;
  IrradianceSpectrum scattering = GetCombinedScattering(
      atmosphere, scattering_texture, single_mie_scattering_texture,
      r, mu, mu_s, nu, ray_r_mu_intersects_ground,
      single_mie_scattering);

  // Compute the r, mu, mu_s and nu parameters for the second texture lookup.
  // If shadow_length is not 0 (case of light shafts), we want to ignore the
  // scattering along the last shadow_length meters of the view ray, which we
  // do by subtracting shadow_length from d (this way scattering_p is equal to
  // the S|x_s=x_0-lv term in Eq. (17) of our paper).
  d = max(d - shadow_length, 0.0 * m);
  Length r_p = ClampRadius(atmosphere, sqrt(d * d + 2.0 * r * mu * d + r * r));
  Number mu_p = (r * mu + d) / r_p;
  Number mu_s_p = (r * mu_s + d * nu) / r_p;

  IrradianceSpectrum single_mie_scattering_p;
  IrradianceSpectrum scattering_p = GetCombinedScattering(
      atmosphere, scattering_texture, single_mie_scattering_texture,
      r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground,
      single_mie_scattering_p);

  // Combine the lookup results to get the scattering between camera and point.
  DimensionlessSpectrum shadow_transmittance = transmittance;
  if (shadow_length > 0.0 * m) {
    // This is the T(x,x_s) term in Eq. (17) of our paper, for light shafts.
    shadow_transmittance = GetTransmittance(atmosphere, transmittance_texture,
        r, mu, d, ray_r_mu_intersects_ground);
  }
  // @shotamatsuda: Occlude only single Rayleigh scattering by the shadow.
#ifdef HAS_HIGHER_ORDER_SCATTERING_TEXTURE
  IrradianceSpectrum higher_order_scattering = GetScattering(
      atmosphere, higher_order_scattering_texture,
      r, mu, mu_s, nu, ray_r_mu_intersects_ground);
  IrradianceSpectrum single_scattering = scattering - higher_order_scattering;
  IrradianceSpectrum higher_order_scattering_p = GetScattering(
      atmosphere, higher_order_scattering_texture,
      r_p, mu_p, mu_s_p, nu, ray_r_mu_intersects_ground);
  IrradianceSpectrum single_scattering_p =
      scattering_p - higher_order_scattering_p;
  scattering =
      single_scattering - shadow_transmittance * single_scattering_p +
      higher_order_scattering - transmittance * higher_order_scattering_p;
#else // HAS_HIGHER_ORDER_SCATTERING_TEXTURE
  scattering = scattering - shadow_transmittance * scattering_p;
#endif // HAS_HIGHER_ORDER_SCATTERING_TEXTURE

  single_mie_scattering =
      single_mie_scattering - shadow_transmittance * single_mie_scattering_p;
#ifdef COMBINED_SCATTERING_TEXTURES
  single_mie_scattering = GetExtrapolatedSingleMieScattering(
      atmosphere, vec4(scattering, single_mie_scattering.r));
#endif // COMBINED_SCATTERING_TEXTURES

  // Hack to avoid rendering artifacts when the sun is below the horizon.
  single_mie_scattering = single_mie_scattering *
      smoothstep(Number(0.0), Number(0.01), mu_s);

  return scattering * RayleighPhaseFunction(nu) + single_mie_scattering *
      MiePhaseFunction(atmosphere.mie_phase_function_g, nu);
}

IrradianceSpectrum GetSunAndSkyIrradiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const IrradianceTexture irradiance_texture,
    const Position point, const Direction normal, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  Length r = length(point);
  Number mu_s = dot(point, sun_direction) / r;

  // Indirect irradiance (approximated if the surface is not horizontal).
  sky_irradiance = GetIrradiance(atmosphere, irradiance_texture, r, mu_s) *
      (1.0 + dot(normal, point) / r) * 0.5;

  // Direct irradiance.
  return atmosphere.solar_irradiance *
      GetTransmittanceToSun(
          atmosphere, transmittance_texture, r, mu_s) *
      max(dot(normal, sun_direction), 0.0);
}

// @shotamatsuda: Added for the clouds.
IrradianceSpectrum GetSunAndSkyScalarIrradiance(
    const AtmosphereParameters atmosphere,
    const TransmittanceTexture transmittance_texture,
    const IrradianceTexture irradiance_texture,
    const Position point, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  Length r = length(point);
  Number mu_s = dot(point, sun_direction) / r;

  // Indirect irradiance. Integral over sphere yields 2π.
  sky_irradiance = GetIrradiance(atmosphere, irradiance_texture, r, mu_s) *
      2.0 * PI;

  // Direct irradiance. Omit the cosine term.
  return atmosphere.solar_irradiance *
      GetTransmittanceToSun(atmosphere, transmittance_texture, r, mu_s);
}

Luminance3 GetSolarLuminance() {
  return ATMOSPHERE.solar_irradiance /
      (PI * ATMOSPHERE.sun_angular_radius * ATMOSPHERE.sun_angular_radius) *
      SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Luminance3 GetSkyLuminance(
    const Position camera, Direction view_ray, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  return GetSkyRadiance(ATMOSPHERE, transmittance_texture,
      scattering_texture, single_mie_scattering_texture,
      camera, view_ray, shadow_length, sun_direction,
      transmittance) * SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Luminance3 GetSkyLuminanceToPoint(
    const Position camera, const Position point, const Length shadow_length,
    const Direction sun_direction, out DimensionlessSpectrum transmittance) {
  return GetSkyRadianceToPoint(ATMOSPHERE, transmittance_texture,
      scattering_texture, single_mie_scattering_texture,
      camera, point, shadow_length, sun_direction, transmittance) *
      SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

Illuminance3 GetSunAndSkyIlluminance(
    const Position p, const Direction normal, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  IrradianceSpectrum sun_irradiance = GetSunAndSkyIrradiance(
      ATMOSPHERE, transmittance_texture, irradiance_texture, p, normal,
      sun_direction, sky_irradiance);
  sky_irradiance *= SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return sun_irradiance * SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

// @shotamatsuda: Added for the clouds.
Illuminance3 GetSunAndSkyScalarIlluminance(
    const Position p, const Direction sun_direction,
    out IrradianceSpectrum sky_irradiance) {
  IrradianceSpectrum sun_irradiance = GetSunAndSkyScalarIrradiance(
      ATMOSPHERE, transmittance_texture, irradiance_texture, p,
      sun_direction, sky_irradiance);
  sky_irradiance *= SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return sun_irradiance * SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
}

#define GetSolarRadiance GetSolarLuminance
#define GetSkyRadiance GetSkyLuminance
#define GetSkyRadianceToPoint GetSkyLuminanceToPoint
#define GetSunAndSkyIrradiance GetSunAndSkyIlluminance
#define GetSunAndSkyScalarIrradiance GetSunAndSkyScalarIlluminance
`,$m=new x(.2126,.7152,.0722),Ym=["solarIrradiance","sunAngularRadius","bottomRadius","topRadius","rayleighDensity","rayleighScattering","mieDensity","mieScattering","mieExtinction","miePhaseFunctionG","absorptionDensity","absorptionExtinction","groundAlbedo","muSMin","skyRadianceToLuminance","sunRadianceToLuminance"];function qm(t,e){if(e!=null)for(const r of Ym){const i=e[r];i!=null&&(t[r]instanceof x?t[r].copy(i):t[r]=i)}}class Xt{constructor(e,r,i,n,s){this.width=e,this.expTerm=r,this.expScale=i,this.linearTerm=n,this.constantTerm=s}toUniform(){return new L({width:this.width,exp_term:this.expTerm,exp_scale:this.expScale,linear_term:this.linearTerm,constant_term:this.constantTerm})}}const ps=class{constructor(e){this.solarIrradiance=new x(1.474,1.8504,1.91198),this.sunAngularRadius=.004675,this.bottomRadius=636e4,this.topRadius=642e4,this.rayleighDensity=[new Xt(0,0,0,0,0),new Xt(0,1,-.125,0,0)],this.rayleighScattering=new x(.005802,.013558,.0331),this.mieDensity=[new Xt(0,0,0,0,0),new Xt(0,1,-.833333,0,0)],this.mieScattering=new x(.003996,.003996,.003996),this.mieExtinction=new x(.00444,.00444,.00444),this.miePhaseFunctionG=.8,this.absorptionDensity=[new Xt(25,0,0,1/15,-2/3),new Xt(0,0,0,-1/15,8/3)],this.absorptionExtinction=new x(65e-5,.001881,85e-6),this.groundAlbedo=new He().setScalar(.1),this.muSMin=Math.cos(ms(120)),this.sunRadianceToLuminance=new x(98242.786222,69954.398112,66475.012354),this.skyRadianceToLuminance=new x(114974.916437,71305.954816,65310.548555),this.sunRadianceToRelativeLuminance=new x,this.skyRadianceToRelativeLuminance=new x,qm(this,e);const r=$m.dot(this.sunRadianceToLuminance);this.sunRadianceToRelativeLuminance.copy(this.sunRadianceToLuminance).divideScalar(r),this.skyRadianceToRelativeLuminance.copy(this.skyRadianceToLuminance).divideScalar(r)}toUniform(){return new L({solar_irradiance:this.solarIrradiance,sun_angular_radius:this.sunAngularRadius,bottom_radius:this.bottomRadius*Fi,top_radius:this.topRadius*Fi,rayleigh_density:{layers:this.rayleighDensity.map(e=>e.toUniform().value)},rayleigh_scattering:this.rayleighScattering,mie_density:{layers:this.mieDensity.map(e=>e.toUniform().value)},mie_scattering:this.mieScattering,mie_extinction:this.mieExtinction,mie_phase_function_g:this.miePhaseFunctionG,absorption_density:{layers:this.absorptionDensity.map(e=>e.toUniform().value)},absorption_extinction:this.absorptionExtinction,ground_albedo:this.groundAlbedo,mu_s_min:this.muSMin})}};ps.DEFAULT=new ps;let tn=ps;const Km=`precision highp sampler2DArray;

#include "core/depth"
#include "core/math"
#include "core/packing"
#include "core/transform"
#ifdef HAS_SHADOW
#include "core/raySphereIntersection"
#include "core/cascadedShadowMaps"
#include "core/interleavedGradientNoise"
#include "core/vogelDisk"
#endif // HAS_SHADOW

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform sampler2D normalBuffer;

uniform mat4 projectionMatrix;
uniform mat4 viewMatrix;
uniform mat4 inverseProjectionMatrix;
uniform mat4 inverseViewMatrix;
uniform float bottomRadius;
uniform mat4 worldToECEFMatrix;
uniform float geometricErrorCorrectionAmount;
uniform vec3 sunDirection;
uniform float cosSunAngularRadius;
uniform vec3 moonDirection;
uniform float moonAngularRadius;
uniform float lunarRadianceScale;
uniform float albedoScale;

#include "sky"

#ifdef HAS_LIGHTING_MASK
uniform sampler2D lightingMaskBuffer;
#endif // HAS_LIGHTING_MASK

// prettier-ignore
#define LIGHTING_MASK_CHANNEL_ LIGHTING_MASK_CHANNEL

#ifdef HAS_OVERLAY
uniform sampler2D overlayBuffer;
#endif // HAS_OVERLAY

#ifdef HAS_SHADOW
uniform sampler2DArray shadowBuffer;
uniform vec2 shadowIntervals[SHADOW_CASCADE_COUNT];
uniform mat4 shadowMatrices[SHADOW_CASCADE_COUNT];
uniform mat4 inverseShadowMatrices[SHADOW_CASCADE_COUNT];
uniform float shadowFar;
uniform float shadowTopHeight;
uniform float shadowRadius;
uniform sampler3D stbnTexture;
uniform int frame;
#endif // HAS_SHADOW

#ifdef HAS_SHADOW_LENGTH
uniform sampler2D shadowLengthBuffer;
#endif // HAS_SHADOW_LENGTH

varying vec3 vCameraPosition;
varying vec3 vRayDirection;
varying vec3 vGeometryAltitudeCorrection;
varying vec3 vEllipsoidRadiiSquared;

vec3 readNormal(const vec2 uv, out bool degenerate) {
  vec3 normal = texture(normalBuffer, uv).xyz;
  degenerate = normal == vec3(0.0);
  #ifdef OCT_ENCODED_NORMAL
  return unpackVec2ToNormal(normal.xy);
  #else // OCT_ENCODED_NORMAL
  return 2.0 * normal - 1.0;
  #endif // OCT_ENCODED_NORMAL
}

void correctGeometricError(inout vec3 positionECEF, inout vec3 normalECEF) {
  // TODO: The error is pronounced at the edge of the ellipsoid due to the
  // large difference between the sphere position and the unprojected position
  // at the current fragment. Calculating the sphere position from the fragment
  // UV may resolve this.

  // Correct way is slerp, but this will be small-angle interpolation anyways.
  vec3 sphereNormal = normalize(positionECEF / vEllipsoidRadiiSquared);
  vec3 spherePosition = ATMOSPHERE.bottom_radius * sphereNormal;
  normalECEF = mix(normalECEF, sphereNormal, geometricErrorCorrectionAmount);
  positionECEF = mix(positionECEF, spherePosition, geometricErrorCorrectionAmount);
}

#if defined(SUN_LIGHT) || defined(SKY_LIGHT)

vec3 getSunSkyIrradiance(
  const vec3 positionECEF,
  const vec3 normal,
  const vec3 inputColor,
  const float sunTransmittance
) {
  // Assume lambertian BRDF. If both SUN_LIGHT and SKY_LIGHT are not defined,
  // regard the inputColor as radiance at the texel.
  vec3 diffuse = inputColor * albedoScale * RECIPROCAL_PI;
  vec3 skyIrradiance;
  vec3 sunIrradiance = GetSunAndSkyIrradiance(positionECEF, normal, sunDirection, skyIrradiance);

  #ifdef HAS_SHADOW
  sunIrradiance *= sunTransmittance;
  #endif // HAS_SHADOW

  #if defined(SUN_LIGHT) && defined(SKY_LIGHT)
  return diffuse * (sunIrradiance + skyIrradiance);
  #elif defined(SUN_LIGHT)
  return diffuse * sunIrradiance;
  #elif defined(SKY_LIGHT)
  return diffuse * skyIrradiance;
  #endif // defined(SUN_LIGHT) && defined(SKY_LIGHT)
}

#endif // defined(SUN_LIGHT) || defined(SKY_LIGHT)

#if defined(TRANSMITTANCE) || defined(INSCATTER)

void applyTransmittanceInscatter(const vec3 positionECEF, float shadowLength, inout vec3 radiance) {
  vec3 transmittance;
  vec3 inscatter = GetSkyRadianceToPoint(
    vCameraPosition,
    positionECEF,
    shadowLength,
    sunDirection,
    transmittance
  );
  #ifdef TRANSMITTANCE
  radiance = radiance * transmittance;
  #endif // TRANSMITTANCE
  #ifdef INSCATTER
  radiance = radiance + inscatter;
  #endif // INSCATTER
}

#endif // defined(TRANSMITTANCE) || defined(INSCATTER)

#ifdef HAS_SHADOW

float getSTBN() {
  ivec3 size = textureSize(stbnTexture, 0);
  vec3 scale = 1.0 / vec3(size);
  return texture(stbnTexture, vec3(gl_FragCoord.xy, float(frame % size.z)) * scale).r;
}

vec2 getShadowUv(const vec3 worldPosition, const int cascadeIndex) {
  vec4 clip = shadowMatrices[cascadeIndex] * vec4(worldPosition, 1.0);
  clip /= clip.w;
  return clip.xy * 0.5 + 0.5;
}

float getDistanceToShadowTop(const vec3 positionECEF) {
  // Distance to the top of the shadows along the sun direction, which matches
  // the ray origin of BSM.
  return raySphereSecondIntersection(
    positionECEF / METER_TO_LENGTH_UNIT, // TODO: Make units consistent
    sunDirection,
    vec3(0.0),
    bottomRadius + shadowTopHeight
  );
}

float readShadowOpticalDepth(const vec2 uv, const float distanceToTop, const int cascadeIndex) {
  // r: frontDepth, g: meanExtinction, b: maxOpticalDepth, a: maxOpticalDepthTail
  vec4 shadow = texture(shadowBuffer, vec3(uv, float(cascadeIndex)));
  // Omit adding maxOpticalDepthTail to avoid pronounced aliasing. Ground
  // shadow will be attenuated by inscatter anyways.
  return min(shadow.b, shadow.g * max(0.0, distanceToTop - shadow.r));
}

float sampleShadowOpticalDepthPCF(
  const vec3 worldPosition,
  const float distanceToTop,
  const float radius,
  const int cascadeIndex
) {
  vec2 uv = getShadowUv(worldPosition, cascadeIndex);
  if (uv.x < 0.0 || uv.x > 1.0 || uv.y < 0.0 || uv.y > 1.0) {
    return 0.0;
  }

  vec2 texelSize = vec2(1.0) / vec2(textureSize(shadowBuffer, 0).xy);
  float sum = 0.0;
  vec2 offset;
  #pragma unroll_loop_start
  for (int i = 0; i < 16; ++i) {
    #if UNROLLED_LOOP_INDEX < SHADOW_SAMPLE_COUNT
    offset = vogelDisk(
      UNROLLED_LOOP_INDEX,
      SHADOW_SAMPLE_COUNT,
      interleavedGradientNoise(gl_FragCoord.xy) * PI2
    );
    sum += readShadowOpticalDepth(uv + offset * radius * texelSize, distanceToTop, cascadeIndex);
    #endif // UNROLLED_LOOP_INDEX < SHADOW_SAMPLE_COUNT
  }
  #pragma unroll_loop_end
  return sum / float(SHADOW_SAMPLE_COUNT);
}

float sampleShadowOpticalDepth(
  const vec3 worldPosition,
  const vec3 positionECEF,
  const float radius,
  const float jitter
) {
  float distanceToTop = getDistanceToShadowTop(positionECEF);
  if (distanceToTop <= 0.0) {
    return 0.0;
  }
  int cascadeIndex = getFadedCascadeIndex(
    viewMatrix,
    worldPosition,
    shadowIntervals,
    cameraNear,
    shadowFar,
    jitter
  );
  return cascadeIndex >= 0
    ? sampleShadowOpticalDepthPCF(worldPosition, distanceToTop, radius, cascadeIndex)
    : 0.0;
}

float getShadowRadius(const vec3 worldPosition) {
  vec4 clip = shadowMatrices[0] * vec4(worldPosition, 1.0);
  clip /= clip.w;

  // Offset by 1px in each direction in shadow's clip coordinates.
  vec2 shadowSize = vec2(textureSize(shadowBuffer, 0));
  vec3 offset = vec3(2.0 / shadowSize, 0.0);
  vec4 clipX = clip + offset.xzzz;
  vec4 clipY = clip + offset.zyzz;

  // Convert back to world space.
  vec4 worldX = inverseShadowMatrices[0] * clipX;
  vec4 worldY = inverseShadowMatrices[0] * clipY;

  // Project into the main camera's clip space.
  mat4 viewProjectionMatrix = projectionMatrix * viewMatrix;
  vec4 projected = viewProjectionMatrix * vec4(worldPosition, 1.0);
  vec4 projectedX = viewProjectionMatrix * worldX;
  vec4 projectedY = viewProjectionMatrix * worldY;
  projected /= projected.w;
  projectedX /= projectedX.w;
  projectedY /= projectedY.w;

  // Take the mean of pixel sizes.
  vec2 center = (projected.xy * 0.5 + 0.5) * resolution;
  vec2 offsetX = (projectedX.xy * 0.5 + 0.5) * resolution;
  vec2 offsetY = (projectedY.xy * 0.5 + 0.5) * resolution;
  float size = max(length(offsetX - center), length(offsetY - center));

  return remapClamped(size, 10.0, 50.0, 0.0, shadowRadius);
}

#endif // HAS_SHADOW

void mainImage(const vec4 inputColor, const vec2 uv, out vec4 outputColor) {
  #if defined(HAS_LIGHTING_MASK) && defined(DEBUG_SHOW_LIGHTING_MASK)
  outputColor.rgb = vec3(texture(lightingMaskBuffer, uv).LIGHTING_MASK_CHANNEL_);
  outputColor.a = 1.0;
  return;
  #endif // defined(HAS_LIGHTING_MASK) && defined(DEBUG_SHOW_LIGHTING_MASK)

  float shadowLength = 0.0;
  #ifdef HAS_SHADOW_LENGTH
  shadowLength = texture(shadowLengthBuffer, uv).r;
  #endif // HAS_SHADOW_LENGTH

  #ifdef HAS_OVERLAY
  vec4 overlay = texture(overlayBuffer, uv);
  if (overlay.a == 1.0) {
    outputColor = overlay;
    return;
  }
  #endif // HAS_OVERLAY

  vec3 rayDirection = normalize(vRayDirection);
  vec3 dRDdx = dFdx(rayDirection);
  vec3 dRDdy = dFdy(rayDirection);
  float fragmentAngle = length(dRDdx + dRDdy) / length(rayDirection);

  float depth = readDepthValue(depthBuffer, uv);
  if (depth >= 1.0 - 1e-8) {
    #ifdef SKY
    outputColor.rgb = getSkyRadiance(
      vCameraPosition,
      rayDirection,
      shadowLength,
      sunDirection,
      moonDirection,
      moonAngularRadius,
      lunarRadianceScale,
      fragmentAngle
    );
    outputColor.a = 1.0;
    #else // SKY
    outputColor = inputColor;
    #endif // SKY

    #ifdef HAS_OVERLAY
    outputColor.rgb = outputColor.rgb * (1.0 - overlay.a) + overlay.rgb;
    #endif // HAS_OVERLAY
    return;
  }
  depth = reverseLogDepth(depth, cameraNear, cameraFar);

  // Reconstruct position and normal in world space.
  vec3 viewPosition = screenToView(
    uv,
    depth,
    getViewZ(depth),
    projectionMatrix,
    inverseProjectionMatrix
  );
  vec3 worldPosition = (inverseViewMatrix * vec4(viewPosition, 1.0)).xyz;
  vec3 positionECEF = (worldToECEFMatrix * vec4(worldPosition, 1.0)).xyz;
  positionECEF = positionECEF * METER_TO_LENGTH_UNIT + vGeometryAltitudeCorrection;

  vec3 viewNormal;
  bool degenerateNormal = false;
  #ifdef RECONSTRUCT_NORMAL
  vec3 dVPdx = dFdx(viewPosition);
  vec3 dVPdy = dFdy(viewPosition);
  viewNormal = normalize(cross(dVPdx, dVPdy));
  #elif defined(HAS_NORMALS)
  viewNormal = readNormal(uv, degenerateNormal);
  #endif // defined(HAS_NORMALS)

  #if defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)
  vec3 worldNormal = (inverseViewMatrix * vec4(viewNormal, 0.0)).xyz;
  vec3 normalECEF = (worldToECEFMatrix * vec4(worldNormal, 0.0)).xyz;
  #else // defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)
  vec3 normalECEF = normalize(positionECEF);
  #endif // defined(RECONSTRUCT_NORMAL) || defined(HAS_NORMALS)

  #ifdef CORRECT_GEOMETRIC_ERROR
  correctGeometricError(positionECEF, normalECEF);
  #endif // CORRECT_GEOMETRIC_ERROR

  #ifdef HAS_SHADOW
  float stbn = getSTBN();
  float radius = getShadowRadius(worldPosition);
  float opticalDepth = sampleShadowOpticalDepth(worldPosition, positionECEF, radius, stbn);
  float sunTransmittance = exp(-opticalDepth);
  #else // HAS_SHADOW
  float sunTransmittance = 1.0;
  #endif // HAS_SHADOW

  vec3 radiance;
  #if defined(SUN_LIGHT) || defined(SKY_LIGHT)
  // WORKAROUND: When both post-process lighting and sky options are enabled,
  // stars have degenerate normals. We use this to disable irradiance, which is
  // irrelevant for them.
  if (!degenerateNormal) {
    radiance = getSunSkyIrradiance(positionECEF, normalECEF, inputColor.rgb, sunTransmittance);
  } else {
    radiance = inputColor.rgb;
  }
  #ifdef HAS_LIGHTING_MASK
  float lightingMask = texture(lightingMaskBuffer, uv).LIGHTING_MASK_CHANNEL_;
  radiance = mix(inputColor.rgb, radiance, lightingMask);
  #endif // HAS_LIGHTING_MASK
  #else // defined(SUN_LIGHT) || defined(SKY_LIGHT)
  radiance = inputColor.rgb;
  #endif // defined(SUN_LIGHT) || defined(SKY_LIGHT)

  #if defined(TRANSMITTANCE) || defined(INSCATTER)
  applyTransmittanceInscatter(positionECEF, shadowLength, radiance);
  #endif // defined(TRANSMITTANCE) || defined(INSCATTER)

  outputColor = vec4(radiance, inputColor.a);

  #ifdef HAS_OVERLAY
  outputColor.rgb = outputColor.rgb * (1.0 - overlay.a) + overlay.rgb;
  #endif // HAS_OVERLAY
}
`,Xm=`uniform mat4 inverseViewMatrix;
uniform mat4 inverseProjectionMatrix;
uniform vec3 cameraPosition;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;
uniform float geometricErrorCorrectionAmount;
uniform vec3 ellipsoidRadii;

varying vec3 vCameraPosition;
varying vec3 vRayDirection;
varying vec3 vGeometryAltitudeCorrection;
varying vec3 vEllipsoidRadiiSquared;

void getCameraRay(out vec3 origin, out vec3 direction) {
  bool isPerspective = inverseProjectionMatrix[2][3] != 0.0; // 4th entry in the 3rd column

  if (isPerspective) {
    // Calculate the camera ray for a perspective camera.
    vec4 viewPosition = inverseProjectionMatrix * vec4(position, 1.0);
    vec4 worldDirection = inverseViewMatrix * vec4(viewPosition.xyz, 0.0);
    origin = cameraPosition;
    direction = worldDirection.xyz;
  } else {
    // Unprojected points to calculate direction.
    vec4 nearPoint = inverseProjectionMatrix * vec4(position.xy, -1.0, 1.0);
    vec4 farPoint = inverseProjectionMatrix * vec4(position.xy, -0.9, 1.0);
    nearPoint /= nearPoint.w;
    farPoint /= farPoint.w;

    // Calculate world values.
    vec4 worldDirection = inverseViewMatrix * vec4(farPoint.xyz - nearPoint.xyz, 0.0);
    vec4 worldOrigin = inverseViewMatrix * nearPoint;

    // Outputs
    direction = worldDirection.xyz;
    origin = worldOrigin.xyz;
  }
}

void mainSupport() {
  vec3 direction, origin;
  getCameraRay(origin, direction);

  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(origin, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(direction, 0.0)).xyz;

  vGeometryAltitudeCorrection = altitudeCorrection * METER_TO_LENGTH_UNIT;
  // Gradually turn off the altitude correction on geometries as the geometric
  // error correction takes effect, because that on the ideal sphere will be
  // over corrected.
  // See: https://github.com/takram-design-engineering/three-geospatial/pull/23#issuecomment-2542914656
  #ifdef CORRECT_GEOMETRIC_ERROR
  vGeometryAltitudeCorrection *= 1.0 - geometricErrorCorrectionAmount;
  #endif // CORRECT_GEOMETRIC_ERROR

  vec3 radii = ellipsoidRadii * METER_TO_LENGTH_UNIT;
  vEllipsoidRadiiSquared = radii * radii;
}
`,Xc=`vec3 getLunarRadiance(const float moonAngularRadius) {
  // Not a physical number but the order of 10^-6 relative to the sun may fit.
  vec3 radiance =
    ATMOSPHERE.solar_irradiance *
    0.000002 /
    (PI * moonAngularRadius * moonAngularRadius) *
    SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
  return radiance;
}

float intersectSphere(const vec3 ray, const vec3 point, const float radius) {
  vec3 P = -point;
  float PoR = dot(P, ray);
  float D = dot(P, P) - radius * radius;
  return -PoR - sqrt(PoR * PoR - D);
}

float orenNayarDiffuse(const vec3 L, const vec3 V, const vec3 N) {
  float NoL = dot(N, L);
  float NoV = dot(N, V);
  float s = dot(L, V) - NoL * NoV;
  float t = mix(1.0, max(NoL, NoV), step(0.0, s));
  return max(0.0, NoL) * (0.62406015 + 0.41284404 * s / t);
}

vec3 getSkyRadiance(
  const vec3 cameraPosition,
  const vec3 rayDirection,
  const float shadowLength,
  const vec3 sunDirection,
  const vec3 moonDirection,
  const float moonAngularRadius,
  const float lunarRadianceScale,
  const float fragmentAngle
) {
  vec3 transmittance;
  vec3 radiance = GetSkyRadiance(
    cameraPosition,
    rayDirection,
    shadowLength,
    sunDirection,
    transmittance
  );

  // Rendering celestial objects without perspective doesn't make sense.
  #ifdef PERSPECTIVE_CAMERA

  #ifdef SUN
  float viewDotSun = dot(rayDirection, sunDirection);
  if (viewDotSun > cosSunAngularRadius) {
    float angle = acos(clamp(viewDotSun, -1.0, 1.0));
    float antialias = smoothstep(
      ATMOSPHERE.sun_angular_radius,
      ATMOSPHERE.sun_angular_radius - fragmentAngle,
      angle
    );
    radiance += transmittance * GetSolarRadiance() * antialias;
  }
  #endif // SUN

  #ifdef MOON
  float intersection = intersectSphere(rayDirection, moonDirection, moonAngularRadius);
  if (intersection > 0.0) {
    vec3 normal = normalize(moonDirection - rayDirection * intersection);
    float diffuse = orenNayarDiffuse(-sunDirection, rayDirection, normal);
    float viewDotMoon = dot(rayDirection, moonDirection);
    float angle = acos(clamp(viewDotMoon, -1.0, 1.0));
    float antialias = smoothstep(moonAngularRadius, moonAngularRadius - fragmentAngle, angle);
    radiance +=
      transmittance *
      getLunarRadiance(moonAngularRadius) *
      lunarRadianceScale *
      diffuse *
      antialias;
  }
  #endif // MOON

  #endif // PERSPECTIVE_CAMERA

  return radiance;
}
`;var Zm=Object.defineProperty,ke=(t,e,r,i)=>{for(var n=void 0,s=t.length-1,o;s>=0;s--)(o=t[s])&&(n=o(e,r,n)||n);return n&&Zm(e,r,n),n};const Qm=new x,Jm=new x,ep=new Rc,tp={blendFunction:ne.NORMAL,octEncodedNormal:!1,reconstructNormal:!1,ellipsoid:dt.WGS84,correctAltitude:!0,correctGeometricError:!0,sunLight:!1,skyLight:!1,transmittance:!0,inscatter:!0,albedoScale:1,sky:!1,sun:!0,moon:!0,moonAngularRadius:.0045,lunarRadianceScale:1,ground:!0};class Ge extends fh{constructor(e=new Ui,r,i=tn.DEFAULT){const{blendFunction:n,normalBuffer:s=null,octEncodedNormal:o,reconstructNormal:a,irradianceTexture:c=null,scatteringTexture:l=null,transmittanceTexture:u=null,singleMieScatteringTexture:d=null,higherOrderScatteringTexture:m=null,ellipsoid:f,correctAltitude:g,correctGeometricError:p,sunDirection:v,sunLight:S,skyLight:_,transmittance:M,inscatter:D,albedoScale:C,sky:R,sun:I,moon:F,moonDirection:b,moonAngularRadius:P,lunarRadianceScale:$,ground:V}={...tp,...r};super("AerialPerspectiveEffect",bm(Ki(Km,{core:{depth:Lm,packing:Hm,math:Bm,transform:Um,raySphereIntersection:Kc,cascadedShadowMaps:Om,interleavedGradientNoise:Fm,vogelDisk:km},bruneton:{common:Us,definitions:ks,runtime:Gs},sky:Xc})),{blendFunction:n,vertexShader:Xm,attributes:Ec.DEPTH,uniforms:new Map(Object.entries({normalBuffer:new L(s),projectionMatrix:new L(new re),viewMatrix:new L(new re),inverseProjectionMatrix:new L(new re),inverseViewMatrix:new L(new re),cameraPosition:new L(new x),bottomRadius:new L(i.bottomRadius),ellipsoidRadii:new L(new x),worldToECEFMatrix:new L(new re),altitudeCorrection:new L(new x),geometricErrorCorrectionAmount:new L(0),sunDirection:new L((v==null?void 0:v.clone())??new x),cosSunAngularRadius:new L(i.sunAngularRadius),albedoScale:new L(C),moonDirection:new L((b==null?void 0:b.clone())??new x),moonAngularRadius:new L(P),lunarRadianceScale:new L($),overlayBuffer:new L(null),shadowBuffer:new L(null),shadowMapSize:new L(new Mt),shadowIntervals:new L([]),shadowMatrices:new L([]),inverseShadowMatrices:new L([]),shadowFar:new L(0),shadowTopHeight:new L(0),shadowRadius:new L(3),stbnTexture:new L(null),frame:new L(0),shadowLengthBuffer:new L(null),lightingMaskBuffer:new L(null),ATMOSPHERE:i.toUniform(),SUN_SPECTRAL_RADIANCE_TO_LUMINANCE:new L(i.sunRadianceToRelativeLuminance),SKY_SPECTRAL_RADIANCE_TO_LUMINANCE:new L(i.skyRadianceToRelativeLuminance),irradiance_texture:new L(c),scattering_texture:new L(l),transmittance_texture:new L(u),single_mie_scattering_texture:new L(null),higher_order_scattering_texture:new L(null)})),defines:new Map([["TRANSMITTANCE_TEXTURE_WIDTH",Qi.toFixed(0)],["TRANSMITTANCE_TEXTURE_HEIGHT",Ji.toFixed(0)],["SCATTERING_TEXTURE_R_SIZE",Ls.toFixed(0)],["SCATTERING_TEXTURE_MU_SIZE",Fs.toFixed(0)],["SCATTERING_TEXTURE_MU_S_SIZE",Bs.toFixed(0)],["SCATTERING_TEXTURE_NU_SIZE",Hs.toFixed(0)],["IRRADIANCE_TEXTURE_WIDTH",Xi.toFixed(0)],["IRRADIANCE_TEXTURE_HEIGHT",Zi.toFixed(0)],["METER_TO_LENGTH_UNIT",Fi.toFixed(7)]])}),this.camera=e,this.atmosphere=i,this.overlay=null,this.shadow=null,this.shadowLength=null,this.lightingMask=null,this.hasNormals=!1,this.combinedScatteringTextures=!1,this.hasHigherOrderScatteringTexture=!1,this.shadowSampleCount=8,this.octEncodedNormal=o,this.reconstructNormal=a,this.singleMieScatteringTexture=d,this.higherOrderScatteringTexture=m,this.ellipsoid=f,this.correctAltitude=g,this.correctGeometricError=p,this.sunLight=S,this.skyLight=_,this.transmittance=M,this.inscatter=D,this.sky=R,this.sun=I,this.moon=F,this.ground=V}get mainCamera(){return this.camera}set mainCamera(e){this.camera=e}copyCameraSettings(e){const{projectionMatrix:r,matrixWorldInverse:i,projectionMatrixInverse:n,matrixWorld:s}=e,o=this.uniforms;o.get("projectionMatrix").value.copy(r),o.get("viewMatrix").value.copy(i),o.get("inverseProjectionMatrix").value.copy(n),o.get("inverseViewMatrix").value.copy(s);const a=e.getWorldPosition(o.get("cameraPosition").value),c=o.get("worldToECEFMatrix").value,l=Qm.copy(a).applyMatrix4(c);try{const d=ep.setFromECEF(l).height,m=Jm.set(0,this.ellipsoid.maximumRadius,-Math.max(0,d)).applyMatrix4(r);o.get("geometricErrorCorrectionAmount").value=Sm(vm(m.y,41.5,13.8,0,1))}catch{return}const u=o.get("altitudeCorrection");this.correctAltitude?en(l,this.atmosphere.bottomRadius,this.ellipsoid,u.value):u.value.setScalar(0)}updateOverlay(){let e=!1;const{uniforms:r,defines:i,overlay:n}=this,s=i.has("HAS_OVERLAY"),o=n!=null;return o!==s&&(o?i.set("HAS_OVERLAY","1"):(i.delete("HAS_OVERLAY"),r.get("overlayBuffer").value=null),e=!0),o&&(r.get("overlayBuffer").value=n.map),e}updateShadow(){let e=!1;const{uniforms:r,defines:i,shadow:n}=this,s=i.has("HAS_SHADOW"),o=n!=null;if(o!==s&&(o?i.set("HAS_SHADOW","1"):(i.delete("HAS_SHADOW"),r.get("shadowBuffer").value=null),e=!0),o){const a=i.get("SHADOW_CASCADE_COUNT"),c=`${n.cascadeCount}`;a!==c&&(i.set("SHADOW_CASCADE_COUNT",n.cascadeCount.toFixed(0)),e=!0),r.get("shadowBuffer").value=n.map,r.get("shadowMapSize").value=n.mapSize,r.get("shadowIntervals").value=n.intervals,r.get("shadowMatrices").value=n.matrices,r.get("inverseShadowMatrices").value=n.inverseMatrices,r.get("shadowFar").value=n.far,r.get("shadowTopHeight").value=n.topHeight}return e}updateShadowLength(){let e=!1;const{uniforms:r,defines:i,shadowLength:n}=this,s=i.has("HAS_SHADOW_LENGTH"),o=n!=null;return o!==s&&(o?i.set("HAS_SHADOW_LENGTH","1"):(i.delete("HAS_SHADOW_LENGTH"),r.get("shadowLengthBuffer").value=null),e=!0),o&&(r.get("shadowLengthBuffer").value=n.map),e}updateLightingMask(){let e=!1;const{uniforms:r,defines:i,lightingMask:n}=this,s=i.has("HAS_LIGHTING_MASK"),o=n!=null;if(o!==s&&(o?i.set("HAS_LIGHTING_MASK","1"):(i.delete("HAS_LIGHTING_MASK"),r.get("lightingMaskBuffer").value=null),e=!0),o){r.get("lightingMaskBuffer").value=n.map;const a=i.get("LIGHTING_MASK_CHANNEL"),c=n.channel;c!==a&&(/^[rgba]$/.test(c)?(i.set("LIGHTING_MASK_CHANNEL",c),e=!0):console.error(`Expression validation failed: ${c}`))}return e}update(e,r,i){this.copyCameraSettings(this.camera);let n=!1;n||(n=this.updateOverlay()),n||(n=this.updateShadow()),n||(n=this.updateShadowLength()),n||(n=this.updateLightingMask()),n&&this.setChanged(),++this.uniforms.get("frame").value}get normalBuffer(){return this.uniforms.get("normalBuffer").value}set normalBuffer(e){this.uniforms.get("normalBuffer").value=e,this.hasNormals=e!=null}get irradianceTexture(){return this.uniforms.get("irradiance_texture").value}set irradianceTexture(e){this.uniforms.get("irradiance_texture").value=e}get scatteringTexture(){return this.uniforms.get("scattering_texture").value}set scatteringTexture(e){this.uniforms.get("scattering_texture").value=e}get transmittanceTexture(){return this.uniforms.get("transmittance_texture").value}set transmittanceTexture(e){this.uniforms.get("transmittance_texture").value=e}get singleMieScatteringTexture(){return this.uniforms.get("single_mie_scattering_texture").value}set singleMieScatteringTexture(e){this.uniforms.get("single_mie_scattering_texture").value=e,this.combinedScatteringTextures=e==null}get higherOrderScatteringTexture(){return this.uniforms.get("higher_order_scattering_texture").value}set higherOrderScatteringTexture(e){this.uniforms.get("higher_order_scattering_texture").value=e,this.hasHigherOrderScatteringTexture=e!=null}get ellipsoid(){return this._ellipsoid}set ellipsoid(e){this._ellipsoid=e,this.uniforms.get("ellipsoidRadii").value.copy(e.radii)}get worldToECEFMatrix(){return this.uniforms.get("worldToECEFMatrix").value}get sunDirection(){return this.uniforms.get("sunDirection").value}get sunAngularRadius(){return this.uniforms.get("ATMOSPHERE").value.sun_angular_radius}set sunAngularRadius(e){this.uniforms.get("ATMOSPHERE").value.sun_angular_radius=e,this.uniforms.get("cosSunAngularRadius").value=Math.cos(e)}get albedoScale(){return this.uniforms.get("albedoScale").value}set albedoScale(e){this.uniforms.get("albedoScale").value=e}get moonDirection(){return this.uniforms.get("moonDirection").value}get moonAngularRadius(){return this.uniforms.get("moonAngularRadius").value}set moonAngularRadius(e){this.uniforms.get("moonAngularRadius").value=e}get lunarRadianceScale(){return this.uniforms.get("lunarRadianceScale").value}set lunarRadianceScale(e){this.uniforms.get("lunarRadianceScale").value=e}get stbnTexture(){return this.uniforms.get("stbnTexture").value}set stbnTexture(e){this.uniforms.get("stbnTexture").value=e}get shadowRadius(){return this.uniforms.get("shadowRadius").value}set shadowRadius(e){this.uniforms.get("shadowRadius").value=e}}ke([Re("OCT_ENCODED_NORMAL")],Ge.prototype,"octEncodedNormal");ke([Re("RECONSTRUCT_NORMAL")],Ge.prototype,"reconstructNormal");ke([Re("HAS_NORMALS")],Ge.prototype,"hasNormals");ke([Re("COMBINED_SCATTERING_TEXTURES")],Ge.prototype,"combinedScatteringTextures");ke([Re("HAS_HIGHER_ORDER_SCATTERING_TEXTURE")],Ge.prototype,"hasHigherOrderScatteringTexture");ke([Re("CORRECT_GEOMETRIC_ERROR")],Ge.prototype,"correctGeometricError");ke([Re("SUN_LIGHT")],Ge.prototype,"sunLight");ke([Re("SKY_LIGHT")],Ge.prototype,"skyLight");ke([Re("TRANSMITTANCE")],Ge.prototype,"transmittance");ke([Re("INSCATTER")],Ge.prototype,"inscatter");ke([Re("SKY")],Ge.prototype,"sky");ke([Re("SUN")],Ge.prototype,"sun");ke([Re("MOON")],Ge.prototype,"moon");ke([Re("GROUND")],Ge.prototype,"ground");ke([ym("SHADOW_SAMPLE_COUNT",{min:1,max:16})],Ge.prototype,"shadowSampleCount");var rp=Object.defineProperty,Zc=(t,e,r,i)=>{for(var n=void 0,s=t.length-1,o;s>=0;s--)(o=t[s])&&(n=o(e,r,n)||n);return n&&rp(e,r,n),n};const ip=new x;function np(t,e){let r="",i="";for(let n=1;n<e;++n)r+=`layout(location = ${n}) out float renderTarget${n};
`,i+=`renderTarget${n} = 0.0;
`;return t.replace("#include <mrt_layout>",r).replace("#include <mrt_output>",i)}const zs={ellipsoid:dt.WGS84,correctAltitude:!0,renderTargetCount:1};class rn extends zl{constructor(e,r=tn.DEFAULT){const{irradianceTexture:i=null,scatteringTexture:n=null,transmittanceTexture:s=null,singleMieScatteringTexture:o=null,higherOrderScatteringTexture:a=null,ellipsoid:c,correctAltitude:l,sunDirection:u,sunAngularRadius:d,renderTargetCount:m,...f}={...zs,...e};super({toneMapped:!1,depthWrite:!1,depthTest:!1,...f,uniforms:{cameraPosition:new L(new x),worldToECEFMatrix:new L(new re),altitudeCorrection:new L(new x),sunDirection:new L((u==null?void 0:u.clone())??new x),cosSunAngularRadius:new L(r.sunAngularRadius),ATMOSPHERE:r.toUniform(),SUN_SPECTRAL_RADIANCE_TO_LUMINANCE:new L(r.sunRadianceToRelativeLuminance),SKY_SPECTRAL_RADIANCE_TO_LUMINANCE:new L(r.skyRadianceToRelativeLuminance),irradiance_texture:new L(i),scattering_texture:new L(n),transmittance_texture:new L(s),single_mie_scattering_texture:new L(null),higher_order_scattering_texture:new L(null),...f.uniforms},defines:{PI:`${Math.PI}`,TRANSMITTANCE_TEXTURE_WIDTH:Qi.toFixed(0),TRANSMITTANCE_TEXTURE_HEIGHT:Ji.toFixed(0),SCATTERING_TEXTURE_R_SIZE:Ls.toFixed(0),SCATTERING_TEXTURE_MU_SIZE:Fs.toFixed(0),SCATTERING_TEXTURE_MU_S_SIZE:Bs.toFixed(0),SCATTERING_TEXTURE_NU_SIZE:Hs.toFixed(0),IRRADIANCE_TEXTURE_WIDTH:Xi.toFixed(0),IRRADIANCE_TEXTURE_HEIGHT:Zi.toFixed(0),METER_TO_LENGTH_UNIT:Fi.toFixed(7),...f.defines}}),this.atmosphere=r,this.combinedScatteringTextures=!1,this.hasHigherOrderScatteringTexture=!1,this.singleMieScatteringTexture=o,this.higherOrderScatteringTexture=a,this.ellipsoid=c,this.correctAltitude=l,d!=null&&(this.sunAngularRadius=d),this.renderTargetCount=m}copyCameraSettings(e){const r=this.uniforms,i=e.getWorldPosition(r.cameraPosition.value),n=ip.copy(i).applyMatrix4(r.worldToECEFMatrix.value),s=r.altitudeCorrection.value;this.correctAltitude?en(n,this.atmosphere.bottomRadius,this.ellipsoid,s):s.setScalar(0)}onBeforeCompile(e,r){e.fragmentShader=np(e.fragmentShader,this.renderTargetCount)}onBeforeRender(e,r,i,n,s,o){this.copyCameraSettings(i)}get irradianceTexture(){return this.uniforms.irradiance_texture.value}set irradianceTexture(e){this.uniforms.irradiance_texture.value=e}get scatteringTexture(){return this.uniforms.scattering_texture.value}set scatteringTexture(e){this.uniforms.scattering_texture.value=e}get transmittanceTexture(){return this.uniforms.transmittance_texture.value}set transmittanceTexture(e){this.uniforms.transmittance_texture.value=e}get singleMieScatteringTexture(){return this.uniforms.single_mie_scattering_texture.value}set singleMieScatteringTexture(e){this.uniforms.single_mie_scattering_texture.value=e,this.combinedScatteringTextures=e==null}get higherOrderScatteringTexture(){return this.uniforms.higher_order_scattering_texture.value}set higherOrderScatteringTexture(e){this.uniforms.higher_order_scattering_texture.value=e,this.hasHigherOrderScatteringTexture=e!=null}get worldToECEFMatrix(){return this.uniforms.worldToECEFMatrix.value}get sunDirection(){return this.uniforms.sunDirection.value}get sunAngularRadius(){return this.uniforms.ATMOSPHERE.value.sun_angular_radius}set sunAngularRadius(e){this.uniforms.ATMOSPHERE.value.sun_angular_radius=e,this.uniforms.cosSunAngularRadius.value=Math.cos(e)}get renderTargetCount(){return this._renderTargetCount}set renderTargetCount(e){e!==this.renderTargetCount&&(this._renderTargetCount=e,this.needsUpdate=!0)}}Zc([Re("COMBINED_SCATTERING_TEXTURES")],rn.prototype,"combinedScatteringTextures");Zc([Re("HAS_HIGHER_ORDER_SCATTERING_TEXTURE")],rn.prototype,"hasHigherOrderScatteringTexture");var lt;(function(t){t.Sun="Sun",t.Moon="Moon",t.Mercury="Mercury",t.Venus="Venus",t.Earth="Earth",t.Mars="Mars",t.Jupiter="Jupiter",t.Saturn="Saturn",t.Uranus="Uranus",t.Neptune="Neptune",t.Pluto="Pluto",t.SSB="SSB",t.EMB="EMB",t.Star1="Star1",t.Star2="Star2",t.Star3="Star3",t.Star4="Star4",t.Star5="Star5",t.Star6="Star6",t.Star7="Star7",t.Star8="Star8"})(lt||(lt={}));lt.Star1,lt.Star2,lt.Star3,lt.Star4,lt.Star5,lt.Star6,lt.Star7,lt.Star8;var vo;(function(t){t[t.From2000=0]="From2000",t[t.Into2000=1]="Into2000"})(vo||(vo={}));var So;(function(t){t[t.Pericenter=0]="Pericenter",t[t.Apocenter=1]="Apocenter"})(So||(So={}));var yo;(function(t){t.Penumbral="penumbral",t.Partial="partial",t.Annular="annular",t.Total="total"})(yo||(yo={}));var wo;(function(t){t[t.Invalid=0]="Invalid",t[t.Ascending=1]="Ascending",t[t.Descending=-1]="Descending"})(wo||(wo={}));function Qc(t){return Math.sqrt(Math.max(t,0))}function sp(t){return Math.max(t,0)}function ap(t,e,r){const{bottomRadius:i}=t;return r<0&&e**2*(r**2-1)+i**2>=0}function op(t,e,r){const{topRadius:i}=t,n=e**2*(r**2-1)+i**2;return sp(-e*r+Qc(n))}function Bi(t,e){return .5/e+t*(1-1/e)}const cp=new x,To=new x,lp=new x,_o=new WeakMap;function up(t){t.image;let e=fo(t.image.data)?t.image.data:fo(t.userData.imageData)?t.userData.imageData:void 0;if(t.type===ic&&e instanceof Uint16Array){const r=_o.get(e.buffer);r==null?(e=new mt(e.buffer),_o.set(e.buffer,e)):e=r}return e}function pi(t,e,r){const i=e*4;return r.set(t[i],t[i+1],t[i+2])}function Jc(t,e,r){const i=up(t);if(i==null)return r.setScalar(0);t.image;const{width:n,height:s}=t.image,o=Li(e.x,0,1)*(n-1),a=Li(e.y,0,1)*(s-1),c=Math.floor(o),l=Math.floor(a),u=o-c,d=a-l,m=u,f=d,g=c%n,p=(g+1)%n,v=l%s,S=(v+1)%s,_=pi(i,v*n+g,cp),M=pi(i,v*n+p,To),D=_.lerp(M,m),C=pi(i,S*n+g,To),R=pi(i,S*n+p,lp),I=C.lerp(R,m);return r.copy(D.lerp(I,f))}function dp(t,e,r,i){const{topRadius:n,bottomRadius:s}=t,o=Math.sqrt(n**2-s**2),a=Qc(e**2-s**2),c=op(t,e,r),l=n-e,u=a+o,d=(c-l)/(u-l),m=a/o;return i.set(Bi(d,Qi),Bi(m,Ji))}const hp=new x,Fn=new x,mp=new Mt;function xo(t,e,r,i=new He,{ellipsoid:n=dt.WGS84,correctAltitude:s=!0}={},o=tn.DEFAULT){const a=hp.copy(e);if(s){const g=n.projectOnSurface(e,Fn);g!=null&&a.sub(n.getOsculatingSphereCenter(g,o.bottomRadius,Fn))}const c=Fn;let l=a.length(),u=a.dot(r);const{topRadius:d}=o,m=-u-Math.sqrt(u**2-l**2+d**2);if(m>0&&(l=d,u+=m),l>d)c.set(1,1,1);else{const g=u/l;if(ap(o,l,g))c.setScalar(0);else{const p=dp(o,l,g,mp);Jc(t,p,c)}}const f=c.multiply(o.solarIrradiance).multiply(o.sunRadianceToRelativeLuminance);return i.setFromVector3(f)}function pp({topRadius:t,bottomRadius:e},r,i,n){const s=(r-e)/(t-e),o=i*.5+.5;return n.set(Bi(o,Xi),Bi(s,Zi))}const fp=1/Math.sqrt(Math.PI),Bn=Math.sqrt(3)/(2*Math.sqrt(Math.PI)),gp=new x,Hn=new x,vp=new Mt,Sp=new Gl,yp={ellipsoid:dt.WGS84,correctAltitude:!0};class wp extends nc{constructor(e,r=tn.DEFAULT){super(),this.atmosphere=r,this.worldToECEFMatrix=new re;const{irradianceTexture:i=null,ellipsoid:n,correctAltitude:s,sunDirection:o}={...yp,...e};this.irradianceTexture=i,this.ellipsoid=n,this.correctAltitude=s,this.sunDirection=(o==null?void 0:o.clone())??new x}update(){if(this.irradianceTexture==null)return;const e=this.worldToECEFMatrix,r=Sp.setFromMatrix4(e).transpose(),i=this.getWorldPosition(gp).applyMatrix4(e);if(this.correctAltitude){const u=this.ellipsoid.projectOnSurface(i,Hn);u!=null&&i.add(en(u,this.atmosphere.bottomRadius,this.ellipsoid,Hn))}const n=i.length(),s=i.dot(this.sunDirection)/n,o=pp(this.atmosphere,n,s,vp),a=Jc(this.irradianceTexture,o,Hn);a.multiply(this.atmosphere.skyRadianceToRelativeLuminance);const c=this.ellipsoid.getSurfaceNormal(i).applyMatrix3(r),l=this.sh.coefficients;l[0].copy(a).multiplyScalar(fp),l[1].copy(a).multiplyScalar(Bn*c.y),l[2].copy(a).multiplyScalar(Bn*c.z),l[3].copy(a).multiplyScalar(Bn*c.x)}}const Tp=`precision highp float;
precision highp sampler3D;

#define RECIPROCAL_PI 0.3183098861837907

#include "core/raySphereIntersection"

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform vec3 sunDirection;
uniform float cosSunAngularRadius;
uniform vec3 moonDirection;
uniform float moonAngularRadius;
uniform float lunarRadianceScale;
uniform vec3 groundAlbedo;

#include "sky"

#ifdef HAS_SHADOW_LENGTH
uniform sampler2D shadowLengthBuffer;
#endif // HAS_SHADOW_LENGTH

in vec2 vUv;
in vec3 vCameraPosition;
in vec3 vRayDirection;

layout(location = 0) out vec4 outputColor;

#include <mrt_layout>

void main() {
  float shadowLength = 0.0;
  #ifdef HAS_SHADOW_LENGTH
  shadowLength = texture(shadowLengthBuffer, vUv).r;
  #endif // HAS_SHADOW_LENGTH

  vec3 cameraPosition = vCameraPosition;
  vec3 rayDirection = normalize(vRayDirection);
  vec3 dRDdx = dFdx(rayDirection);
  vec3 dRDdy = dFdy(rayDirection);
  float fragmentAngle = length(dRDdx + dRDdy) / length(rayDirection);

  #ifdef GROUND_ALBEDO

  float r = length(cameraPosition);
  float mu = dot(cameraPosition, rayDirection) / r;
  bool intersectsGround = RayIntersectsGround(ATMOSPHERE, r, mu);
  if (intersectsGround) {
    float distanceToGround = raySphereFirstIntersection(
      cameraPosition,
      rayDirection,
      ATMOSPHERE.bottom_radius
    );
    vec3 groundPosition = rayDirection * distanceToGround + cameraPosition;
    vec3 surfaceNormal = normalize(groundPosition);
    vec3 skyIrradiance;
    vec3 sunIrradiance = GetSunAndSkyIrradiance(
      cameraPosition,
      surfaceNormal,
      sunDirection,
      skyIrradiance
    );
    vec3 transmittance;
    vec3 inscatter = GetSkyRadianceToPoint(
      cameraPosition,
      ATMOSPHERE.bottom_radius * surfaceNormal,
      shadowLength,
      sunDirection,
      transmittance
    );
    vec3 radiance = groundAlbedo * RECIPROCAL_PI * (sunIrradiance + skyIrradiance);
    outputColor.rgb = radiance * transmittance + inscatter;
  } else {
    outputColor.rgb = getSkyRadiance(
      cameraPosition,
      rayDirection,
      shadowLength,
      sunDirection,
      moonDirection,
      moonAngularRadius,
      lunarRadianceScale,
      fragmentAngle
    );
  }

  #else // GROUND_ALBEDO

  outputColor.rgb = getSkyRadiance(
    cameraPosition,
    rayDirection,
    shadowLength,
    sunDirection,
    moonDirection,
    moonAngularRadius,
    lunarRadianceScale,
    fragmentAngle
  );

  #endif // GROUND_ALBEDO

  outputColor.a = 1.0;

  #include <mrt_output>
}
`,_p=`precision highp float;
precision highp sampler3D;

uniform mat4 inverseProjectionMatrix;
uniform mat4 inverseViewMatrix;
uniform vec3 cameraPosition;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;

layout(location = 0) in vec3 position;

out vec2 vUv;
out vec3 vCameraPosition;
out vec3 vRayDirection;

void getCameraRay(out vec3 origin, out vec3 direction) {
  bool isPerspective = inverseProjectionMatrix[2][3] != 0.0; // 4th entry in the 3rd column

  if (isPerspective) {
    // Calculate the camera ray for a perspective camera.
    vec4 viewPosition = inverseProjectionMatrix * vec4(position, 1.0);
    vec4 worldDirection = inverseViewMatrix * vec4(viewPosition.xyz, 0.0);
    origin = cameraPosition;
    direction = worldDirection.xyz;
  } else {
    // Unprojected points to calculate direction.
    vec4 nearPoint = inverseProjectionMatrix * vec4(position.xy, -1.0, 1.0);
    vec4 farPoint = inverseProjectionMatrix * vec4(position.xy, -0.9, 1.0);
    nearPoint /= nearPoint.w;
    farPoint /= farPoint.w;

    // Calculate world values
    vec4 worldDirection = inverseViewMatrix * vec4(farPoint.xyz - nearPoint.xyz, 0.0);
    vec4 worldOrigin = inverseViewMatrix * nearPoint;

    // Outputs
    direction = worldDirection.xyz;
    origin = worldOrigin.xyz;
  }
}

void main() {
  vUv = position.xy * 0.5 + 0.5;

  vec3 direction, origin;
  getCameraRay(origin, direction);

  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(origin, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(direction, 0.0)).xyz;

  gl_Position = vec4(position.xy, 1.0, 1.0);
}
`;var xp=Object.defineProperty,Ws=(t,e,r,i)=>{for(var n=void 0,s=t.length-1,o;s>=0;s--)(o=t[s])&&(n=o(e,r,n)||n);return n&&xp(e,r,n),n};const Ep={...zs,sun:!0,moon:!0,moonAngularRadius:.0045,lunarRadianceScale:1,ground:!0,groundAlbedo:new He(0)};class nn extends rn{constructor(e){const{sun:r,moon:i,moonDirection:n,moonAngularRadius:s,lunarRadianceScale:o,ground:a,groundAlbedo:c,...l}={...Ep,...e};super({name:"SkyMaterial",glslVersion:Hr,vertexShader:_p,fragmentShader:Ki(Tp,{core:{raySphereIntersection:Kc},bruneton:{common:Us,definitions:ks,runtime:Gs},sky:Xc}),...l,uniforms:{inverseProjectionMatrix:new L(new re),inverseViewMatrix:new L(new re),moonDirection:new L((n==null?void 0:n.clone())??new x),moonAngularRadius:new L(s),lunarRadianceScale:new L(o),groundAlbedo:new L(c.clone()),shadowLengthBuffer:new L(null),...l.uniforms},defines:{PERSPECTIVE_CAMERA:"1"},depthWrite:!1,depthTest:!0}),this.shadowLength=null,this.sun=r,this.moon=i,this.ground=a}onBeforeRender(e,r,i,n,s,o){super.onBeforeRender(e,r,i,n,s,o);const{uniforms:a,defines:c}=this;a.inverseProjectionMatrix.value.copy(i.projectionMatrixInverse),a.inverseViewMatrix.value.copy(i.matrixWorld);const l=c.PERSPECTIVE_CAMERA!=null,u=i.isPerspectiveCamera===!0;u!==l&&(u?c.PERSPECTIVE_CAMERA="1":delete c.PERSPECTIVE_CAMERA,this.needsUpdate=!0);const d=this.groundAlbedo,m=c.GROUND_ALBEDO!=null,f=d.r!==0||d.g!==0||d.b!==0;f!==m&&(f?this.defines.GROUND_ALBEDO="1":delete this.defines.GROUND_ALBEDO,this.needsUpdate=!0);const g=this.shadowLength,p=c.HAS_SHADOW_LENGTH!=null,v=g!=null;v!==p&&(v?c.HAS_SHADOW_LENGTH="1":(delete c.HAS_SHADOW_LENGTH,a.shadowLengthBuffer.value=null),this.needsUpdate=!0),v&&(a.shadowLengthBuffer.value=g.map)}get moonDirection(){return this.uniforms.moonDirection.value}get moonAngularRadius(){return this.uniforms.moonAngularRadius.value}set moonAngularRadius(e){this.uniforms.moonAngularRadius.value=e}get lunarRadianceScale(){return this.uniforms.lunarRadianceScale.value}set lunarRadianceScale(e){this.uniforms.lunarRadianceScale.value=e}get groundAlbedo(){return this.uniforms.groundAlbedo.value}}Ws([Re("SUN")],nn.prototype,"sun");Ws([Re("MOON")],nn.prototype,"moon");Ws([Re("GROUND")],nn.prototype,"ground");const bp=`precision highp float;
precision highp sampler3D;

#include "bruneton/definitions"

uniform AtmosphereParameters ATMOSPHERE;
uniform vec3 SUN_SPECTRAL_RADIANCE_TO_LUMINANCE;
uniform vec3 SKY_SPECTRAL_RADIANCE_TO_LUMINANCE;

uniform sampler2D transmittance_texture;
uniform sampler3D scattering_texture;
uniform sampler2D irradiance_texture;
uniform sampler3D single_mie_scattering_texture;
uniform sampler3D higher_order_scattering_texture;

#include "bruneton/common"
#include "bruneton/runtime"

uniform vec3 sunDirection;

in vec3 vCameraPosition;
in vec3 vRayDirection;

layout(location = 0) out vec4 outputColor;

#include <mrt_layout>

in vec3 vColor;

void main() {
  #if !defined(PERSPECTIVE_CAMERA)
  outputColor = vec4(0.0);
  discard; // Rendering celestial objects without perspective doesn't make sense.
  #endif // !defined(PERSPECTIVE_CAMERA)

  #ifdef BACKGROUND
  vec3 rayDirection = normalize(vRayDirection);
  float r = length(vCameraPosition);
  float mu = dot(vCameraPosition, rayDirection) / r;

  if (RayIntersectsGround(ATMOSPHERE, r, mu)) {
    discard;
  }

  vec3 transmittance;
  vec3 radiance = GetSkyRadiance(
    vCameraPosition,
    normalize(vRayDirection),
    0.0, // Shadow length
    sunDirection,
    transmittance
  );
  radiance += transmittance * vColor;
  outputColor = vec4(radiance, 1.0);
  #else // BACKGROUND
  outputColor = vec4(vColor, 1.0);
  #endif // BACKGROUND

  #include <mrt_output>
}
`,Rp=`precision highp float;
precision highp sampler3D;

#define saturate(x) clamp(x, 0.0, 1.0)

uniform mat4 projectionMatrix;
uniform mat4 modelViewMatrix;
uniform mat4 viewMatrix;
uniform mat4 matrixWorld;
uniform vec3 cameraPosition;
uniform float cameraFar;
uniform mat4 worldToECEFMatrix;
uniform vec3 altitudeCorrection;
uniform float pointSize;
uniform vec2 magnitudeRange;
uniform float intensity;

layout(location = 0) in vec3 position;
layout(location = 1) in float magnitude;
layout(location = 2) in vec3 color;

out vec3 vCameraPosition;
out vec3 vRayDirection;
out vec3 vEllipsoidCenter;
out vec3 vColor;

void main() {
  // Magnitude is stored between 0 to 1 within the given range.
  float m = mix(magnitudeRange.x, magnitudeRange.y, magnitude);
  vec3 v = pow(vec3(10.0), -vec3(magnitudeRange, m) / 2.5);
  vColor = vec3(intensity * color);
  vColor *= saturate((v.z - v.y) / (v.x - v.y));

  #ifdef BACKGROUND
  vec3 worldDirection = normalize(matrixWorld * vec4(position, 1.0)).xyz;
  vec3 cameraPositionECEF = (worldToECEFMatrix * vec4(cameraPosition, 1.0)).xyz;
  vCameraPosition = (cameraPositionECEF + altitudeCorrection) * METER_TO_LENGTH_UNIT;
  vRayDirection = (worldToECEFMatrix * vec4(worldDirection, 0.0)).xyz;
  gl_Position =
    projectionMatrix * viewMatrix * vec4(cameraPosition + worldDirection * cameraFar, 1.0);
  #else // BACKGROUND
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  #endif // BACKGROUND

  gl_PointSize = pointSize;
}
`;var Ap=Object.defineProperty,el=(t,e,r,i)=>{for(var n=void 0,s=t.length-1,o;s>=0;s--)(o=t[s])&&(n=o(e,r,n)||n);return n&&Ap(e,r,n),n};const Mp={...zs,pointSize:1,intensity:1,background:!0,ground:!0};class tl extends rn{constructor(e){const{pointSize:r,intensity:i,background:n,ground:s,...o}={...Mp,...e};super({name:"StarsMaterial",glslVersion:Hr,vertexShader:Rp,fragmentShader:Ki(bp,{bruneton:{common:Us,definitions:ks,runtime:Gs}}),...o,uniforms:{projectionMatrix:new L(new re),modelViewMatrix:new L(new re),viewMatrix:new L(new re),matrixWorld:new L(new re),cameraFar:new L(0),pointSize:new L(0),magnitudeRange:new L(new Mt(-2,8)),intensity:new L(i),...o.uniforms},defines:{PERSPECTIVE_CAMERA:"1"},depthWrite:!0,depthTest:!0}),this.pointSize=r,this.background=n,this.ground=s}onBeforeRender(e,r,i,n,s,o){super.onBeforeRender(e,r,i,n,s,o);const a=this.uniforms;a.projectionMatrix.value.copy(i.projectionMatrix),a.modelViewMatrix.value.copy(i.modelViewMatrix),a.viewMatrix.value.copy(i.matrixWorldInverse),a.matrixWorld.value.copy(s.matrixWorld),a.cameraFar.value=i.far,a.pointSize.value=this.pointSize*e.getPixelRatio();const c=i.isPerspectiveCamera===!0;this.defines.PERSPECTIVE_CAMERA!=null!==c&&(c?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}get magnitudeRange(){return this.uniforms.magnitudeRange.value}get intensity(){return this.uniforms.intensity.value}set intensity(e){this.uniforms.intensity.value=e}}el([Re("BACKGROUND")],tl.prototype,"background");el([Re("GROUND")],tl.prototype,"ground");const Eo=new He("#fff2d8"),fs=1e-8,Un=3e4,bo=-1e3,Ro=1e7,Cp=5e6,Ip=8e6,Dp=new x,Np=.2126,Pp=.7152,Op=.0722,Lp=(t,e)=>{const r=Number.isFinite(e)?Ue(e,0,1):1;if(r===1)return t;const{r:i,g:n,b:s}=t.radiance,o=Np*i+Pp*n+Op*s,a=new He(o,o,o).lerp(t.radiance,r),c=Math.max(a.r,a.g,a.b),l=c>fs?a.clone().multiplyScalar(1/c):t.color.clone();return{...t,radiance:a,color:l}},Gr=t=>Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z),Ao=t=>!Number.isFinite(t.longitude)||Math.abs(t.longitude)>180?"longitude must be a finite value in degrees within [-180, 180]":!Number.isFinite(t.latitude)||Math.abs(t.latitude)>90?"latitude must be a finite value in degrees within [-90, 90]":!Number.isFinite(t.altitudeMeters)||t.altitudeMeters<bo||t.altitudeMeters>Ro?`altitudeMeters must be within [${bo}, ${Ro}]`:null,Fp=(t,e,r)=>{if(!Number.isFinite(t.getTime()))return"instant must be a valid Date";const i=Ao(e);if(i)return`observer ${i}`;if(!r)return null;const n=Ao(r.observer);return n?`sky reference observer ${n}`:Gr(r.scenePosition)?null:"sky reference scenePosition must contain finite metre coordinates"},rl=t=>{if(!Gr(t.directionToSunECEF))return"sun direction contains a non-finite component";if(Math.abs(t.directionToSunECEF.length()-1)>1e-6)return"sun direction is not normalized";if(!t.ecefToSceneMatrix.elements.every(Number.isFinite))return"ECEF-to-scene matrix contains a non-finite component";const e=t.ecefToSceneMatrix.elements,r=[new x(e[0],e[4],e[8]),new x(e[1],e[5],e[9]),new x(e[2],e[6],e[10])];if(r.some(s=>Math.abs(s.length()-1)>1e-6)||Math.abs(r[0].dot(r[1]))>1e-6||Math.abs(r[0].dot(r[2]))>1e-6||Math.abs(r[1].dot(r[2]))>1e-6||Math.abs(e[3])>1e-12||Math.abs(e[7])>1e-12||Math.abs(e[11])>1e-12||Math.abs(e[12])>1e-12||Math.abs(e[13])>1e-12||Math.abs(e[14])>1e-12||Math.abs(e[15]-1)>1e-12)return"ECEF-to-scene matrix is not an affine orthonormal rotation";const i=t.ecefToSceneMatrix.determinant();if(!Number.isFinite(i)||Math.abs(i-1)>1e-6)return"ECEF-to-scene matrix is not a proper orthonormal rotation";if(!Gr(t.ellipsoidCenterECEF))return"ellipsoid center contains a non-finite component";const n=t.ellipsoidCenterECEF.length();return n<Cp||n>Ip?"ellipsoid center is outside the plausible WGS84 distance range":null},Bp=t=>{var r;const e=rl(t.skyFrame);return e||(Gr(t.directionToSun)?Math.abs(t.directionToSun.length()-1)>1e-6?"scene sun direction is not normalized":![t.color.r,t.color.g,t.color.b].every(Number.isFinite)||![t.radiance.r,t.radiance.g,t.radiance.b].every(Number.isFinite)||!Number.isFinite(t.relativeIntensity)||t.relativeIntensity<0||t.relativeIntensity>1||!Number.isFinite(t.azimuthDegrees)||!Number.isFinite(t.elevationDegrees)?"sunlight color, intensity, or angles contain invalid values":(r=t.skyIrradianceCoefficients)!=null&&r.some(i=>!Gr(i))?"sky irradiance contains a non-finite coefficient":null:"scene sun direction contains a non-finite component")},kn={useTransmittanceLut:!0,useIrradianceLut:!0},Hp=({east:t,north:e,up:r})=>new re().set(t.x,t.y,t.z,0,r.x,r.y,r.z,0,-e.x,-e.y,-e.z,0,0,0,0,1);function Vs({longitude:t,latitude:e,altitudeMeters:r}){const i=new Rc(ms(t),ms(e),r).toECEF(),n=new x,s=new x,o=new x;return dt.WGS84.getEastNorthUpVectors(i,n,s,o),{observerECEF:i,east:n,north:s,up:o}}const il=(t,{east:e,north:r,up:i},n)=>n.set(t.dot(e),t.dot(i),-t.dot(r)).normalize(),nl=(t,e,r)=>{const i=r?Vs(r.observer):e,n=Hp(i);r!=null&&r.sceneFromLocal&&n.premultiply(r.sceneFromLocal);const s=n.clone().invert(),o=((r==null?void 0:r.scenePosition)??new x).clone().applyMatrix4(s).sub(i.observerECEF);return{directionToSunECEF:t.clone(),ecefToSceneMatrix:n,ellipsoidCenterECEF:o}},Up=(t,e,{observerECEF:r,east:i,north:n,up:s})=>t!=null&&t.irradianceTexture?(t.worldToECEFMatrix.makeBasis(i,s,Dp.copy(n).negate()).setPosition(r),t.sunDirection.copy(e),t.position.set(0,0,0),t.updateMatrixWorld(!0),t.update(),t.sh.coefficients.map(o=>o.clone())):null,sl=t=>{const e=Ta(Math.asin(Ue(t.y,-1,1)));return{azimuthDegrees:(Ta(Math.atan2(t.x,-t.z))+360)%360,elevationDegrees:e}},kp=(t,e)=>{const r=Vs(e.observer),i=il(t.skyFrame.directionToSunECEF,r,new x);return e.sceneFromLocal&&i.transformDirection(e.sceneFromLocal),{...t,directionToSun:i,...sl(i),skyFrame:nl(t.skyFrame.directionToSunECEF,r,e)}},Gp=(t,e,r,i=null,n)=>{const s=Vs(e),{observerECEF:o,up:a}=s,c=new x(...Vl(t)),l=il(c,s,new x);n!=null&&n.sceneFromLocal&&l.transformDirection(n.sceneFromLocal);const u=nl(c,s,n),d=Up(i,c,s),{azimuthDegrees:m,elevationDegrees:f}=sl(l);if(!r){const M=Math.sqrt(Ue(l.y,0,1));return{directionToSun:l,color:Eo.clone(),relativeIntensity:M,radiance:Eo.clone().multiplyScalar(M),atmosphericTransmittanceReady:!1,atmosphericIrradianceReady:d!==null,skyIrradianceCoefficients:d,azimuthDegrees:m,elevationDegrees:f,skyFrame:u}}const g=xo(r,o,c,new He,{ellipsoid:dt.WGS84,correctAltitude:!0}),p=xo(r,o,a,new He,{ellipsoid:dt.WGS84,correctAltitude:!0}),v=Math.max(g.r,g.g,g.b,0),S=Math.max(p.r,p.g,p.b,fs),_=v>fs?g.clone().multiplyScalar(1/v):new He(0,0,0);return{directionToSun:l,color:_,relativeIntensity:Ue(v/S,0,1),radiance:g,atmosphericTransmittanceReady:!0,atmosphericIrradianceReady:d!==null,skyIrradianceCoefficients:d,azimuthDegrees:m,elevationDegrees:f,skyFrame:u}};class zp{transmittanceTexture=null;irradianceTexture=null;scatteringTexture=null;skyLightProbe=new wp({ellipsoid:dt.WGS84,correctAltitude:!0});transmittanceLoading=!1;irradianceLoading=!1;scatteringLoading=!1;transmittanceRetryAt=0;irradianceRetryAt=0;scatteringRetryAt=0;disposed=!1;get ready(){return this.transmittanceTexture!==null&&this.irradianceTexture!==null}get skyReady(){return this.skyTextures!==null}get skyTextures(){return!this.transmittanceTexture||!this.irradianceTexture||!this.scatteringTexture?null:{transmittanceTexture:this.transmittanceTexture,irradianceTexture:this.irradianceTexture,scatteringTexture:this.scatteringTexture}}get isSkyLoading(){return this.transmittanceLoading||this.irradianceLoading||this.scatteringLoading}isLoadingFor(e=kn){return e.useTransmittanceLut&&this.transmittanceLoading||e.useIrradianceLut&&this.irradianceLoading}ensure(e,r=kn){if(this.disposed)return;const i=()=>{this.isLoadingFor(r)||e()};r.useTransmittanceLut&&this.ensureTransmittance(i),r.useIrradianceLut&&this.ensureIrradiance(i)}ensureSky(e){if(this.disposed||this.skyReady)return;let r=!1;const i=()=>{!r&&!this.isSkyLoading&&(r=!0,e())};this.ensureTransmittance(i),this.ensureIrradiance(i),this.ensureScattering(i)}ensureTransmittance(e){this.transmittanceTexture||this.transmittanceLoading||Date.now()<this.transmittanceRetryAt||(this.transmittanceLoading=!0,new Pn(bi,On,{width:Qi,height:Ji}).load(`${Ln}/transmittance.bin`,r=>{if(this.transmittanceLoading=!1,this.disposed){r.dispose();return}this.transmittanceRetryAt=0,this.transmittanceTexture=r,e()},void 0,r=>{this.transmittanceLoading=!1,this.disposed||(this.transmittanceRetryAt=Date.now()+Un,console.error("[SHADOW] Takram transmittance LUT failed",r),e())}))}ensureIrradiance(e){this.irradianceTexture||this.irradianceLoading||Date.now()<this.irradianceRetryAt||(this.irradianceLoading=!0,new Pn(bi,On,{width:Xi,height:Zi}).load(`${Ln}/irradiance.bin`,r=>{if(this.irradianceLoading=!1,this.disposed){r.dispose();return}this.irradianceRetryAt=0,this.irradianceTexture=r,this.skyLightProbe.irradianceTexture=r,e()},void 0,r=>{this.irradianceLoading=!1,this.disposed||(this.irradianceRetryAt=Date.now()+Un,console.error("[SHADOW] Takram irradiance LUT failed",r),e())}))}ensureScattering(e){this.scatteringTexture||this.scatteringLoading||Date.now()<this.scatteringRetryAt||(this.scatteringLoading=!0,new Pn(Wl,On,{width:zm,height:Wm,depth:Vm}).load(`${Ln}/scattering.bin`,r=>{if(this.scatteringLoading=!1,this.disposed){r.dispose();return}this.scatteringRetryAt=0,this.scatteringTexture=r,e()},void 0,r=>{this.scatteringLoading=!1,this.disposed||(this.scatteringRetryAt=Date.now()+Un,console.error("[SHADOW] Takram scattering LUT failed",r),e())}))}evaluate(e,r,i=kn,n){return Lp(Gp(e,r,i.useTransmittanceLut?this.transmittanceTexture:null,i.useIrradianceLut?this.skyLightProbe:null,n),i.sunlightTint??1)}dispose(){var e,r,i;this.disposed||(this.disposed=!0,this.transmittanceLoading=!1,this.irradianceLoading=!1,this.scatteringLoading=!1,this.transmittanceRetryAt=0,this.irradianceRetryAt=0,this.scatteringRetryAt=0,(e=this.transmittanceTexture)==null||e.dispose(),(r=this.irradianceTexture)==null||r.dispose(),(i=this.scatteringTexture)==null||i.dispose(),this.transmittanceTexture=null,this.irradianceTexture=null,this.scatteringTexture=null,this.skyLightProbe.irradianceTexture=null,this.skyLightProbe.sh.zero())}}const Wp="shadow-simulation-atmospheric-sky",qr=2,Vp=-100,Ti="carmaOutputToSrgb",Gn="carmaDisplayExposure",jp=new x,$p=new x;class Yp extends nn{observerScenePosition=new x;hasObserverScenePosition=!1;viewCamera=null;copyCameraSettings(e){if(super.copyCameraSettings(e),!this.hasObserverScenePosition)return;const r=this.uniforms;if(r.cameraPosition.value.copy(this.observerScenePosition),!this.correctAltitude)return;const i=jp.copy(this.observerScenePosition).applyMatrix4(r.worldToECEFMatrix.value);en(i,this.atmosphere.bottomRadius,this.ellipsoid,r.altitudeCorrection.value)}onBeforeRender(e,r,i,n,s,o){super.onBeforeRender(e,r,this.viewCamera??i,n,s,o)}}const qp=t=>{t.uniforms.toneMappingExposure=new L(1),t.uniforms[Ti]=new L(!1),t.uniforms[Gn]=new L(qr),t.fragmentShader=t.fragmentShader.replace("precision highp sampler3D;",`precision highp sampler3D;

uniform bool ${Ti};
uniform float ${Gn};
#include <tonemapping_pars_fragment>

vec4 carmaLinearToSrgb(vec4 value) {
  return vec4(
    mix(
      pow(value.rgb, vec3(0.41666)) * 1.055 - vec3(0.055),
      value.rgb * 12.92,
      vec3(lessThanEqual(value.rgb, vec3(0.0031308)))
    ),
    value.a
  );
}`).replace("vec3 rayDirection = normalize(vRayDirection);",`vec3 rayDirection = normalize(vRayDirection);

  // The actual ground is rendered by streamed Three geometry. Do not let the
  // atmosphere shader add a second ellipsoid/zero-ground backdrop below it.
  // Rays that would hit that synthetic ground sample the tangent atmosphere
  // instead, so missing terrain reveals sky rather than a dark plane.
  if (RayIntersectsGround(
    ATMOSPHERE,
    length(cameraPosition),
    dot(cameraPosition, rayDirection) / length(cameraPosition)
  )) {
    vec3 localUp = normalize(cameraPosition);
    float radius = max(length(cameraPosition), ATMOSPHERE.bottom_radius);
    float tangentMu = -sqrt(max(
      0.0,
      1.0 - ATMOSPHERE.bottom_radius * ATMOSPHERE.bottom_radius / (radius * radius)
    )) + 1e-5;
    vec3 tangent = rayDirection - localUp * dot(rayDirection, localUp);
    if (dot(tangent, tangent) < 1e-8) {
      tangent = normalize(cross(localUp, vec3(1.0, 0.0, 0.0)));
      if (dot(tangent, tangent) < 1e-8) {
        tangent = normalize(cross(localUp, vec3(0.0, 0.0, 1.0)));
      }
    } else {
      tangent = normalize(tangent);
    }
    rayDirection = normalize(
      tangent * sqrt(max(0.0, 1.0 - tangentMu * tangentMu)) +
      localUp * tangentMu
    );
  }`).replace("outputColor.a = 1.0;",`outputColor.rgb *= ${Gn};
  outputColor.a = 1.0;
  if (${Ti}) {
    // SkyMaterial is raw GLSL: match terrain's AgX on the display target.
    // Offscreen samples stay linear HDR until the shared final composite.
    outputColor.rgb = AgXToneMapping(outputColor.rgb);
    outputColor = carmaLinearToSrgb(outputColor);
  }`)},Kp=t=>{const e=new Yp({groundAlbedo:t,moon:!1,side:sc,sun:!0});qp(e),e.depthTest=!1,e.depthWrite=!1;const r=new rc;r.setAttribute("position",new jl([-1,-1,0,3,-1,0,-1,3,0],3));const i=new zr(r,e);i.name=Wp,i.visible=!1,i.frustumCulled=!1,i.renderOrder=Vp,i.castShadow=!1,i.receiveShadow=!1,i.onBeforeRender=a=>{e.uniforms.toneMappingExposure.value=a.toneMappingExposure,e.uniforms[Ti].value=a.getRenderTarget()===null};let n=!1,s=!1;const o=a=>{s=a,i.visible=a&&!n};return{mesh:i,update(a,c){return c?rl(a)?!1:(o(!0),e.irradianceTexture=c.irradianceTexture,e.scatteringTexture=c.scatteringTexture,e.transmittanceTexture=c.transmittanceTexture,e.sunDirection.copy(a.directionToSunECEF),e.worldToECEFMatrix.copy(a.ecefToSceneMatrix).invert().setPosition($p.copy(a.ellipsoidCenterECEF).negate()),!0):(o(!1),!1)},updateViewCamera(a){e.viewCamera=a},updateObserverScenePosition(a){e.observerScenePosition.copy(a),e.hasObserverScenePosition=!0},updateGroundAlbedo(a){e.groundAlbedo.copy(a)},setHeld(a){n=a,o(s)},dispose(){r.dispose(),e.dispose()}}},Xp=(t,e,r,i)=>{if(!t)return e;const n=i+t.guardMetersX,s=i+t.guardMetersY,o=m=>r.left-n>=m.left&&r.right+n<=m.right&&r.bottom-s>=m.bottom&&r.top+s<=m.top;if(o(t))return t;const a=t.right-t.left,c=t.top-t.bottom,l=Math.round((r.left+r.right)/2/t.metersPerTexelX)*t.metersPerTexelX,u=Math.round((r.bottom+r.top)/2/t.metersPerTexelY)*t.metersPerTexelY,d={...t,left:l-a/2,right:l+a/2,bottom:u-c/2,top:u+c/2};return o(d)?d:e},Zp=t=>{const e=t.receiverTexelMeters!==void 0&&Number.isFinite(t.receiverTexelMeters)&&t.receiverTexelMeters>0?t.receiverTexelMeters:t.metersPerTexel,r=Ue(e*1.2/Math.max(.2,t.elevationSine),.05,8),i=Math.max(t.depthRangeMeters,1),n=-Ue(e*4/i,Number.EPSILON,.01),s=t.maxReceiverBiasMeters!==void 0&&Number.isFinite(t.maxReceiverBiasMeters)?Math.max(0,t.maxReceiverBiasMeters):1/0,o=t.receiverBiasMeters!==void 0&&Number.isFinite(t.receiverBiasMeters)?Math.max(0,t.receiverBiasMeters):void 0;return{bias:Math.max(o===void 0?n:-o/i,-s/i),normalBias:Math.min(o??r,s)}},Qp=(t,e)=>{const r=t.shadow,i=r.camera,n=r.updateMatrices,s=i.matrixAutoUpdate,o=i.matrixWorldAutoUpdate,a=new re,c=new re,l=new re,u=new re,d=new x,m=new x(0,1,0);return r.updateMatrices=function(f){i.matrixAutoUpdate=s,i.matrixWorldAutoUpdate=o,n.call(this,f);const g=t.parent;f!==t||!g||!e()||(g.updateWorldMatrix(!0,!1),u.copy(g.matrixWorld).invert(),t.target.getWorldPosition(d).applyMatrix4(u),c.lookAt(t.position,d,m).setPosition(t.position),a.copy(i.matrixWorld),i.matrixWorld.multiplyMatrices(g.matrixWorld,c),i.matrix.copy(i.matrixWorld),i.matrixWorldInverse.copy(i.matrixWorld).invert(),i.position.setFromMatrixPosition(i.matrixWorld),i.matrixAutoUpdate=!1,i.matrixWorldAutoUpdate=!1,r.matrix.multiply(a).multiply(i.matrixWorldInverse),l.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),r.getFrustum().setFromProjectionMatrix(l,i.coordinateSystem,i.reversedDepth))},()=>{r.updateMatrices=n,i.matrixAutoUpdate=s,i.matrixWorldAutoUpdate=o}},Jp=2048,al=8192,Mo=2,Co=50,ef=1e4,tf=.04,zn=25,rf=.05,nf=300,sf=new x(0,1,0),Io=(t,e,r=new re)=>r.lookAt(t,e,sf).setPosition(t).invert(),af=(t,e)=>{if(t.length===0)return null;const r=t.map(g=>g.clone().applyMatrix4(e)),i=Math.min(...r.map(({x:g})=>g)),n=Math.max(...r.map(({x:g})=>g)),s=Math.min(...r.map(({y:g})=>g)),o=Math.max(...r.map(({y:g})=>g)),a=r.map(({z:g})=>-g),c=Math.max(0,Math.min(...a)),l=Math.max(c+.01,Math.max(...a)),u=(i+n)/2,d=(s+o)/2,m=Math.max((n-i)/2,Mo/2),f=Math.max((o-s)/2,Mo/2);return{left:u-m,right:u+m,bottom:d-f,top:d+f,near:c,far:l}},of=(t,e=al)=>t>=16?e:Math.min(e,Jp*Math.sqrt(t));class ol{constructor(e){this.host=e,this.lights=Array.from({length:1},()=>{const r=new $l(16777215,0);return r.name="shadow-simulation-sun",r.visible=!1,r.castShadow=!1,r.shadow.camera.name="shadow-simulation-shadow-camera",r.shadow.autoUpdate=!1,r.shadow.radius=0,r.shadow.bias=0,r.shadow.normalBias=rf,e.add(r,r.target),this.restoreShadowCameras.push(Qp(r,()=>this.mountedShadowCamera)),r})}lights;softSun=!1;lastSoftFit=null;maxShadowMapSize=al;mapAllocation=null;disposed=!1;mountedShadowCamera=!1;restoreShadowCameras=[];retainedRaster=null;setMaxShadowMapSize(e){if(!Number.isFinite(e)||e<=0)return;const r=Math.max(256,Math.floor(e));this.disposed||this.maxShadowMapSize===r||(this.maxShadowMapSize=r)}setSoftSun(e){this.disposed||this.softSun===e||(e||this.restoreSunDiscCenter(),this.softSun=e,e||(this.lastSoftFit=null))}applySunDiscSample(e,r,i=!0){if(this.disposed)return;const n=this.lastSoftFit;if(!n)return;const s=Math.max(1,Math.floor(r)),o=(Math.floor(e)%s+s)%s,{angularRadius:a,tangentA:c,tangentB:l}=Ku(o,s),u=n.tangentA.clone().multiplyScalar(c).addScaledVector(n.tangentB,l).normalize(),d=n.directionToSun.clone().multiplyScalar(Math.cos(a)).addScaledVector(u,Math.sin(a)).normalize(),m=this.lights[0],[f,g]=i&&s>1?Xu(o):[0,0],p=m.shadow.camera,v=n.rasterBounds,S=f*(v.right-v.left)/m.shadow.mapSize.x,_=g*(v.top-v.bottom)/m.shadow.mapSize.y;p.left=v.left+S,p.right=v.right+S,p.bottom=v.bottom+_,p.top=v.top+_,p.updateProjectionMatrix(),m.position.copy(d).multiplyScalar(n.lightDistance).add(n.anchorPosition),m.updateMatrixWorld(!0),m.target.updateMatrixWorld(!0),m.shadow.updateMatrices(m),m.shadow.needsUpdate=!0}restoreSunDiscCenter(){if(this.disposed||!this.lastSoftFit)return;const e=this.lastSoftFit,r=this.lights[0],i=r.shadow.camera;i.left=e.rasterBounds.left,i.right=e.rasterBounds.right,i.bottom=e.rasterBounds.bottom,i.top=e.rasterBounds.top,i.updateProjectionMatrix(),r.position.copy(e.directionToSun).multiplyScalar(e.lightDistance).add(e.anchorPosition),r.updateMatrixWorld(!0),r.target.updateMatrixWorld(!0),r.shadow.updateMatrices(r),r.shadow.needsUpdate=!0}invalidate(){this.lights[0].shadow.needsUpdate=!0}update({receiverWorldPoints:e,receiverAnchorWorldPosition:r,minimumElevationMeters:i,maximumElevationMeters:n,directionToSun:s,color:o,intensity:a,shadowIntensity:c,quality:l,groundTexelFit:u=!0,stabilizeMapSize:d=!1,mapTexelBudget:m,casterMapTexelBudget:f,groundTexelTargetMeters:g,maxReceiverBiasMeters:p,receiverBiasMeters:v,receiverTexelMeters:S,rasterKey:_,mountedShadowCamera:M=!1}){var Ct,It;if(this.disposed)return null;if(this.mountedShadowCamera=M,e.length===0){for(const Ae of this.lights)Ae.visible=!1,Ae.castShadow=!1,Ae.intensity=0,Ae.shadow.needsUpdate=!1;return null}const D=s.clone().normalize(),C=Math.max(0,n-i),R=Math.max(tf,D.y),I=Ue((C+nf)/R+Co,Co,ef),F=I+C+zn,b=of(l,this.maxShadowMapSize),P=Na(m,Math.floor(b)**2,this.maxShadowMapSize),$=Math.floor(Math.sqrt(P)),V=new He(o),oe=r.clone(),O=e.reduce((Ae,qe)=>Math.max(Ae,qe.distanceTo(r)),0),z=O+F,k=this.lights[0];k.position.copy(D).multiplyScalar(z).add(oe),k.target.position.copy(oe),k.updateMatrixWorld(!0),k.target.updateMatrixWorld(!0),k.shadow.updateMatrices(k);const K=af(e,Io(k.position,k.target.position));if(!K)return null;const fe=Yu(O,D.y,this.softSun?kr:0),ce=this.softSun?Math.max(Math.tan(kr)*z,fe.planarMeters):0,me={maxMapSize:this.maxShadowMapSize,elevationSine:D.y,sunDiscGuardMeters:ce,groundTexelFit:u,groundTexelTargetMeters:g},we=Pa(K,{...me,mapSize:$,mapTexelBudget:P,mapDimensions:d&&((Ct=this.mapAllocation)==null?void 0:Ct.texelBudget)===P&&this.mapAllocation.maxMapSize===this.maxShadowMapSize&&this.mapAllocation.groundTexelFit===u?this.mapAllocation:void 0}),U=JSON.stringify([_,P,this.maxShadowMapSize,u,g,this.softSun]),q=this.retainedRaster,N=_!==void 0&&(q==null?void 0:q.key)===U&&q.anchor.distanceToSquared(oe)<1e-18&&q.direction.distanceToSquared(D)<1e-18,H=Xp(N?q.fit:void 0,we,K,ce);this.retainedRaster=_===void 0?null:{key:U,anchor:oe.clone(),direction:D.clone(),fit:H};const he=Na(f,P,this.maxShadowMapSize),De=f===void 0?H:Pa(K,{...me,mapSize:Math.floor(Math.sqrt(he)),mapTexelBudget:he});this.mapAllocation={width:H.mapWidth,height:H.mapHeight,texelBudget:P,maxMapSize:this.maxShadowMapSize,groundTexelFit:u};const Ne=Math.max(H.metersPerTexelX,H.metersPerTexelY),ae=Math.max(H.guardMetersX,H.guardMetersY),Ee={left:H.left,right:H.right,bottom:H.bottom,top:H.top,near:Math.max(.01,K.near-fe.depthMeters-I-C-zn),far:Math.max(1,K.far+fe.depthMeters+C+zn)};Ee.far=Math.max(Ee.near+1,Ee.far);const Se=new x;Math.abs(D.y)>.99?Se.set(1,0,0):Se.crossVectors(new x(0,1,0),D).normalize();const j=new x().crossVectors(D,Se),Q=this.lights[0];Q.visible=!0,Q.castShadow=!0,Q.intensity=a,Q.color.copy(V),Q.shadow.intensity=Ue(c,0,1),Q.shadow.needsUpdate=!0,(Q.shadow.mapSize.x!==H.mapWidth||Q.shadow.mapSize.y!==H.mapHeight)&&((It=Q.shadow.map)==null||It.dispose(),Q.shadow.map=null,Q.shadow.mapSize.set(H.mapWidth,H.mapHeight)),Q.position.copy(D).multiplyScalar(z).add(oe),Q.target.position.copy(oe);const Kr=Zp({metersPerTexel:Ne,receiverTexelMeters:S,elevationSine:D.y,depthRangeMeters:Ee.far-Ee.near,maxReceiverBiasMeters:p,receiverBiasMeters:v});Q.shadow.bias=Kr.bias,Q.shadow.normalBias=Kr.normalBias;const w=Q.shadow.camera;w.left=Ee.left,w.right=Ee.right,w.bottom=Ee.bottom,w.top=Ee.top,w.near=Ee.near,w.far=Ee.far,w.updateProjectionMatrix(),Q.updateMatrixWorld(!0),Q.target.updateMatrixWorld(!0),Q.shadow.updateMatrices(Q),this.lastSoftFit=this.softSun?{directionToSun:D.clone(),tangentA:Se,tangentB:j,anchorPosition:oe.clone(),lightDistance:z,rasterBounds:Ee}:null;const pt=k.shadow.camera;return{sampleCount:1,totalShadowTexels:H.mapWidth*H.mapHeight,mapTexelBudget:g===void 0?P:void 0,casterReachMeters:I,casterMetersPerTexel:[De.metersPerTexelX,De.metersPerTexelY],camera:{receiverPointCount:e.length,receiverLeftMeters:K.left,receiverRightMeters:K.right,receiverBottomMeters:K.bottom,receiverTopMeters:K.top,leftMeters:pt.left,rightMeters:pt.right,bottomMeters:pt.bottom,topMeters:pt.top,nearMeters:pt.near,farMeters:pt.far,shadowMapWidth:H.mapWidth,shadowMapHeight:H.mapHeight,viewMatrixElements:[...Io(k.position,k.target.position).elements],projectionMatrixElements:[...pt.projectionMatrix.elements],guardMeters:ae,metersPerTexel:Ne,metersPerTexelX:H.metersPerTexelX,metersPerTexelY:H.metersPerTexelY,groundTexelWidthMeters:H.groundTexelWidthMeters,groundTexelHeightMeters:H.groundTexelHeightMeters,groundTexelFitLimited:H.groundTexelFitLimited,groundTexelFit:u,groundTexelTargetMeters:g}}}dispose(){var e;if(!this.disposed){this.disposed=!0;for(const r of this.restoreShadowCameras)r();for(const r of this.lights)(e=r.shadow.map)==null||e.dispose(),this.host.remove(r.target,r)}}}const Rt=t=>{var e;(e=t.depthTexture)==null||e.dispose(),t.dispose()},Ft=(t,e)=>t*e*8;class cf{entries=new Map;retainedBytes=0;capacityBytes=0;activeVariantIds=null;hits=0;misses=0;get bytes(){return this.retainedBytes}get count(){return this.entries.size}get availableBytes(){return Math.max(0,this.capacityBytes-this.retainedBytes)}has(e){return this.entries.has(e)}setActiveVariants(e){this.activeVariantIds=e}setBudget(e,r){this.capacityBytes=Math.max(0,e-r),this.evictInactive(0);for(const i of this.entries.keys()){if(this.retainedBytes<=this.capacityBytes)break;this.remove(i)}}get(e){const r=this.entries.get(e);return r?this.hits+=1:this.misses+=1,r==null?void 0:r.target}admit(e,r,i,n=r,s={}){var a;if(this.entries.has(e))return!1;const o=Ft(i.width,i.height);return o>this.capacityBytes||(s.evictInactive!==!1&&((a=this.activeVariantIds)!=null&&a.has(n))&&this.evictInactive(o),this.retainedBytes+o>this.capacityBytes)?!1:(this.entries.set(e,{pageId:r,variantId:n,target:i,bytes:o}),this.retainedBytes+=o,!0)}invalidate(e){for(const[r,i]of this.entries)i.pageId===e&&this.remove(r)}clear(){for(const e of this.entries.keys())this.remove(e)}evictInactive(e){if(this.activeVariantIds)for(const[r,i]of this.entries){if(this.retainedBytes+e<=this.capacityBytes)break;this.activeVariantIds.has(i.variantId)||this.remove(r)}}remove(e){const r=this.entries.get(e);r&&(this.entries.delete(e),this.retainedBytes-=r.bytes,Rt(r.target))}}const lf=16,Wn=4;class uf{constructor(e,r,i,n=4096,s=e){if(this.scene=e,this.renderer=r,this.memoryBudgetBytes=i,this.host=s,!Number.isFinite(i)||!(i>=Ft(64,64)))throw new RangeError("Shadow page budget must fit at least one 64-square page");if(!Number.isFinite(n)||n<64)throw new RangeError("Maximum shadow page size must be finite and at least 64");if(r.shadowMap.type!==Sn)throw new Error("Tiled shadow reference requires the shared PCF shadow path");this.maxMapSize=Math.max(64,2**Math.floor(Math.log2(Math.min(n,r.capabilities.maxTextureSize,Math.sqrt(i/8)))))}pages=new Map;activePageIds=new Set;activeSamples=1;prewarmPageIds=new Set;prewarmSamples=1;prewarmRevision=0;prewarmSink=null;prewarmCamera=new Yl([]);cache=new cf;scratchBytes=0;depthRenders=0;colorPasses=0;disposed=!1;streamedTarget=null;maxMapSize;setView(e,r,i,n,s,o){if(this.disposed)return;if(this.clearPrewarmView(),![s.directionToSun.x,s.directionToSun.y,s.directionToSun.z].every(Number.isFinite)||s.directionToSun.lengthSq()===0||s.directionToSun.y<=0)throw new RangeError("Tiled shadow reference requires a finite sun direction above the horizon");const a=Ed(e,r,i,n);this.activePageIds=new Set(a.map(({id:l})=>l));for(const l of a)this.configurePage(l,s,o);const c=Math.max(32,this.activePageIds.size*2);for(const[l,u]of this.pages){if(this.pages.size<=c)break;this.activePageIds.has(l)||(this.cache.invalidate(l),u.controller.dispose(),this.pages.delete(l))}this.updateActiveVariants(),this.scratchBytes=Math.max(0,...Array.from(this.activePageIds,l=>{const u=this.pages.get(l);return Ft(u.width,u.height)})),this.streamedTarget&&Ft(this.streamedTarget.width,this.streamedTarget.height)>this.scratchBytes&&(Rt(this.streamedTarget),this.streamedTarget=null),this.cache.setBudget(this.memoryBudgetBytes,this.reservedBytes)}updatePresentation(e){if(this.disposed)return;e.updateMatrixWorld(!0);const r=new re().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i=new Wr().setFromProjectionMatrix(r),n=new Set;for(const[s,o]of this.pages)i.intersectsBox(o.receiverBounds)&&(o.screenBounds.copy(Tc(o.receiverBounds,r)),n.add(s));this.activePageIds=n,this.updateActiveVariants()}get reservedBytes(){return this.scratchBytes+(this.prewarmSink?Wn:0)}setPrewarmView(e,r,i,n,s,o){if(this.clearPrewarmView(),this.disposed)return;if(!Number.isSafeInteger(o)||o<1||o>4096||!(n>0&&Number.isFinite(n))||![i.x,i.y].every(l=>l>0&&Number.isFinite(l))||!s.directionToSun.toArray().every(Number.isFinite)||s.directionToSun.y<=0)throw new RangeError("Invalid shadow prewarm view");const a=new re().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),c=new Set;for(const{id:l,bounds:u}of e){if(c.has(l)||u.isEmpty()||![...u.min.toArray(),...u.max.toArray()].every(Number.isFinite))throw new RangeError("Prewarm cells require unique IDs and finite bounds");c.add(l)}this.prewarmSamples=o;for(const l of e){if(this.prewarmPageIds.size>=lf)break;this.activePageIds.has(l.id)||!this.pages.has(l.id)&&this.pages.size>=Math.max(32,this.activePageIds.size*2)||(this.configurePage({...l,screenBounds:new se,groundTexelTargetMeters:Math.max(1e-9,2*n/_c(l.bounds,a,i))},s),this.prewarmPageIds.add(l.id))}}clearPrewarmView(){this.prewarmPageIds.clear(),this.prewarmRevision+=1}get prewarmPages(){const e=[...this.prewarmPageIds].map(i=>{const n=this.pages.get(i),s=this.countPrewarmSamples(i,n);return{id:i,receiverBounds:n.receiverBounds.clone(),casterBounds:n.casterBounds.clone(),width:n.width,height:n.height,samples:this.prewarmSamples,cachedSamples:s,sampleBudget:s,limited:n.limited,canPrewarm:!1}});let r=this.cache.availableBytes-(this.prewarmSink?0:Wn);for(;r>0;){const i=e.filter(n=>n.sampleBudget<n.samples&&Ft(n.width,n.height)<=r).sort((n,s)=>n.sampleBudget-s.sampleBudget);if(i.length===0)break;for(const n of i){const s=Ft(n.width,n.height);s>r||(n.sampleBudget+=1,r-=s)}}return e.map(i=>({...i,canPrewarm:i.sampleBudget>i.cachedSamples}))}canPrewarm(e){return!this.disposed&&this.prewarmPages.some(r=>r.id===e&&r.canPrewarm)}countPrewarmSamples(e,r){const i=JSON.stringify([e,r.projectionKey,this.prewarmSamples]);let n=0;for(let s=0;s<this.prewarmSamples;s+=1)this.cache.has(JSON.stringify([i,s]))&&(n+=1);return n}prewarmNext(e,r,i={}){var p,v;const n=this.pages.get(r),s=!this.disposed&&this.prewarmPageIds.has(r)&&!!n,o=(S,_=!1)=>{var D;const M=s?this.countPrewarmSamples(r,n):0;return{pageId:r,rendered:S,cachedSamples:M,totalSamples:s?this.prewarmSamples:0,complete:s&&M===this.prewarmSamples,budgetLimited:_,aborted:((D=i.signal)==null?void 0:D.aborted)===!0}};if(!s||(p=i.signal)!=null&&p.aborted)return o(0);const a=this.prewarmRevision,c=n.contentRevision;if(this.renderer.shadowMap.type!==Sn)throw new Error("Shadow prewarm requires the shared PCF shadow path");const l=JSON.stringify([r,n.projectionKey,this.prewarmSamples]);let u=0;for(;u<this.prewarmSamples&&this.cache.has(JSON.stringify([l,u]));)u+=1;if(u===this.prewarmSamples)return o(0);if(!this.canPrewarm(r)||Ft(n.width,n.height)+(this.prewarmSink?0:Wn)>this.cache.availableBytes)return o(0,!0);this.prewarmSink||(this.prewarmSink=new Ye(1,1,{depthBuffer:!1}),this.cache.setBudget(this.memoryBudgetBytes,this.reservedBytes));const m=n.controller.lights[0];this.prewarmSamples===1?n.controller.restoreSunDiscCenter():n.controller.applySunDiscSample(u,this.prewarmSamples),m.shadow.map=null,m.shadow.needsUpdate=!0;const f=m.visible;m.visible=!0,this.prewarmCamera.layers.mask=e.layers.mask,this.prewarmCamera.matrixAutoUpdate=!1,this.prewarmCamera.matrixWorldAutoUpdate=!1,this.prewarmCamera.matrixWorld.copy(e.matrixWorld),this.prewarmCamera.matrixWorldInverse.copy(e.matrixWorldInverse),this.prewarmCamera.projectionMatrix.copy(e.projectionMatrix);let g=0;try{this.renderPrewarmDepth(m);const S=m.shadow.map;S&&(g=1,this.depthRenders+=1,((v=i.signal)!=null&&v.aborted||a!==this.prewarmRevision||c!==n.contentRevision||!this.prewarmPageIds.has(r)||!this.cache.admit(JSON.stringify([l,u]),r,S,l,{evictInactive:!1}))&&Rt(S))}catch(S){throw m.shadow.map&&Rt(m.shadow.map),S}finally{m.visible=f,m.shadow.map=null}return o(g)}renderPrewarmDepth(e){const{renderer:r,scene:i}=this,n=r.getContext(),s=r.getRenderTarget(),o=r.getActiveCubeFace(),a=r.getActiveMipmapLevel(),c=r.getViewport(new se),l=r.getScissor(new se),u=r.getScissorTest(),d=n.getParameter(n.DRAW_FRAMEBUFFER_BINDING),m=n.getParameter(n.READ_FRAMEBUFFER_BINDING),f=new se().fromArray(n.getParameter(n.VIEWPORT)),g=new se().fromArray(n.getParameter(n.SCISSOR_BOX)),p=n.isEnabled(n.SCISSOR_TEST),v=n.isEnabled(n.DEPTH_TEST),S=n.getParameter(n.DEPTH_RANGE),_=n.getParameter(n.DEPTH_WRITEMASK),M=n.getParameter(n.DEPTH_FUNC),D=n.getParameter(n.DEPTH_CLEAR_VALUE),C=n.getParameter(n.COLOR_CLEAR_VALUE),R=n.getParameter(n.COLOR_WRITEMASK),I=r.clippingPlanes,F=r.autoClear,b=i.background,P=r.xr.enabled,$=r.shadowMap.enabled,V=r.shadowMap.autoUpdate,oe=r.shadowMap.needsUpdate,O=[];i.traverse(z=>{const k=z;k.isLight&&k.castShadow&&k!==e&&O.push(k)});try{r.resetState(),r.autoClear=!1,r.xr.enabled=!1,r.shadowMap.enabled=!0,r.shadowMap.autoUpdate=!0;for(const z of O)z.castShadow=!1;i.background=null,r.clippingPlanes=I,r.setRenderTarget(this.prewarmSink),n.depthRange(0,1),r.render(i,this.prewarmCamera)}finally{r.clippingPlanes=I,r.autoClear=F,r.xr.enabled=P,r.shadowMap.enabled=$,r.shadowMap.autoUpdate=V,r.shadowMap.needsUpdate=oe;for(const z of O)z.castShadow=!0;i.background=b,r.resetState(),r.setRenderTarget(s,o,a),r.setViewport(c),r.setScissor(l),r.setScissorTest(u),r.state.bindFramebuffer(n.DRAW_FRAMEBUFFER,d),r.state.bindFramebuffer(n.READ_FRAMEBUFFER,m),r.state.viewport(f),r.state.scissor(g),r.state.setScissorTest(p),v?r.state.enable(n.DEPTH_TEST):r.state.disable(n.DEPTH_TEST),n.depthRange(S[0],S[1]),n.depthMask(_),n.depthFunc(M),n.clearDepth(D),n.clearColor(C[0],C[1],C[2],C[3]),n.colorMask(R[0],R[1],R[2],R[3])}}configurePage(e,r,i){let n=this.pages.get(e.id);if(!n){const u=new ol(this.host);u.setMaxShadowMapSize(this.maxMapSize),u.setSoftSun(!0),n={controller:u,projectionKey:"",lightingKey:"",presentationKey:"",corridor:new Be,planes:[],width:0,height:0,limited:!1,screenBounds:e.screenBounds,receiverBounds:e.bounds.clone(),groundTexelTargetMeters:e.groundTexelTargetMeters,casterBounds:new Be,contentRevision:0,casterRevision:null}}this.pages.delete(e.id),this.pages.set(e.id,n);const s=n.controller.update({...r,maxReceiverBiasMeters:i?i(e.bounds,e.groundTexelTargetMeters):r.maxReceiverBiasMeters,receiverWorldPoints:jr(e.bounds),receiverAnchorWorldPosition:e.bounds.getCenter(new x),minimumElevationMeters:e.bounds.min.y,maximumElevationMeters:e.bounds.max.y,quality:4,groundTexelFit:!0,groundTexelTargetMeters:e.groundTexelTargetMeters});if(!s)return;const o=n.controller.lights[0];o.visible=!1;const a=s.camera,c=e.receiverObjectId===void 0?"spatial-partition-v1":"native-object-v1",l=JSON.stringify([c,a.viewMatrixElements,a.projectionMatrixElements,a.shadowMapWidth,a.shadowMapHeight,o.shadow.bias,o.shadow.normalBias,e.bounds.min,e.bounds.max]);n.projectionKey=l,n.lightingKey=JSON.stringify([r.directionToSun,r.shadowIntensity,e.bounds.min,e.bounds.max]),n.presentationKey=JSON.stringify([c,r.directionToSun,r.shadowIntensity,e.bounds.min.x,e.bounds.min.z,e.bounds.max.x,e.bounds.max.z]),n.receiverBounds.copy(e.bounds),n.receiverObjectId=e.receiverObjectId,n.groundTexelTargetMeters=e.groundTexelTargetMeters,n.screenBounds=e.screenBounds,n.width=a.shadowMapWidth,n.height=a.shadowMapHeight,n.limited=(a.groundTexelWidthMeters??1/0)>e.groundTexelTargetMeters*1.001||(a.groundTexelHeightMeters??1/0)>e.groundTexelTargetMeters*1.001,n.casterBounds.copy(bd(e.bounds,r.directionToSun,s.casterReachMeters+e.bounds.getSize(new x).length(),kr,a.guardMeters)),n.corridor.union(n.casterBounds),n.planes=[new ut(new x(1,0,0),-e.bounds.min.x),new ut(new x(-1,0,0),e.bounds.max.x),new ut(new x(0,0,1),-e.bounds.min.z),new ut(new x(0,0,-1),e.bounds.max.z)]}invalidateCasters(e){const r=e instanceof Be?[e]:e,i=[];for(const[n,s]of this.pages)r.some(o=>s.corridor.intersectsBox(o))&&(s.contentRevision+=1,this.cache.invalidate(n),i.push(n));return i}setCasterRevision(e,r){const i=this.pages.get(e);return!i||r===null||i.casterRevision===r?!1:(i.casterRevision=r,i.contentRevision+=1,this.cache.invalidate(e),!0)}renderSample(e,r,i){this.renderSamples(e,this.activePageIds,r,i)}renderPageSample(e,r,i,n,s){return this.disposed||!this.activePageIds.has(r)?!1:this.renderSamples(e,[r],i,n,s)>0}renderPageColor(e,r){const i=this.pages.get(r);if(this.disposed||!i||!this.activePageIds.has(r))return!1;const{renderer:n,scene:s}=this,o=n.clippingPlanes,a=n.autoClear,c=s.background,l=n.shadowMap.autoUpdate,u=n.shadowMap.needsUpdate;n.autoClear=!1,n.shadowMap.autoUpdate=!1,n.shadowMap.needsUpdate=!1,n.clippingPlanes=[...o,...i.planes],s.background=null;try{const d=qa(s,i.receiverObjectId,n,e,"color-only");return d&&(this.colorPasses+=1),d}finally{n.clippingPlanes=o,n.autoClear=a,n.shadowMap.autoUpdate=l,n.shadowMap.needsUpdate=u,s.background=c}}get accumulationPages(){return[...this.activePageIds].map(e=>{const r=this.pages.get(e),i=r.controller.lights[0];return{id:e,receiverObjectId:r.receiverObjectId,contentKey:JSON.stringify([r.lightingKey,r.contentRevision]),casterRevision:r.casterRevision,presentationKey:r.presentationKey,revision:JSON.stringify([r.projectionKey,r.contentRevision,i.color.toArray(),i.intensity,i.shadow.intensity]),screenBounds:r.screenBounds.clone(),receiverBounds:r.receiverBounds.clone(),groundTexelTargetMeters:r.groundTexelTargetMeters}})}areCastersReady(e,r){const i=this.pages.get(e);return!!(i&&r(i.casterBounds))}getPageGeometry(e){const r=this.pages.get(e);return r?{casterBounds:r.casterBounds.clone(),receiverBounds:r.receiverBounds.clone(),width:r.width,height:r.height,projectionKey:r.projectionKey}:null}get supportsOpaqueAccumulation(){let e=!0;return this.scene.traverseVisible(r=>{const i=r;if(!(!i.isMesh||!i.receiveShadow))for(const n of Array.isArray(i.material)?i.material:[i.material])n.visible&&(n.transparent||!n.depthWrite||!n.depthTest)&&(e=!1)}),e}renderSamples(e,r,i,n,s){if(this.disposed)return 0;if(this.renderer.shadowMap.type!==Sn)throw new Error("Shadow page cache must be recreated after changing the depth/filter format");if(!Number.isInteger(n)||n<1||!Number.isInteger(i)||i<0||i>=n)throw new RangeError("Shadow sample must lie within its finite-disc sequence");n!==this.activeSamples&&(this.activeSamples=n,this.updateActiveVariants());const{renderer:o,scene:a}=this,c=o.clippingPlanes,l=o.autoClear,u=a.background,d=o.getRenderTarget(),m=d==null?void 0:d.scissor.clone(),f=d==null?void 0:d.scissorTest;let g=0;o.autoClear=!1,a.background=null;try{for(const p of r){const v=this.pages.get(p),S=v.controller.lights[0];n===1?v.controller.restoreSunDiscCenter():v.controller.applySunDiscSample(i,n);const _=JSON.stringify([p,v.projectionKey,n]),M=JSON.stringify([_,i]),D=this.cache.get(M);if(!D&&this.streamedTarget&&(this.streamedTarget.width!==v.width||this.streamedTarget.height!==v.height)&&(Rt(this.streamedTarget),this.streamedTarget=null),S.shadow.map=D??this.streamedTarget,D||(this.streamedTarget=null),S.shadow.needsUpdate=!D,S.visible=!0,o.clippingPlanes=[...c,...v.planes],d){const{x:C,y:R,z:I,w:F}=s??v.screenBounds,b=Math.floor(C*d.width),P=Math.floor(R*d.height);d.scissor.set(b,P,Math.ceil((C+I)*d.width)-b,Math.ceil((R+F)*d.height)-P),d.scissorTest=!0,o.setRenderTarget(d)}try{if(qa(a,v.receiverObjectId,o,e)&&(this.colorPasses+=1,g+=1),!D&&S.shadow.map){this.depthRenders+=1;const R=S.shadow.map;this.cache.admit(M,p,R,_)||(this.streamedTarget=R)}}catch(C){throw!D&&S.shadow.map&&Rt(S.shadow.map),C}finally{S.visible=!1,S.shadow.map=null}}}finally{o.clippingPlanes=c,o.autoClear=l,a.background=u,d&&m&&(d.scissor.copy(m),d.scissorTest=f??!1,o.setRenderTarget(d))}return g}get stats(){const e=[...this.activePageIds].map(r=>this.pages.get(r));return{pages:e.length,cachedSamplePages:this.cache.count,cacheBytes:this.cache.bytes,scratchBytes:this.reservedBytes,hits:this.cache.hits,misses:this.cache.misses,depthRenders:this.depthRenders,colorPasses:this.colorPasses,limitedPages:e.filter(r=>r.limited).length,dimensions:e.map(r=>`${r.width}×${r.height}`)}}clearCache(){this.cache.clear();for(const e of this.pages.values())e.contentRevision+=1}updateActiveVariants(){this.cache.setActiveVariants(new Set([...this.activePageIds].flatMap(e=>[...new Set([1,this.activeSamples])].map(r=>JSON.stringify([e,this.pages.get(e).projectionKey,r])))))}get pageLevels(){return[...this.activePageIds].map(e=>{const r=this.pages.get(e);return{id:e,level:Math.max(0,Math.round(Math.log2(this.maxMapSize/Math.max(r.width,r.height)))),width:r.width,height:r.height}})}dispose(){var e;if(!this.disposed){this.disposed=!0,this.cache.clear(),this.streamedTarget&&Rt(this.streamedTarget),this.streamedTarget=null,(e=this.prewarmSink)==null||e.dispose(),this.prewarmSink=null,this.clearPrewarmView(),this.scratchBytes=0;for(const r of this.pages.values())r.controller.dispose();this.pages.clear(),this.activePageIds.clear()}}}const df=async({pages:t,signal:e,prepare:r,render:i,yieldToInput:n})=>{let s=0,o=0,a=0,c=!1;try{for(const l of t){if(e.aborted)break;if(l.cachedSamples>=l.samples){s+=1;continue}if(!l.canPrewarm){c=!0;continue}if(await n(e),e.aborted)break;const u=await r(l,e);try{if(e.aborted)break;if(!u.covered||!u.isCurrent()){o+=1;continue}const d=Math.min(l.samples,l.sampleBudget);d<l.samples&&(c=!0);for(let m=l.cachedSamples;m<d&&(await n(e),!(e.aborted||!u.isCurrent()));m+=1){const f=i(l.id,u.group,e);if(a+=f.rendered,f.complete){s+=1;break}if(f.budgetLimited){c=!0;break}if(f.aborted||!f.rendered)break}}finally{u.dispose()}}}catch(l){if(!e.aborted)throw l}return{offered:t.length,completed:s,skippedCoverage:o,renderedSamples:a,budgetLimited:c,aborted:e.aborted}},hf=t=>{const e=globalThis.scheduler;return e!=null&&e.postTask?e.postTask(()=>{},{priority:"background",delay:0,signal:t}):Promise.reject(new Error("Background scheduler unavailable"))},mf=({getRequest:t})=>{let e=!1,r=null,i=null,n=!1;const s=()=>{n=!1,i==null||i.abort()},o=()=>{if(!e){if(i){n=!0;return}try{const a=globalThis.scheduler;if(typeof(a==null?void 0:a.postTask)!="function")return;const c=t();if(!c||c.key===r)return;r=c.key;const l=new AbortController;i=l;let u=!1;const d=()=>{if(i!==l||u)return;i=null;const m=n;n=!1,m&&o()};try{a.postTask(async()=>{if(e||l.signal.aborted)return;const m=t();if(!(!m||m.key!==c.key)){u=!0;try{await m.run(l.signal)}finally{u=!1,d()}}},{priority:"background",delay:150,signal:l.signal}).then(d,d)}catch{d()}}catch{}}};return{onSettled:o,cancel:s,dispose(){e=!0,s()}}},cl=(t,e,r)=>JSON.stringify([t.matrixWorldInverse.elements,t.projectionMatrix.elements,e,r]),pf=(t,e)=>{if(!Number.isFinite(e)||e<t.length*8)throw new RangeError("Capture budget must fit at least one scalar/depth pixel per page");const r=[...t].sort((n,s)=>n.id<s.id?-1:n.id>s.id?1:0).map(({id:n,plan:s,screenArea:o})=>({id:n,plan:s,width:s.width,height:s.height,weight:2**Math.floor(Math.log2(Math.max(1/65536,Math.min(1,o))))}));let i=r.reduce((n,s)=>n+s.width*s.height,0);for(;i*8>e;){let n;for(const o of r)o.width===1&&o.height===1||(!n||o.width*o.height/o.weight>n.width*n.height/n.weight)&&(n=o);if(!n)break;const s=n.width*n.height;n.width>=n.height&&n.width>1?n.width/=2:n.height/=2,i-=s-n.width*n.height}return new Map(r.map(({id:n,plan:s,width:o,height:a})=>[n,o===s.width&&a===s.height?s:{...s,width:o,height:a,limited:!0,key:cl(s.camera,o,a)}]))},ff=(t,e,r)=>{const{groundTexelTargetMeters:i,maximumDimension:n,maximumPixels:s}=r;if(t.isEmpty()||![...t.min.toArray(),...t.max.toArray(),...e.toArray()].every(Number.isFinite)||!(i>0&&Number.isFinite(i))||!(n>=1&&Number.isFinite(n))||!(s>=1&&Number.isFinite(s)))throw new RangeError("Receiver capture requires finite bounds and positive allocation limits");const o=t.getCenter(new x),a=t.getSize(new x).length()*.5,c=Math.max(.001,a*.001),l=new Ts;l.quaternion.copy(e).normalize(),l.position.copy(o).add(new x(0,0,a+c+1).applyQuaternion(l.quaternion)),l.updateMatrixWorld(!0);const u=new Be().setFromPoints(jr(t).map(S=>S.applyMatrix4(l.matrixWorldInverse)));l.left=u.min.x-c,l.right=u.max.x+c,l.bottom=u.min.y-c,l.top=u.max.y+c,l.near=Math.max(.001,-u.max.z-c),l.far=Math.max(l.near+.001,-u.min.z+c),l.updateProjectionMatrix();const d=S=>2**Math.ceil(Math.log2(Math.max(1,S/i))),m=d(l.right-l.left),f=d(l.top-l.bottom),g=2**Math.floor(Math.log2(n));let p=Math.min(m,g),v=Math.min(f,g);for(;p*v>s;)p>=v&&p>1?p/=2:v/=2;return{camera:l,width:p,height:v,limited:p<m||v<f,key:cl(l,p,v)}},gf=t=>new ql().setFromRotationMatrix(new re().extractRotation(t.matrixWorld)),Hi={schema:"visibility-depth-world-basis-v1",maximumPayloadBytes:32*1024**2,maximumIdentityCharacters:65536},fi={read:"read",write:"write",writePacked:"write-packed"},$e=t=>{if(!t||!Number.isInteger(t.samples)||t.samples<1||t.samples>4096)return null;const e=[t.source,t.dateTime,t.corridor,t.resolution,t.geometryFingerprint];return e.some(r=>typeof r!="string"||r.length===0)||e.reduce((r,i)=>r+i.length,0)>Hi.maximumIdentityCharacters?null:JSON.stringify([Hi.schema,...e,t.samples])},Vn=(t,e)=>Array.isArray(t)&&t.length===e&&t.every(Number.isFinite),ll=t=>{if(!t||typeof t!="object")return!1;const e=t,r=e.width*e.height;return Number.isSafeInteger(e.width)&&e.width>0&&Number.isSafeInteger(e.height)&&e.height>0&&Number.isSafeInteger(r)&&r*8<=Hi.maximumPayloadBytes&&Vn(e.captureMatrix,16)&&Vn(e.worldBasis,16)&&Vn(e.crop,4)&&e.crop[0]>=0&&e.crop[1]>=0&&e.crop[2]>0&&e.crop[3]>0&&e.crop[0]+e.crop[2]<=1.000001&&e.crop[1]+e.crop[3]<=1.000001},Do=t=>{if(!ll(t))return!1;const e=t,r=e.width*e.height;return e.visibility instanceof Float32Array&&e.visibility.length===r&&e.depth instanceof Float32Array&&e.depth.length===r},vf=t=>{if(!ll(t))return!1;const e=t;return e.rgba instanceof Float32Array&&e.rgba.length===e.width*e.height*4},Cr=64,gs=256*1024**2,jn=gs,Sf=128*1024**2,No=8,Po=32*1024**2,yf=4,Ir=t=>{var e;t.target?((e=t.target.depthTexture)==null||e.dispose(),t.target.dispose()):(t.visibility.dispose(),t.depth.dispose())},wf=(t,e)=>t.elements.every((r,i)=>Number.isFinite(r)&&Math.abs(r-e.elements[i])<=1e-10*Math.max(1,Math.abs(r)));class ul{constructor(e){this.renderer=e,this.copyQuad.frustumCulled=!1,this.copyScene.add(this.copyQuad)}captures=new Map;visiblePageIds=new Set;samples=0;replayCount=0;matchingPages=0;persistence;persistenceGeneration=0;disposed=!1;restoreAttempts=new Set;pendingRestores=new Map;restoreRequests=new Map;pendingWrites=new Map;persistenceOffers=new WeakMap;persistenceAttempted=new WeakSet;persistenceTimer=null;readbackBusy=!1;readbackBytes=0;packMaterial=new rr({uniforms:{visibility:{value:null},depth:{value:null}},vertexShader:"varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D visibility; uniform sampler2D depth; varying vec2 uvCopy; void main() { gl_FragColor = vec4(texture2D(visibility, uvCopy).r, texture2D(depth, uvCopy).r, 0.0, 1.0); }",depthTest:!1,depthWrite:!1,blending:yi,toneMapped:!1});materials=new Map;unsupportedMaterials=new WeakSet;captureSupported=!0;contentRevision=0;get revision(){return this.contentRevision}get supportsCapture(){return this.captureSupported}copyScene=new Br;copyCamera=new Ui;copyMaterial=new rr({uniforms:{source:{value:null},crop:{value:new se}},vertexShader:"varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D source; uniform vec4 crop; varying vec2 uvCopy; void main() { gl_FragColor = vec4(texture2D(source, crop.xy + uvCopy * crop.zw).r, 0.0, 0.0, 1.0); }",depthTest:!1,depthWrite:!1,blending:yi,toneMapped:!1});copyQuad=new zr(new ys(2,2),this.copyMaterial);downsampleMaterial=new rr({uniforms:{source:{value:null},depth:{value:null},texel:{value:new Mt}},vertexShader:"varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D source; uniform sampler2D depth;
      uniform vec2 texel; varying vec2 uvCopy;
      void main() {
        vec2 d = texel * 0.25;
        float visibility = (texture2D(source, uvCopy + d).r
          + texture2D(source, uvCopy - d).r
          + texture2D(source, uvCopy + vec2(d.x, -d.y)).r
          + texture2D(source, uvCopy + vec2(-d.x, d.y)).r) * 0.25;
        gl_FragColor = vec4(visibility, 0.0, 0.0, 1.0);
        gl_FragDepth = texture2D(depth, uvCopy).r;
      }`,depthTest:!0,depthFunc:ac,depthWrite:!0,blending:yi,toneMapped:!1});uniforms={carmaCaptureVisibility:{value:!1},carmaRetainedEnabled:{value:!1},carmaRetainedColor:{value:null},carmaRetainedDepth:{value:null},carmaRetainedMatrix:{value:new re},carmaRetainedCrop:{value:new se(0,0,1,1)},carmaRetainedCount:{value:0},carmaRetainedBounds:{value:Array.from({length:Cr},()=>new se)}};get memoryBytes(){return[...this.captures.values()].reduce((e,r)=>e+r.bytes,this.readbackBytes)}getCapturedSize(e){const r=this.captures.get(e);return r?{width:r.width,height:r.height,samples:r.samples}:null}get stats(){return{pages:this.captures.size,samples:this.samples,matchingPages:this.matchingPages,replays:this.replayCount,bytes:this.memoryBytes}}beginFrame(e=[]){this.matchingPages=0,this.visiblePageIds=new Set(e.map(r=>r.id)),this.schedulePersistence()}has(e,r){var n;const i=this.captures.get(e.id);if(!this.canReplay(e)||(i==null?void 0:i.casterRevision)!==e.casterRevision)return!1;if(i&&i.samples>1&&i.samples>=r&&e.captureSize&&e.presentationKey&&i.crop.x===0&&i.crop.y===0&&i.crop.z===1&&i.crop.w===1)return i.width>=e.captureSize.width&&i.height>=e.captureSize.height;if(i!=null&&i.restored){const s=this.restoreRequests.get(e.id),o=(n=this.persistence)==null?void 0:n.identity(e,r);if(e.ready===!1||!(s!=null&&s.expected)||!o||$e(o)!==i.persistentKey||!wf(i.matrix,s.expected))return!1;const a=e.screenBounds,c=i.crop;if(c.x>a.x+1e-6||c.y>a.y+1e-6||c.x+c.z<a.x+a.z-1e-6||c.y+c.w<a.y+a.w-1e-6)return!1}return(i==null?void 0:i.revision)===(e.contentKey??e.revision)&&i.samples===r}hasAtLeast(e,r){const i=this.captures.get(e.id);return!!(i&&i.samples>=r&&this.has(e,i.samples))}downsample(e,r,i){var v;if(!Number.isInteger(r)||!Number.isInteger(i)||r<1||i<1)return!1;const n=this.captures.get(e.id);if(!n||!this.canReplay(e))return!1;const s=Math.max(r,Math.ceil(n.width/2)),o=Math.max(i,Math.ceil(n.height/2));if(s>n.width||o>n.height||s*o>=n.width*n.height)return!1;const a=new Ye(s,o,{type:Tt,format:er,minFilter:Pe,magFilter:Pe,depthTexture:new nr(s,o,Ht),samples:0}),c=this.renderer,l=c.getRenderTarget(),u=c.getActiveCubeFace(),d=c.getActiveMipmapLevel(),m=c.getViewport(new se),f=c.getScissor(new se),g=c.getScissorTest(),p=c.autoClear;try{c.initRenderTarget(a),this.downsampleMaterial.uniforms.source.value=n.visibility,this.downsampleMaterial.uniforms.depth.value=n.depth,this.downsampleMaterial.uniforms.texel.value.set(1/s,1/o),this.copyQuad.material=this.downsampleMaterial,c.autoClear=!1,c.setRenderTarget(a),c.setViewport(new se(0,0,s,o)),c.setScissorTest(!1),c.render(this.copyScene,this.copyCamera)}catch(S){throw(v=a.depthTexture)==null||v.dispose(),a.dispose(),S}finally{this.copyQuad.material=this.copyMaterial,c.setRenderTarget(l,u,d),c.setViewport(m),c.setScissor(f),c.setScissorTest(g),c.autoClear=p}return this.captures.set(e.id,{...n,target:a,visibility:a.texture,depth:a.depthTexture,width:s,height:o,bytes:s*o*8}),this.pendingWrites.delete(e.id),Ir(n),this.contentRevision+=1,!0}isRestorePending(e,r){var s;const i=this.pendingRestores.get(e.id);if(!i||i.samples!==r)return!1;const n=(s=this.persistence)==null?void 0:s.identity(e,r);return!!(n&&$e(n)===i.key)}setPersistence(e){this.persistence!==e&&(this.cancelPendingPersistence(),this.persistence=e)}cancelPendingPersistence(){var e;(e=this.persistence)==null||e.cache.cancelPending(),this.persistenceGeneration+=1,this.restoreAttempts.clear(),this.pendingRestores.clear(),this.restoreRequests.clear(),this.pendingWrites.clear(),this.persistenceOffers=new WeakMap,this.persistenceAttempted=new WeakSet,this.persistenceTimer!==null&&clearTimeout(this.persistenceTimer),this.persistenceTimer=null}beginSolarTransition(){this.cancelPendingPersistence()}canPresent(e){return this.canReplay(e)}prepareRestore(e,r,i){if(this.disposed)return;if(this.restoreRequests.set(e.id,{page:e,samples:r,expected:i==null?void 0:i.clone()}),this.restoreRequests.size>Cr*2){for(const l of this.restoreRequests.keys())if(l!==e.id&&!this.visiblePageIds.has(l)){this.restoreRequests.delete(l);break}}const n=this.persistence;if(!(n!=null&&n.cache.enabled)||n.cache.busy||e.ready===!1||this.hasAtLeast(e,r))return;const s=n.identity(e,r),o=s&&$e(s);if(!s||!o||this.restoreAttempts.has(o))return;this.restoreAttempts.add(o),this.restoreAttempts.size>Cr*4&&this.restoreAttempts.delete(this.restoreAttempts.values().next().value);const a=this.persistenceGeneration,c=this.captures.get(e.id);this.pendingRestores.set(e.id,{key:o,samples:r}),n.cache.read(s).then(l=>{const u=this.restoreRequests.get(e.id),d=u&&n.identity(u.page,r);if(!l||this.disposed||this.persistenceGeneration!==a||this.persistence!==n||!u||u.page.ready===!1||!d||$e(d)!==o||this.captures.get(e.id)!==c)return;const m=new re().fromArray(l.worldBasis),f=n.worldBasis();if(!m.elements.every(Number.isFinite)||m.determinant()===0||!f.elements.every(Number.isFinite)||f.determinant()===0)return;const g=new re().fromArray(l.captureMatrix).multiply(m.invert()).multiply(f),p=[...new Set([l.visibility.buffer,l.depth.buffer])].reduce((M,D)=>M+D.byteLength,0),v=l.width*l.height*No+p;if(!this.admit(e.id,v))return;const S=new bi(l.visibility,l.width,l.height,er,Tt),_=new bi(l.depth,l.width,l.height,er,Tt);for(const M of[S,_])M.minFilter=Pe,M.magFilter=Pe,M.generateMipmaps=!1,M.needsUpdate=!0;c&&Ir(c),this.captures.delete(e.id),this.captures.set(e.id,{target:null,visibility:S,depth:_,width:l.width,height:l.height,bytes:v,restored:!0,persistentKey:o,persistentIdentity:l.identity,revision:u.page.contentKey??u.page.revision,casterRevision:u.page.casterRevision,presentationKey:u.page.presentationKey??u.page.contentKey??u.page.revision,samples:l.identity.samples,matrix:g,crop:new se().fromArray(l.crop)}),this.samples=l.identity.samples,this.contentRevision+=1}).catch(()=>{}).finally(()=>{var l,u;!this.disposed&&a===this.persistenceGeneration&&(((l=this.pendingRestores.get(e.id))==null?void 0:l.key)===o&&this.pendingRestores.delete(e.id),(u=n.requestRepaint)==null||u.call(n),this.schedulePersistence())})}admit(e,r,i=!1){var o;const n=i?Math.min(((o=this.captures.get(e))==null?void 0:o.bytes)??0,Sf):0,s=jn+n;for(const[a,c]of this.captures){if(r+this.memoryBytes<=s)break;a===e||this.visiblePageIds.has(a)||(Ir(c),this.captures.delete(a),this.contentRevision+=1,this.pendingWrites.delete(a))}return r+this.memoryBytes<=s}publish(e,r,i,n,s){var b;if(!this.captureSupported)return!1;const o=n.screenBounds,a=Math.max(0,Math.floor(o.x*e.width)),c=Math.max(0,Math.floor(o.y*e.height)),l=Math.min(e.width,Math.ceil((o.x+o.z)*e.width)),u=Math.min(e.height,Math.ceil((o.y+o.w)*e.height)),d=l-a,m=u-c,f=d*m*No;if(d<=0||m<=0||f>jn||!r.depthTexture||!this.admit(n.id,f,!0))return!1;const g=this.renderer,p=g.getRenderTarget(),v=g.getActiveCubeFace(),S=g.getActiveMipmapLevel(),_=g.getViewport(new se),M=g.getScissor(new se),D=g.getScissorTest(),C=g.autoClear,R=new Ye(d,m,{type:Tt,format:er,minFilter:Pe,magFilter:Pe,depthTexture:new nr(d,m,Ht),samples:0});try{g.initRenderTarget(R);const P=new Kl(new Mt(a,c),new Mt(l,u));this.copyMaterial.uniforms.source.value=e.texture,this.copyMaterial.uniforms.crop.value.set(a/e.width,c/e.height,d/e.width,m/e.height),g.autoClear=!1,g.setRenderTarget(R),g.setViewport(new se(0,0,d,m)),g.setScissorTest(!1),g.render(this.copyScene,this.copyCamera),g.copyTextureToTexture(r.depthTexture,R.depthTexture,P)}catch(P){throw(b=R.depthTexture)==null||b.dispose(),R.dispose(),P}finally{g.setRenderTarget(p,v,S),g.setViewport(_),g.setScissor(M),g.setScissorTest(D),g.autoClear=C}const I=this.captures.get(n.id);I&&Ir(I),this.samples=s,this.captures.delete(n.id);const F={target:R,visibility:R.texture,depth:R.depthTexture,width:d,height:m,bytes:f,restored:!1,revision:n.contentKey??n.revision,casterRevision:n.casterRevision,samples:s,presentationKey:n.presentationKey??n.contentKey??n.revision,matrix:new re().multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),crop:new se(a/e.width,c/e.height,d/e.width,m/e.height)};return this.captures.set(n.id,F),this.contentRevision+=1,this.queuePersistence(n,F),!0}queuePersistence(e,r){const i=this.persistence;if(!(i!=null&&i.cache.enabled)||e.ready===!1||this.disposed)return;const n=i.identity(e,r.samples),s=n&&$e(n),o=i.worldBasis();!n||n.samples!==r.samples||!s||!o.elements.every(Number.isFinite)||o.determinant()===0||r.width*r.height*16>Po||(this.pendingWrites.delete(e.id),this.persistenceOffers.set(r,{page:e,capture:r,identity:n,key:s,worldBasis:[...o.elements]}),this.schedulePersistence())}schedulePersistence(){var e;if(!(this.disposed||this.persistenceTimer!==null||this.readbackBusy||!((e=this.persistence)!=null&&e.cache.enabled)||this.persistence.cache.busy)){for(const[r,i]of this.pendingWrites)this.captures.get(r)!==i.capture&&this.pendingWrites.delete(r);for(const r of[!0,!1])for(const[i,n]of this.captures){if(this.pendingWrites.size>=yf)break;const s=this.persistenceOffers.get(n);this.visiblePageIds.has(i)===r&&s&&!this.persistenceAttempted.has(n)&&!this.pendingWrites.has(i)&&this.pendingWrites.set(i,s)}this.pendingWrites.size!==0&&(this.persistenceTimer=setTimeout(()=>{this.persistenceTimer=null,this.persistNextCapture()},0))}}persistNextCapture(){var g,p,v;const e=this.persistence;if(this.disposed||this.readbackBusy||!(e!=null&&e.cache.enabled)||e.cache.busy||typeof this.renderer.readRenderTargetPixelsAsync!="function")return;const r=[...this.pendingWrites.entries()].find(([S,_])=>this.captures.get(S)===_.capture);if(!r){this.pendingWrites.clear();return}const[i,n]=r,s=((g=this.restoreRequests.get(i))==null?void 0:g.page)??n.page,o=e.identity(s,n.capture.samples);if(s.ready===!1||!o||$e(o)!==n.key){this.pendingWrites.delete(i),this.persistenceAttempted.add(n.capture),this.schedulePersistence();return}const{capture:a}=n,c=a.width*a.height*16;if(c>Po||this.memoryBytes+c*2>jn){this.pendingWrites.delete(i),this.persistenceAttempted.add(a),this.schedulePersistence();return}const l=this.persistenceGeneration,u={target:null,pixels:null,reading:null},d=()=>{const S=this.renderer,_=S.getRenderTarget(),M=S.getActiveCubeFace(),D=S.getActiveMipmapLevel(),C=S.getViewport(new se),R=S.getScissor(new se),I=S.getScissorTest(),F=S.autoClear,b=this.copyQuad.material;try{u.target=new Ye(a.width,a.height,{format:Ur,type:Tt,depthBuffer:!1,minFilter:Pe,magFilter:Pe}),S.initRenderTarget(u.target),u.pixels=new Float32Array(a.width*a.height*4),this.packMaterial.uniforms.visibility.value=a.visibility,this.packMaterial.uniforms.depth.value=a.depth,this.copyQuad.material=this.packMaterial,S.autoClear=!1,S.setRenderTarget(u.target),S.setViewport(new se(0,0,a.width,a.height)),S.setScissorTest(!1),S.render(this.copyScene,this.copyCamera),u.reading=S.readRenderTargetPixelsAsync(u.target,0,0,a.width,a.height,u.pixels)}finally{this.copyQuad.material=b,S.setRenderTarget(_,M,D),S.setViewport(C),S.setScissor(R),S.setScissorTest(I),S.autoClear=F}};try{if(e.runIdleRender){if(!e.runIdleRender(d)&&!u.target)return}else d()}catch{(p=u.target)==null||p.dispose(),this.pendingWrites.delete(i),this.persistenceAttempted.add(a),this.schedulePersistence();return}if(!u.reading||!u.target||!u.pixels){(v=u.target)==null||v.dispose();return}const m=u.target,f=u.pixels;this.pendingWrites.delete(i),this.persistenceAttempted.add(a),this.readbackBusy=!0,this.readbackBytes=c*2,u.reading.then(async()=>{var M;const S=((M=this.restoreRequests.get(i))==null?void 0:M.page)??n.page,_=e.identity(S,a.samples);this.disposed||l!==this.persistenceGeneration||this.persistence!==e||S.ready===!1||!_||$e(_)!==n.key||await e.cache.writePacked(n.identity,{width:a.width,height:a.height,rgba:f,captureMatrix:[...a.matrix.elements],crop:a.crop.toArray(),worldBasis:n.worldBasis})}).catch(()=>{}).finally(()=>{var S;m.dispose(),this.readbackBusy=!1,this.readbackBytes=0,this.disposed||((S=e.requestRepaint)==null||S.call(e),this.schedulePersistence())})}canReplay(e){var i;const r=this.captures.get(e.id);if(!r||r.presentationKey!==(e.presentationKey??e.contentKey??e.revision))return!1;if(r.restored){const n=(i=this.persistence)==null?void 0:i.identity(e,r.samples),s=r.persistentIdentity;if(e.captureSize&&s)return!!(n&&n.source===s.source&&n.dateTime===s.dateTime&&n.corridor===s.corridor&&n.geometryFingerprint===s.geometryFingerprint&&n.samples===s.samples);if(!n||$e(n)!==r.persistentKey)return!1}return!0}activate(e){const r=this.captures.get(e.id);this.captures.delete(e.id),this.captures.set(e.id,r),this.uniforms.carmaRetainedMatrix.value.copy(r.matrix),this.uniforms.carmaRetainedCrop.value.copy(r.crop),this.uniforms.carmaRetainedColor.value=r.visibility,this.uniforms.carmaRetainedDepth.value=r.depth,this.matchingPages+=1,this.replayCount+=1,this.uniforms.carmaRetainedCount.value=1;const i=e.receiverBounds;this.uniforms.carmaRetainedBounds.value[0].set(i.min.x,i.min.z,i.max.x,i.max.z),this.uniforms.carmaRetainedEnabled.value=!0}renderNative(e,r,i){if(r.length===0)return i(),new Set;this.configureScene(e);const n=new Map(r.filter(u=>u.receiverObjectId!==void 0&&this.canPresent(u)).map(u=>[u.receiverObjectId,u])),s=[],o=new Map;e.traverseVisible(u=>{const d=u;if(!d.isMesh)return;let m;for(let f=d;f&&(m=n.get(f.id),!m);f=f.parent);s.push({mesh:d,page:m});for(const f of Array.isArray(d.material)?d.material:[d.material]){let g=o.get(f);g||o.set(f,g=new Set),g.add(m==null?void 0:m.id)}});const a=new Set;for(const u of o.values())if(!(u.size<2))for(const d of u)d!==void 0&&a.add(d);const c=new Set,l=[];for(const{mesh:u,page:d}of s){const m=u.onBeforeRender,f=d!==void 0&&!a.has(d.id);u.onBeforeRender=(...g)=>{m.call(u,...g),this.uniforms.carmaRetainedEnabled.value=!1,f&&this.activate(d)},f&&c.add(d.id),l.push(()=>{u.onBeforeRender=m})}this.uniforms.carmaRetainedEnabled.value=!1;try{return i(),c}finally{this.uniforms.carmaRetainedEnabled.value=!1;for(const u of l)u()}}render(e,r,i,n){if(!this.canPresent(r))return n();this.configureScene(e),this.activate(r);try{return n()}finally{this.uniforms.carmaRetainedEnabled.value=!1}}capture(e,r){this.captureSupported=!0,this.configureScene(e),this.uniforms.carmaCaptureVisibility.value=!0;try{return r()}finally{this.uniforms.carmaCaptureVisibility.value=!1}}configureScene(e){e.traverseVisible(r=>{const i=r;if(!(!i.isMesh||!i.receiveShadow)){if(i.isInstancedMesh||i.isSkinnedMesh){this.captureSupported=!1;return}for(const n of Array.isArray(i.material)?i.material:[i.material]){if(this.unsupportedMaterials.has(n)&&(this.captureSupported=!1),!(n.isMeshStandardMaterial||n.isMeshLambertMaterial||n.isMeshPhongMaterial)||n.transparent){this.captureSupported=!1;continue}this.materials.has(n)||this.configure(n)}}})}configure(e){const r=e.onBeforeCompile,i=e.customProgramCacheKey,n=this.uniforms,s=(l,u)=>{r.call(e,l,u);const d=/getShadow\( directionalShadowMap\[ i \][^;]+?\)/;if(!l.vertexShader.includes("#include <common>")||!l.vertexShader.includes("#include <project_vertex>")||!l.fragmentShader.includes("#include <common>")||!l.fragmentShader.includes("#include <lights_fragment_begin>")||!l.fragmentShader.includes("#include <dithering_fragment>")||!d.test(es.lights_fragment_begin)){this.unsupportedMaterials.add(e),this.captureSupported=!1;return}this.unsupportedMaterials.delete(e),Object.assign(l.uniforms,n),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
uniform mat4 carmaRetainedMatrix;
varying vec4 vCarmaRetainedClip;
varying vec2 vCarmaRetainedWorld;
`).replace("#include <project_vertex>",`#include <project_vertex>
vec4 retainedWorld = modelMatrix * vec4(transformed, 1.0);
vCarmaRetainedClip = carmaRetainedMatrix * retainedWorld;
vCarmaRetainedWorld = retainedWorld.xz;
`),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform bool carmaRetainedEnabled;
uniform bool carmaCaptureVisibility;
uniform sampler2D carmaRetainedColor;
uniform sampler2D carmaRetainedDepth;
uniform vec4 carmaRetainedCrop;
uniform int carmaRetainedCount;
uniform vec4 carmaRetainedBounds[${Cr}];
varying vec4 vCarmaRetainedClip;
varying vec2 vCarmaRetainedWorld;
float carmaRetainedCoverage(float fallbackCoverage) {
  vec3 ndc = vCarmaRetainedClip.xyz / vCarmaRetainedClip.w;
  vec2 uv = ndc.xy * 0.5 + 0.5;
  uv = (uv - carmaRetainedCrop.xy) / carmaRetainedCrop.zw;
  if (!carmaRetainedEnabled || carmaCaptureVisibility || vCarmaRetainedClip.w <= 0.0) return fallbackCoverage;
  bool owned = false;
  for (int i = 0; i < ${Cr}; i++) {
    if (i >= carmaRetainedCount) break;
    vec4 b = carmaRetainedBounds[i];
    if (vCarmaRetainedWorld.x >= b.x && vCarmaRetainedWorld.y >= b.y &&
        vCarmaRetainedWorld.x < b.z && vCarmaRetainedWorld.y < b.w) owned = true;
  }
  if (owned && all(greaterThanEqual(uv, vec2(0.0))) && all(lessThanEqual(uv, vec2(1.0)))) {
    float depth = texture2D(carmaRetainedDepth, uv).r;
    // Depth is only a capture-coverage marker. Per-fragment depth matching
    // rejected valid triangle-edge samples and exposed hard-shadow patches.
    // Baked visibility intentionally survives observer motion; see
    // BAKED-VISIBILITY-20260909 in three/TILED_SHADOW_PAGES.md.
    if (depth < 1.0) {
      return texture2D(carmaRetainedColor, uv).r;
    }
  }
  return fallbackCoverage;
}
`);const m=es.lights_fragment_begin.replace(d,f=>`(carmaCapturedCoverage = ${f}, carmaRetainedCoverage(carmaCapturedCoverage))`);l.fragmentShader=l.fragmentShader.replace("#include <lights_fragment_begin>",`float carmaCapturedCoverage = 1.0;
${m}`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
if (carmaCaptureVisibility) gl_FragColor.rgb = vec3(carmaCapturedCoverage);`)},o=()=>`${i.call(e)}|retained-corridor-visibility-v4`;e.onBeforeCompile=s,e.customProgramCacheKey=o,e.needsUpdate=!0;const a=()=>{e.onBeforeCompile===s&&(e.onBeforeCompile=r),e.customProgramCacheKey===o&&(e.customProgramCacheKey=i),e.removeEventListener("dispose",c),e.needsUpdate=!0},c=()=>{a(),this.materials.delete(e)};e.addEventListener("dispose",c),this.materials.set(e,a)}dispose(){this.disposed=!0,this.setPersistence(void 0);for(const e of this.captures.values())Ir(e);this.captures.clear(),this.uniforms.carmaRetainedEnabled.value=!1,this.uniforms.carmaRetainedColor.value=null,this.uniforms.carmaRetainedDepth.value=null,this.copyQuad.geometry.dispose(),this.copyMaterial.dispose(),this.downsampleMaterial.dispose(),this.packMaterial.dispose();for(const e of this.materials.values())e();this.materials.clear()}}const Bt=64,_i=512*1024**2,Je={inactive:"inactive",dimensions:"dimensions",budget:"budget",msaa:"msaa",format:"format",receivers:"receivers",pages:"pages",renderer:"renderer",disposed:"disposed"},Oo=`
  out vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,Tf=`
  layout(location = 0) out highp vec4 outColor;
  in vec2 vUv;
  uniform sampler2D tPrevious;
  uniform sampler2D tReference;
  uniform sampler2D tReferenceDepth;
  uniform sampler2D tSample;
  uniform sampler2D tSampleDepth;
  uniform mat4 uInverseViewProjection;
  uniform vec4 uBounds[${Bt}];
  uniform int uBoundsCount;
  uniform bool uRefresh;
  uniform bool uResetAll;
  uniform float uWeights[${Bt}];
  void main() {
    vec4 reference = texture(tReference, vUv);
    float depth = texture(tReferenceDepth, vUv).r;
    if (uResetAll || depth >= 1.0) {
      outColor = reference;
      return;
    }
    vec4 position = uInverseViewProjection * vec4(vUv * 2.0 - 1.0, depth * 2.0 - 1.0, 1.0);
    vec2 world = position.xz / position.w;
    bool owned = false;
    float weight = 0.0;
    for (int i = 0; i < ${Bt}; i++) {
      if (i >= uBoundsCount) break;
      vec4 bounds = uBounds[i];
      if (world.x >= bounds.x && world.y >= bounds.y &&
        world.x < bounds.z && world.y < bounds.w) {
        owned = true;
        weight = uWeights[i];
        break;
      }
    }
    vec4 previous = texture(tPrevious, vUv);
    if (!owned) {
      outColor = previous;
    } else if (uRefresh) {
      outColor = reference;
    } else {
      float sampleDepth = texture(tSampleDepth, vUv).r;
      // Screen rectangles overlap. Only the camera's nearest actual surface
      // belongs to this update, never a hidden receiver from another page.
      outColor = abs(sampleDepth - depth) <= 0.000001
        ? mix(previous, texture(tSample, vUv), weight)
        : previous;
    }
  }
`,_f=`
#include <common>
#include <dithering_pars_fragment>
  layout(location = 0) out highp vec4 outColor;
  in vec2 vUv;
  uniform sampler2D tColor;
  uniform sampler2D tDepth;
  uniform bool uOutputDither;
  void main() {
    vec4 color = texture(tColor, vUv);
    if (color.a < 0.004) discard;
    #ifdef TONE_MAPPING
      color.rgb = toneMapping(color.rgb);
    #endif
    outColor = linearToOutputTexel(color);
    #ifdef DITHERING
      if (uOutputDither) outColor.rgb = dithering(outColor.rgb);
    #endif
    gl_FragDepth = texture(tDepth, vUv).r;
  }
`;class xf{constructor(e,r){this.renderer=e,this.ownsPresentation=r===void 0,this.presentation=r??new ul(e),this.quad.frustumCulled=!1,this.fullscreenScene.add(this.quad)}fullscreenScene=new Br;fullscreenCamera=new Ts(-1,1,1,-1,0,1);blendMaterial=new rr({glslVersion:Hr,vertexShader:Oo,fragmentShader:Tf,uniforms:{tPrevious:{value:null},tReference:{value:null},tReferenceDepth:{value:null},tSample:{value:null},tSampleDepth:{value:null},uInverseViewProjection:{value:new re},uBounds:{value:Array.from({length:Bt},()=>new se)},uBoundsCount:{value:0},uRefresh:{value:!1},uResetAll:{value:!1},uWeights:{value:new Float32Array(Bt).fill(1)}},depthTest:!1,depthWrite:!1,blending:yi});compositeMaterial=new rr({glslVersion:Hr,vertexShader:Oo,fragmentShader:_f,uniforms:{tColor:{value:null},tDepth:{value:null},uOutputDither:{value:!1}},dithering:!0,transparent:!0,blending:Xo,depthTest:!0,depthFunc:ac,depthWrite:!0});quad=new zr(new ys(2,2),this.blendMaterial);referenceTarget=null;sampleTarget=null;readTarget=null;writeTarget=null;pages=new Map;stateKey="";targetKey="";cursor=0;totalSamples=1;broken=!1;disposed=!1;allocatedBytes=0;lastFallbackReason=null;presentation;publishedStateKeys=new Map;publicationRetryMs=250;ownsPresentation;get pageProgress(){return[...this.pages].map(([e,r])=>({id:e,samples:r.samples,totalSamples:this.totalSamples,ready:r.page.ready!==!1,published:this.publishedStateKeys.get(e)===JSON.stringify([this.stateKey,r.page.revision])}))}get memoryBytes(){return this.allocatedBytes+this.presentation.memoryBytes}get fallbackReason(){return this.lastFallbackReason}render(e,r,i){var F,b;if(this.disposed)return this.fallback(Je.disposed);if(this.broken)return this.fallback(Je.renderer);if(!i.active)return this.stateKey="",this.lastFallbackReason=Je.inactive,null;const{width:n,height:s,samples:o}=i,a=Es((F=i.options)==null?void 0:F.format),c=((b=i.options)==null?void 0:b.msaaSamples)??oc.msaaSamples,l=n*s,u=i.visibilityOnly?er:Ur,d=i.visibilityOnly?1:4,m=l*(2*(a.bytesPerPixel*d/4+4)+2*a.accumulationBytesPerPixel*d/4);if(!Number.isInteger(n)||n<1||!Number.isInteger(s)||s<1||!Number.isInteger(o)||o<1||n>this.renderer.capabilities.maxTextureSize||s>this.renderer.capabilities.maxTextureSize)return this.fallback(Je.dimensions);if(i.maxRenderTargetPixels!==void 0&&(!(i.maxRenderTargetPixels>0)||l>i.maxRenderTargetPixels)||m+this.presentation.memoryBytes>_i)return this.fallback(Je.budget);if(a.format!==Ur)return this.fallback(Je.format);if(c!==0)return this.fallback(Je.msaa);if(!r.supportsOpaqueAccumulation)return this.fallback(Je.receivers);const f=r.accumulationPages.map(P=>{var $;return{...P,ready:P.ready!==!1&&((($=i.isPageReady)==null?void 0:$.call(i,P.id))??!0)}});if(f.length===0||f.length>Bt)return this.fallback(Je.pages);this.lastFallbackReason=null;const g=this.renderer,p=g.getRenderTarget(),v=g.getActiveCubeFace(),S=g.getActiveMipmapLevel(),_=g.getClearColor(new He),M=g.getClearAlpha(),D=g.autoClear,C=g.getViewport(new se),R=g.getScissor(new se),I=g.getScissorTest();try{g.autoClear=!1;const P=JSON.stringify([n,s,a.type,a.accumulationType,u]);if(this.targetKey!==P){this.releaseTargets();const U={type:a.type,format:u,minFilter:Pe,magFilter:Pe,depthBuffer:!0,samples:0};this.referenceTarget=new Ye(n,s,{...U,depthTexture:new nr(n,s,Ht)}),this.sampleTarget=new Ye(n,s,{...U,depthTexture:new nr(n,s,Ht)});const q={type:a.accumulationType,format:u,minFilter:Pe,magFilter:Pe,depthBuffer:!1};this.readTarget=new Ye(n,s,q),this.writeTarget=new Ye(n,s,q),this.targetKey=P,this.allocatedBytes=m}const $=JSON.stringify([i.viewKey,i.visibilityOnly?0:i.styleEpoch,o,P]),V=this.stateKey!==$,oe=new Set(f.map(({id:U})=>U)),O=[...this.pages.values()].filter(({page:U})=>!oe.has(U.id)).map(({page:U})=>U),k=[...V?f:f.filter(U=>{var N;const q=(N=this.pages.get(U.id))==null?void 0:N.page;return(q==null?void 0:q.revision)!==U.revision||(q==null?void 0:q.ready)===!1&&U.ready}),...O].flatMap(U=>[U.screenBounds,...this.pages.has(U.id)?[this.pages.get(U.id).page.screenBounds]:[]]),K=V?f:f.filter(U=>k.some(q=>this.overlaps(U.screenBounds,q)));this.blendMaterial.uniforms.uInverseViewProjection.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).invert(),V&&(this.pages.clear(),this.cursor=0);for(const U of O)this.pages.delete(U.id);for(const U of K)this.publishedStateKeys.delete(U.id);K.length>0&&(this.publicationRetryMs=250),this.cursor%=Math.max(1,f.length);for(const U of f){const q=this.pages.get(U.id);q?q.page=U:this.pages.set(U.id,{page:U,samples:0})}if(this.totalSamples=o,K.length>0||O.length>0){this.clearTarget(this.referenceTarget),r.renderSample(e,0,o),this.blend(K,!0,V,K.map(()=>1));for(const U of K)this.pages.get(U.id).samples=1}else{const U=[...this.pages.values()],q=performance.now(),N=i.maxPagesPerFrame??4,H=Number.isFinite(N)?Math.min(Bt,Math.max(1,Math.floor(N))):4,he=i.maxFrameCpuMilliseconds??4,De=Number.isFinite(he)?Math.max(0,he):4;let Ne=0;do{const ae=[],Ee=this.cursor;for(let Se=0;Se<U.length;Se+=1){const j=(Ee+Se)%U.length,Q=U[j];if(!(Q.samples>=o||Q.page.ready===!1)){if(ae.length===0&&this.clearTarget(this.sampleTarget),!r.renderPageSample(e,Q.page.id,Q.samples,o))return this.fallback(Je.pages);if(ae.push(Q),Ne+=1,this.cursor=(j+1)%U.length,Ne>=H||performance.now()-q>=De)break}}if(ae.length===0)break;this.blend(ae.map(({page:Se})=>Se),!1,!1,ae.map(Se=>1/(Se.samples+1)));for(const Se of ae)Se.samples+=1}while(Ne<H&&performance.now()-q<De)}this.stateKey=$,g.setRenderTarget(p,v,S),g.setViewport(C),g.setScissor(R),g.setScissorTest(I),this.quad.material=this.compositeMaterial;const fe=[...this.pages.values()].every(U=>U.samples>=o);this.compositeMaterial.uniforms.tColor.value=fe?this.readTarget.texture:this.referenceTarget.texture,this.compositeMaterial.uniforms.tDepth.value=this.referenceTarget.depthTexture,this.compositeMaterial.uniforms.uOutputDither.value=p===null,i.visibilityOnly||g.render(this.fullscreenScene,this.fullscreenCamera);let ce=!1;for(const{page:U,samples:q}of this.pages.values()){if(U.ready===!1||q<o)continue;const N=JSON.stringify([$,U.revision]);if(this.publishedStateKeys.get(U.id)!==N)try{this.presentation.publish(this.readTarget,this.referenceTarget,e,U,o)?this.publishedStateKeys.set(U.id,N):ce=!0}catch(H){ce=!0,console.error("[shadow-simulation] retaining previous corridor capture after copy failure",H)}}for(const U of this.publishedStateKeys.keys())oe.has(U)||this.publishedStateKeys.delete(U);const me=[...this.pages.values()].reduce((U,{page:q,samples:N})=>{const H=q.ready!==!1&&this.publishedStateKeys.get(q.id)===JSON.stringify([$,q.revision]);return U+(H?o:Math.min(N,o-1))},0),we=ce?this.publicationRetryMs:void 0;return this.publicationRetryMs=ce?Math.min(4e3,this.publicationRetryMs*2):250,{progress:me/(this.pages.size*o),settled:me===this.pages.size*o,...we===void 0?{}:{retryAfterMs:we},needsRepaint:[...this.pages.values()].some(U=>U.samples<o&&U.page.ready!==!1)}}catch(P){return this.broken=!0,console.error("[shadow-simulation] corridor accumulation failed; using direct rendering",P),this.fallback(Je.renderer)}finally{g.autoClear=D,g.setClearColor(_,M),g.setRenderTarget(p,v,S),g.setViewport(C),g.setScissor(R),g.setScissorTest(I)}}overlaps(e,r){return e.x<=r.x+r.z&&e.x+e.z>=r.x&&e.y<=r.y+r.w&&e.y+e.w>=r.y}clearTarget(e){this.renderer.setRenderTarget(e),this.renderer.setClearColor(0,0),this.renderer.clear(!0,!0,!1)}blend(e,r,i,n){const s=this.blendMaterial.uniforms;s.tPrevious.value=this.readTarget.texture,s.tReference.value=this.referenceTarget.texture,s.tReferenceDepth.value=this.referenceTarget.depthTexture,s.tSample.value=this.sampleTarget.texture,s.tSampleDepth.value=this.sampleTarget.depthTexture,s.uBoundsCount.value=e.length,e.forEach(({receiverBounds:a},c)=>s.uBounds.value[c].set(a.min.x,a.min.z,a.max.x,a.max.z)),s.uRefresh.value=r,s.uResetAll.value=i,s.uWeights.value.set(n),this.quad.material=this.blendMaterial,this.renderer.setRenderTarget(this.writeTarget),this.renderer.render(this.fullscreenScene,this.fullscreenCamera);const o=this.readTarget;this.readTarget=this.writeTarget,this.writeTarget=o}releaseTargets(){var e;for(const r of[this.referenceTarget,this.sampleTarget,this.readTarget,this.writeTarget])(e=r==null?void 0:r.depthTexture)==null||e.dispose(),r==null||r.dispose();this.referenceTarget=null,this.sampleTarget=null,this.readTarget=null,this.writeTarget=null,this.stateKey="",this.targetKey="",this.allocatedBytes=0,this.pages.clear()}releaseScratch(e=!1){e?(this.stateKey="",this.pages.clear()):this.releaseTargets(),this.publishedStateKeys.clear(),this.cursor=0}fallback(e){return this.lastFallbackReason=e,this.releaseTargets(),null}dispose(){this.disposed||(this.disposed=!0,this.releaseTargets(),this.ownsPresentation&&this.presentation.dispose(),this.quad.geometry.dispose(),this.blendMaterial.dispose(),this.compositeMaterial.dispose())}}const Lo=2e4;let Ef=0;var Ko;class bf{enabled=Xl((Ko=globalThis.location)==null?void 0:Ko.hostname);reportId=++Ef;nextCorridorId=0;labels=new Map;pending=new Map;timer;context;observe(e,r){var s;if(!this.enabled)return;const i=performance.now();for(const{id:o}of e)this.labels.has(o)||this.labels.set(o,`C${this.reportId}.${++this.nextCorridorId}`);this.context={total:e.length,ready:e.filter(o=>o.ready).length,completed:e.filter(o=>o.published).length,samples:e.reduce((o,a)=>o+a.samples,0),activeId:r.activeId?this.labels.get(r.activeId):null,memoryBytes:r.memoryBytes,fallbackReason:r.fallbackReason,publicationRetries:(s=r.publicationRetries)==null?void 0:s.map(([o,a])=>({id:this.labels.get(o),attempts:a.attempts,retryInMs:Math.max(0,Math.round(a.retryAt-i))}))};const n=new Set(e.map(({id:o})=>o));for(const o of this.pending.keys())n.has(o)||this.pending.delete(o);for(const o of this.labels.keys())n.has(o)||this.labels.delete(o);for(const o of e){if(o.published){this.pending.delete(o.id);continue}const a=this.pending.get(o.id),c=!a||o.samples>a.progress.samples;this.pending.set(o.id,{progress:o,advancedAt:c?i:a.advancedAt,reported:c?!1:a.reported})}this.schedule()}pause(){clearTimeout(this.timer),this.timer=void 0,this.pending.clear()}schedule(){if(this.timer!==void 0)return;let e=1/0;for(const r of this.pending.values())r.reported||(e=Math.min(e,r.advancedAt+Lo));Number.isFinite(e)&&(this.timer=setTimeout(()=>{var n;this.timer=void 0;const r=performance.now(),i=[];for(const s of this.pending.values())s.reported||r-s.advancedAt<Lo||(s.reported=!0,i.push({...s.progress,id:this.labels.get(s.progress.id),file:(n=s.progress.id.match(/\/([^/"\\]+\.b3dm)/))==null?void 0:n[1],stalledMilliseconds:Math.round(r-s.advancedAt),waitingForReadiness:!s.progress.ready}));i.length>0&&console.warn("[shadow-simulation] corridors without progress for 20 seconds",JSON.stringify({corridors:i,scheduler:this.context})),this.schedule()},Math.max(0,e-performance.now())))}}class Rf{constructor(e){this.renderer=e,this.presentation=new ul(e),this.scratch=new xf(e,this.presentation)}presentation;scratch;captures=[];activeId=null;activeCapture=null;cursor=0;samples=1;disposed=!1;watchdog=new bf;publicationRetries=new Map;restoreOpportunities=new Map;allocationKey="";allocations=new Map;plans=new Map;get memoryBytes(){return this.scratch.memoryBytes}get fallbackReason(){return this.presentation.supportsCapture?this.scratch.fallbackReason:"receivers"}get capturePages(){return this.captures.map(({page:e})=>e)}get pageProgress(){const e=this.scratch.pageProgress;return this.captures.map(({page:r,plan:i,ready:n})=>{const s=n&&this.presentation.has(r,this.samples),o=e.find(({id:a})=>a===r.id);return{id:r.id,samples:s?this.samples:(o==null?void 0:o.samples)??0,totalSamples:this.samples,ready:n,published:s,limited:i.limited,width:i.width,height:i.height}})}updateCaptures(e,r,i,n=!0){var g;const s=gf(e),o=Es((g=i.options)==null?void 0:g.format),a=2*(o.bytesPerPixel/4+4)+2*o.accumulationBytesPerPixel/4+8,c=Math.max(1,Math.floor(Math.min(i.maxRenderTargetPixels??i.width*i.height,_i/2/a))),l=r.accumulationPages.map(p=>{const v=this.plans.get(p.id),S=(v==null?void 0:v.orientation)??s,_={groundTexelTargetMeters:p.groundTexelTargetMeters??1,maximumDimension:this.renderer.capabilities.maxTextureSize,maximumPixels:c},M=JSON.stringify([p.receiverBounds.min,p.receiverBounds.max,S.toArray(),_]),D=(v==null?void 0:v.inputs)===M?v.plan:ff(p.receiverBounds,S,_);return this.plans.set(p.id,{inputs:M,plan:D,orientation:S}),D.camera.layers.mask=e.layers.mask,{page:p,plan:D}}),u=l.find(({page:p})=>{var v;return this.activeId===p.id&&((v=this.activeCapture)==null?void 0:v.page.id)===p.id&&this.activeCapture.page.contentKey===JSON.stringify([p.contentKey??p.revision,this.activeCapture.plan.key])}),d=u?this.activeCapture.plan:null,m=JSON.stringify(l.map(({page:p,plan:v})=>[p.id,v.key,p.screenBounds.z*p.screenBounds.w]));if(m!==this.allocationKey){const p=new Map(pf(l.filter(({page:v})=>v.id!==(u==null?void 0:u.page.id)).map(({page:v,plan:S})=>({id:v.id,plan:S,screenArea:v.screenBounds.z*v.screenBounds.w})),gs-(d?d.width*d.height*8:0)));u&&d&&p.set(u.page.id,d),this.allocationKey=m,this.allocations=p}this.captures=l.map(({page:p,plan:v})=>{var D;const S=this.allocations.get(p.id)??v,_=JSON.stringify([p.contentKey??p.revision,S.key]),M=(!n||p.ready!==!1)&&(((D=i.isPageReady)==null?void 0:D.call(i,p.id))??!0);return{page:{...p,ready:M,captureKey:JSON.stringify([S.camera.quaternion.toArray(),S.width,S.height]),captureSize:{width:S.width,height:S.height},contentKey:_,revision:_,screenBounds:new se(0,0,1,1)},plan:S,ready:M}});const f=new Set(this.captures.map(({page:p})=>p.id));for(const p of this.plans.keys())f.has(p)||this.plans.delete(p);for(const[p,v]of this.publicationRetries){const S=this.captures.find(({page:_})=>_.id===p);(!S||S.page.contentKey!==v.contentKey)&&this.publicationRetries.delete(p)}this.presentation.beginFrame(this.capturePages);for(const{page:p,plan:v}of this.captures)this.presentation.prepareRestore(p,i.samples,new re().multiplyMatrices(v.camera.projectionMatrix,v.camera.matrixWorldInverse));i.active&&this.reportProgress()}reportProgress(){this.watchdog.enabled&&this.watchdog.observe(this.pageProgress,{activeId:this.activeId,memoryBytes:this.memoryBytes,fallbackReason:this.fallbackReason,publicationRetries:[...this.publicationRetries.entries()]})}yieldForRestore(e,r){if(!this.presentation.isRestorePending(e,r))return!1;const i=JSON.stringify([e.id,r]),n=e.contentKey??e.revision;if(this.restoreOpportunities.get(i)===n)return!1;if(this.restoreOpportunities.set(i,n),this.restoreOpportunities.size>1024){const s=this.restoreOpportunities.keys().next().value;s!==void 0&&this.restoreOpportunities.delete(s)}return!0}render(e,r,i){var m;if(this.disposed)return null;if(!i.active)return this.watchdog.pause(),null;if(this.samples=i.samples,this.updateCaptures(e,r,i),!this.presentation.supportsCapture)return this.scratch.releaseScratch(),this.activeId=null,null;const n=performance.now();let s,o=this.captures.find(({page:f})=>f.id===this.activeId);const a=o&&!o.ready&&this.captures.some(({page:f,ready:g})=>g&&f.id!==(o==null?void 0:o.page.id)&&!this.presentation.has(f,i.samples));if((!o||a||this.presentation.has(o.page,i.samples))&&(this.scratch.releaseScratch(!0),this.activeId=null,o=void 0),o){const f=this.publicationRetries.get(o.page.id);f&&f.retryAt>n&&(s=Math.ceil(f.retryAt-n))}if(!o&&this.captures.length>0)for(let f=0;f<this.captures.length;f+=1){const g=(this.cursor+f)%this.captures.length,p=this.captures[g];if(!p.ready||this.presentation.has(p.page,i.samples)||this.yieldForRestore(p.page,i.samples))continue;const v=this.publicationRetries.get(p.page.id);if(v&&v.retryAt>n){s=Math.min(s??1/0,Math.ceil(v.retryAt-n));continue}o=p,s=void 0,this.activeId=p.page.id,this.activeCapture=p,this.cursor=(g+1)%this.captures.length;break}let c=null;if(o!=null&&o.ready&&s===void 0){this.activeCapture=o;const{page:f,plan:g}=o,p=(v,S,_)=>r.renderPageSample(v,f.id,S,_,f.screenBounds);if(c=this.scratch.render(g.camera,{accumulationPages:[f],supportsOpaqueAccumulation:r.supportsOpaqueAccumulation,renderSample:p,renderPageSample:(v,S,_,M)=>p(v,_,M)},{...i,width:g.width,height:g.height,viewKey:g.key,visibilityOnly:!0,isPageReady:void 0,maxPagesPerFrame:i.maxPagesPerFrame??4}),c!=null&&c.settled)this.publicationRetries.delete(f.id),this.scratch.releaseScratch(!0),this.activeId=null;else if((c==null?void 0:c.retryAfterMs)!==void 0){const v=(((m=this.publicationRetries.get(f.id))==null?void 0:m.attempts)??0)+1;s=Math.max(250,c.retryAfterMs);const S=v>=3;S&&(s=Math.max(1e3,s)),this.publicationRetries.set(f.id,{contentKey:f.contentKey,attempts:S?0:v,retryAt:n+s}),S&&(this.scratch.releaseScratch(),this.activeId=null,this.captures.some(({page:_,ready:M})=>{var D;return M&&_.id!==f.id&&!this.presentation.has(_,i.samples)&&(((D=this.publicationRetries.get(_.id))==null?void 0:D.retryAt)??0)<=n})&&(s=void 0))}if(!c)return null}!this.activeId&&!this.captures.some(({page:f,ready:g})=>g&&!this.presentation.has(f,i.samples))&&this.scratch.releaseScratch();const l=this.pageProgress;this.reportProgress();const u=l.reduce((f,g)=>f+(g.published?i.samples:Math.min(g.samples,i.samples-1)),0),d=l.length*i.samples;return{progress:d>0?u/d:1,settled:d===u,needsRepaint:l.some(f=>f.ready&&!f.published)&&s===void 0,...s===void 0?{}:{retryAfterMs:s}}}renderHard(e,r,i){var R;if(this.disposed||!i.active)return{published:0,needsRepaint:!1};if(this.updateCaptures(e,r,{...i,samples:1},i.isPageReady===void 0),!r.supportsOpaqueAccumulation||!this.presentation.supportsCapture||!this.renderer.extensions.has("EXT_color_buffer_float"))return{published:0,needsRepaint:!1};const n=new Map(this.captures.map(({page:I})=>[I.id,this.presentation.getCapturedSize(I.id)])),s=this.captures.reduce((I,{page:F,plan:b})=>{const P=n.get(F.id);return I+Math.max(b.width*b.height,P?P.width*P.height:0)*8},0)>gs,o=({page:I,plan:F})=>{const b=n.get(I.id);return b?(b.width*b.height-F.width*F.height)*8:0},a=this.captures.filter(({page:I,plan:F,ready:b})=>{if(!b)return!1;const P=n.get(I.id);return this.presentation.hasAtLeast(I,1)&&(!s||!P||P.width*P.height<=F.width*F.height)?!1:!(P&&P.samples>1&&!s&&(P.width!==F.width||P.height!==F.height)&&this.presentation.canReplay(I))});s&&a.sort((I,F)=>o(F)-o(I));const c=a.find(({page:I})=>!this.yieldForRestore(I,1));if(!c)return{published:0,needsRepaint:a.length>0};const{page:l,plan:u}=c;if(s&&this.presentation.hasAtLeast(l,1)&&o(c)>0){const I=n.get(l.id),F=Math.max(u.width,Math.ceil(I.width/2))*Math.max(u.height,Math.ceil(I.height/2))*8;if(this.memoryBytes+F>_i)return{published:0,needsRepaint:!1,retryAfterMs:1e3};try{const b=this.presentation.downsample(l,u.width,u.height);return{published:b?1:0,needsRepaint:b,...b?{}:{retryAfterMs:1e3}}}catch{return{published:0,needsRepaint:!1,retryAfterMs:1e3}}}if(this.memoryBytes+u.width*u.height*16>_i)return{published:0,needsRepaint:!1,retryAfterMs:1e3};const d=this.renderer,m=d.getRenderTarget(),f=d.getActiveCubeFace(),g=d.getActiveMipmapLevel(),p=d.getViewport(new se),v=d.getScissor(new se),S=d.getScissorTest(),_=d.autoClear,M=d.getClearColor(new He),D=d.getClearAlpha(),C=new Ye(u.width,u.height,{type:Tt,format:er,minFilter:Pe,magFilter:Pe,samples:0,depthTexture:new nr(u.width,u.height,Ht)});try{d.initRenderTarget(C),d.autoClear=!1,d.setRenderTarget(C),d.setViewport(new se(0,0,u.width,u.height)),d.setScissorTest(!1),d.setClearColor(0,0),d.clear(!0,!0,!1);const F=r.renderPageSample(u.camera,l.id,0,1,l.screenBounds)&&this.presentation.publish(C,C,u.camera,l,1);return{published:F?1:0,needsRepaint:F&&a.length>1,...F?{}:{retryAfterMs:1e3}}}catch(I){return console.warn("[shadow-simulation] retaining completed corridor after hard-stage capture failure",I),{published:0,needsRepaint:!1,retryAfterMs:1e3}}finally{d.setRenderTarget(m,f,g),d.setViewport(p),d.setScissor(v),d.setScissorTest(S),d.setClearColor(M,D),d.autoClear=_,(R=C.depthTexture)==null||R.dispose(),C.dispose()}}pausePending(){this.watchdog.pause()}cancelPending(){this.watchdog.pause(),this.activeId!==null&&this.scratch.releaseScratch(),this.activeId=null,this.publicationRetries.clear(),this.restoreOpportunities.clear()}dispose(){this.disposed||(this.disposed=!0,this.watchdog.pause(),this.scratch.dispose(),this.presentation.dispose(),this.captures=[],this.plans.clear(),this.allocations=new Map,this.publicationRetries.clear(),this.restoreOpportunities.clear())}}const Af=750,Mf=5e3,Fo=new Set,Cf=t=>{const e=Zl({assetUrl:t,production:!0});let r=null,i=!1,n=!1,s=0,o=null;const a=()=>{if(r&&(r.onmessage=null,r.onerror=null,r.onmessageerror=null,r.terminate(),r=null),o){const d=o;o=null,clearTimeout(d.timer),d.finish(null)}},c=()=>{n=!0,a()},l=(d,m=[])=>{if(!e||i||n||o||typeof Worker>"u")return Promise.resolve(null);try{return r||(r=new Worker(new URL("https://carma-pr-deployments.github.io/pr-871-geoportal/assets/shadow-corridor-cache.worker-CZjAKBcr.js",import.meta.url),{type:"module"}),r.onerror=c,r.onmessageerror=c,r.onmessage=f=>{var p;if(!o||((p=f.data)==null?void 0:p.id)!==o.id)return;const g=o;o=null,clearTimeout(g.timer),g.finish(f.data)}),new Promise(f=>{const g=setTimeout(c,d.operation===fi.read?Af:Mf);o={id:d.id,timer:g,finish:f};try{r.postMessage(d,m)}catch{c()}})}catch{return c(),Promise.resolve(null)}},u={cancelPending:a,get enabled(){return!!(e&&!i&&!n&&typeof Worker<"u")},get busy(){return o!==null},async read(d){const m=$e(d);if(!m)return null;const f=await l({id:++s,producerAssetUrl:e??"",identity:d,operation:fi.read}),g=f==null?void 0:f.record;return!i&&(g==null?void 0:g.schema)===Hi.schema&&$e(g.identity)===m&&Do(g)?g:null},async write(d,m,f){if(!$e(d)||!Do(m))return!1;const g=[m.visibility,m.depth];if(g.some(v=>!(v.buffer instanceof ArrayBuffer)||v.byteOffset!==0||v.byteLength!==v.buffer.byteLength))return!1;const p=await l({id:++s,producerAssetUrl:e??"",identity:d,operation:fi.write,capture:m,costs:f},[...new Set(g.map(v=>v.buffer))]);return!i&&(p==null?void 0:p.written)===!0},async writePacked(d,m,f){if(!$e(d)||!vf(m)||!(m.rgba.buffer instanceof ArrayBuffer)||m.rgba.byteOffset!==0||m.rgba.byteLength!==m.rgba.buffer.byteLength)return!1;const g=await l({id:++s,producerAssetUrl:e??"",identity:d,operation:fi.writePacked,capture:m,costs:f},[m.rgba.buffer]);return!i&&(g==null?void 0:g.written)===!0},dispose(){i=!0,a(),Fo.delete(u)}};return Fo.add(u),u};class If{constructor(e,r,i){this.scene=e,this.renderer=r,this.host=i,this.frameCache=new Vu(r),this.pages=new uf(e,r,i.maximumMapSize**2*8*2,i.maximumMapSize,i.frame),this.accumulation=new Rf(r),i.worldBasis&&i.corridorRevision&&i.dateTimeKey&&this.accumulation.presentation.setPersistence({cache:this.persistentCache,identity:(n,s)=>{var u,d,m;const o=this.pages.getPageGeometry(n.id),a=(u=i.dateTimeKey)==null?void 0:u.call(i);if(!o||!a||!n.captureKey)return null;const c=s===1?(d=i.receiverStageError)==null?void 0:d.call(i,n.receiverBounds):void 0,l=(m=i.corridorRevision)==null?void 0:m.call(i,o.casterBounds,c,n.receiverBounds);return l?{source:"shared-scene-corridor-v2",dateTime:a,corridor:n.id,resolution:JSON.stringify([o.width,o.height,n.captureKey]),geometryFingerprint:l,samples:s}:null},worldBasis:i.worldBasis,runIdleRender:i.runIdleRender,requestRepaint:i.requestRepaint})}pages;viewKey="";idleStats=null;accumulation;persistentCache=Cf(import.meta.url);accumulationSettled=!1;viewport=new Mt(1,1);lastFrame=null;frameCache;presentedPageIds=new Set;casterRevisionsDirty=!0;casterRevisionCursor=0;hardRetryTimer=null;update(e,r,i,n,s=r.renderCamera){this.viewport.copy(r.viewport);const o=JSON.stringify([e.map(({id:a,bounds:c,receiverObjectId:l})=>[a,c.min,c.max,l]),s.projectionMatrix.elements,s.matrixWorldInverse.elements,r.viewport,i,n]);o!==this.viewKey&&(this.pages.setView(e,s,r.viewport,n,i,this.host.receiverBiasLimit),this.viewKey=o,this.casterRevisionsDirty=!0,this.casterRevisionCursor=0)}updatePresentation(e,r=e.renderCamera){this.viewport.copy(e.viewport),this.pages.updatePresentation(r)}invalidateContent(e){(e==null?void 0:e.length)!==0&&(this.casterRevisionsDirty=!0,this.casterRevisionCursor=0,this.frameCache.invalidate(),e?e.length>0&&this.pages.invalidateCasters(e):this.pages.clearCache())}async prewarm({cells:e,frame:r,lighting:i,targetPixels:n,samples:s,prepare:o,signal:a,yieldToInput:c=hf,planningCamera:l}){if(a.aborted)return null;this.idleStats=null,this.pages.setPrewarmView(e,l??r.renderCamera,r.viewport,n,i,s);try{return this.idleStats=await df({pages:this.pages.prewarmPages,signal:a,prepare:o,yieldToInput:c,render:(u,d,m)=>{if(d!=null&&d.parent)throw new Error("Idle caster lease must own an unmounted group");const f=this.host.light.visible;this.host.light.visible=!1,d&&this.scene.add(d);try{let g=null;const p=()=>{g=this.pages.prewarmNext(r.renderCamera,u,{signal:m})};return this.host.runIdleRender?this.host.runIdleRender(p):p(),g??{pageId:u,rendered:0,cachedSamples:0,totalSamples:s,complete:!1,budgetLimited:!1,aborted:!0}}finally{d&&this.scene.remove(d),this.host.light.visible=f}}}),this.idleStats}finally{this.pages.clearPrewarmView()}}renderProgressive(e,r){if(this.lastFrame=r,!r.active)return this.pausePending(),null;if(this.pages.accumulationPages.length===0)return this.accumulationSettled=!1,null;const i=this.renderWithHost(e,()=>{const o=this.captureHard(e);if(this.casterRevisionsDirty&&this.host.corridorRevision)return null;const a=this.accumulation.presentation.capture(this.scene,()=>this.accumulation.render(e,this.pages,{...r,visibilityOnly:!0,maxPagesPerFrame:Math.min(r.samples,64),maxFrameCpuMilliseconds:r.maxFrameCpuMilliseconds??2,isPageReady:c=>this.isPageReady(c,!1)}));return a&&this.renderContent(e,null,r.samples),a&&{...a,settled:a.settled&&!o.needsRepaint,needsRepaint:a.needsRepaint||o.needsRepaint}});if(!i)return this.accumulationSettled=!1,null;const n="retryAfterMs"in i?i.retryAfterMs:void 0;n!==void 0&&this.hardRetryTimer===null&&(this.hardRetryTimer=globalThis.setTimeout(()=>{var o,a;this.hardRetryTimer=null,(a=(o=this.host).requestRepaint)==null||a.call(o)},Math.max(1,n)));const s=i.settled&&!this.accumulationSettled;return this.accumulationSettled=i.settled,{...i,settled:s}}render(e,r,i,n=!0){return this.pages.accumulationPages.length===0?!1:(this.renderWithHost(e,()=>{n&&this.captureHard(e),this.renderContent(e,r,i,!n)}),!0)}cancelPending(e=!1){this.accumulation.cancelPending(),e&&this.accumulation.presentation.beginSolarTransition(),this.pausePending()}pausePending(){this.accumulation.pausePending(),this.hardRetryTimer!==null&&(globalThis.clearTimeout(this.hardRetryTimer),this.hardRetryTimer=null),this.accumulationSettled=!1}isPageReady(e,r){var n,s;const i=this.pages.getPageGeometry(e);return i?!this.host.isCorridorReady||this.host.isCorridorReady(i.casterBounds,r?(s=(n=this.host).receiverStageError)==null?void 0:s.call(n,i.receiverBounds):void 0,i.receiverBounds):!1}captureHard(e){var i,n,s,o,a,c;if(this.casterRevisionsDirty&&this.host.corridorRevision){const l=this.pages.accumulationPages,u=performance.now();let d=0;for(;this.casterRevisionCursor<l.length;){if(d>=4||d>0&&performance.now()-u>=4)return(n=(i=this.host).requestRepaint)==null||n.call(i),{published:0,needsRepaint:!0};const m=l[this.casterRevisionCursor++];d+=1;const f=this.pages.getPageGeometry(m.id);if(!f)continue;const g=this.host.corridorRevision(f.casterBounds,(o=(s=this.host).receiverStageError)==null?void 0:o.call(s,f.receiverBounds),f.receiverBounds);this.pages.setCasterRevision(m.id,g)&&this.frameCache.invalidate()}this.casterRevisionsDirty=!1,this.casterRevisionCursor=0}const r=this.accumulation.presentation.capture(this.scene,()=>{var l;return this.accumulation.renderHard(e,this.pages,{...this.lastFrame,width:this.viewport.x,height:this.viewport.y,viewKey:this.viewKey,styleEpoch:((l=this.lastFrame)==null?void 0:l.styleEpoch)??0,samples:1,active:!0,isPageReady:u=>this.isPageReady(u,!0)})});return r.needsRepaint&&((c=(a=this.host).requestRepaint)==null||c.call(a)),r.retryAfterMs!==void 0&&this.hardRetryTimer===null&&(this.hardRetryTimer=globalThis.setTimeout(()=>{var l,u;this.hardRetryTimer=null,(u=(l=this.host).requestRepaint)==null||u.call(l)},r.retryAfterMs)),r}renderContent(e,r,i,n=!1){var u,d,m,f,g;const s=this.accumulation.capturePages;this.accumulation.presentation.beginFrame(s);const o=s.map(p=>{const v=this.accumulation.presentation.canPresent(p);return{page:p,replay:v,ready:v||(!this.host.corridorRevision||!this.casterRevisionsDirty)&&this.isPageReady(p.id,!0)}});let a=!1;const c=()=>{this.presentedPageIds.clear();const p=this.host.light.visible,v=r===null&&o.some(({replay:S})=>S);this.host.light.visible=!0;try{let S=new Set;r===null?S=this.accumulation.presentation.renderNative(this.scene,o.filter(_=>_.replay).map(_=>_.page),()=>this.renderer.render(this.scene,e)):this.renderer.render(this.scene,e);for(const{page:_,replay:M,ready:D}of o){if(!D)continue;if(S.has(_.id)){this.presentedPageIds.add(_.id);continue}if(r===null&&!M){this.presentedPageIds.add(_.id);continue}if(n&&!M){this.presentedPageIds.add(_.id);continue}const C=n||v&&M;this.host.light.visible=C,this.accumulation.presentation.render(this.scene,_,i,()=>C?this.pages.renderPageColor(e,_.id):this.pages.renderPageSample(e,_.id,r??0,r===null?1:i))?this.presentedPageIds.add(_.id):a=!0}}finally{this.host.light.visible=p}};if((u=this.lastFrame)!=null&&u.active&&r===null&&this.accumulation.presentation.supportsCapture){const p=JSON.stringify([this.viewKey,e.projectionMatrix.elements,e.matrixWorldInverse.elements,e.layers.mask,this.lastFrame.styleEpoch,this.lastFrame.presentationRevision??"",((m=(d=this.host).visualEpoch)==null?void 0:m.call(d))??0,this.accumulation.presentation.revision,o.map(({page:v,replay:S,ready:_})=>[v.id,v.contentKey??v.revision,S,_])]);this.frameCache.render(p,this.lastFrame.width,this.lastFrame.height,c),a&&this.frameCache.invalidate()}else this.frameCache.invalidate(),c();const l=o.filter(({page:p,replay:v})=>this.presentedPageIds.has(p.id)&&(this.accumulation.presentation.hasAtLeast(p,1)||!v&&(r===null||i===1))).map(({page:p})=>p);l.length>0&&((g=(f=this.host).onPresentedPages)==null||g.call(f,l,s))}renderWithHost(e,r){const{renderer:i,host:n}=this,s=n.light.visible,o=n.sky.visible,a=n.overlay.visible,c=i.autoClear;n.light.visible=!1,i.autoClear=!1;try{o&&this.renderHostObject(n.sky,e),n.sky.visible=!1,n.overlay.visible=!1;const l=r();return l!==null&&a&&(n.overlay.visible=!0,this.renderHostObject(n.overlay,e)),l}finally{i.autoClear=c,n.light.visible=s,n.sky.visible=o,n.overlay.visible=a}}renderHostObject(e,r){const i=this.scene.children.filter(n=>n!==e&&n.visible);for(const n of i)n.visible=!1;try{this.renderer.render(this.scene,r)}finally{for(const n of i)n.visible=!0}}get pageLevels(){return this.pages.pageLevels}get stats(){return{...this.pages.stats,framePresentation:this.frameCache.stats,corridorAccumulation:{retained:this.accumulation.presentation.stats,pageSamples:this.accumulation.pageProgress,memoryBytes:this.accumulation.memoryBytes,fallbackReason:this.accumulation.fallbackReason},...this.idleStats?{idlePrewarm:this.idleStats}:{},...this.host.auditCorridors?{corridorAudit:this.host.auditCorridors(this.pages.accumulationPages.flatMap(e=>{const r=this.pages.getPageGeometry(e.id);return r?[{id:e.id,casterBounds:r.casterBounds,receiverBounds:r.receiverBounds}]:[]}))}:{}}}dispose(){this.hardRetryTimer!==null&&globalThis.clearTimeout(this.hardRetryTimer),this.hardRetryTimer=null,this.accumulation.dispose(),this.frameCache.dispose(),this.persistentCache.dispose(),this.pages.dispose()}}function Df(){const t=new WeakSet;return e=>{let r=!1;for(const i of e)if(!(!i.providesTerrain||!i.hasRenderableContent)&&(r=!0,t.has(i)||i.hasRenderableContent()))return t.add(i),!1;return r}}const $n=(t,e,r)=>JSON.stringify([t.min.toArray(),t.max.toArray(),e,r==null?void 0:r.min.toArray(),r==null?void 0:r.max.toArray()]),Nf=(t,e)=>{const r=new Map(t.map(s=>[s.id,s])),i=[],n=s=>i.push(new Be(new x(...s.minimum),new x(...s.maximum)));for(const s of e){const o=r.get(s.id);o&&s.minimum.every((c,l)=>c===o.minimum[l])&&s.maximum.every((c,l)=>c===o.maximum[l])||(o&&n(o),n(s)),r.delete(s.id)}for(const s of r.values())n(s);return i},Pf=(t,e,r)=>{const i=new Set(r.map(({id:n})=>n));return t.filter(n=>{if(n.loadReason===ir.SHADOW)return!1;const s=e.filter(({bounds:o})=>n.minimum[0]<o.max.x&&n.maximum[0]>o.min.x&&n.minimum[2]<o.max.z&&n.maximum[2]>o.min.z);return s.length>0&&s.every(({id:o})=>i.has(o))}).map(({id:n})=>n)},Of=(t,e,r)=>{if(![t,e,r].every(Number.isFinite)||r<=0)throw new RangeError("Invalid shared-scene Mercator basis");return new re().set(r,0,0,t,0,0,r,e,0,r,0,0,0,0,0,1)},Bo=(t,e,r)=>Ql(e.reduce((i,n)=>{if(n.loadReason===ir.SHADOW)return i;const[s,,o]=n.minimum,[a,,c]=n.maximum;return s<t.max.x&&a>t.min.x&&o<t.max.z&&c>t.min.z&&Number.isFinite(n.errorPixels)?Math.max(i,n.errorPixels):i},r),r),Lf=({stageErrorPixels:t,targetErrorPixels:e,groundTexelTargetMeters:r,finalBiasMeters:i,maximumCoarseBiasMeters:n,metersPerPixel:s=0})=>{const o=Math.max(i,Math.min(n,Math.max(0,s)*.1)),a=Math.max(1,Math.min(n/i,t/Math.max(e,.25)));return Math.max(o,Math.min(n,i*a,Math.max(i,r*2)))},Ff=({id:t,casterBounds:e,sunElevationDegrees:r,regions:i,volumes:n})=>{const s=new Set(i.flatMap(u=>u.selectedTileIds)),o=new Map(n.map(u=>[u.id,u])),a=[],c=[];let l=0;for(const u of s){const d=o.get(u);if(!d){a.push(u);continue}d.loadReason===ir.SHADOW&&(l+=1),e.intersectsBox(new Be(new x(...d.minimum),new x(...d.maximum)))||c.push(u)}return{id:t,ready:i.length>0&&i.every(u=>u.ready),selectedTiles:s.size,offscreenTiles:l,reviewCount:r>=10&&s.size>10,nearHorizon:r<10,exactPrismTested:i.length>0&&i.every(u=>u.receiverPrismTested),visitedNodes:i.reduce((u,d)=>u+d.visitedNodes,0),broadPhaseNodes:i.reduce((u,d)=>u+d.broadPhaseNodes,0),rejectedPrismNodes:i.reduce((u,d)=>u+d.rejectedPrismNodes,0),missingPublishedVolumes:a,outsideEnvelope:c,selectedTileIds:[...s].sort()}},Bf=1024,Hf=2048,Uf=4096,kf=1e6,Gf=2e6,Ho=(t,e=eu())=>{const r=Math.max(256,Math.floor(t)),i=Jl(e);return i===_a.PHONE?{maxShadowMapSize:Math.min(r,Bf),maxAccumulationPixels:kf}:i===_a.TABLET?{maxShadowMapSize:Math.min(r,Hf),maxAccumulationPixels:Gf}:{maxShadowMapSize:Math.min(r,Uf),maxAccumulationPixels:Number.POSITIVE_INFINITY}},zf=(t,e)=>{if(t===Number.POSITIVE_INFINITY)return t;const r=Es(e.format),i=e.msaaSamples??oc.msaaSamples,n=2*(r.bytesPerPixel+4)*(1+Math.max(0,i))+3*r.accumulationBytesPerPixel;return Math.min(t,Math.floor(256*1024*1024/n))},Uo=(t,e=bs,r=2560*1440,i=1)=>Math.floor(Math.max(256**2,Math.min(t**2,At[e].depthSize**2*(Number.isFinite(r)&&r>0?r/(2560*1440):1)*i**2))),ko=new WeakMap,Wf=t=>{const e=ko.get(t);if(e)return e;const r=t.getContext(),i=r.getInternalformatParameter(r.RENDERBUFFER,r.DEPTH_COMPONENT24,r.SAMPLES),n=o=>[0,...Array.from(r.getInternalformatParameter(r.RENDERBUFFER,o,r.SAMPLES)).filter(a=>i.includes(a))],s={maxTextureSize:t.capabilities.maxTextureSize,maxRenderbufferSize:r.getParameter(r.MAX_RENDERBUFFER_SIZE),hdrSamples:n(r.RGBA16F),sdrSamples:n(r.RGBA8)};return ko.set(t,s),s},Vf=(t,e)=>{if(t.shadowBufferFormat===Jt.HDR_32)return 0;const r=t.shadowMsaaSamples===tu?1/0:t.shadowMsaaSamples;return Math.max(0,...e.filter(i=>Number.isFinite(i)&&i<=r))},xt=new WeakMap,dl=t=>{let e=xt.get(t);return e||(e={snapshot:null,listeners:new Set,demandListeners:new Set},xt.set(t,e)),e},Vg=t=>{var e;return((e=xt.get(t))==null?void 0:e.snapshot)??null},jg=(t,e)=>{const r=dl(t),i=r.listeners.size===0;if(r.listeners.add(e),i)for(const n of r.demandListeners)n(!0);return()=>{if(!(!r.listeners.delete(e)||r.listeners.size>0)){r.snapshot=null;for(const n of r.demandListeners)n(!1);r.demandListeners.size===0&&xt.delete(t)}}},jf=(t,e)=>{const r=dl(t);return r.demandListeners.add(e),r.listeners.size>0&&e(!0),()=>{r.demandListeners.delete(e),r.listeners.size===0&&r.demandListeners.size===0&&xt.delete(t)}},vs=t=>{var e;return(((e=xt.get(t))==null?void 0:e.listeners.size)??0)>0},$g=(t,e)=>{const r=xt.get(t);if(r!=null&&r.listeners.size){r.snapshot=e;for(const i of r.listeners)i()}},Yn=t=>{const e=xt.get(t);if(e){e.snapshot=null;for(const r of e.listeners)r();e.listeners.size===0&&e.demandListeners.size===0&&xt.delete(t)}};let Ss;const Yg=t=>{Ss=t},$f=(...t)=>{const[e]=t;let r,i=!1,n=!1,s=null;const o=()=>{if(!(n||!vs(e)))return!r&&Ss&&(r=Ss(...t)),!r&&!i&&(i=!0,Vr(()=>import("./shadow-projection-debug-publisher-CZeKziOm.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9])).then(a=>{n||!vs(e)||(r=a.createShadowProjectionDebugPublisher(...t),r.setSnapshot(s),r.publish())}).catch(a=>{n||console.error("Unable to load shadow diagnostics",a)}).finally(()=>{i=!1})),r};return{publish:()=>{var a;return(a=o())==null?void 0:a.publish()},setSnapshot(a){var c;s=a,(c=o())==null||c.setSnapshot(a)},markStale:()=>{var a;return(a=o())==null?void 0:a.markStale()},reset(){s=null,r==null||r.reset()},dispose(){n=!0,s=null,r==null||r.dispose()}}},Go=.01,Yf=500,qn=1500,Kn=(t=bs)=>({lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,updateIntervalMs:At[t].targetFps?1e3/At[t].targetFps:0,targetFrameMs:At[t].targetFps?1e3/At[t].targetFps:0,depthScale:1,trial:null,adaptationBlocked:!1}),Xn=(t,e,r,{enabled:i=!0,allowCadenceReduction:n=!0}={})=>{var p,v;if(t.targetFrameMs===0)return t;if(!i)return t.lastFrameMs===null&&t.updateIntervalMs===t.targetFrameMs&&t.depthScale===1&&!t.adaptationBlocked?t:{...t,lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,updateIntervalMs:t.targetFrameMs,depthScale:1,trial:null,adaptationBlocked:!1};if(!r||!Number.isFinite(e))return t.lastFrameMs===null?t:{...t,lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,depthScale:1,trial:null,adaptationBlocked:!1};const s=t.lastFrameMs===null?0:e-t.lastFrameMs;if(s<=0)return{...t,lastFrameMs:e};const o=t.sampleDurationMs+s,a=t.sampleCount+1;if(o<Yf)return{...t,lastFrameMs:e,sampleDurationMs:o,sampleCount:a};const c=o/a,l=t.targetFrameMs;if(t.trial&&c>=t.trial.baselineFrameMs*.95||t.adaptationBlocked)return{...t,lastFrameMs:e,sampleDurationMs:0,sampleCount:0,trial:null,adaptationBlocked:!0,updateIntervalMs:((p=t.trial)==null?void 0:p.updateIntervalMs)??t.updateIntervalMs,depthScale:((v=t.trial)==null?void 0:v.depthScale)??t.depthScale};const m=c<l/1.2?t.recoveryDurationMs+o:0,f=n?c>l+Go?Math.min(l*4,t.updateIntervalMs+l):m>=qn?Math.max(l,t.updateIntervalMs-l):t.updateIntervalMs:l,g=c>l+Go&&(!n||t.updateIntervalMs>=l*4)?Math.max(.5,t.depthScale-.25):m>=qn?Math.min(1,t.depthScale+.25):t.depthScale;return{...t,lastFrameMs:e,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:m>=qn?0:m,updateIntervalMs:f,depthScale:g,trial:f>t.updateIntervalMs||g<t.depthScale?{baselineFrameMs:c,updateIntervalMs:t.updateIntervalMs,depthScale:t.depthScale}:null,adaptationBlocked:!1}},zo=4e3,hl=(t,e,r)=>{t.updateMatrixWorld(!0),r==null||r.updateMatrixWorld(!0);const i=r?new Wr().setFromProjectionMatrix(new re().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),r.coordinateSystem,r.reversedDepth):null;let n=e,s=e;const o=new Be;return t.traverseVisible(a=>{var l,u;const c=a;if(!(c.userData[Ri.OVERLAY]||!c.isMesh&&!c.isInstancedMesh||!((u=(l=c.geometry)==null?void 0:l.getAttribute("position"))!=null&&u.count))){for(let d=c;d;d=d.parent)if(d.userData.renderAsOverlay===!0)return;c.geometry.boundingBox||c.geometry.computeBoundingBox(),c.geometry.boundingBox&&(o.copy(c.geometry.boundingBox).applyMatrix4(c.matrixWorld),!(i&&!i.intersectsBox(o))&&(n=Math.min(n,o.min.y),s=Math.max(s,o.max.y)))}}),[n,s]},qf=(t,e,r,i)=>{var a;const n=e.filter(c=>c.providesTerrain&&!c.renderAsOverlay).flatMap(c=>{var u;const l=(u=c.getViewElevationRange)==null?void 0:u.call(c,r);return l?[l]:[]});if(n.length>0)return[Math.min(...n.map(c=>c[0])),Math.max(...n.map(c=>c[1]))];let[s,o]=hl(t,i,r);for(const c of e){if(c.renderAsOverlay)continue;const l=(a=c.getViewElevationRange)==null?void 0:a.call(c,r);l&&(s=Math.min(s,l[0]),o=Math.max(o,l[1]))}return[s,o]},Kf=[[-1,-1],[-1,1],[1,-1],[1,1]],Xf=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]],Zf=(t,e,r,i)=>{t.updateMatrixWorld(!0);const n=Math.min(e,r),s=Math.max(e,r),o=[-1,1].flatMap(c=>Kf.map(([l,u])=>new x(l,u,c).unproject(t))),a=o.filter(c=>c.y>=n&&c.y<=s).map(c=>c.clone());for(const[c,l]of Xf){const u=o[c],d=o[l],m=d.y-u.y;if(!(Math.abs(m)<=Number.EPSILON))for(const f of[n,s]){const g=(f-u.y)/m;g<0||g>1||a.push(u.clone().lerp(d,g))}}for(const c of a){const l=c.clone().sub(i),u=Math.hypot(l.x,l.z);if(u<=zo)continue;const d=zo/u;l.x*=d,l.z*=d,c.copy(i).add(l)}return a},Qf=`
float carmaReceiverPlaneTap(sampler2DShadow map, vec2 uv, vec3 receiver, vec2 gradient) {
  // Clamp the reference plane AND the depth fetch to the same texel centre.
  // CLAMP_TO_EDGE alone only clamps the fetch, creating false self-shadows for
  // sloped receivers whose bilinear footprint crosses the texture boundary.
  vec2 halfTexel = vec2(0.5) / vec2(textureSize(map, 0));
  uv = clamp(uv, halfTexel, vec2(1.0) - halfTexel);
  return texture(map, vec3(uv, receiver.z + dot(gradient, uv - receiver.xy)));
}
float getShadow(sampler2DShadow map, vec2 size, float intensity, float bias, float radius, vec4 coord) {
  if (!carmaReceiverPlaneShadow) return carmaOriginalGetShadow(map, size, intensity, bias, radius, coord);
  vec3 receiver = coord.xyz / coord.w;
  vec3 dx = dFdx(receiver);
  vec3 dy = dFdy(receiver);
  float determinant = dx.x * dy.y - dx.y * dy.x;
  float scale = max(length(dx.xy) * length(dy.xy), 1e-20);
  vec2 gradient = abs(determinant) > scale * 1e-5
    ? vec2(dy.y * dx.z - dx.y * dy.z, dx.x * dy.z - dy.x * dx.z) / determinant
    : vec2(0.0);
  receiver.z += bias;
  if (any(lessThan(receiver.xy, vec2(0.0))) || any(greaterThan(receiver.xy, vec2(1.0))) || receiver.z > 1.0) return 1.0;
  vec2 pixel = receiver.xy * size - 0.5;
  vec2 fraction = fract(pixel);
  vec2 uv = (floor(pixel) + 0.5) / size;
  vec2 stepUV = 1.0 / size;
  float a = carmaReceiverPlaneTap(map, uv, receiver, gradient);
  float b = carmaReceiverPlaneTap(map, uv + vec2(stepUV.x, 0.0), receiver, gradient);
  float c = carmaReceiverPlaneTap(map, uv + vec2(0.0, stepUV.y), receiver, gradient);
  float d = carmaReceiverPlaneTap(map, uv + stepUV, receiver, gradient);
  return mix(1.0, mix(mix(a, b, fraction.x), mix(c, d, fraction.x), fraction.y), intensity);
}
`,Wo="float getShadow( sampler2DShadow shadowMap,",Zn="#elif defined( SHADOWMAP_TYPE_VSM )",Jf=()=>{const t=es.shadowmap_pars_fragment;if(!t.includes(Wo)||!t.includes(Zn))throw new Error("Three PCF shader changed; validate receiver-plane shadow integration");return`uniform bool carmaReceiverPlaneShadow;
${t.replace(Wo,"float carmaOriginalGetShadow( sampler2DShadow shadowMap,").replace(Zn,`${Qf}
${Zn}`)}`},Vo=new WeakMap,jo=(t,e)=>{const r=Vo.get(t);if(r)return e!==void 0&&r.value!==e&&(r.value=e,t.needsUpdate=!0),r;const i={value:e??!1},n=t.onBeforeCompile,s=t.customProgramCacheKey(),o=Jf();return t.onBeforeCompile=function(a,c){n.call(this,a,c),a.uniforms.carmaReceiverPlaneShadow=i,a.fragmentShader=a.fragmentShader.replace("#include <shadowmap_pars_fragment>",o)},t.customProgramCacheKey=()=>`${s}|carma-receiver-plane-pcf-v3|${i.value?"mesh":"stock"}`,t.needsUpdate=!0,Vo.set(t,i),i},ml=(t,e=!1)=>{for(let i=t;i;i=i.parent)if(i.userData.renderAsOverlay===!0){t.castShadow=!1,t.receiveShadow=!1;return}if(t.userData[Ri.OVERLAY])return;t.castShadow=t.userData.disableShadowCasting!==!0;const r=Array.isArray(t.material)?t.material:[t.material];t.receiveShadow=r.some(i=>i.visible&&i.colorWrite);for(const i of r)t.userData.isShadowTerrainSurface?jo(i,!0):(i.shadowSide??(i.shadowSide=sc),jo(i,e))},Zt=(t,e=!1)=>{t.traverseVisible(r=>{const i=r;!i.isMesh&&!i.isInstancedMesh||ml(i,e)})},eg=t=>t.visible&&t.opacity>0,tg=(t,e)=>{let r=t;for(;r&&r!==e;){if(!r.visible)return!1;r=r.parent}return(Array.isArray(t.material)?t.material:[t.material]).some(eg)},$o=t=>{t.traverse(e=>{const r=e;if(!r.isMesh&&!r.isInstancedMesh)return;const i=Array.isArray(r.material)?r.material:[r.material];for(const n of i)n.dispose()})},rg=(t,e)=>{const r=e.uniformColor!==null&&Ue(e.uniformColorMix??1,0,1)>=1;t.traverse(i=>{const n=i;if(!n.userData.isBuilding)return;const s=Array.isArray(n.material)?n.material:[n.material];for(const o of s){e.fullOpacity&&(o.opacity=1,o.transparent=!1,o.depthWrite=!0);const a=o;r&&e.uniformColor&&a.color&&(a.color.set(e.uniformColor),a.vertexColors=!1),o.needsUpdate=!0}})},ig=(t,e,r)=>{var d;const i=(d=e._originMerc)==null?void 0:d.toLngLat();if(!i)return null;const n=new Rs;n.name=`shadow-simulation-copy-${e.id}`;const s=new Map;let o=r,a=!1;const c=()=>{for(const[m,f]of s)m.visible=f;s.clear()},l=()=>{if(a)return;c(),$o(n),n.clear(),e.scene.updateMatrixWorld(!0);const m=[];e.scene.traverse(f=>{var p,v;const g=f;!g.isMesh&&!g.isInstancedMesh||(v=(p=g.geometry)==null?void 0:p.getAttribute("position"))!=null&&v.count&&tg(g,e.scene)&&m.push(g)});for(const f of m){const g=f.userData;f.userData={};let p;try{p=f.clone(!1)}finally{f.userData=g}p.userData={...g},p.name=`${f.name||"mesh"}-shadow-simulation-copy`,p.visible=!0,p.matrixAutoUpdate=!1,p.matrix.copy(f.matrixWorld),p.matrixWorldNeedsUpdate=!0,p.material=Array.isArray(f.material)?f.material.map(v=>v.clone()):f.material.clone(),ml(p),s.set(f,f.visible),f.visible=!1,n.add(p)}n.visible=n.children.length>0,rg(n,o)},u={id:`shadow-simulation-generic-${e.id}`,originLngLat:[i.lng,i.lat],root:n,update:()=>{},dispose:()=>{a||(a=!0,c(),$o(n),n.clear())}};return l(),n.visible?(t.addRuntime(u),{runtime:u,sync:l,updateBuildingAppearance(m){o=m,l()}}):(u.dispose(),null)},pl=2500,fl=.5,ng="shadow-simulation-sky-light",sg=t=>{const e=new Be().setFromObject(t.scene);e.isEmpty()?t.center.set(0,0,0):e.getCenter(t.center)},ag=(t,e,r,i)=>{const n=new ol(e),o=n.lights[0].target,a=new Rs;a.visible=!1,a.userData[Ri.OVERLAY]=!0;const c=new nc(void 0,0);c.name=ng;const l=Kp(i);l.mesh.userData[Ri.OVERLAY]=!0;const u=new Map;t.traverse(m=>{const f=m;f.isAmbientLight&&u.set(f,f.intensity)});const d={scene:t,frame:e,controller:n,skyLight:c,atmosphericSky:l,ambientLightIntensities:u,lightTarget:o,sunVector:null,sunVectorRoot:a,center:new x,shadowCameraOffsetMeters:Math.max(pl,r*1.5),shadowAreaMeters:r,sunVectorLengthMeters:r*fl,sunVectorVisible:!1,shadowQuality:bs,shadowIntensity:1,directionToSun:new x(0,1,0),sunColor:new He(16773848),sunIntensity:qr,receiverWorldPoints:[],minimumElevationMeters:0,maximumElevationMeters:0,dirty:!0};return Zt(t),sg(d),t.add(c),t.add(l.mesh),d},og=(t,e)=>{t.scene.traverse(i=>{const n=i;n.isAmbientLight&&!t.ambientLightIntensities.has(n)&&t.ambientLightIntensities.set(n,n.intensity)});const r=e.skyIrradianceCoefficients;if((r==null?void 0:r.length)===t.skyLight.sh.coefficients.length){r.forEach((i,n)=>{t.skyLight.sh.coefficients[n].copy(i)}),t.skyLight.intensity=qr;for(const i of t.ambientLightIntensities.keys())i.intensity=0;return}t.skyLight.sh.zero(),t.skyLight.intensity=0;for(const[i,n]of t.ambientLightIntensities)i.intensity=n},Yo=(t,e,r=16773848,i,n=!0)=>{var o;const s=e.clone().normalize();t.directionToSun.copy(s),t.sunColor.set(r);for(const a of t.controller.lights)a.color.copy(t.sunColor);(o=t.sunVector)==null||o.update(t.center,s,t.sunVectorLengthMeters),t.sunVectorRoot.visible=t.sunVectorVisible&&!!t.sunVector,t.sunIntensity=i??qr;for(const a of t.controller.lights)a.intensity=t.sunIntensity;t.lightTarget.updateMatrixWorld(!0);for(const a of t.controller.lights)a.updateMatrixWorld(!0);n&&(t.controller.invalidate(),t.dirty=!0)},cg=t=>{var e;for(const[r,i]of t.ambientLightIntensities)r.intensity=i;t.scene.remove(t.skyLight),t.scene.remove(t.atmosphericSky.mesh),t.sunVectorRoot.removeFromParent(),(e=t.sunVector)==null||e.dispose(),t.atmosphericSky.dispose(),t.controller.dispose()},lg={[Ve.STANDARD]:0,[Ve.HIGH]:1,[Ve.MAX]:1,[Ve.ULTRA]:1,[Ve.EXTREME]:1},ug=128,dg={[Ve.STANDARD]:0,[Ve.HIGH]:0,[Ve.MAX]:1,[Ve.ULTRA]:2,[Ve.EXTREME]:3},hg=(t,e,r,i)=>{var u,d;const n=t==null?void 0:t.tileManager;if(!t||!n||!Number.isFinite(n.deltaZoom)||!Number.isFinite(n.tileSize)||!n.tileManager)return()=>{};const s={deltaZoom:n.deltaZoom,terrainTileSize:n.tileSize,sourceTileSize:n.tileManager.tileSize,meshSize:t.meshSize,calculateTileZoom:(u=n.tileManager._source)==null?void 0:u.calculateTileZoom},a=1-lg[r],c=e*2**a;n.deltaZoom=a,n.tileSize=c,n.tileManager.tileSize=c,t.meshSize=ug;const l=dg[r];if(l>0&&n.tileManager._source){s.calculateTileZoom||i==null||i();const m=n.tileManager._source.calculateTileZoom;m&&(n.tileManager._source.calculateTileZoom=(...f)=>m(...f)+l)}return t._meshCache={},(d=n.freeRtt)==null||d.call(n),()=>{var m;n.deltaZoom=s.deltaZoom,n.tileSize=s.terrainTileSize,n.tileManager.tileSize=s.sourceTileSize,t.meshSize=s.meshSize,n.tileManager._source&&(n.tileManager._source.calculateTileZoom=s.calculateTileZoom),t._meshCache={},(m=n.freeRtt)==null||m.call(n)}},gi="carma-shadow-map-style-base",Fr={OPAQUE:"opaque",LABELS:"labels"},mg=(t,e=cc,r=()=>!0,i=()=>Fr.OPAQUE,n=Ve.MAX,s=()=>!0)=>{const o=e.id,a=t;if(typeof a.getTerrain!="function"||typeof a.getSource!="function"||typeof a.setTerrain!="function")return Object.assign(()=>{},{refresh:()=>{}});const c=a.getTerrain(),l=new Map;let u=!1,d=!1,m=!1,f=null,g=!1,p,v=null,S=()=>{},_=null;const M=()=>{f&&(g?delete f.getMeshFrameDelta:f.getMeshFrameDelta=p,f=null,p=void 0,g=!1)},D=()=>{const z=a.terrain;!z||z===f||(M(),typeof z.getMeshFrameDelta=="function"&&(g=!Object.prototype.hasOwnProperty.call(z,"getMeshFrameDelta"),p=z.getMeshFrameDelta,z.getMeshFrameDelta=()=>0,f=z))},C=()=>{var k;const z=a.terrain;!z||z===v||(S(),v=z,S=hg(z,e.tileSize,n,()=>{var K;(K=t.setSourceTileLodParams)==null||K.call(t,9.314,3,e.id)}),(k=t.triggerRepaint)==null||k.call(t))},R=z=>`${z.type}:${String(z.source)}:${String(z["source-layer"])}`,I=()=>{var K;const k=t.getStyle().layers??[];for(const fe of k){if(!nu(fe))continue;const ce=R(fe);let me=l.get(fe.id);const we=t.getLayoutProperty(fe.id,"visibility");!me||me.signature!==ce?(me={signature:ce,value:we},l.set(fe.id,me)):we!=="none"&&(me.value=we),we!=="none"&&t.setLayoutProperty(fe.id,"visibility","none")}r()&&(t.getLayer(gi)||(t.addLayer({id:gi,type:"background",paint:{"background-color":xa.baseColor,"background-opacity":xa.opacity}},(K=k[0])==null?void 0:K.id),m=!0))},F=z=>{var k;for(const[K,fe]of z)try{const ce=(k=t.getStyle().layers)==null?void 0:k.find(({id:me})=>me===K);ce&&R(ce)===fe.signature&&t.getLayoutProperty(K,"visibility")==="none"&&t.setLayoutProperty(K,"visibility",fe.value===void 0?null:fe.value)}catch{}z.clear()},b=()=>{if(m){m=!1;try{t.getLayer(gi)&&t.removeLayer(gi)}catch{}}},P=()=>{if(!(u||d)){d=!0;try{if(ai(t)){M(),S(),S=()=>{},v=null,b(),F(l),a.getTerrain()&&a.setTerrain(null),_=null;return}if(!a.getSource(o)&&t.isStyleLoaded()&&t.addSource(o,{type:"raster-dem",tiles:[iu(e)],tileSize:e.tileSize,minzoom:e.minzoom,maxzoom:e.maxzoom,encoding:e.encoding,bounds:[...e.bounds]}),s()&&(i()===Fr.LABELS?(b(),F(l)):I()),a.getSource(o)){const z=a.getTerrain();((z==null?void 0:z.source)!==o||(z.exaggeration??1)!==1)&&a.setTerrain({source:o,exaggeration:1}),C(),D()}_=null}catch(z){const k=z instanceof Error?z.message:String(z);k!==_&&(_=k,console.error("[shadow-simulation] MapLibre terrain setup failed",z))}finally{d=!1}}},$=()=>{d||P()};t.on(xe.STYLE_DATA,P),t.on(xe.TERRAIN,$);let V=ai(t);const oe=ru(t,()=>{const z=ai(t);z!==V&&(V=z,P())});return P(),Object.assign(()=>{if(!u){u=!0,oe(),t.off(xe.STYLE_DATA,P),t.off(xe.TERRAIN,$),M(),S(),v=null,b(),F(l);try{!ai(t)&&c&&a.getSource(c.source)!==void 0?a.setTerrain(c):a.getTerrain()&&a.setTerrain(null)}catch{}}},{refresh:()=>{!u&&!d&&P()}})},qo=1e3,pg=(t,e,r,i)=>{let n=Number.NEGATIVE_INFINITY,s=null,o=null;const a=u=>{s=null,n=performance.now();const d=`#${u.color.getHexString()}`;if(r()||e(d),!t.isStyleLoaded())return;const m=[1.5,u.azimuthDegrees,90-u.elevationDegrees],f=Ue(u.relativeIntensity,0,1),g=t.getLight(),p=g.position;g.anchor==="map"&&Array.isArray(p)&&p.length===m.length&&p.every((v,S)=>v===m[S])&&g.color===d&&g.intensity===f||t.setLight({anchor:"map",position:m,color:d,intensity:f})},c=()=>{o!==null&&(globalThis.clearTimeout(o),o=null);const u=s;u&&a(u)};return{apply:u=>{if(s=u,!r()&&!i()){c();return}const d=performance.now()-n;if(d>=qo){c();return}o===null&&(o=globalThis.setTimeout(()=>{o=null;const m=s;m&&a(m)},qo-d))},flush(u){u&&(s=u),c()},dispose(){o!==null&&(globalThis.clearTimeout(o),o=null)}}},Qn=new re,fg=(t,e)=>{const r=()=>{var a,c;return((c=(a=e())==null?void 0:a.localFrame)==null?void 0:c.currentToReference)??(t==null?void 0:t.currentToReference)??Qn},i=new Ea,n=new Ui;return{frameFromScene:r,getFrameCamera:a=>{const c=a.renderCamera,{localFrame:l}=a;if(!l||l.currentToReference.equals(Qn))return c;const u=c instanceof Ea?i.copy(c,!1):n.copy(c,!1);return u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1,u.matrixWorld.multiplyMatrices(l.currentToReference,c.matrixWorld),u.matrixWorld.decompose(u.position,u.quaternion,u.scale),u.matrix.copy(u.matrixWorld),u.matrixWorldInverse.multiplyMatrices(c.matrixWorldInverse,l.referenceToCurrent),u},toFrameVolumes:(a,c)=>{if(a!=null&&a.mountsOnLocalFrame||c.length===0)return c;const l=r();if(l.equals(Qn))return c;const u=new Be;return c.map(d=>(u.min.set(...d.minimum),u.max.set(...d.maximum),u.applyMatrix4(l),{...d,minimum:[u.min.x,u.min.y,u.min.z],maximum:[u.max.x,u.max.y,u.max.z]}))}}},gg=900,vi=.01,vg=.25,Sg=1e3,yg=10,wg="shadow-simulation-raster-dem",Tg=200,Si=100,_g=1e3,xg=(t,e={})=>{var la,ua,da,ha,ma,pa,fa,ga,va;const{shadowAreaMeters:r,terrain:i,mapLibreTerrain:n,terrainQuality:s=Ve.MAX}=e,o=su();let a=i;const c=r??gg,l=t.getLight();let u=!0,d=!!i&&!_e(t).some(h=>h.providesTerrain===!0);const m=()=>{const h=_e(t).filter(y=>y.providesTerrain===!0);return h.length>0&&h.every(y=>y.mapStyleProjectionBlend===lu.OVERLAY)?Fr.LABELS:Fr.OPAQUE},f=mg(t,n??cc,()=>u,m,o?Ve.STANDARD:s,()=>!d),g=()=>{O.setMeshLabelStyle(m()===Fr.LABELS)};let p=null,v={fullOpacity:!0,uniformColor:null,uniformColorMix:0,textureSaturation:1,textureBrightness:1,textureColorCorrection:!0},S=1,_=null;const M=()=>{var h,y;return _??((y=(h=_e(t).find(T=>T.providesTerrain===!0))==null?void 0:h.getErrorTarget)==null?void 0:y.call(h))??vu};let D=o?Tn:void 0;const C=new WeakMap;let R=null,I={useTransmittanceLut:!0,useIrradianceLut:!0},F=!1,b=!1,P=!1,$=null,V=new He(((la=a==null?void 0:a.material)==null?void 0:la.color)??lc);const oe=()=>{var h,y,T,E;if(u){$==null||$(),$=null,(y=(h=O.layer).setMapStyleProjectionVisible)==null||y.call(h,!0);return}(E=(T=O.layer).setMapStyleProjectionVisible)==null||E.call(T,!1),$??($=mu(t))},O=au(t,{mapStylePresentation:!d}),z=(h,y)=>{var T,E;return{observer:{longitude:h[0],latitude:h[1],altitudeMeters:0},scenePosition:((E=(T=O.layer).projectLngLatToScene)==null?void 0:E.call(T,[h[0],h[1]],Si))??new x(0,Si,0),sceneFromLocal:y}};let k=null;const K=((da=(ua=O.layer).getLocalFrame)==null?void 0:da.call(ua))??null;let fe=(K==null?void 0:K.revision)??0,ce=K?z(K.lngLat,K.sceneFromLocalRotation):z([t.getCenter().lng,t.getCenter().lat]);const{frameFromScene:me,getFrameCamera:we,toFrameVolumes:U}=fg(K,()=>k),q=new zp;let N=()=>{},H=h=>N(h),he=null,De=0;const Ne=h=>{if(!a)return null;const y=t.getCenter(),{errorTargetPixels:T,motionErrorTargetPixels:E,shadowLevelOffset:ie,minimumLevel:W,maximumLevel:B,maxSelectionTiles:ee,requestConcurrency:te,minimumWorkerConcurrency:Z,maxCacheBytes:Te,maxCachedMeshes:ge,maxCachedMeshBytes:ye,persistBaseTiles:Y,baseRasterEdgePixels:be,baseCoverageMemoryShare:jt,meshSegments:$t,maximumMeshSegments:gn,noDataHeightMeters:ri,heightRangeMeters:ii,geometryProjection:ni,heightOffsetMeters:bt,heightOffsetRangeMeters:Qe,material:Yt,...qt}=uu(a,o);return du(`${wg}-${++De}`,qt,h??[y.lng,y.lat],{errorTargetPixels:T??_n,motionErrorTargetPixels:E,shadowLevelOffset:ie,minimumLevel:W,maximumLevel:B,maxSelectionTiles:ee,requestConcurrency:te,minimumWorkerConcurrency:Z,maxCacheBytes:Te,maxCachedMeshes:ge,maxCachedMeshBytes:ye,persistBaseTiles:Y,baseRasterEdgePixels:be,baseCoverageMemoryShare:jt,meshSegments:$t??qt.tileSize,maximumMeshSegments:gn,noDataHeightMeters:ri,heightRangeMeters:ii,geometryProjection:ni??"ecef",heightOffsetMeters:bt,heightOffsetRangeMeters:Qe,material:Yt,receivesMapStyleTexture:!0,onContentChanged:at=>H(at),onError:at=>{const si=at instanceof Error?at.message:String(at);si!==he&&(he=si,console.error("[shadow-simulation] Raster DEM terrain runtime failed",at))}})},ae=()=>_e(t).some(h=>h.providesTerrain===!0),Ee=()=>_e(t).every(h=>{var y,T;return!h.providesTerrain||(((y=h.hasRenderableContent)==null?void 0:y.call(h))??((T=h.isMainViewReady)==null?void 0:T.call(h))??!0)});let Se=_e(t).filter(h=>h.providesTerrain),j=ae()?null:Ne(),Q=j===null;j?((ma=(ha=O.layer).setRuntimePresentationHeld)==null||ma.call(ha,j.id,!0),O.layer.addRuntime(j)):d&&(d=!1,O.setMapStylePresentation(!0),f.refresh());const Kr=((fa=(pa=O.layer).getLocalFrameGroup)==null?void 0:fa.call(pa))??O.layer.getScene(),w=ag(O.layer.getScene(),Kr,c,V);w.atmosphericSky.setHeld(d);const pt=new x;let Ct=0,It=0;const Ae=mf({getRequest:()=>{var T;if(F||!a||!j||!Q||Sr(t)||P||b||Ke!==0||!k)return null;const h=(T=j.getIdlePrefetchAvailability)==null?void 0:T.call(j);if(!(h!=null&&h.ready))return null;const y=j;return{key:JSON.stringify([De,Ct,It,k.renderCamera.projectionMatrix.elements,k.renderCamera.matrixWorldInverse.elements,k.viewport.x,k.viewport.y]),run:async E=>{var W;if(await y.prefetchIdleTerrain(E),E.aborted||!it||!Wt||!Fe()||!J||!k||!O.layer.runIdleRender||ft.size>0||gt().some(B=>B!==y&&B!==Vt)||Et.some(({id:B})=>!/^\d+:[-\d]+:[-\d]+$/.test(B)))return;const ie=((W=y.getIdleShadowRegions)==null?void 0:W.call(y))??[];ie.length===0||!y.prepareIdleShadowRegion||(await J.prewarm({cells:Dd(Et),frame:k,planningCamera:we(k),lighting:{directionToSun:w.directionToSun,color:w.sunColor,intensity:w.sunIntensity,shadowIntensity:w.shadowIntensity},targetPixels:At[w.shadowQuality].shadowTexelErrorPixels,samples:vr(),signal:E,prepare:async(B,ee)=>{const te=Nd(B.receiverBounds,ie);return te===null?{covered:!1,group:null,isCurrent:()=>!1,dispose:()=>{}}:y.prepareIdleShadowRegion({receiverBounds:B.receiverBounds,casterBounds:B.casterBounds,terrainLevel:te},ee)}}),E.aborted||Ze.publish())}}}});let qe=null,sn="";const Xr=(h,y,T)=>{const E=`${h}:${y}`;E!==sn&&(sn=E,console.error(`[SHADOW] Atmospheric update rejected; retaining last valid frame (${h}: ${y})`,{phase:h,reason:y,...T}))},gl=()=>{sn=""},Oe=()=>{Ae.cancel(),Ct+=1,It+=1},kt=pg(t,h=>O.setLocationLabelColor(h),()=>b,()=>P),Dt=h=>{const y={longitude:ce.observer.longitude,latitude:ce.observer.latitude,altitudeMeters:Si},T=Fp(h.instant,y,ce);if(T)return Xr("sunlight input",T,{observer:y,skyReference:ce}),R;q.ensure(()=>{if(F||!p)return;Oe();const W=Dt(p);W&&kt.apply(W),t.triggerRepaint()},I),q.ensureSky(()=>{F||!p||(Oe(),Dt(p),t.triggerRepaint())});let E;try{E=q.evaluate(h.instant,y,I,ce)}catch(W){return Xr("sunlight generation","generator threw",{observer:y,error:W}),R}const ie=Bp(E);return ie?(Xr("sunlight output",ie,{observer:y,sample:E}),R):(gl(),R=E,w.atmosphericSky.update(E.skyFrame,q.skyTextures),og(w,E),Yo(w,E.directionToSun.clone().transformDirection(me()),E.radiance,qr),E)};N=h=>{F||(Ae.cancel(),J==null||J.invalidateContent(h),w.controller.invalidate(),w.dirty=!0)};const ft=new Map,gt=()=>{const h=_e(t);return j&&!h.includes(j)?[j,...h]:h};let Gt=null,vt=null,je=null,St=null,js=[];const $s=()=>gt().flatMap(h=>{var y;return U(h,((y=h.getActiveTileVolumes)==null?void 0:y.call(h))??[])}),ur=()=>Gt??$s(),Ys=(h,y=vi*4)=>{if(!ae())return;const T=ur(),E=M(),ie=h?Bo(h,T,E):Math.max(E,...T.filter(({loadReason:B})=>B!==ir.SHADOW).map(({errorPixels:B})=>B).filter(B=>Number.isFinite(B)));let W=1/0;for(const B of T){if(B.loadReason===ir.SHADOW||h&&(B.minimum[0]>=h.max.x||B.maximum[0]<=h.min.x||B.minimum[2]>=h.max.z||B.maximum[2]<=h.min.z))continue;const ee=B.geometricError,te=B.errorPixels;ee!==void 0&&te!==void 0&&Number.isFinite(ee)&&Number.isFinite(te)&&ee>0&&te>0&&(W=Math.min(W,ee/te))}return Lf({stageErrorPixels:ie,targetErrorPixels:E,groundTexelTargetMeters:y,finalBiasMeters:vi,maximumCoarseBiasMeters:vg,metersPerPixel:Number.isFinite(W)?W:0})},qs=h=>{const y=Gt,T=vt,E=je,ie=St;if(Gt=y??$s(),vt=T??new Map,je=E??new Map,St=ie??new Map,!y){const W=Nf(js,Gt);W.length>0&&(J==null||J.invalidateContent(W),mr.length=0),js=Gt}try{return h()}finally{Gt=y,vt=T,je=E,St=ie}};let Nt=null,dr=null,an=Number.NEGATIVE_INFINITY,on=!1;const Ks=new WeakMap,vl=h=>{var E,ie,W;if(!h)return"none";const y=t.getCenter(),T=t.getCanvas();return[Math.round(y.lng*1e7),Math.round(y.lat*1e7),Math.round((((E=t.getZoom)==null?void 0:E.call(t))??0)*1e4),Math.round((((ie=t.getBearing)==null?void 0:ie.call(t))??0)*1e3),Math.round((((W=t.getPitch)==null?void 0:W.call(t))??0)*1e3),`${T.clientWidth||T.width}x${T.clientHeight||T.height}`,(p==null?void 0:p.azimuthDegrees)??"no-sun",(p==null?void 0:p.elevationDegrees)??"no-sun",w.shadowQuality].join(";")},hr=h=>{var ee,te,Z,Te,ge,ye;if(b){const Y=performance.now();if(Y-an<_g){on=!0;return}an=Y}dr=h,on=!1;const y=vl(h),T=k?we(k):null,E=h&&T?new Wr().setFromProjectionMatrix(new re().multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.coordinateSystem,T.reversedDepth):null,ie=new Be,W=E?U(j,((ee=j==null?void 0:j.getActiveTileVolumes)==null?void 0:ee.call(j))??[]).filter(Y=>(ie.min.fromArray(Y.minimum),ie.max.fromArray(Y.maximum),E.intersectsBox(ie))):void 0,B=[..._e(t),...j?[j]:[]];for(const Y of new Set(B)){if((te=Y.setShadowStagePresentationGate)==null||te.call(Y,!1),!Y.providesTerrain){Y===j?(Z=Y.setErrorTarget)==null||Z.call(Y,(a==null?void 0:a.errorTargetPixels)??_n):(Te=Y.setErrorTargetOverride)==null||Te.call(Y,_),(ge=Y.setShadowView)==null||ge.call(Y,h?{...h,terrainReceivers:W}:null);continue}Ks.get(Y)!==y&&(Ks.set(Y,y),(ye=Y.setShadowView)==null||ye.call(Y,h))}},cn=h=>{var y;Nt=h;for(const T of new Set([..._e(t),...j?[j]:[]]))(y=T.setLiveShadowView)==null||y.call(T,h);P||hr(h)};let it=!o;o&&(w.shadowQuality=Qt.FPS_120);let ln={},Le=yn(wn(ln,o),w.shadowQuality),nt=null;const Zr=()=>({format:Le.shadowBufferFormat,msaaSamples:Le.shadowBufferLayout===ba.TILED?0:Vf(Le,(Le.shadowBufferFormat===Jt.SDR_8?nt==null?void 0:nt.sdrSamples:nt==null?void 0:nt.hdrSamples)??[0,2,4])});let zt=Zr(),Ke=0,un=!1,Qr=!1;const mr=[];let Xe=!0,dn=[],Xs="",st=Kn(w.shadowQuality),Jr=Number.POSITIVE_INFINITY,Wt=!0,Pt=Ho(4096);w.controller.setMaxShadowMapSize(Pt.maxShadowMapSize);let J=null,hn=null,Et=[];const Fe=()=>Le.shadowBufferLayout===ba.TILED,pr=()=>{J==null||J.dispose(),J=null,hn=null,Et=[]},Ze=$f(t,()=>({bufferLayout:Le.shadowBufferLayout,sunDiscSamples:Le.shadowSunDiscSamples,tiledStats:Fe()?(J==null?void 0:J.stats)??null:null}));w.controller.setSoftSun(it);const fr=(h,y)=>Math.round(h/y)*y,Sl=h=>{var T,E,ie,W;const y=t.getCenter();return[fr(y.lng,1e-7),fr(y.lat,1e-7),fr(((T=t.getZoom)==null?void 0:T.call(t))??0,1e-4),fr(((E=t.getBearing)==null?void 0:E.call(t))??0,.001),fr(((ie=t.getPitch)==null?void 0:ie.call(t))??0,.001),`${h.viewport.x}x${h.viewport.y}`,(W=h.cssViewport)==null?void 0:W.toArray().join("x")].join(";")},gr=(h=!0,y=!0,T)=>{var te,Z,Te,ge;const E=t.getCenter(),ie=(j==null?void 0:j.getElevation(E.lng,E.lat))??0,W=(Z=(te=O.layer).projectLngLatToScene)==null?void 0:Z.call(te,[E.lng,E.lat],ie);if(!W){p&&Dt(p),y&&t.triggerRepaint();return}w.center.copy(W).applyMatrix4(me()),qe??(qe=hl(w.scene,W.y));const[B,ee]=qe;if(T){const ye=Zf(we(T),B,ee,w.center);if(ye.length>0){const Y=new Be().setFromPoints(ye).getSize(new x),be=Math.max(...ye.map(jt=>jt.distanceTo(w.center)));w.sunVectorLengthMeters=Math.min(Y.x,Y.z)*fl,w.shadowAreaMeters=Math.max(r??0,yg,be*2),dn=ye}}else Xe=!0;if(w.shadowCameraOffsetMeters=Math.max(pl,w.shadowAreaMeters*1.5),w.receiverWorldPoints=dn,w.minimumElevationMeters=B,w.maximumElevationMeters=ee,w.dirty=!0,p&&(h||!R))Dt(p);else{w.lightTarget.position.copy(w.center);for(const ye of w.controller.lights)ye.target.position.copy(w.center),ye.target.updateMatrixWorld(!0);(Te=w.sunVector)==null||Te.root.position.copy(w.center),(ge=w.sunVector)==null||ge.root.updateMatrixWorld(!0)}y&&t.triggerRepaint()},Vt={id:"shadow-simulation-controller",originLngLat:[t.getCenter().lng,t.getCenter().lat],root:new Rs,updatePriority:Tg,update(h){var ri,ii,ni;k=h;const{localFrame:y}=h;y&&y.revision!==fe&&(fe=y.revision,ce=z(y.lngLat,y.sceneFromLocalRotation),R&&(R=kp(R,ce),w.atmosphericSky.update(R.skyFrame,q.skyTextures)));const T=(ii=(ri=O.layer).getRenderer)==null?void 0:ii.call(ri);T&&!nt&&(nt=Wf(T),zt=Zr(),Pt=Ho(Math.min(nt.maxTextureSize,nt.maxRenderbufferSize)),w.controller.setMaxShadowMapSize(Pt.maxShadowMapSize)),Jr=zf(Pt.maxAccumulationPixels,zt),Wt=h.viewport.x*h.viewport.y<=Jr,st=Xn(st,performance.now(),P,{enabled:Le.shadowAdaptiveQuality,allowCadenceReduction:!Fe()});const E=Math.max(0,h.lodCamera.position.y-h.lookTarget.y),ie=Si+E,W=ce.scenePosition.y+E;![...h.lodCamera.matrixWorld.elements,...h.lodCamera.projectionMatrix.elements].every(Number.isFinite)||!Number.isFinite(ie)||!Number.isFinite(W)?Xr("render camera","local Three.js camera matrix or altitude is invalid",{altitudeMeters:ie,cameraHeightAboveTargetMeters:E,matrixWorld:h.lodCamera.matrixWorld.elements,projectionMatrix:h.lodCamera.projectionMatrix.elements}):(w.atmosphericSky.updateViewCamera(h.lodCamera),w.atmosphericSky.updateObserverScenePosition(pt.set(ce.scenePosition.x,W,ce.scenePosition.z)));const ee=Sl(h);if((Xe||ee!==Xs)&&(performance.now(),Xs=ee,qe=P?qe??[w.minimumElevationMeters,w.maximumElevationMeters]:qf(w.scene,_e(t),h.renderCamera,w.center.y),gr(!1,!1,h),Xe=!1),!w.dirty)return;w.sunVectorVisible&&w.sunVector&&w.sunVector.root.cone.position.y!==w.sunVectorLengthMeters&&Yo(w,w.directionToSun,w.sunColor,w.sunIntensity),Ct+=1;const te=ur(),Z=te.flatMap(({minimum:bt,maximum:Qe})=>wc(we(h),new Be(new x(...bt),new x(...Qe))));if(w.receiverWorldPoints=Z.length>0?Z:dn,w.receiverWorldPoints.length===0||!p){cn(null),Ze.setSnapshot(null),Yn(t);return}if(Fe()){Et=Id(te.filter(({loadReason:Qe})=>Qe!==ir.SHADOW).map(({id:Qe,minimum:Yt,maximum:qt,receiverObjectId:at})=>({id:Qe,receiverObjectId:at,bounds:new Be(new x(...Yt),new x(...qt))})));const bt=Rd(Et,we(h));bt.length>0&&(w.receiverWorldPoints=[...bt])}const Te=Uo(Pt.maxShadowMapSize,w.shadowQuality,h.viewport.x*h.viewport.y,P&&ae()?st.depthScale:1),ge=h.cssViewport??h.viewport,ye=Uo(Pt.maxShadowMapSize,w.shadowQuality,ge.x*ge.y,P?st.depthScale:1),Y=w.controller.update({maxReceiverBiasMeters:Ys(),receiverTexelMeters:ae()?void 0:pu(t.getZoom(),fu(((ni=j==null?void 0:j.originLngLat)==null?void 0:ni[1])??t.getCenter().lat),{tileSize:512})*At[w.shadowQuality].shadowTexelErrorPixels,mountedShadowCamera:!ae(),rasterKey:ae()?void 0:String(t.getZoom()),receiverWorldPoints:w.receiverWorldPoints,receiverAnchorWorldPosition:ae()?w.center:new x,minimumElevationMeters:w.minimumElevationMeters,maximumElevationMeters:w.maximumElevationMeters,directionToSun:w.directionToSun,color:w.sunColor,intensity:w.sunIntensity,shadowIntensity:w.shadowIntensity,quality:w.shadowQuality,mapTexelBudget:Te,casterMapTexelBudget:ye,groundTexelFit:ae()?Le.shadowGroundTexelFit:!1,stabilizeMapSize:P});if(w.dirty=!1,!Y){cn(null),Ze.setSnapshot(null),Yn(t);return}const be=Y.camera,jt=w.controller.lights[0].shadow.camera,$t=R==null?void 0:R.skyFrame.directionToSunECEF;cn({camera:jt,directionToSunECEF:$t?[$t.x,$t.y,$t.z]:void 0,casterAngularRadiusRadians:it?kr:0,shadowMapSize:{width:(be.rightMeters-be.leftMeters)/Y.casterMetersPerTexel[0],height:(be.topMeters-be.bottomMeters)/Y.casterMetersPerTexel[1]}});const gn=vs(t);if(be&&gn){h.lodCamera.updateMatrixWorld(!0),h.lodCamera.updateProjectionMatrix();const bt=gt().flatMap(Qe=>{var Yt;return(((Yt=Qe.getActiveTileVolumes)==null?void 0:Yt.call(Qe))??[]).map(({id:qt,loadReason:at,minimum:si,maximum:bl})=>({id:qt,loadReason:at,minimum:si,maximum:bl}))});Ze.setSnapshot({bufferLayout:Le.shadowBufferLayout,sunDiscSamples:Le.shadowSunDiscSamples,tiledStats:null,cameraRangeMeters:jt.position.distanceTo(w.controller.lights[0].target.position),leftMeters:be.leftMeters,rightMeters:be.rightMeters,bottomMeters:be.bottomMeters,topMeters:be.topMeters,nearMeters:be.nearMeters,farMeters:be.farMeters,projectionMatrixElements:be.projectionMatrixElements,shadowMapWidth:be.shadowMapWidth,shadowMapHeight:be.shadowMapHeight,minimumElevationMeters:w.minimumElevationMeters,maximumElevationMeters:w.maximumElevationMeters,sceneAnchorPositionElements:w.center.toArray(),mainCamera:{viewMatrixElements:[...h.lodCamera.matrixWorldInverse.elements],projectionMatrixElements:[...h.lodCamera.projectionMatrix.elements],nearMeters:h.lodCamera.near,farMeters:h.lodCamera.far,viewportWidth:h.viewport.x,viewportHeight:h.viewport.y},tileVolumes:bt,shadow:Y,atmosphericSunlight:R?{azimuthDegrees:R.azimuthDegrees,elevationDegrees:R.elevationDegrees,relativeIntensity:R.relativeIntensity,color:`#${R.color.getHexString()}`,transmittanceReady:R.atmosphericTransmittanceReady,irradianceReady:R.atmosphericIrradianceReady}:null}),Ze.publish()}},dispose:()=>{}};O.layer.addRuntime(Vt);const vr=()=>Le.shadowSunDiscSamples,Zs=()=>{var T,E;if(!Fe()||!k||w.directionToSun.y<=0)return null;const h=(E=(T=O.layer).getRenderer)==null?void 0:E.call(T);if(!h)return null;let y=!1;if(!J||hn!==h){const ie=Et;pr(),Et=ie,hn=h,J=new If(w.scene,h,{light:w.controller.lights[0],sky:w.atmosphericSky.mesh,overlay:w.sunVectorRoot,frame:w.frame,maximumMapSize:Pt.maxShadowMapSize,isCorridorReady:(W,B,ee)=>{const te=$n(W,B,ee),Z=vt==null?void 0:vt.get(te);if(Z!==void 0)return Z;const Te=gt().every(ge=>{var ye;return((ye=ge.isShadowRegionReady)==null?void 0:ye.call(ge,W,B,ee))??(ge.getRequestDemand?ge.getRequestDemand()===0:!ge.providesTerrain||!Sr(t))});return vt==null||vt.set(te,Te),Te},receiverStageError:W=>{const B=$n(W),ee=St==null?void 0:St.get(B);if(ee!==void 0)return ee;const te=Bo(W,ur(),ae()?M():(a==null?void 0:a.errorTargetPixels)??_n);return St==null||St.set(B,te),te},receiverBiasLimit:(W,B)=>Ys(W,B)??vi,onPresentedPages:(W,B)=>{var te;const ee=Pf(ur(),B.map(({id:Z,receiverBounds:Te})=>({id:Z,bounds:Te})),W.map(({id:Z,receiverBounds:Te})=>({id:Z,bounds:Te})));if(ee.length!==0)for(const Z of gt())(te=Z.acknowledgeShadowStage)==null||te.call(Z,ee)},corridorRevision:(W,B,ee)=>{var ye;const te=$n(W,B,ee),Z=je==null?void 0:je.get(te);if(Z!==void 0)return Z;const Te=[];for(const Y of gt()){if(Y===Vt)continue;const be=(ye=Y.getShadowRegionRevision)==null?void 0:ye.call(Y,W,B,ee);if(!be)return je==null||je.set(te,null),null;Te.push(JSON.stringify([Y.id,be]))}const ge=Te.length?JSON.stringify(Te.sort()):null;return je==null||je.set(te,ge),ge},dateTimeKey:()=>(p==null?void 0:p.instant.toISOString())??null,worldBasis:()=>{const W=O.layer.projectSceneToLngLat([0,0,0]);if(!W)throw new Error("Shared scene origin is not initialized");const B=gu.MercatorCoordinate.fromLngLat(W,0);return Of(B.x,B.y,B.meterInMercatorCoordinateUnits())},requestRepaint:()=>t.triggerRepaint(),visualEpoch:()=>It,auditCorridors:W=>{const B=ur(),ee=gt();return W.map(({id:te,casterBounds:Z,receiverBounds:Te})=>Ff({id:te,casterBounds:Z,sunElevationDegrees:(p==null?void 0:p.elevationDegrees)??0,volumes:B,regions:ee.flatMap(ge=>{var Y;const ye=(Y=ge.getShadowRegionDiagnostics)==null?void 0:Y.call(ge,Z,void 0,Te);return ye?[ye]:[]})}))},runIdleRender:W=>{var B,ee;return((ee=(B=O.layer).runIdleRender)==null?void 0:ee.call(B,W))??!1}}),y=!0}return!P||y?J.update(Et,k,{maxReceiverBiasMeters:ae()?vi:void 0,directionToSun:w.directionToSun,color:w.sunColor,intensity:w.sunIntensity,shadowIntensity:w.shadowIntensity},At[w.shadowQuality].shadowTexelErrorPixels,we(k)):J.updatePresentation(k,we(k)),J},yl=Df(),ei=()=>Fe()&&yl(gt()),Qs={onSettled:Ae.onSettled,onPresented:()=>{var y;const h=performance.now();for(const T of _e(t))(y=T.onShadowPresented)==null||y.call(T,h)},get options(){return zt},get maxRenderTargetPixels(){return Jr},get rounds(){return vr()},epoch:()=>Ct,visualEpoch:()=>It,pending:()=>Wt&&it&&!b&&(!Q||ei()||!Fe()&&!Ee()||!Fe()&&Sr(t)||P||!Fe()&&Ke!==0),active:()=>Wt&&it&&Q&&!ei()&&(Fe()||Ee())&&(Fe()||!Sr(t))&&!P&&!b&&(Fe()||Ke===0)&&p!==null&&Nt!==null&&w.receiverWorldPoints.length>0,retainSettledFrame:()=>!b&&Wt&&it&&p!==null&&Nt!==null&&w.receiverWorldPoints.length>0,prepareRound:h=>{Fe()||w.controller.applySunDiscSample(h,vr())},finishRound:()=>w.controller.restoreSunDiscCenter(),get renderProgressive(){if(Fe())return(h,y)=>!it||b||!Wt?null:qs(()=>{if(ei())return null;const T=Zs();if(!T)return null;const E=T.renderProgressive(h,{...y,samples:vr(),maxRenderTargetPixels:Jr,options:zt});return Ze.publish(),E})},renderScene:(h,y)=>!it||b||!Fe()?!1:qs(()=>{if(ei())return!1;const T=Zs();if(!T)return!1;const E=T.render(h,y,vr(),!P);return Ze.publish(),E})};(va=(ga=O.layer).setAccumulationController)==null||va.call(ga,Qs);const ti=()=>{qe=null,Xe=!0,gr()};H=h=>{N(h),ti()};const Js=()=>{Ae.cancel(),J==null||J.pausePending(),st=Xn(st,performance.now(),!1),P=!0,Xe=!0},mn=()=>{Ae.cancel(),Xe=!0},ea=()=>{P=!1,st=Xn(st,performance.now(),!1),un?(un=!1,fn()):ti(),R&&kt.flush(R),dr!==Nt&&hr(Nt)},ta=()=>{mn(),t.triggerRepaint()};t.on(xe.MOVE_START,Js),t.on(xe.MOVE,mn),t.on(xe.MOVE_END,ea),t.on(xe.RESIZE,ta);const ra=()=>{var h,y,T;if(!(F||!d)){d=!1,j&&((y=(h=O.layer).setRuntimePresentationHeld)==null||y.call(h,j.id,!1)),w.atmosphericSky.setHeld(!1),O.setMapStylePresentation(!0),f.refresh();for(const E of _e(t))(T=E.setShadowSimulationStyle)==null||T.call(E,v);Oe(),w.controller.invalidate(),w.dirty=!0,t.triggerRepaint()}},pn=h=>{h.ready.then(y=>{F||j!==h||(ra(),y&&(Q=!0,ti(),t.triggerRepaint()))})},ia=()=>{var E,ie,W,B,ee,te;const h=_e(t).filter(Z=>Z.providesTerrain);if(h.length!==Se.length||h.some(Z=>!Se.includes(Z))){Se=h,pr(),(ie=(E=O.layer).setAccumulationController)==null||ie.call(E,null),(B=(W=O.layer).setAccumulationController)==null||B.call(W,Qs);for(const Z of w.controller.lights)Z.shadow.map&&(Rt(Z.shadow.map),Z.shadow.map=null);Oe()}const y=ae();if(!a)return;if(y){Ae.cancel(),Q=!0;const Z=j;j=null,Z&&O.layer.hasRuntime(Z.id)&&O.layer.removeRuntime(Z.id),qe=null,Xe=!0,ra();return}if(j)return;const T=Ne();T&&(Ae.cancel(),Q=!1,j=T,T.setMaterialColor(`#${V.getHexString()}`),T.setShadowView(dr),d=!0,w.atmosphericSky.setHeld(!0),(te=(ee=O.layer).setRuntimePresentationHeld)==null||te.call(ee,T.id,!0),O.layer.addRuntime(T),pn(T),qe=null,Xe=!0)};j&&pn(j),gr();const na=()=>{if(F)return;const h=new Set(hu(t));for(const[y,T]of ft)h.has(y)||(O.layer.removeRuntime(T.runtime.id),ft.delete(y));for(const y of h){const T=ft.get(y);if(T){T.sync();continue}if(!y.scene)continue;const E=ig(O.layer,y,v);E&&ft.set(y,E)}Zt(O.layer.getScene(),ae()),ti(),t.triggerRepaint()},wl=ou(t,na);na(),g();const sa=new WeakSet,fn=()=>{var h,y,T;if(!F){Ke&&(window.clearTimeout(Ke),Ke=0),Qr?J==null||J.invalidateContent():mr.length>0&&(J==null||J.invalidateContent(mr)),Qr=!1,mr.length=0,Ae.cancel(),ia(),f.refresh(),g();for(const E of _e(t))E.providesTerrain&&((h=E.setErrorTargetOverride)==null||h.call(E,_),(!C.has(E)||C.get(E)!==D)&&((y=E.setCacheBudget)==null||y.call(E,D),C.set(E,D))),d||(T=E.setShadowSimulationStyle)==null||T.call(E,v),sa.has(E)||(Zt(E.root,ae()),sa.add(E));hr(dr),ft.size>0&&Zt(O.layer.getScene(),ae()),w.controller.invalidate(),w.dirty=!0,Xe=!0,qe=null,t.triggerRepaint()}},Tl=uc(t,h=>{if(F)return;const y=h==null?void 0:h.bounds;if(h===void 0){const T=_e(t).filter(E=>E.providesTerrain);(T.length!==Se.length||T.some(E=>!Se.includes(E)))&&(ia(),f.refresh(),g())}for(const T of(h==null?void 0:h.roots)??[])Zt(T,ae());if((y==null?void 0:y.length)===0){t.triggerRepaint();return}if(y===void 0?Qr=!0:y.length>0&&mr.push(...y.map(T=>T.clone())),Ae.cancel(),y===void 0&&gt().some(T=>T!==Vt&&!T.getActiveTileVolumes)&&(Qr=!0),P){un=!0,t.triggerRepaint();return}t.triggerRepaint(),!Ke&&(Ke=window.setTimeout(()=>{Ke=0,fn()},Sg))}),_l=cu(t,()=>{Sr(t)&&Ae.cancel(),F||t.triggerRepaint()});fn();const aa=h=>{const y=R??Dt(h);y&&kt.apply(y)},xl=h=>{(p==null?void 0:p.instant.getTime())!==h.instant.getTime()&&(J==null||J.cancelPending(!0),Oe(),p=h,gr(),aa(h))},oa=()=>{F||p&&aa(p)};t.on(xe.STYLE_LOAD,oa);const ca=()=>{Ze.markStale(),w.dirty=!0,t.triggerRepaint()},El=jf(t,h=>{h?ca():Ze.reset()});return{updateSolarPosition:xl,updateMeshCacheBudget(h){var T;o&&(h=Math.min(h??Tn,Tn));const y=h!==void 0&&Number.isFinite(h)&&h>0?h:void 0;if(!(D===y&&_e(t).filter(E=>E.providesTerrain).every(E=>C.has(E)&&C.get(E)===y))){D=y;for(const E of _e(t))E.providesTerrain&&((T=E.setCacheBudget)==null||T.call(E,y),C.set(E,y));t.triggerRepaint()}},updateTerrain(h){if(a===h||(Ae.cancel(),a=h,!h||ae()))return;const y=j,T=Ne(y==null?void 0:y.originLngLat);T&&(T.setMaterialColor(`#${V.getHexString()}`),T.setShadowView(dr),y&&T.adoptPresentation(y),j=T,O.layer.addRuntime(T),y&&O.layer.removeRuntime(y.id),pn(T),qe=null,Xe=!0,Oe(),H(),t.triggerRepaint())},updateTerrainColor(h){const y=new He(h);V.equals(y)||(Oe(),j==null||j.setMaterialColor(h),w.atmosphericSky.updateGroundAlbedo(y),V=y)},updateMeshErrorTarget(h){var y;if(_!==h){_=h;for(const T of _e(t))(y=T.setErrorTargetOverride)==null||y.call(T,h);t.triggerRepaint()}},updateBuildingAppearance(h){var y;if(!(v.fullOpacity===h.fullOpacity&&v.uniformColor===h.uniformColor&&(v.uniformColorMix??1)===(h.uniformColorMix??1)&&(v.textureSaturation??1)===(h.textureSaturation??1)&&(v.textureBrightness??1)===(h.textureBrightness??1)&&(v.textureColorCorrection??!1)===(h.textureColorCorrection??!1))){Oe(),J==null||J.invalidateContent(),v=h;for(const T of ft.values())T.updateBuildingAppearance(h);for(const T of _e(t))d||(y=T.setShadowSimulationStyle)==null||y.call(T,h);Zt(O.layer.getScene(),ae()),w.controller.invalidate(),w.dirty=!0,t.triggerRepaint()}},updateShadowQuality(h){o&&(h=Qt.FPS_120),w.shadowQuality!==h&&(Oe(),w.shadowQuality=h,Le=yn(wn(ln,o),h),zt=Zr(),st=Kn(h),w.dirty=!0,gr(),w.controller.invalidate())},updateRenderQuality(h){h=wn(h,o);const y=Le,T=yn(h,w.shadowQuality);ln={...h},Le=T;const E=y.shadowAdaptiveQuality!==T.shadowAdaptiveQuality;(E||y.shadowBufferLayout!==T.shadowBufferLayout)&&(st=Kn(w.shadowQuality)),!(!E&&y.shadowBufferLayout===T.shadowBufferLayout&&y.shadowBufferFormat===T.shadowBufferFormat&&y.shadowSunDiscSamples===T.shadowSunDiscSamples&&y.shadowMsaaSamples===T.shadowMsaaSamples&&y.shadowGroundTexelFit===T.shadowGroundTexelFit)&&(zt=Zr(),Oe(),y.shadowBufferLayout!==T.shadowBufferLayout&&(pr(),Xe=!0),(E||y.shadowGroundTexelFit!==T.shadowGroundTexelFit||y.shadowBufferLayout!==T.shadowBufferLayout)&&(w.dirty=!0,w.controller.invalidate()),Ze.publish(),t.triggerRepaint())},updateSoftSunShadows(h){h=h&&!o,it!==h&&(Oe(),it=h,pr(),w.controller.setSoftSun(h),w.controller.invalidate(),w.dirty=!0,t.triggerRepaint())},updateTimeAnimating(h){b!==h&&(Ae.cancel(),b=h,h&&(J==null||J.pausePending()),h||(kt.flush(),an=Number.NEGATIVE_INFINITY,on&&!P&&hr(Nt),w.dirty=!0),t.triggerRepaint())},refreshProjectionDebug:ca,updateShadowIntensity(h){const y=Ue(h,0,1);if(S!==y){Oe(),S=y,w.shadowIntensity=S;for(const T of w.controller.lights)T.shadow.intensity=S;t.triggerRepaint()}},updateMapStyleContentVisibility(h){u!==h&&(u=h,oe(),t.triggerRepaint())},updateMapStyleElevationVisibility(h,y){O.setMapStyleElevationVisibility(h,y),t.triggerRepaint()},updateMapStyleLabelOverlayVisibility(h){O.setPointLabelOverlayVisible(h),t.triggerRepaint()},updateSunDebugVectorVisibility(h){w.sunVectorVisible!==h&&(Oe(),w.sunVectorVisible=h,w.sunVectorRoot.visible=h&&!!p,h?(w.frame.add(w.sunVectorRoot),Vr(async()=>{const{buildSunVector:y}=await import("./shadow-sun-vector-l494DyOh.js");return{buildSunVector:y}},__vite__mapDeps([10,1,2,3,4,5,6,7,8,9])).then(({buildSunVector:y})=>{if(F||!w.sunVectorVisible||w.sunVector)return;const T=y();w.sunVector=T,w.sunVectorRoot.add(T.root),T.update(w.center,w.directionToSun,w.sunVectorLengthMeters),T.root.visible=!0,w.sunVectorRoot.visible=!!p,t.triggerRepaint()}).catch(y=>{F||console.error("Unable to load sun-vector diagnostics",y)})):(w.frame.remove(w.sunVectorRoot),w.sunVector&&(w.sunVectorRoot.remove(w.sunVector.root),w.sunVector.dispose(),w.sunVector=null)),t.triggerRepaint())},updateAtmosphericLutUsage(h){I.useTransmittanceLut===h.useTransmittanceLut&&I.useIrradianceLut===h.useIrradianceLut||(Oe(),I={...I,...h},R=null,p&&(Dt(p),N()),t.triggerRepaint())},updateSunlightTint(h){const y=Number.isFinite(h)?Ue(h,0,1):1;if((I.sunlightTint??1)!==y){if(Oe(),I={...I,sunlightTint:y},R=null,p){const T=Dt(p);T&&kt.apply(T)}t.triggerRepaint()}},dispose(){var h,y,T,E,ie,W;if(!F){F=!0,Ae.dispose(),El(),pr(),Ze.dispose(),Ke&&window.clearTimeout(Ke),kt.dispose(),Yn(t),t.off(xe.STYLE_LOAD,oa),t.off(xe.MOVE_START,Js),t.off(xe.MOVE,mn),t.off(xe.MOVE_END,ea),t.off(xe.RESIZE,ta),wl(),Tl(),_l(),Nt=null,hr(null);for(const B of _e(t))(h=B.setShadowSimulationStyle)==null||h.call(B,null),(y=B.setErrorTargetOverride)==null||y.call(B,null);for(const B of ft.values())O.layer.hasRuntime(B.runtime.id)&&O.layer.removeRuntime(B.runtime.id);ft.clear();try{$==null||$()}catch{}$=null,(E=(T=O.layer).setMapStyleProjectionVisible)==null||E.call(T,!0),f(),O.layer.hasRuntime(Vt.id)&&O.layer.removeRuntime(Vt.id),j&&O.layer.hasRuntime(j.id)&&O.layer.removeRuntime(j.id),q.dispose(),cg(w),(W=(ie=O.layer).setAccumulationController)==null||W.call(ie,null),O.release();try{t.isStyleLoaded()&&t.setLight(l)}catch{}}}}},Eg=({tiledShadows:t=!1,libreMap:e,shadowAreaMeters:r,terrain:i,mapLibreTerrain:n,terrainQuality:s,location:o,state:a,dateState:c,setDateState:l})=>{const u=G.useRef(null),d=ud(e),m=Td({dateState:c,setDateState:l,location:o,shadowState:a,onFrame:S=>{var _;a.enabled&&((_=u.current)==null||_.updateSolarPosition(Ai(S,o)))}}),f=G.useMemo(()=>Su(i?{...i,geometryProjection:a.terrainGeometryProjection??i.geometryProjection??"ecef"}:void 0,Ra(a.shadowQuality),a.terrainErrorTarget),[i,a.shadowQuality,a.terrainErrorTarget,a.terrainGeometryProjection]),g=G.useRef(f);g.current=f;const[p,v]=G.useState(0);return G.useEffect(()=>{if(!e||!a.enabled)return;let S=null,_=null,M=null;const D=()=>{e.off(xe.STYLE_DATA,C),e.off(xe.STYLE_LOAD,C),e.off(xe.IDLE,C)},C=()=>{S||_!==null||M!==null||!e.isStyleLoaded()||(_=requestAnimationFrame(()=>{_=null,M=setTimeout(()=>{M=null,e.isStyleLoaded()&&(D(),S=xg(e,{shadowAreaMeters:r,terrain:g.current,mapLibreTerrain:n,terrainQuality:s}),u.current=S,v(R=>R+1))},0)}))};return e.on(xe.STYLE_DATA,C),e.on(xe.STYLE_LOAD,C),e.on(xe.IDLE,C),C(),()=>{D(),_!==null&&cancelAnimationFrame(_),M!==null&&clearTimeout(M),u.current=null,S==null||S.dispose(),S=null}},[e,r,a.enabled,n,s]),G.useEffect(()=>{var S;(S=u.current)==null||S.updateTerrain(f)},[f,p]),G.useEffect(()=>{var _;if(!a.enabled)return;const S=m.current??c;(_=u.current)==null||_.updateSolarPosition(Ai(S,o))},[m,c,o,a.enabled,p]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateShadowQuality(Ra(a.shadowQuality)))},[a.enabled,a.shadowQuality,p]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateRenderQuality({shadowAdaptiveQuality:a.shadowAdaptiveQuality,shadowBufferLayout:t?a.shadowBufferLayout:void 0,shadowBufferFormat:a.shadowBufferFormat,shadowSunDiscSamples:a.shadowSunDiscSamples,shadowMsaaSamples:a.shadowMsaaSamples,shadowGroundTexelFit:a.shadowGroundTexelFit}))},[a.enabled,t,a.shadowAdaptiveQuality,a.shadowBufferLayout,a.shadowBufferFormat,a.shadowSunDiscSamples,a.shadowMsaaSamples,a.shadowGroundTexelFit,p]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateMeshErrorTarget(a.meshErrorTarget??null))},[a.enabled,a.meshErrorTarget,p]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateMeshCacheBudget(a.meshCacheBudgetBytes))},[a.enabled,a.meshCacheBudgetBytes,p]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateSoftSunShadows(a.softSunShadows??!0))},[a.enabled,a.softSunShadows,p]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateTimeAnimating((a.isAnimating??!1)||d))},[a.enabled,a.isAnimating,d,p]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateShadowIntensity(a.shadowIntensity??dc))},[a.enabled,a.shadowIntensity,p]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateMapStyleContentVisibility(a.showMapStyleContent??!0))},[a.enabled,a.showMapStyleContent,p]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateMapStyleLabelOverlayVisibility((a.showMapStyleContent??!0)&&(a.showMapStyleLabels??!0)))},[a.enabled,a.showMapStyleContent,a.showMapStyleLabels,p]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateMapStyleElevationVisibility(a.showMapStyleElevationLines??!0,a.showMapStyleElevationLabels??!0))},[a.enabled,a.showMapStyleElevationLines,a.showMapStyleElevationLabels,p]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateSunDebugVectorVisibility((a.showProjectionDebugView??!1)&&(a.showSunDebugVector??!0)))},[a.enabled,a.showProjectionDebugView,a.showSunDebugVector,p]),G.useEffect(()=>{if(!e)return;const S=a.enabled&&(a.showProjectionDebugView??!1)&&(a.showTileBounds??!0);if(!S)return;const _=new Set,M=()=>{var R;const C=_e(e);for(const I of _)C.includes(I)||_.delete(I);for(const I of C)_.has(I)||((R=I.setTileBoundsVisible)==null||R.call(I,S),_.add(I))};M();const D=uc(e,M);return()=>{var C;D();for(const R of _e(e))(C=R.setTileBoundsVisible)==null||C.call(R,!1)}},[e,p,a.enabled,a.showProjectionDebugView,a.showTileBounds]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateAtmosphericLutUsage({useTransmittanceLut:a.useTransmittanceLut??!0,useIrradianceLut:a.useSkyIrradianceLut??!0}))},[a.enabled,a.useSkyIrradianceLut,a.useTransmittanceLut,p]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateSunlightTint(a.sunlightTint??hc))},[a.enabled,a.sunlightTint,p]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateTerrainColor(a.terrainColor??lc))},[a.enabled,a.terrainColor,p]),G.useEffect(()=>{var S;a.enabled&&((S=u.current)==null||S.updateBuildingAppearance({fullOpacity:a.buildingsFullOpacity??!0,uniformColor:a.buildingColor??yu,uniformColorMix:Ue(a.buildingColorMix??_u,0,1),textureColorCorrection:a.meshTextureColorCorrection??!0,textureSaturation:Ue(a.meshTextureSaturation??Tu,0,1),textureBrightness:Ue(a.meshTextureBrightness??wu,Eu,xu)}))},[a.buildingColor,a.buildingColorMix,a.buildingsFullOpacity,a.enabled,a.meshTextureSaturation,a.meshTextureBrightness,a.meshTextureColorCorrection,p]),null},bg=t=>({...t,animationMode:rt.DAY,animationSpeed:4,isAnimating:!1,shadowIntensity:dc,meshTextureColorCorrection:!0,showSunDebugVector:!0,showTileBounds:!0,showProjectionDebugView:!1,showDisplaySettings:!1,showMapStyleContent:!0,showMapStyleLabels:!0,showMapStyleElevationLines:!0,showMapStyleElevationLabels:!0,useTransmittanceLut:!0,useSkyIrradianceLut:!0,sunlightTint:hc,shadowBufferLayout:void 0,shadowBufferFormat:void 0,shadowSunDiscSamples:void 0,shadowMsaaSamples:void 0,shadowGroundTexelFit:void 0,shadowAdaptiveQuality:void 0}),Rg=({location:t,state:e,setState:r,dateState:i,setDateState:n})=>{const s=e.animationMode??rt.DAY,o=e.animationSpeed??4,a=(c,l)=>n(ad(i,i.year,Qo(i.year,c,l),t));return A.jsxs(A.Fragment,{children:[A.jsxs("section",{className:"min-w-0",children:[A.jsx("h3",{className:"mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500",children:"Datum"}),A.jsxs("div",{className:"grid grid-cols-2 gap-2","data-test-id":"shadow-date-shortcuts",children:[A.jsx("button",{type:"button",className:Rr,onClick:()=>n(od(i,t)),children:"Heute"}),A.jsx("button",{type:"button",className:Rr,onClick:()=>a(2,21),children:"21. März"}),A.jsx("button",{type:"button",className:Rr,onClick:()=>a(5,21),children:"21. Juni"}),A.jsx("button",{type:"button",className:Rr,onClick:()=>a(11,21),children:"21. Dezember"})]})]}),A.jsxs("section",{children:[A.jsx("h3",{className:"mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500",children:"Uhrzeit"}),A.jsx("div",{className:"grid grid-cols-4 gap-2",children:[9,12,15,18].map(c=>A.jsx("button",{type:"button",className:Rr,onClick:()=>n(Wi(i,{...i,minutes:c*60},t)),children:md(c)},c))})]}),A.jsxs("section",{children:[A.jsx("h3",{className:"mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500",children:"Animation"}),A.jsxs("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-2",children:[A.jsx("div",{className:"flex shrink-0 overflow-hidden rounded-md border border-neutral-300",children:[[rt.DAY,"Tagesverlauf"],[rt.YEAR,"Jahresverlauf"]].map(([c,l])=>A.jsx("button",{type:"button",className:`${Sc} ${s===c?"bg-amber-50 font-medium text-amber-700":"bg-white"}`,"aria-pressed":s===c,onClick:()=>{const u=c;r({...e,animationMode:u,isAnimating:s===u?!e.isAnimating:!0})},children:l},c))}),A.jsx(Sd,{value:o,onChange:c=>r({...e,animationSpeed:c})})]})]})]})},Ag=({location:t,state:e,setState:r,dateState:i,setDateState:n})=>{const s=G.useMemo(()=>Ai(i,t),[i,t]);return A.jsx("div",{className:"w-full","data-test-id":"shadow-simulation-secondary-panel",children:A.jsxs("div",{className:"grid grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-2",children:[A.jsx(Rg,{location:t,state:e,setState:r,dateState:i,setDateState:n}),A.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-x-4 gap-y-2 self-end text-sm",children:[A.jsxs("span",{className:"whitespace-nowrap tabular-nums text-neutral-500",children:["Höhe ",s.elevationDegrees.toFixed(0),"° · Azimut"," ",s.azimuthDegrees.toFixed(0),"°"]}),A.jsxs("button",{type:"button",className:"flex items-center gap-2 whitespace-nowrap text-neutral-600 hover:text-amber-700",onClick:()=>{r(bg(e)),n(cd(i,t))},children:[A.jsx(wt,{icon:Bu}),"Zurücksetzen"]})]})]})})},Mg=({config:t,libreMap:e,location:r,state:i,setState:n,dateState:s,setDateState:o})=>{const[a,c]=G.useState(!1);return A.jsxs("div",{className:"w-full","data-test-id":"shadow-simulation-ribbon",children:[A.jsxs("div",{className:"flex items-center gap-1.5",children:[A.jsx(vd,{config:t,libreMap:e,state:i,setState:n,dateState:s,setDateState:o}),A.jsx("button",{type:"button",className:"flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gray-600 hover:bg-black/5","aria-label":a?"Einstellungen ausblenden":"Einstellungen anzeigen","aria-expanded":a,onClick:()=>c(!a),"data-test-id":"shadow-simulation-ribbon-toggle",children:A.jsx(wt,{icon:a?Hu:Uu})})]}),a&&A.jsx("div",{className:"mt-2 border-0 border-t border-solid border-gray-200 pt-2",children:A.jsx(Ag,{location:r,state:i,setState:n,dateState:s,setDateState:o})})]})},Cg=G.lazy(()=>Vr(()=>import("./ShadowProjectionDebugView-CGsCImfM.js"),__vite__mapDeps([11,1,2,3,4,5,6,7,8,9,12])).then(t=>({default:t.ShadowProjectionDebugView}))),Ig=G.lazy(()=>Vr(()=>import("./ShadowSimulationDisplaySettingsPanel-eaNH924S.js"),__vite__mapDeps([13,1,2,3,4,5,6,7,8,9])).then(t=>({default:t.ShadowSimulationDisplaySettingsPanel}))),Dg=G.lazy(()=>Vr(()=>import("./ShadowSimulationCurveSettings-DjifZeeN.js"),__vite__mapDeps([14,1,2,3,4,5,6,7,8,9])).then(t=>({default:t.ShadowSimulationCurveSettings}))),Ng="#1677ff",qg=({config:t,debugEnabled:e=!0,displaySettingsEnabled:r=!0,libreMap:i,targeted:n,sharedState:s,setSharedState:o,sharedDateState:a,setSharedDateState:c})=>{var O,z;const{year:l,initialDayOfYear:u,initialMinutes:d,latitude:m=Ei.latitude,longitude:f=Ei.longitude,timeZone:g=bu,shadowAreaMeters:p,terrain:v,terrainSources:S,mapLibreTerrain:_,controlPosition:M="topleft",controlOrder:D=70,experimentalTiledShadows:C=!1}=t??{},R=vc(i,m,f),I=G.useMemo(()=>Ru({terrain:v,terrainSources:S}),[v,S]),F=G.useMemo(()=>a??Au({year:l,initialDayOfYear:u,initialMinutes:d,timeZone:g},R),[a,u,d,R,g,l]),b=s??I,P=G.useMemo(()=>e?b:{...b,showProjectionDebugView:!1,showTileDiagnostics:!1},[e,b]),$=a??F,V=G.useMemo(()=>S??(v?[{label:v.id,terrain:v}]:void 0),[v,S]),oe=((O=V==null?void 0:V.find(({terrain:k})=>k.id===b.terrainSourceId))==null?void 0:O.terrain)??((z=V==null?void 0:V[0])==null?void 0:z.terrain);return G.useEffect(()=>{s||o(I)},[I,o,s]),G.useEffect(()=>{a||c(F)},[F,c,a]),n?A.jsx(Mg,{config:t,libreMap:i,location:R,state:b,setState:o,dateState:$,setDateState:c}):A.jsxs(A.Fragment,{children:[i&&A.jsx(Mu,{position:M,order:D,children:A.jsx(Wu,{title:b.enabled?"Schattensimulation ausschalten":"Schattensimulation einschalten",placement:"right",children:A.jsx(Cu,{onClick:()=>o({...b,enabled:!b.enabled}),dataTestId:"shadow-simulation-control-button","aria-label":b.enabled?"Schattensimulation ausschalten":"Schattensimulation einschalten","aria-pressed":b.enabled,children:A.jsx(wt,{icon:mc,style:b.enabled?{color:Ng}:void 0})})})}),A.jsx(Eg,{tiledShadows:C,libreMap:i,shadowAreaMeters:p,terrain:oe,mapLibreTerrain:_,terrainQuality:b.terrainQuality,location:R,state:P,dateState:$,setDateState:c}),b.controlStyle===Aa.CURVE&&A.jsx(G.Suspense,{fallback:null,children:A.jsx(Dg,{location:R,dateState:$,setDateState:c,onClose:()=>o({...b,controlStyle:Aa.QUICK})})}),r&&b.showDisplaySettings&&A.jsx(G.Suspense,{fallback:null,children:A.jsx(Ig,{tiledShadows:C,debugEnabled:e,state:b,setState:o,terrainSources:V,map:i})}),e&&b.enabled&&b.showProjectionDebugView&&i&&A.jsx(G.Suspense,{fallback:null,children:A.jsx(Cg,{map:i,solarPosition:Ai($,R),settings:{showSunDebugVector:b.showSunDebugVector??!0,showTileBounds:b.showTileBounds??!0},onSettingsChange:k=>o({...b,...k}),onClose:()=>o({...b,showProjectionDebugView:!1})})})]})};export{kg as M,kr as S,pd as a,Sd as b,vd as c,qg as d,jg as e,Pa as f,Ku as g,Vg as h,Gg as i,Ug as j,vs as k,Yg as l,$g as p,qa as r,Xu as s,Td as u};
