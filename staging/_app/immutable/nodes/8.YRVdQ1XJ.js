import{s as Sa,S as za,l as Ca,T as cn,n as Te,G as Ya,v as mn,d as m,D as Ge,w as fn,x as hn,y as vn,i as M,a as o,b as f,e as h,r as $,t as ne,c as p,g as ae,k as v,u as se,j as y,J as ea,U as bn,E as gn,z as Ua,h as pn,f as ta,m as yn,o as wn,p as kn,q as Xa}from"../chunks/scheduler.BlCjN36a.js";import{S as Ea,i as qa,t as D,a as x,d as L,e as Et,m as R,c as H,b as N,g as qt}from"../chunks/index.DLOE90la.js";import{d as Ga,e as xn,f as $n,D as Cn,V as Nt,C as ka,a as Dn,g as Sn,Q as Tt,b as En,G as qn,c as Wa,B as aa}from"../chunks/DemoDisclaimer.BSD4jUIB.js";import{p as In,m as Tn,g as An,n as xa,t as Jt,q as Fn,r as Mn,j as Za,e as Kt}from"../chunks/VennDiagram.svelte_svelte_type_style_lang.BHi7G8VC.js";import{w as jn}from"../chunks/entry.C1VwsEU4.js";import{e as Vn,s as Pn,Q as It,p as Ln,a as na,r as Ja,C as Rn}from"../chunks/inferColumnTypes.58G3N04P.js";import{h as Ie}from"../chunks/setTrackProxy.Cyfckp0w.js";import{p as Hn}from"../chunks/stores.BXITGlrh.js";import{p as Nn}from"../chunks/profile.BW8tN6E9.js";function On(s,e,t){let n,l,r,_,u,b,C,d,E,S,a,q,w,I,O,B,Y=Te,Q=()=>(Y(),Y=Ya(n,c=>t(44,B=c)),n),j,U=Te,G=()=>(U(),U=Ya(l,c=>t(45,j=c)),l),k;s.$$.on_destroy.push(()=>Y()),s.$$.on_destroy.push(()=>U());let P=za(In);Ca(s,P,c=>t(46,k=c));let be=za(Tn);const{resolveColor:Z}=An();let{y:A=void 0}=e;const F=!!A;let{y2:T=void 0}=e;const we=!!T;let{series:W=void 0}=e;const Re=!!W;let{options:K=void 0}=e,{name:X=void 0}=e,{lineColor:J=void 0}=e,{lineWidth:ke=2}=e,{lineType:Oe="solid"}=e,{lineOpacity:Me=void 0}=e,{markers:ee=!1}=e,{markerShape:re="circle"}=e,{markerSize:Ae=8}=e,{labels:le=!1}=e,{labelSize:Se=11}=e,{labelPosition:Ee="top"}=e,{labelColor:ie=void 0}=e,{labelFmt:xe=void 0}=e,ve;xe&&(ve=xa(xe));let{yLabelFmt:je=void 0}=e,He;je&&(He=xa(je));let{y2LabelFmt:ge=void 0}=e,te;ge&&(te=xa(ge));let{y2SeriesType:oe=void 0}=e,{showAllLabels:qe=!1}=e,{handleMissing:Ve="gap"}=e,{step:$e=!1}=e,{stepPosition:Ce="end"}=e,{seriesOrder:We=void 0}=e,{seriesLabelFmt:De=void 0}=e;const At={above:"top",below:"bottom",middle:"inside"},V={above:"right",below:"left",middle:"inside"};let pe=u?"right":"top";return cn(()=>{be.update(c=>{if(u)c.yAxis={...c.yAxis,...O.xAxis},c.xAxis={...c.xAxis,...O.yAxis};else if(c.yAxis[0]={...c.yAxis[0],...O.yAxis},c.xAxis={...c.xAxis,...O.xAxis},T&&(c.yAxis[1]={...c.yAxis[1],show:!0},["line","bar","scatter"].includes(oe)))for(let Fe=0;Fe<E;Fe++)c.series[d+Fe].type=oe;return le&&(c.axisPointer={triggerEmphasis:!1}),c})}),s.$$set=c=>{"y"in c&&t(3,A=c.y),"y2"in c&&t(4,T=c.y2),"series"in c&&t(5,W=c.series),"options"in c&&t(12,K=c.options),"name"in c&&t(6,X=c.name),"lineColor"in c&&t(13,J=c.lineColor),"lineWidth"in c&&t(14,ke=c.lineWidth),"lineType"in c&&t(15,Oe=c.lineType),"lineOpacity"in c&&t(16,Me=c.lineOpacity),"markers"in c&&t(7,ee=c.markers),"markerShape"in c&&t(17,re=c.markerShape),"markerSize"in c&&t(18,Ae=c.markerSize),"labels"in c&&t(8,le=c.labels),"labelSize"in c&&t(19,Se=c.labelSize),"labelPosition"in c&&t(9,Ee=c.labelPosition),"labelColor"in c&&t(20,ie=c.labelColor),"labelFmt"in c&&t(21,xe=c.labelFmt),"yLabelFmt"in c&&t(22,je=c.yLabelFmt),"y2LabelFmt"in c&&t(23,ge=c.y2LabelFmt),"y2SeriesType"in c&&t(24,oe=c.y2SeriesType),"showAllLabels"in c&&t(10,qe=c.showAllLabels),"handleMissing"in c&&t(25,Ve=c.handleMissing),"step"in c&&t(11,$e=c.step),"stepPosition"in c&&t(26,Ce=c.stepPosition),"seriesOrder"in c&&t(27,We=c.seriesOrder),"seriesLabelFmt"in c&&t(28,De=c.seriesLabelFmt)},s.$$.update=()=>{if(s.$$.dirty[0]&8192&&Q(t(1,n=Z(J))),s.$$.dirty[0]&128&&t(7,ee=Jt(ee)),s.$$.dirty[0]&256&&t(8,le=Jt(le)),s.$$.dirty[0]&1048576&&G(t(0,l=Z(ie))),s.$$.dirty[0]&1024&&t(10,qe=Jt(qe)),s.$$.dirty[0]&2048&&t(11,$e=Jt($e)),s.$$.dirty[1]&32768&&t(41,r=k.data),s.$$.dirty[1]&32768&&t(40,_=k.x),s.$$.dirty[0]&8|s.$$.dirty[1]&32768&&t(3,A=F?A:k.y),s.$$.dirty[0]&16|s.$$.dirty[1]&32768&&t(4,T=we?T:k.y2),s.$$.dirty[1]&32768&&t(34,u=k.swapXY),s.$$.dirty[1]&32768&&t(43,b=k.yFormat),s.$$.dirty[1]&32768&&t(42,C=k.y2Format),s.$$.dirty[1]&32768&&t(32,d=k.yCount),s.$$.dirty[1]&32768&&t(33,E=k.y2Count),s.$$.dirty[1]&32768&&t(35,S=k.xType),s.$$.dirty[1]&32768&&t(38,a=k.xMismatch),s.$$.dirty[1]&32768&&t(37,q=k.columnSummary),s.$$.dirty[0]&32|s.$$.dirty[1]&32768&&t(5,W=Re?W:k.series),s.$$.dirty[0]&104|s.$$.dirty[1]&1600)if(!W&&typeof A!="object")t(6,X=X??Fn(A,q[A].title));else try{t(41,r=Ga(r,_,A,W))}catch(c){console.warn("Failed to complete data",{e:c}),t(41,r=[])}if(s.$$.dirty[0]&33554472|s.$$.dirty[1]&1536&&Ve==="zero")try{t(41,r=Ga(r,_,A,W,!0))}catch(c){console.warn("Failed to complete data",{e:c}),t(41,r=[])}s.$$.dirty[0]&512|s.$$.dirty[1]&8&&t(9,Ee=(u?V[Ee]:At[Ee])??pe),s.$$.dirty[0]&1712312192|s.$$.dirty[1]&30735&&t(39,w={type:"line",label:{show:le,formatter(c){return c.value[u?0:1]===0?"":Mn(c.value[u?0:1],[He??ve??b,te??ve??C][xn(c.componentIndex,d,E)])},fontSize:Se,color:j,position:Ee,padding:3},labelLayout:{hideOverlap:!qe},connectNulls:Ve==="connect",emphasis:{focus:"series",endLabel:{show:!1},lineStyle:{opacity:1,width:3}},lineStyle:{width:parseInt(ke),type:Oe,opacity:Me},itemStyle:{color:B,opacity:Me},showSymbol:le||ee,symbol:re,symbolSize:le&&!ee?0:Ae,step:$e?Ce:!1}),s.$$.dirty[0]&402653304|s.$$.dirty[1]&1992&&t(36,I=$n(r,_,A,W,u,w,X,a,q,We,void 0,void 0,T,De)),s.$$.dirty[1]&32&&be.update(c=>(c.series.push(...I),c.legend.data.push(...I.map(Fe=>Fe.name.toString())),c)),s.$$.dirty[0]&4096&&K&&be.update(c=>({...c,...K})),s.$$.dirty[1]&16&&(O={yAxis:{boundaryGap:["0%","1%"]},xAxis:{boundaryGap:[S==="time"?"2%":"0%","2%"]}})},[l,n,P,A,T,W,X,ee,le,Ee,qe,$e,K,J,ke,Oe,Me,re,Ae,Se,ie,xe,je,ge,oe,Ve,Ce,We,De,ve,He,te,d,E,u,S,I,q,a,w,_,r,C,b,B,j,k]}class Da extends Ea{constructor(e){super(),qa(this,e,On,null,Sa,{y:3,y2:4,series:5,options:12,name:6,lineColor:13,lineWidth:14,lineType:15,lineOpacity:16,markers:7,markerShape:17,markerSize:18,labels:8,labelSize:19,labelPosition:9,labelColor:20,labelFmt:21,yLabelFmt:22,y2LabelFmt:23,y2SeriesType:24,showAllLabels:10,handleMissing:25,step:11,stepPosition:26,seriesOrder:27,seriesLabelFmt:28},null,[-1,-1])}}function Qa(s,e,t){const n=s.slice();n[12]=e[t],n[16]=t;const l=Number(n[12].avg_days)||0;n[13]=l;const r=Math.max(4,Math.min(100,n[13]/n[6]*100));return n[14]=r,n}const Bn=s=>({}),Ka=s=>({});function en(s){let e,t,n,l=Math.round(Number(s[4].avg_days)||0)+"",r,_,u,b=s[4].business_unit+"",C,d;return{c(){e=v("div"),t=se("Fastest: "),n=v("b"),r=se(l),_=se("d"),u=se(" ("),C=se(b),d=se(")"),this.h()},l(E){e=h(E,"DIV",{class:!0});var S=$(e);t=ne(S,"Fastest: "),n=h(S,"B",{style:!0,class:!0});var a=$(n);r=ne(a,l),_=ne(a,"d"),a.forEach(m),u=ne(S," ("),C=ne(S,b),d=ne(S,")"),S.forEach(m),this.h()},h(){ea(n,"color","#0d9488"),f(n,"class","svelte-1tvmdou"),f(e,"class","stat-pill svelte-1tvmdou")},m(E,S){M(E,e,S),o(e,t),o(e,n),o(n,r),o(n,_),o(e,u),o(e,C),o(e,d)},p(E,S){S&16&&l!==(l=Math.round(Number(E[4].avg_days)||0)+"")&&Ge(r,l),S&16&&b!==(b=E[4].business_unit+"")&&Ge(C,b)},d(E){E&&m(e)}}}function zn(s){let e,t=Za(s[2]),n=[];for(let l=0;l<t.length;l+=1)n[l]=an(Qa(s,t,l));return{c(){e=v("div");for(let l=0;l<n.length;l+=1)n[l].c();this.h()},l(l){e=h(l,"DIV",{class:!0});var r=$(e);for(let _=0;_<n.length;_+=1)n[_].l(r);r.forEach(m),this.h()},h(){f(e,"class","bars svelte-1tvmdou")},m(l,r){M(l,e,r);for(let _=0;_<n.length;_+=1)n[_]&&n[_].m(e,null)},p(l,r){if(r&76){t=Za(l[2]);let _;for(_=0;_<t.length;_+=1){const u=Qa(l,t,_);n[_]?n[_].p(u,r):(n[_]=an(u),n[_].c(),n[_].m(e,null))}for(;_<n.length;_+=1)n[_].d(1);n.length=t.length}},d(l){l&&m(e),bn(n,l)}}}function Yn(s){let e,t="No cycle time data for selected filters";return{c(){e=v("div"),e.textContent=t,this.h()},l(n){e=h(n,"DIV",{class:!0,"data-svelte-h":!0}),ae(e)!=="svelte-1ly12ud"&&(e.textContent=t),this.h()},h(){f(e,"class","empty svelte-1tvmdou")},m(n,l){M(n,e,l)},p:Te,d(n){n&&m(e)}}}function tn(s){let e,t=s[12].business_unit+"",n,l,r=s[13].toFixed(1)+"",_,u;return{c(){e=v("div"),n=se(t),l=se(": "),_=se(r),u=se(" days avg"),this.h()},l(b){e=h(b,"DIV",{class:!0});var C=$(e);n=ne(C,t),l=ne(C,": "),_=ne(C,r),u=ne(C," days avg"),C.forEach(m),this.h()},h(){f(e,"class","tip svelte-1tvmdou")},m(b,C){M(b,e,C),o(e,n),o(e,l),o(e,_),o(e,u)},p(b,C){C&4&&t!==(t=b[12].business_unit+"")&&Ge(n,t),C&4&&r!==(r=b[13].toFixed(1)+"")&&Ge(_,r)},d(b){b&&m(e)}}}function an(s){let e,t,n=s[12].business_unit+"",l,r,_,u,b,C,d,E,S=Math.round(s[13])+"",a,q,w,I="days",O,B,Y,Q,j=s[3]===s[16]&&tn(s);function U(){return s[10](s[16])}return{c(){e=v("div"),t=v("span"),l=se(n),_=y(),u=v("div"),b=v("div"),C=y(),d=v("div"),E=v("span"),a=se(S),q=y(),w=v("span"),w.textContent=I,O=y(),j&&j.c(),B=y(),this.h()},l(G){e=h(G,"DIV",{class:!0,role:!0});var k=$(e);t=h(k,"SPAN",{class:!0,title:!0});var P=$(t);l=ne(P,n),P.forEach(m),_=p(k),u=h(k,"DIV",{class:!0});var be=$(u);b=h(be,"DIV",{class:!0,style:!0}),$(b).forEach(m),be.forEach(m),C=p(k),d=h(k,"DIV",{class:!0});var Z=$(d);E=h(Z,"SPAN",{});var A=$(E);a=ne(A,S),A.forEach(m),q=p(Z),w=h(Z,"SPAN",{class:!0,"data-svelte-h":!0}),ae(w)!=="svelte-a2jbhf"&&(w.textContent=I),Z.forEach(m),O=p(k),j&&j.l(k),B=p(k),k.forEach(m),this.h()},h(){f(t,"class","bu-name svelte-1tvmdou"),f(t,"title",r=s[12].business_unit),f(b,"class","fill-bar svelte-1tvmdou"),ea(b,"width",s[14]+"%"),f(u,"class","track svelte-1tvmdou"),f(w,"class","days-pill svelte-1tvmdou"),f(d,"class","val-col svelte-1tvmdou"),f(e,"class","bar-row svelte-1tvmdou"),f(e,"role","listitem")},m(G,k){M(G,e,k),o(e,t),o(t,l),o(e,_),o(e,u),o(u,b),o(e,C),o(e,d),o(d,E),o(E,a),o(d,q),o(d,w),o(e,O),j&&j.m(e,null),o(e,B),Y||(Q=[Ua(e,"mouseenter",U),Ua(e,"mouseleave",s[11])],Y=!0)},p(G,k){s=G,k&4&&n!==(n=s[12].business_unit+"")&&Ge(l,n),k&4&&r!==(r=s[12].business_unit)&&f(t,"title",r),k&68&&ea(b,"width",s[14]+"%"),k&4&&S!==(S=Math.round(s[13])+"")&&Ge(a,S),s[3]===s[16]?j?j.p(s,k):(j=tn(s),j.c(),j.m(e,B)):j&&(j.d(1),j=null)},d(G){G&&m(e),j&&j.d(),Y=!1,gn(Q)}}}function Un(s){let e,t,n,l,r,_,u,b,C,d,E,S,a,q=s[5].toFixed(1)+"",w,I,O,B,Y,Q="<span>Business Unit</span> <span>Avg Cycle Time</span>",j,U;const G=s[9].info,k=mn(G,s,s[8],Ka);let P=s[4]&&en(s);function be(F,T){return F[2].length===0?Yn:zn}let Z=be(s),A=Z(s);return{c(){e=v("div"),t=v("div"),n=v("span"),l=se(s[0]),r=y(),k&&k.c(),_=y(),u=v("span"),b=se(s[1]),C=y(),d=v("div"),E=v("div"),S=se("Overall Avg: "),a=v("b"),w=se(q),I=se(" Days"),O=y(),P&&P.c(),B=y(),Y=v("div"),Y.innerHTML=Q,j=y(),A.c(),this.h()},l(F){e=h(F,"DIV",{class:!0});var T=$(e);t=h(T,"DIV",{class:!0});var we=$(t);n=h(we,"SPAN",{class:!0});var W=$(n);l=ne(W,s[0]),W.forEach(m),r=p(we),k&&k.l(we),_=p(we),u=h(we,"SPAN",{class:!0});var Re=$(u);b=ne(Re,s[1]),Re.forEach(m),we.forEach(m),C=p(T),d=h(T,"DIV",{class:!0});var K=$(d);E=h(K,"DIV",{class:!0});var X=$(E);S=ne(X,"Overall Avg: "),a=h(X,"B",{class:!0});var J=$(a);w=ne(J,q),I=ne(J," Days"),J.forEach(m),X.forEach(m),O=p(K),P&&P.l(K),K.forEach(m),B=p(T),Y=h(T,"DIV",{class:!0,"data-svelte-h":!0}),ae(Y)!=="svelte-1ks5py1"&&(Y.innerHTML=Q),j=p(T),A.l(T),T.forEach(m),this.h()},h(){f(n,"class","ct-title svelte-1tvmdou"),f(u,"class","src-badge svelte-1tvmdou"),f(t,"class","card-head svelte-1tvmdou"),f(a,"class","svelte-1tvmdou"),f(E,"class","stat-pill svelte-1tvmdou"),f(d,"class","summary-strip svelte-1tvmdou"),f(Y,"class","col-head svelte-1tvmdou"),f(e,"class","panel-card svelte-1tvmdou")},m(F,T){M(F,e,T),o(e,t),o(t,n),o(n,l),o(t,r),k&&k.m(t,null),o(t,_),o(t,u),o(u,b),o(e,C),o(e,d),o(d,E),o(E,S),o(E,a),o(a,w),o(a,I),o(d,O),P&&P.m(d,null),o(e,B),o(e,Y),o(e,j),A.m(e,null),U=!0},p(F,[T]){(!U||T&1)&&Ge(l,F[0]),k&&k.p&&(!U||T&256)&&fn(k,G,F,F[8],U?vn(G,F[8],T,Bn):hn(F[8]),Ka),(!U||T&2)&&Ge(b,F[1]),(!U||T&32)&&q!==(q=F[5].toFixed(1)+"")&&Ge(w,q),F[4]?P?P.p(F,T):(P=en(F),P.c(),P.m(d,null)):P&&(P.d(1),P=null),Z===(Z=be(F))&&A?A.p(F,T):(A.d(1),A=Z(F),A&&(A.c(),A.m(e,null)))},i(F){U||(x(k,F),U=!0)},o(F){D(k,F),U=!1},d(F){F&&m(e),k&&k.d(F),P&&P.d(),A.d()}}}function Xn(s,e,t){let n,l,r,_,{$$slots:u={},$$scope:b}=e,{title:C="Lead to Cash Cycle Time (Days)"}=e,{source:d="HubSpot / Xero"}=e,{rows:E=[]}=e,S=null;const a=w=>t(3,S=w),q=()=>t(3,S=null);return s.$$set=w=>{"title"in w&&t(0,C=w.title),"source"in w&&t(1,d=w.source),"rows"in w&&t(7,E=w.rows),"$$scope"in w&&t(8,b=w.$$scope)},s.$$.update=()=>{s.$$.dirty&128&&t(2,n=Array.from(E||[])),s.$$.dirty&4&&t(6,l=Math.max(1,...n.map(w=>Number(w.avg_days)||0))),s.$$.dirty&4&&t(5,r=n.length?n.reduce((w,I)=>w+(Number(I.avg_days)||0),0)/n.length:0),s.$$.dirty&4&&t(4,_=n.length?n.reduce((w,I)=>(Number(I.avg_days)||0)<(Number(w.avg_days)||0)?I:w,n[0]):null)},[C,d,n,S,_,r,l,E,b,u,a,q]}class Gn extends Ea{constructor(e){super(),qa(this,e,Xn,Un,Sa,{title:0,source:1,rows:7})}}const{document:et}=Sn;function Wn(s){let e,t=z.title+"",n;return{c(){e=v("h1"),n=se(t),this.h()},l(l){e=h(l,"H1",{class:!0});var r=$(e);n=ne(r,t),r.forEach(m),this.h()},h(){f(e,"class","title")},m(l,r){M(l,e,r),o(e,n)},p:Te,d(l){l&&m(e)}}}function Zn(s){return{c(){this.h()},l(e){this.h()},h(){et.title="Evidence"},m:Te,p:Te,d:Te}}function Jn(s){let e,t,n,l,r;return et.title=e=z.title,{c(){t=y(),n=v("meta"),l=y(),r=v("meta"),this.h()},l(_){t=p(_),n=h(_,"META",{property:!0,content:!0}),l=p(_),r=h(_,"META",{name:!0,content:!0}),this.h()},h(){var _,u;f(n,"property","og:title"),f(n,"content",((_=z.og)==null?void 0:_.title)??z.title),f(r,"name","twitter:title"),f(r,"content",((u=z.og)==null?void 0:u.title)??z.title)},m(_,u){M(_,t,u),M(_,n,u),M(_,l,u),M(_,r,u)},p(_,u){u&0&&e!==(e=z.title)&&(et.title=e)},d(_){_&&(m(t),m(n),m(l),m(r))}}}function Qn(s){var r,_;let e,t,n=(z.description||((r=z.og)==null?void 0:r.description))&&Kn(),l=((_=z.og)==null?void 0:_.image)&&es();return{c(){n&&n.c(),e=y(),l&&l.c(),t=ta()},l(u){n&&n.l(u),e=p(u),l&&l.l(u),t=ta()},m(u,b){n&&n.m(u,b),M(u,e,b),l&&l.m(u,b),M(u,t,b)},p(u,b){var C,d;(z.description||(C=z.og)!=null&&C.description)&&n.p(u,b),(d=z.og)!=null&&d.image&&l.p(u,b)},d(u){u&&(m(e),m(t)),n&&n.d(u),l&&l.d(u)}}}function Kn(s){let e,t,n,l,r;return{c(){e=v("meta"),t=y(),n=v("meta"),l=y(),r=v("meta"),this.h()},l(_){e=h(_,"META",{name:!0,content:!0}),t=p(_),n=h(_,"META",{property:!0,content:!0}),l=p(_),r=h(_,"META",{name:!0,content:!0}),this.h()},h(){var _,u,b;f(e,"name","description"),f(e,"content",z.description??((_=z.og)==null?void 0:_.description)),f(n,"property","og:description"),f(n,"content",((u=z.og)==null?void 0:u.description)??z.description),f(r,"name","twitter:description"),f(r,"content",((b=z.og)==null?void 0:b.description)??z.description)},m(_,u){M(_,e,u),M(_,t,u),M(_,n,u),M(_,l,u),M(_,r,u)},p:Te,d(_){_&&(m(e),m(t),m(n),m(l),m(r))}}}function es(s){let e,t,n;return{c(){e=v("meta"),t=y(),n=v("meta"),this.h()},l(l){e=h(l,"META",{property:!0,content:!0}),t=p(l),n=h(l,"META",{name:!0,content:!0}),this.h()},h(){var l,r;f(e,"property","og:image"),f(e,"content",na((l=z.og)==null?void 0:l.image)),f(n,"name","twitter:image"),f(n,"content",na((r=z.og)==null?void 0:r.image))},m(l,r){M(l,e,r),M(l,t,r),M(l,n,r)},p:Te,d(l){l&&(m(e),m(t),m(n))}}}function nn(s){let e,t;return e=new Tt({props:{queryID:"bu_list",queryResult:s[3]}}),{c(){N(e.$$.fragment)},l(n){H(e.$$.fragment,n)},m(n,l){R(e,n,l),t=!0},p(n,l){const r={};l[0]&8&&(r.queryResult=n[3]),e.$set(r)},i(n){t||(x(e.$$.fragment,n),t=!0)},o(n){D(e.$$.fragment,n),t=!1},d(n){L(e,n)}}}function sn(s){let e,t;return e=new Tt({props:{queryID:"region_list",queryResult:s[4]}}),{c(){N(e.$$.fragment)},l(n){H(e.$$.fragment,n)},m(n,l){R(e,n,l),t=!0},p(n,l){const r={};l[0]&16&&(r.queryResult=n[4]),e.$set(r)},i(n){t||(x(e.$$.fragment,n),t=!0)},o(n){D(e.$$.fragment,n),t=!1},d(n){L(e,n)}}}function rn(s){let e,t;return e=new Tt({props:{queryID:"cockpit_summary",queryResult:s[5]}}),{c(){N(e.$$.fragment)},l(n){H(e.$$.fragment,n)},m(n,l){R(e,n,l),t=!0},p(n,l){const r={};l[0]&32&&(r.queryResult=n[5]),e.$set(r)},i(n){t||(x(e.$$.fragment,n),t=!0)},o(n){D(e.$$.fragment,n),t=!1},d(n){L(e,n)}}}function ln(s){let e,t;return e=new Tt({props:{queryID:"monthly_cash_flow",queryResult:s[0]}}),{c(){N(e.$$.fragment)},l(n){H(e.$$.fragment,n)},m(n,l){R(e,n,l),t=!0},p(n,l){const r={};l[0]&1&&(r.queryResult=n[0]),e.$set(r)},i(n){t||(x(e.$$.fragment,n),t=!0)},o(n){D(e.$$.fragment,n),t=!1},d(n){L(e,n)}}}function on(s){let e,t;return e=new Tt({props:{queryID:"margin_fade_trend",queryResult:s[1]}}),{c(){N(e.$$.fragment)},l(n){H(e.$$.fragment,n)},m(n,l){R(e,n,l),t=!0},p(n,l){const r={};l[0]&2&&(r.queryResult=n[1]),e.$set(r)},i(n){t||(x(e.$$.fragment,n),t=!0)},o(n){D(e.$$.fragment,n),t=!1},d(n){L(e,n)}}}function un(s){let e,t;return e=new Tt({props:{queryID:"revenue_forecast_chart",queryResult:s[2]}}),{c(){N(e.$$.fragment)},l(n){H(e.$$.fragment,n)},m(n,l){R(e,n,l),t=!0},p(n,l){const r={};l[0]&4&&(r.queryResult=n[2]),e.$set(r)},i(n){t||(x(e.$$.fragment,n),t=!0)},o(n){D(e.$$.fragment,n),t=!1},d(n){L(e,n)}}}function _n(s){let e,t;return e=new Tt({props:{queryID:"lead_to_cash_chart",queryResult:s[6]}}),{c(){N(e.$$.fragment)},l(n){H(e.$$.fragment,n)},m(n,l){R(e,n,l),t=!0},p(n,l){const r={};l[0]&64&&(r.queryResult=n[6]),e.$set(r)},i(n){t||(x(e.$$.fragment,n),t=!0)},o(n){D(e.$$.fragment,n),t=!1},d(n){L(e,n)}}}function ts(s){let e,t,n="Executive Cockpit Dashboard",l,r,_;return r=new En({props:{title:"Executive Cockpit Dashboard",description:"Demo cockpit combining live SaaS sandbox records with historical backfill (~92% of revenue rows). Cash collected, target, WIP, and lead-to-cash use assumption-based dbt vars."}}),{c(){e=v("div"),t=v("span"),t.textContent=n,l=y(),N(r.$$.fragment),this.h()},l(u){e=h(u,"DIV",{class:!0});var b=$(e);t=h(b,"SPAN",{class:!0,"data-svelte-h":!0}),ae(t)!=="svelte-16lw2q7"&&(t.textContent=n),l=p(b),H(r.$$.fragment,b),b.forEach(m),this.h()},h(){f(t,"class","text-xs font-medium text-slate-300"),f(e,"class","flex items-center gap-1.5")},m(u,b){M(u,e,b),o(e,t),o(e,l),R(r,e,null),_=!0},p:Te,i(u){_||(x(r.$$.fragment,u),_=!0)},o(u){D(r.$$.fragment,u),_=!1},d(u){u&&m(e),L(r)}}}function as(s){let e,t,n,l,r,_="📅",u,b,C,d,E,S,a;return t=new qn({props:{name:"time_filter",defaultValue:"ytd"}}),d=new Wa({props:{name:"business_unit",title:"Business Unit",data:s[3],valueColumn:"business_unit_id",labelColumn:"business_unit"}}),S=new Wa({props:{name:"region",title:"Region",data:s[4],valueColumn:"region_id",labelColumn:"region"}}),{c(){e=v("div"),N(t.$$.fragment),n=y(),l=v("div"),r=v("span"),r.textContent=_,u=y(),b=se(s[10]),C=y(),N(d.$$.fragment),E=y(),N(S.$$.fragment),this.h()},l(q){e=h(q,"DIV",{slot:!0,class:!0});var w=$(e);H(t.$$.fragment,w),n=p(w),l=h(w,"DIV",{class:!0});var I=$(l);r=h(I,"SPAN",{class:!0,"data-svelte-h":!0}),ae(r)!=="svelte-bg6dkh"&&(r.textContent=_),u=p(I),b=ne(I,s[10]),I.forEach(m),C=p(w),H(d.$$.fragment,w),E=p(w),H(S.$$.fragment,w),w.forEach(m),this.h()},h(){f(r,"class","text-slate-400"),f(l,"class","text-[10px] text-slate-200 font-semibold bg-slate-800/80 border border-slate-700/70 px-2.5 py-1 rounded-md flex items-center gap-1.5 whitespace-nowrap"),f(e,"slot","filters"),f(e,"class","flex flex-wrap items-center gap-2")},m(q,w){M(q,e,w),R(t,e,null),o(e,n),o(e,l),o(l,r),o(l,u),o(l,b),o(e,C),R(d,e,null),o(e,E),R(S,e,null),a=!0},p(q,w){(!a||w[0]&1024)&&Ge(b,q[10]);const I={};w[0]&8&&(I.data=q[3]),d.$set(I);const O={};w[0]&16&&(O.data=q[4]),S.$set(O)},i(q){a||(x(t.$$.fragment,q),x(d.$$.fragment,q),x(S.$$.fragment,q),a=!0)},o(q){D(t.$$.fragment,q),D(d.$$.fragment,q),D(S.$$.fragment,q),a=!1},d(q){q&&m(e),L(t),L(d),L(S)}}}function ns(s){let e,t,n,l,r,_;return e=new aa({props:{y:"billed_revenue",name:"Billed Revenue (Xero)"}}),n=new aa({props:{y:"job_costs",name:"Job Costs (Procore)"}}),r=new Da({props:{y:"gross_profit",name:"Gross Profit (Realized)"}}),{c(){N(e.$$.fragment),t=y(),N(n.$$.fragment),l=y(),N(r.$$.fragment)},l(u){H(e.$$.fragment,u),t=p(u),H(n.$$.fragment,u),l=p(u),H(r.$$.fragment,u)},m(u,b){R(e,u,b),M(u,t,b),R(n,u,b),M(u,l,b),R(r,u,b),_=!0},p:Te,i(u){_||(x(e.$$.fragment,u),x(n.$$.fragment,u),x(r.$$.fragment,u),_=!0)},o(u){D(e.$$.fragment,u),D(n.$$.fragment,u),D(r.$$.fragment,u),_=!1},d(u){u&&(m(t),m(l)),L(e,u),L(n,u),L(r,u)}}}function ss(s){let e,t,n,l;return e=new Da({props:{y:"sold_margin_pct",name:"Sold Margin Target"}}),n=new Da({props:{y:"actual_margin_pct",name:"Actual Gross Margin %"}}),{c(){N(e.$$.fragment),t=y(),N(n.$$.fragment)},l(r){H(e.$$.fragment,r),t=p(r),H(n.$$.fragment,r)},m(r,_){R(e,r,_),M(r,t,_),R(n,r,_),l=!0},p:Te,i(r){l||(x(e.$$.fragment,r),x(n.$$.fragment,r),l=!0)},o(r){D(e.$$.fragment,r),D(n.$$.fragment,r),l=!1},d(r){r&&m(t),L(e,r),L(n,r)}}}function rs(s){let e,t,n,l;return e=new aa({props:{y:"weighted_pipeline",name:"Weighted Pipeline (HubSpot)",stack:"forecast"}}),n=new aa({props:{y:"wip_billing_schedule",name:"WIP Billing Schedule (Procore)",stack:"forecast"}}),{c(){N(e.$$.fragment),t=y(),N(n.$$.fragment)},l(r){H(e.$$.fragment,r),t=p(r),H(n.$$.fragment,r)},m(r,_){R(e,r,_),M(r,t,_),R(n,r,_),l=!0},p:Te,i(r){l||(x(e.$$.fragment,r),x(n.$$.fragment,r),l=!0)},o(r){D(e.$$.fragment,r),D(n.$$.fragment,r),l=!1},d(r){r&&m(t),L(e,r),L(n,r)}}}function ls(s){let e,t;return e=new Kt({props:{slot:"info",description:"Average days elapsed from HubSpot lead creation to final Xero invoice payment."}}),{c(){N(e.$$.fragment)},l(n){H(e.$$.fragment,n)},m(n,l){R(e,n,l),t=!0},p:Te,i(n){t||(x(e.$$.fragment,n),t=!0)},o(n){D(e.$$.fragment,n),t=!1},d(n){L(e,n)}}}function is(s){let e,t,n,l,r,_,u,b,C,d,E,S,a,q,w,I,O,B,Y,Q,j,U='<span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Total Billed Revenue</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#1D5F60]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',G,k,P,be,Z,A,F,T,we,W,Re='<span>Actual invoices billed (Xero)</span> <span class="font-extrabold text-[#1D5F60] bg-[#1D5F60]/10 px-1.5 py-0.5 rounded">Xero Finance</span>',K,X,J,ke,Oe='<span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Gross Profit Margin</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#264773]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>',Me,ee,re,Ae,le,Se,Ee,ie,xe,ve,je='<span>Billed (Xero) minus Job Costs (Procore)</span> <span class="font-extrabold text-[#264773] bg-[#264773]/10 px-1.5 py-0.5 rounded">Cross-SaaS</span>',He,ge,te,oe,qe='<span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">WIP Value (Unbilled)</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#7B8DA6]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"></path></svg>',Ve,$e,Ce,We,De,At="<span>Work completed pending billing</span>",V,pe,c='<span>Completion % (Procore) &amp; Contract (HubSpot)</span> <span class="font-extrabold text-gray-600 bg-gray-100 px-1.5 py-0.5 rounded">Procore/HubSpot</span>',Fe,Pe,ye,Be,Ia='<span class="kpi-label font-bold text-gray-400 uppercase tracking-wider">Total AR Aging</span> <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-[#B45309]" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>',sa,Ft,tt,ra,ct,Ta="<span>Overdue Accounts Receivable</span>",la,mt,Aa='<span>Overdue invoice balance in Xero</span> <span class="font-extrabold text-amber-800 bg-amber-50 px-1.5 py-0.5 rounded">Xero AR</span>',ia,Le,at,ze,ft,Fa="Monthly Cash Flow (Billed vs. Costs vs. Gross Profit)",oa,ht,ua,vt,Ma="Xero / Procore",_a,nt,da,st,Ye,bt,ja="Margin Fade (Sold vs. Actual Margin)",ca,gt,ma,pt,Va="HubSpot / Procore / Xero",fa,rt,ha,lt,Ue,yt,Pa="Forward Demand & Backlog (Pipeline vs. WIP Schedule)",va,wt,ba,kt,La="HubSpot / Procore",ga,it,pa,Mt,ot,ya,jt,ut,Yt,Ze=typeof z<"u"&&z.title&&z.hide_title!==!0&&Wn();function dn(i,g){return typeof z<"u"&&z.title?Jn:Zn}let Ot=dn()(s),Je=typeof z=="object"&&Qn(),ue=s[3]&&nn(s),_e=s[4]&&sn(s),de=s[5]&&rn(s),ce=s[0]&&ln(s),me=s[1]&&on(s),fe=s[2]&&un(s),he=s[6]&&_n(s);return q=new Cn({props:{activePage:"overview",compact:!0,buildNavUrl:s[11],$$slots:{filters:[as],default:[ts]},$$scope:{ctx:s}}}),P=new Nt({props:{data:s[5],column:"total_billed_revenue",fmt:"usd"}}),T=new Nt({props:{data:s[5],column:"billed_revenue_target",fmt:"usd0"}}),re=new Nt({props:{data:s[5],column:"gross_profit_margin_pct",fmt:"pct1"}}),ie=new Nt({props:{data:s[5],column:"gross_profit_amount",fmt:"usd0"}}),Ce=new Nt({props:{data:s[5],column:"wip_value",fmt:"usd"}}),tt=new Nt({props:{data:s[5],column:"total_ar_overdue",fmt:"usd"}}),ht=new Kt({props:{description:"Compares actual invoices billed (Xero), job costs (Procore), and resulting gross profit."}}),nt=new ka({props:{data:s[0],x:"raw_date",yFmt:"[>=1000000]$#,##0.0,,\\M;[>=1000]$#,##0,\\K;$#,##0",colorPalette:["#1D5F60","#B45309","#0d9488"],height:195,legend:"true",echartsOptions:{grid:{left:40,right:20,top:25,bottom:s[9].enabled?34:20,containLabel:!0},yAxis:{splitNumber:3},series:[{stack:"group_billed"},{stack:"group_costs"}],dataZoom:s[9].enabled?[{type:"inside",start:s[9].start,end:s[9].end},{type:"slider",height:12,bottom:2,start:s[9].start,end:s[9].end,showDetail:!1}]:[]},$$slots:{default:[ns]},$$scope:{ctx:s}}}),gt=new Kt({props:{description:"Measures sold contract margin % (HubSpot) vs actual realized margin % (Procore & Xero)."}}),rt=new ka({props:{data:s[1],x:"raw_date",yFmt:"pct1",colorPalette:["#7B8DA6","#0d9488"],height:195,legend:"true",echartsOptions:{grid:{left:40,right:20,top:25,bottom:s[8].enabled?34:20,containLabel:!0},yAxis:{scale:!0,splitNumber:3},series:[{lineStyle:{type:"dashed",width:2}},{lineStyle:{type:"solid",width:2.5}}],dataZoom:s[8].enabled?[{type:"inside",start:s[8].start,end:s[8].end},{type:"slider",height:12,bottom:2,start:s[8].start,end:s[8].end,showDetail:!1}]:[]},$$slots:{default:[ss]},$$scope:{ctx:s}}}),wt=new Kt({props:{description:"Compares HubSpot open pipeline demand against Procore active unbilled delivery backlog."}}),it=new ka({props:{data:s[2],x:"raw_date",yFmt:"[>=1000000]$#,##0.0,,\\M;[>=1000]$#,##0,\\K;$#,##0",colorPalette:["#1D5F60","#7B8DA6"],height:195,legend:"true",echartsOptions:{tooltip:{enterable:!0,extraCssText:"cursor: copy;"},grid:{left:40,right:20,top:25,bottom:s[7].enabled?34:20,containLabel:!0},yAxis:{splitNumber:3},dataZoom:s[7].enabled?[{type:"inside",start:s[7].start,end:s[7].end},{type:"slider",height:12,bottom:2,start:s[7].start,end:s[7].end,showDetail:!1}]:[]},$$slots:{default:[rs]},$$scope:{ctx:s}}}),ot=new Gn({props:{rows:s[6],$$slots:{info:[ls]},$$scope:{ctx:s}}}),ut=new Dn({props:{summaryData:s[5],pageName:"Executive Overview",sidebar:!0}}),{c(){Ze&&Ze.c(),e=y(),Ot.c(),t=v("meta"),n=v("meta"),Je&&Je.c(),l=ta(),r=y(),ue&&ue.c(),_=y(),_e&&_e.c(),u=y(),de&&de.c(),b=y(),ce&&ce.c(),C=y(),me&&me.c(),d=y(),fe&&fe.c(),E=y(),he&&he.c(),S=y(),a=v("div"),N(q.$$.fragment),w=y(),I=v("div"),O=v("div"),B=v("div"),Y=v("div"),Q=v("div"),j=v("div"),j.innerHTML=U,G=y(),k=v("h2"),N(P.$$.fragment),be=y(),Z=v("div"),A=v("span"),F=se("🎯 Target: "),N(T.$$.fragment),we=y(),W=v("div"),W.innerHTML=Re,K=y(),X=v("div"),J=v("div"),ke=v("div"),ke.innerHTML=Oe,Me=y(),ee=v("h2"),N(re.$$.fragment),Ae=y(),le=v("div"),Se=v("span"),Ee=se("Profit: "),N(ie.$$.fragment),xe=y(),ve=v("div"),ve.innerHTML=je,He=y(),ge=v("div"),te=v("div"),oe=v("div"),oe.innerHTML=qe,Ve=y(),$e=v("h2"),N(Ce.$$.fragment),We=y(),De=v("div"),De.innerHTML=At,V=y(),pe=v("div"),pe.innerHTML=c,Fe=y(),Pe=v("div"),ye=v("div"),Be=v("div"),Be.innerHTML=Ia,sa=y(),Ft=v("h2"),N(tt.$$.fragment),ra=y(),ct=v("div"),ct.innerHTML=Ta,la=y(),mt=v("div"),mt.innerHTML=Aa,ia=y(),Le=v("div"),at=v("div"),ze=v("div"),ft=v("span"),ft.textContent=Fa,oa=y(),N(ht.$$.fragment),ua=y(),vt=v("span"),vt.textContent=Ma,_a=y(),N(nt.$$.fragment),da=y(),st=v("div"),Ye=v("div"),bt=v("span"),bt.textContent=ja,ca=y(),N(gt.$$.fragment),ma=y(),pt=v("span"),pt.textContent=Va,fa=y(),N(rt.$$.fragment),ha=y(),lt=v("div"),Ue=v("div"),yt=v("span"),yt.textContent=Pa,va=y(),N(wt.$$.fragment),ba=y(),kt=v("span"),kt.textContent=La,ga=y(),N(it.$$.fragment),pa=y(),Mt=v("div"),N(ot.$$.fragment),ya=y(),jt=v("div"),N(ut.$$.fragment),this.h()},l(i){Ze&&Ze.l(i),e=p(i);const g=pn("svelte-2igo1p",et.head);Ot.l(g),t=h(g,"META",{name:!0,content:!0}),n=h(g,"META",{name:!0,content:!0}),Je&&Je.l(g),l=ta(),g.forEach(m),r=p(i),ue&&ue.l(i),_=p(i),_e&&_e.l(i),u=p(i),de&&de.l(i),b=p(i),ce&&ce.l(i),C=p(i),me&&me.l(i),d=p(i),fe&&fe.l(i),E=p(i),he&&he.l(i),S=p(i),a=h(i,"DIV",{class:!0});var xt=$(a);H(q.$$.fragment,xt),w=p(xt),I=h(xt,"DIV",{class:!0,style:!0});var $t=$(I);O=h($t,"DIV",{class:!0});var Ct=$(O);B=h(Ct,"DIV",{class:!0});var Ne=$(B);Y=h(Ne,"DIV",{class:!0});var Dt=$(Y);Q=h(Dt,"DIV",{});var Qe=$(Q);j=h(Qe,"DIV",{class:!0,"data-svelte-h":!0}),ae(j)!=="svelte-goi4u8"&&(j.innerHTML=U),G=p(Qe),k=h(Qe,"H2",{class:!0});var Bt=$(k);H(P.$$.fragment,Bt),Bt.forEach(m),be=p(Qe),Z=h(Qe,"DIV",{class:!0});var St=$(Z);A=h(St,"SPAN",{});var _t=$(A);F=ne(_t,"🎯 Target: "),H(T.$$.fragment,_t),_t.forEach(m),St.forEach(m),Qe.forEach(m),we=p(Dt),W=h(Dt,"DIV",{class:!0,"data-svelte-h":!0}),ae(W)!=="svelte-og3vgq"&&(W.innerHTML=Re),Dt.forEach(m),K=p(Ne),X=h(Ne,"DIV",{class:!0});var Ke=$(X);J=h(Ke,"DIV",{});var Xe=$(J);ke=h(Xe,"DIV",{class:!0,"data-svelte-h":!0}),ae(ke)!=="svelte-c8rxcr"&&(ke.innerHTML=Oe),Me=p(Xe),ee=h(Xe,"H2",{class:!0});var zt=$(ee);H(re.$$.fragment,zt),zt.forEach(m),Ae=p(Xe),le=h(Xe,"DIV",{class:!0});var Ra=$(le);Se=h(Ra,"SPAN",{});var wa=$(Se);Ee=ne(wa,"Profit: "),H(ie.$$.fragment,wa),wa.forEach(m),Ra.forEach(m),Xe.forEach(m),xe=p(Ke),ve=h(Ke,"DIV",{class:!0,"data-svelte-h":!0}),ae(ve)!=="svelte-mvfk8r"&&(ve.innerHTML=je),Ke.forEach(m),He=p(Ne),ge=h(Ne,"DIV",{class:!0});var Ut=$(ge);te=h(Ut,"DIV",{});var Vt=$(te);oe=h(Vt,"DIV",{class:!0,"data-svelte-h":!0}),ae(oe)!=="svelte-153g47h"&&(oe.innerHTML=qe),Ve=p(Vt),$e=h(Vt,"H2",{class:!0});var Ha=$($e);H(Ce.$$.fragment,Ha),Ha.forEach(m),We=p(Vt),De=h(Vt,"DIV",{class:!0,"data-svelte-h":!0}),ae(De)!=="svelte-1y7uzss"&&(De.innerHTML=At),Vt.forEach(m),V=p(Ut),pe=h(Ut,"DIV",{class:!0,"data-svelte-h":!0}),ae(pe)!=="svelte-12xz9cy"&&(pe.innerHTML=c),Ut.forEach(m),Fe=p(Ne),Pe=h(Ne,"DIV",{class:!0});var Xt=$(Pe);ye=h(Xt,"DIV",{});var Pt=$(ye);Be=h(Pt,"DIV",{class:!0,"data-svelte-h":!0}),ae(Be)!=="svelte-sg0ffb"&&(Be.innerHTML=Ia),sa=p(Pt),Ft=h(Pt,"H2",{class:!0});var Na=$(Ft);H(tt.$$.fragment,Na),Na.forEach(m),ra=p(Pt),ct=h(Pt,"DIV",{class:!0,"data-svelte-h":!0}),ae(ct)!=="svelte-vcmyxe"&&(ct.innerHTML=Ta),Pt.forEach(m),la=p(Xt),mt=h(Xt,"DIV",{class:!0,"data-svelte-h":!0}),ae(mt)!=="svelte-1vi2bhr"&&(mt.innerHTML=Aa),Xt.forEach(m),Ne.forEach(m),ia=p(Ct),Le=h(Ct,"DIV",{class:!0});var dt=$(Le);at=h(dt,"DIV",{class:!0});var Gt=$(at);ze=h(Gt,"DIV",{class:!0});var Lt=$(ze);ft=h(Lt,"SPAN",{class:!0,"data-svelte-h":!0}),ae(ft)!=="svelte-1thsb29"&&(ft.textContent=Fa),oa=p(Lt),H(ht.$$.fragment,Lt),ua=p(Lt),vt=h(Lt,"SPAN",{class:!0,"data-svelte-h":!0}),ae(vt)!=="svelte-j3n1u4"&&(vt.textContent=Ma),Lt.forEach(m),_a=p(Gt),H(nt.$$.fragment,Gt),Gt.forEach(m),da=p(dt),st=h(dt,"DIV",{class:!0});var Wt=$(st);Ye=h(Wt,"DIV",{class:!0});var Rt=$(Ye);bt=h(Rt,"SPAN",{class:!0,"data-svelte-h":!0}),ae(bt)!=="svelte-m2arag"&&(bt.textContent=ja),ca=p(Rt),H(gt.$$.fragment,Rt),ma=p(Rt),pt=h(Rt,"SPAN",{class:!0,"data-svelte-h":!0}),ae(pt)!=="svelte-1g1zf88"&&(pt.textContent=Va),Rt.forEach(m),fa=p(Wt),H(rt.$$.fragment,Wt),Wt.forEach(m),ha=p(dt),lt=h(dt,"DIV",{class:!0});var Zt=$(lt);Ue=h(Zt,"DIV",{class:!0});var Ht=$(Ue);yt=h(Ht,"SPAN",{class:!0,"data-svelte-h":!0}),ae(yt)!=="svelte-1o6idh4"&&(yt.textContent=Pa),va=p(Ht),H(wt.$$.fragment,Ht),ba=p(Ht),kt=h(Ht,"SPAN",{class:!0,"data-svelte-h":!0}),ae(kt)!=="svelte-wh7w8l"&&(kt.textContent=La),Ht.forEach(m),ga=p(Zt),H(it.$$.fragment,Zt),Zt.forEach(m),pa=p(dt),Mt=h(dt,"DIV",{class:!0});var Oa=$(Mt);H(ot.$$.fragment,Oa),Oa.forEach(m),dt.forEach(m),Ct.forEach(m),ya=p($t),jt=h($t,"DIV",{class:!0});var Ba=$(jt);H(ut.$$.fragment,Ba),Ba.forEach(m),$t.forEach(m),xt.forEach(m),this.h()},h(){f(t,"name","twitter:card"),f(t,"content","summary_large_image"),f(n,"name","twitter:site"),f(n,"content","@evidence_dev"),f(j,"class","flex justify-between items-center"),f(k,"class","kpi-value font-extrabold mt-0.5 text-gray-800"),f(Z,"class","kpi-sub flex items-center flex-wrap gap-1.5 mt-0.5 font-semibold text-gray-500"),f(W,"class","kpi-foot flex justify-between items-center text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),f(Y,"class","kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#1D5F60] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto"),f(ke,"class","flex justify-between items-center"),f(ee,"class","kpi-value font-extrabold mt-0.5 text-gray-800"),f(le,"class","kpi-sub flex items-center flex-wrap gap-1.5 mt-0.5 font-semibold text-[#264773]"),f(ve,"class","kpi-foot flex justify-between items-center text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),f(X,"class","kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#264773] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto"),f(oe,"class","flex justify-between items-center"),f($e,"class","kpi-value font-extrabold mt-0.5 text-gray-800"),f(De,"class","kpi-sub flex items-center flex-wrap gap-1.5 mt-0.5 font-semibold text-gray-500"),f(pe,"class","kpi-foot flex justify-between items-center text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),f(ge,"class","kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#7B8DA6] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto"),f(Be,"class","flex justify-between items-center"),f(Ft,"class","kpi-value font-extrabold mt-0.5 text-gray-800"),f(ct,"class","kpi-sub flex items-center flex-wrap gap-1.5 mt-0.5 font-semibold text-amber-700"),f(mt,"class","kpi-foot flex justify-between items-center text-gray-400 mt-0.5 border-t border-gray-100 pt-1"),f(Pe,"class","kpi-card bg-white rounded-xl shadow-sm border-t-4 border-[#B45309] py-2.5 px-3.5 flex flex-col justify-between min-h-[112px] h-auto"),f(B,"class","grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4"),f(ft,"class","chart-title font-bold text-gray-700"),f(vt,"class","src-pill"),f(ze,"class","flex items-center gap-1.5 mb-1"),f(at,"class","bg-white p-3.5 rounded-xl shadow-sm min-h-[260px] h-auto flex flex-col justify-start"),f(bt,"class","chart-title font-bold text-gray-700"),f(pt,"class","src-pill"),f(Ye,"class","flex items-center gap-1.5 mb-1"),f(st,"class","bg-white p-3.5 rounded-xl shadow-sm min-h-[260px] h-auto flex flex-col justify-start"),f(yt,"class","chart-title font-bold text-gray-700"),f(kt,"class","src-pill"),f(Ue,"class","flex items-center gap-1.5 mb-1"),f(lt,"class","bg-white p-3.5 rounded-xl shadow-sm min-h-[260px] h-auto flex flex-col justify-start"),f(Mt,"class","bg-white p-3.5 rounded-xl shadow-sm min-h-[260px] h-auto flex flex-col justify-start"),f(Le,"class","grid grid-cols-1 md:grid-cols-2 gap-4 flex-1 min-h-0"),f(O,"class","flex flex-col gap-4 min-w-0"),f(jt,"class","min-w-0 h-full"),f(I,"class","grid grid-cols-1 lg:grid-cols-[4fr_1fr] gap-5 flex-1 min-h-0"),ea(I,"padding","1.75rem 8rem 3rem 8rem"),f(a,"class","cockpit-shell svelte-19z0pfb")},m(i,g){Ze&&Ze.m(i,g),M(i,e,g),Ot.m(et.head,null),o(et.head,t),o(et.head,n),Je&&Je.m(et.head,null),o(et.head,l),M(i,r,g),ue&&ue.m(i,g),M(i,_,g),_e&&_e.m(i,g),M(i,u,g),de&&de.m(i,g),M(i,b,g),ce&&ce.m(i,g),M(i,C,g),me&&me.m(i,g),M(i,d,g),fe&&fe.m(i,g),M(i,E,g),he&&he.m(i,g),M(i,S,g),M(i,a,g),R(q,a,null),o(a,w),o(a,I),o(I,O),o(O,B),o(B,Y),o(Y,Q),o(Q,j),o(Q,G),o(Q,k),R(P,k,null),o(Q,be),o(Q,Z),o(Z,A),o(A,F),R(T,A,null),o(Y,we),o(Y,W),o(B,K),o(B,X),o(X,J),o(J,ke),o(J,Me),o(J,ee),R(re,ee,null),o(J,Ae),o(J,le),o(le,Se),o(Se,Ee),R(ie,Se,null),o(X,xe),o(X,ve),o(B,He),o(B,ge),o(ge,te),o(te,oe),o(te,Ve),o(te,$e),R(Ce,$e,null),o(te,We),o(te,De),o(ge,V),o(ge,pe),o(B,Fe),o(B,Pe),o(Pe,ye),o(ye,Be),o(ye,sa),o(ye,Ft),R(tt,Ft,null),o(ye,ra),o(ye,ct),o(Pe,la),o(Pe,mt),o(O,ia),o(O,Le),o(Le,at),o(at,ze),o(ze,ft),o(ze,oa),R(ht,ze,null),o(ze,ua),o(ze,vt),o(at,_a),R(nt,at,null),o(Le,da),o(Le,st),o(st,Ye),o(Ye,bt),o(Ye,ca),R(gt,Ye,null),o(Ye,ma),o(Ye,pt),o(st,fa),R(rt,st,null),o(Le,ha),o(Le,lt),o(lt,Ue),o(Ue,yt),o(Ue,va),R(wt,Ue,null),o(Ue,ba),o(Ue,kt),o(lt,ga),R(it,lt,null),o(Le,pa),o(Le,Mt),R(ot,Mt,null),o(I,ya),o(I,jt),R(ut,jt,null),Yt=!0},p(i,g){typeof z<"u"&&z.title&&z.hide_title!==!0&&Ze.p(i,g),Ot.p(i,g),typeof z=="object"&&Je.p(i,g),i[3]?ue?(ue.p(i,g),g[0]&8&&x(ue,1)):(ue=nn(i),ue.c(),x(ue,1),ue.m(_.parentNode,_)):ue&&(qt(),D(ue,1,1,()=>{ue=null}),Et()),i[4]?_e?(_e.p(i,g),g[0]&16&&x(_e,1)):(_e=sn(i),_e.c(),x(_e,1),_e.m(u.parentNode,u)):_e&&(qt(),D(_e,1,1,()=>{_e=null}),Et()),i[5]?de?(de.p(i,g),g[0]&32&&x(de,1)):(de=rn(i),de.c(),x(de,1),de.m(b.parentNode,b)):de&&(qt(),D(de,1,1,()=>{de=null}),Et()),i[0]?ce?(ce.p(i,g),g[0]&1&&x(ce,1)):(ce=ln(i),ce.c(),x(ce,1),ce.m(C.parentNode,C)):ce&&(qt(),D(ce,1,1,()=>{ce=null}),Et()),i[1]?me?(me.p(i,g),g[0]&2&&x(me,1)):(me=on(i),me.c(),x(me,1),me.m(d.parentNode,d)):me&&(qt(),D(me,1,1,()=>{me=null}),Et()),i[2]?fe?(fe.p(i,g),g[0]&4&&x(fe,1)):(fe=un(i),fe.c(),x(fe,1),fe.m(E.parentNode,E)):fe&&(qt(),D(fe,1,1,()=>{fe=null}),Et()),i[6]?he?(he.p(i,g),g[0]&64&&x(he,1)):(he=_n(i),he.c(),x(he,1),he.m(S.parentNode,S)):he&&(qt(),D(he,1,1,()=>{he=null}),Et());const xt={};g[0]&1048|g[1]&1073741824&&(xt.$$scope={dirty:g,ctx:i}),q.$set(xt);const $t={};g[0]&32&&($t.data=i[5]),P.$set($t);const Ct={};g[0]&32&&(Ct.data=i[5]),T.$set(Ct);const Ne={};g[0]&32&&(Ne.data=i[5]),re.$set(Ne);const Dt={};g[0]&32&&(Dt.data=i[5]),ie.$set(Dt);const Qe={};g[0]&32&&(Qe.data=i[5]),Ce.$set(Qe);const Bt={};g[0]&32&&(Bt.data=i[5]),tt.$set(Bt);const St={};g[0]&1&&(St.data=i[0]),g[0]&512&&(St.echartsOptions={grid:{left:40,right:20,top:25,bottom:i[9].enabled?34:20,containLabel:!0},yAxis:{splitNumber:3},series:[{stack:"group_billed"},{stack:"group_costs"}],dataZoom:i[9].enabled?[{type:"inside",start:i[9].start,end:i[9].end},{type:"slider",height:12,bottom:2,start:i[9].start,end:i[9].end,showDetail:!1}]:[]}),g[1]&1073741824&&(St.$$scope={dirty:g,ctx:i}),nt.$set(St);const _t={};g[0]&2&&(_t.data=i[1]),g[0]&256&&(_t.echartsOptions={grid:{left:40,right:20,top:25,bottom:i[8].enabled?34:20,containLabel:!0},yAxis:{scale:!0,splitNumber:3},series:[{lineStyle:{type:"dashed",width:2}},{lineStyle:{type:"solid",width:2.5}}],dataZoom:i[8].enabled?[{type:"inside",start:i[8].start,end:i[8].end},{type:"slider",height:12,bottom:2,start:i[8].start,end:i[8].end,showDetail:!1}]:[]}),g[1]&1073741824&&(_t.$$scope={dirty:g,ctx:i}),rt.$set(_t);const Ke={};g[0]&4&&(Ke.data=i[2]),g[0]&128&&(Ke.echartsOptions={tooltip:{enterable:!0,extraCssText:"cursor: copy;"},grid:{left:40,right:20,top:25,bottom:i[7].enabled?34:20,containLabel:!0},yAxis:{splitNumber:3},dataZoom:i[7].enabled?[{type:"inside",start:i[7].start,end:i[7].end},{type:"slider",height:12,bottom:2,start:i[7].start,end:i[7].end,showDetail:!1}]:[]}),g[1]&1073741824&&(Ke.$$scope={dirty:g,ctx:i}),it.$set(Ke);const Xe={};g[0]&64&&(Xe.rows=i[6]),g[1]&1073741824&&(Xe.$$scope={dirty:g,ctx:i}),ot.$set(Xe);const zt={};g[0]&32&&(zt.summaryData=i[5]),ut.$set(zt)},i(i){Yt||(x(ue),x(_e),x(de),x(ce),x(me),x(fe),x(he),x(q.$$.fragment,i),x(P.$$.fragment,i),x(T.$$.fragment,i),x(re.$$.fragment,i),x(ie.$$.fragment,i),x(Ce.$$.fragment,i),x(tt.$$.fragment,i),x(ht.$$.fragment,i),x(nt.$$.fragment,i),x(gt.$$.fragment,i),x(rt.$$.fragment,i),x(wt.$$.fragment,i),x(it.$$.fragment,i),x(ot.$$.fragment,i),x(ut.$$.fragment,i),Yt=!0)},o(i){D(ue),D(_e),D(de),D(ce),D(me),D(fe),D(he),D(q.$$.fragment,i),D(P.$$.fragment,i),D(T.$$.fragment,i),D(re.$$.fragment,i),D(ie.$$.fragment,i),D(Ce.$$.fragment,i),D(tt.$$.fragment,i),D(ht.$$.fragment,i),D(nt.$$.fragment,i),D(gt.$$.fragment,i),D(rt.$$.fragment,i),D(wt.$$.fragment,i),D(it.$$.fragment,i),D(ot.$$.fragment,i),D(ut.$$.fragment,i),Yt=!1},d(i){i&&(m(e),m(r),m(_),m(u),m(b),m(C),m(d),m(E),m(S),m(a)),Ze&&Ze.d(i),Ot.d(i),m(t),m(n),Je&&Je.d(i),m(l),ue&&ue.d(i),_e&&_e.d(i),de&&de.d(i),ce&&ce.d(i),me&&me.d(i),fe&&fe.d(i),he&&he.d(i),L(q),L(P),L(T),L(re),L(ie),L(Ce),L(tt),L(ht),L(nt),L(gt),L(rt),L(wt),L(it),L(ot),L(ut)}}}const z={title:"Executive Cockpit Dashboard"};function Qt(s){const e=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];return`${s.getDate()} ${e[s.getMonth()]} ${s.getFullYear()}`}function os(s,e){const t=new Date(e+"T00:00:00"),n=Qt(t);if(s==="mtd"){const l=new Date(t.getFullYear(),t.getMonth(),1);return`${Qt(l)} - ${n}`}if(s==="qtd"){const l=Math.floor(t.getMonth()/3)*3,r=new Date(t.getFullYear(),l,1);return`${Qt(r)} - ${n}`}if(s==="ytd"){const l=new Date(t.getFullYear(),0,1);return`${Qt(l)} - ${n}`}return`All Time - ${n}`}function $a(s){return s<=1?{enabled:!1,start:0,end:100}:{enabled:!0,start:s>10?Math.round((s-10)/s*100):0,end:100}}function us(s,e,t){let n,l,r,_,u,b;Ca(s,Hn,V=>t(44,u=V)),Ca(s,Ja,V=>t(49,b=V));let{data:C}=e,{data:d={},customFormattingSettings:E,__db:S,inputs:a}=C;yn(Ja,b="0545e563276d3ac6e3218cfecf67a14b",b);let q=Vn(jn(a));wn(q.subscribe(V=>t(14,a=V))),kn(Rn,{getCustomFormats:()=>E.customFormats||[]});const w=(V,pe)=>Nn(S.query,V,{query_name:pe});Pn(w),u.params,Xa(()=>!0);let I={initialData:void 0,initialError:void 0},O=Ie`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(business_unit_id as int)`,B=`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(business_unit_id as int)`;d.bu_list_data&&(d.bu_list_data instanceof Error?I.initialError=d.bu_list_data:I.initialData=d.bu_list_data,d.bu_list_columns&&(I.knownColumns=d.bu_list_columns));let Y,Q=!1;const j=It.createReactive({callback:V=>{t(3,Y=V)},execFn:w},{id:"bu_list",...I});j(B,{noResolve:O,...I}),globalThis[Symbol.for("bu_list")]={get value(){return Y}};let U={initialData:void 0,initialError:void 0},G=Ie`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(region_id as int)`,k=`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(region_id as int)`;d.region_list_data&&(d.region_list_data instanceof Error?U.initialError=d.region_list_data:U.initialData=d.region_list_data,d.region_list_columns&&(U.knownColumns=d.region_list_columns));let P,be=!1;const Z=It.createReactive({callback:V=>{t(4,P=V)},execFn:w},{id:"region_list",...U});Z(k,{noResolve:G,...U}),globalThis[Symbol.for("region_list")]={get value(){return P}};let A={initialData:void 0,initialError:void 0},F=Ie`select
    coalesce(sum(total_billed_revenue), 0) as total_billed_revenue,
    coalesce(sum(billed_revenue_target), 0) as billed_revenue_target,
    coalesce(sum(total_actual_job_costs), 0) as total_actual_job_costs,
    coalesce(sum(gross_profit_amount), 0) as gross_profit_amount,
    case 
        when sum(total_billed_revenue) > 0 
        then (sum(total_billed_revenue) - sum(total_actual_job_costs)) / sum(total_billed_revenue)
        else 0.0
    end as gross_profit_margin_pct,
    case 
        when sum(total_billed_revenue) > 0 
        then (sum(sold_margin_pct * total_billed_revenue) / sum(total_billed_revenue)) - ((sum(total_billed_revenue) - sum(total_actual_job_costs)) / sum(total_billed_revenue))
        else 0.0
    end as margin_fade_pct,
    coalesce(sum(wip_value), 0) as wip_value,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then total_ar_overdue else 0 end), 0) as total_ar_overdue,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then overdue_invoices_count else 0 end), 0) as overdue_invoices_count,
    coalesce(sum(stalled_deals_count), 0) as stalled_deals_count,
    coalesce(sum(stalled_deals_amount), 0) as stalled_deals_amount,
    coalesce(sum(total_booked_pipeline), 0) as total_booked_pipeline,
    coalesce(sum(total_weighted_open_pipeline), 0) as total_weighted_open_pipeline,
    coalesce(sum(total_revenue_forecast), 0) as total_revenue_forecast,
    coalesce(avg(lead_to_cash_days), 29.0) as lead_to_cash_days,
    case 
        when sum(total_billed_revenue) > 0 
        then sum(case when data_origin_share_backfill is not null then total_billed_revenue * data_origin_share_backfill else 0 end) / sum(total_billed_revenue)
        else 0.0
    end as backfill_share_pct
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= current_date
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})`,T=`select
    coalesce(sum(total_billed_revenue), 0) as total_billed_revenue,
    coalesce(sum(billed_revenue_target), 0) as billed_revenue_target,
    coalesce(sum(total_actual_job_costs), 0) as total_actual_job_costs,
    coalesce(sum(gross_profit_amount), 0) as gross_profit_amount,
    case 
        when sum(total_billed_revenue) > 0 
        then (sum(total_billed_revenue) - sum(total_actual_job_costs)) / sum(total_billed_revenue)
        else 0.0
    end as gross_profit_margin_pct,
    case 
        when sum(total_billed_revenue) > 0 
        then (sum(sold_margin_pct * total_billed_revenue) / sum(total_billed_revenue)) - ((sum(total_billed_revenue) - sum(total_actual_job_costs)) / sum(total_billed_revenue))
        else 0.0
    end as margin_fade_pct,
    coalesce(sum(wip_value), 0) as wip_value,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then total_ar_overdue else 0 end), 0) as total_ar_overdue,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then overdue_invoices_count else 0 end), 0) as overdue_invoices_count,
    coalesce(sum(stalled_deals_count), 0) as stalled_deals_count,
    coalesce(sum(stalled_deals_amount), 0) as stalled_deals_amount,
    coalesce(sum(total_booked_pipeline), 0) as total_booked_pipeline,
    coalesce(sum(total_weighted_open_pipeline), 0) as total_weighted_open_pipeline,
    coalesce(sum(total_revenue_forecast), 0) as total_revenue_forecast,
    coalesce(avg(lead_to_cash_days), 29.0) as lead_to_cash_days,
    case 
        when sum(total_billed_revenue) > 0 
        then sum(case when data_origin_share_backfill is not null then total_billed_revenue * data_origin_share_backfill else 0 end) / sum(total_billed_revenue)
        else 0.0
    end as backfill_share_pct
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= current_date
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})`;d.cockpit_summary_data&&(d.cockpit_summary_data instanceof Error?A.initialError=d.cockpit_summary_data:A.initialData=d.cockpit_summary_data,d.cockpit_summary_columns&&(A.knownColumns=d.cockpit_summary_columns));let we,W=!1;const Re=It.createReactive({callback:V=>{t(5,we=V)},execFn:w},{id:"cockpit_summary",...A});Re(T,{noResolve:F,...A}),globalThis[Symbol.for("cockpit_summary")]={get value(){return we}};let K={initialData:void 0,initialError:void 0},X=Ie`select
    min(cast(month_date as date)) as raw_date,
    strftime(month_date, '%b %Y') as month_date,
    sum(total_billed_revenue) as billed_revenue,
    sum(total_actual_job_costs) as job_costs,
    sum(gross_profit_amount) as gross_profit
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and date_trunc('month', month_date) <= date_trunc('month', current_date)
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by 2
order by raw_date asc`,J=`select
    min(cast(month_date as date)) as raw_date,
    strftime(month_date, '%b %Y') as month_date,
    sum(total_billed_revenue) as billed_revenue,
    sum(total_actual_job_costs) as job_costs,
    sum(gross_profit_amount) as gross_profit
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and date_trunc('month', month_date) <= date_trunc('month', current_date)
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by 2
order by raw_date asc`;d.monthly_cash_flow_data&&(d.monthly_cash_flow_data instanceof Error?K.initialError=d.monthly_cash_flow_data:K.initialData=d.monthly_cash_flow_data,d.monthly_cash_flow_columns&&(K.knownColumns=d.monthly_cash_flow_columns));let ke,Oe=!1;const Me=It.createReactive({callback:V=>{t(0,ke=V)},execFn:w},{id:"monthly_cash_flow",...K});Me(J,{noResolve:X,...K}),globalThis[Symbol.for("monthly_cash_flow")]={get value(){return ke}};let ee={initialData:void 0,initialError:void 0},re=Ie`select
    min(cast(month_date as date)) as raw_date,
    strftime(month_date, '%b %Y') as month_date,
    case
        when sum(total_billed_revenue) > 0
        then sum(sold_margin_pct * total_billed_revenue) / sum(total_billed_revenue)
        else avg(sold_margin_pct)
    end as sold_margin_pct,
    case 
        when sum(total_billed_revenue) > 0 
        then (sum(total_billed_revenue) - sum(total_actual_job_costs)) / sum(total_billed_revenue)
        else null
    end as actual_margin_pct
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and date_trunc('month', month_date) <= date_trunc('month', current_date)
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by 2
order by raw_date asc`,Ae=`select
    min(cast(month_date as date)) as raw_date,
    strftime(month_date, '%b %Y') as month_date,
    case
        when sum(total_billed_revenue) > 0
        then sum(sold_margin_pct * total_billed_revenue) / sum(total_billed_revenue)
        else avg(sold_margin_pct)
    end as sold_margin_pct,
    case 
        when sum(total_billed_revenue) > 0 
        then (sum(total_billed_revenue) - sum(total_actual_job_costs)) / sum(total_billed_revenue)
        else null
    end as actual_margin_pct
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and date_trunc('month', month_date) <= date_trunc('month', current_date)
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by 2
order by raw_date asc`;d.margin_fade_trend_data&&(d.margin_fade_trend_data instanceof Error?ee.initialError=d.margin_fade_trend_data:ee.initialData=d.margin_fade_trend_data,d.margin_fade_trend_columns&&(ee.knownColumns=d.margin_fade_trend_columns));let le,Se=!1;const Ee=It.createReactive({callback:V=>{t(1,le=V)},execFn:w},{id:"margin_fade_trend",...ee});Ee(Ae,{noResolve:re,...ee}),globalThis[Symbol.for("margin_fade_trend")]={get value(){return le}};let ie={initialData:void 0,initialError:void 0},xe=Ie`select
    min(cast(month_date as date)) as raw_date,
    strftime(month_date, '%b %Y') as month_date,
    sum(total_weighted_open_pipeline) as weighted_pipeline,
    sum(wip_billing_schedule) as wip_billing_schedule
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= case
    when '${a.time_filter}' in ('mtd', 'qtd') then (date_trunc('month', current_date) + interval '1 month' - interval '1 day')::date
    else (date_trunc('year', current_date) + interval '1 year' - interval '1 day')::date
end
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by 2
order by raw_date asc`,ve=`select
    min(cast(month_date as date)) as raw_date,
    strftime(month_date, '%b %Y') as month_date,
    sum(total_weighted_open_pipeline) as weighted_pipeline,
    sum(wip_billing_schedule) as wip_billing_schedule
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= case
    when '${a.time_filter}' in ('mtd', 'qtd') then (date_trunc('month', current_date) + interval '1 month' - interval '1 day')::date
    else (date_trunc('year', current_date) + interval '1 year' - interval '1 day')::date
end
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by 2
order by raw_date asc`;d.revenue_forecast_chart_data&&(d.revenue_forecast_chart_data instanceof Error?ie.initialError=d.revenue_forecast_chart_data:ie.initialData=d.revenue_forecast_chart_data,d.revenue_forecast_chart_columns&&(ie.knownColumns=d.revenue_forecast_chart_columns));let je,He=!1;const ge=It.createReactive({callback:V=>{t(2,je=V)},execFn:w},{id:"revenue_forecast_chart",...ie});ge(ve,{noResolve:xe,...ie}),globalThis[Symbol.for("revenue_forecast_chart")]={get value(){return je}};let te={initialData:void 0,initialError:void 0},oe=Ie`select
    business_unit,
    round(avg(lead_to_cash_days), 1) as avg_days
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by business_unit
order by avg_days desc`,qe=`select
    business_unit,
    round(avg(lead_to_cash_days), 1) as avg_days
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by business_unit
order by avg_days desc`;d.lead_to_cash_chart_data&&(d.lead_to_cash_chart_data instanceof Error?te.initialError=d.lead_to_cash_chart_data:te.initialData=d.lead_to_cash_chart_data,d.lead_to_cash_chart_columns&&(te.knownColumns=d.lead_to_cash_chart_columns));let Ve,$e=!1;const Ce=It.createReactive({callback:V=>{t(6,Ve=V)},execFn:w},{id:"lead_to_cash_chart",...te});Ce(qe,{noResolve:oe,...te}),globalThis[Symbol.for("lead_to_cash_chart")]={get value(){return Ve}};const We=new Date().toISOString().slice(0,10);let De="ytd";function At(V){const pe=V.endsWith("/")?V:V+"/",Fe=new URLSearchParams(window.location.search).toString().replace(/%2C/g,","),Pe=Fe?`?${Fe}`:"";return(typeof na=="function"?na(pe):pe)+Pe}return Xa(()=>{localStorage.setItem("evidence-theme","light"),document.documentElement.setAttribute("data-theme","light"),document.addEventListener("click",V=>{const pe=V.target.closest("canvas");if(!pe)return;const c=pe.closest("div");if(!c)return;const Pe=(c.parentElement||c).querySelectorAll('div[style*="position"][style*="pointer-events"]');for(const ye of Pe){const Be=(ye.innerText||ye.textContent||"").trim();if(Be&&ye.offsetWidth>0){navigator.clipboard.writeText(Be).then(()=>{ye.style.transition="opacity 0.15s",ye.style.opacity="0.4",setTimeout(()=>{ye.style.opacity="1"},350)});break}}})}),s.$$set=V=>{"data"in V&&t(12,C=V.data)},s.$$.update=()=>{s.$$.dirty[0]&4096&&t(13,{data:d={},customFormattingSettings:E,__db:S}=C,d),s.$$.dirty[0]&8192&&Ln.set(Object.keys(d).length>0),s.$$.dirty[1]&8192&&u.params,s.$$.dirty[0]&16384&&t(16,O=Ie`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(business_unit_id as int)`),s.$$.dirty[0]&16384&&t(17,B=`select distinct
    cast(business_unit_id as text) as business_unit_id,
    business_unit
from analytics.fct_executive_cockpit
where ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(business_unit_id as int)`),s.$$.dirty[0]&491520&&(O||!Q?O||(j(B,{noResolve:O,...I}),t(18,Q=!0)):j(B,{noResolve:O})),s.$$.dirty[0]&16384&&t(20,G=Ie`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(region_id as int)`),s.$$.dirty[0]&16384&&t(21,k=`select distinct
    cast(region_id as text) as region_id,
    region
from analytics.fct_executive_cockpit
where ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
  and (total_billed_revenue > 0 or wip_value > 0 or total_booked_pipeline > 0 or total_weighted_open_pipeline > 0 or total_ar_overdue > 0 or stalled_deals_count > 0 or active_projects_count > 0)
order by cast(region_id as int)`),s.$$.dirty[0]&7864320&&(G||!be?G||(Z(k,{noResolve:G,...U}),t(22,be=!0)):Z(k,{noResolve:G})),s.$$.dirty[0]&16384&&t(24,F=Ie`select
    coalesce(sum(total_billed_revenue), 0) as total_billed_revenue,
    coalesce(sum(billed_revenue_target), 0) as billed_revenue_target,
    coalesce(sum(total_actual_job_costs), 0) as total_actual_job_costs,
    coalesce(sum(gross_profit_amount), 0) as gross_profit_amount,
    case 
        when sum(total_billed_revenue) > 0 
        then (sum(total_billed_revenue) - sum(total_actual_job_costs)) / sum(total_billed_revenue)
        else 0.0
    end as gross_profit_margin_pct,
    case 
        when sum(total_billed_revenue) > 0 
        then (sum(sold_margin_pct * total_billed_revenue) / sum(total_billed_revenue)) - ((sum(total_billed_revenue) - sum(total_actual_job_costs)) / sum(total_billed_revenue))
        else 0.0
    end as margin_fade_pct,
    coalesce(sum(wip_value), 0) as wip_value,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then total_ar_overdue else 0 end), 0) as total_ar_overdue,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then overdue_invoices_count else 0 end), 0) as overdue_invoices_count,
    coalesce(sum(stalled_deals_count), 0) as stalled_deals_count,
    coalesce(sum(stalled_deals_amount), 0) as stalled_deals_amount,
    coalesce(sum(total_booked_pipeline), 0) as total_booked_pipeline,
    coalesce(sum(total_weighted_open_pipeline), 0) as total_weighted_open_pipeline,
    coalesce(sum(total_revenue_forecast), 0) as total_revenue_forecast,
    coalesce(avg(lead_to_cash_days), 29.0) as lead_to_cash_days,
    case 
        when sum(total_billed_revenue) > 0 
        then sum(case when data_origin_share_backfill is not null then total_billed_revenue * data_origin_share_backfill else 0 end) / sum(total_billed_revenue)
        else 0.0
    end as backfill_share_pct
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= current_date
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})`),s.$$.dirty[0]&16384&&t(25,T=`select
    coalesce(sum(total_billed_revenue), 0) as total_billed_revenue,
    coalesce(sum(billed_revenue_target), 0) as billed_revenue_target,
    coalesce(sum(total_actual_job_costs), 0) as total_actual_job_costs,
    coalesce(sum(gross_profit_amount), 0) as gross_profit_amount,
    case 
        when sum(total_billed_revenue) > 0 
        then (sum(total_billed_revenue) - sum(total_actual_job_costs)) / sum(total_billed_revenue)
        else 0.0
    end as gross_profit_margin_pct,
    case 
        when sum(total_billed_revenue) > 0 
        then (sum(sold_margin_pct * total_billed_revenue) / sum(total_billed_revenue)) - ((sum(total_billed_revenue) - sum(total_actual_job_costs)) / sum(total_billed_revenue))
        else 0.0
    end as margin_fade_pct,
    coalesce(sum(wip_value), 0) as wip_value,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then total_ar_overdue else 0 end), 0) as total_ar_overdue,
    coalesce(sum(case when date_trunc('month', month_date) = date_trunc('month', current_date) then overdue_invoices_count else 0 end), 0) as overdue_invoices_count,
    coalesce(sum(stalled_deals_count), 0) as stalled_deals_count,
    coalesce(sum(stalled_deals_amount), 0) as stalled_deals_amount,
    coalesce(sum(total_booked_pipeline), 0) as total_booked_pipeline,
    coalesce(sum(total_weighted_open_pipeline), 0) as total_weighted_open_pipeline,
    coalesce(sum(total_revenue_forecast), 0) as total_revenue_forecast,
    coalesce(avg(lead_to_cash_days), 29.0) as lead_to_cash_days,
    case 
        when sum(total_billed_revenue) > 0 
        then sum(case when data_origin_share_backfill is not null then total_billed_revenue * data_origin_share_backfill else 0 end) / sum(total_billed_revenue)
        else 0.0
    end as backfill_share_pct
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= current_date
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})`),s.$$.dirty[0]&125829120&&(F||!W?F||(Re(T,{noResolve:F,...A}),t(26,W=!0)):Re(T,{noResolve:F})),s.$$.dirty[0]&16384&&t(28,X=Ie`select
    min(cast(month_date as date)) as raw_date,
    strftime(month_date, '%b %Y') as month_date,
    sum(total_billed_revenue) as billed_revenue,
    sum(total_actual_job_costs) as job_costs,
    sum(gross_profit_amount) as gross_profit
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and date_trunc('month', month_date) <= date_trunc('month', current_date)
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by 2
order by raw_date asc`),s.$$.dirty[0]&16384&&t(29,J=`select
    min(cast(month_date as date)) as raw_date,
    strftime(month_date, '%b %Y') as month_date,
    sum(total_billed_revenue) as billed_revenue,
    sum(total_actual_job_costs) as job_costs,
    sum(gross_profit_amount) as gross_profit
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and date_trunc('month', month_date) <= date_trunc('month', current_date)
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by 2
order by raw_date asc`),s.$$.dirty[0]&2013265920&&(X||!Oe?X||(Me(J,{noResolve:X,...K}),t(30,Oe=!0)):Me(J,{noResolve:X})),s.$$.dirty[0]&16384&&t(32,re=Ie`select
    min(cast(month_date as date)) as raw_date,
    strftime(month_date, '%b %Y') as month_date,
    case
        when sum(total_billed_revenue) > 0
        then sum(sold_margin_pct * total_billed_revenue) / sum(total_billed_revenue)
        else avg(sold_margin_pct)
    end as sold_margin_pct,
    case 
        when sum(total_billed_revenue) > 0 
        then (sum(total_billed_revenue) - sum(total_actual_job_costs)) / sum(total_billed_revenue)
        else null
    end as actual_margin_pct
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and date_trunc('month', month_date) <= date_trunc('month', current_date)
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by 2
order by raw_date asc`),s.$$.dirty[0]&16384&&t(33,Ae=`select
    min(cast(month_date as date)) as raw_date,
    strftime(month_date, '%b %Y') as month_date,
    case
        when sum(total_billed_revenue) > 0
        then sum(sold_margin_pct * total_billed_revenue) / sum(total_billed_revenue)
        else avg(sold_margin_pct)
    end as sold_margin_pct,
    case 
        when sum(total_billed_revenue) > 0 
        then (sum(total_billed_revenue) - sum(total_actual_job_costs)) / sum(total_billed_revenue)
        else null
    end as actual_margin_pct
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and date_trunc('month', month_date) <= date_trunc('month', current_date)
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by 2
order by raw_date asc`),s.$$.dirty[1]&15&&(re||!Se?re||(Ee(Ae,{noResolve:re,...ee}),t(34,Se=!0)):Ee(Ae,{noResolve:re})),s.$$.dirty[0]&16384&&t(36,xe=Ie`select
    min(cast(month_date as date)) as raw_date,
    strftime(month_date, '%b %Y') as month_date,
    sum(total_weighted_open_pipeline) as weighted_pipeline,
    sum(wip_billing_schedule) as wip_billing_schedule
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= case
    when '${a.time_filter}' in ('mtd', 'qtd') then (date_trunc('month', current_date) + interval '1 month' - interval '1 day')::date
    else (date_trunc('year', current_date) + interval '1 year' - interval '1 day')::date
end
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by 2
order by raw_date asc`),s.$$.dirty[0]&16384&&t(37,ve=`select
    min(cast(month_date as date)) as raw_date,
    strftime(month_date, '%b %Y') as month_date,
    sum(total_weighted_open_pipeline) as weighted_pipeline,
    sum(wip_billing_schedule) as wip_billing_schedule
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and month_date <= case
    when '${a.time_filter}' in ('mtd', 'qtd') then (date_trunc('month', current_date) + interval '1 month' - interval '1 day')::date
    else (date_trunc('year', current_date) + interval '1 year' - interval '1 day')::date
end
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by 2
order by raw_date asc`),s.$$.dirty[1]&240&&(xe||!He?xe||(ge(ve,{noResolve:xe,...ie}),t(38,He=!0)):ge(ve,{noResolve:xe})),s.$$.dirty[0]&16384&&t(40,oe=Ie`select
    business_unit,
    round(avg(lead_to_cash_days), 1) as avg_days
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by business_unit
order by avg_days desc`),s.$$.dirty[0]&16384&&t(41,qe=`select
    business_unit,
    round(avg(lead_to_cash_days), 1) as avg_days
from analytics.fct_executive_cockpit
where month_date >= case
    when '${a.time_filter}' = 'mtd' then date_trunc('month', current_date)
    when '${a.time_filter}' = 'qtd' then date_trunc('quarter', current_date)
    when '${a.time_filter}' = 'ytd' then date_trunc('year', current_date)
    else '1970-01-01'::date
end
and ('%' in ${a.business_unit.value} or (select null where 0) in ${a.business_unit.value} or cast(business_unit_id as text) in ${a.business_unit.value})
and ('%' in ${a.region.value} or (select null where 0) in ${a.region.value} or cast(region_id as text) in ${a.region.value})
group by business_unit
order by avg_days desc`),s.$$.dirty[1]&3840&&(oe||!$e?oe||(Ce(qe,{noResolve:oe,...te}),t(42,$e=!0)):Ce(qe,{noResolve:oe})),s.$$.dirty[0]&16384&&t(43,De=(a==null?void 0:a.time_filter)||"ytd"),s.$$.dirty[1]&4096&&t(10,n=os(De,We)),s.$$.dirty[0]&1&&t(9,l=$a(Array.from(ke||[]).length)),s.$$.dirty[0]&2&&t(8,r=$a(Array.from(le||[]).length)),s.$$.dirty[0]&4&&t(7,_=$a(Array.from(je||[]).length))},[ke,le,je,Y,P,we,Ve,_,r,l,n,At,C,d,a,I,O,B,Q,U,G,k,be,A,F,T,W,K,X,J,Oe,ee,re,Ae,Se,ie,xe,ve,He,te,oe,qe,$e,De,u]}class ys extends Ea{constructor(e){super(),qa(this,e,us,is,Sa,{data:12},null,[-1,-1])}}export{ys as component};
