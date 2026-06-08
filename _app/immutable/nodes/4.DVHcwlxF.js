import{s as Ye,v as be,d as _,b as k,i as D,e as Q,h as X,j as le,a7 as pt,m as K,a8 as xt,C as lt,a9 as Mi,p as Mt,l as Ve,N as v,k as x,n as $,w as ve,aa as dl,x as De,y as Me,z as bi,ab as Nl,ac as Fn,r as He,ad as Pn,ae as zn,q as ot,t as xe,J as kt,af as hl,D as Bn,ag as qn,a1 as hi,A as Rt,E as Nt,a2 as Fl,ah as Un,a3 as ci,a4 as cl,I as vn,a0 as ml,c as Ni,u as Fi,g as Pi,a as zi,ai as wn,aj as Hn,ak as Gn,B as jn}from"../chunks/scheduler.DyOoecxJ.js";import{S as Xe,i as Ke,d as ge,t as H,f as Ct,j as bl,a as F,m as ke,b as we,e as Se,g as qe,c as Ue,k as Wn}from"../chunks/index.DRJ8jfE2.js";import{g as _t,h as wt,Y as gl,e as Tt,Z as Sn,_ as Ri,$ as Vn,a0 as Je,P as Pl,a1 as zl,a2 as Yn,a3 as mi,a4 as Xn,a5 as Kn,a6 as kl,a7 as wl,a8 as Cn,a9 as Qn,f as Zn,aa as Jn,ab as It,ac as pn,ad as xn,ae as ul,af as Bl,ag as ql,V as Ie,ah as Ul,ai as $n,aj as ft,ak as St,al as Di,am as es,an as Sl,ao as Cl,ap as Tn,aq as ts,ar as mt,O as is,S as ls,as as ns,at as ss,D as rs,au as os,av as as,aw as us,ax as vl,ay as Hl,az as fs}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.hYTdW2N3.js";import{w as _l}from"../chunks/entry.DXNVV5r3.js";import{h as it,p as ds}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as En}from"../chunks/stores.a5VgBJmF.js";function Gl(i){return t=>t.map(l=>{var n;const s={},r=Object.keys(l);for(const o of r){const a=(n=i[o])!=null?n:o;s[a]=l[o]}return s})}function hs(i,e){if(i.length===0||e.length===0)return{};const t=Object.keys(i[0]),l=Object.keys(e[0]),n={};for(const s of t)l.includes(s)&&(n[s]=s);return n}function cs(i,e,t){for(const l in t){const n=t[l];if(i[n]!==e[l])return!1}return!0}function ms(i,e){return l=>{if(!i.length)return l;const n=hs(l,i),s=Object.keys(i[0]);return l.flatMap(o=>{const a=i.filter(d=>cs(o,d,n));if(a.length)return a.map(d=>({...o,...d}));const u=Object.fromEntries(s.filter(d=>o[d]==null).map(d=>[d,void 0]));return{...o,...u}})}}function jl(i){return t=>{const l=t.map(n=>({...n}));for(const n in i){const s=i[n],r=typeof s=="function"?s(l):s,o=r!=null&&r[Symbol.iterator]&&typeof r!="string"?r:t.map(()=>r);let a=-1;for(const u of l)u[n]=o[++a]}return l}}function _s(i){return t=>{const l=bs(i),n=[];for(const s in l){const r=l[s];let o;typeof r=="function"?o=r(t):Array.isArray(r)?o=r:o=Array.from(new Set(t.map(a=>a[s]))),n.push(o.map(a=>({[s]:a})))}return ys(n)}}function ys(i){function e(l,n,s){if(!s.length&&n!=null){l.push(n);return}const r=s[0],o=s.slice(1);for(const a of r)e(l,{...n,...a},o)}const t=[];return e(t,null,i),t}function bs(i){if(Array.isArray(i)){const e={};for(const t of i)e[t]=t;return e}else if(typeof i=="object")return i;return{[i]:i}}function An(i){return t=>{const l=[];for(const n of t){const s={...n};for(const r in i)s[r]==null&&(s[r]=i[r]);l.push(s)}return l}}function Wl(i,e){return l=>{const n=_s(i)(l),s=ms(l)(n);return e?An(e)(s):s}}function Vl(i,e,t){return i==null||e==null?void 0:e===0&&i===0?0:!t&&e===0?void 0:i/e}function Yl(i,e,t){const l=typeof i=="function"?i:o=>o[i],n=o=>o[e],{predicate:s,allowDivideByZero:r}={};return s==null?(o,a,u)=>{const d=n(o),h=l(o,a,u);return Vl(h,d,r)}:(o,a,u)=>{if(!s(o,a,u))return;const d=n(o),h=l(o,a,u);return Vl(h,d,r)}}function gs(i){let e,t,l;return{c(){e=K("span"),t=xt("svg"),l=xt("path"),this.h()},l(n){e=X(n,"SPAN",{"aria-expanded":!0,class:!0});var s=le(e);t=pt(s,"svg",{viewBox:!0,width:!0,height:!0,class:!0});var r=le(t);l=pt(r,"path",{fill:!0,"fill-rule":!0,d:!0}),le(l).forEach(_),r.forEach(_),s.forEach(_),this.h()},h(){k(l,"fill",i[3]),k(l,"fill-rule","evenodd"),k(l,"d","M6.22 3.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 010-1.06z"),k(t,"viewBox","0 0 16 16"),k(t,"width",i[1]),k(t,"height",i[1]),k(t,"class","svelte-c6mrxw"),k(e,"aria-expanded",i[0]),k(e,"class","svelte-c6mrxw")},m(n,s){D(n,e,s),Q(e,t),Q(t,l)},p(n,[s]){s&8&&k(l,"fill",n[3]),s&2&&k(t,"width",n[1]),s&2&&k(t,"height",n[1]),s&1&&k(e,"aria-expanded",n[0])},i:be,o:be,d(n){n&&_(e)}}}function ks(i,e,t){let l,n,s=be,r=()=>(s(),s=lt(l,h=>t(3,n=h)),l);i.$$.on_destroy.push(()=>s());const{resolveColor:o}=_t();let{toggled:a=!1}=e,{color:u="base-content"}=e,{size:d=10}=e;return i.$$set=h=>{"toggled"in h&&t(0,a=h.toggled),"color"in h&&t(4,u=h.color),"size"in h&&t(1,d=h.size)},i.$$.update=()=>{i.$$.dirty&16&&r(t(2,l=o(u)))},[a,d,l,n,u]}class On extends Xe{constructor(e){super(),Ke(this,e,ks,gs,Ye,{toggled:0,color:4,size:1})}}function Xl(i,e,t){const l=i.slice();return l[12]=e[t],l[14]=t,l}function Kl(i,e,t){const l=i.slice();return l[15]=e[t],l[17]=t,l}function Ql(i,e,t){const l=i.slice();return l[15]=e[t],l}function Zl(i,e,t){const l=i.slice();return l[15]=e[t],l}function Jl(i){let e,t=i[15].id+"",l,n,s,r;return{c(){e=K("th"),l=Me(t),this.h()},l(o){e=X(o,"TH",{class:!0,style:!0,evidencetype:!0,evidencetypefidelity:!0});var a=le(e);l=De(a,t),a.forEach(_),this.h()},h(){var o,a;k(e,"class",n=dl(i[15].type)+" svelte-nkkkq7"),v(e,"width",i[6]+"%"),k(e,"evidencetype",s=((o=i[15].evidenceColumnType)==null?void 0:o.evidenceType)||"unavailable"),k(e,"evidencetypefidelity",r=((a=i[15].evidenceColumnType)==null?void 0:a.typeFidelity)||"unavailable")},m(o,a){D(o,e,a),Q(e,l)},p(o,a){var u,d;a&8&&t!==(t=o[15].id+"")&&ve(l,t),a&8&&n!==(n=dl(o[15].type)+" svelte-nkkkq7")&&k(e,"class",n),a&64&&v(e,"width",o[6]+"%"),a&8&&s!==(s=((u=o[15].evidenceColumnType)==null?void 0:u.evidenceType)||"unavailable")&&k(e,"evidencetype",s),a&8&&r!==(r=((d=o[15].evidenceColumnType)==null?void 0:d.typeFidelity)||"unavailable")&&k(e,"evidencetypefidelity",r)},d(o){o&&_(e)}}}function pl(i){let e,t=i[15].type+"",l,n,s,r;return{c(){e=K("th"),l=Me(t),this.h()},l(o){e=X(o,"TH",{class:!0,style:!0,evidencetype:!0,evidencetypefidelity:!0});var a=le(e);l=De(a,t),a.forEach(_),this.h()},h(){var o,a;k(e,"class",n=i[15].type+" type-indicator svelte-nkkkq7"),v(e,"width",i[6]+"%"),k(e,"evidencetype",s=((o=i[15].evidenceColumnType)==null?void 0:o.evidenceType)||"unavailable"),k(e,"evidencetypefidelity",r=((a=i[15].evidenceColumnType)==null?void 0:a.typeFidelity)||"unavailable")},m(o,a){D(o,e,a),Q(e,l)},p(o,a){var u,d;a&8&&t!==(t=o[15].type+"")&&ve(l,t),a&8&&n!==(n=o[15].type+" type-indicator svelte-nkkkq7")&&k(e,"class",n),a&64&&v(e,"width",o[6]+"%"),a&8&&s!==(s=((u=o[15].evidenceColumnType)==null?void 0:u.evidenceType)||"unavailable")&&k(e,"evidencetype",s),a&8&&r!==(r=((d=o[15].evidenceColumnType)==null?void 0:d.typeFidelity)||"unavailable")&&k(e,"evidencetypefidelity",r)},d(o){o&&_(e)}}}function ws(i){let e=(i[2]+i[14]+1).toLocaleString()+"",t;return{c(){t=Me(e)},l(l){t=De(l,e)},m(l,n){D(l,t,n)},p(l,n){n&4&&e!==(e=(l[2]+l[14]+1).toLocaleString()+"")&&ve(t,e)},d(l){l&&_(t)}}}function Ss(i){let e=(i[2]+i[14]+1).toLocaleString()+"",t;return{c(){t=Me(e)},l(l){t=De(l,e)},m(l,n){D(l,t,n)},p(l,n){n&4&&e!==(e=(l[2]+l[14]+1).toLocaleString()+"")&&ve(t,e)},d(l){l&&_(t)}}}function Cs(i){let e,t=(i[12][i[15].id]||"Ø")+"",l;return{c(){e=K("td"),l=Me(t),this.h()},l(n){e=X(n,"TD",{class:!0,style:!0});var s=le(e);l=De(s,t),s.forEach(_),this.h()},h(){k(e,"class","other svelte-nkkkq7"),v(e,"width",i[6]+"%")},m(n,s){D(n,e,s),Q(e,l)},p(n,s){s&40&&t!==(t=(n[12][n[15].id]||"Ø")+"")&&ve(l,t),s&64&&v(e,"width",n[6]+"%")},d(n){n&&_(e)}}}function Ts(i){let e,t,l=(i[12][i[15].id]??"Ø")+"",n,s;return{c(){e=K("td"),t=K("div"),n=Me(l),this.h()},l(r){e=X(r,"TD",{class:!0,style:!0,title:!0});var o=le(e);t=X(o,"DIV",{class:!0});var a=le(t);n=De(a,l),a.forEach(_),o.forEach(_),this.h()},h(){k(t,"class","svelte-nkkkq7"),k(e,"class","boolean svelte-nkkkq7"),v(e,"width",i[6]+"%"),k(e,"title",s=i[12][i[15].id])},m(r,o){D(r,e,o),Q(e,t),Q(t,n)},p(r,o){o&40&&l!==(l=(r[12][r[15].id]??"Ø")+"")&&ve(n,l),o&64&&v(e,"width",r[6]+"%"),o&40&&s!==(s=r[12][r[15].id])&&k(e,"title",s)},d(r){r&&_(e)}}}function Es(i){let e,t,l=(i[12][i[15].id]||"Ø")+"",n,s;return{c(){e=K("td"),t=K("div"),n=Me(l),this.h()},l(r){e=X(r,"TD",{class:!0,style:!0,title:!0});var o=le(e);t=X(o,"DIV",{class:!0});var a=le(t);n=De(a,l),a.forEach(_),o.forEach(_),this.h()},h(){k(t,"class","svelte-nkkkq7"),k(e,"class","string svelte-nkkkq7"),v(e,"width",i[6]+"%"),k(e,"title",s=i[12][i[15].id])},m(r,o){D(r,e,o),Q(e,t),Q(t,n)},p(r,o){o&40&&l!==(l=(r[12][r[15].id]||"Ø")+"")&&ve(n,l),o&64&&v(e,"width",r[6]+"%"),o&40&&s!==(s=r[12][r[15].id])&&k(e,"title",s)},d(r){r&&_(e)}}}function As(i){let e,t,l=Je(i[12][i[15].id],i[3][i[17]].format,i[3][i[17]].columnUnitSummary)+"",n,s;return{c(){e=K("td"),t=K("div"),n=Me(l),this.h()},l(r){e=X(r,"TD",{class:!0,style:!0,title:!0});var o=le(e);t=X(o,"DIV",{class:!0});var a=le(t);n=De(a,l),a.forEach(_),o.forEach(_),this.h()},h(){k(t,"class","svelte-nkkkq7"),k(e,"class","string svelte-nkkkq7"),v(e,"width",i[6]+"%"),k(e,"title",s=Je(i[12][i[15].id],i[3][i[17]].format,i[3][i[17]].columnUnitSummary))},m(r,o){D(r,e,o),Q(e,t),Q(t,n)},p(r,o){o&40&&l!==(l=Je(r[12][r[15].id],r[3][r[17]].format,r[3][r[17]].columnUnitSummary)+"")&&ve(n,l),o&64&&v(e,"width",r[6]+"%"),o&40&&s!==(s=Je(r[12][r[15].id],r[3][r[17]].format,r[3][r[17]].columnUnitSummary))&&k(e,"title",s)},d(r){r&&_(e)}}}function Os(i){let e,t=Je(i[12][i[15].id],i[3][i[17]].format,i[3][i[17]].columnUnitSummary)+"",l;return{c(){e=K("td"),l=Me(t),this.h()},l(n){e=X(n,"TD",{class:!0,style:!0});var s=le(e);l=De(s,t),s.forEach(_),this.h()},h(){k(e,"class","number svelte-nkkkq7"),v(e,"width",i[6]+"%")},m(n,s){D(n,e,s),Q(e,l)},p(n,s){s&40&&t!==(t=Je(n[12][n[15].id],n[3][n[17]].format,n[3][n[17]].columnUnitSummary)+"")&&ve(l,t),s&64&&v(e,"width",n[6]+"%")},d(n){n&&_(e)}}}function Ls(i){let e,t="Ø",l,n;return{c(){e=K("td"),l=Me(t),this.h()},l(s){e=X(s,"TD",{class:!0,style:!0});var r=le(e);l=De(r,t),r.forEach(_),this.h()},h(){k(e,"class",n="null "+i[3][i[17]].type+" svelte-nkkkq7"),v(e,"width",i[6]+"%")},m(s,r){D(s,e,r),Q(e,l)},p(s,r){r&8&&n!==(n="null "+s[3][s[17]].type+" svelte-nkkkq7")&&k(e,"class",n),r&64&&v(e,"width",s[6]+"%")},d(s){s&&_(e)}}}function xl(i){let e;function t(s,r){return s[12][s[15].id]==null?Ls:s[3][s[17]].type==="number"?Os:s[3][s[17]].type==="date"?As:s[3][s[17]].type==="string"?Es:s[3][s[17]].type==="boolean"?Ts:Cs}let l=t(i),n=l(i);return{c(){n.c(),e=He()},l(s){n.l(s),e=He()},m(s,r){n.m(s,r),D(s,e,r)},p(s,r){l===(l=t(s))&&n?n.p(s,r):(n.d(1),n=l(s),n&&(n.c(),n.m(e.parentNode,e)))},d(s){s&&_(e),n.d(s)}}}function $l(i){let e,t,l,n;function s(d,h){return d[14]===0?Ss:ws}let o=s(i)(i),a=wt(i[3]),u=[];for(let d=0;d<a.length;d+=1)u[d]=xl(Kl(i,a,d));return{c(){e=K("tr"),t=K("td"),o.c(),l=$();for(let d=0;d<u.length;d+=1)u[d].c();n=$(),this.h()},l(d){e=X(d,"TR",{});var h=le(e);t=X(h,"TD",{class:!0,style:!0});var g=le(t);o.l(g),g.forEach(_),l=x(h);for(let C=0;C<u.length;C+=1)u[C].l(h);n=x(h),h.forEach(_),this.h()},h(){k(t,"class","index svelte-nkkkq7"),v(t,"width","10%")},m(d,h){D(d,e,h),Q(e,t),o.m(t,null),Q(e,l);for(let g=0;g<u.length;g+=1)u[g]&&u[g].m(e,null);Q(e,n)},p(d,h){if(o.p(d,h),h&104){a=wt(d[3]);let g;for(g=0;g<a.length;g+=1){const C=Kl(d,a,g);u[g]?u[g].p(C,h):(u[g]=xl(C),u[g].c(),u[g].m(e,n))}for(;g<u.length;g+=1)u[g].d(1);u.length=a.length}},d(d){d&&_(e),o.d(),Mi(u,d)}}}function en(i){let e,t,l,n,s=(i[2]+Dt).toLocaleString()+"",r,o,a=(i[4]+Dt).toLocaleString()+"",u,d,h;return{c(){e=K("div"),t=K("input"),l=$(),n=K("span"),r=Me(s),o=Me(" of "),u=Me(a),this.h()},l(g){e=X(g,"DIV",{class:!0});var C=le(e);t=X(C,"INPUT",{type:!0,max:!0,step:!0,class:!0}),l=x(C),n=X(C,"SPAN",{class:!0});var S=le(n);r=De(S,s),o=De(S," of "),u=De(S,a),S.forEach(_),C.forEach(_),this.h()},h(){k(t,"type","range"),k(t,"max",i[4]),k(t,"step","1"),k(t,"class","slider svelte-nkkkq7"),k(n,"class","svelte-nkkkq7"),k(e,"class","pagination svelte-nkkkq7")},m(g,C){D(g,e,C),Q(e,t),Nl(t,i[2]),Q(e,l),Q(e,n),Q(n,r),Q(n,o),Q(n,u),d||(h=[Ve(t,"change",i[9]),Ve(t,"input",i[9]),Ve(t,"input",i[7])],d=!0)},p(g,C){C&16&&k(t,"max",g[4]),C&4&&Nl(t,g[2]),C&4&&s!==(s=(g[2]+Dt).toLocaleString()+"")&&ve(r,s),C&16&&a!==(a=(g[4]+Dt).toLocaleString()+"")&&ve(u,a)},d(g){g&&_(e),d=!1,bi(h)}}}function Is(i){let e,t,l,n,s,r,o,a,u,d,h,g,C,S,f,T,E,B,A,p,Z,J,j,M,N,c,U=wt(i[3]),L=[];for(let P=0;P<U.length;P+=1)L[P]=Jl(Zl(i,U,P));let R=wt(i[3]),z=[];for(let P=0;P<R.length;P+=1)z[P]=pl(Ql(i,R,P));let ie=wt(i[5]),V=[];for(let P=0;P<ie.length;P+=1)V[P]=$l(Xl(i,ie,P));let oe=i[4]>0&&en(i);return J=new gl({props:{class:"download-button",data:i[1],queryID:i[0],display:!0}}),{c(){e=K("div"),t=K("div"),l=K("table"),n=K("thead"),s=K("tr"),r=K("th"),o=$();for(let P=0;P<L.length;P+=1)L[P].c();a=$(),u=K("tr"),d=$(),h=K("tr"),g=K("th"),C=$();for(let P=0;P<z.length;P+=1)z[P].c();S=$(),f=K("tr"),T=$(),E=K("tbody");for(let P=0;P<V.length;P+=1)V[P].c();A=$(),oe&&oe.c(),p=$(),Z=K("div"),Se(J.$$.fragment),this.h()},l(P){e=X(P,"DIV",{class:!0});var se=le(e);t=X(se,"DIV",{class:!0});var ee=le(t);l=X(ee,"TABLE",{class:!0});var G=le(l);n=X(G,"THEAD",{});var W=le(n);s=X(W,"TR",{});var me=le(s);r=X(me,"TH",{class:!0,style:!0}),le(r).forEach(_),o=x(me);for(let re=0;re<L.length;re+=1)L[re].l(me);a=x(me),me.forEach(_),u=X(W,"TR",{}),le(u).forEach(_),d=x(W),h=X(W,"TR",{class:!0});var ae=le(h);g=X(ae,"TH",{class:!0,style:!0}),le(g).forEach(_),C=x(ae);for(let re=0;re<z.length;re+=1)z[re].l(ae);S=x(ae),ae.forEach(_),f=X(W,"TR",{}),le(f).forEach(_),W.forEach(_),T=x(G),E=X(G,"TBODY",{});var Ae=le(E);for(let re=0;re<V.length;re+=1)V[re].l(Ae);Ae.forEach(_),G.forEach(_),ee.forEach(_),A=x(se),oe&&oe.l(se),p=x(se),Z=X(se,"DIV",{class:!0});var Y=le(Z);we(J.$$.fragment,Y),Y.forEach(_),se.forEach(_),this.h()},h(){k(r,"class","index svelte-nkkkq7"),v(r,"width","10%"),k(g,"class","index type-indicator svelte-nkkkq7"),v(g,"width","10%"),k(h,"class","type-indicator svelte-nkkkq7"),k(l,"class","svelte-nkkkq7"),k(t,"class","scrollbox pretty-scrollbar svelte-nkkkq7"),k(Z,"class","footer svelte-nkkkq7"),k(e,"class","results-pane py-1 svelte-nkkkq7")},m(P,se){D(P,e,se),Q(e,t),Q(t,l),Q(l,n),Q(n,s),Q(s,r),Q(s,o);for(let ee=0;ee<L.length;ee+=1)L[ee]&&L[ee].m(s,null);Q(s,a),Q(n,u),Q(n,d),Q(n,h),Q(h,g),Q(h,C);for(let ee=0;ee<z.length;ee+=1)z[ee]&&z[ee].m(h,null);Q(h,S),Q(n,f),Q(l,T),Q(l,E);for(let ee=0;ee<V.length;ee+=1)V[ee]&&V[ee].m(E,null);Q(e,A),oe&&oe.m(e,null),Q(e,p),Q(e,Z),ke(J,Z,null),M=!0,N||(c=Ve(E,"wheel",i[8]),N=!0)},p(P,[se]){if(se&72){U=wt(P[3]);let G;for(G=0;G<U.length;G+=1){const W=Zl(P,U,G);L[G]?L[G].p(W,se):(L[G]=Jl(W),L[G].c(),L[G].m(s,a))}for(;G<L.length;G+=1)L[G].d(1);L.length=U.length}if(se&72){R=wt(P[3]);let G;for(G=0;G<R.length;G+=1){const W=Ql(P,R,G);z[G]?z[G].p(W,se):(z[G]=pl(W),z[G].c(),z[G].m(h,S))}for(;G<z.length;G+=1)z[G].d(1);z.length=R.length}if(se&108){ie=wt(P[5]);let G;for(G=0;G<ie.length;G+=1){const W=Xl(P,ie,G);V[G]?V[G].p(W,se):(V[G]=$l(W),V[G].c(),V[G].m(E,null))}for(;G<V.length;G+=1)V[G].d(1);V.length=ie.length}P[4]>0?oe?oe.p(P,se):(oe=en(P),oe.c(),oe.m(e,p)):oe&&(oe.d(1),oe=null);const ee={};se&2&&(ee.data=P[1]),se&1&&(ee.queryID=P[0]),J.$set(ee)},i(P){M||(P&&(B||Mt(()=>{B=bl(l,Sn,{}),B.start()})),F(J.$$.fragment,P),P&&Mt(()=>{M&&(j||(j=Ct(e,Tt,{},!0)),j.run(1))}),M=!0)},o(P){H(J.$$.fragment,P),P&&(j||(j=Ct(e,Tt,{},!1)),j.run(0)),M=!1},d(P){P&&_(e),Mi(L,P),Mi(z,P),Mi(V,P),oe&&oe.d(),ge(J),P&&j&&j.end(),N=!1,c()}}}let Dt=5;function Ds(i,e,t){let l,n,s,r,{queryID:o}=e,{data:a}=e,u=0,d;function h(){d=a.slice(u,u+Dt),t(5,r=d)}const g=Vn(f=>{t(2,u=Math.min(Math.max(0,u+Math.floor(f.deltaY/Math.abs(f.deltaY))),s)),h()},60);function C(f){if(Math.abs(f.deltaX)>=Math.abs(f.deltaY))return;const T=f.deltaY<0&&u===0,E=f.deltaY>0&&u===s;T||E||(f.preventDefault(),g(f))}function S(){u=Fn(this.value),t(2,u)}return i.$$set=f=>{"queryID"in f&&t(0,o=f.queryID),"data"in f&&t(1,a=f.data)},i.$$.update=()=>{i.$$.dirty&2&&t(3,l=Ri(a,"array")),i.$$.dirty&8&&t(6,n=90/(l.length+1)),i.$$.dirty&2&&t(4,s=Math.max(a.length-Dt,0)),i.$$.dirty&6&&t(5,r=a.slice(u,u+Dt))},[o,a,u,l,s,r,n,h,C,S]}class Ms extends Xe{constructor(e){super(),Ke(this,e,Ds,Is,Ye,{queryID:0,data:1})}}const tn={comment:{pattern:/(^|[^\\])(?:\/\*[\s\S]*?\*\/|(?:--|\/\/|#).*)/,lookbehind:!0},variable:[{pattern:/@(["'`])(?:\\[\s\S]|(?!\1)[^\\])+\1/,greedy:!0},/@[\w.$]+/],string:{pattern:/(^|[^@\\])("|')(?:\\[\s\S]|(?!\2)[^\\]|\2\2)*\2/,greedy:!0,lookbehind:!0},identifier:{pattern:/(^|[^@\\])`(?:\\[\s\S]|[^`\\]|``)*`/,greedy:!0,lookbehind:!0,inside:{punctuation:/^`|`$/}},function:/\b(?:AVG|COUNT|FIRST|FORMAT|LAST|LCASE|LEN|MAX|MID|MIN|MOD|NOW|ROUND|SUM|UCASE)(?=\s*\()/i,keyword:/\b(?:ACTION|ADD|AFTER|ALGORITHM|ALL|ALTER|ANALYZE|ANY|APPLY|AS|ASC|AUTHORIZATION|AUTO_INCREMENT|BACKUP|BDB|BEGIN|BERKELEYDB|BIGINT|BINARY|BIT|BLOB|BOOL|BOOLEAN|BREAK|BROWSE|BTREE|BULK|BY|CALL|CASCADED?|CASE|CHAIN|CHAR(?:ACTER|SET)?|CHECK(?:POINT)?|CLOSE|CLUSTERED|COALESCE|COLLATE|COLUMNS?|COMMENT|COMMIT(?:TED)?|COMPUTE|CONNECT|CONSISTENT|CONSTRAINT|CONTAINS(?:TABLE)?|CONTINUE|CONVERT|CREATE|CROSS|CURRENT(?:_DATE|_TIME|_TIMESTAMP|_USER)?|CURSOR|CYCLE|DATA(?:BASES?)?|DATE(?:TIME)?|DAY|DBCC|DEALLOCATE|DEC|DECIMAL|DECLARE|DEFAULT|DEFINER|DELAYED|DELETE|DELIMITERS?|DENY|DESC|DESCRIBE|DETERMINISTIC|DISABLE|DISCARD|DISK|DISTINCT|DISTINCTROW|DISTRIBUTED|DO|DOUBLE|DROP|DUMMY|DUMP(?:FILE)?|DUPLICATE|ELSE(?:IF)?|ENABLE|ENCLOSED|END|ENGINE|ENUM|ERRLVL|ERRORS|ESCAPED?|EXCEPT|EXEC(?:UTE)?|EXISTS|EXIT|EXPLAIN|EXTENDED|FETCH|FIELDS|FILE|FILLFACTOR|FIRST|FIXED|FLOAT|FOLLOWING|FOR(?: EACH ROW)?|FORCE|FOREIGN|FREETEXT(?:TABLE)?|FROM|FULL|FUNCTION|GEOMETRY(?:COLLECTION)?|GLOBAL|GOTO|GRANT|GROUP|HANDLER|HASH|HAVING|HOLDLOCK|HOUR|IDENTITY(?:COL|_INSERT)?|IF|IGNORE|IMPORT|INDEX|INFILE|INNER|INNODB|INOUT|INSERT|INT|INTEGER|INTERSECT|INTERVAL|INTO|INVOKER|ISOLATION|ITERATE|JOIN|KEYS?|KILL|LANGUAGE|LAST|LEAVE|LEFT|LEVEL|LIMIT|LINENO|LINES|LINESTRING|LOAD|LOCAL|LOCK|LONG(?:BLOB|TEXT)|LOOP|MATCH(?:ED)?|MEDIUM(?:BLOB|INT|TEXT)|MERGE|MIDDLEINT|MINUTE|MODE|MODIFIES|MODIFY|MONTH|MULTI(?:LINESTRING|POINT|POLYGON)|NATIONAL|NATURAL|NCHAR|NEXT|NO|NONCLUSTERED|NULLIF|NUMERIC|OFF?|OFFSETS?|ON|OPEN(?:DATASOURCE|QUERY|ROWSET)?|OPTIMIZE|OPTION(?:ALLY)?|ORDER|OUT(?:ER|FILE)?|OVER|PARTIAL|PARTITION|PERCENT|PIVOT|PLAN|POINT|POLYGON|PRECEDING|PRECISION|PREPARE|PREV|PRIMARY|PRINT|PRIVILEGES|PROC(?:EDURE)?|PUBLIC|PURGE|QUICK|RAISERROR|READS?|REAL|RECONFIGURE|REFERENCES|RELEASE|RENAME|REPEAT(?:ABLE)?|REPLACE|REPLICATION|REQUIRE|RESIGNAL|RESTORE|RESTRICT|RETURN(?:ING|S)?|REVOKE|RIGHT|ROLLBACK|ROUTINE|ROW(?:COUNT|GUIDCOL|S)?|RTREE|RULE|SAVE(?:POINT)?|SCHEMA|SECOND|SELECT|SERIAL(?:IZABLE)?|SESSION(?:_USER)?|SET(?:USER)?|SHARE|SHOW|SHUTDOWN|SIMPLE|SMALLINT|SNAPSHOT|SOME|SONAME|SQL|START(?:ING)?|STATISTICS|STATUS|STRIPED|SYSTEM_USER|TABLES?|TABLESPACE|TEMP(?:ORARY|TABLE)?|TERMINATED|TEXT(?:SIZE)?|THEN|TIME(?:STAMP)?|TINY(?:BLOB|INT|TEXT)|TOP?|TRAN(?:SACTIONS?)?|TRIGGER|TRUNCATE|TSEQUAL|TYPES?|UNBOUNDED|UNCOMMITTED|UNDEFINED|UNION|UNIQUE|UNLOCK|UNPIVOT|UNSIGNED|UPDATE(?:TEXT)?|USAGE|USE|USER|USING|VALUES?|VAR(?:BINARY|CHAR|CHARACTER|YING)|VIEW|WAITFOR|WARNINGS|WHEN|WHERE|WHILE|WITH(?: ROLLUP|IN)?|WORK|WRITE(?:TEXT)?|YEAR)\b/i,boolean:/\b(?:FALSE|NULL|TRUE)\b/i,number:/\b0x[\da-f]+\b|\b\d+(?:\.\d*)?|\B\.\d+\b/i,operator:/[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|\b(?:AND|BETWEEN|DIV|ILIKE|IN|IS|LIKE|NOT|OR|REGEXP|RLIKE|SOUNDS LIKE|XOR)\b/i,punctuation:/[;[\]()`,.]/};function Rs(i){let e,t,l,n,s=Pl.highlight(i[0],tn)+"",r;return{c(){e=K("pre"),t=Me("  "),l=K("code"),n=new zn(!1),r=Me(`
`),this.h()},l(o){e=X(o,"PRE",{class:!0});var a=le(e);t=De(a,"  "),l=X(a,"CODE",{class:!0});var u=le(l);n=Pn(u,!1),u.forEach(_),r=De(a,`
`),a.forEach(_),this.h()},h(){n.a=null,k(l,"class","language-sql svelte-1v2cb81"),k(e,"class","text-xs max-h-56 overflow-auto pretty-scrollbar")},m(o,a){D(o,e,a),Q(e,t),Q(e,l),n.m(s,l),Q(e,r)},p(o,[a]){a&1&&s!==(s=Pl.highlight(o[0],tn)+"")&&n.p(s)},i:be,o:be,d(o){o&&_(e)}}}function Ns(i,e,t){let{code:l=""}=e;return i.$$set=n=>{"code"in n&&t(0,l=n.code)},[l]}class Ln extends Xe{constructor(e){super(),Ke(this,e,Ns,Rs,Ye,{code:0})}}function Fs(i){let e,t="Compiled",l,n,s="Written",r,o;return{c(){e=K("button"),e.textContent=t,l=$(),n=K("button"),n.textContent=s,this.h()},l(a){e=X(a,"BUTTON",{class:!0,"data-svelte-h":!0}),ot(e)!=="svelte-1vzm9jy"&&(e.textContent=t),l=x(a),n=X(a,"BUTTON",{class:!0,"data-svelte-h":!0}),ot(n)!=="svelte-5roa31"&&(n.textContent=s),this.h()},h(){k(e,"class","off svelte-1mcdez6"),k(n,"class","on svelte-1mcdez6")},m(a,u){D(a,e,u),D(a,l,u),D(a,n,u),r||(o=Ve(e,"click",i[1]),r=!0)},p:be,d(a){a&&(_(e),_(l),_(n)),r=!1,o()}}}function Ps(i){let e,t="Compiled",l,n,s="Written",r,o;return{c(){e=K("button"),e.textContent=t,l=$(),n=K("button"),n.textContent=s,this.h()},l(a){e=X(a,"BUTTON",{class:!0,"data-svelte-h":!0}),ot(e)!=="svelte-1ofx42v"&&(e.textContent=t),l=x(a),n=X(a,"BUTTON",{class:!0,"data-svelte-h":!0}),ot(n)!=="svelte-v36xno"&&(n.textContent=s),this.h()},h(){k(e,"class","on svelte-1mcdez6"),k(n,"class","off svelte-1mcdez6")},m(a,u){D(a,e,u),D(a,l,u),D(a,n,u),r||(o=Ve(n,"click",i[1]),r=!0)},p:be,d(a){a&&(_(e),_(l),_(n)),r=!1,o()}}}function zs(i){let e,t,l;function n(o,a){return o[0]?Ps:Fs}let s=n(i),r=s(i);return{c(){e=K("div"),r.c(),this.h()},l(o){e=X(o,"DIV",{class:!0});var a=le(e);r.l(a),a.forEach(_),this.h()},h(){k(e,"class","toggle svelte-1mcdez6")},m(o,a){D(o,e,a),r.m(e,null),l=!0},p(o,[a]){s===(s=n(o))&&r?r.p(o,a):(r.d(1),r=s(o),r&&(r.c(),r.m(e,null)))},i(o){l||(o&&Mt(()=>{l&&(t||(t=Ct(e,Tt,{},!0)),t.run(1))}),l=!0)},o(o){o&&(t||(t=Ct(e,Tt,{},!1)),t.run(0)),l=!1},d(o){o&&_(e),r.d(),o&&t&&t.end()}}}function Bs(i,e,t){let{showCompiled:l}=e;const n=function(){t(0,l=!l)};return i.$$set=s=>{"showCompiled"in s&&t(0,l=s.showCompiled)},[l,n]}class qs extends Xe{constructor(e){super(),Ke(this,e,Bs,zs,Ye,{showCompiled:0})}}function ln(i){let e,t,l,n,s,r,o,a,u,d,h,g,C,S,f,T,E;n=new On({props:{toggled:i[10]}});let B=i[10]&&i[4]&&nn(i),A=i[10]&&sn(i);const p=[Ws,js,Gs,Hs],Z=[];function J(M,N){return M[6]?0:M[8]?1:M[2].loading?2:3}h=J(i),g=Z[h]=p[h](i);let j=i[8]>0&&!i[6]&&i[9]&&rn(i);return{c(){e=K("div"),t=K("div"),l=K("button"),Se(n.$$.fragment),s=$(),r=Me(i[0]),o=$(),B&&B.c(),a=$(),A&&A.c(),u=$(),d=K("button"),g.c(),C=$(),j&&j.c(),this.h()},l(M){e=X(M,"DIV",{class:!0});var N=le(e);t=X(N,"DIV",{class:!0});var c=le(t);l=X(c,"BUTTON",{type:!0,"aria-label":!0,class:!0});var U=le(l);we(n.$$.fragment,U),s=x(U),r=De(U,i[0]),U.forEach(_),o=x(c),B&&B.l(c),a=x(c),A&&A.l(c),c.forEach(_),u=x(N),d=X(N,"BUTTON",{type:!0,"aria-label":!0,class:!0});var L=le(d);g.l(L),L.forEach(_),C=x(N),j&&j.l(N),N.forEach(_),this.h()},h(){k(l,"type","button"),k(l,"aria-label","show-sql"),k(l,"class","title svelte-1p12lev"),k(t,"class","container-a svelte-1p12lev"),k(d,"type","button"),k(d,"aria-label","view-query"),k(d,"class",dl("status-bar")+" svelte-1p12lev"),kt(d,"error",i[6]),kt(d,"success",!i[6]),kt(d,"open",i[9]),kt(d,"closed",!i[9]),k(e,"class","scrollbox svelte-1p12lev")},m(M,N){D(M,e,N),Q(e,t),Q(t,l),ke(n,l,null),Q(l,s),Q(l,r),Q(t,o),B&&B.m(t,null),Q(t,a),A&&A.m(t,null),Q(e,u),Q(e,d),Z[h].m(d,null),Q(e,C),j&&j.m(e,null),f=!0,T||(E=[Ve(l,"click",i[15]),Ve(d,"click",i[16])],T=!0)},p(M,N){const c={};N&1024&&(c.toggled=M[10]),n.$set(c),(!f||N&1)&&ve(r,M[0]),M[10]&&M[4]?B?(B.p(M,N),N&1040&&F(B,1)):(B=nn(M),B.c(),F(B,1),B.m(t,a)):B&&(qe(),H(B,1,1,()=>{B=null}),Ue()),M[10]?A?(A.p(M,N),N&1024&&F(A,1)):(A=sn(M),A.c(),F(A,1),A.m(t,null)):A&&(qe(),H(A,1,1,()=>{A=null}),Ue());let U=h;h=J(M),h===U?Z[h].p(M,N):(qe(),H(Z[U],1,1,()=>{Z[U]=null}),Ue(),g=Z[h],g?g.p(M,N):(g=Z[h]=p[h](M),g.c()),F(g,1),g.m(d,null)),(!f||N&64)&&kt(d,"error",M[6]),(!f||N&64)&&kt(d,"success",!M[6]),(!f||N&512)&&kt(d,"open",M[9]),(!f||N&512)&&kt(d,"closed",!M[9]),M[8]>0&&!M[6]&&M[9]?j?(j.p(M,N),N&832&&F(j,1)):(j=rn(M),j.c(),F(j,1),j.m(e,null)):j&&(qe(),H(j,1,1,()=>{j=null}),Ue())},i(M){f||(F(n.$$.fragment,M),F(B),F(A),F(g),F(j),M&&Mt(()=>{f&&(S||(S=Ct(e,Tt,{},!0)),S.run(1))}),f=!0)},o(M){H(n.$$.fragment,M),H(B),H(A),H(g),H(j),M&&(S||(S=Ct(e,Tt,{},!1)),S.run(0)),f=!1},d(M){M&&_(e),ge(n),B&&B.d(),A&&A.d(),Z[h].d(),j&&j.d(),M&&S&&S.end(),T=!1,bi(E)}}}function nn(i){let e,t,l;function n(r){i[20](r)}let s={};return i[5]!==void 0&&(s.showCompiled=i[5]),e=new qs({props:s}),Bn.push(()=>Wn(e,"showCompiled",n)),{c(){Se(e.$$.fragment)},l(r){we(e.$$.fragment,r)},m(r,o){ke(e,r,o),l=!0},p(r,o){const a={};!t&&o&32&&(t=!0,a.showCompiled=r[5],qn(()=>t=!1)),e.$set(a)},i(r){l||(F(e.$$.fragment,r),l=!0)},o(r){H(e.$$.fragment,r),l=!1},d(r){ge(e,r)}}}function sn(i){let e,t,l,n,s;const r=[vs,Us],o=[];function a(u,d){return u[5]?0:1}return t=a(i),l=o[t]=r[t](i),{c(){e=K("div"),l.c(),this.h()},l(u){e=X(u,"DIV",{class:!0});var d=le(e);l.l(d),d.forEach(_),this.h()},h(){k(e,"class","code-container svelte-1p12lev")},m(u,d){D(u,e,d),o[t].m(e,null),s=!0},p(u,d){let h=t;t=a(u),t===h?o[t].p(u,d):(qe(),H(o[h],1,1,()=>{o[h]=null}),Ue(),l=o[t],l?l.p(u,d):(l=o[t]=r[t](u),l.c()),F(l,1),l.m(e,null))},i(u){s||(F(l),u&&Mt(()=>{s&&(n||(n=Ct(e,Tt,{},!0)),n.run(1))}),s=!0)},o(u){H(l),u&&(n||(n=Ct(e,Tt,{},!1)),n.run(0)),s=!1},d(u){u&&_(e),o[t].d(),u&&n&&n.end()}}}function Us(i){let e,t;return e=new Ln({props:{code:i[3]}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n&8&&(s.code=l[3]),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function vs(i){let e,t;return e=new Ln({props:{code:i[1].originalText}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n&2&&(s.code=l[1].originalText),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function Hs(i){let e;return{c(){e=Me("ran successfully but no data was returned")},l(t){e=De(t,"ran successfully but no data was returned")},m(t,l){D(t,e,l)},p:be,i:be,o:be,d(t){t&&_(e)}}}function Gs(i){let e;return{c(){e=Me("loading...")},l(t){e=De(t,"loading...")},m(t,l){D(t,e,l)},p:be,i:be,o:be,d(t){t&&_(e)}}}function js(i){let e,t,l=i[8].toLocaleString()+"",n,s,r=i[8]>1?"records":"record",o,a,u=i[7].toLocaleString()+"",d,h,g=i[7]>1?"properties":"property",C,S;return e=new On({props:{toggled:i[9],color:i[12].colors.info}}),{c(){Se(e.$$.fragment),t=$(),n=Me(l),s=$(),o=Me(r),a=Me(" with "),d=Me(u),h=$(),C=Me(g)},l(f){we(e.$$.fragment,f),t=x(f),n=De(f,l),s=x(f),o=De(f,r),a=De(f," with "),d=De(f,u),h=x(f),C=De(f,g)},m(f,T){ke(e,f,T),D(f,t,T),D(f,n,T),D(f,s,T),D(f,o,T),D(f,a,T),D(f,d,T),D(f,h,T),D(f,C,T),S=!0},p(f,T){const E={};T&512&&(E.toggled=f[9]),T&4096&&(E.color=f[12].colors.info),e.$set(E),(!S||T&256)&&l!==(l=f[8].toLocaleString()+"")&&ve(n,l),(!S||T&256)&&r!==(r=f[8]>1?"records":"record")&&ve(o,r),(!S||T&128)&&u!==(u=f[7].toLocaleString()+"")&&ve(d,u),(!S||T&128)&&g!==(g=f[7]>1?"properties":"property")&&ve(C,g)},i(f){S||(F(e.$$.fragment,f),S=!0)},o(f){H(e.$$.fragment,f),S=!1},d(f){f&&(_(t),_(n),_(s),_(o),_(a),_(d),_(h),_(C)),ge(e,f)}}}function Ws(i){let e=i[6].message+"",t;return{c(){t=Me(e)},l(l){t=De(l,e)},m(l,n){D(l,t,n)},p(l,n){n&64&&e!==(e=l[6].message+"")&&ve(t,e)},i:be,o:be,d(l){l&&_(t)}}}function rn(i){let e,t;return e=new Ms({props:{data:i[1],queryID:i[0]}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n&2&&(s.data=l[1]),n&1&&(s.queryID=l[0]),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function Vs(i){let e,t,l,n=i[11]&&ln(i);return{c(){e=K("div"),n&&n.c(),this.h()},l(s){e=X(s,"DIV",{class:!0});var r=le(e);n&&n.l(r),r.forEach(_),this.h()},h(){k(e,"class","over-container svelte-1p12lev")},m(s,r){D(s,e,r),n&&n.m(e,null),l=!0},p(s,[r]){s[11]?n?(n.p(s,r),r&2048&&F(n,1)):(n=ln(s),n.c(),F(n,1),n.m(e,null)):n&&(qe(),H(n,1,1,()=>{n=null}),Ue())},i(s){l||(F(n),s&&(t||Mt(()=>{t=bl(e,Sn,{}),t.start()})),l=!0)},o(s){H(n),l=!1},d(s){s&&_(e),n&&n.d()}}}function Ys(i,e,t){let l,n,s,r,o=be,a=()=>(o(),o=lt(f,c=>t(2,r=c)),f),u,d,h,g,C;xe(i,En,c=>t(19,h=c)),xe(i,Yn,c=>t(11,g=c)),i.$$.on_destroy.push(()=>o());let{queryID:S}=e,{queryResult:f}=e;a();let T=zl("showSQL_".concat(S),!1);xe(i,T,c=>t(10,d=c));let E=zl(`showResults_${S}`);xe(i,E,c=>t(9,u=c));const B=function(){hl(T,d=!d,d)},A=function(){!j&&r.length>0&&hl(E,u=!u,u)};let p,Z,J=!0,j;const{theme:M}=_t();xe(i,M,c=>t(12,C=c));function N(c){J=c,t(5,J)}return i.$$set=c=>{"queryID"in c&&t(0,S=c.queryID),"queryResult"in c&&a(t(1,f=c.queryResult))},i.$$.update=()=>{if(i.$$.dirty&524288&&t(18,l=h.data.evidencemeta.queries),i.$$.dirty&4&&(r?t(6,j=r.error):t(6,j=new Error("queryResult is undefined"))),i.$$.dirty&4&&t(8,n=(r==null?void 0:r.length)??0),i.$$.dirty&4&&t(7,s=r.columns.length??(r==null?void 0:r._evidenceColumnTypes.length)??0),i.$$.dirty&262145){let c=l==null?void 0:l.find(U=>U.id===S);c&&(t(3,p=c.inputQueryString),t(4,Z=c.compiled&&c.compileError===void 0))}},[S,f,r,p,Z,J,j,s,n,u,d,g,C,T,E,B,A,M,l,h,N]}class ei extends Xe{constructor(e){super(),Ke(this,e,Ys,Vs,Ye,{queryID:0,queryResult:1})}}const $t=Symbol.for("__evidence-chart-window-debug__"),Xs=(i,e)=>{window[$t]||(window[$t]={}),window[$t][i]=e},Ks=i=>{window[$t]||(window[$t]={}),delete window[$t][i]},Zt=500,Qs=(i,e)=>{var S;const t=["iPad Simulator","iPhone Simulator","iPod Simulator","iPad","iPhone","iPod"].includes(navigator.platform)&&i.clientWidth*3*i.clientHeight*3>16777215;mi("light",wl),mi("dark",Cn);let l;const n=()=>{l=kl(i,e.theme,{renderer:t?"svg":e.renderer??"canvas"})};n(),Xs(l.id,l),e.connectGroup&&(l.group=e.connectGroup,Xn(e.connectGroup));const s=()=>{if(e.seriesColors){const f=l.getOption();if(!f)return;const T={...f};for(const E of Object.keys(e.seriesColors)){const B=f.series.findIndex(A=>A.name===E);B!==-1&&(T.series[B]={...T.series[B],itemStyle:{...T.series[B].itemStyle,color:e.seriesColors[E]}})}l.setOption(T)}},r=()=>{e.echartsOptions&&l.setOption({...e.echartsOptions})},o=()=>{let f=[];if(e.seriesOptions){const T=e.config.series.reduce((E,{evidenceSeriesType:B},A)=>((B==="reference_line"||B==="reference_area"||B==="reference_point")&&E.push(A),E),[]);for(let E=0;E<e.config.series.length;E++)T.includes(E)?f.push({}):f.push({...e.seriesOptions});l.setOption({series:f})}};l.setOption({...e.config,animationDuration:Zt,animationDurationUpdate:Zt}),s(),r(),o();const a=e.dispatch;l.on("click",function(f){a("click",f)});const u=i.parentElement,d=Kn(()=>{l.resize({animation:{duration:Zt}}),g()},100);let h;window.ResizeObserver&&u?(h=new ResizeObserver(d),h.observe(u)):window.addEventListener("resize",d);const g=()=>{if(e.showAllXAxisLabels){const f=l.getOption();if(!f)return;const T=new Set(f.series.flatMap(A=>{var p;return(p=A.data)==null?void 0:p.map(Z=>Z[0])})),E=4/5,B=(i==null?void 0:i.clientWidth)??0;if(!e.swapXY){const A={xAxis:{axisLabel:{interval:0,overflow:e.xAxisLabelOverflow,width:B*E/T.size}}};l.setOption(A)}}},C=f=>{f.theme!==e.theme&&(l.dispose(),e=f,n()),e=f,l.setOption({...e.config,animationDuration:Zt,animationDurationUpdate:Zt},!0),s(),r(),o(),l.resize({animation:{duration:Zt}}),g()};return d(),window[S=Symbol.for("chart renders")]??(window[S]=0),window[Symbol.for("chart renders")]++,{update(f){window[Symbol.for("chart renders")]++,C(f)},destroy(){h?h.unobserve(u):window.removeEventListener("resize",d),l.dispose(),Ks(l.id)}}},Zs=(i,e)=>{mi("light",wl),mi("dark",Cn),console.log("echartsCanvasDownloadAction",e.theme);const t=kl(i,e.theme,{renderer:"canvas"});e.config.animation=!1,t.setOption(e.config);const l=()=>{if(e.seriesColors){const u=t.getOption();if(!u)return;const d={...u};for(const h of Object.keys(e.seriesColors)){const g=u.series.findIndex(C=>C.name===h);g!==-1&&(d.series[g]={...d.series[g],itemStyle:{...d.series[g].itemStyle,color:e.seriesColors[h]}})}t.setOption(d)}},n=()=>{e.echartsOptions&&t.setOption({...e.echartsOptions})},s=()=>{let u=[];if(e.seriesOptions){const d=e.config.series.reduce((h,{evidenceSeriesType:g},C)=>((g==="reference_line"||g==="reference_area"||g==="reference_point")&&h.push(C),h),[]);for(let h=0;h<e.config.series.length;h++)d.includes(h)?u.push({}):u.push({...e.seriesOptions});t.setOption({series:u})}};n(),l(),s();let r=t.getConnectedDataURL({type:"png",pixelRatio:3,backgroundColor:e.backgroundColor,excludeComponents:["toolbox"]});const o=new Date,a=new Date(o.getTime()-o.getTimezoneOffset()*6e4).toISOString().slice(0,19).replaceAll(":","-");return Qn(r,(e.evidenceChartTitle??e.queryID??"evidence-chart")+`_${a}.png`),t.dispose(),{destroy(){t.dispose()}}},_i=(i,e)=>{mi("evidence-light",wl);const{config:t,ratio:l,echartsOptions:n,seriesOptions:s,seriesColors:r,isMap:o,extraHeight:a,width:u}=e;let d={renderer:"canvas"};o&&(d.height=u*.5+a,i&&i.parentNode&&(i.style.height=d.height+"px",i.parentNode.style.height=d.height+"px"));const h=kl(i,"evidence-light",d);t.animation=!1,h.setOption(t),n&&h.setOption(n);const g=()=>{if(r){const T=h.getOption();if(!T)return;const E={...T};for(const B of Object.keys(r)){const A=T.series.findIndex(p=>p.name===B);A!==-1&&(E.series[A]={...E.series[A],itemStyle:{...E.series[A].itemStyle,color:r[B]}})}h.setOption(E)}},C=()=>{n&&h.setOption({...n})},S=()=>{let T=[];if(s){const E=t.series.reduce((B,{evidenceSeriesType:A},p)=>((A==="reference_line"||A==="reference_area"||A==="reference_point")&&B.push(p),B),[]);for(let B=0;B<t.series.length;B++)E.includes(B)?T.push({}):T.push({...s});h.setOption({series:T})}};C(),g(),S();let f=h.getConnectedDataURL({type:"jpeg",pixelRatio:l,backgroundColor:"#fff",excludeComponents:["toolbox"]});i.innerHTML=`<img src=${f} width="100%" style="
        position: absolute; 
        top: 0;
        user-select: all;
        -webkit-user-select: all;
        -moz-user-select: all;
        -ms-user-select: all;
    " />`,e.config.animation=!0};function Js(i){let e;function t(s,r){return s[9]?$s:xs}let l=t(i),n=l(i);return{c(){n.c(),e=He()},l(s){n.l(s),e=He()},m(s,r){n.m(s,r),D(s,e,r)},p(s,r){l===(l=t(s))&&n?n.p(s,r):(n.d(1),n=l(s),n&&(n.c(),n.m(e.parentNode,e)))},d(s){s&&_(e),n.d(s)}}}function ps(i){let e,t,l,n;return{c(){e=K("div"),this.h()},l(s){e=X(s,"DIV",{class:!0,style:!0}),le(e).forEach(_),this.h()},h(){k(e,"class","chart"),v(e,"height",i[1]),v(e,"width",i[2]),v(e,"margin-left","0"),v(e,"margin-top","15px"),v(e,"margin-bottom","10px"),v(e,"overflow","visible"),v(e,"break-inside","avoid")},m(s,r){D(s,e,r),l||(n=Rt(t=_i.call(null,e,{config:i[0],ratio:2,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13]})),l=!0)},p(s,r){r&2&&v(e,"height",s[1]),r&4&&v(e,"width",s[2]),t&&Nt(t.update)&&r&8289&&t.update.call(null,{config:s[0],ratio:2,echartsOptions:s[5],seriesOptions:s[6],seriesColors:s[13]})},d(s){s&&_(e),l=!1,n()}}}function xs(i){let e,t,l,n,s,r,o;return{c(){e=K("div"),l=$(),n=K("div"),this.h()},l(a){e=X(a,"DIV",{class:!0,style:!0}),le(e).forEach(_),l=x(a),n=X(a,"DIV",{class:!0,style:!0}),le(n).forEach(_),this.h()},h(){k(e,"class","chart md:hidden"),v(e,"height",i[1]),v(e,"width","650px"),v(e,"margin-left","0"),v(e,"margin-top","15px"),v(e,"margin-bottom","10px"),v(e,"overflow","visible"),v(e,"break-inside","avoid"),k(n,"class","chart hidden md:block"),v(n,"height",i[1]),v(n,"width","841px"),v(n,"margin-left","0"),v(n,"margin-top","15px"),v(n,"margin-bottom","10px"),v(n,"overflow","visible"),v(n,"break-inside","avoid")},m(a,u){D(a,e,u),D(a,l,u),D(a,n,u),r||(o=[Rt(t=_i.call(null,e,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:650})),Rt(s=_i.call(null,n,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:841}))],r=!0)},p(a,u){u&2&&v(e,"height",a[1]),t&&Nt(t.update)&&u&8673&&t.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:650}),u&2&&v(n,"height",a[1]),s&&Nt(s.update)&&u&8673&&s.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:841})},d(a){a&&(_(e),_(l),_(n)),r=!1,bi(o)}}}function $s(i){let e,t,l,n,s,r,o;return{c(){e=K("div"),l=$(),n=K("div"),this.h()},l(a){e=X(a,"DIV",{class:!0,style:!0}),le(e).forEach(_),l=x(a),n=X(a,"DIV",{class:!0,style:!0}),le(n).forEach(_),this.h()},h(){k(e,"class","chart md:hidden"),v(e,"height",i[1]),v(e,"width",i[11]+"px"),v(e,"margin-left","0"),v(e,"margin-top","15px"),v(e,"margin-bottom","10px"),v(e,"overflow","visible"),v(e,"break-inside","avoid"),k(n,"class","chart hidden md:block"),v(n,"height",i[1]),v(n,"width",i[10]+"px"),v(n,"margin-left","0"),v(n,"margin-top","15px"),v(n,"margin-bottom","10px"),v(n,"overflow","visible"),v(n,"break-inside","avoid")},m(a,u){D(a,e,u),D(a,l,u),D(a,n,u),r||(o=[Rt(t=_i.call(null,e,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:i[11]})),Rt(s=_i.call(null,n,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:i[10]}))],r=!0)},p(a,u){u&2&&v(e,"height",a[1]),u&2048&&v(e,"width",a[11]+"px"),t&&Nt(t.update)&&u&10721&&t.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:a[11]}),u&2&&v(n,"height",a[1]),u&1024&&v(n,"width",a[10]+"px"),s&&Nt(s.update)&&u&9697&&s.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:a[10]})},d(a){a&&(_(e),_(l),_(n)),r=!1,bi(o)}}}function er(i){let e;function t(s,r){if(s[3])return ps;if(s[4])return Js}let l=t(i),n=l&&l(i);return{c(){n&&n.c(),e=He()},l(s){n&&n.l(s),e=He()},m(s,r){n&&n.m(s,r),D(s,e,r)},p(s,[r]){l===(l=t(s))&&n?n.p(s,r):(n&&n.d(1),n=l&&l(s),n&&(n.c(),n.m(e.parentNode,e)))},i:be,o:be,d(s){s&&_(e),n&&n.d(s)}}}function tr(i,e,t){let l,n,s,r,o,a,u=be,d=()=>(u(),u=lt(l,c=>t(13,a=c)),l);i.$$.on_destroy.push(()=>u());const{resolveColorsObject:h}=_t();let{config:g=void 0}=e,{height:C="291px"}=e,{width:S="100%"}=e,{copying:f=!1}=e,{printing:T=!1}=e,{echartsOptions:E=void 0}=e,{seriesOptions:B=void 0}=e,{seriesColors:A=void 0}=e,{isMap:p=!1}=e,{extraHeight:Z=void 0}=e,J=!1,j,M;const N=hi("gridConfig");return N&&(J=!0,{cols:j,gapWidth:M}=N),i.$$set=c=>{"config"in c&&t(0,g=c.config),"height"in c&&t(1,C=c.height),"width"in c&&t(2,S=c.width),"copying"in c&&t(3,f=c.copying),"printing"in c&&t(4,T=c.printing),"echartsOptions"in c&&t(5,E=c.echartsOptions),"seriesOptions"in c&&t(6,B=c.seriesOptions),"seriesColors"in c&&t(14,A=c.seriesColors),"isMap"in c&&t(7,p=c.isMap),"extraHeight"in c&&t(8,Z=c.extraHeight)},i.$$.update=()=>{i.$$.dirty&16384&&d(t(12,l=h(A))),i.$$.dirty&32768&&t(18,n=Math.min(Number(j),2)),i.$$.dirty&327680&&t(11,s=(650-Number(M)*(n-1))/n),i.$$.dirty&32768&&t(17,r=Math.min(Number(j),3)),i.$$.dirty&196608&&t(10,o=(841-Number(M)*(r-1))/r)},[g,C,S,f,T,E,B,p,Z,J,o,s,l,a,A,j,M,r,n]}class ir extends Xe{constructor(e){super(),Ke(this,e,tr,er,Ye,{config:0,height:1,width:2,copying:3,printing:4,echartsOptions:5,seriesOptions:6,seriesColors:14,isMap:7,extraHeight:8})}}function lr(i){let e,t,l="Loading...",n,s,r;return{c(){e=K("div"),t=K("span"),t.textContent=l,n=$(),s=K("div"),this.h()},l(o){e=X(o,"DIV",{role:!0,class:!0});var a=le(e);t=X(a,"SPAN",{class:!0,"data-svelte-h":!0}),ot(t)!=="svelte-1wtojot"&&(t.textContent=l),n=x(a),s=X(a,"DIV",{class:!0,style:!0}),le(s).forEach(_),a.forEach(_),this.h()},h(){k(t,"class","sr-only"),k(s,"class","bg-base-100 rounded-md max-w-[100%]"),v(s,"height",i[0]),v(s,"margin-top","15px"),v(s,"margin-bottom","31px"),k(e,"role","status"),k(e,"class","animate-pulse")},m(o,a){D(o,e,a),Q(e,t),Q(e,n),Q(e,s)},p(o,[a]){a&1&&v(s,"height",o[0])},i(o){o&&(r||Mt(()=>{r=bl(e,Zn,{}),r.start()}))},o:be,d(o){o&&_(e)}}}function nr(i,e,t){let{height:l="231px"}=e;return i.$$set=n=>{"height"in n&&t(0,l=n.height)},[l]}class sr extends Xe{constructor(e){super(),Ke(this,e,nr,lr,Ye,{height:0})}}function on(i){let e,t,l,n;const s=[or,rr],r=[];function o(a,u){return 1}return e=o(),t=r[e]=s[e](i),{c(){t.c(),l=He()},l(a){t.l(a),l=He()},m(a,u){r[e].m(a,u),D(a,l,u),n=!0},p(a,u){t.p(a,u)},i(a){n||(F(t),n=!0)},o(a){H(t),n=!1},d(a){a&&_(l),r[e].d(a)}}}function rr(i){let e,t,l,n;return{c(){e=K("div"),this.h()},l(s){e=X(s,"DIV",{class:!0,style:!0}),le(e).forEach(_),this.h()},h(){k(e,"class","chart svelte-19r8f8"),v(e,"height",i[3]),v(e,"width",i[4]),v(e,"overflow","visible"),v(e,"display",i[15]?"none":"inherit")},m(s,r){D(s,e,r),l||(n=Rt(t=Qs.call(null,e,{config:i[0],...i[25],echartsOptions:i[9],seriesOptions:i[10],dispatch:i[24],renderer:i[6],connectGroup:i[12],xAxisLabelOverflow:i[13],seriesColors:i[19],theme:i[20]})),l=!0)},p(s,r){r[0]&8&&v(e,"height",s[3]),r[0]&16&&v(e,"width",s[4]),r[0]&32768&&v(e,"display",s[15]?"none":"inherit"),t&&Nt(t.update)&&r[0]&35141185&&t.update.call(null,{config:s[0],...s[25],echartsOptions:s[9],seriesOptions:s[10],dispatch:s[24],renderer:s[6],connectGroup:s[12],xAxisLabelOverflow:s[13],seriesColors:s[19],theme:s[20]})},i:be,o:be,d(s){s&&_(e),l=!1,n()}}}function or(i){let e,t;return e=new sr({props:{height:i[3]}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n[0]&8&&(s.height=l[3]),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function an(i){let e,t,l,n=i[8]&&un(i),s=i[5]&&i[7]&&fn(i);return{c(){e=K("div"),n&&n.c(),t=$(),s&&s.c(),this.h()},l(r){e=X(r,"DIV",{class:!0});var o=le(e);n&&n.l(o),t=x(o),s&&s.l(o),o.forEach(_),this.h()},h(){k(e,"class","chart-footer svelte-19r8f8")},m(r,o){D(r,e,o),n&&n.m(e,null),Q(e,t),s&&s.m(e,null),l=!0},p(r,o){r[8]?n?(n.p(r,o),o[0]&256&&F(n,1)):(n=un(r),n.c(),F(n,1),n.m(e,t)):n&&(qe(),H(n,1,1,()=>{n=null}),Ue()),r[5]&&r[7]?s?(s.p(r,o),o[0]&160&&F(s,1)):(s=fn(r),s.c(),F(s,1),s.m(e,null)):s&&(qe(),H(s,1,1,()=>{s=null}),Ue())},i(r){l||(F(n),F(s),l=!0)},o(r){H(n),H(s),l=!1},d(r){r&&_(e),n&&n.d(),s&&s.d()}}}function un(i){let e,t;return e=new gl({props:{text:"Save Image",class:"download-button",downloadData:i[32],display:i[17],queryID:i[1],$$slots:{default:[ar]},$$scope:{ctx:i}}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n[0]&16384&&(s.downloadData=l[32]),n[0]&131072&&(s.display=l[17]),n[0]&2&&(s.queryID=l[1]),n[1]&32&&(s.$$scope={dirty:n,ctx:l}),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function ar(i){let e,t,l,n;return{c(){e=xt("svg"),t=xt("rect"),l=xt("circle"),n=xt("path"),this.h()},l(s){e=pt(s,"svg",{xmlns:!0,width:!0,height:!0,viewBox:!0,fill:!0,stroke:!0,"stroke-width":!0,"stroke-linecap":!0,"stroke-linejoin":!0});var r=le(e);t=pt(r,"rect",{x:!0,y:!0,width:!0,height:!0,rx:!0}),le(t).forEach(_),l=pt(r,"circle",{cx:!0,cy:!0,r:!0}),le(l).forEach(_),n=pt(r,"path",{d:!0}),le(n).forEach(_),r.forEach(_),this.h()},h(){k(t,"x","3"),k(t,"y","3"),k(t,"width","18"),k(t,"height","18"),k(t,"rx","2"),k(l,"cx","8.5"),k(l,"cy","8.5"),k(l,"r","1.5"),k(n,"d","M20.4 14.5L16 10 4 20"),k(e,"xmlns","http://www.w3.org/2000/svg"),k(e,"width","12"),k(e,"height","12"),k(e,"viewBox","0 0 24 24"),k(e,"fill","none"),k(e,"stroke","#000"),k(e,"stroke-width","2"),k(e,"stroke-linecap","round"),k(e,"stroke-linejoin","round")},m(s,r){D(s,e,r),Q(e,t),Q(e,l),Q(e,n)},p:be,d(s){s&&_(e)}}}function fn(i){let e,t;return e=new gl({props:{text:"Download Data",data:i[5],queryID:i[1],class:"download-button",display:i[17]}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n[0]&32&&(s.data=l[5]),n[0]&2&&(s.queryID=l[1]),n[0]&131072&&(s.display=l[17]),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function dn(i){let e,t;return e=new Jn({props:{source:JSON.stringify(i[0],void 0,3),copyToClipboard:!0,$$slots:{default:[ur]},$$scope:{ctx:i}}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n[0]&1&&(s.source=JSON.stringify(l[0],void 0,3)),n[0]&1|n[1]&32&&(s.$$scope={dirty:n,ctx:l}),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function ur(i){let e=JSON.stringify(i[0],void 0,3)+"",t;return{c(){t=Me(e)},l(l){t=De(l,e)},m(l,n){D(l,t,n)},p(l,n){n[0]&1&&e!==(e=JSON.stringify(l[0],void 0,3)+"")&&ve(t,e)},d(l){l&&_(t)}}}function hn(i){let e,t,l,n;return{c(){e=K("div"),this.h()},l(s){e=X(s,"DIV",{class:!0,style:!0}),le(e).forEach(_),this.h()},h(){k(e,"class","chart svelte-19r8f8"),v(e,"display","none"),v(e,"visibility","visible"),v(e,"height",i[3]),v(e,"width","666px"),v(e,"margin-left","0"),v(e,"margin-top","15px"),v(e,"margin-bottom","15px"),v(e,"overflow","visible")},m(s,r){D(s,e,r),l||(n=Rt(t=Zs.call(null,e,{config:i[0],...i[25],echartsOptions:i[9],seriesOptions:i[10],seriesColors:i[19],queryID:i[1],evidenceChartTitle:i[2],theme:i[20],backgroundColor:i[21].colors["base-100"]})),l=!0)},p(s,r){r[0]&8&&v(e,"height",s[3]),t&&Nt(t.update)&&r[0]&37225991&&t.update.call(null,{config:s[0],...s[25],echartsOptions:s[9],seriesOptions:s[10],seriesColors:s[19],queryID:s[1],evidenceChartTitle:s[2],theme:s[20],backgroundColor:s[21].colors["base-100"]})},d(s){s&&_(e),l=!1,n()}}}function fr(i){let e,t,l,n,s,r,o,a,u,d,h=!i[16]&&on(i);l=new ir({props:{config:i[0],height:i[3],width:i[4],copying:i[15],printing:i[16],echartsOptions:i[9],seriesOptions:i[10],seriesColors:i[18]}});let g=(i[7]||i[8])&&an(i),C=i[11]&&!i[16]&&dn(i),S=i[14]&&hn(i);return{c(){e=K("div"),h&&h.c(),t=$(),Se(l.$$.fragment),n=$(),g&&g.c(),s=$(),C&&C.c(),r=$(),S&&S.c(),o=He(),this.h()},l(f){e=X(f,"DIV",{role:!0,class:!0});var T=le(e);h&&h.l(T),t=x(T),we(l.$$.fragment,T),n=x(T),g&&g.l(T),s=x(T),C&&C.l(T),T.forEach(_),r=x(f),S&&S.l(f),o=He(),this.h()},h(){k(e,"role","none"),k(e,"class","chart-container mt-2 mb-3 svelte-19r8f8")},m(f,T){D(f,e,T),h&&h.m(e,null),Q(e,t),ke(l,e,null),Q(e,n),g&&g.m(e,null),Q(e,s),C&&C.m(e,null),D(f,r,T),S&&S.m(f,T),D(f,o,T),a=!0,u||(d=[Ve(window,"copy",i[27]),Ve(window,"beforeprint",i[28]),Ve(window,"afterprint",i[29]),Ve(window,"export-beforeprint",i[30]),Ve(window,"export-afterprint",i[31]),Ve(e,"mouseenter",i[33]),Ve(e,"mouseleave",i[34])],u=!0)},p(f,T){f[16]?h&&(qe(),H(h,1,1,()=>{h=null}),Ue()):h?(h.p(f,T),T[0]&65536&&F(h,1)):(h=on(f),h.c(),F(h,1),h.m(e,t));const E={};T[0]&1&&(E.config=f[0]),T[0]&8&&(E.height=f[3]),T[0]&16&&(E.width=f[4]),T[0]&32768&&(E.copying=f[15]),T[0]&65536&&(E.printing=f[16]),T[0]&512&&(E.echartsOptions=f[9]),T[0]&1024&&(E.seriesOptions=f[10]),T[0]&262144&&(E.seriesColors=f[18]),l.$set(E),f[7]||f[8]?g?(g.p(f,T),T[0]&384&&F(g,1)):(g=an(f),g.c(),F(g,1),g.m(e,s)):g&&(qe(),H(g,1,1,()=>{g=null}),Ue()),f[11]&&!f[16]?C?(C.p(f,T),T[0]&67584&&F(C,1)):(C=dn(f),C.c(),F(C,1),C.m(e,null)):C&&(qe(),H(C,1,1,()=>{C=null}),Ue()),f[14]?S?S.p(f,T):(S=hn(f),S.c(),S.m(o.parentNode,o)):S&&(S.d(1),S=null)},i(f){a||(F(h),F(l.$$.fragment,f),F(g),F(C),a=!0)},o(f){H(h),H(l.$$.fragment,f),H(g),H(C),a=!1},d(f){f&&(_(e),_(r),_(o)),h&&h.d(),ge(l),g&&g.d(),C&&C.d(),S&&S.d(f),u=!1,bi(d)}}}function dr(i,e,t){let l;const n=["config","queryID","evidenceChartTitle","height","width","data","renderer","downloadableData","downloadableImage","echartsOptions","seriesOptions","printEchartsConfig","seriesColors","connectGroup","xAxisLabelOverflow"];let s=Fl(e,n),r,o=be,a=()=>(o(),o=lt(l,Y=>t(19,r=Y)),l),u,d;i.$$.on_destroy.push(()=>o());const{activeAppearance:h,theme:g,resolveColorsObject:C}=_t();xe(i,h,Y=>t(20,u=Y)),xe(i,g,Y=>t(21,d=Y));let{config:S=void 0}=e,{queryID:f=void 0}=e,{evidenceChartTitle:T=void 0}=e,{height:E="291px"}=e,{width:B="100%"}=e,{data:A}=e,{renderer:p=void 0}=e,{downloadableData:Z=void 0}=e,{downloadableImage:J=void 0}=e,{echartsOptions:j=void 0}=e,{seriesOptions:M=void 0}=e,{printEchartsConfig:N}=e,{seriesColors:c=void 0}=e,{connectGroup:U=void 0}=e,{xAxisLabelOverflow:L=void 0}=e;const R=Un();let z=!1,ie=!1,V=!1,oe=!1;const P=()=>{t(15,ie=!0),vn(),setTimeout(()=>{t(15,ie=!1)},0)},se=()=>t(16,V=!0),ee=()=>t(16,V=!1),G=()=>t(16,V=!0),W=()=>t(16,V=!1),me=()=>{t(14,z=!0),setTimeout(()=>{t(14,z=!1)},0)},ae=()=>t(17,oe=!0),Ae=()=>t(17,oe=!1);return i.$$set=Y=>{e=ci(ci({},e),cl(Y)),t(25,s=Fl(e,n)),"config"in Y&&t(0,S=Y.config),"queryID"in Y&&t(1,f=Y.queryID),"evidenceChartTitle"in Y&&t(2,T=Y.evidenceChartTitle),"height"in Y&&t(3,E=Y.height),"width"in Y&&t(4,B=Y.width),"data"in Y&&t(5,A=Y.data),"renderer"in Y&&t(6,p=Y.renderer),"downloadableData"in Y&&t(7,Z=Y.downloadableData),"downloadableImage"in Y&&t(8,J=Y.downloadableImage),"echartsOptions"in Y&&t(9,j=Y.echartsOptions),"seriesOptions"in Y&&t(10,M=Y.seriesOptions),"printEchartsConfig"in Y&&t(11,N=Y.printEchartsConfig),"seriesColors"in Y&&t(26,c=Y.seriesColors),"connectGroup"in Y&&t(12,U=Y.connectGroup),"xAxisLabelOverflow"in Y&&t(13,L=Y.xAxisLabelOverflow)},i.$$.update=()=>{i.$$.dirty[0]&67108864&&a(t(18,l=C(c)))},[S,f,T,E,B,A,p,Z,J,j,M,N,U,L,z,ie,V,oe,l,r,u,d,h,g,R,s,c,P,se,ee,G,W,me,ae,Ae]}class hr extends Xe{constructor(e){super(),Ke(this,e,dr,fr,Ye,{config:0,queryID:1,evidenceChartTitle:2,height:3,width:4,data:5,renderer:6,downloadableData:7,downloadableImage:8,echartsOptions:9,seriesOptions:10,printEchartsConfig:11,seriesColors:26,connectGroup:12,xAxisLabelOverflow:13},null,[-1,-1])}}function yi(i,e){const t=new Set(i.map(l=>l[e]));return Array.from(t)}function cr(i,e){return It(i,pn({count:xn(e)}))[0].count}function mr(i,e,t){let l;if(typeof t!="object")l=It(i,Bl(e,jl({xTotal:ql(t)})),ul({percentOfX:Yl(t,"xTotal")}),Gl({percentOfX:t+"_pct"}));else{l=It(i,ul({valueSum:0}));for(let n=0;n<l.length;n++){l[n].valueSum=0;for(let s=0;s<t.length;s++)l[n].valueSum=l[n].valueSum+l[n][t[s]]}l=It(l,Bl(e,jl({xTotal:ql("valueSum")})));for(let n=0;n<t.length;n++)l=It(l,ul({percentOfX:Yl(t[n],"xTotal")}),Gl({percentOfX:t[n]+"_pct"}))}return l}function fl(i,e,t){return[...i].sort((l,n)=>(l[e]<n[e]?-1:1)*(t?1:-1))}function In(i,e,t){const l=e+t;return i%l<e?0:1}function _r(i){let e,t;return e=new Tn({props:{error:i[14],title:i[8]}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n[0]&16384&&(s.error=l[14]),n[0]&256&&(s.title=l[8]),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function yr(i){let e,t,l;const n=i[136].default,s=Ni(n,i,i[135],null);return t=new hr({props:{config:i[20],height:i[15],width:i[13],data:i[0],queryID:i[6],evidenceChartTitle:i[7],showAllXAxisLabels:i[1],swapXY:i[3],echartsOptions:i[9],seriesOptions:i[10],printEchartsConfig:i[2],renderer:i[11],downloadableData:i[4],downloadableImage:i[5],connectGroup:i[12],xAxisLabelOverflow:i[23],seriesColors:i[16]}}),{c(){s&&s.c(),e=$(),Se(t.$$.fragment)},l(r){s&&s.l(r),e=x(r),we(t.$$.fragment,r)},m(r,o){s&&s.m(r,o),D(r,e,o),ke(t,r,o),l=!0},p(r,o){s&&s.p&&(!l||o[4]&2048)&&Fi(s,n,r,r[135],l?zi(n,r[135],o,null):Pi(r[135]),null);const a={};o[0]&1048576&&(a.config=r[20]),o[0]&32768&&(a.height=r[15]),o[0]&8192&&(a.width=r[13]),o[0]&1&&(a.data=r[0]),o[0]&64&&(a.queryID=r[6]),o[0]&128&&(a.evidenceChartTitle=r[7]),o[0]&2&&(a.showAllXAxisLabels=r[1]),o[0]&8&&(a.swapXY=r[3]),o[0]&512&&(a.echartsOptions=r[9]),o[0]&1024&&(a.seriesOptions=r[10]),o[0]&4&&(a.printEchartsConfig=r[2]),o[0]&2048&&(a.renderer=r[11]),o[0]&16&&(a.downloadableData=r[4]),o[0]&32&&(a.downloadableImage=r[5]),o[0]&4096&&(a.connectGroup=r[12]),o[0]&65536&&(a.seriesColors=r[16]),t.$set(a)},i(r){l||(F(s,r),F(t.$$.fragment,r),l=!0)},o(r){H(s,r),H(t.$$.fragment,r),l=!1},d(r){r&&_(e),s&&s.d(r),ge(t,r)}}}function br(i){let e,t,l,n;const s=[yr,_r],r=[];function o(a,u){return a[14]?1:0}return e=o(i),t=r[e]=s[e](i),{c(){t.c(),l=He()},l(a){t.l(a),l=He()},m(a,u){r[e].m(a,u),D(a,l,u),n=!0},p(a,u){let d=e;e=o(a),e===d?r[e].p(a,u):(qe(),H(r[d],1,1,()=>{r[d]=null}),Ue(),t=r[e],t?t.p(a,u):(t=r[e]=s[e](a),t.c()),F(t,1),t.m(l.parentNode,l))},i(a){n||(F(t),n=!0)},o(a){H(t),n=!1},d(a){a&&_(l),r[e].d(a)}}}function gr(i,e,t){let l,n,s,r,o,a=be,u=()=>(a(),a=lt(s,b=>t(131,o=b)),s),d,h,g=be,C=()=>(g(),g=lt(n,b=>t(133,h=b)),n),S,f=be,T=()=>(f(),f=lt(l,b=>t(134,S=b)),l),E;i.$$.on_destroy.push(()=>a()),i.$$.on_destroy.push(()=>g()),i.$$.on_destroy.push(()=>f());let{$$slots:B={},$$scope:A}=e,p=_l({}),Z=_l({});xe(i,Z,b=>t(20,E=b));const{theme:J,resolveColor:j,resolveColorsObject:M,resolveColorPalette:N}=_t();xe(i,J,b=>t(132,d=b));let{data:c=void 0}=e,{queryID:U=void 0}=e,{x:L=void 0}=e,{y:R=void 0}=e,{y2:z=void 0}=e,{series:ie=void 0}=e,{size:V=void 0}=e,{tooltipTitle:oe=void 0}=e,{showAllXAxisLabels:P=void 0}=e,{printEchartsConfig:se=!1}=e,ee=!!R,G=!!L,{swapXY:W=!1}=e,{title:me=void 0}=e,{subtitle:ae=void 0}=e,{chartType:Ae="Chart"}=e,{bubble:Y=!1}=e,{hist:re=!1}=e,{boxplot:Ce=!1}=e,Te,{xType:fe=void 0}=e,{xAxisTitle:Oe="false"}=e,{xBaseline:ne=!0}=e,{xTickMarks:Ee=!1}=e,{xGridlines:ue=!1}=e,{xAxisLabels:he=!0}=e,{sort:de=!0}=e,{xFmt:_e=void 0}=e,{xMin:ce=void 0}=e,{xMax:ye=void 0}=e,{yLog:m=!1}=e,{yType:q=m===!0?"log":"value"}=e,{yLogBase:Fe=10}=e,{yAxisTitle:O="false"}=e,{yBaseline:Pe=!1}=e,{yTickMarks:ze=!1}=e,{yGridlines:Be=!0}=e,{yAxisLabels:I=!0}=e,{yMin:Ne=void 0}=e,{yMax:Ge=void 0}=e,{yScale:je=!1}=e,{yFmt:$e=void 0}=e,{yAxisColor:dt="true"}=e,{y2AxisTitle:Qe="false"}=e,{y2Baseline:nt=!1}=e,{y2TickMarks:et=!1}=e,{y2Gridlines:tt=!0}=e,{y2AxisLabels:st=!0}=e,{y2Min:w=void 0}=e,{y2Max:Ft=void 0}=e,{y2Scale:yt=!1}=e,{y2Fmt:bt=void 0}=e,{y2AxisColor:Pt="true"}=e,{sizeFmt:Et=void 0}=e,{colorPalette:zt="default"}=e,{legend:Ze=void 0}=e,{echartsOptions:ti=void 0}=e,{seriesOptions:ii=void 0}=e,{seriesColors:Bt=void 0}=e,{stackType:qt=void 0}=e,{stacked100:gt=!1}=e,{chartAreaHeight:pe}=e,{renderer:y=void 0}=e,{downloadableData:gi=!0}=e,{downloadableImage:ki=!0}=e,{connectGroup:Tl=void 0}=e,{leftPadding:Bi=void 0}=e,{rightPadding:qi=void 0}=e,{xLabelWrap:li=!1}=e;const Nn=li?"break":"truncate";let Le,wi,Si=[],Ut=[],Ui,ni,at,vi,ut,We,ht,Ci,Hi,si,Ti,Gi,Ei,vt,ji,Wi,ri,Ht,Vi,Yi,Xi,Ki,Qi,Zi,Ji,pi,xi,$i,el,Gt,oi,ai,Ai,Oi,tl,il,jt,ll,nl,Li,El,sl,At=[],Wt=!0,ct=[],ui=[],rt,fi,rl,Ot;return i.$$set=b=>{"data"in b&&t(0,c=b.data),"queryID"in b&&t(6,U=b.queryID),"x"in b&&t(24,L=b.x),"y"in b&&t(25,R=b.y),"y2"in b&&t(49,z=b.y2),"series"in b&&t(50,ie=b.series),"size"in b&&t(51,V=b.size),"tooltipTitle"in b&&t(52,oe=b.tooltipTitle),"showAllXAxisLabels"in b&&t(1,P=b.showAllXAxisLabels),"printEchartsConfig"in b&&t(2,se=b.printEchartsConfig),"swapXY"in b&&t(3,W=b.swapXY),"title"in b&&t(7,me=b.title),"subtitle"in b&&t(53,ae=b.subtitle),"chartType"in b&&t(8,Ae=b.chartType),"bubble"in b&&t(54,Y=b.bubble),"hist"in b&&t(55,re=b.hist),"boxplot"in b&&t(56,Ce=b.boxplot),"xType"in b&&t(26,fe=b.xType),"xAxisTitle"in b&&t(27,Oe=b.xAxisTitle),"xBaseline"in b&&t(28,ne=b.xBaseline),"xTickMarks"in b&&t(29,Ee=b.xTickMarks),"xGridlines"in b&&t(30,ue=b.xGridlines),"xAxisLabels"in b&&t(31,he=b.xAxisLabels),"sort"in b&&t(32,de=b.sort),"xFmt"in b&&t(57,_e=b.xFmt),"xMin"in b&&t(58,ce=b.xMin),"xMax"in b&&t(59,ye=b.xMax),"yLog"in b&&t(33,m=b.yLog),"yType"in b&&t(60,q=b.yType),"yLogBase"in b&&t(61,Fe=b.yLogBase),"yAxisTitle"in b&&t(34,O=b.yAxisTitle),"yBaseline"in b&&t(35,Pe=b.yBaseline),"yTickMarks"in b&&t(36,ze=b.yTickMarks),"yGridlines"in b&&t(37,Be=b.yGridlines),"yAxisLabels"in b&&t(38,I=b.yAxisLabels),"yMin"in b&&t(62,Ne=b.yMin),"yMax"in b&&t(63,Ge=b.yMax),"yScale"in b&&t(39,je=b.yScale),"yFmt"in b&&t(64,$e=b.yFmt),"yAxisColor"in b&&t(65,dt=b.yAxisColor),"y2AxisTitle"in b&&t(40,Qe=b.y2AxisTitle),"y2Baseline"in b&&t(41,nt=b.y2Baseline),"y2TickMarks"in b&&t(42,et=b.y2TickMarks),"y2Gridlines"in b&&t(43,tt=b.y2Gridlines),"y2AxisLabels"in b&&t(44,st=b.y2AxisLabels),"y2Min"in b&&t(66,w=b.y2Min),"y2Max"in b&&t(67,Ft=b.y2Max),"y2Scale"in b&&t(45,yt=b.y2Scale),"y2Fmt"in b&&t(68,bt=b.y2Fmt),"y2AxisColor"in b&&t(69,Pt=b.y2AxisColor),"sizeFmt"in b&&t(70,Et=b.sizeFmt),"colorPalette"in b&&t(71,zt=b.colorPalette),"legend"in b&&t(46,Ze=b.legend),"echartsOptions"in b&&t(9,ti=b.echartsOptions),"seriesOptions"in b&&t(10,ii=b.seriesOptions),"seriesColors"in b&&t(72,Bt=b.seriesColors),"stackType"in b&&t(73,qt=b.stackType),"stacked100"in b&&t(74,gt=b.stacked100),"chartAreaHeight"in b&&t(47,pe=b.chartAreaHeight),"renderer"in b&&t(11,y=b.renderer),"downloadableData"in b&&t(4,gi=b.downloadableData),"downloadableImage"in b&&t(5,ki=b.downloadableImage),"connectGroup"in b&&t(12,Tl=b.connectGroup),"leftPadding"in b&&t(75,Bi=b.leftPadding),"rightPadding"in b&&t(76,qi=b.rightPadding),"xLabelWrap"in b&&t(48,li=b.xLabelWrap),"$$scope"in b&&t(135,A=b.$$scope)},i.$$.update=()=>{var b,Al,Ol,Ll,Il,Dl;if(i.$$.dirty[0]&4&&t(2,se=Ie(se)),i.$$.dirty[0]&8&&t(3,W=Ie(W)),i.$$.dirty[0]&268435456&&t(28,ne=Ie(ne)),i.$$.dirty[0]&536870912&&t(29,Ee=Ie(Ee)),i.$$.dirty[0]&1073741824&&t(30,ue=Ie(ue)),i.$$.dirty[1]&1&&t(31,he=Ie(he)),i.$$.dirty[1]&2&&t(32,de=Ie(de)),i.$$.dirty[1]&4&&t(33,m=Ie(m)),i.$$.dirty[1]&16&&t(35,Pe=Ie(Pe)),i.$$.dirty[1]&32&&t(36,ze=Ie(ze)),i.$$.dirty[1]&64&&t(37,Be=Ie(Be)),i.$$.dirty[1]&128&&t(38,I=Ie(I)),i.$$.dirty[1]&256&&t(39,je=Ie(je)),i.$$.dirty[2]&8&&T(t(19,l=j(dt))),i.$$.dirty[1]&1024&&t(41,nt=Ie(nt)),i.$$.dirty[1]&2048&&t(42,et=Ie(et)),i.$$.dirty[1]&4096&&t(43,tt=Ie(tt)),i.$$.dirty[1]&8192&&t(44,st=Ie(st)),i.$$.dirty[1]&16384&&t(45,yt=Ie(yt)),i.$$.dirty[2]&128&&C(t(18,n=j(Pt))),i.$$.dirty[2]&512&&u(t(17,s=N(zt))),i.$$.dirty[2]&1024&&t(16,r=M(Bt)),i.$$.dirty[0]&16&&t(4,gi=Ie(gi)),i.$$.dirty[0]&32&&t(5,ki=Ie(ki)),i.$$.dirty[1]&131072&&t(48,li=Ie(li)),i.$$.dirty[0]&2130731403|i.$$.dirty[1]&2147352575|i.$$.dirty[2]&2147481975|i.$$.dirty[3]&2147483647|i.$$.dirty[4]&2047)try{if(t(14,fi=void 0),t(124,At=[]),t(83,Ut=[]),t(126,ct=[]),t(127,ui=[]),t(85,ni=[]),t(77,ee=!!R),t(78,G=!!L),Ul(c),t(80,Le=Ri(c)),t(81,wi=Object.keys(Le)),G||t(24,L=wi[0]),!ee){t(82,Si=wi.filter(function(te){return![L,ie,V].includes(te)}));for(let te=0;te<Si.length;te++)t(85,ni=Si[te]),t(84,Ui=Le[ni].type),Ui==="number"&&Ut.push(ni);t(25,R=Ut.length>1?Ut:Ut[0])}Y?t(79,Te={x:L,y:R,size:V}):re?t(79,Te={x:L}):Ce?t(79,Te={}):t(79,Te={x:L,y:R});for(let te in Te)Te[te]==null&&At.push(te);if(At.length===1)throw Error(new Intl.ListFormat().format(At)+" is required");if(At.length>1)throw Error(new Intl.ListFormat().format(At)+" are required");if(gt===!0&&R.includes("_pct")&&Wt===!1)if(typeof R=="object"){for(let te=0;te<R.length;te++)t(25,R[te]=R[te].replace("_pct",""),R);t(125,Wt=!1)}else t(25,R=R.replace("_pct","")),t(125,Wt=!1);if(L&&ct.push(L),R)if(typeof R=="object")for(t(128,rt=0);rt<R.length;t(128,rt++,rt))ct.push(R[rt]);else ct.push(R);if(z)if(typeof z=="object")for(t(128,rt=0);rt<z.length;t(128,rt++,rt))ct.push(z[rt]);else ct.push(z);if(V&&ct.push(V),ie&&ui.push(ie),oe&&ui.push(oe),Ul(c,ct,ui),gt===!0){if(t(0,c=mr(c,L,R)),typeof R=="object"){for(let te=0;te<R.length;te++)t(25,R[te]=R[te]+"_pct",R);t(125,Wt=!1)}else t(25,R=R+"_pct"),t(125,Wt=!1);t(80,Le=Ri(c))}switch(t(86,at=Le[L].type),at){case"number":t(86,at="value");break;case"string":t(86,at="category");break;case"date":t(86,at="time");break;default:break}if(t(26,fe=fe==="category"?"category":at),P?t(1,P=P==="true"||P===!0):t(1,P=fe==="category"),W&&fe!=="category")throw Error("Horizontal charts do not support a value or time-based x-axis. You can either change your SQL query to output string values or set swapXY=false.");if(W&&z)throw Error("Horizontal charts do not support a secondary y-axis. You can either set swapXY=false or remove the y2 prop from your chart.");if(W&&t(26,fe="category"),t(87,vi=at==="value"&&fe==="category"),t(0,c=de?at==="category"?fl(c,R,!1):fl(c,L,!0):c),at==="time"&&t(0,c=fl(c,L,!0)),t(129,rl=Ri(c,"array")),t(130,Ot=rl.filter(te=>te.type==="date")),t(130,Ot=Ot.map(te=>te.id)),Ot.length>0)for(let te=0;te<Ot.length;te++)t(0,c=$n(c,Ot[te]));_e?t(88,ut=ft(_e,(b=Le[L].format)==null?void 0:b.valueType)):t(88,ut=Le[L].format),R?$e?typeof R=="object"?t(89,We=ft($e,(Al=Le[R[0]].format)==null?void 0:Al.valueType)):t(89,We=ft($e,(Ol=Le[R].format)==null?void 0:Ol.valueType)):typeof R=="object"?t(89,We=Le[R[0]].format):t(89,We=Le[R].format):t(89,We="str"),z&&(bt?typeof z=="object"?t(90,ht=ft(bt,(Ll=Le[z[0]].format)==null?void 0:Ll.valueType)):t(90,ht=ft(bt,(Il=Le[z].format)==null?void 0:Il.valueType)):typeof z=="object"?t(90,ht=Le[z[0]].format):t(90,ht=Le[z].format)),V&&(Et?t(91,Ci=ft(Et,(Dl=Le[V].format)==null?void 0:Dl.valueType)):t(91,Ci=Le[V].format)),t(92,Hi=Le[L].columnUnitSummary),R&&(typeof R=="object"?t(93,si=Le[R[0]].columnUnitSummary):t(93,si=Le[R].columnUnitSummary)),z&&(typeof z=="object"?t(94,Ti=Le[z[0]].columnUnitSummary):t(94,Ti=Le[z].columnUnitSummary)),t(27,Oe=Oe==="true"?St(L,ut):Oe==="false"?"":Oe),t(34,O=O==="true"?typeof R=="object"?"":St(R,We):O==="false"?"":O),t(40,Qe=Qe==="true"?typeof z=="object"?"":St(z,ht):Qe==="false"?"":Qe);let Vt=typeof R=="object"?R.length:1,Ml=ie?cr(c,ie):1,di=Vt*Ml,ol=typeof z=="object"?z.length:z?1:0,al=di+ol;if(Ze!==void 0&&t(46,Ze=Ze==="true"||Ze===!0),t(46,Ze=Ze??al>1),gt===!0&&m===!0)throw Error("Log axis cannot be used in a 100% stacked chart");if(qt==="stacked"&&al>1&&m===!0)throw Error("Log axis cannot be used in a stacked chart");let Yt;if(typeof R=="object"){Yt=Le[R[0]].columnUnitSummary.min;for(let te=0;te<R.length;te++)Le[R[te]].columnUnitSummary.min<Yt&&(Yt=Le[R[te]].columnUnitSummary.min)}else R&&(Yt=Le[R].columnUnitSummary.min);if(m===!0&&Yt<=0&&Yt!==null)throw Error("Log axis cannot display values less than or equal to zero");p.update(te=>({...te,data:c,x:L,y:R,y2:z,series:ie,swapXY:W,sort:de,xType:fe,xFormat:ut,yFormat:We,y2Format:ht,sizeFormat:Ci,xMismatch:vi,size:V,yMin:Ne,y2Min:w,columnSummary:Le,xAxisTitle:Oe,yAxisTitle:O,y2AxisTitle:Qe,tooltipTitle:oe,chartAreaHeight:pe,chartType:Ae,yCount:Vt,y2Count:ol})),t(95,Gi=yi(c,L));let Rl;if(W?t(96,Ei={type:q,logBase:Fe,position:"top",axisLabel:{show:I,hideOverlap:!0,showMaxLabel:!0,formatter(te){return Di(te,We,si)},margin:4},min:Ne,max:Ge,scale:je,splitLine:{show:Be},axisLine:{show:Pe,onZero:!1},axisTick:{show:ze},boundaryGap:!1,z:2}):t(96,Ei={type:fe,min:ce,max:ye,tooltip:{show:!0,position:"inside",formatter(te){if(te.isTruncated())return te.name}},splitLine:{show:ue},axisLine:{show:ne},axisTick:{show:Ee},axisLabel:{show:he,hideOverlap:!0,showMaxLabel:fe==="category"||fe==="value",formatter:fe==="time"||fe==="category"?!1:function(te){return Di(te,ut,Hi)},margin:6},scale:!0,z:2}),W?t(97,vt={type:fe,inverse:"true",splitLine:{show:ue},axisLine:{show:ne},axisTick:{show:Ee},axisLabel:{show:he,hideOverlap:!0},scale:!0,min:ce,max:ye,z:2}):(t(97,vt={type:q,logBase:Fe,splitLine:{show:Be},axisLine:{show:Pe,onZero:!1},axisTick:{show:ze},axisLabel:{show:I,hideOverlap:!0,margin:4,formatter(te){return Di(te,We,si)},color:z?S==="true"?o[0]:S!=="false"?S:void 0:void 0},name:O,nameLocation:"end",nameTextStyle:{align:"left",verticalAlign:"top",padding:[0,5,0,0],color:z?S==="true"?o[0]:S!=="false"?S:void 0:void 0},nameGap:6,min:Ne,max:Ge,scale:je,boundaryGap:["0%","1%"],z:2}),Rl={type:"value",show:!1,alignTicks:!0,splitLine:{show:tt},axisLine:{show:nt,onZero:!1},axisTick:{show:et},axisLabel:{show:st,hideOverlap:!0,margin:4,formatter(te){return Di(te,ht,Ti)},color:h==="true"?o[di]:h!=="false"?h:void 0},name:Qe,nameLocation:"end",nameTextStyle:{align:"right",verticalAlign:"top",padding:[0,0,0,5],color:h==="true"?o[di]:h!=="false"?h:void 0},nameGap:6,min:w,max:Ft,scale:yt,boundaryGap:["0%","1%"],z:2},t(97,vt=[vt,Rl])),pe){if(t(47,pe=Number(pe)),isNaN(pe))throw Error("chartAreaHeight must be a number");if(pe<=0)throw Error("chartAreaHeight must be a positive number")}else t(47,pe=180);t(100,ri=!!me),t(101,Ht=!!ae),t(102,Vi=Ze*(ie!==null||typeof R=="object"&&R.length>1)),t(103,Yi=O!==""&&W),t(104,Xi=Oe!==""&&!W),t(105,Ki=15),t(106,Qi=13),t(107,Zi=6*Ht),t(108,Ji=ri*Ki+Ht*Qi+Zi*Math.max(ri,Ht)),t(109,pi=10),t(110,xi=10),t(111,$i=14),t(112,el=14),t(113,Gt=15),t(113,Gt=Gt*Vi),t(114,oi=7),t(114,oi=oi*Math.max(ri,Ht)),t(115,ai=Ji+oi),t(116,Ai=ai+Gt+el*Yi+pi),t(117,Oi=Xi*$i+xi),t(121,ll=8),t(123,Li=1),W&&(t(122,nl=Gi.length),t(123,Li=Math.max(1,nl/ll))),t(118,tl=pe*Li+Ai+Oi),t(119,il=ai+Gt+7),t(15,El=tl+"px"),t(13,sl="100%"),t(120,jt=W?O:Oe),jt!==""&&t(120,jt=jt+" →"),t(98,ji={id:"horiz-axis-title",type:"text",style:{text:jt,textAlign:"right",fill:d.colors["base-content-muted"]},cursor:"auto",right:W?"2%":"3%",top:W?il:null,bottom:W?null:"2%"}),t(99,Wi={title:{text:me,subtext:ae,subtextStyle:{width:sl}},tooltip:{trigger:"axis",show:!0,formatter(te){let Xt,Kt,Qt,Ii;if(al>1){Kt=te[0].value[W?1:0],Xt=`<span id="tooltip" style='font-weight: 600;'>${Je(Kt,ut)}</span>`;for(let Lt=te.length-1;Lt>=0;Lt--)te[Lt].seriesName!=="stackTotal"&&(Qt=te[Lt].value[W?0:1],Xt=Xt+`<br> <span style='font-size: 11px;'>${te[Lt].marker} ${te[Lt].seriesName}<span/><span style='float:right; margin-left: 10px; font-size: 12px;'>${Je(Qt,In(te[Lt].componentIndex,Vt,ol)===0?We:ht)}</span>`)}else fe==="value"?(Kt=te[0].value[W?1:0],Qt=te[0].value[W?0:1],Ii=te[0].seriesName,Xt=`<span id="tooltip" style='font-weight: 600;'>${St(L,ut)}: </span><span style='float:right; margin-left: 10px;'>${Je(Kt,ut)}</span><br/><span style='font-weight: 600;'>${St(Ii,We)}: </span><span style='float:right; margin-left: 10px;'>${Je(Qt,We)}</span>`):(Kt=te[0].value[W?1:0],Qt=te[0].value[W?0:1],Ii=te[0].seriesName,Xt=`<span id="tooltip" style='font-weight: 600;'>${Je(Kt,ut)}</span><br/><span>${St(Ii,We)}: </span><span style='float:right; margin-left: 10px;'>${Je(Qt,We)}</span>`);return Xt},confine:!0,axisPointer:{type:"shadow"},extraCssText:'box-shadow: 0 3px 6px rgba(0,0,0,.15); box-shadow: 0 2px 4px rgba(0,0,0,.12); z-index: 1; font-feature-settings: "cv02", "tnum";',order:"valueDesc"},legend:{show:Ze,type:"scroll",top:ai,padding:[0,0,0,0],data:[]},grid:{left:Bi??(W?"1%":"0.8%"),right:qi??(W?"4%":"3%"),bottom:Oi,top:Ai,containLabel:!0},xAxis:Ei,yAxis:vt,series:[],animation:!0,graphic:ji,color:o}),Z.update(()=>Wi)}catch(Vt){if(t(14,fi=Vt.message),console.error("\x1B[31m%s\x1B[0m",`Error in ${Ae}: ${Vt.message}`),es)throw fi;p.update(di=>({...di,error:fi}))}i.$$.dirty[0]&1},ml(Sl,p),ml(Cl,Z),[c,P,se,W,gi,ki,U,me,Ae,ti,ii,y,Tl,sl,fi,El,r,s,n,l,E,Z,J,Nn,L,R,fe,Oe,ne,Ee,ue,he,de,m,O,Pe,ze,Be,I,je,Qe,nt,et,tt,st,yt,Ze,pe,li,z,ie,V,oe,ae,Y,re,Ce,_e,ce,ye,q,Fe,Ne,Ge,$e,dt,w,Ft,bt,Pt,Et,zt,Bt,qt,gt,Bi,qi,ee,G,Te,Le,wi,Si,Ut,Ui,ni,at,vi,ut,We,ht,Ci,Hi,si,Ti,Gi,Ei,vt,ji,Wi,ri,Ht,Vi,Yi,Xi,Ki,Qi,Zi,Ji,pi,xi,$i,el,Gt,oi,ai,Ai,Oi,tl,il,jt,ll,nl,Li,At,Wt,ct,ui,rt,rl,Ot,o,d,h,S,A,B]}class kr extends Xe{constructor(e){super(),Ke(this,e,gr,br,Ye,{data:0,queryID:6,x:24,y:25,y2:49,series:50,size:51,tooltipTitle:52,showAllXAxisLabels:1,printEchartsConfig:2,swapXY:3,title:7,subtitle:53,chartType:8,bubble:54,hist:55,boxplot:56,xType:26,xAxisTitle:27,xBaseline:28,xTickMarks:29,xGridlines:30,xAxisLabels:31,sort:32,xFmt:57,xMin:58,xMax:59,yLog:33,yType:60,yLogBase:61,yAxisTitle:34,yBaseline:35,yTickMarks:36,yGridlines:37,yAxisLabels:38,yMin:62,yMax:63,yScale:39,yFmt:64,yAxisColor:65,y2AxisTitle:40,y2Baseline:41,y2TickMarks:42,y2Gridlines:43,y2AxisLabels:44,y2Min:66,y2Max:67,y2Scale:45,y2Fmt:68,y2AxisColor:69,sizeFmt:70,colorPalette:71,legend:46,echartsOptions:9,seriesOptions:10,seriesColors:72,stackType:73,stacked100:74,chartAreaHeight:47,renderer:11,downloadableData:4,downloadableImage:5,connectGroup:12,leftPadding:75,rightPadding:76,xLabelWrap:48},null,[-1,-1,-1,-1,-1])}}function wr(i){let e;const t=i[7].default,l=Ni(t,i,i[8],null);return{c(){l&&l.c()},l(n){l&&l.l(n)},m(n,s){l&&l.m(n,s),e=!0},p(n,s){l&&l.p&&(!e||s&256)&&Fi(l,t,n,n[8],e?zi(t,n[8],s,null):Pi(n[8]),null)},i(n){e||(F(l,n),e=!0)},o(n){H(l,n),e=!1},d(n){l&&l.d(n)}}}function Sr(i){let e,t;const l=[i[5],{data:mt.isQuery(i[11])?Array.from(i[11]):i[11]},{queryID:i[6]}];let n={$$slots:{default:[wr]},$$scope:{ctx:i}};for(let s=0;s<l.length;s+=1)n=ci(n,l[s]);return e=new kr({props:n}),{c(){Se(e.$$.fragment)},l(s){we(e.$$.fragment,s)},m(s,r){ke(e,s,r),t=!0},p(s,r){const o=r&2144?is(l,[r&32&&ls(s[5]),r&2048&&{data:mt.isQuery(s[11])?Array.from(s[11]):s[11]},r&64&&{queryID:s[6]}]):{};r&256&&(o.$$scope={dirty:r,ctx:s}),e.$set(o)},i(s){t||(F(e.$$.fragment,s),t=!0)},o(s){H(e.$$.fragment,s),t=!1},d(s){ge(e,s)}}}function Cr(i){let e,t;return e=new ns({props:{slot:"empty",emptyMessage:i[2],emptySet:i[1],chartType:i[5].chartType,isInitial:i[4]}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n&4&&(s.emptyMessage=l[2]),n&2&&(s.emptySet=l[1]),n&32&&(s.chartType=l[5].chartType),n&16&&(s.isInitial=l[4]),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function Tr(i){let e,t;return e=new Tn({props:{slot:"error",title:i[5].chartType,error:i[11].error.message}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n&32&&(s.title=l[5].chartType),n&2048&&(s.error=l[11].error.message),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function Er(i){let e,t;return e=new ts({props:{data:i[0],height:i[3],$$slots:{error:[Tr,({loaded:l})=>({11:l}),({loaded:l})=>l?2048:0],empty:[Cr],default:[Sr,({loaded:l})=>({11:l}),({loaded:l})=>l?2048:0]},$$scope:{ctx:i}}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,[n]){const s={};n&1&&(s.data=l[0]),n&8&&(s.height=l[3]),n&2358&&(s.$$scope={dirty:n,ctx:l}),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function Ar(i,e,t){let l,{$$slots:n={},$$scope:s}=e,{data:r}=e;const o=mt.isQuery(r)?r.hash:void 0;let a=(r==null?void 0:r.hash)===o,{emptySet:u=void 0}=e,{emptyMessage:d=void 0}=e,{height:h=200}=e,g=r==null?void 0:r.id;return i.$$set=C=>{t(10,e=ci(ci({},e),cl(C))),"data"in C&&t(0,r=C.data),"emptySet"in C&&t(1,u=C.emptySet),"emptyMessage"in C&&t(2,d=C.emptyMessage),"height"in C&&t(3,h=C.height),"$$scope"in C&&t(8,s=C.$$scope)},i.$$.update=()=>{i.$$.dirty&1&&t(4,a=(r==null?void 0:r.hash)===o),t(5,l={...Object.fromEntries(Object.entries(e).filter(([,C])=>C!==void 0))})},e=cl(e),[r,u,d,h,a,l,g,n,s]}class Dn extends Xe{constructor(e){super(),Ke(this,e,Ar,Er,Ye,{data:0,emptySet:1,emptyMessage:2,height:3})}}function Mn(i,e,t,l,n,s,r,o,a,u,d=void 0,h=void 0,g=void 0,C=void 0){function S(c,U,L,R){let z={name:U,data:c,yAxisIndex:L};return z={...R,...z},z}let f,T,E,B=[],A,p,Z,J,j;function M(c,U){const L=[];function R(ie){return typeof ie>"u"}function z(ie,V){R(ie)||(Array.isArray(ie)?ie.forEach(oe=>L.push([oe,V])):L.push([ie,V]))}return z(c,0),z(U,1),L}let N=M(t,g);if(l!=null&&N.length===1)for(J=yi(i,l),f=0;f<J.length;f++){if(p=i.filter(c=>c[l]===J[f]),n?A=p.map(c=>[c[N[0][0]],o?c[e].toString():c[e]]):A=p.map(c=>[o?c[e].toString():c[e],c[N[0][0]]]),d){let c=p.map(U=>U[d]);A.forEach((U,L)=>U.push(c[L]))}if(h){let c=p.map(U=>U[h]);A.forEach((U,L)=>U.push(c[L]))}Z=J[f]??"null",j=N[0][1],E=S(A,Z,j,s),B.push(E)}if(l!=null&&N.length>1)for(J=yi(i,l),f=0;f<J.length;f++)for(p=i.filter(c=>c[l]===J[f]),T=0;T<N.length;T++){if(n?A=p.map(c=>[c[N[T][0]],o?c[e].toString():c[e]]):A=p.map(c=>[o?c[e].toString():c[e],c[N[T][0]]]),d){let c=p.map(U=>U[d]);A.forEach((U,L)=>U.push(c[L]))}if(h){let c=p.map(U=>U[h]);A.forEach((U,L)=>U.push(c[L]))}Z=(J[f]??"null")+" - "+a[N[T][0]].title,j=N[T][1],E=S(A,Z,j,s),B.push(E)}if(l==null&&N.length>1)for(f=0;f<N.length;f++){if(n?A=i.map(c=>[c[N[f][0]],o?c[e].toString():c[e]]):A=i.map(c=>[o?c[e].toString():c[e],c[N[f][0]]]),d){let c=i.map(U=>U[d]);A.forEach((U,L)=>U.push(c[L]))}if(h){let c=i.map(U=>U[h]);A.forEach((U,L)=>U.push(c[L]))}Z=a[N[f][0]].title,j=N[f][1],E=S(A,Z,j,s),B.push(E)}if(l==null&&N.length===1){if(n?A=i.map(c=>[c[N[0][0]],o?c[e].toString():c[e]]):A=i.map(c=>[o?c[e].toString():c[e],c[N[0][0]]]),d){let c=i.map(U=>U[d]);A.forEach((U,L)=>U.push(c[L]))}if(h){let c=i.map(U=>U[h]);A.forEach((U,L)=>U.push(c[L]))}Z=a[N[0][0]].title,j=N[0][1],E=S(A,Z,j,s),B.push(E)}return u&&B.sort((c,U)=>u.indexOf(c.name)-u.indexOf(U.name)),C&&B.forEach(c=>{c.name=ss(c.name,C)}),B}function cn(i,e){let t={};if(typeof e=="object")for(let l=0;l<e.length;l++)t[e[l]]=0;else t[e]=0;return i=It(i,An(t)),i}function Or(i){let e=[];for(let t=1;t<i.length;t++)e.push(i[t]-i[t-1]);return e}function Rn(i,e){return(typeof i!="number"||isNaN(i))&&(i=0),(typeof e!="number"||isNaN(e))&&(e=0),i=Math.abs(i),e=Math.abs(e),e<=.01?i:Rn(e,i%e)}function Lr(i,e){if(!Array.isArray(i))throw new TypeError("Cannot calculate extent of non-array value.");let t,l;for(const n of i)typeof n=="number"&&(t===void 0?n>=n&&(t=l=n):(t>n&&(t=n),l<n&&(l=n)));return[t,l]}function Ir(i,e){let[t,l]=Lr(i);const n=[];let s=t;for(;s<=l;)n.push(Math.round((s+Number.EPSILON)*1e8)/1e8),s+=e;return n}function Dr(i){if(i.length<=1)return;i.sort(function(t,l){return t-l}),i=i.map(function(t){return t*1e8}),i=Or(i);let e=i.reduce((t,l)=>Rn(t,l))/1e8;return e=Math.round((e+Number.EPSILON)*1e8)/1e8,e}function yl(i,e,t,l,n=!1,s=!1){var C;let r=!1;const o=i.map(S=>Object.assign({},S,{[e]:S[e]instanceof Date?(r=!0,S[e].toISOString()):S[e]})).filter(S=>S[e]!==void 0&&S[e]!==null),a=Array.from(o).reduce((S,f)=>(f[e]instanceof Date&&(f[e]=f[e].toISOString(),r=!0),l?(S[f[l]??"null"]||(S[f[l]??"null"]=[]),S[f[l]??"null"].push(f)):(S.default||(S.default=[]),S.default.push(f)),S),{}),u={};let d;const h=((C=o.find(S=>S&&S[e]!==null&&S[e]!==void 0))==null?void 0:C[e])??null;switch(typeof h){case"object":throw h===null?new Error(`Column '${e}' is entirely null. Column must contain at least one non-null value.`):new Error("Unexpected object property, expected string, date, or number");case"number":if(d=yi(o,e),s){const S=Dr(d);u[e]=Ir(d,S)}break;case"string":d=yi(o,e),u[e]=d;break}const g=[];for(const S of Object.values(a)){const f=l?{[l]:null}:{};if(n)if(t instanceof Array)for(let E=0;E<t.length;E++)f[t[E]]=0;else f[t]=0;else if(t instanceof Array)for(let E=0;E<t.length;E++)f[t[E]]=null;else f[t]=null;l&&(u[l]=l);const T=[];Object.keys(u).length===0?T.push(Wl([e],f)):T.push(Wl(u,f)),g.push(It(S,...T))}return r?g.flat().map(S=>({...S,[e]:new Date(S[e])})):g.flat()}function Mr(i,e,t){let l,n,s,r,o,a,u,d,h,g,C,S,f,T,E=be,B=()=>(E(),E=lt(s,O=>t(38,T=O)),s),A,p=be,Z=()=>(p(),p=lt(n,O=>t(39,A=O)),n),J,j=be,M=()=>(j(),j=lt(l,O=>t(40,J=O)),l),N;i.$$.on_destroy.push(()=>E()),i.$$.on_destroy.push(()=>p()),i.$$.on_destroy.push(()=>j());let c=hi(Sl);xe(i,c,O=>t(41,N=O));let U=hi(Cl);const{resolveColor:L}=_t();let{y:R=void 0}=e;const z=!!R;let{series:ie=void 0}=e;const V=!!ie;let{options:oe=void 0}=e,{name:P=void 0}=e,{type:se="stacked"}=e,{fillColor:ee=void 0}=e,{lineColor:G=void 0}=e,{fillOpacity:W=void 0}=e,{line:me=!0}=e,{markers:ae=!1}=e,{markerShape:Ae="circle"}=e,{markerSize:Y=8}=e,{handleMissing:re="gap"}=e,{step:Ce=!1}=e,{stepPosition:Te="end"}=e,{labels:fe=!1}=e,{labelSize:Oe=11}=e,{labelPosition:ne="top"}=e,{labelColor:Ee=void 0}=e,{labelFmt:ue=void 0}=e,he;ue&&(he=ft(ue));let{showAllLabels:de=!1}=e,{seriesOrder:_e=void 0}=e,{seriesLabelFmt:ce=void 0}=e,ye;const m={above:"top",below:"bottom",middle:"inside"},q={above:"right",below:"left",middle:"inside"};let Fe=a?"right":"top";return wn(()=>{U.update(O=>(O.tooltip={...O.tooltip,order:"seriesDesc"},a?(O.yAxis={...O.yAxis,...f.xAxis},O.xAxis={...O.xAxis,...f.yAxis}):(O.yAxis[0]={...O.yAxis[0],...f.yAxis},O.xAxis={...O.xAxis,...f.xAxis}),se==="stacked100"&&(a?O.xAxis={...O.xAxis,max:1}:O.yAxis[0]={...O.yAxis[0],max:1}),fe&&(O.axisPointer={triggerEmphasis:!1}),O))}),i.$$set=O=>{"y"in O&&t(4,R=O.y),"series"in O&&t(5,ie=O.series),"options"in O&&t(12,oe=O.options),"name"in O&&t(6,P=O.name),"type"in O&&t(13,se=O.type),"fillColor"in O&&t(14,ee=O.fillColor),"lineColor"in O&&t(15,G=O.lineColor),"fillOpacity"in O&&t(16,W=O.fillOpacity),"line"in O&&t(7,me=O.line),"markers"in O&&t(8,ae=O.markers),"markerShape"in O&&t(17,Ae=O.markerShape),"markerSize"in O&&t(18,Y=O.markerSize),"handleMissing"in O&&t(19,re=O.handleMissing),"step"in O&&t(9,Ce=O.step),"stepPosition"in O&&t(20,Te=O.stepPosition),"labels"in O&&t(10,fe=O.labels),"labelSize"in O&&t(21,Oe=O.labelSize),"labelPosition"in O&&t(11,ne=O.labelPosition),"labelColor"in O&&t(22,Ee=O.labelColor),"labelFmt"in O&&t(23,ue=O.labelFmt),"showAllLabels"in O&&t(24,de=O.showAllLabels),"seriesOrder"in O&&t(25,_e=O.seriesOrder),"seriesLabelFmt"in O&&t(26,ce=O.seriesLabelFmt)},i.$$.update=()=>{i.$$.dirty[0]&16384&&M(t(2,l=L(ee))),i.$$.dirty[0]&32768&&Z(t(1,n=L(G))),i.$$.dirty[0]&128&&t(7,me=me==="true"||me===!0),i.$$.dirty[0]&256&&t(8,ae=ae==="true"||ae===!0),i.$$.dirty[0]&512&&t(9,Ce=Ce==="true"||Ce===!0),i.$$.dirty[0]&1024&&t(10,fe=fe==="true"||fe===!0),i.$$.dirty[0]&4194304&&B(t(0,s=L(Ee))),i.$$.dirty[1]&1024&&t(36,r=N.data),i.$$.dirty[1]&1024&&t(35,o=N.x),i.$$.dirty[0]&16|i.$$.dirty[1]&1024&&t(4,R=z?R:N.y),i.$$.dirty[1]&1024&&t(29,a=N.swapXY),i.$$.dirty[1]&1024&&t(37,u=N.yFormat),i.$$.dirty[1]&1024&&t(30,d=N.xType),i.$$.dirty[1]&1024&&t(33,h=N.xMismatch),i.$$.dirty[1]&1024&&t(32,g=N.columnSummary),i.$$.dirty[0]&32|i.$$.dirty[1]&1024&&t(5,ie=V?ie:N.series),i.$$.dirty[0]&1073741936|i.$$.dirty[1]&50&&(!ie&&typeof R!="object"?t(6,P=P??St(R,g[R].title)):(t(28,ye="area"),t(36,r=yl(r,o,R,ie,!1,d==="value")),t(36,r=cn(r,R)),t(30,d=d==="value"?"category":d))),i.$$.dirty[0]&524304|i.$$.dirty[1]&32&&re==="zero"&&t(36,r=cn(r,R)),i.$$.dirty[0]&536872960&&t(11,ne=(a?q[ne]:m[ne])??Fe),i.$$.dirty[0]&960434048|i.$$.dirty[1]&960&&t(34,C={type:"line",stack:ye,areaStyle:{color:J,opacity:W},connectNulls:re==="connect",lineStyle:{width:me?1:0,color:A},label:{show:fe,formatter(O){return O.value[a?0:1]===0?"":Je(O.value[a?0:1],he??u)},fontSize:Oe,color:T,position:ne,padding:3},labelLayout:{hideOverlap:!de},emphasis:{focus:"series"},showSymbol:fe||ae,symbol:Ae,symbolSize:fe&&!ae?0:Y,step:Ce?Te:!1}),i.$$.dirty[0]&637534320|i.$$.dirty[1]&62&&t(31,S=Mn(r,o,R,ie,a,C,P,h,g,_e,void 0,void 0,void 0,ce)),i.$$.dirty[1]&1&&U.update(O=>(O.series.push(...S),O.legend.data.push(...S.map(Pe=>Pe.name.toString())),O)),i.$$.dirty[0]&4096&&oe&&U.update(O=>({...O,...oe})),i.$$.dirty[0]&1073741824&&(f={yAxis:{boundaryGap:["0%","1%"]},xAxis:{boundaryGap:["4%","4%"],type:d}})},[s,n,l,c,R,ie,P,me,ae,Ce,fe,ne,oe,se,ee,G,W,Ae,Y,re,Te,Oe,Ee,ue,de,_e,ce,he,ye,a,d,S,g,h,C,o,r,u,T,A,J,N]}class Rr extends Xe{constructor(e){super(),Ke(this,e,Mr,null,Ye,{y:4,series:5,options:12,name:6,type:13,fillColor:14,lineColor:15,fillOpacity:16,line:7,markers:8,markerShape:17,markerSize:18,handleMissing:19,step:9,stepPosition:20,labels:10,labelSize:21,labelPosition:11,labelColor:22,labelFmt:23,showAllLabels:24,seriesOrder:25,seriesLabelFmt:26},null,[-1,-1])}}function Nr(i){let e,t,l;e=new Rr({props:{line:i[28],fillColor:i[59],lineColor:i[58],fillOpacity:i[29],handleMissing:i[34],type:i[38],step:i[35],stepPosition:i[36],markers:i[31],markerShape:i[32],markerSize:i[33],labels:i[39],labelSize:i[40],labelPosition:i[41],labelColor:i[56],labelFmt:i[42],showAllLabels:i[43],seriesOrder:i[49],seriesLabelFmt:i[51]}});const n=i[66].default,s=Ni(n,i,i[67],null);return{c(){Se(e.$$.fragment),t=$(),s&&s.c()},l(r){we(e.$$.fragment,r),t=x(r),s&&s.l(r)},m(r,o){ke(e,r,o),D(r,t,o),s&&s.m(r,o),l=!0},p(r,o){const a={};o[0]&268435456&&(a.line=r[28]),o[1]&268435456&&(a.fillColor=r[59]),o[1]&134217728&&(a.lineColor=r[58]),o[0]&536870912&&(a.fillOpacity=r[29]),o[1]&8&&(a.handleMissing=r[34]),o[1]&128&&(a.type=r[38]),o[1]&16&&(a.step=r[35]),o[1]&32&&(a.stepPosition=r[36]),o[1]&1&&(a.markers=r[31]),o[1]&2&&(a.markerShape=r[32]),o[1]&4&&(a.markerSize=r[33]),o[1]&256&&(a.labels=r[39]),o[1]&512&&(a.labelSize=r[40]),o[1]&1024&&(a.labelPosition=r[41]),o[1]&33554432&&(a.labelColor=r[56]),o[1]&2048&&(a.labelFmt=r[42]),o[1]&4096&&(a.showAllLabels=r[43]),o[1]&262144&&(a.seriesOrder=r[49]),o[1]&1048576&&(a.seriesLabelFmt=r[51]),e.$set(a),s&&s.p&&(!l||o[2]&32)&&Fi(s,n,r,r[67],l?zi(n,r[67],o,null):Pi(r[67]),null)},i(r){l||(F(e.$$.fragment,r),F(s,r),l=!0)},o(r){H(e.$$.fragment,r),H(s,r),l=!1},d(r){r&&_(t),ge(e,r),s&&s.d(r)}}}function Fr(i){let e,t;return e=new Dn({props:{data:i[3],x:i[4],y:i[5],xFmt:i[11],yFmt:i[10],series:i[6],xType:i[7],yLog:i[8],yLogBase:i[9],legend:i[14],xAxisTitle:i[15],yAxisTitle:i[16],xGridlines:i[17],yGridlines:i[18],xAxisLabels:i[19],yAxisLabels:i[20],xBaseline:i[21],yBaseline:i[22],xTickMarks:i[23],yTickMarks:i[24],yMin:i[25],yMax:i[26],yScale:i[27],title:i[12],subtitle:i[13],chartType:Pr,sort:i[37],stackType:i[38],stacked100:i[60],chartAreaHeight:i[30],colorPalette:i[57],echartsOptions:i[44],seriesOptions:i[45],printEchartsConfig:i[0],emptySet:i[46],emptyMessage:i[47],renderer:i[48],downloadableData:i[1],downloadableImage:i[2],connectGroup:i[50],seriesColors:i[55],leftPadding:i[52],rightPadding:i[53],xLabelWrap:i[54],$$slots:{default:[Nr]},$$scope:{ctx:i}}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n[0]&8&&(s.data=l[3]),n[0]&16&&(s.x=l[4]),n[0]&32&&(s.y=l[5]),n[0]&2048&&(s.xFmt=l[11]),n[0]&1024&&(s.yFmt=l[10]),n[0]&64&&(s.series=l[6]),n[0]&128&&(s.xType=l[7]),n[0]&256&&(s.yLog=l[8]),n[0]&512&&(s.yLogBase=l[9]),n[0]&16384&&(s.legend=l[14]),n[0]&32768&&(s.xAxisTitle=l[15]),n[0]&65536&&(s.yAxisTitle=l[16]),n[0]&131072&&(s.xGridlines=l[17]),n[0]&262144&&(s.yGridlines=l[18]),n[0]&524288&&(s.xAxisLabels=l[19]),n[0]&1048576&&(s.yAxisLabels=l[20]),n[0]&2097152&&(s.xBaseline=l[21]),n[0]&4194304&&(s.yBaseline=l[22]),n[0]&8388608&&(s.xTickMarks=l[23]),n[0]&16777216&&(s.yTickMarks=l[24]),n[0]&33554432&&(s.yMin=l[25]),n[0]&67108864&&(s.yMax=l[26]),n[0]&134217728&&(s.yScale=l[27]),n[0]&4096&&(s.title=l[12]),n[0]&8192&&(s.subtitle=l[13]),n[1]&64&&(s.sort=l[37]),n[1]&128&&(s.stackType=l[38]),n[0]&1073741824&&(s.chartAreaHeight=l[30]),n[1]&67108864&&(s.colorPalette=l[57]),n[1]&8192&&(s.echartsOptions=l[44]),n[1]&16384&&(s.seriesOptions=l[45]),n[0]&1&&(s.printEchartsConfig=l[0]),n[1]&32768&&(s.emptySet=l[46]),n[1]&65536&&(s.emptyMessage=l[47]),n[1]&131072&&(s.renderer=l[48]),n[0]&2&&(s.downloadableData=l[1]),n[0]&4&&(s.downloadableImage=l[2]),n[1]&524288&&(s.connectGroup=l[50]),n[1]&16777216&&(s.seriesColors=l[55]),n[1]&2097152&&(s.leftPadding=l[52]),n[1]&4194304&&(s.rightPadding=l[53]),n[1]&8388608&&(s.xLabelWrap=l[54]),n[0]&805306368|n[1]&437526463|n[2]&32&&(s.$$scope={dirty:n,ctx:l}),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}let Pr="Area Chart";function zr(i,e,t){let l,n,s,r,o,{$$slots:a={},$$scope:u}=e;const{resolveColor:d,resolveColorsObject:h,resolveColorPalette:g}=_t();let{data:C=void 0}=e,{x:S=void 0}=e,{y:f=void 0}=e,{series:T=void 0}=e,{xType:E=void 0}=e,{yLog:B=void 0}=e,{yLogBase:A=void 0}=e,{yFmt:p=void 0}=e,{xFmt:Z=void 0}=e,{title:J=void 0}=e,{subtitle:j=void 0}=e,{legend:M=void 0}=e,{xAxisTitle:N=void 0}=e,{yAxisTitle:c=void 0}=e,{xGridlines:U=void 0}=e,{yGridlines:L=void 0}=e,{xAxisLabels:R=void 0}=e,{yAxisLabels:z=void 0}=e,{xBaseline:ie=void 0}=e,{yBaseline:V=void 0}=e,{xTickMarks:oe=void 0}=e,{yTickMarks:P=void 0}=e,{yMin:se=void 0}=e,{yMax:ee=void 0}=e,{yScale:G=void 0}=e,{line:W=void 0}=e,{fillColor:me=void 0}=e,{lineColor:ae=void 0}=e,{fillOpacity:Ae=void 0}=e,{chartAreaHeight:Y=void 0}=e,{markers:re=void 0}=e,{markerShape:Ce=void 0}=e,{markerSize:Te=void 0}=e,{handleMissing:fe=void 0}=e,{step:Oe=void 0}=e,{stepPosition:ne=void 0}=e,{sort:Ee=void 0}=e,{type:ue="stacked"}=e,he=ue==="stacked100",{colorPalette:de="default"}=e,{labels:_e=void 0}=e,{labelSize:ce=void 0}=e,{labelPosition:ye=void 0}=e,{labelColor:m=void 0}=e,{labelFmt:q=void 0}=e,{showAllLabels:Fe=void 0}=e,{echartsOptions:O=void 0}=e,{seriesOptions:Pe=void 0}=e,{printEchartsConfig:ze=!1}=e,{emptySet:Be=void 0}=e,{emptyMessage:I=void 0}=e,{renderer:Ne=void 0}=e,{downloadableData:Ge=void 0}=e,{downloadableImage:je=void 0}=e,{seriesColors:$e=void 0}=e,{seriesOrder:dt=void 0}=e,{connectGroup:Qe=void 0}=e,{seriesLabelFmt:nt=void 0}=e,{leftPadding:et=void 0}=e,{rightPadding:tt=void 0}=e,{xLabelWrap:st=void 0}=e;return i.$$set=w=>{"data"in w&&t(3,C=w.data),"x"in w&&t(4,S=w.x),"y"in w&&t(5,f=w.y),"series"in w&&t(6,T=w.series),"xType"in w&&t(7,E=w.xType),"yLog"in w&&t(8,B=w.yLog),"yLogBase"in w&&t(9,A=w.yLogBase),"yFmt"in w&&t(10,p=w.yFmt),"xFmt"in w&&t(11,Z=w.xFmt),"title"in w&&t(12,J=w.title),"subtitle"in w&&t(13,j=w.subtitle),"legend"in w&&t(14,M=w.legend),"xAxisTitle"in w&&t(15,N=w.xAxisTitle),"yAxisTitle"in w&&t(16,c=w.yAxisTitle),"xGridlines"in w&&t(17,U=w.xGridlines),"yGridlines"in w&&t(18,L=w.yGridlines),"xAxisLabels"in w&&t(19,R=w.xAxisLabels),"yAxisLabels"in w&&t(20,z=w.yAxisLabels),"xBaseline"in w&&t(21,ie=w.xBaseline),"yBaseline"in w&&t(22,V=w.yBaseline),"xTickMarks"in w&&t(23,oe=w.xTickMarks),"yTickMarks"in w&&t(24,P=w.yTickMarks),"yMin"in w&&t(25,se=w.yMin),"yMax"in w&&t(26,ee=w.yMax),"yScale"in w&&t(27,G=w.yScale),"line"in w&&t(28,W=w.line),"fillColor"in w&&t(61,me=w.fillColor),"lineColor"in w&&t(62,ae=w.lineColor),"fillOpacity"in w&&t(29,Ae=w.fillOpacity),"chartAreaHeight"in w&&t(30,Y=w.chartAreaHeight),"markers"in w&&t(31,re=w.markers),"markerShape"in w&&t(32,Ce=w.markerShape),"markerSize"in w&&t(33,Te=w.markerSize),"handleMissing"in w&&t(34,fe=w.handleMissing),"step"in w&&t(35,Oe=w.step),"stepPosition"in w&&t(36,ne=w.stepPosition),"sort"in w&&t(37,Ee=w.sort),"type"in w&&t(38,ue=w.type),"colorPalette"in w&&t(63,de=w.colorPalette),"labels"in w&&t(39,_e=w.labels),"labelSize"in w&&t(40,ce=w.labelSize),"labelPosition"in w&&t(41,ye=w.labelPosition),"labelColor"in w&&t(64,m=w.labelColor),"labelFmt"in w&&t(42,q=w.labelFmt),"showAllLabels"in w&&t(43,Fe=w.showAllLabels),"echartsOptions"in w&&t(44,O=w.echartsOptions),"seriesOptions"in w&&t(45,Pe=w.seriesOptions),"printEchartsConfig"in w&&t(0,ze=w.printEchartsConfig),"emptySet"in w&&t(46,Be=w.emptySet),"emptyMessage"in w&&t(47,I=w.emptyMessage),"renderer"in w&&t(48,Ne=w.renderer),"downloadableData"in w&&t(1,Ge=w.downloadableData),"downloadableImage"in w&&t(2,je=w.downloadableImage),"seriesColors"in w&&t(65,$e=w.seriesColors),"seriesOrder"in w&&t(49,dt=w.seriesOrder),"connectGroup"in w&&t(50,Qe=w.connectGroup),"seriesLabelFmt"in w&&t(51,nt=w.seriesLabelFmt),"leftPadding"in w&&t(52,et=w.leftPadding),"rightPadding"in w&&t(53,tt=w.rightPadding),"xLabelWrap"in w&&t(54,st=w.xLabelWrap),"$$scope"in w&&t(67,u=w.$$scope)},i.$$.update=()=>{i.$$.dirty[1]&1073741824&&t(59,l=d(me)),i.$$.dirty[2]&1&&t(58,n=d(ae)),i.$$.dirty[2]&2&&t(57,s=g(de)),i.$$.dirty[2]&4&&t(56,r=d(m)),i.$$.dirty[0]&1&&t(0,ze=Ie(ze)),i.$$.dirty[0]&2&&t(1,Ge=Ie(Ge)),i.$$.dirty[0]&4&&t(2,je=Ie(je)),i.$$.dirty[2]&8&&t(55,o=h($e))},[ze,Ge,je,C,S,f,T,E,B,A,p,Z,J,j,M,N,c,U,L,R,z,ie,V,oe,P,se,ee,G,W,Ae,Y,re,Ce,Te,fe,Oe,ne,Ee,ue,_e,ce,ye,q,Fe,O,Pe,Be,I,Ne,dt,Qe,nt,et,tt,st,o,r,s,n,l,he,me,ae,de,m,$e,a,u]}class Br extends Xe{constructor(e){super(),Ke(this,e,zr,Fr,Ye,{data:3,x:4,y:5,series:6,xType:7,yLog:8,yLogBase:9,yFmt:10,xFmt:11,title:12,subtitle:13,legend:14,xAxisTitle:15,yAxisTitle:16,xGridlines:17,yGridlines:18,xAxisLabels:19,yAxisLabels:20,xBaseline:21,yBaseline:22,xTickMarks:23,yTickMarks:24,yMin:25,yMax:26,yScale:27,line:28,fillColor:61,lineColor:62,fillOpacity:29,chartAreaHeight:30,markers:31,markerShape:32,markerSize:33,handleMissing:34,step:35,stepPosition:36,sort:37,type:38,colorPalette:63,labels:39,labelSize:40,labelPosition:41,labelColor:64,labelFmt:42,showAllLabels:43,echartsOptions:44,seriesOptions:45,printEchartsConfig:0,emptySet:46,emptyMessage:47,renderer:48,downloadableData:1,downloadableImage:2,seriesColors:65,seriesOrder:49,connectGroup:50,seriesLabelFmt:51,leftPadding:52,rightPadding:53,xLabelWrap:54},null,[-1,-1,-1])}}function qr(i,e,t){let l,n,s,r,o,a,u,d,h,g,C,S,f,T,E,B,A=be,p=()=>(A(),A=lt(l,I=>t(44,B=I)),l),Z,J=be,j=()=>(J(),J=lt(n,I=>t(45,Z=I)),n),M;i.$$.on_destroy.push(()=>A()),i.$$.on_destroy.push(()=>J());let N=hi(Sl);xe(i,N,I=>t(46,M=I));let c=hi(Cl);const{resolveColor:U}=_t();let{y:L=void 0}=e;const R=!!L;let{y2:z=void 0}=e;const ie=!!z;let{series:V=void 0}=e;const oe=!!V;let{options:P=void 0}=e,{name:se=void 0}=e,{lineColor:ee=void 0}=e,{lineWidth:G=2}=e,{lineType:W="solid"}=e,{lineOpacity:me=void 0}=e,{markers:ae=!1}=e,{markerShape:Ae="circle"}=e,{markerSize:Y=8}=e,{labels:re=!1}=e,{labelSize:Ce=11}=e,{labelPosition:Te="top"}=e,{labelColor:fe=void 0}=e,{labelFmt:Oe=void 0}=e,ne;Oe&&(ne=ft(Oe));let{yLabelFmt:Ee=void 0}=e,ue;Ee&&(ue=ft(Ee));let{y2LabelFmt:he=void 0}=e,de;he&&(de=ft(he));let{y2SeriesType:_e=void 0}=e,{showAllLabels:ce=!1}=e,{handleMissing:ye="gap"}=e,{step:m=!1}=e,{stepPosition:q="end"}=e,{seriesOrder:Fe=void 0}=e,{seriesLabelFmt:O=void 0}=e;const Pe={above:"top",below:"bottom",middle:"inside"},ze={above:"right",below:"left",middle:"inside"};let Be=o?"right":"top";return wn(()=>{c.update(I=>{if(o)I.yAxis={...I.yAxis,...E.xAxis},I.xAxis={...I.xAxis,...E.yAxis};else if(I.yAxis[0]={...I.yAxis[0],...E.yAxis},I.xAxis={...I.xAxis,...E.xAxis},z&&(I.yAxis[1]={...I.yAxis[1],show:!0},["line","bar","scatter"].includes(_e)))for(let Ne=0;Ne<h;Ne++)I.series[d+Ne].type=_e;return re&&(I.axisPointer={triggerEmphasis:!1}),I})}),i.$$set=I=>{"y"in I&&t(3,L=I.y),"y2"in I&&t(4,z=I.y2),"series"in I&&t(5,V=I.series),"options"in I&&t(12,P=I.options),"name"in I&&t(6,se=I.name),"lineColor"in I&&t(13,ee=I.lineColor),"lineWidth"in I&&t(14,G=I.lineWidth),"lineType"in I&&t(15,W=I.lineType),"lineOpacity"in I&&t(16,me=I.lineOpacity),"markers"in I&&t(7,ae=I.markers),"markerShape"in I&&t(17,Ae=I.markerShape),"markerSize"in I&&t(18,Y=I.markerSize),"labels"in I&&t(8,re=I.labels),"labelSize"in I&&t(19,Ce=I.labelSize),"labelPosition"in I&&t(9,Te=I.labelPosition),"labelColor"in I&&t(20,fe=I.labelColor),"labelFmt"in I&&t(21,Oe=I.labelFmt),"yLabelFmt"in I&&t(22,Ee=I.yLabelFmt),"y2LabelFmt"in I&&t(23,he=I.y2LabelFmt),"y2SeriesType"in I&&t(24,_e=I.y2SeriesType),"showAllLabels"in I&&t(10,ce=I.showAllLabels),"handleMissing"in I&&t(25,ye=I.handleMissing),"step"in I&&t(11,m=I.step),"stepPosition"in I&&t(26,q=I.stepPosition),"seriesOrder"in I&&t(27,Fe=I.seriesOrder),"seriesLabelFmt"in I&&t(28,O=I.seriesLabelFmt)},i.$$.update=()=>{if(i.$$.dirty[0]&8192&&p(t(1,l=U(ee))),i.$$.dirty[0]&128&&t(7,ae=Ie(ae)),i.$$.dirty[0]&256&&t(8,re=Ie(re)),i.$$.dirty[0]&1048576&&j(t(0,n=U(fe))),i.$$.dirty[0]&1024&&t(10,ce=Ie(ce)),i.$$.dirty[0]&2048&&t(11,m=Ie(m)),i.$$.dirty[1]&32768&&t(41,s=M.data),i.$$.dirty[1]&32768&&t(40,r=M.x),i.$$.dirty[0]&8|i.$$.dirty[1]&32768&&t(3,L=R?L:M.y),i.$$.dirty[0]&16|i.$$.dirty[1]&32768&&t(4,z=ie?z:M.y2),i.$$.dirty[1]&32768&&t(34,o=M.swapXY),i.$$.dirty[1]&32768&&t(43,a=M.yFormat),i.$$.dirty[1]&32768&&t(42,u=M.y2Format),i.$$.dirty[1]&32768&&t(32,d=M.yCount),i.$$.dirty[1]&32768&&t(33,h=M.y2Count),i.$$.dirty[1]&32768&&t(35,g=M.xType),i.$$.dirty[1]&32768&&t(38,C=M.xMismatch),i.$$.dirty[1]&32768&&t(37,S=M.columnSummary),i.$$.dirty[0]&32|i.$$.dirty[1]&32768&&t(5,V=oe?V:M.series),i.$$.dirty[0]&104|i.$$.dirty[1]&1600)if(!V&&typeof L!="object")t(6,se=se??St(L,S[L].title));else try{t(41,s=yl(s,r,L,V))}catch(I){console.warn("Failed to complete data",{e:I}),t(41,s=[])}if(i.$$.dirty[0]&33554472|i.$$.dirty[1]&1536&&ye==="zero")try{t(41,s=yl(s,r,L,V,!0))}catch(I){console.warn("Failed to complete data",{e:I}),t(41,s=[])}i.$$.dirty[0]&512|i.$$.dirty[1]&8&&t(9,Te=(o?ze[Te]:Pe[Te])??Be),i.$$.dirty[0]&1712312192|i.$$.dirty[1]&30735&&t(39,f={type:"line",label:{show:re,formatter(I){return I.value[o?0:1]===0?"":Je(I.value[o?0:1],[ue??ne??a,de??ne??u][In(I.componentIndex,d,h)])},fontSize:Ce,color:Z,position:Te,padding:3},labelLayout:{hideOverlap:!ce},connectNulls:ye==="connect",emphasis:{focus:"series",endLabel:{show:!1},lineStyle:{opacity:1,width:3}},lineStyle:{width:parseInt(G),type:W,opacity:me},itemStyle:{color:B,opacity:me},showSymbol:re||ae,symbol:Ae,symbolSize:re&&!ae?0:Y,step:m?q:!1}),i.$$.dirty[0]&402653304|i.$$.dirty[1]&1992&&t(36,T=Mn(s,r,L,V,o,f,se,C,S,Fe,void 0,void 0,z,O)),i.$$.dirty[1]&32&&c.update(I=>(I.series.push(...T),I.legend.data.push(...T.map(Ne=>Ne.name.toString())),I)),i.$$.dirty[0]&4096&&P&&c.update(I=>({...I,...P})),i.$$.dirty[1]&16&&(E={yAxis:{boundaryGap:["0%","1%"]},xAxis:{boundaryGap:[g==="time"?"2%":"0%","2%"]}})},[n,l,N,L,z,V,se,ae,re,Te,ce,m,P,ee,G,W,me,Ae,Y,Ce,fe,Oe,Ee,he,_e,ye,q,Fe,O,ne,ue,de,d,h,o,g,T,S,C,f,r,s,u,a,B,Z,M]}class Ur extends Xe{constructor(e){super(),Ke(this,e,qr,null,Ye,{y:3,y2:4,series:5,options:12,name:6,lineColor:13,lineWidth:14,lineType:15,lineOpacity:16,markers:7,markerShape:17,markerSize:18,labels:8,labelSize:19,labelPosition:9,labelColor:20,labelFmt:21,yLabelFmt:22,y2LabelFmt:23,y2SeriesType:24,showAllLabels:10,handleMissing:25,step:11,stepPosition:26,seriesOrder:27,seriesLabelFmt:28},null,[-1,-1])}}function vr(i){let e,t,l;e=new Ur({props:{lineColor:i[73],lineWidth:i[38],lineOpacity:i[37],lineType:i[36],markers:i[40],markerShape:i[41],markerSize:i[42],handleMissing:i[43],step:i[44],stepPosition:i[45],labels:i[47],labelSize:i[48],labelPosition:i[49],labelColor:i[71],labelFmt:i[50],yLabelFmt:i[51],y2LabelFmt:i[52],showAllLabels:i[53],y2SeriesType:i[8],seriesOrder:i[62],seriesLabelFmt:i[64]}});const n=i[80].default,s=Ni(n,i,i[81],null);return{c(){Se(e.$$.fragment),t=$(),s&&s.c()},l(r){we(e.$$.fragment,r),t=x(r),s&&s.l(r)},m(r,o){ke(e,r,o),D(r,t,o),s&&s.m(r,o),l=!0},p(r,o){const a={};o[2]&2048&&(a.lineColor=r[73]),o[1]&128&&(a.lineWidth=r[38]),o[1]&64&&(a.lineOpacity=r[37]),o[1]&32&&(a.lineType=r[36]),o[1]&512&&(a.markers=r[40]),o[1]&1024&&(a.markerShape=r[41]),o[1]&2048&&(a.markerSize=r[42]),o[1]&4096&&(a.handleMissing=r[43]),o[1]&8192&&(a.step=r[44]),o[1]&16384&&(a.stepPosition=r[45]),o[1]&65536&&(a.labels=r[47]),o[1]&131072&&(a.labelSize=r[48]),o[1]&262144&&(a.labelPosition=r[49]),o[2]&512&&(a.labelColor=r[71]),o[1]&524288&&(a.labelFmt=r[50]),o[1]&1048576&&(a.yLabelFmt=r[51]),o[1]&2097152&&(a.y2LabelFmt=r[52]),o[1]&4194304&&(a.showAllLabels=r[53]),o[0]&256&&(a.y2SeriesType=r[8]),o[2]&1&&(a.seriesOrder=r[62]),o[2]&4&&(a.seriesLabelFmt=r[64]),e.$set(a),s&&s.p&&(!l||o[2]&524288)&&Fi(s,n,r,r[81],l?zi(n,r[81],o,null):Pi(r[81]),null)},i(r){l||(F(e.$$.fragment,r),F(s,r),l=!0)},o(r){H(e.$$.fragment,r),H(s,r),l=!1},d(r){r&&_(t),ge(e,r),s&&s.d(r)}}}function Hr(i){let e,t;return e=new Dn({props:{data:i[0],x:i[1],y:i[2],y2:i[3],xFmt:i[10],yFmt:i[9],y2Fmt:i[11],series:i[4],xType:i[5],yLog:i[6],yLogBase:i[7],legend:i[14],xAxisTitle:i[15],yAxisTitle:i[16],y2AxisTitle:i[17],xGridlines:i[18],yGridlines:i[19],y2Gridlines:i[20],xAxisLabels:i[21],yAxisLabels:i[22],y2AxisLabels:i[23],xBaseline:i[24],yBaseline:i[25],y2Baseline:i[26],xTickMarks:i[27],yTickMarks:i[28],y2TickMarks:i[29],yAxisColor:i[70],y2AxisColor:i[69],yMin:i[30],yMax:i[31],yScale:i[32],y2Min:i[33],y2Max:i[34],y2Scale:i[35],title:i[12],subtitle:i[13],chartType:"Line Chart",sort:i[46],chartAreaHeight:i[39],colorPalette:i[72],echartsOptions:i[54],seriesOptions:i[55],printEchartsConfig:i[56],emptySet:i[57],emptyMessage:i[58],renderer:i[59],downloadableData:i[60],downloadableImage:i[61],connectGroup:i[63],seriesColors:i[68],leftPadding:i[65],rightPadding:i[66],xLabelWrap:i[67],$$slots:{default:[vr]},$$scope:{ctx:i}}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n[0]&1&&(s.data=l[0]),n[0]&2&&(s.x=l[1]),n[0]&4&&(s.y=l[2]),n[0]&8&&(s.y2=l[3]),n[0]&1024&&(s.xFmt=l[10]),n[0]&512&&(s.yFmt=l[9]),n[0]&2048&&(s.y2Fmt=l[11]),n[0]&16&&(s.series=l[4]),n[0]&32&&(s.xType=l[5]),n[0]&64&&(s.yLog=l[6]),n[0]&128&&(s.yLogBase=l[7]),n[0]&16384&&(s.legend=l[14]),n[0]&32768&&(s.xAxisTitle=l[15]),n[0]&65536&&(s.yAxisTitle=l[16]),n[0]&131072&&(s.y2AxisTitle=l[17]),n[0]&262144&&(s.xGridlines=l[18]),n[0]&524288&&(s.yGridlines=l[19]),n[0]&1048576&&(s.y2Gridlines=l[20]),n[0]&2097152&&(s.xAxisLabels=l[21]),n[0]&4194304&&(s.yAxisLabels=l[22]),n[0]&8388608&&(s.y2AxisLabels=l[23]),n[0]&16777216&&(s.xBaseline=l[24]),n[0]&33554432&&(s.yBaseline=l[25]),n[0]&67108864&&(s.y2Baseline=l[26]),n[0]&134217728&&(s.xTickMarks=l[27]),n[0]&268435456&&(s.yTickMarks=l[28]),n[0]&536870912&&(s.y2TickMarks=l[29]),n[2]&256&&(s.yAxisColor=l[70]),n[2]&128&&(s.y2AxisColor=l[69]),n[0]&1073741824&&(s.yMin=l[30]),n[1]&1&&(s.yMax=l[31]),n[1]&2&&(s.yScale=l[32]),n[1]&4&&(s.y2Min=l[33]),n[1]&8&&(s.y2Max=l[34]),n[1]&16&&(s.y2Scale=l[35]),n[0]&4096&&(s.title=l[12]),n[0]&8192&&(s.subtitle=l[13]),n[1]&32768&&(s.sort=l[46]),n[1]&256&&(s.chartAreaHeight=l[39]),n[2]&1024&&(s.colorPalette=l[72]),n[1]&8388608&&(s.echartsOptions=l[54]),n[1]&16777216&&(s.seriesOptions=l[55]),n[1]&33554432&&(s.printEchartsConfig=l[56]),n[1]&67108864&&(s.emptySet=l[57]),n[1]&134217728&&(s.emptyMessage=l[58]),n[1]&268435456&&(s.renderer=l[59]),n[1]&536870912&&(s.downloadableData=l[60]),n[1]&1073741824&&(s.downloadableImage=l[61]),n[2]&2&&(s.connectGroup=l[63]),n[2]&64&&(s.seriesColors=l[68]),n[2]&8&&(s.leftPadding=l[65]),n[2]&16&&(s.rightPadding=l[66]),n[2]&32&&(s.xLabelWrap=l[67]),n[0]&256|n[1]&8355552|n[2]&526853&&(s.$$scope={dirty:n,ctx:l}),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function Gr(i,e,t){let l,n,s,r,o,a,{$$slots:u={},$$scope:d}=e;const{resolveColor:h,resolveColorsObject:g,resolveColorPalette:C}=_t();let{data:S=void 0}=e,{x:f=void 0}=e,{y:T=void 0}=e,{y2:E=void 0}=e,{series:B=void 0}=e,{xType:A=void 0}=e,{yLog:p=void 0}=e,{yLogBase:Z=void 0}=e,{y2SeriesType:J=void 0}=e,{yFmt:j=void 0}=e,{xFmt:M=void 0}=e,{y2Fmt:N=void 0}=e,{title:c=void 0}=e,{subtitle:U=void 0}=e,{legend:L=void 0}=e,{xAxisTitle:R=void 0}=e,{yAxisTitle:z=E?"true":void 0}=e,{y2AxisTitle:ie=E?"true":void 0}=e,{xGridlines:V=void 0}=e,{yGridlines:oe=void 0}=e,{y2Gridlines:P=void 0}=e,{xAxisLabels:se=void 0}=e,{yAxisLabels:ee=void 0}=e,{y2AxisLabels:G=void 0}=e,{xBaseline:W=void 0}=e,{yBaseline:me=void 0}=e,{y2Baseline:ae=void 0}=e,{xTickMarks:Ae=void 0}=e,{yTickMarks:Y=void 0}=e,{y2TickMarks:re=void 0}=e,{yMin:Ce=void 0}=e,{yMax:Te=void 0}=e,{yScale:fe=void 0}=e,{y2Min:Oe=void 0}=e,{y2Max:ne=void 0}=e,{y2Scale:Ee=void 0}=e,{lineColor:ue=void 0}=e,{lineType:he=void 0}=e,{lineOpacity:de=void 0}=e,{lineWidth:_e=void 0}=e,{chartAreaHeight:ce=void 0}=e,{markers:ye=void 0}=e,{markerShape:m=void 0}=e,{markerSize:q=void 0}=e,{handleMissing:Fe=void 0}=e,{step:O=void 0}=e,{stepPosition:Pe=void 0}=e,{sort:ze=void 0}=e,{colorPalette:Be="default"}=e,{labels:I=void 0}=e,{labelSize:Ne=void 0}=e,{labelPosition:Ge=void 0}=e,{labelColor:je=void 0}=e,{labelFmt:$e=void 0}=e,{yLabelFmt:dt=void 0}=e,{y2LabelFmt:Qe=void 0}=e,{showAllLabels:nt=void 0}=e,{yAxisColor:et=void 0}=e,{y2AxisColor:tt=void 0}=e,{echartsOptions:st=void 0}=e,{seriesOptions:w=void 0}=e,{printEchartsConfig:Ft=!1}=e,{emptySet:yt=void 0}=e,{emptyMessage:bt=void 0}=e,{renderer:Pt=void 0}=e,{downloadableData:Et=void 0}=e,{downloadableImage:zt=void 0}=e,{seriesColors:Ze=void 0}=e,{seriesOrder:ti=void 0}=e,{connectGroup:ii=void 0}=e,{seriesLabelFmt:Bt=void 0}=e,{leftPadding:qt=void 0}=e,{rightPadding:gt=void 0}=e,{xLabelWrap:pe=void 0}=e;return i.$$set=y=>{"data"in y&&t(0,S=y.data),"x"in y&&t(1,f=y.x),"y"in y&&t(2,T=y.y),"y2"in y&&t(3,E=y.y2),"series"in y&&t(4,B=y.series),"xType"in y&&t(5,A=y.xType),"yLog"in y&&t(6,p=y.yLog),"yLogBase"in y&&t(7,Z=y.yLogBase),"y2SeriesType"in y&&t(8,J=y.y2SeriesType),"yFmt"in y&&t(9,j=y.yFmt),"xFmt"in y&&t(10,M=y.xFmt),"y2Fmt"in y&&t(11,N=y.y2Fmt),"title"in y&&t(12,c=y.title),"subtitle"in y&&t(13,U=y.subtitle),"legend"in y&&t(14,L=y.legend),"xAxisTitle"in y&&t(15,R=y.xAxisTitle),"yAxisTitle"in y&&t(16,z=y.yAxisTitle),"y2AxisTitle"in y&&t(17,ie=y.y2AxisTitle),"xGridlines"in y&&t(18,V=y.xGridlines),"yGridlines"in y&&t(19,oe=y.yGridlines),"y2Gridlines"in y&&t(20,P=y.y2Gridlines),"xAxisLabels"in y&&t(21,se=y.xAxisLabels),"yAxisLabels"in y&&t(22,ee=y.yAxisLabels),"y2AxisLabels"in y&&t(23,G=y.y2AxisLabels),"xBaseline"in y&&t(24,W=y.xBaseline),"yBaseline"in y&&t(25,me=y.yBaseline),"y2Baseline"in y&&t(26,ae=y.y2Baseline),"xTickMarks"in y&&t(27,Ae=y.xTickMarks),"yTickMarks"in y&&t(28,Y=y.yTickMarks),"y2TickMarks"in y&&t(29,re=y.y2TickMarks),"yMin"in y&&t(30,Ce=y.yMin),"yMax"in y&&t(31,Te=y.yMax),"yScale"in y&&t(32,fe=y.yScale),"y2Min"in y&&t(33,Oe=y.y2Min),"y2Max"in y&&t(34,ne=y.y2Max),"y2Scale"in y&&t(35,Ee=y.y2Scale),"lineColor"in y&&t(74,ue=y.lineColor),"lineType"in y&&t(36,he=y.lineType),"lineOpacity"in y&&t(37,de=y.lineOpacity),"lineWidth"in y&&t(38,_e=y.lineWidth),"chartAreaHeight"in y&&t(39,ce=y.chartAreaHeight),"markers"in y&&t(40,ye=y.markers),"markerShape"in y&&t(41,m=y.markerShape),"markerSize"in y&&t(42,q=y.markerSize),"handleMissing"in y&&t(43,Fe=y.handleMissing),"step"in y&&t(44,O=y.step),"stepPosition"in y&&t(45,Pe=y.stepPosition),"sort"in y&&t(46,ze=y.sort),"colorPalette"in y&&t(75,Be=y.colorPalette),"labels"in y&&t(47,I=y.labels),"labelSize"in y&&t(48,Ne=y.labelSize),"labelPosition"in y&&t(49,Ge=y.labelPosition),"labelColor"in y&&t(76,je=y.labelColor),"labelFmt"in y&&t(50,$e=y.labelFmt),"yLabelFmt"in y&&t(51,dt=y.yLabelFmt),"y2LabelFmt"in y&&t(52,Qe=y.y2LabelFmt),"showAllLabels"in y&&t(53,nt=y.showAllLabels),"yAxisColor"in y&&t(77,et=y.yAxisColor),"y2AxisColor"in y&&t(78,tt=y.y2AxisColor),"echartsOptions"in y&&t(54,st=y.echartsOptions),"seriesOptions"in y&&t(55,w=y.seriesOptions),"printEchartsConfig"in y&&t(56,Ft=y.printEchartsConfig),"emptySet"in y&&t(57,yt=y.emptySet),"emptyMessage"in y&&t(58,bt=y.emptyMessage),"renderer"in y&&t(59,Pt=y.renderer),"downloadableData"in y&&t(60,Et=y.downloadableData),"downloadableImage"in y&&t(61,zt=y.downloadableImage),"seriesColors"in y&&t(79,Ze=y.seriesColors),"seriesOrder"in y&&t(62,ti=y.seriesOrder),"connectGroup"in y&&t(63,ii=y.connectGroup),"seriesLabelFmt"in y&&t(64,Bt=y.seriesLabelFmt),"leftPadding"in y&&t(65,qt=y.leftPadding),"rightPadding"in y&&t(66,gt=y.rightPadding),"xLabelWrap"in y&&t(67,pe=y.xLabelWrap),"$$scope"in y&&t(81,d=y.$$scope)},i.$$.update=()=>{i.$$.dirty[2]&4096&&t(73,l=h(ue)),i.$$.dirty[2]&8192&&t(72,n=C(Be)),i.$$.dirty[2]&16384&&t(71,s=h(je)),i.$$.dirty[2]&32768&&t(70,r=h(et)),i.$$.dirty[2]&65536&&t(69,o=h(tt)),i.$$.dirty[2]&131072&&t(68,a=g(Ze))},[S,f,T,E,B,A,p,Z,J,j,M,N,c,U,L,R,z,ie,V,oe,P,se,ee,G,W,me,ae,Ae,Y,re,Ce,Te,fe,Oe,ne,Ee,he,de,_e,ce,ye,m,q,Fe,O,Pe,ze,I,Ne,Ge,$e,dt,Qe,nt,st,w,Ft,yt,bt,Pt,Et,zt,ti,ii,Bt,qt,gt,pe,a,o,r,s,n,l,ue,Be,je,et,tt,Ze,u,d]}class Jt extends Xe{constructor(e){super(),Ke(this,e,Gr,Hr,Ye,{data:0,x:1,y:2,y2:3,series:4,xType:5,yLog:6,yLogBase:7,y2SeriesType:8,yFmt:9,xFmt:10,y2Fmt:11,title:12,subtitle:13,legend:14,xAxisTitle:15,yAxisTitle:16,y2AxisTitle:17,xGridlines:18,yGridlines:19,y2Gridlines:20,xAxisLabels:21,yAxisLabels:22,y2AxisLabels:23,xBaseline:24,yBaseline:25,y2Baseline:26,xTickMarks:27,yTickMarks:28,y2TickMarks:29,yMin:30,yMax:31,yScale:32,y2Min:33,y2Max:34,y2Scale:35,lineColor:74,lineType:36,lineOpacity:37,lineWidth:38,chartAreaHeight:39,markers:40,markerShape:41,markerSize:42,handleMissing:43,step:44,stepPosition:45,sort:46,colorPalette:75,labels:47,labelSize:48,labelPosition:49,labelColor:76,labelFmt:50,yLabelFmt:51,y2LabelFmt:52,showAllLabels:53,yAxisColor:77,y2AxisColor:78,echartsOptions:54,seriesOptions:55,printEchartsConfig:56,emptySet:57,emptyMessage:58,renderer:59,downloadableData:60,downloadableImage:61,seriesColors:79,seriesOrder:62,connectGroup:63,seriesLabelFmt:64,leftPadding:65,rightPadding:66,xLabelWrap:67},null,[-1,-1,-1])}}function jr(i){return{c(){this.h()},l(e){this.h()},h(){document.title="Evidence"},m:be,p:be,d:be}}function Wr(i){let e,t,l,n,s;return document.title=e=Re.title,{c(){t=$(),l=K("meta"),n=$(),s=K("meta"),this.h()},l(r){t=x(r),l=X(r,"META",{property:!0,content:!0}),n=x(r),s=X(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o;k(l,"property","og:title"),k(l,"content",((r=Re.og)==null?void 0:r.title)??Re.title),k(s,"name","twitter:title"),k(s,"content",((o=Re.og)==null?void 0:o.title)??Re.title)},m(r,o){D(r,t,o),D(r,l,o),D(r,n,o),D(r,s,o)},p(r,o){o&0&&e!==(e=Re.title)&&(document.title=e)},d(r){r&&(_(t),_(l),_(n),_(s))}}}function Vr(i){var s,r;let e,t,l=(Re.description||((s=Re.og)==null?void 0:s.description))&&Yr(),n=((r=Re.og)==null?void 0:r.image)&&Xr();return{c(){l&&l.c(),e=$(),n&&n.c(),t=He()},l(o){l&&l.l(o),e=x(o),n&&n.l(o),t=He()},m(o,a){l&&l.m(o,a),D(o,e,a),n&&n.m(o,a),D(o,t,a)},p(o,a){var u,d;(Re.description||(u=Re.og)!=null&&u.description)&&l.p(o,a),(d=Re.og)!=null&&d.image&&n.p(o,a)},d(o){o&&(_(e),_(t)),l&&l.d(o),n&&n.d(o)}}}function Yr(i){let e,t,l,n,s;return{c(){e=K("meta"),t=$(),l=K("meta"),n=$(),s=K("meta"),this.h()},l(r){e=X(r,"META",{name:!0,content:!0}),t=x(r),l=X(r,"META",{property:!0,content:!0}),n=x(r),s=X(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o,a;k(e,"name","description"),k(e,"content",Re.description??((r=Re.og)==null?void 0:r.description)),k(l,"property","og:description"),k(l,"content",((o=Re.og)==null?void 0:o.description)??Re.description),k(s,"name","twitter:description"),k(s,"content",((a=Re.og)==null?void 0:a.description)??Re.description)},m(r,o){D(r,e,o),D(r,t,o),D(r,l,o),D(r,n,o),D(r,s,o)},p:be,d(r){r&&(_(e),_(t),_(l),_(n),_(s))}}}function Xr(i){let e,t,l;return{c(){e=K("meta"),t=$(),l=K("meta"),this.h()},l(n){e=X(n,"META",{property:!0,content:!0}),t=x(n),l=X(n,"META",{name:!0,content:!0}),this.h()},h(){var n,s;k(e,"property","og:image"),k(e,"content",vl((n=Re.og)==null?void 0:n.image)),k(l,"name","twitter:image"),k(l,"content",vl((s=Re.og)==null?void 0:s.image))},m(n,s){D(n,e,s),D(n,t,s),D(n,l,s)},p:be,d(n){n&&(_(e),_(t),_(l))}}}function mn(i){let e,t;return e=new ei({props:{queryID:"household_size_totals",queryResult:i[0]}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n[0]&1&&(s.queryResult=l[0]),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function _n(i){let e,t;return e=new ei({props:{queryID:"household_size_weekend_comparison",queryResult:i[1]}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n[0]&2&&(s.queryResult=l[1]),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function yn(i){let e,t;return e=new ei({props:{queryID:"estimated_individuals_over_time",queryResult:i[2]}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n[0]&4&&(s.queryResult=l[2]),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function bn(i){let e,t;return e=new ei({props:{queryID:"household_mix_over_time",queryResult:i[3]}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n[0]&8&&(s.queryResult=l[3]),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function gn(i){let e,t;return e=new ei({props:{queryID:"large_households_over_time",queryResult:i[4]}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n[0]&16&&(s.queryResult=l[4]),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function kn(i){let e,t;return e=new ei({props:{queryID:"day_statistics",queryResult:i[5]}}),{c(){Se(e.$$.fragment)},l(l){we(e.$$.fragment,l)},m(l,n){ke(e,l,n),t=!0},p(l,n){const s={};n[0]&32&&(s.queryResult=l[5]),e.$set(s)},i(l){t||(F(e.$$.fragment,l),t=!0)},o(l){H(e.$$.fragment,l),t=!1},d(l){ge(e,l)}}}function Kr(i){let e,t,l,n,s,r,o='<a href="#saturday-vs-sunday">Saturday vs Sunday</a>',a,u,d,h,g,C,S='<a href="#overall-demand">Overall Demand</a>',f,T,E,B,A,p="Estimated individuals = sum of household size times household count at that size.",Z,J,j='<a href="#household-mix">Household Mix</a>',M,N,c,U,L,R,z,ie,V,oe='<a href="#large-household-watch">Large Household Watch</a>',P,se,ee,G,W,me,ae,Ae='<a href="#summary-statistics">Summary Statistics</a>',Y,re,Ce,Te;function fe(m,q){return typeof Re<"u"&&Re.title?Wr:jr}let ne=fe()(i),Ee=typeof Re=="object"&&Vr(),ue=i[0]&&mn(i),he=i[1]&&_n(i);h=new Jt({props:{data:i[1],title:"Saturday vs Sunday Household Size Total",x:"weekend_start",xType:"date",y:"households",series:"day_name",legend:"true",markers:"true"}});let de=i[2]&&yn(i);E=new Jt({props:{data:i[2],title:"Estimated Individuals Represented Over Time",x:"report_day",xType:"date",y:"estimated_individuals"}});let _e=i[3]&&bn(i);c=new Jt({props:{data:i[3],title:"Household Mix Raw Counts",x:"report_day",xType:"date",y:"households",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}}),L=new Jt({props:{data:i[3],title:"Household Mix 4-Week Rolling Average",x:"report_day",xType:"date",y:"rolling_4wk_households",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}}),z=new Br({props:{data:i[3],title:"Household Mix Spread",x:"report_day",xType:"date",y:"households",yFmt:"pct0",series:"household_bucket",type:"stacked100",legend:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}});let ce=i[4]&&gn(i);ee=new Jt({props:{data:i[4],title:"Large Households 7+ Over Time",x:"report_day",xType:"date",y:"households",lineColor:"#CC79A7",markers:"true"}}),W=new Jt({props:{data:i[4],title:"Large Households 7+ 4-Week Rolling Average",x:"report_day",xType:"date",y:"rolling_4wk_households",lineColor:"#CC79A7"}});let ye=i[5]&&kn(i);return Ce=new rs({props:{data:i[5]}}),{c(){e=$(),ne.c(),t=K("meta"),l=K("meta"),Ee&&Ee.c(),n=He(),s=$(),r=K("h2"),r.innerHTML=o,a=$(),ue&&ue.c(),u=$(),he&&he.c(),d=$(),Se(h.$$.fragment),g=$(),C=K("h2"),C.innerHTML=S,f=$(),de&&de.c(),T=$(),Se(E.$$.fragment),B=$(),A=K("p"),A.textContent=p,Z=$(),J=K("h2"),J.innerHTML=j,M=$(),_e&&_e.c(),N=$(),Se(c.$$.fragment),U=$(),Se(L.$$.fragment),R=$(),Se(z.$$.fragment),ie=$(),V=K("h2"),V.innerHTML=oe,P=$(),ce&&ce.c(),se=$(),Se(ee.$$.fragment),G=$(),Se(W.$$.fragment),me=$(),ae=K("h2"),ae.innerHTML=Ae,Y=$(),ye&&ye.c(),re=$(),Se(Ce.$$.fragment),this.h()},l(m){e=x(m);const q=Hn("svelte-2igo1p",document.head);ne.l(q),t=X(q,"META",{name:!0,content:!0}),l=X(q,"META",{name:!0,content:!0}),Ee&&Ee.l(q),n=He(),q.forEach(_),s=x(m),r=X(m,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ot(r)!=="svelte-qd0o8q"&&(r.innerHTML=o),a=x(m),ue&&ue.l(m),u=x(m),he&&he.l(m),d=x(m),we(h.$$.fragment,m),g=x(m),C=X(m,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ot(C)!=="svelte-1615bps"&&(C.innerHTML=S),f=x(m),de&&de.l(m),T=x(m),we(E.$$.fragment,m),B=x(m),A=X(m,"P",{class:!0,"data-svelte-h":!0}),ot(A)!=="svelte-a5p4uo"&&(A.textContent=p),Z=x(m),J=X(m,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ot(J)!=="svelte-181db9f"&&(J.innerHTML=j),M=x(m),_e&&_e.l(m),N=x(m),we(c.$$.fragment,m),U=x(m),we(L.$$.fragment,m),R=x(m),we(z.$$.fragment,m),ie=x(m),V=X(m,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ot(V)!=="svelte-1y5qdhr"&&(V.innerHTML=oe),P=x(m),ce&&ce.l(m),se=x(m),we(ee.$$.fragment,m),G=x(m),we(W.$$.fragment,m),me=x(m),ae=X(m,"H2",{class:!0,id:!0,"data-svelte-h":!0}),ot(ae)!=="svelte-19tv9wp"&&(ae.innerHTML=Ae),Y=x(m),ye&&ye.l(m),re=x(m),we(Ce.$$.fragment,m),this.h()},h(){k(t,"name","twitter:card"),k(t,"content","summary_large_image"),k(l,"name","twitter:site"),k(l,"content","@evidence_dev"),k(r,"class","markdown"),k(r,"id","saturday-vs-sunday"),k(C,"class","markdown"),k(C,"id","overall-demand"),k(A,"class","markdown"),k(J,"class","markdown"),k(J,"id","household-mix"),k(V,"class","markdown"),k(V,"id","large-household-watch"),k(ae,"class","markdown"),k(ae,"id","summary-statistics")},m(m,q){D(m,e,q),ne.m(document.head,null),Q(document.head,t),Q(document.head,l),Ee&&Ee.m(document.head,null),Q(document.head,n),D(m,s,q),D(m,r,q),D(m,a,q),ue&&ue.m(m,q),D(m,u,q),he&&he.m(m,q),D(m,d,q),ke(h,m,q),D(m,g,q),D(m,C,q),D(m,f,q),de&&de.m(m,q),D(m,T,q),ke(E,m,q),D(m,B,q),D(m,A,q),D(m,Z,q),D(m,J,q),D(m,M,q),_e&&_e.m(m,q),D(m,N,q),ke(c,m,q),D(m,U,q),ke(L,m,q),D(m,R,q),ke(z,m,q),D(m,ie,q),D(m,V,q),D(m,P,q),ce&&ce.m(m,q),D(m,se,q),ke(ee,m,q),D(m,G,q),ke(W,m,q),D(m,me,q),D(m,ae,q),D(m,Y,q),ye&&ye.m(m,q),D(m,re,q),ke(Ce,m,q),Te=!0},p(m,q){ne.p(m,q),typeof Re=="object"&&Ee.p(m,q),m[0]?ue?(ue.p(m,q),q[0]&1&&F(ue,1)):(ue=mn(m),ue.c(),F(ue,1),ue.m(u.parentNode,u)):ue&&(qe(),H(ue,1,1,()=>{ue=null}),Ue()),m[1]?he?(he.p(m,q),q[0]&2&&F(he,1)):(he=_n(m),he.c(),F(he,1),he.m(d.parentNode,d)):he&&(qe(),H(he,1,1,()=>{he=null}),Ue());const Fe={};q[0]&2&&(Fe.data=m[1]),h.$set(Fe),m[2]?de?(de.p(m,q),q[0]&4&&F(de,1)):(de=yn(m),de.c(),F(de,1),de.m(T.parentNode,T)):de&&(qe(),H(de,1,1,()=>{de=null}),Ue());const O={};q[0]&4&&(O.data=m[2]),E.$set(O),m[3]?_e?(_e.p(m,q),q[0]&8&&F(_e,1)):(_e=bn(m),_e.c(),F(_e,1),_e.m(N.parentNode,N)):_e&&(qe(),H(_e,1,1,()=>{_e=null}),Ue());const Pe={};q[0]&8&&(Pe.data=m[3]),c.$set(Pe);const ze={};q[0]&8&&(ze.data=m[3]),L.$set(ze);const Be={};q[0]&8&&(Be.data=m[3]),z.$set(Be),m[4]?ce?(ce.p(m,q),q[0]&16&&F(ce,1)):(ce=gn(m),ce.c(),F(ce,1),ce.m(se.parentNode,se)):ce&&(qe(),H(ce,1,1,()=>{ce=null}),Ue());const I={};q[0]&16&&(I.data=m[4]),ee.$set(I);const Ne={};q[0]&16&&(Ne.data=m[4]),W.$set(Ne),m[5]?ye?(ye.p(m,q),q[0]&32&&F(ye,1)):(ye=kn(m),ye.c(),F(ye,1),ye.m(re.parentNode,re)):ye&&(qe(),H(ye,1,1,()=>{ye=null}),Ue());const Ge={};q[0]&32&&(Ge.data=m[5]),Ce.$set(Ge)},i(m){Te||(F(ue),F(he),F(h.$$.fragment,m),F(de),F(E.$$.fragment,m),F(_e),F(c.$$.fragment,m),F(L.$$.fragment,m),F(z.$$.fragment,m),F(ce),F(ee.$$.fragment,m),F(W.$$.fragment,m),F(ye),F(Ce.$$.fragment,m),Te=!0)},o(m){H(ue),H(he),H(h.$$.fragment,m),H(de),H(E.$$.fragment,m),H(_e),H(c.$$.fragment,m),H(L.$$.fragment,m),H(z.$$.fragment,m),H(ce),H(ee.$$.fragment,m),H(W.$$.fragment,m),H(ye),H(Ce.$$.fragment,m),Te=!1},d(m){m&&(_(e),_(s),_(r),_(a),_(u),_(d),_(g),_(C),_(f),_(T),_(B),_(A),_(Z),_(J),_(M),_(N),_(U),_(R),_(ie),_(V),_(P),_(se),_(G),_(me),_(ae),_(Y),_(re)),ne.d(m),_(t),_(l),Ee&&Ee.d(m),_(n),ue&&ue.d(m),he&&he.d(m),ge(h,m),de&&de.d(m),ge(E,m),_e&&_e.d(m),ge(c,m),ge(L,m),ge(z,m),ce&&ce.d(m),ge(ee,m),ge(W,m),ye&&ye.d(m),ge(Ce,m)}}}const Re={title:"Household Size"};function Qr(i,e,t){let l,n;xe(i,En,ne=>t(32,l=ne)),xe(i,Hl,ne=>t(38,n=ne));let{data:s}=e,{data:r={},customFormattingSettings:o,__db:a,inputs:u}=s;hl(Hl,n="6666cd76f96956469e7be39d750cc7d9",n);let d=os(_l(u));Gn(d.subscribe(ne=>u=ne)),ml(fs,{getCustomFormats:()=>o.customFormats||[]});const h=(ne,Ee)=>ds(a.query,ne,{query_name:Ee});as(h),l.params,jn(()=>!0);let g={initialData:void 0,initialError:void 0},C=it`select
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
order by report_day`;r.household_size_totals_data&&(r.household_size_totals_data instanceof Error?g.initialError=r.household_size_totals_data:g.initialData=r.household_size_totals_data,r.household_size_totals_columns&&(g.knownColumns=r.household_size_totals_columns));let f,T=!1;const E=mt.createReactive({callback:ne=>{t(0,f=ne)},execFn:h},{id:"household_size_totals",...g});E(S,{noResolve:C,...g}),globalThis[Symbol.for("household_size_totals")]={get value(){return f}};let B={initialData:void 0,initialError:void 0},A=it`with weekend_totals as (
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
order by weekend_start, day_name`;r.household_size_weekend_comparison_data&&(r.household_size_weekend_comparison_data instanceof Error?B.initialError=r.household_size_weekend_comparison_data:B.initialData=r.household_size_weekend_comparison_data,r.household_size_weekend_comparison_columns&&(B.knownColumns=r.household_size_weekend_comparison_columns));let Z,J=!1;const j=mt.createReactive({callback:ne=>{t(1,Z=ne)},execFn:h},{id:"household_size_weekend_comparison",...B});j(p,{noResolve:A,...B}),globalThis[Symbol.for("household_size_weekend_comparison")]={get value(){return Z}};let M={initialData:void 0,initialError:void 0},N=it`select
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
order by report_day`;r.estimated_individuals_over_time_data&&(r.estimated_individuals_over_time_data instanceof Error?M.initialError=r.estimated_individuals_over_time_data:M.initialData=r.estimated_individuals_over_time_data,r.estimated_individuals_over_time_columns&&(M.knownColumns=r.estimated_individuals_over_time_columns));let U,L=!1;const R=mt.createReactive({callback:ne=>{t(2,U=ne)},execFn:h},{id:"estimated_individuals_over_time",...M});R(c,{noResolve:N,...M}),globalThis[Symbol.for("estimated_individuals_over_time")]={get value(){return U}};let z={initialData:void 0,initialError:void 0},ie=it`with bucketed as (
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
order by b.report_day, b.household_bucket`;r.household_mix_over_time_data&&(r.household_mix_over_time_data instanceof Error?z.initialError=r.household_mix_over_time_data:z.initialData=r.household_mix_over_time_data,r.household_mix_over_time_columns&&(z.knownColumns=r.household_mix_over_time_columns));let oe,P=!1;const se=mt.createReactive({callback:ne=>{t(3,oe=ne)},execFn:h},{id:"household_mix_over_time",...z});se(V,{noResolve:ie,...z}),globalThis[Symbol.for("household_mix_over_time")]={get value(){return oe}};let ee={initialData:void 0,initialError:void 0},G=it`select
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
order by report_day`;r.large_households_over_time_data&&(r.large_households_over_time_data instanceof Error?ee.initialError=r.large_households_over_time_data:ee.initialData=r.large_households_over_time_data,r.large_households_over_time_columns&&(ee.knownColumns=r.large_households_over_time_columns));let me,ae=!1;const Ae=mt.createReactive({callback:ne=>{t(4,me=ne)},execFn:h},{id:"large_households_over_time",...ee});Ae(W,{noResolve:G,...ee}),globalThis[Symbol.for("large_households_over_time")]={get value(){return me}};let Y={initialData:void 0,initialError:void 0},re=it`with totals as (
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
order by case when s.day = 'Saturday' then 1 else 2 end`;r.day_statistics_data&&(r.day_statistics_data instanceof Error?Y.initialError=r.day_statistics_data:Y.initialData=r.day_statistics_data,r.day_statistics_columns&&(Y.knownColumns=r.day_statistics_columns));let Te,fe=!1;const Oe=mt.createReactive({callback:ne=>{t(5,Te=ne)},execFn:h},{id:"day_statistics",...Y});return Oe(Ce,{noResolve:re,...Y}),globalThis[Symbol.for("day_statistics")]={get value(){return Te}},i.$$set=ne=>{"data"in ne&&t(6,s=ne.data)},i.$$.update=()=>{i.$$.dirty[0]&64&&t(7,{data:r={},customFormattingSettings:o,__db:a}=s,r),i.$$.dirty[0]&128&&us.set(Object.keys(r).length>0),i.$$.dirty[1]&2&&l.params,i.$$.dirty[0]&3840&&(C||!T?C||(E(S,{noResolve:C,...g}),t(11,T=!0)):E(S,{noResolve:C})),i.$$.dirty[0]&61440&&(A||!J?A||(j(p,{noResolve:A,...B}),t(15,J=!0)):j(p,{noResolve:A})),i.$$.dirty[0]&983040&&(N||!L?N||(R(c,{noResolve:N,...M}),t(19,L=!0)):R(c,{noResolve:N})),i.$$.dirty[0]&15728640&&(ie||!P?ie||(se(V,{noResolve:ie,...z}),t(23,P=!0)):se(V,{noResolve:ie})),i.$$.dirty[0]&251658240&&(G||!ae?G||(Ae(W,{noResolve:G,...ee}),t(27,ae=!0)):Ae(W,{noResolve:G})),i.$$.dirty[0]&1879048192|i.$$.dirty[1]&1&&(re||!fe?re||(Oe(Ce,{noResolve:re,...Y}),t(31,fe=!0)):Oe(Ce,{noResolve:re}))},t(9,C=it`select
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
order by report_day`),t(29,re=it`with totals as (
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
order by case when s.day = 'Saturday' then 1 else 2 end`),[f,Z,U,oe,me,Te,s,r,g,C,S,T,B,A,p,J,M,N,c,L,z,ie,V,P,ee,G,W,ae,Y,re,Ce,fe,l]}class to extends Xe{constructor(e){super(),Ke(this,e,Qr,Kr,Ye,{data:6},null,[-1,-1])}}export{to as component};
