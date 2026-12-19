(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const a of document.querySelectorAll('link[rel="modulepreload"]'))r(a);new MutationObserver(a=>{for(const l of a)if(l.type==="childList")for(const u of l.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&r(u)}).observe(document,{childList:!0,subtree:!0});function t(a){const l={};return a.integrity&&(l.integrity=a.integrity),a.referrerPolicy&&(l.referrerPolicy=a.referrerPolicy),a.crossOrigin==="use-credentials"?l.credentials="include":a.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function r(a){if(a.ep)return;a.ep=!0;const l=t(a);fetch(a.href,l)}})();function Vg(s){return s&&s.__esModule&&Object.prototype.hasOwnProperty.call(s,"default")?s.default:s}var Gd={exports:{}},No={},jd={exports:{}},Ct={};/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var c0;function Cx(){if(c0)return Ct;c0=1;var s=Symbol.for("react.element"),e=Symbol.for("react.portal"),t=Symbol.for("react.fragment"),r=Symbol.for("react.strict_mode"),a=Symbol.for("react.profiler"),l=Symbol.for("react.provider"),u=Symbol.for("react.context"),d=Symbol.for("react.forward_ref"),h=Symbol.for("react.suspense"),f=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.iterator;function m(B){return B===null||typeof B!="object"?null:(B=v&&B[v]||B["@@iterator"],typeof B=="function"?B:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},w=Object.assign,E={};function M(B,ie,Fe){this.props=B,this.context=ie,this.refs=E,this.updater=Fe||x}M.prototype.isReactComponent={},M.prototype.setState=function(B,ie){if(typeof B!="object"&&typeof B!="function"&&B!=null)throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,B,ie,"setState")},M.prototype.forceUpdate=function(B){this.updater.enqueueForceUpdate(this,B,"forceUpdate")};function S(){}S.prototype=M.prototype;function L(B,ie,Fe){this.props=B,this.context=ie,this.refs=E,this.updater=Fe||x}var N=L.prototype=new S;N.constructor=L,w(N,M.prototype),N.isPureReactComponent=!0;var R=Array.isArray,O=Object.prototype.hasOwnProperty,z={current:null},P={key:!0,ref:!0,__self:!0,__source:!0};function U(B,ie,Fe){var ee,me={},be=null,Se=null;if(ie!=null)for(ee in ie.ref!==void 0&&(Se=ie.ref),ie.key!==void 0&&(be=""+ie.key),ie)O.call(ie,ee)&&!P.hasOwnProperty(ee)&&(me[ee]=ie[ee]);var Pe=arguments.length-2;if(Pe===1)me.children=Fe;else if(1<Pe){for(var He=Array(Pe),it=0;it<Pe;it++)He[it]=arguments[it+2];me.children=He}if(B&&B.defaultProps)for(ee in Pe=B.defaultProps,Pe)me[ee]===void 0&&(me[ee]=Pe[ee]);return{$$typeof:s,type:B,key:be,ref:Se,props:me,_owner:z.current}}function k(B,ie){return{$$typeof:s,type:B.type,key:ie,ref:B.ref,props:B.props,_owner:B._owner}}function A(B){return typeof B=="object"&&B!==null&&B.$$typeof===s}function H(B){var ie={"=":"=0",":":"=2"};return"$"+B.replace(/[=:]/g,function(Fe){return ie[Fe]})}var te=/\/+/g;function $(B,ie){return typeof B=="object"&&B!==null&&B.key!=null?H(""+B.key):ie.toString(36)}function le(B,ie,Fe,ee,me){var be=typeof B;(be==="undefined"||be==="boolean")&&(B=null);var Se=!1;if(B===null)Se=!0;else switch(be){case"string":case"number":Se=!0;break;case"object":switch(B.$$typeof){case s:case e:Se=!0}}if(Se)return Se=B,me=me(Se),B=ee===""?"."+$(Se,0):ee,R(me)?(Fe="",B!=null&&(Fe=B.replace(te,"$&/")+"/"),le(me,ie,Fe,"",function(it){return it})):me!=null&&(A(me)&&(me=k(me,Fe+(!me.key||Se&&Se.key===me.key?"":(""+me.key).replace(te,"$&/")+"/")+B)),ie.push(me)),1;if(Se=0,ee=ee===""?".":ee+":",R(B))for(var Pe=0;Pe<B.length;Pe++){be=B[Pe];var He=ee+$(be,Pe);Se+=le(be,ie,Fe,He,me)}else if(He=m(B),typeof He=="function")for(B=He.call(B),Pe=0;!(be=B.next()).done;)be=be.value,He=ee+$(be,Pe++),Se+=le(be,ie,Fe,He,me);else if(be==="object")throw ie=String(B),Error("Objects are not valid as a React child (found: "+(ie==="[object Object]"?"object with keys {"+Object.keys(B).join(", ")+"}":ie)+"). If you meant to render a collection of children, use an array instead.");return Se}function de(B,ie,Fe){if(B==null)return B;var ee=[],me=0;return le(B,ee,"","",function(be){return ie.call(Fe,be,me++)}),ee}function oe(B){if(B._status===-1){var ie=B._result;ie=ie(),ie.then(function(Fe){(B._status===0||B._status===-1)&&(B._status=1,B._result=Fe)},function(Fe){(B._status===0||B._status===-1)&&(B._status=2,B._result=Fe)}),B._status===-1&&(B._status=0,B._result=ie)}if(B._status===1)return B._result.default;throw B._result}var he={current:null},j={transition:null},ue={ReactCurrentDispatcher:he,ReactCurrentBatchConfig:j,ReactCurrentOwner:z};function ae(){throw Error("act(...) is not supported in production builds of React.")}return Ct.Children={map:de,forEach:function(B,ie,Fe){de(B,function(){ie.apply(this,arguments)},Fe)},count:function(B){var ie=0;return de(B,function(){ie++}),ie},toArray:function(B){return de(B,function(ie){return ie})||[]},only:function(B){if(!A(B))throw Error("React.Children.only expected to receive a single React element child.");return B}},Ct.Component=M,Ct.Fragment=t,Ct.Profiler=a,Ct.PureComponent=L,Ct.StrictMode=r,Ct.Suspense=h,Ct.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=ue,Ct.act=ae,Ct.cloneElement=function(B,ie,Fe){if(B==null)throw Error("React.cloneElement(...): The argument must be a React element, but you passed "+B+".");var ee=w({},B.props),me=B.key,be=B.ref,Se=B._owner;if(ie!=null){if(ie.ref!==void 0&&(be=ie.ref,Se=z.current),ie.key!==void 0&&(me=""+ie.key),B.type&&B.type.defaultProps)var Pe=B.type.defaultProps;for(He in ie)O.call(ie,He)&&!P.hasOwnProperty(He)&&(ee[He]=ie[He]===void 0&&Pe!==void 0?Pe[He]:ie[He])}var He=arguments.length-2;if(He===1)ee.children=Fe;else if(1<He){Pe=Array(He);for(var it=0;it<He;it++)Pe[it]=arguments[it+2];ee.children=Pe}return{$$typeof:s,type:B.type,key:me,ref:be,props:ee,_owner:Se}},Ct.createContext=function(B){return B={$$typeof:u,_currentValue:B,_currentValue2:B,_threadCount:0,Provider:null,Consumer:null,_defaultValue:null,_globalName:null},B.Provider={$$typeof:l,_context:B},B.Consumer=B},Ct.createElement=U,Ct.createFactory=function(B){var ie=U.bind(null,B);return ie.type=B,ie},Ct.createRef=function(){return{current:null}},Ct.forwardRef=function(B){return{$$typeof:d,render:B}},Ct.isValidElement=A,Ct.lazy=function(B){return{$$typeof:g,_payload:{_status:-1,_result:B},_init:oe}},Ct.memo=function(B,ie){return{$$typeof:f,type:B,compare:ie===void 0?null:ie}},Ct.startTransition=function(B){var ie=j.transition;j.transition={};try{B()}finally{j.transition=ie}},Ct.unstable_act=ae,Ct.useCallback=function(B,ie){return he.current.useCallback(B,ie)},Ct.useContext=function(B){return he.current.useContext(B)},Ct.useDebugValue=function(){},Ct.useDeferredValue=function(B){return he.current.useDeferredValue(B)},Ct.useEffect=function(B,ie){return he.current.useEffect(B,ie)},Ct.useId=function(){return he.current.useId()},Ct.useImperativeHandle=function(B,ie,Fe){return he.current.useImperativeHandle(B,ie,Fe)},Ct.useInsertionEffect=function(B,ie){return he.current.useInsertionEffect(B,ie)},Ct.useLayoutEffect=function(B,ie){return he.current.useLayoutEffect(B,ie)},Ct.useMemo=function(B,ie){return he.current.useMemo(B,ie)},Ct.useReducer=function(B,ie,Fe){return he.current.useReducer(B,ie,Fe)},Ct.useRef=function(B){return he.current.useRef(B)},Ct.useState=function(B){return he.current.useState(B)},Ct.useSyncExternalStore=function(B,ie,Fe){return he.current.useSyncExternalStore(B,ie,Fe)},Ct.useTransition=function(){return he.current.useTransition()},Ct.version="18.3.1",Ct}var u0;function wf(){return u0||(u0=1,jd.exports=Cx()),jd.exports}/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var d0;function Rx(){if(d0)return No;d0=1;var s=wf(),e=Symbol.for("react.element"),t=Symbol.for("react.fragment"),r=Object.prototype.hasOwnProperty,a=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,l={key:!0,ref:!0,__self:!0,__source:!0};function u(d,h,f){var g,v={},m=null,x=null;f!==void 0&&(m=""+f),h.key!==void 0&&(m=""+h.key),h.ref!==void 0&&(x=h.ref);for(g in h)r.call(h,g)&&!l.hasOwnProperty(g)&&(v[g]=h[g]);if(d&&d.defaultProps)for(g in h=d.defaultProps,h)v[g]===void 0&&(v[g]=h[g]);return{$$typeof:e,type:d,key:m,ref:x,props:v,_owner:a.current}}return No.Fragment=t,No.jsx=u,No.jsxs=u,No}var h0;function Px(){return h0||(h0=1,Gd.exports=Rx()),Gd.exports}var _=Px(),ze=wf();const kx=Vg(ze);var ic={},Vd={exports:{}},ii={},Wd={exports:{}},Xd={};/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var f0;function Dx(){return f0||(f0=1,(function(s){function e(j,ue){var ae=j.length;j.push(ue);e:for(;0<ae;){var B=ae-1>>>1,ie=j[B];if(0<a(ie,ue))j[B]=ue,j[ae]=ie,ae=B;else break e}}function t(j){return j.length===0?null:j[0]}function r(j){if(j.length===0)return null;var ue=j[0],ae=j.pop();if(ae!==ue){j[0]=ae;e:for(var B=0,ie=j.length,Fe=ie>>>1;B<Fe;){var ee=2*(B+1)-1,me=j[ee],be=ee+1,Se=j[be];if(0>a(me,ae))be<ie&&0>a(Se,me)?(j[B]=Se,j[be]=ae,B=be):(j[B]=me,j[ee]=ae,B=ee);else if(be<ie&&0>a(Se,ae))j[B]=Se,j[be]=ae,B=be;else break e}}return ue}function a(j,ue){var ae=j.sortIndex-ue.sortIndex;return ae!==0?ae:j.id-ue.id}if(typeof performance=="object"&&typeof performance.now=="function"){var l=performance;s.unstable_now=function(){return l.now()}}else{var u=Date,d=u.now();s.unstable_now=function(){return u.now()-d}}var h=[],f=[],g=1,v=null,m=3,x=!1,w=!1,E=!1,M=typeof setTimeout=="function"?setTimeout:null,S=typeof clearTimeout=="function"?clearTimeout:null,L=typeof setImmediate<"u"?setImmediate:null;typeof navigator<"u"&&navigator.scheduling!==void 0&&navigator.scheduling.isInputPending!==void 0&&navigator.scheduling.isInputPending.bind(navigator.scheduling);function N(j){for(var ue=t(f);ue!==null;){if(ue.callback===null)r(f);else if(ue.startTime<=j)r(f),ue.sortIndex=ue.expirationTime,e(h,ue);else break;ue=t(f)}}function R(j){if(E=!1,N(j),!w)if(t(h)!==null)w=!0,oe(O);else{var ue=t(f);ue!==null&&he(R,ue.startTime-j)}}function O(j,ue){w=!1,E&&(E=!1,S(U),U=-1),x=!0;var ae=m;try{for(N(ue),v=t(h);v!==null&&(!(v.expirationTime>ue)||j&&!H());){var B=v.callback;if(typeof B=="function"){v.callback=null,m=v.priorityLevel;var ie=B(v.expirationTime<=ue);ue=s.unstable_now(),typeof ie=="function"?v.callback=ie:v===t(h)&&r(h),N(ue)}else r(h);v=t(h)}if(v!==null)var Fe=!0;else{var ee=t(f);ee!==null&&he(R,ee.startTime-ue),Fe=!1}return Fe}finally{v=null,m=ae,x=!1}}var z=!1,P=null,U=-1,k=5,A=-1;function H(){return!(s.unstable_now()-A<k)}function te(){if(P!==null){var j=s.unstable_now();A=j;var ue=!0;try{ue=P(!0,j)}finally{ue?$():(z=!1,P=null)}}else z=!1}var $;if(typeof L=="function")$=function(){L(te)};else if(typeof MessageChannel<"u"){var le=new MessageChannel,de=le.port2;le.port1.onmessage=te,$=function(){de.postMessage(null)}}else $=function(){M(te,0)};function oe(j){P=j,z||(z=!0,$())}function he(j,ue){U=M(function(){j(s.unstable_now())},ue)}s.unstable_IdlePriority=5,s.unstable_ImmediatePriority=1,s.unstable_LowPriority=4,s.unstable_NormalPriority=3,s.unstable_Profiling=null,s.unstable_UserBlockingPriority=2,s.unstable_cancelCallback=function(j){j.callback=null},s.unstable_continueExecution=function(){w||x||(w=!0,oe(O))},s.unstable_forceFrameRate=function(j){0>j||125<j?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):k=0<j?Math.floor(1e3/j):5},s.unstable_getCurrentPriorityLevel=function(){return m},s.unstable_getFirstCallbackNode=function(){return t(h)},s.unstable_next=function(j){switch(m){case 1:case 2:case 3:var ue=3;break;default:ue=m}var ae=m;m=ue;try{return j()}finally{m=ae}},s.unstable_pauseExecution=function(){},s.unstable_requestPaint=function(){},s.unstable_runWithPriority=function(j,ue){switch(j){case 1:case 2:case 3:case 4:case 5:break;default:j=3}var ae=m;m=j;try{return ue()}finally{m=ae}},s.unstable_scheduleCallback=function(j,ue,ae){var B=s.unstable_now();switch(typeof ae=="object"&&ae!==null?(ae=ae.delay,ae=typeof ae=="number"&&0<ae?B+ae:B):ae=B,j){case 1:var ie=-1;break;case 2:ie=250;break;case 5:ie=1073741823;break;case 4:ie=1e4;break;default:ie=5e3}return ie=ae+ie,j={id:g++,callback:ue,priorityLevel:j,startTime:ae,expirationTime:ie,sortIndex:-1},ae>B?(j.sortIndex=ae,e(f,j),t(h)===null&&j===t(f)&&(E?(S(U),U=-1):E=!0,he(R,ae-B))):(j.sortIndex=ie,e(h,j),w||x||(w=!0,oe(O))),j},s.unstable_shouldYield=H,s.unstable_wrapCallback=function(j){var ue=m;return function(){var ae=m;m=ue;try{return j.apply(this,arguments)}finally{m=ae}}}})(Xd)),Xd}var p0;function Lx(){return p0||(p0=1,Wd.exports=Dx()),Wd.exports}/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var m0;function Nx(){if(m0)return ii;m0=1;var s=wf(),e=Lx();function t(n){for(var i="https://reactjs.org/docs/error-decoder.html?invariant="+n,o=1;o<arguments.length;o++)i+="&args[]="+encodeURIComponent(arguments[o]);return"Minified React error #"+n+"; visit "+i+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}var r=new Set,a={};function l(n,i){u(n,i),u(n+"Capture",i)}function u(n,i){for(a[n]=i,n=0;n<i.length;n++)r.add(i[n])}var d=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),h=Object.prototype.hasOwnProperty,f=/^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,g={},v={};function m(n){return h.call(v,n)?!0:h.call(g,n)?!1:f.test(n)?v[n]=!0:(g[n]=!0,!1)}function x(n,i,o,c){if(o!==null&&o.type===0)return!1;switch(typeof i){case"function":case"symbol":return!0;case"boolean":return c?!1:o!==null?!o.acceptsBooleans:(n=n.toLowerCase().slice(0,5),n!=="data-"&&n!=="aria-");default:return!1}}function w(n,i,o,c){if(i===null||typeof i>"u"||x(n,i,o,c))return!0;if(c)return!1;if(o!==null)switch(o.type){case 3:return!i;case 4:return i===!1;case 5:return isNaN(i);case 6:return isNaN(i)||1>i}return!1}function E(n,i,o,c,p,y,b){this.acceptsBooleans=i===2||i===3||i===4,this.attributeName=c,this.attributeNamespace=p,this.mustUseProperty=o,this.propertyName=n,this.type=i,this.sanitizeURL=y,this.removeEmptyString=b}var M={};"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(n){M[n]=new E(n,0,!1,n,null,!1,!1)}),[["acceptCharset","accept-charset"],["className","class"],["htmlFor","for"],["httpEquiv","http-equiv"]].forEach(function(n){var i=n[0];M[i]=new E(i,1,!1,n[1],null,!1,!1)}),["contentEditable","draggable","spellCheck","value"].forEach(function(n){M[n]=new E(n,2,!1,n.toLowerCase(),null,!1,!1)}),["autoReverse","externalResourcesRequired","focusable","preserveAlpha"].forEach(function(n){M[n]=new E(n,2,!1,n,null,!1,!1)}),"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(n){M[n]=new E(n,3,!1,n.toLowerCase(),null,!1,!1)}),["checked","multiple","muted","selected"].forEach(function(n){M[n]=new E(n,3,!0,n,null,!1,!1)}),["capture","download"].forEach(function(n){M[n]=new E(n,4,!1,n,null,!1,!1)}),["cols","rows","size","span"].forEach(function(n){M[n]=new E(n,6,!1,n,null,!1,!1)}),["rowSpan","start"].forEach(function(n){M[n]=new E(n,5,!1,n.toLowerCase(),null,!1,!1)});var S=/[\-:]([a-z])/g;function L(n){return n[1].toUpperCase()}"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(n){var i=n.replace(S,L);M[i]=new E(i,1,!1,n,null,!1,!1)}),"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(n){var i=n.replace(S,L);M[i]=new E(i,1,!1,n,"http://www.w3.org/1999/xlink",!1,!1)}),["xml:base","xml:lang","xml:space"].forEach(function(n){var i=n.replace(S,L);M[i]=new E(i,1,!1,n,"http://www.w3.org/XML/1998/namespace",!1,!1)}),["tabIndex","crossOrigin"].forEach(function(n){M[n]=new E(n,1,!1,n.toLowerCase(),null,!1,!1)}),M.xlinkHref=new E("xlinkHref",1,!1,"xlink:href","http://www.w3.org/1999/xlink",!0,!1),["src","href","action","formAction"].forEach(function(n){M[n]=new E(n,1,!1,n.toLowerCase(),null,!0,!0)});function N(n,i,o,c){var p=M.hasOwnProperty(i)?M[i]:null;(p!==null?p.type!==0:c||!(2<i.length)||i[0]!=="o"&&i[0]!=="O"||i[1]!=="n"&&i[1]!=="N")&&(w(i,o,p,c)&&(o=null),c||p===null?m(i)&&(o===null?n.removeAttribute(i):n.setAttribute(i,""+o)):p.mustUseProperty?n[p.propertyName]=o===null?p.type===3?!1:"":o:(i=p.attributeName,c=p.attributeNamespace,o===null?n.removeAttribute(i):(p=p.type,o=p===3||p===4&&o===!0?"":""+o,c?n.setAttributeNS(c,i,o):n.setAttribute(i,o))))}var R=s.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,O=Symbol.for("react.element"),z=Symbol.for("react.portal"),P=Symbol.for("react.fragment"),U=Symbol.for("react.strict_mode"),k=Symbol.for("react.profiler"),A=Symbol.for("react.provider"),H=Symbol.for("react.context"),te=Symbol.for("react.forward_ref"),$=Symbol.for("react.suspense"),le=Symbol.for("react.suspense_list"),de=Symbol.for("react.memo"),oe=Symbol.for("react.lazy"),he=Symbol.for("react.offscreen"),j=Symbol.iterator;function ue(n){return n===null||typeof n!="object"?null:(n=j&&n[j]||n["@@iterator"],typeof n=="function"?n:null)}var ae=Object.assign,B;function ie(n){if(B===void 0)try{throw Error()}catch(o){var i=o.stack.trim().match(/\n( *(at )?)/);B=i&&i[1]||""}return`
`+B+n}var Fe=!1;function ee(n,i){if(!n||Fe)return"";Fe=!0;var o=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{if(i)if(i=function(){throw Error()},Object.defineProperty(i.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(i,[])}catch(ne){var c=ne}Reflect.construct(n,[],i)}else{try{i.call()}catch(ne){c=ne}n.call(i.prototype)}else{try{throw Error()}catch(ne){c=ne}n()}}catch(ne){if(ne&&c&&typeof ne.stack=="string"){for(var p=ne.stack.split(`
`),y=c.stack.split(`
`),b=p.length-1,F=y.length-1;1<=b&&0<=F&&p[b]!==y[F];)F--;for(;1<=b&&0<=F;b--,F--)if(p[b]!==y[F]){if(b!==1||F!==1)do if(b--,F--,0>F||p[b]!==y[F]){var G=`
`+p[b].replace(" at new "," at ");return n.displayName&&G.includes("<anonymous>")&&(G=G.replace("<anonymous>",n.displayName)),G}while(1<=b&&0<=F);break}}}finally{Fe=!1,Error.prepareStackTrace=o}return(n=n?n.displayName||n.name:"")?ie(n):""}function me(n){switch(n.tag){case 5:return ie(n.type);case 16:return ie("Lazy");case 13:return ie("Suspense");case 19:return ie("SuspenseList");case 0:case 2:case 15:return n=ee(n.type,!1),n;case 11:return n=ee(n.type.render,!1),n;case 1:return n=ee(n.type,!0),n;default:return""}}function be(n){if(n==null)return null;if(typeof n=="function")return n.displayName||n.name||null;if(typeof n=="string")return n;switch(n){case P:return"Fragment";case z:return"Portal";case k:return"Profiler";case U:return"StrictMode";case $:return"Suspense";case le:return"SuspenseList"}if(typeof n=="object")switch(n.$$typeof){case H:return(n.displayName||"Context")+".Consumer";case A:return(n._context.displayName||"Context")+".Provider";case te:var i=n.render;return n=n.displayName,n||(n=i.displayName||i.name||"",n=n!==""?"ForwardRef("+n+")":"ForwardRef"),n;case de:return i=n.displayName||null,i!==null?i:be(n.type)||"Memo";case oe:i=n._payload,n=n._init;try{return be(n(i))}catch{}}return null}function Se(n){var i=n.type;switch(n.tag){case 24:return"Cache";case 9:return(i.displayName||"Context")+".Consumer";case 10:return(i._context.displayName||"Context")+".Provider";case 18:return"DehydratedFragment";case 11:return n=i.render,n=n.displayName||n.name||"",i.displayName||(n!==""?"ForwardRef("+n+")":"ForwardRef");case 7:return"Fragment";case 5:return i;case 4:return"Portal";case 3:return"Root";case 6:return"Text";case 16:return be(i);case 8:return i===U?"StrictMode":"Mode";case 22:return"Offscreen";case 12:return"Profiler";case 21:return"Scope";case 13:return"Suspense";case 19:return"SuspenseList";case 25:return"TracingMarker";case 1:case 0:case 17:case 2:case 14:case 15:if(typeof i=="function")return i.displayName||i.name||null;if(typeof i=="string")return i}return null}function Pe(n){switch(typeof n){case"boolean":case"number":case"string":case"undefined":return n;case"object":return n;default:return""}}function He(n){var i=n.type;return(n=n.nodeName)&&n.toLowerCase()==="input"&&(i==="checkbox"||i==="radio")}function it(n){var i=He(n)?"checked":"value",o=Object.getOwnPropertyDescriptor(n.constructor.prototype,i),c=""+n[i];if(!n.hasOwnProperty(i)&&typeof o<"u"&&typeof o.get=="function"&&typeof o.set=="function"){var p=o.get,y=o.set;return Object.defineProperty(n,i,{configurable:!0,get:function(){return p.call(this)},set:function(b){c=""+b,y.call(this,b)}}),Object.defineProperty(n,i,{enumerable:o.enumerable}),{getValue:function(){return c},setValue:function(b){c=""+b},stopTracking:function(){n._valueTracker=null,delete n[i]}}}}function Ht(n){n._valueTracker||(n._valueTracker=it(n))}function At(n){if(!n)return!1;var i=n._valueTracker;if(!i)return!0;var o=i.getValue(),c="";return n&&(c=He(n)?n.checked?"true":"false":n.value),n=c,n!==o?(i.setValue(n),!0):!1}function Gt(n){if(n=n||(typeof document<"u"?document:void 0),typeof n>"u")return null;try{return n.activeElement||n.body}catch{return n.body}}function K(n,i){var o=i.checked;return ae({},i,{defaultChecked:void 0,defaultValue:void 0,value:void 0,checked:o??n._wrapperState.initialChecked})}function yn(n,i){var o=i.defaultValue==null?"":i.defaultValue,c=i.checked!=null?i.checked:i.defaultChecked;o=Pe(i.value!=null?i.value:o),n._wrapperState={initialChecked:c,initialValue:o,controlled:i.type==="checkbox"||i.type==="radio"?i.checked!=null:i.value!=null}}function mt(n,i){i=i.checked,i!=null&&N(n,"checked",i,!1)}function St(n,i){mt(n,i);var o=Pe(i.value),c=i.type;if(o!=null)c==="number"?(o===0&&n.value===""||n.value!=o)&&(n.value=""+o):n.value!==""+o&&(n.value=""+o);else if(c==="submit"||c==="reset"){n.removeAttribute("value");return}i.hasOwnProperty("value")?Ut(n,i.type,o):i.hasOwnProperty("defaultValue")&&Ut(n,i.type,Pe(i.defaultValue)),i.checked==null&&i.defaultChecked!=null&&(n.defaultChecked=!!i.defaultChecked)}function et(n,i,o){if(i.hasOwnProperty("value")||i.hasOwnProperty("defaultValue")){var c=i.type;if(!(c!=="submit"&&c!=="reset"||i.value!==void 0&&i.value!==null))return;i=""+n._wrapperState.initialValue,o||i===n.value||(n.value=i),n.defaultValue=i}o=n.name,o!==""&&(n.name=""),n.defaultChecked=!!n._wrapperState.initialChecked,o!==""&&(n.name=o)}function Ut(n,i,o){(i!=="number"||Gt(n.ownerDocument)!==n)&&(o==null?n.defaultValue=""+n._wrapperState.initialValue:n.defaultValue!==""+o&&(n.defaultValue=""+o))}var Je=Array.isArray;function I(n,i,o,c){if(n=n.options,i){i={};for(var p=0;p<o.length;p++)i["$"+o[p]]=!0;for(o=0;o<n.length;o++)p=i.hasOwnProperty("$"+n[o].value),n[o].selected!==p&&(n[o].selected=p),p&&c&&(n[o].defaultSelected=!0)}else{for(o=""+Pe(o),i=null,p=0;p<n.length;p++){if(n[p].value===o){n[p].selected=!0,c&&(n[p].defaultSelected=!0);return}i!==null||n[p].disabled||(i=n[p])}i!==null&&(i.selected=!0)}}function T(n,i){if(i.dangerouslySetInnerHTML!=null)throw Error(t(91));return ae({},i,{value:void 0,defaultValue:void 0,children:""+n._wrapperState.initialValue})}function J(n,i){var o=i.value;if(o==null){if(o=i.children,i=i.defaultValue,o!=null){if(i!=null)throw Error(t(92));if(Je(o)){if(1<o.length)throw Error(t(93));o=o[0]}i=o}i==null&&(i=""),o=i}n._wrapperState={initialValue:Pe(o)}}function pe(n,i){var o=Pe(i.value),c=Pe(i.defaultValue);o!=null&&(o=""+o,o!==n.value&&(n.value=o),i.defaultValue==null&&n.defaultValue!==o&&(n.defaultValue=o)),c!=null&&(n.defaultValue=""+c)}function ve(n){var i=n.textContent;i===n._wrapperState.initialValue&&i!==""&&i!==null&&(n.value=i)}function ge(n){switch(n){case"svg":return"http://www.w3.org/2000/svg";case"math":return"http://www.w3.org/1998/Math/MathML";default:return"http://www.w3.org/1999/xhtml"}}function Ke(n,i){return n==null||n==="http://www.w3.org/1999/xhtml"?ge(i):n==="http://www.w3.org/2000/svg"&&i==="foreignObject"?"http://www.w3.org/1999/xhtml":n}var ke,Ie=(function(n){return typeof MSApp<"u"&&MSApp.execUnsafeLocalFunction?function(i,o,c,p){MSApp.execUnsafeLocalFunction(function(){return n(i,o,c,p)})}:n})(function(n,i){if(n.namespaceURI!=="http://www.w3.org/2000/svg"||"innerHTML"in n)n.innerHTML=i;else{for(ke=ke||document.createElement("div"),ke.innerHTML="<svg>"+i.valueOf().toString()+"</svg>",i=ke.firstChild;n.firstChild;)n.removeChild(n.firstChild);for(;i.firstChild;)n.appendChild(i.firstChild)}});function gt(n,i){if(i){var o=n.firstChild;if(o&&o===n.lastChild&&o.nodeType===3){o.nodeValue=i;return}}n.textContent=i}var we={animationIterationCount:!0,aspectRatio:!0,borderImageOutset:!0,borderImageSlice:!0,borderImageWidth:!0,boxFlex:!0,boxFlexGroup:!0,boxOrdinalGroup:!0,columnCount:!0,columns:!0,flex:!0,flexGrow:!0,flexPositive:!0,flexShrink:!0,flexNegative:!0,flexOrder:!0,gridArea:!0,gridRow:!0,gridRowEnd:!0,gridRowSpan:!0,gridRowStart:!0,gridColumn:!0,gridColumnEnd:!0,gridColumnSpan:!0,gridColumnStart:!0,fontWeight:!0,lineClamp:!0,lineHeight:!0,opacity:!0,order:!0,orphans:!0,tabSize:!0,widows:!0,zIndex:!0,zoom:!0,fillOpacity:!0,floodOpacity:!0,stopOpacity:!0,strokeDasharray:!0,strokeDashoffset:!0,strokeMiterlimit:!0,strokeOpacity:!0,strokeWidth:!0},Ve=["Webkit","ms","Moz","O"];Object.keys(we).forEach(function(n){Ve.forEach(function(i){i=i+n.charAt(0).toUpperCase()+n.substring(1),we[i]=we[n]})});function Oe(n,i,o){return i==null||typeof i=="boolean"||i===""?"":o||typeof i!="number"||i===0||we.hasOwnProperty(n)&&we[n]?(""+i).trim():i+"px"}function rt(n,i){n=n.style;for(var o in i)if(i.hasOwnProperty(o)){var c=o.indexOf("--")===0,p=Oe(o,i[o],c);o==="float"&&(o="cssFloat"),c?n.setProperty(o,p):n[o]=p}}var Ge=ae({menuitem:!0},{area:!0,base:!0,br:!0,col:!0,embed:!0,hr:!0,img:!0,input:!0,keygen:!0,link:!0,meta:!0,param:!0,source:!0,track:!0,wbr:!0});function Mt(n,i){if(i){if(Ge[n]&&(i.children!=null||i.dangerouslySetInnerHTML!=null))throw Error(t(137,n));if(i.dangerouslySetInnerHTML!=null){if(i.children!=null)throw Error(t(60));if(typeof i.dangerouslySetInnerHTML!="object"||!("__html"in i.dangerouslySetInnerHTML))throw Error(t(61))}if(i.style!=null&&typeof i.style!="object")throw Error(t(62))}}function lt(n,i){if(n.indexOf("-")===-1)return typeof i.is=="string";switch(n){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Tt=null;function W(n){return n=n.target||n.srcElement||window,n.correspondingUseElement&&(n=n.correspondingUseElement),n.nodeType===3?n.parentNode:n}var De=null,ce=null,_e=null;function Ue(n){if(n=xo(n)){if(typeof De!="function")throw Error(t(280));var i=n.stateNode;i&&(i=vl(i),De(n.stateNode,n.type,i))}}function Le(n){ce?_e?_e.push(n):_e=[n]:ce=n}function ct(){if(ce){var n=ce,i=_e;if(_e=ce=null,Ue(n),i)for(n=0;n<i.length;n++)Ue(i[n])}}function zt(n,i){return n(i)}function on(){}var Dt=!1;function kn(n,i,o){if(Dt)return n(i,o);Dt=!0;try{return zt(n,i,o)}finally{Dt=!1,(ce!==null||_e!==null)&&(on(),ct())}}function Tn(n,i){var o=n.stateNode;if(o===null)return null;var c=vl(o);if(c===null)return null;o=c[i];e:switch(i){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(c=!c.disabled)||(n=n.type,c=!(n==="button"||n==="input"||n==="select"||n==="textarea")),n=!c;break e;default:n=!1}if(n)return null;if(o&&typeof o!="function")throw Error(t(231,i,typeof o));return o}var Ur=!1;if(d)try{var Qi={};Object.defineProperty(Qi,"passive",{get:function(){Ur=!0}}),window.addEventListener("test",Qi,Qi),window.removeEventListener("test",Qi,Qi)}catch{Ur=!1}function Pi(n,i,o,c,p,y,b,F,G){var ne=Array.prototype.slice.call(arguments,3);try{i.apply(o,ne)}catch(ye){this.onError(ye)}}var ki=!1,ur=null,Di=!1,Li=null,Fr={onError:function(n){ki=!0,ur=n}};function li(n,i,o,c,p,y,b,F,G){ki=!1,ur=null,Pi.apply(Fr,arguments)}function D(n,i,o,c,p,y,b,F,G){if(li.apply(this,arguments),ki){if(ki){var ne=ur;ki=!1,ur=null}else throw Error(t(198));Di||(Di=!0,Li=ne)}}function fe(n){var i=n,o=n;if(n.alternate)for(;i.return;)i=i.return;else{n=i;do i=n,(i.flags&4098)!==0&&(o=i.return),n=i.return;while(n)}return i.tag===3?o:null}function je(n){if(n.tag===13){var i=n.memoizedState;if(i===null&&(n=n.alternate,n!==null&&(i=n.memoizedState)),i!==null)return i.dehydrated}return null}function ft(n){if(fe(n)!==n)throw Error(t(188))}function ci(n){var i=n.alternate;if(!i){if(i=fe(n),i===null)throw Error(t(188));return i!==n?null:n}for(var o=n,c=i;;){var p=o.return;if(p===null)break;var y=p.alternate;if(y===null){if(c=p.return,c!==null){o=c;continue}break}if(p.child===y.child){for(y=p.child;y;){if(y===o)return ft(p),n;if(y===c)return ft(p),i;y=y.sibling}throw Error(t(188))}if(o.return!==c.return)o=p,c=y;else{for(var b=!1,F=p.child;F;){if(F===o){b=!0,o=p,c=y;break}if(F===c){b=!0,c=p,o=y;break}F=F.sibling}if(!b){for(F=y.child;F;){if(F===o){b=!0,o=y,c=p;break}if(F===c){b=!0,c=y,o=p;break}F=F.sibling}if(!b)throw Error(t(189))}}if(o.alternate!==c)throw Error(t(190))}if(o.tag!==3)throw Error(t(188));return o.stateNode.current===o?n:i}function C(n){return n=ci(n),n!==null?X(n):null}function X(n){if(n.tag===5||n.tag===6)return n;for(n=n.child;n!==null;){var i=X(n);if(i!==null)return i;n=n.sibling}return null}var re=e.unstable_scheduleCallback,se=e.unstable_cancelCallback,Y=e.unstable_shouldYield,Ce=e.unstable_requestPaint,Te=e.unstable_now,qe=e.unstable_getCurrentPriorityLevel,Ye=e.unstable_ImmediatePriority,ut=e.unstable_UserBlockingPriority,ht=e.unstable_NormalPriority,Ze=e.unstable_LowPriority,Lt=e.unstable_IdlePriority,Bt=null,Pt=null;function Dn(n){if(Pt&&typeof Pt.onCommitFiberRoot=="function")try{Pt.onCommitFiberRoot(Bt,n,void 0,(n.current.flags&128)===128)}catch{}}var _t=Math.clz32?Math.clz32:Ft,tt=Math.log,Ni=Math.LN2;function Ft(n){return n>>>=0,n===0?32:31-(tt(n)/Ni|0)|0}var Ln=64,Ii=4194304;function fn(n){switch(n&-n){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n&4194240;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return n&130023424;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 1073741824;default:return n}}function Ji(n,i){var o=n.pendingLanes;if(o===0)return 0;var c=0,p=n.suspendedLanes,y=n.pingedLanes,b=o&268435455;if(b!==0){var F=b&~p;F!==0?c=fn(F):(y&=b,y!==0&&(c=fn(y)))}else b=o&~p,b!==0?c=fn(b):y!==0&&(c=fn(y));if(c===0)return 0;if(i!==0&&i!==c&&(i&p)===0&&(p=c&-c,y=i&-i,p>=y||p===16&&(y&4194240)!==0))return i;if((c&4)!==0&&(c|=o&16),i=n.entangledLanes,i!==0)for(n=n.entanglements,i&=c;0<i;)o=31-_t(i),p=1<<o,c|=n[o],i&=~p;return c}function Yt(n,i){switch(n){case 1:case 2:case 4:return i+250;case 8:case 16:case 32:case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return i+5e3;case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:return-1;case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function vi(n,i){for(var o=n.suspendedLanes,c=n.pingedLanes,p=n.expirationTimes,y=n.pendingLanes;0<y;){var b=31-_t(y),F=1<<b,G=p[b];G===-1?((F&o)===0||(F&c)!==0)&&(p[b]=Yt(F,i)):G<=i&&(n.expiredLanes|=F),y&=~F}}function dr(n){return n=n.pendingLanes&-1073741825,n!==0?n:n&1073741824?1073741824:0}function Gn(){var n=Ln;return Ln<<=1,(Ln&4194240)===0&&(Ln=64),n}function xi(n){for(var i=[],o=0;31>o;o++)i.push(n);return i}function Zn(n,i,o){n.pendingLanes|=i,i!==536870912&&(n.suspendedLanes=0,n.pingedLanes=0),n=n.eventTimes,i=31-_t(i),n[i]=o}function nl(n,i){var o=n.pendingLanes&~i;n.pendingLanes=i,n.suspendedLanes=0,n.pingedLanes=0,n.expiredLanes&=i,n.mutableReadLanes&=i,n.entangledLanes&=i,i=n.entanglements;var c=n.eventTimes;for(n=n.expirationTimes;0<o;){var p=31-_t(o),y=1<<p;i[p]=0,c[p]=-1,n[p]=-1,o&=~y}}function du(n,i){var o=n.entangledLanes|=i;for(n=n.entanglements;o;){var c=31-_t(o),p=1<<c;p&i|n[c]&i&&(n[c]|=i),o&=~p}}var jt=0;function Hf(n){return n&=-n,1<n?4<n?(n&268435455)!==0?16:536870912:4:1}var Gf,hu,jf,Vf,Wf,fu=!1,il=[],Or=null,zr=null,Br=null,no=new Map,io=new Map,Hr=[],q_="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");function Xf(n,i){switch(n){case"focusin":case"focusout":Or=null;break;case"dragenter":case"dragleave":zr=null;break;case"mouseover":case"mouseout":Br=null;break;case"pointerover":case"pointerout":no.delete(i.pointerId);break;case"gotpointercapture":case"lostpointercapture":io.delete(i.pointerId)}}function ro(n,i,o,c,p,y){return n===null||n.nativeEvent!==y?(n={blockedOn:i,domEventName:o,eventSystemFlags:c,nativeEvent:y,targetContainers:[p]},i!==null&&(i=xo(i),i!==null&&hu(i)),n):(n.eventSystemFlags|=c,i=n.targetContainers,p!==null&&i.indexOf(p)===-1&&i.push(p),n)}function Z_(n,i,o,c,p){switch(i){case"focusin":return Or=ro(Or,n,i,o,c,p),!0;case"dragenter":return zr=ro(zr,n,i,o,c,p),!0;case"mouseover":return Br=ro(Br,n,i,o,c,p),!0;case"pointerover":var y=p.pointerId;return no.set(y,ro(no.get(y)||null,n,i,o,c,p)),!0;case"gotpointercapture":return y=p.pointerId,io.set(y,ro(io.get(y)||null,n,i,o,c,p)),!0}return!1}function Kf(n){var i=_s(n.target);if(i!==null){var o=fe(i);if(o!==null){if(i=o.tag,i===13){if(i=je(o),i!==null){n.blockedOn=i,Wf(n.priority,function(){jf(o)});return}}else if(i===3&&o.stateNode.current.memoizedState.isDehydrated){n.blockedOn=o.tag===3?o.stateNode.containerInfo:null;return}}}n.blockedOn=null}function rl(n){if(n.blockedOn!==null)return!1;for(var i=n.targetContainers;0<i.length;){var o=mu(n.domEventName,n.eventSystemFlags,i[0],n.nativeEvent);if(o===null){o=n.nativeEvent;var c=new o.constructor(o.type,o);Tt=c,o.target.dispatchEvent(c),Tt=null}else return i=xo(o),i!==null&&hu(i),n.blockedOn=o,!1;i.shift()}return!0}function Yf(n,i,o){rl(n)&&o.delete(i)}function Q_(){fu=!1,Or!==null&&rl(Or)&&(Or=null),zr!==null&&rl(zr)&&(zr=null),Br!==null&&rl(Br)&&(Br=null),no.forEach(Yf),io.forEach(Yf)}function so(n,i){n.blockedOn===i&&(n.blockedOn=null,fu||(fu=!0,e.unstable_scheduleCallback(e.unstable_NormalPriority,Q_)))}function ao(n){function i(p){return so(p,n)}if(0<il.length){so(il[0],n);for(var o=1;o<il.length;o++){var c=il[o];c.blockedOn===n&&(c.blockedOn=null)}}for(Or!==null&&so(Or,n),zr!==null&&so(zr,n),Br!==null&&so(Br,n),no.forEach(i),io.forEach(i),o=0;o<Hr.length;o++)c=Hr[o],c.blockedOn===n&&(c.blockedOn=null);for(;0<Hr.length&&(o=Hr[0],o.blockedOn===null);)Kf(o),o.blockedOn===null&&Hr.shift()}var Qs=R.ReactCurrentBatchConfig,sl=!0;function J_(n,i,o,c){var p=jt,y=Qs.transition;Qs.transition=null;try{jt=1,pu(n,i,o,c)}finally{jt=p,Qs.transition=y}}function ev(n,i,o,c){var p=jt,y=Qs.transition;Qs.transition=null;try{jt=4,pu(n,i,o,c)}finally{jt=p,Qs.transition=y}}function pu(n,i,o,c){if(sl){var p=mu(n,i,o,c);if(p===null)Du(n,i,c,al,o),Xf(n,c);else if(Z_(p,n,i,o,c))c.stopPropagation();else if(Xf(n,c),i&4&&-1<q_.indexOf(n)){for(;p!==null;){var y=xo(p);if(y!==null&&Gf(y),y=mu(n,i,o,c),y===null&&Du(n,i,c,al,o),y===p)break;p=y}p!==null&&c.stopPropagation()}else Du(n,i,c,null,o)}}var al=null;function mu(n,i,o,c){if(al=null,n=W(c),n=_s(n),n!==null)if(i=fe(n),i===null)n=null;else if(o=i.tag,o===13){if(n=je(i),n!==null)return n;n=null}else if(o===3){if(i.stateNode.current.memoizedState.isDehydrated)return i.tag===3?i.stateNode.containerInfo:null;n=null}else i!==n&&(n=null);return al=n,null}function $f(n){switch(n){case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 1;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"toggle":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 4;case"message":switch(qe()){case Ye:return 1;case ut:return 4;case ht:case Ze:return 16;case Lt:return 536870912;default:return 16}default:return 16}}var Gr=null,gu=null,ol=null;function qf(){if(ol)return ol;var n,i=gu,o=i.length,c,p="value"in Gr?Gr.value:Gr.textContent,y=p.length;for(n=0;n<o&&i[n]===p[n];n++);var b=o-n;for(c=1;c<=b&&i[o-c]===p[y-c];c++);return ol=p.slice(n,1<c?1-c:void 0)}function ll(n){var i=n.keyCode;return"charCode"in n?(n=n.charCode,n===0&&i===13&&(n=13)):n=i,n===10&&(n=13),32<=n||n===13?n:0}function cl(){return!0}function Zf(){return!1}function ui(n){function i(o,c,p,y,b){this._reactName=o,this._targetInst=p,this.type=c,this.nativeEvent=y,this.target=b,this.currentTarget=null;for(var F in n)n.hasOwnProperty(F)&&(o=n[F],this[F]=o?o(y):y[F]);return this.isDefaultPrevented=(y.defaultPrevented!=null?y.defaultPrevented:y.returnValue===!1)?cl:Zf,this.isPropagationStopped=Zf,this}return ae(i.prototype,{preventDefault:function(){this.defaultPrevented=!0;var o=this.nativeEvent;o&&(o.preventDefault?o.preventDefault():typeof o.returnValue!="unknown"&&(o.returnValue=!1),this.isDefaultPrevented=cl)},stopPropagation:function(){var o=this.nativeEvent;o&&(o.stopPropagation?o.stopPropagation():typeof o.cancelBubble!="unknown"&&(o.cancelBubble=!0),this.isPropagationStopped=cl)},persist:function(){},isPersistent:cl}),i}var Js={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(n){return n.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},_u=ui(Js),oo=ae({},Js,{view:0,detail:0}),tv=ui(oo),vu,xu,lo,ul=ae({},oo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:Su,button:0,buttons:0,relatedTarget:function(n){return n.relatedTarget===void 0?n.fromElement===n.srcElement?n.toElement:n.fromElement:n.relatedTarget},movementX:function(n){return"movementX"in n?n.movementX:(n!==lo&&(lo&&n.type==="mousemove"?(vu=n.screenX-lo.screenX,xu=n.screenY-lo.screenY):xu=vu=0,lo=n),vu)},movementY:function(n){return"movementY"in n?n.movementY:xu}}),Qf=ui(ul),nv=ae({},ul,{dataTransfer:0}),iv=ui(nv),rv=ae({},oo,{relatedTarget:0}),yu=ui(rv),sv=ae({},Js,{animationName:0,elapsedTime:0,pseudoElement:0}),av=ui(sv),ov=ae({},Js,{clipboardData:function(n){return"clipboardData"in n?n.clipboardData:window.clipboardData}}),lv=ui(ov),cv=ae({},Js,{data:0}),Jf=ui(cv),uv={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},dv={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},hv={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function fv(n){var i=this.nativeEvent;return i.getModifierState?i.getModifierState(n):(n=hv[n])?!!i[n]:!1}function Su(){return fv}var pv=ae({},oo,{key:function(n){if(n.key){var i=uv[n.key]||n.key;if(i!=="Unidentified")return i}return n.type==="keypress"?(n=ll(n),n===13?"Enter":String.fromCharCode(n)):n.type==="keydown"||n.type==="keyup"?dv[n.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:Su,charCode:function(n){return n.type==="keypress"?ll(n):0},keyCode:function(n){return n.type==="keydown"||n.type==="keyup"?n.keyCode:0},which:function(n){return n.type==="keypress"?ll(n):n.type==="keydown"||n.type==="keyup"?n.keyCode:0}}),mv=ui(pv),gv=ae({},ul,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ep=ui(gv),_v=ae({},oo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:Su}),vv=ui(_v),xv=ae({},Js,{propertyName:0,elapsedTime:0,pseudoElement:0}),yv=ui(xv),Sv=ae({},ul,{deltaX:function(n){return"deltaX"in n?n.deltaX:"wheelDeltaX"in n?-n.wheelDeltaX:0},deltaY:function(n){return"deltaY"in n?n.deltaY:"wheelDeltaY"in n?-n.wheelDeltaY:"wheelDelta"in n?-n.wheelDelta:0},deltaZ:0,deltaMode:0}),Mv=ui(Sv),wv=[9,13,27,32],Mu=d&&"CompositionEvent"in window,co=null;d&&"documentMode"in document&&(co=document.documentMode);var Ev=d&&"TextEvent"in window&&!co,tp=d&&(!Mu||co&&8<co&&11>=co),np=" ",ip=!1;function rp(n,i){switch(n){case"keyup":return wv.indexOf(i.keyCode)!==-1;case"keydown":return i.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sp(n){return n=n.detail,typeof n=="object"&&"data"in n?n.data:null}var ea=!1;function bv(n,i){switch(n){case"compositionend":return sp(i);case"keypress":return i.which!==32?null:(ip=!0,np);case"textInput":return n=i.data,n===np&&ip?null:n;default:return null}}function Tv(n,i){if(ea)return n==="compositionend"||!Mu&&rp(n,i)?(n=qf(),ol=gu=Gr=null,ea=!1,n):null;switch(n){case"paste":return null;case"keypress":if(!(i.ctrlKey||i.altKey||i.metaKey)||i.ctrlKey&&i.altKey){if(i.char&&1<i.char.length)return i.char;if(i.which)return String.fromCharCode(i.which)}return null;case"compositionend":return tp&&i.locale!=="ko"?null:i.data;default:return null}}var Av={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function ap(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i==="input"?!!Av[n.type]:i==="textarea"}function op(n,i,o,c){Le(c),i=ml(i,"onChange"),0<i.length&&(o=new _u("onChange","change",null,o,c),n.push({event:o,listeners:i}))}var uo=null,ho=null;function Cv(n){bp(n,0)}function dl(n){var i=sa(n);if(At(i))return n}function Rv(n,i){if(n==="change")return i}var lp=!1;if(d){var wu;if(d){var Eu="oninput"in document;if(!Eu){var cp=document.createElement("div");cp.setAttribute("oninput","return;"),Eu=typeof cp.oninput=="function"}wu=Eu}else wu=!1;lp=wu&&(!document.documentMode||9<document.documentMode)}function up(){uo&&(uo.detachEvent("onpropertychange",dp),ho=uo=null)}function dp(n){if(n.propertyName==="value"&&dl(ho)){var i=[];op(i,ho,n,W(n)),kn(Cv,i)}}function Pv(n,i,o){n==="focusin"?(up(),uo=i,ho=o,uo.attachEvent("onpropertychange",dp)):n==="focusout"&&up()}function kv(n){if(n==="selectionchange"||n==="keyup"||n==="keydown")return dl(ho)}function Dv(n,i){if(n==="click")return dl(i)}function Lv(n,i){if(n==="input"||n==="change")return dl(i)}function Nv(n,i){return n===i&&(n!==0||1/n===1/i)||n!==n&&i!==i}var Ui=typeof Object.is=="function"?Object.is:Nv;function fo(n,i){if(Ui(n,i))return!0;if(typeof n!="object"||n===null||typeof i!="object"||i===null)return!1;var o=Object.keys(n),c=Object.keys(i);if(o.length!==c.length)return!1;for(c=0;c<o.length;c++){var p=o[c];if(!h.call(i,p)||!Ui(n[p],i[p]))return!1}return!0}function hp(n){for(;n&&n.firstChild;)n=n.firstChild;return n}function fp(n,i){var o=hp(n);n=0;for(var c;o;){if(o.nodeType===3){if(c=n+o.textContent.length,n<=i&&c>=i)return{node:o,offset:i-n};n=c}e:{for(;o;){if(o.nextSibling){o=o.nextSibling;break e}o=o.parentNode}o=void 0}o=hp(o)}}function pp(n,i){return n&&i?n===i?!0:n&&n.nodeType===3?!1:i&&i.nodeType===3?pp(n,i.parentNode):"contains"in n?n.contains(i):n.compareDocumentPosition?!!(n.compareDocumentPosition(i)&16):!1:!1}function mp(){for(var n=window,i=Gt();i instanceof n.HTMLIFrameElement;){try{var o=typeof i.contentWindow.location.href=="string"}catch{o=!1}if(o)n=i.contentWindow;else break;i=Gt(n.document)}return i}function bu(n){var i=n&&n.nodeName&&n.nodeName.toLowerCase();return i&&(i==="input"&&(n.type==="text"||n.type==="search"||n.type==="tel"||n.type==="url"||n.type==="password")||i==="textarea"||n.contentEditable==="true")}function Iv(n){var i=mp(),o=n.focusedElem,c=n.selectionRange;if(i!==o&&o&&o.ownerDocument&&pp(o.ownerDocument.documentElement,o)){if(c!==null&&bu(o)){if(i=c.start,n=c.end,n===void 0&&(n=i),"selectionStart"in o)o.selectionStart=i,o.selectionEnd=Math.min(n,o.value.length);else if(n=(i=o.ownerDocument||document)&&i.defaultView||window,n.getSelection){n=n.getSelection();var p=o.textContent.length,y=Math.min(c.start,p);c=c.end===void 0?y:Math.min(c.end,p),!n.extend&&y>c&&(p=c,c=y,y=p),p=fp(o,y);var b=fp(o,c);p&&b&&(n.rangeCount!==1||n.anchorNode!==p.node||n.anchorOffset!==p.offset||n.focusNode!==b.node||n.focusOffset!==b.offset)&&(i=i.createRange(),i.setStart(p.node,p.offset),n.removeAllRanges(),y>c?(n.addRange(i),n.extend(b.node,b.offset)):(i.setEnd(b.node,b.offset),n.addRange(i)))}}for(i=[],n=o;n=n.parentNode;)n.nodeType===1&&i.push({element:n,left:n.scrollLeft,top:n.scrollTop});for(typeof o.focus=="function"&&o.focus(),o=0;o<i.length;o++)n=i[o],n.element.scrollLeft=n.left,n.element.scrollTop=n.top}}var Uv=d&&"documentMode"in document&&11>=document.documentMode,ta=null,Tu=null,po=null,Au=!1;function gp(n,i,o){var c=o.window===o?o.document:o.nodeType===9?o:o.ownerDocument;Au||ta==null||ta!==Gt(c)||(c=ta,"selectionStart"in c&&bu(c)?c={start:c.selectionStart,end:c.selectionEnd}:(c=(c.ownerDocument&&c.ownerDocument.defaultView||window).getSelection(),c={anchorNode:c.anchorNode,anchorOffset:c.anchorOffset,focusNode:c.focusNode,focusOffset:c.focusOffset}),po&&fo(po,c)||(po=c,c=ml(Tu,"onSelect"),0<c.length&&(i=new _u("onSelect","select",null,i,o),n.push({event:i,listeners:c}),i.target=ta)))}function hl(n,i){var o={};return o[n.toLowerCase()]=i.toLowerCase(),o["Webkit"+n]="webkit"+i,o["Moz"+n]="moz"+i,o}var na={animationend:hl("Animation","AnimationEnd"),animationiteration:hl("Animation","AnimationIteration"),animationstart:hl("Animation","AnimationStart"),transitionend:hl("Transition","TransitionEnd")},Cu={},_p={};d&&(_p=document.createElement("div").style,"AnimationEvent"in window||(delete na.animationend.animation,delete na.animationiteration.animation,delete na.animationstart.animation),"TransitionEvent"in window||delete na.transitionend.transition);function fl(n){if(Cu[n])return Cu[n];if(!na[n])return n;var i=na[n],o;for(o in i)if(i.hasOwnProperty(o)&&o in _p)return Cu[n]=i[o];return n}var vp=fl("animationend"),xp=fl("animationiteration"),yp=fl("animationstart"),Sp=fl("transitionend"),Mp=new Map,wp="abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");function jr(n,i){Mp.set(n,i),l(i,[n])}for(var Ru=0;Ru<wp.length;Ru++){var Pu=wp[Ru],Fv=Pu.toLowerCase(),Ov=Pu[0].toUpperCase()+Pu.slice(1);jr(Fv,"on"+Ov)}jr(vp,"onAnimationEnd"),jr(xp,"onAnimationIteration"),jr(yp,"onAnimationStart"),jr("dblclick","onDoubleClick"),jr("focusin","onFocus"),jr("focusout","onBlur"),jr(Sp,"onTransitionEnd"),u("onMouseEnter",["mouseout","mouseover"]),u("onMouseLeave",["mouseout","mouseover"]),u("onPointerEnter",["pointerout","pointerover"]),u("onPointerLeave",["pointerout","pointerover"]),l("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),l("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),l("onBeforeInput",["compositionend","keypress","textInput","paste"]),l("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),l("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var mo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),zv=new Set("cancel close invalid load scroll toggle".split(" ").concat(mo));function Ep(n,i,o){var c=n.type||"unknown-event";n.currentTarget=o,D(c,i,void 0,n),n.currentTarget=null}function bp(n,i){i=(i&4)!==0;for(var o=0;o<n.length;o++){var c=n[o],p=c.event;c=c.listeners;e:{var y=void 0;if(i)for(var b=c.length-1;0<=b;b--){var F=c[b],G=F.instance,ne=F.currentTarget;if(F=F.listener,G!==y&&p.isPropagationStopped())break e;Ep(p,F,ne),y=G}else for(b=0;b<c.length;b++){if(F=c[b],G=F.instance,ne=F.currentTarget,F=F.listener,G!==y&&p.isPropagationStopped())break e;Ep(p,F,ne),y=G}}}if(Di)throw n=Li,Di=!1,Li=null,n}function Zt(n,i){var o=i[Ou];o===void 0&&(o=i[Ou]=new Set);var c=n+"__bubble";o.has(c)||(Tp(i,n,2,!1),o.add(c))}function ku(n,i,o){var c=0;i&&(c|=4),Tp(o,n,c,i)}var pl="_reactListening"+Math.random().toString(36).slice(2);function go(n){if(!n[pl]){n[pl]=!0,r.forEach(function(o){o!=="selectionchange"&&(zv.has(o)||ku(o,!1,n),ku(o,!0,n))});var i=n.nodeType===9?n:n.ownerDocument;i===null||i[pl]||(i[pl]=!0,ku("selectionchange",!1,i))}}function Tp(n,i,o,c){switch($f(i)){case 1:var p=J_;break;case 4:p=ev;break;default:p=pu}o=p.bind(null,i,o,n),p=void 0,!Ur||i!=="touchstart"&&i!=="touchmove"&&i!=="wheel"||(p=!0),c?p!==void 0?n.addEventListener(i,o,{capture:!0,passive:p}):n.addEventListener(i,o,!0):p!==void 0?n.addEventListener(i,o,{passive:p}):n.addEventListener(i,o,!1)}function Du(n,i,o,c,p){var y=c;if((i&1)===0&&(i&2)===0&&c!==null)e:for(;;){if(c===null)return;var b=c.tag;if(b===3||b===4){var F=c.stateNode.containerInfo;if(F===p||F.nodeType===8&&F.parentNode===p)break;if(b===4)for(b=c.return;b!==null;){var G=b.tag;if((G===3||G===4)&&(G=b.stateNode.containerInfo,G===p||G.nodeType===8&&G.parentNode===p))return;b=b.return}for(;F!==null;){if(b=_s(F),b===null)return;if(G=b.tag,G===5||G===6){c=y=b;continue e}F=F.parentNode}}c=c.return}kn(function(){var ne=y,ye=W(o),Me=[];e:{var xe=Mp.get(n);if(xe!==void 0){var Be=_u,Xe=n;switch(n){case"keypress":if(ll(o)===0)break e;case"keydown":case"keyup":Be=mv;break;case"focusin":Xe="focus",Be=yu;break;case"focusout":Xe="blur",Be=yu;break;case"beforeblur":case"afterblur":Be=yu;break;case"click":if(o.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":Be=Qf;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":Be=iv;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":Be=vv;break;case vp:case xp:case yp:Be=av;break;case Sp:Be=yv;break;case"scroll":Be=tv;break;case"wheel":Be=Mv;break;case"copy":case"cut":case"paste":Be=lv;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":Be=ep}var $e=(i&4)!==0,ln=!$e&&n==="scroll",Z=$e?xe!==null?xe+"Capture":null:xe;$e=[];for(var V=ne,Q;V!==null;){Q=V;var Ae=Q.stateNode;if(Q.tag===5&&Ae!==null&&(Q=Ae,Z!==null&&(Ae=Tn(V,Z),Ae!=null&&$e.push(_o(V,Ae,Q)))),ln)break;V=V.return}0<$e.length&&(xe=new Be(xe,Xe,null,o,ye),Me.push({event:xe,listeners:$e}))}}if((i&7)===0){e:{if(xe=n==="mouseover"||n==="pointerover",Be=n==="mouseout"||n==="pointerout",xe&&o!==Tt&&(Xe=o.relatedTarget||o.fromElement)&&(_s(Xe)||Xe[hr]))break e;if((Be||xe)&&(xe=ye.window===ye?ye:(xe=ye.ownerDocument)?xe.defaultView||xe.parentWindow:window,Be?(Xe=o.relatedTarget||o.toElement,Be=ne,Xe=Xe?_s(Xe):null,Xe!==null&&(ln=fe(Xe),Xe!==ln||Xe.tag!==5&&Xe.tag!==6)&&(Xe=null)):(Be=null,Xe=ne),Be!==Xe)){if($e=Qf,Ae="onMouseLeave",Z="onMouseEnter",V="mouse",(n==="pointerout"||n==="pointerover")&&($e=ep,Ae="onPointerLeave",Z="onPointerEnter",V="pointer"),ln=Be==null?xe:sa(Be),Q=Xe==null?xe:sa(Xe),xe=new $e(Ae,V+"leave",Be,o,ye),xe.target=ln,xe.relatedTarget=Q,Ae=null,_s(ye)===ne&&($e=new $e(Z,V+"enter",Xe,o,ye),$e.target=Q,$e.relatedTarget=ln,Ae=$e),ln=Ae,Be&&Xe)t:{for($e=Be,Z=Xe,V=0,Q=$e;Q;Q=ia(Q))V++;for(Q=0,Ae=Z;Ae;Ae=ia(Ae))Q++;for(;0<V-Q;)$e=ia($e),V--;for(;0<Q-V;)Z=ia(Z),Q--;for(;V--;){if($e===Z||Z!==null&&$e===Z.alternate)break t;$e=ia($e),Z=ia(Z)}$e=null}else $e=null;Be!==null&&Ap(Me,xe,Be,$e,!1),Xe!==null&&ln!==null&&Ap(Me,ln,Xe,$e,!0)}}e:{if(xe=ne?sa(ne):window,Be=xe.nodeName&&xe.nodeName.toLowerCase(),Be==="select"||Be==="input"&&xe.type==="file")var Qe=Rv;else if(ap(xe))if(lp)Qe=Lv;else{Qe=kv;var st=Pv}else(Be=xe.nodeName)&&Be.toLowerCase()==="input"&&(xe.type==="checkbox"||xe.type==="radio")&&(Qe=Dv);if(Qe&&(Qe=Qe(n,ne))){op(Me,Qe,o,ye);break e}st&&st(n,xe,ne),n==="focusout"&&(st=xe._wrapperState)&&st.controlled&&xe.type==="number"&&Ut(xe,"number",xe.value)}switch(st=ne?sa(ne):window,n){case"focusin":(ap(st)||st.contentEditable==="true")&&(ta=st,Tu=ne,po=null);break;case"focusout":po=Tu=ta=null;break;case"mousedown":Au=!0;break;case"contextmenu":case"mouseup":case"dragend":Au=!1,gp(Me,o,ye);break;case"selectionchange":if(Uv)break;case"keydown":case"keyup":gp(Me,o,ye)}var at;if(Mu)e:{switch(n){case"compositionstart":var dt="onCompositionStart";break e;case"compositionend":dt="onCompositionEnd";break e;case"compositionupdate":dt="onCompositionUpdate";break e}dt=void 0}else ea?rp(n,o)&&(dt="onCompositionEnd"):n==="keydown"&&o.keyCode===229&&(dt="onCompositionStart");dt&&(tp&&o.locale!=="ko"&&(ea||dt!=="onCompositionStart"?dt==="onCompositionEnd"&&ea&&(at=qf()):(Gr=ye,gu="value"in Gr?Gr.value:Gr.textContent,ea=!0)),st=ml(ne,dt),0<st.length&&(dt=new Jf(dt,n,null,o,ye),Me.push({event:dt,listeners:st}),at?dt.data=at:(at=sp(o),at!==null&&(dt.data=at)))),(at=Ev?bv(n,o):Tv(n,o))&&(ne=ml(ne,"onBeforeInput"),0<ne.length&&(ye=new Jf("onBeforeInput","beforeinput",null,o,ye),Me.push({event:ye,listeners:ne}),ye.data=at))}bp(Me,i)})}function _o(n,i,o){return{instance:n,listener:i,currentTarget:o}}function ml(n,i){for(var o=i+"Capture",c=[];n!==null;){var p=n,y=p.stateNode;p.tag===5&&y!==null&&(p=y,y=Tn(n,o),y!=null&&c.unshift(_o(n,y,p)),y=Tn(n,i),y!=null&&c.push(_o(n,y,p))),n=n.return}return c}function ia(n){if(n===null)return null;do n=n.return;while(n&&n.tag!==5);return n||null}function Ap(n,i,o,c,p){for(var y=i._reactName,b=[];o!==null&&o!==c;){var F=o,G=F.alternate,ne=F.stateNode;if(G!==null&&G===c)break;F.tag===5&&ne!==null&&(F=ne,p?(G=Tn(o,y),G!=null&&b.unshift(_o(o,G,F))):p||(G=Tn(o,y),G!=null&&b.push(_o(o,G,F)))),o=o.return}b.length!==0&&n.push({event:i,listeners:b})}var Bv=/\r\n?/g,Hv=/\u0000|\uFFFD/g;function Cp(n){return(typeof n=="string"?n:""+n).replace(Bv,`
`).replace(Hv,"")}function gl(n,i,o){if(i=Cp(i),Cp(n)!==i&&o)throw Error(t(425))}function _l(){}var Lu=null,Nu=null;function Iu(n,i){return n==="textarea"||n==="noscript"||typeof i.children=="string"||typeof i.children=="number"||typeof i.dangerouslySetInnerHTML=="object"&&i.dangerouslySetInnerHTML!==null&&i.dangerouslySetInnerHTML.__html!=null}var Uu=typeof setTimeout=="function"?setTimeout:void 0,Gv=typeof clearTimeout=="function"?clearTimeout:void 0,Rp=typeof Promise=="function"?Promise:void 0,jv=typeof queueMicrotask=="function"?queueMicrotask:typeof Rp<"u"?function(n){return Rp.resolve(null).then(n).catch(Vv)}:Uu;function Vv(n){setTimeout(function(){throw n})}function Fu(n,i){var o=i,c=0;do{var p=o.nextSibling;if(n.removeChild(o),p&&p.nodeType===8)if(o=p.data,o==="/$"){if(c===0){n.removeChild(p),ao(i);return}c--}else o!=="$"&&o!=="$?"&&o!=="$!"||c++;o=p}while(o);ao(i)}function Vr(n){for(;n!=null;n=n.nextSibling){var i=n.nodeType;if(i===1||i===3)break;if(i===8){if(i=n.data,i==="$"||i==="$!"||i==="$?")break;if(i==="/$")return null}}return n}function Pp(n){n=n.previousSibling;for(var i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="$"||o==="$!"||o==="$?"){if(i===0)return n;i--}else o==="/$"&&i++}n=n.previousSibling}return null}var ra=Math.random().toString(36).slice(2),er="__reactFiber$"+ra,vo="__reactProps$"+ra,hr="__reactContainer$"+ra,Ou="__reactEvents$"+ra,Wv="__reactListeners$"+ra,Xv="__reactHandles$"+ra;function _s(n){var i=n[er];if(i)return i;for(var o=n.parentNode;o;){if(i=o[hr]||o[er]){if(o=i.alternate,i.child!==null||o!==null&&o.child!==null)for(n=Pp(n);n!==null;){if(o=n[er])return o;n=Pp(n)}return i}n=o,o=n.parentNode}return null}function xo(n){return n=n[er]||n[hr],!n||n.tag!==5&&n.tag!==6&&n.tag!==13&&n.tag!==3?null:n}function sa(n){if(n.tag===5||n.tag===6)return n.stateNode;throw Error(t(33))}function vl(n){return n[vo]||null}var zu=[],aa=-1;function Wr(n){return{current:n}}function Qt(n){0>aa||(n.current=zu[aa],zu[aa]=null,aa--)}function $t(n,i){aa++,zu[aa]=n.current,n.current=i}var Xr={},Nn=Wr(Xr),Qn=Wr(!1),vs=Xr;function oa(n,i){var o=n.type.contextTypes;if(!o)return Xr;var c=n.stateNode;if(c&&c.__reactInternalMemoizedUnmaskedChildContext===i)return c.__reactInternalMemoizedMaskedChildContext;var p={},y;for(y in o)p[y]=i[y];return c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=i,n.__reactInternalMemoizedMaskedChildContext=p),p}function Jn(n){return n=n.childContextTypes,n!=null}function xl(){Qt(Qn),Qt(Nn)}function kp(n,i,o){if(Nn.current!==Xr)throw Error(t(168));$t(Nn,i),$t(Qn,o)}function Dp(n,i,o){var c=n.stateNode;if(i=i.childContextTypes,typeof c.getChildContext!="function")return o;c=c.getChildContext();for(var p in c)if(!(p in i))throw Error(t(108,Se(n)||"Unknown",p));return ae({},o,c)}function yl(n){return n=(n=n.stateNode)&&n.__reactInternalMemoizedMergedChildContext||Xr,vs=Nn.current,$t(Nn,n),$t(Qn,Qn.current),!0}function Lp(n,i,o){var c=n.stateNode;if(!c)throw Error(t(169));o?(n=Dp(n,i,vs),c.__reactInternalMemoizedMergedChildContext=n,Qt(Qn),Qt(Nn),$t(Nn,n)):Qt(Qn),$t(Qn,o)}var fr=null,Sl=!1,Bu=!1;function Np(n){fr===null?fr=[n]:fr.push(n)}function Kv(n){Sl=!0,Np(n)}function Kr(){if(!Bu&&fr!==null){Bu=!0;var n=0,i=jt;try{var o=fr;for(jt=1;n<o.length;n++){var c=o[n];do c=c(!0);while(c!==null)}fr=null,Sl=!1}catch(p){throw fr!==null&&(fr=fr.slice(n+1)),re(Ye,Kr),p}finally{jt=i,Bu=!1}}return null}var la=[],ca=0,Ml=null,wl=0,yi=[],Si=0,xs=null,pr=1,mr="";function ys(n,i){la[ca++]=wl,la[ca++]=Ml,Ml=n,wl=i}function Ip(n,i,o){yi[Si++]=pr,yi[Si++]=mr,yi[Si++]=xs,xs=n;var c=pr;n=mr;var p=32-_t(c)-1;c&=~(1<<p),o+=1;var y=32-_t(i)+p;if(30<y){var b=p-p%5;y=(c&(1<<b)-1).toString(32),c>>=b,p-=b,pr=1<<32-_t(i)+p|o<<p|c,mr=y+n}else pr=1<<y|o<<p|c,mr=n}function Hu(n){n.return!==null&&(ys(n,1),Ip(n,1,0))}function Gu(n){for(;n===Ml;)Ml=la[--ca],la[ca]=null,wl=la[--ca],la[ca]=null;for(;n===xs;)xs=yi[--Si],yi[Si]=null,mr=yi[--Si],yi[Si]=null,pr=yi[--Si],yi[Si]=null}var di=null,hi=null,en=!1,Fi=null;function Up(n,i){var o=bi(5,null,null,0);o.elementType="DELETED",o.stateNode=i,o.return=n,i=n.deletions,i===null?(n.deletions=[o],n.flags|=16):i.push(o)}function Fp(n,i){switch(n.tag){case 5:var o=n.type;return i=i.nodeType!==1||o.toLowerCase()!==i.nodeName.toLowerCase()?null:i,i!==null?(n.stateNode=i,di=n,hi=Vr(i.firstChild),!0):!1;case 6:return i=n.pendingProps===""||i.nodeType!==3?null:i,i!==null?(n.stateNode=i,di=n,hi=null,!0):!1;case 13:return i=i.nodeType!==8?null:i,i!==null?(o=xs!==null?{id:pr,overflow:mr}:null,n.memoizedState={dehydrated:i,treeContext:o,retryLane:1073741824},o=bi(18,null,null,0),o.stateNode=i,o.return=n,n.child=o,di=n,hi=null,!0):!1;default:return!1}}function ju(n){return(n.mode&1)!==0&&(n.flags&128)===0}function Vu(n){if(en){var i=hi;if(i){var o=i;if(!Fp(n,i)){if(ju(n))throw Error(t(418));i=Vr(o.nextSibling);var c=di;i&&Fp(n,i)?Up(c,o):(n.flags=n.flags&-4097|2,en=!1,di=n)}}else{if(ju(n))throw Error(t(418));n.flags=n.flags&-4097|2,en=!1,di=n}}}function Op(n){for(n=n.return;n!==null&&n.tag!==5&&n.tag!==3&&n.tag!==13;)n=n.return;di=n}function El(n){if(n!==di)return!1;if(!en)return Op(n),en=!0,!1;var i;if((i=n.tag!==3)&&!(i=n.tag!==5)&&(i=n.type,i=i!=="head"&&i!=="body"&&!Iu(n.type,n.memoizedProps)),i&&(i=hi)){if(ju(n))throw zp(),Error(t(418));for(;i;)Up(n,i),i=Vr(i.nextSibling)}if(Op(n),n.tag===13){if(n=n.memoizedState,n=n!==null?n.dehydrated:null,!n)throw Error(t(317));e:{for(n=n.nextSibling,i=0;n;){if(n.nodeType===8){var o=n.data;if(o==="/$"){if(i===0){hi=Vr(n.nextSibling);break e}i--}else o!=="$"&&o!=="$!"&&o!=="$?"||i++}n=n.nextSibling}hi=null}}else hi=di?Vr(n.stateNode.nextSibling):null;return!0}function zp(){for(var n=hi;n;)n=Vr(n.nextSibling)}function ua(){hi=di=null,en=!1}function Wu(n){Fi===null?Fi=[n]:Fi.push(n)}var Yv=R.ReactCurrentBatchConfig;function yo(n,i,o){if(n=o.ref,n!==null&&typeof n!="function"&&typeof n!="object"){if(o._owner){if(o=o._owner,o){if(o.tag!==1)throw Error(t(309));var c=o.stateNode}if(!c)throw Error(t(147,n));var p=c,y=""+n;return i!==null&&i.ref!==null&&typeof i.ref=="function"&&i.ref._stringRef===y?i.ref:(i=function(b){var F=p.refs;b===null?delete F[y]:F[y]=b},i._stringRef=y,i)}if(typeof n!="string")throw Error(t(284));if(!o._owner)throw Error(t(290,n))}return n}function bl(n,i){throw n=Object.prototype.toString.call(i),Error(t(31,n==="[object Object]"?"object with keys {"+Object.keys(i).join(", ")+"}":n))}function Bp(n){var i=n._init;return i(n._payload)}function Hp(n){function i(Z,V){if(n){var Q=Z.deletions;Q===null?(Z.deletions=[V],Z.flags|=16):Q.push(V)}}function o(Z,V){if(!n)return null;for(;V!==null;)i(Z,V),V=V.sibling;return null}function c(Z,V){for(Z=new Map;V!==null;)V.key!==null?Z.set(V.key,V):Z.set(V.index,V),V=V.sibling;return Z}function p(Z,V){return Z=ts(Z,V),Z.index=0,Z.sibling=null,Z}function y(Z,V,Q){return Z.index=Q,n?(Q=Z.alternate,Q!==null?(Q=Q.index,Q<V?(Z.flags|=2,V):Q):(Z.flags|=2,V)):(Z.flags|=1048576,V)}function b(Z){return n&&Z.alternate===null&&(Z.flags|=2),Z}function F(Z,V,Q,Ae){return V===null||V.tag!==6?(V=Ud(Q,Z.mode,Ae),V.return=Z,V):(V=p(V,Q),V.return=Z,V)}function G(Z,V,Q,Ae){var Qe=Q.type;return Qe===P?ye(Z,V,Q.props.children,Ae,Q.key):V!==null&&(V.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===oe&&Bp(Qe)===V.type)?(Ae=p(V,Q.props),Ae.ref=yo(Z,V,Q),Ae.return=Z,Ae):(Ae=$l(Q.type,Q.key,Q.props,null,Z.mode,Ae),Ae.ref=yo(Z,V,Q),Ae.return=Z,Ae)}function ne(Z,V,Q,Ae){return V===null||V.tag!==4||V.stateNode.containerInfo!==Q.containerInfo||V.stateNode.implementation!==Q.implementation?(V=Fd(Q,Z.mode,Ae),V.return=Z,V):(V=p(V,Q.children||[]),V.return=Z,V)}function ye(Z,V,Q,Ae,Qe){return V===null||V.tag!==7?(V=Cs(Q,Z.mode,Ae,Qe),V.return=Z,V):(V=p(V,Q),V.return=Z,V)}function Me(Z,V,Q){if(typeof V=="string"&&V!==""||typeof V=="number")return V=Ud(""+V,Z.mode,Q),V.return=Z,V;if(typeof V=="object"&&V!==null){switch(V.$$typeof){case O:return Q=$l(V.type,V.key,V.props,null,Z.mode,Q),Q.ref=yo(Z,null,V),Q.return=Z,Q;case z:return V=Fd(V,Z.mode,Q),V.return=Z,V;case oe:var Ae=V._init;return Me(Z,Ae(V._payload),Q)}if(Je(V)||ue(V))return V=Cs(V,Z.mode,Q,null),V.return=Z,V;bl(Z,V)}return null}function xe(Z,V,Q,Ae){var Qe=V!==null?V.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number")return Qe!==null?null:F(Z,V,""+Q,Ae);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case O:return Q.key===Qe?G(Z,V,Q,Ae):null;case z:return Q.key===Qe?ne(Z,V,Q,Ae):null;case oe:return Qe=Q._init,xe(Z,V,Qe(Q._payload),Ae)}if(Je(Q)||ue(Q))return Qe!==null?null:ye(Z,V,Q,Ae,null);bl(Z,Q)}return null}function Be(Z,V,Q,Ae,Qe){if(typeof Ae=="string"&&Ae!==""||typeof Ae=="number")return Z=Z.get(Q)||null,F(V,Z,""+Ae,Qe);if(typeof Ae=="object"&&Ae!==null){switch(Ae.$$typeof){case O:return Z=Z.get(Ae.key===null?Q:Ae.key)||null,G(V,Z,Ae,Qe);case z:return Z=Z.get(Ae.key===null?Q:Ae.key)||null,ne(V,Z,Ae,Qe);case oe:var st=Ae._init;return Be(Z,V,Q,st(Ae._payload),Qe)}if(Je(Ae)||ue(Ae))return Z=Z.get(Q)||null,ye(V,Z,Ae,Qe,null);bl(V,Ae)}return null}function Xe(Z,V,Q,Ae){for(var Qe=null,st=null,at=V,dt=V=0,wn=null;at!==null&&dt<Q.length;dt++){at.index>dt?(wn=at,at=null):wn=at.sibling;var Ot=xe(Z,at,Q[dt],Ae);if(Ot===null){at===null&&(at=wn);break}n&&at&&Ot.alternate===null&&i(Z,at),V=y(Ot,V,dt),st===null?Qe=Ot:st.sibling=Ot,st=Ot,at=wn}if(dt===Q.length)return o(Z,at),en&&ys(Z,dt),Qe;if(at===null){for(;dt<Q.length;dt++)at=Me(Z,Q[dt],Ae),at!==null&&(V=y(at,V,dt),st===null?Qe=at:st.sibling=at,st=at);return en&&ys(Z,dt),Qe}for(at=c(Z,at);dt<Q.length;dt++)wn=Be(at,Z,dt,Q[dt],Ae),wn!==null&&(n&&wn.alternate!==null&&at.delete(wn.key===null?dt:wn.key),V=y(wn,V,dt),st===null?Qe=wn:st.sibling=wn,st=wn);return n&&at.forEach(function(ns){return i(Z,ns)}),en&&ys(Z,dt),Qe}function $e(Z,V,Q,Ae){var Qe=ue(Q);if(typeof Qe!="function")throw Error(t(150));if(Q=Qe.call(Q),Q==null)throw Error(t(151));for(var st=Qe=null,at=V,dt=V=0,wn=null,Ot=Q.next();at!==null&&!Ot.done;dt++,Ot=Q.next()){at.index>dt?(wn=at,at=null):wn=at.sibling;var ns=xe(Z,at,Ot.value,Ae);if(ns===null){at===null&&(at=wn);break}n&&at&&ns.alternate===null&&i(Z,at),V=y(ns,V,dt),st===null?Qe=ns:st.sibling=ns,st=ns,at=wn}if(Ot.done)return o(Z,at),en&&ys(Z,dt),Qe;if(at===null){for(;!Ot.done;dt++,Ot=Q.next())Ot=Me(Z,Ot.value,Ae),Ot!==null&&(V=y(Ot,V,dt),st===null?Qe=Ot:st.sibling=Ot,st=Ot);return en&&ys(Z,dt),Qe}for(at=c(Z,at);!Ot.done;dt++,Ot=Q.next())Ot=Be(at,Z,dt,Ot.value,Ae),Ot!==null&&(n&&Ot.alternate!==null&&at.delete(Ot.key===null?dt:Ot.key),V=y(Ot,V,dt),st===null?Qe=Ot:st.sibling=Ot,st=Ot);return n&&at.forEach(function(Ax){return i(Z,Ax)}),en&&ys(Z,dt),Qe}function ln(Z,V,Q,Ae){if(typeof Q=="object"&&Q!==null&&Q.type===P&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case O:e:{for(var Qe=Q.key,st=V;st!==null;){if(st.key===Qe){if(Qe=Q.type,Qe===P){if(st.tag===7){o(Z,st.sibling),V=p(st,Q.props.children),V.return=Z,Z=V;break e}}else if(st.elementType===Qe||typeof Qe=="object"&&Qe!==null&&Qe.$$typeof===oe&&Bp(Qe)===st.type){o(Z,st.sibling),V=p(st,Q.props),V.ref=yo(Z,st,Q),V.return=Z,Z=V;break e}o(Z,st);break}else i(Z,st);st=st.sibling}Q.type===P?(V=Cs(Q.props.children,Z.mode,Ae,Q.key),V.return=Z,Z=V):(Ae=$l(Q.type,Q.key,Q.props,null,Z.mode,Ae),Ae.ref=yo(Z,V,Q),Ae.return=Z,Z=Ae)}return b(Z);case z:e:{for(st=Q.key;V!==null;){if(V.key===st)if(V.tag===4&&V.stateNode.containerInfo===Q.containerInfo&&V.stateNode.implementation===Q.implementation){o(Z,V.sibling),V=p(V,Q.children||[]),V.return=Z,Z=V;break e}else{o(Z,V);break}else i(Z,V);V=V.sibling}V=Fd(Q,Z.mode,Ae),V.return=Z,Z=V}return b(Z);case oe:return st=Q._init,ln(Z,V,st(Q._payload),Ae)}if(Je(Q))return Xe(Z,V,Q,Ae);if(ue(Q))return $e(Z,V,Q,Ae);bl(Z,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"?(Q=""+Q,V!==null&&V.tag===6?(o(Z,V.sibling),V=p(V,Q),V.return=Z,Z=V):(o(Z,V),V=Ud(Q,Z.mode,Ae),V.return=Z,Z=V),b(Z)):o(Z,V)}return ln}var da=Hp(!0),Gp=Hp(!1),Tl=Wr(null),Al=null,ha=null,Xu=null;function Ku(){Xu=ha=Al=null}function Yu(n){var i=Tl.current;Qt(Tl),n._currentValue=i}function $u(n,i,o){for(;n!==null;){var c=n.alternate;if((n.childLanes&i)!==i?(n.childLanes|=i,c!==null&&(c.childLanes|=i)):c!==null&&(c.childLanes&i)!==i&&(c.childLanes|=i),n===o)break;n=n.return}}function fa(n,i){Al=n,Xu=ha=null,n=n.dependencies,n!==null&&n.firstContext!==null&&((n.lanes&i)!==0&&(ei=!0),n.firstContext=null)}function Mi(n){var i=n._currentValue;if(Xu!==n)if(n={context:n,memoizedValue:i,next:null},ha===null){if(Al===null)throw Error(t(308));ha=n,Al.dependencies={lanes:0,firstContext:n}}else ha=ha.next=n;return i}var Ss=null;function qu(n){Ss===null?Ss=[n]:Ss.push(n)}function jp(n,i,o,c){var p=i.interleaved;return p===null?(o.next=o,qu(i)):(o.next=p.next,p.next=o),i.interleaved=o,gr(n,c)}function gr(n,i){n.lanes|=i;var o=n.alternate;for(o!==null&&(o.lanes|=i),o=n,n=n.return;n!==null;)n.childLanes|=i,o=n.alternate,o!==null&&(o.childLanes|=i),o=n,n=n.return;return o.tag===3?o.stateNode:null}var Yr=!1;function Zu(n){n.updateQueue={baseState:n.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,interleaved:null,lanes:0},effects:null}}function Vp(n,i){n=n.updateQueue,i.updateQueue===n&&(i.updateQueue={baseState:n.baseState,firstBaseUpdate:n.firstBaseUpdate,lastBaseUpdate:n.lastBaseUpdate,shared:n.shared,effects:n.effects})}function _r(n,i){return{eventTime:n,lane:i,tag:0,payload:null,callback:null,next:null}}function $r(n,i,o){var c=n.updateQueue;if(c===null)return null;if(c=c.shared,(Nt&2)!==0){var p=c.pending;return p===null?i.next=i:(i.next=p.next,p.next=i),c.pending=i,gr(n,o)}return p=c.interleaved,p===null?(i.next=i,qu(c)):(i.next=p.next,p.next=i),c.interleaved=i,gr(n,o)}function Cl(n,i,o){if(i=i.updateQueue,i!==null&&(i=i.shared,(o&4194240)!==0)){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,du(n,o)}}function Wp(n,i){var o=n.updateQueue,c=n.alternate;if(c!==null&&(c=c.updateQueue,o===c)){var p=null,y=null;if(o=o.firstBaseUpdate,o!==null){do{var b={eventTime:o.eventTime,lane:o.lane,tag:o.tag,payload:o.payload,callback:o.callback,next:null};y===null?p=y=b:y=y.next=b,o=o.next}while(o!==null);y===null?p=y=i:y=y.next=i}else p=y=i;o={baseState:c.baseState,firstBaseUpdate:p,lastBaseUpdate:y,shared:c.shared,effects:c.effects},n.updateQueue=o;return}n=o.lastBaseUpdate,n===null?o.firstBaseUpdate=i:n.next=i,o.lastBaseUpdate=i}function Rl(n,i,o,c){var p=n.updateQueue;Yr=!1;var y=p.firstBaseUpdate,b=p.lastBaseUpdate,F=p.shared.pending;if(F!==null){p.shared.pending=null;var G=F,ne=G.next;G.next=null,b===null?y=ne:b.next=ne,b=G;var ye=n.alternate;ye!==null&&(ye=ye.updateQueue,F=ye.lastBaseUpdate,F!==b&&(F===null?ye.firstBaseUpdate=ne:F.next=ne,ye.lastBaseUpdate=G))}if(y!==null){var Me=p.baseState;b=0,ye=ne=G=null,F=y;do{var xe=F.lane,Be=F.eventTime;if((c&xe)===xe){ye!==null&&(ye=ye.next={eventTime:Be,lane:0,tag:F.tag,payload:F.payload,callback:F.callback,next:null});e:{var Xe=n,$e=F;switch(xe=i,Be=o,$e.tag){case 1:if(Xe=$e.payload,typeof Xe=="function"){Me=Xe.call(Be,Me,xe);break e}Me=Xe;break e;case 3:Xe.flags=Xe.flags&-65537|128;case 0:if(Xe=$e.payload,xe=typeof Xe=="function"?Xe.call(Be,Me,xe):Xe,xe==null)break e;Me=ae({},Me,xe);break e;case 2:Yr=!0}}F.callback!==null&&F.lane!==0&&(n.flags|=64,xe=p.effects,xe===null?p.effects=[F]:xe.push(F))}else Be={eventTime:Be,lane:xe,tag:F.tag,payload:F.payload,callback:F.callback,next:null},ye===null?(ne=ye=Be,G=Me):ye=ye.next=Be,b|=xe;if(F=F.next,F===null){if(F=p.shared.pending,F===null)break;xe=F,F=xe.next,xe.next=null,p.lastBaseUpdate=xe,p.shared.pending=null}}while(!0);if(ye===null&&(G=Me),p.baseState=G,p.firstBaseUpdate=ne,p.lastBaseUpdate=ye,i=p.shared.interleaved,i!==null){p=i;do b|=p.lane,p=p.next;while(p!==i)}else y===null&&(p.shared.lanes=0);Es|=b,n.lanes=b,n.memoizedState=Me}}function Xp(n,i,o){if(n=i.effects,i.effects=null,n!==null)for(i=0;i<n.length;i++){var c=n[i],p=c.callback;if(p!==null){if(c.callback=null,c=o,typeof p!="function")throw Error(t(191,p));p.call(c)}}}var So={},tr=Wr(So),Mo=Wr(So),wo=Wr(So);function Ms(n){if(n===So)throw Error(t(174));return n}function Qu(n,i){switch($t(wo,i),$t(Mo,n),$t(tr,So),n=i.nodeType,n){case 9:case 11:i=(i=i.documentElement)?i.namespaceURI:Ke(null,"");break;default:n=n===8?i.parentNode:i,i=n.namespaceURI||null,n=n.tagName,i=Ke(i,n)}Qt(tr),$t(tr,i)}function pa(){Qt(tr),Qt(Mo),Qt(wo)}function Kp(n){Ms(wo.current);var i=Ms(tr.current),o=Ke(i,n.type);i!==o&&($t(Mo,n),$t(tr,o))}function Ju(n){Mo.current===n&&(Qt(tr),Qt(Mo))}var tn=Wr(0);function Pl(n){for(var i=n;i!==null;){if(i.tag===13){var o=i.memoizedState;if(o!==null&&(o=o.dehydrated,o===null||o.data==="$?"||o.data==="$!"))return i}else if(i.tag===19&&i.memoizedProps.revealOrder!==void 0){if((i.flags&128)!==0)return i}else if(i.child!==null){i.child.return=i,i=i.child;continue}if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return null;i=i.return}i.sibling.return=i.return,i=i.sibling}return null}var ed=[];function td(){for(var n=0;n<ed.length;n++)ed[n]._workInProgressVersionPrimary=null;ed.length=0}var kl=R.ReactCurrentDispatcher,nd=R.ReactCurrentBatchConfig,ws=0,nn=null,pn=null,Sn=null,Dl=!1,Eo=!1,bo=0,$v=0;function In(){throw Error(t(321))}function id(n,i){if(i===null)return!1;for(var o=0;o<i.length&&o<n.length;o++)if(!Ui(n[o],i[o]))return!1;return!0}function rd(n,i,o,c,p,y){if(ws=y,nn=i,i.memoizedState=null,i.updateQueue=null,i.lanes=0,kl.current=n===null||n.memoizedState===null?Jv:ex,n=o(c,p),Eo){y=0;do{if(Eo=!1,bo=0,25<=y)throw Error(t(301));y+=1,Sn=pn=null,i.updateQueue=null,kl.current=tx,n=o(c,p)}while(Eo)}if(kl.current=Il,i=pn!==null&&pn.next!==null,ws=0,Sn=pn=nn=null,Dl=!1,i)throw Error(t(300));return n}function sd(){var n=bo!==0;return bo=0,n}function nr(){var n={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return Sn===null?nn.memoizedState=Sn=n:Sn=Sn.next=n,Sn}function wi(){if(pn===null){var n=nn.alternate;n=n!==null?n.memoizedState:null}else n=pn.next;var i=Sn===null?nn.memoizedState:Sn.next;if(i!==null)Sn=i,pn=n;else{if(n===null)throw Error(t(310));pn=n,n={memoizedState:pn.memoizedState,baseState:pn.baseState,baseQueue:pn.baseQueue,queue:pn.queue,next:null},Sn===null?nn.memoizedState=Sn=n:Sn=Sn.next=n}return Sn}function To(n,i){return typeof i=="function"?i(n):i}function ad(n){var i=wi(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=pn,p=c.baseQueue,y=o.pending;if(y!==null){if(p!==null){var b=p.next;p.next=y.next,y.next=b}c.baseQueue=p=y,o.pending=null}if(p!==null){y=p.next,c=c.baseState;var F=b=null,G=null,ne=y;do{var ye=ne.lane;if((ws&ye)===ye)G!==null&&(G=G.next={lane:0,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null}),c=ne.hasEagerState?ne.eagerState:n(c,ne.action);else{var Me={lane:ye,action:ne.action,hasEagerState:ne.hasEagerState,eagerState:ne.eagerState,next:null};G===null?(F=G=Me,b=c):G=G.next=Me,nn.lanes|=ye,Es|=ye}ne=ne.next}while(ne!==null&&ne!==y);G===null?b=c:G.next=F,Ui(c,i.memoizedState)||(ei=!0),i.memoizedState=c,i.baseState=b,i.baseQueue=G,o.lastRenderedState=c}if(n=o.interleaved,n!==null){p=n;do y=p.lane,nn.lanes|=y,Es|=y,p=p.next;while(p!==n)}else p===null&&(o.lanes=0);return[i.memoizedState,o.dispatch]}function od(n){var i=wi(),o=i.queue;if(o===null)throw Error(t(311));o.lastRenderedReducer=n;var c=o.dispatch,p=o.pending,y=i.memoizedState;if(p!==null){o.pending=null;var b=p=p.next;do y=n(y,b.action),b=b.next;while(b!==p);Ui(y,i.memoizedState)||(ei=!0),i.memoizedState=y,i.baseQueue===null&&(i.baseState=y),o.lastRenderedState=y}return[y,c]}function Yp(){}function $p(n,i){var o=nn,c=wi(),p=i(),y=!Ui(c.memoizedState,p);if(y&&(c.memoizedState=p,ei=!0),c=c.queue,ld(Qp.bind(null,o,c,n),[n]),c.getSnapshot!==i||y||Sn!==null&&Sn.memoizedState.tag&1){if(o.flags|=2048,Ao(9,Zp.bind(null,o,c,p,i),void 0,null),Mn===null)throw Error(t(349));(ws&30)!==0||qp(o,i,p)}return p}function qp(n,i,o){n.flags|=16384,n={getSnapshot:i,value:o},i=nn.updateQueue,i===null?(i={lastEffect:null,stores:null},nn.updateQueue=i,i.stores=[n]):(o=i.stores,o===null?i.stores=[n]:o.push(n))}function Zp(n,i,o,c){i.value=o,i.getSnapshot=c,Jp(i)&&em(n)}function Qp(n,i,o){return o(function(){Jp(i)&&em(n)})}function Jp(n){var i=n.getSnapshot;n=n.value;try{var o=i();return!Ui(n,o)}catch{return!0}}function em(n){var i=gr(n,1);i!==null&&Hi(i,n,1,-1)}function tm(n){var i=nr();return typeof n=="function"&&(n=n()),i.memoizedState=i.baseState=n,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:To,lastRenderedState:n},i.queue=n,n=n.dispatch=Qv.bind(null,nn,n),[i.memoizedState,n]}function Ao(n,i,o,c){return n={tag:n,create:i,destroy:o,deps:c,next:null},i=nn.updateQueue,i===null?(i={lastEffect:null,stores:null},nn.updateQueue=i,i.lastEffect=n.next=n):(o=i.lastEffect,o===null?i.lastEffect=n.next=n:(c=o.next,o.next=n,n.next=c,i.lastEffect=n)),n}function nm(){return wi().memoizedState}function Ll(n,i,o,c){var p=nr();nn.flags|=n,p.memoizedState=Ao(1|i,o,void 0,c===void 0?null:c)}function Nl(n,i,o,c){var p=wi();c=c===void 0?null:c;var y=void 0;if(pn!==null){var b=pn.memoizedState;if(y=b.destroy,c!==null&&id(c,b.deps)){p.memoizedState=Ao(i,o,y,c);return}}nn.flags|=n,p.memoizedState=Ao(1|i,o,y,c)}function im(n,i){return Ll(8390656,8,n,i)}function ld(n,i){return Nl(2048,8,n,i)}function rm(n,i){return Nl(4,2,n,i)}function sm(n,i){return Nl(4,4,n,i)}function am(n,i){if(typeof i=="function")return n=n(),i(n),function(){i(null)};if(i!=null)return n=n(),i.current=n,function(){i.current=null}}function om(n,i,o){return o=o!=null?o.concat([n]):null,Nl(4,4,am.bind(null,i,n),o)}function cd(){}function lm(n,i){var o=wi();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&id(i,c[1])?c[0]:(o.memoizedState=[n,i],n)}function cm(n,i){var o=wi();i=i===void 0?null:i;var c=o.memoizedState;return c!==null&&i!==null&&id(i,c[1])?c[0]:(n=n(),o.memoizedState=[n,i],n)}function um(n,i,o){return(ws&21)===0?(n.baseState&&(n.baseState=!1,ei=!0),n.memoizedState=o):(Ui(o,i)||(o=Gn(),nn.lanes|=o,Es|=o,n.baseState=!0),i)}function qv(n,i){var o=jt;jt=o!==0&&4>o?o:4,n(!0);var c=nd.transition;nd.transition={};try{n(!1),i()}finally{jt=o,nd.transition=c}}function dm(){return wi().memoizedState}function Zv(n,i,o){var c=Jr(n);if(o={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null},hm(n))fm(i,o);else if(o=jp(n,i,o,c),o!==null){var p=Vn();Hi(o,n,c,p),pm(o,i,c)}}function Qv(n,i,o){var c=Jr(n),p={lane:c,action:o,hasEagerState:!1,eagerState:null,next:null};if(hm(n))fm(i,p);else{var y=n.alternate;if(n.lanes===0&&(y===null||y.lanes===0)&&(y=i.lastRenderedReducer,y!==null))try{var b=i.lastRenderedState,F=y(b,o);if(p.hasEagerState=!0,p.eagerState=F,Ui(F,b)){var G=i.interleaved;G===null?(p.next=p,qu(i)):(p.next=G.next,G.next=p),i.interleaved=p;return}}catch{}finally{}o=jp(n,i,p,c),o!==null&&(p=Vn(),Hi(o,n,c,p),pm(o,i,c))}}function hm(n){var i=n.alternate;return n===nn||i!==null&&i===nn}function fm(n,i){Eo=Dl=!0;var o=n.pending;o===null?i.next=i:(i.next=o.next,o.next=i),n.pending=i}function pm(n,i,o){if((o&4194240)!==0){var c=i.lanes;c&=n.pendingLanes,o|=c,i.lanes=o,du(n,o)}}var Il={readContext:Mi,useCallback:In,useContext:In,useEffect:In,useImperativeHandle:In,useInsertionEffect:In,useLayoutEffect:In,useMemo:In,useReducer:In,useRef:In,useState:In,useDebugValue:In,useDeferredValue:In,useTransition:In,useMutableSource:In,useSyncExternalStore:In,useId:In,unstable_isNewReconciler:!1},Jv={readContext:Mi,useCallback:function(n,i){return nr().memoizedState=[n,i===void 0?null:i],n},useContext:Mi,useEffect:im,useImperativeHandle:function(n,i,o){return o=o!=null?o.concat([n]):null,Ll(4194308,4,am.bind(null,i,n),o)},useLayoutEffect:function(n,i){return Ll(4194308,4,n,i)},useInsertionEffect:function(n,i){return Ll(4,2,n,i)},useMemo:function(n,i){var o=nr();return i=i===void 0?null:i,n=n(),o.memoizedState=[n,i],n},useReducer:function(n,i,o){var c=nr();return i=o!==void 0?o(i):i,c.memoizedState=c.baseState=i,n={pending:null,interleaved:null,lanes:0,dispatch:null,lastRenderedReducer:n,lastRenderedState:i},c.queue=n,n=n.dispatch=Zv.bind(null,nn,n),[c.memoizedState,n]},useRef:function(n){var i=nr();return n={current:n},i.memoizedState=n},useState:tm,useDebugValue:cd,useDeferredValue:function(n){return nr().memoizedState=n},useTransition:function(){var n=tm(!1),i=n[0];return n=qv.bind(null,n[1]),nr().memoizedState=n,[i,n]},useMutableSource:function(){},useSyncExternalStore:function(n,i,o){var c=nn,p=nr();if(en){if(o===void 0)throw Error(t(407));o=o()}else{if(o=i(),Mn===null)throw Error(t(349));(ws&30)!==0||qp(c,i,o)}p.memoizedState=o;var y={value:o,getSnapshot:i};return p.queue=y,im(Qp.bind(null,c,y,n),[n]),c.flags|=2048,Ao(9,Zp.bind(null,c,y,o,i),void 0,null),o},useId:function(){var n=nr(),i=Mn.identifierPrefix;if(en){var o=mr,c=pr;o=(c&~(1<<32-_t(c)-1)).toString(32)+o,i=":"+i+"R"+o,o=bo++,0<o&&(i+="H"+o.toString(32)),i+=":"}else o=$v++,i=":"+i+"r"+o.toString(32)+":";return n.memoizedState=i},unstable_isNewReconciler:!1},ex={readContext:Mi,useCallback:lm,useContext:Mi,useEffect:ld,useImperativeHandle:om,useInsertionEffect:rm,useLayoutEffect:sm,useMemo:cm,useReducer:ad,useRef:nm,useState:function(){return ad(To)},useDebugValue:cd,useDeferredValue:function(n){var i=wi();return um(i,pn.memoizedState,n)},useTransition:function(){var n=ad(To)[0],i=wi().memoizedState;return[n,i]},useMutableSource:Yp,useSyncExternalStore:$p,useId:dm,unstable_isNewReconciler:!1},tx={readContext:Mi,useCallback:lm,useContext:Mi,useEffect:ld,useImperativeHandle:om,useInsertionEffect:rm,useLayoutEffect:sm,useMemo:cm,useReducer:od,useRef:nm,useState:function(){return od(To)},useDebugValue:cd,useDeferredValue:function(n){var i=wi();return pn===null?i.memoizedState=n:um(i,pn.memoizedState,n)},useTransition:function(){var n=od(To)[0],i=wi().memoizedState;return[n,i]},useMutableSource:Yp,useSyncExternalStore:$p,useId:dm,unstable_isNewReconciler:!1};function Oi(n,i){if(n&&n.defaultProps){i=ae({},i),n=n.defaultProps;for(var o in n)i[o]===void 0&&(i[o]=n[o]);return i}return i}function ud(n,i,o,c){i=n.memoizedState,o=o(c,i),o=o==null?i:ae({},i,o),n.memoizedState=o,n.lanes===0&&(n.updateQueue.baseState=o)}var Ul={isMounted:function(n){return(n=n._reactInternals)?fe(n)===n:!1},enqueueSetState:function(n,i,o){n=n._reactInternals;var c=Vn(),p=Jr(n),y=_r(c,p);y.payload=i,o!=null&&(y.callback=o),i=$r(n,y,p),i!==null&&(Hi(i,n,p,c),Cl(i,n,p))},enqueueReplaceState:function(n,i,o){n=n._reactInternals;var c=Vn(),p=Jr(n),y=_r(c,p);y.tag=1,y.payload=i,o!=null&&(y.callback=o),i=$r(n,y,p),i!==null&&(Hi(i,n,p,c),Cl(i,n,p))},enqueueForceUpdate:function(n,i){n=n._reactInternals;var o=Vn(),c=Jr(n),p=_r(o,c);p.tag=2,i!=null&&(p.callback=i),i=$r(n,p,c),i!==null&&(Hi(i,n,c,o),Cl(i,n,c))}};function mm(n,i,o,c,p,y,b){return n=n.stateNode,typeof n.shouldComponentUpdate=="function"?n.shouldComponentUpdate(c,y,b):i.prototype&&i.prototype.isPureReactComponent?!fo(o,c)||!fo(p,y):!0}function gm(n,i,o){var c=!1,p=Xr,y=i.contextType;return typeof y=="object"&&y!==null?y=Mi(y):(p=Jn(i)?vs:Nn.current,c=i.contextTypes,y=(c=c!=null)?oa(n,p):Xr),i=new i(o,y),n.memoizedState=i.state!==null&&i.state!==void 0?i.state:null,i.updater=Ul,n.stateNode=i,i._reactInternals=n,c&&(n=n.stateNode,n.__reactInternalMemoizedUnmaskedChildContext=p,n.__reactInternalMemoizedMaskedChildContext=y),i}function _m(n,i,o,c){n=i.state,typeof i.componentWillReceiveProps=="function"&&i.componentWillReceiveProps(o,c),typeof i.UNSAFE_componentWillReceiveProps=="function"&&i.UNSAFE_componentWillReceiveProps(o,c),i.state!==n&&Ul.enqueueReplaceState(i,i.state,null)}function dd(n,i,o,c){var p=n.stateNode;p.props=o,p.state=n.memoizedState,p.refs={},Zu(n);var y=i.contextType;typeof y=="object"&&y!==null?p.context=Mi(y):(y=Jn(i)?vs:Nn.current,p.context=oa(n,y)),p.state=n.memoizedState,y=i.getDerivedStateFromProps,typeof y=="function"&&(ud(n,i,y,o),p.state=n.memoizedState),typeof i.getDerivedStateFromProps=="function"||typeof p.getSnapshotBeforeUpdate=="function"||typeof p.UNSAFE_componentWillMount!="function"&&typeof p.componentWillMount!="function"||(i=p.state,typeof p.componentWillMount=="function"&&p.componentWillMount(),typeof p.UNSAFE_componentWillMount=="function"&&p.UNSAFE_componentWillMount(),i!==p.state&&Ul.enqueueReplaceState(p,p.state,null),Rl(n,o,p,c),p.state=n.memoizedState),typeof p.componentDidMount=="function"&&(n.flags|=4194308)}function ma(n,i){try{var o="",c=i;do o+=me(c),c=c.return;while(c);var p=o}catch(y){p=`
Error generating stack: `+y.message+`
`+y.stack}return{value:n,source:i,stack:p,digest:null}}function hd(n,i,o){return{value:n,source:null,stack:o??null,digest:i??null}}function fd(n,i){try{console.error(i.value)}catch(o){setTimeout(function(){throw o})}}var nx=typeof WeakMap=="function"?WeakMap:Map;function vm(n,i,o){o=_r(-1,o),o.tag=3,o.payload={element:null};var c=i.value;return o.callback=function(){jl||(jl=!0,Cd=c),fd(n,i)},o}function xm(n,i,o){o=_r(-1,o),o.tag=3;var c=n.type.getDerivedStateFromError;if(typeof c=="function"){var p=i.value;o.payload=function(){return c(p)},o.callback=function(){fd(n,i)}}var y=n.stateNode;return y!==null&&typeof y.componentDidCatch=="function"&&(o.callback=function(){fd(n,i),typeof c!="function"&&(Zr===null?Zr=new Set([this]):Zr.add(this));var b=i.stack;this.componentDidCatch(i.value,{componentStack:b!==null?b:""})}),o}function ym(n,i,o){var c=n.pingCache;if(c===null){c=n.pingCache=new nx;var p=new Set;c.set(i,p)}else p=c.get(i),p===void 0&&(p=new Set,c.set(i,p));p.has(o)||(p.add(o),n=gx.bind(null,n,i,o),i.then(n,n))}function Sm(n){do{var i;if((i=n.tag===13)&&(i=n.memoizedState,i=i!==null?i.dehydrated!==null:!0),i)return n;n=n.return}while(n!==null);return null}function Mm(n,i,o,c,p){return(n.mode&1)===0?(n===i?n.flags|=65536:(n.flags|=128,o.flags|=131072,o.flags&=-52805,o.tag===1&&(o.alternate===null?o.tag=17:(i=_r(-1,1),i.tag=2,$r(o,i,1))),o.lanes|=1),n):(n.flags|=65536,n.lanes=p,n)}var ix=R.ReactCurrentOwner,ei=!1;function jn(n,i,o,c){i.child=n===null?Gp(i,null,o,c):da(i,n.child,o,c)}function wm(n,i,o,c,p){o=o.render;var y=i.ref;return fa(i,p),c=rd(n,i,o,c,y,p),o=sd(),n!==null&&!ei?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,vr(n,i,p)):(en&&o&&Hu(i),i.flags|=1,jn(n,i,c,p),i.child)}function Em(n,i,o,c,p){if(n===null){var y=o.type;return typeof y=="function"&&!Id(y)&&y.defaultProps===void 0&&o.compare===null&&o.defaultProps===void 0?(i.tag=15,i.type=y,bm(n,i,y,c,p)):(n=$l(o.type,null,c,i,i.mode,p),n.ref=i.ref,n.return=i,i.child=n)}if(y=n.child,(n.lanes&p)===0){var b=y.memoizedProps;if(o=o.compare,o=o!==null?o:fo,o(b,c)&&n.ref===i.ref)return vr(n,i,p)}return i.flags|=1,n=ts(y,c),n.ref=i.ref,n.return=i,i.child=n}function bm(n,i,o,c,p){if(n!==null){var y=n.memoizedProps;if(fo(y,c)&&n.ref===i.ref)if(ei=!1,i.pendingProps=c=y,(n.lanes&p)!==0)(n.flags&131072)!==0&&(ei=!0);else return i.lanes=n.lanes,vr(n,i,p)}return pd(n,i,o,c,p)}function Tm(n,i,o){var c=i.pendingProps,p=c.children,y=n!==null?n.memoizedState:null;if(c.mode==="hidden")if((i.mode&1)===0)i.memoizedState={baseLanes:0,cachePool:null,transitions:null},$t(_a,fi),fi|=o;else{if((o&1073741824)===0)return n=y!==null?y.baseLanes|o:o,i.lanes=i.childLanes=1073741824,i.memoizedState={baseLanes:n,cachePool:null,transitions:null},i.updateQueue=null,$t(_a,fi),fi|=n,null;i.memoizedState={baseLanes:0,cachePool:null,transitions:null},c=y!==null?y.baseLanes:o,$t(_a,fi),fi|=c}else y!==null?(c=y.baseLanes|o,i.memoizedState=null):c=o,$t(_a,fi),fi|=c;return jn(n,i,p,o),i.child}function Am(n,i){var o=i.ref;(n===null&&o!==null||n!==null&&n.ref!==o)&&(i.flags|=512,i.flags|=2097152)}function pd(n,i,o,c,p){var y=Jn(o)?vs:Nn.current;return y=oa(i,y),fa(i,p),o=rd(n,i,o,c,y,p),c=sd(),n!==null&&!ei?(i.updateQueue=n.updateQueue,i.flags&=-2053,n.lanes&=~p,vr(n,i,p)):(en&&c&&Hu(i),i.flags|=1,jn(n,i,o,p),i.child)}function Cm(n,i,o,c,p){if(Jn(o)){var y=!0;yl(i)}else y=!1;if(fa(i,p),i.stateNode===null)Ol(n,i),gm(i,o,c),dd(i,o,c,p),c=!0;else if(n===null){var b=i.stateNode,F=i.memoizedProps;b.props=F;var G=b.context,ne=o.contextType;typeof ne=="object"&&ne!==null?ne=Mi(ne):(ne=Jn(o)?vs:Nn.current,ne=oa(i,ne));var ye=o.getDerivedStateFromProps,Me=typeof ye=="function"||typeof b.getSnapshotBeforeUpdate=="function";Me||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(F!==c||G!==ne)&&_m(i,b,c,ne),Yr=!1;var xe=i.memoizedState;b.state=xe,Rl(i,c,b,p),G=i.memoizedState,F!==c||xe!==G||Qn.current||Yr?(typeof ye=="function"&&(ud(i,o,ye,c),G=i.memoizedState),(F=Yr||mm(i,o,F,c,xe,G,ne))?(Me||typeof b.UNSAFE_componentWillMount!="function"&&typeof b.componentWillMount!="function"||(typeof b.componentWillMount=="function"&&b.componentWillMount(),typeof b.UNSAFE_componentWillMount=="function"&&b.UNSAFE_componentWillMount()),typeof b.componentDidMount=="function"&&(i.flags|=4194308)):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),i.memoizedProps=c,i.memoizedState=G),b.props=c,b.state=G,b.context=ne,c=F):(typeof b.componentDidMount=="function"&&(i.flags|=4194308),c=!1)}else{b=i.stateNode,Vp(n,i),F=i.memoizedProps,ne=i.type===i.elementType?F:Oi(i.type,F),b.props=ne,Me=i.pendingProps,xe=b.context,G=o.contextType,typeof G=="object"&&G!==null?G=Mi(G):(G=Jn(o)?vs:Nn.current,G=oa(i,G));var Be=o.getDerivedStateFromProps;(ye=typeof Be=="function"||typeof b.getSnapshotBeforeUpdate=="function")||typeof b.UNSAFE_componentWillReceiveProps!="function"&&typeof b.componentWillReceiveProps!="function"||(F!==Me||xe!==G)&&_m(i,b,c,G),Yr=!1,xe=i.memoizedState,b.state=xe,Rl(i,c,b,p);var Xe=i.memoizedState;F!==Me||xe!==Xe||Qn.current||Yr?(typeof Be=="function"&&(ud(i,o,Be,c),Xe=i.memoizedState),(ne=Yr||mm(i,o,ne,c,xe,Xe,G)||!1)?(ye||typeof b.UNSAFE_componentWillUpdate!="function"&&typeof b.componentWillUpdate!="function"||(typeof b.componentWillUpdate=="function"&&b.componentWillUpdate(c,Xe,G),typeof b.UNSAFE_componentWillUpdate=="function"&&b.UNSAFE_componentWillUpdate(c,Xe,G)),typeof b.componentDidUpdate=="function"&&(i.flags|=4),typeof b.getSnapshotBeforeUpdate=="function"&&(i.flags|=1024)):(typeof b.componentDidUpdate!="function"||F===n.memoizedProps&&xe===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&xe===n.memoizedState||(i.flags|=1024),i.memoizedProps=c,i.memoizedState=Xe),b.props=c,b.state=Xe,b.context=G,c=ne):(typeof b.componentDidUpdate!="function"||F===n.memoizedProps&&xe===n.memoizedState||(i.flags|=4),typeof b.getSnapshotBeforeUpdate!="function"||F===n.memoizedProps&&xe===n.memoizedState||(i.flags|=1024),c=!1)}return md(n,i,o,c,y,p)}function md(n,i,o,c,p,y){Am(n,i);var b=(i.flags&128)!==0;if(!c&&!b)return p&&Lp(i,o,!1),vr(n,i,y);c=i.stateNode,ix.current=i;var F=b&&typeof o.getDerivedStateFromError!="function"?null:c.render();return i.flags|=1,n!==null&&b?(i.child=da(i,n.child,null,y),i.child=da(i,null,F,y)):jn(n,i,F,y),i.memoizedState=c.state,p&&Lp(i,o,!0),i.child}function Rm(n){var i=n.stateNode;i.pendingContext?kp(n,i.pendingContext,i.pendingContext!==i.context):i.context&&kp(n,i.context,!1),Qu(n,i.containerInfo)}function Pm(n,i,o,c,p){return ua(),Wu(p),i.flags|=256,jn(n,i,o,c),i.child}var gd={dehydrated:null,treeContext:null,retryLane:0};function _d(n){return{baseLanes:n,cachePool:null,transitions:null}}function km(n,i,o){var c=i.pendingProps,p=tn.current,y=!1,b=(i.flags&128)!==0,F;if((F=b)||(F=n!==null&&n.memoizedState===null?!1:(p&2)!==0),F?(y=!0,i.flags&=-129):(n===null||n.memoizedState!==null)&&(p|=1),$t(tn,p&1),n===null)return Vu(i),n=i.memoizedState,n!==null&&(n=n.dehydrated,n!==null)?((i.mode&1)===0?i.lanes=1:n.data==="$!"?i.lanes=8:i.lanes=1073741824,null):(b=c.children,n=c.fallback,y?(c=i.mode,y=i.child,b={mode:"hidden",children:b},(c&1)===0&&y!==null?(y.childLanes=0,y.pendingProps=b):y=ql(b,c,0,null),n=Cs(n,c,o,null),y.return=i,n.return=i,y.sibling=n,i.child=y,i.child.memoizedState=_d(o),i.memoizedState=gd,n):vd(i,b));if(p=n.memoizedState,p!==null&&(F=p.dehydrated,F!==null))return rx(n,i,b,c,F,p,o);if(y){y=c.fallback,b=i.mode,p=n.child,F=p.sibling;var G={mode:"hidden",children:c.children};return(b&1)===0&&i.child!==p?(c=i.child,c.childLanes=0,c.pendingProps=G,i.deletions=null):(c=ts(p,G),c.subtreeFlags=p.subtreeFlags&14680064),F!==null?y=ts(F,y):(y=Cs(y,b,o,null),y.flags|=2),y.return=i,c.return=i,c.sibling=y,i.child=c,c=y,y=i.child,b=n.child.memoizedState,b=b===null?_d(o):{baseLanes:b.baseLanes|o,cachePool:null,transitions:b.transitions},y.memoizedState=b,y.childLanes=n.childLanes&~o,i.memoizedState=gd,c}return y=n.child,n=y.sibling,c=ts(y,{mode:"visible",children:c.children}),(i.mode&1)===0&&(c.lanes=o),c.return=i,c.sibling=null,n!==null&&(o=i.deletions,o===null?(i.deletions=[n],i.flags|=16):o.push(n)),i.child=c,i.memoizedState=null,c}function vd(n,i){return i=ql({mode:"visible",children:i},n.mode,0,null),i.return=n,n.child=i}function Fl(n,i,o,c){return c!==null&&Wu(c),da(i,n.child,null,o),n=vd(i,i.pendingProps.children),n.flags|=2,i.memoizedState=null,n}function rx(n,i,o,c,p,y,b){if(o)return i.flags&256?(i.flags&=-257,c=hd(Error(t(422))),Fl(n,i,b,c)):i.memoizedState!==null?(i.child=n.child,i.flags|=128,null):(y=c.fallback,p=i.mode,c=ql({mode:"visible",children:c.children},p,0,null),y=Cs(y,p,b,null),y.flags|=2,c.return=i,y.return=i,c.sibling=y,i.child=c,(i.mode&1)!==0&&da(i,n.child,null,b),i.child.memoizedState=_d(b),i.memoizedState=gd,y);if((i.mode&1)===0)return Fl(n,i,b,null);if(p.data==="$!"){if(c=p.nextSibling&&p.nextSibling.dataset,c)var F=c.dgst;return c=F,y=Error(t(419)),c=hd(y,c,void 0),Fl(n,i,b,c)}if(F=(b&n.childLanes)!==0,ei||F){if(c=Mn,c!==null){switch(b&-b){case 4:p=2;break;case 16:p=8;break;case 64:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:case 67108864:p=32;break;case 536870912:p=268435456;break;default:p=0}p=(p&(c.suspendedLanes|b))!==0?0:p,p!==0&&p!==y.retryLane&&(y.retryLane=p,gr(n,p),Hi(c,n,p,-1))}return Nd(),c=hd(Error(t(421))),Fl(n,i,b,c)}return p.data==="$?"?(i.flags|=128,i.child=n.child,i=_x.bind(null,n),p._reactRetry=i,null):(n=y.treeContext,hi=Vr(p.nextSibling),di=i,en=!0,Fi=null,n!==null&&(yi[Si++]=pr,yi[Si++]=mr,yi[Si++]=xs,pr=n.id,mr=n.overflow,xs=i),i=vd(i,c.children),i.flags|=4096,i)}function Dm(n,i,o){n.lanes|=i;var c=n.alternate;c!==null&&(c.lanes|=i),$u(n.return,i,o)}function xd(n,i,o,c,p){var y=n.memoizedState;y===null?n.memoizedState={isBackwards:i,rendering:null,renderingStartTime:0,last:c,tail:o,tailMode:p}:(y.isBackwards=i,y.rendering=null,y.renderingStartTime=0,y.last=c,y.tail=o,y.tailMode=p)}function Lm(n,i,o){var c=i.pendingProps,p=c.revealOrder,y=c.tail;if(jn(n,i,c.children,o),c=tn.current,(c&2)!==0)c=c&1|2,i.flags|=128;else{if(n!==null&&(n.flags&128)!==0)e:for(n=i.child;n!==null;){if(n.tag===13)n.memoizedState!==null&&Dm(n,o,i);else if(n.tag===19)Dm(n,o,i);else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===i)break e;for(;n.sibling===null;){if(n.return===null||n.return===i)break e;n=n.return}n.sibling.return=n.return,n=n.sibling}c&=1}if($t(tn,c),(i.mode&1)===0)i.memoizedState=null;else switch(p){case"forwards":for(o=i.child,p=null;o!==null;)n=o.alternate,n!==null&&Pl(n)===null&&(p=o),o=o.sibling;o=p,o===null?(p=i.child,i.child=null):(p=o.sibling,o.sibling=null),xd(i,!1,p,o,y);break;case"backwards":for(o=null,p=i.child,i.child=null;p!==null;){if(n=p.alternate,n!==null&&Pl(n)===null){i.child=p;break}n=p.sibling,p.sibling=o,o=p,p=n}xd(i,!0,o,null,y);break;case"together":xd(i,!1,null,null,void 0);break;default:i.memoizedState=null}return i.child}function Ol(n,i){(i.mode&1)===0&&n!==null&&(n.alternate=null,i.alternate=null,i.flags|=2)}function vr(n,i,o){if(n!==null&&(i.dependencies=n.dependencies),Es|=i.lanes,(o&i.childLanes)===0)return null;if(n!==null&&i.child!==n.child)throw Error(t(153));if(i.child!==null){for(n=i.child,o=ts(n,n.pendingProps),i.child=o,o.return=i;n.sibling!==null;)n=n.sibling,o=o.sibling=ts(n,n.pendingProps),o.return=i;o.sibling=null}return i.child}function sx(n,i,o){switch(i.tag){case 3:Rm(i),ua();break;case 5:Kp(i);break;case 1:Jn(i.type)&&yl(i);break;case 4:Qu(i,i.stateNode.containerInfo);break;case 10:var c=i.type._context,p=i.memoizedProps.value;$t(Tl,c._currentValue),c._currentValue=p;break;case 13:if(c=i.memoizedState,c!==null)return c.dehydrated!==null?($t(tn,tn.current&1),i.flags|=128,null):(o&i.child.childLanes)!==0?km(n,i,o):($t(tn,tn.current&1),n=vr(n,i,o),n!==null?n.sibling:null);$t(tn,tn.current&1);break;case 19:if(c=(o&i.childLanes)!==0,(n.flags&128)!==0){if(c)return Lm(n,i,o);i.flags|=128}if(p=i.memoizedState,p!==null&&(p.rendering=null,p.tail=null,p.lastEffect=null),$t(tn,tn.current),c)break;return null;case 22:case 23:return i.lanes=0,Tm(n,i,o)}return vr(n,i,o)}var Nm,yd,Im,Um;Nm=function(n,i){for(var o=i.child;o!==null;){if(o.tag===5||o.tag===6)n.appendChild(o.stateNode);else if(o.tag!==4&&o.child!==null){o.child.return=o,o=o.child;continue}if(o===i)break;for(;o.sibling===null;){if(o.return===null||o.return===i)return;o=o.return}o.sibling.return=o.return,o=o.sibling}},yd=function(){},Im=function(n,i,o,c){var p=n.memoizedProps;if(p!==c){n=i.stateNode,Ms(tr.current);var y=null;switch(o){case"input":p=K(n,p),c=K(n,c),y=[];break;case"select":p=ae({},p,{value:void 0}),c=ae({},c,{value:void 0}),y=[];break;case"textarea":p=T(n,p),c=T(n,c),y=[];break;default:typeof p.onClick!="function"&&typeof c.onClick=="function"&&(n.onclick=_l)}Mt(o,c);var b;o=null;for(ne in p)if(!c.hasOwnProperty(ne)&&p.hasOwnProperty(ne)&&p[ne]!=null)if(ne==="style"){var F=p[ne];for(b in F)F.hasOwnProperty(b)&&(o||(o={}),o[b]="")}else ne!=="dangerouslySetInnerHTML"&&ne!=="children"&&ne!=="suppressContentEditableWarning"&&ne!=="suppressHydrationWarning"&&ne!=="autoFocus"&&(a.hasOwnProperty(ne)?y||(y=[]):(y=y||[]).push(ne,null));for(ne in c){var G=c[ne];if(F=p!=null?p[ne]:void 0,c.hasOwnProperty(ne)&&G!==F&&(G!=null||F!=null))if(ne==="style")if(F){for(b in F)!F.hasOwnProperty(b)||G&&G.hasOwnProperty(b)||(o||(o={}),o[b]="");for(b in G)G.hasOwnProperty(b)&&F[b]!==G[b]&&(o||(o={}),o[b]=G[b])}else o||(y||(y=[]),y.push(ne,o)),o=G;else ne==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,F=F?F.__html:void 0,G!=null&&F!==G&&(y=y||[]).push(ne,G)):ne==="children"?typeof G!="string"&&typeof G!="number"||(y=y||[]).push(ne,""+G):ne!=="suppressContentEditableWarning"&&ne!=="suppressHydrationWarning"&&(a.hasOwnProperty(ne)?(G!=null&&ne==="onScroll"&&Zt("scroll",n),y||F===G||(y=[])):(y=y||[]).push(ne,G))}o&&(y=y||[]).push("style",o);var ne=y;(i.updateQueue=ne)&&(i.flags|=4)}},Um=function(n,i,o,c){o!==c&&(i.flags|=4)};function Co(n,i){if(!en)switch(n.tailMode){case"hidden":i=n.tail;for(var o=null;i!==null;)i.alternate!==null&&(o=i),i=i.sibling;o===null?n.tail=null:o.sibling=null;break;case"collapsed":o=n.tail;for(var c=null;o!==null;)o.alternate!==null&&(c=o),o=o.sibling;c===null?i||n.tail===null?n.tail=null:n.tail.sibling=null:c.sibling=null}}function Un(n){var i=n.alternate!==null&&n.alternate.child===n.child,o=0,c=0;if(i)for(var p=n.child;p!==null;)o|=p.lanes|p.childLanes,c|=p.subtreeFlags&14680064,c|=p.flags&14680064,p.return=n,p=p.sibling;else for(p=n.child;p!==null;)o|=p.lanes|p.childLanes,c|=p.subtreeFlags,c|=p.flags,p.return=n,p=p.sibling;return n.subtreeFlags|=c,n.childLanes=o,i}function ax(n,i,o){var c=i.pendingProps;switch(Gu(i),i.tag){case 2:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Un(i),null;case 1:return Jn(i.type)&&xl(),Un(i),null;case 3:return c=i.stateNode,pa(),Qt(Qn),Qt(Nn),td(),c.pendingContext&&(c.context=c.pendingContext,c.pendingContext=null),(n===null||n.child===null)&&(El(i)?i.flags|=4:n===null||n.memoizedState.isDehydrated&&(i.flags&256)===0||(i.flags|=1024,Fi!==null&&(kd(Fi),Fi=null))),yd(n,i),Un(i),null;case 5:Ju(i);var p=Ms(wo.current);if(o=i.type,n!==null&&i.stateNode!=null)Im(n,i,o,c,p),n.ref!==i.ref&&(i.flags|=512,i.flags|=2097152);else{if(!c){if(i.stateNode===null)throw Error(t(166));return Un(i),null}if(n=Ms(tr.current),El(i)){c=i.stateNode,o=i.type;var y=i.memoizedProps;switch(c[er]=i,c[vo]=y,n=(i.mode&1)!==0,o){case"dialog":Zt("cancel",c),Zt("close",c);break;case"iframe":case"object":case"embed":Zt("load",c);break;case"video":case"audio":for(p=0;p<mo.length;p++)Zt(mo[p],c);break;case"source":Zt("error",c);break;case"img":case"image":case"link":Zt("error",c),Zt("load",c);break;case"details":Zt("toggle",c);break;case"input":yn(c,y),Zt("invalid",c);break;case"select":c._wrapperState={wasMultiple:!!y.multiple},Zt("invalid",c);break;case"textarea":J(c,y),Zt("invalid",c)}Mt(o,y),p=null;for(var b in y)if(y.hasOwnProperty(b)){var F=y[b];b==="children"?typeof F=="string"?c.textContent!==F&&(y.suppressHydrationWarning!==!0&&gl(c.textContent,F,n),p=["children",F]):typeof F=="number"&&c.textContent!==""+F&&(y.suppressHydrationWarning!==!0&&gl(c.textContent,F,n),p=["children",""+F]):a.hasOwnProperty(b)&&F!=null&&b==="onScroll"&&Zt("scroll",c)}switch(o){case"input":Ht(c),et(c,y,!0);break;case"textarea":Ht(c),ve(c);break;case"select":case"option":break;default:typeof y.onClick=="function"&&(c.onclick=_l)}c=p,i.updateQueue=c,c!==null&&(i.flags|=4)}else{b=p.nodeType===9?p:p.ownerDocument,n==="http://www.w3.org/1999/xhtml"&&(n=ge(o)),n==="http://www.w3.org/1999/xhtml"?o==="script"?(n=b.createElement("div"),n.innerHTML="<script><\/script>",n=n.removeChild(n.firstChild)):typeof c.is=="string"?n=b.createElement(o,{is:c.is}):(n=b.createElement(o),o==="select"&&(b=n,c.multiple?b.multiple=!0:c.size&&(b.size=c.size))):n=b.createElementNS(n,o),n[er]=i,n[vo]=c,Nm(n,i,!1,!1),i.stateNode=n;e:{switch(b=lt(o,c),o){case"dialog":Zt("cancel",n),Zt("close",n),p=c;break;case"iframe":case"object":case"embed":Zt("load",n),p=c;break;case"video":case"audio":for(p=0;p<mo.length;p++)Zt(mo[p],n);p=c;break;case"source":Zt("error",n),p=c;break;case"img":case"image":case"link":Zt("error",n),Zt("load",n),p=c;break;case"details":Zt("toggle",n),p=c;break;case"input":yn(n,c),p=K(n,c),Zt("invalid",n);break;case"option":p=c;break;case"select":n._wrapperState={wasMultiple:!!c.multiple},p=ae({},c,{value:void 0}),Zt("invalid",n);break;case"textarea":J(n,c),p=T(n,c),Zt("invalid",n);break;default:p=c}Mt(o,p),F=p;for(y in F)if(F.hasOwnProperty(y)){var G=F[y];y==="style"?rt(n,G):y==="dangerouslySetInnerHTML"?(G=G?G.__html:void 0,G!=null&&Ie(n,G)):y==="children"?typeof G=="string"?(o!=="textarea"||G!=="")&&gt(n,G):typeof G=="number"&&gt(n,""+G):y!=="suppressContentEditableWarning"&&y!=="suppressHydrationWarning"&&y!=="autoFocus"&&(a.hasOwnProperty(y)?G!=null&&y==="onScroll"&&Zt("scroll",n):G!=null&&N(n,y,G,b))}switch(o){case"input":Ht(n),et(n,c,!1);break;case"textarea":Ht(n),ve(n);break;case"option":c.value!=null&&n.setAttribute("value",""+Pe(c.value));break;case"select":n.multiple=!!c.multiple,y=c.value,y!=null?I(n,!!c.multiple,y,!1):c.defaultValue!=null&&I(n,!!c.multiple,c.defaultValue,!0);break;default:typeof p.onClick=="function"&&(n.onclick=_l)}switch(o){case"button":case"input":case"select":case"textarea":c=!!c.autoFocus;break e;case"img":c=!0;break e;default:c=!1}}c&&(i.flags|=4)}i.ref!==null&&(i.flags|=512,i.flags|=2097152)}return Un(i),null;case 6:if(n&&i.stateNode!=null)Um(n,i,n.memoizedProps,c);else{if(typeof c!="string"&&i.stateNode===null)throw Error(t(166));if(o=Ms(wo.current),Ms(tr.current),El(i)){if(c=i.stateNode,o=i.memoizedProps,c[er]=i,(y=c.nodeValue!==o)&&(n=di,n!==null))switch(n.tag){case 3:gl(c.nodeValue,o,(n.mode&1)!==0);break;case 5:n.memoizedProps.suppressHydrationWarning!==!0&&gl(c.nodeValue,o,(n.mode&1)!==0)}y&&(i.flags|=4)}else c=(o.nodeType===9?o:o.ownerDocument).createTextNode(c),c[er]=i,i.stateNode=c}return Un(i),null;case 13:if(Qt(tn),c=i.memoizedState,n===null||n.memoizedState!==null&&n.memoizedState.dehydrated!==null){if(en&&hi!==null&&(i.mode&1)!==0&&(i.flags&128)===0)zp(),ua(),i.flags|=98560,y=!1;else if(y=El(i),c!==null&&c.dehydrated!==null){if(n===null){if(!y)throw Error(t(318));if(y=i.memoizedState,y=y!==null?y.dehydrated:null,!y)throw Error(t(317));y[er]=i}else ua(),(i.flags&128)===0&&(i.memoizedState=null),i.flags|=4;Un(i),y=!1}else Fi!==null&&(kd(Fi),Fi=null),y=!0;if(!y)return i.flags&65536?i:null}return(i.flags&128)!==0?(i.lanes=o,i):(c=c!==null,c!==(n!==null&&n.memoizedState!==null)&&c&&(i.child.flags|=8192,(i.mode&1)!==0&&(n===null||(tn.current&1)!==0?mn===0&&(mn=3):Nd())),i.updateQueue!==null&&(i.flags|=4),Un(i),null);case 4:return pa(),yd(n,i),n===null&&go(i.stateNode.containerInfo),Un(i),null;case 10:return Yu(i.type._context),Un(i),null;case 17:return Jn(i.type)&&xl(),Un(i),null;case 19:if(Qt(tn),y=i.memoizedState,y===null)return Un(i),null;if(c=(i.flags&128)!==0,b=y.rendering,b===null)if(c)Co(y,!1);else{if(mn!==0||n!==null&&(n.flags&128)!==0)for(n=i.child;n!==null;){if(b=Pl(n),b!==null){for(i.flags|=128,Co(y,!1),c=b.updateQueue,c!==null&&(i.updateQueue=c,i.flags|=4),i.subtreeFlags=0,c=o,o=i.child;o!==null;)y=o,n=c,y.flags&=14680066,b=y.alternate,b===null?(y.childLanes=0,y.lanes=n,y.child=null,y.subtreeFlags=0,y.memoizedProps=null,y.memoizedState=null,y.updateQueue=null,y.dependencies=null,y.stateNode=null):(y.childLanes=b.childLanes,y.lanes=b.lanes,y.child=b.child,y.subtreeFlags=0,y.deletions=null,y.memoizedProps=b.memoizedProps,y.memoizedState=b.memoizedState,y.updateQueue=b.updateQueue,y.type=b.type,n=b.dependencies,y.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),o=o.sibling;return $t(tn,tn.current&1|2),i.child}n=n.sibling}y.tail!==null&&Te()>va&&(i.flags|=128,c=!0,Co(y,!1),i.lanes=4194304)}else{if(!c)if(n=Pl(b),n!==null){if(i.flags|=128,c=!0,o=n.updateQueue,o!==null&&(i.updateQueue=o,i.flags|=4),Co(y,!0),y.tail===null&&y.tailMode==="hidden"&&!b.alternate&&!en)return Un(i),null}else 2*Te()-y.renderingStartTime>va&&o!==1073741824&&(i.flags|=128,c=!0,Co(y,!1),i.lanes=4194304);y.isBackwards?(b.sibling=i.child,i.child=b):(o=y.last,o!==null?o.sibling=b:i.child=b,y.last=b)}return y.tail!==null?(i=y.tail,y.rendering=i,y.tail=i.sibling,y.renderingStartTime=Te(),i.sibling=null,o=tn.current,$t(tn,c?o&1|2:o&1),i):(Un(i),null);case 22:case 23:return Ld(),c=i.memoizedState!==null,n!==null&&n.memoizedState!==null!==c&&(i.flags|=8192),c&&(i.mode&1)!==0?(fi&1073741824)!==0&&(Un(i),i.subtreeFlags&6&&(i.flags|=8192)):Un(i),null;case 24:return null;case 25:return null}throw Error(t(156,i.tag))}function ox(n,i){switch(Gu(i),i.tag){case 1:return Jn(i.type)&&xl(),n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 3:return pa(),Qt(Qn),Qt(Nn),td(),n=i.flags,(n&65536)!==0&&(n&128)===0?(i.flags=n&-65537|128,i):null;case 5:return Ju(i),null;case 13:if(Qt(tn),n=i.memoizedState,n!==null&&n.dehydrated!==null){if(i.alternate===null)throw Error(t(340));ua()}return n=i.flags,n&65536?(i.flags=n&-65537|128,i):null;case 19:return Qt(tn),null;case 4:return pa(),null;case 10:return Yu(i.type._context),null;case 22:case 23:return Ld(),null;case 24:return null;default:return null}}var zl=!1,Fn=!1,lx=typeof WeakSet=="function"?WeakSet:Set,We=null;function ga(n,i){var o=n.ref;if(o!==null)if(typeof o=="function")try{o(null)}catch(c){rn(n,i,c)}else o.current=null}function Sd(n,i,o){try{o()}catch(c){rn(n,i,c)}}var Fm=!1;function cx(n,i){if(Lu=sl,n=mp(),bu(n)){if("selectionStart"in n)var o={start:n.selectionStart,end:n.selectionEnd};else e:{o=(o=n.ownerDocument)&&o.defaultView||window;var c=o.getSelection&&o.getSelection();if(c&&c.rangeCount!==0){o=c.anchorNode;var p=c.anchorOffset,y=c.focusNode;c=c.focusOffset;try{o.nodeType,y.nodeType}catch{o=null;break e}var b=0,F=-1,G=-1,ne=0,ye=0,Me=n,xe=null;t:for(;;){for(var Be;Me!==o||p!==0&&Me.nodeType!==3||(F=b+p),Me!==y||c!==0&&Me.nodeType!==3||(G=b+c),Me.nodeType===3&&(b+=Me.nodeValue.length),(Be=Me.firstChild)!==null;)xe=Me,Me=Be;for(;;){if(Me===n)break t;if(xe===o&&++ne===p&&(F=b),xe===y&&++ye===c&&(G=b),(Be=Me.nextSibling)!==null)break;Me=xe,xe=Me.parentNode}Me=Be}o=F===-1||G===-1?null:{start:F,end:G}}else o=null}o=o||{start:0,end:0}}else o=null;for(Nu={focusedElem:n,selectionRange:o},sl=!1,We=i;We!==null;)if(i=We,n=i.child,(i.subtreeFlags&1028)!==0&&n!==null)n.return=i,We=n;else for(;We!==null;){i=We;try{var Xe=i.alternate;if((i.flags&1024)!==0)switch(i.tag){case 0:case 11:case 15:break;case 1:if(Xe!==null){var $e=Xe.memoizedProps,ln=Xe.memoizedState,Z=i.stateNode,V=Z.getSnapshotBeforeUpdate(i.elementType===i.type?$e:Oi(i.type,$e),ln);Z.__reactInternalSnapshotBeforeUpdate=V}break;case 3:var Q=i.stateNode.containerInfo;Q.nodeType===1?Q.textContent="":Q.nodeType===9&&Q.documentElement&&Q.removeChild(Q.documentElement);break;case 5:case 6:case 4:case 17:break;default:throw Error(t(163))}}catch(Ae){rn(i,i.return,Ae)}if(n=i.sibling,n!==null){n.return=i.return,We=n;break}We=i.return}return Xe=Fm,Fm=!1,Xe}function Ro(n,i,o){var c=i.updateQueue;if(c=c!==null?c.lastEffect:null,c!==null){var p=c=c.next;do{if((p.tag&n)===n){var y=p.destroy;p.destroy=void 0,y!==void 0&&Sd(i,o,y)}p=p.next}while(p!==c)}}function Bl(n,i){if(i=i.updateQueue,i=i!==null?i.lastEffect:null,i!==null){var o=i=i.next;do{if((o.tag&n)===n){var c=o.create;o.destroy=c()}o=o.next}while(o!==i)}}function Md(n){var i=n.ref;if(i!==null){var o=n.stateNode;switch(n.tag){case 5:n=o;break;default:n=o}typeof i=="function"?i(n):i.current=n}}function Om(n){var i=n.alternate;i!==null&&(n.alternate=null,Om(i)),n.child=null,n.deletions=null,n.sibling=null,n.tag===5&&(i=n.stateNode,i!==null&&(delete i[er],delete i[vo],delete i[Ou],delete i[Wv],delete i[Xv])),n.stateNode=null,n.return=null,n.dependencies=null,n.memoizedProps=null,n.memoizedState=null,n.pendingProps=null,n.stateNode=null,n.updateQueue=null}function zm(n){return n.tag===5||n.tag===3||n.tag===4}function Bm(n){e:for(;;){for(;n.sibling===null;){if(n.return===null||zm(n.return))return null;n=n.return}for(n.sibling.return=n.return,n=n.sibling;n.tag!==5&&n.tag!==6&&n.tag!==18;){if(n.flags&2||n.child===null||n.tag===4)continue e;n.child.return=n,n=n.child}if(!(n.flags&2))return n.stateNode}}function wd(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.nodeType===8?o.parentNode.insertBefore(n,i):o.insertBefore(n,i):(o.nodeType===8?(i=o.parentNode,i.insertBefore(n,o)):(i=o,i.appendChild(n)),o=o._reactRootContainer,o!=null||i.onclick!==null||(i.onclick=_l));else if(c!==4&&(n=n.child,n!==null))for(wd(n,i,o),n=n.sibling;n!==null;)wd(n,i,o),n=n.sibling}function Ed(n,i,o){var c=n.tag;if(c===5||c===6)n=n.stateNode,i?o.insertBefore(n,i):o.appendChild(n);else if(c!==4&&(n=n.child,n!==null))for(Ed(n,i,o),n=n.sibling;n!==null;)Ed(n,i,o),n=n.sibling}var An=null,zi=!1;function qr(n,i,o){for(o=o.child;o!==null;)Hm(n,i,o),o=o.sibling}function Hm(n,i,o){if(Pt&&typeof Pt.onCommitFiberUnmount=="function")try{Pt.onCommitFiberUnmount(Bt,o)}catch{}switch(o.tag){case 5:Fn||ga(o,i);case 6:var c=An,p=zi;An=null,qr(n,i,o),An=c,zi=p,An!==null&&(zi?(n=An,o=o.stateNode,n.nodeType===8?n.parentNode.removeChild(o):n.removeChild(o)):An.removeChild(o.stateNode));break;case 18:An!==null&&(zi?(n=An,o=o.stateNode,n.nodeType===8?Fu(n.parentNode,o):n.nodeType===1&&Fu(n,o),ao(n)):Fu(An,o.stateNode));break;case 4:c=An,p=zi,An=o.stateNode.containerInfo,zi=!0,qr(n,i,o),An=c,zi=p;break;case 0:case 11:case 14:case 15:if(!Fn&&(c=o.updateQueue,c!==null&&(c=c.lastEffect,c!==null))){p=c=c.next;do{var y=p,b=y.destroy;y=y.tag,b!==void 0&&((y&2)!==0||(y&4)!==0)&&Sd(o,i,b),p=p.next}while(p!==c)}qr(n,i,o);break;case 1:if(!Fn&&(ga(o,i),c=o.stateNode,typeof c.componentWillUnmount=="function"))try{c.props=o.memoizedProps,c.state=o.memoizedState,c.componentWillUnmount()}catch(F){rn(o,i,F)}qr(n,i,o);break;case 21:qr(n,i,o);break;case 22:o.mode&1?(Fn=(c=Fn)||o.memoizedState!==null,qr(n,i,o),Fn=c):qr(n,i,o);break;default:qr(n,i,o)}}function Gm(n){var i=n.updateQueue;if(i!==null){n.updateQueue=null;var o=n.stateNode;o===null&&(o=n.stateNode=new lx),i.forEach(function(c){var p=vx.bind(null,n,c);o.has(c)||(o.add(c),c.then(p,p))})}}function Bi(n,i){var o=i.deletions;if(o!==null)for(var c=0;c<o.length;c++){var p=o[c];try{var y=n,b=i,F=b;e:for(;F!==null;){switch(F.tag){case 5:An=F.stateNode,zi=!1;break e;case 3:An=F.stateNode.containerInfo,zi=!0;break e;case 4:An=F.stateNode.containerInfo,zi=!0;break e}F=F.return}if(An===null)throw Error(t(160));Hm(y,b,p),An=null,zi=!1;var G=p.alternate;G!==null&&(G.return=null),p.return=null}catch(ne){rn(p,i,ne)}}if(i.subtreeFlags&12854)for(i=i.child;i!==null;)jm(i,n),i=i.sibling}function jm(n,i){var o=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 14:case 15:if(Bi(i,n),ir(n),c&4){try{Ro(3,n,n.return),Bl(3,n)}catch($e){rn(n,n.return,$e)}try{Ro(5,n,n.return)}catch($e){rn(n,n.return,$e)}}break;case 1:Bi(i,n),ir(n),c&512&&o!==null&&ga(o,o.return);break;case 5:if(Bi(i,n),ir(n),c&512&&o!==null&&ga(o,o.return),n.flags&32){var p=n.stateNode;try{gt(p,"")}catch($e){rn(n,n.return,$e)}}if(c&4&&(p=n.stateNode,p!=null)){var y=n.memoizedProps,b=o!==null?o.memoizedProps:y,F=n.type,G=n.updateQueue;if(n.updateQueue=null,G!==null)try{F==="input"&&y.type==="radio"&&y.name!=null&&mt(p,y),lt(F,b);var ne=lt(F,y);for(b=0;b<G.length;b+=2){var ye=G[b],Me=G[b+1];ye==="style"?rt(p,Me):ye==="dangerouslySetInnerHTML"?Ie(p,Me):ye==="children"?gt(p,Me):N(p,ye,Me,ne)}switch(F){case"input":St(p,y);break;case"textarea":pe(p,y);break;case"select":var xe=p._wrapperState.wasMultiple;p._wrapperState.wasMultiple=!!y.multiple;var Be=y.value;Be!=null?I(p,!!y.multiple,Be,!1):xe!==!!y.multiple&&(y.defaultValue!=null?I(p,!!y.multiple,y.defaultValue,!0):I(p,!!y.multiple,y.multiple?[]:"",!1))}p[vo]=y}catch($e){rn(n,n.return,$e)}}break;case 6:if(Bi(i,n),ir(n),c&4){if(n.stateNode===null)throw Error(t(162));p=n.stateNode,y=n.memoizedProps;try{p.nodeValue=y}catch($e){rn(n,n.return,$e)}}break;case 3:if(Bi(i,n),ir(n),c&4&&o!==null&&o.memoizedState.isDehydrated)try{ao(i.containerInfo)}catch($e){rn(n,n.return,$e)}break;case 4:Bi(i,n),ir(n);break;case 13:Bi(i,n),ir(n),p=n.child,p.flags&8192&&(y=p.memoizedState!==null,p.stateNode.isHidden=y,!y||p.alternate!==null&&p.alternate.memoizedState!==null||(Ad=Te())),c&4&&Gm(n);break;case 22:if(ye=o!==null&&o.memoizedState!==null,n.mode&1?(Fn=(ne=Fn)||ye,Bi(i,n),Fn=ne):Bi(i,n),ir(n),c&8192){if(ne=n.memoizedState!==null,(n.stateNode.isHidden=ne)&&!ye&&(n.mode&1)!==0)for(We=n,ye=n.child;ye!==null;){for(Me=We=ye;We!==null;){switch(xe=We,Be=xe.child,xe.tag){case 0:case 11:case 14:case 15:Ro(4,xe,xe.return);break;case 1:ga(xe,xe.return);var Xe=xe.stateNode;if(typeof Xe.componentWillUnmount=="function"){c=xe,o=xe.return;try{i=c,Xe.props=i.memoizedProps,Xe.state=i.memoizedState,Xe.componentWillUnmount()}catch($e){rn(c,o,$e)}}break;case 5:ga(xe,xe.return);break;case 22:if(xe.memoizedState!==null){Xm(Me);continue}}Be!==null?(Be.return=xe,We=Be):Xm(Me)}ye=ye.sibling}e:for(ye=null,Me=n;;){if(Me.tag===5){if(ye===null){ye=Me;try{p=Me.stateNode,ne?(y=p.style,typeof y.setProperty=="function"?y.setProperty("display","none","important"):y.display="none"):(F=Me.stateNode,G=Me.memoizedProps.style,b=G!=null&&G.hasOwnProperty("display")?G.display:null,F.style.display=Oe("display",b))}catch($e){rn(n,n.return,$e)}}}else if(Me.tag===6){if(ye===null)try{Me.stateNode.nodeValue=ne?"":Me.memoizedProps}catch($e){rn(n,n.return,$e)}}else if((Me.tag!==22&&Me.tag!==23||Me.memoizedState===null||Me===n)&&Me.child!==null){Me.child.return=Me,Me=Me.child;continue}if(Me===n)break e;for(;Me.sibling===null;){if(Me.return===null||Me.return===n)break e;ye===Me&&(ye=null),Me=Me.return}ye===Me&&(ye=null),Me.sibling.return=Me.return,Me=Me.sibling}}break;case 19:Bi(i,n),ir(n),c&4&&Gm(n);break;case 21:break;default:Bi(i,n),ir(n)}}function ir(n){var i=n.flags;if(i&2){try{e:{for(var o=n.return;o!==null;){if(zm(o)){var c=o;break e}o=o.return}throw Error(t(160))}switch(c.tag){case 5:var p=c.stateNode;c.flags&32&&(gt(p,""),c.flags&=-33);var y=Bm(n);Ed(n,y,p);break;case 3:case 4:var b=c.stateNode.containerInfo,F=Bm(n);wd(n,F,b);break;default:throw Error(t(161))}}catch(G){rn(n,n.return,G)}n.flags&=-3}i&4096&&(n.flags&=-4097)}function ux(n,i,o){We=n,Vm(n)}function Vm(n,i,o){for(var c=(n.mode&1)!==0;We!==null;){var p=We,y=p.child;if(p.tag===22&&c){var b=p.memoizedState!==null||zl;if(!b){var F=p.alternate,G=F!==null&&F.memoizedState!==null||Fn;F=zl;var ne=Fn;if(zl=b,(Fn=G)&&!ne)for(We=p;We!==null;)b=We,G=b.child,b.tag===22&&b.memoizedState!==null?Km(p):G!==null?(G.return=b,We=G):Km(p);for(;y!==null;)We=y,Vm(y),y=y.sibling;We=p,zl=F,Fn=ne}Wm(n)}else(p.subtreeFlags&8772)!==0&&y!==null?(y.return=p,We=y):Wm(n)}}function Wm(n){for(;We!==null;){var i=We;if((i.flags&8772)!==0){var o=i.alternate;try{if((i.flags&8772)!==0)switch(i.tag){case 0:case 11:case 15:Fn||Bl(5,i);break;case 1:var c=i.stateNode;if(i.flags&4&&!Fn)if(o===null)c.componentDidMount();else{var p=i.elementType===i.type?o.memoizedProps:Oi(i.type,o.memoizedProps);c.componentDidUpdate(p,o.memoizedState,c.__reactInternalSnapshotBeforeUpdate)}var y=i.updateQueue;y!==null&&Xp(i,y,c);break;case 3:var b=i.updateQueue;if(b!==null){if(o=null,i.child!==null)switch(i.child.tag){case 5:o=i.child.stateNode;break;case 1:o=i.child.stateNode}Xp(i,b,o)}break;case 5:var F=i.stateNode;if(o===null&&i.flags&4){o=F;var G=i.memoizedProps;switch(i.type){case"button":case"input":case"select":case"textarea":G.autoFocus&&o.focus();break;case"img":G.src&&(o.src=G.src)}}break;case 6:break;case 4:break;case 12:break;case 13:if(i.memoizedState===null){var ne=i.alternate;if(ne!==null){var ye=ne.memoizedState;if(ye!==null){var Me=ye.dehydrated;Me!==null&&ao(Me)}}}break;case 19:case 17:case 21:case 22:case 23:case 25:break;default:throw Error(t(163))}Fn||i.flags&512&&Md(i)}catch(xe){rn(i,i.return,xe)}}if(i===n){We=null;break}if(o=i.sibling,o!==null){o.return=i.return,We=o;break}We=i.return}}function Xm(n){for(;We!==null;){var i=We;if(i===n){We=null;break}var o=i.sibling;if(o!==null){o.return=i.return,We=o;break}We=i.return}}function Km(n){for(;We!==null;){var i=We;try{switch(i.tag){case 0:case 11:case 15:var o=i.return;try{Bl(4,i)}catch(G){rn(i,o,G)}break;case 1:var c=i.stateNode;if(typeof c.componentDidMount=="function"){var p=i.return;try{c.componentDidMount()}catch(G){rn(i,p,G)}}var y=i.return;try{Md(i)}catch(G){rn(i,y,G)}break;case 5:var b=i.return;try{Md(i)}catch(G){rn(i,b,G)}}}catch(G){rn(i,i.return,G)}if(i===n){We=null;break}var F=i.sibling;if(F!==null){F.return=i.return,We=F;break}We=i.return}}var dx=Math.ceil,Hl=R.ReactCurrentDispatcher,bd=R.ReactCurrentOwner,Ei=R.ReactCurrentBatchConfig,Nt=0,Mn=null,un=null,Cn=0,fi=0,_a=Wr(0),mn=0,Po=null,Es=0,Gl=0,Td=0,ko=null,ti=null,Ad=0,va=1/0,xr=null,jl=!1,Cd=null,Zr=null,Vl=!1,Qr=null,Wl=0,Do=0,Rd=null,Xl=-1,Kl=0;function Vn(){return(Nt&6)!==0?Te():Xl!==-1?Xl:Xl=Te()}function Jr(n){return(n.mode&1)===0?1:(Nt&2)!==0&&Cn!==0?Cn&-Cn:Yv.transition!==null?(Kl===0&&(Kl=Gn()),Kl):(n=jt,n!==0||(n=window.event,n=n===void 0?16:$f(n.type)),n)}function Hi(n,i,o,c){if(50<Do)throw Do=0,Rd=null,Error(t(185));Zn(n,o,c),((Nt&2)===0||n!==Mn)&&(n===Mn&&((Nt&2)===0&&(Gl|=o),mn===4&&es(n,Cn)),ni(n,c),o===1&&Nt===0&&(i.mode&1)===0&&(va=Te()+500,Sl&&Kr()))}function ni(n,i){var o=n.callbackNode;vi(n,i);var c=Ji(n,n===Mn?Cn:0);if(c===0)o!==null&&se(o),n.callbackNode=null,n.callbackPriority=0;else if(i=c&-c,n.callbackPriority!==i){if(o!=null&&se(o),i===1)n.tag===0?Kv($m.bind(null,n)):Np($m.bind(null,n)),jv(function(){(Nt&6)===0&&Kr()}),o=null;else{switch(Hf(c)){case 1:o=Ye;break;case 4:o=ut;break;case 16:o=ht;break;case 536870912:o=Lt;break;default:o=ht}o=i0(o,Ym.bind(null,n))}n.callbackPriority=i,n.callbackNode=o}}function Ym(n,i){if(Xl=-1,Kl=0,(Nt&6)!==0)throw Error(t(327));var o=n.callbackNode;if(xa()&&n.callbackNode!==o)return null;var c=Ji(n,n===Mn?Cn:0);if(c===0)return null;if((c&30)!==0||(c&n.expiredLanes)!==0||i)i=Yl(n,c);else{i=c;var p=Nt;Nt|=2;var y=Zm();(Mn!==n||Cn!==i)&&(xr=null,va=Te()+500,Ts(n,i));do try{px();break}catch(F){qm(n,F)}while(!0);Ku(),Hl.current=y,Nt=p,un!==null?i=0:(Mn=null,Cn=0,i=mn)}if(i!==0){if(i===2&&(p=dr(n),p!==0&&(c=p,i=Pd(n,p))),i===1)throw o=Po,Ts(n,0),es(n,c),ni(n,Te()),o;if(i===6)es(n,c);else{if(p=n.current.alternate,(c&30)===0&&!hx(p)&&(i=Yl(n,c),i===2&&(y=dr(n),y!==0&&(c=y,i=Pd(n,y))),i===1))throw o=Po,Ts(n,0),es(n,c),ni(n,Te()),o;switch(n.finishedWork=p,n.finishedLanes=c,i){case 0:case 1:throw Error(t(345));case 2:As(n,ti,xr);break;case 3:if(es(n,c),(c&130023424)===c&&(i=Ad+500-Te(),10<i)){if(Ji(n,0)!==0)break;if(p=n.suspendedLanes,(p&c)!==c){Vn(),n.pingedLanes|=n.suspendedLanes&p;break}n.timeoutHandle=Uu(As.bind(null,n,ti,xr),i);break}As(n,ti,xr);break;case 4:if(es(n,c),(c&4194240)===c)break;for(i=n.eventTimes,p=-1;0<c;){var b=31-_t(c);y=1<<b,b=i[b],b>p&&(p=b),c&=~y}if(c=p,c=Te()-c,c=(120>c?120:480>c?480:1080>c?1080:1920>c?1920:3e3>c?3e3:4320>c?4320:1960*dx(c/1960))-c,10<c){n.timeoutHandle=Uu(As.bind(null,n,ti,xr),c);break}As(n,ti,xr);break;case 5:As(n,ti,xr);break;default:throw Error(t(329))}}}return ni(n,Te()),n.callbackNode===o?Ym.bind(null,n):null}function Pd(n,i){var o=ko;return n.current.memoizedState.isDehydrated&&(Ts(n,i).flags|=256),n=Yl(n,i),n!==2&&(i=ti,ti=o,i!==null&&kd(i)),n}function kd(n){ti===null?ti=n:ti.push.apply(ti,n)}function hx(n){for(var i=n;;){if(i.flags&16384){var o=i.updateQueue;if(o!==null&&(o=o.stores,o!==null))for(var c=0;c<o.length;c++){var p=o[c],y=p.getSnapshot;p=p.value;try{if(!Ui(y(),p))return!1}catch{return!1}}}if(o=i.child,i.subtreeFlags&16384&&o!==null)o.return=i,i=o;else{if(i===n)break;for(;i.sibling===null;){if(i.return===null||i.return===n)return!0;i=i.return}i.sibling.return=i.return,i=i.sibling}}return!0}function es(n,i){for(i&=~Td,i&=~Gl,n.suspendedLanes|=i,n.pingedLanes&=~i,n=n.expirationTimes;0<i;){var o=31-_t(i),c=1<<o;n[o]=-1,i&=~c}}function $m(n){if((Nt&6)!==0)throw Error(t(327));xa();var i=Ji(n,0);if((i&1)===0)return ni(n,Te()),null;var o=Yl(n,i);if(n.tag!==0&&o===2){var c=dr(n);c!==0&&(i=c,o=Pd(n,c))}if(o===1)throw o=Po,Ts(n,0),es(n,i),ni(n,Te()),o;if(o===6)throw Error(t(345));return n.finishedWork=n.current.alternate,n.finishedLanes=i,As(n,ti,xr),ni(n,Te()),null}function Dd(n,i){var o=Nt;Nt|=1;try{return n(i)}finally{Nt=o,Nt===0&&(va=Te()+500,Sl&&Kr())}}function bs(n){Qr!==null&&Qr.tag===0&&(Nt&6)===0&&xa();var i=Nt;Nt|=1;var o=Ei.transition,c=jt;try{if(Ei.transition=null,jt=1,n)return n()}finally{jt=c,Ei.transition=o,Nt=i,(Nt&6)===0&&Kr()}}function Ld(){fi=_a.current,Qt(_a)}function Ts(n,i){n.finishedWork=null,n.finishedLanes=0;var o=n.timeoutHandle;if(o!==-1&&(n.timeoutHandle=-1,Gv(o)),un!==null)for(o=un.return;o!==null;){var c=o;switch(Gu(c),c.tag){case 1:c=c.type.childContextTypes,c!=null&&xl();break;case 3:pa(),Qt(Qn),Qt(Nn),td();break;case 5:Ju(c);break;case 4:pa();break;case 13:Qt(tn);break;case 19:Qt(tn);break;case 10:Yu(c.type._context);break;case 22:case 23:Ld()}o=o.return}if(Mn=n,un=n=ts(n.current,null),Cn=fi=i,mn=0,Po=null,Td=Gl=Es=0,ti=ko=null,Ss!==null){for(i=0;i<Ss.length;i++)if(o=Ss[i],c=o.interleaved,c!==null){o.interleaved=null;var p=c.next,y=o.pending;if(y!==null){var b=y.next;y.next=p,c.next=b}o.pending=c}Ss=null}return n}function qm(n,i){do{var o=un;try{if(Ku(),kl.current=Il,Dl){for(var c=nn.memoizedState;c!==null;){var p=c.queue;p!==null&&(p.pending=null),c=c.next}Dl=!1}if(ws=0,Sn=pn=nn=null,Eo=!1,bo=0,bd.current=null,o===null||o.return===null){mn=1,Po=i,un=null;break}e:{var y=n,b=o.return,F=o,G=i;if(i=Cn,F.flags|=32768,G!==null&&typeof G=="object"&&typeof G.then=="function"){var ne=G,ye=F,Me=ye.tag;if((ye.mode&1)===0&&(Me===0||Me===11||Me===15)){var xe=ye.alternate;xe?(ye.updateQueue=xe.updateQueue,ye.memoizedState=xe.memoizedState,ye.lanes=xe.lanes):(ye.updateQueue=null,ye.memoizedState=null)}var Be=Sm(b);if(Be!==null){Be.flags&=-257,Mm(Be,b,F,y,i),Be.mode&1&&ym(y,ne,i),i=Be,G=ne;var Xe=i.updateQueue;if(Xe===null){var $e=new Set;$e.add(G),i.updateQueue=$e}else Xe.add(G);break e}else{if((i&1)===0){ym(y,ne,i),Nd();break e}G=Error(t(426))}}else if(en&&F.mode&1){var ln=Sm(b);if(ln!==null){(ln.flags&65536)===0&&(ln.flags|=256),Mm(ln,b,F,y,i),Wu(ma(G,F));break e}}y=G=ma(G,F),mn!==4&&(mn=2),ko===null?ko=[y]:ko.push(y),y=b;do{switch(y.tag){case 3:y.flags|=65536,i&=-i,y.lanes|=i;var Z=vm(y,G,i);Wp(y,Z);break e;case 1:F=G;var V=y.type,Q=y.stateNode;if((y.flags&128)===0&&(typeof V.getDerivedStateFromError=="function"||Q!==null&&typeof Q.componentDidCatch=="function"&&(Zr===null||!Zr.has(Q)))){y.flags|=65536,i&=-i,y.lanes|=i;var Ae=xm(y,F,i);Wp(y,Ae);break e}}y=y.return}while(y!==null)}Jm(o)}catch(Qe){i=Qe,un===o&&o!==null&&(un=o=o.return);continue}break}while(!0)}function Zm(){var n=Hl.current;return Hl.current=Il,n===null?Il:n}function Nd(){(mn===0||mn===3||mn===2)&&(mn=4),Mn===null||(Es&268435455)===0&&(Gl&268435455)===0||es(Mn,Cn)}function Yl(n,i){var o=Nt;Nt|=2;var c=Zm();(Mn!==n||Cn!==i)&&(xr=null,Ts(n,i));do try{fx();break}catch(p){qm(n,p)}while(!0);if(Ku(),Nt=o,Hl.current=c,un!==null)throw Error(t(261));return Mn=null,Cn=0,mn}function fx(){for(;un!==null;)Qm(un)}function px(){for(;un!==null&&!Y();)Qm(un)}function Qm(n){var i=n0(n.alternate,n,fi);n.memoizedProps=n.pendingProps,i===null?Jm(n):un=i,bd.current=null}function Jm(n){var i=n;do{var o=i.alternate;if(n=i.return,(i.flags&32768)===0){if(o=ax(o,i,fi),o!==null){un=o;return}}else{if(o=ox(o,i),o!==null){o.flags&=32767,un=o;return}if(n!==null)n.flags|=32768,n.subtreeFlags=0,n.deletions=null;else{mn=6,un=null;return}}if(i=i.sibling,i!==null){un=i;return}un=i=n}while(i!==null);mn===0&&(mn=5)}function As(n,i,o){var c=jt,p=Ei.transition;try{Ei.transition=null,jt=1,mx(n,i,o,c)}finally{Ei.transition=p,jt=c}return null}function mx(n,i,o,c){do xa();while(Qr!==null);if((Nt&6)!==0)throw Error(t(327));o=n.finishedWork;var p=n.finishedLanes;if(o===null)return null;if(n.finishedWork=null,n.finishedLanes=0,o===n.current)throw Error(t(177));n.callbackNode=null,n.callbackPriority=0;var y=o.lanes|o.childLanes;if(nl(n,y),n===Mn&&(un=Mn=null,Cn=0),(o.subtreeFlags&2064)===0&&(o.flags&2064)===0||Vl||(Vl=!0,i0(ht,function(){return xa(),null})),y=(o.flags&15990)!==0,(o.subtreeFlags&15990)!==0||y){y=Ei.transition,Ei.transition=null;var b=jt;jt=1;var F=Nt;Nt|=4,bd.current=null,cx(n,o),jm(o,n),Iv(Nu),sl=!!Lu,Nu=Lu=null,n.current=o,ux(o),Ce(),Nt=F,jt=b,Ei.transition=y}else n.current=o;if(Vl&&(Vl=!1,Qr=n,Wl=p),y=n.pendingLanes,y===0&&(Zr=null),Dn(o.stateNode),ni(n,Te()),i!==null)for(c=n.onRecoverableError,o=0;o<i.length;o++)p=i[o],c(p.value,{componentStack:p.stack,digest:p.digest});if(jl)throw jl=!1,n=Cd,Cd=null,n;return(Wl&1)!==0&&n.tag!==0&&xa(),y=n.pendingLanes,(y&1)!==0?n===Rd?Do++:(Do=0,Rd=n):Do=0,Kr(),null}function xa(){if(Qr!==null){var n=Hf(Wl),i=Ei.transition,o=jt;try{if(Ei.transition=null,jt=16>n?16:n,Qr===null)var c=!1;else{if(n=Qr,Qr=null,Wl=0,(Nt&6)!==0)throw Error(t(331));var p=Nt;for(Nt|=4,We=n.current;We!==null;){var y=We,b=y.child;if((We.flags&16)!==0){var F=y.deletions;if(F!==null){for(var G=0;G<F.length;G++){var ne=F[G];for(We=ne;We!==null;){var ye=We;switch(ye.tag){case 0:case 11:case 15:Ro(8,ye,y)}var Me=ye.child;if(Me!==null)Me.return=ye,We=Me;else for(;We!==null;){ye=We;var xe=ye.sibling,Be=ye.return;if(Om(ye),ye===ne){We=null;break}if(xe!==null){xe.return=Be,We=xe;break}We=Be}}}var Xe=y.alternate;if(Xe!==null){var $e=Xe.child;if($e!==null){Xe.child=null;do{var ln=$e.sibling;$e.sibling=null,$e=ln}while($e!==null)}}We=y}}if((y.subtreeFlags&2064)!==0&&b!==null)b.return=y,We=b;else e:for(;We!==null;){if(y=We,(y.flags&2048)!==0)switch(y.tag){case 0:case 11:case 15:Ro(9,y,y.return)}var Z=y.sibling;if(Z!==null){Z.return=y.return,We=Z;break e}We=y.return}}var V=n.current;for(We=V;We!==null;){b=We;var Q=b.child;if((b.subtreeFlags&2064)!==0&&Q!==null)Q.return=b,We=Q;else e:for(b=V;We!==null;){if(F=We,(F.flags&2048)!==0)try{switch(F.tag){case 0:case 11:case 15:Bl(9,F)}}catch(Qe){rn(F,F.return,Qe)}if(F===b){We=null;break e}var Ae=F.sibling;if(Ae!==null){Ae.return=F.return,We=Ae;break e}We=F.return}}if(Nt=p,Kr(),Pt&&typeof Pt.onPostCommitFiberRoot=="function")try{Pt.onPostCommitFiberRoot(Bt,n)}catch{}c=!0}return c}finally{jt=o,Ei.transition=i}}return!1}function e0(n,i,o){i=ma(o,i),i=vm(n,i,1),n=$r(n,i,1),i=Vn(),n!==null&&(Zn(n,1,i),ni(n,i))}function rn(n,i,o){if(n.tag===3)e0(n,n,o);else for(;i!==null;){if(i.tag===3){e0(i,n,o);break}else if(i.tag===1){var c=i.stateNode;if(typeof i.type.getDerivedStateFromError=="function"||typeof c.componentDidCatch=="function"&&(Zr===null||!Zr.has(c))){n=ma(o,n),n=xm(i,n,1),i=$r(i,n,1),n=Vn(),i!==null&&(Zn(i,1,n),ni(i,n));break}}i=i.return}}function gx(n,i,o){var c=n.pingCache;c!==null&&c.delete(i),i=Vn(),n.pingedLanes|=n.suspendedLanes&o,Mn===n&&(Cn&o)===o&&(mn===4||mn===3&&(Cn&130023424)===Cn&&500>Te()-Ad?Ts(n,0):Td|=o),ni(n,i)}function t0(n,i){i===0&&((n.mode&1)===0?i=1:(i=Ii,Ii<<=1,(Ii&130023424)===0&&(Ii=4194304)));var o=Vn();n=gr(n,i),n!==null&&(Zn(n,i,o),ni(n,o))}function _x(n){var i=n.memoizedState,o=0;i!==null&&(o=i.retryLane),t0(n,o)}function vx(n,i){var o=0;switch(n.tag){case 13:var c=n.stateNode,p=n.memoizedState;p!==null&&(o=p.retryLane);break;case 19:c=n.stateNode;break;default:throw Error(t(314))}c!==null&&c.delete(i),t0(n,o)}var n0;n0=function(n,i,o){if(n!==null)if(n.memoizedProps!==i.pendingProps||Qn.current)ei=!0;else{if((n.lanes&o)===0&&(i.flags&128)===0)return ei=!1,sx(n,i,o);ei=(n.flags&131072)!==0}else ei=!1,en&&(i.flags&1048576)!==0&&Ip(i,wl,i.index);switch(i.lanes=0,i.tag){case 2:var c=i.type;Ol(n,i),n=i.pendingProps;var p=oa(i,Nn.current);fa(i,o),p=rd(null,i,c,n,p,o);var y=sd();return i.flags|=1,typeof p=="object"&&p!==null&&typeof p.render=="function"&&p.$$typeof===void 0?(i.tag=1,i.memoizedState=null,i.updateQueue=null,Jn(c)?(y=!0,yl(i)):y=!1,i.memoizedState=p.state!==null&&p.state!==void 0?p.state:null,Zu(i),p.updater=Ul,i.stateNode=p,p._reactInternals=i,dd(i,c,n,o),i=md(null,i,c,!0,y,o)):(i.tag=0,en&&y&&Hu(i),jn(null,i,p,o),i=i.child),i;case 16:c=i.elementType;e:{switch(Ol(n,i),n=i.pendingProps,p=c._init,c=p(c._payload),i.type=c,p=i.tag=yx(c),n=Oi(c,n),p){case 0:i=pd(null,i,c,n,o);break e;case 1:i=Cm(null,i,c,n,o);break e;case 11:i=wm(null,i,c,n,o);break e;case 14:i=Em(null,i,c,Oi(c.type,n),o);break e}throw Error(t(306,c,""))}return i;case 0:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:Oi(c,p),pd(n,i,c,p,o);case 1:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:Oi(c,p),Cm(n,i,c,p,o);case 3:e:{if(Rm(i),n===null)throw Error(t(387));c=i.pendingProps,y=i.memoizedState,p=y.element,Vp(n,i),Rl(i,c,null,o);var b=i.memoizedState;if(c=b.element,y.isDehydrated)if(y={element:c,isDehydrated:!1,cache:b.cache,pendingSuspenseBoundaries:b.pendingSuspenseBoundaries,transitions:b.transitions},i.updateQueue.baseState=y,i.memoizedState=y,i.flags&256){p=ma(Error(t(423)),i),i=Pm(n,i,c,o,p);break e}else if(c!==p){p=ma(Error(t(424)),i),i=Pm(n,i,c,o,p);break e}else for(hi=Vr(i.stateNode.containerInfo.firstChild),di=i,en=!0,Fi=null,o=Gp(i,null,c,o),i.child=o;o;)o.flags=o.flags&-3|4096,o=o.sibling;else{if(ua(),c===p){i=vr(n,i,o);break e}jn(n,i,c,o)}i=i.child}return i;case 5:return Kp(i),n===null&&Vu(i),c=i.type,p=i.pendingProps,y=n!==null?n.memoizedProps:null,b=p.children,Iu(c,p)?b=null:y!==null&&Iu(c,y)&&(i.flags|=32),Am(n,i),jn(n,i,b,o),i.child;case 6:return n===null&&Vu(i),null;case 13:return km(n,i,o);case 4:return Qu(i,i.stateNode.containerInfo),c=i.pendingProps,n===null?i.child=da(i,null,c,o):jn(n,i,c,o),i.child;case 11:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:Oi(c,p),wm(n,i,c,p,o);case 7:return jn(n,i,i.pendingProps,o),i.child;case 8:return jn(n,i,i.pendingProps.children,o),i.child;case 12:return jn(n,i,i.pendingProps.children,o),i.child;case 10:e:{if(c=i.type._context,p=i.pendingProps,y=i.memoizedProps,b=p.value,$t(Tl,c._currentValue),c._currentValue=b,y!==null)if(Ui(y.value,b)){if(y.children===p.children&&!Qn.current){i=vr(n,i,o);break e}}else for(y=i.child,y!==null&&(y.return=i);y!==null;){var F=y.dependencies;if(F!==null){b=y.child;for(var G=F.firstContext;G!==null;){if(G.context===c){if(y.tag===1){G=_r(-1,o&-o),G.tag=2;var ne=y.updateQueue;if(ne!==null){ne=ne.shared;var ye=ne.pending;ye===null?G.next=G:(G.next=ye.next,ye.next=G),ne.pending=G}}y.lanes|=o,G=y.alternate,G!==null&&(G.lanes|=o),$u(y.return,o,i),F.lanes|=o;break}G=G.next}}else if(y.tag===10)b=y.type===i.type?null:y.child;else if(y.tag===18){if(b=y.return,b===null)throw Error(t(341));b.lanes|=o,F=b.alternate,F!==null&&(F.lanes|=o),$u(b,o,i),b=y.sibling}else b=y.child;if(b!==null)b.return=y;else for(b=y;b!==null;){if(b===i){b=null;break}if(y=b.sibling,y!==null){y.return=b.return,b=y;break}b=b.return}y=b}jn(n,i,p.children,o),i=i.child}return i;case 9:return p=i.type,c=i.pendingProps.children,fa(i,o),p=Mi(p),c=c(p),i.flags|=1,jn(n,i,c,o),i.child;case 14:return c=i.type,p=Oi(c,i.pendingProps),p=Oi(c.type,p),Em(n,i,c,p,o);case 15:return bm(n,i,i.type,i.pendingProps,o);case 17:return c=i.type,p=i.pendingProps,p=i.elementType===c?p:Oi(c,p),Ol(n,i),i.tag=1,Jn(c)?(n=!0,yl(i)):n=!1,fa(i,o),gm(i,c,p),dd(i,c,p,o),md(null,i,c,!0,n,o);case 19:return Lm(n,i,o);case 22:return Tm(n,i,o)}throw Error(t(156,i.tag))};function i0(n,i){return re(n,i)}function xx(n,i,o,c){this.tag=n,this.key=o,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.ref=null,this.pendingProps=i,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=c,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function bi(n,i,o,c){return new xx(n,i,o,c)}function Id(n){return n=n.prototype,!(!n||!n.isReactComponent)}function yx(n){if(typeof n=="function")return Id(n)?1:0;if(n!=null){if(n=n.$$typeof,n===te)return 11;if(n===de)return 14}return 2}function ts(n,i){var o=n.alternate;return o===null?(o=bi(n.tag,i,n.key,n.mode),o.elementType=n.elementType,o.type=n.type,o.stateNode=n.stateNode,o.alternate=n,n.alternate=o):(o.pendingProps=i,o.type=n.type,o.flags=0,o.subtreeFlags=0,o.deletions=null),o.flags=n.flags&14680064,o.childLanes=n.childLanes,o.lanes=n.lanes,o.child=n.child,o.memoizedProps=n.memoizedProps,o.memoizedState=n.memoizedState,o.updateQueue=n.updateQueue,i=n.dependencies,o.dependencies=i===null?null:{lanes:i.lanes,firstContext:i.firstContext},o.sibling=n.sibling,o.index=n.index,o.ref=n.ref,o}function $l(n,i,o,c,p,y){var b=2;if(c=n,typeof n=="function")Id(n)&&(b=1);else if(typeof n=="string")b=5;else e:switch(n){case P:return Cs(o.children,p,y,i);case U:b=8,p|=8;break;case k:return n=bi(12,o,i,p|2),n.elementType=k,n.lanes=y,n;case $:return n=bi(13,o,i,p),n.elementType=$,n.lanes=y,n;case le:return n=bi(19,o,i,p),n.elementType=le,n.lanes=y,n;case he:return ql(o,p,y,i);default:if(typeof n=="object"&&n!==null)switch(n.$$typeof){case A:b=10;break e;case H:b=9;break e;case te:b=11;break e;case de:b=14;break e;case oe:b=16,c=null;break e}throw Error(t(130,n==null?n:typeof n,""))}return i=bi(b,o,i,p),i.elementType=n,i.type=c,i.lanes=y,i}function Cs(n,i,o,c){return n=bi(7,n,c,i),n.lanes=o,n}function ql(n,i,o,c){return n=bi(22,n,c,i),n.elementType=he,n.lanes=o,n.stateNode={isHidden:!1},n}function Ud(n,i,o){return n=bi(6,n,null,i),n.lanes=o,n}function Fd(n,i,o){return i=bi(4,n.children!==null?n.children:[],n.key,i),i.lanes=o,i.stateNode={containerInfo:n.containerInfo,pendingChildren:null,implementation:n.implementation},i}function Sx(n,i,o,c,p){this.tag=i,this.containerInfo=n,this.finishedWork=this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.pendingContext=this.context=null,this.callbackPriority=0,this.eventTimes=xi(0),this.expirationTimes=xi(-1),this.entangledLanes=this.finishedLanes=this.mutableReadLanes=this.expiredLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=xi(0),this.identifierPrefix=c,this.onRecoverableError=p,this.mutableSourceEagerHydrationData=null}function Od(n,i,o,c,p,y,b,F,G){return n=new Sx(n,i,o,F,G),i===1?(i=1,y===!0&&(i|=8)):i=0,y=bi(3,null,null,i),n.current=y,y.stateNode=n,y.memoizedState={element:c,isDehydrated:o,cache:null,transitions:null,pendingSuspenseBoundaries:null},Zu(y),n}function Mx(n,i,o){var c=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:z,key:c==null?null:""+c,children:n,containerInfo:i,implementation:o}}function r0(n){if(!n)return Xr;n=n._reactInternals;e:{if(fe(n)!==n||n.tag!==1)throw Error(t(170));var i=n;do{switch(i.tag){case 3:i=i.stateNode.context;break e;case 1:if(Jn(i.type)){i=i.stateNode.__reactInternalMemoizedMergedChildContext;break e}}i=i.return}while(i!==null);throw Error(t(171))}if(n.tag===1){var o=n.type;if(Jn(o))return Dp(n,o,i)}return i}function s0(n,i,o,c,p,y,b,F,G){return n=Od(o,c,!0,n,p,y,b,F,G),n.context=r0(null),o=n.current,c=Vn(),p=Jr(o),y=_r(c,p),y.callback=i??null,$r(o,y,p),n.current.lanes=p,Zn(n,p,c),ni(n,c),n}function Zl(n,i,o,c){var p=i.current,y=Vn(),b=Jr(p);return o=r0(o),i.context===null?i.context=o:i.pendingContext=o,i=_r(y,b),i.payload={element:n},c=c===void 0?null:c,c!==null&&(i.callback=c),n=$r(p,i,b),n!==null&&(Hi(n,p,b,y),Cl(n,p,b)),b}function Ql(n){if(n=n.current,!n.child)return null;switch(n.child.tag){case 5:return n.child.stateNode;default:return n.child.stateNode}}function a0(n,i){if(n=n.memoizedState,n!==null&&n.dehydrated!==null){var o=n.retryLane;n.retryLane=o!==0&&o<i?o:i}}function zd(n,i){a0(n,i),(n=n.alternate)&&a0(n,i)}function wx(){return null}var o0=typeof reportError=="function"?reportError:function(n){console.error(n)};function Bd(n){this._internalRoot=n}Jl.prototype.render=Bd.prototype.render=function(n){var i=this._internalRoot;if(i===null)throw Error(t(409));Zl(n,i,null,null)},Jl.prototype.unmount=Bd.prototype.unmount=function(){var n=this._internalRoot;if(n!==null){this._internalRoot=null;var i=n.containerInfo;bs(function(){Zl(null,n,null,null)}),i[hr]=null}};function Jl(n){this._internalRoot=n}Jl.prototype.unstable_scheduleHydration=function(n){if(n){var i=Vf();n={blockedOn:null,target:n,priority:i};for(var o=0;o<Hr.length&&i!==0&&i<Hr[o].priority;o++);Hr.splice(o,0,n),o===0&&Kf(n)}};function Hd(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11)}function ec(n){return!(!n||n.nodeType!==1&&n.nodeType!==9&&n.nodeType!==11&&(n.nodeType!==8||n.nodeValue!==" react-mount-point-unstable "))}function l0(){}function Ex(n,i,o,c,p){if(p){if(typeof c=="function"){var y=c;c=function(){var ne=Ql(b);y.call(ne)}}var b=s0(i,c,n,0,null,!1,!1,"",l0);return n._reactRootContainer=b,n[hr]=b.current,go(n.nodeType===8?n.parentNode:n),bs(),b}for(;p=n.lastChild;)n.removeChild(p);if(typeof c=="function"){var F=c;c=function(){var ne=Ql(G);F.call(ne)}}var G=Od(n,0,!1,null,null,!1,!1,"",l0);return n._reactRootContainer=G,n[hr]=G.current,go(n.nodeType===8?n.parentNode:n),bs(function(){Zl(i,G,o,c)}),G}function tc(n,i,o,c,p){var y=o._reactRootContainer;if(y){var b=y;if(typeof p=="function"){var F=p;p=function(){var G=Ql(b);F.call(G)}}Zl(i,b,n,p)}else b=Ex(o,i,n,p,c);return Ql(b)}Gf=function(n){switch(n.tag){case 3:var i=n.stateNode;if(i.current.memoizedState.isDehydrated){var o=fn(i.pendingLanes);o!==0&&(du(i,o|1),ni(i,Te()),(Nt&6)===0&&(va=Te()+500,Kr()))}break;case 13:bs(function(){var c=gr(n,1);if(c!==null){var p=Vn();Hi(c,n,1,p)}}),zd(n,1)}},hu=function(n){if(n.tag===13){var i=gr(n,134217728);if(i!==null){var o=Vn();Hi(i,n,134217728,o)}zd(n,134217728)}},jf=function(n){if(n.tag===13){var i=Jr(n),o=gr(n,i);if(o!==null){var c=Vn();Hi(o,n,i,c)}zd(n,i)}},Vf=function(){return jt},Wf=function(n,i){var o=jt;try{return jt=n,i()}finally{jt=o}},De=function(n,i,o){switch(i){case"input":if(St(n,o),i=o.name,o.type==="radio"&&i!=null){for(o=n;o.parentNode;)o=o.parentNode;for(o=o.querySelectorAll("input[name="+JSON.stringify(""+i)+'][type="radio"]'),i=0;i<o.length;i++){var c=o[i];if(c!==n&&c.form===n.form){var p=vl(c);if(!p)throw Error(t(90));At(c),St(c,p)}}}break;case"textarea":pe(n,o);break;case"select":i=o.value,i!=null&&I(n,!!o.multiple,i,!1)}},zt=Dd,on=bs;var bx={usingClientEntryPoint:!1,Events:[xo,sa,vl,Le,ct,Dd]},Lo={findFiberByHostInstance:_s,bundleType:0,version:"18.3.1",rendererPackageName:"react-dom"},Tx={bundleType:Lo.bundleType,version:Lo.version,rendererPackageName:Lo.rendererPackageName,rendererConfig:Lo.rendererConfig,overrideHookState:null,overrideHookStateDeletePath:null,overrideHookStateRenamePath:null,overrideProps:null,overridePropsDeletePath:null,overridePropsRenamePath:null,setErrorHandler:null,setSuspenseHandler:null,scheduleUpdate:null,currentDispatcherRef:R.ReactCurrentDispatcher,findHostInstanceByFiber:function(n){return n=C(n),n===null?null:n.stateNode},findFiberByHostInstance:Lo.findFiberByHostInstance||wx,findHostInstancesForRefresh:null,scheduleRefresh:null,scheduleRoot:null,setRefreshHandler:null,getCurrentFiber:null,reconcilerVersion:"18.3.1-next-f1338f8080-20240426"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var nc=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!nc.isDisabled&&nc.supportsFiber)try{Bt=nc.inject(Tx),Pt=nc}catch{}}return ii.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED=bx,ii.createPortal=function(n,i){var o=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!Hd(i))throw Error(t(200));return Mx(n,i,null,o)},ii.createRoot=function(n,i){if(!Hd(n))throw Error(t(299));var o=!1,c="",p=o0;return i!=null&&(i.unstable_strictMode===!0&&(o=!0),i.identifierPrefix!==void 0&&(c=i.identifierPrefix),i.onRecoverableError!==void 0&&(p=i.onRecoverableError)),i=Od(n,1,!1,null,null,o,!1,c,p),n[hr]=i.current,go(n.nodeType===8?n.parentNode:n),new Bd(i)},ii.findDOMNode=function(n){if(n==null)return null;if(n.nodeType===1)return n;var i=n._reactInternals;if(i===void 0)throw typeof n.render=="function"?Error(t(188)):(n=Object.keys(n).join(","),Error(t(268,n)));return n=C(i),n=n===null?null:n.stateNode,n},ii.flushSync=function(n){return bs(n)},ii.hydrate=function(n,i,o){if(!ec(i))throw Error(t(200));return tc(null,n,i,!0,o)},ii.hydrateRoot=function(n,i,o){if(!Hd(n))throw Error(t(405));var c=o!=null&&o.hydratedSources||null,p=!1,y="",b=o0;if(o!=null&&(o.unstable_strictMode===!0&&(p=!0),o.identifierPrefix!==void 0&&(y=o.identifierPrefix),o.onRecoverableError!==void 0&&(b=o.onRecoverableError)),i=s0(i,null,n,1,o??null,p,!1,y,b),n[hr]=i.current,go(n),c)for(n=0;n<c.length;n++)o=c[n],p=o._getVersion,p=p(o._source),i.mutableSourceEagerHydrationData==null?i.mutableSourceEagerHydrationData=[o,p]:i.mutableSourceEagerHydrationData.push(o,p);return new Jl(i)},ii.render=function(n,i,o){if(!ec(i))throw Error(t(200));return tc(null,n,i,!1,o)},ii.unmountComponentAtNode=function(n){if(!ec(n))throw Error(t(40));return n._reactRootContainer?(bs(function(){tc(null,null,n,!1,function(){n._reactRootContainer=null,n[hr]=null})}),!0):!1},ii.unstable_batchedUpdates=Dd,ii.unstable_renderSubtreeIntoContainer=function(n,i,o,c){if(!ec(o))throw Error(t(200));if(n==null||n._reactInternals===void 0)throw Error(t(38));return tc(n,i,o,!1,c)},ii.version="18.3.1-next-f1338f8080-20240426",ii}var g0;function Ix(){if(g0)return Vd.exports;g0=1;function s(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(s)}catch(e){console.error(e)}}return s(),Vd.exports=Nx(),Vd.exports}var _0;function Ux(){if(_0)return ic;_0=1;var s=Ix();return ic.createRoot=s.createRoot,ic.hydrateRoot=s.hydrateRoot,ic}var Fx=Ux();const Ox=Vg(Fx);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const zx=s=>s.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),Wg=(...s)=>s.filter((e,t,r)=>!!e&&e.trim()!==""&&r.indexOf(e)===t).join(" ").trim();/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var Bx={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Hx=ze.forwardRef(({color:s="currentColor",size:e=24,strokeWidth:t=2,absoluteStrokeWidth:r,className:a="",children:l,iconNode:u,...d},h)=>ze.createElement("svg",{ref:h,...Bx,width:e,height:e,stroke:s,strokeWidth:r?Number(t)*24/Number(e):t,className:Wg("lucide",a),...d},[...u.map(([f,g])=>ze.createElement(f,g)),...Array.isArray(l)?l:[l]]));/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kt=(s,e)=>{const t=ze.forwardRef(({className:r,...a},l)=>ze.createElement(Hx,{ref:l,iconNode:e,className:Wg(`lucide-${zx(s)}`,r),...a}));return t.displayName=`${s}`,t};/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Gx=kt("Bath",[["path",{d:"M10 4 8 6",key:"1rru8s"}],["path",{d:"M17 19v2",key:"ts1sot"}],["path",{d:"M2 12h20",key:"9i4pu4"}],["path",{d:"M7 19v2",key:"12npes"}],["path",{d:"M9 5 7.621 3.621A2.121 2.121 0 0 0 4 5v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5",key:"14ym8i"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jx=kt("Box",[["path",{d:"M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z",key:"hh9hay"}],["path",{d:"m3.3 7 8.7 5 8.7-5",key:"g66t2b"}],["path",{d:"M12 22V12",key:"d0xqtd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vx=kt("Calculator",[["rect",{width:"16",height:"20",x:"4",y:"2",rx:"2",key:"1nb95v"}],["line",{x1:"8",x2:"16",y1:"6",y2:"6",key:"x4nwl0"}],["line",{x1:"16",x2:"16",y1:"14",y2:"18",key:"wjye3r"}],["path",{d:"M16 10h.01",key:"1m94wz"}],["path",{d:"M12 10h.01",key:"1nrarc"}],["path",{d:"M8 10h.01",key:"19clt8"}],["path",{d:"M12 14h.01",key:"1etili"}],["path",{d:"M8 14h.01",key:"6423bh"}],["path",{d:"M12 18h.01",key:"mhygvu"}],["path",{d:"M8 18h.01",key:"lrp35t"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Wx=kt("Check",[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xx=kt("ChevronLeft",[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kx=kt("ChevronRight",[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const v0=kt("ClipboardList",[["rect",{width:"8",height:"4",x:"8",y:"2",rx:"1",ry:"1",key:"tgr4d6"}],["path",{d:"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2",key:"116196"}],["path",{d:"M12 11h4",key:"1jrz19"}],["path",{d:"M12 16h4",key:"n85exb"}],["path",{d:"M8 11h.01",key:"1dfujw"}],["path",{d:"M8 16h.01",key:"18s6g9"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Yx=kt("Compass",[["path",{d:"m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z",key:"9ktpf1"}],["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Xg=kt("Copy",[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $x=kt("Crosshair",[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["line",{x1:"22",x2:"18",y1:"12",y2:"12",key:"l9bcsi"}],["line",{x1:"6",x2:"2",y1:"12",y2:"12",key:"13hhkx"}],["line",{x1:"12",x2:"12",y1:"6",y2:"2",key:"10w3f3"}],["line",{x1:"12",x2:"12",y1:"22",y2:"18",key:"15g9kq"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qx=kt("DoorOpen",[["path",{d:"M13 4h3a2 2 0 0 1 2 2v14",key:"hrm0s9"}],["path",{d:"M2 20h3",key:"1gaodv"}],["path",{d:"M13 20h9",key:"s90cdi"}],["path",{d:"M10 12v.01",key:"vx6srw"}],["path",{d:"M13 4.562v16.157a1 1 0 0 1-1.242.97L5 20V5.562a2 2 0 0 1 1.515-1.94l4-1A2 2 0 0 1 13 4.561Z",key:"199qr4"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Ef=kt("Download",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"7 10 12 15 17 10",key:"2ggqvy"}],["line",{x1:"12",x2:"12",y1:"15",y2:"3",key:"1vk2je"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Zx=kt("EyeOff",[["path",{d:"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49",key:"ct8e1f"}],["path",{d:"M14.084 14.158a3 3 0 0 1-4.242-4.242",key:"151rxh"}],["path",{d:"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143",key:"13bj9a"}],["path",{d:"m2 2 20 20",key:"1ooewy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Qx=kt("Eye",[["path",{d:"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0",key:"1nclc0"}],["circle",{cx:"12",cy:"12",r:"3",key:"1v7zrd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Jx=kt("FileJson",[["path",{d:"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z",key:"1rqfz7"}],["path",{d:"M14 2v4a2 2 0 0 0 2 2h4",key:"tnqrlb"}],["path",{d:"M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1",key:"1oajmo"}],["path",{d:"M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1",key:"mpwhp6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ey=kt("Gauge",[["path",{d:"m12 14 4-4",key:"9kzdfg"}],["path",{d:"M3.34 19a10 10 0 1 1 17.32 0",key:"19p75a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const x0=kt("Hammer",[["path",{d:"m15 12-8.373 8.373a1 1 0 1 1-3-3L12 9",key:"eefl8a"}],["path",{d:"m18 15 4-4",key:"16gjal"}],["path",{d:"m21.5 11.5-1.914-1.914A2 2 0 0 1 19 8.172V7l-2.26-2.26a6 6 0 0 0-4.202-1.756L9 2.96l.92.82A6.18 6.18 0 0 1 12 8.4V10l2 2h1.172a2 2 0 0 1 1.414.586L18.5 14.5",key:"b7pghm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ty=kt("House",[["path",{d:"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",key:"5wwlr5"}],["path",{d:"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",key:"1d0kgt"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ny=kt("LampCeiling",[["path",{d:"M12 2v5",key:"nd4vlx"}],["path",{d:"M6 7h12l4 9H2l4-9Z",key:"123d64"}],["path",{d:"M9.17 16a3 3 0 1 0 5.66 0",key:"1061mw"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const iy=kt("Layers",[["path",{d:"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z",key:"zw3jo"}],["path",{d:"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12",key:"1wduqc"}],["path",{d:"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17",key:"kqbvx6"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ry=kt("Lock",[["rect",{width:"18",height:"11",x:"3",y:"11",rx:"2",ry:"2",key:"1w4ew1"}],["path",{d:"M7 11V7a5 5 0 0 1 10 0v4",key:"fwvmzm"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sy=kt("Package",[["path",{d:"M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z",key:"1a0edw"}],["path",{d:"M12 22V12",key:"d0xqtd"}],["path",{d:"m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7",key:"yx3hmr"}],["path",{d:"m7.5 4.27 9 5.15",key:"1c824w"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ay=kt("Paintbrush",[["path",{d:"m14.622 17.897-10.68-2.913",key:"vj2p1u"}],["path",{d:"M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z",key:"18tc5c"}],["path",{d:"M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15",key:"ytzfxy"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const oy=kt("Plus",[["path",{d:"M5 12h14",key:"1ays0h"}],["path",{d:"M12 5v14",key:"s699le"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ly=kt("Printer",[["path",{d:"M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2",key:"143wyd"}],["path",{d:"M6 9V3a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v6",key:"1itne7"}],["rect",{x:"6",y:"14",width:"12",height:"8",rx:"1",key:"1ue0tg"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const cy=kt("Redo2",[["path",{d:"m15 14 5-5-5-5",key:"12vg1m"}],["path",{d:"M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13",key:"6uklza"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Vc=kt("RotateCcw",[["path",{d:"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8",key:"1357e3"}],["path",{d:"M3 3v5h5",key:"1xhq8a"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const uy=kt("RotateCw",[["path",{d:"M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",key:"1p45f6"}],["path",{d:"M21 3v5h-5",key:"1q7to0"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const y0=kt("Ruler",[["path",{d:"M21.3 15.3a2.4 2.4 0 0 1 0 3.4l-2.6 2.6a2.4 2.4 0 0 1-3.4 0L2.7 8.7a2.41 2.41 0 0 1 0-3.4l2.6-2.6a2.41 2.41 0 0 1 3.4 0Z",key:"icamh8"}],["path",{d:"m14.5 12.5 2-2",key:"inckbg"}],["path",{d:"m11.5 9.5 2-2",key:"fmmyf7"}],["path",{d:"m8.5 6.5 2-2",key:"vc6u1g"}],["path",{d:"m17.5 15.5 2-2",key:"wo5hmg"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Uc=kt("ShieldAlert",[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"M12 8v4",key:"1got3b"}],["path",{d:"M12 16h.01",key:"1drbdi"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const dy=kt("Sparkles",[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kg=kt("Trash2",[["path",{d:"M3 6h18",key:"d0wm0j"}],["path",{d:"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6",key:"4alrt4"}],["path",{d:"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2",key:"v07s0e"}],["line",{x1:"10",x2:"10",y1:"11",y2:"17",key:"1uufr5"}],["line",{x1:"14",x2:"14",y1:"11",y2:"17",key:"xtxkd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const S0=kt("Undo2",[["path",{d:"M9 14 4 9l5-5",key:"102s5s"}],["path",{d:"M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11",key:"f3b9sd"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hy=kt("Upload",[["path",{d:"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",key:"ih7n3h"}],["polyline",{points:"17 8 12 3 7 8",key:"t8dd8p"}],["line",{x1:"12",x2:"12",y1:"3",y2:"15",key:"widbto"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fy=kt("User",[["path",{d:"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2",key:"975kel"}],["circle",{cx:"12",cy:"7",r:"4",key:"17ys0d"}]]);/**
 * @license lucide-react v0.469.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const M0=kt("X",[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]]),py={ebeveynD:3.51,gencD:3,calismaD:2.8,mutfakD:3.33,cocukD:2.9,ebeveynW:5.78,gencW:4.47,calismaW:3.9,calismaBalkonW:.83,mutfakW:4.44,cocukW:4.1,koridorW:1.16,antreD:1.9,islakW:2.4,banyo1D:2.8,banyo2D:2.7,salonSolX:1.72,salonUstSolW:4.24,salonD:6.2,salonBalkonD:2.11,tavanH:2.55},vt=py,nt=s=>Math.round(s*1e3)/1e3,Pr=0,Gs=vt.salonSolX,sn=nt(Pr+vt.salonUstSolW),bt=nt(sn+vt.islakW),qt=nt(bt+vt.koridorW),js=nt(bt+vt.ebeveynW),Os=nt(qt+vt.gencW),Tr=nt(qt+vt.calismaW),Yg=nt(Tr+vt.calismaBalkonW),Ar=nt(bt+vt.cocukW),ar=nt(qt+vt.mutfakW),Kn=0,bn=nt(Kn+vt.ebeveynD),Ai=nt(bn+vt.gencD),si=nt(Ai+vt.calismaD),hn=nt(si+vt.mutfakD),Yn=nt(hn+vt.cocukD),Pn=nt(Yn-vt.salonD),or=nt(Pn-vt.antreD),za=nt(Yn-vt.salonBalkonD),Cr=nt(Kn+vt.banyo1D),Rr=nt(Cr+vt.banyo2D),Rn=vt.tavanH,Kt={minX:Pr,maxX:Math.max(js,Os,Yg,ar),minZ:Kn,maxZ:Yn},Bn=(s,e,t,r)=>({x:s,z:e,w:nt(t-s),d:nt(r-e)}),my=[{id:"salon",name:"Salon (L-Plan)",shortName:"Salon",...Bn(Gs,Pn,bt,Yn),defaultWallColor:"#7f939c",defaultFloor:"walnut_parquet",category:"living",spawn:{dx:2.4,dz:2.9,yaw:.35},photos:"#01–#02, #15–#19"},{id:"salon_sol",name:"Salon Sol Kanat",shortName:"Salon",...Bn(Pr,Pn,Gs,za),defaultWallColor:"#7f939c",defaultFloor:"walnut_parquet",category:"living",hiddenInNav:!0,parentRoom:"salon"},{id:"antre",name:"Antre / Giriş Holü",shortName:"Antre",...Bn(sn,or,qt,Pn),defaultWallColor:"#7f939c",defaultFloor:"cream_tile",category:"hall",spawn:{dx:1.63,dz:.95,yaw:-Math.PI*.5},photos:"#03–#04, #52"},{id:"koridor_ust",name:"Üst Koridor",shortName:"Üst Koridor",...Bn(bt,bn,qt,or),defaultWallColor:"#7f939c",defaultFloor:"cream_tile",category:"hall",spawn:{dx:.6,dz:1.75,yaw:0},photos:"#03–#04"},{id:"koridor_alt",name:"Alt Koridor",shortName:"Alt Koridor",...Bn(bt,Pn,qt,hn),defaultWallColor:"#7f939c",defaultFloor:"cream_tile",category:"hall",spawn:{dx:.6,dz:1.65,yaw:Math.PI},photos:"#03–#04"},{id:"ebeveyn",name:"Ebeveyn Yatak Odası",shortName:"Ebeveyn",...Bn(bt,Kn,js,bn),defaultWallColor:"#7f939c",defaultFloor:"walnut_parquet",category:"bedroom",spawn:{dx:2.93,dz:2.1,yaw:Math.PI*.5},photos:"#05–#06, #37–#40"},{id:"oda_genc",name:"Genç Odası",shortName:"Genç Odası",...Bn(qt,bn,Os,Ai),defaultWallColor:"#7f939c",defaultFloor:"walnut_parquet",category:"bedroom",spawn:{dx:2.23,dz:1.55,yaw:Math.PI*.5},photos:"#07–#08, #32–#36"},{id:"calisma",name:"Çalışma ve Oturma Odası",shortName:"Çalışma",...Bn(qt,Ai,Tr,si),defaultWallColor:"#7f939c",defaultFloor:"walnut_parquet",category:"bedroom",spawn:{dx:1.93,dz:1.35,yaw:Math.PI*.5},photos:"#11–#12, #20–#23"},{id:"mutfak",name:"Mutfak",shortName:"Mutfak",...Bn(qt,si,ar,hn),defaultWallColor:"#7f939c",defaultFloor:"cream_tile",category:"kitchen",spawn:{dx:2.23,dz:1.6,yaw:0},photos:"#13–#14, #24–#27"},{id:"oda_cocuk",name:"Çocuk Odası",shortName:"Çocuk Odası",...Bn(bt,hn,Ar,Yn),defaultWallColor:"#979b9e",defaultFloor:"walnut_parquet",category:"bedroom",spawn:{dx:1.55,dz:1.45,yaw:0},photos:"#09–#10, #28–#31"},{id:"banyo1",name:"Ebeveyn Banyosu (Çamaşır Dolaplı)",shortName:"Eb. Banyo",...Bn(sn,Kn,bt,Cr),defaultWallColor:"#f3f4f6",defaultFloor:"marble_tile",category:"bath",spawn:{dx:1.23,dz:1.5,yaw:Math.PI*.45},photos:"#41–#44"},{id:"banyo2",name:"Ana / Ortak Banyo",shortName:"Ana Banyo",...Bn(sn,Cr,bt,Rr),defaultWallColor:"#f3f4f6",defaultFloor:"marble_tile",category:"bath",spawn:{dx:1.23,dz:1.35,yaw:Math.PI*.5},photos:"#45–#48"},{id:"wc",name:"Alaturka WC",shortName:"WC",...Bn(sn,Rr,bt,or),defaultWallColor:"#f3f4f6",defaultFloor:"marble_tile",category:"wc",spawn:{dx:1.33,dz:.9,yaw:Math.PI*.5},photos:"#49–#51"}],Rt=my.map(s=>{const{spawn:e,...t}=s;return{...t,rectArea:nt(s.w*s.d),spawn:e?{x:nt(s.x+e.dx),z:nt(s.z+e.dz),yaw:e.yaw}:void 0}});function Zo(s){return nt(Rt.filter(e=>e.id===s||e.parentRoom===s).reduce((e,t)=>e+t.w*t.d,0))}Rt.forEach(s=>{s.area=s.parentRoom?0:Math.round(Zo(s.id)*10)/10});const $g=Math.round(Rt.reduce((s,e)=>s+e.w*e.d,0)*10)/10,Xa=[{id:"balkon_salon",name:"Salon Balkonu",...Bn(Pr,za,Gs,Yn),openSides:["west","south"]},{id:"balkon_calisma",name:"Çalışma Fransız Balkonu",...Bn(Tr,Ai,Yg,si),openSides:["east"]},{id:"balkon_mutfak",name:"Mutfak Balkonu",...Bn(Ar,hn,ar,Yn),openSides:["east","south"]}].map(s=>({...s,area:nt(s.w*s.d),name:`${s.name} (${s.w.toFixed(2)}×${s.d.toFixed(2)} m)`})),gy=Math.round(Xa.reduce((s,e)=>s+e.area,0)*10)/10,_y=!1,bf=[{id:"K1",label:"Kolon K1 (Salon Sol-Üst)",x:nt(Pr+.18),z:nt(Pn+.18),w:.36,d:.36,verified:!1},{id:"K2",label:"Kolon K2 (Salon-Antre)",x:sn,z:Pn,w:.38,d:.38,verified:!1},{id:"K3",label:"Kolon K3 (Salon-Koridor)",x:bt,z:Pn,w:.38,d:.38,verified:!1},{id:"K4",label:"Kolon K4 (Çocuk Sol-Alt, 60×40 cm)",x:nt(bt+.2),z:nt(Yn-.3),w:.4,d:.6,verified:!0},{id:"K5",label:"Kolon K5 (Koridor-Ebeveyn)",x:bt,z:bn,w:.36,d:.36,verified:!1},{id:"K6",label:"Kolon K6 (Koridor-Genç Odası)",x:qt,z:bn,w:.36,d:.36,verified:!1},{id:"K7",label:"Kolon K7 (Koridor-Mutfak)",x:qt,z:si,w:.38,d:.38,verified:!1},{id:"K8",label:"Kolon K8 (Salon-Koridor-Çocuk Odası)",x:bt,z:hn,w:.36,d:.36,verified:!1},{id:"K9",label:"Kolon K9 (Ebeveyn Sağ-Üst)",x:nt(js-.18),z:nt(Kn+.18),w:.36,d:.36,verified:!1},{id:"K10",label:"Kolon K10 (Mutfak Sağ Köşe)",x:nt(ar-.18),z:si,w:.36,d:.36,verified:!1},{id:"K11",label:"Ebeveyn Baca Kolonu (28.5×60 cm)",x:nt(bt+.145),z:nt(Kn+.3),w:.285,d:.6,verified:!0},{id:"K12",label:"Ebeveyn–Genç Odası Kolon Çıkıntısı (20 cm)",x:nt(qt+2.19),z:bn,w:.2,d:.26,verified:!0}],wt=(s,e,t,r,a,l,u)=>({id:s,label:e,x1:nt(t),z1:nt(r),x2:nt(a),z2:nt(l),openings:[],...u}),Gi={thickness:.22,structural:!0,lockReason:"cephe"},Rs={thickness:.2,structural:!0,lockReason:"cephe"},vy=[wt("ext_top_banyo1","Ebeveyn Banyosu Üst Dış Duvar",sn,Kn,bt,Kn,{...Gi,rooms:["banyo1"]}),wt("ext_top_ebeveyn","Ebeveyn Yatak Odası Üst Dış Cephe",bt,Kn,js,Kn,{...Gi,rooms:["ebeveyn"]}),wt("ext_right_ebeveyn","Ebeveyn Odası Sağ Dış Cephe",js,Kn,js,bn,{...Gi,rooms:["ebeveyn"],openings:[{type:"french_window",pos:1.34,width:1.53,sill:.08,height:2.22,label:"Ebeveyn Fransız Pencere"}]}),wt("ext_step_ebeveyn_genc","Cephe Farkı (Ebeveyn ↔ Genç Odası)",Os,bn,js,bn,{...Rs,rooms:["ebeveyn"]}),wt("ext_right_genc","Genç Odası Sağ Dış Cephe",Os,bn,Os,Ai,{...Gi,rooms:["oda_genc"],openings:[{type:"french_window",pos:.68,width:1.53,sill:.08,height:2.22,label:"Genç Odası Fransız Pencere"}]}),wt("ext_step_genc_calisma","Cephe Geri Çekilmesi (Genç Odası ↔ Çalışma)",Tr,Ai,Os,Ai,{...Rs,rooms:["oda_genc"]}),wt("ext_right_calisma","Çalışma Odası Sağ Dış Cephe (Fransız Balkon)",Tr,Ai,Tr,si,{...Gi,rooms:["calisma"],openings:[{type:"french_window",pos:.68,width:1.565,sill:.08,height:2.22,label:"Çalışma Odası Fransız Pencere"}]}),wt("ext_step_calisma_mutfak","Cephe Çıkması (Çalışma ↔ Mutfak)",Tr,si,ar,si,{...Rs,rooms:["mutfak"]}),wt("ext_right_mutfak","Mutfak Sağ Dış Cephe",ar,si,ar,hn,{...Gi,rooms:["mutfak"],openings:[{type:"french_window",pos:.72,width:1.54,sill:.08,height:2.22,label:"Mutfak Fransız Pencere"}]}),wt("ext_mutfak_balkon","Mutfak ↔ Arka Balkon Cephesi",Ar,hn,ar,hn,{...Rs,rooms:["mutfak"],openings:[{type:"balcony_door",pos:nt(ar-Ar-.8-.23),width:.8,sill:.05,height:2.2,label:"Mutfak Balkon Kapısı"}]}),wt("ext_cocuk_balkon","Çocuk Odası ↔ Arka Balkon Duvarı",Ar,hn,Ar,Yn,{...Rs,rooms:["oda_cocuk"]}),wt("ext_bot_cocuk","Çocuk Odası Alt Dış Cephe",bt,Yn,Ar,Yn,{...Gi,rooms:["oda_cocuk"],openings:[{type:"french_window",pos:1.3,width:1.54,sill:.08,height:2.22,label:"Çocuk Odası Fransız Pencere"}]}),wt("ext_bot_salon","Salon Alt Dış Cephe (3.15 m 3 Parçalı Fransız Cam)",Gs,Yn,bt,Yn,{...Gi,rooms:["salon"],openings:[{type:"french_window",panes:"triple",pos:.98,width:3.15,sill:.14,height:2.12,label:"Salon Alt Fransız Pencere (3 Parçalı)"}]}),wt("ext_salon_balkon_right","Salon ↔ Salon Balkonu Kapı Cephesi",Gs,za,Gs,Yn,{...Rs,rooms:["salon"],openings:[{type:"balcony_door",pos:1.04,width:.8,sill:.05,height:2.2,label:"Salon Balkon Kapısı"}]}),wt("ext_salon_balkon_top","Salon ↔ Salon Balkonu Üst Duvar",Pr,za,Gs,za,{...Rs,rooms:["salon"]}),wt("ext_left_salon","Salon Sol Dış Cephe (3.10 m 3 Parçalı Fransız Cam)",Pr,Pn,Pr,za,{...Gi,rooms:["salon"],openings:[{type:"french_window",panes:"triple",pos:.45,width:3.1,sill:.14,height:2.12,label:"Salon Sol Fransız Pencere (3 Parçalı)"}]}),wt("ext_top_salon_left","Salon Sol-Üst Dış Duvar",Pr,Pn,sn,Pn,{...Gi,rooms:["salon"]}),wt("ext_antre_giris","Daire Giriş Duvarı (Çelik Kapı)",sn,or,sn,Pn,{...Gi,rooms:["antre"],openings:[{type:"steel_door",id:"door_giris",pos:.45,width:1,height:2.15,label:"Çelik Giriş Kapısı",hinge:"start",into:"-z"}]}),wt("ext_left_wet_banyo1","Ebeveyn Banyosu Sol Şaft Duvarı",sn,Kn,sn,Cr,{thickness:.2,structural:!0,lockReason:"tesisat",rooms:["banyo1"]}),wt("ext_left_wet_banyo2","Ana Banyo Sol Şaft Duvarı",sn,Cr,sn,Rr,{thickness:.2,structural:!0,lockReason:"tesisat",rooms:["banyo2"]}),wt("ext_left_wet_wc","Alaturka WC Sol Şaft Duvarı",sn,Rr,sn,or,{thickness:.2,structural:!0,lockReason:"tesisat",rooms:["wc"]}),wt("w_mutfak_cocuk","Mutfak ↔ Çocuk Odası Duvarı",qt,hn,Ar,hn,{thickness:.14,breakable:!0,rooms:["mutfak","oda_cocuk"],combinedLabel:"Dev Mutfak + Yemek / Yaşam Alanı (en temiz kırım adayı)",permit:"esasli",permitNote:"Mutfak (ıslak hacim) yatak odasına genişliyor; esaslı tadilat sayılabilir."}),wt("w_salon_koridor","Salon ↔ Alt Koridor Duvarı",bt,Pn,bt,hn,{thickness:.14,breakable:!0,rooms:["salon","koridor_alt"],combinedLabel:"Ferah Açık Salon + Alt Koridor"}),wt("w_salon_cocuk","Salon ↔ Çocuk Odası Ortak Duvarı",bt,hn,bt,Yn,{thickness:.14,breakable:!0,rooms:["salon","oda_cocuk"],combinedLabel:"Genişletilmiş Salon + Çocuk Odası"}),wt("w_salon_antre","Salon ↔ Antre Duvarı (1.10 m Kapılı)",sn,Pn,bt,Pn,{thickness:.14,breakable:!0,rooms:["salon","antre"],combinedLabel:"Açık Antre + Salon",openings:[{type:"door",id:"door_salon",pos:1.25,width:1.1,height:2.12,label:"Salon Kapısı (1.10 m)",hinge:"start",into:"+z"}]}),wt("w_mutfak_koridor","Mutfak ↔ Alt Koridor Duvarı",qt,si,qt,hn,{thickness:.14,breakable:!0,rooms:["mutfak","koridor_alt"],combinedLabel:"Açık Mutfak + Koridor",openings:[{type:"door",id:"door_mutfak",pos:1,width:1.04,height:2.1,label:"Mutfak Kapısı (1.04 m)",hinge:"start",into:"-z"}]}),wt("w_calisma_genc","Çalışma ↔ Genç Odası Duvarı",qt,Ai,Tr,Ai,{thickness:.14,breakable:!0,rooms:["calisma","oda_genc"],combinedLabel:"Birleşik Çalışma & Genç Süiti"}),wt("w_calisma_koridor","Çalışma Odası ↔ Antre/Koridor Duvarı",qt,Ai,qt,si,{thickness:.14,breakable:!0,rooms:["calisma","antre"],combinedLabel:"Açık Oturma / Ofis Köşesi",openings:[{type:"door",id:"door_calisma",pos:.15,width:1.04,height:2.1,label:"Çalışma Odası Kapısı (1.04 m)",hinge:"start",into:"-z"}]}),wt("w_banyo2_wc","Ana Banyo ↔ Alaturka WC Duvarı",sn,Rr,bt,Rr,{thickness:.14,breakable:!0,rooms:["banyo2","wc"],combinedLabel:"Geniş Spa Banyo + Çamaşır",permit:"esasli",permitNote:"Islak hacim sayısı 3’ten 2’ye iniyor; esaslı tadilat / ruhsat gerekebilir."}),wt("w_ebeveyn_banyo1","Ebeveyn ↔ Ebeveyn Banyosu Duvarı",bt,Kn,bt,Cr,{thickness:.14,breakable:!0,rooms:["ebeveyn","banyo1"],combinedLabel:"Açık Süit Konsept",permit:"esasli",permitNote:"Banyo (ıslak hacim) yatak odasına açılıyor; esaslı tadilat sayılabilir.",openings:[{type:"door",id:"door_banyo1",pos:1.85,width:.94,height:2.1,label:"Ebeveyn Banyosu Kapısı (0.94 m)",hinge:"end",into:"+z"}]}),wt("w_mutfak_calisma","Mutfak (Tezgah) ↔ Çalışma Odası Duvarı",qt,si,Tr,si,{thickness:.16,structural:!0,lockReason:"tesisat",rooms:["mutfak","calisma"],note:"Mutfağın ana tezgahı (su/doğalgaz/davlumbaz) bu duvardadır — tesisat kilitlidir."}),wt("w_cocuk_koridor","Çocuk Odası ↔ Alt Koridor Sonu (Kapılı)",bt,hn,qt,hn,{thickness:.14,breakable:!1,rooms:["oda_cocuk","koridor_alt"],openings:[{type:"door",id:"door_cocuk",pos:.02,width:1.04,height:2.1,label:"Çocuk Odası Kapısı (1.04 m)",hinge:"start",into:"+z"}]}),wt("w_ebeveyn_koridor","Ebeveyn Odası ↔ Üst Koridor Duvarı",bt,bn,qt,bn,{thickness:.14,breakable:!1,rooms:["ebeveyn","koridor_ust"],openings:[{type:"door",id:"door_ebeveyn",pos:.06,width:1.04,height:2.1,label:"Ebeveyn Yatak Odası Kapısı (1.04 m)",hinge:"start",into:"-z"}]}),wt("w_ebeveyn_genc","Ebeveyn ↔ Genç Odası Duvarı",qt,bn,Os,bn,{thickness:.14,breakable:!1,rooms:["ebeveyn","oda_genc"]}),wt("w_genc_koridor","Genç Odası ↔ Üst Koridor Duvarı",qt,bn,qt,Ai,{thickness:.14,breakable:!1,rooms:["oda_genc","koridor_ust"],openings:[{type:"door",id:"door_genc",pos:nt(vt.gencD-1.04-.06),width:1.04,height:2.1,label:"Genç Odası Kapısı (1.04 m)",hinge:"end",into:"-z"}]}),wt("w_banyo1_banyo2","Ebeveyn Banyosu ↔ Ana Banyo Duvarı",sn,Cr,bt,Cr,{thickness:.16,structural:!0,lockReason:"tesisat",rooms:["banyo1","banyo2"],note:"Islak hacim tesisat duvarı"}),wt("w_banyo2_ebeveyn","Ana Banyo ↔ Ebeveyn Odası Duvarı",bt,Cr,bt,bn,{thickness:.14,breakable:!1,rooms:["banyo2","ebeveyn"]}),wt("w_banyo2_koridor","Ana Banyo ↔ Üst Koridor Duvarı",bt,bn,bt,Rr,{thickness:.14,breakable:!1,rooms:["banyo2","koridor_ust"],openings:[{type:"door",id:"door_banyo2",pos:.95,width:.94,height:2.1,label:"Ana Banyo Kapısı (0.94 m)",hinge:"end",into:"+z"}]}),wt("w_wc_koridor","Alaturka WC ↔ Üst Koridor Duvarı",bt,Rr,bt,or,{thickness:.14,breakable:!1,rooms:["wc","koridor_ust"],openings:[{type:"door",id:"door_wc",pos:.36,width:.94,height:2.1,label:"Alaturka WC Kapısı (0.94 m)",hinge:"start",into:"+z"}]}),wt("w_wc_antre","Alaturka WC ↔ Antre (Vestiyer) Duvarı",sn,or,bt,or,{thickness:.14,breakable:!1,rooms:["wc","antre"]})];function Ch(s){return Math.round(s.rooms.reduce((e,t)=>e+Zo(t),0)*10)/10}const Ri=vy.map(s=>({...s,length:nt(Math.hypot(s.x2-s.x1,s.z2-s.z1)),combinedArea:s.breakable?`${Ch(s).toFixed(1)} m²${s.combinedLabel?` (${s.combinedLabel})`:""}`:void 0})),xy={cephe:"Dış cephe duvarı — binanın ortak yeridir, kırılamaz.",tesisat:"Tesisat (su / gider / doğalgaz) duvarı — kilitli.",varsayim:"Taşıyıcı olduğu varsayılıyor (statik teyit yok) — kilitli."},Rh=[{id:"tavan",label:"Tavan yüksekliği",kroki:"2.55 m (yerinde)",model:vt.tavanH,status:"uyumlu"},{id:"ebeveyn",label:"Ebeveyn Odası",kroki:"5.78 × 3.51",model:`${vt.ebeveynW.toFixed(2)} × ${vt.ebeveynD.toFixed(2)}`,status:"uyumlu"},{id:"genc",label:"Genç Odası",kroki:"4.47 × 3.00",model:`${vt.gencW.toFixed(2)} × ${vt.gencD.toFixed(2)}`,status:"uyumlu"},{id:"calisma",label:"Çalışma + Fr. Balkon",kroki:"3.90 × 2.80 (+0.83)",model:`${vt.calismaW.toFixed(2)} × ${vt.calismaD.toFixed(2)} (+${vt.calismaBalkonW.toFixed(2)})`,status:"uyumlu"},{id:"mutfak",label:"Mutfak (tezgah dahil)",kroki:"4.44 × 3.33 (önü 2.68)",model:`${vt.mutfakW.toFixed(2)} × ${vt.mutfakD.toFixed(2)}`,status:"uyumlu"},{id:"cocuk",label:"Çocuk Odası",kroki:"4.10 × 2.90",model:`${vt.cocukW.toFixed(2)} × ${vt.cocukD.toFixed(2)}`,status:"uyumlu"},{id:"salon",label:"Salon (L-Plan)",kroki:"6.60 × 6.20",model:`${bt.toFixed(2)} × ${vt.salonD.toFixed(2)}`,status:"uyumlu"},{id:"salon_balkon",label:"Salon Balkonu",kroki:"1.72 × 2.11",model:`${vt.salonSolX.toFixed(2)} × ${vt.salonBalkonD.toFixed(2)}`,status:"uyumlu"},{id:"mutfak_balkon",label:"Mutfak Balkonu",kroki:"1.45 × 2.90",model:`${nt(ar-Ar).toFixed(2)} × ${vt.cocukD.toFixed(2)}`,status:"uyumlu"},{id:"koridor",label:"Koridor (En / Alt boy)",kroki:"1.16 / 3.44",model:`${vt.koridorW.toFixed(2)} / ${nt(hn-Pn).toFixed(2)}`,status:"uyumlu"},{id:"islak",label:"Eb. Banyo / Ana Banyo / WC",kroki:"2.40 × 2.80 / 2.70 / 1.20 (kor. 1.86)",model:`${vt.islakW} × ${vt.banyo1D} / ${vt.banyo2D} / ${nt(or-Rr)}`,status:"uyumlu",note:"WC iç eni 1.20 m; koridor tarafı kapı duvarı (36+94+56=186 cm) tesisat şaft payıyla 1.94 m modellenmiştir."},{id:"toplam",label:"Toplam net alan",kroki:"165 m² (tapu, brüt)",model:$g,status:"uyumlu",note:"19.12.2026 yerinde inşaatçı metresi ölçümleriyle güncellendi."}],Yo=[{id:"full",label:"Tam Duvar (Mevcut)",desc:"Orijinal kapalı duvar"},{id:"half",label:"Yarım Duvar / Ada Bar",desc:"1.05 m yüksekliğinde tezgahlı yarım duvar"},{id:"arch",label:"Geniş Geçit / Kemer",desc:"Geniş açık kemer geçişi"},{id:"removed",label:"Tamamen Kır",desc:"Duvarı tamamen kaldırıp alanları birleştir"}],Tf=[{id:"current_bluegrey",name:"Mevcut Mavi-Gri",color:"#7f939c"},{id:"current_grey",name:"Mevcut Nötr Gri (Çocuk Odası)",color:"#979b9e"},{id:"kum_beji",name:"Kum Beji / Kırık Beyaz",color:"#ebe4d8"},{id:"iskandinav",name:"İskandinav Beyazı",color:"#f4f4f0"},{id:"sicak_grej",name:"Sıcak Grej (Jotun Tarzı)",color:"#cfc8be"},{id:"adacayi",name:"Adaçayı Yeşili",color:"#a8b7a5"},{id:"buz_mavi",name:"Ferah Buz Mavi",color:"#c4d5de"},{id:"terracotta",name:"Sıcak Toprak / Kiremit",color:"#c48b74"},{id:"antrasit",name:"Antrasit Vurgu",color:"#454c54"}],iu=[{id:"walnut_parquet",name:"Mevcut Ceviz Laminat",color:"#7a5233"},{id:"light_oak",name:"Açık Doğal Meşe Parke",color:"#c8a679"},{id:"herringbone",name:"Balıksırtı Sıcak Meşe",color:"#b48754"},{id:"cream_tile",name:"Mevcut Krem Parlak Seramik",color:"#dfd6c5"},{id:"marble_tile",name:"Beyaz Mermer Seramik",color:"#e8eaed"},{id:"concrete_tile",name:"Modern Beton Gri Seramik",color:"#8f9499"}],ru=[{id:"flat",name:"Düz Modern (Mevcut)"},{id:"panel3",name:"3 Çıtalı Amerikan Panel"},{id:"glass",name:"Camlı Modern Kapı"},{id:"classic",name:"Klasik Çerçeveli Lake"}],qg=[{id:"white",name:"Mat Beyaz (Mevcut)",color:"#f0f0ee"},{id:"warm_white",name:"Lake Kırık Beyaz",color:"#ede7dc"},{id:"anthracite",name:"Antrasit Gri",color:"#3b4046"},{id:"oak",name:"Doğal Meşe",color:"#b58d5e"},{id:"walnut",name:"Koyu Ceviz",color:"#5c3c24"},{id:"sage",name:"Adaçayı Lake",color:"#8e9e8b"}],Zg=[{id:"black",name:"Mat Siyah (Mevcut)",color:"#1c1d20"},{id:"chrome",name:"Satine Krom",color:"#c5ccd4"},{id:"gold",name:"Fırçalanmış Pirinç / Altın",color:"#c9a24b"}],Qo=[{id:"current",name:"Mevcut Tasarım",desc:"Beyaz şeritli duvar, mermer zemin, mevcut dolaplar",wallTile:"#f4f5f7",accentStrip:"#2b2d30",floorTile:"marble_tile",vanityColor:"#b7844d",cabinetColor:"#f3f4f6",frameColor:"#b8bec4",fixtureMetal:"#d0d5db"},{id:"black_loft",name:"Modern Siyah Loft",desc:"Beton gri karo, mat siyah duş profili, koyu ceviz dolap",wallTile:"#5a6068",accentStrip:"#17191c",floorTile:"concrete_tile",vanityColor:"#4a3322",cabinetColor:"#2c3036",frameColor:"#16181a",fixtureMetal:"#1c1e21"},{id:"travertine_spa",name:"Sıcak Traverten Spa",desc:"Bej traverten seramik, altın profil & armatür, açık meşe",wallTile:"#ded3c1",accentStrip:"#b9975b",floorTile:"cream_tile",vanityColor:"#c9a678",cabinetColor:"#e8dfd1",frameColor:"#c49d4a",fixtureMetal:"#cca349"},{id:"calacatta_minimal",name:"Minimal Calacatta Mermer",desc:"Tam parlak beyaz mermer, ince krom detaylar",wallTile:"#fafbfc",accentStrip:"#d1d5db",floorTile:"marble_tile",vanityColor:"#f5f6f7",cabinetColor:"#ffffff",frameColor:"#d4d8dd",fixtureMetal:"#d6dce2"}],Af=[{id:"alaturka",name:"Mevcut Alaturka WC",desc:"Yer taşı + ayaklı lavabo"},{id:"alafranga",name:"Modern Asma Klozet + Hilton",desc:"Gömme asma klozet + şık dolaplı lavabo + ayna"},{id:"laundry",name:"Çamaşır & Depo Odası",desc:"Üst üste çamaşır/kurutma kulesi + depolama rafları"}],w0=[{id:"current",name:"Mevcut Ev (Gerçek Plan)",desc:"Kroki & 52 fotoğraftaki orijinal hali",wallModes:{},globalWallColor:null,globalFloor:null,doorColor:"#f0f0ee",doorStyle:"flat",handleColor:"#1c1d20",bathTheme:"current",wcMode:"alaturka",kidsStickers:!0,chandeliers:!1},{id:"bright_open_living",name:"Ferah Kum Beji + Açık Salon & Modern WC",desc:"Salon-Koridor geniş kemer, kum beji boya, açık meşe parke, traverten banyo, modern WC",wallModes:{w_salon_koridor:"arch",w_mutfak_koridor:"arch"},globalWallColor:"#ebe4d8",globalFloor:"light_oak",doorColor:"#ede7dc",doorStyle:"panel3",handleColor:"#c9a24b",bathTheme:"travertine_spa",wcMode:"alafranga",kidsStickers:!1,chandeliers:!0},{id:"mega_kitchen_spa",name:"Dev Mutfak + Spa Banyo + Loft",desc:"Mutfak ↔ Çocuk Odası yarım bar, Ana Banyo+WC birleşik, siyah loft & antrasit kapılar",wallModes:{w_mutfak_cocuk:"half",w_banyo2_wc:"removed",w_salon_antre:"arch"},globalWallColor:"#f4f4f0",globalFloor:"herringbone",doorColor:"#3b4046",doorStyle:"glass",handleColor:"#1c1d20",bathTheme:"black_loft",wcMode:"alafranga",kidsStickers:!1,chandeliers:!0}],Ws=[{id:"wardrobe",name:"Gardırop / Elbise Dolabı",w:2,d:.6,h:2.25,elevation:0,color:"#f3f4f6",hasMirror:!1},{id:"vestiyer",name:"Aynalı Sürgülü Vestiyer",w:1.85,d:.52,h:2.35,elevation:0,color:"#2b2522",hasMirror:!0},{id:"tall_cabinet",name:"2 Kapaklı Boy Dolap",w:.95,d:.45,h:2.1,elevation:0,color:"#f3f4f6",hasMirror:!1},{id:"laundry_tower",name:"Çamaşır & Kurutma Kulesi",w:.78,d:.68,h:2.15,elevation:0,color:"#f3f4f6",isLaundry:!0},{id:"base_counter",name:"Tezgahlı Alt / Ada Dolap",w:1.4,d:.62,h:.9,elevation:0,color:"#333940",hasCounter:!0},{id:"wall_upper",name:"Duvar Üst (Asma) Dolap",w:1.2,d:.35,h:.75,elevation:1.5,color:"#f5f6f7"},{id:"bookcase",name:"Kitaplık / Çalışma Dolabı",w:1.2,d:.36,h:2,elevation:0,color:"#b58d5e"},{id:"low_console",name:"Ayakkabılık / Konsol",w:1.2,d:.4,h:.95,elevation:0,color:"#ede7dc"}],yy=[{id:"white",name:"Mat Beyaz",color:"#f3f4f6"},{id:"cream",name:"Parlak Krem",color:"#f2ece0"},{id:"anthracite",name:"Antrasit",color:"#333940"},{id:"oak",name:"Doğal Meşe",color:"#b58d5e"},{id:"walnut",name:"Koyu Ceviz",color:"#5c3c24"},{id:"dark_brown",name:"Koyu Kahve",color:"#2b2522"}],Qg=[{id:"cab_antre_vestiyer",type:"vestiyer",label:"Antre Aynalı Vestiyer (205×40)",x:nt(sn+1.05),z:nt(or+.22),w:2.05,d:.4,h:2.35,elevation:0,rot:0,color:"#2b2522",hasMirror:!0},{id:"cab_antre_beyaz",type:"tall_cabinet",label:"Antre Beyaz Dolap",x:nt(sn+.55),z:nt(Pn-.26),w:.95,d:.42,h:2.05,elevation:0,rot:180,color:"#f3f4f6"},{id:"cab_mutfak_boy",type:"tall_cabinet",label:"Mutfak Beyaz Boy Dolap",x:nt(qt+.48),z:nt(hn-.32),w:.8,d:.55,h:2.2,elevation:0,rot:180,color:"#f5f6f7"},{id:"cab_mutfak_ust",type:"wall_upper",label:"Mutfak Karşı Üst Dolap",x:nt(qt+1.38),z:nt(hn-.22),w:.95,d:.34,h:.75,elevation:1.5,rot:180,color:"#f5f6f7"},{id:"cab_banyo1_camasir",type:"laundry_tower",label:"Çamaşır & Kurutma Dolabı",x:nt(bt-.72),z:nt(Kn+.4),w:.78,d:.68,h:2.15,elevation:0,rot:0,color:"#f3f4f6",isLaundry:!0}];/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Cf="170",Ga={ROTATE:0,DOLLY:1,PAN:2},Ba={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},Sy=0,E0=1,My=2,Jg=1,e_=2,br=3,ms=0,ai=1,Ki=2,hs=0,ja=1,b0=2,T0=3,A0=4,wy=5,zs=100,Ey=101,by=102,Ty=103,Ay=104,Cy=200,Ry=201,Py=202,ky=203,Ph=204,kh=205,Dy=206,Ly=207,Ny=208,Iy=209,Uy=210,Fy=211,Oy=212,zy=213,By=214,Dh=0,Lh=1,Nh=2,Ka=3,Ih=4,Uh=5,Fh=6,Oh=7,t_=0,Hy=1,Gy=2,fs=0,jy=1,Vy=2,Wy=3,n_=4,Xy=5,Ky=6,Yy=7,i_=300,Ya=301,$a=302,zh=303,Bh=304,su=306,qa=1e3,ds=1001,Hh=1002,$i=1003,$y=1004,rc=1005,cr=1006,Kd=1007,Vs=1008,Ir=1009,r_=1010,s_=1011,Jo=1012,Rf=1013,Ks=1014,kr=1015,el=1016,Pf=1017,kf=1018,Za=1020,a_=35902,o_=1021,l_=1022,Yi=1023,c_=1024,u_=1025,Va=1026,Qa=1027,d_=1028,Df=1029,h_=1030,Lf=1031,Nf=1033,Fc=33776,Oc=33777,zc=33778,Bc=33779,Gh=35840,jh=35841,Vh=35842,Wh=35843,Xh=36196,Kh=37492,Yh=37496,$h=37808,qh=37809,Zh=37810,Qh=37811,Jh=37812,ef=37813,tf=37814,nf=37815,rf=37816,sf=37817,af=37818,of=37819,lf=37820,cf=37821,Hc=36492,uf=36494,df=36495,f_=36283,hf=36284,ff=36285,pf=36286,qy=3200,Zy=3201,p_=0,Qy=1,us="",$n="srgb",eo="srgb-linear",au="linear",Vt="srgb",ya=7680,C0=519,Jy=512,eS=513,tS=514,m_=515,nS=516,iS=517,rS=518,sS=519,mf=35044,R0="300 es",Dr=2e3,Wc=2001;class qs{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const r=this._listeners;r[e]===void 0&&(r[e]=[]),r[e].indexOf(t)===-1&&r[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const r=this._listeners;return r[e]!==void 0&&r[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const a=this._listeners[e];if(a!==void 0){const l=a.indexOf(t);l!==-1&&a.splice(l,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const r=this._listeners[e.type];if(r!==void 0){e.target=this;const a=r.slice(0);for(let l=0,u=a.length;l<u;l++)a[l].call(this,e);e.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],$o=Math.PI/180,gf=180/Math.PI;function ps(){const s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,r=Math.random()*4294967295|0;return(On[s&255]+On[s>>8&255]+On[s>>16&255]+On[s>>24&255]+"-"+On[e&255]+On[e>>8&255]+"-"+On[e>>16&15|64]+On[e>>24&255]+"-"+On[t&63|128]+On[t>>8&255]+"-"+On[t>>16&255]+On[t>>24&255]+On[r&255]+On[r>>8&255]+On[r>>16&255]+On[r>>24&255]).toLowerCase()}function Hn(s,e,t){return Math.max(e,Math.min(t,s))}function aS(s,e){return(s%e+e)%e}function Yd(s,e,t){return(1-t)*s+t*e}function lr(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Wt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const oS={DEG2RAD:$o};class ot{constructor(e=0,t=0){ot.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,r=this.y,a=e.elements;return this.x=a[0]*t+a[3]*r+a[6],this.y=a[1]*t+a[4]*r+a[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Hn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y;return t*t+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const r=Math.cos(t),a=Math.sin(t),l=this.x-e.x,u=this.y-e.y;return this.x=l*r-u*a+e.x,this.y=l*a+u*r+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class xt{constructor(e,t,r,a,l,u,d,h,f){xt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,h,f)}set(e,t,r,a,l,u,d,h,f){const g=this.elements;return g[0]=e,g[1]=a,g[2]=d,g[3]=t,g[4]=l,g[5]=h,g[6]=r,g[7]=u,g[8]=f,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],this}extractBasis(e,t,r){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),r.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[3],h=r[6],f=r[1],g=r[4],v=r[7],m=r[2],x=r[5],w=r[8],E=a[0],M=a[3],S=a[6],L=a[1],N=a[4],R=a[7],O=a[2],z=a[5],P=a[8];return l[0]=u*E+d*L+h*O,l[3]=u*M+d*N+h*z,l[6]=u*S+d*R+h*P,l[1]=f*E+g*L+v*O,l[4]=f*M+g*N+v*z,l[7]=f*S+g*R+v*P,l[2]=m*E+x*L+w*O,l[5]=m*M+x*N+w*z,l[8]=m*S+x*R+w*P,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],h=e[6],f=e[7],g=e[8];return t*u*g-t*d*f-r*l*g+r*d*h+a*l*f-a*u*h}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],h=e[6],f=e[7],g=e[8],v=g*u-d*f,m=d*h-g*l,x=f*l-u*h,w=t*v+r*m+a*x;if(w===0)return this.set(0,0,0,0,0,0,0,0,0);const E=1/w;return e[0]=v*E,e[1]=(a*f-g*r)*E,e[2]=(d*r-a*u)*E,e[3]=m*E,e[4]=(g*t-a*h)*E,e[5]=(a*l-d*t)*E,e[6]=x*E,e[7]=(r*h-f*t)*E,e[8]=(u*t-r*l)*E,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,r,a,l,u,d){const h=Math.cos(l),f=Math.sin(l);return this.set(r*h,r*f,-r*(h*u+f*d)+u+e,-a*f,a*h,-a*(-f*u+h*d)+d+t,0,0,1),this}scale(e,t){return this.premultiply($d.makeScale(e,t)),this}rotate(e){return this.premultiply($d.makeRotation(-e)),this}translate(e,t){return this.premultiply($d.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,r,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<9;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<9;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const $d=new xt;function g_(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Xc(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function lS(){const s=Xc("canvas");return s.style.display="block",s}const P0={};function Vo(s){s in P0||(P0[s]=!0,console.warn(s))}function cS(s,e,t){return new Promise(function(r,a){function l(){switch(s.clientWaitSync(e,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:a();break;case s.TIMEOUT_EXPIRED:setTimeout(l,t);break;default:r()}}setTimeout(l,t)})}function uS(s){const e=s.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function dS(s){const e=s.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const It={enabled:!0,workingColorSpace:eo,spaces:{},convert:function(s,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===Vt&&(s.r=Lr(s.r),s.g=Lr(s.g),s.b=Lr(s.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(s.applyMatrix3(this.spaces[e].toXYZ),s.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===Vt&&(s.r=Wa(s.r),s.g=Wa(s.g),s.b=Wa(s.b))),s},fromWorkingColorSpace:function(s,e){return this.convert(s,this.workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===us?au:this.spaces[s].transfer},getLuminanceCoefficients:function(s,e=this.workingColorSpace){return s.fromArray(this.spaces[e].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,e,t){return s.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Lr(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Wa(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}const k0=[.64,.33,.3,.6,.15,.06],D0=[.2126,.7152,.0722],L0=[.3127,.329],N0=new xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),I0=new xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);It.define({[eo]:{primaries:k0,whitePoint:L0,transfer:au,toXYZ:N0,fromXYZ:I0,luminanceCoefficients:D0,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:k0,whitePoint:L0,transfer:Vt,toXYZ:N0,fromXYZ:I0,luminanceCoefficients:D0,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}});let Sa;class hS{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Sa===void 0&&(Sa=Xc("canvas")),Sa.width=e.width,Sa.height=e.height;const r=Sa.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),t=Sa}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Xc("canvas");t.width=e.width,t.height=e.height;const r=t.getContext("2d");r.drawImage(e,0,0,e.width,e.height);const a=r.getImageData(0,0,e.width,e.height),l=a.data;for(let u=0;u<l.length;u++)l[u]=Lr(l[u]/255)*255;return r.putImageData(a,0,0),t}else if(e.data){const t=e.data.slice(0);for(let r=0;r<t.length;r++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[r]=Math.floor(Lr(t[r]/255)*255):t[r]=Lr(t[r]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let fS=0;class __{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:fS++}),this.uuid=ps(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const r={uuid:this.uuid,url:""},a=this.data;if(a!==null){let l;if(Array.isArray(a)){l=[];for(let u=0,d=a.length;u<d;u++)a[u].isDataTexture?l.push(qd(a[u].image)):l.push(qd(a[u]))}else l=qd(a);r.url=l}return t||(e.images[this.uuid]=r),r}}function qd(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?hS.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let pS=0;class qn extends qs{constructor(e=qn.DEFAULT_IMAGE,t=qn.DEFAULT_MAPPING,r=ds,a=ds,l=cr,u=Vs,d=Yi,h=Ir,f=qn.DEFAULT_ANISOTROPY,g=us){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pS++}),this.uuid=ps(),this.name="",this.source=new __(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=r,this.wrapT=a,this.magFilter=l,this.minFilter=u,this.anisotropy=f,this.format=d,this.internalFormat=null,this.type=h,this.offset=new ot(0,0),this.repeat=new ot(1,1),this.center=new ot(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const r={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(r.userData=this.userData),t||(e.textures[this.uuid]=r),r}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==i_)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case qa:e.x=e.x-Math.floor(e.x);break;case ds:e.x=e.x<0?0:1;break;case Hh:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case qa:e.y=e.y-Math.floor(e.y);break;case ds:e.y=e.y<0?0:1;break;case Hh:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}qn.DEFAULT_IMAGE=null;qn.DEFAULT_MAPPING=i_;qn.DEFAULT_ANISOTROPY=1;class an{constructor(e=0,t=0,r=0,a=1){an.prototype.isVector4=!0,this.x=e,this.y=t,this.z=r,this.w=a}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,r,a){return this.x=e,this.y=t,this.z=r,this.w=a,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=this.w,u=e.elements;return this.x=u[0]*t+u[4]*r+u[8]*a+u[12]*l,this.y=u[1]*t+u[5]*r+u[9]*a+u[13]*l,this.z=u[2]*t+u[6]*r+u[10]*a+u[14]*l,this.w=u[3]*t+u[7]*r+u[11]*a+u[15]*l,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,r,a,l;const h=e.elements,f=h[0],g=h[4],v=h[8],m=h[1],x=h[5],w=h[9],E=h[2],M=h[6],S=h[10];if(Math.abs(g-m)<.01&&Math.abs(v-E)<.01&&Math.abs(w-M)<.01){if(Math.abs(g+m)<.1&&Math.abs(v+E)<.1&&Math.abs(w+M)<.1&&Math.abs(f+x+S-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const N=(f+1)/2,R=(x+1)/2,O=(S+1)/2,z=(g+m)/4,P=(v+E)/4,U=(w+M)/4;return N>R&&N>O?N<.01?(r=0,a=.707106781,l=.707106781):(r=Math.sqrt(N),a=z/r,l=P/r):R>O?R<.01?(r=.707106781,a=0,l=.707106781):(a=Math.sqrt(R),r=z/a,l=U/a):O<.01?(r=.707106781,a=.707106781,l=0):(l=Math.sqrt(O),r=P/l,a=U/l),this.set(r,a,l,t),this}let L=Math.sqrt((M-w)*(M-w)+(v-E)*(v-E)+(m-g)*(m-g));return Math.abs(L)<.001&&(L=1),this.x=(M-w)/L,this.y=(v-E)/L,this.z=(m-g)/L,this.w=Math.acos((f+x+S-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this.w=e.w+(t.w-e.w)*r,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class mS extends qs{constructor(e=1,t=1,r={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new an(0,0,e,t),this.scissorTest=!1,this.viewport=new an(0,0,e,t);const a={width:e,height:t,depth:1};r=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:cr,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},r);const l=new qn(a,r.mapping,r.wrapS,r.wrapT,r.magFilter,r.minFilter,r.format,r.type,r.anisotropy,r.colorSpace);l.flipY=!1,l.generateMipmaps=r.generateMipmaps,l.internalFormat=r.internalFormat,this.textures=[];const u=r.count;for(let d=0;d<u;d++)this.textures[d]=l.clone(),this.textures[d].isRenderTargetTexture=!0;this.depthBuffer=r.depthBuffer,this.stencilBuffer=r.stencilBuffer,this.resolveDepthBuffer=r.resolveDepthBuffer,this.resolveStencilBuffer=r.resolveStencilBuffer,this.depthTexture=r.depthTexture,this.samples=r.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,r=1){if(this.width!==e||this.height!==t||this.depth!==r){this.width=e,this.height=t,this.depth=r;for(let a=0,l=this.textures.length;a<l;a++)this.textures[a].image.width=e,this.textures[a].image.height=t,this.textures[a].image.depth=r;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let r=0,a=e.textures.length;r<a;r++)this.textures[r]=e.textures[r].clone(),this.textures[r].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new __(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ys extends mS{constructor(e=1,t=1,r={}){super(e,t,r),this.isWebGLRenderTarget=!0}}class v_ extends qn{constructor(e=null,t=1,r=1,a=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=$i,this.minFilter=$i,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class gS extends qn{constructor(e=null,t=1,r=1,a=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:r,depth:a},this.magFilter=$i,this.minFilter=$i,this.wrapR=ds,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class $s{constructor(e=0,t=0,r=0,a=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=r,this._w=a}static slerpFlat(e,t,r,a,l,u,d){let h=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];const m=l[u+0],x=l[u+1],w=l[u+2],E=l[u+3];if(d===0){e[t+0]=h,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(d===1){e[t+0]=m,e[t+1]=x,e[t+2]=w,e[t+3]=E;return}if(v!==E||h!==m||f!==x||g!==w){let M=1-d;const S=h*m+f*x+g*w+v*E,L=S>=0?1:-1,N=1-S*S;if(N>Number.EPSILON){const O=Math.sqrt(N),z=Math.atan2(O,S*L);M=Math.sin(M*z)/O,d=Math.sin(d*z)/O}const R=d*L;if(h=h*M+m*R,f=f*M+x*R,g=g*M+w*R,v=v*M+E*R,M===1-d){const O=1/Math.sqrt(h*h+f*f+g*g+v*v);h*=O,f*=O,g*=O,v*=O}}e[t]=h,e[t+1]=f,e[t+2]=g,e[t+3]=v}static multiplyQuaternionsFlat(e,t,r,a,l,u){const d=r[a],h=r[a+1],f=r[a+2],g=r[a+3],v=l[u],m=l[u+1],x=l[u+2],w=l[u+3];return e[t]=d*w+g*v+h*x-f*m,e[t+1]=h*w+g*m+f*v-d*x,e[t+2]=f*w+g*x+d*m-h*v,e[t+3]=g*w-d*v-h*m-f*x,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,r,a){return this._x=e,this._y=t,this._z=r,this._w=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const r=e._x,a=e._y,l=e._z,u=e._order,d=Math.cos,h=Math.sin,f=d(r/2),g=d(a/2),v=d(l/2),m=h(r/2),x=h(a/2),w=h(l/2);switch(u){case"XYZ":this._x=m*g*v+f*x*w,this._y=f*x*v-m*g*w,this._z=f*g*w+m*x*v,this._w=f*g*v-m*x*w;break;case"YXZ":this._x=m*g*v+f*x*w,this._y=f*x*v-m*g*w,this._z=f*g*w-m*x*v,this._w=f*g*v+m*x*w;break;case"ZXY":this._x=m*g*v-f*x*w,this._y=f*x*v+m*g*w,this._z=f*g*w+m*x*v,this._w=f*g*v-m*x*w;break;case"ZYX":this._x=m*g*v-f*x*w,this._y=f*x*v+m*g*w,this._z=f*g*w-m*x*v,this._w=f*g*v+m*x*w;break;case"YZX":this._x=m*g*v+f*x*w,this._y=f*x*v+m*g*w,this._z=f*g*w-m*x*v,this._w=f*g*v-m*x*w;break;case"XZY":this._x=m*g*v-f*x*w,this._y=f*x*v-m*g*w,this._z=f*g*w+m*x*v,this._w=f*g*v+m*x*w;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+u)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const r=t/2,a=Math.sin(r);return this._x=e.x*a,this._y=e.y*a,this._z=e.z*a,this._w=Math.cos(r),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,r=t[0],a=t[4],l=t[8],u=t[1],d=t[5],h=t[9],f=t[2],g=t[6],v=t[10],m=r+d+v;if(m>0){const x=.5/Math.sqrt(m+1);this._w=.25/x,this._x=(g-h)*x,this._y=(l-f)*x,this._z=(u-a)*x}else if(r>d&&r>v){const x=2*Math.sqrt(1+r-d-v);this._w=(g-h)/x,this._x=.25*x,this._y=(a+u)/x,this._z=(l+f)/x}else if(d>v){const x=2*Math.sqrt(1+d-r-v);this._w=(l-f)/x,this._x=(a+u)/x,this._y=.25*x,this._z=(h+g)/x}else{const x=2*Math.sqrt(1+v-r-d);this._w=(u-a)/x,this._x=(l+f)/x,this._y=(h+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let r=e.dot(t)+1;return r<Number.EPSILON?(r=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=r):(this._x=0,this._y=-e.z,this._z=e.y,this._w=r)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=r),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Hn(this.dot(e),-1,1)))}rotateTowards(e,t){const r=this.angleTo(e);if(r===0)return this;const a=Math.min(1,t/r);return this.slerp(e,a),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const r=e._x,a=e._y,l=e._z,u=e._w,d=t._x,h=t._y,f=t._z,g=t._w;return this._x=r*g+u*d+a*f-l*h,this._y=a*g+u*h+l*d-r*f,this._z=l*g+u*f+r*h-a*d,this._w=u*g-r*d-a*h-l*f,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const r=this._x,a=this._y,l=this._z,u=this._w;let d=u*e._w+r*e._x+a*e._y+l*e._z;if(d<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,d=-d):this.copy(e),d>=1)return this._w=u,this._x=r,this._y=a,this._z=l,this;const h=1-d*d;if(h<=Number.EPSILON){const x=1-t;return this._w=x*u+t*this._w,this._x=x*r+t*this._x,this._y=x*a+t*this._y,this._z=x*l+t*this._z,this.normalize(),this}const f=Math.sqrt(h),g=Math.atan2(f,d),v=Math.sin((1-t)*g)/f,m=Math.sin(t*g)/f;return this._w=u*v+this._w*m,this._x=r*v+this._x*m,this._y=a*v+this._y*m,this._z=l*v+this._z*m,this._onChangeCallback(),this}slerpQuaternions(e,t,r){return this.copy(e).slerp(t,r)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),r=Math.random(),a=Math.sqrt(1-r),l=Math.sqrt(r);return this.set(a*Math.sin(e),a*Math.cos(e),l*Math.sin(t),l*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{constructor(e=0,t=0,r=0){q.prototype.isVector3=!0,this.x=e,this.y=t,this.z=r}set(e,t,r){return r===void 0&&(r=this.z),this.x=e,this.y=t,this.z=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(U0.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(U0.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[3]*r+l[6]*a,this.y=l[1]*t+l[4]*r+l[7]*a,this.z=l[2]*t+l[5]*r+l[8]*a,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,r=this.y,a=this.z,l=e.elements,u=1/(l[3]*t+l[7]*r+l[11]*a+l[15]);return this.x=(l[0]*t+l[4]*r+l[8]*a+l[12])*u,this.y=(l[1]*t+l[5]*r+l[9]*a+l[13])*u,this.z=(l[2]*t+l[6]*r+l[10]*a+l[14])*u,this}applyQuaternion(e){const t=this.x,r=this.y,a=this.z,l=e.x,u=e.y,d=e.z,h=e.w,f=2*(u*a-d*r),g=2*(d*t-l*a),v=2*(l*r-u*t);return this.x=t+h*f+u*v-d*g,this.y=r+h*g+d*f-l*v,this.z=a+h*v+l*g-u*f,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,r=this.y,a=this.z,l=e.elements;return this.x=l[0]*t+l[4]*r+l[8]*a,this.y=l[1]*t+l[5]*r+l[9]*a,this.z=l[2]*t+l[6]*r+l[10]*a,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const r=this.length();return this.divideScalar(r||1).multiplyScalar(Math.max(e,Math.min(t,r)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,r){return this.x=e.x+(t.x-e.x)*r,this.y=e.y+(t.y-e.y)*r,this.z=e.z+(t.z-e.z)*r,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const r=e.x,a=e.y,l=e.z,u=t.x,d=t.y,h=t.z;return this.x=a*h-l*d,this.y=l*u-r*h,this.z=r*d-a*u,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const r=e.dot(this)/t;return this.copy(e).multiplyScalar(r)}projectOnPlane(e){return Zd.copy(this).projectOnVector(e),this.sub(Zd)}reflect(e){return this.sub(Zd.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const r=this.dot(e)/t;return Math.acos(Hn(r,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,r=this.y-e.y,a=this.z-e.z;return t*t+r*r+a*a}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,r){const a=Math.sin(t)*e;return this.x=a*Math.sin(r),this.y=Math.cos(t)*e,this.z=a*Math.cos(r),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,r){return this.x=e*Math.sin(t),this.y=r,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),r=this.setFromMatrixColumn(e,1).length(),a=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=r,this.z=a,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,r=Math.sqrt(1-t*t);return this.x=r*Math.cos(e),this.y=t,this.z=r*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Zd=new q,U0=new $s;class tl{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t+=3)this.expandByPoint(ji.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,r=e.count;t<r;t++)this.expandByPoint(ji.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,r=e.length;t<r;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const r=ji.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(r),this.max.copy(e).add(r),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const r=e.geometry;if(r!==void 0){const l=r.getAttribute("position");if(t===!0&&l!==void 0&&e.isInstancedMesh!==!0)for(let u=0,d=l.count;u<d;u++)e.isMesh===!0?e.getVertexPosition(u,ji):ji.fromBufferAttribute(l,u),ji.applyMatrix4(e.matrixWorld),this.expandByPoint(ji);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),sc.copy(e.boundingBox)):(r.boundingBox===null&&r.computeBoundingBox(),sc.copy(r.boundingBox)),sc.applyMatrix4(e.matrixWorld),this.union(sc)}const a=e.children;for(let l=0,u=a.length;l<u;l++)this.expandByObject(a[l],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ji),ji.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,r;return e.normal.x>0?(t=e.normal.x*this.min.x,r=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,r=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,r+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,r+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,r+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,r+=e.normal.z*this.min.z),t<=-e.constant&&r>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Io),ac.subVectors(this.max,Io),Ma.subVectors(e.a,Io),wa.subVectors(e.b,Io),Ea.subVectors(e.c,Io),is.subVectors(wa,Ma),rs.subVectors(Ea,wa),Ps.subVectors(Ma,Ea);let t=[0,-is.z,is.y,0,-rs.z,rs.y,0,-Ps.z,Ps.y,is.z,0,-is.x,rs.z,0,-rs.x,Ps.z,0,-Ps.x,-is.y,is.x,0,-rs.y,rs.x,0,-Ps.y,Ps.x,0];return!Qd(t,Ma,wa,Ea,ac)||(t=[1,0,0,0,1,0,0,0,1],!Qd(t,Ma,wa,Ea,ac))?!1:(oc.crossVectors(is,rs),t=[oc.x,oc.y,oc.z],Qd(t,Ma,wa,Ea,ac))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ji).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ji).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(yr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),yr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),yr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),yr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),yr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),yr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),yr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),yr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(yr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const yr=[new q,new q,new q,new q,new q,new q,new q,new q],ji=new q,sc=new tl,Ma=new q,wa=new q,Ea=new q,is=new q,rs=new q,Ps=new q,Io=new q,ac=new q,oc=new q,ks=new q;function Qd(s,e,t,r,a){for(let l=0,u=s.length-3;l<=u;l+=3){ks.fromArray(s,l);const d=a.x*Math.abs(ks.x)+a.y*Math.abs(ks.y)+a.z*Math.abs(ks.z),h=e.dot(ks),f=t.dot(ks),g=r.dot(ks);if(Math.max(-Math.max(h,f,g),Math.min(h,f,g))>d)return!1}return!0}const _S=new tl,Uo=new q,Jd=new q;class ou{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const r=this.center;t!==void 0?r.copy(t):_S.setFromPoints(e).getCenter(r);let a=0;for(let l=0,u=e.length;l<u;l++)a=Math.max(a,r.distanceToSquared(e[l]));return this.radius=Math.sqrt(a),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const r=this.center.distanceToSquared(e);return t.copy(e),r>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Uo.subVectors(e,this.center);const t=Uo.lengthSq();if(t>this.radius*this.radius){const r=Math.sqrt(t),a=(r-this.radius)*.5;this.center.addScaledVector(Uo,a/r),this.radius+=a}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Jd.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Uo.copy(e.center).add(Jd)),this.expandByPoint(Uo.copy(e.center).sub(Jd))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Sr=new q,eh=new q,lc=new q,ss=new q,th=new q,cc=new q,nh=new q;class lu{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const r=t.dot(this.direction);return r<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,r)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Sr.copy(this.origin).addScaledVector(this.direction,t),Sr.distanceToSquared(e))}distanceSqToSegment(e,t,r,a){eh.copy(e).add(t).multiplyScalar(.5),lc.copy(t).sub(e).normalize(),ss.copy(this.origin).sub(eh);const l=e.distanceTo(t)*.5,u=-this.direction.dot(lc),d=ss.dot(this.direction),h=-ss.dot(lc),f=ss.lengthSq(),g=Math.abs(1-u*u);let v,m,x,w;if(g>0)if(v=u*h-d,m=u*d-h,w=l*g,v>=0)if(m>=-w)if(m<=w){const E=1/g;v*=E,m*=E,x=v*(v+u*m+2*d)+m*(u*v+m+2*h)+f}else m=l,v=Math.max(0,-(u*m+d)),x=-v*v+m*(m+2*h)+f;else m=-l,v=Math.max(0,-(u*m+d)),x=-v*v+m*(m+2*h)+f;else m<=-w?(v=Math.max(0,-(-u*l+d)),m=v>0?-l:Math.min(Math.max(-l,-h),l),x=-v*v+m*(m+2*h)+f):m<=w?(v=0,m=Math.min(Math.max(-l,-h),l),x=m*(m+2*h)+f):(v=Math.max(0,-(u*l+d)),m=v>0?l:Math.min(Math.max(-l,-h),l),x=-v*v+m*(m+2*h)+f);else m=u>0?-l:l,v=Math.max(0,-(u*m+d)),x=-v*v+m*(m+2*h)+f;return r&&r.copy(this.origin).addScaledVector(this.direction,v),a&&a.copy(eh).addScaledVector(lc,m),x}intersectSphere(e,t){Sr.subVectors(e.center,this.origin);const r=Sr.dot(this.direction),a=Sr.dot(Sr)-r*r,l=e.radius*e.radius;if(a>l)return null;const u=Math.sqrt(l-a),d=r-u,h=r+u;return h<0?null:d<0?this.at(h,t):this.at(d,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const r=-(this.origin.dot(e.normal)+e.constant)/t;return r>=0?r:null}intersectPlane(e,t){const r=this.distanceToPlane(e);return r===null?null:this.at(r,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let r,a,l,u,d,h;const f=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,m=this.origin;return f>=0?(r=(e.min.x-m.x)*f,a=(e.max.x-m.x)*f):(r=(e.max.x-m.x)*f,a=(e.min.x-m.x)*f),g>=0?(l=(e.min.y-m.y)*g,u=(e.max.y-m.y)*g):(l=(e.max.y-m.y)*g,u=(e.min.y-m.y)*g),r>u||l>a||((l>r||isNaN(r))&&(r=l),(u<a||isNaN(a))&&(a=u),v>=0?(d=(e.min.z-m.z)*v,h=(e.max.z-m.z)*v):(d=(e.max.z-m.z)*v,h=(e.min.z-m.z)*v),r>h||d>a)||((d>r||r!==r)&&(r=d),(h<a||a!==a)&&(a=h),a<0)?null:this.at(r>=0?r:a,t)}intersectsBox(e){return this.intersectBox(e,Sr)!==null}intersectTriangle(e,t,r,a,l){th.subVectors(t,e),cc.subVectors(r,e),nh.crossVectors(th,cc);let u=this.direction.dot(nh),d;if(u>0){if(a)return null;d=1}else if(u<0)d=-1,u=-u;else return null;ss.subVectors(this.origin,e);const h=d*this.direction.dot(cc.crossVectors(ss,cc));if(h<0)return null;const f=d*this.direction.dot(th.cross(ss));if(f<0||h+f>u)return null;const g=-d*ss.dot(nh);return g<0?null:this.at(g/u,l)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Jt{constructor(e,t,r,a,l,u,d,h,f,g,v,m,x,w,E,M){Jt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,r,a,l,u,d,h,f,g,v,m,x,w,E,M)}set(e,t,r,a,l,u,d,h,f,g,v,m,x,w,E,M){const S=this.elements;return S[0]=e,S[4]=t,S[8]=r,S[12]=a,S[1]=l,S[5]=u,S[9]=d,S[13]=h,S[2]=f,S[6]=g,S[10]=v,S[14]=m,S[3]=x,S[7]=w,S[11]=E,S[15]=M,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Jt().fromArray(this.elements)}copy(e){const t=this.elements,r=e.elements;return t[0]=r[0],t[1]=r[1],t[2]=r[2],t[3]=r[3],t[4]=r[4],t[5]=r[5],t[6]=r[6],t[7]=r[7],t[8]=r[8],t[9]=r[9],t[10]=r[10],t[11]=r[11],t[12]=r[12],t[13]=r[13],t[14]=r[14],t[15]=r[15],this}copyPosition(e){const t=this.elements,r=e.elements;return t[12]=r[12],t[13]=r[13],t[14]=r[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,r){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),r.setFromMatrixColumn(this,2),this}makeBasis(e,t,r){return this.set(e.x,t.x,r.x,0,e.y,t.y,r.y,0,e.z,t.z,r.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,r=e.elements,a=1/ba.setFromMatrixColumn(e,0).length(),l=1/ba.setFromMatrixColumn(e,1).length(),u=1/ba.setFromMatrixColumn(e,2).length();return t[0]=r[0]*a,t[1]=r[1]*a,t[2]=r[2]*a,t[3]=0,t[4]=r[4]*l,t[5]=r[5]*l,t[6]=r[6]*l,t[7]=0,t[8]=r[8]*u,t[9]=r[9]*u,t[10]=r[10]*u,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,r=e.x,a=e.y,l=e.z,u=Math.cos(r),d=Math.sin(r),h=Math.cos(a),f=Math.sin(a),g=Math.cos(l),v=Math.sin(l);if(e.order==="XYZ"){const m=u*g,x=u*v,w=d*g,E=d*v;t[0]=h*g,t[4]=-h*v,t[8]=f,t[1]=x+w*f,t[5]=m-E*f,t[9]=-d*h,t[2]=E-m*f,t[6]=w+x*f,t[10]=u*h}else if(e.order==="YXZ"){const m=h*g,x=h*v,w=f*g,E=f*v;t[0]=m+E*d,t[4]=w*d-x,t[8]=u*f,t[1]=u*v,t[5]=u*g,t[9]=-d,t[2]=x*d-w,t[6]=E+m*d,t[10]=u*h}else if(e.order==="ZXY"){const m=h*g,x=h*v,w=f*g,E=f*v;t[0]=m-E*d,t[4]=-u*v,t[8]=w+x*d,t[1]=x+w*d,t[5]=u*g,t[9]=E-m*d,t[2]=-u*f,t[6]=d,t[10]=u*h}else if(e.order==="ZYX"){const m=u*g,x=u*v,w=d*g,E=d*v;t[0]=h*g,t[4]=w*f-x,t[8]=m*f+E,t[1]=h*v,t[5]=E*f+m,t[9]=x*f-w,t[2]=-f,t[6]=d*h,t[10]=u*h}else if(e.order==="YZX"){const m=u*h,x=u*f,w=d*h,E=d*f;t[0]=h*g,t[4]=E-m*v,t[8]=w*v+x,t[1]=v,t[5]=u*g,t[9]=-d*g,t[2]=-f*g,t[6]=x*v+w,t[10]=m-E*v}else if(e.order==="XZY"){const m=u*h,x=u*f,w=d*h,E=d*f;t[0]=h*g,t[4]=-v,t[8]=f*g,t[1]=m*v+E,t[5]=u*g,t[9]=x*v-w,t[2]=w*v-x,t[6]=d*g,t[10]=E*v+m}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vS,e,xS)}lookAt(e,t,r){const a=this.elements;return pi.subVectors(e,t),pi.lengthSq()===0&&(pi.z=1),pi.normalize(),as.crossVectors(r,pi),as.lengthSq()===0&&(Math.abs(r.z)===1?pi.x+=1e-4:pi.z+=1e-4,pi.normalize(),as.crossVectors(r,pi)),as.normalize(),uc.crossVectors(pi,as),a[0]=as.x,a[4]=uc.x,a[8]=pi.x,a[1]=as.y,a[5]=uc.y,a[9]=pi.y,a[2]=as.z,a[6]=uc.z,a[10]=pi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const r=e.elements,a=t.elements,l=this.elements,u=r[0],d=r[4],h=r[8],f=r[12],g=r[1],v=r[5],m=r[9],x=r[13],w=r[2],E=r[6],M=r[10],S=r[14],L=r[3],N=r[7],R=r[11],O=r[15],z=a[0],P=a[4],U=a[8],k=a[12],A=a[1],H=a[5],te=a[9],$=a[13],le=a[2],de=a[6],oe=a[10],he=a[14],j=a[3],ue=a[7],ae=a[11],B=a[15];return l[0]=u*z+d*A+h*le+f*j,l[4]=u*P+d*H+h*de+f*ue,l[8]=u*U+d*te+h*oe+f*ae,l[12]=u*k+d*$+h*he+f*B,l[1]=g*z+v*A+m*le+x*j,l[5]=g*P+v*H+m*de+x*ue,l[9]=g*U+v*te+m*oe+x*ae,l[13]=g*k+v*$+m*he+x*B,l[2]=w*z+E*A+M*le+S*j,l[6]=w*P+E*H+M*de+S*ue,l[10]=w*U+E*te+M*oe+S*ae,l[14]=w*k+E*$+M*he+S*B,l[3]=L*z+N*A+R*le+O*j,l[7]=L*P+N*H+R*de+O*ue,l[11]=L*U+N*te+R*oe+O*ae,l[15]=L*k+N*$+R*he+O*B,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],r=e[4],a=e[8],l=e[12],u=e[1],d=e[5],h=e[9],f=e[13],g=e[2],v=e[6],m=e[10],x=e[14],w=e[3],E=e[7],M=e[11],S=e[15];return w*(+l*h*v-a*f*v-l*d*m+r*f*m+a*d*x-r*h*x)+E*(+t*h*x-t*f*m+l*u*m-a*u*x+a*f*g-l*h*g)+M*(+t*f*v-t*d*x-l*u*v+r*u*x+l*d*g-r*f*g)+S*(-a*d*g-t*h*v+t*d*m+a*u*v-r*u*m+r*h*g)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,r){const a=this.elements;return e.isVector3?(a[12]=e.x,a[13]=e.y,a[14]=e.z):(a[12]=e,a[13]=t,a[14]=r),this}invert(){const e=this.elements,t=e[0],r=e[1],a=e[2],l=e[3],u=e[4],d=e[5],h=e[6],f=e[7],g=e[8],v=e[9],m=e[10],x=e[11],w=e[12],E=e[13],M=e[14],S=e[15],L=v*M*f-E*m*f+E*h*x-d*M*x-v*h*S+d*m*S,N=w*m*f-g*M*f-w*h*x+u*M*x+g*h*S-u*m*S,R=g*E*f-w*v*f+w*d*x-u*E*x-g*d*S+u*v*S,O=w*v*h-g*E*h-w*d*m+u*E*m+g*d*M-u*v*M,z=t*L+r*N+a*R+l*O;if(z===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const P=1/z;return e[0]=L*P,e[1]=(E*m*l-v*M*l-E*a*x+r*M*x+v*a*S-r*m*S)*P,e[2]=(d*M*l-E*h*l+E*a*f-r*M*f-d*a*S+r*h*S)*P,e[3]=(v*h*l-d*m*l-v*a*f+r*m*f+d*a*x-r*h*x)*P,e[4]=N*P,e[5]=(g*M*l-w*m*l+w*a*x-t*M*x-g*a*S+t*m*S)*P,e[6]=(w*h*l-u*M*l-w*a*f+t*M*f+u*a*S-t*h*S)*P,e[7]=(u*m*l-g*h*l+g*a*f-t*m*f-u*a*x+t*h*x)*P,e[8]=R*P,e[9]=(w*v*l-g*E*l-w*r*x+t*E*x+g*r*S-t*v*S)*P,e[10]=(u*E*l-w*d*l+w*r*f-t*E*f-u*r*S+t*d*S)*P,e[11]=(g*d*l-u*v*l-g*r*f+t*v*f+u*r*x-t*d*x)*P,e[12]=O*P,e[13]=(g*E*a-w*v*a+w*r*m-t*E*m-g*r*M+t*v*M)*P,e[14]=(w*d*a-u*E*a-w*r*h+t*E*h+u*r*M-t*d*M)*P,e[15]=(u*v*a-g*d*a+g*r*h-t*v*h-u*r*m+t*d*m)*P,this}scale(e){const t=this.elements,r=e.x,a=e.y,l=e.z;return t[0]*=r,t[4]*=a,t[8]*=l,t[1]*=r,t[5]*=a,t[9]*=l,t[2]*=r,t[6]*=a,t[10]*=l,t[3]*=r,t[7]*=a,t[11]*=l,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],r=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],a=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,r,a))}makeTranslation(e,t,r){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,r,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),r=Math.sin(e);return this.set(1,0,0,0,0,t,-r,0,0,r,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,0,r,0,0,1,0,0,-r,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),r=Math.sin(e);return this.set(t,-r,0,0,r,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const r=Math.cos(t),a=Math.sin(t),l=1-r,u=e.x,d=e.y,h=e.z,f=l*u,g=l*d;return this.set(f*u+r,f*d-a*h,f*h+a*d,0,f*d+a*h,g*d+r,g*h-a*u,0,f*h-a*d,g*h+a*u,l*h*h+r,0,0,0,0,1),this}makeScale(e,t,r){return this.set(e,0,0,0,0,t,0,0,0,0,r,0,0,0,0,1),this}makeShear(e,t,r,a,l,u){return this.set(1,r,l,0,e,1,u,0,t,a,1,0,0,0,0,1),this}compose(e,t,r){const a=this.elements,l=t._x,u=t._y,d=t._z,h=t._w,f=l+l,g=u+u,v=d+d,m=l*f,x=l*g,w=l*v,E=u*g,M=u*v,S=d*v,L=h*f,N=h*g,R=h*v,O=r.x,z=r.y,P=r.z;return a[0]=(1-(E+S))*O,a[1]=(x+R)*O,a[2]=(w-N)*O,a[3]=0,a[4]=(x-R)*z,a[5]=(1-(m+S))*z,a[6]=(M+L)*z,a[7]=0,a[8]=(w+N)*P,a[9]=(M-L)*P,a[10]=(1-(m+E))*P,a[11]=0,a[12]=e.x,a[13]=e.y,a[14]=e.z,a[15]=1,this}decompose(e,t,r){const a=this.elements;let l=ba.set(a[0],a[1],a[2]).length();const u=ba.set(a[4],a[5],a[6]).length(),d=ba.set(a[8],a[9],a[10]).length();this.determinant()<0&&(l=-l),e.x=a[12],e.y=a[13],e.z=a[14],Vi.copy(this);const f=1/l,g=1/u,v=1/d;return Vi.elements[0]*=f,Vi.elements[1]*=f,Vi.elements[2]*=f,Vi.elements[4]*=g,Vi.elements[5]*=g,Vi.elements[6]*=g,Vi.elements[8]*=v,Vi.elements[9]*=v,Vi.elements[10]*=v,t.setFromRotationMatrix(Vi),r.x=l,r.y=u,r.z=d,this}makePerspective(e,t,r,a,l,u,d=Dr){const h=this.elements,f=2*l/(t-e),g=2*l/(r-a),v=(t+e)/(t-e),m=(r+a)/(r-a);let x,w;if(d===Dr)x=-(u+l)/(u-l),w=-2*u*l/(u-l);else if(d===Wc)x=-u/(u-l),w=-u*l/(u-l);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+d);return h[0]=f,h[4]=0,h[8]=v,h[12]=0,h[1]=0,h[5]=g,h[9]=m,h[13]=0,h[2]=0,h[6]=0,h[10]=x,h[14]=w,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,r,a,l,u,d=Dr){const h=this.elements,f=1/(t-e),g=1/(r-a),v=1/(u-l),m=(t+e)*f,x=(r+a)*g;let w,E;if(d===Dr)w=(u+l)*v,E=-2*v;else if(d===Wc)w=l*v,E=-1*v;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+d);return h[0]=2*f,h[4]=0,h[8]=0,h[12]=-m,h[1]=0,h[5]=2*g,h[9]=0,h[13]=-x,h[2]=0,h[6]=0,h[10]=E,h[14]=-w,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,r=e.elements;for(let a=0;a<16;a++)if(t[a]!==r[a])return!1;return!0}fromArray(e,t=0){for(let r=0;r<16;r++)this.elements[r]=e[r+t];return this}toArray(e=[],t=0){const r=this.elements;return e[t]=r[0],e[t+1]=r[1],e[t+2]=r[2],e[t+3]=r[3],e[t+4]=r[4],e[t+5]=r[5],e[t+6]=r[6],e[t+7]=r[7],e[t+8]=r[8],e[t+9]=r[9],e[t+10]=r[10],e[t+11]=r[11],e[t+12]=r[12],e[t+13]=r[13],e[t+14]=r[14],e[t+15]=r[15],e}}const ba=new q,Vi=new Jt,vS=new q(0,0,0),xS=new q(1,1,1),as=new q,uc=new q,pi=new q,F0=new Jt,O0=new $s;class Zi{constructor(e=0,t=0,r=0,a=Zi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=r,this._order=a}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,r,a=this._order){return this._x=e,this._y=t,this._z=r,this._order=a,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,r=!0){const a=e.elements,l=a[0],u=a[4],d=a[8],h=a[1],f=a[5],g=a[9],v=a[2],m=a[6],x=a[10];switch(t){case"XYZ":this._y=Math.asin(Hn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-u,l)):(this._x=Math.atan2(m,f),this._z=0);break;case"YXZ":this._x=Math.asin(-Hn(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(d,x),this._z=Math.atan2(h,f)):(this._y=Math.atan2(-v,l),this._z=0);break;case"ZXY":this._x=Math.asin(Hn(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-v,x),this._z=Math.atan2(-u,f)):(this._y=0,this._z=Math.atan2(h,l));break;case"ZYX":this._y=Math.asin(-Hn(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(m,x),this._z=Math.atan2(h,l)):(this._x=0,this._z=Math.atan2(-u,f));break;case"YZX":this._z=Math.asin(Hn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,f),this._y=Math.atan2(-v,l)):(this._x=0,this._y=Math.atan2(d,x));break;case"XZY":this._z=Math.asin(-Hn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(m,f),this._y=Math.atan2(d,l)):(this._x=Math.atan2(-g,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,r===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,r){return F0.makeRotationFromQuaternion(e),this.setFromRotationMatrix(F0,t,r)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return O0.setFromEuler(this),this.setFromQuaternion(O0,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Zi.DEFAULT_ORDER="XYZ";class If{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let yS=0;const z0=new q,Ta=new $s,Mr=new Jt,dc=new q,Fo=new q,SS=new q,MS=new $s,B0=new q(1,0,0),H0=new q(0,1,0),G0=new q(0,0,1),j0={type:"added"},wS={type:"removed"},Aa={type:"childadded",child:null},ih={type:"childremoved",child:null};class _n extends qs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:yS++}),this.uuid=ps(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=_n.DEFAULT_UP.clone();const e=new q,t=new Zi,r=new $s,a=new q(1,1,1);function l(){r.setFromEuler(t,!1)}function u(){t.setFromQuaternion(r,void 0,!1)}t._onChange(l),r._onChange(u),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:a},modelViewMatrix:{value:new Jt},normalMatrix:{value:new xt}}),this.matrix=new Jt,this.matrixWorld=new Jt,this.matrixAutoUpdate=_n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new If,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.multiply(Ta),this}rotateOnWorldAxis(e,t){return Ta.setFromAxisAngle(e,t),this.quaternion.premultiply(Ta),this}rotateX(e){return this.rotateOnAxis(B0,e)}rotateY(e){return this.rotateOnAxis(H0,e)}rotateZ(e){return this.rotateOnAxis(G0,e)}translateOnAxis(e,t){return z0.copy(e).applyQuaternion(this.quaternion),this.position.add(z0.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(B0,e)}translateY(e){return this.translateOnAxis(H0,e)}translateZ(e){return this.translateOnAxis(G0,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Mr.copy(this.matrixWorld).invert())}lookAt(e,t,r){e.isVector3?dc.copy(e):dc.set(e,t,r);const a=this.parent;this.updateWorldMatrix(!0,!1),Fo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mr.lookAt(Fo,dc,this.up):Mr.lookAt(dc,Fo,this.up),this.quaternion.setFromRotationMatrix(Mr),a&&(Mr.extractRotation(a.matrixWorld),Ta.setFromRotationMatrix(Mr),this.quaternion.premultiply(Ta.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(j0),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let r=0;r<arguments.length;r++)this.remove(arguments[r]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(wS),ih.child=e,this.dispatchEvent(ih),ih.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Mr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Mr.multiply(e.parent.matrixWorld)),e.applyMatrix4(Mr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(j0),Aa.child=e,this.dispatchEvent(Aa),Aa.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let r=0,a=this.children.length;r<a;r++){const u=this.children[r].getObjectByProperty(e,t);if(u!==void 0)return u}}getObjectsByProperty(e,t,r=[]){this[e]===t&&r.push(this);const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].getObjectsByProperty(e,t,r);return r}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,e,SS),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Fo,MS,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let r=0,a=t.length;r<a;r++)t[r].updateMatrixWorld(e)}updateWorldMatrix(e,t){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const a=this.children;for(let l=0,u=a.length;l<u;l++)a[l].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",r={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},r.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const a={};a.uuid=this.uuid,a.type=this.type,this.name!==""&&(a.name=this.name),this.castShadow===!0&&(a.castShadow=!0),this.receiveShadow===!0&&(a.receiveShadow=!0),this.visible===!1&&(a.visible=!1),this.frustumCulled===!1&&(a.frustumCulled=!1),this.renderOrder!==0&&(a.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(a.userData=this.userData),a.layers=this.layers.mask,a.matrix=this.matrix.toArray(),a.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(a.matrixAutoUpdate=!1),this.isInstancedMesh&&(a.type="InstancedMesh",a.count=this.count,a.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(a.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(a.type="BatchedMesh",a.perObjectFrustumCulled=this.perObjectFrustumCulled,a.sortObjects=this.sortObjects,a.drawRanges=this._drawRanges,a.reservedRanges=this._reservedRanges,a.visibility=this._visibility,a.active=this._active,a.bounds=this._bounds.map(d=>({boxInitialized:d.boxInitialized,boxMin:d.box.min.toArray(),boxMax:d.box.max.toArray(),sphereInitialized:d.sphereInitialized,sphereRadius:d.sphere.radius,sphereCenter:d.sphere.center.toArray()})),a.maxInstanceCount=this._maxInstanceCount,a.maxVertexCount=this._maxVertexCount,a.maxIndexCount=this._maxIndexCount,a.geometryInitialized=this._geometryInitialized,a.geometryCount=this._geometryCount,a.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(a.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(a.boundingSphere={center:a.boundingSphere.center.toArray(),radius:a.boundingSphere.radius}),this.boundingBox!==null&&(a.boundingBox={min:a.boundingBox.min.toArray(),max:a.boundingBox.max.toArray()}));function l(d,h){return d[h.uuid]===void 0&&(d[h.uuid]=h.toJSON(e)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?a.background=this.background.toJSON():this.background.isTexture&&(a.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(a.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){a.geometry=l(e.geometries,this.geometry);const d=this.geometry.parameters;if(d!==void 0&&d.shapes!==void 0){const h=d.shapes;if(Array.isArray(h))for(let f=0,g=h.length;f<g;f++){const v=h[f];l(e.shapes,v)}else l(e.shapes,h)}}if(this.isSkinnedMesh&&(a.bindMode=this.bindMode,a.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(l(e.skeletons,this.skeleton),a.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const d=[];for(let h=0,f=this.material.length;h<f;h++)d.push(l(e.materials,this.material[h]));a.material=d}else a.material=l(e.materials,this.material);if(this.children.length>0){a.children=[];for(let d=0;d<this.children.length;d++)a.children.push(this.children[d].toJSON(e).object)}if(this.animations.length>0){a.animations=[];for(let d=0;d<this.animations.length;d++){const h=this.animations[d];a.animations.push(l(e.animations,h))}}if(t){const d=u(e.geometries),h=u(e.materials),f=u(e.textures),g=u(e.images),v=u(e.shapes),m=u(e.skeletons),x=u(e.animations),w=u(e.nodes);d.length>0&&(r.geometries=d),h.length>0&&(r.materials=h),f.length>0&&(r.textures=f),g.length>0&&(r.images=g),v.length>0&&(r.shapes=v),m.length>0&&(r.skeletons=m),x.length>0&&(r.animations=x),w.length>0&&(r.nodes=w)}return r.object=a,r;function u(d){const h=[];for(const f in d){const g=d[f];delete g.metadata,h.push(g)}return h}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let r=0;r<e.children.length;r++){const a=e.children[r];this.add(a.clone())}return this}}_n.DEFAULT_UP=new q(0,1,0);_n.DEFAULT_MATRIX_AUTO_UPDATE=!0;_n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Wi=new q,wr=new q,rh=new q,Er=new q,Ca=new q,Ra=new q,V0=new q,sh=new q,ah=new q,oh=new q,lh=new an,ch=new an,uh=new an;class _i{constructor(e=new q,t=new q,r=new q){this.a=e,this.b=t,this.c=r}static getNormal(e,t,r,a){a.subVectors(r,t),Wi.subVectors(e,t),a.cross(Wi);const l=a.lengthSq();return l>0?a.multiplyScalar(1/Math.sqrt(l)):a.set(0,0,0)}static getBarycoord(e,t,r,a,l){Wi.subVectors(a,t),wr.subVectors(r,t),rh.subVectors(e,t);const u=Wi.dot(Wi),d=Wi.dot(wr),h=Wi.dot(rh),f=wr.dot(wr),g=wr.dot(rh),v=u*f-d*d;if(v===0)return l.set(0,0,0),null;const m=1/v,x=(f*h-d*g)*m,w=(u*g-d*h)*m;return l.set(1-x-w,w,x)}static containsPoint(e,t,r,a){return this.getBarycoord(e,t,r,a,Er)===null?!1:Er.x>=0&&Er.y>=0&&Er.x+Er.y<=1}static getInterpolation(e,t,r,a,l,u,d,h){return this.getBarycoord(e,t,r,a,Er)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(l,Er.x),h.addScaledVector(u,Er.y),h.addScaledVector(d,Er.z),h)}static getInterpolatedAttribute(e,t,r,a,l,u){return lh.setScalar(0),ch.setScalar(0),uh.setScalar(0),lh.fromBufferAttribute(e,t),ch.fromBufferAttribute(e,r),uh.fromBufferAttribute(e,a),u.setScalar(0),u.addScaledVector(lh,l.x),u.addScaledVector(ch,l.y),u.addScaledVector(uh,l.z),u}static isFrontFacing(e,t,r,a){return Wi.subVectors(r,t),wr.subVectors(e,t),Wi.cross(wr).dot(a)<0}set(e,t,r){return this.a.copy(e),this.b.copy(t),this.c.copy(r),this}setFromPointsAndIndices(e,t,r,a){return this.a.copy(e[t]),this.b.copy(e[r]),this.c.copy(e[a]),this}setFromAttributeAndIndices(e,t,r,a){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,r),this.c.fromBufferAttribute(e,a),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Wi.subVectors(this.c,this.b),wr.subVectors(this.a,this.b),Wi.cross(wr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return _i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return _i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,r,a,l){return _i.getInterpolation(e,this.a,this.b,this.c,t,r,a,l)}containsPoint(e){return _i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return _i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const r=this.a,a=this.b,l=this.c;let u,d;Ca.subVectors(a,r),Ra.subVectors(l,r),sh.subVectors(e,r);const h=Ca.dot(sh),f=Ra.dot(sh);if(h<=0&&f<=0)return t.copy(r);ah.subVectors(e,a);const g=Ca.dot(ah),v=Ra.dot(ah);if(g>=0&&v<=g)return t.copy(a);const m=h*v-g*f;if(m<=0&&h>=0&&g<=0)return u=h/(h-g),t.copy(r).addScaledVector(Ca,u);oh.subVectors(e,l);const x=Ca.dot(oh),w=Ra.dot(oh);if(w>=0&&x<=w)return t.copy(l);const E=x*f-h*w;if(E<=0&&f>=0&&w<=0)return d=f/(f-w),t.copy(r).addScaledVector(Ra,d);const M=g*w-x*v;if(M<=0&&v-g>=0&&x-w>=0)return V0.subVectors(l,a),d=(v-g)/(v-g+(x-w)),t.copy(a).addScaledVector(V0,d);const S=1/(M+E+m);return u=E*S,d=m*S,t.copy(r).addScaledVector(Ca,u).addScaledVector(Ra,d)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const x_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},hc={h:0,s:0,l:0};function dh(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}class yt{constructor(e,t,r){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,r)}set(e,t,r){if(t===void 0&&r===void 0){const a=e;a&&a.isColor?this.copy(a):typeof a=="number"?this.setHex(a):typeof a=="string"&&this.setStyle(a)}else this.setRGB(e,t,r);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=$n){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,It.toWorkingColorSpace(this,t),this}setRGB(e,t,r,a=It.workingColorSpace){return this.r=e,this.g=t,this.b=r,It.toWorkingColorSpace(this,a),this}setHSL(e,t,r,a=It.workingColorSpace){if(e=aS(e,1),t=Hn(t,0,1),r=Hn(r,0,1),t===0)this.r=this.g=this.b=r;else{const l=r<=.5?r*(1+t):r+t-r*t,u=2*r-l;this.r=dh(u,l,e+1/3),this.g=dh(u,l,e),this.b=dh(u,l,e-1/3)}return It.toWorkingColorSpace(this,a),this}setStyle(e,t=$n){function r(l){l!==void 0&&parseFloat(l)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let a;if(a=/^(\w+)\(([^\)]*)\)/.exec(e)){let l;const u=a[1],d=a[2];switch(u){case"rgb":case"rgba":if(l=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(255,parseInt(l[1],10))/255,Math.min(255,parseInt(l[2],10))/255,Math.min(255,parseInt(l[3],10))/255,t);if(l=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setRGB(Math.min(100,parseInt(l[1],10))/100,Math.min(100,parseInt(l[2],10))/100,Math.min(100,parseInt(l[3],10))/100,t);break;case"hsl":case"hsla":if(l=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(d))return r(l[4]),this.setHSL(parseFloat(l[1])/360,parseFloat(l[2])/100,parseFloat(l[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(a=/^\#([A-Fa-f\d]+)$/.exec(e)){const l=a[1],u=l.length;if(u===3)return this.setRGB(parseInt(l.charAt(0),16)/15,parseInt(l.charAt(1),16)/15,parseInt(l.charAt(2),16)/15,t);if(u===6)return this.setHex(parseInt(l,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=$n){const r=x_[e.toLowerCase()];return r!==void 0?this.setHex(r,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Lr(e.r),this.g=Lr(e.g),this.b=Lr(e.b),this}copyLinearToSRGB(e){return this.r=Wa(e.r),this.g=Wa(e.g),this.b=Wa(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=$n){return It.fromWorkingColorSpace(zn.copy(this),e),Math.round(Hn(zn.r*255,0,255))*65536+Math.round(Hn(zn.g*255,0,255))*256+Math.round(Hn(zn.b*255,0,255))}getHexString(e=$n){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=It.workingColorSpace){It.fromWorkingColorSpace(zn.copy(this),t);const r=zn.r,a=zn.g,l=zn.b,u=Math.max(r,a,l),d=Math.min(r,a,l);let h,f;const g=(d+u)/2;if(d===u)h=0,f=0;else{const v=u-d;switch(f=g<=.5?v/(u+d):v/(2-u-d),u){case r:h=(a-l)/v+(a<l?6:0);break;case a:h=(l-r)/v+2;break;case l:h=(r-a)/v+4;break}h/=6}return e.h=h,e.s=f,e.l=g,e}getRGB(e,t=It.workingColorSpace){return It.fromWorkingColorSpace(zn.copy(this),t),e.r=zn.r,e.g=zn.g,e.b=zn.b,e}getStyle(e=$n){It.fromWorkingColorSpace(zn.copy(this),e);const t=zn.r,r=zn.g,a=zn.b;return e!==$n?`color(${e} ${t.toFixed(3)} ${r.toFixed(3)} ${a.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(r*255)},${Math.round(a*255)})`}offsetHSL(e,t,r){return this.getHSL(os),this.setHSL(os.h+e,os.s+t,os.l+r)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,r){return this.r=e.r+(t.r-e.r)*r,this.g=e.g+(t.g-e.g)*r,this.b=e.b+(t.b-e.b)*r,this}lerpHSL(e,t){this.getHSL(os),e.getHSL(hc);const r=Yd(os.h,hc.h,t),a=Yd(os.s,hc.s,t),l=Yd(os.l,hc.l,t);return this.setHSL(r,a,l),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,r=this.g,a=this.b,l=e.elements;return this.r=l[0]*t+l[3]*r+l[6]*a,this.g=l[1]*t+l[4]*r+l[7]*a,this.b=l[2]*t+l[5]*r+l[8]*a,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const zn=new yt;yt.NAMES=x_;let ES=0;class Zs extends qs{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ES++}),this.uuid=ps(),this.name="",this.blending=ja,this.side=ms,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ph,this.blendDst=kh,this.blendEquation=zs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=C0,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ya,this.stencilZFail=ya,this.stencilZPass=ya,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const r=e[t];if(r===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const a=this[t];if(a===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}a&&a.isColor?a.set(r):a&&a.isVector3&&r&&r.isVector3?a.copy(r):this[t]=r}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const r={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.color&&this.color.isColor&&(r.color=this.color.getHex()),this.roughness!==void 0&&(r.roughness=this.roughness),this.metalness!==void 0&&(r.metalness=this.metalness),this.sheen!==void 0&&(r.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(r.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(r.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(r.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(r.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(r.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(r.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(r.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(r.shininess=this.shininess),this.clearcoat!==void 0&&(r.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(r.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(r.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(r.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(r.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,r.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(r.dispersion=this.dispersion),this.iridescence!==void 0&&(r.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(r.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(r.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(r.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(r.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(r.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(r.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(r.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(r.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(r.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(r.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(r.lightMap=this.lightMap.toJSON(e).uuid,r.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(r.aoMap=this.aoMap.toJSON(e).uuid,r.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(r.bumpMap=this.bumpMap.toJSON(e).uuid,r.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(r.normalMap=this.normalMap.toJSON(e).uuid,r.normalMapType=this.normalMapType,r.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(r.displacementMap=this.displacementMap.toJSON(e).uuid,r.displacementScale=this.displacementScale,r.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(r.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(r.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(r.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(r.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(r.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(r.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(r.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(r.combine=this.combine)),this.envMapRotation!==void 0&&(r.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(r.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(r.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(r.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(r.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(r.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(r.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(r.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(r.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(r.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(r.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(r.size=this.size),this.shadowSide!==null&&(r.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(r.sizeAttenuation=this.sizeAttenuation),this.blending!==ja&&(r.blending=this.blending),this.side!==ms&&(r.side=this.side),this.vertexColors===!0&&(r.vertexColors=!0),this.opacity<1&&(r.opacity=this.opacity),this.transparent===!0&&(r.transparent=!0),this.blendSrc!==Ph&&(r.blendSrc=this.blendSrc),this.blendDst!==kh&&(r.blendDst=this.blendDst),this.blendEquation!==zs&&(r.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(r.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(r.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(r.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(r.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(r.blendAlpha=this.blendAlpha),this.depthFunc!==Ka&&(r.depthFunc=this.depthFunc),this.depthTest===!1&&(r.depthTest=this.depthTest),this.depthWrite===!1&&(r.depthWrite=this.depthWrite),this.colorWrite===!1&&(r.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(r.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==C0&&(r.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(r.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(r.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ya&&(r.stencilFail=this.stencilFail),this.stencilZFail!==ya&&(r.stencilZFail=this.stencilZFail),this.stencilZPass!==ya&&(r.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(r.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(r.rotation=this.rotation),this.polygonOffset===!0&&(r.polygonOffset=!0),this.polygonOffsetFactor!==0&&(r.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(r.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(r.linewidth=this.linewidth),this.dashSize!==void 0&&(r.dashSize=this.dashSize),this.gapSize!==void 0&&(r.gapSize=this.gapSize),this.scale!==void 0&&(r.scale=this.scale),this.dithering===!0&&(r.dithering=!0),this.alphaTest>0&&(r.alphaTest=this.alphaTest),this.alphaHash===!0&&(r.alphaHash=!0),this.alphaToCoverage===!0&&(r.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(r.premultipliedAlpha=!0),this.forceSinglePass===!0&&(r.forceSinglePass=!0),this.wireframe===!0&&(r.wireframe=!0),this.wireframeLinewidth>1&&(r.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(r.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(r.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(r.flatShading=!0),this.visible===!1&&(r.visible=!1),this.toneMapped===!1&&(r.toneMapped=!1),this.fog===!1&&(r.fog=!1),Object.keys(this.userData).length>0&&(r.userData=this.userData);function a(l){const u=[];for(const d in l){const h=l[d];delete h.metadata,u.push(h)}return u}if(t){const l=a(e.textures),u=a(e.images);l.length>0&&(r.textures=l),u.length>0&&(r.images=u)}return r}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let r=null;if(t!==null){const a=t.length;r=new Array(a);for(let l=0;l!==a;++l)r[l]=t[l].clone()}return this.clippingPlanes=r,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class qo extends Zs{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.combine=t_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const dn=new q,fc=new ot;class qi{constructor(e,t,r=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=r,this.usage=mf,this.updateRanges=[],this.gpuType=kr,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,r){e*=this.itemSize,r*=t.itemSize;for(let a=0,l=this.itemSize;a<l;a++)this.array[e+a]=t.array[r+a];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,r=this.count;t<r;t++)fc.fromBufferAttribute(this,t),fc.applyMatrix3(e),this.setXY(t,fc.x,fc.y);else if(this.itemSize===3)for(let t=0,r=this.count;t<r;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix3(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyMatrix4(e){for(let t=0,r=this.count;t<r;t++)dn.fromBufferAttribute(this,t),dn.applyMatrix4(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)dn.fromBufferAttribute(this,t),dn.applyNormalMatrix(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)dn.fromBufferAttribute(this,t),dn.transformDirection(e),this.setXYZ(t,dn.x,dn.y,dn.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let r=this.array[e*this.itemSize+t];return this.normalized&&(r=lr(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Wt(r,this.array)),this.array[e*this.itemSize+t]=r,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=lr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=lr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=lr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=lr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=r,this}setXYZ(e,t,r,a){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),r=Wt(r,this.array),a=Wt(a,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),r=Wt(r,this.array),a=Wt(a,this.array),l=Wt(l,this.array)),this.array[e+0]=t,this.array[e+1]=r,this.array[e+2]=a,this.array[e+3]=l,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==mf&&(e.usage=this.usage),e}}class y_ extends qi{constructor(e,t,r){super(new Uint16Array(e),t,r)}}class S_ extends qi{constructor(e,t,r){super(new Uint32Array(e),t,r)}}class cn extends qi{constructor(e,t,r){super(new Float32Array(e),t,r)}}let bS=0;const Ti=new Jt,hh=new _n,Pa=new q,mi=new tl,Oo=new tl,En=new q;class oi extends qs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bS++}),this.uuid=ps(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(g_(e)?S_:y_)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,r=0){this.groups.push({start:e,count:t,materialIndex:r})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const r=this.attributes.normal;if(r!==void 0){const l=new xt().getNormalMatrix(e);r.applyNormalMatrix(l),r.needsUpdate=!0}const a=this.attributes.tangent;return a!==void 0&&(a.transformDirection(e),a.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Ti.makeRotationFromQuaternion(e),this.applyMatrix4(Ti),this}rotateX(e){return Ti.makeRotationX(e),this.applyMatrix4(Ti),this}rotateY(e){return Ti.makeRotationY(e),this.applyMatrix4(Ti),this}rotateZ(e){return Ti.makeRotationZ(e),this.applyMatrix4(Ti),this}translate(e,t,r){return Ti.makeTranslation(e,t,r),this.applyMatrix4(Ti),this}scale(e,t,r){return Ti.makeScale(e,t,r),this.applyMatrix4(Ti),this}lookAt(e){return hh.lookAt(e),hh.updateMatrix(),this.applyMatrix4(hh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Pa).negate(),this.translate(Pa.x,Pa.y,Pa.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const r=[];for(let a=0,l=e.length;a<l;a++){const u=e[a];r.push(u.x,u.y,u.z||0)}this.setAttribute("position",new cn(r,3))}else{for(let r=0,a=t.count;r<a;r++){const l=e[r];t.setXYZ(r,l.x,l.y,l.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tl);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const l=t[r];mi.setFromBufferAttribute(l),this.morphTargetsRelative?(En.addVectors(this.boundingBox.min,mi.min),this.boundingBox.expandByPoint(En),En.addVectors(this.boundingBox.max,mi.max),this.boundingBox.expandByPoint(En)):(this.boundingBox.expandByPoint(mi.min),this.boundingBox.expandByPoint(mi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ou);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const r=this.boundingSphere.center;if(mi.setFromBufferAttribute(e),t)for(let l=0,u=t.length;l<u;l++){const d=t[l];Oo.setFromBufferAttribute(d),this.morphTargetsRelative?(En.addVectors(mi.min,Oo.min),mi.expandByPoint(En),En.addVectors(mi.max,Oo.max),mi.expandByPoint(En)):(mi.expandByPoint(Oo.min),mi.expandByPoint(Oo.max))}mi.getCenter(r);let a=0;for(let l=0,u=e.count;l<u;l++)En.fromBufferAttribute(e,l),a=Math.max(a,r.distanceToSquared(En));if(t)for(let l=0,u=t.length;l<u;l++){const d=t[l],h=this.morphTargetsRelative;for(let f=0,g=d.count;f<g;f++)En.fromBufferAttribute(d,f),h&&(Pa.fromBufferAttribute(e,f),En.add(Pa)),a=Math.max(a,r.distanceToSquared(En))}this.boundingSphere.radius=Math.sqrt(a),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const r=t.position,a=t.normal,l=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new qi(new Float32Array(4*r.count),4));const u=this.getAttribute("tangent"),d=[],h=[];for(let U=0;U<r.count;U++)d[U]=new q,h[U]=new q;const f=new q,g=new q,v=new q,m=new ot,x=new ot,w=new ot,E=new q,M=new q;function S(U,k,A){f.fromBufferAttribute(r,U),g.fromBufferAttribute(r,k),v.fromBufferAttribute(r,A),m.fromBufferAttribute(l,U),x.fromBufferAttribute(l,k),w.fromBufferAttribute(l,A),g.sub(f),v.sub(f),x.sub(m),w.sub(m);const H=1/(x.x*w.y-w.x*x.y);isFinite(H)&&(E.copy(g).multiplyScalar(w.y).addScaledVector(v,-x.y).multiplyScalar(H),M.copy(v).multiplyScalar(x.x).addScaledVector(g,-w.x).multiplyScalar(H),d[U].add(E),d[k].add(E),d[A].add(E),h[U].add(M),h[k].add(M),h[A].add(M))}let L=this.groups;L.length===0&&(L=[{start:0,count:e.count}]);for(let U=0,k=L.length;U<k;++U){const A=L[U],H=A.start,te=A.count;for(let $=H,le=H+te;$<le;$+=3)S(e.getX($+0),e.getX($+1),e.getX($+2))}const N=new q,R=new q,O=new q,z=new q;function P(U){O.fromBufferAttribute(a,U),z.copy(O);const k=d[U];N.copy(k),N.sub(O.multiplyScalar(O.dot(k))).normalize(),R.crossVectors(z,k);const H=R.dot(h[U])<0?-1:1;u.setXYZW(U,N.x,N.y,N.z,H)}for(let U=0,k=L.length;U<k;++U){const A=L[U],H=A.start,te=A.count;for(let $=H,le=H+te;$<le;$+=3)P(e.getX($+0)),P(e.getX($+1)),P(e.getX($+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let r=this.getAttribute("normal");if(r===void 0)r=new qi(new Float32Array(t.count*3),3),this.setAttribute("normal",r);else for(let m=0,x=r.count;m<x;m++)r.setXYZ(m,0,0,0);const a=new q,l=new q,u=new q,d=new q,h=new q,f=new q,g=new q,v=new q;if(e)for(let m=0,x=e.count;m<x;m+=3){const w=e.getX(m+0),E=e.getX(m+1),M=e.getX(m+2);a.fromBufferAttribute(t,w),l.fromBufferAttribute(t,E),u.fromBufferAttribute(t,M),g.subVectors(u,l),v.subVectors(a,l),g.cross(v),d.fromBufferAttribute(r,w),h.fromBufferAttribute(r,E),f.fromBufferAttribute(r,M),d.add(g),h.add(g),f.add(g),r.setXYZ(w,d.x,d.y,d.z),r.setXYZ(E,h.x,h.y,h.z),r.setXYZ(M,f.x,f.y,f.z)}else for(let m=0,x=t.count;m<x;m+=3)a.fromBufferAttribute(t,m+0),l.fromBufferAttribute(t,m+1),u.fromBufferAttribute(t,m+2),g.subVectors(u,l),v.subVectors(a,l),g.cross(v),r.setXYZ(m+0,g.x,g.y,g.z),r.setXYZ(m+1,g.x,g.y,g.z),r.setXYZ(m+2,g.x,g.y,g.z);this.normalizeNormals(),r.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,r=e.count;t<r;t++)En.fromBufferAttribute(e,t),En.normalize(),e.setXYZ(t,En.x,En.y,En.z)}toNonIndexed(){function e(d,h){const f=d.array,g=d.itemSize,v=d.normalized,m=new f.constructor(h.length*g);let x=0,w=0;for(let E=0,M=h.length;E<M;E++){d.isInterleavedBufferAttribute?x=h[E]*d.data.stride+d.offset:x=h[E]*g;for(let S=0;S<g;S++)m[w++]=f[x++]}return new qi(m,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new oi,r=this.index.array,a=this.attributes;for(const d in a){const h=a[d],f=e(h,r);t.setAttribute(d,f)}const l=this.morphAttributes;for(const d in l){const h=[],f=l[d];for(let g=0,v=f.length;g<v;g++){const m=f[g],x=e(m,r);h.push(x)}t.morphAttributes[d]=h}t.morphTargetsRelative=this.morphTargetsRelative;const u=this.groups;for(let d=0,h=u.length;d<h;d++){const f=u[d];t.addGroup(f.start,f.count,f.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const h=this.parameters;for(const f in h)h[f]!==void 0&&(e[f]=h[f]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const r=this.attributes;for(const h in r){const f=r[h];e.data.attributes[h]=f.toJSON(e.data)}const a={};let l=!1;for(const h in this.morphAttributes){const f=this.morphAttributes[h],g=[];for(let v=0,m=f.length;v<m;v++){const x=f[v];g.push(x.toJSON(e.data))}g.length>0&&(a[h]=g,l=!0)}l&&(e.data.morphAttributes=a,e.data.morphTargetsRelative=this.morphTargetsRelative);const u=this.groups;u.length>0&&(e.data.groups=JSON.parse(JSON.stringify(u)));const d=this.boundingSphere;return d!==null&&(e.data.boundingSphere={center:d.center.toArray(),radius:d.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const r=e.index;r!==null&&this.setIndex(r.clone(t));const a=e.attributes;for(const f in a){const g=a[f];this.setAttribute(f,g.clone(t))}const l=e.morphAttributes;for(const f in l){const g=[],v=l[f];for(let m=0,x=v.length;m<x;m++)g.push(v[m].clone(t));this.morphAttributes[f]=g}this.morphTargetsRelative=e.morphTargetsRelative;const u=e.groups;for(let f=0,g=u.length;f<g;f++){const v=u[f];this.addGroup(v.start,v.count,v.materialIndex)}const d=e.boundingBox;d!==null&&(this.boundingBox=d.clone());const h=e.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const W0=new Jt,Ds=new lu,pc=new ou,X0=new q,mc=new q,gc=new q,_c=new q,fh=new q,vc=new q,K0=new q,xc=new q;class Ee extends _n{constructor(e=new oi,t=new qo){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}getVertexPosition(e,t){const r=this.geometry,a=r.attributes.position,l=r.morphAttributes.position,u=r.morphTargetsRelative;t.fromBufferAttribute(a,e);const d=this.morphTargetInfluences;if(l&&d){vc.set(0,0,0);for(let h=0,f=l.length;h<f;h++){const g=d[h],v=l[h];g!==0&&(fh.fromBufferAttribute(v,e),u?vc.addScaledVector(fh,g):vc.addScaledVector(fh.sub(t),g))}t.add(vc)}return t}raycast(e,t){const r=this.geometry,a=this.material,l=this.matrixWorld;a!==void 0&&(r.boundingSphere===null&&r.computeBoundingSphere(),pc.copy(r.boundingSphere),pc.applyMatrix4(l),Ds.copy(e.ray).recast(e.near),!(pc.containsPoint(Ds.origin)===!1&&(Ds.intersectSphere(pc,X0)===null||Ds.origin.distanceToSquared(X0)>(e.far-e.near)**2))&&(W0.copy(l).invert(),Ds.copy(e.ray).applyMatrix4(W0),!(r.boundingBox!==null&&Ds.intersectsBox(r.boundingBox)===!1)&&this._computeIntersections(e,t,Ds)))}_computeIntersections(e,t,r){let a;const l=this.geometry,u=this.material,d=l.index,h=l.attributes.position,f=l.attributes.uv,g=l.attributes.uv1,v=l.attributes.normal,m=l.groups,x=l.drawRange;if(d!==null)if(Array.isArray(u))for(let w=0,E=m.length;w<E;w++){const M=m[w],S=u[M.materialIndex],L=Math.max(M.start,x.start),N=Math.min(d.count,Math.min(M.start+M.count,x.start+x.count));for(let R=L,O=N;R<O;R+=3){const z=d.getX(R),P=d.getX(R+1),U=d.getX(R+2);a=yc(this,S,e,r,f,g,v,z,P,U),a&&(a.faceIndex=Math.floor(R/3),a.face.materialIndex=M.materialIndex,t.push(a))}}else{const w=Math.max(0,x.start),E=Math.min(d.count,x.start+x.count);for(let M=w,S=E;M<S;M+=3){const L=d.getX(M),N=d.getX(M+1),R=d.getX(M+2);a=yc(this,u,e,r,f,g,v,L,N,R),a&&(a.faceIndex=Math.floor(M/3),t.push(a))}}else if(h!==void 0)if(Array.isArray(u))for(let w=0,E=m.length;w<E;w++){const M=m[w],S=u[M.materialIndex],L=Math.max(M.start,x.start),N=Math.min(h.count,Math.min(M.start+M.count,x.start+x.count));for(let R=L,O=N;R<O;R+=3){const z=R,P=R+1,U=R+2;a=yc(this,S,e,r,f,g,v,z,P,U),a&&(a.faceIndex=Math.floor(R/3),a.face.materialIndex=M.materialIndex,t.push(a))}}else{const w=Math.max(0,x.start),E=Math.min(h.count,x.start+x.count);for(let M=w,S=E;M<S;M+=3){const L=M,N=M+1,R=M+2;a=yc(this,u,e,r,f,g,v,L,N,R),a&&(a.faceIndex=Math.floor(M/3),t.push(a))}}}}function TS(s,e,t,r,a,l,u,d){let h;if(e.side===ai?h=r.intersectTriangle(u,l,a,!0,d):h=r.intersectTriangle(a,l,u,e.side===ms,d),h===null)return null;xc.copy(d),xc.applyMatrix4(s.matrixWorld);const f=t.ray.origin.distanceTo(xc);return f<t.near||f>t.far?null:{distance:f,point:xc.clone(),object:s}}function yc(s,e,t,r,a,l,u,d,h,f){s.getVertexPosition(d,mc),s.getVertexPosition(h,gc),s.getVertexPosition(f,_c);const g=TS(s,e,t,r,mc,gc,_c,K0);if(g){const v=new q;_i.getBarycoord(K0,mc,gc,_c,v),a&&(g.uv=_i.getInterpolatedAttribute(a,d,h,f,v,new ot)),l&&(g.uv1=_i.getInterpolatedAttribute(l,d,h,f,v,new ot)),u&&(g.normal=_i.getInterpolatedAttribute(u,d,h,f,v,new q),g.normal.dot(r.direction)>0&&g.normal.multiplyScalar(-1));const m={a:d,b:h,c:f,normal:new q,materialIndex:0};_i.getNormal(mc,gc,_c,m.normal),g.face=m,g.barycoord=v}return g}class Re extends oi{constructor(e=1,t=1,r=1,a=1,l=1,u=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:r,widthSegments:a,heightSegments:l,depthSegments:u};const d=this;a=Math.floor(a),l=Math.floor(l),u=Math.floor(u);const h=[],f=[],g=[],v=[];let m=0,x=0;w("z","y","x",-1,-1,r,t,e,u,l,0),w("z","y","x",1,-1,r,t,-e,u,l,1),w("x","z","y",1,1,e,r,t,a,u,2),w("x","z","y",1,-1,e,r,-t,a,u,3),w("x","y","z",1,-1,e,t,r,a,l,4),w("x","y","z",-1,-1,e,t,-r,a,l,5),this.setIndex(h),this.setAttribute("position",new cn(f,3)),this.setAttribute("normal",new cn(g,3)),this.setAttribute("uv",new cn(v,2));function w(E,M,S,L,N,R,O,z,P,U,k){const A=R/P,H=O/U,te=R/2,$=O/2,le=z/2,de=P+1,oe=U+1;let he=0,j=0;const ue=new q;for(let ae=0;ae<oe;ae++){const B=ae*H-$;for(let ie=0;ie<de;ie++){const Fe=ie*A-te;ue[E]=Fe*L,ue[M]=B*N,ue[S]=le,f.push(ue.x,ue.y,ue.z),ue[E]=0,ue[M]=0,ue[S]=z>0?1:-1,g.push(ue.x,ue.y,ue.z),v.push(ie/P),v.push(1-ae/U),he+=1}}for(let ae=0;ae<U;ae++)for(let B=0;B<P;B++){const ie=m+B+de*ae,Fe=m+B+de*(ae+1),ee=m+(B+1)+de*(ae+1),me=m+(B+1)+de*ae;h.push(ie,Fe,me),h.push(Fe,ee,me),j+=6}d.addGroup(x,j,k),x+=j,m+=he}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Re(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Ja(s){const e={};for(const t in s){e[t]={};for(const r in s[t]){const a=s[t][r];a&&(a.isColor||a.isMatrix3||a.isMatrix4||a.isVector2||a.isVector3||a.isVector4||a.isTexture||a.isQuaternion)?a.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][r]=null):e[t][r]=a.clone():Array.isArray(a)?e[t][r]=a.slice():e[t][r]=a}}return e}function Xn(s){const e={};for(let t=0;t<s.length;t++){const r=Ja(s[t]);for(const a in r)e[a]=r[a]}return e}function AS(s){const e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function M_(s){const e=s.getRenderTarget();return e===null?s.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:It.workingColorSpace}const CS={clone:Ja,merge:Xn};var RS=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,PS=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class gs extends Zs{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=RS,this.fragmentShader=PS,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ja(e.uniforms),this.uniformsGroups=AS(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const a in this.uniforms){const u=this.uniforms[a].value;u&&u.isTexture?t.uniforms[a]={type:"t",value:u.toJSON(e).uuid}:u&&u.isColor?t.uniforms[a]={type:"c",value:u.getHex()}:u&&u.isVector2?t.uniforms[a]={type:"v2",value:u.toArray()}:u&&u.isVector3?t.uniforms[a]={type:"v3",value:u.toArray()}:u&&u.isVector4?t.uniforms[a]={type:"v4",value:u.toArray()}:u&&u.isMatrix3?t.uniforms[a]={type:"m3",value:u.toArray()}:u&&u.isMatrix4?t.uniforms[a]={type:"m4",value:u.toArray()}:t.uniforms[a]={value:u}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const r={};for(const a in this.extensions)this.extensions[a]===!0&&(r[a]=!0);return Object.keys(r).length>0&&(t.extensions=r),t}}class w_ extends _n{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Jt,this.projectionMatrix=new Jt,this.projectionMatrixInverse=new Jt,this.coordinateSystem=Dr}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const ls=new q,Y0=new ot,$0=new ot;class Ci extends w_{constructor(e=50,t=1,r=.1,a=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=r,this.far=a,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=gf*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan($o*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return gf*2*Math.atan(Math.tan($o*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,r){ls.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(ls.x,ls.y).multiplyScalar(-e/ls.z),ls.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),r.set(ls.x,ls.y).multiplyScalar(-e/ls.z)}getViewSize(e,t){return this.getViewBounds(e,Y0,$0),t.subVectors($0,Y0)}setViewOffset(e,t,r,a,l,u){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan($o*.5*this.fov)/this.zoom,r=2*t,a=this.aspect*r,l=-.5*a;const u=this.view;if(this.view!==null&&this.view.enabled){const h=u.fullWidth,f=u.fullHeight;l+=u.offsetX*a/h,t-=u.offsetY*r/f,a*=u.width/h,r*=u.height/f}const d=this.filmOffset;d!==0&&(l+=e*d/this.getFilmWidth()),this.projectionMatrix.makePerspective(l,l+a,t,t-r,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const ka=-90,Da=1;class kS extends _n{constructor(e,t,r){super(),this.type="CubeCamera",this.renderTarget=r,this.coordinateSystem=null,this.activeMipmapLevel=0;const a=new Ci(ka,Da,e,t);a.layers=this.layers,this.add(a);const l=new Ci(ka,Da,e,t);l.layers=this.layers,this.add(l);const u=new Ci(ka,Da,e,t);u.layers=this.layers,this.add(u);const d=new Ci(ka,Da,e,t);d.layers=this.layers,this.add(d);const h=new Ci(ka,Da,e,t);h.layers=this.layers,this.add(h);const f=new Ci(ka,Da,e,t);f.layers=this.layers,this.add(f)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[r,a,l,u,d,h]=t;for(const f of t)this.remove(f);if(e===Dr)r.up.set(0,1,0),r.lookAt(1,0,0),a.up.set(0,1,0),a.lookAt(-1,0,0),l.up.set(0,0,-1),l.lookAt(0,1,0),u.up.set(0,0,1),u.lookAt(0,-1,0),d.up.set(0,1,0),d.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(e===Wc)r.up.set(0,-1,0),r.lookAt(-1,0,0),a.up.set(0,-1,0),a.lookAt(1,0,0),l.up.set(0,0,1),l.lookAt(0,1,0),u.up.set(0,0,-1),u.lookAt(0,-1,0),d.up.set(0,-1,0),d.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const f of t)this.add(f),f.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:r,activeMipmapLevel:a}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[l,u,d,h,f,g]=this.children,v=e.getRenderTarget(),m=e.getActiveCubeFace(),x=e.getActiveMipmapLevel(),w=e.xr.enabled;e.xr.enabled=!1;const E=r.texture.generateMipmaps;r.texture.generateMipmaps=!1,e.setRenderTarget(r,0,a),e.render(t,l),e.setRenderTarget(r,1,a),e.render(t,u),e.setRenderTarget(r,2,a),e.render(t,d),e.setRenderTarget(r,3,a),e.render(t,h),e.setRenderTarget(r,4,a),e.render(t,f),r.texture.generateMipmaps=E,e.setRenderTarget(r,5,a),e.render(t,g),e.setRenderTarget(v,m,x),e.xr.enabled=w,r.texture.needsPMREMUpdate=!0}}class E_ extends qn{constructor(e,t,r,a,l,u,d,h,f,g){e=e!==void 0?e:[],t=t!==void 0?t:Ya,super(e,t,r,a,l,u,d,h,f,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class DS extends Ys{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const r={width:e,height:e,depth:1},a=[r,r,r,r,r,r];this.texture=new E_(a,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:cr}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const r={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},a=new Re(5,5,5),l=new gs({name:"CubemapFromEquirect",uniforms:Ja(r.uniforms),vertexShader:r.vertexShader,fragmentShader:r.fragmentShader,side:ai,blending:hs});l.uniforms.tEquirect.value=t;const u=new Ee(a,l),d=t.minFilter;return t.minFilter===Vs&&(t.minFilter=cr),new kS(1,10,this).update(e,u),t.minFilter=d,u.geometry.dispose(),u.material.dispose(),this}clear(e,t,r,a){const l=e.getRenderTarget();for(let u=0;u<6;u++)e.setRenderTarget(this,u),e.clear(t,r,a);e.setRenderTarget(l)}}const ph=new q,LS=new q,NS=new xt;class cs{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,r,a){return this.normal.set(e,t,r),this.constant=a,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,r){const a=ph.subVectors(r,t).cross(LS.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(a,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const r=e.delta(ph),a=this.normal.dot(r);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const l=-(e.start.dot(this.normal)+this.constant)/a;return l<0||l>1?null:t.copy(e.start).addScaledVector(r,l)}intersectsLine(e){const t=this.distanceToPoint(e.start),r=this.distanceToPoint(e.end);return t<0&&r>0||r<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const r=t||NS.getNormalMatrix(e),a=this.coplanarPoint(ph).applyMatrix4(e),l=this.normal.applyMatrix3(r).normalize();return this.constant=-a.dot(l),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ls=new ou,Sc=new q;class Uf{constructor(e=new cs,t=new cs,r=new cs,a=new cs,l=new cs,u=new cs){this.planes=[e,t,r,a,l,u]}set(e,t,r,a,l,u){const d=this.planes;return d[0].copy(e),d[1].copy(t),d[2].copy(r),d[3].copy(a),d[4].copy(l),d[5].copy(u),this}copy(e){const t=this.planes;for(let r=0;r<6;r++)t[r].copy(e.planes[r]);return this}setFromProjectionMatrix(e,t=Dr){const r=this.planes,a=e.elements,l=a[0],u=a[1],d=a[2],h=a[3],f=a[4],g=a[5],v=a[6],m=a[7],x=a[8],w=a[9],E=a[10],M=a[11],S=a[12],L=a[13],N=a[14],R=a[15];if(r[0].setComponents(h-l,m-f,M-x,R-S).normalize(),r[1].setComponents(h+l,m+f,M+x,R+S).normalize(),r[2].setComponents(h+u,m+g,M+w,R+L).normalize(),r[3].setComponents(h-u,m-g,M-w,R-L).normalize(),r[4].setComponents(h-d,m-v,M-E,R-N).normalize(),t===Dr)r[5].setComponents(h+d,m+v,M+E,R+N).normalize();else if(t===Wc)r[5].setComponents(d,v,E,N).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ls.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ls.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ls)}intersectsSprite(e){return Ls.center.set(0,0,0),Ls.radius=.7071067811865476,Ls.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ls)}intersectsSphere(e){const t=this.planes,r=e.center,a=-e.radius;for(let l=0;l<6;l++)if(t[l].distanceToPoint(r)<a)return!1;return!0}intersectsBox(e){const t=this.planes;for(let r=0;r<6;r++){const a=t[r];if(Sc.x=a.normal.x>0?e.max.x:e.min.x,Sc.y=a.normal.y>0?e.max.y:e.min.y,Sc.z=a.normal.z>0?e.max.z:e.min.z,a.distanceToPoint(Sc)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let r=0;r<6;r++)if(t[r].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function b_(){let s=null,e=!1,t=null,r=null;function a(l,u){t(l,u),r=s.requestAnimationFrame(a)}return{start:function(){e!==!0&&t!==null&&(r=s.requestAnimationFrame(a),e=!0)},stop:function(){s.cancelAnimationFrame(r),e=!1},setAnimationLoop:function(l){t=l},setContext:function(l){s=l}}}function IS(s){const e=new WeakMap;function t(d,h){const f=d.array,g=d.usage,v=f.byteLength,m=s.createBuffer();s.bindBuffer(h,m),s.bufferData(h,f,g),d.onUploadCallback();let x;if(f instanceof Float32Array)x=s.FLOAT;else if(f instanceof Uint16Array)d.isFloat16BufferAttribute?x=s.HALF_FLOAT:x=s.UNSIGNED_SHORT;else if(f instanceof Int16Array)x=s.SHORT;else if(f instanceof Uint32Array)x=s.UNSIGNED_INT;else if(f instanceof Int32Array)x=s.INT;else if(f instanceof Int8Array)x=s.BYTE;else if(f instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:m,type:x,bytesPerElement:f.BYTES_PER_ELEMENT,version:d.version,size:v}}function r(d,h,f){const g=h.array,v=h.updateRanges;if(s.bindBuffer(f,d),v.length===0)s.bufferSubData(f,0,g);else{v.sort((x,w)=>x.start-w.start);let m=0;for(let x=1;x<v.length;x++){const w=v[m],E=v[x];E.start<=w.start+w.count+1?w.count=Math.max(w.count,E.start+E.count-w.start):(++m,v[m]=E)}v.length=m+1;for(let x=0,w=v.length;x<w;x++){const E=v[x];s.bufferSubData(f,E.start*g.BYTES_PER_ELEMENT,g,E.start,E.count)}h.clearUpdateRanges()}h.onUploadCallback()}function a(d){return d.isInterleavedBufferAttribute&&(d=d.data),e.get(d)}function l(d){d.isInterleavedBufferAttribute&&(d=d.data);const h=e.get(d);h&&(s.deleteBuffer(h.buffer),e.delete(d))}function u(d,h){if(d.isInterleavedBufferAttribute&&(d=d.data),d.isGLBufferAttribute){const g=e.get(d);(!g||g.version<d.version)&&e.set(d,{buffer:d.buffer,type:d.type,bytesPerElement:d.elementSize,version:d.version});return}const f=e.get(d);if(f===void 0)e.set(d,t(d,h));else if(f.version<d.version){if(f.size!==d.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,d,h),f.version=d.version}}return{get:a,remove:l,update:u}}class Xs extends oi{constructor(e=1,t=1,r=1,a=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:r,heightSegments:a};const l=e/2,u=t/2,d=Math.floor(r),h=Math.floor(a),f=d+1,g=h+1,v=e/d,m=t/h,x=[],w=[],E=[],M=[];for(let S=0;S<g;S++){const L=S*m-u;for(let N=0;N<f;N++){const R=N*v-l;w.push(R,-L,0),E.push(0,0,1),M.push(N/d),M.push(1-S/h)}}for(let S=0;S<h;S++)for(let L=0;L<d;L++){const N=L+f*S,R=L+f*(S+1),O=L+1+f*(S+1),z=L+1+f*S;x.push(N,R,z),x.push(R,O,z)}this.setIndex(x),this.setAttribute("position",new cn(w,3)),this.setAttribute("normal",new cn(E,3)),this.setAttribute("uv",new cn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xs(e.width,e.height,e.widthSegments,e.heightSegments)}}var US=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,FS=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,OS=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,zS=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,BS=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,HS=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,GS=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,jS=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,VS=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,WS=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,XS=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,KS=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,YS=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,$S=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,qS=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,ZS=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,QS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,JS=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,eM=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tM=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,nM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,iM=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,rM=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,sM=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,aM=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,oM=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,lM=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cM=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,uM=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dM=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,hM="gl_FragColor = linearToOutputTexel( gl_FragColor );",fM=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,pM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,mM=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gM=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,_M=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,vM=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,xM=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,yM=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,SM=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,MM=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wM=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,EM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,TM=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,AM=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,CM=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,RM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,PM=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,DM=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,LM=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,NM=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,IM=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,UM=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,FM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,OM=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,zM=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,BM=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,HM=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,GM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,jM=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,VM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,WM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,XM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,KM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,YM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$M=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ZM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,QM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,JM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,e1=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,t1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,n1=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,i1=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,r1=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,s1=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,a1=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,o1=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,l1=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,c1=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,u1=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,d1=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,h1=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,f1=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,p1=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,m1=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,g1=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_1=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,v1=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,x1=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,y1=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,S1=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,M1=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,w1=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,E1=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,b1=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,T1=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,A1=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,C1=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,R1=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,P1=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,k1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,D1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,L1=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,N1=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const I1=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,U1=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O1=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,z1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,B1=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,H1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,G1=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,j1=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,V1=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,W1=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,X1=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,K1=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Y1=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,$1=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,q1=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Z1=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Q1=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,J1=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,ew=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tw=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,nw=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,iw=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,rw=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,sw=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,aw=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ow=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,lw=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cw=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,uw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,dw=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,hw=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,fw=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,pw=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Et={alphahash_fragment:US,alphahash_pars_fragment:FS,alphamap_fragment:OS,alphamap_pars_fragment:zS,alphatest_fragment:BS,alphatest_pars_fragment:HS,aomap_fragment:GS,aomap_pars_fragment:jS,batching_pars_vertex:VS,batching_vertex:WS,begin_vertex:XS,beginnormal_vertex:KS,bsdfs:YS,iridescence_fragment:$S,bumpmap_pars_fragment:qS,clipping_planes_fragment:ZS,clipping_planes_pars_fragment:QS,clipping_planes_pars_vertex:JS,clipping_planes_vertex:eM,color_fragment:tM,color_pars_fragment:nM,color_pars_vertex:iM,color_vertex:rM,common:sM,cube_uv_reflection_fragment:aM,defaultnormal_vertex:oM,displacementmap_pars_vertex:lM,displacementmap_vertex:cM,emissivemap_fragment:uM,emissivemap_pars_fragment:dM,colorspace_fragment:hM,colorspace_pars_fragment:fM,envmap_fragment:pM,envmap_common_pars_fragment:mM,envmap_pars_fragment:gM,envmap_pars_vertex:_M,envmap_physical_pars_fragment:CM,envmap_vertex:vM,fog_vertex:xM,fog_pars_vertex:yM,fog_fragment:SM,fog_pars_fragment:MM,gradientmap_pars_fragment:wM,lightmap_pars_fragment:EM,lights_lambert_fragment:bM,lights_lambert_pars_fragment:TM,lights_pars_begin:AM,lights_toon_fragment:RM,lights_toon_pars_fragment:PM,lights_phong_fragment:kM,lights_phong_pars_fragment:DM,lights_physical_fragment:LM,lights_physical_pars_fragment:NM,lights_fragment_begin:IM,lights_fragment_maps:UM,lights_fragment_end:FM,logdepthbuf_fragment:OM,logdepthbuf_pars_fragment:zM,logdepthbuf_pars_vertex:BM,logdepthbuf_vertex:HM,map_fragment:GM,map_pars_fragment:jM,map_particle_fragment:VM,map_particle_pars_fragment:WM,metalnessmap_fragment:XM,metalnessmap_pars_fragment:KM,morphinstance_vertex:YM,morphcolor_vertex:$M,morphnormal_vertex:qM,morphtarget_pars_vertex:ZM,morphtarget_vertex:QM,normal_fragment_begin:JM,normal_fragment_maps:e1,normal_pars_fragment:t1,normal_pars_vertex:n1,normal_vertex:i1,normalmap_pars_fragment:r1,clearcoat_normal_fragment_begin:s1,clearcoat_normal_fragment_maps:a1,clearcoat_pars_fragment:o1,iridescence_pars_fragment:l1,opaque_fragment:c1,packing:u1,premultiplied_alpha_fragment:d1,project_vertex:h1,dithering_fragment:f1,dithering_pars_fragment:p1,roughnessmap_fragment:m1,roughnessmap_pars_fragment:g1,shadowmap_pars_fragment:_1,shadowmap_pars_vertex:v1,shadowmap_vertex:x1,shadowmask_pars_fragment:y1,skinbase_vertex:S1,skinning_pars_vertex:M1,skinning_vertex:w1,skinnormal_vertex:E1,specularmap_fragment:b1,specularmap_pars_fragment:T1,tonemapping_fragment:A1,tonemapping_pars_fragment:C1,transmission_fragment:R1,transmission_pars_fragment:P1,uv_pars_fragment:k1,uv_pars_vertex:D1,uv_vertex:L1,worldpos_vertex:N1,background_vert:I1,background_frag:U1,backgroundCube_vert:F1,backgroundCube_frag:O1,cube_vert:z1,cube_frag:B1,depth_vert:H1,depth_frag:G1,distanceRGBA_vert:j1,distanceRGBA_frag:V1,equirect_vert:W1,equirect_frag:X1,linedashed_vert:K1,linedashed_frag:Y1,meshbasic_vert:$1,meshbasic_frag:q1,meshlambert_vert:Z1,meshlambert_frag:Q1,meshmatcap_vert:J1,meshmatcap_frag:ew,meshnormal_vert:tw,meshnormal_frag:nw,meshphong_vert:iw,meshphong_frag:rw,meshphysical_vert:sw,meshphysical_frag:aw,meshtoon_vert:ow,meshtoon_frag:lw,points_vert:cw,points_frag:uw,shadow_vert:dw,shadow_frag:hw,sprite_vert:fw,sprite_frag:pw},Ne={common:{diffuse:{value:new yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xt}},envmap:{envMap:{value:null},envMapRotation:{value:new xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xt},normalScale:{value:new ot(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0},uvTransform:{value:new xt}},sprite:{diffuse:{value:new yt(16777215)},opacity:{value:1},center:{value:new ot(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xt},alphaMap:{value:null},alphaMapTransform:{value:new xt},alphaTest:{value:0}}},sr={basic:{uniforms:Xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:Et.meshbasic_vert,fragmentShader:Et.meshbasic_frag},lambert:{uniforms:Xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new yt(0)}}]),vertexShader:Et.meshlambert_vert,fragmentShader:Et.meshlambert_frag},phong:{uniforms:Xn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new yt(0)},specular:{value:new yt(1118481)},shininess:{value:30}}]),vertexShader:Et.meshphong_vert,fragmentShader:Et.meshphong_frag},standard:{uniforms:Xn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag},toon:{uniforms:Xn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new yt(0)}}]),vertexShader:Et.meshtoon_vert,fragmentShader:Et.meshtoon_frag},matcap:{uniforms:Xn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:Et.meshmatcap_vert,fragmentShader:Et.meshmatcap_frag},points:{uniforms:Xn([Ne.points,Ne.fog]),vertexShader:Et.points_vert,fragmentShader:Et.points_frag},dashed:{uniforms:Xn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Et.linedashed_vert,fragmentShader:Et.linedashed_frag},depth:{uniforms:Xn([Ne.common,Ne.displacementmap]),vertexShader:Et.depth_vert,fragmentShader:Et.depth_frag},normal:{uniforms:Xn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:Et.meshnormal_vert,fragmentShader:Et.meshnormal_frag},sprite:{uniforms:Xn([Ne.sprite,Ne.fog]),vertexShader:Et.sprite_vert,fragmentShader:Et.sprite_frag},background:{uniforms:{uvTransform:{value:new xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Et.background_vert,fragmentShader:Et.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xt}},vertexShader:Et.backgroundCube_vert,fragmentShader:Et.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Et.cube_vert,fragmentShader:Et.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Et.equirect_vert,fragmentShader:Et.equirect_frag},distanceRGBA:{uniforms:Xn([Ne.common,Ne.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Et.distanceRGBA_vert,fragmentShader:Et.distanceRGBA_frag},shadow:{uniforms:Xn([Ne.lights,Ne.fog,{color:{value:new yt(0)},opacity:{value:1}}]),vertexShader:Et.shadow_vert,fragmentShader:Et.shadow_frag}};sr.physical={uniforms:Xn([sr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xt},clearcoatNormalScale:{value:new ot(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xt},sheen:{value:0},sheenColor:{value:new yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xt},transmissionSamplerSize:{value:new ot},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xt},attenuationDistance:{value:0},attenuationColor:{value:new yt(0)},specularColor:{value:new yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xt},anisotropyVector:{value:new ot},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xt}}]),vertexShader:Et.meshphysical_vert,fragmentShader:Et.meshphysical_frag};const Mc={r:0,b:0,g:0},Ns=new Zi,mw=new Jt;function gw(s,e,t,r,a,l,u){const d=new yt(0);let h=l===!0?0:1,f,g,v=null,m=0,x=null;function w(L){let N=L.isScene===!0?L.background:null;return N&&N.isTexture&&(N=(L.backgroundBlurriness>0?t:e).get(N)),N}function E(L){let N=!1;const R=w(L);R===null?S(d,h):R&&R.isColor&&(S(R,1),N=!0);const O=s.xr.getEnvironmentBlendMode();O==="additive"?r.buffers.color.setClear(0,0,0,1,u):O==="alpha-blend"&&r.buffers.color.setClear(0,0,0,0,u),(s.autoClear||N)&&(r.buffers.depth.setTest(!0),r.buffers.depth.setMask(!0),r.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function M(L,N){const R=w(N);R&&(R.isCubeTexture||R.mapping===su)?(g===void 0&&(g=new Ee(new Re(1,1,1),new gs({name:"BackgroundCubeMaterial",uniforms:Ja(sr.backgroundCube.uniforms),vertexShader:sr.backgroundCube.vertexShader,fragmentShader:sr.backgroundCube.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(O,z,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),a.update(g)),Ns.copy(N.backgroundRotation),Ns.x*=-1,Ns.y*=-1,Ns.z*=-1,R.isCubeTexture&&R.isRenderTargetTexture===!1&&(Ns.y*=-1,Ns.z*=-1),g.material.uniforms.envMap.value=R,g.material.uniforms.flipEnvMap.value=R.isCubeTexture&&R.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=N.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(mw.makeRotationFromEuler(Ns)),g.material.toneMapped=It.getTransfer(R.colorSpace)!==Vt,(v!==R||m!==R.version||x!==s.toneMapping)&&(g.material.needsUpdate=!0,v=R,m=R.version,x=s.toneMapping),g.layers.enableAll(),L.unshift(g,g.geometry,g.material,0,0,null)):R&&R.isTexture&&(f===void 0&&(f=new Ee(new Xs(2,2),new gs({name:"BackgroundMaterial",uniforms:Ja(sr.background.uniforms),vertexShader:sr.background.vertexShader,fragmentShader:sr.background.fragmentShader,side:ms,depthTest:!1,depthWrite:!1,fog:!1})),f.geometry.deleteAttribute("normal"),Object.defineProperty(f.material,"map",{get:function(){return this.uniforms.t2D.value}}),a.update(f)),f.material.uniforms.t2D.value=R,f.material.uniforms.backgroundIntensity.value=N.backgroundIntensity,f.material.toneMapped=It.getTransfer(R.colorSpace)!==Vt,R.matrixAutoUpdate===!0&&R.updateMatrix(),f.material.uniforms.uvTransform.value.copy(R.matrix),(v!==R||m!==R.version||x!==s.toneMapping)&&(f.material.needsUpdate=!0,v=R,m=R.version,x=s.toneMapping),f.layers.enableAll(),L.unshift(f,f.geometry,f.material,0,0,null))}function S(L,N){L.getRGB(Mc,M_(s)),r.buffers.color.setClear(Mc.r,Mc.g,Mc.b,N,u)}return{getClearColor:function(){return d},setClearColor:function(L,N=1){d.set(L),h=N,S(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(L){h=L,S(d,h)},render:E,addToRenderList:M}}function _w(s,e){const t=s.getParameter(s.MAX_VERTEX_ATTRIBS),r={},a=m(null);let l=a,u=!1;function d(A,H,te,$,le){let de=!1;const oe=v($,te,H);l!==oe&&(l=oe,f(l.object)),de=x(A,$,te,le),de&&w(A,$,te,le),le!==null&&e.update(le,s.ELEMENT_ARRAY_BUFFER),(de||u)&&(u=!1,R(A,H,te,$),le!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,e.get(le).buffer))}function h(){return s.createVertexArray()}function f(A){return s.bindVertexArray(A)}function g(A){return s.deleteVertexArray(A)}function v(A,H,te){const $=te.wireframe===!0;let le=r[A.id];le===void 0&&(le={},r[A.id]=le);let de=le[H.id];de===void 0&&(de={},le[H.id]=de);let oe=de[$];return oe===void 0&&(oe=m(h()),de[$]=oe),oe}function m(A){const H=[],te=[],$=[];for(let le=0;le<t;le++)H[le]=0,te[le]=0,$[le]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:te,attributeDivisors:$,object:A,attributes:{},index:null}}function x(A,H,te,$){const le=l.attributes,de=H.attributes;let oe=0;const he=te.getAttributes();for(const j in he)if(he[j].location>=0){const ae=le[j];let B=de[j];if(B===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(B=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(B=A.instanceColor)),ae===void 0||ae.attribute!==B||B&&ae.data!==B.data)return!0;oe++}return l.attributesNum!==oe||l.index!==$}function w(A,H,te,$){const le={},de=H.attributes;let oe=0;const he=te.getAttributes();for(const j in he)if(he[j].location>=0){let ae=de[j];ae===void 0&&(j==="instanceMatrix"&&A.instanceMatrix&&(ae=A.instanceMatrix),j==="instanceColor"&&A.instanceColor&&(ae=A.instanceColor));const B={};B.attribute=ae,ae&&ae.data&&(B.data=ae.data),le[j]=B,oe++}l.attributes=le,l.attributesNum=oe,l.index=$}function E(){const A=l.newAttributes;for(let H=0,te=A.length;H<te;H++)A[H]=0}function M(A){S(A,0)}function S(A,H){const te=l.newAttributes,$=l.enabledAttributes,le=l.attributeDivisors;te[A]=1,$[A]===0&&(s.enableVertexAttribArray(A),$[A]=1),le[A]!==H&&(s.vertexAttribDivisor(A,H),le[A]=H)}function L(){const A=l.newAttributes,H=l.enabledAttributes;for(let te=0,$=H.length;te<$;te++)H[te]!==A[te]&&(s.disableVertexAttribArray(te),H[te]=0)}function N(A,H,te,$,le,de,oe){oe===!0?s.vertexAttribIPointer(A,H,te,le,de):s.vertexAttribPointer(A,H,te,$,le,de)}function R(A,H,te,$){E();const le=$.attributes,de=te.getAttributes(),oe=H.defaultAttributeValues;for(const he in de){const j=de[he];if(j.location>=0){let ue=le[he];if(ue===void 0&&(he==="instanceMatrix"&&A.instanceMatrix&&(ue=A.instanceMatrix),he==="instanceColor"&&A.instanceColor&&(ue=A.instanceColor)),ue!==void 0){const ae=ue.normalized,B=ue.itemSize,ie=e.get(ue);if(ie===void 0)continue;const Fe=ie.buffer,ee=ie.type,me=ie.bytesPerElement,be=ee===s.INT||ee===s.UNSIGNED_INT||ue.gpuType===Rf;if(ue.isInterleavedBufferAttribute){const Se=ue.data,Pe=Se.stride,He=ue.offset;if(Se.isInstancedInterleavedBuffer){for(let it=0;it<j.locationSize;it++)S(j.location+it,Se.meshPerAttribute);A.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=Se.meshPerAttribute*Se.count)}else for(let it=0;it<j.locationSize;it++)M(j.location+it);s.bindBuffer(s.ARRAY_BUFFER,Fe);for(let it=0;it<j.locationSize;it++)N(j.location+it,B/j.locationSize,ee,ae,Pe*me,(He+B/j.locationSize*it)*me,be)}else{if(ue.isInstancedBufferAttribute){for(let Se=0;Se<j.locationSize;Se++)S(j.location+Se,ue.meshPerAttribute);A.isInstancedMesh!==!0&&$._maxInstanceCount===void 0&&($._maxInstanceCount=ue.meshPerAttribute*ue.count)}else for(let Se=0;Se<j.locationSize;Se++)M(j.location+Se);s.bindBuffer(s.ARRAY_BUFFER,Fe);for(let Se=0;Se<j.locationSize;Se++)N(j.location+Se,B/j.locationSize,ee,ae,B*me,B/j.locationSize*Se*me,be)}}else if(oe!==void 0){const ae=oe[he];if(ae!==void 0)switch(ae.length){case 2:s.vertexAttrib2fv(j.location,ae);break;case 3:s.vertexAttrib3fv(j.location,ae);break;case 4:s.vertexAttrib4fv(j.location,ae);break;default:s.vertexAttrib1fv(j.location,ae)}}}}L()}function O(){U();for(const A in r){const H=r[A];for(const te in H){const $=H[te];for(const le in $)g($[le].object),delete $[le];delete H[te]}delete r[A]}}function z(A){if(r[A.id]===void 0)return;const H=r[A.id];for(const te in H){const $=H[te];for(const le in $)g($[le].object),delete $[le];delete H[te]}delete r[A.id]}function P(A){for(const H in r){const te=r[H];if(te[A.id]===void 0)continue;const $=te[A.id];for(const le in $)g($[le].object),delete $[le];delete te[A.id]}}function U(){k(),u=!0,l!==a&&(l=a,f(l.object))}function k(){a.geometry=null,a.program=null,a.wireframe=!1}return{setup:d,reset:U,resetDefaultState:k,dispose:O,releaseStatesOfGeometry:z,releaseStatesOfProgram:P,initAttributes:E,enableAttribute:M,disableUnusedAttributes:L}}function vw(s,e,t){let r;function a(f){r=f}function l(f,g){s.drawArrays(r,f,g),t.update(g,r,1)}function u(f,g,v){v!==0&&(s.drawArraysInstanced(r,f,g,v),t.update(g,r,v))}function d(f,g,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(r,f,0,g,0,v);let x=0;for(let w=0;w<v;w++)x+=g[w];t.update(x,r,1)}function h(f,g,v,m){if(v===0)return;const x=e.get("WEBGL_multi_draw");if(x===null)for(let w=0;w<f.length;w++)u(f[w],g[w],m[w]);else{x.multiDrawArraysInstancedWEBGL(r,f,0,g,0,m,0,v);let w=0;for(let E=0;E<v;E++)w+=g[E]*m[E];t.update(w,r,1)}}this.setMode=a,this.render=l,this.renderInstances=u,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function xw(s,e,t,r){let a;function l(){if(a!==void 0)return a;if(e.has("EXT_texture_filter_anisotropic")===!0){const P=e.get("EXT_texture_filter_anisotropic");a=s.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else a=0;return a}function u(P){return!(P!==Yi&&r.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function d(P){const U=P===el&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(P!==Ir&&r.convert(P)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&P!==kr&&!U)}function h(P){if(P==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let f=t.precision!==void 0?t.precision:"highp";const g=h(f);g!==f&&(console.warn("THREE.WebGLRenderer:",f,"not supported, using",g,"instead."),f=g);const v=t.logarithmicDepthBuffer===!0,m=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),x=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),w=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),E=s.getParameter(s.MAX_TEXTURE_SIZE),M=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),S=s.getParameter(s.MAX_VERTEX_ATTRIBS),L=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),N=s.getParameter(s.MAX_VARYING_VECTORS),R=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),O=w>0,z=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:l,getMaxPrecision:h,textureFormatReadable:u,textureTypeReadable:d,precision:f,logarithmicDepthBuffer:v,reverseDepthBuffer:m,maxTextures:x,maxVertexTextures:w,maxTextureSize:E,maxCubemapSize:M,maxAttributes:S,maxVertexUniforms:L,maxVaryings:N,maxFragmentUniforms:R,vertexTextures:O,maxSamples:z}}function yw(s){const e=this;let t=null,r=0,a=!1,l=!1;const u=new cs,d=new xt,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(v,m){const x=v.length!==0||m||r!==0||a;return a=m,r=v.length,x},this.beginShadows=function(){l=!0,g(null)},this.endShadows=function(){l=!1},this.setGlobalState=function(v,m){t=g(v,m,0)},this.setState=function(v,m,x){const w=v.clippingPlanes,E=v.clipIntersection,M=v.clipShadows,S=s.get(v);if(!a||w===null||w.length===0||l&&!M)l?g(null):f();else{const L=l?0:r,N=L*4;let R=S.clippingState||null;h.value=R,R=g(w,m,N,x);for(let O=0;O!==N;++O)R[O]=t[O];S.clippingState=R,this.numIntersection=E?this.numPlanes:0,this.numPlanes+=L}};function f(){h.value!==t&&(h.value=t,h.needsUpdate=r>0),e.numPlanes=r,e.numIntersection=0}function g(v,m,x,w){const E=v!==null?v.length:0;let M=null;if(E!==0){if(M=h.value,w!==!0||M===null){const S=x+E*4,L=m.matrixWorldInverse;d.getNormalMatrix(L),(M===null||M.length<S)&&(M=new Float32Array(S));for(let N=0,R=x;N!==E;++N,R+=4)u.copy(v[N]).applyMatrix4(L,d),u.normal.toArray(M,R),M[R+3]=u.constant}h.value=M,h.needsUpdate=!0}return e.numPlanes=E,e.numIntersection=0,M}}function Sw(s){let e=new WeakMap;function t(u,d){return d===zh?u.mapping=Ya:d===Bh&&(u.mapping=$a),u}function r(u){if(u&&u.isTexture){const d=u.mapping;if(d===zh||d===Bh)if(e.has(u)){const h=e.get(u).texture;return t(h,u.mapping)}else{const h=u.image;if(h&&h.height>0){const f=new DS(h.height);return f.fromEquirectangularTexture(s,u),e.set(u,f),u.addEventListener("dispose",a),t(f.texture,u.mapping)}else return null}}return u}function a(u){const d=u.target;d.removeEventListener("dispose",a);const h=e.get(d);h!==void 0&&(e.delete(d),h.dispose())}function l(){e=new WeakMap}return{get:r,dispose:l}}class T_ extends w_{constructor(e=-1,t=1,r=1,a=-1,l=.1,u=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=r,this.bottom=a,this.near=l,this.far=u,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,r,a,l,u){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=r,this.view.offsetY=a,this.view.width=l,this.view.height=u,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),r=(this.right+this.left)/2,a=(this.top+this.bottom)/2;let l=r-e,u=r+e,d=a+t,h=a-t;if(this.view!==null&&this.view.enabled){const f=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;l+=f*this.view.offsetX,u=l+f*this.view.width,d-=g*this.view.offsetY,h=d-g*this.view.height}this.projectionMatrix.makeOrthographic(l,u,d,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Ha=4,q0=[.125,.215,.35,.446,.526,.582],Bs=20,mh=new T_,Z0=new yt;let gh=null,_h=0,vh=0,xh=!1;const Fs=(1+Math.sqrt(5))/2,La=1/Fs,Q0=[new q(-Fs,La,0),new q(Fs,La,0),new q(-La,0,Fs),new q(La,0,Fs),new q(0,Fs,-La),new q(0,Fs,La),new q(-1,1,-1),new q(1,1,-1),new q(-1,1,1),new q(1,1,1)];class J0{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,r=.1,a=100){gh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,r,a,l),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ng(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=tg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(gh,_h,vh),this._renderer.xr.enabled=xh,e.scissorTest=!1,wc(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ya||e.mapping===$a?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),gh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),vh=this._renderer.getActiveMipmapLevel(),xh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const r=t||this._allocateTargets();return this._textureToCubeUV(e,r),this._applyPMREM(r),this._cleanup(r),r}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,r={magFilter:cr,minFilter:cr,generateMipmaps:!1,type:el,format:Yi,colorSpace:eo,depthBuffer:!1},a=eg(e,t,r);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=eg(e,t,r);const{_lodMax:l}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Mw(l)),this._blurMaterial=ww(l,e,t)}return a}_compileMaterial(e){const t=new Ee(this._lodPlanes[0],e);this._renderer.compile(t,mh)}_sceneToCubeUV(e,t,r,a){const d=new Ci(90,1,t,r),h=[1,-1,1,1,1,1],f=[1,1,1,-1,-1,-1],g=this._renderer,v=g.autoClear,m=g.toneMapping;g.getClearColor(Z0),g.toneMapping=fs,g.autoClear=!1;const x=new qo({name:"PMREM.Background",side:ai,depthWrite:!1,depthTest:!1}),w=new Ee(new Re,x);let E=!1;const M=e.background;M?M.isColor&&(x.color.copy(M),e.background=null,E=!0):(x.color.copy(Z0),E=!0);for(let S=0;S<6;S++){const L=S%3;L===0?(d.up.set(0,h[S],0),d.lookAt(f[S],0,0)):L===1?(d.up.set(0,0,h[S]),d.lookAt(0,f[S],0)):(d.up.set(0,h[S],0),d.lookAt(0,0,f[S]));const N=this._cubeSize;wc(a,L*N,S>2?N:0,N,N),g.setRenderTarget(a),E&&g.render(w,d),g.render(e,d)}w.geometry.dispose(),w.material.dispose(),g.toneMapping=m,g.autoClear=v,e.background=M}_textureToCubeUV(e,t){const r=this._renderer,a=e.mapping===Ya||e.mapping===$a;a?(this._cubemapMaterial===null&&(this._cubemapMaterial=ng()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=tg());const l=a?this._cubemapMaterial:this._equirectMaterial,u=new Ee(this._lodPlanes[0],l),d=l.uniforms;d.envMap.value=e;const h=this._cubeSize;wc(t,0,0,3*h,2*h),r.setRenderTarget(t),r.render(u,mh)}_applyPMREM(e){const t=this._renderer,r=t.autoClear;t.autoClear=!1;const a=this._lodPlanes.length;for(let l=1;l<a;l++){const u=Math.sqrt(this._sigmas[l]*this._sigmas[l]-this._sigmas[l-1]*this._sigmas[l-1]),d=Q0[(a-l-1)%Q0.length];this._blur(e,l-1,l,u,d)}t.autoClear=r}_blur(e,t,r,a,l){const u=this._pingPongRenderTarget;this._halfBlur(e,u,t,r,a,"latitudinal",l),this._halfBlur(u,e,r,r,a,"longitudinal",l)}_halfBlur(e,t,r,a,l,u,d){const h=this._renderer,f=this._blurMaterial;u!=="latitudinal"&&u!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new Ee(this._lodPlanes[a],f),m=f.uniforms,x=this._sizeLods[r]-1,w=isFinite(l)?Math.PI/(2*x):2*Math.PI/(2*Bs-1),E=l/w,M=isFinite(l)?1+Math.floor(g*E):Bs;M>Bs&&console.warn(`sigmaRadians, ${l}, is too large and will clip, as it requested ${M} samples when the maximum is set to ${Bs}`);const S=[];let L=0;for(let P=0;P<Bs;++P){const U=P/E,k=Math.exp(-U*U/2);S.push(k),P===0?L+=k:P<M&&(L+=2*k)}for(let P=0;P<S.length;P++)S[P]=S[P]/L;m.envMap.value=e.texture,m.samples.value=M,m.weights.value=S,m.latitudinal.value=u==="latitudinal",d&&(m.poleAxis.value=d);const{_lodMax:N}=this;m.dTheta.value=w,m.mipInt.value=N-r;const R=this._sizeLods[a],O=3*R*(a>N-Ha?a-N+Ha:0),z=4*(this._cubeSize-R);wc(t,O,z,3*R,2*R),h.setRenderTarget(t),h.render(v,mh)}}function Mw(s){const e=[],t=[],r=[];let a=s;const l=s-Ha+1+q0.length;for(let u=0;u<l;u++){const d=Math.pow(2,a);t.push(d);let h=1/d;u>s-Ha?h=q0[u-s+Ha-1]:u===0&&(h=0),r.push(h);const f=1/(d-2),g=-f,v=1+f,m=[g,g,v,g,v,v,g,g,v,v,g,v],x=6,w=6,E=3,M=2,S=1,L=new Float32Array(E*w*x),N=new Float32Array(M*w*x),R=new Float32Array(S*w*x);for(let z=0;z<x;z++){const P=z%3*2/3-1,U=z>2?0:-1,k=[P,U,0,P+2/3,U,0,P+2/3,U+1,0,P,U,0,P+2/3,U+1,0,P,U+1,0];L.set(k,E*w*z),N.set(m,M*w*z);const A=[z,z,z,z,z,z];R.set(A,S*w*z)}const O=new oi;O.setAttribute("position",new qi(L,E)),O.setAttribute("uv",new qi(N,M)),O.setAttribute("faceIndex",new qi(R,S)),e.push(O),a>Ha&&a--}return{lodPlanes:e,sizeLods:t,sigmas:r}}function eg(s,e,t){const r=new Ys(s,e,t);return r.texture.mapping=su,r.texture.name="PMREM.cubeUv",r.scissorTest=!0,r}function wc(s,e,t,r,a){s.viewport.set(e,t,r,a),s.scissor.set(e,t,r,a)}function ww(s,e,t){const r=new Float32Array(Bs),a=new q(0,1,0);return new gs({name:"SphericalGaussianBlur",defines:{n:Bs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:r},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:a}},vertexShader:Ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function tg(){return new gs({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function ng(){return new gs({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ff(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hs,depthTest:!1,depthWrite:!1})}function Ff(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ew(s){let e=new WeakMap,t=null;function r(d){if(d&&d.isTexture){const h=d.mapping,f=h===zh||h===Bh,g=h===Ya||h===$a;if(f||g){let v=e.get(d);const m=v!==void 0?v.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==m)return t===null&&(t=new J0(s)),v=f?t.fromEquirectangular(d,v):t.fromCubemap(d,v),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),v.texture;if(v!==void 0)return v.texture;{const x=d.image;return f&&x&&x.height>0||g&&x&&a(x)?(t===null&&(t=new J0(s)),v=f?t.fromEquirectangular(d):t.fromCubemap(d),v.texture.pmremVersion=d.pmremVersion,e.set(d,v),d.addEventListener("dispose",l),v.texture):null}}}return d}function a(d){let h=0;const f=6;for(let g=0;g<f;g++)d[g]!==void 0&&h++;return h===f}function l(d){const h=d.target;h.removeEventListener("dispose",l);const f=e.get(h);f!==void 0&&(e.delete(h),f.dispose())}function u(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:r,dispose:u}}function bw(s){const e={};function t(r){if(e[r]!==void 0)return e[r];let a;switch(r){case"WEBGL_depth_texture":a=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":a=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":a=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":a=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:a=s.getExtension(r)}return e[r]=a,a}return{has:function(r){return t(r)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(r){const a=t(r);return a===null&&Vo("THREE.WebGLRenderer: "+r+" extension not supported."),a}}}function Tw(s,e,t,r){const a={},l=new WeakMap;function u(v){const m=v.target;m.index!==null&&e.remove(m.index);for(const w in m.attributes)e.remove(m.attributes[w]);for(const w in m.morphAttributes){const E=m.morphAttributes[w];for(let M=0,S=E.length;M<S;M++)e.remove(E[M])}m.removeEventListener("dispose",u),delete a[m.id];const x=l.get(m);x&&(e.remove(x),l.delete(m)),r.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,t.memory.geometries--}function d(v,m){return a[m.id]===!0||(m.addEventListener("dispose",u),a[m.id]=!0,t.memory.geometries++),m}function h(v){const m=v.attributes;for(const w in m)e.update(m[w],s.ARRAY_BUFFER);const x=v.morphAttributes;for(const w in x){const E=x[w];for(let M=0,S=E.length;M<S;M++)e.update(E[M],s.ARRAY_BUFFER)}}function f(v){const m=[],x=v.index,w=v.attributes.position;let E=0;if(x!==null){const L=x.array;E=x.version;for(let N=0,R=L.length;N<R;N+=3){const O=L[N+0],z=L[N+1],P=L[N+2];m.push(O,z,z,P,P,O)}}else if(w!==void 0){const L=w.array;E=w.version;for(let N=0,R=L.length/3-1;N<R;N+=3){const O=N+0,z=N+1,P=N+2;m.push(O,z,z,P,P,O)}}else return;const M=new(g_(m)?S_:y_)(m,1);M.version=E;const S=l.get(v);S&&e.remove(S),l.set(v,M)}function g(v){const m=l.get(v);if(m){const x=v.index;x!==null&&m.version<x.version&&f(v)}else f(v);return l.get(v)}return{get:d,update:h,getWireframeAttribute:g}}function Aw(s,e,t){let r;function a(m){r=m}let l,u;function d(m){l=m.type,u=m.bytesPerElement}function h(m,x){s.drawElements(r,x,l,m*u),t.update(x,r,1)}function f(m,x,w){w!==0&&(s.drawElementsInstanced(r,x,l,m*u,w),t.update(x,r,w))}function g(m,x,w){if(w===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(r,x,0,l,m,0,w);let M=0;for(let S=0;S<w;S++)M+=x[S];t.update(M,r,1)}function v(m,x,w,E){if(w===0)return;const M=e.get("WEBGL_multi_draw");if(M===null)for(let S=0;S<m.length;S++)f(m[S]/u,x[S],E[S]);else{M.multiDrawElementsInstancedWEBGL(r,x,0,l,m,0,E,0,w);let S=0;for(let L=0;L<w;L++)S+=x[L]*E[L];t.update(S,r,1)}}this.setMode=a,this.setIndex=d,this.render=h,this.renderInstances=f,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function Cw(s){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function r(l,u,d){switch(t.calls++,u){case s.TRIANGLES:t.triangles+=d*(l/3);break;case s.LINES:t.lines+=d*(l/2);break;case s.LINE_STRIP:t.lines+=d*(l-1);break;case s.LINE_LOOP:t.lines+=d*l;break;case s.POINTS:t.points+=d*l;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",u);break}}function a(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:a,update:r}}function Rw(s,e,t){const r=new WeakMap,a=new an;function l(u,d,h){const f=u.morphTargetInfluences,g=d.morphAttributes.position||d.morphAttributes.normal||d.morphAttributes.color,v=g!==void 0?g.length:0;let m=r.get(d);if(m===void 0||m.count!==v){let A=function(){U.dispose(),r.delete(d),d.removeEventListener("dispose",A)};var x=A;m!==void 0&&m.texture.dispose();const w=d.morphAttributes.position!==void 0,E=d.morphAttributes.normal!==void 0,M=d.morphAttributes.color!==void 0,S=d.morphAttributes.position||[],L=d.morphAttributes.normal||[],N=d.morphAttributes.color||[];let R=0;w===!0&&(R=1),E===!0&&(R=2),M===!0&&(R=3);let O=d.attributes.position.count*R,z=1;O>e.maxTextureSize&&(z=Math.ceil(O/e.maxTextureSize),O=e.maxTextureSize);const P=new Float32Array(O*z*4*v),U=new v_(P,O,z,v);U.type=kr,U.needsUpdate=!0;const k=R*4;for(let H=0;H<v;H++){const te=S[H],$=L[H],le=N[H],de=O*z*4*H;for(let oe=0;oe<te.count;oe++){const he=oe*k;w===!0&&(a.fromBufferAttribute(te,oe),P[de+he+0]=a.x,P[de+he+1]=a.y,P[de+he+2]=a.z,P[de+he+3]=0),E===!0&&(a.fromBufferAttribute($,oe),P[de+he+4]=a.x,P[de+he+5]=a.y,P[de+he+6]=a.z,P[de+he+7]=0),M===!0&&(a.fromBufferAttribute(le,oe),P[de+he+8]=a.x,P[de+he+9]=a.y,P[de+he+10]=a.z,P[de+he+11]=le.itemSize===4?a.w:1)}}m={count:v,texture:U,size:new ot(O,z)},r.set(d,m),d.addEventListener("dispose",A)}if(u.isInstancedMesh===!0&&u.morphTexture!==null)h.getUniforms().setValue(s,"morphTexture",u.morphTexture,t);else{let w=0;for(let M=0;M<f.length;M++)w+=f[M];const E=d.morphTargetsRelative?1:1-w;h.getUniforms().setValue(s,"morphTargetBaseInfluence",E),h.getUniforms().setValue(s,"morphTargetInfluences",f)}h.getUniforms().setValue(s,"morphTargetsTexture",m.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",m.size)}return{update:l}}function Pw(s,e,t,r){let a=new WeakMap;function l(h){const f=r.render.frame,g=h.geometry,v=e.get(h,g);if(a.get(v)!==f&&(e.update(v),a.set(v,f)),h.isInstancedMesh&&(h.hasEventListener("dispose",d)===!1&&h.addEventListener("dispose",d),a.get(h)!==f&&(t.update(h.instanceMatrix,s.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,s.ARRAY_BUFFER),a.set(h,f))),h.isSkinnedMesh){const m=h.skeleton;a.get(m)!==f&&(m.update(),a.set(m,f))}return v}function u(){a=new WeakMap}function d(h){const f=h.target;f.removeEventListener("dispose",d),t.remove(f.instanceMatrix),f.instanceColor!==null&&t.remove(f.instanceColor)}return{update:l,dispose:u}}class A_ extends qn{constructor(e,t,r,a,l,u,d,h,f,g=Va){if(g!==Va&&g!==Qa)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");r===void 0&&g===Va&&(r=Ks),r===void 0&&g===Qa&&(r=Za),super(null,a,l,u,d,h,g,r,f),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=d!==void 0?d:$i,this.minFilter=h!==void 0?h:$i,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const C_=new qn,ig=new A_(1,1),R_=new v_,P_=new gS,k_=new E_,rg=[],sg=[],ag=new Float32Array(16),og=new Float32Array(9),lg=new Float32Array(4);function to(s,e,t){const r=s[0];if(r<=0||r>0)return s;const a=e*t;let l=rg[a];if(l===void 0&&(l=new Float32Array(a),rg[a]=l),e!==0){r.toArray(l,0);for(let u=1,d=0;u!==e;++u)d+=t,s[u].toArray(l,d)}return l}function vn(s,e){if(s.length!==e.length)return!1;for(let t=0,r=s.length;t<r;t++)if(s[t]!==e[t])return!1;return!0}function xn(s,e){for(let t=0,r=e.length;t<r;t++)s[t]=e[t]}function cu(s,e){let t=sg[e];t===void 0&&(t=new Int32Array(e),sg[e]=t);for(let r=0;r!==e;++r)t[r]=s.allocateTextureUnit();return t}function kw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Dw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2fv(this.addr,e),xn(t,e)}}function Lw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(vn(t,e))return;s.uniform3fv(this.addr,e),xn(t,e)}}function Nw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4fv(this.addr,e),xn(t,e)}}function Iw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(vn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,r))return;lg.set(r),s.uniformMatrix2fv(this.addr,!1,lg),xn(t,r)}}function Uw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(vn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,r))return;og.set(r),s.uniformMatrix3fv(this.addr,!1,og),xn(t,r)}}function Fw(s,e){const t=this.cache,r=e.elements;if(r===void 0){if(vn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),xn(t,e)}else{if(vn(t,r))return;ag.set(r),s.uniformMatrix4fv(this.addr,!1,ag),xn(t,r)}}function Ow(s,e){const t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function zw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2iv(this.addr,e),xn(t,e)}}function Bw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;s.uniform3iv(this.addr,e),xn(t,e)}}function Hw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4iv(this.addr,e),xn(t,e)}}function Gw(s,e){const t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function jw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(vn(t,e))return;s.uniform2uiv(this.addr,e),xn(t,e)}}function Vw(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(vn(t,e))return;s.uniform3uiv(this.addr,e),xn(t,e)}}function Ww(s,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(vn(t,e))return;s.uniform4uiv(this.addr,e),xn(t,e)}}function Xw(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a);let l;this.type===s.SAMPLER_2D_SHADOW?(ig.compareFunction=m_,l=ig):l=C_,t.setTexture2D(e||l,a)}function Kw(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture3D(e||P_,a)}function Yw(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTextureCube(e||k_,a)}function $w(s,e,t){const r=this.cache,a=t.allocateTextureUnit();r[0]!==a&&(s.uniform1i(this.addr,a),r[0]=a),t.setTexture2DArray(e||R_,a)}function qw(s){switch(s){case 5126:return kw;case 35664:return Dw;case 35665:return Lw;case 35666:return Nw;case 35674:return Iw;case 35675:return Uw;case 35676:return Fw;case 5124:case 35670:return Ow;case 35667:case 35671:return zw;case 35668:case 35672:return Bw;case 35669:case 35673:return Hw;case 5125:return Gw;case 36294:return jw;case 36295:return Vw;case 36296:return Ww;case 35678:case 36198:case 36298:case 36306:case 35682:return Xw;case 35679:case 36299:case 36307:return Kw;case 35680:case 36300:case 36308:case 36293:return Yw;case 36289:case 36303:case 36311:case 36292:return $w}}function Zw(s,e){s.uniform1fv(this.addr,e)}function Qw(s,e){const t=to(e,this.size,2);s.uniform2fv(this.addr,t)}function Jw(s,e){const t=to(e,this.size,3);s.uniform3fv(this.addr,t)}function eE(s,e){const t=to(e,this.size,4);s.uniform4fv(this.addr,t)}function tE(s,e){const t=to(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function nE(s,e){const t=to(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function iE(s,e){const t=to(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function rE(s,e){s.uniform1iv(this.addr,e)}function sE(s,e){s.uniform2iv(this.addr,e)}function aE(s,e){s.uniform3iv(this.addr,e)}function oE(s,e){s.uniform4iv(this.addr,e)}function lE(s,e){s.uniform1uiv(this.addr,e)}function cE(s,e){s.uniform2uiv(this.addr,e)}function uE(s,e){s.uniform3uiv(this.addr,e)}function dE(s,e){s.uniform4uiv(this.addr,e)}function hE(s,e,t){const r=this.cache,a=e.length,l=cu(t,a);vn(r,l)||(s.uniform1iv(this.addr,l),xn(r,l));for(let u=0;u!==a;++u)t.setTexture2D(e[u]||C_,l[u])}function fE(s,e,t){const r=this.cache,a=e.length,l=cu(t,a);vn(r,l)||(s.uniform1iv(this.addr,l),xn(r,l));for(let u=0;u!==a;++u)t.setTexture3D(e[u]||P_,l[u])}function pE(s,e,t){const r=this.cache,a=e.length,l=cu(t,a);vn(r,l)||(s.uniform1iv(this.addr,l),xn(r,l));for(let u=0;u!==a;++u)t.setTextureCube(e[u]||k_,l[u])}function mE(s,e,t){const r=this.cache,a=e.length,l=cu(t,a);vn(r,l)||(s.uniform1iv(this.addr,l),xn(r,l));for(let u=0;u!==a;++u)t.setTexture2DArray(e[u]||R_,l[u])}function gE(s){switch(s){case 5126:return Zw;case 35664:return Qw;case 35665:return Jw;case 35666:return eE;case 35674:return tE;case 35675:return nE;case 35676:return iE;case 5124:case 35670:return rE;case 35667:case 35671:return sE;case 35668:case 35672:return aE;case 35669:case 35673:return oE;case 5125:return lE;case 36294:return cE;case 36295:return uE;case 36296:return dE;case 35678:case 36198:case 36298:case 36306:case 35682:return hE;case 35679:case 36299:case 36307:return fE;case 35680:case 36300:case 36308:case 36293:return pE;case 36289:case 36303:case 36311:case 36292:return mE}}class _E{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.setValue=qw(t.type)}}class vE{constructor(e,t,r){this.id=e,this.addr=r,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=gE(t.type)}}class xE{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,r){const a=this.seq;for(let l=0,u=a.length;l!==u;++l){const d=a[l];d.setValue(e,t[d.id],r)}}}const yh=/(\w+)(\])?(\[|\.)?/g;function cg(s,e){s.seq.push(e),s.map[e.id]=e}function yE(s,e,t){const r=s.name,a=r.length;for(yh.lastIndex=0;;){const l=yh.exec(r),u=yh.lastIndex;let d=l[1];const h=l[2]==="]",f=l[3];if(h&&(d=d|0),f===void 0||f==="["&&u+2===a){cg(t,f===void 0?new _E(d,s,e):new vE(d,s,e));break}else{let v=t.map[d];v===void 0&&(v=new xE(d),cg(t,v)),t=v}}}class Gc{constructor(e,t){this.seq=[],this.map={};const r=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<r;++a){const l=e.getActiveUniform(t,a),u=e.getUniformLocation(t,l.name);yE(l,u,this)}}setValue(e,t,r,a){const l=this.map[t];l!==void 0&&l.setValue(e,r,a)}setOptional(e,t,r){const a=t[r];a!==void 0&&this.setValue(e,r,a)}static upload(e,t,r,a){for(let l=0,u=t.length;l!==u;++l){const d=t[l],h=r[d.id];h.needsUpdate!==!1&&d.setValue(e,h.value,a)}}static seqWithValue(e,t){const r=[];for(let a=0,l=e.length;a!==l;++a){const u=e[a];u.id in t&&r.push(u)}return r}}function ug(s,e,t){const r=s.createShader(e);return s.shaderSource(r,t),s.compileShader(r),r}const SE=37297;let ME=0;function wE(s,e){const t=s.split(`
`),r=[],a=Math.max(e-6,0),l=Math.min(e+6,t.length);for(let u=a;u<l;u++){const d=u+1;r.push(`${d===e?">":" "} ${d}: ${t[u]}`)}return r.join(`
`)}const dg=new xt;function EE(s){It._getMatrix(dg,It.workingColorSpace,s);const e=`mat3( ${dg.elements.map(t=>t.toFixed(4))} )`;switch(It.getTransfer(s)){case au:return[e,"LinearTransferOETF"];case Vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[e,"LinearTransferOETF"]}}function hg(s,e,t){const r=s.getShaderParameter(e,s.COMPILE_STATUS),a=s.getShaderInfoLog(e).trim();if(r&&a==="")return"";const l=/ERROR: 0:(\d+)/.exec(a);if(l){const u=parseInt(l[1]);return t.toUpperCase()+`

`+a+`

`+wE(s.getShaderSource(e),u)}else return a}function bE(s,e){const t=EE(e);return[`vec4 ${s}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function TE(s,e){let t;switch(e){case jy:t="Linear";break;case Vy:t="Reinhard";break;case Wy:t="Cineon";break;case n_:t="ACESFilmic";break;case Ky:t="AgX";break;case Yy:t="Neutral";break;case Xy:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ec=new q;function AE(){It.getLuminanceCoefficients(Ec);const s=Ec.x.toFixed(4),e=Ec.y.toFixed(4),t=Ec.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function CE(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Wo).join(`
`)}function RE(s){const e=[];for(const t in s){const r=s[t];r!==!1&&e.push("#define "+t+" "+r)}return e.join(`
`)}function PE(s,e){const t={},r=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let a=0;a<r;a++){const l=s.getActiveAttrib(e,a),u=l.name;let d=1;l.type===s.FLOAT_MAT2&&(d=2),l.type===s.FLOAT_MAT3&&(d=3),l.type===s.FLOAT_MAT4&&(d=4),t[u]={type:l.type,location:s.getAttribLocation(e,u),locationSize:d}}return t}function Wo(s){return s!==""}function fg(s,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function pg(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const kE=/^[ \t]*#include +<([\w\d./]+)>/gm;function _f(s){return s.replace(kE,LE)}const DE=new Map;function LE(s,e){let t=Et[e];if(t===void 0){const r=DE.get(e);if(r!==void 0)t=Et[r],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,r);else throw new Error("Can not resolve #include <"+e+">")}return _f(t)}const NE=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function mg(s){return s.replace(NE,IE)}function IE(s,e,t,r){let a="";for(let l=parseInt(e);l<parseInt(t);l++)a+=r.replace(/\[\s*i\s*\]/g,"[ "+l+" ]").replace(/UNROLLED_LOOP_INDEX/g,l);return a}function gg(s){let e=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function UE(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Jg?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===e_?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===br&&(e="SHADOWMAP_TYPE_VSM"),e}function FE(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ya:case $a:e="ENVMAP_TYPE_CUBE";break;case su:e="ENVMAP_TYPE_CUBE_UV";break}return e}function OE(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case $a:e="ENVMAP_MODE_REFRACTION";break}return e}function zE(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case t_:e="ENVMAP_BLENDING_MULTIPLY";break;case Hy:e="ENVMAP_BLENDING_MIX";break;case Gy:e="ENVMAP_BLENDING_ADD";break}return e}function BE(s){const e=s.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,r=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:r,maxMip:t}}function HE(s,e,t,r){const a=s.getContext(),l=t.defines;let u=t.vertexShader,d=t.fragmentShader;const h=UE(t),f=FE(t),g=OE(t),v=zE(t),m=BE(t),x=CE(t),w=RE(l),E=a.createProgram();let M,S,L=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(M=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Wo).join(`
`),M.length>0&&(M+=`
`),S=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w].filter(Wo).join(`
`),S.length>0&&(S+=`
`)):(M=[gg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+g:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Wo).join(`
`),S=[gg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,w,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+f:"",t.envMap?"#define "+g:"",t.envMap?"#define "+v:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+h:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==fs?"#define TONE_MAPPING":"",t.toneMapping!==fs?Et.tonemapping_pars_fragment:"",t.toneMapping!==fs?TE("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Et.colorspace_pars_fragment,bE("linearToOutputTexel",t.outputColorSpace),AE(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Wo).join(`
`)),u=_f(u),u=fg(u,t),u=pg(u,t),d=_f(d),d=fg(d,t),d=pg(d,t),u=mg(u),d=mg(d),t.isRawShaderMaterial!==!0&&(L=`#version 300 es
`,M=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+M,S=["#define varying in",t.glslVersion===R0?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===R0?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+S);const N=L+M+u,R=L+S+d,O=ug(a,a.VERTEX_SHADER,N),z=ug(a,a.FRAGMENT_SHADER,R);a.attachShader(E,O),a.attachShader(E,z),t.index0AttributeName!==void 0?a.bindAttribLocation(E,0,t.index0AttributeName):t.morphTargets===!0&&a.bindAttribLocation(E,0,"position"),a.linkProgram(E);function P(H){if(s.debug.checkShaderErrors){const te=a.getProgramInfoLog(E).trim(),$=a.getShaderInfoLog(O).trim(),le=a.getShaderInfoLog(z).trim();let de=!0,oe=!0;if(a.getProgramParameter(E,a.LINK_STATUS)===!1)if(de=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(a,E,O,z);else{const he=hg(a,O,"vertex"),j=hg(a,z,"fragment");console.error("THREE.WebGLProgram: Shader Error "+a.getError()+" - VALIDATE_STATUS "+a.getProgramParameter(E,a.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+te+`
`+he+`
`+j)}else te!==""?console.warn("THREE.WebGLProgram: Program Info Log:",te):($===""||le==="")&&(oe=!1);oe&&(H.diagnostics={runnable:de,programLog:te,vertexShader:{log:$,prefix:M},fragmentShader:{log:le,prefix:S}})}a.deleteShader(O),a.deleteShader(z),U=new Gc(a,E),k=PE(a,E)}let U;this.getUniforms=function(){return U===void 0&&P(this),U};let k;this.getAttributes=function(){return k===void 0&&P(this),k};let A=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=a.getProgramParameter(E,SE)),A},this.destroy=function(){r.releaseStatesOfProgram(this),a.deleteProgram(E),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ME++,this.cacheKey=e,this.usedTimes=1,this.program=E,this.vertexShader=O,this.fragmentShader=z,this}let GE=0;class jE{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,r=e.fragmentShader,a=this._getShaderStage(t),l=this._getShaderStage(r),u=this._getShaderCacheForMaterial(e);return u.has(a)===!1&&(u.add(a),a.usedTimes++),u.has(l)===!1&&(u.add(l),l.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const r of t)r.usedTimes--,r.usedTimes===0&&this.shaderCache.delete(r.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let r=t.get(e);return r===void 0&&(r=new Set,t.set(e,r)),r}_getShaderStage(e){const t=this.shaderCache;let r=t.get(e);return r===void 0&&(r=new VE(e),t.set(e,r)),r}}class VE{constructor(e){this.id=GE++,this.code=e,this.usedTimes=0}}function WE(s,e,t,r,a,l,u){const d=new If,h=new jE,f=new Set,g=[],v=a.logarithmicDepthBuffer,m=a.vertexTextures;let x=a.precision;const w={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function E(k){return f.add(k),k===0?"uv":`uv${k}`}function M(k,A,H,te,$){const le=te.fog,de=$.geometry,oe=k.isMeshStandardMaterial?te.environment:null,he=(k.isMeshStandardMaterial?t:e).get(k.envMap||oe),j=he&&he.mapping===su?he.image.height:null,ue=w[k.type];k.precision!==null&&(x=a.getMaxPrecision(k.precision),x!==k.precision&&console.warn("THREE.WebGLProgram.getParameters:",k.precision,"not supported, using",x,"instead."));const ae=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,B=ae!==void 0?ae.length:0;let ie=0;de.morphAttributes.position!==void 0&&(ie=1),de.morphAttributes.normal!==void 0&&(ie=2),de.morphAttributes.color!==void 0&&(ie=3);let Fe,ee,me,be;if(ue){const Dt=sr[ue];Fe=Dt.vertexShader,ee=Dt.fragmentShader}else Fe=k.vertexShader,ee=k.fragmentShader,h.update(k),me=h.getVertexShaderID(k),be=h.getFragmentShaderID(k);const Se=s.getRenderTarget(),Pe=s.state.buffers.depth.getReversed(),He=$.isInstancedMesh===!0,it=$.isBatchedMesh===!0,Ht=!!k.map,At=!!k.matcap,Gt=!!he,K=!!k.aoMap,yn=!!k.lightMap,mt=!!k.bumpMap,St=!!k.normalMap,et=!!k.displacementMap,Ut=!!k.emissiveMap,Je=!!k.metalnessMap,I=!!k.roughnessMap,T=k.anisotropy>0,J=k.clearcoat>0,pe=k.dispersion>0,ve=k.iridescence>0,ge=k.sheen>0,Ke=k.transmission>0,ke=T&&!!k.anisotropyMap,Ie=J&&!!k.clearcoatMap,gt=J&&!!k.clearcoatNormalMap,we=J&&!!k.clearcoatRoughnessMap,Ve=ve&&!!k.iridescenceMap,Oe=ve&&!!k.iridescenceThicknessMap,rt=ge&&!!k.sheenColorMap,Ge=ge&&!!k.sheenRoughnessMap,Mt=!!k.specularMap,lt=!!k.specularColorMap,Tt=!!k.specularIntensityMap,W=Ke&&!!k.transmissionMap,De=Ke&&!!k.thicknessMap,ce=!!k.gradientMap,_e=!!k.alphaMap,Ue=k.alphaTest>0,Le=!!k.alphaHash,ct=!!k.extensions;let zt=fs;k.toneMapped&&(Se===null||Se.isXRRenderTarget===!0)&&(zt=s.toneMapping);const on={shaderID:ue,shaderType:k.type,shaderName:k.name,vertexShader:Fe,fragmentShader:ee,defines:k.defines,customVertexShaderID:me,customFragmentShaderID:be,isRawShaderMaterial:k.isRawShaderMaterial===!0,glslVersion:k.glslVersion,precision:x,batching:it,batchingColor:it&&$._colorsTexture!==null,instancing:He,instancingColor:He&&$.instanceColor!==null,instancingMorph:He&&$.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Se===null?s.outputColorSpace:Se.isXRRenderTarget===!0?Se.texture.colorSpace:eo,alphaToCoverage:!!k.alphaToCoverage,map:Ht,matcap:At,envMap:Gt,envMapMode:Gt&&he.mapping,envMapCubeUVHeight:j,aoMap:K,lightMap:yn,bumpMap:mt,normalMap:St,displacementMap:m&&et,emissiveMap:Ut,normalMapObjectSpace:St&&k.normalMapType===Qy,normalMapTangentSpace:St&&k.normalMapType===p_,metalnessMap:Je,roughnessMap:I,anisotropy:T,anisotropyMap:ke,clearcoat:J,clearcoatMap:Ie,clearcoatNormalMap:gt,clearcoatRoughnessMap:we,dispersion:pe,iridescence:ve,iridescenceMap:Ve,iridescenceThicknessMap:Oe,sheen:ge,sheenColorMap:rt,sheenRoughnessMap:Ge,specularMap:Mt,specularColorMap:lt,specularIntensityMap:Tt,transmission:Ke,transmissionMap:W,thicknessMap:De,gradientMap:ce,opaque:k.transparent===!1&&k.blending===ja&&k.alphaToCoverage===!1,alphaMap:_e,alphaTest:Ue,alphaHash:Le,combine:k.combine,mapUv:Ht&&E(k.map.channel),aoMapUv:K&&E(k.aoMap.channel),lightMapUv:yn&&E(k.lightMap.channel),bumpMapUv:mt&&E(k.bumpMap.channel),normalMapUv:St&&E(k.normalMap.channel),displacementMapUv:et&&E(k.displacementMap.channel),emissiveMapUv:Ut&&E(k.emissiveMap.channel),metalnessMapUv:Je&&E(k.metalnessMap.channel),roughnessMapUv:I&&E(k.roughnessMap.channel),anisotropyMapUv:ke&&E(k.anisotropyMap.channel),clearcoatMapUv:Ie&&E(k.clearcoatMap.channel),clearcoatNormalMapUv:gt&&E(k.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:we&&E(k.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&E(k.iridescenceMap.channel),iridescenceThicknessMapUv:Oe&&E(k.iridescenceThicknessMap.channel),sheenColorMapUv:rt&&E(k.sheenColorMap.channel),sheenRoughnessMapUv:Ge&&E(k.sheenRoughnessMap.channel),specularMapUv:Mt&&E(k.specularMap.channel),specularColorMapUv:lt&&E(k.specularColorMap.channel),specularIntensityMapUv:Tt&&E(k.specularIntensityMap.channel),transmissionMapUv:W&&E(k.transmissionMap.channel),thicknessMapUv:De&&E(k.thicknessMap.channel),alphaMapUv:_e&&E(k.alphaMap.channel),vertexTangents:!!de.attributes.tangent&&(St||T),vertexColors:k.vertexColors,vertexAlphas:k.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,pointsUvs:$.isPoints===!0&&!!de.attributes.uv&&(Ht||_e),fog:!!le,useFog:k.fog===!0,fogExp2:!!le&&le.isFogExp2,flatShading:k.flatShading===!0,sizeAttenuation:k.sizeAttenuation===!0,logarithmicDepthBuffer:v,reverseDepthBuffer:Pe,skinning:$.isSkinnedMesh===!0,morphTargets:de.morphAttributes.position!==void 0,morphNormals:de.morphAttributes.normal!==void 0,morphColors:de.morphAttributes.color!==void 0,morphTargetsCount:B,morphTextureStride:ie,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:k.dithering,shadowMapEnabled:s.shadowMap.enabled&&H.length>0,shadowMapType:s.shadowMap.type,toneMapping:zt,decodeVideoTexture:Ht&&k.map.isVideoTexture===!0&&It.getTransfer(k.map.colorSpace)===Vt,decodeVideoTextureEmissive:Ut&&k.emissiveMap.isVideoTexture===!0&&It.getTransfer(k.emissiveMap.colorSpace)===Vt,premultipliedAlpha:k.premultipliedAlpha,doubleSided:k.side===Ki,flipSided:k.side===ai,useDepthPacking:k.depthPacking>=0,depthPacking:k.depthPacking||0,index0AttributeName:k.index0AttributeName,extensionClipCullDistance:ct&&k.extensions.clipCullDistance===!0&&r.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ct&&k.extensions.multiDraw===!0||it)&&r.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:r.has("KHR_parallel_shader_compile"),customProgramCacheKey:k.customProgramCacheKey()};return on.vertexUv1s=f.has(1),on.vertexUv2s=f.has(2),on.vertexUv3s=f.has(3),f.clear(),on}function S(k){const A=[];if(k.shaderID?A.push(k.shaderID):(A.push(k.customVertexShaderID),A.push(k.customFragmentShaderID)),k.defines!==void 0)for(const H in k.defines)A.push(H),A.push(k.defines[H]);return k.isRawShaderMaterial===!1&&(L(A,k),N(A,k),A.push(s.outputColorSpace)),A.push(k.customProgramCacheKey),A.join()}function L(k,A){k.push(A.precision),k.push(A.outputColorSpace),k.push(A.envMapMode),k.push(A.envMapCubeUVHeight),k.push(A.mapUv),k.push(A.alphaMapUv),k.push(A.lightMapUv),k.push(A.aoMapUv),k.push(A.bumpMapUv),k.push(A.normalMapUv),k.push(A.displacementMapUv),k.push(A.emissiveMapUv),k.push(A.metalnessMapUv),k.push(A.roughnessMapUv),k.push(A.anisotropyMapUv),k.push(A.clearcoatMapUv),k.push(A.clearcoatNormalMapUv),k.push(A.clearcoatRoughnessMapUv),k.push(A.iridescenceMapUv),k.push(A.iridescenceThicknessMapUv),k.push(A.sheenColorMapUv),k.push(A.sheenRoughnessMapUv),k.push(A.specularMapUv),k.push(A.specularColorMapUv),k.push(A.specularIntensityMapUv),k.push(A.transmissionMapUv),k.push(A.thicknessMapUv),k.push(A.combine),k.push(A.fogExp2),k.push(A.sizeAttenuation),k.push(A.morphTargetsCount),k.push(A.morphAttributeCount),k.push(A.numDirLights),k.push(A.numPointLights),k.push(A.numSpotLights),k.push(A.numSpotLightMaps),k.push(A.numHemiLights),k.push(A.numRectAreaLights),k.push(A.numDirLightShadows),k.push(A.numPointLightShadows),k.push(A.numSpotLightShadows),k.push(A.numSpotLightShadowsWithMaps),k.push(A.numLightProbes),k.push(A.shadowMapType),k.push(A.toneMapping),k.push(A.numClippingPlanes),k.push(A.numClipIntersection),k.push(A.depthPacking)}function N(k,A){d.disableAll(),A.supportsVertexTextures&&d.enable(0),A.instancing&&d.enable(1),A.instancingColor&&d.enable(2),A.instancingMorph&&d.enable(3),A.matcap&&d.enable(4),A.envMap&&d.enable(5),A.normalMapObjectSpace&&d.enable(6),A.normalMapTangentSpace&&d.enable(7),A.clearcoat&&d.enable(8),A.iridescence&&d.enable(9),A.alphaTest&&d.enable(10),A.vertexColors&&d.enable(11),A.vertexAlphas&&d.enable(12),A.vertexUv1s&&d.enable(13),A.vertexUv2s&&d.enable(14),A.vertexUv3s&&d.enable(15),A.vertexTangents&&d.enable(16),A.anisotropy&&d.enable(17),A.alphaHash&&d.enable(18),A.batching&&d.enable(19),A.dispersion&&d.enable(20),A.batchingColor&&d.enable(21),k.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reverseDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),k.push(d.mask)}function R(k){const A=w[k.type];let H;if(A){const te=sr[A];H=CS.clone(te.uniforms)}else H=k.uniforms;return H}function O(k,A){let H;for(let te=0,$=g.length;te<$;te++){const le=g[te];if(le.cacheKey===A){H=le,++H.usedTimes;break}}return H===void 0&&(H=new HE(s,A,k,l),g.push(H)),H}function z(k){if(--k.usedTimes===0){const A=g.indexOf(k);g[A]=g[g.length-1],g.pop(),k.destroy()}}function P(k){h.remove(k)}function U(){h.dispose()}return{getParameters:M,getProgramCacheKey:S,getUniforms:R,acquireProgram:O,releaseProgram:z,releaseShaderCache:P,programs:g,dispose:U}}function XE(){let s=new WeakMap;function e(u){return s.has(u)}function t(u){let d=s.get(u);return d===void 0&&(d={},s.set(u,d)),d}function r(u){s.delete(u)}function a(u,d,h){s.get(u)[d]=h}function l(){s=new WeakMap}return{has:e,get:t,remove:r,update:a,dispose:l}}function KE(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function _g(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function vg(){const s=[];let e=0;const t=[],r=[],a=[];function l(){e=0,t.length=0,r.length=0,a.length=0}function u(v,m,x,w,E,M){let S=s[e];return S===void 0?(S={id:v.id,object:v,geometry:m,material:x,groupOrder:w,renderOrder:v.renderOrder,z:E,group:M},s[e]=S):(S.id=v.id,S.object=v,S.geometry=m,S.material=x,S.groupOrder=w,S.renderOrder=v.renderOrder,S.z=E,S.group=M),e++,S}function d(v,m,x,w,E,M){const S=u(v,m,x,w,E,M);x.transmission>0?r.push(S):x.transparent===!0?a.push(S):t.push(S)}function h(v,m,x,w,E,M){const S=u(v,m,x,w,E,M);x.transmission>0?r.unshift(S):x.transparent===!0?a.unshift(S):t.unshift(S)}function f(v,m){t.length>1&&t.sort(v||KE),r.length>1&&r.sort(m||_g),a.length>1&&a.sort(m||_g)}function g(){for(let v=e,m=s.length;v<m;v++){const x=s[v];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:t,transmissive:r,transparent:a,init:l,push:d,unshift:h,finish:g,sort:f}}function YE(){let s=new WeakMap;function e(r,a){const l=s.get(r);let u;return l===void 0?(u=new vg,s.set(r,[u])):a>=l.length?(u=new vg,l.push(u)):u=l[a],u}function t(){s=new WeakMap}return{get:e,dispose:t}}function $E(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new q,color:new yt};break;case"SpotLight":t={position:new q,direction:new q,color:new yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new yt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new yt,groundColor:new yt};break;case"RectAreaLight":t={color:new yt,position:new q,halfWidth:new q,halfHeight:new q};break}return s[e.id]=t,t}}}function qE(){const s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ot,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}let ZE=0;function QE(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function JE(s){const e=new $E,t=qE(),r={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let f=0;f<9;f++)r.probe.push(new q);const a=new q,l=new Jt,u=new Jt;function d(f){let g=0,v=0,m=0;for(let k=0;k<9;k++)r.probe[k].set(0,0,0);let x=0,w=0,E=0,M=0,S=0,L=0,N=0,R=0,O=0,z=0,P=0;f.sort(QE);for(let k=0,A=f.length;k<A;k++){const H=f[k],te=H.color,$=H.intensity,le=H.distance,de=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=te.r*$,v+=te.g*$,m+=te.b*$;else if(H.isLightProbe){for(let oe=0;oe<9;oe++)r.probe[oe].addScaledVector(H.sh.coefficients[oe],$);P++}else if(H.isDirectionalLight){const oe=e.get(H);if(oe.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const he=H.shadow,j=t.get(H);j.shadowIntensity=he.intensity,j.shadowBias=he.bias,j.shadowNormalBias=he.normalBias,j.shadowRadius=he.radius,j.shadowMapSize=he.mapSize,r.directionalShadow[x]=j,r.directionalShadowMap[x]=de,r.directionalShadowMatrix[x]=H.shadow.matrix,L++}r.directional[x]=oe,x++}else if(H.isSpotLight){const oe=e.get(H);oe.position.setFromMatrixPosition(H.matrixWorld),oe.color.copy(te).multiplyScalar($),oe.distance=le,oe.coneCos=Math.cos(H.angle),oe.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),oe.decay=H.decay,r.spot[E]=oe;const he=H.shadow;if(H.map&&(r.spotLightMap[O]=H.map,O++,he.updateMatrices(H),H.castShadow&&z++),r.spotLightMatrix[E]=he.matrix,H.castShadow){const j=t.get(H);j.shadowIntensity=he.intensity,j.shadowBias=he.bias,j.shadowNormalBias=he.normalBias,j.shadowRadius=he.radius,j.shadowMapSize=he.mapSize,r.spotShadow[E]=j,r.spotShadowMap[E]=de,R++}E++}else if(H.isRectAreaLight){const oe=e.get(H);oe.color.copy(te).multiplyScalar($),oe.halfWidth.set(H.width*.5,0,0),oe.halfHeight.set(0,H.height*.5,0),r.rectArea[M]=oe,M++}else if(H.isPointLight){const oe=e.get(H);if(oe.color.copy(H.color).multiplyScalar(H.intensity),oe.distance=H.distance,oe.decay=H.decay,H.castShadow){const he=H.shadow,j=t.get(H);j.shadowIntensity=he.intensity,j.shadowBias=he.bias,j.shadowNormalBias=he.normalBias,j.shadowRadius=he.radius,j.shadowMapSize=he.mapSize,j.shadowCameraNear=he.camera.near,j.shadowCameraFar=he.camera.far,r.pointShadow[w]=j,r.pointShadowMap[w]=de,r.pointShadowMatrix[w]=H.shadow.matrix,N++}r.point[w]=oe,w++}else if(H.isHemisphereLight){const oe=e.get(H);oe.skyColor.copy(H.color).multiplyScalar($),oe.groundColor.copy(H.groundColor).multiplyScalar($),r.hemi[S]=oe,S++}}M>0&&(s.has("OES_texture_float_linear")===!0?(r.rectAreaLTC1=Ne.LTC_FLOAT_1,r.rectAreaLTC2=Ne.LTC_FLOAT_2):(r.rectAreaLTC1=Ne.LTC_HALF_1,r.rectAreaLTC2=Ne.LTC_HALF_2)),r.ambient[0]=g,r.ambient[1]=v,r.ambient[2]=m;const U=r.hash;(U.directionalLength!==x||U.pointLength!==w||U.spotLength!==E||U.rectAreaLength!==M||U.hemiLength!==S||U.numDirectionalShadows!==L||U.numPointShadows!==N||U.numSpotShadows!==R||U.numSpotMaps!==O||U.numLightProbes!==P)&&(r.directional.length=x,r.spot.length=E,r.rectArea.length=M,r.point.length=w,r.hemi.length=S,r.directionalShadow.length=L,r.directionalShadowMap.length=L,r.pointShadow.length=N,r.pointShadowMap.length=N,r.spotShadow.length=R,r.spotShadowMap.length=R,r.directionalShadowMatrix.length=L,r.pointShadowMatrix.length=N,r.spotLightMatrix.length=R+O-z,r.spotLightMap.length=O,r.numSpotLightShadowsWithMaps=z,r.numLightProbes=P,U.directionalLength=x,U.pointLength=w,U.spotLength=E,U.rectAreaLength=M,U.hemiLength=S,U.numDirectionalShadows=L,U.numPointShadows=N,U.numSpotShadows=R,U.numSpotMaps=O,U.numLightProbes=P,r.version=ZE++)}function h(f,g){let v=0,m=0,x=0,w=0,E=0;const M=g.matrixWorldInverse;for(let S=0,L=f.length;S<L;S++){const N=f[S];if(N.isDirectionalLight){const R=r.directional[v];R.direction.setFromMatrixPosition(N.matrixWorld),a.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(M),v++}else if(N.isSpotLight){const R=r.spot[x];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(M),R.direction.setFromMatrixPosition(N.matrixWorld),a.setFromMatrixPosition(N.target.matrixWorld),R.direction.sub(a),R.direction.transformDirection(M),x++}else if(N.isRectAreaLight){const R=r.rectArea[w];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(M),u.identity(),l.copy(N.matrixWorld),l.premultiply(M),u.extractRotation(l),R.halfWidth.set(N.width*.5,0,0),R.halfHeight.set(0,N.height*.5,0),R.halfWidth.applyMatrix4(u),R.halfHeight.applyMatrix4(u),w++}else if(N.isPointLight){const R=r.point[m];R.position.setFromMatrixPosition(N.matrixWorld),R.position.applyMatrix4(M),m++}else if(N.isHemisphereLight){const R=r.hemi[E];R.direction.setFromMatrixPosition(N.matrixWorld),R.direction.transformDirection(M),E++}}}return{setup:d,setupView:h,state:r}}function xg(s){const e=new JE(s),t=[],r=[];function a(g){f.camera=g,t.length=0,r.length=0}function l(g){t.push(g)}function u(g){r.push(g)}function d(){e.setup(t)}function h(g){e.setupView(t,g)}const f={lightsArray:t,shadowsArray:r,camera:null,lights:e,transmissionRenderTarget:{}};return{init:a,state:f,setupLights:d,setupLightsView:h,pushLight:l,pushShadow:u}}function eb(s){let e=new WeakMap;function t(a,l=0){const u=e.get(a);let d;return u===void 0?(d=new xg(s),e.set(a,[d])):l>=u.length?(d=new xg(s),u.push(d)):d=u[l],d}function r(){e=new WeakMap}return{get:t,dispose:r}}class tb extends Zs{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=qy,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class nb extends Zs{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ib=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rb=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function sb(s,e,t){let r=new Uf;const a=new ot,l=new ot,u=new an,d=new tb({depthPacking:Zy}),h=new nb,f={},g=t.maxTextureSize,v={[ms]:ai,[ai]:ms,[Ki]:Ki},m=new gs({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ot},radius:{value:4}},vertexShader:ib,fragmentShader:rb}),x=m.clone();x.defines.HORIZONTAL_PASS=1;const w=new oi;w.setAttribute("position",new qi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const E=new Ee(w,m),M=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Jg;let S=this.type;this.render=function(z,P,U){if(M.enabled===!1||M.autoUpdate===!1&&M.needsUpdate===!1||z.length===0)return;const k=s.getRenderTarget(),A=s.getActiveCubeFace(),H=s.getActiveMipmapLevel(),te=s.state;te.setBlending(hs),te.buffers.color.setClear(1,1,1,1),te.buffers.depth.setTest(!0),te.setScissorTest(!1);const $=S!==br&&this.type===br,le=S===br&&this.type!==br;for(let de=0,oe=z.length;de<oe;de++){const he=z[de],j=he.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",he,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;a.copy(j.mapSize);const ue=j.getFrameExtents();if(a.multiply(ue),l.copy(j.mapSize),(a.x>g||a.y>g)&&(a.x>g&&(l.x=Math.floor(g/ue.x),a.x=l.x*ue.x,j.mapSize.x=l.x),a.y>g&&(l.y=Math.floor(g/ue.y),a.y=l.y*ue.y,j.mapSize.y=l.y)),j.map===null||$===!0||le===!0){const B=this.type!==br?{minFilter:$i,magFilter:$i}:{};j.map!==null&&j.map.dispose(),j.map=new Ys(a.x,a.y,B),j.map.texture.name=he.name+".shadowMap",j.camera.updateProjectionMatrix()}s.setRenderTarget(j.map),s.clear();const ae=j.getViewportCount();for(let B=0;B<ae;B++){const ie=j.getViewport(B);u.set(l.x*ie.x,l.y*ie.y,l.x*ie.z,l.y*ie.w),te.viewport(u),j.updateMatrices(he,B),r=j.getFrustum(),R(P,U,j.camera,he,this.type)}j.isPointLightShadow!==!0&&this.type===br&&L(j,U),j.needsUpdate=!1}S=this.type,M.needsUpdate=!1,s.setRenderTarget(k,A,H)};function L(z,P){const U=e.update(E);m.defines.VSM_SAMPLES!==z.blurSamples&&(m.defines.VSM_SAMPLES=z.blurSamples,x.defines.VSM_SAMPLES=z.blurSamples,m.needsUpdate=!0,x.needsUpdate=!0),z.mapPass===null&&(z.mapPass=new Ys(a.x,a.y)),m.uniforms.shadow_pass.value=z.map.texture,m.uniforms.resolution.value=z.mapSize,m.uniforms.radius.value=z.radius,s.setRenderTarget(z.mapPass),s.clear(),s.renderBufferDirect(P,null,U,m,E,null),x.uniforms.shadow_pass.value=z.mapPass.texture,x.uniforms.resolution.value=z.mapSize,x.uniforms.radius.value=z.radius,s.setRenderTarget(z.map),s.clear(),s.renderBufferDirect(P,null,U,x,E,null)}function N(z,P,U,k){let A=null;const H=U.isPointLight===!0?z.customDistanceMaterial:z.customDepthMaterial;if(H!==void 0)A=H;else if(A=U.isPointLight===!0?h:d,s.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){const te=A.uuid,$=P.uuid;let le=f[te];le===void 0&&(le={},f[te]=le);let de=le[$];de===void 0&&(de=A.clone(),le[$]=de,P.addEventListener("dispose",O)),A=de}if(A.visible=P.visible,A.wireframe=P.wireframe,k===br?A.side=P.shadowSide!==null?P.shadowSide:P.side:A.side=P.shadowSide!==null?P.shadowSide:v[P.side],A.alphaMap=P.alphaMap,A.alphaTest=P.alphaTest,A.map=P.map,A.clipShadows=P.clipShadows,A.clippingPlanes=P.clippingPlanes,A.clipIntersection=P.clipIntersection,A.displacementMap=P.displacementMap,A.displacementScale=P.displacementScale,A.displacementBias=P.displacementBias,A.wireframeLinewidth=P.wireframeLinewidth,A.linewidth=P.linewidth,U.isPointLight===!0&&A.isMeshDistanceMaterial===!0){const te=s.properties.get(A);te.light=U}return A}function R(z,P,U,k,A){if(z.visible===!1)return;if(z.layers.test(P.layers)&&(z.isMesh||z.isLine||z.isPoints)&&(z.castShadow||z.receiveShadow&&A===br)&&(!z.frustumCulled||r.intersectsObject(z))){z.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse,z.matrixWorld);const $=e.update(z),le=z.material;if(Array.isArray(le)){const de=$.groups;for(let oe=0,he=de.length;oe<he;oe++){const j=de[oe],ue=le[j.materialIndex];if(ue&&ue.visible){const ae=N(z,ue,k,A);z.onBeforeShadow(s,z,P,U,$,ae,j),s.renderBufferDirect(U,null,$,ae,z,j),z.onAfterShadow(s,z,P,U,$,ae,j)}}}else if(le.visible){const de=N(z,le,k,A);z.onBeforeShadow(s,z,P,U,$,de,null),s.renderBufferDirect(U,null,$,de,z,null),z.onAfterShadow(s,z,P,U,$,de,null)}}const te=z.children;for(let $=0,le=te.length;$<le;$++)R(te[$],P,U,k,A)}function O(z){z.target.removeEventListener("dispose",O);for(const U in f){const k=f[U],A=z.target.uuid;A in k&&(k[A].dispose(),delete k[A])}}}const ab={[Dh]:Lh,[Nh]:Fh,[Ih]:Oh,[Ka]:Uh,[Lh]:Dh,[Fh]:Nh,[Oh]:Ih,[Uh]:Ka};function ob(s,e){function t(){let W=!1;const De=new an;let ce=null;const _e=new an(0,0,0,0);return{setMask:function(Ue){ce!==Ue&&!W&&(s.colorMask(Ue,Ue,Ue,Ue),ce=Ue)},setLocked:function(Ue){W=Ue},setClear:function(Ue,Le,ct,zt,on){on===!0&&(Ue*=zt,Le*=zt,ct*=zt),De.set(Ue,Le,ct,zt),_e.equals(De)===!1&&(s.clearColor(Ue,Le,ct,zt),_e.copy(De))},reset:function(){W=!1,ce=null,_e.set(-1,0,0,0)}}}function r(){let W=!1,De=!1,ce=null,_e=null,Ue=null;return{setReversed:function(Le){if(De!==Le){const ct=e.get("EXT_clip_control");De?ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.ZERO_TO_ONE_EXT):ct.clipControlEXT(ct.LOWER_LEFT_EXT,ct.NEGATIVE_ONE_TO_ONE_EXT);const zt=Ue;Ue=null,this.setClear(zt)}De=Le},getReversed:function(){return De},setTest:function(Le){Le?Se(s.DEPTH_TEST):Pe(s.DEPTH_TEST)},setMask:function(Le){ce!==Le&&!W&&(s.depthMask(Le),ce=Le)},setFunc:function(Le){if(De&&(Le=ab[Le]),_e!==Le){switch(Le){case Dh:s.depthFunc(s.NEVER);break;case Lh:s.depthFunc(s.ALWAYS);break;case Nh:s.depthFunc(s.LESS);break;case Ka:s.depthFunc(s.LEQUAL);break;case Ih:s.depthFunc(s.EQUAL);break;case Uh:s.depthFunc(s.GEQUAL);break;case Fh:s.depthFunc(s.GREATER);break;case Oh:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}_e=Le}},setLocked:function(Le){W=Le},setClear:function(Le){Ue!==Le&&(De&&(Le=1-Le),s.clearDepth(Le),Ue=Le)},reset:function(){W=!1,ce=null,_e=null,Ue=null,De=!1}}}function a(){let W=!1,De=null,ce=null,_e=null,Ue=null,Le=null,ct=null,zt=null,on=null;return{setTest:function(Dt){W||(Dt?Se(s.STENCIL_TEST):Pe(s.STENCIL_TEST))},setMask:function(Dt){De!==Dt&&!W&&(s.stencilMask(Dt),De=Dt)},setFunc:function(Dt,kn,Tn){(ce!==Dt||_e!==kn||Ue!==Tn)&&(s.stencilFunc(Dt,kn,Tn),ce=Dt,_e=kn,Ue=Tn)},setOp:function(Dt,kn,Tn){(Le!==Dt||ct!==kn||zt!==Tn)&&(s.stencilOp(Dt,kn,Tn),Le=Dt,ct=kn,zt=Tn)},setLocked:function(Dt){W=Dt},setClear:function(Dt){on!==Dt&&(s.clearStencil(Dt),on=Dt)},reset:function(){W=!1,De=null,ce=null,_e=null,Ue=null,Le=null,ct=null,zt=null,on=null}}}const l=new t,u=new r,d=new a,h=new WeakMap,f=new WeakMap;let g={},v={},m=new WeakMap,x=[],w=null,E=!1,M=null,S=null,L=null,N=null,R=null,O=null,z=null,P=new yt(0,0,0),U=0,k=!1,A=null,H=null,te=null,$=null,le=null;const de=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let oe=!1,he=0;const j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(j)[1]),oe=he>=1):j.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),oe=he>=2);let ue=null,ae={};const B=s.getParameter(s.SCISSOR_BOX),ie=s.getParameter(s.VIEWPORT),Fe=new an().fromArray(B),ee=new an().fromArray(ie);function me(W,De,ce,_e){const Ue=new Uint8Array(4),Le=s.createTexture();s.bindTexture(W,Le),s.texParameteri(W,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(W,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ct=0;ct<ce;ct++)W===s.TEXTURE_3D||W===s.TEXTURE_2D_ARRAY?s.texImage3D(De,0,s.RGBA,1,1,_e,0,s.RGBA,s.UNSIGNED_BYTE,Ue):s.texImage2D(De+ct,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,Ue);return Le}const be={};be[s.TEXTURE_2D]=me(s.TEXTURE_2D,s.TEXTURE_2D,1),be[s.TEXTURE_CUBE_MAP]=me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[s.TEXTURE_2D_ARRAY]=me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),be[s.TEXTURE_3D]=me(s.TEXTURE_3D,s.TEXTURE_3D,1,1),l.setClear(0,0,0,1),u.setClear(1),d.setClear(0),Se(s.DEPTH_TEST),u.setFunc(Ka),mt(!1),St(E0),Se(s.CULL_FACE),K(hs);function Se(W){g[W]!==!0&&(s.enable(W),g[W]=!0)}function Pe(W){g[W]!==!1&&(s.disable(W),g[W]=!1)}function He(W,De){return v[W]!==De?(s.bindFramebuffer(W,De),v[W]=De,W===s.DRAW_FRAMEBUFFER&&(v[s.FRAMEBUFFER]=De),W===s.FRAMEBUFFER&&(v[s.DRAW_FRAMEBUFFER]=De),!0):!1}function it(W,De){let ce=x,_e=!1;if(W){ce=m.get(De),ce===void 0&&(ce=[],m.set(De,ce));const Ue=W.textures;if(ce.length!==Ue.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let Le=0,ct=Ue.length;Le<ct;Le++)ce[Le]=s.COLOR_ATTACHMENT0+Le;ce.length=Ue.length,_e=!0}}else ce[0]!==s.BACK&&(ce[0]=s.BACK,_e=!0);_e&&s.drawBuffers(ce)}function Ht(W){return w!==W?(s.useProgram(W),w=W,!0):!1}const At={[zs]:s.FUNC_ADD,[Ey]:s.FUNC_SUBTRACT,[by]:s.FUNC_REVERSE_SUBTRACT};At[Ty]=s.MIN,At[Ay]=s.MAX;const Gt={[Cy]:s.ZERO,[Ry]:s.ONE,[Py]:s.SRC_COLOR,[Ph]:s.SRC_ALPHA,[Uy]:s.SRC_ALPHA_SATURATE,[Ny]:s.DST_COLOR,[Dy]:s.DST_ALPHA,[ky]:s.ONE_MINUS_SRC_COLOR,[kh]:s.ONE_MINUS_SRC_ALPHA,[Iy]:s.ONE_MINUS_DST_COLOR,[Ly]:s.ONE_MINUS_DST_ALPHA,[Fy]:s.CONSTANT_COLOR,[Oy]:s.ONE_MINUS_CONSTANT_COLOR,[zy]:s.CONSTANT_ALPHA,[By]:s.ONE_MINUS_CONSTANT_ALPHA};function K(W,De,ce,_e,Ue,Le,ct,zt,on,Dt){if(W===hs){E===!0&&(Pe(s.BLEND),E=!1);return}if(E===!1&&(Se(s.BLEND),E=!0),W!==wy){if(W!==M||Dt!==k){if((S!==zs||R!==zs)&&(s.blendEquation(s.FUNC_ADD),S=zs,R=zs),Dt)switch(W){case ja:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case b0:s.blendFunc(s.ONE,s.ONE);break;case T0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case A0:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}else switch(W){case ja:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case b0:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case T0:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case A0:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",W);break}L=null,N=null,O=null,z=null,P.set(0,0,0),U=0,M=W,k=Dt}return}Ue=Ue||De,Le=Le||ce,ct=ct||_e,(De!==S||Ue!==R)&&(s.blendEquationSeparate(At[De],At[Ue]),S=De,R=Ue),(ce!==L||_e!==N||Le!==O||ct!==z)&&(s.blendFuncSeparate(Gt[ce],Gt[_e],Gt[Le],Gt[ct]),L=ce,N=_e,O=Le,z=ct),(zt.equals(P)===!1||on!==U)&&(s.blendColor(zt.r,zt.g,zt.b,on),P.copy(zt),U=on),M=W,k=!1}function yn(W,De){W.side===Ki?Pe(s.CULL_FACE):Se(s.CULL_FACE);let ce=W.side===ai;De&&(ce=!ce),mt(ce),W.blending===ja&&W.transparent===!1?K(hs):K(W.blending,W.blendEquation,W.blendSrc,W.blendDst,W.blendEquationAlpha,W.blendSrcAlpha,W.blendDstAlpha,W.blendColor,W.blendAlpha,W.premultipliedAlpha),u.setFunc(W.depthFunc),u.setTest(W.depthTest),u.setMask(W.depthWrite),l.setMask(W.colorWrite);const _e=W.stencilWrite;d.setTest(_e),_e&&(d.setMask(W.stencilWriteMask),d.setFunc(W.stencilFunc,W.stencilRef,W.stencilFuncMask),d.setOp(W.stencilFail,W.stencilZFail,W.stencilZPass)),Ut(W.polygonOffset,W.polygonOffsetFactor,W.polygonOffsetUnits),W.alphaToCoverage===!0?Se(s.SAMPLE_ALPHA_TO_COVERAGE):Pe(s.SAMPLE_ALPHA_TO_COVERAGE)}function mt(W){A!==W&&(W?s.frontFace(s.CW):s.frontFace(s.CCW),A=W)}function St(W){W!==Sy?(Se(s.CULL_FACE),W!==H&&(W===E0?s.cullFace(s.BACK):W===My?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Pe(s.CULL_FACE),H=W}function et(W){W!==te&&(oe&&s.lineWidth(W),te=W)}function Ut(W,De,ce){W?(Se(s.POLYGON_OFFSET_FILL),($!==De||le!==ce)&&(s.polygonOffset(De,ce),$=De,le=ce)):Pe(s.POLYGON_OFFSET_FILL)}function Je(W){W?Se(s.SCISSOR_TEST):Pe(s.SCISSOR_TEST)}function I(W){W===void 0&&(W=s.TEXTURE0+de-1),ue!==W&&(s.activeTexture(W),ue=W)}function T(W,De,ce){ce===void 0&&(ue===null?ce=s.TEXTURE0+de-1:ce=ue);let _e=ae[ce];_e===void 0&&(_e={type:void 0,texture:void 0},ae[ce]=_e),(_e.type!==W||_e.texture!==De)&&(ue!==ce&&(s.activeTexture(ce),ue=ce),s.bindTexture(W,De||be[W]),_e.type=W,_e.texture=De)}function J(){const W=ae[ue];W!==void 0&&W.type!==void 0&&(s.bindTexture(W.type,null),W.type=void 0,W.texture=void 0)}function pe(){try{s.compressedTexImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ve(){try{s.compressedTexImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ge(){try{s.texSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ke(){try{s.texSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function ke(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ie(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function gt(){try{s.texStorage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function we(){try{s.texStorage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Ve(){try{s.texImage2D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function Oe(){try{s.texImage3D.apply(s,arguments)}catch(W){console.error("THREE.WebGLState:",W)}}function rt(W){Fe.equals(W)===!1&&(s.scissor(W.x,W.y,W.z,W.w),Fe.copy(W))}function Ge(W){ee.equals(W)===!1&&(s.viewport(W.x,W.y,W.z,W.w),ee.copy(W))}function Mt(W,De){let ce=f.get(De);ce===void 0&&(ce=new WeakMap,f.set(De,ce));let _e=ce.get(W);_e===void 0&&(_e=s.getUniformBlockIndex(De,W.name),ce.set(W,_e))}function lt(W,De){const _e=f.get(De).get(W);h.get(De)!==_e&&(s.uniformBlockBinding(De,_e,W.__bindingPointIndex),h.set(De,_e))}function Tt(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),u.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),g={},ue=null,ae={},v={},m=new WeakMap,x=[],w=null,E=!1,M=null,S=null,L=null,N=null,R=null,O=null,z=null,P=new yt(0,0,0),U=0,k=!1,A=null,H=null,te=null,$=null,le=null,Fe.set(0,0,s.canvas.width,s.canvas.height),ee.set(0,0,s.canvas.width,s.canvas.height),l.reset(),u.reset(),d.reset()}return{buffers:{color:l,depth:u,stencil:d},enable:Se,disable:Pe,bindFramebuffer:He,drawBuffers:it,useProgram:Ht,setBlending:K,setMaterial:yn,setFlipSided:mt,setCullFace:St,setLineWidth:et,setPolygonOffset:Ut,setScissorTest:Je,activeTexture:I,bindTexture:T,unbindTexture:J,compressedTexImage2D:pe,compressedTexImage3D:ve,texImage2D:Ve,texImage3D:Oe,updateUBOMapping:Mt,uniformBlockBinding:lt,texStorage2D:gt,texStorage3D:we,texSubImage2D:ge,texSubImage3D:Ke,compressedTexSubImage2D:ke,compressedTexSubImage3D:Ie,scissor:rt,viewport:Ge,reset:Tt}}function yg(s,e,t,r){const a=lb(r);switch(t){case o_:return s*e;case c_:return s*e;case u_:return s*e*2;case d_:return s*e/a.components*a.byteLength;case Df:return s*e/a.components*a.byteLength;case h_:return s*e*2/a.components*a.byteLength;case Lf:return s*e*2/a.components*a.byteLength;case l_:return s*e*3/a.components*a.byteLength;case Yi:return s*e*4/a.components*a.byteLength;case Nf:return s*e*4/a.components*a.byteLength;case Fc:case Oc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case zc:case Bc:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case jh:case Wh:return Math.max(s,16)*Math.max(e,8)/4;case Gh:case Vh:return Math.max(s,8)*Math.max(e,8)/2;case Xh:case Kh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*8;case Yh:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case $h:return Math.floor((s+3)/4)*Math.floor((e+3)/4)*16;case qh:return Math.floor((s+4)/5)*Math.floor((e+3)/4)*16;case Zh:return Math.floor((s+4)/5)*Math.floor((e+4)/5)*16;case Qh:return Math.floor((s+5)/6)*Math.floor((e+4)/5)*16;case Jh:return Math.floor((s+5)/6)*Math.floor((e+5)/6)*16;case ef:return Math.floor((s+7)/8)*Math.floor((e+4)/5)*16;case tf:return Math.floor((s+7)/8)*Math.floor((e+5)/6)*16;case nf:return Math.floor((s+7)/8)*Math.floor((e+7)/8)*16;case rf:return Math.floor((s+9)/10)*Math.floor((e+4)/5)*16;case sf:return Math.floor((s+9)/10)*Math.floor((e+5)/6)*16;case af:return Math.floor((s+9)/10)*Math.floor((e+7)/8)*16;case of:return Math.floor((s+9)/10)*Math.floor((e+9)/10)*16;case lf:return Math.floor((s+11)/12)*Math.floor((e+9)/10)*16;case cf:return Math.floor((s+11)/12)*Math.floor((e+11)/12)*16;case Hc:case uf:case df:return Math.ceil(s/4)*Math.ceil(e/4)*16;case f_:case hf:return Math.ceil(s/4)*Math.ceil(e/4)*8;case ff:case pf:return Math.ceil(s/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function lb(s){switch(s){case Ir:case r_:return{byteLength:1,components:1};case Jo:case s_:case el:return{byteLength:2,components:1};case Pf:case kf:return{byteLength:2,components:4};case Ks:case Rf:case kr:return{byteLength:4,components:1};case a_:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function cb(s,e,t,r,a,l,u){const d=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),f=new ot,g=new WeakMap;let v;const m=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function w(I,T){return x?new OffscreenCanvas(I,T):Xc("canvas")}function E(I,T,J){let pe=1;const ve=Je(I);if((ve.width>J||ve.height>J)&&(pe=J/Math.max(ve.width,ve.height)),pe<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ge=Math.floor(pe*ve.width),Ke=Math.floor(pe*ve.height);v===void 0&&(v=w(ge,Ke));const ke=T?w(ge,Ke):v;return ke.width=ge,ke.height=Ke,ke.getContext("2d").drawImage(I,0,0,ge,Ke),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ve.width+"x"+ve.height+") to ("+ge+"x"+Ke+")."),ke}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ve.width+"x"+ve.height+")."),I;return I}function M(I){return I.generateMipmaps}function S(I){s.generateMipmap(I)}function L(I){return I.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?s.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function N(I,T,J,pe,ve=!1){if(I!==null){if(s[I]!==void 0)return s[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let ge=T;if(T===s.RED&&(J===s.FLOAT&&(ge=s.R32F),J===s.HALF_FLOAT&&(ge=s.R16F),J===s.UNSIGNED_BYTE&&(ge=s.R8)),T===s.RED_INTEGER&&(J===s.UNSIGNED_BYTE&&(ge=s.R8UI),J===s.UNSIGNED_SHORT&&(ge=s.R16UI),J===s.UNSIGNED_INT&&(ge=s.R32UI),J===s.BYTE&&(ge=s.R8I),J===s.SHORT&&(ge=s.R16I),J===s.INT&&(ge=s.R32I)),T===s.RG&&(J===s.FLOAT&&(ge=s.RG32F),J===s.HALF_FLOAT&&(ge=s.RG16F),J===s.UNSIGNED_BYTE&&(ge=s.RG8)),T===s.RG_INTEGER&&(J===s.UNSIGNED_BYTE&&(ge=s.RG8UI),J===s.UNSIGNED_SHORT&&(ge=s.RG16UI),J===s.UNSIGNED_INT&&(ge=s.RG32UI),J===s.BYTE&&(ge=s.RG8I),J===s.SHORT&&(ge=s.RG16I),J===s.INT&&(ge=s.RG32I)),T===s.RGB_INTEGER&&(J===s.UNSIGNED_BYTE&&(ge=s.RGB8UI),J===s.UNSIGNED_SHORT&&(ge=s.RGB16UI),J===s.UNSIGNED_INT&&(ge=s.RGB32UI),J===s.BYTE&&(ge=s.RGB8I),J===s.SHORT&&(ge=s.RGB16I),J===s.INT&&(ge=s.RGB32I)),T===s.RGBA_INTEGER&&(J===s.UNSIGNED_BYTE&&(ge=s.RGBA8UI),J===s.UNSIGNED_SHORT&&(ge=s.RGBA16UI),J===s.UNSIGNED_INT&&(ge=s.RGBA32UI),J===s.BYTE&&(ge=s.RGBA8I),J===s.SHORT&&(ge=s.RGBA16I),J===s.INT&&(ge=s.RGBA32I)),T===s.RGB&&J===s.UNSIGNED_INT_5_9_9_9_REV&&(ge=s.RGB9_E5),T===s.RGBA){const Ke=ve?au:It.getTransfer(pe);J===s.FLOAT&&(ge=s.RGBA32F),J===s.HALF_FLOAT&&(ge=s.RGBA16F),J===s.UNSIGNED_BYTE&&(ge=Ke===Vt?s.SRGB8_ALPHA8:s.RGBA8),J===s.UNSIGNED_SHORT_4_4_4_4&&(ge=s.RGBA4),J===s.UNSIGNED_SHORT_5_5_5_1&&(ge=s.RGB5_A1)}return(ge===s.R16F||ge===s.R32F||ge===s.RG16F||ge===s.RG32F||ge===s.RGBA16F||ge===s.RGBA32F)&&e.get("EXT_color_buffer_float"),ge}function R(I,T){let J;return I?T===null||T===Ks||T===Za?J=s.DEPTH24_STENCIL8:T===kr?J=s.DEPTH32F_STENCIL8:T===Jo&&(J=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Ks||T===Za?J=s.DEPTH_COMPONENT24:T===kr?J=s.DEPTH_COMPONENT32F:T===Jo&&(J=s.DEPTH_COMPONENT16),J}function O(I,T){return M(I)===!0||I.isFramebufferTexture&&I.minFilter!==$i&&I.minFilter!==cr?Math.log2(Math.max(T.width,T.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?T.mipmaps.length:1}function z(I){const T=I.target;T.removeEventListener("dispose",z),U(T),T.isVideoTexture&&g.delete(T)}function P(I){const T=I.target;T.removeEventListener("dispose",P),A(T)}function U(I){const T=r.get(I);if(T.__webglInit===void 0)return;const J=I.source,pe=m.get(J);if(pe){const ve=pe[T.__cacheKey];ve.usedTimes--,ve.usedTimes===0&&k(I),Object.keys(pe).length===0&&m.delete(J)}r.remove(I)}function k(I){const T=r.get(I);s.deleteTexture(T.__webglTexture);const J=I.source,pe=m.get(J);delete pe[T.__cacheKey],u.memory.textures--}function A(I){const T=r.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),r.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let pe=0;pe<6;pe++){if(Array.isArray(T.__webglFramebuffer[pe]))for(let ve=0;ve<T.__webglFramebuffer[pe].length;ve++)s.deleteFramebuffer(T.__webglFramebuffer[pe][ve]);else s.deleteFramebuffer(T.__webglFramebuffer[pe]);T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer[pe])}else{if(Array.isArray(T.__webglFramebuffer))for(let pe=0;pe<T.__webglFramebuffer.length;pe++)s.deleteFramebuffer(T.__webglFramebuffer[pe]);else s.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&s.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&s.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let pe=0;pe<T.__webglColorRenderbuffer.length;pe++)T.__webglColorRenderbuffer[pe]&&s.deleteRenderbuffer(T.__webglColorRenderbuffer[pe]);T.__webglDepthRenderbuffer&&s.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const J=I.textures;for(let pe=0,ve=J.length;pe<ve;pe++){const ge=r.get(J[pe]);ge.__webglTexture&&(s.deleteTexture(ge.__webglTexture),u.memory.textures--),r.remove(J[pe])}r.remove(I)}let H=0;function te(){H=0}function $(){const I=H;return I>=a.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+a.maxTextures),H+=1,I}function le(I){const T=[];return T.push(I.wrapS),T.push(I.wrapT),T.push(I.wrapR||0),T.push(I.magFilter),T.push(I.minFilter),T.push(I.anisotropy),T.push(I.internalFormat),T.push(I.format),T.push(I.type),T.push(I.generateMipmaps),T.push(I.premultiplyAlpha),T.push(I.flipY),T.push(I.unpackAlignment),T.push(I.colorSpace),T.join()}function de(I,T){const J=r.get(I);if(I.isVideoTexture&&et(I),I.isRenderTargetTexture===!1&&I.version>0&&J.__version!==I.version){const pe=I.image;if(pe===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(pe.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ee(J,I,T);return}}t.bindTexture(s.TEXTURE_2D,J.__webglTexture,s.TEXTURE0+T)}function oe(I,T){const J=r.get(I);if(I.version>0&&J.__version!==I.version){ee(J,I,T);return}t.bindTexture(s.TEXTURE_2D_ARRAY,J.__webglTexture,s.TEXTURE0+T)}function he(I,T){const J=r.get(I);if(I.version>0&&J.__version!==I.version){ee(J,I,T);return}t.bindTexture(s.TEXTURE_3D,J.__webglTexture,s.TEXTURE0+T)}function j(I,T){const J=r.get(I);if(I.version>0&&J.__version!==I.version){me(J,I,T);return}t.bindTexture(s.TEXTURE_CUBE_MAP,J.__webglTexture,s.TEXTURE0+T)}const ue={[qa]:s.REPEAT,[ds]:s.CLAMP_TO_EDGE,[Hh]:s.MIRRORED_REPEAT},ae={[$i]:s.NEAREST,[$y]:s.NEAREST_MIPMAP_NEAREST,[rc]:s.NEAREST_MIPMAP_LINEAR,[cr]:s.LINEAR,[Kd]:s.LINEAR_MIPMAP_NEAREST,[Vs]:s.LINEAR_MIPMAP_LINEAR},B={[Jy]:s.NEVER,[sS]:s.ALWAYS,[eS]:s.LESS,[m_]:s.LEQUAL,[tS]:s.EQUAL,[rS]:s.GEQUAL,[nS]:s.GREATER,[iS]:s.NOTEQUAL};function ie(I,T){if(T.type===kr&&e.has("OES_texture_float_linear")===!1&&(T.magFilter===cr||T.magFilter===Kd||T.magFilter===rc||T.magFilter===Vs||T.minFilter===cr||T.minFilter===Kd||T.minFilter===rc||T.minFilter===Vs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(I,s.TEXTURE_WRAP_S,ue[T.wrapS]),s.texParameteri(I,s.TEXTURE_WRAP_T,ue[T.wrapT]),(I===s.TEXTURE_3D||I===s.TEXTURE_2D_ARRAY)&&s.texParameteri(I,s.TEXTURE_WRAP_R,ue[T.wrapR]),s.texParameteri(I,s.TEXTURE_MAG_FILTER,ae[T.magFilter]),s.texParameteri(I,s.TEXTURE_MIN_FILTER,ae[T.minFilter]),T.compareFunction&&(s.texParameteri(I,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(I,s.TEXTURE_COMPARE_FUNC,B[T.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===$i||T.minFilter!==rc&&T.minFilter!==Vs||T.type===kr&&e.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||r.get(T).__currentAnisotropy){const J=e.get("EXT_texture_filter_anisotropic");s.texParameterf(I,J.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,a.getMaxAnisotropy())),r.get(T).__currentAnisotropy=T.anisotropy}}}function Fe(I,T){let J=!1;I.__webglInit===void 0&&(I.__webglInit=!0,T.addEventListener("dispose",z));const pe=T.source;let ve=m.get(pe);ve===void 0&&(ve={},m.set(pe,ve));const ge=le(T);if(ge!==I.__cacheKey){ve[ge]===void 0&&(ve[ge]={texture:s.createTexture(),usedTimes:0},u.memory.textures++,J=!0),ve[ge].usedTimes++;const Ke=ve[I.__cacheKey];Ke!==void 0&&(ve[I.__cacheKey].usedTimes--,Ke.usedTimes===0&&k(T)),I.__cacheKey=ge,I.__webglTexture=ve[ge].texture}return J}function ee(I,T,J){let pe=s.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(pe=s.TEXTURE_2D_ARRAY),T.isData3DTexture&&(pe=s.TEXTURE_3D);const ve=Fe(I,T),ge=T.source;t.bindTexture(pe,I.__webglTexture,s.TEXTURE0+J);const Ke=r.get(ge);if(ge.version!==Ke.__version||ve===!0){t.activeTexture(s.TEXTURE0+J);const ke=It.getPrimaries(It.workingColorSpace),Ie=T.colorSpace===us?null:It.getPrimaries(T.colorSpace),gt=T.colorSpace===us||ke===Ie?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,gt);let we=E(T.image,!1,a.maxTextureSize);we=Ut(T,we);const Ve=l.convert(T.format,T.colorSpace),Oe=l.convert(T.type);let rt=N(T.internalFormat,Ve,Oe,T.colorSpace,T.isVideoTexture);ie(pe,T);let Ge;const Mt=T.mipmaps,lt=T.isVideoTexture!==!0,Tt=Ke.__version===void 0||ve===!0,W=ge.dataReady,De=O(T,we);if(T.isDepthTexture)rt=R(T.format===Qa,T.type),Tt&&(lt?t.texStorage2D(s.TEXTURE_2D,1,rt,we.width,we.height):t.texImage2D(s.TEXTURE_2D,0,rt,we.width,we.height,0,Ve,Oe,null));else if(T.isDataTexture)if(Mt.length>0){lt&&Tt&&t.texStorage2D(s.TEXTURE_2D,De,rt,Mt[0].width,Mt[0].height);for(let ce=0,_e=Mt.length;ce<_e;ce++)Ge=Mt[ce],lt?W&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Ge.width,Ge.height,Ve,Oe,Ge.data):t.texImage2D(s.TEXTURE_2D,ce,rt,Ge.width,Ge.height,0,Ve,Oe,Ge.data);T.generateMipmaps=!1}else lt?(Tt&&t.texStorage2D(s.TEXTURE_2D,De,rt,we.width,we.height),W&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,we.width,we.height,Ve,Oe,we.data)):t.texImage2D(s.TEXTURE_2D,0,rt,we.width,we.height,0,Ve,Oe,we.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){lt&&Tt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,rt,Mt[0].width,Mt[0].height,we.depth);for(let ce=0,_e=Mt.length;ce<_e;ce++)if(Ge=Mt[ce],T.format!==Yi)if(Ve!==null)if(lt){if(W)if(T.layerUpdates.size>0){const Ue=yg(Ge.width,Ge.height,T.format,T.type);for(const Le of T.layerUpdates){const ct=Ge.data.subarray(Le*Ue/Ge.data.BYTES_PER_ELEMENT,(Le+1)*Ue/Ge.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,Le,Ge.width,Ge.height,1,Ve,ct)}T.clearLayerUpdates()}else t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,Ge.width,Ge.height,we.depth,Ve,Ge.data)}else t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ce,rt,Ge.width,Ge.height,we.depth,0,Ge.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else lt?W&&t.texSubImage3D(s.TEXTURE_2D_ARRAY,ce,0,0,0,Ge.width,Ge.height,we.depth,Ve,Oe,Ge.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ce,rt,Ge.width,Ge.height,we.depth,0,Ve,Oe,Ge.data)}else{lt&&Tt&&t.texStorage2D(s.TEXTURE_2D,De,rt,Mt[0].width,Mt[0].height);for(let ce=0,_e=Mt.length;ce<_e;ce++)Ge=Mt[ce],T.format!==Yi?Ve!==null?lt?W&&t.compressedTexSubImage2D(s.TEXTURE_2D,ce,0,0,Ge.width,Ge.height,Ve,Ge.data):t.compressedTexImage2D(s.TEXTURE_2D,ce,rt,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):lt?W&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Ge.width,Ge.height,Ve,Oe,Ge.data):t.texImage2D(s.TEXTURE_2D,ce,rt,Ge.width,Ge.height,0,Ve,Oe,Ge.data)}else if(T.isDataArrayTexture)if(lt){if(Tt&&t.texStorage3D(s.TEXTURE_2D_ARRAY,De,rt,we.width,we.height,we.depth),W)if(T.layerUpdates.size>0){const ce=yg(we.width,we.height,T.format,T.type);for(const _e of T.layerUpdates){const Ue=we.data.subarray(_e*ce/we.data.BYTES_PER_ELEMENT,(_e+1)*ce/we.data.BYTES_PER_ELEMENT);t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,_e,we.width,we.height,1,Ve,Oe,Ue)}T.clearLayerUpdates()}else t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,we.width,we.height,we.depth,Ve,Oe,we.data)}else t.texImage3D(s.TEXTURE_2D_ARRAY,0,rt,we.width,we.height,we.depth,0,Ve,Oe,we.data);else if(T.isData3DTexture)lt?(Tt&&t.texStorage3D(s.TEXTURE_3D,De,rt,we.width,we.height,we.depth),W&&t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,we.width,we.height,we.depth,Ve,Oe,we.data)):t.texImage3D(s.TEXTURE_3D,0,rt,we.width,we.height,we.depth,0,Ve,Oe,we.data);else if(T.isFramebufferTexture){if(Tt)if(lt)t.texStorage2D(s.TEXTURE_2D,De,rt,we.width,we.height);else{let ce=we.width,_e=we.height;for(let Ue=0;Ue<De;Ue++)t.texImage2D(s.TEXTURE_2D,Ue,rt,ce,_e,0,Ve,Oe,null),ce>>=1,_e>>=1}}else if(Mt.length>0){if(lt&&Tt){const ce=Je(Mt[0]);t.texStorage2D(s.TEXTURE_2D,De,rt,ce.width,ce.height)}for(let ce=0,_e=Mt.length;ce<_e;ce++)Ge=Mt[ce],lt?W&&t.texSubImage2D(s.TEXTURE_2D,ce,0,0,Ve,Oe,Ge):t.texImage2D(s.TEXTURE_2D,ce,rt,Ve,Oe,Ge);T.generateMipmaps=!1}else if(lt){if(Tt){const ce=Je(we);t.texStorage2D(s.TEXTURE_2D,De,rt,ce.width,ce.height)}W&&t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ve,Oe,we)}else t.texImage2D(s.TEXTURE_2D,0,rt,Ve,Oe,we);M(T)&&S(pe),Ke.__version=ge.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function me(I,T,J){if(T.image.length!==6)return;const pe=Fe(I,T),ve=T.source;t.bindTexture(s.TEXTURE_CUBE_MAP,I.__webglTexture,s.TEXTURE0+J);const ge=r.get(ve);if(ve.version!==ge.__version||pe===!0){t.activeTexture(s.TEXTURE0+J);const Ke=It.getPrimaries(It.workingColorSpace),ke=T.colorSpace===us?null:It.getPrimaries(T.colorSpace),Ie=T.colorSpace===us||Ke===ke?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,T.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,T.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ie);const gt=T.isCompressedTexture||T.image[0].isCompressedTexture,we=T.image[0]&&T.image[0].isDataTexture,Ve=[];for(let _e=0;_e<6;_e++)!gt&&!we?Ve[_e]=E(T.image[_e],!0,a.maxCubemapSize):Ve[_e]=we?T.image[_e].image:T.image[_e],Ve[_e]=Ut(T,Ve[_e]);const Oe=Ve[0],rt=l.convert(T.format,T.colorSpace),Ge=l.convert(T.type),Mt=N(T.internalFormat,rt,Ge,T.colorSpace),lt=T.isVideoTexture!==!0,Tt=ge.__version===void 0||pe===!0,W=ve.dataReady;let De=O(T,Oe);ie(s.TEXTURE_CUBE_MAP,T);let ce;if(gt){lt&&Tt&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Mt,Oe.width,Oe.height);for(let _e=0;_e<6;_e++){ce=Ve[_e].mipmaps;for(let Ue=0;Ue<ce.length;Ue++){const Le=ce[Ue];T.format!==Yi?rt!==null?lt?W&&t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,0,0,Le.width,Le.height,rt,Le.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,Mt,Le.width,Le.height,0,Le.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):lt?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,0,0,Le.width,Le.height,rt,Ge,Le.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue,Mt,Le.width,Le.height,0,rt,Ge,Le.data)}}}else{if(ce=T.mipmaps,lt&&Tt){ce.length>0&&De++;const _e=Je(Ve[0]);t.texStorage2D(s.TEXTURE_CUBE_MAP,De,Mt,_e.width,_e.height)}for(let _e=0;_e<6;_e++)if(we){lt?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,Ve[_e].width,Ve[_e].height,rt,Ge,Ve[_e].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Mt,Ve[_e].width,Ve[_e].height,0,rt,Ge,Ve[_e].data);for(let Ue=0;Ue<ce.length;Ue++){const ct=ce[Ue].image[_e].image;lt?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,0,0,ct.width,ct.height,rt,Ge,ct.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,Mt,ct.width,ct.height,0,rt,Ge,ct.data)}}else{lt?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,0,0,rt,Ge,Ve[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,0,Mt,rt,Ge,Ve[_e]);for(let Ue=0;Ue<ce.length;Ue++){const Le=ce[Ue];lt?W&&t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,0,0,rt,Ge,Le.image[_e]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+_e,Ue+1,Mt,rt,Ge,Le.image[_e])}}}M(T)&&S(s.TEXTURE_CUBE_MAP),ge.__version=ve.version,T.onUpdate&&T.onUpdate(T)}I.__version=T.version}function be(I,T,J,pe,ve,ge){const Ke=l.convert(J.format,J.colorSpace),ke=l.convert(J.type),Ie=N(J.internalFormat,Ke,ke,J.colorSpace),gt=r.get(T),we=r.get(J);if(we.__renderTarget=T,!gt.__hasExternalTextures){const Ve=Math.max(1,T.width>>ge),Oe=Math.max(1,T.height>>ge);ve===s.TEXTURE_3D||ve===s.TEXTURE_2D_ARRAY?t.texImage3D(ve,ge,Ie,Ve,Oe,T.depth,0,Ke,ke,null):t.texImage2D(ve,ge,Ie,Ve,Oe,0,Ke,ke,null)}t.bindFramebuffer(s.FRAMEBUFFER,I),St(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,pe,ve,we.__webglTexture,0,mt(T)):(ve===s.TEXTURE_2D||ve>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&ve<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,pe,ve,we.__webglTexture,ge),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Se(I,T,J){if(s.bindRenderbuffer(s.RENDERBUFFER,I),T.depthBuffer){const pe=T.depthTexture,ve=pe&&pe.isDepthTexture?pe.type:null,ge=R(T.stencilBuffer,ve),Ke=T.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ke=mt(T);St(T)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ke,ge,T.width,T.height):J?s.renderbufferStorageMultisample(s.RENDERBUFFER,ke,ge,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,ge,T.width,T.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,Ke,s.RENDERBUFFER,I)}else{const pe=T.textures;for(let ve=0;ve<pe.length;ve++){const ge=pe[ve],Ke=l.convert(ge.format,ge.colorSpace),ke=l.convert(ge.type),Ie=N(ge.internalFormat,Ke,ke,ge.colorSpace),gt=mt(T);J&&St(T)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,gt,Ie,T.width,T.height):St(T)?d.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,gt,Ie,T.width,T.height):s.renderbufferStorage(s.RENDERBUFFER,Ie,T.width,T.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Pe(I,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,I),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const pe=r.get(T.depthTexture);pe.__renderTarget=T,(!pe.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),de(T.depthTexture,0);const ve=pe.__webglTexture,ge=mt(T);if(T.depthTexture.format===Va)St(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,ve,0);else if(T.depthTexture.format===Qa)St(T)?d.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0,ge):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,ve,0);else throw new Error("Unknown depthTexture format")}function He(I){const T=r.get(I),J=I.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==I.depthTexture){const pe=I.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),pe){const ve=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,pe.removeEventListener("dispose",ve)};pe.addEventListener("dispose",ve),T.__depthDisposeCallback=ve}T.__boundDepthTexture=pe}if(I.depthTexture&&!T.__autoAllocateDepthBuffer){if(J)throw new Error("target.depthTexture not supported in Cube render targets");Pe(T.__webglFramebuffer,I)}else if(J){T.__webglDepthbuffer=[];for(let pe=0;pe<6;pe++)if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer[pe]),T.__webglDepthbuffer[pe]===void 0)T.__webglDepthbuffer[pe]=s.createRenderbuffer(),Se(T.__webglDepthbuffer[pe],I,!1);else{const ve=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ge=T.__webglDepthbuffer[pe];s.bindRenderbuffer(s.RENDERBUFFER,ge),s.framebufferRenderbuffer(s.FRAMEBUFFER,ve,s.RENDERBUFFER,ge)}}else if(t.bindFramebuffer(s.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=s.createRenderbuffer(),Se(T.__webglDepthbuffer,I,!1);else{const pe=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ve=T.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,ve),s.framebufferRenderbuffer(s.FRAMEBUFFER,pe,s.RENDERBUFFER,ve)}t.bindFramebuffer(s.FRAMEBUFFER,null)}function it(I,T,J){const pe=r.get(I);T!==void 0&&be(pe.__webglFramebuffer,I,I.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),J!==void 0&&He(I)}function Ht(I){const T=I.texture,J=r.get(I),pe=r.get(T);I.addEventListener("dispose",P);const ve=I.textures,ge=I.isWebGLCubeRenderTarget===!0,Ke=ve.length>1;if(Ke||(pe.__webglTexture===void 0&&(pe.__webglTexture=s.createTexture()),pe.__version=T.version,u.memory.textures++),ge){J.__webglFramebuffer=[];for(let ke=0;ke<6;ke++)if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer[ke]=[];for(let Ie=0;Ie<T.mipmaps.length;Ie++)J.__webglFramebuffer[ke][Ie]=s.createFramebuffer()}else J.__webglFramebuffer[ke]=s.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){J.__webglFramebuffer=[];for(let ke=0;ke<T.mipmaps.length;ke++)J.__webglFramebuffer[ke]=s.createFramebuffer()}else J.__webglFramebuffer=s.createFramebuffer();if(Ke)for(let ke=0,Ie=ve.length;ke<Ie;ke++){const gt=r.get(ve[ke]);gt.__webglTexture===void 0&&(gt.__webglTexture=s.createTexture(),u.memory.textures++)}if(I.samples>0&&St(I)===!1){J.__webglMultisampledFramebuffer=s.createFramebuffer(),J.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,J.__webglMultisampledFramebuffer);for(let ke=0;ke<ve.length;ke++){const Ie=ve[ke];J.__webglColorRenderbuffer[ke]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,J.__webglColorRenderbuffer[ke]);const gt=l.convert(Ie.format,Ie.colorSpace),we=l.convert(Ie.type),Ve=N(Ie.internalFormat,gt,we,Ie.colorSpace,I.isXRRenderTarget===!0),Oe=mt(I);s.renderbufferStorageMultisample(s.RENDERBUFFER,Oe,Ve,I.width,I.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ke,s.RENDERBUFFER,J.__webglColorRenderbuffer[ke])}s.bindRenderbuffer(s.RENDERBUFFER,null),I.depthBuffer&&(J.__webglDepthRenderbuffer=s.createRenderbuffer(),Se(J.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(ge){t.bindTexture(s.TEXTURE_CUBE_MAP,pe.__webglTexture),ie(s.TEXTURE_CUBE_MAP,T);for(let ke=0;ke<6;ke++)if(T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)be(J.__webglFramebuffer[ke][Ie],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,Ie);else be(J.__webglFramebuffer[ke],I,T,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ke,0);M(T)&&S(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ke){for(let ke=0,Ie=ve.length;ke<Ie;ke++){const gt=ve[ke],we=r.get(gt);t.bindTexture(s.TEXTURE_2D,we.__webglTexture),ie(s.TEXTURE_2D,gt),be(J.__webglFramebuffer,I,gt,s.COLOR_ATTACHMENT0+ke,s.TEXTURE_2D,0),M(gt)&&S(s.TEXTURE_2D)}t.unbindTexture()}else{let ke=s.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(ke=I.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),t.bindTexture(ke,pe.__webglTexture),ie(ke,T),T.mipmaps&&T.mipmaps.length>0)for(let Ie=0;Ie<T.mipmaps.length;Ie++)be(J.__webglFramebuffer[Ie],I,T,s.COLOR_ATTACHMENT0,ke,Ie);else be(J.__webglFramebuffer,I,T,s.COLOR_ATTACHMENT0,ke,0);M(T)&&S(ke),t.unbindTexture()}I.depthBuffer&&He(I)}function At(I){const T=I.textures;for(let J=0,pe=T.length;J<pe;J++){const ve=T[J];if(M(ve)){const ge=L(I),Ke=r.get(ve).__webglTexture;t.bindTexture(ge,Ke),S(ge),t.unbindTexture()}}}const Gt=[],K=[];function yn(I){if(I.samples>0){if(St(I)===!1){const T=I.textures,J=I.width,pe=I.height;let ve=s.COLOR_BUFFER_BIT;const ge=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Ke=r.get(I),ke=T.length>1;if(ke)for(let Ie=0;Ie<T.length;Ie++)t.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ke.__webglFramebuffer);for(let Ie=0;Ie<T.length;Ie++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(ve|=s.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(ve|=s.STENCIL_BUFFER_BIT)),ke){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Ke.__webglColorRenderbuffer[Ie]);const gt=r.get(T[Ie]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,gt,0)}s.blitFramebuffer(0,0,J,pe,0,0,J,pe,ve,s.NEAREST),h===!0&&(Gt.length=0,K.length=0,Gt.push(s.COLOR_ATTACHMENT0+Ie),I.depthBuffer&&I.resolveDepthBuffer===!1&&(Gt.push(ge),K.push(ge),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,K)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Gt))}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ke)for(let Ie=0;Ie<T.length;Ie++){t.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.RENDERBUFFER,Ke.__webglColorRenderbuffer[Ie]);const gt=r.get(T[Ie]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Ke.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ie,s.TEXTURE_2D,gt,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Ke.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.resolveDepthBuffer===!1&&h){const T=I.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[T])}}}function mt(I){return Math.min(a.maxSamples,I.samples)}function St(I){const T=r.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function et(I){const T=u.render.frame;g.get(I)!==T&&(g.set(I,T),I.update())}function Ut(I,T){const J=I.colorSpace,pe=I.format,ve=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||J!==eo&&J!==us&&(It.getTransfer(J)===Vt?(pe!==Yi||ve!==Ir)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",J)),T}function Je(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(f.width=I.naturalWidth||I.width,f.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(f.width=I.displayWidth,f.height=I.displayHeight):(f.width=I.width,f.height=I.height),f}this.allocateTextureUnit=$,this.resetTextureUnits=te,this.setTexture2D=de,this.setTexture2DArray=oe,this.setTexture3D=he,this.setTextureCube=j,this.rebindTextures=it,this.setupRenderTarget=Ht,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=yn,this.setupDepthRenderbuffer=He,this.setupFrameBufferTexture=be,this.useMultisampledRTT=St}function ub(s,e){function t(r,a=us){let l;const u=It.getTransfer(a);if(r===Ir)return s.UNSIGNED_BYTE;if(r===Pf)return s.UNSIGNED_SHORT_4_4_4_4;if(r===kf)return s.UNSIGNED_SHORT_5_5_5_1;if(r===a_)return s.UNSIGNED_INT_5_9_9_9_REV;if(r===r_)return s.BYTE;if(r===s_)return s.SHORT;if(r===Jo)return s.UNSIGNED_SHORT;if(r===Rf)return s.INT;if(r===Ks)return s.UNSIGNED_INT;if(r===kr)return s.FLOAT;if(r===el)return s.HALF_FLOAT;if(r===o_)return s.ALPHA;if(r===l_)return s.RGB;if(r===Yi)return s.RGBA;if(r===c_)return s.LUMINANCE;if(r===u_)return s.LUMINANCE_ALPHA;if(r===Va)return s.DEPTH_COMPONENT;if(r===Qa)return s.DEPTH_STENCIL;if(r===d_)return s.RED;if(r===Df)return s.RED_INTEGER;if(r===h_)return s.RG;if(r===Lf)return s.RG_INTEGER;if(r===Nf)return s.RGBA_INTEGER;if(r===Fc||r===Oc||r===zc||r===Bc)if(u===Vt)if(l=e.get("WEBGL_compressed_texture_s3tc_srgb"),l!==null){if(r===Fc)return l.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Oc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===zc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Bc)return l.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(l=e.get("WEBGL_compressed_texture_s3tc"),l!==null){if(r===Fc)return l.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Oc)return l.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===zc)return l.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Bc)return l.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Gh||r===jh||r===Vh||r===Wh)if(l=e.get("WEBGL_compressed_texture_pvrtc"),l!==null){if(r===Gh)return l.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===jh)return l.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Vh)return l.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Wh)return l.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Xh||r===Kh||r===Yh)if(l=e.get("WEBGL_compressed_texture_etc"),l!==null){if(r===Xh||r===Kh)return u===Vt?l.COMPRESSED_SRGB8_ETC2:l.COMPRESSED_RGB8_ETC2;if(r===Yh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:l.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===$h||r===qh||r===Zh||r===Qh||r===Jh||r===ef||r===tf||r===nf||r===rf||r===sf||r===af||r===of||r===lf||r===cf)if(l=e.get("WEBGL_compressed_texture_astc"),l!==null){if(r===$h)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:l.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===qh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:l.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Zh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:l.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Qh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:l.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Jh)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:l.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===ef)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:l.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===tf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:l.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===nf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:l.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===rf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:l.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===sf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:l.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===af)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:l.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===of)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:l.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===lf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:l.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===cf)return u===Vt?l.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:l.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Hc||r===uf||r===df)if(l=e.get("EXT_texture_compression_bptc"),l!==null){if(r===Hc)return u===Vt?l.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:l.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===uf)return l.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===df)return l.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===f_||r===hf||r===ff||r===pf)if(l=e.get("EXT_texture_compression_rgtc"),l!==null){if(r===Hc)return l.COMPRESSED_RED_RGTC1_EXT;if(r===hf)return l.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ff)return l.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===pf)return l.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Za?s.UNSIGNED_INT_24_8:s[r]!==void 0?s[r]:null}return{convert:t}}class db extends Ci{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class Xi extends _n{constructor(){super(),this.isGroup=!0,this.type="Group"}}const hb={type:"move"};class Sh{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const r of e.hand.values())this._getHandJoint(t,r)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,r){let a=null,l=null,u=null;const d=this._targetRay,h=this._grip,f=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(f&&e.hand){u=!0;for(const E of e.hand.values()){const M=t.getJointPose(E,r),S=this._getHandJoint(f,E);M!==null&&(S.matrix.fromArray(M.transform.matrix),S.matrix.decompose(S.position,S.rotation,S.scale),S.matrixWorldNeedsUpdate=!0,S.jointRadius=M.radius),S.visible=M!==null}const g=f.joints["index-finger-tip"],v=f.joints["thumb-tip"],m=g.position.distanceTo(v.position),x=.02,w=.005;f.inputState.pinching&&m>x+w?(f.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!f.inputState.pinching&&m<=x-w&&(f.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else h!==null&&e.gripSpace&&(l=t.getPose(e.gripSpace,r),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1));d!==null&&(a=t.getPose(e.targetRaySpace,r),a===null&&l!==null&&(a=l),a!==null&&(d.matrix.fromArray(a.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,a.linearVelocity?(d.hasLinearVelocity=!0,d.linearVelocity.copy(a.linearVelocity)):d.hasLinearVelocity=!1,a.angularVelocity?(d.hasAngularVelocity=!0,d.angularVelocity.copy(a.angularVelocity)):d.hasAngularVelocity=!1,this.dispatchEvent(hb)))}return d!==null&&(d.visible=a!==null),h!==null&&(h.visible=l!==null),f!==null&&(f.visible=u!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const r=new Xi;r.matrixAutoUpdate=!1,r.visible=!1,e.joints[t.jointName]=r,e.add(r)}return e.joints[t.jointName]}}const fb=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,pb=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class mb{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,r){if(this.texture===null){const a=new qn,l=e.properties.get(a);l.__webglTexture=t.texture,(t.depthNear!=r.depthNear||t.depthFar!=r.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=a}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,r=new gs({vertexShader:fb,fragmentShader:pb,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ee(new Xs(20,20),r)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class gb extends qs{constructor(e,t){super();const r=this;let a=null,l=1,u=null,d="local-floor",h=1,f=null,g=null,v=null,m=null,x=null,w=null;const E=new mb,M=t.getContextAttributes();let S=null,L=null;const N=[],R=[],O=new ot;let z=null;const P=new Ci;P.viewport=new an;const U=new Ci;U.viewport=new an;const k=[P,U],A=new db;let H=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let me=N[ee];return me===void 0&&(me=new Sh,N[ee]=me),me.getTargetRaySpace()},this.getControllerGrip=function(ee){let me=N[ee];return me===void 0&&(me=new Sh,N[ee]=me),me.getGripSpace()},this.getHand=function(ee){let me=N[ee];return me===void 0&&(me=new Sh,N[ee]=me),me.getHandSpace()};function $(ee){const me=R.indexOf(ee.inputSource);if(me===-1)return;const be=N[me];be!==void 0&&(be.update(ee.inputSource,ee.frame,f||u),be.dispatchEvent({type:ee.type,data:ee.inputSource}))}function le(){a.removeEventListener("select",$),a.removeEventListener("selectstart",$),a.removeEventListener("selectend",$),a.removeEventListener("squeeze",$),a.removeEventListener("squeezestart",$),a.removeEventListener("squeezeend",$),a.removeEventListener("end",le),a.removeEventListener("inputsourceschange",de);for(let ee=0;ee<N.length;ee++){const me=R[ee];me!==null&&(R[ee]=null,N[ee].disconnect(me))}H=null,te=null,E.reset(),e.setRenderTarget(S),x=null,m=null,v=null,a=null,L=null,Fe.stop(),r.isPresenting=!1,e.setPixelRatio(z),e.setSize(O.width,O.height,!1),r.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){l=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){d=ee,r.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return f||u},this.setReferenceSpace=function(ee){f=ee},this.getBaseLayer=function(){return m!==null?m:x},this.getBinding=function(){return v},this.getFrame=function(){return w},this.getSession=function(){return a},this.setSession=async function(ee){if(a=ee,a!==null){if(S=e.getRenderTarget(),a.addEventListener("select",$),a.addEventListener("selectstart",$),a.addEventListener("selectend",$),a.addEventListener("squeeze",$),a.addEventListener("squeezestart",$),a.addEventListener("squeezeend",$),a.addEventListener("end",le),a.addEventListener("inputsourceschange",de),M.xrCompatible!==!0&&await t.makeXRCompatible(),z=e.getPixelRatio(),e.getSize(O),a.renderState.layers===void 0){const me={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:l};x=new XRWebGLLayer(a,t,me),a.updateRenderState({baseLayer:x}),e.setPixelRatio(1),e.setSize(x.framebufferWidth,x.framebufferHeight,!1),L=new Ys(x.framebufferWidth,x.framebufferHeight,{format:Yi,type:Ir,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil})}else{let me=null,be=null,Se=null;M.depth&&(Se=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,me=M.stencil?Qa:Va,be=M.stencil?Za:Ks);const Pe={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:l};v=new XRWebGLBinding(a,t),m=v.createProjectionLayer(Pe),a.updateRenderState({layers:[m]}),e.setPixelRatio(1),e.setSize(m.textureWidth,m.textureHeight,!1),L=new Ys(m.textureWidth,m.textureHeight,{format:Yi,type:Ir,depthTexture:new A_(m.textureWidth,m.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,me),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(h),f=null,u=await a.requestReferenceSpace(d),Fe.setContext(a),Fe.start(),r.isPresenting=!0,r.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(a!==null)return a.environmentBlendMode},this.getDepthTexture=function(){return E.getDepthTexture()};function de(ee){for(let me=0;me<ee.removed.length;me++){const be=ee.removed[me],Se=R.indexOf(be);Se>=0&&(R[Se]=null,N[Se].disconnect(be))}for(let me=0;me<ee.added.length;me++){const be=ee.added[me];let Se=R.indexOf(be);if(Se===-1){for(let He=0;He<N.length;He++)if(He>=R.length){R.push(be),Se=He;break}else if(R[He]===null){R[He]=be,Se=He;break}if(Se===-1)break}const Pe=N[Se];Pe&&Pe.connect(be)}}const oe=new q,he=new q;function j(ee,me,be){oe.setFromMatrixPosition(me.matrixWorld),he.setFromMatrixPosition(be.matrixWorld);const Se=oe.distanceTo(he),Pe=me.projectionMatrix.elements,He=be.projectionMatrix.elements,it=Pe[14]/(Pe[10]-1),Ht=Pe[14]/(Pe[10]+1),At=(Pe[9]+1)/Pe[5],Gt=(Pe[9]-1)/Pe[5],K=(Pe[8]-1)/Pe[0],yn=(He[8]+1)/He[0],mt=it*K,St=it*yn,et=Se/(-K+yn),Ut=et*-K;if(me.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(Ut),ee.translateZ(et),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert(),Pe[10]===-1)ee.projectionMatrix.copy(me.projectionMatrix),ee.projectionMatrixInverse.copy(me.projectionMatrixInverse);else{const Je=it+et,I=Ht+et,T=mt-Ut,J=St+(Se-Ut),pe=At*Ht/I*Je,ve=Gt*Ht/I*Je;ee.projectionMatrix.makePerspective(T,J,pe,ve,Je,I),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}}function ue(ee,me){me===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(me.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(a===null)return;let me=ee.near,be=ee.far;E.texture!==null&&(E.depthNear>0&&(me=E.depthNear),E.depthFar>0&&(be=E.depthFar)),A.near=U.near=P.near=me,A.far=U.far=P.far=be,(H!==A.near||te!==A.far)&&(a.updateRenderState({depthNear:A.near,depthFar:A.far}),H=A.near,te=A.far),P.layers.mask=ee.layers.mask|2,U.layers.mask=ee.layers.mask|4,A.layers.mask=P.layers.mask|U.layers.mask;const Se=ee.parent,Pe=A.cameras;ue(A,Se);for(let He=0;He<Pe.length;He++)ue(Pe[He],Se);Pe.length===2?j(A,P,U):A.projectionMatrix.copy(P.projectionMatrix),ae(ee,A,Se)};function ae(ee,me,be){be===null?ee.matrix.copy(me.matrixWorld):(ee.matrix.copy(be.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(me.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(me.projectionMatrix),ee.projectionMatrixInverse.copy(me.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=gf*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return A},this.getFoveation=function(){if(!(m===null&&x===null))return h},this.setFoveation=function(ee){h=ee,m!==null&&(m.fixedFoveation=ee),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=ee)},this.hasDepthSensing=function(){return E.texture!==null},this.getDepthSensingMesh=function(){return E.getMesh(A)};let B=null;function ie(ee,me){if(g=me.getViewerPose(f||u),w=me,g!==null){const be=g.views;x!==null&&(e.setRenderTargetFramebuffer(L,x.framebuffer),e.setRenderTarget(L));let Se=!1;be.length!==A.cameras.length&&(A.cameras.length=0,Se=!0);for(let He=0;He<be.length;He++){const it=be[He];let Ht=null;if(x!==null)Ht=x.getViewport(it);else{const Gt=v.getViewSubImage(m,it);Ht=Gt.viewport,He===0&&(e.setRenderTargetTextures(L,Gt.colorTexture,m.ignoreDepthValues?void 0:Gt.depthStencilTexture),e.setRenderTarget(L))}let At=k[He];At===void 0&&(At=new Ci,At.layers.enable(He),At.viewport=new an,k[He]=At),At.matrix.fromArray(it.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(it.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),He===0&&(A.matrix.copy(At.matrix),A.matrix.decompose(A.position,A.quaternion,A.scale)),Se===!0&&A.cameras.push(At)}const Pe=a.enabledFeatures;if(Pe&&Pe.includes("depth-sensing")){const He=v.getDepthInformation(be[0]);He&&He.isValid&&He.texture&&E.init(e,He,a.renderState)}}for(let be=0;be<N.length;be++){const Se=R[be],Pe=N[be];Se!==null&&Pe!==void 0&&Pe.update(Se,me,f||u)}B&&B(ee,me),me.detectedPlanes&&r.dispatchEvent({type:"planesdetected",data:me}),w=null}const Fe=new b_;Fe.setAnimationLoop(ie),this.setAnimationLoop=function(ee){B=ee},this.dispose=function(){}}}const Is=new Zi,_b=new Jt;function vb(s,e){function t(M,S){M.matrixAutoUpdate===!0&&M.updateMatrix(),S.value.copy(M.matrix)}function r(M,S){S.color.getRGB(M.fogColor.value,M_(s)),S.isFog?(M.fogNear.value=S.near,M.fogFar.value=S.far):S.isFogExp2&&(M.fogDensity.value=S.density)}function a(M,S,L,N,R){S.isMeshBasicMaterial||S.isMeshLambertMaterial?l(M,S):S.isMeshToonMaterial?(l(M,S),v(M,S)):S.isMeshPhongMaterial?(l(M,S),g(M,S)):S.isMeshStandardMaterial?(l(M,S),m(M,S),S.isMeshPhysicalMaterial&&x(M,S,R)):S.isMeshMatcapMaterial?(l(M,S),w(M,S)):S.isMeshDepthMaterial?l(M,S):S.isMeshDistanceMaterial?(l(M,S),E(M,S)):S.isMeshNormalMaterial?l(M,S):S.isLineBasicMaterial?(u(M,S),S.isLineDashedMaterial&&d(M,S)):S.isPointsMaterial?h(M,S,L,N):S.isSpriteMaterial?f(M,S):S.isShadowMaterial?(M.color.value.copy(S.color),M.opacity.value=S.opacity):S.isShaderMaterial&&(S.uniformsNeedUpdate=!1)}function l(M,S){M.opacity.value=S.opacity,S.color&&M.diffuse.value.copy(S.color),S.emissive&&M.emissive.value.copy(S.emissive).multiplyScalar(S.emissiveIntensity),S.map&&(M.map.value=S.map,t(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,t(S.alphaMap,M.alphaMapTransform)),S.bumpMap&&(M.bumpMap.value=S.bumpMap,t(S.bumpMap,M.bumpMapTransform),M.bumpScale.value=S.bumpScale,S.side===ai&&(M.bumpScale.value*=-1)),S.normalMap&&(M.normalMap.value=S.normalMap,t(S.normalMap,M.normalMapTransform),M.normalScale.value.copy(S.normalScale),S.side===ai&&M.normalScale.value.negate()),S.displacementMap&&(M.displacementMap.value=S.displacementMap,t(S.displacementMap,M.displacementMapTransform),M.displacementScale.value=S.displacementScale,M.displacementBias.value=S.displacementBias),S.emissiveMap&&(M.emissiveMap.value=S.emissiveMap,t(S.emissiveMap,M.emissiveMapTransform)),S.specularMap&&(M.specularMap.value=S.specularMap,t(S.specularMap,M.specularMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest);const L=e.get(S),N=L.envMap,R=L.envMapRotation;N&&(M.envMap.value=N,Is.copy(R),Is.x*=-1,Is.y*=-1,Is.z*=-1,N.isCubeTexture&&N.isRenderTargetTexture===!1&&(Is.y*=-1,Is.z*=-1),M.envMapRotation.value.setFromMatrix4(_b.makeRotationFromEuler(Is)),M.flipEnvMap.value=N.isCubeTexture&&N.isRenderTargetTexture===!1?-1:1,M.reflectivity.value=S.reflectivity,M.ior.value=S.ior,M.refractionRatio.value=S.refractionRatio),S.lightMap&&(M.lightMap.value=S.lightMap,M.lightMapIntensity.value=S.lightMapIntensity,t(S.lightMap,M.lightMapTransform)),S.aoMap&&(M.aoMap.value=S.aoMap,M.aoMapIntensity.value=S.aoMapIntensity,t(S.aoMap,M.aoMapTransform))}function u(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,S.map&&(M.map.value=S.map,t(S.map,M.mapTransform))}function d(M,S){M.dashSize.value=S.dashSize,M.totalSize.value=S.dashSize+S.gapSize,M.scale.value=S.scale}function h(M,S,L,N){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.size.value=S.size*L,M.scale.value=N*.5,S.map&&(M.map.value=S.map,t(S.map,M.uvTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,t(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function f(M,S){M.diffuse.value.copy(S.color),M.opacity.value=S.opacity,M.rotation.value=S.rotation,S.map&&(M.map.value=S.map,t(S.map,M.mapTransform)),S.alphaMap&&(M.alphaMap.value=S.alphaMap,t(S.alphaMap,M.alphaMapTransform)),S.alphaTest>0&&(M.alphaTest.value=S.alphaTest)}function g(M,S){M.specular.value.copy(S.specular),M.shininess.value=Math.max(S.shininess,1e-4)}function v(M,S){S.gradientMap&&(M.gradientMap.value=S.gradientMap)}function m(M,S){M.metalness.value=S.metalness,S.metalnessMap&&(M.metalnessMap.value=S.metalnessMap,t(S.metalnessMap,M.metalnessMapTransform)),M.roughness.value=S.roughness,S.roughnessMap&&(M.roughnessMap.value=S.roughnessMap,t(S.roughnessMap,M.roughnessMapTransform)),S.envMap&&(M.envMapIntensity.value=S.envMapIntensity)}function x(M,S,L){M.ior.value=S.ior,S.sheen>0&&(M.sheenColor.value.copy(S.sheenColor).multiplyScalar(S.sheen),M.sheenRoughness.value=S.sheenRoughness,S.sheenColorMap&&(M.sheenColorMap.value=S.sheenColorMap,t(S.sheenColorMap,M.sheenColorMapTransform)),S.sheenRoughnessMap&&(M.sheenRoughnessMap.value=S.sheenRoughnessMap,t(S.sheenRoughnessMap,M.sheenRoughnessMapTransform))),S.clearcoat>0&&(M.clearcoat.value=S.clearcoat,M.clearcoatRoughness.value=S.clearcoatRoughness,S.clearcoatMap&&(M.clearcoatMap.value=S.clearcoatMap,t(S.clearcoatMap,M.clearcoatMapTransform)),S.clearcoatRoughnessMap&&(M.clearcoatRoughnessMap.value=S.clearcoatRoughnessMap,t(S.clearcoatRoughnessMap,M.clearcoatRoughnessMapTransform)),S.clearcoatNormalMap&&(M.clearcoatNormalMap.value=S.clearcoatNormalMap,t(S.clearcoatNormalMap,M.clearcoatNormalMapTransform),M.clearcoatNormalScale.value.copy(S.clearcoatNormalScale),S.side===ai&&M.clearcoatNormalScale.value.negate())),S.dispersion>0&&(M.dispersion.value=S.dispersion),S.iridescence>0&&(M.iridescence.value=S.iridescence,M.iridescenceIOR.value=S.iridescenceIOR,M.iridescenceThicknessMinimum.value=S.iridescenceThicknessRange[0],M.iridescenceThicknessMaximum.value=S.iridescenceThicknessRange[1],S.iridescenceMap&&(M.iridescenceMap.value=S.iridescenceMap,t(S.iridescenceMap,M.iridescenceMapTransform)),S.iridescenceThicknessMap&&(M.iridescenceThicknessMap.value=S.iridescenceThicknessMap,t(S.iridescenceThicknessMap,M.iridescenceThicknessMapTransform))),S.transmission>0&&(M.transmission.value=S.transmission,M.transmissionSamplerMap.value=L.texture,M.transmissionSamplerSize.value.set(L.width,L.height),S.transmissionMap&&(M.transmissionMap.value=S.transmissionMap,t(S.transmissionMap,M.transmissionMapTransform)),M.thickness.value=S.thickness,S.thicknessMap&&(M.thicknessMap.value=S.thicknessMap,t(S.thicknessMap,M.thicknessMapTransform)),M.attenuationDistance.value=S.attenuationDistance,M.attenuationColor.value.copy(S.attenuationColor)),S.anisotropy>0&&(M.anisotropyVector.value.set(S.anisotropy*Math.cos(S.anisotropyRotation),S.anisotropy*Math.sin(S.anisotropyRotation)),S.anisotropyMap&&(M.anisotropyMap.value=S.anisotropyMap,t(S.anisotropyMap,M.anisotropyMapTransform))),M.specularIntensity.value=S.specularIntensity,M.specularColor.value.copy(S.specularColor),S.specularColorMap&&(M.specularColorMap.value=S.specularColorMap,t(S.specularColorMap,M.specularColorMapTransform)),S.specularIntensityMap&&(M.specularIntensityMap.value=S.specularIntensityMap,t(S.specularIntensityMap,M.specularIntensityMapTransform))}function w(M,S){S.matcap&&(M.matcap.value=S.matcap)}function E(M,S){const L=e.get(S).light;M.referencePosition.value.setFromMatrixPosition(L.matrixWorld),M.nearDistance.value=L.shadow.camera.near,M.farDistance.value=L.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:a}}function xb(s,e,t,r){let a={},l={},u=[];const d=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function h(L,N){const R=N.program;r.uniformBlockBinding(L,R)}function f(L,N){let R=a[L.id];R===void 0&&(w(L),R=g(L),a[L.id]=R,L.addEventListener("dispose",M));const O=N.program;r.updateUBOMapping(L,O);const z=e.render.frame;l[L.id]!==z&&(m(L),l[L.id]=z)}function g(L){const N=v();L.__bindingPointIndex=N;const R=s.createBuffer(),O=L.__size,z=L.usage;return s.bindBuffer(s.UNIFORM_BUFFER,R),s.bufferData(s.UNIFORM_BUFFER,O,z),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,N,R),R}function v(){for(let L=0;L<d;L++)if(u.indexOf(L)===-1)return u.push(L),L;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(L){const N=a[L.id],R=L.uniforms,O=L.__cache;s.bindBuffer(s.UNIFORM_BUFFER,N);for(let z=0,P=R.length;z<P;z++){const U=Array.isArray(R[z])?R[z]:[R[z]];for(let k=0,A=U.length;k<A;k++){const H=U[k];if(x(H,z,k,O)===!0){const te=H.__offset,$=Array.isArray(H.value)?H.value:[H.value];let le=0;for(let de=0;de<$.length;de++){const oe=$[de],he=E(oe);typeof oe=="number"||typeof oe=="boolean"?(H.__data[0]=oe,s.bufferSubData(s.UNIFORM_BUFFER,te+le,H.__data)):oe.isMatrix3?(H.__data[0]=oe.elements[0],H.__data[1]=oe.elements[1],H.__data[2]=oe.elements[2],H.__data[3]=0,H.__data[4]=oe.elements[3],H.__data[5]=oe.elements[4],H.__data[6]=oe.elements[5],H.__data[7]=0,H.__data[8]=oe.elements[6],H.__data[9]=oe.elements[7],H.__data[10]=oe.elements[8],H.__data[11]=0):(oe.toArray(H.__data,le),le+=he.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,te,H.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function x(L,N,R,O){const z=L.value,P=N+"_"+R;if(O[P]===void 0)return typeof z=="number"||typeof z=="boolean"?O[P]=z:O[P]=z.clone(),!0;{const U=O[P];if(typeof z=="number"||typeof z=="boolean"){if(U!==z)return O[P]=z,!0}else if(U.equals(z)===!1)return U.copy(z),!0}return!1}function w(L){const N=L.uniforms;let R=0;const O=16;for(let P=0,U=N.length;P<U;P++){const k=Array.isArray(N[P])?N[P]:[N[P]];for(let A=0,H=k.length;A<H;A++){const te=k[A],$=Array.isArray(te.value)?te.value:[te.value];for(let le=0,de=$.length;le<de;le++){const oe=$[le],he=E(oe),j=R%O,ue=j%he.boundary,ae=j+ue;R+=ue,ae!==0&&O-ae<he.storage&&(R+=O-ae),te.__data=new Float32Array(he.storage/Float32Array.BYTES_PER_ELEMENT),te.__offset=R,R+=he.storage}}}const z=R%O;return z>0&&(R+=O-z),L.__size=R,L.__cache={},this}function E(L){const N={boundary:0,storage:0};return typeof L=="number"||typeof L=="boolean"?(N.boundary=4,N.storage=4):L.isVector2?(N.boundary=8,N.storage=8):L.isVector3||L.isColor?(N.boundary=16,N.storage=12):L.isVector4?(N.boundary=16,N.storage=16):L.isMatrix3?(N.boundary=48,N.storage=48):L.isMatrix4?(N.boundary=64,N.storage=64):L.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",L),N}function M(L){const N=L.target;N.removeEventListener("dispose",M);const R=u.indexOf(N.__bindingPointIndex);u.splice(R,1),s.deleteBuffer(a[N.id]),delete a[N.id],delete l[N.id]}function S(){for(const L in a)s.deleteBuffer(a[L]);u=[],a={},l={}}return{bind:h,update:f,dispose:S}}class yb{constructor(e={}){const{canvas:t=lS(),context:r=null,depth:a=!0,stencil:l=!1,alpha:u=!1,antialias:d=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:f=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reverseDepthBuffer:m=!1}=e;this.isWebGLRenderer=!0;let x;if(r!==null){if(typeof WebGLRenderingContext<"u"&&r instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=r.getContextAttributes().alpha}else x=u;const w=new Uint32Array(4),E=new Int32Array(4);let M=null,S=null;const L=[],N=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$n,this.toneMapping=fs,this.toneMappingExposure=1;const R=this;let O=!1,z=0,P=0,U=null,k=-1,A=null;const H=new an,te=new an;let $=null;const le=new yt(0);let de=0,oe=t.width,he=t.height,j=1,ue=null,ae=null;const B=new an(0,0,oe,he),ie=new an(0,0,oe,he);let Fe=!1;const ee=new Uf;let me=!1,be=!1;const Se=new Jt,Pe=new Jt,He=new q,it=new an,Ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let At=!1;function Gt(){return U===null?j:1}let K=r;function yn(C,X){return t.getContext(C,X)}try{const C={alpha:!0,depth:a,stencil:l,antialias:d,premultipliedAlpha:h,preserveDrawingBuffer:f,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Cf}`),t.addEventListener("webglcontextlost",_e,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",Le,!1),K===null){const X="webgl2";if(K=yn(X,C),K===null)throw yn(X)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let mt,St,et,Ut,Je,I,T,J,pe,ve,ge,Ke,ke,Ie,gt,we,Ve,Oe,rt,Ge,Mt,lt,Tt,W;function De(){mt=new bw(K),mt.init(),lt=new ub(K,mt),St=new xw(K,mt,e,lt),et=new ob(K,mt),St.reverseDepthBuffer&&m&&et.buffers.depth.setReversed(!0),Ut=new Cw(K),Je=new XE,I=new cb(K,mt,et,Je,St,lt,Ut),T=new Sw(R),J=new Ew(R),pe=new IS(K),Tt=new _w(K,pe),ve=new Tw(K,pe,Ut,Tt),ge=new Pw(K,ve,pe,Ut),rt=new Rw(K,St,I),we=new yw(Je),Ke=new WE(R,T,J,mt,St,Tt,we),ke=new vb(R,Je),Ie=new YE,gt=new eb(mt),Oe=new gw(R,T,J,et,ge,x,h),Ve=new sb(R,ge,St),W=new xb(K,Ut,St,et),Ge=new vw(K,mt,Ut),Mt=new Aw(K,mt,Ut),Ut.programs=Ke.programs,R.capabilities=St,R.extensions=mt,R.properties=Je,R.renderLists=Ie,R.shadowMap=Ve,R.state=et,R.info=Ut}De();const ce=new gb(R,K);this.xr=ce,this.getContext=function(){return K},this.getContextAttributes=function(){return K.getContextAttributes()},this.forceContextLoss=function(){const C=mt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=mt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(C){C!==void 0&&(j=C,this.setSize(oe,he,!1))},this.getSize=function(C){return C.set(oe,he)},this.setSize=function(C,X,re=!0){if(ce.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}oe=C,he=X,t.width=Math.floor(C*j),t.height=Math.floor(X*j),re===!0&&(t.style.width=C+"px",t.style.height=X+"px"),this.setViewport(0,0,C,X)},this.getDrawingBufferSize=function(C){return C.set(oe*j,he*j).floor()},this.setDrawingBufferSize=function(C,X,re){oe=C,he=X,j=re,t.width=Math.floor(C*re),t.height=Math.floor(X*re),this.setViewport(0,0,C,X)},this.getCurrentViewport=function(C){return C.copy(H)},this.getViewport=function(C){return C.copy(B)},this.setViewport=function(C,X,re,se){C.isVector4?B.set(C.x,C.y,C.z,C.w):B.set(C,X,re,se),et.viewport(H.copy(B).multiplyScalar(j).round())},this.getScissor=function(C){return C.copy(ie)},this.setScissor=function(C,X,re,se){C.isVector4?ie.set(C.x,C.y,C.z,C.w):ie.set(C,X,re,se),et.scissor(te.copy(ie).multiplyScalar(j).round())},this.getScissorTest=function(){return Fe},this.setScissorTest=function(C){et.setScissorTest(Fe=C)},this.setOpaqueSort=function(C){ue=C},this.setTransparentSort=function(C){ae=C},this.getClearColor=function(C){return C.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor.apply(Oe,arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha.apply(Oe,arguments)},this.clear=function(C=!0,X=!0,re=!0){let se=0;if(C){let Y=!1;if(U!==null){const Ce=U.texture.format;Y=Ce===Nf||Ce===Lf||Ce===Df}if(Y){const Ce=U.texture.type,Te=Ce===Ir||Ce===Ks||Ce===Jo||Ce===Za||Ce===Pf||Ce===kf,qe=Oe.getClearColor(),Ye=Oe.getClearAlpha(),ut=qe.r,ht=qe.g,Ze=qe.b;Te?(w[0]=ut,w[1]=ht,w[2]=Ze,w[3]=Ye,K.clearBufferuiv(K.COLOR,0,w)):(E[0]=ut,E[1]=ht,E[2]=Ze,E[3]=Ye,K.clearBufferiv(K.COLOR,0,E))}else se|=K.COLOR_BUFFER_BIT}X&&(se|=K.DEPTH_BUFFER_BIT),re&&(se|=K.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),K.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",_e,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",Le,!1),Ie.dispose(),gt.dispose(),Je.dispose(),T.dispose(),J.dispose(),ge.dispose(),Tt.dispose(),W.dispose(),Ke.dispose(),ce.dispose(),ce.removeEventListener("sessionstart",Ur),ce.removeEventListener("sessionend",Qi),Pi.stop()};function _e(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),O=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),O=!1;const C=Ut.autoReset,X=Ve.enabled,re=Ve.autoUpdate,se=Ve.needsUpdate,Y=Ve.type;De(),Ut.autoReset=C,Ve.enabled=X,Ve.autoUpdate=re,Ve.needsUpdate=se,Ve.type=Y}function Le(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ct(C){const X=C.target;X.removeEventListener("dispose",ct),zt(X)}function zt(C){on(C),Je.remove(C)}function on(C){const X=Je.get(C).programs;X!==void 0&&(X.forEach(function(re){Ke.releaseProgram(re)}),C.isShaderMaterial&&Ke.releaseShaderCache(C))}this.renderBufferDirect=function(C,X,re,se,Y,Ce){X===null&&(X=Ht);const Te=Y.isMesh&&Y.matrixWorld.determinant()<0,qe=je(C,X,re,se,Y);et.setMaterial(se,Te);let Ye=re.index,ut=1;if(se.wireframe===!0){if(Ye=ve.getWireframeAttribute(re),Ye===void 0)return;ut=2}const ht=re.drawRange,Ze=re.attributes.position;let Lt=ht.start*ut,Bt=(ht.start+ht.count)*ut;Ce!==null&&(Lt=Math.max(Lt,Ce.start*ut),Bt=Math.min(Bt,(Ce.start+Ce.count)*ut)),Ye!==null?(Lt=Math.max(Lt,0),Bt=Math.min(Bt,Ye.count)):Ze!=null&&(Lt=Math.max(Lt,0),Bt=Math.min(Bt,Ze.count));const Pt=Bt-Lt;if(Pt<0||Pt===1/0)return;Tt.setup(Y,se,qe,re,Ye);let Dn,_t=Ge;if(Ye!==null&&(Dn=pe.get(Ye),_t=Mt,_t.setIndex(Dn)),Y.isMesh)se.wireframe===!0?(et.setLineWidth(se.wireframeLinewidth*Gt()),_t.setMode(K.LINES)):_t.setMode(K.TRIANGLES);else if(Y.isLine){let tt=se.linewidth;tt===void 0&&(tt=1),et.setLineWidth(tt*Gt()),Y.isLineSegments?_t.setMode(K.LINES):Y.isLineLoop?_t.setMode(K.LINE_LOOP):_t.setMode(K.LINE_STRIP)}else Y.isPoints?_t.setMode(K.POINTS):Y.isSprite&&_t.setMode(K.TRIANGLES);if(Y.isBatchedMesh)if(Y._multiDrawInstances!==null)_t.renderMultiDrawInstances(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount,Y._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))_t.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else{const tt=Y._multiDrawStarts,Ni=Y._multiDrawCounts,Ft=Y._multiDrawCount,Ln=Ye?pe.get(Ye).bytesPerElement:1,Ii=Je.get(se).currentProgram.getUniforms();for(let fn=0;fn<Ft;fn++)Ii.setValue(K,"_gl_DrawID",fn),_t.render(tt[fn]/Ln,Ni[fn])}else if(Y.isInstancedMesh)_t.renderInstances(Lt,Pt,Y.count);else if(re.isInstancedBufferGeometry){const tt=re._maxInstanceCount!==void 0?re._maxInstanceCount:1/0,Ni=Math.min(re.instanceCount,tt);_t.renderInstances(Lt,Pt,Ni)}else _t.render(Lt,Pt)};function Dt(C,X,re){C.transparent===!0&&C.side===Ki&&C.forceSinglePass===!1?(C.side=ai,C.needsUpdate=!0,li(C,X,re),C.side=ms,C.needsUpdate=!0,li(C,X,re),C.side=Ki):li(C,X,re)}this.compile=function(C,X,re=null){re===null&&(re=C),S=gt.get(re),S.init(X),N.push(S),re.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),C!==re&&C.traverseVisible(function(Y){Y.isLight&&Y.layers.test(X.layers)&&(S.pushLight(Y),Y.castShadow&&S.pushShadow(Y))}),S.setupLights();const se=new Set;return C.traverse(function(Y){if(!(Y.isMesh||Y.isPoints||Y.isLine||Y.isSprite))return;const Ce=Y.material;if(Ce)if(Array.isArray(Ce))for(let Te=0;Te<Ce.length;Te++){const qe=Ce[Te];Dt(qe,re,Y),se.add(qe)}else Dt(Ce,re,Y),se.add(Ce)}),N.pop(),S=null,se},this.compileAsync=function(C,X,re=null){const se=this.compile(C,X,re);return new Promise(Y=>{function Ce(){if(se.forEach(function(Te){Je.get(Te).currentProgram.isReady()&&se.delete(Te)}),se.size===0){Y(C);return}setTimeout(Ce,10)}mt.get("KHR_parallel_shader_compile")!==null?Ce():setTimeout(Ce,10)})};let kn=null;function Tn(C){kn&&kn(C)}function Ur(){Pi.stop()}function Qi(){Pi.start()}const Pi=new b_;Pi.setAnimationLoop(Tn),typeof self<"u"&&Pi.setContext(self),this.setAnimationLoop=function(C){kn=C,ce.setAnimationLoop(C),C===null?Pi.stop():Pi.start()},ce.addEventListener("sessionstart",Ur),ce.addEventListener("sessionend",Qi),this.render=function(C,X){if(X!==void 0&&X.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(O===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),X.parent===null&&X.matrixWorldAutoUpdate===!0&&X.updateMatrixWorld(),ce.enabled===!0&&ce.isPresenting===!0&&(ce.cameraAutoUpdate===!0&&ce.updateCamera(X),X=ce.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,X,U),S=gt.get(C,N.length),S.init(X),N.push(S),Pe.multiplyMatrices(X.projectionMatrix,X.matrixWorldInverse),ee.setFromProjectionMatrix(Pe),be=this.localClippingEnabled,me=we.init(this.clippingPlanes,be),M=Ie.get(C,L.length),M.init(),L.push(M),ce.enabled===!0&&ce.isPresenting===!0){const Ce=R.xr.getDepthSensingMesh();Ce!==null&&ki(Ce,X,-1/0,R.sortObjects)}ki(C,X,0,R.sortObjects),M.finish(),R.sortObjects===!0&&M.sort(ue,ae),At=ce.enabled===!1||ce.isPresenting===!1||ce.hasDepthSensing()===!1,At&&Oe.addToRenderList(M,C),this.info.render.frame++,me===!0&&we.beginShadows();const re=S.state.shadowsArray;Ve.render(re,C,X),me===!0&&we.endShadows(),this.info.autoReset===!0&&this.info.reset();const se=M.opaque,Y=M.transmissive;if(S.setupLights(),X.isArrayCamera){const Ce=X.cameras;if(Y.length>0)for(let Te=0,qe=Ce.length;Te<qe;Te++){const Ye=Ce[Te];Di(se,Y,C,Ye)}At&&Oe.render(C);for(let Te=0,qe=Ce.length;Te<qe;Te++){const Ye=Ce[Te];ur(M,C,Ye,Ye.viewport)}}else Y.length>0&&Di(se,Y,C,X),At&&Oe.render(C),ur(M,C,X);U!==null&&(I.updateMultisampleRenderTarget(U),I.updateRenderTargetMipmap(U)),C.isScene===!0&&C.onAfterRender(R,C,X),Tt.resetDefaultState(),k=-1,A=null,N.pop(),N.length>0?(S=N[N.length-1],me===!0&&we.setGlobalState(R.clippingPlanes,S.state.camera)):S=null,L.pop(),L.length>0?M=L[L.length-1]:M=null};function ki(C,X,re,se){if(C.visible===!1)return;if(C.layers.test(X.layers)){if(C.isGroup)re=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(X);else if(C.isLight)S.pushLight(C),C.castShadow&&S.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||ee.intersectsSprite(C)){se&&it.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Pe);const Te=ge.update(C),qe=C.material;qe.visible&&M.push(C,Te,qe,re,it.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||ee.intersectsObject(C))){const Te=ge.update(C),qe=C.material;if(se&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),it.copy(C.boundingSphere.center)):(Te.boundingSphere===null&&Te.computeBoundingSphere(),it.copy(Te.boundingSphere.center)),it.applyMatrix4(C.matrixWorld).applyMatrix4(Pe)),Array.isArray(qe)){const Ye=Te.groups;for(let ut=0,ht=Ye.length;ut<ht;ut++){const Ze=Ye[ut],Lt=qe[Ze.materialIndex];Lt&&Lt.visible&&M.push(C,Te,Lt,re,it.z,Ze)}}else qe.visible&&M.push(C,Te,qe,re,it.z,null)}}const Ce=C.children;for(let Te=0,qe=Ce.length;Te<qe;Te++)ki(Ce[Te],X,re,se)}function ur(C,X,re,se){const Y=C.opaque,Ce=C.transmissive,Te=C.transparent;S.setupLightsView(re),me===!0&&we.setGlobalState(R.clippingPlanes,re),se&&et.viewport(H.copy(se)),Y.length>0&&Li(Y,X,re),Ce.length>0&&Li(Ce,X,re),Te.length>0&&Li(Te,X,re),et.buffers.depth.setTest(!0),et.buffers.depth.setMask(!0),et.buffers.color.setMask(!0),et.setPolygonOffset(!1)}function Di(C,X,re,se){if((re.isScene===!0?re.overrideMaterial:null)!==null)return;S.state.transmissionRenderTarget[se.id]===void 0&&(S.state.transmissionRenderTarget[se.id]=new Ys(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?el:Ir,minFilter:Vs,samples:4,stencilBuffer:l,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:It.workingColorSpace}));const Ce=S.state.transmissionRenderTarget[se.id],Te=se.viewport||H;Ce.setSize(Te.z,Te.w);const qe=R.getRenderTarget();R.setRenderTarget(Ce),R.getClearColor(le),de=R.getClearAlpha(),de<1&&R.setClearColor(16777215,.5),R.clear(),At&&Oe.render(re);const Ye=R.toneMapping;R.toneMapping=fs;const ut=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),S.setupLightsView(se),me===!0&&we.setGlobalState(R.clippingPlanes,se),Li(C,re,se),I.updateMultisampleRenderTarget(Ce),I.updateRenderTargetMipmap(Ce),mt.has("WEBGL_multisampled_render_to_texture")===!1){let ht=!1;for(let Ze=0,Lt=X.length;Ze<Lt;Ze++){const Bt=X[Ze],Pt=Bt.object,Dn=Bt.geometry,_t=Bt.material,tt=Bt.group;if(_t.side===Ki&&Pt.layers.test(se.layers)){const Ni=_t.side;_t.side=ai,_t.needsUpdate=!0,Fr(Pt,re,se,Dn,_t,tt),_t.side=Ni,_t.needsUpdate=!0,ht=!0}}ht===!0&&(I.updateMultisampleRenderTarget(Ce),I.updateRenderTargetMipmap(Ce))}R.setRenderTarget(qe),R.setClearColor(le,de),ut!==void 0&&(se.viewport=ut),R.toneMapping=Ye}function Li(C,X,re){const se=X.isScene===!0?X.overrideMaterial:null;for(let Y=0,Ce=C.length;Y<Ce;Y++){const Te=C[Y],qe=Te.object,Ye=Te.geometry,ut=se===null?Te.material:se,ht=Te.group;qe.layers.test(re.layers)&&Fr(qe,X,re,Ye,ut,ht)}}function Fr(C,X,re,se,Y,Ce){C.onBeforeRender(R,X,re,se,Y,Ce),C.modelViewMatrix.multiplyMatrices(re.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),Y.onBeforeRender(R,X,re,se,C,Ce),Y.transparent===!0&&Y.side===Ki&&Y.forceSinglePass===!1?(Y.side=ai,Y.needsUpdate=!0,R.renderBufferDirect(re,X,se,Y,C,Ce),Y.side=ms,Y.needsUpdate=!0,R.renderBufferDirect(re,X,se,Y,C,Ce),Y.side=Ki):R.renderBufferDirect(re,X,se,Y,C,Ce),C.onAfterRender(R,X,re,se,Y,Ce)}function li(C,X,re){X.isScene!==!0&&(X=Ht);const se=Je.get(C),Y=S.state.lights,Ce=S.state.shadowsArray,Te=Y.state.version,qe=Ke.getParameters(C,Y.state,Ce,X,re),Ye=Ke.getProgramCacheKey(qe);let ut=se.programs;se.environment=C.isMeshStandardMaterial?X.environment:null,se.fog=X.fog,se.envMap=(C.isMeshStandardMaterial?J:T).get(C.envMap||se.environment),se.envMapRotation=se.environment!==null&&C.envMap===null?X.environmentRotation:C.envMapRotation,ut===void 0&&(C.addEventListener("dispose",ct),ut=new Map,se.programs=ut);let ht=ut.get(Ye);if(ht!==void 0){if(se.currentProgram===ht&&se.lightsStateVersion===Te)return fe(C,qe),ht}else qe.uniforms=Ke.getUniforms(C),C.onBeforeCompile(qe,R),ht=Ke.acquireProgram(qe,Ye),ut.set(Ye,ht),se.uniforms=qe.uniforms;const Ze=se.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ze.clippingPlanes=we.uniform),fe(C,qe),se.needsLights=ci(C),se.lightsStateVersion=Te,se.needsLights&&(Ze.ambientLightColor.value=Y.state.ambient,Ze.lightProbe.value=Y.state.probe,Ze.directionalLights.value=Y.state.directional,Ze.directionalLightShadows.value=Y.state.directionalShadow,Ze.spotLights.value=Y.state.spot,Ze.spotLightShadows.value=Y.state.spotShadow,Ze.rectAreaLights.value=Y.state.rectArea,Ze.ltc_1.value=Y.state.rectAreaLTC1,Ze.ltc_2.value=Y.state.rectAreaLTC2,Ze.pointLights.value=Y.state.point,Ze.pointLightShadows.value=Y.state.pointShadow,Ze.hemisphereLights.value=Y.state.hemi,Ze.directionalShadowMap.value=Y.state.directionalShadowMap,Ze.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Ze.spotShadowMap.value=Y.state.spotShadowMap,Ze.spotLightMatrix.value=Y.state.spotLightMatrix,Ze.spotLightMap.value=Y.state.spotLightMap,Ze.pointShadowMap.value=Y.state.pointShadowMap,Ze.pointShadowMatrix.value=Y.state.pointShadowMatrix),se.currentProgram=ht,se.uniformsList=null,ht}function D(C){if(C.uniformsList===null){const X=C.currentProgram.getUniforms();C.uniformsList=Gc.seqWithValue(X.seq,C.uniforms)}return C.uniformsList}function fe(C,X){const re=Je.get(C);re.outputColorSpace=X.outputColorSpace,re.batching=X.batching,re.batchingColor=X.batchingColor,re.instancing=X.instancing,re.instancingColor=X.instancingColor,re.instancingMorph=X.instancingMorph,re.skinning=X.skinning,re.morphTargets=X.morphTargets,re.morphNormals=X.morphNormals,re.morphColors=X.morphColors,re.morphTargetsCount=X.morphTargetsCount,re.numClippingPlanes=X.numClippingPlanes,re.numIntersection=X.numClipIntersection,re.vertexAlphas=X.vertexAlphas,re.vertexTangents=X.vertexTangents,re.toneMapping=X.toneMapping}function je(C,X,re,se,Y){X.isScene!==!0&&(X=Ht),I.resetTextureUnits();const Ce=X.fog,Te=se.isMeshStandardMaterial?X.environment:null,qe=U===null?R.outputColorSpace:U.isXRRenderTarget===!0?U.texture.colorSpace:eo,Ye=(se.isMeshStandardMaterial?J:T).get(se.envMap||Te),ut=se.vertexColors===!0&&!!re.attributes.color&&re.attributes.color.itemSize===4,ht=!!re.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Ze=!!re.morphAttributes.position,Lt=!!re.morphAttributes.normal,Bt=!!re.morphAttributes.color;let Pt=fs;se.toneMapped&&(U===null||U.isXRRenderTarget===!0)&&(Pt=R.toneMapping);const Dn=re.morphAttributes.position||re.morphAttributes.normal||re.morphAttributes.color,_t=Dn!==void 0?Dn.length:0,tt=Je.get(se),Ni=S.state.lights;if(me===!0&&(be===!0||C!==A)){const Gn=C===A&&se.id===k;we.setState(se,C,Gn)}let Ft=!1;se.version===tt.__version?(tt.needsLights&&tt.lightsStateVersion!==Ni.state.version||tt.outputColorSpace!==qe||Y.isBatchedMesh&&tt.batching===!1||!Y.isBatchedMesh&&tt.batching===!0||Y.isBatchedMesh&&tt.batchingColor===!0&&Y.colorTexture===null||Y.isBatchedMesh&&tt.batchingColor===!1&&Y.colorTexture!==null||Y.isInstancedMesh&&tt.instancing===!1||!Y.isInstancedMesh&&tt.instancing===!0||Y.isSkinnedMesh&&tt.skinning===!1||!Y.isSkinnedMesh&&tt.skinning===!0||Y.isInstancedMesh&&tt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&tt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&tt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&tt.instancingMorph===!1&&Y.morphTexture!==null||tt.envMap!==Ye||se.fog===!0&&tt.fog!==Ce||tt.numClippingPlanes!==void 0&&(tt.numClippingPlanes!==we.numPlanes||tt.numIntersection!==we.numIntersection)||tt.vertexAlphas!==ut||tt.vertexTangents!==ht||tt.morphTargets!==Ze||tt.morphNormals!==Lt||tt.morphColors!==Bt||tt.toneMapping!==Pt||tt.morphTargetsCount!==_t)&&(Ft=!0):(Ft=!0,tt.__version=se.version);let Ln=tt.currentProgram;Ft===!0&&(Ln=li(se,X,Y));let Ii=!1,fn=!1,Ji=!1;const Yt=Ln.getUniforms(),vi=tt.uniforms;if(et.useProgram(Ln.program)&&(Ii=!0,fn=!0,Ji=!0),se.id!==k&&(k=se.id,fn=!0),Ii||A!==C){et.buffers.depth.getReversed()?(Se.copy(C.projectionMatrix),uS(Se),dS(Se),Yt.setValue(K,"projectionMatrix",Se)):Yt.setValue(K,"projectionMatrix",C.projectionMatrix),Yt.setValue(K,"viewMatrix",C.matrixWorldInverse);const xi=Yt.map.cameraPosition;xi!==void 0&&xi.setValue(K,He.setFromMatrixPosition(C.matrixWorld)),St.logarithmicDepthBuffer&&Yt.setValue(K,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&Yt.setValue(K,"isOrthographic",C.isOrthographicCamera===!0),A!==C&&(A=C,fn=!0,Ji=!0)}if(Y.isSkinnedMesh){Yt.setOptional(K,Y,"bindMatrix"),Yt.setOptional(K,Y,"bindMatrixInverse");const Gn=Y.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),Yt.setValue(K,"boneTexture",Gn.boneTexture,I))}Y.isBatchedMesh&&(Yt.setOptional(K,Y,"batchingTexture"),Yt.setValue(K,"batchingTexture",Y._matricesTexture,I),Yt.setOptional(K,Y,"batchingIdTexture"),Yt.setValue(K,"batchingIdTexture",Y._indirectTexture,I),Yt.setOptional(K,Y,"batchingColorTexture"),Y._colorsTexture!==null&&Yt.setValue(K,"batchingColorTexture",Y._colorsTexture,I));const dr=re.morphAttributes;if((dr.position!==void 0||dr.normal!==void 0||dr.color!==void 0)&&rt.update(Y,re,Ln),(fn||tt.receiveShadow!==Y.receiveShadow)&&(tt.receiveShadow=Y.receiveShadow,Yt.setValue(K,"receiveShadow",Y.receiveShadow)),se.isMeshGouraudMaterial&&se.envMap!==null&&(vi.envMap.value=Ye,vi.flipEnvMap.value=Ye.isCubeTexture&&Ye.isRenderTargetTexture===!1?-1:1),se.isMeshStandardMaterial&&se.envMap===null&&X.environment!==null&&(vi.envMapIntensity.value=X.environmentIntensity),fn&&(Yt.setValue(K,"toneMappingExposure",R.toneMappingExposure),tt.needsLights&&ft(vi,Ji),Ce&&se.fog===!0&&ke.refreshFogUniforms(vi,Ce),ke.refreshMaterialUniforms(vi,se,j,he,S.state.transmissionRenderTarget[C.id]),Gc.upload(K,D(tt),vi,I)),se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Gc.upload(K,D(tt),vi,I),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&Yt.setValue(K,"center",Y.center),Yt.setValue(K,"modelViewMatrix",Y.modelViewMatrix),Yt.setValue(K,"normalMatrix",Y.normalMatrix),Yt.setValue(K,"modelMatrix",Y.matrixWorld),se.isShaderMaterial||se.isRawShaderMaterial){const Gn=se.uniformsGroups;for(let xi=0,Zn=Gn.length;xi<Zn;xi++){const nl=Gn[xi];W.update(nl,Ln),W.bind(nl,Ln)}}return Ln}function ft(C,X){C.ambientLightColor.needsUpdate=X,C.lightProbe.needsUpdate=X,C.directionalLights.needsUpdate=X,C.directionalLightShadows.needsUpdate=X,C.pointLights.needsUpdate=X,C.pointLightShadows.needsUpdate=X,C.spotLights.needsUpdate=X,C.spotLightShadows.needsUpdate=X,C.rectAreaLights.needsUpdate=X,C.hemisphereLights.needsUpdate=X}function ci(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return z},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return U},this.setRenderTargetTextures=function(C,X,re){Je.get(C.texture).__webglTexture=X,Je.get(C.depthTexture).__webglTexture=re;const se=Je.get(C);se.__hasExternalTextures=!0,se.__autoAllocateDepthBuffer=re===void 0,se.__autoAllocateDepthBuffer||mt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),se.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,X){const re=Je.get(C);re.__webglFramebuffer=X,re.__useDefaultFramebuffer=X===void 0},this.setRenderTarget=function(C,X=0,re=0){U=C,z=X,P=re;let se=!0,Y=null,Ce=!1,Te=!1;if(C){const Ye=Je.get(C);if(Ye.__useDefaultFramebuffer!==void 0)et.bindFramebuffer(K.FRAMEBUFFER,null),se=!1;else if(Ye.__webglFramebuffer===void 0)I.setupRenderTarget(C);else if(Ye.__hasExternalTextures)I.rebindTextures(C,Je.get(C.texture).__webglTexture,Je.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ze=C.depthTexture;if(Ye.__boundDepthTexture!==Ze){if(Ze!==null&&Je.has(Ze)&&(C.width!==Ze.image.width||C.height!==Ze.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");I.setupDepthRenderbuffer(C)}}const ut=C.texture;(ut.isData3DTexture||ut.isDataArrayTexture||ut.isCompressedArrayTexture)&&(Te=!0);const ht=Je.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ht[X])?Y=ht[X][re]:Y=ht[X],Ce=!0):C.samples>0&&I.useMultisampledRTT(C)===!1?Y=Je.get(C).__webglMultisampledFramebuffer:Array.isArray(ht)?Y=ht[re]:Y=ht,H.copy(C.viewport),te.copy(C.scissor),$=C.scissorTest}else H.copy(B).multiplyScalar(j).floor(),te.copy(ie).multiplyScalar(j).floor(),$=Fe;if(et.bindFramebuffer(K.FRAMEBUFFER,Y)&&se&&et.drawBuffers(C,Y),et.viewport(H),et.scissor(te),et.setScissorTest($),Ce){const Ye=Je.get(C.texture);K.framebufferTexture2D(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,K.TEXTURE_CUBE_MAP_POSITIVE_X+X,Ye.__webglTexture,re)}else if(Te){const Ye=Je.get(C.texture),ut=X||0;K.framebufferTextureLayer(K.FRAMEBUFFER,K.COLOR_ATTACHMENT0,Ye.__webglTexture,re||0,ut)}k=-1},this.readRenderTargetPixels=function(C,X,re,se,Y,Ce,Te){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let qe=Je.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Te!==void 0&&(qe=qe[Te]),qe){et.bindFramebuffer(K.FRAMEBUFFER,qe);try{const Ye=C.texture,ut=Ye.format,ht=Ye.type;if(!St.textureFormatReadable(ut)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!St.textureTypeReadable(ht)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}X>=0&&X<=C.width-se&&re>=0&&re<=C.height-Y&&K.readPixels(X,re,se,Y,lt.convert(ut),lt.convert(ht),Ce)}finally{const Ye=U!==null?Je.get(U).__webglFramebuffer:null;et.bindFramebuffer(K.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(C,X,re,se,Y,Ce,Te){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let qe=Je.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Te!==void 0&&(qe=qe[Te]),qe){const Ye=C.texture,ut=Ye.format,ht=Ye.type;if(!St.textureFormatReadable(ut))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!St.textureTypeReadable(ht))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(X>=0&&X<=C.width-se&&re>=0&&re<=C.height-Y){et.bindFramebuffer(K.FRAMEBUFFER,qe);const Ze=K.createBuffer();K.bindBuffer(K.PIXEL_PACK_BUFFER,Ze),K.bufferData(K.PIXEL_PACK_BUFFER,Ce.byteLength,K.STREAM_READ),K.readPixels(X,re,se,Y,lt.convert(ut),lt.convert(ht),0);const Lt=U!==null?Je.get(U).__webglFramebuffer:null;et.bindFramebuffer(K.FRAMEBUFFER,Lt);const Bt=K.fenceSync(K.SYNC_GPU_COMMANDS_COMPLETE,0);return K.flush(),await cS(K,Bt,4),K.bindBuffer(K.PIXEL_PACK_BUFFER,Ze),K.getBufferSubData(K.PIXEL_PACK_BUFFER,0,Ce),K.deleteBuffer(Ze),K.deleteSync(Bt),Ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,X=null,re=0){C.isTexture!==!0&&(Vo("WebGLRenderer: copyFramebufferToTexture function signature has changed."),X=arguments[0]||null,C=arguments[1]);const se=Math.pow(2,-re),Y=Math.floor(C.image.width*se),Ce=Math.floor(C.image.height*se),Te=X!==null?X.x:0,qe=X!==null?X.y:0;I.setTexture2D(C,0),K.copyTexSubImage2D(K.TEXTURE_2D,re,0,0,Te,qe,Y,Ce),et.unbindTexture()},this.copyTextureToTexture=function(C,X,re=null,se=null,Y=0){C.isTexture!==!0&&(Vo("WebGLRenderer: copyTextureToTexture function signature has changed."),se=arguments[0]||null,C=arguments[1],X=arguments[2],Y=arguments[3]||0,re=null);let Ce,Te,qe,Ye,ut,ht,Ze,Lt,Bt;const Pt=C.isCompressedTexture?C.mipmaps[Y]:C.image;re!==null?(Ce=re.max.x-re.min.x,Te=re.max.y-re.min.y,qe=re.isBox3?re.max.z-re.min.z:1,Ye=re.min.x,ut=re.min.y,ht=re.isBox3?re.min.z:0):(Ce=Pt.width,Te=Pt.height,qe=Pt.depth||1,Ye=0,ut=0,ht=0),se!==null?(Ze=se.x,Lt=se.y,Bt=se.z):(Ze=0,Lt=0,Bt=0);const Dn=lt.convert(X.format),_t=lt.convert(X.type);let tt;X.isData3DTexture?(I.setTexture3D(X,0),tt=K.TEXTURE_3D):X.isDataArrayTexture||X.isCompressedArrayTexture?(I.setTexture2DArray(X,0),tt=K.TEXTURE_2D_ARRAY):(I.setTexture2D(X,0),tt=K.TEXTURE_2D),K.pixelStorei(K.UNPACK_FLIP_Y_WEBGL,X.flipY),K.pixelStorei(K.UNPACK_PREMULTIPLY_ALPHA_WEBGL,X.premultiplyAlpha),K.pixelStorei(K.UNPACK_ALIGNMENT,X.unpackAlignment);const Ni=K.getParameter(K.UNPACK_ROW_LENGTH),Ft=K.getParameter(K.UNPACK_IMAGE_HEIGHT),Ln=K.getParameter(K.UNPACK_SKIP_PIXELS),Ii=K.getParameter(K.UNPACK_SKIP_ROWS),fn=K.getParameter(K.UNPACK_SKIP_IMAGES);K.pixelStorei(K.UNPACK_ROW_LENGTH,Pt.width),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Pt.height),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Ye),K.pixelStorei(K.UNPACK_SKIP_ROWS,ut),K.pixelStorei(K.UNPACK_SKIP_IMAGES,ht);const Ji=C.isDataArrayTexture||C.isData3DTexture,Yt=X.isDataArrayTexture||X.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){const vi=Je.get(C),dr=Je.get(X),Gn=Je.get(vi.__renderTarget),xi=Je.get(dr.__renderTarget);et.bindFramebuffer(K.READ_FRAMEBUFFER,Gn.__webglFramebuffer),et.bindFramebuffer(K.DRAW_FRAMEBUFFER,xi.__webglFramebuffer);for(let Zn=0;Zn<qe;Zn++)Ji&&K.framebufferTextureLayer(K.READ_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Je.get(C).__webglTexture,Y,ht+Zn),C.isDepthTexture?(Yt&&K.framebufferTextureLayer(K.DRAW_FRAMEBUFFER,K.COLOR_ATTACHMENT0,Je.get(X).__webglTexture,Y,Bt+Zn),K.blitFramebuffer(Ye,ut,Ce,Te,Ze,Lt,Ce,Te,K.DEPTH_BUFFER_BIT,K.NEAREST)):Yt?K.copyTexSubImage3D(tt,Y,Ze,Lt,Bt+Zn,Ye,ut,Ce,Te):K.copyTexSubImage2D(tt,Y,Ze,Lt,Bt+Zn,Ye,ut,Ce,Te);et.bindFramebuffer(K.READ_FRAMEBUFFER,null),et.bindFramebuffer(K.DRAW_FRAMEBUFFER,null)}else Yt?C.isDataTexture||C.isData3DTexture?K.texSubImage3D(tt,Y,Ze,Lt,Bt,Ce,Te,qe,Dn,_t,Pt.data):X.isCompressedArrayTexture?K.compressedTexSubImage3D(tt,Y,Ze,Lt,Bt,Ce,Te,qe,Dn,Pt.data):K.texSubImage3D(tt,Y,Ze,Lt,Bt,Ce,Te,qe,Dn,_t,Pt):C.isDataTexture?K.texSubImage2D(K.TEXTURE_2D,Y,Ze,Lt,Ce,Te,Dn,_t,Pt.data):C.isCompressedTexture?K.compressedTexSubImage2D(K.TEXTURE_2D,Y,Ze,Lt,Pt.width,Pt.height,Dn,Pt.data):K.texSubImage2D(K.TEXTURE_2D,Y,Ze,Lt,Ce,Te,Dn,_t,Pt);K.pixelStorei(K.UNPACK_ROW_LENGTH,Ni),K.pixelStorei(K.UNPACK_IMAGE_HEIGHT,Ft),K.pixelStorei(K.UNPACK_SKIP_PIXELS,Ln),K.pixelStorei(K.UNPACK_SKIP_ROWS,Ii),K.pixelStorei(K.UNPACK_SKIP_IMAGES,fn),Y===0&&X.generateMipmaps&&K.generateMipmap(tt),et.unbindTexture()},this.copyTextureToTexture3D=function(C,X,re=null,se=null,Y=0){return C.isTexture!==!0&&(Vo("WebGLRenderer: copyTextureToTexture3D function signature has changed."),re=arguments[0]||null,se=arguments[1]||null,C=arguments[2],X=arguments[3],Y=arguments[4]||0),Vo('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,X,re,se,Y)},this.initRenderTarget=function(C){Je.get(C).__webglFramebuffer===void 0&&I.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?I.setTextureCube(C,0):C.isData3DTexture?I.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?I.setTexture2DArray(C,0):I.setTexture2D(C,0),et.unbindTexture()},this.resetState=function(){z=0,P=0,U=null,et.reset(),Tt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Dr}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=It._getDrawingBufferColorSpace(e),t.unpackColorSpace=It._getUnpackColorSpace()}}class Of{constructor(e,t=1,r=1e3){this.isFog=!0,this.name="",this.color=new yt(e),this.near=t,this.far=r}clone(){return new Of(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class Sb extends _n{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zi,this.environmentIntensity=1,this.environmentRotation=new Zi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class Mb{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=mf,this.updateRanges=[],this.version=0,this.uuid=ps()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,r){e*=this.stride,r*=t.stride;for(let a=0,l=this.stride;a<l;a++)this.array[e+a]=t.array[r+a];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),r=new this.constructor(t,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=ps()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Wn=new q;class Kc{constructor(e,t,r,a=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=r,this.normalized=a}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,r=this.data.count;t<r;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix4(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}applyNormalMatrix(e){for(let t=0,r=this.count;t<r;t++)Wn.fromBufferAttribute(this,t),Wn.applyNormalMatrix(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}transformDirection(e){for(let t=0,r=this.count;t<r;t++)Wn.fromBufferAttribute(this,t),Wn.transformDirection(e),this.setXYZ(t,Wn.x,Wn.y,Wn.z);return this}getComponent(e,t){let r=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(r=lr(r,this.array)),r}setComponent(e,t,r){return this.normalized&&(r=Wt(r,this.array)),this.data.array[e*this.data.stride+this.offset+t]=r,this}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=lr(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=lr(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=lr(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=lr(t,this.array)),t}setXY(e,t,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),r=Wt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this}setXYZ(e,t,r,a){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),r=Wt(r,this.array),a=Wt(a,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this}setXYZW(e,t,r,a,l){return e=e*this.data.stride+this.offset,this.normalized&&(t=Wt(t,this.array),r=Wt(r,this.array),a=Wt(a,this.array),l=Wt(l,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=r,this.data.array[e+2]=a,this.data.array[e+3]=l,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return new qi(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new Kc(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const t=[];for(let r=0;r<this.count;r++){const a=r*this.data.stride+this.offset;for(let l=0;l<this.itemSize;l++)t.push(this.data.array[a+l])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class D_ extends Zs{static get type(){return"SpriteMaterial"}constructor(e){super(),this.isSpriteMaterial=!0,this.color=new yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}let Na;const zo=new q,Ia=new q,Ua=new q,Fa=new ot,Bo=new ot,L_=new Jt,bc=new q,Ho=new q,Tc=new q,Sg=new ot,Mh=new ot,Mg=new ot;class wb extends _n{constructor(e=new D_){if(super(),this.isSprite=!0,this.type="Sprite",Na===void 0){Na=new oi;const t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),r=new Mb(t,5);Na.setIndex([0,1,2,0,2,3]),Na.setAttribute("position",new Kc(r,3,0,!1)),Na.setAttribute("uv",new Kc(r,2,3,!1))}this.geometry=Na,this.material=e,this.center=new ot(.5,.5)}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ia.setFromMatrixScale(this.matrixWorld),L_.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ua.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ia.multiplyScalar(-Ua.z);const r=this.material.rotation;let a,l;r!==0&&(l=Math.cos(r),a=Math.sin(r));const u=this.center;Ac(bc.set(-.5,-.5,0),Ua,u,Ia,a,l),Ac(Ho.set(.5,-.5,0),Ua,u,Ia,a,l),Ac(Tc.set(.5,.5,0),Ua,u,Ia,a,l),Sg.set(0,0),Mh.set(1,0),Mg.set(1,1);let d=e.ray.intersectTriangle(bc,Ho,Tc,!1,zo);if(d===null&&(Ac(Ho.set(-.5,.5,0),Ua,u,Ia,a,l),Mh.set(0,1),d=e.ray.intersectTriangle(bc,Tc,Ho,!1,zo),d===null))return;const h=e.ray.origin.distanceTo(zo);h<e.near||h>e.far||t.push({distance:h,point:zo.clone(),uv:_i.getInterpolation(zo,bc,Ho,Tc,Sg,Mh,Mg,new ot),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}}function Ac(s,e,t,r,a,l){Fa.subVectors(s,t).addScalar(.5).multiply(r),a!==void 0?(Bo.x=l*Fa.x-a*Fa.y,Bo.y=a*Fa.x+l*Fa.y):Bo.copy(Fa),s.copy(e),s.x+=Bo.x,s.y+=Bo.y,s.applyMatrix4(L_)}class Yc extends Zs{static get type(){return"LineBasicMaterial"}constructor(e){super(),this.isLineBasicMaterial=!0,this.color=new yt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const $c=new q,qc=new q,wg=new Jt,Go=new lu,Cc=new ou,wh=new q,Eg=new q;class Eb extends _n{constructor(e=new oi,t=new Yc){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[0];for(let a=1,l=t.count;a<l;a++)$c.fromBufferAttribute(t,a-1),qc.fromBufferAttribute(t,a),r[a]=r[a-1],r[a]+=$c.distanceTo(qc);e.setAttribute("lineDistance",new cn(r,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const r=this.geometry,a=this.matrixWorld,l=e.params.Line.threshold,u=r.drawRange;if(r.boundingSphere===null&&r.computeBoundingSphere(),Cc.copy(r.boundingSphere),Cc.applyMatrix4(a),Cc.radius+=l,e.ray.intersectsSphere(Cc)===!1)return;wg.copy(a).invert(),Go.copy(e.ray).applyMatrix4(wg);const d=l/((this.scale.x+this.scale.y+this.scale.z)/3),h=d*d,f=this.isLineSegments?2:1,g=r.index,m=r.attributes.position;if(g!==null){const x=Math.max(0,u.start),w=Math.min(g.count,u.start+u.count);for(let E=x,M=w-1;E<M;E+=f){const S=g.getX(E),L=g.getX(E+1),N=Rc(this,e,Go,h,S,L);N&&t.push(N)}if(this.isLineLoop){const E=g.getX(w-1),M=g.getX(x),S=Rc(this,e,Go,h,E,M);S&&t.push(S)}}else{const x=Math.max(0,u.start),w=Math.min(m.count,u.start+u.count);for(let E=x,M=w-1;E<M;E+=f){const S=Rc(this,e,Go,h,E,E+1);S&&t.push(S)}if(this.isLineLoop){const E=Rc(this,e,Go,h,w-1,x);E&&t.push(E)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,r=Object.keys(t);if(r.length>0){const a=t[r[0]];if(a!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let l=0,u=a.length;l<u;l++){const d=a[l].name||String(l);this.morphTargetInfluences.push(0),this.morphTargetDictionary[d]=l}}}}}function Rc(s,e,t,r,a,l){const u=s.geometry.attributes.position;if($c.fromBufferAttribute(u,a),qc.fromBufferAttribute(u,l),t.distanceSqToSegment($c,qc,wh,Eg)>r)return;wh.applyMatrix4(s.matrixWorld);const h=e.ray.origin.distanceTo(wh);if(!(h<e.near||h>e.far))return{distance:h,point:Eg.clone().applyMatrix4(s.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:s}}const bg=new q,Tg=new q;class vf extends Eb{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,r=[];for(let a=0,l=t.count;a<l;a+=2)bg.fromBufferAttribute(t,a),Tg.fromBufferAttribute(t,a+1),r[a]=a===0?0:r[a-1],r[a+1]=r[a]+bg.distanceTo(Tg);e.setAttribute("lineDistance",new cn(r,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class uu extends qn{constructor(e,t,r,a,l,u,d,h,f){super(e,t,r,a,l,u,d,h,f),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Hs extends oi{constructor(e=1,t=1,r=1,a=32,l=1,u=!1,d=0,h=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:r,radialSegments:a,heightSegments:l,openEnded:u,thetaStart:d,thetaLength:h};const f=this;a=Math.floor(a),l=Math.floor(l);const g=[],v=[],m=[],x=[];let w=0;const E=[],M=r/2;let S=0;L(),u===!1&&(e>0&&N(!0),t>0&&N(!1)),this.setIndex(g),this.setAttribute("position",new cn(v,3)),this.setAttribute("normal",new cn(m,3)),this.setAttribute("uv",new cn(x,2));function L(){const R=new q,O=new q;let z=0;const P=(t-e)/r;for(let U=0;U<=l;U++){const k=[],A=U/l,H=A*(t-e)+e;for(let te=0;te<=a;te++){const $=te/a,le=$*h+d,de=Math.sin(le),oe=Math.cos(le);O.x=H*de,O.y=-A*r+M,O.z=H*oe,v.push(O.x,O.y,O.z),R.set(de,P,oe).normalize(),m.push(R.x,R.y,R.z),x.push($,1-A),k.push(w++)}E.push(k)}for(let U=0;U<a;U++)for(let k=0;k<l;k++){const A=E[k][U],H=E[k+1][U],te=E[k+1][U+1],$=E[k][U+1];(e>0||k!==0)&&(g.push(A,H,$),z+=3),(t>0||k!==l-1)&&(g.push(H,te,$),z+=3)}f.addGroup(S,z,0),S+=z}function N(R){const O=w,z=new ot,P=new q;let U=0;const k=R===!0?e:t,A=R===!0?1:-1;for(let te=1;te<=a;te++)v.push(0,M*A,0),m.push(0,A,0),x.push(.5,.5),w++;const H=w;for(let te=0;te<=a;te++){const le=te/a*h+d,de=Math.cos(le),oe=Math.sin(le);P.x=k*oe,P.y=M*A,P.z=k*de,v.push(P.x,P.y,P.z),m.push(0,A,0),z.x=de*.5+.5,z.y=oe*.5*A+.5,x.push(z.x,z.y),w++}for(let te=0;te<a;te++){const $=O+te,le=H+te;R===!0?g.push(le,le+1,$):g.push(le+1,le,$),U+=3}f.addGroup(S,U,R===!0?1:2),S+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Hs(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}const Pc=new q,kc=new q,Eh=new q,Dc=new _i;class Ag extends oi{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){const a=Math.pow(10,4),l=Math.cos($o*t),u=e.getIndex(),d=e.getAttribute("position"),h=u?u.count:d.count,f=[0,0,0],g=["a","b","c"],v=new Array(3),m={},x=[];for(let w=0;w<h;w+=3){u?(f[0]=u.getX(w),f[1]=u.getX(w+1),f[2]=u.getX(w+2)):(f[0]=w,f[1]=w+1,f[2]=w+2);const{a:E,b:M,c:S}=Dc;if(E.fromBufferAttribute(d,f[0]),M.fromBufferAttribute(d,f[1]),S.fromBufferAttribute(d,f[2]),Dc.getNormal(Eh),v[0]=`${Math.round(E.x*a)},${Math.round(E.y*a)},${Math.round(E.z*a)}`,v[1]=`${Math.round(M.x*a)},${Math.round(M.y*a)},${Math.round(M.z*a)}`,v[2]=`${Math.round(S.x*a)},${Math.round(S.y*a)},${Math.round(S.z*a)}`,!(v[0]===v[1]||v[1]===v[2]||v[2]===v[0]))for(let L=0;L<3;L++){const N=(L+1)%3,R=v[L],O=v[N],z=Dc[g[L]],P=Dc[g[N]],U=`${R}_${O}`,k=`${O}_${R}`;k in m&&m[k]?(Eh.dot(m[k].normal)<=l&&(x.push(z.x,z.y,z.z),x.push(P.x,P.y,P.z)),m[k]=null):U in m||(m[U]={index0:f[L],index1:f[N],normal:Eh.clone()})}}for(const w in m)if(m[w]){const{index0:E,index1:M}=m[w];Pc.fromBufferAttribute(d,E),kc.fromBufferAttribute(d,M),x.push(Pc.x,Pc.y,Pc.z),x.push(kc.x,kc.y,kc.z)}this.setAttribute("position",new cn(x,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}}class Zc extends oi{constructor(e=1,t=32,r=16,a=0,l=Math.PI*2,u=0,d=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:r,phiStart:a,phiLength:l,thetaStart:u,thetaLength:d},t=Math.max(3,Math.floor(t)),r=Math.max(2,Math.floor(r));const h=Math.min(u+d,Math.PI);let f=0;const g=[],v=new q,m=new q,x=[],w=[],E=[],M=[];for(let S=0;S<=r;S++){const L=[],N=S/r;let R=0;S===0&&u===0?R=.5/t:S===r&&h===Math.PI&&(R=-.5/t);for(let O=0;O<=t;O++){const z=O/t;v.x=-e*Math.cos(a+z*l)*Math.sin(u+N*d),v.y=e*Math.cos(u+N*d),v.z=e*Math.sin(a+z*l)*Math.sin(u+N*d),w.push(v.x,v.y,v.z),m.copy(v).normalize(),E.push(m.x,m.y,m.z),M.push(z+R,1-N),L.push(f++)}g.push(L)}for(let S=0;S<r;S++)for(let L=0;L<t;L++){const N=g[S][L+1],R=g[S][L],O=g[S+1][L],z=g[S+1][L+1];(S!==0||u>0)&&x.push(N,R,z),(S!==r-1||h<Math.PI)&&x.push(R,O,z)}this.setIndex(x),this.setAttribute("position",new cn(w,3)),this.setAttribute("normal",new cn(E,3)),this.setAttribute("uv",new cn(M,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Zc(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Qc extends oi{constructor(e=1,t=.4,r=12,a=48,l=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:r,tubularSegments:a,arc:l},r=Math.floor(r),a=Math.floor(a);const u=[],d=[],h=[],f=[],g=new q,v=new q,m=new q;for(let x=0;x<=r;x++)for(let w=0;w<=a;w++){const E=w/a*l,M=x/r*Math.PI*2;v.x=(e+t*Math.cos(M))*Math.cos(E),v.y=(e+t*Math.cos(M))*Math.sin(E),v.z=t*Math.sin(M),d.push(v.x,v.y,v.z),g.x=e*Math.cos(E),g.y=e*Math.sin(E),m.subVectors(v,g).normalize(),h.push(m.x,m.y,m.z),f.push(w/a),f.push(x/r)}for(let x=1;x<=r;x++)for(let w=1;w<=a;w++){const E=(a+1)*x+w-1,M=(a+1)*(x-1)+w-1,S=(a+1)*(x-1)+w,L=(a+1)*x+w;u.push(E,M,L),u.push(M,S,L)}this.setIndex(u),this.setAttribute("position",new cn(d,3)),this.setAttribute("normal",new cn(h,3)),this.setAttribute("uv",new cn(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Qc(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class pt extends Zs{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=p_,this.normalScale=new ot(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class jo extends pt{static get type(){return"MeshPhysicalMaterial"}constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new ot(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Hn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new yt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new yt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new yt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}}class N_ extends _n{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new yt(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class bb extends N_{constructor(e,t,r){super(e,r),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.groundColor=new yt(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const bh=new Jt,Cg=new q,Rg=new q;class Tb{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ot(512,512),this.map=null,this.mapPass=null,this.matrix=new Jt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Uf,this._frameExtents=new ot(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,r=this.matrix;Cg.setFromMatrixPosition(e.matrixWorld),t.position.copy(Cg),Rg.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rg),t.updateMatrixWorld(),bh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(bh),r.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),r.multiply(bh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class Ab extends Tb{constructor(){super(new T_(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class Pg extends N_{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(_n.DEFAULT_UP),this.updateMatrix(),this.target=new _n,this.shadow=new Ab}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class Cb{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=kg(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=kg();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function kg(){return performance.now()}const Dg=new Jt;class Rb{constructor(e,t,r=0,a=1/0){this.ray=new lu(e,t),this.near=r,this.far=a,this.camera=null,this.layers=new If,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Dg.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Dg),this}intersectObject(e,t=!0,r=[]){return xf(e,this,r,t),r.sort(Lg),r}intersectObjects(e,t=!0,r=[]){for(let a=0,l=e.length;a<l;a++)xf(e[a],this,r,t);return r.sort(Lg),r}}function Lg(s,e){return s.distance-e.distance}function xf(s,e,t,r){let a=!0;if(s.layers.test(e.layers)&&s.raycast(e,t)===!1&&(a=!1),a===!0&&r===!0){const l=s.children;for(let u=0,d=l.length;u<d;u++)xf(l[u],e,t,!0)}}class Ng{constructor(e=1,t=0,r=0){return this.radius=e,this.phi=t,this.theta=r,this}set(e,t,r){return this.radius=e,this.phi=t,this.theta=r,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,r){return this.radius=Math.sqrt(e*e+t*t+r*r),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,r),this.phi=Math.acos(Hn(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class Pb extends vf{constructor(e=10,t=10,r=4473924,a=8947848){r=new yt(r),a=new yt(a);const l=t/2,u=e/t,d=e/2,h=[],f=[];for(let m=0,x=0,w=-d;m<=t;m++,w+=u){h.push(-d,0,w,d,0,w),h.push(w,0,-d,w,0,d);const E=m===l?r:a;E.toArray(f,x),x+=3,E.toArray(f,x),x+=3,E.toArray(f,x),x+=3,E.toArray(f,x),x+=3}const g=new oi;g.setAttribute("position",new cn(h,3)),g.setAttribute("color",new cn(f,3));const v=new Yc({vertexColors:!0,toneMapped:!1});super(g,v),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class kb extends qs{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(){}disconnect(){}dispose(){}update(){}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Cf}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Cf);const Ig={type:"change"},zf={type:"start"},I_={type:"end"},Lc=new lu,Ug=new cs,Db=Math.cos(70*oS.DEG2RAD),gn=new q,ri=2*Math.PI,Xt={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},Th=1e-6;class Lb extends kb{constructor(e,t=null){super(e,t),this.state=Xt.NONE,this.enabled=!0,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Ga.ROTATE,MIDDLE:Ga.DOLLY,RIGHT:Ga.PAN},this.touches={ONE:Ba.ROTATE,TWO:Ba.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new $s,this._lastTargetPosition=new q,this._quat=new $s().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Ng,this._sphericalDelta=new Ng,this._scale=1,this._panOffset=new q,this._rotateStart=new ot,this._rotateEnd=new ot,this._rotateDelta=new ot,this._panStart=new ot,this._panEnd=new ot,this._panDelta=new ot,this._dollyStart=new ot,this._dollyEnd=new ot,this._dollyDelta=new ot,this._dollyDirection=new q,this._mouse=new ot,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=Ib.bind(this),this._onPointerDown=Nb.bind(this),this._onPointerUp=Ub.bind(this),this._onContextMenu=jb.bind(this),this._onMouseWheel=zb.bind(this),this._onKeyDown=Bb.bind(this),this._onTouchStart=Hb.bind(this),this._onTouchMove=Gb.bind(this),this._onMouseDown=Fb.bind(this),this._onMouseMove=Ob.bind(this),this._interceptControlDown=Vb.bind(this),this._interceptControlUp=Wb.bind(this),this.domElement!==null&&this.connect(),this.update()}connect(){this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Ig),this.update(),this.state=Xt.NONE}update(e=null){const t=this.object.position;gn.copy(t).sub(this.target),gn.applyQuaternion(this._quat),this._spherical.setFromVector3(gn),this.autoRotate&&this.state===Xt.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let r=this.minAzimuthAngle,a=this.maxAzimuthAngle;isFinite(r)&&isFinite(a)&&(r<-Math.PI?r+=ri:r>Math.PI&&(r-=ri),a<-Math.PI?a+=ri:a>Math.PI&&(a-=ri),r<=a?this._spherical.theta=Math.max(r,Math.min(a,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(r+a)/2?Math.max(r,this._spherical.theta):Math.min(a,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let l=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const u=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),l=u!=this._spherical.radius}if(gn.setFromSpherical(this._spherical),gn.applyQuaternion(this._quatInverse),t.copy(this.target).add(gn),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let u=null;if(this.object.isPerspectiveCamera){const d=gn.length();u=this._clampDistance(d*this._scale);const h=d-u;this.object.position.addScaledVector(this._dollyDirection,h),this.object.updateMatrixWorld(),l=!!h}else if(this.object.isOrthographicCamera){const d=new q(this._mouse.x,this._mouse.y,0);d.unproject(this.object);const h=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),l=h!==this.object.zoom;const f=new q(this._mouse.x,this._mouse.y,0);f.unproject(this.object),this.object.position.sub(f).add(d),this.object.updateMatrixWorld(),u=gn.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;u!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(u).add(this.object.position):(Lc.origin.copy(this.object.position),Lc.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Lc.direction))<Db?this.object.lookAt(this.target):(Ug.setFromNormalAndCoplanarPoint(this.object.up,this.target),Lc.intersectPlane(Ug,this.target))))}else if(this.object.isOrthographicCamera){const u=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),u!==this.object.zoom&&(this.object.updateProjectionMatrix(),l=!0)}return this._scale=1,this._performCursorZoom=!1,l||this._lastPosition.distanceToSquared(this.object.position)>Th||8*(1-this._lastQuaternion.dot(this.object.quaternion))>Th||this._lastTargetPosition.distanceToSquared(this.target)>Th?(this.dispatchEvent(Ig),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e!==null?ri/60*this.autoRotateSpeed*e:ri/60/60*this.autoRotateSpeed}_getZoomScale(e){const t=Math.abs(e*.01);return Math.pow(.95,this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){gn.setFromMatrixColumn(t,0),gn.multiplyScalar(-e),this._panOffset.add(gn)}_panUp(e,t){this.screenSpacePanning===!0?gn.setFromMatrixColumn(t,1):(gn.setFromMatrixColumn(t,0),gn.crossVectors(this.object.up,gn)),gn.multiplyScalar(e),this._panOffset.add(gn)}_pan(e,t){const r=this.domElement;if(this.object.isPerspectiveCamera){const a=this.object.position;gn.copy(a).sub(this.target);let l=gn.length();l*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*l/r.clientHeight,this.object.matrix),this._panUp(2*t*l/r.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/r.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/r.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const r=this.domElement.getBoundingClientRect(),a=e-r.left,l=t-r.top,u=r.width,d=r.height;this._mouse.x=a/u*2-1,this._mouse.y=-(l/d)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientX),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ri*this._rotateDelta.x/t.clientHeight),this._rotateUp(ri*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(ri*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateUp(-ri*this.rotateSpeed/this.domElement.clientHeight):this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(ri*this.rotateSpeed/this.domElement.clientHeight):this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this._rotateLeft(-ri*this.rotateSpeed/this.domElement.clientHeight):this._pan(-this.keyPanSpeed,0),t=!0;break}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._rotateStart.set(r,a)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panStart.set(r,a)}}_handleTouchStartDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyStart.set(0,l)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{const r=this._getSecondPointerPosition(e),a=.5*(e.pageX+r.x),l=.5*(e.pageY+r.y);this._rotateEnd.set(a,l)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const t=this.domElement;this._rotateLeft(ri*this._rotateDelta.x/t.clientHeight),this._rotateUp(ri*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{const t=this._getSecondPointerPosition(e),r=.5*(e.pageX+t.x),a=.5*(e.pageY+t.y);this._panEnd.set(r,a)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){const t=this._getSecondPointerPosition(e),r=e.pageX-t.x,a=e.pageY-t.y,l=Math.sqrt(r*r+a*a);this._dollyEnd.set(0,l),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const u=(e.pageX+t.x)*.5,d=(e.pageY+t.y)*.5;this._updateZoomParameters(u,d)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new ot,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){const t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){const t=e.deltaMode,r={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:r.deltaY*=16;break;case 2:r.deltaY*=100;break}return e.ctrlKey&&!this._controlActive&&(r.deltaY*=10),r}}function Nb(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function Ib(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function Ub(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(I_),this.state=Xt.NONE;break;case 1:const e=this._pointers[0],t=this._pointerPositions[e];this._onTouchStart({pointerId:e,pageX:t.x,pageY:t.y});break}}function Fb(s){let e;switch(s.button){case 0:e=this.mouseButtons.LEFT;break;case 1:e=this.mouseButtons.MIDDLE;break;case 2:e=this.mouseButtons.RIGHT;break;default:e=-1}switch(e){case Ga.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=Xt.DOLLY;break;case Ga.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Xt.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Xt.ROTATE}break;case Ga.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=Xt.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=Xt.PAN}break;default:this.state=Xt.NONE}this.state!==Xt.NONE&&this.dispatchEvent(zf)}function Ob(s){switch(this.state){case Xt.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case Xt.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case Xt.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function zb(s){this.enabled===!1||this.enableZoom===!1||this.state!==Xt.NONE||(s.preventDefault(),this.dispatchEvent(zf),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(I_))}function Bb(s){this.enabled===!1||this.enablePan===!1||this._handleKeyDown(s)}function Hb(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Ba.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=Xt.TOUCH_ROTATE;break;case Ba.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=Xt.TOUCH_PAN;break;default:this.state=Xt.NONE}break;case 2:switch(this.touches.TWO){case Ba.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=Xt.TOUCH_DOLLY_PAN;break;case Ba.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=Xt.TOUCH_DOLLY_ROTATE;break;default:this.state=Xt.NONE}break;default:this.state=Xt.NONE}this.state!==Xt.NONE&&this.dispatchEvent(zf)}function Gb(s){switch(this._trackPointer(s),this.state){case Xt.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case Xt.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case Xt.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case Xt.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=Xt.NONE}}function jb(s){this.enabled!==!1&&s.preventDefault()}function Vb(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Wb(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}const Nr=new Map;function Bf(s,e){const t=document.createElement("canvas");return t.width=s,t.height=e,[t,t.getContext("2d")]}function Xb(s){if(Nr.has(`floor_${s}`))return Nr.get(`floor_${s}`);const[e,t]=Bf(512,512);if(s==="walnut_parquet"||s==="light_oak"||s==="herringbone"){const a=s==="walnut_parquet"?"#7b5234":s==="light_oak"?"#c8a678":"#b28452";t.fillStyle=a,t.fillRect(0,0,512,512);const l=s==="herringbone"?12:8,u=512/l;for(let d=0;d<l;d++){const h=d*u,f=d%2*180;for(let g=-1;g<3;g++){const v=g*320+f,m=(d*37+g*71)%19-9;t.fillStyle=$b(a,m),t.fillRect(v,h,318,u-2),t.strokeStyle="rgba(35, 20, 10, 0.14)",t.lineWidth=1.5;for(let x=0;x<6;x++){t.beginPath();const w=h+6+x*(u/7);t.moveTo(v,w),t.bezierCurveTo(v+100,w+3,v+210,w-3,v+318,w),t.stroke()}t.strokeStyle="rgba(20, 10, 5, 0.35)",t.strokeRect(v,h,318,u-1)}}}else if(s==="cream_tile"||s==="concrete_tile"){const a=s==="cream_tile"?"#e3dacb":"#8c9298";t.fillStyle=a,t.fillRect(0,0,512,512);for(let l=0;l<60;l++)t.fillStyle=s==="cream_tile"?"rgba(255,250,242,0.16)":"rgba(60,65,70,0.1)",t.beginPath(),t.arc(l*97%512,l*151%512,24+l%35,0,Math.PI*2),t.fill();t.strokeStyle=s==="cream_tile"?"rgba(130,118,102,0.35)":"rgba(40,44,48,0.4)",t.lineWidth=3,t.strokeRect(1.5,1.5,253,253),t.strokeRect(256.5,1.5,253,253),t.strokeRect(1.5,256.5,253,253),t.strokeRect(256.5,256.5,253,253)}else{t.fillStyle="#eceef0",t.fillRect(0,0,512,512),t.strokeStyle="rgba(95, 102, 112, 0.28)",t.lineWidth=2.5;for(let a=0;a<14;a++)t.beginPath(),t.moveTo(a*63%512,0),t.bezierCurveTo((a*131+80)%512,180,(a*89+200)%512,340,a*173%512,512),t.stroke();t.strokeStyle="rgba(140, 146, 154, 0.35)",t.lineWidth=2,t.strokeRect(1,1,254,254),t.strokeRect(256,1,254,254),t.strokeRect(1,256,254,254),t.strokeRect(256,256,254,254)}const r=new uu(e);return r.wrapS=qa,r.wrapT=qa,r.colorSpace=$n,r.repeat.set(3,3),r.userData.cached=!0,Nr.set(`floor_${s}`,r),r}function Kb(s,e){const t=`bathwall_${s}_${e}`;if(Nr.has(t))return Nr.get(t);const[r,a]=Bf(512,512);a.fillStyle=s,a.fillRect(0,0,512,512),a.strokeStyle="rgba(100, 108, 118, 0.22)",a.lineWidth=2;for(let u=0;u<=512;u+=64)a.beginPath(),a.moveTo(0,u),a.lineTo(512,u),a.stroke();for(let u=0;u<=512;u+=128)a.beginPath(),a.moveTo(u,0),a.lineTo(u,512),a.stroke();a.fillStyle=e,a.fillRect(0,290,512,14);const l=new uu(r);return l.wrapS=qa,l.wrapT=ds,l.colorSpace=$n,l.userData.cached=!0,Nr.set(t,l),l}function Yb(){if(Nr.has("kids_sticker"))return Nr.get("kids_sticker");const[s,e]=Bf(1024,512);e.clearRect(0,0,1024,512),[{x:120,y:180,rx:70,ry:45,col:"#f2b84b"},{x:175,y:295,rx:38,ry:60,col:"#7ec472"},{x:290,y:170,rx:45,ry:32,col:"#e87a64"},{x:295,y:265,rx:48,ry:62,col:"#f4d35e"},{x:395,y:195,rx:82,ry:52,col:"#69b3d6"},{x:435,y:315,rx:38,ry:26,col:"#c58be0"}].forEach(l=>{e.fillStyle=l.col,e.beginPath(),e.ellipse(l.x,l.y,l.rx,l.ry,.15,0,Math.PI*2),e.fill()}),e.fillStyle="#2d4558",e.font="bold 16px Segoe UI, sans-serif",e.fillText("KUZEY BUZ DENİZİ",210,105),e.fillText("ATLANTİK",195,235),e.fillText("PASİFİK",445,260),e.fillStyle="#ff9f1c",e.beginPath(),e.arc(620,210,42,0,Math.PI*2),e.fill(),[{x:700,y:175,r:14,c:"#d4a373"},{x:755,y:220,r:22,c:"#4ea8de"},{x:825,y:175,r:28,c:"#e07a5f",ring:!0},{x:900,y:235,r:24,c:"#81b29a"},{x:955,y:185,r:18,c:"#7b68ee"}].forEach(l=>{e.fillStyle=l.c,e.beginPath(),e.arc(l.x,l.y,l.r,0,Math.PI*2),e.fill(),l.ring&&(e.strokeStyle="#f4d35e",e.lineWidth=4,e.beginPath(),e.ellipse(l.x,l.y,l.r+16,10,-.3,0,Math.PI*2),e.stroke())});for(let l=0;l<32;l++){e.fillStyle=l%2===0?"#ffd166":"#ef476f";const u=570+l*73%410,d=90+l*59%270;e.beginPath(),e.arc(u,d,3.5,0,Math.PI*2),e.fill()}const a=new uu(s);return a.colorSpace=$n,a.userData.cached=!0,Nr.set("kids_sticker",a),a}function $b(s,e){const t=parseInt(s.slice(1),16),r=Math.min(255,Math.max(0,(t>>16)+e)),a=Math.min(255,Math.max(0,(t>>8&255)+e)),l=Math.min(255,Math.max(0,(t&255)+e));return`rgb(${r},${a},${l})`}const Xo=(Kt.minX+Kt.maxX)/2,Ko=(Kt.minZ+Kt.maxZ)/2,Oa={x:Xo+10.3,y:15.5,z:Ko+13.7},qb={salon:{x:1.7,z:9.4},salon_sol:{x:0,z:9.4},antre:{x:4.27,z:7.5},ebeveyn:{x:6.67,z:0},oda_genc:{x:7.87,z:4.15},calisma:{x:7.87,z:7.3},mutfak:{x:7.87,z:10},oda_cocuk:{x:6.67,z:12.7},banyo1:{x:4.27,z:0},banyo2:{x:4.27,z:2.75},wc:{x:4.27,z:5.65}};var jg;const Zb=typeof window<"u"&&((jg=window.matchMedia)==null?void 0:jg.call(window,"(pointer: coarse)").matches);function Ah(s){s.traverse(e=>{e.geometry&&e.geometry.dispose(),(Array.isArray(e.material)?e.material:e.material?[e.material]:[]).forEach(r=>{var a,l;(a=r.userData)!=null&&a.shared||(r.map&&!((l=r.map.userData)!=null&&l.cached)&&r.map.dispose(),r.dispose())})})}class Jc{constructor(e,t){this.container=e,this.callbacks=t||{},this.state=null,this.mode="orbit",this.showCeiling=!1,this.selectedWallId=null,this.selectedRoomId="salon",this.openDoors=new Set(["door_salon","door_mutfak"]),this.colliders=[],this.interactiveMeshes=[],this.layers=new Map,this.quality=Zb?"low":"high",this.fpsPos=new q(4.1,1.65,12.3),this.fpsYaw=.35,this.fpsPitch=-.05,this.keys=new Set,this.virtualMove={forward:0,right:0,turn:0},this.isDraggingLook=!1,this.pointerDownPos={x:0,y:0},this.lastPointer={x:0,y:0},this.pointerMoved=!1,this._initRenderer(),this._initLighting(),this._initEvents(),this.houseGroup=new Xi,this.scene.add(this.houseGroup),this.measureMode=!1,this.placeCabinetMode=!1,this.measurements=[],this.pendingPoint=null,this.measureGroup=new Xi,this.scene.add(this.measureGroup),this.clock=new Cb,this._animate=this._animate.bind(this),this.rafId=requestAnimationFrame(this._animate)}_initRenderer(){this.scene=new Sb,this.scene.background=new yt("#131922"),this.scene.fog=new Of("#131922",24,52);const e=this.container.clientWidth||window.innerWidth,t=this.container.clientHeight||window.innerHeight;this.camera=new Ci(58,e/t,.08,100),this.camera.position.set(Oa.x,Oa.y,Oa.z),this.renderer=new yb({antialias:!0,powerPreference:"high-performance"}),this.renderer.setSize(e,t),this.renderer.setPixelRatio(this.quality==="low"?1:Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=this.quality!=="low",this.renderer.shadowMap.type=e_,this.renderer.toneMapping=n_,this.renderer.toneMappingExposure=1.08,this.container.appendChild(this.renderer.domElement),this.controls=new Lb(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.dampingFactor=.08,this.controls.target.set(Xo,.6,Ko),this.controls.maxPolarAngle=Math.PI/2.04,this.controls.minDistance=2,this.controls.maxDistance=34,this.controls.update(),this.raycaster=new Rb}_initLighting(){const e=new bb("#f5f8ff","#4b5563",.92);this.scene.add(e);const t=new Pg("#fff8eb",1.15);t.position.set(-10,18,-8),t.castShadow=this.quality!=="low",t.shadow.mapSize.set(2048,2048),this.sun=t,t.shadow.camera.near=2,t.shadow.camera.far=45;const r=16;t.shadow.camera.left=-r,t.shadow.camera.right=r,t.shadow.camera.top=r,t.shadow.camera.bottom=-r,t.shadow.bias=-6e-4,this.scene.add(t);const a=new Pg("#dce8ff",.45);a.position.set(14,10,16),this.scene.add(a);const l=new Xs(55,55),u=new pt({color:"#1b222d",roughness:.95}),d=new Ee(l,u);d.rotation.x=-Math.PI/2,d.position.set(Xo,-.06,Ko),d.receiveShadow=!0,this.scene.add(d);const h=new Pb(38,38,"#2d3b4e","#212b3a");h.position.set(Xo,-.05,Ko),this.scene.add(h)}_initEvents(){this._onResize=()=>{if(!this.container)return;const t=this.container.clientWidth||window.innerWidth,r=this.container.clientHeight||window.innerHeight;this.camera.aspect=t/r,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,r)},window.addEventListener("resize",this._onResize);const e=this.renderer.domElement;this._onPointerDown=t=>{this.pointerDownPos={x:t.clientX,y:t.clientY},this.lastPointer={x:t.clientX,y:t.clientY},this.pointerMoved=!1,this.mode==="fps"&&(this.isDraggingLook=!0)},this._onPointerMove=t=>{const r=t.clientX-this.lastPointer.x,a=t.clientY-this.lastPointer.y;Math.hypot(t.clientX-this.pointerDownPos.x,t.clientY-this.pointerDownPos.y)>6&&(this.pointerMoved=!0),this.mode==="fps"&&this.isDraggingLook&&(this.fpsYaw-=r*.0045,this.fpsPitch=Math.max(-.95,Math.min(.85,this.fpsPitch-a*.0038))),this.lastPointer={x:t.clientX,y:t.clientY}},this._onPointerUp=t=>{this.isDraggingLook=!1,this.pointerMoved||this._handleClick(t)},this._onKeyDown=t=>{var a,l;if(t.target.tagName==="INPUT"||t.target.tagName==="TEXTAREA")return;const r=t.code;this.keys.add(r),r==="KeyV"&&((l=(a=this.callbacks).onToggleMode)==null||l.call(a))},this._onKeyUp=t=>{this.keys.delete(t.code)},e.addEventListener("pointerdown",this._onPointerDown),window.addEventListener("pointermove",this._onPointerMove),window.addEventListener("pointerup",this._onPointerUp),window.addEventListener("keydown",this._onKeyDown),window.addEventListener("keyup",this._onKeyUp)}_handleClick(e){var l,u,d,h,f,g;if(this.measureMode){this._measureClick(e);return}const t=this.renderer.domElement.getBoundingClientRect(),r=new ot((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1);if(this.raycaster.setFromCamera(r,this.camera),this.placeCabinetMode){const v=this.interactiveMeshes.filter(x=>{var w;return((w=x.userData)==null?void 0:w.kind)==="room"}),m=this.raycaster.intersectObjects(v,!1);if(m.length>0){const x=m[0].point,w=Math.round(x.x*20)/20,E=Math.round(x.z*20)/20;(u=(l=this.callbacks).onPlaceCabinet)==null||u.call(l,w,E)}return}const a=this.raycaster.intersectObjects(this.interactiveMeshes,!1);if(a.length>0){const v=a[0].object.userData;(v==null?void 0:v.kind)==="door"?(this.openDoors.has(v.doorId)?this.openDoors.delete(v.doorId):this.openDoors.add(v.doorId),this.rebuild(this.state),(h=(d=this.callbacks).onSelect)==null||h.call(d,v)):((v==null?void 0:v.kind)==="wall"||(v==null?void 0:v.kind)==="column"||(v==null?void 0:v.kind)==="room"||(v==null?void 0:v.kind)==="cabinet")&&((g=(f=this.callbacks).onSelect)==null||g.call(f,v))}}setPlaceCabinetMode(e){this.placeCabinetMode=!!e,this.renderer.domElement.style.cursor=this.measureMode||this.placeCabinetMode?"crosshair":""}setMeasureMode(e){this.measureMode=!!e,!e&&this.pendingPoint&&(this.pendingPoint=null,this._redrawMeasurements()),this.renderer.domElement.style.cursor=e?"crosshair":""}clearMeasurements(){this.measurements=[],this.pendingPoint=null,this._redrawMeasurements()}undoMeasurement(){this.pendingPoint?this.pendingPoint=null:this.measurements.pop(),this._redrawMeasurements()}_measureClick(e){const t=this.renderer.domElement.getBoundingClientRect(),r=new ot((e.clientX-t.left)/t.width*2-1,-((e.clientY-t.top)/t.height)*2+1);this.raycaster.setFromCamera(r,this.camera);const a=this.raycaster.intersectObject(this.houseGroup,!0).find(u=>{var d;return u.object.visible&&!((d=u.object.userData)!=null&&d.noMeasure)});if(!a)return;const l=a.point.clone();["x","y","z"].forEach(u=>l[u]=Math.round(l[u]*100)/100),this.pendingPoint?(this.measurements.push({a:this.pendingPoint,b:l}),this.pendingPoint=null):this.pendingPoint=l,this._redrawMeasurements()}static measureStats(e){const t=e.b.clone().sub(e.a);return{total:t.length(),horizontal:Math.hypot(t.x,t.z),vertical:Math.abs(t.y)}}_redrawMeasurements(){var a,l;Ah(this.measureGroup),this.measureGroup.clear();const e=new Zc(.07,14,10),t=new qo({color:"#f59e0b",depthTest:!1}),r=u=>{const d=new Ee(e,t);d.position.copy(u),d.renderOrder=999,this.measureGroup.add(d)};this.measurements.forEach((u,d)=>{r(u.a),r(u.b);const h=u.b.clone().sub(u.a),f=h.length();if(f>1e-4){const m=new Ee(new Hs(.018,.018,f,8),t);m.position.copy(u.a.clone().add(u.b).multiplyScalar(.5)),m.quaternion.setFromUnitVectors(new q(0,1,0),h.normalize()),m.renderOrder=998,this.measureGroup.add(m)}const g=Jc.measureStats(u),v=this._makeLabelSprite(`${d+1}: ${g.total.toFixed(2)} m`);v.position.copy(u.a.clone().add(u.b).multiplyScalar(.5)),this.measureGroup.add(v)}),this.pendingPoint&&r(this.pendingPoint),(l=(a=this.callbacks).onMeasureChange)==null||l.call(a,this.measurements.map(u=>Jc.measureStats(u)),!!this.pendingPoint)}_makeLabelSprite(e){const t=document.createElement("canvas");t.width=256,t.height=80;const r=t.getContext("2d");r.fillStyle="rgba(15,23,42,0.92)",r.strokeStyle="#f59e0b",r.lineWidth=4,r.beginPath(),r.roundRect(4,4,248,72,16),r.fill(),r.stroke(),r.fillStyle="#fef3c7",r.font="bold 40px sans-serif",r.textAlign="center",r.textBaseline="middle",r.fillText(e,128,42);const a=new uu(t),l=new D_({map:a,depthTest:!1,sizeAttenuation:!1}),u=new wb(l);return u.scale.set(.16,.05,1),u.center.set(.5,-.5),u.renderOrder=1e3,u}setMode(e){this.mode=e,e==="fps"?(this.controls.enabled=!1,this.camera.position.copy(this.fpsPos),this.camera.fov=68,this.camera.updateProjectionMatrix(),this.showCeiling=!0):(this.controls.enabled=!0,this.camera.fov=55,this.camera.updateProjectionMatrix(),this.camera.position.set(Oa.x,Oa.y,Oa.z),this.controls.target.set(Xo,.5,Ko),this.controls.update()),this.state&&this.rebuild(this.state)}setShowCeiling(e){this.showCeiling=e,this.state&&this.rebuild(this.state)}teleportToRoom(e){const t=Rt.find(r=>r.id===e);!t||!t.spawn||(this.fpsPos.set(t.spawn.x,1.65,t.spawn.z),this.fpsYaw=t.spawn.yaw,this.fpsPitch=-.05,this.mode==="orbit"?(this.controls.target.set(t.x+t.w/2,.8,t.z+t.d/2),this.camera.position.set(t.x+t.w/2+4.5,6.2,t.z+t.d/2-4.5),this.controls.update()):this.camera.position.copy(this.fpsPos))}setVirtualMove(e){this.virtualMove={...this.virtualMove,...e}}rebuild(e){this.state=e,this.selectedWallId=e.selectedWallId,this.selectedRoomId=e.selectedRoomId;const t=Qo.find(l=>l.id===e.bathTheme)||Qo[0],r=e.activeTab==="walls";let a=!1;a|=this._layer("floors",[e.roomFloors,t.floorTile,e.activeTab==="paint"?e.selectedRoomId:null],()=>this._buildRoomsAndFloors(e,t)),a|=this._layer("balconies",[],()=>this._buildBalconies()),a|=this._layer("columns",[r],()=>this._buildColumns(e)),a|=this._layer("fixtures",[t.id,e.wcMode,e.kidsStickers,e.wallModes.w_mutfak_cocuk||"full"],()=>this._buildFixtures(e,t)),a|=this._layer("cabinets",[e.cabinets||[],e.selectedCabinetId||null,e.activeTab==="cabinets",t.id],()=>this._buildCabinets(e,t)),a|=this._layer("ceilings",[e.chandeliers,this.showCeiling,this.mode],()=>this._buildCeilingsAndLights(e)),Ri.forEach(l=>{const u=l.breakable&&e.wallModes[l.id]||"full",d=(l.openings||[]).filter(g=>g.id).map(g=>g.id),h=d.some(g=>g!=="door_giris"),f=[u,this._wallSideRooms(l).map(g=>g&&e.roomWallColors[g]||""),this._wallSideRooms(l).some(g=>g&&this._isWetRoom(g))?t.id:"",h?[e.doorColor,e.doorStyle,e.handleColor]:"",d.map(g=>this.openDoors.has(g)),r&&l.breakable?e.selectedWallId===l.id?"sel":"hl":"",u==="removed"?r:""];a|=this._layer(`wall:${l.id}`,f,()=>this._buildWall(l,e,t))}),a&&this._refreshIndexes()}_layer(e,t,r){const a=JSON.stringify(t),l=this.layers.get(e);if(l&&l.signature===a)return!1;l&&(this.houseGroup.remove(l.group),Ah(l.group));const u=new Xi;u.name=e;const d=this.houseGroup,h=this.colliders;this.houseGroup=u,this.colliders=[];try{r()}finally{this.houseGroup=d}const f=this.colliders;return this.colliders=h,this.houseGroup.add(u),this.layers.set(e,{group:u,colliders:f,signature:a}),!0}_refreshIndexes(){const e=[],t=[];this.layers.forEach(r=>{t.push(...r.colliders),r.group.traverse(a=>{var l;a.isMesh&&((l=a.userData)!=null&&l.kind)&&e.push(a)})}),this.interactiveMeshes=e,this.colliders=t}_isWetRoom(e){const t=Rt.find(r=>r.id===e);return!!t&&(t.category==="bath"||t.category==="wc")}_inRoom(e,t){const r=Rt.find(d=>d.id===e),a=qb[e],l=new Xi;r&&a&&l.position.set(r.x-a.x,0,r.z-a.z);const u=this.houseGroup;this.houseGroup=l;try{t()}finally{this.houseGroup=u}u.add(l)}setQuality(e){if(e===this.quality)return;this.quality=e;const t=e==="low";this.renderer.setPixelRatio(t?1:Math.min(window.devicePixelRatio,2)),this.renderer.shadowMap.enabled=!t,this.sun.castShadow=!t,this.scene.traverse(r=>{(Array.isArray(r.material)?r.material:r.material?[r.material]:[]).forEach(l=>l.needsUpdate=!0)}),this._onResize()}_buildRoomsAndFloors(e,t){Rt.forEach(r=>{const a=r.parentRoom||r.id,u=r.category==="bath"||r.category==="wc"?t.floorTile:e.roomFloors[a]||r.defaultFloor,d=Xb(u).clone();d.userData={},d.needsUpdate=!0,d.repeat.set(Math.max(1,r.w*.75),Math.max(1,r.d*.75));const h=new pt({map:d,roughness:u.includes("tile")?.32:.48,metalness:.05}),f=new Ee(new Re(r.w,.08,r.d),h);if(f.position.set(r.x+r.w/2,-.04,r.z+r.d/2),f.receiveShadow=!0,f.userData={kind:"room",roomId:a,label:r.name},this.houseGroup.add(f),this.interactiveMeshes.push(f),e.activeTab==="paint"&&e.selectedRoomId===a&&!r.hiddenInNav){const g=new vf(new Ag(new Re(r.w-.1,.02,r.d-.1)),new Yc({color:"#38bdf8"}));g.position.set(r.x+r.w/2,.02,r.z+r.d/2),this.houseGroup.add(g)}})}_buildBalconies(){const e=new pt({color:"#c7beb2",roughness:.78}),t=new jo({color:"#a3c9dc",transparent:!0,opacity:.35,roughness:.1,metalness:.1}),r=new pt({color:"#3e444c",metalness:.65,roughness:.3});Xa.forEach(a=>{const l=new Ee(new Re(a.w,.12,a.d),e);l.position.set(a.x+a.w/2,-.06,a.z+a.d/2),l.receiveShadow=!0,this.houseGroup.add(l);const u=1,d=a.openSides||["south"];if(d.includes("south")){const h=new Ee(new Re(a.w,u,.04),t);h.position.set(a.x+a.w/2,u/2,a.z+a.d-.03);const f=new Ee(new Re(a.w,.05,.06),r);f.position.set(a.x+a.w/2,u,a.z+a.d-.03),this.houseGroup.add(h,f)}if(d.includes("west")){const h=new Ee(new Re(.04,u,a.d),t);h.position.set(a.x+.03,u/2,a.z+a.d/2);const f=new Ee(new Re(.06,.05,a.d),r);f.position.set(a.x+.03,u,a.z+a.d/2),this.houseGroup.add(h,f)}if(d.includes("east")){const h=new Ee(new Re(.04,u,a.d),t);h.position.set(a.x+a.w-.03,u/2,a.z+a.d/2);const f=new Ee(new Re(.06,.05,a.d),r);f.position.set(a.x+a.w-.03,u,a.z+a.d/2),this.houseGroup.add(h,f)}})}_buildColumns(e){const t=e.activeTab==="walls";bf.forEach(r=>{const a=_y,l="#f59e0b",u="#78350f",d=new pt({color:t?l:"#6c7a84",roughness:.72,emissive:t?u:"#000000",emissiveIntensity:t?.35:0}),h=new Ee(new Re(r.w,Rn+.02,r.d),d);h.position.set(r.x,Rn/2,r.z),h.castShadow=!0,h.receiveShadow=!0,h.userData={kind:"column",columnId:r.id,label:r.label,verified:a},this.houseGroup.add(h),this.interactiveMeshes.push(h),this.colliders.push({minX:r.x-r.w/2-.16,maxX:r.x+r.w/2+.16,minZ:r.z-r.d/2-.16,maxZ:r.z+r.d/2+.16})})}_wallSideRooms(e){if(this._sideCache=this._sideCache||new Map,this._sideCache.has(e.id))return this._sideCache.get(e.id);const t=e.x2-e.x1,r=e.z2-e.z1,a=Math.hypot(t,r)||1,l=-r/a,u=t/a,d=(e.x1+e.x2)/2,h=(e.z1+e.z2)/2,f=v=>{const m=d+v*l*.25,x=h+v*u*.25,w=Rt.find(E=>m>E.x&&m<E.x+E.w&&x>E.z&&x<E.z+E.d);return w?w.parentRoom||w.id:null},g=[f(1),f(-1)];return this._sideCache.set(e.id,g),g}_sharedMat(e,t){this._matCache=this._matCache||new Map;let r=this._matCache.get(e);return r||(r=t(),r.userData.shared=!0,this._matCache.set(e,r)),r}_sideMaterial(e,t,r,a,l,u){if(e&&this._isWetRoom(e)){const f=`bath|${a.wallTile}|${a.accentStrip}|${l}|${u}`;return this._sharedMat(f,()=>new pt({map:Kb(a.wallTile,a.accentStrip),roughness:.35,emissive:l,emissiveIntensity:u}))}let d;if(e){const f=Rt.find(g=>g.id===e);d=r.roomWallColors[e]||(f==null?void 0:f.defaultWallColor)||"#7f939c"}else d=t.lockReason==="cephe"?"#d8d2c8":"#b9bec4";const h=`paint|${d}|${l}|${u}`;return this._sharedMat(h,()=>new pt({color:d,roughness:.82,emissive:l,emissiveIntensity:u}))}_getWallMaterial(e,t,r){const a=t.selectedWallId===e.id&&t.activeTab==="walls",l=t.activeTab==="walls"&&e.breakable&&!a,u=a?"#0284c7":l?"#d97706":"#000000",d=a?.35:l?.12:0,[h,f]=this._wallSideRooms(e),g=this._sideMaterial(h,e,t,r,u,d),v=this._sideMaterial(f,e,t,r,u,d),m=h?g:v;return[m,m,m,m,g,v]}_buildWall(e,t,r){{const a=e.x2-e.x1,l=e.z2-e.z1,u=Math.hypot(a,l),d=Math.atan2(l,a),h=e.breakable&&t.wallModes[e.id]||"full",f=this._getWallMaterial(e,t,r),g=new Xi;g.position.set(e.x1,0,e.z1),g.rotation.y=-d;const v=(m,x,w,E,M=!0)=>{const S=x-m,L=E-w;if(S<=.02||L<=.02)return;const N=new Ee(new Re(S,L,e.thickness),f);N.position.set(m+S/2,w+L/2,0),N.castShadow=!0,N.receiveShadow=!0,N.userData={kind:"wall",wallId:e.id,label:e.label,breakable:!!e.breakable,structural:!!e.structural,note:e.note,lockReason:e.lockReason},g.add(N),this.interactiveMeshes.push(N),M&&w<1.8&&E>.3&&this._addRotatedCollider(e,m,x)};if(h==="removed"){const m=new pt({color:t.selectedWallId===e.id?"#38bdf8":"#f59e0b",transparent:!0,opacity:t.activeTab==="walls"?.48:.08}),x=new Ee(new Re(u,.025,e.thickness),m);x.position.set(u/2,.015,0),x.userData={kind:"wall",wallId:e.id,label:e.label,breakable:!0},g.add(x),this.interactiveMeshes.push(x)}else if(h==="half"){v(0,u,0,1.05,!0);const x=new pt({color:"#ebe6dc",roughness:.25,metalness:.05}),w=new Ee(new Re(u+.04,.06,e.thickness+.24),x);w.position.set(u/2,1.05+.03,0),w.castShadow=!0,w.receiveShadow=!0,w.userData={kind:"wall",wallId:e.id,label:e.label,breakable:!0},g.add(w),this.interactiveMeshes.push(w)}else if(h==="arch"){const m=Math.min(.6,u*.18),x=2.3;v(0,m,0,Rn,!0),v(u-m,u,0,Rn,!0),v(m,u-m,x,Rn,!1)}else{const m=[...e.openings||[]].sort((w,E)=>w.pos-E.pos);let x=0;m.forEach(w=>{v(x,w.pos,0,Rn,!0);const E=w.sill||0,M=E+w.height;if(E>.02&&v(w.pos,w.pos+w.width,0,E,!0),M<Rn-.02&&v(w.pos,w.pos+w.width,M,Rn,!1),w.type==="window"||w.type==="french_window"||w.type==="balcony_door")this._addWindowOrBalconyFrame(g,w,e.thickness),w.type!=="balcony_door"&&this._addRotatedCollider(e,w.pos,w.pos+w.width);else if(w.type==="door"||w.type==="steel_door"){const S=this.openDoors.has(w.id);this._addDoorAssembly(g,w,e.thickness,t,S),S||this._addRotatedCollider(e,w.pos,w.pos+w.width)}x=w.pos+w.width}),v(x,u,0,Rn,!0)}if(h==="full"){const m=new pt({color:"#f3f4f6",roughness:.7}),x=new Ee(new Re(u,.07,e.thickness+.03),m);x.position.set(u/2,Rn-.035,0),g.add(x)}this.houseGroup.add(g)}}_addRotatedCollider(e,t,r){const a=e.x2-e.x1,l=e.z2-e.z1,u=Math.hypot(a,l)||1,d=a/u,h=l/u,f=e.x1+d*t,g=e.z1+h*t,v=e.x1+d*r,m=e.z1+h*r,x=e.thickness/2+.18;this.colliders.push({minX:Math.min(f,v)-x,maxX:Math.max(f,v)+x,minZ:Math.min(g,m)-x,maxZ:Math.max(g,m)+x})}_addWindowOrBalconyFrame(e,t,r){const a=new pt({color:"#4c3021",roughness:.45}),l=new jo({color:"#a8d1e7",transparent:!0,opacity:.32,roughness:.08,metalness:.12}),u=new pt({color:"#e5dfd5",roughness:.35}),d=t.pos+t.width/2,h=t.sill||0,f=h+t.height/2,g=.065,v=new Ee(new Re(t.width,g,r+.02),a);v.position.set(d,h+t.height-g/2,0);const m=new Ee(new Re(t.width,g,r+.02),a);m.position.set(d,h+g/2,0);const x=new Ee(new Re(g,t.height,r+.02),a);x.position.set(t.pos+g/2,f,0);const w=new Ee(new Re(g,t.height,r+.02),a);if(w.position.set(t.pos+t.width-g/2,f,0),e.add(v,m,x,w),t.panes==="triple"){const M=t.width*.22,S=t.pos+M,L=t.pos+t.width-M;[S,L].forEach(O=>{const z=new Ee(new Re(.065,t.height,r*.78),a);z.position.set(O,f,0),e.add(z)});const N=t.height-g*2,R=new pt({color:"#2b1d14",metalness:.4,roughness:.4});[{sx:t.pos+M/2,hx:S-.055},{sx:t.pos+t.width-M/2,hx:L+.055}].forEach(({sx:O,hx:z})=>{const P=M-g*1.4,U=new Ee(new Re(P,.04,r*.55),a);U.position.set(O,h+t.height-g-.02,0);const k=new Ee(new Re(P,.04,r*.55),a);k.position.set(O,h+g+.02,0);const A=new Ee(new Re(.024,.13,r*.7+.04),R);A.position.set(z,h+N*.48,0),e.add(U,k,A)})}else if(t.width>1.05){const M=new Ee(new Re(.05,t.height,r*.7),a);M.position.set(d,f,0),e.add(M)}const E=new Ee(new Re(t.width-.1,t.height-.1,.02),l);if(E.position.set(d,f,0),e.add(E),t.type==="window"||t.type==="french_window"&&h>=.1){const M=new Ee(new Re(t.width+.08,.04,r+.1),u);M.position.set(d,h,0),e.add(M)}if(t.type==="french_window"){const M=new pt({color:"#475569",metalness:.7,roughness:.3});[.52,.94].forEach(S=>{const L=new Ee(new Re(t.width-.04,.032,r+.08),M);L.position.set(d,S,0),e.add(L)})}}_addDoorAssembly(e,t,r,a,l){const u=t.type==="steel_door",d=u?"#532b1e":a.doorColor||"#f0f0ee",h=u?"steel":a.doorStyle||"flat",f=u?"#c8ced6":a.handleColor||"#1c1d20",g=new pt({color:u?"#291c18":d,roughness:.5}),v=new pt({color:d,roughness:u?.4:.45,metalness:u?.15:.02}),m=new pt({color:f,metalness:.72,roughness:.25}),x=.055,w=new Ee(new Re(x,t.height,r+.04),g);w.position.set(t.pos+x/2,t.height/2,0);const E=new Ee(new Re(x,t.height,r+.04),g);E.position.set(t.pos+t.width-x/2,t.height/2,0);const M=new Ee(new Re(t.width,x,r+.04),g);M.position.set(t.pos+t.width/2,t.height-x/2,0),e.add(w,E,M);const S=t.width-x*2,L=t.height-x,N=t.hinge==="end",R=N?-1:1,O=new Xi;if(O.position.set(N?t.pos+t.width-x:t.pos+x,0,0),l){const P=t.into?t.into==="+z":(t.swingDir||1)<0;O.rotation.y=(P?-R:R)*(Math.PI*.46)}const z=new Ee(new Re(S,L,.045),v);if(z.position.set(R*(S/2),L/2,0),z.castShadow=!0,z.receiveShadow=!0,z.userData={kind:"door",doorId:t.id,label:t.label||"İç Kapı",isOpen:l},O.add(z),this.interactiveMeshes.push(z),h==="panel3"||h==="classic"){const P=new pt({color:d,roughness:.55});(h==="panel3"?[.45,1.05,1.62]:[.55,1.45]).forEach(k=>{const A=new Ee(new Re(S*.72,h==="panel3"?.38:.65,.06),P);A.position.set(R*(S/2),k,0),O.add(A)})}else if(h==="glass"){const P=new Ee(new Re(S*.52,L*.66,.055),new jo({color:"#dbeafe",transparent:!0,opacity:.42,roughness:.15}));P.position.set(R*(S/2),L*.54,0),O.add(P)}[-.045,.045].forEach(P=>{const U=new Ee(new Re(.12,.026,.03),m);U.position.set(R*(S-.1),1.02,P),O.add(U)}),e.add(O)}_buildFixtures(e,t){const r=new pt({color:"#f4f6f8",roughness:.38}),a=x=>Rt.find(w=>w.id===x),l=a("salon_sol"),u=a("salon"),d=a("ebeveyn"),h=a("oda_genc"),f=a("calisma"),g=a("mutfak"),v=a("oda_cocuk"),m=[{room:"salon_sol",x:l.x+1.34,z:l.z+.14,w:1.08,h:.91,d:.1},{room:"salon",x:u.x+u.w-.14,z:u.z+u.d-1.55,w:.1,h:.91,d:1.08},{room:"ebeveyn",x:d.x+d.w-.72,z:d.z+d.d-.14,w:1,h:.6,d:.1},{room:"oda_genc",x:h.x+h.w-.68,z:h.z+h.d-.14,w:.7,h:.6,d:.1},{room:"calisma",x:f.x+f.w-.75,z:f.z+f.d-.14,w:.6,h:.6,d:.1},{room:"oda_cocuk",x:v.x+v.w-.14,z:v.z+v.d*.5,w:.1,h:.6,d:.6}];(e.wallModes.w_mutfak_cocuk||"full")==="full"&&m.push({room:"mutfak",x:g.x+g.w-.23-.8-.79-.3,z:g.z+g.d-.14,w:.6,h:.6,d:.1}),m.forEach(x=>this._inRoom(x.room,()=>{const w=x.h||.6,E=new Ee(new Re(x.w,w,x.d),r);E.position.set(x.x,.12+w/2,x.z),E.castShadow=!0,this.houseGroup.add(E)})),this._inRoom("mutfak",()=>this._buildKitchen(e)),e.kidsStickers&&this._inRoom("oda_cocuk",()=>{const x=new qo({map:Yb(),transparent:!0,side:Ki}),w=new Ee(new Xs(2.3,1.3),x);w.position.set(v.x+v.w-.08,1.48,v.z+v.d*.5),w.rotation.y=-Math.PI/2,this.houseGroup.add(w)}),this._inRoom("banyo1",()=>this._buildBanyo1(t)),this._inRoom("banyo2",()=>this._buildBanyo2(t)),this._inRoom("wc",()=>this._buildWC(e,t))}_buildCabinets(e,t){const r=new pt({color:"#cfd8e3",metalness:.85,roughness:.12}),a=new pt({color:"#e6e1d7",roughness:.28}),l=new pt({color:"#1e293b",roughness:.6});(e.cabinets||[]).forEach(u=>{const d=new Xi;d.position.set(u.x,u.elevation||0,u.z),d.rotation.y=-((u.rot||0)*Math.PI)/180;const h=new pt({color:u.isLaundry?t.cabinetColor:u.color||"#f3f4f6",roughness:.35}),f={kind:"cabinet",cabinetId:u.id,label:u.label||"Dolap"};if(u.isLaundry){const g=new Ee(new Re(.04,u.h,u.d),h);g.position.set(-u.w/2+.02,u.h/2,0);const v=new Ee(new Re(.04,u.h,u.d),h);v.position.set(u.w/2-.02,u.h/2,0);const m=new Ee(new Re(u.w,u.h,.04),h);m.position.set(0,u.h/2,-u.d/2+.02);const x=new Ee(new Re(u.w-.06,.14,u.d-.02),h);x.position.set(0,u.h*.45,0);const w=new Ee(new Re(u.w,.05,u.d),h);w.position.set(0,u.h-.025,0),[g,v,m,x,w].forEach(E=>{E.castShadow=!0,E.receiveShadow=!0,E.userData=f,d.add(E),this.interactiveMeshes.push(E)})}else{const g=new Ee(new Re(u.w,u.h,u.d),h);g.position.set(0,u.h/2,0),g.castShadow=!0,g.receiveShadow=!0,g.userData=f,d.add(g),this.interactiveMeshes.push(g);const v=new Ee(new Re(.015,u.h*.9,.01),l);if(v.position.set(0,u.h/2,u.d/2+.005),d.add(v),u.hasMirror){const m=new Ee(new Re(u.w*.9,u.h*.9,.02),r);m.position.set(0,u.h/2,u.d/2+.012),m.userData=f,d.add(m),this.interactiveMeshes.push(m)}if(u.hasCounter){const m=new Ee(new Re(u.w+.04,.05,u.d+.06),a);m.position.set(0,u.h+.025,0),m.castShadow=!0,m.receiveShadow=!0,m.userData=f,d.add(m),this.interactiveMeshes.push(m)}}if(e.activeTab==="cabinets"&&e.selectedCabinetId===u.id){const g=new vf(new Ag(new Re(u.w+.08,u.h+.08,u.d+.08)),new Yc({color:"#38bdf8"}));g.position.set(0,u.h/2,0),d.add(g)}if(this.houseGroup.add(d),(u.elevation||0)<1.4){const g=(u.rot||0)%180!==0,v=(g?u.d:u.w)/2+.12,m=(g?u.w:u.d)/2+.12;this.colliders.push({minX:u.x-v,maxX:u.x+v,minZ:u.z-m,maxZ:u.z+m})}})}_buildKitchen(){const e=Rt.find(le=>le.id==="mutfak");if(!e)return;const t=new pt({color:"#333940",roughness:.55}),r=new pt({color:"#f2ece0",roughness:.18}),a=new pt({color:"#e6e1d7",roughness:.28}),l=new pt({color:"#17191c",roughness:.15,metalness:.35}),u=new pt({color:"#c4cbd3",metalness:.8,roughness:.2}),d=.72,h=.97,f=Math.max(2.4,e.w-h-.08),g=e.x+h,v=e.z+d/2+.08,m=new Ee(new Re(f,.05,d),a);m.position.set(g+f/2,.89,v),m.castShadow=!0,m.receiveShadow=!0,this.houseGroup.add(m);const x=1.45,w=new Ee(new Re(x,.86,d-.06),t);w.position.set(g+x/2,.43,v-.02),w.castShadow=!0,this.houseGroup.add(w);const E=g+.78,M=new Ee(new Re(.6,.6,.04),l);M.position.set(E,.48,v+d/2-.02);const S=new Ee(new Re(.62,.03,.52),l);S.position.set(E,.93,v);const L=new Ee(new Re(.62,.52,.32),l);L.position.set(E,1.72,e.z+.32),L.rotation.x=-.32,this.houseGroup.add(M,S,L);const N=g+x+.62,R=Math.max(.6,g+f-N),O=new Ee(new Re(R,.86,d-.06),t);O.position.set(N+R/2,.43,v-.02),O.castShadow=!0;const z=new Ee(new Re(.82,.04,.48),u);z.position.set(N+R/2,.92,v),this.houseGroup.add(O,z);const P=new Ee(new Re(.45,.72,.36),r);P.position.set(g+.24,1.86,e.z+.26);const U=Math.max(1.2,g+f-(E+.36)),k=new Ee(new Re(U,.72,.36),r);k.position.set(E+.36+U/2,1.86,e.z+.26),P.castShadow=!0,k.castShadow=!0,this.houseGroup.add(P,k);const A=new pt({color:"#9ca3af",roughness:.3}),H=e.x+e.w*.64,te=e.z+d+(e.d-d)*.5,$=new Ee(new Re(1.2,.05,.72),A);$.position.set(H,.76,te),$.castShadow=!0,this.houseGroup.add($),[[-.52,-.28],[.52,-.28],[-.52,.28],[.52,.28]].forEach(([le,de])=>{const oe=new Ee(new Hs(.025,.025,.74,8),u);oe.position.set(H+le,.37,te+de),this.houseGroup.add(oe)})}_buildBanyo1(e){const t=Rt.find(M=>M.id==="banyo1");if(!t)return;const r=new pt({color:"#ffffff",roughness:.18}),a=new pt({color:e.cabinetColor,roughness:.25}),l=new pt({color:e.frameColor,metalness:.6,roughness:.28}),u=new jo({color:"#d8eef7",transparent:!0,opacity:.32,roughness:.08}),d=t.x+.58,h=t.z+.6,f=new Ee(new Re(.95,.12,.95),r);f.position.set(d,.06,h);const g=new Ee(new Re(.03,1.95,.95),u);g.position.set(d+.47,1.08,h);const v=new Ee(new Re(.95,1.95,.03),u);v.position.set(d,1.08,h+.47);const m=new Ee(new Re(.05,1.98,.05),l);m.position.set(d+.47,1.08,h+.47),this.houseGroup.add(f,g,v,m);const x=t.z+t.d-.7,w=new Ee(new Re(.52,.36,.38),r);w.position.set(t.x+.38,.38,x);const E=new Ee(new Re(.32,.72,.75),a);E.position.set(t.x+.2,1.72,x),this.houseGroup.add(w,E)}_buildBanyo2(e){const t=Rt.find(S=>S.id==="banyo2");if(!t)return;const r=new pt({color:"#ffffff",roughness:.18}),a=new pt({color:e.vanityColor,roughness:.42}),l=new pt({color:e.frameColor,metalness:.65,roughness:.25}),u=new jo({color:"#d8eef7",transparent:!0,opacity:.32,roughness:.08}),d=new pt({color:"#dbe6f0",metalness:.88,roughness:.08}),h=Math.max(1.8,t.d-.22),f=new Ee(new Re(.84,.12,h),r);f.position.set(t.x+.5,.06,t.z+t.d/2);const g=new Ee(new Re(.03,1.98,h),u);g.position.set(t.x+.91,1.1,t.z+t.d/2);const v=new Ee(new Re(.05,.06,h+.02),l);v.position.set(t.x+.91,2.08,t.z+t.d/2),this.houseGroup.add(f,g,v);const m=new Ee(new Re(.38,.36,.52),r);m.position.set(t.x+1.25,.38,t.z+.33),this.houseGroup.add(m);const x=t.x+t.w-.49,w=new Ee(new Re(.76,.5,.46),a);w.position.set(x,.62,t.z+.29);const E=new Ee(new Re(.78,.08,.48),r);E.position.set(x,.9,t.z+.29);const M=new Ee(new Re(.72,.78,.04),d);M.position.set(x,1.62,t.z+.11),this.houseGroup.add(w,E,M)}_buildWC(e,t){const r=Rt.find(f=>f.id==="wc");if(!r)return;const a=new pt({color:"#ffffff",roughness:.2}),l=new pt({color:t.vanityColor,roughness:.4}),u=new pt({color:"#dbe6f0",metalness:.85,roughness:.1}),d=r.z+r.d/2,h=r.z+r.d-.32;if(e.wcMode==="alaturka"){const f=new Ee(new Re(.55,.04,.62),a);f.position.set(r.x+.53,.02,d);const g=new Ee(new Hs(.1,.12,.74,12),a);g.position.set(r.x+1.4,.37,h);const v=new Ee(new Re(.5,.16,.4),a);v.position.set(r.x+1.4,.8,h),this.houseGroup.add(f,g,v)}else if(e.wcMode==="alafranga"){const f=new Ee(new Re(.54,.36,.38),a);f.position.set(r.x+.45,.38,d);const g=new Ee(new Re(.72,.48,.38),l);g.position.set(r.x+1.4,.62,h);const v=new Ee(new Re(.74,.08,.4),a);v.position.set(r.x+1.4,.89,h);const m=new Ee(new Re(.68,.68,.04),u);m.position.set(r.x+1.4,1.54,r.z+r.d-.1),this.houseGroup.add(f,g,v,m)}else{const f=new pt({color:"#e5e7eb",roughness:.3}),g=new pt({color:"#1f2937",roughness:.2,metalness:.5}),v=new Ee(new Re(.62,.85,.62),f);v.position.set(r.x+.48,.43,d);const m=new Ee(new Re(.62,.85,.62),f);m.position.set(r.x+.48,1.3,d);const x=new Ee(new Hs(.2,.2,.04,18),g);x.rotation.z=Math.PI/2,x.position.set(r.x+.8,.45,d);const w=x.clone();w.position.set(r.x+.8,1.32,d);const E=new Ee(new Re(.95,1.9,.36),l);E.position.set(r.x+1.48,.95,r.z+r.d-.26),this.houseGroup.add(v,m,x,w,E)}}_buildCeilingsAndLights(e){const t=new pt({color:"#f7f8fa",roughness:.9,side:Ki}),r=new pt({color:"#fff9e6",emissive:"#ffebb3",emissiveIntensity:e.chandeliers?1.4:.4}),a=new pt({color:"#d4af37",metalness:.8,roughness:.25});Rt.forEach(l=>{if(this.showCeiling||this.mode==="fps"){const d=new Ee(new Xs(l.w,l.d),t);d.rotation.x=Math.PI/2,d.position.set(l.x+l.w/2,Rn,l.z+l.d/2),this.houseGroup.add(d)}if(l.hiddenInNav)return;(l.id==="salon"?[[l.x+1.4,l.z+2],[l.x+3.1,l.z+4.3]]:[[l.x+l.w/2,l.z+l.d/2]]).forEach(([d,h])=>{if(e.chandeliers){const f=new Ee(new Qc(.28,.025,10,28),a);f.rotation.x=Math.PI/2,f.position.set(d,Rn-.28,h);const g=new Ee(new Qc(.25,.015,8,24),r);g.rotation.x=Math.PI/2,g.position.set(d,Rn-.3,h),this.houseGroup.add(f,g)}else if(this.showCeiling||this.mode==="fps"){const f=new Ee(new Hs(.008,.008,.22,6),new qo({color:"#e5e7eb"}));f.position.set(d,Rn-.11,h);const g=new Ee(new Zc(.045,10,10),r);g.position.set(d,Rn-.24,h),this.houseGroup.add(f,g)}})})}_checkCollision(e,t){if(e<Kt.minX-.2||e>Kt.maxX+.25||t<Kt.minZ-.2||t>Kt.maxZ+.2)return!0;for(let r=0;r<this.colliders.length;r++){const a=this.colliders[r];if(e>=a.minX&&e<=a.maxX&&t>=a.minZ&&t<=a.maxZ)return!0}return!1}_updateFPS(e){var d,h;const t=2.9*e;let r=this.virtualMove.forward,a=this.virtualMove.right;if((this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(r+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(r-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(a+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(a-=1),this.keys.has("KeyQ")&&(this.fpsYaw+=1.6*e),this.keys.has("KeyE")&&(this.fpsYaw-=1.6*e),this.virtualMove.turn!==0&&(this.fpsYaw-=this.virtualMove.turn*1.6*e),r!==0||a!==0){const f=Math.sin(this.fpsYaw),g=Math.cos(this.fpsYaw),v=(-f*r+g*a)*t,m=(-g*r-f*a)*t,x=this.fpsPos.x+v;this._checkCollision(x,this.fpsPos.z)||(this.fpsPos.x=x);const w=this.fpsPos.z+m;this._checkCollision(this.fpsPos.x,w)||(this.fpsPos.z=w)}this.camera.position.copy(this.fpsPos);const l=new Zi(this.fpsPitch,this.fpsYaw,0,"YXZ");this.camera.quaternion.setFromEuler(l);const u=this._lastReported;(!u||Math.abs(u.x-this.fpsPos.x)>.05||Math.abs(u.z-this.fpsPos.z)>.05||Math.abs(u.yaw-this.fpsYaw)>.05)&&(this._lastReported={x:this.fpsPos.x,z:this.fpsPos.z,yaw:this.fpsYaw},(h=(d=this.callbacks).onCameraMove)==null||h.call(d,this._lastReported))}_animate(){this.rafId=requestAnimationFrame(this._animate);const e=Math.min(this.clock.getDelta(),.05);this.mode==="fps"?this._updateFPS(e):this.controls.update(),this.renderer.render(this.scene,this.camera)}dispose(){cancelAnimationFrame(this.rafId),window.removeEventListener("resize",this._onResize),window.removeEventListener("pointermove",this._onPointerMove),window.removeEventListener("pointerup",this._onPointerUp),window.removeEventListener("keydown",this._onKeyDown),window.removeEventListener("keyup",this._onKeyUp),Ah(this.measureGroup),this.controls.dispose(),this.renderer.dispose(),this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement)}}const U_=2,F_=10,Qb=1.05,Jb=2.3,eT={herringbone:.15},tT=.1,gi=s=>Math.round(s*10)/10,nT=Rt.filter(s=>!s.hiddenInNav),iT=s=>{var e;return((e=Rt.find(t=>t.id===s))==null?void 0:e.parentRoom)||s},rT=s=>s.category==="bath"||s.category==="wc";function sT(s,e){const t=s.length,r=Rn,a=s.breakable&&e||"full";if(a==="removed")return{area:0,doors:[]};if(a==="half")return{area:t*Qb,doors:[]};if(a==="arch"){const d=Math.min(.6,t*.18);return{area:2*d*r+(t-2*d)*(r-Jb),doors:[]}}const l=s.openings||[],u=l.reduce((d,h)=>d+h.width*h.height,0);return{area:Math.max(0,t*r-u),doors:l.filter(d=>d.type==="door")}}function aT(s){const e={};nT.forEach(f=>{e[f.id]={id:f.id,name:f.shortName,wet:rT(f),floor:Zo(f.id),wall:0,ceiling:Zo(f.id)}});let t=0;Ri.forEach(f=>{var v;const g=sT(f,(v=s.wallModes)==null?void 0:v[f.id]);t+=g.doors.length,f.rooms.forEach(m=>{const x=iT(m);e[x]&&(e[x].wall+=g.area)})});const r={};let a=0,l=0;Object.values(e).forEach(f=>{var x;if(f.wet){a+=f.wall;return}const g=String(((x=s.roomWallColors)==null?void 0:x[f.id])||"").toLowerCase(),v=Tf.find(w=>w.color.toLowerCase()===g),m=g||"#?";r[m]=r[m]||{color:m,name:(v==null?void 0:v.name)||m,area:0},r[m].area+=f.wall,l+=f.wall});const u={};Object.values(e).forEach(f=>{var x;const g=(x=s.roomFloors)==null?void 0:x[f.id],v=iu.find(w=>w.id===g);if(!v)return;const m=u[g]=u[g]||{id:g,name:v.name,area:0};m.area+=f.floor}),Object.values(u).forEach(f=>{f.waste=eT[f.id]??tT,f.orderArea=f.area*(1+f.waste)});const d=Object.values(e).reduce((f,g)=>f+g.ceiling,0),h=f=>f*U_/F_;return{rooms:Object.values(e).map(f=>({...f,floor:gi(f.floor),wall:gi(f.wall),ceiling:gi(f.ceiling)})),wallPaintArea:gi(l),wetWallArea:gi(a),ceilingArea:gi(d),floorArea:gi(Object.values(e).reduce((f,g)=>f+g.floor,0)),paint:Object.values(r).map(f=>({...f,area:gi(f.area),litres:gi(h(f.area))})).sort((f,g)=>g.area-f.area),ceilingLitres:gi(h(d)),floors:Object.values(u).map(f=>({...f,area:gi(f.area),orderArea:gi(f.orderArea)})),doorCount:t,doorStyle:s.doorStyle}}function eu(){return{wallPaint:350,ceilingPaint:300,wetTile:1200,floors:{walnut_parquet:900,light_oak:1800,herringbone:3200,cream_tile:1e3,marble_tile:1400,concrete_tile:1100},doors:{flat:6500,panel3:9e3,glass:12e3,classic:14e3}}}function oT(s){const e=eu();if(!s||typeof s!="object")return e;const t=(a,l)=>Number.isFinite(Number(a))&&Number(a)>=0&&Number(a)<1e9?Number(a):l,r={wallPaint:t(s.wallPaint,e.wallPaint),ceilingPaint:t(s.ceilingPaint,e.ceilingPaint),wetTile:t(s.wetTile,e.wetTile),floors:{},doors:{}};return Object.keys(e.floors).forEach(a=>{var l;return r.floors[a]=t((l=s.floors)==null?void 0:l[a],e.floors[a])}),Object.keys(e.doors).forEach(a=>{var l;return r.doors[a]=t((l=s.doors)==null?void 0:l[a],e.doors[a])}),r}function lT(s,e){const t=[],r=(u,d,h,f,g)=>t.push({group:u,label:d,qty:gi(h),unit:f,unitPrice:g,total:Math.round(h*g)});r("Duvar","Duvar boyası (iç cephe)",s.wallPaintArea,"m²",e.wallPaint),r("Duvar","Tavan boyası",s.ceilingArea,"m²",e.ceilingPaint),s.wetWallArea>0&&r("Duvar","Islak hacim duvar seramiği",s.wetWallArea,"m²",e.wetTile),s.floors.forEach(u=>r("Zemin",`${u.name} (fire dahil)`,u.orderArea,"m²",e.floors[u.id]??0));const a=ru.find(u=>u.id===s.doorStyle);s.doorCount>0&&r("Kapı",`İç kapı: ${(a==null?void 0:a.name)||s.doorStyle}`,s.doorCount,"adet",e.doors[s.doorStyle]??0);const l=t.reduce((u,d)=>u+d.total,0);return{items:t,total:l}}const Fg=s=>`${Math.round(s).toLocaleString("tr-TR")} ₺`;function cT(s,e){const t=d=>`"${String(d).replace(/"/g,'""')}"`,r=[["Grup","Kalem","Miktar","Birim","Birim fiyat (TL)","Tutar (TL)"].map(t).join(";")];e.items.forEach(d=>r.push([d.group,d.label,d.qty,d.unit,d.unitPrice,d.total].map(t).join(";"))),r.push(["","TOPLAM (tahmini)","","","",e.total].map(t).join(";")),r.push(""),r.push(["Oda","Zemin m²","Duvar m²","Tavan m²"].map(t).join(";")),s.rooms.forEach(d=>r.push([d.name,d.floor,d.wall,d.ceiling].map(t).join(";")));const a=new Blob(["\uFEFF"+r.join(`\r
`)],{type:"text/csv;charset=utf-8"}),l=URL.createObjectURL(a),u=document.createElement("a");u.href=l,u.download="yeni-ev-metraj.csv",u.click(),setTimeout(()=>URL.revokeObjectURL(l),1e3)}function uT({design:s,prices:e,setPrice:t,resetPrices:r}){const a=ze.useMemo(()=>aT(s),[s]),l=ze.useMemo(()=>lT(a,e),[a,e]),u=d=>{var h;return d.label.startsWith("Duvar boyası")?["wallPaint"]:d.label.startsWith("Tavan")?["ceilingPaint"]:d.label.startsWith("Islak")?["wetTile"]:d.group==="Zemin"?["floors",(h=a.floors.find(f=>d.label.startsWith(f.name)))==null?void 0:h.id]:["doors",a.doorStyle]};return _.jsxs("div",{className:"panel-section",children:[_.jsxs("div",{className:"warn-box",children:[_.jsx(Uc,{size:14}),_.jsxs("span",{children:[_.jsx("b",{children:"Tahmini hesap."})," Alanlar kroki ölçülerinden (teyit edilmemiş) hesaplanır. Birim fiyatlar"," ",_.jsx("b",{children:"örnek başlangıç değerleridir, güncel piyasa fiyatı değildir"}),"; kendi teklifinizle değiştirin."]})]}),_.jsxs("div",{className:"summary-grid",children:[_.jsxs("div",{className:"stat-card",children:[_.jsxs("span",{className:"stat-val",children:[a.wallPaintArea," m²"]}),_.jsxs("span",{className:"stat-lbl",children:["Duvar boyası (",a.paint.reduce((d,h)=>d+h.litres,0).toFixed(1)," L)"]})]}),_.jsxs("div",{className:"stat-card",children:[_.jsxs("span",{className:"stat-val",children:[a.floorArea," m²"]}),_.jsx("span",{className:"stat-lbl",children:"Zemin (net)"})]}),_.jsxs("div",{className:"stat-card",children:[_.jsxs("span",{className:"stat-val",children:[a.ceilingArea," m²"]}),_.jsxs("span",{className:"stat-lbl",children:["Tavan (",a.ceilingLitres," L)"]})]}),_.jsxs("div",{className:"stat-card",children:[_.jsx("span",{className:"stat-val",children:a.doorCount}),_.jsx("span",{className:"stat-lbl",children:"İç kapı"})]})]}),_.jsx("label",{className:"field-label",children:"Boya (renge göre)"}),_.jsx("table",{className:"olcu-table",children:_.jsx("tbody",{children:a.paint.map(d=>_.jsxs("tr",{children:[_.jsxs("td",{children:[_.jsx("span",{className:"swatch-dot",style:{background:d.color,display:"inline-block",width:12,height:12,borderRadius:3,marginRight:6,verticalAlign:"middle"}}),d.name]}),_.jsxs("td",{className:"num",children:[d.area," m²"]}),_.jsxs("td",{className:"num",children:[d.litres," L"]})]},d.color))})}),_.jsxs("div",{className:"small-muted",children:[U_," kat, ",F_," m²/L varsayıldı. Islak hacim duvarları (",a.wetWallArea," m²) seramik sayıldı."]}),_.jsx("label",{className:"field-label",children:"Zemin (fire dahil sipariş)"}),_.jsx("table",{className:"olcu-table",children:_.jsx("tbody",{children:a.floors.map(d=>_.jsxs("tr",{children:[_.jsx("td",{children:d.name}),_.jsxs("td",{className:"num",children:[d.area," m²"]}),_.jsxs("td",{className:"num",children:[d.orderArea," m² (+%",Math.round(d.waste*100),")"]})]},d.id))})}),_.jsx("label",{className:"field-label",children:"Odalara göre"}),_.jsxs("table",{className:"olcu-table",children:[_.jsx("thead",{children:_.jsxs("tr",{children:[_.jsx("th",{style:{textAlign:"left"},children:"Oda"}),_.jsx("th",{children:"Zemin"}),_.jsx("th",{children:"Duvar"})]})}),_.jsx("tbody",{children:a.rooms.map(d=>_.jsxs("tr",{children:[_.jsx("td",{children:d.name}),_.jsxs("td",{className:"num",children:[d.floor," m²"]}),_.jsxs("td",{className:"num",children:[d.wall," m²"]})]},d.id))})]}),_.jsx("label",{className:"field-label",children:"Tahmini maliyet (birim fiyatı değiştirebilirsiniz)"}),_.jsx("table",{className:"olcu-table",children:_.jsxs("tbody",{children:[l.items.map(d=>{const h=u(d);return _.jsxs("tr",{children:[_.jsxs("td",{children:[d.label,_.jsxs("div",{className:"small-muted",children:[d.qty," ",d.unit]})]}),_.jsxs("td",{className:"num",children:[_.jsx("input",{type:"number",inputMode:"decimal",min:"0",step:"50",value:d.unitPrice,onChange:f=>t(h,f.target.value),"aria-label":`${d.label} birim fiyat`,style:{width:78,textAlign:"right"}}),_.jsxs("div",{className:"small-muted",children:["₺/",d.unit]})]}),_.jsx("td",{className:"num",children:Fg(d.total)})]},d.label)}),_.jsxs("tr",{children:[_.jsx("td",{colSpan:2,children:_.jsx("b",{children:"Toplam (tahmini)"})}),_.jsx("td",{className:"num",children:_.jsx("b",{children:Fg(l.total)})})]})]})}),_.jsx("div",{className:"small-muted",children:"Sıva, astar, söküm, nakliye, elektrik/tesisat, mobilya ve KDV dahil değildir."}),_.jsxs("div",{className:"action-row",children:[_.jsxs("button",{className:"btn-accent",onClick:()=>cT(a,l),children:[_.jsx(Ef,{size:14}),_.jsx("span",{children:"CSV İndir"})]}),_.jsxs("button",{className:"btn-secondary",onClick:r,children:[_.jsx(Vc,{size:14}),_.jsx("span",{children:"Fiyatları Sıfırla"})]})]})]})}const O_=2,Og="yeniEv.autosave.v2",z_="yeniEv.slots.v2",dT=450;function B_(){const s={};return Rt.forEach(e=>{e.hiddenInNav||(s[e.id]=e.defaultWallColor)}),s}function H_(){const s={};return Rt.forEach(e=>{e.hiddenInNav||(s[e.id]=e.defaultFloor)}),s}function G_(){return Qg.map(s=>({...s}))}function j_(){return{wallModes:{},roomWallColors:B_(),roomFloors:H_(),doorColor:"#f0f0ee",doorStyle:"flat",handleColor:"#1c1d20",bathTheme:"current",wcMode:"alaturka",kidsStickers:!0,chandeliers:!1,cabinets:G_()}}const Nc=/^#[0-9a-fA-F]{6}$/;function tu(s){const e=j_();if(!s||typeof s!="object")return e;const t=s.design&&typeof s.design=="object"?s.design:s,r=t.doors&&typeof t.doors=="object"?t.doors:t,a=new Set(Ri.filter(h=>h.breakable).map(h=>h.id)),l=new Set(Yo.map(h=>h.id));t.wallModes&&typeof t.wallModes=="object"&&Object.entries(t.wallModes).forEach(([h,f])=>{a.has(h)&&l.has(f)&&(e.wallModes[h]=f)});const u=new Set(Object.keys(e.roomWallColors));t.roomWallColors&&typeof t.roomWallColors=="object"&&Object.entries(t.roomWallColors).forEach(([h,f])=>{u.has(h)&&Nc.test(f)&&(e.roomWallColors[h]=f)});const d=new Set(iu.map(h=>h.id));if(t.roomFloors&&typeof t.roomFloors=="object"&&Object.entries(t.roomFloors).forEach(([h,f])=>{u.has(h)&&d.has(f)&&(e.roomFloors[h]=f)}),Nc.test(r.doorColor)&&(e.doorColor=r.doorColor),ru.some(h=>h.id===r.doorStyle)&&(e.doorStyle=r.doorStyle),Nc.test(r.handleColor)&&(e.handleColor=r.handleColor),Qo.some(h=>h.id===t.bathTheme)&&(e.bathTheme=t.bathTheme),Af.some(h=>h.id===t.wcMode)&&(e.wcMode=t.wcMode),typeof t.kidsStickers=="boolean"&&(e.kidsStickers=t.kidsStickers),typeof t.chandeliers=="boolean"&&(e.chandeliers=t.chandeliers),Array.isArray(t.cabinets)){const h=new Set(Ws.map(v=>v.id)),f=(v,m,x,w)=>{const E=Number(v);return Number.isFinite(E)?Math.min(x,Math.max(m,Math.round(E*100)/100)):w},g=v=>{const m=(Math.round(Number(v)/90)*90%360+360)%360;return Number.isFinite(m)?m:0};e.cabinets=t.cabinets.slice(0,60).filter(v=>v&&typeof v=="object").map((v,m)=>{const x=h.has(v.type)?v.type:"tall_cabinet",w=Ws.find(E=>E.id===x)||Ws[0];return{id:typeof v.id=="string"&&v.id.trim()?v.id.slice(0,64):`cab_${m+1}`,type:x,label:typeof v.label=="string"&&v.label.trim()?v.label.slice(0,48):w.name,x:f(v.x,Kt.minX-1,Kt.maxX+1,5.5),z:f(v.z,Kt.minZ-1,Kt.maxZ+1,8.5),w:f(v.w,.3,5,w.w),d:f(v.d,.2,2,w.d),h:f(v.h,.3,2.75,w.h),elevation:f(v.elevation,0,2.3,w.elevation||0),rot:g(v.rot||0),color:Nc.test(v.color)?v.color:w.color,hasMirror:typeof v.hasMirror=="boolean"?v.hasMirror:!!w.hasMirror,hasCounter:typeof v.hasCounter=="boolean"?v.hasCounter:!!w.hasCounter,isLaundry:typeof v.isLaundry=="boolean"?v.isLaundry:!!w.isLaundry}})}return e}function V_(s){try{const e=localStorage.getItem(s);return e?JSON.parse(e):null}catch{return null}}function W_(s,e){try{return localStorage.setItem(s,JSON.stringify(e)),!0}catch{return!1}}function hT(){const[s,e]=ze.useState(()=>{const d=V_(Og);return{past:[],present:d?tu(d):j_(),future:[]}}),t=ze.useRef({key:null,t:0});ze.useEffect(()=>{const d=setTimeout(()=>{W_(Og,{schemaVersion:O_,design:s.present})},300);return()=>clearTimeout(d)},[s.present]);const r=ze.useCallback((d,h)=>{e(f=>{const g=f.present[d],v=typeof h=="function"?h(g):h;if(JSON.stringify(g)===JSON.stringify(v))return f;const m=Date.now(),x=t.current.key===d&&m-t.current.t<dT;return t.current={key:d,t:m},{past:x?f.past:[...f.past,f.present].slice(-80),present:{...f.present,[d]:v},future:[]}})},[]),a=ze.useCallback(d=>{t.current={key:null,t:0},e(h=>({past:[...h.past,h.present].slice(-80),present:tu(d),future:[]}))},[]),l=ze.useCallback(()=>{t.current={key:null,t:0},e(d=>d.past.length?{past:d.past.slice(0,-1),present:d.past[d.past.length-1],future:[d.present,...d.future]}:d)},[]),u=ze.useCallback(()=>{t.current={key:null,t:0},e(d=>d.future.length?{past:[...d.past,d.present],present:d.future[0],future:d.future.slice(1)}:d)},[]);return{design:s.present,setField:r,replaceDesign:a,undo:l,redo:u,canUndo:s.past.length>0,canRedo:s.future.length>0}}function fT(){const s=V_(z_)||{},e={};return["A","B"].forEach(t=>{var r;(r=s[t])!=null&&r.design&&(e[t]={savedAt:s[t].savedAt,design:tu(s[t].design)})}),e}function pT(s,e,t){const r={...s,[e]:{savedAt:new Date().toISOString(),design:t}};return W_(z_,r),r}function mT(s,e={}){return{project:"YENI_EV_3B",schemaVersion:O_,note:"Kroki ölçülü parametrik plan; ıslak hacim iç ölçüleri ve taşıyıcı sistem teyit edilmedi.",exportedAt:new Date().toISOString(),design:s,...e}}function X_(s,e){const t=new Blob([JSON.stringify(s,null,2)],{type:"application/json"}),r=URL.createObjectURL(t),a=document.createElement("a");a.href=r,a.download=e,document.body.appendChild(a),a.click(),a.remove(),setTimeout(()=>URL.revokeObjectURL(r),1e3)}function gT(s){return new Promise((e,t)=>{if(s.size>2*1024*1024){t(new Error("Dosya çok büyük (2 MB sınırı)."));return}const r=new FileReader;r.onload=()=>{try{e(JSON.parse(String(r.result)))}catch{t(new Error("Dosya geçerli bir JSON değil."))}},r.onerror=()=>t(new Error("Dosya okunamadı.")),r.readAsText(s)})}const K_="yeniEv.yerindeOlcu.v1";function jc(){return{meta:{tarih:new Date().toLocaleDateString("tr-TR"),tavan:"",icDuvar:"",disDuvar:""},rooms:{},kontrol:{},openings:{},extra:{}}}function _T(){try{const s=localStorage.getItem(K_);if(!s)return jc();const e=JSON.parse(s);return{meta:{...jc().meta,...e.meta||{}},rooms:e.rooms&&typeof e.rooms=="object"?e.rooms:{},kontrol:e.kontrol&&typeof e.kontrol=="object"?e.kontrol:{},openings:e.openings&&typeof e.openings=="object"?e.openings:{},extra:e.extra&&typeof e.extra=="object"?e.extra:{}}}catch{return jc()}}function vT(){const[s,e]=ze.useState(_T);ze.useEffect(()=>{try{localStorage.setItem(K_,JSON.stringify(s))}catch{}},[s]);const t=ze.useCallback((h,f)=>{e(g=>({...g,meta:{...g.meta,[h]:f}}))},[]),r=ze.useCallback((h,f)=>{e(g=>({...g,rooms:{...g.rooms,[h]:{en:"",boy:"",not:"",...g.rooms[h]||{},...f}}}))},[]),a=ze.useCallback((h,f)=>{e(g=>({...g,kontrol:{...g.kontrol,[h]:f}}))},[]),l=ze.useCallback((h,f)=>{e(g=>({...g,openings:{...g.openings,[h]:f}}))},[]),u=ze.useCallback((h,f)=>{e(g=>({...g,extra:{...g.extra,[h]:{checked:!1,note:"",...g.extra[h]||{},...f}}}))},[]),d=ze.useCallback(()=>{e(jc())},[]);return{data:s,setMeta:t,setRoom:r,setKontrol:a,setOpening:l,setExtra:u,resetAll:d}}function xT(s,e,t,r,a,l){const u=["=== YENİ EV YERİNDE ÖLÇÜLER ==="],{tarih:d,tavan:h,icDuvar:f,disDuvar:g}=s.meta;u.push(`Tarih: ${d||"—"} | Tavan: ${h||"—"} m | İç duvar: ${f||"—"} cm | Dış duvar: ${g||"—"} cm`),u.push(`
[ODALAR & BALKONLAR]`),[...e,...t].forEach(w=>{const E=s.rooms[w.id];E&&(E.en||E.boy||E.not)&&u.push(`- ${w.label}: En=${E.en||"?"} m × Boy=${E.boy||"?"} m${E.not?` (${E.not})`:""}`)});const v=r.filter(w=>s.kontrol[w.id]).map(w=>`- ${w.label}: ${s.kontrol[w.id]} m (model: ${w.model})`);v.length&&u.push(`
[ÖNCELİKLİ / ÇELİŞKİLİ ÖLÇÜLER]`,...v);const m=a.filter(w=>s.openings[w.key]).map(w=>`- ${w.label}: ${s.openings[w.key]}`);m.length&&u.push(`
[KAPI & PENCERELER]`,...m);const x=l.map((w,E)=>({t:w,v:s.extra[E]})).filter(({v:w})=>w&&(w.checked||w.note)).map(({t:w,v:E})=>`- [${E.checked?"x":" "}] ${w}${E.note?` → ${E.note}`:""}`);return x.length&&u.push(`
[EK KONTROL LİSTESİ]`,...x),u.join(`
`)}const yT={celiskili:"ÇELİŞKİLİ",tahmin:"TAHMİN",uyumlu:"uyumlu"},zg=["Her ıslak hacmin net iç ölçüsü (en × boy): Ebeveyn Banyosu, Ana Banyo, Alaturka WC","Tavan yüksekliği (en az 3 odada; kiriş altı ayrıca)","İç bölme ve dış duvar kalınlıkları (kapı boşluğundan: sıva dahil)","Balkonlar: Salon Balkonu ve Mutfak Balkonu net en × boy, korkuluk yüksekliği","Mutfak: Tezgah boyu, bulaşık makinesi ve buzdolabı boşlukları, karşı duvar dolapları","Ebeveyn Odası gardırop nişi (genişlik × derinlik × yükseklik) & Ebeveyn Banyosu çamaşır dolabı içi","Kombi yeri, elektrik sigorta panosu ve pis su / tesisat şaftı ölçüleri","Odalardaki kolon / perde beton çıkıntılarının yeri ve boyutu (fotoğraf çekin)","Fransız balkon ve normal pencerelerin net genişlik × yükseklik × denizlik ölçüleri","Kalorifer peteklerinin boyları ve köşeden uzaklıkları"],Bg=Ri.flatMap(s=>(s.openings||[]).filter(e=>e.type==="door"||e.type==="steel_door"||e.type==="window"||e.type==="french_window"||e.type==="balcony_door").map(e=>({key:`${s.id}-${e.id||e.pos}`,label:e.label||`${s.label} — ${e.type}`,w:e.width,h:e.height,sill:e.sill||0,type:e.type,hinge:e.hinge}))),ST={door:"İç Kapı",steel_door:"Çelik Kapı",window:"Pencere",french_window:"Fransız Balkon",balcony_door:"Balkon Kapısı"},rr=s=>Rt.find(e=>e.id===s),MT=(()=>{const s=rr("salon_sol"),e=rr("salon"),t=rr("ebeveyn"),r=rr("oda_genc"),a=rr("calisma"),l=rr("mutfak"),u=rr("oda_cocuk");return[{x:s.x+1.34,z:s.z+.14,w:1.08,d:.14},{x:e.x+e.w-.14,z:e.z+e.d-1.55,w:.14,d:1.08},{x:t.x+t.w-.72,z:t.z+t.d-.14,w:1,d:.14},{x:r.x+r.w-.68,z:r.z+r.d-.14,w:.7,d:.14},{x:a.x+a.w-.75,z:a.z+a.d-.14,w:.6,d:.14},{x:l.x+l.w-2.12,z:l.z+l.d-.14,w:.6,d:.14},{x:u.x+u.w-.14,z:u.z+u.d*.5,w:.14,d:.6}]})();function wT(s,e){const t=s.x2-s.x1,r=s.z2-s.z1,a=Math.hypot(t,r)||1,l=t/a,u=r/a,d=-u,h=l,f=e.hinge==="end",g=f?e.pos+e.width:e.pos,v=f?e.pos:e.pos+e.width,m=s.x1+l*g,x=s.z1+u*g,w=s.x1+l*v,E=s.z1+u*v,M=e.into==="+z"?1:-1,S=m+d*M*e.width,L=x+h*M*e.width,R=(w-m)*(L-x)-(E-x)*(S-m)>0?1:0;return{hx:m,hz:x,ox:S,oz:L,arcD:`M ${w.toFixed(3)} ${E.toFixed(3)} A ${e.width.toFixed(3)} ${e.width.toFixed(3)} 0 0 ${R} ${S.toFixed(3)} ${L.toFixed(3)}`}}function yf(s){return s.id==="balkon_salon"?"Salon Balkonu":s.id==="balkon_calisma"?"Çalışma Fr. Balkon":"Mutfak Balkonu"}function ET({cabinets:s,roomValues:e,selectedId:t,onSelect:r}){const d=Kt.minX-1.05,h=Kt.minZ-.85,f=Kt.maxX-Kt.minX+1.05*2,g=Kt.maxZ-Kt.minZ+.85+.95,v=Rt.filter(m=>!m.hiddenInNav);return _.jsxs("svg",{viewBox:`${d} ${h} ${f} ${g}`,className:"of-plan-svg","aria-label":"Üstten kat planı ölçüm krokisi",children:[Xa.map(m=>{const x=e[m.id]||{},w=!!(x.en||x.boy),E=!!(x.en&&x.boy),M=t===m.id;return _.jsxs("g",{className:`of-room-hit ${w?"of-room-filled":""} ${M?"of-room-selected":""}`,onClick:()=>r(m.id),role:"button",tabIndex:0,"aria-label":`${yf(m)} ölçüsünü gir`,onKeyDown:S=>{(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),r(m.id))},children:[_.jsx("rect",{className:"of-room-bg",x:m.x,y:m.z,width:m.w,height:m.d,fill:w?"#ecfdf5":"#f8fafc",stroke:M?"#0284c7":"#475569",strokeWidth:M?"0.12":"0.06",strokeDasharray:M?void 0:"0.18 0.12"}),_.jsxs("text",{x:m.x+m.w/2,y:m.z+m.d/2-.34,textAnchor:"middle",fontSize:m.w<1.1?"0.21":"0.34",fontWeight:"700",fill:"#1e293b",pointerEvents:"none",children:[m.id==="balkon_salon"?"SALON BALKONU":m.id==="balkon_calisma"?"FR. BALKON":"MUTFAK BALKONU",E?" ✓":""]}),_.jsx("text",{x:m.x+m.w/2,y:m.z+m.d/2+.04,textAnchor:"middle",fontSize:"0.28",fontWeight:w?"700":"400",fill:w?"#047857":"#334155",pointerEvents:"none",children:w?`En: ${x.en||"___"} m  Boy: ${x.boy||"___"} m`:"En: _____  Boy: _____"}),_.jsxs("text",{x:m.x+m.w/2,y:m.z+m.d/2+.36,textAnchor:"middle",fontSize:"0.24",fill:"#64748b",pointerEvents:"none",children:["(model: ",m.w.toFixed(2),"×",m.d.toFixed(2),")"]})]},m.id)}),Rt.map(m=>{const x=!m.hiddenInNav,w=e[m.id]||{},E=!!(w.en||w.boy),M=t===m.id;return _.jsx("rect",{className:x?`of-room-hit of-room-bg ${E?"of-room-filled":""} ${M?"of-room-selected":""}`:void 0,x:m.x,y:m.z,width:m.w,height:m.d,fill:E?"#ecfdf5":"#ffffff",stroke:M?"#0284c7":"#e2e8f0",strokeWidth:M?"0.12":"0.03",onClick:x?()=>r(m.id):void 0,role:x?"button":void 0,tabIndex:x?0:void 0,"aria-label":x?`${m.shortName} ölçüsünü gir`:void 0,onKeyDown:x?S=>{(S.key==="Enter"||S.key===" ")&&(S.preventDefault(),r(m.id))}:void 0},m.id)}),_.jsxs("g",{pointerEvents:"none",children:[(()=>{const m=rr("mutfak"),x=rr("banyo1"),w=rr("banyo2");return _.jsxs(_.Fragment,{children:[_.jsx("rect",{x:m.x+.97,y:m.z+.06,width:m.w-1.02,height:.72,fill:"#f1f5f9",stroke:"#94a3b8",strokeWidth:"0.04"}),_.jsx("text",{x:m.x+.97+(m.w-1.02)/2,y:m.z+.48,textAnchor:"middle",fontSize:"0.24",fill:"#64748b",children:"TEZGAH (348×72)"}),_.jsx("rect",{x:x.x+.1,y:x.z+.12,width:.95,height:.95,fill:"#f8fafc",stroke:"#94a3b8",strokeWidth:"0.04"}),_.jsx("text",{x:x.x+.58,y:x.z+.66,textAnchor:"middle",fontSize:"0.24",fill:"#64748b",children:"Duş"}),_.jsx("rect",{x:x.x+.12,y:x.z+x.d-.88,width:.52,height:.38,rx:"0.08",fill:"#f8fafc",stroke:"#94a3b8",strokeWidth:"0.04"}),_.jsx("text",{x:x.x+.38,y:x.z+x.d-.62,textAnchor:"middle",fontSize:"0.2",fill:"#64748b",children:"Klz"}),_.jsx("rect",{x:w.x+.08,y:w.z+.1,width:.84,height:w.d-.2,fill:"#f8fafc",stroke:"#94a3b8",strokeWidth:"0.04"}),_.jsx("text",{x:w.x+.5,y:w.z+w.d/2,textAnchor:"middle",fontSize:"0.24",fill:"#64748b",children:"Duş"}),_.jsx("rect",{x:w.x+1.06,y:w.z+.08,width:.38,height:.5,rx:"0.08",fill:"#f8fafc",stroke:"#94a3b8",strokeWidth:"0.04"}),_.jsx("text",{x:w.x+1.25,y:w.z+.38,textAnchor:"middle",fontSize:"0.18",fill:"#64748b",children:"Klz"}),_.jsx("rect",{x:w.x+w.w-.87,y:w.z+.06,width:.76,height:.44,fill:"#f8fafc",stroke:"#94a3b8",strokeWidth:"0.04"}),_.jsx("text",{x:w.x+w.w-.49,y:w.z+.34,textAnchor:"middle",fontSize:"0.19",fill:"#64748b",children:"Lav"})]})})(),(s||Qg).map(m=>{const x=(m.rot||0)%180!==0,w=x?m.d:m.w,E=x?m.w:m.d;return _.jsxs("g",{children:[_.jsx("rect",{x:m.x-w/2,y:m.z-E/2,width:w,height:E,fill:"#f1f5f9",stroke:"#64748b",strokeWidth:"0.04",strokeDasharray:"0.1 0.06"}),_.jsx("text",{x:m.x,y:m.z+.08,textAnchor:"middle",fontSize:"0.2",fill:"#475569",children:m.isLaundry?"Çam.":m.hasMirror?"Vestiyer":"Dolap"})]},m.id)}),MT.map((m,x)=>_.jsxs("g",{children:[_.jsx("rect",{x:m.x-m.w/2,y:m.z-m.d/2,width:m.w,height:m.d,fill:"#e2e8f0",stroke:"#475569",strokeWidth:"0.03"}),_.jsx("text",{x:m.x,y:m.z+.07,textAnchor:"middle",fontSize:"0.19",fontWeight:"700",fill:"#334155",children:"P"})]},x)),Ri.map(m=>{const x=m.x2-m.x1,w=m.z2-m.z1,E=Math.hypot(x,w)||1,M=x/E,S=w/E,L=[...m.openings||[]].sort((U,k)=>U.pos-k.pos),N=[];let R=0;L.forEach(U=>{U.pos>R+.01&&N.push([R,U.pos]),R=U.pos+U.width}),R<E-.01&&N.push([R,E]);const O=m.structural?.14:.09,z=m.structural?"#0f172a":"#334155",P=m.breakable?"0.24 0.10":void 0;return _.jsxs("g",{children:[N.map(([U,k],A)=>_.jsx("line",{x1:m.x1+M*U,y1:m.z1+S*U,x2:m.x1+M*k,y2:m.z1+S*k,stroke:z,strokeWidth:O,strokeDasharray:P,strokeLinecap:"square"},A)),L.map((U,k)=>{const A=m.x1+M*U.pos,H=m.z1+S*U.pos,te=m.x1+M*(U.pos+U.width),$=m.z1+S*(U.pos+U.width),le=(A+te)/2,de=(H+$)/2,oe=Math.abs(w)<.01;if(U.type==="door"||U.type==="steel_door"){const ae=wT(m,U);return _.jsxs("g",{children:[_.jsx("line",{x1:ae.hx,y1:ae.hz,x2:ae.ox,y2:ae.oz,stroke:"#0f172a",strokeWidth:"0.065"}),_.jsx("path",{d:ae.arcD,fill:"none",stroke:"#475569",strokeWidth:"0.035",strokeDasharray:"0.09 0.07"})]},k)}const he=U.type==="french_window"?"FR":U.type==="balcony_door"?"BK":"CAM",j=-S,ue=M;return _.jsxs("g",{children:[_.jsx("line",{x1:A+j*.05,y1:H+ue*.05,x2:te+j*.05,y2:$+ue*.05,stroke:"#0284c7",strokeWidth:"0.05"}),_.jsx("line",{x1:A-j*.05,y1:H-ue*.05,x2:te-j*.05,y2:$-ue*.05,stroke:"#0284c7",strokeWidth:"0.05"}),_.jsx("text",{x:le+(oe?0:j*-.35),y:de+(oe?.34:.08),textAnchor:"middle",fontSize:"0.24",fontWeight:"700",fill:"#0369a1",children:he})]},k)})]},m.id)}),bf.map(m=>_.jsxs("g",{children:[_.jsx("rect",{x:m.x-.16,y:m.z-.16,width:"0.32",height:"0.32",fill:"#fff",stroke:"#b45309",strokeWidth:"0.05"}),_.jsx("text",{x:m.x,y:m.z+.07,textAnchor:"middle",fontSize:"0.18",fontWeight:"700",fill:"#92400e",children:m.id})]},m.id)),v.map(m=>{const x=m.id==="salon"?m.x+m.w/2-.35:m.x+m.w/2,w=m.id==="banyo2"?m.z+m.d/2+.35:m.id==="mutfak"?m.z+m.d/2+.2:m.z+m.d/2,E=m.w<1.5,M=e[m.id]||{},S=!!M.en,L=!!M.boy,N=S&&L;return _.jsxs("g",{children:[_.jsxs("text",{x,y:E?w-.25:w-.38,textAnchor:"middle",fontSize:E?"0.26":"0.38",fontWeight:"800",fill:"#0f172a",children:[m.shortName,N?" ✓":""]}),E?_.jsxs(_.Fragment,{children:[_.jsx("text",{x,y:w+.06,textAnchor:"middle",fontSize:"0.22",fontWeight:S?"700":"400",fill:S?"#047857":"#334155",children:S?`En: ${M.en}`:"En: ___"}),_.jsx("text",{x,y:w+.34,textAnchor:"middle",fontSize:"0.22",fontWeight:L?"700":"400",fill:L?"#047857":"#334155",children:L?`Boy: ${M.boy}`:"Boy: ___"})]}):_.jsxs(_.Fragment,{children:[_.jsx("text",{x,y:w+.02,textAnchor:"middle",fontSize:"0.30",fontWeight:S?"700":"400",fill:S?"#047857":"#1e293b",children:S?`En: ${M.en} m`:"En: ________ m"}),_.jsx("text",{x,y:w+.38,textAnchor:"middle",fontSize:"0.30",fontWeight:L?"700":"400",fill:L?"#047857":"#1e293b",children:L?`Boy: ${M.boy} m`:"Boy: ________ m"}),_.jsxs("text",{x,y:w+.68,textAnchor:"middle",fontSize:"0.22",fill:"#64748b",children:["(model: ",m.w.toFixed(2),"×",m.d.toFixed(2),")"]})]})]},m.id)})]})]})}function bT({cabinets:s,onClose:e}){const{data:t,setMeta:r,setRoom:a,setKontrol:l,setOpening:u,setExtra:d,resetAll:h}=vT(),[f,g]=ze.useState(null),[v,m]=ze.useState(!1),x=ze.useMemo(()=>Rt.filter(P=>!P.hiddenInNav),[]),w=ze.useMemo(()=>[...x.map(P=>({id:P.id,label:P.shortName,w:P.w,d:P.d})),...Xa.map(P=>({id:P.id,label:yf(P),w:P.w,d:P.d}))],[x]),E=ze.useMemo(()=>w.filter(P=>{var U,k;return((U=t.rooms[P.id])==null?void 0:U.en)&&((k=t.rooms[P.id])==null?void 0:k.boy)}).length,[w,t.rooms]),M=f?w.findIndex(P=>P.id===f):-1,S=M>=0?w[M]:null,L=S?t.rooms[S.id]||{en:"",boy:"",not:""}:null,N=P=>{if(!w.length)return;const U=(M+P+w.length)%w.length;g(w[U].id)},R=async()=>{const P=xT(t,x.map(U=>({id:U.id,label:U.shortName})),Xa.map(U=>({id:U.id,label:yf(U)})),Rh,Bg,zg);try{await navigator.clipboard.writeText(P)}catch{const U=document.createElement("textarea");U.value=P,U.style.position="fixed",U.style.opacity="0",document.body.appendChild(U),U.select();try{document.execCommand("copy")}finally{U.remove()}}m(!0),setTimeout(()=>m(!1),2400)},O=()=>{X_(t,"yeni_ev_yerinde_olculer.json")},z=()=>{window.confirm("Girilen tüm yerinde ölçüler temizlensin mi?")&&(h(),g(null))};return _.jsxs("div",{className:"olcu-form-overlay",role:"dialog","aria-label":"Yerinde ölçü formu ve A4 kroki",children:[_.jsxs("div",{className:"olcu-form-toolbar no-print",children:[_.jsx("b",{children:"Etkileşimli Ölçü Krokisi"}),_.jsxs("span",{className:"of-progress-pill",children:["Dolu: ",E," / ",w.length]}),_.jsxs("div",{className:"of-toolbar-actions",children:[_.jsxs("button",{className:"btn-accent",onClick:R,title:"Girilen tüm ölçüleri metin olarak kopyala",children:[v?_.jsx(Wx,{size:14}):_.jsx(Xg,{size:14}),_.jsx("span",{children:v?"Kopyalandı!":"Ölçüleri Kopyala"})]}),_.jsxs("button",{className:"btn-secondary",onClick:O,title:"Ölçüleri JSON dosyası olarak kaydet",children:[_.jsx(Ef,{size:14}),_.jsx("span",{children:"JSON"})]}),_.jsxs("button",{className:"btn-secondary",onClick:()=>window.print(),title:"A4 olarak yazdır veya PDF kaydet",children:[_.jsx(ly,{size:14}),_.jsx("span",{children:"PDF / Yazdır"})]}),_.jsxs("button",{className:"btn-secondary",onClick:z,title:"Tüm girilen ölçüleri sıfırla",children:[_.jsx(Kg,{size:14}),_.jsx("span",{children:"Temizle"})]}),_.jsxs("button",{className:"btn-secondary",onClick:e,children:[_.jsx(M0,{size:14}),_.jsx("span",{children:"Kapat"})]})]})]}),_.jsx("div",{className:"of-editor-wrap no-print",children:S?_.jsxs("div",{className:"of-editor-bar",children:[_.jsxs("div",{className:"of-editor-head",children:[_.jsxs("div",{children:[_.jsx("b",{children:S.label})," ",_.jsxs("span",{className:"of-editor-model",children:["(model: ",S.w.toFixed(2)," × ",S.d.toFixed(2)," m)"]})]}),_.jsxs("div",{className:"of-editor-nav",children:[_.jsxs("button",{className:"of-mini-btn",onClick:()=>N(-1),title:"Önceki oda",children:[_.jsx(Xx,{size:15}),_.jsx("span",{children:"Önceki"})]}),_.jsxs("button",{className:"of-mini-btn",onClick:()=>N(1),title:"Sonraki oda",children:[_.jsx("span",{children:"Sonraki"}),_.jsx(Kx,{size:15})]}),_.jsx("button",{className:"of-mini-btn",onClick:()=>g(null),title:"Düzenleyiciyi kapat",children:_.jsx(M0,{size:15})})]})]}),_.jsxs("div",{className:"of-editor-fields",children:[_.jsxs("label",{children:[_.jsx("span",{children:"En (m)"}),_.jsx("input",{type:"text",inputMode:"decimal",autoFocus:!0,placeholder:S.w.toFixed(2),value:L.en,onChange:P=>a(S.id,{en:P.target.value})},`${S.id}-en`)]}),_.jsxs("label",{children:[_.jsx("span",{children:"Boy (m)"}),_.jsx("input",{type:"text",inputMode:"decimal",placeholder:S.d.toFixed(2),value:L.boy,onChange:P=>a(S.id,{boy:P.target.value})})]}),_.jsxs("label",{className:"of-editor-note-field",children:[_.jsx("span",{children:"Not (niş, petek, kolon)"}),_.jsx("input",{type:"text",placeholder:"İsteğe bağlı not...",value:L.not,onChange:P=>a(S.id,{not:P.target.value})})]})]})]}):_.jsxs("div",{className:"of-editor-hint",children:["Krokide ",_.jsx("b",{children:"herhangi bir odaya veya balkona dokunun"})," — açılan kutudan En / Boy (m) girin. Tüm veriler cihazda"," ",_.jsx("b",{children:"çevrimdışı otomatik kaydedilir"}),"; işiniz bitince üstteki ",_.jsx("b",{children:"Ölçüleri Kopyala"})," ile sohbete yapıştırabilirsiniz."]})}),_.jsxs("div",{className:"olcu-form",children:[_.jsxs("section",{className:"of-plan-page",children:[_.jsx("h1",{children:"Yeni Ev (4+1) — Üstten Ölçü Krokisi (A4)"}),_.jsxs("div",{className:"of-meta of-meta-inputs",children:[_.jsxs("label",{children:["Tarih:"," ",_.jsx("input",{className:"of-inline-input of-w-date",type:"text",value:t.meta.tarih,onChange:P=>r("tarih",P.target.value),placeholder:"GG.AA.2026"})]}),_.jsx("span",{children:"•"}),_.jsxs("label",{children:["Tavan Yüksekliği:"," ",_.jsx("input",{className:"of-inline-input of-w-sm",type:"text",inputMode:"decimal",value:t.meta.tavan,onChange:P=>r("tavan",P.target.value),placeholder:"2.70"})," ","m"]}),_.jsx("span",{children:"•"}),_.jsxs("label",{children:["İç Duvar:"," ",_.jsx("input",{className:"of-inline-input of-w-xs",type:"text",inputMode:"decimal",value:t.meta.icDuvar,onChange:P=>r("icDuvar",P.target.value),placeholder:"15"})," ","cm"]}),_.jsx("span",{children:"•"}),_.jsxs("label",{children:["Dış Duvar:"," ",_.jsx("input",{className:"of-inline-input of-w-xs",type:"text",inputMode:"decimal",value:t.meta.disDuvar,onChange:P=>r("disDuvar",P.target.value),placeholder:"25"})," ","cm"]})]}),_.jsxs("p",{className:"of-note",children:["Her odada duvar–duvar ",_.jsx("b",{children:"net iç ölçüyü"})," (sıva dahil) inşaatçı metresiyle ölçüp krokide ilgili odaya dokunarak girin (veya A4 kağıda yazın)."]}),_.jsx(ET,{cabinets:s,roomValues:t.rooms,selectedId:f,onSelect:P=>g(P)}),_.jsxs("div",{className:"of-legend",children:[_.jsxs("span",{children:[_.jsx("b",{children:"FR"})," = Yere kadar Fransız balkon camı"]}),_.jsxs("span",{children:[_.jsx("b",{children:"CAM"})," = Normal pencere"]}),_.jsxs("span",{children:[_.jsx("b",{children:"BK"})," = Balkon kapısı"]}),_.jsxs("span",{children:[_.jsx("b",{children:"P"})," = Kalorifer peteği"]}),_.jsxs("span",{children:[_.jsx("b",{children:"Kesikli duvar"})," = Kırılabilir aday"]}),_.jsxs("span",{children:[_.jsx("b",{children:"K1–K10"})," = Kolon kontrol noktaları"]})]})]}),_.jsxs("section",{className:"of-page-break",children:[_.jsx("h2",{children:"1. Kroki ile model çelişkileri (öncelikli kontrol)"}),_.jsxs("table",{children:[_.jsx("thead",{children:_.jsxs("tr",{children:[_.jsx("th",{children:"Kalem"}),_.jsx("th",{children:"Kroki"}),_.jsx("th",{children:"Model"}),_.jsx("th",{children:"Durum"}),_.jsx("th",{className:"wide",children:"Yerinde ölçü (m)"})]})}),_.jsx("tbody",{children:Rh.map(P=>_.jsxs("tr",{className:P.status!=="uyumlu"?"flag":"",children:[_.jsxs("td",{children:[_.jsx("b",{children:P.label}),P.note&&_.jsx("div",{className:"of-small",children:P.note})]}),_.jsx("td",{children:String(P.kroki)}),_.jsx("td",{children:String(P.model)}),_.jsx("td",{children:yT[P.status]||P.status}),_.jsx("td",{className:"blank",children:_.jsx("input",{className:"of-cell-input",type:"text",inputMode:"decimal","aria-label":`${P.label} yerinde ölçü`,placeholder:"____ m",value:t.kontrol[P.id]||"",onChange:U=>l(P.id,U.target.value)})})]},P.id))})]}),_.jsx("h2",{children:"2. Oda ve balkon iç ölçüleri (en × boy)"}),_.jsxs("table",{children:[_.jsx("thead",{children:_.jsxs("tr",{children:[_.jsx("th",{children:"Mekan"}),_.jsx("th",{children:"Model (en × boy)"}),_.jsx("th",{className:"wide",children:"Yerinde en × boy (m)"}),_.jsx("th",{className:"wide",children:"Not / Niş / Petek"})]})}),_.jsxs("tbody",{children:[w.map(P=>{const U=t.rooms[P.id]||{en:"",boy:"",not:""},k=x.find(A=>A.id===P.id);return _.jsxs("tr",{className:f===P.id?"of-row-active":"",children:[_.jsxs("td",{children:[_.jsx("b",{children:P.label}),(k==null?void 0:k.estimated)&&_.jsx("div",{className:"of-small",children:"tahmini"})]}),_.jsxs("td",{children:[P.w.toFixed(2)," × ",P.d.toFixed(2)]}),_.jsx("td",{className:"blank",children:_.jsxs("div",{className:"of-pair-inputs",children:[_.jsx("input",{className:"of-cell-input",type:"text",inputMode:"decimal","aria-label":`${P.label} en`,placeholder:"En",value:U.en,onChange:A=>a(P.id,{en:A.target.value})}),_.jsx("span",{children:"×"}),_.jsx("input",{className:"of-cell-input",type:"text",inputMode:"decimal","aria-label":`${P.label} boy`,placeholder:"Boy",value:U.boy,onChange:A=>a(P.id,{boy:A.target.value})})]})}),_.jsx("td",{className:"blank",children:_.jsx("input",{className:"of-cell-input",type:"text","aria-label":`${P.label} not`,placeholder:"Not...",value:U.not,onChange:A=>a(P.id,{not:A.target.value})})})]},P.id)}),_.jsxs("tr",{children:[_.jsx("td",{children:_.jsx("b",{children:"Tavan yüksekliği"})}),_.jsx("td",{children:Rn.toFixed(2)}),_.jsx("td",{className:"blank",children:_.jsx("input",{className:"of-cell-input",type:"text",inputMode:"decimal","aria-label":"Tavan yüksekliği",placeholder:"2.70 m",value:t.meta.tavan,onChange:P=>r("tavan",P.target.value)})}),_.jsx("td",{className:"blank"})]})]})]}),_.jsx("h2",{children:"3. Kapı ve pencereler"}),_.jsxs("table",{children:[_.jsx("thead",{children:_.jsxs("tr",{children:[_.jsx("th",{children:"Kalem"}),_.jsx("th",{children:"Tür"}),_.jsx("th",{children:"Model en × yük. (denizlik)"}),_.jsx("th",{className:"wide",children:"Yerinde en × yük. (denizlik)"})]})}),_.jsx("tbody",{children:Bg.map(P=>_.jsxs("tr",{children:[_.jsx("td",{children:P.label}),_.jsx("td",{children:ST[P.type]}),_.jsxs("td",{children:[P.w.toFixed(2)," × ",P.h.toFixed(2),P.sill>0?` (${P.sill.toFixed(2)})`:""]}),_.jsx("td",{className:"blank",children:_.jsx("input",{className:"of-cell-input",type:"text","aria-label":`${P.label} yerinde ölçü`,placeholder:"en × yük (denizlik)",value:t.openings[P.key]||"",onChange:U=>u(P.key,U.target.value)})})]},P.key))})]}),_.jsx("h2",{children:"4. Ek saha kontrol listesi"}),_.jsxs("table",{children:[_.jsx("thead",{children:_.jsxs("tr",{children:[_.jsx("th",{style:{width:28},children:"✓"}),_.jsx("th",{children:"Kalem"}),_.jsx("th",{className:"wide",children:"Ölçü / not"})]})}),_.jsx("tbody",{children:zg.map((P,U)=>{const k=t.extra[U]||{checked:!1,note:""};return _.jsxs("tr",{children:[_.jsx("td",{style:{textAlign:"center"},children:_.jsx("input",{className:"of-checkbox",type:"checkbox","aria-label":P,checked:!!k.checked,onChange:A=>d(U,{checked:A.target.checked})})}),_.jsx("td",{children:P}),_.jsx("td",{className:"blank",children:_.jsx("input",{className:"of-cell-input",type:"text","aria-label":`${P} not`,placeholder:"Ölçü / not...",value:k.note,onChange:A=>d(U,{note:A.target.value})})})]},P)})})]}),_.jsx("p",{className:"of-note",children:"Gerçek kırım kararından önce taşıyıcı kolon/perde ve duvar kalınlıkları için inşaat mühendisi yerinde incelemesi gerekir."})]})]})]})}const Hg=Rt.filter(s=>!s.hiddenInNav),Ic=s=>Math.round(s*100)/100;function TT(s,e){const t=Rt.find(a=>s>=a.x&&s<=a.x+a.w&&e>=a.z&&e<=a.z+a.d);if(!t)return"—";const r=t.parentRoom?Rt.find(a=>a.id===t.parentRoom):t;return(r==null?void 0:r.shortName)||t.shortName}function AT({cabinets:s,selectedCabinetId:e,setSelectedCabinetId:t,selectedRoomId:r,placeCabinetOn:a,setPlaceCabinetOn:l,onAddCabinet:u,onUpdateCabinet:d,onDeleteCabinet:h,onDuplicateCabinet:f,onResetCabinets:g,onFocusCabinet:v}){var R;const[m,x]=ze.useState(Ws[0].id),[w,E]=ze.useState(.1),M=s.find(O=>O.id===e)||s[0]||null,S=(O,z)=>{if(!M)return;const P=Math.min(Kt.maxX,Math.max(Kt.minX,Ic(M.x+O))),U=Math.min(Kt.maxZ,Math.max(Kt.minZ,Ic(M.z+z)));d(M.id,{x:P,z:U})},L=O=>{if(!M)return;const z=Rt.find(P=>P.id===O);z&&d(M.id,{x:Ic(z.x+z.w/2),z:Ic(z.z+z.d/2)})},N=()=>{M&&d(M.id,{rot:((M.rot||0)+90)%360})};return _.jsxs("div",{className:"panel-section",children:[_.jsx("label",{className:"field-label",children:"Yeni Dolap Ekle"}),_.jsxs("div",{className:"cab-add-row",children:[_.jsx("select",{value:m,onChange:O=>x(O.target.value),className:"cab-select",children:Ws.map(O=>_.jsxs("option",{value:O.id,children:[O.name," (",O.w.toFixed(2),"×",O.d.toFixed(2)," m)"]},O.id))}),_.jsxs("button",{className:"btn-accent",onClick:()=>u(m,r),children:[_.jsx(oy,{size:14}),_.jsx("span",{children:"Ekle"})]})]}),_.jsxs("div",{className:"small-muted",children:["Seçili odaya (",((R=Hg.find(O=>O.id===r))==null?void 0:R.shortName)||"Salon",") eklenir; sonra istediğiniz yere taşıyabilirsiniz."]}),_.jsxs("label",{className:"field-label",style:{marginTop:10},children:["Evdeki Dolaplar (",s.length,")"]}),_.jsx("div",{className:"wall-list",children:s.map(O=>_.jsxs("button",{className:`wall-item ${(M==null?void 0:M.id)===O.id?"selected":""}`,onClick:()=>{t(O.id),v==null||v(O)},children:[_.jsxs("div",{children:[_.jsx("div",{className:"wall-item-title",children:O.label}),_.jsxs("div",{className:"wall-item-sub",children:[TT(O.x,O.z)," • ",O.w.toFixed(2),"×",O.d.toFixed(2),"×",O.h.toFixed(2)," m"]})]}),_.jsxs("span",{className:"badge badge-full",children:[O.rot||0,"°"]})]},O.id))}),M&&_.jsxs("div",{className:"wall-action-box",children:[_.jsx("div",{className:"wall-action-title",children:M.label}),_.jsxs("button",{className:`full-width ${a?"btn-accent":"btn-secondary"}`,style:{marginBottom:8},onClick:()=>l(O=>!O),children:[_.jsx($x,{size:14}),_.jsx("span",{children:a?"Zemine Dokun & Yerleştir (AÇIK)":"3B Zemine Dokunarak Taşı"})]}),_.jsxs("div",{className:"cab-nudge-bar",children:[_.jsxs("div",{className:"cab-nudge-pad",children:[_.jsx("button",{className:"btn-secondary",onClick:()=>S(-w,0),title:"Sola kaydır",children:"◀"}),_.jsx("button",{className:"btn-secondary",onClick:()=>S(0,-w),title:"Yukarı kaydır",children:"▲"}),_.jsx("button",{className:"btn-secondary",onClick:()=>S(0,w),title:"Aşağı kaydır",children:"▼"}),_.jsx("button",{className:"btn-secondary",onClick:()=>S(w,0),title:"Sağa kaydır",children:"▶"})]}),_.jsxs("div",{className:"cab-nudge-tools",children:[_.jsxs("button",{className:"btn-secondary",onClick:()=>E(O=>O===.1?.5:.1),title:"Kaydırma adımı",children:["Adım: ",w===.1?"10 cm":"50 cm"]}),_.jsxs("button",{className:"btn-secondary",onClick:N,children:[_.jsx(uy,{size:13}),_.jsx("span",{children:"90°"})]})]})]}),_.jsxs("div",{className:"cab-room-move",children:[_.jsx("label",{className:"small-muted",children:"Başka odaya taşı:"}),_.jsxs("select",{className:"cab-select",value:"",onChange:O=>{O.target.value&&L(O.target.value)},children:[_.jsx("option",{value:"",children:"Oda seç…"}),Hg.map(O=>_.jsx("option",{value:O.id,children:O.shortName},O.id))]})]}),_.jsxs("div",{className:"cab-dims-grid",children:[_.jsxs("label",{children:[_.jsx("span",{children:"En (m)"}),_.jsx("input",{type:"number",step:"0.05",min:"0.3",max:"5",value:M.w,onChange:O=>d(M.id,{w:Math.max(.3,Math.min(5,Number(O.target.value)||M.w))})})]}),_.jsxs("label",{children:[_.jsx("span",{children:"Derinlik (m)"}),_.jsx("input",{type:"number",step:"0.05",min:"0.2",max:"2",value:M.d,onChange:O=>d(M.id,{d:Math.max(.2,Math.min(2,Number(O.target.value)||M.d))})})]}),_.jsxs("label",{children:[_.jsx("span",{children:"Yük. (m)"}),_.jsx("input",{type:"number",step:"0.05",min:"0.3",max:"2.75",value:M.h,onChange:O=>d(M.id,{h:Math.max(.3,Math.min(2.75,Number(O.target.value)||M.h))})})]}),_.jsxs("label",{children:[_.jsx("span",{children:"Yerden (m)"}),_.jsx("input",{type:"number",step:"0.05",min:"0",max:"2.3",value:M.elevation||0,onChange:O=>d(M.id,{elevation:Math.max(0,Math.min(2.3,Number(O.target.value)||0))})})]})]}),_.jsx("label",{className:"field-label",style:{marginTop:8},children:"Dolap Rengi"}),_.jsx("div",{className:"swatch-grid",children:yy.map(O=>_.jsxs("button",{className:`swatch-btn ${M.color===O.color?"active":""}`,onClick:()=>d(M.id,{color:O.color}),children:[_.jsx("span",{className:"swatch-dot",style:{background:O.color}}),_.jsx("span",{children:O.name})]},O.id))}),!M.isLaundry&&_.jsxs("div",{className:"toggle-row",style:{marginTop:8},children:[_.jsx("span",{children:"Aynalı Kapak"}),_.jsx("input",{type:"checkbox",checked:!!M.hasMirror,onChange:O=>d(M.id,{hasMirror:O.target.checked})})]}),_.jsxs("div",{className:"action-row",style:{marginTop:8},children:[_.jsxs("button",{className:"btn-secondary",onClick:()=>f(M),children:[_.jsx(Xg,{size:13}),_.jsx("span",{children:"Kopyala"})]}),_.jsxs("button",{className:"btn-secondary",onClick:()=>h(M.id),children:[_.jsx(Kg,{size:13}),_.jsx("span",{children:"Sil"})]})]})]}),_.jsxs("button",{className:"btn-secondary full-width",style:{marginTop:8},onClick:g,children:[_.jsx(Vc,{size:13}),_.jsx("span",{children:"Varsayılan Dolaplara Sıfırla"})]})]})}const Y_="yeniEv.fiyat.v1";function CT(){try{const s=localStorage.getItem(Y_);return s?oT(JSON.parse(s)):eu()}catch{return eu()}}function RT(){const[s,e]=ze.useState(CT);ze.useEffect(()=>{try{localStorage.setItem(Y_,JSON.stringify(s))}catch{}},[s]);const t=ze.useCallback((a,l)=>{e(u=>{const d=Number(l),h={...u,floors:{...u.floors},doors:{...u.doors}},f=Number.isFinite(d)&&d>=0?d:0;return a.length===1?h[a[0]]=f:h[a[0]][a[1]]=f,h})},[]),r=ze.useCallback(()=>e(eu()),[]);return{prices:s,setPrice:t,resetPrices:r}}const PT=new Set(["removed","arch","half"]),nu=Rt.filter(s=>!s.hiddenInNav);function Sf(s){const e={};nu.forEach(a=>e[a.id]=a.id);const t=a=>e[a]===a?a:e[a]=t(e[a]);Ri.forEach(a=>{if(!a.breakable||!PT.has(s[a.id]))return;const[l,u]=a.rooms;l&&u&&(e[t(l)]=t(u))});const r={};return nu.forEach(a=>{const l=t(a.id);(r[l]=r[l]||[]).push(a)}),Object.values(r).filter(a=>a.length>1).map(a=>({names:a.map(l=>l.shortName),area:Math.round(a.reduce((l,u)=>l+Zo(u.id),0)*10)/10}))}function Mf(s){return Ri.filter(e=>e.permit==="esasli"&&s[e.id]&&s[e.id]!=="full")}const Us=(s,e,t,r="name")=>{var a;return((a=s.find(l=>l[e]===t))==null?void 0:a[r])||t},kT=s=>{var e;return((e=Tf.find(t=>t.color.toLowerCase()===String(s).toLowerCase()))==null?void 0:e.name)||s};function Gg(s){const e=[];Ri.filter(a=>a.breakable).forEach(a=>{e.push({group:"Duvarlar",label:a.label,value:Us(Yo,"id",s.wallModes[a.id]||"full","label")})}),nu.forEach(a=>{a.category==="bath"||a.category==="wc"||e.push({group:"Boya",label:a.shortName,value:kT(s.roomWallColors[a.id]),swatch:s.roomWallColors[a.id]})}),nu.forEach(a=>{a.category==="bath"||a.category==="wc"||e.push({group:"Zemin",label:a.shortName,value:Us(iu,"id",s.roomFloors[a.id])})}),e.push({group:"Kapı",label:"Model",value:Us(ru,"id",s.doorStyle)}),e.push({group:"Kapı",label:"Renk",value:Us(qg,"color",s.doorColor),swatch:s.doorColor}),e.push({group:"Kapı",label:"Kol",value:Us(Zg,"color",s.handleColor),swatch:s.handleColor}),e.push({group:"Islak hacim",label:"Banyo konsepti",value:Us(Qo,"id",s.bathTheme)}),e.push({group:"Islak hacim",label:"WC",value:Us(Af,"id",s.wcMode)}),e.push({group:"Diğer",label:"Çocuk odası çıkartmaları",value:s.kidsStickers?"Var":"Yok"}),e.push({group:"Diğer",label:"Avizeler",value:s.chandeliers?"Modern avize":"Boş duy"}),e.push({group:"Diğer",label:"Dolap sayısı",value:`${(s.cabinets||[]).length} adet`});const t=Sf(s.wallModes);e.push({group:"Sonuç",label:"Birleşen alanlar",value:t.length?t.map(a=>`${a.names.join(" + ")} = ${a.area} m²`).join(" • "):"—"});const r=Mf(s.wallModes);return e.push({group:"Sonuç",label:"İzin gerekebilir",value:r.length?r.map(a=>a.label).join(" • "):"—"}),e}function DT(s,e){const t=Gg(s),r=Gg(e);return t.map((a,l)=>({...a,a:a.value,b:r[l].value,swatchA:a.swatch,swatchB:r[l].swatch})).map(a=>({...a,differs:a.a!==a.b}))}const $_="yeniEv.quality",LT=()=>{var s;try{const e=localStorage.getItem($_);if(e==="low"||e==="high")return e}catch{}return(s=window.matchMedia)!=null&&s.call(window,"(pointer: coarse)").matches?"low":"high"};function NT(){const s=ze.useRef(null),e=ze.useRef(null),t=ze.useRef(null),[r,a]=ze.useState("orbit"),[l,u]=ze.useState(!1),[d,h]=ze.useState("walls"),[f,g]=ze.useState(!0),[v,m]=ze.useState("w_mutfak_cocuk"),[x,w]=ze.useState("salon"),[E,M]=ze.useState("cab_antre_vestiyer"),[S,L]=ze.useState(!1),{design:N,setField:R,replaceDesign:O,undo:z,redo:P,canUndo:U,canRedo:k}=hT(),{prices:A,setPrice:H,resetPrices:te}=RT(),{wallModes:$,roomWallColors:le,roomFloors:de,doorColor:oe,doorStyle:he,handleColor:j,bathTheme:ue,wcMode:ae,kidsStickers:B,chandeliers:ie,cabinets:Fe=[]}=N,ee=D=>R("wallModes",D),me=D=>R("roomWallColors",D),be=D=>R("roomFloors",D),Se=D=>R("doorColor",D),Pe=D=>R("doorStyle",D),He=D=>R("handleColor",D),it=D=>R("bathTheme",D),Ht=D=>R("wcMode",D),At=D=>R("kidsStickers",D),Gt=D=>R("chandeliers",D),K=D=>R("cabinets",D),yn=ze.useRef(E);yn.current=E;const[mt,St]=ze.useState(LT),[et,Ut]=ze.useState(!1),[Je,I]=ze.useState(!1),[T,J]=ze.useState({list:[],pending:!1}),[pe,ve]=ze.useState(fT),[ge,Ke]=ze.useState(!1),ke=ze.useRef(null),[Ie,gt]=ze.useState(null),[we,Ve]=ze.useState({x:4.1,z:12.3,yaw:.35}),Oe=(D,fe="info")=>{gt({text:D,tone:fe,ts:Date.now()})};ze.useEffect(()=>{const D=e.current;if(!D||typeof ResizeObserver>"u")return;const fe=document.documentElement,je=()=>fe.style.setProperty("--top-h",`${D.offsetHeight}px`);je();const ft=new ResizeObserver(je);return ft.observe(D),()=>{ft.disconnect(),fe.style.removeProperty("--top-h")}},[]),ze.useEffect(()=>{if(!Ie)return;const D=setTimeout(()=>gt(null),3800);return()=>clearTimeout(D)},[Ie]);const rt=ze.useMemo(()=>({activeTab:d,selectedWallId:v,selectedRoomId:x,selectedCabinetId:E,wallModes:$,roomWallColors:le,roomFloors:de,doorColor:oe,doorStyle:he,handleColor:j,bathTheme:ue,wcMode:ae,kidsStickers:B,chandeliers:ie,cabinets:Fe}),[d,v,x,E,$,le,de,oe,he,j,ue,ae,B,ie,Fe]);ze.useEffect(()=>{if(!s.current)return;const D=new Jc(s.current,{onSelect:fe=>{fe.kind==="column"?Oe(fe.verified?`${fe.label}: Taşıyıcı betonarme kolon — kırılamaz.`:`${fe.label}: Konumu TAHMİNİ (statik projeyle teyit edilmedi). Kolonlar hiçbir koşulda kırılamaz; gerçek yerini mühendis belirlemeli.`,"danger"):fe.kind==="wall"?fe.structural?Oe(`${fe.label}: ${fe.note||xy[fe.lockReason]||"Kilitli duvar."}`,"warning"):fe.breakable&&(m(fe.wallId),h("walls"),Oe(`Seçildi: ${fe.label} — sağ panelden kırabilir veya bar yapabilirsiniz.`,"info")):fe.kind==="door"?Oe(`${fe.label} ${fe.isOpen?"kapatıldı":"açıldı"}.`,"info"):fe.kind==="cabinet"?(M(fe.cabinetId),h("cabinets"),Oe(`Dolap seçildi: ${fe.label} — sağ panelden taşıyabilir veya döndürebilirsiniz.`,"info")):fe.kind==="room"&&w(fe.roomId)},onPlaceCabinet:(fe,je)=>{const ft=yn.current;ft&&(R("cabinets",(ci=[])=>ci.map(C=>C.id===ft?{...C,x:fe,z:je}:C)),Oe(`Dolap taşındı (${fe.toFixed(2)}, ${je.toFixed(2)} m).`,"success"))},onToggleMode:()=>{a(fe=>fe==="orbit"?"fps":"orbit")},onCameraMove:fe=>{Ve(fe)},onMeasureChange:(fe,je)=>J({list:fe,pending:je})});return t.current=D,window.__yeniEvScene=D,D.rebuild(rt),()=>{D.dispose(),t.current=null}},[]),ze.useEffect(()=>{var D;(D=t.current)==null||D.rebuild(rt)},[rt]),ze.useEffect(()=>{var D;(D=t.current)==null||D.setMode(r)},[r]),ze.useEffect(()=>{var D;(D=t.current)==null||D.setMeasureMode(et),et&&L(!1)},[et]),ze.useEffect(()=>{var D;(D=t.current)==null||D.setPlaceCabinetMode(S),S&&Ut(!1)},[S]),ze.useEffect(()=>{d!=="cabinets"&&L(!1)},[d]),ze.useEffect(()=>{var D;(D=t.current)==null||D.setShowCeiling(l)},[l]),ze.useEffect(()=>{var D;(D=t.current)==null||D.setQuality(mt);try{localStorage.setItem($_,mt)}catch{}},[mt]),ze.useEffect(()=>{const D=fe=>{if(!(fe.ctrlKey||fe.metaKey)||fe.target.tagName==="INPUT"||fe.target.tagName==="TEXTAREA")return;const je=fe.key.toLowerCase();je==="z"&&!fe.shiftKey?(fe.preventDefault(),z()):(je==="y"||je==="z"&&fe.shiftKey)&&(fe.preventDefault(),P())};return window.addEventListener("keydown",D),()=>window.removeEventListener("keydown",D)},[z,P]);const Ge=ze.useMemo(()=>Ri.filter(D=>D.breakable),[]),Mt=ze.useMemo(()=>Rt.filter(D=>!D.hiddenInNav),[]),lt=Rt.find(D=>D.id===x)||Rt[0],Tt=Ri.find(D=>D.id===v)||Ge[0],W=Object.values($).filter(D=>D&&D!=="full").length,De=(D,fe)=>{var ft,ci;ee(C=>({...C,[D]:fe}));const je=Ri.find(C=>C.id===D);je&&fe!=="full"&&(je.permit==="esasli"?Oe(`${je.label} → ${(ft=Yo.find(C=>C.id===fe))==null?void 0:ft.label}. İZİN GEREKEBİLİR: ${je.permitNote}`,"warning"):Oe(`${je.label} güncellendi → ${(ci=Yo.find(C=>C.id===fe))==null?void 0:ci.label}. ${je.combinedArea||""}`,"success"))},ce=D=>{me(fe=>({...fe,[x]:D}))},_e=D=>{const fe={};Rt.forEach(je=>{!je.hiddenInNav&&je.category!=="bath"&&je.category!=="wc"&&(fe[je.id]=D)}),me(je=>({...je,...fe})),Oe("Tüm yaşam odalarının duvar rengi güncellendi.","success")},Ue=D=>{be(fe=>({...fe,[x]:D}))},Le=D=>{const fe={};Rt.forEach(je=>{!je.hiddenInNav&&(je.category==="living"||je.category==="bedroom")&&(fe[je.id]=D)}),be(je=>({...je,...fe})),Oe("Salon ve 4 odanın zemini güncellendi.","success")},ct=D=>{const fe=B_();D.globalWallColor&&Rt.forEach(ft=>{!ft.hiddenInNav&&ft.category!=="bath"&&ft.category!=="wc"&&(fe[ft.id]=D.globalWallColor)});const je=H_();D.globalFloor&&Rt.forEach(ft=>{!ft.hiddenInNav&&(ft.category==="living"||ft.category==="bedroom")&&(je[ft.id]=D.globalFloor)}),O({wallModes:{...D.wallModes},roomWallColors:fe,roomFloors:je,doorColor:D.doorColor,doorStyle:D.doorStyle,handleColor:D.handleColor,bathTheme:D.bathTheme,wcMode:D.wcMode,kidsStickers:D.kidsStickers,chandeliers:D.chandeliers}),Oe(`Senaryo yüklendi: ${D.name} (geri almak için Ctrl+Z)`,"success")},zt=D=>{var fe;w(D),(fe=t.current)==null||fe.teleportToRoom(D)},on=(D,fe)=>{const je=Ws.find(X=>X.id===D)||Ws[0],ft=Rt.find(X=>X.id===fe)||Rt[0],ci=`cab_${Date.now().toString(36)}`,C={id:ci,type:je.id,label:je.name,x:Math.round((ft.x+ft.w/2)*100)/100,z:Math.round((ft.z+ft.d/2)*100)/100,w:je.w,d:je.d,h:je.h,elevation:je.elevation||0,rot:0,color:je.color,hasMirror:!!je.hasMirror,hasCounter:!!je.hasCounter,isLaundry:!!je.isLaundry};K((X=[])=>[...X,C]),M(ci),Oe(`${je.name} → ${ft.shortName} odasına eklendi.`,"success")},Dt=(D,fe)=>{K((je=[])=>je.map(ft=>ft.id===D?{...ft,...fe}:ft))},kn=D=>{K((fe=[])=>{var ft;const je=fe.filter(ci=>ci.id!==D);return E===D&&M(((ft=je[0])==null?void 0:ft.id)||null),je}),Oe("Dolap silindi (geri almak için Ctrl+Z).","info")},Tn=D=>{const fe=`cab_${Date.now().toString(36)}`,je={...D,id:fe,label:`${D.label} (Kopya)`,x:Math.round((D.x+.3)*100)/100};K((ft=[])=>[...ft,je]),M(fe),Oe(`${D.label} kopyalandı.`,"success")},Ur=()=>{var fe;const D=G_();K(D),M(((fe=D[0])==null?void 0:fe.id)||null),Oe("Dolaplar mevcut evdeki varsayılan konumlarına sıfırlandı.","info")},Qi=()=>{const D=new Date().toISOString().slice(0,16).replace(/[:T]/g,"-");X_(mT(N,{summary:{mergedSpaces:Sf($),permitWarnings:Mf($).map(fe=>fe.label)}}),`yeni_ev_senaryo_${D}.json`),Oe("Senaryo JSON olarak indirildi.","success")},Pi=async D=>{var je;const fe=(je=D.target.files)==null?void 0:je[0];if(D.target.value="",!!fe)try{const ft=await gT(fe);O(tu(ft)),Oe(`Senaryo dosyadan yüklendi: ${fe.name}`,"success")}catch(ft){Oe(`Yüklenemedi: ${ft.message}`,"danger")}},ki=D=>{ve(fe=>pT(fe,D,N)),Oe(`Mevcut tasarım ${D} yuvasına kaydedildi.`,"success")},ur=D=>{pe[D]&&(O(pe[D].design),Oe(`${D} tasarımı yüklendi.`,"info"))},Di=ze.useMemo(()=>pe.A&&pe.B?DT(pe.A.design,pe.B.design):null,[pe]),Li=ze.useMemo(()=>Sf($),[$]),Fr=ze.useMemo(()=>Mf($),[$]),li=D=>({onPointerDown:fe=>{var je;fe.preventDefault(),(je=t.current)==null||je.setVirtualMove(D)},onPointerUp:()=>{var fe;return(fe=t.current)==null?void 0:fe.setVirtualMove({forward:0,right:0,turn:0})},onPointerLeave:()=>{var fe;return(fe=t.current)==null?void 0:fe.setVirtualMove({forward:0,right:0,turn:0})}});return _.jsxs("div",{className:"app-root",children:[_.jsx("div",{ref:s,className:"viewport"}),_.jsxs("header",{className:"top-bar",ref:e,children:[_.jsxs("div",{className:"brand-block",children:[_.jsx("div",{className:"spike-badge",children:"KROKİ ÖLÇÜLÜ 4+1 • STATİK TEYİT YOK"}),_.jsxs("div",{className:"brand-title",children:[_.jsx(ty,{size:16}),_.jsx("span",{children:"Yeni Ev 3B Sanal Gezinti & Tadilat"})]})]}),_.jsxs("div",{className:"top-actions",children:[_.jsxs("div",{className:"segmented",children:[_.jsxs("button",{className:r==="orbit"?"active":"",onClick:()=>a("orbit"),title:"Kuşbakışı 3B Maket",children:[_.jsx(jx,{size:15}),_.jsx("span",{children:"3B Maket"})]}),_.jsxs("button",{className:r==="fps"?"active":"",onClick:()=>a("fps"),title:"1. Şahıs Evin İçinde Yürü (Kısayol: V)",children:[_.jsx(fy,{size:15}),_.jsx("span",{children:"İçinde Yürü"})]})]}),r==="orbit"&&_.jsxs("button",{className:`chip-btn ${l?"active":""}`,onClick:()=>u(D=>!D),children:[l?_.jsx(Qx,{size:14}):_.jsx(Zx,{size:14}),_.jsx("span",{children:"Tavan"})]}),_.jsxs("button",{className:`chip-btn ${ie?"active":""}`,onClick:()=>Gt(D=>!D),title:"Mevcut boş duylar vs modern avizeler",children:[_.jsx(ny,{size:14}),_.jsx("span",{children:ie?"Avizeli":"Boş Duy"})]}),_.jsxs("div",{className:"segmented",children:[_.jsx("button",{onClick:z,disabled:!U,title:"Geri al (Ctrl+Z)",children:_.jsx(S0,{size:15})}),_.jsx("button",{onClick:P,disabled:!k,title:"Yinele (Ctrl+Y)",children:_.jsx(cy,{size:15})})]}),_.jsxs("button",{className:`chip-btn ${et?"active":""}`,onClick:()=>Ut(D=>!D),title:"Mezura: 3B'de iki noktaya dokunarak mesafe ölç",children:[_.jsx(y0,{size:14}),_.jsx("span",{children:"Mezura"})]}),_.jsxs("button",{className:`chip-btn ${Je?"active":""}`,onClick:()=>I(!0),title:"A4 üstten kroki ve yerinde ölçü yazdırma formu",children:[_.jsx(v0,{size:14}),_.jsx("span",{children:"Ölçü Krokisi"})]}),_.jsxs("button",{className:`chip-btn ${mt==="low"?"active":""}`,onClick:()=>St(D=>D==="low"?"high":"low"),title:"Telefon için düşük kalite: gölgeler kapalı, daha az piksel",children:[_.jsx(ey,{size:14}),_.jsx("span",{children:mt==="low"?"Hızlı":"Kaliteli"})]}),_.jsxs("button",{className:"chip-btn",onClick:()=>g(D=>!D),children:[_.jsx(iy,{size:14}),_.jsx("span",{children:f?"Paneli Gizle":"Tadilat Paneli"})]})]})]}),_.jsxs("div",{className:"room-bar",children:[_.jsxs("span",{className:"room-bar-label",children:[_.jsx(Yx,{size:13})," Odalar:"]}),Mt.map(D=>_.jsx("button",{className:`room-pill ${x===D.id?"active":""}`,onClick:()=>zt(D.id),children:D.shortName},D.id))]}),Ie&&_.jsxs("div",{className:`toast toast-${Ie.tone}`,children:[Ie.tone==="danger"&&_.jsx(Uc,{size:16}),_.jsx("span",{children:Ie.text})]}),Je&&_.jsx(bT,{cabinets:Fe,onClose:()=>I(!1)}),et&&_.jsxs("div",{className:"measure-card",children:[_.jsxs("div",{className:"measure-head",children:[_.jsxs("b",{children:[_.jsx(y0,{size:13})," Mezura"]}),_.jsx("span",{className:"small-muted",children:T.pending?"İkinci noktaya dokunun":"Ölçmek için iki noktaya dokunun"})]}),T.list.length>0&&_.jsx("table",{className:"olcu-table",children:_.jsx("tbody",{children:T.list.map((D,fe)=>_.jsxs("tr",{children:[_.jsxs("td",{children:["#",fe+1]}),_.jsx("td",{className:"num",children:_.jsxs("b",{children:[D.total.toFixed(2)," m"]})}),_.jsxs("td",{className:"num small-muted",children:["yatay ",D.horizontal.toFixed(2)," • yükseklik ",D.vertical.toFixed(2)]})]},fe))})}),_.jsxs("div",{className:"action-row",children:[_.jsxs("button",{className:"btn-secondary",disabled:!T.list.length&&!T.pending,onClick:()=>{var D;return(D=t.current)==null?void 0:D.undoMeasurement()},children:[_.jsx(S0,{size:13}),_.jsx("span",{children:"Sonuncuyu sil"})]}),_.jsxs("button",{className:"btn-secondary",disabled:!T.list.length&&!T.pending,onClick:()=>{var D;return(D=t.current)==null?void 0:D.clearMeasurements()},children:[_.jsx(Vc,{size:13}),_.jsx("span",{children:"Temizle"})]})]}),_.jsx("div",{className:"small-muted",children:"Model ölçüleri kroki tabanlıdır; yerinde mezurayla karşılaştırın."})]}),_.jsxs("div",{className:"minimap-card",children:[_.jsxs("div",{className:"minimap-header",children:[_.jsx("span",{children:"2B Kat Planı (Tıkla & Git)"}),_.jsxs("span",{className:"mini-legend",children:[_.jsx("i",{className:"dot-amber"})," Kolon"," (tahmini)","  ",_.jsx("i",{className:"dot-amber-line"})," Kırılabilir"]})]}),_.jsxs("svg",{viewBox:`${Kt.minX-.6} ${Kt.minZ-.6} ${Kt.maxX-Kt.minX+1.2} ${Kt.maxZ-Kt.minZ+1.2}`,className:"minimap-svg",children:[Xa.map(D=>_.jsxs("g",{children:[_.jsx("rect",{x:D.x,y:D.z,width:D.w,height:D.d,fill:"#0f172a",stroke:"#38bdf8",strokeDasharray:"0.2 0.15",strokeWidth:"0.08"}),_.jsx("text",{x:D.x+D.w/2,y:D.z+D.d/2,textAnchor:"middle",dominantBaseline:"middle",fill:"#7dd3fc",fontSize:"0.38",children:"Balkon"})]},D.id)),Rt.map(D=>{const fe=D.parentRoom||D.id;return _.jsxs("g",{onClick:()=>zt(fe),style:{cursor:"pointer"},children:[_.jsx("rect",{x:D.x,y:D.z,width:D.w,height:D.d,fill:x===fe?"#1e3a5f":"#1e293b",stroke:"#475569",strokeWidth:"0.08"}),!D.hiddenInNav&&_.jsx("text",{x:D.x+D.w/2,y:D.z+D.d/2,textAnchor:"middle",dominantBaseline:"middle",fill:"#cbd5e1",fontSize:D.w<1.5?"0.34":"0.46",fontWeight:"600",children:D.shortName})]},D.id)}),Ge.map(D=>{const fe=$[D.id]||"full";return _.jsx("line",{x1:D.x1,y1:D.z1,x2:D.x2,y2:D.z2,stroke:fe==="removed"?"#22c55e":fe==="full"?"#f59e0b":"#38bdf8",strokeWidth:v===D.id?"0.26":"0.16",strokeDasharray:fe==="removed"?"0.25 0.25":fe==="half"?"0.4 0.15":void 0},D.id)}),Fe.map(D=>{const fe=(D.rot||0)%180!==0,je=fe?D.d:D.w,ft=fe?D.w:D.d;return _.jsx("rect",{x:D.x-je/2,y:D.z-ft/2,width:je,height:ft,fill:E===D.id&&d==="cabinets"?"#38bdf8":"#64748b",fillOpacity:"0.65",stroke:"#e2e8f0",strokeWidth:"0.05"},D.id)}),bf.map(D=>_.jsx("rect",{x:D.x-.18,y:D.z-.18,width:"0.36",height:"0.36",fill:"none",stroke:"#fbbf24",strokeWidth:"0.07",strokeDasharray:"0.09 0.06"},D.id)),r==="fps"&&_.jsx("g",{transform:`translate(${we.x}, ${we.z})`,children:_.jsx("circle",{r:"0.32",fill:"#38bdf8",stroke:"#fff",strokeWidth:"0.09"})})]})]}),r==="fps"&&_.jsxs("div",{className:"fps-hud",children:[_.jsxs("div",{className:"fps-hint",children:[_.jsx("b",{children:"Yürüme:"})," W/A/S/D veya Ok tuşları • ",_.jsx("b",{children:"Bakış:"})," Fareyle sürükle • ",_.jsx("b",{children:"Kapı:"})," Tıkla • ",_.jsx("b",{children:"Çıkış:"})," V"]}),_.jsxs("div",{className:"touch-pad",children:[_.jsx("button",{...li({forward:1}),children:"▲"}),_.jsxs("div",{className:"touch-row",children:[_.jsx("button",{...li({turn:-1}),children:"⟲"}),_.jsx("button",{...li({right:-1}),children:"◀"}),_.jsx("button",{...li({forward:-1}),children:"▼"}),_.jsx("button",{...li({right:1}),children:"▶"}),_.jsx("button",{...li({turn:1}),children:"⟳"})]})]})]}),f&&_.jsxs("aside",{className:"sidebar",children:[_.jsxs("div",{className:"scenario-strip",children:[_.jsxs("div",{className:"section-mini-title",children:[_.jsx(dy,{size:13})," Hızlı Hazır Senaryolar"]}),_.jsx("div",{className:"scenario-grid",children:w0.map(D=>_.jsx("button",{className:"scenario-btn",onClick:()=>ct(D),title:D.desc,children:D.name},D.id))})]}),_.jsxs("nav",{className:"tabs",children:[_.jsxs("button",{className:d==="walls"?"active":"",onClick:()=>h("walls"),children:[_.jsx(x0,{size:15}),_.jsx("span",{children:"Duvar"})]}),_.jsxs("button",{className:d==="paint"?"active":"",onClick:()=>h("paint"),children:[_.jsx(ay,{size:15}),_.jsx("span",{children:"Boya"})]}),_.jsxs("button",{className:d==="doors"?"active":"",onClick:()=>h("doors"),children:[_.jsx(qx,{size:15}),_.jsx("span",{children:"Kapı"})]}),_.jsxs("button",{className:d==="bath"?"active":"",onClick:()=>h("bath"),children:[_.jsx(Gx,{size:15}),_.jsx("span",{children:"Banyo"})]}),_.jsxs("button",{className:d==="cabinets"?"active":"",onClick:()=>h("cabinets"),children:[_.jsx(sy,{size:15}),_.jsx("span",{children:"Dolap"})]}),_.jsxs("button",{className:d==="metraj"?"active":"",onClick:()=>h("metraj"),children:[_.jsx(Vx,{size:15}),_.jsx("span",{children:"Metraj"})]}),_.jsxs("button",{className:d==="summary"?"active":"",onClick:()=>h("summary"),children:[_.jsx(Jx,{size:15}),_.jsx("span",{children:"Özet"})]})]}),_.jsxs("div",{className:"tab-body",children:[d==="walls"&&_.jsxs("div",{className:"panel-section",children:[_.jsxs("div",{className:"safety-box",children:[_.jsx(ry,{size:15}),_.jsxs("span",{children:[_.jsx("b",{children:"Statik teyit yok."}),' Onaylı statik proje bulunmadığı için K1–K10 kolon konumları ve "kırılabilir" duvarlar ',_.jsx("b",{children:"tahmindir"}),". Bu ekran yalnızca fikir denemek içindir; gerçek kırımdan önce bir inşaat mühendisi yerinde incelemeli."]})]}),_.jsx("label",{className:"field-label",children:"Kırılabilir Bölme Duvarı Seç (veya 3B'de Tıkla)"}),_.jsx("div",{className:"wall-list",children:Ge.map(D=>{const fe=$[D.id]||"full";return _.jsxs("button",{className:`wall-item ${v===D.id?"selected":""}`,onClick:()=>m(D.id),children:[_.jsxs("div",{children:[_.jsx("div",{className:"wall-item-title",children:D.label}),_.jsxs("div",{className:"wall-item-sub",children:[D.combinedArea,D.permit==="esasli"&&_.jsx("span",{className:"permit-tag",children:"İzin gerekebilir"})]})]}),_.jsx("span",{className:`badge badge-${fe}`,children:fe==="full"?"Tam":fe==="half"?"Bar":fe==="arch"?"Kemer":"Kırık"})]},D.id)})}),Tt&&_.jsxs("div",{className:"wall-action-box",children:[_.jsx("div",{className:"wall-action-title",children:Tt.label}),_.jsxs("div",{className:"small-muted",style:{marginBottom:8},children:["Uzunluk ",Tt.length.toFixed(2)," m • Kaldırılırsa birleşik alan"," ",Ch(Tt).toFixed(1)," m²"]}),Tt.permit==="esasli"&&_.jsxs("div",{className:"warn-box",children:[_.jsx(Uc,{size:14}),_.jsxs("span",{children:[_.jsx("b",{children:"İzin gerekebilir:"})," ",Tt.permitNote," (İmar Kanunu m.21; hukuki danışmanlık değildir.)"]})]}),_.jsx("div",{className:"mode-grid",children:Yo.map(D=>{const fe=($[Tt.id]||"full")===D.id;return _.jsxs("button",{className:`mode-card ${fe?"active":""}`,onClick:()=>De(Tt.id,D.id),children:[_.jsx("div",{className:"mode-card-title",children:D.label}),_.jsx("div",{className:"mode-card-desc",children:D.desc})]},D.id)})})]})]}),d==="paint"&&_.jsxs("div",{className:"panel-section",children:[_.jsxs("div",{className:"selected-room-banner",children:[_.jsxs("div",{children:[_.jsx("div",{className:"small-muted",children:"Seçili Oda (3B'de zemine tıklayabilirsiniz)"}),_.jsxs("div",{className:"room-banner-name",children:[lt.name," (",lt.area," m²)"]})]}),_.jsxs("span",{className:"photo-ref",children:["Foto: ",lt.photos||"—"]})]}),_.jsx("label",{className:"field-label",children:"Duvar Boyası (Seçili Oda)"}),_.jsx("div",{className:"swatch-grid",children:Tf.map(D=>_.jsxs("button",{className:`swatch-btn ${le[x]===D.color?"active":""}`,onClick:()=>ce(D.color),children:[_.jsx("span",{className:"swatch-dot",style:{background:D.color}}),_.jsx("span",{children:D.name})]},D.id))}),_.jsxs("div",{className:"custom-color-row",children:[_.jsx("label",{children:"Özel Renk:"}),_.jsx("input",{type:"color",value:le[x]||"#7f939c",onChange:D=>ce(D.target.value)}),_.jsx("button",{className:"btn-secondary",onClick:()=>_e(le[x]||"#ebe4d8"),children:"Tüm Eve Uygula"})]}),_.jsx("label",{className:"field-label",style:{marginTop:14},children:"Zemin Kaplaması"}),_.jsx("div",{className:"swatch-grid",children:iu.map(D=>_.jsxs("button",{className:`swatch-btn ${de[x]===D.id?"active":""}`,onClick:()=>Ue(D.id),children:[_.jsx("span",{className:"swatch-dot",style:{background:D.color}}),_.jsx("span",{children:D.name})]},D.id))}),_.jsx("button",{className:"btn-secondary full-width",onClick:()=>Le(de[x]||"light_oak"),children:"Bu Parkeyi Salon + 4 Odaya Uygula"}),_.jsxs("div",{className:"toggle-row",children:[_.jsx("span",{children:"Çocuk Odası Harita/Uzay Çıkartmaları"}),_.jsx("input",{type:"checkbox",checked:B,onChange:D=>At(D.target.checked)})]}),_.jsxs("div",{className:"toggle-row",children:[_.jsx("span",{children:"Tavan Aydınlatması (Modern Avizeler)"}),_.jsx("input",{type:"checkbox",checked:ie,onChange:D=>Gt(D.target.checked)})]})]}),d==="doors"&&_.jsxs("div",{className:"panel-section",children:[_.jsxs("p",{className:"tip-text",children:["İpucu: 3B görünümde herhangi bir kapıya tıklayarak ",_.jsx("b",{children:"açıp kapatabilirsiniz"}),"."]}),_.jsx("label",{className:"field-label",children:"Kapı Modeli"}),_.jsx("div",{className:"option-stack",children:ru.map(D=>_.jsx("button",{className:`option-btn ${he===D.id?"active":""}`,onClick:()=>Pe(D.id),children:D.name},D.id))}),_.jsx("label",{className:"field-label",style:{marginTop:14},children:"Kapı Rengi"}),_.jsx("div",{className:"swatch-grid",children:qg.map(D=>_.jsxs("button",{className:`swatch-btn ${oe===D.color?"active":""}`,onClick:()=>Se(D.color),children:[_.jsx("span",{className:"swatch-dot",style:{background:D.color}}),_.jsx("span",{children:D.name})]},D.id))}),_.jsx("label",{className:"field-label",style:{marginTop:14},children:"Kapı Kolu Rengi"}),_.jsx("div",{className:"swatch-grid",children:Zg.map(D=>_.jsxs("button",{className:`swatch-btn ${j===D.color?"active":""}`,onClick:()=>He(D.color),children:[_.jsx("span",{className:"swatch-dot",style:{background:D.color}}),_.jsx("span",{children:D.name})]},D.id))})]}),d==="bath"&&_.jsxs("div",{className:"panel-section",children:[_.jsxs("div",{className:"quick-jump-row",children:[_.jsx("button",{className:"btn-secondary",onClick:()=>zt("banyo1"),children:"Banyo 1'e Git"}),_.jsx("button",{className:"btn-secondary",onClick:()=>zt("banyo2"),children:"Ana Banyo'ya Git"}),_.jsx("button",{className:"btn-secondary",onClick:()=>zt("wc"),children:"WC'ye Git"})]}),_.jsx("label",{className:"field-label",children:"Banyo 1 & Ana Banyo Tasarım Konsepti"}),_.jsx("div",{className:"option-stack",children:Qo.map(D=>_.jsxs("button",{className:`option-card ${ue===D.id?"active":""}`,onClick:()=>it(D.id),children:[_.jsxs("div",{className:"option-card-head",children:[_.jsx("span",{className:"swatch-dot",style:{background:D.wallTile}}),_.jsx("span",{className:"swatch-dot",style:{background:D.vanityColor}}),_.jsx("b",{children:D.name})]}),_.jsx("div",{className:"option-card-desc",children:D.desc})]},D.id))}),_.jsx("label",{className:"field-label",style:{marginTop:14},children:"Alaturka WC Yeniden Tasarımı"}),_.jsx("div",{className:"option-stack",children:Af.map(D=>_.jsxs("button",{className:`option-card ${ae===D.id?"active":""}`,onClick:()=>Ht(D.id),children:[_.jsx("div",{className:"option-card-head",children:_.jsx("b",{children:D.name})}),_.jsx("div",{className:"option-card-desc",children:D.desc})]},D.id))}),_.jsxs("button",{className:"btn-accent full-width",style:{marginTop:12},onClick:()=>De("w_banyo2_wc",$.w_banyo2_wc==="removed"?"full":"removed"),children:[_.jsx(x0,{size:14}),_.jsx("span",{children:$.w_banyo2_wc==="removed"?"Ana Banyo ↔ WC Duvarını Geri Koy":`Ana Banyo + WC Duvarını Kırıp Birleştir (${Ch(Ri.find(D=>D.id==="w_banyo2_wc")).toFixed(1)} m²)`})]})]}),d==="cabinets"&&_.jsx(AT,{cabinets:Fe,selectedCabinetId:E,setSelectedCabinetId:M,selectedRoomId:x,placeCabinetOn:S,setPlaceCabinetOn:L,onAddCabinet:on,onUpdateCabinet:Dt,onDeleteCabinet:kn,onDuplicateCabinet:Tn,onResetCabinets:Ur}),d==="metraj"&&_.jsx(uT,{design:N,prices:A,setPrice:H,resetPrices:te}),d==="summary"&&_.jsxs("div",{className:"panel-section",children:[_.jsxs("div",{className:"summary-grid",children:[_.jsxs("div",{className:"stat-card",children:[_.jsxs("span",{className:"stat-val",children:[$g," m²"]}),_.jsxs("span",{className:"stat-lbl",children:["Net iç alan (+",gy," m² balkon) • tapu: 165 m²"]})]}),_.jsxs("div",{className:"stat-card",children:[_.jsx("span",{className:"stat-val",children:W}),_.jsx("span",{className:"stat-lbl",children:"Değiştirilen duvar"})]})]}),(Li.length>0||Fr.length>0)&&_.jsxs("div",{className:"info-box",children:[Li.map(D=>_.jsxs("div",{children:[_.jsx("b",{children:"Birleşen alan:"})," ",D.names.join(" + ")," = ",D.area," m²"]},D.names.join())),Fr.length>0&&_.jsxs("div",{className:"warn-box",style:{marginTop:8},children:[_.jsx(Uc,{size:14}),_.jsxs("span",{children:[_.jsx("b",{children:"İzin gerekebilir:"})," ",Fr.map(D=>D.label).join(", ")]})]})]}),_.jsx("label",{className:"field-label",children:"Senaryo kaydet / yükle"}),_.jsx("div",{className:"small-muted",style:{marginBottom:8},children:"Her değişiklik bu cihazdaki tarayıcıya otomatik kaydedilir. Başka cihaza taşımak için JSON dosyası kullanın."}),_.jsxs("div",{className:"action-row",children:[_.jsxs("button",{className:"btn-accent",onClick:Qi,children:[_.jsx(Ef,{size:14}),_.jsx("span",{children:"JSON İndir"})]}),_.jsxs("button",{className:"btn-secondary",onClick:()=>{var D;return(D=ke.current)==null?void 0:D.click()},children:[_.jsx(hy,{size:14}),_.jsx("span",{children:"JSON Yükle"})]}),_.jsx("input",{ref:ke,type:"file",accept:"application/json,.json",style:{display:"none"},onChange:Pi}),_.jsxs("button",{className:"btn-secondary",onClick:()=>ct(w0[0]),children:[_.jsx(Vc,{size:14}),_.jsx("span",{children:"Mevcut Eve Sıfırla"})]})]}),_.jsx("label",{className:"field-label",style:{marginTop:14},children:"A / B karşılaştırma"}),_.jsx("div",{className:"ab-grid",children:["A","B"].map(D=>_.jsxs("div",{className:"ab-slot",children:[_.jsxs("div",{className:"ab-slot-head",children:[_.jsx("b",{children:D}),_.jsx("span",{className:"small-muted",children:pe[D]?new Date(pe[D].savedAt).toLocaleString("tr-TR"):"boş"})]}),_.jsxs("div",{className:"ab-slot-actions",children:[_.jsxs("button",{className:"btn-secondary",onClick:()=>ki(D),children:["Şu anki → ",D]}),_.jsxs("button",{className:"btn-secondary",disabled:!pe[D],onClick:()=>ur(D),children:[D,"'yi göster"]})]})]},D))}),_.jsx("button",{className:"btn-secondary full-width",disabled:!Di,onClick:()=>Ke(D=>!D),children:ge?"Karşılaştırmayı gizle":"A ile B farklarını göster"}),ge&&Di&&_.jsxs("table",{className:"compare-table",children:[_.jsx("thead",{children:_.jsxs("tr",{children:[_.jsx("th",{}),_.jsx("th",{children:"A"}),_.jsx("th",{children:"B"})]})}),_.jsx("tbody",{children:Di.filter(D=>D.differs||D.group==="Sonuç").map(D=>_.jsxs("tr",{className:D.differs?"differs":"",children:[_.jsxs("td",{children:[_.jsx("span",{className:"small-muted",children:D.group}),_.jsx("br",{}),D.label]}),_.jsxs("td",{children:[D.swatchA&&_.jsx("span",{className:"swatch-dot",style:{background:D.swatchA}})," ",D.a]}),_.jsxs("td",{children:[D.swatchB&&_.jsx("span",{className:"swatch-dot",style:{background:D.swatchB}})," ",D.b]})]},D.group+D.label))})]}),_.jsx("label",{className:"field-label",style:{marginTop:14},children:"Kroki ↔ model ölçü durumu"}),_.jsx("div",{className:"action-row",children:_.jsxs("button",{className:"btn-accent",onClick:()=>I(!0),children:[_.jsx(v0,{size:14}),_.jsx("span",{children:"Yerinde Ölçü Formu (yazdır)"})]})}),_.jsx("table",{className:"olcu-table",children:_.jsx("tbody",{children:Rh.map(D=>_.jsxs("tr",{title:D.note||"",children:[_.jsx("td",{children:_.jsx("span",{className:`status-pill status-${D.status}`,children:D.status==="uyumlu"?"uyumlu":D.status==="celiskili"?"fark":"tahmin"})}),_.jsxs("td",{children:[D.label,D.note&&_.jsx("div",{className:"small-muted",children:D.note})]}),_.jsxs("td",{className:"num",children:[_.jsx("span",{className:"small-muted",children:"kroki"})," ",String(D.kroki),_.jsx("br",{}),_.jsx("span",{className:"small-muted",children:"model"})," ",String(D.model)]})]},D.id))})})]})]})]})]})}Ox.createRoot(document.getElementById("root")).render(_.jsx(kx.StrictMode,{children:_.jsx(NT,{})}));"serviceWorker"in navigator&&(location.protocol==="https:"||location.hostname==="localhost"||location.hostname==="127.0.0.1")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(s=>console.warn("Servis çalışanı kaydedilemedi:",s))});
