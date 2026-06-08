import{s as ut,v as ce,d as _,b as T,i as O,e as Z,h as X,j as ie,a7 as al,m as K,a8 as ul,C as bt,a9 as jl,p as Wt,l as _t,N as H,k as J,n as x,w as it,aa as bs,x as Ve,y as Xe,z as Dl,ab as Bs,ac as Wi,r as ot,ad as Yi,ae as Vi,q as yt,t as St,J as Mt,af as gs,D as Xi,ag as Ki,a1 as Al,A as Yt,E as Vt,a2 as Us,ah as Qi,a3 as Nt,a4 as El,I as Zi,a0 as ks,c as Ml,u as Rl,g as Fl,a as Nl,ai as Di,aj as Ji,ak as xi,B as $i}from"../chunks/scheduler.DyOoecxJ.js";import{S as ft,i as dt,d as oe,t as R,f as vt,j as As,a as C,m as ae,b as ue,e as fe,g as et,c as tt,k as en}from"../chunks/index.DRJ8jfE2.js";import{g as Et,h as Rt,Y as Es,e as qt,Z as Mi,_ as Sl,$ as tn,a0 as at,P as Hs,a1 as Gs,a2 as ln,a3 as Ll,a4 as sn,a5 as nn,a6 as Ls,a7 as Os,a8 as Ri,a9 as rn,f as on,aa as an,ab as Gt,ac as un,ad as fn,ae as ms,af as ws,ag as Ss,V as $e,ah as Ts,ai as dn,aj as gt,ak as Ft,al as Gl,am as Fi,an as Is,ao as Ds,ap as Ni,aq as vi,ar as ht,O as qi,S as Pi,as as zi,at as hn,au as cn,av as _n,aw as mn,X as yn,D as ys,ax as bn,ay as gn,az as kn,aA as js,aB as Ws,aC as wn}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.Cbkwd_Bx.js";import{w as Cs}from"../chunks/entry.tqoWiXhA.js";import{h as st,p as Sn}from"../chunks/setTrackProxy.DjIbdjlZ.js";import{p as pi}from"../chunks/stores.BA6iXafN.js";function Ys(s){return t=>t.map(l=>{var i;const n={},r=Object.keys(l);for(const a of r){const o=(i=s[a])!=null?i:a;n[o]=l[a]}return n})}function Tn(s,e){if(s.length===0||e.length===0)return{};const t=Object.keys(s[0]),l=Object.keys(e[0]),i={};for(const n of t)l.includes(n)&&(i[n]=n);return i}function Cn(s,e,t){for(const l in t){const i=t[l];if(s[i]!==e[l])return!1}return!0}function An(s,e){return l=>{if(!s.length)return l;const i=Tn(l,s),n=Object.keys(s[0]);return l.flatMap(a=>{const o=s.filter(h=>Cn(a,h,i));if(o.length)return o.map(h=>({...a,...h}));const f=Object.fromEntries(n.filter(h=>a[h]==null).map(h=>[h,void 0]));return{...a,...f}})}}function Vs(s){return t=>{const l=t.map(i=>({...i}));for(const i in s){const n=s[i],r=typeof n=="function"?n(l):n,a=r!=null&&r[Symbol.iterator]&&typeof r!="string"?r:t.map(()=>r);let o=-1;for(const f of l)f[i]=a[++o]}return l}}function En(s){return t=>{const l=On(s),i=[];for(const n in l){const r=l[n];let a;typeof r=="function"?a=r(t):Array.isArray(r)?a=r:a=Array.from(new Set(t.map(o=>o[n]))),i.push(a.map(o=>({[n]:o})))}return Ln(i)}}function Ln(s){function e(l,i,n){if(!n.length&&i!=null){l.push(i);return}const r=n[0],a=n.slice(1);for(const o of r)e(l,{...i,...o},a)}const t=[];return e(t,null,s),t}function On(s){if(Array.isArray(s)){const e={};for(const t of s)e[t]=t;return e}else if(typeof s=="object")return s;return{[s]:s}}function In(s){return t=>{const l=[];for(const i of t){const n={...i};for(const r in s)n[r]==null&&(n[r]=s[r]);l.push(n)}return l}}function Xs(s,e){return l=>{const i=En(s)(l),n=An(l)(i);return e?In(e)(n):n}}function Ks(s,e,t){return s==null||e==null?void 0:e===0&&s===0?0:!t&&e===0?void 0:s/e}function Qs(s,e,t){const l=typeof s=="function"?s:a=>a[s],i=a=>a[e],{predicate:n,allowDivideByZero:r}={};return n==null?(a,o,f)=>{const h=i(a),c=l(a,o,f);return Ks(c,h,r)}:(a,o,f)=>{if(!n(a,o,f))return;const h=i(a),c=l(a,o,f);return Ks(c,h,r)}}function Dn(s){let e,t,l;return{c(){e=K("span"),t=ul("svg"),l=ul("path"),this.h()},l(i){e=X(i,"SPAN",{"aria-expanded":!0,class:!0});var n=ie(e);t=al(n,"svg",{viewBox:!0,width:!0,height:!0,class:!0});var r=ie(t);l=al(r,"path",{fill:!0,"fill-rule":!0,d:!0}),ie(l).forEach(_),r.forEach(_),n.forEach(_),this.h()},h(){T(l,"fill",s[3]),T(l,"fill-rule","evenodd"),T(l,"d","M6.22 3.22a.75.75 0 011.06 0l4.25 4.25a.75.75 0 010 1.06l-4.25 4.25a.75.75 0 01-1.06-1.06L9.94 8 6.22 4.28a.75.75 0 010-1.06z"),T(t,"viewBox","0 0 16 16"),T(t,"width",s[1]),T(t,"height",s[1]),T(t,"class","svelte-c6mrxw"),T(e,"aria-expanded",s[0]),T(e,"class","svelte-c6mrxw")},m(i,n){O(i,e,n),Z(e,t),Z(t,l)},p(i,[n]){n&8&&T(l,"fill",i[3]),n&2&&T(t,"width",i[1]),n&2&&T(t,"height",i[1]),n&1&&T(e,"aria-expanded",i[0])},i:ce,o:ce,d(i){i&&_(e)}}}function Mn(s,e,t){let l,i,n=ce,r=()=>(n(),n=bt(l,c=>t(3,i=c)),l);s.$$.on_destroy.push(()=>n());const{resolveColor:a}=Et();let{toggled:o=!1}=e,{color:f="base-content"}=e,{size:h=10}=e;return s.$$set=c=>{"toggled"in c&&t(0,o=c.toggled),"color"in c&&t(4,f=c.color),"size"in c&&t(1,h=c.size)},s.$$.update=()=>{s.$$.dirty&16&&r(t(2,l=a(f)))},[o,h,l,i,f]}class Bi extends ft{constructor(e){super(),dt(this,e,Mn,Dn,ut,{toggled:0,color:4,size:1})}}function Zs(s,e,t){const l=s.slice();return l[12]=e[t],l[14]=t,l}function Js(s,e,t){const l=s.slice();return l[15]=e[t],l[17]=t,l}function xs(s,e,t){const l=s.slice();return l[15]=e[t],l}function $s(s,e,t){const l=s.slice();return l[15]=e[t],l}function ei(s){let e,t=s[15].id+"",l,i,n,r;return{c(){e=K("th"),l=Xe(t),this.h()},l(a){e=X(a,"TH",{class:!0,style:!0,evidencetype:!0,evidencetypefidelity:!0});var o=ie(e);l=Ve(o,t),o.forEach(_),this.h()},h(){var a,o;T(e,"class",i=bs(s[15].type)+" svelte-nkkkq7"),H(e,"width",s[6]+"%"),T(e,"evidencetype",n=((a=s[15].evidenceColumnType)==null?void 0:a.evidenceType)||"unavailable"),T(e,"evidencetypefidelity",r=((o=s[15].evidenceColumnType)==null?void 0:o.typeFidelity)||"unavailable")},m(a,o){O(a,e,o),Z(e,l)},p(a,o){var f,h;o&8&&t!==(t=a[15].id+"")&&it(l,t),o&8&&i!==(i=bs(a[15].type)+" svelte-nkkkq7")&&T(e,"class",i),o&64&&H(e,"width",a[6]+"%"),o&8&&n!==(n=((f=a[15].evidenceColumnType)==null?void 0:f.evidenceType)||"unavailable")&&T(e,"evidencetype",n),o&8&&r!==(r=((h=a[15].evidenceColumnType)==null?void 0:h.typeFidelity)||"unavailable")&&T(e,"evidencetypefidelity",r)},d(a){a&&_(e)}}}function ti(s){let e,t=s[15].type+"",l,i,n,r;return{c(){e=K("th"),l=Xe(t),this.h()},l(a){e=X(a,"TH",{class:!0,style:!0,evidencetype:!0,evidencetypefidelity:!0});var o=ie(e);l=Ve(o,t),o.forEach(_),this.h()},h(){var a,o;T(e,"class",i=s[15].type+" type-indicator svelte-nkkkq7"),H(e,"width",s[6]+"%"),T(e,"evidencetype",n=((a=s[15].evidenceColumnType)==null?void 0:a.evidenceType)||"unavailable"),T(e,"evidencetypefidelity",r=((o=s[15].evidenceColumnType)==null?void 0:o.typeFidelity)||"unavailable")},m(a,o){O(a,e,o),Z(e,l)},p(a,o){var f,h;o&8&&t!==(t=a[15].type+"")&&it(l,t),o&8&&i!==(i=a[15].type+" type-indicator svelte-nkkkq7")&&T(e,"class",i),o&64&&H(e,"width",a[6]+"%"),o&8&&n!==(n=((f=a[15].evidenceColumnType)==null?void 0:f.evidenceType)||"unavailable")&&T(e,"evidencetype",n),o&8&&r!==(r=((h=a[15].evidenceColumnType)==null?void 0:h.typeFidelity)||"unavailable")&&T(e,"evidencetypefidelity",r)},d(a){a&&_(e)}}}function Rn(s){let e=(s[2]+s[14]+1).toLocaleString()+"",t;return{c(){t=Xe(e)},l(l){t=Ve(l,e)},m(l,i){O(l,t,i)},p(l,i){i&4&&e!==(e=(l[2]+l[14]+1).toLocaleString()+"")&&it(t,e)},d(l){l&&_(t)}}}function Fn(s){let e=(s[2]+s[14]+1).toLocaleString()+"",t;return{c(){t=Xe(e)},l(l){t=Ve(l,e)},m(l,i){O(l,t,i)},p(l,i){i&4&&e!==(e=(l[2]+l[14]+1).toLocaleString()+"")&&it(t,e)},d(l){l&&_(t)}}}function Nn(s){let e,t=(s[12][s[15].id]||"Ø")+"",l;return{c(){e=K("td"),l=Xe(t),this.h()},l(i){e=X(i,"TD",{class:!0,style:!0});var n=ie(e);l=Ve(n,t),n.forEach(_),this.h()},h(){T(e,"class","other svelte-nkkkq7"),H(e,"width",s[6]+"%")},m(i,n){O(i,e,n),Z(e,l)},p(i,n){n&40&&t!==(t=(i[12][i[15].id]||"Ø")+"")&&it(l,t),n&64&&H(e,"width",i[6]+"%")},d(i){i&&_(e)}}}function vn(s){let e,t,l=(s[12][s[15].id]??"Ø")+"",i,n;return{c(){e=K("td"),t=K("div"),i=Xe(l),this.h()},l(r){e=X(r,"TD",{class:!0,style:!0,title:!0});var a=ie(e);t=X(a,"DIV",{class:!0});var o=ie(t);i=Ve(o,l),o.forEach(_),a.forEach(_),this.h()},h(){T(t,"class","svelte-nkkkq7"),T(e,"class","boolean svelte-nkkkq7"),H(e,"width",s[6]+"%"),T(e,"title",n=s[12][s[15].id])},m(r,a){O(r,e,a),Z(e,t),Z(t,i)},p(r,a){a&40&&l!==(l=(r[12][r[15].id]??"Ø")+"")&&it(i,l),a&64&&H(e,"width",r[6]+"%"),a&40&&n!==(n=r[12][r[15].id])&&T(e,"title",n)},d(r){r&&_(e)}}}function qn(s){let e,t,l=(s[12][s[15].id]||"Ø")+"",i,n;return{c(){e=K("td"),t=K("div"),i=Xe(l),this.h()},l(r){e=X(r,"TD",{class:!0,style:!0,title:!0});var a=ie(e);t=X(a,"DIV",{class:!0});var o=ie(t);i=Ve(o,l),o.forEach(_),a.forEach(_),this.h()},h(){T(t,"class","svelte-nkkkq7"),T(e,"class","string svelte-nkkkq7"),H(e,"width",s[6]+"%"),T(e,"title",n=s[12][s[15].id])},m(r,a){O(r,e,a),Z(e,t),Z(t,i)},p(r,a){a&40&&l!==(l=(r[12][r[15].id]||"Ø")+"")&&it(i,l),a&64&&H(e,"width",r[6]+"%"),a&40&&n!==(n=r[12][r[15].id])&&T(e,"title",n)},d(r){r&&_(e)}}}function Pn(s){let e,t,l=at(s[12][s[15].id],s[3][s[17]].format,s[3][s[17]].columnUnitSummary)+"",i,n;return{c(){e=K("td"),t=K("div"),i=Xe(l),this.h()},l(r){e=X(r,"TD",{class:!0,style:!0,title:!0});var a=ie(e);t=X(a,"DIV",{class:!0});var o=ie(t);i=Ve(o,l),o.forEach(_),a.forEach(_),this.h()},h(){T(t,"class","svelte-nkkkq7"),T(e,"class","string svelte-nkkkq7"),H(e,"width",s[6]+"%"),T(e,"title",n=at(s[12][s[15].id],s[3][s[17]].format,s[3][s[17]].columnUnitSummary))},m(r,a){O(r,e,a),Z(e,t),Z(t,i)},p(r,a){a&40&&l!==(l=at(r[12][r[15].id],r[3][r[17]].format,r[3][r[17]].columnUnitSummary)+"")&&it(i,l),a&64&&H(e,"width",r[6]+"%"),a&40&&n!==(n=at(r[12][r[15].id],r[3][r[17]].format,r[3][r[17]].columnUnitSummary))&&T(e,"title",n)},d(r){r&&_(e)}}}function zn(s){let e,t=at(s[12][s[15].id],s[3][s[17]].format,s[3][s[17]].columnUnitSummary)+"",l;return{c(){e=K("td"),l=Xe(t),this.h()},l(i){e=X(i,"TD",{class:!0,style:!0});var n=ie(e);l=Ve(n,t),n.forEach(_),this.h()},h(){T(e,"class","number svelte-nkkkq7"),H(e,"width",s[6]+"%")},m(i,n){O(i,e,n),Z(e,l)},p(i,n){n&40&&t!==(t=at(i[12][i[15].id],i[3][i[17]].format,i[3][i[17]].columnUnitSummary)+"")&&it(l,t),n&64&&H(e,"width",i[6]+"%")},d(i){i&&_(e)}}}function pn(s){let e,t="Ø",l,i;return{c(){e=K("td"),l=Xe(t),this.h()},l(n){e=X(n,"TD",{class:!0,style:!0});var r=ie(e);l=Ve(r,t),r.forEach(_),this.h()},h(){T(e,"class",i="null "+s[3][s[17]].type+" svelte-nkkkq7"),H(e,"width",s[6]+"%")},m(n,r){O(n,e,r),Z(e,l)},p(n,r){r&8&&i!==(i="null "+n[3][n[17]].type+" svelte-nkkkq7")&&T(e,"class",i),r&64&&H(e,"width",n[6]+"%")},d(n){n&&_(e)}}}function li(s){let e;function t(n,r){return n[12][n[15].id]==null?pn:n[3][n[17]].type==="number"?zn:n[3][n[17]].type==="date"?Pn:n[3][n[17]].type==="string"?qn:n[3][n[17]].type==="boolean"?vn:Nn}let l=t(s),i=l(s);return{c(){i.c(),e=ot()},l(n){i.l(n),e=ot()},m(n,r){i.m(n,r),O(n,e,r)},p(n,r){l===(l=t(n))&&i?i.p(n,r):(i.d(1),i=l(n),i&&(i.c(),i.m(e.parentNode,e)))},d(n){n&&_(e),i.d(n)}}}function si(s){let e,t,l,i;function n(h,c){return h[14]===0?Fn:Rn}let a=n(s)(s),o=Rt(s[3]),f=[];for(let h=0;h<o.length;h+=1)f[h]=li(Js(s,o,h));return{c(){e=K("tr"),t=K("td"),a.c(),l=x();for(let h=0;h<f.length;h+=1)f[h].c();i=x(),this.h()},l(h){e=X(h,"TR",{});var c=ie(e);t=X(c,"TD",{class:!0,style:!0});var g=ie(t);a.l(g),g.forEach(_),l=J(c);for(let S=0;S<f.length;S+=1)f[S].l(c);i=J(c),c.forEach(_),this.h()},h(){T(t,"class","index svelte-nkkkq7"),H(t,"width","10%")},m(h,c){O(h,e,c),Z(e,t),a.m(t,null),Z(e,l);for(let g=0;g<f.length;g+=1)f[g]&&f[g].m(e,null);Z(e,i)},p(h,c){if(a.p(h,c),c&104){o=Rt(h[3]);let g;for(g=0;g<o.length;g+=1){const S=Js(h,o,g);f[g]?f[g].p(S,c):(f[g]=li(S),f[g].c(),f[g].m(e,i))}for(;g<f.length;g+=1)f[g].d(1);f.length=o.length}},d(h){h&&_(e),a.d(),jl(f,h)}}}function ii(s){let e,t,l,i,n=(s[2]+jt).toLocaleString()+"",r,a,o=(s[4]+jt).toLocaleString()+"",f,h,c;return{c(){e=K("div"),t=K("input"),l=x(),i=K("span"),r=Xe(n),a=Xe(" of "),f=Xe(o),this.h()},l(g){e=X(g,"DIV",{class:!0});var S=ie(e);t=X(S,"INPUT",{type:!0,max:!0,step:!0,class:!0}),l=J(S),i=X(S,"SPAN",{class:!0});var k=ie(i);r=Ve(k,n),a=Ve(k," of "),f=Ve(k,o),k.forEach(_),S.forEach(_),this.h()},h(){T(t,"type","range"),T(t,"max",s[4]),T(t,"step","1"),T(t,"class","slider svelte-nkkkq7"),T(i,"class","svelte-nkkkq7"),T(e,"class","pagination svelte-nkkkq7")},m(g,S){O(g,e,S),Z(e,t),Bs(t,s[2]),Z(e,l),Z(e,i),Z(i,r),Z(i,a),Z(i,f),h||(c=[_t(t,"change",s[9]),_t(t,"input",s[9]),_t(t,"input",s[7])],h=!0)},p(g,S){S&16&&T(t,"max",g[4]),S&4&&Bs(t,g[2]),S&4&&n!==(n=(g[2]+jt).toLocaleString()+"")&&it(r,n),S&16&&o!==(o=(g[4]+jt).toLocaleString()+"")&&it(f,o)},d(g){g&&_(e),h=!1,Dl(c)}}}function Bn(s){let e,t,l,i,n,r,a,o,f,h,c,g,S,k,d,A,I,v,F,Q,V,U,j,D,q,m,B=Rt(s[3]),N=[];for(let p=0;p<B.length;p+=1)N[p]=ei($s(s,B,p));let P=Rt(s[3]),z=[];for(let p=0;p<P.length;p+=1)z[p]=ti(xs(s,P,p));let $=Rt(s[5]),ee=[];for(let p=0;p<$.length;p+=1)ee[p]=si(Zs(s,$,p));let de=s[4]>0&&ii(s);return U=new Es({props:{class:"download-button",data:s[1],queryID:s[0],display:!0}}),{c(){e=K("div"),t=K("div"),l=K("table"),i=K("thead"),n=K("tr"),r=K("th"),a=x();for(let p=0;p<N.length;p+=1)N[p].c();o=x(),f=K("tr"),h=x(),c=K("tr"),g=K("th"),S=x();for(let p=0;p<z.length;p+=1)z[p].c();k=x(),d=K("tr"),A=x(),I=K("tbody");for(let p=0;p<ee.length;p+=1)ee[p].c();F=x(),de&&de.c(),Q=x(),V=K("div"),fe(U.$$.fragment),this.h()},l(p){e=X(p,"DIV",{class:!0});var le=ie(e);t=X(le,"DIV",{class:!0});var ne=ie(t);l=X(ne,"TABLE",{class:!0});var W=ie(l);i=X(W,"THEAD",{});var te=ie(i);n=X(te,"TR",{});var he=ie(n);r=X(he,"TH",{class:!0,style:!0}),ie(r).forEach(_),a=J(he);for(let re=0;re<N.length;re+=1)N[re].l(he);o=J(he),he.forEach(_),f=X(te,"TR",{}),ie(f).forEach(_),h=J(te),c=X(te,"TR",{class:!0});var _e=ie(c);g=X(_e,"TH",{class:!0,style:!0}),ie(g).forEach(_),S=J(_e);for(let re=0;re<z.length;re+=1)z[re].l(_e);k=J(_e),_e.forEach(_),d=X(te,"TR",{}),ie(d).forEach(_),te.forEach(_),A=J(W),I=X(W,"TBODY",{});var Me=ie(I);for(let re=0;re<ee.length;re+=1)ee[re].l(Me);Me.forEach(_),W.forEach(_),ne.forEach(_),F=J(le),de&&de.l(le),Q=J(le),V=X(le,"DIV",{class:!0});var Y=ie(V);ue(U.$$.fragment,Y),Y.forEach(_),le.forEach(_),this.h()},h(){T(r,"class","index svelte-nkkkq7"),H(r,"width","10%"),T(g,"class","index type-indicator svelte-nkkkq7"),H(g,"width","10%"),T(c,"class","type-indicator svelte-nkkkq7"),T(l,"class","svelte-nkkkq7"),T(t,"class","scrollbox pretty-scrollbar svelte-nkkkq7"),T(V,"class","footer svelte-nkkkq7"),T(e,"class","results-pane py-1 svelte-nkkkq7")},m(p,le){O(p,e,le),Z(e,t),Z(t,l),Z(l,i),Z(i,n),Z(n,r),Z(n,a);for(let ne=0;ne<N.length;ne+=1)N[ne]&&N[ne].m(n,null);Z(n,o),Z(i,f),Z(i,h),Z(i,c),Z(c,g),Z(c,S);for(let ne=0;ne<z.length;ne+=1)z[ne]&&z[ne].m(c,null);Z(c,k),Z(i,d),Z(l,A),Z(l,I);for(let ne=0;ne<ee.length;ne+=1)ee[ne]&&ee[ne].m(I,null);Z(e,F),de&&de.m(e,null),Z(e,Q),Z(e,V),ae(U,V,null),D=!0,q||(m=_t(I,"wheel",s[8]),q=!0)},p(p,[le]){if(le&72){B=Rt(p[3]);let W;for(W=0;W<B.length;W+=1){const te=$s(p,B,W);N[W]?N[W].p(te,le):(N[W]=ei(te),N[W].c(),N[W].m(n,o))}for(;W<N.length;W+=1)N[W].d(1);N.length=B.length}if(le&72){P=Rt(p[3]);let W;for(W=0;W<P.length;W+=1){const te=xs(p,P,W);z[W]?z[W].p(te,le):(z[W]=ti(te),z[W].c(),z[W].m(c,k))}for(;W<z.length;W+=1)z[W].d(1);z.length=P.length}if(le&108){$=Rt(p[5]);let W;for(W=0;W<$.length;W+=1){const te=Zs(p,$,W);ee[W]?ee[W].p(te,le):(ee[W]=si(te),ee[W].c(),ee[W].m(I,null))}for(;W<ee.length;W+=1)ee[W].d(1);ee.length=$.length}p[4]>0?de?de.p(p,le):(de=ii(p),de.c(),de.m(e,Q)):de&&(de.d(1),de=null);const ne={};le&2&&(ne.data=p[1]),le&1&&(ne.queryID=p[0]),U.$set(ne)},i(p){D||(p&&(v||Wt(()=>{v=As(l,Mi,{}),v.start()})),C(U.$$.fragment,p),p&&Wt(()=>{D&&(j||(j=vt(e,qt,{},!0)),j.run(1))}),D=!0)},o(p){R(U.$$.fragment,p),p&&(j||(j=vt(e,qt,{},!1)),j.run(0)),D=!1},d(p){p&&_(e),jl(N,p),jl(z,p),jl(ee,p),de&&de.d(),oe(U),p&&j&&j.end(),q=!1,m()}}}let jt=5;function Un(s,e,t){let l,i,n,r,{queryID:a}=e,{data:o}=e,f=0,h;function c(){h=o.slice(f,f+jt),t(5,r=h)}const g=tn(d=>{t(2,f=Math.min(Math.max(0,f+Math.floor(d.deltaY/Math.abs(d.deltaY))),n)),c()},60);function S(d){if(Math.abs(d.deltaX)>=Math.abs(d.deltaY))return;const A=d.deltaY<0&&f===0,I=d.deltaY>0&&f===n;A||I||(d.preventDefault(),g(d))}function k(){f=Wi(this.value),t(2,f)}return s.$$set=d=>{"queryID"in d&&t(0,a=d.queryID),"data"in d&&t(1,o=d.data)},s.$$.update=()=>{s.$$.dirty&2&&t(3,l=Sl(o,"array")),s.$$.dirty&8&&t(6,i=90/(l.length+1)),s.$$.dirty&2&&t(4,n=Math.max(o.length-jt,0)),s.$$.dirty&6&&t(5,r=o.slice(f,f+jt))},[a,o,f,l,n,r,i,c,S,k]}class Hn extends ft{constructor(e){super(),dt(this,e,Un,Bn,ut,{queryID:0,data:1})}}const ni={comment:{pattern:/(^|[^\\])(?:\/\*[\s\S]*?\*\/|(?:--|\/\/|#).*)/,lookbehind:!0},variable:[{pattern:/@(["'`])(?:\\[\s\S]|(?!\1)[^\\])+\1/,greedy:!0},/@[\w.$]+/],string:{pattern:/(^|[^@\\])("|')(?:\\[\s\S]|(?!\2)[^\\]|\2\2)*\2/,greedy:!0,lookbehind:!0},identifier:{pattern:/(^|[^@\\])`(?:\\[\s\S]|[^`\\]|``)*`/,greedy:!0,lookbehind:!0,inside:{punctuation:/^`|`$/}},function:/\b(?:AVG|COUNT|FIRST|FORMAT|LAST|LCASE|LEN|MAX|MID|MIN|MOD|NOW|ROUND|SUM|UCASE)(?=\s*\()/i,keyword:/\b(?:ACTION|ADD|AFTER|ALGORITHM|ALL|ALTER|ANALYZE|ANY|APPLY|AS|ASC|AUTHORIZATION|AUTO_INCREMENT|BACKUP|BDB|BEGIN|BERKELEYDB|BIGINT|BINARY|BIT|BLOB|BOOL|BOOLEAN|BREAK|BROWSE|BTREE|BULK|BY|CALL|CASCADED?|CASE|CHAIN|CHAR(?:ACTER|SET)?|CHECK(?:POINT)?|CLOSE|CLUSTERED|COALESCE|COLLATE|COLUMNS?|COMMENT|COMMIT(?:TED)?|COMPUTE|CONNECT|CONSISTENT|CONSTRAINT|CONTAINS(?:TABLE)?|CONTINUE|CONVERT|CREATE|CROSS|CURRENT(?:_DATE|_TIME|_TIMESTAMP|_USER)?|CURSOR|CYCLE|DATA(?:BASES?)?|DATE(?:TIME)?|DAY|DBCC|DEALLOCATE|DEC|DECIMAL|DECLARE|DEFAULT|DEFINER|DELAYED|DELETE|DELIMITERS?|DENY|DESC|DESCRIBE|DETERMINISTIC|DISABLE|DISCARD|DISK|DISTINCT|DISTINCTROW|DISTRIBUTED|DO|DOUBLE|DROP|DUMMY|DUMP(?:FILE)?|DUPLICATE|ELSE(?:IF)?|ENABLE|ENCLOSED|END|ENGINE|ENUM|ERRLVL|ERRORS|ESCAPED?|EXCEPT|EXEC(?:UTE)?|EXISTS|EXIT|EXPLAIN|EXTENDED|FETCH|FIELDS|FILE|FILLFACTOR|FIRST|FIXED|FLOAT|FOLLOWING|FOR(?: EACH ROW)?|FORCE|FOREIGN|FREETEXT(?:TABLE)?|FROM|FULL|FUNCTION|GEOMETRY(?:COLLECTION)?|GLOBAL|GOTO|GRANT|GROUP|HANDLER|HASH|HAVING|HOLDLOCK|HOUR|IDENTITY(?:COL|_INSERT)?|IF|IGNORE|IMPORT|INDEX|INFILE|INNER|INNODB|INOUT|INSERT|INT|INTEGER|INTERSECT|INTERVAL|INTO|INVOKER|ISOLATION|ITERATE|JOIN|KEYS?|KILL|LANGUAGE|LAST|LEAVE|LEFT|LEVEL|LIMIT|LINENO|LINES|LINESTRING|LOAD|LOCAL|LOCK|LONG(?:BLOB|TEXT)|LOOP|MATCH(?:ED)?|MEDIUM(?:BLOB|INT|TEXT)|MERGE|MIDDLEINT|MINUTE|MODE|MODIFIES|MODIFY|MONTH|MULTI(?:LINESTRING|POINT|POLYGON)|NATIONAL|NATURAL|NCHAR|NEXT|NO|NONCLUSTERED|NULLIF|NUMERIC|OFF?|OFFSETS?|ON|OPEN(?:DATASOURCE|QUERY|ROWSET)?|OPTIMIZE|OPTION(?:ALLY)?|ORDER|OUT(?:ER|FILE)?|OVER|PARTIAL|PARTITION|PERCENT|PIVOT|PLAN|POINT|POLYGON|PRECEDING|PRECISION|PREPARE|PREV|PRIMARY|PRINT|PRIVILEGES|PROC(?:EDURE)?|PUBLIC|PURGE|QUICK|RAISERROR|READS?|REAL|RECONFIGURE|REFERENCES|RELEASE|RENAME|REPEAT(?:ABLE)?|REPLACE|REPLICATION|REQUIRE|RESIGNAL|RESTORE|RESTRICT|RETURN(?:ING|S)?|REVOKE|RIGHT|ROLLBACK|ROUTINE|ROW(?:COUNT|GUIDCOL|S)?|RTREE|RULE|SAVE(?:POINT)?|SCHEMA|SECOND|SELECT|SERIAL(?:IZABLE)?|SESSION(?:_USER)?|SET(?:USER)?|SHARE|SHOW|SHUTDOWN|SIMPLE|SMALLINT|SNAPSHOT|SOME|SONAME|SQL|START(?:ING)?|STATISTICS|STATUS|STRIPED|SYSTEM_USER|TABLES?|TABLESPACE|TEMP(?:ORARY|TABLE)?|TERMINATED|TEXT(?:SIZE)?|THEN|TIME(?:STAMP)?|TINY(?:BLOB|INT|TEXT)|TOP?|TRAN(?:SACTIONS?)?|TRIGGER|TRUNCATE|TSEQUAL|TYPES?|UNBOUNDED|UNCOMMITTED|UNDEFINED|UNION|UNIQUE|UNLOCK|UNPIVOT|UNSIGNED|UPDATE(?:TEXT)?|USAGE|USE|USER|USING|VALUES?|VAR(?:BINARY|CHAR|CHARACTER|YING)|VIEW|WAITFOR|WARNINGS|WHEN|WHERE|WHILE|WITH(?: ROLLUP|IN)?|WORK|WRITE(?:TEXT)?|YEAR)\b/i,boolean:/\b(?:FALSE|NULL|TRUE)\b/i,number:/\b0x[\da-f]+\b|\b\d+(?:\.\d*)?|\B\.\d+\b/i,operator:/[-+*/=%^~]|&&?|\|\|?|!=?|<(?:=>?|<|>)?|>[>=]?|\b(?:AND|BETWEEN|DIV|ILIKE|IN|IS|LIKE|NOT|OR|REGEXP|RLIKE|SOUNDS LIKE|XOR)\b/i,punctuation:/[;[\]()`,.]/};function Gn(s){let e,t,l,i,n=Hs.highlight(s[0],ni)+"",r;return{c(){e=K("pre"),t=Xe("  "),l=K("code"),i=new Vi(!1),r=Xe(`
`),this.h()},l(a){e=X(a,"PRE",{class:!0});var o=ie(e);t=Ve(o,"  "),l=X(o,"CODE",{class:!0});var f=ie(l);i=Yi(f,!1),f.forEach(_),r=Ve(o,`
`),o.forEach(_),this.h()},h(){i.a=null,T(l,"class","language-sql svelte-1v2cb81"),T(e,"class","text-xs max-h-56 overflow-auto pretty-scrollbar")},m(a,o){O(a,e,o),Z(e,t),Z(e,l),i.m(n,l),Z(e,r)},p(a,[o]){o&1&&n!==(n=Hs.highlight(a[0],ni)+"")&&i.p(n)},i:ce,o:ce,d(a){a&&_(e)}}}function jn(s,e,t){let{code:l=""}=e;return s.$$set=i=>{"code"in i&&t(0,l=i.code)},[l]}class Ui extends ft{constructor(e){super(),dt(this,e,jn,Gn,ut,{code:0})}}function Wn(s){let e,t="Compiled",l,i,n="Written",r,a;return{c(){e=K("button"),e.textContent=t,l=x(),i=K("button"),i.textContent=n,this.h()},l(o){e=X(o,"BUTTON",{class:!0,"data-svelte-h":!0}),yt(e)!=="svelte-1vzm9jy"&&(e.textContent=t),l=J(o),i=X(o,"BUTTON",{class:!0,"data-svelte-h":!0}),yt(i)!=="svelte-5roa31"&&(i.textContent=n),this.h()},h(){T(e,"class","off svelte-1mcdez6"),T(i,"class","on svelte-1mcdez6")},m(o,f){O(o,e,f),O(o,l,f),O(o,i,f),r||(a=_t(e,"click",s[1]),r=!0)},p:ce,d(o){o&&(_(e),_(l),_(i)),r=!1,a()}}}function Yn(s){let e,t="Compiled",l,i,n="Written",r,a;return{c(){e=K("button"),e.textContent=t,l=x(),i=K("button"),i.textContent=n,this.h()},l(o){e=X(o,"BUTTON",{class:!0,"data-svelte-h":!0}),yt(e)!=="svelte-1ofx42v"&&(e.textContent=t),l=J(o),i=X(o,"BUTTON",{class:!0,"data-svelte-h":!0}),yt(i)!=="svelte-v36xno"&&(i.textContent=n),this.h()},h(){T(e,"class","on svelte-1mcdez6"),T(i,"class","off svelte-1mcdez6")},m(o,f){O(o,e,f),O(o,l,f),O(o,i,f),r||(a=_t(i,"click",s[1]),r=!0)},p:ce,d(o){o&&(_(e),_(l),_(i)),r=!1,a()}}}function Vn(s){let e,t,l;function i(a,o){return a[0]?Yn:Wn}let n=i(s),r=n(s);return{c(){e=K("div"),r.c(),this.h()},l(a){e=X(a,"DIV",{class:!0});var o=ie(e);r.l(o),o.forEach(_),this.h()},h(){T(e,"class","toggle svelte-1mcdez6")},m(a,o){O(a,e,o),r.m(e,null),l=!0},p(a,[o]){n===(n=i(a))&&r?r.p(a,o):(r.d(1),r=n(a),r&&(r.c(),r.m(e,null)))},i(a){l||(a&&Wt(()=>{l&&(t||(t=vt(e,qt,{},!0)),t.run(1))}),l=!0)},o(a){a&&(t||(t=vt(e,qt,{},!1)),t.run(0)),l=!1},d(a){a&&_(e),r.d(),a&&t&&t.end()}}}function Xn(s,e,t){let{showCompiled:l}=e;const i=function(){t(0,l=!l)};return s.$$set=n=>{"showCompiled"in n&&t(0,l=n.showCompiled)},[l,i]}class Kn extends ft{constructor(e){super(),dt(this,e,Xn,Vn,ut,{showCompiled:0})}}function ri(s){let e,t,l,i,n,r,a,o,f,h,c,g,S,k,d,A,I;i=new Bi({props:{toggled:s[10]}});let v=s[10]&&s[4]&&oi(s),F=s[10]&&ai(s);const Q=[er,$n,xn,Jn],V=[];function U(D,q){return D[6]?0:D[8]?1:D[2].loading?2:3}c=U(s),g=V[c]=Q[c](s);let j=s[8]>0&&!s[6]&&s[9]&&ui(s);return{c(){e=K("div"),t=K("div"),l=K("button"),fe(i.$$.fragment),n=x(),r=Xe(s[0]),a=x(),v&&v.c(),o=x(),F&&F.c(),f=x(),h=K("button"),g.c(),S=x(),j&&j.c(),this.h()},l(D){e=X(D,"DIV",{class:!0});var q=ie(e);t=X(q,"DIV",{class:!0});var m=ie(t);l=X(m,"BUTTON",{type:!0,"aria-label":!0,class:!0});var B=ie(l);ue(i.$$.fragment,B),n=J(B),r=Ve(B,s[0]),B.forEach(_),a=J(m),v&&v.l(m),o=J(m),F&&F.l(m),m.forEach(_),f=J(q),h=X(q,"BUTTON",{type:!0,"aria-label":!0,class:!0});var N=ie(h);g.l(N),N.forEach(_),S=J(q),j&&j.l(q),q.forEach(_),this.h()},h(){T(l,"type","button"),T(l,"aria-label","show-sql"),T(l,"class","title svelte-1p12lev"),T(t,"class","container-a svelte-1p12lev"),T(h,"type","button"),T(h,"aria-label","view-query"),T(h,"class",bs("status-bar")+" svelte-1p12lev"),Mt(h,"error",s[6]),Mt(h,"success",!s[6]),Mt(h,"open",s[9]),Mt(h,"closed",!s[9]),T(e,"class","scrollbox svelte-1p12lev")},m(D,q){O(D,e,q),Z(e,t),Z(t,l),ae(i,l,null),Z(l,n),Z(l,r),Z(t,a),v&&v.m(t,null),Z(t,o),F&&F.m(t,null),Z(e,f),Z(e,h),V[c].m(h,null),Z(e,S),j&&j.m(e,null),d=!0,A||(I=[_t(l,"click",s[15]),_t(h,"click",s[16])],A=!0)},p(D,q){const m={};q&1024&&(m.toggled=D[10]),i.$set(m),(!d||q&1)&&it(r,D[0]),D[10]&&D[4]?v?(v.p(D,q),q&1040&&C(v,1)):(v=oi(D),v.c(),C(v,1),v.m(t,o)):v&&(et(),R(v,1,1,()=>{v=null}),tt()),D[10]?F?(F.p(D,q),q&1024&&C(F,1)):(F=ai(D),F.c(),C(F,1),F.m(t,null)):F&&(et(),R(F,1,1,()=>{F=null}),tt());let B=c;c=U(D),c===B?V[c].p(D,q):(et(),R(V[B],1,1,()=>{V[B]=null}),tt(),g=V[c],g?g.p(D,q):(g=V[c]=Q[c](D),g.c()),C(g,1),g.m(h,null)),(!d||q&64)&&Mt(h,"error",D[6]),(!d||q&64)&&Mt(h,"success",!D[6]),(!d||q&512)&&Mt(h,"open",D[9]),(!d||q&512)&&Mt(h,"closed",!D[9]),D[8]>0&&!D[6]&&D[9]?j?(j.p(D,q),q&832&&C(j,1)):(j=ui(D),j.c(),C(j,1),j.m(e,null)):j&&(et(),R(j,1,1,()=>{j=null}),tt())},i(D){d||(C(i.$$.fragment,D),C(v),C(F),C(g),C(j),D&&Wt(()=>{d&&(k||(k=vt(e,qt,{},!0)),k.run(1))}),d=!0)},o(D){R(i.$$.fragment,D),R(v),R(F),R(g),R(j),D&&(k||(k=vt(e,qt,{},!1)),k.run(0)),d=!1},d(D){D&&_(e),oe(i),v&&v.d(),F&&F.d(),V[c].d(),j&&j.d(),D&&k&&k.end(),A=!1,Dl(I)}}}function oi(s){let e,t,l;function i(r){s[20](r)}let n={};return s[5]!==void 0&&(n.showCompiled=s[5]),e=new Kn({props:n}),Xi.push(()=>en(e,"showCompiled",i)),{c(){fe(e.$$.fragment)},l(r){ue(e.$$.fragment,r)},m(r,a){ae(e,r,a),l=!0},p(r,a){const o={};!t&&a&32&&(t=!0,o.showCompiled=r[5],Ki(()=>t=!1)),e.$set(o)},i(r){l||(C(e.$$.fragment,r),l=!0)},o(r){R(e.$$.fragment,r),l=!1},d(r){oe(e,r)}}}function ai(s){let e,t,l,i,n;const r=[Zn,Qn],a=[];function o(f,h){return f[5]?0:1}return t=o(s),l=a[t]=r[t](s),{c(){e=K("div"),l.c(),this.h()},l(f){e=X(f,"DIV",{class:!0});var h=ie(e);l.l(h),h.forEach(_),this.h()},h(){T(e,"class","code-container svelte-1p12lev")},m(f,h){O(f,e,h),a[t].m(e,null),n=!0},p(f,h){let c=t;t=o(f),t===c?a[t].p(f,h):(et(),R(a[c],1,1,()=>{a[c]=null}),tt(),l=a[t],l?l.p(f,h):(l=a[t]=r[t](f),l.c()),C(l,1),l.m(e,null))},i(f){n||(C(l),f&&Wt(()=>{n&&(i||(i=vt(e,qt,{},!0)),i.run(1))}),n=!0)},o(f){R(l),f&&(i||(i=vt(e,qt,{},!1)),i.run(0)),n=!1},d(f){f&&_(e),a[t].d(),f&&i&&i.end()}}}function Qn(s){let e,t;return e=new Ui({props:{code:s[3]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i&8&&(n.code=l[3]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Zn(s){let e,t;return e=new Ui({props:{code:s[1].originalText}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i&2&&(n.code=l[1].originalText),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Jn(s){let e;return{c(){e=Xe("ran successfully but no data was returned")},l(t){e=Ve(t,"ran successfully but no data was returned")},m(t,l){O(t,e,l)},p:ce,i:ce,o:ce,d(t){t&&_(e)}}}function xn(s){let e;return{c(){e=Xe("loading...")},l(t){e=Ve(t,"loading...")},m(t,l){O(t,e,l)},p:ce,i:ce,o:ce,d(t){t&&_(e)}}}function $n(s){let e,t,l=s[8].toLocaleString()+"",i,n,r=s[8]>1?"records":"record",a,o,f=s[7].toLocaleString()+"",h,c,g=s[7]>1?"properties":"property",S,k;return e=new Bi({props:{toggled:s[9],color:s[12].colors.info}}),{c(){fe(e.$$.fragment),t=x(),i=Xe(l),n=x(),a=Xe(r),o=Xe(" with "),h=Xe(f),c=x(),S=Xe(g)},l(d){ue(e.$$.fragment,d),t=J(d),i=Ve(d,l),n=J(d),a=Ve(d,r),o=Ve(d," with "),h=Ve(d,f),c=J(d),S=Ve(d,g)},m(d,A){ae(e,d,A),O(d,t,A),O(d,i,A),O(d,n,A),O(d,a,A),O(d,o,A),O(d,h,A),O(d,c,A),O(d,S,A),k=!0},p(d,A){const I={};A&512&&(I.toggled=d[9]),A&4096&&(I.color=d[12].colors.info),e.$set(I),(!k||A&256)&&l!==(l=d[8].toLocaleString()+"")&&it(i,l),(!k||A&256)&&r!==(r=d[8]>1?"records":"record")&&it(a,r),(!k||A&128)&&f!==(f=d[7].toLocaleString()+"")&&it(h,f),(!k||A&128)&&g!==(g=d[7]>1?"properties":"property")&&it(S,g)},i(d){k||(C(e.$$.fragment,d),k=!0)},o(d){R(e.$$.fragment,d),k=!1},d(d){d&&(_(t),_(i),_(n),_(a),_(o),_(h),_(c),_(S)),oe(e,d)}}}function er(s){let e=s[6].message+"",t;return{c(){t=Xe(e)},l(l){t=Ve(l,e)},m(l,i){O(l,t,i)},p(l,i){i&64&&e!==(e=l[6].message+"")&&it(t,e)},i:ce,o:ce,d(l){l&&_(t)}}}function ui(s){let e,t;return e=new Hn({props:{data:s[1],queryID:s[0]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i&2&&(n.data=l[1]),i&1&&(n.queryID=l[0]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function tr(s){let e,t,l,i=s[11]&&ri(s);return{c(){e=K("div"),i&&i.c(),this.h()},l(n){e=X(n,"DIV",{class:!0});var r=ie(e);i&&i.l(r),r.forEach(_),this.h()},h(){T(e,"class","over-container svelte-1p12lev")},m(n,r){O(n,e,r),i&&i.m(e,null),l=!0},p(n,[r]){n[11]?i?(i.p(n,r),r&2048&&C(i,1)):(i=ri(n),i.c(),C(i,1),i.m(e,null)):i&&(et(),R(i,1,1,()=>{i=null}),tt())},i(n){l||(C(i),n&&(t||Wt(()=>{t=As(e,Mi,{}),t.start()})),l=!0)},o(n){R(i),l=!1},d(n){n&&_(e),i&&i.d()}}}function lr(s,e,t){let l,i,n,r,a=ce,o=()=>(a(),a=bt(d,m=>t(2,r=m)),d),f,h,c,g,S;St(s,pi,m=>t(19,c=m)),St(s,ln,m=>t(11,g=m)),s.$$.on_destroy.push(()=>a());let{queryID:k}=e,{queryResult:d}=e;o();let A=Gs("showSQL_".concat(k),!1);St(s,A,m=>t(10,h=m));let I=Gs(`showResults_${k}`);St(s,I,m=>t(9,f=m));const v=function(){gs(A,h=!h,h)},F=function(){!j&&r.length>0&&gs(I,f=!f,f)};let Q,V,U=!0,j;const{theme:D}=Et();St(s,D,m=>t(12,S=m));function q(m){U=m,t(5,U)}return s.$$set=m=>{"queryID"in m&&t(0,k=m.queryID),"queryResult"in m&&o(t(1,d=m.queryResult))},s.$$.update=()=>{if(s.$$.dirty&524288&&t(18,l=c.data.evidencemeta.queries),s.$$.dirty&4&&(r?t(6,j=r.error):t(6,j=new Error("queryResult is undefined"))),s.$$.dirty&4&&t(8,i=(r==null?void 0:r.length)??0),s.$$.dirty&4&&t(7,n=r.columns.length??(r==null?void 0:r._evidenceColumnTypes.length)??0),s.$$.dirty&262145){let m=l==null?void 0:l.find(B=>B.id===k);m&&(t(3,Q=m.inputQueryString),t(4,V=m.compiled&&m.compileError===void 0))}},[k,d,r,Q,V,U,j,n,i,f,h,g,S,A,I,v,F,D,l,c,q]}class Lt extends ft{constructor(e){super(),dt(this,e,lr,tr,ut,{queryID:0,queryResult:1})}}const fl=Symbol.for("__evidence-chart-window-debug__"),sr=(s,e)=>{window[fl]||(window[fl]={}),window[fl][s]=e},ir=s=>{window[fl]||(window[fl]={}),delete window[fl][s]},rl=500,nr=(s,e)=>{var k;const t=["iPad Simulator","iPhone Simulator","iPod Simulator","iPad","iPhone","iPod"].includes(navigator.platform)&&s.clientWidth*3*s.clientHeight*3>16777215;Ll("light",Os),Ll("dark",Ri);let l;const i=()=>{l=Ls(s,e.theme,{renderer:t?"svg":e.renderer??"canvas"})};i(),sr(l.id,l),e.connectGroup&&(l.group=e.connectGroup,sn(e.connectGroup));const n=()=>{if(e.seriesColors){const d=l.getOption();if(!d)return;const A={...d};for(const I of Object.keys(e.seriesColors)){const v=d.series.findIndex(F=>F.name===I);v!==-1&&(A.series[v]={...A.series[v],itemStyle:{...A.series[v].itemStyle,color:e.seriesColors[I]}})}l.setOption(A)}},r=()=>{e.echartsOptions&&l.setOption({...e.echartsOptions})},a=()=>{let d=[];if(e.seriesOptions){const A=e.config.series.reduce((I,{evidenceSeriesType:v},F)=>((v==="reference_line"||v==="reference_area"||v==="reference_point")&&I.push(F),I),[]);for(let I=0;I<e.config.series.length;I++)A.includes(I)?d.push({}):d.push({...e.seriesOptions});l.setOption({series:d})}};l.setOption({...e.config,animationDuration:rl,animationDurationUpdate:rl}),n(),r(),a();const o=e.dispatch;l.on("click",function(d){o("click",d)});const f=s.parentElement,h=nn(()=>{l.resize({animation:{duration:rl}}),g()},100);let c;window.ResizeObserver&&f?(c=new ResizeObserver(h),c.observe(f)):window.addEventListener("resize",h);const g=()=>{if(e.showAllXAxisLabels){const d=l.getOption();if(!d)return;const A=new Set(d.series.flatMap(F=>{var Q;return(Q=F.data)==null?void 0:Q.map(V=>V[0])})),I=4/5,v=(s==null?void 0:s.clientWidth)??0;if(!e.swapXY){const F={xAxis:{axisLabel:{interval:0,overflow:e.xAxisLabelOverflow,width:v*I/A.size}}};l.setOption(F)}}},S=d=>{d.theme!==e.theme&&(l.dispose(),e=d,i()),e=d,l.setOption({...e.config,animationDuration:rl,animationDurationUpdate:rl},!0),n(),r(),a(),l.resize({animation:{duration:rl}}),g()};return h(),window[k=Symbol.for("chart renders")]??(window[k]=0),window[Symbol.for("chart renders")]++,{update(d){window[Symbol.for("chart renders")]++,S(d)},destroy(){c?c.unobserve(f):window.removeEventListener("resize",h),l.dispose(),ir(l.id)}}},rr=(s,e)=>{Ll("light",Os),Ll("dark",Ri),console.log("echartsCanvasDownloadAction",e.theme);const t=Ls(s,e.theme,{renderer:"canvas"});e.config.animation=!1,t.setOption(e.config);const l=()=>{if(e.seriesColors){const f=t.getOption();if(!f)return;const h={...f};for(const c of Object.keys(e.seriesColors)){const g=f.series.findIndex(S=>S.name===c);g!==-1&&(h.series[g]={...h.series[g],itemStyle:{...h.series[g].itemStyle,color:e.seriesColors[c]}})}t.setOption(h)}},i=()=>{e.echartsOptions&&t.setOption({...e.echartsOptions})},n=()=>{let f=[];if(e.seriesOptions){const h=e.config.series.reduce((c,{evidenceSeriesType:g},S)=>((g==="reference_line"||g==="reference_area"||g==="reference_point")&&c.push(S),c),[]);for(let c=0;c<e.config.series.length;c++)h.includes(c)?f.push({}):f.push({...e.seriesOptions});t.setOption({series:f})}};i(),l(),n();let r=t.getConnectedDataURL({type:"png",pixelRatio:3,backgroundColor:e.backgroundColor,excludeComponents:["toolbox"]});const a=new Date,o=new Date(a.getTime()-a.getTimezoneOffset()*6e4).toISOString().slice(0,19).replaceAll(":","-");return rn(r,(e.evidenceChartTitle??e.queryID??"evidence-chart")+`_${o}.png`),t.dispose(),{destroy(){t.dispose()}}},Ol=(s,e)=>{Ll("evidence-light",Os);const{config:t,ratio:l,echartsOptions:i,seriesOptions:n,seriesColors:r,isMap:a,extraHeight:o,width:f}=e;let h={renderer:"canvas"};a&&(h.height=f*.5+o,s&&s.parentNode&&(s.style.height=h.height+"px",s.parentNode.style.height=h.height+"px"));const c=Ls(s,"evidence-light",h);t.animation=!1,c.setOption(t),i&&c.setOption(i);const g=()=>{if(r){const A=c.getOption();if(!A)return;const I={...A};for(const v of Object.keys(r)){const F=A.series.findIndex(Q=>Q.name===v);F!==-1&&(I.series[F]={...I.series[F],itemStyle:{...I.series[F].itemStyle,color:r[v]}})}c.setOption(I)}},S=()=>{i&&c.setOption({...i})},k=()=>{let A=[];if(n){const I=t.series.reduce((v,{evidenceSeriesType:F},Q)=>((F==="reference_line"||F==="reference_area"||F==="reference_point")&&v.push(Q),v),[]);for(let v=0;v<t.series.length;v++)I.includes(v)?A.push({}):A.push({...n});c.setOption({series:A})}};S(),g(),k();let d=c.getConnectedDataURL({type:"jpeg",pixelRatio:l,backgroundColor:"#fff",excludeComponents:["toolbox"]});s.innerHTML=`<img src=${d} width="100%" style="
        position: absolute; 
        top: 0;
        user-select: all;
        -webkit-user-select: all;
        -moz-user-select: all;
        -ms-user-select: all;
    " />`,e.config.animation=!0};function or(s){let e;function t(n,r){return n[9]?fr:ur}let l=t(s),i=l(s);return{c(){i.c(),e=ot()},l(n){i.l(n),e=ot()},m(n,r){i.m(n,r),O(n,e,r)},p(n,r){l===(l=t(n))&&i?i.p(n,r):(i.d(1),i=l(n),i&&(i.c(),i.m(e.parentNode,e)))},d(n){n&&_(e),i.d(n)}}}function ar(s){let e,t,l,i;return{c(){e=K("div"),this.h()},l(n){e=X(n,"DIV",{class:!0,style:!0}),ie(e).forEach(_),this.h()},h(){T(e,"class","chart"),H(e,"height",s[1]),H(e,"width",s[2]),H(e,"margin-left","0"),H(e,"margin-top","15px"),H(e,"margin-bottom","10px"),H(e,"overflow","visible"),H(e,"break-inside","avoid")},m(n,r){O(n,e,r),l||(i=Yt(t=Ol.call(null,e,{config:s[0],ratio:2,echartsOptions:s[5],seriesOptions:s[6],seriesColors:s[13]})),l=!0)},p(n,r){r&2&&H(e,"height",n[1]),r&4&&H(e,"width",n[2]),t&&Vt(t.update)&&r&8289&&t.update.call(null,{config:n[0],ratio:2,echartsOptions:n[5],seriesOptions:n[6],seriesColors:n[13]})},d(n){n&&_(e),l=!1,i()}}}function ur(s){let e,t,l,i,n,r,a;return{c(){e=K("div"),l=x(),i=K("div"),this.h()},l(o){e=X(o,"DIV",{class:!0,style:!0}),ie(e).forEach(_),l=J(o),i=X(o,"DIV",{class:!0,style:!0}),ie(i).forEach(_),this.h()},h(){T(e,"class","chart md:hidden"),H(e,"height",s[1]),H(e,"width","650px"),H(e,"margin-left","0"),H(e,"margin-top","15px"),H(e,"margin-bottom","10px"),H(e,"overflow","visible"),H(e,"break-inside","avoid"),T(i,"class","chart hidden md:block"),H(i,"height",s[1]),H(i,"width","841px"),H(i,"margin-left","0"),H(i,"margin-top","15px"),H(i,"margin-bottom","10px"),H(i,"overflow","visible"),H(i,"break-inside","avoid")},m(o,f){O(o,e,f),O(o,l,f),O(o,i,f),r||(a=[Yt(t=Ol.call(null,e,{config:s[0],ratio:4,echartsOptions:s[5],seriesOptions:s[6],seriesColors:s[13],isMap:s[7],extraHeight:s[8],width:650})),Yt(n=Ol.call(null,i,{config:s[0],ratio:4,echartsOptions:s[5],seriesOptions:s[6],seriesColors:s[13],isMap:s[7],extraHeight:s[8],width:841}))],r=!0)},p(o,f){f&2&&H(e,"height",o[1]),t&&Vt(t.update)&&f&8673&&t.update.call(null,{config:o[0],ratio:4,echartsOptions:o[5],seriesOptions:o[6],seriesColors:o[13],isMap:o[7],extraHeight:o[8],width:650}),f&2&&H(i,"height",o[1]),n&&Vt(n.update)&&f&8673&&n.update.call(null,{config:o[0],ratio:4,echartsOptions:o[5],seriesOptions:o[6],seriesColors:o[13],isMap:o[7],extraHeight:o[8],width:841})},d(o){o&&(_(e),_(l),_(i)),r=!1,Dl(a)}}}function fr(s){let e,t,l,i,n,r,a;return{c(){e=K("div"),l=x(),i=K("div"),this.h()},l(o){e=X(o,"DIV",{class:!0,style:!0}),ie(e).forEach(_),l=J(o),i=X(o,"DIV",{class:!0,style:!0}),ie(i).forEach(_),this.h()},h(){T(e,"class","chart md:hidden"),H(e,"height",s[1]),H(e,"width",s[11]+"px"),H(e,"margin-left","0"),H(e,"margin-top","15px"),H(e,"margin-bottom","10px"),H(e,"overflow","visible"),H(e,"break-inside","avoid"),T(i,"class","chart hidden md:block"),H(i,"height",s[1]),H(i,"width",s[10]+"px"),H(i,"margin-left","0"),H(i,"margin-top","15px"),H(i,"margin-bottom","10px"),H(i,"overflow","visible"),H(i,"break-inside","avoid")},m(o,f){O(o,e,f),O(o,l,f),O(o,i,f),r||(a=[Yt(t=Ol.call(null,e,{config:s[0],ratio:4,echartsOptions:s[5],seriesOptions:s[6],seriesColors:s[13],isMap:s[7],extraHeight:s[8],width:s[11]})),Yt(n=Ol.call(null,i,{config:s[0],ratio:4,echartsOptions:s[5],seriesOptions:s[6],seriesColors:s[13],isMap:s[7],extraHeight:s[8],width:s[10]}))],r=!0)},p(o,f){f&2&&H(e,"height",o[1]),f&2048&&H(e,"width",o[11]+"px"),t&&Vt(t.update)&&f&10721&&t.update.call(null,{config:o[0],ratio:4,echartsOptions:o[5],seriesOptions:o[6],seriesColors:o[13],isMap:o[7],extraHeight:o[8],width:o[11]}),f&2&&H(i,"height",o[1]),f&1024&&H(i,"width",o[10]+"px"),n&&Vt(n.update)&&f&9697&&n.update.call(null,{config:o[0],ratio:4,echartsOptions:o[5],seriesOptions:o[6],seriesColors:o[13],isMap:o[7],extraHeight:o[8],width:o[10]})},d(o){o&&(_(e),_(l),_(i)),r=!1,Dl(a)}}}function dr(s){let e;function t(n,r){if(n[3])return ar;if(n[4])return or}let l=t(s),i=l&&l(s);return{c(){i&&i.c(),e=ot()},l(n){i&&i.l(n),e=ot()},m(n,r){i&&i.m(n,r),O(n,e,r)},p(n,[r]){l===(l=t(n))&&i?i.p(n,r):(i&&i.d(1),i=l&&l(n),i&&(i.c(),i.m(e.parentNode,e)))},i:ce,o:ce,d(n){n&&_(e),i&&i.d(n)}}}function hr(s,e,t){let l,i,n,r,a,o,f=ce,h=()=>(f(),f=bt(l,m=>t(13,o=m)),l);s.$$.on_destroy.push(()=>f());const{resolveColorsObject:c}=Et();let{config:g=void 0}=e,{height:S="291px"}=e,{width:k="100%"}=e,{copying:d=!1}=e,{printing:A=!1}=e,{echartsOptions:I=void 0}=e,{seriesOptions:v=void 0}=e,{seriesColors:F=void 0}=e,{isMap:Q=!1}=e,{extraHeight:V=void 0}=e,U=!1,j,D;const q=Al("gridConfig");return q&&(U=!0,{cols:j,gapWidth:D}=q),s.$$set=m=>{"config"in m&&t(0,g=m.config),"height"in m&&t(1,S=m.height),"width"in m&&t(2,k=m.width),"copying"in m&&t(3,d=m.copying),"printing"in m&&t(4,A=m.printing),"echartsOptions"in m&&t(5,I=m.echartsOptions),"seriesOptions"in m&&t(6,v=m.seriesOptions),"seriesColors"in m&&t(14,F=m.seriesColors),"isMap"in m&&t(7,Q=m.isMap),"extraHeight"in m&&t(8,V=m.extraHeight)},s.$$.update=()=>{s.$$.dirty&16384&&h(t(12,l=c(F))),s.$$.dirty&32768&&t(18,i=Math.min(Number(j),2)),s.$$.dirty&327680&&t(11,n=(650-Number(D)*(i-1))/i),s.$$.dirty&32768&&t(17,r=Math.min(Number(j),3)),s.$$.dirty&196608&&t(10,a=(841-Number(D)*(r-1))/r)},[g,S,k,d,A,I,v,Q,V,U,a,n,l,o,F,j,D,r,i]}class cr extends ft{constructor(e){super(),dt(this,e,hr,dr,ut,{config:0,height:1,width:2,copying:3,printing:4,echartsOptions:5,seriesOptions:6,seriesColors:14,isMap:7,extraHeight:8})}}function _r(s){let e,t,l="Loading...",i,n,r;return{c(){e=K("div"),t=K("span"),t.textContent=l,i=x(),n=K("div"),this.h()},l(a){e=X(a,"DIV",{role:!0,class:!0});var o=ie(e);t=X(o,"SPAN",{class:!0,"data-svelte-h":!0}),yt(t)!=="svelte-1wtojot"&&(t.textContent=l),i=J(o),n=X(o,"DIV",{class:!0,style:!0}),ie(n).forEach(_),o.forEach(_),this.h()},h(){T(t,"class","sr-only"),T(n,"class","bg-base-100 rounded-md max-w-[100%]"),H(n,"height",s[0]),H(n,"margin-top","15px"),H(n,"margin-bottom","31px"),T(e,"role","status"),T(e,"class","animate-pulse")},m(a,o){O(a,e,o),Z(e,t),Z(e,i),Z(e,n)},p(a,[o]){o&1&&H(n,"height",a[0])},i(a){a&&(r||Wt(()=>{r=As(e,on,{}),r.start()}))},o:ce,d(a){a&&_(e)}}}function mr(s,e,t){let{height:l="231px"}=e;return s.$$set=i=>{"height"in i&&t(0,l=i.height)},[l]}class yr extends ft{constructor(e){super(),dt(this,e,mr,_r,ut,{height:0})}}function fi(s){let e,t,l,i;const n=[gr,br],r=[];function a(o,f){return 1}return e=a(),t=r[e]=n[e](s),{c(){t.c(),l=ot()},l(o){t.l(o),l=ot()},m(o,f){r[e].m(o,f),O(o,l,f),i=!0},p(o,f){t.p(o,f)},i(o){i||(C(t),i=!0)},o(o){R(t),i=!1},d(o){o&&_(l),r[e].d(o)}}}function br(s){let e,t,l,i;return{c(){e=K("div"),this.h()},l(n){e=X(n,"DIV",{class:!0,style:!0}),ie(e).forEach(_),this.h()},h(){T(e,"class","chart svelte-19r8f8"),H(e,"height",s[3]),H(e,"width",s[4]),H(e,"overflow","visible"),H(e,"display",s[15]?"none":"inherit")},m(n,r){O(n,e,r),l||(i=Yt(t=nr.call(null,e,{config:s[0],...s[25],echartsOptions:s[9],seriesOptions:s[10],dispatch:s[24],renderer:s[6],connectGroup:s[12],xAxisLabelOverflow:s[13],seriesColors:s[19],theme:s[20]})),l=!0)},p(n,r){r[0]&8&&H(e,"height",n[3]),r[0]&16&&H(e,"width",n[4]),r[0]&32768&&H(e,"display",n[15]?"none":"inherit"),t&&Vt(t.update)&&r[0]&35141185&&t.update.call(null,{config:n[0],...n[25],echartsOptions:n[9],seriesOptions:n[10],dispatch:n[24],renderer:n[6],connectGroup:n[12],xAxisLabelOverflow:n[13],seriesColors:n[19],theme:n[20]})},i:ce,o:ce,d(n){n&&_(e),l=!1,i()}}}function gr(s){let e,t;return e=new yr({props:{height:s[3]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&8&&(n.height=l[3]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function di(s){let e,t,l,i=s[8]&&hi(s),n=s[5]&&s[7]&&ci(s);return{c(){e=K("div"),i&&i.c(),t=x(),n&&n.c(),this.h()},l(r){e=X(r,"DIV",{class:!0});var a=ie(e);i&&i.l(a),t=J(a),n&&n.l(a),a.forEach(_),this.h()},h(){T(e,"class","chart-footer svelte-19r8f8")},m(r,a){O(r,e,a),i&&i.m(e,null),Z(e,t),n&&n.m(e,null),l=!0},p(r,a){r[8]?i?(i.p(r,a),a[0]&256&&C(i,1)):(i=hi(r),i.c(),C(i,1),i.m(e,t)):i&&(et(),R(i,1,1,()=>{i=null}),tt()),r[5]&&r[7]?n?(n.p(r,a),a[0]&160&&C(n,1)):(n=ci(r),n.c(),C(n,1),n.m(e,null)):n&&(et(),R(n,1,1,()=>{n=null}),tt())},i(r){l||(C(i),C(n),l=!0)},o(r){R(i),R(n),l=!1},d(r){r&&_(e),i&&i.d(),n&&n.d()}}}function hi(s){let e,t;return e=new Es({props:{text:"Save Image",class:"download-button",downloadData:s[32],display:s[17],queryID:s[1],$$slots:{default:[kr]},$$scope:{ctx:s}}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&16384&&(n.downloadData=l[32]),i[0]&131072&&(n.display=l[17]),i[0]&2&&(n.queryID=l[1]),i[1]&32&&(n.$$scope={dirty:i,ctx:l}),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function kr(s){let e,t,l,i;return{c(){e=ul("svg"),t=ul("rect"),l=ul("circle"),i=ul("path"),this.h()},l(n){e=al(n,"svg",{xmlns:!0,width:!0,height:!0,viewBox:!0,fill:!0,stroke:!0,"stroke-width":!0,"stroke-linecap":!0,"stroke-linejoin":!0});var r=ie(e);t=al(r,"rect",{x:!0,y:!0,width:!0,height:!0,rx:!0}),ie(t).forEach(_),l=al(r,"circle",{cx:!0,cy:!0,r:!0}),ie(l).forEach(_),i=al(r,"path",{d:!0}),ie(i).forEach(_),r.forEach(_),this.h()},h(){T(t,"x","3"),T(t,"y","3"),T(t,"width","18"),T(t,"height","18"),T(t,"rx","2"),T(l,"cx","8.5"),T(l,"cy","8.5"),T(l,"r","1.5"),T(i,"d","M20.4 14.5L16 10 4 20"),T(e,"xmlns","http://www.w3.org/2000/svg"),T(e,"width","12"),T(e,"height","12"),T(e,"viewBox","0 0 24 24"),T(e,"fill","none"),T(e,"stroke","#000"),T(e,"stroke-width","2"),T(e,"stroke-linecap","round"),T(e,"stroke-linejoin","round")},m(n,r){O(n,e,r),Z(e,t),Z(e,l),Z(e,i)},p:ce,d(n){n&&_(e)}}}function ci(s){let e,t;return e=new Es({props:{text:"Download Data",data:s[5],queryID:s[1],class:"download-button",display:s[17]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&32&&(n.data=l[5]),i[0]&2&&(n.queryID=l[1]),i[0]&131072&&(n.display=l[17]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function _i(s){let e,t;return e=new an({props:{source:JSON.stringify(s[0],void 0,3),copyToClipboard:!0,$$slots:{default:[wr]},$$scope:{ctx:s}}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&1&&(n.source=JSON.stringify(l[0],void 0,3)),i[0]&1|i[1]&32&&(n.$$scope={dirty:i,ctx:l}),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function wr(s){let e=JSON.stringify(s[0],void 0,3)+"",t;return{c(){t=Xe(e)},l(l){t=Ve(l,e)},m(l,i){O(l,t,i)},p(l,i){i[0]&1&&e!==(e=JSON.stringify(l[0],void 0,3)+"")&&it(t,e)},d(l){l&&_(t)}}}function mi(s){let e,t,l,i;return{c(){e=K("div"),this.h()},l(n){e=X(n,"DIV",{class:!0,style:!0}),ie(e).forEach(_),this.h()},h(){T(e,"class","chart svelte-19r8f8"),H(e,"display","none"),H(e,"visibility","visible"),H(e,"height",s[3]),H(e,"width","666px"),H(e,"margin-left","0"),H(e,"margin-top","15px"),H(e,"margin-bottom","15px"),H(e,"overflow","visible")},m(n,r){O(n,e,r),l||(i=Yt(t=rr.call(null,e,{config:s[0],...s[25],echartsOptions:s[9],seriesOptions:s[10],seriesColors:s[19],queryID:s[1],evidenceChartTitle:s[2],theme:s[20],backgroundColor:s[21].colors["base-100"]})),l=!0)},p(n,r){r[0]&8&&H(e,"height",n[3]),t&&Vt(t.update)&&r[0]&37225991&&t.update.call(null,{config:n[0],...n[25],echartsOptions:n[9],seriesOptions:n[10],seriesColors:n[19],queryID:n[1],evidenceChartTitle:n[2],theme:n[20],backgroundColor:n[21].colors["base-100"]})},d(n){n&&_(e),l=!1,i()}}}function Sr(s){let e,t,l,i,n,r,a,o,f,h,c=!s[16]&&fi(s);l=new cr({props:{config:s[0],height:s[3],width:s[4],copying:s[15],printing:s[16],echartsOptions:s[9],seriesOptions:s[10],seriesColors:s[18]}});let g=(s[7]||s[8])&&di(s),S=s[11]&&!s[16]&&_i(s),k=s[14]&&mi(s);return{c(){e=K("div"),c&&c.c(),t=x(),fe(l.$$.fragment),i=x(),g&&g.c(),n=x(),S&&S.c(),r=x(),k&&k.c(),a=ot(),this.h()},l(d){e=X(d,"DIV",{role:!0,class:!0});var A=ie(e);c&&c.l(A),t=J(A),ue(l.$$.fragment,A),i=J(A),g&&g.l(A),n=J(A),S&&S.l(A),A.forEach(_),r=J(d),k&&k.l(d),a=ot(),this.h()},h(){T(e,"role","none"),T(e,"class","chart-container mt-2 mb-3 svelte-19r8f8")},m(d,A){O(d,e,A),c&&c.m(e,null),Z(e,t),ae(l,e,null),Z(e,i),g&&g.m(e,null),Z(e,n),S&&S.m(e,null),O(d,r,A),k&&k.m(d,A),O(d,a,A),o=!0,f||(h=[_t(window,"copy",s[27]),_t(window,"beforeprint",s[28]),_t(window,"afterprint",s[29]),_t(window,"export-beforeprint",s[30]),_t(window,"export-afterprint",s[31]),_t(e,"mouseenter",s[33]),_t(e,"mouseleave",s[34])],f=!0)},p(d,A){d[16]?c&&(et(),R(c,1,1,()=>{c=null}),tt()):c?(c.p(d,A),A[0]&65536&&C(c,1)):(c=fi(d),c.c(),C(c,1),c.m(e,t));const I={};A[0]&1&&(I.config=d[0]),A[0]&8&&(I.height=d[3]),A[0]&16&&(I.width=d[4]),A[0]&32768&&(I.copying=d[15]),A[0]&65536&&(I.printing=d[16]),A[0]&512&&(I.echartsOptions=d[9]),A[0]&1024&&(I.seriesOptions=d[10]),A[0]&262144&&(I.seriesColors=d[18]),l.$set(I),d[7]||d[8]?g?(g.p(d,A),A[0]&384&&C(g,1)):(g=di(d),g.c(),C(g,1),g.m(e,n)):g&&(et(),R(g,1,1,()=>{g=null}),tt()),d[11]&&!d[16]?S?(S.p(d,A),A[0]&67584&&C(S,1)):(S=_i(d),S.c(),C(S,1),S.m(e,null)):S&&(et(),R(S,1,1,()=>{S=null}),tt()),d[14]?k?k.p(d,A):(k=mi(d),k.c(),k.m(a.parentNode,a)):k&&(k.d(1),k=null)},i(d){o||(C(c),C(l.$$.fragment,d),C(g),C(S),o=!0)},o(d){R(c),R(l.$$.fragment,d),R(g),R(S),o=!1},d(d){d&&(_(e),_(r),_(a)),c&&c.d(),oe(l),g&&g.d(),S&&S.d(),k&&k.d(d),f=!1,Dl(h)}}}function Tr(s,e,t){let l;const i=["config","queryID","evidenceChartTitle","height","width","data","renderer","downloadableData","downloadableImage","echartsOptions","seriesOptions","printEchartsConfig","seriesColors","connectGroup","xAxisLabelOverflow"];let n=Us(e,i),r,a=ce,o=()=>(a(),a=bt(l,Y=>t(19,r=Y)),l),f,h;s.$$.on_destroy.push(()=>a());const{activeAppearance:c,theme:g,resolveColorsObject:S}=Et();St(s,c,Y=>t(20,f=Y)),St(s,g,Y=>t(21,h=Y));let{config:k=void 0}=e,{queryID:d=void 0}=e,{evidenceChartTitle:A=void 0}=e,{height:I="291px"}=e,{width:v="100%"}=e,{data:F}=e,{renderer:Q=void 0}=e,{downloadableData:V=void 0}=e,{downloadableImage:U=void 0}=e,{echartsOptions:j=void 0}=e,{seriesOptions:D=void 0}=e,{printEchartsConfig:q}=e,{seriesColors:m=void 0}=e,{connectGroup:B=void 0}=e,{xAxisLabelOverflow:N=void 0}=e;const P=Qi();let z=!1,$=!1,ee=!1,de=!1;const p=()=>{t(15,$=!0),Zi(),setTimeout(()=>{t(15,$=!1)},0)},le=()=>t(16,ee=!0),ne=()=>t(16,ee=!1),W=()=>t(16,ee=!0),te=()=>t(16,ee=!1),he=()=>{t(14,z=!0),setTimeout(()=>{t(14,z=!1)},0)},_e=()=>t(17,de=!0),Me=()=>t(17,de=!1);return s.$$set=Y=>{e=Nt(Nt({},e),El(Y)),t(25,n=Us(e,i)),"config"in Y&&t(0,k=Y.config),"queryID"in Y&&t(1,d=Y.queryID),"evidenceChartTitle"in Y&&t(2,A=Y.evidenceChartTitle),"height"in Y&&t(3,I=Y.height),"width"in Y&&t(4,v=Y.width),"data"in Y&&t(5,F=Y.data),"renderer"in Y&&t(6,Q=Y.renderer),"downloadableData"in Y&&t(7,V=Y.downloadableData),"downloadableImage"in Y&&t(8,U=Y.downloadableImage),"echartsOptions"in Y&&t(9,j=Y.echartsOptions),"seriesOptions"in Y&&t(10,D=Y.seriesOptions),"printEchartsConfig"in Y&&t(11,q=Y.printEchartsConfig),"seriesColors"in Y&&t(26,m=Y.seriesColors),"connectGroup"in Y&&t(12,B=Y.connectGroup),"xAxisLabelOverflow"in Y&&t(13,N=Y.xAxisLabelOverflow)},s.$$.update=()=>{s.$$.dirty[0]&67108864&&o(t(18,l=S(m)))},[k,d,A,I,v,F,Q,V,U,j,D,q,B,N,z,$,ee,de,l,r,f,h,c,g,P,n,m,p,le,ne,W,te,he,_e,Me]}class Cr extends ft{constructor(e){super(),dt(this,e,Tr,Sr,ut,{config:0,queryID:1,evidenceChartTitle:2,height:3,width:4,data:5,renderer:6,downloadableData:7,downloadableImage:8,echartsOptions:9,seriesOptions:10,printEchartsConfig:11,seriesColors:26,connectGroup:12,xAxisLabelOverflow:13},null,[-1,-1])}}function Il(s,e){const t=new Set(s.map(l=>l[e]));return Array.from(t)}function Ar(s,e){return Gt(s,un({count:fn(e)}))[0].count}function Er(s,e,t){let l;if(typeof t!="object")l=Gt(s,ws(e,Vs({xTotal:Ss(t)})),ms({percentOfX:Qs(t,"xTotal")}),Ys({percentOfX:t+"_pct"}));else{l=Gt(s,ms({valueSum:0}));for(let i=0;i<l.length;i++){l[i].valueSum=0;for(let n=0;n<t.length;n++)l[i].valueSum=l[i].valueSum+l[i][t[n]]}l=Gt(l,ws(e,Vs({xTotal:Ss("valueSum")})));for(let i=0;i<t.length;i++)l=Gt(l,ms({percentOfX:Qs(t[i],"xTotal")}),Ys({percentOfX:t[i]+"_pct"}))}return l}function Tl(s,e,t){return[...s].sort((l,i)=>(l[e]<i[e]?-1:1)*(t?1:-1))}function Ms(s,e,t){const l=e+t;return s%l<e?0:1}function Lr(s){let e,t;return e=new Ni({props:{error:s[14],title:s[8]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&16384&&(n.error=l[14]),i[0]&256&&(n.title=l[8]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Or(s){let e,t,l;const i=s[136].default,n=Ml(i,s,s[135],null);return t=new Cr({props:{config:s[20],height:s[15],width:s[13],data:s[0],queryID:s[6],evidenceChartTitle:s[7],showAllXAxisLabels:s[1],swapXY:s[3],echartsOptions:s[9],seriesOptions:s[10],printEchartsConfig:s[2],renderer:s[11],downloadableData:s[4],downloadableImage:s[5],connectGroup:s[12],xAxisLabelOverflow:s[23],seriesColors:s[16]}}),{c(){n&&n.c(),e=x(),fe(t.$$.fragment)},l(r){n&&n.l(r),e=J(r),ue(t.$$.fragment,r)},m(r,a){n&&n.m(r,a),O(r,e,a),ae(t,r,a),l=!0},p(r,a){n&&n.p&&(!l||a[4]&2048)&&Rl(n,i,r,r[135],l?Nl(i,r[135],a,null):Fl(r[135]),null);const o={};a[0]&1048576&&(o.config=r[20]),a[0]&32768&&(o.height=r[15]),a[0]&8192&&(o.width=r[13]),a[0]&1&&(o.data=r[0]),a[0]&64&&(o.queryID=r[6]),a[0]&128&&(o.evidenceChartTitle=r[7]),a[0]&2&&(o.showAllXAxisLabels=r[1]),a[0]&8&&(o.swapXY=r[3]),a[0]&512&&(o.echartsOptions=r[9]),a[0]&1024&&(o.seriesOptions=r[10]),a[0]&4&&(o.printEchartsConfig=r[2]),a[0]&2048&&(o.renderer=r[11]),a[0]&16&&(o.downloadableData=r[4]),a[0]&32&&(o.downloadableImage=r[5]),a[0]&4096&&(o.connectGroup=r[12]),a[0]&65536&&(o.seriesColors=r[16]),t.$set(o)},i(r){l||(C(n,r),C(t.$$.fragment,r),l=!0)},o(r){R(n,r),R(t.$$.fragment,r),l=!1},d(r){r&&_(e),n&&n.d(r),oe(t,r)}}}function Ir(s){let e,t,l,i;const n=[Or,Lr],r=[];function a(o,f){return o[14]?1:0}return e=a(s),t=r[e]=n[e](s),{c(){t.c(),l=ot()},l(o){t.l(o),l=ot()},m(o,f){r[e].m(o,f),O(o,l,f),i=!0},p(o,f){let h=e;e=a(o),e===h?r[e].p(o,f):(et(),R(r[h],1,1,()=>{r[h]=null}),tt(),t=r[e],t?t.p(o,f):(t=r[e]=n[e](o),t.c()),C(t,1),t.m(l.parentNode,l))},i(o){i||(C(t),i=!0)},o(o){R(t),i=!1},d(o){o&&_(l),r[e].d(o)}}}function Dr(s,e,t){let l,i,n,r,a,o=ce,f=()=>(o(),o=bt(n,w=>t(131,a=w)),n),h,c,g=ce,S=()=>(g(),g=bt(i,w=>t(133,c=w)),i),k,d=ce,A=()=>(d(),d=bt(l,w=>t(134,k=w)),l),I;s.$$.on_destroy.push(()=>o()),s.$$.on_destroy.push(()=>g()),s.$$.on_destroy.push(()=>d());let{$$slots:v={},$$scope:F}=e,Q=Cs({}),V=Cs({});St(s,V,w=>t(20,I=w));const{theme:U,resolveColor:j,resolveColorsObject:D,resolveColorPalette:q}=Et();St(s,U,w=>t(132,h=w));let{data:m=void 0}=e,{queryID:B=void 0}=e,{x:N=void 0}=e,{y:P=void 0}=e,{y2:z=void 0}=e,{series:$=void 0}=e,{size:ee=void 0}=e,{tooltipTitle:de=void 0}=e,{showAllXAxisLabels:p=void 0}=e,{printEchartsConfig:le=!1}=e,ne=!!P,W=!!N,{swapXY:te=!1}=e,{title:he=void 0}=e,{subtitle:_e=void 0}=e,{chartType:Me="Chart"}=e,{bubble:Y=!1}=e,{hist:re=!1}=e,{boxplot:we=!1}=e,pe,{xType:be=void 0}=e,{xAxisTitle:Ie="false"}=e,{xBaseline:Se=!0}=e,{xTickMarks:Te=!1}=e,{xGridlines:ge=!1}=e,{xAxisLabels:De=!0}=e,{sort:Ae=!0}=e,{xFmt:Je=void 0}=e,{xMin:Re=void 0}=e,{xMax:Ee=void 0}=e,{yLog:me=!1}=e,{yType:Qe=me===!0?"log":"value"}=e,{yLogBase:Ge=10}=e,{yAxisTitle:Le="false"}=e,{yBaseline:ve=!1}=e,{yTickMarks:ye=!1}=e,{yGridlines:Ze=!0}=e,{yAxisLabels:M=!0}=e,{yMin:Oe=void 0}=e,{yMax:Ke=void 0}=e,{yScale:qe=!1}=e,{yFmt:Fe=void 0}=e,{yAxisColor:nt="true"}=e,{y2AxisTitle:lt="false"}=e,{y2Baseline:xe=!1}=e,{y2TickMarks:E=!1}=e,{y2Gridlines:G=!0}=e,{y2AxisLabels:ke=!0}=e,{y2Min:Ne=void 0}=e,{y2Max:je=void 0}=e,{y2Scale:Pe=!1}=e,{y2Fmt:ze=void 0}=e,{y2AxisColor:We="true"}=e,{sizeFmt:Be=void 0}=e,{colorPalette:Ye="default"}=e,{legend:Ce=void 0}=e,{echartsOptions:u=void 0}=e,{seriesOptions:L=void 0}=e,{seriesColors:kt=void 0}=e,{stackType:wt=void 0}=e,{stacked100:mt=!1}=e,{chartAreaHeight:rt}=e,{renderer:y=void 0}=e,{downloadableData:b=!0}=e,{downloadableImage:Pt=!0}=e,{connectGroup:dl=void 0}=e,{leftPadding:Xt=void 0}=e,{rightPadding:Kt=void 0}=e,{xLabelWrap:Dt=!1}=e;const vl=Dt?"break":"truncate";let Ue,zt,pt=[],Qt=[],Wl,hl,Ct,Yl,At,ct,Ot,ql,Vl,cl,Pl,Xl,zl,Zt,Kl,Ql,_l,Jt,Zl,Jl,xl,$l,es,ts,ls,ss,is,ns,rs,xt,ml,yl,pl,Bl,os,as,$t,us,fs,Ul,Rs,ds,Bt=[],el=!0,It=[],bl=[],Tt,gl,hs,Ut;return s.$$set=w=>{"data"in w&&t(0,m=w.data),"queryID"in w&&t(6,B=w.queryID),"x"in w&&t(24,N=w.x),"y"in w&&t(25,P=w.y),"y2"in w&&t(49,z=w.y2),"series"in w&&t(50,$=w.series),"size"in w&&t(51,ee=w.size),"tooltipTitle"in w&&t(52,de=w.tooltipTitle),"showAllXAxisLabels"in w&&t(1,p=w.showAllXAxisLabels),"printEchartsConfig"in w&&t(2,le=w.printEchartsConfig),"swapXY"in w&&t(3,te=w.swapXY),"title"in w&&t(7,he=w.title),"subtitle"in w&&t(53,_e=w.subtitle),"chartType"in w&&t(8,Me=w.chartType),"bubble"in w&&t(54,Y=w.bubble),"hist"in w&&t(55,re=w.hist),"boxplot"in w&&t(56,we=w.boxplot),"xType"in w&&t(26,be=w.xType),"xAxisTitle"in w&&t(27,Ie=w.xAxisTitle),"xBaseline"in w&&t(28,Se=w.xBaseline),"xTickMarks"in w&&t(29,Te=w.xTickMarks),"xGridlines"in w&&t(30,ge=w.xGridlines),"xAxisLabels"in w&&t(31,De=w.xAxisLabels),"sort"in w&&t(32,Ae=w.sort),"xFmt"in w&&t(57,Je=w.xFmt),"xMin"in w&&t(58,Re=w.xMin),"xMax"in w&&t(59,Ee=w.xMax),"yLog"in w&&t(33,me=w.yLog),"yType"in w&&t(60,Qe=w.yType),"yLogBase"in w&&t(61,Ge=w.yLogBase),"yAxisTitle"in w&&t(34,Le=w.yAxisTitle),"yBaseline"in w&&t(35,ve=w.yBaseline),"yTickMarks"in w&&t(36,ye=w.yTickMarks),"yGridlines"in w&&t(37,Ze=w.yGridlines),"yAxisLabels"in w&&t(38,M=w.yAxisLabels),"yMin"in w&&t(62,Oe=w.yMin),"yMax"in w&&t(63,Ke=w.yMax),"yScale"in w&&t(39,qe=w.yScale),"yFmt"in w&&t(64,Fe=w.yFmt),"yAxisColor"in w&&t(65,nt=w.yAxisColor),"y2AxisTitle"in w&&t(40,lt=w.y2AxisTitle),"y2Baseline"in w&&t(41,xe=w.y2Baseline),"y2TickMarks"in w&&t(42,E=w.y2TickMarks),"y2Gridlines"in w&&t(43,G=w.y2Gridlines),"y2AxisLabels"in w&&t(44,ke=w.y2AxisLabels),"y2Min"in w&&t(66,Ne=w.y2Min),"y2Max"in w&&t(67,je=w.y2Max),"y2Scale"in w&&t(45,Pe=w.y2Scale),"y2Fmt"in w&&t(68,ze=w.y2Fmt),"y2AxisColor"in w&&t(69,We=w.y2AxisColor),"sizeFmt"in w&&t(70,Be=w.sizeFmt),"colorPalette"in w&&t(71,Ye=w.colorPalette),"legend"in w&&t(46,Ce=w.legend),"echartsOptions"in w&&t(9,u=w.echartsOptions),"seriesOptions"in w&&t(10,L=w.seriesOptions),"seriesColors"in w&&t(72,kt=w.seriesColors),"stackType"in w&&t(73,wt=w.stackType),"stacked100"in w&&t(74,mt=w.stacked100),"chartAreaHeight"in w&&t(47,rt=w.chartAreaHeight),"renderer"in w&&t(11,y=w.renderer),"downloadableData"in w&&t(4,b=w.downloadableData),"downloadableImage"in w&&t(5,Pt=w.downloadableImage),"connectGroup"in w&&t(12,dl=w.connectGroup),"leftPadding"in w&&t(75,Xt=w.leftPadding),"rightPadding"in w&&t(76,Kt=w.rightPadding),"xLabelWrap"in w&&t(48,Dt=w.xLabelWrap),"$$scope"in w&&t(135,F=w.$$scope)},s.$$.update=()=>{var w,Fs,Ns,vs,qs,Ps;if(s.$$.dirty[0]&4&&t(2,le=$e(le)),s.$$.dirty[0]&8&&t(3,te=$e(te)),s.$$.dirty[0]&268435456&&t(28,Se=$e(Se)),s.$$.dirty[0]&536870912&&t(29,Te=$e(Te)),s.$$.dirty[0]&1073741824&&t(30,ge=$e(ge)),s.$$.dirty[1]&1&&t(31,De=$e(De)),s.$$.dirty[1]&2&&t(32,Ae=$e(Ae)),s.$$.dirty[1]&4&&t(33,me=$e(me)),s.$$.dirty[1]&16&&t(35,ve=$e(ve)),s.$$.dirty[1]&32&&t(36,ye=$e(ye)),s.$$.dirty[1]&64&&t(37,Ze=$e(Ze)),s.$$.dirty[1]&128&&t(38,M=$e(M)),s.$$.dirty[1]&256&&t(39,qe=$e(qe)),s.$$.dirty[2]&8&&A(t(19,l=j(nt))),s.$$.dirty[1]&1024&&t(41,xe=$e(xe)),s.$$.dirty[1]&2048&&t(42,E=$e(E)),s.$$.dirty[1]&4096&&t(43,G=$e(G)),s.$$.dirty[1]&8192&&t(44,ke=$e(ke)),s.$$.dirty[1]&16384&&t(45,Pe=$e(Pe)),s.$$.dirty[2]&128&&S(t(18,i=j(We))),s.$$.dirty[2]&512&&f(t(17,n=q(Ye))),s.$$.dirty[2]&1024&&t(16,r=D(kt)),s.$$.dirty[0]&16&&t(4,b=$e(b)),s.$$.dirty[0]&32&&t(5,Pt=$e(Pt)),s.$$.dirty[1]&131072&&t(48,Dt=$e(Dt)),s.$$.dirty[0]&2130731403|s.$$.dirty[1]&2147352575|s.$$.dirty[2]&2147481975|s.$$.dirty[3]&2147483647|s.$$.dirty[4]&2047)try{if(t(14,gl=void 0),t(124,Bt=[]),t(83,Qt=[]),t(126,It=[]),t(127,bl=[]),t(85,hl=[]),t(77,ne=!!P),t(78,W=!!N),Ts(m),t(80,Ue=Sl(m)),t(81,zt=Object.keys(Ue)),W||t(24,N=zt[0]),!ne){t(82,pt=zt.filter(function(se){return![N,$,ee].includes(se)}));for(let se=0;se<pt.length;se++)t(85,hl=pt[se]),t(84,Wl=Ue[hl].type),Wl==="number"&&Qt.push(hl);t(25,P=Qt.length>1?Qt:Qt[0])}Y?t(79,pe={x:N,y:P,size:ee}):re?t(79,pe={x:N}):we?t(79,pe={}):t(79,pe={x:N,y:P});for(let se in pe)pe[se]==null&&Bt.push(se);if(Bt.length===1)throw Error(new Intl.ListFormat().format(Bt)+" is required");if(Bt.length>1)throw Error(new Intl.ListFormat().format(Bt)+" are required");if(mt===!0&&P.includes("_pct")&&el===!1)if(typeof P=="object"){for(let se=0;se<P.length;se++)t(25,P[se]=P[se].replace("_pct",""),P);t(125,el=!1)}else t(25,P=P.replace("_pct","")),t(125,el=!1);if(N&&It.push(N),P)if(typeof P=="object")for(t(128,Tt=0);Tt<P.length;t(128,Tt++,Tt))It.push(P[Tt]);else It.push(P);if(z)if(typeof z=="object")for(t(128,Tt=0);Tt<z.length;t(128,Tt++,Tt))It.push(z[Tt]);else It.push(z);if(ee&&It.push(ee),$&&bl.push($),de&&bl.push(de),Ts(m,It,bl),mt===!0){if(t(0,m=Er(m,N,P)),typeof P=="object"){for(let se=0;se<P.length;se++)t(25,P[se]=P[se]+"_pct",P);t(125,el=!1)}else t(25,P=P+"_pct"),t(125,el=!1);t(80,Ue=Sl(m))}switch(t(86,Ct=Ue[N].type),Ct){case"number":t(86,Ct="value");break;case"string":t(86,Ct="category");break;case"date":t(86,Ct="time");break;default:break}if(t(26,be=be==="category"?"category":Ct),p?t(1,p=p==="true"||p===!0):t(1,p=be==="category"),te&&be!=="category")throw Error("Horizontal charts do not support a value or time-based x-axis. You can either change your SQL query to output string values or set swapXY=false.");if(te&&z)throw Error("Horizontal charts do not support a secondary y-axis. You can either set swapXY=false or remove the y2 prop from your chart.");if(te&&t(26,be="category"),t(87,Yl=Ct==="value"&&be==="category"),t(0,m=Ae?Ct==="category"?Tl(m,P,!1):Tl(m,N,!0):m),Ct==="time"&&t(0,m=Tl(m,N,!0)),t(129,hs=Sl(m,"array")),t(130,Ut=hs.filter(se=>se.type==="date")),t(130,Ut=Ut.map(se=>se.id)),Ut.length>0)for(let se=0;se<Ut.length;se++)t(0,m=dn(m,Ut[se]));Je?t(88,At=gt(Je,(w=Ue[N].format)==null?void 0:w.valueType)):t(88,At=Ue[N].format),P?Fe?typeof P=="object"?t(89,ct=gt(Fe,(Fs=Ue[P[0]].format)==null?void 0:Fs.valueType)):t(89,ct=gt(Fe,(Ns=Ue[P].format)==null?void 0:Ns.valueType)):typeof P=="object"?t(89,ct=Ue[P[0]].format):t(89,ct=Ue[P].format):t(89,ct="str"),z&&(ze?typeof z=="object"?t(90,Ot=gt(ze,(vs=Ue[z[0]].format)==null?void 0:vs.valueType)):t(90,Ot=gt(ze,(qs=Ue[z].format)==null?void 0:qs.valueType)):typeof z=="object"?t(90,Ot=Ue[z[0]].format):t(90,Ot=Ue[z].format)),ee&&(Be?t(91,ql=gt(Be,(Ps=Ue[ee].format)==null?void 0:Ps.valueType)):t(91,ql=Ue[ee].format)),t(92,Vl=Ue[N].columnUnitSummary),P&&(typeof P=="object"?t(93,cl=Ue[P[0]].columnUnitSummary):t(93,cl=Ue[P].columnUnitSummary)),z&&(typeof z=="object"?t(94,Pl=Ue[z[0]].columnUnitSummary):t(94,Pl=Ue[z].columnUnitSummary)),t(27,Ie=Ie==="true"?Ft(N,At):Ie==="false"?"":Ie),t(34,Le=Le==="true"?typeof P=="object"?"":Ft(P,ct):Le==="false"?"":Le),t(40,lt=lt==="true"?typeof z=="object"?"":Ft(z,Ot):lt==="false"?"":lt);let tl=typeof P=="object"?P.length:1,zs=$?Ar(m,$):1,kl=tl*zs,cs=typeof z=="object"?z.length:z?1:0,_s=kl+cs;if(Ce!==void 0&&t(46,Ce=Ce==="true"||Ce===!0),t(46,Ce=Ce??_s>1),mt===!0&&me===!0)throw Error("Log axis cannot be used in a 100% stacked chart");if(wt==="stacked"&&_s>1&&me===!0)throw Error("Log axis cannot be used in a stacked chart");let ll;if(typeof P=="object"){ll=Ue[P[0]].columnUnitSummary.min;for(let se=0;se<P.length;se++)Ue[P[se]].columnUnitSummary.min<ll&&(ll=Ue[P[se]].columnUnitSummary.min)}else P&&(ll=Ue[P].columnUnitSummary.min);if(me===!0&&ll<=0&&ll!==null)throw Error("Log axis cannot display values less than or equal to zero");Q.update(se=>({...se,data:m,x:N,y:P,y2:z,series:$,swapXY:te,sort:Ae,xType:be,xFormat:At,yFormat:ct,y2Format:Ot,sizeFormat:ql,xMismatch:Yl,size:ee,yMin:Oe,y2Min:Ne,columnSummary:Ue,xAxisTitle:Ie,yAxisTitle:Le,y2AxisTitle:lt,tooltipTitle:de,chartAreaHeight:rt,chartType:Me,yCount:tl,y2Count:cs})),t(95,Xl=Il(m,N));let ps;if(te?t(96,zl={type:Qe,logBase:Ge,position:"top",axisLabel:{show:M,hideOverlap:!0,showMaxLabel:!0,formatter(se){return Gl(se,ct,cl)},margin:4},min:Oe,max:Ke,scale:qe,splitLine:{show:Ze},axisLine:{show:ve,onZero:!1},axisTick:{show:ye},boundaryGap:!1,z:2}):t(96,zl={type:be,min:Re,max:Ee,tooltip:{show:!0,position:"inside",formatter(se){if(se.isTruncated())return se.name}},splitLine:{show:ge},axisLine:{show:Se},axisTick:{show:Te},axisLabel:{show:De,hideOverlap:!0,showMaxLabel:be==="category"||be==="value",formatter:be==="time"||be==="category"?!1:function(se){return Gl(se,At,Vl)},margin:6},scale:!0,z:2}),te?t(97,Zt={type:be,inverse:"true",splitLine:{show:ge},axisLine:{show:Se},axisTick:{show:Te},axisLabel:{show:De,hideOverlap:!0},scale:!0,min:Re,max:Ee,z:2}):(t(97,Zt={type:Qe,logBase:Ge,splitLine:{show:Ze},axisLine:{show:ve,onZero:!1},axisTick:{show:ye},axisLabel:{show:M,hideOverlap:!0,margin:4,formatter(se){return Gl(se,ct,cl)},color:z?k==="true"?a[0]:k!=="false"?k:void 0:void 0},name:Le,nameLocation:"end",nameTextStyle:{align:"left",verticalAlign:"top",padding:[0,5,0,0],color:z?k==="true"?a[0]:k!=="false"?k:void 0:void 0},nameGap:6,min:Oe,max:Ke,scale:qe,boundaryGap:["0%","1%"],z:2}),ps={type:"value",show:!1,alignTicks:!0,splitLine:{show:G},axisLine:{show:xe,onZero:!1},axisTick:{show:E},axisLabel:{show:ke,hideOverlap:!0,margin:4,formatter(se){return Gl(se,Ot,Pl)},color:c==="true"?a[kl]:c!=="false"?c:void 0},name:lt,nameLocation:"end",nameTextStyle:{align:"right",verticalAlign:"top",padding:[0,0,0,5],color:c==="true"?a[kl]:c!=="false"?c:void 0},nameGap:6,min:Ne,max:je,scale:Pe,boundaryGap:["0%","1%"],z:2},t(97,Zt=[Zt,ps])),rt){if(t(47,rt=Number(rt)),isNaN(rt))throw Error("chartAreaHeight must be a number");if(rt<=0)throw Error("chartAreaHeight must be a positive number")}else t(47,rt=180);t(100,_l=!!he),t(101,Jt=!!_e),t(102,Zl=Ce*($!==null||typeof P=="object"&&P.length>1)),t(103,Jl=Le!==""&&te),t(104,xl=Ie!==""&&!te),t(105,$l=15),t(106,es=13),t(107,ts=6*Jt),t(108,ls=_l*$l+Jt*es+ts*Math.max(_l,Jt)),t(109,ss=10),t(110,is=10),t(111,ns=14),t(112,rs=14),t(113,xt=15),t(113,xt=xt*Zl),t(114,ml=7),t(114,ml=ml*Math.max(_l,Jt)),t(115,yl=ls+ml),t(116,pl=yl+xt+rs*Jl+ss),t(117,Bl=xl*ns+is),t(121,us=8),t(123,Ul=1),te&&(t(122,fs=Xl.length),t(123,Ul=Math.max(1,fs/us))),t(118,os=rt*Ul+pl+Bl),t(119,as=yl+xt+7),t(15,Rs=os+"px"),t(13,ds="100%"),t(120,$t=te?Le:Ie),$t!==""&&t(120,$t=$t+" →"),t(98,Kl={id:"horiz-axis-title",type:"text",style:{text:$t,textAlign:"right",fill:h.colors["base-content-muted"]},cursor:"auto",right:te?"2%":"3%",top:te?as:null,bottom:te?null:"2%"}),t(99,Ql={title:{text:he,subtext:_e,subtextStyle:{width:ds}},tooltip:{trigger:"axis",show:!0,formatter(se){let sl,il,nl,Hl;if(_s>1){il=se[0].value[te?1:0],sl=`<span id="tooltip" style='font-weight: 600;'>${at(il,At)}</span>`;for(let Ht=se.length-1;Ht>=0;Ht--)se[Ht].seriesName!=="stackTotal"&&(nl=se[Ht].value[te?0:1],sl=sl+`<br> <span style='font-size: 11px;'>${se[Ht].marker} ${se[Ht].seriesName}<span/><span style='float:right; margin-left: 10px; font-size: 12px;'>${at(nl,Ms(se[Ht].componentIndex,tl,cs)===0?ct:Ot)}</span>`)}else be==="value"?(il=se[0].value[te?1:0],nl=se[0].value[te?0:1],Hl=se[0].seriesName,sl=`<span id="tooltip" style='font-weight: 600;'>${Ft(N,At)}: </span><span style='float:right; margin-left: 10px;'>${at(il,At)}</span><br/><span style='font-weight: 600;'>${Ft(Hl,ct)}: </span><span style='float:right; margin-left: 10px;'>${at(nl,ct)}</span>`):(il=se[0].value[te?1:0],nl=se[0].value[te?0:1],Hl=se[0].seriesName,sl=`<span id="tooltip" style='font-weight: 600;'>${at(il,At)}</span><br/><span>${Ft(Hl,ct)}: </span><span style='float:right; margin-left: 10px;'>${at(nl,ct)}</span>`);return sl},confine:!0,axisPointer:{type:"shadow"},extraCssText:'box-shadow: 0 3px 6px rgba(0,0,0,.15); box-shadow: 0 2px 4px rgba(0,0,0,.12); z-index: 1; font-feature-settings: "cv02", "tnum";',order:"valueDesc"},legend:{show:Ce,type:"scroll",top:yl,padding:[0,0,0,0],data:[]},grid:{left:Xt??(te?"1%":"0.8%"),right:Kt??(te?"4%":"3%"),bottom:Bl,top:pl,containLabel:!0},xAxis:zl,yAxis:Zt,series:[],animation:!0,graphic:Kl,color:a}),V.update(()=>Ql)}catch(tl){if(t(14,gl=tl.message),console.error("\x1B[31m%s\x1B[0m",`Error in ${Me}: ${tl.message}`),Fi)throw gl;Q.update(kl=>({...kl,error:gl}))}s.$$.dirty[0]&1},ks(Is,Q),ks(Ds,V),[m,p,le,te,b,Pt,B,he,Me,u,L,y,dl,ds,gl,Rs,r,n,i,l,I,V,U,vl,N,P,be,Ie,Se,Te,ge,De,Ae,me,Le,ve,ye,Ze,M,qe,lt,xe,E,G,ke,Pe,Ce,rt,Dt,z,$,ee,de,_e,Y,re,we,Je,Re,Ee,Qe,Ge,Oe,Ke,Fe,nt,Ne,je,ze,We,Be,Ye,kt,wt,mt,Xt,Kt,ne,W,pe,Ue,zt,pt,Qt,Wl,hl,Ct,Yl,At,ct,Ot,ql,Vl,cl,Pl,Xl,zl,Zt,Kl,Ql,_l,Jt,Zl,Jl,xl,$l,es,ts,ls,ss,is,ns,rs,xt,ml,yl,pl,Bl,os,as,$t,us,fs,Ul,Bt,el,It,bl,Tt,hs,Ut,a,h,c,k,F,v]}class Mr extends ft{constructor(e){super(),dt(this,e,Dr,Ir,ut,{data:0,queryID:6,x:24,y:25,y2:49,series:50,size:51,tooltipTitle:52,showAllXAxisLabels:1,printEchartsConfig:2,swapXY:3,title:7,subtitle:53,chartType:8,bubble:54,hist:55,boxplot:56,xType:26,xAxisTitle:27,xBaseline:28,xTickMarks:29,xGridlines:30,xAxisLabels:31,sort:32,xFmt:57,xMin:58,xMax:59,yLog:33,yType:60,yLogBase:61,yAxisTitle:34,yBaseline:35,yTickMarks:36,yGridlines:37,yAxisLabels:38,yMin:62,yMax:63,yScale:39,yFmt:64,yAxisColor:65,y2AxisTitle:40,y2Baseline:41,y2TickMarks:42,y2Gridlines:43,y2AxisLabels:44,y2Min:66,y2Max:67,y2Scale:45,y2Fmt:68,y2AxisColor:69,sizeFmt:70,colorPalette:71,legend:46,echartsOptions:9,seriesOptions:10,seriesColors:72,stackType:73,stacked100:74,chartAreaHeight:47,renderer:11,downloadableData:4,downloadableImage:5,connectGroup:12,leftPadding:75,rightPadding:76,xLabelWrap:48},null,[-1,-1,-1,-1,-1])}}function Rr(s){let e;const t=s[7].default,l=Ml(t,s,s[8],null);return{c(){l&&l.c()},l(i){l&&l.l(i)},m(i,n){l&&l.m(i,n),e=!0},p(i,n){l&&l.p&&(!e||n&256)&&Rl(l,t,i,i[8],e?Nl(t,i[8],n,null):Fl(i[8]),null)},i(i){e||(C(l,i),e=!0)},o(i){R(l,i),e=!1},d(i){l&&l.d(i)}}}function Fr(s){let e,t;const l=[s[5],{data:ht.isQuery(s[11])?Array.from(s[11]):s[11]},{queryID:s[6]}];let i={$$slots:{default:[Rr]},$$scope:{ctx:s}};for(let n=0;n<l.length;n+=1)i=Nt(i,l[n]);return e=new Mr({props:i}),{c(){fe(e.$$.fragment)},l(n){ue(e.$$.fragment,n)},m(n,r){ae(e,n,r),t=!0},p(n,r){const a=r&2144?qi(l,[r&32&&Pi(n[5]),r&2048&&{data:ht.isQuery(n[11])?Array.from(n[11]):n[11]},r&64&&{queryID:n[6]}]):{};r&256&&(a.$$scope={dirty:r,ctx:n}),e.$set(a)},i(n){t||(C(e.$$.fragment,n),t=!0)},o(n){R(e.$$.fragment,n),t=!1},d(n){oe(e,n)}}}function Nr(s){let e,t;return e=new zi({props:{slot:"empty",emptyMessage:s[2],emptySet:s[1],chartType:s[5].chartType,isInitial:s[4]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i&4&&(n.emptyMessage=l[2]),i&2&&(n.emptySet=l[1]),i&32&&(n.chartType=l[5].chartType),i&16&&(n.isInitial=l[4]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function vr(s){let e,t;return e=new Ni({props:{slot:"error",title:s[5].chartType,error:s[11].error.message}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i&32&&(n.title=l[5].chartType),i&2048&&(n.error=l[11].error.message),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function qr(s){let e,t;return e=new vi({props:{data:s[0],height:s[3],$$slots:{error:[vr,({loaded:l})=>({11:l}),({loaded:l})=>l?2048:0],empty:[Nr],default:[Fr,({loaded:l})=>({11:l}),({loaded:l})=>l?2048:0]},$$scope:{ctx:s}}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,[i]){const n={};i&1&&(n.data=l[0]),i&8&&(n.height=l[3]),i&2358&&(n.$$scope={dirty:i,ctx:l}),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Pr(s,e,t){let l,{$$slots:i={},$$scope:n}=e,{data:r}=e;const a=ht.isQuery(r)?r.hash:void 0;let o=(r==null?void 0:r.hash)===a,{emptySet:f=void 0}=e,{emptyMessage:h=void 0}=e,{height:c=200}=e,g=r==null?void 0:r.id;return s.$$set=S=>{t(10,e=Nt(Nt({},e),El(S))),"data"in S&&t(0,r=S.data),"emptySet"in S&&t(1,f=S.emptySet),"emptyMessage"in S&&t(2,h=S.emptyMessage),"height"in S&&t(3,c=S.height),"$$scope"in S&&t(8,n=S.$$scope)},s.$$.update=()=>{s.$$.dirty&1&&t(4,o=(r==null?void 0:r.hash)===a),t(5,l={...Object.fromEntries(Object.entries(e).filter(([,S])=>S!==void 0))})},e=El(e),[r,f,h,c,o,l,g,i,n]}class Hi extends ft{constructor(e){super(),dt(this,e,Pr,qr,ut,{data:0,emptySet:1,emptyMessage:2,height:3})}}function Gi(s,e,t,l,i,n,r,a,o,f,h=void 0,c=void 0,g=void 0,S=void 0){function k(m,B,N,P){let z={name:B,data:m,yAxisIndex:N};return z={...P,...z},z}let d,A,I,v=[],F,Q,V,U,j;function D(m,B){const N=[];function P($){return typeof $>"u"}function z($,ee){P($)||(Array.isArray($)?$.forEach(de=>N.push([de,ee])):N.push([$,ee]))}return z(m,0),z(B,1),N}let q=D(t,g);if(l!=null&&q.length===1)for(U=Il(s,l),d=0;d<U.length;d++){if(Q=s.filter(m=>m[l]===U[d]),i?F=Q.map(m=>[m[q[0][0]],a?m[e].toString():m[e]]):F=Q.map(m=>[a?m[e].toString():m[e],m[q[0][0]]]),h){let m=Q.map(B=>B[h]);F.forEach((B,N)=>B.push(m[N]))}if(c){let m=Q.map(B=>B[c]);F.forEach((B,N)=>B.push(m[N]))}V=U[d]??"null",j=q[0][1],I=k(F,V,j,n),v.push(I)}if(l!=null&&q.length>1)for(U=Il(s,l),d=0;d<U.length;d++)for(Q=s.filter(m=>m[l]===U[d]),A=0;A<q.length;A++){if(i?F=Q.map(m=>[m[q[A][0]],a?m[e].toString():m[e]]):F=Q.map(m=>[a?m[e].toString():m[e],m[q[A][0]]]),h){let m=Q.map(B=>B[h]);F.forEach((B,N)=>B.push(m[N]))}if(c){let m=Q.map(B=>B[c]);F.forEach((B,N)=>B.push(m[N]))}V=(U[d]??"null")+" - "+o[q[A][0]].title,j=q[A][1],I=k(F,V,j,n),v.push(I)}if(l==null&&q.length>1)for(d=0;d<q.length;d++){if(i?F=s.map(m=>[m[q[d][0]],a?m[e].toString():m[e]]):F=s.map(m=>[a?m[e].toString():m[e],m[q[d][0]]]),h){let m=s.map(B=>B[h]);F.forEach((B,N)=>B.push(m[N]))}if(c){let m=s.map(B=>B[c]);F.forEach((B,N)=>B.push(m[N]))}V=o[q[d][0]].title,j=q[d][1],I=k(F,V,j,n),v.push(I)}if(l==null&&q.length===1){if(i?F=s.map(m=>[m[q[0][0]],a?m[e].toString():m[e]]):F=s.map(m=>[a?m[e].toString():m[e],m[q[0][0]]]),h){let m=s.map(B=>B[h]);F.forEach((B,N)=>B.push(m[N]))}if(c){let m=s.map(B=>B[c]);F.forEach((B,N)=>B.push(m[N]))}V=o[q[0][0]].title,j=q[0][1],I=k(F,V,j,n),v.push(I)}return f&&v.sort((m,B)=>f.indexOf(m.name)-f.indexOf(B.name)),S&&v.forEach(m=>{m.name=hn(m.name,S)}),v}function zr(s){let e=[];for(let t=1;t<s.length;t++)e.push(s[t]-s[t-1]);return e}function ji(s,e){return(typeof s!="number"||isNaN(s))&&(s=0),(typeof e!="number"||isNaN(e))&&(e=0),s=Math.abs(s),e=Math.abs(e),e<=.01?s:ji(e,s%e)}function pr(s,e){if(!Array.isArray(s))throw new TypeError("Cannot calculate extent of non-array value.");let t,l;for(const i of s)typeof i=="number"&&(t===void 0?i>=i&&(t=l=i):(t>i&&(t=i),l<i&&(l=i)));return[t,l]}function Br(s,e){let[t,l]=pr(s);const i=[];let n=t;for(;n<=l;)i.push(Math.round((n+Number.EPSILON)*1e8)/1e8),n+=e;return i}function Ur(s){if(s.length<=1)return;s.sort(function(t,l){return t-l}),s=s.map(function(t){return t*1e8}),s=zr(s);let e=s.reduce((t,l)=>ji(t,l))/1e8;return e=Math.round((e+Number.EPSILON)*1e8)/1e8,e}function Cl(s,e,t,l,i=!1,n=!1){var S;let r=!1;const a=s.map(k=>Object.assign({},k,{[e]:k[e]instanceof Date?(r=!0,k[e].toISOString()):k[e]})).filter(k=>k[e]!==void 0&&k[e]!==null),o=Array.from(a).reduce((k,d)=>(d[e]instanceof Date&&(d[e]=d[e].toISOString(),r=!0),l?(k[d[l]??"null"]||(k[d[l]??"null"]=[]),k[d[l]??"null"].push(d)):(k.default||(k.default=[]),k.default.push(d)),k),{}),f={};let h;const c=((S=a.find(k=>k&&k[e]!==null&&k[e]!==void 0))==null?void 0:S[e])??null;switch(typeof c){case"object":throw c===null?new Error(`Column '${e}' is entirely null. Column must contain at least one non-null value.`):new Error("Unexpected object property, expected string, date, or number");case"number":if(h=Il(a,e),n){const k=Ur(h);f[e]=Br(h,k)}break;case"string":h=Il(a,e),f[e]=h;break}const g=[];for(const k of Object.values(o)){const d=l?{[l]:null}:{};if(i)if(t instanceof Array)for(let I=0;I<t.length;I++)d[t[I]]=0;else d[t]=0;else if(t instanceof Array)for(let I=0;I<t.length;I++)d[t[I]]=null;else d[t]=null;l&&(f[l]=l);const A=[];Object.keys(f).length===0?A.push(Xs([e],d)):A.push(Xs(f,d)),g.push(Gt(k,...A))}return r?g.flat().map(k=>({...k,[e]:new Date(k[e])})):g.flat()}function yi(s,e,t){let l=Gt(s,ws(e,[cn(t,Ss)]));if(typeof t=="object")for(let i=0;i<l.length;i++){l[i].stackTotal=0;for(let n=0;n<t.length;n++)l[i].stackTotal=l[i].stackTotal+l[i][t[n]]}return l}let Hr=60;function Gr(s,e,t){let l,i,n,r,a,o,f,h,c,g,S,k,d,A,I,v,F,Q,V,U,j=ce,D=()=>(j(),j=bt(r,E=>t(49,U=E)),r),q,m=ce,B=()=>(m(),m=bt(n,E=>t(50,q=E)),n),N,P=ce,z=()=>(P(),P=bt(a,E=>t(51,N=E)),a),$,ee=ce,de=()=>(ee(),ee=bt(l,E=>t(52,$=E)),l);s.$$.on_destroy.push(()=>j()),s.$$.on_destroy.push(()=>m()),s.$$.on_destroy.push(()=>P()),s.$$.on_destroy.push(()=>ee());const{resolveColor:p}=Et();let{y:le=void 0}=e;const ne=!!le;let{y2:W=void 0}=e;const te=!!W;let{series:he=void 0}=e;const _e=!!he;let{options:Me=void 0}=e,{name:Y=void 0}=e,{type:re="stacked"}=e,{stackName:we=void 0}=e,{fillColor:pe=void 0}=e,{fillOpacity:be=void 0}=e,{outlineColor:Ie=void 0}=e,{outlineWidth:Se=void 0}=e,{labels:Te=!1}=e,{seriesLabels:ge=!0}=e,{labelSize:De=11}=e,{labelPosition:Ae=void 0}=e,{labelColor:Je=void 0}=e,{labelFmt:Re=void 0}=e,Ee;Re&&(Ee=gt(Re));let{yLabelFmt:me=void 0}=e,Qe;me&&(Qe=gt(me));let{y2LabelFmt:Ge=void 0}=e,Le;Ge&&(Le=gt(Ge));let{y2SeriesType:ve="bar"}=e,{stackTotalLabel:ye=!0}=e,{showAllLabels:Ze=!1}=e,{seriesOrder:M=void 0}=e,Oe,Ke,qe,Fe;const nt={outside:"top",inside:"inside"},lt={outside:"right",inside:"inside"};let{seriesLabelFmt:xe=void 0}=e;return Di(()=>{Me&&i.update(E=>({...E,...Me})),V&&i.update(E=>{if(re.includes("stacked")?E.tooltip={...E.tooltip,order:"seriesDesc"}:E.tooltip={...E.tooltip,order:"seriesAsc"},re==="stacked100"&&(k?E.xAxis={...E.xAxis,max:1}:E.yAxis[0]={...E.yAxis[0],max:1}),k)E.yAxis={...E.yAxis,...V.xAxis},E.xAxis={...E.xAxis,...V.yAxis};else if(E.yAxis[0]={...E.yAxis[0],...V.yAxis},E.xAxis={...E.xAxis,...V.xAxis},W&&(E.yAxis[1]={...E.yAxis[1],show:!0},["line","bar","scatter"].includes(ve)))for(let G=0;G<S;G++)E.series[g+G].type=ve,E.series[g+G].stack=void 0;return E})}),s.$$set=E=>{"y"in E&&t(4,le=E.y),"y2"in E&&t(5,W=E.y2),"series"in E&&t(6,he=E.series),"options"in E&&t(13,Me=E.options),"name"in E&&t(7,Y=E.name),"type"in E&&t(14,re=E.type),"stackName"in E&&t(8,we=E.stackName),"fillColor"in E&&t(15,pe=E.fillColor),"fillOpacity"in E&&t(16,be=E.fillOpacity),"outlineColor"in E&&t(17,Ie=E.outlineColor),"outlineWidth"in E&&t(18,Se=E.outlineWidth),"labels"in E&&t(9,Te=E.labels),"seriesLabels"in E&&t(10,ge=E.seriesLabels),"labelSize"in E&&t(19,De=E.labelSize),"labelPosition"in E&&t(11,Ae=E.labelPosition),"labelColor"in E&&t(20,Je=E.labelColor),"labelFmt"in E&&t(21,Re=E.labelFmt),"yLabelFmt"in E&&t(22,me=E.yLabelFmt),"y2LabelFmt"in E&&t(23,Ge=E.y2LabelFmt),"y2SeriesType"in E&&t(24,ve=E.y2SeriesType),"stackTotalLabel"in E&&t(12,ye=E.stackTotalLabel),"showAllLabels"in E&&t(25,Ze=E.showAllLabels),"seriesOrder"in E&&t(26,M=E.seriesOrder),"seriesLabelFmt"in E&&t(27,xe=E.seriesLabelFmt)},s.$$.update=()=>{s.$$.dirty[0]&32768&&B(t(2,n=p(pe))),s.$$.dirty[0]&131072&&D(t(1,r=p(Ie))),s.$$.dirty[0]&512&&t(9,Te=Te==="true"||Te===!0),s.$$.dirty[0]&1024&&t(10,ge=ge==="true"||ge===!0),s.$$.dirty[0]&1048576&&z(t(0,a=p(Je))),s.$$.dirty[0]&4096&&t(12,ye=ye==="true"||ye===!0),s.$$.dirty[1]&2097152&&t(46,o=$.data),s.$$.dirty[1]&2097152&&t(42,f=$.x),s.$$.dirty[0]&16|s.$$.dirty[1]&2097152&&t(4,le=ne?le:$.y),s.$$.dirty[0]&32|s.$$.dirty[1]&2097152&&t(5,W=te?W:$.y2),s.$$.dirty[1]&2097152&&t(40,h=$.yFormat),s.$$.dirty[1]&2097152&&t(47,c=$.y2Format),s.$$.dirty[1]&2097152&&t(35,g=$.yCount),s.$$.dirty[1]&2097152&&t(36,S=$.y2Count),s.$$.dirty[1]&2097152&&t(37,k=$.swapXY),s.$$.dirty[1]&2097152&&t(39,d=$.xType),s.$$.dirty[1]&2097152&&t(43,A=$.xMismatch),s.$$.dirty[1]&2097152&&t(44,I=$.columnSummary),s.$$.dirty[1]&2097152&&t(48,v=$.sort),s.$$.dirty[0]&64|s.$$.dirty[1]&2097152&&t(6,he=_e?he:$.series),s.$$.dirty[0]&16848|s.$$.dirty[1]&174403&&(!he&&typeof le!="object"?(t(7,Y=Y??Ft(le,I[le].title)),k&&d!=="category"&&(t(46,o=Cl(o,f,le,he,!0,d!=="time")),t(39,d="category")),t(8,we="stack1"),t(33,qe=k?"right":"top")):(v===!0&&d==="category"&&(t(31,Oe=yi(o,f,le)),typeof le=="object"?t(31,Oe=Tl(Oe,"stackTotal",!1)):t(31,Oe=Tl(Oe,le,!1)),t(32,Ke=Oe.map(E=>E[f])),t(46,o=[...o].sort(function(E,G){return Ke.indexOf(E[f])-Ke.indexOf(G[f])}))),k||(d==="value"||d==="category")&&re.includes("stacked")?(t(46,o=Cl(o,f,le,he,!0,d==="value")),t(39,d="category")):d==="time"&&re.includes("stacked")&&t(46,o=Cl(o,f,le,he,!0,!0)),re.includes("stacked")?(t(8,we=we??"stack1"),t(33,qe="inside")):(t(8,we=void 0),t(33,qe=k?"right":"top")))),s.$$.dirty[0]&16400|s.$$.dirty[1]&34816&&re==="stacked"&&t(34,Fe=yi(o,f,le)),s.$$.dirty[0]&2048|s.$$.dirty[1]&68&&t(11,Ae=(k?lt[Ae]:nt[Ae])??qe),s.$$.dirty[0]&1913458432|s.$$.dirty[1]&1901168&&t(45,F={type:"bar",stack:we,label:{show:Te&&ge,formatter(E){return E.value[k?0:1]===0?"":at(E.value[k?0:1],[Qe??Ee??h,Le??Ee??c][Ms(E.componentIndex,g,S)])},position:Ae,fontSize:De,color:N},labelLayout:{hideOverlap:!Ze},emphasis:{focus:"series"},barMaxWidth:Hr,itemStyle:{color:q,opacity:be,borderColor:U,borderWidth:Se}}),s.$$.dirty[0]&201326832|s.$$.dirty[1]&63552&&t(41,Q=Gi(o,f,le,he,k,F,Y,A,I,M,void 0,void 0,W,xe)),s.$$.dirty[0]&268981072|s.$$.dirty[1]&7880&&i.update(E=>(E.series.push(...Q),E.legend.data.push(...Q.map(G=>G.name.toString())),Te===!0&&re==="stacked"&&typeof le=="object"|he!==void 0&&ye===!0&&he!==f&&(E.series.push({type:"bar",stack:we,name:"stackTotal",color:"none",data:Fe.map(G=>[k?0:A?G[f].toString():G[f],k?A?G[f].toString():G[f]:0]),label:{show:!0,position:k?"right":"top",formatter(G){let ke=0;return Q.forEach(Ne=>{ke+=Ne.data[G.dataIndex][k?0:1]}),ke===0?"":at(ke,Ee??h)},fontWeight:"bold",fontSize:De,padding:k?[0,0,0,5]:void 0}}),E.legend.selectedMode=!1),E)),s.$$.dirty[1]&256&&(V={xAxis:{boundaryGap:["1%","2%"],type:d}})},de(t(3,l=Al(Is))),t(38,i=Al(Ds)),[a,r,n,l,le,W,he,Y,we,Te,ge,Ae,ye,Me,re,pe,be,Ie,Se,De,Je,Re,me,Ge,ve,Ze,M,xe,Ee,Qe,Le,Oe,Ke,qe,Fe,g,S,k,i,d,h,Q,f,A,I,F,o,c,v,U,q,N,$]}class jr extends ft{constructor(e){super(),dt(this,e,Gr,null,ut,{y:4,y2:5,series:6,options:13,name:7,type:14,stackName:8,fillColor:15,fillOpacity:16,outlineColor:17,outlineWidth:18,labels:9,seriesLabels:10,labelSize:19,labelPosition:11,labelColor:20,labelFmt:21,yLabelFmt:22,y2LabelFmt:23,y2SeriesType:24,stackTotalLabel:12,showAllLabels:25,seriesOrder:26,seriesLabelFmt:27},null,[-1,-1])}}function Wr(s){let e,t,l;e=new jr({props:{type:s[38],fillColor:s[72],fillOpacity:s[39],outlineColor:s[71],outlineWidth:s[40],labels:s[43],labelSize:s[44],labelPosition:s[45],labelColor:s[69],labelFmt:s[46],yLabelFmt:s[47],y2LabelFmt:s[48],stackTotalLabel:s[49],seriesLabels:s[50],showAllLabels:s[51],y2SeriesType:s[9],seriesOrder:s[60],seriesLabelFmt:s[62]}});const i=s[81].default,n=Ml(i,s,s[82],null);return{c(){fe(e.$$.fragment),t=x(),n&&n.c()},l(r){ue(e.$$.fragment,r),t=J(r),n&&n.l(r)},m(r,a){ae(e,r,a),O(r,t,a),n&&n.m(r,a),l=!0},p(r,a){const o={};a[1]&128&&(o.type=r[38]),a[2]&1024&&(o.fillColor=r[72]),a[1]&256&&(o.fillOpacity=r[39]),a[2]&512&&(o.outlineColor=r[71]),a[1]&512&&(o.outlineWidth=r[40]),a[1]&4096&&(o.labels=r[43]),a[1]&8192&&(o.labelSize=r[44]),a[1]&16384&&(o.labelPosition=r[45]),a[2]&128&&(o.labelColor=r[69]),a[1]&32768&&(o.labelFmt=r[46]),a[1]&65536&&(o.yLabelFmt=r[47]),a[1]&131072&&(o.y2LabelFmt=r[48]),a[1]&262144&&(o.stackTotalLabel=r[49]),a[1]&524288&&(o.seriesLabels=r[50]),a[1]&1048576&&(o.showAllLabels=r[51]),a[0]&512&&(o.y2SeriesType=r[9]),a[1]&536870912&&(o.seriesOrder=r[60]),a[2]&1&&(o.seriesLabelFmt=r[62]),e.$set(o),n&&n.p&&(!l||a[2]&1048576)&&Rl(n,i,r,r[82],l?Nl(i,r[82],a,null):Fl(r[82]),null)},i(r){l||(C(e.$$.fragment,r),C(n,r),l=!0)},o(r){R(e.$$.fragment,r),R(n,r),l=!1},d(r){r&&_(t),oe(e,r),n&&n.d(r)}}}function Yr(s){let e,t;return e=new Hi({props:{data:s[1],x:s[2],y:s[3],y2:s[4],xFmt:s[12],yFmt:s[10],y2Fmt:s[11],series:s[5],xType:s[6],yLog:s[7],yLogBase:s[8],legend:s[15],xAxisTitle:s[16],yAxisTitle:s[17],y2AxisTitle:s[18],xGridlines:s[19],yGridlines:s[20],y2Gridlines:s[21],xAxisLabels:s[22],yAxisLabels:s[23],y2AxisLabels:s[24],xBaseline:s[25],yBaseline:s[26],y2Baseline:s[27],xTickMarks:s[28],yTickMarks:s[29],y2TickMarks:s[30],yAxisColor:s[68],y2AxisColor:s[67],yMin:s[31],yMax:s[32],yScale:s[33],y2Min:s[34],y2Max:s[35],y2Scale:s[36],swapXY:s[0],title:s[13],subtitle:s[14],chartType:"Bar Chart",stackType:s[38],sort:s[42],stacked100:s[73],chartAreaHeight:s[41],showAllXAxisLabels:s[37],colorPalette:s[70],echartsOptions:s[52],seriesOptions:s[53],printEchartsConfig:s[54],emptySet:s[55],emptyMessage:s[56],renderer:s[57],downloadableData:s[58],downloadableImage:s[59],connectGroup:s[61],xLabelWrap:s[65],seriesColors:s[66],leftPadding:s[63],rightPadding:s[64],$$slots:{default:[Wr]},$$scope:{ctx:s}}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&2&&(n.data=l[1]),i[0]&4&&(n.x=l[2]),i[0]&8&&(n.y=l[3]),i[0]&16&&(n.y2=l[4]),i[0]&4096&&(n.xFmt=l[12]),i[0]&1024&&(n.yFmt=l[10]),i[0]&2048&&(n.y2Fmt=l[11]),i[0]&32&&(n.series=l[5]),i[0]&64&&(n.xType=l[6]),i[0]&128&&(n.yLog=l[7]),i[0]&256&&(n.yLogBase=l[8]),i[0]&32768&&(n.legend=l[15]),i[0]&65536&&(n.xAxisTitle=l[16]),i[0]&131072&&(n.yAxisTitle=l[17]),i[0]&262144&&(n.y2AxisTitle=l[18]),i[0]&524288&&(n.xGridlines=l[19]),i[0]&1048576&&(n.yGridlines=l[20]),i[0]&2097152&&(n.y2Gridlines=l[21]),i[0]&4194304&&(n.xAxisLabels=l[22]),i[0]&8388608&&(n.yAxisLabels=l[23]),i[0]&16777216&&(n.y2AxisLabels=l[24]),i[0]&33554432&&(n.xBaseline=l[25]),i[0]&67108864&&(n.yBaseline=l[26]),i[0]&134217728&&(n.y2Baseline=l[27]),i[0]&268435456&&(n.xTickMarks=l[28]),i[0]&536870912&&(n.yTickMarks=l[29]),i[0]&1073741824&&(n.y2TickMarks=l[30]),i[2]&64&&(n.yAxisColor=l[68]),i[2]&32&&(n.y2AxisColor=l[67]),i[1]&1&&(n.yMin=l[31]),i[1]&2&&(n.yMax=l[32]),i[1]&4&&(n.yScale=l[33]),i[1]&8&&(n.y2Min=l[34]),i[1]&16&&(n.y2Max=l[35]),i[1]&32&&(n.y2Scale=l[36]),i[0]&1&&(n.swapXY=l[0]),i[0]&8192&&(n.title=l[13]),i[0]&16384&&(n.subtitle=l[14]),i[1]&128&&(n.stackType=l[38]),i[1]&2048&&(n.sort=l[42]),i[1]&1024&&(n.chartAreaHeight=l[41]),i[1]&64&&(n.showAllXAxisLabels=l[37]),i[2]&256&&(n.colorPalette=l[70]),i[1]&2097152&&(n.echartsOptions=l[52]),i[1]&4194304&&(n.seriesOptions=l[53]),i[1]&8388608&&(n.printEchartsConfig=l[54]),i[1]&16777216&&(n.emptySet=l[55]),i[1]&33554432&&(n.emptyMessage=l[56]),i[1]&67108864&&(n.renderer=l[57]),i[1]&134217728&&(n.downloadableData=l[58]),i[1]&268435456&&(n.downloadableImage=l[59]),i[1]&1073741824&&(n.connectGroup=l[61]),i[2]&8&&(n.xLabelWrap=l[65]),i[2]&16&&(n.seriesColors=l[66]),i[2]&2&&(n.leftPadding=l[63]),i[2]&4&&(n.rightPadding=l[64]),i[0]&512|i[1]&538964864|i[2]&1050241&&(n.$$scope={dirty:i,ctx:l}),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Vr(s,e,t){let l,i,n,r,a,o,f,{$$slots:h={},$$scope:c}=e;const{resolveColor:g,resolveColorsObject:S,resolveColorPalette:k}=Et();let{data:d=void 0}=e,{x:A=void 0}=e,{y:I=void 0}=e,{y2:v=void 0}=e,{series:F=void 0}=e,{xType:Q=void 0}=e,{yLog:V=void 0}=e,{yLogBase:U=void 0}=e,{y2SeriesType:j=void 0}=e,{yFmt:D=void 0}=e,{y2Fmt:q=void 0}=e,{xFmt:m=void 0}=e,{title:B=void 0}=e,{subtitle:N=void 0}=e,{legend:P=void 0}=e,{xAxisTitle:z=void 0}=e,{yAxisTitle:$=v?"true":void 0}=e,{y2AxisTitle:ee=v?"true":void 0}=e,{xGridlines:de=void 0}=e,{yGridlines:p=void 0}=e,{y2Gridlines:le=void 0}=e,{xAxisLabels:ne=void 0}=e,{yAxisLabels:W=void 0}=e,{y2AxisLabels:te=void 0}=e,{xBaseline:he=void 0}=e,{yBaseline:_e=void 0}=e,{y2Baseline:Me=void 0}=e,{xTickMarks:Y=void 0}=e,{yTickMarks:re=void 0}=e,{y2TickMarks:we=void 0}=e,{yMin:pe=void 0}=e,{yMax:be=void 0}=e,{yScale:Ie=void 0}=e,{y2Min:Se=void 0}=e,{y2Max:Te=void 0}=e,{y2Scale:ge=void 0}=e,{swapXY:De=!1}=e,{showAllXAxisLabels:Ae}=e,{type:Je="stacked"}=e,Re=Je==="stacked100",{fillColor:Ee=void 0}=e,{fillOpacity:me=void 0}=e,{outlineColor:Qe=void 0}=e,{outlineWidth:Ge=void 0}=e,{chartAreaHeight:Le=void 0}=e,{sort:ve=void 0}=e,{colorPalette:ye="default"}=e,{labels:Ze=void 0}=e,{labelSize:M=void 0}=e,{labelPosition:Oe=void 0}=e,{labelColor:Ke=void 0}=e,{labelFmt:qe=void 0}=e,{yLabelFmt:Fe=void 0}=e,{y2LabelFmt:nt=void 0}=e,{stackTotalLabel:lt=void 0}=e,{seriesLabels:xe=void 0}=e,{showAllLabels:E=void 0}=e,{yAxisColor:G=void 0}=e,{y2AxisColor:ke=void 0}=e,{echartsOptions:Ne=void 0}=e,{seriesOptions:je=void 0}=e,{printEchartsConfig:Pe=!1}=e,{emptySet:ze=void 0}=e,{emptyMessage:We=void 0}=e,{renderer:Be=void 0}=e,{downloadableData:Ye=void 0}=e,{downloadableImage:Ce=void 0}=e,{seriesColors:u=void 0}=e,{seriesOrder:L=void 0}=e,{connectGroup:kt=void 0}=e,{seriesLabelFmt:wt=void 0}=e,{leftPadding:mt=void 0}=e,{rightPadding:rt=void 0}=e,{xLabelWrap:y=void 0}=e;return s.$$set=b=>{"data"in b&&t(1,d=b.data),"x"in b&&t(2,A=b.x),"y"in b&&t(3,I=b.y),"y2"in b&&t(4,v=b.y2),"series"in b&&t(5,F=b.series),"xType"in b&&t(6,Q=b.xType),"yLog"in b&&t(7,V=b.yLog),"yLogBase"in b&&t(8,U=b.yLogBase),"y2SeriesType"in b&&t(9,j=b.y2SeriesType),"yFmt"in b&&t(10,D=b.yFmt),"y2Fmt"in b&&t(11,q=b.y2Fmt),"xFmt"in b&&t(12,m=b.xFmt),"title"in b&&t(13,B=b.title),"subtitle"in b&&t(14,N=b.subtitle),"legend"in b&&t(15,P=b.legend),"xAxisTitle"in b&&t(16,z=b.xAxisTitle),"yAxisTitle"in b&&t(17,$=b.yAxisTitle),"y2AxisTitle"in b&&t(18,ee=b.y2AxisTitle),"xGridlines"in b&&t(19,de=b.xGridlines),"yGridlines"in b&&t(20,p=b.yGridlines),"y2Gridlines"in b&&t(21,le=b.y2Gridlines),"xAxisLabels"in b&&t(22,ne=b.xAxisLabels),"yAxisLabels"in b&&t(23,W=b.yAxisLabels),"y2AxisLabels"in b&&t(24,te=b.y2AxisLabels),"xBaseline"in b&&t(25,he=b.xBaseline),"yBaseline"in b&&t(26,_e=b.yBaseline),"y2Baseline"in b&&t(27,Me=b.y2Baseline),"xTickMarks"in b&&t(28,Y=b.xTickMarks),"yTickMarks"in b&&t(29,re=b.yTickMarks),"y2TickMarks"in b&&t(30,we=b.y2TickMarks),"yMin"in b&&t(31,pe=b.yMin),"yMax"in b&&t(32,be=b.yMax),"yScale"in b&&t(33,Ie=b.yScale),"y2Min"in b&&t(34,Se=b.y2Min),"y2Max"in b&&t(35,Te=b.y2Max),"y2Scale"in b&&t(36,ge=b.y2Scale),"swapXY"in b&&t(0,De=b.swapXY),"showAllXAxisLabels"in b&&t(37,Ae=b.showAllXAxisLabels),"type"in b&&t(38,Je=b.type),"fillColor"in b&&t(74,Ee=b.fillColor),"fillOpacity"in b&&t(39,me=b.fillOpacity),"outlineColor"in b&&t(75,Qe=b.outlineColor),"outlineWidth"in b&&t(40,Ge=b.outlineWidth),"chartAreaHeight"in b&&t(41,Le=b.chartAreaHeight),"sort"in b&&t(42,ve=b.sort),"colorPalette"in b&&t(76,ye=b.colorPalette),"labels"in b&&t(43,Ze=b.labels),"labelSize"in b&&t(44,M=b.labelSize),"labelPosition"in b&&t(45,Oe=b.labelPosition),"labelColor"in b&&t(77,Ke=b.labelColor),"labelFmt"in b&&t(46,qe=b.labelFmt),"yLabelFmt"in b&&t(47,Fe=b.yLabelFmt),"y2LabelFmt"in b&&t(48,nt=b.y2LabelFmt),"stackTotalLabel"in b&&t(49,lt=b.stackTotalLabel),"seriesLabels"in b&&t(50,xe=b.seriesLabels),"showAllLabels"in b&&t(51,E=b.showAllLabels),"yAxisColor"in b&&t(78,G=b.yAxisColor),"y2AxisColor"in b&&t(79,ke=b.y2AxisColor),"echartsOptions"in b&&t(52,Ne=b.echartsOptions),"seriesOptions"in b&&t(53,je=b.seriesOptions),"printEchartsConfig"in b&&t(54,Pe=b.printEchartsConfig),"emptySet"in b&&t(55,ze=b.emptySet),"emptyMessage"in b&&t(56,We=b.emptyMessage),"renderer"in b&&t(57,Be=b.renderer),"downloadableData"in b&&t(58,Ye=b.downloadableData),"downloadableImage"in b&&t(59,Ce=b.downloadableImage),"seriesColors"in b&&t(80,u=b.seriesColors),"seriesOrder"in b&&t(60,L=b.seriesOrder),"connectGroup"in b&&t(61,kt=b.connectGroup),"seriesLabelFmt"in b&&t(62,wt=b.seriesLabelFmt),"leftPadding"in b&&t(63,mt=b.leftPadding),"rightPadding"in b&&t(64,rt=b.rightPadding),"xLabelWrap"in b&&t(65,y=b.xLabelWrap),"$$scope"in b&&t(82,c=b.$$scope)},s.$$.update=()=>{s.$$.dirty[0]&1&&(De==="true"||De===!0?t(0,De=!0):t(0,De=!1)),s.$$.dirty[2]&4096&&t(72,l=g(Ee)),s.$$.dirty[2]&8192&&t(71,i=g(Qe)),s.$$.dirty[2]&16384&&t(70,n=k(ye)),s.$$.dirty[2]&32768&&t(69,r=g(Ke)),s.$$.dirty[2]&65536&&t(68,a=g(G)),s.$$.dirty[2]&131072&&t(67,o=g(ke)),s.$$.dirty[2]&262144&&t(66,f=S(u))},[De,d,A,I,v,F,Q,V,U,j,D,q,m,B,N,P,z,$,ee,de,p,le,ne,W,te,he,_e,Me,Y,re,we,pe,be,Ie,Se,Te,ge,Ae,Je,me,Ge,Le,ve,Ze,M,Oe,qe,Fe,nt,lt,xe,E,Ne,je,Pe,ze,We,Be,Ye,Ce,L,kt,wt,mt,rt,y,f,o,a,r,n,i,l,Re,Ee,Qe,ye,Ke,G,ke,u,h,c]}class Xr extends ft{constructor(e){super(),dt(this,e,Vr,Yr,ut,{data:1,x:2,y:3,y2:4,series:5,xType:6,yLog:7,yLogBase:8,y2SeriesType:9,yFmt:10,y2Fmt:11,xFmt:12,title:13,subtitle:14,legend:15,xAxisTitle:16,yAxisTitle:17,y2AxisTitle:18,xGridlines:19,yGridlines:20,y2Gridlines:21,xAxisLabels:22,yAxisLabels:23,y2AxisLabels:24,xBaseline:25,yBaseline:26,y2Baseline:27,xTickMarks:28,yTickMarks:29,y2TickMarks:30,yMin:31,yMax:32,yScale:33,y2Min:34,y2Max:35,y2Scale:36,swapXY:0,showAllXAxisLabels:37,type:38,fillColor:74,fillOpacity:39,outlineColor:75,outlineWidth:40,chartAreaHeight:41,sort:42,colorPalette:76,labels:43,labelSize:44,labelPosition:45,labelColor:77,labelFmt:46,yLabelFmt:47,y2LabelFmt:48,stackTotalLabel:49,seriesLabels:50,showAllLabels:51,yAxisColor:78,y2AxisColor:79,echartsOptions:52,seriesOptions:53,printEchartsConfig:54,emptySet:55,emptyMessage:56,renderer:57,downloadableData:58,downloadableImage:59,seriesColors:80,seriesOrder:60,connectGroup:61,seriesLabelFmt:62,leftPadding:63,rightPadding:64,xLabelWrap:65},null,[-1,-1,-1])}}function Kr(s){let e,t;return e=new mn({props:{error:s[3]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i&8&&(n.error=l[3]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Qr(s){let e,t=at(s[2],s[4])+"",l,i,n,r=s[1]&&bi(s);return{c(){e=K("span"),l=Xe(t),i=x(),r&&r.c(),this.h()},l(a){e=X(a,"SPAN",{style:!0});var o=ie(e);l=Ve(o,t),i=J(o),r&&r.l(o),o.forEach(_),this.h()},h(){H(e,"color",s[5])},m(a,o){O(a,e,o),Z(e,l),Z(e,i),r&&r.m(e,null),n=!0},p(a,o){(!n||o&20)&&t!==(t=at(a[2],a[4])+"")&&it(l,t),a[1]?r?(r.p(a,o),o&2&&C(r,1)):(r=bi(a),r.c(),C(r,1),r.m(e,null)):r&&(et(),R(r,1,1,()=>{r=null}),tt()),(!n||o&32)&&H(e,"color",a[5])},i(a){n||(C(r),n=!0)},o(a){R(r),n=!1},d(a){a&&_(e),r&&r.d()}}}function Zr(s){let e,t,l,i,n,r="Placeholder: no data currently referenced.";return{c(){e=K("span"),t=Xe("["),l=Xe(s[0]),i=Xe("]"),n=K("span"),n.textContent=r,this.h()},l(a){e=X(a,"SPAN",{class:!0});var o=ie(e);t=Ve(o,"["),l=Ve(o,s[0]),i=Ve(o,"]"),n=X(o,"SPAN",{class:!0,"data-svelte-h":!0}),yt(n)!=="svelte-ddarzq"&&(n.textContent=r),o.forEach(_),this.h()},h(){T(n,"class","error-msg svelte-1qvl5jp"),T(e,"class","placeholder svelte-1qvl5jp")},m(a,o){O(a,e,o),Z(e,t),Z(e,l),Z(e,i),Z(e,n)},p(a,o){o&1&&it(l,a[0])},i:ce,o:ce,d(a){a&&_(e)}}}function bi(s){let e,t;return e=new yn({props:{description:s[1]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i&2&&(n.description=l[1]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Jr(s){let e,t,l,i;const n=[Zr,Qr,Kr],r=[];function a(o,f){return o[0]?0:o[3]?2:1}return e=a(s),t=r[e]=n[e](s),{c(){t.c(),l=ot()},l(o){t.l(o),l=ot()},m(o,f){r[e].m(o,f),O(o,l,f),i=!0},p(o,[f]){let h=e;e=a(o),e===h?r[e].p(o,f):(et(),R(r[h],1,1,()=>{r[h]=null}),tt(),t=r[e],t?t.p(o,f):(t=r[e]=n[e](o),t.c()),C(t,1),t.m(l.parentNode,l))},i(o){i||(C(t),i=!0)},o(o){R(t),i=!1},d(o){o&&_(l),r[e].d(o)}}}function xr(s,e,t){let l,i,n=ce,r=()=>(n(),n=bt(l,U=>t(15,i=U)),l);s.$$.on_destroy.push(()=>n());const{resolveColor:a}=Et();let{data:o=null}=e,{row:f=0}=e,{column:h=null}=e,{value:c=null}=e,{placeholder:g=null}=e,{description:S=void 0}=e,{fmt:k=void 0}=e,d,A,I,{color:v=void 0}=e,F="",{redNegatives:Q=!1}=e,V;return s.$$set=U=>{"data"in U&&t(7,o=U.data),"row"in U&&t(10,f=U.row),"column"in U&&t(8,h=U.column),"value"in U&&t(11,c=U.value),"placeholder"in U&&t(0,g=U.placeholder),"description"in U&&t(1,S=U.description),"fmt"in U&&t(12,k=U.fmt),"color"in U&&t(13,v=U.color),"redNegatives"in U&&t(9,Q=U.redNegatives)},s.$$.update=()=>{var U;if(s.$$.dirty&2304&&t(8,h=h??c),s.$$.dirty&21897)try{if(t(3,I=void 0),!g)if(o){if(typeof o=="string")throw Error(`Received: data=${o}, expected: data={${o}}`);if(Array.isArray(o)||t(7,o=[o]),isNaN(f))throw Error("row must be a number (row="+f+")");try{Object.keys(o[f])[0]}catch{throw Error("Row "+f+" does not exist in the dataset")}t(8,h=h??Object.keys(o[f])[0]),Ts(o,[h]),t(14,V=Sl(o,"array"));const j=V.filter(D=>{var q;return D.type==="date"&&!(((q=o[0])==null?void 0:q[D.id])instanceof Date)}).map(D=>D.id);for(let D=0;D<j.length;D++)t(7,o=_n(o,j[D]));t(2,A=o[f][h]),t(14,V=V.filter(D=>D.id===h)),k?t(4,d=gt(k,(U=V[0].format)==null?void 0:U.valueType)):t(4,d=V[0].format)}else throw Error("No data provided. If you referenced a query result, check that the name is correct.")}catch(j){if(t(3,I=j.message),console.error("\x1B[31m%s\x1B[0m",`Error in Value: ${I}`),Fi)throw I}s.$$.dirty&2304&&c&&h&&console.warn('Both "value" and "column" were supplied as props to Value. "value" will be ignored.'),s.$$.dirty&8192&&r(t(6,l=a(v))),s.$$.dirty&512&&t(9,Q=Q==="true"||Q===!0),s.$$.dirty&33284&&(Q||i)&&(Q&&A<0?t(5,F="rgb(220 38 38)"):i&&t(5,F=i))},[g,S,A,I,d,F,l,o,h,Q,f,c,k,v,V,i]}class $r extends ft{constructor(e){super(),dt(this,e,xr,Jr,ut,{data:7,row:10,column:8,value:11,placeholder:0,description:1,fmt:12,color:13,redNegatives:9})}}function eo(s){let e;const t=s[7].default,l=Ml(t,s,s[8],null);return{c(){l&&l.c()},l(i){l&&l.l(i)},m(i,n){l&&l.m(i,n),e=!0},p(i,n){l&&l.p&&(!e||n&256)&&Rl(l,t,i,i[8],e?Nl(t,i[8],n,null):Fl(i[8]),null)},i(i){e||(C(l,i),e=!0)},o(i){R(l,i),e=!1},d(i){l&&l.d(i)}}}function to(s){let e,t;const l=[s[4],{data:ht.isQuery(s[11])?Array.from(s[11]):s[11]}];let i={$$slots:{default:[eo]},$$scope:{ctx:s}};for(let n=0;n<l.length;n+=1)i=Nt(i,l[n]);return e=new $r({props:i}),{c(){fe(e.$$.fragment)},l(n){ue(e.$$.fragment,n)},m(n,r){ae(e,n,r),t=!0},p(n,r){const a=r&2064?qi(l,[r&16&&Pi(n[4]),r&2048&&{data:ht.isQuery(n[11])?Array.from(n[11]):n[11]}]):{};r&256&&(a.$$scope={dirty:r,ctx:n}),e.$set(a)},i(n){t||(C(e.$$.fragment,n),t=!0)},o(n){R(e.$$.fragment,n),t=!1},d(n){oe(e,n)}}}function gi(s){let e,t;return e=new zi({props:{emptyMessage:s[2],emptySet:s[1],chartType:no,isInitial:s[3]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i&4&&(n.emptyMessage=l[2]),i&2&&(n.emptySet=l[1]),i&8&&(n.isInitial=l[3]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function lo(s){let e,t,l=!s[4].placeholder&&gi(s);return{c(){e=K("span"),l&&l.c(),this.h()},l(i){e=X(i,"SPAN",{slot:!0});var n=ie(e);l&&l.l(n),n.forEach(_),this.h()},h(){T(e,"slot","empty")},m(i,n){O(i,e,n),l&&l.m(e,null),t=!0},p(i,n){i[4].placeholder?l&&(et(),R(l,1,1,()=>{l=null}),tt()):l?(l.p(i,n),n&16&&C(l,1)):(l=gi(i),l.c(),C(l,1),l.m(e,null))},i(i){t||(C(l),t=!0)},o(i){R(l),t=!1},d(i){i&&_(e),l&&l.d()}}}function so(s){let e,t="Loading...";return{c(){e=K("span"),e.textContent=t,this.h()},l(l){e=X(l,"SPAN",{slot:!0,class:!0,"data-svelte-h":!0}),yt(e)!=="svelte-89gxhc"&&(e.textContent=t),this.h()},h(){T(e,"slot","skeleton"),T(e,"class","text-base-content-muted")},m(l,i){O(l,e,i)},p:ce,d(l){l&&_(e)}}}function io(s){let e,t;return e=new vi({props:{data:s[0],$$slots:{skeleton:[so],empty:[lo],default:[to,({loaded:l})=>({11:l}),({loaded:l})=>l?2048:0]},$$scope:{ctx:s}}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,[i]){const n={};i&1&&(n.data=l[0]),i&2334&&(n.$$scope={dirty:i,ctx:l}),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}let no="Value";function ro(s,e,t){let l,{$$slots:i={},$$scope:n}=e,{data:r}=e,{column:a}=e,{agg:o}=e;const f=ht.isQuery(r)?r.hash:void 0;let h=(r==null?void 0:r.hash)===f,{emptySet:c=void 0}=e,{emptyMessage:g=void 0}=e;return s.$$set=S=>{t(10,e=Nt(Nt({},e),El(S))),"data"in S&&t(0,r=S.data),"column"in S&&t(5,a=S.column),"agg"in S&&t(6,o=S.agg),"emptySet"in S&&t(1,c=S.emptySet),"emptyMessage"in S&&t(2,g=S.emptyMessage),"$$scope"in S&&t(8,n=S.$$scope)},s.$$.update=()=>{s.$$.dirty&97&&o&&t(0,r=r.groupBy(void 0).agg({[o]:{col:a,as:a}})),s.$$.dirty&1&&t(3,h=(r==null?void 0:r.hash)===f),t(4,l=Object.fromEntries(Object.entries(e).filter(([,S])=>S!==void 0)))},e=El(e),[r,c,g,h,l,a,o,i,n]}class wl extends ft{constructor(e){super(),dt(this,e,ro,io,ut,{data:0,column:5,agg:6,emptySet:1,emptyMessage:2})}}function oo(s,e,t){let l,i,n,r,a,o,f,h,c,g,S,k,d,A,I,v,F=ce,Q=()=>(F(),F=bt(l,M=>t(44,v=M)),l),V,U=ce,j=()=>(U(),U=bt(i,M=>t(45,V=M)),i),D;s.$$.on_destroy.push(()=>F()),s.$$.on_destroy.push(()=>U());let q=Al(Is);St(s,q,M=>t(46,D=M));let m=Al(Ds);const{resolveColor:B}=Et();let{y:N=void 0}=e;const P=!!N;let{y2:z=void 0}=e;const $=!!z;let{series:ee=void 0}=e;const de=!!ee;let{options:p=void 0}=e,{name:le=void 0}=e,{lineColor:ne=void 0}=e,{lineWidth:W=2}=e,{lineType:te="solid"}=e,{lineOpacity:he=void 0}=e,{markers:_e=!1}=e,{markerShape:Me="circle"}=e,{markerSize:Y=8}=e,{labels:re=!1}=e,{labelSize:we=11}=e,{labelPosition:pe="top"}=e,{labelColor:be=void 0}=e,{labelFmt:Ie=void 0}=e,Se;Ie&&(Se=gt(Ie));let{yLabelFmt:Te=void 0}=e,ge;Te&&(ge=gt(Te));let{y2LabelFmt:De=void 0}=e,Ae;De&&(Ae=gt(De));let{y2SeriesType:Je=void 0}=e,{showAllLabels:Re=!1}=e,{handleMissing:Ee="gap"}=e,{step:me=!1}=e,{stepPosition:Qe="end"}=e,{seriesOrder:Ge=void 0}=e,{seriesLabelFmt:Le=void 0}=e;const ve={above:"top",below:"bottom",middle:"inside"},ye={above:"right",below:"left",middle:"inside"};let Ze=a?"right":"top";return Di(()=>{m.update(M=>{if(a)M.yAxis={...M.yAxis,...I.xAxis},M.xAxis={...M.xAxis,...I.yAxis};else if(M.yAxis[0]={...M.yAxis[0],...I.yAxis},M.xAxis={...M.xAxis,...I.xAxis},z&&(M.yAxis[1]={...M.yAxis[1],show:!0},["line","bar","scatter"].includes(Je)))for(let Oe=0;Oe<c;Oe++)M.series[h+Oe].type=Je;return re&&(M.axisPointer={triggerEmphasis:!1}),M})}),s.$$set=M=>{"y"in M&&t(3,N=M.y),"y2"in M&&t(4,z=M.y2),"series"in M&&t(5,ee=M.series),"options"in M&&t(12,p=M.options),"name"in M&&t(6,le=M.name),"lineColor"in M&&t(13,ne=M.lineColor),"lineWidth"in M&&t(14,W=M.lineWidth),"lineType"in M&&t(15,te=M.lineType),"lineOpacity"in M&&t(16,he=M.lineOpacity),"markers"in M&&t(7,_e=M.markers),"markerShape"in M&&t(17,Me=M.markerShape),"markerSize"in M&&t(18,Y=M.markerSize),"labels"in M&&t(8,re=M.labels),"labelSize"in M&&t(19,we=M.labelSize),"labelPosition"in M&&t(9,pe=M.labelPosition),"labelColor"in M&&t(20,be=M.labelColor),"labelFmt"in M&&t(21,Ie=M.labelFmt),"yLabelFmt"in M&&t(22,Te=M.yLabelFmt),"y2LabelFmt"in M&&t(23,De=M.y2LabelFmt),"y2SeriesType"in M&&t(24,Je=M.y2SeriesType),"showAllLabels"in M&&t(10,Re=M.showAllLabels),"handleMissing"in M&&t(25,Ee=M.handleMissing),"step"in M&&t(11,me=M.step),"stepPosition"in M&&t(26,Qe=M.stepPosition),"seriesOrder"in M&&t(27,Ge=M.seriesOrder),"seriesLabelFmt"in M&&t(28,Le=M.seriesLabelFmt)},s.$$.update=()=>{if(s.$$.dirty[0]&8192&&Q(t(1,l=B(ne))),s.$$.dirty[0]&128&&t(7,_e=$e(_e)),s.$$.dirty[0]&256&&t(8,re=$e(re)),s.$$.dirty[0]&1048576&&j(t(0,i=B(be))),s.$$.dirty[0]&1024&&t(10,Re=$e(Re)),s.$$.dirty[0]&2048&&t(11,me=$e(me)),s.$$.dirty[1]&32768&&t(41,n=D.data),s.$$.dirty[1]&32768&&t(40,r=D.x),s.$$.dirty[0]&8|s.$$.dirty[1]&32768&&t(3,N=P?N:D.y),s.$$.dirty[0]&16|s.$$.dirty[1]&32768&&t(4,z=$?z:D.y2),s.$$.dirty[1]&32768&&t(34,a=D.swapXY),s.$$.dirty[1]&32768&&t(43,o=D.yFormat),s.$$.dirty[1]&32768&&t(42,f=D.y2Format),s.$$.dirty[1]&32768&&t(32,h=D.yCount),s.$$.dirty[1]&32768&&t(33,c=D.y2Count),s.$$.dirty[1]&32768&&t(35,g=D.xType),s.$$.dirty[1]&32768&&t(38,S=D.xMismatch),s.$$.dirty[1]&32768&&t(37,k=D.columnSummary),s.$$.dirty[0]&32|s.$$.dirty[1]&32768&&t(5,ee=de?ee:D.series),s.$$.dirty[0]&104|s.$$.dirty[1]&1600)if(!ee&&typeof N!="object")t(6,le=le??Ft(N,k[N].title));else try{t(41,n=Cl(n,r,N,ee))}catch(M){console.warn("Failed to complete data",{e:M}),t(41,n=[])}if(s.$$.dirty[0]&33554472|s.$$.dirty[1]&1536&&Ee==="zero")try{t(41,n=Cl(n,r,N,ee,!0))}catch(M){console.warn("Failed to complete data",{e:M}),t(41,n=[])}s.$$.dirty[0]&512|s.$$.dirty[1]&8&&t(9,pe=(a?ye[pe]:ve[pe])??Ze),s.$$.dirty[0]&1712312192|s.$$.dirty[1]&30735&&t(39,d={type:"line",label:{show:re,formatter(M){return M.value[a?0:1]===0?"":at(M.value[a?0:1],[ge??Se??o,Ae??Se??f][Ms(M.componentIndex,h,c)])},fontSize:we,color:V,position:pe,padding:3},labelLayout:{hideOverlap:!Re},connectNulls:Ee==="connect",emphasis:{focus:"series",endLabel:{show:!1},lineStyle:{opacity:1,width:3}},lineStyle:{width:parseInt(W),type:te,opacity:he},itemStyle:{color:v,opacity:he},showSymbol:re||_e,symbol:Me,symbolSize:re&&!_e?0:Y,step:me?Qe:!1}),s.$$.dirty[0]&402653304|s.$$.dirty[1]&1992&&t(36,A=Gi(n,r,N,ee,a,d,le,S,k,Ge,void 0,void 0,z,Le)),s.$$.dirty[1]&32&&m.update(M=>(M.series.push(...A),M.legend.data.push(...A.map(Oe=>Oe.name.toString())),M)),s.$$.dirty[0]&4096&&p&&m.update(M=>({...M,...p})),s.$$.dirty[1]&16&&(I={yAxis:{boundaryGap:["0%","1%"]},xAxis:{boundaryGap:[g==="time"?"2%":"0%","2%"]}})},[i,l,q,N,z,ee,le,_e,re,pe,Re,me,p,ne,W,te,he,Me,Y,we,be,Ie,Te,De,Je,Ee,Qe,Ge,Le,Se,ge,Ae,h,c,a,g,A,k,S,d,r,n,f,o,v,V,D]}class ao extends ft{constructor(e){super(),dt(this,e,oo,null,ut,{y:3,y2:4,series:5,options:12,name:6,lineColor:13,lineWidth:14,lineType:15,lineOpacity:16,markers:7,markerShape:17,markerSize:18,labels:8,labelSize:19,labelPosition:9,labelColor:20,labelFmt:21,yLabelFmt:22,y2LabelFmt:23,y2SeriesType:24,showAllLabels:10,handleMissing:25,step:11,stepPosition:26,seriesOrder:27,seriesLabelFmt:28},null,[-1,-1])}}function uo(s){let e,t,l;e=new ao({props:{lineColor:s[73],lineWidth:s[38],lineOpacity:s[37],lineType:s[36],markers:s[40],markerShape:s[41],markerSize:s[42],handleMissing:s[43],step:s[44],stepPosition:s[45],labels:s[47],labelSize:s[48],labelPosition:s[49],labelColor:s[71],labelFmt:s[50],yLabelFmt:s[51],y2LabelFmt:s[52],showAllLabels:s[53],y2SeriesType:s[8],seriesOrder:s[62],seriesLabelFmt:s[64]}});const i=s[80].default,n=Ml(i,s,s[81],null);return{c(){fe(e.$$.fragment),t=x(),n&&n.c()},l(r){ue(e.$$.fragment,r),t=J(r),n&&n.l(r)},m(r,a){ae(e,r,a),O(r,t,a),n&&n.m(r,a),l=!0},p(r,a){const o={};a[2]&2048&&(o.lineColor=r[73]),a[1]&128&&(o.lineWidth=r[38]),a[1]&64&&(o.lineOpacity=r[37]),a[1]&32&&(o.lineType=r[36]),a[1]&512&&(o.markers=r[40]),a[1]&1024&&(o.markerShape=r[41]),a[1]&2048&&(o.markerSize=r[42]),a[1]&4096&&(o.handleMissing=r[43]),a[1]&8192&&(o.step=r[44]),a[1]&16384&&(o.stepPosition=r[45]),a[1]&65536&&(o.labels=r[47]),a[1]&131072&&(o.labelSize=r[48]),a[1]&262144&&(o.labelPosition=r[49]),a[2]&512&&(o.labelColor=r[71]),a[1]&524288&&(o.labelFmt=r[50]),a[1]&1048576&&(o.yLabelFmt=r[51]),a[1]&2097152&&(o.y2LabelFmt=r[52]),a[1]&4194304&&(o.showAllLabels=r[53]),a[0]&256&&(o.y2SeriesType=r[8]),a[2]&1&&(o.seriesOrder=r[62]),a[2]&4&&(o.seriesLabelFmt=r[64]),e.$set(o),n&&n.p&&(!l||a[2]&524288)&&Rl(n,i,r,r[81],l?Nl(i,r[81],a,null):Fl(r[81]),null)},i(r){l||(C(e.$$.fragment,r),C(n,r),l=!0)},o(r){R(e.$$.fragment,r),R(n,r),l=!1},d(r){r&&_(t),oe(e,r),n&&n.d(r)}}}function fo(s){let e,t;return e=new Hi({props:{data:s[0],x:s[1],y:s[2],y2:s[3],xFmt:s[10],yFmt:s[9],y2Fmt:s[11],series:s[4],xType:s[5],yLog:s[6],yLogBase:s[7],legend:s[14],xAxisTitle:s[15],yAxisTitle:s[16],y2AxisTitle:s[17],xGridlines:s[18],yGridlines:s[19],y2Gridlines:s[20],xAxisLabels:s[21],yAxisLabels:s[22],y2AxisLabels:s[23],xBaseline:s[24],yBaseline:s[25],y2Baseline:s[26],xTickMarks:s[27],yTickMarks:s[28],y2TickMarks:s[29],yAxisColor:s[70],y2AxisColor:s[69],yMin:s[30],yMax:s[31],yScale:s[32],y2Min:s[33],y2Max:s[34],y2Scale:s[35],title:s[12],subtitle:s[13],chartType:"Line Chart",sort:s[46],chartAreaHeight:s[39],colorPalette:s[72],echartsOptions:s[54],seriesOptions:s[55],printEchartsConfig:s[56],emptySet:s[57],emptyMessage:s[58],renderer:s[59],downloadableData:s[60],downloadableImage:s[61],connectGroup:s[63],seriesColors:s[68],leftPadding:s[65],rightPadding:s[66],xLabelWrap:s[67],$$slots:{default:[uo]},$$scope:{ctx:s}}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&1&&(n.data=l[0]),i[0]&2&&(n.x=l[1]),i[0]&4&&(n.y=l[2]),i[0]&8&&(n.y2=l[3]),i[0]&1024&&(n.xFmt=l[10]),i[0]&512&&(n.yFmt=l[9]),i[0]&2048&&(n.y2Fmt=l[11]),i[0]&16&&(n.series=l[4]),i[0]&32&&(n.xType=l[5]),i[0]&64&&(n.yLog=l[6]),i[0]&128&&(n.yLogBase=l[7]),i[0]&16384&&(n.legend=l[14]),i[0]&32768&&(n.xAxisTitle=l[15]),i[0]&65536&&(n.yAxisTitle=l[16]),i[0]&131072&&(n.y2AxisTitle=l[17]),i[0]&262144&&(n.xGridlines=l[18]),i[0]&524288&&(n.yGridlines=l[19]),i[0]&1048576&&(n.y2Gridlines=l[20]),i[0]&2097152&&(n.xAxisLabels=l[21]),i[0]&4194304&&(n.yAxisLabels=l[22]),i[0]&8388608&&(n.y2AxisLabels=l[23]),i[0]&16777216&&(n.xBaseline=l[24]),i[0]&33554432&&(n.yBaseline=l[25]),i[0]&67108864&&(n.y2Baseline=l[26]),i[0]&134217728&&(n.xTickMarks=l[27]),i[0]&268435456&&(n.yTickMarks=l[28]),i[0]&536870912&&(n.y2TickMarks=l[29]),i[2]&256&&(n.yAxisColor=l[70]),i[2]&128&&(n.y2AxisColor=l[69]),i[0]&1073741824&&(n.yMin=l[30]),i[1]&1&&(n.yMax=l[31]),i[1]&2&&(n.yScale=l[32]),i[1]&4&&(n.y2Min=l[33]),i[1]&8&&(n.y2Max=l[34]),i[1]&16&&(n.y2Scale=l[35]),i[0]&4096&&(n.title=l[12]),i[0]&8192&&(n.subtitle=l[13]),i[1]&32768&&(n.sort=l[46]),i[1]&256&&(n.chartAreaHeight=l[39]),i[2]&1024&&(n.colorPalette=l[72]),i[1]&8388608&&(n.echartsOptions=l[54]),i[1]&16777216&&(n.seriesOptions=l[55]),i[1]&33554432&&(n.printEchartsConfig=l[56]),i[1]&67108864&&(n.emptySet=l[57]),i[1]&134217728&&(n.emptyMessage=l[58]),i[1]&268435456&&(n.renderer=l[59]),i[1]&536870912&&(n.downloadableData=l[60]),i[1]&1073741824&&(n.downloadableImage=l[61]),i[2]&2&&(n.connectGroup=l[63]),i[2]&64&&(n.seriesColors=l[68]),i[2]&8&&(n.leftPadding=l[65]),i[2]&16&&(n.rightPadding=l[66]),i[2]&32&&(n.xLabelWrap=l[67]),i[0]&256|i[1]&8355552|i[2]&526853&&(n.$$scope={dirty:i,ctx:l}),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function ho(s,e,t){let l,i,n,r,a,o,{$$slots:f={},$$scope:h}=e;const{resolveColor:c,resolveColorsObject:g,resolveColorPalette:S}=Et();let{data:k=void 0}=e,{x:d=void 0}=e,{y:A=void 0}=e,{y2:I=void 0}=e,{series:v=void 0}=e,{xType:F=void 0}=e,{yLog:Q=void 0}=e,{yLogBase:V=void 0}=e,{y2SeriesType:U=void 0}=e,{yFmt:j=void 0}=e,{xFmt:D=void 0}=e,{y2Fmt:q=void 0}=e,{title:m=void 0}=e,{subtitle:B=void 0}=e,{legend:N=void 0}=e,{xAxisTitle:P=void 0}=e,{yAxisTitle:z=I?"true":void 0}=e,{y2AxisTitle:$=I?"true":void 0}=e,{xGridlines:ee=void 0}=e,{yGridlines:de=void 0}=e,{y2Gridlines:p=void 0}=e,{xAxisLabels:le=void 0}=e,{yAxisLabels:ne=void 0}=e,{y2AxisLabels:W=void 0}=e,{xBaseline:te=void 0}=e,{yBaseline:he=void 0}=e,{y2Baseline:_e=void 0}=e,{xTickMarks:Me=void 0}=e,{yTickMarks:Y=void 0}=e,{y2TickMarks:re=void 0}=e,{yMin:we=void 0}=e,{yMax:pe=void 0}=e,{yScale:be=void 0}=e,{y2Min:Ie=void 0}=e,{y2Max:Se=void 0}=e,{y2Scale:Te=void 0}=e,{lineColor:ge=void 0}=e,{lineType:De=void 0}=e,{lineOpacity:Ae=void 0}=e,{lineWidth:Je=void 0}=e,{chartAreaHeight:Re=void 0}=e,{markers:Ee=void 0}=e,{markerShape:me=void 0}=e,{markerSize:Qe=void 0}=e,{handleMissing:Ge=void 0}=e,{step:Le=void 0}=e,{stepPosition:ve=void 0}=e,{sort:ye=void 0}=e,{colorPalette:Ze="default"}=e,{labels:M=void 0}=e,{labelSize:Oe=void 0}=e,{labelPosition:Ke=void 0}=e,{labelColor:qe=void 0}=e,{labelFmt:Fe=void 0}=e,{yLabelFmt:nt=void 0}=e,{y2LabelFmt:lt=void 0}=e,{showAllLabels:xe=void 0}=e,{yAxisColor:E=void 0}=e,{y2AxisColor:G=void 0}=e,{echartsOptions:ke=void 0}=e,{seriesOptions:Ne=void 0}=e,{printEchartsConfig:je=!1}=e,{emptySet:Pe=void 0}=e,{emptyMessage:ze=void 0}=e,{renderer:We=void 0}=e,{downloadableData:Be=void 0}=e,{downloadableImage:Ye=void 0}=e,{seriesColors:Ce=void 0}=e,{seriesOrder:u=void 0}=e,{connectGroup:L=void 0}=e,{seriesLabelFmt:kt=void 0}=e,{leftPadding:wt=void 0}=e,{rightPadding:mt=void 0}=e,{xLabelWrap:rt=void 0}=e;return s.$$set=y=>{"data"in y&&t(0,k=y.data),"x"in y&&t(1,d=y.x),"y"in y&&t(2,A=y.y),"y2"in y&&t(3,I=y.y2),"series"in y&&t(4,v=y.series),"xType"in y&&t(5,F=y.xType),"yLog"in y&&t(6,Q=y.yLog),"yLogBase"in y&&t(7,V=y.yLogBase),"y2SeriesType"in y&&t(8,U=y.y2SeriesType),"yFmt"in y&&t(9,j=y.yFmt),"xFmt"in y&&t(10,D=y.xFmt),"y2Fmt"in y&&t(11,q=y.y2Fmt),"title"in y&&t(12,m=y.title),"subtitle"in y&&t(13,B=y.subtitle),"legend"in y&&t(14,N=y.legend),"xAxisTitle"in y&&t(15,P=y.xAxisTitle),"yAxisTitle"in y&&t(16,z=y.yAxisTitle),"y2AxisTitle"in y&&t(17,$=y.y2AxisTitle),"xGridlines"in y&&t(18,ee=y.xGridlines),"yGridlines"in y&&t(19,de=y.yGridlines),"y2Gridlines"in y&&t(20,p=y.y2Gridlines),"xAxisLabels"in y&&t(21,le=y.xAxisLabels),"yAxisLabels"in y&&t(22,ne=y.yAxisLabels),"y2AxisLabels"in y&&t(23,W=y.y2AxisLabels),"xBaseline"in y&&t(24,te=y.xBaseline),"yBaseline"in y&&t(25,he=y.yBaseline),"y2Baseline"in y&&t(26,_e=y.y2Baseline),"xTickMarks"in y&&t(27,Me=y.xTickMarks),"yTickMarks"in y&&t(28,Y=y.yTickMarks),"y2TickMarks"in y&&t(29,re=y.y2TickMarks),"yMin"in y&&t(30,we=y.yMin),"yMax"in y&&t(31,pe=y.yMax),"yScale"in y&&t(32,be=y.yScale),"y2Min"in y&&t(33,Ie=y.y2Min),"y2Max"in y&&t(34,Se=y.y2Max),"y2Scale"in y&&t(35,Te=y.y2Scale),"lineColor"in y&&t(74,ge=y.lineColor),"lineType"in y&&t(36,De=y.lineType),"lineOpacity"in y&&t(37,Ae=y.lineOpacity),"lineWidth"in y&&t(38,Je=y.lineWidth),"chartAreaHeight"in y&&t(39,Re=y.chartAreaHeight),"markers"in y&&t(40,Ee=y.markers),"markerShape"in y&&t(41,me=y.markerShape),"markerSize"in y&&t(42,Qe=y.markerSize),"handleMissing"in y&&t(43,Ge=y.handleMissing),"step"in y&&t(44,Le=y.step),"stepPosition"in y&&t(45,ve=y.stepPosition),"sort"in y&&t(46,ye=y.sort),"colorPalette"in y&&t(75,Ze=y.colorPalette),"labels"in y&&t(47,M=y.labels),"labelSize"in y&&t(48,Oe=y.labelSize),"labelPosition"in y&&t(49,Ke=y.labelPosition),"labelColor"in y&&t(76,qe=y.labelColor),"labelFmt"in y&&t(50,Fe=y.labelFmt),"yLabelFmt"in y&&t(51,nt=y.yLabelFmt),"y2LabelFmt"in y&&t(52,lt=y.y2LabelFmt),"showAllLabels"in y&&t(53,xe=y.showAllLabels),"yAxisColor"in y&&t(77,E=y.yAxisColor),"y2AxisColor"in y&&t(78,G=y.y2AxisColor),"echartsOptions"in y&&t(54,ke=y.echartsOptions),"seriesOptions"in y&&t(55,Ne=y.seriesOptions),"printEchartsConfig"in y&&t(56,je=y.printEchartsConfig),"emptySet"in y&&t(57,Pe=y.emptySet),"emptyMessage"in y&&t(58,ze=y.emptyMessage),"renderer"in y&&t(59,We=y.renderer),"downloadableData"in y&&t(60,Be=y.downloadableData),"downloadableImage"in y&&t(61,Ye=y.downloadableImage),"seriesColors"in y&&t(79,Ce=y.seriesColors),"seriesOrder"in y&&t(62,u=y.seriesOrder),"connectGroup"in y&&t(63,L=y.connectGroup),"seriesLabelFmt"in y&&t(64,kt=y.seriesLabelFmt),"leftPadding"in y&&t(65,wt=y.leftPadding),"rightPadding"in y&&t(66,mt=y.rightPadding),"xLabelWrap"in y&&t(67,rt=y.xLabelWrap),"$$scope"in y&&t(81,h=y.$$scope)},s.$$.update=()=>{s.$$.dirty[2]&4096&&t(73,l=c(ge)),s.$$.dirty[2]&8192&&t(72,i=S(Ze)),s.$$.dirty[2]&16384&&t(71,n=c(qe)),s.$$.dirty[2]&32768&&t(70,r=c(E)),s.$$.dirty[2]&65536&&t(69,a=c(G)),s.$$.dirty[2]&131072&&t(68,o=g(Ce))},[k,d,A,I,v,F,Q,V,U,j,D,q,m,B,N,P,z,$,ee,de,p,le,ne,W,te,he,_e,Me,Y,re,we,pe,be,Ie,Se,Te,De,Ae,Je,Re,Ee,me,Qe,Ge,Le,ve,ye,M,Oe,Ke,Fe,nt,lt,xe,ke,Ne,je,Pe,ze,We,Be,Ye,u,L,kt,wt,mt,rt,o,a,r,n,i,l,ge,Ze,qe,E,G,Ce,f,h]}class ol extends ft{constructor(e){super(),dt(this,e,ho,fo,ut,{data:0,x:1,y:2,y2:3,series:4,xType:5,yLog:6,yLogBase:7,y2SeriesType:8,yFmt:9,xFmt:10,y2Fmt:11,title:12,subtitle:13,legend:14,xAxisTitle:15,yAxisTitle:16,y2AxisTitle:17,xGridlines:18,yGridlines:19,y2Gridlines:20,xAxisLabels:21,yAxisLabels:22,y2AxisLabels:23,xBaseline:24,yBaseline:25,y2Baseline:26,xTickMarks:27,yTickMarks:28,y2TickMarks:29,yMin:30,yMax:31,yScale:32,y2Min:33,y2Max:34,y2Scale:35,lineColor:74,lineType:36,lineOpacity:37,lineWidth:38,chartAreaHeight:39,markers:40,markerShape:41,markerSize:42,handleMissing:43,step:44,stepPosition:45,sort:46,colorPalette:75,labels:47,labelSize:48,labelPosition:49,labelColor:76,labelFmt:50,yLabelFmt:51,y2LabelFmt:52,showAllLabels:53,yAxisColor:77,y2AxisColor:78,echartsOptions:54,seriesOptions:55,printEchartsConfig:56,emptySet:57,emptyMessage:58,renderer:59,downloadableData:60,downloadableImage:61,seriesColors:79,seriesOrder:62,connectGroup:63,seriesLabelFmt:64,leftPadding:65,rightPadding:66,xLabelWrap:67},null,[-1,-1,-1])}}function co(s){let e,t=He.title+"",l;return{c(){e=K("h1"),l=Xe(t),this.h()},l(i){e=X(i,"H1",{class:!0});var n=ie(e);l=Ve(n,t),n.forEach(_),this.h()},h(){T(e,"class","title")},m(i,n){O(i,e,n),Z(e,l)},p:ce,d(i){i&&_(e)}}}function _o(s){return{c(){this.h()},l(e){this.h()},h(){document.title="Evidence"},m:ce,p:ce,d:ce}}function mo(s){let e,t,l,i,n;return document.title=e=He.title,{c(){t=x(),l=K("meta"),i=x(),n=K("meta"),this.h()},l(r){t=J(r),l=X(r,"META",{property:!0,content:!0}),i=J(r),n=X(r,"META",{name:!0,content:!0}),this.h()},h(){var r,a;T(l,"property","og:title"),T(l,"content",((r=He.og)==null?void 0:r.title)??He.title),T(n,"name","twitter:title"),T(n,"content",((a=He.og)==null?void 0:a.title)??He.title)},m(r,a){O(r,t,a),O(r,l,a),O(r,i,a),O(r,n,a)},p(r,a){a&0&&e!==(e=He.title)&&(document.title=e)},d(r){r&&(_(t),_(l),_(i),_(n))}}}function yo(s){var n,r;let e,t,l=(He.description||((n=He.og)==null?void 0:n.description))&&bo(),i=((r=He.og)==null?void 0:r.image)&&go();return{c(){l&&l.c(),e=x(),i&&i.c(),t=ot()},l(a){l&&l.l(a),e=J(a),i&&i.l(a),t=ot()},m(a,o){l&&l.m(a,o),O(a,e,o),i&&i.m(a,o),O(a,t,o)},p(a,o){var f,h;(He.description||(f=He.og)!=null&&f.description)&&l.p(a,o),(h=He.og)!=null&&h.image&&i.p(a,o)},d(a){a&&(_(e),_(t)),l&&l.d(a),i&&i.d(a)}}}function bo(s){let e,t,l,i,n;return{c(){e=K("meta"),t=x(),l=K("meta"),i=x(),n=K("meta"),this.h()},l(r){e=X(r,"META",{name:!0,content:!0}),t=J(r),l=X(r,"META",{property:!0,content:!0}),i=J(r),n=X(r,"META",{name:!0,content:!0}),this.h()},h(){var r,a,o;T(e,"name","description"),T(e,"content",He.description??((r=He.og)==null?void 0:r.description)),T(l,"property","og:description"),T(l,"content",((a=He.og)==null?void 0:a.description)??He.description),T(n,"name","twitter:description"),T(n,"content",((o=He.og)==null?void 0:o.description)??He.description)},m(r,a){O(r,e,a),O(r,t,a),O(r,l,a),O(r,i,a),O(r,n,a)},p:ce,d(r){r&&(_(e),_(t),_(l),_(i),_(n))}}}function go(s){let e,t,l;return{c(){e=K("meta"),t=x(),l=K("meta"),this.h()},l(i){e=X(i,"META",{property:!0,content:!0}),t=J(i),l=X(i,"META",{name:!0,content:!0}),this.h()},h(){var i,n;T(e,"property","og:image"),T(e,"content",js((i=He.og)==null?void 0:i.image)),T(l,"name","twitter:image"),T(l,"content",js((n=He.og)==null?void 0:n.image))},m(i,n){O(i,e,n),O(i,t,n),O(i,l,n)},p:ce,d(i){i&&(_(e),_(t),_(l))}}}function ki(s){let e,t;return e=new Lt({props:{queryID:"dashboard_summary",queryResult:s[0]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&1&&(n.queryResult=l[0]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function wi(s){let e,t;return e=new Lt({props:{queryID:"household_size_totals",queryResult:s[1]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&2&&(n.queryResult=l[1]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Si(s){let e,t;return e=new Lt({props:{queryID:"household_size_weekend_comparison",queryResult:s[2]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&4&&(n.queryResult=l[2]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Ti(s){let e,t;return e=new Lt({props:{queryID:"household_size_by_day",queryResult:s[3]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&8&&(n.queryResult=l[3]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Ci(s){let e,t;return e=new Lt({props:{queryID:"estimated_individuals_over_time",queryResult:s[4]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&16&&(n.queryResult=l[4]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Ai(s){let e,t;return e=new Lt({props:{queryID:"household_mix_over_time",queryResult:s[5]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&32&&(n.queryResult=l[5]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Ei(s){let e,t;return e=new Lt({props:{queryID:"large_households_over_time",queryResult:s[6]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&64&&(n.queryResult=l[6]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Li(s){let e,t;return e=new Lt({props:{queryID:"top_household_days",queryResult:s[7]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&128&&(n.queryResult=l[7]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Oi(s){let e,t;return e=new Lt({props:{queryID:"top_large_household_days",queryResult:s[8]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&256&&(n.queryResult=l[8]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function Ii(s){let e,t;return e=new Lt({props:{queryID:"day_statistics",queryResult:s[9]}}),{c(){fe(e.$$.fragment)},l(l){ue(e.$$.fragment,l)},m(l,i){ae(e,l,i),t=!0},p(l,i){const n={};i[0]&512&&(n.queryResult=l[9]),e.$set(n)},i(l){t||(C(e.$$.fragment,l),t=!0)},o(l){R(e.$$.fragment,l),t=!1},d(l){oe(e,l)}}}function ko(s){let e,t,l,i,n,r,a,o,f,h,c,g,S,k,d,A,I,v='<a href="#saturday-vs-sunday">Saturday vs Sunday</a>',F,Q,V,U,j,D,q,m,B,N='<a href="#overall-demand">Overall Demand</a>',P,z,$,ee,de,p="Estimated individuals = sum of household size times household count at that size.",le,ne,W='<a href="#household-mix">Household Mix</a>',te,he,_e,Me,Y,re,we,pe='<a href="#large-household-watch">Large Household Watch</a>',be,Ie,Se,Te,ge,De,Ae,Je='<a href="#busiest-days">Busiest Days</a>',Re,Ee,me,Qe,Ge,Le,ve,ye,Ze='<a href="#summary-statistics">Summary Statistics</a>',M,Oe,Ke,qe,Fe=typeof He<"u"&&He.title&&He.hide_title!==!0&&co();function nt(u,L){return typeof He<"u"&&He.title?mo:_o}let xe=nt()(s),E=typeof He=="object"&&yo(),G=s[0]&&ki(s);a=new wl({props:{data:s[0],column:"reports_loaded",title:"Reports Loaded"}}),f=new wl({props:{data:s[0],column:"date_range",title:"Date Range"}}),c=new wl({props:{data:s[0],column:"latest_saturday_households",title:"Latest Saturday"}}),S=new wl({props:{data:s[0],column:"latest_sunday_households",title:"Latest Sunday"}}),d=new wl({props:{data:s[0],column:"avg_4wk_households",title:"4-Week Avg",fmt:"num1"}});let ke=s[1]&&wi(s),Ne=s[2]&&Si(s);U=new ol({props:{data:s[2],title:"Saturday vs Sunday Household Size Total",x:"weekend_start",xType:"date",y:"households",series:"day_name",legend:"true",markers:"true"}});let je=s[3]&&Ti(s);q=new Xr({props:{data:s[3],title:"Average Households by Day",x:"day_name",y:"avg_households"}});let Pe=s[4]&&Ci(s);$=new ol({props:{data:s[4],title:"Estimated Individuals Represented Over Time",x:"report_day",xType:"date",y:"estimated_individuals"}});let ze=s[5]&&Ai(s);_e=new ol({props:{data:s[5],title:"Household Mix Raw Counts",x:"report_day",xType:"date",y:"households",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}}),Y=new ol({props:{data:s[5],title:"Household Mix 4-Week Rolling Average",x:"report_day",xType:"date",y:"rolling_4wk_households",series:"household_bucket",legend:"true",markers:"true",seriesColors:{"A: 1-2":"#D55E00","B: 3-4":"#009E73","C: 5-6":"#0072B2","D: 7+":"#CC79A7"},seriesOrder:["A: 1-2","B: 3-4","C: 5-6","D: 7+"]}});let We=s[6]&&Ei(s);Se=new ol({props:{data:s[6],title:"Large Households 7+ Over Time",x:"report_day",xType:"date",y:"households",lineColor:"#CC79A7",markers:"true"}}),ge=new ol({props:{data:s[6],title:"Large Households 7+ 4-Week Rolling Average",x:"report_day",xType:"date",y:"rolling_4wk_households",lineColor:"#CC79A7"}});let Be=s[7]&&Li(s);me=new ys({props:{data:s[7]}});let Ye=s[8]&&Oi(s);Le=new ys({props:{data:s[8]}});let Ce=s[9]&&Ii(s);return Ke=new ys({props:{data:s[9]}}),{c(){Fe&&Fe.c(),e=x(),xe.c(),t=K("meta"),l=K("meta"),E&&E.c(),i=ot(),n=x(),G&&G.c(),r=x(),fe(a.$$.fragment),o=x(),fe(f.$$.fragment),h=x(),fe(c.$$.fragment),g=x(),fe(S.$$.fragment),k=x(),fe(d.$$.fragment),A=x(),I=K("h2"),I.innerHTML=v,F=x(),ke&&ke.c(),Q=x(),Ne&&Ne.c(),V=x(),fe(U.$$.fragment),j=x(),je&&je.c(),D=x(),fe(q.$$.fragment),m=x(),B=K("h2"),B.innerHTML=N,P=x(),Pe&&Pe.c(),z=x(),fe($.$$.fragment),ee=x(),de=K("p"),de.textContent=p,le=x(),ne=K("h2"),ne.innerHTML=W,te=x(),ze&&ze.c(),he=x(),fe(_e.$$.fragment),Me=x(),fe(Y.$$.fragment),re=x(),we=K("h2"),we.innerHTML=pe,be=x(),We&&We.c(),Ie=x(),fe(Se.$$.fragment),Te=x(),fe(ge.$$.fragment),De=x(),Ae=K("h2"),Ae.innerHTML=Je,Re=x(),Be&&Be.c(),Ee=x(),fe(me.$$.fragment),Qe=x(),Ye&&Ye.c(),Ge=x(),fe(Le.$$.fragment),ve=x(),ye=K("h2"),ye.innerHTML=Ze,M=x(),Ce&&Ce.c(),Oe=x(),fe(Ke.$$.fragment),this.h()},l(u){Fe&&Fe.l(u),e=J(u);const L=Ji("svelte-2igo1p",document.head);xe.l(L),t=X(L,"META",{name:!0,content:!0}),l=X(L,"META",{name:!0,content:!0}),E&&E.l(L),i=ot(),L.forEach(_),n=J(u),G&&G.l(u),r=J(u),ue(a.$$.fragment,u),o=J(u),ue(f.$$.fragment,u),h=J(u),ue(c.$$.fragment,u),g=J(u),ue(S.$$.fragment,u),k=J(u),ue(d.$$.fragment,u),A=J(u),I=X(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),yt(I)!=="svelte-qd0o8q"&&(I.innerHTML=v),F=J(u),ke&&ke.l(u),Q=J(u),Ne&&Ne.l(u),V=J(u),ue(U.$$.fragment,u),j=J(u),je&&je.l(u),D=J(u),ue(q.$$.fragment,u),m=J(u),B=X(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),yt(B)!=="svelte-1615bps"&&(B.innerHTML=N),P=J(u),Pe&&Pe.l(u),z=J(u),ue($.$$.fragment,u),ee=J(u),de=X(u,"P",{class:!0,"data-svelte-h":!0}),yt(de)!=="svelte-a5p4uo"&&(de.textContent=p),le=J(u),ne=X(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),yt(ne)!=="svelte-181db9f"&&(ne.innerHTML=W),te=J(u),ze&&ze.l(u),he=J(u),ue(_e.$$.fragment,u),Me=J(u),ue(Y.$$.fragment,u),re=J(u),we=X(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),yt(we)!=="svelte-1y5qdhr"&&(we.innerHTML=pe),be=J(u),We&&We.l(u),Ie=J(u),ue(Se.$$.fragment,u),Te=J(u),ue(ge.$$.fragment,u),De=J(u),Ae=X(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),yt(Ae)!=="svelte-r9hqfi"&&(Ae.innerHTML=Je),Re=J(u),Be&&Be.l(u),Ee=J(u),ue(me.$$.fragment,u),Qe=J(u),Ye&&Ye.l(u),Ge=J(u),ue(Le.$$.fragment,u),ve=J(u),ye=X(u,"H2",{class:!0,id:!0,"data-svelte-h":!0}),yt(ye)!=="svelte-19tv9wp"&&(ye.innerHTML=Ze),M=J(u),Ce&&Ce.l(u),Oe=J(u),ue(Ke.$$.fragment,u),this.h()},h(){T(t,"name","twitter:card"),T(t,"content","summary_large_image"),T(l,"name","twitter:site"),T(l,"content","@evidence_dev"),T(I,"class","markdown"),T(I,"id","saturday-vs-sunday"),T(B,"class","markdown"),T(B,"id","overall-demand"),T(de,"class","markdown"),T(ne,"class","markdown"),T(ne,"id","household-mix"),T(we,"class","markdown"),T(we,"id","large-household-watch"),T(Ae,"class","markdown"),T(Ae,"id","busiest-days"),T(ye,"class","markdown"),T(ye,"id","summary-statistics")},m(u,L){Fe&&Fe.m(u,L),O(u,e,L),xe.m(document.head,null),Z(document.head,t),Z(document.head,l),E&&E.m(document.head,null),Z(document.head,i),O(u,n,L),G&&G.m(u,L),O(u,r,L),ae(a,u,L),O(u,o,L),ae(f,u,L),O(u,h,L),ae(c,u,L),O(u,g,L),ae(S,u,L),O(u,k,L),ae(d,u,L),O(u,A,L),O(u,I,L),O(u,F,L),ke&&ke.m(u,L),O(u,Q,L),Ne&&Ne.m(u,L),O(u,V,L),ae(U,u,L),O(u,j,L),je&&je.m(u,L),O(u,D,L),ae(q,u,L),O(u,m,L),O(u,B,L),O(u,P,L),Pe&&Pe.m(u,L),O(u,z,L),ae($,u,L),O(u,ee,L),O(u,de,L),O(u,le,L),O(u,ne,L),O(u,te,L),ze&&ze.m(u,L),O(u,he,L),ae(_e,u,L),O(u,Me,L),ae(Y,u,L),O(u,re,L),O(u,we,L),O(u,be,L),We&&We.m(u,L),O(u,Ie,L),ae(Se,u,L),O(u,Te,L),ae(ge,u,L),O(u,De,L),O(u,Ae,L),O(u,Re,L),Be&&Be.m(u,L),O(u,Ee,L),ae(me,u,L),O(u,Qe,L),Ye&&Ye.m(u,L),O(u,Ge,L),ae(Le,u,L),O(u,ve,L),O(u,ye,L),O(u,M,L),Ce&&Ce.m(u,L),O(u,Oe,L),ae(Ke,u,L),qe=!0},p(u,L){typeof He<"u"&&He.title&&He.hide_title!==!0&&Fe.p(u,L),xe.p(u,L),typeof He=="object"&&E.p(u,L),u[0]?G?(G.p(u,L),L[0]&1&&C(G,1)):(G=ki(u),G.c(),C(G,1),G.m(r.parentNode,r)):G&&(et(),R(G,1,1,()=>{G=null}),tt());const kt={};L[0]&1&&(kt.data=u[0]),a.$set(kt);const wt={};L[0]&1&&(wt.data=u[0]),f.$set(wt);const mt={};L[0]&1&&(mt.data=u[0]),c.$set(mt);const rt={};L[0]&1&&(rt.data=u[0]),S.$set(rt);const y={};L[0]&1&&(y.data=u[0]),d.$set(y),u[1]?ke?(ke.p(u,L),L[0]&2&&C(ke,1)):(ke=wi(u),ke.c(),C(ke,1),ke.m(Q.parentNode,Q)):ke&&(et(),R(ke,1,1,()=>{ke=null}),tt()),u[2]?Ne?(Ne.p(u,L),L[0]&4&&C(Ne,1)):(Ne=Si(u),Ne.c(),C(Ne,1),Ne.m(V.parentNode,V)):Ne&&(et(),R(Ne,1,1,()=>{Ne=null}),tt());const b={};L[0]&4&&(b.data=u[2]),U.$set(b),u[3]?je?(je.p(u,L),L[0]&8&&C(je,1)):(je=Ti(u),je.c(),C(je,1),je.m(D.parentNode,D)):je&&(et(),R(je,1,1,()=>{je=null}),tt());const Pt={};L[0]&8&&(Pt.data=u[3]),q.$set(Pt),u[4]?Pe?(Pe.p(u,L),L[0]&16&&C(Pe,1)):(Pe=Ci(u),Pe.c(),C(Pe,1),Pe.m(z.parentNode,z)):Pe&&(et(),R(Pe,1,1,()=>{Pe=null}),tt());const dl={};L[0]&16&&(dl.data=u[4]),$.$set(dl),u[5]?ze?(ze.p(u,L),L[0]&32&&C(ze,1)):(ze=Ai(u),ze.c(),C(ze,1),ze.m(he.parentNode,he)):ze&&(et(),R(ze,1,1,()=>{ze=null}),tt());const Xt={};L[0]&32&&(Xt.data=u[5]),_e.$set(Xt);const Kt={};L[0]&32&&(Kt.data=u[5]),Y.$set(Kt),u[6]?We?(We.p(u,L),L[0]&64&&C(We,1)):(We=Ei(u),We.c(),C(We,1),We.m(Ie.parentNode,Ie)):We&&(et(),R(We,1,1,()=>{We=null}),tt());const Dt={};L[0]&64&&(Dt.data=u[6]),Se.$set(Dt);const vl={};L[0]&64&&(vl.data=u[6]),ge.$set(vl),u[7]?Be?(Be.p(u,L),L[0]&128&&C(Be,1)):(Be=Li(u),Be.c(),C(Be,1),Be.m(Ee.parentNode,Ee)):Be&&(et(),R(Be,1,1,()=>{Be=null}),tt());const Ue={};L[0]&128&&(Ue.data=u[7]),me.$set(Ue),u[8]?Ye?(Ye.p(u,L),L[0]&256&&C(Ye,1)):(Ye=Oi(u),Ye.c(),C(Ye,1),Ye.m(Ge.parentNode,Ge)):Ye&&(et(),R(Ye,1,1,()=>{Ye=null}),tt());const zt={};L[0]&256&&(zt.data=u[8]),Le.$set(zt),u[9]?Ce?(Ce.p(u,L),L[0]&512&&C(Ce,1)):(Ce=Ii(u),Ce.c(),C(Ce,1),Ce.m(Oe.parentNode,Oe)):Ce&&(et(),R(Ce,1,1,()=>{Ce=null}),tt());const pt={};L[0]&512&&(pt.data=u[9]),Ke.$set(pt)},i(u){qe||(C(G),C(a.$$.fragment,u),C(f.$$.fragment,u),C(c.$$.fragment,u),C(S.$$.fragment,u),C(d.$$.fragment,u),C(ke),C(Ne),C(U.$$.fragment,u),C(je),C(q.$$.fragment,u),C(Pe),C($.$$.fragment,u),C(ze),C(_e.$$.fragment,u),C(Y.$$.fragment,u),C(We),C(Se.$$.fragment,u),C(ge.$$.fragment,u),C(Be),C(me.$$.fragment,u),C(Ye),C(Le.$$.fragment,u),C(Ce),C(Ke.$$.fragment,u),qe=!0)},o(u){R(G),R(a.$$.fragment,u),R(f.$$.fragment,u),R(c.$$.fragment,u),R(S.$$.fragment,u),R(d.$$.fragment,u),R(ke),R(Ne),R(U.$$.fragment,u),R(je),R(q.$$.fragment,u),R(Pe),R($.$$.fragment,u),R(ze),R(_e.$$.fragment,u),R(Y.$$.fragment,u),R(We),R(Se.$$.fragment,u),R(ge.$$.fragment,u),R(Be),R(me.$$.fragment,u),R(Ye),R(Le.$$.fragment,u),R(Ce),R(Ke.$$.fragment,u),qe=!1},d(u){u&&(_(e),_(n),_(r),_(o),_(h),_(g),_(k),_(A),_(I),_(F),_(Q),_(V),_(j),_(D),_(m),_(B),_(P),_(z),_(ee),_(de),_(le),_(ne),_(te),_(he),_(Me),_(re),_(we),_(be),_(Ie),_(Te),_(De),_(Ae),_(Re),_(Ee),_(Qe),_(Ge),_(ve),_(ye),_(M),_(Oe)),Fe&&Fe.d(u),xe.d(u),_(t),_(l),E&&E.d(u),_(i),G&&G.d(u),oe(a,u),oe(f,u),oe(c,u),oe(S,u),oe(d,u),ke&&ke.d(u),Ne&&Ne.d(u),oe(U,u),je&&je.d(u),oe(q,u),Pe&&Pe.d(u),oe($,u),ze&&ze.d(u),oe(_e,u),oe(Y,u),We&&We.d(u),oe(Se,u),oe(ge,u),Be&&Be.d(u),oe(me,u),Ye&&Ye.d(u),oe(Le,u),Ce&&Ce.d(u),oe(Ke,u)}}}const He={title:"Household Size"};function wo(s,e,t){let l,i;St(s,pi,G=>t(52,l=G)),St(s,Ws,G=>t(58,i=G));let{data:n}=e,{data:r={},customFormattingSettings:a,__db:o,inputs:f}=n;gs(Ws,i="6666cd76f96956469e7be39d750cc7d9",i);let h=bn(Cs(f));xi(h.subscribe(G=>f=G)),ks(wn,{getCustomFormats:()=>a.customFormats||[]});const c=(G,ke)=>Sn(o.query,G,{query_name:ke});gn(c),l.params,$i(()=>!0);let g={initialData:void 0,initialError:void 0},S=st`with totals as (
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
from totals`;r.dashboard_summary_data&&(r.dashboard_summary_data instanceof Error?g.initialError=r.dashboard_summary_data:g.initialData=r.dashboard_summary_data,r.dashboard_summary_columns&&(g.knownColumns=r.dashboard_summary_columns));let d,A=!1;const I=ht.createReactive({callback:G=>{t(0,d=G)},execFn:c},{id:"dashboard_summary",...g});I(k,{noResolve:S,...g}),globalThis[Symbol.for("dashboard_summary")]={get value(){return d}};let v={initialData:void 0,initialError:void 0},F=st`select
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
order by report_day`;r.household_size_totals_data&&(r.household_size_totals_data instanceof Error?v.initialError=r.household_size_totals_data:v.initialData=r.household_size_totals_data,r.household_size_totals_columns&&(v.knownColumns=r.household_size_totals_columns));let V,U=!1;const j=ht.createReactive({callback:G=>{t(1,V=G)},execFn:c},{id:"household_size_totals",...v});j(Q,{noResolve:F,...v}),globalThis[Symbol.for("household_size_totals")]={get value(){return V}};let D={initialData:void 0,initialError:void 0},q=st`with weekend_totals as (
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
order by weekend_start, day_name`,m=`with weekend_totals as (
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
order by weekend_start, day_name`;r.household_size_weekend_comparison_data&&(r.household_size_weekend_comparison_data instanceof Error?D.initialError=r.household_size_weekend_comparison_data:D.initialData=r.household_size_weekend_comparison_data,r.household_size_weekend_comparison_columns&&(D.knownColumns=r.household_size_weekend_comparison_columns));let B,N=!1;const P=ht.createReactive({callback:G=>{t(2,B=G)},execFn:c},{id:"household_size_weekend_comparison",...D});P(m,{noResolve:q,...D}),globalThis[Symbol.for("household_size_weekend_comparison")]={get value(){return B}};let z={initialData:void 0,initialError:void 0},$=st`select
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
order by day_name`;r.household_size_by_day_data&&(r.household_size_by_day_data instanceof Error?z.initialError=r.household_size_by_day_data:z.initialData=r.household_size_by_day_data,r.household_size_by_day_columns&&(z.knownColumns=r.household_size_by_day_columns));let de,p=!1;const le=ht.createReactive({callback:G=>{t(3,de=G)},execFn:c},{id:"household_size_by_day",...z});le(ee,{noResolve:$,...z}),globalThis[Symbol.for("household_size_by_day")]={get value(){return de}};let ne={initialData:void 0,initialError:void 0},W=st`select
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
order by report_day`,te=`select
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
order by report_day`;r.estimated_individuals_over_time_data&&(r.estimated_individuals_over_time_data instanceof Error?ne.initialError=r.estimated_individuals_over_time_data:ne.initialData=r.estimated_individuals_over_time_data,r.estimated_individuals_over_time_columns&&(ne.knownColumns=r.estimated_individuals_over_time_columns));let he,_e=!1;const Me=ht.createReactive({callback:G=>{t(4,he=G)},execFn:c},{id:"estimated_individuals_over_time",...ne});Me(te,{noResolve:W,...ne}),globalThis[Symbol.for("estimated_individuals_over_time")]={get value(){return he}};let Y={initialData:void 0,initialError:void 0},re=st`with bucketed as (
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
order by b.report_day, b.household_bucket`;r.household_mix_over_time_data&&(r.household_mix_over_time_data instanceof Error?Y.initialError=r.household_mix_over_time_data:Y.initialData=r.household_mix_over_time_data,r.household_mix_over_time_columns&&(Y.knownColumns=r.household_mix_over_time_columns));let pe,be=!1;const Ie=ht.createReactive({callback:G=>{t(5,pe=G)},execFn:c},{id:"household_mix_over_time",...Y});Ie(we,{noResolve:re,...Y}),globalThis[Symbol.for("household_mix_over_time")]={get value(){return pe}};let Se={initialData:void 0,initialError:void 0},Te=st`select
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
order by report_day`,ge=`select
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
order by report_day`;r.large_households_over_time_data&&(r.large_households_over_time_data instanceof Error?Se.initialError=r.large_households_over_time_data:Se.initialData=r.large_households_over_time_data,r.large_households_over_time_columns&&(Se.knownColumns=r.large_households_over_time_columns));let De,Ae=!1;const Je=ht.createReactive({callback:G=>{t(6,De=G)},execFn:c},{id:"large_households_over_time",...Se});Je(ge,{noResolve:Te,...Se}),globalThis[Symbol.for("large_households_over_time")]={get value(){return De}};let Re={initialData:void 0,initialError:void 0},Ee=st`select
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
limit 10`,me=`select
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
limit 10`;r.top_household_days_data&&(r.top_household_days_data instanceof Error?Re.initialError=r.top_household_days_data:Re.initialData=r.top_household_days_data,r.top_household_days_columns&&(Re.knownColumns=r.top_household_days_columns));let Qe,Ge=!1;const Le=ht.createReactive({callback:G=>{t(7,Qe=G)},execFn:c},{id:"top_household_days",...Re});Le(me,{noResolve:Ee,...Re}),globalThis[Symbol.for("top_household_days")]={get value(){return Qe}};let ve={initialData:void 0,initialError:void 0},ye=st`select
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
limit 10`,Ze=`select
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
limit 10`;r.top_large_household_days_data&&(r.top_large_household_days_data instanceof Error?ve.initialError=r.top_large_household_days_data:ve.initialData=r.top_large_household_days_data,r.top_large_household_days_columns&&(ve.knownColumns=r.top_large_household_days_columns));let M,Oe=!1;const Ke=ht.createReactive({callback:G=>{t(8,M=G)},execFn:c},{id:"top_large_household_days",...ve});Ke(Ze,{noResolve:ye,...ve}),globalThis[Symbol.for("top_large_household_days")]={get value(){return M}};let qe={initialData:void 0,initialError:void 0},Fe=st`with totals as (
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
order by case when s.day = 'Saturday' then 1 else 2 end`,nt=`with totals as (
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
order by case when s.day = 'Saturday' then 1 else 2 end`;r.day_statistics_data&&(r.day_statistics_data instanceof Error?qe.initialError=r.day_statistics_data:qe.initialData=r.day_statistics_data,r.day_statistics_columns&&(qe.knownColumns=r.day_statistics_columns));let lt,xe=!1;const E=ht.createReactive({callback:G=>{t(9,lt=G)},execFn:c},{id:"day_statistics",...qe});return E(nt,{noResolve:Fe,...qe}),globalThis[Symbol.for("day_statistics")]={get value(){return lt}},s.$$set=G=>{"data"in G&&t(10,n=G.data)},s.$$.update=()=>{s.$$.dirty[0]&1024&&t(11,{data:r={},customFormattingSettings:a,__db:o}=n,r),s.$$.dirty[0]&2048&&kn.set(Object.keys(r).length>0),s.$$.dirty[1]&2097152&&l.params,s.$$.dirty[0]&61440&&(S||!A?S||(I(k,{noResolve:S,...g}),t(15,A=!0)):I(k,{noResolve:S})),s.$$.dirty[0]&983040&&(F||!U?F||(j(Q,{noResolve:F,...v}),t(19,U=!0)):j(Q,{noResolve:F})),s.$$.dirty[0]&15728640&&(q||!N?q||(P(m,{noResolve:q,...D}),t(23,N=!0)):P(m,{noResolve:q})),s.$$.dirty[0]&251658240&&($||!p?$||(le(ee,{noResolve:$,...z}),t(27,p=!0)):le(ee,{noResolve:$})),s.$$.dirty[0]&1879048192|s.$$.dirty[1]&1&&(W||!_e?W||(Me(te,{noResolve:W,...ne}),t(31,_e=!0)):Me(te,{noResolve:W})),s.$$.dirty[1]&30&&(re||!be?re||(Ie(we,{noResolve:re,...Y}),t(35,be=!0)):Ie(we,{noResolve:re})),s.$$.dirty[1]&480&&(Te||!Ae?Te||(Je(ge,{noResolve:Te,...Se}),t(39,Ae=!0)):Je(ge,{noResolve:Te})),s.$$.dirty[1]&7680&&(Ee||!Ge?Ee||(Le(me,{noResolve:Ee,...Re}),t(43,Ge=!0)):Le(me,{noResolve:Ee})),s.$$.dirty[1]&122880&&(ye||!Oe?ye||(Ke(Ze,{noResolve:ye,...ve}),t(47,Oe=!0)):Ke(Ze,{noResolve:ye})),s.$$.dirty[1]&1966080&&(Fe||!xe?Fe||(E(nt,{noResolve:Fe,...qe}),t(51,xe=!0)):E(nt,{noResolve:Fe}))},t(13,S=st`with totals as (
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
from totals`),t(17,F=st`select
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
order by report_day`),t(21,q=st`with weekend_totals as (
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
order by weekend_start, day_name`),t(22,m=`with weekend_totals as (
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
order by weekend_start, day_name`),t(25,$=st`select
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
order by day_name`),t(26,ee=`select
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
order by day_name`),t(29,W=st`select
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
order by report_day`),t(30,te=`select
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
order by report_day`),t(33,re=st`with bucketed as (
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
order by b.report_day, b.household_bucket`),t(37,Te=st`select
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
order by report_day`),t(38,ge=`select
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
order by report_day`),t(41,Ee=st`select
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
limit 10`),t(42,me=`select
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
limit 10`),t(45,ye=st`select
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
limit 10`),t(46,Ze=`select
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
limit 10`),t(49,Fe=st`with totals as (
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
order by case when s.day = 'Saturday' then 1 else 2 end`),t(50,nt=`with totals as (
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
order by case when s.day = 'Saturday' then 1 else 2 end`),[d,V,B,de,he,pe,De,Qe,M,lt,n,r,g,S,k,A,v,F,Q,U,D,q,m,N,z,$,ee,p,ne,W,te,_e,Y,re,we,be,Se,Te,ge,Ae,Re,Ee,me,Ge,ve,ye,Ze,Oe,qe,Fe,nt,xe,l]}class Oo extends ft{constructor(e){super(),dt(this,e,wo,ko,ut,{data:10},null,[-1,-1,-1])}}export{Oo as component};
