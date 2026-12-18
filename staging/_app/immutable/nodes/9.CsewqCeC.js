import{s as fn,d as c,i as D,a as u,b as m,J as pn,c as g,h as vn,e as p,f as Ht,r as C,g as re,j as w,k as v,l as Gt,m as hn,o as gn,p as wn,q as Qt,n as _t,D as bn,t as cn,u as dn}from"../chunks/scheduler.BlCjN36a.js";import{S as $n,i as yn,d as R,t as b,a as f,e as He,m as E,c as I,b as S,g as Le}from"../chunks/index.DLOE90la.js";import{D as kn,V as Vt,a as xn,g as Dn,Q as Pe,b as qn,G as Cn,c as Jt}from"../chunks/DemoDisclaimer.B5UXfaQh.js";import{e as Xt}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.UgnK3Eiu.js";import{w as Rn}from"../chunks/entry.BKIkTLx3.js";import{e as En,s as In,Q as je,p as Sn,a as Lt,r as Zt,C as Fn}from"../chunks/inferColumnTypes.DYTv5Zjw.js";import{h as W}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as Tn}from"../chunks/stores.ClIViY-V.js";import{B as en}from"../chunks/BarChart.DpNWP_hC.js";import{p as Mn}from"../chunks/profile.BW8tN6E9.js";const{document:Ne}=Dn;function Vn(i){let n,s=k.title+"",t;return{c(){n=v("h1"),t=dn(s),this.h()},l(r){n=p(r,"H1",{class:!0});var o=C(n);t=cn(o,s),o.forEach(c),this.h()},h(){m(n,"class","title")},m(r,o){D(r,n,o),u(n,t)},p:_t,d(r){r&&c(n)}}}function An(i){return{c(){this.h()},l(n){this.h()},h(){Ne.title="Evidence"},m:_t,p:_t,d:_t}}function Hn(i){let n,s,t,r,o;return Ne.title=n=k.title,{c(){s=w(),t=v("meta"),r=w(),o=v("meta"),this.h()},l(d){s=g(d),t=p(d,"META",{property:!0,content:!0}),r=g(d),o=p(d,"META",{name:!0,content:!0}),this.h()},h(){var d,l;m(t,"property","og:title"),m(t,"content",((d=k.og)==null?void 0:d.title)??k.title),m(o,"name","twitter:title"),m(o,"content",((l=k.og)==null?void 0:l.title)??k.title)},m(d,l){D(d,s,l),D(d,t,l),D(d,r,l),D(d,o,l)},p(d,l){l&0&&n!==(n=k.title)&&(Ne.title=n)},d(d){d&&(c(s),c(t),c(r),c(o))}}}function Ln(i){var o,d;let n,s,t=(k.description||((o=k.og)==null?void 0:o.description))&&jn(),r=((d=k.og)==null?void 0:d.image)&&Nn();return{c(){t&&t.c(),n=w(),r&&r.c(),s=Ht()},l(l){t&&t.l(l),n=g(l),r&&r.l(l),s=Ht()},m(l,$){t&&t.m(l,$),D(l,n,$),r&&r.m(l,$),D(l,s,$)},p(l,$){var Y,e;(k.description||(Y=k.og)!=null&&Y.description)&&t.p(l,$),(e=k.og)!=null&&e.image&&r.p(l,$)},d(l){l&&(c(n),c(s)),t&&t.d(l),r&&r.d(l)}}}function jn(i){let n,s,t,r,o;return{c(){n=v("meta"),s=w(),t=v("meta"),r=w(),o=v("meta"),this.h()},l(d){n=p(d,"META",{name:!0,content:!0}),s=g(d),t=p(d,"META",{property:!0,content:!0}),r=g(d),o=p(d,"META",{name:!0,content:!0}),this.h()},h(){var d,l,$;m(n,"name","description"),m(n,"content",k.description??((d=k.og)==null?void 0:d.description)),m(t,"property","og:description"),m(t,"content",((l=k.og)==null?void 0:l.description)??k.description),m(o,"name","twitter:description"),m(o,"content",(($=k.og)==null?void 0:$.description)??k.description)},m(d,l){D(d,n,l),D(d,s,l),D(d,t,l),D(d,r,l),D(d,o,l)},p:_t,d(d){d&&(c(n),c(s),c(t),c(r),c(o))}}}function Nn(i){let n,s,t;return{c(){n=v("meta"),s=w(),t=v("meta"),this.h()},l(r){n=p(r,"META",{property:!0,content:!0}),s=g(r),t=p(r,"META",{name:!0,content:!0}),this.h()},h(){var r,o;m(n,"property","og:image"),m(n,"content",Lt((r=k.og)==null?void 0:r.image)),m(t,"name","twitter:image"),m(t,"content",Lt((o=k.og)==null?void 0:o.image))},m(r,o){D(r,n,o),D(r,s,o),D(r,t,o)},p:_t,d(r){r&&(c(n),c(s),c(t))}}}function tn(i){let n,s;return n=new Pe({props:{queryID:"bu_list",queryResult:i[0]}}),{c(){S(n.$$.fragment)},l(t){I(n.$$.fragment,t)},m(t,r){E(n,t,r),s=!0},p(t,r){const o={};r[0]&1&&(o.queryResult=t[0]),n.$set(o)},i(t){s||(f(n.$$.fragment,t),s=!0)},o(t){b(n.$$.fragment,t),s=!1},d(t){R(n,t)}}}function nn(i){let n,s;return n=new Pe({props:{queryID:"region_list",queryResult:i[1]}}),{c(){S(n.$$.fragment)},l(t){I(n.$$.fragment,t)},m(t,r){E(n,t,r),s=!0},p(t,r){const o={};r[0]&2&&(o.queryResult=t[1]),n.$set(o)},i(t){s||(f(n.$$.fragment,t),s=!0)},o(t){b(n.$$.fragment,t),s=!1},d(t){R(n,t)}}}function sn(i){let n,s;return n=new Pe({props:{queryID:"kpi_win_rate",queryResult:i[2]}}),{c(){S(n.$$.fragment)},l(t){I(n.$$.fragment,t)},m(t,r){E(n,t,r),s=!0},p(t,r){const o={};r[0]&4&&(o.queryResult=t[2]),n.$set(o)},i(t){s||(f(n.$$.fragment,t),s=!0)},o(t){b(n.$$.fragment,t),s=!1},d(t){R(n,t)}}}function an(i){let n,s;return n=new Pe({props:{queryID:"kpi_lost_value",queryResult:i[3]}}),{c(){S(n.$$.fragment)},l(t){I(n.$$.fragment,t)},m(t,r){E(n,t,r),s=!0},p(t,r){const o={};r[0]&8&&(o.queryResult=t[3]),n.$set(o)},i(t){s||(f(n.$$.fragment,t),s=!0)},o(t){b(n.$$.fragment,t),s=!1},d(t){R(n,t)}}}function ln(i){let n,s;return n=new Pe({props:{queryID:"kpi_open_deals",queryResult:i[4]}}),{c(){S(n.$$.fragment)},l(t){I(n.$$.fragment,t)},m(t,r){E(n,t,r),s=!0},p(t,r){const o={};r[0]&16&&(o.queryResult=t[4]),n.$set(o)},i(t){s||(f(n.$$.fragment,t),s=!0)},o(t){b(n.$$.fragment,t),s=!1},d(t){R(n,t)}}}function rn(i){let n,s;return n=new Pe({props:{queryID:"kpi_top_client_concentration",queryResult:i[5]}}),{c(){S(n.$$.fragment)},l(t){I(n.$$.fragment,t)},m(t,r){E(n,t,r),s=!0},p(t,r){const o={};r[0]&32&&(o.queryResult=t[5]),n.$set(o)},i(t){s||(f(n.$$.fragment,t),s=!0)},o(t){b(n.$$.fragment,t),s=!1},d(t){R(n,t)}}}function on(i){let n,s;return n=new Pe({props:{queryID:"win_loss_reasons",queryResult:i[6]}}),{c(){S(n.$$.fragment)},l(t){I(n.$$.fragment,t)},m(t,r){E(n,t,r),s=!0},p(t,r){const o={};r[0]&64&&(o.queryResult=t[6]),n.$set(o)},i(t){s||(f(n.$$.fragment,t),s=!0)},o(t){b(n.$$.fragment,t),s=!1},d(t){R(n,t)}}}function un(i){let n,s;return n=new Pe({props:{queryID:"client_pipeline_share",queryResult:i[7]}}),{c(){S(n.$$.fragment)},l(t){I(n.$$.fragment,t)},m(t,r){E(n,t,r),s=!0},p(t,r){const o={};r[0]&128&&(o.queryResult=t[7]),n.$set(o)},i(t){s||(f(n.$$.fragment,t),s=!0)},o(t){b(n.$$.fragment,t),s=!1},d(t){R(n,t)}}}function _n(i){let n,s;return n=new Pe({props:{queryID:"cockpit_summary",queryResult:i[8]}}),{c(){S(n.$$.fragment)},l(t){I(n.$$.fragment,t)},m(t,r){E(n,t,r),s=!0},p(t,r){const o={};r[0]&256&&(o.queryResult=t[8]),n.$set(o)},i(t){s||(f(n.$$.fragment,t),s=!0)},o(t){b(n.$$.fragment,t),s=!1},d(t){R(n,t)}}}function Pn(i){let n,s,t="Sales Pipeline Deep-Dive",r,o,d;return o=new qn({props:{title:"Sales Pipeline Deep-Dive",description:"HubSpot deal velocity, stage progression, pipeline aging, and historical win-loss drivers."}}),{c(){n=v("div"),s=v("span"),s.textContent=t,r=w(),S(o.$$.fragment),this.h()},l(l){n=p(l,"DIV",{class:!0});var $=C(n);s=p($,"SPAN",{class:!0,"data-svelte-h":!0}),re(s)!=="svelte-1r3nuqf"&&(s.textContent=t),r=g($),I(o.$$.fragment,$),$.forEach(c),this.h()},h(){m(s,"class","text-xs font-medium text-slate-300"),m(n,"class","flex items-center gap-1.5")},m(l,$){D(l,n,$),u(n,s),u(n,r),E(o,n,null),d=!0},p:_t,i(l){d||(f(o.$$.fragment,l),d=!0)},o(l){b(o.$$.fragment,l),d=!1},d(l){l&&c(n),R(o)}}}function On(i){let n,s,t,r,o,d="📅",l,$,Y,e,de,q,F;return s=new Cn({props:{name:"time_filter",defaultValue:"ytd"}}),e=new Jt({props:{name:"business_unit",title:"Business Unit",data:i[0],valueColumn:"business_unit_id",labelColumn:"business_unit"}}),q=new Jt({props:{name:"region",title:"Region",data:i[1],valueColumn:"region_id",labelColumn:"region"}}),{c(){n=v("div"),S(s.$$.fragment),t=w(),r=v("div"),o=v("span"),o.textContent=d,l=w(),$=dn(i[9]),Y=w(),S(e.$$.fragment),de=w(),S(q.$$.fragment),this.h()},l(y){n=p(y,"DIV",{slot:!0,class:!0});var x=C(n);I(s.$$.fragment,x),t=g(x),r=p(x,"DIV",{class:!0});var T=C(r);o=p(T,"SPAN",{class:!0,"data-svelte-h":!0}),re(o)!=="svelte-bg6dkh"&&(o.textContent=d),l=g(T),$=cn(T,i[9]),T.forEach(c),Y=g(x),I(e.$$.fragment,x),de=g(x),I(q.$$.fragment,x),x.forEach(c),this.h()},h(){m(o,"class","text-slate-400"),m(r,"class","text-[10px] text-slate-200 font-semibold bg-slate-800/80 border border-slate-700/70 px-2.5 py-1 rounded-md flex items-center gap-1.5 whitespace-nowrap"),m(n,"slot","filters"),m(n,"class","flex flex-wrap items-center gap-2")},m(y,x){D(y,n,x),E(s,n,null),u(n,t),u(n,r),u(r,o),u(r,l),u(r,$),u(n,Y),E(e,n,null),u(n,de),E(q,n,null),F=!0},p(y,x){(!F||x[0]&512)&&bn($,y[9]);const T={};x[0]&1&&(T.data=y[0]),e.$set(T);const Ie={};x[0]&2&&(Ie.data=y[1]),q.$set(Ie)},i(y){F||(f(s.$$.fragment,y),f(e.$$.fragment,y),f(q.$$.fragment,y),F=!0)},o(y){b(s.$$.fragment,y),b(e.$$.fragment,y),b(q.$$.fragment,y),F=!1},d(y){y&&c(n),R(s),R(e),R(q)}}}function Un(i){let n,s,t,r,o,d,l,$,Y,e,de,q,F,y,x,T,Ie,oe,z,M,se,we,be,ct='<span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Pipeline Win Rate</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#1D5F60]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',$e,ae,ie,ze,ye,dt="Closed Won vs. Closed Lost count",ke,K,ue,xe,mt='<span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Lost Opportunity Value</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#264773]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15 12H9m12 0a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',Ke,le,G,Me,De,ft="Sum of HubSpot deal amounts marked as 'Closed Lost'",Ge,Q,Z,_e,pt='<span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Open Deals in Funnel</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#7B8DA6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path></svg>',Qe,Se,J,qe,ce,vt="Active prospects in pipeline",Je,me,ee,te,Oe='<span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Max Client Concentration</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#7B8DA6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>',Xe,Fe,fe,Ce,ne,Ue="Largest client's share of pipeline",Ze,pe,ve,he,Re,Dt="CRM Closed Won/Lost Reason Breakdown",yt,h,B,ge,ht="HubSpot",et,X,gt,Be,Te,tt,Ut="Open Pipeline Value by Corporate Client",jt,nt,Nt,st,Bt="HubSpot",Pt,We,Ot,wt,Ye,qt,Ve=typeof k<"u"&&k.title&&k.hide_title!==!0&&Vn();function mn(a,_){return typeof k<"u"&&k.title?Hn:An}let kt=mn()(i),Ae=typeof k=="object"&&Ln(),V=i[0]&&tn(i),A=i[1]&&nn(i),H=i[2]&&sn(i),L=i[3]&&an(i),j=i[4]&&ln(i),N=i[5]&&rn(i),P=i[6]&&on(i),O=i[7]&&un(i),U=i[8]&&_n(i);return T=new kn({props:{activePage:"sales",compact:!0,buildNavUrl:i[10],$$slots:{filters:[On],default:[Pn]},$$scope:{ctx:i}}}),ie=new Vt({props:{data:i[2],column:"win_rate",fmt:"pct1"}}),G=new Vt({props:{data:i[3],column:"lost_value",fmt:"usd"}}),J=new Vt({props:{data:i[4],column:"open_deals_count"}}),fe=new Vt({props:{data:i[5],column:"max_concentration",fmt:"pct0"}}),h=new Xt({props:{description:"Compares reasons for deals won or lost to understand competitor performance and pricing issues."}}),X=new en({props:{data:i[6],x:"reason",y:"total_value",series:"status",swapXY:"true",fillOpacity:"0.9",yFmt:"[>=1000000]$#,##0.0,,\\M;[>=1000]$#,##0,\\K;$#,##0",labels:!0,labelFmt:"[>=1000000]$#,##0,,\\M;[>=1000]$#,##0,\\K;$#,##0",labelColor:"#FFFFFF",labelPosition:"inside",colorPalette:["#1D5F60","#7B8DA6"],seriesOrder:["Closed Won","Closed Lost"],height:210,legend:"true",echartsOptions:{grid:{top:38,bottom:20,left:40,right:40,containLabel:!0},legend:{top:0,itemGap:15},xAxis:{splitNumber:3,axisLabel:{formatter:Wn}}}}}),nt=new Xt({props:{description:"Breakdown of open pipeline amounts by customer to identify key account values."}}),We=new en({props:{data:i[7],x:"client_name",y:"pipeline_value",swapXY:"true",fillOpacity:"0.9",yFmt:"[>=1000000]$#,##0.0,,\\M;[>=1000]$#,##0,\\K;$#,##0",labels:!0,labelFmt:"[>=1000000]$#,##0,,\\M;[>=1000]$#,##0,\\K;$#,##0",labelColor:"#383D40",labelPosition:"outside",colorPalette:["#264773"],height:210,echartsOptions:{tooltip:{enterable:!0,extraCssText:"cursor: copy;"},grid:{top:15,bottom:25,left:35,right:45,containLabel:!0},xAxis:{splitNumber:3,axisLabel:{formatter:Yn}},yAxis:{axisLabel:{interval:0,formatter:i[52],rich:{xsmall:{fontSize:7,color:"#4b5563"},small:{fontSize:8.5,color:"#4b5563"},medium:{fontSize:9.5,color:"#4b5563"}}}}}}}),Ye=new xn({props:{summaryData:i[8],pageName:"Sales & Win-Loss",sidebar:!0}}),{c(){Ve&&Ve.c(),n=w(),kt.c(),s=v("meta"),t=v("meta"),Ae&&Ae.c(),r=Ht(),o=w(),V&&V.c(),d=w(),A&&A.c(),l=w(),H&&H.c(),$=w(),L&&L.c(),Y=w(),j&&j.c(),e=w(),N&&N.c(),de=w(),P&&P.c(),q=w(),O&&O.c(),F=w(),U&&U.c(),y=w(),x=v("div"),S(T.$$.fragment),Ie=w(),oe=v("div"),z=v("div"),M=v("div"),se=v("div"),we=v("div"),be=v("div"),be.innerHTML=ct,$e=w(),ae=v("h2"),S(ie.$$.fragment),ze=w(),ye=v("div"),ye.textContent=dt,ke=w(),K=v("div"),ue=v("div"),xe=v("div"),xe.innerHTML=mt,Ke=w(),le=v("h2"),S(G.$$.fragment),Me=w(),De=v("div"),De.textContent=ft,Ge=w(),Q=v("div"),Z=v("div"),_e=v("div"),_e.innerHTML=pt,Qe=w(),Se=v("h2"),S(J.$$.fragment),qe=w(),ce=v("div"),ce.textContent=vt,Je=w(),me=v("div"),ee=v("div"),te=v("div"),te.innerHTML=Oe,Xe=w(),Fe=v("h2"),S(fe.$$.fragment),Ce=w(),ne=v("div"),ne.textContent=Ue,Ze=w(),pe=v("div"),ve=v("div"),he=v("div"),Re=v("span"),Re.textContent=Dt,yt=w(),S(h.$$.fragment),B=w(),ge=v("span"),ge.textContent=ht,et=w(),S(X.$$.fragment),gt=w(),Be=v("div"),Te=v("div"),tt=v("span"),tt.textContent=Ut,jt=w(),S(nt.$$.fragment),Nt=w(),st=v("span"),st.textContent=Bt,Pt=w(),S(We.$$.fragment),Ot=w(),wt=v("div"),S(Ye.$$.fragment),this.h()},l(a){Ve&&Ve.l(a),n=g(a);const _=vn("svelte-2igo1p",Ne.head);kt.l(_),s=p(_,"META",{name:!0,content:!0}),t=p(_,"META",{name:!0,content:!0}),Ae&&Ae.l(_),r=Ht(),_.forEach(c),o=g(a),V&&V.l(a),d=g(a),A&&A.l(a),l=g(a),H&&H.l(a),$=g(a),L&&L.l(a),Y=g(a),j&&j.l(a),e=g(a),N&&N.l(a),de=g(a),P&&P.l(a),q=g(a),O&&O.l(a),F=g(a),U&&U.l(a),y=g(a),x=p(a,"DIV",{class:!0});var at=C(x);I(T.$$.fragment,at),Ie=g(at),oe=p(at,"DIV",{class:!0,style:!0});var it=C(oe);z=p(it,"DIV",{class:!0});var lt=C(z);M=p(lt,"DIV",{class:!0});var Ee=C(M);se=p(Ee,"DIV",{class:!0});var rt=C(se);we=p(rt,"DIV",{});var ot=C(we);be=p(ot,"DIV",{class:!0,"data-svelte-h":!0}),re(be)!=="svelte-1762r9b"&&(be.innerHTML=ct),$e=g(ot),ae=p(ot,"H2",{class:!0});var xt=C(ae);I(ie.$$.fragment,xt),xt.forEach(c),ot.forEach(c),ze=g(rt),ye=p(rt,"DIV",{class:!0,"data-svelte-h":!0}),re(ye)!=="svelte-pbiwcg"&&(ye.textContent=dt),rt.forEach(c),ke=g(Ee),K=p(Ee,"DIV",{class:!0});var ut=C(K);ue=p(ut,"DIV",{});var Ct=C(ue);xe=p(Ct,"DIV",{class:!0,"data-svelte-h":!0}),re(xe)!=="svelte-uipp30"&&(xe.innerHTML=mt),Ke=g(Ct),le=p(Ct,"H2",{class:!0});var Wt=C(le);I(G.$$.fragment,Wt),Wt.forEach(c),Ct.forEach(c),Me=g(ut),De=p(ut,"DIV",{class:!0,"data-svelte-h":!0}),re(De)!=="svelte-94lsng"&&(De.textContent=ft),ut.forEach(c),Ge=g(Ee),Q=p(Ee,"DIV",{class:!0});var Rt=C(Q);Z=p(Rt,"DIV",{});var Et=C(Z);_e=p(Et,"DIV",{class:!0,"data-svelte-h":!0}),re(_e)!=="svelte-i5runk"&&(_e.innerHTML=pt),Qe=g(Et),Se=p(Et,"H2",{class:!0});var Yt=C(Se);I(J.$$.fragment,Yt),Yt.forEach(c),Et.forEach(c),qe=g(Rt),ce=p(Rt,"DIV",{class:!0,"data-svelte-h":!0}),re(ce)!=="svelte-4ejtiu"&&(ce.textContent=vt),Rt.forEach(c),Je=g(Ee),me=p(Ee,"DIV",{class:!0});var It=C(me);ee=p(It,"DIV",{});var St=C(ee);te=p(St,"DIV",{class:!0,"data-svelte-h":!0}),re(te)!=="svelte-2dr5o9"&&(te.innerHTML=Oe),Xe=g(St),Fe=p(St,"H2",{class:!0});var zt=C(Fe);I(fe.$$.fragment,zt),zt.forEach(c),St.forEach(c),Ce=g(It),ne=p(It,"DIV",{class:!0,"data-svelte-h":!0}),re(ne)!=="svelte-o2vdtr"&&(ne.textContent=Ue),It.forEach(c),Ee.forEach(c),Ze=g(lt),pe=p(lt,"DIV",{class:!0});var Ft=C(pe);ve=p(Ft,"DIV",{class:!0});var Tt=C(ve);he=p(Tt,"DIV",{class:!0});var bt=C(he);Re=p(bt,"SPAN",{class:!0,"data-svelte-h":!0}),re(Re)!=="svelte-1ai3try"&&(Re.textContent=Dt),yt=g(bt),I(h.$$.fragment,bt),B=g(bt),ge=p(bt,"SPAN",{class:!0,"data-svelte-h":!0}),re(ge)!=="svelte-6lpci0"&&(ge.textContent=ht),bt.forEach(c),et=g(Tt),I(X.$$.fragment,Tt),Tt.forEach(c),gt=g(Ft),Be=p(Ft,"DIV",{class:!0});var Mt=C(Be);Te=p(Mt,"DIV",{class:!0});var $t=C(Te);tt=p($t,"SPAN",{class:!0,"data-svelte-h":!0}),re(tt)!=="svelte-1qt5gtu"&&(tt.textContent=Ut),jt=g($t),I(nt.$$.fragment,$t),Nt=g($t),st=p($t,"SPAN",{class:!0,"data-svelte-h":!0}),re(st)!=="svelte-6lpci0"&&(st.textContent=Bt),$t.forEach(c),Pt=g(Mt),I(We.$$.fragment,Mt),Mt.forEach(c),Ft.forEach(c),lt.forEach(c),Ot=g(it),wt=p(it,"DIV",{class:!0});var Kt=C(wt);I(Ye.$$.fragment,Kt),Kt.forEach(c),it.forEach(c),at.forEach(c),this.h()},h(){m(s,"name","twitter:card"),m(s,"content","summary_large_image"),m(t,"name","twitter:site"),m(t,"content","@evidence_dev"),m(be,"class","flex justify-between items-center"),m(ae,"class","kpi-value font-extrabold mt-0.5 text-gray-800"),m(ye,"class","kpi-foot text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),m(se,"class","kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#1D5F60] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto transition-all hover:scale-[1.01] hover:shadow-md"),m(xe,"class","flex justify-between items-center"),m(le,"class","kpi-value font-extrabold mt-0.5 text-gray-800"),m(De,"class","kpi-foot text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),m(K,"class","kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#264773] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto transition-all hover:scale-[1.01] hover:shadow-md"),m(_e,"class","flex justify-between items-center"),m(Se,"class","kpi-value font-extrabold mt-0.5 text-gray-800"),m(ce,"class","kpi-foot text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),m(Q,"class","kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#7B8DA6] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto transition-all hover:scale-[1.01] hover:shadow-md"),m(te,"class","flex justify-between items-center"),m(Fe,"class","kpi-value font-extrabold mt-0.5 text-gray-800"),m(ne,"class","kpi-foot text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),m(me,"class","kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#7B8DA6] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto transition-all hover:scale-[1.01] hover:shadow-md"),m(M,"class","grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"),m(Re,"class","chart-title font-bold text-gray-700"),m(ge,"class","src-pill"),m(he,"class","flex items-center gap-1.5 mb-1"),m(ve,"class","bg-white p-3.5 rounded-xl shadow-sm min-h-[260px] h-auto overflow-hidden flex flex-col justify-start"),m(tt,"class","chart-title font-bold text-gray-700"),m(st,"class","src-pill"),m(Te,"class","flex items-center gap-1.5 mb-1"),m(Be,"class","bg-white p-3.5 rounded-xl shadow-sm min-h-[260px] h-auto overflow-hidden flex flex-col justify-start"),m(pe,"class","grid grid-cols-1 md:grid-cols-2 gap-4 mb-2.5"),m(z,"class","flex flex-col gap-4 min-w-0"),m(wt,"class","min-w-0 h-full"),m(oe,"class","grid grid-cols-1 lg:grid-cols-[4fr_1fr] gap-5 flex-1 min-h-0"),pn(oe,"padding","1.75rem 8rem 3rem 8rem"),m(x,"class","cockpit-shell svelte-14nbys0")},m(a,_){Ve&&Ve.m(a,_),D(a,n,_),kt.m(Ne.head,null),u(Ne.head,s),u(Ne.head,t),Ae&&Ae.m(Ne.head,null),u(Ne.head,r),D(a,o,_),V&&V.m(a,_),D(a,d,_),A&&A.m(a,_),D(a,l,_),H&&H.m(a,_),D(a,$,_),L&&L.m(a,_),D(a,Y,_),j&&j.m(a,_),D(a,e,_),N&&N.m(a,_),D(a,de,_),P&&P.m(a,_),D(a,q,_),O&&O.m(a,_),D(a,F,_),U&&U.m(a,_),D(a,y,_),D(a,x,_),E(T,x,null),u(x,Ie),u(x,oe),u(oe,z),u(z,M),u(M,se),u(se,we),u(we,be),u(we,$e),u(we,ae),E(ie,ae,null),u(se,ze),u(se,ye),u(M,ke),u(M,K),u(K,ue),u(ue,xe),u(ue,Ke),u(ue,le),E(G,le,null),u(K,Me),u(K,De),u(M,Ge),u(M,Q),u(Q,Z),u(Z,_e),u(Z,Qe),u(Z,Se),E(J,Se,null),u(Q,qe),u(Q,ce),u(M,Je),u(M,me),u(me,ee),u(ee,te),u(ee,Xe),u(ee,Fe),E(fe,Fe,null),u(me,Ce),u(me,ne),u(z,Ze),u(z,pe),u(pe,ve),u(ve,he),u(he,Re),u(he,yt),E(h,he,null),u(he,B),u(he,ge),u(ve,et),E(X,ve,null),u(pe,gt),u(pe,Be),u(Be,Te),u(Te,tt),u(Te,jt),E(nt,Te,null),u(Te,Nt),u(Te,st),u(Be,Pt),E(We,Be,null),u(oe,Ot),u(oe,wt),E(Ye,wt,null),qt=!0},p(a,_){typeof k<"u"&&k.title&&k.hide_title!==!0&&Ve.p(a,_),kt.p(a,_),typeof k=="object"&&Ae.p(a,_),a[0]?V?(V.p(a,_),_[0]&1&&f(V,1)):(V=tn(a),V.c(),f(V,1),V.m(d.parentNode,d)):V&&(Le(),b(V,1,1,()=>{V=null}),He()),a[1]?A?(A.p(a,_),_[0]&2&&f(A,1)):(A=nn(a),A.c(),f(A,1),A.m(l.parentNode,l)):A&&(Le(),b(A,1,1,()=>{A=null}),He()),a[2]?H?(H.p(a,_),_[0]&4&&f(H,1)):(H=sn(a),H.c(),f(H,1),H.m($.parentNode,$)):H&&(Le(),b(H,1,1,()=>{H=null}),He()),a[3]?L?(L.p(a,_),_[0]&8&&f(L,1)):(L=an(a),L.c(),f(L,1),L.m(Y.parentNode,Y)):L&&(Le(),b(L,1,1,()=>{L=null}),He()),a[4]?j?(j.p(a,_),_[0]&16&&f(j,1)):(j=ln(a),j.c(),f(j,1),j.m(e.parentNode,e)):j&&(Le(),b(j,1,1,()=>{j=null}),He()),a[5]?N?(N.p(a,_),_[0]&32&&f(N,1)):(N=rn(a),N.c(),f(N,1),N.m(de.parentNode,de)):N&&(Le(),b(N,1,1,()=>{N=null}),He()),a[6]?P?(P.p(a,_),_[0]&64&&f(P,1)):(P=on(a),P.c(),f(P,1),P.m(q.parentNode,q)):P&&(Le(),b(P,1,1,()=>{P=null}),He()),a[7]?O?(O.p(a,_),_[0]&128&&f(O,1)):(O=un(a),O.c(),f(O,1),O.m(F.parentNode,F)):O&&(Le(),b(O,1,1,()=>{O=null}),He()),a[8]?U?(U.p(a,_),_[0]&256&&f(U,1)):(U=_n(a),U.c(),f(U,1),U.m(y.parentNode,y)):U&&(Le(),b(U,1,1,()=>{U=null}),He());const at={};_[0]&515|_[2]&512&&(at.$$scope={dirty:_,ctx:a}),T.$set(at);const it={};_[0]&4&&(it.data=a[2]),ie.$set(it);const lt={};_[0]&8&&(lt.data=a[3]),G.$set(lt);const Ee={};_[0]&16&&(Ee.data=a[4]),J.$set(Ee);const rt={};_[0]&32&&(rt.data=a[5]),fe.$set(rt);const ot={};_[0]&64&&(ot.data=a[6]),X.$set(ot);const xt={};_[0]&128&&(xt.data=a[7]),We.$set(xt);const ut={};_[0]&256&&(ut.summaryData=a[8]),Ye.$set(ut)},i(a){qt||(f(V),f(A),f(H),f(L),f(j),f(N),f(P),f(O),f(U),f(T.$$.fragment,a),f(ie.$$.fragment,a),f(G.$$.fragment,a),f(J.$$.fragment,a),f(fe.$$.fragment,a),f(h.$$.fragment,a),f(X.$$.fragment,a),f(nt.$$.fragment,a),f(We.$$.fragment,a),f(Ye.$$.fragment,a),qt=!0)},o(a){b(V),b(A),b(H),b(L),b(j),b(N),b(P),b(O),b(U),b(T.$$.fragment,a),b(ie.$$.fragment,a),b(G.$$.fragment,a),b(J.$$.fragment,a),b(fe.$$.fragment,a),b(h.$$.fragment,a),b(X.$$.fragment,a),b(nt.$$.fragment,a),b(We.$$.fragment,a),b(Ye.$$.fragment,a),qt=!1},d(a){a&&(c(n),c(o),c(d),c(l),c($),c(Y),c(e),c(de),c(q),c(F),c(y),c(x)),Ve&&Ve.d(a),kt.d(a),c(s),c(t),Ae&&Ae.d(a),c(r),V&&V.d(a),A&&A.d(a),H&&H.d(a),L&&L.d(a),j&&j.d(a),N&&N.d(a),P&&P.d(a),O&&O.d(a),U&&U.d(a),R(T),R(ie),R(G),R(J),R(fe),R(h),R(X),R(nt),R(We),R(Ye)}}}const k={title:"Sales & Win-Loss Analysis"};function At(i){const n=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return`${i.getDate()} ${n[i.getMonth()]} ${i.getFullYear()}`}function Bn(i,n){const s=new Date(n+"T00:00:00"),t=At(s);if(i==="mtd"){const r=new Date(s.getFullYear(),s.getMonth(),1);return`${At(r)} - ${t}`}if(i==="qtd"){const r=Math.floor(s.getMonth()/3)*3,o=new Date(s.getFullYear(),r,1);return`${At(o)} - ${t}`}if(i==="ytd"){const r=new Date(s.getFullYear(),0,1);return`${At(r)} - ${t}`}return`All Time - ${t}`}const Wn=i=>i>=1e6?"$"+i/1e6+"M":i>=1e3?"$"+i/1e3+"K":"$"+i,Yn=i=>i>=1e6?"$"+i/1e6+"M":i>=1e3?"$"+i/1e3+"K":"$"+i;function zn(i,n,s){let t,r,o;Gt(i,Tn,h=>s(51,r=h)),Gt(i,Zt,h=>s(57,o=h));let{data:d}=n,{data:l={},customFormattingSettings:$,__db:Y,inputs:e}=d;hn(Zt,o="b6c1e1557fc0a9a1e3a0b220257fd6d9",o);let de=En(Rn(e));gn(de.subscribe(h=>s(13,e=h))),wn(Fn,{getCustomFormats:()=>$.customFormats||[]});const q=(h,B)=>Mn(Y.query,h,{query_name:B});In(q),r.params,Qt(()=>!0);let F={initialData:void 0,initialError:void 0},y=W`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(business_unit_id as int)`,x=`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(business_unit_id as int)`;l.bu_list_data&&(l.bu_list_data instanceof Error?F.initialError=l.bu_list_data:F.initialData=l.bu_list_data,l.bu_list_columns&&(F.knownColumns=l.bu_list_columns));let T,Ie=!1;const oe=je.createReactive({callback:h=>{s(0,T=h)},execFn:q},{id:"bu_list",...F});oe(x,{noResolve:y,...F}),globalThis[Symbol.for("bu_list")]={get value(){return T}};let z={initialData:void 0,initialError:void 0},M=W`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(region_id as int)`,se=`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(region_id as int)`;l.region_list_data&&(l.region_list_data instanceof Error?z.initialError=l.region_list_data:z.initialData=l.region_list_data,l.region_list_columns&&(z.knownColumns=l.region_list_columns));let we,be=!1;const ct=je.createReactive({callback:h=>{s(1,we=h)},execFn:q},{id:"region_list",...z});ct(se,{noResolve:M,...z}),globalThis[Symbol.for("region_list")]={get value(){return we}};let $e={initialData:void 0,initialError:void 0},ae=W`select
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
and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`,ie=`select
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
and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`;l.kpi_win_rate_data&&(l.kpi_win_rate_data instanceof Error?$e.initialError=l.kpi_win_rate_data:$e.initialData=l.kpi_win_rate_data,l.kpi_win_rate_columns&&($e.knownColumns=l.kpi_win_rate_columns));let ze,ye=!1;const dt=je.createReactive({callback:h=>{s(2,ze=h)},execFn:q},{id:"kpi_win_rate",...$e});dt(ie,{noResolve:ae,...$e}),globalThis[Symbol.for("kpi_win_rate")]={get value(){return ze}};let ke={initialData:void 0,initialError:void 0},K=W`select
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
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`,ue=`select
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
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`;l.kpi_lost_value_data&&(l.kpi_lost_value_data instanceof Error?ke.initialError=l.kpi_lost_value_data:ke.initialData=l.kpi_lost_value_data,l.kpi_lost_value_columns&&(ke.knownColumns=l.kpi_lost_value_columns));let xe,mt=!1;const Ke=je.createReactive({callback:h=>{s(3,xe=h)},execFn:q},{id:"kpi_lost_value",...ke});Ke(ue,{noResolve:K,...ke}),globalThis[Symbol.for("kpi_lost_value")]={get value(){return xe}};let le={initialData:void 0,initialError:void 0},G=W`select
    count(distinct deal_id) as open_deals_count
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`,Me=`select
    count(distinct deal_id) as open_deals_count
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`;l.kpi_open_deals_data&&(l.kpi_open_deals_data instanceof Error?le.initialError=l.kpi_open_deals_data:le.initialData=l.kpi_open_deals_data,l.kpi_open_deals_columns&&(le.knownColumns=l.kpi_open_deals_columns));let De,ft=!1;const Ge=je.createReactive({callback:h=>{s(4,De=h)},execFn:q},{id:"kpi_open_deals",...le});Ge(Me,{noResolve:G,...le}),globalThis[Symbol.for("kpi_open_deals")]={get value(){return De}};let Q={initialData:void 0,initialError:void 0},Z=W`with client_shares as (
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
from client_shares`,_e=`with client_shares as (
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
from client_shares`;l.kpi_top_client_concentration_data&&(l.kpi_top_client_concentration_data instanceof Error?Q.initialError=l.kpi_top_client_concentration_data:Q.initialData=l.kpi_top_client_concentration_data,l.kpi_top_client_concentration_columns&&(Q.knownColumns=l.kpi_top_client_concentration_columns));let pt,Qe=!1;const Se=je.createReactive({callback:h=>{s(5,pt=h)},execFn:q},{id:"kpi_top_client_concentration",...Q});Se(_e,{noResolve:Z,...Q}),globalThis[Symbol.for("kpi_top_client_concentration")]={get value(){return pt}};let J={initialData:void 0,initialError:void 0},qe=W`with reason_ranks as (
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
order by total_value desc`,ce=`with reason_ranks as (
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
order by total_value desc`;l.win_loss_reasons_data&&(l.win_loss_reasons_data instanceof Error?J.initialError=l.win_loss_reasons_data:J.initialData=l.win_loss_reasons_data,l.win_loss_reasons_columns&&(J.knownColumns=l.win_loss_reasons_columns));let vt,Je=!1;const me=je.createReactive({callback:h=>{s(6,vt=h)},execFn:q},{id:"win_loss_reasons",...J});me(ce,{noResolve:qe,...J}),globalThis[Symbol.for("win_loss_reasons")]={get value(){return vt}};let ee={initialData:void 0,initialError:void 0},te=W`select
    client_name,
    sum(amount) as pipeline_value
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
group by 1
order by pipeline_value desc`,Oe=`select
    client_name,
    sum(amount) as pipeline_value
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
group by 1
order by pipeline_value desc`;l.client_pipeline_share_data&&(l.client_pipeline_share_data instanceof Error?ee.initialError=l.client_pipeline_share_data:ee.initialData=l.client_pipeline_share_data,l.client_pipeline_share_columns&&(ee.knownColumns=l.client_pipeline_share_columns));let Xe,Fe=!1;const fe=je.createReactive({callback:h=>{s(7,Xe=h)},execFn:q},{id:"client_pipeline_share",...ee});fe(Oe,{noResolve:te,...ee}),globalThis[Symbol.for("client_pipeline_share")]={get value(){return Xe}};let Ce={initialData:void 0,initialError:void 0},ne=W`select
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then total_ar_overdue else 0 end), 0) as total_ar_overdue,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then overdue_invoices_count else 0 end), 0) as overdue_invoices_count,
    coalesce(sum(stalled_deals_count), 0) as stalled_deals_count,
    coalesce(sum(stalled_deals_amount), 0) as stalled_deals_amount,
    coalesce(sum(wip_value), 0) as wip_value
from analytics.fct_executive_cockpit
where month_date >= case
    when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= current_date
and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`,Ue=`select
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then total_ar_overdue else 0 end), 0) as total_ar_overdue,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then overdue_invoices_count else 0 end), 0) as overdue_invoices_count,
    coalesce(sum(stalled_deals_count), 0) as stalled_deals_count,
    coalesce(sum(stalled_deals_amount), 0) as stalled_deals_amount,
    coalesce(sum(wip_value), 0) as wip_value
from analytics.fct_executive_cockpit
where month_date >= case
    when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= current_date
and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`;l.cockpit_summary_data&&(l.cockpit_summary_data instanceof Error?Ce.initialError=l.cockpit_summary_data:Ce.initialData=l.cockpit_summary_data,l.cockpit_summary_columns&&(Ce.knownColumns=l.cockpit_summary_columns));let Ze,pe=!1;const ve=je.createReactive({callback:h=>{s(8,Ze=h)},execFn:q},{id:"cockpit_summary",...Ce});ve(Ue,{noResolve:ne,...Ce}),globalThis[Symbol.for("cockpit_summary")]={get value(){return Ze}};const he=new Date().toISOString().slice(0,10);let Re="ytd";function Dt(h){const B=h.endsWith("/")?h:h+"/",ht=new URLSearchParams(window.location.search).toString().replace(/%2C/g,","),et=ht?`?${ht}`:"";return(typeof Lt=="function"?Lt(B):B)+et}Qt(()=>{localStorage.setItem("evidence-theme","light"),document.documentElement.setAttribute("data-theme","light"),document.addEventListener("click",h=>{const B=h.target.closest("canvas");if(!B)return;const ge=B.closest("div");if(!ge)return;const et=(ge.parentElement||ge).querySelectorAll('div[style*="position"][style*="pointer-events"]');for(const X of et){const gt=(X.innerText||X.textContent||"").trim();if(gt&&X.offsetWidth>0){navigator.clipboard.writeText(gt).then(()=>{X.style.transition="opacity 0.15s",X.style.opacity="0.4",setTimeout(()=>{X.style.opacity="1"},350)});break}}})});const yt=h=>{const B=String(h||"");return B.length>28?"{xsmall|"+B+"}":B.length>20?"{small|"+B+"}":B.length>14?"{medium|"+B+"}":B};return i.$$set=h=>{"data"in h&&s(11,d=h.data)},i.$$.update=()=>{i.$$.dirty[0]&2048&&s(12,{data:l={},customFormattingSettings:$,__db:Y}=d,l),i.$$.dirty[0]&4096&&Sn.set(Object.keys(l).length>0),i.$$.dirty[1]&1048576&&r.params,i.$$.dirty[0]&8192&&s(15,y=W`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(business_unit_id as int)`),i.$$.dirty[0]&8192&&s(16,x=`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(business_unit_id as int)`),i.$$.dirty[0]&245760&&(y||!Ie?y||(oe(x,{noResolve:y,...F}),s(17,Ie=!0)):oe(x,{noResolve:y})),i.$$.dirty[0]&8192&&s(19,M=W`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(region_id as int)`),i.$$.dirty[0]&8192&&s(20,se=`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(region_id as int)`),i.$$.dirty[0]&3932160&&(M||!be?M||(ct(se,{noResolve:M,...z}),s(21,be=!0)):ct(se,{noResolve:M})),i.$$.dirty[0]&8192&&s(23,ae=W`select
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
and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`),i.$$.dirty[0]&8192&&s(24,ie=`select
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
and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`),i.$$.dirty[0]&62914560&&(ae||!ye?ae||(dt(ie,{noResolve:ae,...$e}),s(25,ye=!0)):dt(ie,{noResolve:ae})),i.$$.dirty[0]&8192&&s(27,K=W`select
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
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`),i.$$.dirty[0]&8192&&s(28,ue=`select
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
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`),i.$$.dirty[0]&1006632960&&(K||!mt?K||(Ke(ue,{noResolve:K,...ke}),s(29,mt=!0)):Ke(ue,{noResolve:K})),i.$$.dirty[0]&8192&&s(31,G=W`select
    count(distinct deal_id) as open_deals_count
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`),i.$$.dirty[0]&8192&&s(32,Me=`select
    count(distinct deal_id) as open_deals_count
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`),i.$$.dirty[0]&1073741824|i.$$.dirty[1]&7&&(G||!ft?G||(Ge(Me,{noResolve:G,...le}),s(33,ft=!0)):Ge(Me,{noResolve:G})),i.$$.dirty[0]&8192&&s(35,Z=W`with client_shares as (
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
from client_shares`),i.$$.dirty[0]&8192&&s(36,_e=`with client_shares as (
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
from client_shares`),i.$$.dirty[1]&120&&(Z||!Qe?Z||(Se(_e,{noResolve:Z,...Q}),s(37,Qe=!0)):Se(_e,{noResolve:Z})),i.$$.dirty[0]&8192&&s(39,qe=W`with reason_ranks as (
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
order by total_value desc`),i.$$.dirty[0]&8192&&s(40,ce=`with reason_ranks as (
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
order by total_value desc`),i.$$.dirty[1]&1920&&(qe||!Je?qe||(me(ce,{noResolve:qe,...J}),s(41,Je=!0)):me(ce,{noResolve:qe})),i.$$.dirty[0]&8192&&s(43,te=W`select
    client_name,
    sum(amount) as pipeline_value
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
group by 1
order by pipeline_value desc`),i.$$.dirty[0]&8192&&s(44,Oe=`select
    client_name,
    sum(amount) as pipeline_value
from analytics.fct_pipeline
where deal_stage not in ('closedwon', 'closedlost')
  and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
  and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})
group by 1
order by pipeline_value desc`),i.$$.dirty[1]&30720&&(te||!Fe?te||(fe(Oe,{noResolve:te,...ee}),s(45,Fe=!0)):fe(Oe,{noResolve:te})),i.$$.dirty[0]&8192&&s(47,ne=W`select
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then total_ar_overdue else 0 end), 0) as total_ar_overdue,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then overdue_invoices_count else 0 end), 0) as overdue_invoices_count,
    coalesce(sum(stalled_deals_count), 0) as stalled_deals_count,
    coalesce(sum(stalled_deals_amount), 0) as stalled_deals_amount,
    coalesce(sum(wip_value), 0) as wip_value
from analytics.fct_executive_cockpit
where month_date >= case
    when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= current_date
and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`),i.$$.dirty[0]&8192&&s(48,Ue=`select
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then total_ar_overdue else 0 end), 0) as total_ar_overdue,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then overdue_invoices_count else 0 end), 0) as overdue_invoices_count,
    coalesce(sum(stalled_deals_count), 0) as stalled_deals_count,
    coalesce(sum(stalled_deals_amount), 0) as stalled_deals_amount,
    coalesce(sum(wip_value), 0) as wip_value
from analytics.fct_executive_cockpit
where month_date >= case
    when '${e.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${e.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${e.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= current_date
and ('%' in ${e.business_unit.value} or (select null where 0) in ${e.business_unit.value} or cast(business_unit_id as text) in ${e.business_unit.value})
and ('%' in ${e.region.value} or (select null where 0) in ${e.region.value} or cast(region_id as text) in ${e.region.value})`),i.$$.dirty[1]&491520&&(ne||!pe?ne||(ve(Ue,{noResolve:ne,...Ce}),s(49,pe=!0)):ve(Ue,{noResolve:ne})),i.$$.dirty[0]&8192&&s(50,Re=(e==null?void 0:e.time_filter)||"ytd"),i.$$.dirty[1]&524288&&s(9,t=Bn(Re,he))},[T,we,ze,xe,De,pt,vt,Xe,Ze,t,Dt,d,l,e,F,y,x,Ie,z,M,se,be,$e,ae,ie,ye,ke,K,ue,mt,le,G,Me,ft,Q,Z,_e,Qe,J,qe,ce,Je,ee,te,Oe,Fe,Ce,ne,Ue,pe,Re,r,yt]}class is extends $n{constructor(n){super(),yn(this,n,zn,Un,fn,{data:11},null,[-1,-1,-1])}}export{is as component};
