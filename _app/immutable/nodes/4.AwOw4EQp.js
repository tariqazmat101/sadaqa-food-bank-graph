import{s as dt,v as ce,d as c,b as T,i as L,e as J,h as V,j as se,a7 as fl,m as X,a8 as dl,C as kt,a9 as jl,p as Xt,l as yt,N as B,k as Q,n as Z,w as ot,aa as bi,x as Qe,y as Ze,z as Ml,ab as Ui,ac as js,r as ut,ad as Ys,ae as Vs,q as gt,t as St,J as Ft,af as gi,D as Xs,ag as Ks,a1 as El,A as Kt,E as Qt,a2 as Hi,ah as Qs,a3 as vt,a4 as Ll,I as Zs,a0 as ki,c as Rl,u as Fl,g as Nl,a as zl,ai as Ds,aj as Js,ak as xs,B as $s}from"../chunks/scheduler.DyOoecxJ.js";import{S as ht,i as _t,d as oe,t as R,f as Pt,j as Ai,a as C,m as ae,b as ue,e as fe,g as lt,c as it,k as er}from"../chunks/index.DRJ8jfE2.js";import{g as Et,h as Nt,Y as Ei,e as qt,Z as Ms,_ as Tl,$ as tr,a0 as ft,P as pi,a1 as Gi,a2 as lr,a3 as Ol,a4 as ir,a5 as sr,a6 as Li,a7 as Oi,a8 as Rs,a9 as rr,f as nr,aa as or,ab as Yt,ac as ar,ad as ur,ae as mi,af as wi,ag as Si,V as tt,ah as Ti,ai as fr,aj as wt,ak as zt,al as Wl,am as Fs,an as Ii,ao as Di,ap as Ns,aq as zs,ar as ct,O as vs,S as Ps,as as qs,at as dr,au as hr,av as _r,aw as cr,X as mr,D as yi,ax as yr,ay as br,az as gr,aA as Wi,aB as ji,aC as kr}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.DCvbBrOn.js";import{w as Ci}from"../chunks/entry.L1yRUxye.js";import{h as nt,p as wr}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as Bs}from"../chunks/stores.D72WxQm8.js";function Yi(i){return t=>t.map(l=>{var s;const r={},n=Object.keys(l);for(const a of n){const o=(s=i[a])!=null?s:a;r[o]=l[a]}return r})}function Sr(i,e){if(i.length===0||e.length===0)return{};const t=Object.keys(i[0]),l=Object.keys(e[0]),s={};for(const r of t)l.includes(r)&&(s[r]=r);return s}function Tr(i,e,t){for(const l in t){const s=t[l];if(i[s]!==e[l])return!1}return!0}function Cr(i,e){return l=>{if(!i.length)return l;const s=Sr(l,i),r=Object.keys(i[0]);return l.flatMap(a=>{const o=i.filter(h=>Tr(a,h,s));if(o.length)return o.map(h=>({...a,...h}));const f=Object.fromEntries(r.filter(h=>a[h]==null).map(h=>[h,void 0]));return{...a,...f}})}}function Vi(i){return t=>{const l=t.map(s=>({...s}));for(const s in i){const r=i[s],n=typeof r=="function"?r(l):r,a=n!=null&&n[Symbol.iterator]&&typeof n!="string"?n:t.map(()=>n);let o=-1;for(const f of l)f[s]=a[++o]}return l}}function Ar(i){return t=>{const l=Lr(i),s=[];for(const r in l){const n=l[r];let a;typeof n=="function"?a=n(t):Array.isArray(n)?a=n:a=Array.from(new Set(t.map(o=>o[r]))),s.push(a.map(o=>({[r]:o})))}return Er(s)}}function Er(i){function e(l,s,r){if(!r.length&&s!=null){l.push(s);return}const n=r[0],a=r.slice(1);for(const o of n)e(l,{...s,...o},a)}const t=[];return e(t,null,i),t}function Lr(i){if(Array.isArray(i)){const e={};for(const t of i)e[t]=t;return e}else if(typeof i=="object")return i;return{[i]:i}}function Or(i){return t=>{const l=[];for(const s of t){const r={...s};for(const n in i)r[n]==null&&(r[n]=i[n]);l.push(r)}return l}}function Xi(i,e){return l=>{const s=Ar(i)(l),r=Cr(l)(s);return e?Or(e)(r):r}}function Ki(i,e,t){return i==null||e==null?void 0:e===0&&i===0?0:!t&&e===0?void 0:i/e}function Qi(i,e,t){const l=typeof i=="function"?i:a=>a[i],s=a=>a[e],{predicate:r,allowDivideByZero:n}={};return r==null?(a,o,f)=>{const h=s(a),_=l(a,o,f);return Ki(_,h,n)}:(a,o,f)=>{if(!r(a,o,f))return;const h=s(a),_=l(a,o,f);return Ki(_,h,n)}}function Ir(i){let e,t,l;return{c(){e=X("span"),t=dl("svg"),l=dl("path"),this.h()},l(s){e=V(s,"SPAN",{"aria-expanded":!0,class:!0});var r=se(e);t=fl(r,"svg",{viewBox:!0,width:!0,height:!0,class:!0});var n=se(t);l=fl(n,"path",{fill:!0,"fill-rule":!0,d:!0}),se(l).forEach(c),n.forEach(c),r.forEach(c),this.h()},h(){T(l,"fill",i[3]),T(l,"fill-rule","evenodd"),T(l,"d","M6.22 3.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 010-1.06z"),T(t,"viewBox","0 0 16 16"),T(t,"width",i[1]),T(t,"height",i[1]),T(t,"class","svelte-c6mrxw"),T(e,"aria-expanded",i[0]),T(e,"class","svelte-c6mrxw")},m(s,r){L(s,e,r),J(e,t),J(t,l)},p(s,[r]){r&8&&T(l,"fill",s[3]),r&2&&T(t,"width",s[1]),r&2&&T(t,"height",s[1]),r&1&&T(e,"aria-expanded",s[0])},i:ce,o:ce,d(s){s&&c(e)}}}function Dr(i,e,t){let l,s,r=ce,n=()=>(r(),r=kt(l,_=>t(3,s=_)),l);i.$$.on_destroy.push(()=>r());const{resolveColor:a}=Et();let{toggled:o=!1}=e,{color:f="base-content"}=e,{size:h=10}=e;return i.$$set=_=>{"toggled"in _&&t(0,o=_.toggled),"color"in _&&t(4,f=_.color),"size"in _&&t(1,h=_.size)},i.$$.update=()=>{i.$$.dirty&16&&n(t(2,l=a(f)))},[o,h,l,s,f]}class Us extends ht{constructor(e){super(),_t(this,e,Dr,Ir,dt,{toggled:0,color:4,size:1})}}function Zi(i,e,t){const l=i.slice();return l[12]=e[t],l[14]=t,l}function Ji(i,e,t){const l=i.slice();return l[15]=e[t],l[17]=t,l}function xi(i,e,t){const l=i.slice();return l[15]=e[t],l}function $i(i,e,t){const l=i.slice();return l[15]=e[t],l}function es(i){let e,t=i[15].id+"",l,s,r,n;return{c(){e=X("th"),l=Ze(t),this.h()},l(a){e=V(a,"TH",{class:!0,style:!0,evidencetype:!0,evidencetypefidelity:!0});var o=se(e);l=Qe(o,t),o.forEach(c),this.h()},h(){var a,o;T(e,"class",s=bi(i[15].type)+" svelte-nkkkq7"),B(e,"width",i[6]+"%"),T(e,"evidencetype",r=((a=i[15].evidenceColumnType)==null?void 0:a.evidenceType)||"unavailable"),T(e,"evidencetypefidelity",n=((o=i[15].evidenceColumnType)==null?void 0:o.typeFidelity)||"unavailable")},m(a,o){L(a,e,o),J(e,l)},p(a,o){var f,h;o&8&&t!==(t=a[15].id+"")&&ot(l,t),o&8&&s!==(s=bi(a[15].type)+" svelte-nkkkq7")&&T(e,"class",s),o&64&&B(e,"width",a[6]+"%"),o&8&&r!==(r=((f=a[15].evidenceColumnType)==null?void 0:f.evidenceType)||"unavailable")&&T(e,"evidencetype",r),o&8&&n!==(n=((h=a[15].evidenceColumnType)==null?void 0:h.typeFidelity)||"unavailable")&&T(e,"evidencetypefidelity",n)},d(a){a&&c(e)}}}function ts(i){let e,t=i[15].type+"",l,s,r,n;return{c(){e=X("th"),l=Ze(t),this.h()},l(a){e=V(a,"TH",{class:!0,style:!0,evidencetype:!0,evidencetypefidelity:!0});var o=se(e);l=Qe(o,t),o.forEach(c),this.h()},h(){var a,o;T(e,"class",s=i[15].type+" type-indicator svelte-nkkkq7"),B(e,"width",i[6]+"%"),T(e,"evidencetype",r=((a=i[15].evidenceColumnType)==null?void 0:a.evidenceType)||"unavailable"),T(e,"evidencetypefidelity",n=((o=i[15].evidenceColumnType)==null?void 0:o.typeFidelity)||"unavailable")},m(a,o){L(a,e,o),J(e,l)},p(a,o){var f,h;o&8&&t!==(t=a[15].type+"")&&ot(l,t),o&8&&s!==(s=a[15].type+" type-indicator svelte-nkkkq7")&&T(e,"class",s),o&64&&B(e,"width",a[6]+"%"),o&8&&r!==(r=((f=a[15].evidenceColumnType)==null?void 0:f.evidenceType)||"unavailable")&&T(e,"evidencetype",r),o&8&&n!==(n=((h=a[15].evidenceColumnType)==null?void 0:h.typeFidelity)||"unavailable")&&T(e,"evidencetypefidelity",n)},d(a){a&&c(e)}}}function Mr(i){let e=(i[2]+i[14]+1).toLocaleString()+"",t;return{c(){t=Ze(e)},l(l){t=Qe(l,e)},m(l,s){L(l,t,s)},p(l,s){s&4&&e!==(e=(l[2]+l[14]+1).toLocaleString()+"")&&ot(t,e)},d(l){l&&c(t)}}}function Rr(i){let e=(i[2]+i[14]+1).toLocaleString()+"",t;return{c(){t=Ze(e)},l(l){t=Qe(l,e)},m(l,s){L(l,t,s)},p(l,s){s&4&&e!==(e=(l[2]+l[14]+1).toLocaleString()+"")&&ot(t,e)},d(l){l&&c(t)}}}function Fr(i){let e,t=(i[12][i[15].id]||"Ø")+"",l;return{c(){e=X("td"),l=Ze(t),this.h()},l(s){e=V(s,"TD",{class:!0,style:!0});var r=se(e);l=Qe(r,t),r.forEach(c),this.h()},h(){T(e,"class","other svelte-nkkkq7"),B(e,"width",i[6]+"%")},m(s,r){L(s,e,r),J(e,l)},p(s,r){r&40&&t!==(t=(s[12][s[15].id]||"Ø")+"")&&ot(l,t),r&64&&B(e,"width",s[6]+"%")},d(s){s&&c(e)}}}function Nr(i){let e,t,l=(i[12][i[15].id]??"Ø")+"",s,r;return{c(){e=X("td"),t=X("div"),s=Ze(l),this.h()},l(n){e=V(n,"TD",{class:!0,style:!0,title:!0});var a=se(e);t=V(a,"DIV",{class:!0});var o=se(t);s=Qe(o,l),o.forEach(c),a.forEach(c),this.h()},h(){T(t,"class","svelte-nkkkq7"),T(e,"class","boolean svelte-nkkkq7"),B(e,"width",i[6]+"%"),T(e,"title",r=i[12][i[15].id])},m(n,a){L(n,e,a),J(e,t),J(t,s)},p(n,a){a&40&&l!==(l=(n[12][n[15].id]??"Ø")+"")&&ot(s,l),a&64&&B(e,"width",n[6]+"%"),a&40&&r!==(r=n[12][n[15].id])&&T(e,"title",r)},d(n){n&&c(e)}}}function zr(i){let e,t,l=(i[12][i[15].id]||"Ø")+"",s,r;return{c(){e=X("td"),t=X("div"),s=Ze(l),this.h()},l(n){e=V(n,"TD",{class:!0,style:!0,title:!0});var a=se(e);t=V(a,"DIV",{class:!0});var o=se(t);s=Qe(o,l),o.forEach(c),a.forEach(c),this.h()},h(){T(t,"class","svelte-nkkkq7"),T(e,"class","string svelte-nkkkq7"),B(e,"width",i[6]+"%"),T(e,"title",r=i[12][i[15].id])},m(n,a){L(n,e,a),J(e,t),J(t,s)},p(n,a){a&40&&l!==(l=(n[12][n[15].id]||"Ø")+"")&&ot(s,l),a&64&&B(e,"width",n[6]+"%"),a&40&&r!==(r=n[12][n[15].id])&&T(e,"title",r)},d(n){n&&c(e)}}}function vr(i){let e,t,l=ft(i[12][i[15].id],i[3][i[17]].format,i[3][i[17]].columnUnitSummary)+"",s,r;return{c(){e=X("td"),t=X("div"),s=Ze(l),this.h()},l(n){e=V(n,"TD",{class:!0,style:!0,title:!0});var a=se(e);t=V(a,"DIV",{class:!0});var o=se(t);s=Qe(o,l),o.forEach(c),a.forEach(c),this.h()},h(){T(t,"class","svelte-nkkkq7"),T(e,"class","string svelte-nkkkq7"),B(e,"width",i[6]+"%"),T(e,"title",r=ft(i[12][i[15].id],i[3][i[17]].format,i[3][i[17]].columnUnitSummary))},m(n,a){L(n,e,a),J(e,t),J(t,s)},p(n,a){a&40&&l!==(l=ft(n[12][n[15].id],n[3][n[17]].format,n[3][n[17]].columnUnitSummary)+"")&&ot(s,l),a&64&&B(e,"width",n[6]+"%"),a&40&&r!==(r=ft(n[12][n[15].id],n[3][n[17]].format,n[3][n[17]].columnUnitSummary))&&T(e,"title",r)},d(n){n&&c(e)}}}function Pr(i){let e,t=ft(i[12][i[15].id],i[3][i[17]].format,i[3][i[17]].columnUnitSummary)+"",l;return{c(){e=X("td"),l=Ze(t),this.h()},l(s){e=V(s,"TD",{class:!0,style:!0});var r=se(e);l=Qe(r,t),r.forEach(c),this.h()},h(){T(e,"class","number svelte-nkkkq7"),B(e,"width",i[6]+"%")},m(s,r){L(s,e,r),J(e,l)},p(s,r){r&40&&t!==(t=ft(s[12][s[15].id],s[3][s[17]].format,s[3][s[17]].columnUnitSummary)+"")&&ot(l,t),r&64&&B(e,"width",s[6]+"%")},d(s){s&&c(e)}}}function qr(i){let e,t="Ø",l,s;return{c(){e=X("td"),l=Ze(t),this.h()},l(r){e=V(r,"TD",{class:!0,style:!0});var n=se(e);l=Qe(n,t),n.forEach(c),this.h()},h(){T(e,"class",s="null "+i[3][i[17]].type+" svelte-nkkkq7"),B(e,"width",i[6]+"%")},m(r,n){L(r,e,n),J(e,l)},p(r,n){n&8&&s!==(s="null "+r[3][r[17]].type+" svelte-nkkkq7")&&T(e,"class",s),n&64&&B(e,"width",r[6]+"%")},d(r){r&&c(e)}}}function ls(i){let e;function t(r,n){return r[12][r[15].id]==null?qr:r[3][r[17]].type==="number"?Pr:r[3][r[17]].type==="date"?vr:r[3][r[17]].type==="string"?zr:r[3][r[17]].type==="boolean"?Nr:Fr}let l=t(i),s=l(i);return{c(){s.c(),e=ut()},l(r){s.l(r),e=ut()},m(r,n){s.m(r,n),L(r,e,n)},p(r,n){l===(l=t(r))&&s?s.p(r,n):(s.d(1),s=l(r),s&&(s.c(),s.m(e.parentNode,e)))},d(r){r&&c(e),s.d(r)}}}function is(i){let e,t,l,s;function r(h,_){return h[14]===0?Rr:Mr}let a=r(i)(i),o=Nt(i[3]),f=[];for(let h=0;h<o.length;h+=1)f[h]=ls(Ji(i,o,h));return{c(){e=X("tr"),t=X("td"),a.c(),l=Z();for(let h=0;h<f.length;h+=1)f[h].c();s=Z(),this.h()},l(h){e=V(h,"TR",{});var _=se(e);t=V(_,"TD",{class:!0,style:!0});var g=se(t);a.l(g),g.forEach(c),l=Q(_);for(let S=0;S<f.length;S+=1)f[S].l(_);s=Q(_),_.forEach(c),this.h()},h(){T(t,"class","index svelte-nkkkq7"),B(t,"width","10%")},m(h,_){L(h,e,_),J(e,t),a.m(t,null),J(e,l);for(let g=0;g<f.length;g+=1)f[g]&&f[g].m(e,null);J(e,s)},p(h,_){if(a.p(h,_),_&104){o=Nt(h[3]);let g;for(g=0;g<o.length;g+=1){const S=Ji(h,o,g);f[g]?f[g].p(S,_):(f[g]=ls(S),f[g].c(),f[g].m(e,s))}for(;g<f.length;g+=1)f[g].d(1);f.length=o.length}},d(h){h&&c(e),a.d(),jl(f,h)}}}function ss(i){let e,t,l,s,r=(i[2]+Vt).toLocaleString()+"",n,a,o=(i[4]+Vt).toLocaleString()+"",f,h,_;return{c(){e=X("div"),t=X("input"),l=Z(),s=X("span"),n=Ze(r),a=Ze(" of "),f=Ze(o),this.h()},l(g){e=V(g,"DIV",{class:!0});var S=se(e);t=V(S,"INPUT",{type:!0,max:!0,step:!0,class:!0}),l=Q(S),s=V(S,"SPAN",{class:!0});var k=se(s);n=Qe(k,r),a=Qe(k," of "),f=Qe(k,o),k.forEach(c),S.forEach(c),this.h()},h(){T(t,"type","range"),T(t,"max",i[4]),T(t,"step","1"),T(t,"class","slider svelte-nkkkq7"),T(s,"class","svelte-nkkkq7"),T(e,"class","pagination svelte-nkkkq7")},m(g,S){L(g,e,S),J(e,t),Ui(t,i[2]),J(e,l),J(e,s),J(s,n),J(s,a),J(s,f),h||(_=[yt(t,"change",i[9]),yt(t,"input",i[9]),yt(t,"input",i[7])],h=!0)},p(g,S){S&16&&T(t,"max",g[4]),S&4&&Ui(t,g[2]),S&4&&r!==(r=(g[2]+Vt).toLocaleString()+"")&&ot(n,r),S&16&&o!==(o=(g[4]+Vt).toLocaleString()+"")&&ot(f,o)},d(g){g&&c(e),h=!1,Ml(_)}}}function Br(i){let e,t,l,s,r,n,a,o,f,h,_,g,S,k,d,A,I,z,F,K,j,p,H,D,P,m,W=Nt(i[3]),N=[];for(let q=0;q<W.length;q+=1)N[q]=es($i(i,W,q));let v=Nt(i[3]),U=[];for(let q=0;q<v.length;q+=1)U[q]=ts(xi(i,v,q));let le=Nt(i[5]),$=[];for(let q=0;q<le.length;q+=1)$[q]=is(Zi(i,le,q));let de=i[4]>0&&ss(i);return p=new Ei({props:{class:"download-button",data:i[1],queryID:i[0],display:!0}}),{c(){e=X("div"),t=X("div"),l=X("table"),s=X("thead"),r=X("tr"),n=X("th"),a=Z();for(let q=0;q<N.length;q+=1)N[q].c();o=Z(),f=X("tr"),h=Z(),_=X("tr"),g=X("th"),S=Z();for(let q=0;q<U.length;q+=1)U[q].c();k=Z(),d=X("tr"),A=Z(),I=X("tbody");for(let q=0;q<$.length;q+=1)$[q].c();F=Z(),de&&de.c(),K=Z(),j=X("div"),fe(p.$$.fragment),this.h()},l(q){e=V(q,"DIV",{class:!0});var ee=se(e);t=V(ee,"DIV",{class:!0});var re=se(t);l=V(re,"TABLE",{class:!0});var G=se(l);s=V(G,"THEAD",{});var x=se(s);r=V(x,"TR",{});var _e=se(r);n=V(_e,"TH",{class:!0,style:!0}),se(n).forEach(c),a=Q(_e);for(let ne=0;ne<N.length;ne+=1)N[ne].l(_e);o=Q(_e),_e.forEach(c),f=V(x,"TR",{}),se(f).forEach(c),h=Q(x),_=V(x,"TR",{class:!0});var Se=se(_);g=V(Se,"TH",{class:!0,style:!0}),se(g).forEach(c),S=Q(Se);for(let ne=0;ne<U.length;ne+=1)U[ne].l(Se);k=Q(Se),Se.forEach(c),d=V(x,"TR",{}),se(d).forEach(c),x.forEach(c),A=Q(G),I=V(G,"TBODY",{});var Ae=se(I);for(let ne=0;ne<$.length;ne+=1)$[ne].l(Ae);Ae.forEach(c),G.forEach(c),re.forEach(c),F=Q(ee),de&&de.l(ee),K=Q(ee),j=V(ee,"DIV",{class:!0});var Y=se(j);ue(p.$$.fragment,Y),Y.forEach(c),ee.forEach(c),this.h()},h(){T(n,"class","index svelte-nkkkq7"),B(n,"width","10%"),T(g,"class","index type-indicator svelte-nkkkq7"),B(g,"width","10%"),T(_,"class","type-indicator svelte-nkkkq7"),T(l,"class","svelte-nkkkq7"),T(t,"class","scrollbox pretty-scrollbar svelte-nkkkq7"),T(j,"class","footer svelte-nkkkq7"),T(e,"class","results-pane py-1 svelte-nkkkq7")},m(q,ee){L(q,e,ee),J(e,t),J(t,l),J(l,s),J(s,r),J(r,n),J(r,a);for(let re=0;re<N.length;re+=1)N[re]&&N[re].m(r,null);J(r,o),J(s,f),J(s,h),J(s,_),J(_,g),J(_,S);for(let re=0;re<U.length;re+=1)U[re]&&U[re].m(_,null);J(_,k),J(s,d),J(l,A),J(l,I);for(let re=0;re<$.length;re+=1)$[re]&&$[re].m(I,null);J(e,F),de&&de.m(e,null),J(e,K),J(e,j),ae(p,j,null),D=!0,P||(m=yt(I,"wheel",i[8]),P=!0)},p(q,[ee]){if(ee&72){W=Nt(q[3]);let G;for(G=0;G<W.length;G+=1){const x=$i(q,W,G);N[G]?N[G].p(x,ee):(N[G]=es(x),N[G].c(),N[G].m(r,o))}for(;G<N.length;G+=1)N[G].d(1);N.length=W.length}if(ee&72){v=Nt(q[3]);let G;for(G=0;G<v.length;G+=1){const x=xi(q,v,G);U[G]?U[G].p(x,ee):(U[G]=ts(x),U[G].c(),U[G].m(_,k))}for(;G<U.length;G+=1)U[G].d(1);U.length=v.length}if(ee&108){le=Nt(q[5]);let G;for(G=0;G<le.length;G+=1){const x=Zi(q,le,G);$[G]?$[G].p(x,ee):($[G]=is(x),$[G].c(),$[G].m(I,null))}for(;G<$.length;G+=1)$[G].d(1);$.length=le.length}q[4]>0?de?de.p(q,ee):(de=ss(q),de.c(),de.m(e,K)):de&&(de.d(1),de=null);const re={};ee&2&&(re.data=q[1]),ee&1&&(re.queryID=q[0]),p.$set(re)},i(q){D||(q&&(z||Xt(()=>{z=Ai(l,Ms,{}),z.start()})),C(p.$$.fragment,q),q&&Xt(()=>{D&&(H||(H=Pt(e,qt,{},!0)),H.run(1))}),D=!0)},o(q){R(p.$$.fragment,q),q&&(H||(H=Pt(e,qt,{},!1)),H.run(0)),D=!1},d(q){q&&c(e),jl(N,q),jl(U,q),jl($,q),de&&de.d(),oe(p),q&&H&&H.end(),P=!1,m()}}}let Vt=5;function Ur(i,e,t){let l,s,r,n,{queryID:a}=e,{data:o}=e,f=0,h;function _(){h=o.slice(f,f+Vt),t(5,n=h)}const g=tr(d=>{t(2,f=Math.min(Math.max(0,f+Math.floor(d.deltaY/Math.abs(d.deltaY))),r)),_()},60);function S(d){if(Math.abs(d.deltaX)>=Math.abs(d.deltaY))return;const A=d.deltaY<0&&f===0,I=d.deltaY>0&&f===r;A||I||(d.preventDefault(),g(d))}function k(){f=js(this.value),t(2,f)}return i.$$set=d=>{"queryID"in d&&t(0,a=d.queryID),"data"in d&&t(1,o=d.data)},i.$$.update=()=>{i.$$.dirty&2&&t(3,l=Tl(o,"array")),i.$$.dirty&8&&t(6,s=90/(l.length+1)),i.$$.dirty&2&&t(4,r=Math.max(o.length-Vt,0)),i.$$.dirty&6&&t(5,n=o.slice(f,f+Vt))},[a,o,f,l,r,n,s,_,S,k]}class Hr extends ht{constructor(e){super(),_t(this,e,Ur,Br,dt,{queryID:0,data:1})}}const rs={comment:{pattern:/(^|[^\\])(?:\/\*[\s\S]*?\*\/|(?:--|\/\/|#).*)/,lookbehind:!0},variable:[{pattern:/@(["'`])(?:\\[\s\S]|(?!\1)[^\\])+\1/,greedy:!0},/@[\w.$]+/],string:{pattern:/(^|[^@\\])("|')(?:\\[\s\S]|(?!\2)[^\\]|\2\2)*\2/,greedy:!0,lookbehind:!0},identifier:{pattern:/(^|[^@\\])`(?:\\[\s\S]|[^`\\]|``)*`/,greedy:!0,lookbehind:!0,inside:{punctuation:/^`|`$/}},function:/\b(?:AVG|COUNT|FIRST|FORMAT|LAST|LCASE|LEN|MAX|MID|MIN|MOD|NOW|ROUND|SUM|UCASE)(?=\s*\()/i,keyword:/\b(?:ACTION|ADD|AFTER|ALGORITHM|ALL|ALTER|ANALYZE|ANY|APPLY|AS|ASC|AUTHORIZATION|AUTO_INCREMENT|BACKUP|BDB|BEGIN|BERKELEYDB|BIGINT|BINARY|BIT|BLOB|BOOL|BOOLEAN|BREAK|BROWSE|BTREE|BULK|BY|CALL|CASCADED?|CASE|CHAIN|CHAR(?:ACTER|SET)?|CHECK(?:POINT)?|CLOSE|CLUSTERED|COALESCE|COLLATE|COLUMNS?|COMMENT|COMMIT(?:TED)?|COMPUTE|CONNECT|CONSISTENT|CONSTRAINT|CONTAINS(?:TABLE)?|CONTINUE|CONVERT|CREATE|CROSS|CURRENT(?:_DATE|_TIME|_TIMESTAMP|_USER)?|CURSOR|CYCLE|DATA(?:BASES?)?|DATE(?:TIME)?|DAY|DBCC|DEALLOCATE|DEC|DECIMAL|DECLARE|DEFAULT|DEFINER|DELAYED|DELETE|DELIMITERS?|DENY|DESC|DESCRIBE|DETERMINISTIC|DISABLE|DISCARD|DISK|DISTINCT|DISTINCTROW|DISTRIBUTED|DO|DOUBLE|DROP|DUMMY|DUMP(?:FILE)?|DUPLICATE|ELSE(?:IF)?|ENABLE|ENCLOSED|END|ENGINE|ENUM|ERRLVL|ERRORS|ESCAPED?|EXCEPT|EXEC(?:UTE)?|EXISTS|EXIT|EXPLAIN|EXTENDED|FETCH|FIELDS|FILE|FILLFACTOR|FIRST|FIXED|FLOAT|FOLLOWING|FOR(?: EACH ROW)?|FORCE|FOREIGN|FREETEXT(?:TABLE)?|FROM|FULL|FUNCTION|GEOMETRY(?:COLLECTION)?|GLOBAL|GOTO|GRANT|GROUP|HANDLER|HASH|HAVING|HOLDLOCK|HOUR|IDENTITY(?:COL|_INSERT)?|IF|IGNORE|IMPORT|INDEX|INFILE|INNER|INNODB|INOUT|INSERT|INT|INTEGER|INTERSECT|INTERVAL|INTO|INVOKER|ISOLATION|ITERATE|JOIN|KEYS?|KILL|LANGUAGE|LAST|LEAVE|LEFT|LEVEL|LIMIT|LINENO|LINES|LINESTRING|LOAD|LOCAL|LOCK|LONG(?:BLOB|TEXT)|LOOP|MATCH(?:ED)?|MEDIUM(?:BLOB|INT|TEXT)|MERGE|MIDDLEINT|MINUTE|MODE|MODIFIES|MODIFY|MONTH|MULTI(?:LINESTRING|POINT|POLYGON)|NATIONAL|NATURAL|NCHAR|NEXT|NO|NONCLUSTERED|NULLIF|NUMERIC|OFF?|OFFSETS?|ON|OPEN(?:DATASOURCE|QUERY|ROWSET)?|OPTIMIZE|OPTION(?:ALLY)?|ORDER|OUT(?:ER|FILE)?|OVER|PARTIAL|PARTITION|PERCENT|PIVOT|PLAN|POINT|POLYGON|PRECEDING|PRECISION|PREPARE|PREV|PRIMARY|PRINT|PRIVILEGES|PROC(?:EDURE)?|PUBLIC|PURGE|QUICK|RAISERROR|READS?|REAL|RECONFIGURE|REFERENCES|RELEASE|RENAME|REPEAT(?:ABLE)?|REPLACE|REPLICATION|REQUIRE|RESIGNAL|RESTORE|RESTRICT|RETURN(?:ING|S)?|REVOKE|RIGHT|ROLLBACK|ROUTINE|ROW(?:COUNT|GUIDCOL|S)?|RTREE|RULE|SAVE(?:POINT)?|SCHEMA|SECOND|SELECT|SERIAL(?:IZABLE)?|SESSION(?:_USER)?|SET(?:USER)?|SHARE|SHOW|SHUTDOWN|SIMPLE|SMALLINT|SNAPSHOT|SOME|SONAME|SQL|START(?:ING)?|STATISTICS|STATUS|STRIPED|SYSTEM_USER|TABLES?|TABLESPACE|TEMP(?:ORARY|TABLE)?|TERMINATED|TEXT(?:SIZE)?|THEN|TIME(?:STAMP)?|TINY(?:BLOB|INT|TEXT)|TOP?|TRAN(?:SACTIONS?)?|TRIGGER|TRUNCATE|TSEQUAL|TYPES?|UNBOUNDED|UNCOMMITTED|UNDEFINED|UNION|UNIQUE|UNLOCK|UNPIVOT|UNSIGNED|UPDATE(?:TEXT)?|USAGE|USE|USER|USING|VALUES?|VAR(?:BINARY|CHAR|CHARACTER|YING)|VIEW|WAITFOR|WARNINGS|WHEN|WHERE|WHILE|WITH(?: ROLLUP|IN)?|WORK|WRITE(?:TEXT)?|YEAR)\b/i,boolean:/\b(?:FALSE|NULL|TRUE)\b/i,number:/\b0x[\da-f]+\b|\b\d+(?:\.\d*)?|\B\.\d+\b/i,operator:/[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|\b(?:AND|BETWEEN|DIV|ILIKE|IN|IS|LIKE|NOT|OR|REGEXP|RLIKE|SOUNDS LIKE|XOR)\b/i,punctuation:/[;[\]()`,.]/};function pr(i){let e,t,l,s,r=pi.highlight(i[0],rs)+"",n;return{c(){e=X("pre"),t=Ze("  "),l=X("code"),s=new Vs(!1),n=Ze(`
`),this.h()},l(a){e=V(a,"PRE",{class:!0});var o=se(e);t=Qe(o,"  "),l=V(o,"CODE",{class:!0});var f=se(l);s=Ys(f,!1),f.forEach(c),n=Qe(o,`
`),o.forEach(c),this.h()},h(){s.a=null,T(l,"class","language-sql svelte-1v2cb81"),T(e,"class","text-xs max-h-56 overflow-auto pretty-scrollbar")},m(a,o){L(a,e,o),J(e,t),J(e,l),s.m(r,l),J(e,n)},p(a,[o]){o&1&&r!==(r=pi.highlight(a[0],rs)+"")&&s.p(r)},i:ce,o:ce,d(a){a&&c(e)}}}function Gr(i,e,t){let{code:l=""}=e;return i.$$set=s=>{"code"in s&&t(0,l=s.code)},[l]}class Hs extends ht{constructor(e){super(),_t(this,e,Gr,pr,dt,{code:0})}}function Wr(i){let e,t="Compiled",l,s,r="Written",n,a;return{c(){e=X("button"),e.textContent=t,l=Z(),s=X("button"),s.textContent=r,this.h()},l(o){e=V(o,"BUTTON",{class:!0,"data-svelte-h":!0}),gt(e)!=="svelte-1vzm9jy"&&(e.textContent=t),l=Q(o),s=V(o,"BUTTON",{class:!0,"data-svelte-h":!0}),gt(s)!=="svelte-5roa31"&&(s.textContent=r),this.h()},h(){T(e,"class","off svelte-1mcdez6"),T(s,"class","on svelte-1mcdez6")},m(o,f){L(o,e,f),L(o,l,f),L(o,s,f),n||(a=yt(e,"click",i[1]),n=!0)},p:ce,d(o){o&&(c(e),c(l),c(s)),n=!1,a()}}}function jr(i){let e,t="Compiled",l,s,r="Written",n,a;return{c(){e=X("button"),e.textContent=t,l=Z(),s=X("button"),s.textContent=r,this.h()},l(o){e=V(o,"BUTTON",{class:!0,"data-svelte-h":!0}),gt(e)!=="svelte-1ofx42v"&&(e.textContent=t),l=Q(o),s=V(o,"BUTTON",{class:!0,"data-svelte-h":!0}),gt(s)!=="svelte-v36xno"&&(s.textContent=r),this.h()},h(){T(e,"class","on svelte-1mcdez6"),T(s,"class","off svelte-1mcdez6")},m(o,f){L(o,e,f),L(o,l,f),L(o,s,f),n||(a=yt(s,"click",i[1]),n=!0)},p:ce,d(o){o&&(c(e),c(l),c(s)),n=!1,a()}}}function Yr(i){let e,t,l;function s(a,o){return a[0]?jr:Wr}let r=s(i),n=r(i);return{c(){e=X("div"),n.c(),this.h()},l(a){e=V(a,"DIV",{class:!0});var o=se(e);n.l(o),o.forEach(c),this.h()},h(){T(e,"class","toggle svelte-1mcdez6")},m(a,o){L(a,e,o),n.m(e,null),l=!0},p(a,[o]){r===(r=s(a))&&n?n.p(a,o):(n.d(1),n=r(a),n&&(n.c(),n.m(e,null)))},i(a){l||(a&&Xt(()=>{l&&(t||(t=Pt(e,qt,{},!0)),t.run(1))}),l=!0)},o(a){a&&(t||(t=Pt(e,qt,{},!1)),t.run(0)),l=!1},d(a){a&&c(e),n.d(),a&&t&&t.end()}}}function Vr(i,e,t){let{showCompiled:l}=e;const s=function(){t(0,l=!l)};return i.$$set=r=>{"showCompiled"in r&&t(0,l=r.showCompiled)},[l,s]}class Xr extends ht{constructor(e){super(),_t(this,e,Vr,Yr,dt,{showCompiled:0})}}function ns(i){let e,t,l,s,r,n,a,o,f,h,_,g,S,k,d,A,I;s=new Us({props:{toggled:i[10]}});let z=i[10]&&i[4]&&os(i),F=i[10]&&as(i);const K=[$r,xr,Jr,Zr],j=[];function p(D,P){return D[6]?0:D[8]?1:D[2].loading?2:3}_=p(i),g=j[_]=K[_](i);let H=i[8]>0&&!i[6]&&i[9]&&us(i);return{c(){e=X("div"),t=X("div"),l=X("button"),fe(s.$$.fragment),r=Z(),n=Ze(i[0]),a=Z(),z&&z.c(),o=Z(),F&&F.c(),f=Z(),h=X("button"),g.c(),S=Z(),H&&H.c(),this.h()},l(D){e=V(D,"DIV",{class:!0});var P=se(e);t=V(P,"DIV",{class:!0});var m=se(t);l=V(m,"BUTTON",{type:!0,"aria-label":!0,class:!0});var W=se(l);ue(s.$$.fragment,W),r=Q(W),n=Qe(W,i[0]),W.forEach(c),a=Q(m),z&&z.l(m),o=Q(m),F&&F.l(m),m.forEach(c),f=Q(P),h=V(P,"BUTTON",{type:!0,"aria-label":!0,class:!0});var N=se(h);g.l(N),N.forEach(c),S=Q(P),H&&H.l(P),P.forEach(c),this.h()},h(){T(l,"type","button"),T(l,"aria-label","show-sql"),T(l,"class","title svelte-1p12lev"),T(t,"class","container-a svelte-1p12lev"),T(h,"type","button"),T(h,"aria-label","view-query"),T(h,"class",bi("status-bar")+" svelte-1p12lev"),Ft(h,"error",i[6]),Ft(h,"success",!i[6]),Ft(h,"open",i[9]),Ft(h,"closed",!i[9]),T(e,"class","scrollbox svelte-1p12lev")},m(D,P){L(D,e,P),J(e,t),J(t,l),ae(s,l,null),J(l,r),J(l,n),J(t,a),z&&z.m(t,null),J(t,o),F&&F.m(t,null),J(e,f),J(e,h),j[_].m(h,null),J(e,S),H&&H.m(e,null),d=!0,A||(I=[yt(l,"click",i[15]),yt(h,"click",i[16])],A=!0)},p(D,P){const m={};P&1024&&(m.toggled=D[10]),s.$set(m),(!d||P&1)&&ot(n,D[0]),D[10]&&D[4]?z?(z.p(D,P),P&1040&&C(z,1)):(z=os(D),z.c(),C(z,1),z.m(t,o)):z&&(lt(),R(z,1,1,()=>{z=null}),it()),D[10]?F?(F.p(D,P),P&1024&&C(F,1)):(F=as(D),F.c(),C(F,1),F.m(t,null)):F&&(lt(),R(F,1,1,()=>{F=null}),it());let W=_;_=p(D),_===W?j[_].p(D,P):(lt(),R(j[W],1,1,()=>{j[W]=null}),it(),g=j[_],g?g.p(D,P):(g=j[_]=K[_](D),g.c()),C(g,1),g.m(h,null)),(!d||P&64)&&Ft(h,"error",D[6]),(!d||P&64)&&Ft(h,"success",!D[6]),(!d||P&512)&&Ft(h,"open",D[9]),(!d||P&512)&&Ft(h,"closed",!D[9]),D[8]>0&&!D[6]&&D[9]?H?(H.p(D,P),P&832&&C(H,1)):(H=us(D),H.c(),C(H,1),H.m(e,null)):H&&(lt(),R(H,1,1,()=>{H=null}),it())},i(D){d||(C(s.$$.fragment,D),C(z),C(F),C(g),C(H),D&&Xt(()=>{d&&(k||(k=Pt(e,qt,{},!0)),k.run(1))}),d=!0)},o(D){R(s.$$.fragment,D),R(z),R(F),R(g),R(H),D&&(k||(k=Pt(e,qt,{},!1)),k.run(0)),d=!1},d(D){D&&c(e),oe(s),z&&z.d(),F&&F.d(),j[_].d(),H&&H.d(),D&&k&&k.end(),A=!1,Ml(I)}}}function os(i){let e,t,l;function s(n){i[20](n)}let r={};return i[5]!==void 0&&(r.showCompiled=i[5]),e=new Xr({props:r}),Xs.push(()=>er(e,"showCompiled",s)),{c(){fe(e.$$.fragment)},l(n){ue(e.$$.fragment,n)},m(n,a){ae(e,n,a),l=!0},p(n,a){const o={};!t&&a&32&&(t=!0,o.showCompiled=n[5],Ks(()=>t=!1)),e.$set(o)},i(n){l||(C(e.$$.fragment,n),l=!0)},o(n){R(e.$$.fragment,n),l=!1},d(n){oe(e,n)}}}function as(i){let e,t,l,s,r;const n=[Qr,Kr],a=[];function o(f,h){return f[5]?0:1}return t=o(i),l=a[t]=n[t](i),{c(){e=X("div"),l.c(),this.h()},l(f){e=V(f,"DIV",{class:!0});var h=se(e);l.l(h),h.forEach(c),this.h()},h(){T(e,"class","code-container svelte-1p12lev")},m(f,h){L(f,e,h),a[t].m(e,null),r=!0},p(f,h){let _=t;t=o(f),t===_?a[t].p(f,h):(lt(),R(a[_],1,1,()=>{a[_]=null}),it(),l=a[t],l?l.p(f,h):(l=a[t]=n[t](f),l.c()),C(l,1),l.m(e,null))},i(f){r||(C(l),f&&Xt(()=>{r&&(s||(s=Pt(e,qt,{},!0)),s.run(1))}),r=!0)},o(f){R(l),f&&(s||(s=Pt(e,qt,{},!1)),s.run(0)),r=!1},d(f){f&&c(e),a[t].d(),f&&s&&s.end()}}}function Kr(i){let e,t;return e=new Hs({props:{code:i[3]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s&8&&(r.code=l[3]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Qr(i){let e,t;return e=new Hs({props:{code:i[1].originalText}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s&2&&(r.code=l[1].originalText),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Zr(i){let e;return{c(){e=Ze("ran successfully but no data was returned")},l(t){e=Qe(t,"ran successfully but no data was returned")},m(t,l){L(t,e,l)},p:ce,i:ce,o:ce,d(t){t&&c(e)}}}function Jr(i){let e;return{c(){e=Ze("loading...")},l(t){e=Qe(t,"loading...")},m(t,l){L(t,e,l)},p:ce,i:ce,o:ce,d(t){t&&c(e)}}}function xr(i){let e,t,l=i[8].toLocaleString()+"",s,r,n=i[8]>1?"records":"record",a,o,f=i[7].toLocaleString()+"",h,_,g=i[7]>1?"properties":"property",S,k;return e=new Us({props:{toggled:i[9],color:i[12].colors.info}}),{c(){fe(e.$$.fragment),t=Z(),s=Ze(l),r=Z(),a=Ze(n),o=Ze(" with "),h=Ze(f),_=Z(),S=Ze(g)},l(d){ue(e.$$.fragment,d),t=Q(d),s=Qe(d,l),r=Q(d),a=Qe(d,n),o=Qe(d," with "),h=Qe(d,f),_=Q(d),S=Qe(d,g)},m(d,A){ae(e,d,A),L(d,t,A),L(d,s,A),L(d,r,A),L(d,a,A),L(d,o,A),L(d,h,A),L(d,_,A),L(d,S,A),k=!0},p(d,A){const I={};A&512&&(I.toggled=d[9]),A&4096&&(I.color=d[12].colors.info),e.$set(I),(!k||A&256)&&l!==(l=d[8].toLocaleString()+"")&&ot(s,l),(!k||A&256)&&n!==(n=d[8]>1?"records":"record")&&ot(a,n),(!k||A&128)&&f!==(f=d[7].toLocaleString()+"")&&ot(h,f),(!k||A&128)&&g!==(g=d[7]>1?"properties":"property")&&ot(S,g)},i(d){k||(C(e.$$.fragment,d),k=!0)},o(d){R(e.$$.fragment,d),k=!1},d(d){d&&(c(t),c(s),c(r),c(a),c(o),c(h),c(_),c(S)),oe(e,d)}}}function $r(i){let e=i[6].message+"",t;return{c(){t=Ze(e)},l(l){t=Qe(l,e)},m(l,s){L(l,t,s)},p(l,s){s&64&&e!==(e=l[6].message+"")&&ot(t,e)},i:ce,o:ce,d(l){l&&c(t)}}}function us(i){let e,t;return e=new Hr({props:{data:i[1],queryID:i[0]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s&2&&(r.data=l[1]),s&1&&(r.queryID=l[0]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function en(i){let e,t,l,s=i[11]&&ns(i);return{c(){e=X("div"),s&&s.c(),this.h()},l(r){e=V(r,"DIV",{class:!0});var n=se(e);s&&s.l(n),n.forEach(c),this.h()},h(){T(e,"class","over-container svelte-1p12lev")},m(r,n){L(r,e,n),s&&s.m(e,null),l=!0},p(r,[n]){r[11]?s?(s.p(r,n),n&2048&&C(s,1)):(s=ns(r),s.c(),C(s,1),s.m(e,null)):s&&(lt(),R(s,1,1,()=>{s=null}),it())},i(r){l||(C(s),r&&(t||Xt(()=>{t=Ai(e,Ms,{}),t.start()})),l=!0)},o(r){R(s),l=!1},d(r){r&&c(e),s&&s.d()}}}function tn(i,e,t){let l,s,r,n,a=ce,o=()=>(a(),a=kt(d,m=>t(2,n=m)),d),f,h,_,g,S;St(i,Bs,m=>t(19,_=m)),St(i,lr,m=>t(11,g=m)),i.$$.on_destroy.push(()=>a());let{queryID:k}=e,{queryResult:d}=e;o();let A=Gi("showSQL_".concat(k),!1);St(i,A,m=>t(10,h=m));let I=Gi(`showResults_${k}`);St(i,I,m=>t(9,f=m));const z=function(){gi(A,h=!h,h)},F=function(){!H&&n.length>0&&gi(I,f=!f,f)};let K,j,p=!0,H;const{theme:D}=Et();St(i,D,m=>t(12,S=m));function P(m){p=m,t(5,p)}return i.$$set=m=>{"queryID"in m&&t(0,k=m.queryID),"queryResult"in m&&o(t(1,d=m.queryResult))},i.$$.update=()=>{if(i.$$.dirty&524288&&t(18,l=_.data.evidencemeta.queries),i.$$.dirty&4&&(n?t(6,H=n.error):t(6,H=new Error("queryResult is undefined"))),i.$$.dirty&4&&t(8,s=(n==null?void 0:n.length)??0),i.$$.dirty&4&&t(7,r=n.columns.length??(n==null?void 0:n._evidenceColumnTypes.length)??0),i.$$.dirty&262145){let m=l==null?void 0:l.find(W=>W.id===k);m&&(t(3,K=m.inputQueryString),t(4,j=m.compiled&&m.compileError===void 0))}},[k,d,n,K,j,p,H,r,s,f,h,g,S,A,I,z,F,D,l,_,P]}class Lt extends ht{constructor(e){super(),_t(this,e,tn,en,dt,{queryID:0,queryResult:1})}}const hl=Symbol.for("__evidence-chart-window-debug__"),ln=(i,e)=>{window[hl]||(window[hl]={}),window[hl][i]=e},sn=i=>{window[hl]||(window[hl]={}),delete window[hl][i]},ul=500,rn=(i,e)=>{var k;const t=["iPad Simulator","iPhone Simulator","iPod Simulator","iPad","iPhone","iPod"].includes(navigator.platform)&&i.clientWidth*3*i.clientHeight*3>16777215;Ol("light",Oi),Ol("dark",Rs);let l;const s=()=>{l=Li(i,e.theme,{renderer:t?"svg":e.renderer??"canvas"})};s(),ln(l.id,l),e.connectGroup&&(l.group=e.connectGroup,ir(e.connectGroup));const r=()=>{if(e.seriesColors){const d=l.getOption();if(!d)return;const A={...d};for(const I of Object.keys(e.seriesColors)){const z=d.series.findIndex(F=>F.name===I);z!==-1&&(A.series[z]={...A.series[z],itemStyle:{...A.series[z].itemStyle,color:e.seriesColors[I]}})}l.setOption(A)}},n=()=>{e.echartsOptions&&l.setOption({...e.echartsOptions})},a=()=>{let d=[];if(e.seriesOptions){const A=e.config.series.reduce((I,{evidenceSeriesType:z},F)=>((z==="reference_line"||z==="reference_area"||z==="reference_point")&&I.push(F),I),[]);for(let I=0;I<e.config.series.length;I++)A.includes(I)?d.push({}):d.push({...e.seriesOptions});l.setOption({series:d})}};l.setOption({...e.config,animationDuration:ul,animationDurationUpdate:ul}),r(),n(),a();const o=e.dispatch;l.on("click",function(d){o("click",d)});const f=i.parentElement,h=sr(()=>{l.resize({animation:{duration:ul}}),g()},100);let _;window.ResizeObserver&&f?(_=new ResizeObserver(h),_.observe(f)):window.addEventListener("resize",h);const g=()=>{if(e.showAllXAxisLabels){const d=l.getOption();if(!d)return;const A=new Set(d.series.flatMap(F=>{var K;return(K=F.data)==null?void 0:K.map(j=>j[0])})),I=4/5,z=(i==null?void 0:i.clientWidth)??0;if(!e.swapXY){const F={xAxis:{axisLabel:{interval:0,overflow:e.xAxisLabelOverflow,width:z*I/A.size}}};l.setOption(F)}}},S=d=>{d.theme!==e.theme&&(l.dispose(),e=d,s()),e=d,l.setOption({...e.config,animationDuration:ul,animationDurationUpdate:ul},!0),r(),n(),a(),l.resize({animation:{duration:ul}}),g()};return h(),window[k=Symbol.for("chart renders")]??(window[k]=0),window[Symbol.for("chart renders")]++,{update(d){window[Symbol.for("chart renders")]++,S(d)},destroy(){_?_.unobserve(f):window.removeEventListener("resize",h),l.dispose(),sn(l.id)}}},nn=(i,e)=>{Ol("light",Oi),Ol("dark",Rs),console.log("echartsCanvasDownloadAction",e.theme);const t=Li(i,e.theme,{renderer:"canvas"});e.config.animation=!1,t.setOption(e.config);const l=()=>{if(e.seriesColors){const f=t.getOption();if(!f)return;const h={...f};for(const _ of Object.keys(e.seriesColors)){const g=f.series.findIndex(S=>S.name===_);g!==-1&&(h.series[g]={...h.series[g],itemStyle:{...h.series[g].itemStyle,color:e.seriesColors[_]}})}t.setOption(h)}},s=()=>{e.echartsOptions&&t.setOption({...e.echartsOptions})},r=()=>{let f=[];if(e.seriesOptions){const h=e.config.series.reduce((_,{evidenceSeriesType:g},S)=>((g==="reference_line"||g==="reference_area"||g==="reference_point")&&_.push(S),_),[]);for(let _=0;_<e.config.series.length;_++)h.includes(_)?f.push({}):f.push({...e.seriesOptions});t.setOption({series:f})}};s(),l(),r();let n=t.getConnectedDataURL({type:"png",pixelRatio:3,backgroundColor:e.backgroundColor,excludeComponents:["toolbox"]});const a=new Date,o=new Date(a.getTime()-a.getTimezoneOffset()*6e4).toISOString().slice(0,19).replaceAll(":","-");return rr(n,(e.evidenceChartTitle??e.queryID??"evidence-chart")+`_${o}.png`),t.dispose(),{destroy(){t.dispose()}}},Il=(i,e)=>{Ol("evidence-light",Oi);const{config:t,ratio:l,echartsOptions:s,seriesOptions:r,seriesColors:n,isMap:a,extraHeight:o,width:f}=e;let h={renderer:"canvas"};a&&(h.height=f*.5+o,i&&i.parentNode&&(i.style.height=h.height+"px",i.parentNode.style.height=h.height+"px"));const _=Li(i,"evidence-light",h);t.animation=!1,_.setOption(t),s&&_.setOption(s);const g=()=>{if(n){const A=_.getOption();if(!A)return;const I={...A};for(const z of Object.keys(n)){const F=A.series.findIndex(K=>K.name===z);F!==-1&&(I.series[F]={...I.series[F],itemStyle:{...I.series[F].itemStyle,color:n[z]}})}_.setOption(I)}},S=()=>{s&&_.setOption({...s})},k=()=>{let A=[];if(r){const I=t.series.reduce((z,{evidenceSeriesType:F},K)=>((F==="reference_line"||F==="reference_area"||F==="reference_point")&&z.push(K),z),[]);for(let z=0;z<t.series.length;z++)I.includes(z)?A.push({}):A.push({...r});_.setOption({series:A})}};S(),g(),k();let d=_.getConnectedDataURL({type:"jpeg",pixelRatio:l,backgroundColor:"#fff",excludeComponents:["toolbox"]});i.innerHTML=`<img src=${d} width="100%" style="
        position: absolute; 
        top: 0;
        user-select: all;
        -webkit-user-select: all;
        -moz-user-select: all;
        -ms-user-select: all;
    " />`,e.config.animation=!0};function on(i){let e;function t(r,n){return r[9]?fn:un}let l=t(i),s=l(i);return{c(){s.c(),e=ut()},l(r){s.l(r),e=ut()},m(r,n){s.m(r,n),L(r,e,n)},p(r,n){l===(l=t(r))&&s?s.p(r,n):(s.d(1),s=l(r),s&&(s.c(),s.m(e.parentNode,e)))},d(r){r&&c(e),s.d(r)}}}function an(i){let e,t,l,s;return{c(){e=X("div"),this.h()},l(r){e=V(r,"DIV",{class:!0,style:!0}),se(e).forEach(c),this.h()},h(){T(e,"class","chart"),B(e,"height",i[1]),B(e,"width",i[2]),B(e,"margin-left","0"),B(e,"margin-top","15px"),B(e,"margin-bottom","10px"),B(e,"overflow","visible"),B(e,"break-inside","avoid")},m(r,n){L(r,e,n),l||(s=Kt(t=Il.call(null,e,{config:i[0],ratio:2,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13]})),l=!0)},p(r,n){n&2&&B(e,"height",r[1]),n&4&&B(e,"width",r[2]),t&&Qt(t.update)&&n&8289&&t.update.call(null,{config:r[0],ratio:2,echartsOptions:r[5],seriesOptions:r[6],seriesColors:r[13]})},d(r){r&&c(e),l=!1,s()}}}function un(i){let e,t,l,s,r,n,a;return{c(){e=X("div"),l=Z(),s=X("div"),this.h()},l(o){e=V(o,"DIV",{class:!0,style:!0}),se(e).forEach(c),l=Q(o),s=V(o,"DIV",{class:!0,style:!0}),se(s).forEach(c),this.h()},h(){T(e,"class","chart md:hidden"),B(e,"height",i[1]),B(e,"width","650px"),B(e,"margin-left","0"),B(e,"margin-top","15px"),B(e,"margin-bottom","10px"),B(e,"overflow","visible"),B(e,"break-inside","avoid"),T(s,"class","chart hidden md:block"),B(s,"height",i[1]),B(s,"width","841px"),B(s,"margin-left","0"),B(s,"margin-top","15px"),B(s,"margin-bottom","10px"),B(s,"overflow","visible"),B(s,"break-inside","avoid")},m(o,f){L(o,e,f),L(o,l,f),L(o,s,f),n||(a=[Kt(t=Il.call(null,e,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:650})),Kt(r=Il.call(null,s,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:841}))],n=!0)},p(o,f){f&2&&B(e,"height",o[1]),t&&Qt(t.update)&&f&8673&&t.update.call(null,{config:o[0],ratio:4,echartsOptions:o[5],seriesOptions:o[6],seriesColors:o[13],isMap:o[7],extraHeight:o[8],width:650}),f&2&&B(s,"height",o[1]),r&&Qt(r.update)&&f&8673&&r.update.call(null,{config:o[0],ratio:4,echartsOptions:o[5],seriesOptions:o[6],seriesColors:o[13],isMap:o[7],extraHeight:o[8],width:841})},d(o){o&&(c(e),c(l),c(s)),n=!1,Ml(a)}}}function fn(i){let e,t,l,s,r,n,a;return{c(){e=X("div"),l=Z(),s=X("div"),this.h()},l(o){e=V(o,"DIV",{class:!0,style:!0}),se(e).forEach(c),l=Q(o),s=V(o,"DIV",{class:!0,style:!0}),se(s).forEach(c),this.h()},h(){T(e,"class","chart md:hidden"),B(e,"height",i[1]),B(e,"width",i[11]+"px"),B(e,"margin-left","0"),B(e,"margin-top","15px"),B(e,"margin-bottom","10px"),B(e,"overflow","visible"),B(e,"break-inside","avoid"),T(s,"class","chart hidden md:block"),B(s,"height",i[1]),B(s,"width",i[10]+"px"),B(s,"margin-left","0"),B(s,"margin-top","15px"),B(s,"margin-bottom","10px"),B(s,"overflow","visible"),B(s,"break-inside","avoid")},m(o,f){L(o,e,f),L(o,l,f),L(o,s,f),n||(a=[Kt(t=Il.call(null,e,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:i[11]})),Kt(r=Il.call(null,s,{config:i[0],ratio:4,echartsOptions:i[5],seriesOptions:i[6],seriesColors:i[13],isMap:i[7],extraHeight:i[8],width:i[10]}))],n=!0)},p(o,f){f&2&&B(e,"height",o[1]),f&2048&&B(e,"width",o[11]+"px"),t&&Qt(t.update)&&f&10721&&t.update.call(null,{config:o[0],ratio:4,echartsOptions:o[5],seriesOptions:o[6],seriesColors:o[13],isMap:o[7],extraHeight:o[8],width:o[11]}),f&2&&B(s,"height",o[1]),f&1024&&B(s,"width",o[10]+"px"),r&&Qt(r.update)&&f&9697&&r.update.call(null,{config:o[0],ratio:4,echartsOptions:o[5],seriesOptions:o[6],seriesColors:o[13],isMap:o[7],extraHeight:o[8],width:o[10]})},d(o){o&&(c(e),c(l),c(s)),n=!1,Ml(a)}}}function dn(i){let e;function t(r,n){if(r[3])return an;if(r[4])return on}let l=t(i),s=l&&l(i);return{c(){s&&s.c(),e=ut()},l(r){s&&s.l(r),e=ut()},m(r,n){s&&s.m(r,n),L(r,e,n)},p(r,[n]){l===(l=t(r))&&s?s.p(r,n):(s&&s.d(1),s=l&&l(r),s&&(s.c(),s.m(e.parentNode,e)))},i:ce,o:ce,d(r){r&&c(e),s&&s.d(r)}}}function hn(i,e,t){let l,s,r,n,a,o,f=ce,h=()=>(f(),f=kt(l,m=>t(13,o=m)),l);i.$$.on_destroy.push(()=>f());const{resolveColorsObject:_}=Et();let{config:g=void 0}=e,{height:S="291px"}=e,{width:k="100%"}=e,{copying:d=!1}=e,{printing:A=!1}=e,{echartsOptions:I=void 0}=e,{seriesOptions:z=void 0}=e,{seriesColors:F=void 0}=e,{isMap:K=!1}=e,{extraHeight:j=void 0}=e,p=!1,H,D;const P=El("gridConfig");return P&&(p=!0,{cols:H,gapWidth:D}=P),i.$$set=m=>{"config"in m&&t(0,g=m.config),"height"in m&&t(1,S=m.height),"width"in m&&t(2,k=m.width),"copying"in m&&t(3,d=m.copying),"printing"in m&&t(4,A=m.printing),"echartsOptions"in m&&t(5,I=m.echartsOptions),"seriesOptions"in m&&t(6,z=m.seriesOptions),"seriesColors"in m&&t(14,F=m.seriesColors),"isMap"in m&&t(7,K=m.isMap),"extraHeight"in m&&t(8,j=m.extraHeight)},i.$$.update=()=>{i.$$.dirty&16384&&h(t(12,l=_(F))),i.$$.dirty&32768&&t(18,s=Math.min(Number(H),2)),i.$$.dirty&327680&&t(11,r=(650-Number(D)*(s-1))/s),i.$$.dirty&32768&&t(17,n=Math.min(Number(H),3)),i.$$.dirty&196608&&t(10,a=(841-Number(D)*(n-1))/n)},[g,S,k,d,A,I,z,K,j,p,a,r,l,o,F,H,D,n,s]}class _n extends ht{constructor(e){super(),_t(this,e,hn,dn,dt,{config:0,height:1,width:2,copying:3,printing:4,echartsOptions:5,seriesOptions:6,seriesColors:14,isMap:7,extraHeight:8})}}function cn(i){let e,t,l="Loading...",s,r,n;return{c(){e=X("div"),t=X("span"),t.textContent=l,s=Z(),r=X("div"),this.h()},l(a){e=V(a,"DIV",{role:!0,class:!0});var o=se(e);t=V(o,"SPAN",{class:!0,"data-svelte-h":!0}),gt(t)!=="svelte-1wtojot"&&(t.textContent=l),s=Q(o),r=V(o,"DIV",{class:!0,style:!0}),se(r).forEach(c),o.forEach(c),this.h()},h(){T(t,"class","sr-only"),T(r,"class","bg-base-100 rounded-md max-w-[100%]"),B(r,"height",i[0]),B(r,"margin-top","15px"),B(r,"margin-bottom","31px"),T(e,"role","status"),T(e,"class","animate-pulse")},m(a,o){L(a,e,o),J(e,t),J(e,s),J(e,r)},p(a,[o]){o&1&&B(r,"height",a[0])},i(a){a&&(n||Xt(()=>{n=Ai(e,nr,{}),n.start()}))},o:ce,d(a){a&&c(e)}}}function mn(i,e,t){let{height:l="231px"}=e;return i.$$set=s=>{"height"in s&&t(0,l=s.height)},[l]}class yn extends ht{constructor(e){super(),_t(this,e,mn,cn,dt,{height:0})}}function fs(i){let e,t,l,s;const r=[gn,bn],n=[];function a(o,f){return 1}return e=a(),t=n[e]=r[e](i),{c(){t.c(),l=ut()},l(o){t.l(o),l=ut()},m(o,f){n[e].m(o,f),L(o,l,f),s=!0},p(o,f){t.p(o,f)},i(o){s||(C(t),s=!0)},o(o){R(t),s=!1},d(o){o&&c(l),n[e].d(o)}}}function bn(i){let e,t,l,s;return{c(){e=X("div"),this.h()},l(r){e=V(r,"DIV",{class:!0,style:!0}),se(e).forEach(c),this.h()},h(){T(e,"class","chart svelte-19r8f8"),B(e,"height",i[3]),B(e,"width",i[4]),B(e,"overflow","visible"),B(e,"display",i[15]?"none":"inherit")},m(r,n){L(r,e,n),l||(s=Kt(t=rn.call(null,e,{config:i[0],...i[25],echartsOptions:i[9],seriesOptions:i[10],dispatch:i[24],renderer:i[6],connectGroup:i[12],xAxisLabelOverflow:i[13],seriesColors:i[19],theme:i[20]})),l=!0)},p(r,n){n[0]&8&&B(e,"height",r[3]),n[0]&16&&B(e,"width",r[4]),n[0]&32768&&B(e,"display",r[15]?"none":"inherit"),t&&Qt(t.update)&&n[0]&35141185&&t.update.call(null,{config:r[0],...r[25],echartsOptions:r[9],seriesOptions:r[10],dispatch:r[24],renderer:r[6],connectGroup:r[12],xAxisLabelOverflow:r[13],seriesColors:r[19],theme:r[20]})},i:ce,o:ce,d(r){r&&c(e),l=!1,s()}}}function gn(i){let e,t;return e=new yn({props:{height:i[3]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&8&&(r.height=l[3]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function ds(i){let e,t,l,s=i[8]&&hs(i),r=i[5]&&i[7]&&_s(i);return{c(){e=X("div"),s&&s.c(),t=Z(),r&&r.c(),this.h()},l(n){e=V(n,"DIV",{class:!0});var a=se(e);s&&s.l(a),t=Q(a),r&&r.l(a),a.forEach(c),this.h()},h(){T(e,"class","chart-footer svelte-19r8f8")},m(n,a){L(n,e,a),s&&s.m(e,null),J(e,t),r&&r.m(e,null),l=!0},p(n,a){n[8]?s?(s.p(n,a),a[0]&256&&C(s,1)):(s=hs(n),s.c(),C(s,1),s.m(e,t)):s&&(lt(),R(s,1,1,()=>{s=null}),it()),n[5]&&n[7]?r?(r.p(n,a),a[0]&160&&C(r,1)):(r=_s(n),r.c(),C(r,1),r.m(e,null)):r&&(lt(),R(r,1,1,()=>{r=null}),it())},i(n){l||(C(s),C(r),l=!0)},o(n){R(s),R(r),l=!1},d(n){n&&c(e),s&&s.d(),r&&r.d()}}}function hs(i){let e,t;return e=new Ei({props:{text:"Save Image",class:"download-button",downloadData:i[32],display:i[17],queryID:i[1],$$slots:{default:[kn]},$$scope:{ctx:i}}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&16384&&(r.downloadData=l[32]),s[0]&131072&&(r.display=l[17]),s[0]&2&&(r.queryID=l[1]),s[1]&32&&(r.$$scope={dirty:s,ctx:l}),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function kn(i){let e,t,l,s;return{c(){e=dl("svg"),t=dl("rect"),l=dl("circle"),s=dl("path"),this.h()},l(r){e=fl(r,"svg",{xmlns:!0,width:!0,height:!0,viewBox:!0,fill:!0,stroke:!0,"stroke-width":!0,"stroke-linecap":!0,"stroke-linejoin":!0});var n=se(e);t=fl(n,"rect",{x:!0,y:!0,width:!0,height:!0,rx:!0}),se(t).forEach(c),l=fl(n,"circle",{cx:!0,cy:!0,r:!0}),se(l).forEach(c),s=fl(n,"path",{d:!0}),se(s).forEach(c),n.forEach(c),this.h()},h(){T(t,"x","3"),T(t,"y","3"),T(t,"width","18"),T(t,"height","18"),T(t,"rx","2"),T(l,"cx","8.5"),T(l,"cy","8.5"),T(l,"r","1.5"),T(s,"d","M20.4 14.5L16 10 4 20"),T(e,"xmlns","http://www.w3.org/2000/svg"),T(e,"width","12"),T(e,"height","12"),T(e,"viewBox","0 0 24 24"),T(e,"fill","none"),T(e,"stroke","#000"),T(e,"stroke-width","2"),T(e,"stroke-linecap","round"),T(e,"stroke-linejoin","round")},m(r,n){L(r,e,n),J(e,t),J(e,l),J(e,s)},p:ce,d(r){r&&c(e)}}}function _s(i){let e,t;return e=new Ei({props:{text:"Download Data",data:i[5],queryID:i[1],class:"download-button",display:i[17]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&32&&(r.data=l[5]),s[0]&2&&(r.queryID=l[1]),s[0]&131072&&(r.display=l[17]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function cs(i){let e,t;return e=new or({props:{source:JSON.stringify(i[0],void 0,3),copyToClipboard:!0,$$slots:{default:[wn]},$$scope:{ctx:i}}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&1&&(r.source=JSON.stringify(l[0],void 0,3)),s[0]&1|s[1]&32&&(r.$$scope={dirty:s,ctx:l}),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function wn(i){let e=JSON.stringify(i[0],void 0,3)+"",t;return{c(){t=Ze(e)},l(l){t=Qe(l,e)},m(l,s){L(l,t,s)},p(l,s){s[0]&1&&e!==(e=JSON.stringify(l[0],void 0,3)+"")&&ot(t,e)},d(l){l&&c(t)}}}function ms(i){let e,t,l,s;return{c(){e=X("div"),this.h()},l(r){e=V(r,"DIV",{class:!0,style:!0}),se(e).forEach(c),this.h()},h(){T(e,"class","chart svelte-19r8f8"),B(e,"display","none"),B(e,"visibility","visible"),B(e,"height",i[3]),B(e,"width","666px"),B(e,"margin-left","0"),B(e,"margin-top","15px"),B(e,"margin-bottom","15px"),B(e,"overflow","visible")},m(r,n){L(r,e,n),l||(s=Kt(t=nn.call(null,e,{config:i[0],...i[25],echartsOptions:i[9],seriesOptions:i[10],seriesColors:i[19],queryID:i[1],evidenceChartTitle:i[2],theme:i[20],backgroundColor:i[21].colors["base-100"]})),l=!0)},p(r,n){n[0]&8&&B(e,"height",r[3]),t&&Qt(t.update)&&n[0]&37225991&&t.update.call(null,{config:r[0],...r[25],echartsOptions:r[9],seriesOptions:r[10],seriesColors:r[19],queryID:r[1],evidenceChartTitle:r[2],theme:r[20],backgroundColor:r[21].colors["base-100"]})},d(r){r&&c(e),l=!1,s()}}}function Sn(i){let e,t,l,s,r,n,a,o,f,h,_=!i[16]&&fs(i);l=new _n({props:{config:i[0],height:i[3],width:i[4],copying:i[15],printing:i[16],echartsOptions:i[9],seriesOptions:i[10],seriesColors:i[18]}});let g=(i[7]||i[8])&&ds(i),S=i[11]&&!i[16]&&cs(i),k=i[14]&&ms(i);return{c(){e=X("div"),_&&_.c(),t=Z(),fe(l.$$.fragment),s=Z(),g&&g.c(),r=Z(),S&&S.c(),n=Z(),k&&k.c(),a=ut(),this.h()},l(d){e=V(d,"DIV",{role:!0,class:!0});var A=se(e);_&&_.l(A),t=Q(A),ue(l.$$.fragment,A),s=Q(A),g&&g.l(A),r=Q(A),S&&S.l(A),A.forEach(c),n=Q(d),k&&k.l(d),a=ut(),this.h()},h(){T(e,"role","none"),T(e,"class","chart-container mt-2 mb-3 svelte-19r8f8")},m(d,A){L(d,e,A),_&&_.m(e,null),J(e,t),ae(l,e,null),J(e,s),g&&g.m(e,null),J(e,r),S&&S.m(e,null),L(d,n,A),k&&k.m(d,A),L(d,a,A),o=!0,f||(h=[yt(window,"copy",i[27]),yt(window,"beforeprint",i[28]),yt(window,"afterprint",i[29]),yt(window,"export-beforeprint",i[30]),yt(window,"export-afterprint",i[31]),yt(e,"mouseenter",i[33]),yt(e,"mouseleave",i[34])],f=!0)},p(d,A){d[16]?_&&(lt(),R(_,1,1,()=>{_=null}),it()):_?(_.p(d,A),A[0]&65536&&C(_,1)):(_=fs(d),_.c(),C(_,1),_.m(e,t));const I={};A[0]&1&&(I.config=d[0]),A[0]&8&&(I.height=d[3]),A[0]&16&&(I.width=d[4]),A[0]&32768&&(I.copying=d[15]),A[0]&65536&&(I.printing=d[16]),A[0]&512&&(I.echartsOptions=d[9]),A[0]&1024&&(I.seriesOptions=d[10]),A[0]&262144&&(I.seriesColors=d[18]),l.$set(I),d[7]||d[8]?g?(g.p(d,A),A[0]&384&&C(g,1)):(g=ds(d),g.c(),C(g,1),g.m(e,r)):g&&(lt(),R(g,1,1,()=>{g=null}),it()),d[11]&&!d[16]?S?(S.p(d,A),A[0]&67584&&C(S,1)):(S=cs(d),S.c(),C(S,1),S.m(e,null)):S&&(lt(),R(S,1,1,()=>{S=null}),it()),d[14]?k?k.p(d,A):(k=ms(d),k.c(),k.m(a.parentNode,a)):k&&(k.d(1),k=null)},i(d){o||(C(_),C(l.$$.fragment,d),C(g),C(S),o=!0)},o(d){R(_),R(l.$$.fragment,d),R(g),R(S),o=!1},d(d){d&&(c(e),c(n),c(a)),_&&_.d(),oe(l),g&&g.d(),S&&S.d(),k&&k.d(d),f=!1,Ml(h)}}}function Tn(i,e,t){let l;const s=["config","queryID","evidenceChartTitle","height","width","data","renderer","downloadableData","downloadableImage","echartsOptions","seriesOptions","printEchartsConfig","seriesColors","connectGroup","xAxisLabelOverflow"];let r=Hi(e,s),n,a=ce,o=()=>(a(),a=kt(l,Y=>t(19,n=Y)),l),f,h;i.$$.on_destroy.push(()=>a());const{activeAppearance:_,theme:g,resolveColorsObject:S}=Et();St(i,_,Y=>t(20,f=Y)),St(i,g,Y=>t(21,h=Y));let{config:k=void 0}=e,{queryID:d=void 0}=e,{evidenceChartTitle:A=void 0}=e,{height:I="291px"}=e,{width:z="100%"}=e,{data:F}=e,{renderer:K=void 0}=e,{downloadableData:j=void 0}=e,{downloadableImage:p=void 0}=e,{echartsOptions:H=void 0}=e,{seriesOptions:D=void 0}=e,{printEchartsConfig:P}=e,{seriesColors:m=void 0}=e,{connectGroup:W=void 0}=e,{xAxisLabelOverflow:N=void 0}=e;const v=Qs();let U=!1,le=!1,$=!1,de=!1;const q=()=>{t(15,le=!0),Zs(),setTimeout(()=>{t(15,le=!1)},0)},ee=()=>t(16,$=!0),re=()=>t(16,$=!1),G=()=>t(16,$=!0),x=()=>t(16,$=!1),_e=()=>{t(14,U=!0),setTimeout(()=>{t(14,U=!1)},0)},Se=()=>t(17,de=!0),Ae=()=>t(17,de=!1);return i.$$set=Y=>{e=vt(vt({},e),Ll(Y)),t(25,r=Hi(e,s)),"config"in Y&&t(0,k=Y.config),"queryID"in Y&&t(1,d=Y.queryID),"evidenceChartTitle"in Y&&t(2,A=Y.evidenceChartTitle),"height"in Y&&t(3,I=Y.height),"width"in Y&&t(4,z=Y.width),"data"in Y&&t(5,F=Y.data),"renderer"in Y&&t(6,K=Y.renderer),"downloadableData"in Y&&t(7,j=Y.downloadableData),"downloadableImage"in Y&&t(8,p=Y.downloadableImage),"echartsOptions"in Y&&t(9,H=Y.echartsOptions),"seriesOptions"in Y&&t(10,D=Y.seriesOptions),"printEchartsConfig"in Y&&t(11,P=Y.printEchartsConfig),"seriesColors"in Y&&t(26,m=Y.seriesColors),"connectGroup"in Y&&t(12,W=Y.connectGroup),"xAxisLabelOverflow"in Y&&t(13,N=Y.xAxisLabelOverflow)},i.$$.update=()=>{i.$$.dirty[0]&67108864&&o(t(18,l=S(m)))},[k,d,A,I,z,F,K,j,p,H,D,P,W,N,U,le,$,de,l,n,f,h,_,g,v,r,m,q,ee,re,G,x,_e,Se,Ae]}class Cn extends ht{constructor(e){super(),_t(this,e,Tn,Sn,dt,{config:0,queryID:1,evidenceChartTitle:2,height:3,width:4,data:5,renderer:6,downloadableData:7,downloadableImage:8,echartsOptions:9,seriesOptions:10,printEchartsConfig:11,seriesColors:26,connectGroup:12,xAxisLabelOverflow:13},null,[-1,-1])}}function Dl(i,e){const t=new Set(i.map(l=>l[e]));return Array.from(t)}function An(i,e){return Yt(i,ar({count:ur(e)}))[0].count}function En(i,e,t){let l;if(typeof t!="object")l=Yt(i,wi(e,Vi({xTotal:Si(t)})),mi({percentOfX:Qi(t,"xTotal")}),Yi({percentOfX:t+"_pct"}));else{l=Yt(i,mi({valueSum:0}));for(let s=0;s<l.length;s++){l[s].valueSum=0;for(let r=0;r<t.length;r++)l[s].valueSum=l[s].valueSum+l[s][t[r]]}l=Yt(l,wi(e,Vi({xTotal:Si("valueSum")})));for(let s=0;s<t.length;s++)l=Yt(l,mi({percentOfX:Qi(t[s],"xTotal")}),Yi({percentOfX:t[s]+"_pct"}))}return l}function Cl(i,e,t){return[...i].sort((l,s)=>(l[e]<s[e]?-1:1)*(t?1:-1))}function Mi(i,e,t){const l=e+t;return i%l<e?0:1}function Ln(i){let e,t;return e=new Ns({props:{error:i[14],title:i[8]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&16384&&(r.error=l[14]),s[0]&256&&(r.title=l[8]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function On(i){let e,t,l;const s=i[136].default,r=Rl(s,i,i[135],null);return t=new Cn({props:{config:i[20],height:i[15],width:i[13],data:i[0],queryID:i[6],evidenceChartTitle:i[7],showAllXAxisLabels:i[1],swapXY:i[3],echartsOptions:i[9],seriesOptions:i[10],printEchartsConfig:i[2],renderer:i[11],downloadableData:i[4],downloadableImage:i[5],connectGroup:i[12],xAxisLabelOverflow:i[23],seriesColors:i[16]}}),{c(){r&&r.c(),e=Z(),fe(t.$$.fragment)},l(n){r&&r.l(n),e=Q(n),ue(t.$$.fragment,n)},m(n,a){r&&r.m(n,a),L(n,e,a),ae(t,n,a),l=!0},p(n,a){r&&r.p&&(!l||a[4]&2048)&&Fl(r,s,n,n[135],l?zl(s,n[135],a,null):Nl(n[135]),null);const o={};a[0]&1048576&&(o.config=n[20]),a[0]&32768&&(o.height=n[15]),a[0]&8192&&(o.width=n[13]),a[0]&1&&(o.data=n[0]),a[0]&64&&(o.queryID=n[6]),a[0]&128&&(o.evidenceChartTitle=n[7]),a[0]&2&&(o.showAllXAxisLabels=n[1]),a[0]&8&&(o.swapXY=n[3]),a[0]&512&&(o.echartsOptions=n[9]),a[0]&1024&&(o.seriesOptions=n[10]),a[0]&4&&(o.printEchartsConfig=n[2]),a[0]&2048&&(o.renderer=n[11]),a[0]&16&&(o.downloadableData=n[4]),a[0]&32&&(o.downloadableImage=n[5]),a[0]&4096&&(o.connectGroup=n[12]),a[0]&65536&&(o.seriesColors=n[16]),t.$set(o)},i(n){l||(C(r,n),C(t.$$.fragment,n),l=!0)},o(n){R(r,n),R(t.$$.fragment,n),l=!1},d(n){n&&c(e),r&&r.d(n),oe(t,n)}}}function In(i){let e,t,l,s;const r=[On,Ln],n=[];function a(o,f){return o[14]?1:0}return e=a(i),t=n[e]=r[e](i),{c(){t.c(),l=ut()},l(o){t.l(o),l=ut()},m(o,f){n[e].m(o,f),L(o,l,f),s=!0},p(o,f){let h=e;e=a(o),e===h?n[e].p(o,f):(lt(),R(n[h],1,1,()=>{n[h]=null}),it(),t=n[e],t?t.p(o,f):(t=n[e]=r[e](o),t.c()),C(t,1),t.m(l.parentNode,l))},i(o){s||(C(t),s=!0)},o(o){R(t),s=!1},d(o){o&&c(l),n[e].d(o)}}}function Dn(i,e,t){let l,s,r,n,a,o=ce,f=()=>(o(),o=kt(r,w=>t(131,a=w)),r),h,_,g=ce,S=()=>(g(),g=kt(s,w=>t(133,_=w)),s),k,d=ce,A=()=>(d(),d=kt(l,w=>t(134,k=w)),l),I;i.$$.on_destroy.push(()=>o()),i.$$.on_destroy.push(()=>g()),i.$$.on_destroy.push(()=>d());let{$$slots:z={},$$scope:F}=e,K=Ci({}),j=Ci({});St(i,j,w=>t(20,I=w));const{theme:p,resolveColor:H,resolveColorsObject:D,resolveColorPalette:P}=Et();St(i,p,w=>t(132,h=w));let{data:m=void 0}=e,{queryID:W=void 0}=e,{x:N=void 0}=e,{y:v=void 0}=e,{y2:U=void 0}=e,{series:le=void 0}=e,{size:$=void 0}=e,{tooltipTitle:de=void 0}=e,{showAllXAxisLabels:q=void 0}=e,{printEchartsConfig:ee=!1}=e,re=!!v,G=!!N,{swapXY:x=!1}=e,{title:_e=void 0}=e,{subtitle:Se=void 0}=e,{chartType:Ae="Chart"}=e,{bubble:Y=!1}=e,{hist:ne=!1}=e,{boxplot:we=!1}=e,De,{xType:he=void 0}=e,{xAxisTitle:Be="false"}=e,{xBaseline:Le=!0}=e,{xTickMarks:me=!1}=e,{xGridlines:ye=!1}=e,{xAxisLabels:Ee=!0}=e,{sort:Te=!0}=e,{xFmt:Je=void 0}=e,{xMin:ge=void 0}=e,{xMax:Me=void 0}=e,{yLog:Ce=!1}=e,{yType:Ge=Ce===!0?"log":"value"}=e,{yLogBase:Ne=10}=e,{yAxisTitle:Re="false"}=e,{yBaseline:Oe=!1}=e,{yTickMarks:be=!1}=e,{yGridlines:We=!0}=e,{yAxisLabels:O=!0}=e,{yMin:ze=void 0}=e,{yMax:et=void 0}=e,{yScale:Ie=!1}=e,{yFmt:ve=void 0}=e,{yAxisColor:st="true"}=e,{y2AxisTitle:je="false"}=e,{y2Baseline:rt=!1}=e,{y2TickMarks:M=!1}=e,{y2Gridlines:te=!0}=e,{y2AxisLabels:$e=!0}=e,{y2Min:Fe=void 0}=e,{y2Max:Ye=void 0}=e,{y2Scale:Pe=!1}=e,{y2Fmt:qe=void 0}=e,{y2AxisColor:Ve="true"}=e,{sizeFmt:Ue=void 0}=e,{colorPalette:Xe="default"}=e,{legend:ke=void 0}=e,{echartsOptions:Ke=void 0}=e,{seriesOptions:xe=void 0}=e,{seriesColors:u=void 0}=e,{stackType:E=void 0}=e,{stacked100:bt=!1}=e,{chartAreaHeight:at}=e,{renderer:y=void 0}=e,{downloadableData:b=!0}=e,{downloadableImage:Bt=!0}=e,{connectGroup:_l=void 0}=e,{leftPadding:Zt=void 0}=e,{rightPadding:Jt=void 0}=e,{xLabelWrap:Mt=!1}=e;const vl=Mt?"break":"truncate";let He,Ut,Ht=[],Ot=[],xt,Rt,Ct,Yl,At,mt,It,Pl,Vl,cl,ql,Xl,Bl,$t,Kl,Ql,ml,el,Zl,Jl,xl,$l,ei,ti,li,ii,si,ri,ni,tl,yl,bl,Ul,Hl,oi,ai,ll,ui,fi,pl,Ri,di,pt=[],il=!0,Dt=[],gl=[],Tt,kl,hi,Gt;return i.$$set=w=>{"data"in w&&t(0,m=w.data),"queryID"in w&&t(6,W=w.queryID),"x"in w&&t(24,N=w.x),"y"in w&&t(25,v=w.y),"y2"in w&&t(49,U=w.y2),"series"in w&&t(50,le=w.series),"size"in w&&t(51,$=w.size),"tooltipTitle"in w&&t(52,de=w.tooltipTitle),"showAllXAxisLabels"in w&&t(1,q=w.showAllXAxisLabels),"printEchartsConfig"in w&&t(2,ee=w.printEchartsConfig),"swapXY"in w&&t(3,x=w.swapXY),"title"in w&&t(7,_e=w.title),"subtitle"in w&&t(53,Se=w.subtitle),"chartType"in w&&t(8,Ae=w.chartType),"bubble"in w&&t(54,Y=w.bubble),"hist"in w&&t(55,ne=w.hist),"boxplot"in w&&t(56,we=w.boxplot),"xType"in w&&t(26,he=w.xType),"xAxisTitle"in w&&t(27,Be=w.xAxisTitle),"xBaseline"in w&&t(28,Le=w.xBaseline),"xTickMarks"in w&&t(29,me=w.xTickMarks),"xGridlines"in w&&t(30,ye=w.xGridlines),"xAxisLabels"in w&&t(31,Ee=w.xAxisLabels),"sort"in w&&t(32,Te=w.sort),"xFmt"in w&&t(57,Je=w.xFmt),"xMin"in w&&t(58,ge=w.xMin),"xMax"in w&&t(59,Me=w.xMax),"yLog"in w&&t(33,Ce=w.yLog),"yType"in w&&t(60,Ge=w.yType),"yLogBase"in w&&t(61,Ne=w.yLogBase),"yAxisTitle"in w&&t(34,Re=w.yAxisTitle),"yBaseline"in w&&t(35,Oe=w.yBaseline),"yTickMarks"in w&&t(36,be=w.yTickMarks),"yGridlines"in w&&t(37,We=w.yGridlines),"yAxisLabels"in w&&t(38,O=w.yAxisLabels),"yMin"in w&&t(62,ze=w.yMin),"yMax"in w&&t(63,et=w.yMax),"yScale"in w&&t(39,Ie=w.yScale),"yFmt"in w&&t(64,ve=w.yFmt),"yAxisColor"in w&&t(65,st=w.yAxisColor),"y2AxisTitle"in w&&t(40,je=w.y2AxisTitle),"y2Baseline"in w&&t(41,rt=w.y2Baseline),"y2TickMarks"in w&&t(42,M=w.y2TickMarks),"y2Gridlines"in w&&t(43,te=w.y2Gridlines),"y2AxisLabels"in w&&t(44,$e=w.y2AxisLabels),"y2Min"in w&&t(66,Fe=w.y2Min),"y2Max"in w&&t(67,Ye=w.y2Max),"y2Scale"in w&&t(45,Pe=w.y2Scale),"y2Fmt"in w&&t(68,qe=w.y2Fmt),"y2AxisColor"in w&&t(69,Ve=w.y2AxisColor),"sizeFmt"in w&&t(70,Ue=w.sizeFmt),"colorPalette"in w&&t(71,Xe=w.colorPalette),"legend"in w&&t(46,ke=w.legend),"echartsOptions"in w&&t(9,Ke=w.echartsOptions),"seriesOptions"in w&&t(10,xe=w.seriesOptions),"seriesColors"in w&&t(72,u=w.seriesColors),"stackType"in w&&t(73,E=w.stackType),"stacked100"in w&&t(74,bt=w.stacked100),"chartAreaHeight"in w&&t(47,at=w.chartAreaHeight),"renderer"in w&&t(11,y=w.renderer),"downloadableData"in w&&t(4,b=w.downloadableData),"downloadableImage"in w&&t(5,Bt=w.downloadableImage),"connectGroup"in w&&t(12,_l=w.connectGroup),"leftPadding"in w&&t(75,Zt=w.leftPadding),"rightPadding"in w&&t(76,Jt=w.rightPadding),"xLabelWrap"in w&&t(48,Mt=w.xLabelWrap),"$$scope"in w&&t(135,F=w.$$scope)},i.$$.update=()=>{var w,Fi,Ni,zi,vi,Pi;if(i.$$.dirty[0]&4&&t(2,ee=tt(ee)),i.$$.dirty[0]&8&&t(3,x=tt(x)),i.$$.dirty[0]&268435456&&t(28,Le=tt(Le)),i.$$.dirty[0]&536870912&&t(29,me=tt(me)),i.$$.dirty[0]&1073741824&&t(30,ye=tt(ye)),i.$$.dirty[1]&1&&t(31,Ee=tt(Ee)),i.$$.dirty[1]&2&&t(32,Te=tt(Te)),i.$$.dirty[1]&4&&t(33,Ce=tt(Ce)),i.$$.dirty[1]&16&&t(35,Oe=tt(Oe)),i.$$.dirty[1]&32&&t(36,be=tt(be)),i.$$.dirty[1]&64&&t(37,We=tt(We)),i.$$.dirty[1]&128&&t(38,O=tt(O)),i.$$.dirty[1]&256&&t(39,Ie=tt(Ie)),i.$$.dirty[2]&8&&A(t(19,l=H(st))),i.$$.dirty[1]&1024&&t(41,rt=tt(rt)),i.$$.dirty[1]&2048&&t(42,M=tt(M)),i.$$.dirty[1]&4096&&t(43,te=tt(te)),i.$$.dirty[1]&8192&&t(44,$e=tt($e)),i.$$.dirty[1]&16384&&t(45,Pe=tt(Pe)),i.$$.dirty[2]&128&&S(t(18,s=H(Ve))),i.$$.dirty[2]&512&&f(t(17,r=P(Xe))),i.$$.dirty[2]&1024&&t(16,n=D(u)),i.$$.dirty[0]&16&&t(4,b=tt(b)),i.$$.dirty[0]&32&&t(5,Bt=tt(Bt)),i.$$.dirty[1]&131072&&t(48,Mt=tt(Mt)),i.$$.dirty[0]&2130731403|i.$$.dirty[1]&2147352575|i.$$.dirty[2]&2147481975|i.$$.dirty[3]&2147483647|i.$$.dirty[4]&2047)try{if(t(14,kl=void 0),t(124,pt=[]),t(83,Ot=[]),t(126,Dt=[]),t(127,gl=[]),t(85,Rt=[]),t(77,re=!!v),t(78,G=!!N),Ti(m),t(80,He=Tl(m)),t(81,Ut=Object.keys(He)),G||t(24,N=Ut[0]),!re){t(82,Ht=Ut.filter(function(ie){return![N,le,$].includes(ie)}));for(let ie=0;ie<Ht.length;ie++)t(85,Rt=Ht[ie]),t(84,xt=He[Rt].type),xt==="number"&&Ot.push(Rt);t(25,v=Ot.length>1?Ot:Ot[0])}Y?t(79,De={x:N,y:v,size:$}):ne?t(79,De={x:N}):we?t(79,De={}):t(79,De={x:N,y:v});for(let ie in De)De[ie]==null&&pt.push(ie);if(pt.length===1)throw Error(new Intl.ListFormat().format(pt)+" is required");if(pt.length>1)throw Error(new Intl.ListFormat().format(pt)+" are required");if(bt===!0&&v.includes("_pct")&&il===!1)if(typeof v=="object"){for(let ie=0;ie<v.length;ie++)t(25,v[ie]=v[ie].replace("_pct",""),v);t(125,il=!1)}else t(25,v=v.replace("_pct","")),t(125,il=!1);if(N&&Dt.push(N),v)if(typeof v=="object")for(t(128,Tt=0);Tt<v.length;t(128,Tt++,Tt))Dt.push(v[Tt]);else Dt.push(v);if(U)if(typeof U=="object")for(t(128,Tt=0);Tt<U.length;t(128,Tt++,Tt))Dt.push(U[Tt]);else Dt.push(U);if($&&Dt.push($),le&&gl.push(le),de&&gl.push(de),Ti(m,Dt,gl),bt===!0){if(t(0,m=En(m,N,v)),typeof v=="object"){for(let ie=0;ie<v.length;ie++)t(25,v[ie]=v[ie]+"_pct",v);t(125,il=!1)}else t(25,v=v+"_pct"),t(125,il=!1);t(80,He=Tl(m))}switch(t(86,Ct=He[N].type),Ct){case"number":t(86,Ct="value");break;case"string":t(86,Ct="category");break;case"date":t(86,Ct="time");break;default:break}if(t(26,he=he==="category"?"category":Ct),q?t(1,q=q==="true"||q===!0):t(1,q=he==="category"),x&&he!=="category")throw Error("Horizontal charts do not support a value or time-based x-axis. You can either change your SQL query to output string values or set swapXY=false.");if(x&&U)throw Error("Horizontal charts do not support a secondary y-axis. You can either set swapXY=false or remove the y2 prop from your chart.");if(x&&t(26,he="category"),t(87,Yl=Ct==="value"&&he==="category"),t(0,m=Te?Ct==="category"?Cl(m,v,!1):Cl(m,N,!0):m),Ct==="time"&&t(0,m=Cl(m,N,!0)),t(129,hi=Tl(m,"array")),t(130,Gt=hi.filter(ie=>ie.type==="date")),t(130,Gt=Gt.map(ie=>ie.id)),Gt.length>0)for(let ie=0;ie<Gt.length;ie++)t(0,m=fr(m,Gt[ie]));Je?t(88,At=wt(Je,(w=He[N].format)==null?void 0:w.valueType)):t(88,At=He[N].format),v?ve?typeof v=="object"?t(89,mt=wt(ve,(Fi=He[v[0]].format)==null?void 0:Fi.valueType)):t(89,mt=wt(ve,(Ni=He[v].format)==null?void 0:Ni.valueType)):typeof v=="object"?t(89,mt=He[v[0]].format):t(89,mt=He[v].format):t(89,mt="str"),U&&(qe?typeof U=="object"?t(90,It=wt(qe,(zi=He[U[0]].format)==null?void 0:zi.valueType)):t(90,It=wt(qe,(vi=He[U].format)==null?void 0:vi.valueType)):typeof U=="object"?t(90,It=He[U[0]].format):t(90,It=He[U].format)),$&&(Ue?t(91,Pl=wt(Ue,(Pi=He[$].format)==null?void 0:Pi.valueType)):t(91,Pl=He[$].format)),t(92,Vl=He[N].columnUnitSummary),v&&(typeof v=="object"?t(93,cl=He[v[0]].columnUnitSummary):t(93,cl=He[v].columnUnitSummary)),U&&(typeof U=="object"?t(94,ql=He[U[0]].columnUnitSummary):t(94,ql=He[U].columnUnitSummary)),t(27,Be=Be==="true"?zt(N,At):Be==="false"?"":Be),t(34,Re=Re==="true"?typeof v=="object"?"":zt(v,mt):Re==="false"?"":Re),t(40,je=je==="true"?typeof U=="object"?"":zt(U,It):je==="false"?"":je);let sl=typeof v=="object"?v.length:1,qi=le?An(m,le):1,wl=sl*qi,_i=typeof U=="object"?U.length:U?1:0,ci=wl+_i;if(ke!==void 0&&t(46,ke=ke==="true"||ke===!0),t(46,ke=ke??ci>1),bt===!0&&Ce===!0)throw Error("Log axis cannot be used in a 100% stacked chart");if(E==="stacked"&&ci>1&&Ce===!0)throw Error("Log axis cannot be used in a stacked chart");let rl;if(typeof v=="object"){rl=He[v[0]].columnUnitSummary.min;for(let ie=0;ie<v.length;ie++)He[v[ie]].columnUnitSummary.min<rl&&(rl=He[v[ie]].columnUnitSummary.min)}else v&&(rl=He[v].columnUnitSummary.min);if(Ce===!0&&rl<=0&&rl!==null)throw Error("Log axis cannot display values less than or equal to zero");K.update(ie=>({...ie,data:m,x:N,y:v,y2:U,series:le,swapXY:x,sort:Te,xType:he,xFormat:At,yFormat:mt,y2Format:It,sizeFormat:Pl,xMismatch:Yl,size:$,yMin:ze,y2Min:Fe,columnSummary:He,xAxisTitle:Be,yAxisTitle:Re,y2AxisTitle:je,tooltipTitle:de,chartAreaHeight:at,chartType:Ae,yCount:sl,y2Count:_i})),t(95,Xl=Dl(m,N));let Bi;if(x?t(96,Bl={type:Ge,logBase:Ne,position:"top",axisLabel:{show:O,hideOverlap:!0,showMaxLabel:!0,formatter(ie){return Wl(ie,mt,cl)},margin:4},min:ze,max:et,scale:Ie,splitLine:{show:We},axisLine:{show:Oe,onZero:!1},axisTick:{show:be},boundaryGap:!1,z:2}):t(96,Bl={type:he,min:ge,max:Me,tooltip:{show:!0,position:"inside",formatter(ie){if(ie.isTruncated())return ie.name}},splitLine:{show:ye},axisLine:{show:Le},axisTick:{show:me},axisLabel:{show:Ee,hideOverlap:!0,showMaxLabel:he==="category"||he==="value",formatter:he==="time"||he==="category"?!1:function(ie){return Wl(ie,At,Vl)},margin:6},scale:!0,z:2}),x?t(97,$t={type:he,inverse:"true",splitLine:{show:ye},axisLine:{show:Le},axisTick:{show:me},axisLabel:{show:Ee,hideOverlap:!0},scale:!0,min:ge,max:Me,z:2}):(t(97,$t={type:Ge,logBase:Ne,splitLine:{show:We},axisLine:{show:Oe,onZero:!1},axisTick:{show:be},axisLabel:{show:O,hideOverlap:!0,margin:4,formatter(ie){return Wl(ie,mt,cl)},color:U?k==="true"?a[0]:k!=="false"?k:void 0:void 0},name:Re,nameLocation:"end",nameTextStyle:{align:"left",verticalAlign:"top",padding:[0,5,0,0],color:U?k==="true"?a[0]:k!=="false"?k:void 0:void 0},nameGap:6,min:ze,max:et,scale:Ie,boundaryGap:["0%","1%"],z:2}),Bi={type:"value",show:!1,alignTicks:!0,splitLine:{show:te},axisLine:{show:rt,onZero:!1},axisTick:{show:M},axisLabel:{show:$e,hideOverlap:!0,margin:4,formatter(ie){return Wl(ie,It,ql)},color:_==="true"?a[wl]:_!=="false"?_:void 0},name:je,nameLocation:"end",nameTextStyle:{align:"right",verticalAlign:"top",padding:[0,0,0,5],color:_==="true"?a[wl]:_!=="false"?_:void 0},nameGap:6,min:Fe,max:Ye,scale:Pe,boundaryGap:["0%","1%"],z:2},t(97,$t=[$t,Bi])),at){if(t(47,at=Number(at)),isNaN(at))throw Error("chartAreaHeight must be a number");if(at<=0)throw Error("chartAreaHeight must be a positive number")}else t(47,at=180);t(100,ml=!!_e),t(101,el=!!Se),t(102,Zl=ke*(le!==null||typeof v=="object"&&v.length>1)),t(103,Jl=Re!==""&&x),t(104,xl=Be!==""&&!x),t(105,$l=15),t(106,ei=13),t(107,ti=6*el),t(108,li=ml*$l+el*ei+ti*Math.max(ml,el)),t(109,ii=10),t(110,si=10),t(111,ri=14),t(112,ni=14),t(113,tl=15),t(113,tl=tl*Zl),t(114,yl=7),t(114,yl=yl*Math.max(ml,el)),t(115,bl=li+yl),t(116,Ul=bl+tl+ni*Jl+ii),t(117,Hl=xl*ri+si),t(121,ui=8),t(123,pl=1),x&&(t(122,fi=Xl.length),t(123,pl=Math.max(1,fi/ui))),t(118,oi=at*pl+Ul+Hl),t(119,ai=bl+tl+7),t(15,Ri=oi+"px"),t(13,di="100%"),t(120,ll=x?Re:Be),ll!==""&&t(120,ll=ll+" →"),t(98,Kl={id:"horiz-axis-title",type:"text",style:{text:ll,textAlign:"right",fill:h.colors["base-content-muted"]},cursor:"auto",right:x?"2%":"3%",top:x?ai:null,bottom:x?null:"2%"}),t(99,Ql={title:{text:_e,subtext:Se,subtextStyle:{width:di}},tooltip:{trigger:"axis",show:!0,formatter(ie){let nl,ol,al,Gl;if(ci>1){ol=ie[0].value[x?1:0],nl=`<span id="tooltip" style='font-weight: 600;'>${ft(ol,At)}</span>`;for(let Wt=ie.length-1;Wt>=0;Wt--)ie[Wt].seriesName!=="stackTotal"&&(al=ie[Wt].value[x?0:1],nl=nl+`<br> <span style='font-size: 11px;'>${ie[Wt].marker} ${ie[Wt].seriesName}<span/><span style='float:right; margin-left: 10px; font-size: 12px;'>${ft(al,Mi(ie[Wt].componentIndex,sl,_i)===0?mt:It)}</span>`)}else he==="value"?(ol=ie[0].value[x?1:0],al=ie[0].value[x?0:1],Gl=ie[0].seriesName,nl=`<span id="tooltip" style='font-weight: 600;'>${zt(N,At)}: </span><span style='float:right; margin-left: 10px;'>${ft(ol,At)}</span><br/><span style='font-weight: 600;'>${zt(Gl,mt)}: </span><span style='float:right; margin-left: 10px;'>${ft(al,mt)}</span>`):(ol=ie[0].value[x?1:0],al=ie[0].value[x?0:1],Gl=ie[0].seriesName,nl=`<span id="tooltip" style='font-weight: 600;'>${ft(ol,At)}</span><br/><span>${zt(Gl,mt)}: </span><span style='float:right; margin-left: 10px;'>${ft(al,mt)}</span>`);return nl},confine:!0,axisPointer:{type:"shadow"},extraCssText:'box-shadow: 0 3px 6px rgba(0,0,0,.15); box-shadow: 0 2px 4px rgba(0,0,0,.12); z-index: 1; font-feature-settings: "cv02", "tnum";',order:"valueDesc"},legend:{show:ke,type:"scroll",top:bl,padding:[0,0,0,0],data:[]},grid:{left:Zt??(x?"1%":"0.8%"),right:Jt??(x?"4%":"3%"),bottom:Hl,top:Ul,containLabel:!0},xAxis:Bl,yAxis:$t,series:[],animation:!0,graphic:Kl,color:a}),j.update(()=>Ql)}catch(sl){if(t(14,kl=sl.message),console.error("\x1B[31m%s\x1B[0m",`Error in ${Ae}: ${sl.message}`),Fs)throw kl;K.update(wl=>({...wl,error:kl}))}i.$$.dirty[0]&1},ki(Ii,K),ki(Di,j),[m,q,ee,x,b,Bt,W,_e,Ae,Ke,xe,y,_l,di,kl,Ri,n,r,s,l,I,j,p,vl,N,v,he,Be,Le,me,ye,Ee,Te,Ce,Re,Oe,be,We,O,Ie,je,rt,M,te,$e,Pe,ke,at,Mt,U,le,$,de,Se,Y,ne,we,Je,ge,Me,Ge,Ne,ze,et,ve,st,Fe,Ye,qe,Ve,Ue,Xe,u,E,bt,Zt,Jt,re,G,De,He,Ut,Ht,Ot,xt,Rt,Ct,Yl,At,mt,It,Pl,Vl,cl,ql,Xl,Bl,$t,Kl,Ql,ml,el,Zl,Jl,xl,$l,ei,ti,li,ii,si,ri,ni,tl,yl,bl,Ul,Hl,oi,ai,ll,ui,fi,pl,pt,il,Dt,gl,Tt,hi,Gt,a,h,_,k,F,z]}class Mn extends ht{constructor(e){super(),_t(this,e,Dn,In,dt,{data:0,queryID:6,x:24,y:25,y2:49,series:50,size:51,tooltipTitle:52,showAllXAxisLabels:1,printEchartsConfig:2,swapXY:3,title:7,subtitle:53,chartType:8,bubble:54,hist:55,boxplot:56,xType:26,xAxisTitle:27,xBaseline:28,xTickMarks:29,xGridlines:30,xAxisLabels:31,sort:32,xFmt:57,xMin:58,xMax:59,yLog:33,yType:60,yLogBase:61,yAxisTitle:34,yBaseline:35,yTickMarks:36,yGridlines:37,yAxisLabels:38,yMin:62,yMax:63,yScale:39,yFmt:64,yAxisColor:65,y2AxisTitle:40,y2Baseline:41,y2TickMarks:42,y2Gridlines:43,y2AxisLabels:44,y2Min:66,y2Max:67,y2Scale:45,y2Fmt:68,y2AxisColor:69,sizeFmt:70,colorPalette:71,legend:46,echartsOptions:9,seriesOptions:10,seriesColors:72,stackType:73,stacked100:74,chartAreaHeight:47,renderer:11,downloadableData:4,downloadableImage:5,connectGroup:12,leftPadding:75,rightPadding:76,xLabelWrap:48},null,[-1,-1,-1,-1,-1])}}function Rn(i){let e;const t=i[7].default,l=Rl(t,i,i[8],null);return{c(){l&&l.c()},l(s){l&&l.l(s)},m(s,r){l&&l.m(s,r),e=!0},p(s,r){l&&l.p&&(!e||r&256)&&Fl(l,t,s,s[8],e?zl(t,s[8],r,null):Nl(s[8]),null)},i(s){e||(C(l,s),e=!0)},o(s){R(l,s),e=!1},d(s){l&&l.d(s)}}}function Fn(i){let e,t;const l=[i[5],{data:ct.isQuery(i[11])?Array.from(i[11]):i[11]},{queryID:i[6]}];let s={$$slots:{default:[Rn]},$$scope:{ctx:i}};for(let r=0;r<l.length;r+=1)s=vt(s,l[r]);return e=new Mn({props:s}),{c(){fe(e.$$.fragment)},l(r){ue(e.$$.fragment,r)},m(r,n){ae(e,r,n),t=!0},p(r,n){const a=n&2144?vs(l,[n&32&&Ps(r[5]),n&2048&&{data:ct.isQuery(r[11])?Array.from(r[11]):r[11]},n&64&&{queryID:r[6]}]):{};n&256&&(a.$$scope={dirty:n,ctx:r}),e.$set(a)},i(r){t||(C(e.$$.fragment,r),t=!0)},o(r){R(e.$$.fragment,r),t=!1},d(r){oe(e,r)}}}function Nn(i){let e,t;return e=new qs({props:{slot:"empty",emptyMessage:i[2],emptySet:i[1],chartType:i[5].chartType,isInitial:i[4]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s&4&&(r.emptyMessage=l[2]),s&2&&(r.emptySet=l[1]),s&32&&(r.chartType=l[5].chartType),s&16&&(r.isInitial=l[4]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function zn(i){let e,t;return e=new Ns({props:{slot:"error",title:i[5].chartType,error:i[11].error.message}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s&32&&(r.title=l[5].chartType),s&2048&&(r.error=l[11].error.message),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function vn(i){let e,t;return e=new zs({props:{data:i[0],height:i[3],$$slots:{error:[zn,({loaded:l})=>({11:l}),({loaded:l})=>l?2048:0],empty:[Nn],default:[Fn,({loaded:l})=>({11:l}),({loaded:l})=>l?2048:0]},$$scope:{ctx:i}}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,[s]){const r={};s&1&&(r.data=l[0]),s&8&&(r.height=l[3]),s&2358&&(r.$$scope={dirty:s,ctx:l}),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Pn(i,e,t){let l,{$$slots:s={},$$scope:r}=e,{data:n}=e;const a=ct.isQuery(n)?n.hash:void 0;let o=(n==null?void 0:n.hash)===a,{emptySet:f=void 0}=e,{emptyMessage:h=void 0}=e,{height:_=200}=e,g=n==null?void 0:n.id;return i.$$set=S=>{t(10,e=vt(vt({},e),Ll(S))),"data"in S&&t(0,n=S.data),"emptySet"in S&&t(1,f=S.emptySet),"emptyMessage"in S&&t(2,h=S.emptyMessage),"height"in S&&t(3,_=S.height),"$$scope"in S&&t(8,r=S.$$scope)},i.$$.update=()=>{i.$$.dirty&1&&t(4,o=(n==null?void 0:n.hash)===a),t(5,l={...Object.fromEntries(Object.entries(e).filter(([,S])=>S!==void 0))})},e=Ll(e),[n,f,h,_,o,l,g,s,r]}class ps extends ht{constructor(e){super(),_t(this,e,Pn,vn,dt,{data:0,emptySet:1,emptyMessage:2,height:3})}}function Gs(i,e,t,l,s,r,n,a,o,f,h=void 0,_=void 0,g=void 0,S=void 0){function k(m,W,N,v){let U={name:W,data:m,yAxisIndex:N};return U={...v,...U},U}let d,A,I,z=[],F,K,j,p,H;function D(m,W){const N=[];function v(le){return typeof le>"u"}function U(le,$){v(le)||(Array.isArray(le)?le.forEach(de=>N.push([de,$])):N.push([le,$]))}return U(m,0),U(W,1),N}let P=D(t,g);if(l!=null&&P.length===1)for(p=Dl(i,l),d=0;d<p.length;d++){if(K=i.filter(m=>m[l]===p[d]),s?F=K.map(m=>[m[P[0][0]],a?m[e].toString():m[e]]):F=K.map(m=>[a?m[e].toString():m[e],m[P[0][0]]]),h){let m=K.map(W=>W[h]);F.forEach((W,N)=>W.push(m[N]))}if(_){let m=K.map(W=>W[_]);F.forEach((W,N)=>W.push(m[N]))}j=p[d]??"null",H=P[0][1],I=k(F,j,H,r),z.push(I)}if(l!=null&&P.length>1)for(p=Dl(i,l),d=0;d<p.length;d++)for(K=i.filter(m=>m[l]===p[d]),A=0;A<P.length;A++){if(s?F=K.map(m=>[m[P[A][0]],a?m[e].toString():m[e]]):F=K.map(m=>[a?m[e].toString():m[e],m[P[A][0]]]),h){let m=K.map(W=>W[h]);F.forEach((W,N)=>W.push(m[N]))}if(_){let m=K.map(W=>W[_]);F.forEach((W,N)=>W.push(m[N]))}j=(p[d]??"null")+" - "+o[P[A][0]].title,H=P[A][1],I=k(F,j,H,r),z.push(I)}if(l==null&&P.length>1)for(d=0;d<P.length;d++){if(s?F=i.map(m=>[m[P[d][0]],a?m[e].toString():m[e]]):F=i.map(m=>[a?m[e].toString():m[e],m[P[d][0]]]),h){let m=i.map(W=>W[h]);F.forEach((W,N)=>W.push(m[N]))}if(_){let m=i.map(W=>W[_]);F.forEach((W,N)=>W.push(m[N]))}j=o[P[d][0]].title,H=P[d][1],I=k(F,j,H,r),z.push(I)}if(l==null&&P.length===1){if(s?F=i.map(m=>[m[P[0][0]],a?m[e].toString():m[e]]):F=i.map(m=>[a?m[e].toString():m[e],m[P[0][0]]]),h){let m=i.map(W=>W[h]);F.forEach((W,N)=>W.push(m[N]))}if(_){let m=i.map(W=>W[_]);F.forEach((W,N)=>W.push(m[N]))}j=o[P[0][0]].title,H=P[0][1],I=k(F,j,H,r),z.push(I)}return f&&z.sort((m,W)=>f.indexOf(m.name)-f.indexOf(W.name)),S&&z.forEach(m=>{m.name=dr(m.name,S)}),z}function qn(i){let e=[];for(let t=1;t<i.length;t++)e.push(i[t]-i[t-1]);return e}function Ws(i,e){return(typeof i!="number"||isNaN(i))&&(i=0),(typeof e!="number"||isNaN(e))&&(e=0),i=Math.abs(i),e=Math.abs(e),e<=.01?i:Ws(e,i%e)}function Bn(i,e){if(!Array.isArray(i))throw new TypeError("Cannot calculate extent of non-array value.");let t,l;for(const s of i)typeof s=="number"&&(t===void 0?s>=s&&(t=l=s):(t>s&&(t=s),l<s&&(l=s)));return[t,l]}function Un(i,e){let[t,l]=Bn(i);const s=[];let r=t;for(;r<=l;)s.push(Math.round((r+Number.EPSILON)*1e8)/1e8),r+=e;return s}function Hn(i){if(i.length<=1)return;i.sort(function(t,l){return t-l}),i=i.map(function(t){return t*1e8}),i=qn(i);let e=i.reduce((t,l)=>Ws(t,l))/1e8;return e=Math.round((e+Number.EPSILON)*1e8)/1e8,e}function Al(i,e,t,l,s=!1,r=!1){var S;let n=!1;const a=i.map(k=>Object.assign({},k,{[e]:k[e]instanceof Date?(n=!0,k[e].toISOString()):k[e]})).filter(k=>k[e]!==void 0&&k[e]!==null),o=Array.from(a).reduce((k,d)=>(d[e]instanceof Date&&(d[e]=d[e].toISOString(),n=!0),l?(k[d[l]??"null"]||(k[d[l]??"null"]=[]),k[d[l]??"null"].push(d)):(k.default||(k.default=[]),k.default.push(d)),k),{}),f={};let h;const _=((S=a.find(k=>k&&k[e]!==null&&k[e]!==void 0))==null?void 0:S[e])??null;switch(typeof _){case"object":throw _===null?new Error(`Column '${e}' is entirely null. Column must contain at least one non-null value.`):new Error("Unexpected object property, expected string, date, or number");case"number":if(h=Dl(a,e),r){const k=Hn(h);f[e]=Un(h,k)}break;case"string":h=Dl(a,e),f[e]=h;break}const g=[];for(const k of Object.values(o)){const d=l?{[l]:null}:{};if(s)if(t instanceof Array)for(let I=0;I<t.length;I++)d[t[I]]=0;else d[t]=0;else if(t instanceof Array)for(let I=0;I<t.length;I++)d[t[I]]=null;else d[t]=null;l&&(f[l]=l);const A=[];Object.keys(f).length===0?A.push(Xi([e],d)):A.push(Xi(f,d)),g.push(Yt(k,...A))}return n?g.flat().map(k=>({...k,[e]:new Date(k[e])})):g.flat()}function ys(i,e,t){let l=Yt(i,wi(e,[hr(t,Si)]));if(typeof t=="object")for(let s=0;s<l.length;s++){l[s].stackTotal=0;for(let r=0;r<t.length;r++)l[s].stackTotal=l[s].stackTotal+l[s][t[r]]}return l}let pn=60;function Gn(i,e,t){let l,s,r,n,a,o,f,h,_,g,S,k,d,A,I,z,F,K,j,p,H=ce,D=()=>(H(),H=kt(n,M=>t(49,p=M)),n),P,m=ce,W=()=>(m(),m=kt(r,M=>t(50,P=M)),r),N,v=ce,U=()=>(v(),v=kt(a,M=>t(51,N=M)),a),le,$=ce,de=()=>($(),$=kt(l,M=>t(52,le=M)),l);i.$$.on_destroy.push(()=>H()),i.$$.on_destroy.push(()=>m()),i.$$.on_destroy.push(()=>v()),i.$$.on_destroy.push(()=>$());const{resolveColor:q}=Et();let{y:ee=void 0}=e;const re=!!ee;let{y2:G=void 0}=e;const x=!!G;let{series:_e=void 0}=e;const Se=!!_e;let{options:Ae=void 0}=e,{name:Y=void 0}=e,{type:ne="stacked"}=e,{stackName:we=void 0}=e,{fillColor:De=void 0}=e,{fillOpacity:he=void 0}=e,{outlineColor:Be=void 0}=e,{outlineWidth:Le=void 0}=e,{labels:me=!1}=e,{seriesLabels:ye=!0}=e,{labelSize:Ee=11}=e,{labelPosition:Te=void 0}=e,{labelColor:Je=void 0}=e,{labelFmt:ge=void 0}=e,Me;ge&&(Me=wt(ge));let{yLabelFmt:Ce=void 0}=e,Ge;Ce&&(Ge=wt(Ce));let{y2LabelFmt:Ne=void 0}=e,Re;Ne&&(Re=wt(Ne));let{y2SeriesType:Oe="bar"}=e,{stackTotalLabel:be=!0}=e,{showAllLabels:We=!1}=e,{seriesOrder:O=void 0}=e,ze,et,Ie,ve;const st={outside:"top",inside:"inside"},je={outside:"right",inside:"inside"};let{seriesLabelFmt:rt=void 0}=e;return Ds(()=>{Ae&&s.update(M=>({...M,...Ae})),j&&s.update(M=>{if(ne.includes("stacked")?M.tooltip={...M.tooltip,order:"seriesDesc"}:M.tooltip={...M.tooltip,order:"seriesAsc"},ne==="stacked100"&&(k?M.xAxis={...M.xAxis,max:1}:M.yAxis[0]={...M.yAxis[0],max:1}),k)M.yAxis={...M.yAxis,...j.xAxis},M.xAxis={...M.xAxis,...j.yAxis};else if(M.yAxis[0]={...M.yAxis[0],...j.yAxis},M.xAxis={...M.xAxis,...j.xAxis},G&&(M.yAxis[1]={...M.yAxis[1],show:!0},["line","bar","scatter"].includes(Oe)))for(let te=0;te<S;te++)M.series[g+te].type=Oe,M.series[g+te].stack=void 0;return M})}),i.$$set=M=>{"y"in M&&t(4,ee=M.y),"y2"in M&&t(5,G=M.y2),"series"in M&&t(6,_e=M.series),"options"in M&&t(13,Ae=M.options),"name"in M&&t(7,Y=M.name),"type"in M&&t(14,ne=M.type),"stackName"in M&&t(8,we=M.stackName),"fillColor"in M&&t(15,De=M.fillColor),"fillOpacity"in M&&t(16,he=M.fillOpacity),"outlineColor"in M&&t(17,Be=M.outlineColor),"outlineWidth"in M&&t(18,Le=M.outlineWidth),"labels"in M&&t(9,me=M.labels),"seriesLabels"in M&&t(10,ye=M.seriesLabels),"labelSize"in M&&t(19,Ee=M.labelSize),"labelPosition"in M&&t(11,Te=M.labelPosition),"labelColor"in M&&t(20,Je=M.labelColor),"labelFmt"in M&&t(21,ge=M.labelFmt),"yLabelFmt"in M&&t(22,Ce=M.yLabelFmt),"y2LabelFmt"in M&&t(23,Ne=M.y2LabelFmt),"y2SeriesType"in M&&t(24,Oe=M.y2SeriesType),"stackTotalLabel"in M&&t(12,be=M.stackTotalLabel),"showAllLabels"in M&&t(25,We=M.showAllLabels),"seriesOrder"in M&&t(26,O=M.seriesOrder),"seriesLabelFmt"in M&&t(27,rt=M.seriesLabelFmt)},i.$$.update=()=>{i.$$.dirty[0]&32768&&W(t(2,r=q(De))),i.$$.dirty[0]&131072&&D(t(1,n=q(Be))),i.$$.dirty[0]&512&&t(9,me=me==="true"||me===!0),i.$$.dirty[0]&1024&&t(10,ye=ye==="true"||ye===!0),i.$$.dirty[0]&1048576&&U(t(0,a=q(Je))),i.$$.dirty[0]&4096&&t(12,be=be==="true"||be===!0),i.$$.dirty[1]&2097152&&t(46,o=le.data),i.$$.dirty[1]&2097152&&t(42,f=le.x),i.$$.dirty[0]&16|i.$$.dirty[1]&2097152&&t(4,ee=re?ee:le.y),i.$$.dirty[0]&32|i.$$.dirty[1]&2097152&&t(5,G=x?G:le.y2),i.$$.dirty[1]&2097152&&t(40,h=le.yFormat),i.$$.dirty[1]&2097152&&t(47,_=le.y2Format),i.$$.dirty[1]&2097152&&t(35,g=le.yCount),i.$$.dirty[1]&2097152&&t(36,S=le.y2Count),i.$$.dirty[1]&2097152&&t(37,k=le.swapXY),i.$$.dirty[1]&2097152&&t(39,d=le.xType),i.$$.dirty[1]&2097152&&t(43,A=le.xMismatch),i.$$.dirty[1]&2097152&&t(44,I=le.columnSummary),i.$$.dirty[1]&2097152&&t(48,z=le.sort),i.$$.dirty[0]&64|i.$$.dirty[1]&2097152&&t(6,_e=Se?_e:le.series),i.$$.dirty[0]&16848|i.$$.dirty[1]&174403&&(!_e&&typeof ee!="object"?(t(7,Y=Y??zt(ee,I[ee].title)),k&&d!=="category"&&(t(46,o=Al(o,f,ee,_e,!0,d!=="time")),t(39,d="category")),t(8,we="stack1"),t(33,Ie=k?"right":"top")):(z===!0&&d==="category"&&(t(31,ze=ys(o,f,ee)),typeof ee=="object"?t(31,ze=Cl(ze,"stackTotal",!1)):t(31,ze=Cl(ze,ee,!1)),t(32,et=ze.map(M=>M[f])),t(46,o=[...o].sort(function(M,te){return et.indexOf(M[f])-et.indexOf(te[f])}))),k||(d==="value"||d==="category")&&ne.includes("stacked")?(t(46,o=Al(o,f,ee,_e,!0,d==="value")),t(39,d="category")):d==="time"&&ne.includes("stacked")&&t(46,o=Al(o,f,ee,_e,!0,!0)),ne.includes("stacked")?(t(8,we=we??"stack1"),t(33,Ie="inside")):(t(8,we=void 0),t(33,Ie=k?"right":"top")))),i.$$.dirty[0]&16400|i.$$.dirty[1]&34816&&ne==="stacked"&&t(34,ve=ys(o,f,ee)),i.$$.dirty[0]&2048|i.$$.dirty[1]&68&&t(11,Te=(k?je[Te]:st[Te])??Ie),i.$$.dirty[0]&1913458432|i.$$.dirty[1]&1901168&&t(45,F={type:"bar",stack:we,label:{show:me&&ye,formatter(M){return M.value[k?0:1]===0?"":ft(M.value[k?0:1],[Ge??Me??h,Re??Me??_][Mi(M.componentIndex,g,S)])},position:Te,fontSize:Ee,color:N},labelLayout:{hideOverlap:!We},emphasis:{focus:"series"},barMaxWidth:pn,itemStyle:{color:P,opacity:he,borderColor:p,borderWidth:Le}}),i.$$.dirty[0]&201326832|i.$$.dirty[1]&63552&&t(41,K=Gs(o,f,ee,_e,k,F,Y,A,I,O,void 0,void 0,G,rt)),i.$$.dirty[0]&268981072|i.$$.dirty[1]&7880&&s.update(M=>(M.series.push(...K),M.legend.data.push(...K.map(te=>te.name.toString())),me===!0&&ne==="stacked"&&typeof ee=="object"|_e!==void 0&&be===!0&&_e!==f&&(M.series.push({type:"bar",stack:we,name:"stackTotal",color:"none",data:ve.map(te=>[k?0:A?te[f].toString():te[f],k?A?te[f].toString():te[f]:0]),label:{show:!0,position:k?"right":"top",formatter(te){let $e=0;return K.forEach(Fe=>{$e+=Fe.data[te.dataIndex][k?0:1]}),$e===0?"":ft($e,Me??h)},fontWeight:"bold",fontSize:Ee,padding:k?[0,0,0,5]:void 0}}),M.legend.selectedMode=!1),M)),i.$$.dirty[1]&256&&(j={xAxis:{boundaryGap:["1%","2%"],type:d}})},de(t(3,l=El(Ii))),t(38,s=El(Di)),[a,n,r,l,ee,G,_e,Y,we,me,ye,Te,be,Ae,ne,De,he,Be,Le,Ee,Je,ge,Ce,Ne,Oe,We,O,rt,Me,Ge,Re,ze,et,Ie,ve,g,S,k,s,d,h,K,f,A,I,F,o,_,z,p,P,N,le]}class Wn extends ht{constructor(e){super(),_t(this,e,Gn,null,dt,{y:4,y2:5,series:6,options:13,name:7,type:14,stackName:8,fillColor:15,fillOpacity:16,outlineColor:17,outlineWidth:18,labels:9,seriesLabels:10,labelSize:19,labelPosition:11,labelColor:20,labelFmt:21,yLabelFmt:22,y2LabelFmt:23,y2SeriesType:24,stackTotalLabel:12,showAllLabels:25,seriesOrder:26,seriesLabelFmt:27},null,[-1,-1])}}function jn(i){let e,t,l;e=new Wn({props:{type:i[38],fillColor:i[72],fillOpacity:i[39],outlineColor:i[71],outlineWidth:i[40],labels:i[43],labelSize:i[44],labelPosition:i[45],labelColor:i[69],labelFmt:i[46],yLabelFmt:i[47],y2LabelFmt:i[48],stackTotalLabel:i[49],seriesLabels:i[50],showAllLabels:i[51],y2SeriesType:i[9],seriesOrder:i[60],seriesLabelFmt:i[62]}});const s=i[81].default,r=Rl(s,i,i[82],null);return{c(){fe(e.$$.fragment),t=Z(),r&&r.c()},l(n){ue(e.$$.fragment,n),t=Q(n),r&&r.l(n)},m(n,a){ae(e,n,a),L(n,t,a),r&&r.m(n,a),l=!0},p(n,a){const o={};a[1]&128&&(o.type=n[38]),a[2]&1024&&(o.fillColor=n[72]),a[1]&256&&(o.fillOpacity=n[39]),a[2]&512&&(o.outlineColor=n[71]),a[1]&512&&(o.outlineWidth=n[40]),a[1]&4096&&(o.labels=n[43]),a[1]&8192&&(o.labelSize=n[44]),a[1]&16384&&(o.labelPosition=n[45]),a[2]&128&&(o.labelColor=n[69]),a[1]&32768&&(o.labelFmt=n[46]),a[1]&65536&&(o.yLabelFmt=n[47]),a[1]&131072&&(o.y2LabelFmt=n[48]),a[1]&262144&&(o.stackTotalLabel=n[49]),a[1]&524288&&(o.seriesLabels=n[50]),a[1]&1048576&&(o.showAllLabels=n[51]),a[0]&512&&(o.y2SeriesType=n[9]),a[1]&536870912&&(o.seriesOrder=n[60]),a[2]&1&&(o.seriesLabelFmt=n[62]),e.$set(o),r&&r.p&&(!l||a[2]&1048576)&&Fl(r,s,n,n[82],l?zl(s,n[82],a,null):Nl(n[82]),null)},i(n){l||(C(e.$$.fragment,n),C(r,n),l=!0)},o(n){R(e.$$.fragment,n),R(r,n),l=!1},d(n){n&&c(t),oe(e,n),r&&r.d(n)}}}function Yn(i){let e,t;return e=new ps({props:{data:i[1],x:i[2],y:i[3],y2:i[4],xFmt:i[12],yFmt:i[10],y2Fmt:i[11],series:i[5],xType:i[6],yLog:i[7],yLogBase:i[8],legend:i[15],xAxisTitle:i[16],yAxisTitle:i[17],y2AxisTitle:i[18],xGridlines:i[19],yGridlines:i[20],y2Gridlines:i[21],xAxisLabels:i[22],yAxisLabels:i[23],y2AxisLabels:i[24],xBaseline:i[25],yBaseline:i[26],y2Baseline:i[27],xTickMarks:i[28],yTickMarks:i[29],y2TickMarks:i[30],yAxisColor:i[68],y2AxisColor:i[67],yMin:i[31],yMax:i[32],yScale:i[33],y2Min:i[34],y2Max:i[35],y2Scale:i[36],swapXY:i[0],title:i[13],subtitle:i[14],chartType:"Bar Chart",stackType:i[38],sort:i[42],stacked100:i[73],chartAreaHeight:i[41],showAllXAxisLabels:i[37],colorPalette:i[70],echartsOptions:i[52],seriesOptions:i[53],printEchartsConfig:i[54],emptySet:i[55],emptyMessage:i[56],renderer:i[57],downloadableData:i[58],downloadableImage:i[59],connectGroup:i[61],xLabelWrap:i[65],seriesColors:i[66],leftPadding:i[63],rightPadding:i[64],$$slots:{default:[jn]},$$scope:{ctx:i}}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&2&&(r.data=l[1]),s[0]&4&&(r.x=l[2]),s[0]&8&&(r.y=l[3]),s[0]&16&&(r.y2=l[4]),s[0]&4096&&(r.xFmt=l[12]),s[0]&1024&&(r.yFmt=l[10]),s[0]&2048&&(r.y2Fmt=l[11]),s[0]&32&&(r.series=l[5]),s[0]&64&&(r.xType=l[6]),s[0]&128&&(r.yLog=l[7]),s[0]&256&&(r.yLogBase=l[8]),s[0]&32768&&(r.legend=l[15]),s[0]&65536&&(r.xAxisTitle=l[16]),s[0]&131072&&(r.yAxisTitle=l[17]),s[0]&262144&&(r.y2AxisTitle=l[18]),s[0]&524288&&(r.xGridlines=l[19]),s[0]&1048576&&(r.yGridlines=l[20]),s[0]&2097152&&(r.y2Gridlines=l[21]),s[0]&4194304&&(r.xAxisLabels=l[22]),s[0]&8388608&&(r.yAxisLabels=l[23]),s[0]&16777216&&(r.y2AxisLabels=l[24]),s[0]&33554432&&(r.xBaseline=l[25]),s[0]&67108864&&(r.yBaseline=l[26]),s[0]&134217728&&(r.y2Baseline=l[27]),s[0]&268435456&&(r.xTickMarks=l[28]),s[0]&536870912&&(r.yTickMarks=l[29]),s[0]&1073741824&&(r.y2TickMarks=l[30]),s[2]&64&&(r.yAxisColor=l[68]),s[2]&32&&(r.y2AxisColor=l[67]),s[1]&1&&(r.yMin=l[31]),s[1]&2&&(r.yMax=l[32]),s[1]&4&&(r.yScale=l[33]),s[1]&8&&(r.y2Min=l[34]),s[1]&16&&(r.y2Max=l[35]),s[1]&32&&(r.y2Scale=l[36]),s[0]&1&&(r.swapXY=l[0]),s[0]&8192&&(r.title=l[13]),s[0]&16384&&(r.subtitle=l[14]),s[1]&128&&(r.stackType=l[38]),s[1]&2048&&(r.sort=l[42]),s[1]&1024&&(r.chartAreaHeight=l[41]),s[1]&64&&(r.showAllXAxisLabels=l[37]),s[2]&256&&(r.colorPalette=l[70]),s[1]&2097152&&(r.echartsOptions=l[52]),s[1]&4194304&&(r.seriesOptions=l[53]),s[1]&8388608&&(r.printEchartsConfig=l[54]),s[1]&16777216&&(r.emptySet=l[55]),s[1]&33554432&&(r.emptyMessage=l[56]),s[1]&67108864&&(r.renderer=l[57]),s[1]&134217728&&(r.downloadableData=l[58]),s[1]&268435456&&(r.downloadableImage=l[59]),s[1]&1073741824&&(r.connectGroup=l[61]),s[2]&8&&(r.xLabelWrap=l[65]),s[2]&16&&(r.seriesColors=l[66]),s[2]&2&&(r.leftPadding=l[63]),s[2]&4&&(r.rightPadding=l[64]),s[0]&512|s[1]&538964864|s[2]&1050241&&(r.$$scope={dirty:s,ctx:l}),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Vn(i,e,t){let l,s,r,n,a,o,f,{$$slots:h={},$$scope:_}=e;const{resolveColor:g,resolveColorsObject:S,resolveColorPalette:k}=Et();let{data:d=void 0}=e,{x:A=void 0}=e,{y:I=void 0}=e,{y2:z=void 0}=e,{series:F=void 0}=e,{xType:K=void 0}=e,{yLog:j=void 0}=e,{yLogBase:p=void 0}=e,{y2SeriesType:H=void 0}=e,{yFmt:D=void 0}=e,{y2Fmt:P=void 0}=e,{xFmt:m=void 0}=e,{title:W=void 0}=e,{subtitle:N=void 0}=e,{legend:v=void 0}=e,{xAxisTitle:U=void 0}=e,{yAxisTitle:le=z?"true":void 0}=e,{y2AxisTitle:$=z?"true":void 0}=e,{xGridlines:de=void 0}=e,{yGridlines:q=void 0}=e,{y2Gridlines:ee=void 0}=e,{xAxisLabels:re=void 0}=e,{yAxisLabels:G=void 0}=e,{y2AxisLabels:x=void 0}=e,{xBaseline:_e=void 0}=e,{yBaseline:Se=void 0}=e,{y2Baseline:Ae=void 0}=e,{xTickMarks:Y=void 0}=e,{yTickMarks:ne=void 0}=e,{y2TickMarks:we=void 0}=e,{yMin:De=void 0}=e,{yMax:he=void 0}=e,{yScale:Be=void 0}=e,{y2Min:Le=void 0}=e,{y2Max:me=void 0}=e,{y2Scale:ye=void 0}=e,{swapXY:Ee=!1}=e,{showAllXAxisLabels:Te}=e,{type:Je="stacked"}=e,ge=Je==="stacked100",{fillColor:Me=void 0}=e,{fillOpacity:Ce=void 0}=e,{outlineColor:Ge=void 0}=e,{outlineWidth:Ne=void 0}=e,{chartAreaHeight:Re=void 0}=e,{sort:Oe=void 0}=e,{colorPalette:be="default"}=e,{labels:We=void 0}=e,{labelSize:O=void 0}=e,{labelPosition:ze=void 0}=e,{labelColor:et=void 0}=e,{labelFmt:Ie=void 0}=e,{yLabelFmt:ve=void 0}=e,{y2LabelFmt:st=void 0}=e,{stackTotalLabel:je=void 0}=e,{seriesLabels:rt=void 0}=e,{showAllLabels:M=void 0}=e,{yAxisColor:te=void 0}=e,{y2AxisColor:$e=void 0}=e,{echartsOptions:Fe=void 0}=e,{seriesOptions:Ye=void 0}=e,{printEchartsConfig:Pe=!1}=e,{emptySet:qe=void 0}=e,{emptyMessage:Ve=void 0}=e,{renderer:Ue=void 0}=e,{downloadableData:Xe=void 0}=e,{downloadableImage:ke=void 0}=e,{seriesColors:Ke=void 0}=e,{seriesOrder:xe=void 0}=e,{connectGroup:u=void 0}=e,{seriesLabelFmt:E=void 0}=e,{leftPadding:bt=void 0}=e,{rightPadding:at=void 0}=e,{xLabelWrap:y=void 0}=e;return i.$$set=b=>{"data"in b&&t(1,d=b.data),"x"in b&&t(2,A=b.x),"y"in b&&t(3,I=b.y),"y2"in b&&t(4,z=b.y2),"series"in b&&t(5,F=b.series),"xType"in b&&t(6,K=b.xType),"yLog"in b&&t(7,j=b.yLog),"yLogBase"in b&&t(8,p=b.yLogBase),"y2SeriesType"in b&&t(9,H=b.y2SeriesType),"yFmt"in b&&t(10,D=b.yFmt),"y2Fmt"in b&&t(11,P=b.y2Fmt),"xFmt"in b&&t(12,m=b.xFmt),"title"in b&&t(13,W=b.title),"subtitle"in b&&t(14,N=b.subtitle),"legend"in b&&t(15,v=b.legend),"xAxisTitle"in b&&t(16,U=b.xAxisTitle),"yAxisTitle"in b&&t(17,le=b.yAxisTitle),"y2AxisTitle"in b&&t(18,$=b.y2AxisTitle),"xGridlines"in b&&t(19,de=b.xGridlines),"yGridlines"in b&&t(20,q=b.yGridlines),"y2Gridlines"in b&&t(21,ee=b.y2Gridlines),"xAxisLabels"in b&&t(22,re=b.xAxisLabels),"yAxisLabels"in b&&t(23,G=b.yAxisLabels),"y2AxisLabels"in b&&t(24,x=b.y2AxisLabels),"xBaseline"in b&&t(25,_e=b.xBaseline),"yBaseline"in b&&t(26,Se=b.yBaseline),"y2Baseline"in b&&t(27,Ae=b.y2Baseline),"xTickMarks"in b&&t(28,Y=b.xTickMarks),"yTickMarks"in b&&t(29,ne=b.yTickMarks),"y2TickMarks"in b&&t(30,we=b.y2TickMarks),"yMin"in b&&t(31,De=b.yMin),"yMax"in b&&t(32,he=b.yMax),"yScale"in b&&t(33,Be=b.yScale),"y2Min"in b&&t(34,Le=b.y2Min),"y2Max"in b&&t(35,me=b.y2Max),"y2Scale"in b&&t(36,ye=b.y2Scale),"swapXY"in b&&t(0,Ee=b.swapXY),"showAllXAxisLabels"in b&&t(37,Te=b.showAllXAxisLabels),"type"in b&&t(38,Je=b.type),"fillColor"in b&&t(74,Me=b.fillColor),"fillOpacity"in b&&t(39,Ce=b.fillOpacity),"outlineColor"in b&&t(75,Ge=b.outlineColor),"outlineWidth"in b&&t(40,Ne=b.outlineWidth),"chartAreaHeight"in b&&t(41,Re=b.chartAreaHeight),"sort"in b&&t(42,Oe=b.sort),"colorPalette"in b&&t(76,be=b.colorPalette),"labels"in b&&t(43,We=b.labels),"labelSize"in b&&t(44,O=b.labelSize),"labelPosition"in b&&t(45,ze=b.labelPosition),"labelColor"in b&&t(77,et=b.labelColor),"labelFmt"in b&&t(46,Ie=b.labelFmt),"yLabelFmt"in b&&t(47,ve=b.yLabelFmt),"y2LabelFmt"in b&&t(48,st=b.y2LabelFmt),"stackTotalLabel"in b&&t(49,je=b.stackTotalLabel),"seriesLabels"in b&&t(50,rt=b.seriesLabels),"showAllLabels"in b&&t(51,M=b.showAllLabels),"yAxisColor"in b&&t(78,te=b.yAxisColor),"y2AxisColor"in b&&t(79,$e=b.y2AxisColor),"echartsOptions"in b&&t(52,Fe=b.echartsOptions),"seriesOptions"in b&&t(53,Ye=b.seriesOptions),"printEchartsConfig"in b&&t(54,Pe=b.printEchartsConfig),"emptySet"in b&&t(55,qe=b.emptySet),"emptyMessage"in b&&t(56,Ve=b.emptyMessage),"renderer"in b&&t(57,Ue=b.renderer),"downloadableData"in b&&t(58,Xe=b.downloadableData),"downloadableImage"in b&&t(59,ke=b.downloadableImage),"seriesColors"in b&&t(80,Ke=b.seriesColors),"seriesOrder"in b&&t(60,xe=b.seriesOrder),"connectGroup"in b&&t(61,u=b.connectGroup),"seriesLabelFmt"in b&&t(62,E=b.seriesLabelFmt),"leftPadding"in b&&t(63,bt=b.leftPadding),"rightPadding"in b&&t(64,at=b.rightPadding),"xLabelWrap"in b&&t(65,y=b.xLabelWrap),"$$scope"in b&&t(82,_=b.$$scope)},i.$$.update=()=>{i.$$.dirty[0]&1&&(Ee==="true"||Ee===!0?t(0,Ee=!0):t(0,Ee=!1)),i.$$.dirty[2]&4096&&t(72,l=g(Me)),i.$$.dirty[2]&8192&&t(71,s=g(Ge)),i.$$.dirty[2]&16384&&t(70,r=k(be)),i.$$.dirty[2]&32768&&t(69,n=g(et)),i.$$.dirty[2]&65536&&t(68,a=g(te)),i.$$.dirty[2]&131072&&t(67,o=g($e)),i.$$.dirty[2]&262144&&t(66,f=S(Ke))},[Ee,d,A,I,z,F,K,j,p,H,D,P,m,W,N,v,U,le,$,de,q,ee,re,G,x,_e,Se,Ae,Y,ne,we,De,he,Be,Le,me,ye,Te,Je,Ce,Ne,Re,Oe,We,O,ze,Ie,ve,st,je,rt,M,Fe,Ye,Pe,qe,Ve,Ue,Xe,ke,xe,u,E,bt,at,y,f,o,a,n,r,s,l,ge,Me,Ge,be,et,te,$e,Ke,h,_]}class Xn extends ht{constructor(e){super(),_t(this,e,Vn,Yn,dt,{data:1,x:2,y:3,y2:4,series:5,xType:6,yLog:7,yLogBase:8,y2SeriesType:9,yFmt:10,y2Fmt:11,xFmt:12,title:13,subtitle:14,legend:15,xAxisTitle:16,yAxisTitle:17,y2AxisTitle:18,xGridlines:19,yGridlines:20,y2Gridlines:21,xAxisLabels:22,yAxisLabels:23,y2AxisLabels:24,xBaseline:25,yBaseline:26,y2Baseline:27,xTickMarks:28,yTickMarks:29,y2TickMarks:30,yMin:31,yMax:32,yScale:33,y2Min:34,y2Max:35,y2Scale:36,swapXY:0,showAllXAxisLabels:37,type:38,fillColor:74,fillOpacity:39,outlineColor:75,outlineWidth:40,chartAreaHeight:41,sort:42,colorPalette:76,labels:43,labelSize:44,labelPosition:45,labelColor:77,labelFmt:46,yLabelFmt:47,y2LabelFmt:48,stackTotalLabel:49,seriesLabels:50,showAllLabels:51,yAxisColor:78,y2AxisColor:79,echartsOptions:52,seriesOptions:53,printEchartsConfig:54,emptySet:55,emptyMessage:56,renderer:57,downloadableData:58,downloadableImage:59,seriesColors:80,seriesOrder:60,connectGroup:61,seriesLabelFmt:62,leftPadding:63,rightPadding:64,xLabelWrap:65},null,[-1,-1,-1])}}function Kn(i){let e,t;return e=new cr({props:{error:i[3]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s&8&&(r.error=l[3]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Qn(i){let e,t=ft(i[2],i[4])+"",l,s,r,n=i[1]&&bs(i);return{c(){e=X("span"),l=Ze(t),s=Z(),n&&n.c(),this.h()},l(a){e=V(a,"SPAN",{style:!0});var o=se(e);l=Qe(o,t),s=Q(o),n&&n.l(o),o.forEach(c),this.h()},h(){B(e,"color",i[5])},m(a,o){L(a,e,o),J(e,l),J(e,s),n&&n.m(e,null),r=!0},p(a,o){(!r||o&20)&&t!==(t=ft(a[2],a[4])+"")&&ot(l,t),a[1]?n?(n.p(a,o),o&2&&C(n,1)):(n=bs(a),n.c(),C(n,1),n.m(e,null)):n&&(lt(),R(n,1,1,()=>{n=null}),it()),(!r||o&32)&&B(e,"color",a[5])},i(a){r||(C(n),r=!0)},o(a){R(n),r=!1},d(a){a&&c(e),n&&n.d()}}}function Zn(i){let e,t,l,s,r,n="Placeholder: no data currently referenced.";return{c(){e=X("span"),t=Ze("["),l=Ze(i[0]),s=Ze("]"),r=X("span"),r.textContent=n,this.h()},l(a){e=V(a,"SPAN",{class:!0});var o=se(e);t=Qe(o,"["),l=Qe(o,i[0]),s=Qe(o,"]"),r=V(o,"SPAN",{class:!0,"data-svelte-h":!0}),gt(r)!=="svelte-ddarzq"&&(r.textContent=n),o.forEach(c),this.h()},h(){T(r,"class","error-msg svelte-1qvl5jp"),T(e,"class","placeholder svelte-1qvl5jp")},m(a,o){L(a,e,o),J(e,t),J(e,l),J(e,s),J(e,r)},p(a,o){o&1&&ot(l,a[0])},i:ce,o:ce,d(a){a&&c(e)}}}function bs(i){let e,t;return e=new mr({props:{description:i[1]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s&2&&(r.description=l[1]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Jn(i){let e,t,l,s;const r=[Zn,Qn,Kn],n=[];function a(o,f){return o[0]?0:o[3]?2:1}return e=a(i),t=n[e]=r[e](i),{c(){t.c(),l=ut()},l(o){t.l(o),l=ut()},m(o,f){n[e].m(o,f),L(o,l,f),s=!0},p(o,[f]){let h=e;e=a(o),e===h?n[e].p(o,f):(lt(),R(n[h],1,1,()=>{n[h]=null}),it(),t=n[e],t?t.p(o,f):(t=n[e]=r[e](o),t.c()),C(t,1),t.m(l.parentNode,l))},i(o){s||(C(t),s=!0)},o(o){R(t),s=!1},d(o){o&&c(l),n[e].d(o)}}}function xn(i,e,t){let l,s,r=ce,n=()=>(r(),r=kt(l,p=>t(15,s=p)),l);i.$$.on_destroy.push(()=>r());const{resolveColor:a}=Et();let{data:o=null}=e,{row:f=0}=e,{column:h=null}=e,{value:_=null}=e,{placeholder:g=null}=e,{description:S=void 0}=e,{fmt:k=void 0}=e,d,A,I,{color:z=void 0}=e,F="",{redNegatives:K=!1}=e,j;return i.$$set=p=>{"data"in p&&t(7,o=p.data),"row"in p&&t(10,f=p.row),"column"in p&&t(8,h=p.column),"value"in p&&t(11,_=p.value),"placeholder"in p&&t(0,g=p.placeholder),"description"in p&&t(1,S=p.description),"fmt"in p&&t(12,k=p.fmt),"color"in p&&t(13,z=p.color),"redNegatives"in p&&t(9,K=p.redNegatives)},i.$$.update=()=>{var p;if(i.$$.dirty&2304&&t(8,h=h??_),i.$$.dirty&21897)try{if(t(3,I=void 0),!g)if(o){if(typeof o=="string")throw Error(`Received: data=${o}, expected: data={${o}}`);if(Array.isArray(o)||t(7,o=[o]),isNaN(f))throw Error("row must be a number (row="+f+")");try{Object.keys(o[f])[0]}catch{throw Error("Row "+f+" does not exist in the dataset")}t(8,h=h??Object.keys(o[f])[0]),Ti(o,[h]),t(14,j=Tl(o,"array"));const H=j.filter(D=>{var P;return D.type==="date"&&!(((P=o[0])==null?void 0:P[D.id])instanceof Date)}).map(D=>D.id);for(let D=0;D<H.length;D++)t(7,o=_r(o,H[D]));t(2,A=o[f][h]),t(14,j=j.filter(D=>D.id===h)),k?t(4,d=wt(k,(p=j[0].format)==null?void 0:p.valueType)):t(4,d=j[0].format)}else throw Error("No data provided. If you referenced a query result, check that the name is correct.")}catch(H){if(t(3,I=H.message),console.error("\x1B[31m%s\x1B[0m",`Error in Value: ${I}`),Fs)throw I}i.$$.dirty&2304&&_&&h&&console.warn('Both "value" and "column" were supplied as props to Value. "value" will be ignored.'),i.$$.dirty&8192&&n(t(6,l=a(z))),i.$$.dirty&512&&t(9,K=K==="true"||K===!0),i.$$.dirty&33284&&(K||s)&&(K&&A<0?t(5,F="rgb(220 38 38)"):s&&t(5,F=s))},[g,S,A,I,d,F,l,o,h,K,f,_,k,z,j,s]}class $n extends ht{constructor(e){super(),_t(this,e,xn,Jn,dt,{data:7,row:10,column:8,value:11,placeholder:0,description:1,fmt:12,color:13,redNegatives:9})}}function eo(i){let e;const t=i[7].default,l=Rl(t,i,i[8],null);return{c(){l&&l.c()},l(s){l&&l.l(s)},m(s,r){l&&l.m(s,r),e=!0},p(s,r){l&&l.p&&(!e||r&256)&&Fl(l,t,s,s[8],e?zl(t,s[8],r,null):Nl(s[8]),null)},i(s){e||(C(l,s),e=!0)},o(s){R(l,s),e=!1},d(s){l&&l.d(s)}}}function to(i){let e,t;const l=[i[4],{data:ct.isQuery(i[11])?Array.from(i[11]):i[11]}];let s={$$slots:{default:[eo]},$$scope:{ctx:i}};for(let r=0;r<l.length;r+=1)s=vt(s,l[r]);return e=new $n({props:s}),{c(){fe(e.$$.fragment)},l(r){ue(e.$$.fragment,r)},m(r,n){ae(e,r,n),t=!0},p(r,n){const a=n&2064?vs(l,[n&16&&Ps(r[4]),n&2048&&{data:ct.isQuery(r[11])?Array.from(r[11]):r[11]}]):{};n&256&&(a.$$scope={dirty:n,ctx:r}),e.$set(a)},i(r){t||(C(e.$$.fragment,r),t=!0)},o(r){R(e.$$.fragment,r),t=!1},d(r){oe(e,r)}}}function gs(i){let e,t;return e=new qs({props:{emptyMessage:i[2],emptySet:i[1],chartType:ro,isInitial:i[3]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s&4&&(r.emptyMessage=l[2]),s&2&&(r.emptySet=l[1]),s&8&&(r.isInitial=l[3]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function lo(i){let e,t,l=!i[4].placeholder&&gs(i);return{c(){e=X("span"),l&&l.c(),this.h()},l(s){e=V(s,"SPAN",{slot:!0});var r=se(e);l&&l.l(r),r.forEach(c),this.h()},h(){T(e,"slot","empty")},m(s,r){L(s,e,r),l&&l.m(e,null),t=!0},p(s,r){s[4].placeholder?l&&(lt(),R(l,1,1,()=>{l=null}),it()):l?(l.p(s,r),r&16&&C(l,1)):(l=gs(s),l.c(),C(l,1),l.m(e,null))},i(s){t||(C(l),t=!0)},o(s){R(l),t=!1},d(s){s&&c(e),l&&l.d()}}}function io(i){let e,t="Loading...";return{c(){e=X("span"),e.textContent=t,this.h()},l(l){e=V(l,"SPAN",{slot:!0,class:!0,"data-svelte-h":!0}),gt(e)!=="svelte-89gxhc"&&(e.textContent=t),this.h()},h(){T(e,"slot","skeleton"),T(e,"class","text-base-content-muted")},m(l,s){L(l,e,s)},p:ce,d(l){l&&c(e)}}}function so(i){let e,t;return e=new zs({props:{data:i[0],$$slots:{skeleton:[io],empty:[lo],default:[to,({loaded:l})=>({11:l}),({loaded:l})=>l?2048:0]},$$scope:{ctx:i}}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,[s]){const r={};s&1&&(r.data=l[0]),s&2334&&(r.$$scope={dirty:s,ctx:l}),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}let ro="Value";function no(i,e,t){let l,{$$slots:s={},$$scope:r}=e,{data:n}=e,{column:a}=e,{agg:o}=e;const f=ct.isQuery(n)?n.hash:void 0;let h=(n==null?void 0:n.hash)===f,{emptySet:_=void 0}=e,{emptyMessage:g=void 0}=e;return i.$$set=S=>{t(10,e=vt(vt({},e),Ll(S))),"data"in S&&t(0,n=S.data),"column"in S&&t(5,a=S.column),"agg"in S&&t(6,o=S.agg),"emptySet"in S&&t(1,_=S.emptySet),"emptyMessage"in S&&t(2,g=S.emptyMessage),"$$scope"in S&&t(8,r=S.$$scope)},i.$$.update=()=>{i.$$.dirty&97&&o&&t(0,n=n.groupBy(void 0).agg({[o]:{col:a,as:a}})),i.$$.dirty&1&&t(3,h=(n==null?void 0:n.hash)===f),t(4,l=Object.fromEntries(Object.entries(e).filter(([,S])=>S!==void 0)))},e=Ll(e),[n,_,g,h,l,a,o,s,r]}class Sl extends ht{constructor(e){super(),_t(this,e,no,so,dt,{data:0,column:5,agg:6,emptySet:1,emptyMessage:2})}}function oo(i,e,t){let l,s,r,n,a,o,f,h,_,g,S,k,d,A,I,z,F=ce,K=()=>(F(),F=kt(l,O=>t(44,z=O)),l),j,p=ce,H=()=>(p(),p=kt(s,O=>t(45,j=O)),s),D;i.$$.on_destroy.push(()=>F()),i.$$.on_destroy.push(()=>p());let P=El(Ii);St(i,P,O=>t(46,D=O));let m=El(Di);const{resolveColor:W}=Et();let{y:N=void 0}=e;const v=!!N;let{y2:U=void 0}=e;const le=!!U;let{series:$=void 0}=e;const de=!!$;let{options:q=void 0}=e,{name:ee=void 0}=e,{lineColor:re=void 0}=e,{lineWidth:G=2}=e,{lineType:x="solid"}=e,{lineOpacity:_e=void 0}=e,{markers:Se=!1}=e,{markerShape:Ae="circle"}=e,{markerSize:Y=8}=e,{labels:ne=!1}=e,{labelSize:we=11}=e,{labelPosition:De="top"}=e,{labelColor:he=void 0}=e,{labelFmt:Be=void 0}=e,Le;Be&&(Le=wt(Be));let{yLabelFmt:me=void 0}=e,ye;me&&(ye=wt(me));let{y2LabelFmt:Ee=void 0}=e,Te;Ee&&(Te=wt(Ee));let{y2SeriesType:Je=void 0}=e,{showAllLabels:ge=!1}=e,{handleMissing:Me="gap"}=e,{step:Ce=!1}=e,{stepPosition:Ge="end"}=e,{seriesOrder:Ne=void 0}=e,{seriesLabelFmt:Re=void 0}=e;const Oe={above:"top",below:"bottom",middle:"inside"},be={above:"right",below:"left",middle:"inside"};let We=a?"right":"top";return Ds(()=>{m.update(O=>{if(a)O.yAxis={...O.yAxis,...I.xAxis},O.xAxis={...O.xAxis,...I.yAxis};else if(O.yAxis[0]={...O.yAxis[0],...I.yAxis},O.xAxis={...O.xAxis,...I.xAxis},U&&(O.yAxis[1]={...O.yAxis[1],show:!0},["line","bar","scatter"].includes(Je)))for(let ze=0;ze<_;ze++)O.series[h+ze].type=Je;return ne&&(O.axisPointer={triggerEmphasis:!1}),O})}),i.$$set=O=>{"y"in O&&t(3,N=O.y),"y2"in O&&t(4,U=O.y2),"series"in O&&t(5,$=O.series),"options"in O&&t(12,q=O.options),"name"in O&&t(6,ee=O.name),"lineColor"in O&&t(13,re=O.lineColor),"lineWidth"in O&&t(14,G=O.lineWidth),"lineType"in O&&t(15,x=O.lineType),"lineOpacity"in O&&t(16,_e=O.lineOpacity),"markers"in O&&t(7,Se=O.markers),"markerShape"in O&&t(17,Ae=O.markerShape),"markerSize"in O&&t(18,Y=O.markerSize),"labels"in O&&t(8,ne=O.labels),"labelSize"in O&&t(19,we=O.labelSize),"labelPosition"in O&&t(9,De=O.labelPosition),"labelColor"in O&&t(20,he=O.labelColor),"labelFmt"in O&&t(21,Be=O.labelFmt),"yLabelFmt"in O&&t(22,me=O.yLabelFmt),"y2LabelFmt"in O&&t(23,Ee=O.y2LabelFmt),"y2SeriesType"in O&&t(24,Je=O.y2SeriesType),"showAllLabels"in O&&t(10,ge=O.showAllLabels),"handleMissing"in O&&t(25,Me=O.handleMissing),"step"in O&&t(11,Ce=O.step),"stepPosition"in O&&t(26,Ge=O.stepPosition),"seriesOrder"in O&&t(27,Ne=O.seriesOrder),"seriesLabelFmt"in O&&t(28,Re=O.seriesLabelFmt)},i.$$.update=()=>{if(i.$$.dirty[0]&8192&&K(t(1,l=W(re))),i.$$.dirty[0]&128&&t(7,Se=tt(Se)),i.$$.dirty[0]&256&&t(8,ne=tt(ne)),i.$$.dirty[0]&1048576&&H(t(0,s=W(he))),i.$$.dirty[0]&1024&&t(10,ge=tt(ge)),i.$$.dirty[0]&2048&&t(11,Ce=tt(Ce)),i.$$.dirty[1]&32768&&t(41,r=D.data),i.$$.dirty[1]&32768&&t(40,n=D.x),i.$$.dirty[0]&8|i.$$.dirty[1]&32768&&t(3,N=v?N:D.y),i.$$.dirty[0]&16|i.$$.dirty[1]&32768&&t(4,U=le?U:D.y2),i.$$.dirty[1]&32768&&t(34,a=D.swapXY),i.$$.dirty[1]&32768&&t(43,o=D.yFormat),i.$$.dirty[1]&32768&&t(42,f=D.y2Format),i.$$.dirty[1]&32768&&t(32,h=D.yCount),i.$$.dirty[1]&32768&&t(33,_=D.y2Count),i.$$.dirty[1]&32768&&t(35,g=D.xType),i.$$.dirty[1]&32768&&t(38,S=D.xMismatch),i.$$.dirty[1]&32768&&t(37,k=D.columnSummary),i.$$.dirty[0]&32|i.$$.dirty[1]&32768&&t(5,$=de?$:D.series),i.$$.dirty[0]&104|i.$$.dirty[1]&1600)if(!$&&typeof N!="object")t(6,ee=ee??zt(N,k[N].title));else try{t(41,r=Al(r,n,N,$))}catch(O){console.warn("Failed to complete data",{e:O}),t(41,r=[])}if(i.$$.dirty[0]&33554472|i.$$.dirty[1]&1536&&Me==="zero")try{t(41,r=Al(r,n,N,$,!0))}catch(O){console.warn("Failed to complete data",{e:O}),t(41,r=[])}i.$$.dirty[0]&512|i.$$.dirty[1]&8&&t(9,De=(a?be[De]:Oe[De])??We),i.$$.dirty[0]&1712312192|i.$$.dirty[1]&30735&&t(39,d={type:"line",label:{show:ne,formatter(O){return O.value[a?0:1]===0?"":ft(O.value[a?0:1],[ye??Le??o,Te??Le??f][Mi(O.componentIndex,h,_)])},fontSize:we,color:j,position:De,padding:3},labelLayout:{hideOverlap:!ge},connectNulls:Me==="connect",emphasis:{focus:"series",endLabel:{show:!1},lineStyle:{opacity:1,width:3}},lineStyle:{width:parseInt(G),type:x,opacity:_e},itemStyle:{color:z,opacity:_e},showSymbol:ne||Se,symbol:Ae,symbolSize:ne&&!Se?0:Y,step:Ce?Ge:!1}),i.$$.dirty[0]&402653304|i.$$.dirty[1]&1992&&t(36,A=Gs(r,n,N,$,a,d,ee,S,k,Ne,void 0,void 0,U,Re)),i.$$.dirty[1]&32&&m.update(O=>(O.series.push(...A),O.legend.data.push(...A.map(ze=>ze.name.toString())),O)),i.$$.dirty[0]&4096&&q&&m.update(O=>({...O,...q})),i.$$.dirty[1]&16&&(I={yAxis:{boundaryGap:["0%","1%"]},xAxis:{boundaryGap:[g==="time"?"2%":"0%","2%"]}})},[s,l,P,N,U,$,ee,Se,ne,De,ge,Ce,q,re,G,x,_e,Ae,Y,we,he,Be,me,Ee,Je,Me,Ge,Ne,Re,Le,ye,Te,h,_,a,g,A,k,S,d,n,r,f,o,z,j,D]}class ao extends ht{constructor(e){super(),_t(this,e,oo,null,dt,{y:3,y2:4,series:5,options:12,name:6,lineColor:13,lineWidth:14,lineType:15,lineOpacity:16,markers:7,markerShape:17,markerSize:18,labels:8,labelSize:19,labelPosition:9,labelColor:20,labelFmt:21,yLabelFmt:22,y2LabelFmt:23,y2SeriesType:24,showAllLabels:10,handleMissing:25,step:11,stepPosition:26,seriesOrder:27,seriesLabelFmt:28},null,[-1,-1])}}function uo(i){let e,t,l;e=new ao({props:{lineColor:i[73],lineWidth:i[38],lineOpacity:i[37],lineType:i[36],markers:i[40],markerShape:i[41],markerSize:i[42],handleMissing:i[43],step:i[44],stepPosition:i[45],labels:i[47],labelSize:i[48],labelPosition:i[49],labelColor:i[71],labelFmt:i[50],yLabelFmt:i[51],y2LabelFmt:i[52],showAllLabels:i[53],y2SeriesType:i[8],seriesOrder:i[62],seriesLabelFmt:i[64]}});const s=i[80].default,r=Rl(s,i,i[81],null);return{c(){fe(e.$$.fragment),t=Z(),r&&r.c()},l(n){ue(e.$$.fragment,n),t=Q(n),r&&r.l(n)},m(n,a){ae(e,n,a),L(n,t,a),r&&r.m(n,a),l=!0},p(n,a){const o={};a[2]&2048&&(o.lineColor=n[73]),a[1]&128&&(o.lineWidth=n[38]),a[1]&64&&(o.lineOpacity=n[37]),a[1]&32&&(o.lineType=n[36]),a[1]&512&&(o.markers=n[40]),a[1]&1024&&(o.markerShape=n[41]),a[1]&2048&&(o.markerSize=n[42]),a[1]&4096&&(o.handleMissing=n[43]),a[1]&8192&&(o.step=n[44]),a[1]&16384&&(o.stepPosition=n[45]),a[1]&65536&&(o.labels=n[47]),a[1]&131072&&(o.labelSize=n[48]),a[1]&262144&&(o.labelPosition=n[49]),a[2]&512&&(o.labelColor=n[71]),a[1]&524288&&(o.labelFmt=n[50]),a[1]&1048576&&(o.yLabelFmt=n[51]),a[1]&2097152&&(o.y2LabelFmt=n[52]),a[1]&4194304&&(o.showAllLabels=n[53]),a[0]&256&&(o.y2SeriesType=n[8]),a[2]&1&&(o.seriesOrder=n[62]),a[2]&4&&(o.seriesLabelFmt=n[64]),e.$set(o),r&&r.p&&(!l||a[2]&524288)&&Fl(r,s,n,n[81],l?zl(s,n[81],a,null):Nl(n[81]),null)},i(n){l||(C(e.$$.fragment,n),C(r,n),l=!0)},o(n){R(e.$$.fragment,n),R(r,n),l=!1},d(n){n&&c(t),oe(e,n),r&&r.d(n)}}}function fo(i){let e,t;return e=new ps({props:{data:i[0],x:i[1],y:i[2],y2:i[3],xFmt:i[10],yFmt:i[9],y2Fmt:i[11],series:i[4],xType:i[5],yLog:i[6],yLogBase:i[7],legend:i[14],xAxisTitle:i[15],yAxisTitle:i[16],y2AxisTitle:i[17],xGridlines:i[18],yGridlines:i[19],y2Gridlines:i[20],xAxisLabels:i[21],yAxisLabels:i[22],y2AxisLabels:i[23],xBaseline:i[24],yBaseline:i[25],y2Baseline:i[26],xTickMarks:i[27],yTickMarks:i[28],y2TickMarks:i[29],yAxisColor:i[70],y2AxisColor:i[69],yMin:i[30],yMax:i[31],yScale:i[32],y2Min:i[33],y2Max:i[34],y2Scale:i[35],title:i[12],subtitle:i[13],chartType:"Line Chart",sort:i[46],chartAreaHeight:i[39],colorPalette:i[72],echartsOptions:i[54],seriesOptions:i[55],printEchartsConfig:i[56],emptySet:i[57],emptyMessage:i[58],renderer:i[59],downloadableData:i[60],downloadableImage:i[61],connectGroup:i[63],seriesColors:i[68],leftPadding:i[65],rightPadding:i[66],xLabelWrap:i[67],$$slots:{default:[uo]},$$scope:{ctx:i}}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&1&&(r.data=l[0]),s[0]&2&&(r.x=l[1]),s[0]&4&&(r.y=l[2]),s[0]&8&&(r.y2=l[3]),s[0]&1024&&(r.xFmt=l[10]),s[0]&512&&(r.yFmt=l[9]),s[0]&2048&&(r.y2Fmt=l[11]),s[0]&16&&(r.series=l[4]),s[0]&32&&(r.xType=l[5]),s[0]&64&&(r.yLog=l[6]),s[0]&128&&(r.yLogBase=l[7]),s[0]&16384&&(r.legend=l[14]),s[0]&32768&&(r.xAxisTitle=l[15]),s[0]&65536&&(r.yAxisTitle=l[16]),s[0]&131072&&(r.y2AxisTitle=l[17]),s[0]&262144&&(r.xGridlines=l[18]),s[0]&524288&&(r.yGridlines=l[19]),s[0]&1048576&&(r.y2Gridlines=l[20]),s[0]&2097152&&(r.xAxisLabels=l[21]),s[0]&4194304&&(r.yAxisLabels=l[22]),s[0]&8388608&&(r.y2AxisLabels=l[23]),s[0]&16777216&&(r.xBaseline=l[24]),s[0]&33554432&&(r.yBaseline=l[25]),s[0]&67108864&&(r.y2Baseline=l[26]),s[0]&134217728&&(r.xTickMarks=l[27]),s[0]&268435456&&(r.yTickMarks=l[28]),s[0]&536870912&&(r.y2TickMarks=l[29]),s[2]&256&&(r.yAxisColor=l[70]),s[2]&128&&(r.y2AxisColor=l[69]),s[0]&1073741824&&(r.yMin=l[30]),s[1]&1&&(r.yMax=l[31]),s[1]&2&&(r.yScale=l[32]),s[1]&4&&(r.y2Min=l[33]),s[1]&8&&(r.y2Max=l[34]),s[1]&16&&(r.y2Scale=l[35]),s[0]&4096&&(r.title=l[12]),s[0]&8192&&(r.subtitle=l[13]),s[1]&32768&&(r.sort=l[46]),s[1]&256&&(r.chartAreaHeight=l[39]),s[2]&1024&&(r.colorPalette=l[72]),s[1]&8388608&&(r.echartsOptions=l[54]),s[1]&16777216&&(r.seriesOptions=l[55]),s[1]&33554432&&(r.printEchartsConfig=l[56]),s[1]&67108864&&(r.emptySet=l[57]),s[1]&134217728&&(r.emptyMessage=l[58]),s[1]&268435456&&(r.renderer=l[59]),s[1]&536870912&&(r.downloadableData=l[60]),s[1]&1073741824&&(r.downloadableImage=l[61]),s[2]&2&&(r.connectGroup=l[63]),s[2]&64&&(r.seriesColors=l[68]),s[2]&8&&(r.leftPadding=l[65]),s[2]&16&&(r.rightPadding=l[66]),s[2]&32&&(r.xLabelWrap=l[67]),s[0]&256|s[1]&8355552|s[2]&526853&&(r.$$scope={dirty:s,ctx:l}),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function ho(i,e,t){let l,s,r,n,a,o,{$$slots:f={},$$scope:h}=e;const{resolveColor:_,resolveColorsObject:g,resolveColorPalette:S}=Et();let{data:k=void 0}=e,{x:d=void 0}=e,{y:A=void 0}=e,{y2:I=void 0}=e,{series:z=void 0}=e,{xType:F=void 0}=e,{yLog:K=void 0}=e,{yLogBase:j=void 0}=e,{y2SeriesType:p=void 0}=e,{yFmt:H=void 0}=e,{xFmt:D=void 0}=e,{y2Fmt:P=void 0}=e,{title:m=void 0}=e,{subtitle:W=void 0}=e,{legend:N=void 0}=e,{xAxisTitle:v=void 0}=e,{yAxisTitle:U=I?"true":void 0}=e,{y2AxisTitle:le=I?"true":void 0}=e,{xGridlines:$=void 0}=e,{yGridlines:de=void 0}=e,{y2Gridlines:q=void 0}=e,{xAxisLabels:ee=void 0}=e,{yAxisLabels:re=void 0}=e,{y2AxisLabels:G=void 0}=e,{xBaseline:x=void 0}=e,{yBaseline:_e=void 0}=e,{y2Baseline:Se=void 0}=e,{xTickMarks:Ae=void 0}=e,{yTickMarks:Y=void 0}=e,{y2TickMarks:ne=void 0}=e,{yMin:we=void 0}=e,{yMax:De=void 0}=e,{yScale:he=void 0}=e,{y2Min:Be=void 0}=e,{y2Max:Le=void 0}=e,{y2Scale:me=void 0}=e,{lineColor:ye=void 0}=e,{lineType:Ee=void 0}=e,{lineOpacity:Te=void 0}=e,{lineWidth:Je=void 0}=e,{chartAreaHeight:ge=void 0}=e,{markers:Me=void 0}=e,{markerShape:Ce=void 0}=e,{markerSize:Ge=void 0}=e,{handleMissing:Ne=void 0}=e,{step:Re=void 0}=e,{stepPosition:Oe=void 0}=e,{sort:be=void 0}=e,{colorPalette:We="default"}=e,{labels:O=void 0}=e,{labelSize:ze=void 0}=e,{labelPosition:et=void 0}=e,{labelColor:Ie=void 0}=e,{labelFmt:ve=void 0}=e,{yLabelFmt:st=void 0}=e,{y2LabelFmt:je=void 0}=e,{showAllLabels:rt=void 0}=e,{yAxisColor:M=void 0}=e,{y2AxisColor:te=void 0}=e,{echartsOptions:$e=void 0}=e,{seriesOptions:Fe=void 0}=e,{printEchartsConfig:Ye=!1}=e,{emptySet:Pe=void 0}=e,{emptyMessage:qe=void 0}=e,{renderer:Ve=void 0}=e,{downloadableData:Ue=void 0}=e,{downloadableImage:Xe=void 0}=e,{seriesColors:ke=void 0}=e,{seriesOrder:Ke=void 0}=e,{connectGroup:xe=void 0}=e,{seriesLabelFmt:u=void 0}=e,{leftPadding:E=void 0}=e,{rightPadding:bt=void 0}=e,{xLabelWrap:at=void 0}=e;return i.$$set=y=>{"data"in y&&t(0,k=y.data),"x"in y&&t(1,d=y.x),"y"in y&&t(2,A=y.y),"y2"in y&&t(3,I=y.y2),"series"in y&&t(4,z=y.series),"xType"in y&&t(5,F=y.xType),"yLog"in y&&t(6,K=y.yLog),"yLogBase"in y&&t(7,j=y.yLogBase),"y2SeriesType"in y&&t(8,p=y.y2SeriesType),"yFmt"in y&&t(9,H=y.yFmt),"xFmt"in y&&t(10,D=y.xFmt),"y2Fmt"in y&&t(11,P=y.y2Fmt),"title"in y&&t(12,m=y.title),"subtitle"in y&&t(13,W=y.subtitle),"legend"in y&&t(14,N=y.legend),"xAxisTitle"in y&&t(15,v=y.xAxisTitle),"yAxisTitle"in y&&t(16,U=y.yAxisTitle),"y2AxisTitle"in y&&t(17,le=y.y2AxisTitle),"xGridlines"in y&&t(18,$=y.xGridlines),"yGridlines"in y&&t(19,de=y.yGridlines),"y2Gridlines"in y&&t(20,q=y.y2Gridlines),"xAxisLabels"in y&&t(21,ee=y.xAxisLabels),"yAxisLabels"in y&&t(22,re=y.yAxisLabels),"y2AxisLabels"in y&&t(23,G=y.y2AxisLabels),"xBaseline"in y&&t(24,x=y.xBaseline),"yBaseline"in y&&t(25,_e=y.yBaseline),"y2Baseline"in y&&t(26,Se=y.y2Baseline),"xTickMarks"in y&&t(27,Ae=y.xTickMarks),"yTickMarks"in y&&t(28,Y=y.yTickMarks),"y2TickMarks"in y&&t(29,ne=y.y2TickMarks),"yMin"in y&&t(30,we=y.yMin),"yMax"in y&&t(31,De=y.yMax),"yScale"in y&&t(32,he=y.yScale),"y2Min"in y&&t(33,Be=y.y2Min),"y2Max"in y&&t(34,Le=y.y2Max),"y2Scale"in y&&t(35,me=y.y2Scale),"lineColor"in y&&t(74,ye=y.lineColor),"lineType"in y&&t(36,Ee=y.lineType),"lineOpacity"in y&&t(37,Te=y.lineOpacity),"lineWidth"in y&&t(38,Je=y.lineWidth),"chartAreaHeight"in y&&t(39,ge=y.chartAreaHeight),"markers"in y&&t(40,Me=y.markers),"markerShape"in y&&t(41,Ce=y.markerShape),"markerSize"in y&&t(42,Ge=y.markerSize),"handleMissing"in y&&t(43,Ne=y.handleMissing),"step"in y&&t(44,Re=y.step),"stepPosition"in y&&t(45,Oe=y.stepPosition),"sort"in y&&t(46,be=y.sort),"colorPalette"in y&&t(75,We=y.colorPalette),"labels"in y&&t(47,O=y.labels),"labelSize"in y&&t(48,ze=y.labelSize),"labelPosition"in y&&t(49,et=y.labelPosition),"labelColor"in y&&t(76,Ie=y.labelColor),"labelFmt"in y&&t(50,ve=y.labelFmt),"yLabelFmt"in y&&t(51,st=y.yLabelFmt),"y2LabelFmt"in y&&t(52,je=y.y2LabelFmt),"showAllLabels"in y&&t(53,rt=y.showAllLabels),"yAxisColor"in y&&t(77,M=y.yAxisColor),"y2AxisColor"in y&&t(78,te=y.y2AxisColor),"echartsOptions"in y&&t(54,$e=y.echartsOptions),"seriesOptions"in y&&t(55,Fe=y.seriesOptions),"printEchartsConfig"in y&&t(56,Ye=y.printEchartsConfig),"emptySet"in y&&t(57,Pe=y.emptySet),"emptyMessage"in y&&t(58,qe=y.emptyMessage),"renderer"in y&&t(59,Ve=y.renderer),"downloadableData"in y&&t(60,Ue=y.downloadableData),"downloadableImage"in y&&t(61,Xe=y.downloadableImage),"seriesColors"in y&&t(79,ke=y.seriesColors),"seriesOrder"in y&&t(62,Ke=y.seriesOrder),"connectGroup"in y&&t(63,xe=y.connectGroup),"seriesLabelFmt"in y&&t(64,u=y.seriesLabelFmt),"leftPadding"in y&&t(65,E=y.leftPadding),"rightPadding"in y&&t(66,bt=y.rightPadding),"xLabelWrap"in y&&t(67,at=y.xLabelWrap),"$$scope"in y&&t(81,h=y.$$scope)},i.$$.update=()=>{i.$$.dirty[2]&4096&&t(73,l=_(ye)),i.$$.dirty[2]&8192&&t(72,s=S(We)),i.$$.dirty[2]&16384&&t(71,r=_(Ie)),i.$$.dirty[2]&32768&&t(70,n=_(M)),i.$$.dirty[2]&65536&&t(69,a=_(te)),i.$$.dirty[2]&131072&&t(68,o=g(ke))},[k,d,A,I,z,F,K,j,p,H,D,P,m,W,N,v,U,le,$,de,q,ee,re,G,x,_e,Se,Ae,Y,ne,we,De,he,Be,Le,me,Ee,Te,Je,ge,Me,Ce,Ge,Ne,Re,Oe,be,O,ze,et,ve,st,je,rt,$e,Fe,Ye,Pe,qe,Ve,Ue,Xe,Ke,xe,u,E,bt,at,o,a,n,r,s,l,ye,We,Ie,M,te,ke,f,h]}class jt extends ht{constructor(e){super(),_t(this,e,ho,fo,dt,{data:0,x:1,y:2,y2:3,series:4,xType:5,yLog:6,yLogBase:7,y2SeriesType:8,yFmt:9,xFmt:10,y2Fmt:11,title:12,subtitle:13,legend:14,xAxisTitle:15,yAxisTitle:16,y2AxisTitle:17,xGridlines:18,yGridlines:19,y2Gridlines:20,xAxisLabels:21,yAxisLabels:22,y2AxisLabels:23,xBaseline:24,yBaseline:25,y2Baseline:26,xTickMarks:27,yTickMarks:28,y2TickMarks:29,yMin:30,yMax:31,yScale:32,y2Min:33,y2Max:34,y2Scale:35,lineColor:74,lineType:36,lineOpacity:37,lineWidth:38,chartAreaHeight:39,markers:40,markerShape:41,markerSize:42,handleMissing:43,step:44,stepPosition:45,sort:46,colorPalette:75,labels:47,labelSize:48,labelPosition:49,labelColor:76,labelFmt:50,yLabelFmt:51,y2LabelFmt:52,showAllLabels:53,yAxisColor:77,y2AxisColor:78,echartsOptions:54,seriesOptions:55,printEchartsConfig:56,emptySet:57,emptyMessage:58,renderer:59,downloadableData:60,downloadableImage:61,seriesColors:79,seriesOrder:62,connectGroup:63,seriesLabelFmt:64,leftPadding:65,rightPadding:66,xLabelWrap:67},null,[-1,-1,-1])}}function _o(i){let e,t=pe.title+"",l;return{c(){e=X("h1"),l=Ze(t),this.h()},l(s){e=V(s,"H1",{class:!0});var r=se(e);l=Qe(r,t),r.forEach(c),this.h()},h(){T(e,"class","title")},m(s,r){L(s,e,r),J(e,l)},p:ce,d(s){s&&c(e)}}}function co(i){return{c(){this.h()},l(e){this.h()},h(){document.title="Evidence"},m:ce,p:ce,d:ce}}function mo(i){let e,t,l,s,r;return document.title=e=pe.title,{c(){t=Z(),l=X("meta"),s=Z(),r=X("meta"),this.h()},l(n){t=Q(n),l=V(n,"META",{property:!0,content:!0}),s=Q(n),r=V(n,"META",{name:!0,content:!0}),this.h()},h(){var n,a;T(l,"property","og:title"),T(l,"content",((n=pe.og)==null?void 0:n.title)??pe.title),T(r,"name","twitter:title"),T(r,"content",((a=pe.og)==null?void 0:a.title)??pe.title)},m(n,a){L(n,t,a),L(n,l,a),L(n,s,a),L(n,r,a)},p(n,a){a&0&&e!==(e=pe.title)&&(document.title=e)},d(n){n&&(c(t),c(l),c(s),c(r))}}}function yo(i){var r,n;let e,t,l=(pe.description||((r=pe.og)==null?void 0:r.description))&&bo(),s=((n=pe.og)==null?void 0:n.image)&&go();return{c(){l&&l.c(),e=Z(),s&&s.c(),t=ut()},l(a){l&&l.l(a),e=Q(a),s&&s.l(a),t=ut()},m(a,o){l&&l.m(a,o),L(a,e,o),s&&s.m(a,o),L(a,t,o)},p(a,o){var f,h;(pe.description||(f=pe.og)!=null&&f.description)&&l.p(a,o),(h=pe.og)!=null&&h.image&&s.p(a,o)},d(a){a&&(c(e),c(t)),l&&l.d(a),s&&s.d(a)}}}function bo(i){let e,t,l,s,r;return{c(){e=X("meta"),t=Z(),l=X("meta"),s=Z(),r=X("meta"),this.h()},l(n){e=V(n,"META",{name:!0,content:!0}),t=Q(n),l=V(n,"META",{property:!0,content:!0}),s=Q(n),r=V(n,"META",{name:!0,content:!0}),this.h()},h(){var n,a,o;T(e,"name","description"),T(e,"content",pe.description??((n=pe.og)==null?void 0:n.description)),T(l,"property","og:description"),T(l,"content",((a=pe.og)==null?void 0:a.description)??pe.description),T(r,"name","twitter:description"),T(r,"content",((o=pe.og)==null?void 0:o.description)??pe.description)},m(n,a){L(n,e,a),L(n,t,a),L(n,l,a),L(n,s,a),L(n,r,a)},p:ce,d(n){n&&(c(e),c(t),c(l),c(s),c(r))}}}function go(i){let e,t,l;return{c(){e=X("meta"),t=Z(),l=X("meta"),this.h()},l(s){e=V(s,"META",{property:!0,content:!0}),t=Q(s),l=V(s,"META",{name:!0,content:!0}),this.h()},h(){var s,r;T(e,"property","og:image"),T(e,"content",Wi((s=pe.og)==null?void 0:s.image)),T(l,"name","twitter:image"),T(l,"content",Wi((r=pe.og)==null?void 0:r.image))},m(s,r){L(s,e,r),L(s,t,r),L(s,l,r)},p:ce,d(s){s&&(c(e),c(t),c(l))}}}function ks(i){let e,t;return e=new Lt({props:{queryID:"dashboard_summary",queryResult:i[0]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&1&&(r.queryResult=l[0]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function ws(i){let e,t;return e=new Lt({props:{queryID:"household_size_totals",queryResult:i[1]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&2&&(r.queryResult=l[1]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Ss(i){let e,t;return e=new Lt({props:{queryID:"estimated_individuals_over_time",queryResult:i[2]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&4&&(r.queryResult=l[2]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Ts(i){let e,t;return e=new Lt({props:{queryID:"household_size_weekend_comparison",queryResult:i[3]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&8&&(r.queryResult=l[3]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Cs(i){let e,t;return e=new Lt({props:{queryID:"household_size_by_day",queryResult:i[4]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&16&&(r.queryResult=l[4]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function As(i){let e,t;return e=new Lt({props:{queryID:"household_mix_over_time",queryResult:i[5]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&32&&(r.queryResult=l[5]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Es(i){let e,t;return e=new Lt({props:{queryID:"large_households_over_time",queryResult:i[6]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&64&&(r.queryResult=l[6]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Ls(i){let e,t;return e=new Lt({props:{queryID:"top_household_days",queryResult:i[7]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&128&&(r.queryResult=l[7]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Os(i){let e,t;return e=new Lt({props:{queryID:"top_large_household_days",queryResult:i[8]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&256&&(r.queryResult=l[8]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Is(i){let e,t;return e=new Lt({props:{queryID:"household_size_distribution",queryResult:i[9]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,s){ae(e,l,s),t=!0},p(l,s){const r={};s[0]&512&&(r.queryResult=l[9]),e.$set(r)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function ko(i){let e,t,l,s,r,n,a,o,f,h,_,g,S,k,d,A,I,z='<a href="#overall-demand">Overall Demand</a>',F,K,j,p,H,D,P,m,W="Estimated individuals = sum of household size times household count at that size.",N,v,U='<a href="#saturday-vs-sunday">Saturday vs Sunday</a>',le,$,de,q,ee,re,G,x,_e='<a href="#household-mix">Household Mix</a>',Se,Ae,Y,ne,we,De,he,Be='<a href="#large-household-watch">Large Household Watch</a>',Le,me,ye,Ee,Te,Je,ge,Me='<a href="#busiest-days">Busiest Days</a>',Ce,Ge,Ne,Re,Oe,be,We,O,ze='<a href="#audit-detail">Audit Detail</a>',et,Ie,ve,st,je=typeof pe<"u"&&pe.title&&pe.hide_title!==!0&&_o();function rt(u,E){return typeof pe<"u"&&pe.title?mo:co}let te=rt()(i),$e=typeof pe=="object"&&yo(),Fe=i[0]&&ks(i);a=new Sl({props:{data:i[0],column:"reports_loaded",title:"Reports Loaded"}}),f=new Sl({props:{data:i[0],column:"date_range",title:"Date Range"}}),_=new Sl({props:{data:i[0],column:"latest_saturday_households",title:"Latest Saturday"}}),S=new Sl({props:{data:i[0],column:"latest_sunday_households",title:"Latest Sunday"}}),d=new Sl({props:{data:i[0],column:"avg_4wk_households",title:"4-Week Avg",fmt:"num1"}});let Ye=i[1]&&ws(i);j=new jt({props:{data:i[1],title:"Total Households Over Time",x:"report_day",xType:"date",y:"households"}});let Pe=i[2]&&Ss(i);D=new jt({props:{data:i[2],title:"Estimated Individuals Represented Over Time",x:"report_day",xType:"date",y:"estimated_individuals"}});let qe=i[3]&&Ts(i);de=new jt({props:{data:i[3],title:"Saturday vs Sunday Household Size Total",x:"weekend_start",xType:"date",y:"households",series:"day_name",legend:"true",markers:"true"}});let Ve=i[4]&&Cs(i);re=new Xn({props:{data:i[4],title:"Average Households by Day",x:"day_name",y:"avg_households"}});let Ue=i[5]&&As(i);Y=new jt({props:{data:i[5],title:"Household Mix Raw Counts",x:"report_day",xType:"date",y:"households",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}}),we=new jt({props:{data:i[5],title:"Household Mix 4-Week Rolling Average",x:"report_day",xType:"date",y:"rolling_4wk_households",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}});let Xe=i[6]&&Es(i);ye=new jt({props:{data:i[6],title:"Large Households 7+ Over Time",x:"report_day",xType:"date",y:"households",lineColor:"#CC79A7",markers:"true"}}),Te=new jt({props:{data:i[6],title:"Large Households 7+ 4-Week Rolling Average",x:"report_day",xType:"date",y:"rolling_4wk_households",lineColor:"#CC79A7"}});let ke=i[7]&&Ls(i);Ne=new yi({props:{data:i[7]}});let Ke=i[8]&&Os(i);be=new yi({props:{data:i[8]}});let xe=i[9]&&Is(i);return ve=new yi({props:{data:i[9],sort:"report_date asc"}}),{c(){je&&je.c(),e=Z(),te.c(),t=X("meta"),l=X("meta"),$e&&$e.c(),s=ut(),r=Z(),Fe&&Fe.c(),n=Z(),fe(a.$$.fragment),o=Z(),fe(f.$$.fragment),h=Z(),fe(_.$$.fragment),g=Z(),fe(S.$$.fragment),k=Z(),fe(d.$$.fragment),A=Z(),I=X("h2"),I.innerHTML=z,F=Z(),Ye&&Ye.c(),K=Z(),fe(j.$$.fragment),p=Z(),Pe&&Pe.c(),H=Z(),fe(D.$$.fragment),P=Z(),m=X("p"),m.textContent=W,N=Z(),v=X("h2"),v.innerHTML=U,le=Z(),qe&&qe.c(),$=Z(),fe(de.$$.fragment),q=Z(),Ve&&Ve.c(),ee=Z(),fe(re.$$.fragment),G=Z(),x=X("h2"),x.innerHTML=_e,Se=Z(),Ue&&Ue.c(),Ae=Z(),fe(Y.$$.fragment),ne=Z(),fe(we.$$.fragment),De=Z(),he=X("h2"),he.innerHTML=Be,Le=Z(),Xe&&Xe.c(),me=Z(),fe(ye.$$.fragment),Ee=Z(),fe(Te.$$.fragment),Je=Z(),ge=X("h2"),ge.innerHTML=Me,Ce=Z(),ke&&ke.c(),Ge=Z(),fe(Ne.$$.fragment),Re=Z(),Ke&&Ke.c(),Oe=Z(),fe(be.$$.fragment),We=Z(),O=X("h2"),O.innerHTML=ze,et=Z(),xe&&xe.c(),Ie=Z(),fe(ve.$$.fragment),this.h()},l(u){je&&je.l(u),e=Q(u);const E=Js("svelte-2igo1p",document.head);te.l(E),t=V(E,"META",{name:!0,content:!0}),l=V(E,"META",{name:!0,content:!0}),$e&&$e.l(E),s=ut(),E.forEach(c),r=Q(u),Fe&&Fe.l(u),n=Q(u),ue(a.$$.fragment,u),o=Q(u),ue(f.$$.fragment,u),h=Q(u),ue(_.$$.fragment,u),g=Q(u),ue(S.$$.fragment,u),k=Q(u),ue(d.$$.fragment,u),A=Q(u),I=V(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),gt(I)!=="svelte-1615bps"&&(I.innerHTML=z),F=Q(u),Ye&&Ye.l(u),K=Q(u),ue(j.$$.fragment,u),p=Q(u),Pe&&Pe.l(u),H=Q(u),ue(D.$$.fragment,u),P=Q(u),m=V(u,"P",{class:!0,"data-svelte-h":!0}),gt(m)!=="svelte-a5p4uo"&&(m.textContent=W),N=Q(u),v=V(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),gt(v)!=="svelte-qd0o8q"&&(v.innerHTML=U),le=Q(u),qe&&qe.l(u),$=Q(u),ue(de.$$.fragment,u),q=Q(u),Ve&&Ve.l(u),ee=Q(u),ue(re.$$.fragment,u),G=Q(u),x=V(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),gt(x)!=="svelte-181db9f"&&(x.innerHTML=_e),Se=Q(u),Ue&&Ue.l(u),Ae=Q(u),ue(Y.$$.fragment,u),ne=Q(u),ue(we.$$.fragment,u),De=Q(u),he=V(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),gt(he)!=="svelte-1y5qdhr"&&(he.innerHTML=Be),Le=Q(u),Xe&&Xe.l(u),me=Q(u),ue(ye.$$.fragment,u),Ee=Q(u),ue(Te.$$.fragment,u),Je=Q(u),ge=V(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),gt(ge)!=="svelte-r9hqfi"&&(ge.innerHTML=Me),Ce=Q(u),ke&&ke.l(u),Ge=Q(u),ue(Ne.$$.fragment,u),Re=Q(u),Ke&&Ke.l(u),Oe=Q(u),ue(be.$$.fragment,u),We=Q(u),O=V(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),gt(O)!=="svelte-198qw8s"&&(O.innerHTML=ze),et=Q(u),xe&&xe.l(u),Ie=Q(u),ue(ve.$$.fragment,u),this.h()},h(){T(t,"name","twitter:card"),T(t,"content","summary_large_image"),T(l,"name","twitter:site"),T(l,"content","@evidence_dev"),T(I,"class","markdown"),T(I,"id","overall-demand"),T(m,"class","markdown"),T(v,"class","markdown"),T(v,"id","saturday-vs-sunday"),T(x,"class","markdown"),T(x,"id","household-mix"),T(he,"class","markdown"),T(he,"id","large-household-watch"),T(ge,"class","markdown"),T(ge,"id","busiest-days"),T(O,"class","markdown"),T(O,"id","audit-detail")},m(u,E){je&&je.m(u,E),L(u,e,E),te.m(document.head,null),J(document.head,t),J(document.head,l),$e&&$e.m(document.head,null),J(document.head,s),L(u,r,E),Fe&&Fe.m(u,E),L(u,n,E),ae(a,u,E),L(u,o,E),ae(f,u,E),L(u,h,E),ae(_,u,E),L(u,g,E),ae(S,u,E),L(u,k,E),ae(d,u,E),L(u,A,E),L(u,I,E),L(u,F,E),Ye&&Ye.m(u,E),L(u,K,E),ae(j,u,E),L(u,p,E),Pe&&Pe.m(u,E),L(u,H,E),ae(D,u,E),L(u,P,E),L(u,m,E),L(u,N,E),L(u,v,E),L(u,le,E),qe&&qe.m(u,E),L(u,$,E),ae(de,u,E),L(u,q,E),Ve&&Ve.m(u,E),L(u,ee,E),ae(re,u,E),L(u,G,E),L(u,x,E),L(u,Se,E),Ue&&Ue.m(u,E),L(u,Ae,E),ae(Y,u,E),L(u,ne,E),ae(we,u,E),L(u,De,E),L(u,he,E),L(u,Le,E),Xe&&Xe.m(u,E),L(u,me,E),ae(ye,u,E),L(u,Ee,E),ae(Te,u,E),L(u,Je,E),L(u,ge,E),L(u,Ce,E),ke&&ke.m(u,E),L(u,Ge,E),ae(Ne,u,E),L(u,Re,E),Ke&&Ke.m(u,E),L(u,Oe,E),ae(be,u,E),L(u,We,E),L(u,O,E),L(u,et,E),xe&&xe.m(u,E),L(u,Ie,E),ae(ve,u,E),st=!0},p(u,E){typeof pe<"u"&&pe.title&&pe.hide_title!==!0&&je.p(u,E),te.p(u,E),typeof pe=="object"&&$e.p(u,E),u[0]?Fe?(Fe.p(u,E),E[0]&1&&C(Fe,1)):(Fe=ks(u),Fe.c(),C(Fe,1),Fe.m(n.parentNode,n)):Fe&&(lt(),R(Fe,1,1,()=>{Fe=null}),it());const bt={};E[0]&1&&(bt.data=u[0]),a.$set(bt);const at={};E[0]&1&&(at.data=u[0]),f.$set(at);const y={};E[0]&1&&(y.data=u[0]),_.$set(y);const b={};E[0]&1&&(b.data=u[0]),S.$set(b);const Bt={};E[0]&1&&(Bt.data=u[0]),d.$set(Bt),u[1]?Ye?(Ye.p(u,E),E[0]&2&&C(Ye,1)):(Ye=ws(u),Ye.c(),C(Ye,1),Ye.m(K.parentNode,K)):Ye&&(lt(),R(Ye,1,1,()=>{Ye=null}),it());const _l={};E[0]&2&&(_l.data=u[1]),j.$set(_l),u[2]?Pe?(Pe.p(u,E),E[0]&4&&C(Pe,1)):(Pe=Ss(u),Pe.c(),C(Pe,1),Pe.m(H.parentNode,H)):Pe&&(lt(),R(Pe,1,1,()=>{Pe=null}),it());const Zt={};E[0]&4&&(Zt.data=u[2]),D.$set(Zt),u[3]?qe?(qe.p(u,E),E[0]&8&&C(qe,1)):(qe=Ts(u),qe.c(),C(qe,1),qe.m($.parentNode,$)):qe&&(lt(),R(qe,1,1,()=>{qe=null}),it());const Jt={};E[0]&8&&(Jt.data=u[3]),de.$set(Jt),u[4]?Ve?(Ve.p(u,E),E[0]&16&&C(Ve,1)):(Ve=Cs(u),Ve.c(),C(Ve,1),Ve.m(ee.parentNode,ee)):Ve&&(lt(),R(Ve,1,1,()=>{Ve=null}),it());const Mt={};E[0]&16&&(Mt.data=u[4]),re.$set(Mt),u[5]?Ue?(Ue.p(u,E),E[0]&32&&C(Ue,1)):(Ue=As(u),Ue.c(),C(Ue,1),Ue.m(Ae.parentNode,Ae)):Ue&&(lt(),R(Ue,1,1,()=>{Ue=null}),it());const vl={};E[0]&32&&(vl.data=u[5]),Y.$set(vl);const He={};E[0]&32&&(He.data=u[5]),we.$set(He),u[6]?Xe?(Xe.p(u,E),E[0]&64&&C(Xe,1)):(Xe=Es(u),Xe.c(),C(Xe,1),Xe.m(me.parentNode,me)):Xe&&(lt(),R(Xe,1,1,()=>{Xe=null}),it());const Ut={};E[0]&64&&(Ut.data=u[6]),ye.$set(Ut);const Ht={};E[0]&64&&(Ht.data=u[6]),Te.$set(Ht),u[7]?ke?(ke.p(u,E),E[0]&128&&C(ke,1)):(ke=Ls(u),ke.c(),C(ke,1),ke.m(Ge.parentNode,Ge)):ke&&(lt(),R(ke,1,1,()=>{ke=null}),it());const Ot={};E[0]&128&&(Ot.data=u[7]),Ne.$set(Ot),u[8]?Ke?(Ke.p(u,E),E[0]&256&&C(Ke,1)):(Ke=Os(u),Ke.c(),C(Ke,1),Ke.m(Oe.parentNode,Oe)):Ke&&(lt(),R(Ke,1,1,()=>{Ke=null}),it());const xt={};E[0]&256&&(xt.data=u[8]),be.$set(xt),u[9]?xe?(xe.p(u,E),E[0]&512&&C(xe,1)):(xe=Is(u),xe.c(),C(xe,1),xe.m(Ie.parentNode,Ie)):xe&&(lt(),R(xe,1,1,()=>{xe=null}),it());const Rt={};E[0]&512&&(Rt.data=u[9]),ve.$set(Rt)},i(u){st||(C(Fe),C(a.$$.fragment,u),C(f.$$.fragment,u),C(_.$$.fragment,u),C(S.$$.fragment,u),C(d.$$.fragment,u),C(Ye),C(j.$$.fragment,u),C(Pe),C(D.$$.fragment,u),C(qe),C(de.$$.fragment,u),C(Ve),C(re.$$.fragment,u),C(Ue),C(Y.$$.fragment,u),C(we.$$.fragment,u),C(Xe),C(ye.$$.fragment,u),C(Te.$$.fragment,u),C(ke),C(Ne.$$.fragment,u),C(Ke),C(be.$$.fragment,u),C(xe),C(ve.$$.fragment,u),st=!0)},o(u){R(Fe),R(a.$$.fragment,u),R(f.$$.fragment,u),R(_.$$.fragment,u),R(S.$$.fragment,u),R(d.$$.fragment,u),R(Ye),R(j.$$.fragment,u),R(Pe),R(D.$$.fragment,u),R(qe),R(de.$$.fragment,u),R(Ve),R(re.$$.fragment,u),R(Ue),R(Y.$$.fragment,u),R(we.$$.fragment,u),R(Xe),R(ye.$$.fragment,u),R(Te.$$.fragment,u),R(ke),R(Ne.$$.fragment,u),R(Ke),R(be.$$.fragment,u),R(xe),R(ve.$$.fragment,u),st=!1},d(u){u&&(c(e),c(r),c(n),c(o),c(h),c(g),c(k),c(A),c(I),c(F),c(K),c(p),c(H),c(P),c(m),c(N),c(v),c(le),c($),c(q),c(ee),c(G),c(x),c(Se),c(Ae),c(ne),c(De),c(he),c(Le),c(me),c(Ee),c(Je),c(ge),c(Ce),c(Ge),c(Re),c(Oe),c(We),c(O),c(et),c(Ie)),je&&je.d(u),te.d(u),c(t),c(l),$e&&$e.d(u),c(s),Fe&&Fe.d(u),oe(a,u),oe(f,u),oe(_,u),oe(S,u),oe(d,u),Ye&&Ye.d(u),oe(j,u),Pe&&Pe.d(u),oe(D,u),qe&&qe.d(u),oe(de,u),Ve&&Ve.d(u),oe(re,u),Ue&&Ue.d(u),oe(Y,u),oe(we,u),Xe&&Xe.d(u),oe(ye,u),oe(Te,u),ke&&ke.d(u),oe(Ne,u),Ke&&Ke.d(u),oe(be,u),xe&&xe.d(u),oe(ve,u)}}}const pe={title:"Household Size"};function wo(i,e,t){let l,s;St(i,Bs,te=>t(52,l=te)),St(i,ji,te=>t(58,s=te));let{data:r}=e,{data:n={},customFormattingSettings:a,__db:o,inputs:f}=r;gi(ji,s="6666cd76f96956469e7be39d750cc7d9",s);let h=yr(Ci(f));xs(h.subscribe(te=>f=te)),ki(kr,{getCustomFormats:()=>a.customFormats||[]});const _=(te,$e)=>wr(o.query,te,{query_name:$e});br(_),l.params,$s(()=>!0);let g={initialData:void 0,initialError:void 0},S=nt`with totals as (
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
from totals`;n.dashboard_summary_data&&(n.dashboard_summary_data instanceof Error?g.initialError=n.dashboard_summary_data:g.initialData=n.dashboard_summary_data,n.dashboard_summary_columns&&(g.knownColumns=n.dashboard_summary_columns));let d,A=!1;const I=ct.createReactive({callback:te=>{t(0,d=te)},execFn:_},{id:"dashboard_summary",...g});I(k,{noResolve:S,...g}),globalThis[Symbol.for("dashboard_summary")]={get value(){return d}};let z={initialData:void 0,initialError:void 0},F=nt`select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day`,K=`select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day`;n.household_size_totals_data&&(n.household_size_totals_data instanceof Error?z.initialError=n.household_size_totals_data:z.initialData=n.household_size_totals_data,n.household_size_totals_columns&&(z.knownColumns=n.household_size_totals_columns));let j,p=!1;const H=ct.createReactive({callback:te=>{t(1,j=te)},execFn:_},{id:"household_size_totals",...z});H(K,{noResolve:F,...z}),globalThis[Symbol.for("household_size_totals")]={get value(){return j}};let D={initialData:void 0,initialError:void 0},P=nt`select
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
order by report_day`;n.estimated_individuals_over_time_data&&(n.estimated_individuals_over_time_data instanceof Error?D.initialError=n.estimated_individuals_over_time_data:D.initialData=n.estimated_individuals_over_time_data,n.estimated_individuals_over_time_columns&&(D.knownColumns=n.estimated_individuals_over_time_columns));let W,N=!1;const v=ct.createReactive({callback:te=>{t(2,W=te)},execFn:_},{id:"estimated_individuals_over_time",...D});v(m,{noResolve:P,...D}),globalThis[Symbol.for("estimated_individuals_over_time")]={get value(){return W}};let U={initialData:void 0,initialError:void 0},le=nt`with weekend_totals as (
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
order by weekend_start, day_name`;n.household_size_weekend_comparison_data&&(n.household_size_weekend_comparison_data instanceof Error?U.initialError=n.household_size_weekend_comparison_data:U.initialData=n.household_size_weekend_comparison_data,n.household_size_weekend_comparison_columns&&(U.knownColumns=n.household_size_weekend_comparison_columns));let de,q=!1;const ee=ct.createReactive({callback:te=>{t(3,de=te)},execFn:_},{id:"household_size_weekend_comparison",...U});ee($,{noResolve:le,...U}),globalThis[Symbol.for("household_size_weekend_comparison")]={get value(){return de}};let re={initialData:void 0,initialError:void 0},G=nt`select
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
order by day_name`,x=`select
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
order by day_name`;n.household_size_by_day_data&&(n.household_size_by_day_data instanceof Error?re.initialError=n.household_size_by_day_data:re.initialData=n.household_size_by_day_data,n.household_size_by_day_columns&&(re.knownColumns=n.household_size_by_day_columns));let _e,Se=!1;const Ae=ct.createReactive({callback:te=>{t(4,_e=te)},execFn:_},{id:"household_size_by_day",...re});Ae(x,{noResolve:G,...re}),globalThis[Symbol.for("household_size_by_day")]={get value(){return _e}};let Y={initialData:void 0,initialError:void 0},ne=nt`with bucketed as (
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
order by b.report_day, b.household_bucket`,we=`with bucketed as (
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
order by b.report_day, b.household_bucket`;n.household_mix_over_time_data&&(n.household_mix_over_time_data instanceof Error?Y.initialError=n.household_mix_over_time_data:Y.initialData=n.household_mix_over_time_data,n.household_mix_over_time_columns&&(Y.knownColumns=n.household_mix_over_time_columns));let De,he=!1;const Be=ct.createReactive({callback:te=>{t(5,De=te)},execFn:_},{id:"household_mix_over_time",...Y});Be(we,{noResolve:ne,...Y}),globalThis[Symbol.for("household_mix_over_time")]={get value(){return De}};let Le={initialData:void 0,initialError:void 0},me=nt`select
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
order by report_day`,ye=`select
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
order by report_day`;n.large_households_over_time_data&&(n.large_households_over_time_data instanceof Error?Le.initialError=n.large_households_over_time_data:Le.initialData=n.large_households_over_time_data,n.large_households_over_time_columns&&(Le.knownColumns=n.large_households_over_time_columns));let Ee,Te=!1;const Je=ct.createReactive({callback:te=>{t(6,Ee=te)},execFn:_},{id:"large_households_over_time",...Le});Je(ye,{noResolve:me,...Le}),globalThis[Symbol.for("large_households_over_time")]={get value(){return Ee}};let ge={initialData:void 0,initialError:void 0},Me=nt`select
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
limit 10`,Ce=`select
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
limit 10`;n.top_household_days_data&&(n.top_household_days_data instanceof Error?ge.initialError=n.top_household_days_data:ge.initialData=n.top_household_days_data,n.top_household_days_columns&&(ge.knownColumns=n.top_household_days_columns));let Ge,Ne=!1;const Re=ct.createReactive({callback:te=>{t(7,Ge=te)},execFn:_},{id:"top_household_days",...ge});Re(Ce,{noResolve:Me,...ge}),globalThis[Symbol.for("top_household_days")]={get value(){return Ge}};let Oe={initialData:void 0,initialError:void 0},be=nt`select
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
order by report_day)
order by large_households_7_plus desc, report_day desc
limit 10`,We=`select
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
order by report_day)
order by large_households_7_plus desc, report_day desc
limit 10`;n.top_large_household_days_data&&(n.top_large_household_days_data instanceof Error?Oe.initialError=n.top_large_household_days_data:Oe.initialData=n.top_large_household_days_data,n.top_large_household_days_columns&&(Oe.knownColumns=n.top_large_household_days_columns));let O,ze=!1;const et=ct.createReactive({callback:te=>{t(8,O=te)},execFn:_},{id:"top_large_household_days",...Oe});et(We,{noResolve:be,...Oe}),globalThis[Symbol.for("top_large_household_days")]={get value(){return O}};let Ie={initialData:void 0,initialError:void 0},ve=nt`select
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
order by report_date, section_title, household_size`,st=`select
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
order by report_date, section_title, household_size`;n.household_size_distribution_data&&(n.household_size_distribution_data instanceof Error?Ie.initialError=n.household_size_distribution_data:Ie.initialData=n.household_size_distribution_data,n.household_size_distribution_columns&&(Ie.knownColumns=n.household_size_distribution_columns));let je,rt=!1;const M=ct.createReactive({callback:te=>{t(9,je=te)},execFn:_},{id:"household_size_distribution",...Ie});return M(st,{noResolve:ve,...Ie}),globalThis[Symbol.for("household_size_distribution")]={get value(){return je}},i.$$set=te=>{"data"in te&&t(10,r=te.data)},i.$$.update=()=>{i.$$.dirty[0]&1024&&t(11,{data:n={},customFormattingSettings:a,__db:o}=r,n),i.$$.dirty[0]&2048&&gr.set(Object.keys(n).length>0),i.$$.dirty[1]&2097152&&l.params,i.$$.dirty[0]&61440&&(S||!A?S||(I(k,{noResolve:S,...g}),t(15,A=!0)):I(k,{noResolve:S})),i.$$.dirty[0]&983040&&(F||!p?F||(H(K,{noResolve:F,...z}),t(19,p=!0)):H(K,{noResolve:F})),i.$$.dirty[0]&15728640&&(P||!N?P||(v(m,{noResolve:P,...D}),t(23,N=!0)):v(m,{noResolve:P})),i.$$.dirty[0]&251658240&&(le||!q?le||(ee($,{noResolve:le,...U}),t(27,q=!0)):ee($,{noResolve:le})),i.$$.dirty[0]&1879048192|i.$$.dirty[1]&1&&(G||!Se?G||(Ae(x,{noResolve:G,...re}),t(31,Se=!0)):Ae(x,{noResolve:G})),i.$$.dirty[1]&30&&(ne||!he?ne||(Be(we,{noResolve:ne,...Y}),t(35,he=!0)):Be(we,{noResolve:ne})),i.$$.dirty[1]&480&&(me||!Te?me||(Je(ye,{noResolve:me,...Le}),t(39,Te=!0)):Je(ye,{noResolve:me})),i.$$.dirty[1]&7680&&(Me||!Ne?Me||(Re(Ce,{noResolve:Me,...ge}),t(43,Ne=!0)):Re(Ce,{noResolve:Me})),i.$$.dirty[1]&122880&&(be||!ze?be||(et(We,{noResolve:be,...Oe}),t(47,ze=!0)):et(We,{noResolve:be})),i.$$.dirty[1]&1966080&&(ve||!rt?ve||(M(st,{noResolve:ve,...Ie}),t(51,rt=!0)):M(st,{noResolve:ve}))},t(13,S=nt`with totals as (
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
order by report_day`),t(18,K=`select
  cast(report_date as date) as report_day,
  day_name,
  report_title,
  value as households
from link2feed.report_metrics
where section_title = 'Households: Size (Unique)'
  and report_date >= '2025-01-01'
  and is_total
  and value is not null
order by report_day`),t(21,P=nt`select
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
order by report_day`),t(25,le=nt`with weekend_totals as (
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
order by weekend_start, day_name`),t(26,$=`with weekend_totals as (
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
order by day_name`),t(30,x=`select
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
order by day_name`),t(33,ne=nt`with bucketed as (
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
order by b.report_day, b.household_bucket`),t(34,we=`with bucketed as (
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
order by b.report_day, b.household_bucket`),t(37,me=nt`select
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
order by report_day`),t(38,ye=`select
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
order by report_day`),t(41,Me=nt`select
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
limit 10`),t(42,Ce=`select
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
limit 10`),t(45,be=nt`select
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
order by report_day)
order by large_households_7_plus desc, report_day desc
limit 10`),t(46,We=`select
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
order by report_day)
order by large_households_7_plus desc, report_day desc
limit 10`),t(49,ve=nt`select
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
order by report_date, section_title, household_size`),t(50,st=`select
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
order by report_date, section_title, household_size`),[d,j,W,de,_e,De,Ee,Ge,O,je,r,n,g,S,k,A,z,F,K,p,D,P,m,N,U,le,$,q,re,G,x,Se,Y,ne,we,he,Le,me,ye,Te,ge,Me,Ce,Ne,Oe,be,We,ze,Ie,ve,st,rt,l]}class Oo extends ht{constructor(e){super(),_t(this,e,wo,ko,dt,{data:10},null,[-1,-1,-1])}}export{Oo as component};
