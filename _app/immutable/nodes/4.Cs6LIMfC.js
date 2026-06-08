import{s as ht,v as _e,d as c,b as T,i as L,e as J,h as Y,j as se,a7 as fl,m as V,a8 as hl,C as gt,a9 as Yl,p as Xt,l as bt,N as B,k as X,n as K,w as at,aa as bi,x as Xe,y as Ke,z as Rl,ab as Bi,ac as Ys,r as dt,ad as Vs,ae as Xs,q as St,t as Ct,J as Ft,af as gi,D as Ks,ag as Qs,a1 as Ll,A as Kt,E as Qt,a2 as Ui,ah as Zs,a3 as qt,a4 as Ol,I as Js,a0 as ki,c as Fl,u as Nl,g as zl,a as Pl,ai as Ms,aj as xs,ak as $s,B as eo}from"../chunks/scheduler.DyOoecxJ.js";import{S as _t,i as ct,d as re,t as M,f as vt,j as Ai,a as C,m as ne,b as ae,e as ue,g as it,c as st,k as to}from"../chunks/index.DRJ8jfE2.js";import{g as Et,h as zt,Y as Ei,e as pt,Z as Rs,_ as Cl,$ as lo,a0 as ft,P as Hi,a1 as Gi,a2 as io,a3 as Il,a4 as so,a5 as oo,a6 as Li,a7 as Oi,a8 as Fs,a9 as ro,f as no,aa as ao,ab as Yt,ac as uo,ad as fo,ae as mi,af as wi,ag as Si,V as lt,ah as Ti,ai as ho,aj as Tt,ak as Pt,al as Wl,am as Ns,an as Ii,ao as Di,ap as zs,aq as Ps,ar as mt,O as qs,S as vs,as as ps,at as _o,au as co,av as mo,aw as yo,X as bo,D as yi,ax as go,ay as ko,az as wo,aA as ji,aB as Wi,aC as So}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.DiSXPg1n.js";import{w as Ci}from"../chunks/entry.Jj9DkeJz.js";import{h as nt,p as To}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Bs}from"../chunks/stores.Dp_qfJy9.js";function Yi(i){return t=>t.map(l=>{var s;const o={},r=Object.keys(l);for(const a of r){const n=(s=i[a])!=null?s:a;o[n]=l[a]}return o})}function Co(i,e){if(i.length===0||e.length===0)return{};const t=Object.keys(i[0]),l=Object.keys(e[0]),s={};for(const o of t)l.includes(o)&&(s[o]=o);return s}function Ao(i,e,t){for(const l in t){const s=t[l];if(i[s]!==e[l])return!1}return!0}function Eo(i,e){return l=>{if(!i.length)return l;const s=Co(l,i),o=Object.keys(i[0]);return l.flatMap(a=>{const n=i.filter(h=>Ao(a,h,s));if(n.length)return n.map(h=>({...a,...h}));const d=Object.fromEntries(o.filter(h=>a[h]==null).map(h=>[h,void 0]));return{...a,...d}})}}function Vi(i){return t=>{const l=t.map(s=>({...s}));for(const s in i){const o=i[s],r=typeof o=="function"?o(l):o,a=r!=null&&r[Symbol.iterator]&&typeof r!="string"?r:t.map(()=>r);let n=-1;for(const d of l)d[s]=a[++n]}return l}}function Lo(i){return t=>{const l=Io(i),s=[];for(const o in l){const r=l[o];let a;typeof r=="function"?a=r(t):Array.isArray(r)?a=r:a=Array.from(new Set(t.map(n=>n[o]))),s.push(a.map(n=>({[o]:n})))}return Oo(s)}}function Oo(i){function e(l,s,o){if(!o.length&&s!=null){l.push(s);return}const r=o[0],a=o.slice(1);for(const n of r)e(l,{...s,...n},a)}const t=[];return e(t,null,i),t}function Io(i){if(Array.isArray(i)){const e={};for(const t of i)e[t]=t;return e}else if(typeof i=="object")return i;return{[i]:i}}function Do(i){return t=>{const l=[];for(const s of t){const o={...s};for(const r in i)o[r]==null&&(o[r]=i[r]);l.push(o)}return l}}function Xi(i,e){return l=>{const s=Lo(i)(l),o=Eo(l)(s);return e?Do(e)(o):o}}function Ki(i,e,t){return i==null||e==null?void 0:e===0&&i===0?0:!t&&e===0?void 0:i/e}function Qi(i,e,t){const l=typeof i=="function"?i:a=>a[i],s=a=>a[e],{predicate:o,allowDivideByZero:r}={};return o==null?(a,n,d)=>{const h=s(a),_=l(a,n,d);return Ki(_,h,r)}:(a,n,d)=>{if(!o(a,n,d))return;const h=s(a),_=l(a,n,d);return Ki(_,h,r)}}function Mo(i){let e,t,l;return{c(){e=V("span"),t=hl("svg"),l=hl("path"),this.h()},l(s){e=Y(s,"SPAN",{"aria-expanded":!0,class:!0});var o=se(e);t=fl(o,"svg",{viewBox:!0,width:!0,height:!0,class:!0});var r=se(t);l=fl(r,"path",{fill:!0,"fill-rule":!0,d:!0}),se(l).forEach(c),r.forEach(c),o.forEach(c),this.h()},h(){T(l,"fill",i[3]),T(l,"fill-rule","evenodd"),T(l,"d","M6.22 3.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 010-1.06z"),T(t,"viewBox","0 0 16 16"),T(t,"width",i[1]),T(t,"height",i[1]),T(t,"class","svelte-c6mrxw"),T(e,"aria-expanded",i[0]),T(e,"class","svelte-c6mrxw")},m(s,o){L(s,e,o),J(e,t),J(t,l)},p(s,[o]){o&8&&T(l,"fill",s[3]),o&2&&T(t,"width",s[1]),o&2&&T(t,"height",s[1]),o&1&&T(e,"aria-expanded",s[0])},i:_e,o:_e,d(s){s&&c(e)}}}function Ro(i,e,t){let l,s,o=_e,r=()=>(o(),o=gt(l,_=>t(3,s=_)),l);i.$$.on_destroy.push(()=>o());const{resolveColor:a}=Et();let{toggled:n=!1}=e,{color:d="base-content"}=e,{size:h=10}=e;return i.$$set=_=>{"toggled"in _&&t(0,n=_.toggled),"color"in _&&t(4,d=_.color),"size"in _&&t(1,h=_.size)},i.$$.update=()=>{i.$$.dirty&16&&r(t(2,l=a(d)))},[n,h,l,s,d]}class Us extends _t{constructor(e){super(),ct(this,e,Ro,Mo,ht,{toggled:0,color:4,size:1})}}function Zi(i,e,t){const l=i.slice();return l[12]=e[t],l[14]=t,l}function Ji(i,e,t){const l=i.slice();return l[15]=e[t],l[17]=t,l}function xi(i,e,t){const l=i.slice();return l[15]=e[t],l}function $i(i,e,t){const l=i.slice();return l[15]=e[t],l}function es(i){let e,t=i[15].id+"",l,s,o,r;return{c(){e=V("th"),l=Ke(t),this.h()},l(a){e=Y(a,"TH",{class:!0,style:!0,evidencetype:!0,evidencetypefidelity:!0});var n=se(e);l=Xe(n,t),n.forEach(c),this.h()},h(){var a,n;T(e,"class",s=bi(i[15].type)+" svelte-nkkkq7"),B(e,"width",i[6]+"%"),T(e,"evidencetype",o=((a=i[15].evidenceColumnType)==null?void 0:a.evidenceType)||"unavailable"),T(e,"evidencetypefidelity",r=((n=i[15].evidenceColumnType)==null?void 0:n.typeFidelity)||"unavailable")},m(a,n){L(a,e,n),J(e,l)},p(a,n){var d,h;n&8&&t!==(t=a[15].id+"")&&at(l,t),n&8&&s!==(s=bi(a[15].type)+" svelte-nkkkq7")&&T(e,"class",s),n&64&&B(e,"width",a[6]+"%"),n&8&&o!==(o=((d=a[15].evidenceColumnType)==null?void 0:d.evidenceType)||"unavailable")&&T(e,"evidencetype",o),n&8&&r!==(r=((h=a[15].evidenceColumnType)==null?void 0:h.typeFidelity)||"unavailable")&&T(e,"evidencetypefidelity",r)},d(a){a&&c(e)}}}function ts(i){let e,t=i[15].type+"",l,s,o,r;return{c(){e=V("th"),l=Ke(t),this.h()},l(a){e=Y(a,"TH",{class:!0,style:!0,evidencetype:!0,evidencetypefidelity:!0});var n=se(e);l=Xe(n,t),n.forEach(c),this.h()},h(){var a,n;T(e,"class",s=i[15].type+" type-indicator svelte-nkkkq7"),B(e,"width",i[6]+"%"),T(e,"evidencetype",o=((a=i[15].evidenceColumnType)==null?void 0:a.evidenceType)||"unavailable"),T(e,"evidencetypefidelity",r=((n=i[15].evidenceColumnType)==null?void 0:n.typeFidelity)||"unavailable")},m(a,n){L(a,e,n),J(e,l)},p(a,n){var d,h;n&8&&t!==(t=a[15].type+"")&&at(l,t),n&8&&s!==(s=a[15].type+" type-indicator svelte-nkkkq7")&&T(e,"class",s),n&64&&B(e,"width",a[6]+"%"),n&8&&o!==(o=((d=a[15].evidenceColumnType)==null?void 0:d.evidenceType)||"unavailable")&&T(e,"evidencetype",o),n&8&&r!==(r=((h=a[15].evidenceColumnType)==null?void 0:h.typeFidelity)||"unavailable")&&T(e,"evidencetypefidelity",r)},d(a){a&&c(e)}}}function Fo(i){let e=(i[2]+i[14]+1).toLocaleString()+"",t;return{c(){t=Ke(e)},l(l){t=Xe(l,e)},m(l,s){L(l,t,s)},p(l,s){s&4&&e!==(e=(l[2]+l[14]+1).toLocaleString()+"")&&at(t,e)},d(l){l&&c(t)}}}function No(i){let e=(i[2]+i[14]+1).toLocaleString()+"",t;return{c(){t=Ke(e)},l(l){t=Xe(l,e)},m(l,s){L(l,t,s)},p(l,s){s&4&&e!==(e=(l[2]+l[14]+1).toLocaleString()+"")&&at(t,e)},d(l){l&&c(t)}}}function zo(i){let e,t=(i[12][i[15].id]||"Ø")+"",l;return{c(){e=V("td"),l=Ke(t),this.h()},l(s){e=Y(s,"TD",{class:!0,style:!0});var o=se(e);l=Xe(o,t),o.forEach(c),this.h()},h(){T(e,"class","other svelte-nkkkq7"),B(e,"width",i[6]+"%")},m(s,o){L(s,e,o),J(e,l)},p(s,o){o&40&&t!==(t=(s[12][s[15].id]||"Ø")+"")&&at(l,t),o&64&&B(e,"width",s[6]+"%")},d(s){s&&c(e)}}}function Po(i){let e,t,l=(i[12][i[15].id]??"Ø")+"",s,o;return{c(){e=V("td"),t=V("div"),s=Ke(l),this.h()},l(r){e=Y(r,"TD",{class:!0,style:!0,title:!0});var a=se(e);t=Y(a,"DIV",{class:!0});var n=se(t);s=Xe(n,l),n.forEach(c),a.forEach(c),this.h()},h(){T(t,"class","svelte-nkkkq7"),T(e,"class","boolean svelte-nkkkq7"),B(e,"width",i[6]+"%"),T(e,"title",o=i[12][i[15].id])},m(r,a){L(r,e,a),J(e,t),J(t,s)},p(r,a){a&40&&l!==(l=(r[12][r[15].id]??"Ø")+"")&&at(s,l),a&64&&B(e,"width",r[6]+"%"),a&40&&o!==(o=r[12][r[15].id])&&T(e,"title",o)},d(r){r&&c(e)}}}function qo(i){let e,t,l=(i[12][i[15].id]||"Ø")+"",s,o;return{c(){e=V("td"),t=V("div"),s=Ke(l),this.h()},l(r){e=Y(r,"TD",{class:!0,style:!0,title:!0});var a=se(e);t=Y(a,"DIV",{class:!0});var n=se(t);s=Xe(n,l),n.forEach(c),a.forEach(c),this.h()},h(){T(t,"class","svelte-nkkkq7"),T(e,"class","string svelte-nkkkq7"),B(e,"width",i[6]+"%"),T(e,"title",o=i[12][i[15].id])},m(r,a){L(r,e,a),J(e,t),J(t,s)},p(r,a){a&40&&l!==(l=(r[12][r[15].id]||"Ø")+"")&&at(s,l),a&64&&B(e,"width",r[6]+"%"),a&40&&o!==(o=r[12][r[15].id])&&T(e,"title",o)},d(r){r&&c(e)}}}function vo(i){let e,t,l=ft(i[12][i[15].id],i[3][i[17]].format,i[3][i[17]].columnUnitSummary)+"",s,o;return{c(){e=V("td"),t=V("div"),s=Ke(l),this.h()},l(r){e=Y(r,"TD",{class:!0,style:!0,title:!0});var a=se(e);t=Y(a,"DIV",{class:!0});var n=se(t);s=Xe(n,l),n.forEach(c),a.forEach(c),this.h()},h(){T(t,"class","svelte-nkkkq7"),T(e,"class","string svelte-nkkkq7"),B(e,"width",i[6]+"%"),T(e,"title",o=ft(i[12][i[15].id],i[3][i[17]].format,i[3][i[17]].columnUnitSummary))},m(r,a){L(r,e,a),J(e,t),J(t,s)},p(r,a){a&40&&l!==(l=ft(r[12][r[15].id],r[3][r[17]].format,r[3][r[17]].columnUnitSummary)+"")&&at(s,l),a&64&&B(e,"width",r[6]+"%"),a&40&&o!==(o=ft(r[12][r[15].id],r[3][r[17]].format,r[3][r[17]].columnUnitSummary))&&T(e,"title",o)},d(r){r&&c(e)}}}function po(i){let e,t=ft(i[12][i[15].id],i[3][i[17]].format,i[3][i[17]].columnUnitSummary)+"",l;return{c(){e=V("td"),l=Ke(t),this.h()},l(s){e=Y(s,"TD",{class:!0,style:!0});var o=se(e);l=Xe(o,t),o.forEach(c),this.h()},h(){T(e,"class","number svelte-nkkkq7"),B(e,"width",i[6]+"%")},m(s,o){L(s,e,o),J(e,l)},p(s,o){o&40&&t!==(t=ft(s[12][s[15].id],s[3][s[17]].format,s[3][s[17]].columnUnitSummary)+"")&&at(l,t),o&64&&B(e,"width",s[6]+"%")},d(s){s&&c(e)}}}function Bo(i){let e,t="Ø",l,s;return{c(){e=V("td"),l=Ke(t),this.h()},l(o){e=Y(o,"TD",{class:!0,style:!0});var r=se(e);l=Xe(r,t),r.forEach(c),this.h()},h(){T(e,"class",s="null "+i[3][i[17]].type+" svelte-nkkkq7"),B(e,"width",i[6]+"%")},m(o,r){L(o,e,r),J(e,l)},p(o,r){r&8&&s!==(s="null "+o[3][o[17]].type+" svelte-nkkkq7")&&T(e,"class",s),r&64&&B(e,"width",o[6]+"%")},d(o){o&&c(e)}}}function ls(i){let e;function t(o,r){return o[12][o[15].id]==null?Bo:o[3][o[17]].type==="number"?po:o[3][o[17]].type==="date"?vo:o[3][o[17]].type==="string"?qo:o[3][o[17]].type==="boolean"?Po:zo}let l=t(i),s=l(i);return{c(){s.c(),e=dt()},l(o){s.l(o),e=dt()},m(o,r){s.m(o,r),L(o,e,r)},p(o,r){l===(l=t(o))&&s?s.p(o,r):(s.d(1),s=l(o),s&&(s.c(),s.m(e.parentNode,e)))},d(o){o&&c(e),s.d(o)}}}function is(i){let e,t,l,s;function o(h,_){return h[14]===0?No:Fo}let a=o(i)(i),n=zt(i[3]),d=[];for(let h=0;h<n.length;h+=1)d[h]=ls(Ji(i,n,h));return{c(){e=V("tr"),t=V("td"),a.c(),l=K();for(let h=0;h<d.length;h+=1)d[h].c();s=K(),this.h()},l(h){e=Y(h,"TR",{});var _=se(e);t=Y(_,"TD",{class:!0,style:!0});var g=se(t);a.l(g),g.forEach(c),l=X(_);for(let S=0;S<d.length;S+=1)d[S].l(_);s=X(_),_.forEach(c),this.h()},h(){T(t,"class","index svelte-nkkkq7"),B(t,"width","10%")},m(h,_){L(h,e,_),J(e,t),a.m(t,null),J(e,l);for(let g=0;g<d.length;g+=1)d[g]&&d[g].m(e,null);J(e,s)},p(h,_){if(a.p(h,_),_&104){n=zt(h[3]);let g;for(g=0;g<n.length;g+=1){const S=Ji(h,n,g);d[g]?d[g].p(S,_):(d[g]=ls(S),d[g].c(),d[g].m(e,s))}for(;g<d.length;g+=1)d[g].d(1);d.length=n.length}},d(h){h&&c(e),a.d(),Yl(d,h)}}}function ss(i){let e,t,l,s,o=(i[2]+Vt).toLocaleString()+"",r,a,n=(i[4]+Vt).toLocaleString()+"",d,h,_;return{c(){e=V("div"),t=V("input"),l=K(),s=V("span"),r=Ke(o),a=Ke(" of "),d=Ke(n),this.h()},l(g){e=Y(g,"DIV",{class:!0});var S=se(e);t=Y(S,"INPUT",{type:!0,max:!0,step:!0,class:!0}),l=X(S),s=Y(S,"SPAN",{class:!0});var k=se(s);r=Xe(k,o),a=Xe(k," of "),d=Xe(k,n),k.forEach(c),S.forEach(c),this.h()},h(){T(t,"type","range"),T(t,"max",i[4]),T(t,"step","1"),T(t,"class","slider svelte-nkkkq7"),T(s,"class","svelte-nkkkq7"),T(e,"class","pagination svelte-nkkkq7")},m(g,S){L(g,e,S),J(e,t),Bi(t,i[2]),J(e,l),J(e,s),J(s,r),J(s,a),J(s,d),h||(_=[bt(t,"change",i[9]),bt(t,"input",i[9]),bt(t,"input",i[7])],h=!0)},p(g,S){S&16&&T(t,"max",g[4]),S&4&&Bi(t,g[2]),S&4&&o!==(o=(g[2]+Vt).toLocaleString()+"")&&at(r,o),S&16&&n!==(n=(g[4]+Vt).toLocaleString()+"")&&at(d,n)},d(g){g&&c(e),h=!1,Rl(_)}}}function Uo(i){let e,t,l,s,o,r,a,n,d,h,_,g,S,k,f,E,O,z,F,Q,W,H,U,I,q,m,j=zt(i[3]),N=[];for(let p=0;p<j.length;p+=1)N[p]=es($i(i,j,p));let P=zt(i[3]),v=[];for(let p=0;p<P.length;p+=1)v[p]=ts(xi(i,P,p));let te=zt(i[5]),x=[];for(let p=0;p<te.length;p+=1)x[p]=is(Zi(i,te,p));let de=i[4]>0&&ss(i);return H=new Ei({props:{class:"download-button",data:i[1],queryID:i[0],display:!0}}),{c(){e=V("div"),t=V("div"),l=V("table"),s=V("thead"),o=V("tr"),r=V("th"),a=K();for(let p=0;p<N.length;p+=1)N[p].c();n=K(),d=V("tr"),h=K(),_=V("tr"),g=V("th"),S=K();for(let p=0;p<v.length;p+=1)v[p].c();k=K(),f=V("tr"),E=K(),O=V("tbody");for(let p=0;p<x.length;p+=1)x[p].c();F=K(),de&&de.c(),Q=K(),W=V("div"),ue(H.$$.fragment),this.h()},l(p){e=Y(p,"DIV",{class:!0});var $=se(e);t=Y($,"DIV",{class:!0});var fe=se(t);l=Y(fe,"TABLE",{class:!0});var G=se(l);s=Y(G,"THEAD",{});var ee=se(s);o=Y(ee,"TR",{});var he=se(o);r=Y(he,"TH",{class:!0,style:!0}),se(r).forEach(c),a=X(he);for(let oe=0;oe<N.length;oe+=1)N[oe].l(he);n=X(he),he.forEach(c),d=Y(ee,"TR",{}),se(d).forEach(c),h=X(ee),_=Y(ee,"TR",{class:!0});var Se=se(_);g=Y(Se,"TH",{class:!0,style:!0}),se(g).forEach(c),S=X(Se);for(let oe=0;oe<v.length;oe+=1)v[oe].l(Se);k=X(Se),Se.forEach(c),f=Y(ee,"TR",{}),se(f).forEach(c),ee.forEach(c),E=X(G),O=Y(G,"TBODY",{});var ke=se(O);for(let oe=0;oe<x.length;oe+=1)x[oe].l(ke);ke.forEach(c),G.forEach(c),fe.forEach(c),F=X($),de&&de.l($),Q=X($),W=Y($,"DIV",{class:!0});var Z=se(W);ae(H.$$.fragment,Z),Z.forEach(c),$.forEach(c),this.h()},h(){T(r,"class","index svelte-nkkkq7"),B(r,"width","10%"),T(g,"class","index type-indicator svelte-nkkkq7"),B(g,"width","10%"),T(_,"class","type-indicator svelte-nkkkq7"),T(l,"class","svelte-nkkkq7"),T(t,"class","scrollbox pretty-scrollbar svelte-nkkkq7"),T(W,"class","footer svelte-nkkkq7"),T(e,"class","results-pane py-1 svelte-nkkkq7")},m(p,$){L(p,e,$),J(e,t),J(t,l),J(l,s),J(s,o),J(o,r),J(o,a);for(let fe=0;fe<N.length;fe+=1)N[fe]&&N[fe].m(o,null);J(o,n),J(s,d),J(s,h),J(s,_),J(_,g),J(_,S);for(let fe=0;fe<v.length;fe+=1)v[fe]&&v[fe].m(_,null);J(_,k),J(s,f),J(l,E),J(l,O);for(let fe=0;fe<x.length;fe+=1)x[fe]&&x[fe].m(O,null);J(e,F),de&&de.m(e,null),J(e,Q),J(e,W),ne(H,W,null),I=!0,q||(m=bt(O,"wheel",i[8]),q=!0)},p(p,[$]){if($&72){j=zt(p[3]);let G;for(G=0;G<j.length;G+=1){const ee=$i(p,j,G);N[G]?N[G].p(ee,$):(N[G]=es(ee),N[G].c(),N[G].m(o,n))}for(;G<N.length;G+=1)N[G].d(1);N.length=j.length}if($&72){P=zt(p[3]);let G;for(G=0;G<P.length;G+=1){const ee=xi(p,P,G);v[G]?v[G].p(ee,$):(v[G]=ts(ee),v[G].c(),v[G].m(_,k))}for(;G<v.length;G+=1)v[G].d(1);v.length=P.length}if($&108){te=zt(p[5]);let G;for(G=0;G<te.length;G+=1){const ee=Zi(p,te,G);x[G]?x[G].p(ee,$):(x[G]=is(ee),x[G].c(),x[G].m(O,null))}for(;G<x.length;G+=1)x[G].d(1);x.length=te.length}p[4]>0?de?de.p(p,$):(de=ss(p),de.c(),de.m(e,Q)):de&&(de.d(1),de=null);const fe={};$&2&&(fe.data=p[1]),$&1&&(fe.queryID=p[0]),H.$set(fe)},i(p){I||(p&&(z||Xt(()=>{z=Ai(l,Rs,{}),z.start()})),C(H.$$.fragment,p),p&&Xt(()=>{I&&(U||(U=vt(e,pt,{},!0)),U.run(1))}),I=!0)},o(p){M(H.$$.fragment,p),p&&(U||(U=vt(e,pt,{},!1)),U.run(0)),I=!1},d(p){p&&c(e),Yl(N,p),Yl(v,p),Yl(x,p),de&&de.d(),re(H),p&&U&&U.end(),q=!1,m()}}}let Vt=5;function Ho(i,e,t){let l,s,o,r,{queryID:a}=e,{data:n}=e,d=0,h;function _(){h=n.slice(d,d+Vt),t(5,r=h)}const g=lo(f=>{t(2,d=Math.min(Math.max(0,d+Math.floor(f.deltaY/Math.abs(f.deltaY))),o)),_()},60);function S(f){if(Math.abs(f.deltaX)>=Math.abs(f.deltaY))return;const E=f.deltaY<0&&d===0,O=f.deltaY>0&&d===o;E||O||(f.preventDefault(),g(f))}function k(){d=Ys(this.value),t(2,d)}return i.$$set=f=>{"queryID"in f&&t(0,a=f.queryID),"data"in f&&t(1,n=f.data)},i.$$.update=()=>{i.$$.dirty&2&&t(3,l=Cl(n,"array")),i.$$.dirty&8&&t(6,s=90/(l.length+1)),i.$$.dirty&2&&t(4,o=Math.max(n.length-Vt,0)),i.$$.dirty&6&&t(5,r=n.slice(d,d+Vt))},[a,n,d,l,o,r,s,_,S,k]}class Go extends _t{constructor(e){super(),ct(this,e,Ho,Uo,ht,{queryID:0,data:1})}}const os={comment:{pattern:/(^|[^\\])(?:\/\*[\s\S]*?\*\/|(?:--|\/\/|#).*)/,lookbehind:!0},variable:[{pattern:/@(["'`])(?:\\[\s\S]|(?!\1)[^\\])+\1/,greedy:!0},/@[\w.$]+/],string:{pattern:/(^|[^@\\])("|')(?:\\[\s\S]|(?!\2)[^\\]|\2\2)*\2/,greedy:!0,lookbehind:!0},identifier:{pattern:/(^|[^@\\])`(?:\\[\s\S]|[^`\\]|``)*`/,greedy:!0,lookbehind:!0,inside:{punctuation:/^`|`$/}},function:/\b(?:AVG|COUNT|FIRST|FORMAT|LAST|LCASE|LEN|MAX|MID|MIN|MOD|NOW|ROUND|SUM|UCASE)(?=\s*\()/i,keyword:/\b(?:ACTION|ADD|AFTER|ALGORITHM|ALL|ALTER|ANALYZE|ANY|APPLY|AS|ASC|AUTHORIZATION|AUTO_INCREMENT|BACKUP|BDB|BEGIN|BERKELEYDB|BIGINT|BINARY|BIT|BLOB|BOOL|BOOLEAN|BREAK|BROWSE|BTREE|BULK|BY|CALL|CASCADED?|CASE|CHAIN|CHAR(?:ACTER|SET)?|CHECK(?:POINT)?|CLOSE|CLUSTERED|COALESCE|COLLATE|COLUMNS?|COMMENT|COMMIT(?:TED)?|COMPUTE|CONNECT|CONSISTENT|CONSTRAINT|CONTAINS(?:TABLE)?|CONTINUE|CONVERT|CREATE|CROSS|CURRENT(?:_DATE|_TIME|_TIMESTAMP|_USER)?|CURSOR|CYCLE|DATA(?:BASES?)?|DATE(?:TIME)?|DAY|DBCC|DEALLOCATE|DEC|DECIMAL|DECLARE|DEFAULT|DEFINER|DELAYED|DELETE|DELIMITERS?|DENY|DESC|DESCRIBE|DETERMINISTIC|DISABLE|DISCARD|DISK|DISTINCT|DISTINCTROW|DISTRIBUTED|DO|DOUBLE|DROP|DUMMY|DUMP(?:FILE)?|DUPLICATE|ELSE(?:IF)?|ENABLE|ENCLOSED|END|ENGINE|ENUM|ERRLVL|ERRORS|ESCAPED?|EXCEPT|EXEC(?:UTE)?|EXISTS|EXIT|EXPLAIN|EXTENDED|FETCH|FIELDS|FILE|FILLFACTOR|FIRST|FIXED|FLOAT|FOLLOWING|FOR(?: EACH ROW)?|FORCE|FOREIGN|FREETEXT(?:TABLE)?|FROM|FULL|FUNCTION|GEOMETRY(?:COLLECTION)?|GLOBAL|GOTO|GRANT|GROUP|HANDLER|HASH|HAVING|HOLDLOCK|HOUR|IDENTITY(?:COL|_INSERT)?|IF|IGNORE|IMPORT|INDEX|INFILE|INNER|INNODB|INOUT|INSERT|INT|INTEGER|INTERSECT|INTERVAL|INTO|INVOKER|ISOLATION|ITERATE|JOIN|KEYS?|KILL|LANGUAGE|LAST|LEAVE|LEFT|LEVEL|LIMIT|LINENO|LINES|LINESTRING|LOAD|LOCAL|LOCK|LONG(?:BLOB|TEXT)|LOOP|MATCH(?:ED)?|MEDIUM(?:BLOB|INT|TEXT)|MERGE|MIDDLEINT|MINUTE|MODE|MODIFIES|MODIFY|MONTH|MULTI(?:LINESTRING|POINT|POLYGON)|NATIONAL|NATURAL|NCHAR|NEXT|NO|NONCLUSTERED|NULLIF|NUMERIC|OFF?|OFFSETS?|ON|OPEN(?:DATASOURCE|QUERY|ROWSET)?|OPTIMIZE|OPTION(?:ALLY)?|ORDER|OUT(?:ER|FILE)?|OVER|PARTIAL|PARTITION|PERCENT|PIVOT|PLAN|POINT|POLYGON|PRECEDING|PRECISION|PREPARE|PREV|PRIMARY|PRINT|PRIVILEGES|PROC(?:EDURE)?|PUBLIC|PURGE|QUICK|RAISERROR|READS?|REAL|RECONFIGURE|REFERENCES|RELEASE|RENAME|REPEAT(?:ABLE)?|REPLACE|REPLICATION|REQUIRE|RESIGNAL|RESTORE|RESTRICT|RETURN(?:ING|S)?|REVOKE|RIGHT|ROLLBACK|ROUTINE|ROW(?:COUNT|GUIDCOL|S)?|RTREE|RULE|SAVE(?:POINT)?|SCHEMA|SECOND|SELECT|SERIAL(?:IZABLE)?|SESSION(?:_USER)?|SET(?:USER)?|SHARE|SHOW|SHUTDOWN|SIMPLE|SMALLINT|SNAPSHOT|SOME|SONAME|SQL|START(?:ING)?|STATISTICS|STATUS|STRIPED|SYSTEM_USER|TABLES?|TABLESPACE|TEMP(?:ORARY|TABLE)?|TERMINATED|TEXT(?:SIZE)?|THEN|TIME(?:STAMP)?|TINY(?:BLOB|INT|TEXT)|TOP?|TRAN(?:SACTIONS?)?|TRIGGER|TRUNCATE|TSEQUAL|TYPES?|UNBOUNDED|UNCOMMITTED|UNDEFINED|UNION|UNIQUE|UNLOCK|UNPIVOT|UNSIGNED|UPDATE(?:TEXT)?|USAGE|USE|USER|USING|VALUES?|VAR(?:BINARY|CHAR|CHARACTER|YING)|VIEW|WAITFOR|WARNINGS|WHEN|WHERE|WHILE|WITH(?: ROLLUP|IN)?|WORK|WRITE(?:TEXT)?|YEAR)\b/i,boolean:/\b(?:FALSE|NULL|TRUE)\b/i,number:/\b0x[\da-f]+\b|\b\d+(?:\.\d*)?|\B\.\d+\b/i,operator:/[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|\b(?:AND|BETWEEN|DIV|ILIKE|IN|IS|LIKE|NOT|OR|REGEXP|RLIKE|SOUNDS LIKE|XOR)\b/i,punctuation:/[;[\]()`,.]/};function jo(i){let e,t,l,s,o=Hi.highlight(i[0],os)+"",r;return{c(){e=V("pre"),t=Ke("  "),l=V("code"),s=new Xs(!1),r=Ke(`
`),this.h()},l(a){e=Y(a,"PRE",{class:!0});var n=se(e);t=Xe(n,"  "),l=Y(n,"CODE",{class:!0});var d=se(l);s=Vs(d,!1),d.forEach(c),r=Xe(n,`
`),n.forEach(c),this.h()},h(){s.a=null,T(l,"class","language-sql svelte-1v2cb81"),T(e,"class","text-xs max-h-56 overflow-auto pretty-scrollbar")},m(a,n){L(a,e,n),J(e,t),J(e,l),s.m(o,l),J(e,r)},p(a,[n]){n&1&&o!==(o=Hi.highlight(a[0],os)+"")&&s.p(o)},i:_e,o:_e,d(a){a&&c(e)}}}function Wo(i,e,t){let{code:l=""}=e;return i.$$set=s=>{"code"in s&&t(0,l=s.code)},[l]}class Hs extends _t{constructor(e){super(),ct(this,e,Wo,jo,ht,{code:0})}}function Yo(i){let e,t="Compiled",l,s,o="Written",r,a;return{c(){e=V("button"),e.textContent=t,l=K(),s=V("button"),s.textContent=o,this.h()},l(n){e=Y(n,"BUTTON",{class:!0,"data-svelte-h":!0}),St(e)!=="svelte-1vzm9jy"&&(e.textContent=t),l=X(n),s=Y(n,"BUTTON",{class:!0,"data-svelte-h":!0}),St(s)!=="svelte-5roa31"&&(s.textContent=o),this.h()},h(){T(e,"class","off svelte-1mcdez6"),T(s,"class","on svelte-1mcdez6")},m(n,d){L(n,e,d),L(n,l,d),L(n,s,d),r||(a=bt(e,"click",i[1]),r=!0)},p:_e,d(n){n&&(c(e),c(l),c(s)),r=!1,a()}}}function Vo(i){let e,t="Compiled",l,s,o="Written",r,a;return{c(){e=V("button"),e.textContent=t,l=K(),s=V("button"),s.textContent=o,this.h()},l(n){e=Y(n,"BUTTON",{class:!0,"data-svelte-h":!0}),St(e)!=="svelte-1ofx42v"&&(e.textContent=t),l=X(n),s=Y(n,"BUTTON",{class:!0,"data-svelte-h":!0}),St(s)!=="svelte-v36xno"&&(s.textContent=o),this.h()},h(){T(e,"class","on svelte-1mcdez6"),T(s,"class","off svelte-1mcdez6")},m(n,d){L(n,e,d),L(n,l,d),L(n,s,d),r||(a=bt(s,"click",i[1]),r=!0)},p:_e,d(n){n&&(c(e),c(l),c(s)),r=!1,a()}}}function Xo(i){let e,t,l;function s(a,n){return a[0]?Vo:Yo}let o=s(i),r=o(i);return{c(){e=V("div"),r.c(),this.h()},l(a){e=Y(a,"DIV",{class:!0});var n=se(e);r.l(n),n.forEach(c),this.h()},h(){T(e,"class","toggle svelte-1mcdez6")},m(a,n){L(a,e,n),r.m(e,null),l=!0},p(a,[n]){o===(o=s(a))&&r?r.p(a,n):(r.d(1),r=o(a),r&&(r.c(),r.m(e,null)))},i(a){l||(a&&Xt(()=>{l&&(t||(t=vt(e,pt,{},!0)),t.run(1))}),l=!0)},o(a){a&&(t||(t=vt(e,pt,{},!1)),t.run(0)),l=!1},d(a){a&&c(e),r.d(),a&&t&&t.end()}}}function Ko(i,e,t){let{showCompiled:l}=e;const s=function(){t(0,l=!l)};return i.$$set=o=>{"showCompiled"in o&&t(0,l=o.showCompiled)},[l,s]}class Qo extends _t{constructor(e){super(),ct(this,e,Ko,Xo,ht,{showCompiled:0})}}function rs(i){let e,t,l,s,o,r,a,n,d,h,_,g,S,k,f,E,O;s=new Us({props:{toggled:i[10]}});let z=i[10]&&i[4]&&ns(i),F=i[10]&&as(i);const Q=[tr,er,$o,xo],W=[];function H(I,q){return I[6]?0:I[8]?1:I[2].loading?2:3}_=H(i),g=W[_]=Q[_](i);let U=i[8]>0&&!i[6]&&i[9]&&us(i);return{c(){e=V("div"),t=V("div"),l=V("button"),ue(s.$$.fragment),o=K(),r=Ke(i[0]),a=K(),z&&z.c(),n=K(),F&&F.c(),d=K(),h=V("button"),g.c(),S=K(),U&&U.c(),this.h()},l(I){e=Y(I,"DIV",{class:!0});var q=se(e);t=Y(q,"DIV",{class:!0});var m=se(t);l=Y(m,"BUTTON",{type:!0,"aria-label":!0,class:!0});var j=se(l);ae(s.$$.fragment,j),o=X(j),r=Xe(j,i[0]),j.forEach(c),a=X(m),z&&z.l(m),n=X(m),F&&F.l(m),m.forEach(c),d=X(q),h=Y(q,"BUTTON",{type:!0,"aria-label":!0,class:!0});var N=se(h);g.l(N),N.forEach(c),S=X(q),U&&U.l(q),q.forEach(c),this.h()},h(){T(l,"type","button"),T(l,"aria-label","show-sql"),T(l,"class","title svelte-1p12lev"),T(t,"class","container-a svelte-1p12lev"),T(h,"type","button"),T(h,"aria-label","view-query"),T(h,"class",bi("status-bar")+" svelte-1p12lev"),Ft(h,"error",i[6]),Ft(h,"success",!i[6]),Ft(h,"open",i[9]),Ft(h,"closed",!i[9]),T(e,"class","scrollbox svelte-1p12lev")},m(I,q){L(I,e,q),J(e,t),J(t,l),ne(s,l,null),J(l,o),J(l,r),J(t,a),z&&z.m(t,null),J(t,n),F&&F.m(t,null),J(e,d),J(e,h),W[_].m(h,null),J(e,S),U&&U.m(e,null),f=!0,E||(O=[bt(l,"click",i[15]),bt(h,"click",i[16])],E=!0)},p(I,q){const m={};q&1024&&(m.toggled=I[10]),s.$set(m),(!f||q&1)&&at(r,I[0]),I[10]&&I[4]?z?(z.p(I,q),q&1040&&C(z,1)):(z=ns(I),z.c(),C(z,1),z.m(t,n)):z&&(it(),M(z,1,1,()=>{z=null}),st()),I[10]?F?(F.p(I,q),q&1024&&C(F,1)):(F=as(I),F.c(),C(F,1),F.m(t,null)):F&&(it(),M(F,1,1,()=>{F=null}),st());let j=_;_=H(I),_===j?W[_].p(I,q):(it(),M(W[j],1,1,()=>{W[j]=null}),st(),g=W[_],g?g.p(I,q):(g=W[_]=Q[_](I),g.c()),C(g,1),g.m(h,null)),(!f||q&64)&&Ft(h,"error",I[6]),(!f||q&64)&&Ft(h,"success",!I[6]),(!f||q&512)&&Ft(h,"open",I[9]),(!f||q&512)&&Ft(h,"closed",!I[9]),I[8]>0&&!I[6]&&I[9]?U?(U.p(I,q),q&832&&C(U,1)):(U=us(I),U.c(),C(U,1),U.m(e,null)):U&&(it(),M(U,1,1,()=>{U=null}),st())},i(I){f||(C(s.$$.fragment,I),C(z),C(F),C(g),C(U),I&&Xt(()=>{f&&(k||(k=vt(e,pt,{},!0)),k.run(1))}),f=!0)},o(I){M(s.$$.fragment,I),M(z),M(F),M(g),M(U),I&&(k||(k=vt(e,pt,{},!1)),k.run(0)),f=!1},d(I){I&&c(e),re(s),z&&z.d(),F&&F.d(),W[_].d(),U&&U.d(),I&&k&&k.end(),E=!1,Rl(O)}}}function ns(i){let e,t,l;function s(r){i[20](r)}let o={};return i[5]!==void 0&&(o.showCompiled=i[5]),e=new Qo({props:o}),Ks.push(()=>to(e,"showCompiled",s)),{c(){ue(e.$$.fragment)},l(r){ae(e.$$.fragment,r)},m(r,a){ne(e,r,a),l=!0},p(r,a){const n={};!t&&a&32&&(t=!0,n.showCompiled=r[5],Qs(()=>t=!1)),e.$set(n)},i(r){l||(C(e.$$.fragment,r),l=!0)},o(r){M(e.$$.fragment,r),l=!1},d(r){re(e,r)}}}function as(i){let e,t,l,s,o;const r=[Jo,Zo],a=[];function n(d,h){return d[5]?0:1}return t=n(i),l=a[t]=r[t](i),{c(){e=V("div"),l.c(),this.h()},l(d){e=Y(d,"DIV",{class:!0});var h=se(e);l.l(h),h.forEach(c),this.h()},h(){T(e,"class","code-container svelte-1p12lev")},m(d,h){L(d,e,h),a[t].m(e,null),o=!0},p(d,h){let _=t;t=n(d),t===_?a[t].p(d,h):(it(),M(a[_],1,1,()=>{a[_]=null}),st(),l=a[t],l?l.p(d,h):(l=a[t]=r[t](d),l.c()),C(l,1),l.m(e,null))},i(d){o||(C(l),d&&Xt(()=>{o&&(s||(s=vt(e,pt,{},!0)),s.run(1))}),o=!0)},o(d){M(l),d&&(s||(s=vt(e,pt,{},!1)),s.run(0)),o=!1},d(d){d&&c(e),a[t].d(),d&&s&&s.end()}}}function Zo(i){let e,t;return e=new Hs({props:{code:i[3]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s&8&&(o.code=l[3]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Jo(i){let e,t;return e=new Hs({props:{code:i[1].originalText}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s&2&&(o.code=l[1].originalText),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function xo(i){let e;return{c(){e=Ke("ran successfully but no data was returned")},l(t){e=Xe(t,"ran successfully but no data was returned")},m(t,l){L(t,e,l)},p:_e,i:_e,o:_e,d(t){t&&c(e)}}}function $o(i){let e;return{c(){e=Ke("loading...")},l(t){e=Xe(t,"loading...")},m(t,l){L(t,e,l)},p:_e,i:_e,o:_e,d(t){t&&c(e)}}}function er(i){let e,t,l=i[8].toLocaleString()+"",s,o,r=i[8]>1?"records":"record",a,n,d=i[7].toLocaleString()+"",h,_,g=i[7]>1?"properties":"property",S,k;return e=new Us({props:{toggled:i[9],color:i[12].colors.info}}),{c(){ue(e.$$.fragment),t=K(),s=Ke(l),o=K(),a=Ke(r),n=Ke(" with "),h=Ke(d),_=K(),S=Ke(g)},l(f){ae(e.$$.fragment,f),t=X(f),s=Xe(f,l),o=X(f),a=Xe(f,r),n=Xe(f," with "),h=Xe(f,d),_=X(f),S=Xe(f,g)},m(f,E){ne(e,f,E),L(f,t,E),L(f,s,E),L(f,o,E),L(f,a,E),L(f,n,E),L(f,h,E),L(f,_,E),L(f,S,E),k=!0},p(f,E){const O={};E&512&&(O.toggled=f[9]),E&4096&&(O.color=f[12].colors.info),e.$set(O),(!k||E&256)&&l!==(l=f[8].toLocaleString()+"")&&at(s,l),(!k||E&256)&&r!==(r=f[8]>1?"records":"record")&&at(a,r),(!k||E&128)&&d!==(d=f[7].toLocaleString()+"")&&at(h,d),(!k||E&128)&&g!==(g=f[7]>1?"properties":"property")&&at(S,g)},i(f){k||(C(e.$$.fragment,f),k=!0)},o(f){M(e.$$.fragment,f),k=!1},d(f){f&&(c(t),c(s),c(o),c(a),c(n),c(h),c(_),c(S)),re(e,f)}}}function tr(i){let e=i[6].message+"",t;return{c(){t=Ke(e)},l(l){t=Xe(l,e)},m(l,s){L(l,t,s)},p(l,s){s&64&&e!==(e=l[6].message+"")&&at(t,e)},i:_e,o:_e,d(l){l&&c(t)}}}function us(i){let e,t;return e=new Go({props:{data:i[1],queryID:i[0]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s&2&&(o.data=l[1]),s&1&&(o.queryID=l[0]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function lr(i){let e,t,l,s=i[11]&&rs(i);return{c(){e=V("div"),s&&s.c(),this.h()},l(o){e=Y(o,"DIV",{class:!0});var r=se(e);s&&s.l(r),r.forEach(c),this.h()},h(){T(e,"class","over-container svelte-1p12lev")},m(o,r){L(o,e,r),s&&s.m(e,null),l=!0},p(o,[r]){o[11]?s?(s.p(o,r),r&2048&&C(s,1)):(s=rs(o),s.c(),C(s,1),s.m(e,null)):s&&(it(),M(s,1,1,()=>{s=null}),st())},i(o){l||(C(s),o&&(t||Xt(()=>{t=Ai(e,Rs,{}),t.start()})),l=!0)},o(o){M(s),l=!1},d(o){o&&c(e),s&&s.d()}}}function ir(i,e,t){let l,s,o,r,a=_e,n=()=>(a(),a=gt(f,m=>t(2,r=m)),f),d,h,_,g,S;Ct(i,Bs,m=>t(19,_=m)),Ct(i,io,m=>t(11,g=m)),i.$$.on_destroy.push(()=>a());let{queryID:k}=e,{queryResult:f}=e;n();let E=Gi("showSQL_".concat(k),!1);Ct(i,E,m=>t(10,h=m));let O=Gi(`showResults_${k}`);Ct(i,O,m=>t(9,d=m));const z=function(){gi(E,h=!h,h)},F=function(){!U&&r.length>0&&gi(O,d=!d,d)};let Q,W,H=!0,U;const{theme:I}=Et();Ct(i,I,m=>t(12,S=m));function q(m){H=m,t(5,H)}return i.$$set=m=>{"queryID"in m&&t(0,k=m.queryID),"queryResult"in m&&n(t(1,f=m.queryResult))},i.$$.update=()=>{if(i.$$.dirty&524288&&t(18,l=_.data.evidencemeta.queries),i.$$.dirty&4&&(r?t(6,U=r.error):t(6,U=new Error("queryResult is undefined"))),i.$$.dirty&4&&t(8,s=(r==null?void 0:r.length)??0),i.$$.dirty&4&&t(7,o=r.columns.length??(r==null?void 0:r._evidenceColumnTypes.length)??0),i.$$.dirty&262145){let m=l==null?void 0:l.find(j=>j.id===k);m&&(t(3,Q=m.inputQueryString),t(4,W=m.compiled&&m.compileError===void 0))}},[k,f,r,Q,W,H,U,o,s,d,h,g,S,E,O,z,F,I,l,_,q]}class Lt extends _t{constructor(e){super(),ct(this,e,ir,lr,ht,{queryID:0,queryResult:1})}}const _l=Symbol.for("__evidence-chart-window-debug__"),sr=(i,e)=>{window[_l]||(window[_l]={}),window[_l][i]=e},or=i=>{window[_l]||(window[_l]={}),delete window[_l][i]},dl=500,rr=(i,e)=>{var k;const t=["iPad Simulator","iPhone Simulator","iPod Simulator","iPad","iPhone","iPod"].includes(navigator.platform)&&i.clientWidth*3*i.clientHeight*3>16777215;Il("light",Oi),Il("dark",Fs);let l;const s=()=>{l=Li(i,e.theme,{renderer:t?"svg":e.renderer??"canvas"})};s(),sr(l.id,l),e.connectGroup&&(l.group=e.connectGroup,so(e.connectGroup));const o=()=>{if(e.seriesColors){const f=l.getOption();if(!f)return;const E={...f};for(const O of Object.keys(e.seriesColors)){const z=f.series.findIndex(F=>F.name===O);z!==-1&&(E.series[z]={...E.series[z],itemStyle:{...E.series[z].itemStyle,color:e.seriesColors[O]}})}l.setOption(E)}},r=()=>{e.echartsOptions&&l.setOption({...e.echartsOptions})},a=()=>{let f=[];if(e.seriesOptions){const E=e.config.series.reduce((O,{evidenceSeriesType:z},F)=>((z==="reference_line"||z==="reference_area"||z==="reference_point")&&O.push(F),O),[]);for(let O=0;O<e.config.series.length;O++)E.includes(O)?f.push({}):f.push({...e.seriesOptions});l.setOption({series:f})}};l.setOption({...e.config,animationDuration:dl,animationDurationUpdate:dl}),o(),r(),a();const n=e.dispatch;l.on("click",function(f){n("click",f)});const d=i.parentElement,h=oo(()=>{l.resize({animation:{duration:dl}}),g()},100);let _;window.ResizeObserver&&d?(_=new ResizeObserver(h),_.observe(d)):window.addEventListener("resize",h);const g=()=>{if(e.showAllXAxisLabels){const f=l.getOption();if(!f)return;const E=new Set(f.series.flatMap(F=>{var Q;return(Q=F.data)==null?void 0:Q.map(W=>W[0])})),O=4/5,z=(i==null?void 0:i.clientWidth)??0;if(!e.swapXY){const F={xAxis:{axisLabel:{interval:0,overflow:e.xAxisLabelOverflow,width:z*O/E.size}}};l.setOption(F)}}},S=f=>{f.theme!==e.theme&&(l.dispose(),e=f,s()),e=f,l.setOption({...e.config,animationDuration:dl,animationDurationUpdate:dl},!0),o(),r(),a(),l.resize({animation:{duration:dl}}),g()};return h(),window[k=Symbol.for("chart renders")]??(window[k]=0),window[Symbol.for("chart renders")]++,{update(f){window[Symbol.for("chart renders")]++,S(f)},destroy(){_?_.unobserve(d):window.removeEventListener("resize",h),l.dispose(),or(l.id)}}},nr=(i,e)=>{Il("light",Oi),Il("dark",Fs),console.log("echartsCanvasDownloadAction",e.theme);const t=Li(i,e.theme,{renderer:"canvas"});e.config.animation=!1,t.setOption(e.config);const l=()=>{if(e.seriesColors){const d=t.getOption();if(!d)return;const h={...d};for(const _ of Object.keys(e.seriesColors)){const g=d.series.findIndex(S=>S.name===_);g!==-1&&(h.series[g]={...h.series[g],itemStyle:{...h.series[g].itemStyle,color:e.seriesColors[_]}})}t.setOption(h)}},s=()=>{e.echartsOptions&&t.setOption({...e.echartsOptions})},o=()=>{let d=[];if(e.seriesOptions){const h=e.config.series.reduce((_,{evidenceSeriesType:g},S)=>((g==="reference_line"||g==="reference_area"||g==="reference_point")&&_.push(S),_),[]);for(let _=0;_<e.config.series.length;_++)h.includes(_)?d.push({}):d.push({...e.seriesOptions});t.setOption({series:d})}};s(),l(),o();let r=t.getConnectedDataURL({type:"png",pixelRatio:3,backgroundColor:e.backgroundColor,excludeComponents:["toolbox"]});const a=new Date,n=new Date(a.getTime()-a.getTimezoneOffset()*6e4).toISOString().slice(0,19).replaceAll(":","-");return ro(r,(e.evidenceChartTitle??e.queryID??"evidence-chart")+`_${n}.png`),t.dispose(),{destroy(){t.dispose()}}},Dl=(i,e)=>{Il("evidence-light",Oi);const{config:t,ratio:l,echartsOptions:s,seriesOptions:o,seriesColors:r,isMap:a,extraHeight:n,width:d}=e;let h={renderer:"canvas"};a&&(h.height=d*.5+n,i&&i.parentNode&&(i.style.height=h.height+"px",i.parentNode.style.height=h.height+"px"));const _=Li(i,"evidence-light",h);t.animation=!1,_.setOption(t),s&&_.setOption(s);const g=()=>{if(r){const E=_.getOption();if(!E)return;const O={...E};for(const z of Object.keys(r)){const F=E.series.findIndex(Q=>Q.name===z);F!==-1&&(O.series[F]={...O.series[F],itemStyle:{...O.series[F].itemStyle,color:r[z]}})}_.setOption(O)}},S=()=>{s&&_.setOption({...s})},k=()=>{let E=[];if(o){const O=t.series.reduce((z,{evidenceSeriesType:F},Q)=>((F==="reference_line"||F==="reference_area"||F==="reference_point")&&z.push(Q),z),[]);for(let z=0;z<t.series.length;z++)O.includes(z)?E.push({}):E.push({...o});_.setOption({series:E})}};S(),g(),k();let f=_.getConnectedDataURL({type:"jpeg",pixelRatio:l,backgroundColor:"#fff",excludeComponents:["toolbox"]});i.innerHTML=`<img src=${f} width="100%" style="
        position: absolute; 
        top: 0;
        user-select: all;
        -webkit-user-select: all;
        -moz-user-select: all;
        -ms-user-select: all;
    " />`,e.config.animation=!0};function ar(i){let e;function t(o,r){return o[9]?fr:dr}let l=t(i),s=l(i);return{c(){s.c(),e=dt()},l(o){s.l(o),e=dt()},m(o,r){s.m(o,r),L(o,e,r)},p(o,r){l===(l=t(o))&&s?s.p(o,r):(s.d(1),s=l(o),s&&(s.c(),s.m(e.parentNode,e)))},d(o){o&&c(e),s.d(o)}}}function ur(i){let e,t,l,s;return{c(){e=V("div"),this.h()},l(o){e=Y(o,"DIV",{class:!0,style:!0}),se(e).forEach(c),this.h()},h(){T(e,"class","chart"),B(e,"height",i[1]),B(e,"width",i[2]),B(e,"margin-left","0"),B(e,"margin-top","15px"),B(e,"margin-bottom","10px"),B(e,"overflow","visible"),B(e,"break-inside","avoid")},m(o,r){L(o,e,r),l||(s=Kt(t=Dl.call(null,e,{config:i[0],ratio:2,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13]})),l=!0)},p(o,r){r&2&&B(e,"height",o[1]),r&4&&B(e,"width",o[2]),t&&Qt(t.update)&&r&8289&&t.update.call(null,{config:o[0],ratio:2,echartsOptions:o[5],seriesOptions:o[6],seriesColors:o[13]})},d(o){o&&c(e),l=!1,s()}}}function dr(i){let e,t,l,s,o,r,a;return{c(){e=V("div"),l=K(),s=V("div"),this.h()},l(n){e=Y(n,"DIV",{class:!0,style:!0}),se(e).forEach(c),l=X(n),s=Y(n,"DIV",{class:!0,style:!0}),se(s).forEach(c),this.h()},h(){T(e,"class","chart md:hidden"),B(e,"height",i[1]),B(e,"width","650px"),B(e,"margin-left","0"),B(e,"margin-top","15px"),B(e,"margin-bottom","10px"),B(e,"overflow","visible"),B(e,"break-inside","avoid"),T(s,"class","chart hidden md:block"),B(s,"height",i[1]),B(s,"width","841px"),B(s,"margin-left","0"),B(s,"margin-top","15px"),B(s,"margin-bottom","10px"),B(s,"overflow","visible"),B(s,"break-inside","avoid")},m(n,d){L(n,e,d),L(n,l,d),L(n,s,d),r||(a=[Kt(t=Dl.call(null,e,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:650})),Kt(o=Dl.call(null,s,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:841}))],r=!0)},p(n,d){d&2&&B(e,"height",n[1]),t&&Qt(t.update)&&d&8673&&t.update.call(null,{config:n[0],ratio:4,echartsOptions:n[5],seriesOptions:n[6],seriesColors:n[13],isMap:n[7],extraHeight:n[8],width:650}),d&2&&B(s,"height",n[1]),o&&Qt(o.update)&&d&8673&&o.update.call(null,{config:n[0],ratio:4,echartsOptions:n[5],seriesOptions:n[6],seriesColors:n[13],isMap:n[7],extraHeight:n[8],width:841})},d(n){n&&(c(e),c(l),c(s)),r=!1,Rl(a)}}}function fr(i){let e,t,l,s,o,r,a;return{c(){e=V("div"),l=K(),s=V("div"),this.h()},l(n){e=Y(n,"DIV",{class:!0,style:!0}),se(e).forEach(c),l=X(n),s=Y(n,"DIV",{class:!0,style:!0}),se(s).forEach(c),this.h()},h(){T(e,"class","chart md:hidden"),B(e,"height",i[1]),B(e,"width",i[11]+"px"),B(e,"margin-left","0"),B(e,"margin-top","15px"),B(e,"margin-bottom","10px"),B(e,"overflow","visible"),B(e,"break-inside","avoid"),T(s,"class","chart hidden md:block"),B(s,"height",i[1]),B(s,"width",i[10]+"px"),B(s,"margin-left","0"),B(s,"margin-top","15px"),B(s,"margin-bottom","10px"),B(s,"overflow","visible"),B(s,"break-inside","avoid")},m(n,d){L(n,e,d),L(n,l,d),L(n,s,d),r||(a=[Kt(t=Dl.call(null,e,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:i[11]})),Kt(o=Dl.call(null,s,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:i[10]}))],r=!0)},p(n,d){d&2&&B(e,"height",n[1]),d&2048&&B(e,"width",n[11]+"px"),t&&Qt(t.update)&&d&10721&&t.update.call(null,{config:n[0],ratio:4,echartsOptions:n[5],seriesOptions:n[6],seriesColors:n[13],isMap:n[7],extraHeight:n[8],width:n[11]}),d&2&&B(s,"height",n[1]),d&1024&&B(s,"width",n[10]+"px"),o&&Qt(o.update)&&d&9697&&o.update.call(null,{config:n[0],ratio:4,echartsOptions:n[5],seriesOptions:n[6],seriesColors:n[13],isMap:n[7],extraHeight:n[8],width:n[10]})},d(n){n&&(c(e),c(l),c(s)),r=!1,Rl(a)}}}function hr(i){let e;function t(o,r){if(o[3])return ur;if(o[4])return ar}let l=t(i),s=l&&l(i);return{c(){s&&s.c(),e=dt()},l(o){s&&s.l(o),e=dt()},m(o,r){s&&s.m(o,r),L(o,e,r)},p(o,[r]){l===(l=t(o))&&s?s.p(o,r):(s&&s.d(1),s=l&&l(o),s&&(s.c(),s.m(e.parentNode,e)))},i:_e,o:_e,d(o){o&&c(e),s&&s.d(o)}}}function _r(i,e,t){let l,s,o,r,a,n,d=_e,h=()=>(d(),d=gt(l,m=>t(13,n=m)),l);i.$$.on_destroy.push(()=>d());const{resolveColorsObject:_}=Et();let{config:g=void 0}=e,{height:S="291px"}=e,{width:k="100%"}=e,{copying:f=!1}=e,{printing:E=!1}=e,{echartsOptions:O=void 0}=e,{seriesOptions:z=void 0}=e,{seriesColors:F=void 0}=e,{isMap:Q=!1}=e,{extraHeight:W=void 0}=e,H=!1,U,I;const q=Ll("gridConfig");return q&&(H=!0,{cols:U,gapWidth:I}=q),i.$$set=m=>{"config"in m&&t(0,g=m.config),"height"in m&&t(1,S=m.height),"width"in m&&t(2,k=m.width),"copying"in m&&t(3,f=m.copying),"printing"in m&&t(4,E=m.printing),"echartsOptions"in m&&t(5,O=m.echartsOptions),"seriesOptions"in m&&t(6,z=m.seriesOptions),"seriesColors"in m&&t(14,F=m.seriesColors),"isMap"in m&&t(7,Q=m.isMap),"extraHeight"in m&&t(8,W=m.extraHeight)},i.$$.update=()=>{i.$$.dirty&16384&&h(t(12,l=_(F))),i.$$.dirty&32768&&t(18,s=Math.min(Number(U),2)),i.$$.dirty&327680&&t(11,o=(650-Number(I)*(s-1))/s),i.$$.dirty&32768&&t(17,r=Math.min(Number(U),3)),i.$$.dirty&196608&&t(10,a=(841-Number(I)*(r-1))/r)},[g,S,k,f,E,O,z,Q,W,H,a,o,l,n,F,U,I,r,s]}class cr extends _t{constructor(e){super(),ct(this,e,_r,hr,ht,{config:0,height:1,width:2,copying:3,printing:4,echartsOptions:5,seriesOptions:6,seriesColors:14,isMap:7,extraHeight:8})}}function mr(i){let e,t,l="Loading...",s,o,r;return{c(){e=V("div"),t=V("span"),t.textContent=l,s=K(),o=V("div"),this.h()},l(a){e=Y(a,"DIV",{role:!0,class:!0});var n=se(e);t=Y(n,"SPAN",{class:!0,"data-svelte-h":!0}),St(t)!=="svelte-1wtojot"&&(t.textContent=l),s=X(n),o=Y(n,"DIV",{class:!0,style:!0}),se(o).forEach(c),n.forEach(c),this.h()},h(){T(t,"class","sr-only"),T(o,"class","bg-base-100 rounded-md max-w-[100%]"),B(o,"height",i[0]),B(o,"margin-top","15px"),B(o,"margin-bottom","31px"),T(e,"role","status"),T(e,"class","animate-pulse")},m(a,n){L(a,e,n),J(e,t),J(e,s),J(e,o)},p(a,[n]){n&1&&B(o,"height",a[0])},i(a){a&&(r||Xt(()=>{r=Ai(e,no,{}),r.start()}))},o:_e,d(a){a&&c(e)}}}function yr(i,e,t){let{height:l="231px"}=e;return i.$$set=s=>{"height"in s&&t(0,l=s.height)},[l]}class br extends _t{constructor(e){super(),ct(this,e,yr,mr,ht,{height:0})}}function ds(i){let e,t,l,s;const o=[kr,gr],r=[];function a(n,d){return 1}return e=a(),t=r[e]=o[e](i),{c(){t.c(),l=dt()},l(n){t.l(n),l=dt()},m(n,d){r[e].m(n,d),L(n,l,d),s=!0},p(n,d){t.p(n,d)},i(n){s||(C(t),s=!0)},o(n){M(t),s=!1},d(n){n&&c(l),r[e].d(n)}}}function gr(i){let e,t,l,s;return{c(){e=V("div"),this.h()},l(o){e=Y(o,"DIV",{class:!0,style:!0}),se(e).forEach(c),this.h()},h(){T(e,"class","chart svelte-19r8f8"),B(e,"height",i[3]),B(e,"width",i[4]),B(e,"overflow","visible"),B(e,"display",i[15]?"none":"inherit")},m(o,r){L(o,e,r),l||(s=Kt(t=rr.call(null,e,{config:i[0],...i[25],echartsOptions:i[9],seriesOptions:i[10],dispatch:i[24],renderer:i[6],connectGroup:i[12],xAxisLabelOverflow:i[13],seriesColors:i[19],theme:i[20]})),l=!0)},p(o,r){r[0]&8&&B(e,"height",o[3]),r[0]&16&&B(e,"width",o[4]),r[0]&32768&&B(e,"display",o[15]?"none":"inherit"),t&&Qt(t.update)&&r[0]&35141185&&t.update.call(null,{config:o[0],...o[25],echartsOptions:o[9],seriesOptions:o[10],dispatch:o[24],renderer:o[6],connectGroup:o[12],xAxisLabelOverflow:o[13],seriesColors:o[19],theme:o[20]})},i:_e,o:_e,d(o){o&&c(e),l=!1,s()}}}function kr(i){let e,t;return e=new br({props:{height:i[3]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&8&&(o.height=l[3]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function fs(i){let e,t,l,s=i[8]&&hs(i),o=i[5]&&i[7]&&_s(i);return{c(){e=V("div"),s&&s.c(),t=K(),o&&o.c(),this.h()},l(r){e=Y(r,"DIV",{class:!0});var a=se(e);s&&s.l(a),t=X(a),o&&o.l(a),a.forEach(c),this.h()},h(){T(e,"class","chart-footer svelte-19r8f8")},m(r,a){L(r,e,a),s&&s.m(e,null),J(e,t),o&&o.m(e,null),l=!0},p(r,a){r[8]?s?(s.p(r,a),a[0]&256&&C(s,1)):(s=hs(r),s.c(),C(s,1),s.m(e,t)):s&&(it(),M(s,1,1,()=>{s=null}),st()),r[5]&&r[7]?o?(o.p(r,a),a[0]&160&&C(o,1)):(o=_s(r),o.c(),C(o,1),o.m(e,null)):o&&(it(),M(o,1,1,()=>{o=null}),st())},i(r){l||(C(s),C(o),l=!0)},o(r){M(s),M(o),l=!1},d(r){r&&c(e),s&&s.d(),o&&o.d()}}}function hs(i){let e,t;return e=new Ei({props:{text:"Save Image",class:"download-button",downloadData:i[32],display:i[17],queryID:i[1],$$slots:{default:[wr]},$$scope:{ctx:i}}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&16384&&(o.downloadData=l[32]),s[0]&131072&&(o.display=l[17]),s[0]&2&&(o.queryID=l[1]),s[1]&32&&(o.$$scope={dirty:s,ctx:l}),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function wr(i){let e,t,l,s;return{c(){e=hl("svg"),t=hl("rect"),l=hl("circle"),s=hl("path"),this.h()},l(o){e=fl(o,"svg",{xmlns:!0,width:!0,height:!0,viewBox:!0,fill:!0,stroke:!0,"stroke-width":!0,"stroke-linecap":!0,"stroke-linejoin":!0});var r=se(e);t=fl(r,"rect",{x:!0,y:!0,width:!0,height:!0,rx:!0}),se(t).forEach(c),l=fl(r,"circle",{cx:!0,cy:!0,r:!0}),se(l).forEach(c),s=fl(r,"path",{d:!0}),se(s).forEach(c),r.forEach(c),this.h()},h(){T(t,"x","3"),T(t,"y","3"),T(t,"width","18"),T(t,"height","18"),T(t,"rx","2"),T(l,"cx","8.5"),T(l,"cy","8.5"),T(l,"r","1.5"),T(s,"d","M20.4 14.5L16 10 4 20"),T(e,"xmlns","http://www.w3.org/2000/svg"),T(e,"width","12"),T(e,"height","12"),T(e,"viewBox","0 0 24 24"),T(e,"fill","none"),T(e,"stroke","#000"),T(e,"stroke-width","2"),T(e,"stroke-linecap","round"),T(e,"stroke-linejoin","round")},m(o,r){L(o,e,r),J(e,t),J(e,l),J(e,s)},p:_e,d(o){o&&c(e)}}}function _s(i){let e,t;return e=new Ei({props:{text:"Download Data",data:i[5],queryID:i[1],class:"download-button",display:i[17]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&32&&(o.data=l[5]),s[0]&2&&(o.queryID=l[1]),s[0]&131072&&(o.display=l[17]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function cs(i){let e,t;return e=new ao({props:{source:JSON.stringify(i[0],void 0,3),copyToClipboard:!0,$$slots:{default:[Sr]},$$scope:{ctx:i}}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&1&&(o.source=JSON.stringify(l[0],void 0,3)),s[0]&1|s[1]&32&&(o.$$scope={dirty:s,ctx:l}),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Sr(i){let e=JSON.stringify(i[0],void 0,3)+"",t;return{c(){t=Ke(e)},l(l){t=Xe(l,e)},m(l,s){L(l,t,s)},p(l,s){s[0]&1&&e!==(e=JSON.stringify(l[0],void 0,3)+"")&&at(t,e)},d(l){l&&c(t)}}}function ms(i){let e,t,l,s;return{c(){e=V("div"),this.h()},l(o){e=Y(o,"DIV",{class:!0,style:!0}),se(e).forEach(c),this.h()},h(){T(e,"class","chart svelte-19r8f8"),B(e,"display","none"),B(e,"visibility","visible"),B(e,"height",i[3]),B(e,"width","666px"),B(e,"margin-left","0"),B(e,"margin-top","15px"),B(e,"margin-bottom","15px"),B(e,"overflow","visible")},m(o,r){L(o,e,r),l||(s=Kt(t=nr.call(null,e,{config:i[0],...i[25],echartsOptions:i[9],seriesOptions:i[10],seriesColors:i[19],queryID:i[1],evidenceChartTitle:i[2],theme:i[20],backgroundColor:i[21].colors["base-100"]})),l=!0)},p(o,r){r[0]&8&&B(e,"height",o[3]),t&&Qt(t.update)&&r[0]&37225991&&t.update.call(null,{config:o[0],...o[25],echartsOptions:o[9],seriesOptions:o[10],seriesColors:o[19],queryID:o[1],evidenceChartTitle:o[2],theme:o[20],backgroundColor:o[21].colors["base-100"]})},d(o){o&&c(e),l=!1,s()}}}function Tr(i){let e,t,l,s,o,r,a,n,d,h,_=!i[16]&&ds(i);l=new cr({props:{config:i[0],height:i[3],width:i[4],copying:i[15],printing:i[16],echartsOptions:i[9],seriesOptions:i[10],seriesColors:i[18]}});let g=(i[7]||i[8])&&fs(i),S=i[11]&&!i[16]&&cs(i),k=i[14]&&ms(i);return{c(){e=V("div"),_&&_.c(),t=K(),ue(l.$$.fragment),s=K(),g&&g.c(),o=K(),S&&S.c(),r=K(),k&&k.c(),a=dt(),this.h()},l(f){e=Y(f,"DIV",{role:!0,class:!0});var E=se(e);_&&_.l(E),t=X(E),ae(l.$$.fragment,E),s=X(E),g&&g.l(E),o=X(E),S&&S.l(E),E.forEach(c),r=X(f),k&&k.l(f),a=dt(),this.h()},h(){T(e,"role","none"),T(e,"class","chart-container mt-2 mb-3 svelte-19r8f8")},m(f,E){L(f,e,E),_&&_.m(e,null),J(e,t),ne(l,e,null),J(e,s),g&&g.m(e,null),J(e,o),S&&S.m(e,null),L(f,r,E),k&&k.m(f,E),L(f,a,E),n=!0,d||(h=[bt(window,"copy",i[27]),bt(window,"beforeprint",i[28]),bt(window,"afterprint",i[29]),bt(window,"export-beforeprint",i[30]),bt(window,"export-afterprint",i[31]),bt(e,"mouseenter",i[33]),bt(e,"mouseleave",i[34])],d=!0)},p(f,E){f[16]?_&&(it(),M(_,1,1,()=>{_=null}),st()):_?(_.p(f,E),E[0]&65536&&C(_,1)):(_=ds(f),_.c(),C(_,1),_.m(e,t));const O={};E[0]&1&&(O.config=f[0]),E[0]&8&&(O.height=f[3]),E[0]&16&&(O.width=f[4]),E[0]&32768&&(O.copying=f[15]),E[0]&65536&&(O.printing=f[16]),E[0]&512&&(O.echartsOptions=f[9]),E[0]&1024&&(O.seriesOptions=f[10]),E[0]&262144&&(O.seriesColors=f[18]),l.$set(O),f[7]||f[8]?g?(g.p(f,E),E[0]&384&&C(g,1)):(g=fs(f),g.c(),C(g,1),g.m(e,o)):g&&(it(),M(g,1,1,()=>{g=null}),st()),f[11]&&!f[16]?S?(S.p(f,E),E[0]&67584&&C(S,1)):(S=cs(f),S.c(),C(S,1),S.m(e,null)):S&&(it(),M(S,1,1,()=>{S=null}),st()),f[14]?k?k.p(f,E):(k=ms(f),k.c(),k.m(a.parentNode,a)):k&&(k.d(1),k=null)},i(f){n||(C(_),C(l.$$.fragment,f),C(g),C(S),n=!0)},o(f){M(_),M(l.$$.fragment,f),M(g),M(S),n=!1},d(f){f&&(c(e),c(r),c(a)),_&&_.d(),re(l),g&&g.d(),S&&S.d(),k&&k.d(f),d=!1,Rl(h)}}}function Cr(i,e,t){let l;const s=["config","queryID","evidenceChartTitle","height","width","data","renderer","downloadableData","downloadableImage","echartsOptions","seriesOptions","printEchartsConfig","seriesColors","connectGroup","xAxisLabelOverflow"];let o=Ui(e,s),r,a=_e,n=()=>(a(),a=gt(l,Z=>t(19,r=Z)),l),d,h;i.$$.on_destroy.push(()=>a());const{activeAppearance:_,theme:g,resolveColorsObject:S}=Et();Ct(i,_,Z=>t(20,d=Z)),Ct(i,g,Z=>t(21,h=Z));let{config:k=void 0}=e,{queryID:f=void 0}=e,{evidenceChartTitle:E=void 0}=e,{height:O="291px"}=e,{width:z="100%"}=e,{data:F}=e,{renderer:Q=void 0}=e,{downloadableData:W=void 0}=e,{downloadableImage:H=void 0}=e,{echartsOptions:U=void 0}=e,{seriesOptions:I=void 0}=e,{printEchartsConfig:q}=e,{seriesColors:m=void 0}=e,{connectGroup:j=void 0}=e,{xAxisLabelOverflow:N=void 0}=e;const P=Zs();let v=!1,te=!1,x=!1,de=!1;const p=()=>{t(15,te=!0),Js(),setTimeout(()=>{t(15,te=!1)},0)},$=()=>t(16,x=!0),fe=()=>t(16,x=!1),G=()=>t(16,x=!0),ee=()=>t(16,x=!1),he=()=>{t(14,v=!0),setTimeout(()=>{t(14,v=!1)},0)},Se=()=>t(17,de=!0),ke=()=>t(17,de=!1);return i.$$set=Z=>{e=qt(qt({},e),Ol(Z)),t(25,o=Ui(e,s)),"config"in Z&&t(0,k=Z.config),"queryID"in Z&&t(1,f=Z.queryID),"evidenceChartTitle"in Z&&t(2,E=Z.evidenceChartTitle),"height"in Z&&t(3,O=Z.height),"width"in Z&&t(4,z=Z.width),"data"in Z&&t(5,F=Z.data),"renderer"in Z&&t(6,Q=Z.renderer),"downloadableData"in Z&&t(7,W=Z.downloadableData),"downloadableImage"in Z&&t(8,H=Z.downloadableImage),"echartsOptions"in Z&&t(9,U=Z.echartsOptions),"seriesOptions"in Z&&t(10,I=Z.seriesOptions),"printEchartsConfig"in Z&&t(11,q=Z.printEchartsConfig),"seriesColors"in Z&&t(26,m=Z.seriesColors),"connectGroup"in Z&&t(12,j=Z.connectGroup),"xAxisLabelOverflow"in Z&&t(13,N=Z.xAxisLabelOverflow)},i.$$.update=()=>{i.$$.dirty[0]&67108864&&n(t(18,l=S(m)))},[k,f,E,O,z,F,Q,W,H,U,I,q,j,N,v,te,x,de,l,r,d,h,_,g,P,o,m,p,$,fe,G,ee,he,Se,ke]}class Ar extends _t{constructor(e){super(),ct(this,e,Cr,Tr,ht,{config:0,queryID:1,evidenceChartTitle:2,height:3,width:4,data:5,renderer:6,downloadableData:7,downloadableImage:8,echartsOptions:9,seriesOptions:10,printEchartsConfig:11,seriesColors:26,connectGroup:12,xAxisLabelOverflow:13},null,[-1,-1])}}function Ml(i,e){const t=new Set(i.map(l=>l[e]));return Array.from(t)}function Er(i,e){return Yt(i,uo({count:fo(e)}))[0].count}function Lr(i,e,t){let l;if(typeof t!="object")l=Yt(i,wi(e,Vi({xTotal:Si(t)})),mi({percentOfX:Qi(t,"xTotal")}),Yi({percentOfX:t+"_pct"}));else{l=Yt(i,mi({valueSum:0}));for(let s=0;s<l.length;s++){l[s].valueSum=0;for(let o=0;o<t.length;o++)l[s].valueSum=l[s].valueSum+l[s][t[o]]}l=Yt(l,wi(e,Vi({xTotal:Si("valueSum")})));for(let s=0;s<t.length;s++)l=Yt(l,mi({percentOfX:Qi(t[s],"xTotal")}),Yi({percentOfX:t[s]+"_pct"}))}return l}function Al(i,e,t){return[...i].sort((l,s)=>(l[e]<s[e]?-1:1)*(t?1:-1))}function Mi(i,e,t){const l=e+t;return i%l<e?0:1}function Or(i){let e,t;return e=new zs({props:{error:i[14],title:i[8]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&16384&&(o.error=l[14]),s[0]&256&&(o.title=l[8]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Ir(i){let e,t,l;const s=i[136].default,o=Fl(s,i,i[135],null);return t=new Ar({props:{config:i[20],height:i[15],width:i[13],data:i[0],queryID:i[6],evidenceChartTitle:i[7],showAllXAxisLabels:i[1],swapXY:i[3],echartsOptions:i[9],seriesOptions:i[10],printEchartsConfig:i[2],renderer:i[11],downloadableData:i[4],downloadableImage:i[5],connectGroup:i[12],xAxisLabelOverflow:i[23],seriesColors:i[16]}}),{c(){o&&o.c(),e=K(),ue(t.$$.fragment)},l(r){o&&o.l(r),e=X(r),ae(t.$$.fragment,r)},m(r,a){o&&o.m(r,a),L(r,e,a),ne(t,r,a),l=!0},p(r,a){o&&o.p&&(!l||a[4]&2048)&&Nl(o,s,r,r[135],l?Pl(s,r[135],a,null):zl(r[135]),null);const n={};a[0]&1048576&&(n.config=r[20]),a[0]&32768&&(n.height=r[15]),a[0]&8192&&(n.width=r[13]),a[0]&1&&(n.data=r[0]),a[0]&64&&(n.queryID=r[6]),a[0]&128&&(n.evidenceChartTitle=r[7]),a[0]&2&&(n.showAllXAxisLabels=r[1]),a[0]&8&&(n.swapXY=r[3]),a[0]&512&&(n.echartsOptions=r[9]),a[0]&1024&&(n.seriesOptions=r[10]),a[0]&4&&(n.printEchartsConfig=r[2]),a[0]&2048&&(n.renderer=r[11]),a[0]&16&&(n.downloadableData=r[4]),a[0]&32&&(n.downloadableImage=r[5]),a[0]&4096&&(n.connectGroup=r[12]),a[0]&65536&&(n.seriesColors=r[16]),t.$set(n)},i(r){l||(C(o,r),C(t.$$.fragment,r),l=!0)},o(r){M(o,r),M(t.$$.fragment,r),l=!1},d(r){r&&c(e),o&&o.d(r),re(t,r)}}}function Dr(i){let e,t,l,s;const o=[Ir,Or],r=[];function a(n,d){return n[14]?1:0}return e=a(i),t=r[e]=o[e](i),{c(){t.c(),l=dt()},l(n){t.l(n),l=dt()},m(n,d){r[e].m(n,d),L(n,l,d),s=!0},p(n,d){let h=e;e=a(n),e===h?r[e].p(n,d):(it(),M(r[h],1,1,()=>{r[h]=null}),st(),t=r[e],t?t.p(n,d):(t=r[e]=o[e](n),t.c()),C(t,1),t.m(l.parentNode,l))},i(n){s||(C(t),s=!0)},o(n){M(t),s=!1},d(n){n&&c(l),r[e].d(n)}}}function Mr(i,e,t){let l,s,o,r,a,n=_e,d=()=>(n(),n=gt(o,w=>t(131,a=w)),o),h,_,g=_e,S=()=>(g(),g=gt(s,w=>t(133,_=w)),s),k,f=_e,E=()=>(f(),f=gt(l,w=>t(134,k=w)),l),O;i.$$.on_destroy.push(()=>n()),i.$$.on_destroy.push(()=>g()),i.$$.on_destroy.push(()=>f());let{$$slots:z={},$$scope:F}=e,Q=Ci({}),W=Ci({});Ct(i,W,w=>t(20,O=w));const{theme:H,resolveColor:U,resolveColorsObject:I,resolveColorPalette:q}=Et();Ct(i,H,w=>t(132,h=w));let{data:m=void 0}=e,{queryID:j=void 0}=e,{x:N=void 0}=e,{y:P=void 0}=e,{y2:v=void 0}=e,{series:te=void 0}=e,{size:x=void 0}=e,{tooltipTitle:de=void 0}=e,{showAllXAxisLabels:p=void 0}=e,{printEchartsConfig:$=!1}=e,fe=!!P,G=!!N,{swapXY:ee=!1}=e,{title:he=void 0}=e,{subtitle:Se=void 0}=e,{chartType:ke="Chart"}=e,{bubble:Z=!1}=e,{hist:oe=!1}=e,{boxplot:Fe=!1}=e,ye,{xType:we=void 0}=e,{xAxisTitle:Ne="false"}=e,{xBaseline:Te=!0}=e,{xTickMarks:ce=!1}=e,{xGridlines:Ee=!1}=e,{xAxisLabels:me=!0}=e,{sort:ze=!0}=e,{xFmt:Me=void 0}=e,{xMin:pe=void 0}=e,{xMax:Le=void 0}=e,{yLog:be=!1}=e,{yType:Pe=be===!0?"log":"value"}=e,{yLogBase:Je=10}=e,{yAxisTitle:Oe="false"}=e,{yBaseline:Ce=!1}=e,{yTickMarks:Ie=!1}=e,{yGridlines:De=!0}=e,{yAxisLabels:R=!0}=e,{yMin:Re=void 0}=e,{yMax:$e=void 0}=e,{yScale:Ae=!1}=e,{yFmt:xe=void 0}=e,{yAxisColor:et="true"}=e,{y2AxisTitle:tt="false"}=e,{y2Baseline:Qe=!1}=e,{y2TickMarks:D=!1}=e,{y2Gridlines:le=!0}=e,{y2AxisLabels:ot=!0}=e,{y2Min:rt=void 0}=e,{y2Max:Ge=void 0}=e,{y2Scale:qe=!1}=e,{y2Fmt:ve=void 0}=e,{y2AxisColor:je="true"}=e,{sizeFmt:Be=void 0}=e,{colorPalette:We="default"}=e,{legend:ge=void 0}=e,{echartsOptions:Ye=void 0}=e,{seriesOptions:Ze=void 0}=e,{seriesColors:Ve=void 0}=e,{stackType:u=void 0}=e,{stacked100:A=!1}=e,{chartAreaHeight:ut}=e,{renderer:y=void 0}=e,{downloadableData:b=!0}=e,{downloadableImage:Bt=!0}=e,{connectGroup:cl=void 0}=e,{leftPadding:Zt=void 0}=e,{rightPadding:Jt=void 0}=e,{xLabelWrap:Mt=!1}=e;const ql=Mt?"break":"truncate";let Ue,Ut,Ht=[],Ot=[],xt,Rt,kt,$t,wt,yt,It,vl,Vl,ml,pl,Xl,Bl,el,Kl,Ql,yl,tl,Zl,Jl,xl,$l,ei,ti,li,ii,si,oi,ri,ll,bl,gl,Ul,Hl,ni,ai,il,ui,di,Gl,Ri,fi,Gt=[],sl=!0,Dt=[],kl=[],At,wl,hi,jt;return i.$$set=w=>{"data"in w&&t(0,m=w.data),"queryID"in w&&t(6,j=w.queryID),"x"in w&&t(24,N=w.x),"y"in w&&t(25,P=w.y),"y2"in w&&t(49,v=w.y2),"series"in w&&t(50,te=w.series),"size"in w&&t(51,x=w.size),"tooltipTitle"in w&&t(52,de=w.tooltipTitle),"showAllXAxisLabels"in w&&t(1,p=w.showAllXAxisLabels),"printEchartsConfig"in w&&t(2,$=w.printEchartsConfig),"swapXY"in w&&t(3,ee=w.swapXY),"title"in w&&t(7,he=w.title),"subtitle"in w&&t(53,Se=w.subtitle),"chartType"in w&&t(8,ke=w.chartType),"bubble"in w&&t(54,Z=w.bubble),"hist"in w&&t(55,oe=w.hist),"boxplot"in w&&t(56,Fe=w.boxplot),"xType"in w&&t(26,we=w.xType),"xAxisTitle"in w&&t(27,Ne=w.xAxisTitle),"xBaseline"in w&&t(28,Te=w.xBaseline),"xTickMarks"in w&&t(29,ce=w.xTickMarks),"xGridlines"in w&&t(30,Ee=w.xGridlines),"xAxisLabels"in w&&t(31,me=w.xAxisLabels),"sort"in w&&t(32,ze=w.sort),"xFmt"in w&&t(57,Me=w.xFmt),"xMin"in w&&t(58,pe=w.xMin),"xMax"in w&&t(59,Le=w.xMax),"yLog"in w&&t(33,be=w.yLog),"yType"in w&&t(60,Pe=w.yType),"yLogBase"in w&&t(61,Je=w.yLogBase),"yAxisTitle"in w&&t(34,Oe=w.yAxisTitle),"yBaseline"in w&&t(35,Ce=w.yBaseline),"yTickMarks"in w&&t(36,Ie=w.yTickMarks),"yGridlines"in w&&t(37,De=w.yGridlines),"yAxisLabels"in w&&t(38,R=w.yAxisLabels),"yMin"in w&&t(62,Re=w.yMin),"yMax"in w&&t(63,$e=w.yMax),"yScale"in w&&t(39,Ae=w.yScale),"yFmt"in w&&t(64,xe=w.yFmt),"yAxisColor"in w&&t(65,et=w.yAxisColor),"y2AxisTitle"in w&&t(40,tt=w.y2AxisTitle),"y2Baseline"in w&&t(41,Qe=w.y2Baseline),"y2TickMarks"in w&&t(42,D=w.y2TickMarks),"y2Gridlines"in w&&t(43,le=w.y2Gridlines),"y2AxisLabels"in w&&t(44,ot=w.y2AxisLabels),"y2Min"in w&&t(66,rt=w.y2Min),"y2Max"in w&&t(67,Ge=w.y2Max),"y2Scale"in w&&t(45,qe=w.y2Scale),"y2Fmt"in w&&t(68,ve=w.y2Fmt),"y2AxisColor"in w&&t(69,je=w.y2AxisColor),"sizeFmt"in w&&t(70,Be=w.sizeFmt),"colorPalette"in w&&t(71,We=w.colorPalette),"legend"in w&&t(46,ge=w.legend),"echartsOptions"in w&&t(9,Ye=w.echartsOptions),"seriesOptions"in w&&t(10,Ze=w.seriesOptions),"seriesColors"in w&&t(72,Ve=w.seriesColors),"stackType"in w&&t(73,u=w.stackType),"stacked100"in w&&t(74,A=w.stacked100),"chartAreaHeight"in w&&t(47,ut=w.chartAreaHeight),"renderer"in w&&t(11,y=w.renderer),"downloadableData"in w&&t(4,b=w.downloadableData),"downloadableImage"in w&&t(5,Bt=w.downloadableImage),"connectGroup"in w&&t(12,cl=w.connectGroup),"leftPadding"in w&&t(75,Zt=w.leftPadding),"rightPadding"in w&&t(76,Jt=w.rightPadding),"xLabelWrap"in w&&t(48,Mt=w.xLabelWrap),"$$scope"in w&&t(135,F=w.$$scope)},i.$$.update=()=>{var w,Fi,Ni,zi,Pi,qi;if(i.$$.dirty[0]&4&&t(2,$=lt($)),i.$$.dirty[0]&8&&t(3,ee=lt(ee)),i.$$.dirty[0]&268435456&&t(28,Te=lt(Te)),i.$$.dirty[0]&536870912&&t(29,ce=lt(ce)),i.$$.dirty[0]&1073741824&&t(30,Ee=lt(Ee)),i.$$.dirty[1]&1&&t(31,me=lt(me)),i.$$.dirty[1]&2&&t(32,ze=lt(ze)),i.$$.dirty[1]&4&&t(33,be=lt(be)),i.$$.dirty[1]&16&&t(35,Ce=lt(Ce)),i.$$.dirty[1]&32&&t(36,Ie=lt(Ie)),i.$$.dirty[1]&64&&t(37,De=lt(De)),i.$$.dirty[1]&128&&t(38,R=lt(R)),i.$$.dirty[1]&256&&t(39,Ae=lt(Ae)),i.$$.dirty[2]&8&&E(t(19,l=U(et))),i.$$.dirty[1]&1024&&t(41,Qe=lt(Qe)),i.$$.dirty[1]&2048&&t(42,D=lt(D)),i.$$.dirty[1]&4096&&t(43,le=lt(le)),i.$$.dirty[1]&8192&&t(44,ot=lt(ot)),i.$$.dirty[1]&16384&&t(45,qe=lt(qe)),i.$$.dirty[2]&128&&S(t(18,s=U(je))),i.$$.dirty[2]&512&&d(t(17,o=q(We))),i.$$.dirty[2]&1024&&t(16,r=I(Ve)),i.$$.dirty[0]&16&&t(4,b=lt(b)),i.$$.dirty[0]&32&&t(5,Bt=lt(Bt)),i.$$.dirty[1]&131072&&t(48,Mt=lt(Mt)),i.$$.dirty[0]&2130731403|i.$$.dirty[1]&2147352575|i.$$.dirty[2]&2147481975|i.$$.dirty[3]&2147483647|i.$$.dirty[4]&2047)try{if(t(14,wl=void 0),t(124,Gt=[]),t(83,Ot=[]),t(126,Dt=[]),t(127,kl=[]),t(85,Rt=[]),t(77,fe=!!P),t(78,G=!!N),Ti(m),t(80,Ue=Cl(m)),t(81,Ut=Object.keys(Ue)),G||t(24,N=Ut[0]),!fe){t(82,Ht=Ut.filter(function(ie){return![N,te,x].includes(ie)}));for(let ie=0;ie<Ht.length;ie++)t(85,Rt=Ht[ie]),t(84,xt=Ue[Rt].type),xt==="number"&&Ot.push(Rt);t(25,P=Ot.length>1?Ot:Ot[0])}Z?t(79,ye={x:N,y:P,size:x}):oe?t(79,ye={x:N}):Fe?t(79,ye={}):t(79,ye={x:N,y:P});for(let ie in ye)ye[ie]==null&&Gt.push(ie);if(Gt.length===1)throw Error(new Intl.ListFormat().format(Gt)+" is required");if(Gt.length>1)throw Error(new Intl.ListFormat().format(Gt)+" are required");if(A===!0&&P.includes("_pct")&&sl===!1)if(typeof P=="object"){for(let ie=0;ie<P.length;ie++)t(25,P[ie]=P[ie].replace("_pct",""),P);t(125,sl=!1)}else t(25,P=P.replace("_pct","")),t(125,sl=!1);if(N&&Dt.push(N),P)if(typeof P=="object")for(t(128,At=0);At<P.length;t(128,At++,At))Dt.push(P[At]);else Dt.push(P);if(v)if(typeof v=="object")for(t(128,At=0);At<v.length;t(128,At++,At))Dt.push(v[At]);else Dt.push(v);if(x&&Dt.push(x),te&&kl.push(te),de&&kl.push(de),Ti(m,Dt,kl),A===!0){if(t(0,m=Lr(m,N,P)),typeof P=="object"){for(let ie=0;ie<P.length;ie++)t(25,P[ie]=P[ie]+"_pct",P);t(125,sl=!1)}else t(25,P=P+"_pct"),t(125,sl=!1);t(80,Ue=Cl(m))}switch(t(86,kt=Ue[N].type),kt){case"number":t(86,kt="value");break;case"string":t(86,kt="category");break;case"date":t(86,kt="time");break;default:break}if(t(26,we=we==="category"?"category":kt),p?t(1,p=p==="true"||p===!0):t(1,p=we==="category"),ee&&we!=="category")throw Error("Horizontal charts do not support a value or time-based x-axis. You can either change your SQL query to output string values or set swapXY=false.");if(ee&&v)throw Error("Horizontal charts do not support a secondary y-axis. You can either set swapXY=false or remove the y2 prop from your chart.");if(ee&&t(26,we="category"),t(87,$t=kt==="value"&&we==="category"),t(0,m=ze?kt==="category"?Al(m,P,!1):Al(m,N,!0):m),kt==="time"&&t(0,m=Al(m,N,!0)),t(129,hi=Cl(m,"array")),t(130,jt=hi.filter(ie=>ie.type==="date")),t(130,jt=jt.map(ie=>ie.id)),jt.length>0)for(let ie=0;ie<jt.length;ie++)t(0,m=ho(m,jt[ie]));Me?t(88,wt=Tt(Me,(w=Ue[N].format)==null?void 0:w.valueType)):t(88,wt=Ue[N].format),P?xe?typeof P=="object"?t(89,yt=Tt(xe,(Fi=Ue[P[0]].format)==null?void 0:Fi.valueType)):t(89,yt=Tt(xe,(Ni=Ue[P].format)==null?void 0:Ni.valueType)):typeof P=="object"?t(89,yt=Ue[P[0]].format):t(89,yt=Ue[P].format):t(89,yt="str"),v&&(ve?typeof v=="object"?t(90,It=Tt(ve,(zi=Ue[v[0]].format)==null?void 0:zi.valueType)):t(90,It=Tt(ve,(Pi=Ue[v].format)==null?void 0:Pi.valueType)):typeof v=="object"?t(90,It=Ue[v[0]].format):t(90,It=Ue[v].format)),x&&(Be?t(91,vl=Tt(Be,(qi=Ue[x].format)==null?void 0:qi.valueType)):t(91,vl=Ue[x].format)),t(92,Vl=Ue[N].columnUnitSummary),P&&(typeof P=="object"?t(93,ml=Ue[P[0]].columnUnitSummary):t(93,ml=Ue[P].columnUnitSummary)),v&&(typeof v=="object"?t(94,pl=Ue[v[0]].columnUnitSummary):t(94,pl=Ue[v].columnUnitSummary)),t(27,Ne=Ne==="true"?Pt(N,wt):Ne==="false"?"":Ne),t(34,Oe=Oe==="true"?typeof P=="object"?"":Pt(P,yt):Oe==="false"?"":Oe),t(40,tt=tt==="true"?typeof v=="object"?"":Pt(v,It):tt==="false"?"":tt);let ol=typeof P=="object"?P.length:1,vi=te?Er(m,te):1,Sl=ol*vi,_i=typeof v=="object"?v.length:v?1:0,ci=Sl+_i;if(ge!==void 0&&t(46,ge=ge==="true"||ge===!0),t(46,ge=ge??ci>1),A===!0&&be===!0)throw Error("Log axis cannot be used in a 100% stacked chart");if(u==="stacked"&&ci>1&&be===!0)throw Error("Log axis cannot be used in a stacked chart");let rl;if(typeof P=="object"){rl=Ue[P[0]].columnUnitSummary.min;for(let ie=0;ie<P.length;ie++)Ue[P[ie]].columnUnitSummary.min<rl&&(rl=Ue[P[ie]].columnUnitSummary.min)}else P&&(rl=Ue[P].columnUnitSummary.min);if(be===!0&&rl<=0&&rl!==null)throw Error("Log axis cannot display values less than or equal to zero");Q.update(ie=>({...ie,data:m,x:N,y:P,y2:v,series:te,swapXY:ee,sort:ze,xType:we,xFormat:wt,yFormat:yt,y2Format:It,sizeFormat:vl,xMismatch:$t,size:x,yMin:Re,y2Min:rt,columnSummary:Ue,xAxisTitle:Ne,yAxisTitle:Oe,y2AxisTitle:tt,tooltipTitle:de,chartAreaHeight:ut,chartType:ke,yCount:ol,y2Count:_i})),t(95,Xl=Ml(m,N));let pi;if(ee?t(96,Bl={type:Pe,logBase:Je,position:"top",axisLabel:{show:R,hideOverlap:!0,showMaxLabel:!0,formatter(ie){return Wl(ie,yt,ml)},margin:4},min:Re,max:$e,scale:Ae,splitLine:{show:De},axisLine:{show:Ce,onZero:!1},axisTick:{show:Ie},boundaryGap:!1,z:2}):t(96,Bl={type:we,min:pe,max:Le,tooltip:{show:!0,position:"inside",formatter(ie){if(ie.isTruncated())return ie.name}},splitLine:{show:Ee},axisLine:{show:Te},axisTick:{show:ce},axisLabel:{show:me,hideOverlap:!0,showMaxLabel:we==="category"||we==="value",formatter:we==="time"||we==="category"?!1:function(ie){return Wl(ie,wt,Vl)},margin:6},scale:!0,z:2}),ee?t(97,el={type:we,inverse:"true",splitLine:{show:Ee},axisLine:{show:Te},axisTick:{show:ce},axisLabel:{show:me,hideOverlap:!0},scale:!0,min:pe,max:Le,z:2}):(t(97,el={type:Pe,logBase:Je,splitLine:{show:De},axisLine:{show:Ce,onZero:!1},axisTick:{show:Ie},axisLabel:{show:R,hideOverlap:!0,margin:4,formatter(ie){return Wl(ie,yt,ml)},color:v?k==="true"?a[0]:k!=="false"?k:void 0:void 0},name:Oe,nameLocation:"end",nameTextStyle:{align:"left",verticalAlign:"top",padding:[0,5,0,0],color:v?k==="true"?a[0]:k!=="false"?k:void 0:void 0},nameGap:6,min:Re,max:$e,scale:Ae,boundaryGap:["0%","1%"],z:2}),pi={type:"value",show:!1,alignTicks:!0,splitLine:{show:le},axisLine:{show:Qe,onZero:!1},axisTick:{show:D},axisLabel:{show:ot,hideOverlap:!0,margin:4,formatter(ie){return Wl(ie,It,pl)},color:_==="true"?a[Sl]:_!=="false"?_:void 0},name:tt,nameLocation:"end",nameTextStyle:{align:"right",verticalAlign:"top",padding:[0,0,0,5],color:_==="true"?a[Sl]:_!=="false"?_:void 0},nameGap:6,min:rt,max:Ge,scale:qe,boundaryGap:["0%","1%"],z:2},t(97,el=[el,pi])),ut){if(t(47,ut=Number(ut)),isNaN(ut))throw Error("chartAreaHeight must be a number");if(ut<=0)throw Error("chartAreaHeight must be a positive number")}else t(47,ut=180);t(100,yl=!!he),t(101,tl=!!Se),t(102,Zl=ge*(te!==null||typeof P=="object"&&P.length>1)),t(103,Jl=Oe!==""&&ee),t(104,xl=Ne!==""&&!ee),t(105,$l=15),t(106,ei=13),t(107,ti=6*tl),t(108,li=yl*$l+tl*ei+ti*Math.max(yl,tl)),t(109,ii=10),t(110,si=10),t(111,oi=14),t(112,ri=14),t(113,ll=15),t(113,ll=ll*Zl),t(114,bl=7),t(114,bl=bl*Math.max(yl,tl)),t(115,gl=li+bl),t(116,Ul=gl+ll+ri*Jl+ii),t(117,Hl=xl*oi+si),t(121,ui=8),t(123,Gl=1),ee&&(t(122,di=Xl.length),t(123,Gl=Math.max(1,di/ui))),t(118,ni=ut*Gl+Ul+Hl),t(119,ai=gl+ll+7),t(15,Ri=ni+"px"),t(13,fi="100%"),t(120,il=ee?Oe:Ne),il!==""&&t(120,il=il+" →"),t(98,Kl={id:"horiz-axis-title",type:"text",style:{text:il,textAlign:"right",fill:h.colors["base-content-muted"]},cursor:"auto",right:ee?"2%":"3%",top:ee?ai:null,bottom:ee?null:"2%"}),t(99,Ql={title:{text:he,subtext:Se,subtextStyle:{width:fi}},tooltip:{trigger:"axis",show:!0,formatter(ie){let nl,al,ul,jl;if(ci>1){al=ie[0].value[ee?1:0],nl=`<span id="tooltip" style='font-weight: 600;'>${ft(al,wt)}</span>`;for(let Wt=ie.length-1;Wt>=0;Wt--)ie[Wt].seriesName!=="stackTotal"&&(ul=ie[Wt].value[ee?0:1],nl=nl+`<br> <span style='font-size: 11px;'>${ie[Wt].marker} ${ie[Wt].seriesName}<span/><span style='float:right; margin-left: 10px; font-size: 12px;'>${ft(ul,Mi(ie[Wt].componentIndex,ol,_i)===0?yt:It)}</span>`)}else we==="value"?(al=ie[0].value[ee?1:0],ul=ie[0].value[ee?0:1],jl=ie[0].seriesName,nl=`<span id="tooltip" style='font-weight: 600;'>${Pt(N,wt)}: </span><span style='float:right; margin-left: 10px;'>${ft(al,wt)}</span><br/><span style='font-weight: 600;'>${Pt(jl,yt)}: </span><span style='float:right; margin-left: 10px;'>${ft(ul,yt)}</span>`):(al=ie[0].value[ee?1:0],ul=ie[0].value[ee?0:1],jl=ie[0].seriesName,nl=`<span id="tooltip" style='font-weight: 600;'>${ft(al,wt)}</span><br/><span>${Pt(jl,yt)}: </span><span style='float:right; margin-left: 10px;'>${ft(ul,yt)}</span>`);return nl},confine:!0,axisPointer:{type:"shadow"},extraCssText:'box-shadow: 0 3px 6px rgba(0,0,0,.15); box-shadow: 0 2px 4px rgba(0,0,0,.12); z-index: 1; font-feature-settings: "cv02", "tnum";',order:"valueDesc"},legend:{show:ge,type:"scroll",top:gl,padding:[0,0,0,0],data:[]},grid:{left:Zt??(ee?"1%":"0.8%"),right:Jt??(ee?"4%":"3%"),bottom:Hl,top:Ul,containLabel:!0},xAxis:Bl,yAxis:el,series:[],animation:!0,graphic:Kl,color:a}),W.update(()=>Ql)}catch(ol){if(t(14,wl=ol.message),console.error("\x1B[31m%s\x1B[0m",`Error in ${ke}: ${ol.message}`),Ns)throw wl;Q.update(Sl=>({...Sl,error:wl}))}i.$$.dirty[0]&1},ki(Ii,Q),ki(Di,W),[m,p,$,ee,b,Bt,j,he,ke,Ye,Ze,y,cl,fi,wl,Ri,r,o,s,l,O,W,H,ql,N,P,we,Ne,Te,ce,Ee,me,ze,be,Oe,Ce,Ie,De,R,Ae,tt,Qe,D,le,ot,qe,ge,ut,Mt,v,te,x,de,Se,Z,oe,Fe,Me,pe,Le,Pe,Je,Re,$e,xe,et,rt,Ge,ve,je,Be,We,Ve,u,A,Zt,Jt,fe,G,ye,Ue,Ut,Ht,Ot,xt,Rt,kt,$t,wt,yt,It,vl,Vl,ml,pl,Xl,Bl,el,Kl,Ql,yl,tl,Zl,Jl,xl,$l,ei,ti,li,ii,si,oi,ri,ll,bl,gl,Ul,Hl,ni,ai,il,ui,di,Gl,Gt,sl,Dt,kl,At,hi,jt,a,h,_,k,F,z]}class Rr extends _t{constructor(e){super(),ct(this,e,Mr,Dr,ht,{data:0,queryID:6,x:24,y:25,y2:49,series:50,size:51,tooltipTitle:52,showAllXAxisLabels:1,printEchartsConfig:2,swapXY:3,title:7,subtitle:53,chartType:8,bubble:54,hist:55,boxplot:56,xType:26,xAxisTitle:27,xBaseline:28,xTickMarks:29,xGridlines:30,xAxisLabels:31,sort:32,xFmt:57,xMin:58,xMax:59,yLog:33,yType:60,yLogBase:61,yAxisTitle:34,yBaseline:35,yTickMarks:36,yGridlines:37,yAxisLabels:38,yMin:62,yMax:63,yScale:39,yFmt:64,yAxisColor:65,y2AxisTitle:40,y2Baseline:41,y2TickMarks:42,y2Gridlines:43,y2AxisLabels:44,y2Min:66,y2Max:67,y2Scale:45,y2Fmt:68,y2AxisColor:69,sizeFmt:70,colorPalette:71,legend:46,echartsOptions:9,seriesOptions:10,seriesColors:72,stackType:73,stacked100:74,chartAreaHeight:47,renderer:11,downloadableData:4,downloadableImage:5,connectGroup:12,leftPadding:75,rightPadding:76,xLabelWrap:48},null,[-1,-1,-1,-1,-1])}}function Fr(i){let e;const t=i[7].default,l=Fl(t,i,i[8],null);return{c(){l&&l.c()},l(s){l&&l.l(s)},m(s,o){l&&l.m(s,o),e=!0},p(s,o){l&&l.p&&(!e||o&256)&&Nl(l,t,s,s[8],e?Pl(t,s[8],o,null):zl(s[8]),null)},i(s){e||(C(l,s),e=!0)},o(s){M(l,s),e=!1},d(s){l&&l.d(s)}}}function Nr(i){let e,t;const l=[i[5],{data:mt.isQuery(i[11])?Array.from(i[11]):i[11]},{queryID:i[6]}];let s={$$slots:{default:[Fr]},$$scope:{ctx:i}};for(let o=0;o<l.length;o+=1)s=qt(s,l[o]);return e=new Rr({props:s}),{c(){ue(e.$$.fragment)},l(o){ae(e.$$.fragment,o)},m(o,r){ne(e,o,r),t=!0},p(o,r){const a=r&2144?qs(l,[r&32&&vs(o[5]),r&2048&&{data:mt.isQuery(o[11])?Array.from(o[11]):o[11]},r&64&&{queryID:o[6]}]):{};r&256&&(a.$$scope={dirty:r,ctx:o}),e.$set(a)},i(o){t||(C(e.$$.fragment,o),t=!0)},o(o){M(e.$$.fragment,o),t=!1},d(o){re(e,o)}}}function zr(i){let e,t;return e=new ps({props:{slot:"empty",emptyMessage:i[2],emptySet:i[1],chartType:i[5].chartType,isInitial:i[4]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s&4&&(o.emptyMessage=l[2]),s&2&&(o.emptySet=l[1]),s&32&&(o.chartType=l[5].chartType),s&16&&(o.isInitial=l[4]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Pr(i){let e,t;return e=new zs({props:{slot:"error",title:i[5].chartType,error:i[11].error.message}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s&32&&(o.title=l[5].chartType),s&2048&&(o.error=l[11].error.message),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function qr(i){let e,t;return e=new Ps({props:{data:i[0],height:i[3],$$slots:{error:[Pr,({loaded:l})=>({11:l}),({loaded:l})=>l?2048:0],empty:[zr],default:[Nr,({loaded:l})=>({11:l}),({loaded:l})=>l?2048:0]},$$scope:{ctx:i}}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,[s]){const o={};s&1&&(o.data=l[0]),s&8&&(o.height=l[3]),s&2358&&(o.$$scope={dirty:s,ctx:l}),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function vr(i,e,t){let l,{$$slots:s={},$$scope:o}=e,{data:r}=e;const a=mt.isQuery(r)?r.hash:void 0;let n=(r==null?void 0:r.hash)===a,{emptySet:d=void 0}=e,{emptyMessage:h=void 0}=e,{height:_=200}=e,g=r==null?void 0:r.id;return i.$$set=S=>{t(10,e=qt(qt({},e),Ol(S))),"data"in S&&t(0,r=S.data),"emptySet"in S&&t(1,d=S.emptySet),"emptyMessage"in S&&t(2,h=S.emptyMessage),"height"in S&&t(3,_=S.height),"$$scope"in S&&t(8,o=S.$$scope)},i.$$.update=()=>{i.$$.dirty&1&&t(4,n=(r==null?void 0:r.hash)===a),t(5,l={...Object.fromEntries(Object.entries(e).filter(([,S])=>S!==void 0))})},e=Ol(e),[r,d,h,_,n,l,g,s,o]}class Gs extends _t{constructor(e){super(),ct(this,e,vr,qr,ht,{data:0,emptySet:1,emptyMessage:2,height:3})}}function js(i,e,t,l,s,o,r,a,n,d,h=void 0,_=void 0,g=void 0,S=void 0){function k(m,j,N,P){let v={name:j,data:m,yAxisIndex:N};return v={...P,...v},v}let f,E,O,z=[],F,Q,W,H,U;function I(m,j){const N=[];function P(te){return typeof te>"u"}function v(te,x){P(te)||(Array.isArray(te)?te.forEach(de=>N.push([de,x])):N.push([te,x]))}return v(m,0),v(j,1),N}let q=I(t,g);if(l!=null&&q.length===1)for(H=Ml(i,l),f=0;f<H.length;f++){if(Q=i.filter(m=>m[l]===H[f]),s?F=Q.map(m=>[m[q[0][0]],a?m[e].toString():m[e]]):F=Q.map(m=>[a?m[e].toString():m[e],m[q[0][0]]]),h){let m=Q.map(j=>j[h]);F.forEach((j,N)=>j.push(m[N]))}if(_){let m=Q.map(j=>j[_]);F.forEach((j,N)=>j.push(m[N]))}W=H[f]??"null",U=q[0][1],O=k(F,W,U,o),z.push(O)}if(l!=null&&q.length>1)for(H=Ml(i,l),f=0;f<H.length;f++)for(Q=i.filter(m=>m[l]===H[f]),E=0;E<q.length;E++){if(s?F=Q.map(m=>[m[q[E][0]],a?m[e].toString():m[e]]):F=Q.map(m=>[a?m[e].toString():m[e],m[q[E][0]]]),h){let m=Q.map(j=>j[h]);F.forEach((j,N)=>j.push(m[N]))}if(_){let m=Q.map(j=>j[_]);F.forEach((j,N)=>j.push(m[N]))}W=(H[f]??"null")+" - "+n[q[E][0]].title,U=q[E][1],O=k(F,W,U,o),z.push(O)}if(l==null&&q.length>1)for(f=0;f<q.length;f++){if(s?F=i.map(m=>[m[q[f][0]],a?m[e].toString():m[e]]):F=i.map(m=>[a?m[e].toString():m[e],m[q[f][0]]]),h){let m=i.map(j=>j[h]);F.forEach((j,N)=>j.push(m[N]))}if(_){let m=i.map(j=>j[_]);F.forEach((j,N)=>j.push(m[N]))}W=n[q[f][0]].title,U=q[f][1],O=k(F,W,U,o),z.push(O)}if(l==null&&q.length===1){if(s?F=i.map(m=>[m[q[0][0]],a?m[e].toString():m[e]]):F=i.map(m=>[a?m[e].toString():m[e],m[q[0][0]]]),h){let m=i.map(j=>j[h]);F.forEach((j,N)=>j.push(m[N]))}if(_){let m=i.map(j=>j[_]);F.forEach((j,N)=>j.push(m[N]))}W=n[q[0][0]].title,U=q[0][1],O=k(F,W,U,o),z.push(O)}return d&&z.sort((m,j)=>d.indexOf(m.name)-d.indexOf(j.name)),S&&z.forEach(m=>{m.name=_o(m.name,S)}),z}function pr(i){let e=[];for(let t=1;t<i.length;t++)e.push(i[t]-i[t-1]);return e}function Ws(i,e){return(typeof i!="number"||isNaN(i))&&(i=0),(typeof e!="number"||isNaN(e))&&(e=0),i=Math.abs(i),e=Math.abs(e),e<=.01?i:Ws(e,i%e)}function Br(i,e){if(!Array.isArray(i))throw new TypeError("Cannot calculate extent of non-array value.");let t,l;for(const s of i)typeof s=="number"&&(t===void 0?s>=s&&(t=l=s):(t>s&&(t=s),l<s&&(l=s)));return[t,l]}function Ur(i,e){let[t,l]=Br(i);const s=[];let o=t;for(;o<=l;)s.push(Math.round((o+Number.EPSILON)*1e8)/1e8),o+=e;return s}function Hr(i){if(i.length<=1)return;i.sort(function(t,l){return t-l}),i=i.map(function(t){return t*1e8}),i=pr(i);let e=i.reduce((t,l)=>Ws(t,l))/1e8;return e=Math.round((e+Number.EPSILON)*1e8)/1e8,e}function El(i,e,t,l,s=!1,o=!1){var S;let r=!1;const a=i.map(k=>Object.assign({},k,{[e]:k[e]instanceof Date?(r=!0,k[e].toISOString()):k[e]})).filter(k=>k[e]!==void 0&&k[e]!==null),n=Array.from(a).reduce((k,f)=>(f[e]instanceof Date&&(f[e]=f[e].toISOString(),r=!0),l?(k[f[l]??"null"]||(k[f[l]??"null"]=[]),k[f[l]??"null"].push(f)):(k.default||(k.default=[]),k.default.push(f)),k),{}),d={};let h;const _=((S=a.find(k=>k&&k[e]!==null&&k[e]!==void 0))==null?void 0:S[e])??null;switch(typeof _){case"object":throw _===null?new Error(`Column '${e}' is entirely null. Column must contain at least one non-null value.`):new Error("Unexpected object property, expected string, date, or number");case"number":if(h=Ml(a,e),o){const k=Hr(h);d[e]=Ur(h,k)}break;case"string":h=Ml(a,e),d[e]=h;break}const g=[];for(const k of Object.values(n)){const f=l?{[l]:null}:{};if(s)if(t instanceof Array)for(let O=0;O<t.length;O++)f[t[O]]=0;else f[t]=0;else if(t instanceof Array)for(let O=0;O<t.length;O++)f[t[O]]=null;else f[t]=null;l&&(d[l]=l);const E=[];Object.keys(d).length===0?E.push(Xi([e],f)):E.push(Xi(d,f)),g.push(Yt(k,...E))}return r?g.flat().map(k=>({...k,[e]:new Date(k[e])})):g.flat()}function ys(i,e,t){let l=Yt(i,wi(e,[co(t,Si)]));if(typeof t=="object")for(let s=0;s<l.length;s++){l[s].stackTotal=0;for(let o=0;o<t.length;o++)l[s].stackTotal=l[s].stackTotal+l[s][t[o]]}return l}let Gr=60;function jr(i,e,t){let l,s,o,r,a,n,d,h,_,g,S,k,f,E,O,z,F,Q,W,H,U=_e,I=()=>(U(),U=gt(r,D=>t(49,H=D)),r),q,m=_e,j=()=>(m(),m=gt(o,D=>t(50,q=D)),o),N,P=_e,v=()=>(P(),P=gt(a,D=>t(51,N=D)),a),te,x=_e,de=()=>(x(),x=gt(l,D=>t(52,te=D)),l);i.$$.on_destroy.push(()=>U()),i.$$.on_destroy.push(()=>m()),i.$$.on_destroy.push(()=>P()),i.$$.on_destroy.push(()=>x());const{resolveColor:p}=Et();let{y:$=void 0}=e;const fe=!!$;let{y2:G=void 0}=e;const ee=!!G;let{series:he=void 0}=e;const Se=!!he;let{options:ke=void 0}=e,{name:Z=void 0}=e,{type:oe="stacked"}=e,{stackName:Fe=void 0}=e,{fillColor:ye=void 0}=e,{fillOpacity:we=void 0}=e,{outlineColor:Ne=void 0}=e,{outlineWidth:Te=void 0}=e,{labels:ce=!1}=e,{seriesLabels:Ee=!0}=e,{labelSize:me=11}=e,{labelPosition:ze=void 0}=e,{labelColor:Me=void 0}=e,{labelFmt:pe=void 0}=e,Le;pe&&(Le=Tt(pe));let{yLabelFmt:be=void 0}=e,Pe;be&&(Pe=Tt(be));let{y2LabelFmt:Je=void 0}=e,Oe;Je&&(Oe=Tt(Je));let{y2SeriesType:Ce="bar"}=e,{stackTotalLabel:Ie=!0}=e,{showAllLabels:De=!1}=e,{seriesOrder:R=void 0}=e,Re,$e,Ae,xe;const et={outside:"top",inside:"inside"},tt={outside:"right",inside:"inside"};let{seriesLabelFmt:Qe=void 0}=e;return Ms(()=>{ke&&s.update(D=>({...D,...ke})),W&&s.update(D=>{if(oe.includes("stacked")?D.tooltip={...D.tooltip,order:"seriesDesc"}:D.tooltip={...D.tooltip,order:"seriesAsc"},oe==="stacked100"&&(k?D.xAxis={...D.xAxis,max:1}:D.yAxis[0]={...D.yAxis[0],max:1}),k)D.yAxis={...D.yAxis,...W.xAxis},D.xAxis={...D.xAxis,...W.yAxis};else if(D.yAxis[0]={...D.yAxis[0],...W.yAxis},D.xAxis={...D.xAxis,...W.xAxis},G&&(D.yAxis[1]={...D.yAxis[1],show:!0},["line","bar","scatter"].includes(Ce)))for(let le=0;le<S;le++)D.series[g+le].type=Ce,D.series[g+le].stack=void 0;return D})}),i.$$set=D=>{"y"in D&&t(4,$=D.y),"y2"in D&&t(5,G=D.y2),"series"in D&&t(6,he=D.series),"options"in D&&t(13,ke=D.options),"name"in D&&t(7,Z=D.name),"type"in D&&t(14,oe=D.type),"stackName"in D&&t(8,Fe=D.stackName),"fillColor"in D&&t(15,ye=D.fillColor),"fillOpacity"in D&&t(16,we=D.fillOpacity),"outlineColor"in D&&t(17,Ne=D.outlineColor),"outlineWidth"in D&&t(18,Te=D.outlineWidth),"labels"in D&&t(9,ce=D.labels),"seriesLabels"in D&&t(10,Ee=D.seriesLabels),"labelSize"in D&&t(19,me=D.labelSize),"labelPosition"in D&&t(11,ze=D.labelPosition),"labelColor"in D&&t(20,Me=D.labelColor),"labelFmt"in D&&t(21,pe=D.labelFmt),"yLabelFmt"in D&&t(22,be=D.yLabelFmt),"y2LabelFmt"in D&&t(23,Je=D.y2LabelFmt),"y2SeriesType"in D&&t(24,Ce=D.y2SeriesType),"stackTotalLabel"in D&&t(12,Ie=D.stackTotalLabel),"showAllLabels"in D&&t(25,De=D.showAllLabels),"seriesOrder"in D&&t(26,R=D.seriesOrder),"seriesLabelFmt"in D&&t(27,Qe=D.seriesLabelFmt)},i.$$.update=()=>{i.$$.dirty[0]&32768&&j(t(2,o=p(ye))),i.$$.dirty[0]&131072&&I(t(1,r=p(Ne))),i.$$.dirty[0]&512&&t(9,ce=ce==="true"||ce===!0),i.$$.dirty[0]&1024&&t(10,Ee=Ee==="true"||Ee===!0),i.$$.dirty[0]&1048576&&v(t(0,a=p(Me))),i.$$.dirty[0]&4096&&t(12,Ie=Ie==="true"||Ie===!0),i.$$.dirty[1]&2097152&&t(46,n=te.data),i.$$.dirty[1]&2097152&&t(42,d=te.x),i.$$.dirty[0]&16|i.$$.dirty[1]&2097152&&t(4,$=fe?$:te.y),i.$$.dirty[0]&32|i.$$.dirty[1]&2097152&&t(5,G=ee?G:te.y2),i.$$.dirty[1]&2097152&&t(40,h=te.yFormat),i.$$.dirty[1]&2097152&&t(47,_=te.y2Format),i.$$.dirty[1]&2097152&&t(35,g=te.yCount),i.$$.dirty[1]&2097152&&t(36,S=te.y2Count),i.$$.dirty[1]&2097152&&t(37,k=te.swapXY),i.$$.dirty[1]&2097152&&t(39,f=te.xType),i.$$.dirty[1]&2097152&&t(43,E=te.xMismatch),i.$$.dirty[1]&2097152&&t(44,O=te.columnSummary),i.$$.dirty[1]&2097152&&t(48,z=te.sort),i.$$.dirty[0]&64|i.$$.dirty[1]&2097152&&t(6,he=Se?he:te.series),i.$$.dirty[0]&16848|i.$$.dirty[1]&174403&&(!he&&typeof $!="object"?(t(7,Z=Z??Pt($,O[$].title)),k&&f!=="category"&&(t(46,n=El(n,d,$,he,!0,f!=="time")),t(39,f="category")),t(8,Fe="stack1"),t(33,Ae=k?"right":"top")):(z===!0&&f==="category"&&(t(31,Re=ys(n,d,$)),typeof $=="object"?t(31,Re=Al(Re,"stackTotal",!1)):t(31,Re=Al(Re,$,!1)),t(32,$e=Re.map(D=>D[d])),t(46,n=[...n].sort(function(D,le){return $e.indexOf(D[d])-$e.indexOf(le[d])}))),k||(f==="value"||f==="category")&&oe.includes("stacked")?(t(46,n=El(n,d,$,he,!0,f==="value")),t(39,f="category")):f==="time"&&oe.includes("stacked")&&t(46,n=El(n,d,$,he,!0,!0)),oe.includes("stacked")?(t(8,Fe=Fe??"stack1"),t(33,Ae="inside")):(t(8,Fe=void 0),t(33,Ae=k?"right":"top")))),i.$$.dirty[0]&16400|i.$$.dirty[1]&34816&&oe==="stacked"&&t(34,xe=ys(n,d,$)),i.$$.dirty[0]&2048|i.$$.dirty[1]&68&&t(11,ze=(k?tt[ze]:et[ze])??Ae),i.$$.dirty[0]&1913458432|i.$$.dirty[1]&1901168&&t(45,F={type:"bar",stack:Fe,label:{show:ce&&Ee,formatter(D){return D.value[k?0:1]===0?"":ft(D.value[k?0:1],[Pe??Le??h,Oe??Le??_][Mi(D.componentIndex,g,S)])},position:ze,fontSize:me,color:N},labelLayout:{hideOverlap:!De},emphasis:{focus:"series"},barMaxWidth:Gr,itemStyle:{color:q,opacity:we,borderColor:H,borderWidth:Te}}),i.$$.dirty[0]&201326832|i.$$.dirty[1]&63552&&t(41,Q=js(n,d,$,he,k,F,Z,E,O,R,void 0,void 0,G,Qe)),i.$$.dirty[0]&268981072|i.$$.dirty[1]&7880&&s.update(D=>(D.series.push(...Q),D.legend.data.push(...Q.map(le=>le.name.toString())),ce===!0&&oe==="stacked"&&typeof $=="object"|he!==void 0&&Ie===!0&&he!==d&&(D.series.push({type:"bar",stack:Fe,name:"stackTotal",color:"none",data:xe.map(le=>[k?0:E?le[d].toString():le[d],k?E?le[d].toString():le[d]:0]),label:{show:!0,position:k?"right":"top",formatter(le){let ot=0;return Q.forEach(rt=>{ot+=rt.data[le.dataIndex][k?0:1]}),ot===0?"":ft(ot,Le??h)},fontWeight:"bold",fontSize:me,padding:k?[0,0,0,5]:void 0}}),D.legend.selectedMode=!1),D)),i.$$.dirty[1]&256&&(W={xAxis:{boundaryGap:["1%","2%"],type:f}})},de(t(3,l=Ll(Ii))),t(38,s=Ll(Di)),[a,r,o,l,$,G,he,Z,Fe,ce,Ee,ze,Ie,ke,oe,ye,we,Ne,Te,me,Me,pe,be,Je,Ce,De,R,Qe,Le,Pe,Oe,Re,$e,Ae,xe,g,S,k,s,f,h,Q,d,E,O,F,n,_,z,H,q,N,te]}class Wr extends _t{constructor(e){super(),ct(this,e,jr,null,ht,{y:4,y2:5,series:6,options:13,name:7,type:14,stackName:8,fillColor:15,fillOpacity:16,outlineColor:17,outlineWidth:18,labels:9,seriesLabels:10,labelSize:19,labelPosition:11,labelColor:20,labelFmt:21,yLabelFmt:22,y2LabelFmt:23,y2SeriesType:24,stackTotalLabel:12,showAllLabels:25,seriesOrder:26,seriesLabelFmt:27},null,[-1,-1])}}function Yr(i){let e,t,l;e=new Wr({props:{type:i[38],fillColor:i[72],fillOpacity:i[39],outlineColor:i[71],outlineWidth:i[40],labels:i[43],labelSize:i[44],labelPosition:i[45],labelColor:i[69],labelFmt:i[46],yLabelFmt:i[47],y2LabelFmt:i[48],stackTotalLabel:i[49],seriesLabels:i[50],showAllLabels:i[51],y2SeriesType:i[9],seriesOrder:i[60],seriesLabelFmt:i[62]}});const s=i[81].default,o=Fl(s,i,i[82],null);return{c(){ue(e.$$.fragment),t=K(),o&&o.c()},l(r){ae(e.$$.fragment,r),t=X(r),o&&o.l(r)},m(r,a){ne(e,r,a),L(r,t,a),o&&o.m(r,a),l=!0},p(r,a){const n={};a[1]&128&&(n.type=r[38]),a[2]&1024&&(n.fillColor=r[72]),a[1]&256&&(n.fillOpacity=r[39]),a[2]&512&&(n.outlineColor=r[71]),a[1]&512&&(n.outlineWidth=r[40]),a[1]&4096&&(n.labels=r[43]),a[1]&8192&&(n.labelSize=r[44]),a[1]&16384&&(n.labelPosition=r[45]),a[2]&128&&(n.labelColor=r[69]),a[1]&32768&&(n.labelFmt=r[46]),a[1]&65536&&(n.yLabelFmt=r[47]),a[1]&131072&&(n.y2LabelFmt=r[48]),a[1]&262144&&(n.stackTotalLabel=r[49]),a[1]&524288&&(n.seriesLabels=r[50]),a[1]&1048576&&(n.showAllLabels=r[51]),a[0]&512&&(n.y2SeriesType=r[9]),a[1]&536870912&&(n.seriesOrder=r[60]),a[2]&1&&(n.seriesLabelFmt=r[62]),e.$set(n),o&&o.p&&(!l||a[2]&1048576)&&Nl(o,s,r,r[82],l?Pl(s,r[82],a,null):zl(r[82]),null)},i(r){l||(C(e.$$.fragment,r),C(o,r),l=!0)},o(r){M(e.$$.fragment,r),M(o,r),l=!1},d(r){r&&c(t),re(e,r),o&&o.d(r)}}}function Vr(i){let e,t;return e=new Gs({props:{data:i[1],x:i[2],y:i[3],y2:i[4],xFmt:i[12],yFmt:i[10],y2Fmt:i[11],series:i[5],xType:i[6],yLog:i[7],yLogBase:i[8],legend:i[15],xAxisTitle:i[16],yAxisTitle:i[17],y2AxisTitle:i[18],xGridlines:i[19],yGridlines:i[20],y2Gridlines:i[21],xAxisLabels:i[22],yAxisLabels:i[23],y2AxisLabels:i[24],xBaseline:i[25],yBaseline:i[26],y2Baseline:i[27],xTickMarks:i[28],yTickMarks:i[29],y2TickMarks:i[30],yAxisColor:i[68],y2AxisColor:i[67],yMin:i[31],yMax:i[32],yScale:i[33],y2Min:i[34],y2Max:i[35],y2Scale:i[36],swapXY:i[0],title:i[13],subtitle:i[14],chartType:"Bar Chart",stackType:i[38],sort:i[42],stacked100:i[73],chartAreaHeight:i[41],showAllXAxisLabels:i[37],colorPalette:i[70],echartsOptions:i[52],seriesOptions:i[53],printEchartsConfig:i[54],emptySet:i[55],emptyMessage:i[56],renderer:i[57],downloadableData:i[58],downloadableImage:i[59],connectGroup:i[61],xLabelWrap:i[65],seriesColors:i[66],leftPadding:i[63],rightPadding:i[64],$$slots:{default:[Yr]},$$scope:{ctx:i}}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&2&&(o.data=l[1]),s[0]&4&&(o.x=l[2]),s[0]&8&&(o.y=l[3]),s[0]&16&&(o.y2=l[4]),s[0]&4096&&(o.xFmt=l[12]),s[0]&1024&&(o.yFmt=l[10]),s[0]&2048&&(o.y2Fmt=l[11]),s[0]&32&&(o.series=l[5]),s[0]&64&&(o.xType=l[6]),s[0]&128&&(o.yLog=l[7]),s[0]&256&&(o.yLogBase=l[8]),s[0]&32768&&(o.legend=l[15]),s[0]&65536&&(o.xAxisTitle=l[16]),s[0]&131072&&(o.yAxisTitle=l[17]),s[0]&262144&&(o.y2AxisTitle=l[18]),s[0]&524288&&(o.xGridlines=l[19]),s[0]&1048576&&(o.yGridlines=l[20]),s[0]&2097152&&(o.y2Gridlines=l[21]),s[0]&4194304&&(o.xAxisLabels=l[22]),s[0]&8388608&&(o.yAxisLabels=l[23]),s[0]&16777216&&(o.y2AxisLabels=l[24]),s[0]&33554432&&(o.xBaseline=l[25]),s[0]&67108864&&(o.yBaseline=l[26]),s[0]&134217728&&(o.y2Baseline=l[27]),s[0]&268435456&&(o.xTickMarks=l[28]),s[0]&536870912&&(o.yTickMarks=l[29]),s[0]&1073741824&&(o.y2TickMarks=l[30]),s[2]&64&&(o.yAxisColor=l[68]),s[2]&32&&(o.y2AxisColor=l[67]),s[1]&1&&(o.yMin=l[31]),s[1]&2&&(o.yMax=l[32]),s[1]&4&&(o.yScale=l[33]),s[1]&8&&(o.y2Min=l[34]),s[1]&16&&(o.y2Max=l[35]),s[1]&32&&(o.y2Scale=l[36]),s[0]&1&&(o.swapXY=l[0]),s[0]&8192&&(o.title=l[13]),s[0]&16384&&(o.subtitle=l[14]),s[1]&128&&(o.stackType=l[38]),s[1]&2048&&(o.sort=l[42]),s[1]&1024&&(o.chartAreaHeight=l[41]),s[1]&64&&(o.showAllXAxisLabels=l[37]),s[2]&256&&(o.colorPalette=l[70]),s[1]&2097152&&(o.echartsOptions=l[52]),s[1]&4194304&&(o.seriesOptions=l[53]),s[1]&8388608&&(o.printEchartsConfig=l[54]),s[1]&16777216&&(o.emptySet=l[55]),s[1]&33554432&&(o.emptyMessage=l[56]),s[1]&67108864&&(o.renderer=l[57]),s[1]&134217728&&(o.downloadableData=l[58]),s[1]&268435456&&(o.downloadableImage=l[59]),s[1]&1073741824&&(o.connectGroup=l[61]),s[2]&8&&(o.xLabelWrap=l[65]),s[2]&16&&(o.seriesColors=l[66]),s[2]&2&&(o.leftPadding=l[63]),s[2]&4&&(o.rightPadding=l[64]),s[0]&512|s[1]&538964864|s[2]&1050241&&(o.$$scope={dirty:s,ctx:l}),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Xr(i,e,t){let l,s,o,r,a,n,d,{$$slots:h={},$$scope:_}=e;const{resolveColor:g,resolveColorsObject:S,resolveColorPalette:k}=Et();let{data:f=void 0}=e,{x:E=void 0}=e,{y:O=void 0}=e,{y2:z=void 0}=e,{series:F=void 0}=e,{xType:Q=void 0}=e,{yLog:W=void 0}=e,{yLogBase:H=void 0}=e,{y2SeriesType:U=void 0}=e,{yFmt:I=void 0}=e,{y2Fmt:q=void 0}=e,{xFmt:m=void 0}=e,{title:j=void 0}=e,{subtitle:N=void 0}=e,{legend:P=void 0}=e,{xAxisTitle:v=void 0}=e,{yAxisTitle:te=z?"true":void 0}=e,{y2AxisTitle:x=z?"true":void 0}=e,{xGridlines:de=void 0}=e,{yGridlines:p=void 0}=e,{y2Gridlines:$=void 0}=e,{xAxisLabels:fe=void 0}=e,{yAxisLabels:G=void 0}=e,{y2AxisLabels:ee=void 0}=e,{xBaseline:he=void 0}=e,{yBaseline:Se=void 0}=e,{y2Baseline:ke=void 0}=e,{xTickMarks:Z=void 0}=e,{yTickMarks:oe=void 0}=e,{y2TickMarks:Fe=void 0}=e,{yMin:ye=void 0}=e,{yMax:we=void 0}=e,{yScale:Ne=void 0}=e,{y2Min:Te=void 0}=e,{y2Max:ce=void 0}=e,{y2Scale:Ee=void 0}=e,{swapXY:me=!1}=e,{showAllXAxisLabels:ze}=e,{type:Me="stacked"}=e,pe=Me==="stacked100",{fillColor:Le=void 0}=e,{fillOpacity:be=void 0}=e,{outlineColor:Pe=void 0}=e,{outlineWidth:Je=void 0}=e,{chartAreaHeight:Oe=void 0}=e,{sort:Ce=void 0}=e,{colorPalette:Ie="default"}=e,{labels:De=void 0}=e,{labelSize:R=void 0}=e,{labelPosition:Re=void 0}=e,{labelColor:$e=void 0}=e,{labelFmt:Ae=void 0}=e,{yLabelFmt:xe=void 0}=e,{y2LabelFmt:et=void 0}=e,{stackTotalLabel:tt=void 0}=e,{seriesLabels:Qe=void 0}=e,{showAllLabels:D=void 0}=e,{yAxisColor:le=void 0}=e,{y2AxisColor:ot=void 0}=e,{echartsOptions:rt=void 0}=e,{seriesOptions:Ge=void 0}=e,{printEchartsConfig:qe=!1}=e,{emptySet:ve=void 0}=e,{emptyMessage:je=void 0}=e,{renderer:Be=void 0}=e,{downloadableData:We=void 0}=e,{downloadableImage:ge=void 0}=e,{seriesColors:Ye=void 0}=e,{seriesOrder:Ze=void 0}=e,{connectGroup:Ve=void 0}=e,{seriesLabelFmt:u=void 0}=e,{leftPadding:A=void 0}=e,{rightPadding:ut=void 0}=e,{xLabelWrap:y=void 0}=e;return i.$$set=b=>{"data"in b&&t(1,f=b.data),"x"in b&&t(2,E=b.x),"y"in b&&t(3,O=b.y),"y2"in b&&t(4,z=b.y2),"series"in b&&t(5,F=b.series),"xType"in b&&t(6,Q=b.xType),"yLog"in b&&t(7,W=b.yLog),"yLogBase"in b&&t(8,H=b.yLogBase),"y2SeriesType"in b&&t(9,U=b.y2SeriesType),"yFmt"in b&&t(10,I=b.yFmt),"y2Fmt"in b&&t(11,q=b.y2Fmt),"xFmt"in b&&t(12,m=b.xFmt),"title"in b&&t(13,j=b.title),"subtitle"in b&&t(14,N=b.subtitle),"legend"in b&&t(15,P=b.legend),"xAxisTitle"in b&&t(16,v=b.xAxisTitle),"yAxisTitle"in b&&t(17,te=b.yAxisTitle),"y2AxisTitle"in b&&t(18,x=b.y2AxisTitle),"xGridlines"in b&&t(19,de=b.xGridlines),"yGridlines"in b&&t(20,p=b.yGridlines),"y2Gridlines"in b&&t(21,$=b.y2Gridlines),"xAxisLabels"in b&&t(22,fe=b.xAxisLabels),"yAxisLabels"in b&&t(23,G=b.yAxisLabels),"y2AxisLabels"in b&&t(24,ee=b.y2AxisLabels),"xBaseline"in b&&t(25,he=b.xBaseline),"yBaseline"in b&&t(26,Se=b.yBaseline),"y2Baseline"in b&&t(27,ke=b.y2Baseline),"xTickMarks"in b&&t(28,Z=b.xTickMarks),"yTickMarks"in b&&t(29,oe=b.yTickMarks),"y2TickMarks"in b&&t(30,Fe=b.y2TickMarks),"yMin"in b&&t(31,ye=b.yMin),"yMax"in b&&t(32,we=b.yMax),"yScale"in b&&t(33,Ne=b.yScale),"y2Min"in b&&t(34,Te=b.y2Min),"y2Max"in b&&t(35,ce=b.y2Max),"y2Scale"in b&&t(36,Ee=b.y2Scale),"swapXY"in b&&t(0,me=b.swapXY),"showAllXAxisLabels"in b&&t(37,ze=b.showAllXAxisLabels),"type"in b&&t(38,Me=b.type),"fillColor"in b&&t(74,Le=b.fillColor),"fillOpacity"in b&&t(39,be=b.fillOpacity),"outlineColor"in b&&t(75,Pe=b.outlineColor),"outlineWidth"in b&&t(40,Je=b.outlineWidth),"chartAreaHeight"in b&&t(41,Oe=b.chartAreaHeight),"sort"in b&&t(42,Ce=b.sort),"colorPalette"in b&&t(76,Ie=b.colorPalette),"labels"in b&&t(43,De=b.labels),"labelSize"in b&&t(44,R=b.labelSize),"labelPosition"in b&&t(45,Re=b.labelPosition),"labelColor"in b&&t(77,$e=b.labelColor),"labelFmt"in b&&t(46,Ae=b.labelFmt),"yLabelFmt"in b&&t(47,xe=b.yLabelFmt),"y2LabelFmt"in b&&t(48,et=b.y2LabelFmt),"stackTotalLabel"in b&&t(49,tt=b.stackTotalLabel),"seriesLabels"in b&&t(50,Qe=b.seriesLabels),"showAllLabels"in b&&t(51,D=b.showAllLabels),"yAxisColor"in b&&t(78,le=b.yAxisColor),"y2AxisColor"in b&&t(79,ot=b.y2AxisColor),"echartsOptions"in b&&t(52,rt=b.echartsOptions),"seriesOptions"in b&&t(53,Ge=b.seriesOptions),"printEchartsConfig"in b&&t(54,qe=b.printEchartsConfig),"emptySet"in b&&t(55,ve=b.emptySet),"emptyMessage"in b&&t(56,je=b.emptyMessage),"renderer"in b&&t(57,Be=b.renderer),"downloadableData"in b&&t(58,We=b.downloadableData),"downloadableImage"in b&&t(59,ge=b.downloadableImage),"seriesColors"in b&&t(80,Ye=b.seriesColors),"seriesOrder"in b&&t(60,Ze=b.seriesOrder),"connectGroup"in b&&t(61,Ve=b.connectGroup),"seriesLabelFmt"in b&&t(62,u=b.seriesLabelFmt),"leftPadding"in b&&t(63,A=b.leftPadding),"rightPadding"in b&&t(64,ut=b.rightPadding),"xLabelWrap"in b&&t(65,y=b.xLabelWrap),"$$scope"in b&&t(82,_=b.$$scope)},i.$$.update=()=>{i.$$.dirty[0]&1&&(me==="true"||me===!0?t(0,me=!0):t(0,me=!1)),i.$$.dirty[2]&4096&&t(72,l=g(Le)),i.$$.dirty[2]&8192&&t(71,s=g(Pe)),i.$$.dirty[2]&16384&&t(70,o=k(Ie)),i.$$.dirty[2]&32768&&t(69,r=g($e)),i.$$.dirty[2]&65536&&t(68,a=g(le)),i.$$.dirty[2]&131072&&t(67,n=g(ot)),i.$$.dirty[2]&262144&&t(66,d=S(Ye))},[me,f,E,O,z,F,Q,W,H,U,I,q,m,j,N,P,v,te,x,de,p,$,fe,G,ee,he,Se,ke,Z,oe,Fe,ye,we,Ne,Te,ce,Ee,ze,Me,be,Je,Oe,Ce,De,R,Re,Ae,xe,et,tt,Qe,D,rt,Ge,qe,ve,je,Be,We,ge,Ze,Ve,u,A,ut,y,d,n,a,r,o,s,l,pe,Le,Pe,Ie,$e,le,ot,Ye,h,_]}class bs extends _t{constructor(e){super(),ct(this,e,Xr,Vr,ht,{data:1,x:2,y:3,y2:4,series:5,xType:6,yLog:7,yLogBase:8,y2SeriesType:9,yFmt:10,y2Fmt:11,xFmt:12,title:13,subtitle:14,legend:15,xAxisTitle:16,yAxisTitle:17,y2AxisTitle:18,xGridlines:19,yGridlines:20,y2Gridlines:21,xAxisLabels:22,yAxisLabels:23,y2AxisLabels:24,xBaseline:25,yBaseline:26,y2Baseline:27,xTickMarks:28,yTickMarks:29,y2TickMarks:30,yMin:31,yMax:32,yScale:33,y2Min:34,y2Max:35,y2Scale:36,swapXY:0,showAllXAxisLabels:37,type:38,fillColor:74,fillOpacity:39,outlineColor:75,outlineWidth:40,chartAreaHeight:41,sort:42,colorPalette:76,labels:43,labelSize:44,labelPosition:45,labelColor:77,labelFmt:46,yLabelFmt:47,y2LabelFmt:48,stackTotalLabel:49,seriesLabels:50,showAllLabels:51,yAxisColor:78,y2AxisColor:79,echartsOptions:52,seriesOptions:53,printEchartsConfig:54,emptySet:55,emptyMessage:56,renderer:57,downloadableData:58,downloadableImage:59,seriesColors:80,seriesOrder:60,connectGroup:61,seriesLabelFmt:62,leftPadding:63,rightPadding:64,xLabelWrap:65},null,[-1,-1,-1])}}function Kr(i){let e,t;return e=new yo({props:{error:i[3]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s&8&&(o.error=l[3]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Qr(i){let e,t=ft(i[2],i[4])+"",l,s,o,r=i[1]&&gs(i);return{c(){e=V("span"),l=Ke(t),s=K(),r&&r.c(),this.h()},l(a){e=Y(a,"SPAN",{style:!0});var n=se(e);l=Xe(n,t),s=X(n),r&&r.l(n),n.forEach(c),this.h()},h(){B(e,"color",i[5])},m(a,n){L(a,e,n),J(e,l),J(e,s),r&&r.m(e,null),o=!0},p(a,n){(!o||n&20)&&t!==(t=ft(a[2],a[4])+"")&&at(l,t),a[1]?r?(r.p(a,n),n&2&&C(r,1)):(r=gs(a),r.c(),C(r,1),r.m(e,null)):r&&(it(),M(r,1,1,()=>{r=null}),st()),(!o||n&32)&&B(e,"color",a[5])},i(a){o||(C(r),o=!0)},o(a){M(r),o=!1},d(a){a&&c(e),r&&r.d()}}}function Zr(i){let e,t,l,s,o,r="Placeholder: no data currently referenced.";return{c(){e=V("span"),t=Ke("["),l=Ke(i[0]),s=Ke("]"),o=V("span"),o.textContent=r,this.h()},l(a){e=Y(a,"SPAN",{class:!0});var n=se(e);t=Xe(n,"["),l=Xe(n,i[0]),s=Xe(n,"]"),o=Y(n,"SPAN",{class:!0,"data-svelte-h":!0}),St(o)!=="svelte-ddarzq"&&(o.textContent=r),n.forEach(c),this.h()},h(){T(o,"class","error-msg svelte-1qvl5jp"),T(e,"class","placeholder svelte-1qvl5jp")},m(a,n){L(a,e,n),J(e,t),J(e,l),J(e,s),J(e,o)},p(a,n){n&1&&at(l,a[0])},i:_e,o:_e,d(a){a&&c(e)}}}function gs(i){let e,t;return e=new bo({props:{description:i[1]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s&2&&(o.description=l[1]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Jr(i){let e,t,l,s;const o=[Zr,Qr,Kr],r=[];function a(n,d){return n[0]?0:n[3]?2:1}return e=a(i),t=r[e]=o[e](i),{c(){t.c(),l=dt()},l(n){t.l(n),l=dt()},m(n,d){r[e].m(n,d),L(n,l,d),s=!0},p(n,[d]){let h=e;e=a(n),e===h?r[e].p(n,d):(it(),M(r[h],1,1,()=>{r[h]=null}),st(),t=r[e],t?t.p(n,d):(t=r[e]=o[e](n),t.c()),C(t,1),t.m(l.parentNode,l))},i(n){s||(C(t),s=!0)},o(n){M(t),s=!1},d(n){n&&c(l),r[e].d(n)}}}function xr(i,e,t){let l,s,o=_e,r=()=>(o(),o=gt(l,H=>t(15,s=H)),l);i.$$.on_destroy.push(()=>o());const{resolveColor:a}=Et();let{data:n=null}=e,{row:d=0}=e,{column:h=null}=e,{value:_=null}=e,{placeholder:g=null}=e,{description:S=void 0}=e,{fmt:k=void 0}=e,f,E,O,{color:z=void 0}=e,F="",{redNegatives:Q=!1}=e,W;return i.$$set=H=>{"data"in H&&t(7,n=H.data),"row"in H&&t(10,d=H.row),"column"in H&&t(8,h=H.column),"value"in H&&t(11,_=H.value),"placeholder"in H&&t(0,g=H.placeholder),"description"in H&&t(1,S=H.description),"fmt"in H&&t(12,k=H.fmt),"color"in H&&t(13,z=H.color),"redNegatives"in H&&t(9,Q=H.redNegatives)},i.$$.update=()=>{var H;if(i.$$.dirty&2304&&t(8,h=h??_),i.$$.dirty&21897)try{if(t(3,O=void 0),!g)if(n){if(typeof n=="string")throw Error(`Received: data=${n}, expected: data={${n}}`);if(Array.isArray(n)||t(7,n=[n]),isNaN(d))throw Error("row must be a number (row="+d+")");try{Object.keys(n[d])[0]}catch{throw Error("Row "+d+" does not exist in the dataset")}t(8,h=h??Object.keys(n[d])[0]),Ti(n,[h]),t(14,W=Cl(n,"array"));const U=W.filter(I=>{var q;return I.type==="date"&&!(((q=n[0])==null?void 0:q[I.id])instanceof Date)}).map(I=>I.id);for(let I=0;I<U.length;I++)t(7,n=mo(n,U[I]));t(2,E=n[d][h]),t(14,W=W.filter(I=>I.id===h)),k?t(4,f=Tt(k,(H=W[0].format)==null?void 0:H.valueType)):t(4,f=W[0].format)}else throw Error("No data provided. If you referenced a query result, check that the name is correct.")}catch(U){if(t(3,O=U.message),console.error("\x1B[31m%s\x1B[0m",`Error in Value: ${O}`),Ns)throw O}i.$$.dirty&2304&&_&&h&&console.warn('Both "value" and "column" were supplied as props to Value. "value" will be ignored.'),i.$$.dirty&8192&&r(t(6,l=a(z))),i.$$.dirty&512&&t(9,Q=Q==="true"||Q===!0),i.$$.dirty&33284&&(Q||s)&&(Q&&E<0?t(5,F="rgb(220 38 38)"):s&&t(5,F=s))},[g,S,E,O,f,F,l,n,h,Q,d,_,k,z,W,s]}class $r extends _t{constructor(e){super(),ct(this,e,xr,Jr,ht,{data:7,row:10,column:8,value:11,placeholder:0,description:1,fmt:12,color:13,redNegatives:9})}}function en(i){let e;const t=i[7].default,l=Fl(t,i,i[8],null);return{c(){l&&l.c()},l(s){l&&l.l(s)},m(s,o){l&&l.m(s,o),e=!0},p(s,o){l&&l.p&&(!e||o&256)&&Nl(l,t,s,s[8],e?Pl(t,s[8],o,null):zl(s[8]),null)},i(s){e||(C(l,s),e=!0)},o(s){M(l,s),e=!1},d(s){l&&l.d(s)}}}function tn(i){let e,t;const l=[i[4],{data:mt.isQuery(i[11])?Array.from(i[11]):i[11]}];let s={$$slots:{default:[en]},$$scope:{ctx:i}};for(let o=0;o<l.length;o+=1)s=qt(s,l[o]);return e=new $r({props:s}),{c(){ue(e.$$.fragment)},l(o){ae(e.$$.fragment,o)},m(o,r){ne(e,o,r),t=!0},p(o,r){const a=r&2064?qs(l,[r&16&&vs(o[4]),r&2048&&{data:mt.isQuery(o[11])?Array.from(o[11]):o[11]}]):{};r&256&&(a.$$scope={dirty:r,ctx:o}),e.$set(a)},i(o){t||(C(e.$$.fragment,o),t=!0)},o(o){M(e.$$.fragment,o),t=!1},d(o){re(e,o)}}}function ks(i){let e,t;return e=new ps({props:{emptyMessage:i[2],emptySet:i[1],chartType:rn,isInitial:i[3]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s&4&&(o.emptyMessage=l[2]),s&2&&(o.emptySet=l[1]),s&8&&(o.isInitial=l[3]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function ln(i){let e,t,l=!i[4].placeholder&&ks(i);return{c(){e=V("span"),l&&l.c(),this.h()},l(s){e=Y(s,"SPAN",{slot:!0});var o=se(e);l&&l.l(o),o.forEach(c),this.h()},h(){T(e,"slot","empty")},m(s,o){L(s,e,o),l&&l.m(e,null),t=!0},p(s,o){s[4].placeholder?l&&(it(),M(l,1,1,()=>{l=null}),st()):l?(l.p(s,o),o&16&&C(l,1)):(l=ks(s),l.c(),C(l,1),l.m(e,null))},i(s){t||(C(l),t=!0)},o(s){M(l),t=!1},d(s){s&&c(e),l&&l.d()}}}function sn(i){let e,t="Loading...";return{c(){e=V("span"),e.textContent=t,this.h()},l(l){e=Y(l,"SPAN",{slot:!0,class:!0,"data-svelte-h":!0}),St(e)!=="svelte-89gxhc"&&(e.textContent=t),this.h()},h(){T(e,"slot","skeleton"),T(e,"class","text-base-content-muted")},m(l,s){L(l,e,s)},p:_e,d(l){l&&c(e)}}}function on(i){let e,t;return e=new Ps({props:{data:i[0],$$slots:{skeleton:[sn],empty:[ln],default:[tn,({loaded:l})=>({11:l}),({loaded:l})=>l?2048:0]},$$scope:{ctx:i}}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,[s]){const o={};s&1&&(o.data=l[0]),s&2334&&(o.$$scope={dirty:s,ctx:l}),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}let rn="Value";function nn(i,e,t){let l,{$$slots:s={},$$scope:o}=e,{data:r}=e,{column:a}=e,{agg:n}=e;const d=mt.isQuery(r)?r.hash:void 0;let h=(r==null?void 0:r.hash)===d,{emptySet:_=void 0}=e,{emptyMessage:g=void 0}=e;return i.$$set=S=>{t(10,e=qt(qt({},e),Ol(S))),"data"in S&&t(0,r=S.data),"column"in S&&t(5,a=S.column),"agg"in S&&t(6,n=S.agg),"emptySet"in S&&t(1,_=S.emptySet),"emptyMessage"in S&&t(2,g=S.emptyMessage),"$$scope"in S&&t(8,o=S.$$scope)},i.$$.update=()=>{i.$$.dirty&97&&n&&t(0,r=r.groupBy(void 0).agg({[n]:{col:a,as:a}})),i.$$.dirty&1&&t(3,h=(r==null?void 0:r.hash)===d),t(4,l=Object.fromEntries(Object.entries(e).filter(([,S])=>S!==void 0)))},e=Ol(e),[r,_,g,h,l,a,n,s,o]}class Tl extends _t{constructor(e){super(),ct(this,e,nn,on,ht,{data:0,column:5,agg:6,emptySet:1,emptyMessage:2})}}function an(i,e,t){let l,s,o,r,a,n,d,h,_,g,S,k,f,E,O,z,F=_e,Q=()=>(F(),F=gt(l,R=>t(44,z=R)),l),W,H=_e,U=()=>(H(),H=gt(s,R=>t(45,W=R)),s),I;i.$$.on_destroy.push(()=>F()),i.$$.on_destroy.push(()=>H());let q=Ll(Ii);Ct(i,q,R=>t(46,I=R));let m=Ll(Di);const{resolveColor:j}=Et();let{y:N=void 0}=e;const P=!!N;let{y2:v=void 0}=e;const te=!!v;let{series:x=void 0}=e;const de=!!x;let{options:p=void 0}=e,{name:$=void 0}=e,{lineColor:fe=void 0}=e,{lineWidth:G=2}=e,{lineType:ee="solid"}=e,{lineOpacity:he=void 0}=e,{markers:Se=!1}=e,{markerShape:ke="circle"}=e,{markerSize:Z=8}=e,{labels:oe=!1}=e,{labelSize:Fe=11}=e,{labelPosition:ye="top"}=e,{labelColor:we=void 0}=e,{labelFmt:Ne=void 0}=e,Te;Ne&&(Te=Tt(Ne));let{yLabelFmt:ce=void 0}=e,Ee;ce&&(Ee=Tt(ce));let{y2LabelFmt:me=void 0}=e,ze;me&&(ze=Tt(me));let{y2SeriesType:Me=void 0}=e,{showAllLabels:pe=!1}=e,{handleMissing:Le="gap"}=e,{step:be=!1}=e,{stepPosition:Pe="end"}=e,{seriesOrder:Je=void 0}=e,{seriesLabelFmt:Oe=void 0}=e;const Ce={above:"top",below:"bottom",middle:"inside"},Ie={above:"right",below:"left",middle:"inside"};let De=a?"right":"top";return Ms(()=>{m.update(R=>{if(a)R.yAxis={...R.yAxis,...O.xAxis},R.xAxis={...R.xAxis,...O.yAxis};else if(R.yAxis[0]={...R.yAxis[0],...O.yAxis},R.xAxis={...R.xAxis,...O.xAxis},v&&(R.yAxis[1]={...R.yAxis[1],show:!0},["line","bar","scatter"].includes(Me)))for(let Re=0;Re<_;Re++)R.series[h+Re].type=Me;return oe&&(R.axisPointer={triggerEmphasis:!1}),R})}),i.$$set=R=>{"y"in R&&t(3,N=R.y),"y2"in R&&t(4,v=R.y2),"series"in R&&t(5,x=R.series),"options"in R&&t(12,p=R.options),"name"in R&&t(6,$=R.name),"lineColor"in R&&t(13,fe=R.lineColor),"lineWidth"in R&&t(14,G=R.lineWidth),"lineType"in R&&t(15,ee=R.lineType),"lineOpacity"in R&&t(16,he=R.lineOpacity),"markers"in R&&t(7,Se=R.markers),"markerShape"in R&&t(17,ke=R.markerShape),"markerSize"in R&&t(18,Z=R.markerSize),"labels"in R&&t(8,oe=R.labels),"labelSize"in R&&t(19,Fe=R.labelSize),"labelPosition"in R&&t(9,ye=R.labelPosition),"labelColor"in R&&t(20,we=R.labelColor),"labelFmt"in R&&t(21,Ne=R.labelFmt),"yLabelFmt"in R&&t(22,ce=R.yLabelFmt),"y2LabelFmt"in R&&t(23,me=R.y2LabelFmt),"y2SeriesType"in R&&t(24,Me=R.y2SeriesType),"showAllLabels"in R&&t(10,pe=R.showAllLabels),"handleMissing"in R&&t(25,Le=R.handleMissing),"step"in R&&t(11,be=R.step),"stepPosition"in R&&t(26,Pe=R.stepPosition),"seriesOrder"in R&&t(27,Je=R.seriesOrder),"seriesLabelFmt"in R&&t(28,Oe=R.seriesLabelFmt)},i.$$.update=()=>{if(i.$$.dirty[0]&8192&&Q(t(1,l=j(fe))),i.$$.dirty[0]&128&&t(7,Se=lt(Se)),i.$$.dirty[0]&256&&t(8,oe=lt(oe)),i.$$.dirty[0]&1048576&&U(t(0,s=j(we))),i.$$.dirty[0]&1024&&t(10,pe=lt(pe)),i.$$.dirty[0]&2048&&t(11,be=lt(be)),i.$$.dirty[1]&32768&&t(41,o=I.data),i.$$.dirty[1]&32768&&t(40,r=I.x),i.$$.dirty[0]&8|i.$$.dirty[1]&32768&&t(3,N=P?N:I.y),i.$$.dirty[0]&16|i.$$.dirty[1]&32768&&t(4,v=te?v:I.y2),i.$$.dirty[1]&32768&&t(34,a=I.swapXY),i.$$.dirty[1]&32768&&t(43,n=I.yFormat),i.$$.dirty[1]&32768&&t(42,d=I.y2Format),i.$$.dirty[1]&32768&&t(32,h=I.yCount),i.$$.dirty[1]&32768&&t(33,_=I.y2Count),i.$$.dirty[1]&32768&&t(35,g=I.xType),i.$$.dirty[1]&32768&&t(38,S=I.xMismatch),i.$$.dirty[1]&32768&&t(37,k=I.columnSummary),i.$$.dirty[0]&32|i.$$.dirty[1]&32768&&t(5,x=de?x:I.series),i.$$.dirty[0]&104|i.$$.dirty[1]&1600)if(!x&&typeof N!="object")t(6,$=$??Pt(N,k[N].title));else try{t(41,o=El(o,r,N,x))}catch(R){console.warn("Failed to complete data",{e:R}),t(41,o=[])}if(i.$$.dirty[0]&33554472|i.$$.dirty[1]&1536&&Le==="zero")try{t(41,o=El(o,r,N,x,!0))}catch(R){console.warn("Failed to complete data",{e:R}),t(41,o=[])}i.$$.dirty[0]&512|i.$$.dirty[1]&8&&t(9,ye=(a?Ie[ye]:Ce[ye])??De),i.$$.dirty[0]&1712312192|i.$$.dirty[1]&30735&&t(39,f={type:"line",label:{show:oe,formatter(R){return R.value[a?0:1]===0?"":ft(R.value[a?0:1],[Ee??Te??n,ze??Te??d][Mi(R.componentIndex,h,_)])},fontSize:Fe,color:W,position:ye,padding:3},labelLayout:{hideOverlap:!pe},connectNulls:Le==="connect",emphasis:{focus:"series",endLabel:{show:!1},lineStyle:{opacity:1,width:3}},lineStyle:{width:parseInt(G),type:ee,opacity:he},itemStyle:{color:z,opacity:he},showSymbol:oe||Se,symbol:ke,symbolSize:oe&&!Se?0:Z,step:be?Pe:!1}),i.$$.dirty[0]&402653304|i.$$.dirty[1]&1992&&t(36,E=js(o,r,N,x,a,f,$,S,k,Je,void 0,void 0,v,Oe)),i.$$.dirty[1]&32&&m.update(R=>(R.series.push(...E),R.legend.data.push(...E.map(Re=>Re.name.toString())),R)),i.$$.dirty[0]&4096&&p&&m.update(R=>({...R,...p})),i.$$.dirty[1]&16&&(O={yAxis:{boundaryGap:["0%","1%"]},xAxis:{boundaryGap:[g==="time"?"2%":"0%","2%"]}})},[s,l,q,N,v,x,$,Se,oe,ye,pe,be,p,fe,G,ee,he,ke,Z,Fe,we,Ne,ce,me,Me,Le,Pe,Je,Oe,Te,Ee,ze,h,_,a,g,E,k,S,f,r,o,d,n,z,W,I]}class un extends _t{constructor(e){super(),ct(this,e,an,null,ht,{y:3,y2:4,series:5,options:12,name:6,lineColor:13,lineWidth:14,lineType:15,lineOpacity:16,markers:7,markerShape:17,markerSize:18,labels:8,labelSize:19,labelPosition:9,labelColor:20,labelFmt:21,yLabelFmt:22,y2LabelFmt:23,y2SeriesType:24,showAllLabels:10,handleMissing:25,step:11,stepPosition:26,seriesOrder:27,seriesLabelFmt:28},null,[-1,-1])}}function dn(i){let e,t,l;e=new un({props:{lineColor:i[73],lineWidth:i[38],lineOpacity:i[37],lineType:i[36],markers:i[40],markerShape:i[41],markerSize:i[42],handleMissing:i[43],step:i[44],stepPosition:i[45],labels:i[47],labelSize:i[48],labelPosition:i[49],labelColor:i[71],labelFmt:i[50],yLabelFmt:i[51],y2LabelFmt:i[52],showAllLabels:i[53],y2SeriesType:i[8],seriesOrder:i[62],seriesLabelFmt:i[64]}});const s=i[80].default,o=Fl(s,i,i[81],null);return{c(){ue(e.$$.fragment),t=K(),o&&o.c()},l(r){ae(e.$$.fragment,r),t=X(r),o&&o.l(r)},m(r,a){ne(e,r,a),L(r,t,a),o&&o.m(r,a),l=!0},p(r,a){const n={};a[2]&2048&&(n.lineColor=r[73]),a[1]&128&&(n.lineWidth=r[38]),a[1]&64&&(n.lineOpacity=r[37]),a[1]&32&&(n.lineType=r[36]),a[1]&512&&(n.markers=r[40]),a[1]&1024&&(n.markerShape=r[41]),a[1]&2048&&(n.markerSize=r[42]),a[1]&4096&&(n.handleMissing=r[43]),a[1]&8192&&(n.step=r[44]),a[1]&16384&&(n.stepPosition=r[45]),a[1]&65536&&(n.labels=r[47]),a[1]&131072&&(n.labelSize=r[48]),a[1]&262144&&(n.labelPosition=r[49]),a[2]&512&&(n.labelColor=r[71]),a[1]&524288&&(n.labelFmt=r[50]),a[1]&1048576&&(n.yLabelFmt=r[51]),a[1]&2097152&&(n.y2LabelFmt=r[52]),a[1]&4194304&&(n.showAllLabels=r[53]),a[0]&256&&(n.y2SeriesType=r[8]),a[2]&1&&(n.seriesOrder=r[62]),a[2]&4&&(n.seriesLabelFmt=r[64]),e.$set(n),o&&o.p&&(!l||a[2]&524288)&&Nl(o,s,r,r[81],l?Pl(s,r[81],a,null):zl(r[81]),null)},i(r){l||(C(e.$$.fragment,r),C(o,r),l=!0)},o(r){M(e.$$.fragment,r),M(o,r),l=!1},d(r){r&&c(t),re(e,r),o&&o.d(r)}}}function fn(i){let e,t;return e=new Gs({props:{data:i[0],x:i[1],y:i[2],y2:i[3],xFmt:i[10],yFmt:i[9],y2Fmt:i[11],series:i[4],xType:i[5],yLog:i[6],yLogBase:i[7],legend:i[14],xAxisTitle:i[15],yAxisTitle:i[16],y2AxisTitle:i[17],xGridlines:i[18],yGridlines:i[19],y2Gridlines:i[20],xAxisLabels:i[21],yAxisLabels:i[22],y2AxisLabels:i[23],xBaseline:i[24],yBaseline:i[25],y2Baseline:i[26],xTickMarks:i[27],yTickMarks:i[28],y2TickMarks:i[29],yAxisColor:i[70],y2AxisColor:i[69],yMin:i[30],yMax:i[31],yScale:i[32],y2Min:i[33],y2Max:i[34],y2Scale:i[35],title:i[12],subtitle:i[13],chartType:"Line Chart",sort:i[46],chartAreaHeight:i[39],colorPalette:i[72],echartsOptions:i[54],seriesOptions:i[55],printEchartsConfig:i[56],emptySet:i[57],emptyMessage:i[58],renderer:i[59],downloadableData:i[60],downloadableImage:i[61],connectGroup:i[63],seriesColors:i[68],leftPadding:i[65],rightPadding:i[66],xLabelWrap:i[67],$$slots:{default:[dn]},$$scope:{ctx:i}}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&1&&(o.data=l[0]),s[0]&2&&(o.x=l[1]),s[0]&4&&(o.y=l[2]),s[0]&8&&(o.y2=l[3]),s[0]&1024&&(o.xFmt=l[10]),s[0]&512&&(o.yFmt=l[9]),s[0]&2048&&(o.y2Fmt=l[11]),s[0]&16&&(o.series=l[4]),s[0]&32&&(o.xType=l[5]),s[0]&64&&(o.yLog=l[6]),s[0]&128&&(o.yLogBase=l[7]),s[0]&16384&&(o.legend=l[14]),s[0]&32768&&(o.xAxisTitle=l[15]),s[0]&65536&&(o.yAxisTitle=l[16]),s[0]&131072&&(o.y2AxisTitle=l[17]),s[0]&262144&&(o.xGridlines=l[18]),s[0]&524288&&(o.yGridlines=l[19]),s[0]&1048576&&(o.y2Gridlines=l[20]),s[0]&2097152&&(o.xAxisLabels=l[21]),s[0]&4194304&&(o.yAxisLabels=l[22]),s[0]&8388608&&(o.y2AxisLabels=l[23]),s[0]&16777216&&(o.xBaseline=l[24]),s[0]&33554432&&(o.yBaseline=l[25]),s[0]&67108864&&(o.y2Baseline=l[26]),s[0]&134217728&&(o.xTickMarks=l[27]),s[0]&268435456&&(o.yTickMarks=l[28]),s[0]&536870912&&(o.y2TickMarks=l[29]),s[2]&256&&(o.yAxisColor=l[70]),s[2]&128&&(o.y2AxisColor=l[69]),s[0]&1073741824&&(o.yMin=l[30]),s[1]&1&&(o.yMax=l[31]),s[1]&2&&(o.yScale=l[32]),s[1]&4&&(o.y2Min=l[33]),s[1]&8&&(o.y2Max=l[34]),s[1]&16&&(o.y2Scale=l[35]),s[0]&4096&&(o.title=l[12]),s[0]&8192&&(o.subtitle=l[13]),s[1]&32768&&(o.sort=l[46]),s[1]&256&&(o.chartAreaHeight=l[39]),s[2]&1024&&(o.colorPalette=l[72]),s[1]&8388608&&(o.echartsOptions=l[54]),s[1]&16777216&&(o.seriesOptions=l[55]),s[1]&33554432&&(o.printEchartsConfig=l[56]),s[1]&67108864&&(o.emptySet=l[57]),s[1]&134217728&&(o.emptyMessage=l[58]),s[1]&268435456&&(o.renderer=l[59]),s[1]&536870912&&(o.downloadableData=l[60]),s[1]&1073741824&&(o.downloadableImage=l[61]),s[2]&2&&(o.connectGroup=l[63]),s[2]&64&&(o.seriesColors=l[68]),s[2]&8&&(o.leftPadding=l[65]),s[2]&16&&(o.rightPadding=l[66]),s[2]&32&&(o.xLabelWrap=l[67]),s[0]&256|s[1]&8355552|s[2]&526853&&(o.$$scope={dirty:s,ctx:l}),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function hn(i,e,t){let l,s,o,r,a,n,{$$slots:d={},$$scope:h}=e;const{resolveColor:_,resolveColorsObject:g,resolveColorPalette:S}=Et();let{data:k=void 0}=e,{x:f=void 0}=e,{y:E=void 0}=e,{y2:O=void 0}=e,{series:z=void 0}=e,{xType:F=void 0}=e,{yLog:Q=void 0}=e,{yLogBase:W=void 0}=e,{y2SeriesType:H=void 0}=e,{yFmt:U=void 0}=e,{xFmt:I=void 0}=e,{y2Fmt:q=void 0}=e,{title:m=void 0}=e,{subtitle:j=void 0}=e,{legend:N=void 0}=e,{xAxisTitle:P=void 0}=e,{yAxisTitle:v=O?"true":void 0}=e,{y2AxisTitle:te=O?"true":void 0}=e,{xGridlines:x=void 0}=e,{yGridlines:de=void 0}=e,{y2Gridlines:p=void 0}=e,{xAxisLabels:$=void 0}=e,{yAxisLabels:fe=void 0}=e,{y2AxisLabels:G=void 0}=e,{xBaseline:ee=void 0}=e,{yBaseline:he=void 0}=e,{y2Baseline:Se=void 0}=e,{xTickMarks:ke=void 0}=e,{yTickMarks:Z=void 0}=e,{y2TickMarks:oe=void 0}=e,{yMin:Fe=void 0}=e,{yMax:ye=void 0}=e,{yScale:we=void 0}=e,{y2Min:Ne=void 0}=e,{y2Max:Te=void 0}=e,{y2Scale:ce=void 0}=e,{lineColor:Ee=void 0}=e,{lineType:me=void 0}=e,{lineOpacity:ze=void 0}=e,{lineWidth:Me=void 0}=e,{chartAreaHeight:pe=void 0}=e,{markers:Le=void 0}=e,{markerShape:be=void 0}=e,{markerSize:Pe=void 0}=e,{handleMissing:Je=void 0}=e,{step:Oe=void 0}=e,{stepPosition:Ce=void 0}=e,{sort:Ie=void 0}=e,{colorPalette:De="default"}=e,{labels:R=void 0}=e,{labelSize:Re=void 0}=e,{labelPosition:$e=void 0}=e,{labelColor:Ae=void 0}=e,{labelFmt:xe=void 0}=e,{yLabelFmt:et=void 0}=e,{y2LabelFmt:tt=void 0}=e,{showAllLabels:Qe=void 0}=e,{yAxisColor:D=void 0}=e,{y2AxisColor:le=void 0}=e,{echartsOptions:ot=void 0}=e,{seriesOptions:rt=void 0}=e,{printEchartsConfig:Ge=!1}=e,{emptySet:qe=void 0}=e,{emptyMessage:ve=void 0}=e,{renderer:je=void 0}=e,{downloadableData:Be=void 0}=e,{downloadableImage:We=void 0}=e,{seriesColors:ge=void 0}=e,{seriesOrder:Ye=void 0}=e,{connectGroup:Ze=void 0}=e,{seriesLabelFmt:Ve=void 0}=e,{leftPadding:u=void 0}=e,{rightPadding:A=void 0}=e,{xLabelWrap:ut=void 0}=e;return i.$$set=y=>{"data"in y&&t(0,k=y.data),"x"in y&&t(1,f=y.x),"y"in y&&t(2,E=y.y),"y2"in y&&t(3,O=y.y2),"series"in y&&t(4,z=y.series),"xType"in y&&t(5,F=y.xType),"yLog"in y&&t(6,Q=y.yLog),"yLogBase"in y&&t(7,W=y.yLogBase),"y2SeriesType"in y&&t(8,H=y.y2SeriesType),"yFmt"in y&&t(9,U=y.yFmt),"xFmt"in y&&t(10,I=y.xFmt),"y2Fmt"in y&&t(11,q=y.y2Fmt),"title"in y&&t(12,m=y.title),"subtitle"in y&&t(13,j=y.subtitle),"legend"in y&&t(14,N=y.legend),"xAxisTitle"in y&&t(15,P=y.xAxisTitle),"yAxisTitle"in y&&t(16,v=y.yAxisTitle),"y2AxisTitle"in y&&t(17,te=y.y2AxisTitle),"xGridlines"in y&&t(18,x=y.xGridlines),"yGridlines"in y&&t(19,de=y.yGridlines),"y2Gridlines"in y&&t(20,p=y.y2Gridlines),"xAxisLabels"in y&&t(21,$=y.xAxisLabels),"yAxisLabels"in y&&t(22,fe=y.yAxisLabels),"y2AxisLabels"in y&&t(23,G=y.y2AxisLabels),"xBaseline"in y&&t(24,ee=y.xBaseline),"yBaseline"in y&&t(25,he=y.yBaseline),"y2Baseline"in y&&t(26,Se=y.y2Baseline),"xTickMarks"in y&&t(27,ke=y.xTickMarks),"yTickMarks"in y&&t(28,Z=y.yTickMarks),"y2TickMarks"in y&&t(29,oe=y.y2TickMarks),"yMin"in y&&t(30,Fe=y.yMin),"yMax"in y&&t(31,ye=y.yMax),"yScale"in y&&t(32,we=y.yScale),"y2Min"in y&&t(33,Ne=y.y2Min),"y2Max"in y&&t(34,Te=y.y2Max),"y2Scale"in y&&t(35,ce=y.y2Scale),"lineColor"in y&&t(74,Ee=y.lineColor),"lineType"in y&&t(36,me=y.lineType),"lineOpacity"in y&&t(37,ze=y.lineOpacity),"lineWidth"in y&&t(38,Me=y.lineWidth),"chartAreaHeight"in y&&t(39,pe=y.chartAreaHeight),"markers"in y&&t(40,Le=y.markers),"markerShape"in y&&t(41,be=y.markerShape),"markerSize"in y&&t(42,Pe=y.markerSize),"handleMissing"in y&&t(43,Je=y.handleMissing),"step"in y&&t(44,Oe=y.step),"stepPosition"in y&&t(45,Ce=y.stepPosition),"sort"in y&&t(46,Ie=y.sort),"colorPalette"in y&&t(75,De=y.colorPalette),"labels"in y&&t(47,R=y.labels),"labelSize"in y&&t(48,Re=y.labelSize),"labelPosition"in y&&t(49,$e=y.labelPosition),"labelColor"in y&&t(76,Ae=y.labelColor),"labelFmt"in y&&t(50,xe=y.labelFmt),"yLabelFmt"in y&&t(51,et=y.yLabelFmt),"y2LabelFmt"in y&&t(52,tt=y.y2LabelFmt),"showAllLabels"in y&&t(53,Qe=y.showAllLabels),"yAxisColor"in y&&t(77,D=y.yAxisColor),"y2AxisColor"in y&&t(78,le=y.y2AxisColor),"echartsOptions"in y&&t(54,ot=y.echartsOptions),"seriesOptions"in y&&t(55,rt=y.seriesOptions),"printEchartsConfig"in y&&t(56,Ge=y.printEchartsConfig),"emptySet"in y&&t(57,qe=y.emptySet),"emptyMessage"in y&&t(58,ve=y.emptyMessage),"renderer"in y&&t(59,je=y.renderer),"downloadableData"in y&&t(60,Be=y.downloadableData),"downloadableImage"in y&&t(61,We=y.downloadableImage),"seriesColors"in y&&t(79,ge=y.seriesColors),"seriesOrder"in y&&t(62,Ye=y.seriesOrder),"connectGroup"in y&&t(63,Ze=y.connectGroup),"seriesLabelFmt"in y&&t(64,Ve=y.seriesLabelFmt),"leftPadding"in y&&t(65,u=y.leftPadding),"rightPadding"in y&&t(66,A=y.rightPadding),"xLabelWrap"in y&&t(67,ut=y.xLabelWrap),"$$scope"in y&&t(81,h=y.$$scope)},i.$$.update=()=>{i.$$.dirty[2]&4096&&t(73,l=_(Ee)),i.$$.dirty[2]&8192&&t(72,s=S(De)),i.$$.dirty[2]&16384&&t(71,o=_(Ae)),i.$$.dirty[2]&32768&&t(70,r=_(D)),i.$$.dirty[2]&65536&&t(69,a=_(le)),i.$$.dirty[2]&131072&&t(68,n=g(ge))},[k,f,E,O,z,F,Q,W,H,U,I,q,m,j,N,P,v,te,x,de,p,$,fe,G,ee,he,Se,ke,Z,oe,Fe,ye,we,Ne,Te,ce,me,ze,Me,pe,Le,be,Pe,Je,Oe,Ce,Ie,R,Re,$e,xe,et,tt,Qe,ot,rt,Ge,qe,ve,je,Be,We,Ye,Ze,Ve,u,A,ut,n,a,r,o,s,l,Ee,De,Ae,D,le,ge,d,h]}class Nt extends _t{constructor(e){super(),ct(this,e,hn,fn,ht,{data:0,x:1,y:2,y2:3,series:4,xType:5,yLog:6,yLogBase:7,y2SeriesType:8,yFmt:9,xFmt:10,y2Fmt:11,title:12,subtitle:13,legend:14,xAxisTitle:15,yAxisTitle:16,y2AxisTitle:17,xGridlines:18,yGridlines:19,y2Gridlines:20,xAxisLabels:21,yAxisLabels:22,y2AxisLabels:23,xBaseline:24,yBaseline:25,y2Baseline:26,xTickMarks:27,yTickMarks:28,y2TickMarks:29,yMin:30,yMax:31,yScale:32,y2Min:33,y2Max:34,y2Scale:35,lineColor:74,lineType:36,lineOpacity:37,lineWidth:38,chartAreaHeight:39,markers:40,markerShape:41,markerSize:42,handleMissing:43,step:44,stepPosition:45,sort:46,colorPalette:75,labels:47,labelSize:48,labelPosition:49,labelColor:76,labelFmt:50,yLabelFmt:51,y2LabelFmt:52,showAllLabels:53,yAxisColor:77,y2AxisColor:78,echartsOptions:54,seriesOptions:55,printEchartsConfig:56,emptySet:57,emptyMessage:58,renderer:59,downloadableData:60,downloadableImage:61,seriesColors:79,seriesOrder:62,connectGroup:63,seriesLabelFmt:64,leftPadding:65,rightPadding:66,xLabelWrap:67},null,[-1,-1,-1])}}function _n(i){let e,t=He.title+"",l;return{c(){e=V("h1"),l=Ke(t),this.h()},l(s){e=Y(s,"H1",{class:!0});var o=se(e);l=Xe(o,t),o.forEach(c),this.h()},h(){T(e,"class","title")},m(s,o){L(s,e,o),J(e,l)},p:_e,d(s){s&&c(e)}}}function cn(i){return{c(){this.h()},l(e){this.h()},h(){document.title="Evidence"},m:_e,p:_e,d:_e}}function mn(i){let e,t,l,s,o;return document.title=e=He.title,{c(){t=K(),l=V("meta"),s=K(),o=V("meta"),this.h()},l(r){t=X(r),l=Y(r,"META",{property:!0,content:!0}),s=X(r),o=Y(r,"META",{name:!0,content:!0}),this.h()},h(){var r,a;T(l,"property","og:title"),T(l,"content",((r=He.og)==null?void 0:r.title)??He.title),T(o,"name","twitter:title"),T(o,"content",((a=He.og)==null?void 0:a.title)??He.title)},m(r,a){L(r,t,a),L(r,l,a),L(r,s,a),L(r,o,a)},p(r,a){a&0&&e!==(e=He.title)&&(document.title=e)},d(r){r&&(c(t),c(l),c(s),c(o))}}}function yn(i){var o,r;let e,t,l=(He.description||((o=He.og)==null?void 0:o.description))&&bn(),s=((r=He.og)==null?void 0:r.image)&&gn();return{c(){l&&l.c(),e=K(),s&&s.c(),t=dt()},l(a){l&&l.l(a),e=X(a),s&&s.l(a),t=dt()},m(a,n){l&&l.m(a,n),L(a,e,n),s&&s.m(a,n),L(a,t,n)},p(a,n){var d,h;(He.description||(d=He.og)!=null&&d.description)&&l.p(a,n),(h=He.og)!=null&&h.image&&s.p(a,n)},d(a){a&&(c(e),c(t)),l&&l.d(a),s&&s.d(a)}}}function bn(i){let e,t,l,s,o;return{c(){e=V("meta"),t=K(),l=V("meta"),s=K(),o=V("meta"),this.h()},l(r){e=Y(r,"META",{name:!0,content:!0}),t=X(r),l=Y(r,"META",{property:!0,content:!0}),s=X(r),o=Y(r,"META",{name:!0,content:!0}),this.h()},h(){var r,a,n;T(e,"name","description"),T(e,"content",He.description??((r=He.og)==null?void 0:r.description)),T(l,"property","og:description"),T(l,"content",((a=He.og)==null?void 0:a.description)??He.description),T(o,"name","twitter:description"),T(o,"content",((n=He.og)==null?void 0:n.description)??He.description)},m(r,a){L(r,e,a),L(r,t,a),L(r,l,a),L(r,s,a),L(r,o,a)},p:_e,d(r){r&&(c(e),c(t),c(l),c(s),c(o))}}}function gn(i){let e,t,l;return{c(){e=V("meta"),t=K(),l=V("meta"),this.h()},l(s){e=Y(s,"META",{property:!0,content:!0}),t=X(s),l=Y(s,"META",{name:!0,content:!0}),this.h()},h(){var s,o;T(e,"property","og:image"),T(e,"content",ji((s=He.og)==null?void 0:s.image)),T(l,"name","twitter:image"),T(l,"content",ji((o=He.og)==null?void 0:o.image))},m(s,o){L(s,e,o),L(s,t,o),L(s,l,o)},p:_e,d(s){s&&(c(e),c(t),c(l))}}}function ws(i){let e,t;return e=new Lt({props:{queryID:"dashboard_summary",queryResult:i[0]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&1&&(o.queryResult=l[0]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Ss(i){let e,t;return e=new Lt({props:{queryID:"household_size_totals",queryResult:i[1]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&2&&(o.queryResult=l[1]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Ts(i){let e,t;return e=new Lt({props:{queryID:"estimated_individuals_over_time",queryResult:i[2]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&4&&(o.queryResult=l[2]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Cs(i){let e,t;return e=new Lt({props:{queryID:"household_size_weekend_comparison",queryResult:i[3]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&8&&(o.queryResult=l[3]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function As(i){let e,t;return e=new Lt({props:{queryID:"household_size_by_day",queryResult:i[4]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&16&&(o.queryResult=l[4]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Es(i){let e,t;return e=new Lt({props:{queryID:"household_mix_over_time",queryResult:i[5]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&32&&(o.queryResult=l[5]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Ls(i){let e,t;return e=new Lt({props:{queryID:"large_households_over_time",queryResult:i[6]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&64&&(o.queryResult=l[6]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Os(i){let e,t;return e=new Lt({props:{queryID:"top_household_days",queryResult:i[7]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&128&&(o.queryResult=l[7]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Is(i){let e,t;return e=new Lt({props:{queryID:"top_large_household_days",queryResult:i[8]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&256&&(o.queryResult=l[8]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function Ds(i){let e,t;return e=new Lt({props:{queryID:"household_size_distribution",queryResult:i[9]}}),{c(){ue(e.$$.fragment)},l(l){ae(e.$$.fragment,l)},m(l,s){ne(e,l,s),t=!0},p(l,s){const o={};s[0]&512&&(o.queryResult=l[9]),e.$set(o)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){M(e.$$.fragment,l),t=!1},d(l){re(e,l)}}}function kn(i){let e,t,l,s,o,r,a,n,d,h,_,g,S,k,f,E,O,z='<a href="#overall-demand">Overall Demand</a>',F,Q,W,H,U,I,q,m,j='<a href="#saturday-vs-sunday">Saturday vs Sunday</a>',N,P,v,te,x,de,p,$,fe='<a href="#household-mix">Household Mix</a>',G,ee,he,Se,ke,Z,oe,Fe,ye,we='<a href="#large-household-watch">Large Household Watch</a>',Ne,Te,ce,Ee,me,ze,Me,pe='<a href="#busiest-days">Busiest Days</a>',Le,be,Pe,Je,Oe,Ce,Ie,De,R='<a href="#audit-detail">Audit Detail</a>',Re,$e,Ae,xe,et,tt,Qe=typeof He<"u"&&He.title&&He.hide_title!==!0&&_n();function D(u,A){return typeof He<"u"&&He.title?mn:cn}let ot=D()(i),rt=typeof He=="object"&&yn(),Ge=i[0]&&ws(i);a=new Tl({props:{data:i[0],column:"reports_loaded",title:"Reports Loaded"}}),d=new Tl({props:{data:i[0],column:"date_range",title:"Date Range"}}),_=new Tl({props:{data:i[0],column:"latest_saturday_households",title:"Latest Saturday"}}),S=new Tl({props:{data:i[0],column:"latest_sunday_households",title:"Latest Sunday"}}),f=new Tl({props:{data:i[0],column:"avg_4wk_households",title:"4-Week Avg",fmt:"num1"}});let qe=i[1]&&Ss(i);W=new Nt({props:{data:i[1],title:"Total Households Over Time",x:"report_day",xType:"date",y:"households"}});let ve=i[2]&&Ts(i);I=new Nt({props:{data:i[2],title:"Estimated Individuals Represented Over Time",x:"report_day",xType:"date",y:"estimated_individuals"}});let je=i[3]&&Cs(i);v=new Nt({props:{data:i[3],title:"Saturday vs Sunday Household Size Total",x:"weekend_start",xType:"date",y:"households",series:"day_name",legend:"true",markers:"true"}});let Be=i[4]&&As(i);de=new bs({props:{data:i[4],title:"Average Households by Day",x:"day_name",y:"avg_households"}});let We=i[5]&&Es(i);he=new Nt({props:{data:i[5],title:"Household Mix Raw Counts",x:"report_day",xType:"date",y:"households",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}}),ke=new Nt({props:{data:i[5],title:"Household Mix 4-Week Rolling Average",x:"report_day",xType:"date",y:"rolling_4wk_households",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}}),oe=new Nt({props:{data:i[5],title:"Household Mix Growth Index",x:"report_day",xType:"date",y:"growth_index",yFmt:"num0",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}});let ge=i[6]&&Ls(i);ce=new Nt({props:{data:i[6],title:"Large Households 7+ Over Time",x:"report_day",xType:"date",y:"households",lineColor:"#CC79A7",markers:"true"}}),me=new Nt({props:{data:i[6],title:"Large Households 7+ 4-Week Rolling Average",x:"report_day",xType:"date",y:"rolling_4wk_households",lineColor:"#CC79A7"}});let Ye=i[7]&&Os(i);Pe=new yi({props:{data:i[7]}});let Ze=i[8]&&Is(i);Ce=new yi({props:{data:i[8]}});let Ve=i[9]&&Ds(i);return Ae=new bs({props:{data:i[9],title:"Household Size Distribution",x:"household_size",y:"households",series:"section_title"}}),et=new yi({props:{data:i[9],sort:"report_date asc"}}),{c(){Qe&&Qe.c(),e=K(),ot.c(),t=V("meta"),l=V("meta"),rt&&rt.c(),s=dt(),o=K(),Ge&&Ge.c(),r=K(),ue(a.$$.fragment),n=K(),ue(d.$$.fragment),h=K(),ue(_.$$.fragment),g=K(),ue(S.$$.fragment),k=K(),ue(f.$$.fragment),E=K(),O=V("h2"),O.innerHTML=z,F=K(),qe&&qe.c(),Q=K(),ue(W.$$.fragment),H=K(),ve&&ve.c(),U=K(),ue(I.$$.fragment),q=K(),m=V("h2"),m.innerHTML=j,N=K(),je&&je.c(),P=K(),ue(v.$$.fragment),te=K(),Be&&Be.c(),x=K(),ue(de.$$.fragment),p=K(),$=V("h2"),$.innerHTML=fe,G=K(),We&&We.c(),ee=K(),ue(he.$$.fragment),Se=K(),ue(ke.$$.fragment),Z=K(),ue(oe.$$.fragment),Fe=K(),ye=V("h2"),ye.innerHTML=we,Ne=K(),ge&&ge.c(),Te=K(),ue(ce.$$.fragment),Ee=K(),ue(me.$$.fragment),ze=K(),Me=V("h2"),Me.innerHTML=pe,Le=K(),Ye&&Ye.c(),be=K(),ue(Pe.$$.fragment),Je=K(),Ze&&Ze.c(),Oe=K(),ue(Ce.$$.fragment),Ie=K(),De=V("h2"),De.innerHTML=R,Re=K(),Ve&&Ve.c(),$e=K(),ue(Ae.$$.fragment),xe=K(),ue(et.$$.fragment),this.h()},l(u){Qe&&Qe.l(u),e=X(u);const A=xs("svelte-2igo1p",document.head);ot.l(A),t=Y(A,"META",{name:!0,content:!0}),l=Y(A,"META",{name:!0,content:!0}),rt&&rt.l(A),s=dt(),A.forEach(c),o=X(u),Ge&&Ge.l(u),r=X(u),ae(a.$$.fragment,u),n=X(u),ae(d.$$.fragment,u),h=X(u),ae(_.$$.fragment,u),g=X(u),ae(S.$$.fragment,u),k=X(u),ae(f.$$.fragment,u),E=X(u),O=Y(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),St(O)!=="svelte-1615bps"&&(O.innerHTML=z),F=X(u),qe&&qe.l(u),Q=X(u),ae(W.$$.fragment,u),H=X(u),ve&&ve.l(u),U=X(u),ae(I.$$.fragment,u),q=X(u),m=Y(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),St(m)!=="svelte-qd0o8q"&&(m.innerHTML=j),N=X(u),je&&je.l(u),P=X(u),ae(v.$$.fragment,u),te=X(u),Be&&Be.l(u),x=X(u),ae(de.$$.fragment,u),p=X(u),$=Y(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),St($)!=="svelte-181db9f"&&($.innerHTML=fe),G=X(u),We&&We.l(u),ee=X(u),ae(he.$$.fragment,u),Se=X(u),ae(ke.$$.fragment,u),Z=X(u),ae(oe.$$.fragment,u),Fe=X(u),ye=Y(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),St(ye)!=="svelte-1y5qdhr"&&(ye.innerHTML=we),Ne=X(u),ge&&ge.l(u),Te=X(u),ae(ce.$$.fragment,u),Ee=X(u),ae(me.$$.fragment,u),ze=X(u),Me=Y(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),St(Me)!=="svelte-r9hqfi"&&(Me.innerHTML=pe),Le=X(u),Ye&&Ye.l(u),be=X(u),ae(Pe.$$.fragment,u),Je=X(u),Ze&&Ze.l(u),Oe=X(u),ae(Ce.$$.fragment,u),Ie=X(u),De=Y(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),St(De)!=="svelte-198qw8s"&&(De.innerHTML=R),Re=X(u),Ve&&Ve.l(u),$e=X(u),ae(Ae.$$.fragment,u),xe=X(u),ae(et.$$.fragment,u),this.h()},h(){T(t,"name","twitter:card"),T(t,"content","summary_large_image"),T(l,"name","twitter:site"),T(l,"content","@evidence_dev"),T(O,"class","markdown"),T(O,"id","overall-demand"),T(m,"class","markdown"),T(m,"id","saturday-vs-sunday"),T($,"class","markdown"),T($,"id","household-mix"),T(ye,"class","markdown"),T(ye,"id","large-household-watch"),T(Me,"class","markdown"),T(Me,"id","busiest-days"),T(De,"class","markdown"),T(De,"id","audit-detail")},m(u,A){Qe&&Qe.m(u,A),L(u,e,A),ot.m(document.head,null),J(document.head,t),J(document.head,l),rt&&rt.m(document.head,null),J(document.head,s),L(u,o,A),Ge&&Ge.m(u,A),L(u,r,A),ne(a,u,A),L(u,n,A),ne(d,u,A),L(u,h,A),ne(_,u,A),L(u,g,A),ne(S,u,A),L(u,k,A),ne(f,u,A),L(u,E,A),L(u,O,A),L(u,F,A),qe&&qe.m(u,A),L(u,Q,A),ne(W,u,A),L(u,H,A),ve&&ve.m(u,A),L(u,U,A),ne(I,u,A),L(u,q,A),L(u,m,A),L(u,N,A),je&&je.m(u,A),L(u,P,A),ne(v,u,A),L(u,te,A),Be&&Be.m(u,A),L(u,x,A),ne(de,u,A),L(u,p,A),L(u,$,A),L(u,G,A),We&&We.m(u,A),L(u,ee,A),ne(he,u,A),L(u,Se,A),ne(ke,u,A),L(u,Z,A),ne(oe,u,A),L(u,Fe,A),L(u,ye,A),L(u,Ne,A),ge&&ge.m(u,A),L(u,Te,A),ne(ce,u,A),L(u,Ee,A),ne(me,u,A),L(u,ze,A),L(u,Me,A),L(u,Le,A),Ye&&Ye.m(u,A),L(u,be,A),ne(Pe,u,A),L(u,Je,A),Ze&&Ze.m(u,A),L(u,Oe,A),ne(Ce,u,A),L(u,Ie,A),L(u,De,A),L(u,Re,A),Ve&&Ve.m(u,A),L(u,$e,A),ne(Ae,u,A),L(u,xe,A),ne(et,u,A),tt=!0},p(u,A){typeof He<"u"&&He.title&&He.hide_title!==!0&&Qe.p(u,A),ot.p(u,A),typeof He=="object"&&rt.p(u,A),u[0]?Ge?(Ge.p(u,A),A[0]&1&&C(Ge,1)):(Ge=ws(u),Ge.c(),C(Ge,1),Ge.m(r.parentNode,r)):Ge&&(it(),M(Ge,1,1,()=>{Ge=null}),st());const ut={};A[0]&1&&(ut.data=u[0]),a.$set(ut);const y={};A[0]&1&&(y.data=u[0]),d.$set(y);const b={};A[0]&1&&(b.data=u[0]),_.$set(b);const Bt={};A[0]&1&&(Bt.data=u[0]),S.$set(Bt);const cl={};A[0]&1&&(cl.data=u[0]),f.$set(cl),u[1]?qe?(qe.p(u,A),A[0]&2&&C(qe,1)):(qe=Ss(u),qe.c(),C(qe,1),qe.m(Q.parentNode,Q)):qe&&(it(),M(qe,1,1,()=>{qe=null}),st());const Zt={};A[0]&2&&(Zt.data=u[1]),W.$set(Zt),u[2]?ve?(ve.p(u,A),A[0]&4&&C(ve,1)):(ve=Ts(u),ve.c(),C(ve,1),ve.m(U.parentNode,U)):ve&&(it(),M(ve,1,1,()=>{ve=null}),st());const Jt={};A[0]&4&&(Jt.data=u[2]),I.$set(Jt),u[3]?je?(je.p(u,A),A[0]&8&&C(je,1)):(je=Cs(u),je.c(),C(je,1),je.m(P.parentNode,P)):je&&(it(),M(je,1,1,()=>{je=null}),st());const Mt={};A[0]&8&&(Mt.data=u[3]),v.$set(Mt),u[4]?Be?(Be.p(u,A),A[0]&16&&C(Be,1)):(Be=As(u),Be.c(),C(Be,1),Be.m(x.parentNode,x)):Be&&(it(),M(Be,1,1,()=>{Be=null}),st());const ql={};A[0]&16&&(ql.data=u[4]),de.$set(ql),u[5]?We?(We.p(u,A),A[0]&32&&C(We,1)):(We=Es(u),We.c(),C(We,1),We.m(ee.parentNode,ee)):We&&(it(),M(We,1,1,()=>{We=null}),st());const Ue={};A[0]&32&&(Ue.data=u[5]),he.$set(Ue);const Ut={};A[0]&32&&(Ut.data=u[5]),ke.$set(Ut);const Ht={};A[0]&32&&(Ht.data=u[5]),oe.$set(Ht),u[6]?ge?(ge.p(u,A),A[0]&64&&C(ge,1)):(ge=Ls(u),ge.c(),C(ge,1),ge.m(Te.parentNode,Te)):ge&&(it(),M(ge,1,1,()=>{ge=null}),st());const Ot={};A[0]&64&&(Ot.data=u[6]),ce.$set(Ot);const xt={};A[0]&64&&(xt.data=u[6]),me.$set(xt),u[7]?Ye?(Ye.p(u,A),A[0]&128&&C(Ye,1)):(Ye=Os(u),Ye.c(),C(Ye,1),Ye.m(be.parentNode,be)):Ye&&(it(),M(Ye,1,1,()=>{Ye=null}),st());const Rt={};A[0]&128&&(Rt.data=u[7]),Pe.$set(Rt),u[8]?Ze?(Ze.p(u,A),A[0]&256&&C(Ze,1)):(Ze=Is(u),Ze.c(),C(Ze,1),Ze.m(Oe.parentNode,Oe)):Ze&&(it(),M(Ze,1,1,()=>{Ze=null}),st());const kt={};A[0]&256&&(kt.data=u[8]),Ce.$set(kt),u[9]?Ve?(Ve.p(u,A),A[0]&512&&C(Ve,1)):(Ve=Ds(u),Ve.c(),C(Ve,1),Ve.m($e.parentNode,$e)):Ve&&(it(),M(Ve,1,1,()=>{Ve=null}),st());const $t={};A[0]&512&&($t.data=u[9]),Ae.$set($t);const wt={};A[0]&512&&(wt.data=u[9]),et.$set(wt)},i(u){tt||(C(Ge),C(a.$$.fragment,u),C(d.$$.fragment,u),C(_.$$.fragment,u),C(S.$$.fragment,u),C(f.$$.fragment,u),C(qe),C(W.$$.fragment,u),C(ve),C(I.$$.fragment,u),C(je),C(v.$$.fragment,u),C(Be),C(de.$$.fragment,u),C(We),C(he.$$.fragment,u),C(ke.$$.fragment,u),C(oe.$$.fragment,u),C(ge),C(ce.$$.fragment,u),C(me.$$.fragment,u),C(Ye),C(Pe.$$.fragment,u),C(Ze),C(Ce.$$.fragment,u),C(Ve),C(Ae.$$.fragment,u),C(et.$$.fragment,u),tt=!0)},o(u){M(Ge),M(a.$$.fragment,u),M(d.$$.fragment,u),M(_.$$.fragment,u),M(S.$$.fragment,u),M(f.$$.fragment,u),M(qe),M(W.$$.fragment,u),M(ve),M(I.$$.fragment,u),M(je),M(v.$$.fragment,u),M(Be),M(de.$$.fragment,u),M(We),M(he.$$.fragment,u),M(ke.$$.fragment,u),M(oe.$$.fragment,u),M(ge),M(ce.$$.fragment,u),M(me.$$.fragment,u),M(Ye),M(Pe.$$.fragment,u),M(Ze),M(Ce.$$.fragment,u),M(Ve),M(Ae.$$.fragment,u),M(et.$$.fragment,u),tt=!1},d(u){u&&(c(e),c(o),c(r),c(n),c(h),c(g),c(k),c(E),c(O),c(F),c(Q),c(H),c(U),c(q),c(m),c(N),c(P),c(te),c(x),c(p),c($),c(G),c(ee),c(Se),c(Z),c(Fe),c(ye),c(Ne),c(Te),c(Ee),c(ze),c(Me),c(Le),c(be),c(Je),c(Oe),c(Ie),c(De),c(Re),c($e),c(xe)),Qe&&Qe.d(u),ot.d(u),c(t),c(l),rt&&rt.d(u),c(s),Ge&&Ge.d(u),re(a,u),re(d,u),re(_,u),re(S,u),re(f,u),qe&&qe.d(u),re(W,u),ve&&ve.d(u),re(I,u),je&&je.d(u),re(v,u),Be&&Be.d(u),re(de,u),We&&We.d(u),re(he,u),re(ke,u),re(oe,u),ge&&ge.d(u),re(ce,u),re(me,u),Ye&&Ye.d(u),re(Pe,u),Ze&&Ze.d(u),re(Ce,u),Ve&&Ve.d(u),re(Ae,u),re(et,u)}}}const He={title:"Household Size"};function wn(i,e,t){let l,s;Ct(i,Bs,le=>t(52,l=le)),Ct(i,Wi,le=>t(58,s=le));let{data:o}=e,{data:r={},customFormattingSettings:a,__db:n,inputs:d}=o;gi(Wi,s="6666cd76f96956469e7be39d750cc7d9",s);let h=go(Ci(d));$s(h.subscribe(le=>d=le)),ki(So,{getCustomFormats:()=>a.customFormats||[]});const _=(le,ot)=>To(n.query,le,{query_name:ot});ko(_),l.params,eo(()=>!0);let g={initialData:void 0,initialError:void 0},S=nt`with totals as (
  select
    cast(report_date as date) as report_day,
    day_name,
    report_title,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and is_total
    and value is not null
)
select
  count(distinct report_title) as reports_loaded,
  strftime(min(report_day), '%Y-%m-%d') || ' to ' || strftime(max(report_day), '%Y-%m-%d') as date_range,
  (
    select households
    from totals
    where day_name = 'Saturday'
    order by report_day desc
    limit 1
  ) as latest_saturday_households,
  (
    select households
    from totals
    where day_name = 'Sunday'
    order by report_day desc
    limit 1
  ) as latest_sunday_households,
  (
    select avg(households)
    from totals
    where report_day between (select max(report_day) - interval 27 days from totals)
                         and (select max(report_day) from totals)
  ) as avg_4wk_households
from totals`,k=`with totals as (
  select
    cast(report_date as date) as report_day,
    day_name,
    report_title,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and is_total
    and value is not null
)
select
  count(distinct report_title) as reports_loaded,
  strftime(min(report_day), '%Y-%m-%d') || ' to ' || strftime(max(report_day), '%Y-%m-%d') as date_range,
  (
    select households
    from totals
    where day_name = 'Saturday'
    order by report_day desc
    limit 1
  ) as latest_saturday_households,
  (
    select households
    from totals
    where day_name = 'Sunday'
    order by report_day desc
    limit 1
  ) as latest_sunday_households,
  (
    select avg(households)
    from totals
    where report_day between (select max(report_day) - interval 27 days from totals)
                         and (select max(report_day) from totals)
  ) as avg_4wk_households
from totals`;r.dashboard_summary_data&&(r.dashboard_summary_data instanceof Error?g.initialError=r.dashboard_summary_data:g.initialData=r.dashboard_summary_data,r.dashboard_summary_columns&&(g.knownColumns=r.dashboard_summary_columns));let f,E=!1;const O=mt.createReactive({callback:le=>{t(0,f=le)},execFn:_},{id:"dashboard_summary",...g});O(k,{noResolve:S,...g}),globalThis[Symbol.for("dashboard_summary")]={get value(){return f}};let z={initialData:void 0,initialError:void 0},F=nt`select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day`,Q=`select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day`;r.household_size_totals_data&&(r.household_size_totals_data instanceof Error?z.initialError=r.household_size_totals_data:z.initialData=r.household_size_totals_data,r.household_size_totals_columns&&(z.knownColumns=r.household_size_totals_columns));let W,H=!1;const U=mt.createReactive({callback:le=>{t(1,W=le)},execFn:_},{id:"household_size_totals",...z});U(Q,{noResolve:F,...z}),globalThis[Symbol.for("household_size_totals")]={get value(){return W}};let I={initialData:void 0,initialError:void 0},q=nt`select
  cast(report_date as date) as report_day,
  day_name,
  sum(try_cast(metric as integer) * value) as estimated_individuals
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and not is_total
  and try_cast(metric as integer) is not null
  and value is not null
group by report_day, day_name
order by report_day`,m=`select
  cast(report_date as date) as report_day,
  day_name,
  sum(try_cast(metric as integer) * value) as estimated_individuals
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and not is_total
  and try_cast(metric as integer) is not null
  and value is not null
group by report_day, day_name
order by report_day`;r.estimated_individuals_over_time_data&&(r.estimated_individuals_over_time_data instanceof Error?I.initialError=r.estimated_individuals_over_time_data:I.initialData=r.estimated_individuals_over_time_data,r.estimated_individuals_over_time_columns&&(I.knownColumns=r.estimated_individuals_over_time_columns));let j,N=!1;const P=mt.createReactive({callback:le=>{t(2,j=le)},execFn:_},{id:"estimated_individuals_over_time",...I});P(m,{noResolve:q,...I}),globalThis[Symbol.for("estimated_individuals_over_time")]={get value(){return j}};let v={initialData:void 0,initialError:void 0},te=nt`with weekend_totals as (
  select
    cast(report_date as date) as report_day,
    day_name,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and day_name in ('Saturday', 'Sunday')
    and is_total
    and value is not null
)
select
  case
    when day_name = 'Saturday' then report_day
    else report_day - interval 1 day
  end as weekend_start,
  day_name,
  households
from weekend_totals
order by weekend_start, day_name`,x=`with weekend_totals as (
  select
    cast(report_date as date) as report_day,
    day_name,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and day_name in ('Saturday', 'Sunday')
    and is_total
    and value is not null
)
select
  case
    when day_name = 'Saturday' then report_day
    else report_day - interval 1 day
  end as weekend_start,
  day_name,
  households
from weekend_totals
order by weekend_start, day_name`;r.household_size_weekend_comparison_data&&(r.household_size_weekend_comparison_data instanceof Error?v.initialError=r.household_size_weekend_comparison_data:v.initialData=r.household_size_weekend_comparison_data,r.household_size_weekend_comparison_columns&&(v.knownColumns=r.household_size_weekend_comparison_columns));let de,p=!1;const $=mt.createReactive({callback:le=>{t(3,de=le)},execFn:_},{id:"household_size_weekend_comparison",...v});$(x,{noResolve:te,...v}),globalThis[Symbol.for("household_size_weekend_comparison")]={get value(){return de}};let fe={initialData:void 0,initialError:void 0},G=nt`select
  day_name,
  avg(value) as avg_households,
  sum(value) as total_households,
  count(*) as reports
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
group by day_name
order by day_name`,ee=`select
  day_name,
  avg(value) as avg_households,
  sum(value) as total_households,
  count(*) as reports
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
group by day_name
order by day_name`;r.household_size_by_day_data&&(r.household_size_by_day_data instanceof Error?fe.initialError=r.household_size_by_day_data:fe.initialData=r.household_size_by_day_data,r.household_size_by_day_columns&&(fe.knownColumns=r.household_size_by_day_columns));let he,Se=!1;const ke=mt.createReactive({callback:le=>{t(4,he=le)},execFn:_},{id:"household_size_by_day",...fe});ke(ee,{noResolve:G,...fe}),globalThis[Symbol.for("household_size_by_day")]={get value(){return he}};let Z={initialData:void 0,initialError:void 0},oe=nt`with bucketed as (
  select
    cast(report_date as date) as report_day,
    day_name,
    case
      when try_cast(metric as integer) between 1 and 2 then 'A: 1-2'
      when try_cast(metric as integer) between 3 and 4 then 'B: 3-4'
      when try_cast(metric as integer) between 5 and 6 then 'C: 5-6'
      when try_cast(metric as integer) >= 7 then 'D: 7+'
    end as household_bucket,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and not is_total
    and value is not null
),
daily_buckets as (
  select
    report_day,
    day_name,
    household_bucket,
    sum(households) as households
  from bucketed
  where household_bucket is not null
  group by report_day, day_name, household_bucket
),
baseline as (
  select
    d.household_bucket,
    d.report_day as baseline_day,
    d.households as baseline_households
  from daily_buckets d
  join (
    select
      household_bucket,
      min(report_day) as baseline_day
    from daily_buckets
    group by household_bucket
  ) first_day
    on d.household_bucket = first_day.household_bucket
   and d.report_day = first_day.baseline_day
)
select
  b.report_day,
  b.day_name,
  b.household_bucket,
  b.households,
  (
    select avg(prev.households)
    from daily_buckets prev
    where prev.household_bucket = b.household_bucket
      and prev.report_day between b.report_day - interval 27 days and b.report_day
  ) as rolling_4wk_households,
  100 * b.households / nullif(base.baseline_households, 0) as growth_index
from daily_buckets b
join baseline base
  on b.household_bucket = base.household_bucket
order by b.report_day, b.household_bucket`,Fe=`with bucketed as (
  select
    cast(report_date as date) as report_day,
    day_name,
    case
      when try_cast(metric as integer) between 1 and 2 then 'A: 1-2'
      when try_cast(metric as integer) between 3 and 4 then 'B: 3-4'
      when try_cast(metric as integer) between 5 and 6 then 'C: 5-6'
      when try_cast(metric as integer) >= 7 then 'D: 7+'
    end as household_bucket,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and not is_total
    and value is not null
),
daily_buckets as (
  select
    report_day,
    day_name,
    household_bucket,
    sum(households) as households
  from bucketed
  where household_bucket is not null
  group by report_day, day_name, household_bucket
),
baseline as (
  select
    d.household_bucket,
    d.report_day as baseline_day,
    d.households as baseline_households
  from daily_buckets d
  join (
    select
      household_bucket,
      min(report_day) as baseline_day
    from daily_buckets
    group by household_bucket
  ) first_day
    on d.household_bucket = first_day.household_bucket
   and d.report_day = first_day.baseline_day
)
select
  b.report_day,
  b.day_name,
  b.household_bucket,
  b.households,
  (
    select avg(prev.households)
    from daily_buckets prev
    where prev.household_bucket = b.household_bucket
      and prev.report_day between b.report_day - interval 27 days and b.report_day
  ) as rolling_4wk_households,
  100 * b.households / nullif(base.baseline_households, 0) as growth_index
from daily_buckets b
join baseline base
  on b.household_bucket = base.household_bucket
order by b.report_day, b.household_bucket`;r.household_mix_over_time_data&&(r.household_mix_over_time_data instanceof Error?Z.initialError=r.household_mix_over_time_data:Z.initialData=r.household_mix_over_time_data,r.household_mix_over_time_columns&&(Z.knownColumns=r.household_mix_over_time_columns));let ye,we=!1;const Ne=mt.createReactive({callback:le=>{t(5,ye=le)},execFn:_},{id:"household_mix_over_time",...Z});Ne(Fe,{noResolve:oe,...Z}),globalThis[Symbol.for("household_mix_over_time")]={get value(){return ye}};let Te={initialData:void 0,initialError:void 0},ce=nt`select
  report_day,
  day_name,
  households,
  rolling_4wk_households
from (with bucketed as (
  select
    cast(report_date as date) as report_day,
    day_name,
    case
      when try_cast(metric as integer) between 1 and 2 then 'A: 1-2'
      when try_cast(metric as integer) between 3 and 4 then 'B: 3-4'
      when try_cast(metric as integer) between 5 and 6 then 'C: 5-6'
      when try_cast(metric as integer) >= 7 then 'D: 7+'
    end as household_bucket,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and not is_total
    and value is not null
),
daily_buckets as (
  select
    report_day,
    day_name,
    household_bucket,
    sum(households) as households
  from bucketed
  where household_bucket is not null
  group by report_day, day_name, household_bucket
),
baseline as (
  select
    d.household_bucket,
    d.report_day as baseline_day,
    d.households as baseline_households
  from daily_buckets d
  join (
    select
      household_bucket,
      min(report_day) as baseline_day
    from daily_buckets
    group by household_bucket
  ) first_day
    on d.household_bucket = first_day.household_bucket
   and d.report_day = first_day.baseline_day
)
select
  b.report_day,
  b.day_name,
  b.household_bucket,
  b.households,
  (
    select avg(prev.households)
    from daily_buckets prev
    where prev.household_bucket = b.household_bucket
      and prev.report_day between b.report_day - interval 27 days and b.report_day
  ) as rolling_4wk_households,
  100 * b.households / nullif(base.baseline_households, 0) as growth_index
from daily_buckets b
join baseline base
  on b.household_bucket = base.household_bucket
order by b.report_day, b.household_bucket)
where household_bucket = 'D: 7+'
order by report_day`,Ee=`select
  report_day,
  day_name,
  households,
  rolling_4wk_households
from (with bucketed as (
  select
    cast(report_date as date) as report_day,
    day_name,
    case
      when try_cast(metric as integer) between 1 and 2 then 'A: 1-2'
      when try_cast(metric as integer) between 3 and 4 then 'B: 3-4'
      when try_cast(metric as integer) between 5 and 6 then 'C: 5-6'
      when try_cast(metric as integer) >= 7 then 'D: 7+'
    end as household_bucket,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and not is_total
    and value is not null
),
daily_buckets as (
  select
    report_day,
    day_name,
    household_bucket,
    sum(households) as households
  from bucketed
  where household_bucket is not null
  group by report_day, day_name, household_bucket
),
baseline as (
  select
    d.household_bucket,
    d.report_day as baseline_day,
    d.households as baseline_households
  from daily_buckets d
  join (
    select
      household_bucket,
      min(report_day) as baseline_day
    from daily_buckets
    group by household_bucket
  ) first_day
    on d.household_bucket = first_day.household_bucket
   and d.report_day = first_day.baseline_day
)
select
  b.report_day,
  b.day_name,
  b.household_bucket,
  b.households,
  (
    select avg(prev.households)
    from daily_buckets prev
    where prev.household_bucket = b.household_bucket
      and prev.report_day between b.report_day - interval 27 days and b.report_day
  ) as rolling_4wk_households,
  100 * b.households / nullif(base.baseline_households, 0) as growth_index
from daily_buckets b
join baseline base
  on b.household_bucket = base.household_bucket
order by b.report_day, b.household_bucket)
where household_bucket = 'D: 7+'
order by report_day`;r.large_households_over_time_data&&(r.large_households_over_time_data instanceof Error?Te.initialError=r.large_households_over_time_data:Te.initialData=r.large_households_over_time_data,r.large_households_over_time_columns&&(Te.knownColumns=r.large_households_over_time_columns));let me,ze=!1;const Me=mt.createReactive({callback:le=>{t(6,me=le)},execFn:_},{id:"large_households_over_time",...Te});Me(Ee,{noResolve:ce,...Te}),globalThis[Symbol.for("large_households_over_time")]={get value(){return me}};let pe={initialData:void 0,initialError:void 0},Le=nt`select
  report_day,
  day_name,
  report_title,
  households
from (select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day)
order by households desc, report_day desc
limit 10`,be=`select
  report_day,
  day_name,
  report_title,
  households
from (select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day)
order by households desc, report_day desc
limit 10`;r.top_household_days_data&&(r.top_household_days_data instanceof Error?pe.initialError=r.top_household_days_data:pe.initialData=r.top_household_days_data,r.top_household_days_columns&&(pe.knownColumns=r.top_household_days_columns));let Pe,Je=!1;const Oe=mt.createReactive({callback:le=>{t(7,Pe=le)},execFn:_},{id:"top_household_days",...pe});Oe(be,{noResolve:Le,...pe}),globalThis[Symbol.for("top_household_days")]={get value(){return Pe}};let Ce={initialData:void 0,initialError:void 0},Ie=nt`select
  report_day,
  day_name,
  households as large_households_7_plus
from (select
  report_day,
  day_name,
  households,
  rolling_4wk_households
from (with bucketed as (
  select
    cast(report_date as date) as report_day,
    day_name,
    case
      when try_cast(metric as integer) between 1 and 2 then 'A: 1-2'
      when try_cast(metric as integer) between 3 and 4 then 'B: 3-4'
      when try_cast(metric as integer) between 5 and 6 then 'C: 5-6'
      when try_cast(metric as integer) >= 7 then 'D: 7+'
    end as household_bucket,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and not is_total
    and value is not null
),
daily_buckets as (
  select
    report_day,
    day_name,
    household_bucket,
    sum(households) as households
  from bucketed
  where household_bucket is not null
  group by report_day, day_name, household_bucket
),
baseline as (
  select
    d.household_bucket,
    d.report_day as baseline_day,
    d.households as baseline_households
  from daily_buckets d
  join (
    select
      household_bucket,
      min(report_day) as baseline_day
    from daily_buckets
    group by household_bucket
  ) first_day
    on d.household_bucket = first_day.household_bucket
   and d.report_day = first_day.baseline_day
)
select
  b.report_day,
  b.day_name,
  b.household_bucket,
  b.households,
  (
    select avg(prev.households)
    from daily_buckets prev
    where prev.household_bucket = b.household_bucket
      and prev.report_day between b.report_day - interval 27 days and b.report_day
  ) as rolling_4wk_households,
  100 * b.households / nullif(base.baseline_households, 0) as growth_index
from daily_buckets b
join baseline base
  on b.household_bucket = base.household_bucket
order by b.report_day, b.household_bucket)
where household_bucket = 'D: 7+'
order by report_day)
order by large_households_7_plus desc, report_day desc
limit 10`,De=`select
  report_day,
  day_name,
  households as large_households_7_plus
from (select
  report_day,
  day_name,
  households,
  rolling_4wk_households
from (with bucketed as (
  select
    cast(report_date as date) as report_day,
    day_name,
    case
      when try_cast(metric as integer) between 1 and 2 then 'A: 1-2'
      when try_cast(metric as integer) between 3 and 4 then 'B: 3-4'
      when try_cast(metric as integer) between 5 and 6 then 'C: 5-6'
      when try_cast(metric as integer) >= 7 then 'D: 7+'
    end as household_bucket,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and not is_total
    and value is not null
),
daily_buckets as (
  select
    report_day,
    day_name,
    household_bucket,
    sum(households) as households
  from bucketed
  where household_bucket is not null
  group by report_day, day_name, household_bucket
),
baseline as (
  select
    d.household_bucket,
    d.report_day as baseline_day,
    d.households as baseline_households
  from daily_buckets d
  join (
    select
      household_bucket,
      min(report_day) as baseline_day
    from daily_buckets
    group by household_bucket
  ) first_day
    on d.household_bucket = first_day.household_bucket
   and d.report_day = first_day.baseline_day
)
select
  b.report_day,
  b.day_name,
  b.household_bucket,
  b.households,
  (
    select avg(prev.households)
    from daily_buckets prev
    where prev.household_bucket = b.household_bucket
      and prev.report_day between b.report_day - interval 27 days and b.report_day
  ) as rolling_4wk_households,
  100 * b.households / nullif(base.baseline_households, 0) as growth_index
from daily_buckets b
join baseline base
  on b.household_bucket = base.household_bucket
order by b.report_day, b.household_bucket)
where household_bucket = 'D: 7+'
order by report_day)
order by large_households_7_plus desc, report_day desc
limit 10`;r.top_large_household_days_data&&(r.top_large_household_days_data instanceof Error?Ce.initialError=r.top_large_household_days_data:Ce.initialData=r.top_large_household_days_data,r.top_large_household_days_columns&&(Ce.knownColumns=r.top_large_household_days_columns));let R,Re=!1;const $e=mt.createReactive({callback:le=>{t(8,R=le)},execFn:_},{id:"top_large_household_days",...Ce});$e(De,{noResolve:Ie,...Ce}),globalThis[Symbol.for("top_large_household_days")]={get value(){return R}};let Ae={initialData:void 0,initialError:void 0},xe=nt`select
  report_date,
  day_name,
  section_title,
  metric as household_size,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and not is_total
  and value is not null
order by report_date, section_title, household_size`,et=`select
  report_date,
  day_name,
  section_title,
  metric as household_size,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and not is_total
  and value is not null
order by report_date, section_title, household_size`;r.household_size_distribution_data&&(r.household_size_distribution_data instanceof Error?Ae.initialError=r.household_size_distribution_data:Ae.initialData=r.household_size_distribution_data,r.household_size_distribution_columns&&(Ae.knownColumns=r.household_size_distribution_columns));let tt,Qe=!1;const D=mt.createReactive({callback:le=>{t(9,tt=le)},execFn:_},{id:"household_size_distribution",...Ae});return D(et,{noResolve:xe,...Ae}),globalThis[Symbol.for("household_size_distribution")]={get value(){return tt}},i.$$set=le=>{"data"in le&&t(10,o=le.data)},i.$$.update=()=>{i.$$.dirty[0]&1024&&t(11,{data:r={},customFormattingSettings:a,__db:n}=o,r),i.$$.dirty[0]&2048&&wo.set(Object.keys(r).length>0),i.$$.dirty[1]&2097152&&l.params,i.$$.dirty[0]&61440&&(S||!E?S||(O(k,{noResolve:S,...g}),t(15,E=!0)):O(k,{noResolve:S})),i.$$.dirty[0]&983040&&(F||!H?F||(U(Q,{noResolve:F,...z}),t(19,H=!0)):U(Q,{noResolve:F})),i.$$.dirty[0]&15728640&&(q||!N?q||(P(m,{noResolve:q,...I}),t(23,N=!0)):P(m,{noResolve:q})),i.$$.dirty[0]&251658240&&(te||!p?te||($(x,{noResolve:te,...v}),t(27,p=!0)):$(x,{noResolve:te})),i.$$.dirty[0]&1879048192|i.$$.dirty[1]&1&&(G||!Se?G||(ke(ee,{noResolve:G,...fe}),t(31,Se=!0)):ke(ee,{noResolve:G})),i.$$.dirty[1]&30&&(oe||!we?oe||(Ne(Fe,{noResolve:oe,...Z}),t(35,we=!0)):Ne(Fe,{noResolve:oe})),i.$$.dirty[1]&480&&(ce||!ze?ce||(Me(Ee,{noResolve:ce,...Te}),t(39,ze=!0)):Me(Ee,{noResolve:ce})),i.$$.dirty[1]&7680&&(Le||!Je?Le||(Oe(be,{noResolve:Le,...pe}),t(43,Je=!0)):Oe(be,{noResolve:Le})),i.$$.dirty[1]&122880&&(Ie||!Re?Ie||($e(De,{noResolve:Ie,...Ce}),t(47,Re=!0)):$e(De,{noResolve:Ie})),i.$$.dirty[1]&1966080&&(xe||!Qe?xe||(D(et,{noResolve:xe,...Ae}),t(51,Qe=!0)):D(et,{noResolve:xe}))},t(13,S=nt`with totals as (
  select
    cast(report_date as date) as report_day,
    day_name,
    report_title,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and is_total
    and value is not null
)
select
  count(distinct report_title) as reports_loaded,
  strftime(min(report_day), '%Y-%m-%d') || ' to ' || strftime(max(report_day), '%Y-%m-%d') as date_range,
  (
    select households
    from totals
    where day_name = 'Saturday'
    order by report_day desc
    limit 1
  ) as latest_saturday_households,
  (
    select households
    from totals
    where day_name = 'Sunday'
    order by report_day desc
    limit 1
  ) as latest_sunday_households,
  (
    select avg(households)
    from totals
    where report_day between (select max(report_day) - interval 27 days from totals)
                         and (select max(report_day) from totals)
  ) as avg_4wk_households
from totals`),t(14,k=`with totals as (
  select
    cast(report_date as date) as report_day,
    day_name,
    report_title,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and is_total
    and value is not null
)
select
  count(distinct report_title) as reports_loaded,
  strftime(min(report_day), '%Y-%m-%d') || ' to ' || strftime(max(report_day), '%Y-%m-%d') as date_range,
  (
    select households
    from totals
    where day_name = 'Saturday'
    order by report_day desc
    limit 1
  ) as latest_saturday_households,
  (
    select households
    from totals
    where day_name = 'Sunday'
    order by report_day desc
    limit 1
  ) as latest_sunday_households,
  (
    select avg(households)
    from totals
    where report_day between (select max(report_day) - interval 27 days from totals)
                         and (select max(report_day) from totals)
  ) as avg_4wk_households
from totals`),t(17,F=nt`select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day`),t(18,Q=`select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day`),t(21,q=nt`select
  cast(report_date as date) as report_day,
  day_name,
  sum(try_cast(metric as integer) * value) as estimated_individuals
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and not is_total
  and try_cast(metric as integer) is not null
  and value is not null
group by report_day, day_name
order by report_day`),t(22,m=`select
  cast(report_date as date) as report_day,
  day_name,
  sum(try_cast(metric as integer) * value) as estimated_individuals
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and not is_total
  and try_cast(metric as integer) is not null
  and value is not null
group by report_day, day_name
order by report_day`),t(25,te=nt`with weekend_totals as (
  select
    cast(report_date as date) as report_day,
    day_name,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and day_name in ('Saturday', 'Sunday')
    and is_total
    and value is not null
)
select
  case
    when day_name = 'Saturday' then report_day
    else report_day - interval 1 day
  end as weekend_start,
  day_name,
  households
from weekend_totals
order by weekend_start, day_name`),t(26,x=`with weekend_totals as (
  select
    cast(report_date as date) as report_day,
    day_name,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and day_name in ('Saturday', 'Sunday')
    and is_total
    and value is not null
)
select
  case
    when day_name = 'Saturday' then report_day
    else report_day - interval 1 day
  end as weekend_start,
  day_name,
  households
from weekend_totals
order by weekend_start, day_name`),t(29,G=nt`select
  day_name,
  avg(value) as avg_households,
  sum(value) as total_households,
  count(*) as reports
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
group by day_name
order by day_name`),t(30,ee=`select
  day_name,
  avg(value) as avg_households,
  sum(value) as total_households,
  count(*) as reports
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
group by day_name
order by day_name`),t(33,oe=nt`with bucketed as (
  select
    cast(report_date as date) as report_day,
    day_name,
    case
      when try_cast(metric as integer) between 1 and 2 then 'A: 1-2'
      when try_cast(metric as integer) between 3 and 4 then 'B: 3-4'
      when try_cast(metric as integer) between 5 and 6 then 'C: 5-6'
      when try_cast(metric as integer) >= 7 then 'D: 7+'
    end as household_bucket,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and not is_total
    and value is not null
),
daily_buckets as (
  select
    report_day,
    day_name,
    household_bucket,
    sum(households) as households
  from bucketed
  where household_bucket is not null
  group by report_day, day_name, household_bucket
),
baseline as (
  select
    d.household_bucket,
    d.report_day as baseline_day,
    d.households as baseline_households
  from daily_buckets d
  join (
    select
      household_bucket,
      min(report_day) as baseline_day
    from daily_buckets
    group by household_bucket
  ) first_day
    on d.household_bucket = first_day.household_bucket
   and d.report_day = first_day.baseline_day
)
select
  b.report_day,
  b.day_name,
  b.household_bucket,
  b.households,
  (
    select avg(prev.households)
    from daily_buckets prev
    where prev.household_bucket = b.household_bucket
      and prev.report_day between b.report_day - interval 27 days and b.report_day
  ) as rolling_4wk_households,
  100 * b.households / nullif(base.baseline_households, 0) as growth_index
from daily_buckets b
join baseline base
  on b.household_bucket = base.household_bucket
order by b.report_day, b.household_bucket`),t(34,Fe=`with bucketed as (
  select
    cast(report_date as date) as report_day,
    day_name,
    case
      when try_cast(metric as integer) between 1 and 2 then 'A: 1-2'
      when try_cast(metric as integer) between 3 and 4 then 'B: 3-4'
      when try_cast(metric as integer) between 5 and 6 then 'C: 5-6'
      when try_cast(metric as integer) >= 7 then 'D: 7+'
    end as household_bucket,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and not is_total
    and value is not null
),
daily_buckets as (
  select
    report_day,
    day_name,
    household_bucket,
    sum(households) as households
  from bucketed
  where household_bucket is not null
  group by report_day, day_name, household_bucket
),
baseline as (
  select
    d.household_bucket,
    d.report_day as baseline_day,
    d.households as baseline_households
  from daily_buckets d
  join (
    select
      household_bucket,
      min(report_day) as baseline_day
    from daily_buckets
    group by household_bucket
  ) first_day
    on d.household_bucket = first_day.household_bucket
   and d.report_day = first_day.baseline_day
)
select
  b.report_day,
  b.day_name,
  b.household_bucket,
  b.households,
  (
    select avg(prev.households)
    from daily_buckets prev
    where prev.household_bucket = b.household_bucket
      and prev.report_day between b.report_day - interval 27 days and b.report_day
  ) as rolling_4wk_households,
  100 * b.households / nullif(base.baseline_households, 0) as growth_index
from daily_buckets b
join baseline base
  on b.household_bucket = base.household_bucket
order by b.report_day, b.household_bucket`),t(37,ce=nt`select
  report_day,
  day_name,
  households,
  rolling_4wk_households
from (with bucketed as (
  select
    cast(report_date as date) as report_day,
    day_name,
    case
      when try_cast(metric as integer) between 1 and 2 then 'A: 1-2'
      when try_cast(metric as integer) between 3 and 4 then 'B: 3-4'
      when try_cast(metric as integer) between 5 and 6 then 'C: 5-6'
      when try_cast(metric as integer) >= 7 then 'D: 7+'
    end as household_bucket,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and not is_total
    and value is not null
),
daily_buckets as (
  select
    report_day,
    day_name,
    household_bucket,
    sum(households) as households
  from bucketed
  where household_bucket is not null
  group by report_day, day_name, household_bucket
),
baseline as (
  select
    d.household_bucket,
    d.report_day as baseline_day,
    d.households as baseline_households
  from daily_buckets d
  join (
    select
      household_bucket,
      min(report_day) as baseline_day
    from daily_buckets
    group by household_bucket
  ) first_day
    on d.household_bucket = first_day.household_bucket
   and d.report_day = first_day.baseline_day
)
select
  b.report_day,
  b.day_name,
  b.household_bucket,
  b.households,
  (
    select avg(prev.households)
    from daily_buckets prev
    where prev.household_bucket = b.household_bucket
      and prev.report_day between b.report_day - interval 27 days and b.report_day
  ) as rolling_4wk_households,
  100 * b.households / nullif(base.baseline_households, 0) as growth_index
from daily_buckets b
join baseline base
  on b.household_bucket = base.household_bucket
order by b.report_day, b.household_bucket)
where household_bucket = 'D: 7+'
order by report_day`),t(38,Ee=`select
  report_day,
  day_name,
  households,
  rolling_4wk_households
from (with bucketed as (
  select
    cast(report_date as date) as report_day,
    day_name,
    case
      when try_cast(metric as integer) between 1 and 2 then 'A: 1-2'
      when try_cast(metric as integer) between 3 and 4 then 'B: 3-4'
      when try_cast(metric as integer) between 5 and 6 then 'C: 5-6'
      when try_cast(metric as integer) >= 7 then 'D: 7+'
    end as household_bucket,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and not is_total
    and value is not null
),
daily_buckets as (
  select
    report_day,
    day_name,
    household_bucket,
    sum(households) as households
  from bucketed
  where household_bucket is not null
  group by report_day, day_name, household_bucket
),
baseline as (
  select
    d.household_bucket,
    d.report_day as baseline_day,
    d.households as baseline_households
  from daily_buckets d
  join (
    select
      household_bucket,
      min(report_day) as baseline_day
    from daily_buckets
    group by household_bucket
  ) first_day
    on d.household_bucket = first_day.household_bucket
   and d.report_day = first_day.baseline_day
)
select
  b.report_day,
  b.day_name,
  b.household_bucket,
  b.households,
  (
    select avg(prev.households)
    from daily_buckets prev
    where prev.household_bucket = b.household_bucket
      and prev.report_day between b.report_day - interval 27 days and b.report_day
  ) as rolling_4wk_households,
  100 * b.households / nullif(base.baseline_households, 0) as growth_index
from daily_buckets b
join baseline base
  on b.household_bucket = base.household_bucket
order by b.report_day, b.household_bucket)
where household_bucket = 'D: 7+'
order by report_day`),t(41,Le=nt`select
  report_day,
  day_name,
  report_title,
  households
from (select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day)
order by households desc, report_day desc
limit 10`),t(42,be=`select
  report_day,
  day_name,
  report_title,
  households
from (select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day)
order by households desc, report_day desc
limit 10`),t(45,Ie=nt`select
  report_day,
  day_name,
  households as large_households_7_plus
from (select
  report_day,
  day_name,
  households,
  rolling_4wk_households
from (with bucketed as (
  select
    cast(report_date as date) as report_day,
    day_name,
    case
      when try_cast(metric as integer) between 1 and 2 then 'A: 1-2'
      when try_cast(metric as integer) between 3 and 4 then 'B: 3-4'
      when try_cast(metric as integer) between 5 and 6 then 'C: 5-6'
      when try_cast(metric as integer) >= 7 then 'D: 7+'
    end as household_bucket,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and not is_total
    and value is not null
),
daily_buckets as (
  select
    report_day,
    day_name,
    household_bucket,
    sum(households) as households
  from bucketed
  where household_bucket is not null
  group by report_day, day_name, household_bucket
),
baseline as (
  select
    d.household_bucket,
    d.report_day as baseline_day,
    d.households as baseline_households
  from daily_buckets d
  join (
    select
      household_bucket,
      min(report_day) as baseline_day
    from daily_buckets
    group by household_bucket
  ) first_day
    on d.household_bucket = first_day.household_bucket
   and d.report_day = first_day.baseline_day
)
select
  b.report_day,
  b.day_name,
  b.household_bucket,
  b.households,
  (
    select avg(prev.households)
    from daily_buckets prev
    where prev.household_bucket = b.household_bucket
      and prev.report_day between b.report_day - interval 27 days and b.report_day
  ) as rolling_4wk_households,
  100 * b.households / nullif(base.baseline_households, 0) as growth_index
from daily_buckets b
join baseline base
  on b.household_bucket = base.household_bucket
order by b.report_day, b.household_bucket)
where household_bucket = 'D: 7+'
order by report_day)
order by large_households_7_plus desc, report_day desc
limit 10`),t(46,De=`select
  report_day,
  day_name,
  households as large_households_7_plus
from (select
  report_day,
  day_name,
  households,
  rolling_4wk_households
from (with bucketed as (
  select
    cast(report_date as date) as report_day,
    day_name,
    case
      when try_cast(metric as integer) between 1 and 2 then 'A: 1-2'
      when try_cast(metric as integer) between 3 and 4 then 'B: 3-4'
      when try_cast(metric as integer) between 5 and 6 then 'C: 5-6'
      when try_cast(metric as integer) >= 7 then 'D: 7+'
    end as household_bucket,
    value as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and not is_total
    and value is not null
),
daily_buckets as (
  select
    report_day,
    day_name,
    household_bucket,
    sum(households) as households
  from bucketed
  where household_bucket is not null
  group by report_day, day_name, household_bucket
),
baseline as (
  select
    d.household_bucket,
    d.report_day as baseline_day,
    d.households as baseline_households
  from daily_buckets d
  join (
    select
      household_bucket,
      min(report_day) as baseline_day
    from daily_buckets
    group by household_bucket
  ) first_day
    on d.household_bucket = first_day.household_bucket
   and d.report_day = first_day.baseline_day
)
select
  b.report_day,
  b.day_name,
  b.household_bucket,
  b.households,
  (
    select avg(prev.households)
    from daily_buckets prev
    where prev.household_bucket = b.household_bucket
      and prev.report_day between b.report_day - interval 27 days and b.report_day
  ) as rolling_4wk_households,
  100 * b.households / nullif(base.baseline_households, 0) as growth_index
from daily_buckets b
join baseline base
  on b.household_bucket = base.household_bucket
order by b.report_day, b.household_bucket)
where household_bucket = 'D: 7+'
order by report_day)
order by large_households_7_plus desc, report_day desc
limit 10`),t(49,xe=nt`select
  report_date,
  day_name,
  section_title,
  metric as household_size,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and not is_total
  and value is not null
order by report_date, section_title, household_size`),t(50,et=`select
  report_date,
  day_name,
  section_title,
  metric as household_size,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and not is_total
  and value is not null
order by report_date, section_title, household_size`),[f,W,j,de,he,ye,me,Pe,R,tt,o,r,g,S,k,E,z,F,Q,H,I,q,m,N,v,te,x,p,fe,G,ee,Se,Z,oe,Fe,we,Te,ce,Ee,ze,pe,Le,be,Je,Ce,Ie,De,Re,Ae,xe,et,Qe,l]}class On extends _t{constructor(e){super(),ct(this,e,wn,kn,ht,{data:10},null,[-1,-1,-1])}}export{On as component};
