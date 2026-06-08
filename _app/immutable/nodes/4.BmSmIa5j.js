import{s as Xe,v as be,d as _,b as k,i as O,e as K,h as V,j as le,a7 as pt,m as Y,a8 as xt,C as st,a9 as Mi,p as Mt,l as Ye,N as U,k as J,n as p,w as He,aa as dl,x as Me,y as Re,z as bi,ab as Nl,ac as Fn,r as Ge,ad as Pn,ae as zn,q as nt,t as $e,J as kt,af as hl,D as Bn,ag as qn,a1 as hi,A as Rt,E as Nt,a2 as Fl,ah as Un,a3 as ci,a4 as cl,I as vn,a0 as ml,c as Ni,u as Fi,g as Pi,a as zi,ai as wn,aj as Hn,ak as Gn,B as jn}from"../chunks/scheduler.DyOoecxJ.js";import{S as Ke,i as Qe,d as ke,t as v,f as Ct,j as bl,a as N,m as we,b as Se,e as Ce,g as Ue,c as ve,k as Wn}from"../chunks/index.DRJ8jfE2.js";import{g as _t,h as wt,Y as gl,e as Tt,Z as Sn,_ as Ri,$ as Vn,a0 as pe,P as Pl,a1 as zl,a2 as Yn,a3 as mi,a4 as Xn,a5 as Kn,a6 as kl,a7 as wl,a8 as Cn,a9 as Qn,f as Zn,aa as Jn,ab as It,ac as pn,ad as xn,ae as ul,af as Bl,ag as ql,V as Oe,ah as Ul,ai as $n,aj as dt,ak as St,al as Di,am as es,an as Sl,ao as Cl,ap as Tn,aq as ts,ar as mt,O as is,S as ls,as as ns,at as ss,D as rs,au as os,av as as,aw as us,ax as vl,ay as Hl,az as fs}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.PZBIA7Ae.js";import{w as _l}from"../chunks/entry.FDMSEQNx.js";import{h as lt,p as ds}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as En}from"../chunks/stores.Ghuz3_57.js";function Gl(i){return t=>t.map(l=>{var n;const s={},r=Object.keys(l);for(const o of r){const a=(n=i[o])!=null?n:o;s[a]=l[o]}return s})}function hs(i,e){if(i.length===0||e.length===0)return{};const t=Object.keys(i[0]),l=Object.keys(e[0]),n={};for(const s of t)l.includes(s)&&(n[s]=s);return n}function cs(i,e,t){for(const l in t){const n=t[l];if(i[n]!==e[l])return!1}return!0}function ms(i,e){return l=>{if(!i.length)return l;const n=hs(l,i),s=Object.keys(i[0]);return l.flatMap(o=>{const a=i.filter(h=>cs(o,h,n));if(a.length)return a.map(h=>({...o,...h}));const f=Object.fromEntries(s.filter(h=>o[h]==null).map(h=>[h,void 0]));return{...o,...f}})}}function jl(i){return t=>{const l=t.map(n=>({...n}));for(const n in i){const s=i[n],r=typeof s=="function"?s(l):s,o=r!=null&&r[Symbol.iterator]&&typeof r!="string"?r:t.map(()=>r);let a=-1;for(const f of l)f[n]=o[++a]}return l}}function _s(i){return t=>{const l=bs(i),n=[];for(const s in l){const r=l[s];let o;typeof r=="function"?o=r(t):Array.isArray(r)?o=r:o=Array.from(new Set(t.map(a=>a[s]))),n.push(o.map(a=>({[s]:a})))}return ys(n)}}function ys(i){function e(l,n,s){if(!s.length&&n!=null){l.push(n);return}const r=s[0],o=s.slice(1);for(const a of r)e(l,{...n,...a},o)}const t=[];return e(t,null,i),t}function bs(i){if(Array.isArray(i)){const e={};for(const t of i)e[t]=t;return e}else if(typeof i=="object")return i;return{[i]:i}}function An(i){return t=>{const l=[];for(const n of t){const s={...n};for(const r in i)s[r]==null&&(s[r]=i[r]);l.push(s)}return l}}function Wl(i,e){return l=>{const n=_s(i)(l),s=ms(l)(n);return e?An(e)(s):s}}function Vl(i,e,t){return i==null||e==null?void 0:e===0&&i===0?0:!t&&e===0?void 0:i/e}function Yl(i,e,t){const l=typeof i=="function"?i:o=>o[i],n=o=>o[e],{predicate:s,allowDivideByZero:r}={};return s==null?(o,a,f)=>{const h=n(o),c=l(o,a,f);return Vl(c,h,r)}:(o,a,f)=>{if(!s(o,a,f))return;const h=n(o),c=l(o,a,f);return Vl(c,h,r)}}function gs(i){let e,t,l;return{c(){e=Y("span"),t=xt("svg"),l=xt("path"),this.h()},l(n){e=V(n,"SPAN",{"aria-expanded":!0,class:!0});var s=le(e);t=pt(s,"svg",{viewBox:!0,width:!0,height:!0,class:!0});var r=le(t);l=pt(r,"path",{fill:!0,"fill-rule":!0,d:!0}),le(l).forEach(_),r.forEach(_),s.forEach(_),this.h()},h(){k(l,"fill",i[3]),k(l,"fill-rule","evenodd"),k(l,"d","M6.22 3.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 010-1.06z"),k(t,"viewBox","0 0 16 16"),k(t,"width",i[1]),k(t,"height",i[1]),k(t,"class","svelte-c6mrxw"),k(e,"aria-expanded",i[0]),k(e,"class","svelte-c6mrxw")},m(n,s){O(n,e,s),K(e,t),K(t,l)},p(n,[s]){s&8&&k(l,"fill",n[3]),s&2&&k(t,"width",n[1]),s&2&&k(t,"height",n[1]),s&1&&k(e,"aria-expanded",n[0])},i:be,o:be,d(n){n&&_(e)}}}function ks(i,e,t){let l,n,s=be,r=()=>(s(),s=st(l,c=>t(3,n=c)),l);i.$$.on_destroy.push(()=>s());const{resolveColor:o}=_t();let{toggled:a=!1}=e,{color:f="base-content"}=e,{size:h=10}=e;return i.$$set=c=>{"toggled"in c&&t(0,a=c.toggled),"color"in c&&t(4,f=c.color),"size"in c&&t(1,h=c.size)},i.$$.update=()=>{i.$$.dirty&16&&r(t(2,l=o(f)))},[a,h,l,n,f]}class Ln extends Ke{constructor(e){super(),Qe(this,e,ks,gs,Xe,{toggled:0,color:4,size:1})}}function Xl(i,e,t){const l=i.slice();return l[12]=e[t],l[14]=t,l}function Kl(i,e,t){const l=i.slice();return l[15]=e[t],l[17]=t,l}function Ql(i,e,t){const l=i.slice();return l[15]=e[t],l}function Zl(i,e,t){const l=i.slice();return l[15]=e[t],l}function Jl(i){let e,t=i[15].id+"",l,n,s,r;return{c(){e=Y("th"),l=Re(t),this.h()},l(o){e=V(o,"TH",{class:!0,style:!0,evidencetype:!0,evidencetypefidelity:!0});var a=le(e);l=Me(a,t),a.forEach(_),this.h()},h(){var o,a;k(e,"class",n=dl(i[15].type)+" svelte-nkkkq7"),U(e,"width",i[6]+"%"),k(e,"evidencetype",s=((o=i[15].evidenceColumnType)==null?void 0:o.evidenceType)||"unavailable"),k(e,"evidencetypefidelity",r=((a=i[15].evidenceColumnType)==null?void 0:a.typeFidelity)||"unavailable")},m(o,a){O(o,e,a),K(e,l)},p(o,a){var f,h;a&8&&t!==(t=o[15].id+"")&&He(l,t),a&8&&n!==(n=dl(o[15].type)+" svelte-nkkkq7")&&k(e,"class",n),a&64&&U(e,"width",o[6]+"%"),a&8&&s!==(s=((f=o[15].evidenceColumnType)==null?void 0:f.evidenceType)||"unavailable")&&k(e,"evidencetype",s),a&8&&r!==(r=((h=o[15].evidenceColumnType)==null?void 0:h.typeFidelity)||"unavailable")&&k(e,"evidencetypefidelity",r)},d(o){o&&_(e)}}}function pl(i){let e,t=i[15].type+"",l,n,s,r;return{c(){e=Y("th"),l=Re(t),this.h()},l(o){e=V(o,"TH",{class:!0,style:!0,evidencetype:!0,evidencetypefidelity:!0});var a=le(e);l=Me(a,t),a.forEach(_),this.h()},h(){var o,a;k(e,"class",n=i[15].type+" type-indicator svelte-nkkkq7"),U(e,"width",i[6]+"%"),k(e,"evidencetype",s=((o=i[15].evidenceColumnType)==null?void 0:o.evidenceType)||"unavailable"),k(e,"evidencetypefidelity",r=((a=i[15].evidenceColumnType)==null?void 0:a.typeFidelity)||"unavailable")},m(o,a){O(o,e,a),K(e,l)},p(o,a){var f,h;a&8&&t!==(t=o[15].type+"")&&He(l,t),a&8&&n!==(n=o[15].type+" type-indicator svelte-nkkkq7")&&k(e,"class",n),a&64&&U(e,"width",o[6]+"%"),a&8&&s!==(s=((f=o[15].evidenceColumnType)==null?void 0:f.evidenceType)||"unavailable")&&k(e,"evidencetype",s),a&8&&r!==(r=((h=o[15].evidenceColumnType)==null?void 0:h.typeFidelity)||"unavailable")&&k(e,"evidencetypefidelity",r)},d(o){o&&_(e)}}}function ws(i){let e=(i[2]+i[14]+1).toLocaleString()+"",t;return{c(){t=Re(e)},l(l){t=Me(l,e)},m(l,n){O(l,t,n)},p(l,n){n&4&&e!==(e=(l[2]+l[14]+1).toLocaleString()+"")&&He(t,e)},d(l){l&&_(t)}}}function Ss(i){let e=(i[2]+i[14]+1).toLocaleString()+"",t;return{c(){t=Re(e)},l(l){t=Me(l,e)},m(l,n){O(l,t,n)},p(l,n){n&4&&e!==(e=(l[2]+l[14]+1).toLocaleString()+"")&&He(t,e)},d(l){l&&_(t)}}}function Cs(i){let e,t=(i[12][i[15].id]||"Ø")+"",l;return{c(){e=Y("td"),l=Re(t),this.h()},l(n){e=V(n,"TD",{class:!0,style:!0});var s=le(e);l=Me(s,t),s.forEach(_),this.h()},h(){k(e,"class","other svelte-nkkkq7"),U(e,"width",i[6]+"%")},m(n,s){O(n,e,s),K(e,l)},p(n,s){s&40&&t!==(t=(n[12][n[15].id]||"Ø")+"")&&He(l,t),s&64&&U(e,"width",n[6]+"%")},d(n){n&&_(e)}}}function Ts(i){let e,t,l=(i[12][i[15].id]??"Ø")+"",n,s;return{c(){e=Y("td"),t=Y("div"),n=Re(l),this.h()},l(r){e=V(r,"TD",{class:!0,style:!0,title:!0});var o=le(e);t=V(o,"DIV",{class:!0});var a=le(t);n=Me(a,l),a.forEach(_),o.forEach(_),this.h()},h(){k(t,"class","svelte-nkkkq7"),k(e,"class","boolean svelte-nkkkq7"),U(e,"width",i[6]+"%"),k(e,"title",s=i[12][i[15].id])},m(r,o){O(r,e,o),K(e,t),K(t,n)},p(r,o){o&40&&l!==(l=(r[12][r[15].id]??"Ø")+"")&&He(n,l),o&64&&U(e,"width",r[6]+"%"),o&40&&s!==(s=r[12][r[15].id])&&k(e,"title",s)},d(r){r&&_(e)}}}function Es(i){let e,t,l=(i[12][i[15].id]||"Ø")+"",n,s;return{c(){e=Y("td"),t=Y("div"),n=Re(l),this.h()},l(r){e=V(r,"TD",{class:!0,style:!0,title:!0});var o=le(e);t=V(o,"DIV",{class:!0});var a=le(t);n=Me(a,l),a.forEach(_),o.forEach(_),this.h()},h(){k(t,"class","svelte-nkkkq7"),k(e,"class","string svelte-nkkkq7"),U(e,"width",i[6]+"%"),k(e,"title",s=i[12][i[15].id])},m(r,o){O(r,e,o),K(e,t),K(t,n)},p(r,o){o&40&&l!==(l=(r[12][r[15].id]||"Ø")+"")&&He(n,l),o&64&&U(e,"width",r[6]+"%"),o&40&&s!==(s=r[12][r[15].id])&&k(e,"title",s)},d(r){r&&_(e)}}}function As(i){let e,t,l=pe(i[12][i[15].id],i[3][i[17]].format,i[3][i[17]].columnUnitSummary)+"",n,s;return{c(){e=Y("td"),t=Y("div"),n=Re(l),this.h()},l(r){e=V(r,"TD",{class:!0,style:!0,title:!0});var o=le(e);t=V(o,"DIV",{class:!0});var a=le(t);n=Me(a,l),a.forEach(_),o.forEach(_),this.h()},h(){k(t,"class","svelte-nkkkq7"),k(e,"class","string svelte-nkkkq7"),U(e,"width",i[6]+"%"),k(e,"title",s=pe(i[12][i[15].id],i[3][i[17]].format,i[3][i[17]].columnUnitSummary))},m(r,o){O(r,e,o),K(e,t),K(t,n)},p(r,o){o&40&&l!==(l=pe(r[12][r[15].id],r[3][r[17]].format,r[3][r[17]].columnUnitSummary)+"")&&He(n,l),o&64&&U(e,"width",r[6]+"%"),o&40&&s!==(s=pe(r[12][r[15].id],r[3][r[17]].format,r[3][r[17]].columnUnitSummary))&&k(e,"title",s)},d(r){r&&_(e)}}}function Ls(i){let e,t=pe(i[12][i[15].id],i[3][i[17]].format,i[3][i[17]].columnUnitSummary)+"",l;return{c(){e=Y("td"),l=Re(t),this.h()},l(n){e=V(n,"TD",{class:!0,style:!0});var s=le(e);l=Me(s,t),s.forEach(_),this.h()},h(){k(e,"class","number svelte-nkkkq7"),U(e,"width",i[6]+"%")},m(n,s){O(n,e,s),K(e,l)},p(n,s){s&40&&t!==(t=pe(n[12][n[15].id],n[3][n[17]].format,n[3][n[17]].columnUnitSummary)+"")&&He(l,t),s&64&&U(e,"width",n[6]+"%")},d(n){n&&_(e)}}}function Os(i){let e,t="Ø",l,n;return{c(){e=Y("td"),l=Re(t),this.h()},l(s){e=V(s,"TD",{class:!0,style:!0});var r=le(e);l=Me(r,t),r.forEach(_),this.h()},h(){k(e,"class",n="null "+i[3][i[17]].type+" svelte-nkkkq7"),U(e,"width",i[6]+"%")},m(s,r){O(s,e,r),K(e,l)},p(s,r){r&8&&n!==(n="null "+s[3][s[17]].type+" svelte-nkkkq7")&&k(e,"class",n),r&64&&U(e,"width",s[6]+"%")},d(s){s&&_(e)}}}function xl(i){let e;function t(s,r){return s[12][s[15].id]==null?Os:s[3][s[17]].type==="number"?Ls:s[3][s[17]].type==="date"?As:s[3][s[17]].type==="string"?Es:s[3][s[17]].type==="boolean"?Ts:Cs}let l=t(i),n=l(i);return{c(){n.c(),e=Ge()},l(s){n.l(s),e=Ge()},m(s,r){n.m(s,r),O(s,e,r)},p(s,r){l===(l=t(s))&&n?n.p(s,r):(n.d(1),n=l(s),n&&(n.c(),n.m(e.parentNode,e)))},d(s){s&&_(e),n.d(s)}}}function $l(i){let e,t,l,n;function s(h,c){return h[14]===0?Ss:ws}let o=s(i)(i),a=wt(i[3]),f=[];for(let h=0;h<a.length;h+=1)f[h]=xl(Kl(i,a,h));return{c(){e=Y("tr"),t=Y("td"),o.c(),l=p();for(let h=0;h<f.length;h+=1)f[h].c();n=p(),this.h()},l(h){e=V(h,"TR",{});var c=le(e);t=V(c,"TD",{class:!0,style:!0});var g=le(t);o.l(g),g.forEach(_),l=J(c);for(let C=0;C<f.length;C+=1)f[C].l(c);n=J(c),c.forEach(_),this.h()},h(){k(t,"class","index svelte-nkkkq7"),U(t,"width","10%")},m(h,c){O(h,e,c),K(e,t),o.m(t,null),K(e,l);for(let g=0;g<f.length;g+=1)f[g]&&f[g].m(e,null);K(e,n)},p(h,c){if(o.p(h,c),c&104){a=wt(h[3]);let g;for(g=0;g<a.length;g+=1){const C=Kl(h,a,g);f[g]?f[g].p(C,c):(f[g]=xl(C),f[g].c(),f[g].m(e,n))}for(;g<f.length;g+=1)f[g].d(1);f.length=a.length}},d(h){h&&_(e),o.d(),Mi(f,h)}}}function en(i){let e,t,l,n,s=(i[2]+Dt).toLocaleString()+"",r,o,a=(i[4]+Dt).toLocaleString()+"",f,h,c;return{c(){e=Y("div"),t=Y("input"),l=p(),n=Y("span"),r=Re(s),o=Re(" of "),f=Re(a),this.h()},l(g){e=V(g,"DIV",{class:!0});var C=le(e);t=V(C,"INPUT",{type:!0,max:!0,step:!0,class:!0}),l=J(C),n=V(C,"SPAN",{class:!0});var S=le(n);r=Me(S,s),o=Me(S," of "),f=Me(S,a),S.forEach(_),C.forEach(_),this.h()},h(){k(t,"type","range"),k(t,"max",i[4]),k(t,"step","1"),k(t,"class","slider svelte-nkkkq7"),k(n,"class","svelte-nkkkq7"),k(e,"class","pagination svelte-nkkkq7")},m(g,C){O(g,e,C),K(e,t),Nl(t,i[2]),K(e,l),K(e,n),K(n,r),K(n,o),K(n,f),h||(c=[Ye(t,"change",i[9]),Ye(t,"input",i[9]),Ye(t,"input",i[7])],h=!0)},p(g,C){C&16&&k(t,"max",g[4]),C&4&&Nl(t,g[2]),C&4&&s!==(s=(g[2]+Dt).toLocaleString()+"")&&He(r,s),C&16&&a!==(a=(g[4]+Dt).toLocaleString()+"")&&He(f,a)},d(g){g&&_(e),h=!1,bi(c)}}}function Is(i){let e,t,l,n,s,r,o,a,f,h,c,g,C,S,d,T,E,B,A,x,Q,Z,G,D,R,m,q=wt(i[3]),L=[];for(let F=0;F<q.length;F+=1)L[F]=Jl(Zl(i,q,F));let M=wt(i[3]),P=[];for(let F=0;F<M.length;F+=1)P[F]=pl(Ql(i,M,F));let ee=wt(i[5]),X=[];for(let F=0;F<ee.length;F+=1)X[F]=$l(Xl(i,ee,F));let ie=i[4]>0&&en(i);return Z=new gl({props:{class:"download-button",data:i[1],queryID:i[0],display:!0}}),{c(){e=Y("div"),t=Y("div"),l=Y("table"),n=Y("thead"),s=Y("tr"),r=Y("th"),o=p();for(let F=0;F<L.length;F+=1)L[F].c();a=p(),f=Y("tr"),h=p(),c=Y("tr"),g=Y("th"),C=p();for(let F=0;F<P.length;F+=1)P[F].c();S=p(),d=Y("tr"),T=p(),E=Y("tbody");for(let F=0;F<X.length;F+=1)X[F].c();A=p(),ie&&ie.c(),x=p(),Q=Y("div"),Ce(Z.$$.fragment),this.h()},l(F){e=V(F,"DIV",{class:!0});var te=le(e);t=V(te,"DIV",{class:!0});var se=le(t);l=V(se,"TABLE",{class:!0});var H=le(l);n=V(H,"THEAD",{});var W=le(n);s=V(W,"TR",{});var ae=le(s);r=V(ae,"TH",{class:!0,style:!0}),le(r).forEach(_),o=J(ae);for(let ne=0;ne<L.length;ne+=1)L[ne].l(ae);a=J(ae),ae.forEach(_),f=V(W,"TR",{}),le(f).forEach(_),h=J(W),c=V(W,"TR",{class:!0});var fe=le(c);g=V(fe,"TH",{class:!0,style:!0}),le(g).forEach(_),C=J(fe);for(let ne=0;ne<P.length;ne+=1)P[ne].l(fe);S=J(fe),fe.forEach(_),d=V(W,"TR",{}),le(d).forEach(_),W.forEach(_),T=J(H),E=V(H,"TBODY",{});var ge=le(E);for(let ne=0;ne<X.length;ne+=1)X[ne].l(ge);ge.forEach(_),H.forEach(_),se.forEach(_),A=J(te),ie&&ie.l(te),x=J(te),Q=V(te,"DIV",{class:!0});var j=le(Q);Se(Z.$$.fragment,j),j.forEach(_),te.forEach(_),this.h()},h(){k(r,"class","index svelte-nkkkq7"),U(r,"width","10%"),k(g,"class","index type-indicator svelte-nkkkq7"),U(g,"width","10%"),k(c,"class","type-indicator svelte-nkkkq7"),k(l,"class","svelte-nkkkq7"),k(t,"class","scrollbox pretty-scrollbar svelte-nkkkq7"),k(Q,"class","footer svelte-nkkkq7"),k(e,"class","results-pane py-1 svelte-nkkkq7")},m(F,te){O(F,e,te),K(e,t),K(t,l),K(l,n),K(n,s),K(s,r),K(s,o);for(let se=0;se<L.length;se+=1)L[se]&&L[se].m(s,null);K(s,a),K(n,f),K(n,h),K(n,c),K(c,g),K(c,C);for(let se=0;se<P.length;se+=1)P[se]&&P[se].m(c,null);K(c,S),K(n,d),K(l,T),K(l,E);for(let se=0;se<X.length;se+=1)X[se]&&X[se].m(E,null);K(e,A),ie&&ie.m(e,null),K(e,x),K(e,Q),we(Z,Q,null),D=!0,R||(m=Ye(E,"wheel",i[8]),R=!0)},p(F,[te]){if(te&72){q=wt(F[3]);let H;for(H=0;H<q.length;H+=1){const W=Zl(F,q,H);L[H]?L[H].p(W,te):(L[H]=Jl(W),L[H].c(),L[H].m(s,a))}for(;H<L.length;H+=1)L[H].d(1);L.length=q.length}if(te&72){M=wt(F[3]);let H;for(H=0;H<M.length;H+=1){const W=Ql(F,M,H);P[H]?P[H].p(W,te):(P[H]=pl(W),P[H].c(),P[H].m(c,S))}for(;H<P.length;H+=1)P[H].d(1);P.length=M.length}if(te&108){ee=wt(F[5]);let H;for(H=0;H<ee.length;H+=1){const W=Xl(F,ee,H);X[H]?X[H].p(W,te):(X[H]=$l(W),X[H].c(),X[H].m(E,null))}for(;H<X.length;H+=1)X[H].d(1);X.length=ee.length}F[4]>0?ie?ie.p(F,te):(ie=en(F),ie.c(),ie.m(e,x)):ie&&(ie.d(1),ie=null);const se={};te&2&&(se.data=F[1]),te&1&&(se.queryID=F[0]),Z.$set(se)},i(F){D||(F&&(B||Mt(()=>{B=bl(l,Sn,{}),B.start()})),N(Z.$$.fragment,F),F&&Mt(()=>{D&&(G||(G=Ct(e,Tt,{},!0)),G.run(1))}),D=!0)},o(F){v(Z.$$.fragment,F),F&&(G||(G=Ct(e,Tt,{},!1)),G.run(0)),D=!1},d(F){F&&_(e),Mi(L,F),Mi(P,F),Mi(X,F),ie&&ie.d(),ke(Z),F&&G&&G.end(),R=!1,m()}}}let Dt=5;function Ds(i,e,t){let l,n,s,r,{queryID:o}=e,{data:a}=e,f=0,h;function c(){h=a.slice(f,f+Dt),t(5,r=h)}const g=Vn(d=>{t(2,f=Math.min(Math.max(0,f+Math.floor(d.deltaY/Math.abs(d.deltaY))),s)),c()},60);function C(d){if(Math.abs(d.deltaX)>=Math.abs(d.deltaY))return;const T=d.deltaY<0&&f===0,E=d.deltaY>0&&f===s;T||E||(d.preventDefault(),g(d))}function S(){f=Fn(this.value),t(2,f)}return i.$$set=d=>{"queryID"in d&&t(0,o=d.queryID),"data"in d&&t(1,a=d.data)},i.$$.update=()=>{i.$$.dirty&2&&t(3,l=Ri(a,"array")),i.$$.dirty&8&&t(6,n=90/(l.length+1)),i.$$.dirty&2&&t(4,s=Math.max(a.length-Dt,0)),i.$$.dirty&6&&t(5,r=a.slice(f,f+Dt))},[o,a,f,l,s,r,n,c,C,S]}class Ms extends Ke{constructor(e){super(),Qe(this,e,Ds,Is,Xe,{queryID:0,data:1})}}const tn={comment:{pattern:/(^|[^\\])(?:\/\*[\s\S]*?\*\/|(?:--|\/\/|#).*)/,lookbehind:!0},variable:[{pattern:/@(["'`])(?:\\[\s\S]|(?!\1)[^\\])+\1/,greedy:!0},/@[\w.$]+/],string:{pattern:/(^|[^@\\])("|')(?:\\[\s\S]|(?!\2)[^\\]|\2\2)*\2/,greedy:!0,lookbehind:!0},identifier:{pattern:/(^|[^@\\])`(?:\\[\s\S]|[^`\\]|``)*`/,greedy:!0,lookbehind:!0,inside:{punctuation:/^`|`$/}},function:/\b(?:AVG|COUNT|FIRST|FORMAT|LAST|LCASE|LEN|MAX|MID|MIN|MOD|NOW|ROUND|SUM|UCASE)(?=\s*\()/i,keyword:/\b(?:ACTION|ADD|AFTER|ALGORITHM|ALL|ALTER|ANALYZE|ANY|APPLY|AS|ASC|AUTHORIZATION|AUTO_INCREMENT|BACKUP|BDB|BEGIN|BERKELEYDB|BIGINT|BINARY|BIT|BLOB|BOOL|BOOLEAN|BREAK|BROWSE|BTREE|BULK|BY|CALL|CASCADED?|CASE|CHAIN|CHAR(?:ACTER|SET)?|CHECK(?:POINT)?|CLOSE|CLUSTERED|COALESCE|COLLATE|COLUMNS?|COMMENT|COMMIT(?:TED)?|COMPUTE|CONNECT|CONSISTENT|CONSTRAINT|CONTAINS(?:TABLE)?|CONTINUE|CONVERT|CREATE|CROSS|CURRENT(?:_DATE|_TIME|_TIMESTAMP|_USER)?|CURSOR|CYCLE|DATA(?:BASES?)?|DATE(?:TIME)?|DAY|DBCC|DEALLOCATE|DEC|DECIMAL|DECLARE|DEFAULT|DEFINER|DELAYED|DELETE|DELIMITERS?|DENY|DESC|DESCRIBE|DETERMINISTIC|DISABLE|DISCARD|DISK|DISTINCT|DISTINCTROW|DISTRIBUTED|DO|DOUBLE|DROP|DUMMY|DUMP(?:FILE)?|DUPLICATE|ELSE(?:IF)?|ENABLE|ENCLOSED|END|ENGINE|ENUM|ERRLVL|ERRORS|ESCAPED?|EXCEPT|EXEC(?:UTE)?|EXISTS|EXIT|EXPLAIN|EXTENDED|FETCH|FIELDS|FILE|FILLFACTOR|FIRST|FIXED|FLOAT|FOLLOWING|FOR(?: EACH ROW)?|FORCE|FOREIGN|FREETEXT(?:TABLE)?|FROM|FULL|FUNCTION|GEOMETRY(?:COLLECTION)?|GLOBAL|GOTO|GRANT|GROUP|HANDLER|HASH|HAVING|HOLDLOCK|HOUR|IDENTITY(?:COL|_INSERT)?|IF|IGNORE|IMPORT|INDEX|INFILE|INNER|INNODB|INOUT|INSERT|INT|INTEGER|INTERSECT|INTERVAL|INTO|INVOKER|ISOLATION|ITERATE|JOIN|KEYS?|KILL|LANGUAGE|LAST|LEAVE|LEFT|LEVEL|LIMIT|LINENO|LINES|LINESTRING|LOAD|LOCAL|LOCK|LONG(?:BLOB|TEXT)|LOOP|MATCH(?:ED)?|MEDIUM(?:BLOB|INT|TEXT)|MERGE|MIDDLEINT|MINUTE|MODE|MODIFIES|MODIFY|MONTH|MULTI(?:LINESTRING|POINT|POLYGON)|NATIONAL|NATURAL|NCHAR|NEXT|NO|NONCLUSTERED|NULLIF|NUMERIC|OFF?|OFFSETS?|ON|OPEN(?:DATASOURCE|QUERY|ROWSET)?|OPTIMIZE|OPTION(?:ALLY)?|ORDER|OUT(?:ER|FILE)?|OVER|PARTIAL|PARTITION|PERCENT|PIVOT|PLAN|POINT|POLYGON|PRECEDING|PRECISION|PREPARE|PREV|PRIMARY|PRINT|PRIVILEGES|PROC(?:EDURE)?|PUBLIC|PURGE|QUICK|RAISERROR|READS?|REAL|RECONFIGURE|REFERENCES|RELEASE|RENAME|REPEAT(?:ABLE)?|REPLACE|REPLICATION|REQUIRE|RESIGNAL|RESTORE|RESTRICT|RETURN(?:ING|S)?|REVOKE|RIGHT|ROLLBACK|ROUTINE|ROW(?:COUNT|GUIDCOL|S)?|RTREE|RULE|SAVE(?:POINT)?|SCHEMA|SECOND|SELECT|SERIAL(?:IZABLE)?|SESSION(?:_USER)?|SET(?:USER)?|SHARE|SHOW|SHUTDOWN|SIMPLE|SMALLINT|SNAPSHOT|SOME|SONAME|SQL|START(?:ING)?|STATISTICS|STATUS|STRIPED|SYSTEM_USER|TABLES?|TABLESPACE|TEMP(?:ORARY|TABLE)?|TERMINATED|TEXT(?:SIZE)?|THEN|TIME(?:STAMP)?|TINY(?:BLOB|INT|TEXT)|TOP?|TRAN(?:SACTIONS?)?|TRIGGER|TRUNCATE|TSEQUAL|TYPES?|UNBOUNDED|UNCOMMITTED|UNDEFINED|UNION|UNIQUE|UNLOCK|UNPIVOT|UNSIGNED|UPDATE(?:TEXT)?|USAGE|USE|USER|USING|VALUES?|VAR(?:BINARY|CHAR|CHARACTER|YING)|VIEW|WAITFOR|WARNINGS|WHEN|WHERE|WHILE|WITH(?: ROLLUP|IN)?|WORK|WRITE(?:TEXT)?|YEAR)\b/i,boolean:/\b(?:FALSE|NULL|TRUE)\b/i,number:/\b0x[\da-f]+\b|\b\d+(?:\.\d*)?|\B\.\d+\b/i,operator:/[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|\b(?:AND|BETWEEN|DIV|ILIKE|IN|IS|LIKE|NOT|OR|REGEXP|RLIKE|SOUNDS LIKE|XOR)\b/i,punctuation:/[;[\]()`,.]/};function Rs(i){let e,t,l,n,s=Pl.highlight(i[0],tn)+"",r;return{c(){e=Y("pre"),t=Re("  "),l=Y("code"),n=new zn(!1),r=Re(`
`),this.h()},l(o){e=V(o,"PRE",{class:!0});var a=le(e);t=Me(a,"  "),l=V(a,"CODE",{class:!0});var f=le(l);n=Pn(f,!1),f.forEach(_),r=Me(a,`
`),a.forEach(_),this.h()},h(){n.a=null,k(l,"class","language-sql svelte-1v2cb81"),k(e,"class","text-xs max-h-56 overflow-auto pretty-scrollbar")},m(o,a){O(o,e,a),K(e,t),K(e,l),n.m(s,l),K(e,r)},p(o,[a]){a&1&&s!==(s=Pl.highlight(o[0],tn)+"")&&n.p(s)},i:be,o:be,d(o){o&&_(e)}}}function Ns(i,e,t){let{code:l=""}=e;return i.$$set=n=>{"code"in n&&t(0,l=n.code)},[l]}class On extends Ke{constructor(e){super(),Qe(this,e,Ns,Rs,Xe,{code:0})}}function Fs(i){let e,t="Compiled",l,n,s="Written",r,o;return{c(){e=Y("button"),e.textContent=t,l=p(),n=Y("button"),n.textContent=s,this.h()},l(a){e=V(a,"BUTTON",{class:!0,"data-svelte-h":!0}),nt(e)!=="svelte-1vzm9jy"&&(e.textContent=t),l=J(a),n=V(a,"BUTTON",{class:!0,"data-svelte-h":!0}),nt(n)!=="svelte-5roa31"&&(n.textContent=s),this.h()},h(){k(e,"class","off svelte-1mcdez6"),k(n,"class","on svelte-1mcdez6")},m(a,f){O(a,e,f),O(a,l,f),O(a,n,f),r||(o=Ye(e,"click",i[1]),r=!0)},p:be,d(a){a&&(_(e),_(l),_(n)),r=!1,o()}}}function Ps(i){let e,t="Compiled",l,n,s="Written",r,o;return{c(){e=Y("button"),e.textContent=t,l=p(),n=Y("button"),n.textContent=s,this.h()},l(a){e=V(a,"BUTTON",{class:!0,"data-svelte-h":!0}),nt(e)!=="svelte-1ofx42v"&&(e.textContent=t),l=J(a),n=V(a,"BUTTON",{class:!0,"data-svelte-h":!0}),nt(n)!=="svelte-v36xno"&&(n.textContent=s),this.h()},h(){k(e,"class","on svelte-1mcdez6"),k(n,"class","off svelte-1mcdez6")},m(a,f){O(a,e,f),O(a,l,f),O(a,n,f),r||(o=Ye(n,"click",i[1]),r=!0)},p:be,d(a){a&&(_(e),_(l),_(n)),r=!1,o()}}}function zs(i){let e,t,l;function n(o,a){return o[0]?Ps:Fs}let s=n(i),r=s(i);return{c(){e=Y("div"),r.c(),this.h()},l(o){e=V(o,"DIV",{class:!0});var a=le(e);r.l(a),a.forEach(_),this.h()},h(){k(e,"class","toggle svelte-1mcdez6")},m(o,a){O(o,e,a),r.m(e,null),l=!0},p(o,[a]){s===(s=n(o))&&r?r.p(o,a):(r.d(1),r=s(o),r&&(r.c(),r.m(e,null)))},i(o){l||(o&&Mt(()=>{l&&(t||(t=Ct(e,Tt,{},!0)),t.run(1))}),l=!0)},o(o){o&&(t||(t=Ct(e,Tt,{},!1)),t.run(0)),l=!1},d(o){o&&_(e),r.d(),o&&t&&t.end()}}}function Bs(i,e,t){let{showCompiled:l}=e;const n=function(){t(0,l=!l)};return i.$$set=s=>{"showCompiled"in s&&t(0,l=s.showCompiled)},[l,n]}class qs extends Ke{constructor(e){super(),Qe(this,e,Bs,zs,Xe,{showCompiled:0})}}function ln(i){let e,t,l,n,s,r,o,a,f,h,c,g,C,S,d,T,E;n=new Ln({props:{toggled:i[10]}});let B=i[10]&&i[4]&&nn(i),A=i[10]&&sn(i);const x=[Ws,js,Gs,Hs],Q=[];function Z(D,R){return D[6]?0:D[8]?1:D[2].loading?2:3}c=Z(i),g=Q[c]=x[c](i);let G=i[8]>0&&!i[6]&&i[9]&&rn(i);return{c(){e=Y("div"),t=Y("div"),l=Y("button"),Ce(n.$$.fragment),s=p(),r=Re(i[0]),o=p(),B&&B.c(),a=p(),A&&A.c(),f=p(),h=Y("button"),g.c(),C=p(),G&&G.c(),this.h()},l(D){e=V(D,"DIV",{class:!0});var R=le(e);t=V(R,"DIV",{class:!0});var m=le(t);l=V(m,"BUTTON",{type:!0,"aria-label":!0,class:!0});var q=le(l);Se(n.$$.fragment,q),s=J(q),r=Me(q,i[0]),q.forEach(_),o=J(m),B&&B.l(m),a=J(m),A&&A.l(m),m.forEach(_),f=J(R),h=V(R,"BUTTON",{type:!0,"aria-label":!0,class:!0});var L=le(h);g.l(L),L.forEach(_),C=J(R),G&&G.l(R),R.forEach(_),this.h()},h(){k(l,"type","button"),k(l,"aria-label","show-sql"),k(l,"class","title svelte-1p12lev"),k(t,"class","container-a svelte-1p12lev"),k(h,"type","button"),k(h,"aria-label","view-query"),k(h,"class",dl("status-bar")+" svelte-1p12lev"),kt(h,"error",i[6]),kt(h,"success",!i[6]),kt(h,"open",i[9]),kt(h,"closed",!i[9]),k(e,"class","scrollbox svelte-1p12lev")},m(D,R){O(D,e,R),K(e,t),K(t,l),we(n,l,null),K(l,s),K(l,r),K(t,o),B&&B.m(t,null),K(t,a),A&&A.m(t,null),K(e,f),K(e,h),Q[c].m(h,null),K(e,C),G&&G.m(e,null),d=!0,T||(E=[Ye(l,"click",i[15]),Ye(h,"click",i[16])],T=!0)},p(D,R){const m={};R&1024&&(m.toggled=D[10]),n.$set(m),(!d||R&1)&&He(r,D[0]),D[10]&&D[4]?B?(B.p(D,R),R&1040&&N(B,1)):(B=nn(D),B.c(),N(B,1),B.m(t,a)):B&&(Ue(),v(B,1,1,()=>{B=null}),ve()),D[10]?A?(A.p(D,R),R&1024&&N(A,1)):(A=sn(D),A.c(),N(A,1),A.m(t,null)):A&&(Ue(),v(A,1,1,()=>{A=null}),ve());let q=c;c=Z(D),c===q?Q[c].p(D,R):(Ue(),v(Q[q],1,1,()=>{Q[q]=null}),ve(),g=Q[c],g?g.p(D,R):(g=Q[c]=x[c](D),g.c()),N(g,1),g.m(h,null)),(!d||R&64)&&kt(h,"error",D[6]),(!d||R&64)&&kt(h,"success",!D[6]),(!d||R&512)&&kt(h,"open",D[9]),(!d||R&512)&&kt(h,"closed",!D[9]),D[8]>0&&!D[6]&&D[9]?G?(G.p(D,R),R&832&&N(G,1)):(G=rn(D),G.c(),N(G,1),G.m(e,null)):G&&(Ue(),v(G,1,1,()=>{G=null}),ve())},i(D){d||(N(n.$$.fragment,D),N(B),N(A),N(g),N(G),D&&Mt(()=>{d&&(S||(S=Ct(e,Tt,{},!0)),S.run(1))}),d=!0)},o(D){v(n.$$.fragment,D),v(B),v(A),v(g),v(G),D&&(S||(S=Ct(e,Tt,{},!1)),S.run(0)),d=!1},d(D){D&&_(e),ke(n),B&&B.d(),A&&A.d(),Q[c].d(),G&&G.d(),D&&S&&S.end(),T=!1,bi(E)}}}function nn(i){let e,t,l;function n(r){i[20](r)}let s={};return i[5]!==void 0&&(s.showCompiled=i[5]),e=new qs({props:s}),Bn.push(()=>Wn(e,"showCompiled",n)),{c(){Ce(e.$$.fragment)},l(r){Se(e.$$.fragment,r)},m(r,o){we(e,r,o),l=!0},p(r,o){const a={};!t&&o&32&&(t=!0,a.showCompiled=r[5],qn(()=>t=!1)),e.$set(a)},i(r){l||(N(e.$$.fragment,r),l=!0)},o(r){v(e.$$.fragment,r),l=!1},d(r){ke(e,r)}}}function sn(i){let e,t,l,n,s;const r=[vs,Us],o=[];function a(f,h){return f[5]?0:1}return t=a(i),l=o[t]=r[t](i),{c(){e=Y("div"),l.c(),this.h()},l(f){e=V(f,"DIV",{class:!0});var h=le(e);l.l(h),h.forEach(_),this.h()},h(){k(e,"class","code-container svelte-1p12lev")},m(f,h){O(f,e,h),o[t].m(e,null),s=!0},p(f,h){let c=t;t=a(f),t===c?o[t].p(f,h):(Ue(),v(o[c],1,1,()=>{o[c]=null}),ve(),l=o[t],l?l.p(f,h):(l=o[t]=r[t](f),l.c()),N(l,1),l.m(e,null))},i(f){s||(N(l),f&&Mt(()=>{s&&(n||(n=Ct(e,Tt,{},!0)),n.run(1))}),s=!0)},o(f){v(l),f&&(n||(n=Ct(e,Tt,{},!1)),n.run(0)),s=!1},d(f){f&&_(e),o[t].d(),f&&n&&n.end()}}}function Us(i){let e,t;return e=new On({props:{code:i[3]}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n&8&&(s.code=l[3]),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function vs(i){let e,t;return e=new On({props:{code:i[1].originalText}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n&2&&(s.code=l[1].originalText),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function Hs(i){let e;return{c(){e=Re("ran successfully but no data was returned")},l(t){e=Me(t,"ran successfully but no data was returned")},m(t,l){O(t,e,l)},p:be,i:be,o:be,d(t){t&&_(e)}}}function Gs(i){let e;return{c(){e=Re("loading...")},l(t){e=Me(t,"loading...")},m(t,l){O(t,e,l)},p:be,i:be,o:be,d(t){t&&_(e)}}}function js(i){let e,t,l=i[8].toLocaleString()+"",n,s,r=i[8]>1?"records":"record",o,a,f=i[7].toLocaleString()+"",h,c,g=i[7]>1?"properties":"property",C,S;return e=new Ln({props:{toggled:i[9],color:i[12].colors.info}}),{c(){Ce(e.$$.fragment),t=p(),n=Re(l),s=p(),o=Re(r),a=Re(" with "),h=Re(f),c=p(),C=Re(g)},l(d){Se(e.$$.fragment,d),t=J(d),n=Me(d,l),s=J(d),o=Me(d,r),a=Me(d," with "),h=Me(d,f),c=J(d),C=Me(d,g)},m(d,T){we(e,d,T),O(d,t,T),O(d,n,T),O(d,s,T),O(d,o,T),O(d,a,T),O(d,h,T),O(d,c,T),O(d,C,T),S=!0},p(d,T){const E={};T&512&&(E.toggled=d[9]),T&4096&&(E.color=d[12].colors.info),e.$set(E),(!S||T&256)&&l!==(l=d[8].toLocaleString()+"")&&He(n,l),(!S||T&256)&&r!==(r=d[8]>1?"records":"record")&&He(o,r),(!S||T&128)&&f!==(f=d[7].toLocaleString()+"")&&He(h,f),(!S||T&128)&&g!==(g=d[7]>1?"properties":"property")&&He(C,g)},i(d){S||(N(e.$$.fragment,d),S=!0)},o(d){v(e.$$.fragment,d),S=!1},d(d){d&&(_(t),_(n),_(s),_(o),_(a),_(h),_(c),_(C)),ke(e,d)}}}function Ws(i){let e=i[6].message+"",t;return{c(){t=Re(e)},l(l){t=Me(l,e)},m(l,n){O(l,t,n)},p(l,n){n&64&&e!==(e=l[6].message+"")&&He(t,e)},i:be,o:be,d(l){l&&_(t)}}}function rn(i){let e,t;return e=new Ms({props:{data:i[1],queryID:i[0]}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n&2&&(s.data=l[1]),n&1&&(s.queryID=l[0]),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function Vs(i){let e,t,l,n=i[11]&&ln(i);return{c(){e=Y("div"),n&&n.c(),this.h()},l(s){e=V(s,"DIV",{class:!0});var r=le(e);n&&n.l(r),r.forEach(_),this.h()},h(){k(e,"class","over-container svelte-1p12lev")},m(s,r){O(s,e,r),n&&n.m(e,null),l=!0},p(s,[r]){s[11]?n?(n.p(s,r),r&2048&&N(n,1)):(n=ln(s),n.c(),N(n,1),n.m(e,null)):n&&(Ue(),v(n,1,1,()=>{n=null}),ve())},i(s){l||(N(n),s&&(t||Mt(()=>{t=bl(e,Sn,{}),t.start()})),l=!0)},o(s){v(n),l=!1},d(s){s&&_(e),n&&n.d()}}}function Ys(i,e,t){let l,n,s,r,o=be,a=()=>(o(),o=st(d,m=>t(2,r=m)),d),f,h,c,g,C;$e(i,En,m=>t(19,c=m)),$e(i,Yn,m=>t(11,g=m)),i.$$.on_destroy.push(()=>o());let{queryID:S}=e,{queryResult:d}=e;a();let T=zl("showSQL_".concat(S),!1);$e(i,T,m=>t(10,h=m));let E=zl(`showResults_${S}`);$e(i,E,m=>t(9,f=m));const B=function(){hl(T,h=!h,h)},A=function(){!G&&r.length>0&&hl(E,f=!f,f)};let x,Q,Z=!0,G;const{theme:D}=_t();$e(i,D,m=>t(12,C=m));function R(m){Z=m,t(5,Z)}return i.$$set=m=>{"queryID"in m&&t(0,S=m.queryID),"queryResult"in m&&a(t(1,d=m.queryResult))},i.$$.update=()=>{if(i.$$.dirty&524288&&t(18,l=c.data.evidencemeta.queries),i.$$.dirty&4&&(r?t(6,G=r.error):t(6,G=new Error("queryResult is undefined"))),i.$$.dirty&4&&t(8,n=(r==null?void 0:r.length)??0),i.$$.dirty&4&&t(7,s=r.columns.length??(r==null?void 0:r._evidenceColumnTypes.length)??0),i.$$.dirty&262145){let m=l==null?void 0:l.find(q=>q.id===S);m&&(t(3,x=m.inputQueryString),t(4,Q=m.compiled&&m.compileError===void 0))}},[S,d,r,x,Q,Z,G,s,n,f,h,g,C,T,E,B,A,D,l,c,R]}class ei extends Ke{constructor(e){super(),Qe(this,e,Ys,Vs,Xe,{queryID:0,queryResult:1})}}const $t=Symbol.for("__evidence-chart-window-debug__"),Xs=(i,e)=>{window[$t]||(window[$t]={}),window[$t][i]=e},Ks=i=>{window[$t]||(window[$t]={}),delete window[$t][i]},Zt=500,Qs=(i,e)=>{var S;const t=["iPad Simulator","iPhone Simulator","iPod Simulator","iPad","iPhone","iPod"].includes(navigator.platform)&&i.clientWidth*3*i.clientHeight*3>16777215;mi("light",wl),mi("dark",Cn);let l;const n=()=>{l=kl(i,e.theme,{renderer:t?"svg":e.renderer??"canvas"})};n(),Xs(l.id,l),e.connectGroup&&(l.group=e.connectGroup,Xn(e.connectGroup));const s=()=>{if(e.seriesColors){const d=l.getOption();if(!d)return;const T={...d};for(const E of Object.keys(e.seriesColors)){const B=d.series.findIndex(A=>A.name===E);B!==-1&&(T.series[B]={...T.series[B],itemStyle:{...T.series[B].itemStyle,color:e.seriesColors[E]}})}l.setOption(T)}},r=()=>{e.echartsOptions&&l.setOption({...e.echartsOptions})},o=()=>{let d=[];if(e.seriesOptions){const T=e.config.series.reduce((E,{evidenceSeriesType:B},A)=>((B==="reference_line"||B==="reference_area"||B==="reference_point")&&E.push(A),E),[]);for(let E=0;E<e.config.series.length;E++)T.includes(E)?d.push({}):d.push({...e.seriesOptions});l.setOption({series:d})}};l.setOption({...e.config,animationDuration:Zt,animationDurationUpdate:Zt}),s(),r(),o();const a=e.dispatch;l.on("click",function(d){a("click",d)});const f=i.parentElement,h=Kn(()=>{l.resize({animation:{duration:Zt}}),g()},100);let c;window.ResizeObserver&&f?(c=new ResizeObserver(h),c.observe(f)):window.addEventListener("resize",h);const g=()=>{if(e.showAllXAxisLabels){const d=l.getOption();if(!d)return;const T=new Set(d.series.flatMap(A=>{var x;return(x=A.data)==null?void 0:x.map(Q=>Q[0])})),E=4/5,B=(i==null?void 0:i.clientWidth)??0;if(!e.swapXY){const A={xAxis:{axisLabel:{interval:0,overflow:e.xAxisLabelOverflow,width:B*E/T.size}}};l.setOption(A)}}},C=d=>{d.theme!==e.theme&&(l.dispose(),e=d,n()),e=d,l.setOption({...e.config,animationDuration:Zt,animationDurationUpdate:Zt},!0),s(),r(),o(),l.resize({animation:{duration:Zt}}),g()};return h(),window[S=Symbol.for("chart renders")]??(window[S]=0),window[Symbol.for("chart renders")]++,{update(d){window[Symbol.for("chart renders")]++,C(d)},destroy(){c?c.unobserve(f):window.removeEventListener("resize",h),l.dispose(),Ks(l.id)}}},Zs=(i,e)=>{mi("light",wl),mi("dark",Cn),console.log("echartsCanvasDownloadAction",e.theme);const t=kl(i,e.theme,{renderer:"canvas"});e.config.animation=!1,t.setOption(e.config);const l=()=>{if(e.seriesColors){const f=t.getOption();if(!f)return;const h={...f};for(const c of Object.keys(e.seriesColors)){const g=f.series.findIndex(C=>C.name===c);g!==-1&&(h.series[g]={...h.series[g],itemStyle:{...h.series[g].itemStyle,color:e.seriesColors[c]}})}t.setOption(h)}},n=()=>{e.echartsOptions&&t.setOption({...e.echartsOptions})},s=()=>{let f=[];if(e.seriesOptions){const h=e.config.series.reduce((c,{evidenceSeriesType:g},C)=>((g==="reference_line"||g==="reference_area"||g==="reference_point")&&c.push(C),c),[]);for(let c=0;c<e.config.series.length;c++)h.includes(c)?f.push({}):f.push({...e.seriesOptions});t.setOption({series:f})}};n(),l(),s();let r=t.getConnectedDataURL({type:"png",pixelRatio:3,backgroundColor:e.backgroundColor,excludeComponents:["toolbox"]});const o=new Date,a=new Date(o.getTime()-o.getTimezoneOffset()*6e4).toISOString().slice(0,19).replaceAll(":","-");return Qn(r,(e.evidenceChartTitle??e.queryID??"evidence-chart")+`_${a}.png`),t.dispose(),{destroy(){t.dispose()}}},_i=(i,e)=>{mi("evidence-light",wl);const{config:t,ratio:l,echartsOptions:n,seriesOptions:s,seriesColors:r,isMap:o,extraHeight:a,width:f}=e;let h={renderer:"canvas"};o&&(h.height=f*.5+a,i&&i.parentNode&&(i.style.height=h.height+"px",i.parentNode.style.height=h.height+"px"));const c=kl(i,"evidence-light",h);t.animation=!1,c.setOption(t),n&&c.setOption(n);const g=()=>{if(r){const T=c.getOption();if(!T)return;const E={...T};for(const B of Object.keys(r)){const A=T.series.findIndex(x=>x.name===B);A!==-1&&(E.series[A]={...E.series[A],itemStyle:{...E.series[A].itemStyle,color:r[B]}})}c.setOption(E)}},C=()=>{n&&c.setOption({...n})},S=()=>{let T=[];if(s){const E=t.series.reduce((B,{evidenceSeriesType:A},x)=>((A==="reference_line"||A==="reference_area"||A==="reference_point")&&B.push(x),B),[]);for(let B=0;B<t.series.length;B++)E.includes(B)?T.push({}):T.push({...s});c.setOption({series:T})}};C(),g(),S();let d=c.getConnectedDataURL({type:"jpeg",pixelRatio:l,backgroundColor:"#fff",excludeComponents:["toolbox"]});i.innerHTML=`<img src=${d} width="100%" style="
        position: absolute; 
        top: 0;
        user-select: all;
        -webkit-user-select: all;
        -moz-user-select: all;
        -ms-user-select: all;
    " />`,e.config.animation=!0};function Js(i){let e;function t(s,r){return s[9]?$s:xs}let l=t(i),n=l(i);return{c(){n.c(),e=Ge()},l(s){n.l(s),e=Ge()},m(s,r){n.m(s,r),O(s,e,r)},p(s,r){l===(l=t(s))&&n?n.p(s,r):(n.d(1),n=l(s),n&&(n.c(),n.m(e.parentNode,e)))},d(s){s&&_(e),n.d(s)}}}function ps(i){let e,t,l,n;return{c(){e=Y("div"),this.h()},l(s){e=V(s,"DIV",{class:!0,style:!0}),le(e).forEach(_),this.h()},h(){k(e,"class","chart"),U(e,"height",i[1]),U(e,"width",i[2]),U(e,"margin-left","0"),U(e,"margin-top","15px"),U(e,"margin-bottom","10px"),U(e,"overflow","visible"),U(e,"break-inside","avoid")},m(s,r){O(s,e,r),l||(n=Rt(t=_i.call(null,e,{config:i[0],ratio:2,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13]})),l=!0)},p(s,r){r&2&&U(e,"height",s[1]),r&4&&U(e,"width",s[2]),t&&Nt(t.update)&&r&8289&&t.update.call(null,{config:s[0],ratio:2,echartsOptions:s[5],seriesOptions:s[6],seriesColors:s[13]})},d(s){s&&_(e),l=!1,n()}}}function xs(i){let e,t,l,n,s,r,o;return{c(){e=Y("div"),l=p(),n=Y("div"),this.h()},l(a){e=V(a,"DIV",{class:!0,style:!0}),le(e).forEach(_),l=J(a),n=V(a,"DIV",{class:!0,style:!0}),le(n).forEach(_),this.h()},h(){k(e,"class","chart md:hidden"),U(e,"height",i[1]),U(e,"width","650px"),U(e,"margin-left","0"),U(e,"margin-top","15px"),U(e,"margin-bottom","10px"),U(e,"overflow","visible"),U(e,"break-inside","avoid"),k(n,"class","chart hidden md:block"),U(n,"height",i[1]),U(n,"width","841px"),U(n,"margin-left","0"),U(n,"margin-top","15px"),U(n,"margin-bottom","10px"),U(n,"overflow","visible"),U(n,"break-inside","avoid")},m(a,f){O(a,e,f),O(a,l,f),O(a,n,f),r||(o=[Rt(t=_i.call(null,e,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:650})),Rt(s=_i.call(null,n,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:841}))],r=!0)},p(a,f){f&2&&U(e,"height",a[1]),t&&Nt(t.update)&&f&8673&&t.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:650}),f&2&&U(n,"height",a[1]),s&&Nt(s.update)&&f&8673&&s.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:841})},d(a){a&&(_(e),_(l),_(n)),r=!1,bi(o)}}}function $s(i){let e,t,l,n,s,r,o;return{c(){e=Y("div"),l=p(),n=Y("div"),this.h()},l(a){e=V(a,"DIV",{class:!0,style:!0}),le(e).forEach(_),l=J(a),n=V(a,"DIV",{class:!0,style:!0}),le(n).forEach(_),this.h()},h(){k(e,"class","chart md:hidden"),U(e,"height",i[1]),U(e,"width",i[11]+"px"),U(e,"margin-left","0"),U(e,"margin-top","15px"),U(e,"margin-bottom","10px"),U(e,"overflow","visible"),U(e,"break-inside","avoid"),k(n,"class","chart hidden md:block"),U(n,"height",i[1]),U(n,"width",i[10]+"px"),U(n,"margin-left","0"),U(n,"margin-top","15px"),U(n,"margin-bottom","10px"),U(n,"overflow","visible"),U(n,"break-inside","avoid")},m(a,f){O(a,e,f),O(a,l,f),O(a,n,f),r||(o=[Rt(t=_i.call(null,e,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:i[11]})),Rt(s=_i.call(null,n,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:i[10]}))],r=!0)},p(a,f){f&2&&U(e,"height",a[1]),f&2048&&U(e,"width",a[11]+"px"),t&&Nt(t.update)&&f&10721&&t.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:a[11]}),f&2&&U(n,"height",a[1]),f&1024&&U(n,"width",a[10]+"px"),s&&Nt(s.update)&&f&9697&&s.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:a[10]})},d(a){a&&(_(e),_(l),_(n)),r=!1,bi(o)}}}function er(i){let e;function t(s,r){if(s[3])return ps;if(s[4])return Js}let l=t(i),n=l&&l(i);return{c(){n&&n.c(),e=Ge()},l(s){n&&n.l(s),e=Ge()},m(s,r){n&&n.m(s,r),O(s,e,r)},p(s,[r]){l===(l=t(s))&&n?n.p(s,r):(n&&n.d(1),n=l&&l(s),n&&(n.c(),n.m(e.parentNode,e)))},i:be,o:be,d(s){s&&_(e),n&&n.d(s)}}}function tr(i,e,t){let l,n,s,r,o,a,f=be,h=()=>(f(),f=st(l,m=>t(13,a=m)),l);i.$$.on_destroy.push(()=>f());const{resolveColorsObject:c}=_t();let{config:g=void 0}=e,{height:C="291px"}=e,{width:S="100%"}=e,{copying:d=!1}=e,{printing:T=!1}=e,{echartsOptions:E=void 0}=e,{seriesOptions:B=void 0}=e,{seriesColors:A=void 0}=e,{isMap:x=!1}=e,{extraHeight:Q=void 0}=e,Z=!1,G,D;const R=hi("gridConfig");return R&&(Z=!0,{cols:G,gapWidth:D}=R),i.$$set=m=>{"config"in m&&t(0,g=m.config),"height"in m&&t(1,C=m.height),"width"in m&&t(2,S=m.width),"copying"in m&&t(3,d=m.copying),"printing"in m&&t(4,T=m.printing),"echartsOptions"in m&&t(5,E=m.echartsOptions),"seriesOptions"in m&&t(6,B=m.seriesOptions),"seriesColors"in m&&t(14,A=m.seriesColors),"isMap"in m&&t(7,x=m.isMap),"extraHeight"in m&&t(8,Q=m.extraHeight)},i.$$.update=()=>{i.$$.dirty&16384&&h(t(12,l=c(A))),i.$$.dirty&32768&&t(18,n=Math.min(Number(G),2)),i.$$.dirty&327680&&t(11,s=(650-Number(D)*(n-1))/n),i.$$.dirty&32768&&t(17,r=Math.min(Number(G),3)),i.$$.dirty&196608&&t(10,o=(841-Number(D)*(r-1))/r)},[g,C,S,d,T,E,B,x,Q,Z,o,s,l,a,A,G,D,r,n]}class ir extends Ke{constructor(e){super(),Qe(this,e,tr,er,Xe,{config:0,height:1,width:2,copying:3,printing:4,echartsOptions:5,seriesOptions:6,seriesColors:14,isMap:7,extraHeight:8})}}function lr(i){let e,t,l="Loading...",n,s,r;return{c(){e=Y("div"),t=Y("span"),t.textContent=l,n=p(),s=Y("div"),this.h()},l(o){e=V(o,"DIV",{role:!0,class:!0});var a=le(e);t=V(a,"SPAN",{class:!0,"data-svelte-h":!0}),nt(t)!=="svelte-1wtojot"&&(t.textContent=l),n=J(a),s=V(a,"DIV",{class:!0,style:!0}),le(s).forEach(_),a.forEach(_),this.h()},h(){k(t,"class","sr-only"),k(s,"class","bg-base-100 rounded-md max-w-[100%]"),U(s,"height",i[0]),U(s,"margin-top","15px"),U(s,"margin-bottom","31px"),k(e,"role","status"),k(e,"class","animate-pulse")},m(o,a){O(o,e,a),K(e,t),K(e,n),K(e,s)},p(o,[a]){a&1&&U(s,"height",o[0])},i(o){o&&(r||Mt(()=>{r=bl(e,Zn,{}),r.start()}))},o:be,d(o){o&&_(e)}}}function nr(i,e,t){let{height:l="231px"}=e;return i.$$set=n=>{"height"in n&&t(0,l=n.height)},[l]}class sr extends Ke{constructor(e){super(),Qe(this,e,nr,lr,Xe,{height:0})}}function on(i){let e,t,l,n;const s=[or,rr],r=[];function o(a,f){return 1}return e=o(),t=r[e]=s[e](i),{c(){t.c(),l=Ge()},l(a){t.l(a),l=Ge()},m(a,f){r[e].m(a,f),O(a,l,f),n=!0},p(a,f){t.p(a,f)},i(a){n||(N(t),n=!0)},o(a){v(t),n=!1},d(a){a&&_(l),r[e].d(a)}}}function rr(i){let e,t,l,n;return{c(){e=Y("div"),this.h()},l(s){e=V(s,"DIV",{class:!0,style:!0}),le(e).forEach(_),this.h()},h(){k(e,"class","chart svelte-19r8f8"),U(e,"height",i[3]),U(e,"width",i[4]),U(e,"overflow","visible"),U(e,"display",i[15]?"none":"inherit")},m(s,r){O(s,e,r),l||(n=Rt(t=Qs.call(null,e,{config:i[0],...i[25],echartsOptions:i[9],seriesOptions:i[10],dispatch:i[24],renderer:i[6],connectGroup:i[12],xAxisLabelOverflow:i[13],seriesColors:i[19],theme:i[20]})),l=!0)},p(s,r){r[0]&8&&U(e,"height",s[3]),r[0]&16&&U(e,"width",s[4]),r[0]&32768&&U(e,"display",s[15]?"none":"inherit"),t&&Nt(t.update)&&r[0]&35141185&&t.update.call(null,{config:s[0],...s[25],echartsOptions:s[9],seriesOptions:s[10],dispatch:s[24],renderer:s[6],connectGroup:s[12],xAxisLabelOverflow:s[13],seriesColors:s[19],theme:s[20]})},i:be,o:be,d(s){s&&_(e),l=!1,n()}}}function or(i){let e,t;return e=new sr({props:{height:i[3]}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n[0]&8&&(s.height=l[3]),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function an(i){let e,t,l,n=i[8]&&un(i),s=i[5]&&i[7]&&fn(i);return{c(){e=Y("div"),n&&n.c(),t=p(),s&&s.c(),this.h()},l(r){e=V(r,"DIV",{class:!0});var o=le(e);n&&n.l(o),t=J(o),s&&s.l(o),o.forEach(_),this.h()},h(){k(e,"class","chart-footer svelte-19r8f8")},m(r,o){O(r,e,o),n&&n.m(e,null),K(e,t),s&&s.m(e,null),l=!0},p(r,o){r[8]?n?(n.p(r,o),o[0]&256&&N(n,1)):(n=un(r),n.c(),N(n,1),n.m(e,t)):n&&(Ue(),v(n,1,1,()=>{n=null}),ve()),r[5]&&r[7]?s?(s.p(r,o),o[0]&160&&N(s,1)):(s=fn(r),s.c(),N(s,1),s.m(e,null)):s&&(Ue(),v(s,1,1,()=>{s=null}),ve())},i(r){l||(N(n),N(s),l=!0)},o(r){v(n),v(s),l=!1},d(r){r&&_(e),n&&n.d(),s&&s.d()}}}function un(i){let e,t;return e=new gl({props:{text:"Save Image",class:"download-button",downloadData:i[32],display:i[17],queryID:i[1],$$slots:{default:[ar]},$$scope:{ctx:i}}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n[0]&16384&&(s.downloadData=l[32]),n[0]&131072&&(s.display=l[17]),n[0]&2&&(s.queryID=l[1]),n[1]&32&&(s.$$scope={dirty:n,ctx:l}),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function ar(i){let e,t,l,n;return{c(){e=xt("svg"),t=xt("rect"),l=xt("circle"),n=xt("path"),this.h()},l(s){e=pt(s,"svg",{xmlns:!0,width:!0,height:!0,viewBox:!0,fill:!0,stroke:!0,"stroke-width":!0,"stroke-linecap":!0,"stroke-linejoin":!0});var r=le(e);t=pt(r,"rect",{x:!0,y:!0,width:!0,height:!0,rx:!0}),le(t).forEach(_),l=pt(r,"circle",{cx:!0,cy:!0,r:!0}),le(l).forEach(_),n=pt(r,"path",{d:!0}),le(n).forEach(_),r.forEach(_),this.h()},h(){k(t,"x","3"),k(t,"y","3"),k(t,"width","18"),k(t,"height","18"),k(t,"rx","2"),k(l,"cx","8.5"),k(l,"cy","8.5"),k(l,"r","1.5"),k(n,"d","M20.4 14.5L16 10 4 20"),k(e,"xmlns","http://www.w3.org/2000/svg"),k(e,"width","12"),k(e,"height","12"),k(e,"viewBox","0 0 24 24"),k(e,"fill","none"),k(e,"stroke","#000"),k(e,"stroke-width","2"),k(e,"stroke-linecap","round"),k(e,"stroke-linejoin","round")},m(s,r){O(s,e,r),K(e,t),K(e,l),K(e,n)},p:be,d(s){s&&_(e)}}}function fn(i){let e,t;return e=new gl({props:{text:"Download Data",data:i[5],queryID:i[1],class:"download-button",display:i[17]}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n[0]&32&&(s.data=l[5]),n[0]&2&&(s.queryID=l[1]),n[0]&131072&&(s.display=l[17]),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function dn(i){let e,t;return e=new Jn({props:{source:JSON.stringify(i[0],void 0,3),copyToClipboard:!0,$$slots:{default:[ur]},$$scope:{ctx:i}}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n[0]&1&&(s.source=JSON.stringify(l[0],void 0,3)),n[0]&1|n[1]&32&&(s.$$scope={dirty:n,ctx:l}),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function ur(i){let e=JSON.stringify(i[0],void 0,3)+"",t;return{c(){t=Re(e)},l(l){t=Me(l,e)},m(l,n){O(l,t,n)},p(l,n){n[0]&1&&e!==(e=JSON.stringify(l[0],void 0,3)+"")&&He(t,e)},d(l){l&&_(t)}}}function hn(i){let e,t,l,n;return{c(){e=Y("div"),this.h()},l(s){e=V(s,"DIV",{class:!0,style:!0}),le(e).forEach(_),this.h()},h(){k(e,"class","chart svelte-19r8f8"),U(e,"display","none"),U(e,"visibility","visible"),U(e,"height",i[3]),U(e,"width","666px"),U(e,"margin-left","0"),U(e,"margin-top","15px"),U(e,"margin-bottom","15px"),U(e,"overflow","visible")},m(s,r){O(s,e,r),l||(n=Rt(t=Zs.call(null,e,{config:i[0],...i[25],echartsOptions:i[9],seriesOptions:i[10],seriesColors:i[19],queryID:i[1],evidenceChartTitle:i[2],theme:i[20],backgroundColor:i[21].colors["base-100"]})),l=!0)},p(s,r){r[0]&8&&U(e,"height",s[3]),t&&Nt(t.update)&&r[0]&37225991&&t.update.call(null,{config:s[0],...s[25],echartsOptions:s[9],seriesOptions:s[10],seriesColors:s[19],queryID:s[1],evidenceChartTitle:s[2],theme:s[20],backgroundColor:s[21].colors["base-100"]})},d(s){s&&_(e),l=!1,n()}}}function fr(i){let e,t,l,n,s,r,o,a,f,h,c=!i[16]&&on(i);l=new ir({props:{config:i[0],height:i[3],width:i[4],copying:i[15],printing:i[16],echartsOptions:i[9],seriesOptions:i[10],seriesColors:i[18]}});let g=(i[7]||i[8])&&an(i),C=i[11]&&!i[16]&&dn(i),S=i[14]&&hn(i);return{c(){e=Y("div"),c&&c.c(),t=p(),Ce(l.$$.fragment),n=p(),g&&g.c(),s=p(),C&&C.c(),r=p(),S&&S.c(),o=Ge(),this.h()},l(d){e=V(d,"DIV",{role:!0,class:!0});var T=le(e);c&&c.l(T),t=J(T),Se(l.$$.fragment,T),n=J(T),g&&g.l(T),s=J(T),C&&C.l(T),T.forEach(_),r=J(d),S&&S.l(d),o=Ge(),this.h()},h(){k(e,"role","none"),k(e,"class","chart-container mt-2 mb-3 svelte-19r8f8")},m(d,T){O(d,e,T),c&&c.m(e,null),K(e,t),we(l,e,null),K(e,n),g&&g.m(e,null),K(e,s),C&&C.m(e,null),O(d,r,T),S&&S.m(d,T),O(d,o,T),a=!0,f||(h=[Ye(window,"copy",i[27]),Ye(window,"beforeprint",i[28]),Ye(window,"afterprint",i[29]),Ye(window,"export-beforeprint",i[30]),Ye(window,"export-afterprint",i[31]),Ye(e,"mouseenter",i[33]),Ye(e,"mouseleave",i[34])],f=!0)},p(d,T){d[16]?c&&(Ue(),v(c,1,1,()=>{c=null}),ve()):c?(c.p(d,T),T[0]&65536&&N(c,1)):(c=on(d),c.c(),N(c,1),c.m(e,t));const E={};T[0]&1&&(E.config=d[0]),T[0]&8&&(E.height=d[3]),T[0]&16&&(E.width=d[4]),T[0]&32768&&(E.copying=d[15]),T[0]&65536&&(E.printing=d[16]),T[0]&512&&(E.echartsOptions=d[9]),T[0]&1024&&(E.seriesOptions=d[10]),T[0]&262144&&(E.seriesColors=d[18]),l.$set(E),d[7]||d[8]?g?(g.p(d,T),T[0]&384&&N(g,1)):(g=an(d),g.c(),N(g,1),g.m(e,s)):g&&(Ue(),v(g,1,1,()=>{g=null}),ve()),d[11]&&!d[16]?C?(C.p(d,T),T[0]&67584&&N(C,1)):(C=dn(d),C.c(),N(C,1),C.m(e,null)):C&&(Ue(),v(C,1,1,()=>{C=null}),ve()),d[14]?S?S.p(d,T):(S=hn(d),S.c(),S.m(o.parentNode,o)):S&&(S.d(1),S=null)},i(d){a||(N(c),N(l.$$.fragment,d),N(g),N(C),a=!0)},o(d){v(c),v(l.$$.fragment,d),v(g),v(C),a=!1},d(d){d&&(_(e),_(r),_(o)),c&&c.d(),ke(l),g&&g.d(),C&&C.d(),S&&S.d(d),f=!1,bi(h)}}}function dr(i,e,t){let l;const n=["config","queryID","evidenceChartTitle","height","width","data","renderer","downloadableData","downloadableImage","echartsOptions","seriesOptions","printEchartsConfig","seriesColors","connectGroup","xAxisLabelOverflow"];let s=Fl(e,n),r,o=be,a=()=>(o(),o=st(l,j=>t(19,r=j)),l),f,h;i.$$.on_destroy.push(()=>o());const{activeAppearance:c,theme:g,resolveColorsObject:C}=_t();$e(i,c,j=>t(20,f=j)),$e(i,g,j=>t(21,h=j));let{config:S=void 0}=e,{queryID:d=void 0}=e,{evidenceChartTitle:T=void 0}=e,{height:E="291px"}=e,{width:B="100%"}=e,{data:A}=e,{renderer:x=void 0}=e,{downloadableData:Q=void 0}=e,{downloadableImage:Z=void 0}=e,{echartsOptions:G=void 0}=e,{seriesOptions:D=void 0}=e,{printEchartsConfig:R}=e,{seriesColors:m=void 0}=e,{connectGroup:q=void 0}=e,{xAxisLabelOverflow:L=void 0}=e;const M=Un();let P=!1,ee=!1,X=!1,ie=!1;const F=()=>{t(15,ee=!0),vn(),setTimeout(()=>{t(15,ee=!1)},0)},te=()=>t(16,X=!0),se=()=>t(16,X=!1),H=()=>t(16,X=!0),W=()=>t(16,X=!1),ae=()=>{t(14,P=!0),setTimeout(()=>{t(14,P=!1)},0)},fe=()=>t(17,ie=!0),ge=()=>t(17,ie=!1);return i.$$set=j=>{e=ci(ci({},e),cl(j)),t(25,s=Fl(e,n)),"config"in j&&t(0,S=j.config),"queryID"in j&&t(1,d=j.queryID),"evidenceChartTitle"in j&&t(2,T=j.evidenceChartTitle),"height"in j&&t(3,E=j.height),"width"in j&&t(4,B=j.width),"data"in j&&t(5,A=j.data),"renderer"in j&&t(6,x=j.renderer),"downloadableData"in j&&t(7,Q=j.downloadableData),"downloadableImage"in j&&t(8,Z=j.downloadableImage),"echartsOptions"in j&&t(9,G=j.echartsOptions),"seriesOptions"in j&&t(10,D=j.seriesOptions),"printEchartsConfig"in j&&t(11,R=j.printEchartsConfig),"seriesColors"in j&&t(26,m=j.seriesColors),"connectGroup"in j&&t(12,q=j.connectGroup),"xAxisLabelOverflow"in j&&t(13,L=j.xAxisLabelOverflow)},i.$$.update=()=>{i.$$.dirty[0]&67108864&&a(t(18,l=C(m)))},[S,d,T,E,B,A,x,Q,Z,G,D,R,q,L,P,ee,X,ie,l,r,f,h,c,g,M,s,m,F,te,se,H,W,ae,fe,ge]}class hr extends Ke{constructor(e){super(),Qe(this,e,dr,fr,Xe,{config:0,queryID:1,evidenceChartTitle:2,height:3,width:4,data:5,renderer:6,downloadableData:7,downloadableImage:8,echartsOptions:9,seriesOptions:10,printEchartsConfig:11,seriesColors:26,connectGroup:12,xAxisLabelOverflow:13},null,[-1,-1])}}function yi(i,e){const t=new Set(i.map(l=>l[e]));return Array.from(t)}function cr(i,e){return It(i,pn({count:xn(e)}))[0].count}function mr(i,e,t){let l;if(typeof t!="object")l=It(i,Bl(e,jl({xTotal:ql(t)})),ul({percentOfX:Yl(t,"xTotal")}),Gl({percentOfX:t+"_pct"}));else{l=It(i,ul({valueSum:0}));for(let n=0;n<l.length;n++){l[n].valueSum=0;for(let s=0;s<t.length;s++)l[n].valueSum=l[n].valueSum+l[n][t[s]]}l=It(l,Bl(e,jl({xTotal:ql("valueSum")})));for(let n=0;n<t.length;n++)l=It(l,ul({percentOfX:Yl(t[n],"xTotal")}),Gl({percentOfX:t[n]+"_pct"}))}return l}function fl(i,e,t){return[...i].sort((l,n)=>(l[e]<n[e]?-1:1)*(t?1:-1))}function In(i,e,t){const l=e+t;return i%l<e?0:1}function _r(i){let e,t;return e=new Tn({props:{error:i[14],title:i[8]}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n[0]&16384&&(s.error=l[14]),n[0]&256&&(s.title=l[8]),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function yr(i){let e,t,l;const n=i[136].default,s=Ni(n,i,i[135],null);return t=new hr({props:{config:i[20],height:i[15],width:i[13],data:i[0],queryID:i[6],evidenceChartTitle:i[7],showAllXAxisLabels:i[1],swapXY:i[3],echartsOptions:i[9],seriesOptions:i[10],printEchartsConfig:i[2],renderer:i[11],downloadableData:i[4],downloadableImage:i[5],connectGroup:i[12],xAxisLabelOverflow:i[23],seriesColors:i[16]}}),{c(){s&&s.c(),e=p(),Ce(t.$$.fragment)},l(r){s&&s.l(r),e=J(r),Se(t.$$.fragment,r)},m(r,o){s&&s.m(r,o),O(r,e,o),we(t,r,o),l=!0},p(r,o){s&&s.p&&(!l||o[4]&2048)&&Fi(s,n,r,r[135],l?zi(n,r[135],o,null):Pi(r[135]),null);const a={};o[0]&1048576&&(a.config=r[20]),o[0]&32768&&(a.height=r[15]),o[0]&8192&&(a.width=r[13]),o[0]&1&&(a.data=r[0]),o[0]&64&&(a.queryID=r[6]),o[0]&128&&(a.evidenceChartTitle=r[7]),o[0]&2&&(a.showAllXAxisLabels=r[1]),o[0]&8&&(a.swapXY=r[3]),o[0]&512&&(a.echartsOptions=r[9]),o[0]&1024&&(a.seriesOptions=r[10]),o[0]&4&&(a.printEchartsConfig=r[2]),o[0]&2048&&(a.renderer=r[11]),o[0]&16&&(a.downloadableData=r[4]),o[0]&32&&(a.downloadableImage=r[5]),o[0]&4096&&(a.connectGroup=r[12]),o[0]&65536&&(a.seriesColors=r[16]),t.$set(a)},i(r){l||(N(s,r),N(t.$$.fragment,r),l=!0)},o(r){v(s,r),v(t.$$.fragment,r),l=!1},d(r){r&&_(e),s&&s.d(r),ke(t,r)}}}function br(i){let e,t,l,n;const s=[yr,_r],r=[];function o(a,f){return a[14]?1:0}return e=o(i),t=r[e]=s[e](i),{c(){t.c(),l=Ge()},l(a){t.l(a),l=Ge()},m(a,f){r[e].m(a,f),O(a,l,f),n=!0},p(a,f){let h=e;e=o(a),e===h?r[e].p(a,f):(Ue(),v(r[h],1,1,()=>{r[h]=null}),ve(),t=r[e],t?t.p(a,f):(t=r[e]=s[e](a),t.c()),N(t,1),t.m(l.parentNode,l))},i(a){n||(N(t),n=!0)},o(a){v(t),n=!1},d(a){a&&_(l),r[e].d(a)}}}function gr(i,e,t){let l,n,s,r,o,a=be,f=()=>(a(),a=st(s,b=>t(131,o=b)),s),h,c,g=be,C=()=>(g(),g=st(n,b=>t(133,c=b)),n),S,d=be,T=()=>(d(),d=st(l,b=>t(134,S=b)),l),E;i.$$.on_destroy.push(()=>a()),i.$$.on_destroy.push(()=>g()),i.$$.on_destroy.push(()=>d());let{$$slots:B={},$$scope:A}=e,x=_l({}),Q=_l({});$e(i,Q,b=>t(20,E=b));const{theme:Z,resolveColor:G,resolveColorsObject:D,resolveColorPalette:R}=_t();$e(i,Z,b=>t(132,h=b));let{data:m=void 0}=e,{queryID:q=void 0}=e,{x:L=void 0}=e,{y:M=void 0}=e,{y2:P=void 0}=e,{series:ee=void 0}=e,{size:X=void 0}=e,{tooltipTitle:ie=void 0}=e,{showAllXAxisLabels:F=void 0}=e,{printEchartsConfig:te=!1}=e,se=!!M,H=!!L,{swapXY:W=!1}=e,{title:ae=void 0}=e,{subtitle:fe=void 0}=e,{chartType:ge="Chart"}=e,{bubble:j=!1}=e,{hist:ne=!1}=e,{boxplot:Ae=!1}=e,Te,{xType:oe=void 0}=e,{xAxisTitle:me="false"}=e,{xBaseline:re=!0}=e,{xTickMarks:De=!1}=e,{xGridlines:Ne=!1}=e,{xAxisLabels:Ie=!0}=e,{sort:Ee=!0}=e,{xFmt:he=void 0}=e,{xMin:de=void 0}=e,{xMax:ce=void 0}=e,{yLog:ue=!1}=e,{yType:_e=ue===!0?"log":"value"}=e,{yLogBase:ye=10}=e,{yAxisTitle:u="false"}=e,{yBaseline:z=!1}=e,{yTickMarks:ze=!1}=e,{yGridlines:Be=!0}=e,{yAxisLabels:I=!0}=e,{yMin:Pe=void 0}=e,{yMax:je=void 0}=e,{yScale:qe=!1}=e,{yFmt:We=void 0}=e,{yAxisColor:et="true"}=e,{y2AxisTitle:Ze="false"}=e,{y2Baseline:rt=!1}=e,{y2TickMarks:tt=!1}=e,{y2Gridlines:it=!0}=e,{y2AxisLabels:ot=!0}=e,{y2Min:w=void 0}=e,{y2Max:Ft=void 0}=e,{y2Scale:yt=!1}=e,{y2Fmt:bt=void 0}=e,{y2AxisColor:Pt="true"}=e,{sizeFmt:Et=void 0}=e,{colorPalette:zt="default"}=e,{legend:Je=void 0}=e,{echartsOptions:ti=void 0}=e,{seriesOptions:ii=void 0}=e,{seriesColors:Bt=void 0}=e,{stackType:qt=void 0}=e,{stacked100:gt=!1}=e,{chartAreaHeight:xe}=e,{renderer:y=void 0}=e,{downloadableData:gi=!0}=e,{downloadableImage:ki=!0}=e,{connectGroup:Tl=void 0}=e,{leftPadding:Bi=void 0}=e,{rightPadding:qi=void 0}=e,{xLabelWrap:li=!1}=e;const Nn=li?"break":"truncate";let Le,wi,Si=[],Ut=[],Ui,ni,ut,vi,ft,Ve,ht,Ci,Hi,si,Ti,Gi,Ei,vt,ji,Wi,ri,Ht,Vi,Yi,Xi,Ki,Qi,Zi,Ji,pi,xi,$i,el,Gt,oi,ai,Ai,Li,tl,il,jt,ll,nl,Oi,El,sl,At=[],Wt=!0,ct=[],ui=[],at,fi,rl,Lt;return i.$$set=b=>{"data"in b&&t(0,m=b.data),"queryID"in b&&t(6,q=b.queryID),"x"in b&&t(24,L=b.x),"y"in b&&t(25,M=b.y),"y2"in b&&t(49,P=b.y2),"series"in b&&t(50,ee=b.series),"size"in b&&t(51,X=b.size),"tooltipTitle"in b&&t(52,ie=b.tooltipTitle),"showAllXAxisLabels"in b&&t(1,F=b.showAllXAxisLabels),"printEchartsConfig"in b&&t(2,te=b.printEchartsConfig),"swapXY"in b&&t(3,W=b.swapXY),"title"in b&&t(7,ae=b.title),"subtitle"in b&&t(53,fe=b.subtitle),"chartType"in b&&t(8,ge=b.chartType),"bubble"in b&&t(54,j=b.bubble),"hist"in b&&t(55,ne=b.hist),"boxplot"in b&&t(56,Ae=b.boxplot),"xType"in b&&t(26,oe=b.xType),"xAxisTitle"in b&&t(27,me=b.xAxisTitle),"xBaseline"in b&&t(28,re=b.xBaseline),"xTickMarks"in b&&t(29,De=b.xTickMarks),"xGridlines"in b&&t(30,Ne=b.xGridlines),"xAxisLabels"in b&&t(31,Ie=b.xAxisLabels),"sort"in b&&t(32,Ee=b.sort),"xFmt"in b&&t(57,he=b.xFmt),"xMin"in b&&t(58,de=b.xMin),"xMax"in b&&t(59,ce=b.xMax),"yLog"in b&&t(33,ue=b.yLog),"yType"in b&&t(60,_e=b.yType),"yLogBase"in b&&t(61,ye=b.yLogBase),"yAxisTitle"in b&&t(34,u=b.yAxisTitle),"yBaseline"in b&&t(35,z=b.yBaseline),"yTickMarks"in b&&t(36,ze=b.yTickMarks),"yGridlines"in b&&t(37,Be=b.yGridlines),"yAxisLabels"in b&&t(38,I=b.yAxisLabels),"yMin"in b&&t(62,Pe=b.yMin),"yMax"in b&&t(63,je=b.yMax),"yScale"in b&&t(39,qe=b.yScale),"yFmt"in b&&t(64,We=b.yFmt),"yAxisColor"in b&&t(65,et=b.yAxisColor),"y2AxisTitle"in b&&t(40,Ze=b.y2AxisTitle),"y2Baseline"in b&&t(41,rt=b.y2Baseline),"y2TickMarks"in b&&t(42,tt=b.y2TickMarks),"y2Gridlines"in b&&t(43,it=b.y2Gridlines),"y2AxisLabels"in b&&t(44,ot=b.y2AxisLabels),"y2Min"in b&&t(66,w=b.y2Min),"y2Max"in b&&t(67,Ft=b.y2Max),"y2Scale"in b&&t(45,yt=b.y2Scale),"y2Fmt"in b&&t(68,bt=b.y2Fmt),"y2AxisColor"in b&&t(69,Pt=b.y2AxisColor),"sizeFmt"in b&&t(70,Et=b.sizeFmt),"colorPalette"in b&&t(71,zt=b.colorPalette),"legend"in b&&t(46,Je=b.legend),"echartsOptions"in b&&t(9,ti=b.echartsOptions),"seriesOptions"in b&&t(10,ii=b.seriesOptions),"seriesColors"in b&&t(72,Bt=b.seriesColors),"stackType"in b&&t(73,qt=b.stackType),"stacked100"in b&&t(74,gt=b.stacked100),"chartAreaHeight"in b&&t(47,xe=b.chartAreaHeight),"renderer"in b&&t(11,y=b.renderer),"downloadableData"in b&&t(4,gi=b.downloadableData),"downloadableImage"in b&&t(5,ki=b.downloadableImage),"connectGroup"in b&&t(12,Tl=b.connectGroup),"leftPadding"in b&&t(75,Bi=b.leftPadding),"rightPadding"in b&&t(76,qi=b.rightPadding),"xLabelWrap"in b&&t(48,li=b.xLabelWrap),"$$scope"in b&&t(135,A=b.$$scope)},i.$$.update=()=>{var b,Al,Ll,Ol,Il,Dl;if(i.$$.dirty[0]&4&&t(2,te=Oe(te)),i.$$.dirty[0]&8&&t(3,W=Oe(W)),i.$$.dirty[0]&268435456&&t(28,re=Oe(re)),i.$$.dirty[0]&536870912&&t(29,De=Oe(De)),i.$$.dirty[0]&1073741824&&t(30,Ne=Oe(Ne)),i.$$.dirty[1]&1&&t(31,Ie=Oe(Ie)),i.$$.dirty[1]&2&&t(32,Ee=Oe(Ee)),i.$$.dirty[1]&4&&t(33,ue=Oe(ue)),i.$$.dirty[1]&16&&t(35,z=Oe(z)),i.$$.dirty[1]&32&&t(36,ze=Oe(ze)),i.$$.dirty[1]&64&&t(37,Be=Oe(Be)),i.$$.dirty[1]&128&&t(38,I=Oe(I)),i.$$.dirty[1]&256&&t(39,qe=Oe(qe)),i.$$.dirty[2]&8&&T(t(19,l=G(et))),i.$$.dirty[1]&1024&&t(41,rt=Oe(rt)),i.$$.dirty[1]&2048&&t(42,tt=Oe(tt)),i.$$.dirty[1]&4096&&t(43,it=Oe(it)),i.$$.dirty[1]&8192&&t(44,ot=Oe(ot)),i.$$.dirty[1]&16384&&t(45,yt=Oe(yt)),i.$$.dirty[2]&128&&C(t(18,n=G(Pt))),i.$$.dirty[2]&512&&f(t(17,s=R(zt))),i.$$.dirty[2]&1024&&t(16,r=D(Bt)),i.$$.dirty[0]&16&&t(4,gi=Oe(gi)),i.$$.dirty[0]&32&&t(5,ki=Oe(ki)),i.$$.dirty[1]&131072&&t(48,li=Oe(li)),i.$$.dirty[0]&2130731403|i.$$.dirty[1]&2147352575|i.$$.dirty[2]&2147481975|i.$$.dirty[3]&2147483647|i.$$.dirty[4]&2047)try{if(t(14,fi=void 0),t(124,At=[]),t(83,Ut=[]),t(126,ct=[]),t(127,ui=[]),t(85,ni=[]),t(77,se=!!M),t(78,H=!!L),Ul(m),t(80,Le=Ri(m)),t(81,wi=Object.keys(Le)),H||t(24,L=wi[0]),!se){t(82,Si=wi.filter(function($){return![L,ee,X].includes($)}));for(let $=0;$<Si.length;$++)t(85,ni=Si[$]),t(84,Ui=Le[ni].type),Ui==="number"&&Ut.push(ni);t(25,M=Ut.length>1?Ut:Ut[0])}j?t(79,Te={x:L,y:M,size:X}):ne?t(79,Te={x:L}):Ae?t(79,Te={}):t(79,Te={x:L,y:M});for(let $ in Te)Te[$]==null&&At.push($);if(At.length===1)throw Error(new Intl.ListFormat().format(At)+" is required");if(At.length>1)throw Error(new Intl.ListFormat().format(At)+" are required");if(gt===!0&&M.includes("_pct")&&Wt===!1)if(typeof M=="object"){for(let $=0;$<M.length;$++)t(25,M[$]=M[$].replace("_pct",""),M);t(125,Wt=!1)}else t(25,M=M.replace("_pct","")),t(125,Wt=!1);if(L&&ct.push(L),M)if(typeof M=="object")for(t(128,at=0);at<M.length;t(128,at++,at))ct.push(M[at]);else ct.push(M);if(P)if(typeof P=="object")for(t(128,at=0);at<P.length;t(128,at++,at))ct.push(P[at]);else ct.push(P);if(X&&ct.push(X),ee&&ui.push(ee),ie&&ui.push(ie),Ul(m,ct,ui),gt===!0){if(t(0,m=mr(m,L,M)),typeof M=="object"){for(let $=0;$<M.length;$++)t(25,M[$]=M[$]+"_pct",M);t(125,Wt=!1)}else t(25,M=M+"_pct"),t(125,Wt=!1);t(80,Le=Ri(m))}switch(t(86,ut=Le[L].type),ut){case"number":t(86,ut="value");break;case"string":t(86,ut="category");break;case"date":t(86,ut="time");break;default:break}if(t(26,oe=oe==="category"?"category":ut),F?t(1,F=F==="true"||F===!0):t(1,F=oe==="category"),W&&oe!=="category")throw Error("Horizontal charts do not support a value or time-based x-axis. You can either change your SQL query to output string values or set swapXY=false.");if(W&&P)throw Error("Horizontal charts do not support a secondary y-axis. You can either set swapXY=false or remove the y2 prop from your chart.");if(W&&t(26,oe="category"),t(87,vi=ut==="value"&&oe==="category"),t(0,m=Ee?ut==="category"?fl(m,M,!1):fl(m,L,!0):m),ut==="time"&&t(0,m=fl(m,L,!0)),t(129,rl=Ri(m,"array")),t(130,Lt=rl.filter($=>$.type==="date")),t(130,Lt=Lt.map($=>$.id)),Lt.length>0)for(let $=0;$<Lt.length;$++)t(0,m=$n(m,Lt[$]));he?t(88,ft=dt(he,(b=Le[L].format)==null?void 0:b.valueType)):t(88,ft=Le[L].format),M?We?typeof M=="object"?t(89,Ve=dt(We,(Al=Le[M[0]].format)==null?void 0:Al.valueType)):t(89,Ve=dt(We,(Ll=Le[M].format)==null?void 0:Ll.valueType)):typeof M=="object"?t(89,Ve=Le[M[0]].format):t(89,Ve=Le[M].format):t(89,Ve="str"),P&&(bt?typeof P=="object"?t(90,ht=dt(bt,(Ol=Le[P[0]].format)==null?void 0:Ol.valueType)):t(90,ht=dt(bt,(Il=Le[P].format)==null?void 0:Il.valueType)):typeof P=="object"?t(90,ht=Le[P[0]].format):t(90,ht=Le[P].format)),X&&(Et?t(91,Ci=dt(Et,(Dl=Le[X].format)==null?void 0:Dl.valueType)):t(91,Ci=Le[X].format)),t(92,Hi=Le[L].columnUnitSummary),M&&(typeof M=="object"?t(93,si=Le[M[0]].columnUnitSummary):t(93,si=Le[M].columnUnitSummary)),P&&(typeof P=="object"?t(94,Ti=Le[P[0]].columnUnitSummary):t(94,Ti=Le[P].columnUnitSummary)),t(27,me=me==="true"?St(L,ft):me==="false"?"":me),t(34,u=u==="true"?typeof M=="object"?"":St(M,Ve):u==="false"?"":u),t(40,Ze=Ze==="true"?typeof P=="object"?"":St(P,ht):Ze==="false"?"":Ze);let Vt=typeof M=="object"?M.length:1,Ml=ee?cr(m,ee):1,di=Vt*Ml,ol=typeof P=="object"?P.length:P?1:0,al=di+ol;if(Je!==void 0&&t(46,Je=Je==="true"||Je===!0),t(46,Je=Je??al>1),gt===!0&&ue===!0)throw Error("Log axis cannot be used in a 100% stacked chart");if(qt==="stacked"&&al>1&&ue===!0)throw Error("Log axis cannot be used in a stacked chart");let Yt;if(typeof M=="object"){Yt=Le[M[0]].columnUnitSummary.min;for(let $=0;$<M.length;$++)Le[M[$]].columnUnitSummary.min<Yt&&(Yt=Le[M[$]].columnUnitSummary.min)}else M&&(Yt=Le[M].columnUnitSummary.min);if(ue===!0&&Yt<=0&&Yt!==null)throw Error("Log axis cannot display values less than or equal to zero");x.update($=>({...$,data:m,x:L,y:M,y2:P,series:ee,swapXY:W,sort:Ee,xType:oe,xFormat:ft,yFormat:Ve,y2Format:ht,sizeFormat:Ci,xMismatch:vi,size:X,yMin:Pe,y2Min:w,columnSummary:Le,xAxisTitle:me,yAxisTitle:u,y2AxisTitle:Ze,tooltipTitle:ie,chartAreaHeight:xe,chartType:ge,yCount:Vt,y2Count:ol})),t(95,Gi=yi(m,L));let Rl;if(W?t(96,Ei={type:_e,logBase:ye,position:"top",axisLabel:{show:I,hideOverlap:!0,showMaxLabel:!0,formatter($){return Di($,Ve,si)},margin:4},min:Pe,max:je,scale:qe,splitLine:{show:Be},axisLine:{show:z,onZero:!1},axisTick:{show:ze},boundaryGap:!1,z:2}):t(96,Ei={type:oe,min:de,max:ce,tooltip:{show:!0,position:"inside",formatter($){if($.isTruncated())return $.name}},splitLine:{show:Ne},axisLine:{show:re},axisTick:{show:De},axisLabel:{show:Ie,hideOverlap:!0,showMaxLabel:oe==="category"||oe==="value",formatter:oe==="time"||oe==="category"?!1:function($){return Di($,ft,Hi)},margin:6},scale:!0,z:2}),W?t(97,vt={type:oe,inverse:"true",splitLine:{show:Ne},axisLine:{show:re},axisTick:{show:De},axisLabel:{show:Ie,hideOverlap:!0},scale:!0,min:de,max:ce,z:2}):(t(97,vt={type:_e,logBase:ye,splitLine:{show:Be},axisLine:{show:z,onZero:!1},axisTick:{show:ze},axisLabel:{show:I,hideOverlap:!0,margin:4,formatter($){return Di($,Ve,si)},color:P?S==="true"?o[0]:S!=="false"?S:void 0:void 0},name:u,nameLocation:"end",nameTextStyle:{align:"left",verticalAlign:"top",padding:[0,5,0,0],color:P?S==="true"?o[0]:S!=="false"?S:void 0:void 0},nameGap:6,min:Pe,max:je,scale:qe,boundaryGap:["0%","1%"],z:2}),Rl={type:"value",show:!1,alignTicks:!0,splitLine:{show:it},axisLine:{show:rt,onZero:!1},axisTick:{show:tt},axisLabel:{show:ot,hideOverlap:!0,margin:4,formatter($){return Di($,ht,Ti)},color:c==="true"?o[di]:c!=="false"?c:void 0},name:Ze,nameLocation:"end",nameTextStyle:{align:"right",verticalAlign:"top",padding:[0,0,0,5],color:c==="true"?o[di]:c!=="false"?c:void 0},nameGap:6,min:w,max:Ft,scale:yt,boundaryGap:["0%","1%"],z:2},t(97,vt=[vt,Rl])),xe){if(t(47,xe=Number(xe)),isNaN(xe))throw Error("chartAreaHeight must be a number");if(xe<=0)throw Error("chartAreaHeight must be a positive number")}else t(47,xe=180);t(100,ri=!!ae),t(101,Ht=!!fe),t(102,Vi=Je*(ee!==null||typeof M=="object"&&M.length>1)),t(103,Yi=u!==""&&W),t(104,Xi=me!==""&&!W),t(105,Ki=15),t(106,Qi=13),t(107,Zi=6*Ht),t(108,Ji=ri*Ki+Ht*Qi+Zi*Math.max(ri,Ht)),t(109,pi=10),t(110,xi=10),t(111,$i=14),t(112,el=14),t(113,Gt=15),t(113,Gt=Gt*Vi),t(114,oi=7),t(114,oi=oi*Math.max(ri,Ht)),t(115,ai=Ji+oi),t(116,Ai=ai+Gt+el*Yi+pi),t(117,Li=Xi*$i+xi),t(121,ll=8),t(123,Oi=1),W&&(t(122,nl=Gi.length),t(123,Oi=Math.max(1,nl/ll))),t(118,tl=xe*Oi+Ai+Li),t(119,il=ai+Gt+7),t(15,El=tl+"px"),t(13,sl="100%"),t(120,jt=W?u:me),jt!==""&&t(120,jt=jt+" →"),t(98,ji={id:"horiz-axis-title",type:"text",style:{text:jt,textAlign:"right",fill:h.colors["base-content-muted"]},cursor:"auto",right:W?"2%":"3%",top:W?il:null,bottom:W?null:"2%"}),t(99,Wi={title:{text:ae,subtext:fe,subtextStyle:{width:sl}},tooltip:{trigger:"axis",show:!0,formatter($){let Xt,Kt,Qt,Ii;if(al>1){Kt=$[0].value[W?1:0],Xt=`<span id="tooltip" style='font-weight: 600;'>${pe(Kt,ft)}</span>`;for(let Ot=$.length-1;Ot>=0;Ot--)$[Ot].seriesName!=="stackTotal"&&(Qt=$[Ot].value[W?0:1],Xt=Xt+`<br> <span style='font-size: 11px;'>${$[Ot].marker} ${$[Ot].seriesName}<span/><span style='float:right; margin-left: 10px; font-size: 12px;'>${pe(Qt,In($[Ot].componentIndex,Vt,ol)===0?Ve:ht)}</span>`)}else oe==="value"?(Kt=$[0].value[W?1:0],Qt=$[0].value[W?0:1],Ii=$[0].seriesName,Xt=`<span id="tooltip" style='font-weight: 600;'>${St(L,ft)}: </span><span style='float:right; margin-left: 10px;'>${pe(Kt,ft)}</span><br/><span style='font-weight: 600;'>${St(Ii,Ve)}: </span><span style='float:right; margin-left: 10px;'>${pe(Qt,Ve)}</span>`):(Kt=$[0].value[W?1:0],Qt=$[0].value[W?0:1],Ii=$[0].seriesName,Xt=`<span id="tooltip" style='font-weight: 600;'>${pe(Kt,ft)}</span><br/><span>${St(Ii,Ve)}: </span><span style='float:right; margin-left: 10px;'>${pe(Qt,Ve)}</span>`);return Xt},confine:!0,axisPointer:{type:"shadow"},extraCssText:'box-shadow: 0 3px 6px rgba(0,0,0,.15); box-shadow: 0 2px 4px rgba(0,0,0,.12); z-index: 1; font-feature-settings: "cv02", "tnum";',order:"valueDesc"},legend:{show:Je,type:"scroll",top:ai,padding:[0,0,0,0],data:[]},grid:{left:Bi??(W?"1%":"0.8%"),right:qi??(W?"4%":"3%"),bottom:Li,top:Ai,containLabel:!0},xAxis:Ei,yAxis:vt,series:[],animation:!0,graphic:ji,color:o}),Q.update(()=>Wi)}catch(Vt){if(t(14,fi=Vt.message),console.error("\x1B[31m%s\x1B[0m",`Error in ${ge}: ${Vt.message}`),es)throw fi;x.update(di=>({...di,error:fi}))}i.$$.dirty[0]&1},ml(Sl,x),ml(Cl,Q),[m,F,te,W,gi,ki,q,ae,ge,ti,ii,y,Tl,sl,fi,El,r,s,n,l,E,Q,Z,Nn,L,M,oe,me,re,De,Ne,Ie,Ee,ue,u,z,ze,Be,I,qe,Ze,rt,tt,it,ot,yt,Je,xe,li,P,ee,X,ie,fe,j,ne,Ae,he,de,ce,_e,ye,Pe,je,We,et,w,Ft,bt,Pt,Et,zt,Bt,qt,gt,Bi,qi,se,H,Te,Le,wi,Si,Ut,Ui,ni,ut,vi,ft,Ve,ht,Ci,Hi,si,Ti,Gi,Ei,vt,ji,Wi,ri,Ht,Vi,Yi,Xi,Ki,Qi,Zi,Ji,pi,xi,$i,el,Gt,oi,ai,Ai,Li,tl,il,jt,ll,nl,Oi,At,Wt,ct,ui,at,rl,Lt,o,h,c,S,A,B]}class kr extends Ke{constructor(e){super(),Qe(this,e,gr,br,Xe,{data:0,queryID:6,x:24,y:25,y2:49,series:50,size:51,tooltipTitle:52,showAllXAxisLabels:1,printEchartsConfig:2,swapXY:3,title:7,subtitle:53,chartType:8,bubble:54,hist:55,boxplot:56,xType:26,xAxisTitle:27,xBaseline:28,xTickMarks:29,xGridlines:30,xAxisLabels:31,sort:32,xFmt:57,xMin:58,xMax:59,yLog:33,yType:60,yLogBase:61,yAxisTitle:34,yBaseline:35,yTickMarks:36,yGridlines:37,yAxisLabels:38,yMin:62,yMax:63,yScale:39,yFmt:64,yAxisColor:65,y2AxisTitle:40,y2Baseline:41,y2TickMarks:42,y2Gridlines:43,y2AxisLabels:44,y2Min:66,y2Max:67,y2Scale:45,y2Fmt:68,y2AxisColor:69,sizeFmt:70,colorPalette:71,legend:46,echartsOptions:9,seriesOptions:10,seriesColors:72,stackType:73,stacked100:74,chartAreaHeight:47,renderer:11,downloadableData:4,downloadableImage:5,connectGroup:12,leftPadding:75,rightPadding:76,xLabelWrap:48},null,[-1,-1,-1,-1,-1])}}function wr(i){let e;const t=i[7].default,l=Ni(t,i,i[8],null);return{c(){l&&l.c()},l(n){l&&l.l(n)},m(n,s){l&&l.m(n,s),e=!0},p(n,s){l&&l.p&&(!e||s&256)&&Fi(l,t,n,n[8],e?zi(t,n[8],s,null):Pi(n[8]),null)},i(n){e||(N(l,n),e=!0)},o(n){v(l,n),e=!1},d(n){l&&l.d(n)}}}function Sr(i){let e,t;const l=[i[5],{data:mt.isQuery(i[11])?Array.from(i[11]):i[11]},{queryID:i[6]}];let n={$$slots:{default:[wr]},$$scope:{ctx:i}};for(let s=0;s<l.length;s+=1)n=ci(n,l[s]);return e=new kr({props:n}),{c(){Ce(e.$$.fragment)},l(s){Se(e.$$.fragment,s)},m(s,r){we(e,s,r),t=!0},p(s,r){const o=r&2144?is(l,[r&32&&ls(s[5]),r&2048&&{data:mt.isQuery(s[11])?Array.from(s[11]):s[11]},r&64&&{queryID:s[6]}]):{};r&256&&(o.$$scope={dirty:r,ctx:s}),e.$set(o)},i(s){t||(N(e.$$.fragment,s),t=!0)},o(s){v(e.$$.fragment,s),t=!1},d(s){ke(e,s)}}}function Cr(i){let e,t;return e=new ns({props:{slot:"empty",emptyMessage:i[2],emptySet:i[1],chartType:i[5].chartType,isInitial:i[4]}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n&4&&(s.emptyMessage=l[2]),n&2&&(s.emptySet=l[1]),n&32&&(s.chartType=l[5].chartType),n&16&&(s.isInitial=l[4]),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function Tr(i){let e,t;return e=new Tn({props:{slot:"error",title:i[5].chartType,error:i[11].error.message}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n&32&&(s.title=l[5].chartType),n&2048&&(s.error=l[11].error.message),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function Er(i){let e,t;return e=new ts({props:{data:i[0],height:i[3],$$slots:{error:[Tr,({loaded:l})=>({11:l}),({loaded:l})=>l?2048:0],empty:[Cr],default:[Sr,({loaded:l})=>({11:l}),({loaded:l})=>l?2048:0]},$$scope:{ctx:i}}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,[n]){const s={};n&1&&(s.data=l[0]),n&8&&(s.height=l[3]),n&2358&&(s.$$scope={dirty:n,ctx:l}),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function Ar(i,e,t){let l,{$$slots:n={},$$scope:s}=e,{data:r}=e;const o=mt.isQuery(r)?r.hash:void 0;let a=(r==null?void 0:r.hash)===o,{emptySet:f=void 0}=e,{emptyMessage:h=void 0}=e,{height:c=200}=e,g=r==null?void 0:r.id;return i.$$set=C=>{t(10,e=ci(ci({},e),cl(C))),"data"in C&&t(0,r=C.data),"emptySet"in C&&t(1,f=C.emptySet),"emptyMessage"in C&&t(2,h=C.emptyMessage),"height"in C&&t(3,c=C.height),"$$scope"in C&&t(8,s=C.$$scope)},i.$$.update=()=>{i.$$.dirty&1&&t(4,a=(r==null?void 0:r.hash)===o),t(5,l={...Object.fromEntries(Object.entries(e).filter(([,C])=>C!==void 0))})},e=cl(e),[r,f,h,c,a,l,g,n,s]}class Dn extends Ke{constructor(e){super(),Qe(this,e,Ar,Er,Xe,{data:0,emptySet:1,emptyMessage:2,height:3})}}function Mn(i,e,t,l,n,s,r,o,a,f,h=void 0,c=void 0,g=void 0,C=void 0){function S(m,q,L,M){let P={name:q,data:m,yAxisIndex:L};return P={...M,...P},P}let d,T,E,B=[],A,x,Q,Z,G;function D(m,q){const L=[];function M(ee){return typeof ee>"u"}function P(ee,X){M(ee)||(Array.isArray(ee)?ee.forEach(ie=>L.push([ie,X])):L.push([ee,X]))}return P(m,0),P(q,1),L}let R=D(t,g);if(l!=null&&R.length===1)for(Z=yi(i,l),d=0;d<Z.length;d++){if(x=i.filter(m=>m[l]===Z[d]),n?A=x.map(m=>[m[R[0][0]],o?m[e].toString():m[e]]):A=x.map(m=>[o?m[e].toString():m[e],m[R[0][0]]]),h){let m=x.map(q=>q[h]);A.forEach((q,L)=>q.push(m[L]))}if(c){let m=x.map(q=>q[c]);A.forEach((q,L)=>q.push(m[L]))}Q=Z[d]??"null",G=R[0][1],E=S(A,Q,G,s),B.push(E)}if(l!=null&&R.length>1)for(Z=yi(i,l),d=0;d<Z.length;d++)for(x=i.filter(m=>m[l]===Z[d]),T=0;T<R.length;T++){if(n?A=x.map(m=>[m[R[T][0]],o?m[e].toString():m[e]]):A=x.map(m=>[o?m[e].toString():m[e],m[R[T][0]]]),h){let m=x.map(q=>q[h]);A.forEach((q,L)=>q.push(m[L]))}if(c){let m=x.map(q=>q[c]);A.forEach((q,L)=>q.push(m[L]))}Q=(Z[d]??"null")+" - "+a[R[T][0]].title,G=R[T][1],E=S(A,Q,G,s),B.push(E)}if(l==null&&R.length>1)for(d=0;d<R.length;d++){if(n?A=i.map(m=>[m[R[d][0]],o?m[e].toString():m[e]]):A=i.map(m=>[o?m[e].toString():m[e],m[R[d][0]]]),h){let m=i.map(q=>q[h]);A.forEach((q,L)=>q.push(m[L]))}if(c){let m=i.map(q=>q[c]);A.forEach((q,L)=>q.push(m[L]))}Q=a[R[d][0]].title,G=R[d][1],E=S(A,Q,G,s),B.push(E)}if(l==null&&R.length===1){if(n?A=i.map(m=>[m[R[0][0]],o?m[e].toString():m[e]]):A=i.map(m=>[o?m[e].toString():m[e],m[R[0][0]]]),h){let m=i.map(q=>q[h]);A.forEach((q,L)=>q.push(m[L]))}if(c){let m=i.map(q=>q[c]);A.forEach((q,L)=>q.push(m[L]))}Q=a[R[0][0]].title,G=R[0][1],E=S(A,Q,G,s),B.push(E)}return f&&B.sort((m,q)=>f.indexOf(m.name)-f.indexOf(q.name)),C&&B.forEach(m=>{m.name=ss(m.name,C)}),B}function cn(i,e){let t={};if(typeof e=="object")for(let l=0;l<e.length;l++)t[e[l]]=0;else t[e]=0;return i=It(i,An(t)),i}function Lr(i){let e=[];for(let t=1;t<i.length;t++)e.push(i[t]-i[t-1]);return e}function Rn(i,e){return(typeof i!="number"||isNaN(i))&&(i=0),(typeof e!="number"||isNaN(e))&&(e=0),i=Math.abs(i),e=Math.abs(e),e<=.01?i:Rn(e,i%e)}function Or(i,e){if(!Array.isArray(i))throw new TypeError("Cannot calculate extent of non-array value.");let t,l;for(const n of i)typeof n=="number"&&(t===void 0?n>=n&&(t=l=n):(t>n&&(t=n),l<n&&(l=n)));return[t,l]}function Ir(i,e){let[t,l]=Or(i);const n=[];let s=t;for(;s<=l;)n.push(Math.round((s+Number.EPSILON)*1e8)/1e8),s+=e;return n}function Dr(i){if(i.length<=1)return;i.sort(function(t,l){return t-l}),i=i.map(function(t){return t*1e8}),i=Lr(i);let e=i.reduce((t,l)=>Rn(t,l))/1e8;return e=Math.round((e+Number.EPSILON)*1e8)/1e8,e}function yl(i,e,t,l,n=!1,s=!1){var C;let r=!1;const o=i.map(S=>Object.assign({},S,{[e]:S[e]instanceof Date?(r=!0,S[e].toISOString()):S[e]})).filter(S=>S[e]!==void 0&&S[e]!==null),a=Array.from(o).reduce((S,d)=>(d[e]instanceof Date&&(d[e]=d[e].toISOString(),r=!0),l?(S[d[l]??"null"]||(S[d[l]??"null"]=[]),S[d[l]??"null"].push(d)):(S.default||(S.default=[]),S.default.push(d)),S),{}),f={};let h;const c=((C=o.find(S=>S&&S[e]!==null&&S[e]!==void 0))==null?void 0:C[e])??null;switch(typeof c){case"object":throw c===null?new Error(`Column '${e}' is entirely null. Column must contain at least one non-null value.`):new Error("Unexpected object property, expected string, date, or number");case"number":if(h=yi(o,e),s){const S=Dr(h);f[e]=Ir(h,S)}break;case"string":h=yi(o,e),f[e]=h;break}const g=[];for(const S of Object.values(a)){const d=l?{[l]:null}:{};if(n)if(t instanceof Array)for(let E=0;E<t.length;E++)d[t[E]]=0;else d[t]=0;else if(t instanceof Array)for(let E=0;E<t.length;E++)d[t[E]]=null;else d[t]=null;l&&(f[l]=l);const T=[];Object.keys(f).length===0?T.push(Wl([e],d)):T.push(Wl(f,d)),g.push(It(S,...T))}return r?g.flat().map(S=>({...S,[e]:new Date(S[e])})):g.flat()}function Mr(i,e,t){let l,n,s,r,o,a,f,h,c,g,C,S,d,T,E=be,B=()=>(E(),E=st(s,u=>t(38,T=u)),s),A,x=be,Q=()=>(x(),x=st(n,u=>t(39,A=u)),n),Z,G=be,D=()=>(G(),G=st(l,u=>t(40,Z=u)),l),R;i.$$.on_destroy.push(()=>E()),i.$$.on_destroy.push(()=>x()),i.$$.on_destroy.push(()=>G());let m=hi(Sl);$e(i,m,u=>t(41,R=u));let q=hi(Cl);const{resolveColor:L}=_t();let{y:M=void 0}=e;const P=!!M;let{series:ee=void 0}=e;const X=!!ee;let{options:ie=void 0}=e,{name:F=void 0}=e,{type:te="stacked"}=e,{fillColor:se=void 0}=e,{lineColor:H=void 0}=e,{fillOpacity:W=void 0}=e,{line:ae=!0}=e,{markers:fe=!1}=e,{markerShape:ge="circle"}=e,{markerSize:j=8}=e,{handleMissing:ne="gap"}=e,{step:Ae=!1}=e,{stepPosition:Te="end"}=e,{labels:oe=!1}=e,{labelSize:me=11}=e,{labelPosition:re="top"}=e,{labelColor:De=void 0}=e,{labelFmt:Ne=void 0}=e,Ie;Ne&&(Ie=dt(Ne));let{showAllLabels:Ee=!1}=e,{seriesOrder:he=void 0}=e,{seriesLabelFmt:de=void 0}=e,ce;const ue={above:"top",below:"bottom",middle:"inside"},_e={above:"right",below:"left",middle:"inside"};let ye=a?"right":"top";return wn(()=>{q.update(u=>(u.tooltip={...u.tooltip,order:"seriesDesc"},a?(u.yAxis={...u.yAxis,...d.xAxis},u.xAxis={...u.xAxis,...d.yAxis}):(u.yAxis[0]={...u.yAxis[0],...d.yAxis},u.xAxis={...u.xAxis,...d.xAxis}),te==="stacked100"&&(a?u.xAxis={...u.xAxis,max:1}:u.yAxis[0]={...u.yAxis[0],max:1}),oe&&(u.axisPointer={triggerEmphasis:!1}),u))}),i.$$set=u=>{"y"in u&&t(4,M=u.y),"series"in u&&t(5,ee=u.series),"options"in u&&t(12,ie=u.options),"name"in u&&t(6,F=u.name),"type"in u&&t(13,te=u.type),"fillColor"in u&&t(14,se=u.fillColor),"lineColor"in u&&t(15,H=u.lineColor),"fillOpacity"in u&&t(16,W=u.fillOpacity),"line"in u&&t(7,ae=u.line),"markers"in u&&t(8,fe=u.markers),"markerShape"in u&&t(17,ge=u.markerShape),"markerSize"in u&&t(18,j=u.markerSize),"handleMissing"in u&&t(19,ne=u.handleMissing),"step"in u&&t(9,Ae=u.step),"stepPosition"in u&&t(20,Te=u.stepPosition),"labels"in u&&t(10,oe=u.labels),"labelSize"in u&&t(21,me=u.labelSize),"labelPosition"in u&&t(11,re=u.labelPosition),"labelColor"in u&&t(22,De=u.labelColor),"labelFmt"in u&&t(23,Ne=u.labelFmt),"showAllLabels"in u&&t(24,Ee=u.showAllLabels),"seriesOrder"in u&&t(25,he=u.seriesOrder),"seriesLabelFmt"in u&&t(26,de=u.seriesLabelFmt)},i.$$.update=()=>{i.$$.dirty[0]&16384&&D(t(2,l=L(se))),i.$$.dirty[0]&32768&&Q(t(1,n=L(H))),i.$$.dirty[0]&128&&t(7,ae=ae==="true"||ae===!0),i.$$.dirty[0]&256&&t(8,fe=fe==="true"||fe===!0),i.$$.dirty[0]&512&&t(9,Ae=Ae==="true"||Ae===!0),i.$$.dirty[0]&1024&&t(10,oe=oe==="true"||oe===!0),i.$$.dirty[0]&4194304&&B(t(0,s=L(De))),i.$$.dirty[1]&1024&&t(36,r=R.data),i.$$.dirty[1]&1024&&t(35,o=R.x),i.$$.dirty[0]&16|i.$$.dirty[1]&1024&&t(4,M=P?M:R.y),i.$$.dirty[1]&1024&&t(29,a=R.swapXY),i.$$.dirty[1]&1024&&t(37,f=R.yFormat),i.$$.dirty[1]&1024&&t(30,h=R.xType),i.$$.dirty[1]&1024&&t(33,c=R.xMismatch),i.$$.dirty[1]&1024&&t(32,g=R.columnSummary),i.$$.dirty[0]&32|i.$$.dirty[1]&1024&&t(5,ee=X?ee:R.series),i.$$.dirty[0]&1073741936|i.$$.dirty[1]&50&&(!ee&&typeof M!="object"?t(6,F=F??St(M,g[M].title)):(t(28,ce="area"),t(36,r=yl(r,o,M,ee,!1,h==="value")),t(36,r=cn(r,M)),t(30,h=h==="value"?"category":h))),i.$$.dirty[0]&524304|i.$$.dirty[1]&32&&ne==="zero"&&t(36,r=cn(r,M)),i.$$.dirty[0]&536872960&&t(11,re=(a?_e[re]:ue[re])??ye),i.$$.dirty[0]&960434048|i.$$.dirty[1]&960&&t(34,C={type:"line",stack:ce,areaStyle:{color:Z,opacity:W},connectNulls:ne==="connect",lineStyle:{width:ae?1:0,color:A},label:{show:oe,formatter(u){return u.value[a?0:1]===0?"":pe(u.value[a?0:1],Ie??f)},fontSize:me,color:T,position:re,padding:3},labelLayout:{hideOverlap:!Ee},emphasis:{focus:"series"},showSymbol:oe||fe,symbol:ge,symbolSize:oe&&!fe?0:j,step:Ae?Te:!1}),i.$$.dirty[0]&637534320|i.$$.dirty[1]&62&&t(31,S=Mn(r,o,M,ee,a,C,F,c,g,he,void 0,void 0,void 0,de)),i.$$.dirty[1]&1&&q.update(u=>(u.series.push(...S),u.legend.data.push(...S.map(z=>z.name.toString())),u)),i.$$.dirty[0]&4096&&ie&&q.update(u=>({...u,...ie})),i.$$.dirty[0]&1073741824&&(d={yAxis:{boundaryGap:["0%","1%"]},xAxis:{boundaryGap:["4%","4%"],type:h}})},[s,n,l,m,M,ee,F,ae,fe,Ae,oe,re,ie,te,se,H,W,ge,j,ne,Te,me,De,Ne,Ee,he,de,Ie,ce,a,h,S,g,c,C,o,r,f,T,A,Z,R]}class Rr extends Ke{constructor(e){super(),Qe(this,e,Mr,null,Xe,{y:4,series:5,options:12,name:6,type:13,fillColor:14,lineColor:15,fillOpacity:16,line:7,markers:8,markerShape:17,markerSize:18,handleMissing:19,step:9,stepPosition:20,labels:10,labelSize:21,labelPosition:11,labelColor:22,labelFmt:23,showAllLabels:24,seriesOrder:25,seriesLabelFmt:26},null,[-1,-1])}}function Nr(i){let e,t,l;e=new Rr({props:{line:i[28],fillColor:i[59],lineColor:i[58],fillOpacity:i[29],handleMissing:i[34],type:i[38],step:i[35],stepPosition:i[36],markers:i[31],markerShape:i[32],markerSize:i[33],labels:i[39],labelSize:i[40],labelPosition:i[41],labelColor:i[56],labelFmt:i[42],showAllLabels:i[43],seriesOrder:i[49],seriesLabelFmt:i[51]}});const n=i[66].default,s=Ni(n,i,i[67],null);return{c(){Ce(e.$$.fragment),t=p(),s&&s.c()},l(r){Se(e.$$.fragment,r),t=J(r),s&&s.l(r)},m(r,o){we(e,r,o),O(r,t,o),s&&s.m(r,o),l=!0},p(r,o){const a={};o[0]&268435456&&(a.line=r[28]),o[1]&268435456&&(a.fillColor=r[59]),o[1]&134217728&&(a.lineColor=r[58]),o[0]&536870912&&(a.fillOpacity=r[29]),o[1]&8&&(a.handleMissing=r[34]),o[1]&128&&(a.type=r[38]),o[1]&16&&(a.step=r[35]),o[1]&32&&(a.stepPosition=r[36]),o[1]&1&&(a.markers=r[31]),o[1]&2&&(a.markerShape=r[32]),o[1]&4&&(a.markerSize=r[33]),o[1]&256&&(a.labels=r[39]),o[1]&512&&(a.labelSize=r[40]),o[1]&1024&&(a.labelPosition=r[41]),o[1]&33554432&&(a.labelColor=r[56]),o[1]&2048&&(a.labelFmt=r[42]),o[1]&4096&&(a.showAllLabels=r[43]),o[1]&262144&&(a.seriesOrder=r[49]),o[1]&1048576&&(a.seriesLabelFmt=r[51]),e.$set(a),s&&s.p&&(!l||o[2]&32)&&Fi(s,n,r,r[67],l?zi(n,r[67],o,null):Pi(r[67]),null)},i(r){l||(N(e.$$.fragment,r),N(s,r),l=!0)},o(r){v(e.$$.fragment,r),v(s,r),l=!1},d(r){r&&_(t),ke(e,r),s&&s.d(r)}}}function Fr(i){let e,t;return e=new Dn({props:{data:i[3],x:i[4],y:i[5],xFmt:i[11],yFmt:i[10],series:i[6],xType:i[7],yLog:i[8],yLogBase:i[9],legend:i[14],xAxisTitle:i[15],yAxisTitle:i[16],xGridlines:i[17],yGridlines:i[18],xAxisLabels:i[19],yAxisLabels:i[20],xBaseline:i[21],yBaseline:i[22],xTickMarks:i[23],yTickMarks:i[24],yMin:i[25],yMax:i[26],yScale:i[27],title:i[12],subtitle:i[13],chartType:Pr,sort:i[37],stackType:i[38],stacked100:i[60],chartAreaHeight:i[30],colorPalette:i[57],echartsOptions:i[44],seriesOptions:i[45],printEchartsConfig:i[0],emptySet:i[46],emptyMessage:i[47],renderer:i[48],downloadableData:i[1],downloadableImage:i[2],connectGroup:i[50],seriesColors:i[55],leftPadding:i[52],rightPadding:i[53],xLabelWrap:i[54],$$slots:{default:[Nr]},$$scope:{ctx:i}}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n[0]&8&&(s.data=l[3]),n[0]&16&&(s.x=l[4]),n[0]&32&&(s.y=l[5]),n[0]&2048&&(s.xFmt=l[11]),n[0]&1024&&(s.yFmt=l[10]),n[0]&64&&(s.series=l[6]),n[0]&128&&(s.xType=l[7]),n[0]&256&&(s.yLog=l[8]),n[0]&512&&(s.yLogBase=l[9]),n[0]&16384&&(s.legend=l[14]),n[0]&32768&&(s.xAxisTitle=l[15]),n[0]&65536&&(s.yAxisTitle=l[16]),n[0]&131072&&(s.xGridlines=l[17]),n[0]&262144&&(s.yGridlines=l[18]),n[0]&524288&&(s.xAxisLabels=l[19]),n[0]&1048576&&(s.yAxisLabels=l[20]),n[0]&2097152&&(s.xBaseline=l[21]),n[0]&4194304&&(s.yBaseline=l[22]),n[0]&8388608&&(s.xTickMarks=l[23]),n[0]&16777216&&(s.yTickMarks=l[24]),n[0]&33554432&&(s.yMin=l[25]),n[0]&67108864&&(s.yMax=l[26]),n[0]&134217728&&(s.yScale=l[27]),n[0]&4096&&(s.title=l[12]),n[0]&8192&&(s.subtitle=l[13]),n[1]&64&&(s.sort=l[37]),n[1]&128&&(s.stackType=l[38]),n[0]&1073741824&&(s.chartAreaHeight=l[30]),n[1]&67108864&&(s.colorPalette=l[57]),n[1]&8192&&(s.echartsOptions=l[44]),n[1]&16384&&(s.seriesOptions=l[45]),n[0]&1&&(s.printEchartsConfig=l[0]),n[1]&32768&&(s.emptySet=l[46]),n[1]&65536&&(s.emptyMessage=l[47]),n[1]&131072&&(s.renderer=l[48]),n[0]&2&&(s.downloadableData=l[1]),n[0]&4&&(s.downloadableImage=l[2]),n[1]&524288&&(s.connectGroup=l[50]),n[1]&16777216&&(s.seriesColors=l[55]),n[1]&2097152&&(s.leftPadding=l[52]),n[1]&4194304&&(s.rightPadding=l[53]),n[1]&8388608&&(s.xLabelWrap=l[54]),n[0]&805306368|n[1]&437526463|n[2]&32&&(s.$$scope={dirty:n,ctx:l}),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}let Pr="Area Chart";function zr(i,e,t){let l,n,s,r,o,{$$slots:a={},$$scope:f}=e;const{resolveColor:h,resolveColorsObject:c,resolveColorPalette:g}=_t();let{data:C=void 0}=e,{x:S=void 0}=e,{y:d=void 0}=e,{series:T=void 0}=e,{xType:E=void 0}=e,{yLog:B=void 0}=e,{yLogBase:A=void 0}=e,{yFmt:x=void 0}=e,{xFmt:Q=void 0}=e,{title:Z=void 0}=e,{subtitle:G=void 0}=e,{legend:D=void 0}=e,{xAxisTitle:R=void 0}=e,{yAxisTitle:m=void 0}=e,{xGridlines:q=void 0}=e,{yGridlines:L=void 0}=e,{xAxisLabels:M=void 0}=e,{yAxisLabels:P=void 0}=e,{xBaseline:ee=void 0}=e,{yBaseline:X=void 0}=e,{xTickMarks:ie=void 0}=e,{yTickMarks:F=void 0}=e,{yMin:te=void 0}=e,{yMax:se=void 0}=e,{yScale:H=void 0}=e,{line:W=void 0}=e,{fillColor:ae=void 0}=e,{lineColor:fe=void 0}=e,{fillOpacity:ge=void 0}=e,{chartAreaHeight:j=void 0}=e,{markers:ne=void 0}=e,{markerShape:Ae=void 0}=e,{markerSize:Te=void 0}=e,{handleMissing:oe=void 0}=e,{step:me=void 0}=e,{stepPosition:re=void 0}=e,{sort:De=void 0}=e,{type:Ne="stacked"}=e,Ie=Ne==="stacked100",{colorPalette:Ee="default"}=e,{labels:he=void 0}=e,{labelSize:de=void 0}=e,{labelPosition:ce=void 0}=e,{labelColor:ue=void 0}=e,{labelFmt:_e=void 0}=e,{showAllLabels:ye=void 0}=e,{echartsOptions:u=void 0}=e,{seriesOptions:z=void 0}=e,{printEchartsConfig:ze=!1}=e,{emptySet:Be=void 0}=e,{emptyMessage:I=void 0}=e,{renderer:Pe=void 0}=e,{downloadableData:je=void 0}=e,{downloadableImage:qe=void 0}=e,{seriesColors:We=void 0}=e,{seriesOrder:et=void 0}=e,{connectGroup:Ze=void 0}=e,{seriesLabelFmt:rt=void 0}=e,{leftPadding:tt=void 0}=e,{rightPadding:it=void 0}=e,{xLabelWrap:ot=void 0}=e;return i.$$set=w=>{"data"in w&&t(3,C=w.data),"x"in w&&t(4,S=w.x),"y"in w&&t(5,d=w.y),"series"in w&&t(6,T=w.series),"xType"in w&&t(7,E=w.xType),"yLog"in w&&t(8,B=w.yLog),"yLogBase"in w&&t(9,A=w.yLogBase),"yFmt"in w&&t(10,x=w.yFmt),"xFmt"in w&&t(11,Q=w.xFmt),"title"in w&&t(12,Z=w.title),"subtitle"in w&&t(13,G=w.subtitle),"legend"in w&&t(14,D=w.legend),"xAxisTitle"in w&&t(15,R=w.xAxisTitle),"yAxisTitle"in w&&t(16,m=w.yAxisTitle),"xGridlines"in w&&t(17,q=w.xGridlines),"yGridlines"in w&&t(18,L=w.yGridlines),"xAxisLabels"in w&&t(19,M=w.xAxisLabels),"yAxisLabels"in w&&t(20,P=w.yAxisLabels),"xBaseline"in w&&t(21,ee=w.xBaseline),"yBaseline"in w&&t(22,X=w.yBaseline),"xTickMarks"in w&&t(23,ie=w.xTickMarks),"yTickMarks"in w&&t(24,F=w.yTickMarks),"yMin"in w&&t(25,te=w.yMin),"yMax"in w&&t(26,se=w.yMax),"yScale"in w&&t(27,H=w.yScale),"line"in w&&t(28,W=w.line),"fillColor"in w&&t(61,ae=w.fillColor),"lineColor"in w&&t(62,fe=w.lineColor),"fillOpacity"in w&&t(29,ge=w.fillOpacity),"chartAreaHeight"in w&&t(30,j=w.chartAreaHeight),"markers"in w&&t(31,ne=w.markers),"markerShape"in w&&t(32,Ae=w.markerShape),"markerSize"in w&&t(33,Te=w.markerSize),"handleMissing"in w&&t(34,oe=w.handleMissing),"step"in w&&t(35,me=w.step),"stepPosition"in w&&t(36,re=w.stepPosition),"sort"in w&&t(37,De=w.sort),"type"in w&&t(38,Ne=w.type),"colorPalette"in w&&t(63,Ee=w.colorPalette),"labels"in w&&t(39,he=w.labels),"labelSize"in w&&t(40,de=w.labelSize),"labelPosition"in w&&t(41,ce=w.labelPosition),"labelColor"in w&&t(64,ue=w.labelColor),"labelFmt"in w&&t(42,_e=w.labelFmt),"showAllLabels"in w&&t(43,ye=w.showAllLabels),"echartsOptions"in w&&t(44,u=w.echartsOptions),"seriesOptions"in w&&t(45,z=w.seriesOptions),"printEchartsConfig"in w&&t(0,ze=w.printEchartsConfig),"emptySet"in w&&t(46,Be=w.emptySet),"emptyMessage"in w&&t(47,I=w.emptyMessage),"renderer"in w&&t(48,Pe=w.renderer),"downloadableData"in w&&t(1,je=w.downloadableData),"downloadableImage"in w&&t(2,qe=w.downloadableImage),"seriesColors"in w&&t(65,We=w.seriesColors),"seriesOrder"in w&&t(49,et=w.seriesOrder),"connectGroup"in w&&t(50,Ze=w.connectGroup),"seriesLabelFmt"in w&&t(51,rt=w.seriesLabelFmt),"leftPadding"in w&&t(52,tt=w.leftPadding),"rightPadding"in w&&t(53,it=w.rightPadding),"xLabelWrap"in w&&t(54,ot=w.xLabelWrap),"$$scope"in w&&t(67,f=w.$$scope)},i.$$.update=()=>{i.$$.dirty[1]&1073741824&&t(59,l=h(ae)),i.$$.dirty[2]&1&&t(58,n=h(fe)),i.$$.dirty[2]&2&&t(57,s=g(Ee)),i.$$.dirty[2]&4&&t(56,r=h(ue)),i.$$.dirty[0]&1&&t(0,ze=Oe(ze)),i.$$.dirty[0]&2&&t(1,je=Oe(je)),i.$$.dirty[0]&4&&t(2,qe=Oe(qe)),i.$$.dirty[2]&8&&t(55,o=c(We))},[ze,je,qe,C,S,d,T,E,B,A,x,Q,Z,G,D,R,m,q,L,M,P,ee,X,ie,F,te,se,H,W,ge,j,ne,Ae,Te,oe,me,re,De,Ne,he,de,ce,_e,ye,u,z,Be,I,Pe,et,Ze,rt,tt,it,ot,o,r,s,n,l,Ie,ae,fe,Ee,ue,We,a,f]}class Br extends Ke{constructor(e){super(),Qe(this,e,zr,Fr,Xe,{data:3,x:4,y:5,series:6,xType:7,yLog:8,yLogBase:9,yFmt:10,xFmt:11,title:12,subtitle:13,legend:14,xAxisTitle:15,yAxisTitle:16,xGridlines:17,yGridlines:18,xAxisLabels:19,yAxisLabels:20,xBaseline:21,yBaseline:22,xTickMarks:23,yTickMarks:24,yMin:25,yMax:26,yScale:27,line:28,fillColor:61,lineColor:62,fillOpacity:29,chartAreaHeight:30,markers:31,markerShape:32,markerSize:33,handleMissing:34,step:35,stepPosition:36,sort:37,type:38,colorPalette:63,labels:39,labelSize:40,labelPosition:41,labelColor:64,labelFmt:42,showAllLabels:43,echartsOptions:44,seriesOptions:45,printEchartsConfig:0,emptySet:46,emptyMessage:47,renderer:48,downloadableData:1,downloadableImage:2,seriesColors:65,seriesOrder:49,connectGroup:50,seriesLabelFmt:51,leftPadding:52,rightPadding:53,xLabelWrap:54},null,[-1,-1,-1])}}function qr(i,e,t){let l,n,s,r,o,a,f,h,c,g,C,S,d,T,E,B,A=be,x=()=>(A(),A=st(l,I=>t(44,B=I)),l),Q,Z=be,G=()=>(Z(),Z=st(n,I=>t(45,Q=I)),n),D;i.$$.on_destroy.push(()=>A()),i.$$.on_destroy.push(()=>Z());let R=hi(Sl);$e(i,R,I=>t(46,D=I));let m=hi(Cl);const{resolveColor:q}=_t();let{y:L=void 0}=e;const M=!!L;let{y2:P=void 0}=e;const ee=!!P;let{series:X=void 0}=e;const ie=!!X;let{options:F=void 0}=e,{name:te=void 0}=e,{lineColor:se=void 0}=e,{lineWidth:H=2}=e,{lineType:W="solid"}=e,{lineOpacity:ae=void 0}=e,{markers:fe=!1}=e,{markerShape:ge="circle"}=e,{markerSize:j=8}=e,{labels:ne=!1}=e,{labelSize:Ae=11}=e,{labelPosition:Te="top"}=e,{labelColor:oe=void 0}=e,{labelFmt:me=void 0}=e,re;me&&(re=dt(me));let{yLabelFmt:De=void 0}=e,Ne;De&&(Ne=dt(De));let{y2LabelFmt:Ie=void 0}=e,Ee;Ie&&(Ee=dt(Ie));let{y2SeriesType:he=void 0}=e,{showAllLabels:de=!1}=e,{handleMissing:ce="gap"}=e,{step:ue=!1}=e,{stepPosition:_e="end"}=e,{seriesOrder:ye=void 0}=e,{seriesLabelFmt:u=void 0}=e;const z={above:"top",below:"bottom",middle:"inside"},ze={above:"right",below:"left",middle:"inside"};let Be=o?"right":"top";return wn(()=>{m.update(I=>{if(o)I.yAxis={...I.yAxis,...E.xAxis},I.xAxis={...I.xAxis,...E.yAxis};else if(I.yAxis[0]={...I.yAxis[0],...E.yAxis},I.xAxis={...I.xAxis,...E.xAxis},P&&(I.yAxis[1]={...I.yAxis[1],show:!0},["line","bar","scatter"].includes(he)))for(let Pe=0;Pe<c;Pe++)I.series[h+Pe].type=he;return ne&&(I.axisPointer={triggerEmphasis:!1}),I})}),i.$$set=I=>{"y"in I&&t(3,L=I.y),"y2"in I&&t(4,P=I.y2),"series"in I&&t(5,X=I.series),"options"in I&&t(12,F=I.options),"name"in I&&t(6,te=I.name),"lineColor"in I&&t(13,se=I.lineColor),"lineWidth"in I&&t(14,H=I.lineWidth),"lineType"in I&&t(15,W=I.lineType),"lineOpacity"in I&&t(16,ae=I.lineOpacity),"markers"in I&&t(7,fe=I.markers),"markerShape"in I&&t(17,ge=I.markerShape),"markerSize"in I&&t(18,j=I.markerSize),"labels"in I&&t(8,ne=I.labels),"labelSize"in I&&t(19,Ae=I.labelSize),"labelPosition"in I&&t(9,Te=I.labelPosition),"labelColor"in I&&t(20,oe=I.labelColor),"labelFmt"in I&&t(21,me=I.labelFmt),"yLabelFmt"in I&&t(22,De=I.yLabelFmt),"y2LabelFmt"in I&&t(23,Ie=I.y2LabelFmt),"y2SeriesType"in I&&t(24,he=I.y2SeriesType),"showAllLabels"in I&&t(10,de=I.showAllLabels),"handleMissing"in I&&t(25,ce=I.handleMissing),"step"in I&&t(11,ue=I.step),"stepPosition"in I&&t(26,_e=I.stepPosition),"seriesOrder"in I&&t(27,ye=I.seriesOrder),"seriesLabelFmt"in I&&t(28,u=I.seriesLabelFmt)},i.$$.update=()=>{if(i.$$.dirty[0]&8192&&x(t(1,l=q(se))),i.$$.dirty[0]&128&&t(7,fe=Oe(fe)),i.$$.dirty[0]&256&&t(8,ne=Oe(ne)),i.$$.dirty[0]&1048576&&G(t(0,n=q(oe))),i.$$.dirty[0]&1024&&t(10,de=Oe(de)),i.$$.dirty[0]&2048&&t(11,ue=Oe(ue)),i.$$.dirty[1]&32768&&t(41,s=D.data),i.$$.dirty[1]&32768&&t(40,r=D.x),i.$$.dirty[0]&8|i.$$.dirty[1]&32768&&t(3,L=M?L:D.y),i.$$.dirty[0]&16|i.$$.dirty[1]&32768&&t(4,P=ee?P:D.y2),i.$$.dirty[1]&32768&&t(34,o=D.swapXY),i.$$.dirty[1]&32768&&t(43,a=D.yFormat),i.$$.dirty[1]&32768&&t(42,f=D.y2Format),i.$$.dirty[1]&32768&&t(32,h=D.yCount),i.$$.dirty[1]&32768&&t(33,c=D.y2Count),i.$$.dirty[1]&32768&&t(35,g=D.xType),i.$$.dirty[1]&32768&&t(38,C=D.xMismatch),i.$$.dirty[1]&32768&&t(37,S=D.columnSummary),i.$$.dirty[0]&32|i.$$.dirty[1]&32768&&t(5,X=ie?X:D.series),i.$$.dirty[0]&104|i.$$.dirty[1]&1600)if(!X&&typeof L!="object")t(6,te=te??St(L,S[L].title));else try{t(41,s=yl(s,r,L,X))}catch(I){console.warn("Failed to complete data",{e:I}),t(41,s=[])}if(i.$$.dirty[0]&33554472|i.$$.dirty[1]&1536&&ce==="zero")try{t(41,s=yl(s,r,L,X,!0))}catch(I){console.warn("Failed to complete data",{e:I}),t(41,s=[])}i.$$.dirty[0]&512|i.$$.dirty[1]&8&&t(9,Te=(o?ze[Te]:z[Te])??Be),i.$$.dirty[0]&1712312192|i.$$.dirty[1]&30735&&t(39,d={type:"line",label:{show:ne,formatter(I){return I.value[o?0:1]===0?"":pe(I.value[o?0:1],[Ne??re??a,Ee??re??f][In(I.componentIndex,h,c)])},fontSize:Ae,color:Q,position:Te,padding:3},labelLayout:{hideOverlap:!de},connectNulls:ce==="connect",emphasis:{focus:"series",endLabel:{show:!1},lineStyle:{opacity:1,width:3}},lineStyle:{width:parseInt(H),type:W,opacity:ae},itemStyle:{color:B,opacity:ae},showSymbol:ne||fe,symbol:ge,symbolSize:ne&&!fe?0:j,step:ue?_e:!1}),i.$$.dirty[0]&402653304|i.$$.dirty[1]&1992&&t(36,T=Mn(s,r,L,X,o,d,te,C,S,ye,void 0,void 0,P,u)),i.$$.dirty[1]&32&&m.update(I=>(I.series.push(...T),I.legend.data.push(...T.map(Pe=>Pe.name.toString())),I)),i.$$.dirty[0]&4096&&F&&m.update(I=>({...I,...F})),i.$$.dirty[1]&16&&(E={yAxis:{boundaryGap:["0%","1%"]},xAxis:{boundaryGap:[g==="time"?"2%":"0%","2%"]}})},[n,l,R,L,P,X,te,fe,ne,Te,de,ue,F,se,H,W,ae,ge,j,Ae,oe,me,De,Ie,he,ce,_e,ye,u,re,Ne,Ee,h,c,o,g,T,S,C,d,r,s,f,a,B,Q,D]}class Ur extends Ke{constructor(e){super(),Qe(this,e,qr,null,Xe,{y:3,y2:4,series:5,options:12,name:6,lineColor:13,lineWidth:14,lineType:15,lineOpacity:16,markers:7,markerShape:17,markerSize:18,labels:8,labelSize:19,labelPosition:9,labelColor:20,labelFmt:21,yLabelFmt:22,y2LabelFmt:23,y2SeriesType:24,showAllLabels:10,handleMissing:25,step:11,stepPosition:26,seriesOrder:27,seriesLabelFmt:28},null,[-1,-1])}}function vr(i){let e,t,l;e=new Ur({props:{lineColor:i[73],lineWidth:i[38],lineOpacity:i[37],lineType:i[36],markers:i[40],markerShape:i[41],markerSize:i[42],handleMissing:i[43],step:i[44],stepPosition:i[45],labels:i[47],labelSize:i[48],labelPosition:i[49],labelColor:i[71],labelFmt:i[50],yLabelFmt:i[51],y2LabelFmt:i[52],showAllLabels:i[53],y2SeriesType:i[8],seriesOrder:i[62],seriesLabelFmt:i[64]}});const n=i[80].default,s=Ni(n,i,i[81],null);return{c(){Ce(e.$$.fragment),t=p(),s&&s.c()},l(r){Se(e.$$.fragment,r),t=J(r),s&&s.l(r)},m(r,o){we(e,r,o),O(r,t,o),s&&s.m(r,o),l=!0},p(r,o){const a={};o[2]&2048&&(a.lineColor=r[73]),o[1]&128&&(a.lineWidth=r[38]),o[1]&64&&(a.lineOpacity=r[37]),o[1]&32&&(a.lineType=r[36]),o[1]&512&&(a.markers=r[40]),o[1]&1024&&(a.markerShape=r[41]),o[1]&2048&&(a.markerSize=r[42]),o[1]&4096&&(a.handleMissing=r[43]),o[1]&8192&&(a.step=r[44]),o[1]&16384&&(a.stepPosition=r[45]),o[1]&65536&&(a.labels=r[47]),o[1]&131072&&(a.labelSize=r[48]),o[1]&262144&&(a.labelPosition=r[49]),o[2]&512&&(a.labelColor=r[71]),o[1]&524288&&(a.labelFmt=r[50]),o[1]&1048576&&(a.yLabelFmt=r[51]),o[1]&2097152&&(a.y2LabelFmt=r[52]),o[1]&4194304&&(a.showAllLabels=r[53]),o[0]&256&&(a.y2SeriesType=r[8]),o[2]&1&&(a.seriesOrder=r[62]),o[2]&4&&(a.seriesLabelFmt=r[64]),e.$set(a),s&&s.p&&(!l||o[2]&524288)&&Fi(s,n,r,r[81],l?zi(n,r[81],o,null):Pi(r[81]),null)},i(r){l||(N(e.$$.fragment,r),N(s,r),l=!0)},o(r){v(e.$$.fragment,r),v(s,r),l=!1},d(r){r&&_(t),ke(e,r),s&&s.d(r)}}}function Hr(i){let e,t;return e=new Dn({props:{data:i[0],x:i[1],y:i[2],y2:i[3],xFmt:i[10],yFmt:i[9],y2Fmt:i[11],series:i[4],xType:i[5],yLog:i[6],yLogBase:i[7],legend:i[14],xAxisTitle:i[15],yAxisTitle:i[16],y2AxisTitle:i[17],xGridlines:i[18],yGridlines:i[19],y2Gridlines:i[20],xAxisLabels:i[21],yAxisLabels:i[22],y2AxisLabels:i[23],xBaseline:i[24],yBaseline:i[25],y2Baseline:i[26],xTickMarks:i[27],yTickMarks:i[28],y2TickMarks:i[29],yAxisColor:i[70],y2AxisColor:i[69],yMin:i[30],yMax:i[31],yScale:i[32],y2Min:i[33],y2Max:i[34],y2Scale:i[35],title:i[12],subtitle:i[13],chartType:"Line Chart",sort:i[46],chartAreaHeight:i[39],colorPalette:i[72],echartsOptions:i[54],seriesOptions:i[55],printEchartsConfig:i[56],emptySet:i[57],emptyMessage:i[58],renderer:i[59],downloadableData:i[60],downloadableImage:i[61],connectGroup:i[63],seriesColors:i[68],leftPadding:i[65],rightPadding:i[66],xLabelWrap:i[67],$$slots:{default:[vr]},$$scope:{ctx:i}}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n[0]&1&&(s.data=l[0]),n[0]&2&&(s.x=l[1]),n[0]&4&&(s.y=l[2]),n[0]&8&&(s.y2=l[3]),n[0]&1024&&(s.xFmt=l[10]),n[0]&512&&(s.yFmt=l[9]),n[0]&2048&&(s.y2Fmt=l[11]),n[0]&16&&(s.series=l[4]),n[0]&32&&(s.xType=l[5]),n[0]&64&&(s.yLog=l[6]),n[0]&128&&(s.yLogBase=l[7]),n[0]&16384&&(s.legend=l[14]),n[0]&32768&&(s.xAxisTitle=l[15]),n[0]&65536&&(s.yAxisTitle=l[16]),n[0]&131072&&(s.y2AxisTitle=l[17]),n[0]&262144&&(s.xGridlines=l[18]),n[0]&524288&&(s.yGridlines=l[19]),n[0]&1048576&&(s.y2Gridlines=l[20]),n[0]&2097152&&(s.xAxisLabels=l[21]),n[0]&4194304&&(s.yAxisLabels=l[22]),n[0]&8388608&&(s.y2AxisLabels=l[23]),n[0]&16777216&&(s.xBaseline=l[24]),n[0]&33554432&&(s.yBaseline=l[25]),n[0]&67108864&&(s.y2Baseline=l[26]),n[0]&134217728&&(s.xTickMarks=l[27]),n[0]&268435456&&(s.yTickMarks=l[28]),n[0]&536870912&&(s.y2TickMarks=l[29]),n[2]&256&&(s.yAxisColor=l[70]),n[2]&128&&(s.y2AxisColor=l[69]),n[0]&1073741824&&(s.yMin=l[30]),n[1]&1&&(s.yMax=l[31]),n[1]&2&&(s.yScale=l[32]),n[1]&4&&(s.y2Min=l[33]),n[1]&8&&(s.y2Max=l[34]),n[1]&16&&(s.y2Scale=l[35]),n[0]&4096&&(s.title=l[12]),n[0]&8192&&(s.subtitle=l[13]),n[1]&32768&&(s.sort=l[46]),n[1]&256&&(s.chartAreaHeight=l[39]),n[2]&1024&&(s.colorPalette=l[72]),n[1]&8388608&&(s.echartsOptions=l[54]),n[1]&16777216&&(s.seriesOptions=l[55]),n[1]&33554432&&(s.printEchartsConfig=l[56]),n[1]&67108864&&(s.emptySet=l[57]),n[1]&134217728&&(s.emptyMessage=l[58]),n[1]&268435456&&(s.renderer=l[59]),n[1]&536870912&&(s.downloadableData=l[60]),n[1]&1073741824&&(s.downloadableImage=l[61]),n[2]&2&&(s.connectGroup=l[63]),n[2]&64&&(s.seriesColors=l[68]),n[2]&8&&(s.leftPadding=l[65]),n[2]&16&&(s.rightPadding=l[66]),n[2]&32&&(s.xLabelWrap=l[67]),n[0]&256|n[1]&8355552|n[2]&526853&&(s.$$scope={dirty:n,ctx:l}),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function Gr(i,e,t){let l,n,s,r,o,a,{$$slots:f={},$$scope:h}=e;const{resolveColor:c,resolveColorsObject:g,resolveColorPalette:C}=_t();let{data:S=void 0}=e,{x:d=void 0}=e,{y:T=void 0}=e,{y2:E=void 0}=e,{series:B=void 0}=e,{xType:A=void 0}=e,{yLog:x=void 0}=e,{yLogBase:Q=void 0}=e,{y2SeriesType:Z=void 0}=e,{yFmt:G=void 0}=e,{xFmt:D=void 0}=e,{y2Fmt:R=void 0}=e,{title:m=void 0}=e,{subtitle:q=void 0}=e,{legend:L=void 0}=e,{xAxisTitle:M=void 0}=e,{yAxisTitle:P=E?"true":void 0}=e,{y2AxisTitle:ee=E?"true":void 0}=e,{xGridlines:X=void 0}=e,{yGridlines:ie=void 0}=e,{y2Gridlines:F=void 0}=e,{xAxisLabels:te=void 0}=e,{yAxisLabels:se=void 0}=e,{y2AxisLabels:H=void 0}=e,{xBaseline:W=void 0}=e,{yBaseline:ae=void 0}=e,{y2Baseline:fe=void 0}=e,{xTickMarks:ge=void 0}=e,{yTickMarks:j=void 0}=e,{y2TickMarks:ne=void 0}=e,{yMin:Ae=void 0}=e,{yMax:Te=void 0}=e,{yScale:oe=void 0}=e,{y2Min:me=void 0}=e,{y2Max:re=void 0}=e,{y2Scale:De=void 0}=e,{lineColor:Ne=void 0}=e,{lineType:Ie=void 0}=e,{lineOpacity:Ee=void 0}=e,{lineWidth:he=void 0}=e,{chartAreaHeight:de=void 0}=e,{markers:ce=void 0}=e,{markerShape:ue=void 0}=e,{markerSize:_e=void 0}=e,{handleMissing:ye=void 0}=e,{step:u=void 0}=e,{stepPosition:z=void 0}=e,{sort:ze=void 0}=e,{colorPalette:Be="default"}=e,{labels:I=void 0}=e,{labelSize:Pe=void 0}=e,{labelPosition:je=void 0}=e,{labelColor:qe=void 0}=e,{labelFmt:We=void 0}=e,{yLabelFmt:et=void 0}=e,{y2LabelFmt:Ze=void 0}=e,{showAllLabels:rt=void 0}=e,{yAxisColor:tt=void 0}=e,{y2AxisColor:it=void 0}=e,{echartsOptions:ot=void 0}=e,{seriesOptions:w=void 0}=e,{printEchartsConfig:Ft=!1}=e,{emptySet:yt=void 0}=e,{emptyMessage:bt=void 0}=e,{renderer:Pt=void 0}=e,{downloadableData:Et=void 0}=e,{downloadableImage:zt=void 0}=e,{seriesColors:Je=void 0}=e,{seriesOrder:ti=void 0}=e,{connectGroup:ii=void 0}=e,{seriesLabelFmt:Bt=void 0}=e,{leftPadding:qt=void 0}=e,{rightPadding:gt=void 0}=e,{xLabelWrap:xe=void 0}=e;return i.$$set=y=>{"data"in y&&t(0,S=y.data),"x"in y&&t(1,d=y.x),"y"in y&&t(2,T=y.y),"y2"in y&&t(3,E=y.y2),"series"in y&&t(4,B=y.series),"xType"in y&&t(5,A=y.xType),"yLog"in y&&t(6,x=y.yLog),"yLogBase"in y&&t(7,Q=y.yLogBase),"y2SeriesType"in y&&t(8,Z=y.y2SeriesType),"yFmt"in y&&t(9,G=y.yFmt),"xFmt"in y&&t(10,D=y.xFmt),"y2Fmt"in y&&t(11,R=y.y2Fmt),"title"in y&&t(12,m=y.title),"subtitle"in y&&t(13,q=y.subtitle),"legend"in y&&t(14,L=y.legend),"xAxisTitle"in y&&t(15,M=y.xAxisTitle),"yAxisTitle"in y&&t(16,P=y.yAxisTitle),"y2AxisTitle"in y&&t(17,ee=y.y2AxisTitle),"xGridlines"in y&&t(18,X=y.xGridlines),"yGridlines"in y&&t(19,ie=y.yGridlines),"y2Gridlines"in y&&t(20,F=y.y2Gridlines),"xAxisLabels"in y&&t(21,te=y.xAxisLabels),"yAxisLabels"in y&&t(22,se=y.yAxisLabels),"y2AxisLabels"in y&&t(23,H=y.y2AxisLabels),"xBaseline"in y&&t(24,W=y.xBaseline),"yBaseline"in y&&t(25,ae=y.yBaseline),"y2Baseline"in y&&t(26,fe=y.y2Baseline),"xTickMarks"in y&&t(27,ge=y.xTickMarks),"yTickMarks"in y&&t(28,j=y.yTickMarks),"y2TickMarks"in y&&t(29,ne=y.y2TickMarks),"yMin"in y&&t(30,Ae=y.yMin),"yMax"in y&&t(31,Te=y.yMax),"yScale"in y&&t(32,oe=y.yScale),"y2Min"in y&&t(33,me=y.y2Min),"y2Max"in y&&t(34,re=y.y2Max),"y2Scale"in y&&t(35,De=y.y2Scale),"lineColor"in y&&t(74,Ne=y.lineColor),"lineType"in y&&t(36,Ie=y.lineType),"lineOpacity"in y&&t(37,Ee=y.lineOpacity),"lineWidth"in y&&t(38,he=y.lineWidth),"chartAreaHeight"in y&&t(39,de=y.chartAreaHeight),"markers"in y&&t(40,ce=y.markers),"markerShape"in y&&t(41,ue=y.markerShape),"markerSize"in y&&t(42,_e=y.markerSize),"handleMissing"in y&&t(43,ye=y.handleMissing),"step"in y&&t(44,u=y.step),"stepPosition"in y&&t(45,z=y.stepPosition),"sort"in y&&t(46,ze=y.sort),"colorPalette"in y&&t(75,Be=y.colorPalette),"labels"in y&&t(47,I=y.labels),"labelSize"in y&&t(48,Pe=y.labelSize),"labelPosition"in y&&t(49,je=y.labelPosition),"labelColor"in y&&t(76,qe=y.labelColor),"labelFmt"in y&&t(50,We=y.labelFmt),"yLabelFmt"in y&&t(51,et=y.yLabelFmt),"y2LabelFmt"in y&&t(52,Ze=y.y2LabelFmt),"showAllLabels"in y&&t(53,rt=y.showAllLabels),"yAxisColor"in y&&t(77,tt=y.yAxisColor),"y2AxisColor"in y&&t(78,it=y.y2AxisColor),"echartsOptions"in y&&t(54,ot=y.echartsOptions),"seriesOptions"in y&&t(55,w=y.seriesOptions),"printEchartsConfig"in y&&t(56,Ft=y.printEchartsConfig),"emptySet"in y&&t(57,yt=y.emptySet),"emptyMessage"in y&&t(58,bt=y.emptyMessage),"renderer"in y&&t(59,Pt=y.renderer),"downloadableData"in y&&t(60,Et=y.downloadableData),"downloadableImage"in y&&t(61,zt=y.downloadableImage),"seriesColors"in y&&t(79,Je=y.seriesColors),"seriesOrder"in y&&t(62,ti=y.seriesOrder),"connectGroup"in y&&t(63,ii=y.connectGroup),"seriesLabelFmt"in y&&t(64,Bt=y.seriesLabelFmt),"leftPadding"in y&&t(65,qt=y.leftPadding),"rightPadding"in y&&t(66,gt=y.rightPadding),"xLabelWrap"in y&&t(67,xe=y.xLabelWrap),"$$scope"in y&&t(81,h=y.$$scope)},i.$$.update=()=>{i.$$.dirty[2]&4096&&t(73,l=c(Ne)),i.$$.dirty[2]&8192&&t(72,n=C(Be)),i.$$.dirty[2]&16384&&t(71,s=c(qe)),i.$$.dirty[2]&32768&&t(70,r=c(tt)),i.$$.dirty[2]&65536&&t(69,o=c(it)),i.$$.dirty[2]&131072&&t(68,a=g(Je))},[S,d,T,E,B,A,x,Q,Z,G,D,R,m,q,L,M,P,ee,X,ie,F,te,se,H,W,ae,fe,ge,j,ne,Ae,Te,oe,me,re,De,Ie,Ee,he,de,ce,ue,_e,ye,u,z,ze,I,Pe,je,We,et,Ze,rt,ot,w,Ft,yt,bt,Pt,Et,zt,ti,ii,Bt,qt,gt,xe,a,o,r,s,n,l,Ne,Be,qe,tt,it,Je,f,h]}class Jt extends Ke{constructor(e){super(),Qe(this,e,Gr,Hr,Xe,{data:0,x:1,y:2,y2:3,series:4,xType:5,yLog:6,yLogBase:7,y2SeriesType:8,yFmt:9,xFmt:10,y2Fmt:11,title:12,subtitle:13,legend:14,xAxisTitle:15,yAxisTitle:16,y2AxisTitle:17,xGridlines:18,yGridlines:19,y2Gridlines:20,xAxisLabels:21,yAxisLabels:22,y2AxisLabels:23,xBaseline:24,yBaseline:25,y2Baseline:26,xTickMarks:27,yTickMarks:28,y2TickMarks:29,yMin:30,yMax:31,yScale:32,y2Min:33,y2Max:34,y2Scale:35,lineColor:74,lineType:36,lineOpacity:37,lineWidth:38,chartAreaHeight:39,markers:40,markerShape:41,markerSize:42,handleMissing:43,step:44,stepPosition:45,sort:46,colorPalette:75,labels:47,labelSize:48,labelPosition:49,labelColor:76,labelFmt:50,yLabelFmt:51,y2LabelFmt:52,showAllLabels:53,yAxisColor:77,y2AxisColor:78,echartsOptions:54,seriesOptions:55,printEchartsConfig:56,emptySet:57,emptyMessage:58,renderer:59,downloadableData:60,downloadableImage:61,seriesColors:79,seriesOrder:62,connectGroup:63,seriesLabelFmt:64,leftPadding:65,rightPadding:66,xLabelWrap:67},null,[-1,-1,-1])}}function jr(i){return{c(){this.h()},l(e){this.h()},h(){document.title="Evidence"},m:be,p:be,d:be}}function Wr(i){let e,t,l,n,s;return document.title=e=Fe.title,{c(){t=p(),l=Y("meta"),n=p(),s=Y("meta"),this.h()},l(r){t=J(r),l=V(r,"META",{property:!0,content:!0}),n=J(r),s=V(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o;k(l,"property","og:title"),k(l,"content",((r=Fe.og)==null?void 0:r.title)??Fe.title),k(s,"name","twitter:title"),k(s,"content",((o=Fe.og)==null?void 0:o.title)??Fe.title)},m(r,o){O(r,t,o),O(r,l,o),O(r,n,o),O(r,s,o)},p(r,o){o&0&&e!==(e=Fe.title)&&(document.title=e)},d(r){r&&(_(t),_(l),_(n),_(s))}}}function Vr(i){var s,r;let e,t,l=(Fe.description||((s=Fe.og)==null?void 0:s.description))&&Yr(),n=((r=Fe.og)==null?void 0:r.image)&&Xr();return{c(){l&&l.c(),e=p(),n&&n.c(),t=Ge()},l(o){l&&l.l(o),e=J(o),n&&n.l(o),t=Ge()},m(o,a){l&&l.m(o,a),O(o,e,a),n&&n.m(o,a),O(o,t,a)},p(o,a){var f,h;(Fe.description||(f=Fe.og)!=null&&f.description)&&l.p(o,a),(h=Fe.og)!=null&&h.image&&n.p(o,a)},d(o){o&&(_(e),_(t)),l&&l.d(o),n&&n.d(o)}}}function Yr(i){let e,t,l,n,s;return{c(){e=Y("meta"),t=p(),l=Y("meta"),n=p(),s=Y("meta"),this.h()},l(r){e=V(r,"META",{name:!0,content:!0}),t=J(r),l=V(r,"META",{property:!0,content:!0}),n=J(r),s=V(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o,a;k(e,"name","description"),k(e,"content",Fe.description??((r=Fe.og)==null?void 0:r.description)),k(l,"property","og:description"),k(l,"content",((o=Fe.og)==null?void 0:o.description)??Fe.description),k(s,"name","twitter:description"),k(s,"content",((a=Fe.og)==null?void 0:a.description)??Fe.description)},m(r,o){O(r,e,o),O(r,t,o),O(r,l,o),O(r,n,o),O(r,s,o)},p:be,d(r){r&&(_(e),_(t),_(l),_(n),_(s))}}}function Xr(i){let e,t,l;return{c(){e=Y("meta"),t=p(),l=Y("meta"),this.h()},l(n){e=V(n,"META",{property:!0,content:!0}),t=J(n),l=V(n,"META",{name:!0,content:!0}),this.h()},h(){var n,s;k(e,"property","og:image"),k(e,"content",vl((n=Fe.og)==null?void 0:n.image)),k(l,"name","twitter:image"),k(l,"content",vl((s=Fe.og)==null?void 0:s.image))},m(n,s){O(n,e,s),O(n,t,s),O(n,l,s)},p:be,d(n){n&&(_(e),_(t),_(l))}}}function mn(i){let e,t;return e=new ei({props:{queryID:"household_size_totals",queryResult:i[0]}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n[0]&1&&(s.queryResult=l[0]),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function _n(i){let e,t;return e=new ei({props:{queryID:"household_size_weekend_comparison",queryResult:i[1]}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n[0]&2&&(s.queryResult=l[1]),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function yn(i){let e,t;return e=new ei({props:{queryID:"estimated_individuals_over_time",queryResult:i[2]}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n[0]&4&&(s.queryResult=l[2]),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function bn(i){let e,t;return e=new ei({props:{queryID:"household_mix_over_time",queryResult:i[3]}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n[0]&8&&(s.queryResult=l[3]),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function gn(i){let e,t;return e=new ei({props:{queryID:"large_households_over_time",queryResult:i[4]}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n[0]&16&&(s.queryResult=l[4]),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function kn(i){let e,t;return e=new ei({props:{queryID:"day_statistics",queryResult:i[5]}}),{c(){Ce(e.$$.fragment)},l(l){Se(e.$$.fragment,l)},m(l,n){we(e,l,n),t=!0},p(l,n){const s={};n[0]&32&&(s.queryResult=l[5]),e.$set(s)},i(l){t||(N(e.$$.fragment,l),t=!0)},o(l){v(e.$$.fragment,l),t=!1},d(l){ke(e,l)}}}function Kr(i){let e,t,l,n,s,r,o='<a href="#saturday-vs-sunday">Saturday vs Sunday</a>',a,f,h,c,g,C,S='<a href="#overall-demand">Overall Demand</a>',d,T,E,B,A,x="Estimated individuals = sum of household size times household count at that size.",Q,Z,G='<a href="#household-mix">Household Mix</a>',D,R,m,q,L,M,P,ee='<a href="#household-mix-spread">Household Mix Spread</a>',X,ie,F,te,se='<a href="#large-household-watch">Large Household Watch</a>',H,W,ae,fe,ge,j,ne,Ae='<a href="#summary-statistics">Summary Statistics</a>',Te,oe,me,re;function De(u,z){return typeof Fe<"u"&&Fe.title?Wr:jr}let Ie=De()(i),Ee=typeof Fe=="object"&&Vr(),he=i[0]&&mn(i),de=i[1]&&_n(i);c=new Jt({props:{data:i[1],title:"Saturday vs Sunday Household Size Total",x:"weekend_start",xType:"date",y:"households",series:"day_name",legend:"true",markers:"true"}});let ce=i[2]&&yn(i);E=new Jt({props:{data:i[2],title:"Estimated Individuals Represented Over Time",x:"report_day",xType:"date",y:"estimated_individuals"}});let ue=i[3]&&bn(i);m=new Jt({props:{data:i[3],title:"Household Mix Raw Counts",x:"report_day",xType:"date",y:"households",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}}),L=new Jt({props:{data:i[3],title:"Household Mix 4-Week Rolling Average",x:"report_day",xType:"date",y:"rolling_4wk_households",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}}),ie=new Br({props:{data:i[3],title:"Household Mix Spread",x:"report_day",xType:"date",y:"households",yFmt:"pct0",series:"household_bucket",type:"stacked100",legend:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}});let _e=i[4]&&gn(i);ae=new Jt({props:{data:i[4],title:"Large Households 7+ Over Time",x:"report_day",xType:"date",y:"households",lineColor:"#CC79A7",markers:"true"}}),ge=new Jt({props:{data:i[4],title:"Large Households 7+ 4-Week Rolling Average",x:"report_day",xType:"date",y:"rolling_4wk_households",lineColor:"#CC79A7"}});let ye=i[5]&&kn(i);return me=new rs({props:{data:i[5]}}),{c(){e=p(),Ie.c(),t=Y("meta"),l=Y("meta"),Ee&&Ee.c(),n=Ge(),s=p(),r=Y("h2"),r.innerHTML=o,a=p(),he&&he.c(),f=p(),de&&de.c(),h=p(),Ce(c.$$.fragment),g=p(),C=Y("h2"),C.innerHTML=S,d=p(),ce&&ce.c(),T=p(),Ce(E.$$.fragment),B=p(),A=Y("p"),A.textContent=x,Q=p(),Z=Y("h2"),Z.innerHTML=G,D=p(),ue&&ue.c(),R=p(),Ce(m.$$.fragment),q=p(),Ce(L.$$.fragment),M=p(),P=Y("h3"),P.innerHTML=ee,X=p(),Ce(ie.$$.fragment),F=p(),te=Y("h2"),te.innerHTML=se,H=p(),_e&&_e.c(),W=p(),Ce(ae.$$.fragment),fe=p(),Ce(ge.$$.fragment),j=p(),ne=Y("h2"),ne.innerHTML=Ae,Te=p(),ye&&ye.c(),oe=p(),Ce(me.$$.fragment),this.h()},l(u){e=J(u);const z=Hn("svelte-2igo1p",document.head);Ie.l(z),t=V(z,"META",{name:!0,content:!0}),l=V(z,"META",{name:!0,content:!0}),Ee&&Ee.l(z),n=Ge(),z.forEach(_),s=J(u),r=V(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),nt(r)!=="svelte-qd0o8q"&&(r.innerHTML=o),a=J(u),he&&he.l(u),f=J(u),de&&de.l(u),h=J(u),Se(c.$$.fragment,u),g=J(u),C=V(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),nt(C)!=="svelte-1615bps"&&(C.innerHTML=S),d=J(u),ce&&ce.l(u),T=J(u),Se(E.$$.fragment,u),B=J(u),A=V(u,"P",{class:!0,"data-svelte-h":!0}),nt(A)!=="svelte-a5p4uo"&&(A.textContent=x),Q=J(u),Z=V(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),nt(Z)!=="svelte-181db9f"&&(Z.innerHTML=G),D=J(u),ue&&ue.l(u),R=J(u),Se(m.$$.fragment,u),q=J(u),Se(L.$$.fragment,u),M=J(u),P=V(u,"H3",{class:!0,id:!0,"data-svelte-h":!0}),nt(P)!=="svelte-4ta6ne"&&(P.innerHTML=ee),X=J(u),Se(ie.$$.fragment,u),F=J(u),te=V(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),nt(te)!=="svelte-1y5qdhr"&&(te.innerHTML=se),H=J(u),_e&&_e.l(u),W=J(u),Se(ae.$$.fragment,u),fe=J(u),Se(ge.$$.fragment,u),j=J(u),ne=V(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),nt(ne)!=="svelte-19tv9wp"&&(ne.innerHTML=Ae),Te=J(u),ye&&ye.l(u),oe=J(u),Se(me.$$.fragment,u),this.h()},h(){k(t,"name","twitter:card"),k(t,"content","summary_large_image"),k(l,"name","twitter:site"),k(l,"content","@evidence_dev"),k(r,"class","markdown"),k(r,"id","saturday-vs-sunday"),k(C,"class","markdown"),k(C,"id","overall-demand"),k(A,"class","markdown"),k(Z,"class","markdown"),k(Z,"id","household-mix"),k(P,"class","markdown"),k(P,"id","household-mix-spread"),k(te,"class","markdown"),k(te,"id","large-household-watch"),k(ne,"class","markdown"),k(ne,"id","summary-statistics")},m(u,z){O(u,e,z),Ie.m(document.head,null),K(document.head,t),K(document.head,l),Ee&&Ee.m(document.head,null),K(document.head,n),O(u,s,z),O(u,r,z),O(u,a,z),he&&he.m(u,z),O(u,f,z),de&&de.m(u,z),O(u,h,z),we(c,u,z),O(u,g,z),O(u,C,z),O(u,d,z),ce&&ce.m(u,z),O(u,T,z),we(E,u,z),O(u,B,z),O(u,A,z),O(u,Q,z),O(u,Z,z),O(u,D,z),ue&&ue.m(u,z),O(u,R,z),we(m,u,z),O(u,q,z),we(L,u,z),O(u,M,z),O(u,P,z),O(u,X,z),we(ie,u,z),O(u,F,z),O(u,te,z),O(u,H,z),_e&&_e.m(u,z),O(u,W,z),we(ae,u,z),O(u,fe,z),we(ge,u,z),O(u,j,z),O(u,ne,z),O(u,Te,z),ye&&ye.m(u,z),O(u,oe,z),we(me,u,z),re=!0},p(u,z){Ie.p(u,z),typeof Fe=="object"&&Ee.p(u,z),u[0]?he?(he.p(u,z),z[0]&1&&N(he,1)):(he=mn(u),he.c(),N(he,1),he.m(f.parentNode,f)):he&&(Ue(),v(he,1,1,()=>{he=null}),ve()),u[1]?de?(de.p(u,z),z[0]&2&&N(de,1)):(de=_n(u),de.c(),N(de,1),de.m(h.parentNode,h)):de&&(Ue(),v(de,1,1,()=>{de=null}),ve());const ze={};z[0]&2&&(ze.data=u[1]),c.$set(ze),u[2]?ce?(ce.p(u,z),z[0]&4&&N(ce,1)):(ce=yn(u),ce.c(),N(ce,1),ce.m(T.parentNode,T)):ce&&(Ue(),v(ce,1,1,()=>{ce=null}),ve());const Be={};z[0]&4&&(Be.data=u[2]),E.$set(Be),u[3]?ue?(ue.p(u,z),z[0]&8&&N(ue,1)):(ue=bn(u),ue.c(),N(ue,1),ue.m(R.parentNode,R)):ue&&(Ue(),v(ue,1,1,()=>{ue=null}),ve());const I={};z[0]&8&&(I.data=u[3]),m.$set(I);const Pe={};z[0]&8&&(Pe.data=u[3]),L.$set(Pe);const je={};z[0]&8&&(je.data=u[3]),ie.$set(je),u[4]?_e?(_e.p(u,z),z[0]&16&&N(_e,1)):(_e=gn(u),_e.c(),N(_e,1),_e.m(W.parentNode,W)):_e&&(Ue(),v(_e,1,1,()=>{_e=null}),ve());const qe={};z[0]&16&&(qe.data=u[4]),ae.$set(qe);const We={};z[0]&16&&(We.data=u[4]),ge.$set(We),u[5]?ye?(ye.p(u,z),z[0]&32&&N(ye,1)):(ye=kn(u),ye.c(),N(ye,1),ye.m(oe.parentNode,oe)):ye&&(Ue(),v(ye,1,1,()=>{ye=null}),ve());const et={};z[0]&32&&(et.data=u[5]),me.$set(et)},i(u){re||(N(he),N(de),N(c.$$.fragment,u),N(ce),N(E.$$.fragment,u),N(ue),N(m.$$.fragment,u),N(L.$$.fragment,u),N(ie.$$.fragment,u),N(_e),N(ae.$$.fragment,u),N(ge.$$.fragment,u),N(ye),N(me.$$.fragment,u),re=!0)},o(u){v(he),v(de),v(c.$$.fragment,u),v(ce),v(E.$$.fragment,u),v(ue),v(m.$$.fragment,u),v(L.$$.fragment,u),v(ie.$$.fragment,u),v(_e),v(ae.$$.fragment,u),v(ge.$$.fragment,u),v(ye),v(me.$$.fragment,u),re=!1},d(u){u&&(_(e),_(s),_(r),_(a),_(f),_(h),_(g),_(C),_(d),_(T),_(B),_(A),_(Q),_(Z),_(D),_(R),_(q),_(M),_(P),_(X),_(F),_(te),_(H),_(W),_(fe),_(j),_(ne),_(Te),_(oe)),Ie.d(u),_(t),_(l),Ee&&Ee.d(u),_(n),he&&he.d(u),de&&de.d(u),ke(c,u),ce&&ce.d(u),ke(E,u),ue&&ue.d(u),ke(m,u),ke(L,u),ke(ie,u),_e&&_e.d(u),ke(ae,u),ke(ge,u),ye&&ye.d(u),ke(me,u)}}}const Fe={title:"Household Size"};function Qr(i,e,t){let l,n;$e(i,En,re=>t(32,l=re)),$e(i,Hl,re=>t(38,n=re));let{data:s}=e,{data:r={},customFormattingSettings:o,__db:a,inputs:f}=s;hl(Hl,n="6666cd76f96956469e7be39d750cc7d9",n);let h=os(_l(f));Gn(h.subscribe(re=>f=re)),ml(fs,{getCustomFormats:()=>o.customFormats||[]});const c=(re,De)=>ds(a.query,re,{query_name:De});as(c),l.params,jn(()=>!0);let g={initialData:void 0,initialError:void 0},C=lt`select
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
order by report_day`;r.household_size_totals_data&&(r.household_size_totals_data instanceof Error?g.initialError=r.household_size_totals_data:g.initialData=r.household_size_totals_data,r.household_size_totals_columns&&(g.knownColumns=r.household_size_totals_columns));let d,T=!1;const E=mt.createReactive({callback:re=>{t(0,d=re)},execFn:c},{id:"household_size_totals",...g});E(S,{noResolve:C,...g}),globalThis[Symbol.for("household_size_totals")]={get value(){return d}};let B={initialData:void 0,initialError:void 0},A=lt`with weekend_totals as (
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
order by weekend_start, day_name`;r.household_size_weekend_comparison_data&&(r.household_size_weekend_comparison_data instanceof Error?B.initialError=r.household_size_weekend_comparison_data:B.initialData=r.household_size_weekend_comparison_data,r.household_size_weekend_comparison_columns&&(B.knownColumns=r.household_size_weekend_comparison_columns));let Q,Z=!1;const G=mt.createReactive({callback:re=>{t(1,Q=re)},execFn:c},{id:"household_size_weekend_comparison",...B});G(x,{noResolve:A,...B}),globalThis[Symbol.for("household_size_weekend_comparison")]={get value(){return Q}};let D={initialData:void 0,initialError:void 0},R=lt`select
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
order by report_day`;r.estimated_individuals_over_time_data&&(r.estimated_individuals_over_time_data instanceof Error?D.initialError=r.estimated_individuals_over_time_data:D.initialData=r.estimated_individuals_over_time_data,r.estimated_individuals_over_time_columns&&(D.knownColumns=r.estimated_individuals_over_time_columns));let q,L=!1;const M=mt.createReactive({callback:re=>{t(2,q=re)},execFn:c},{id:"estimated_individuals_over_time",...D});M(m,{noResolve:R,...D}),globalThis[Symbol.for("estimated_individuals_over_time")]={get value(){return q}};let P={initialData:void 0,initialError:void 0},ee=lt`with bucketed as (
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
order by b.report_day, b.household_bucket`,X=`with bucketed as (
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
order by b.report_day, b.household_bucket`;r.household_mix_over_time_data&&(r.household_mix_over_time_data instanceof Error?P.initialError=r.household_mix_over_time_data:P.initialData=r.household_mix_over_time_data,r.household_mix_over_time_columns&&(P.knownColumns=r.household_mix_over_time_columns));let ie,F=!1;const te=mt.createReactive({callback:re=>{t(3,ie=re)},execFn:c},{id:"household_mix_over_time",...P});te(X,{noResolve:ee,...P}),globalThis[Symbol.for("household_mix_over_time")]={get value(){return ie}};let se={initialData:void 0,initialError:void 0},H=lt`select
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
order by report_day`;r.large_households_over_time_data&&(r.large_households_over_time_data instanceof Error?se.initialError=r.large_households_over_time_data:se.initialData=r.large_households_over_time_data,r.large_households_over_time_columns&&(se.knownColumns=r.large_households_over_time_columns));let ae,fe=!1;const ge=mt.createReactive({callback:re=>{t(4,ae=re)},execFn:c},{id:"large_households_over_time",...se});ge(W,{noResolve:H,...se}),globalThis[Symbol.for("large_households_over_time")]={get value(){return ae}};let j={initialData:void 0,initialError:void 0},ne=lt`with totals as (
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
order by case when s.day = 'Saturday' then 1 else 2 end`,Ae=`with totals as (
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
order by case when s.day = 'Saturday' then 1 else 2 end`;r.day_statistics_data&&(r.day_statistics_data instanceof Error?j.initialError=r.day_statistics_data:j.initialData=r.day_statistics_data,r.day_statistics_columns&&(j.knownColumns=r.day_statistics_columns));let Te,oe=!1;const me=mt.createReactive({callback:re=>{t(5,Te=re)},execFn:c},{id:"day_statistics",...j});return me(Ae,{noResolve:ne,...j}),globalThis[Symbol.for("day_statistics")]={get value(){return Te}},i.$$set=re=>{"data"in re&&t(6,s=re.data)},i.$$.update=()=>{i.$$.dirty[0]&64&&t(7,{data:r={},customFormattingSettings:o,__db:a}=s,r),i.$$.dirty[0]&128&&us.set(Object.keys(r).length>0),i.$$.dirty[1]&2&&l.params,i.$$.dirty[0]&3840&&(C||!T?C||(E(S,{noResolve:C,...g}),t(11,T=!0)):E(S,{noResolve:C})),i.$$.dirty[0]&61440&&(A||!Z?A||(G(x,{noResolve:A,...B}),t(15,Z=!0)):G(x,{noResolve:A})),i.$$.dirty[0]&983040&&(R||!L?R||(M(m,{noResolve:R,...D}),t(19,L=!0)):M(m,{noResolve:R})),i.$$.dirty[0]&15728640&&(ee||!F?ee||(te(X,{noResolve:ee,...P}),t(23,F=!0)):te(X,{noResolve:ee})),i.$$.dirty[0]&251658240&&(H||!fe?H||(ge(W,{noResolve:H,...se}),t(27,fe=!0)):ge(W,{noResolve:H})),i.$$.dirty[0]&1879048192|i.$$.dirty[1]&1&&(ne||!oe?ne||(me(Ae,{noResolve:ne,...j}),t(31,oe=!0)):me(Ae,{noResolve:ne}))},t(9,C=lt`select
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
order by report_day`),t(13,A=lt`with weekend_totals as (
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
order by weekend_start, day_name`),t(14,x=`with weekend_totals as (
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
order by weekend_start, day_name`),t(17,R=lt`select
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
order by report_day`),t(18,m=`select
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
order by report_day`),t(21,ee=lt`with bucketed as (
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
order by b.report_day, b.household_bucket`),t(22,X=`with bucketed as (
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
order by b.report_day, b.household_bucket`),t(25,H=lt`select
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
order by report_day`),t(29,ne=lt`with totals as (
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
order by case when s.day = 'Saturday' then 1 else 2 end`),t(30,Ae=`with totals as (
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
order by case when s.day = 'Saturday' then 1 else 2 end`),[d,Q,q,ie,ae,Te,s,r,g,C,S,T,B,A,x,Z,D,R,m,L,P,ee,X,F,se,H,W,fe,j,ne,Ae,oe,l]}class to extends Ke{constructor(e){super(),Qe(this,e,Qr,Kr,Xe,{data:6},null,[-1,-1])}}export{to as component};
