import{s as ma,d as u,i as x,a as c,b as m,J as fa,c as g,h as pa,e as p,f as Mt,r as S,g as ie,j as b,k as v,l as Xt,m as va,o as ha,p as ga,q as Kt,n as ze,D as ba,t as _a,u as ua}from"../chunks/scheduler.BlCjN36a.js";import{S as wa,i as $a,d as D,t as w,a as f,e as Ae,m as C,c as E,b as I,g as Me}from"../chunks/index.DLOE90la.js";import{D as ya,V as Ft,a as ka,g as xa,Q as Ne,b as ja,G as qa,c as Wt}from"../chunks/DemoDisclaimer.C-GGavJ0.js";import{e as Zt,D as Da,h as Vt}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.X_DpVAK3.js";import{w as Ca}from"../chunks/entry.CzY5JHEs.js";import{e as Ea,s as Ia,Q as He,p as Ra,a as Ht,r as ea,C as Sa}from"../chunks/inferColumnTypes.DnHOn9oj.js";import{h as Y}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as Ta}from"../chunks/stores.692zOV1l.js";import{B as Fa}from"../chunks/BarChart.BmhFMkR4.js";import{p as Va}from"../chunks/profile.BW8tN6E9.js";const{document:Pe}=xa;function Aa(l){let t,a=j.title+"",e;return{c(){t=v("h1"),e=ua(a),this.h()},l(s){t=p(s,"H1",{class:!0});var o=S(t);e=_a(o,a),o.forEach(u),this.h()},h(){m(t,"class","title")},m(s,o){x(s,t,o),c(t,e)},p:ze,d(s){s&&u(t)}}}function Ma(l){return{c(){this.h()},l(t){this.h()},h(){Pe.title="Evidence"},m:ze,p:ze,d:ze}}function Ha(l){let t,a,e,s,o;return Pe.title=t=j.title,{c(){a=b(),e=v("meta"),s=b(),o=v("meta"),this.h()},l(d){a=g(d),e=p(d,"META",{property:!0,content:!0}),s=g(d),o=p(d,"META",{name:!0,content:!0}),this.h()},h(){var d,n;m(e,"property","og:title"),m(e,"content",((d=j.og)==null?void 0:d.title)??j.title),m(o,"name","twitter:title"),m(o,"content",((n=j.og)==null?void 0:n.title)??j.title)},m(d,n){x(d,a,n),x(d,e,n),x(d,s,n),x(d,o,n)},p(d,n){n&0&&t!==(t=j.title)&&(Pe.title=t)},d(d){d&&(u(a),u(e),u(s),u(o))}}}function Pa(l){var o,d;let t,a,e=(j.description||((o=j.og)==null?void 0:o.description))&&Na(),s=((d=j.og)==null?void 0:d.image)&&Ua();return{c(){e&&e.c(),t=b(),s&&s.c(),a=Mt()},l(n){e&&e.l(n),t=g(n),s&&s.l(n),a=Mt()},m(n,$){e&&e.m(n,$),x(n,t,$),s&&s.m(n,$),x(n,a,$)},p(n,$){var h,r;(j.description||(h=j.og)!=null&&h.description)&&e.p(n,$),(r=j.og)!=null&&r.image&&s.p(n,$)},d(n){n&&(u(t),u(a)),e&&e.d(n),s&&s.d(n)}}}function Na(l){let t,a,e,s,o;return{c(){t=v("meta"),a=b(),e=v("meta"),s=b(),o=v("meta"),this.h()},l(d){t=p(d,"META",{name:!0,content:!0}),a=g(d),e=p(d,"META",{property:!0,content:!0}),s=g(d),o=p(d,"META",{name:!0,content:!0}),this.h()},h(){var d,n,$;m(t,"name","description"),m(t,"content",j.description??((d=j.og)==null?void 0:d.description)),m(e,"property","og:description"),m(e,"content",((n=j.og)==null?void 0:n.description)??j.description),m(o,"name","twitter:description"),m(o,"content",(($=j.og)==null?void 0:$.description)??j.description)},m(d,n){x(d,t,n),x(d,a,n),x(d,e,n),x(d,s,n),x(d,o,n)},p:ze,d(d){d&&(u(t),u(a),u(e),u(s),u(o))}}}function Ua(l){let t,a,e;return{c(){t=v("meta"),a=b(),e=v("meta"),this.h()},l(s){t=p(s,"META",{property:!0,content:!0}),a=g(s),e=p(s,"META",{name:!0,content:!0}),this.h()},h(){var s,o;m(t,"property","og:image"),m(t,"content",Ht((s=j.og)==null?void 0:s.image)),m(e,"name","twitter:image"),m(e,"content",Ht((o=j.og)==null?void 0:o.image))},m(s,o){x(s,t,o),x(s,a,o),x(s,e,o)},p:ze,d(s){s&&(u(t),u(a),u(e))}}}function ta(l){let t,a;return t=new Ne({props:{queryID:"bu_list",queryResult:l[0]}}),{c(){I(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,s){C(t,e,s),a=!0},p(e,s){const o={};s[0]&1&&(o.queryResult=e[0]),t.$set(o)},i(e){a||(f(t.$$.fragment,e),a=!0)},o(e){w(t.$$.fragment,e),a=!1},d(e){D(t,e)}}}function aa(l){let t,a;return t=new Ne({props:{queryID:"region_list",queryResult:l[1]}}),{c(){I(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,s){C(t,e,s),a=!0},p(e,s){const o={};s[0]&2&&(o.queryResult=e[1]),t.$set(o)},i(e){a||(f(t.$$.fragment,e),a=!0)},o(e){w(t.$$.fragment,e),a=!1},d(e){D(t,e)}}}function ra(l){let t,a;return t=new Ne({props:{queryID:"kpi_active_projects",queryResult:l[2]}}),{c(){I(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,s){C(t,e,s),a=!0},p(e,s){const o={};s[0]&4&&(o.queryResult=e[2]),t.$set(o)},i(e){a||(f(t.$$.fragment,e),a=!0)},o(e){w(t.$$.fragment,e),a=!1},d(e){D(t,e)}}}function na(l){let t,a;return t=new Ne({props:{queryID:"kpi_completion_rate",queryResult:l[3]}}),{c(){I(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,s){C(t,e,s),a=!0},p(e,s){const o={};s[0]&8&&(o.queryResult=e[3]),t.$set(o)},i(e){a||(f(t.$$.fragment,e),a=!0)},o(e){w(t.$$.fragment,e),a=!1},d(e){D(t,e)}}}function ia(l){let t,a;return t=new Ne({props:{queryID:"kpi_total_catalog_value",queryResult:l[4]}}),{c(){I(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,s){C(t,e,s),a=!0},p(e,s){const o={};s[0]&16&&(o.queryResult=e[4]),t.$set(o)},i(e){a||(f(t.$$.fragment,e),a=!0)},o(e){w(t.$$.fragment,e),a=!1},d(e){D(t,e)}}}function sa(l){let t,a;return t=new Ne({props:{queryID:"kpi_total_variants",queryResult:l[5]}}),{c(){I(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,s){C(t,e,s),a=!0},p(e,s){const o={};s[0]&32&&(o.queryResult=e[5]),t.$set(o)},i(e){a||(f(t.$$.fragment,e),a=!0)},o(e){w(t.$$.fragment,e),a=!1},d(e){D(t,e)}}}function la(l){let t,a;return t=new Ne({props:{queryID:"detailed_projects",queryResult:l[6]}}),{c(){I(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,s){C(t,e,s),a=!0},p(e,s){const o={};s[0]&64&&(o.queryResult=e[6]),t.$set(o)},i(e){a||(f(t.$$.fragment,e),a=!0)},o(e){w(t.$$.fragment,e),a=!1},d(e){D(t,e)}}}function oa(l){let t,a;return t=new Ne({props:{queryID:"vendor_matrix",queryResult:l[7]}}),{c(){I(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,s){C(t,e,s),a=!0},p(e,s){const o={};s[0]&128&&(o.queryResult=e[7]),t.$set(o)},i(e){a||(f(t.$$.fragment,e),a=!0)},o(e){w(t.$$.fragment,e),a=!1},d(e){D(t,e)}}}function ca(l){let t,a;return t=new Ne({props:{queryID:"cockpit_summary",queryResult:l[8]}}),{c(){I(t.$$.fragment)},l(e){E(t.$$.fragment,e)},m(e,s){C(t,e,s),a=!0},p(e,s){const o={};s[0]&256&&(o.queryResult=e[8]),t.$set(o)},i(e){a||(f(t.$$.fragment,e),a=!0)},o(e){w(t.$$.fragment,e),a=!1},d(e){D(t,e)}}}function Oa(l){let t,a,e="Operations & Product Catalog",s,o,d;return o=new ja({props:{title:"Operations & Product Catalog",description:"Procore contract delivery, job costing margins, project progress, and Shopify product performance."}}),{c(){t=v("div"),a=v("span"),a.textContent=e,s=b(),I(o.$$.fragment),this.h()},l(n){t=p(n,"DIV",{class:!0});var $=S(t);a=p($,"SPAN",{class:!0,"data-svelte-h":!0}),ie(a)!=="svelte-f3ay7c"&&(a.textContent=e),s=g($),E(o.$$.fragment,$),$.forEach(u),this.h()},h(){m(a,"class","text-xs font-medium text-slate-300"),m(t,"class","flex items-center gap-1.5")},m(n,$){x(n,t,$),c(t,a),c(t,s),C(o,t,null),d=!0},p:ze,i(n){d||(f(o.$$.fragment,n),d=!0)},o(n){w(o.$$.fragment,n),d=!1},d(n){n&&u(t),D(o)}}}function Ba(l){let t,a,e,s,o,d="📅",n,$,h,r,_e,R,T;return a=new qa({props:{name:"time_filter",defaultValue:"ytd"}}),r=new Wt({props:{name:"business_unit",title:"Business Unit",data:l[0],valueColumn:"business_unit_id",labelColumn:"business_unit"}}),R=new Wt({props:{name:"region",title:"Region",data:l[1],valueColumn:"region_id",labelColumn:"region"}}),{c(){t=v("div"),I(a.$$.fragment),e=b(),s=v("div"),o=v("span"),o.textContent=d,n=b(),$=ua(l[9]),h=b(),I(r.$$.fragment),_e=b(),I(R.$$.fragment),this.h()},l(k){t=p(k,"DIV",{slot:!0,class:!0});var q=S(t);E(a.$$.fragment,q),e=g(q),s=p(q,"DIV",{class:!0});var F=S(s);o=p(F,"SPAN",{class:!0,"data-svelte-h":!0}),ie(o)!=="svelte-bg6dkh"&&(o.textContent=d),n=g(F),$=_a(F,l[9]),F.forEach(u),h=g(q),E(r.$$.fragment,q),_e=g(q),E(R.$$.fragment,q),q.forEach(u),this.h()},h(){m(o,"class","text-slate-400"),m(s,"class","text-[10px] text-slate-200 font-semibold bg-slate-800/80 border border-slate-700/70 px-2.5 py-1 rounded-md flex items-center gap-1.5 whitespace-nowrap"),m(t,"slot","filters"),m(t,"class","flex flex-wrap items-center gap-2")},m(k,q){x(k,t,q),C(a,t,null),c(t,e),c(t,s),c(s,o),c(s,n),c(s,$),c(t,h),C(r,t,null),c(t,_e),C(R,t,null),T=!0},p(k,q){(!T||q[0]&512)&&ba($,k[9]);const F={};q[0]&1&&(F.data=k[0]),r.$set(F);const Ce={};q[0]&2&&(Ce.data=k[1]),R.$set(Ce)},i(k){T||(f(a.$$.fragment,k),f(r.$$.fragment,k),f(R.$$.fragment,k),T=!0)},o(k){w(a.$$.fragment,k),w(r.$$.fragment,k),w(R.$$.fragment,k),T=!1},d(k){k&&u(t),D(a),D(r),D(R)}}}function La(l){let t,a,e,s,o,d,n,$;return t=new Vt({props:{id:"project_number",label:"Number"}}),e=new Vt({props:{id:"project_name",label:"Project Name"}}),o=new Vt({props:{id:"company_name",label:"Client"}}),n=new Vt({props:{id:"status",label:"Status"}}),{c(){I(t.$$.fragment),a=b(),I(e.$$.fragment),s=b(),I(o.$$.fragment),d=b(),I(n.$$.fragment)},l(h){E(t.$$.fragment,h),a=g(h),E(e.$$.fragment,h),s=g(h),E(o.$$.fragment,h),d=g(h),E(n.$$.fragment,h)},m(h,r){C(t,h,r),x(h,a,r),C(e,h,r),x(h,s,r),C(o,h,r),x(h,d,r),C(n,h,r),$=!0},p:ze,i(h){$||(f(t.$$.fragment,h),f(e.$$.fragment,h),f(o.$$.fragment,h),f(n.$$.fragment,h),$=!0)},o(h){w(t.$$.fragment,h),w(e.$$.fragment,h),w(o.$$.fragment,h),w(n.$$.fragment,h),$=!1},d(h){h&&(u(a),u(s),u(d)),D(t,h),D(e,h),D(o,h),D(n,h)}}}function Ya(l){let t,a,e,s,o,d,n,$,h,r,_e,R,T,k,q,F,Ce,se,Q,V,te,he,ge,_t='<span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Project Completion Rate</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#1D5F60]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',be,ae,re,Je,we,ut="Ratio of completed jobs in date range",$e,G,le,ye,dt='<span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Ongoing Active Projects</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#264773]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>',Xe,ne,z,Te,ke,mt="Active builds tracked in Procore",Ke,J,K,oe,ft='<span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Avg Variant Pricing</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#7B8DA6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',We,Ee,X,xe,ce,pt="Mean price of Shopify variants",Ze,ue,W,Z,Ue='<span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Shopify Variant Count</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#7B8DA6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"></path></svg>',et,Ie,de,je,ee,Oe="Total unique variants registered",tt,me,fe,pe,qe,$t="Detailed Procore Projects List",y,ve,yt,Re,kt="Procore",xt,Be,Pt,Le,Se,at,Lt="Shopify Average Variant Price by Vendor",Nt,rt,Ut,nt,Yt="Shopify",Ot,Ye,Bt,vt,Qe,jt,Fe=typeof j<"u"&&j.title&&j.hide_title!==!0&&Aa();function da(i,_){return typeof j<"u"&&j.title?Ha:Ma}let bt=da()(l),Ve=typeof j=="object"&&Pa(),A=l[0]&&ta(l),M=l[1]&&aa(l),H=l[2]&&ra(l),P=l[3]&&na(l),N=l[4]&&ia(l),U=l[5]&&sa(l),O=l[6]&&la(l),B=l[7]&&oa(l),L=l[8]&&ca(l);return F=new ya({props:{activePage:"operations",compact:!0,buildNavUrl:l[10],$$slots:{filters:[Ba],default:[Oa]},$$scope:{ctx:l}}}),re=new Ft({props:{data:l[3],column:"completion_rate",fmt:"pct1"}}),z=new Ft({props:{data:l[2],column:"active_projects"}}),X=new Ft({props:{data:l[4],column:"avg_price",fmt:"usd"}}),de=new Ft({props:{data:l[5],column:"total_variants"}}),ve=new Zt({props:{description:"Lists individual projects managed in Procore with their numbers, names, client names, and active status."}}),Be=new Da({props:{data:l[6],search:!1,rows:5,rowNumbers:!1,$$slots:{default:[La]},$$scope:{ctx:l}}}),rt=new Zt({props:{description:"Computes the average catalog price of all product variants registered under each Shopify vendor brand."}}),Ye=new Fa({props:{data:l[7],x:"vendor",y:"average_price",swapXY:"true",fillOpacity:"0.9",yFmt:"usd0",labels:!0,labelFmt:"usd0",labelColor:"#383D40",labelPosition:"outside",colorPalette:["#264773"],height:210,echartsOptions:{xAxis:{splitNumber:3},grid:{top:25,bottom:15,left:40,right:45}}}}),Qe=new ka({props:{summaryData:l[8],pageName:"Operations & Vendors",sidebar:!0}}),{c(){Fe&&Fe.c(),t=b(),bt.c(),a=v("meta"),e=v("meta"),Ve&&Ve.c(),s=Mt(),o=b(),A&&A.c(),d=b(),M&&M.c(),n=b(),H&&H.c(),$=b(),P&&P.c(),h=b(),N&&N.c(),r=b(),U&&U.c(),_e=b(),O&&O.c(),R=b(),B&&B.c(),T=b(),L&&L.c(),k=b(),q=v("div"),I(F.$$.fragment),Ce=b(),se=v("div"),Q=v("div"),V=v("div"),te=v("div"),he=v("div"),ge=v("div"),ge.innerHTML=_t,be=b(),ae=v("h2"),I(re.$$.fragment),Je=b(),we=v("div"),we.textContent=ut,$e=b(),G=v("div"),le=v("div"),ye=v("div"),ye.innerHTML=dt,Xe=b(),ne=v("h2"),I(z.$$.fragment),Te=b(),ke=v("div"),ke.textContent=mt,Ke=b(),J=v("div"),K=v("div"),oe=v("div"),oe.innerHTML=ft,We=b(),Ee=v("h2"),I(X.$$.fragment),xe=b(),ce=v("div"),ce.textContent=pt,Ze=b(),ue=v("div"),W=v("div"),Z=v("div"),Z.innerHTML=Ue,et=b(),Ie=v("h2"),I(de.$$.fragment),je=b(),ee=v("div"),ee.textContent=Oe,tt=b(),me=v("div"),fe=v("div"),pe=v("div"),qe=v("span"),qe.textContent=$t,y=b(),I(ve.$$.fragment),yt=b(),Re=v("span"),Re.textContent=kt,xt=b(),I(Be.$$.fragment),Pt=b(),Le=v("div"),Se=v("div"),at=v("span"),at.textContent=Lt,Nt=b(),I(rt.$$.fragment),Ut=b(),nt=v("span"),nt.textContent=Yt,Ot=b(),I(Ye.$$.fragment),Bt=b(),vt=v("div"),I(Qe.$$.fragment),this.h()},l(i){Fe&&Fe.l(i),t=g(i);const _=pa("svelte-2igo1p",Pe.head);bt.l(_),a=p(_,"META",{name:!0,content:!0}),e=p(_,"META",{name:!0,content:!0}),Ve&&Ve.l(_),s=Mt(),_.forEach(u),o=g(i),A&&A.l(i),d=g(i),M&&M.l(i),n=g(i),H&&H.l(i),$=g(i),P&&P.l(i),h=g(i),N&&N.l(i),r=g(i),U&&U.l(i),_e=g(i),O&&O.l(i),R=g(i),B&&B.l(i),T=g(i),L&&L.l(i),k=g(i),q=p(i,"DIV",{class:!0});var it=S(q);E(F.$$.fragment,it),Ce=g(it),se=p(it,"DIV",{class:!0,style:!0});var st=S(se);Q=p(st,"DIV",{class:!0});var lt=S(Q);V=p(lt,"DIV",{class:!0});var De=S(V);te=p(De,"DIV",{class:!0});var ot=S(te);he=p(ot,"DIV",{});var Ge=S(he);ge=p(Ge,"DIV",{class:!0,"data-svelte-h":!0}),ie(ge)!=="svelte-gwtmy8"&&(ge.innerHTML=_t),be=g(Ge),ae=p(Ge,"H2",{class:!0});var wt=S(ae);E(re.$$.fragment,wt),wt.forEach(u),Ge.forEach(u),Je=g(ot),we=p(ot,"DIV",{class:!0,"data-svelte-h":!0}),ie(we)!=="svelte-15g459f"&&(we.textContent=ut),ot.forEach(u),$e=g(De),G=p(De,"DIV",{class:!0});var ct=S(G);le=p(ct,"DIV",{});var qt=S(le);ye=p(qt,"DIV",{class:!0,"data-svelte-h":!0}),ie(ye)!=="svelte-drjr5e"&&(ye.innerHTML=dt),Xe=g(qt),ne=p(qt,"H2",{class:!0});var Qt=S(ne);E(z.$$.fragment,Qt),Qt.forEach(u),qt.forEach(u),Te=g(ct),ke=p(ct,"DIV",{class:!0,"data-svelte-h":!0}),ie(ke)!=="svelte-td297u"&&(ke.textContent=mt),ct.forEach(u),Ke=g(De),J=p(De,"DIV",{class:!0});var Dt=S(J);K=p(Dt,"DIV",{});var Ct=S(K);oe=p(Ct,"DIV",{class:!0,"data-svelte-h":!0}),ie(oe)!=="svelte-1hrfvlf"&&(oe.innerHTML=ft),We=g(Ct),Ee=p(Ct,"H2",{class:!0});var Gt=S(Ee);E(X.$$.fragment,Gt),Gt.forEach(u),Ct.forEach(u),xe=g(Dt),ce=p(Dt,"DIV",{class:!0,"data-svelte-h":!0}),ie(ce)!=="svelte-19e5e9b"&&(ce.textContent=pt),Dt.forEach(u),Ze=g(De),ue=p(De,"DIV",{class:!0});var Et=S(ue);W=p(Et,"DIV",{});var It=S(W);Z=p(It,"DIV",{class:!0,"data-svelte-h":!0}),ie(Z)!=="svelte-10rzk0c"&&(Z.innerHTML=Ue),et=g(It),Ie=p(It,"H2",{class:!0});var zt=S(Ie);E(de.$$.fragment,zt),zt.forEach(u),It.forEach(u),je=g(Et),ee=p(Et,"DIV",{class:!0,"data-svelte-h":!0}),ie(ee)!=="svelte-462u5b"&&(ee.textContent=Oe),Et.forEach(u),De.forEach(u),tt=g(lt),me=p(lt,"DIV",{class:!0});var Rt=S(me);fe=p(Rt,"DIV",{class:!0});var St=S(fe);pe=p(St,"DIV",{class:!0});var ht=S(pe);qe=p(ht,"SPAN",{class:!0,"data-svelte-h":!0}),ie(qe)!=="svelte-l02b36"&&(qe.textContent=$t),y=g(ht),E(ve.$$.fragment,ht),yt=g(ht),Re=p(ht,"SPAN",{class:!0,"data-svelte-h":!0}),ie(Re)!=="svelte-18knsqr"&&(Re.textContent=kt),ht.forEach(u),xt=g(St),E(Be.$$.fragment,St),St.forEach(u),Pt=g(Rt),Le=p(Rt,"DIV",{class:!0});var Tt=S(Le);Se=p(Tt,"DIV",{class:!0});var gt=S(Se);at=p(gt,"SPAN",{class:!0,"data-svelte-h":!0}),ie(at)!=="svelte-1xyhdz4"&&(at.textContent=Lt),Nt=g(gt),E(rt.$$.fragment,gt),Ut=g(gt),nt=p(gt,"SPAN",{class:!0,"data-svelte-h":!0}),ie(nt)!=="svelte-8qj72p"&&(nt.textContent=Yt),gt.forEach(u),Ot=g(Tt),E(Ye.$$.fragment,Tt),Tt.forEach(u),Rt.forEach(u),lt.forEach(u),Bt=g(st),vt=p(st,"DIV",{class:!0});var Jt=S(vt);E(Qe.$$.fragment,Jt),Jt.forEach(u),st.forEach(u),it.forEach(u),this.h()},h(){m(a,"name","twitter:card"),m(a,"content","summary_large_image"),m(e,"name","twitter:site"),m(e,"content","@evidence_dev"),m(ge,"class","flex justify-between items-center"),m(ae,"class","kpi-value font-extrabold mt-0.5 text-gray-800"),m(we,"class","kpi-foot text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),m(te,"class","kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#1D5F60] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto transition-all hover:scale-[1.01] hover:shadow-md"),m(ye,"class","flex justify-between items-center"),m(ne,"class","kpi-value font-extrabold mt-0.5 text-gray-800"),m(ke,"class","kpi-foot text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),m(G,"class","kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#264773] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto transition-all hover:scale-[1.01] hover:shadow-md"),m(oe,"class","flex justify-between items-center"),m(Ee,"class","kpi-value font-extrabold mt-0.5 text-gray-800"),m(ce,"class","kpi-foot text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),m(J,"class","kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#7B8DA6] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto transition-all hover:scale-[1.01] hover:shadow-md"),m(Z,"class","flex justify-between items-center"),m(Ie,"class","kpi-value font-extrabold mt-0.5 text-gray-800"),m(ee,"class","kpi-foot text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),m(ue,"class","kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#7B8DA6] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto transition-all hover:scale-[1.01] hover:shadow-md"),m(V,"class","grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"),m(qe,"class","chart-title font-bold text-gray-700"),m(Re,"class","src-pill"),m(pe,"class","flex items-center gap-1.5 mb-1.5"),m(fe,"class","bg-white p-3.5 rounded-xl shadow-sm min-h-[260px] h-auto overflow-hidden flex flex-col justify-start"),m(at,"class","chart-title font-bold text-gray-700"),m(nt,"class","src-pill"),m(Se,"class","flex items-center gap-1.5 mb-1.5"),m(Le,"class","bg-white p-3.5 rounded-xl shadow-sm min-h-[260px] h-auto overflow-hidden flex flex-col justify-start"),m(me,"class","grid grid-cols-1 md:grid-cols-2 gap-4 mb-2.5"),m(Q,"class","flex flex-col gap-4 min-w-0"),m(vt,"class","min-w-0 h-full"),m(se,"class","grid grid-cols-1 lg:grid-cols-[4fr_1fr] gap-5 flex-1 min-h-0"),fa(se,"padding","1.75rem 8rem 3rem 8rem"),m(q,"class","cockpit-shell svelte-ud3sf4")},m(i,_){Fe&&Fe.m(i,_),x(i,t,_),bt.m(Pe.head,null),c(Pe.head,a),c(Pe.head,e),Ve&&Ve.m(Pe.head,null),c(Pe.head,s),x(i,o,_),A&&A.m(i,_),x(i,d,_),M&&M.m(i,_),x(i,n,_),H&&H.m(i,_),x(i,$,_),P&&P.m(i,_),x(i,h,_),N&&N.m(i,_),x(i,r,_),U&&U.m(i,_),x(i,_e,_),O&&O.m(i,_),x(i,R,_),B&&B.m(i,_),x(i,T,_),L&&L.m(i,_),x(i,k,_),x(i,q,_),C(F,q,null),c(q,Ce),c(q,se),c(se,Q),c(Q,V),c(V,te),c(te,he),c(he,ge),c(he,be),c(he,ae),C(re,ae,null),c(te,Je),c(te,we),c(V,$e),c(V,G),c(G,le),c(le,ye),c(le,Xe),c(le,ne),C(z,ne,null),c(G,Te),c(G,ke),c(V,Ke),c(V,J),c(J,K),c(K,oe),c(K,We),c(K,Ee),C(X,Ee,null),c(J,xe),c(J,ce),c(V,Ze),c(V,ue),c(ue,W),c(W,Z),c(W,et),c(W,Ie),C(de,Ie,null),c(ue,je),c(ue,ee),c(Q,tt),c(Q,me),c(me,fe),c(fe,pe),c(pe,qe),c(pe,y),C(ve,pe,null),c(pe,yt),c(pe,Re),c(fe,xt),C(Be,fe,null),c(me,Pt),c(me,Le),c(Le,Se),c(Se,at),c(Se,Nt),C(rt,Se,null),c(Se,Ut),c(Se,nt),c(Le,Ot),C(Ye,Le,null),c(se,Bt),c(se,vt),C(Qe,vt,null),jt=!0},p(i,_){typeof j<"u"&&j.title&&j.hide_title!==!0&&Fe.p(i,_),bt.p(i,_),typeof j=="object"&&Ve.p(i,_),i[0]?A?(A.p(i,_),_[0]&1&&f(A,1)):(A=ta(i),A.c(),f(A,1),A.m(d.parentNode,d)):A&&(Me(),w(A,1,1,()=>{A=null}),Ae()),i[1]?M?(M.p(i,_),_[0]&2&&f(M,1)):(M=aa(i),M.c(),f(M,1),M.m(n.parentNode,n)):M&&(Me(),w(M,1,1,()=>{M=null}),Ae()),i[2]?H?(H.p(i,_),_[0]&4&&f(H,1)):(H=ra(i),H.c(),f(H,1),H.m($.parentNode,$)):H&&(Me(),w(H,1,1,()=>{H=null}),Ae()),i[3]?P?(P.p(i,_),_[0]&8&&f(P,1)):(P=na(i),P.c(),f(P,1),P.m(h.parentNode,h)):P&&(Me(),w(P,1,1,()=>{P=null}),Ae()),i[4]?N?(N.p(i,_),_[0]&16&&f(N,1)):(N=ia(i),N.c(),f(N,1),N.m(r.parentNode,r)):N&&(Me(),w(N,1,1,()=>{N=null}),Ae()),i[5]?U?(U.p(i,_),_[0]&32&&f(U,1)):(U=sa(i),U.c(),f(U,1),U.m(_e.parentNode,_e)):U&&(Me(),w(U,1,1,()=>{U=null}),Ae()),i[6]?O?(O.p(i,_),_[0]&64&&f(O,1)):(O=la(i),O.c(),f(O,1),O.m(R.parentNode,R)):O&&(Me(),w(O,1,1,()=>{O=null}),Ae()),i[7]?B?(B.p(i,_),_[0]&128&&f(B,1)):(B=oa(i),B.c(),f(B,1),B.m(T.parentNode,T)):B&&(Me(),w(B,1,1,()=>{B=null}),Ae()),i[8]?L?(L.p(i,_),_[0]&256&&f(L,1)):(L=ca(i),L.c(),f(L,1),L.m(k.parentNode,k)):L&&(Me(),w(L,1,1,()=>{L=null}),Ae());const it={};_[0]&515|_[2]&256&&(it.$$scope={dirty:_,ctx:i}),F.$set(it);const st={};_[0]&8&&(st.data=i[3]),re.$set(st);const lt={};_[0]&4&&(lt.data=i[2]),z.$set(lt);const De={};_[0]&16&&(De.data=i[4]),X.$set(De);const ot={};_[0]&32&&(ot.data=i[5]),de.$set(ot);const Ge={};_[0]&64&&(Ge.data=i[6]),_[2]&256&&(Ge.$$scope={dirty:_,ctx:i}),Be.$set(Ge);const wt={};_[0]&128&&(wt.data=i[7]),Ye.$set(wt);const ct={};_[0]&256&&(ct.summaryData=i[8]),Qe.$set(ct)},i(i){jt||(f(A),f(M),f(H),f(P),f(N),f(U),f(O),f(B),f(L),f(F.$$.fragment,i),f(re.$$.fragment,i),f(z.$$.fragment,i),f(X.$$.fragment,i),f(de.$$.fragment,i),f(ve.$$.fragment,i),f(Be.$$.fragment,i),f(rt.$$.fragment,i),f(Ye.$$.fragment,i),f(Qe.$$.fragment,i),jt=!0)},o(i){w(A),w(M),w(H),w(P),w(N),w(U),w(O),w(B),w(L),w(F.$$.fragment,i),w(re.$$.fragment,i),w(z.$$.fragment,i),w(X.$$.fragment,i),w(de.$$.fragment,i),w(ve.$$.fragment,i),w(Be.$$.fragment,i),w(rt.$$.fragment,i),w(Ye.$$.fragment,i),w(Qe.$$.fragment,i),jt=!1},d(i){i&&(u(t),u(o),u(d),u(n),u($),u(h),u(r),u(_e),u(R),u(T),u(k),u(q)),Fe&&Fe.d(i),bt.d(i),u(a),u(e),Ve&&Ve.d(i),u(s),A&&A.d(i),M&&M.d(i),H&&H.d(i),P&&P.d(i),N&&N.d(i),U&&U.d(i),O&&O.d(i),B&&B.d(i),L&&L.d(i),D(F),D(re),D(z),D(X),D(de),D(ve),D(Be),D(rt),D(Ye),D(Qe)}}}const j={title:"Operations & Catalog Analytics"};function At(l){const t=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return`${l.getDate()} ${t[l.getMonth()]} ${l.getFullYear()}`}function Qa(l,t){const a=new Date(t+"T00:00:00"),e=At(a);if(l==="mtd"){const s=new Date(a.getFullYear(),a.getMonth(),1);return`${At(s)} - ${e}`}if(l==="qtd"){const s=Math.floor(a.getMonth()/3)*3,o=new Date(a.getFullYear(),s,1);return`${At(o)} - ${e}`}if(l==="ytd"){const s=new Date(a.getFullYear(),0,1);return`${At(s)} - ${e}`}return`All Time - ${e}`}function Ga(l,t,a){let e,s,o;Xt(l,Ta,y=>a(51,s=y)),Xt(l,ea,y=>a(56,o=y));let{data:d}=t,{data:n={},customFormattingSettings:$,__db:h,inputs:r}=d;va(ea,o="dcaa3d1cfc44106aedf7c7de69b52d92",o);let _e=Ea(Ca(r));ha(_e.subscribe(y=>a(13,r=y))),ga(Sa,{getCustomFormats:()=>$.customFormats||[]});const R=(y,ve)=>Va(h.query,y,{query_name:ve});Ia(R),s.params,Kt(()=>!0);let T={initialData:void 0,initialError:void 0},k=Y`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${r.region.value} or (select null where 0) in ${r.region.value} or cast(region_id as text) in ${r.region.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(business_unit_id as int)`,q=`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${r.region.value} or (select null where 0) in ${r.region.value} or cast(region_id as text) in ${r.region.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(business_unit_id as int)`;n.bu_list_data&&(n.bu_list_data instanceof Error?T.initialError=n.bu_list_data:T.initialData=n.bu_list_data,n.bu_list_columns&&(T.knownColumns=n.bu_list_columns));let F,Ce=!1;const se=He.createReactive({callback:y=>{a(0,F=y)},execFn:R},{id:"bu_list",...T});se(q,{noResolve:k,...T}),globalThis[Symbol.for("bu_list")]={get value(){return F}};let Q={initialData:void 0,initialError:void 0},V=Y`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${r.business_unit.value} or (select null where 0) in ${r.business_unit.value} or cast(business_unit_id as text) in ${r.business_unit.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(region_id as int)`,te=`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${r.business_unit.value} or (select null where 0) in ${r.business_unit.value} or cast(business_unit_id as text) in ${r.business_unit.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(region_id as int)`;n.region_list_data&&(n.region_list_data instanceof Error?Q.initialError=n.region_list_data:Q.initialData=n.region_list_data,n.region_list_columns&&(Q.knownColumns=n.region_list_columns));let he,ge=!1;const _t=He.createReactive({callback:y=>{a(1,he=y)},execFn:R},{id:"region_list",...Q});_t(te,{noResolve:V,...Q}),globalThis[Symbol.for("region_list")]={get value(){return he}};let be={initialData:void 0,initialError:void 0},ae=Y`select count(distinct project_id) as active_projects
from analytics.dim_projects
where is_active = true`,re=`select count(distinct project_id) as active_projects
from analytics.dim_projects
where is_active = true`;n.kpi_active_projects_data&&(n.kpi_active_projects_data instanceof Error?be.initialError=n.kpi_active_projects_data:be.initialData=n.kpi_active_projects_data,n.kpi_active_projects_columns&&(be.knownColumns=n.kpi_active_projects_columns));let Je,we=!1;const ut=He.createReactive({callback:y=>{a(2,Je=y)},execFn:R},{id:"kpi_active_projects",...be});ut(re,{noResolve:ae,...be}),globalThis[Symbol.for("kpi_active_projects")]={get value(){return Je}};let $e={initialData:void 0,initialError:void 0},G=Y`select
    coalesce(count(case when is_active = false then 1 end) * 1.0 / nullif(count(*), 0), 0) as completion_rate
from analytics.dim_projects
where created_at >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date`,le=`select
    coalesce(count(case when is_active = false then 1 end) * 1.0 / nullif(count(*), 0), 0) as completion_rate
from analytics.dim_projects
where created_at >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date`;n.kpi_completion_rate_data&&(n.kpi_completion_rate_data instanceof Error?$e.initialError=n.kpi_completion_rate_data:$e.initialData=n.kpi_completion_rate_data,n.kpi_completion_rate_columns&&($e.knownColumns=n.kpi_completion_rate_columns));let ye,dt=!1;const Xe=He.createReactive({callback:y=>{a(3,ye=y)},execFn:R},{id:"kpi_completion_rate",...$e});Xe(le,{noResolve:G,...$e}),globalThis[Symbol.for("kpi_completion_rate")]={get value(){return ye}};let ne={initialData:void 0,initialError:void 0},z=Y`select avg(price) as avg_price
from analytics.dim_products`,Te=`select avg(price) as avg_price
from analytics.dim_products`;n.kpi_total_catalog_value_data&&(n.kpi_total_catalog_value_data instanceof Error?ne.initialError=n.kpi_total_catalog_value_data:ne.initialData=n.kpi_total_catalog_value_data,n.kpi_total_catalog_value_columns&&(ne.knownColumns=n.kpi_total_catalog_value_columns));let ke,mt=!1;const Ke=He.createReactive({callback:y=>{a(4,ke=y)},execFn:R},{id:"kpi_total_catalog_value",...ne});Ke(Te,{noResolve:z,...ne}),globalThis[Symbol.for("kpi_total_catalog_value")]={get value(){return ke}};let J={initialData:void 0,initialError:void 0},K=Y`select count(*) as total_variants
from analytics.dim_products`,oe=`select count(*) as total_variants
from analytics.dim_products`;n.kpi_total_variants_data&&(n.kpi_total_variants_data instanceof Error?J.initialError=n.kpi_total_variants_data:J.initialData=n.kpi_total_variants_data,n.kpi_total_variants_columns&&(J.knownColumns=n.kpi_total_variants_columns));let ft,We=!1;const Ee=He.createReactive({callback:y=>{a(5,ft=y)},execFn:R},{id:"kpi_total_variants",...J});Ee(oe,{noResolve:K,...J}),globalThis[Symbol.for("kpi_total_variants")]={get value(){return ft}};let X={initialData:void 0,initialError:void 0},xe=Y`select
    project_number,
    project_name,
    company_name,
    case when is_active = true then '🟢 Active' else '⚪ Completed' end as status
from analytics.dim_projects
where created_at >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date
order by status asc, project_name asc`,ce=`select
    project_number,
    project_name,
    company_name,
    case when is_active = true then '🟢 Active' else '⚪ Completed' end as status
from analytics.dim_projects
where created_at >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date
order by status asc, project_name asc`;n.detailed_projects_data&&(n.detailed_projects_data instanceof Error?X.initialError=n.detailed_projects_data:X.initialData=n.detailed_projects_data,n.detailed_projects_columns&&(X.knownColumns=n.detailed_projects_columns));let pt,Ze=!1;const ue=He.createReactive({callback:y=>{a(6,pt=y)},execFn:R},{id:"detailed_projects",...X});ue(ce,{noResolve:xe,...X}),globalThis[Symbol.for("detailed_projects")]={get value(){return pt}};let W={initialData:void 0,initialError:void 0},Z=Y`select
    vendor,
    avg(price) as average_price
from analytics.dim_products
where created_at >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date
group by all
order by average_price desc`,Ue=`select
    vendor,
    avg(price) as average_price
from analytics.dim_products
where created_at >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date
group by all
order by average_price desc`;n.vendor_matrix_data&&(n.vendor_matrix_data instanceof Error?W.initialError=n.vendor_matrix_data:W.initialData=n.vendor_matrix_data,n.vendor_matrix_columns&&(W.knownColumns=n.vendor_matrix_columns));let et,Ie=!1;const de=He.createReactive({callback:y=>{a(7,et=y)},execFn:R},{id:"vendor_matrix",...W});de(Ue,{noResolve:Z,...W}),globalThis[Symbol.for("vendor_matrix")]={get value(){return et}};let je={initialData:void 0,initialError:void 0},ee=Y`select
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then total_ar_overdue else 0 end), 0) as total_ar_overdue,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then overdue_invoices_count else 0 end), 0) as overdue_invoices_count,
    coalesce(sum(stalled_deals_count), 0) as stalled_deals_count,
    coalesce(sum(stalled_deals_amount), 0) as stalled_deals_amount,
    coalesce(sum(wip_value), 0) as wip_value
from analytics.fct_executive_cockpit
where month_date >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= current_date
and ('%' in ${r.business_unit.value} or (select null where 0) in ${r.business_unit.value} or cast(business_unit_id as text) in ${r.business_unit.value})
and ('%' in ${r.region.value} or (select null where 0) in ${r.region.value} or cast(region_id as text) in ${r.region.value})`,Oe=`select
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then total_ar_overdue else 0 end), 0) as total_ar_overdue,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then overdue_invoices_count else 0 end), 0) as overdue_invoices_count,
    coalesce(sum(stalled_deals_count), 0) as stalled_deals_count,
    coalesce(sum(stalled_deals_amount), 0) as stalled_deals_amount,
    coalesce(sum(wip_value), 0) as wip_value
from analytics.fct_executive_cockpit
where month_date >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= current_date
and ('%' in ${r.business_unit.value} or (select null where 0) in ${r.business_unit.value} or cast(business_unit_id as text) in ${r.business_unit.value})
and ('%' in ${r.region.value} or (select null where 0) in ${r.region.value} or cast(region_id as text) in ${r.region.value})`;n.cockpit_summary_data&&(n.cockpit_summary_data instanceof Error?je.initialError=n.cockpit_summary_data:je.initialData=n.cockpit_summary_data,n.cockpit_summary_columns&&(je.knownColumns=n.cockpit_summary_columns));let tt,me=!1;const fe=He.createReactive({callback:y=>{a(8,tt=y)},execFn:R},{id:"cockpit_summary",...je});fe(Oe,{noResolve:ee,...je}),globalThis[Symbol.for("cockpit_summary")]={get value(){return tt}};const pe=new Date().toISOString().slice(0,10);let qe="ytd";function $t(y){const ve=y.endsWith("/")?y:y+"/",Re=new URLSearchParams(window.location.search).toString().replace(/%2C/g,","),kt=Re?`?${Re}`:"";return(typeof Ht=="function"?Ht(ve):ve)+kt}return Kt(()=>{localStorage.setItem("evidence-theme","light"),document.documentElement.setAttribute("data-theme","light")}),l.$$set=y=>{"data"in y&&a(11,d=y.data)},l.$$.update=()=>{l.$$.dirty[0]&2048&&a(12,{data:n={},customFormattingSettings:$,__db:h}=d,n),l.$$.dirty[0]&4096&&Ra.set(Object.keys(n).length>0),l.$$.dirty[1]&1048576&&s.params,l.$$.dirty[0]&8192&&a(15,k=Y`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${r.region.value} or (select null where 0) in ${r.region.value} or cast(region_id as text) in ${r.region.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(business_unit_id as int)`),l.$$.dirty[0]&8192&&a(16,q=`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${r.region.value} or (select null where 0) in ${r.region.value} or cast(region_id as text) in ${r.region.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(business_unit_id as int)`),l.$$.dirty[0]&245760&&(k||!Ce?k||(se(q,{noResolve:k,...T}),a(17,Ce=!0)):se(q,{noResolve:k})),l.$$.dirty[0]&8192&&a(19,V=Y`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${r.business_unit.value} or (select null where 0) in ${r.business_unit.value} or cast(business_unit_id as text) in ${r.business_unit.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(region_id as int)`),l.$$.dirty[0]&8192&&a(20,te=`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${r.business_unit.value} or (select null where 0) in ${r.business_unit.value} or cast(business_unit_id as text) in ${r.business_unit.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(region_id as int)`),l.$$.dirty[0]&3932160&&(V||!ge?V||(_t(te,{noResolve:V,...Q}),a(21,ge=!0)):_t(te,{noResolve:V})),l.$$.dirty[0]&62914560&&(ae||!we?ae||(ut(re,{noResolve:ae,...be}),a(25,we=!0)):ut(re,{noResolve:ae})),l.$$.dirty[0]&8192&&a(27,G=Y`select
    coalesce(count(case when is_active = false then 1 end) * 1.0 / nullif(count(*), 0), 0) as completion_rate
from analytics.dim_projects
where created_at >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date`),l.$$.dirty[0]&8192&&a(28,le=`select
    coalesce(count(case when is_active = false then 1 end) * 1.0 / nullif(count(*), 0), 0) as completion_rate
from analytics.dim_projects
where created_at >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date`),l.$$.dirty[0]&1006632960&&(G||!dt?G||(Xe(le,{noResolve:G,...$e}),a(29,dt=!0)):Xe(le,{noResolve:G})),l.$$.dirty[0]&1073741824|l.$$.dirty[1]&7&&(z||!mt?z||(Ke(Te,{noResolve:z,...ne}),a(33,mt=!0)):Ke(Te,{noResolve:z})),l.$$.dirty[1]&120&&(K||!We?K||(Ee(oe,{noResolve:K,...J}),a(37,We=!0)):Ee(oe,{noResolve:K})),l.$$.dirty[0]&8192&&a(39,xe=Y`select
    project_number,
    project_name,
    company_name,
    case when is_active = true then '🟢 Active' else '⚪ Completed' end as status
from analytics.dim_projects
where created_at >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date
order by status asc, project_name asc`),l.$$.dirty[0]&8192&&a(40,ce=`select
    project_number,
    project_name,
    company_name,
    case when is_active = true then '🟢 Active' else '⚪ Completed' end as status
from analytics.dim_projects
where created_at >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date
order by status asc, project_name asc`),l.$$.dirty[1]&1920&&(xe||!Ze?xe||(ue(ce,{noResolve:xe,...X}),a(41,Ze=!0)):ue(ce,{noResolve:xe})),l.$$.dirty[0]&8192&&a(43,Z=Y`select
    vendor,
    avg(price) as average_price
from analytics.dim_products
where created_at >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date
group by all
order by average_price desc`),l.$$.dirty[0]&8192&&a(44,Ue=`select
    vendor,
    avg(price) as average_price
from analytics.dim_products
where created_at >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and created_at <= current_date
group by all
order by average_price desc`),l.$$.dirty[1]&30720&&(Z||!Ie?Z||(de(Ue,{noResolve:Z,...W}),a(45,Ie=!0)):de(Ue,{noResolve:Z})),l.$$.dirty[0]&8192&&a(47,ee=Y`select
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then total_ar_overdue else 0 end), 0) as total_ar_overdue,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then overdue_invoices_count else 0 end), 0) as overdue_invoices_count,
    coalesce(sum(stalled_deals_count), 0) as stalled_deals_count,
    coalesce(sum(stalled_deals_amount), 0) as stalled_deals_amount,
    coalesce(sum(wip_value), 0) as wip_value
from analytics.fct_executive_cockpit
where month_date >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= current_date
and ('%' in ${r.business_unit.value} or (select null where 0) in ${r.business_unit.value} or cast(business_unit_id as text) in ${r.business_unit.value})
and ('%' in ${r.region.value} or (select null where 0) in ${r.region.value} or cast(region_id as text) in ${r.region.value})`),l.$$.dirty[0]&8192&&a(48,Oe=`select
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then total_ar_overdue else 0 end), 0) as total_ar_overdue,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then overdue_invoices_count else 0 end), 0) as overdue_invoices_count,
    coalesce(sum(stalled_deals_count), 0) as stalled_deals_count,
    coalesce(sum(stalled_deals_amount), 0) as stalled_deals_amount,
    coalesce(sum(wip_value), 0) as wip_value
from analytics.fct_executive_cockpit
where month_date >= case
    when '${r.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${r.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${r.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= current_date
and ('%' in ${r.business_unit.value} or (select null where 0) in ${r.business_unit.value} or cast(business_unit_id as text) in ${r.business_unit.value})
and ('%' in ${r.region.value} or (select null where 0) in ${r.region.value} or cast(region_id as text) in ${r.region.value})`),l.$$.dirty[1]&491520&&(ee||!me?ee||(fe(Oe,{noResolve:ee,...je}),a(49,me=!0)):fe(Oe,{noResolve:ee})),l.$$.dirty[0]&8192&&a(50,qe=(r==null?void 0:r.time_filter)||"ytd"),l.$$.dirty[1]&524288&&a(9,e=Qa(qe,pe))},a(23,ae=Y`select count(distinct project_id) as active_projects
from analytics.dim_projects
where is_active = true`),a(24,re=`select count(distinct project_id) as active_projects
from analytics.dim_projects
where is_active = true`),a(31,z=Y`select avg(price) as avg_price
from analytics.dim_products`),a(32,Te=`select avg(price) as avg_price
from analytics.dim_products`),a(35,K=Y`select count(*) as total_variants
from analytics.dim_products`),a(36,oe=`select count(*) as total_variants
from analytics.dim_products`),[F,he,Je,ye,ke,ft,pt,et,tt,e,$t,d,n,r,T,k,q,Ce,Q,V,te,ge,be,ae,re,we,$e,G,le,dt,ne,z,Te,mt,J,K,oe,We,X,xe,ce,Ze,W,Z,Ue,Ie,je,ee,Oe,me,qe,s]}class ir extends wa{constructor(t){super(),$a(this,t,Ga,Ya,ma,{data:11},null,[-1,-1,-1])}}export{ir as component};
