import{s as pe,v as Se,d as _,b as k,i as L,e as Q,h as V,j as ne,a7 as xt,m as Y,a8 as $t,C as ot,a9 as Mi,p as Rt,l as Qe,N as U,k as p,n as Z,w as je,aa as dl,x as ve,y as Pe,z as bi,ab as Rl,ac as vn,r as Ve,ad as Pn,ae as zn,q as nt,t as st,J as wt,af as hl,D as qn,ag as Bn,a1 as hi,A as Ft,E as vt,a2 as Fl,ah as Un,a3 as ci,a4 as cl,I as Hn,a0 as ml,c as Ri,u as Fi,g as vi,a as Pi,ai as Sn,aj as Gn,ak as jn,B as Wn}from"../chunks/scheduler.DyOoecxJ.js";import{S as Ze,i as Je,d as ce,t as H,f as Ct,j as bl,a as R,m as me,b as _e,e as ye,g as He,c as Ge,k as Vn}from"../chunks/index.DRJ8jfE2.js";import{g as bt,h as St,Y as gl,e as Et,Z as Tn,_ as Ni,$ as Yn,a0 as it,P as vl,a1 as Pl,a2 as Xn,a3 as mi,a4 as Kn,a5 as Qn,a6 as kl,a7 as wl,a8 as Cn,a9 as pn,f as Zn,aa as Jn,ab as Mt,ac as xn,ad as $n,ae as ul,af as zl,ag as ql,V as Re,ah as Bl,ai as es,aj as ct,ak as Tt,al as Di,am as ts,an as Sl,ao as Tl,ap as En,aq as is,ar as ht,O as ls,S as ns,as as ss,at as rs,D as os,au as as,av as us,aw as fs,ax as Ul,ay as Hl,az as ds}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.CDhH7JIW.js";import{w as _l}from"../chunks/entry.CLBReG6N.js";import{h as tt,p as hs}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as An}from"../chunks/stores.DU0gJGTx.js";function Gl(l){return t=>t.map(i=>{var n;const s={},r=Object.keys(i);for(const o of r){const a=(n=l[o])!=null?n:o;s[a]=i[o]}return s})}function cs(l,e){if(l.length===0||e.length===0)return{};const t=Object.keys(l[0]),i=Object.keys(e[0]),n={};for(const s of t)i.includes(s)&&(n[s]=s);return n}function ms(l,e,t){for(const i in t){const n=t[i];if(l[n]!==e[i])return!1}return!0}function _s(l,e){return i=>{if(!l.length)return i;const n=cs(i,l),s=Object.keys(l[0]);return i.flatMap(o=>{const a=l.filter(h=>ms(o,h,n));if(a.length)return a.map(h=>({...o,...h}));const u=Object.fromEntries(s.filter(h=>o[h]==null).map(h=>[h,void 0]));return{...o,...u}})}}function jl(l){return t=>{const i=t.map(n=>({...n}));for(const n in l){const s=l[n],r=typeof s=="function"?s(i):s,o=r!=null&&r[Symbol.iterator]&&typeof r!="string"?r:t.map(()=>r);let a=-1;for(const u of i)u[n]=o[++a]}return i}}function ys(l){return t=>{const i=gs(l),n=[];for(const s in i){const r=i[s];let o;typeof r=="function"?o=r(t):Array.isArray(r)?o=r:o=Array.from(new Set(t.map(a=>a[s]))),n.push(o.map(a=>({[s]:a})))}return bs(n)}}function bs(l){function e(i,n,s){if(!s.length&&n!=null){i.push(n);return}const r=s[0],o=s.slice(1);for(const a of r)e(i,{...n,...a},o)}const t=[];return e(t,null,l),t}function gs(l){if(Array.isArray(l)){const e={};for(const t of l)e[t]=t;return e}else if(typeof l=="object")return l;return{[l]:l}}function Ln(l){return t=>{const i=[];for(const n of t){const s={...n};for(const r in l)s[r]==null&&(s[r]=l[r]);i.push(s)}return i}}function Wl(l,e){return i=>{const n=ys(l)(i),s=_s(i)(n);return e?Ln(e)(s):s}}function Vl(l,e,t){return l==null||e==null?void 0:e===0&&l===0?0:!t&&e===0?void 0:l/e}function Yl(l,e,t){const i=typeof l=="function"?l:o=>o[l],n=o=>o[e],{predicate:s,allowDivideByZero:r}={};return s==null?(o,a,u)=>{const h=n(o),c=i(o,a,u);return Vl(c,h,r)}:(o,a,u)=>{if(!s(o,a,u))return;const h=n(o),c=i(o,a,u);return Vl(c,h,r)}}function ks(l){let e,t,i;return{c(){e=Y("span"),t=$t("svg"),i=$t("path"),this.h()},l(n){e=V(n,"SPAN",{"aria-expanded":!0,class:!0});var s=ne(e);t=xt(s,"svg",{viewBox:!0,width:!0,height:!0,class:!0});var r=ne(t);i=xt(r,"path",{fill:!0,"fill-rule":!0,d:!0}),ne(i).forEach(_),r.forEach(_),s.forEach(_),this.h()},h(){k(i,"fill",l[3]),k(i,"fill-rule","evenodd"),k(i,"d","M6.22 3.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 010-1.06z"),k(t,"viewBox","0 0 16 16"),k(t,"width",l[1]),k(t,"height",l[1]),k(t,"class","svelte-c6mrxw"),k(e,"aria-expanded",l[0]),k(e,"class","svelte-c6mrxw")},m(n,s){L(n,e,s),Q(e,t),Q(t,i)},p(n,[s]){s&8&&k(i,"fill",n[3]),s&2&&k(t,"width",n[1]),s&2&&k(t,"height",n[1]),s&1&&k(e,"aria-expanded",n[0])},i:Se,o:Se,d(n){n&&_(e)}}}function ws(l,e,t){let i,n,s=Se,r=()=>(s(),s=ot(i,c=>t(3,n=c)),i);l.$$.on_destroy.push(()=>s());const{resolveColor:o}=bt();let{toggled:a=!1}=e,{color:u="base-content"}=e,{size:h=10}=e;return l.$$set=c=>{"toggled"in c&&t(0,a=c.toggled),"color"in c&&t(4,u=c.color),"size"in c&&t(1,h=c.size)},l.$$.update=()=>{l.$$.dirty&16&&r(t(2,i=o(u)))},[a,h,i,n,u]}class On extends Ze{constructor(e){super(),Je(this,e,ws,ks,pe,{toggled:0,color:4,size:1})}}function Xl(l,e,t){const i=l.slice();return i[12]=e[t],i[14]=t,i}function Kl(l,e,t){const i=l.slice();return i[15]=e[t],i[17]=t,i}function Ql(l,e,t){const i=l.slice();return i[15]=e[t],i}function pl(l,e,t){const i=l.slice();return i[15]=e[t],i}function Zl(l){let e,t=l[15].id+"",i,n,s,r;return{c(){e=Y("th"),i=Pe(t),this.h()},l(o){e=V(o,"TH",{class:!0,style:!0,evidencetype:!0,evidencetypefidelity:!0});var a=ne(e);i=ve(a,t),a.forEach(_),this.h()},h(){var o,a;k(e,"class",n=dl(l[15].type)+" svelte-nkkkq7"),U(e,"width",l[6]+"%"),k(e,"evidencetype",s=((o=l[15].evidenceColumnType)==null?void 0:o.evidenceType)||"unavailable"),k(e,"evidencetypefidelity",r=((a=l[15].evidenceColumnType)==null?void 0:a.typeFidelity)||"unavailable")},m(o,a){L(o,e,a),Q(e,i)},p(o,a){var u,h;a&8&&t!==(t=o[15].id+"")&&je(i,t),a&8&&n!==(n=dl(o[15].type)+" svelte-nkkkq7")&&k(e,"class",n),a&64&&U(e,"width",o[6]+"%"),a&8&&s!==(s=((u=o[15].evidenceColumnType)==null?void 0:u.evidenceType)||"unavailable")&&k(e,"evidencetype",s),a&8&&r!==(r=((h=o[15].evidenceColumnType)==null?void 0:h.typeFidelity)||"unavailable")&&k(e,"evidencetypefidelity",r)},d(o){o&&_(e)}}}function Jl(l){let e,t=l[15].type+"",i,n,s,r;return{c(){e=Y("th"),i=Pe(t),this.h()},l(o){e=V(o,"TH",{class:!0,style:!0,evidencetype:!0,evidencetypefidelity:!0});var a=ne(e);i=ve(a,t),a.forEach(_),this.h()},h(){var o,a;k(e,"class",n=l[15].type+" type-indicator svelte-nkkkq7"),U(e,"width",l[6]+"%"),k(e,"evidencetype",s=((o=l[15].evidenceColumnType)==null?void 0:o.evidenceType)||"unavailable"),k(e,"evidencetypefidelity",r=((a=l[15].evidenceColumnType)==null?void 0:a.typeFidelity)||"unavailable")},m(o,a){L(o,e,a),Q(e,i)},p(o,a){var u,h;a&8&&t!==(t=o[15].type+"")&&je(i,t),a&8&&n!==(n=o[15].type+" type-indicator svelte-nkkkq7")&&k(e,"class",n),a&64&&U(e,"width",o[6]+"%"),a&8&&s!==(s=((u=o[15].evidenceColumnType)==null?void 0:u.evidenceType)||"unavailable")&&k(e,"evidencetype",s),a&8&&r!==(r=((h=o[15].evidenceColumnType)==null?void 0:h.typeFidelity)||"unavailable")&&k(e,"evidencetypefidelity",r)},d(o){o&&_(e)}}}function Ss(l){let e=(l[2]+l[14]+1).toLocaleString()+"",t;return{c(){t=Pe(e)},l(i){t=ve(i,e)},m(i,n){L(i,t,n)},p(i,n){n&4&&e!==(e=(i[2]+i[14]+1).toLocaleString()+"")&&je(t,e)},d(i){i&&_(t)}}}function Ts(l){let e=(l[2]+l[14]+1).toLocaleString()+"",t;return{c(){t=Pe(e)},l(i){t=ve(i,e)},m(i,n){L(i,t,n)},p(i,n){n&4&&e!==(e=(i[2]+i[14]+1).toLocaleString()+"")&&je(t,e)},d(i){i&&_(t)}}}function Cs(l){let e,t=(l[12][l[15].id]||"Ø")+"",i;return{c(){e=Y("td"),i=Pe(t),this.h()},l(n){e=V(n,"TD",{class:!0,style:!0});var s=ne(e);i=ve(s,t),s.forEach(_),this.h()},h(){k(e,"class","other svelte-nkkkq7"),U(e,"width",l[6]+"%")},m(n,s){L(n,e,s),Q(e,i)},p(n,s){s&40&&t!==(t=(n[12][n[15].id]||"Ø")+"")&&je(i,t),s&64&&U(e,"width",n[6]+"%")},d(n){n&&_(e)}}}function Es(l){let e,t,i=(l[12][l[15].id]??"Ø")+"",n,s;return{c(){e=Y("td"),t=Y("div"),n=Pe(i),this.h()},l(r){e=V(r,"TD",{class:!0,style:!0,title:!0});var o=ne(e);t=V(o,"DIV",{class:!0});var a=ne(t);n=ve(a,i),a.forEach(_),o.forEach(_),this.h()},h(){k(t,"class","svelte-nkkkq7"),k(e,"class","boolean svelte-nkkkq7"),U(e,"width",l[6]+"%"),k(e,"title",s=l[12][l[15].id])},m(r,o){L(r,e,o),Q(e,t),Q(t,n)},p(r,o){o&40&&i!==(i=(r[12][r[15].id]??"Ø")+"")&&je(n,i),o&64&&U(e,"width",r[6]+"%"),o&40&&s!==(s=r[12][r[15].id])&&k(e,"title",s)},d(r){r&&_(e)}}}function As(l){let e,t,i=(l[12][l[15].id]||"Ø")+"",n,s;return{c(){e=Y("td"),t=Y("div"),n=Pe(i),this.h()},l(r){e=V(r,"TD",{class:!0,style:!0,title:!0});var o=ne(e);t=V(o,"DIV",{class:!0});var a=ne(t);n=ve(a,i),a.forEach(_),o.forEach(_),this.h()},h(){k(t,"class","svelte-nkkkq7"),k(e,"class","string svelte-nkkkq7"),U(e,"width",l[6]+"%"),k(e,"title",s=l[12][l[15].id])},m(r,o){L(r,e,o),Q(e,t),Q(t,n)},p(r,o){o&40&&i!==(i=(r[12][r[15].id]||"Ø")+"")&&je(n,i),o&64&&U(e,"width",r[6]+"%"),o&40&&s!==(s=r[12][r[15].id])&&k(e,"title",s)},d(r){r&&_(e)}}}function Ls(l){let e,t,i=it(l[12][l[15].id],l[3][l[17]].format,l[3][l[17]].columnUnitSummary)+"",n,s;return{c(){e=Y("td"),t=Y("div"),n=Pe(i),this.h()},l(r){e=V(r,"TD",{class:!0,style:!0,title:!0});var o=ne(e);t=V(o,"DIV",{class:!0});var a=ne(t);n=ve(a,i),a.forEach(_),o.forEach(_),this.h()},h(){k(t,"class","svelte-nkkkq7"),k(e,"class","string svelte-nkkkq7"),U(e,"width",l[6]+"%"),k(e,"title",s=it(l[12][l[15].id],l[3][l[17]].format,l[3][l[17]].columnUnitSummary))},m(r,o){L(r,e,o),Q(e,t),Q(t,n)},p(r,o){o&40&&i!==(i=it(r[12][r[15].id],r[3][r[17]].format,r[3][r[17]].columnUnitSummary)+"")&&je(n,i),o&64&&U(e,"width",r[6]+"%"),o&40&&s!==(s=it(r[12][r[15].id],r[3][r[17]].format,r[3][r[17]].columnUnitSummary))&&k(e,"title",s)},d(r){r&&_(e)}}}function Os(l){let e,t=it(l[12][l[15].id],l[3][l[17]].format,l[3][l[17]].columnUnitSummary)+"",i;return{c(){e=Y("td"),i=Pe(t),this.h()},l(n){e=V(n,"TD",{class:!0,style:!0});var s=ne(e);i=ve(s,t),s.forEach(_),this.h()},h(){k(e,"class","number svelte-nkkkq7"),U(e,"width",l[6]+"%")},m(n,s){L(n,e,s),Q(e,i)},p(n,s){s&40&&t!==(t=it(n[12][n[15].id],n[3][n[17]].format,n[3][n[17]].columnUnitSummary)+"")&&je(i,t),s&64&&U(e,"width",n[6]+"%")},d(n){n&&_(e)}}}function Is(l){let e,t="Ø",i,n;return{c(){e=Y("td"),i=Pe(t),this.h()},l(s){e=V(s,"TD",{class:!0,style:!0});var r=ne(e);i=ve(r,t),r.forEach(_),this.h()},h(){k(e,"class",n="null "+l[3][l[17]].type+" svelte-nkkkq7"),U(e,"width",l[6]+"%")},m(s,r){L(s,e,r),Q(e,i)},p(s,r){r&8&&n!==(n="null "+s[3][s[17]].type+" svelte-nkkkq7")&&k(e,"class",n),r&64&&U(e,"width",s[6]+"%")},d(s){s&&_(e)}}}function xl(l){let e;function t(s,r){return s[12][s[15].id]==null?Is:s[3][s[17]].type==="number"?Os:s[3][s[17]].type==="date"?Ls:s[3][s[17]].type==="string"?As:s[3][s[17]].type==="boolean"?Es:Cs}let i=t(l),n=i(l);return{c(){n.c(),e=Ve()},l(s){n.l(s),e=Ve()},m(s,r){n.m(s,r),L(s,e,r)},p(s,r){i===(i=t(s))&&n?n.p(s,r):(n.d(1),n=i(s),n&&(n.c(),n.m(e.parentNode,e)))},d(s){s&&_(e),n.d(s)}}}function $l(l){let e,t,i,n;function s(h,c){return h[14]===0?Ts:Ss}let o=s(l)(l),a=St(l[3]),u=[];for(let h=0;h<a.length;h+=1)u[h]=xl(Kl(l,a,h));return{c(){e=Y("tr"),t=Y("td"),o.c(),i=Z();for(let h=0;h<u.length;h+=1)u[h].c();n=Z(),this.h()},l(h){e=V(h,"TR",{});var c=ne(e);t=V(c,"TD",{class:!0,style:!0});var g=ne(t);o.l(g),g.forEach(_),i=p(c);for(let T=0;T<u.length;T+=1)u[T].l(c);n=p(c),c.forEach(_),this.h()},h(){k(t,"class","index svelte-nkkkq7"),U(t,"width","10%")},m(h,c){L(h,e,c),Q(e,t),o.m(t,null),Q(e,i);for(let g=0;g<u.length;g+=1)u[g]&&u[g].m(e,null);Q(e,n)},p(h,c){if(o.p(h,c),c&104){a=St(h[3]);let g;for(g=0;g<a.length;g+=1){const T=Kl(h,a,g);u[g]?u[g].p(T,c):(u[g]=xl(T),u[g].c(),u[g].m(e,n))}for(;g<u.length;g+=1)u[g].d(1);u.length=a.length}},d(h){h&&_(e),o.d(),Mi(u,h)}}}function en(l){let e,t,i,n,s=(l[2]+Nt).toLocaleString()+"",r,o,a=(l[4]+Nt).toLocaleString()+"",u,h,c;return{c(){e=Y("div"),t=Y("input"),i=Z(),n=Y("span"),r=Pe(s),o=Pe(" of "),u=Pe(a),this.h()},l(g){e=V(g,"DIV",{class:!0});var T=ne(e);t=V(T,"INPUT",{type:!0,max:!0,step:!0,class:!0}),i=p(T),n=V(T,"SPAN",{class:!0});var S=ne(n);r=ve(S,s),o=ve(S," of "),u=ve(S,a),S.forEach(_),T.forEach(_),this.h()},h(){k(t,"type","range"),k(t,"max",l[4]),k(t,"step","1"),k(t,"class","slider svelte-nkkkq7"),k(n,"class","svelte-nkkkq7"),k(e,"class","pagination svelte-nkkkq7")},m(g,T){L(g,e,T),Q(e,t),Rl(t,l[2]),Q(e,i),Q(e,n),Q(n,r),Q(n,o),Q(n,u),h||(c=[Qe(t,"change",l[9]),Qe(t,"input",l[9]),Qe(t,"input",l[7])],h=!0)},p(g,T){T&16&&k(t,"max",g[4]),T&4&&Rl(t,g[2]),T&4&&s!==(s=(g[2]+Nt).toLocaleString()+"")&&je(r,s),T&16&&a!==(a=(g[4]+Nt).toLocaleString()+"")&&je(u,a)},d(g){g&&_(e),h=!1,bi(c)}}}function Ds(l){let e,t,i,n,s,r,o,a,u,h,c,g,T,S,f,C,O,q,I,$,J,x,j,M,F,m,B=St(l[3]),D=[];for(let P=0;P<B.length;P+=1)D[P]=Zl(pl(l,B,P));let N=St(l[3]),z=[];for(let P=0;P<N.length;P+=1)z[P]=Jl(Ql(l,N,P));let te=St(l[5]),K=[];for(let P=0;P<te.length;P+=1)K[P]=$l(Xl(l,te,P));let le=l[4]>0&&en(l);return x=new gl({props:{class:"download-button",data:l[1],queryID:l[0],display:!0}}),{c(){e=Y("div"),t=Y("div"),i=Y("table"),n=Y("thead"),s=Y("tr"),r=Y("th"),o=Z();for(let P=0;P<D.length;P+=1)D[P].c();a=Z(),u=Y("tr"),h=Z(),c=Y("tr"),g=Y("th"),T=Z();for(let P=0;P<z.length;P+=1)z[P].c();S=Z(),f=Y("tr"),C=Z(),O=Y("tbody");for(let P=0;P<K.length;P+=1)K[P].c();I=Z(),le&&le.c(),$=Z(),J=Y("div"),ye(x.$$.fragment),this.h()},l(P){e=V(P,"DIV",{class:!0});var ie=ne(e);t=V(ie,"DIV",{class:!0});var re=ne(t);i=V(re,"TABLE",{class:!0});var G=ne(i);n=V(G,"THEAD",{});var X=ne(n);s=V(X,"TR",{});var ue=ne(s);r=V(ue,"TH",{class:!0,style:!0}),ne(r).forEach(_),o=p(ue);for(let se=0;se<D.length;se+=1)D[se].l(ue);a=p(ue),ue.forEach(_),u=V(X,"TR",{}),ne(u).forEach(_),h=p(X),c=V(X,"TR",{class:!0});var fe=ne(c);g=V(fe,"TH",{class:!0,style:!0}),ne(g).forEach(_),T=p(fe);for(let se=0;se<z.length;se+=1)z[se].l(fe);S=p(fe),fe.forEach(_),f=V(X,"TR",{}),ne(f).forEach(_),X.forEach(_),C=p(G),O=V(G,"TBODY",{});var Te=ne(O);for(let se=0;se<K.length;se+=1)K[se].l(Te);Te.forEach(_),G.forEach(_),re.forEach(_),I=p(ie),le&&le.l(ie),$=p(ie),J=V(ie,"DIV",{class:!0});var W=ne(J);_e(x.$$.fragment,W),W.forEach(_),ie.forEach(_),this.h()},h(){k(r,"class","index svelte-nkkkq7"),U(r,"width","10%"),k(g,"class","index type-indicator svelte-nkkkq7"),U(g,"width","10%"),k(c,"class","type-indicator svelte-nkkkq7"),k(i,"class","svelte-nkkkq7"),k(t,"class","scrollbox pretty-scrollbar svelte-nkkkq7"),k(J,"class","footer svelte-nkkkq7"),k(e,"class","results-pane py-1 svelte-nkkkq7")},m(P,ie){L(P,e,ie),Q(e,t),Q(t,i),Q(i,n),Q(n,s),Q(s,r),Q(s,o);for(let re=0;re<D.length;re+=1)D[re]&&D[re].m(s,null);Q(s,a),Q(n,u),Q(n,h),Q(n,c),Q(c,g),Q(c,T);for(let re=0;re<z.length;re+=1)z[re]&&z[re].m(c,null);Q(c,S),Q(n,f),Q(i,C),Q(i,O);for(let re=0;re<K.length;re+=1)K[re]&&K[re].m(O,null);Q(e,I),le&&le.m(e,null),Q(e,$),Q(e,J),me(x,J,null),M=!0,F||(m=Qe(O,"wheel",l[8]),F=!0)},p(P,[ie]){if(ie&72){B=St(P[3]);let G;for(G=0;G<B.length;G+=1){const X=pl(P,B,G);D[G]?D[G].p(X,ie):(D[G]=Zl(X),D[G].c(),D[G].m(s,a))}for(;G<D.length;G+=1)D[G].d(1);D.length=B.length}if(ie&72){N=St(P[3]);let G;for(G=0;G<N.length;G+=1){const X=Ql(P,N,G);z[G]?z[G].p(X,ie):(z[G]=Jl(X),z[G].c(),z[G].m(c,S))}for(;G<z.length;G+=1)z[G].d(1);z.length=N.length}if(ie&108){te=St(P[5]);let G;for(G=0;G<te.length;G+=1){const X=Xl(P,te,G);K[G]?K[G].p(X,ie):(K[G]=$l(X),K[G].c(),K[G].m(O,null))}for(;G<K.length;G+=1)K[G].d(1);K.length=te.length}P[4]>0?le?le.p(P,ie):(le=en(P),le.c(),le.m(e,$)):le&&(le.d(1),le=null);const re={};ie&2&&(re.data=P[1]),ie&1&&(re.queryID=P[0]),x.$set(re)},i(P){M||(P&&(q||Rt(()=>{q=bl(i,Tn,{}),q.start()})),R(x.$$.fragment,P),P&&Rt(()=>{M&&(j||(j=Ct(e,Et,{},!0)),j.run(1))}),M=!0)},o(P){H(x.$$.fragment,P),P&&(j||(j=Ct(e,Et,{},!1)),j.run(0)),M=!1},d(P){P&&_(e),Mi(D,P),Mi(z,P),Mi(K,P),le&&le.d(),ce(x),P&&j&&j.end(),F=!1,m()}}}let Nt=5;function Ms(l,e,t){let i,n,s,r,{queryID:o}=e,{data:a}=e,u=0,h;function c(){h=a.slice(u,u+Nt),t(5,r=h)}const g=Yn(f=>{t(2,u=Math.min(Math.max(0,u+Math.floor(f.deltaY/Math.abs(f.deltaY))),s)),c()},60);function T(f){if(Math.abs(f.deltaX)>=Math.abs(f.deltaY))return;const C=f.deltaY<0&&u===0,O=f.deltaY>0&&u===s;C||O||(f.preventDefault(),g(f))}function S(){u=vn(this.value),t(2,u)}return l.$$set=f=>{"queryID"in f&&t(0,o=f.queryID),"data"in f&&t(1,a=f.data)},l.$$.update=()=>{l.$$.dirty&2&&t(3,i=Ni(a,"array")),l.$$.dirty&8&&t(6,n=90/(i.length+1)),l.$$.dirty&2&&t(4,s=Math.max(a.length-Nt,0)),l.$$.dirty&6&&t(5,r=a.slice(u,u+Nt))},[o,a,u,i,s,r,n,c,T,S]}class Ns extends Ze{constructor(e){super(),Je(this,e,Ms,Ds,pe,{queryID:0,data:1})}}const tn={comment:{pattern:/(^|[^\\])(?:\/\*[\s\S]*?\*\/|(?:--|\/\/|#).*)/,lookbehind:!0},variable:[{pattern:/@(["'`])(?:\\[\s\S]|(?!\1)[^\\])+\1/,greedy:!0},/@[\w.$]+/],string:{pattern:/(^|[^@\\])("|')(?:\\[\s\S]|(?!\2)[^\\]|\2\2)*\2/,greedy:!0,lookbehind:!0},identifier:{pattern:/(^|[^@\\])`(?:\\[\s\S]|[^`\\]|``)*`/,greedy:!0,lookbehind:!0,inside:{punctuation:/^`|`$/}},function:/\b(?:AVG|COUNT|FIRST|FORMAT|LAST|LCASE|LEN|MAX|MID|MIN|MOD|NOW|ROUND|SUM|UCASE)(?=\s*\()/i,keyword:/\b(?:ACTION|ADD|AFTER|ALGORITHM|ALL|ALTER|ANALYZE|ANY|APPLY|AS|ASC|AUTHORIZATION|AUTO_INCREMENT|BACKUP|BDB|BEGIN|BERKELEYDB|BIGINT|BINARY|BIT|BLOB|BOOL|BOOLEAN|BREAK|BROWSE|BTREE|BULK|BY|CALL|CASCADED?|CASE|CHAIN|CHAR(?:ACTER|SET)?|CHECK(?:POINT)?|CLOSE|CLUSTERED|COALESCE|COLLATE|COLUMNS?|COMMENT|COMMIT(?:TED)?|COMPUTE|CONNECT|CONSISTENT|CONSTRAINT|CONTAINS(?:TABLE)?|CONTINUE|CONVERT|CREATE|CROSS|CURRENT(?:_DATE|_TIME|_TIMESTAMP|_USER)?|CURSOR|CYCLE|DATA(?:BASES?)?|DATE(?:TIME)?|DAY|DBCC|DEALLOCATE|DEC|DECIMAL|DECLARE|DEFAULT|DEFINER|DELAYED|DELETE|DELIMITERS?|DENY|DESC|DESCRIBE|DETERMINISTIC|DISABLE|DISCARD|DISK|DISTINCT|DISTINCTROW|DISTRIBUTED|DO|DOUBLE|DROP|DUMMY|DUMP(?:FILE)?|DUPLICATE|ELSE(?:IF)?|ENABLE|ENCLOSED|END|ENGINE|ENUM|ERRLVL|ERRORS|ESCAPED?|EXCEPT|EXEC(?:UTE)?|EXISTS|EXIT|EXPLAIN|EXTENDED|FETCH|FIELDS|FILE|FILLFACTOR|FIRST|FIXED|FLOAT|FOLLOWING|FOR(?: EACH ROW)?|FORCE|FOREIGN|FREETEXT(?:TABLE)?|FROM|FULL|FUNCTION|GEOMETRY(?:COLLECTION)?|GLOBAL|GOTO|GRANT|GROUP|HANDLER|HASH|HAVING|HOLDLOCK|HOUR|IDENTITY(?:COL|_INSERT)?|IF|IGNORE|IMPORT|INDEX|INFILE|INNER|INNODB|INOUT|INSERT|INT|INTEGER|INTERSECT|INTERVAL|INTO|INVOKER|ISOLATION|ITERATE|JOIN|KEYS?|KILL|LANGUAGE|LAST|LEAVE|LEFT|LEVEL|LIMIT|LINENO|LINES|LINESTRING|LOAD|LOCAL|LOCK|LONG(?:BLOB|TEXT)|LOOP|MATCH(?:ED)?|MEDIUM(?:BLOB|INT|TEXT)|MERGE|MIDDLEINT|MINUTE|MODE|MODIFIES|MODIFY|MONTH|MULTI(?:LINESTRING|POINT|POLYGON)|NATIONAL|NATURAL|NCHAR|NEXT|NO|NONCLUSTERED|NULLIF|NUMERIC|OFF?|OFFSETS?|ON|OPEN(?:DATASOURCE|QUERY|ROWSET)?|OPTIMIZE|OPTION(?:ALLY)?|ORDER|OUT(?:ER|FILE)?|OVER|PARTIAL|PARTITION|PERCENT|PIVOT|PLAN|POINT|POLYGON|PRECEDING|PRECISION|PREPARE|PREV|PRIMARY|PRINT|PRIVILEGES|PROC(?:EDURE)?|PUBLIC|PURGE|QUICK|RAISERROR|READS?|REAL|RECONFIGURE|REFERENCES|RELEASE|RENAME|REPEAT(?:ABLE)?|REPLACE|REPLICATION|REQUIRE|RESIGNAL|RESTORE|RESTRICT|RETURN(?:ING|S)?|REVOKE|RIGHT|ROLLBACK|ROUTINE|ROW(?:COUNT|GUIDCOL|S)?|RTREE|RULE|SAVE(?:POINT)?|SCHEMA|SECOND|SELECT|SERIAL(?:IZABLE)?|SESSION(?:_USER)?|SET(?:USER)?|SHARE|SHOW|SHUTDOWN|SIMPLE|SMALLINT|SNAPSHOT|SOME|SONAME|SQL|START(?:ING)?|STATISTICS|STATUS|STRIPED|SYSTEM_USER|TABLES?|TABLESPACE|TEMP(?:ORARY|TABLE)?|TERMINATED|TEXT(?:SIZE)?|THEN|TIME(?:STAMP)?|TINY(?:BLOB|INT|TEXT)|TOP?|TRAN(?:SACTIONS?)?|TRIGGER|TRUNCATE|TSEQUAL|TYPES?|UNBOUNDED|UNCOMMITTED|UNDEFINED|UNION|UNIQUE|UNLOCK|UNPIVOT|UNSIGNED|UPDATE(?:TEXT)?|USAGE|USE|USER|USING|VALUES?|VAR(?:BINARY|CHAR|CHARACTER|YING)|VIEW|WAITFOR|WARNINGS|WHEN|WHERE|WHILE|WITH(?: ROLLUP|IN)?|WORK|WRITE(?:TEXT)?|YEAR)\b/i,boolean:/\b(?:FALSE|NULL|TRUE)\b/i,number:/\b0x[\da-f]+\b|\b\d+(?:\.\d*)?|\B\.\d+\b/i,operator:/[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|\b(?:AND|BETWEEN|DIV|ILIKE|IN|IS|LIKE|NOT|OR|REGEXP|RLIKE|SOUNDS LIKE|XOR)\b/i,punctuation:/[;[\]()`,.]/};function Rs(l){let e,t,i,n,s=vl.highlight(l[0],tn)+"",r;return{c(){e=Y("pre"),t=Pe("  "),i=Y("code"),n=new zn(!1),r=Pe(`
`),this.h()},l(o){e=V(o,"PRE",{class:!0});var a=ne(e);t=ve(a,"  "),i=V(a,"CODE",{class:!0});var u=ne(i);n=Pn(u,!1),u.forEach(_),r=ve(a,`
`),a.forEach(_),this.h()},h(){n.a=null,k(i,"class","language-sql svelte-1v2cb81"),k(e,"class","text-xs max-h-56 overflow-auto pretty-scrollbar")},m(o,a){L(o,e,a),Q(e,t),Q(e,i),n.m(s,i),Q(e,r)},p(o,[a]){a&1&&s!==(s=vl.highlight(o[0],tn)+"")&&n.p(s)},i:Se,o:Se,d(o){o&&_(e)}}}function Fs(l,e,t){let{code:i=""}=e;return l.$$set=n=>{"code"in n&&t(0,i=n.code)},[i]}class In extends Ze{constructor(e){super(),Je(this,e,Fs,Rs,pe,{code:0})}}function vs(l){let e,t="Compiled",i,n,s="Written",r,o;return{c(){e=Y("button"),e.textContent=t,i=Z(),n=Y("button"),n.textContent=s,this.h()},l(a){e=V(a,"BUTTON",{class:!0,"data-svelte-h":!0}),nt(e)!=="svelte-1vzm9jy"&&(e.textContent=t),i=p(a),n=V(a,"BUTTON",{class:!0,"data-svelte-h":!0}),nt(n)!=="svelte-5roa31"&&(n.textContent=s),this.h()},h(){k(e,"class","off svelte-1mcdez6"),k(n,"class","on svelte-1mcdez6")},m(a,u){L(a,e,u),L(a,i,u),L(a,n,u),r||(o=Qe(e,"click",l[1]),r=!0)},p:Se,d(a){a&&(_(e),_(i),_(n)),r=!1,o()}}}function Ps(l){let e,t="Compiled",i,n,s="Written",r,o;return{c(){e=Y("button"),e.textContent=t,i=Z(),n=Y("button"),n.textContent=s,this.h()},l(a){e=V(a,"BUTTON",{class:!0,"data-svelte-h":!0}),nt(e)!=="svelte-1ofx42v"&&(e.textContent=t),i=p(a),n=V(a,"BUTTON",{class:!0,"data-svelte-h":!0}),nt(n)!=="svelte-v36xno"&&(n.textContent=s),this.h()},h(){k(e,"class","on svelte-1mcdez6"),k(n,"class","off svelte-1mcdez6")},m(a,u){L(a,e,u),L(a,i,u),L(a,n,u),r||(o=Qe(n,"click",l[1]),r=!0)},p:Se,d(a){a&&(_(e),_(i),_(n)),r=!1,o()}}}function zs(l){let e,t,i;function n(o,a){return o[0]?Ps:vs}let s=n(l),r=s(l);return{c(){e=Y("div"),r.c(),this.h()},l(o){e=V(o,"DIV",{class:!0});var a=ne(e);r.l(a),a.forEach(_),this.h()},h(){k(e,"class","toggle svelte-1mcdez6")},m(o,a){L(o,e,a),r.m(e,null),i=!0},p(o,[a]){s===(s=n(o))&&r?r.p(o,a):(r.d(1),r=s(o),r&&(r.c(),r.m(e,null)))},i(o){i||(o&&Rt(()=>{i&&(t||(t=Ct(e,Et,{},!0)),t.run(1))}),i=!0)},o(o){o&&(t||(t=Ct(e,Et,{},!1)),t.run(0)),i=!1},d(o){o&&_(e),r.d(),o&&t&&t.end()}}}function qs(l,e,t){let{showCompiled:i}=e;const n=function(){t(0,i=!i)};return l.$$set=s=>{"showCompiled"in s&&t(0,i=s.showCompiled)},[i,n]}class Bs extends Ze{constructor(e){super(),Je(this,e,qs,zs,pe,{showCompiled:0})}}function ln(l){let e,t,i,n,s,r,o,a,u,h,c,g,T,S,f,C,O;n=new On({props:{toggled:l[10]}});let q=l[10]&&l[4]&&nn(l),I=l[10]&&sn(l);const $=[Vs,Ws,js,Gs],J=[];function x(M,F){return M[6]?0:M[8]?1:M[2].loading?2:3}c=x(l),g=J[c]=$[c](l);let j=l[8]>0&&!l[6]&&l[9]&&rn(l);return{c(){e=Y("div"),t=Y("div"),i=Y("button"),ye(n.$$.fragment),s=Z(),r=Pe(l[0]),o=Z(),q&&q.c(),a=Z(),I&&I.c(),u=Z(),h=Y("button"),g.c(),T=Z(),j&&j.c(),this.h()},l(M){e=V(M,"DIV",{class:!0});var F=ne(e);t=V(F,"DIV",{class:!0});var m=ne(t);i=V(m,"BUTTON",{type:!0,"aria-label":!0,class:!0});var B=ne(i);_e(n.$$.fragment,B),s=p(B),r=ve(B,l[0]),B.forEach(_),o=p(m),q&&q.l(m),a=p(m),I&&I.l(m),m.forEach(_),u=p(F),h=V(F,"BUTTON",{type:!0,"aria-label":!0,class:!0});var D=ne(h);g.l(D),D.forEach(_),T=p(F),j&&j.l(F),F.forEach(_),this.h()},h(){k(i,"type","button"),k(i,"aria-label","show-sql"),k(i,"class","title svelte-1p12lev"),k(t,"class","container-a svelte-1p12lev"),k(h,"type","button"),k(h,"aria-label","view-query"),k(h,"class",dl("status-bar")+" svelte-1p12lev"),wt(h,"error",l[6]),wt(h,"success",!l[6]),wt(h,"open",l[9]),wt(h,"closed",!l[9]),k(e,"class","scrollbox svelte-1p12lev")},m(M,F){L(M,e,F),Q(e,t),Q(t,i),me(n,i,null),Q(i,s),Q(i,r),Q(t,o),q&&q.m(t,null),Q(t,a),I&&I.m(t,null),Q(e,u),Q(e,h),J[c].m(h,null),Q(e,T),j&&j.m(e,null),f=!0,C||(O=[Qe(i,"click",l[15]),Qe(h,"click",l[16])],C=!0)},p(M,F){const m={};F&1024&&(m.toggled=M[10]),n.$set(m),(!f||F&1)&&je(r,M[0]),M[10]&&M[4]?q?(q.p(M,F),F&1040&&R(q,1)):(q=nn(M),q.c(),R(q,1),q.m(t,a)):q&&(He(),H(q,1,1,()=>{q=null}),Ge()),M[10]?I?(I.p(M,F),F&1024&&R(I,1)):(I=sn(M),I.c(),R(I,1),I.m(t,null)):I&&(He(),H(I,1,1,()=>{I=null}),Ge());let B=c;c=x(M),c===B?J[c].p(M,F):(He(),H(J[B],1,1,()=>{J[B]=null}),Ge(),g=J[c],g?g.p(M,F):(g=J[c]=$[c](M),g.c()),R(g,1),g.m(h,null)),(!f||F&64)&&wt(h,"error",M[6]),(!f||F&64)&&wt(h,"success",!M[6]),(!f||F&512)&&wt(h,"open",M[9]),(!f||F&512)&&wt(h,"closed",!M[9]),M[8]>0&&!M[6]&&M[9]?j?(j.p(M,F),F&832&&R(j,1)):(j=rn(M),j.c(),R(j,1),j.m(e,null)):j&&(He(),H(j,1,1,()=>{j=null}),Ge())},i(M){f||(R(n.$$.fragment,M),R(q),R(I),R(g),R(j),M&&Rt(()=>{f&&(S||(S=Ct(e,Et,{},!0)),S.run(1))}),f=!0)},o(M){H(n.$$.fragment,M),H(q),H(I),H(g),H(j),M&&(S||(S=Ct(e,Et,{},!1)),S.run(0)),f=!1},d(M){M&&_(e),ce(n),q&&q.d(),I&&I.d(),J[c].d(),j&&j.d(),M&&S&&S.end(),C=!1,bi(O)}}}function nn(l){let e,t,i;function n(r){l[20](r)}let s={};return l[5]!==void 0&&(s.showCompiled=l[5]),e=new Bs({props:s}),qn.push(()=>Vn(e,"showCompiled",n)),{c(){ye(e.$$.fragment)},l(r){_e(e.$$.fragment,r)},m(r,o){me(e,r,o),i=!0},p(r,o){const a={};!t&&o&32&&(t=!0,a.showCompiled=r[5],Bn(()=>t=!1)),e.$set(a)},i(r){i||(R(e.$$.fragment,r),i=!0)},o(r){H(e.$$.fragment,r),i=!1},d(r){ce(e,r)}}}function sn(l){let e,t,i,n,s;const r=[Hs,Us],o=[];function a(u,h){return u[5]?0:1}return t=a(l),i=o[t]=r[t](l),{c(){e=Y("div"),i.c(),this.h()},l(u){e=V(u,"DIV",{class:!0});var h=ne(e);i.l(h),h.forEach(_),this.h()},h(){k(e,"class","code-container svelte-1p12lev")},m(u,h){L(u,e,h),o[t].m(e,null),s=!0},p(u,h){let c=t;t=a(u),t===c?o[t].p(u,h):(He(),H(o[c],1,1,()=>{o[c]=null}),Ge(),i=o[t],i?i.p(u,h):(i=o[t]=r[t](u),i.c()),R(i,1),i.m(e,null))},i(u){s||(R(i),u&&Rt(()=>{s&&(n||(n=Ct(e,Et,{},!0)),n.run(1))}),s=!0)},o(u){H(i),u&&(n||(n=Ct(e,Et,{},!1)),n.run(0)),s=!1},d(u){u&&_(e),o[t].d(),u&&n&&n.end()}}}function Us(l){let e,t;return e=new In({props:{code:l[3]}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n&8&&(s.code=i[3]),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function Hs(l){let e,t;return e=new In({props:{code:l[1].originalText}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n&2&&(s.code=i[1].originalText),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function Gs(l){let e;return{c(){e=Pe("ran successfully but no data was returned")},l(t){e=ve(t,"ran successfully but no data was returned")},m(t,i){L(t,e,i)},p:Se,i:Se,o:Se,d(t){t&&_(e)}}}function js(l){let e;return{c(){e=Pe("loading...")},l(t){e=ve(t,"loading...")},m(t,i){L(t,e,i)},p:Se,i:Se,o:Se,d(t){t&&_(e)}}}function Ws(l){let e,t,i=l[8].toLocaleString()+"",n,s,r=l[8]>1?"records":"record",o,a,u=l[7].toLocaleString()+"",h,c,g=l[7]>1?"properties":"property",T,S;return e=new On({props:{toggled:l[9],color:l[12].colors.info}}),{c(){ye(e.$$.fragment),t=Z(),n=Pe(i),s=Z(),o=Pe(r),a=Pe(" with "),h=Pe(u),c=Z(),T=Pe(g)},l(f){_e(e.$$.fragment,f),t=p(f),n=ve(f,i),s=p(f),o=ve(f,r),a=ve(f," with "),h=ve(f,u),c=p(f),T=ve(f,g)},m(f,C){me(e,f,C),L(f,t,C),L(f,n,C),L(f,s,C),L(f,o,C),L(f,a,C),L(f,h,C),L(f,c,C),L(f,T,C),S=!0},p(f,C){const O={};C&512&&(O.toggled=f[9]),C&4096&&(O.color=f[12].colors.info),e.$set(O),(!S||C&256)&&i!==(i=f[8].toLocaleString()+"")&&je(n,i),(!S||C&256)&&r!==(r=f[8]>1?"records":"record")&&je(o,r),(!S||C&128)&&u!==(u=f[7].toLocaleString()+"")&&je(h,u),(!S||C&128)&&g!==(g=f[7]>1?"properties":"property")&&je(T,g)},i(f){S||(R(e.$$.fragment,f),S=!0)},o(f){H(e.$$.fragment,f),S=!1},d(f){f&&(_(t),_(n),_(s),_(o),_(a),_(h),_(c),_(T)),ce(e,f)}}}function Vs(l){let e=l[6].message+"",t;return{c(){t=Pe(e)},l(i){t=ve(i,e)},m(i,n){L(i,t,n)},p(i,n){n&64&&e!==(e=i[6].message+"")&&je(t,e)},i:Se,o:Se,d(i){i&&_(t)}}}function rn(l){let e,t;return e=new Ns({props:{data:l[1],queryID:l[0]}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n&2&&(s.data=i[1]),n&1&&(s.queryID=i[0]),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function Ys(l){let e,t,i,n=l[11]&&ln(l);return{c(){e=Y("div"),n&&n.c(),this.h()},l(s){e=V(s,"DIV",{class:!0});var r=ne(e);n&&n.l(r),r.forEach(_),this.h()},h(){k(e,"class","over-container svelte-1p12lev")},m(s,r){L(s,e,r),n&&n.m(e,null),i=!0},p(s,[r]){s[11]?n?(n.p(s,r),r&2048&&R(n,1)):(n=ln(s),n.c(),R(n,1),n.m(e,null)):n&&(He(),H(n,1,1,()=>{n=null}),Ge())},i(s){i||(R(n),s&&(t||Rt(()=>{t=bl(e,Tn,{}),t.start()})),i=!0)},o(s){H(n),i=!1},d(s){s&&_(e),n&&n.d()}}}function Xs(l,e,t){let i,n,s,r,o=Se,a=()=>(o(),o=ot(f,m=>t(2,r=m)),f),u,h,c,g,T;st(l,An,m=>t(19,c=m)),st(l,Xn,m=>t(11,g=m)),l.$$.on_destroy.push(()=>o());let{queryID:S}=e,{queryResult:f}=e;a();let C=Pl("showSQL_".concat(S),!1);st(l,C,m=>t(10,h=m));let O=Pl(`showResults_${S}`);st(l,O,m=>t(9,u=m));const q=function(){hl(C,h=!h,h)},I=function(){!j&&r.length>0&&hl(O,u=!u,u)};let $,J,x=!0,j;const{theme:M}=bt();st(l,M,m=>t(12,T=m));function F(m){x=m,t(5,x)}return l.$$set=m=>{"queryID"in m&&t(0,S=m.queryID),"queryResult"in m&&a(t(1,f=m.queryResult))},l.$$.update=()=>{if(l.$$.dirty&524288&&t(18,i=c.data.evidencemeta.queries),l.$$.dirty&4&&(r?t(6,j=r.error):t(6,j=new Error("queryResult is undefined"))),l.$$.dirty&4&&t(8,n=(r==null?void 0:r.length)??0),l.$$.dirty&4&&t(7,s=r.columns.length??(r==null?void 0:r._evidenceColumnTypes.length)??0),l.$$.dirty&262145){let m=i==null?void 0:i.find(B=>B.id===S);m&&(t(3,$=m.inputQueryString),t(4,J=m.compiled&&m.compileError===void 0))}},[S,f,r,$,J,x,j,s,n,u,h,g,T,C,O,q,I,M,i,c,F]}class Pt extends Ze{constructor(e){super(),Je(this,e,Xs,Ys,pe,{queryID:0,queryResult:1})}}const ei=Symbol.for("__evidence-chart-window-debug__"),Ks=(l,e)=>{window[ei]||(window[ei]={}),window[ei][l]=e},Qs=l=>{window[ei]||(window[ei]={}),delete window[ei][l]},Jt=500,ps=(l,e)=>{var S;const t=["iPad Simulator","iPhone Simulator","iPod Simulator","iPad","iPhone","iPod"].includes(navigator.platform)&&l.clientWidth*3*l.clientHeight*3>16777215;mi("light",wl),mi("dark",Cn);let i;const n=()=>{i=kl(l,e.theme,{renderer:t?"svg":e.renderer??"canvas"})};n(),Ks(i.id,i),e.connectGroup&&(i.group=e.connectGroup,Kn(e.connectGroup));const s=()=>{if(e.seriesColors){const f=i.getOption();if(!f)return;const C={...f};for(const O of Object.keys(e.seriesColors)){const q=f.series.findIndex(I=>I.name===O);q!==-1&&(C.series[q]={...C.series[q],itemStyle:{...C.series[q].itemStyle,color:e.seriesColors[O]}})}i.setOption(C)}},r=()=>{e.echartsOptions&&i.setOption({...e.echartsOptions})},o=()=>{let f=[];if(e.seriesOptions){const C=e.config.series.reduce((O,{evidenceSeriesType:q},I)=>((q==="reference_line"||q==="reference_area"||q==="reference_point")&&O.push(I),O),[]);for(let O=0;O<e.config.series.length;O++)C.includes(O)?f.push({}):f.push({...e.seriesOptions});i.setOption({series:f})}};i.setOption({...e.config,animationDuration:Jt,animationDurationUpdate:Jt}),s(),r(),o();const a=e.dispatch;i.on("click",function(f){a("click",f)});const u=l.parentElement,h=Qn(()=>{i.resize({animation:{duration:Jt}}),g()},100);let c;window.ResizeObserver&&u?(c=new ResizeObserver(h),c.observe(u)):window.addEventListener("resize",h);const g=()=>{if(e.showAllXAxisLabels){const f=i.getOption();if(!f)return;const C=new Set(f.series.flatMap(I=>{var $;return($=I.data)==null?void 0:$.map(J=>J[0])})),O=4/5,q=(l==null?void 0:l.clientWidth)??0;if(!e.swapXY){const I={xAxis:{axisLabel:{interval:0,overflow:e.xAxisLabelOverflow,width:q*O/C.size}}};i.setOption(I)}}},T=f=>{f.theme!==e.theme&&(i.dispose(),e=f,n()),e=f,i.setOption({...e.config,animationDuration:Jt,animationDurationUpdate:Jt},!0),s(),r(),o(),i.resize({animation:{duration:Jt}}),g()};return h(),window[S=Symbol.for("chart renders")]??(window[S]=0),window[Symbol.for("chart renders")]++,{update(f){window[Symbol.for("chart renders")]++,T(f)},destroy(){c?c.unobserve(u):window.removeEventListener("resize",h),i.dispose(),Qs(i.id)}}},Zs=(l,e)=>{mi("light",wl),mi("dark",Cn),console.log("echartsCanvasDownloadAction",e.theme);const t=kl(l,e.theme,{renderer:"canvas"});e.config.animation=!1,t.setOption(e.config);const i=()=>{if(e.seriesColors){const u=t.getOption();if(!u)return;const h={...u};for(const c of Object.keys(e.seriesColors)){const g=u.series.findIndex(T=>T.name===c);g!==-1&&(h.series[g]={...h.series[g],itemStyle:{...h.series[g].itemStyle,color:e.seriesColors[c]}})}t.setOption(h)}},n=()=>{e.echartsOptions&&t.setOption({...e.echartsOptions})},s=()=>{let u=[];if(e.seriesOptions){const h=e.config.series.reduce((c,{evidenceSeriesType:g},T)=>((g==="reference_line"||g==="reference_area"||g==="reference_point")&&c.push(T),c),[]);for(let c=0;c<e.config.series.length;c++)h.includes(c)?u.push({}):u.push({...e.seriesOptions});t.setOption({series:u})}};n(),i(),s();let r=t.getConnectedDataURL({type:"png",pixelRatio:3,backgroundColor:e.backgroundColor,excludeComponents:["toolbox"]});const o=new Date,a=new Date(o.getTime()-o.getTimezoneOffset()*6e4).toISOString().slice(0,19).replaceAll(":","-");return pn(r,(e.evidenceChartTitle??e.queryID??"evidence-chart")+`_${a}.png`),t.dispose(),{destroy(){t.dispose()}}},_i=(l,e)=>{mi("evidence-light",wl);const{config:t,ratio:i,echartsOptions:n,seriesOptions:s,seriesColors:r,isMap:o,extraHeight:a,width:u}=e;let h={renderer:"canvas"};o&&(h.height=u*.5+a,l&&l.parentNode&&(l.style.height=h.height+"px",l.parentNode.style.height=h.height+"px"));const c=kl(l,"evidence-light",h);t.animation=!1,c.setOption(t),n&&c.setOption(n);const g=()=>{if(r){const C=c.getOption();if(!C)return;const O={...C};for(const q of Object.keys(r)){const I=C.series.findIndex($=>$.name===q);I!==-1&&(O.series[I]={...O.series[I],itemStyle:{...O.series[I].itemStyle,color:r[q]}})}c.setOption(O)}},T=()=>{n&&c.setOption({...n})},S=()=>{let C=[];if(s){const O=t.series.reduce((q,{evidenceSeriesType:I},$)=>((I==="reference_line"||I==="reference_area"||I==="reference_point")&&q.push($),q),[]);for(let q=0;q<t.series.length;q++)O.includes(q)?C.push({}):C.push({...s});c.setOption({series:C})}};T(),g(),S();let f=c.getConnectedDataURL({type:"jpeg",pixelRatio:i,backgroundColor:"#fff",excludeComponents:["toolbox"]});l.innerHTML=`<img src=${f} width="100%" style="
        position: absolute; 
        top: 0;
        user-select: all;
        -webkit-user-select: all;
        -moz-user-select: all;
        -ms-user-select: all;
    " />`,e.config.animation=!0};function Js(l){let e;function t(s,r){return s[9]?er:$s}let i=t(l),n=i(l);return{c(){n.c(),e=Ve()},l(s){n.l(s),e=Ve()},m(s,r){n.m(s,r),L(s,e,r)},p(s,r){i===(i=t(s))&&n?n.p(s,r):(n.d(1),n=i(s),n&&(n.c(),n.m(e.parentNode,e)))},d(s){s&&_(e),n.d(s)}}}function xs(l){let e,t,i,n;return{c(){e=Y("div"),this.h()},l(s){e=V(s,"DIV",{class:!0,style:!0}),ne(e).forEach(_),this.h()},h(){k(e,"class","chart"),U(e,"height",l[1]),U(e,"width",l[2]),U(e,"margin-left","0"),U(e,"margin-top","15px"),U(e,"margin-bottom","10px"),U(e,"overflow","visible"),U(e,"break-inside","avoid")},m(s,r){L(s,e,r),i||(n=Ft(t=_i.call(null,e,{config:l[0],ratio:2,echartsOptions:l[5],seriesOptions:l[6],seriesColors:l[13]})),i=!0)},p(s,r){r&2&&U(e,"height",s[1]),r&4&&U(e,"width",s[2]),t&&vt(t.update)&&r&8289&&t.update.call(null,{config:s[0],ratio:2,echartsOptions:s[5],seriesOptions:s[6],seriesColors:s[13]})},d(s){s&&_(e),i=!1,n()}}}function $s(l){let e,t,i,n,s,r,o;return{c(){e=Y("div"),i=Z(),n=Y("div"),this.h()},l(a){e=V(a,"DIV",{class:!0,style:!0}),ne(e).forEach(_),i=p(a),n=V(a,"DIV",{class:!0,style:!0}),ne(n).forEach(_),this.h()},h(){k(e,"class","chart md:hidden"),U(e,"height",l[1]),U(e,"width","650px"),U(e,"margin-left","0"),U(e,"margin-top","15px"),U(e,"margin-bottom","10px"),U(e,"overflow","visible"),U(e,"break-inside","avoid"),k(n,"class","chart hidden md:block"),U(n,"height",l[1]),U(n,"width","841px"),U(n,"margin-left","0"),U(n,"margin-top","15px"),U(n,"margin-bottom","10px"),U(n,"overflow","visible"),U(n,"break-inside","avoid")},m(a,u){L(a,e,u),L(a,i,u),L(a,n,u),r||(o=[Ft(t=_i.call(null,e,{config:l[0],ratio:4,echartsOptions:l[5],seriesOptions:l[6],seriesColors:l[13],isMap:l[7],extraHeight:l[8],width:650})),Ft(s=_i.call(null,n,{config:l[0],ratio:4,echartsOptions:l[5],seriesOptions:l[6],seriesColors:l[13],isMap:l[7],extraHeight:l[8],width:841}))],r=!0)},p(a,u){u&2&&U(e,"height",a[1]),t&&vt(t.update)&&u&8673&&t.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:650}),u&2&&U(n,"height",a[1]),s&&vt(s.update)&&u&8673&&s.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:841})},d(a){a&&(_(e),_(i),_(n)),r=!1,bi(o)}}}function er(l){let e,t,i,n,s,r,o;return{c(){e=Y("div"),i=Z(),n=Y("div"),this.h()},l(a){e=V(a,"DIV",{class:!0,style:!0}),ne(e).forEach(_),i=p(a),n=V(a,"DIV",{class:!0,style:!0}),ne(n).forEach(_),this.h()},h(){k(e,"class","chart md:hidden"),U(e,"height",l[1]),U(e,"width",l[11]+"px"),U(e,"margin-left","0"),U(e,"margin-top","15px"),U(e,"margin-bottom","10px"),U(e,"overflow","visible"),U(e,"break-inside","avoid"),k(n,"class","chart hidden md:block"),U(n,"height",l[1]),U(n,"width",l[10]+"px"),U(n,"margin-left","0"),U(n,"margin-top","15px"),U(n,"margin-bottom","10px"),U(n,"overflow","visible"),U(n,"break-inside","avoid")},m(a,u){L(a,e,u),L(a,i,u),L(a,n,u),r||(o=[Ft(t=_i.call(null,e,{config:l[0],ratio:4,echartsOptions:l[5],seriesOptions:l[6],seriesColors:l[13],isMap:l[7],extraHeight:l[8],width:l[11]})),Ft(s=_i.call(null,n,{config:l[0],ratio:4,echartsOptions:l[5],seriesOptions:l[6],seriesColors:l[13],isMap:l[7],extraHeight:l[8],width:l[10]}))],r=!0)},p(a,u){u&2&&U(e,"height",a[1]),u&2048&&U(e,"width",a[11]+"px"),t&&vt(t.update)&&u&10721&&t.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:a[11]}),u&2&&U(n,"height",a[1]),u&1024&&U(n,"width",a[10]+"px"),s&&vt(s.update)&&u&9697&&s.update.call(null,{config:a[0],ratio:4,echartsOptions:a[5],seriesOptions:a[6],seriesColors:a[13],isMap:a[7],extraHeight:a[8],width:a[10]})},d(a){a&&(_(e),_(i),_(n)),r=!1,bi(o)}}}function tr(l){let e;function t(s,r){if(s[3])return xs;if(s[4])return Js}let i=t(l),n=i&&i(l);return{c(){n&&n.c(),e=Ve()},l(s){n&&n.l(s),e=Ve()},m(s,r){n&&n.m(s,r),L(s,e,r)},p(s,[r]){i===(i=t(s))&&n?n.p(s,r):(n&&n.d(1),n=i&&i(s),n&&(n.c(),n.m(e.parentNode,e)))},i:Se,o:Se,d(s){s&&_(e),n&&n.d(s)}}}function ir(l,e,t){let i,n,s,r,o,a,u=Se,h=()=>(u(),u=ot(i,m=>t(13,a=m)),i);l.$$.on_destroy.push(()=>u());const{resolveColorsObject:c}=bt();let{config:g=void 0}=e,{height:T="291px"}=e,{width:S="100%"}=e,{copying:f=!1}=e,{printing:C=!1}=e,{echartsOptions:O=void 0}=e,{seriesOptions:q=void 0}=e,{seriesColors:I=void 0}=e,{isMap:$=!1}=e,{extraHeight:J=void 0}=e,x=!1,j,M;const F=hi("gridConfig");return F&&(x=!0,{cols:j,gapWidth:M}=F),l.$$set=m=>{"config"in m&&t(0,g=m.config),"height"in m&&t(1,T=m.height),"width"in m&&t(2,S=m.width),"copying"in m&&t(3,f=m.copying),"printing"in m&&t(4,C=m.printing),"echartsOptions"in m&&t(5,O=m.echartsOptions),"seriesOptions"in m&&t(6,q=m.seriesOptions),"seriesColors"in m&&t(14,I=m.seriesColors),"isMap"in m&&t(7,$=m.isMap),"extraHeight"in m&&t(8,J=m.extraHeight)},l.$$.update=()=>{l.$$.dirty&16384&&h(t(12,i=c(I))),l.$$.dirty&32768&&t(18,n=Math.min(Number(j),2)),l.$$.dirty&327680&&t(11,s=(650-Number(M)*(n-1))/n),l.$$.dirty&32768&&t(17,r=Math.min(Number(j),3)),l.$$.dirty&196608&&t(10,o=(841-Number(M)*(r-1))/r)},[g,T,S,f,C,O,q,$,J,x,o,s,i,a,I,j,M,r,n]}class lr extends Ze{constructor(e){super(),Je(this,e,ir,tr,pe,{config:0,height:1,width:2,copying:3,printing:4,echartsOptions:5,seriesOptions:6,seriesColors:14,isMap:7,extraHeight:8})}}function nr(l){let e,t,i="Loading...",n,s,r;return{c(){e=Y("div"),t=Y("span"),t.textContent=i,n=Z(),s=Y("div"),this.h()},l(o){e=V(o,"DIV",{role:!0,class:!0});var a=ne(e);t=V(a,"SPAN",{class:!0,"data-svelte-h":!0}),nt(t)!=="svelte-1wtojot"&&(t.textContent=i),n=p(a),s=V(a,"DIV",{class:!0,style:!0}),ne(s).forEach(_),a.forEach(_),this.h()},h(){k(t,"class","sr-only"),k(s,"class","bg-base-100 rounded-md max-w-[100%]"),U(s,"height",l[0]),U(s,"margin-top","15px"),U(s,"margin-bottom","31px"),k(e,"role","status"),k(e,"class","animate-pulse")},m(o,a){L(o,e,a),Q(e,t),Q(e,n),Q(e,s)},p(o,[a]){a&1&&U(s,"height",o[0])},i(o){o&&(r||Rt(()=>{r=bl(e,Zn,{}),r.start()}))},o:Se,d(o){o&&_(e)}}}function sr(l,e,t){let{height:i="231px"}=e;return l.$$set=n=>{"height"in n&&t(0,i=n.height)},[i]}class rr extends Ze{constructor(e){super(),Je(this,e,sr,nr,pe,{height:0})}}function on(l){let e,t,i,n;const s=[ar,or],r=[];function o(a,u){return 1}return e=o(),t=r[e]=s[e](l),{c(){t.c(),i=Ve()},l(a){t.l(a),i=Ve()},m(a,u){r[e].m(a,u),L(a,i,u),n=!0},p(a,u){t.p(a,u)},i(a){n||(R(t),n=!0)},o(a){H(t),n=!1},d(a){a&&_(i),r[e].d(a)}}}function or(l){let e,t,i,n;return{c(){e=Y("div"),this.h()},l(s){e=V(s,"DIV",{class:!0,style:!0}),ne(e).forEach(_),this.h()},h(){k(e,"class","chart svelte-19r8f8"),U(e,"height",l[3]),U(e,"width",l[4]),U(e,"overflow","visible"),U(e,"display",l[15]?"none":"inherit")},m(s,r){L(s,e,r),i||(n=Ft(t=ps.call(null,e,{config:l[0],...l[25],echartsOptions:l[9],seriesOptions:l[10],dispatch:l[24],renderer:l[6],connectGroup:l[12],xAxisLabelOverflow:l[13],seriesColors:l[19],theme:l[20]})),i=!0)},p(s,r){r[0]&8&&U(e,"height",s[3]),r[0]&16&&U(e,"width",s[4]),r[0]&32768&&U(e,"display",s[15]?"none":"inherit"),t&&vt(t.update)&&r[0]&35141185&&t.update.call(null,{config:s[0],...s[25],echartsOptions:s[9],seriesOptions:s[10],dispatch:s[24],renderer:s[6],connectGroup:s[12],xAxisLabelOverflow:s[13],seriesColors:s[19],theme:s[20]})},i:Se,o:Se,d(s){s&&_(e),i=!1,n()}}}function ar(l){let e,t;return e=new rr({props:{height:l[3]}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n[0]&8&&(s.height=i[3]),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function an(l){let e,t,i,n=l[8]&&un(l),s=l[5]&&l[7]&&fn(l);return{c(){e=Y("div"),n&&n.c(),t=Z(),s&&s.c(),this.h()},l(r){e=V(r,"DIV",{class:!0});var o=ne(e);n&&n.l(o),t=p(o),s&&s.l(o),o.forEach(_),this.h()},h(){k(e,"class","chart-footer svelte-19r8f8")},m(r,o){L(r,e,o),n&&n.m(e,null),Q(e,t),s&&s.m(e,null),i=!0},p(r,o){r[8]?n?(n.p(r,o),o[0]&256&&R(n,1)):(n=un(r),n.c(),R(n,1),n.m(e,t)):n&&(He(),H(n,1,1,()=>{n=null}),Ge()),r[5]&&r[7]?s?(s.p(r,o),o[0]&160&&R(s,1)):(s=fn(r),s.c(),R(s,1),s.m(e,null)):s&&(He(),H(s,1,1,()=>{s=null}),Ge())},i(r){i||(R(n),R(s),i=!0)},o(r){H(n),H(s),i=!1},d(r){r&&_(e),n&&n.d(),s&&s.d()}}}function un(l){let e,t;return e=new gl({props:{text:"Save Image",class:"download-button",downloadData:l[32],display:l[17],queryID:l[1],$$slots:{default:[ur]},$$scope:{ctx:l}}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n[0]&16384&&(s.downloadData=i[32]),n[0]&131072&&(s.display=i[17]),n[0]&2&&(s.queryID=i[1]),n[1]&32&&(s.$$scope={dirty:n,ctx:i}),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function ur(l){let e,t,i,n;return{c(){e=$t("svg"),t=$t("rect"),i=$t("circle"),n=$t("path"),this.h()},l(s){e=xt(s,"svg",{xmlns:!0,width:!0,height:!0,viewBox:!0,fill:!0,stroke:!0,"stroke-width":!0,"stroke-linecap":!0,"stroke-linejoin":!0});var r=ne(e);t=xt(r,"rect",{x:!0,y:!0,width:!0,height:!0,rx:!0}),ne(t).forEach(_),i=xt(r,"circle",{cx:!0,cy:!0,r:!0}),ne(i).forEach(_),n=xt(r,"path",{d:!0}),ne(n).forEach(_),r.forEach(_),this.h()},h(){k(t,"x","3"),k(t,"y","3"),k(t,"width","18"),k(t,"height","18"),k(t,"rx","2"),k(i,"cx","8.5"),k(i,"cy","8.5"),k(i,"r","1.5"),k(n,"d","M20.4 14.5L16 10 4 20"),k(e,"xmlns","http://www.w3.org/2000/svg"),k(e,"width","12"),k(e,"height","12"),k(e,"viewBox","0 0 24 24"),k(e,"fill","none"),k(e,"stroke","#000"),k(e,"stroke-width","2"),k(e,"stroke-linecap","round"),k(e,"stroke-linejoin","round")},m(s,r){L(s,e,r),Q(e,t),Q(e,i),Q(e,n)},p:Se,d(s){s&&_(e)}}}function fn(l){let e,t;return e=new gl({props:{text:"Download Data",data:l[5],queryID:l[1],class:"download-button",display:l[17]}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n[0]&32&&(s.data=i[5]),n[0]&2&&(s.queryID=i[1]),n[0]&131072&&(s.display=i[17]),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function dn(l){let e,t;return e=new Jn({props:{source:JSON.stringify(l[0],void 0,3),copyToClipboard:!0,$$slots:{default:[fr]},$$scope:{ctx:l}}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n[0]&1&&(s.source=JSON.stringify(i[0],void 0,3)),n[0]&1|n[1]&32&&(s.$$scope={dirty:n,ctx:i}),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function fr(l){let e=JSON.stringify(l[0],void 0,3)+"",t;return{c(){t=Pe(e)},l(i){t=ve(i,e)},m(i,n){L(i,t,n)},p(i,n){n[0]&1&&e!==(e=JSON.stringify(i[0],void 0,3)+"")&&je(t,e)},d(i){i&&_(t)}}}function hn(l){let e,t,i,n;return{c(){e=Y("div"),this.h()},l(s){e=V(s,"DIV",{class:!0,style:!0}),ne(e).forEach(_),this.h()},h(){k(e,"class","chart svelte-19r8f8"),U(e,"display","none"),U(e,"visibility","visible"),U(e,"height",l[3]),U(e,"width","666px"),U(e,"margin-left","0"),U(e,"margin-top","15px"),U(e,"margin-bottom","15px"),U(e,"overflow","visible")},m(s,r){L(s,e,r),i||(n=Ft(t=Zs.call(null,e,{config:l[0],...l[25],echartsOptions:l[9],seriesOptions:l[10],seriesColors:l[19],queryID:l[1],evidenceChartTitle:l[2],theme:l[20],backgroundColor:l[21].colors["base-100"]})),i=!0)},p(s,r){r[0]&8&&U(e,"height",s[3]),t&&vt(t.update)&&r[0]&37225991&&t.update.call(null,{config:s[0],...s[25],echartsOptions:s[9],seriesOptions:s[10],seriesColors:s[19],queryID:s[1],evidenceChartTitle:s[2],theme:s[20],backgroundColor:s[21].colors["base-100"]})},d(s){s&&_(e),i=!1,n()}}}function dr(l){let e,t,i,n,s,r,o,a,u,h,c=!l[16]&&on(l);i=new lr({props:{config:l[0],height:l[3],width:l[4],copying:l[15],printing:l[16],echartsOptions:l[9],seriesOptions:l[10],seriesColors:l[18]}});let g=(l[7]||l[8])&&an(l),T=l[11]&&!l[16]&&dn(l),S=l[14]&&hn(l);return{c(){e=Y("div"),c&&c.c(),t=Z(),ye(i.$$.fragment),n=Z(),g&&g.c(),s=Z(),T&&T.c(),r=Z(),S&&S.c(),o=Ve(),this.h()},l(f){e=V(f,"DIV",{role:!0,class:!0});var C=ne(e);c&&c.l(C),t=p(C),_e(i.$$.fragment,C),n=p(C),g&&g.l(C),s=p(C),T&&T.l(C),C.forEach(_),r=p(f),S&&S.l(f),o=Ve(),this.h()},h(){k(e,"role","none"),k(e,"class","chart-container mt-2 mb-3 svelte-19r8f8")},m(f,C){L(f,e,C),c&&c.m(e,null),Q(e,t),me(i,e,null),Q(e,n),g&&g.m(e,null),Q(e,s),T&&T.m(e,null),L(f,r,C),S&&S.m(f,C),L(f,o,C),a=!0,u||(h=[Qe(window,"copy",l[27]),Qe(window,"beforeprint",l[28]),Qe(window,"afterprint",l[29]),Qe(window,"export-beforeprint",l[30]),Qe(window,"export-afterprint",l[31]),Qe(e,"mouseenter",l[33]),Qe(e,"mouseleave",l[34])],u=!0)},p(f,C){f[16]?c&&(He(),H(c,1,1,()=>{c=null}),Ge()):c?(c.p(f,C),C[0]&65536&&R(c,1)):(c=on(f),c.c(),R(c,1),c.m(e,t));const O={};C[0]&1&&(O.config=f[0]),C[0]&8&&(O.height=f[3]),C[0]&16&&(O.width=f[4]),C[0]&32768&&(O.copying=f[15]),C[0]&65536&&(O.printing=f[16]),C[0]&512&&(O.echartsOptions=f[9]),C[0]&1024&&(O.seriesOptions=f[10]),C[0]&262144&&(O.seriesColors=f[18]),i.$set(O),f[7]||f[8]?g?(g.p(f,C),C[0]&384&&R(g,1)):(g=an(f),g.c(),R(g,1),g.m(e,s)):g&&(He(),H(g,1,1,()=>{g=null}),Ge()),f[11]&&!f[16]?T?(T.p(f,C),C[0]&67584&&R(T,1)):(T=dn(f),T.c(),R(T,1),T.m(e,null)):T&&(He(),H(T,1,1,()=>{T=null}),Ge()),f[14]?S?S.p(f,C):(S=hn(f),S.c(),S.m(o.parentNode,o)):S&&(S.d(1),S=null)},i(f){a||(R(c),R(i.$$.fragment,f),R(g),R(T),a=!0)},o(f){H(c),H(i.$$.fragment,f),H(g),H(T),a=!1},d(f){f&&(_(e),_(r),_(o)),c&&c.d(),ce(i),g&&g.d(),T&&T.d(),S&&S.d(f),u=!1,bi(h)}}}function hr(l,e,t){let i;const n=["config","queryID","evidenceChartTitle","height","width","data","renderer","downloadableData","downloadableImage","echartsOptions","seriesOptions","printEchartsConfig","seriesColors","connectGroup","xAxisLabelOverflow"];let s=Fl(e,n),r,o=Se,a=()=>(o(),o=ot(i,W=>t(19,r=W)),i),u,h;l.$$.on_destroy.push(()=>o());const{activeAppearance:c,theme:g,resolveColorsObject:T}=bt();st(l,c,W=>t(20,u=W)),st(l,g,W=>t(21,h=W));let{config:S=void 0}=e,{queryID:f=void 0}=e,{evidenceChartTitle:C=void 0}=e,{height:O="291px"}=e,{width:q="100%"}=e,{data:I}=e,{renderer:$=void 0}=e,{downloadableData:J=void 0}=e,{downloadableImage:x=void 0}=e,{echartsOptions:j=void 0}=e,{seriesOptions:M=void 0}=e,{printEchartsConfig:F}=e,{seriesColors:m=void 0}=e,{connectGroup:B=void 0}=e,{xAxisLabelOverflow:D=void 0}=e;const N=Un();let z=!1,te=!1,K=!1,le=!1;const P=()=>{t(15,te=!0),Hn(),setTimeout(()=>{t(15,te=!1)},0)},ie=()=>t(16,K=!0),re=()=>t(16,K=!1),G=()=>t(16,K=!0),X=()=>t(16,K=!1),ue=()=>{t(14,z=!0),setTimeout(()=>{t(14,z=!1)},0)},fe=()=>t(17,le=!0),Te=()=>t(17,le=!1);return l.$$set=W=>{e=ci(ci({},e),cl(W)),t(25,s=Fl(e,n)),"config"in W&&t(0,S=W.config),"queryID"in W&&t(1,f=W.queryID),"evidenceChartTitle"in W&&t(2,C=W.evidenceChartTitle),"height"in W&&t(3,O=W.height),"width"in W&&t(4,q=W.width),"data"in W&&t(5,I=W.data),"renderer"in W&&t(6,$=W.renderer),"downloadableData"in W&&t(7,J=W.downloadableData),"downloadableImage"in W&&t(8,x=W.downloadableImage),"echartsOptions"in W&&t(9,j=W.echartsOptions),"seriesOptions"in W&&t(10,M=W.seriesOptions),"printEchartsConfig"in W&&t(11,F=W.printEchartsConfig),"seriesColors"in W&&t(26,m=W.seriesColors),"connectGroup"in W&&t(12,B=W.connectGroup),"xAxisLabelOverflow"in W&&t(13,D=W.xAxisLabelOverflow)},l.$$.update=()=>{l.$$.dirty[0]&67108864&&a(t(18,i=T(m)))},[S,f,C,O,q,I,$,J,x,j,M,F,B,D,z,te,K,le,i,r,u,h,c,g,N,s,m,P,ie,re,G,X,ue,fe,Te]}class cr extends Ze{constructor(e){super(),Je(this,e,hr,dr,pe,{config:0,queryID:1,evidenceChartTitle:2,height:3,width:4,data:5,renderer:6,downloadableData:7,downloadableImage:8,echartsOptions:9,seriesOptions:10,printEchartsConfig:11,seriesColors:26,connectGroup:12,xAxisLabelOverflow:13},null,[-1,-1])}}function yi(l,e){const t=new Set(l.map(i=>i[e]));return Array.from(t)}function mr(l,e){return Mt(l,xn({count:$n(e)}))[0].count}function _r(l,e,t){let i;if(typeof t!="object")i=Mt(l,zl(e,jl({xTotal:ql(t)})),ul({percentOfX:Yl(t,"xTotal")}),Gl({percentOfX:t+"_pct"}));else{i=Mt(l,ul({valueSum:0}));for(let n=0;n<i.length;n++){i[n].valueSum=0;for(let s=0;s<t.length;s++)i[n].valueSum=i[n].valueSum+i[n][t[s]]}i=Mt(i,zl(e,jl({xTotal:ql("valueSum")})));for(let n=0;n<t.length;n++)i=Mt(i,ul({percentOfX:Yl(t[n],"xTotal")}),Gl({percentOfX:t[n]+"_pct"}))}return i}function fl(l,e,t){return[...l].sort((i,n)=>(i[e]<n[e]?-1:1)*(t?1:-1))}function Dn(l,e,t){const i=e+t;return l%i<e?0:1}function yr(l){let e,t;return e=new En({props:{error:l[14],title:l[8]}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n[0]&16384&&(s.error=i[14]),n[0]&256&&(s.title=i[8]),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function br(l){let e,t,i;const n=l[136].default,s=Ri(n,l,l[135],null);return t=new cr({props:{config:l[20],height:l[15],width:l[13],data:l[0],queryID:l[6],evidenceChartTitle:l[7],showAllXAxisLabels:l[1],swapXY:l[3],echartsOptions:l[9],seriesOptions:l[10],printEchartsConfig:l[2],renderer:l[11],downloadableData:l[4],downloadableImage:l[5],connectGroup:l[12],xAxisLabelOverflow:l[23],seriesColors:l[16]}}),{c(){s&&s.c(),e=Z(),ye(t.$$.fragment)},l(r){s&&s.l(r),e=p(r),_e(t.$$.fragment,r)},m(r,o){s&&s.m(r,o),L(r,e,o),me(t,r,o),i=!0},p(r,o){s&&s.p&&(!i||o[4]&2048)&&Fi(s,n,r,r[135],i?Pi(n,r[135],o,null):vi(r[135]),null);const a={};o[0]&1048576&&(a.config=r[20]),o[0]&32768&&(a.height=r[15]),o[0]&8192&&(a.width=r[13]),o[0]&1&&(a.data=r[0]),o[0]&64&&(a.queryID=r[6]),o[0]&128&&(a.evidenceChartTitle=r[7]),o[0]&2&&(a.showAllXAxisLabels=r[1]),o[0]&8&&(a.swapXY=r[3]),o[0]&512&&(a.echartsOptions=r[9]),o[0]&1024&&(a.seriesOptions=r[10]),o[0]&4&&(a.printEchartsConfig=r[2]),o[0]&2048&&(a.renderer=r[11]),o[0]&16&&(a.downloadableData=r[4]),o[0]&32&&(a.downloadableImage=r[5]),o[0]&4096&&(a.connectGroup=r[12]),o[0]&65536&&(a.seriesColors=r[16]),t.$set(a)},i(r){i||(R(s,r),R(t.$$.fragment,r),i=!0)},o(r){H(s,r),H(t.$$.fragment,r),i=!1},d(r){r&&_(e),s&&s.d(r),ce(t,r)}}}function gr(l){let e,t,i,n;const s=[br,yr],r=[];function o(a,u){return a[14]?1:0}return e=o(l),t=r[e]=s[e](l),{c(){t.c(),i=Ve()},l(a){t.l(a),i=Ve()},m(a,u){r[e].m(a,u),L(a,i,u),n=!0},p(a,u){let h=e;e=o(a),e===h?r[e].p(a,u):(He(),H(r[h],1,1,()=>{r[h]=null}),Ge(),t=r[e],t?t.p(a,u):(t=r[e]=s[e](a),t.c()),R(t,1),t.m(i.parentNode,i))},i(a){n||(R(t),n=!0)},o(a){H(t),n=!1},d(a){a&&_(i),r[e].d(a)}}}function kr(l,e,t){let i,n,s,r,o,a=Se,u=()=>(a(),a=ot(s,b=>t(131,o=b)),s),h,c,g=Se,T=()=>(g(),g=ot(n,b=>t(133,c=b)),n),S,f=Se,C=()=>(f(),f=ot(i,b=>t(134,S=b)),i),O;l.$$.on_destroy.push(()=>a()),l.$$.on_destroy.push(()=>g()),l.$$.on_destroy.push(()=>f());let{$$slots:q={},$$scope:I}=e,$=_l({}),J=_l({});st(l,J,b=>t(20,O=b));const{theme:x,resolveColor:j,resolveColorsObject:M,resolveColorPalette:F}=bt();st(l,x,b=>t(132,h=b));let{data:m=void 0}=e,{queryID:B=void 0}=e,{x:D=void 0}=e,{y:N=void 0}=e,{y2:z=void 0}=e,{series:te=void 0}=e,{size:K=void 0}=e,{tooltipTitle:le=void 0}=e,{showAllXAxisLabels:P=void 0}=e,{printEchartsConfig:ie=!1}=e,re=!!N,G=!!D,{swapXY:X=!1}=e,{title:ue=void 0}=e,{subtitle:fe=void 0}=e,{chartType:Te="Chart"}=e,{bubble:W=!1}=e,{hist:se=!1}=e,{boxplot:De=!1}=e,Ee,{xType:ae=void 0}=e,{xAxisTitle:be="false"}=e,{xBaseline:ge=!0}=e,{xTickMarks:de=!1}=e,{xGridlines:Le=!1}=e,{xAxisLabels:Me=!0}=e,{sort:Oe=!0}=e,{xFmt:Ie=void 0}=e,{xMin:oe=void 0}=e,{xMax:Be=void 0}=e,{yLog:ze=!1}=e,{yType:Ue=ze===!0?"log":"value"}=e,{yLogBase:Fe=10}=e,{yAxisTitle:E="false"}=e,{yBaseline:ke=!1}=e,{yTickMarks:we=!1}=e,{yGridlines:Ce=!0}=e,{yAxisLabels:A=!0}=e,{yMin:he=void 0}=e,{yMax:Ae=void 0}=e,{yScale:d=!1}=e,{yFmt:v=void 0}=e,{yAxisColor:rt="true"}=e,{y2AxisTitle:We="false"}=e,{y2Baseline:xe=!1}=e,{y2TickMarks:Ye=!1}=e,{y2Gridlines:Xe=!0}=e,{y2AxisLabels:$e=!0}=e,{y2Min:w=void 0}=e,{y2Max:mt=void 0}=e,{y2Scale:at=!1}=e,{y2Fmt:gt=void 0}=e,{y2AxisColor:zt="true"}=e,{sizeFmt:At=void 0}=e,{colorPalette:qt="default"}=e,{legend:et=void 0}=e,{echartsOptions:ti=void 0}=e,{seriesOptions:ii=void 0}=e,{seriesColors:Bt=void 0}=e,{stackType:Ut=void 0}=e,{stacked100:kt=!1}=e,{chartAreaHeight:lt}=e,{renderer:y=void 0}=e,{downloadableData:gi=!0}=e,{downloadableImage:ki=!0}=e,{connectGroup:Cl=void 0}=e,{leftPadding:zi=void 0}=e,{rightPadding:qi=void 0}=e,{xLabelWrap:li=!1}=e;const Fn=li?"break":"truncate";let Ne,wi,Si=[],Ht=[],Bi,ni,ft,Ui,dt,Ke,_t,Ti,Hi,si,Ci,Gi,Ei,Gt,ji,Wi,ri,jt,Vi,Yi,Xi,Ki,Qi,pi,Zi,Ji,xi,$i,el,Wt,oi,ai,Ai,Li,tl,il,Vt,ll,nl,Oi,El,sl,Lt=[],Yt=!0,yt=[],ui=[],ut,fi,rl,Ot;return l.$$set=b=>{"data"in b&&t(0,m=b.data),"queryID"in b&&t(6,B=b.queryID),"x"in b&&t(24,D=b.x),"y"in b&&t(25,N=b.y),"y2"in b&&t(49,z=b.y2),"series"in b&&t(50,te=b.series),"size"in b&&t(51,K=b.size),"tooltipTitle"in b&&t(52,le=b.tooltipTitle),"showAllXAxisLabels"in b&&t(1,P=b.showAllXAxisLabels),"printEchartsConfig"in b&&t(2,ie=b.printEchartsConfig),"swapXY"in b&&t(3,X=b.swapXY),"title"in b&&t(7,ue=b.title),"subtitle"in b&&t(53,fe=b.subtitle),"chartType"in b&&t(8,Te=b.chartType),"bubble"in b&&t(54,W=b.bubble),"hist"in b&&t(55,se=b.hist),"boxplot"in b&&t(56,De=b.boxplot),"xType"in b&&t(26,ae=b.xType),"xAxisTitle"in b&&t(27,be=b.xAxisTitle),"xBaseline"in b&&t(28,ge=b.xBaseline),"xTickMarks"in b&&t(29,de=b.xTickMarks),"xGridlines"in b&&t(30,Le=b.xGridlines),"xAxisLabels"in b&&t(31,Me=b.xAxisLabels),"sort"in b&&t(32,Oe=b.sort),"xFmt"in b&&t(57,Ie=b.xFmt),"xMin"in b&&t(58,oe=b.xMin),"xMax"in b&&t(59,Be=b.xMax),"yLog"in b&&t(33,ze=b.yLog),"yType"in b&&t(60,Ue=b.yType),"yLogBase"in b&&t(61,Fe=b.yLogBase),"yAxisTitle"in b&&t(34,E=b.yAxisTitle),"yBaseline"in b&&t(35,ke=b.yBaseline),"yTickMarks"in b&&t(36,we=b.yTickMarks),"yGridlines"in b&&t(37,Ce=b.yGridlines),"yAxisLabels"in b&&t(38,A=b.yAxisLabels),"yMin"in b&&t(62,he=b.yMin),"yMax"in b&&t(63,Ae=b.yMax),"yScale"in b&&t(39,d=b.yScale),"yFmt"in b&&t(64,v=b.yFmt),"yAxisColor"in b&&t(65,rt=b.yAxisColor),"y2AxisTitle"in b&&t(40,We=b.y2AxisTitle),"y2Baseline"in b&&t(41,xe=b.y2Baseline),"y2TickMarks"in b&&t(42,Ye=b.y2TickMarks),"y2Gridlines"in b&&t(43,Xe=b.y2Gridlines),"y2AxisLabels"in b&&t(44,$e=b.y2AxisLabels),"y2Min"in b&&t(66,w=b.y2Min),"y2Max"in b&&t(67,mt=b.y2Max),"y2Scale"in b&&t(45,at=b.y2Scale),"y2Fmt"in b&&t(68,gt=b.y2Fmt),"y2AxisColor"in b&&t(69,zt=b.y2AxisColor),"sizeFmt"in b&&t(70,At=b.sizeFmt),"colorPalette"in b&&t(71,qt=b.colorPalette),"legend"in b&&t(46,et=b.legend),"echartsOptions"in b&&t(9,ti=b.echartsOptions),"seriesOptions"in b&&t(10,ii=b.seriesOptions),"seriesColors"in b&&t(72,Bt=b.seriesColors),"stackType"in b&&t(73,Ut=b.stackType),"stacked100"in b&&t(74,kt=b.stacked100),"chartAreaHeight"in b&&t(47,lt=b.chartAreaHeight),"renderer"in b&&t(11,y=b.renderer),"downloadableData"in b&&t(4,gi=b.downloadableData),"downloadableImage"in b&&t(5,ki=b.downloadableImage),"connectGroup"in b&&t(12,Cl=b.connectGroup),"leftPadding"in b&&t(75,zi=b.leftPadding),"rightPadding"in b&&t(76,qi=b.rightPadding),"xLabelWrap"in b&&t(48,li=b.xLabelWrap),"$$scope"in b&&t(135,I=b.$$scope)},l.$$.update=()=>{var b,Al,Ll,Ol,Il,Dl;if(l.$$.dirty[0]&4&&t(2,ie=Re(ie)),l.$$.dirty[0]&8&&t(3,X=Re(X)),l.$$.dirty[0]&268435456&&t(28,ge=Re(ge)),l.$$.dirty[0]&536870912&&t(29,de=Re(de)),l.$$.dirty[0]&1073741824&&t(30,Le=Re(Le)),l.$$.dirty[1]&1&&t(31,Me=Re(Me)),l.$$.dirty[1]&2&&t(32,Oe=Re(Oe)),l.$$.dirty[1]&4&&t(33,ze=Re(ze)),l.$$.dirty[1]&16&&t(35,ke=Re(ke)),l.$$.dirty[1]&32&&t(36,we=Re(we)),l.$$.dirty[1]&64&&t(37,Ce=Re(Ce)),l.$$.dirty[1]&128&&t(38,A=Re(A)),l.$$.dirty[1]&256&&t(39,d=Re(d)),l.$$.dirty[2]&8&&C(t(19,i=j(rt))),l.$$.dirty[1]&1024&&t(41,xe=Re(xe)),l.$$.dirty[1]&2048&&t(42,Ye=Re(Ye)),l.$$.dirty[1]&4096&&t(43,Xe=Re(Xe)),l.$$.dirty[1]&8192&&t(44,$e=Re($e)),l.$$.dirty[1]&16384&&t(45,at=Re(at)),l.$$.dirty[2]&128&&T(t(18,n=j(zt))),l.$$.dirty[2]&512&&u(t(17,s=F(qt))),l.$$.dirty[2]&1024&&t(16,r=M(Bt)),l.$$.dirty[0]&16&&t(4,gi=Re(gi)),l.$$.dirty[0]&32&&t(5,ki=Re(ki)),l.$$.dirty[1]&131072&&t(48,li=Re(li)),l.$$.dirty[0]&2130731403|l.$$.dirty[1]&2147352575|l.$$.dirty[2]&2147481975|l.$$.dirty[3]&2147483647|l.$$.dirty[4]&2047)try{if(t(14,fi=void 0),t(124,Lt=[]),t(83,Ht=[]),t(126,yt=[]),t(127,ui=[]),t(85,ni=[]),t(77,re=!!N),t(78,G=!!D),Bl(m),t(80,Ne=Ni(m)),t(81,wi=Object.keys(Ne)),G||t(24,D=wi[0]),!re){t(82,Si=wi.filter(function(ee){return![D,te,K].includes(ee)}));for(let ee=0;ee<Si.length;ee++)t(85,ni=Si[ee]),t(84,Bi=Ne[ni].type),Bi==="number"&&Ht.push(ni);t(25,N=Ht.length>1?Ht:Ht[0])}W?t(79,Ee={x:D,y:N,size:K}):se?t(79,Ee={x:D}):De?t(79,Ee={}):t(79,Ee={x:D,y:N});for(let ee in Ee)Ee[ee]==null&&Lt.push(ee);if(Lt.length===1)throw Error(new Intl.ListFormat().format(Lt)+" is required");if(Lt.length>1)throw Error(new Intl.ListFormat().format(Lt)+" are required");if(kt===!0&&N.includes("_pct")&&Yt===!1)if(typeof N=="object"){for(let ee=0;ee<N.length;ee++)t(25,N[ee]=N[ee].replace("_pct",""),N);t(125,Yt=!1)}else t(25,N=N.replace("_pct","")),t(125,Yt=!1);if(D&&yt.push(D),N)if(typeof N=="object")for(t(128,ut=0);ut<N.length;t(128,ut++,ut))yt.push(N[ut]);else yt.push(N);if(z)if(typeof z=="object")for(t(128,ut=0);ut<z.length;t(128,ut++,ut))yt.push(z[ut]);else yt.push(z);if(K&&yt.push(K),te&&ui.push(te),le&&ui.push(le),Bl(m,yt,ui),kt===!0){if(t(0,m=_r(m,D,N)),typeof N=="object"){for(let ee=0;ee<N.length;ee++)t(25,N[ee]=N[ee]+"_pct",N);t(125,Yt=!1)}else t(25,N=N+"_pct"),t(125,Yt=!1);t(80,Ne=Ni(m))}switch(t(86,ft=Ne[D].type),ft){case"number":t(86,ft="value");break;case"string":t(86,ft="category");break;case"date":t(86,ft="time");break;default:break}if(t(26,ae=ae==="category"?"category":ft),P?t(1,P=P==="true"||P===!0):t(1,P=ae==="category"),X&&ae!=="category")throw Error("Horizontal charts do not support a value or time-based x-axis. You can either change your SQL query to output string values or set swapXY=false.");if(X&&z)throw Error("Horizontal charts do not support a secondary y-axis. You can either set swapXY=false or remove the y2 prop from your chart.");if(X&&t(26,ae="category"),t(87,Ui=ft==="value"&&ae==="category"),t(0,m=Oe?ft==="category"?fl(m,N,!1):fl(m,D,!0):m),ft==="time"&&t(0,m=fl(m,D,!0)),t(129,rl=Ni(m,"array")),t(130,Ot=rl.filter(ee=>ee.type==="date")),t(130,Ot=Ot.map(ee=>ee.id)),Ot.length>0)for(let ee=0;ee<Ot.length;ee++)t(0,m=es(m,Ot[ee]));Ie?t(88,dt=ct(Ie,(b=Ne[D].format)==null?void 0:b.valueType)):t(88,dt=Ne[D].format),N?v?typeof N=="object"?t(89,Ke=ct(v,(Al=Ne[N[0]].format)==null?void 0:Al.valueType)):t(89,Ke=ct(v,(Ll=Ne[N].format)==null?void 0:Ll.valueType)):typeof N=="object"?t(89,Ke=Ne[N[0]].format):t(89,Ke=Ne[N].format):t(89,Ke="str"),z&&(gt?typeof z=="object"?t(90,_t=ct(gt,(Ol=Ne[z[0]].format)==null?void 0:Ol.valueType)):t(90,_t=ct(gt,(Il=Ne[z].format)==null?void 0:Il.valueType)):typeof z=="object"?t(90,_t=Ne[z[0]].format):t(90,_t=Ne[z].format)),K&&(At?t(91,Ti=ct(At,(Dl=Ne[K].format)==null?void 0:Dl.valueType)):t(91,Ti=Ne[K].format)),t(92,Hi=Ne[D].columnUnitSummary),N&&(typeof N=="object"?t(93,si=Ne[N[0]].columnUnitSummary):t(93,si=Ne[N].columnUnitSummary)),z&&(typeof z=="object"?t(94,Ci=Ne[z[0]].columnUnitSummary):t(94,Ci=Ne[z].columnUnitSummary)),t(27,be=be==="true"?Tt(D,dt):be==="false"?"":be),t(34,E=E==="true"?typeof N=="object"?"":Tt(N,Ke):E==="false"?"":E),t(40,We=We==="true"?typeof z=="object"?"":Tt(z,_t):We==="false"?"":We);let Xt=typeof N=="object"?N.length:1,Ml=te?mr(m,te):1,di=Xt*Ml,ol=typeof z=="object"?z.length:z?1:0,al=di+ol;if(et!==void 0&&t(46,et=et==="true"||et===!0),t(46,et=et??al>1),kt===!0&&ze===!0)throw Error("Log axis cannot be used in a 100% stacked chart");if(Ut==="stacked"&&al>1&&ze===!0)throw Error("Log axis cannot be used in a stacked chart");let Kt;if(typeof N=="object"){Kt=Ne[N[0]].columnUnitSummary.min;for(let ee=0;ee<N.length;ee++)Ne[N[ee]].columnUnitSummary.min<Kt&&(Kt=Ne[N[ee]].columnUnitSummary.min)}else N&&(Kt=Ne[N].columnUnitSummary.min);if(ze===!0&&Kt<=0&&Kt!==null)throw Error("Log axis cannot display values less than or equal to zero");$.update(ee=>({...ee,data:m,x:D,y:N,y2:z,series:te,swapXY:X,sort:Oe,xType:ae,xFormat:dt,yFormat:Ke,y2Format:_t,sizeFormat:Ti,xMismatch:Ui,size:K,yMin:he,y2Min:w,columnSummary:Ne,xAxisTitle:be,yAxisTitle:E,y2AxisTitle:We,tooltipTitle:le,chartAreaHeight:lt,chartType:Te,yCount:Xt,y2Count:ol})),t(95,Gi=yi(m,D));let Nl;if(X?t(96,Ei={type:Ue,logBase:Fe,position:"top",axisLabel:{show:A,hideOverlap:!0,showMaxLabel:!0,formatter(ee){return Di(ee,Ke,si)},margin:4},min:he,max:Ae,scale:d,splitLine:{show:Ce},axisLine:{show:ke,onZero:!1},axisTick:{show:we},boundaryGap:!1,z:2}):t(96,Ei={type:ae,min:oe,max:Be,tooltip:{show:!0,position:"inside",formatter(ee){if(ee.isTruncated())return ee.name}},splitLine:{show:Le},axisLine:{show:ge},axisTick:{show:de},axisLabel:{show:Me,hideOverlap:!0,showMaxLabel:ae==="category"||ae==="value",formatter:ae==="time"||ae==="category"?!1:function(ee){return Di(ee,dt,Hi)},margin:6},scale:!0,z:2}),X?t(97,Gt={type:ae,inverse:"true",splitLine:{show:Le},axisLine:{show:ge},axisTick:{show:de},axisLabel:{show:Me,hideOverlap:!0},scale:!0,min:oe,max:Be,z:2}):(t(97,Gt={type:Ue,logBase:Fe,splitLine:{show:Ce},axisLine:{show:ke,onZero:!1},axisTick:{show:we},axisLabel:{show:A,hideOverlap:!0,margin:4,formatter(ee){return Di(ee,Ke,si)},color:z?S==="true"?o[0]:S!=="false"?S:void 0:void 0},name:E,nameLocation:"end",nameTextStyle:{align:"left",verticalAlign:"top",padding:[0,5,0,0],color:z?S==="true"?o[0]:S!=="false"?S:void 0:void 0},nameGap:6,min:he,max:Ae,scale:d,boundaryGap:["0%","1%"],z:2}),Nl={type:"value",show:!1,alignTicks:!0,splitLine:{show:Xe},axisLine:{show:xe,onZero:!1},axisTick:{show:Ye},axisLabel:{show:$e,hideOverlap:!0,margin:4,formatter(ee){return Di(ee,_t,Ci)},color:c==="true"?o[di]:c!=="false"?c:void 0},name:We,nameLocation:"end",nameTextStyle:{align:"right",verticalAlign:"top",padding:[0,0,0,5],color:c==="true"?o[di]:c!=="false"?c:void 0},nameGap:6,min:w,max:mt,scale:at,boundaryGap:["0%","1%"],z:2},t(97,Gt=[Gt,Nl])),lt){if(t(47,lt=Number(lt)),isNaN(lt))throw Error("chartAreaHeight must be a number");if(lt<=0)throw Error("chartAreaHeight must be a positive number")}else t(47,lt=180);t(100,ri=!!ue),t(101,jt=!!fe),t(102,Vi=et*(te!==null||typeof N=="object"&&N.length>1)),t(103,Yi=E!==""&&X),t(104,Xi=be!==""&&!X),t(105,Ki=15),t(106,Qi=13),t(107,pi=6*jt),t(108,Zi=ri*Ki+jt*Qi+pi*Math.max(ri,jt)),t(109,Ji=10),t(110,xi=10),t(111,$i=14),t(112,el=14),t(113,Wt=15),t(113,Wt=Wt*Vi),t(114,oi=7),t(114,oi=oi*Math.max(ri,jt)),t(115,ai=Zi+oi),t(116,Ai=ai+Wt+el*Yi+Ji),t(117,Li=Xi*$i+xi),t(121,ll=8),t(123,Oi=1),X&&(t(122,nl=Gi.length),t(123,Oi=Math.max(1,nl/ll))),t(118,tl=lt*Oi+Ai+Li),t(119,il=ai+Wt+7),t(15,El=tl+"px"),t(13,sl="100%"),t(120,Vt=X?E:be),Vt!==""&&t(120,Vt=Vt+" →"),t(98,ji={id:"horiz-axis-title",type:"text",style:{text:Vt,textAlign:"right",fill:h.colors["base-content-muted"]},cursor:"auto",right:X?"2%":"3%",top:X?il:null,bottom:X?null:"2%"}),t(99,Wi={title:{text:ue,subtext:fe,subtextStyle:{width:sl}},tooltip:{trigger:"axis",show:!0,formatter(ee){let Qt,pt,Zt,Ii;if(al>1){pt=ee[0].value[X?1:0],Qt=`<span id="tooltip" style='font-weight: 600;'>${it(pt,dt)}</span>`;for(let It=ee.length-1;It>=0;It--)ee[It].seriesName!=="stackTotal"&&(Zt=ee[It].value[X?0:1],Qt=Qt+`<br> <span style='font-size: 11px;'>${ee[It].marker} ${ee[It].seriesName}<span/><span style='float:right; margin-left: 10px; font-size: 12px;'>${it(Zt,Dn(ee[It].componentIndex,Xt,ol)===0?Ke:_t)}</span>`)}else ae==="value"?(pt=ee[0].value[X?1:0],Zt=ee[0].value[X?0:1],Ii=ee[0].seriesName,Qt=`<span id="tooltip" style='font-weight: 600;'>${Tt(D,dt)}: </span><span style='float:right; margin-left: 10px;'>${it(pt,dt)}</span><br/><span style='font-weight: 600;'>${Tt(Ii,Ke)}: </span><span style='float:right; margin-left: 10px;'>${it(Zt,Ke)}</span>`):(pt=ee[0].value[X?1:0],Zt=ee[0].value[X?0:1],Ii=ee[0].seriesName,Qt=`<span id="tooltip" style='font-weight: 600;'>${it(pt,dt)}</span><br/><span>${Tt(Ii,Ke)}: </span><span style='float:right; margin-left: 10px;'>${it(Zt,Ke)}</span>`);return Qt},confine:!0,axisPointer:{type:"shadow"},extraCssText:'box-shadow: 0 3px 6px rgba(0,0,0,.15); box-shadow: 0 2px 4px rgba(0,0,0,.12); z-index: 1; font-feature-settings: "cv02", "tnum";',order:"valueDesc"},legend:{show:et,type:"scroll",top:ai,padding:[0,0,0,0],data:[]},grid:{left:zi??(X?"1%":"0.8%"),right:qi??(X?"4%":"3%"),bottom:Li,top:Ai,containLabel:!0},xAxis:Ei,yAxis:Gt,series:[],animation:!0,graphic:ji,color:o}),J.update(()=>Wi)}catch(Xt){if(t(14,fi=Xt.message),console.error("\x1B[31m%s\x1B[0m",`Error in ${Te}: ${Xt.message}`),ts)throw fi;$.update(di=>({...di,error:fi}))}l.$$.dirty[0]&1},ml(Sl,$),ml(Tl,J),[m,P,ie,X,gi,ki,B,ue,Te,ti,ii,y,Cl,sl,fi,El,r,s,n,i,O,J,x,Fn,D,N,ae,be,ge,de,Le,Me,Oe,ze,E,ke,we,Ce,A,d,We,xe,Ye,Xe,$e,at,et,lt,li,z,te,K,le,fe,W,se,De,Ie,oe,Be,Ue,Fe,he,Ae,v,rt,w,mt,gt,zt,At,qt,Bt,Ut,kt,zi,qi,re,G,Ee,Ne,wi,Si,Ht,Bi,ni,ft,Ui,dt,Ke,_t,Ti,Hi,si,Ci,Gi,Ei,Gt,ji,Wi,ri,jt,Vi,Yi,Xi,Ki,Qi,pi,Zi,Ji,xi,$i,el,Wt,oi,ai,Ai,Li,tl,il,Vt,ll,nl,Oi,Lt,Yt,yt,ui,ut,rl,Ot,o,h,c,S,I,q]}class wr extends Ze{constructor(e){super(),Je(this,e,kr,gr,pe,{data:0,queryID:6,x:24,y:25,y2:49,series:50,size:51,tooltipTitle:52,showAllXAxisLabels:1,printEchartsConfig:2,swapXY:3,title:7,subtitle:53,chartType:8,bubble:54,hist:55,boxplot:56,xType:26,xAxisTitle:27,xBaseline:28,xTickMarks:29,xGridlines:30,xAxisLabels:31,sort:32,xFmt:57,xMin:58,xMax:59,yLog:33,yType:60,yLogBase:61,yAxisTitle:34,yBaseline:35,yTickMarks:36,yGridlines:37,yAxisLabels:38,yMin:62,yMax:63,yScale:39,yFmt:64,yAxisColor:65,y2AxisTitle:40,y2Baseline:41,y2TickMarks:42,y2Gridlines:43,y2AxisLabels:44,y2Min:66,y2Max:67,y2Scale:45,y2Fmt:68,y2AxisColor:69,sizeFmt:70,colorPalette:71,legend:46,echartsOptions:9,seriesOptions:10,seriesColors:72,stackType:73,stacked100:74,chartAreaHeight:47,renderer:11,downloadableData:4,downloadableImage:5,connectGroup:12,leftPadding:75,rightPadding:76,xLabelWrap:48},null,[-1,-1,-1,-1,-1])}}function Sr(l){let e;const t=l[7].default,i=Ri(t,l,l[8],null);return{c(){i&&i.c()},l(n){i&&i.l(n)},m(n,s){i&&i.m(n,s),e=!0},p(n,s){i&&i.p&&(!e||s&256)&&Fi(i,t,n,n[8],e?Pi(t,n[8],s,null):vi(n[8]),null)},i(n){e||(R(i,n),e=!0)},o(n){H(i,n),e=!1},d(n){i&&i.d(n)}}}function Tr(l){let e,t;const i=[l[5],{data:ht.isQuery(l[11])?Array.from(l[11]):l[11]},{queryID:l[6]}];let n={$$slots:{default:[Sr]},$$scope:{ctx:l}};for(let s=0;s<i.length;s+=1)n=ci(n,i[s]);return e=new wr({props:n}),{c(){ye(e.$$.fragment)},l(s){_e(e.$$.fragment,s)},m(s,r){me(e,s,r),t=!0},p(s,r){const o=r&2144?ls(i,[r&32&&ns(s[5]),r&2048&&{data:ht.isQuery(s[11])?Array.from(s[11]):s[11]},r&64&&{queryID:s[6]}]):{};r&256&&(o.$$scope={dirty:r,ctx:s}),e.$set(o)},i(s){t||(R(e.$$.fragment,s),t=!0)},o(s){H(e.$$.fragment,s),t=!1},d(s){ce(e,s)}}}function Cr(l){let e,t;return e=new ss({props:{slot:"empty",emptyMessage:l[2],emptySet:l[1],chartType:l[5].chartType,isInitial:l[4]}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n&4&&(s.emptyMessage=i[2]),n&2&&(s.emptySet=i[1]),n&32&&(s.chartType=i[5].chartType),n&16&&(s.isInitial=i[4]),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function Er(l){let e,t;return e=new En({props:{slot:"error",title:l[5].chartType,error:l[11].error.message}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n&32&&(s.title=i[5].chartType),n&2048&&(s.error=i[11].error.message),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function Ar(l){let e,t;return e=new is({props:{data:l[0],height:l[3],$$slots:{error:[Er,({loaded:i})=>({11:i}),({loaded:i})=>i?2048:0],empty:[Cr],default:[Tr,({loaded:i})=>({11:i}),({loaded:i})=>i?2048:0]},$$scope:{ctx:l}}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,[n]){const s={};n&1&&(s.data=i[0]),n&8&&(s.height=i[3]),n&2358&&(s.$$scope={dirty:n,ctx:i}),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function Lr(l,e,t){let i,{$$slots:n={},$$scope:s}=e,{data:r}=e;const o=ht.isQuery(r)?r.hash:void 0;let a=(r==null?void 0:r.hash)===o,{emptySet:u=void 0}=e,{emptyMessage:h=void 0}=e,{height:c=200}=e,g=r==null?void 0:r.id;return l.$$set=T=>{t(10,e=ci(ci({},e),cl(T))),"data"in T&&t(0,r=T.data),"emptySet"in T&&t(1,u=T.emptySet),"emptyMessage"in T&&t(2,h=T.emptyMessage),"height"in T&&t(3,c=T.height),"$$scope"in T&&t(8,s=T.$$scope)},l.$$.update=()=>{l.$$.dirty&1&&t(4,a=(r==null?void 0:r.hash)===o),t(5,i={...Object.fromEntries(Object.entries(e).filter(([,T])=>T!==void 0))})},e=cl(e),[r,u,h,c,a,i,g,n,s]}class Mn extends Ze{constructor(e){super(),Je(this,e,Lr,Ar,pe,{data:0,emptySet:1,emptyMessage:2,height:3})}}function Nn(l,e,t,i,n,s,r,o,a,u,h=void 0,c=void 0,g=void 0,T=void 0){function S(m,B,D,N){let z={name:B,data:m,yAxisIndex:D};return z={...N,...z},z}let f,C,O,q=[],I,$,J,x,j;function M(m,B){const D=[];function N(te){return typeof te>"u"}function z(te,K){N(te)||(Array.isArray(te)?te.forEach(le=>D.push([le,K])):D.push([te,K]))}return z(m,0),z(B,1),D}let F=M(t,g);if(i!=null&&F.length===1)for(x=yi(l,i),f=0;f<x.length;f++){if($=l.filter(m=>m[i]===x[f]),n?I=$.map(m=>[m[F[0][0]],o?m[e].toString():m[e]]):I=$.map(m=>[o?m[e].toString():m[e],m[F[0][0]]]),h){let m=$.map(B=>B[h]);I.forEach((B,D)=>B.push(m[D]))}if(c){let m=$.map(B=>B[c]);I.forEach((B,D)=>B.push(m[D]))}J=x[f]??"null",j=F[0][1],O=S(I,J,j,s),q.push(O)}if(i!=null&&F.length>1)for(x=yi(l,i),f=0;f<x.length;f++)for($=l.filter(m=>m[i]===x[f]),C=0;C<F.length;C++){if(n?I=$.map(m=>[m[F[C][0]],o?m[e].toString():m[e]]):I=$.map(m=>[o?m[e].toString():m[e],m[F[C][0]]]),h){let m=$.map(B=>B[h]);I.forEach((B,D)=>B.push(m[D]))}if(c){let m=$.map(B=>B[c]);I.forEach((B,D)=>B.push(m[D]))}J=(x[f]??"null")+" - "+a[F[C][0]].title,j=F[C][1],O=S(I,J,j,s),q.push(O)}if(i==null&&F.length>1)for(f=0;f<F.length;f++){if(n?I=l.map(m=>[m[F[f][0]],o?m[e].toString():m[e]]):I=l.map(m=>[o?m[e].toString():m[e],m[F[f][0]]]),h){let m=l.map(B=>B[h]);I.forEach((B,D)=>B.push(m[D]))}if(c){let m=l.map(B=>B[c]);I.forEach((B,D)=>B.push(m[D]))}J=a[F[f][0]].title,j=F[f][1],O=S(I,J,j,s),q.push(O)}if(i==null&&F.length===1){if(n?I=l.map(m=>[m[F[0][0]],o?m[e].toString():m[e]]):I=l.map(m=>[o?m[e].toString():m[e],m[F[0][0]]]),h){let m=l.map(B=>B[h]);I.forEach((B,D)=>B.push(m[D]))}if(c){let m=l.map(B=>B[c]);I.forEach((B,D)=>B.push(m[D]))}J=a[F[0][0]].title,j=F[0][1],O=S(I,J,j,s),q.push(O)}return u&&q.sort((m,B)=>u.indexOf(m.name)-u.indexOf(B.name)),T&&q.forEach(m=>{m.name=rs(m.name,T)}),q}function cn(l,e){let t={};if(typeof e=="object")for(let i=0;i<e.length;i++)t[e[i]]=0;else t[e]=0;return l=Mt(l,Ln(t)),l}function Or(l){let e=[];for(let t=1;t<l.length;t++)e.push(l[t]-l[t-1]);return e}function Rn(l,e){return(typeof l!="number"||isNaN(l))&&(l=0),(typeof e!="number"||isNaN(e))&&(e=0),l=Math.abs(l),e=Math.abs(e),e<=.01?l:Rn(e,l%e)}function Ir(l,e){if(!Array.isArray(l))throw new TypeError("Cannot calculate extent of non-array value.");let t,i;for(const n of l)typeof n=="number"&&(t===void 0?n>=n&&(t=i=n):(t>n&&(t=n),i<n&&(i=n)));return[t,i]}function Dr(l,e){let[t,i]=Ir(l);const n=[];let s=t;for(;s<=i;)n.push(Math.round((s+Number.EPSILON)*1e8)/1e8),s+=e;return n}function Mr(l){if(l.length<=1)return;l.sort(function(t,i){return t-i}),l=l.map(function(t){return t*1e8}),l=Or(l);let e=l.reduce((t,i)=>Rn(t,i))/1e8;return e=Math.round((e+Number.EPSILON)*1e8)/1e8,e}function yl(l,e,t,i,n=!1,s=!1){var T;let r=!1;const o=l.map(S=>Object.assign({},S,{[e]:S[e]instanceof Date?(r=!0,S[e].toISOString()):S[e]})).filter(S=>S[e]!==void 0&&S[e]!==null),a=Array.from(o).reduce((S,f)=>(f[e]instanceof Date&&(f[e]=f[e].toISOString(),r=!0),i?(S[f[i]??"null"]||(S[f[i]??"null"]=[]),S[f[i]??"null"].push(f)):(S.default||(S.default=[]),S.default.push(f)),S),{}),u={};let h;const c=((T=o.find(S=>S&&S[e]!==null&&S[e]!==void 0))==null?void 0:T[e])??null;switch(typeof c){case"object":throw c===null?new Error(`Column '${e}' is entirely null. Column must contain at least one non-null value.`):new Error("Unexpected object property, expected string, date, or number");case"number":if(h=yi(o,e),s){const S=Mr(h);u[e]=Dr(h,S)}break;case"string":h=yi(o,e),u[e]=h;break}const g=[];for(const S of Object.values(a)){const f=i?{[i]:null}:{};if(n)if(t instanceof Array)for(let O=0;O<t.length;O++)f[t[O]]=0;else f[t]=0;else if(t instanceof Array)for(let O=0;O<t.length;O++)f[t[O]]=null;else f[t]=null;i&&(u[i]=i);const C=[];Object.keys(u).length===0?C.push(Wl([e],f)):C.push(Wl(u,f)),g.push(Mt(S,...C))}return r?g.flat().map(S=>({...S,[e]:new Date(S[e])})):g.flat()}function Nr(l,e,t){let i,n,s,r,o,a,u,h,c,g,T,S,f,C,O=Se,q=()=>(O(),O=ot(s,E=>t(38,C=E)),s),I,$=Se,J=()=>($(),$=ot(n,E=>t(39,I=E)),n),x,j=Se,M=()=>(j(),j=ot(i,E=>t(40,x=E)),i),F;l.$$.on_destroy.push(()=>O()),l.$$.on_destroy.push(()=>$()),l.$$.on_destroy.push(()=>j());let m=hi(Sl);st(l,m,E=>t(41,F=E));let B=hi(Tl);const{resolveColor:D}=bt();let{y:N=void 0}=e;const z=!!N;let{series:te=void 0}=e;const K=!!te;let{options:le=void 0}=e,{name:P=void 0}=e,{type:ie="stacked"}=e,{fillColor:re=void 0}=e,{lineColor:G=void 0}=e,{fillOpacity:X=void 0}=e,{line:ue=!0}=e,{markers:fe=!1}=e,{markerShape:Te="circle"}=e,{markerSize:W=8}=e,{handleMissing:se="gap"}=e,{step:De=!1}=e,{stepPosition:Ee="end"}=e,{labels:ae=!1}=e,{labelSize:be=11}=e,{labelPosition:ge="top"}=e,{labelColor:de=void 0}=e,{labelFmt:Le=void 0}=e,Me;Le&&(Me=ct(Le));let{showAllLabels:Oe=!1}=e,{seriesOrder:Ie=void 0}=e,{seriesLabelFmt:oe=void 0}=e,Be;const ze={above:"top",below:"bottom",middle:"inside"},Ue={above:"right",below:"left",middle:"inside"};let Fe=a?"right":"top";return Sn(()=>{B.update(E=>(E.tooltip={...E.tooltip,order:"seriesDesc"},a?(E.yAxis={...E.yAxis,...f.xAxis},E.xAxis={...E.xAxis,...f.yAxis}):(E.yAxis[0]={...E.yAxis[0],...f.yAxis},E.xAxis={...E.xAxis,...f.xAxis}),ie==="stacked100"&&(a?E.xAxis={...E.xAxis,max:1}:E.yAxis[0]={...E.yAxis[0],max:1}),ae&&(E.axisPointer={triggerEmphasis:!1}),E))}),l.$$set=E=>{"y"in E&&t(4,N=E.y),"series"in E&&t(5,te=E.series),"options"in E&&t(12,le=E.options),"name"in E&&t(6,P=E.name),"type"in E&&t(13,ie=E.type),"fillColor"in E&&t(14,re=E.fillColor),"lineColor"in E&&t(15,G=E.lineColor),"fillOpacity"in E&&t(16,X=E.fillOpacity),"line"in E&&t(7,ue=E.line),"markers"in E&&t(8,fe=E.markers),"markerShape"in E&&t(17,Te=E.markerShape),"markerSize"in E&&t(18,W=E.markerSize),"handleMissing"in E&&t(19,se=E.handleMissing),"step"in E&&t(9,De=E.step),"stepPosition"in E&&t(20,Ee=E.stepPosition),"labels"in E&&t(10,ae=E.labels),"labelSize"in E&&t(21,be=E.labelSize),"labelPosition"in E&&t(11,ge=E.labelPosition),"labelColor"in E&&t(22,de=E.labelColor),"labelFmt"in E&&t(23,Le=E.labelFmt),"showAllLabels"in E&&t(24,Oe=E.showAllLabels),"seriesOrder"in E&&t(25,Ie=E.seriesOrder),"seriesLabelFmt"in E&&t(26,oe=E.seriesLabelFmt)},l.$$.update=()=>{l.$$.dirty[0]&16384&&M(t(2,i=D(re))),l.$$.dirty[0]&32768&&J(t(1,n=D(G))),l.$$.dirty[0]&128&&t(7,ue=ue==="true"||ue===!0),l.$$.dirty[0]&256&&t(8,fe=fe==="true"||fe===!0),l.$$.dirty[0]&512&&t(9,De=De==="true"||De===!0),l.$$.dirty[0]&1024&&t(10,ae=ae==="true"||ae===!0),l.$$.dirty[0]&4194304&&q(t(0,s=D(de))),l.$$.dirty[1]&1024&&t(36,r=F.data),l.$$.dirty[1]&1024&&t(35,o=F.x),l.$$.dirty[0]&16|l.$$.dirty[1]&1024&&t(4,N=z?N:F.y),l.$$.dirty[1]&1024&&t(29,a=F.swapXY),l.$$.dirty[1]&1024&&t(37,u=F.yFormat),l.$$.dirty[1]&1024&&t(30,h=F.xType),l.$$.dirty[1]&1024&&t(33,c=F.xMismatch),l.$$.dirty[1]&1024&&t(32,g=F.columnSummary),l.$$.dirty[0]&32|l.$$.dirty[1]&1024&&t(5,te=K?te:F.series),l.$$.dirty[0]&1073741936|l.$$.dirty[1]&50&&(!te&&typeof N!="object"?t(6,P=P??Tt(N,g[N].title)):(t(28,Be="area"),t(36,r=yl(r,o,N,te,!1,h==="value")),t(36,r=cn(r,N)),t(30,h=h==="value"?"category":h))),l.$$.dirty[0]&524304|l.$$.dirty[1]&32&&se==="zero"&&t(36,r=cn(r,N)),l.$$.dirty[0]&536872960&&t(11,ge=(a?Ue[ge]:ze[ge])??Fe),l.$$.dirty[0]&960434048|l.$$.dirty[1]&960&&t(34,T={type:"line",stack:Be,areaStyle:{color:x,opacity:X},connectNulls:se==="connect",lineStyle:{width:ue?1:0,color:I},label:{show:ae,formatter(E){return E.value[a?0:1]===0?"":it(E.value[a?0:1],Me??u)},fontSize:be,color:C,position:ge,padding:3},labelLayout:{hideOverlap:!Oe},emphasis:{focus:"series"},showSymbol:ae||fe,symbol:Te,symbolSize:ae&&!fe?0:W,step:De?Ee:!1}),l.$$.dirty[0]&637534320|l.$$.dirty[1]&62&&t(31,S=Nn(r,o,N,te,a,T,P,c,g,Ie,void 0,void 0,void 0,oe)),l.$$.dirty[1]&1&&B.update(E=>(E.series.push(...S),E.legend.data.push(...S.map(ke=>ke.name.toString())),E)),l.$$.dirty[0]&4096&&le&&B.update(E=>({...E,...le})),l.$$.dirty[0]&1073741824&&(f={yAxis:{boundaryGap:["0%","1%"]},xAxis:{boundaryGap:["4%","4%"],type:h}})},[s,n,i,m,N,te,P,ue,fe,De,ae,ge,le,ie,re,G,X,Te,W,se,Ee,be,de,Le,Oe,Ie,oe,Me,Be,a,h,S,g,c,T,o,r,u,C,I,x,F]}class Rr extends Ze{constructor(e){super(),Je(this,e,Nr,null,pe,{y:4,series:5,options:12,name:6,type:13,fillColor:14,lineColor:15,fillOpacity:16,line:7,markers:8,markerShape:17,markerSize:18,handleMissing:19,step:9,stepPosition:20,labels:10,labelSize:21,labelPosition:11,labelColor:22,labelFmt:23,showAllLabels:24,seriesOrder:25,seriesLabelFmt:26},null,[-1,-1])}}function Fr(l){let e,t,i;e=new Rr({props:{line:l[28],fillColor:l[59],lineColor:l[58],fillOpacity:l[29],handleMissing:l[34],type:l[38],step:l[35],stepPosition:l[36],markers:l[31],markerShape:l[32],markerSize:l[33],labels:l[39],labelSize:l[40],labelPosition:l[41],labelColor:l[56],labelFmt:l[42],showAllLabels:l[43],seriesOrder:l[49],seriesLabelFmt:l[51]}});const n=l[66].default,s=Ri(n,l,l[67],null);return{c(){ye(e.$$.fragment),t=Z(),s&&s.c()},l(r){_e(e.$$.fragment,r),t=p(r),s&&s.l(r)},m(r,o){me(e,r,o),L(r,t,o),s&&s.m(r,o),i=!0},p(r,o){const a={};o[0]&268435456&&(a.line=r[28]),o[1]&268435456&&(a.fillColor=r[59]),o[1]&134217728&&(a.lineColor=r[58]),o[0]&536870912&&(a.fillOpacity=r[29]),o[1]&8&&(a.handleMissing=r[34]),o[1]&128&&(a.type=r[38]),o[1]&16&&(a.step=r[35]),o[1]&32&&(a.stepPosition=r[36]),o[1]&1&&(a.markers=r[31]),o[1]&2&&(a.markerShape=r[32]),o[1]&4&&(a.markerSize=r[33]),o[1]&256&&(a.labels=r[39]),o[1]&512&&(a.labelSize=r[40]),o[1]&1024&&(a.labelPosition=r[41]),o[1]&33554432&&(a.labelColor=r[56]),o[1]&2048&&(a.labelFmt=r[42]),o[1]&4096&&(a.showAllLabels=r[43]),o[1]&262144&&(a.seriesOrder=r[49]),o[1]&1048576&&(a.seriesLabelFmt=r[51]),e.$set(a),s&&s.p&&(!i||o[2]&32)&&Fi(s,n,r,r[67],i?Pi(n,r[67],o,null):vi(r[67]),null)},i(r){i||(R(e.$$.fragment,r),R(s,r),i=!0)},o(r){H(e.$$.fragment,r),H(s,r),i=!1},d(r){r&&_(t),ce(e,r),s&&s.d(r)}}}function vr(l){let e,t;return e=new Mn({props:{data:l[3],x:l[4],y:l[5],xFmt:l[11],yFmt:l[10],series:l[6],xType:l[7],yLog:l[8],yLogBase:l[9],legend:l[14],xAxisTitle:l[15],yAxisTitle:l[16],xGridlines:l[17],yGridlines:l[18],xAxisLabels:l[19],yAxisLabels:l[20],xBaseline:l[21],yBaseline:l[22],xTickMarks:l[23],yTickMarks:l[24],yMin:l[25],yMax:l[26],yScale:l[27],title:l[12],subtitle:l[13],chartType:Pr,sort:l[37],stackType:l[38],stacked100:l[60],chartAreaHeight:l[30],colorPalette:l[57],echartsOptions:l[44],seriesOptions:l[45],printEchartsConfig:l[0],emptySet:l[46],emptyMessage:l[47],renderer:l[48],downloadableData:l[1],downloadableImage:l[2],connectGroup:l[50],seriesColors:l[55],leftPadding:l[52],rightPadding:l[53],xLabelWrap:l[54],$$slots:{default:[Fr]},$$scope:{ctx:l}}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n[0]&8&&(s.data=i[3]),n[0]&16&&(s.x=i[4]),n[0]&32&&(s.y=i[5]),n[0]&2048&&(s.xFmt=i[11]),n[0]&1024&&(s.yFmt=i[10]),n[0]&64&&(s.series=i[6]),n[0]&128&&(s.xType=i[7]),n[0]&256&&(s.yLog=i[8]),n[0]&512&&(s.yLogBase=i[9]),n[0]&16384&&(s.legend=i[14]),n[0]&32768&&(s.xAxisTitle=i[15]),n[0]&65536&&(s.yAxisTitle=i[16]),n[0]&131072&&(s.xGridlines=i[17]),n[0]&262144&&(s.yGridlines=i[18]),n[0]&524288&&(s.xAxisLabels=i[19]),n[0]&1048576&&(s.yAxisLabels=i[20]),n[0]&2097152&&(s.xBaseline=i[21]),n[0]&4194304&&(s.yBaseline=i[22]),n[0]&8388608&&(s.xTickMarks=i[23]),n[0]&16777216&&(s.yTickMarks=i[24]),n[0]&33554432&&(s.yMin=i[25]),n[0]&67108864&&(s.yMax=i[26]),n[0]&134217728&&(s.yScale=i[27]),n[0]&4096&&(s.title=i[12]),n[0]&8192&&(s.subtitle=i[13]),n[1]&64&&(s.sort=i[37]),n[1]&128&&(s.stackType=i[38]),n[0]&1073741824&&(s.chartAreaHeight=i[30]),n[1]&67108864&&(s.colorPalette=i[57]),n[1]&8192&&(s.echartsOptions=i[44]),n[1]&16384&&(s.seriesOptions=i[45]),n[0]&1&&(s.printEchartsConfig=i[0]),n[1]&32768&&(s.emptySet=i[46]),n[1]&65536&&(s.emptyMessage=i[47]),n[1]&131072&&(s.renderer=i[48]),n[0]&2&&(s.downloadableData=i[1]),n[0]&4&&(s.downloadableImage=i[2]),n[1]&524288&&(s.connectGroup=i[50]),n[1]&16777216&&(s.seriesColors=i[55]),n[1]&2097152&&(s.leftPadding=i[52]),n[1]&4194304&&(s.rightPadding=i[53]),n[1]&8388608&&(s.xLabelWrap=i[54]),n[0]&805306368|n[1]&437526463|n[2]&32&&(s.$$scope={dirty:n,ctx:i}),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}let Pr="Area Chart";function zr(l,e,t){let i,n,s,r,o,{$$slots:a={},$$scope:u}=e;const{resolveColor:h,resolveColorsObject:c,resolveColorPalette:g}=bt();let{data:T=void 0}=e,{x:S=void 0}=e,{y:f=void 0}=e,{series:C=void 0}=e,{xType:O=void 0}=e,{yLog:q=void 0}=e,{yLogBase:I=void 0}=e,{yFmt:$=void 0}=e,{xFmt:J=void 0}=e,{title:x=void 0}=e,{subtitle:j=void 0}=e,{legend:M=void 0}=e,{xAxisTitle:F=void 0}=e,{yAxisTitle:m=void 0}=e,{xGridlines:B=void 0}=e,{yGridlines:D=void 0}=e,{xAxisLabels:N=void 0}=e,{yAxisLabels:z=void 0}=e,{xBaseline:te=void 0}=e,{yBaseline:K=void 0}=e,{xTickMarks:le=void 0}=e,{yTickMarks:P=void 0}=e,{yMin:ie=void 0}=e,{yMax:re=void 0}=e,{yScale:G=void 0}=e,{line:X=void 0}=e,{fillColor:ue=void 0}=e,{lineColor:fe=void 0}=e,{fillOpacity:Te=void 0}=e,{chartAreaHeight:W=void 0}=e,{markers:se=void 0}=e,{markerShape:De=void 0}=e,{markerSize:Ee=void 0}=e,{handleMissing:ae=void 0}=e,{step:be=void 0}=e,{stepPosition:ge=void 0}=e,{sort:de=void 0}=e,{type:Le="stacked"}=e,Me=Le==="stacked100",{colorPalette:Oe="default"}=e,{labels:Ie=void 0}=e,{labelSize:oe=void 0}=e,{labelPosition:Be=void 0}=e,{labelColor:ze=void 0}=e,{labelFmt:Ue=void 0}=e,{showAllLabels:Fe=void 0}=e,{echartsOptions:E=void 0}=e,{seriesOptions:ke=void 0}=e,{printEchartsConfig:we=!1}=e,{emptySet:Ce=void 0}=e,{emptyMessage:A=void 0}=e,{renderer:he=void 0}=e,{downloadableData:Ae=void 0}=e,{downloadableImage:d=void 0}=e,{seriesColors:v=void 0}=e,{seriesOrder:rt=void 0}=e,{connectGroup:We=void 0}=e,{seriesLabelFmt:xe=void 0}=e,{leftPadding:Ye=void 0}=e,{rightPadding:Xe=void 0}=e,{xLabelWrap:$e=void 0}=e;return l.$$set=w=>{"data"in w&&t(3,T=w.data),"x"in w&&t(4,S=w.x),"y"in w&&t(5,f=w.y),"series"in w&&t(6,C=w.series),"xType"in w&&t(7,O=w.xType),"yLog"in w&&t(8,q=w.yLog),"yLogBase"in w&&t(9,I=w.yLogBase),"yFmt"in w&&t(10,$=w.yFmt),"xFmt"in w&&t(11,J=w.xFmt),"title"in w&&t(12,x=w.title),"subtitle"in w&&t(13,j=w.subtitle),"legend"in w&&t(14,M=w.legend),"xAxisTitle"in w&&t(15,F=w.xAxisTitle),"yAxisTitle"in w&&t(16,m=w.yAxisTitle),"xGridlines"in w&&t(17,B=w.xGridlines),"yGridlines"in w&&t(18,D=w.yGridlines),"xAxisLabels"in w&&t(19,N=w.xAxisLabels),"yAxisLabels"in w&&t(20,z=w.yAxisLabels),"xBaseline"in w&&t(21,te=w.xBaseline),"yBaseline"in w&&t(22,K=w.yBaseline),"xTickMarks"in w&&t(23,le=w.xTickMarks),"yTickMarks"in w&&t(24,P=w.yTickMarks),"yMin"in w&&t(25,ie=w.yMin),"yMax"in w&&t(26,re=w.yMax),"yScale"in w&&t(27,G=w.yScale),"line"in w&&t(28,X=w.line),"fillColor"in w&&t(61,ue=w.fillColor),"lineColor"in w&&t(62,fe=w.lineColor),"fillOpacity"in w&&t(29,Te=w.fillOpacity),"chartAreaHeight"in w&&t(30,W=w.chartAreaHeight),"markers"in w&&t(31,se=w.markers),"markerShape"in w&&t(32,De=w.markerShape),"markerSize"in w&&t(33,Ee=w.markerSize),"handleMissing"in w&&t(34,ae=w.handleMissing),"step"in w&&t(35,be=w.step),"stepPosition"in w&&t(36,ge=w.stepPosition),"sort"in w&&t(37,de=w.sort),"type"in w&&t(38,Le=w.type),"colorPalette"in w&&t(63,Oe=w.colorPalette),"labels"in w&&t(39,Ie=w.labels),"labelSize"in w&&t(40,oe=w.labelSize),"labelPosition"in w&&t(41,Be=w.labelPosition),"labelColor"in w&&t(64,ze=w.labelColor),"labelFmt"in w&&t(42,Ue=w.labelFmt),"showAllLabels"in w&&t(43,Fe=w.showAllLabels),"echartsOptions"in w&&t(44,E=w.echartsOptions),"seriesOptions"in w&&t(45,ke=w.seriesOptions),"printEchartsConfig"in w&&t(0,we=w.printEchartsConfig),"emptySet"in w&&t(46,Ce=w.emptySet),"emptyMessage"in w&&t(47,A=w.emptyMessage),"renderer"in w&&t(48,he=w.renderer),"downloadableData"in w&&t(1,Ae=w.downloadableData),"downloadableImage"in w&&t(2,d=w.downloadableImage),"seriesColors"in w&&t(65,v=w.seriesColors),"seriesOrder"in w&&t(49,rt=w.seriesOrder),"connectGroup"in w&&t(50,We=w.connectGroup),"seriesLabelFmt"in w&&t(51,xe=w.seriesLabelFmt),"leftPadding"in w&&t(52,Ye=w.leftPadding),"rightPadding"in w&&t(53,Xe=w.rightPadding),"xLabelWrap"in w&&t(54,$e=w.xLabelWrap),"$$scope"in w&&t(67,u=w.$$scope)},l.$$.update=()=>{l.$$.dirty[1]&1073741824&&t(59,i=h(ue)),l.$$.dirty[2]&1&&t(58,n=h(fe)),l.$$.dirty[2]&2&&t(57,s=g(Oe)),l.$$.dirty[2]&4&&t(56,r=h(ze)),l.$$.dirty[0]&1&&t(0,we=Re(we)),l.$$.dirty[0]&2&&t(1,Ae=Re(Ae)),l.$$.dirty[0]&4&&t(2,d=Re(d)),l.$$.dirty[2]&8&&t(55,o=c(v))},[we,Ae,d,T,S,f,C,O,q,I,$,J,x,j,M,F,m,B,D,N,z,te,K,le,P,ie,re,G,X,Te,W,se,De,Ee,ae,be,ge,de,Le,Ie,oe,Be,Ue,Fe,E,ke,Ce,A,he,rt,We,xe,Ye,Xe,$e,o,r,s,n,i,Me,ue,fe,Oe,ze,v,a,u]}class qr extends Ze{constructor(e){super(),Je(this,e,zr,vr,pe,{data:3,x:4,y:5,series:6,xType:7,yLog:8,yLogBase:9,yFmt:10,xFmt:11,title:12,subtitle:13,legend:14,xAxisTitle:15,yAxisTitle:16,xGridlines:17,yGridlines:18,xAxisLabels:19,yAxisLabels:20,xBaseline:21,yBaseline:22,xTickMarks:23,yTickMarks:24,yMin:25,yMax:26,yScale:27,line:28,fillColor:61,lineColor:62,fillOpacity:29,chartAreaHeight:30,markers:31,markerShape:32,markerSize:33,handleMissing:34,step:35,stepPosition:36,sort:37,type:38,colorPalette:63,labels:39,labelSize:40,labelPosition:41,labelColor:64,labelFmt:42,showAllLabels:43,echartsOptions:44,seriesOptions:45,printEchartsConfig:0,emptySet:46,emptyMessage:47,renderer:48,downloadableData:1,downloadableImage:2,seriesColors:65,seriesOrder:49,connectGroup:50,seriesLabelFmt:51,leftPadding:52,rightPadding:53,xLabelWrap:54},null,[-1,-1,-1])}}function Br(l,e,t){let i,n,s,r,o,a,u,h,c,g,T,S,f,C,O,q,I=Se,$=()=>(I(),I=ot(i,A=>t(44,q=A)),i),J,x=Se,j=()=>(x(),x=ot(n,A=>t(45,J=A)),n),M;l.$$.on_destroy.push(()=>I()),l.$$.on_destroy.push(()=>x());let F=hi(Sl);st(l,F,A=>t(46,M=A));let m=hi(Tl);const{resolveColor:B}=bt();let{y:D=void 0}=e;const N=!!D;let{y2:z=void 0}=e;const te=!!z;let{series:K=void 0}=e;const le=!!K;let{options:P=void 0}=e,{name:ie=void 0}=e,{lineColor:re=void 0}=e,{lineWidth:G=2}=e,{lineType:X="solid"}=e,{lineOpacity:ue=void 0}=e,{markers:fe=!1}=e,{markerShape:Te="circle"}=e,{markerSize:W=8}=e,{labels:se=!1}=e,{labelSize:De=11}=e,{labelPosition:Ee="top"}=e,{labelColor:ae=void 0}=e,{labelFmt:be=void 0}=e,ge;be&&(ge=ct(be));let{yLabelFmt:de=void 0}=e,Le;de&&(Le=ct(de));let{y2LabelFmt:Me=void 0}=e,Oe;Me&&(Oe=ct(Me));let{y2SeriesType:Ie=void 0}=e,{showAllLabels:oe=!1}=e,{handleMissing:Be="gap"}=e,{step:ze=!1}=e,{stepPosition:Ue="end"}=e,{seriesOrder:Fe=void 0}=e,{seriesLabelFmt:E=void 0}=e;const ke={above:"top",below:"bottom",middle:"inside"},we={above:"right",below:"left",middle:"inside"};let Ce=o?"right":"top";return Sn(()=>{m.update(A=>{if(o)A.yAxis={...A.yAxis,...O.xAxis},A.xAxis={...A.xAxis,...O.yAxis};else if(A.yAxis[0]={...A.yAxis[0],...O.yAxis},A.xAxis={...A.xAxis,...O.xAxis},z&&(A.yAxis[1]={...A.yAxis[1],show:!0},["line","bar","scatter"].includes(Ie)))for(let he=0;he<c;he++)A.series[h+he].type=Ie;return se&&(A.axisPointer={triggerEmphasis:!1}),A})}),l.$$set=A=>{"y"in A&&t(3,D=A.y),"y2"in A&&t(4,z=A.y2),"series"in A&&t(5,K=A.series),"options"in A&&t(12,P=A.options),"name"in A&&t(6,ie=A.name),"lineColor"in A&&t(13,re=A.lineColor),"lineWidth"in A&&t(14,G=A.lineWidth),"lineType"in A&&t(15,X=A.lineType),"lineOpacity"in A&&t(16,ue=A.lineOpacity),"markers"in A&&t(7,fe=A.markers),"markerShape"in A&&t(17,Te=A.markerShape),"markerSize"in A&&t(18,W=A.markerSize),"labels"in A&&t(8,se=A.labels),"labelSize"in A&&t(19,De=A.labelSize),"labelPosition"in A&&t(9,Ee=A.labelPosition),"labelColor"in A&&t(20,ae=A.labelColor),"labelFmt"in A&&t(21,be=A.labelFmt),"yLabelFmt"in A&&t(22,de=A.yLabelFmt),"y2LabelFmt"in A&&t(23,Me=A.y2LabelFmt),"y2SeriesType"in A&&t(24,Ie=A.y2SeriesType),"showAllLabels"in A&&t(10,oe=A.showAllLabels),"handleMissing"in A&&t(25,Be=A.handleMissing),"step"in A&&t(11,ze=A.step),"stepPosition"in A&&t(26,Ue=A.stepPosition),"seriesOrder"in A&&t(27,Fe=A.seriesOrder),"seriesLabelFmt"in A&&t(28,E=A.seriesLabelFmt)},l.$$.update=()=>{if(l.$$.dirty[0]&8192&&$(t(1,i=B(re))),l.$$.dirty[0]&128&&t(7,fe=Re(fe)),l.$$.dirty[0]&256&&t(8,se=Re(se)),l.$$.dirty[0]&1048576&&j(t(0,n=B(ae))),l.$$.dirty[0]&1024&&t(10,oe=Re(oe)),l.$$.dirty[0]&2048&&t(11,ze=Re(ze)),l.$$.dirty[1]&32768&&t(41,s=M.data),l.$$.dirty[1]&32768&&t(40,r=M.x),l.$$.dirty[0]&8|l.$$.dirty[1]&32768&&t(3,D=N?D:M.y),l.$$.dirty[0]&16|l.$$.dirty[1]&32768&&t(4,z=te?z:M.y2),l.$$.dirty[1]&32768&&t(34,o=M.swapXY),l.$$.dirty[1]&32768&&t(43,a=M.yFormat),l.$$.dirty[1]&32768&&t(42,u=M.y2Format),l.$$.dirty[1]&32768&&t(32,h=M.yCount),l.$$.dirty[1]&32768&&t(33,c=M.y2Count),l.$$.dirty[1]&32768&&t(35,g=M.xType),l.$$.dirty[1]&32768&&t(38,T=M.xMismatch),l.$$.dirty[1]&32768&&t(37,S=M.columnSummary),l.$$.dirty[0]&32|l.$$.dirty[1]&32768&&t(5,K=le?K:M.series),l.$$.dirty[0]&104|l.$$.dirty[1]&1600)if(!K&&typeof D!="object")t(6,ie=ie??Tt(D,S[D].title));else try{t(41,s=yl(s,r,D,K))}catch(A){console.warn("Failed to complete data",{e:A}),t(41,s=[])}if(l.$$.dirty[0]&33554472|l.$$.dirty[1]&1536&&Be==="zero")try{t(41,s=yl(s,r,D,K,!0))}catch(A){console.warn("Failed to complete data",{e:A}),t(41,s=[])}l.$$.dirty[0]&512|l.$$.dirty[1]&8&&t(9,Ee=(o?we[Ee]:ke[Ee])??Ce),l.$$.dirty[0]&1712312192|l.$$.dirty[1]&30735&&t(39,f={type:"line",label:{show:se,formatter(A){return A.value[o?0:1]===0?"":it(A.value[o?0:1],[Le??ge??a,Oe??ge??u][Dn(A.componentIndex,h,c)])},fontSize:De,color:J,position:Ee,padding:3},labelLayout:{hideOverlap:!oe},connectNulls:Be==="connect",emphasis:{focus:"series",endLabel:{show:!1},lineStyle:{opacity:1,width:3}},lineStyle:{width:parseInt(G),type:X,opacity:ue},itemStyle:{color:q,opacity:ue},showSymbol:se||fe,symbol:Te,symbolSize:se&&!fe?0:W,step:ze?Ue:!1}),l.$$.dirty[0]&402653304|l.$$.dirty[1]&1992&&t(36,C=Nn(s,r,D,K,o,f,ie,T,S,Fe,void 0,void 0,z,E)),l.$$.dirty[1]&32&&m.update(A=>(A.series.push(...C),A.legend.data.push(...C.map(he=>he.name.toString())),A)),l.$$.dirty[0]&4096&&P&&m.update(A=>({...A,...P})),l.$$.dirty[1]&16&&(O={yAxis:{boundaryGap:["0%","1%"]},xAxis:{boundaryGap:[g==="time"?"2%":"0%","2%"]}})},[n,i,F,D,z,K,ie,fe,se,Ee,oe,ze,P,re,G,X,ue,Te,W,De,ae,be,de,Me,Ie,Be,Ue,Fe,E,ge,Le,Oe,h,c,o,g,C,S,T,f,r,s,u,a,q,J,M]}class Ur extends Ze{constructor(e){super(),Je(this,e,Br,null,pe,{y:3,y2:4,series:5,options:12,name:6,lineColor:13,lineWidth:14,lineType:15,lineOpacity:16,markers:7,markerShape:17,markerSize:18,labels:8,labelSize:19,labelPosition:9,labelColor:20,labelFmt:21,yLabelFmt:22,y2LabelFmt:23,y2SeriesType:24,showAllLabels:10,handleMissing:25,step:11,stepPosition:26,seriesOrder:27,seriesLabelFmt:28},null,[-1,-1])}}function Hr(l){let e,t,i;e=new Ur({props:{lineColor:l[73],lineWidth:l[38],lineOpacity:l[37],lineType:l[36],markers:l[40],markerShape:l[41],markerSize:l[42],handleMissing:l[43],step:l[44],stepPosition:l[45],labels:l[47],labelSize:l[48],labelPosition:l[49],labelColor:l[71],labelFmt:l[50],yLabelFmt:l[51],y2LabelFmt:l[52],showAllLabels:l[53],y2SeriesType:l[8],seriesOrder:l[62],seriesLabelFmt:l[64]}});const n=l[80].default,s=Ri(n,l,l[81],null);return{c(){ye(e.$$.fragment),t=Z(),s&&s.c()},l(r){_e(e.$$.fragment,r),t=p(r),s&&s.l(r)},m(r,o){me(e,r,o),L(r,t,o),s&&s.m(r,o),i=!0},p(r,o){const a={};o[2]&2048&&(a.lineColor=r[73]),o[1]&128&&(a.lineWidth=r[38]),o[1]&64&&(a.lineOpacity=r[37]),o[1]&32&&(a.lineType=r[36]),o[1]&512&&(a.markers=r[40]),o[1]&1024&&(a.markerShape=r[41]),o[1]&2048&&(a.markerSize=r[42]),o[1]&4096&&(a.handleMissing=r[43]),o[1]&8192&&(a.step=r[44]),o[1]&16384&&(a.stepPosition=r[45]),o[1]&65536&&(a.labels=r[47]),o[1]&131072&&(a.labelSize=r[48]),o[1]&262144&&(a.labelPosition=r[49]),o[2]&512&&(a.labelColor=r[71]),o[1]&524288&&(a.labelFmt=r[50]),o[1]&1048576&&(a.yLabelFmt=r[51]),o[1]&2097152&&(a.y2LabelFmt=r[52]),o[1]&4194304&&(a.showAllLabels=r[53]),o[0]&256&&(a.y2SeriesType=r[8]),o[2]&1&&(a.seriesOrder=r[62]),o[2]&4&&(a.seriesLabelFmt=r[64]),e.$set(a),s&&s.p&&(!i||o[2]&524288)&&Fi(s,n,r,r[81],i?Pi(n,r[81],o,null):vi(r[81]),null)},i(r){i||(R(e.$$.fragment,r),R(s,r),i=!0)},o(r){H(e.$$.fragment,r),H(s,r),i=!1},d(r){r&&_(t),ce(e,r),s&&s.d(r)}}}function Gr(l){let e,t;return e=new Mn({props:{data:l[0],x:l[1],y:l[2],y2:l[3],xFmt:l[10],yFmt:l[9],y2Fmt:l[11],series:l[4],xType:l[5],yLog:l[6],yLogBase:l[7],legend:l[14],xAxisTitle:l[15],yAxisTitle:l[16],y2AxisTitle:l[17],xGridlines:l[18],yGridlines:l[19],y2Gridlines:l[20],xAxisLabels:l[21],yAxisLabels:l[22],y2AxisLabels:l[23],xBaseline:l[24],yBaseline:l[25],y2Baseline:l[26],xTickMarks:l[27],yTickMarks:l[28],y2TickMarks:l[29],yAxisColor:l[70],y2AxisColor:l[69],yMin:l[30],yMax:l[31],yScale:l[32],y2Min:l[33],y2Max:l[34],y2Scale:l[35],title:l[12],subtitle:l[13],chartType:"Line Chart",sort:l[46],chartAreaHeight:l[39],colorPalette:l[72],echartsOptions:l[54],seriesOptions:l[55],printEchartsConfig:l[56],emptySet:l[57],emptyMessage:l[58],renderer:l[59],downloadableData:l[60],downloadableImage:l[61],connectGroup:l[63],seriesColors:l[68],leftPadding:l[65],rightPadding:l[66],xLabelWrap:l[67],$$slots:{default:[Hr]},$$scope:{ctx:l}}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n[0]&1&&(s.data=i[0]),n[0]&2&&(s.x=i[1]),n[0]&4&&(s.y=i[2]),n[0]&8&&(s.y2=i[3]),n[0]&1024&&(s.xFmt=i[10]),n[0]&512&&(s.yFmt=i[9]),n[0]&2048&&(s.y2Fmt=i[11]),n[0]&16&&(s.series=i[4]),n[0]&32&&(s.xType=i[5]),n[0]&64&&(s.yLog=i[6]),n[0]&128&&(s.yLogBase=i[7]),n[0]&16384&&(s.legend=i[14]),n[0]&32768&&(s.xAxisTitle=i[15]),n[0]&65536&&(s.yAxisTitle=i[16]),n[0]&131072&&(s.y2AxisTitle=i[17]),n[0]&262144&&(s.xGridlines=i[18]),n[0]&524288&&(s.yGridlines=i[19]),n[0]&1048576&&(s.y2Gridlines=i[20]),n[0]&2097152&&(s.xAxisLabels=i[21]),n[0]&4194304&&(s.yAxisLabels=i[22]),n[0]&8388608&&(s.y2AxisLabels=i[23]),n[0]&16777216&&(s.xBaseline=i[24]),n[0]&33554432&&(s.yBaseline=i[25]),n[0]&67108864&&(s.y2Baseline=i[26]),n[0]&134217728&&(s.xTickMarks=i[27]),n[0]&268435456&&(s.yTickMarks=i[28]),n[0]&536870912&&(s.y2TickMarks=i[29]),n[2]&256&&(s.yAxisColor=i[70]),n[2]&128&&(s.y2AxisColor=i[69]),n[0]&1073741824&&(s.yMin=i[30]),n[1]&1&&(s.yMax=i[31]),n[1]&2&&(s.yScale=i[32]),n[1]&4&&(s.y2Min=i[33]),n[1]&8&&(s.y2Max=i[34]),n[1]&16&&(s.y2Scale=i[35]),n[0]&4096&&(s.title=i[12]),n[0]&8192&&(s.subtitle=i[13]),n[1]&32768&&(s.sort=i[46]),n[1]&256&&(s.chartAreaHeight=i[39]),n[2]&1024&&(s.colorPalette=i[72]),n[1]&8388608&&(s.echartsOptions=i[54]),n[1]&16777216&&(s.seriesOptions=i[55]),n[1]&33554432&&(s.printEchartsConfig=i[56]),n[1]&67108864&&(s.emptySet=i[57]),n[1]&134217728&&(s.emptyMessage=i[58]),n[1]&268435456&&(s.renderer=i[59]),n[1]&536870912&&(s.downloadableData=i[60]),n[1]&1073741824&&(s.downloadableImage=i[61]),n[2]&2&&(s.connectGroup=i[63]),n[2]&64&&(s.seriesColors=i[68]),n[2]&8&&(s.leftPadding=i[65]),n[2]&16&&(s.rightPadding=i[66]),n[2]&32&&(s.xLabelWrap=i[67]),n[0]&256|n[1]&8355552|n[2]&526853&&(s.$$scope={dirty:n,ctx:i}),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function jr(l,e,t){let i,n,s,r,o,a,{$$slots:u={},$$scope:h}=e;const{resolveColor:c,resolveColorsObject:g,resolveColorPalette:T}=bt();let{data:S=void 0}=e,{x:f=void 0}=e,{y:C=void 0}=e,{y2:O=void 0}=e,{series:q=void 0}=e,{xType:I=void 0}=e,{yLog:$=void 0}=e,{yLogBase:J=void 0}=e,{y2SeriesType:x=void 0}=e,{yFmt:j=void 0}=e,{xFmt:M=void 0}=e,{y2Fmt:F=void 0}=e,{title:m=void 0}=e,{subtitle:B=void 0}=e,{legend:D=void 0}=e,{xAxisTitle:N=void 0}=e,{yAxisTitle:z=O?"true":void 0}=e,{y2AxisTitle:te=O?"true":void 0}=e,{xGridlines:K=void 0}=e,{yGridlines:le=void 0}=e,{y2Gridlines:P=void 0}=e,{xAxisLabels:ie=void 0}=e,{yAxisLabels:re=void 0}=e,{y2AxisLabels:G=void 0}=e,{xBaseline:X=void 0}=e,{yBaseline:ue=void 0}=e,{y2Baseline:fe=void 0}=e,{xTickMarks:Te=void 0}=e,{yTickMarks:W=void 0}=e,{y2TickMarks:se=void 0}=e,{yMin:De=void 0}=e,{yMax:Ee=void 0}=e,{yScale:ae=void 0}=e,{y2Min:be=void 0}=e,{y2Max:ge=void 0}=e,{y2Scale:de=void 0}=e,{lineColor:Le=void 0}=e,{lineType:Me=void 0}=e,{lineOpacity:Oe=void 0}=e,{lineWidth:Ie=void 0}=e,{chartAreaHeight:oe=void 0}=e,{markers:Be=void 0}=e,{markerShape:ze=void 0}=e,{markerSize:Ue=void 0}=e,{handleMissing:Fe=void 0}=e,{step:E=void 0}=e,{stepPosition:ke=void 0}=e,{sort:we=void 0}=e,{colorPalette:Ce="default"}=e,{labels:A=void 0}=e,{labelSize:he=void 0}=e,{labelPosition:Ae=void 0}=e,{labelColor:d=void 0}=e,{labelFmt:v=void 0}=e,{yLabelFmt:rt=void 0}=e,{y2LabelFmt:We=void 0}=e,{showAllLabels:xe=void 0}=e,{yAxisColor:Ye=void 0}=e,{y2AxisColor:Xe=void 0}=e,{echartsOptions:$e=void 0}=e,{seriesOptions:w=void 0}=e,{printEchartsConfig:mt=!1}=e,{emptySet:at=void 0}=e,{emptyMessage:gt=void 0}=e,{renderer:zt=void 0}=e,{downloadableData:At=void 0}=e,{downloadableImage:qt=void 0}=e,{seriesColors:et=void 0}=e,{seriesOrder:ti=void 0}=e,{connectGroup:ii=void 0}=e,{seriesLabelFmt:Bt=void 0}=e,{leftPadding:Ut=void 0}=e,{rightPadding:kt=void 0}=e,{xLabelWrap:lt=void 0}=e;return l.$$set=y=>{"data"in y&&t(0,S=y.data),"x"in y&&t(1,f=y.x),"y"in y&&t(2,C=y.y),"y2"in y&&t(3,O=y.y2),"series"in y&&t(4,q=y.series),"xType"in y&&t(5,I=y.xType),"yLog"in y&&t(6,$=y.yLog),"yLogBase"in y&&t(7,J=y.yLogBase),"y2SeriesType"in y&&t(8,x=y.y2SeriesType),"yFmt"in y&&t(9,j=y.yFmt),"xFmt"in y&&t(10,M=y.xFmt),"y2Fmt"in y&&t(11,F=y.y2Fmt),"title"in y&&t(12,m=y.title),"subtitle"in y&&t(13,B=y.subtitle),"legend"in y&&t(14,D=y.legend),"xAxisTitle"in y&&t(15,N=y.xAxisTitle),"yAxisTitle"in y&&t(16,z=y.yAxisTitle),"y2AxisTitle"in y&&t(17,te=y.y2AxisTitle),"xGridlines"in y&&t(18,K=y.xGridlines),"yGridlines"in y&&t(19,le=y.yGridlines),"y2Gridlines"in y&&t(20,P=y.y2Gridlines),"xAxisLabels"in y&&t(21,ie=y.xAxisLabels),"yAxisLabels"in y&&t(22,re=y.yAxisLabels),"y2AxisLabels"in y&&t(23,G=y.y2AxisLabels),"xBaseline"in y&&t(24,X=y.xBaseline),"yBaseline"in y&&t(25,ue=y.yBaseline),"y2Baseline"in y&&t(26,fe=y.y2Baseline),"xTickMarks"in y&&t(27,Te=y.xTickMarks),"yTickMarks"in y&&t(28,W=y.yTickMarks),"y2TickMarks"in y&&t(29,se=y.y2TickMarks),"yMin"in y&&t(30,De=y.yMin),"yMax"in y&&t(31,Ee=y.yMax),"yScale"in y&&t(32,ae=y.yScale),"y2Min"in y&&t(33,be=y.y2Min),"y2Max"in y&&t(34,ge=y.y2Max),"y2Scale"in y&&t(35,de=y.y2Scale),"lineColor"in y&&t(74,Le=y.lineColor),"lineType"in y&&t(36,Me=y.lineType),"lineOpacity"in y&&t(37,Oe=y.lineOpacity),"lineWidth"in y&&t(38,Ie=y.lineWidth),"chartAreaHeight"in y&&t(39,oe=y.chartAreaHeight),"markers"in y&&t(40,Be=y.markers),"markerShape"in y&&t(41,ze=y.markerShape),"markerSize"in y&&t(42,Ue=y.markerSize),"handleMissing"in y&&t(43,Fe=y.handleMissing),"step"in y&&t(44,E=y.step),"stepPosition"in y&&t(45,ke=y.stepPosition),"sort"in y&&t(46,we=y.sort),"colorPalette"in y&&t(75,Ce=y.colorPalette),"labels"in y&&t(47,A=y.labels),"labelSize"in y&&t(48,he=y.labelSize),"labelPosition"in y&&t(49,Ae=y.labelPosition),"labelColor"in y&&t(76,d=y.labelColor),"labelFmt"in y&&t(50,v=y.labelFmt),"yLabelFmt"in y&&t(51,rt=y.yLabelFmt),"y2LabelFmt"in y&&t(52,We=y.y2LabelFmt),"showAllLabels"in y&&t(53,xe=y.showAllLabels),"yAxisColor"in y&&t(77,Ye=y.yAxisColor),"y2AxisColor"in y&&t(78,Xe=y.y2AxisColor),"echartsOptions"in y&&t(54,$e=y.echartsOptions),"seriesOptions"in y&&t(55,w=y.seriesOptions),"printEchartsConfig"in y&&t(56,mt=y.printEchartsConfig),"emptySet"in y&&t(57,at=y.emptySet),"emptyMessage"in y&&t(58,gt=y.emptyMessage),"renderer"in y&&t(59,zt=y.renderer),"downloadableData"in y&&t(60,At=y.downloadableData),"downloadableImage"in y&&t(61,qt=y.downloadableImage),"seriesColors"in y&&t(79,et=y.seriesColors),"seriesOrder"in y&&t(62,ti=y.seriesOrder),"connectGroup"in y&&t(63,ii=y.connectGroup),"seriesLabelFmt"in y&&t(64,Bt=y.seriesLabelFmt),"leftPadding"in y&&t(65,Ut=y.leftPadding),"rightPadding"in y&&t(66,kt=y.rightPadding),"xLabelWrap"in y&&t(67,lt=y.xLabelWrap),"$$scope"in y&&t(81,h=y.$$scope)},l.$$.update=()=>{l.$$.dirty[2]&4096&&t(73,i=c(Le)),l.$$.dirty[2]&8192&&t(72,n=T(Ce)),l.$$.dirty[2]&16384&&t(71,s=c(d)),l.$$.dirty[2]&32768&&t(70,r=c(Ye)),l.$$.dirty[2]&65536&&t(69,o=c(Xe)),l.$$.dirty[2]&131072&&t(68,a=g(et))},[S,f,C,O,q,I,$,J,x,j,M,F,m,B,D,N,z,te,K,le,P,ie,re,G,X,ue,fe,Te,W,se,De,Ee,ae,be,ge,de,Me,Oe,Ie,oe,Be,ze,Ue,Fe,E,ke,we,A,he,Ae,v,rt,We,xe,$e,w,mt,at,gt,zt,At,qt,ti,ii,Bt,Ut,kt,lt,a,o,r,s,n,i,Le,Ce,d,Ye,Xe,et,u,h]}class Dt extends Ze{constructor(e){super(),Je(this,e,jr,Gr,pe,{data:0,x:1,y:2,y2:3,series:4,xType:5,yLog:6,yLogBase:7,y2SeriesType:8,yFmt:9,xFmt:10,y2Fmt:11,title:12,subtitle:13,legend:14,xAxisTitle:15,yAxisTitle:16,y2AxisTitle:17,xGridlines:18,yGridlines:19,y2Gridlines:20,xAxisLabels:21,yAxisLabels:22,y2AxisLabels:23,xBaseline:24,yBaseline:25,y2Baseline:26,xTickMarks:27,yTickMarks:28,y2TickMarks:29,yMin:30,yMax:31,yScale:32,y2Min:33,y2Max:34,y2Scale:35,lineColor:74,lineType:36,lineOpacity:37,lineWidth:38,chartAreaHeight:39,markers:40,markerShape:41,markerSize:42,handleMissing:43,step:44,stepPosition:45,sort:46,colorPalette:75,labels:47,labelSize:48,labelPosition:49,labelColor:76,labelFmt:50,yLabelFmt:51,y2LabelFmt:52,showAllLabels:53,yAxisColor:77,y2AxisColor:78,echartsOptions:54,seriesOptions:55,printEchartsConfig:56,emptySet:57,emptyMessage:58,renderer:59,downloadableData:60,downloadableImage:61,seriesColors:79,seriesOrder:62,connectGroup:63,seriesLabelFmt:64,leftPadding:65,rightPadding:66,xLabelWrap:67},null,[-1,-1,-1])}}function Wr(l){return{c(){this.h()},l(e){this.h()},h(){document.title="Evidence"},m:Se,p:Se,d:Se}}function Vr(l){let e,t,i,n,s;return document.title=e=qe.title,{c(){t=Z(),i=Y("meta"),n=Z(),s=Y("meta"),this.h()},l(r){t=p(r),i=V(r,"META",{property:!0,content:!0}),n=p(r),s=V(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o;k(i,"property","og:title"),k(i,"content",((r=qe.og)==null?void 0:r.title)??qe.title),k(s,"name","twitter:title"),k(s,"content",((o=qe.og)==null?void 0:o.title)??qe.title)},m(r,o){L(r,t,o),L(r,i,o),L(r,n,o),L(r,s,o)},p(r,o){o&0&&e!==(e=qe.title)&&(document.title=e)},d(r){r&&(_(t),_(i),_(n),_(s))}}}function Yr(l){var s,r;let e,t,i=(qe.description||((s=qe.og)==null?void 0:s.description))&&Xr(),n=((r=qe.og)==null?void 0:r.image)&&Kr();return{c(){i&&i.c(),e=Z(),n&&n.c(),t=Ve()},l(o){i&&i.l(o),e=p(o),n&&n.l(o),t=Ve()},m(o,a){i&&i.m(o,a),L(o,e,a),n&&n.m(o,a),L(o,t,a)},p(o,a){var u,h;(qe.description||(u=qe.og)!=null&&u.description)&&i.p(o,a),(h=qe.og)!=null&&h.image&&n.p(o,a)},d(o){o&&(_(e),_(t)),i&&i.d(o),n&&n.d(o)}}}function Xr(l){let e,t,i,n,s;return{c(){e=Y("meta"),t=Z(),i=Y("meta"),n=Z(),s=Y("meta"),this.h()},l(r){e=V(r,"META",{name:!0,content:!0}),t=p(r),i=V(r,"META",{property:!0,content:!0}),n=p(r),s=V(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o,a;k(e,"name","description"),k(e,"content",qe.description??((r=qe.og)==null?void 0:r.description)),k(i,"property","og:description"),k(i,"content",((o=qe.og)==null?void 0:o.description)??qe.description),k(s,"name","twitter:description"),k(s,"content",((a=qe.og)==null?void 0:a.description)??qe.description)},m(r,o){L(r,e,o),L(r,t,o),L(r,i,o),L(r,n,o),L(r,s,o)},p:Se,d(r){r&&(_(e),_(t),_(i),_(n),_(s))}}}function Kr(l){let e,t,i;return{c(){e=Y("meta"),t=Z(),i=Y("meta"),this.h()},l(n){e=V(n,"META",{property:!0,content:!0}),t=p(n),i=V(n,"META",{name:!0,content:!0}),this.h()},h(){var n,s;k(e,"property","og:image"),k(e,"content",Ul((n=qe.og)==null?void 0:n.image)),k(i,"name","twitter:image"),k(i,"content",Ul((s=qe.og)==null?void 0:s.image))},m(n,s){L(n,e,s),L(n,t,s),L(n,i,s)},p:Se,d(n){n&&(_(e),_(t),_(i))}}}function mn(l){let e,t;return e=new Pt({props:{queryID:"household_size_totals",queryResult:l[0]}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n[0]&1&&(s.queryResult=i[0]),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function _n(l){let e,t;return e=new Pt({props:{queryID:"household_size_weekend_comparison",queryResult:l[1]}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n[0]&2&&(s.queryResult=i[1]),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function yn(l){let e,t;return e=new Pt({props:{queryID:"estimated_individuals_over_time",queryResult:l[2]}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n[0]&4&&(s.queryResult=i[2]),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function bn(l){let e,t;return e=new Pt({props:{queryID:"household_mix_over_time",queryResult:l[3]}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n[0]&8&&(s.queryResult=i[3]),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function gn(l){let e,t;return e=new Pt({props:{queryID:"large_households_over_time",queryResult:l[4]}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n[0]&16&&(s.queryResult=i[4]),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function kn(l){let e,t;return e=new Pt({props:{queryID:"new_vs_existing_over_time",queryResult:l[5]}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n[0]&32&&(s.queryResult=i[5]),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function wn(l){let e,t;return e=new Pt({props:{queryID:"day_statistics",queryResult:l[6]}}),{c(){ye(e.$$.fragment)},l(i){_e(e.$$.fragment,i)},m(i,n){me(e,i,n),t=!0},p(i,n){const s={};n[0]&64&&(s.queryResult=i[6]),e.$set(s)},i(i){t||(R(e.$$.fragment,i),t=!0)},o(i){H(e.$$.fragment,i),t=!1},d(i){ce(e,i)}}}function Qr(l){let e,t,i,n,s,r,o='<a href="#saturday-vs-sunday">Saturday vs Sunday</a>',a,u,h,c,g,T,S='<a href="#overall-demand">Overall Demand</a>',f,C,O,q,I,$="Estimated individuals = sum of household size times household count at that size.",J,x,j='<a href="#household-mix">Household Mix</a>',M,F,m,B,D,N,z,te='<a href="#household-mix-spread">Household Mix Spread</a>',K,le,P,ie,re='<a href="#large-household-watch">Large Household Watch</a>',G,X,ue,fe,Te,W,se,De='<a href="#new-vs-existing">New vs Existing</a>',Ee,ae,be,ge,de,Le='<a href="#summary-statistics">Summary Statistics</a>',Me,Oe,Ie,oe;function Be(d,v){return typeof qe<"u"&&qe.title?Vr:Wr}let Ue=Be()(l),Fe=typeof qe=="object"&&Yr(),E=l[0]&&mn(l),ke=l[1]&&_n(l);c=new Dt({props:{data:l[1],title:"Saturday vs Sunday Household Size Total",x:"weekend_start",xType:"date",y:"households",series:"day_name",legend:"true",markers:"true"}});let we=l[2]&&yn(l);O=new Dt({props:{data:l[2],title:"Estimated Individuals Represented Over Time",x:"report_day",xType:"date",y:"estimated_individuals"}});let Ce=l[3]&&bn(l);m=new Dt({props:{data:l[3],title:"Household Mix Raw Counts",x:"report_day",xType:"date",y:"households",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}}),D=new Dt({props:{data:l[3],title:"Household Mix 4-Week Rolling Average",x:"report_day",xType:"date",y:"rolling_4wk_households",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}}),le=new qr({props:{data:l[3],title:"Household Mix Spread",x:"report_day",xType:"date",y:"households",yFmt:"pct0",series:"household_bucket",type:"stacked100",legend:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}});let A=l[4]&&gn(l);ue=new Dt({props:{data:l[4],title:"Large Households 7+ Over Time",x:"report_day",xType:"date",y:"households",lineColor:"#CC79A7",markers:"true"}}),Te=new Dt({props:{data:l[4],title:"Large Households 7+ 4-Week Rolling Average",x:"report_day",xType:"date",y:"rolling_4wk_households",lineColor:"#CC79A7"}});let he=l[5]&&kn(l);be=new Dt({props:{data:l[5],title:"New vs Existing Households Over Time",x:"report_day",xType:"date",y:"households",series:"household_status",legend:"true",markers:"true",seriesColors:{New:"#E69F00",Existing:"#0072B2"},seriesOrder:["New","Existing"]}});let Ae=l[6]&&wn(l);return Ie=new os({props:{data:l[6]}}),{c(){e=Z(),Ue.c(),t=Y("meta"),i=Y("meta"),Fe&&Fe.c(),n=Ve(),s=Z(),r=Y("h2"),r.innerHTML=o,a=Z(),E&&E.c(),u=Z(),ke&&ke.c(),h=Z(),ye(c.$$.fragment),g=Z(),T=Y("h2"),T.innerHTML=S,f=Z(),we&&we.c(),C=Z(),ye(O.$$.fragment),q=Z(),I=Y("p"),I.textContent=$,J=Z(),x=Y("h2"),x.innerHTML=j,M=Z(),Ce&&Ce.c(),F=Z(),ye(m.$$.fragment),B=Z(),ye(D.$$.fragment),N=Z(),z=Y("h3"),z.innerHTML=te,K=Z(),ye(le.$$.fragment),P=Z(),ie=Y("h2"),ie.innerHTML=re,G=Z(),A&&A.c(),X=Z(),ye(ue.$$.fragment),fe=Z(),ye(Te.$$.fragment),W=Z(),se=Y("h2"),se.innerHTML=De,Ee=Z(),he&&he.c(),ae=Z(),ye(be.$$.fragment),ge=Z(),de=Y("h2"),de.innerHTML=Le,Me=Z(),Ae&&Ae.c(),Oe=Z(),ye(Ie.$$.fragment),this.h()},l(d){e=p(d);const v=Gn("svelte-2igo1p",document.head);Ue.l(v),t=V(v,"META",{name:!0,content:!0}),i=V(v,"META",{name:!0,content:!0}),Fe&&Fe.l(v),n=Ve(),v.forEach(_),s=p(d),r=V(d,"H2",{class:!0,id:!0,"data-svelte-h":!0}),nt(r)!=="svelte-qd0o8q"&&(r.innerHTML=o),a=p(d),E&&E.l(d),u=p(d),ke&&ke.l(d),h=p(d),_e(c.$$.fragment,d),g=p(d),T=V(d,"H2",{class:!0,id:!0,"data-svelte-h":!0}),nt(T)!=="svelte-1615bps"&&(T.innerHTML=S),f=p(d),we&&we.l(d),C=p(d),_e(O.$$.fragment,d),q=p(d),I=V(d,"P",{class:!0,"data-svelte-h":!0}),nt(I)!=="svelte-a5p4uo"&&(I.textContent=$),J=p(d),x=V(d,"H2",{class:!0,id:!0,"data-svelte-h":!0}),nt(x)!=="svelte-181db9f"&&(x.innerHTML=j),M=p(d),Ce&&Ce.l(d),F=p(d),_e(m.$$.fragment,d),B=p(d),_e(D.$$.fragment,d),N=p(d),z=V(d,"H3",{class:!0,id:!0,"data-svelte-h":!0}),nt(z)!=="svelte-4ta6ne"&&(z.innerHTML=te),K=p(d),_e(le.$$.fragment,d),P=p(d),ie=V(d,"H2",{class:!0,id:!0,"data-svelte-h":!0}),nt(ie)!=="svelte-1y5qdhr"&&(ie.innerHTML=re),G=p(d),A&&A.l(d),X=p(d),_e(ue.$$.fragment,d),fe=p(d),_e(Te.$$.fragment,d),W=p(d),se=V(d,"H2",{class:!0,id:!0,"data-svelte-h":!0}),nt(se)!=="svelte-dqb6q"&&(se.innerHTML=De),Ee=p(d),he&&he.l(d),ae=p(d),_e(be.$$.fragment,d),ge=p(d),de=V(d,"H2",{class:!0,id:!0,"data-svelte-h":!0}),nt(de)!=="svelte-19tv9wp"&&(de.innerHTML=Le),Me=p(d),Ae&&Ae.l(d),Oe=p(d),_e(Ie.$$.fragment,d),this.h()},h(){k(t,"name","twitter:card"),k(t,"content","summary_large_image"),k(i,"name","twitter:site"),k(i,"content","@evidence_dev"),k(r,"class","markdown"),k(r,"id","saturday-vs-sunday"),k(T,"class","markdown"),k(T,"id","overall-demand"),k(I,"class","markdown"),k(x,"class","markdown"),k(x,"id","household-mix"),k(z,"class","markdown"),k(z,"id","household-mix-spread"),k(ie,"class","markdown"),k(ie,"id","large-household-watch"),k(se,"class","markdown"),k(se,"id","new-vs-existing"),k(de,"class","markdown"),k(de,"id","summary-statistics")},m(d,v){L(d,e,v),Ue.m(document.head,null),Q(document.head,t),Q(document.head,i),Fe&&Fe.m(document.head,null),Q(document.head,n),L(d,s,v),L(d,r,v),L(d,a,v),E&&E.m(d,v),L(d,u,v),ke&&ke.m(d,v),L(d,h,v),me(c,d,v),L(d,g,v),L(d,T,v),L(d,f,v),we&&we.m(d,v),L(d,C,v),me(O,d,v),L(d,q,v),L(d,I,v),L(d,J,v),L(d,x,v),L(d,M,v),Ce&&Ce.m(d,v),L(d,F,v),me(m,d,v),L(d,B,v),me(D,d,v),L(d,N,v),L(d,z,v),L(d,K,v),me(le,d,v),L(d,P,v),L(d,ie,v),L(d,G,v),A&&A.m(d,v),L(d,X,v),me(ue,d,v),L(d,fe,v),me(Te,d,v),L(d,W,v),L(d,se,v),L(d,Ee,v),he&&he.m(d,v),L(d,ae,v),me(be,d,v),L(d,ge,v),L(d,de,v),L(d,Me,v),Ae&&Ae.m(d,v),L(d,Oe,v),me(Ie,d,v),oe=!0},p(d,v){Ue.p(d,v),typeof qe=="object"&&Fe.p(d,v),d[0]?E?(E.p(d,v),v[0]&1&&R(E,1)):(E=mn(d),E.c(),R(E,1),E.m(u.parentNode,u)):E&&(He(),H(E,1,1,()=>{E=null}),Ge()),d[1]?ke?(ke.p(d,v),v[0]&2&&R(ke,1)):(ke=_n(d),ke.c(),R(ke,1),ke.m(h.parentNode,h)):ke&&(He(),H(ke,1,1,()=>{ke=null}),Ge());const rt={};v[0]&2&&(rt.data=d[1]),c.$set(rt),d[2]?we?(we.p(d,v),v[0]&4&&R(we,1)):(we=yn(d),we.c(),R(we,1),we.m(C.parentNode,C)):we&&(He(),H(we,1,1,()=>{we=null}),Ge());const We={};v[0]&4&&(We.data=d[2]),O.$set(We),d[3]?Ce?(Ce.p(d,v),v[0]&8&&R(Ce,1)):(Ce=bn(d),Ce.c(),R(Ce,1),Ce.m(F.parentNode,F)):Ce&&(He(),H(Ce,1,1,()=>{Ce=null}),Ge());const xe={};v[0]&8&&(xe.data=d[3]),m.$set(xe);const Ye={};v[0]&8&&(Ye.data=d[3]),D.$set(Ye);const Xe={};v[0]&8&&(Xe.data=d[3]),le.$set(Xe),d[4]?A?(A.p(d,v),v[0]&16&&R(A,1)):(A=gn(d),A.c(),R(A,1),A.m(X.parentNode,X)):A&&(He(),H(A,1,1,()=>{A=null}),Ge());const $e={};v[0]&16&&($e.data=d[4]),ue.$set($e);const w={};v[0]&16&&(w.data=d[4]),Te.$set(w),d[5]?he?(he.p(d,v),v[0]&32&&R(he,1)):(he=kn(d),he.c(),R(he,1),he.m(ae.parentNode,ae)):he&&(He(),H(he,1,1,()=>{he=null}),Ge());const mt={};v[0]&32&&(mt.data=d[5]),be.$set(mt),d[6]?Ae?(Ae.p(d,v),v[0]&64&&R(Ae,1)):(Ae=wn(d),Ae.c(),R(Ae,1),Ae.m(Oe.parentNode,Oe)):Ae&&(He(),H(Ae,1,1,()=>{Ae=null}),Ge());const at={};v[0]&64&&(at.data=d[6]),Ie.$set(at)},i(d){oe||(R(E),R(ke),R(c.$$.fragment,d),R(we),R(O.$$.fragment,d),R(Ce),R(m.$$.fragment,d),R(D.$$.fragment,d),R(le.$$.fragment,d),R(A),R(ue.$$.fragment,d),R(Te.$$.fragment,d),R(he),R(be.$$.fragment,d),R(Ae),R(Ie.$$.fragment,d),oe=!0)},o(d){H(E),H(ke),H(c.$$.fragment,d),H(we),H(O.$$.fragment,d),H(Ce),H(m.$$.fragment,d),H(D.$$.fragment,d),H(le.$$.fragment,d),H(A),H(ue.$$.fragment,d),H(Te.$$.fragment,d),H(he),H(be.$$.fragment,d),H(Ae),H(Ie.$$.fragment,d),oe=!1},d(d){d&&(_(e),_(s),_(r),_(a),_(u),_(h),_(g),_(T),_(f),_(C),_(q),_(I),_(J),_(x),_(M),_(F),_(B),_(N),_(z),_(K),_(P),_(ie),_(G),_(X),_(fe),_(W),_(se),_(Ee),_(ae),_(ge),_(de),_(Me),_(Oe)),Ue.d(d),_(t),_(i),Fe&&Fe.d(d),_(n),E&&E.d(d),ke&&ke.d(d),ce(c,d),we&&we.d(d),ce(O,d),Ce&&Ce.d(d),ce(m,d),ce(D,d),ce(le,d),A&&A.d(d),ce(ue,d),ce(Te,d),he&&he.d(d),ce(be,d),Ae&&Ae.d(d),ce(Ie,d)}}}const qe={title:"Household Size"};function pr(l,e,t){let i,n;st(l,An,oe=>t(37,i=oe)),st(l,Hl,oe=>t(43,n=oe));let{data:s}=e,{data:r={},customFormattingSettings:o,__db:a,inputs:u}=s;hl(Hl,n="6666cd76f96956469e7be39d750cc7d9",n);let h=as(_l(u));jn(h.subscribe(oe=>u=oe)),ml(ds,{getCustomFormats:()=>o.customFormats||[]});const c=(oe,Be)=>hs(a.query,oe,{query_name:Be});us(c),i.params,Wn(()=>!0);let g={initialData:void 0,initialError:void 0},T=tt`select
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
order by report_day`;r.household_size_totals_data&&(r.household_size_totals_data instanceof Error?g.initialError=r.household_size_totals_data:g.initialData=r.household_size_totals_data,r.household_size_totals_columns&&(g.knownColumns=r.household_size_totals_columns));let f,C=!1;const O=ht.createReactive({callback:oe=>{t(0,f=oe)},execFn:c},{id:"household_size_totals",...g});O(S,{noResolve:T,...g}),globalThis[Symbol.for("household_size_totals")]={get value(){return f}};let q={initialData:void 0,initialError:void 0},I=tt`with weekend_totals as (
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
order by weekend_start, day_name`,$=`with weekend_totals as (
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
order by weekend_start, day_name`;r.household_size_weekend_comparison_data&&(r.household_size_weekend_comparison_data instanceof Error?q.initialError=r.household_size_weekend_comparison_data:q.initialData=r.household_size_weekend_comparison_data,r.household_size_weekend_comparison_columns&&(q.knownColumns=r.household_size_weekend_comparison_columns));let J,x=!1;const j=ht.createReactive({callback:oe=>{t(1,J=oe)},execFn:c},{id:"household_size_weekend_comparison",...q});j($,{noResolve:I,...q}),globalThis[Symbol.for("household_size_weekend_comparison")]={get value(){return J}};let M={initialData:void 0,initialError:void 0},F=tt`select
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
order by report_day`;r.estimated_individuals_over_time_data&&(r.estimated_individuals_over_time_data instanceof Error?M.initialError=r.estimated_individuals_over_time_data:M.initialData=r.estimated_individuals_over_time_data,r.estimated_individuals_over_time_columns&&(M.knownColumns=r.estimated_individuals_over_time_columns));let B,D=!1;const N=ht.createReactive({callback:oe=>{t(2,B=oe)},execFn:c},{id:"estimated_individuals_over_time",...M});N(m,{noResolve:F,...M}),globalThis[Symbol.for("estimated_individuals_over_time")]={get value(){return B}};let z={initialData:void 0,initialError:void 0},te=tt`with bucketed as (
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
order by b.report_day, b.household_bucket`,K=`with bucketed as (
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
order by b.report_day, b.household_bucket`;r.household_mix_over_time_data&&(r.household_mix_over_time_data instanceof Error?z.initialError=r.household_mix_over_time_data:z.initialData=r.household_mix_over_time_data,r.household_mix_over_time_columns&&(z.knownColumns=r.household_mix_over_time_columns));let le,P=!1;const ie=ht.createReactive({callback:oe=>{t(3,le=oe)},execFn:c},{id:"household_mix_over_time",...z});ie(K,{noResolve:te,...z}),globalThis[Symbol.for("household_mix_over_time")]={get value(){return le}};let re={initialData:void 0,initialError:void 0},G=tt`select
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
order by report_day`,X=`select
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
order by report_day`;r.large_households_over_time_data&&(r.large_households_over_time_data instanceof Error?re.initialError=r.large_households_over_time_data:re.initialData=r.large_households_over_time_data,r.large_households_over_time_columns&&(re.knownColumns=r.large_households_over_time_columns));let ue,fe=!1;const Te=ht.createReactive({callback:oe=>{t(4,ue=oe)},execFn:c},{id:"large_households_over_time",...re});Te(X,{noResolve:G,...re}),globalThis[Symbol.for("large_households_over_time")]={get value(){return ue}};let W={initialData:void 0,initialError:void 0},se=tt`select
  cast(report_date as date) as report_day,
  day_name,
  metric as household_status,
  value as households
from link2feed.report_metrics
where section_title = 'Households: New vs. Existing (Unique)'
  and report_date >= '2025-01-01'
  and not is_total
  and metric in ('New', 'Existing')
  and value is not null
order by report_day, household_status`,De=`select
  cast(report_date as date) as report_day,
  day_name,
  metric as household_status,
  value as households
from link2feed.report_metrics
where section_title = 'Households: New vs. Existing (Unique)'
  and report_date >= '2025-01-01'
  and not is_total
  and metric in ('New', 'Existing')
  and value is not null
order by report_day, household_status`;r.new_vs_existing_over_time_data&&(r.new_vs_existing_over_time_data instanceof Error?W.initialError=r.new_vs_existing_over_time_data:W.initialData=r.new_vs_existing_over_time_data,r.new_vs_existing_over_time_columns&&(W.knownColumns=r.new_vs_existing_over_time_columns));let Ee,ae=!1;const be=ht.createReactive({callback:oe=>{t(5,Ee=oe)},execFn:c},{id:"new_vs_existing_over_time",...W});be(De,{noResolve:se,...W}),globalThis[Symbol.for("new_vs_existing_over_time")]={get value(){return Ee}};let ge={initialData:void 0,initialError:void 0},de=tt`with totals as (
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
order by case when s.day = 'Saturday' then 1 else 2 end`,Le=`with totals as (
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
order by case when s.day = 'Saturday' then 1 else 2 end`;r.day_statistics_data&&(r.day_statistics_data instanceof Error?ge.initialError=r.day_statistics_data:ge.initialData=r.day_statistics_data,r.day_statistics_columns&&(ge.knownColumns=r.day_statistics_columns));let Me,Oe=!1;const Ie=ht.createReactive({callback:oe=>{t(6,Me=oe)},execFn:c},{id:"day_statistics",...ge});return Ie(Le,{noResolve:de,...ge}),globalThis[Symbol.for("day_statistics")]={get value(){return Me}},l.$$set=oe=>{"data"in oe&&t(7,s=oe.data)},l.$$.update=()=>{l.$$.dirty[0]&128&&t(8,{data:r={},customFormattingSettings:o,__db:a}=s,r),l.$$.dirty[0]&256&&fs.set(Object.keys(r).length>0),l.$$.dirty[1]&64&&i.params,l.$$.dirty[0]&7680&&(T||!C?T||(O(S,{noResolve:T,...g}),t(12,C=!0)):O(S,{noResolve:T})),l.$$.dirty[0]&122880&&(I||!x?I||(j($,{noResolve:I,...q}),t(16,x=!0)):j($,{noResolve:I})),l.$$.dirty[0]&1966080&&(F||!D?F||(N(m,{noResolve:F,...M}),t(20,D=!0)):N(m,{noResolve:F})),l.$$.dirty[0]&31457280&&(te||!P?te||(ie(K,{noResolve:te,...z}),t(24,P=!0)):ie(K,{noResolve:te})),l.$$.dirty[0]&503316480&&(G||!fe?G||(Te(X,{noResolve:G,...re}),t(28,fe=!0)):Te(X,{noResolve:G})),l.$$.dirty[0]&1610612736|l.$$.dirty[1]&3&&(se||!ae?se||(be(De,{noResolve:se,...W}),t(32,ae=!0)):be(De,{noResolve:se})),l.$$.dirty[1]&60&&(de||!Oe?de||(Ie(Le,{noResolve:de,...ge}),t(36,Oe=!0)):Ie(Le,{noResolve:de}))},t(10,T=tt`select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day`),t(11,S=`select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day`),t(14,I=tt`with weekend_totals as (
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
order by weekend_start, day_name`),t(15,$=`with weekend_totals as (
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
order by weekend_start, day_name`),t(18,F=tt`select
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
order by report_day`),t(19,m=`select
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
order by report_day`),t(22,te=tt`with bucketed as (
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
order by b.report_day, b.household_bucket`),t(23,K=`with bucketed as (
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
order by b.report_day, b.household_bucket`),t(26,G=tt`select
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
order by report_day`),t(27,X=`select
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
order by report_day`),t(30,se=tt`select
  cast(report_date as date) as report_day,
  day_name,
  metric as household_status,
  value as households
from link2feed.report_metrics
where section_title = 'Households: New vs. Existing (Unique)'
  and report_date >= '2025-01-01'
  and not is_total
  and metric in ('New', 'Existing')
  and value is not null
order by report_day, household_status`),t(31,De=`select
  cast(report_date as date) as report_day,
  day_name,
  metric as household_status,
  value as households
from link2feed.report_metrics
where section_title = 'Households: New vs. Existing (Unique)'
  and report_date >= '2025-01-01'
  and not is_total
  and metric in ('New', 'Existing')
  and value is not null
order by report_day, household_status`),t(34,de=tt`with totals as (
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
order by case when s.day = 'Saturday' then 1 else 2 end`),t(35,Le=`with totals as (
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
order by case when s.day = 'Saturday' then 1 else 2 end`),[f,J,B,le,ue,Ee,Me,s,r,g,T,S,C,q,I,$,x,M,F,m,D,z,te,K,P,re,G,X,fe,W,se,De,ae,ge,de,Le,Oe,i]}class io extends Ze{constructor(e){super(),Je(this,e,pr,Qr,pe,{data:7},null,[-1,-1])}}export{io as component};
