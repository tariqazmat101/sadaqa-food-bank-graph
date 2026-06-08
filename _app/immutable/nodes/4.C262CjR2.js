import{s as Ye,v as be,d as _,b as k,i as D,e as Q,h as X,j as le,a7 as pt,m as K,a8 as xt,C as lt,a9 as Mi,p as Mt,l as Ve,N as v,k as x,n as $,w as He,aa as dl,x as Re,y as Ne,z as bi,ab as Nl,ac as Fn,r as Ge,ad as Pn,ae as zn,q as ot,t as xe,J as kt,af as hl,D as Bn,ag as qn,a1 as hi,A as Rt,E as Nt,a2 as Fl,ah as Un,a3 as ci,a4 as cl,I as vn,a0 as ml,c as Ni,u as Fi,g as Pi,a as zi,ai as wn,aj as Hn,ak as Gn,B as jn}from"../chunks/scheduler.DyOoecxJ.js";import{S as Xe,i as Ke,d as ge,t as H,f as Ct,j as bl,a as F,m as ke,b as we,e as Se,g as Ue,c as ve,k as Wn}from"../chunks/index.DRJ8jfE2.js";import{g as _t,h as wt,Y as gl,e as Tt,Z as Sn,_ as Ri,$ as Vn,a0 as Je,P as Pl,a1 as zl,a2 as Yn,a3 as mi,a4 as Xn,a5 as Kn,a6 as kl,a7 as wl,a8 as Cn,a9 as Qn,f as Zn,aa as Jn,ab as It,ac as pn,ad as xn,ae as ul,af as Bl,ag as ql,V as Me,ah as Ul,ai as $n,aj as ft,ak as St,al as Di,am as es,an as Sl,ao as Cl,ap as Tn,aq as ts,ar as mt,O as is,S as ls,as as ns,at as ss,D as rs,au as os,av as as,aw as us,ax as vl,ay as Hl,az as fs}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.De3WS1Vi.js";import{w as _l}from"../chunks/entry.B4rVjSNP.js";import{h as it,p as ds}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as En}from"../chunks/stores.ncubmPXk.js";function Gl(l){return t=>t.map(i=>{var n;const s={},r=Object.keys(i);for(const o of r){const a=(n=l[o])!=null?n:o;s[a]=i[o]}return s})}function hs(l,e){if(l.length===0||e.length===0)return{};const t=Object.keys(l[0]),i=Object.keys(e[0]),n={};for(const s of t)i.includes(s)&&(n[s]=s);return n}function cs(l,e,t){for(const i in t){const n=t[i];if(l[n]!==e[i])return!1}return!0}function ms(l,e){return i=>{if(!l.length)return i;const n=hs(i,l),s=Object.keys(l[0]);return i.flatMap(o=>{const a=l.filter(d=>cs(o,d,n));if(a.length)return a.map(d=>({...o,...d}));const u=Object.fromEntries(s.filter(d=>o[d]==null).map(d=>[d,void 0]));return{...o,...u}})}}function jl(l){return t=>{const i=t.map(n=>({...n}));for(const n in l){const s=l[n],r=typeof s=="function"?s(i):s,o=r!=null&&r[Symbol.iterator]&&typeof r!="string"?r:t.map(()=>r);let a=-1;for(const u of i)u[n]=o[++a]}return i}}function _s(l){return t=>{const i=bs(l),n=[];for(const s in i){const r=i[s];let o;typeof r=="function"?o=r(t):Array.isArray(r)?o=r:o=Array.from(new Set(t.map(a=>a[s]))),n.push(o.map(a=>({[s]:a})))}return ys(n)}}function ys(l){function e(i,n,s){if(!s.length&&n!=null){i.push(n);return}const r=s[0],o=s.slice(1);for(const a of r)e(i,{...n,...a},o)}const t=[];return e(t,null,l),t}function bs(l){if(Array.isArray(l)){const e={};for(const t of l)e[t]=t;return e}else if(typeof l=="object")return l;return{[l]:l}}function An(l){return t=>{const i=[];for(const n of t){const s={...n};for(const r in l)s[r]==null&&(s[r]=l[r]);i.push(s)}return i}}function Wl(l,e){return i=>{const n=_s(l)(i),s=ms(i)(n);return e?An(e)(s):s}}function Vl(l,e,t){return l==null||e==null?void 0:e===0&&l===0?0:!t&&e===0?void 0:l/e}function Yl(l,e,t){const i=typeof l=="function"?l:o=>o[l],n=o=>o[e],{predicate:s,allowDivideByZero:r}={};return s==null?(o,a,u)=>{const d=n(o),h=i(o,a,u);return Vl(h,d,r)}:(o,a,u)=>{if(!s(o,a,u))return;const d=n(o),h=i(o,a,u);return Vl(h,d,r)}}function gs(l){let e,t,i;return{c(){e=K("span"),t=xt("svg"),i=xt("path"),this.h()},l(n){e=X(n,"SPAN",{"aria-expanded":!0,class:!0});var s=le(e);t=pt(s,"svg",{viewBox:!0,width:!0,height:!0,class:!0});var r=le(t);i=pt(r,"path",{fill:!0,"fill-rule":!0,d:!0}),le(i).forEach(_),r.forEach(_),s.forEach(_),this.h()},h(){k(i,"fill",l[3]),k(i,"fill-rule","evenodd"),k(i,"d","M6.22 3.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 010-1.06z"),k(t,"viewBox","0 0 16 16"),k(t,"width",l[1]),k(t,"height",l[1]),k(t,"class","svelte-c6mrxw"),k(e,"aria-expanded",l[0]),k(e,"class","svelte-c6mrxw")},m(n,s){D(n,e,s),Q(e,t),Q(t,i)},p(n,[s]){s&8&&k(i,"fill",n[3]),s&2&&k(t,"width",n[1]),s&2&&k(t,"height",n[1]),s&1&&k(e,"aria-expanded",n[0])},i:be,o:be,d(n){n&&_(e)}}}function ks(l,e,t){let i,n,s=be,r=()=>(s(),s=lt(i,h=>t(3,n=h)),i);l.$$.on_destroy.push(()=>s());const{resolveColor:o}=_t();let{toggled:a=!1}=e,{color:u="base-content"}=e,{size:d=10}=e;return l.$$set=h=>{"toggled"in h&&t(0,a=h.toggled),"color"in h&&t(4,u=h.color),"size"in h&&t(1,d=h.size)},l.$$.update=()=>{l.$$.dirty&16&&r(t(2,i=o(u)))},[a,d,i,n,u]}class On extends Xe{constructor(e){super(),Ke(this,e,ks,gs,Ye,{toggled:0,color:4,size:1})}}function Xl(l,e,t){const i=l.slice();return i[12]=e[t],i[14]=t,i}function Kl(l,e,t){const i=l.slice();return i[15]=e[t],i[17]=t,i}function Ql(l,e,t){const i=l.slice();return i[15]=e[t],i}function Zl(l,e,t){const i=l.slice();return i[15]=e[t],i}function Jl(l){let e,t=l[15].id+"",i,n,s,r;return{c(){e=K("th"),i=Ne(t),this.h()},l(o){e=X(o,"TH",{class:!0,style:!0,evidencetype:!0,evidencetypefidelity:!0});var a=le(e);i=Re(a,t),a.forEach(_),this.h()},h(){var o,a;k(e,"class",n=dl(l[15].type)+" svelte-nkkkq7"),v(e,"width",l[6]+"%"),k(e,"evidencetype",s=((o=l[15].evidenceColumnType)==null?void 0:o.evidenceType)||"unavailable"),k(e,"evidencetypefidelity",r=((a=l[15].evidenceColumnType)==null?void 0:a.typeFidelity)||"unavailable")},m(o,a){D(o,e,a),Q(e,i)},p(o,a){var u,d;a&8&&t!==(t=o[15].id+"")&&He(i,t),a&8&&n!==(n=dl(o[15].type)+" svelte-nkkkq7")&&k(e,"class",n),a&64&&v(e,"width",o[6]+"%"),a&8&&s!==(s=((u=o[15].evidenceColumnType)==null?void 0:u.evidenceType)||"unavailable")&&k(e,"evidencetype",s),a&8&&r!==(r=((d=o[15].evidenceColumnType)==null?void 0:d.typeFidelity)||"unavailable")&&k(e,"evidencetypefidelity",r)},d(o){o&&_(e)}}}function pl(l){let e,t=l[15].type+"",i,n,s,r;return{c(){e=K("th"),i=Ne(t),this.h()},l(o){e=X(o,"TH",{class:!0,style:!0,evidencetype:!0,evidencetypefidelity:!0});var a=le(e);i=Re(a,t),a.forEach(_),this.h()},h(){var o,a;k(e,"class",n=l[15].type+" type-indicator svelte-nkkkq7"),v(e,"width",l[6]+"%"),k(e,"evidencetype",s=((o=l[15].evidenceColumnType)==null?void 0:o.evidenceType)||"unavailable"),k(e,"evidencetypefidelity",r=((a=l[15].evidenceColumnType)==null?void 0:a.typeFidelity)||"unavailable")},m(o,a){D(o,e,a),Q(e,i)},p(o,a){var u,d;a&8&&t!==(t=o[15].type+"")&&He(i,t),a&8&&n!==(n=o[15].type+" type-indicator svelte-nkkkq7")&&k(e,"class",n),a&64&&v(e,"width",o[6]+"%"),a&8&&s!==(s=((u=o[15].evidenceColumnType)==null?void 0:u.evidenceType)||"unavailable")&&k(e,"evidencetype",s),a&8&&r!==(r=((d=o[15].evidenceColumnType)==null?void 0:d.typeFidelity)||"unavailable")&&k(e,"evidencetypefidelity",r)},d(o){o&&_(e)}}}function ws(l){let e=(l[2]+l[14]+1).toLocaleString()+"",t;return{c(){t=Ne(e)},l(i){t=Re(i,e)},m(i,n){D(i,t,n)},p(i,n){n&4&&e!==(e=(i[2]+i[14]+1).toLocaleString()+"")&&He(t,e)},d(i){i&&_(t)}}}function Ss(l){let e=(l[2]+l[14]+1).toLocaleString()+"",t;return{c(){t=Ne(e)},l(i){t=Re(i,e)},m(i,n){D(i,t,n)},p(i,n){n&4&&e!==(e=(i[2]+i[14]+1).toLocaleString()+"")&&He(t,e)},d(i){i&&_(t)}}}function Cs(l){let e,t=(l[12][l[15].id]||"Ø")+"",i;return{c(){e=K("td"),i=Ne(t),this.h()},l(n){e=X(n,"TD",{class:!0,style:!0});var s=le(e);i=Re(s,t),s.forEach(_),this.h()},h(){k(e,"class","other svelte-nkkkq7"),v(e,"width",l[6]+"%")},m(n,s){D(n,e,s),Q(e,i)},p(n,s){s&40&&t!==(t=(n[12][n[15].id]||"Ø")+"")&&He(i,t),s&64&&v(e,"width",n[6]+"%")},d(n){n&&_(e)}}}function Ts(l){let e,t,i=(l[12][l[15].id]??"Ø")+"",n,s;return{c(){e=K("td"),t=K("div"),n=Ne(i),this.h()},l(r){e=X(r,"TD",{class:!0,style:!0,title:!0});var o=le(e);t=X(o,"DIV",{class:!0});var a=le(t);n=Re(a,i),a.forEach(_),o.forEach(_),this.h()},h(){k(t,"class","svelte-nkkkq7"),k(e,"class","boolean svelte-nkkkq7"),v(e,"width",l[6]+"%"),k(e,"title",s=l[12][l[15].id])},m(r,o){D(r,e,o),Q(e,t),Q(t,n)},p(r,o){o&40&&i!==(i=(r[12][r[15].id]??"Ø")+"")&&He(n,i),o&64&&v(e,"width",r[6]+"%"),o&40&&s!==(s=r[12][r[15].id])&&k(e,"title",s)},d(r){r&&_(e)}}}function Es(l){let e,t,i=(l[12][l[15].id]||"Ø")+"",n,s;return{c(){e=K("td"),t=K("div"),n=Ne(i),this.h()},l(r){e=X(r,"TD",{class:!0,style:!0,title:!0});var o=le(e);t=X(o,"DIV",{class:!0});var a=le(t);n=Re(a,i),a.forEach(_),o.forEach(_),this.h()},h(){k(t,"class","svelte-nkkkq7"),k(e,"class","string svelte-nkkkq7"),v(e,"width",l[6]+"%"),k(e,"title",s=l[12][l[15].id])},m(r,o){D(r,e,o),Q(e,t),Q(t,n)},p(r,o){o&40&&i!==(i=(r[12][r[15].id]||"Ø")+"")&&He(n,i),o&64&&v(e,"width",r[6]+"%"),o&40&&s!==(s=r[12][r[15].id])&&k(e,"title",s)},d(r){r&&_(e)}}}function As(l){let e,t,i=Je(l[12][l[15].id],l[3][l[17]].format,l[3][l[17]].columnUnitSummary)+"",n,s;return{c(){e=K("td"),t=K("div"),n=Ne(i),this.h()},l(r){e=X(r,"TD",{class:!0,style:!0,title:!0});var o=le(e);t=X(o,"DIV",{class:!0});var a=le(t);n=Re(a,i),a.forEach(_),o.forEach(_),this.h()},h(){k(t,"class","svelte-nkkkq7"),k(e,"class","string svelte-nkkkq7"),v(e,"width",l[6]+"%"),k(e,"title",s=Je(l[12][l[15].id],l[3][l[17]].format,l[3][l[17]].columnUnitSummary))},m(r,o){D(r,e,o),Q(e,t),Q(t,n)},p(r,o){o&40&&i!==(i=Je(r[12][r[15].id],r[3][r[17]].format,r[3][r[17]].columnUnitSummary)+"")&&He(n,i),o&64&&v(e,"width",r[6]+"%"),o&40&&s!==(s=Je(r[12][r[15].id],r[3][r[17]].format,r[3][r[17]].columnUnitSummary))&&k(e,"title",s)},d(r){r&&_(e)}}}function Os(l){let e,t=Je(l[12][l[15].id],l[3][l[17]].format,l[3][l[17]].columnUnitSummary)+"",i;return{c(){e=K("td"),i=Ne(t),this.h()},l(n){e=X(n,"TD",{class:!0,style:!0});var s=le(e);i=Re(s,t),s.forEach(_),this.h()},h(){k(e,"class","number svelte-nkkkq7"),v(e,"width",l[6]+"%")},m(n,s){D(n,e,s),Q(e,i)},p(n,s){s&40&&t!==(t=Je(n[12][n[15].id],n[3][n[17]].format,n[3][n[17]].columnUnitSummary)+"")&&He(i,t),s&64&&v(e,"width",n[6]+"%")},d(n){n&&_(e)}}}function Ls(l){let e,t="Ø",i,n;return{c(){e=K("td"),i=Ne(t),this.h()},l(s){e=X(s,"TD",{class:!0,style:!0});var r=le(e);i=Re(r,t),r.forEach(_),this.h()},h(){k(e,"class",n="null "+l[3][l[17]].type+" svelte-nkkkq7"),v(e,"width",l[6]+"%")},m(s,r){D(s,e,r),Q(e,i)},p(s,r){r&8&&n!==(n="null "+s[3][s[17]].type+" svelte-nkkkq7")&&k(e,"class",n),r&64&&v(e,"width",s[6]+"%")},d(s){s&&_(e)}}}function xl(l){let e;function t(s,r){return s[12][s[15].id]==null?Ls:s[3][s[17]].type==="number"?Os:s[3][s[17]].type==="date"?As:s[3][s[17]].type==="string"?Es:s[3][s[17]].type==="boolean"?Ts:Cs}let i=t(l),n=i(l);return{c(){n.c(),e=Ge()},l(s){n.l(s),e=Ge()},m(s,r){n.m(s,r),D(s,e,r)},p(s,r){i===(i=t(s))&&n?n.p(s,r):(n.d(1),n=i(s),n&&(n.c(),n.m(e.parentNode,e)))},d(s){s&&_(e),n.d(s)}}}function $l(l){let e,t,i,n;function s(d,h){return d[14]===0?Ss:ws}let o=s(l)(l),a=wt(l[3]),u=[];for(let d=0;d<a.length;d+=1)u[d]=xl(Kl(l,a,d));return{c(){e=K("tr"),t=K("td"),o.c(),i=$();for(let d=0;d<u.length;d+=1)u[d].c();n=$(),this.h()},l(d){e=X(d,"TR",{});var h=le(e);t=X(h,"TD",{class:!0,style:!0});var g=le(t);o.l(g),g.forEach(_),i=x(h);for(let C=0;C<u.length;C+=1)u[C].l(h);n=x(h),h.forEach(_),this.h()},h(){k(t,"class","index svelte-nkkkq7"),v(t,"width","10%")},m(d,h){D(d,e,h),Q(e,t),o.m(t,null),Q(e,i);for(let g=0;g<u.length;g+=1)u[g]&&u[g].m(e,null);Q(e,n)},p(d,h){if(o.p(d,h),h&104){a=wt(d[3]);let g;for(g=0;g<a.length;g+=1){const C=Kl(d,a,g);u[g]?u[g].p(C,h):(u[g]=xl(C),u[g].c(),u[g].m(e,n))}for(;g<u.length;g+=1)u[g].d(1);u.length=a.length}},d(d){d&&_(e),o.d(),Mi(u,d)}}}function en(l){let e,t,i,n,s=(l[2]+Dt).toLocaleString()+"",r,o,a=(l[4]+Dt).toLocaleString()+"",u,d,h;return{c(){e=K("div"),t=K("input"),i=$(),n=K("span"),r=Ne(s),o=Ne(" of "),u=Ne(a),this.h()},l(g){e=X(g,"DIV",{class:!0});var C=le(e);t=X(C,"INPUT",{type:!0,max:!0,step:!0,class:!0}),i=x(C),n=X(C,"SPAN",{class:!0});var S=le(n);r=Re(S,s),o=Re(S," of "),u=Re(S,a),S.forEach(_),C.forEach(_),this.h()},h(){k(t,"type","range"),k(t,"max",l[4]),k(t,"step","1"),k(t,"class","slider svelte-nkkkq7"),k(n,"class","svelte-nkkkq7"),k(e,"class","pagination svelte-nkkkq7")},m(g,C){D(g,e,C),Q(e,t),Nl(t,l[2]),Q(e,i),Q(e,n),Q(n,r),Q(n,o),Q(n,u),d||(h=[Ve(t,"change",l[9]),Ve(t,"input",l[9]),Ve(t,"input",l[7])],d=!0)},p(g,C){C&16&&k(t,"max",g[4]),C&4&&Nl(t,g[2]),C&4&&s!==(s=(g[2]+Dt).toLocaleString()+"")&&He(r,s),C&16&&a!==(a=(g[4]+Dt).toLocaleString()+"")&&He(u,a)},d(g){g&&_(e),d=!1,bi(h)}}}function Is(l){let e,t,i,n,s,r,o,a,u,d,h,g,C,S,f,T,E,q,A,p,Z,J,j,M,N,c,U=wt(l[3]),L=[];for(let P=0;P<U.length;P+=1)L[P]=Jl(Zl(l,U,P));let R=wt(l[3]),B=[];for(let P=0;P<R.length;P+=1)B[P]=pl(Ql(l,R,P));let ie=wt(l[5]),V=[];for(let P=0;P<ie.length;P+=1)V[P]=$l(Xl(l,ie,P));let oe=l[4]>0&&en(l);return J=new gl({props:{class:"download-button",data:l[1],queryID:l[0],display:!0}}),{c(){e=K("div"),t=K("div"),i=K("table"),n=K("thead"),s=K("tr"),r=K("th"),o=$();for(let P=0;P<L.length;P+=1)L[P].c();a=$(),u=K("tr"),d=$(),h=K("tr"),g=K("th"),C=$();for(let P=0;P<B.length;P+=1)B[P].c();S=$(),f=K("tr"),T=$(),E=K("tbody");for(let P=0;P<V.length;P+=1)V[P].c();A=$(),oe&&oe.c(),p=$(),Z=K("div"),Se(J.$$.fragment),this.h()},l(P){e=X(P,"DIV",{class:!0});var ne=le(e);t=X(ne,"DIV",{class:!0});var ee=le(t);i=X(ee,"TABLE",{class:!0});var G=le(i);n=X(G,"THEAD",{});var W=le(n);s=X(W,"TR",{});var me=le(s);r=X(me,"TH",{class:!0,style:!0}),le(r).forEach(_),o=x(me);for(let se=0;se<L.length;se+=1)L[se].l(me);a=x(me),me.forEach(_),u=X(W,"TR",{}),le(u).forEach(_),d=x(W),h=X(W,"TR",{class:!0});var ae=le(h);g=X(ae,"TH",{class:!0,style:!0}),le(g).forEach(_),C=x(ae);for(let se=0;se<B.length;se+=1)B[se].l(ae);S=x(ae),ae.forEach(_),f=X(W,"TR",{}),le(f).forEach(_),W.forEach(_),T=x(G),E=X(G,"TBODY",{});var Oe=le(E);for(let se=0;se<V.length;se+=1)V[se].l(Oe);Oe.forEach(_),G.forEach(_),ee.forEach(_),A=x(ne),oe&&oe.l(ne),p=x(ne),Z=X(ne,"DIV",{class:!0});var Y=le(Z);we(J.$$.fragment,Y),Y.forEach(_),ne.forEach(_),this.h()},h(){k(r,"class","index svelte-nkkkq7"),v(r,"width","10%"),k(g,"class","index type-indicator svelte-nkkkq7"),v(g,"width","10%"),k(h,"class","type-indicator svelte-nkkkq7"),k(i,"class","svelte-nkkkq7"),k(t,"class","scrollbox pretty-scrollbar svelte-nkkkq7"),k(Z,"class","footer svelte-nkkkq7"),k(e,"class","results-pane py-1 svelte-nkkkq7")},m(P,ne){D(P,e,ne),Q(e,t),Q(t,i),Q(i,n),Q(n,s),Q(s,r),Q(s,o);for(let ee=0;ee<L.length;ee+=1)L[ee]&&L[ee].m(s,null);Q(s,a),Q(n,u),Q(n,d),Q(n,h),Q(h,g),Q(h,C);for(let ee=0;ee<B.length;ee+=1)B[ee]&&B[ee].m(h,null);Q(h,S),Q(n,f),Q(i,T),Q(i,E);for(let ee=0;ee<V.length;ee+=1)V[ee]&&V[ee].m(E,null);Q(e,A),oe&&oe.m(e,null),Q(e,p),Q(e,Z),ke(J,Z,null),M=!0,N||(c=Ve(E,"wheel",l[8]),N=!0)},p(P,[ne]){if(ne&72){U=wt(P[3]);let G;for(G=0;G<U.length;G+=1){const W=Zl(P,U,G);L[G]?L[G].p(W,ne):(L[G]=Jl(W),L[G].c(),L[G].m(s,a))}for(;G<L.length;G+=1)L[G].d(1);L.length=U.length}if(ne&72){R=wt(P[3]);let G;for(G=0;G<R.length;G+=1){const W=Ql(P,R,G);B[G]?B[G].p(W,ne):(B[G]=pl(W),B[G].c(),B[G].m(h,S))}for(;G<B.length;G+=1)B[G].d(1);B.length=R.length}if(ne&108){ie=wt(P[5]);let G;for(G=0;G<ie.length;G+=1){const W=Xl(P,ie,G);V[G]?V[G].p(W,ne):(V[G]=$l(W),V[G].c(),V[G].m(E,null))}for(;G<V.length;G+=1)V[G].d(1);V.length=ie.length}P[4]>0?oe?oe.p(P,ne):(oe=en(P),oe.c(),oe.m(e,p)):oe&&(oe.d(1),oe=null);const ee={};ne&2&&(ee.data=P[1]),ne&1&&(ee.queryID=P[0]),J.$set(ee)},i(P){M||(P&&(q||Mt(()=>{q=bl(i,Sn,{}),q.start()})),F(J.$$.fragment,P),P&&Mt(()=>{M&&(j||(j=Ct(e,Tt,{},!0)),j.run(1))}),M=!0)},o(P){H(J.$$.fragment,P),P&&(j||(j=Ct(e,Tt,{},!1)),j.run(0)),M=!1},d(P){P&&_(e),Mi(L,P),Mi(B,P),Mi(V,P),oe&&oe.d(),ge(J),P&&j&&j.end(),N=!1,c()}}}let Dt=5;function Ds(l,e,t){let i,n,s,r,{queryID:o}=e,{data:a}=e,u=0,d;function h(){d=a.slice(u,u+Dt),t(5,r=d)}const g=Vn(f=>{t(2,u=Math.min(Math.max(0,u+Math.floor(f.deltaY/Math.abs(f.deltaY))),s)),h()},60);function C(f){if(Math.abs(f.deltaX)>=Math.abs(f.deltaY))return;const T=f.deltaY<0&&u===0,E=f.deltaY>0&&u===s;T||E||(f.preventDefault(),g(f))}function S(){u=Fn(this.value),t(2,u)}return l.$$set=f=>{"queryID"in f&&t(0,o=f.queryID),"data"in f&&t(1,a=f.data)},l.$$.update=()=>{l.$$.dirty&2&&t(3,i=Ri(a,"array")),l.$$.dirty&8&&t(6,n=90/(i.length+1)),l.$$.dirty&2&&t(4,s=Math.max(a.length-Dt,0)),l.$$.dirty&6&&t(5,r=a.slice(u,u+Dt))},[o,a,u,i,s,r,n,h,C,S]}class Ms extends Xe{constructor(e){super(),Ke(this,e,Ds,Is,Ye,{queryID:0,data:1})}}const tn={comment:{pattern:/(^|[^\\])(?:\/\*[\s\S]*?\*\/|(?:--|\/\/|#).*)/,lookbehind:!0},variable:[{pattern:/@(["'`])(?:\\[\s\S]|(?!\1)[^\\])+\1/,greedy:!0},/@[\w.$]+/],string:{pattern:/(^|[^@\\])("|')(?:\\[\s\S]|(?!\2)[^\\]|\2\2)*\2/,greedy:!0,lookbehind:!0},identifier:{pattern:/(^|[^@\\])`(?:\\[\s\S]|[^`\\]|``)*`/,greedy:!0,lookbehind:!0,inside:{punctuation:/^`|`$/}},function:/\b(?:AVG|COUNT|FIRST|FORMAT|LAST|LCASE|LEN|MAX|MID|MIN|MOD|NOW|ROUND|SUM|UCASE)(?=\s*\()/i,keyword:/\b(?:ACTION|ADD|AFTER|ALGORITHM|ALL|ALTER|ANALYZE|ANY|APPLY|AS|ASC|AUTHORIZATION|AUTO_INCREMENT|BACKUP|BDB|BEGIN|BERKELEYDB|BIGINT|BINARY|BIT|BLOB|BOOL|BOOLEAN|BREAK|BROWSE|BTREE|BULK|BY|CALL|CASCADED?|CASE|CHAIN|CHAR(?:ACTER|SET)?|CHECK(?:POINT)?|CLOSE|CLUSTERED|COALESCE|COLLATE|COLUMNS?|COMMENT|COMMIT(?:TED)?|COMPUTE|CONNECT|CONSISTENT|CONSTRAINT|CONTAINS(?:TABLE)?|CONTINUE|CONVERT|CREATE|CROSS|CURRENT(?:_DATE|_TIME|_TIMESTAMP|_USER)?|CURSOR|CYCLE|DATA(?:BASES?)?|DATE(?:TIME)?|DAY|DBCC|DEALLOCATE|DEC|DECIMAL|DECLARE|DEFAULT|DEFINER|DELAYED|DELETE|DELIMITERS?|DENY|DESC|DESCRIBE|DETERMINISTIC|DISABLE|DISCARD|DISK|DISTINCT|DISTINCTROW|DISTRIBUTED|DO|DOUBLE|DROP|DUMMY|DUMP(?:FILE)?|DUPLICATE|ELSE(?:IF)?|ENABLE|ENCLOSED|END|ENGINE|ENUM|ERRLVL|ERRORS|ESCAPED?|EXCEPT|EXEC(?:UTE)?|EXISTS|EXIT|EXPLAIN|EXTENDED|FETCH|FIELDS|FILE|FILLFACTOR|FIRST|FIXED|FLOAT|FOLLOWING|FOR(?: EACH ROW)?|FORCE|FOREIGN|FREETEXT(?:TABLE)?|FROM|FULL|FUNCTION|GEOMETRY(?:COLLECTION)?|GLOBAL|GOTO|GRANT|GROUP|HANDLER|HASH|HAVING|HOLDLOCK|HOUR|IDENTITY(?:COL|_INSERT)?|IF|IGNORE|IMPORT|INDEX|INFILE|INNER|INNODB|INOUT|INSERT|INT|INTEGER|INTERSECT|INTERVAL|INTO|INVOKER|ISOLATION|ITERATE|JOIN|KEYS?|KILL|LANGUAGE|LAST|LEAVE|LEFT|LEVEL|LIMIT|LINENO|LINES|LINESTRING|LOAD|LOCAL|LOCK|LONG(?:BLOB|TEXT)|LOOP|MATCH(?:ED)?|MEDIUM(?:BLOB|INT|TEXT)|MERGE|MIDDLEINT|MINUTE|MODE|MODIFIES|MODIFY|MONTH|MULTI(?:LINESTRING|POINT|POLYGON)|NATIONAL|NATURAL|NCHAR|NEXT|NO|NONCLUSTERED|NULLIF|NUMERIC|OFF?|OFFSETS?|ON|OPEN(?:DATASOURCE|QUERY|ROWSET)?|OPTIMIZE|OPTION(?:ALLY)?|ORDER|OUT(?:ER|FILE)?|OVER|PARTIAL|PARTITION|PERCENT|PIVOT|PLAN|POINT|POLYGON|PRECEDING|PRECISION|PREPARE|PREV|PRIMARY|PRINT|PRIVILEGES|PROC(?:EDURE)?|PUBLIC|PURGE|QUICK|RAISERROR|READS?|REAL|RECONFIGURE|REFERENCES|RELEASE|RENAME|REPEAT(?:ABLE)?|REPLACE|REPLICATION|REQUIRE|RESIGNAL|RESTORE|RESTRICT|RETURN(?:ING|S)?|REVOKE|RIGHT|ROLLBACK|ROUTINE|ROW(?:COUNT|GUIDCOL|S)?|RTREE|RULE|SAVE(?:POINT)?|SCHEMA|SECOND|SELECT|SERIAL(?:IZABLE)?|SESSION(?:_USER)?|SET(?:USER)?|SHARE|SHOW|SHUTDOWN|SIMPLE|SMALLINT|SNAPSHOT|SOME|SONAME|SQL|START(?:ING)?|STATISTICS|STATUS|STRIPED|SYSTEM_USER|TABLES?|TABLESPACE|TEMP(?:ORARY|TABLE)?|TERMINATED|TEXT(?:SIZE)?|THEN|TIME(?:STAMP)?|TINY(?:BLOB|INT|TEXT)|TOP?|TRAN(?:SACTIONS?)?|TRIGGER|TRUNCATE|TSEQUAL|TYPES?|UNBOUNDED|UNCOMMITTED|UNDEFINED|UNION|UNIQUE|UNLOCK|UNPIVOT|UNSIGNED|UPDATE(?:TEXT)?|USAGE|USE|USER|USING|VALUES?|VAR(?:BINARY|CHAR|CHARACTER|YING)|VIEW|WAITFOR|WARNINGS|WHEN|WHERE|WHILE|WITH(?: ROLLUP|IN)?|WORK|WRITE(?:TEXT)?|YEAR)\b/i,boolean:/\b(?:FALSE|NULL|TRUE)\b/i,number:/\b0x[\da-f]+\b|\b\d+(?:\.\d*)?|\B\.\d+\b/i,operator:/[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|\b(?:AND|BETWEEN|DIV|ILIKE|IN|IS|LIKE|NOT|OR|REGEXP|RLIKE|SOUNDS LIKE|XOR)\b/i,punctuation:/[;[\]()`,.]/};function Rs(l){let e,t,i,n,s=Pl.highlight(l[0],tn)+"",r;return{c(){e=K("pre"),t=Ne("  "),i=K("code"),n=new zn(!1),r=Ne(`
`),this.h()},l(o){e=X(o,"PRE",{class:!0});var a=le(e);t=Re(a,"  "),i=X(a,"CODE",{class:!0});var u=le(i);n=Pn(u,!1),u.forEach(_),r=Re(a,`
`),a.forEach(_),this.h()},h(){n.a=null,k(i,"class","language-sql svelte-1v2cb81"),k(e,"class","text-xs max-h-56 overflow-auto pretty-scrollbar")},m(o,a){D(o,e,a),Q(e,t),Q(e,i),n.m(s,i),Q(e,r)},p(o,[a]){a&1&&s!==(s=Pl.highlight(o[0],tn)+"")&&n.p(s)},i:be,o:be,d(o){o&&_(e)}}}function Ns(l,e,t){let{code:i=""}=e;return l.$$set=n=>{"code"in n&&t(0,i=n.code)},[i]}class Ln extends Xe{constructor(e){super(),Ke(this,e,Ns,Rs,Ye,{code:0})}}function Fs(l){let e,t="Compiled",i,n,s="Written",r,o;return{c(){e=K("button"),e.textContent=t,i=$(),n=K("button"),n.textContent=s,this.h()},l(a){e=X(a,"BUTTON",{class:!0,"data-svelte-h":!0}),ot(e)!=="svelte-1vzm9jy"&&(e.textContent=t),i=x(a),n=X(a,"BUTTON",{class:!0,"data-svelte-h":!0}),ot(n)!=="svelte-5roa31"&&(n.textContent=s),this.h()},h(){k(e,"class","off svelte-1mcdez6"),k(n,"class","on svelte-1mcdez6")},m(a,u){D(a,e,u),D(a,i,u),D(a,n,u),r||(o=Ve(e,"click",l[1]),r=!0)},p:be,d(a){a&&(_(e),_(i),_(n)),r=!1,o()}}}function Ps(l){let e,t="Compiled",i,n,s="Written",r,o;return{c(){e=K("button"),e.textContent=t,i=$(),n=K("button"),n.textContent=s,this.h()},l(a){e=X(a,"BUTTON",{class:!0,"data-svelte-h":!0}),ot(e)!=="svelte-1ofx42v"&&(e.textContent=t),i=x(a),n=X(a,"BUTTON",{class:!0,"data-svelte-h":!0}),ot(n)!=="svelte-v36xno"&&(n.textContent=s),this.h()},h(){k(e,"class","on svelte-1mcdez6"),k(n,"class","off svelte-1mcdez6")},m(a,u){D(a,e,u),D(a,i,u),D(a,n,u),r||(o=Ve(n,"click",l[1]),r=!0)},p:be,d(a){a&&(_(e),_(i),_(n)),r=!1,o()}}}function zs(l){let e,t,i;function n(o,a){return o[0]?Ps:Fs}let s=n(l),r=s(l);return{c(){e=K("div"),r.c(),this.h()},l(o){e=X(o,"DIV",{class:!0});var a=le(e);r.l(a),a.forEach(_),this.h()},h(){k(e,"class","toggle svelte-1mcdez6")},m(o,a){D(o,e,a),r.m(e,null),i=!0},p(o,[a]){s===(s=n(o))&&r?r.p(o,a):(r.d(1),r=s(o),r&&(r.c(),r.m(e,null)))},i(o){i||(o&&Mt(()=>{i&&(t||(t=Ct(e,Tt,{},!0)),t.run(1))}),i=!0)},o(o){o&&(t||(t=Ct(e,Tt,{},!1)),t.run(0)),i=!1},d(o){o&&_(e),r.d(),o&&t&&t.end()}}}function Bs(l,e,t){let{showCompiled:i}=e;const n=function(){t(0,i=!i)};return l.$$set=s=>{"showCompiled"in s&&t(0,i=s.showCompiled)},[i,n]}class qs extends Xe{constructor(e){super(),Ke(this,e,Bs,zs,Ye,{showCompiled:0})}}function ln(l){let e,t,i,n,s,r,o,a,u,d,h,g,C,S,f,T,E;n=new On({props:{toggled:l[10]}});let q=l[10]&&l[4]&&nn(l),A=l[10]&&sn(l);const p=[Ws,js,Gs,Hs],Z=[];function J(M,N){return M[6]?0:M[8]?1:M[2].loading?2:3}h=J(l),g=Z[h]=p[h](l);let j=l[8]>0&&!l[6]&&l[9]&&rn(l);return{c(){e=K("div"),t=K("div"),i=K("button"),Se(n.$$.fragment),s=$(),r=Ne(l[0]),o=$(),q&&q.c(),a=$(),A&&A.c(),u=$(),d=K("button"),g.c(),C=$(),j&&j.c(),this.h()},l(M){e=X(M,"DIV",{class:!0});var N=le(e);t=X(N,"DIV",{class:!0});var c=le(t);i=X(c,"BUTTON",{type:!0,"aria-label":!0,class:!0});var U=le(i);we(n.$$.fragment,U),s=x(U),r=Re(U,l[0]),U.forEach(_),o=x(c),q&&q.l(c),a=x(c),A&&A.l(c),c.forEach(_),u=x(N),d=X(N,"BUTTON",{type:!0,"aria-label":!0,class:!0});var L=le(d);g.l(L),L.forEach(_),C=x(N),j&&j.l(N),N.forEach(_),this.h()},h(){k(i,"type","button"),k(i,"aria-label","show-sql"),k(i,"class","title svelte-1p12lev"),k(t,"class","container-a svelte-1p12lev"),k(d,"type","button"),k(d,"aria-label","view-query"),k(d,"class",dl("status-bar")+" svelte-1p12lev"),kt(d,"error",l[6]),kt(d,"success",!l[6]),kt(d,"open",l[9]),kt(d,"closed",!l[9]),k(e,"class","scrollbox svelte-1p12lev")},m(M,N){D(M,e,N),Q(e,t),Q(t,i),ke(n,i,null),Q(i,s),Q(i,r),Q(t,o),q&&q.m(t,null),Q(t,a),A&&A.m(t,null),Q(e,u),Q(e,d),Z[h].m(d,null),Q(e,C),j&&j.m(e,null),f=!0,T||(E=[Ve(i,"click",l[15]),Ve(d,"click",l[16])],T=!0)},p(M,N){const c={};N&1024&&(c.toggled=M[10]),n.$set(c),(!f||N&1)&&He(r,M[0]),M[10]&&M[4]?q?(q.p(M,N),N&1040&&F(q,1)):(q=nn(M),q.c(),F(q,1),q.m(t,a)):q&&(Ue(),H(q,1,1,()=>{q=null}),ve()),M[10]?A?(A.p(M,N),N&1024&&F(A,1)):(A=sn(M),A.c(),F(A,1),A.m(t,null)):A&&(Ue(),H(A,1,1,()=>{A=null}),ve());let U=h;h=J(M),h===U?Z[h].p(M,N):(Ue(),H(Z[U],1,1,()=>{Z[U]=null}),ve(),g=Z[h],g?g.p(M,N):(g=Z[h]=p[h](M),g.c()),F(g,1),g.m(d,null)),(!f||N&64)&&kt(d,"error",M[6]),(!f||N&64)&&kt(d,"success",!M[6]),(!f||N&512)&&kt(d,"open",M[9]),(!f||N&512)&&kt(d,"closed",!M[9]),M[8]>0&&!M[6]&&M[9]?j?(j.p(M,N),N&832&&F(j,1)):(j=rn(M),j.c(),F(j,1),j.m(e,null)):j&&(Ue(),H(j,1,1,()=>{j=null}),ve())},i(M){f||(F(n.$$.fragment,M),F(q),F(A),F(g),F(j),M&&Mt(()=>{f&&(S||(S=Ct(e,Tt,{},!0)),S.run(1))}),f=!0)},o(M){H(n.$$.fragment,M),H(q),H(A),H(g),H(j),M&&(S||(S=Ct(e,Tt,{},!1)),S.run(0)),f=!1},d(M){M&&_(e),ge(n),q&&q.d(),A&&A.d(),Z[h].d(),j&&j.d(),M&&S&&S.end(),T=!1,bi(E)}}}function nn(l){let e,t,i;function n(r){l[20](r)}let s={};return l[5]!==void 0&&(s.showCompiled=l[5]),e=new qs({props:s}),Bn.push(()=>Wn(e,"showCompiled",n)),{c(){Se(e.$$.fragment)},l(r){we(e.$$.fragment,r)},m(r,o){ke(e,r,o),i=!0},p(r,o){const a={};!t&&o&32&&(t=!0,a.showCompiled=r[5],qn(()=>t=!1)),e.$set(a)},i(r){i||(F(e.$$.fragment,r),i=!0)},o(r){H(e.$$.fragment,r),i=!1},d(r){ge(e,r)}}}function sn(l){let e,t,i,n,s;const r=[vs,Us],o=[];function a(u,d){return u[5]?0:1}return t=a(l),i=o[t]=r[t](l),{c(){e=K("div"),i.c(),this.h()},l(u){e=X(u,"DIV",{class:!0});var d=le(e);i.l(d),d.forEach(_),this.h()},h(){k(e,"class","code-container svelte-1p12lev")},m(u,d){D(u,e,d),o[t].m(e,null),s=!0},p(u,d){let h=t;t=a(u),t===h?o[t].p(u,d):(Ue(),H(o[h],1,1,()=>{o[h]=null}),ve(),i=o[t],i?i.p(u,d):(i=o[t]=r[t](u),i.c()),F(i,1),i.m(e,null))},i(u){s||(F(i),u&&Mt(()=>{s&&(n||(n=Ct(e,Tt,{},!0)),n.run(1))}),s=!0)},o(u){H(i),u&&(n||(n=Ct(e,Tt,{},!1)),n.run(0)),s=!1},d(u){u&&_(e),o[t].d(),u&&n&&n.end()}}}function Us(l){let e,t;return e=new Ln({props:{code:l[3]}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n&8&&(s.code=i[3]),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function vs(l){let e,t;return e=new Ln({props:{code:l[1].originalText}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n&2&&(s.code=i[1].originalText),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function Hs(l){let e;return{c(){e=Ne("ran successfully but no data was returned")},l(t){e=Re(t,"ran successfully but no data was returned")},m(t,i){D(t,e,i)},p:be,i:be,o:be,d(t){t&&_(e)}}}function Gs(l){let e;return{c(){e=Ne("loading...")},l(t){e=Re(t,"loading...")},m(t,i){D(t,e,i)},p:be,i:be,o:be,d(t){t&&_(e)}}}function js(l){let e,t,i=l[8].toLocaleString()+"",n,s,r=l[8]>1?"records":"record",o,a,u=l[7].toLocaleString()+"",d,h,g=l[7]>1?"properties":"property",C,S;return e=new On({props:{toggled:l[9],color:l[12].colors.info}}),{c(){Se(e.$$.fragment),t=$(),n=Ne(i),s=$(),o=Ne(r),a=Ne(" with "),d=Ne(u),h=$(),C=Ne(g)},l(f){we(e.$$.fragment,f),t=x(f),n=Re(f,i),s=x(f),o=Re(f,r),a=Re(f," with "),d=Re(f,u),h=x(f),C=Re(f,g)},m(f,T){ke(e,f,T),D(f,t,T),D(f,n,T),D(f,s,T),D(f,o,T),D(f,a,T),D(f,d,T),D(f,h,T),D(f,C,T),S=!0},p(f,T){const E={};T&512&&(E.toggled=f[9]),T&4096&&(E.color=f[12].colors.info),e.$set(E),(!S||T&256)&&i!==(i=f[8].toLocaleString()+"")&&He(n,i),(!S||T&256)&&r!==(r=f[8]>1?"records":"record")&&He(o,r),(!S||T&128)&&u!==(u=f[7].toLocaleString()+"")&&He(d,u),(!S||T&128)&&g!==(g=f[7]>1?"properties":"property")&&He(C,g)},i(f){S||(F(e.$$.fragment,f),S=!0)},o(f){H(e.$$.fragment,f),S=!1},d(f){f&&(_(t),_(n),_(s),_(o),_(a),_(d),_(h),_(C)),ge(e,f)}}}function Ws(l){let e=l[6].message+"",t;return{c(){t=Ne(e)},l(i){t=Re(i,e)},m(i,n){D(i,t,n)},p(i,n){n&64&&e!==(e=i[6].message+"")&&He(t,e)},i:be,o:be,d(i){i&&_(t)}}}function rn(l){let e,t;return e=new Ms({props:{data:l[1],queryID:l[0]}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n&2&&(s.data=i[1]),n&1&&(s.queryID=i[0]),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function Vs(l){let e,t,i,n=l[11]&&ln(l);return{c(){e=K("div"),n&&n.c(),this.h()},l(s){e=X(s,"DIV",{class:!0});var r=le(e);n&&n.l(r),r.forEach(_),this.h()},h(){k(e,"class","over-container svelte-1p12lev")},m(s,r){D(s,e,r),n&&n.m(e,null),i=!0},p(s,[r]){s[11]?n?(n.p(s,r),r&2048&&F(n,1)):(n=ln(s),n.c(),F(n,1),n.m(e,null)):n&&(Ue(),H(n,1,1,()=>{n=null}),ve())},i(s){i||(F(n),s&&(t||Mt(()=>{t=bl(e,Sn,{}),t.start()})),i=!0)},o(s){H(n),i=!1},d(s){s&&_(e),n&&n.d()}}}function Ys(l,e,t){let i,n,s,r,o=be,a=()=>(o(),o=lt(f,c=>t(2,r=c)),f),u,d,h,g,C;xe(l,En,c=>t(19,h=c)),xe(l,Yn,c=>t(11,g=c)),l.$$.on_destroy.push(()=>o());let{queryID:S}=e,{queryResult:f}=e;a();let T=zl("showSQL_".concat(S),!1);xe(l,T,c=>t(10,d=c));let E=zl(`showResults_${S}`);xe(l,E,c=>t(9,u=c));const q=function(){hl(T,d=!d,d)},A=function(){!j&&r.length>0&&hl(E,u=!u,u)};let p,Z,J=!0,j;const{theme:M}=_t();xe(l,M,c=>t(12,C=c));function N(c){J=c,t(5,J)}return l.$$set=c=>{"queryID"in c&&t(0,S=c.queryID),"queryResult"in c&&a(t(1,f=c.queryResult))},l.$$.update=()=>{if(l.$$.dirty&524288&&t(18,i=h.data.evidencemeta.queries),l.$$.dirty&4&&(r?t(6,j=r.error):t(6,j=new Error("queryResult is undefined"))),l.$$.dirty&4&&t(8,n=(r==null?void 0:r.length)??0),l.$$.dirty&4&&t(7,s=r.columns.length??(r==null?void 0:r._evidenceColumnTypes.length)??0),l.$$.dirty&262145){let c=i==null?void 0:i.find(U=>U.id===S);c&&(t(3,p=c.inputQueryString),t(4,Z=c.compiled&&c.compileError===void 0))}},[S,f,r,p,Z,J,j,s,n,u,d,g,C,T,E,q,A,M,i,h,N]}class ei extends Xe{constructor(e){super(),Ke(this,e,Ys,Vs,Ye,{queryID:0,queryResult:1})}}const $t=Symbol.for("__evidence-chart-window-debug__"),Xs=(l,e)=>{window[$t]||(window[$t]={}),window[$t][l]=e},Ks=l=>{window[$t]||(window[$t]={}),delete window[$t][l]},Zt=500,Qs=(l,e)=>{var S;const t=["iPad Simulator","iPhone Simulator","iPod Simulator","iPad","iPhone","iPod"].includes(navigator.platform)&&l.clientWidth*3*l.clientHeight*3>16777215;mi("light",wl),mi("dark",Cn);let i;const n=()=>{i=kl(l,e.theme,{renderer:t?"svg":e.renderer??"canvas"})};n(),Xs(i.id,i),e.connectGroup&&(i.group=e.connectGroup,Xn(e.connectGroup));const s=()=>{if(e.seriesColors){const f=i.getOption();if(!f)return;const T={...f};for(const E of Object.keys(e.seriesColors)){const q=f.series.findIndex(A=>A.name===E);q!==-1&&(T.series[q]={...T.series[q],itemStyle:{...T.series[q].itemStyle,color:e.seriesColors[E]}})}i.setOption(T)}},r=()=>{e.echartsOptions&&i.setOption({...e.echartsOptions})},o=()=>{let f=[];if(e.seriesOptions){const T=e.config.series.reduce((E,{evidenceSeriesType:q},A)=>((q==="reference_line"||q==="reference_area"||q==="reference_point")&&E.push(A),E),[]);for(let E=0;E<e.config.series.length;E++)T.includes(E)?f.push({}):f.push({...e.seriesOptions});i.setOption({series:f})}};i.setOption({...e.config,animationDuration:Zt,animationDurationUpdate:Zt}),s(),r(),o();const a=e.dispatch;i.on("click",function(f){a("click",f)});const u=l.parentElement,d=Kn(()=>{i.resize({animation:{duration:Zt}}),g()},100);let h;window.ResizeObserver&&u?(h=new ResizeObserver(d),h.observe(u)):window.addEventListener("resize",d);const g=()=>{if(e.showAllXAxisLabels){const f=i.getOption();if(!f)return;const T=new Set(f.series.flatMap(A=>{var p;return(p=A.data)==null?void 0:p.map(Z=>Z[0])})),E=4/5,q=(l==null?void 0:l.clientWidth)??0;if(!e.swapXY){const A={xAxis:{axisLabel:{interval:0,overflow:e.xAxisLabelOverflow,width:q*E/T.size}}};i.setOption(A)}}},C=f=>{f.theme!==e.theme&&(i.dispose(),e=f,n()),e=f,i.setOption({...e.config,animationDuration:Zt,animationDurationUpdate:Zt},!0),s(),r(),o(),i.resize({animation:{duration:Zt}}),g()};return d(),window[S=Symbol.for("chart renders")]??(window[S]=0),window[Symbol.for("chart renders")]++,{update(f){window[Symbol.for("chart renders")]++,C(f)},destroy(){h?h.unobserve(u):window.removeEventListener("resize",d),i.dispose(),Ks(i.id)}}},Zs=(l,e)=>{mi("light",wl),mi("dark",Cn),console.log("echartsCanvasDownloadAction",e.theme);const t=kl(l,e.theme,{renderer:"canvas"});e.config.animation=!1,t.setOption(e.config);const i=()=>{if(e.seriesColors){const u=t.getOption();if(!u)return;const d={...u};for(const h of Object.keys(e.seriesColors)){const g=u.series.findIndex(C=>C.name===h);g!==-1&&(d.series[g]={...d.series[g],itemStyle:{...d.series[g].itemStyle,color:e.seriesColors[h]}})}t.setOption(d)}},n=()=>{e.echartsOptions&&t.setOption({...e.echartsOptions})},s=()=>{let u=[];if(e.seriesOptions){const d=e.config.series.reduce((h,{evidenceSeriesType:g},C)=>((g==="reference_line"||g==="reference_area"||g==="reference_point")&&h.push(C),h),[]);for(let h=0;h<e.config.series.length;h++)d.includes(h)?u.push({}):u.push({...e.seriesOptions});t.setOption({series:u})}};n(),i(),s();let r=t.getConnectedDataURL({type:"png",pixelRatio:3,backgroundColor:e.backgroundColor,excludeComponents:["toolbox"]});const o=new Date,a=new Date(o.getTime()-o.getTimezoneOffset()*6e4).toISOString().slice(0,19).replaceAll(":","-");return Qn(r,(e.evidenceChartTitle??e.queryID??"evidence-chart")+`_${a}.png`),t.dispose(),{destroy(){t.dispose()}}},_i=(l,e)=>{mi("evidence-light",wl);const{config:t,ratio:i,echartsOptions:n,seriesOptions:s,seriesColors:r,isMap:o,extraHeight:a,width:u}=e;let d={renderer:"canvas"};o&&(d.height=u*.5+a,l&&l.parentNode&&(l.style.height=d.height+"px",l.parentNode.style.height=d.height+"px"));const h=kl(l,"evidence-light",d);t.animation=!1,h.setOption(t),n&&h.setOption(n);const g=()=>{if(r){const T=h.getOption();if(!T)return;const E={...T};for(const q of Object.keys(r)){const A=T.series.findIndex(p=>p.name===q);A!==-1&&(E.series[A]={...E.series[A],itemStyle:{...E.series[A].itemStyle,color:r[q]}})}h.setOption(E)}},C=()=>{n&&h.setOption({...n})},S=()=>{let T=[];if(s){const E=t.series.reduce((q,{evidenceSeriesType:A},p)=>((A==="reference_line"||A==="reference_area"||A==="reference_point")&&q.push(p),q),[]);for(let q=0;q<t.series.length;q++)E.includes(q)?T.push({}):T.push({...s});h.setOption({series:T})}};C(),g(),S();let f=h.getConnectedDataURL({type:"jpeg",pixelRatio:i,backgroundColor:"#fff",excludeComponents:["toolbox"]});l.innerHTML=`<img src=${f} width="100%" style="
        position: absolute; 
        top: 0;
        user-select: all;
        -webkit-user-select: all;
        -moz-user-select: all;
        -ms-user-select: all;
    " />`,e.config.animation=!0};function Js(l){let e;function t(s,r){return s[9]?$s:xs}let i=t(l),n=i(l);return{c(){n.c(),e=Ge()},l(s){n.l(s),e=Ge()},m(s,r){n.m(s,r),D(s,e,r)},p(s,r){i===(i=t(s))&&n?n.p(s,r):(n.d(1),n=i(s),n&&(n.c(),n.m(e.parentNode,e)))},d(s){s&&_(e),n.d(s)}}}function ps(l){let e,t,i,n;return{c(){e=K("div"),this.h()},l(s){e=X(s,"DIV",{class:!0,style:!0}),le(e).forEach(_),this.h()},h(){k(e,"class","chart"),v(e,"height",l[1]),v(e,"width",l[2]),v(e,"margin-left","0"),v(e,"margin-top","15px"),v(e,"margin-bottom","10px"),v(e,"overflow","visible"),v(e,"break-inside","avoid")},m(s,r){D(s,e,r),i||(n=Rt(t=_i.call(null,e,{config:l[0],ratio:2,echartsOptions:l[5],seriesOptions:l[6],seriesColors:l[13]})),i=!0)},p(s,r){r&2&&v(e,"height",s[1]),r&4&&v(e,"width",s[2]),t&&Nt(t.update)&&r&8289&&t.update.call(null,{config:s[0],ratio:2,echartsOptions:s[5],seriesOptions:s[6],seriesColors:s[13]})},d(s){s&&_(e),i=!1,n()}}}function xs(l){let e,t,i,n,s,r,o;return{c(){e=K("div"),i=$(),n=K("div"),this.h()},l(a){e=X(a,"DIV",{class:!0,style:!0}),le(e).forEach(_),i=x(a),n=X(a,"DIV",{class:!0,style:!0}),le(n).forEach(_),this.h()},h(){k(e,"class","chart md:hidden"),v(e,"height",l[1]),v(e,"width","650px"),v(e,"margin-left","0"),v(e,"margin-top","15px"),v(e,"margin-bottom","10px"),v(e,"overflow","visible"),v(e,"break-inside","avoid"),k(n,"class","chart hidden md:block"),v(n,"height",l[1]),v(n,"width","841px"),v(n,"margin-left","0"),v(n,"margin-top","15px"),v(n,"margin-bottom","10px"),v(n,"overflow","visible"),v(n,"break-inside","avoid")},m(a,u){D(a,e,u),D(a,i,u),D(a,n,u),r||(o=[Rt(t=_i.call(null,e,{config:l[0],ratio:4,echartsOptions:l[5],seriesOptions:l[6],seriesColors:l[13],isMap:l[7],extraHeight:l[8],width:650})),Rt(s=_i.call(null,n,{config:l[0],ratio:4,echartsOptions:l[5],seriesOptions:l[6],seriesColors:l[13],isMap:l[7],extraHeight:l[8],width:841}))],r=!0)},p(a,u){u&2&&v(e,"height",a[1]),t&&Nt(t.update)&&u&8673&&t.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:650}),u&2&&v(n,"height",a[1]),s&&Nt(s.update)&&u&8673&&s.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:841})},d(a){a&&(_(e),_(i),_(n)),r=!1,bi(o)}}}function $s(l){let e,t,i,n,s,r,o;return{c(){e=K("div"),i=$(),n=K("div"),this.h()},l(a){e=X(a,"DIV",{class:!0,style:!0}),le(e).forEach(_),i=x(a),n=X(a,"DIV",{class:!0,style:!0}),le(n).forEach(_),this.h()},h(){k(e,"class","chart md:hidden"),v(e,"height",l[1]),v(e,"width",l[11]+"px"),v(e,"margin-left","0"),v(e,"margin-top","15px"),v(e,"margin-bottom","10px"),v(e,"overflow","visible"),v(e,"break-inside","avoid"),k(n,"class","chart hidden md:block"),v(n,"height",l[1]),v(n,"width",l[10]+"px"),v(n,"margin-left","0"),v(n,"margin-top","15px"),v(n,"margin-bottom","10px"),v(n,"overflow","visible"),v(n,"break-inside","avoid")},m(a,u){D(a,e,u),D(a,i,u),D(a,n,u),r||(o=[Rt(t=_i.call(null,e,{config:l[0],ratio:4,echartsOptions:l[5],seriesOptions:l[6],seriesColors:l[13],isMap:l[7],extraHeight:l[8],width:l[11]})),Rt(s=_i.call(null,n,{config:l[0],ratio:4,echartsOptions:l[5],seriesOptions:l[6],seriesColors:l[13],isMap:l[7],extraHeight:l[8],width:l[10]}))],r=!0)},p(a,u){u&2&&v(e,"height",a[1]),u&2048&&v(e,"width",a[11]+"px"),t&&Nt(t.update)&&u&10721&&t.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:a[11]}),u&2&&v(n,"height",a[1]),u&1024&&v(n,"width",a[10]+"px"),s&&Nt(s.update)&&u&9697&&s.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:a[10]})},d(a){a&&(_(e),_(i),_(n)),r=!1,bi(o)}}}function er(l){let e;function t(s,r){if(s[3])return ps;if(s[4])return Js}let i=t(l),n=i&&i(l);return{c(){n&&n.c(),e=Ge()},l(s){n&&n.l(s),e=Ge()},m(s,r){n&&n.m(s,r),D(s,e,r)},p(s,[r]){i===(i=t(s))&&n?n.p(s,r):(n&&n.d(1),n=i&&i(s),n&&(n.c(),n.m(e.parentNode,e)))},i:be,o:be,d(s){s&&_(e),n&&n.d(s)}}}function tr(l,e,t){let i,n,s,r,o,a,u=be,d=()=>(u(),u=lt(i,c=>t(13,a=c)),i);l.$$.on_destroy.push(()=>u());const{resolveColorsObject:h}=_t();let{config:g=void 0}=e,{height:C="291px"}=e,{width:S="100%"}=e,{copying:f=!1}=e,{printing:T=!1}=e,{echartsOptions:E=void 0}=e,{seriesOptions:q=void 0}=e,{seriesColors:A=void 0}=e,{isMap:p=!1}=e,{extraHeight:Z=void 0}=e,J=!1,j,M;const N=hi("gridConfig");return N&&(J=!0,{cols:j,gapWidth:M}=N),l.$$set=c=>{"config"in c&&t(0,g=c.config),"height"in c&&t(1,C=c.height),"width"in c&&t(2,S=c.width),"copying"in c&&t(3,f=c.copying),"printing"in c&&t(4,T=c.printing),"echartsOptions"in c&&t(5,E=c.echartsOptions),"seriesOptions"in c&&t(6,q=c.seriesOptions),"seriesColors"in c&&t(14,A=c.seriesColors),"isMap"in c&&t(7,p=c.isMap),"extraHeight"in c&&t(8,Z=c.extraHeight)},l.$$.update=()=>{l.$$.dirty&16384&&d(t(12,i=h(A))),l.$$.dirty&32768&&t(18,n=Math.min(Number(j),2)),l.$$.dirty&327680&&t(11,s=(650-Number(M)*(n-1))/n),l.$$.dirty&32768&&t(17,r=Math.min(Number(j),3)),l.$$.dirty&196608&&t(10,o=(841-Number(M)*(r-1))/r)},[g,C,S,f,T,E,q,p,Z,J,o,s,i,a,A,j,M,r,n]}class ir extends Xe{constructor(e){super(),Ke(this,e,tr,er,Ye,{config:0,height:1,width:2,copying:3,printing:4,echartsOptions:5,seriesOptions:6,seriesColors:14,isMap:7,extraHeight:8})}}function lr(l){let e,t,i="Loading...",n,s,r;return{c(){e=K("div"),t=K("span"),t.textContent=i,n=$(),s=K("div"),this.h()},l(o){e=X(o,"DIV",{role:!0,class:!0});var a=le(e);t=X(a,"SPAN",{class:!0,"data-svelte-h":!0}),ot(t)!=="svelte-1wtojot"&&(t.textContent=i),n=x(a),s=X(a,"DIV",{class:!0,style:!0}),le(s).forEach(_),a.forEach(_),this.h()},h(){k(t,"class","sr-only"),k(s,"class","bg-base-100 rounded-md max-w-[100%]"),v(s,"height",l[0]),v(s,"margin-top","15px"),v(s,"margin-bottom","31px"),k(e,"role","status"),k(e,"class","animate-pulse")},m(o,a){D(o,e,a),Q(e,t),Q(e,n),Q(e,s)},p(o,[a]){a&1&&v(s,"height",o[0])},i(o){o&&(r||Mt(()=>{r=bl(e,Zn,{}),r.start()}))},o:be,d(o){o&&_(e)}}}function nr(l,e,t){let{height:i="231px"}=e;return l.$$set=n=>{"height"in n&&t(0,i=n.height)},[i]}class sr extends Xe{constructor(e){super(),Ke(this,e,nr,lr,Ye,{height:0})}}function on(l){let e,t,i,n;const s=[or,rr],r=[];function o(a,u){return 1}return e=o(),t=r[e]=s[e](l),{c(){t.c(),i=Ge()},l(a){t.l(a),i=Ge()},m(a,u){r[e].m(a,u),D(a,i,u),n=!0},p(a,u){t.p(a,u)},i(a){n||(F(t),n=!0)},o(a){H(t),n=!1},d(a){a&&_(i),r[e].d(a)}}}function rr(l){let e,t,i,n;return{c(){e=K("div"),this.h()},l(s){e=X(s,"DIV",{class:!0,style:!0}),le(e).forEach(_),this.h()},h(){k(e,"class","chart svelte-19r8f8"),v(e,"height",l[3]),v(e,"width",l[4]),v(e,"overflow","visible"),v(e,"display",l[15]?"none":"inherit")},m(s,r){D(s,e,r),i||(n=Rt(t=Qs.call(null,e,{config:l[0],...l[25],echartsOptions:l[9],seriesOptions:l[10],dispatch:l[24],renderer:l[6],connectGroup:l[12],xAxisLabelOverflow:l[13],seriesColors:l[19],theme:l[20]})),i=!0)},p(s,r){r[0]&8&&v(e,"height",s[3]),r[0]&16&&v(e,"width",s[4]),r[0]&32768&&v(e,"display",s[15]?"none":"inherit"),t&&Nt(t.update)&&r[0]&35141185&&t.update.call(null,{config:s[0],...s[25],echartsOptions:s[9],seriesOptions:s[10],dispatch:s[24],renderer:s[6],connectGroup:s[12],xAxisLabelOverflow:s[13],seriesColors:s[19],theme:s[20]})},i:be,o:be,d(s){s&&_(e),i=!1,n()}}}function or(l){let e,t;return e=new sr({props:{height:l[3]}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n[0]&8&&(s.height=i[3]),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function an(l){let e,t,i,n=l[8]&&un(l),s=l[5]&&l[7]&&fn(l);return{c(){e=K("div"),n&&n.c(),t=$(),s&&s.c(),this.h()},l(r){e=X(r,"DIV",{class:!0});var o=le(e);n&&n.l(o),t=x(o),s&&s.l(o),o.forEach(_),this.h()},h(){k(e,"class","chart-footer svelte-19r8f8")},m(r,o){D(r,e,o),n&&n.m(e,null),Q(e,t),s&&s.m(e,null),i=!0},p(r,o){r[8]?n?(n.p(r,o),o[0]&256&&F(n,1)):(n=un(r),n.c(),F(n,1),n.m(e,t)):n&&(Ue(),H(n,1,1,()=>{n=null}),ve()),r[5]&&r[7]?s?(s.p(r,o),o[0]&160&&F(s,1)):(s=fn(r),s.c(),F(s,1),s.m(e,null)):s&&(Ue(),H(s,1,1,()=>{s=null}),ve())},i(r){i||(F(n),F(s),i=!0)},o(r){H(n),H(s),i=!1},d(r){r&&_(e),n&&n.d(),s&&s.d()}}}function un(l){let e,t;return e=new gl({props:{text:"Save Image",class:"download-button",downloadData:l[32],display:l[17],queryID:l[1],$$slots:{default:[ar]},$$scope:{ctx:l}}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n[0]&16384&&(s.downloadData=i[32]),n[0]&131072&&(s.display=i[17]),n[0]&2&&(s.queryID=i[1]),n[1]&32&&(s.$$scope={dirty:n,ctx:i}),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function ar(l){let e,t,i,n;return{c(){e=xt("svg"),t=xt("rect"),i=xt("circle"),n=xt("path"),this.h()},l(s){e=pt(s,"svg",{xmlns:!0,width:!0,height:!0,viewBox:!0,fill:!0,stroke:!0,"stroke-width":!0,"stroke-linecap":!0,"stroke-linejoin":!0});var r=le(e);t=pt(r,"rect",{x:!0,y:!0,width:!0,height:!0,rx:!0}),le(t).forEach(_),i=pt(r,"circle",{cx:!0,cy:!0,r:!0}),le(i).forEach(_),n=pt(r,"path",{d:!0}),le(n).forEach(_),r.forEach(_),this.h()},h(){k(t,"x","3"),k(t,"y","3"),k(t,"width","18"),k(t,"height","18"),k(t,"rx","2"),k(i,"cx","8.5"),k(i,"cy","8.5"),k(i,"r","1.5"),k(n,"d","M20.4 14.5L16 10 4 20"),k(e,"xmlns","http://www.w3.org/2000/svg"),k(e,"width","12"),k(e,"height","12"),k(e,"viewBox","0 0 24 24"),k(e,"fill","none"),k(e,"stroke","#000"),k(e,"stroke-width","2"),k(e,"stroke-linecap","round"),k(e,"stroke-linejoin","round")},m(s,r){D(s,e,r),Q(e,t),Q(e,i),Q(e,n)},p:be,d(s){s&&_(e)}}}function fn(l){let e,t;return e=new gl({props:{text:"Download Data",data:l[5],queryID:l[1],class:"download-button",display:l[17]}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n[0]&32&&(s.data=i[5]),n[0]&2&&(s.queryID=i[1]),n[0]&131072&&(s.display=i[17]),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function dn(l){let e,t;return e=new Jn({props:{source:JSON.stringify(l[0],void 0,3),copyToClipboard:!0,$$slots:{default:[ur]},$$scope:{ctx:l}}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n[0]&1&&(s.source=JSON.stringify(i[0],void 0,3)),n[0]&1|n[1]&32&&(s.$$scope={dirty:n,ctx:i}),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function ur(l){let e=JSON.stringify(l[0],void 0,3)+"",t;return{c(){t=Ne(e)},l(i){t=Re(i,e)},m(i,n){D(i,t,n)},p(i,n){n[0]&1&&e!==(e=JSON.stringify(i[0],void 0,3)+"")&&He(t,e)},d(i){i&&_(t)}}}function hn(l){let e,t,i,n;return{c(){e=K("div"),this.h()},l(s){e=X(s,"DIV",{class:!0,style:!0}),le(e).forEach(_),this.h()},h(){k(e,"class","chart svelte-19r8f8"),v(e,"display","none"),v(e,"visibility","visible"),v(e,"height",l[3]),v(e,"width","666px"),v(e,"margin-left","0"),v(e,"margin-top","15px"),v(e,"margin-bottom","15px"),v(e,"overflow","visible")},m(s,r){D(s,e,r),i||(n=Rt(t=Zs.call(null,e,{config:l[0],...l[25],echartsOptions:l[9],seriesOptions:l[10],seriesColors:l[19],queryID:l[1],evidenceChartTitle:l[2],theme:l[20],backgroundColor:l[21].colors["base-100"]})),i=!0)},p(s,r){r[0]&8&&v(e,"height",s[3]),t&&Nt(t.update)&&r[0]&37225991&&t.update.call(null,{config:s[0],...s[25],echartsOptions:s[9],seriesOptions:s[10],seriesColors:s[19],queryID:s[1],evidenceChartTitle:s[2],theme:s[20],backgroundColor:s[21].colors["base-100"]})},d(s){s&&_(e),i=!1,n()}}}function fr(l){let e,t,i,n,s,r,o,a,u,d,h=!l[16]&&on(l);i=new ir({props:{config:l[0],height:l[3],width:l[4],copying:l[15],printing:l[16],echartsOptions:l[9],seriesOptions:l[10],seriesColors:l[18]}});let g=(l[7]||l[8])&&an(l),C=l[11]&&!l[16]&&dn(l),S=l[14]&&hn(l);return{c(){e=K("div"),h&&h.c(),t=$(),Se(i.$$.fragment),n=$(),g&&g.c(),s=$(),C&&C.c(),r=$(),S&&S.c(),o=Ge(),this.h()},l(f){e=X(f,"DIV",{role:!0,class:!0});var T=le(e);h&&h.l(T),t=x(T),we(i.$$.fragment,T),n=x(T),g&&g.l(T),s=x(T),C&&C.l(T),T.forEach(_),r=x(f),S&&S.l(f),o=Ge(),this.h()},h(){k(e,"role","none"),k(e,"class","chart-container mt-2 mb-3 svelte-19r8f8")},m(f,T){D(f,e,T),h&&h.m(e,null),Q(e,t),ke(i,e,null),Q(e,n),g&&g.m(e,null),Q(e,s),C&&C.m(e,null),D(f,r,T),S&&S.m(f,T),D(f,o,T),a=!0,u||(d=[Ve(window,"copy",l[27]),Ve(window,"beforeprint",l[28]),Ve(window,"afterprint",l[29]),Ve(window,"export-beforeprint",l[30]),Ve(window,"export-afterprint",l[31]),Ve(e,"mouseenter",l[33]),Ve(e,"mouseleave",l[34])],u=!0)},p(f,T){f[16]?h&&(Ue(),H(h,1,1,()=>{h=null}),ve()):h?(h.p(f,T),T[0]&65536&&F(h,1)):(h=on(f),h.c(),F(h,1),h.m(e,t));const E={};T[0]&1&&(E.config=f[0]),T[0]&8&&(E.height=f[3]),T[0]&16&&(E.width=f[4]),T[0]&32768&&(E.copying=f[15]),T[0]&65536&&(E.printing=f[16]),T[0]&512&&(E.echartsOptions=f[9]),T[0]&1024&&(E.seriesOptions=f[10]),T[0]&262144&&(E.seriesColors=f[18]),i.$set(E),f[7]||f[8]?g?(g.p(f,T),T[0]&384&&F(g,1)):(g=an(f),g.c(),F(g,1),g.m(e,s)):g&&(Ue(),H(g,1,1,()=>{g=null}),ve()),f[11]&&!f[16]?C?(C.p(f,T),T[0]&67584&&F(C,1)):(C=dn(f),C.c(),F(C,1),C.m(e,null)):C&&(Ue(),H(C,1,1,()=>{C=null}),ve()),f[14]?S?S.p(f,T):(S=hn(f),S.c(),S.m(o.parentNode,o)):S&&(S.d(1),S=null)},i(f){a||(F(h),F(i.$$.fragment,f),F(g),F(C),a=!0)},o(f){H(h),H(i.$$.fragment,f),H(g),H(C),a=!1},d(f){f&&(_(e),_(r),_(o)),h&&h.d(),ge(i),g&&g.d(),C&&C.d(),S&&S.d(f),u=!1,bi(d)}}}function dr(l,e,t){let i;const n=["config","queryID","evidenceChartTitle","height","width","data","renderer","downloadableData","downloadableImage","echartsOptions","seriesOptions","printEchartsConfig","seriesColors","connectGroup","xAxisLabelOverflow"];let s=Fl(e,n),r,o=be,a=()=>(o(),o=lt(i,Y=>t(19,r=Y)),i),u,d;l.$$.on_destroy.push(()=>o());const{activeAppearance:h,theme:g,resolveColorsObject:C}=_t();xe(l,h,Y=>t(20,u=Y)),xe(l,g,Y=>t(21,d=Y));let{config:S=void 0}=e,{queryID:f=void 0}=e,{evidenceChartTitle:T=void 0}=e,{height:E="291px"}=e,{width:q="100%"}=e,{data:A}=e,{renderer:p=void 0}=e,{downloadableData:Z=void 0}=e,{downloadableImage:J=void 0}=e,{echartsOptions:j=void 0}=e,{seriesOptions:M=void 0}=e,{printEchartsConfig:N}=e,{seriesColors:c=void 0}=e,{connectGroup:U=void 0}=e,{xAxisLabelOverflow:L=void 0}=e;const R=Un();let B=!1,ie=!1,V=!1,oe=!1;const P=()=>{t(15,ie=!0),vn(),setTimeout(()=>{t(15,ie=!1)},0)},ne=()=>t(16,V=!0),ee=()=>t(16,V=!1),G=()=>t(16,V=!0),W=()=>t(16,V=!1),me=()=>{t(14,B=!0),setTimeout(()=>{t(14,B=!1)},0)},ae=()=>t(17,oe=!0),Oe=()=>t(17,oe=!1);return l.$$set=Y=>{e=ci(ci({},e),cl(Y)),t(25,s=Fl(e,n)),"config"in Y&&t(0,S=Y.config),"queryID"in Y&&t(1,f=Y.queryID),"evidenceChartTitle"in Y&&t(2,T=Y.evidenceChartTitle),"height"in Y&&t(3,E=Y.height),"width"in Y&&t(4,q=Y.width),"data"in Y&&t(5,A=Y.data),"renderer"in Y&&t(6,p=Y.renderer),"downloadableData"in Y&&t(7,Z=Y.downloadableData),"downloadableImage"in Y&&t(8,J=Y.downloadableImage),"echartsOptions"in Y&&t(9,j=Y.echartsOptions),"seriesOptions"in Y&&t(10,M=Y.seriesOptions),"printEchartsConfig"in Y&&t(11,N=Y.printEchartsConfig),"seriesColors"in Y&&t(26,c=Y.seriesColors),"connectGroup"in Y&&t(12,U=Y.connectGroup),"xAxisLabelOverflow"in Y&&t(13,L=Y.xAxisLabelOverflow)},l.$$.update=()=>{l.$$.dirty[0]&67108864&&a(t(18,i=C(c)))},[S,f,T,E,q,A,p,Z,J,j,M,N,U,L,B,ie,V,oe,i,r,u,d,h,g,R,s,c,P,ne,ee,G,W,me,ae,Oe]}class hr extends Xe{constructor(e){super(),Ke(this,e,dr,fr,Ye,{config:0,queryID:1,evidenceChartTitle:2,height:3,width:4,data:5,renderer:6,downloadableData:7,downloadableImage:8,echartsOptions:9,seriesOptions:10,printEchartsConfig:11,seriesColors:26,connectGroup:12,xAxisLabelOverflow:13},null,[-1,-1])}}function yi(l,e){const t=new Set(l.map(i=>i[e]));return Array.from(t)}function cr(l,e){return It(l,pn({count:xn(e)}))[0].count}function mr(l,e,t){let i;if(typeof t!="object")i=It(l,Bl(e,jl({xTotal:ql(t)})),ul({percentOfX:Yl(t,"xTotal")}),Gl({percentOfX:t+"_pct"}));else{i=It(l,ul({valueSum:0}));for(let n=0;n<i.length;n++){i[n].valueSum=0;for(let s=0;s<t.length;s++)i[n].valueSum=i[n].valueSum+i[n][t[s]]}i=It(i,Bl(e,jl({xTotal:ql("valueSum")})));for(let n=0;n<t.length;n++)i=It(i,ul({percentOfX:Yl(t[n],"xTotal")}),Gl({percentOfX:t[n]+"_pct"}))}return i}function fl(l,e,t){return[...l].sort((i,n)=>(i[e]<n[e]?-1:1)*(t?1:-1))}function In(l,e,t){const i=e+t;return l%i<e?0:1}function _r(l){let e,t;return e=new Tn({props:{error:l[14],title:l[8]}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n[0]&16384&&(s.error=i[14]),n[0]&256&&(s.title=i[8]),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function yr(l){let e,t,i;const n=l[136].default,s=Ni(n,l,l[135],null);return t=new hr({props:{config:l[20],height:l[15],width:l[13],data:l[0],queryID:l[6],evidenceChartTitle:l[7],showAllXAxisLabels:l[1],swapXY:l[3],echartsOptions:l[9],seriesOptions:l[10],printEchartsConfig:l[2],renderer:l[11],downloadableData:l[4],downloadableImage:l[5],connectGroup:l[12],xAxisLabelOverflow:l[23],seriesColors:l[16]}}),{c(){s&&s.c(),e=$(),Se(t.$$.fragment)},l(r){s&&s.l(r),e=x(r),we(t.$$.fragment,r)},m(r,o){s&&s.m(r,o),D(r,e,o),ke(t,r,o),i=!0},p(r,o){s&&s.p&&(!i||o[4]&2048)&&Fi(s,n,r,r[135],i?zi(n,r[135],o,null):Pi(r[135]),null);const a={};o[0]&1048576&&(a.config=r[20]),o[0]&32768&&(a.height=r[15]),o[0]&8192&&(a.width=r[13]),o[0]&1&&(a.data=r[0]),o[0]&64&&(a.queryID=r[6]),o[0]&128&&(a.evidenceChartTitle=r[7]),o[0]&2&&(a.showAllXAxisLabels=r[1]),o[0]&8&&(a.swapXY=r[3]),o[0]&512&&(a.echartsOptions=r[9]),o[0]&1024&&(a.seriesOptions=r[10]),o[0]&4&&(a.printEchartsConfig=r[2]),o[0]&2048&&(a.renderer=r[11]),o[0]&16&&(a.downloadableData=r[4]),o[0]&32&&(a.downloadableImage=r[5]),o[0]&4096&&(a.connectGroup=r[12]),o[0]&65536&&(a.seriesColors=r[16]),t.$set(a)},i(r){i||(F(s,r),F(t.$$.fragment,r),i=!0)},o(r){H(s,r),H(t.$$.fragment,r),i=!1},d(r){r&&_(e),s&&s.d(r),ge(t,r)}}}function br(l){let e,t,i,n;const s=[yr,_r],r=[];function o(a,u){return a[14]?1:0}return e=o(l),t=r[e]=s[e](l),{c(){t.c(),i=Ge()},l(a){t.l(a),i=Ge()},m(a,u){r[e].m(a,u),D(a,i,u),n=!0},p(a,u){let d=e;e=o(a),e===d?r[e].p(a,u):(Ue(),H(r[d],1,1,()=>{r[d]=null}),ve(),t=r[e],t?t.p(a,u):(t=r[e]=s[e](a),t.c()),F(t,1),t.m(i.parentNode,i))},i(a){n||(F(t),n=!0)},o(a){H(t),n=!1},d(a){a&&_(i),r[e].d(a)}}}function gr(l,e,t){let i,n,s,r,o,a=be,u=()=>(a(),a=lt(s,b=>t(131,o=b)),s),d,h,g=be,C=()=>(g(),g=lt(n,b=>t(133,h=b)),n),S,f=be,T=()=>(f(),f=lt(i,b=>t(134,S=b)),i),E;l.$$.on_destroy.push(()=>a()),l.$$.on_destroy.push(()=>g()),l.$$.on_destroy.push(()=>f());let{$$slots:q={},$$scope:A}=e,p=_l({}),Z=_l({});xe(l,Z,b=>t(20,E=b));const{theme:J,resolveColor:j,resolveColorsObject:M,resolveColorPalette:N}=_t();xe(l,J,b=>t(132,d=b));let{data:c=void 0}=e,{queryID:U=void 0}=e,{x:L=void 0}=e,{y:R=void 0}=e,{y2:B=void 0}=e,{series:ie=void 0}=e,{size:V=void 0}=e,{tooltipTitle:oe=void 0}=e,{showAllXAxisLabels:P=void 0}=e,{printEchartsConfig:ne=!1}=e,ee=!!R,G=!!L,{swapXY:W=!1}=e,{title:me=void 0}=e,{subtitle:ae=void 0}=e,{chartType:Oe="Chart"}=e,{bubble:Y=!1}=e,{hist:se=!1}=e,{boxplot:Ce=!1}=e,Te,{xType:re=void 0}=e,{xAxisTitle:Le="false"}=e,{xBaseline:ue=!0}=e,{xTickMarks:Ie=!1}=e,{xGridlines:Ee=!1}=e,{xAxisLabels:he=!0}=e,{sort:de=!0}=e,{xFmt:_e=void 0}=e,{xMin:ce=void 0}=e,{xMax:ye=void 0}=e,{yLog:fe=!1}=e,{yType:m=fe===!0?"log":"value"}=e,{yLogBase:z=10}=e,{yAxisTitle:O="false"}=e,{yBaseline:Pe=!1}=e,{yTickMarks:ze=!1}=e,{yGridlines:Be=!0}=e,{yAxisLabels:I=!0}=e,{yMin:Fe=void 0}=e,{yMax:je=void 0}=e,{yScale:qe=!1}=e,{yFmt:$e=void 0}=e,{yAxisColor:dt="true"}=e,{y2AxisTitle:Qe="false"}=e,{y2Baseline:nt=!1}=e,{y2TickMarks:et=!1}=e,{y2Gridlines:tt=!0}=e,{y2AxisLabels:st=!0}=e,{y2Min:w=void 0}=e,{y2Max:Ft=void 0}=e,{y2Scale:yt=!1}=e,{y2Fmt:bt=void 0}=e,{y2AxisColor:Pt="true"}=e,{sizeFmt:Et=void 0}=e,{colorPalette:zt="default"}=e,{legend:Ze=void 0}=e,{echartsOptions:ti=void 0}=e,{seriesOptions:ii=void 0}=e,{seriesColors:Bt=void 0}=e,{stackType:qt=void 0}=e,{stacked100:gt=!1}=e,{chartAreaHeight:pe}=e,{renderer:y=void 0}=e,{downloadableData:gi=!0}=e,{downloadableImage:ki=!0}=e,{connectGroup:Tl=void 0}=e,{leftPadding:Bi=void 0}=e,{rightPadding:qi=void 0}=e,{xLabelWrap:li=!1}=e;const Nn=li?"break":"truncate";let De,wi,Si=[],Ut=[],Ui,ni,at,vi,ut,We,ht,Ci,Hi,si,Ti,Gi,Ei,vt,ji,Wi,ri,Ht,Vi,Yi,Xi,Ki,Qi,Zi,Ji,pi,xi,$i,el,Gt,oi,ai,Ai,Oi,tl,il,jt,ll,nl,Li,El,sl,At=[],Wt=!0,ct=[],ui=[],rt,fi,rl,Ot;return l.$$set=b=>{"data"in b&&t(0,c=b.data),"queryID"in b&&t(6,U=b.queryID),"x"in b&&t(24,L=b.x),"y"in b&&t(25,R=b.y),"y2"in b&&t(49,B=b.y2),"series"in b&&t(50,ie=b.series),"size"in b&&t(51,V=b.size),"tooltipTitle"in b&&t(52,oe=b.tooltipTitle),"showAllXAxisLabels"in b&&t(1,P=b.showAllXAxisLabels),"printEchartsConfig"in b&&t(2,ne=b.printEchartsConfig),"swapXY"in b&&t(3,W=b.swapXY),"title"in b&&t(7,me=b.title),"subtitle"in b&&t(53,ae=b.subtitle),"chartType"in b&&t(8,Oe=b.chartType),"bubble"in b&&t(54,Y=b.bubble),"hist"in b&&t(55,se=b.hist),"boxplot"in b&&t(56,Ce=b.boxplot),"xType"in b&&t(26,re=b.xType),"xAxisTitle"in b&&t(27,Le=b.xAxisTitle),"xBaseline"in b&&t(28,ue=b.xBaseline),"xTickMarks"in b&&t(29,Ie=b.xTickMarks),"xGridlines"in b&&t(30,Ee=b.xGridlines),"xAxisLabels"in b&&t(31,he=b.xAxisLabels),"sort"in b&&t(32,de=b.sort),"xFmt"in b&&t(57,_e=b.xFmt),"xMin"in b&&t(58,ce=b.xMin),"xMax"in b&&t(59,ye=b.xMax),"yLog"in b&&t(33,fe=b.yLog),"yType"in b&&t(60,m=b.yType),"yLogBase"in b&&t(61,z=b.yLogBase),"yAxisTitle"in b&&t(34,O=b.yAxisTitle),"yBaseline"in b&&t(35,Pe=b.yBaseline),"yTickMarks"in b&&t(36,ze=b.yTickMarks),"yGridlines"in b&&t(37,Be=b.yGridlines),"yAxisLabels"in b&&t(38,I=b.yAxisLabels),"yMin"in b&&t(62,Fe=b.yMin),"yMax"in b&&t(63,je=b.yMax),"yScale"in b&&t(39,qe=b.yScale),"yFmt"in b&&t(64,$e=b.yFmt),"yAxisColor"in b&&t(65,dt=b.yAxisColor),"y2AxisTitle"in b&&t(40,Qe=b.y2AxisTitle),"y2Baseline"in b&&t(41,nt=b.y2Baseline),"y2TickMarks"in b&&t(42,et=b.y2TickMarks),"y2Gridlines"in b&&t(43,tt=b.y2Gridlines),"y2AxisLabels"in b&&t(44,st=b.y2AxisLabels),"y2Min"in b&&t(66,w=b.y2Min),"y2Max"in b&&t(67,Ft=b.y2Max),"y2Scale"in b&&t(45,yt=b.y2Scale),"y2Fmt"in b&&t(68,bt=b.y2Fmt),"y2AxisColor"in b&&t(69,Pt=b.y2AxisColor),"sizeFmt"in b&&t(70,Et=b.sizeFmt),"colorPalette"in b&&t(71,zt=b.colorPalette),"legend"in b&&t(46,Ze=b.legend),"echartsOptions"in b&&t(9,ti=b.echartsOptions),"seriesOptions"in b&&t(10,ii=b.seriesOptions),"seriesColors"in b&&t(72,Bt=b.seriesColors),"stackType"in b&&t(73,qt=b.stackType),"stacked100"in b&&t(74,gt=b.stacked100),"chartAreaHeight"in b&&t(47,pe=b.chartAreaHeight),"renderer"in b&&t(11,y=b.renderer),"downloadableData"in b&&t(4,gi=b.downloadableData),"downloadableImage"in b&&t(5,ki=b.downloadableImage),"connectGroup"in b&&t(12,Tl=b.connectGroup),"leftPadding"in b&&t(75,Bi=b.leftPadding),"rightPadding"in b&&t(76,qi=b.rightPadding),"xLabelWrap"in b&&t(48,li=b.xLabelWrap),"$$scope"in b&&t(135,A=b.$$scope)},l.$$.update=()=>{var b,Al,Ol,Ll,Il,Dl;if(l.$$.dirty[0]&4&&t(2,ne=Me(ne)),l.$$.dirty[0]&8&&t(3,W=Me(W)),l.$$.dirty[0]&268435456&&t(28,ue=Me(ue)),l.$$.dirty[0]&536870912&&t(29,Ie=Me(Ie)),l.$$.dirty[0]&1073741824&&t(30,Ee=Me(Ee)),l.$$.dirty[1]&1&&t(31,he=Me(he)),l.$$.dirty[1]&2&&t(32,de=Me(de)),l.$$.dirty[1]&4&&t(33,fe=Me(fe)),l.$$.dirty[1]&16&&t(35,Pe=Me(Pe)),l.$$.dirty[1]&32&&t(36,ze=Me(ze)),l.$$.dirty[1]&64&&t(37,Be=Me(Be)),l.$$.dirty[1]&128&&t(38,I=Me(I)),l.$$.dirty[1]&256&&t(39,qe=Me(qe)),l.$$.dirty[2]&8&&T(t(19,i=j(dt))),l.$$.dirty[1]&1024&&t(41,nt=Me(nt)),l.$$.dirty[1]&2048&&t(42,et=Me(et)),l.$$.dirty[1]&4096&&t(43,tt=Me(tt)),l.$$.dirty[1]&8192&&t(44,st=Me(st)),l.$$.dirty[1]&16384&&t(45,yt=Me(yt)),l.$$.dirty[2]&128&&C(t(18,n=j(Pt))),l.$$.dirty[2]&512&&u(t(17,s=N(zt))),l.$$.dirty[2]&1024&&t(16,r=M(Bt)),l.$$.dirty[0]&16&&t(4,gi=Me(gi)),l.$$.dirty[0]&32&&t(5,ki=Me(ki)),l.$$.dirty[1]&131072&&t(48,li=Me(li)),l.$$.dirty[0]&2130731403|l.$$.dirty[1]&2147352575|l.$$.dirty[2]&2147481975|l.$$.dirty[3]&2147483647|l.$$.dirty[4]&2047)try{if(t(14,fi=void 0),t(124,At=[]),t(83,Ut=[]),t(126,ct=[]),t(127,ui=[]),t(85,ni=[]),t(77,ee=!!R),t(78,G=!!L),Ul(c),t(80,De=Ri(c)),t(81,wi=Object.keys(De)),G||t(24,L=wi[0]),!ee){t(82,Si=wi.filter(function(te){return![L,ie,V].includes(te)}));for(let te=0;te<Si.length;te++)t(85,ni=Si[te]),t(84,Ui=De[ni].type),Ui==="number"&&Ut.push(ni);t(25,R=Ut.length>1?Ut:Ut[0])}Y?t(79,Te={x:L,y:R,size:V}):se?t(79,Te={x:L}):Ce?t(79,Te={}):t(79,Te={x:L,y:R});for(let te in Te)Te[te]==null&&At.push(te);if(At.length===1)throw Error(new Intl.ListFormat().format(At)+" is required");if(At.length>1)throw Error(new Intl.ListFormat().format(At)+" are required");if(gt===!0&&R.includes("_pct")&&Wt===!1)if(typeof R=="object"){for(let te=0;te<R.length;te++)t(25,R[te]=R[te].replace("_pct",""),R);t(125,Wt=!1)}else t(25,R=R.replace("_pct","")),t(125,Wt=!1);if(L&&ct.push(L),R)if(typeof R=="object")for(t(128,rt=0);rt<R.length;t(128,rt++,rt))ct.push(R[rt]);else ct.push(R);if(B)if(typeof B=="object")for(t(128,rt=0);rt<B.length;t(128,rt++,rt))ct.push(B[rt]);else ct.push(B);if(V&&ct.push(V),ie&&ui.push(ie),oe&&ui.push(oe),Ul(c,ct,ui),gt===!0){if(t(0,c=mr(c,L,R)),typeof R=="object"){for(let te=0;te<R.length;te++)t(25,R[te]=R[te]+"_pct",R);t(125,Wt=!1)}else t(25,R=R+"_pct"),t(125,Wt=!1);t(80,De=Ri(c))}switch(t(86,at=De[L].type),at){case"number":t(86,at="value");break;case"string":t(86,at="category");break;case"date":t(86,at="time");break;default:break}if(t(26,re=re==="category"?"category":at),P?t(1,P=P==="true"||P===!0):t(1,P=re==="category"),W&&re!=="category")throw Error("Horizontal charts do not support a value or time-based x-axis. You can either change your SQL query to output string values or set swapXY=false.");if(W&&B)throw Error("Horizontal charts do not support a secondary y-axis. You can either set swapXY=false or remove the y2 prop from your chart.");if(W&&t(26,re="category"),t(87,vi=at==="value"&&re==="category"),t(0,c=de?at==="category"?fl(c,R,!1):fl(c,L,!0):c),at==="time"&&t(0,c=fl(c,L,!0)),t(129,rl=Ri(c,"array")),t(130,Ot=rl.filter(te=>te.type==="date")),t(130,Ot=Ot.map(te=>te.id)),Ot.length>0)for(let te=0;te<Ot.length;te++)t(0,c=$n(c,Ot[te]));_e?t(88,ut=ft(_e,(b=De[L].format)==null?void 0:b.valueType)):t(88,ut=De[L].format),R?$e?typeof R=="object"?t(89,We=ft($e,(Al=De[R[0]].format)==null?void 0:Al.valueType)):t(89,We=ft($e,(Ol=De[R].format)==null?void 0:Ol.valueType)):typeof R=="object"?t(89,We=De[R[0]].format):t(89,We=De[R].format):t(89,We="str"),B&&(bt?typeof B=="object"?t(90,ht=ft(bt,(Ll=De[B[0]].format)==null?void 0:Ll.valueType)):t(90,ht=ft(bt,(Il=De[B].format)==null?void 0:Il.valueType)):typeof B=="object"?t(90,ht=De[B[0]].format):t(90,ht=De[B].format)),V&&(Et?t(91,Ci=ft(Et,(Dl=De[V].format)==null?void 0:Dl.valueType)):t(91,Ci=De[V].format)),t(92,Hi=De[L].columnUnitSummary),R&&(typeof R=="object"?t(93,si=De[R[0]].columnUnitSummary):t(93,si=De[R].columnUnitSummary)),B&&(typeof B=="object"?t(94,Ti=De[B[0]].columnUnitSummary):t(94,Ti=De[B].columnUnitSummary)),t(27,Le=Le==="true"?St(L,ut):Le==="false"?"":Le),t(34,O=O==="true"?typeof R=="object"?"":St(R,We):O==="false"?"":O),t(40,Qe=Qe==="true"?typeof B=="object"?"":St(B,ht):Qe==="false"?"":Qe);let Vt=typeof R=="object"?R.length:1,Ml=ie?cr(c,ie):1,di=Vt*Ml,ol=typeof B=="object"?B.length:B?1:0,al=di+ol;if(Ze!==void 0&&t(46,Ze=Ze==="true"||Ze===!0),t(46,Ze=Ze??al>1),gt===!0&&fe===!0)throw Error("Log axis cannot be used in a 100% stacked chart");if(qt==="stacked"&&al>1&&fe===!0)throw Error("Log axis cannot be used in a stacked chart");let Yt;if(typeof R=="object"){Yt=De[R[0]].columnUnitSummary.min;for(let te=0;te<R.length;te++)De[R[te]].columnUnitSummary.min<Yt&&(Yt=De[R[te]].columnUnitSummary.min)}else R&&(Yt=De[R].columnUnitSummary.min);if(fe===!0&&Yt<=0&&Yt!==null)throw Error("Log axis cannot display values less than or equal to zero");p.update(te=>({...te,data:c,x:L,y:R,y2:B,series:ie,swapXY:W,sort:de,xType:re,xFormat:ut,yFormat:We,y2Format:ht,sizeFormat:Ci,xMismatch:vi,size:V,yMin:Fe,y2Min:w,columnSummary:De,xAxisTitle:Le,yAxisTitle:O,y2AxisTitle:Qe,tooltipTitle:oe,chartAreaHeight:pe,chartType:Oe,yCount:Vt,y2Count:ol})),t(95,Gi=yi(c,L));let Rl;if(W?t(96,Ei={type:m,logBase:z,position:"top",axisLabel:{show:I,hideOverlap:!0,showMaxLabel:!0,formatter(te){return Di(te,We,si)},margin:4},min:Fe,max:je,scale:qe,splitLine:{show:Be},axisLine:{show:Pe,onZero:!1},axisTick:{show:ze},boundaryGap:!1,z:2}):t(96,Ei={type:re,min:ce,max:ye,tooltip:{show:!0,position:"inside",formatter(te){if(te.isTruncated())return te.name}},splitLine:{show:Ee},axisLine:{show:ue},axisTick:{show:Ie},axisLabel:{show:he,hideOverlap:!0,showMaxLabel:re==="category"||re==="value",formatter:re==="time"||re==="category"?!1:function(te){return Di(te,ut,Hi)},margin:6},scale:!0,z:2}),W?t(97,vt={type:re,inverse:"true",splitLine:{show:Ee},axisLine:{show:ue},axisTick:{show:Ie},axisLabel:{show:he,hideOverlap:!0},scale:!0,min:ce,max:ye,z:2}):(t(97,vt={type:m,logBase:z,splitLine:{show:Be},axisLine:{show:Pe,onZero:!1},axisTick:{show:ze},axisLabel:{show:I,hideOverlap:!0,margin:4,formatter(te){return Di(te,We,si)},color:B?S==="true"?o[0]:S!=="false"?S:void 0:void 0},name:O,nameLocation:"end",nameTextStyle:{align:"left",verticalAlign:"top",padding:[0,5,0,0],color:B?S==="true"?o[0]:S!=="false"?S:void 0:void 0},nameGap:6,min:Fe,max:je,scale:qe,boundaryGap:["0%","1%"],z:2}),Rl={type:"value",show:!1,alignTicks:!0,splitLine:{show:tt},axisLine:{show:nt,onZero:!1},axisTick:{show:et},axisLabel:{show:st,hideOverlap:!0,margin:4,formatter(te){return Di(te,ht,Ti)},color:h==="true"?o[di]:h!=="false"?h:void 0},name:Qe,nameLocation:"end",nameTextStyle:{align:"right",verticalAlign:"top",padding:[0,0,0,5],color:h==="true"?o[di]:h!=="false"?h:void 0},nameGap:6,min:w,max:Ft,scale:yt,boundaryGap:["0%","1%"],z:2},t(97,vt=[vt,Rl])),pe){if(t(47,pe=Number(pe)),isNaN(pe))throw Error("chartAreaHeight must be a number");if(pe<=0)throw Error("chartAreaHeight must be a positive number")}else t(47,pe=180);t(100,ri=!!me),t(101,Ht=!!ae),t(102,Vi=Ze*(ie!==null||typeof R=="object"&&R.length>1)),t(103,Yi=O!==""&&W),t(104,Xi=Le!==""&&!W),t(105,Ki=15),t(106,Qi=13),t(107,Zi=6*Ht),t(108,Ji=ri*Ki+Ht*Qi+Zi*Math.max(ri,Ht)),t(109,pi=10),t(110,xi=10),t(111,$i=14),t(112,el=14),t(113,Gt=15),t(113,Gt=Gt*Vi),t(114,oi=7),t(114,oi=oi*Math.max(ri,Ht)),t(115,ai=Ji+oi),t(116,Ai=ai+Gt+el*Yi+pi),t(117,Oi=Xi*$i+xi),t(121,ll=8),t(123,Li=1),W&&(t(122,nl=Gi.length),t(123,Li=Math.max(1,nl/ll))),t(118,tl=pe*Li+Ai+Oi),t(119,il=ai+Gt+7),t(15,El=tl+"px"),t(13,sl="100%"),t(120,jt=W?O:Le),jt!==""&&t(120,jt=jt+" →"),t(98,ji={id:"horiz-axis-title",type:"text",style:{text:jt,textAlign:"right",fill:d.colors["base-content-muted"]},cursor:"auto",right:W?"2%":"3%",top:W?il:null,bottom:W?null:"2%"}),t(99,Wi={title:{text:me,subtext:ae,subtextStyle:{width:sl}},tooltip:{trigger:"axis",show:!0,formatter(te){let Xt,Kt,Qt,Ii;if(al>1){Kt=te[0].value[W?1:0],Xt=`<span id="tooltip" style='font-weight: 600;'>${Je(Kt,ut)}</span>`;for(let Lt=te.length-1;Lt>=0;Lt--)te[Lt].seriesName!=="stackTotal"&&(Qt=te[Lt].value[W?0:1],Xt=Xt+`<br> <span style='font-size: 11px;'>${te[Lt].marker} ${te[Lt].seriesName}<span/><span style='float:right; margin-left: 10px; font-size: 12px;'>${Je(Qt,In(te[Lt].componentIndex,Vt,ol)===0?We:ht)}</span>`)}else re==="value"?(Kt=te[0].value[W?1:0],Qt=te[0].value[W?0:1],Ii=te[0].seriesName,Xt=`<span id="tooltip" style='font-weight: 600;'>${St(L,ut)}: </span><span style='float:right; margin-left: 10px;'>${Je(Kt,ut)}</span><br/><span style='font-weight: 600;'>${St(Ii,We)}: </span><span style='float:right; margin-left: 10px;'>${Je(Qt,We)}</span>`):(Kt=te[0].value[W?1:0],Qt=te[0].value[W?0:1],Ii=te[0].seriesName,Xt=`<span id="tooltip" style='font-weight: 600;'>${Je(Kt,ut)}</span><br/><span>${St(Ii,We)}: </span><span style='float:right; margin-left: 10px;'>${Je(Qt,We)}</span>`);return Xt},confine:!0,axisPointer:{type:"shadow"},extraCssText:'box-shadow: 0 3px 6px rgba(0,0,0,.15); box-shadow: 0 2px 4px rgba(0,0,0,.12); z-index: 1; font-feature-settings: "cv02", "tnum";',order:"valueDesc"},legend:{show:Ze,type:"scroll",top:ai,padding:[0,0,0,0],data:[]},grid:{left:Bi??(W?"1%":"0.8%"),right:qi??(W?"4%":"3%"),bottom:Oi,top:Ai,containLabel:!0},xAxis:Ei,yAxis:vt,series:[],animation:!0,graphic:ji,color:o}),Z.update(()=>Wi)}catch(Vt){if(t(14,fi=Vt.message),console.error("\x1B[31m%s\x1B[0m",`Error in ${Oe}: ${Vt.message}`),es)throw fi;p.update(di=>({...di,error:fi}))}l.$$.dirty[0]&1},ml(Sl,p),ml(Cl,Z),[c,P,ne,W,gi,ki,U,me,Oe,ti,ii,y,Tl,sl,fi,El,r,s,n,i,E,Z,J,Nn,L,R,re,Le,ue,Ie,Ee,he,de,fe,O,Pe,ze,Be,I,qe,Qe,nt,et,tt,st,yt,Ze,pe,li,B,ie,V,oe,ae,Y,se,Ce,_e,ce,ye,m,z,Fe,je,$e,dt,w,Ft,bt,Pt,Et,zt,Bt,qt,gt,Bi,qi,ee,G,Te,De,wi,Si,Ut,Ui,ni,at,vi,ut,We,ht,Ci,Hi,si,Ti,Gi,Ei,vt,ji,Wi,ri,Ht,Vi,Yi,Xi,Ki,Qi,Zi,Ji,pi,xi,$i,el,Gt,oi,ai,Ai,Oi,tl,il,jt,ll,nl,Li,At,Wt,ct,ui,rt,rl,Ot,o,d,h,S,A,q]}class kr extends Xe{constructor(e){super(),Ke(this,e,gr,br,Ye,{data:0,queryID:6,x:24,y:25,y2:49,series:50,size:51,tooltipTitle:52,showAllXAxisLabels:1,printEchartsConfig:2,swapXY:3,title:7,subtitle:53,chartType:8,bubble:54,hist:55,boxplot:56,xType:26,xAxisTitle:27,xBaseline:28,xTickMarks:29,xGridlines:30,xAxisLabels:31,sort:32,xFmt:57,xMin:58,xMax:59,yLog:33,yType:60,yLogBase:61,yAxisTitle:34,yBaseline:35,yTickMarks:36,yGridlines:37,yAxisLabels:38,yMin:62,yMax:63,yScale:39,yFmt:64,yAxisColor:65,y2AxisTitle:40,y2Baseline:41,y2TickMarks:42,y2Gridlines:43,y2AxisLabels:44,y2Min:66,y2Max:67,y2Scale:45,y2Fmt:68,y2AxisColor:69,sizeFmt:70,colorPalette:71,legend:46,echartsOptions:9,seriesOptions:10,seriesColors:72,stackType:73,stacked100:74,chartAreaHeight:47,renderer:11,downloadableData:4,downloadableImage:5,connectGroup:12,leftPadding:75,rightPadding:76,xLabelWrap:48},null,[-1,-1,-1,-1,-1])}}function wr(l){let e;const t=l[7].default,i=Ni(t,l,l[8],null);return{c(){i&&i.c()},l(n){i&&i.l(n)},m(n,s){i&&i.m(n,s),e=!0},p(n,s){i&&i.p&&(!e||s&256)&&Fi(i,t,n,n[8],e?zi(t,n[8],s,null):Pi(n[8]),null)},i(n){e||(F(i,n),e=!0)},o(n){H(i,n),e=!1},d(n){i&&i.d(n)}}}function Sr(l){let e,t;const i=[l[5],{data:mt.isQuery(l[11])?Array.from(l[11]):l[11]},{queryID:l[6]}];let n={$$slots:{default:[wr]},$$scope:{ctx:l}};for(let s=0;s<i.length;s+=1)n=ci(n,i[s]);return e=new kr({props:n}),{c(){Se(e.$$.fragment)},l(s){we(e.$$.fragment,s)},m(s,r){ke(e,s,r),t=!0},p(s,r){const o=r&2144?is(i,[r&32&&ls(s[5]),r&2048&&{data:mt.isQuery(s[11])?Array.from(s[11]):s[11]},r&64&&{queryID:s[6]}]):{};r&256&&(o.$$scope={dirty:r,ctx:s}),e.$set(o)},i(s){t||(F(e.$$.fragment,s),t=!0)},o(s){H(e.$$.fragment,s),t=!1},d(s){ge(e,s)}}}function Cr(l){let e,t;return e=new ns({props:{slot:"empty",emptyMessage:l[2],emptySet:l[1],chartType:l[5].chartType,isInitial:l[4]}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n&4&&(s.emptyMessage=i[2]),n&2&&(s.emptySet=i[1]),n&32&&(s.chartType=i[5].chartType),n&16&&(s.isInitial=i[4]),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function Tr(l){let e,t;return e=new Tn({props:{slot:"error",title:l[5].chartType,error:l[11].error.message}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n&32&&(s.title=i[5].chartType),n&2048&&(s.error=i[11].error.message),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function Er(l){let e,t;return e=new ts({props:{data:l[0],height:l[3],$$slots:{error:[Tr,({loaded:i})=>({11:i}),({loaded:i})=>i?2048:0],empty:[Cr],default:[Sr,({loaded:i})=>({11:i}),({loaded:i})=>i?2048:0]},$$scope:{ctx:l}}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,[n]){const s={};n&1&&(s.data=i[0]),n&8&&(s.height=i[3]),n&2358&&(s.$$scope={dirty:n,ctx:i}),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function Ar(l,e,t){let i,{$$slots:n={},$$scope:s}=e,{data:r}=e;const o=mt.isQuery(r)?r.hash:void 0;let a=(r==null?void 0:r.hash)===o,{emptySet:u=void 0}=e,{emptyMessage:d=void 0}=e,{height:h=200}=e,g=r==null?void 0:r.id;return l.$$set=C=>{t(10,e=ci(ci({},e),cl(C))),"data"in C&&t(0,r=C.data),"emptySet"in C&&t(1,u=C.emptySet),"emptyMessage"in C&&t(2,d=C.emptyMessage),"height"in C&&t(3,h=C.height),"$$scope"in C&&t(8,s=C.$$scope)},l.$$.update=()=>{l.$$.dirty&1&&t(4,a=(r==null?void 0:r.hash)===o),t(5,i={...Object.fromEntries(Object.entries(e).filter(([,C])=>C!==void 0))})},e=cl(e),[r,u,d,h,a,i,g,n,s]}class Dn extends Xe{constructor(e){super(),Ke(this,e,Ar,Er,Ye,{data:0,emptySet:1,emptyMessage:2,height:3})}}function Mn(l,e,t,i,n,s,r,o,a,u,d=void 0,h=void 0,g=void 0,C=void 0){function S(c,U,L,R){let B={name:U,data:c,yAxisIndex:L};return B={...R,...B},B}let f,T,E,q=[],A,p,Z,J,j;function M(c,U){const L=[];function R(ie){return typeof ie>"u"}function B(ie,V){R(ie)||(Array.isArray(ie)?ie.forEach(oe=>L.push([oe,V])):L.push([ie,V]))}return B(c,0),B(U,1),L}let N=M(t,g);if(i!=null&&N.length===1)for(J=yi(l,i),f=0;f<J.length;f++){if(p=l.filter(c=>c[i]===J[f]),n?A=p.map(c=>[c[N[0][0]],o?c[e].toString():c[e]]):A=p.map(c=>[o?c[e].toString():c[e],c[N[0][0]]]),d){let c=p.map(U=>U[d]);A.forEach((U,L)=>U.push(c[L]))}if(h){let c=p.map(U=>U[h]);A.forEach((U,L)=>U.push(c[L]))}Z=J[f]??"null",j=N[0][1],E=S(A,Z,j,s),q.push(E)}if(i!=null&&N.length>1)for(J=yi(l,i),f=0;f<J.length;f++)for(p=l.filter(c=>c[i]===J[f]),T=0;T<N.length;T++){if(n?A=p.map(c=>[c[N[T][0]],o?c[e].toString():c[e]]):A=p.map(c=>[o?c[e].toString():c[e],c[N[T][0]]]),d){let c=p.map(U=>U[d]);A.forEach((U,L)=>U.push(c[L]))}if(h){let c=p.map(U=>U[h]);A.forEach((U,L)=>U.push(c[L]))}Z=(J[f]??"null")+" - "+a[N[T][0]].title,j=N[T][1],E=S(A,Z,j,s),q.push(E)}if(i==null&&N.length>1)for(f=0;f<N.length;f++){if(n?A=l.map(c=>[c[N[f][0]],o?c[e].toString():c[e]]):A=l.map(c=>[o?c[e].toString():c[e],c[N[f][0]]]),d){let c=l.map(U=>U[d]);A.forEach((U,L)=>U.push(c[L]))}if(h){let c=l.map(U=>U[h]);A.forEach((U,L)=>U.push(c[L]))}Z=a[N[f][0]].title,j=N[f][1],E=S(A,Z,j,s),q.push(E)}if(i==null&&N.length===1){if(n?A=l.map(c=>[c[N[0][0]],o?c[e].toString():c[e]]):A=l.map(c=>[o?c[e].toString():c[e],c[N[0][0]]]),d){let c=l.map(U=>U[d]);A.forEach((U,L)=>U.push(c[L]))}if(h){let c=l.map(U=>U[h]);A.forEach((U,L)=>U.push(c[L]))}Z=a[N[0][0]].title,j=N[0][1],E=S(A,Z,j,s),q.push(E)}return u&&q.sort((c,U)=>u.indexOf(c.name)-u.indexOf(U.name)),C&&q.forEach(c=>{c.name=ss(c.name,C)}),q}function cn(l,e){let t={};if(typeof e=="object")for(let i=0;i<e.length;i++)t[e[i]]=0;else t[e]=0;return l=It(l,An(t)),l}function Or(l){let e=[];for(let t=1;t<l.length;t++)e.push(l[t]-l[t-1]);return e}function Rn(l,e){return(typeof l!="number"||isNaN(l))&&(l=0),(typeof e!="number"||isNaN(e))&&(e=0),l=Math.abs(l),e=Math.abs(e),e<=.01?l:Rn(e,l%e)}function Lr(l,e){if(!Array.isArray(l))throw new TypeError("Cannot calculate extent of non-array value.");let t,i;for(const n of l)typeof n=="number"&&(t===void 0?n>=n&&(t=i=n):(t>n&&(t=n),i<n&&(i=n)));return[t,i]}function Ir(l,e){let[t,i]=Lr(l);const n=[];let s=t;for(;s<=i;)n.push(Math.round((s+Number.EPSILON)*1e8)/1e8),s+=e;return n}function Dr(l){if(l.length<=1)return;l.sort(function(t,i){return t-i}),l=l.map(function(t){return t*1e8}),l=Or(l);let e=l.reduce((t,i)=>Rn(t,i))/1e8;return e=Math.round((e+Number.EPSILON)*1e8)/1e8,e}function yl(l,e,t,i,n=!1,s=!1){var C;let r=!1;const o=l.map(S=>Object.assign({},S,{[e]:S[e]instanceof Date?(r=!0,S[e].toISOString()):S[e]})).filter(S=>S[e]!==void 0&&S[e]!==null),a=Array.from(o).reduce((S,f)=>(f[e]instanceof Date&&(f[e]=f[e].toISOString(),r=!0),i?(S[f[i]??"null"]||(S[f[i]??"null"]=[]),S[f[i]??"null"].push(f)):(S.default||(S.default=[]),S.default.push(f)),S),{}),u={};let d;const h=((C=o.find(S=>S&&S[e]!==null&&S[e]!==void 0))==null?void 0:C[e])??null;switch(typeof h){case"object":throw h===null?new Error(`Column '${e}' is entirely null. Column must contain at least one non-null value.`):new Error("Unexpected object property, expected string, date, or number");case"number":if(d=yi(o,e),s){const S=Dr(d);u[e]=Ir(d,S)}break;case"string":d=yi(o,e),u[e]=d;break}const g=[];for(const S of Object.values(a)){const f=i?{[i]:null}:{};if(n)if(t instanceof Array)for(let E=0;E<t.length;E++)f[t[E]]=0;else f[t]=0;else if(t instanceof Array)for(let E=0;E<t.length;E++)f[t[E]]=null;else f[t]=null;i&&(u[i]=i);const T=[];Object.keys(u).length===0?T.push(Wl([e],f)):T.push(Wl(u,f)),g.push(It(S,...T))}return r?g.flat().map(S=>({...S,[e]:new Date(S[e])})):g.flat()}function Mr(l,e,t){let i,n,s,r,o,a,u,d,h,g,C,S,f,T,E=be,q=()=>(E(),E=lt(s,O=>t(38,T=O)),s),A,p=be,Z=()=>(p(),p=lt(n,O=>t(39,A=O)),n),J,j=be,M=()=>(j(),j=lt(i,O=>t(40,J=O)),i),N;l.$$.on_destroy.push(()=>E()),l.$$.on_destroy.push(()=>p()),l.$$.on_destroy.push(()=>j());let c=hi(Sl);xe(l,c,O=>t(41,N=O));let U=hi(Cl);const{resolveColor:L}=_t();let{y:R=void 0}=e;const B=!!R;let{series:ie=void 0}=e;const V=!!ie;let{options:oe=void 0}=e,{name:P=void 0}=e,{type:ne="stacked"}=e,{fillColor:ee=void 0}=e,{lineColor:G=void 0}=e,{fillOpacity:W=void 0}=e,{line:me=!0}=e,{markers:ae=!1}=e,{markerShape:Oe="circle"}=e,{markerSize:Y=8}=e,{handleMissing:se="gap"}=e,{step:Ce=!1}=e,{stepPosition:Te="end"}=e,{labels:re=!1}=e,{labelSize:Le=11}=e,{labelPosition:ue="top"}=e,{labelColor:Ie=void 0}=e,{labelFmt:Ee=void 0}=e,he;Ee&&(he=ft(Ee));let{showAllLabels:de=!1}=e,{seriesOrder:_e=void 0}=e,{seriesLabelFmt:ce=void 0}=e,ye;const fe={above:"top",below:"bottom",middle:"inside"},m={above:"right",below:"left",middle:"inside"};let z=a?"right":"top";return wn(()=>{U.update(O=>(O.tooltip={...O.tooltip,order:"seriesDesc"},a?(O.yAxis={...O.yAxis,...f.xAxis},O.xAxis={...O.xAxis,...f.yAxis}):(O.yAxis[0]={...O.yAxis[0],...f.yAxis},O.xAxis={...O.xAxis,...f.xAxis}),ne==="stacked100"&&(a?O.xAxis={...O.xAxis,max:1}:O.yAxis[0]={...O.yAxis[0],max:1}),re&&(O.axisPointer={triggerEmphasis:!1}),O))}),l.$$set=O=>{"y"in O&&t(4,R=O.y),"series"in O&&t(5,ie=O.series),"options"in O&&t(12,oe=O.options),"name"in O&&t(6,P=O.name),"type"in O&&t(13,ne=O.type),"fillColor"in O&&t(14,ee=O.fillColor),"lineColor"in O&&t(15,G=O.lineColor),"fillOpacity"in O&&t(16,W=O.fillOpacity),"line"in O&&t(7,me=O.line),"markers"in O&&t(8,ae=O.markers),"markerShape"in O&&t(17,Oe=O.markerShape),"markerSize"in O&&t(18,Y=O.markerSize),"handleMissing"in O&&t(19,se=O.handleMissing),"step"in O&&t(9,Ce=O.step),"stepPosition"in O&&t(20,Te=O.stepPosition),"labels"in O&&t(10,re=O.labels),"labelSize"in O&&t(21,Le=O.labelSize),"labelPosition"in O&&t(11,ue=O.labelPosition),"labelColor"in O&&t(22,Ie=O.labelColor),"labelFmt"in O&&t(23,Ee=O.labelFmt),"showAllLabels"in O&&t(24,de=O.showAllLabels),"seriesOrder"in O&&t(25,_e=O.seriesOrder),"seriesLabelFmt"in O&&t(26,ce=O.seriesLabelFmt)},l.$$.update=()=>{l.$$.dirty[0]&16384&&M(t(2,i=L(ee))),l.$$.dirty[0]&32768&&Z(t(1,n=L(G))),l.$$.dirty[0]&128&&t(7,me=me==="true"||me===!0),l.$$.dirty[0]&256&&t(8,ae=ae==="true"||ae===!0),l.$$.dirty[0]&512&&t(9,Ce=Ce==="true"||Ce===!0),l.$$.dirty[0]&1024&&t(10,re=re==="true"||re===!0),l.$$.dirty[0]&4194304&&q(t(0,s=L(Ie))),l.$$.dirty[1]&1024&&t(36,r=N.data),l.$$.dirty[1]&1024&&t(35,o=N.x),l.$$.dirty[0]&16|l.$$.dirty[1]&1024&&t(4,R=B?R:N.y),l.$$.dirty[1]&1024&&t(29,a=N.swapXY),l.$$.dirty[1]&1024&&t(37,u=N.yFormat),l.$$.dirty[1]&1024&&t(30,d=N.xType),l.$$.dirty[1]&1024&&t(33,h=N.xMismatch),l.$$.dirty[1]&1024&&t(32,g=N.columnSummary),l.$$.dirty[0]&32|l.$$.dirty[1]&1024&&t(5,ie=V?ie:N.series),l.$$.dirty[0]&1073741936|l.$$.dirty[1]&50&&(!ie&&typeof R!="object"?t(6,P=P??St(R,g[R].title)):(t(28,ye="area"),t(36,r=yl(r,o,R,ie,!1,d==="value")),t(36,r=cn(r,R)),t(30,d=d==="value"?"category":d))),l.$$.dirty[0]&524304|l.$$.dirty[1]&32&&se==="zero"&&t(36,r=cn(r,R)),l.$$.dirty[0]&536872960&&t(11,ue=(a?m[ue]:fe[ue])??z),l.$$.dirty[0]&960434048|l.$$.dirty[1]&960&&t(34,C={type:"line",stack:ye,areaStyle:{color:J,opacity:W},connectNulls:se==="connect",lineStyle:{width:me?1:0,color:A},label:{show:re,formatter(O){return O.value[a?0:1]===0?"":Je(O.value[a?0:1],he??u)},fontSize:Le,color:T,position:ue,padding:3},labelLayout:{hideOverlap:!de},emphasis:{focus:"series"},showSymbol:re||ae,symbol:Oe,symbolSize:re&&!ae?0:Y,step:Ce?Te:!1}),l.$$.dirty[0]&637534320|l.$$.dirty[1]&62&&t(31,S=Mn(r,o,R,ie,a,C,P,h,g,_e,void 0,void 0,void 0,ce)),l.$$.dirty[1]&1&&U.update(O=>(O.series.push(...S),O.legend.data.push(...S.map(Pe=>Pe.name.toString())),O)),l.$$.dirty[0]&4096&&oe&&U.update(O=>({...O,...oe})),l.$$.dirty[0]&1073741824&&(f={yAxis:{boundaryGap:["0%","1%"]},xAxis:{boundaryGap:["4%","4%"],type:d}})},[s,n,i,c,R,ie,P,me,ae,Ce,re,ue,oe,ne,ee,G,W,Oe,Y,se,Te,Le,Ie,Ee,de,_e,ce,he,ye,a,d,S,g,h,C,o,r,u,T,A,J,N]}class Rr extends Xe{constructor(e){super(),Ke(this,e,Mr,null,Ye,{y:4,series:5,options:12,name:6,type:13,fillColor:14,lineColor:15,fillOpacity:16,line:7,markers:8,markerShape:17,markerSize:18,handleMissing:19,step:9,stepPosition:20,labels:10,labelSize:21,labelPosition:11,labelColor:22,labelFmt:23,showAllLabels:24,seriesOrder:25,seriesLabelFmt:26},null,[-1,-1])}}function Nr(l){let e,t,i;e=new Rr({props:{line:l[28],fillColor:l[59],lineColor:l[58],fillOpacity:l[29],handleMissing:l[34],type:l[38],step:l[35],stepPosition:l[36],markers:l[31],markerShape:l[32],markerSize:l[33],labels:l[39],labelSize:l[40],labelPosition:l[41],labelColor:l[56],labelFmt:l[42],showAllLabels:l[43],seriesOrder:l[49],seriesLabelFmt:l[51]}});const n=l[66].default,s=Ni(n,l,l[67],null);return{c(){Se(e.$$.fragment),t=$(),s&&s.c()},l(r){we(e.$$.fragment,r),t=x(r),s&&s.l(r)},m(r,o){ke(e,r,o),D(r,t,o),s&&s.m(r,o),i=!0},p(r,o){const a={};o[0]&268435456&&(a.line=r[28]),o[1]&268435456&&(a.fillColor=r[59]),o[1]&134217728&&(a.lineColor=r[58]),o[0]&536870912&&(a.fillOpacity=r[29]),o[1]&8&&(a.handleMissing=r[34]),o[1]&128&&(a.type=r[38]),o[1]&16&&(a.step=r[35]),o[1]&32&&(a.stepPosition=r[36]),o[1]&1&&(a.markers=r[31]),o[1]&2&&(a.markerShape=r[32]),o[1]&4&&(a.markerSize=r[33]),o[1]&256&&(a.labels=r[39]),o[1]&512&&(a.labelSize=r[40]),o[1]&1024&&(a.labelPosition=r[41]),o[1]&33554432&&(a.labelColor=r[56]),o[1]&2048&&(a.labelFmt=r[42]),o[1]&4096&&(a.showAllLabels=r[43]),o[1]&262144&&(a.seriesOrder=r[49]),o[1]&1048576&&(a.seriesLabelFmt=r[51]),e.$set(a),s&&s.p&&(!i||o[2]&32)&&Fi(s,n,r,r[67],i?zi(n,r[67],o,null):Pi(r[67]),null)},i(r){i||(F(e.$$.fragment,r),F(s,r),i=!0)},o(r){H(e.$$.fragment,r),H(s,r),i=!1},d(r){r&&_(t),ge(e,r),s&&s.d(r)}}}function Fr(l){let e,t;return e=new Dn({props:{data:l[3],x:l[4],y:l[5],xFmt:l[11],yFmt:l[10],series:l[6],xType:l[7],yLog:l[8],yLogBase:l[9],legend:l[14],xAxisTitle:l[15],yAxisTitle:l[16],xGridlines:l[17],yGridlines:l[18],xAxisLabels:l[19],yAxisLabels:l[20],xBaseline:l[21],yBaseline:l[22],xTickMarks:l[23],yTickMarks:l[24],yMin:l[25],yMax:l[26],yScale:l[27],title:l[12],subtitle:l[13],chartType:Pr,sort:l[37],stackType:l[38],stacked100:l[60],chartAreaHeight:l[30],colorPalette:l[57],echartsOptions:l[44],seriesOptions:l[45],printEchartsConfig:l[0],emptySet:l[46],emptyMessage:l[47],renderer:l[48],downloadableData:l[1],downloadableImage:l[2],connectGroup:l[50],seriesColors:l[55],leftPadding:l[52],rightPadding:l[53],xLabelWrap:l[54],$$slots:{default:[Nr]},$$scope:{ctx:l}}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n[0]&8&&(s.data=i[3]),n[0]&16&&(s.x=i[4]),n[0]&32&&(s.y=i[5]),n[0]&2048&&(s.xFmt=i[11]),n[0]&1024&&(s.yFmt=i[10]),n[0]&64&&(s.series=i[6]),n[0]&128&&(s.xType=i[7]),n[0]&256&&(s.yLog=i[8]),n[0]&512&&(s.yLogBase=i[9]),n[0]&16384&&(s.legend=i[14]),n[0]&32768&&(s.xAxisTitle=i[15]),n[0]&65536&&(s.yAxisTitle=i[16]),n[0]&131072&&(s.xGridlines=i[17]),n[0]&262144&&(s.yGridlines=i[18]),n[0]&524288&&(s.xAxisLabels=i[19]),n[0]&1048576&&(s.yAxisLabels=i[20]),n[0]&2097152&&(s.xBaseline=i[21]),n[0]&4194304&&(s.yBaseline=i[22]),n[0]&8388608&&(s.xTickMarks=i[23]),n[0]&16777216&&(s.yTickMarks=i[24]),n[0]&33554432&&(s.yMin=i[25]),n[0]&67108864&&(s.yMax=i[26]),n[0]&134217728&&(s.yScale=i[27]),n[0]&4096&&(s.title=i[12]),n[0]&8192&&(s.subtitle=i[13]),n[1]&64&&(s.sort=i[37]),n[1]&128&&(s.stackType=i[38]),n[0]&1073741824&&(s.chartAreaHeight=i[30]),n[1]&67108864&&(s.colorPalette=i[57]),n[1]&8192&&(s.echartsOptions=i[44]),n[1]&16384&&(s.seriesOptions=i[45]),n[0]&1&&(s.printEchartsConfig=i[0]),n[1]&32768&&(s.emptySet=i[46]),n[1]&65536&&(s.emptyMessage=i[47]),n[1]&131072&&(s.renderer=i[48]),n[0]&2&&(s.downloadableData=i[1]),n[0]&4&&(s.downloadableImage=i[2]),n[1]&524288&&(s.connectGroup=i[50]),n[1]&16777216&&(s.seriesColors=i[55]),n[1]&2097152&&(s.leftPadding=i[52]),n[1]&4194304&&(s.rightPadding=i[53]),n[1]&8388608&&(s.xLabelWrap=i[54]),n[0]&805306368|n[1]&437526463|n[2]&32&&(s.$$scope={dirty:n,ctx:i}),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}let Pr="Area Chart";function zr(l,e,t){let i,n,s,r,o,{$$slots:a={},$$scope:u}=e;const{resolveColor:d,resolveColorsObject:h,resolveColorPalette:g}=_t();let{data:C=void 0}=e,{x:S=void 0}=e,{y:f=void 0}=e,{series:T=void 0}=e,{xType:E=void 0}=e,{yLog:q=void 0}=e,{yLogBase:A=void 0}=e,{yFmt:p=void 0}=e,{xFmt:Z=void 0}=e,{title:J=void 0}=e,{subtitle:j=void 0}=e,{legend:M=void 0}=e,{xAxisTitle:N=void 0}=e,{yAxisTitle:c=void 0}=e,{xGridlines:U=void 0}=e,{yGridlines:L=void 0}=e,{xAxisLabels:R=void 0}=e,{yAxisLabels:B=void 0}=e,{xBaseline:ie=void 0}=e,{yBaseline:V=void 0}=e,{xTickMarks:oe=void 0}=e,{yTickMarks:P=void 0}=e,{yMin:ne=void 0}=e,{yMax:ee=void 0}=e,{yScale:G=void 0}=e,{line:W=void 0}=e,{fillColor:me=void 0}=e,{lineColor:ae=void 0}=e,{fillOpacity:Oe=void 0}=e,{chartAreaHeight:Y=void 0}=e,{markers:se=void 0}=e,{markerShape:Ce=void 0}=e,{markerSize:Te=void 0}=e,{handleMissing:re=void 0}=e,{step:Le=void 0}=e,{stepPosition:ue=void 0}=e,{sort:Ie=void 0}=e,{type:Ee="stacked"}=e,he=Ee==="stacked100",{colorPalette:de="default"}=e,{labels:_e=void 0}=e,{labelSize:ce=void 0}=e,{labelPosition:ye=void 0}=e,{labelColor:fe=void 0}=e,{labelFmt:m=void 0}=e,{showAllLabels:z=void 0}=e,{echartsOptions:O=void 0}=e,{seriesOptions:Pe=void 0}=e,{printEchartsConfig:ze=!1}=e,{emptySet:Be=void 0}=e,{emptyMessage:I=void 0}=e,{renderer:Fe=void 0}=e,{downloadableData:je=void 0}=e,{downloadableImage:qe=void 0}=e,{seriesColors:$e=void 0}=e,{seriesOrder:dt=void 0}=e,{connectGroup:Qe=void 0}=e,{seriesLabelFmt:nt=void 0}=e,{leftPadding:et=void 0}=e,{rightPadding:tt=void 0}=e,{xLabelWrap:st=void 0}=e;return l.$$set=w=>{"data"in w&&t(3,C=w.data),"x"in w&&t(4,S=w.x),"y"in w&&t(5,f=w.y),"series"in w&&t(6,T=w.series),"xType"in w&&t(7,E=w.xType),"yLog"in w&&t(8,q=w.yLog),"yLogBase"in w&&t(9,A=w.yLogBase),"yFmt"in w&&t(10,p=w.yFmt),"xFmt"in w&&t(11,Z=w.xFmt),"title"in w&&t(12,J=w.title),"subtitle"in w&&t(13,j=w.subtitle),"legend"in w&&t(14,M=w.legend),"xAxisTitle"in w&&t(15,N=w.xAxisTitle),"yAxisTitle"in w&&t(16,c=w.yAxisTitle),"xGridlines"in w&&t(17,U=w.xGridlines),"yGridlines"in w&&t(18,L=w.yGridlines),"xAxisLabels"in w&&t(19,R=w.xAxisLabels),"yAxisLabels"in w&&t(20,B=w.yAxisLabels),"xBaseline"in w&&t(21,ie=w.xBaseline),"yBaseline"in w&&t(22,V=w.yBaseline),"xTickMarks"in w&&t(23,oe=w.xTickMarks),"yTickMarks"in w&&t(24,P=w.yTickMarks),"yMin"in w&&t(25,ne=w.yMin),"yMax"in w&&t(26,ee=w.yMax),"yScale"in w&&t(27,G=w.yScale),"line"in w&&t(28,W=w.line),"fillColor"in w&&t(61,me=w.fillColor),"lineColor"in w&&t(62,ae=w.lineColor),"fillOpacity"in w&&t(29,Oe=w.fillOpacity),"chartAreaHeight"in w&&t(30,Y=w.chartAreaHeight),"markers"in w&&t(31,se=w.markers),"markerShape"in w&&t(32,Ce=w.markerShape),"markerSize"in w&&t(33,Te=w.markerSize),"handleMissing"in w&&t(34,re=w.handleMissing),"step"in w&&t(35,Le=w.step),"stepPosition"in w&&t(36,ue=w.stepPosition),"sort"in w&&t(37,Ie=w.sort),"type"in w&&t(38,Ee=w.type),"colorPalette"in w&&t(63,de=w.colorPalette),"labels"in w&&t(39,_e=w.labels),"labelSize"in w&&t(40,ce=w.labelSize),"labelPosition"in w&&t(41,ye=w.labelPosition),"labelColor"in w&&t(64,fe=w.labelColor),"labelFmt"in w&&t(42,m=w.labelFmt),"showAllLabels"in w&&t(43,z=w.showAllLabels),"echartsOptions"in w&&t(44,O=w.echartsOptions),"seriesOptions"in w&&t(45,Pe=w.seriesOptions),"printEchartsConfig"in w&&t(0,ze=w.printEchartsConfig),"emptySet"in w&&t(46,Be=w.emptySet),"emptyMessage"in w&&t(47,I=w.emptyMessage),"renderer"in w&&t(48,Fe=w.renderer),"downloadableData"in w&&t(1,je=w.downloadableData),"downloadableImage"in w&&t(2,qe=w.downloadableImage),"seriesColors"in w&&t(65,$e=w.seriesColors),"seriesOrder"in w&&t(49,dt=w.seriesOrder),"connectGroup"in w&&t(50,Qe=w.connectGroup),"seriesLabelFmt"in w&&t(51,nt=w.seriesLabelFmt),"leftPadding"in w&&t(52,et=w.leftPadding),"rightPadding"in w&&t(53,tt=w.rightPadding),"xLabelWrap"in w&&t(54,st=w.xLabelWrap),"$$scope"in w&&t(67,u=w.$$scope)},l.$$.update=()=>{l.$$.dirty[1]&1073741824&&t(59,i=d(me)),l.$$.dirty[2]&1&&t(58,n=d(ae)),l.$$.dirty[2]&2&&t(57,s=g(de)),l.$$.dirty[2]&4&&t(56,r=d(fe)),l.$$.dirty[0]&1&&t(0,ze=Me(ze)),l.$$.dirty[0]&2&&t(1,je=Me(je)),l.$$.dirty[0]&4&&t(2,qe=Me(qe)),l.$$.dirty[2]&8&&t(55,o=h($e))},[ze,je,qe,C,S,f,T,E,q,A,p,Z,J,j,M,N,c,U,L,R,B,ie,V,oe,P,ne,ee,G,W,Oe,Y,se,Ce,Te,re,Le,ue,Ie,Ee,_e,ce,ye,m,z,O,Pe,Be,I,Fe,dt,Qe,nt,et,tt,st,o,r,s,n,i,he,me,ae,de,fe,$e,a,u]}class Br extends Xe{constructor(e){super(),Ke(this,e,zr,Fr,Ye,{data:3,x:4,y:5,series:6,xType:7,yLog:8,yLogBase:9,yFmt:10,xFmt:11,title:12,subtitle:13,legend:14,xAxisTitle:15,yAxisTitle:16,xGridlines:17,yGridlines:18,xAxisLabels:19,yAxisLabels:20,xBaseline:21,yBaseline:22,xTickMarks:23,yTickMarks:24,yMin:25,yMax:26,yScale:27,line:28,fillColor:61,lineColor:62,fillOpacity:29,chartAreaHeight:30,markers:31,markerShape:32,markerSize:33,handleMissing:34,step:35,stepPosition:36,sort:37,type:38,colorPalette:63,labels:39,labelSize:40,labelPosition:41,labelColor:64,labelFmt:42,showAllLabels:43,echartsOptions:44,seriesOptions:45,printEchartsConfig:0,emptySet:46,emptyMessage:47,renderer:48,downloadableData:1,downloadableImage:2,seriesColors:65,seriesOrder:49,connectGroup:50,seriesLabelFmt:51,leftPadding:52,rightPadding:53,xLabelWrap:54},null,[-1,-1,-1])}}function qr(l,e,t){let i,n,s,r,o,a,u,d,h,g,C,S,f,T,E,q,A=be,p=()=>(A(),A=lt(i,I=>t(44,q=I)),i),Z,J=be,j=()=>(J(),J=lt(n,I=>t(45,Z=I)),n),M;l.$$.on_destroy.push(()=>A()),l.$$.on_destroy.push(()=>J());let N=hi(Sl);xe(l,N,I=>t(46,M=I));let c=hi(Cl);const{resolveColor:U}=_t();let{y:L=void 0}=e;const R=!!L;let{y2:B=void 0}=e;const ie=!!B;let{series:V=void 0}=e;const oe=!!V;let{options:P=void 0}=e,{name:ne=void 0}=e,{lineColor:ee=void 0}=e,{lineWidth:G=2}=e,{lineType:W="solid"}=e,{lineOpacity:me=void 0}=e,{markers:ae=!1}=e,{markerShape:Oe="circle"}=e,{markerSize:Y=8}=e,{labels:se=!1}=e,{labelSize:Ce=11}=e,{labelPosition:Te="top"}=e,{labelColor:re=void 0}=e,{labelFmt:Le=void 0}=e,ue;Le&&(ue=ft(Le));let{yLabelFmt:Ie=void 0}=e,Ee;Ie&&(Ee=ft(Ie));let{y2LabelFmt:he=void 0}=e,de;he&&(de=ft(he));let{y2SeriesType:_e=void 0}=e,{showAllLabels:ce=!1}=e,{handleMissing:ye="gap"}=e,{step:fe=!1}=e,{stepPosition:m="end"}=e,{seriesOrder:z=void 0}=e,{seriesLabelFmt:O=void 0}=e;const Pe={above:"top",below:"bottom",middle:"inside"},ze={above:"right",below:"left",middle:"inside"};let Be=o?"right":"top";return wn(()=>{c.update(I=>{if(o)I.yAxis={...I.yAxis,...E.xAxis},I.xAxis={...I.xAxis,...E.yAxis};else if(I.yAxis[0]={...I.yAxis[0],...E.yAxis},I.xAxis={...I.xAxis,...E.xAxis},B&&(I.yAxis[1]={...I.yAxis[1],show:!0},["line","bar","scatter"].includes(_e)))for(let Fe=0;Fe<h;Fe++)I.series[d+Fe].type=_e;return se&&(I.axisPointer={triggerEmphasis:!1}),I})}),l.$$set=I=>{"y"in I&&t(3,L=I.y),"y2"in I&&t(4,B=I.y2),"series"in I&&t(5,V=I.series),"options"in I&&t(12,P=I.options),"name"in I&&t(6,ne=I.name),"lineColor"in I&&t(13,ee=I.lineColor),"lineWidth"in I&&t(14,G=I.lineWidth),"lineType"in I&&t(15,W=I.lineType),"lineOpacity"in I&&t(16,me=I.lineOpacity),"markers"in I&&t(7,ae=I.markers),"markerShape"in I&&t(17,Oe=I.markerShape),"markerSize"in I&&t(18,Y=I.markerSize),"labels"in I&&t(8,se=I.labels),"labelSize"in I&&t(19,Ce=I.labelSize),"labelPosition"in I&&t(9,Te=I.labelPosition),"labelColor"in I&&t(20,re=I.labelColor),"labelFmt"in I&&t(21,Le=I.labelFmt),"yLabelFmt"in I&&t(22,Ie=I.yLabelFmt),"y2LabelFmt"in I&&t(23,he=I.y2LabelFmt),"y2SeriesType"in I&&t(24,_e=I.y2SeriesType),"showAllLabels"in I&&t(10,ce=I.showAllLabels),"handleMissing"in I&&t(25,ye=I.handleMissing),"step"in I&&t(11,fe=I.step),"stepPosition"in I&&t(26,m=I.stepPosition),"seriesOrder"in I&&t(27,z=I.seriesOrder),"seriesLabelFmt"in I&&t(28,O=I.seriesLabelFmt)},l.$$.update=()=>{if(l.$$.dirty[0]&8192&&p(t(1,i=U(ee))),l.$$.dirty[0]&128&&t(7,ae=Me(ae)),l.$$.dirty[0]&256&&t(8,se=Me(se)),l.$$.dirty[0]&1048576&&j(t(0,n=U(re))),l.$$.dirty[0]&1024&&t(10,ce=Me(ce)),l.$$.dirty[0]&2048&&t(11,fe=Me(fe)),l.$$.dirty[1]&32768&&t(41,s=M.data),l.$$.dirty[1]&32768&&t(40,r=M.x),l.$$.dirty[0]&8|l.$$.dirty[1]&32768&&t(3,L=R?L:M.y),l.$$.dirty[0]&16|l.$$.dirty[1]&32768&&t(4,B=ie?B:M.y2),l.$$.dirty[1]&32768&&t(34,o=M.swapXY),l.$$.dirty[1]&32768&&t(43,a=M.yFormat),l.$$.dirty[1]&32768&&t(42,u=M.y2Format),l.$$.dirty[1]&32768&&t(32,d=M.yCount),l.$$.dirty[1]&32768&&t(33,h=M.y2Count),l.$$.dirty[1]&32768&&t(35,g=M.xType),l.$$.dirty[1]&32768&&t(38,C=M.xMismatch),l.$$.dirty[1]&32768&&t(37,S=M.columnSummary),l.$$.dirty[0]&32|l.$$.dirty[1]&32768&&t(5,V=oe?V:M.series),l.$$.dirty[0]&104|l.$$.dirty[1]&1600)if(!V&&typeof L!="object")t(6,ne=ne??St(L,S[L].title));else try{t(41,s=yl(s,r,L,V))}catch(I){console.warn("Failed to complete data",{e:I}),t(41,s=[])}if(l.$$.dirty[0]&33554472|l.$$.dirty[1]&1536&&ye==="zero")try{t(41,s=yl(s,r,L,V,!0))}catch(I){console.warn("Failed to complete data",{e:I}),t(41,s=[])}l.$$.dirty[0]&512|l.$$.dirty[1]&8&&t(9,Te=(o?ze[Te]:Pe[Te])??Be),l.$$.dirty[0]&1712312192|l.$$.dirty[1]&30735&&t(39,f={type:"line",label:{show:se,formatter(I){return I.value[o?0:1]===0?"":Je(I.value[o?0:1],[Ee??ue??a,de??ue??u][In(I.componentIndex,d,h)])},fontSize:Ce,color:Z,position:Te,padding:3},labelLayout:{hideOverlap:!ce},connectNulls:ye==="connect",emphasis:{focus:"series",endLabel:{show:!1},lineStyle:{opacity:1,width:3}},lineStyle:{width:parseInt(G),type:W,opacity:me},itemStyle:{color:q,opacity:me},showSymbol:se||ae,symbol:Oe,symbolSize:se&&!ae?0:Y,step:fe?m:!1}),l.$$.dirty[0]&402653304|l.$$.dirty[1]&1992&&t(36,T=Mn(s,r,L,V,o,f,ne,C,S,z,void 0,void 0,B,O)),l.$$.dirty[1]&32&&c.update(I=>(I.series.push(...T),I.legend.data.push(...T.map(Fe=>Fe.name.toString())),I)),l.$$.dirty[0]&4096&&P&&c.update(I=>({...I,...P})),l.$$.dirty[1]&16&&(E={yAxis:{boundaryGap:["0%","1%"]},xAxis:{boundaryGap:[g==="time"?"2%":"0%","2%"]}})},[n,i,N,L,B,V,ne,ae,se,Te,ce,fe,P,ee,G,W,me,Oe,Y,Ce,re,Le,Ie,he,_e,ye,m,z,O,ue,Ee,de,d,h,o,g,T,S,C,f,r,s,u,a,q,Z,M]}class Ur extends Xe{constructor(e){super(),Ke(this,e,qr,null,Ye,{y:3,y2:4,series:5,options:12,name:6,lineColor:13,lineWidth:14,lineType:15,lineOpacity:16,markers:7,markerShape:17,markerSize:18,labels:8,labelSize:19,labelPosition:9,labelColor:20,labelFmt:21,yLabelFmt:22,y2LabelFmt:23,y2SeriesType:24,showAllLabels:10,handleMissing:25,step:11,stepPosition:26,seriesOrder:27,seriesLabelFmt:28},null,[-1,-1])}}function vr(l){let e,t,i;e=new Ur({props:{lineColor:l[73],lineWidth:l[38],lineOpacity:l[37],lineType:l[36],markers:l[40],markerShape:l[41],markerSize:l[42],handleMissing:l[43],step:l[44],stepPosition:l[45],labels:l[47],labelSize:l[48],labelPosition:l[49],labelColor:l[71],labelFmt:l[50],yLabelFmt:l[51],y2LabelFmt:l[52],showAllLabels:l[53],y2SeriesType:l[8],seriesOrder:l[62],seriesLabelFmt:l[64]}});const n=l[80].default,s=Ni(n,l,l[81],null);return{c(){Se(e.$$.fragment),t=$(),s&&s.c()},l(r){we(e.$$.fragment,r),t=x(r),s&&s.l(r)},m(r,o){ke(e,r,o),D(r,t,o),s&&s.m(r,o),i=!0},p(r,o){const a={};o[2]&2048&&(a.lineColor=r[73]),o[1]&128&&(a.lineWidth=r[38]),o[1]&64&&(a.lineOpacity=r[37]),o[1]&32&&(a.lineType=r[36]),o[1]&512&&(a.markers=r[40]),o[1]&1024&&(a.markerShape=r[41]),o[1]&2048&&(a.markerSize=r[42]),o[1]&4096&&(a.handleMissing=r[43]),o[1]&8192&&(a.step=r[44]),o[1]&16384&&(a.stepPosition=r[45]),o[1]&65536&&(a.labels=r[47]),o[1]&131072&&(a.labelSize=r[48]),o[1]&262144&&(a.labelPosition=r[49]),o[2]&512&&(a.labelColor=r[71]),o[1]&524288&&(a.labelFmt=r[50]),o[1]&1048576&&(a.yLabelFmt=r[51]),o[1]&2097152&&(a.y2LabelFmt=r[52]),o[1]&4194304&&(a.showAllLabels=r[53]),o[0]&256&&(a.y2SeriesType=r[8]),o[2]&1&&(a.seriesOrder=r[62]),o[2]&4&&(a.seriesLabelFmt=r[64]),e.$set(a),s&&s.p&&(!i||o[2]&524288)&&Fi(s,n,r,r[81],i?zi(n,r[81],o,null):Pi(r[81]),null)},i(r){i||(F(e.$$.fragment,r),F(s,r),i=!0)},o(r){H(e.$$.fragment,r),H(s,r),i=!1},d(r){r&&_(t),ge(e,r),s&&s.d(r)}}}function Hr(l){let e,t;return e=new Dn({props:{data:l[0],x:l[1],y:l[2],y2:l[3],xFmt:l[10],yFmt:l[9],y2Fmt:l[11],series:l[4],xType:l[5],yLog:l[6],yLogBase:l[7],legend:l[14],xAxisTitle:l[15],yAxisTitle:l[16],y2AxisTitle:l[17],xGridlines:l[18],yGridlines:l[19],y2Gridlines:l[20],xAxisLabels:l[21],yAxisLabels:l[22],y2AxisLabels:l[23],xBaseline:l[24],yBaseline:l[25],y2Baseline:l[26],xTickMarks:l[27],yTickMarks:l[28],y2TickMarks:l[29],yAxisColor:l[70],y2AxisColor:l[69],yMin:l[30],yMax:l[31],yScale:l[32],y2Min:l[33],y2Max:l[34],y2Scale:l[35],title:l[12],subtitle:l[13],chartType:"Line Chart",sort:l[46],chartAreaHeight:l[39],colorPalette:l[72],echartsOptions:l[54],seriesOptions:l[55],printEchartsConfig:l[56],emptySet:l[57],emptyMessage:l[58],renderer:l[59],downloadableData:l[60],downloadableImage:l[61],connectGroup:l[63],seriesColors:l[68],leftPadding:l[65],rightPadding:l[66],xLabelWrap:l[67],$$slots:{default:[vr]},$$scope:{ctx:l}}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n[0]&1&&(s.data=i[0]),n[0]&2&&(s.x=i[1]),n[0]&4&&(s.y=i[2]),n[0]&8&&(s.y2=i[3]),n[0]&1024&&(s.xFmt=i[10]),n[0]&512&&(s.yFmt=i[9]),n[0]&2048&&(s.y2Fmt=i[11]),n[0]&16&&(s.series=i[4]),n[0]&32&&(s.xType=i[5]),n[0]&64&&(s.yLog=i[6]),n[0]&128&&(s.yLogBase=i[7]),n[0]&16384&&(s.legend=i[14]),n[0]&32768&&(s.xAxisTitle=i[15]),n[0]&65536&&(s.yAxisTitle=i[16]),n[0]&131072&&(s.y2AxisTitle=i[17]),n[0]&262144&&(s.xGridlines=i[18]),n[0]&524288&&(s.yGridlines=i[19]),n[0]&1048576&&(s.y2Gridlines=i[20]),n[0]&2097152&&(s.xAxisLabels=i[21]),n[0]&4194304&&(s.yAxisLabels=i[22]),n[0]&8388608&&(s.y2AxisLabels=i[23]),n[0]&16777216&&(s.xBaseline=i[24]),n[0]&33554432&&(s.yBaseline=i[25]),n[0]&67108864&&(s.y2Baseline=i[26]),n[0]&134217728&&(s.xTickMarks=i[27]),n[0]&268435456&&(s.yTickMarks=i[28]),n[0]&536870912&&(s.y2TickMarks=i[29]),n[2]&256&&(s.yAxisColor=i[70]),n[2]&128&&(s.y2AxisColor=i[69]),n[0]&1073741824&&(s.yMin=i[30]),n[1]&1&&(s.yMax=i[31]),n[1]&2&&(s.yScale=i[32]),n[1]&4&&(s.y2Min=i[33]),n[1]&8&&(s.y2Max=i[34]),n[1]&16&&(s.y2Scale=i[35]),n[0]&4096&&(s.title=i[12]),n[0]&8192&&(s.subtitle=i[13]),n[1]&32768&&(s.sort=i[46]),n[1]&256&&(s.chartAreaHeight=i[39]),n[2]&1024&&(s.colorPalette=i[72]),n[1]&8388608&&(s.echartsOptions=i[54]),n[1]&16777216&&(s.seriesOptions=i[55]),n[1]&33554432&&(s.printEchartsConfig=i[56]),n[1]&67108864&&(s.emptySet=i[57]),n[1]&134217728&&(s.emptyMessage=i[58]),n[1]&268435456&&(s.renderer=i[59]),n[1]&536870912&&(s.downloadableData=i[60]),n[1]&1073741824&&(s.downloadableImage=i[61]),n[2]&2&&(s.connectGroup=i[63]),n[2]&64&&(s.seriesColors=i[68]),n[2]&8&&(s.leftPadding=i[65]),n[2]&16&&(s.rightPadding=i[66]),n[2]&32&&(s.xLabelWrap=i[67]),n[0]&256|n[1]&8355552|n[2]&526853&&(s.$$scope={dirty:n,ctx:i}),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function Gr(l,e,t){let i,n,s,r,o,a,{$$slots:u={},$$scope:d}=e;const{resolveColor:h,resolveColorsObject:g,resolveColorPalette:C}=_t();let{data:S=void 0}=e,{x:f=void 0}=e,{y:T=void 0}=e,{y2:E=void 0}=e,{series:q=void 0}=e,{xType:A=void 0}=e,{yLog:p=void 0}=e,{yLogBase:Z=void 0}=e,{y2SeriesType:J=void 0}=e,{yFmt:j=void 0}=e,{xFmt:M=void 0}=e,{y2Fmt:N=void 0}=e,{title:c=void 0}=e,{subtitle:U=void 0}=e,{legend:L=void 0}=e,{xAxisTitle:R=void 0}=e,{yAxisTitle:B=E?"true":void 0}=e,{y2AxisTitle:ie=E?"true":void 0}=e,{xGridlines:V=void 0}=e,{yGridlines:oe=void 0}=e,{y2Gridlines:P=void 0}=e,{xAxisLabels:ne=void 0}=e,{yAxisLabels:ee=void 0}=e,{y2AxisLabels:G=void 0}=e,{xBaseline:W=void 0}=e,{yBaseline:me=void 0}=e,{y2Baseline:ae=void 0}=e,{xTickMarks:Oe=void 0}=e,{yTickMarks:Y=void 0}=e,{y2TickMarks:se=void 0}=e,{yMin:Ce=void 0}=e,{yMax:Te=void 0}=e,{yScale:re=void 0}=e,{y2Min:Le=void 0}=e,{y2Max:ue=void 0}=e,{y2Scale:Ie=void 0}=e,{lineColor:Ee=void 0}=e,{lineType:he=void 0}=e,{lineOpacity:de=void 0}=e,{lineWidth:_e=void 0}=e,{chartAreaHeight:ce=void 0}=e,{markers:ye=void 0}=e,{markerShape:fe=void 0}=e,{markerSize:m=void 0}=e,{handleMissing:z=void 0}=e,{step:O=void 0}=e,{stepPosition:Pe=void 0}=e,{sort:ze=void 0}=e,{colorPalette:Be="default"}=e,{labels:I=void 0}=e,{labelSize:Fe=void 0}=e,{labelPosition:je=void 0}=e,{labelColor:qe=void 0}=e,{labelFmt:$e=void 0}=e,{yLabelFmt:dt=void 0}=e,{y2LabelFmt:Qe=void 0}=e,{showAllLabels:nt=void 0}=e,{yAxisColor:et=void 0}=e,{y2AxisColor:tt=void 0}=e,{echartsOptions:st=void 0}=e,{seriesOptions:w=void 0}=e,{printEchartsConfig:Ft=!1}=e,{emptySet:yt=void 0}=e,{emptyMessage:bt=void 0}=e,{renderer:Pt=void 0}=e,{downloadableData:Et=void 0}=e,{downloadableImage:zt=void 0}=e,{seriesColors:Ze=void 0}=e,{seriesOrder:ti=void 0}=e,{connectGroup:ii=void 0}=e,{seriesLabelFmt:Bt=void 0}=e,{leftPadding:qt=void 0}=e,{rightPadding:gt=void 0}=e,{xLabelWrap:pe=void 0}=e;return l.$$set=y=>{"data"in y&&t(0,S=y.data),"x"in y&&t(1,f=y.x),"y"in y&&t(2,T=y.y),"y2"in y&&t(3,E=y.y2),"series"in y&&t(4,q=y.series),"xType"in y&&t(5,A=y.xType),"yLog"in y&&t(6,p=y.yLog),"yLogBase"in y&&t(7,Z=y.yLogBase),"y2SeriesType"in y&&t(8,J=y.y2SeriesType),"yFmt"in y&&t(9,j=y.yFmt),"xFmt"in y&&t(10,M=y.xFmt),"y2Fmt"in y&&t(11,N=y.y2Fmt),"title"in y&&t(12,c=y.title),"subtitle"in y&&t(13,U=y.subtitle),"legend"in y&&t(14,L=y.legend),"xAxisTitle"in y&&t(15,R=y.xAxisTitle),"yAxisTitle"in y&&t(16,B=y.yAxisTitle),"y2AxisTitle"in y&&t(17,ie=y.y2AxisTitle),"xGridlines"in y&&t(18,V=y.xGridlines),"yGridlines"in y&&t(19,oe=y.yGridlines),"y2Gridlines"in y&&t(20,P=y.y2Gridlines),"xAxisLabels"in y&&t(21,ne=y.xAxisLabels),"yAxisLabels"in y&&t(22,ee=y.yAxisLabels),"y2AxisLabels"in y&&t(23,G=y.y2AxisLabels),"xBaseline"in y&&t(24,W=y.xBaseline),"yBaseline"in y&&t(25,me=y.yBaseline),"y2Baseline"in y&&t(26,ae=y.y2Baseline),"xTickMarks"in y&&t(27,Oe=y.xTickMarks),"yTickMarks"in y&&t(28,Y=y.yTickMarks),"y2TickMarks"in y&&t(29,se=y.y2TickMarks),"yMin"in y&&t(30,Ce=y.yMin),"yMax"in y&&t(31,Te=y.yMax),"yScale"in y&&t(32,re=y.yScale),"y2Min"in y&&t(33,Le=y.y2Min),"y2Max"in y&&t(34,ue=y.y2Max),"y2Scale"in y&&t(35,Ie=y.y2Scale),"lineColor"in y&&t(74,Ee=y.lineColor),"lineType"in y&&t(36,he=y.lineType),"lineOpacity"in y&&t(37,de=y.lineOpacity),"lineWidth"in y&&t(38,_e=y.lineWidth),"chartAreaHeight"in y&&t(39,ce=y.chartAreaHeight),"markers"in y&&t(40,ye=y.markers),"markerShape"in y&&t(41,fe=y.markerShape),"markerSize"in y&&t(42,m=y.markerSize),"handleMissing"in y&&t(43,z=y.handleMissing),"step"in y&&t(44,O=y.step),"stepPosition"in y&&t(45,Pe=y.stepPosition),"sort"in y&&t(46,ze=y.sort),"colorPalette"in y&&t(75,Be=y.colorPalette),"labels"in y&&t(47,I=y.labels),"labelSize"in y&&t(48,Fe=y.labelSize),"labelPosition"in y&&t(49,je=y.labelPosition),"labelColor"in y&&t(76,qe=y.labelColor),"labelFmt"in y&&t(50,$e=y.labelFmt),"yLabelFmt"in y&&t(51,dt=y.yLabelFmt),"y2LabelFmt"in y&&t(52,Qe=y.y2LabelFmt),"showAllLabels"in y&&t(53,nt=y.showAllLabels),"yAxisColor"in y&&t(77,et=y.yAxisColor),"y2AxisColor"in y&&t(78,tt=y.y2AxisColor),"echartsOptions"in y&&t(54,st=y.echartsOptions),"seriesOptions"in y&&t(55,w=y.seriesOptions),"printEchartsConfig"in y&&t(56,Ft=y.printEchartsConfig),"emptySet"in y&&t(57,yt=y.emptySet),"emptyMessage"in y&&t(58,bt=y.emptyMessage),"renderer"in y&&t(59,Pt=y.renderer),"downloadableData"in y&&t(60,Et=y.downloadableData),"downloadableImage"in y&&t(61,zt=y.downloadableImage),"seriesColors"in y&&t(79,Ze=y.seriesColors),"seriesOrder"in y&&t(62,ti=y.seriesOrder),"connectGroup"in y&&t(63,ii=y.connectGroup),"seriesLabelFmt"in y&&t(64,Bt=y.seriesLabelFmt),"leftPadding"in y&&t(65,qt=y.leftPadding),"rightPadding"in y&&t(66,gt=y.rightPadding),"xLabelWrap"in y&&t(67,pe=y.xLabelWrap),"$$scope"in y&&t(81,d=y.$$scope)},l.$$.update=()=>{l.$$.dirty[2]&4096&&t(73,i=h(Ee)),l.$$.dirty[2]&8192&&t(72,n=C(Be)),l.$$.dirty[2]&16384&&t(71,s=h(qe)),l.$$.dirty[2]&32768&&t(70,r=h(et)),l.$$.dirty[2]&65536&&t(69,o=h(tt)),l.$$.dirty[2]&131072&&t(68,a=g(Ze))},[S,f,T,E,q,A,p,Z,J,j,M,N,c,U,L,R,B,ie,V,oe,P,ne,ee,G,W,me,ae,Oe,Y,se,Ce,Te,re,Le,ue,Ie,he,de,_e,ce,ye,fe,m,z,O,Pe,ze,I,Fe,je,$e,dt,Qe,nt,st,w,Ft,yt,bt,Pt,Et,zt,ti,ii,Bt,qt,gt,pe,a,o,r,s,n,i,Ee,Be,qe,et,tt,Ze,u,d]}class Jt extends Xe{constructor(e){super(),Ke(this,e,Gr,Hr,Ye,{data:0,x:1,y:2,y2:3,series:4,xType:5,yLog:6,yLogBase:7,y2SeriesType:8,yFmt:9,xFmt:10,y2Fmt:11,title:12,subtitle:13,legend:14,xAxisTitle:15,yAxisTitle:16,y2AxisTitle:17,xGridlines:18,yGridlines:19,y2Gridlines:20,xAxisLabels:21,yAxisLabels:22,y2AxisLabels:23,xBaseline:24,yBaseline:25,y2Baseline:26,xTickMarks:27,yTickMarks:28,y2TickMarks:29,yMin:30,yMax:31,yScale:32,y2Min:33,y2Max:34,y2Scale:35,lineColor:74,lineType:36,lineOpacity:37,lineWidth:38,chartAreaHeight:39,markers:40,markerShape:41,markerSize:42,handleMissing:43,step:44,stepPosition:45,sort:46,colorPalette:75,labels:47,labelSize:48,labelPosition:49,labelColor:76,labelFmt:50,yLabelFmt:51,y2LabelFmt:52,showAllLabels:53,yAxisColor:77,y2AxisColor:78,echartsOptions:54,seriesOptions:55,printEchartsConfig:56,emptySet:57,emptyMessage:58,renderer:59,downloadableData:60,downloadableImage:61,seriesColors:79,seriesOrder:62,connectGroup:63,seriesLabelFmt:64,leftPadding:65,rightPadding:66,xLabelWrap:67},null,[-1,-1,-1])}}function jr(l){let e,t=Ae.title+"",i;return{c(){e=K("h1"),i=Ne(t),this.h()},l(n){e=X(n,"H1",{class:!0});var s=le(e);i=Re(s,t),s.forEach(_),this.h()},h(){k(e,"class","title")},m(n,s){D(n,e,s),Q(e,i)},p:be,d(n){n&&_(e)}}}function Wr(l){return{c(){this.h()},l(e){this.h()},h(){document.title="Evidence"},m:be,p:be,d:be}}function Vr(l){let e,t,i,n,s;return document.title=e=Ae.title,{c(){t=$(),i=K("meta"),n=$(),s=K("meta"),this.h()},l(r){t=x(r),i=X(r,"META",{property:!0,content:!0}),n=x(r),s=X(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o;k(i,"property","og:title"),k(i,"content",((r=Ae.og)==null?void 0:r.title)??Ae.title),k(s,"name","twitter:title"),k(s,"content",((o=Ae.og)==null?void 0:o.title)??Ae.title)},m(r,o){D(r,t,o),D(r,i,o),D(r,n,o),D(r,s,o)},p(r,o){o&0&&e!==(e=Ae.title)&&(document.title=e)},d(r){r&&(_(t),_(i),_(n),_(s))}}}function Yr(l){var s,r;let e,t,i=(Ae.description||((s=Ae.og)==null?void 0:s.description))&&Xr(),n=((r=Ae.og)==null?void 0:r.image)&&Kr();return{c(){i&&i.c(),e=$(),n&&n.c(),t=Ge()},l(o){i&&i.l(o),e=x(o),n&&n.l(o),t=Ge()},m(o,a){i&&i.m(o,a),D(o,e,a),n&&n.m(o,a),D(o,t,a)},p(o,a){var u,d;(Ae.description||(u=Ae.og)!=null&&u.description)&&i.p(o,a),(d=Ae.og)!=null&&d.image&&n.p(o,a)},d(o){o&&(_(e),_(t)),i&&i.d(o),n&&n.d(o)}}}function Xr(l){let e,t,i,n,s;return{c(){e=K("meta"),t=$(),i=K("meta"),n=$(),s=K("meta"),this.h()},l(r){e=X(r,"META",{name:!0,content:!0}),t=x(r),i=X(r,"META",{property:!0,content:!0}),n=x(r),s=X(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o,a;k(e,"name","description"),k(e,"content",Ae.description??((r=Ae.og)==null?void 0:r.description)),k(i,"property","og:description"),k(i,"content",((o=Ae.og)==null?void 0:o.description)??Ae.description),k(s,"name","twitter:description"),k(s,"content",((a=Ae.og)==null?void 0:a.description)??Ae.description)},m(r,o){D(r,e,o),D(r,t,o),D(r,i,o),D(r,n,o),D(r,s,o)},p:be,d(r){r&&(_(e),_(t),_(i),_(n),_(s))}}}function Kr(l){let e,t,i;return{c(){e=K("meta"),t=$(),i=K("meta"),this.h()},l(n){e=X(n,"META",{property:!0,content:!0}),t=x(n),i=X(n,"META",{name:!0,content:!0}),this.h()},h(){var n,s;k(e,"property","og:image"),k(e,"content",vl((n=Ae.og)==null?void 0:n.image)),k(i,"name","twitter:image"),k(i,"content",vl((s=Ae.og)==null?void 0:s.image))},m(n,s){D(n,e,s),D(n,t,s),D(n,i,s)},p:be,d(n){n&&(_(e),_(t),_(i))}}}function mn(l){let e,t;return e=new ei({props:{queryID:"household_size_totals",queryResult:l[0]}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n[0]&1&&(s.queryResult=i[0]),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function _n(l){let e,t;return e=new ei({props:{queryID:"household_size_weekend_comparison",queryResult:l[1]}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n[0]&2&&(s.queryResult=i[1]),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function yn(l){let e,t;return e=new ei({props:{queryID:"estimated_individuals_over_time",queryResult:l[2]}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n[0]&4&&(s.queryResult=i[2]),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function bn(l){let e,t;return e=new ei({props:{queryID:"household_mix_over_time",queryResult:l[3]}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n[0]&8&&(s.queryResult=i[3]),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function gn(l){let e,t;return e=new ei({props:{queryID:"large_households_over_time",queryResult:l[4]}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n[0]&16&&(s.queryResult=i[4]),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function kn(l){let e,t;return e=new ei({props:{queryID:"day_statistics",queryResult:l[5]}}),{c(){Se(e.$$.fragment)},l(i){we(e.$$.fragment,i)},m(i,n){ke(e,i,n),t=!0},p(i,n){const s={};n[0]&32&&(s.queryResult=i[5]),e.$set(s)},i(i){t||(F(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ge(e,i)}}}function Qr(l){let e,t,i,n,s,r,o='<a href="#saturday-vs-sunday">Saturday vs Sunday</a>',a,u,d,h,g,C,S='<a href="#overall-demand">Overall Demand</a>',f,T,E,q,A,p="Estimated individuals = sum of household size times household count at that size.",Z,J,j='<a href="#household-mix">Household Mix</a>',M,N,c,U,L,R,B,ie,V,oe='<a href="#large-household-watch">Large Household Watch</a>',P,ne,ee,G,W,me,ae,Oe='<a href="#summary-statistics">Summary Statistics</a>',Y,se,Ce,Te,re=typeof Ae<"u"&&Ae.title&&Ae.hide_title!==!0&&jr();function Le(m,z){return typeof Ae<"u"&&Ae.title?Vr:Wr}let Ie=Le()(l),Ee=typeof Ae=="object"&&Yr(),he=l[0]&&mn(l),de=l[1]&&_n(l);h=new Jt({props:{data:l[1],title:"Saturday vs Sunday Household Size Total",x:"weekend_start",xType:"date",y:"households",series:"day_name",legend:"true",markers:"true"}});let _e=l[2]&&yn(l);E=new Jt({props:{data:l[2],title:"Estimated Individuals Represented Over Time",x:"report_day",xType:"date",y:"estimated_individuals"}});let ce=l[3]&&bn(l);c=new Jt({props:{data:l[3],title:"Household Mix Raw Counts",x:"report_day",xType:"date",y:"households",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}}),L=new Br({props:{data:l[3],title:"Household Mix Spread",x:"report_day",xType:"date",y:"households",yFmt:"pct0",series:"household_bucket",type:"stacked100",legend:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}}),B=new Jt({props:{data:l[3],title:"Household Mix 4-Week Rolling Average",x:"report_day",xType:"date",y:"rolling_4wk_households",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}});let ye=l[4]&&gn(l);ee=new Jt({props:{data:l[4],title:"Large Households 7+ Over Time",x:"report_day",xType:"date",y:"households",lineColor:"#CC79A7",markers:"true"}}),W=new Jt({props:{data:l[4],title:"Large Households 7+ 4-Week Rolling Average",x:"report_day",xType:"date",y:"rolling_4wk_households",lineColor:"#CC79A7"}});let fe=l[5]&&kn(l);return Ce=new rs({props:{data:l[5]}}),{c(){re&&re.c(),e=$(),Ie.c(),t=K("meta"),i=K("meta"),Ee&&Ee.c(),n=Ge(),s=$(),r=K("h2"),r.innerHTML=o,a=$(),he&&he.c(),u=$(),de&&de.c(),d=$(),Se(h.$$.fragment),g=$(),C=K("h2"),C.innerHTML=S,f=$(),_e&&_e.c(),T=$(),Se(E.$$.fragment),q=$(),A=K("p"),A.textContent=p,Z=$(),J=K("h2"),J.innerHTML=j,M=$(),ce&&ce.c(),N=$(),Se(c.$$.fragment),U=$(),Se(L.$$.fragment),R=$(),Se(B.$$.fragment),ie=$(),V=K("h2"),V.innerHTML=oe,P=$(),ye&&ye.c(),ne=$(),Se(ee.$$.fragment),G=$(),Se(W.$$.fragment),me=$(),ae=K("h2"),ae.innerHTML=Oe,Y=$(),fe&&fe.c(),se=$(),Se(Ce.$$.fragment),this.h()},l(m){re&&re.l(m),e=x(m);const z=Hn("svelte-2igo1p",document.head);Ie.l(z),t=X(z,"META",{name:!0,content:!0}),i=X(z,"META",{name:!0,content:!0}),Ee&&Ee.l(z),n=Ge(),z.forEach(_),s=x(m),r=X(m,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ot(r)!=="svelte-qd0o8q"&&(r.innerHTML=o),a=x(m),he&&he.l(m),u=x(m),de&&de.l(m),d=x(m),we(h.$$.fragment,m),g=x(m),C=X(m,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ot(C)!=="svelte-1615bps"&&(C.innerHTML=S),f=x(m),_e&&_e.l(m),T=x(m),we(E.$$.fragment,m),q=x(m),A=X(m,"P",{class:!0,"data-svelte-h":!0}),ot(A)!=="svelte-a5p4uo"&&(A.textContent=p),Z=x(m),J=X(m,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ot(J)!=="svelte-181db9f"&&(J.innerHTML=j),M=x(m),ce&&ce.l(m),N=x(m),we(c.$$.fragment,m),U=x(m),we(L.$$.fragment,m),R=x(m),we(B.$$.fragment,m),ie=x(m),V=X(m,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ot(V)!=="svelte-1y5qdhr"&&(V.innerHTML=oe),P=x(m),ye&&ye.l(m),ne=x(m),we(ee.$$.fragment,m),G=x(m),we(W.$$.fragment,m),me=x(m),ae=X(m,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ot(ae)!=="svelte-19tv9wp"&&(ae.innerHTML=Oe),Y=x(m),fe&&fe.l(m),se=x(m),we(Ce.$$.fragment,m),this.h()},h(){k(t,"name","twitter:card"),k(t,"content","summary_large_image"),k(i,"name","twitter:site"),k(i,"content","@evidence_dev"),k(r,"class","markdown"),k(r,"id","saturday-vs-sunday"),k(C,"class","markdown"),k(C,"id","overall-demand"),k(A,"class","markdown"),k(J,"class","markdown"),k(J,"id","household-mix"),k(V,"class","markdown"),k(V,"id","large-household-watch"),k(ae,"class","markdown"),k(ae,"id","summary-statistics")},m(m,z){re&&re.m(m,z),D(m,e,z),Ie.m(document.head,null),Q(document.head,t),Q(document.head,i),Ee&&Ee.m(document.head,null),Q(document.head,n),D(m,s,z),D(m,r,z),D(m,a,z),he&&he.m(m,z),D(m,u,z),de&&de.m(m,z),D(m,d,z),ke(h,m,z),D(m,g,z),D(m,C,z),D(m,f,z),_e&&_e.m(m,z),D(m,T,z),ke(E,m,z),D(m,q,z),D(m,A,z),D(m,Z,z),D(m,J,z),D(m,M,z),ce&&ce.m(m,z),D(m,N,z),ke(c,m,z),D(m,U,z),ke(L,m,z),D(m,R,z),ke(B,m,z),D(m,ie,z),D(m,V,z),D(m,P,z),ye&&ye.m(m,z),D(m,ne,z),ke(ee,m,z),D(m,G,z),ke(W,m,z),D(m,me,z),D(m,ae,z),D(m,Y,z),fe&&fe.m(m,z),D(m,se,z),ke(Ce,m,z),Te=!0},p(m,z){typeof Ae<"u"&&Ae.title&&Ae.hide_title!==!0&&re.p(m,z),Ie.p(m,z),typeof Ae=="object"&&Ee.p(m,z),m[0]?he?(he.p(m,z),z[0]&1&&F(he,1)):(he=mn(m),he.c(),F(he,1),he.m(u.parentNode,u)):he&&(Ue(),H(he,1,1,()=>{he=null}),ve()),m[1]?de?(de.p(m,z),z[0]&2&&F(de,1)):(de=_n(m),de.c(),F(de,1),de.m(d.parentNode,d)):de&&(Ue(),H(de,1,1,()=>{de=null}),ve());const O={};z[0]&2&&(O.data=m[1]),h.$set(O),m[2]?_e?(_e.p(m,z),z[0]&4&&F(_e,1)):(_e=yn(m),_e.c(),F(_e,1),_e.m(T.parentNode,T)):_e&&(Ue(),H(_e,1,1,()=>{_e=null}),ve());const Pe={};z[0]&4&&(Pe.data=m[2]),E.$set(Pe),m[3]?ce?(ce.p(m,z),z[0]&8&&F(ce,1)):(ce=bn(m),ce.c(),F(ce,1),ce.m(N.parentNode,N)):ce&&(Ue(),H(ce,1,1,()=>{ce=null}),ve());const ze={};z[0]&8&&(ze.data=m[3]),c.$set(ze);const Be={};z[0]&8&&(Be.data=m[3]),L.$set(Be);const I={};z[0]&8&&(I.data=m[3]),B.$set(I),m[4]?ye?(ye.p(m,z),z[0]&16&&F(ye,1)):(ye=gn(m),ye.c(),F(ye,1),ye.m(ne.parentNode,ne)):ye&&(Ue(),H(ye,1,1,()=>{ye=null}),ve());const Fe={};z[0]&16&&(Fe.data=m[4]),ee.$set(Fe);const je={};z[0]&16&&(je.data=m[4]),W.$set(je),m[5]?fe?(fe.p(m,z),z[0]&32&&F(fe,1)):(fe=kn(m),fe.c(),F(fe,1),fe.m(se.parentNode,se)):fe&&(Ue(),H(fe,1,1,()=>{fe=null}),ve());const qe={};z[0]&32&&(qe.data=m[5]),Ce.$set(qe)},i(m){Te||(F(he),F(de),F(h.$$.fragment,m),F(_e),F(E.$$.fragment,m),F(ce),F(c.$$.fragment,m),F(L.$$.fragment,m),F(B.$$.fragment,m),F(ye),F(ee.$$.fragment,m),F(W.$$.fragment,m),F(fe),F(Ce.$$.fragment,m),Te=!0)},o(m){H(he),H(de),H(h.$$.fragment,m),H(_e),H(E.$$.fragment,m),H(ce),H(c.$$.fragment,m),H(L.$$.fragment,m),H(B.$$.fragment,m),H(ye),H(ee.$$.fragment,m),H(W.$$.fragment,m),H(fe),H(Ce.$$.fragment,m),Te=!1},d(m){m&&(_(e),_(s),_(r),_(a),_(u),_(d),_(g),_(C),_(f),_(T),_(q),_(A),_(Z),_(J),_(M),_(N),_(U),_(R),_(ie),_(V),_(P),_(ne),_(G),_(me),_(ae),_(Y),_(se)),re&&re.d(m),Ie.d(m),_(t),_(i),Ee&&Ee.d(m),_(n),he&&he.d(m),de&&de.d(m),ge(h,m),_e&&_e.d(m),ge(E,m),ce&&ce.d(m),ge(c,m),ge(L,m),ge(B,m),ye&&ye.d(m),ge(ee,m),ge(W,m),fe&&fe.d(m),ge(Ce,m)}}}const Ae={title:"Household Size"};function Zr(l,e,t){let i,n;xe(l,En,ue=>t(32,i=ue)),xe(l,Hl,ue=>t(38,n=ue));let{data:s}=e,{data:r={},customFormattingSettings:o,__db:a,inputs:u}=s;hl(Hl,n="6666cd76f96956469e7be39d750cc7d9",n);let d=os(_l(u));Gn(d.subscribe(ue=>u=ue)),ml(fs,{getCustomFormats:()=>o.customFormats||[]});const h=(ue,Ie)=>ds(a.query,ue,{query_name:Ie});as(h),i.params,jn(()=>!0);let g={initialData:void 0,initialError:void 0},C=it`select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day`,S=`select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day`;r.household_size_totals_data&&(r.household_size_totals_data instanceof Error?g.initialError=r.household_size_totals_data:g.initialData=r.household_size_totals_data,r.household_size_totals_columns&&(g.knownColumns=r.household_size_totals_columns));let f,T=!1;const E=mt.createReactive({callback:ue=>{t(0,f=ue)},execFn:h},{id:"household_size_totals",...g});E(S,{noResolve:C,...g}),globalThis[Symbol.for("household_size_totals")]={get value(){return f}};let q={initialData:void 0,initialError:void 0},A=it`with weekend_totals as (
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
order by weekend_start, day_name`,p=`with weekend_totals as (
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
order by weekend_start, day_name`;r.household_size_weekend_comparison_data&&(r.household_size_weekend_comparison_data instanceof Error?q.initialError=r.household_size_weekend_comparison_data:q.initialData=r.household_size_weekend_comparison_data,r.household_size_weekend_comparison_columns&&(q.knownColumns=r.household_size_weekend_comparison_columns));let Z,J=!1;const j=mt.createReactive({callback:ue=>{t(1,Z=ue)},execFn:h},{id:"household_size_weekend_comparison",...q});j(p,{noResolve:A,...q}),globalThis[Symbol.for("household_size_weekend_comparison")]={get value(){return Z}};let M={initialData:void 0,initialError:void 0},N=it`select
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
order by report_day`,c=`select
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
order by report_day`;r.estimated_individuals_over_time_data&&(r.estimated_individuals_over_time_data instanceof Error?M.initialError=r.estimated_individuals_over_time_data:M.initialData=r.estimated_individuals_over_time_data,r.estimated_individuals_over_time_columns&&(M.knownColumns=r.estimated_individuals_over_time_columns));let U,L=!1;const R=mt.createReactive({callback:ue=>{t(2,U=ue)},execFn:h},{id:"estimated_individuals_over_time",...M});R(c,{noResolve:N,...M}),globalThis[Symbol.for("estimated_individuals_over_time")]={get value(){return U}};let B={initialData:void 0,initialError:void 0},ie=it`with bucketed as (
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
  ) as rolling_4wk_households
from daily_buckets b
order by b.report_day, b.household_bucket`,V=`with bucketed as (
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
  ) as rolling_4wk_households
from daily_buckets b
order by b.report_day, b.household_bucket`;r.household_mix_over_time_data&&(r.household_mix_over_time_data instanceof Error?B.initialError=r.household_mix_over_time_data:B.initialData=r.household_mix_over_time_data,r.household_mix_over_time_columns&&(B.knownColumns=r.household_mix_over_time_columns));let oe,P=!1;const ne=mt.createReactive({callback:ue=>{t(3,oe=ue)},execFn:h},{id:"household_mix_over_time",...B});ne(V,{noResolve:ie,...B}),globalThis[Symbol.for("household_mix_over_time")]={get value(){return oe}};let ee={initialData:void 0,initialError:void 0},G=it`select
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
  ) as rolling_4wk_households
from daily_buckets b
order by b.report_day, b.household_bucket)
where household_bucket = 'D: 7+'
order by report_day`,W=`select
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
  ) as rolling_4wk_households
from daily_buckets b
order by b.report_day, b.household_bucket)
where household_bucket = 'D: 7+'
order by report_day`;r.large_households_over_time_data&&(r.large_households_over_time_data instanceof Error?ee.initialError=r.large_households_over_time_data:ee.initialData=r.large_households_over_time_data,r.large_households_over_time_columns&&(ee.knownColumns=r.large_households_over_time_columns));let me,ae=!1;const Oe=mt.createReactive({callback:ue=>{t(4,me=ue)},execFn:h},{id:"large_households_over_time",...ee});Oe(W,{noResolve:G,...ee}),globalThis[Symbol.for("large_households_over_time")]={get value(){return me}};let Y={initialData:void 0,initialError:void 0},se=it`with totals as (
  select
    day_name,
    value::double as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and is_total
    and value is not null
),
stats as (
  select
    day_name as day,
    count(*) as reports,
    avg(households) as mean,
    median(households) as median,
    stddev_samp(households) as std_dev,
    avg(households) - stddev_samp(households) as typical_low,
    avg(households) + stddev_samp(households) as typical_high
  from totals
  group by day_name
),
modes as (
  select
    day_name,
    households as mode,
    count(*) as frequency,
    row_number() over (
      partition by day_name
      order by count(*) desc, households
    ) as rn
  from totals
  group by day_name, households
)
select
  s.day,
  s.reports,
  round(s.mean, 2) as mean,
  s.median,
  m.mode,
  round(s.std_dev, 2) as std_dev,
  '~' || cast(round(s.typical_low) as integer) || ' to ' || cast(round(s.typical_high) as integer) as typical_range
from stats s
join modes m
  on s.day = m.day_name
 and m.rn = 1
order by case when s.day = 'Saturday' then 1 else 2 end`,Ce=`with totals as (
  select
    day_name,
    value::double as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and is_total
    and value is not null
),
stats as (
  select
    day_name as day,
    count(*) as reports,
    avg(households) as mean,
    median(households) as median,
    stddev_samp(households) as std_dev,
    avg(households) - stddev_samp(households) as typical_low,
    avg(households) + stddev_samp(households) as typical_high
  from totals
  group by day_name
),
modes as (
  select
    day_name,
    households as mode,
    count(*) as frequency,
    row_number() over (
      partition by day_name
      order by count(*) desc, households
    ) as rn
  from totals
  group by day_name, households
)
select
  s.day,
  s.reports,
  round(s.mean, 2) as mean,
  s.median,
  m.mode,
  round(s.std_dev, 2) as std_dev,
  '~' || cast(round(s.typical_low) as integer) || ' to ' || cast(round(s.typical_high) as integer) as typical_range
from stats s
join modes m
  on s.day = m.day_name
 and m.rn = 1
order by case when s.day = 'Saturday' then 1 else 2 end`;r.day_statistics_data&&(r.day_statistics_data instanceof Error?Y.initialError=r.day_statistics_data:Y.initialData=r.day_statistics_data,r.day_statistics_columns&&(Y.knownColumns=r.day_statistics_columns));let Te,re=!1;const Le=mt.createReactive({callback:ue=>{t(5,Te=ue)},execFn:h},{id:"day_statistics",...Y});return Le(Ce,{noResolve:se,...Y}),globalThis[Symbol.for("day_statistics")]={get value(){return Te}},l.$$set=ue=>{"data"in ue&&t(6,s=ue.data)},l.$$.update=()=>{l.$$.dirty[0]&64&&t(7,{data:r={},customFormattingSettings:o,__db:a}=s,r),l.$$.dirty[0]&128&&us.set(Object.keys(r).length>0),l.$$.dirty[1]&2&&i.params,l.$$.dirty[0]&3840&&(C||!T?C||(E(S,{noResolve:C,...g}),t(11,T=!0)):E(S,{noResolve:C})),l.$$.dirty[0]&61440&&(A||!J?A||(j(p,{noResolve:A,...q}),t(15,J=!0)):j(p,{noResolve:A})),l.$$.dirty[0]&983040&&(N||!L?N||(R(c,{noResolve:N,...M}),t(19,L=!0)):R(c,{noResolve:N})),l.$$.dirty[0]&15728640&&(ie||!P?ie||(ne(V,{noResolve:ie,...B}),t(23,P=!0)):ne(V,{noResolve:ie})),l.$$.dirty[0]&251658240&&(G||!ae?G||(Oe(W,{noResolve:G,...ee}),t(27,ae=!0)):Oe(W,{noResolve:G})),l.$$.dirty[0]&1879048192|l.$$.dirty[1]&1&&(se||!re?se||(Le(Ce,{noResolve:se,...Y}),t(31,re=!0)):Le(Ce,{noResolve:se}))},t(9,C=it`select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day`),t(10,S=`select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day`),t(13,A=it`with weekend_totals as (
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
order by weekend_start, day_name`),t(14,p=`with weekend_totals as (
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
order by weekend_start, day_name`),t(17,N=it`select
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
order by report_day`),t(18,c=`select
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
order by report_day`),t(21,ie=it`with bucketed as (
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
  ) as rolling_4wk_households
from daily_buckets b
order by b.report_day, b.household_bucket`),t(22,V=`with bucketed as (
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
  ) as rolling_4wk_households
from daily_buckets b
order by b.report_day, b.household_bucket`),t(25,G=it`select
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
  ) as rolling_4wk_households
from daily_buckets b
order by b.report_day, b.household_bucket)
where household_bucket = 'D: 7+'
order by report_day`),t(26,W=`select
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
  ) as rolling_4wk_households
from daily_buckets b
order by b.report_day, b.household_bucket)
where household_bucket = 'D: 7+'
order by report_day`),t(29,se=it`with totals as (
  select
    day_name,
    value::double as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and is_total
    and value is not null
),
stats as (
  select
    day_name as day,
    count(*) as reports,
    avg(households) as mean,
    median(households) as median,
    stddev_samp(households) as std_dev,
    avg(households) - stddev_samp(households) as typical_low,
    avg(households) + stddev_samp(households) as typical_high
  from totals
  group by day_name
),
modes as (
  select
    day_name,
    households as mode,
    count(*) as frequency,
    row_number() over (
      partition by day_name
      order by count(*) desc, households
    ) as rn
  from totals
  group by day_name, households
)
select
  s.day,
  s.reports,
  round(s.mean, 2) as mean,
  s.median,
  m.mode,
  round(s.std_dev, 2) as std_dev,
  '~' || cast(round(s.typical_low) as integer) || ' to ' || cast(round(s.typical_high) as integer) as typical_range
from stats s
join modes m
  on s.day = m.day_name
 and m.rn = 1
order by case when s.day = 'Saturday' then 1 else 2 end`),t(30,Ce=`with totals as (
  select
    day_name,
    value::double as households
  from link2feed.report_metrics
  where section_title = 'Households: Size (Unique)'
    and report_date >= '2025-01-01'
    and is_total
    and value is not null
),
stats as (
  select
    day_name as day,
    count(*) as reports,
    avg(households) as mean,
    median(households) as median,
    stddev_samp(households) as std_dev,
    avg(households) - stddev_samp(households) as typical_low,
    avg(households) + stddev_samp(households) as typical_high
  from totals
  group by day_name
),
modes as (
  select
    day_name,
    households as mode,
    count(*) as frequency,
    row_number() over (
      partition by day_name
      order by count(*) desc, households
    ) as rn
  from totals
  group by day_name, households
)
select
  s.day,
  s.reports,
  round(s.mean, 2) as mean,
  s.median,
  m.mode,
  round(s.std_dev, 2) as std_dev,
  '~' || cast(round(s.typical_low) as integer) || ' to ' || cast(round(s.typical_high) as integer) as typical_range
from stats s
join modes m
  on s.day = m.day_name
 and m.rn = 1
order by case when s.day = 'Saturday' then 1 else 2 end`),[f,Z,U,oe,me,Te,s,r,g,C,S,T,q,A,p,J,M,N,c,L,B,ie,V,P,ee,G,W,ae,Y,se,Ce,re,i]}class io extends Xe{constructor(e){super(),Ke(this,e,Zr,Qr,Ye,{data:6},null,[-1,-1])}}export{io as component};
