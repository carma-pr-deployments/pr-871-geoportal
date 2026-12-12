const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/shadow-projection-debug-publisher-D5wX7SxS.js","assets/index-DaUIz9BI.js","assets/vendor-react-core-CYdYPvPj.js","assets/vendor-ui-icons-CNb68VTK.js","assets/vendor-cismap-CoGTF18r.js","assets/vendor-leaflet-DX9FOFEM.js","assets/vendor-ui-CTRghTVS.js","assets/vendor-cismap-B7ACQiI2.css","assets/vendor-maplibre-Bd7gFevx.js","assets/index-DT-tHcIc.css","assets/shadow-sun-vector-DCm9PqHX.js","assets/ShadowProjectionDebugView-CPkKKoEL.js","assets/ViewStateVisualizer-Dco7C22n.js","assets/ShadowSimulationDisplaySettingsPanel-DMSoX-C2.js","assets/ShadowSimulationCurveSettings-BAUlyco4.js"])))=>i.map(i=>d[i]);
import{h as Dr,ac as Ln,ad as nr,ae as Nr,af as gl,ag as ko,j as Fr,ah as Ss,ai as se,aj as He,ak as Ke,al as _t,am as Pr,an as Pe,ao as sr,ap as Ut,aq as yn,ar as ys,as as Qi,at as Fn,au as nt,q as vl,av as Sl,aw as Bn,ax as Go,ay as xe,az as Jt,aA as er,aB as yl,aC as wl,aD as Lt,a2 as A,aE as Si,aF as zo,aG as Tl,aH as _l,aI as wn,aJ as Br,aK as re,aL as dt,V as x,aM as xl,k as Be,aN as Wo,aO as El,aP as bl,aQ as Vo,aR as L,aS as Hn,aT as jo,O as ws,aU as Yo,aV as va,v as Ts,aW as _s,aX as Sa,aY as Rl,aZ as Al,a_ as ya,a$ as Ml,b0 as Cl,b1 as Il,b2 as $o,b3 as Ct,b4 as Dl,b5 as Ko,b6 as Nl,b7 as Tn,b8 as Pl,r as wa,c as Ue,b9 as Ol,D as qo,ba as Ll,u as Fl,bb as yi,bc as Bl,bd as Hl,be as gn,bf as Xo,bg as tr,bh as Ul,bi as Ji,bj as xs,bk as Zo,bl as kl,bm as Gl,bn as ir,bo as zl,bp as Wl,bq as Ta,br as Vl,bs as jl,bt as Mt,bu as Es,bv as Hr,bw as _n,G as bs,ab as je,bx as rn,by as Yl,bz as Qo,bA as $l,bB as Kl,bC as _a,bD as xa,bE as ql,bF as _e,bG as Jo,T as Xl,bH as wi,bI as Ti,bJ as Zl,bK as ec,bL as Ql,bM as Jl,bN as _i,bO as eu,bP as tu,bQ as ru,bR as xi,bS as Ea,bT as yr,bU as nu,g as iu,d as su,bV as au,L as xn,bW as ou,bX as ba,a7 as tc,bY as rc,bZ as cu,b_ as lu,b$ as uu,c0 as du,c1 as hu,c2 as mu,c3 as fu,c4 as pu,c5 as gu,c6 as vu,c7 as Ra,a9 as Su}from"./index-DaUIz9BI.js";import{g as yu,r as G,d as wu}from"./vendor-react-core-CYdYPvPj.js";import{F as Tt,X as Tu,bO as _u,Y as xu,z as Eu,D as nc,bs as bu,bt as Ru,bf as Au,i as Mu,j as Cu}from"./vendor-ui-icons-CNb68VTK.js";import"./vendor-cismap-CoGTF18r.js";import"./vendor-leaflet-DX9FOFEM.js";import{a as Iu}from"./vendor-maplibre-Bd7gFevx.js";import{K as Du,L as Nu,N as Pu,d as Ou}from"./vendor-ui-CTRghTVS.js";const Aa=20;class Lu{constructor(e,r=256*1024**2){this.renderer=e,this.maximumBytes=r,this.quad.frustumCulled=!1,this.scene.add(this.quad)}target=null;key=null;broken=!1;captures=0;reuses=0;scene=new Dr;camera=new Ln;material=new nr({glslVersion:Nr,uniforms:{color:{value:null},depth:{value:null}},vertexShader:`out vec2 uvCopy;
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
      }`,depthTest:!0,depthFunc:gl,depthWrite:!0,transparent:!0,blending:ko});quad=new Fr(new Ss(2,2),this.material);get stats(){return{captures:this.captures,reuses:this.reuses,bytes:this.target?this.target.width*this.target.height*Aa:0,broken:this.broken}}invalidate(){this.key=null}render(e,r,n,i){var v,S;const a=this.renderer;if(this.broken||!Number.isInteger(r)||!Number.isInteger(n)||r<1||n<1||r>a.capabilities.maxTextureSize||n>a.capabilities.maxTextureSize||r*n*Aa>this.maximumBytes||!a.extensions.has("EXT_color_buffer_float"))return this.releaseTarget(),i(),!1;const o=a.getRenderTarget(),s=a.getActiveCubeFace(),c=a.getActiveMipmapLevel(),l=a.getViewport(new se),u=a.getScissor(new se),d=a.getScissorTest(),m=a.getClearColor(new He),p=a.getClearAlpha(),g=a.autoClear,f=()=>{a.setRenderTarget(o,s,c),a.setViewport(l),a.setScissor(u),a.setScissorTest(d),a.setClearColor(m,p),a.autoClear=g};try{if(((v=this.target)==null?void 0:v.width)!==r||((S=this.target)==null?void 0:S.height)!==n){this.releaseTarget(),this.target=new Ke(r,n,{type:_t,format:Pr,minFilter:Pe,magFilter:Pe,depthTexture:new sr(r,n,Ut),samples:0});try{a.initRenderTarget(this.target)}catch{return this.broken=!0,this.releaseTarget(),f(),i(),!1}}const _=JSON.stringify([e,r,n,a.outputColorSpace,a.toneMapping,a.toneMappingExposure,o==null?void 0:o.texture.colorSpace]);return a.autoClear=!1,this.key!==_?(this.key=null,a.setRenderTarget(this.target),a.setViewport(new se(0,0,r,n)),a.setScissorTest(!1),a.setClearColor(0,0),a.clear(!0,!0,!1),i(),this.key=_,this.captures+=1):this.reuses+=1,f(),a.autoClear=!1,this.material.uniforms.color.value=this.target.texture,this.material.uniforms.depth.value=this.target.depthTexture,a.render(this.scene,this.camera),!0}catch(_){throw this.invalidate(),_}finally{f()}}releaseTarget(){var e,r,n;(r=(e=this.target)==null?void 0:e.depthTexture)==null||r.dispose(),(n=this.target)==null||n.dispose(),this.target=null,this.key=null}dispose(){this.releaseTarget(),this.broken=!0,this.material.dispose(),this.quad.geometry.dispose()}}const Ma=(t,e,r,n,i)=>{const a=n+e,o=Math.floor(a),s=a-o;if(o===0)return{dateState:t,yearDayProgress:s};const c=i?{year:t.year,dayOfYear:(t.dayOfYear-1+o)%yn(t.year)+1}:Qi(t,o);return{dateState:(i?{...t,...c}:Fn({...t,...c},r))??t,yearDayProgress:s}},Ca=(t,e,r,n,i)=>{if(!i)return{dateState:{...t,minutes:(t.minutes+e)%1440},yearDayProgress:0};const a=ys(t,r),o=Math.ceil(a.sunriseMinutes),s=Math.floor(a.sunsetMinutes),l=(n&&(t.minutes<o||t.minutes>s)?o:t.minutes)+e;return{dateState:{...t,minutes:l>s?o+(n?(l-o)%Math.max(1,s-o):0):l},yearDayProgress:0}},Fu=(t,e,r,n,i,a={})=>{const o=e??r;if(!(t!=null&&t.enabled)||!t.isAnimating)return{dateState:o,yearDayProgress:i};const s=a.elapsedMs!==void 0,c=(t.animationMode??nt.DAY)===nt.YEAR,l=t.animationDaylightOnly!==!1,u=t.animationCycleSeconds;if(s&&u!==void 0&&u>0){const m=Math.max(0,a.elapsedMs??0)/(u*1e3);if(c)return Ma(o,m*yn(o.year),n,i,!0);const p=ys(o,n),g=l?Math.max(1,p.sunsetMinutes-p.sunriseMinutes):1440;return Ca(o,m*g,n,!0,l)}const d=(t.animationSpeed??4)*(s?Math.max(0,a.elapsedMs??0)*60/1e3:1);return c?Ma(o,d/(s?4:2),n,i,s):Ca(o,d,n,s,l)},nn=3,Bu=.5,ct=64,Ia=.01,Da=(t,e,r)=>Math.min(r**2,Math.max(ct**2,Math.floor(t!==void 0&&Number.isFinite(t)&&t>0?t:e))),Na=(t,e)=>{const{mapSize:r,maxMapSize:n,elevationSine:i,sunDiscGuardMeters:a,groundTexelFit:o}=e,s=t.right-t.left+2*a,c=t.top-t.bottom+2*a,l=Math.max(Ia,Math.abs(i)),d=2*(o?nn+Bu:nn);let m=r,p=r,g=!1,f=!1;const v=e.groundTexelTargetMeters;if(v!==void 0&&(!Number.isFinite(v)||v<=0))throw new RangeError("Shadow ground texel target must be positive and finite");if(v!==void 0){const Y=O=>Math.max(ct,2**Math.ceil(Math.log2(O))),V=Y(s/v+d),oe=Y(c/(v*l)+d);m=Math.min(n,V),p=Math.min(n,oe),g=m<V||p<oe}else if(o){const Y=s*l/c,V=e.mapTexelBudget??r*r,oe=d*(Y+1),O=V-d*d,z=2*O/(oe+Math.sqrt(oe**2+4*Y*O)),k=Y*z+d,q=z+d;g=k>n||q>n;const pe=Math.max(s,c)/(r-d),ce=Math.min(r,Math.max(ct,Math.ceil((s/pe+d)/ct)*ct)),me=Math.min(r,Math.max(ct,Math.ceil((c/pe+d)/ct)*ct));f=k<ce||q<me;const we=Math.min(Math.max(k,ce,V/n),n,V/me),U=K=>Math.floor(K/ct+1e-9)*ct;m=Math.max(ce,U(we)),p=Math.max(me,U(Math.min(n,V/m)))}const S=e.mapDimensions;S&&(f||(f=m!==S.width||p!==S.height),m=S.width,p=S.height);const _=s/Math.max(1,m-d),M=c/Math.max(1,p-d),D=Math.max(_,M,Number.EPSILON),C=o?_:D,R=o?M:D,I=Math.round((t.left+t.right)/2/C)*C,F=Math.round((t.bottom+t.top)/2/R)*R,b=C*m,P=R*p;return{left:I-b/2,right:I+b/2,bottom:F-P/2,top:F+P/2,mapWidth:m,mapHeight:p,metersPerTexelX:C,metersPerTexelY:R,guardMetersX:C*nn,guardMetersY:R*nn,groundTexelWidthMeters:C,groundTexelHeightMeters:Math.abs(i)>Number.EPSILON?R/Math.abs(i):1/0,groundTexelFitLimited:o&&(g||f||Math.abs(i)<Ia)}},Hu=(t,e,r)=>{if(r<=0)return{planarMeters:0,depthMeters:0};const n=Math.sqrt(Math.max(0,1-e**2)),i=n>Math.sin(r)?Math.asin(Math.sin(r)/n):Math.PI;return{planarMeters:2*t*Math.sin(Math.min(Math.PI,i+r)/2),depthMeters:2*t*Math.sin(r/2)}},Or=vl(.53/2),Uu=Math.PI*(3-Math.sqrt(5)),ku=(t,e)=>{const r=Math.max(1,Math.floor(e)),n=(Math.floor(t)%r+r)%r,i=Or*Math.sqrt((n+.5)/r),a=n*Uu;return{angularRadius:i,tangentA:Math.cos(a)*i,tangentB:Math.sin(a)*i}},Gu=t=>{const e=Math.floor(t/2)+1,r=t%2===0?1:-1;return[r*(e*.7548776662466927%1-.5),r*(e*.5698402909980532%1-.5)]};var Un={},kn={};Object.defineProperty(kn,"__esModule",{value:!0});kn.default=void 0;var zu={items_per_page:"/ Seite",jump_to:"Gehe zu",jump_to_confirm:"bestätigen",page:"Seite",prev_page:"Vorherige Seite",next_page:"Nächste Seite",prev_5:"5 Seiten zurück",next_5:"5 Seiten vor",prev_3:"3 Seiten zurück",next_3:"3 Seiten vor",page_size:"Page Size"};kn.default=zu;var Gn={},Ur={},zn={},ic={exports:{}};(function(t){var e=Sl;function r(i,a){var o=Object.keys(i);if(Object.getOwnPropertySymbols){var s=Object.getOwnPropertySymbols(i);a&&(s=s.filter(function(c){return Object.getOwnPropertyDescriptor(i,c).enumerable})),o.push.apply(o,s)}return o}function n(i){for(var a=1;a<arguments.length;a++){var o=arguments[a]!=null?arguments[a]:{};a%2?r(Object(o),!0).forEach(function(s){e(i,s,o[s])}):Object.getOwnPropertyDescriptors?Object.defineProperties(i,Object.getOwnPropertyDescriptors(o)):r(Object(o)).forEach(function(s){Object.defineProperty(i,s,Object.getOwnPropertyDescriptor(o,s))})}return i}t.exports=n,t.exports.__esModule=!0,t.exports.default=t.exports})(ic);var Wu=ic.exports,Wn={};Object.defineProperty(Wn,"__esModule",{value:!0});Wn.commonLocale=void 0;Wn.commonLocale={yearFormat:"YYYY",dayFormat:"D",cellMeridiemFormat:"A",monthBeforeYear:!0};var Vu=Bn.default;Object.defineProperty(zn,"__esModule",{value:!0});zn.default=void 0;var Pa=Vu(Wu),ju=Wn,Yu=(0,Pa.default)((0,Pa.default)({},ju.commonLocale),{},{locale:"de_DE",today:"Heute",now:"Jetzt",backToToday:"Zurück zu Heute",ok:"OK",clear:"Zurücksetzen",month:"Monat",year:"Jahr",timeSelect:"Zeit wählen",dateSelect:"Datum wählen",monthSelect:"Wähle einen Monat",yearSelect:"Wähle ein Jahr",decadeSelect:"Wähle ein Jahrzehnt",dateFormat:"D.M.YYYY",dateTimeFormat:"D.M.YYYY HH:mm:ss",previousMonth:"Vorheriger Monat (PageUp)",nextMonth:"Nächster Monat (PageDown)",previousYear:"Vorheriges Jahr (Ctrl + left)",nextYear:"Nächstes Jahr (Ctrl + right)",previousDecade:"Vorheriges Jahrzehnt",nextDecade:"Nächstes Jahrzehnt",previousCentury:"Vorheriges Jahrhundert",nextCentury:"Nächstes Jahrhundert"});zn.default=Yu;var kr={};Object.defineProperty(kr,"__esModule",{value:!0});kr.default=void 0;const $u={placeholder:"Zeit auswählen",rangePlaceholder:["Startzeit","Endzeit"]};kr.default=$u;var sc=Bn.default;Object.defineProperty(Ur,"__esModule",{value:!0});Ur.default=void 0;var Ku=sc(zn),qu=sc(kr);const Xu={lang:Object.assign({placeholder:"Datum auswählen",rangePlaceholder:["Startdatum","Enddatum"],shortWeekDays:["So","Mo","Di","Mi","Do","Fr","Sa"],shortMonths:["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"]},Ku.default),timePickerLocale:Object.assign({},qu.default)};Ur.default=Xu;var Zu=Bn.default;Object.defineProperty(Gn,"__esModule",{value:!0});Gn.default=void 0;var Qu=Zu(Ur);Gn.default=Qu.default;var Vn=Bn.default;Object.defineProperty(Un,"__esModule",{value:!0});Un.default=void 0;var Ju=Vn(kn),ed=Vn(Gn),td=Vn(Ur),rd=Vn(kr);const We="${label} ist nicht gültig. ${type} erwartet",nd={locale:"de",Pagination:Ju.default,DatePicker:td.default,TimePicker:rd.default,Calendar:ed.default,global:{placeholder:"Bitte auswählen"},Table:{filterTitle:"Filter-Menü",filterConfirm:"OK",filterReset:"Zurücksetzen",filterEmptyText:"Keine Filter",filterSearchPlaceholder:"Suche in Filtern",filterCheckall:"Alle auswählen",selectAll:"Selektiere Alle",selectInvert:"Selektion Invertieren",selectionAll:"Wählen Sie alle Daten aus",sortTitle:"Sortieren",emptyText:"Keine Daten",expand:"Zeile erweitern",collapse:"Zeile reduzieren",triggerDesc:"Klicken zur absteigenden Sortierung",triggerAsc:"Klicken zur aufsteigenden Sortierung",cancelSort:"Klicken zum Abbrechen der Sortierung"},Tour:{Next:"Weiter",Previous:"Zurück",Finish:"Fertig"},Modal:{okText:"OK",cancelText:"Abbrechen",justOkText:"OK"},Popconfirm:{okText:"OK",cancelText:"Abbrechen"},Transfer:{titles:["",""],searchPlaceholder:"Suchen",itemUnit:"Eintrag",itemsUnit:"Einträge",remove:"Entfernen",selectCurrent:"Alle auf aktueller Seite auswählen",removeCurrent:"Auswahl auf aktueller Seite aufheben",selectAll:"Alle auswählen",removeAll:"Auswahl aufheben",selectInvert:"Auswahl umkehren"},Upload:{uploading:"Hochladen...",removeFile:"Datei entfernen",uploadError:"Fehler beim Hochladen",previewFile:"Dateivorschau",downloadFile:"Download-Datei"},Empty:{description:"Keine Daten"},Text:{edit:"Bearbeiten",copy:"Kopieren",copied:"Kopiert",expand:"Erweitern"},Form:{defaultValidateMessages:{default:"Feld-Validierungsfehler: ${label}",required:"Bitte geben Sie ${label} an",enum:"${label} muss eines der folgenden sein [${enum}]",whitespace:"${label} darf kein Leerzeichen sein",date:{format:"${label} ist ein ungültiges Datumsformat",parse:"${label} kann nicht in ein Datum umgewandelt werden",invalid:"${label} ist ein ungültiges Datum"},types:{string:We,method:We,array:We,object:We,number:We,date:We,boolean:We,integer:We,float:We,regexp:We,email:We,url:We,hex:We},string:{len:"${label} muss genau ${len} Zeichen lang sein",min:"${label} muss mindestens ${min} Zeichen lang sein",max:"${label} darf höchstens ${max} Zeichen lang sein",range:"${label} muss zwischen ${min} und ${max} Zeichen lang sein"},number:{len:"${label} muss gleich ${len} sein",min:"${label} muss mindestens ${min} sein",max:"${label} darf maximal ${max} sein",range:"${label} muss zwischen ${min} und ${max} liegen"},array:{len:"Es müssen ${len} ${label} sein",min:"Es müssen mindestens ${min} ${label} sein",max:"Es dürfen maximal ${max} ${label} sein",range:"Die Anzahl an ${label} muss zwischen ${min} und ${max} liegen"},pattern:{mismatch:"${label} entspricht nicht dem ${pattern} Muster"}}},Image:{preview:"Vorschau"},QRCode:{expired:"QR-Code abgelaufen",refresh:"Aktualisieren"}};Un.default=nd;var id=Un;const sd=yu(id),jn=(t,e,r)=>Fn(e,r)??t,ad=(t,e,r,n)=>jn(t,{...t,year:e,dayOfYear:r},n),od=(t,e,r=new Date)=>{const n=Go(r,t.timeZone);return jn(t,{...n,minutes:t.minutes},e)},cd=(t,e,r=new Date)=>{const n=Go(r,t.timeZone);return Fn(n,e)??t},es=new WeakMap,ac=t=>{let e=es.get(t);return e||(e={owners:new Set,listeners:new Set},es.set(t,e)),e},ld=t=>{const e=G.useMemo(()=>Symbol("shadow-time-control"),[t]),r=G.useCallback(n=>{if(!t)return;const i=ac(t),a=i.owners.size>0;n?i.owners.add(e):i.owners.delete(e),a!==i.owners.size>0&&i.listeners.forEach(o=>o())},[t,e]);return G.useEffect(()=>()=>r(!1),[r]),r},ud=t=>{const e=G.useCallback(n=>{if(!t)return()=>{};const{listeners:i}=ac(t);return i.add(n),()=>{i.delete(n)}},[t]),r=G.useCallback(()=>{var n;return t!==null&&(((n=es.get(t))==null?void 0:n.owners.size)??0)>0},[t]);return G.useSyncExternalStore(e,r,()=>!1)},dd=(t,e)=>({latitude:(t==null?void 0:t.latitude)??e.latitude,longitude:(t==null?void 0:t.longitude)??e.longitude}),hd=(t,e)=>t.latitude===e.latitude&&t.longitude===e.longitude,Oa=(t,e,r)=>{const n=t==null?void 0:t.getCenter();return dd(n?{latitude:n.lat,longitude:n.lng}:null,{latitude:e,longitude:r})},oc=(t,e,r)=>{const[n,i]=G.useState(()=>Oa(t,e,r));return G.useEffect(()=>{const a=()=>{const o=Oa(t,e,r);i(s=>hd(s,o)?s:o)};if(a(),!!t)return t.on(xe.MOVE_END,a),()=>{t.off(xe.MOVE_END,a)}},[e,r,t]),n},wr="flex h-9 min-w-0 items-center justify-center whitespace-nowrap rounded-md border border-neutral-300 bg-white px-1 text-center text-sm text-neutral-800 transition-colors hover:border-amber-500 hover:text-amber-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/40",cc="h-8 whitespace-nowrap border-r border-neutral-300 px-3 text-sm text-neutral-700 transition-colors last:border-r-0 hover:text-amber-700",kg=[{label:"120 FPS",value:Jt.FPS_120},{label:"60 FPS",value:Jt.FPS_60},{label:"30 FPS",value:Jt.FPS_30},{label:"Ultra",value:Jt.ULTRA}],Gg=[{label:"0,25 px",value:.25},{label:"0,5 px",value:.5},{label:"1 px",value:1},{label:"2 px",value:2},{label:"4 px",value:4}],zg=[{value:er.HDR_16,label:"HDR · 16 Bit (Experiment)"},{value:er.HDR_16_32,label:"HDR · 16/32 Bit (Standard)"},{value:er.HDR_32,label:"HDR · 32 Bit (ohne MSAA)"},{value:er.SDR_8,label:"SDR · 8 Bit (Experiment)"}],md=t=>`${String(t).padStart(2,"0")}:00`,fd=(t,e,r)=>({"--shadow-range-progress":`${r>e?Math.max(0,Math.min(100,(t-e)/(r-e)*100)):0}%`});var pd={exports:{}};(function(t,e){(function(r,n){t.exports=n(Du)})(wu,function(r){function n(c){return c&&typeof c=="object"&&"default"in c?c:{default:c}}var i=n(r),a={s:"ein paar Sekunden",m:["eine Minute","einer Minute"],mm:"%d Minuten",h:["eine Stunde","einer Stunde"],hh:"%d Stunden",d:["ein Tag","einem Tag"],dd:["%d Tage","%d Tagen"],M:["ein Monat","einem Monat"],MM:["%d Monate","%d Monaten"],y:["ein Jahr","einem Jahr"],yy:["%d Jahre","%d Jahren"]};function o(c,l,u){var d=a[u];return Array.isArray(d)&&(d=d[l?0:1]),d.replace("%d",c)}var s={name:"de",weekdays:"Sonntag_Montag_Dienstag_Mittwoch_Donnerstag_Freitag_Samstag".split("_"),weekdaysShort:"So._Mo._Di._Mi._Do._Fr._Sa.".split("_"),weekdaysMin:"So_Mo_Di_Mi_Do_Fr_Sa".split("_"),months:"Januar_Februar_März_April_Mai_Juni_Juli_August_September_Oktober_November_Dezember".split("_"),monthsShort:"Jan._Feb._März_Apr._Mai_Juni_Juli_Aug._Sept._Okt._Nov._Dez.".split("_"),ordinal:function(c){return c+"."},weekStart:1,yearStart:4,formats:{LTS:"HH:mm:ss",LT:"HH:mm",L:"DD.MM.YYYY",LL:"D. MMMM YYYY",LLL:"D. MMMM YYYY HH:mm",LLLL:"dddd, D. MMMM YYYY HH:mm"},relativeTime:{future:"in %s",past:"vor %s",s:o,m:o,mm:o,h:o,hh:o,d:o,dd:o,M:o,MM:o,y:o,yy:o}};return i.default.locale(s,null,!0),s})})(pd);const lc=[{minimumElevationDegrees:_l,color:"#d97706",label:"Tag"},{minimumElevationDegrees:-6,color:"#a8a29e",label:"Bürgerliche Dämmerung"},{minimumElevationDegrees:-12,color:"#64748b",label:"Nautische Dämmerung"},{minimumElevationDegrees:-18,color:"#334155",label:"Astronomische Dämmerung"}],La="#0f172a",Fa=`${lc.map(({label:t})=>t).join(" · ")} · Nacht`,gd=({config:t,libreMap:e,state:r,setState:n,dateState:i,setDateState:a,onTimeInteractionChange:o,showYearSlider:s=!1,compact:c=!1})=>{var K;const{latitude:l=wn.latitude,longitude:u=wn.longitude}=t??{},d=ld(e),m=N=>{d(N),o==null||o(N)},p=oc(e,l,u),[g,f]=G.useState(!1),v=i,S=v==null?void 0:v.year,_=v==null?void 0:v.timeZone,M=v==null?void 0:v.minutes,D=G.useMemo(()=>new Intl.DateTimeFormat("de-DE",{timeZone:_,timeZoneName:"short"}),[_]),{latitude:C,longitude:R}=p,I=G.useMemo(()=>s&&!c&&S&&_?lc.map(N=>({...N,windows:yl({year:S,timeZone:_},{latitude:C,longitude:R},{minimumElevationDegrees:N.minimumElevationDegrees})})):[],[s,c,S,_,C,R]),F=G.useMemo(()=>{var De,Ne;const N=[];let H="";const he=((De=I[0])==null?void 0:De.windows.length)??0;for(let ae=0;ae<he;ae+=1){const Ee=((Ne=I.find(({windows:j})=>{const Q=j[ae];return Q.polarDay||!Q.polarNight&&M!==void 0&&M>=Q.sunriseMinutes&&M<=Q.sunsetMinutes}))==null?void 0:Ne.color)??La;if(Ee===H)continue;const Se=ae===0?0:(ae-.5)/(he-1)*100;H&&N.push(`${H} ${Se}%`),N.push(`${Ee} ${Se}%`),H=Ee}return N.length?`linear-gradient(to right, ${N.join(", ")}, ${H} 100%)`:void 0},[I,M]),b=G.useMemo(()=>{var N;return v?((N=I[0])==null?void 0:N.windows[v.dayOfYear-1])??ys(v,p):null},[p,v,I]),P=G.useMemo(()=>v?Nu(new Date(Date.UTC(v.year,0,v.dayOfYear))).locale("de"):null,[v]);if(!r||!v||!b||!P)return null;const Y=s&&!c?(K=D.formatToParts(wl(v)).find(({type:N})=>N==="timeZoneName"))==null?void 0:K.value:void 0,V=r.animationDaylightOnly===!1?0:Math.ceil(b.sunriseMinutes),oe=r.animationDaylightOnly===!1?1439:Math.floor(b.sunsetMinutes),O=Lt(Math.ceil(b.sunriseMinutes)),z=Lt(Math.floor(b.sunsetMinutes)),k=Lt(b.solarNoonMinutes),q=b.polarDay?1440:b.polarNight?0:Math.round(Math.max(0,b.sunsetMinutes-b.sunriseMinutes)),pe=`${Math.floor(q/60)} h ${String(q%60).padStart(2,"0")} min`,ce=[...I.flatMap(({windows:N,color:H})=>{const he=N[v.dayOfYear-1];if(he.polarNight)return[];const De=he.polarDay?0:he.sunriseMinutes/1440*100,Ne=he.polarDay?100:he.sunsetMinutes/1440*100;return`linear-gradient(to right, transparent 0 ${De}%, ${H} ${De}% ${Ne}%, transparent ${Ne}% 100%)`}),La].join(", "),me=N=>{a(s?N:jn(v,N,p))},we={onPointerDown:N=>{N.currentTarget.setPointerCapture(N.pointerId),m(!0)},onPointerUp:()=>m(!1),onPointerCancel:()=>m(!1),onLostPointerCapture:()=>m(!1),onKeyDown:N=>{["ArrowLeft","ArrowRight","ArrowUp","ArrowDown","Home","End","PageUp","PageDown"].includes(N.key)&&m(!0)},onKeyUp:()=>m(!1),onBlur:()=>m(!1)},U=N=>{const H=!!(r.isAnimating&&(r.animationMode??nt.DAY)===N),he=N===nt.YEAR,De=s?he?"Jahreslauf":"Tageslauf":"Animation";return A.jsx("button",{type:"button",className:`${he&&s?"shadow-simulation-header-year-play":"shadow-simulation-header-play"} flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-amber-50 text-amber-600 hover:bg-amber-100`,"aria-label":`${De} ${H?"pausieren":"starten"}`,"aria-pressed":H,onClick:()=>n({...r,enabled:s?!0:r.enabled,animationMode:N,isAnimating:!H}),children:A.jsx(Tt,{icon:H?bu:Ru})})};return A.jsx("div",{className:`shadow-simulation-header-controls text-sm text-neutral-700${s?" shadow-simulation-dual-time":""}${c?" shadow-simulation-dual-time--compact":""}`,"data-test-id":"shadow-simulation-header-controls",children:A.jsxs("div",{className:"shadow-simulation-header-layout",children:[A.jsxs("div",{className:"shadow-simulation-header-date grid grid-cols-[28px_minmax(0,118px)_28px] items-center",children:[A.jsx("button",{type:"button",className:"flex h-9 w-7 items-center justify-center rounded-full hover:bg-neutral-100","aria-label":"Vorheriger Tag",hidden:s,onClick:()=>me({...v,...Qi(v,-1)}),children:A.jsx(Tt,{icon:Tu})}),A.jsxs("div",{className:"relative min-w-0 justify-self-center",children:[A.jsxs("button",{type:"button",className:"flex h-9 max-w-full items-center gap-1.5 whitespace-nowrap rounded-md px-1 tabular-nums hover:bg-neutral-100","aria-label":"Datum auswählen",title:Si(v),"aria-expanded":g,onClick:()=>f(!0),children:[A.jsx(Tt,{icon:_u,className:"shrink-0 text-neutral-500"}),A.jsx("span",{className:"truncate",children:Si(v,s&&!c)})]}),s&&!c&&A.jsxs("span",{className:"shadow-simulation-day-length",title:"Zeit zwischen Sonnenaufgang und Sonnenuntergang",children:["Tageslänge ",pe]}),A.jsx(Pu,{open:g,value:P,locale:sd.DatePicker,format:"D. MMMM YYYY",allowClear:!1,inputReadOnly:!0,getPopupContainer:N=>N.parentElement??N,onOpenChange:f,onChange:N=>{N&&(me({...v,year:N.year(),dayOfYear:zo(N.year(),N.month(),N.date())}),f(!1))},className:"pointer-events-none absolute left-0 top-full h-0 w-0 overflow-hidden p-0 opacity-0","aria-label":"Datum auswählen"})]}),A.jsx("button",{type:"button",className:"flex h-9 w-7 items-center justify-center rounded-full hover:bg-neutral-100","aria-label":"Nächster Tag",hidden:s,onClick:()=>me({...v,...Qi(v,1)}),children:A.jsx(Tt,{icon:xu})})]}),s&&U(nt.YEAR),s&&!c&&A.jsxs("div",{className:"shadow-simulation-header-year-range shadow-simulation-slider",title:Fa,style:{"--shadow-range-background":F},children:[A.jsx("input",{...we,type:"range",min:1,max:yn(v.year),step:1,value:v.dayOfYear,onChange:N=>me({...v,dayOfYear:Number(N.currentTarget.value)}),className:"shadow-simulation-range cursor-pointer","aria-label":"Tag des Jahres","aria-valuetext":Si(v),"data-test-id":"shadow-simulation-ribbon-year"}),A.jsx("div",{className:"shadow-simulation-slider-ticks","aria-hidden":"true",children:Tl(v.year).map(({dayOfYear:N,label:H},he)=>A.jsx("span",{style:{left:`${(N-1)/(yn(v.year)-1)*100}%`},title:H,children:he%3===0?H.slice(0,3):null},N))})]}),A.jsx("span",{className:"shadow-simulation-header-divider h-7 w-px bg-neutral-200","aria-hidden":"true",hidden:s}),A.jsxs("label",{className:"shadow-simulation-header-time m-0 flex h-9 w-fit cursor-pointer items-center gap-1.5 rounded-md px-1 hover:bg-neutral-100",children:[A.jsx(Tt,{icon:Eu,className:"shrink-0 text-neutral-500"}),A.jsx("input",{type:"time",value:Lt(s?Math.floor(v.minutes):v.minutes),min:Lt(s?0:V),max:Lt(s?1439:oe),step:60,onClick:N=>{try{N.currentTarget.showPicker()}catch{return}},onChange:N=>{const[H,he]=N.currentTarget.value.split(":").map(Number);!Number.isFinite(H)||!Number.isFinite(he)||me({...v,minutes:H*60+he})},className:"shadow-simulation-time-input w-[46px] cursor-pointer bg-transparent p-0 text-sm font-medium leading-none tabular-nums text-neutral-800 outline-none","aria-label":"Uhrzeit auswählen","data-test-id":"shadow-simulation-time-input"}),Y&&A.jsx("span",{className:"shadow-simulation-time-zone",title:v.timeZone,children:Y})]}),(!s||!c)&&A.jsxs("div",{className:"shadow-simulation-header-range shadow-simulation-slider",title:s?Fa:void 0,style:s?{"--shadow-range-background":ce}:void 0,children:[A.jsx("input",{...we,type:"range",min:s?0:V,max:s?1440:oe,step:1,value:v.minutes,disabled:s&&b.polarNight,onChange:N=>{const H={...v,minutes:Number(N.currentTarget.value)},he=s?Fn(H,p):H;he&&me(he)},className:"shadow-simulation-range cursor-pointer",style:s?void 0:fd(v.minutes,V,oe),"aria-label":"Uhrzeit","aria-valuetext":s?`${Lt(Math.floor(v.minutes))}; Sonnenaufgang ${O}, Sonnenhöchststand ${k}, Sonnenuntergang ${z}`:void 0,"data-test-id":"shadow-simulation-ribbon-time"}),s&&A.jsxs(A.Fragment,{children:[A.jsx("div",{className:"shadow-simulation-sun-markers","aria-hidden":"true",children:[{minutes:b.sunriseMinutes,label:"Sonnenaufgang",time:O,direction:1},{minutes:b.solarNoonMinutes,label:"Sonnenhöchststand",time:k,direction:0},{minutes:b.sunsetMinutes,label:"Sonnenuntergang",time:z,direction:-1}].filter(({direction:N})=>N===0||!b.polarDay&&!b.polarNight).map(N=>A.jsxs("span",{style:{left:`${N.minutes/1440*100}%`},title:`${N.label} ${N.time}`,children:[N.direction===0?A.jsx(Tt,{icon:nc}):A.jsxs("svg",{viewBox:"0 0 16 16",fill:"none",stroke:"currentColor",strokeWidth:"1.3",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[A.jsx("path",{d:"M1 12h14M4 12a4 4 0 0 1 8 0M1 8l1.5 1M15 8l-1.5 1M3 4l1 1M13 4l-1 1M8 1v5"}),A.jsx("path",{d:N.direction===1?"m6 3 2-2 2 2":"m6 4 2 2 2-2"})]}),A.jsx("span",{className:"shadow-simulation-sun-time",children:N.time})]},N.label))}),A.jsx("div",{className:"shadow-simulation-slider-ticks","aria-hidden":"true",children:Array.from({length:25},(N,H)=>A.jsx("span",{style:{left:`${H/24*100}%`},children:H%6===0?String(H).padStart(2,"0"):null},H))})]})]}),U(s?nt.DAY:r.animationMode??nt.DAY)]})})},vd=({value:t,onChange:e})=>A.jsx("div",{role:"group","aria-label":"Animationsgeschwindigkeit",className:"flex shrink-0 overflow-hidden rounded-md border border-neutral-300",children:[1,4,12].map(r=>A.jsxs("button",{type:"button",className:`${cc} px-3 ${t===r?"bg-amber-50 font-medium text-amber-700":"bg-white"}`,"aria-pressed":t===r,onClick:()=>e(r),children:[r,"×"]},r))}),Sd=1e3/30,yd=250,wd=({dateState:t,setDateState:e,location:r,shadowState:n,onFrame:i,realtime:a=!1})=>{const o=G.useRef(null),s=G.useRef(null),c=G.useRef(t),l=G.useRef(t),u=G.useRef(e),d=G.useRef(i);l.current=t,u.current=e,d.current=i;const{animationMode:m,animationSpeed:p,animationCycleSeconds:g,animationDaylightOnly:f,enabled:v,isAnimating:S}=n,_=v&&(S??!1);return G.useEffect(()=>{const M=t!==c.current;if(c.current=t,!!M){if(t===s.current){_||(o.current=null);return}o.current=null}},[_,t]),G.useEffect(()=>{if(!_)return;const M={animationMode:m,animationSpeed:p,animationCycleSeconds:g,animationDaylightOnly:f,enabled:v,isAnimating:S};let D=0,C=performance.now(),R=C;const I=V=>{s.current=V,u.current(V)},F=V=>{const oe=o.current??l.current,O=Fu(M,oe,oe,r,D,a?{elapsedMs:V-R}:void 0);R=V,D=O.yearDayProgress,o.current=O.dateState,d.current(O.dateState),V-C>=yd&&(C=V,I(O.dateState))};let b=0;const P=V=>{F(V),b=requestAnimationFrame(P)},Y=a?void 0:window.setInterval(()=>F(performance.now()),Sd);return a&&(b=requestAnimationFrame(P)),()=>{Y!==void 0&&window.clearInterval(Y),a&&cancelAnimationFrame(b);const V=o.current;V&&V!==s.current&&I(V)}},[_,m,p,g,f,v,S,r,a]),o},Ba=new WeakMap,Ha=(t,e,r,n,i="shadow-and-color")=>{const a=()=>r.render(t,n);if(e===void 0)return a(),!0;const o=t.getObjectById(e);if(!o)return!1;let s=Ba.get(o);if(!s){const l=new Set;o.traverse(u=>l.add(u)),Ba.set(o,l),s=l}if(i==="color-only"){const l=new Set;for(let d=o.parent;d;d=d.parent)l.add(d);const u=[];t.traverse(d=>{d.isMesh&&d.visible&&!s.has(d)&&!l.has(d)&&(u.push(d),d.visible=!1)});try{return a(),!0}finally{for(const d of u)d.visible=!0}}const c=r.renderBufferDirect;r.renderBufferDirect=function(...l){const[u,,,,d]=l;u===n&&d.isMesh&&!s.has(d)||c.apply(this,l)};try{return a(),!0}finally{r.renderBufferDirect=c}},Ua=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]],Td=({min:t,max:e})=>[new x(t.x,t.y,t.z),new x(e.x,t.y,t.z),new x(t.x,e.y,t.z),new x(e.x,e.y,t.z),new x(t.x,t.y,e.z),new x(e.x,t.y,e.z),new x(t.x,e.y,e.z),new x(e.x,e.y,e.z)],_d=t=>[t.coordinateSystem===xl?0:-1,1].flatMap(r=>[-1,1].flatMap(n=>[-1,1].map(i=>new x(i,n,r).unproject(t)))),Ei=(t,e,r)=>t.every(n=>n.distanceToPoint(e)>=-r),ka=(t,e,r)=>e.x>=t.min.x-r&&e.x<=t.max.x+r&&e.y>=t.min.y-r&&e.y<=t.max.y+r&&e.z>=t.min.z-r&&e.z<=t.max.z+r,ts=(t,e,r)=>{t.some(n=>n.distanceToSquared(e)<=r)||t.push(e)},Ga=(t,e,r,n,i,a)=>{const o=e.clone().sub(t);for(const s of r){const c=s.distanceToPoint(t),l=s.distanceToPoint(e),u=c-l;if(Math.abs(u)<=Number.EPSILON)continue;const d=c/u;if(d<0||d>1)continue;const m=t.clone().addScaledVector(o,d);n(m)&&ts(i,m,a)}},uc=(t,e,r=1e-6)=>{if(e.isEmpty())return[];t.updateMatrixWorld(!0);const n=new Br().setFromProjectionMatrix(new re().multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.coordinateSystem,t.reversedDepth);if(!n.intersectsBox(e))return[];const i=r*r,a=Td(e),o=_d(t),s=[];for(const l of a)Ei(n.planes,l,r)&&ts(s,l,i);for(const l of o)ka(e,l,r)&&ts(s,l,i);for(const[l,u]of Ua)Ga(a[l],a[u],n.planes,d=>Ei(n.planes,d,r),s,i);const c=[new dt(new x(1,0,0),-e.min.x),new dt(new x(-1,0,0),e.max.x),new dt(new x(0,1,0),-e.min.y),new dt(new x(0,-1,0),e.max.y),new dt(new x(0,0,1),-e.min.z),new dt(new x(0,0,-1),e.max.z)];for(const[l,u]of Ua)Ga(o[l],o[u],c,d=>ka(e,d,r)&&Ei(n.planes,d,r),s,i);return s},dc=(t,e)=>{const r=Gr(t).map(s=>new se(s.x,s.y,s.z,1).applyMatrix4(e));if(r.some(s=>s.w<=0))return new se(0,0,1,1);const n=Math.max(0,(Math.min(...r.map(s=>s.x/s.w))+1)/2),i=Math.max(0,(Math.min(...r.map(s=>s.y/s.w))+1)/2),a=Math.min(1,(Math.max(...r.map(s=>s.x/s.w))+1)/2),o=Math.min(1,(Math.max(...r.map(s=>s.y/s.w))+1)/2);return new se(n,i,Math.max(0,a-n),Math.max(0,o-i))},Gr=t=>[t.min.x,t.max.x].flatMap(e=>[t.min.y,t.max.y].flatMap(r=>[t.min.z,t.max.z].map(n=>new x(e,r,n)))),hc=(t,e,r)=>{const n=e.elements,i=Gr(t).map(s=>new se(s.x,s.y,s.z,1).applyMatrix4(e)),a=Math.min(...i.map(s=>s.w));if(a<=0)return 1/0;let o=0;for(const[s,c]of[[0,r.x],[1,r.y]])for(let l=0;l<3;l+=1){const u=Math.max(...i.map(d=>Math.abs(n[l*4+s]*d.w-(s===0?d.x:d.y)*n[l*4+3])));o+=(c*.5*u/(a*a))**2}return Math.sqrt(o)},xd=(t,e,r,n)=>{if(!(n>0&&Number.isFinite(n))||!(r.x>0&&r.y>0))throw new RangeError("Shadow page projection requires a positive pixel target and viewport");const i=new re().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),a=new Set;for(const{id:s,bounds:c}of t){if(a.has(s)||c.isEmpty()||![...c.min.toArray(),...c.max.toArray()].every(Number.isFinite))throw new RangeError("Receiver cells require unique IDs and finite, nonempty bounds");a.add(s)}const o=new Br().setFromProjectionMatrix(i);return t.filter(({bounds:s})=>o.intersectsBox(s)).map(s=>({...s,screenBounds:dc(s.bounds,i),groundTexelTargetMeters:Math.max(1e-9,n/hc(s.bounds,i,r))}))},Ed=(t,e,r,n,i)=>t.clone().union(t.clone().translate(e.clone().normalize().multiplyScalar(r))).expandByScalar(2*r*Math.sin(n/2)+i),bd=(t,e)=>t.flatMap(({bounds:r})=>uc(e,r).length>0?Gr(r):[]),sn={WEST:"west",EAST:"east",SOUTH:"south",NORTH:"north"},Tr=({bounds:t})=>(t.max.x-t.min.x)*(t.max.z-t.min.z),Rd=(t,e)=>t.min.z===e.min.z&&t.max.z===e.max.z&&(t.max.x===e.min.x||e.max.x===t.min.x)||t.min.x===e.min.x&&t.max.x===e.max.x&&(t.max.z===e.min.z||e.max.z===t.min.z),Ad=t=>{const e=new Map(t.map(n=>[n.id,n]));let r=!0;for(;r;){r=!1;for(const n of e.values()){if(Math.min(n.bounds.max.x-n.bounds.min.x,n.bounds.max.z-n.bounds.min.z)>=n.fragmentMergeWidthMeters)continue;const a=Tr(n),o=[...e.values()].filter(s=>s!==n&&(Tr(s)>a||Tr(s)===a&&s.id<n.id)&&Rd(n.bounds,s.bounds)).sort((s,c)=>Tr(c)-Tr(s)||(s.id<c.id?-1:s.id>c.id?1:0))[0];if(o){e.set(o.id,{...o,bounds:o.bounds.clone().union(n.bounds)}),e.delete(n.id),r=!0;break}}}return[...e.values()].map(({id:n,bounds:i})=>({id:n,bounds:i}))},bi=t=>({west:t.min.x,east:t.max.x,south:t.min.z,north:t.max.z}),mc=(t,e)=>t.west<e.east&&t.east>e.west&&t.south<e.north&&t.north>e.south,Md=(t,e,r)=>{if(!mc(t,e))return[t];const n=Math.max(t.west,e.west),i=Math.min(t.east,e.east),a=Math.max(t.south,e.south),o=Math.min(t.north,e.north);return[{...t,east:n,side:sn.WEST},{...t,west:i,side:sn.EAST},{west:n,east:i,south:t.south,north:a,side:sn.SOUTH},{west:n,east:i,south:o,north:t.north,side:sn.NORTH}].filter(s=>s.west<s.east&&s.south<s.north).map(({side:s,...c})=>({...c,splitPath:[...t.splitPath,r,s]}))},Cd=t=>{const e=new Set;for(const{id:i,bounds:a}of t){if(e.has(i)||a.isEmpty()||![...a.min.toArray(),...a.max.toArray()].every(Number.isFinite))throw new RangeError("Receiver tiles require unique IDs and finite bounds");e.add(i)}const r=[...t].sort((i,a)=>i.id<a.id?-1:i.id>a.id?1:0);if(r.every(({receiverObjectId:i})=>i!==void 0))return r;const n=r.flatMap(({id:i,bounds:a},o)=>{const s=bi(a);return s.west===s.east||s.south===s.north?[]:r.slice(0,o).reduce((l,u)=>l.flatMap(d=>Md(d,bi(u.bounds),u.id)),[{...s,splitPath:[]}]).map(l=>{const u=r.reduce((d,m)=>mc(l,bi(m.bounds))?[Math.min(d[0],m.bounds.min.y),Math.max(d[1],m.bounds.max.y)]:d,[a.min.y,a.max.y]);return{fragmentMergeWidthMeters:l.splitPath.length===0?0:Math.max(.1,.01*Math.min(s.east-s.west,s.north-s.south)),id:l.splitPath.length===0?i:JSON.stringify([i,...l.splitPath]),bounds:new Be(new x(l.west,u[0],l.south),new x(l.east,u[1],l.north))}})});return Ad(n)},Id=(t,e=16)=>{if(!Number.isInteger(e)||e<=0||t.length===0)return[];const n=t.reduce((c,l)=>c.union(l.bounds),new Be).getCenter(new x),i=new Set(t.map(({id:c})=>c)),a=new Map;for(const c of t){const l=c.bounds.max.x-c.bounds.min.x;if(!(l>0&&Number.isFinite(l)))continue;const u=Math.round(c.bounds.min.x/l),d=Math.round(c.bounds.min.z/l);for(let m=-1;m<=1;m+=1)for(let p=-1;p<=1;p+=1){const g=`${l}:${u+m}:${d+p}`;i.has(g)||a.has(g)||a.set(g,{id:g,bounds:c.bounds.clone().translate(new x(m*l,0,p*l))})}}const o=Array.from({length:8},()=>[]);for(const c of a.values()){const l=c.bounds.getCenter(new x).sub(n),u=(Math.round(Math.atan2(l.z,l.x)/(Math.PI/4))+8)%8;o[u].push(c)}for(const c of o)c.sort((l,u)=>l.bounds.distanceToPoint(n)-u.bounds.distanceToPoint(n)||l.id.localeCompare(u.id));const s=[];for(let c=0;s.length<e;c+=1){const l=o.flatMap(u=>u[c]?[u[c]]:[]);if(l.length===0)break;s.push(...l.slice(0,e-s.length))}return s},Dd=(t,e)=>{const r=t.getCenter(new x);let n=null,i=1/0;for(const a of e){const o=a.receiverBounds.distanceToPoint(r);o<i&&Number.isInteger(a.terrainLevel)&&(i=o,n=a.terrainLevel)}return n};/**
 * postprocessing v6.39.5 build Wed Sep 09 2026
 * https://github.com/pmndrs/postprocessing
 * Copyright 2015-2026 Raoul van Rüschen
 * @license Zlib
 */var Nd=(()=>{const t=new Float32Array([-1,-1,0,3,-1,0,-1,3,0]),e=new Float32Array([0,0,2,0,0,2]),r=new Yo;return r.setAttribute("position",new va(t,3)),r.setAttribute("uv",new va(e,2)),r})(),Pd=class rs{static get fullscreenGeometry(){return Nd}constructor(e="Pass",r=new Dr,n=new ws){this.name=e,this.renderer=null,this.scene=r,this.camera=n,this.screen=null,this.rtt=!0,this.needsSwap=!0,this.needsDepthBlit=!1,this.needsDepthTexture=!1,this.enabled=!0}get renderToScreen(){return!this.rtt}set renderToScreen(e){if(this.rtt===e){const r=this.fullscreenMaterial;r!==null&&(r.needsUpdate=!0),this.rtt=!e}}set mainScene(e){}set mainCamera(e){}setRenderer(e){this.renderer=e}isEnabled(){return this.enabled}setEnabled(e){this.enabled=e}get fullscreenMaterial(){return this.screen!==null?this.screen.material:null}set fullscreenMaterial(e){let r=this.screen;r!==null?r.material=e:(r=new Fr(rs.fullscreenGeometry,e),r.frustumCulled=!1,this.scene===null&&(this.scene=new Dr),this.scene.add(r),this.screen=r)}getFullscreenMaterial(){return this.fullscreenMaterial}setFullscreenMaterial(e){this.fullscreenMaterial=e}getDepthTexture(){return null}setDepthTexture(e,r=Vo){}render(e,r,n,i,a){throw new Error("Render method not implemented!")}setSize(e,r){}initialize(e,r,n){}dispose(){for(const e of Object.keys(this)){const r=this[e];(r instanceof Ke||r instanceof Hn||r instanceof jo||r instanceof rs)&&this[e].dispose()}this.fullscreenMaterial!==null&&this.fullscreenMaterial.dispose()}},fc={NONE:0,DEPTH:1,CONVOLUTION:2},ie={SKIP:9,SET:30,ADD:0,ALPHA:1,AVERAGE:2,COLOR:3,COLOR_BURN:4,COLOR_DODGE:5,DARKEN:6,DIFFERENCE:7,DIVIDE:8,DST:9,EXCLUSION:10,HARD_LIGHT:11,HARD_MIX:12,HUE:13,INVERT:14,INVERT_RGB:15,LIGHTEN:16,LINEAR_BURN:17,LINEAR_DODGE:18,LINEAR_LIGHT:19,LUMINOSITY:20,MULTIPLY:21,NEGATION:22,NORMAL:23,OVERLAY:24,PIN_LIGHT:25,REFLECT:26,SATURATION:27,SCREEN:28,SOFT_LIGHT:29,SRC:30,SUBTRACT:31,VIVID_LIGHT:32},Od="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ld="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,src.a*opacity);}",Fd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=(dst.rgb+src.rgb)*0.5;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Bd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.xy,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Hd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=mix(step(0.0,b)*(1.0-min(vec3(1.0),(1.0-a)/max(b,1e-9))),vec3(1.0),step(1.0,a));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Ud="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=dst.rgb,b=src.rgb;vec3 c=step(0.0,a)*mix(min(vec3(1.0),a/max(1.0-b,1e-9)),vec3(1.0),step(1.0,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",kd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Gd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=abs(dst.rgb-src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",zd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb/max(src.rgb,1e-9);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Wd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-2.0*dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Vd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb,1.0);vec3 b=min(src.rgb,1.0);vec3 c=mix(2.0*a*b,1.0-2.0*(1.0-a)*(1.0-b),step(0.5,b));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",jd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=step(1.0,dst.rgb+src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Yd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(b.x,a.yz));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",$d="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Kd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=src.rgb*max(1.0-dst.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",qd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb,src.rgb);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Xd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Zd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=min(dst.rgb+src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Qd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=clamp(2.0*src.rgb+dst.rgb-1.0,0.0,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",Jd="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.xy,b.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",eh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb*src.rgb;return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",th="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(1.0-abs(1.0-dst.rgb-src.rgb),0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",rh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return mix(dst,src,opacity);}",nh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=2.0*src.rgb*dst.rgb;vec3 b=1.0-2.0*(1.0-src.rgb)*(1.0-dst.rgb);vec3 c=mix(a,b,step(0.5,dst.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ih="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 c=mix(mix(src2,dst.rgb,step(0.5*dst.rgb,src.rgb)),max(src2-1.0,vec3(0.0)),step(dst.rgb,src2-1.0));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",sh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=min(dst.rgb*dst.rgb/max(1.0-src.rgb,1e-9),1.0);vec3 c=mix(a,src.rgb,step(1.0,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ah="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 a=RGBToHSL(dst.rgb);vec3 b=RGBToHSL(src.rgb);vec3 c=HSLToRGB(vec3(a.x,b.y,a.z));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",oh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=dst.rgb+src.rgb-min(dst.rgb*src.rgb,1.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",ch="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 src2=2.0*src.rgb;vec3 d=dst.rgb+(src2-1.0);vec3 w=step(0.5,src.rgb);vec3 a=dst.rgb-(1.0-src2)*dst.rgb*(1.0-dst.rgb);vec3 b=mix(d*(sqrt(dst.rgb)-dst.rgb),d*dst.rgb*((16.0*dst.rgb-12.0)*dst.rgb+3.0),w*(1.0-step(0.25,dst.rgb)));vec3 c=mix(a,b,w);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",lh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){return src;}",uh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=max(dst.rgb-src.rgb,0.0);return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",dh="vec4 blend(const in vec4 dst,const in vec4 src,const in float opacity){vec3 c=mix(max(1.0-min((1.0-dst.rgb)/(2.0*src.rgb),1.0),0.0),min(dst.rgb/(2.0*(1.0-src.rgb)),1.0),step(0.5,src.rgb));return mix(dst,vec4(c,max(dst.a,src.a)),opacity);}",hh=new Map([[ie.ADD,Od],[ie.ALPHA,Ld],[ie.AVERAGE,Fd],[ie.COLOR,Bd],[ie.COLOR_BURN,Hd],[ie.COLOR_DODGE,Ud],[ie.DARKEN,kd],[ie.DIFFERENCE,Gd],[ie.DIVIDE,zd],[ie.DST,null],[ie.EXCLUSION,Wd],[ie.HARD_LIGHT,Vd],[ie.HARD_MIX,jd],[ie.HUE,Yd],[ie.INVERT,$d],[ie.INVERT_RGB,Kd],[ie.LIGHTEN,qd],[ie.LINEAR_BURN,Xd],[ie.LINEAR_DODGE,Zd],[ie.LINEAR_LIGHT,Qd],[ie.LUMINOSITY,Jd],[ie.MULTIPLY,eh],[ie.NEGATION,th],[ie.NORMAL,rh],[ie.OVERLAY,nh],[ie.PIN_LIGHT,ih],[ie.REFLECT,sh],[ie.SATURATION,ah],[ie.SCREEN,oh],[ie.SOFT_LIGHT,ch],[ie.SRC,lh],[ie.SUBTRACT,uh],[ie.VIVID_LIGHT,dh]]),mh=class extends Wo{constructor(t,e=1){super(),this._blendFunction=t,this.opacity=new L(e)}getOpacity(){return this.opacity.value}setOpacity(t){this.opacity.value=t}get blendFunction(){return this._blendFunction}set blendFunction(t){this._blendFunction=t,this.dispatchEvent({type:"change"})}getBlendFunction(){return this.blendFunction}setBlendFunction(t){this.blendFunction=t}getShaderCode(){return hh.get(this.blendFunction)}},fh=class extends Wo{constructor(t,e,{attributes:r=fc.NONE,blendFunction:n=ie.NORMAL,defines:i=new Map,uniforms:a=new Map,extensions:o=null,vertexShader:s=null}={}){super(),this.name=t,this.renderer=null,this.attributes=r,this.fragmentShader=e,this.vertexShader=s,this.defines=i,this.uniforms=a,this.extensions=o,this.blendMode=new mh(n),this.blendMode.addEventListener("change",c=>this.setChanged()),this._inputColorSpace=El,this._outputColorSpace=bl}get inputColorSpace(){return this._inputColorSpace}set inputColorSpace(t){this._inputColorSpace=t,this.setChanged()}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t,this.setChanged()}set mainScene(t){}set mainCamera(t){}getName(){return this.name}setRenderer(t){this.renderer=t}getDefines(){return this.defines}getUniforms(){return this.uniforms}getExtensions(){return this.extensions}getBlendMode(){return this.blendMode}getAttributes(){return this.attributes}setAttributes(t){this.attributes=t,this.setChanged()}getFragmentShader(){return this.fragmentShader}setFragmentShader(t){this.fragmentShader=t,this.setChanged()}getVertexShader(){return this.vertexShader}setVertexShader(t){this.vertexShader=t,this.setChanged()}setChanged(){this.dispatchEvent({type:"change"})}setDepthTexture(t,e=Vo){}update(t,e,r){}setSize(t,e){}initialize(t,e,r){}dispose(){for(const t of Object.keys(this)){const e=this[t];(e instanceof Ke||e instanceof Hn||e instanceof jo||e instanceof Pd)&&this[t].dispose()}}},ph="Invariant failed";function En(t,e){if(!t)throw new Error(ph)}const gh=new x;function pc(t,e,r=new x,n){const{x:i,y:a,z:o}=t,s=e.x,c=e.y,l=e.z,u=i*i*s,d=a*a*c,m=o*o*l,p=u+d+m,g=Math.sqrt(1/p);if(!Number.isFinite(g))return;const f=gh.copy(t).multiplyScalar(g);if(p<((n==null?void 0:n.centerTolerance)??.1))return r.copy(f);const v=f.multiply(e).multiplyScalar(2);let S=(1-g)*t.length()/(v.length()/2),_=0,M,D,C,R;do{S-=_,M=1/(1+S*s),D=1/(1+S*c),C=1/(1+S*l);const I=M*M,F=D*D,b=C*C,P=I*M,Y=F*D,V=b*C;R=u*I+d*F+m*b-1,_=R/((u*P*s+d*Y*c+m*V*l)*-2)}while(Math.abs(R)>1e-12);return r.set(i*M,a*D,o*C)}const Xt=new x,Ri=new x,Ai=new x,ns=class{constructor(e,r,n){this.radii=new x(e,r,n)}get minimumRadius(){return Math.min(this.radii.x,this.radii.y,this.radii.z)}get maximumRadius(){return Math.max(this.radii.x,this.radii.y,this.radii.z)}get flattening(){return 1-this.minimumRadius/this.maximumRadius}get eccentricity(){return Math.sqrt(this.eccentricitySquared)}get eccentricitySquared(){const e=this.maximumRadius**2,r=this.minimumRadius**2;return(e-r)/e}reciprocalRadii(e=new x){const{x:r,y:n,z:i}=this.radii;return e.set(1/r,1/n,1/i)}reciprocalRadiiSquared(e=new x){const{x:r,y:n,z:i}=this.radii;return e.set(1/r**2,1/n**2,1/i**2)}projectOnSurface(e,r=new x,n){return pc(e,this.reciprocalRadiiSquared(),r,n)}getSurfaceNormal(e,r=new x){return r.multiplyVectors(this.reciprocalRadiiSquared(Xt),e).normalize()}getEastNorthUpVectors(e,r=new x,n=new x,i=new x){this.getSurfaceNormal(e,i),r.set(-e.y,e.x,0).normalize(),n.crossVectors(i,r).normalize()}getEastNorthUpFrame(e,r=new re){const n=Xt,i=Ri,a=Ai;return this.getEastNorthUpVectors(e,n,i,a),r.makeBasis(n,i,a).setPosition(e)}getNorthUpEastFrame(e,r=new re){const n=Xt,i=Ri,a=Ai;return this.getEastNorthUpVectors(e,n,i,a),r.makeBasis(i,a,n).setPosition(e)}getIntersection(e,r=new x){const n=this.reciprocalRadii(Xt),i=Ri.copy(n).multiply(e.origin),a=Ai.copy(n).multiply(e.direction),o=i.lengthSq(),s=a.lengthSq(),c=i.dot(a),l=c**2-s*(o-1);if(o===1)return r.copy(e.origin);if(o>1){if(c>=0||l<0)return;const u=Math.sqrt(l),d=(-c-u)/s,m=(-c+u)/s;return e.at(Math.min(d,m),r)}if(o<1){const u=c**2-s*(o-1),d=Math.sqrt(u),m=(-c+d)/s;return e.at(m,r)}if(c<0)return e.at(-c/s,r)}getOsculatingSphereCenter(e,r,n=new x){En(this.radii.x===this.radii.y);const i=this.radii.x**2,a=this.radii.z**2,o=Xt.set(e.x/i,e.y/i,e.z/a).normalize();return n.copy(o.multiplyScalar(-r).add(e))}getNormalAtHorizon(e,r,n=new x){En(this.radii.x===this.radii.y);const i=this.radii.x**2,a=this.radii.z**2,o=e,s=r;let c=(o.x*s.x+o.y*s.y)/i+o.z*s.z/a;c/=(o.x**2+o.y**2)/i+o.z**2/a;const l=Xt.copy(s).multiplyScalar(-c).add(e);return n.set(l.x/i,l.y/i,l.z/a).normalize()}};ns.WGS84=new ns(6378137,6378137,6356752314245179e-9);let ht=ns;const an=new x,za=new x,br=class is{constructor(e=0,r=0,n=0){this.longitude=e,this.latitude=r,this.height=n}set(e,r,n){return this.longitude=e,this.latitude=r,n!=null&&(this.height=n),this}clone(){return new is(this.longitude,this.latitude,this.height)}copy(e){return this.longitude=e.longitude,this.latitude=e.latitude,this.height=e.height,this}equals(e){return e.longitude===this.longitude&&e.latitude===this.latitude&&e.height===this.height}setLongitude(e){return this.longitude=e,this}setLatitude(e){return this.latitude=e,this}setHeight(e){return this.height=e,this}normalize(){return this.longitude<is.MIN_LONGITUDE&&(this.longitude+=Math.PI*2),this}setFromECEF(e,r){const n=((r==null?void 0:r.ellipsoid)??ht.WGS84).reciprocalRadiiSquared(an),i=pc(e,n,za,r);if(i==null)throw new Error(`Could not project position to ellipsoid surface: ${e.toArray()}`);const a=an.multiplyVectors(i,n).normalize();this.longitude=Math.atan2(a.y,a.x),this.latitude=Math.asin(a.z);const o=an.subVectors(e,i);return this.height=Math.sign(o.dot(e))*o.length(),this}toECEF(e=new x,r){const n=(r==null?void 0:r.ellipsoid)??ht.WGS84,i=an.multiplyVectors(n.radii,n.radii),a=Math.cos(this.latitude),o=za.set(a*Math.cos(this.longitude),a*Math.sin(this.longitude),Math.sin(this.latitude)).normalize();return e.multiplyVectors(i,o),e.divideScalar(Math.sqrt(o.dot(e))).add(o.multiplyScalar(this.height))}fromArray(e,r=0){return this.longitude=e[r],this.latitude=e[r+1],this.height=e[r+2],this}toArray(e=[],r=0){return e[r]=this.longitude,e[r+1]=this.latitude,e[r+2]=this.height,e}*[Symbol.iterator](){yield this.longitude,yield this.latitude,yield this.height}};br.MIN_LONGITUDE=-Math.PI,br.MAX_LONGITUDE=Math.PI,br.MIN_LATITUDE=-Math.PI/2,br.MAX_LATITUDE=Math.PI/2;let gc=br;class vh extends _s{load(e,r,n,i){const a=new Rl(this.manager);a.setResponseType("arraybuffer"),a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(this.withCredentials),a.load(e,o=>{En(o instanceof ArrayBuffer);try{r(o)}catch(s){i!=null?i(s):console.error(s),this.manager.itemError(e)}},n,i)}}const Sh="This is not an object",yh="This is not a Float16Array object",Wa="This constructor is not a subclass of Float16Array",vc="The constructor property value is not an object",wh="Species constructor didn't return TypedArray object",Th="Derived constructor created TypedArray object which was too small length",Mr="Attempting to access detached ArrayBuffer",ss="Cannot convert undefined or null to object",as="Cannot mix BigInt and other types, use explicit conversions",Va="@@iterator property is not callable",ja="Reduce of empty array with no initial value",_h="The comparison function must be either a function or undefined",Mi="Offset is out of bounds";function fe(t){return(e,...r)=>ze(t,e,r)}function lr(t,e){return fe(ar(t,e).get)}const{apply:ze,construct:Rr,defineProperty:xh,get:Ci,getOwnPropertyDescriptor:ar,getPrototypeOf:zr,has:os,ownKeys:Sc,set:Ya,setPrototypeOf:yc}=Reflect,Eh=Proxy,{EPSILON:bh,MAX_SAFE_INTEGER:$a,isFinite:wc,isNaN:or}=Number,{iterator:mt,species:Rh,toStringTag:Rs,for:Ah}=Symbol,cr=Object,{create:Yn,defineProperty:Wr,freeze:Mh,is:Ka}=cr,cs=cr.prototype,Ch=cs.__lookupGetter__?fe(cs.__lookupGetter__):(t,e)=>{if(t==null)throw ve(ss);let r=cr(t);do{const n=ar(r,e);if(n!==void 0)return xt(n,"get")?n.get:void 0}while((r=zr(r))!==null)},xt=cr.hasOwn||fe(cs.hasOwnProperty),Tc=Array,_c=Tc.isArray,$n=Tc.prototype,Ih=fe($n.join),Dh=fe($n.push),Nh=fe($n.toLocaleString),As=$n[mt],Ph=fe(As),{abs:Oh,trunc:xc}=Math,Kn=ArrayBuffer,Lh=Kn.isView,Ec=Kn.prototype,Fh=fe(Ec.slice),Bh=lr(Ec,"byteLength"),ls=typeof SharedArrayBuffer<"u"?SharedArrayBuffer:null,Hh=ls&&lr(ls.prototype,"byteLength"),Ms=zr(Uint8Array),Uh=Ms.from,Ie=Ms.prototype,kh=Ie[mt],Gh=fe(Ie.keys),zh=fe(Ie.values),Wh=fe(Ie.entries),Vh=fe(Ie.set),qa=fe(Ie.reverse),jh=fe(Ie.fill),Yh=fe(Ie.copyWithin),Xa=fe(Ie.sort),_r=fe(Ie.slice),$h=fe(Ie.subarray),Me=lr(Ie,"buffer"),Ft=lr(Ie,"byteOffset"),ue=lr(Ie,"length"),bc=lr(Ie,Rs),Kh=Uint8Array,Ve=Uint16Array,Za=(...t)=>ze(Uh,Ve,t),Cs=Uint32Array,qh=Float32Array,kt=zr([][mt]()),qn=fe(kt.next),Xh=fe(function*(){}().next),Zh=zr(kt),Qh=DataView.prototype,Jh=fe(Qh.getUint16),ve=TypeError,Ii=RangeError,Rc=WeakSet,Ac=Rc.prototype,em=fe(Ac.add),tm=fe(Ac.has),Xn=WeakMap,Is=Xn.prototype,bn=fe(Is.get),rm=fe(Is.has),Ds=fe(Is.set),Mc=new Xn,nm=Yn(null,{next:{value:function(){const t=bn(Mc,this);return qn(t)}},[mt]:{value:function(){return this}}});function Ar(t){if(t[mt]===As&&kt.next===qn)return t;const e=Yn(nm);return Ds(Mc,e,Ph(t)),e}const Cc=new Xn,Ic=Yn(Zh,{next:{value:function(){const t=bn(Cc,this);return Xh(t)},writable:!0,configurable:!0}});for(const t of Sc(kt))t!=="next"&&Wr(Ic,t,ar(kt,t));function Qa(t){const e=Yn(Ic);return Ds(Cc,e,t),e}function Rn(t){return t!==null&&typeof t=="object"||typeof t=="function"}function Ja(t){return t!==null&&typeof t=="object"}function An(t){return bc(t)!==void 0}function us(t){const e=bc(t);return e==="BigInt64Array"||e==="BigUint64Array"}function im(t){try{return _c(t)?!1:(Bh(t),!0)}catch{return!1}}function Dc(t){if(ls===null)return!1;try{return Hh(t),!0}catch{return!1}}function sm(t){return im(t)||Dc(t)}function eo(t){return _c(t)?t[mt]===As&&kt.next===qn:!1}function am(t){return An(t)?t[mt]===kh&&kt.next===qn:!1}function on(t){if(typeof t!="string")return!1;const e=+t;return t!==e+""||!wc(e)?!1:e===xc(e)}const Mn=Ah("__Float16Array__");function om(t){if(!Ja(t))return!1;const e=zr(t);if(!Ja(e))return!1;const r=e.constructor;if(r===void 0)return!1;if(!Rn(r))throw ve(vc);return os(r,Mn)}const ds=1/bh;function cm(t){return t+ds-ds}const Nc=6103515625e-14,lm=65504,Pc=.0009765625,to=Pc*Nc,um=Pc*ds;function dm(t){const e=+t;if(!wc(e)||e===0)return e;const r=e>0?1:-1,n=Oh(e);if(n<Nc)return r*cm(n/to)*to;const i=(1+um)*n,a=i-(i-n);return a>lm||or(a)?r*(1/0):r*a}const Oc=new Kn(4),Lc=new qh(Oc),Fc=new Cs(Oc),tt=new Ve(512),rt=new Kh(512);for(let t=0;t<256;++t){const e=t-127;e<-24?(tt[t]=0,tt[t|256]=32768,rt[t]=24,rt[t|256]=24):e<-14?(tt[t]=1024>>-e-14,tt[t|256]=1024>>-e-14|32768,rt[t]=-e-1,rt[t|256]=-e-1):e<=15?(tt[t]=e+15<<10,tt[t|256]=e+15<<10|32768,rt[t]=13,rt[t|256]=13):e<128?(tt[t]=31744,tt[t|256]=64512,rt[t]=24,rt[t|256]=24):(tt[t]=31744,tt[t|256]=64512,rt[t]=13,rt[t|256]=13)}function lt(t){Lc[0]=dm(t);const e=Fc[0],r=e>>23&511;return tt[r]+((e&8388607)>>rt[r])}const Ns=new Cs(2048);for(let t=1;t<1024;++t){let e=t<<13,r=0;for(;!(e&8388608);)e<<=1,r-=8388608;e&=-8388609,r+=947912704,Ns[t]=e|r}for(let t=1024;t<2048;++t)Ns[t]=939524096+(t-1024<<13);const ur=new Cs(64);for(let t=1;t<31;++t)ur[t]=t<<23;ur[31]=1199570944;ur[32]=2147483648;for(let t=33;t<63;++t)ur[t]=2147483648+(t-32<<23);ur[63]=3347054592;const Bc=new Ve(64);for(let t=1;t<64;++t)t!==32&&(Bc[t]=1024);function de(t){const e=t>>10;return Fc[0]=Ns[Bc[e]+(t&1023)]+ur[e],Lc[0]}function wt(t){const e=+t;return or(e)||e===0?0:xc(e)}function Di(t){const e=wt(t);return e<0?0:e<$a?e:$a}function cn(t,e){if(!Rn(t))throw ve(Sh);const r=t.constructor;if(r===void 0)return e;if(!Rn(r))throw ve(vc);return r[Rh]??e}function Cr(t){if(Dc(t))return!1;try{return Fh(t,0,0),!1}catch{}return!0}function ro(t,e){const r=or(t),n=or(e);if(r&&n)return 0;if(r)return 1;if(n||t<e)return-1;if(t>e)return 1;if(t===0&&e===0){const i=Ka(t,0),a=Ka(e,0);if(!i&&a)return-1;if(i&&!a)return 1}return 0}const Ps=2,Cn=new Xn;function rr(t){return rm(Cn,t)||!Lh(t)&&om(t)}function le(t){if(!rr(t))throw ve(yh)}function ln(t,e){const r=rr(t),n=An(t);if(!r&&!n)throw ve(wh);if(typeof e=="number"){let i;if(r){const a=X(t);i=ue(a)}else i=ue(t);if(i<e)throw ve(Th)}if(us(t))throw ve(as)}function X(t){const e=bn(Cn,t);if(e!==void 0){const i=Me(e);if(Cr(i))throw ve(Mr);return e}const r=t.buffer;if(Cr(r))throw ve(Mr);const n=Rr(ft,[r,t.byteOffset,t.length],t.constructor);return bn(Cn,n)}function no(t){const e=ue(t),r=[];for(let n=0;n<e;++n)r[n]=de(t[n]);return r}const Hc=new Rc;for(const t of Sc(Ie)){if(t===Rs)continue;const e=ar(Ie,t);xt(e,"get")&&typeof e.get=="function"&&em(Hc,e.get)}const hm=Mh({get(t,e,r){return on(e)&&xt(t,e)?de(Ci(t,e)):tm(Hc,Ch(t,e))?Ci(t,e):Ci(t,e,r)},set(t,e,r,n){return on(e)&&xt(t,e)?Ya(t,e,lt(r)):Ya(t,e,r,n)},getOwnPropertyDescriptor(t,e){if(on(e)&&xt(t,e)){const r=ar(t,e);return r.value=de(r.value),r}return ar(t,e)},defineProperty(t,e,r){return on(e)&&xt(t,e)&&xt(r,"value")&&(r.value=lt(r.value)),xh(t,e,r)}});let ft=class Ce{constructor(e,r,n){let i;if(rr(e))i=Rr(Ve,[X(e)],new.target);else if(Rn(e)&&!sm(e)){let o,s;if(An(e)){o=e,s=ue(e);const c=Me(e);if(Cr(c))throw ve(Mr);if(us(e))throw ve(as);const l=new Kn(s*Ps);i=Rr(Ve,[l],new.target)}else{const c=e[mt];if(c!=null&&typeof c!="function")throw ve(Va);c!=null?eo(e)?(o=e,s=e.length):(o=[...e],s=o.length):(o=e,s=Di(o.length)),i=Rr(Ve,[s],new.target)}for(let c=0;c<s;++c)i[c]=lt(o[c])}else i=Rr(Ve,arguments,new.target);const a=new Eh(i,hm);return Ds(Cn,a,i),a}static from(e,...r){const n=this;if(!os(n,Mn))throw ve(Wa);if(n===Ce){if(rr(e)&&r.length===0){const u=X(e),d=new Ve(Me(u),Ft(u),ue(u));return new Ce(Me(_r(d)))}if(r.length===0)return new Ce(Me(Za(e,lt)));const c=r[0],l=r[1];return new Ce(Me(Za(e,function(u,...d){return lt(ze(c,this,[u,...Ar(d)]))},l)))}let i,a;const o=e[mt];if(o!=null&&typeof o!="function")throw ve(Va);if(o!=null)eo(e)?(i=e,a=e.length):am(e)?(i=e,a=ue(e)):(i=[...e],a=i.length);else{if(e==null)throw ve(ss);i=cr(e),a=Di(i.length)}const s=new n(a);if(r.length===0)for(let c=0;c<a;++c)s[c]=i[c];else{const c=r[0],l=r[1];for(let u=0;u<a;++u)s[u]=ze(c,l,[i[u],u])}return s}static of(...e){const r=this;if(!os(r,Mn))throw ve(Wa);const n=e.length;if(r===Ce){const a=new Ce(n),o=X(a);for(let s=0;s<n;++s)o[s]=lt(e[s]);return a}const i=new r(n);for(let a=0;a<n;++a)i[a]=e[a];return i}keys(){le(this);const e=X(this);return Gh(e)}values(){le(this);const e=X(this);return Qa(function*(){for(const r of zh(e))yield de(r)}())}entries(){le(this);const e=X(this);return Qa(function*(){for(const[r,n]of Wh(e))yield[r,de(n)]}())}at(e){le(this);const r=X(this),n=ue(r),i=wt(e),a=i>=0?i:n+i;if(!(a<0||a>=n))return de(r[a])}with(e,r){le(this);const n=X(this),i=ue(n),a=wt(e),o=a>=0?a:i+a,s=+r;if(o<0||o>=i)throw Ii(Mi);const c=new Ve(Me(n),Ft(n),ue(n)),l=new Ce(Me(_r(c))),u=X(l);return u[o]=lt(s),l}map(e,...r){le(this);const n=X(this),i=ue(n),a=r[0],o=cn(n,Ce);if(o===Ce){const c=new Ce(i),l=X(c);for(let u=0;u<i;++u){const d=de(n[u]);l[u]=lt(ze(e,a,[d,u,this]))}return c}const s=new o(i);ln(s,i);for(let c=0;c<i;++c){const l=de(n[c]);s[c]=ze(e,a,[l,c,this])}return s}filter(e,...r){le(this);const n=X(this),i=ue(n),a=r[0],o=[];for(let l=0;l<i;++l){const u=de(n[l]);ze(e,a,[u,l,this])&&Dh(o,u)}const s=cn(n,Ce),c=new s(o);return ln(c),c}reduce(e,...r){le(this);const n=X(this),i=ue(n);if(i===0&&r.length===0)throw ve(ja);let a,o;r.length===0?(a=de(n[0]),o=1):(a=r[0],o=0);for(let s=o;s<i;++s)a=e(a,de(n[s]),s,this);return a}reduceRight(e,...r){le(this);const n=X(this),i=ue(n);if(i===0&&r.length===0)throw ve(ja);let a,o;r.length===0?(a=de(n[i-1]),o=i-2):(a=r[0],o=i-1);for(let s=o;s>=0;--s)a=e(a,de(n[s]),s,this);return a}forEach(e,...r){le(this);const n=X(this),i=ue(n),a=r[0];for(let o=0;o<i;++o)ze(e,a,[de(n[o]),o,this])}find(e,...r){le(this);const n=X(this),i=ue(n),a=r[0];for(let o=0;o<i;++o){const s=de(n[o]);if(ze(e,a,[s,o,this]))return s}}findIndex(e,...r){le(this);const n=X(this),i=ue(n),a=r[0];for(let o=0;o<i;++o){const s=de(n[o]);if(ze(e,a,[s,o,this]))return o}return-1}findLast(e,...r){le(this);const n=X(this),i=ue(n),a=r[0];for(let o=i-1;o>=0;--o){const s=de(n[o]);if(ze(e,a,[s,o,this]))return s}}findLastIndex(e,...r){le(this);const n=X(this),i=ue(n),a=r[0];for(let o=i-1;o>=0;--o){const s=de(n[o]);if(ze(e,a,[s,o,this]))return o}return-1}every(e,...r){le(this);const n=X(this),i=ue(n),a=r[0];for(let o=0;o<i;++o)if(!ze(e,a,[de(n[o]),o,this]))return!1;return!0}some(e,...r){le(this);const n=X(this),i=ue(n),a=r[0];for(let o=0;o<i;++o)if(ze(e,a,[de(n[o]),o,this]))return!0;return!1}set(e,...r){le(this);const n=X(this),i=wt(r[0]);if(i<0)throw Ii(Mi);if(e==null)throw ve(ss);if(us(e))throw ve(as);if(rr(e))return Vh(X(this),X(e),i);if(An(e)){const c=Me(e);if(Cr(c))throw ve(Mr)}const a=ue(n),o=cr(e),s=Di(o.length);if(i===1/0||s+i>a)throw Ii(Mi);for(let c=0;c<s;++c)n[c+i]=lt(o[c])}reverse(){le(this);const e=X(this);return qa(e),this}toReversed(){le(this);const e=X(this),r=new Ve(Me(e),Ft(e),ue(e)),n=new Ce(Me(_r(r))),i=X(n);return qa(i),n}fill(e,...r){le(this);const n=X(this);return jh(n,lt(e),...Ar(r)),this}copyWithin(e,r,...n){le(this);const i=X(this);return Yh(i,e,r,...Ar(n)),this}sort(e){le(this);const r=X(this),n=e!==void 0?e:ro;return Xa(r,(i,a)=>n(de(i),de(a))),this}toSorted(e){le(this);const r=X(this);if(e!==void 0&&typeof e!="function")throw new ve(_h);const n=e!==void 0?e:ro,i=new Ve(Me(r),Ft(r),ue(r)),a=new Ce(Me(_r(i))),o=X(a);return Xa(o,(s,c)=>n(de(s),de(c))),a}slice(e,r){le(this);const n=X(this),i=cn(n,Ce);if(i===Ce){const g=new Ve(Me(n),Ft(n),ue(n));return new Ce(Me(_r(g,e,r)))}const a=ue(n),o=wt(e),s=r===void 0?a:wt(r);let c;o===-1/0?c=0:o<0?c=a+o>0?a+o:0:c=a<o?a:o;let l;s===-1/0?l=0:s<0?l=a+s>0?a+s:0:l=a<s?a:s;const u=l-c>0?l-c:0,d=new i(u);if(ln(d,u),u===0)return d;const m=Me(n);if(Cr(m))throw ve(Mr);let p=0;for(;c<l;)d[p]=de(n[c]),++c,++p;return d}subarray(e,r){le(this);const n=X(this),i=cn(n,Ce),a=new Ve(Me(n),Ft(n),ue(n)),o=$h(a,e,r),s=new i(Me(o),Ft(o),ue(o));return ln(s),s}indexOf(e,...r){le(this);const n=X(this),i=ue(n);let a=wt(r[0]);if(a===1/0)return-1;a<0&&(a+=i,a<0&&(a=0));for(let o=a;o<i;++o)if(xt(n,o)&&de(n[o])===e)return o;return-1}lastIndexOf(e,...r){le(this);const n=X(this),i=ue(n);let a=r.length>=1?wt(r[0]):i-1;if(a===-1/0)return-1;a>=0?a=a<i-1?a:i-1:a+=i;for(let o=a;o>=0;--o)if(xt(n,o)&&de(n[o])===e)return o;return-1}includes(e,...r){le(this);const n=X(this),i=ue(n);let a=wt(r[0]);if(a===1/0)return!1;a<0&&(a+=i,a<0&&(a=0));const o=or(e);for(let s=a;s<i;++s){const c=de(n[s]);if(o&&or(c)||c===e)return!0}return!1}join(e){le(this);const r=X(this),n=no(r);return Ih(n,e)}toLocaleString(...e){le(this);const r=X(this),n=no(r);return Nh(n,...Ar(e))}get[Rs](){if(rr(this))return"Float16Array"}};Wr(ft,"BYTES_PER_ELEMENT",{value:Ps});Wr(ft,Mn,{});yc(ft,Ms);const In=ft.prototype;Wr(In,"BYTES_PER_ELEMENT",{value:Ps});Wr(In,mt,{value:In.values,writable:!0,configurable:!0});yc(In,Ie);function mm(t,e,...r){return de(Jh(t,e,...Ar(r)))}function io(t){return t instanceof Int8Array||t instanceof Uint8Array||t instanceof Uint8ClampedArray||t instanceof Int16Array||t instanceof Uint16Array||t instanceof Int32Array||t instanceof Uint32Array||t instanceof ft||t instanceof Float32Array||t instanceof Float64Array}class fm extends _s{constructor(e,r){super(r),this.parser=e}load(e,r,n,i){const a=new vh(this.manager);a.setRequestHeader(this.requestHeader),a.setPath(this.path),a.setWithCredentials(this.withCredentials),a.load(e,o=>{try{r(this.parser(o))}catch(s){i!=null?i(s):console.error(s),this.manager.itemError(e)}},n,i)}}function pm(t){const e=t instanceof Int8Array?Al:t instanceof Uint8Array?ya:t instanceof Uint8ClampedArray?ya:t instanceof Int16Array?Ml:t instanceof Uint16Array?Cl:t instanceof Int32Array?Il:t instanceof Uint32Array?Ut:t instanceof ft?$o:t instanceof Float32Array?_t:t instanceof Float64Array?_t:null;return En(e!=null),e}class Ni extends _s{constructor(e,r,n={},i){super(i),this.textureClass=e,this.parser=r,this.options={format:Pr,minFilter:Sa,magFilter:Sa,...n}}load(e,r,n,i){const a=new this.textureClass,o=new fm(this.parser,this.manager);return o.setRequestHeader(this.requestHeader),o.setPath(this.path),o.setWithCredentials(this.withCredentials),o.load(e,s=>{a.image.data=s instanceof ft?new Uint16Array(s.buffer):s;const{width:c,height:l,depth:u,...d}=this.options;c!=null&&(a.image.width=c),l!=null&&(a.image.height=l),"depth"in a.image&&u!=null&&(a.image.depth=u),a.type=pm(s),Object.assign(a,d),a.needsUpdate=!0,r==null||r(a)},n,i),a}}const Dn=Ts.clamp,hs=Ts.degToRad;function gm(t,e,r,n=0,i=1){return Ts.mapLinear(t,e,r,n,i)}function vm(t){return Math.min(Math.max(t,0),1)}function Re(t){return(e,r)=>{e instanceof Hn?Object.defineProperty(e,r,{enumerable:!0,get(){var n;return((n=this.defines)==null?void 0:n[t])!=null},set(n){var i;n!==this[r]&&(n?(this.defines??(this.defines={}),this.defines[t]="1"):(i=this.defines)==null||delete i[t],this.needsUpdate=!0)}}):Object.defineProperty(e,r,{enumerable:!0,get(){return this.defines.has(t)},set(n){n!==this[r]&&(n?this.defines.set(t,"1"):this.defines.delete(t),this.setChanged())}})}}function so(t){return typeof t=="number"?Math.floor(t):typeof t=="string"?parseInt(t,10):typeof t=="boolean"?+t:0}function Sm(t,{min:e=Number.MIN_SAFE_INTEGER,max:r=Number.MAX_SAFE_INTEGER}={}){return(n,i)=>{n instanceof Hn?Object.defineProperty(n,i,{enumerable:!0,get(){var o;const a=(o=this.defines)==null?void 0:o[t];return a!=null?so(a):0},set(a){const o=this[i];a!==o&&(this.defines??(this.defines={}),this.defines[t]=Dn(a,e,r).toFixed(0),this.needsUpdate=!0)}}):Object.defineProperty(n,i,{enumerable:!0,get(){const a=this.defines.get(t);return a!=null?so(a):0},set(a){const o=this[i];a!==o&&(this.defines.set(t,Dn(a,e,r).toFixed(0)),this.setChanged())}})}}const ym=/^[ \t]*#include +"([\w\d./]+)"/gm;function Zn(t,e){return t.replace(ym,(r,n)=>{const i=n.split("/").reduce((a,o)=>typeof a!="string"&&a!=null?a[o]:void 0,e);if(typeof i!="string")throw new Error(`Could not find include for ${n}.`);return Zn(i,e)})}let un;function wm(){if(un!=null)return un;const t=new Uint32Array([268435456]);return un=new Uint8Array(t.buffer,t.byteOffset,t.byteLength)[0]===0,un}function Tm(t,e,r,n=!0){if(n===wm())return new e(t);const i=Object.assign(new DataView(t),{getFloat16(o,s){return mm(this,o,s)}}),a=new e(i.byteLength/e.BYTES_PER_ELEMENT);for(let o=0,s=0;o<a.length;++o,s+=e.BYTES_PER_ELEMENT)a[o]=i[r](s,n);return a}const Pi=(t,e)=>Tm(t,ft,"getFloat16",e);const _m=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*(?:i\s*\+\+|\+\+\s*i)\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xm(t,e,r,n){let i="";for(let a=parseInt(e,10);a<parseInt(r,10);++a)i+=n.replace(/\[\s*i\s*\]/g,`[${a}]`).replace(/UNROLLED_LOOP_INDEX/g,`${a}`);return i}function Em(t){return t.replace(_m,xm)}const bm=`// Reference: https://github.com/mrdoob/three.js/blob/r171/examples/jsm/csm/CSMShader.js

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
`,Rm=`// cSpell:words logdepthbuf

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
`,Am=`// Reference: https://advances.realtimerendering.com/s2014/index.html#_NEXT_GENERATION_POST

float interleavedGradientNoise(const vec2 coord) {
  const vec3 magic = vec3(0.06711056, 0.00583715, 52.9829189);
  return fract(magic.z * fract(dot(coord, magic.xy)));
}
`,Mm=`#if !defined(saturate)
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
`,Cm=`// Reference: https://jcgt.org/published/0003/02/01/paper.pdf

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
`,Im=`float raySphereFirstIntersection(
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
`,Dm=`vec3 screenToView(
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
`,Nm=`// Reference: https://www.gamedev.net/tutorials/programming/graphics/contact-hardening-soft-shadows-made-fast-r4906/

vec2 vogelDisk(const int index, const int sampleCount, const float phi) {
  const float goldenAngle = 2.39996322972865332;
  float r = sqrt(float(index) + 0.5) / sqrt(float(sampleCount));
  float theta = float(index) * goldenAngle + phi;
  return r * vec2(cos(theta), sin(theta));
}
`,Pm=bm,Om=Rm,Lm=Am,Fm=Mm,Bm=Cm,Uc=Im,Hm=Dm,Um=Nm,km="eac103980f20c0956f2d3215833e73514be08462",Oi=`https://media.githubusercontent.com/media/takram-design-engineering/three-geospatial/${km}/packages/atmosphere/assets`,Qn=64,Jn=16,Os=32,Ls=128,Fs=32,Bs=8,Gm=Bs*Fs,zm=Ls,Wm=Os,ei=256,ti=64,Nn=1/1e3,Vm=new x;function ri(t,e,r,n){const i=r.projectOnSurface(t,Vm);return i!=null?r.getOsculatingSphereCenter(i,e,n).negate():n.setScalar(0)}const Hs=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/functions.glsl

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
`,Us=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/definitions.glsl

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
`,ks=`// Based on: https://github.com/ebruneton/precomputed_atmospheric_scattering/blob/master/atmosphere/functions.glsl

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
`,jm=new x(.2126,.7152,.0722),Ym=["solarIrradiance","sunAngularRadius","bottomRadius","topRadius","rayleighDensity","rayleighScattering","mieDensity","mieScattering","mieExtinction","miePhaseFunctionG","absorptionDensity","absorptionExtinction","groundAlbedo","muSMin","skyRadianceToLuminance","sunRadianceToLuminance"];function $m(t,e){if(e!=null)for(const r of Ym){const n=e[r];n!=null&&(t[r]instanceof x?t[r].copy(n):t[r]=n)}}class Zt{constructor(e,r,n,i,a){this.width=e,this.expTerm=r,this.expScale=n,this.linearTerm=i,this.constantTerm=a}toUniform(){return new L({width:this.width,exp_term:this.expTerm,exp_scale:this.expScale,linear_term:this.linearTerm,constant_term:this.constantTerm})}}const ms=class{constructor(e){this.solarIrradiance=new x(1.474,1.8504,1.91198),this.sunAngularRadius=.004675,this.bottomRadius=636e4,this.topRadius=642e4,this.rayleighDensity=[new Zt(0,0,0,0,0),new Zt(0,1,-.125,0,0)],this.rayleighScattering=new x(.005802,.013558,.0331),this.mieDensity=[new Zt(0,0,0,0,0),new Zt(0,1,-.833333,0,0)],this.mieScattering=new x(.003996,.003996,.003996),this.mieExtinction=new x(.00444,.00444,.00444),this.miePhaseFunctionG=.8,this.absorptionDensity=[new Zt(25,0,0,1/15,-2/3),new Zt(0,0,0,-1/15,8/3)],this.absorptionExtinction=new x(65e-5,.001881,85e-6),this.groundAlbedo=new He().setScalar(.1),this.muSMin=Math.cos(hs(120)),this.sunRadianceToLuminance=new x(98242.786222,69954.398112,66475.012354),this.skyRadianceToLuminance=new x(114974.916437,71305.954816,65310.548555),this.sunRadianceToRelativeLuminance=new x,this.skyRadianceToRelativeLuminance=new x,$m(this,e);const r=jm.dot(this.sunRadianceToLuminance);this.sunRadianceToRelativeLuminance.copy(this.sunRadianceToLuminance).divideScalar(r),this.skyRadianceToRelativeLuminance.copy(this.skyRadianceToLuminance).divideScalar(r)}toUniform(){return new L({solar_irradiance:this.solarIrradiance,sun_angular_radius:this.sunAngularRadius,bottom_radius:this.bottomRadius*Nn,top_radius:this.topRadius*Nn,rayleigh_density:{layers:this.rayleighDensity.map(e=>e.toUniform().value)},rayleigh_scattering:this.rayleighScattering,mie_density:{layers:this.mieDensity.map(e=>e.toUniform().value)},mie_scattering:this.mieScattering,mie_extinction:this.mieExtinction,mie_phase_function_g:this.miePhaseFunctionG,absorption_density:{layers:this.absorptionDensity.map(e=>e.toUniform().value)},absorption_extinction:this.absorptionExtinction,ground_albedo:this.groundAlbedo,mu_s_min:this.muSMin})}};ms.DEFAULT=new ms;let ni=ms;const Km=`precision highp sampler2DArray;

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
`,qm=`uniform mat4 inverseViewMatrix;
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
`,kc=`vec3 getLunarRadiance(const float moonAngularRadius) {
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
`;var Xm=Object.defineProperty,ke=(t,e,r,n)=>{for(var i=void 0,a=t.length-1,o;a>=0;a--)(o=t[a])&&(i=o(e,r,i)||i);return i&&Xm(e,r,i),i};const Zm=new x,Qm=new x,Jm=new gc,ef={blendFunction:ie.NORMAL,octEncodedNormal:!1,reconstructNormal:!1,ellipsoid:ht.WGS84,correctAltitude:!0,correctGeometricError:!0,sunLight:!1,skyLight:!1,transmittance:!0,inscatter:!0,albedoScale:1,sky:!1,sun:!0,moon:!0,moonAngularRadius:.0045,lunarRadianceScale:1,ground:!0};class Ge extends fh{constructor(e=new Ln,r,n=ni.DEFAULT){const{blendFunction:i,normalBuffer:a=null,octEncodedNormal:o,reconstructNormal:s,irradianceTexture:c=null,scatteringTexture:l=null,transmittanceTexture:u=null,singleMieScatteringTexture:d=null,higherOrderScatteringTexture:m=null,ellipsoid:p,correctAltitude:g,correctGeometricError:f,sunDirection:v,sunLight:S,skyLight:_,transmittance:M,inscatter:D,albedoScale:C,sky:R,sun:I,moon:F,moonDirection:b,moonAngularRadius:P,lunarRadianceScale:Y,ground:V}={...ef,...r};super("AerialPerspectiveEffect",Em(Zn(Km,{core:{depth:Om,packing:Bm,math:Fm,transform:Hm,raySphereIntersection:Uc,cascadedShadowMaps:Pm,interleavedGradientNoise:Lm,vogelDisk:Um},bruneton:{common:Hs,definitions:Us,runtime:ks},sky:kc})),{blendFunction:i,vertexShader:qm,attributes:fc.DEPTH,uniforms:new Map(Object.entries({normalBuffer:new L(a),projectionMatrix:new L(new re),viewMatrix:new L(new re),inverseProjectionMatrix:new L(new re),inverseViewMatrix:new L(new re),cameraPosition:new L(new x),bottomRadius:new L(n.bottomRadius),ellipsoidRadii:new L(new x),worldToECEFMatrix:new L(new re),altitudeCorrection:new L(new x),geometricErrorCorrectionAmount:new L(0),sunDirection:new L((v==null?void 0:v.clone())??new x),cosSunAngularRadius:new L(n.sunAngularRadius),albedoScale:new L(C),moonDirection:new L((b==null?void 0:b.clone())??new x),moonAngularRadius:new L(P),lunarRadianceScale:new L(Y),overlayBuffer:new L(null),shadowBuffer:new L(null),shadowMapSize:new L(new Ct),shadowIntervals:new L([]),shadowMatrices:new L([]),inverseShadowMatrices:new L([]),shadowFar:new L(0),shadowTopHeight:new L(0),shadowRadius:new L(3),stbnTexture:new L(null),frame:new L(0),shadowLengthBuffer:new L(null),lightingMaskBuffer:new L(null),ATMOSPHERE:n.toUniform(),SUN_SPECTRAL_RADIANCE_TO_LUMINANCE:new L(n.sunRadianceToRelativeLuminance),SKY_SPECTRAL_RADIANCE_TO_LUMINANCE:new L(n.skyRadianceToRelativeLuminance),irradiance_texture:new L(c),scattering_texture:new L(l),transmittance_texture:new L(u),single_mie_scattering_texture:new L(null),higher_order_scattering_texture:new L(null)})),defines:new Map([["TRANSMITTANCE_TEXTURE_WIDTH",ei.toFixed(0)],["TRANSMITTANCE_TEXTURE_HEIGHT",ti.toFixed(0)],["SCATTERING_TEXTURE_R_SIZE",Os.toFixed(0)],["SCATTERING_TEXTURE_MU_SIZE",Ls.toFixed(0)],["SCATTERING_TEXTURE_MU_S_SIZE",Fs.toFixed(0)],["SCATTERING_TEXTURE_NU_SIZE",Bs.toFixed(0)],["IRRADIANCE_TEXTURE_WIDTH",Qn.toFixed(0)],["IRRADIANCE_TEXTURE_HEIGHT",Jn.toFixed(0)],["METER_TO_LENGTH_UNIT",Nn.toFixed(7)]])}),this.camera=e,this.atmosphere=n,this.overlay=null,this.shadow=null,this.shadowLength=null,this.lightingMask=null,this.hasNormals=!1,this.combinedScatteringTextures=!1,this.hasHigherOrderScatteringTexture=!1,this.shadowSampleCount=8,this.octEncodedNormal=o,this.reconstructNormal=s,this.singleMieScatteringTexture=d,this.higherOrderScatteringTexture=m,this.ellipsoid=p,this.correctAltitude=g,this.correctGeometricError=f,this.sunLight=S,this.skyLight=_,this.transmittance=M,this.inscatter=D,this.sky=R,this.sun=I,this.moon=F,this.ground=V}get mainCamera(){return this.camera}set mainCamera(e){this.camera=e}copyCameraSettings(e){const{projectionMatrix:r,matrixWorldInverse:n,projectionMatrixInverse:i,matrixWorld:a}=e,o=this.uniforms;o.get("projectionMatrix").value.copy(r),o.get("viewMatrix").value.copy(n),o.get("inverseProjectionMatrix").value.copy(i),o.get("inverseViewMatrix").value.copy(a);const s=e.getWorldPosition(o.get("cameraPosition").value),c=o.get("worldToECEFMatrix").value,l=Zm.copy(s).applyMatrix4(c);try{const d=Jm.setFromECEF(l).height,m=Qm.set(0,this.ellipsoid.maximumRadius,-Math.max(0,d)).applyMatrix4(r);o.get("geometricErrorCorrectionAmount").value=vm(gm(m.y,41.5,13.8,0,1))}catch{return}const u=o.get("altitudeCorrection");this.correctAltitude?ri(l,this.atmosphere.bottomRadius,this.ellipsoid,u.value):u.value.setScalar(0)}updateOverlay(){let e=!1;const{uniforms:r,defines:n,overlay:i}=this,a=n.has("HAS_OVERLAY"),o=i!=null;return o!==a&&(o?n.set("HAS_OVERLAY","1"):(n.delete("HAS_OVERLAY"),r.get("overlayBuffer").value=null),e=!0),o&&(r.get("overlayBuffer").value=i.map),e}updateShadow(){let e=!1;const{uniforms:r,defines:n,shadow:i}=this,a=n.has("HAS_SHADOW"),o=i!=null;if(o!==a&&(o?n.set("HAS_SHADOW","1"):(n.delete("HAS_SHADOW"),r.get("shadowBuffer").value=null),e=!0),o){const s=n.get("SHADOW_CASCADE_COUNT"),c=`${i.cascadeCount}`;s!==c&&(n.set("SHADOW_CASCADE_COUNT",i.cascadeCount.toFixed(0)),e=!0),r.get("shadowBuffer").value=i.map,r.get("shadowMapSize").value=i.mapSize,r.get("shadowIntervals").value=i.intervals,r.get("shadowMatrices").value=i.matrices,r.get("inverseShadowMatrices").value=i.inverseMatrices,r.get("shadowFar").value=i.far,r.get("shadowTopHeight").value=i.topHeight}return e}updateShadowLength(){let e=!1;const{uniforms:r,defines:n,shadowLength:i}=this,a=n.has("HAS_SHADOW_LENGTH"),o=i!=null;return o!==a&&(o?n.set("HAS_SHADOW_LENGTH","1"):(n.delete("HAS_SHADOW_LENGTH"),r.get("shadowLengthBuffer").value=null),e=!0),o&&(r.get("shadowLengthBuffer").value=i.map),e}updateLightingMask(){let e=!1;const{uniforms:r,defines:n,lightingMask:i}=this,a=n.has("HAS_LIGHTING_MASK"),o=i!=null;if(o!==a&&(o?n.set("HAS_LIGHTING_MASK","1"):(n.delete("HAS_LIGHTING_MASK"),r.get("lightingMaskBuffer").value=null),e=!0),o){r.get("lightingMaskBuffer").value=i.map;const s=n.get("LIGHTING_MASK_CHANNEL"),c=i.channel;c!==s&&(/^[rgba]$/.test(c)?(n.set("LIGHTING_MASK_CHANNEL",c),e=!0):console.error(`Expression validation failed: ${c}`))}return e}update(e,r,n){this.copyCameraSettings(this.camera);let i=!1;i||(i=this.updateOverlay()),i||(i=this.updateShadow()),i||(i=this.updateShadowLength()),i||(i=this.updateLightingMask()),i&&this.setChanged(),++this.uniforms.get("frame").value}get normalBuffer(){return this.uniforms.get("normalBuffer").value}set normalBuffer(e){this.uniforms.get("normalBuffer").value=e,this.hasNormals=e!=null}get irradianceTexture(){return this.uniforms.get("irradiance_texture").value}set irradianceTexture(e){this.uniforms.get("irradiance_texture").value=e}get scatteringTexture(){return this.uniforms.get("scattering_texture").value}set scatteringTexture(e){this.uniforms.get("scattering_texture").value=e}get transmittanceTexture(){return this.uniforms.get("transmittance_texture").value}set transmittanceTexture(e){this.uniforms.get("transmittance_texture").value=e}get singleMieScatteringTexture(){return this.uniforms.get("single_mie_scattering_texture").value}set singleMieScatteringTexture(e){this.uniforms.get("single_mie_scattering_texture").value=e,this.combinedScatteringTextures=e==null}get higherOrderScatteringTexture(){return this.uniforms.get("higher_order_scattering_texture").value}set higherOrderScatteringTexture(e){this.uniforms.get("higher_order_scattering_texture").value=e,this.hasHigherOrderScatteringTexture=e!=null}get ellipsoid(){return this._ellipsoid}set ellipsoid(e){this._ellipsoid=e,this.uniforms.get("ellipsoidRadii").value.copy(e.radii)}get worldToECEFMatrix(){return this.uniforms.get("worldToECEFMatrix").value}get sunDirection(){return this.uniforms.get("sunDirection").value}get sunAngularRadius(){return this.uniforms.get("ATMOSPHERE").value.sun_angular_radius}set sunAngularRadius(e){this.uniforms.get("ATMOSPHERE").value.sun_angular_radius=e,this.uniforms.get("cosSunAngularRadius").value=Math.cos(e)}get albedoScale(){return this.uniforms.get("albedoScale").value}set albedoScale(e){this.uniforms.get("albedoScale").value=e}get moonDirection(){return this.uniforms.get("moonDirection").value}get moonAngularRadius(){return this.uniforms.get("moonAngularRadius").value}set moonAngularRadius(e){this.uniforms.get("moonAngularRadius").value=e}get lunarRadianceScale(){return this.uniforms.get("lunarRadianceScale").value}set lunarRadianceScale(e){this.uniforms.get("lunarRadianceScale").value=e}get stbnTexture(){return this.uniforms.get("stbnTexture").value}set stbnTexture(e){this.uniforms.get("stbnTexture").value=e}get shadowRadius(){return this.uniforms.get("shadowRadius").value}set shadowRadius(e){this.uniforms.get("shadowRadius").value=e}}ke([Re("OCT_ENCODED_NORMAL")],Ge.prototype,"octEncodedNormal");ke([Re("RECONSTRUCT_NORMAL")],Ge.prototype,"reconstructNormal");ke([Re("HAS_NORMALS")],Ge.prototype,"hasNormals");ke([Re("COMBINED_SCATTERING_TEXTURES")],Ge.prototype,"combinedScatteringTextures");ke([Re("HAS_HIGHER_ORDER_SCATTERING_TEXTURE")],Ge.prototype,"hasHigherOrderScatteringTexture");ke([Re("CORRECT_GEOMETRIC_ERROR")],Ge.prototype,"correctGeometricError");ke([Re("SUN_LIGHT")],Ge.prototype,"sunLight");ke([Re("SKY_LIGHT")],Ge.prototype,"skyLight");ke([Re("TRANSMITTANCE")],Ge.prototype,"transmittance");ke([Re("INSCATTER")],Ge.prototype,"inscatter");ke([Re("SKY")],Ge.prototype,"sky");ke([Re("SUN")],Ge.prototype,"sun");ke([Re("MOON")],Ge.prototype,"moon");ke([Re("GROUND")],Ge.prototype,"ground");ke([Sm("SHADOW_SAMPLE_COUNT",{min:1,max:16})],Ge.prototype,"shadowSampleCount");var tf=Object.defineProperty,Gc=(t,e,r,n)=>{for(var i=void 0,a=t.length-1,o;a>=0;a--)(o=t[a])&&(i=o(e,r,i)||i);return i&&tf(e,r,i),i};const rf=new x;function nf(t,e){let r="",n="";for(let i=1;i<e;++i)r+=`layout(location = ${i}) out float renderTarget${i};
`,n+=`renderTarget${i} = 0.0;
`;return t.replace("#include <mrt_layout>",r).replace("#include <mrt_output>",n)}const Gs={ellipsoid:ht.WGS84,correctAltitude:!0,renderTargetCount:1};class ii extends Dl{constructor(e,r=ni.DEFAULT){const{irradianceTexture:n=null,scatteringTexture:i=null,transmittanceTexture:a=null,singleMieScatteringTexture:o=null,higherOrderScatteringTexture:s=null,ellipsoid:c,correctAltitude:l,sunDirection:u,sunAngularRadius:d,renderTargetCount:m,...p}={...Gs,...e};super({toneMapped:!1,depthWrite:!1,depthTest:!1,...p,uniforms:{cameraPosition:new L(new x),worldToECEFMatrix:new L(new re),altitudeCorrection:new L(new x),sunDirection:new L((u==null?void 0:u.clone())??new x),cosSunAngularRadius:new L(r.sunAngularRadius),ATMOSPHERE:r.toUniform(),SUN_SPECTRAL_RADIANCE_TO_LUMINANCE:new L(r.sunRadianceToRelativeLuminance),SKY_SPECTRAL_RADIANCE_TO_LUMINANCE:new L(r.skyRadianceToRelativeLuminance),irradiance_texture:new L(n),scattering_texture:new L(i),transmittance_texture:new L(a),single_mie_scattering_texture:new L(null),higher_order_scattering_texture:new L(null),...p.uniforms},defines:{PI:`${Math.PI}`,TRANSMITTANCE_TEXTURE_WIDTH:ei.toFixed(0),TRANSMITTANCE_TEXTURE_HEIGHT:ti.toFixed(0),SCATTERING_TEXTURE_R_SIZE:Os.toFixed(0),SCATTERING_TEXTURE_MU_SIZE:Ls.toFixed(0),SCATTERING_TEXTURE_MU_S_SIZE:Fs.toFixed(0),SCATTERING_TEXTURE_NU_SIZE:Bs.toFixed(0),IRRADIANCE_TEXTURE_WIDTH:Qn.toFixed(0),IRRADIANCE_TEXTURE_HEIGHT:Jn.toFixed(0),METER_TO_LENGTH_UNIT:Nn.toFixed(7),...p.defines}}),this.atmosphere=r,this.combinedScatteringTextures=!1,this.hasHigherOrderScatteringTexture=!1,this.singleMieScatteringTexture=o,this.higherOrderScatteringTexture=s,this.ellipsoid=c,this.correctAltitude=l,d!=null&&(this.sunAngularRadius=d),this.renderTargetCount=m}copyCameraSettings(e){const r=this.uniforms,n=e.getWorldPosition(r.cameraPosition.value),i=rf.copy(n).applyMatrix4(r.worldToECEFMatrix.value),a=r.altitudeCorrection.value;this.correctAltitude?ri(i,this.atmosphere.bottomRadius,this.ellipsoid,a):a.setScalar(0)}onBeforeCompile(e,r){e.fragmentShader=nf(e.fragmentShader,this.renderTargetCount)}onBeforeRender(e,r,n,i,a,o){this.copyCameraSettings(n)}get irradianceTexture(){return this.uniforms.irradiance_texture.value}set irradianceTexture(e){this.uniforms.irradiance_texture.value=e}get scatteringTexture(){return this.uniforms.scattering_texture.value}set scatteringTexture(e){this.uniforms.scattering_texture.value=e}get transmittanceTexture(){return this.uniforms.transmittance_texture.value}set transmittanceTexture(e){this.uniforms.transmittance_texture.value=e}get singleMieScatteringTexture(){return this.uniforms.single_mie_scattering_texture.value}set singleMieScatteringTexture(e){this.uniforms.single_mie_scattering_texture.value=e,this.combinedScatteringTextures=e==null}get higherOrderScatteringTexture(){return this.uniforms.higher_order_scattering_texture.value}set higherOrderScatteringTexture(e){this.uniforms.higher_order_scattering_texture.value=e,this.hasHigherOrderScatteringTexture=e!=null}get worldToECEFMatrix(){return this.uniforms.worldToECEFMatrix.value}get sunDirection(){return this.uniforms.sunDirection.value}get sunAngularRadius(){return this.uniforms.ATMOSPHERE.value.sun_angular_radius}set sunAngularRadius(e){this.uniforms.ATMOSPHERE.value.sun_angular_radius=e,this.uniforms.cosSunAngularRadius.value=Math.cos(e)}get renderTargetCount(){return this._renderTargetCount}set renderTargetCount(e){e!==this.renderTargetCount&&(this._renderTargetCount=e,this.needsUpdate=!0)}}Gc([Re("COMBINED_SCATTERING_TEXTURES")],ii.prototype,"combinedScatteringTextures");Gc([Re("HAS_HIGHER_ORDER_SCATTERING_TEXTURE")],ii.prototype,"hasHigherOrderScatteringTexture");var ut;(function(t){t.Sun="Sun",t.Moon="Moon",t.Mercury="Mercury",t.Venus="Venus",t.Earth="Earth",t.Mars="Mars",t.Jupiter="Jupiter",t.Saturn="Saturn",t.Uranus="Uranus",t.Neptune="Neptune",t.Pluto="Pluto",t.SSB="SSB",t.EMB="EMB",t.Star1="Star1",t.Star2="Star2",t.Star3="Star3",t.Star4="Star4",t.Star5="Star5",t.Star6="Star6",t.Star7="Star7",t.Star8="Star8"})(ut||(ut={}));ut.Star1,ut.Star2,ut.Star3,ut.Star4,ut.Star5,ut.Star6,ut.Star7,ut.Star8;var ao;(function(t){t[t.From2000=0]="From2000",t[t.Into2000=1]="Into2000"})(ao||(ao={}));var oo;(function(t){t[t.Pericenter=0]="Pericenter",t[t.Apocenter=1]="Apocenter"})(oo||(oo={}));var co;(function(t){t.Penumbral="penumbral",t.Partial="partial",t.Annular="annular",t.Total="total"})(co||(co={}));var lo;(function(t){t[t.Invalid=0]="Invalid",t[t.Ascending=1]="Ascending",t[t.Descending=-1]="Descending"})(lo||(lo={}));function zc(t){return Math.sqrt(Math.max(t,0))}function sf(t){return Math.max(t,0)}function af(t,e,r){const{bottomRadius:n}=t;return r<0&&e**2*(r**2-1)+n**2>=0}function of(t,e,r){const{topRadius:n}=t,i=e**2*(r**2-1)+n**2;return sf(-e*r+zc(i))}function Pn(t,e){return .5/e+t*(1-1/e)}const cf=new x,uo=new x,lf=new x,ho=new WeakMap;function uf(t){t.image;let e=io(t.image.data)?t.image.data:io(t.userData.imageData)?t.userData.imageData:void 0;if(t.type===$o&&e instanceof Uint16Array){const r=ho.get(e.buffer);r==null?(e=new ft(e.buffer),ho.set(e.buffer,e)):e=r}return e}function dn(t,e,r){const n=e*4;return r.set(t[n],t[n+1],t[n+2])}function Wc(t,e,r){const n=uf(t);if(n==null)return r.setScalar(0);t.image;const{width:i,height:a}=t.image,o=Dn(e.x,0,1)*(i-1),s=Dn(e.y,0,1)*(a-1),c=Math.floor(o),l=Math.floor(s),u=o-c,d=s-l,m=u,p=d,g=c%i,f=(g+1)%i,v=l%a,S=(v+1)%a,_=dn(n,v*i+g,cf),M=dn(n,v*i+f,uo),D=_.lerp(M,m),C=dn(n,S*i+g,uo),R=dn(n,S*i+f,lf),I=C.lerp(R,m);return r.copy(D.lerp(I,p))}function df(t,e,r,n){const{topRadius:i,bottomRadius:a}=t,o=Math.sqrt(i**2-a**2),s=zc(e**2-a**2),c=of(t,e,r),l=i-e,u=s+o,d=(c-l)/(u-l),m=s/o;return n.set(Pn(d,ei),Pn(m,ti))}const hf=new x,Li=new x,mf=new Ct;function mo(t,e,r,n=new He,{ellipsoid:i=ht.WGS84,correctAltitude:a=!0}={},o=ni.DEFAULT){const s=hf.copy(e);if(a){const g=i.projectOnSurface(e,Li);g!=null&&s.sub(i.getOsculatingSphereCenter(g,o.bottomRadius,Li))}const c=Li;let l=s.length(),u=s.dot(r);const{topRadius:d}=o,m=-u-Math.sqrt(u**2-l**2+d**2);if(m>0&&(l=d,u+=m),l>d)c.set(1,1,1);else{const g=u/l;if(af(o,l,g))c.setScalar(0);else{const f=df(o,l,g,mf);Wc(t,f,c)}}const p=c.multiply(o.solarIrradiance).multiply(o.sunRadianceToRelativeLuminance);return n.setFromVector3(p)}function ff({topRadius:t,bottomRadius:e},r,n,i){const a=(r-e)/(t-e),o=n*.5+.5;return i.set(Pn(o,Qn),Pn(a,Jn))}const pf=1/Math.sqrt(Math.PI),Fi=Math.sqrt(3)/(2*Math.sqrt(Math.PI)),gf=new x,Bi=new x,vf=new Ct,Sf=new Nl,yf={ellipsoid:ht.WGS84,correctAltitude:!0};class wf extends Ko{constructor(e,r=ni.DEFAULT){super(),this.atmosphere=r,this.worldToECEFMatrix=new re;const{irradianceTexture:n=null,ellipsoid:i,correctAltitude:a,sunDirection:o}={...yf,...e};this.irradianceTexture=n,this.ellipsoid=i,this.correctAltitude=a,this.sunDirection=(o==null?void 0:o.clone())??new x}update(){if(this.irradianceTexture==null)return;const e=this.worldToECEFMatrix,r=Sf.setFromMatrix4(e).transpose(),n=this.getWorldPosition(gf).applyMatrix4(e);if(this.correctAltitude){const u=this.ellipsoid.projectOnSurface(n,Bi);u!=null&&n.add(ri(u,this.atmosphere.bottomRadius,this.ellipsoid,Bi))}const i=n.length(),a=n.dot(this.sunDirection)/i,o=ff(this.atmosphere,i,a,vf),s=Wc(this.irradianceTexture,o,Bi);s.multiply(this.atmosphere.skyRadianceToRelativeLuminance);const c=this.ellipsoid.getSurfaceNormal(n).applyMatrix3(r),l=this.sh.coefficients;l[0].copy(s).multiplyScalar(pf),l[1].copy(s).multiplyScalar(Fi*c.y),l[2].copy(s).multiplyScalar(Fi*c.z),l[3].copy(s).multiplyScalar(Fi*c.x)}}const Tf=`precision highp float;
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
`,_f=`precision highp float;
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
`;var xf=Object.defineProperty,zs=(t,e,r,n)=>{for(var i=void 0,a=t.length-1,o;a>=0;a--)(o=t[a])&&(i=o(e,r,i)||i);return i&&xf(e,r,i),i};const Ef={...Gs,sun:!0,moon:!0,moonAngularRadius:.0045,lunarRadianceScale:1,ground:!0,groundAlbedo:new He(0)};class si extends ii{constructor(e){const{sun:r,moon:n,moonDirection:i,moonAngularRadius:a,lunarRadianceScale:o,ground:s,groundAlbedo:c,...l}={...Ef,...e};super({name:"SkyMaterial",glslVersion:Nr,vertexShader:_f,fragmentShader:Zn(Tf,{core:{raySphereIntersection:Uc},bruneton:{common:Hs,definitions:Us,runtime:ks},sky:kc}),...l,uniforms:{inverseProjectionMatrix:new L(new re),inverseViewMatrix:new L(new re),moonDirection:new L((i==null?void 0:i.clone())??new x),moonAngularRadius:new L(a),lunarRadianceScale:new L(o),groundAlbedo:new L(c.clone()),shadowLengthBuffer:new L(null),...l.uniforms},defines:{PERSPECTIVE_CAMERA:"1"},depthWrite:!1,depthTest:!0}),this.shadowLength=null,this.sun=r,this.moon=n,this.ground=s}onBeforeRender(e,r,n,i,a,o){super.onBeforeRender(e,r,n,i,a,o);const{uniforms:s,defines:c}=this;s.inverseProjectionMatrix.value.copy(n.projectionMatrixInverse),s.inverseViewMatrix.value.copy(n.matrixWorld);const l=c.PERSPECTIVE_CAMERA!=null,u=n.isPerspectiveCamera===!0;u!==l&&(u?c.PERSPECTIVE_CAMERA="1":delete c.PERSPECTIVE_CAMERA,this.needsUpdate=!0);const d=this.groundAlbedo,m=c.GROUND_ALBEDO!=null,p=d.r!==0||d.g!==0||d.b!==0;p!==m&&(p?this.defines.GROUND_ALBEDO="1":delete this.defines.GROUND_ALBEDO,this.needsUpdate=!0);const g=this.shadowLength,f=c.HAS_SHADOW_LENGTH!=null,v=g!=null;v!==f&&(v?c.HAS_SHADOW_LENGTH="1":(delete c.HAS_SHADOW_LENGTH,s.shadowLengthBuffer.value=null),this.needsUpdate=!0),v&&(s.shadowLengthBuffer.value=g.map)}get moonDirection(){return this.uniforms.moonDirection.value}get moonAngularRadius(){return this.uniforms.moonAngularRadius.value}set moonAngularRadius(e){this.uniforms.moonAngularRadius.value=e}get lunarRadianceScale(){return this.uniforms.lunarRadianceScale.value}set lunarRadianceScale(e){this.uniforms.lunarRadianceScale.value=e}get groundAlbedo(){return this.uniforms.groundAlbedo.value}}zs([Re("SUN")],si.prototype,"sun");zs([Re("MOON")],si.prototype,"moon");zs([Re("GROUND")],si.prototype,"ground");const bf=`precision highp float;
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
`,Rf=`precision highp float;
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
`;var Af=Object.defineProperty,Vc=(t,e,r,n)=>{for(var i=void 0,a=t.length-1,o;a>=0;a--)(o=t[a])&&(i=o(e,r,i)||i);return i&&Af(e,r,i),i};const Mf={...Gs,pointSize:1,intensity:1,background:!0,ground:!0};class jc extends ii{constructor(e){const{pointSize:r,intensity:n,background:i,ground:a,...o}={...Mf,...e};super({name:"StarsMaterial",glslVersion:Nr,vertexShader:Rf,fragmentShader:Zn(bf,{bruneton:{common:Hs,definitions:Us,runtime:ks}}),...o,uniforms:{projectionMatrix:new L(new re),modelViewMatrix:new L(new re),viewMatrix:new L(new re),matrixWorld:new L(new re),cameraFar:new L(0),pointSize:new L(0),magnitudeRange:new L(new Ct(-2,8)),intensity:new L(n),...o.uniforms},defines:{PERSPECTIVE_CAMERA:"1"},depthWrite:!0,depthTest:!0}),this.pointSize=r,this.background=i,this.ground=a}onBeforeRender(e,r,n,i,a,o){super.onBeforeRender(e,r,n,i,a,o);const s=this.uniforms;s.projectionMatrix.value.copy(n.projectionMatrix),s.modelViewMatrix.value.copy(n.modelViewMatrix),s.viewMatrix.value.copy(n.matrixWorldInverse),s.matrixWorld.value.copy(a.matrixWorld),s.cameraFar.value=n.far,s.pointSize.value=this.pointSize*e.getPixelRatio();const c=n.isPerspectiveCamera===!0;this.defines.PERSPECTIVE_CAMERA!=null!==c&&(c?this.defines.PERSPECTIVE_CAMERA="1":delete this.defines.PERSPECTIVE_CAMERA,this.needsUpdate=!0)}get magnitudeRange(){return this.uniforms.magnitudeRange.value}get intensity(){return this.uniforms.intensity.value}set intensity(e){this.uniforms.intensity.value=e}}Vc([Re("BACKGROUND")],jc.prototype,"background");Vc([Re("GROUND")],jc.prototype,"ground");const fo=new He("#fff2d8"),fs=1e-8,Hi=3e4,po=-1e3,go=1e7,Cf=5e6,If=8e6,Df=new x,Nf=.2126,Pf=.7152,Of=.0722,Lf=(t,e)=>{const r=Number.isFinite(e)?Ue(e,0,1):1;if(r===1)return t;const{r:n,g:i,b:a}=t.radiance,o=Nf*n+Pf*i+Of*a,s=new He(o,o,o).lerp(t.radiance,r),c=Math.max(s.r,s.g,s.b),l=c>fs?s.clone().multiplyScalar(1/c):t.color.clone();return{...t,radiance:s,color:l}},Lr=t=>Number.isFinite(t.x)&&Number.isFinite(t.y)&&Number.isFinite(t.z),vo=t=>!Number.isFinite(t.longitude)||Math.abs(t.longitude)>180?"longitude must be a finite value in degrees within [-180, 180]":!Number.isFinite(t.latitude)||Math.abs(t.latitude)>90?"latitude must be a finite value in degrees within [-90, 90]":!Number.isFinite(t.altitudeMeters)||t.altitudeMeters<po||t.altitudeMeters>go?`altitudeMeters must be within [${po}, ${go}]`:null,Ff=(t,e,r)=>{if(!Number.isFinite(t.getTime()))return"instant must be a valid Date";const n=vo(e);if(n)return`observer ${n}`;if(!r)return null;const i=vo(r.observer);return i?`sky reference observer ${i}`:Lr(r.scenePosition)?null:"sky reference scenePosition must contain finite metre coordinates"},Yc=t=>{if(!Lr(t.directionToSunECEF))return"sun direction contains a non-finite component";if(Math.abs(t.directionToSunECEF.length()-1)>1e-6)return"sun direction is not normalized";if(!t.ecefToSceneMatrix.elements.every(Number.isFinite))return"ECEF-to-scene matrix contains a non-finite component";const e=t.ecefToSceneMatrix.elements,r=[new x(e[0],e[4],e[8]),new x(e[1],e[5],e[9]),new x(e[2],e[6],e[10])];if(r.some(a=>Math.abs(a.length()-1)>1e-6)||Math.abs(r[0].dot(r[1]))>1e-6||Math.abs(r[0].dot(r[2]))>1e-6||Math.abs(r[1].dot(r[2]))>1e-6||Math.abs(e[3])>1e-12||Math.abs(e[7])>1e-12||Math.abs(e[11])>1e-12||Math.abs(e[12])>1e-12||Math.abs(e[13])>1e-12||Math.abs(e[14])>1e-12||Math.abs(e[15]-1)>1e-12)return"ECEF-to-scene matrix is not an affine orthonormal rotation";const n=t.ecefToSceneMatrix.determinant();if(!Number.isFinite(n)||Math.abs(n-1)>1e-6)return"ECEF-to-scene matrix is not a proper orthonormal rotation";if(!Lr(t.ellipsoidCenterECEF))return"ellipsoid center contains a non-finite component";const i=t.ellipsoidCenterECEF.length();return i<Cf||i>If?"ellipsoid center is outside the plausible WGS84 distance range":null},Bf=t=>{var r;const e=Yc(t.skyFrame);return e||(Lr(t.directionToSun)?Math.abs(t.directionToSun.length()-1)>1e-6?"scene sun direction is not normalized":![t.color.r,t.color.g,t.color.b].every(Number.isFinite)||![t.radiance.r,t.radiance.g,t.radiance.b].every(Number.isFinite)||!Number.isFinite(t.relativeIntensity)||t.relativeIntensity<0||t.relativeIntensity>1||!Number.isFinite(t.azimuthDegrees)||!Number.isFinite(t.elevationDegrees)?"sunlight color, intensity, or angles contain invalid values":(r=t.skyIrradianceCoefficients)!=null&&r.some(n=>!Lr(n))?"sky irradiance contains a non-finite coefficient":null:"scene sun direction contains a non-finite component")},Ui={useTransmittanceLut:!0,useIrradianceLut:!0},Hf=({east:t,north:e,up:r})=>new re().set(t.x,t.y,t.z,0,r.x,r.y,r.z,0,-e.x,-e.y,-e.z,0,0,0,0,1);function Ws({longitude:t,latitude:e,altitudeMeters:r}){const n=new gc(hs(t),hs(e),r).toECEF(),i=new x,a=new x,o=new x;return ht.WGS84.getEastNorthUpVectors(n,i,a,o),{observerECEF:n,east:i,north:a,up:o}}const $c=(t,{east:e,north:r,up:n},i)=>i.set(t.dot(e),t.dot(n),-t.dot(r)).normalize(),Kc=(t,e,r)=>{const n=r?Ws(r.observer):e,i=Hf(n);r!=null&&r.sceneFromLocal&&i.premultiply(r.sceneFromLocal);const a=i.clone().invert(),o=((r==null?void 0:r.scenePosition)??new x).clone().applyMatrix4(a).sub(n.observerECEF);return{directionToSunECEF:t.clone(),ecefToSceneMatrix:i,ellipsoidCenterECEF:o}},Uf=(t,e,{observerECEF:r,east:n,north:i,up:a})=>t!=null&&t.irradianceTexture?(t.worldToECEFMatrix.makeBasis(n,a,Df.copy(i).negate()).setPosition(r),t.sunDirection.copy(e),t.position.set(0,0,0),t.updateMatrixWorld(!0),t.update(),t.sh.coefficients.map(o=>o.clone())):null,qc=t=>{const e=wa(Math.asin(Ue(t.y,-1,1)));return{azimuthDegrees:(wa(Math.atan2(t.x,-t.z))+360)%360,elevationDegrees:e}},kf=(t,e)=>{const r=Ws(e.observer),n=$c(t.skyFrame.directionToSunECEF,r,new x);return e.sceneFromLocal&&n.transformDirection(e.sceneFromLocal),{...t,directionToSun:n,...qc(n),skyFrame:Kc(t.skyFrame.directionToSunECEF,r,e)}},Gf=(t,e,r,n=null,i)=>{const a=Ws(e),{observerECEF:o,up:s}=a,c=new x(...Ol(t)),l=$c(c,a,new x);i!=null&&i.sceneFromLocal&&l.transformDirection(i.sceneFromLocal);const u=Kc(c,a,i),d=Uf(n,c,a),{azimuthDegrees:m,elevationDegrees:p}=qc(l);if(!r){const M=Math.sqrt(Ue(l.y,0,1));return{directionToSun:l,color:fo.clone(),relativeIntensity:M,radiance:fo.clone().multiplyScalar(M),atmosphericTransmittanceReady:!1,atmosphericIrradianceReady:d!==null,skyIrradianceCoefficients:d,azimuthDegrees:m,elevationDegrees:p,skyFrame:u}}const g=mo(r,o,c,new He,{ellipsoid:ht.WGS84,correctAltitude:!0}),f=mo(r,o,s,new He,{ellipsoid:ht.WGS84,correctAltitude:!0}),v=Math.max(g.r,g.g,g.b,0),S=Math.max(f.r,f.g,f.b,fs),_=v>fs?g.clone().multiplyScalar(1/v):new He(0,0,0);return{directionToSun:l,color:_,relativeIntensity:Ue(v/S,0,1),radiance:g,atmosphericTransmittanceReady:!0,atmosphericIrradianceReady:d!==null,skyIrradianceCoefficients:d,azimuthDegrees:m,elevationDegrees:p,skyFrame:u}};class zf{transmittanceTexture=null;irradianceTexture=null;scatteringTexture=null;skyLightProbe=new wf({ellipsoid:ht.WGS84,correctAltitude:!0});transmittanceLoading=!1;irradianceLoading=!1;scatteringLoading=!1;transmittanceRetryAt=0;irradianceRetryAt=0;scatteringRetryAt=0;disposed=!1;get ready(){return this.transmittanceTexture!==null&&this.irradianceTexture!==null}get skyReady(){return this.skyTextures!==null}get skyTextures(){return!this.transmittanceTexture||!this.irradianceTexture||!this.scatteringTexture?null:{transmittanceTexture:this.transmittanceTexture,irradianceTexture:this.irradianceTexture,scatteringTexture:this.scatteringTexture}}get isSkyLoading(){return this.transmittanceLoading||this.irradianceLoading||this.scatteringLoading}isLoadingFor(e=Ui){return e.useTransmittanceLut&&this.transmittanceLoading||e.useIrradianceLut&&this.irradianceLoading}ensure(e,r=Ui){if(this.disposed)return;const n=()=>{this.isLoadingFor(r)||e()};r.useTransmittanceLut&&this.ensureTransmittance(n),r.useIrradianceLut&&this.ensureIrradiance(n)}ensureSky(e){if(this.disposed||this.skyReady)return;let r=!1;const n=()=>{!r&&!this.isSkyLoading&&(r=!0,e())};this.ensureTransmittance(n),this.ensureIrradiance(n),this.ensureScattering(n)}ensureTransmittance(e){this.transmittanceTexture||this.transmittanceLoading||Date.now()<this.transmittanceRetryAt||(this.transmittanceLoading=!0,new Ni(Tn,Pi,{width:ei,height:ti}).load(`${Oi}/transmittance.bin`,r=>{if(this.transmittanceLoading=!1,this.disposed){r.dispose();return}this.transmittanceRetryAt=0,this.transmittanceTexture=r,e()},void 0,r=>{this.transmittanceLoading=!1,this.disposed||(this.transmittanceRetryAt=Date.now()+Hi,console.error("[SHADOW] Takram transmittance LUT failed",r),e())}))}ensureIrradiance(e){this.irradianceTexture||this.irradianceLoading||Date.now()<this.irradianceRetryAt||(this.irradianceLoading=!0,new Ni(Tn,Pi,{width:Qn,height:Jn}).load(`${Oi}/irradiance.bin`,r=>{if(this.irradianceLoading=!1,this.disposed){r.dispose();return}this.irradianceRetryAt=0,this.irradianceTexture=r,this.skyLightProbe.irradianceTexture=r,e()},void 0,r=>{this.irradianceLoading=!1,this.disposed||(this.irradianceRetryAt=Date.now()+Hi,console.error("[SHADOW] Takram irradiance LUT failed",r),e())}))}ensureScattering(e){this.scatteringTexture||this.scatteringLoading||Date.now()<this.scatteringRetryAt||(this.scatteringLoading=!0,new Ni(Pl,Pi,{width:Gm,height:zm,depth:Wm}).load(`${Oi}/scattering.bin`,r=>{if(this.scatteringLoading=!1,this.disposed){r.dispose();return}this.scatteringRetryAt=0,this.scatteringTexture=r,e()},void 0,r=>{this.scatteringLoading=!1,this.disposed||(this.scatteringRetryAt=Date.now()+Hi,console.error("[SHADOW] Takram scattering LUT failed",r),e())}))}evaluate(e,r,n=Ui,i){return Lf(Gf(e,r,n.useTransmittanceLut?this.transmittanceTexture:null,n.useIrradianceLut?this.skyLightProbe:null,i),n.sunlightTint??1)}dispose(){var e,r,n;this.disposed||(this.disposed=!0,this.transmittanceLoading=!1,this.irradianceLoading=!1,this.scatteringLoading=!1,this.transmittanceRetryAt=0,this.irradianceRetryAt=0,this.scatteringRetryAt=0,(e=this.transmittanceTexture)==null||e.dispose(),(r=this.irradianceTexture)==null||r.dispose(),(n=this.scatteringTexture)==null||n.dispose(),this.transmittanceTexture=null,this.irradianceTexture=null,this.scatteringTexture=null,this.skyLightProbe.irradianceTexture=null,this.skyLightProbe.sh.zero())}}const Wf="shadow-simulation-atmospheric-sky",Vr=2,Vf=-100,vn="carmaOutputToSrgb",ki="carmaDisplayExposure",jf=new x,Yf=new x;class $f extends si{observerScenePosition=new x;hasObserverScenePosition=!1;viewCamera=null;copyCameraSettings(e){if(super.copyCameraSettings(e),!this.hasObserverScenePosition)return;const r=this.uniforms;if(r.cameraPosition.value.copy(this.observerScenePosition),!this.correctAltitude)return;const n=jf.copy(this.observerScenePosition).applyMatrix4(r.worldToECEFMatrix.value);ri(n,this.atmosphere.bottomRadius,this.ellipsoid,r.altitudeCorrection.value)}onBeforeRender(e,r,n,i,a,o){super.onBeforeRender(e,r,this.viewCamera??n,i,a,o)}}const Kf=t=>{t.uniforms.toneMappingExposure=new L(1),t.uniforms[vn]=new L(!1),t.uniforms[ki]=new L(Vr),t.fragmentShader=t.fragmentShader.replace("precision highp sampler3D;",`precision highp sampler3D;

uniform bool ${vn};
uniform float ${ki};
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
  }`).replace("outputColor.a = 1.0;",`outputColor.rgb *= ${ki};
  outputColor.a = 1.0;
  if (${vn}) {
    // SkyMaterial is raw GLSL: match terrain's AgX on the display target.
    // Offscreen samples stay linear HDR until the shared final composite.
    outputColor.rgb = AgXToneMapping(outputColor.rgb);
    outputColor = carmaLinearToSrgb(outputColor);
  }`)},qf=t=>{const e=new $f({groundAlbedo:t,moon:!1,side:qo,sun:!0});Kf(e),e.depthTest=!1,e.depthWrite=!1;const r=new Yo;r.setAttribute("position",new Ll([-1,-1,0,3,-1,0,-1,3,0],3));const n=new Fr(r,e);n.name=Wf,n.visible=!1,n.frustumCulled=!1,n.renderOrder=Vf,n.castShadow=!1,n.receiveShadow=!1,n.onBeforeRender=s=>{e.uniforms.toneMappingExposure.value=s.toneMappingExposure,e.uniforms[vn].value=s.getRenderTarget()===null};let i=!1,a=!1;const o=s=>{a=s,n.visible=s&&!i};return{mesh:n,update(s,c){return c?Yc(s)?!1:(o(!0),e.irradianceTexture=c.irradianceTexture,e.scatteringTexture=c.scatteringTexture,e.transmittanceTexture=c.transmittanceTexture,e.sunDirection.copy(s.directionToSunECEF),e.worldToECEFMatrix.copy(s.ecefToSceneMatrix).invert().setPosition(Yf.copy(s.ellipsoidCenterECEF).negate()),!0):(o(!1),!1)},updateViewCamera(s){e.viewCamera=s},updateObserverScenePosition(s){e.observerScenePosition.copy(s),e.hasObserverScenePosition=!0},updateGroundAlbedo(s){e.groundAlbedo.copy(s)},setHeld(s){i=s,o(a)},dispose(){r.dispose(),e.dispose()}}},Xf=(t,e,r,n)=>{if(!t)return e;const i=n+t.guardMetersX,a=n+t.guardMetersY,o=m=>r.left-i>=m.left&&r.right+i<=m.right&&r.bottom-a>=m.bottom&&r.top+a<=m.top;if(o(t))return t;const s=t.right-t.left,c=t.top-t.bottom,l=Math.round((r.left+r.right)/2/t.metersPerTexelX)*t.metersPerTexelX,u=Math.round((r.bottom+r.top)/2/t.metersPerTexelY)*t.metersPerTexelY,d={...t,left:l-s/2,right:l+s/2,bottom:u-c/2,top:u+c/2};return o(d)?d:e},Zf=t=>{const e=t.receiverTexelMeters!==void 0&&Number.isFinite(t.receiverTexelMeters)&&t.receiverTexelMeters>0?t.receiverTexelMeters:t.metersPerTexel,r=Ue(e*1.2/Math.max(.2,t.elevationSine),.05,8),n=Math.max(t.depthRangeMeters,1),i=-Ue(e*4/n,Number.EPSILON,.01),a=t.maxReceiverBiasMeters!==void 0&&Number.isFinite(t.maxReceiverBiasMeters)?Math.max(0,t.maxReceiverBiasMeters):1/0,o=t.receiverBiasMeters!==void 0&&Number.isFinite(t.receiverBiasMeters)?Math.max(0,t.receiverBiasMeters):void 0;return{bias:Math.max(o===void 0?i:-o/n,-a/n),normalBias:Math.min(o??r,a)}},Qf=(t,e)=>{const r=t.shadow,n=r.camera,i=r.updateMatrices,a=n.matrixAutoUpdate,o=n.matrixWorldAutoUpdate,s=new re,c=new re,l=new re,u=new re,d=new x,m=new x(0,1,0);return r.updateMatrices=function(p){n.matrixAutoUpdate=a,n.matrixWorldAutoUpdate=o,i.call(this,p);const g=t.parent;p!==t||!g||!e()||(g.updateWorldMatrix(!0,!1),u.copy(g.matrixWorld).invert(),t.target.getWorldPosition(d).applyMatrix4(u),c.lookAt(t.position,d,m).setPosition(t.position),s.copy(n.matrixWorld),n.matrixWorld.multiplyMatrices(g.matrixWorld,c),n.matrix.copy(n.matrixWorld),n.matrixWorldInverse.copy(n.matrixWorld).invert(),n.position.setFromMatrixPosition(n.matrixWorld),n.matrixAutoUpdate=!1,n.matrixWorldAutoUpdate=!1,r.matrix.multiply(s).multiply(n.matrixWorldInverse),l.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),r.getFrustum().setFromProjectionMatrix(l,n.coordinateSystem,n.reversedDepth))},()=>{r.updateMatrices=i,n.matrixAutoUpdate=a,n.matrixWorldAutoUpdate=o}},Jf=2048,Xc=8192,So=2,yo=50,ep=1e4,tp=.04,Gi=25,rp=.05,np=300,ip=new x(0,1,0),wo=(t,e,r=new re)=>r.lookAt(t,e,ip).setPosition(t).invert(),sp=(t,e)=>{if(t.length===0)return null;const r=t.map(g=>g.clone().applyMatrix4(e)),n=Math.min(...r.map(({x:g})=>g)),i=Math.max(...r.map(({x:g})=>g)),a=Math.min(...r.map(({y:g})=>g)),o=Math.max(...r.map(({y:g})=>g)),s=r.map(({z:g})=>-g),c=Math.max(0,Math.min(...s)),l=Math.max(c+.01,Math.max(...s)),u=(n+i)/2,d=(a+o)/2,m=Math.max((i-n)/2,So/2),p=Math.max((o-a)/2,So/2);return{left:u-m,right:u+m,bottom:d-p,top:d+p,near:c,far:l}},ap=(t,e=Xc)=>t>=16?e:Math.min(e,Jf*Math.sqrt(t));class Zc{constructor(e){this.host=e,this.lights=Array.from({length:1},()=>{const r=new Fl(16777215,0);return r.name="shadow-simulation-sun",r.visible=!1,r.castShadow=!1,r.shadow.camera.name="shadow-simulation-shadow-camera",r.shadow.autoUpdate=!1,r.shadow.radius=0,r.shadow.bias=0,r.shadow.normalBias=rp,e.add(r,r.target),this.restoreShadowCameras.push(Qf(r,()=>this.mountedShadowCamera)),r})}lights;softSun=!1;lastSoftFit=null;maxShadowMapSize=Xc;mapAllocation=null;disposed=!1;mountedShadowCamera=!1;restoreShadowCameras=[];retainedRaster=null;setMaxShadowMapSize(e){if(!Number.isFinite(e)||e<=0)return;const r=Math.max(256,Math.floor(e));this.disposed||this.maxShadowMapSize===r||(this.maxShadowMapSize=r)}setSoftSun(e){this.disposed||this.softSun===e||(e||this.restoreSunDiscCenter(),this.softSun=e,e||(this.lastSoftFit=null))}applySunDiscSample(e,r,n=!0){if(this.disposed)return;const i=this.lastSoftFit;if(!i)return;const a=Math.max(1,Math.floor(r)),o=(Math.floor(e)%a+a)%a,{angularRadius:s,tangentA:c,tangentB:l}=ku(o,a),u=i.tangentA.clone().multiplyScalar(c).addScaledVector(i.tangentB,l).normalize(),d=i.directionToSun.clone().multiplyScalar(Math.cos(s)).addScaledVector(u,Math.sin(s)).normalize(),m=this.lights[0],[p,g]=n&&a>1?Gu(o):[0,0],f=m.shadow.camera,v=i.rasterBounds,S=p*(v.right-v.left)/m.shadow.mapSize.x,_=g*(v.top-v.bottom)/m.shadow.mapSize.y;f.left=v.left+S,f.right=v.right+S,f.bottom=v.bottom+_,f.top=v.top+_,f.updateProjectionMatrix(),m.position.copy(d).multiplyScalar(i.lightDistance).add(i.anchorPosition),m.updateMatrixWorld(!0),m.target.updateMatrixWorld(!0),m.shadow.updateMatrices(m),m.shadow.needsUpdate=!0}restoreSunDiscCenter(){if(this.disposed||!this.lastSoftFit)return;const e=this.lastSoftFit,r=this.lights[0],n=r.shadow.camera;n.left=e.rasterBounds.left,n.right=e.rasterBounds.right,n.bottom=e.rasterBounds.bottom,n.top=e.rasterBounds.top,n.updateProjectionMatrix(),r.position.copy(e.directionToSun).multiplyScalar(e.lightDistance).add(e.anchorPosition),r.updateMatrixWorld(!0),r.target.updateMatrixWorld(!0),r.shadow.updateMatrices(r),r.shadow.needsUpdate=!0}invalidate(){this.lights[0].shadow.needsUpdate=!0}update({receiverWorldPoints:e,receiverAnchorWorldPosition:r,minimumElevationMeters:n,maximumElevationMeters:i,directionToSun:a,color:o,intensity:s,shadowIntensity:c,quality:l,groundTexelFit:u=!0,stabilizeMapSize:d=!1,mapTexelBudget:m,casterMapTexelBudget:p,groundTexelTargetMeters:g,maxReceiverBiasMeters:f,receiverBiasMeters:v,receiverTexelMeters:S,rasterKey:_,mountedShadowCamera:M=!1}){var It,Dt;if(this.disposed)return null;if(this.mountedShadowCamera=M,e.length===0){for(const Ae of this.lights)Ae.visible=!1,Ae.castShadow=!1,Ae.intensity=0,Ae.shadow.needsUpdate=!1;return null}const D=a.clone().normalize(),C=Math.max(0,i-n),R=Math.max(tp,D.y),I=Ue((C+np)/R+yo,yo,ep),F=I+C+Gi,b=ap(l,this.maxShadowMapSize),P=Da(m,Math.floor(b)**2,this.maxShadowMapSize),Y=Math.floor(Math.sqrt(P)),V=new He(o),oe=r.clone(),O=e.reduce((Ae,qe)=>Math.max(Ae,qe.distanceTo(r)),0),z=O+F,k=this.lights[0];k.position.copy(D).multiplyScalar(z).add(oe),k.target.position.copy(oe),k.updateMatrixWorld(!0),k.target.updateMatrixWorld(!0),k.shadow.updateMatrices(k);const q=sp(e,wo(k.position,k.target.position));if(!q)return null;const pe=Hu(O,D.y,this.softSun?Or:0),ce=this.softSun?Math.max(Math.tan(Or)*z,pe.planarMeters):0,me={maxMapSize:this.maxShadowMapSize,elevationSine:D.y,sunDiscGuardMeters:ce,groundTexelFit:u,groundTexelTargetMeters:g},we=Na(q,{...me,mapSize:Y,mapTexelBudget:P,mapDimensions:d&&((It=this.mapAllocation)==null?void 0:It.texelBudget)===P&&this.mapAllocation.maxMapSize===this.maxShadowMapSize&&this.mapAllocation.groundTexelFit===u?this.mapAllocation:void 0}),U=JSON.stringify([_,P,this.maxShadowMapSize,u,g,this.softSun]),K=this.retainedRaster,N=_!==void 0&&(K==null?void 0:K.key)===U&&K.anchor.distanceToSquared(oe)<1e-18&&K.direction.distanceToSquared(D)<1e-18,H=Xf(N?K.fit:void 0,we,q,ce);this.retainedRaster=_===void 0?null:{key:U,anchor:oe.clone(),direction:D.clone(),fit:H};const he=Da(p,P,this.maxShadowMapSize),De=p===void 0?H:Na(q,{...me,mapSize:Math.floor(Math.sqrt(he)),mapTexelBudget:he});this.mapAllocation={width:H.mapWidth,height:H.mapHeight,texelBudget:P,maxMapSize:this.maxShadowMapSize,groundTexelFit:u};const Ne=Math.max(H.metersPerTexelX,H.metersPerTexelY),ae=Math.max(H.guardMetersX,H.guardMetersY),Ee={left:H.left,right:H.right,bottom:H.bottom,top:H.top,near:Math.max(.01,q.near-pe.depthMeters-I-C-Gi),far:Math.max(1,q.far+pe.depthMeters+C+Gi)};Ee.far=Math.max(Ee.near+1,Ee.far);const Se=new x;Math.abs(D.y)>.99?Se.set(1,0,0):Se.crossVectors(new x(0,1,0),D).normalize();const j=new x().crossVectors(D,Se),Q=this.lights[0];Q.visible=!0,Q.castShadow=!0,Q.intensity=s,Q.color.copy(V),Q.shadow.intensity=Ue(c,0,1),Q.shadow.needsUpdate=!0,(Q.shadow.mapSize.x!==H.mapWidth||Q.shadow.mapSize.y!==H.mapHeight)&&((Dt=Q.shadow.map)==null||Dt.dispose(),Q.shadow.map=null,Q.shadow.mapSize.set(H.mapWidth,H.mapHeight)),Q.position.copy(D).multiplyScalar(z).add(oe),Q.target.position.copy(oe);const jr=Zf({metersPerTexel:Ne,receiverTexelMeters:S,elevationSine:D.y,depthRangeMeters:Ee.far-Ee.near,maxReceiverBiasMeters:f,receiverBiasMeters:v});Q.shadow.bias=jr.bias,Q.shadow.normalBias=jr.normalBias;const w=Q.shadow.camera;w.left=Ee.left,w.right=Ee.right,w.bottom=Ee.bottom,w.top=Ee.top,w.near=Ee.near,w.far=Ee.far,w.updateProjectionMatrix(),Q.updateMatrixWorld(!0),Q.target.updateMatrixWorld(!0),Q.shadow.updateMatrices(Q),this.lastSoftFit=this.softSun?{directionToSun:D.clone(),tangentA:Se,tangentB:j,anchorPosition:oe.clone(),lightDistance:z,rasterBounds:Ee}:null;const pt=k.shadow.camera;return{sampleCount:1,totalShadowTexels:H.mapWidth*H.mapHeight,mapTexelBudget:g===void 0?P:void 0,casterReachMeters:I,casterMetersPerTexel:[De.metersPerTexelX,De.metersPerTexelY],camera:{receiverPointCount:e.length,receiverLeftMeters:q.left,receiverRightMeters:q.right,receiverBottomMeters:q.bottom,receiverTopMeters:q.top,leftMeters:pt.left,rightMeters:pt.right,bottomMeters:pt.bottom,topMeters:pt.top,nearMeters:pt.near,farMeters:pt.far,shadowMapWidth:H.mapWidth,shadowMapHeight:H.mapHeight,viewMatrixElements:[...wo(k.position,k.target.position).elements],projectionMatrixElements:[...pt.projectionMatrix.elements],guardMeters:ae,metersPerTexel:Ne,metersPerTexelX:H.metersPerTexelX,metersPerTexelY:H.metersPerTexelY,groundTexelWidthMeters:H.groundTexelWidthMeters,groundTexelHeightMeters:H.groundTexelHeightMeters,groundTexelFitLimited:H.groundTexelFitLimited,groundTexelFit:u,groundTexelTargetMeters:g}}}dispose(){var e;if(!this.disposed){this.disposed=!0;for(const r of this.restoreShadowCameras)r();for(const r of this.lights)(e=r.shadow.map)==null||e.dispose(),this.host.remove(r.target,r)}}}const At=t=>{var e;(e=t.depthTexture)==null||e.dispose(),t.dispose()},Bt=(t,e)=>t*e*8;class op{entries=new Map;retainedBytes=0;capacityBytes=0;activeVariantIds=null;hits=0;misses=0;get bytes(){return this.retainedBytes}get count(){return this.entries.size}get availableBytes(){return Math.max(0,this.capacityBytes-this.retainedBytes)}has(e){return this.entries.has(e)}setActiveVariants(e){this.activeVariantIds=e}setBudget(e,r){this.capacityBytes=Math.max(0,e-r),this.evictInactive(0);for(const n of this.entries.keys()){if(this.retainedBytes<=this.capacityBytes)break;this.remove(n)}}get(e){const r=this.entries.get(e);return r?this.hits+=1:this.misses+=1,r==null?void 0:r.target}admit(e,r,n,i=r,a={}){var s;if(this.entries.has(e))return!1;const o=Bt(n.width,n.height);return o>this.capacityBytes||(a.evictInactive!==!1&&((s=this.activeVariantIds)!=null&&s.has(i))&&this.evictInactive(o),this.retainedBytes+o>this.capacityBytes)?!1:(this.entries.set(e,{pageId:r,variantId:i,target:n,bytes:o}),this.retainedBytes+=o,!0)}invalidate(e){for(const[r,n]of this.entries)n.pageId===e&&this.remove(r)}clear(){for(const e of this.entries.keys())this.remove(e)}evictInactive(e){if(this.activeVariantIds)for(const[r,n]of this.entries){if(this.retainedBytes+e<=this.capacityBytes)break;this.activeVariantIds.has(n.variantId)||this.remove(r)}}remove(e){const r=this.entries.get(e);r&&(this.entries.delete(e),this.retainedBytes-=r.bytes,At(r.target))}}const cp=16,zi=4;class lp{constructor(e,r,n,i=4096,a=e){if(this.scene=e,this.renderer=r,this.memoryBudgetBytes=n,this.host=a,!Number.isFinite(n)||!(n>=Bt(64,64)))throw new RangeError("Shadow page budget must fit at least one 64-square page");if(!Number.isFinite(i)||i<64)throw new RangeError("Maximum shadow page size must be finite and at least 64");if(r.shadowMap.type!==yi)throw new Error("Tiled shadow reference requires the shared PCF shadow path");this.maxMapSize=Math.max(64,2**Math.floor(Math.log2(Math.min(i,r.capabilities.maxTextureSize,Math.sqrt(n/8)))))}pages=new Map;activePageIds=new Set;activeSamples=1;prewarmPageIds=new Set;prewarmSamples=1;prewarmRevision=0;prewarmSink=null;prewarmCamera=new Bl([]);cache=new op;scratchBytes=0;depthRenders=0;colorPasses=0;disposed=!1;streamedTarget=null;maxMapSize;setView(e,r,n,i,a,o){if(this.disposed)return;if(this.clearPrewarmView(),![a.directionToSun.x,a.directionToSun.y,a.directionToSun.z].every(Number.isFinite)||a.directionToSun.lengthSq()===0||a.directionToSun.y<=0)throw new RangeError("Tiled shadow reference requires a finite sun direction above the horizon");const s=xd(e,r,n,i);this.activePageIds=new Set(s.map(({id:l})=>l));for(const l of s)this.configurePage(l,a,o);const c=Math.max(32,this.activePageIds.size*2);for(const[l,u]of this.pages){if(this.pages.size<=c)break;this.activePageIds.has(l)||(this.cache.invalidate(l),u.controller.dispose(),this.pages.delete(l))}this.updateActiveVariants(),this.scratchBytes=Math.max(0,...Array.from(this.activePageIds,l=>{const u=this.pages.get(l);return Bt(u.width,u.height)})),this.streamedTarget&&Bt(this.streamedTarget.width,this.streamedTarget.height)>this.scratchBytes&&(At(this.streamedTarget),this.streamedTarget=null),this.cache.setBudget(this.memoryBudgetBytes,this.reservedBytes)}updatePresentation(e){if(this.disposed)return;e.updateMatrixWorld(!0);const r=new re().multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n=new Br().setFromProjectionMatrix(r),i=new Set;for(const[a,o]of this.pages)n.intersectsBox(o.receiverBounds)&&(o.screenBounds.copy(dc(o.receiverBounds,r)),i.add(a));this.activePageIds=i,this.updateActiveVariants()}get reservedBytes(){return this.scratchBytes+(this.prewarmSink?zi:0)}setPrewarmView(e,r,n,i,a,o){if(this.clearPrewarmView(),this.disposed)return;if(!Number.isSafeInteger(o)||o<1||o>4096||!(i>0&&Number.isFinite(i))||![n.x,n.y].every(l=>l>0&&Number.isFinite(l))||!a.directionToSun.toArray().every(Number.isFinite)||a.directionToSun.y<=0)throw new RangeError("Invalid shadow prewarm view");const s=new re().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),c=new Set;for(const{id:l,bounds:u}of e){if(c.has(l)||u.isEmpty()||![...u.min.toArray(),...u.max.toArray()].every(Number.isFinite))throw new RangeError("Prewarm cells require unique IDs and finite bounds");c.add(l)}this.prewarmSamples=o;for(const l of e){if(this.prewarmPageIds.size>=cp)break;this.activePageIds.has(l.id)||!this.pages.has(l.id)&&this.pages.size>=Math.max(32,this.activePageIds.size*2)||(this.configurePage({...l,screenBounds:new se,groundTexelTargetMeters:Math.max(1e-9,2*i/hc(l.bounds,s,n))},a),this.prewarmPageIds.add(l.id))}}clearPrewarmView(){this.prewarmPageIds.clear(),this.prewarmRevision+=1}get prewarmPages(){const e=[...this.prewarmPageIds].map(n=>{const i=this.pages.get(n),a=this.countPrewarmSamples(n,i);return{id:n,receiverBounds:i.receiverBounds.clone(),casterBounds:i.casterBounds.clone(),width:i.width,height:i.height,samples:this.prewarmSamples,cachedSamples:a,sampleBudget:a,limited:i.limited,canPrewarm:!1}});let r=this.cache.availableBytes-(this.prewarmSink?0:zi);for(;r>0;){const n=e.filter(i=>i.sampleBudget<i.samples&&Bt(i.width,i.height)<=r).sort((i,a)=>i.sampleBudget-a.sampleBudget);if(n.length===0)break;for(const i of n){const a=Bt(i.width,i.height);a>r||(i.sampleBudget+=1,r-=a)}}return e.map(n=>({...n,canPrewarm:n.sampleBudget>n.cachedSamples}))}canPrewarm(e){return!this.disposed&&this.prewarmPages.some(r=>r.id===e&&r.canPrewarm)}countPrewarmSamples(e,r){const n=JSON.stringify([e,r.projectionKey,this.prewarmSamples]);let i=0;for(let a=0;a<this.prewarmSamples;a+=1)this.cache.has(JSON.stringify([n,a]))&&(i+=1);return i}prewarmNext(e,r,n={}){var f,v;const i=this.pages.get(r),a=!this.disposed&&this.prewarmPageIds.has(r)&&!!i,o=(S,_=!1)=>{var D;const M=a?this.countPrewarmSamples(r,i):0;return{pageId:r,rendered:S,cachedSamples:M,totalSamples:a?this.prewarmSamples:0,complete:a&&M===this.prewarmSamples,budgetLimited:_,aborted:((D=n.signal)==null?void 0:D.aborted)===!0}};if(!a||(f=n.signal)!=null&&f.aborted)return o(0);const s=this.prewarmRevision,c=i.contentRevision;if(this.renderer.shadowMap.type!==yi)throw new Error("Shadow prewarm requires the shared PCF shadow path");const l=JSON.stringify([r,i.projectionKey,this.prewarmSamples]);let u=0;for(;u<this.prewarmSamples&&this.cache.has(JSON.stringify([l,u]));)u+=1;if(u===this.prewarmSamples)return o(0);if(!this.canPrewarm(r)||Bt(i.width,i.height)+(this.prewarmSink?0:zi)>this.cache.availableBytes)return o(0,!0);this.prewarmSink||(this.prewarmSink=new Ke(1,1,{depthBuffer:!1}),this.cache.setBudget(this.memoryBudgetBytes,this.reservedBytes));const m=i.controller.lights[0];this.prewarmSamples===1?i.controller.restoreSunDiscCenter():i.controller.applySunDiscSample(u,this.prewarmSamples),m.shadow.map=null,m.shadow.needsUpdate=!0;const p=m.visible;m.visible=!0,this.prewarmCamera.layers.mask=e.layers.mask,this.prewarmCamera.matrixAutoUpdate=!1,this.prewarmCamera.matrixWorldAutoUpdate=!1,this.prewarmCamera.matrixWorld.copy(e.matrixWorld),this.prewarmCamera.matrixWorldInverse.copy(e.matrixWorldInverse),this.prewarmCamera.projectionMatrix.copy(e.projectionMatrix);let g=0;try{this.renderPrewarmDepth(m);const S=m.shadow.map;S&&(g=1,this.depthRenders+=1,((v=n.signal)!=null&&v.aborted||s!==this.prewarmRevision||c!==i.contentRevision||!this.prewarmPageIds.has(r)||!this.cache.admit(JSON.stringify([l,u]),r,S,l,{evictInactive:!1}))&&At(S))}catch(S){throw m.shadow.map&&At(m.shadow.map),S}finally{m.visible=p,m.shadow.map=null}return o(g)}renderPrewarmDepth(e){const{renderer:r,scene:n}=this,i=r.getContext(),a=r.getRenderTarget(),o=r.getActiveCubeFace(),s=r.getActiveMipmapLevel(),c=r.getViewport(new se),l=r.getScissor(new se),u=r.getScissorTest(),d=i.getParameter(i.DRAW_FRAMEBUFFER_BINDING),m=i.getParameter(i.READ_FRAMEBUFFER_BINDING),p=new se().fromArray(i.getParameter(i.VIEWPORT)),g=new se().fromArray(i.getParameter(i.SCISSOR_BOX)),f=i.isEnabled(i.SCISSOR_TEST),v=i.isEnabled(i.DEPTH_TEST),S=i.getParameter(i.DEPTH_RANGE),_=i.getParameter(i.DEPTH_WRITEMASK),M=i.getParameter(i.DEPTH_FUNC),D=i.getParameter(i.DEPTH_CLEAR_VALUE),C=i.getParameter(i.COLOR_CLEAR_VALUE),R=i.getParameter(i.COLOR_WRITEMASK),I=r.clippingPlanes,F=r.autoClear,b=n.background,P=r.xr.enabled,Y=r.shadowMap.enabled,V=r.shadowMap.autoUpdate,oe=r.shadowMap.needsUpdate,O=[];n.traverse(z=>{const k=z;k.isLight&&k.castShadow&&k!==e&&O.push(k)});try{r.resetState(),r.autoClear=!1,r.xr.enabled=!1,r.shadowMap.enabled=!0,r.shadowMap.autoUpdate=!0;for(const z of O)z.castShadow=!1;n.background=null,r.clippingPlanes=I,r.setRenderTarget(this.prewarmSink),i.depthRange(0,1),r.render(n,this.prewarmCamera)}finally{r.clippingPlanes=I,r.autoClear=F,r.xr.enabled=P,r.shadowMap.enabled=Y,r.shadowMap.autoUpdate=V,r.shadowMap.needsUpdate=oe;for(const z of O)z.castShadow=!0;n.background=b,r.resetState(),r.setRenderTarget(a,o,s),r.setViewport(c),r.setScissor(l),r.setScissorTest(u),r.state.bindFramebuffer(i.DRAW_FRAMEBUFFER,d),r.state.bindFramebuffer(i.READ_FRAMEBUFFER,m),r.state.viewport(p),r.state.scissor(g),r.state.setScissorTest(f),v?r.state.enable(i.DEPTH_TEST):r.state.disable(i.DEPTH_TEST),i.depthRange(S[0],S[1]),i.depthMask(_),i.depthFunc(M),i.clearDepth(D),i.clearColor(C[0],C[1],C[2],C[3]),i.colorMask(R[0],R[1],R[2],R[3])}}configurePage(e,r,n){let i=this.pages.get(e.id);if(!i){const u=new Zc(this.host);u.setMaxShadowMapSize(this.maxMapSize),u.setSoftSun(!0),i={controller:u,projectionKey:"",lightingKey:"",presentationKey:"",corridor:new Be,planes:[],width:0,height:0,limited:!1,screenBounds:e.screenBounds,receiverBounds:e.bounds.clone(),groundTexelTargetMeters:e.groundTexelTargetMeters,casterBounds:new Be,contentRevision:0,casterRevision:null}}this.pages.delete(e.id),this.pages.set(e.id,i);const a=i.controller.update({...r,maxReceiverBiasMeters:n?n(e.bounds,e.groundTexelTargetMeters):r.maxReceiverBiasMeters,receiverWorldPoints:Gr(e.bounds),receiverAnchorWorldPosition:e.bounds.getCenter(new x),minimumElevationMeters:e.bounds.min.y,maximumElevationMeters:e.bounds.max.y,quality:4,groundTexelFit:!0,groundTexelTargetMeters:e.groundTexelTargetMeters});if(!a)return;const o=i.controller.lights[0];o.visible=!1;const s=a.camera,c=e.receiverObjectId===void 0?"spatial-partition-v1":"native-object-v1",l=JSON.stringify([c,s.viewMatrixElements,s.projectionMatrixElements,s.shadowMapWidth,s.shadowMapHeight,o.shadow.bias,o.shadow.normalBias,e.bounds.min,e.bounds.max]);i.projectionKey=l,i.lightingKey=JSON.stringify([r.directionToSun,r.shadowIntensity,e.bounds.min,e.bounds.max]),i.presentationKey=JSON.stringify([c,r.directionToSun,r.shadowIntensity,e.bounds.min.x,e.bounds.min.z,e.bounds.max.x,e.bounds.max.z]),i.receiverBounds.copy(e.bounds),i.receiverObjectId=e.receiverObjectId,i.groundTexelTargetMeters=e.groundTexelTargetMeters,i.screenBounds=e.screenBounds,i.width=s.shadowMapWidth,i.height=s.shadowMapHeight,i.limited=(s.groundTexelWidthMeters??1/0)>e.groundTexelTargetMeters*1.001||(s.groundTexelHeightMeters??1/0)>e.groundTexelTargetMeters*1.001,i.casterBounds.copy(Ed(e.bounds,r.directionToSun,a.casterReachMeters+e.bounds.getSize(new x).length(),Or,s.guardMeters)),i.corridor.union(i.casterBounds),i.planes=[new dt(new x(1,0,0),-e.bounds.min.x),new dt(new x(-1,0,0),e.bounds.max.x),new dt(new x(0,0,1),-e.bounds.min.z),new dt(new x(0,0,-1),e.bounds.max.z)]}invalidateCasters(e){const r=e instanceof Be?[e]:e,n=[];for(const[i,a]of this.pages)r.some(o=>a.corridor.intersectsBox(o))&&(a.contentRevision+=1,this.cache.invalidate(i),n.push(i));return n}setCasterRevision(e,r){const n=this.pages.get(e);return!n||r===null||n.casterRevision===r?!1:(n.casterRevision=r,n.contentRevision+=1,this.cache.invalidate(e),!0)}renderSample(e,r,n){this.renderSamples(e,this.activePageIds,r,n)}renderPageSample(e,r,n,i,a){return this.disposed||!this.activePageIds.has(r)?!1:this.renderSamples(e,[r],n,i,a)>0}renderPageColor(e,r){const n=this.pages.get(r);if(this.disposed||!n||!this.activePageIds.has(r))return!1;const{renderer:i,scene:a}=this,o=i.clippingPlanes,s=i.autoClear,c=a.background,l=i.shadowMap.autoUpdate,u=i.shadowMap.needsUpdate;i.autoClear=!1,i.shadowMap.autoUpdate=!1,i.shadowMap.needsUpdate=!1,i.clippingPlanes=[...o,...n.planes],a.background=null;try{const d=Ha(a,n.receiverObjectId,i,e,"color-only");return d&&(this.colorPasses+=1),d}finally{i.clippingPlanes=o,i.autoClear=s,i.shadowMap.autoUpdate=l,i.shadowMap.needsUpdate=u,a.background=c}}get accumulationPages(){return[...this.activePageIds].map(e=>{const r=this.pages.get(e),n=r.controller.lights[0];return{id:e,receiverObjectId:r.receiverObjectId,contentKey:JSON.stringify([r.lightingKey,r.contentRevision]),casterRevision:r.casterRevision,presentationKey:r.presentationKey,revision:JSON.stringify([r.projectionKey,r.contentRevision,n.color.toArray(),n.intensity,n.shadow.intensity]),screenBounds:r.screenBounds.clone(),receiverBounds:r.receiverBounds.clone(),groundTexelTargetMeters:r.groundTexelTargetMeters}})}areCastersReady(e,r){const n=this.pages.get(e);return!!(n&&r(n.casterBounds))}getPageGeometry(e){const r=this.pages.get(e);return r?{casterBounds:r.casterBounds.clone(),receiverBounds:r.receiverBounds.clone(),width:r.width,height:r.height,projectionKey:r.projectionKey}:null}get supportsOpaqueAccumulation(){let e=!0;return this.scene.traverseVisible(r=>{const n=r;if(!(!n.isMesh||!n.receiveShadow))for(const i of Array.isArray(n.material)?n.material:[n.material])i.visible&&(i.transparent||!i.depthWrite||!i.depthTest)&&(e=!1)}),e}renderSamples(e,r,n,i,a){if(this.disposed)return 0;if(this.renderer.shadowMap.type!==yi)throw new Error("Shadow page cache must be recreated after changing the depth/filter format");if(!Number.isInteger(i)||i<1||!Number.isInteger(n)||n<0||n>=i)throw new RangeError("Shadow sample must lie within its finite-disc sequence");i!==this.activeSamples&&(this.activeSamples=i,this.updateActiveVariants());const{renderer:o,scene:s}=this,c=o.clippingPlanes,l=o.autoClear,u=s.background,d=o.getRenderTarget(),m=d==null?void 0:d.scissor.clone(),p=d==null?void 0:d.scissorTest;let g=0;o.autoClear=!1,s.background=null;try{for(const f of r){const v=this.pages.get(f),S=v.controller.lights[0];i===1?v.controller.restoreSunDiscCenter():v.controller.applySunDiscSample(n,i);const _=JSON.stringify([f,v.projectionKey,i]),M=JSON.stringify([_,n]),D=this.cache.get(M);if(!D&&this.streamedTarget&&(this.streamedTarget.width!==v.width||this.streamedTarget.height!==v.height)&&(At(this.streamedTarget),this.streamedTarget=null),S.shadow.map=D??this.streamedTarget,D||(this.streamedTarget=null),S.shadow.needsUpdate=!D,S.visible=!0,o.clippingPlanes=[...c,...v.planes],d){const{x:C,y:R,z:I,w:F}=a??v.screenBounds,b=Math.floor(C*d.width),P=Math.floor(R*d.height);d.scissor.set(b,P,Math.ceil((C+I)*d.width)-b,Math.ceil((R+F)*d.height)-P),d.scissorTest=!0,o.setRenderTarget(d)}try{if(Ha(s,v.receiverObjectId,o,e)&&(this.colorPasses+=1,g+=1),!D&&S.shadow.map){this.depthRenders+=1;const R=S.shadow.map;this.cache.admit(M,f,R,_)||(this.streamedTarget=R)}}catch(C){throw!D&&S.shadow.map&&At(S.shadow.map),C}finally{S.visible=!1,S.shadow.map=null}}}finally{o.clippingPlanes=c,o.autoClear=l,s.background=u,d&&m&&(d.scissor.copy(m),d.scissorTest=p??!1,o.setRenderTarget(d))}return g}get stats(){const e=[...this.activePageIds].map(r=>this.pages.get(r));return{pages:e.length,cachedSamplePages:this.cache.count,cacheBytes:this.cache.bytes,scratchBytes:this.reservedBytes,hits:this.cache.hits,misses:this.cache.misses,depthRenders:this.depthRenders,colorPasses:this.colorPasses,limitedPages:e.filter(r=>r.limited).length,dimensions:e.map(r=>`${r.width}×${r.height}`)}}clearCache(){this.cache.clear();for(const e of this.pages.values())e.contentRevision+=1}updateActiveVariants(){this.cache.setActiveVariants(new Set([...this.activePageIds].flatMap(e=>[...new Set([1,this.activeSamples])].map(r=>JSON.stringify([e,this.pages.get(e).projectionKey,r])))))}get pageLevels(){return[...this.activePageIds].map(e=>{const r=this.pages.get(e);return{id:e,level:Math.max(0,Math.round(Math.log2(this.maxMapSize/Math.max(r.width,r.height)))),width:r.width,height:r.height}})}dispose(){var e;if(!this.disposed){this.disposed=!0,this.cache.clear(),this.streamedTarget&&At(this.streamedTarget),this.streamedTarget=null,(e=this.prewarmSink)==null||e.dispose(),this.prewarmSink=null,this.clearPrewarmView(),this.scratchBytes=0;for(const r of this.pages.values())r.controller.dispose();this.pages.clear(),this.activePageIds.clear()}}}const up=async({pages:t,signal:e,prepare:r,render:n,yieldToInput:i})=>{let a=0,o=0,s=0,c=!1;try{for(const l of t){if(e.aborted)break;if(l.cachedSamples>=l.samples){a+=1;continue}if(!l.canPrewarm){c=!0;continue}if(await i(e),e.aborted)break;const u=await r(l,e);try{if(e.aborted)break;if(!u.covered||!u.isCurrent()){o+=1;continue}const d=Math.min(l.samples,l.sampleBudget);d<l.samples&&(c=!0);for(let m=l.cachedSamples;m<d&&(await i(e),!(e.aborted||!u.isCurrent()));m+=1){const p=n(l.id,u.group,e);if(s+=p.rendered,p.complete){a+=1;break}if(p.budgetLimited){c=!0;break}if(p.aborted||!p.rendered)break}}finally{u.dispose()}}}catch(l){if(!e.aborted)throw l}return{offered:t.length,completed:a,skippedCoverage:o,renderedSamples:s,budgetLimited:c,aborted:e.aborted}},dp=t=>{const e=globalThis.scheduler;return e!=null&&e.postTask?e.postTask(()=>{},{priority:"background",delay:0,signal:t}):Promise.reject(new Error("Background scheduler unavailable"))},hp=({getRequest:t})=>{let e=!1,r=null,n=null,i=!1;const a=()=>{i=!1,n==null||n.abort()},o=()=>{if(!e){if(n){i=!0;return}try{const s=globalThis.scheduler;if(typeof(s==null?void 0:s.postTask)!="function")return;const c=t();if(!c||c.key===r)return;r=c.key;const l=new AbortController;n=l;let u=!1;const d=()=>{if(n!==l||u)return;n=null;const m=i;i=!1,m&&o()};try{s.postTask(async()=>{if(e||l.signal.aborted)return;const m=t();if(!(!m||m.key!==c.key)){u=!0;try{await m.run(l.signal)}finally{u=!1,d()}}},{priority:"background",delay:150,signal:l.signal}).then(d,d)}catch{d()}}catch{}}};return{onSettled:o,cancel:a,dispose(){e=!0,a()}}},Qc=(t,e,r)=>JSON.stringify([t.matrixWorldInverse.elements,t.projectionMatrix.elements,e,r]),mp=(t,e)=>{if(!Number.isFinite(e)||e<t.length*8)throw new RangeError("Capture budget must fit at least one scalar/depth pixel per page");const r=[...t].sort((i,a)=>i.id<a.id?-1:i.id>a.id?1:0).map(({id:i,plan:a,screenArea:o})=>({id:i,plan:a,width:a.width,height:a.height,weight:2**Math.floor(Math.log2(Math.max(1/65536,Math.min(1,o))))}));let n=r.reduce((i,a)=>i+a.width*a.height,0);for(;n*8>e;){let i;for(const o of r)o.width===1&&o.height===1||(!i||o.width*o.height/o.weight>i.width*i.height/i.weight)&&(i=o);if(!i)break;const a=i.width*i.height;i.width>=i.height&&i.width>1?i.width/=2:i.height/=2,n-=a-i.width*i.height}return new Map(r.map(({id:i,plan:a,width:o,height:s})=>[i,o===a.width&&s===a.height?a:{...a,width:o,height:s,limited:!0,key:Qc(a.camera,o,s)}]))},fp=(t,e,r)=>{const{groundTexelTargetMeters:n,maximumDimension:i,maximumPixels:a}=r;if(t.isEmpty()||![...t.min.toArray(),...t.max.toArray(),...e.toArray()].every(Number.isFinite)||!(n>0&&Number.isFinite(n))||!(i>=1&&Number.isFinite(i))||!(a>=1&&Number.isFinite(a)))throw new RangeError("Receiver capture requires finite bounds and positive allocation limits");const o=t.getCenter(new x),s=t.getSize(new x).length()*.5,c=Math.max(.001,s*.001),l=new ws;l.quaternion.copy(e).normalize(),l.position.copy(o).add(new x(0,0,s+c+1).applyQuaternion(l.quaternion)),l.updateMatrixWorld(!0);const u=new Be().setFromPoints(Gr(t).map(S=>S.applyMatrix4(l.matrixWorldInverse)));l.left=u.min.x-c,l.right=u.max.x+c,l.bottom=u.min.y-c,l.top=u.max.y+c,l.near=Math.max(.001,-u.max.z-c),l.far=Math.max(l.near+.001,-u.min.z+c),l.updateProjectionMatrix();const d=S=>2**Math.ceil(Math.log2(Math.max(1,S/n))),m=d(l.right-l.left),p=d(l.top-l.bottom),g=2**Math.floor(Math.log2(i));let f=Math.min(m,g),v=Math.min(p,g);for(;f*v>a;)f>=v&&f>1?f/=2:v/=2;return{camera:l,width:f,height:v,limited:f<m||v<p,key:Qc(l,f,v)}},pp=t=>new Hl().setFromRotationMatrix(new re().extractRotation(t.matrixWorld)),On={namespace:"shadow-corridor-visibility",schema:"visibility-depth-world-basis-v1",maximumPayloadBytes:32*1024**2,maximumRecordBytes:33*1024**2,maximumIdentityCharacters:65536},hn={read:"read",write:"write",writePacked:"write-packed"},$e=t=>{if(!t||!Number.isInteger(t.samples)||t.samples<1||t.samples>4096)return null;const e=[t.source,t.dateTime,t.corridor,t.resolution,t.geometryFingerprint];return e.some(r=>typeof r!="string"||r.length===0)||e.reduce((r,n)=>r+n.length,0)>On.maximumIdentityCharacters?null:JSON.stringify([On.schema,...e,t.samples])},Wi=(t,e)=>Array.isArray(t)&&t.length===e&&t.every(Number.isFinite),Jc=t=>{if(!t||typeof t!="object")return!1;const e=t,r=e.width*e.height;return Number.isSafeInteger(e.width)&&e.width>0&&Number.isSafeInteger(e.height)&&e.height>0&&Number.isSafeInteger(r)&&r*8<=On.maximumPayloadBytes&&Wi(e.captureMatrix,16)&&Wi(e.worldBasis,16)&&Wi(e.crop,4)&&e.crop[0]>=0&&e.crop[1]>=0&&e.crop[2]>0&&e.crop[3]>0&&e.crop[0]+e.crop[2]<=1.000001&&e.crop[1]+e.crop[3]<=1.000001},To=t=>{if(!Jc(t))return!1;const e=t,r=e.width*e.height;return e.visibility instanceof Float32Array&&e.visibility.length===r&&e.depth instanceof Float32Array&&e.depth.length===r},gp=t=>{if(!Jc(t))return!1;const e=t;return e.rgba instanceof Float32Array&&e.rgba.length===e.width*e.height*4},xr=64,ps=256*1024**2,Vi=ps,vp=128*1024**2,_o=8,xo=32*1024**2,Sp=4,Er=t=>{var e;t.target?((e=t.target.depthTexture)==null||e.dispose(),t.target.dispose()):(t.visibility.dispose(),t.depth.dispose())},yp=(t,e)=>t.elements.every((r,n)=>Number.isFinite(r)&&Math.abs(r-e.elements[n])<=1e-10*Math.max(1,Math.abs(r)));class el{constructor(e){this.renderer=e,this.copyQuad.frustumCulled=!1,this.copyScene.add(this.copyQuad)}captures=new Map;visiblePageIds=new Set;samples=0;replayCount=0;matchingPages=0;persistence;persistenceGeneration=0;disposed=!1;restoreAttempts=new Set;pendingRestores=new Map;restoreRequests=new Map;pendingWrites=new Map;persistenceOffers=new WeakMap;persistenceAttempted=new WeakSet;persistenceTimer=null;readbackBusy=!1;readbackBytes=0;packMaterial=new nr({uniforms:{visibility:{value:null},depth:{value:null}},vertexShader:"varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D visibility; uniform sampler2D depth; varying vec2 uvCopy; void main() { gl_FragColor = vec4(texture2D(visibility, uvCopy).r, texture2D(depth, uvCopy).r, 0.0, 1.0); }",depthTest:!1,depthWrite:!1,blending:gn,toneMapped:!1});materials=new Map;unsupportedMaterials=new WeakSet;captureSupported=!0;contentRevision=0;get revision(){return this.contentRevision}get supportsCapture(){return this.captureSupported}copyScene=new Dr;copyCamera=new Ln;copyMaterial=new nr({uniforms:{source:{value:null},crop:{value:new se}},vertexShader:"varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:"uniform sampler2D source; uniform vec4 crop; varying vec2 uvCopy; void main() { gl_FragColor = vec4(texture2D(source, crop.xy + uvCopy * crop.zw).r, 0.0, 0.0, 1.0); }",depthTest:!1,depthWrite:!1,blending:gn,toneMapped:!1});copyQuad=new Fr(new Ss(2,2),this.copyMaterial);downsampleMaterial=new nr({uniforms:{source:{value:null},depth:{value:null},texel:{value:new Ct}},vertexShader:"varying vec2 uvCopy; void main() { uvCopy = position.xy * 0.5 + 0.5; gl_Position = vec4(position.xy, 0.0, 1.0); }",fragmentShader:`uniform sampler2D source; uniform sampler2D depth;
      uniform vec2 texel; varying vec2 uvCopy;
      void main() {
        vec2 d = texel * 0.25;
        float visibility = (texture2D(source, uvCopy + d).r
          + texture2D(source, uvCopy - d).r
          + texture2D(source, uvCopy + vec2(d.x, -d.y)).r
          + texture2D(source, uvCopy + vec2(-d.x, d.y)).r) * 0.25;
        gl_FragColor = vec4(visibility, 0.0, 0.0, 1.0);
        gl_FragDepth = texture2D(depth, uvCopy).r;
      }`,depthTest:!0,depthFunc:Xo,depthWrite:!0,blending:gn,toneMapped:!1});uniforms={carmaCaptureVisibility:{value:!1},carmaRetainedEnabled:{value:!1},carmaRetainedColor:{value:null},carmaRetainedDepth:{value:null},carmaRetainedMatrix:{value:new re},carmaRetainedCrop:{value:new se(0,0,1,1)},carmaRetainedCount:{value:0},carmaRetainedBounds:{value:Array.from({length:xr},()=>new se)}};get memoryBytes(){return[...this.captures.values()].reduce((e,r)=>e+r.bytes,this.readbackBytes)}getCapturedSize(e){const r=this.captures.get(e);return r?{width:r.width,height:r.height,samples:r.samples}:null}get stats(){return{pages:this.captures.size,samples:this.samples,matchingPages:this.matchingPages,replays:this.replayCount,bytes:this.memoryBytes}}beginFrame(e=[]){this.matchingPages=0,this.visiblePageIds=new Set(e.map(r=>r.id)),this.schedulePersistence()}has(e,r){var i;const n=this.captures.get(e.id);if(!this.canReplay(e)||(n==null?void 0:n.casterRevision)!==e.casterRevision)return!1;if(n&&n.samples>1&&n.samples>=r&&e.captureSize&&e.presentationKey&&n.crop.x===0&&n.crop.y===0&&n.crop.z===1&&n.crop.w===1)return n.width>=e.captureSize.width&&n.height>=e.captureSize.height;if(n!=null&&n.restored){const a=this.restoreRequests.get(e.id),o=(i=this.persistence)==null?void 0:i.identity(e,r);if(e.ready===!1||!(a!=null&&a.expected)||!o||$e(o)!==n.persistentKey||!yp(n.matrix,a.expected))return!1;const s=e.screenBounds,c=n.crop;if(c.x>s.x+1e-6||c.y>s.y+1e-6||c.x+c.z<s.x+s.z-1e-6||c.y+c.w<s.y+s.w-1e-6)return!1}return(n==null?void 0:n.revision)===(e.contentKey??e.revision)&&n.samples===r}hasAtLeast(e,r){const n=this.captures.get(e.id);return!!(n&&n.samples>=r&&this.has(e,n.samples))}downsample(e,r,n){var v;if(!Number.isInteger(r)||!Number.isInteger(n)||r<1||n<1)return!1;const i=this.captures.get(e.id);if(!i||!this.canReplay(e))return!1;const a=Math.max(r,Math.ceil(i.width/2)),o=Math.max(n,Math.ceil(i.height/2));if(a>i.width||o>i.height||a*o>=i.width*i.height)return!1;const s=new Ke(a,o,{type:_t,format:tr,minFilter:Pe,magFilter:Pe,depthTexture:new sr(a,o,Ut),samples:0}),c=this.renderer,l=c.getRenderTarget(),u=c.getActiveCubeFace(),d=c.getActiveMipmapLevel(),m=c.getViewport(new se),p=c.getScissor(new se),g=c.getScissorTest(),f=c.autoClear;try{c.initRenderTarget(s),this.downsampleMaterial.uniforms.source.value=i.visibility,this.downsampleMaterial.uniforms.depth.value=i.depth,this.downsampleMaterial.uniforms.texel.value.set(1/a,1/o),this.copyQuad.material=this.downsampleMaterial,c.autoClear=!1,c.setRenderTarget(s),c.setViewport(new se(0,0,a,o)),c.setScissorTest(!1),c.render(this.copyScene,this.copyCamera)}catch(S){throw(v=s.depthTexture)==null||v.dispose(),s.dispose(),S}finally{this.copyQuad.material=this.copyMaterial,c.setRenderTarget(l,u,d),c.setViewport(m),c.setScissor(p),c.setScissorTest(g),c.autoClear=f}return this.captures.set(e.id,{...i,target:s,visibility:s.texture,depth:s.depthTexture,width:a,height:o,bytes:a*o*8}),this.pendingWrites.delete(e.id),Er(i),this.contentRevision+=1,!0}isRestorePending(e,r){var a;const n=this.pendingRestores.get(e.id);if(!n||n.samples!==r)return!1;const i=(a=this.persistence)==null?void 0:a.identity(e,r);return!!(i&&$e(i)===n.key)}setPersistence(e){this.persistence!==e&&(this.cancelPendingPersistence(),this.persistence=e)}cancelPendingPersistence(){var e;(e=this.persistence)==null||e.cache.cancelPending(),this.persistenceGeneration+=1,this.restoreAttempts.clear(),this.pendingRestores.clear(),this.restoreRequests.clear(),this.pendingWrites.clear(),this.persistenceOffers=new WeakMap,this.persistenceAttempted=new WeakSet,this.persistenceTimer!==null&&clearTimeout(this.persistenceTimer),this.persistenceTimer=null}beginSolarTransition(){this.cancelPendingPersistence()}canPresent(e){return this.canReplay(e)}prepareRestore(e,r,n){if(this.disposed)return;if(this.restoreRequests.set(e.id,{page:e,samples:r,expected:n==null?void 0:n.clone()}),this.restoreRequests.size>xr*2){for(const l of this.restoreRequests.keys())if(l!==e.id&&!this.visiblePageIds.has(l)){this.restoreRequests.delete(l);break}}const i=this.persistence;if(!(i!=null&&i.cache.enabled)||i.cache.busy||e.ready===!1||this.hasAtLeast(e,r))return;const a=i.identity(e,r),o=a&&$e(a);if(!a||!o||this.restoreAttempts.has(o))return;this.restoreAttempts.add(o),this.restoreAttempts.size>xr*4&&this.restoreAttempts.delete(this.restoreAttempts.values().next().value);const s=this.persistenceGeneration,c=this.captures.get(e.id);this.pendingRestores.set(e.id,{key:o,samples:r}),i.cache.read(a).then(l=>{const u=this.restoreRequests.get(e.id),d=u&&i.identity(u.page,r);if(!l||this.disposed||this.persistenceGeneration!==s||this.persistence!==i||!u||u.page.ready===!1||!d||$e(d)!==o||this.captures.get(e.id)!==c)return;const m=new re().fromArray(l.worldBasis),p=i.worldBasis();if(!m.elements.every(Number.isFinite)||m.determinant()===0||!p.elements.every(Number.isFinite)||p.determinant()===0)return;const g=new re().fromArray(l.captureMatrix).multiply(m.invert()).multiply(p),f=[...new Set([l.visibility.buffer,l.depth.buffer])].reduce((M,D)=>M+D.byteLength,0),v=l.width*l.height*_o+f;if(!this.admit(e.id,v))return;const S=new Tn(l.visibility,l.width,l.height,tr,_t),_=new Tn(l.depth,l.width,l.height,tr,_t);for(const M of[S,_])M.minFilter=Pe,M.magFilter=Pe,M.generateMipmaps=!1,M.needsUpdate=!0;c&&Er(c),this.captures.delete(e.id),this.captures.set(e.id,{target:null,visibility:S,depth:_,width:l.width,height:l.height,bytes:v,restored:!0,persistentKey:o,persistentIdentity:l.identity,revision:u.page.contentKey??u.page.revision,casterRevision:u.page.casterRevision,presentationKey:u.page.presentationKey??u.page.contentKey??u.page.revision,samples:l.identity.samples,matrix:g,crop:new se().fromArray(l.crop)}),this.samples=l.identity.samples,this.contentRevision+=1}).catch(()=>{}).finally(()=>{var l,u;!this.disposed&&s===this.persistenceGeneration&&(((l=this.pendingRestores.get(e.id))==null?void 0:l.key)===o&&this.pendingRestores.delete(e.id),(u=i.requestRepaint)==null||u.call(i),this.schedulePersistence())})}admit(e,r,n=!1){var o;const i=n?Math.min(((o=this.captures.get(e))==null?void 0:o.bytes)??0,vp):0,a=Vi+i;for(const[s,c]of this.captures){if(r+this.memoryBytes<=a)break;s===e||this.visiblePageIds.has(s)||(Er(c),this.captures.delete(s),this.contentRevision+=1,this.pendingWrites.delete(s))}return r+this.memoryBytes<=a}publish(e,r,n,i,a){var b;if(!this.captureSupported)return!1;const o=i.screenBounds,s=Math.max(0,Math.floor(o.x*e.width)),c=Math.max(0,Math.floor(o.y*e.height)),l=Math.min(e.width,Math.ceil((o.x+o.z)*e.width)),u=Math.min(e.height,Math.ceil((o.y+o.w)*e.height)),d=l-s,m=u-c,p=d*m*_o;if(d<=0||m<=0||p>Vi||!r.depthTexture||!this.admit(i.id,p,!0))return!1;const g=this.renderer,f=g.getRenderTarget(),v=g.getActiveCubeFace(),S=g.getActiveMipmapLevel(),_=g.getViewport(new se),M=g.getScissor(new se),D=g.getScissorTest(),C=g.autoClear,R=new Ke(d,m,{type:_t,format:tr,minFilter:Pe,magFilter:Pe,depthTexture:new sr(d,m,Ut),samples:0});try{g.initRenderTarget(R);const P=new Ul(new Ct(s,c),new Ct(l,u));this.copyMaterial.uniforms.source.value=e.texture,this.copyMaterial.uniforms.crop.value.set(s/e.width,c/e.height,d/e.width,m/e.height),g.autoClear=!1,g.setRenderTarget(R),g.setViewport(new se(0,0,d,m)),g.setScissorTest(!1),g.render(this.copyScene,this.copyCamera),g.copyTextureToTexture(r.depthTexture,R.depthTexture,P)}catch(P){throw(b=R.depthTexture)==null||b.dispose(),R.dispose(),P}finally{g.setRenderTarget(f,v,S),g.setViewport(_),g.setScissor(M),g.setScissorTest(D),g.autoClear=C}const I=this.captures.get(i.id);I&&Er(I),this.samples=a,this.captures.delete(i.id);const F={target:R,visibility:R.texture,depth:R.depthTexture,width:d,height:m,bytes:p,restored:!1,revision:i.contentKey??i.revision,casterRevision:i.casterRevision,samples:a,presentationKey:i.presentationKey??i.contentKey??i.revision,matrix:new re().multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),crop:new se(s/e.width,c/e.height,d/e.width,m/e.height)};return this.captures.set(i.id,F),this.contentRevision+=1,this.queuePersistence(i,F),!0}queuePersistence(e,r){const n=this.persistence;if(!(n!=null&&n.cache.enabled)||e.ready===!1||this.disposed)return;const i=n.identity(e,r.samples),a=i&&$e(i),o=n.worldBasis();!i||i.samples!==r.samples||!a||!o.elements.every(Number.isFinite)||o.determinant()===0||r.width*r.height*16>xo||(this.pendingWrites.delete(e.id),this.persistenceOffers.set(r,{page:e,capture:r,identity:i,key:a,worldBasis:[...o.elements]}),this.schedulePersistence())}schedulePersistence(){var e;if(!(this.disposed||this.persistenceTimer!==null||this.readbackBusy||!((e=this.persistence)!=null&&e.cache.enabled)||this.persistence.cache.busy)){for(const[r,n]of this.pendingWrites)this.captures.get(r)!==n.capture&&this.pendingWrites.delete(r);for(const r of[!0,!1])for(const[n,i]of this.captures){if(this.pendingWrites.size>=Sp)break;const a=this.persistenceOffers.get(i);this.visiblePageIds.has(n)===r&&a&&!this.persistenceAttempted.has(i)&&!this.pendingWrites.has(n)&&this.pendingWrites.set(n,a)}this.pendingWrites.size!==0&&(this.persistenceTimer=setTimeout(()=>{this.persistenceTimer=null,this.persistNextCapture()},0))}}persistNextCapture(){var g,f,v;const e=this.persistence;if(this.disposed||this.readbackBusy||!(e!=null&&e.cache.enabled)||e.cache.busy||typeof this.renderer.readRenderTargetPixelsAsync!="function")return;const r=[...this.pendingWrites.entries()].find(([S,_])=>this.captures.get(S)===_.capture);if(!r){this.pendingWrites.clear();return}const[n,i]=r,a=((g=this.restoreRequests.get(n))==null?void 0:g.page)??i.page,o=e.identity(a,i.capture.samples);if(a.ready===!1||!o||$e(o)!==i.key){this.pendingWrites.delete(n),this.persistenceAttempted.add(i.capture),this.schedulePersistence();return}const{capture:s}=i,c=s.width*s.height*16;if(c>xo||this.memoryBytes+c*2>Vi){this.pendingWrites.delete(n),this.persistenceAttempted.add(s),this.schedulePersistence();return}const l=this.persistenceGeneration,u={target:null,pixels:null,reading:null},d=()=>{const S=this.renderer,_=S.getRenderTarget(),M=S.getActiveCubeFace(),D=S.getActiveMipmapLevel(),C=S.getViewport(new se),R=S.getScissor(new se),I=S.getScissorTest(),F=S.autoClear,b=this.copyQuad.material;try{u.target=new Ke(s.width,s.height,{format:Pr,type:_t,depthBuffer:!1,minFilter:Pe,magFilter:Pe}),S.initRenderTarget(u.target),u.pixels=new Float32Array(s.width*s.height*4),this.packMaterial.uniforms.visibility.value=s.visibility,this.packMaterial.uniforms.depth.value=s.depth,this.copyQuad.material=this.packMaterial,S.autoClear=!1,S.setRenderTarget(u.target),S.setViewport(new se(0,0,s.width,s.height)),S.setScissorTest(!1),S.render(this.copyScene,this.copyCamera),u.reading=S.readRenderTargetPixelsAsync(u.target,0,0,s.width,s.height,u.pixels)}finally{this.copyQuad.material=b,S.setRenderTarget(_,M,D),S.setViewport(C),S.setScissor(R),S.setScissorTest(I),S.autoClear=F}};try{if(e.runIdleRender){if(!e.runIdleRender(d)&&!u.target)return}else d()}catch{(f=u.target)==null||f.dispose(),this.pendingWrites.delete(n),this.persistenceAttempted.add(s),this.schedulePersistence();return}if(!u.reading||!u.target||!u.pixels){(v=u.target)==null||v.dispose();return}const m=u.target,p=u.pixels;this.pendingWrites.delete(n),this.persistenceAttempted.add(s),this.readbackBusy=!0,this.readbackBytes=c*2,u.reading.then(async()=>{var M;const S=((M=this.restoreRequests.get(n))==null?void 0:M.page)??i.page,_=e.identity(S,s.samples);this.disposed||l!==this.persistenceGeneration||this.persistence!==e||S.ready===!1||!_||$e(_)!==i.key||await e.cache.writePacked(i.identity,{width:s.width,height:s.height,rgba:p,captureMatrix:[...s.matrix.elements],crop:s.crop.toArray(),worldBasis:i.worldBasis})}).catch(()=>{}).finally(()=>{var S;m.dispose(),this.readbackBusy=!1,this.readbackBytes=0,this.disposed||((S=e.requestRepaint)==null||S.call(e),this.schedulePersistence())})}canReplay(e){var n;const r=this.captures.get(e.id);if(!r||r.presentationKey!==(e.presentationKey??e.contentKey??e.revision))return!1;if(r.restored){const i=(n=this.persistence)==null?void 0:n.identity(e,r.samples),a=r.persistentIdentity;if(e.captureSize&&a)return!!(i&&i.source===a.source&&i.dateTime===a.dateTime&&i.corridor===a.corridor&&i.geometryFingerprint===a.geometryFingerprint&&i.samples===a.samples);if(!i||$e(i)!==r.persistentKey)return!1}return!0}activate(e){const r=this.captures.get(e.id);this.captures.delete(e.id),this.captures.set(e.id,r),this.uniforms.carmaRetainedMatrix.value.copy(r.matrix),this.uniforms.carmaRetainedCrop.value.copy(r.crop),this.uniforms.carmaRetainedColor.value=r.visibility,this.uniforms.carmaRetainedDepth.value=r.depth,this.matchingPages+=1,this.replayCount+=1,this.uniforms.carmaRetainedCount.value=1;const n=e.receiverBounds;this.uniforms.carmaRetainedBounds.value[0].set(n.min.x,n.min.z,n.max.x,n.max.z),this.uniforms.carmaRetainedEnabled.value=!0}renderNative(e,r,n){if(r.length===0)return n(),new Set;this.configureScene(e);const i=new Map(r.filter(u=>u.receiverObjectId!==void 0&&this.canPresent(u)).map(u=>[u.receiverObjectId,u])),a=[],o=new Map;e.traverseVisible(u=>{const d=u;if(!d.isMesh)return;let m;for(let p=d;p&&(m=i.get(p.id),!m);p=p.parent);a.push({mesh:d,page:m});for(const p of Array.isArray(d.material)?d.material:[d.material]){let g=o.get(p);g||o.set(p,g=new Set),g.add(m==null?void 0:m.id)}});const s=new Set;for(const u of o.values())if(!(u.size<2))for(const d of u)d!==void 0&&s.add(d);const c=new Set,l=[];for(const{mesh:u,page:d}of a){const m=u.onBeforeRender,p=d!==void 0&&!s.has(d.id);u.onBeforeRender=(...g)=>{m.call(u,...g),this.uniforms.carmaRetainedEnabled.value=!1,p&&this.activate(d)},p&&c.add(d.id),l.push(()=>{u.onBeforeRender=m})}this.uniforms.carmaRetainedEnabled.value=!1;try{return n(),c}finally{this.uniforms.carmaRetainedEnabled.value=!1;for(const u of l)u()}}render(e,r,n,i){if(!this.canPresent(r))return i();this.configureScene(e),this.activate(r);try{return i()}finally{this.uniforms.carmaRetainedEnabled.value=!1}}capture(e,r){this.captureSupported=!0,this.configureScene(e),this.uniforms.carmaCaptureVisibility.value=!0;try{return r()}finally{this.uniforms.carmaCaptureVisibility.value=!1}}configureScene(e){e.traverseVisible(r=>{const n=r;if(!(!n.isMesh||!n.receiveShadow)){if(n.isInstancedMesh||n.isSkinnedMesh){this.captureSupported=!1;return}for(const i of Array.isArray(n.material)?n.material:[n.material]){if(this.unsupportedMaterials.has(i)&&(this.captureSupported=!1),!(i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial)||i.transparent){this.captureSupported=!1;continue}this.materials.has(i)||this.configure(i)}}})}configure(e){const r=e.onBeforeCompile,n=e.customProgramCacheKey,i=this.uniforms,a=(l,u)=>{r.call(e,l,u);const d=/getShadow\( directionalShadowMap\[ i \][^;]+?\)/;if(!l.vertexShader.includes("#include <common>")||!l.vertexShader.includes("#include <project_vertex>")||!l.fragmentShader.includes("#include <common>")||!l.fragmentShader.includes("#include <lights_fragment_begin>")||!l.fragmentShader.includes("#include <dithering_fragment>")||!d.test(Ji.lights_fragment_begin)){this.unsupportedMaterials.add(e),this.captureSupported=!1;return}this.unsupportedMaterials.delete(e),Object.assign(l.uniforms,i),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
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
uniform vec4 carmaRetainedBounds[${xr}];
varying vec4 vCarmaRetainedClip;
varying vec2 vCarmaRetainedWorld;
float carmaRetainedCoverage(float fallbackCoverage) {
  vec3 ndc = vCarmaRetainedClip.xyz / vCarmaRetainedClip.w;
  vec2 uv = ndc.xy * 0.5 + 0.5;
  uv = (uv - carmaRetainedCrop.xy) / carmaRetainedCrop.zw;
  if (!carmaRetainedEnabled || carmaCaptureVisibility || vCarmaRetainedClip.w <= 0.0) return fallbackCoverage;
  bool owned = false;
  for (int i = 0; i < ${xr}; i++) {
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
`);const m=Ji.lights_fragment_begin.replace(d,p=>`(carmaCapturedCoverage = ${p}, carmaRetainedCoverage(carmaCapturedCoverage))`);l.fragmentShader=l.fragmentShader.replace("#include <lights_fragment_begin>",`float carmaCapturedCoverage = 1.0;
${m}`).replace("#include <dithering_fragment>",`#include <dithering_fragment>
if (carmaCaptureVisibility) gl_FragColor.rgb = vec3(carmaCapturedCoverage);`)},o=()=>`${n.call(e)}|retained-corridor-visibility-v4`;e.onBeforeCompile=a,e.customProgramCacheKey=o,e.needsUpdate=!0;const s=()=>{e.onBeforeCompile===a&&(e.onBeforeCompile=r),e.customProgramCacheKey===o&&(e.customProgramCacheKey=n),e.removeEventListener("dispose",c),e.needsUpdate=!0},c=()=>{s(),this.materials.delete(e)};e.addEventListener("dispose",c),this.materials.set(e,s)}dispose(){this.disposed=!0,this.setPersistence(void 0);for(const e of this.captures.values())Er(e);this.captures.clear(),this.uniforms.carmaRetainedEnabled.value=!1,this.uniforms.carmaRetainedColor.value=null,this.uniforms.carmaRetainedDepth.value=null,this.copyQuad.geometry.dispose(),this.copyMaterial.dispose(),this.downsampleMaterial.dispose(),this.packMaterial.dispose();for(const e of this.materials.values())e();this.materials.clear()}}const Ht=64,Sn=512*1024**2,et={inactive:"inactive",dimensions:"dimensions",budget:"budget",msaa:"msaa",format:"format",receivers:"receivers",pages:"pages",renderer:"renderer",disposed:"disposed"},Eo=`
  out vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`,wp=`
  layout(location = 0) out highp vec4 outColor;
  in vec2 vUv;
  uniform sampler2D tPrevious;
  uniform sampler2D tReference;
  uniform sampler2D tReferenceDepth;
  uniform sampler2D tSample;
  uniform sampler2D tSampleDepth;
  uniform mat4 uInverseViewProjection;
  uniform vec4 uBounds[${Ht}];
  uniform int uBoundsCount;
  uniform bool uRefresh;
  uniform bool uResetAll;
  uniform float uWeights[${Ht}];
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
    for (int i = 0; i < ${Ht}; i++) {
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
`,Tp=`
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
`;class _p{constructor(e,r){this.renderer=e,this.ownsPresentation=r===void 0,this.presentation=r??new el(e),this.quad.frustumCulled=!1,this.fullscreenScene.add(this.quad)}fullscreenScene=new Dr;fullscreenCamera=new ws(-1,1,1,-1,0,1);blendMaterial=new nr({glslVersion:Nr,vertexShader:Eo,fragmentShader:wp,uniforms:{tPrevious:{value:null},tReference:{value:null},tReferenceDepth:{value:null},tSample:{value:null},tSampleDepth:{value:null},uInverseViewProjection:{value:new re},uBounds:{value:Array.from({length:Ht},()=>new se)},uBoundsCount:{value:0},uRefresh:{value:!1},uResetAll:{value:!1},uWeights:{value:new Float32Array(Ht).fill(1)}},depthTest:!1,depthWrite:!1,blending:gn});compositeMaterial=new nr({glslVersion:Nr,vertexShader:Eo,fragmentShader:Tp,uniforms:{tColor:{value:null},tDepth:{value:null},uOutputDither:{value:!1}},dithering:!0,transparent:!0,blending:ko,depthTest:!0,depthFunc:Xo,depthWrite:!0});quad=new Fr(new Ss(2,2),this.blendMaterial);referenceTarget=null;sampleTarget=null;readTarget=null;writeTarget=null;pages=new Map;stateKey="";targetKey="";cursor=0;totalSamples=1;broken=!1;disposed=!1;allocatedBytes=0;lastFallbackReason=null;presentation;publishedStateKeys=new Map;publicationRetryMs=250;ownsPresentation;get pageProgress(){return[...this.pages].map(([e,r])=>({id:e,samples:r.samples,totalSamples:this.totalSamples,ready:r.page.ready!==!1,published:this.publishedStateKeys.get(e)===JSON.stringify([this.stateKey,r.page.revision])}))}get memoryBytes(){return this.allocatedBytes+this.presentation.memoryBytes}get fallbackReason(){return this.lastFallbackReason}render(e,r,n){var F,b;if(this.disposed)return this.fallback(et.disposed);if(this.broken)return this.fallback(et.renderer);if(!n.active)return this.stateKey="",this.lastFallbackReason=et.inactive,null;const{width:i,height:a,samples:o}=n,s=xs((F=n.options)==null?void 0:F.format),c=((b=n.options)==null?void 0:b.msaaSamples)??Zo.msaaSamples,l=i*a,u=n.visibilityOnly?tr:Pr,d=n.visibilityOnly?1:4,m=l*(2*(s.bytesPerPixel*d/4+4)+2*s.accumulationBytesPerPixel*d/4);if(!Number.isInteger(i)||i<1||!Number.isInteger(a)||a<1||!Number.isInteger(o)||o<1||i>this.renderer.capabilities.maxTextureSize||a>this.renderer.capabilities.maxTextureSize)return this.fallback(et.dimensions);if(n.maxRenderTargetPixels!==void 0&&(!(n.maxRenderTargetPixels>0)||l>n.maxRenderTargetPixels)||m+this.presentation.memoryBytes>Sn)return this.fallback(et.budget);if(s.format!==Pr)return this.fallback(et.format);if(c!==0)return this.fallback(et.msaa);if(!r.supportsOpaqueAccumulation)return this.fallback(et.receivers);const p=r.accumulationPages.map(P=>{var Y;return{...P,ready:P.ready!==!1&&(((Y=n.isPageReady)==null?void 0:Y.call(n,P.id))??!0)}});if(p.length===0||p.length>Ht)return this.fallback(et.pages);this.lastFallbackReason=null;const g=this.renderer,f=g.getRenderTarget(),v=g.getActiveCubeFace(),S=g.getActiveMipmapLevel(),_=g.getClearColor(new He),M=g.getClearAlpha(),D=g.autoClear,C=g.getViewport(new se),R=g.getScissor(new se),I=g.getScissorTest();try{g.autoClear=!1;const P=JSON.stringify([i,a,s.type,s.accumulationType,u]);if(this.targetKey!==P){this.releaseTargets();const U={type:s.type,format:u,minFilter:Pe,magFilter:Pe,depthBuffer:!0,samples:0};this.referenceTarget=new Ke(i,a,{...U,depthTexture:new sr(i,a,Ut)}),this.sampleTarget=new Ke(i,a,{...U,depthTexture:new sr(i,a,Ut)});const K={type:s.accumulationType,format:u,minFilter:Pe,magFilter:Pe,depthBuffer:!1};this.readTarget=new Ke(i,a,K),this.writeTarget=new Ke(i,a,K),this.targetKey=P,this.allocatedBytes=m}const Y=JSON.stringify([n.viewKey,n.visibilityOnly?0:n.styleEpoch,o,P]),V=this.stateKey!==Y,oe=new Set(p.map(({id:U})=>U)),O=[...this.pages.values()].filter(({page:U})=>!oe.has(U.id)).map(({page:U})=>U),k=[...V?p:p.filter(U=>{var N;const K=(N=this.pages.get(U.id))==null?void 0:N.page;return(K==null?void 0:K.revision)!==U.revision||(K==null?void 0:K.ready)===!1&&U.ready}),...O].flatMap(U=>[U.screenBounds,...this.pages.has(U.id)?[this.pages.get(U.id).page.screenBounds]:[]]),q=V?p:p.filter(U=>k.some(K=>this.overlaps(U.screenBounds,K)));this.blendMaterial.uniforms.uInverseViewProjection.value.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse).invert(),V&&(this.pages.clear(),this.cursor=0);for(const U of O)this.pages.delete(U.id);for(const U of q)this.publishedStateKeys.delete(U.id);q.length>0&&(this.publicationRetryMs=250),this.cursor%=Math.max(1,p.length);for(const U of p){const K=this.pages.get(U.id);K?K.page=U:this.pages.set(U.id,{page:U,samples:0})}if(this.totalSamples=o,q.length>0||O.length>0){this.clearTarget(this.referenceTarget),r.renderSample(e,0,o),this.blend(q,!0,V,q.map(()=>1));for(const U of q)this.pages.get(U.id).samples=1}else{const U=[...this.pages.values()],K=performance.now(),N=n.maxPagesPerFrame??4,H=Number.isFinite(N)?Math.min(Ht,Math.max(1,Math.floor(N))):4,he=n.maxFrameCpuMilliseconds??4,De=Number.isFinite(he)?Math.max(0,he):4;let Ne=0;do{const ae=[],Ee=this.cursor;for(let Se=0;Se<U.length;Se+=1){const j=(Ee+Se)%U.length,Q=U[j];if(!(Q.samples>=o||Q.page.ready===!1)){if(ae.length===0&&this.clearTarget(this.sampleTarget),!r.renderPageSample(e,Q.page.id,Q.samples,o))return this.fallback(et.pages);if(ae.push(Q),Ne+=1,this.cursor=(j+1)%U.length,Ne>=H||performance.now()-K>=De)break}}if(ae.length===0)break;this.blend(ae.map(({page:Se})=>Se),!1,!1,ae.map(Se=>1/(Se.samples+1)));for(const Se of ae)Se.samples+=1}while(Ne<H&&performance.now()-K<De)}this.stateKey=Y,g.setRenderTarget(f,v,S),g.setViewport(C),g.setScissor(R),g.setScissorTest(I),this.quad.material=this.compositeMaterial;const pe=[...this.pages.values()].every(U=>U.samples>=o);this.compositeMaterial.uniforms.tColor.value=pe?this.readTarget.texture:this.referenceTarget.texture,this.compositeMaterial.uniforms.tDepth.value=this.referenceTarget.depthTexture,this.compositeMaterial.uniforms.uOutputDither.value=f===null,n.visibilityOnly||g.render(this.fullscreenScene,this.fullscreenCamera);let ce=!1;for(const{page:U,samples:K}of this.pages.values()){if(U.ready===!1||K<o)continue;const N=JSON.stringify([Y,U.revision]);if(this.publishedStateKeys.get(U.id)!==N)try{this.presentation.publish(this.readTarget,this.referenceTarget,e,U,o)?this.publishedStateKeys.set(U.id,N):ce=!0}catch(H){ce=!0,console.error("[shadow-simulation] retaining previous corridor capture after copy failure",H)}}for(const U of this.publishedStateKeys.keys())oe.has(U)||this.publishedStateKeys.delete(U);const me=[...this.pages.values()].reduce((U,{page:K,samples:N})=>{const H=K.ready!==!1&&this.publishedStateKeys.get(K.id)===JSON.stringify([Y,K.revision]);return U+(H?o:Math.min(N,o-1))},0),we=ce?this.publicationRetryMs:void 0;return this.publicationRetryMs=ce?Math.min(4e3,this.publicationRetryMs*2):250,{progress:me/(this.pages.size*o),settled:me===this.pages.size*o,...we===void 0?{}:{retryAfterMs:we},needsRepaint:[...this.pages.values()].some(U=>U.samples<o&&U.page.ready!==!1)}}catch(P){return this.broken=!0,console.error("[shadow-simulation] corridor accumulation failed; using direct rendering",P),this.fallback(et.renderer)}finally{g.autoClear=D,g.setClearColor(_,M),g.setRenderTarget(f,v,S),g.setViewport(C),g.setScissor(R),g.setScissorTest(I)}}overlaps(e,r){return e.x<=r.x+r.z&&e.x+e.z>=r.x&&e.y<=r.y+r.w&&e.y+e.w>=r.y}clearTarget(e){this.renderer.setRenderTarget(e),this.renderer.setClearColor(0,0),this.renderer.clear(!0,!0,!1)}blend(e,r,n,i){const a=this.blendMaterial.uniforms;a.tPrevious.value=this.readTarget.texture,a.tReference.value=this.referenceTarget.texture,a.tReferenceDepth.value=this.referenceTarget.depthTexture,a.tSample.value=this.sampleTarget.texture,a.tSampleDepth.value=this.sampleTarget.depthTexture,a.uBoundsCount.value=e.length,e.forEach(({receiverBounds:s},c)=>a.uBounds.value[c].set(s.min.x,s.min.z,s.max.x,s.max.z)),a.uRefresh.value=r,a.uResetAll.value=n,a.uWeights.value.set(i),this.quad.material=this.blendMaterial,this.renderer.setRenderTarget(this.writeTarget),this.renderer.render(this.fullscreenScene,this.fullscreenCamera);const o=this.readTarget;this.readTarget=this.writeTarget,this.writeTarget=o}releaseTargets(){var e;for(const r of[this.referenceTarget,this.sampleTarget,this.readTarget,this.writeTarget])(e=r==null?void 0:r.depthTexture)==null||e.dispose(),r==null||r.dispose();this.referenceTarget=null,this.sampleTarget=null,this.readTarget=null,this.writeTarget=null,this.stateKey="",this.targetKey="",this.allocatedBytes=0,this.pages.clear()}releaseScratch(e=!1){e?(this.stateKey="",this.pages.clear()):this.releaseTargets(),this.publishedStateKeys.clear(),this.cursor=0}fallback(e){return this.lastFallbackReason=e,this.releaseTargets(),null}dispose(){this.disposed||(this.disposed=!0,this.releaseTargets(),this.ownsPresentation&&this.presentation.dispose(),this.quad.geometry.dispose(),this.blendMaterial.dispose(),this.compositeMaterial.dispose())}}const bo=2e4;let xp=0;var Uo;class Ep{enabled=kl((Uo=globalThis.location)==null?void 0:Uo.hostname);reportId=++xp;nextCorridorId=0;labels=new Map;pending=new Map;timer;context;observe(e,r){var a;if(!this.enabled)return;const n=performance.now();for(const{id:o}of e)this.labels.has(o)||this.labels.set(o,`C${this.reportId}.${++this.nextCorridorId}`);this.context={total:e.length,ready:e.filter(o=>o.ready).length,completed:e.filter(o=>o.published).length,samples:e.reduce((o,s)=>o+s.samples,0),activeId:r.activeId?this.labels.get(r.activeId):null,memoryBytes:r.memoryBytes,fallbackReason:r.fallbackReason,publicationRetries:(a=r.publicationRetries)==null?void 0:a.map(([o,s])=>({id:this.labels.get(o),attempts:s.attempts,retryInMs:Math.max(0,Math.round(s.retryAt-n))}))};const i=new Set(e.map(({id:o})=>o));for(const o of this.pending.keys())i.has(o)||this.pending.delete(o);for(const o of this.labels.keys())i.has(o)||this.labels.delete(o);for(const o of e){if(o.published){this.pending.delete(o.id);continue}const s=this.pending.get(o.id),c=!s||o.samples>s.progress.samples;this.pending.set(o.id,{progress:o,advancedAt:c?n:s.advancedAt,reported:c?!1:s.reported})}this.schedule()}pause(){clearTimeout(this.timer),this.timer=void 0,this.pending.clear()}schedule(){if(this.timer!==void 0)return;let e=1/0;for(const r of this.pending.values())r.reported||(e=Math.min(e,r.advancedAt+bo));Number.isFinite(e)&&(this.timer=setTimeout(()=>{var i;this.timer=void 0;const r=performance.now(),n=[];for(const a of this.pending.values())a.reported||r-a.advancedAt<bo||(a.reported=!0,n.push({...a.progress,id:this.labels.get(a.progress.id),file:(i=a.progress.id.match(/\/([^/"\\]+\.b3dm)/))==null?void 0:i[1],stalledMilliseconds:Math.round(r-a.advancedAt),waitingForReadiness:!a.progress.ready}));n.length>0&&console.warn("[shadow-simulation] corridors without progress for 20 seconds",JSON.stringify({corridors:n,scheduler:this.context})),this.schedule()},Math.max(0,e-performance.now())))}}class bp{constructor(e){this.renderer=e,this.presentation=new el(e),this.scratch=new _p(e,this.presentation)}presentation;scratch;captures=[];activeId=null;activeCapture=null;cursor=0;samples=1;disposed=!1;watchdog=new Ep;publicationRetries=new Map;restoreOpportunities=new Map;allocationKey="";allocations=new Map;plans=new Map;get memoryBytes(){return this.scratch.memoryBytes}get fallbackReason(){return this.presentation.supportsCapture?this.scratch.fallbackReason:"receivers"}get capturePages(){return this.captures.map(({page:e})=>e)}get pageProgress(){const e=this.scratch.pageProgress;return this.captures.map(({page:r,plan:n,ready:i})=>{const a=i&&this.presentation.has(r,this.samples),o=e.find(({id:s})=>s===r.id);return{id:r.id,samples:a?this.samples:(o==null?void 0:o.samples)??0,totalSamples:this.samples,ready:i,published:a,limited:n.limited,width:n.width,height:n.height}})}updateCaptures(e,r,n,i=!0){var g;const a=pp(e),o=xs((g=n.options)==null?void 0:g.format),s=2*(o.bytesPerPixel/4+4)+2*o.accumulationBytesPerPixel/4+8,c=Math.max(1,Math.floor(Math.min(n.maxRenderTargetPixels??n.width*n.height,Sn/2/s))),l=r.accumulationPages.map(f=>{const v=this.plans.get(f.id),S=(v==null?void 0:v.orientation)??a,_={groundTexelTargetMeters:f.groundTexelTargetMeters??1,maximumDimension:this.renderer.capabilities.maxTextureSize,maximumPixels:c},M=JSON.stringify([f.receiverBounds.min,f.receiverBounds.max,S.toArray(),_]),D=(v==null?void 0:v.inputs)===M?v.plan:fp(f.receiverBounds,S,_);return this.plans.set(f.id,{inputs:M,plan:D,orientation:S}),D.camera.layers.mask=e.layers.mask,{page:f,plan:D}}),u=l.find(({page:f})=>{var v;return this.activeId===f.id&&((v=this.activeCapture)==null?void 0:v.page.id)===f.id&&this.activeCapture.page.contentKey===JSON.stringify([f.contentKey??f.revision,this.activeCapture.plan.key])}),d=u?this.activeCapture.plan:null,m=JSON.stringify(l.map(({page:f,plan:v})=>[f.id,v.key,f.screenBounds.z*f.screenBounds.w]));if(m!==this.allocationKey){const f=new Map(mp(l.filter(({page:v})=>v.id!==(u==null?void 0:u.page.id)).map(({page:v,plan:S})=>({id:v.id,plan:S,screenArea:v.screenBounds.z*v.screenBounds.w})),ps-(d?d.width*d.height*8:0)));u&&d&&f.set(u.page.id,d),this.allocationKey=m,this.allocations=f}this.captures=l.map(({page:f,plan:v})=>{var D;const S=this.allocations.get(f.id)??v,_=JSON.stringify([f.contentKey??f.revision,S.key]),M=(!i||f.ready!==!1)&&(((D=n.isPageReady)==null?void 0:D.call(n,f.id))??!0);return{page:{...f,ready:M,captureKey:JSON.stringify([S.camera.quaternion.toArray(),S.width,S.height]),captureSize:{width:S.width,height:S.height},contentKey:_,revision:_,screenBounds:new se(0,0,1,1)},plan:S,ready:M}});const p=new Set(this.captures.map(({page:f})=>f.id));for(const f of this.plans.keys())p.has(f)||this.plans.delete(f);for(const[f,v]of this.publicationRetries){const S=this.captures.find(({page:_})=>_.id===f);(!S||S.page.contentKey!==v.contentKey)&&this.publicationRetries.delete(f)}this.presentation.beginFrame(this.capturePages);for(const{page:f,plan:v}of this.captures)this.presentation.prepareRestore(f,n.samples,new re().multiplyMatrices(v.camera.projectionMatrix,v.camera.matrixWorldInverse));n.active&&this.reportProgress()}reportProgress(){this.watchdog.enabled&&this.watchdog.observe(this.pageProgress,{activeId:this.activeId,memoryBytes:this.memoryBytes,fallbackReason:this.fallbackReason,publicationRetries:[...this.publicationRetries.entries()]})}yieldForRestore(e,r){if(!this.presentation.isRestorePending(e,r))return!1;const n=JSON.stringify([e.id,r]),i=e.contentKey??e.revision;if(this.restoreOpportunities.get(n)===i)return!1;if(this.restoreOpportunities.set(n,i),this.restoreOpportunities.size>1024){const a=this.restoreOpportunities.keys().next().value;a!==void 0&&this.restoreOpportunities.delete(a)}return!0}render(e,r,n){var m;if(this.disposed)return null;if(!n.active)return this.watchdog.pause(),null;if(this.samples=n.samples,this.updateCaptures(e,r,n),!this.presentation.supportsCapture)return this.scratch.releaseScratch(),this.activeId=null,null;const i=performance.now();let a,o=this.captures.find(({page:p})=>p.id===this.activeId);const s=o&&!o.ready&&this.captures.some(({page:p,ready:g})=>g&&p.id!==(o==null?void 0:o.page.id)&&!this.presentation.has(p,n.samples));if((!o||s||this.presentation.has(o.page,n.samples))&&(this.scratch.releaseScratch(!0),this.activeId=null,o=void 0),o){const p=this.publicationRetries.get(o.page.id);p&&p.retryAt>i&&(a=Math.ceil(p.retryAt-i))}if(!o&&this.captures.length>0)for(let p=0;p<this.captures.length;p+=1){const g=(this.cursor+p)%this.captures.length,f=this.captures[g];if(!f.ready||this.presentation.has(f.page,n.samples)||this.yieldForRestore(f.page,n.samples))continue;const v=this.publicationRetries.get(f.page.id);if(v&&v.retryAt>i){a=Math.min(a??1/0,Math.ceil(v.retryAt-i));continue}o=f,a=void 0,this.activeId=f.page.id,this.activeCapture=f,this.cursor=(g+1)%this.captures.length;break}let c=null;if(o!=null&&o.ready&&a===void 0){this.activeCapture=o;const{page:p,plan:g}=o,f=(v,S,_)=>r.renderPageSample(v,p.id,S,_,p.screenBounds);if(c=this.scratch.render(g.camera,{accumulationPages:[p],supportsOpaqueAccumulation:r.supportsOpaqueAccumulation,renderSample:f,renderPageSample:(v,S,_,M)=>f(v,_,M)},{...n,width:g.width,height:g.height,viewKey:g.key,visibilityOnly:!0,isPageReady:void 0,maxPagesPerFrame:n.maxPagesPerFrame??4}),c!=null&&c.settled)this.publicationRetries.delete(p.id),this.scratch.releaseScratch(!0),this.activeId=null;else if((c==null?void 0:c.retryAfterMs)!==void 0){const v=(((m=this.publicationRetries.get(p.id))==null?void 0:m.attempts)??0)+1;a=Math.max(250,c.retryAfterMs);const S=v>=3;S&&(a=Math.max(1e3,a)),this.publicationRetries.set(p.id,{contentKey:p.contentKey,attempts:S?0:v,retryAt:i+a}),S&&(this.scratch.releaseScratch(),this.activeId=null,this.captures.some(({page:_,ready:M})=>{var D;return M&&_.id!==p.id&&!this.presentation.has(_,n.samples)&&(((D=this.publicationRetries.get(_.id))==null?void 0:D.retryAt)??0)<=i})&&(a=void 0))}if(!c)return null}!this.activeId&&!this.captures.some(({page:p,ready:g})=>g&&!this.presentation.has(p,n.samples))&&this.scratch.releaseScratch();const l=this.pageProgress;this.reportProgress();const u=l.reduce((p,g)=>p+(g.published?n.samples:Math.min(g.samples,n.samples-1)),0),d=l.length*n.samples;return{progress:d>0?u/d:1,settled:d===u,needsRepaint:l.some(p=>p.ready&&!p.published)&&a===void 0,...a===void 0?{}:{retryAfterMs:a}}}renderHard(e,r,n){var R;if(this.disposed||!n.active)return{published:0,needsRepaint:!1};if(this.updateCaptures(e,r,{...n,samples:1},n.isPageReady===void 0),!r.supportsOpaqueAccumulation||!this.presentation.supportsCapture||!this.renderer.extensions.has("EXT_color_buffer_float"))return{published:0,needsRepaint:!1};const i=new Map(this.captures.map(({page:I})=>[I.id,this.presentation.getCapturedSize(I.id)])),a=this.captures.reduce((I,{page:F,plan:b})=>{const P=i.get(F.id);return I+Math.max(b.width*b.height,P?P.width*P.height:0)*8},0)>ps,o=({page:I,plan:F})=>{const b=i.get(I.id);return b?(b.width*b.height-F.width*F.height)*8:0},s=this.captures.filter(({page:I,plan:F,ready:b})=>{if(!b)return!1;const P=i.get(I.id);return this.presentation.hasAtLeast(I,1)&&(!a||!P||P.width*P.height<=F.width*F.height)?!1:!(P&&P.samples>1&&!a&&(P.width!==F.width||P.height!==F.height)&&this.presentation.canReplay(I))});a&&s.sort((I,F)=>o(F)-o(I));const c=s.find(({page:I})=>!this.yieldForRestore(I,1));if(!c)return{published:0,needsRepaint:s.length>0};const{page:l,plan:u}=c;if(a&&this.presentation.hasAtLeast(l,1)&&o(c)>0){const I=i.get(l.id),F=Math.max(u.width,Math.ceil(I.width/2))*Math.max(u.height,Math.ceil(I.height/2))*8;if(this.memoryBytes+F>Sn)return{published:0,needsRepaint:!1,retryAfterMs:1e3};try{const b=this.presentation.downsample(l,u.width,u.height);return{published:b?1:0,needsRepaint:b,...b?{}:{retryAfterMs:1e3}}}catch{return{published:0,needsRepaint:!1,retryAfterMs:1e3}}}if(this.memoryBytes+u.width*u.height*16>Sn)return{published:0,needsRepaint:!1,retryAfterMs:1e3};const d=this.renderer,m=d.getRenderTarget(),p=d.getActiveCubeFace(),g=d.getActiveMipmapLevel(),f=d.getViewport(new se),v=d.getScissor(new se),S=d.getScissorTest(),_=d.autoClear,M=d.getClearColor(new He),D=d.getClearAlpha(),C=new Ke(u.width,u.height,{type:_t,format:tr,minFilter:Pe,magFilter:Pe,samples:0,depthTexture:new sr(u.width,u.height,Ut)});try{d.initRenderTarget(C),d.autoClear=!1,d.setRenderTarget(C),d.setViewport(new se(0,0,u.width,u.height)),d.setScissorTest(!1),d.setClearColor(0,0),d.clear(!0,!0,!1);const F=r.renderPageSample(u.camera,l.id,0,1,l.screenBounds)&&this.presentation.publish(C,C,u.camera,l,1);return{published:F?1:0,needsRepaint:F&&s.length>1,...F?{}:{retryAfterMs:1e3}}}catch(I){return console.warn("[shadow-simulation] retaining completed corridor after hard-stage capture failure",I),{published:0,needsRepaint:!1,retryAfterMs:1e3}}finally{d.setRenderTarget(m,p,g),d.setViewport(f),d.setScissor(v),d.setScissorTest(S),d.setClearColor(M,D),d.autoClear=_,(R=C.depthTexture)==null||R.dispose(),C.dispose()}}pausePending(){this.watchdog.pause()}cancelPending(){this.watchdog.pause(),this.activeId!==null&&this.scratch.releaseScratch(),this.activeId=null,this.publicationRetries.clear(),this.restoreOpportunities.clear()}dispose(){this.disposed||(this.disposed=!0,this.watchdog.pause(),this.scratch.dispose(),this.presentation.dispose(),this.captures=[],this.plans.clear(),this.allocations=new Map,this.publicationRetries.clear(),this.restoreOpportunities.clear())}}const Rp=750,Ap=5e3,Ro=new Set,Mp=t=>{const e=Gl({assetUrl:t,production:!0});let r=null,n=!1,i=!1,a=0,o=null;const s=()=>{if(r&&(r.onmessage=null,r.onerror=null,r.onmessageerror=null,r.terminate(),r=null),o){const d=o;o=null,clearTimeout(d.timer),d.finish(null)}},c=()=>{i=!0,s()},l=(d,m=[])=>{if(!e||n||i||o||typeof Worker>"u")return Promise.resolve(null);try{return r||(r=new Worker(new URL("https://carma-pr-deployments.github.io/pr-871-geoportal/assets/shadow-corridor-cache.worker-BqzYLnOC.js",import.meta.url),{type:"module"}),r.onerror=c,r.onmessageerror=c,r.onmessage=p=>{var f;if(!o||((f=p.data)==null?void 0:f.id)!==o.id)return;const g=o;o=null,clearTimeout(g.timer),g.finish(p.data)}),new Promise(p=>{const g=setTimeout(c,d.operation===hn.read?Rp:Ap);o={id:d.id,timer:g,finish:p};try{r.postMessage(d,m)}catch{c()}})}catch{return c(),Promise.resolve(null)}},u={cancelPending:s,get enabled(){return!!(e&&!n&&!i&&typeof Worker<"u")},get busy(){return o!==null},async read(d){const m=$e(d);if(!m)return null;const p=await l({id:++a,producerAssetUrl:e??"",identity:d,operation:hn.read}),g=p==null?void 0:p.record;return!n&&(g==null?void 0:g.schema)===On.schema&&$e(g.identity)===m&&To(g)?g:null},async write(d,m,p){if(!$e(d)||!To(m))return!1;const g=[m.visibility,m.depth];if(g.some(v=>!(v.buffer instanceof ArrayBuffer)||v.byteOffset!==0||v.byteLength!==v.buffer.byteLength))return!1;const f=await l({id:++a,producerAssetUrl:e??"",identity:d,operation:hn.write,capture:m,costs:p},[...new Set(g.map(v=>v.buffer))]);return!n&&(f==null?void 0:f.written)===!0},async writePacked(d,m,p){if(!$e(d)||!gp(m)||!(m.rgba.buffer instanceof ArrayBuffer)||m.rgba.byteOffset!==0||m.rgba.byteLength!==m.rgba.buffer.byteLength)return!1;const g=await l({id:++a,producerAssetUrl:e??"",identity:d,operation:hn.writePacked,capture:m,costs:p},[m.rgba.buffer]);return!n&&(g==null?void 0:g.written)===!0},dispose(){n=!0,s(),Ro.delete(u)}};return Ro.add(u),u};class Cp{constructor(e,r,n){this.scene=e,this.renderer=r,this.host=n,this.frameCache=new Lu(r),this.pages=new lp(e,r,n.maximumMapSize**2*8*2,n.maximumMapSize,n.frame),this.accumulation=new bp(r),n.worldBasis&&n.corridorRevision&&n.dateTimeKey&&this.accumulation.presentation.setPersistence({cache:this.persistentCache,identity:(i,a)=>{var u,d,m;const o=this.pages.getPageGeometry(i.id),s=(u=n.dateTimeKey)==null?void 0:u.call(n);if(!o||!s||!i.captureKey)return null;const c=a===1?(d=n.receiverStageError)==null?void 0:d.call(n,i.receiverBounds):void 0,l=(m=n.corridorRevision)==null?void 0:m.call(n,o.casterBounds,c,i.receiverBounds);return l?{source:"shared-scene-corridor-v2",dateTime:s,corridor:i.id,resolution:JSON.stringify([o.width,o.height,i.captureKey]),geometryFingerprint:l,samples:a}:null},worldBasis:n.worldBasis,runIdleRender:n.runIdleRender,requestRepaint:n.requestRepaint})}pages;viewKey="";idleStats=null;accumulation;persistentCache=Mp(import.meta.url);accumulationSettled=!1;viewport=new Ct(1,1);lastFrame=null;frameCache;presentedPageIds=new Set;casterRevisionsDirty=!0;casterRevisionCursor=0;hardRetryTimer=null;update(e,r,n,i,a=r.renderCamera){this.viewport.copy(r.viewport);const o=JSON.stringify([e.map(({id:s,bounds:c,receiverObjectId:l})=>[s,c.min,c.max,l]),a.projectionMatrix.elements,a.matrixWorldInverse.elements,r.viewport,n,i]);o!==this.viewKey&&(this.pages.setView(e,a,r.viewport,i,n,this.host.receiverBiasLimit),this.viewKey=o,this.casterRevisionsDirty=!0,this.casterRevisionCursor=0)}updatePresentation(e,r=e.renderCamera){this.viewport.copy(e.viewport),this.pages.updatePresentation(r)}invalidateContent(e){(e==null?void 0:e.length)!==0&&(this.casterRevisionsDirty=!0,this.casterRevisionCursor=0,this.frameCache.invalidate(),e?e.length>0&&this.pages.invalidateCasters(e):this.pages.clearCache())}async prewarm({cells:e,frame:r,lighting:n,targetPixels:i,samples:a,prepare:o,signal:s,yieldToInput:c=dp,planningCamera:l}){if(s.aborted)return null;this.idleStats=null,this.pages.setPrewarmView(e,l??r.renderCamera,r.viewport,i,n,a);try{return this.idleStats=await up({pages:this.pages.prewarmPages,signal:s,prepare:o,yieldToInput:c,render:(u,d,m)=>{if(d!=null&&d.parent)throw new Error("Idle caster lease must own an unmounted group");const p=this.host.light.visible;this.host.light.visible=!1,d&&this.scene.add(d);try{let g=null;const f=()=>{g=this.pages.prewarmNext(r.renderCamera,u,{signal:m})};return this.host.runIdleRender?this.host.runIdleRender(f):f(),g??{pageId:u,rendered:0,cachedSamples:0,totalSamples:a,complete:!1,budgetLimited:!1,aborted:!0}}finally{d&&this.scene.remove(d),this.host.light.visible=p}}}),this.idleStats}finally{this.pages.clearPrewarmView()}}renderProgressive(e,r){if(this.lastFrame=r,!r.active)return this.pausePending(),null;if(this.pages.accumulationPages.length===0)return this.accumulationSettled=!1,null;const n=this.renderWithHost(e,()=>{const o=this.captureHard(e);if(this.casterRevisionsDirty&&this.host.corridorRevision)return null;const s=this.accumulation.presentation.capture(this.scene,()=>this.accumulation.render(e,this.pages,{...r,visibilityOnly:!0,maxPagesPerFrame:Math.min(r.samples,64),maxFrameCpuMilliseconds:r.maxFrameCpuMilliseconds??2,isPageReady:c=>this.isPageReady(c,!1)}));return s&&this.renderContent(e,null,r.samples),s&&{...s,settled:s.settled&&!o.needsRepaint,needsRepaint:s.needsRepaint||o.needsRepaint}});if(!n)return this.accumulationSettled=!1,null;const i="retryAfterMs"in n?n.retryAfterMs:void 0;i!==void 0&&this.hardRetryTimer===null&&(this.hardRetryTimer=globalThis.setTimeout(()=>{var o,s;this.hardRetryTimer=null,(s=(o=this.host).requestRepaint)==null||s.call(o)},Math.max(1,i)));const a=n.settled&&!this.accumulationSettled;return this.accumulationSettled=n.settled,{...n,settled:a}}render(e,r,n,i=!0){return this.pages.accumulationPages.length===0?!1:(this.renderWithHost(e,()=>{i&&this.captureHard(e),this.renderContent(e,r,n,!i)}),!0)}cancelPending(e=!1){this.accumulation.cancelPending(),e&&this.accumulation.presentation.beginSolarTransition(),this.pausePending()}pausePending(){this.accumulation.pausePending(),this.hardRetryTimer!==null&&(globalThis.clearTimeout(this.hardRetryTimer),this.hardRetryTimer=null),this.accumulationSettled=!1}isPageReady(e,r){var i,a;const n=this.pages.getPageGeometry(e);return n?!this.host.isCorridorReady||this.host.isCorridorReady(n.casterBounds,r?(a=(i=this.host).receiverStageError)==null?void 0:a.call(i,n.receiverBounds):void 0,n.receiverBounds):!1}captureHard(e){var n,i,a,o,s,c;if(this.casterRevisionsDirty&&this.host.corridorRevision){const l=this.pages.accumulationPages,u=performance.now();let d=0;for(;this.casterRevisionCursor<l.length;){if(d>=4||d>0&&performance.now()-u>=4)return(i=(n=this.host).requestRepaint)==null||i.call(n),{published:0,needsRepaint:!0};const m=l[this.casterRevisionCursor++];d+=1;const p=this.pages.getPageGeometry(m.id);if(!p)continue;const g=this.host.corridorRevision(p.casterBounds,(o=(a=this.host).receiverStageError)==null?void 0:o.call(a,p.receiverBounds),p.receiverBounds);this.pages.setCasterRevision(m.id,g)&&this.frameCache.invalidate()}this.casterRevisionsDirty=!1,this.casterRevisionCursor=0}const r=this.accumulation.presentation.capture(this.scene,()=>{var l;return this.accumulation.renderHard(e,this.pages,{...this.lastFrame,width:this.viewport.x,height:this.viewport.y,viewKey:this.viewKey,styleEpoch:((l=this.lastFrame)==null?void 0:l.styleEpoch)??0,samples:1,active:!0,isPageReady:u=>this.isPageReady(u,!0)})});return r.needsRepaint&&((c=(s=this.host).requestRepaint)==null||c.call(s)),r.retryAfterMs!==void 0&&this.hardRetryTimer===null&&(this.hardRetryTimer=globalThis.setTimeout(()=>{var l,u;this.hardRetryTimer=null,(u=(l=this.host).requestRepaint)==null||u.call(l)},r.retryAfterMs)),r}renderContent(e,r,n,i=!1){var u,d,m,p,g;const a=this.accumulation.capturePages;this.accumulation.presentation.beginFrame(a);const o=a.map(f=>{const v=this.accumulation.presentation.canPresent(f);return{page:f,replay:v,ready:v||(!this.host.corridorRevision||!this.casterRevisionsDirty)&&this.isPageReady(f.id,!0)}});let s=!1;const c=()=>{this.presentedPageIds.clear();const f=this.host.light.visible,v=r===null&&o.some(({replay:S})=>S);this.host.light.visible=!0;try{let S=new Set;r===null?S=this.accumulation.presentation.renderNative(this.scene,o.filter(_=>_.replay).map(_=>_.page),()=>this.renderer.render(this.scene,e)):this.renderer.render(this.scene,e);for(const{page:_,replay:M,ready:D}of o){if(!D)continue;if(S.has(_.id)){this.presentedPageIds.add(_.id);continue}if(r===null&&!M){this.presentedPageIds.add(_.id);continue}if(i&&!M){this.presentedPageIds.add(_.id);continue}const C=i||v&&M;this.host.light.visible=C,this.accumulation.presentation.render(this.scene,_,n,()=>C?this.pages.renderPageColor(e,_.id):this.pages.renderPageSample(e,_.id,r??0,r===null?1:n))?this.presentedPageIds.add(_.id):s=!0}}finally{this.host.light.visible=f}};if((u=this.lastFrame)!=null&&u.active&&r===null&&this.accumulation.presentation.supportsCapture){const f=JSON.stringify([this.viewKey,e.projectionMatrix.elements,e.matrixWorldInverse.elements,e.layers.mask,this.lastFrame.styleEpoch,this.lastFrame.presentationRevision??"",((m=(d=this.host).visualEpoch)==null?void 0:m.call(d))??0,this.accumulation.presentation.revision,o.map(({page:v,replay:S,ready:_})=>[v.id,v.contentKey??v.revision,S,_])]);this.frameCache.render(f,this.lastFrame.width,this.lastFrame.height,c),s&&this.frameCache.invalidate()}else this.frameCache.invalidate(),c();const l=o.filter(({page:f,replay:v})=>this.presentedPageIds.has(f.id)&&(this.accumulation.presentation.hasAtLeast(f,1)||!v&&(r===null||n===1))).map(({page:f})=>f);l.length>0&&((g=(p=this.host).onPresentedPages)==null||g.call(p,l,a))}renderWithHost(e,r){const{renderer:n,host:i}=this,a=i.light.visible,o=i.sky.visible,s=i.overlay.visible,c=n.autoClear;i.light.visible=!1,n.autoClear=!1;try{o&&this.renderHostObject(i.sky,e),i.sky.visible=!1,i.overlay.visible=!1;const l=r();return l!==null&&s&&(i.overlay.visible=!0,this.renderHostObject(i.overlay,e)),l}finally{n.autoClear=c,i.light.visible=a,i.sky.visible=o,i.overlay.visible=s}}renderHostObject(e,r){const n=this.scene.children.filter(i=>i!==e&&i.visible);for(const i of n)i.visible=!1;try{this.renderer.render(this.scene,r)}finally{for(const i of n)i.visible=!0}}get pageLevels(){return this.pages.pageLevels}get stats(){return{...this.pages.stats,framePresentation:this.frameCache.stats,corridorAccumulation:{retained:this.accumulation.presentation.stats,pageSamples:this.accumulation.pageProgress,memoryBytes:this.accumulation.memoryBytes,fallbackReason:this.accumulation.fallbackReason},...this.idleStats?{idlePrewarm:this.idleStats}:{},...this.host.auditCorridors?{corridorAudit:this.host.auditCorridors(this.pages.accumulationPages.flatMap(e=>{const r=this.pages.getPageGeometry(e.id);return r?[{id:e.id,casterBounds:r.casterBounds,receiverBounds:r.receiverBounds}]:[]}))}:{}}}dispose(){this.hardRetryTimer!==null&&globalThis.clearTimeout(this.hardRetryTimer),this.hardRetryTimer=null,this.accumulation.dispose(),this.frameCache.dispose(),this.persistentCache.dispose(),this.pages.dispose()}}function Ip(){const t=new WeakSet;return e=>{let r=!1;for(const n of e)if(!(!n.providesTerrain||!n.hasRenderableContent)&&(r=!0,t.has(n)||n.hasRenderableContent()))return t.add(n),!1;return r}}const ji=(t,e,r)=>JSON.stringify([t.min.toArray(),t.max.toArray(),e,r==null?void 0:r.min.toArray(),r==null?void 0:r.max.toArray()]),Dp=(t,e)=>{const r=new Map(t.map(a=>[a.id,a])),n=[],i=a=>n.push(new Be(new x(...a.minimum),new x(...a.maximum)));for(const a of e){const o=r.get(a.id);o&&a.minimum.every((c,l)=>c===o.minimum[l])&&a.maximum.every((c,l)=>c===o.maximum[l])||(o&&i(o),i(a)),r.delete(a.id)}for(const a of r.values())i(a);return n},Np=(t,e,r)=>{const n=new Set(r.map(({id:i})=>i));return t.filter(i=>{if(i.loadReason===ir.SHADOW)return!1;const a=e.filter(({bounds:o})=>i.minimum[0]<o.max.x&&i.maximum[0]>o.min.x&&i.minimum[2]<o.max.z&&i.maximum[2]>o.min.z);return a.length>0&&a.every(({id:o})=>n.has(o))}).map(({id:i})=>i)},Pp=(t,e,r)=>{if(![t,e,r].every(Number.isFinite)||r<=0)throw new RangeError("Invalid shared-scene Mercator basis");return new re().set(r,0,0,t,0,0,r,e,0,r,0,0,0,0,0,1)},Ao=(t,e,r)=>zl(e.reduce((n,i)=>{if(i.loadReason===ir.SHADOW)return n;const[a,,o]=i.minimum,[s,,c]=i.maximum;return a<t.max.x&&s>t.min.x&&o<t.max.z&&c>t.min.z&&Number.isFinite(i.errorPixels)?Math.max(n,i.errorPixels):n},r),r),Op=({stageErrorPixels:t,targetErrorPixels:e,groundTexelTargetMeters:r,finalBiasMeters:n,maximumCoarseBiasMeters:i,metersPerPixel:a=0})=>{const o=Math.max(n,Math.min(i,Math.max(0,a)*.1)),s=Math.max(1,Math.min(i/n,t/Math.max(e,.25)));return Math.max(o,Math.min(i,n*s,Math.max(n,r*2)))},Lp=({id:t,casterBounds:e,sunElevationDegrees:r,regions:n,volumes:i})=>{const a=new Set(n.flatMap(u=>u.selectedTileIds)),o=new Map(i.map(u=>[u.id,u])),s=[],c=[];let l=0;for(const u of a){const d=o.get(u);if(!d){s.push(u);continue}d.loadReason===ir.SHADOW&&(l+=1),e.intersectsBox(new Be(new x(...d.minimum),new x(...d.maximum)))||c.push(u)}return{id:t,ready:n.length>0&&n.every(u=>u.ready),selectedTiles:a.size,offscreenTiles:l,reviewCount:r>=10&&a.size>10,nearHorizon:r<10,exactPrismTested:n.length>0&&n.every(u=>u.receiverPrismTested),visitedNodes:n.reduce((u,d)=>u+d.visitedNodes,0),broadPhaseNodes:n.reduce((u,d)=>u+d.broadPhaseNodes,0),rejectedPrismNodes:n.reduce((u,d)=>u+d.rejectedPrismNodes,0),missingPublishedVolumes:s,outsideEnvelope:c,selectedTileIds:[...a].sort()}},Fp=1024,Bp=2048,Hp=4096,Up=1e6,kp=2e6,Mo=(t,e=Vl())=>{const r=Math.max(256,Math.floor(t)),n=Wl(e);return n===Ta.PHONE?{maxShadowMapSize:Math.min(r,Fp),maxAccumulationPixels:Up}:n===Ta.TABLET?{maxShadowMapSize:Math.min(r,Bp),maxAccumulationPixels:kp}:{maxShadowMapSize:Math.min(r,Hp),maxAccumulationPixels:Number.POSITIVE_INFINITY}},Gp=(t,e)=>{if(t===Number.POSITIVE_INFINITY)return t;const r=xs(e.format),n=e.msaaSamples??Zo.msaaSamples,i=2*(r.bytesPerPixel+4)*(1+Math.max(0,n))+3*r.accumulationBytesPerPixel;return Math.min(t,Math.floor(256*1024*1024/i))},Co=(t,e=Es,r=2560*1440,n=1)=>Math.floor(Math.max(256**2,Math.min(t**2,Mt[e].depthSize**2*(Number.isFinite(r)&&r>0?r/(2560*1440):1)*n**2))),Io=new WeakMap,zp=t=>{const e=Io.get(t);if(e)return e;const r=t.getContext(),n=r.getInternalformatParameter(r.RENDERBUFFER,r.DEPTH_COMPONENT24,r.SAMPLES),i=o=>[0,...Array.from(r.getInternalformatParameter(r.RENDERBUFFER,o,r.SAMPLES)).filter(s=>n.includes(s))],a={maxTextureSize:t.capabilities.maxTextureSize,maxRenderbufferSize:r.getParameter(r.MAX_RENDERBUFFER_SIZE),hdrSamples:i(r.RGBA16F),sdrSamples:i(r.RGBA8)};return Io.set(t,a),a},Wp=(t,e)=>{if(t.shadowBufferFormat===er.HDR_32)return 0;const r=t.shadowMsaaSamples===jl?1/0:t.shadowMsaaSamples;return Math.max(0,...e.filter(n=>Number.isFinite(n)&&n<=r))},Et=new WeakMap,tl=t=>{let e=Et.get(t);return e||(e={snapshot:null,listeners:new Set,demandListeners:new Set},Et.set(t,e)),e},jg=t=>{var e;return((e=Et.get(t))==null?void 0:e.snapshot)??null},Yg=(t,e)=>{const r=tl(t),n=r.listeners.size===0;if(r.listeners.add(e),n)for(const i of r.demandListeners)i(!0);return()=>{if(!(!r.listeners.delete(e)||r.listeners.size>0)){r.snapshot=null;for(const i of r.demandListeners)i(!1);r.demandListeners.size===0&&Et.delete(t)}}},Vp=(t,e)=>{const r=tl(t);return r.demandListeners.add(e),r.listeners.size>0&&e(!0),()=>{r.demandListeners.delete(e),r.listeners.size===0&&r.demandListeners.size===0&&Et.delete(t)}},gs=t=>{var e;return(((e=Et.get(t))==null?void 0:e.listeners.size)??0)>0},$g=(t,e)=>{const r=Et.get(t);if(r!=null&&r.listeners.size){r.snapshot=e;for(const n of r.listeners)n()}},Yi=t=>{const e=Et.get(t);if(e){e.snapshot=null;for(const r of e.listeners)r();e.listeners.size===0&&e.demandListeners.size===0&&Et.delete(t)}};let vs;const Kg=t=>{vs=t},jp=(...t)=>{const[e]=t;let r,n=!1,i=!1,a=null;const o=()=>{if(!(i||!gs(e)))return!r&&vs&&(r=vs(...t)),!r&&!n&&(n=!0,Hr(()=>import("./shadow-projection-debug-publisher-D5wX7SxS.js"),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9])).then(s=>{i||!gs(e)||(r=s.createShadowProjectionDebugPublisher(...t),r.setSnapshot(a),r.publish())}).catch(s=>{i||console.error("Unable to load shadow diagnostics",s)}).finally(()=>{n=!1})),r};return{publish:()=>{var s;return(s=o())==null?void 0:s.publish()},setSnapshot(s){var c;a=s,(c=o())==null||c.setSnapshot(s)},markStale:()=>{var s;return(s=o())==null?void 0:s.markStale()},reset(){a=null,r==null||r.reset()},dispose(){i=!0,a=null,r==null||r.dispose()}}},Do=.01,Yp=500,$i=1500,Ki=(t=Es)=>({lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,updateIntervalMs:Mt[t].targetFps?1e3/Mt[t].targetFps:0,targetFrameMs:Mt[t].targetFps?1e3/Mt[t].targetFps:0,depthScale:1,trial:null,adaptationBlocked:!1}),qi=(t,e,r,{enabled:n=!0,allowCadenceReduction:i=!0}={})=>{var f,v;if(t.targetFrameMs===0)return t;if(!n)return t.lastFrameMs===null&&t.updateIntervalMs===t.targetFrameMs&&t.depthScale===1&&!t.adaptationBlocked?t:{...t,lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,updateIntervalMs:t.targetFrameMs,depthScale:1,trial:null,adaptationBlocked:!1};if(!r||!Number.isFinite(e))return t.lastFrameMs===null?t:{...t,lastFrameMs:null,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:0,depthScale:1,trial:null,adaptationBlocked:!1};const a=t.lastFrameMs===null?0:e-t.lastFrameMs;if(a<=0)return{...t,lastFrameMs:e};const o=t.sampleDurationMs+a,s=t.sampleCount+1;if(o<Yp)return{...t,lastFrameMs:e,sampleDurationMs:o,sampleCount:s};const c=o/s,l=t.targetFrameMs;if(t.trial&&c>=t.trial.baselineFrameMs*.95||t.adaptationBlocked)return{...t,lastFrameMs:e,sampleDurationMs:0,sampleCount:0,trial:null,adaptationBlocked:!0,updateIntervalMs:((f=t.trial)==null?void 0:f.updateIntervalMs)??t.updateIntervalMs,depthScale:((v=t.trial)==null?void 0:v.depthScale)??t.depthScale};const m=c<l/1.2?t.recoveryDurationMs+o:0,p=i?c>l+Do?Math.min(l*4,t.updateIntervalMs+l):m>=$i?Math.max(l,t.updateIntervalMs-l):t.updateIntervalMs:l,g=c>l+Do&&(!i||t.updateIntervalMs>=l*4)?Math.max(.5,t.depthScale-.25):m>=$i?Math.min(1,t.depthScale+.25):t.depthScale;return{...t,lastFrameMs:e,sampleDurationMs:0,sampleCount:0,recoveryDurationMs:m>=$i?0:m,updateIntervalMs:p,depthScale:g,trial:p>t.updateIntervalMs||g<t.depthScale?{baselineFrameMs:c,updateIntervalMs:t.updateIntervalMs,depthScale:t.depthScale}:null,adaptationBlocked:!1}},No=4e3,rl=(t,e,r)=>{t.updateMatrixWorld(!0),r==null||r.updateMatrixWorld(!0);const n=r?new Br().setFromProjectionMatrix(new re().multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),r.coordinateSystem,r.reversedDepth):null;let i=e,a=e;const o=new Be;return t.traverseVisible(s=>{var l,u;const c=s;if(!(c.userData[_n.OVERLAY]||!c.isMesh&&!c.isInstancedMesh||!((u=(l=c.geometry)==null?void 0:l.getAttribute("position"))!=null&&u.count))){for(let d=c;d;d=d.parent)if(d.userData.renderAsOverlay===!0)return;c.geometry.boundingBox||c.geometry.computeBoundingBox(),c.geometry.boundingBox&&(o.copy(c.geometry.boundingBox).applyMatrix4(c.matrixWorld),!(n&&!n.intersectsBox(o))&&(i=Math.min(i,o.min.y),a=Math.max(a,o.max.y)))}}),[i,a]},$p=(t,e,r,n)=>{var s;const i=e.filter(c=>c.providesTerrain&&!c.renderAsOverlay).flatMap(c=>{var u;const l=(u=c.getViewElevationRange)==null?void 0:u.call(c,r);return l?[l]:[]});if(i.length>0)return[Math.min(...i.map(c=>c[0])),Math.max(...i.map(c=>c[1]))];let[a,o]=rl(t,n,r);for(const c of e){if(c.renderAsOverlay)continue;const l=(s=c.getViewElevationRange)==null?void 0:s.call(c,r);l&&(a=Math.min(a,l[0]),o=Math.max(o,l[1]))}return[a,o]},Kp=[[-1,-1],[-1,1],[1,-1],[1,1]],qp=[[0,1],[1,3],[3,2],[2,0],[4,5],[5,7],[7,6],[6,4],[0,4],[1,5],[2,6],[3,7]],Xp=(t,e,r,n)=>{t.updateMatrixWorld(!0);const i=Math.min(e,r),a=Math.max(e,r),o=[-1,1].flatMap(c=>Kp.map(([l,u])=>new x(l,u,c).unproject(t))),s=o.filter(c=>c.y>=i&&c.y<=a).map(c=>c.clone());for(const[c,l]of qp){const u=o[c],d=o[l],m=d.y-u.y;if(!(Math.abs(m)<=Number.EPSILON))for(const p of[i,a]){const g=(p-u.y)/m;g<0||g>1||s.push(u.clone().lerp(d,g))}}for(const c of s){const l=c.clone().sub(n),u=Math.hypot(l.x,l.z);if(u<=No)continue;const d=No/u;l.x*=d,l.z*=d,c.copy(n).add(l)}return s},Zp=`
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
`,Po="float getShadow( sampler2DShadow shadowMap,",Xi="#elif defined( SHADOWMAP_TYPE_VSM )",Qp=()=>{const t=Ji.shadowmap_pars_fragment;if(!t.includes(Po)||!t.includes(Xi))throw new Error("Three PCF shader changed; validate receiver-plane shadow integration");return`uniform bool carmaReceiverPlaneShadow;
${t.replace(Po,"float carmaOriginalGetShadow( sampler2DShadow shadowMap,").replace(Xi,`${Zp}
${Xi}`)}`},Oo=new WeakMap,Lo=(t,e)=>{const r=Oo.get(t);if(r)return e!==void 0&&r.value!==e&&(r.value=e,t.needsUpdate=!0),r;const n={value:e??!1},i=t.onBeforeCompile,a=t.customProgramCacheKey(),o=Qp();return t.onBeforeCompile=function(s,c){i.call(this,s,c),s.uniforms.carmaReceiverPlaneShadow=n,s.fragmentShader=s.fragmentShader.replace("#include <shadowmap_pars_fragment>",o)},t.customProgramCacheKey=()=>`${a}|carma-receiver-plane-pcf-v3|${n.value?"mesh":"stock"}`,t.needsUpdate=!0,Oo.set(t,n),n},nl=(t,e=!1)=>{for(let n=t;n;n=n.parent)if(n.userData.renderAsOverlay===!0){t.castShadow=!1,t.receiveShadow=!1;return}if(t.userData[_n.OVERLAY])return;t.castShadow=t.userData.disableShadowCasting!==!0;const r=Array.isArray(t.material)?t.material:[t.material];t.receiveShadow=r.some(n=>n.visible&&n.colorWrite);for(const n of r)t.userData.isShadowTerrainSurface?Lo(n,!0):(n.shadowSide??(n.shadowSide=qo),Lo(n,e))},Qt=(t,e=!1)=>{t.traverseVisible(r=>{const n=r;!n.isMesh&&!n.isInstancedMesh||nl(n,e)})},Jp=t=>t.visible&&t.opacity>0,eg=(t,e)=>{let r=t;for(;r&&r!==e;){if(!r.visible)return!1;r=r.parent}return(Array.isArray(t.material)?t.material:[t.material]).some(Jp)},Fo=t=>{t.traverse(e=>{const r=e;if(!r.isMesh&&!r.isInstancedMesh)return;const n=Array.isArray(r.material)?r.material:[r.material];for(const i of n)i.dispose()})},tg=(t,e)=>{const r=e.uniformColor!==null&&Ue(e.uniformColorMix??1,0,1)>=1;t.traverse(n=>{const i=n;if(!i.userData.isBuilding)return;const a=Array.isArray(i.material)?i.material:[i.material];for(const o of a){e.fullOpacity&&(o.opacity=1,o.transparent=!1,o.depthWrite=!0);const s=o;r&&e.uniformColor&&s.color&&(s.color.set(e.uniformColor),s.vertexColors=!1),o.needsUpdate=!0}})},rg=(t,e,r)=>{var d;const n=(d=e._originMerc)==null?void 0:d.toLngLat();if(!n)return null;const i=new bs;i.name=`shadow-simulation-copy-${e.id}`;const a=new Map;let o=r,s=!1;const c=()=>{for(const[m,p]of a)m.visible=p;a.clear()},l=()=>{if(s)return;c(),Fo(i),i.clear(),e.scene.updateMatrixWorld(!0);const m=[];e.scene.traverse(p=>{var f,v;const g=p;!g.isMesh&&!g.isInstancedMesh||(v=(f=g.geometry)==null?void 0:f.getAttribute("position"))!=null&&v.count&&eg(g,e.scene)&&m.push(g)});for(const p of m){const g=p.userData;p.userData={};let f;try{f=p.clone(!1)}finally{p.userData=g}f.userData={...g},f.name=`${p.name||"mesh"}-shadow-simulation-copy`,f.visible=!0,f.matrixAutoUpdate=!1,f.matrix.copy(p.matrixWorld),f.matrixWorldNeedsUpdate=!0,f.material=Array.isArray(p.material)?p.material.map(v=>v.clone()):p.material.clone(),nl(f),a.set(p,p.visible),p.visible=!1,i.add(f)}i.visible=i.children.length>0,tg(i,o)},u={id:`shadow-simulation-generic-${e.id}`,originLngLat:[n.lng,n.lat],root:i,update:()=>{},dispose:()=>{s||(s=!0,c(),Fo(i),i.clear())}};return l(),i.visible?(t.addRuntime(u),{runtime:u,sync:l,updateBuildingAppearance(m){o=m,l()}}):(u.dispose(),null)},il=2500,sl=.5,ng="shadow-simulation-sky-light",ig=t=>{const e=new Be().setFromObject(t.scene);e.isEmpty()?t.center.set(0,0,0):e.getCenter(t.center)},sg=(t,e,r,n)=>{const i=new Zc(e),o=i.lights[0].target,s=new bs;s.visible=!1,s.userData[_n.OVERLAY]=!0;const c=new Ko(void 0,0);c.name=ng;const l=qf(n);l.mesh.userData[_n.OVERLAY]=!0;const u=new Map;t.traverse(m=>{const p=m;p.isAmbientLight&&u.set(p,p.intensity)});const d={scene:t,frame:e,controller:i,skyLight:c,atmosphericSky:l,ambientLightIntensities:u,lightTarget:o,sunVector:null,sunVectorRoot:s,center:new x,shadowCameraOffsetMeters:Math.max(il,r*1.5),shadowAreaMeters:r,sunVectorLengthMeters:r*sl,sunVectorVisible:!1,shadowQuality:Es,shadowIntensity:1,directionToSun:new x(0,1,0),sunColor:new He(16773848),sunIntensity:Vr,receiverWorldPoints:[],minimumElevationMeters:0,maximumElevationMeters:0,dirty:!0};return Qt(t),ig(d),t.add(c),t.add(l.mesh),d},ag=(t,e)=>{t.scene.traverse(n=>{const i=n;i.isAmbientLight&&!t.ambientLightIntensities.has(i)&&t.ambientLightIntensities.set(i,i.intensity)});const r=e.skyIrradianceCoefficients;if((r==null?void 0:r.length)===t.skyLight.sh.coefficients.length){r.forEach((n,i)=>{t.skyLight.sh.coefficients[i].copy(n)}),t.skyLight.intensity=Vr;for(const n of t.ambientLightIntensities.keys())n.intensity=0;return}t.skyLight.sh.zero(),t.skyLight.intensity=0;for(const[n,i]of t.ambientLightIntensities)n.intensity=i},Bo=(t,e,r=16773848,n,i=!0)=>{var o;const a=e.clone().normalize();t.directionToSun.copy(a),t.sunColor.set(r);for(const s of t.controller.lights)s.color.copy(t.sunColor);(o=t.sunVector)==null||o.update(t.center,a,t.sunVectorLengthMeters),t.sunVectorRoot.visible=t.sunVectorVisible&&!!t.sunVector,t.sunIntensity=n??Vr;for(const s of t.controller.lights)s.intensity=t.sunIntensity;t.lightTarget.updateMatrixWorld(!0);for(const s of t.controller.lights)s.updateMatrixWorld(!0);i&&(t.controller.invalidate(),t.dirty=!0)},og=t=>{var e;for(const[r,n]of t.ambientLightIntensities)r.intensity=n;t.scene.remove(t.skyLight),t.scene.remove(t.atmosphericSky.mesh),t.sunVectorRoot.removeFromParent(),(e=t.sunVector)==null||e.dispose(),t.atmosphericSky.dispose(),t.controller.dispose()},cg={[je.STANDARD]:0,[je.HIGH]:1,[je.MAX]:1,[je.ULTRA]:1,[je.EXTREME]:1},lg=128,ug={[je.STANDARD]:0,[je.HIGH]:0,[je.MAX]:1,[je.ULTRA]:2,[je.EXTREME]:3},dg=(t,e,r,n)=>{var u,d;const i=t==null?void 0:t.tileManager;if(!t||!i||!Number.isFinite(i.deltaZoom)||!Number.isFinite(i.tileSize)||!i.tileManager)return()=>{};const a={deltaZoom:i.deltaZoom,terrainTileSize:i.tileSize,sourceTileSize:i.tileManager.tileSize,meshSize:t.meshSize,calculateTileZoom:(u=i.tileManager._source)==null?void 0:u.calculateTileZoom},s=1-cg[r],c=e*2**s;i.deltaZoom=s,i.tileSize=c,i.tileManager.tileSize=c,t.meshSize=lg;const l=ug[r];if(l>0&&i.tileManager._source){a.calculateTileZoom||n==null||n();const m=i.tileManager._source.calculateTileZoom;m&&(i.tileManager._source.calculateTileZoom=(...p)=>m(...p)+l)}return t._meshCache={},(d=i.freeRtt)==null||d.call(i),()=>{var m;i.deltaZoom=a.deltaZoom,i.tileSize=a.terrainTileSize,i.tileManager.tileSize=a.sourceTileSize,t.meshSize=a.meshSize,i.tileManager._source&&(i.tileManager._source.calculateTileZoom=a.calculateTileZoom),t._meshCache={},(m=i.freeRtt)==null||m.call(i)}},mn="carma-shadow-map-style-base",Ir={OPAQUE:"opaque",LABELS:"labels"},hg=(t,e=Qo,r=()=>!0,n=()=>Ir.OPAQUE,i=je.MAX,a=()=>!0)=>{const o=e.id,s=t;if(typeof s.getTerrain!="function"||typeof s.getSource!="function"||typeof s.setTerrain!="function")return Object.assign(()=>{},{refresh:()=>{}});const c=s.getTerrain(),l=new Map;let u=!1,d=!1,m=!1,p=null,g=!1,f,v=null,S=()=>{},_=null;const M=()=>{p&&(g?delete p.getMeshFrameDelta:p.getMeshFrameDelta=f,p=null,f=void 0,g=!1)},D=()=>{const z=s.terrain;!z||z===p||(M(),typeof z.getMeshFrameDelta=="function"&&(g=!Object.prototype.hasOwnProperty.call(z,"getMeshFrameDelta"),f=z.getMeshFrameDelta,z.getMeshFrameDelta=()=>0,p=z))},C=()=>{var k;const z=s.terrain;!z||z===v||(S(),v=z,S=dg(z,e.tileSize,i,()=>{var q;(q=t.setSourceTileLodParams)==null||q.call(t,9.314,3,e.id)}),(k=t.triggerRepaint)==null||k.call(t))},R=z=>`${z.type}:${String(z.source)}:${String(z["source-layer"])}`,I=()=>{var q;const k=t.getStyle().layers??[];for(const pe of k){if(!Kl(pe))continue;const ce=R(pe);let me=l.get(pe.id);const we=t.getLayoutProperty(pe.id,"visibility");!me||me.signature!==ce?(me={signature:ce,value:we},l.set(pe.id,me)):we!=="none"&&(me.value=we),we!=="none"&&t.setLayoutProperty(pe.id,"visibility","none")}r()&&(t.getLayer(mn)||(t.addLayer({id:mn,type:"background",paint:{"background-color":_a.baseColor,"background-opacity":_a.opacity}},(q=k[0])==null?void 0:q.id),m=!0))},F=z=>{var k;for(const[q,pe]of z)try{const ce=(k=t.getStyle().layers)==null?void 0:k.find(({id:me})=>me===q);ce&&R(ce)===pe.signature&&t.getLayoutProperty(q,"visibility")==="none"&&t.setLayoutProperty(q,"visibility",pe.value===void 0?null:pe.value)}catch{}z.clear()},b=()=>{if(m){m=!1;try{t.getLayer(mn)&&t.removeLayer(mn)}catch{}}},P=()=>{if(!(u||d)){d=!0;try{if(rn(t)){M(),S(),S=()=>{},v=null,b(),F(l),s.getTerrain()&&s.setTerrain(null),_=null;return}if(!s.getSource(o)&&t.isStyleLoaded()&&t.addSource(o,{type:"raster-dem",tiles:[$l(e)],tileSize:e.tileSize,minzoom:e.minzoom,maxzoom:e.maxzoom,encoding:e.encoding,bounds:[...e.bounds]}),a()&&(n()===Ir.LABELS?(b(),F(l)):I()),s.getSource(o)){const z=s.getTerrain();((z==null?void 0:z.source)!==o||(z.exaggeration??1)!==1)&&s.setTerrain({source:o,exaggeration:1}),C(),D()}_=null}catch(z){const k=z instanceof Error?z.message:String(z);k!==_&&(_=k,console.error("[shadow-simulation] MapLibre terrain setup failed",z))}finally{d=!1}}},Y=()=>{d||P()};t.on(xe.STYLE_DATA,P),t.on(xe.TERRAIN,Y);let V=rn(t);const oe=Yl(t,()=>{const z=rn(t);z!==V&&(V=z,P())});return P(),Object.assign(()=>{if(!u){u=!0,oe(),t.off(xe.STYLE_DATA,P),t.off(xe.TERRAIN,Y),M(),S(),v=null,b(),F(l);try{!rn(t)&&c&&s.getSource(c.source)!==void 0?s.setTerrain(c):s.getTerrain()&&s.setTerrain(null)}catch{}}},{refresh:()=>{!u&&!d&&P()}})},Ho=1e3,mg=(t,e,r,n)=>{let i=Number.NEGATIVE_INFINITY,a=null,o=null;const s=u=>{a=null,i=performance.now();const d=`#${u.color.getHexString()}`;if(r()||e(d),!t.isStyleLoaded())return;const m=[1.5,u.azimuthDegrees,90-u.elevationDegrees],p=Ue(u.relativeIntensity,0,1),g=t.getLight(),f=g.position;g.anchor==="map"&&Array.isArray(f)&&f.length===m.length&&f.every((v,S)=>v===m[S])&&g.color===d&&g.intensity===p||t.setLight({anchor:"map",position:m,color:d,intensity:p})},c=()=>{o!==null&&(globalThis.clearTimeout(o),o=null);const u=a;u&&s(u)};return{apply:u=>{if(a=u,!r()&&!n()){c();return}const d=performance.now()-i;if(d>=Ho){c();return}o===null&&(o=globalThis.setTimeout(()=>{o=null;const m=a;m&&s(m)},Ho-d))},flush(u){u&&(a=u),c()},dispose(){o!==null&&(globalThis.clearTimeout(o),o=null)}}},Zi=new re,fg=(t,e)=>{const r=()=>{var s,c;return((c=(s=e())==null?void 0:s.localFrame)==null?void 0:c.currentToReference)??(t==null?void 0:t.currentToReference)??Zi},n=new xa,i=new Ln;return{frameFromScene:r,getFrameCamera:s=>{const c=s.renderCamera,{localFrame:l}=s;if(!l||l.currentToReference.equals(Zi))return c;const u=c instanceof xa?n.copy(c,!1):i.copy(c,!1);return u.matrixAutoUpdate=!1,u.matrixWorldAutoUpdate=!1,u.matrixWorld.multiplyMatrices(l.currentToReference,c.matrixWorld),u.matrixWorld.decompose(u.position,u.quaternion,u.scale),u.matrix.copy(u.matrixWorld),u.matrixWorldInverse.multiplyMatrices(c.matrixWorldInverse,l.referenceToCurrent),u},toFrameVolumes:(s,c)=>{if(s!=null&&s.mountsOnLocalFrame||c.length===0)return c;const l=r();if(l.equals(Zi))return c;const u=new Be;return c.map(d=>(u.min.set(...d.minimum),u.max.set(...d.maximum),u.applyMatrix4(l),{...d,minimum:[u.min.x,u.min.y,u.min.z],maximum:[u.max.x,u.max.y,u.max.z]}))}}},pg=900,fn=.01,gg=.25,vg=1e3,Sg=10,yg="shadow-simulation-raster-dem",wg=200,pn=100,Tg=1e3,_g=(t,e={})=>{var ca,la,ua,da,ha,ma,fa,pa,ga;const{shadowAreaMeters:r,terrain:n,mapLibreTerrain:i,terrainQuality:a=je.MAX}=e,o=ql();let s=n;const c=r??pg,l=t.getLight();let u=!0,d=!!n&&!_e(t).some(h=>h.providesTerrain===!0);const m=()=>{const h=_e(t).filter(y=>y.providesTerrain===!0);return h.length>0&&h.every(y=>y.mapStyleProjectionBlend===Jl.OVERLAY)?Ir.LABELS:Ir.OPAQUE},p=hg(t,i??Qo,()=>u,m,o?je.STANDARD:a,()=>!d),g=()=>{O.setMeshLabelStyle(m()===Ir.LABELS)};let f=null,v={fullOpacity:!0,uniformColor:null,uniformColorMix:0,textureSaturation:1,textureBrightness:1,textureColorCorrection:!0},S=1,_=null;const M=()=>{var h,y;return _??((y=(h=_e(t).find(T=>T.providesTerrain===!0))==null?void 0:h.getErrorTarget)==null?void 0:y.call(h))??au};let D=o?_i:void 0;const C=new WeakMap;let R=null,I={useTransmittanceLut:!0,useIrradianceLut:!0},F=!1,b=!1,P=!1,Y=null,V=new He(((ca=s==null?void 0:s.material)==null?void 0:ca.color)??Jo);const oe=()=>{var h,y,T,E;if(u){Y==null||Y(),Y=null,(y=(h=O.layer).setMapStyleProjectionVisible)==null||y.call(h,!0);return}(E=(T=O.layer).setMapStyleProjectionVisible)==null||E.call(T,!1),Y??(Y=eu(t))},O=Xl(t,{mapStylePresentation:!d}),z=(h,y)=>{var T,E;return{observer:{longitude:h[0],latitude:h[1],altitudeMeters:0},scenePosition:((E=(T=O.layer).projectLngLatToScene)==null?void 0:E.call(T,[h[0],h[1]],pn))??new x(0,pn,0),sceneFromLocal:y}};let k=null;const q=((ua=(la=O.layer).getLocalFrame)==null?void 0:ua.call(la))??null;let pe=(q==null?void 0:q.revision)??0,ce=q?z(q.lngLat,q.sceneFromLocalRotation):z([t.getCenter().lng,t.getCenter().lat]);const{frameFromScene:me,getFrameCamera:we,toFrameVolumes:U}=fg(q,()=>k),K=new zf;let N=()=>{},H=h=>N(h),he=null,De=0;const Ne=h=>{if(!s)return null;const y=t.getCenter(),{errorTargetPixels:T,motionErrorTargetPixels:E,shadowLevelOffset:ne,minimumLevel:W,maximumLevel:B,maxSelectionTiles:ee,requestConcurrency:te,minimumWorkerConcurrency:Z,maxCacheBytes:Te,maxCachedMeshes:ge,maxCachedMeshBytes:ye,persistBaseTiles:$,baseRasterEdgePixels:be,baseCoverageMemoryShare:Yt,meshSegments:$t,maximumMeshSegments:vi,noDataHeightMeters:Qr,heightRangeMeters:Jr,geometryProjection:en,heightOffsetMeters:Rt,heightOffsetRangeMeters:Je,material:Kt,...qt}=tu(s,o);return ru(`${yg}-${++De}`,qt,h??[y.lng,y.lat],{errorTargetPixels:T??xi,motionErrorTargetPixels:E,shadowLevelOffset:ne,minimumLevel:W,maximumLevel:B,maxSelectionTiles:ee,requestConcurrency:te,minimumWorkerConcurrency:Z,maxCacheBytes:Te,maxCachedMeshes:ge,maxCachedMeshBytes:ye,persistBaseTiles:$,baseRasterEdgePixels:be,baseCoverageMemoryShare:Yt,meshSegments:$t??qt.tileSize,maximumMeshSegments:vi,noDataHeightMeters:Qr,heightRangeMeters:Jr,geometryProjection:en??"ecef",heightOffsetMeters:Rt,heightOffsetRangeMeters:Je,material:Kt,receivesMapStyleTexture:!0,onContentChanged:ot=>H(ot),onError:ot=>{const tn=ot instanceof Error?ot.message:String(ot);tn!==he&&(he=tn,console.error("[shadow-simulation] Raster DEM terrain runtime failed",ot))}})},ae=()=>_e(t).some(h=>h.providesTerrain===!0),Ee=()=>_e(t).every(h=>{var y,T;return!h.providesTerrain||(((y=h.hasRenderableContent)==null?void 0:y.call(h))??((T=h.isMainViewReady)==null?void 0:T.call(h))??!0)});let Se=_e(t).filter(h=>h.providesTerrain),j=ae()?null:Ne(),Q=j===null;j?((ha=(da=O.layer).setRuntimePresentationHeld)==null||ha.call(da,j.id,!0),O.layer.addRuntime(j)):d&&(d=!1,O.setMapStylePresentation(!0),p.refresh());const jr=((fa=(ma=O.layer).getLocalFrameGroup)==null?void 0:fa.call(ma))??O.layer.getScene(),w=sg(O.layer.getScene(),jr,c,V);w.atmosphericSky.setHeld(d);const pt=new x;let It=0,Dt=0;const Ae=hp({getRequest:()=>{var T;if(F||!s||!j||!Q||yr(t)||P||b||Xe!==0||!k)return null;const h=(T=j.getIdlePrefetchAvailability)==null?void 0:T.call(j);if(!(h!=null&&h.ready))return null;const y=j;return{key:JSON.stringify([De,It,Dt,k.renderCamera.projectionMatrix.elements,k.renderCamera.matrixWorldInverse.elements,k.viewport.x,k.viewport.y]),run:async E=>{var W;if(await y.prefetchIdleTerrain(E),E.aborted||!it||!Vt||!Fe()||!J||!k||!O.layer.runIdleRender||gt.size>0||vt().some(B=>B!==y&&B!==jt)||bt.some(({id:B})=>!/^\d+:[-\d]+:[-\d]+$/.test(B)))return;const ne=((W=y.getIdleShadowRegions)==null?void 0:W.call(y))??[];ne.length===0||!y.prepareIdleShadowRegion||(await J.prewarm({cells:Id(bt),frame:k,planningCamera:we(k),lighting:{directionToSun:w.directionToSun,color:w.sunColor,intensity:w.sunIntensity,shadowIntensity:w.shadowIntensity},targetPixels:Mt[w.shadowQuality].shadowTexelErrorPixels,samples:Sr(),signal:E,prepare:async(B,ee)=>{const te=Dd(B.receiverBounds,ne);return te===null?{covered:!1,group:null,isCurrent:()=>!1,dispose:()=>{}}:y.prepareIdleShadowRegion({receiverBounds:B.receiverBounds,casterBounds:B.casterBounds,terrainLevel:te},ee)}}),E.aborted||Qe.publish())}}}});let qe=null,ai="";const Yr=(h,y,T)=>{const E=`${h}:${y}`;E!==ai&&(ai=E,console.error(`[SHADOW] Atmospheric update rejected; retaining last valid frame (${h}: ${y})`,{phase:h,reason:y,...T}))},al=()=>{ai=""},Oe=()=>{Ae.cancel(),It+=1,Dt+=1},Gt=mg(t,h=>O.setLocationLabelColor(h),()=>b,()=>P),Nt=h=>{const y={longitude:ce.observer.longitude,latitude:ce.observer.latitude,altitudeMeters:pn},T=Ff(h.instant,y,ce);if(T)return Yr("sunlight input",T,{observer:y,skyReference:ce}),R;K.ensure(()=>{if(F||!f)return;Oe();const W=Nt(f);W&&Gt.apply(W),t.triggerRepaint()},I),K.ensureSky(()=>{F||!f||(Oe(),Nt(f),t.triggerRepaint())});let E;try{E=K.evaluate(h.instant,y,I,ce)}catch(W){return Yr("sunlight generation","generator threw",{observer:y,error:W}),R}const ne=Bf(E);return ne?(Yr("sunlight output",ne,{observer:y,sample:E}),R):(al(),R=E,w.atmosphericSky.update(E.skyFrame,K.skyTextures),ag(w,E),Bo(w,E.directionToSun.clone().transformDirection(me()),E.radiance,Vr),E)};N=h=>{F||(Ae.cancel(),J==null||J.invalidateContent(h),w.controller.invalidate(),w.dirty=!0)};const gt=new Map,vt=()=>{const h=_e(t);return j&&!h.includes(j)?[j,...h]:h};let zt=null,St=null,Ye=null,yt=null,Vs=[];const js=()=>vt().flatMap(h=>{var y;return U(h,((y=h.getActiveTileVolumes)==null?void 0:y.call(h))??[])}),dr=()=>zt??js(),Ys=(h,y=fn*4)=>{if(!ae())return;const T=dr(),E=M(),ne=h?Ao(h,T,E):Math.max(E,...T.filter(({loadReason:B})=>B!==ir.SHADOW).map(({errorPixels:B})=>B).filter(B=>Number.isFinite(B)));let W=1/0;for(const B of T){if(B.loadReason===ir.SHADOW||h&&(B.minimum[0]>=h.max.x||B.maximum[0]<=h.min.x||B.minimum[2]>=h.max.z||B.maximum[2]<=h.min.z))continue;const ee=B.geometricError,te=B.errorPixels;ee!==void 0&&te!==void 0&&Number.isFinite(ee)&&Number.isFinite(te)&&ee>0&&te>0&&(W=Math.min(W,ee/te))}return Op({stageErrorPixels:ne,targetErrorPixels:E,groundTexelTargetMeters:y,finalBiasMeters:fn,maximumCoarseBiasMeters:gg,metersPerPixel:Number.isFinite(W)?W:0})},$s=h=>{const y=zt,T=St,E=Ye,ne=yt;if(zt=y??js(),St=T??new Map,Ye=E??new Map,yt=ne??new Map,!y){const W=Dp(Vs,zt);W.length>0&&(J==null||J.invalidateContent(W),fr.length=0),Vs=zt}try{return h()}finally{zt=y,St=T,Ye=E,yt=ne}};let Pt=null,hr=null,oi=Number.NEGATIVE_INFINITY,ci=!1;const Ks=new WeakMap,ol=h=>{var E,ne,W;if(!h)return"none";const y=t.getCenter(),T=t.getCanvas();return[Math.round(y.lng*1e7),Math.round(y.lat*1e7),Math.round((((E=t.getZoom)==null?void 0:E.call(t))??0)*1e4),Math.round((((ne=t.getBearing)==null?void 0:ne.call(t))??0)*1e3),Math.round((((W=t.getPitch)==null?void 0:W.call(t))??0)*1e3),`${T.clientWidth||T.width}x${T.clientHeight||T.height}`,(f==null?void 0:f.azimuthDegrees)??"no-sun",(f==null?void 0:f.elevationDegrees)??"no-sun",w.shadowQuality].join(";")},mr=h=>{var ee,te,Z,Te,ge,ye;if(b){const $=performance.now();if($-oi<Tg){ci=!0;return}oi=$}hr=h,ci=!1;const y=ol(h),T=k?we(k):null,E=h&&T?new Br().setFromProjectionMatrix(new re().multiplyMatrices(T.projectionMatrix,T.matrixWorldInverse),T.coordinateSystem,T.reversedDepth):null,ne=new Be,W=E?U(j,((ee=j==null?void 0:j.getActiveTileVolumes)==null?void 0:ee.call(j))??[]).filter($=>(ne.min.fromArray($.minimum),ne.max.fromArray($.maximum),E.intersectsBox(ne))):void 0,B=[..._e(t),...j?[j]:[]];for(const $ of new Set(B)){if((te=$.setShadowStagePresentationGate)==null||te.call($,!1),!$.providesTerrain){$===j?(Z=$.setErrorTarget)==null||Z.call($,(s==null?void 0:s.errorTargetPixels)??xi):(Te=$.setErrorTargetOverride)==null||Te.call($,_),(ge=$.setShadowView)==null||ge.call($,h?{...h,terrainReceivers:W}:null);continue}Ks.get($)!==y&&(Ks.set($,y),(ye=$.setShadowView)==null||ye.call($,h))}},li=h=>{var y;Pt=h;for(const T of new Set([..._e(t),...j?[j]:[]]))(y=T.setLiveShadowView)==null||y.call(T,h);P||mr(h)};let it=!o;o&&(w.shadowQuality=Jt.FPS_120);let ui={},Le=wi(Ti(ui,o),w.shadowQuality),st=null;const $r=()=>({format:Le.shadowBufferFormat,msaaSamples:Le.shadowBufferLayout===Ea.TILED?0:Wp(Le,(Le.shadowBufferFormat===er.SDR_8?st==null?void 0:st.sdrSamples:st==null?void 0:st.hdrSamples)??[0,2,4])});let Wt=$r(),Xe=0,di=!1,Kr=!1;const fr=[];let Ze=!0,hi=[],qs="",at=Ki(w.shadowQuality),qr=Number.POSITIVE_INFINITY,Vt=!0,Ot=Mo(4096);w.controller.setMaxShadowMapSize(Ot.maxShadowMapSize);let J=null,mi=null,bt=[];const Fe=()=>Le.shadowBufferLayout===Ea.TILED,pr=()=>{J==null||J.dispose(),J=null,mi=null,bt=[]},Qe=jp(t,()=>({bufferLayout:Le.shadowBufferLayout,sunDiscSamples:Le.shadowSunDiscSamples,tiledStats:Fe()?(J==null?void 0:J.stats)??null:null}));w.controller.setSoftSun(it);const gr=(h,y)=>Math.round(h/y)*y,cl=h=>{var T,E,ne,W;const y=t.getCenter();return[gr(y.lng,1e-7),gr(y.lat,1e-7),gr(((T=t.getZoom)==null?void 0:T.call(t))??0,1e-4),gr(((E=t.getBearing)==null?void 0:E.call(t))??0,.001),gr(((ne=t.getPitch)==null?void 0:ne.call(t))??0,.001),`${h.viewport.x}x${h.viewport.y}`,(W=h.cssViewport)==null?void 0:W.toArray().join("x")].join(";")},vr=(h=!0,y=!0,T)=>{var te,Z,Te,ge;const E=t.getCenter(),ne=(j==null?void 0:j.getElevation(E.lng,E.lat))??0,W=(Z=(te=O.layer).projectLngLatToScene)==null?void 0:Z.call(te,[E.lng,E.lat],ne);if(!W){f&&Nt(f),y&&t.triggerRepaint();return}w.center.copy(W).applyMatrix4(me()),qe??(qe=rl(w.scene,W.y));const[B,ee]=qe;if(T){const ye=Xp(we(T),B,ee,w.center);if(ye.length>0){const $=new Be().setFromPoints(ye).getSize(new x),be=Math.max(...ye.map(Yt=>Yt.distanceTo(w.center)));w.sunVectorLengthMeters=Math.min($.x,$.z)*sl,w.shadowAreaMeters=Math.max(r??0,Sg,be*2),hi=ye}}else Ze=!0;if(w.shadowCameraOffsetMeters=Math.max(il,w.shadowAreaMeters*1.5),w.receiverWorldPoints=hi,w.minimumElevationMeters=B,w.maximumElevationMeters=ee,w.dirty=!0,f&&(h||!R))Nt(f);else{w.lightTarget.position.copy(w.center);for(const ye of w.controller.lights)ye.target.position.copy(w.center),ye.target.updateMatrixWorld(!0);(Te=w.sunVector)==null||Te.root.position.copy(w.center),(ge=w.sunVector)==null||ge.root.updateMatrixWorld(!0)}y&&t.triggerRepaint()},jt={id:"shadow-simulation-controller",originLngLat:[t.getCenter().lng,t.getCenter().lat],root:new bs,updatePriority:wg,update(h){var Qr,Jr,en;k=h;const{localFrame:y}=h;y&&y.revision!==pe&&(pe=y.revision,ce=z(y.lngLat,y.sceneFromLocalRotation),R&&(R=kf(R,ce),w.atmosphericSky.update(R.skyFrame,K.skyTextures)));const T=(Jr=(Qr=O.layer).getRenderer)==null?void 0:Jr.call(Qr);T&&!st&&(st=zp(T),Wt=$r(),Ot=Mo(Math.min(st.maxTextureSize,st.maxRenderbufferSize)),w.controller.setMaxShadowMapSize(Ot.maxShadowMapSize)),qr=Gp(Ot.maxAccumulationPixels,Wt),Vt=h.viewport.x*h.viewport.y<=qr,at=qi(at,performance.now(),P,{enabled:Le.shadowAdaptiveQuality,allowCadenceReduction:!Fe()});const E=Math.max(0,h.lodCamera.position.y-h.lookTarget.y),ne=pn+E,W=ce.scenePosition.y+E;![...h.lodCamera.matrixWorld.elements,...h.lodCamera.projectionMatrix.elements].every(Number.isFinite)||!Number.isFinite(ne)||!Number.isFinite(W)?Yr("render camera","local Three.js camera matrix or altitude is invalid",{altitudeMeters:ne,cameraHeightAboveTargetMeters:E,matrixWorld:h.lodCamera.matrixWorld.elements,projectionMatrix:h.lodCamera.projectionMatrix.elements}):(w.atmosphericSky.updateViewCamera(h.lodCamera),w.atmosphericSky.updateObserverScenePosition(pt.set(ce.scenePosition.x,W,ce.scenePosition.z)));const ee=cl(h);if((Ze||ee!==qs)&&(performance.now(),qs=ee,qe=P?qe??[w.minimumElevationMeters,w.maximumElevationMeters]:$p(w.scene,_e(t),h.renderCamera,w.center.y),vr(!1,!1,h),Ze=!1),!w.dirty)return;w.sunVectorVisible&&w.sunVector&&w.sunVector.root.cone.position.y!==w.sunVectorLengthMeters&&Bo(w,w.directionToSun,w.sunColor,w.sunIntensity),It+=1;const te=dr(),Z=te.flatMap(({minimum:Rt,maximum:Je})=>uc(we(h),new Be(new x(...Rt),new x(...Je))));if(w.receiverWorldPoints=Z.length>0?Z:hi,w.receiverWorldPoints.length===0||!f){li(null),Qe.setSnapshot(null),Yi(t);return}if(Fe()){bt=Cd(te.filter(({loadReason:Je})=>Je!==ir.SHADOW).map(({id:Je,minimum:Kt,maximum:qt,receiverObjectId:ot})=>({id:Je,receiverObjectId:ot,bounds:new Be(new x(...Kt),new x(...qt))})));const Rt=bd(bt,we(h));Rt.length>0&&(w.receiverWorldPoints=[...Rt])}const Te=Co(Ot.maxShadowMapSize,w.shadowQuality,h.viewport.x*h.viewport.y,P&&ae()?at.depthScale:1),ge=h.cssViewport??h.viewport,ye=Co(Ot.maxShadowMapSize,w.shadowQuality,ge.x*ge.y,P?at.depthScale:1),$=w.controller.update({maxReceiverBiasMeters:Ys(),receiverTexelMeters:ae()?void 0:iu(t.getZoom(),su(((en=j==null?void 0:j.originLngLat)==null?void 0:en[1])??t.getCenter().lat),{tileSize:512})*Mt[w.shadowQuality].shadowTexelErrorPixels,mountedShadowCamera:!ae(),rasterKey:ae()?void 0:String(t.getZoom()),receiverWorldPoints:w.receiverWorldPoints,receiverAnchorWorldPosition:ae()?w.center:new x,minimumElevationMeters:w.minimumElevationMeters,maximumElevationMeters:w.maximumElevationMeters,directionToSun:w.directionToSun,color:w.sunColor,intensity:w.sunIntensity,shadowIntensity:w.shadowIntensity,quality:w.shadowQuality,mapTexelBudget:Te,casterMapTexelBudget:ye,groundTexelFit:ae()?Le.shadowGroundTexelFit:!1,stabilizeMapSize:P});if(w.dirty=!1,!$){li(null),Qe.setSnapshot(null),Yi(t);return}const be=$.camera,Yt=w.controller.lights[0].shadow.camera,$t=R==null?void 0:R.skyFrame.directionToSunECEF;li({camera:Yt,directionToSunECEF:$t?[$t.x,$t.y,$t.z]:void 0,casterAngularRadiusRadians:it?Or:0,shadowMapSize:{width:(be.rightMeters-be.leftMeters)/$.casterMetersPerTexel[0],height:(be.topMeters-be.bottomMeters)/$.casterMetersPerTexel[1]}});const vi=gs(t);if(be&&vi){h.lodCamera.updateMatrixWorld(!0),h.lodCamera.updateProjectionMatrix();const Rt=vt().flatMap(Je=>{var Kt;return(((Kt=Je.getActiveTileVolumes)==null?void 0:Kt.call(Je))??[]).map(({id:qt,loadReason:ot,minimum:tn,maximum:pl})=>({id:qt,loadReason:ot,minimum:tn,maximum:pl}))});Qe.setSnapshot({bufferLayout:Le.shadowBufferLayout,sunDiscSamples:Le.shadowSunDiscSamples,tiledStats:null,cameraRangeMeters:Yt.position.distanceTo(w.controller.lights[0].target.position),leftMeters:be.leftMeters,rightMeters:be.rightMeters,bottomMeters:be.bottomMeters,topMeters:be.topMeters,nearMeters:be.nearMeters,farMeters:be.farMeters,projectionMatrixElements:be.projectionMatrixElements,shadowMapWidth:be.shadowMapWidth,shadowMapHeight:be.shadowMapHeight,minimumElevationMeters:w.minimumElevationMeters,maximumElevationMeters:w.maximumElevationMeters,sceneAnchorPositionElements:w.center.toArray(),mainCamera:{viewMatrixElements:[...h.lodCamera.matrixWorldInverse.elements],projectionMatrixElements:[...h.lodCamera.projectionMatrix.elements],nearMeters:h.lodCamera.near,farMeters:h.lodCamera.far,viewportWidth:h.viewport.x,viewportHeight:h.viewport.y},tileVolumes:Rt,shadow:$,atmosphericSunlight:R?{azimuthDegrees:R.azimuthDegrees,elevationDegrees:R.elevationDegrees,relativeIntensity:R.relativeIntensity,color:`#${R.color.getHexString()}`,transmittanceReady:R.atmosphericTransmittanceReady,irradianceReady:R.atmosphericIrradianceReady}:null}),Qe.publish()}},dispose:()=>{}};O.layer.addRuntime(jt);const Sr=()=>Le.shadowSunDiscSamples,Xs=()=>{var T,E;if(!Fe()||!k||w.directionToSun.y<=0)return null;const h=(E=(T=O.layer).getRenderer)==null?void 0:E.call(T);if(!h)return null;let y=!1;if(!J||mi!==h){const ne=bt;pr(),bt=ne,mi=h,J=new Cp(w.scene,h,{light:w.controller.lights[0],sky:w.atmosphericSky.mesh,overlay:w.sunVectorRoot,frame:w.frame,maximumMapSize:Ot.maxShadowMapSize,isCorridorReady:(W,B,ee)=>{const te=ji(W,B,ee),Z=St==null?void 0:St.get(te);if(Z!==void 0)return Z;const Te=vt().every(ge=>{var ye;return((ye=ge.isShadowRegionReady)==null?void 0:ye.call(ge,W,B,ee))??(ge.getRequestDemand?ge.getRequestDemand()===0:!ge.providesTerrain||!yr(t))});return St==null||St.set(te,Te),Te},receiverStageError:W=>{const B=ji(W),ee=yt==null?void 0:yt.get(B);if(ee!==void 0)return ee;const te=Ao(W,dr(),ae()?M():(s==null?void 0:s.errorTargetPixels)??xi);return yt==null||yt.set(B,te),te},receiverBiasLimit:(W,B)=>Ys(W,B)??fn,onPresentedPages:(W,B)=>{var te;const ee=Np(dr(),B.map(({id:Z,receiverBounds:Te})=>({id:Z,bounds:Te})),W.map(({id:Z,receiverBounds:Te})=>({id:Z,bounds:Te})));if(ee.length!==0)for(const Z of vt())(te=Z.acknowledgeShadowStage)==null||te.call(Z,ee)},corridorRevision:(W,B,ee)=>{var ye;const te=ji(W,B,ee),Z=Ye==null?void 0:Ye.get(te);if(Z!==void 0)return Z;const Te=[];for(const $ of vt()){if($===jt)continue;const be=(ye=$.getShadowRegionRevision)==null?void 0:ye.call($,W,B,ee);if(!be)return Ye==null||Ye.set(te,null),null;Te.push(JSON.stringify([$.id,be]))}const ge=Te.length?JSON.stringify(Te.sort()):null;return Ye==null||Ye.set(te,ge),ge},dateTimeKey:()=>(f==null?void 0:f.instant.toISOString())??null,worldBasis:()=>{const W=O.layer.projectSceneToLngLat([0,0,0]);if(!W)throw new Error("Shared scene origin is not initialized");const B=Iu.MercatorCoordinate.fromLngLat(W,0);return Pp(B.x,B.y,B.meterInMercatorCoordinateUnits())},requestRepaint:()=>t.triggerRepaint(),visualEpoch:()=>Dt,auditCorridors:W=>{const B=dr(),ee=vt();return W.map(({id:te,casterBounds:Z,receiverBounds:Te})=>Lp({id:te,casterBounds:Z,sunElevationDegrees:(f==null?void 0:f.elevationDegrees)??0,volumes:B,regions:ee.flatMap(ge=>{var $;const ye=($=ge.getShadowRegionDiagnostics)==null?void 0:$.call(ge,Z,void 0,Te);return ye?[ye]:[]})}))},runIdleRender:W=>{var B,ee;return((ee=(B=O.layer).runIdleRender)==null?void 0:ee.call(B,W))??!1}}),y=!0}return!P||y?J.update(bt,k,{maxReceiverBiasMeters:ae()?fn:void 0,directionToSun:w.directionToSun,color:w.sunColor,intensity:w.sunIntensity,shadowIntensity:w.shadowIntensity},Mt[w.shadowQuality].shadowTexelErrorPixels,we(k)):J.updatePresentation(k,we(k)),J},ll=Ip(),Xr=()=>Fe()&&ll(vt()),Zs={onSettled:Ae.onSettled,onPresented:()=>{var y;const h=performance.now();for(const T of _e(t))(y=T.onShadowPresented)==null||y.call(T,h)},get options(){return Wt},get maxRenderTargetPixels(){return qr},get rounds(){return Sr()},epoch:()=>It,visualEpoch:()=>Dt,pending:()=>Vt&&it&&!b&&(!Q||Xr()||!Fe()&&!Ee()||!Fe()&&yr(t)||P||!Fe()&&Xe!==0),active:()=>Vt&&it&&Q&&!Xr()&&(Fe()||Ee())&&(Fe()||!yr(t))&&!P&&!b&&(Fe()||Xe===0)&&f!==null&&Pt!==null&&w.receiverWorldPoints.length>0,retainSettledFrame:()=>!b&&Vt&&it&&f!==null&&Pt!==null&&w.receiverWorldPoints.length>0,prepareRound:h=>{Fe()||w.controller.applySunDiscSample(h,Sr())},finishRound:()=>w.controller.restoreSunDiscCenter(),get renderProgressive(){if(Fe())return(h,y)=>!it||b||!Vt?null:$s(()=>{if(Xr())return null;const T=Xs();if(!T)return null;const E=T.renderProgressive(h,{...y,samples:Sr(),maxRenderTargetPixels:qr,options:Wt});return Qe.publish(),E})},renderScene:(h,y)=>!it||b||!Fe()?!1:$s(()=>{if(Xr())return!1;const T=Xs();if(!T)return!1;const E=T.render(h,y,Sr(),!P);return Qe.publish(),E})};(ga=(pa=O.layer).setAccumulationController)==null||ga.call(pa,Zs);const Zr=()=>{qe=null,Ze=!0,vr()};H=h=>{N(h),Zr()};const Qs=()=>{Ae.cancel(),J==null||J.pausePending(),at=qi(at,performance.now(),!1),P=!0,Ze=!0},fi=()=>{Ae.cancel(),Ze=!0},Js=()=>{P=!1,at=qi(at,performance.now(),!1),di?(di=!1,gi()):Zr(),R&&Gt.flush(R),hr!==Pt&&mr(Pt)},ea=()=>{fi(),t.triggerRepaint()};t.on(xe.MOVE_START,Qs),t.on(xe.MOVE,fi),t.on(xe.MOVE_END,Js),t.on(xe.RESIZE,ea);const ta=()=>{var h,y,T;if(!(F||!d)){d=!1,j&&((y=(h=O.layer).setRuntimePresentationHeld)==null||y.call(h,j.id,!1)),w.atmosphericSky.setHeld(!1),O.setMapStylePresentation(!0),p.refresh();for(const E of _e(t))(T=E.setShadowSimulationStyle)==null||T.call(E,v);Oe(),w.controller.invalidate(),w.dirty=!0,t.triggerRepaint()}},pi=h=>{h.ready.then(y=>{F||j!==h||(ta(),y&&(Q=!0,Zr(),t.triggerRepaint()))})},ra=()=>{var E,ne,W,B,ee,te;const h=_e(t).filter(Z=>Z.providesTerrain);if(h.length!==Se.length||h.some(Z=>!Se.includes(Z))){Se=h,pr(),(ne=(E=O.layer).setAccumulationController)==null||ne.call(E,null),(B=(W=O.layer).setAccumulationController)==null||B.call(W,Zs);for(const Z of w.controller.lights)Z.shadow.map&&(At(Z.shadow.map),Z.shadow.map=null);Oe()}const y=ae();if(!s)return;if(y){Ae.cancel(),Q=!0;const Z=j;j=null,Z&&O.layer.hasRuntime(Z.id)&&O.layer.removeRuntime(Z.id),qe=null,Ze=!0,ta();return}if(j)return;const T=Ne();T&&(Ae.cancel(),Q=!1,j=T,T.setMaterialColor(`#${V.getHexString()}`),T.setShadowView(hr),d=!0,w.atmosphericSky.setHeld(!0),(te=(ee=O.layer).setRuntimePresentationHeld)==null||te.call(ee,T.id,!0),O.layer.addRuntime(T),pi(T),qe=null,Ze=!0)};j&&pi(j),vr();const na=()=>{if(F)return;const h=new Set(nu(t));for(const[y,T]of gt)h.has(y)||(O.layer.removeRuntime(T.runtime.id),gt.delete(y));for(const y of h){const T=gt.get(y);if(T){T.sync();continue}if(!y.scene)continue;const E=rg(O.layer,y,v);E&&gt.set(y,E)}Qt(O.layer.getScene(),ae()),Zr(),t.triggerRepaint()},ul=Zl(t,na);na(),g();const ia=new WeakSet,gi=()=>{var h,y,T;if(!F){Xe&&(window.clearTimeout(Xe),Xe=0),Kr?J==null||J.invalidateContent():fr.length>0&&(J==null||J.invalidateContent(fr)),Kr=!1,fr.length=0,Ae.cancel(),ra(),p.refresh(),g();for(const E of _e(t))E.providesTerrain&&((h=E.setErrorTargetOverride)==null||h.call(E,_),(!C.has(E)||C.get(E)!==D)&&((y=E.setCacheBudget)==null||y.call(E,D),C.set(E,D))),d||(T=E.setShadowSimulationStyle)==null||T.call(E,v),ia.has(E)||(Qt(E.root,ae()),ia.add(E));mr(hr),gt.size>0&&Qt(O.layer.getScene(),ae()),w.controller.invalidate(),w.dirty=!0,Ze=!0,qe=null,t.triggerRepaint()}},dl=ec(t,h=>{if(F)return;const y=h==null?void 0:h.bounds;if(h===void 0){const T=_e(t).filter(E=>E.providesTerrain);(T.length!==Se.length||T.some(E=>!Se.includes(E)))&&(ra(),p.refresh(),g())}for(const T of(h==null?void 0:h.roots)??[])Qt(T,ae());if((y==null?void 0:y.length)===0){t.triggerRepaint();return}if(y===void 0?Kr=!0:y.length>0&&fr.push(...y.map(T=>T.clone())),Ae.cancel(),y===void 0&&vt().some(T=>T!==jt&&!T.getActiveTileVolumes)&&(Kr=!0),P){di=!0,t.triggerRepaint();return}t.triggerRepaint(),!Xe&&(Xe=window.setTimeout(()=>{Xe=0,gi()},vg))}),hl=Ql(t,()=>{yr(t)&&Ae.cancel(),F||t.triggerRepaint()});gi();const sa=h=>{const y=R??Nt(h);y&&Gt.apply(y)},ml=h=>{(f==null?void 0:f.instant.getTime())!==h.instant.getTime()&&(J==null||J.cancelPending(!0),Oe(),f=h,vr(),sa(h))},aa=()=>{F||f&&sa(f)};t.on(xe.STYLE_LOAD,aa);const oa=()=>{Qe.markStale(),w.dirty=!0,t.triggerRepaint()},fl=Vp(t,h=>{h?oa():Qe.reset()});return{updateSolarPosition:ml,updateMeshCacheBudget(h){var T;o&&(h=Math.min(h??_i,_i));const y=h!==void 0&&Number.isFinite(h)&&h>0?h:void 0;if(!(D===y&&_e(t).filter(E=>E.providesTerrain).every(E=>C.has(E)&&C.get(E)===y))){D=y;for(const E of _e(t))E.providesTerrain&&((T=E.setCacheBudget)==null||T.call(E,y),C.set(E,y));t.triggerRepaint()}},updateTerrain(h){if(s===h||(Ae.cancel(),s=h,!h||ae()))return;const y=j,T=Ne(y==null?void 0:y.originLngLat);T&&(T.setMaterialColor(`#${V.getHexString()}`),T.setShadowView(hr),y&&T.adoptPresentation(y),j=T,O.layer.addRuntime(T),y&&O.layer.removeRuntime(y.id),pi(T),qe=null,Ze=!0,Oe(),H(),t.triggerRepaint())},updateTerrainColor(h){const y=new He(h);V.equals(y)||(Oe(),j==null||j.setMaterialColor(h),w.atmosphericSky.updateGroundAlbedo(y),V=y)},updateMeshErrorTarget(h){var y;if(_!==h){_=h;for(const T of _e(t))(y=T.setErrorTargetOverride)==null||y.call(T,h);t.triggerRepaint()}},updateBuildingAppearance(h){var y;if(!(v.fullOpacity===h.fullOpacity&&v.uniformColor===h.uniformColor&&(v.uniformColorMix??1)===(h.uniformColorMix??1)&&(v.textureSaturation??1)===(h.textureSaturation??1)&&(v.textureBrightness??1)===(h.textureBrightness??1)&&(v.textureColorCorrection??!1)===(h.textureColorCorrection??!1))){Oe(),J==null||J.invalidateContent(),v=h;for(const T of gt.values())T.updateBuildingAppearance(h);for(const T of _e(t))d||(y=T.setShadowSimulationStyle)==null||y.call(T,h);Qt(O.layer.getScene(),ae()),w.controller.invalidate(),w.dirty=!0,t.triggerRepaint()}},updateShadowQuality(h){o&&(h=Jt.FPS_120),w.shadowQuality!==h&&(Oe(),w.shadowQuality=h,Le=wi(Ti(ui,o),h),Wt=$r(),at=Ki(h),w.dirty=!0,vr(),w.controller.invalidate())},updateRenderQuality(h){h=Ti(h,o);const y=Le,T=wi(h,w.shadowQuality);ui={...h},Le=T;const E=y.shadowAdaptiveQuality!==T.shadowAdaptiveQuality;(E||y.shadowBufferLayout!==T.shadowBufferLayout)&&(at=Ki(w.shadowQuality)),!(!E&&y.shadowBufferLayout===T.shadowBufferLayout&&y.shadowBufferFormat===T.shadowBufferFormat&&y.shadowSunDiscSamples===T.shadowSunDiscSamples&&y.shadowMsaaSamples===T.shadowMsaaSamples&&y.shadowGroundTexelFit===T.shadowGroundTexelFit)&&(Wt=$r(),Oe(),y.shadowBufferLayout!==T.shadowBufferLayout&&(pr(),Ze=!0),(E||y.shadowGroundTexelFit!==T.shadowGroundTexelFit||y.shadowBufferLayout!==T.shadowBufferLayout)&&(w.dirty=!0,w.controller.invalidate()),Qe.publish(),t.triggerRepaint())},updateSoftSunShadows(h){h=h&&!o,it!==h&&(Oe(),it=h,pr(),w.controller.setSoftSun(h),w.controller.invalidate(),w.dirty=!0,t.triggerRepaint())},updateTimeAnimating(h){b!==h&&(Ae.cancel(),b=h,h&&(J==null||J.pausePending()),h||(Gt.flush(),oi=Number.NEGATIVE_INFINITY,ci&&!P&&mr(Pt),w.dirty=!0),t.triggerRepaint())},refreshProjectionDebug:oa,updateShadowIntensity(h){const y=Ue(h,0,1);if(S!==y){Oe(),S=y,w.shadowIntensity=S;for(const T of w.controller.lights)T.shadow.intensity=S;t.triggerRepaint()}},updateMapStyleContentVisibility(h){u!==h&&(u=h,oe(),t.triggerRepaint())},updateMapStyleElevationVisibility(h,y){O.setMapStyleElevationVisibility(h,y),t.triggerRepaint()},updateMapStyleLabelOverlayVisibility(h){O.setPointLabelOverlayVisible(h),t.triggerRepaint()},updateSunDebugVectorVisibility(h){w.sunVectorVisible!==h&&(Oe(),w.sunVectorVisible=h,w.sunVectorRoot.visible=h&&!!f,h?(w.frame.add(w.sunVectorRoot),Hr(async()=>{const{buildSunVector:y}=await import("./shadow-sun-vector-DCm9PqHX.js");return{buildSunVector:y}},__vite__mapDeps([10,1,2,3,4,5,6,7,8,9])).then(({buildSunVector:y})=>{if(F||!w.sunVectorVisible||w.sunVector)return;const T=y();w.sunVector=T,w.sunVectorRoot.add(T.root),T.update(w.center,w.directionToSun,w.sunVectorLengthMeters),T.root.visible=!0,w.sunVectorRoot.visible=!!f,t.triggerRepaint()}).catch(y=>{F||console.error("Unable to load sun-vector diagnostics",y)})):(w.frame.remove(w.sunVectorRoot),w.sunVector&&(w.sunVectorRoot.remove(w.sunVector.root),w.sunVector.dispose(),w.sunVector=null)),t.triggerRepaint())},updateAtmosphericLutUsage(h){I.useTransmittanceLut===h.useTransmittanceLut&&I.useIrradianceLut===h.useIrradianceLut||(Oe(),I={...I,...h},R=null,f&&(Nt(f),N()),t.triggerRepaint())},updateSunlightTint(h){const y=Number.isFinite(h)?Ue(h,0,1):1;if((I.sunlightTint??1)!==y){if(Oe(),I={...I,sunlightTint:y},R=null,f){const T=Nt(f);T&&Gt.apply(T)}t.triggerRepaint()}},dispose(){var h,y,T,E,ne,W;if(!F){F=!0,Ae.dispose(),fl(),pr(),Qe.dispose(),Xe&&window.clearTimeout(Xe),Gt.dispose(),Yi(t),t.off(xe.STYLE_LOAD,aa),t.off(xe.MOVE_START,Qs),t.off(xe.MOVE,fi),t.off(xe.MOVE_END,Js),t.off(xe.RESIZE,ea),ul(),dl(),hl(),Pt=null,mr(null);for(const B of _e(t))(h=B.setShadowSimulationStyle)==null||h.call(B,null),(y=B.setErrorTargetOverride)==null||y.call(B,null);for(const B of gt.values())O.layer.hasRuntime(B.runtime.id)&&O.layer.removeRuntime(B.runtime.id);gt.clear();try{Y==null||Y()}catch{}Y=null,(E=(T=O.layer).setMapStyleProjectionVisible)==null||E.call(T,!0),p(),O.layer.hasRuntime(jt.id)&&O.layer.removeRuntime(jt.id),j&&O.layer.hasRuntime(j.id)&&O.layer.removeRuntime(j.id),K.dispose(),og(w),(W=(ne=O.layer).setAccumulationController)==null||W.call(ne,null),O.release();try{t.isStyleLoaded()&&t.setLight(l)}catch{}}}}},xg=({tiledShadows:t=!1,libreMap:e,shadowAreaMeters:r,terrain:n,mapLibreTerrain:i,terrainQuality:a,location:o,state:s,dateState:c,setDateState:l})=>{const u=G.useRef(null),d=ud(e),m=wd({dateState:c,setDateState:l,location:o,shadowState:s,onFrame:S=>{var _;s.enabled&&((_=u.current)==null||_.updateSolarPosition(xn(S,o)))}}),p=G.useMemo(()=>ou(n?{...n,geometryProjection:s.terrainGeometryProjection??n.geometryProjection??"ecef"}:void 0,ba(s.shadowQuality),s.terrainErrorTarget),[n,s.shadowQuality,s.terrainErrorTarget,s.terrainGeometryProjection]),g=G.useRef(p);g.current=p;const[f,v]=G.useState(0);return G.useEffect(()=>{if(!e||!s.enabled)return;let S=null,_=null,M=null;const D=()=>{e.off(xe.STYLE_DATA,C),e.off(xe.STYLE_LOAD,C),e.off(xe.IDLE,C)},C=()=>{S||_!==null||M!==null||!e.isStyleLoaded()||(_=requestAnimationFrame(()=>{_=null,M=setTimeout(()=>{M=null,e.isStyleLoaded()&&(D(),S=_g(e,{shadowAreaMeters:r,terrain:g.current,mapLibreTerrain:i,terrainQuality:a}),u.current=S,v(R=>R+1))},0)}))};return e.on(xe.STYLE_DATA,C),e.on(xe.STYLE_LOAD,C),e.on(xe.IDLE,C),C(),()=>{D(),_!==null&&cancelAnimationFrame(_),M!==null&&clearTimeout(M),u.current=null,S==null||S.dispose(),S=null}},[e,r,s.enabled,i,a]),G.useEffect(()=>{var S;(S=u.current)==null||S.updateTerrain(p)},[p,f]),G.useEffect(()=>{var _;if(!s.enabled)return;const S=m.current??c;(_=u.current)==null||_.updateSolarPosition(xn(S,o))},[m,c,o,s.enabled,f]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateShadowQuality(ba(s.shadowQuality)))},[s.enabled,s.shadowQuality,f]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateRenderQuality({shadowAdaptiveQuality:s.shadowAdaptiveQuality,shadowBufferLayout:t?s.shadowBufferLayout:void 0,shadowBufferFormat:s.shadowBufferFormat,shadowSunDiscSamples:s.shadowSunDiscSamples,shadowMsaaSamples:s.shadowMsaaSamples,shadowGroundTexelFit:s.shadowGroundTexelFit}))},[s.enabled,t,s.shadowAdaptiveQuality,s.shadowBufferLayout,s.shadowBufferFormat,s.shadowSunDiscSamples,s.shadowMsaaSamples,s.shadowGroundTexelFit,f]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateMeshErrorTarget(s.meshErrorTarget??null))},[s.enabled,s.meshErrorTarget,f]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateMeshCacheBudget(s.meshCacheBudgetBytes))},[s.enabled,s.meshCacheBudgetBytes,f]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateSoftSunShadows(s.softSunShadows??!0))},[s.enabled,s.softSunShadows,f]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateTimeAnimating((s.isAnimating??!1)||d))},[s.enabled,s.isAnimating,d,f]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateShadowIntensity(s.shadowIntensity??tc))},[s.enabled,s.shadowIntensity,f]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateMapStyleContentVisibility(s.showMapStyleContent??!0))},[s.enabled,s.showMapStyleContent,f]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateMapStyleLabelOverlayVisibility((s.showMapStyleContent??!0)&&(s.showMapStyleLabels??!0)))},[s.enabled,s.showMapStyleContent,s.showMapStyleLabels,f]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateMapStyleElevationVisibility(s.showMapStyleElevationLines??!0,s.showMapStyleElevationLabels??!0))},[s.enabled,s.showMapStyleElevationLines,s.showMapStyleElevationLabels,f]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateSunDebugVectorVisibility((s.showProjectionDebugView??!1)&&(s.showSunDebugVector??!0)))},[s.enabled,s.showProjectionDebugView,s.showSunDebugVector,f]),G.useEffect(()=>{if(!e)return;const S=s.enabled&&(s.showProjectionDebugView??!1)&&(s.showTileBounds??!0);if(!S)return;const _=new Set,M=()=>{var R;const C=_e(e);for(const I of _)C.includes(I)||_.delete(I);for(const I of C)_.has(I)||((R=I.setTileBoundsVisible)==null||R.call(I,S),_.add(I))};M();const D=ec(e,M);return()=>{var C;D();for(const R of _e(e))(C=R.setTileBoundsVisible)==null||C.call(R,!1)}},[e,f,s.enabled,s.showProjectionDebugView,s.showTileBounds]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateAtmosphericLutUsage({useTransmittanceLut:s.useTransmittanceLut??!0,useIrradianceLut:s.useSkyIrradianceLut??!0}))},[s.enabled,s.useSkyIrradianceLut,s.useTransmittanceLut,f]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateSunlightTint(s.sunlightTint??rc))},[s.enabled,s.sunlightTint,f]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateTerrainColor(s.terrainColor??Jo))},[s.enabled,s.terrainColor,f]),G.useEffect(()=>{var S;s.enabled&&((S=u.current)==null||S.updateBuildingAppearance({fullOpacity:s.buildingsFullOpacity??!0,uniformColor:s.buildingColor??cu,uniformColorMix:Ue(s.buildingColorMix??lu,0,1),textureColorCorrection:s.meshTextureColorCorrection??!0,textureSaturation:Ue(s.meshTextureSaturation??uu,0,1),textureBrightness:Ue(s.meshTextureBrightness??du,mu,hu)}))},[s.buildingColor,s.buildingColorMix,s.buildingsFullOpacity,s.enabled,s.meshTextureSaturation,s.meshTextureBrightness,s.meshTextureColorCorrection,f]),null},Eg=t=>({...t,animationMode:nt.DAY,animationSpeed:4,isAnimating:!1,shadowIntensity:tc,meshTextureColorCorrection:!0,showSunDebugVector:!0,showTileBounds:!0,showProjectionDebugView:!1,showDisplaySettings:!1,showMapStyleContent:!0,showMapStyleLabels:!0,showMapStyleElevationLines:!0,showMapStyleElevationLabels:!0,useTransmittanceLut:!0,useSkyIrradianceLut:!0,sunlightTint:rc,shadowBufferLayout:void 0,shadowBufferFormat:void 0,shadowSunDiscSamples:void 0,shadowMsaaSamples:void 0,shadowGroundTexelFit:void 0,shadowAdaptiveQuality:void 0}),bg=({location:t,state:e,setState:r,dateState:n,setDateState:i})=>{const a=e.animationMode??nt.DAY,o=e.animationSpeed??4,s=(c,l)=>i(ad(n,n.year,zo(n.year,c,l),t));return A.jsxs(A.Fragment,{children:[A.jsxs("section",{className:"min-w-0",children:[A.jsx("h3",{className:"mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500",children:"Datum"}),A.jsxs("div",{className:"grid grid-cols-2 gap-2","data-test-id":"shadow-date-shortcuts",children:[A.jsx("button",{type:"button",className:wr,onClick:()=>i(od(n,t)),children:"Heute"}),A.jsx("button",{type:"button",className:wr,onClick:()=>s(2,21),children:"21. März"}),A.jsx("button",{type:"button",className:wr,onClick:()=>s(5,21),children:"21. Juni"}),A.jsx("button",{type:"button",className:wr,onClick:()=>s(11,21),children:"21. Dezember"})]})]}),A.jsxs("section",{children:[A.jsx("h3",{className:"mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500",children:"Uhrzeit"}),A.jsx("div",{className:"grid grid-cols-4 gap-2",children:[9,12,15,18].map(c=>A.jsx("button",{type:"button",className:wr,onClick:()=>i(jn(n,{...n,minutes:c*60},t)),children:md(c)},c))})]}),A.jsxs("section",{children:[A.jsx("h3",{className:"mb-1.5 text-xs font-medium uppercase tracking-wide text-neutral-500",children:"Animation"}),A.jsxs("div",{className:"flex flex-wrap items-center gap-x-3 gap-y-2",children:[A.jsx("div",{className:"flex shrink-0 overflow-hidden rounded-md border border-neutral-300",children:[[nt.DAY,"Tagesverlauf"],[nt.YEAR,"Jahresverlauf"]].map(([c,l])=>A.jsx("button",{type:"button",className:`${cc} ${a===c?"bg-amber-50 font-medium text-amber-700":"bg-white"}`,"aria-pressed":a===c,onClick:()=>{const u=c;r({...e,animationMode:u,isAnimating:a===u?!e.isAnimating:!0})},children:l},c))}),A.jsx(vd,{value:o,onChange:c=>r({...e,animationSpeed:c})})]})]})]})},Rg=({location:t,state:e,setState:r,dateState:n,setDateState:i})=>{const a=G.useMemo(()=>xn(n,t),[n,t]);return A.jsx("div",{className:"w-full","data-test-id":"shadow-simulation-secondary-panel",children:A.jsxs("div",{className:"grid grid-cols-1 gap-x-8 gap-y-4 lg:grid-cols-2",children:[A.jsx(bg,{location:t,state:e,setState:r,dateState:n,setDateState:i}),A.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-x-4 gap-y-2 self-end text-sm",children:[A.jsxs("span",{className:"whitespace-nowrap tabular-nums text-neutral-500",children:["Höhe ",a.elevationDegrees.toFixed(0),"° · Azimut"," ",a.azimuthDegrees.toFixed(0),"°"]}),A.jsxs("button",{type:"button",className:"flex items-center gap-2 whitespace-nowrap text-neutral-600 hover:text-amber-700",onClick:()=>{r(Eg(e)),i(cd(n,t))},children:[A.jsx(Tt,{icon:Au}),"Zurücksetzen"]})]})]})})},Ag=({config:t,libreMap:e,location:r,state:n,setState:i,dateState:a,setDateState:o})=>{const[s,c]=G.useState(!1);return A.jsxs("div",{className:"w-full","data-test-id":"shadow-simulation-ribbon",children:[A.jsxs("div",{className:"flex items-center gap-1.5",children:[A.jsx(gd,{config:t,libreMap:e,state:n,setState:i,dateState:a,setDateState:o}),A.jsx("button",{type:"button",className:"flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-gray-600 hover:bg-black/5","aria-label":s?"Einstellungen ausblenden":"Einstellungen anzeigen","aria-expanded":s,onClick:()=>c(!s),"data-test-id":"shadow-simulation-ribbon-toggle",children:A.jsx(Tt,{icon:s?Mu:Cu})})]}),s&&A.jsx("div",{className:"mt-2 border-0 border-t border-solid border-gray-200 pt-2",children:A.jsx(Rg,{location:r,state:n,setState:i,dateState:a,setDateState:o})})]})},Mg=G.lazy(()=>Hr(()=>import("./ShadowProjectionDebugView-CPkKKoEL.js"),__vite__mapDeps([11,1,2,3,4,5,6,7,8,9,12])).then(t=>({default:t.ShadowProjectionDebugView}))),Cg=G.lazy(()=>Hr(()=>import("./ShadowSimulationDisplaySettingsPanel-DMSoX-C2.js"),__vite__mapDeps([13,1,2,3,4,5,6,7,8,9])).then(t=>({default:t.ShadowSimulationDisplaySettingsPanel}))),Ig=G.lazy(()=>Hr(()=>import("./ShadowSimulationCurveSettings-BAUlyco4.js"),__vite__mapDeps([14,1,2,3,4,5,6,7,8,9])).then(t=>({default:t.ShadowSimulationCurveSettings}))),Dg="#1677ff",qg=({config:t,debugEnabled:e=!0,displaySettingsEnabled:r=!0,libreMap:n,targeted:i,sharedState:a,setSharedState:o,sharedDateState:s,setSharedDateState:c})=>{var O,z;const{year:l,initialDayOfYear:u,initialMinutes:d,latitude:m=wn.latitude,longitude:p=wn.longitude,timeZone:g=Su,shadowAreaMeters:f,terrain:v,terrainSources:S,mapLibreTerrain:_,controlPosition:M="topleft",controlOrder:D=70,experimentalTiledShadows:C=!1}=t??{},R=oc(n,m,p),I=G.useMemo(()=>fu({terrain:v,terrainSources:S}),[v,S]),F=G.useMemo(()=>s??pu({year:l,initialDayOfYear:u,initialMinutes:d,timeZone:g},R),[s,u,d,R,g,l]),b=a??I,P=G.useMemo(()=>e?b:{...b,showProjectionDebugView:!1,showTileDiagnostics:!1},[e,b]),Y=s??F,V=G.useMemo(()=>S??(v?[{label:v.id,terrain:v}]:void 0),[v,S]),oe=((O=V==null?void 0:V.find(({terrain:k})=>k.id===b.terrainSourceId))==null?void 0:O.terrain)??((z=V==null?void 0:V[0])==null?void 0:z.terrain);return G.useEffect(()=>{a||o(I)},[I,o,a]),G.useEffect(()=>{s||c(F)},[F,c,s]),i?A.jsx(Ag,{config:t,libreMap:n,location:R,state:b,setState:o,dateState:Y,setDateState:c}):A.jsxs(A.Fragment,{children:[n&&A.jsx(gu,{position:M,order:D,children:A.jsx(Ou,{title:b.enabled?"Schattensimulation ausschalten":"Schattensimulation einschalten",placement:"right",children:A.jsx(vu,{onClick:()=>o({...b,enabled:!b.enabled}),dataTestId:"shadow-simulation-control-button","aria-label":b.enabled?"Schattensimulation ausschalten":"Schattensimulation einschalten","aria-pressed":b.enabled,children:A.jsx(Tt,{icon:nc,style:b.enabled?{color:Dg}:void 0})})})}),A.jsx(xg,{tiledShadows:C,libreMap:n,shadowAreaMeters:f,terrain:oe,mapLibreTerrain:_,terrainQuality:b.terrainQuality,location:R,state:P,dateState:Y,setDateState:c}),b.controlStyle===Ra.CURVE&&A.jsx(G.Suspense,{fallback:null,children:A.jsx(Ig,{location:R,dateState:Y,setDateState:c,onClose:()=>o({...b,controlStyle:Ra.QUICK})})}),r&&b.showDisplaySettings&&A.jsx(G.Suspense,{fallback:null,children:A.jsx(Cg,{tiledShadows:C,debugEnabled:e,state:b,setState:o,terrainSources:V,map:n})}),e&&b.enabled&&b.showProjectionDebugView&&n&&A.jsx(G.Suspense,{fallback:null,children:A.jsx(Mg,{map:n,solarPosition:xn(Y,R),settings:{showSunDebugVector:b.showSunDebugVector??!0,showTileBounds:b.showTileBounds??!0},onSettingsChange:k=>o({...b,...k}),onClose:()=>o({...b,showProjectionDebugView:!1})})})]})};export{Gg as M,Or as S,fd as a,gd as b,vd as c,qg as d,Yg as e,Na as f,ku as g,jg as h,zg as i,kg as j,gs as k,Kg as l,$g as p,Ha as r,Gu as s,wd as u};
