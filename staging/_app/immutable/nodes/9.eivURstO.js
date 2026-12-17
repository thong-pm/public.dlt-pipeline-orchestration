import{s as Xn,d as _,D as Zn,i as k,a as u,b as d,J as es,c as h,h as ts,e as f,f as rn,r as y,g as W,t as Fe,j as g,k as p,u as Ve,l as Hn,m as ns,o as ss,p as as,q as Ln,n as Oe}from"../chunks/scheduler.CIVpvCNs.js";import{S as is,i as ls,d as q,t as b,a as v,c as Se,m as I,b as R,e as S,g as Te}from"../chunks/index.Cpoe66YF.js";import{D as rs,a as os,G as us,b as Nn,V as It,B as Pn,g as _s,Q as ot}from"../chunks/DemoDisclaimer.Deh1_MMq.js";import{e as jn}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BGgmTptQ.js";import{w as cs}from"../chunks/entry.CNBgLWjE.js";import{e as ds,s as fs,Q as rt,p as ps,a as on,r as On,C as ms}from"../chunks/inferColumnTypes.CqlmCkUL.js";import{h as Q}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as vs}from"../chunks/stores.Dea38yg7.js";import{p as hs}from"../chunks/profile.BW8tN6E9.js";const{document:je}=_s;function gs(l){let n,a=C.title+"",t;return{c(){n=p("h1"),t=Ve(a),this.h()},l(r){n=f(r,"H1",{class:!0});var o=y(n);t=Fe(o,a),o.forEach(_),this.h()},h(){d(n,"class","title")},m(r,o){k(r,n,o),u(n,t)},p:Oe,d(r){r&&_(n)}}}function bs(l){return{c(){this.h()},l(n){this.h()},h(){je.title="Evidence"},m:Oe,p:Oe,d:Oe}}function ws(l){let n,a,t,r,o;return je.title=n=C.title,{c(){a=g(),t=p("meta"),r=g(),o=p("meta"),this.h()},l(m){a=h(m),t=f(m,"META",{property:!0,content:!0}),r=h(m),o=f(m,"META",{name:!0,content:!0}),this.h()},h(){var m,i;d(t,"property","og:title"),d(t,"content",((m=C.og)==null?void 0:m.title)??C.title),d(o,"name","twitter:title"),d(o,"content",((i=C.og)==null?void 0:i.title)??C.title)},m(m,i){k(m,a,i),k(m,t,i),k(m,r,i),k(m,o,i)},p(m,i){i&0&&n!==(n=C.title)&&(je.title=n)},d(m){m&&(_(a),_(t),_(r),_(o))}}}function $s(l){var o,m;let n,a,t=(C.description||((o=C.og)==null?void 0:o.description))&&ys(),r=((m=C.og)==null?void 0:m.image)&&xs();return{c(){t&&t.c(),n=g(),r&&r.c(),a=rn()},l(i){t&&t.l(i),n=h(i),r&&r.l(i),a=rn()},m(i,D){t&&t.m(i,D),k(i,n,D),r&&r.m(i,D),k(i,a,D)},p(i,D){var E,e;(C.description||(E=C.og)!=null&&E.description)&&t.p(i,D),(e=C.og)!=null&&e.image&&r.p(i,D)},d(i){i&&(_(n),_(a)),t&&t.d(i),r&&r.d(i)}}}function ys(l){let n,a,t,r,o;return{c(){n=p("meta"),a=g(),t=p("meta"),r=g(),o=p("meta"),this.h()},l(m){n=f(m,"META",{name:!0,content:!0}),a=h(m),t=f(m,"META",{property:!0,content:!0}),r=h(m),o=f(m,"META",{name:!0,content:!0}),this.h()},h(){var m,i,D;d(n,"name","description"),d(n,"content",C.description??((m=C.og)==null?void 0:m.description)),d(t,"property","og:description"),d(t,"content",((i=C.og)==null?void 0:i.description)??C.description),d(o,"name","twitter:description"),d(o,"content",((D=C.og)==null?void 0:D.description)??C.description)},m(m,i){k(m,n,i),k(m,a,i),k(m,t,i),k(m,r,i),k(m,o,i)},p:Oe,d(m){m&&(_(n),_(a),_(t),_(r),_(o))}}}function xs(l){let n,a,t;return{c(){n=p("meta"),a=g(),t=p("meta"),this.h()},l(r){n=f(r,"META",{property:!0,content:!0}),a=h(r),t=f(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o;d(n,"property","og:image"),d(n,"content",on((r=C.og)==null?void 0:r.image)),d(t,"name","twitter:image"),d(t,"content",on((o=C.og)==null?void 0:o.image))},m(r,o){k(r,n,o),k(r,a,o),k(r,t,o)},p:Oe,d(r){r&&(_(n),_(a),_(t))}}}function Un(l){let n,a;return n=new ot({props:{queryID:"bu_list",queryResult:l[0]}}),{c(){S(n.$$.fragment)},l(t){R(n.$$.fragment,t)},m(t,r){I(n,t,r),a=!0},p(t,r){const o={};r[0]&1&&(o.queryResult=t[0]),n.$set(o)},i(t){a||(v(n.$$.fragment,t),a=!0)},o(t){b(n.$$.fragment,t),a=!1},d(t){q(n,t)}}}function Bn(l){let n,a;return n=new ot({props:{queryID:"region_list",queryResult:l[1]}}),{c(){S(n.$$.fragment)},l(t){R(n.$$.fragment,t)},m(t,r){I(n,t,r),a=!0},p(t,r){const o={};r[0]&2&&(o.queryResult=t[1]),n.$set(o)},i(t){a||(v(n.$$.fragment,t),a=!0)},o(t){b(n.$$.fragment,t),a=!1},d(t){q(n,t)}}}function Wn(l){let n,a;return n=new ot({props:{queryID:"kpi_win_rate",queryResult:l[2]}}),{c(){S(n.$$.fragment)},l(t){R(n.$$.fragment,t)},m(t,r){I(n,t,r),a=!0},p(t,r){const o={};r[0]&4&&(o.queryResult=t[2]),n.$set(o)},i(t){a||(v(n.$$.fragment,t),a=!0)},o(t){b(n.$$.fragment,t),a=!1},d(t){q(n,t)}}}function zn(l){let n,a;return n=new ot({props:{queryID:"kpi_lost_value",queryResult:l[3]}}),{c(){S(n.$$.fragment)},l(t){R(n.$$.fragment,t)},m(t,r){I(n,t,r),a=!0},p(t,r){const o={};r[0]&8&&(o.queryResult=t[3]),n.$set(o)},i(t){a||(v(n.$$.fragment,t),a=!0)},o(t){b(n.$$.fragment,t),a=!1},d(t){q(n,t)}}}function Yn(l){let n,a;return n=new ot({props:{queryID:"kpi_open_deals",queryResult:l[4]}}),{c(){S(n.$$.fragment)},l(t){R(n.$$.fragment,t)},m(t,r){I(n,t,r),a=!0},p(t,r){const o={};r[0]&16&&(o.queryResult=t[4]),n.$set(o)},i(t){a||(v(n.$$.fragment,t),a=!0)},o(t){b(n.$$.fragment,t),a=!1},d(t){q(n,t)}}}function Kn(l){let n,a;return n=new ot({props:{queryID:"kpi_top_client_concentration",queryResult:l[5]}}),{c(){S(n.$$.fragment)},l(t){R(n.$$.fragment,t)},m(t,r){I(n,t,r),a=!0},p(t,r){const o={};r[0]&32&&(o.queryResult=t[5]),n.$set(o)},i(t){a||(v(n.$$.fragment,t),a=!0)},o(t){b(n.$$.fragment,t),a=!1},d(t){q(n,t)}}}function Gn(l){let n,a;return n=new ot({props:{queryID:"win_loss_reasons",queryResult:l[6]}}),{c(){S(n.$$.fragment)},l(t){R(n.$$.fragment,t)},m(t,r){I(n,t,r),a=!0},p(t,r){const o={};r[0]&64&&(o.queryResult=t[6]),n.$set(o)},i(t){a||(v(n.$$.fragment,t),a=!0)},o(t){b(n.$$.fragment,t),a=!1},d(t){q(n,t)}}}function Qn(l){let n,a;return n=new ot({props:{queryID:"client_pipeline_share",queryResult:l[7]}}),{c(){S(n.$$.fragment)},l(t){R(n.$$.fragment,t)},m(t,r){I(n,t,r),a=!0},p(t,r){const o={};r[0]&128&&(o.queryResult=t[7]),n.$set(o)},i(t){a||(v(n.$$.fragment,t),a=!0)},o(t){b(n.$$.fragment,t),a=!1},d(t){q(n,t)}}}function ks(l){let n,a,t="✦",r,o,m,i,D,E;return i=new It({props:{data:l[2],column:"win_rate",fmt:"pct0"}}),{c(){n=p("div"),a=p("span"),a.textContent=t,r=g(),o=p("span"),m=Ve("Win rate is healthy ("),S(i.$$.fragment),D=Ve(")"),this.h()},l(e){n=f(e,"DIV",{class:!0});var x=y(n);a=f(x,"SPAN",{class:!0,"data-svelte-h":!0}),W(a)!=="svelte-i2y69v"&&(a.textContent=t),r=h(x),o=f(x,"SPAN",{});var $=y(o);m=Fe($,"Win rate is healthy ("),R(i.$$.fragment,$),D=Fe($,")"),$.forEach(_),x.forEach(_),this.h()},h(){d(a,"class","text-teal-600 font-bold"),d(n,"class","flex items-start gap-1")},m(e,x){k(e,n,x),u(n,a),u(n,r),u(n,o),u(o,m),I(i,o,null),u(o,D),E=!0},p(e,x){const $={};x[0]&4&&($.data=e[2]),i.$set($)},i(e){E||(v(i.$$.fragment,e),E=!0)},o(e){b(i.$$.fragment,e),E=!1},d(e){e&&_(n),q(i)}}}function Ds(l){let n,a,t="✦",r,o,m,i,D,E;return i=new It({props:{data:l[2],column:"win_rate",fmt:"pct0"}}),{c(){n=p("div"),a=p("span"),a.textContent=t,r=g(),o=p("span"),m=Ve("Win rate is low ("),S(i.$$.fragment),D=Ve(" vs 25% target)"),this.h()},l(e){n=f(e,"DIV",{class:!0});var x=y(n);a=f(x,"SPAN",{class:!0,"data-svelte-h":!0}),W(a)!=="svelte-16athnc"&&(a.textContent=t),r=h(x),o=f(x,"SPAN",{});var $=y(o);m=Fe($,"Win rate is low ("),R(i.$$.fragment,$),D=Fe($," vs 25% target)"),$.forEach(_),x.forEach(_),this.h()},h(){d(a,"class","text-amber-600 font-bold"),d(n,"class","flex items-start gap-1")},m(e,x){k(e,n,x),u(n,a),u(n,r),u(n,o),u(o,m),I(i,o,null),u(o,D),E=!0},p(e,x){const $={};x[0]&4&&($.data=e[2]),i.$set($)},i(e){E||(v(i.$$.fragment,e),E=!0)},o(e){b(i.$$.fragment,e),E=!1},d(e){e&&_(n),q(i)}}}function Cs(l){let n,a='<span class="text-teal-600 font-bold">✦</span> <span>Client concentration is balanced</span>';return{c(){n=p("div"),n.innerHTML=a,this.h()},l(t){n=f(t,"DIV",{class:!0,"data-svelte-h":!0}),W(n)!=="svelte-d6fatc"&&(n.innerHTML=a),this.h()},h(){d(n,"class","flex items-start gap-1")},m(t,r){k(t,n,r)},p:Oe,i:Oe,o:Oe,d(t){t&&_(n)}}}function Es(l){let n,a,t="✦",r,o,m,i,D,E;return i=new It({props:{data:l[5],column:"max_concentration",fmt:"pct0"}}),{c(){n=p("div"),a=p("span"),a.textContent=t,r=g(),o=p("span"),m=Ve("High concentration ("),S(i.$$.fragment),D=Ve(" of pipeline)"),this.h()},l(e){n=f(e,"DIV",{class:!0});var x=y(n);a=f(x,"SPAN",{class:!0,"data-svelte-h":!0}),W(a)!=="svelte-16athnc"&&(a.textContent=t),r=h(x),o=f(x,"SPAN",{});var $=y(o);m=Fe($,"High concentration ("),R(i.$$.fragment,$),D=Fe($," of pipeline)"),$.forEach(_),x.forEach(_),this.h()},h(){d(a,"class","text-amber-600 font-bold"),d(n,"class","flex items-start gap-1")},m(e,x){k(e,n,x),u(n,a),u(n,r),u(n,o),u(o,m),I(i,o,null),u(o,D),E=!0},p(e,x){const $={};x[0]&32&&($.data=e[5]),i.$set($)},i(e){E||(v(i.$$.fragment,e),E=!0)},o(e){b(i.$$.fragment,e),E=!1},d(e){e&&_(n),q(i)}}}function qs(l){let n,a,t,r,o,m,i,D,E,e,x,$,ne,J,Ee,oe,se,_e,X,qe="Sales Pipeline Deep-Dive",Me,ge,ut,ce,z,Z,Ae,de,be,Rt="📅",we,fe,He,pe,me,_t,Y,$e,ae,ct,St=Bt(new Date(l[9]+"T00:00:00"))+"",dt,ye,ie,le,xe,Tt="<span>💡</span> Sales Insights",ft,O,F,U,Ue,K,G,ve,T,re,ke,De,Ft='<span class="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Pipeline Win Rate</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#1D5F60]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',Vt,Ie,Re,Nt,w,B="Closed Won vs. Closed Lost count",Be,he,Ce,ee,Pt='<span class="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Lost Opportunity Value</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#264773]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',un,Mt,We,_n,pt,yn="Sum of HubSpot deal amounts marked as 'Closed Lost'",cn,ze,mt,vt,xn='<span class="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Open Deals in Funnel</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#7B8DA6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>',dn,At,Ye,fn,ht,kn="Active prospects in pipeline",pn,Ke,gt,bt,Dn='<span class="text-[9px] font-bold text-gray-400 uppercase tracking-wider">Max Client Concentration</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#7B8DA6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>',mn,Ht,Ge,vn,wt,Cn="Largest client's share of pipeline",Wt,Le,Qe,Je,$t,En="CRM Closed Won/Lost Reason Breakdown",hn,yt,gn,Xe,bn,Ze,et,xt,qn="Open Pipeline Value by Corporate Client",wn,kt,$n,tt,jt,Ne=typeof C<"u"&&C.title&&C.hide_title!==!0&&gs();function Jn(s,c){return typeof C<"u"&&C.title?ws:bs}let Ot=Jn()(l),Pe=typeof C=="object"&&$s(),V=l[0]&&Un(l),M=l[1]&&Bn(l),A=l[2]&&Wn(l),H=l[3]&&zn(l),L=l[4]&&Yn(l),N=l[5]&&Kn(l),P=l[6]&&Gn(l),j=l[7]&&Qn(l);J=new rs({props:{activePage:"sales",buildNavUrl:l[10]}}),ge=new os({props:{title:"Sales Pipeline Deep-Dive",description:"HubSpot deal velocity, stage progression, pipeline aging, and historical win-loss drivers."}}),Z=new us({props:{name:"time_filter",defaultValue:"ytd"}}),me=new Nn({props:{name:"business_unit",title:"Business Unit",data:l[0],valueColumn:"business_unit_id",labelColumn:"business_unit"}}),Y=new Nn({props:{name:"region",title:"Region",data:l[1],valueColumn:"region_id",labelColumn:"region"}});const In=[Ds,ks],nt=[];function Rn(s,c){var ue,te;return(ue=s[2][0])!=null&&ue.win_rate&&((te=s[2][0])==null?void 0:te.win_rate)<.25?0:1}F=Rn(l),U=nt[F]=In[F](l);const Sn=[Es,Cs],st=[];function Tn(s,c){var ue,te;return(ue=s[5][0])!=null&&ue.max_concentration&&((te=s[5][0])==null?void 0:te.max_concentration)>.5?0:1}return K=Tn(l),G=st[K]=Sn[K](l),Re=new It({props:{data:l[2],column:"win_rate",fmt:"pct1"}}),We=new It({props:{data:l[3],column:"lost_value",fmt:"usd"}}),Ye=new It({props:{data:l[4],column:"open_deals_count"}}),Ge=new It({props:{data:l[5],column:"max_concentration",fmt:"pct0"}}),yt=new jn({props:{description:"Compares reasons for deals won or lost to understand competitor performance and pricing issues."}}),Xe=new Pn({props:{data:l[6],x:"reason",y:"total_value",series:"status",swapXY:"true",fillOpacity:"0.9",yFmt:"[>=1000000]$#,##0.0,,\\M;[>=1000]$#,##0,\\K;$#,##0",labels:!0,labelFmt:"[>=1000000]$#,##0,,\\M;[>=1000]$#,##0,\\K;$#,##0",labelColor:"#FFFFFF",labelPosition:"inside",colorPalette:["#1D5F60","#7B8DA6"],seriesOrder:["Closed Won","Closed Lost"],height:175,legend:"true",echartsOptions:{grid:{top:38,bottom:20,left:40,right:40,containLabel:!0},legend:{top:0,itemGap:15},xAxis:{splitNumber:3,axisLabel:{formatter:Rs}}}}}),kt=new jn({props:{description:"Breakdown of open pipeline amounts by customer to identify key account values."}}),tt=new Pn({props:{data:l[7],x:"client_name",y:"pipeline_value",swapXY:"true",fillOpacity:"0.9",yFmt:"[>=1000000]$#,##0.0,,\\M;[>=1000]$#,##0,\\K;$#,##0",labels:!0,labelFmt:"[>=1000000]$#,##0,,\\M;[>=1000]$#,##0,\\K;$#,##0",labelColor:"#383D40",labelPosition:"outside",colorPalette:["#264773"],height:175,echartsOptions:{tooltip:{enterable:!0,extraCssText:"cursor: copy;"},grid:{top:15,bottom:25,left:35,right:45,containLabel:!0},xAxis:{splitNumber:3,axisLabel:{formatter:Ss}},yAxis:{axisLabel:{interval:0,formatter:l[48],rich:{xsmall:{fontSize:7,color:"#4b5563"},small:{fontSize:8.5,color:"#4b5563"},medium:{fontSize:9.5,color:"#4b5563"}}}}}}}),{c(){Ne&&Ne.c(),n=g(),Ot.c(),a=p("meta"),t=p("meta"),Pe&&Pe.c(),r=rn(),o=g(),V&&V.c(),m=g(),M&&M.c(),i=g(),A&&A.c(),D=g(),H&&H.c(),E=g(),L&&L.c(),e=g(),N&&N.c(),x=g(),P&&P.c(),$=g(),j&&j.c(),ne=g(),S(J.$$.fragment),Ee=g(),oe=p("div"),se=p("div"),_e=p("div"),X=p("span"),X.textContent=qe,Me=g(),S(ge.$$.fragment),ut=g(),ce=p("div"),z=p("div"),S(Z.$$.fragment),Ae=g(),de=p("div"),be=p("span"),be.textContent=Rt,we=g(),fe=Ve(l[8]),He=g(),pe=p("div"),S(me.$$.fragment),_t=g(),S(Y.$$.fragment),$e=g(),ae=p("div"),ct=Ve("As of "),dt=Ve(St),ye=g(),ie=p("div"),le=p("div"),xe=p("div"),xe.innerHTML=Tt,ft=g(),O=p("div"),U.c(),Ue=g(),G.c(),ve=g(),T=p("div"),re=p("div"),ke=p("div"),De=p("div"),De.innerHTML=Ft,Vt=g(),Ie=p("h2"),S(Re.$$.fragment),Nt=g(),w=p("div"),w.textContent=B,Be=g(),he=p("div"),Ce=p("div"),ee=p("div"),ee.innerHTML=Pt,un=g(),Mt=p("h2"),S(We.$$.fragment),_n=g(),pt=p("div"),pt.textContent=yn,cn=g(),ze=p("div"),mt=p("div"),vt=p("div"),vt.innerHTML=xn,dn=g(),At=p("h2"),S(Ye.$$.fragment),fn=g(),ht=p("div"),ht.textContent=kn,pn=g(),Ke=p("div"),gt=p("div"),bt=p("div"),bt.innerHTML=Dn,mn=g(),Ht=p("h2"),S(Ge.$$.fragment),vn=g(),wt=p("div"),wt.textContent=Cn,Wt=g(),Le=p("div"),Qe=p("div"),Je=p("div"),$t=p("span"),$t.textContent=En,hn=g(),S(yt.$$.fragment),gn=g(),S(Xe.$$.fragment),bn=g(),Ze=p("div"),et=p("div"),xt=p("span"),xt.textContent=qn,wn=g(),S(kt.$$.fragment),$n=g(),S(tt.$$.fragment),this.h()},l(s){Ne&&Ne.l(s),n=h(s);const c=ts("svelte-2igo1p",je.head);Ot.l(c),a=f(c,"META",{name:!0,content:!0}),t=f(c,"META",{name:!0,content:!0}),Pe&&Pe.l(c),r=rn(),c.forEach(_),o=h(s),V&&V.l(s),m=h(s),M&&M.l(s),i=h(s),A&&A.l(s),D=h(s),H&&H.l(s),E=h(s),L&&L.l(s),e=h(s),N&&N.l(s),x=h(s),P&&P.l(s),$=h(s),j&&j.l(s),ne=h(s),R(J.$$.fragment,s),Ee=h(s),oe=f(s,"DIV",{class:!0});var ue=y(oe);se=f(ue,"DIV",{class:!0});var te=y(se);_e=f(te,"DIV",{class:!0});var at=y(_e);X=f(at,"SPAN",{class:!0,"data-svelte-h":!0}),W(X)!=="svelte-h6zg1c"&&(X.textContent=qe),Me=h(at),R(ge.$$.fragment,at),at.forEach(_),ut=h(te),ce=f(te,"DIV",{class:!0});var it=y(ce);z=f(it,"DIV",{class:!0});var Dt=y(z);R(Z.$$.fragment,Dt),Ae=h(Dt),de=f(Dt,"DIV",{class:!0});var Ct=y(de);be=f(Ct,"SPAN",{class:!0,"data-svelte-h":!0}),W(be)!=="svelte-n1bzfj"&&(be.textContent=Rt),we=h(Ct),fe=Fe(Ct,l[8]),Ct.forEach(_),Dt.forEach(_),He=h(it),pe=f(it,"DIV",{class:!0});var Et=y(pe);R(me.$$.fragment,Et),_t=h(Et),R(Y.$$.fragment,Et),Et.forEach(_),it.forEach(_),$e=h(te),ae=f(te,"DIV",{style:!0,class:!0});var Lt=y(ae);ct=Fe(Lt,"As of "),dt=Fe(Lt,St),Lt.forEach(_),te.forEach(_),ye=h(ue),ie=f(ue,"DIV",{class:!0});var Ut=y(ie);le=f(Ut,"DIV",{class:!0});var qt=y(le);xe=f(qt,"DIV",{class:!0,"data-svelte-h":!0}),W(xe)!=="svelte-1pqv4xl"&&(xe.innerHTML=Tt),ft=h(qt),O=f(qt,"DIV",{class:!0});var zt=y(O);U.l(zt),Ue=h(zt),G.l(zt),zt.forEach(_),qt.forEach(_),Ut.forEach(_),ue.forEach(_),ve=h(s),T=f(s,"DIV",{class:!0});var lt=y(T);re=f(lt,"DIV",{class:!0});var Yt=y(re);ke=f(Yt,"DIV",{});var Kt=y(ke);De=f(Kt,"DIV",{class:!0,"data-svelte-h":!0}),W(De)!=="svelte-u68fg7"&&(De.innerHTML=Ft),Vt=h(Kt),Ie=f(Kt,"H2",{class:!0});var Fn=y(Ie);R(Re.$$.fragment,Fn),Fn.forEach(_),Kt.forEach(_),Nt=h(Yt),w=f(Yt,"DIV",{class:!0,"data-svelte-h":!0}),W(w)!=="svelte-1d405ho"&&(w.textContent=B),Yt.forEach(_),Be=h(lt),he=f(lt,"DIV",{class:!0});var Gt=y(he);Ce=f(Gt,"DIV",{});var Qt=y(Ce);ee=f(Qt,"DIV",{class:!0,"data-svelte-h":!0}),W(ee)!=="svelte-10nsonq"&&(ee.innerHTML=Pt),un=h(Qt),Mt=f(Qt,"H2",{class:!0});var Vn=y(Mt);R(We.$$.fragment,Vn),Vn.forEach(_),Qt.forEach(_),_n=h(Gt),pt=f(Gt,"DIV",{class:!0,"data-svelte-h":!0}),W(pt)!=="svelte-le386w"&&(pt.textContent=yn),Gt.forEach(_),cn=h(lt),ze=f(lt,"DIV",{class:!0});var Jt=y(ze);mt=f(Jt,"DIV",{});var Xt=y(mt);vt=f(Xt,"DIV",{class:!0,"data-svelte-h":!0}),W(vt)!=="svelte-cb2462"&&(vt.innerHTML=xn),dn=h(Xt),At=f(Xt,"H2",{class:!0});var Mn=y(At);R(Ye.$$.fragment,Mn),Mn.forEach(_),Xt.forEach(_),fn=h(Jt),ht=f(Jt,"DIV",{class:!0,"data-svelte-h":!0}),W(ht)!=="svelte-12s1tku"&&(ht.textContent=kn),Jt.forEach(_),pn=h(lt),Ke=f(lt,"DIV",{class:!0});var Zt=y(Ke);gt=f(Zt,"DIV",{});var en=y(gt);bt=f(en,"DIV",{class:!0,"data-svelte-h":!0}),W(bt)!=="svelte-183evvl"&&(bt.innerHTML=Dn),mn=h(en),Ht=f(en,"H2",{class:!0});var An=y(Ht);R(Ge.$$.fragment,An),An.forEach(_),en.forEach(_),vn=h(Zt),wt=f(Zt,"DIV",{class:!0,"data-svelte-h":!0}),W(wt)!=="svelte-dm1p4b"&&(wt.textContent=Cn),Zt.forEach(_),lt.forEach(_),Wt=h(s),Le=f(s,"DIV",{class:!0});var tn=y(Le);Qe=f(tn,"DIV",{class:!0});var nn=y(Qe);Je=f(nn,"DIV",{class:!0});var sn=y(Je);$t=f(sn,"SPAN",{class:!0,"data-svelte-h":!0}),W($t)!=="svelte-dgw2oa"&&($t.textContent=En),hn=h(sn),R(yt.$$.fragment,sn),sn.forEach(_),gn=h(nn),R(Xe.$$.fragment,nn),nn.forEach(_),bn=h(tn),Ze=f(tn,"DIV",{class:!0});var an=y(Ze);et=f(an,"DIV",{class:!0});var ln=y(et);xt=f(ln,"SPAN",{class:!0,"data-svelte-h":!0}),W(xt)!=="svelte-1br9yke"&&(xt.textContent=qn),wn=h(ln),R(kt.$$.fragment,ln),ln.forEach(_),$n=h(an),R(tt.$$.fragment,an),an.forEach(_),tn.forEach(_),this.h()},h(){d(a,"name","twitter:card"),d(a,"content","summary_large_image"),d(t,"name","twitter:site"),d(t,"content","@evidence_dev"),d(X,"class","text-base font-extrabold text-[#0d9488]"),d(_e,"class","flex items-center gap-1.5"),d(be,"class","text-gray-400"),d(de,"class","text-[9px] text-gray-500 font-semibold bg-white shadow-sm border border-gray-200 px-2 py-0.5 rounded flex items-center gap-1.5 w-max"),d(z,"class","flex flex-col gap-1"),d(pe,"class","flex flex-wrap items-center gap-2"),d(ce,"class","flex flex-wrap items-start gap-3"),es(ae,"color","#ffffff"),d(ae,"class","text-[8px] font-semibold bg-white/10 border border-white/20 px-2 py-0.5 rounded self-start"),d(se,"class","flex flex-col gap-2"),d(xe,"class","font-bold uppercase tracking-wider text-gray-500 text-[8px] flex items-center gap-1"),d(O,"class","flex flex-col gap-0.5 text-gray-500 leading-tight"),d(le,"class","bg-white rounded-xl shadow-sm border-t-4 border-[#B45309] px-3.5 py-2 w-full md:w-[320px] min-h-[75px] h-auto flex flex-col justify-between text-[9px]"),d(ie,"class","flex flex-col items-end self-stretch md:self-auto"),d(oe,"class","flex flex-col md:flex-row justify-between items-start gap-4 mb-3.5"),d(De,"class","flex justify-between items-center"),d(Ie,"class","text-xl font-extrabold mt-0.5 text-gray-800"),d(w,"class","text-[9px] text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),d(re,"class","bg-white rounded-xl shadow-sm border-t-4 border-[#1D5F60] py-3 px-3.5 flex flex-col justify-between h-[120px] transition-all hover:scale-[1.01] hover:shadow-md"),d(ee,"class","flex justify-between items-center"),d(Mt,"class","text-xl font-extrabold mt-0.5 text-gray-800"),d(pt,"class","text-[9px] text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),d(he,"class","bg-white rounded-xl shadow-sm border-t-4 border-[#264773] py-3 px-3.5 flex flex-col justify-between h-[120px] transition-all hover:scale-[1.01] hover:shadow-md"),d(vt,"class","flex justify-between items-center"),d(At,"class","text-xl font-extrabold mt-0.5 text-gray-800"),d(ht,"class","text-[9px] text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),d(ze,"class","bg-white rounded-xl shadow-sm border-t-4 border-[#7B8DA6] py-3 px-3.5 flex flex-col justify-between h-[120px] transition-all hover:scale-[1.01] hover:shadow-md"),d(bt,"class","flex justify-between items-center"),d(Ht,"class","text-xl font-extrabold mt-0.5 text-gray-800"),d(wt,"class","text-[9px] text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),d(Ke,"class","bg-white rounded-xl shadow-sm border-t-4 border-[#7B8DA6] py-3 px-3.5 flex flex-col justify-between h-[120px] transition-all hover:scale-[1.01] hover:shadow-md"),d(T,"class","grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3.5 mb-3.5"),d($t,"class","font-bold text-gray-700 text-xs"),d(Je,"class","flex items-center gap-1.5 mb-1"),d(Qe,"class","bg-white p-3.5 rounded-xl shadow-sm min-h-[250px] h-auto flex flex-col justify-between"),d(xt,"class","font-bold text-gray-700 text-xs"),d(et,"class","flex items-center gap-1.5 mb-1"),d(Ze,"class","bg-white p-3.5 rounded-xl shadow-sm min-h-[250px] h-auto flex flex-col justify-between"),d(Le,"class","grid grid-cols-1 md:grid-cols-2 gap-3.5 mb-3.5")},m(s,c){Ne&&Ne.m(s,c),k(s,n,c),Ot.m(je.head,null),u(je.head,a),u(je.head,t),Pe&&Pe.m(je.head,null),u(je.head,r),k(s,o,c),V&&V.m(s,c),k(s,m,c),M&&M.m(s,c),k(s,i,c),A&&A.m(s,c),k(s,D,c),H&&H.m(s,c),k(s,E,c),L&&L.m(s,c),k(s,e,c),N&&N.m(s,c),k(s,x,c),P&&P.m(s,c),k(s,$,c),j&&j.m(s,c),k(s,ne,c),I(J,s,c),k(s,Ee,c),k(s,oe,c),u(oe,se),u(se,_e),u(_e,X),u(_e,Me),I(ge,_e,null),u(se,ut),u(se,ce),u(ce,z),I(Z,z,null),u(z,Ae),u(z,de),u(de,be),u(de,we),u(de,fe),u(ce,He),u(ce,pe),I(me,pe,null),u(pe,_t),I(Y,pe,null),u(se,$e),u(se,ae),u(ae,ct),u(ae,dt),u(oe,ye),u(oe,ie),u(ie,le),u(le,xe),u(le,ft),u(le,O),nt[F].m(O,null),u(O,Ue),st[K].m(O,null),k(s,ve,c),k(s,T,c),u(T,re),u(re,ke),u(ke,De),u(ke,Vt),u(ke,Ie),I(Re,Ie,null),u(re,Nt),u(re,w),u(T,Be),u(T,he),u(he,Ce),u(Ce,ee),u(Ce,un),u(Ce,Mt),I(We,Mt,null),u(he,_n),u(he,pt),u(T,cn),u(T,ze),u(ze,mt),u(mt,vt),u(mt,dn),u(mt,At),I(Ye,At,null),u(ze,fn),u(ze,ht),u(T,pn),u(T,Ke),u(Ke,gt),u(gt,bt),u(gt,mn),u(gt,Ht),I(Ge,Ht,null),u(Ke,vn),u(Ke,wt),k(s,Wt,c),k(s,Le,c),u(Le,Qe),u(Qe,Je),u(Je,$t),u(Je,hn),I(yt,Je,null),u(Qe,gn),I(Xe,Qe,null),u(Le,bn),u(Le,Ze),u(Ze,et),u(et,xt),u(et,wn),I(kt,et,null),u(Ze,$n),I(tt,Ze,null),jt=!0},p(s,c){typeof C<"u"&&C.title&&C.hide_title!==!0&&Ne.p(s,c),Ot.p(s,c),typeof C=="object"&&Pe.p(s,c),s[0]?V?(V.p(s,c),c[0]&1&&v(V,1)):(V=Un(s),V.c(),v(V,1),V.m(m.parentNode,m)):V&&(Te(),b(V,1,1,()=>{V=null}),Se()),s[1]?M?(M.p(s,c),c[0]&2&&v(M,1)):(M=Bn(s),M.c(),v(M,1),M.m(i.parentNode,i)):M&&(Te(),b(M,1,1,()=>{M=null}),Se()),s[2]?A?(A.p(s,c),c[0]&4&&v(A,1)):(A=Wn(s),A.c(),v(A,1),A.m(D.parentNode,D)):A&&(Te(),b(A,1,1,()=>{A=null}),Se()),s[3]?H?(H.p(s,c),c[0]&8&&v(H,1)):(H=zn(s),H.c(),v(H,1),H.m(E.parentNode,E)):H&&(Te(),b(H,1,1,()=>{H=null}),Se()),s[4]?L?(L.p(s,c),c[0]&16&&v(L,1)):(L=Yn(s),L.c(),v(L,1),L.m(e.parentNode,e)):L&&(Te(),b(L,1,1,()=>{L=null}),Se()),s[5]?N?(N.p(s,c),c[0]&32&&v(N,1)):(N=Kn(s),N.c(),v(N,1),N.m(x.parentNode,x)):N&&(Te(),b(N,1,1,()=>{N=null}),Se()),s[6]?P?(P.p(s,c),c[0]&64&&v(P,1)):(P=Gn(s),P.c(),v(P,1),P.m($.parentNode,$)):P&&(Te(),b(P,1,1,()=>{P=null}),Se()),s[7]?j?(j.p(s,c),c[0]&128&&v(j,1)):(j=Qn(s),j.c(),v(j,1),j.m(ne.parentNode,ne)):j&&(Te(),b(j,1,1,()=>{j=null}),Se()),(!jt||c[0]&256)&&Zn(fe,s[8]);const ue={};c[0]&1&&(ue.data=s[0]),me.$set(ue);const te={};c[0]&2&&(te.data=s[1]),Y.$set(te);let at=F;F=Rn(s),F===at?nt[F].p(s,c):(Te(),b(nt[at],1,1,()=>{nt[at]=null}),Se(),U=nt[F],U?U.p(s,c):(U=nt[F]=In[F](s),U.c()),v(U,1),U.m(O,Ue));let it=K;K=Tn(s),K===it?st[K].p(s,c):(Te(),b(st[it],1,1,()=>{st[it]=null}),Se(),G=st[K],G?G.p(s,c):(G=st[K]=Sn[K](s),G.c()),v(G,1),G.m(O,null));const Dt={};c[0]&4&&(Dt.data=s[2]),Re.$set(Dt);const Ct={};c[0]&8&&(Ct.data=s[3]),We.$set(Ct);const Et={};c[0]&16&&(Et.data=s[4]),Ye.$set(Et);const Lt={};c[0]&32&&(Lt.data=s[5]),Ge.$set(Lt);const Ut={};c[0]&64&&(Ut.data=s[6]),Xe.$set(Ut);const qt={};c[0]&128&&(qt.data=s[7]),tt.$set(qt)},i(s){jt||(v(V),v(M),v(A),v(H),v(L),v(N),v(P),v(j),v(J.$$.fragment,s),v(ge.$$.fragment,s),v(Z.$$.fragment,s),v(me.$$.fragment,s),v(Y.$$.fragment,s),v(U),v(G),v(Re.$$.fragment,s),v(We.$$.fragment,s),v(Ye.$$.fragment,s),v(Ge.$$.fragment,s),v(yt.$$.fragment,s),v(Xe.$$.fragment,s),v(kt.$$.fragment,s),v(tt.$$.fragment,s),jt=!0)},o(s){b(V),b(M),b(A),b(H),b(L),b(N),b(P),b(j),b(J.$$.fragment,s),b(ge.$$.fragment,s),b(Z.$$.fragment,s),b(me.$$.fragment,s),b(Y.$$.fragment,s),b(U),b(G),b(Re.$$.fragment,s),b(We.$$.fragment,s),b(Ye.$$.fragment,s),b(Ge.$$.fragment,s),b(yt.$$.fragment,s),b(Xe.$$.fragment,s),b(kt.$$.fragment,s),b(tt.$$.fragment,s),jt=!1},d(s){s&&(_(n),_(o),_(m),_(i),_(D),_(E),_(e),_(x),_($),_(ne),_(Ee),_(oe),_(ve),_(T),_(Wt),_(Le)),Ne&&Ne.d(s),Ot.d(s),_(a),_(t),Pe&&Pe.d(s),_(r),V&&V.d(s),M&&M.d(s),A&&A.d(s),H&&H.d(s),L&&L.d(s),N&&N.d(s),P&&P.d(s),j&&j.d(s),q(J,s),q(ge),q(Z),q(me),q(Y),nt[F].d(),st[K].d(),q(Re),q(We),q(Ye),q(Ge),q(yt),q(Xe),q(kt),q(tt)}}}const C={title:"Sales & Win-Loss Analysis"};function Bt(l){const n=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return`${l.getDate()} ${n[l.getMonth()]} ${l.getFullYear()}`}function Is(l,n){const a=new Date(n+"T00:00:00"),t=Bt(a);if(l==="mtd"){const r=new Date(a.getFullYear(),a.getMonth(),1);return`${Bt(r)} - ${t}`}if(l==="qtd"){const r=Math.floor(a.getMonth()/3)*3,o=new Date(a.getFullYear(),r,1);return`${Bt(o)} - ${t}`}if(l==="ytd"){const r=new Date(a.getFullYear(),0,1);return`${Bt(r)} - ${t}`}return`All Time - ${t}`}const Rs=l=>l>=1e6?"$"+l/1e6+"M":l>=1e3?"$"+l/1e3+"K":"$"+l,Ss=l=>l>=1e6?"$"+l/1e6+"M":l>=1e3?"$"+l/1e3+"K":"$"+l;function Ts(l,n,a){let t,r,o;Hn(l,vs,w=>a(47,r=w)),Hn(l,On,w=>a(53,o=w));let{data:m}=n,{data:i={},customFormattingSettings:D,__db:E,inputs:e}=m;ns(On,o="b6c1e1557fc0a9a1e3a0b220257fd6d9",o);let x=ds(cs(e));ss(x.subscribe(w=>a(13,e=w))),as(ms,{getCustomFormats:()=>D.customFormats||[]});const $=(w,B)=>hs(E.query,w,{query_name:B});fs($),r.params,Ln(()=>!0);let ne={initialData:void 0,initialError:void 0},J=Q`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
order by cast(business_unit_id as int)`,Ee=`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
order by cast(business_unit_id as int)`;i.bu_list_data&&(i.bu_list_data instanceof Error?ne.initialError=i.bu_list_data:ne.initialData=i.bu_list_data,i.bu_list_columns&&(ne.knownColumns=i.bu_list_columns));let oe,se=!1;const _e=rt.createReactive({callback:w=>{a(0,oe=w)},execFn:$},{id:"bu_list",...ne});_e(Ee,{noResolve:J,...ne}),globalThis[Symbol.for("bu_list")]={get value(){return oe}};let X={initialData:void 0,initialError:void 0},qe=Q`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
order by cast(region_id as int)`,Me=`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
order by cast(region_id as int)`;i.region_list_data&&(i.region_list_data instanceof Error?X.initialError=i.region_list_data:X.initialData=i.region_list_data,i.region_list_columns&&(X.knownColumns=i.region_list_columns));let ge,ut=!1;const ce=rt.createReactive({callback:w=>{a(1,ge=w)},execFn:$},{id:"region_list",...X});ce(Me,{noResolve:qe,...X}),globalThis[Symbol.for("region_list")]={get value(){return ge}};let z={initialData:void 0,initialError:void 0},Z=Q`select
    coalesce(sum(case when deal_stage = 'closedwon' then 1 else 0 end) * 1.0 / nullif(count(case when deal_stage in ('closedwon', 'closedlost') then 1 end), 0), 0) as win_rate
from analytics.fct_pipeline
where notes_last_updated_at >= case
    when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and notes_last_updated_at <= current_date
and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`,Ae=`select
    coalesce(sum(case when deal_stage = 'closedwon' then 1 else 0 end) * 1.0 / nullif(count(case when deal_stage in ('closedwon', 'closedlost') then 1 end), 0), 0) as win_rate
from analytics.fct_pipeline
where notes_last_updated_at >= case
    when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and notes_last_updated_at <= current_date
and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`;i.kpi_win_rate_data&&(i.kpi_win_rate_data instanceof Error?z.initialError=i.kpi_win_rate_data:z.initialData=i.kpi_win_rate_data,i.kpi_win_rate_columns&&(z.knownColumns=i.kpi_win_rate_columns));let de,be=!1;const Rt=rt.createReactive({callback:w=>{a(2,de=w)},execFn:$},{id:"kpi_win_rate",...z});Rt(Ae,{noResolve:Z,...z}),globalThis[Symbol.for("kpi_win_rate")]={get value(){return de}};let we={initialData:void 0,initialError:void 0},fe=Q`select
    coalesce(sum(amount), 0) as lost_value
from analytics.fct_pipeline
where deal_stage = 'closedlost'
  and notes_last_updated_at >= case
      when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
      when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
      when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
      else '1970-01-01'::date
  end
  and notes_last_updated_at <= current_date
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`,He=`select
    coalesce(sum(amount), 0) as lost_value
from analytics.fct_pipeline
where deal_stage = 'closedlost'
  and notes_last_updated_at >= case
      when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
      when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
      when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
      else '1970-01-01'::date
  end
  and notes_last_updated_at <= current_date
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`;i.kpi_lost_value_data&&(i.kpi_lost_value_data instanceof Error?we.initialError=i.kpi_lost_value_data:we.initialData=i.kpi_lost_value_data,i.kpi_lost_value_columns&&(we.knownColumns=i.kpi_lost_value_columns));let pe,me=!1;const _t=rt.createReactive({callback:w=>{a(3,pe=w)},execFn:$},{id:"kpi_lost_value",...we});_t(He,{noResolve:fe,...we}),globalThis[Symbol.for("kpi_lost_value")]={get value(){return pe}};let Y={initialData:void 0,initialError:void 0},$e=Q`select
    count(distinct deal_id) as open_deals_count
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`,ae=`select
    count(distinct deal_id) as open_deals_count
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`;i.kpi_open_deals_data&&(i.kpi_open_deals_data instanceof Error?Y.initialError=i.kpi_open_deals_data:Y.initialData=i.kpi_open_deals_data,i.kpi_open_deals_columns&&(Y.knownColumns=i.kpi_open_deals_columns));let ct,St=!1;const dt=rt.createReactive({callback:w=>{a(4,ct=w)},execFn:$},{id:"kpi_open_deals",...Y});dt(ae,{noResolve:$e,...Y}),globalThis[Symbol.for("kpi_open_deals")]={get value(){return ct}};let ye={initialData:void 0,initialError:void 0},ie=Q`with client_shares as (
    select
        client_name,
        sum(amount) as client_amount,
        sum(amount) * 1.0 / (select nullif(sum(amount), 0) from analytics.fct_pipeline where deal_stage not in ('closedwon', 'closedlost')) as share
    from analytics.fct_pipeline
    where deal_stage not in ('closedwon', 'closedlost')
      and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
      and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
    group by client_name
)
select coalesce(max(share), 0) as max_concentration
from client_shares`,le=`with client_shares as (
    select
        client_name,
        sum(amount) as client_amount,
        sum(amount) * 1.0 / (select nullif(sum(amount), 0) from analytics.fct_pipeline where deal_stage not in ('closedwon', 'closedlost')) as share
    from analytics.fct_pipeline
    where deal_stage not in ('closedwon', 'closedlost')
      and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
      and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
    group by client_name
)
select coalesce(max(share), 0) as max_concentration
from client_shares`;i.kpi_top_client_concentration_data&&(i.kpi_top_client_concentration_data instanceof Error?ye.initialError=i.kpi_top_client_concentration_data:ye.initialData=i.kpi_top_client_concentration_data,i.kpi_top_client_concentration_columns&&(ye.knownColumns=i.kpi_top_client_concentration_columns));let xe,Tt=!1;const ft=rt.createReactive({callback:w=>{a(5,xe=w)},execFn:$},{id:"kpi_top_client_concentration",...ye});ft(le,{noResolve:ie,...ye}),globalThis[Symbol.for("kpi_top_client_concentration")]={get value(){return xe}};let O={initialData:void 0,initialError:void 0},F=Q`with reason_ranks as (
    select
        coalesce(closed_won_reason, 'Reason Undefined') as reason,
        case when deal_stage = 'closedwon' then 'Closed Won' else 'Closed Lost' end as status,
        sum(amount) as total_value,
        row_number() over (order by sum(amount) desc) as rn
    from analytics.fct_pipeline
    where deal_stage in ('closedwon', 'closedlost')
      and closed_won_reason is not null
      and notes_last_updated_at >= case
          when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
          when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
          when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
          else '1970-01-01'::date
      end
      and notes_last_updated_at <= current_date
      and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
      and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
    group by all
)
select
    case when rn <= 5 then reason else 'Other Reasons' end as reason,
    status,
    sum(total_value) as total_value
from reason_ranks
group by 1, 2
order by total_value desc`,U=`with reason_ranks as (
    select
        coalesce(closed_won_reason, 'Reason Undefined') as reason,
        case when deal_stage = 'closedwon' then 'Closed Won' else 'Closed Lost' end as status,
        sum(amount) as total_value,
        row_number() over (order by sum(amount) desc) as rn
    from analytics.fct_pipeline
    where deal_stage in ('closedwon', 'closedlost')
      and closed_won_reason is not null
      and notes_last_updated_at >= case
          when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
          when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
          when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
          else '1970-01-01'::date
      end
      and notes_last_updated_at <= current_date
      and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
      and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
    group by all
)
select
    case when rn <= 5 then reason else 'Other Reasons' end as reason,
    status,
    sum(total_value) as total_value
from reason_ranks
group by 1, 2
order by total_value desc`;i.win_loss_reasons_data&&(i.win_loss_reasons_data instanceof Error?O.initialError=i.win_loss_reasons_data:O.initialData=i.win_loss_reasons_data,i.win_loss_reasons_columns&&(O.knownColumns=i.win_loss_reasons_columns));let Ue,K=!1;const G=rt.createReactive({callback:w=>{a(6,Ue=w)},execFn:$},{id:"win_loss_reasons",...O});G(U,{noResolve:F,...O}),globalThis[Symbol.for("win_loss_reasons")]={get value(){return Ue}};let ve={initialData:void 0,initialError:void 0},T=Q`select
    client_name,
    sum(amount) as pipeline_value
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
group by 1
order by pipeline_value desc`,re=`select
    client_name,
    sum(amount) as pipeline_value
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
group by 1
order by pipeline_value desc`;i.client_pipeline_share_data&&(i.client_pipeline_share_data instanceof Error?ve.initialError=i.client_pipeline_share_data:ve.initialData=i.client_pipeline_share_data,i.client_pipeline_share_columns&&(ve.knownColumns=i.client_pipeline_share_columns));let ke,De=!1;const Ft=rt.createReactive({callback:w=>{a(7,ke=w)},execFn:$},{id:"client_pipeline_share",...ve});Ft(re,{noResolve:T,...ve}),globalThis[Symbol.for("client_pipeline_share")]={get value(){return ke}};const Vt=new Date().toISOString().slice(0,10);let Ie="ytd";function Re(w){const B=w.endsWith("/")?w:w+"/",he=new URLSearchParams(window.location.search).toString().replace(/%2C/g,","),Ce=he?`?${he}`:"";return(typeof on=="function"?on(B):B)+Ce}Ln(()=>{localStorage.setItem("evidence-theme","light"),document.documentElement.setAttribute("data-theme","light"),document.addEventListener("click",w=>{const B=w.target.closest("canvas");if(!B)return;const Be=B.closest("div");if(!Be)return;const Ce=(Be.parentElement||Be).querySelectorAll('div[style*="position"][style*="pointer-events"]');for(const ee of Ce){const Pt=(ee.innerText||ee.textContent||"").trim();if(Pt&&ee.offsetWidth>0){navigator.clipboard.writeText(Pt).then(()=>{ee.style.transition="opacity 0.15s",ee.style.opacity="0.4",setTimeout(()=>{ee.style.opacity="1"},350)});break}}})});const Nt=w=>{const B=String(w||"");return B.length>28?"{xsmall|"+B+"}":B.length>20?"{small|"+B+"}":B.length>14?"{medium|"+B+"}":B};return l.$$set=w=>{"data"in w&&a(11,m=w.data)},l.$$.update=()=>{l.$$.dirty[0]&2048&&a(12,{data:i={},customFormattingSettings:D,__db:E}=m,i),l.$$.dirty[0]&4096&&ps.set(Object.keys(i).length>0),l.$$.dirty[1]&65536&&r.params,l.$$.dirty[0]&8192&&a(15,J=Q`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
order by cast(business_unit_id as int)`),l.$$.dirty[0]&8192&&a(16,Ee=`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
order by cast(business_unit_id as int)`),l.$$.dirty[0]&245760&&(J||!se?J||(_e(Ee,{noResolve:J,...ne}),a(17,se=!0)):_e(Ee,{noResolve:J})),l.$$.dirty[0]&8192&&a(19,qe=Q`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
order by cast(region_id as int)`),l.$$.dirty[0]&8192&&a(20,Me=`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
order by cast(region_id as int)`),l.$$.dirty[0]&3932160&&(qe||!ut?qe||(ce(Me,{noResolve:qe,...X}),a(21,ut=!0)):ce(Me,{noResolve:qe})),l.$$.dirty[0]&8192&&a(23,Z=Q`select
    coalesce(sum(case when deal_stage = 'closedwon' then 1 else 0 end) * 1.0 / nullif(count(case when deal_stage in ('closedwon', 'closedlost') then 1 end), 0), 0) as win_rate
from analytics.fct_pipeline
where notes_last_updated_at >= case
    when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and notes_last_updated_at <= current_date
and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`),l.$$.dirty[0]&8192&&a(24,Ae=`select
    coalesce(sum(case when deal_stage = 'closedwon' then 1 else 0 end) * 1.0 / nullif(count(case when deal_stage in ('closedwon', 'closedlost') then 1 end), 0), 0) as win_rate
from analytics.fct_pipeline
where notes_last_updated_at >= case
    when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and notes_last_updated_at <= current_date
and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`),l.$$.dirty[0]&62914560&&(Z||!be?Z||(Rt(Ae,{noResolve:Z,...z}),a(25,be=!0)):Rt(Ae,{noResolve:Z})),l.$$.dirty[0]&8192&&a(27,fe=Q`select
    coalesce(sum(amount), 0) as lost_value
from analytics.fct_pipeline
where deal_stage = 'closedlost'
  and notes_last_updated_at >= case
      when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
      when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
      when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
      else '1970-01-01'::date
  end
  and notes_last_updated_at <= current_date
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`),l.$$.dirty[0]&8192&&a(28,He=`select
    coalesce(sum(amount), 0) as lost_value
from analytics.fct_pipeline
where deal_stage = 'closedlost'
  and notes_last_updated_at >= case
      when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
      when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
      when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
      else '1970-01-01'::date
  end
  and notes_last_updated_at <= current_date
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`),l.$$.dirty[0]&1006632960&&(fe||!me?fe||(_t(He,{noResolve:fe,...we}),a(29,me=!0)):_t(He,{noResolve:fe})),l.$$.dirty[0]&8192&&a(31,$e=Q`select
    count(distinct deal_id) as open_deals_count
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`),l.$$.dirty[0]&8192&&a(32,ae=`select
    count(distinct deal_id) as open_deals_count
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`),l.$$.dirty[0]&1073741824|l.$$.dirty[1]&7&&($e||!St?$e||(dt(ae,{noResolve:$e,...Y}),a(33,St=!0)):dt(ae,{noResolve:$e})),l.$$.dirty[0]&8192&&a(35,ie=Q`with client_shares as (
    select
        client_name,
        sum(amount) as client_amount,
        sum(amount) * 1.0 / (select nullif(sum(amount), 0) from analytics.fct_pipeline where deal_stage not in ('closedwon', 'closedlost')) as share
    from analytics.fct_pipeline
    where deal_stage not in ('closedwon', 'closedlost')
      and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
      and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
    group by client_name
)
select coalesce(max(share), 0) as max_concentration
from client_shares`),l.$$.dirty[0]&8192&&a(36,le=`with client_shares as (
    select
        client_name,
        sum(amount) as client_amount,
        sum(amount) * 1.0 / (select nullif(sum(amount), 0) from analytics.fct_pipeline where deal_stage not in ('closedwon', 'closedlost')) as share
    from analytics.fct_pipeline
    where deal_stage not in ('closedwon', 'closedlost')
      and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
      and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
    group by client_name
)
select coalesce(max(share), 0) as max_concentration
from client_shares`),l.$$.dirty[1]&120&&(ie||!Tt?ie||(ft(le,{noResolve:ie,...ye}),a(37,Tt=!0)):ft(le,{noResolve:ie})),l.$$.dirty[0]&8192&&a(39,F=Q`with reason_ranks as (
    select
        coalesce(closed_won_reason, 'Reason Undefined') as reason,
        case when deal_stage = 'closedwon' then 'Closed Won' else 'Closed Lost' end as status,
        sum(amount) as total_value,
        row_number() over (order by sum(amount) desc) as rn
    from analytics.fct_pipeline
    where deal_stage in ('closedwon', 'closedlost')
      and closed_won_reason is not null
      and notes_last_updated_at >= case
          when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
          when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
          when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
          else '1970-01-01'::date
      end
      and notes_last_updated_at <= current_date
      and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
      and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
    group by all
)
select
    case when rn <= 5 then reason else 'Other Reasons' end as reason,
    status,
    sum(total_value) as total_value
from reason_ranks
group by 1, 2
order by total_value desc`),l.$$.dirty[0]&8192&&a(40,U=`with reason_ranks as (
    select
        coalesce(closed_won_reason, 'Reason Undefined') as reason,
        case when deal_stage = 'closedwon' then 'Closed Won' else 'Closed Lost' end as status,
        sum(amount) as total_value,
        row_number() over (order by sum(amount) desc) as rn
    from analytics.fct_pipeline
    where deal_stage in ('closedwon', 'closedlost')
      and closed_won_reason is not null
      and notes_last_updated_at >= case
          when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
          when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
          when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
          else '1970-01-01'::date
      end
      and notes_last_updated_at <= current_date
      and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
      and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
    group by all
)
select
    case when rn <= 5 then reason else 'Other Reasons' end as reason,
    status,
    sum(total_value) as total_value
from reason_ranks
group by 1, 2
order by total_value desc`),l.$$.dirty[1]&1920&&(F||!K?F||(G(U,{noResolve:F,...O}),a(41,K=!0)):G(U,{noResolve:F})),l.$$.dirty[0]&8192&&a(43,T=Q`select
    client_name,
    sum(amount) as pipeline_value
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
group by 1
order by pipeline_value desc`),l.$$.dirty[0]&8192&&a(44,re=`select
    client_name,
    sum(amount) as pipeline_value
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
group by 1
order by pipeline_value desc`),l.$$.dirty[1]&30720&&(T||!De?T||(Ft(re,{noResolve:T,...ve}),a(45,De=!0)):Ft(re,{noResolve:T})),l.$$.dirty[0]&8192&&a(46,Ie=(e==null?void 0:e.time_filter)||"ytd"),l.$$.dirty[1]&32768&&a(8,t=Is(Ie,Vt))},[oe,ge,de,pe,ct,xe,Ue,ke,t,Vt,Re,m,i,e,ne,J,Ee,se,X,qe,Me,ut,z,Z,Ae,be,we,fe,He,me,Y,$e,ae,St,ye,ie,le,Tt,O,F,U,K,ve,T,re,De,Ie,r,Nt]}class Us extends is{constructor(n){super(),ls(this,n,Ts,qs,Xn,{data:11},null,[-1,-1,-1])}}export{Us as component};
