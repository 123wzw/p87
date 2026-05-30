var Y_=Object.defineProperty;var q_=(n,t,e)=>t in n?Y_(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e;var zo=(n,t,e)=>q_(n,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const o of r.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&i(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=e(s);fetch(s.href,r)}})();/**
* @vue/shared v3.5.35
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function Iu(n){const t=Object.create(null);for(const e of n.split(","))t[e]=1;return e=>e in t}const ue={},ur=[],Yn=()=>{},wp=()=>!1,il=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&(n.charCodeAt(2)>122||n.charCodeAt(2)<97),sl=n=>n.startsWith("onUpdate:"),Ye=Object.assign,Uu=(n,t)=>{const e=n.indexOf(t);e>-1&&n.splice(e,1)},K_=Object.prototype.hasOwnProperty,ne=(n,t)=>K_.call(n,t),kt=Array.isArray,hr=n=>Eo(n)==="[object Map]",rl=n=>Eo(n)==="[object Set]",Fh=n=>Eo(n)==="[object Date]",Xt=n=>typeof n=="function",xe=n=>typeof n=="string",bn=n=>typeof n=="symbol",oe=n=>n!==null&&typeof n=="object",Tp=n=>(oe(n)||Xt(n))&&Xt(n.then)&&Xt(n.catch),Ap=Object.prototype.toString,Eo=n=>Ap.call(n),Z_=n=>Eo(n).slice(8,-1),Cp=n=>Eo(n)==="[object Object]",ol=n=>xe(n)&&n!=="NaN"&&n[0]!=="-"&&""+parseInt(n,10)===n,qr=Iu(",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"),al=n=>{const t=Object.create(null);return e=>t[e]||(t[e]=n(e))},J_=/-\w/g,Pn=al(n=>n.replace(J_,t=>t.slice(1).toUpperCase())),Q_=/\B([A-Z])/g,Us=al(n=>n.replace(Q_,"-$1").toLowerCase()),Rp=al(n=>n.charAt(0).toUpperCase()+n.slice(1)),Wl=al(n=>n?`on${Rp(n)}`:""),$n=(n,t)=>!Object.is(n,t),Sa=(n,...t)=>{for(let e=0;e<n.length;e++)n[e](...t)},Lp=(n,t,e,i=!1)=>{Object.defineProperty(n,t,{configurable:!0,enumerable:!1,writable:i,value:e})},ll=n=>{const t=parseFloat(n);return isNaN(t)?n:t};let kh;const cl=()=>kh||(kh=typeof globalThis<"u"?globalThis:typeof self<"u"?self:typeof window<"u"?window:typeof global<"u"?global:{});function Nu(n){if(kt(n)){const t={};for(let e=0;e<n.length;e++){const i=n[e],s=xe(i)?i0(i):Nu(i);if(s)for(const r in s)t[r]=s[r]}return t}else if(xe(n)||oe(n))return n}const t0=/;(?![^(]*\))/g,e0=/:([^]+)/,n0=/\/\*[^]*?\*\//g;function i0(n){const t={};return n.replace(n0,"").split(t0).forEach(e=>{if(e){const i=e.split(e0);i.length>1&&(t[i[0].trim()]=i[1].trim())}}),t}function vs(n){let t="";if(xe(n))t=n;else if(kt(n))for(let e=0;e<n.length;e++){const i=vs(n[e]);i&&(t+=i+" ")}else if(oe(n))for(const e in n)n[e]&&(t+=e+" ");return t.trim()}const s0="itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",r0=Iu(s0);function Pp(n){return!!n||n===""}function o0(n,t){if(n.length!==t.length)return!1;let e=!0;for(let i=0;e&&i<n.length;i++)e=bo(n[i],t[i]);return e}function bo(n,t){if(n===t)return!0;let e=Fh(n),i=Fh(t);if(e||i)return e&&i?n.getTime()===t.getTime():!1;if(e=bn(n),i=bn(t),e||i)return n===t;if(e=kt(n),i=kt(t),e||i)return e&&i?o0(n,t):!1;if(e=oe(n),i=oe(t),e||i){if(!e||!i)return!1;const s=Object.keys(n).length,r=Object.keys(t).length;if(s!==r)return!1;for(const o in n){const a=n.hasOwnProperty(o),l=t.hasOwnProperty(o);if(a&&!l||!a&&l||!bo(n[o],t[o]))return!1}}return String(n)===String(t)}function a0(n,t){return n.findIndex(e=>bo(e,t))}const Dp=n=>!!(n&&n.__v_isRef===!0),ce=n=>xe(n)?n:n==null?"":kt(n)||oe(n)&&(n.toString===Ap||!Xt(n.toString))?Dp(n)?ce(n.value):JSON.stringify(n,Ip,2):String(n),Ip=(n,t)=>Dp(t)?Ip(n,t.value):hr(t)?{[`Map(${t.size})`]:[...t.entries()].reduce((e,[i,s],r)=>(e[Xl(i,r)+" =>"]=s,e),{})}:rl(t)?{[`Set(${t.size})`]:[...t.values()].map(e=>Xl(e))}:bn(t)?Xl(t):oe(t)&&!kt(t)&&!Cp(t)?String(t):t,Xl=(n,t="")=>{var e;return bn(n)?`Symbol(${(e=n.description)!=null?e:t})`:n};/**
* @vue/reactivity v3.5.35
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let Te;class Up{constructor(t=!1){this.detached=t,this._active=!0,this._on=0,this.effects=[],this.cleanups=[],this._isPaused=!1,this._warnOnRun=!0,this.__v_skip=!0,!t&&Te&&(Te.active?(this.parent=Te,this.index=(Te.scopes||(Te.scopes=[])).push(this)-1):(this._active=!1,this._warnOnRun=!1))}get active(){return this._active}pause(){if(this._active){this._isPaused=!0;let t,e;if(this.scopes)for(t=0,e=this.scopes.length;t<e;t++)this.scopes[t].pause();for(t=0,e=this.effects.length;t<e;t++)this.effects[t].pause()}}resume(){if(this._active&&this._isPaused){this._isPaused=!1;let t,e;if(this.scopes)for(t=0,e=this.scopes.length;t<e;t++)this.scopes[t].resume();for(t=0,e=this.effects.length;t<e;t++)this.effects[t].resume()}}run(t){if(this._active){const e=Te;try{return Te=this,t()}finally{Te=e}}}on(){++this._on===1&&(this.prevScope=Te,Te=this)}off(){if(this._on>0&&--this._on===0){if(Te===this)Te=this.prevScope;else{let t=Te;for(;t;){if(t.prevScope===this){t.prevScope=this.prevScope;break}t=t.prevScope}}this.prevScope=void 0}}stop(t){if(this._active){this._active=!1;let e,i;for(e=0,i=this.effects.length;e<i;e++)this.effects[e].stop();for(this.effects.length=0,e=0,i=this.cleanups.length;e<i;e++)this.cleanups[e]();if(this.cleanups.length=0,this.scopes){for(e=0,i=this.scopes.length;e<i;e++)this.scopes[e].stop(!0);this.scopes.length=0}if(!this.detached&&this.parent&&!t){const s=this.parent.scopes.pop();s&&s!==this&&(this.parent.scopes[this.index]=s,s.index=this.index)}this.parent=void 0}}}function Np(n){return new Up(n)}function Op(){return Te}function l0(n,t=!1){Te&&Te.cleanups.push(n)}let he;const $l=new WeakSet;class Fp{constructor(t){this.fn=t,this.deps=void 0,this.depsTail=void 0,this.flags=5,this.next=void 0,this.cleanup=void 0,this.scheduler=void 0,Te&&(Te.active?Te.effects.push(this):this.flags&=-2)}pause(){this.flags|=64}resume(){this.flags&64&&(this.flags&=-65,$l.has(this)&&($l.delete(this),this.trigger()))}notify(){this.flags&2&&!(this.flags&32)||this.flags&8||Bp(this)}run(){if(!(this.flags&1))return this.fn();this.flags|=2,Bh(this),zp(this);const t=he,e=Dn;he=this,Dn=!0;try{return this.fn()}finally{Hp(this),he=t,Dn=e,this.flags&=-3}}stop(){if(this.flags&1){for(let t=this.deps;t;t=t.nextDep)ku(t);this.deps=this.depsTail=void 0,Bh(this),this.onStop&&this.onStop(),this.flags&=-2}}trigger(){this.flags&64?$l.add(this):this.scheduler?this.scheduler():this.runIfDirty()}runIfDirty(){Jc(this)&&this.run()}get dirty(){return Jc(this)}}let kp=0,Kr,Zr;function Bp(n,t=!1){if(n.flags|=8,t){n.next=Zr,Zr=n;return}n.next=Kr,Kr=n}function Ou(){kp++}function Fu(){if(--kp>0)return;if(Zr){let t=Zr;for(Zr=void 0;t;){const e=t.next;t.next=void 0,t.flags&=-9,t=e}}let n;for(;Kr;){let t=Kr;for(Kr=void 0;t;){const e=t.next;if(t.next=void 0,t.flags&=-9,t.flags&1)try{t.trigger()}catch(i){n||(n=i)}t=e}}if(n)throw n}function zp(n){for(let t=n.deps;t;t=t.nextDep)t.version=-1,t.prevActiveLink=t.dep.activeLink,t.dep.activeLink=t}function Hp(n){let t,e=n.depsTail,i=e;for(;i;){const s=i.prevDep;i.version===-1?(i===e&&(e=s),ku(i),c0(i)):t=i,i.dep.activeLink=i.prevActiveLink,i.prevActiveLink=void 0,i=s}n.deps=t,n.depsTail=e}function Jc(n){for(let t=n.deps;t;t=t.nextDep)if(t.dep.version!==t.version||t.dep.computed&&(Vp(t.dep.computed)||t.dep.version!==t.version))return!0;return!!n._dirty}function Vp(n){if(n.flags&4&&!(n.flags&16)||(n.flags&=-17,n.globalVersion===ao)||(n.globalVersion=ao,!n.isSSR&&n.flags&128&&(!n.deps&&!n._dirty||!Jc(n))))return;n.flags|=2;const t=n.dep,e=he,i=Dn;he=n,Dn=!0;try{zp(n);const s=n.fn(n._value);(t.version===0||$n(s,n._value))&&(n.flags|=128,n._value=s,t.version++)}catch(s){throw t.version++,s}finally{he=e,Dn=i,Hp(n),n.flags&=-3}}function ku(n,t=!1){const{dep:e,prevSub:i,nextSub:s}=n;if(i&&(i.nextSub=s,n.prevSub=void 0),s&&(s.prevSub=i,n.nextSub=void 0),e.subs===n&&(e.subs=i,!i&&e.computed)){e.computed.flags&=-5;for(let r=e.computed.deps;r;r=r.nextDep)ku(r,!0)}!t&&!--e.sc&&e.map&&e.map.delete(e.key)}function c0(n){const{prevDep:t,nextDep:e}=n;t&&(t.nextDep=e,n.prevDep=void 0),e&&(e.prevDep=t,n.nextDep=void 0)}let Dn=!0;const Gp=[];function Mi(){Gp.push(Dn),Dn=!1}function Ei(){const n=Gp.pop();Dn=n===void 0?!0:n}function Bh(n){const{cleanup:t}=n;if(n.cleanup=void 0,t){const e=he;he=void 0;try{t()}finally{he=e}}}let ao=0;class u0{constructor(t,e){this.sub=t,this.dep=e,this.version=e.version,this.nextDep=this.prevDep=this.nextSub=this.prevSub=this.prevActiveLink=void 0}}class Bu{constructor(t){this.computed=t,this.version=0,this.activeLink=void 0,this.subs=void 0,this.map=void 0,this.key=void 0,this.sc=0,this.__v_skip=!0}track(t){if(!he||!Dn||he===this.computed)return;let e=this.activeLink;if(e===void 0||e.sub!==he)e=this.activeLink=new u0(he,this),he.deps?(e.prevDep=he.depsTail,he.depsTail.nextDep=e,he.depsTail=e):he.deps=he.depsTail=e,Wp(e);else if(e.version===-1&&(e.version=this.version,e.nextDep)){const i=e.nextDep;i.prevDep=e.prevDep,e.prevDep&&(e.prevDep.nextDep=i),e.prevDep=he.depsTail,e.nextDep=void 0,he.depsTail.nextDep=e,he.depsTail=e,he.deps===e&&(he.deps=i)}return e}trigger(t){this.version++,ao++,this.notify(t)}notify(t){Ou();try{for(let e=this.subs;e;e=e.prevSub)e.sub.notify()&&e.sub.dep.notify()}finally{Fu()}}}function Wp(n){if(n.dep.sc++,n.sub.flags&4){const t=n.dep.computed;if(t&&!n.dep.subs){t.flags|=20;for(let i=t.deps;i;i=i.nextDep)Wp(i)}const e=n.dep.subs;e!==n&&(n.prevSub=e,e&&(e.nextSub=n)),n.dep.subs=n}}const Aa=new WeakMap,ys=Symbol(""),Qc=Symbol(""),lo=Symbol("");function $e(n,t,e){if(Dn&&he){let i=Aa.get(n);i||Aa.set(n,i=new Map);let s=i.get(e);s||(i.set(e,s=new Bu),s.map=i,s.key=e),s.track()}}function pi(n,t,e,i,s,r){const o=Aa.get(n);if(!o){ao++;return}const a=l=>{l&&l.trigger()};if(Ou(),t==="clear")o.forEach(a);else{const l=kt(n),c=l&&ol(e);if(l&&e==="length"){const u=Number(i);o.forEach((h,f)=>{(f==="length"||f===lo||!bn(f)&&f>=u)&&a(h)})}else switch((e!==void 0||o.has(void 0))&&a(o.get(e)),c&&a(o.get(lo)),t){case"add":l?c&&a(o.get("length")):(a(o.get(ys)),hr(n)&&a(o.get(Qc)));break;case"delete":l||(a(o.get(ys)),hr(n)&&a(o.get(Qc)));break;case"set":hr(n)&&a(o.get(ys));break}}Fu()}function h0(n,t){const e=Aa.get(n);return e&&e.get(t)}function ks(n){const t=Qt(n);return t===n?t:($e(t,"iterate",lo),pn(n)?t:t.map(Nn))}function ul(n){return $e(n=Qt(n),"iterate",lo),n}function Vn(n,t){return bi(n)?yr(xi(n)?Nn(t):t):Nn(t)}const f0={__proto__:null,[Symbol.iterator](){return jl(this,Symbol.iterator,n=>Vn(this,n))},concat(...n){return ks(this).concat(...n.map(t=>kt(t)?ks(t):t))},entries(){return jl(this,"entries",n=>(n[1]=Vn(this,n[1]),n))},every(n,t){return ii(this,"every",n,t,void 0,arguments)},filter(n,t){return ii(this,"filter",n,t,e=>e.map(i=>Vn(this,i)),arguments)},find(n,t){return ii(this,"find",n,t,e=>Vn(this,e),arguments)},findIndex(n,t){return ii(this,"findIndex",n,t,void 0,arguments)},findLast(n,t){return ii(this,"findLast",n,t,e=>Vn(this,e),arguments)},findLastIndex(n,t){return ii(this,"findLastIndex",n,t,void 0,arguments)},forEach(n,t){return ii(this,"forEach",n,t,void 0,arguments)},includes(...n){return Yl(this,"includes",n)},indexOf(...n){return Yl(this,"indexOf",n)},join(n){return ks(this).join(n)},lastIndexOf(...n){return Yl(this,"lastIndexOf",n)},map(n,t){return ii(this,"map",n,t,void 0,arguments)},pop(){return Br(this,"pop")},push(...n){return Br(this,"push",n)},reduce(n,...t){return zh(this,"reduce",n,t)},reduceRight(n,...t){return zh(this,"reduceRight",n,t)},shift(){return Br(this,"shift")},some(n,t){return ii(this,"some",n,t,void 0,arguments)},splice(...n){return Br(this,"splice",n)},toReversed(){return ks(this).toReversed()},toSorted(n){return ks(this).toSorted(n)},toSpliced(...n){return ks(this).toSpliced(...n)},unshift(...n){return Br(this,"unshift",n)},values(){return jl(this,"values",n=>Vn(this,n))}};function jl(n,t,e){const i=ul(n),s=i[t]();return i!==n&&!pn(n)&&(s._next=s.next,s.next=()=>{const r=s._next();return r.done||(r.value=e(r.value)),r}),s}const d0=Array.prototype;function ii(n,t,e,i,s,r){const o=ul(n),a=o!==n&&!pn(n),l=o[t];if(l!==d0[t]){const h=l.apply(n,r);return a?Nn(h):h}let c=e;o!==n&&(a?c=function(h,f){return e.call(this,Vn(n,h),f,n)}:e.length>2&&(c=function(h,f){return e.call(this,h,f,n)}));const u=l.call(o,c,i);return a&&s?s(u):u}function zh(n,t,e,i){const s=ul(n),r=s!==n&&!pn(n);let o=e,a=!1;s!==n&&(r?(a=i.length===0,o=function(c,u,h){return a&&(a=!1,c=Vn(n,c)),e.call(this,c,Vn(n,u),h,n)}):e.length>3&&(o=function(c,u,h){return e.call(this,c,u,h,n)}));const l=s[t](o,...i);return a?Vn(n,l):l}function Yl(n,t,e){const i=Qt(n);$e(i,"iterate",lo);const s=i[t](...e);return(s===-1||s===!1)&&fl(e[0])?(e[0]=Qt(e[0]),i[t](...e)):s}function Br(n,t,e=[]){Mi(),Ou();const i=Qt(n)[t].apply(n,e);return Fu(),Ei(),i}const p0=Iu("__proto__,__v_isRef,__isVue"),Xp=new Set(Object.getOwnPropertyNames(Symbol).filter(n=>n!=="arguments"&&n!=="caller").map(n=>Symbol[n]).filter(bn));function m0(n){bn(n)||(n=String(n));const t=Qt(this);return $e(t,"has",n),t.hasOwnProperty(n)}class $p{constructor(t=!1,e=!1){this._isReadonly=t,this._isShallow=e}get(t,e,i){if(e==="__v_skip")return t.__v_skip;const s=this._isReadonly,r=this._isShallow;if(e==="__v_isReactive")return!s;if(e==="__v_isReadonly")return s;if(e==="__v_isShallow")return r;if(e==="__v_raw")return i===(s?r?w0:Kp:r?qp:Yp).get(t)||Object.getPrototypeOf(t)===Object.getPrototypeOf(i)?t:void 0;const o=kt(t);if(!s){let l;if(o&&(l=f0[e]))return l;if(e==="hasOwnProperty")return m0}const a=Reflect.get(t,e,Se(t)?t:i);if((bn(e)?Xp.has(e):p0(e))||(s||$e(t,"get",e),r))return a;if(Se(a)){const l=o&&ol(e)?a:a.value;return s&&oe(l)?eu(l):l}return oe(a)?s?eu(a):hl(a):a}}class jp extends $p{constructor(t=!1){super(!1,t)}set(t,e,i,s){let r=t[e];const o=kt(t)&&ol(e);if(!this._isShallow){const c=bi(r);if(!pn(i)&&!bi(i)&&(r=Qt(r),i=Qt(i)),!o&&Se(r)&&!Se(i))return c||(r.value=i),!0}const a=o?Number(e)<t.length:ne(t,e),l=Reflect.set(t,e,i,Se(t)?t:s);return t===Qt(s)&&(a?$n(i,r)&&pi(t,"set",e,i):pi(t,"add",e,i)),l}deleteProperty(t,e){const i=ne(t,e);t[e];const s=Reflect.deleteProperty(t,e);return s&&i&&pi(t,"delete",e,void 0),s}has(t,e){const i=Reflect.has(t,e);return(!bn(e)||!Xp.has(e))&&$e(t,"has",e),i}ownKeys(t){return $e(t,"iterate",kt(t)?"length":ys),Reflect.ownKeys(t)}}class g0 extends $p{constructor(t=!1){super(!0,t)}set(t,e){return!0}deleteProperty(t,e){return!0}}const _0=new jp,v0=new g0,x0=new jp(!0);const tu=n=>n,Ho=n=>Reflect.getPrototypeOf(n);function S0(n,t,e){return function(...i){const s=this.__v_raw,r=Qt(s),o=hr(r),a=n==="entries"||n===Symbol.iterator&&o,l=n==="keys"&&o,c=s[n](...i),u=e?tu:t?yr:Nn;return!t&&$e(r,"iterate",l?Qc:ys),Ye(Object.create(c),{next(){const{value:h,done:f}=c.next();return f?{value:h,done:f}:{value:a?[u(h[0]),u(h[1])]:u(h),done:f}}})}}function Vo(n){return function(...t){return n==="delete"?!1:n==="clear"?void 0:this}}function y0(n,t){const e={get(s){const r=this.__v_raw,o=Qt(r),a=Qt(s);n||($n(s,a)&&$e(o,"get",s),$e(o,"get",a));const{has:l}=Ho(o),c=t?tu:n?yr:Nn;if(l.call(o,s))return c(r.get(s));if(l.call(o,a))return c(r.get(a));r!==o&&r.get(s)},get size(){const s=this.__v_raw;return!n&&$e(Qt(s),"iterate",ys),s.size},has(s){const r=this.__v_raw,o=Qt(r),a=Qt(s);return n||($n(s,a)&&$e(o,"has",s),$e(o,"has",a)),s===a?r.has(s):r.has(s)||r.has(a)},forEach(s,r){const o=this,a=o.__v_raw,l=Qt(a),c=t?tu:n?yr:Nn;return!n&&$e(l,"iterate",ys),a.forEach((u,h)=>s.call(r,c(u),c(h),o))}};return Ye(e,n?{add:Vo("add"),set:Vo("set"),delete:Vo("delete"),clear:Vo("clear")}:{add(s){const r=Qt(this),o=Ho(r),a=Qt(s),l=!t&&!pn(s)&&!bi(s)?a:s;return o.has.call(r,l)||$n(s,l)&&o.has.call(r,s)||$n(a,l)&&o.has.call(r,a)||(r.add(l),pi(r,"add",l,l)),this},set(s,r){!t&&!pn(r)&&!bi(r)&&(r=Qt(r));const o=Qt(this),{has:a,get:l}=Ho(o);let c=a.call(o,s);c||(s=Qt(s),c=a.call(o,s));const u=l.call(o,s);return o.set(s,r),c?$n(r,u)&&pi(o,"set",s,r):pi(o,"add",s,r),this},delete(s){const r=Qt(this),{has:o,get:a}=Ho(r);let l=o.call(r,s);l||(s=Qt(s),l=o.call(r,s)),a&&a.call(r,s);const c=r.delete(s);return l&&pi(r,"delete",s,void 0),c},clear(){const s=Qt(this),r=s.size!==0,o=s.clear();return r&&pi(s,"clear",void 0,void 0),o}}),["keys","values","entries",Symbol.iterator].forEach(s=>{e[s]=S0(s,n,t)}),e}function zu(n,t){const e=y0(n,t);return(i,s,r)=>s==="__v_isReactive"?!n:s==="__v_isReadonly"?n:s==="__v_raw"?i:Reflect.get(ne(e,s)&&s in i?e:i,s,r)}const M0={get:zu(!1,!1)},E0={get:zu(!1,!0)},b0={get:zu(!0,!1)};const Yp=new WeakMap,qp=new WeakMap,Kp=new WeakMap,w0=new WeakMap;function T0(n){switch(n){case"Object":case"Array":return 1;case"Map":case"Set":case"WeakMap":case"WeakSet":return 2;default:return 0}}function hl(n){return bi(n)?n:Hu(n,!1,_0,M0,Yp)}function A0(n){return Hu(n,!1,x0,E0,qp)}function eu(n){return Hu(n,!0,v0,b0,Kp)}function Hu(n,t,e,i,s){if(!oe(n)||n.__v_raw&&!(t&&n.__v_isReactive)||n.__v_skip||!Object.isExtensible(n))return n;const r=s.get(n);if(r)return r;const o=T0(Z_(n));if(o===0)return n;const a=new Proxy(n,o===2?i:e);return s.set(n,a),a}function xi(n){return bi(n)?xi(n.__v_raw):!!(n&&n.__v_isReactive)}function bi(n){return!!(n&&n.__v_isReadonly)}function pn(n){return!!(n&&n.__v_isShallow)}function fl(n){return n?!!n.__v_raw:!1}function Qt(n){const t=n&&n.__v_raw;return t?Qt(t):n}function Vu(n){return!ne(n,"__v_skip")&&Object.isExtensible(n)&&Lp(n,"__v_skip",!0),n}const Nn=n=>oe(n)?hl(n):n,yr=n=>oe(n)?eu(n):n;function Se(n){return n?n.__v_isRef===!0:!1}function te(n){return C0(n,!1)}function C0(n,t){return Se(n)?n:new R0(n,t)}class R0{constructor(t,e){this.dep=new Bu,this.__v_isRef=!0,this.__v_isShallow=!1,this._rawValue=e?t:Qt(t),this._value=e?t:Nn(t),this.__v_isShallow=e}get value(){return this.dep.track(),this._value}set value(t){const e=this._rawValue,i=this.__v_isShallow||pn(t)||bi(t);t=i?t:Qt(t),$n(t,e)&&(this._rawValue=t,this._value=i?t:Nn(t),this.dep.trigger())}}function le(n){return Se(n)?n.value:n}const L0={get:(n,t,e)=>t==="__v_raw"?n:le(Reflect.get(n,t,e)),set:(n,t,e,i)=>{const s=n[t];return Se(s)&&!Se(e)?(s.value=e,!0):Reflect.set(n,t,e,i)}};function Zp(n){return xi(n)?n:new Proxy(n,L0)}function P0(n){const t=kt(n)?new Array(n.length):{};for(const e in n)t[e]=I0(n,e);return t}class D0{constructor(t,e,i){this._object=t,this._defaultValue=i,this.__v_isRef=!0,this._value=void 0,this._key=bn(e)?e:String(e),this._raw=Qt(t);let s=!0,r=t;if(!kt(t)||bn(this._key)||!ol(this._key))do s=!fl(r)||pn(r);while(s&&(r=r.__v_raw));this._shallow=s}get value(){let t=this._object[this._key];return this._shallow&&(t=le(t)),this._value=t===void 0?this._defaultValue:t}set value(t){if(this._shallow&&Se(this._raw[this._key])){const e=this._object[this._key];if(Se(e)){e.value=t;return}}this._object[this._key]=t}get dep(){return h0(this._raw,this._key)}}function I0(n,t,e){return new D0(n,t,e)}class U0{constructor(t,e,i){this.fn=t,this.setter=e,this._value=void 0,this.dep=new Bu(this),this.__v_isRef=!0,this.deps=void 0,this.depsTail=void 0,this.flags=16,this.globalVersion=ao-1,this.next=void 0,this.effect=this,this.__v_isReadonly=!e,this.isSSR=i}notify(){if(this.flags|=16,!(this.flags&8)&&he!==this)return Bp(this,!0),!0}get value(){const t=this.dep.track();return Vp(this),t&&(t.version=this.dep.version),this._value}set value(t){this.setter&&this.setter(t)}}function N0(n,t,e=!1){let i,s;return Xt(n)?i=n:(i=n.get,s=n.set),new U0(i,s,e)}const Go={},Ca=new WeakMap;let ds;function O0(n,t=!1,e=ds){if(e){let i=Ca.get(e);i||Ca.set(e,i=[]),i.push(n)}}function F0(n,t,e=ue){const{immediate:i,deep:s,once:r,scheduler:o,augmentJob:a,call:l}=e,c=b=>s?b:pn(b)||s===!1||s===0?mi(b,1):mi(b);let u,h,f,p,_=!1,g=!1;if(Se(n)?(h=()=>n.value,_=pn(n)):xi(n)?(h=()=>c(n),_=!0):kt(n)?(g=!0,_=n.some(b=>xi(b)||pn(b)),h=()=>n.map(b=>{if(Se(b))return b.value;if(xi(b))return c(b);if(Xt(b))return l?l(b,2):b()})):Xt(n)?t?h=l?()=>l(n,2):n:h=()=>{if(f){Mi();try{f()}finally{Ei()}}const b=ds;ds=u;try{return l?l(n,3,[p]):n(p)}finally{ds=b}}:h=Yn,t&&s){const b=h,L=s===!0?1/0:s;h=()=>mi(b(),L)}const d=Op(),m=()=>{u.stop(),d&&d.active&&Uu(d.effects,u)};if(r&&t){const b=t;t=(...L)=>{b(...L),m()}}let E=g?new Array(n.length).fill(Go):Go;const S=b=>{if(!(!(u.flags&1)||!u.dirty&&!b))if(t){const L=u.run();if(s||_||(g?L.some((R,T)=>$n(R,E[T])):$n(L,E))){f&&f();const R=ds;ds=u;try{const T=[L,E===Go?void 0:g&&E[0]===Go?[]:E,p];E=L,l?l(t,3,T):t(...T)}finally{ds=R}}}else u.run()};return a&&a(S),u=new Fp(h),u.scheduler=o?()=>o(S,!1):S,p=b=>O0(b,!1,u),f=u.onStop=()=>{const b=Ca.get(u);if(b){if(l)l(b,4);else for(const L of b)L();Ca.delete(u)}},t?i?S(!0):E=u.run():o?o(S.bind(null,!0),!0):u.run(),m.pause=u.pause.bind(u),m.resume=u.resume.bind(u),m.stop=m,m}function mi(n,t=1/0,e){if(t<=0||!oe(n)||n.__v_skip||(e=e||new Map,(e.get(n)||0)>=t))return n;if(e.set(n,t),t--,Se(n))mi(n.value,t,e);else if(kt(n))for(let i=0;i<n.length;i++)mi(n[i],t,e);else if(rl(n)||hr(n))n.forEach(i=>{mi(i,t,e)});else if(Cp(n)){for(const i in n)mi(n[i],t,e);for(const i of Object.getOwnPropertySymbols(n))Object.prototype.propertyIsEnumerable.call(n,i)&&mi(n[i],t,e)}return n}/**
* @vue/runtime-core v3.5.35
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/function wo(n,t,e,i){try{return i?n(...i):n()}catch(s){dl(s,t,e)}}function On(n,t,e,i){if(Xt(n)){const s=wo(n,t,e,i);return s&&Tp(s)&&s.catch(r=>{dl(r,t,e)}),s}if(kt(n)){const s=[];for(let r=0;r<n.length;r++)s.push(On(n[r],t,e,i));return s}}function dl(n,t,e,i=!0){const s=t?t.vnode:null,{errorHandler:r,throwUnhandledErrorInProduction:o}=t&&t.appContext.config||ue;if(t){let a=t.parent;const l=t.proxy,c=`https://vuejs.org/error-reference/#runtime-${e}`;for(;a;){const u=a.ec;if(u){for(let h=0;h<u.length;h++)if(u[h](n,l,c)===!1)return}a=a.parent}if(r){Mi(),wo(r,null,10,[n,l,c]),Ei();return}}k0(n,e,s,i,o)}function k0(n,t,e,i=!0,s=!1){if(s)throw n;console.error(n)}const Je=[];let zn=-1;const fr=[];let Bi=null,rr=0;const Jp=Promise.resolve();let Ra=null;function Gu(n){const t=Ra||Jp;return n?t.then(this?n.bind(this):n):t}function B0(n){let t=zn+1,e=Je.length;for(;t<e;){const i=t+e>>>1,s=Je[i],r=co(s);r<n||r===n&&s.flags&2?t=i+1:e=i}return t}function Wu(n){if(!(n.flags&1)){const t=co(n),e=Je[Je.length-1];!e||!(n.flags&2)&&t>=co(e)?Je.push(n):Je.splice(B0(t),0,n),n.flags|=1,Qp()}}function Qp(){Ra||(Ra=Jp.then(em))}function z0(n){kt(n)?fr.push(...n):Bi&&n.id===-1?Bi.splice(rr+1,0,n):n.flags&1||(fr.push(n),n.flags|=1),Qp()}function Hh(n,t,e=zn+1){for(;e<Je.length;e++){const i=Je[e];if(i&&i.flags&2){if(n&&i.id!==n.uid)continue;Je.splice(e,1),e--,i.flags&4&&(i.flags&=-2),i(),i.flags&4||(i.flags&=-2)}}}function tm(n){if(fr.length){const t=[...new Set(fr)].sort((e,i)=>co(e)-co(i));if(fr.length=0,Bi){Bi.push(...t);return}for(Bi=t,rr=0;rr<Bi.length;rr++){const e=Bi[rr];e.flags&4&&(e.flags&=-2),e.flags&8||e(),e.flags&=-2}Bi=null,rr=0}}const co=n=>n.id==null?n.flags&2?-1:1/0:n.id;function em(n){try{for(zn=0;zn<Je.length;zn++){const t=Je[zn];t&&!(t.flags&8)&&(t.flags&4&&(t.flags&=-2),wo(t,t.i,t.i?15:14),t.flags&4||(t.flags&=-2))}}finally{for(;zn<Je.length;zn++){const t=Je[zn];t&&(t.flags&=-2)}zn=-1,Je.length=0,tm(),Ra=null,(Je.length||fr.length)&&em()}}let Mn=null,nm=null;function La(n){const t=Mn;return Mn=n,nm=n&&n.type.__scopeId||null,t}function H0(n,t=Mn,e){if(!t||n._n)return n;const i=(...s)=>{i._d&&Jh(-1);const r=La(t);let o;try{o=n(...s)}finally{La(r),i._d&&Jh(1)}return o};return i._n=!0,i._c=!0,i._d=!0,i}function ui(n,t){if(Mn===null)return n;const e=_l(Mn),i=n.dirs||(n.dirs=[]);for(let s=0;s<t.length;s++){let[r,o,a,l=ue]=t[s];r&&(Xt(r)&&(r={mounted:r,updated:r}),r.deep&&mi(o),i.push({dir:r,instance:e,value:o,oldValue:void 0,arg:a,modifiers:l}))}return n}function rs(n,t,e,i){const s=n.dirs,r=t&&t.dirs;for(let o=0;o<s.length;o++){const a=s[o];r&&(a.oldValue=r[o].value);let l=a.dir[i];l&&(Mi(),On(l,e,8,[n.el,a,n,t]),Ei())}}function V0(n,t){if(tn){let e=tn.provides;const i=tn.parent&&tn.parent.provides;i===e&&(e=tn.provides=Object.create(i)),e[n]=t}}function Jr(n,t,e=!1){const i=Cm();if(i||Ms){let s=Ms?Ms._context.provides:i?i.parent==null||i.ce?i.vnode.appContext&&i.vnode.appContext.provides:i.parent.provides:void 0;if(s&&n in s)return s[n];if(arguments.length>1)return e&&Xt(t)?t.call(i&&i.proxy):t}}function G0(){return!!(Cm()||Ms)}const W0=Symbol.for("v-scx"),X0=()=>Jr(W0);function qn(n,t,e){return im(n,t,e)}function im(n,t,e=ue){const{immediate:i,deep:s,flush:r,once:o}=e,a=Ye({},e),l=t&&i||!t&&r!=="post";let c;if(ho){if(r==="sync"){const p=X0();c=p.__watcherHandles||(p.__watcherHandles=[])}else if(!l){const p=()=>{};return p.stop=Yn,p.resume=Yn,p.pause=Yn,p}}const u=tn;a.call=(p,_,g)=>On(p,u,_,g);let h=!1;r==="post"?a.scheduler=p=>{rn(p,u&&u.suspense)}:r!=="sync"&&(h=!0,a.scheduler=(p,_)=>{_?p():Wu(p)}),a.augmentJob=p=>{t&&(p.flags|=4),h&&(p.flags|=2,u&&(p.id=u.uid,p.i=u))};const f=F0(n,t,a);return ho&&(c?c.push(f):l&&f()),f}function $0(n,t,e){const i=this.proxy,s=xe(n)?n.includes(".")?sm(i,n):()=>i[n]:n.bind(i,i);let r;Xt(t)?r=t:(r=t.handler,e=t);const o=Ao(this),a=im(s,r.bind(i),e);return o(),a}function sm(n,t){const e=t.split(".");return()=>{let i=n;for(let s=0;s<e.length&&i;s++)i=i[e[s]];return i}}const j0=Symbol("_vte"),Y0=n=>n.__isTeleport,ql=Symbol("_leaveCb");function Xu(n,t){n.shapeFlag&6&&n.component?(n.transition=t,Xu(n.component.subTree,t)):n.shapeFlag&128?(n.ssContent.transition=t.clone(n.ssContent),n.ssFallback.transition=t.clone(n.ssFallback)):n.transition=t}function rm(n){n.ids=[n.ids[0]+n.ids[2]+++"-",0,0]}function Vh(n,t){let e;return!!((e=Object.getOwnPropertyDescriptor(n,t))&&!e.configurable)}const Pa=new WeakMap;function Qr(n,t,e,i,s=!1){if(kt(n)){n.forEach((g,d)=>Qr(g,t&&(kt(t)?t[d]:t),e,i,s));return}if(to(i)&&!s){i.shapeFlag&512&&i.type.__asyncResolved&&i.component.subTree.component&&Qr(n,t,e,i.component.subTree);return}const r=i.shapeFlag&4?_l(i.component):i.el,o=s?null:r,{i:a,r:l}=n,c=t&&t.r,u=a.refs===ue?a.refs={}:a.refs,h=a.setupState,f=Qt(h),p=h===ue?wp:g=>Vh(u,g)?!1:ne(f,g),_=(g,d)=>!(d&&Vh(u,d));if(c!=null&&c!==l){if(Gh(t),xe(c))u[c]=null,p(c)&&(h[c]=null);else if(Se(c)){const g=t;_(c,g.k)&&(c.value=null),g.k&&(u[g.k]=null)}}if(Xt(l))wo(l,a,12,[o,u]);else{const g=xe(l),d=Se(l);if(g||d){const m=()=>{if(n.f){const E=g?p(l)?h[l]:u[l]:_()||!n.k?l.value:u[n.k];if(s)kt(E)&&Uu(E,r);else if(kt(E))E.includes(r)||E.push(r);else if(g)u[l]=[r],p(l)&&(h[l]=u[l]);else{const S=[r];_(l,n.k)&&(l.value=S),n.k&&(u[n.k]=S)}}else g?(u[l]=o,p(l)&&(h[l]=o)):d&&(_(l,n.k)&&(l.value=o),n.k&&(u[n.k]=o))};if(o){const E=()=>{m(),Pa.delete(n)};E.id=-1,Pa.set(n,E),rn(E,e)}else Gh(n),m()}}}function Gh(n){const t=Pa.get(n);t&&(t.flags|=8,Pa.delete(n))}cl().requestIdleCallback;cl().cancelIdleCallback;const to=n=>!!n.type.__asyncLoader,om=n=>n.type.__isKeepAlive;function q0(n,t){am(n,"a",t)}function K0(n,t){am(n,"da",t)}function am(n,t,e=tn){const i=n.__wdc||(n.__wdc=()=>{let s=e;for(;s;){if(s.isDeactivated)return;s=s.parent}return n()});if(pl(t,i,e),e){let s=e.parent;for(;s&&s.parent;)om(s.parent.vnode)&&Z0(i,t,e,s),s=s.parent}}function Z0(n,t,e,i){const s=pl(t,n,i,!0);$u(()=>{Uu(i[t],s)},e)}function pl(n,t,e=tn,i=!1){if(e){const s=e[n]||(e[n]=[]),r=t.__weh||(t.__weh=(...o)=>{Mi();const a=Ao(e),l=On(t,e,n,o);return a(),Ei(),l});return i?s.unshift(r):s.push(r),r}}const Ci=n=>(t,e=tn)=>{(!ho||n==="sp")&&pl(n,(...i)=>t(...i),e)},J0=Ci("bm"),To=Ci("m"),Q0=Ci("bu"),tv=Ci("u"),ev=Ci("bum"),$u=Ci("um"),nv=Ci("sp"),iv=Ci("rtg"),sv=Ci("rtc");function rv(n,t=tn){pl("ec",n,t)}const ov=Symbol.for("v-ndc");function av(n,t,e,i){let s;const r=e,o=kt(n);if(o||xe(n)){const a=o&&xi(n);let l=!1,c=!1;a&&(l=!pn(n),c=bi(n),n=ul(n)),s=new Array(n.length);for(let u=0,h=n.length;u<h;u++)s[u]=t(l?c?yr(Nn(n[u])):Nn(n[u]):n[u],u,void 0,r)}else if(typeof n=="number"){s=new Array(n);for(let a=0;a<n;a++)s[a]=t(a+1,a,void 0,r)}else if(oe(n))if(n[Symbol.iterator])s=Array.from(n,(a,l)=>t(a,l,void 0,r));else{const a=Object.keys(n);s=new Array(a.length);for(let l=0,c=a.length;l<c;l++){const u=a[l];s[l]=t(n[u],u,l,r)}}else s=[];return s}const nu=n=>n?Rm(n)?_l(n):nu(n.parent):null,eo=Ye(Object.create(null),{$:n=>n,$el:n=>n.vnode.el,$data:n=>n.data,$props:n=>n.props,$attrs:n=>n.attrs,$slots:n=>n.slots,$refs:n=>n.refs,$parent:n=>nu(n.parent),$root:n=>nu(n.root),$host:n=>n.ce,$emit:n=>n.emit,$options:n=>cm(n),$forceUpdate:n=>n.f||(n.f=()=>{Wu(n.update)}),$nextTick:n=>n.n||(n.n=Gu.bind(n.proxy)),$watch:n=>$0.bind(n)}),Kl=(n,t)=>n!==ue&&!n.__isScriptSetup&&ne(n,t),lv={get({_:n},t){if(t==="__v_skip")return!0;const{ctx:e,setupState:i,data:s,props:r,accessCache:o,type:a,appContext:l}=n;if(t[0]!=="$"){const f=o[t];if(f!==void 0)switch(f){case 1:return i[t];case 2:return s[t];case 4:return e[t];case 3:return r[t]}else{if(Kl(i,t))return o[t]=1,i[t];if(s!==ue&&ne(s,t))return o[t]=2,s[t];if(ne(r,t))return o[t]=3,r[t];if(e!==ue&&ne(e,t))return o[t]=4,e[t];iu&&(o[t]=0)}}const c=eo[t];let u,h;if(c)return t==="$attrs"&&$e(n.attrs,"get",""),c(n);if((u=a.__cssModules)&&(u=u[t]))return u;if(e!==ue&&ne(e,t))return o[t]=4,e[t];if(h=l.config.globalProperties,ne(h,t))return h[t]},set({_:n},t,e){const{data:i,setupState:s,ctx:r}=n;return Kl(s,t)?(s[t]=e,!0):i!==ue&&ne(i,t)?(i[t]=e,!0):ne(n.props,t)||t[0]==="$"&&t.slice(1)in n?!1:(r[t]=e,!0)},has({_:{data:n,setupState:t,accessCache:e,ctx:i,appContext:s,props:r,type:o}},a){let l;return!!(e[a]||n!==ue&&a[0]!=="$"&&ne(n,a)||Kl(t,a)||ne(r,a)||ne(i,a)||ne(eo,a)||ne(s.config.globalProperties,a)||(l=o.__cssModules)&&l[a])},defineProperty(n,t,e){return e.get!=null?n._.accessCache[t]=0:ne(e,"value")&&this.set(n,t,e.value,null),Reflect.defineProperty(n,t,e)}};function Wh(n){return kt(n)?n.reduce((t,e)=>(t[e]=null,t),{}):n}let iu=!0;function cv(n){const t=cm(n),e=n.proxy,i=n.ctx;iu=!1,t.beforeCreate&&Xh(t.beforeCreate,n,"bc");const{data:s,computed:r,methods:o,watch:a,provide:l,inject:c,created:u,beforeMount:h,mounted:f,beforeUpdate:p,updated:_,activated:g,deactivated:d,beforeDestroy:m,beforeUnmount:E,destroyed:S,unmounted:b,render:L,renderTracked:R,renderTriggered:T,errorCaptured:D,serverPrefetch:V,expose:y,inheritAttrs:A,components:lt,directives:ht,filters:N}=t;if(c&&uv(c,i,null),o)for(const q in o){const W=o[q];Xt(W)&&(i[q]=W.bind(e))}if(s){const q=s.call(e,e);oe(q)&&(n.data=hl(q))}if(iu=!0,r)for(const q in r){const W=r[q],rt=Xt(W)?W.bind(e,e):Xt(W.get)?W.get.bind(e,e):Yn,ft=!Xt(W)&&Xt(W.set)?W.set.bind(e):Yn,vt=Pm({get:rt,set:ft});Object.defineProperty(i,q,{enumerable:!0,configurable:!0,get:()=>vt.value,set:Et=>vt.value=Et})}if(a)for(const q in a)lm(a[q],i,e,q);if(l){const q=Xt(l)?l.call(e):l;Reflect.ownKeys(q).forEach(W=>{V0(W,q[W])})}u&&Xh(u,n,"c");function G(q,W){kt(W)?W.forEach(rt=>q(rt.bind(e))):W&&q(W.bind(e))}if(G(J0,h),G(To,f),G(Q0,p),G(tv,_),G(q0,g),G(K0,d),G(rv,D),G(sv,R),G(iv,T),G(ev,E),G($u,b),G(nv,V),kt(y))if(y.length){const q=n.exposed||(n.exposed={});y.forEach(W=>{Object.defineProperty(q,W,{get:()=>e[W],set:rt=>e[W]=rt,enumerable:!0})})}else n.exposed||(n.exposed={});L&&n.render===Yn&&(n.render=L),A!=null&&(n.inheritAttrs=A),lt&&(n.components=lt),ht&&(n.directives=ht),V&&rm(n)}function uv(n,t,e=Yn){kt(n)&&(n=su(n));for(const i in n){const s=n[i];let r;oe(s)?"default"in s?r=Jr(s.from||i,s.default,!0):r=Jr(s.from||i):r=Jr(s),Se(r)?Object.defineProperty(t,i,{enumerable:!0,configurable:!0,get:()=>r.value,set:o=>r.value=o}):t[i]=r}}function Xh(n,t,e){On(kt(n)?n.map(i=>i.bind(t.proxy)):n.bind(t.proxy),t,e)}function lm(n,t,e,i){let s=i.includes(".")?sm(e,i):()=>e[i];if(xe(n)){const r=t[n];Xt(r)&&qn(s,r)}else if(Xt(n))qn(s,n.bind(e));else if(oe(n))if(kt(n))n.forEach(r=>lm(r,t,e,i));else{const r=Xt(n.handler)?n.handler.bind(e):t[n.handler];Xt(r)&&qn(s,r,n)}}function cm(n){const t=n.type,{mixins:e,extends:i}=t,{mixins:s,optionsCache:r,config:{optionMergeStrategies:o}}=n.appContext,a=r.get(t);let l;return a?l=a:!s.length&&!e&&!i?l=t:(l={},s.length&&s.forEach(c=>Da(l,c,o,!0)),Da(l,t,o)),oe(t)&&r.set(t,l),l}function Da(n,t,e,i=!1){const{mixins:s,extends:r}=t;r&&Da(n,r,e,!0),s&&s.forEach(o=>Da(n,o,e,!0));for(const o in t)if(!(i&&o==="expose")){const a=hv[o]||e&&e[o];n[o]=a?a(n[o],t[o]):t[o]}return n}const hv={data:$h,props:jh,emits:jh,methods:jr,computed:jr,beforeCreate:Ke,created:Ke,beforeMount:Ke,mounted:Ke,beforeUpdate:Ke,updated:Ke,beforeDestroy:Ke,beforeUnmount:Ke,destroyed:Ke,unmounted:Ke,activated:Ke,deactivated:Ke,errorCaptured:Ke,serverPrefetch:Ke,components:jr,directives:jr,watch:dv,provide:$h,inject:fv};function $h(n,t){return t?n?function(){return Ye(Xt(n)?n.call(this,this):n,Xt(t)?t.call(this,this):t)}:t:n}function fv(n,t){return jr(su(n),su(t))}function su(n){if(kt(n)){const t={};for(let e=0;e<n.length;e++)t[n[e]]=n[e];return t}return n}function Ke(n,t){return n?[...new Set([].concat(n,t))]:t}function jr(n,t){return n?Ye(Object.create(null),n,t):t}function jh(n,t){return n?kt(n)&&kt(t)?[...new Set([...n,...t])]:Ye(Object.create(null),Wh(n),Wh(t??{})):t}function dv(n,t){if(!n)return t;if(!t)return n;const e=Ye(Object.create(null),n);for(const i in t)e[i]=Ke(n[i],t[i]);return e}function um(){return{app:null,config:{isNativeTag:wp,performance:!1,globalProperties:{},optionMergeStrategies:{},errorHandler:void 0,warnHandler:void 0,compilerOptions:{}},mixins:[],components:{},directives:{},provides:Object.create(null),optionsCache:new WeakMap,propsCache:new WeakMap,emitsCache:new WeakMap}}let pv=0;function mv(n,t){return function(i,s=null){Xt(i)||(i=Ye({},i)),s!=null&&!oe(s)&&(s=null);const r=um(),o=new WeakSet,a=[];let l=!1;const c=r.app={_uid:pv++,_component:i,_props:s,_container:null,_context:r,_instance:null,version:jv,get config(){return r.config},set config(u){},use(u,...h){return o.has(u)||(u&&Xt(u.install)?(o.add(u),u.install(c,...h)):Xt(u)&&(o.add(u),u(c,...h))),c},mixin(u){return r.mixins.includes(u)||r.mixins.push(u),c},component(u,h){return h?(r.components[u]=h,c):r.components[u]},directive(u,h){return h?(r.directives[u]=h,c):r.directives[u]},mount(u,h,f){if(!l){const p=c._ceVNode||In(i,s);return p.appContext=r,f===!0?f="svg":f===!1&&(f=void 0),n(p,u,f),l=!0,c._container=u,u.__vue_app__=c,_l(p.component)}},onUnmount(u){a.push(u)},unmount(){l&&(On(a,c._instance,16),n(null,c._container),delete c._container.__vue_app__)},provide(u,h){return r.provides[u]=h,c},runWithContext(u){const h=Ms;Ms=c;try{return u()}finally{Ms=h}}};return c}}let Ms=null;const gv=(n,t)=>t==="modelValue"||t==="model-value"?n.modelModifiers:n[`${t}Modifiers`]||n[`${Pn(t)}Modifiers`]||n[`${Us(t)}Modifiers`];function _v(n,t,...e){if(n.isUnmounted)return;const i=n.vnode.props||ue;let s=e;const r=t.startsWith("update:"),o=r&&gv(i,t.slice(7));o&&(o.trim&&(s=e.map(u=>xe(u)?u.trim():u)),o.number&&(s=e.map(ll)));let a,l=i[a=Wl(t)]||i[a=Wl(Pn(t))];!l&&r&&(l=i[a=Wl(Us(t))]),l&&On(l,n,6,s);const c=i[a+"Once"];if(c){if(!n.emitted)n.emitted={};else if(n.emitted[a])return;n.emitted[a]=!0,On(c,n,6,s)}}const vv=new WeakMap;function hm(n,t,e=!1){const i=e?vv:t.emitsCache,s=i.get(n);if(s!==void 0)return s;const r=n.emits;let o={},a=!1;if(!Xt(n)){const l=c=>{const u=hm(c,t,!0);u&&(a=!0,Ye(o,u))};!e&&t.mixins.length&&t.mixins.forEach(l),n.extends&&l(n.extends),n.mixins&&n.mixins.forEach(l)}return!r&&!a?(oe(n)&&i.set(n,null),null):(kt(r)?r.forEach(l=>o[l]=null):Ye(o,r),oe(n)&&i.set(n,o),o)}function ml(n,t){return!n||!il(t)?!1:(t=t.slice(2).replace(/Once$/,""),ne(n,t[0].toLowerCase()+t.slice(1))||ne(n,Us(t))||ne(n,t))}function Yh(n){const{type:t,vnode:e,proxy:i,withProxy:s,propsOptions:[r],slots:o,attrs:a,emit:l,render:c,renderCache:u,props:h,data:f,setupState:p,ctx:_,inheritAttrs:g}=n,d=La(n);let m,E;try{if(e.shapeFlag&4){const b=s||i,L=b;m=Wn(c.call(L,b,u,h,p,f,_)),E=a}else{const b=t;m=Wn(b.length>1?b(h,{attrs:a,slots:o,emit:l}):b(h,null)),E=t.props?a:xv(a)}}catch(b){no.length=0,dl(b,n,1),m=In(qi)}let S=m;if(E&&g!==!1){const b=Object.keys(E),{shapeFlag:L}=S;b.length&&L&7&&(r&&b.some(sl)&&(E=Sv(E,r)),S=Mr(S,E,!1,!0))}return e.dirs&&(S=Mr(S,null,!1,!0),S.dirs=S.dirs?S.dirs.concat(e.dirs):e.dirs),e.transition&&Xu(S,e.transition),m=S,La(d),m}const xv=n=>{let t;for(const e in n)(e==="class"||e==="style"||il(e))&&((t||(t={}))[e]=n[e]);return t},Sv=(n,t)=>{const e={};for(const i in n)(!sl(i)||!(i.slice(9)in t))&&(e[i]=n[i]);return e};function yv(n,t,e){const{props:i,children:s,component:r}=n,{props:o,children:a,patchFlag:l}=t,c=r.emitsOptions;if(t.dirs||t.transition)return!0;if(e&&l>=0){if(l&1024)return!0;if(l&16)return i?qh(i,o,c):!!o;if(l&8){const u=t.dynamicProps;for(let h=0;h<u.length;h++){const f=u[h];if(fm(o,i,f)&&!ml(c,f))return!0}}}else return(s||a)&&(!a||!a.$stable)?!0:i===o?!1:i?o?qh(i,o,c):!0:!!o;return!1}function qh(n,t,e){const i=Object.keys(t);if(i.length!==Object.keys(n).length)return!0;for(let s=0;s<i.length;s++){const r=i[s];if(fm(t,n,r)&&!ml(e,r))return!0}return!1}function fm(n,t,e){const i=n[e],s=t[e];return e==="style"&&oe(i)&&oe(s)?!bo(i,s):i!==s}function Mv({vnode:n,parent:t,suspense:e},i){for(;t;){const s=t.subTree;if(s.suspense&&s.suspense.activeBranch===n&&(s.suspense.vnode.el=s.el=i,n=s),s===n)(n=t.vnode).el=i,t=t.parent;else break}e&&e.activeBranch===n&&(e.vnode.el=i)}const dm={},pm=()=>Object.create(dm),mm=n=>Object.getPrototypeOf(n)===dm;function Ev(n,t,e,i=!1){const s={},r=pm();n.propsDefaults=Object.create(null),gm(n,t,s,r);for(const o in n.propsOptions[0])o in s||(s[o]=void 0);e?n.props=i?s:A0(s):n.type.props?n.props=s:n.props=r,n.attrs=r}function bv(n,t,e,i){const{props:s,attrs:r,vnode:{patchFlag:o}}=n,a=Qt(s),[l]=n.propsOptions;let c=!1;if((i||o>0)&&!(o&16)){if(o&8){const u=n.vnode.dynamicProps;for(let h=0;h<u.length;h++){let f=u[h];if(ml(n.emitsOptions,f))continue;const p=t[f];if(l)if(ne(r,f))p!==r[f]&&(r[f]=p,c=!0);else{const _=Pn(f);s[_]=ru(l,a,_,p,n,!1)}else p!==r[f]&&(r[f]=p,c=!0)}}}else{gm(n,t,s,r)&&(c=!0);let u;for(const h in a)(!t||!ne(t,h)&&((u=Us(h))===h||!ne(t,u)))&&(l?e&&(e[h]!==void 0||e[u]!==void 0)&&(s[h]=ru(l,a,h,void 0,n,!0)):delete s[h]);if(r!==a)for(const h in r)(!t||!ne(t,h))&&(delete r[h],c=!0)}c&&pi(n.attrs,"set","")}function gm(n,t,e,i){const[s,r]=n.propsOptions;let o=!1,a;if(t)for(let l in t){if(qr(l))continue;const c=t[l];let u;s&&ne(s,u=Pn(l))?!r||!r.includes(u)?e[u]=c:(a||(a={}))[u]=c:ml(n.emitsOptions,l)||(!(l in i)||c!==i[l])&&(i[l]=c,o=!0)}if(r){const l=Qt(e),c=a||ue;for(let u=0;u<r.length;u++){const h=r[u];e[h]=ru(s,l,h,c[h],n,!ne(c,h))}}return o}function ru(n,t,e,i,s,r){const o=n[e];if(o!=null){const a=ne(o,"default");if(a&&i===void 0){const l=o.default;if(o.type!==Function&&!o.skipFactory&&Xt(l)){const{propsDefaults:c}=s;if(e in c)i=c[e];else{const u=Ao(s);i=c[e]=l.call(null,t),u()}}else i=l;s.ce&&s.ce._setProp(e,i)}o[0]&&(r&&!a?i=!1:o[1]&&(i===""||i===Us(e))&&(i=!0))}return i}const wv=new WeakMap;function _m(n,t,e=!1){const i=e?wv:t.propsCache,s=i.get(n);if(s)return s;const r=n.props,o={},a=[];let l=!1;if(!Xt(n)){const u=h=>{l=!0;const[f,p]=_m(h,t,!0);Ye(o,f),p&&a.push(...p)};!e&&t.mixins.length&&t.mixins.forEach(u),n.extends&&u(n.extends),n.mixins&&n.mixins.forEach(u)}if(!r&&!l)return oe(n)&&i.set(n,ur),ur;if(kt(r))for(let u=0;u<r.length;u++){const h=Pn(r[u]);Kh(h)&&(o[h]=ue)}else if(r)for(const u in r){const h=Pn(u);if(Kh(h)){const f=r[u],p=o[h]=kt(f)||Xt(f)?{type:f}:Ye({},f),_=p.type;let g=!1,d=!0;if(kt(_))for(let m=0;m<_.length;++m){const E=_[m],S=Xt(E)&&E.name;if(S==="Boolean"){g=!0;break}else S==="String"&&(d=!1)}else g=Xt(_)&&_.name==="Boolean";p[0]=g,p[1]=d,(g||ne(p,"default"))&&a.push(h)}}const c=[o,a];return oe(n)&&i.set(n,c),c}function Kh(n){return n[0]!=="$"&&!qr(n)}const ju=n=>n==="_"||n==="_ctx"||n==="$stable",Yu=n=>kt(n)?n.map(Wn):[Wn(n)],Tv=(n,t,e)=>{if(t._n)return t;const i=H0((...s)=>Yu(t(...s)),e);return i._c=!1,i},vm=(n,t,e)=>{const i=n._ctx;for(const s in n){if(ju(s))continue;const r=n[s];if(Xt(r))t[s]=Tv(s,r,i);else if(r!=null){const o=Yu(r);t[s]=()=>o}}},xm=(n,t)=>{const e=Yu(t);n.slots.default=()=>e},Sm=(n,t,e)=>{for(const i in t)(e||!ju(i))&&(n[i]=t[i])},Av=(n,t,e)=>{const i=n.slots=pm();if(n.vnode.shapeFlag&32){const s=t._;s?(Sm(i,t,e),e&&Lp(i,"_",s,!0)):vm(t,i)}else t&&xm(n,t)},Cv=(n,t,e)=>{const{vnode:i,slots:s}=n;let r=!0,o=ue;if(i.shapeFlag&32){const a=t._;a?e&&a===1?r=!1:Sm(s,t,e):(r=!t.$stable,vm(t,s)),o=t}else t&&(xm(n,t),o={default:1});if(r)for(const a in s)!ju(a)&&o[a]==null&&delete s[a]},rn=Iv;function Rv(n){return Lv(n)}function Lv(n,t){const e=cl();e.__VUE__=!0;const{insert:i,remove:s,patchProp:r,createElement:o,createText:a,createComment:l,setText:c,setElementText:u,parentNode:h,nextSibling:f,setScopeId:p=Yn,insertStaticContent:_}=n,g=(v,P,O,$=null,z=null,Y=null,st=void 0,nt=null,ct=!!P.dynamicChildren)=>{if(v===P)return;v&&!zr(v,P)&&($=St(v),Et(v,z,Y,!0),v=null),P.patchFlag===-2&&(ct=!1,P.dynamicChildren=null);const{type:M,ref:x,shapeFlag:U}=P;switch(M){case gl:d(v,P,O,$);break;case qi:m(v,P,O,$);break;case Jl:v==null&&E(P,O,$,st);break;case Gn:lt(v,P,O,$,z,Y,st,nt,ct);break;default:U&1?L(v,P,O,$,z,Y,st,nt,ct):U&6?ht(v,P,O,$,z,Y,st,nt,ct):(U&64||U&128)&&M.process(v,P,O,$,z,Y,st,nt,ct,Dt)}x!=null&&z?Qr(x,v&&v.ref,Y,P||v,!P):x==null&&v&&v.ref!=null&&Qr(v.ref,null,Y,v,!0)},d=(v,P,O,$)=>{if(v==null)i(P.el=a(P.children),O,$);else{const z=P.el=v.el;P.children!==v.children&&c(z,P.children)}},m=(v,P,O,$)=>{v==null?i(P.el=l(P.children||""),O,$):P.el=v.el},E=(v,P,O,$)=>{[v.el,v.anchor]=_(v.children,P,O,$,v.el,v.anchor)},S=({el:v,anchor:P},O,$)=>{let z;for(;v&&v!==P;)z=f(v),i(v,O,$),v=z;i(P,O,$)},b=({el:v,anchor:P})=>{let O;for(;v&&v!==P;)O=f(v),s(v),v=O;s(P)},L=(v,P,O,$,z,Y,st,nt,ct)=>{if(P.type==="svg"?st="svg":P.type==="math"&&(st="mathml"),v==null)R(P,O,$,z,Y,st,nt,ct);else{const M=v.el&&v.el._isVueCE?v.el:null;try{M&&M._beginPatch(),V(v,P,z,Y,st,nt,ct)}finally{M&&M._endPatch()}}},R=(v,P,O,$,z,Y,st,nt)=>{let ct,M;const{props:x,shapeFlag:U,transition:B,dirs:Z}=v;if(ct=v.el=o(v.type,Y,x&&x.is,x),U&8?u(ct,v.children):U&16&&D(v.children,ct,null,$,z,Zl(v,Y),st,nt),Z&&rs(v,null,$,"created"),T(ct,v,v.scopeId,st,$),x){for(const At in x)At!=="value"&&!qr(At)&&r(ct,At,null,x[At],Y,$);"value"in x&&r(ct,"value",null,x.value,Y),(M=x.onVnodeBeforeMount)&&kn(M,$,v)}Z&&rs(v,null,$,"beforeMount");const tt=Pv(z,B);tt&&B.beforeEnter(ct),i(ct,P,O),((M=x&&x.onVnodeMounted)||tt||Z)&&rn(()=>{try{M&&kn(M,$,v),tt&&B.enter(ct),Z&&rs(v,null,$,"mounted")}finally{}},z)},T=(v,P,O,$,z)=>{if(O&&p(v,O),$)for(let Y=0;Y<$.length;Y++)p(v,$[Y]);if(z){let Y=z.subTree;if(P===Y||bm(Y.type)&&(Y.ssContent===P||Y.ssFallback===P)){const st=z.vnode;T(v,st,st.scopeId,st.slotScopeIds,z.parent)}}},D=(v,P,O,$,z,Y,st,nt,ct=0)=>{for(let M=ct;M<v.length;M++){const x=v[M]=nt?di(v[M]):Wn(v[M]);g(null,x,P,O,$,z,Y,st,nt)}},V=(v,P,O,$,z,Y,st)=>{const nt=P.el=v.el;let{patchFlag:ct,dynamicChildren:M,dirs:x}=P;ct|=v.patchFlag&16;const U=v.props||ue,B=P.props||ue;let Z;if(O&&os(O,!1),(Z=B.onVnodeBeforeUpdate)&&kn(Z,O,P,v),x&&rs(P,v,O,"beforeUpdate"),O&&os(O,!0),(U.innerHTML&&B.innerHTML==null||U.textContent&&B.textContent==null)&&u(nt,""),M?y(v.dynamicChildren,M,nt,O,$,Zl(P,z),Y):st||W(v,P,nt,null,O,$,Zl(P,z),Y,!1),ct>0){if(ct&16)A(nt,U,B,O,z);else if(ct&2&&U.class!==B.class&&r(nt,"class",null,B.class,z),ct&4&&r(nt,"style",U.style,B.style,z),ct&8){const tt=P.dynamicProps;for(let At=0;At<tt.length;At++){const yt=tt[At],pt=U[yt],_t=B[yt];(_t!==pt||yt==="value")&&r(nt,yt,pt,_t,z,O)}}ct&1&&v.children!==P.children&&u(nt,P.children)}else!st&&M==null&&A(nt,U,B,O,z);((Z=B.onVnodeUpdated)||x)&&rn(()=>{Z&&kn(Z,O,P,v),x&&rs(P,v,O,"updated")},$)},y=(v,P,O,$,z,Y,st)=>{for(let nt=0;nt<P.length;nt++){const ct=v[nt],M=P[nt],x=ct.el&&(ct.type===Gn||!zr(ct,M)||ct.shapeFlag&198)?h(ct.el):O;g(ct,M,x,null,$,z,Y,st,!0)}},A=(v,P,O,$,z)=>{if(P!==O){if(P!==ue)for(const Y in P)!qr(Y)&&!(Y in O)&&r(v,Y,P[Y],null,z,$);for(const Y in O){if(qr(Y))continue;const st=O[Y],nt=P[Y];st!==nt&&Y!=="value"&&r(v,Y,nt,st,z,$)}"value"in O&&r(v,"value",P.value,O.value,z)}},lt=(v,P,O,$,z,Y,st,nt,ct)=>{const M=P.el=v?v.el:a(""),x=P.anchor=v?v.anchor:a("");let{patchFlag:U,dynamicChildren:B,slotScopeIds:Z}=P;Z&&(nt=nt?nt.concat(Z):Z),v==null?(i(M,O,$),i(x,O,$),D(P.children||[],O,x,z,Y,st,nt,ct)):U>0&&U&64&&B&&v.dynamicChildren&&v.dynamicChildren.length===B.length?(y(v.dynamicChildren,B,O,z,Y,st,nt),(P.key!=null||z&&P===z.subTree)&&ym(v,P,!0)):W(v,P,O,x,z,Y,st,nt,ct)},ht=(v,P,O,$,z,Y,st,nt,ct)=>{P.slotScopeIds=nt,v==null?P.shapeFlag&512?z.ctx.activate(P,O,$,st,ct):N(P,O,$,z,Y,st,ct):it(v,P,ct)},N=(v,P,O,$,z,Y,st)=>{const nt=v.component=Hv(v,$,z);if(om(v)&&(nt.ctx.renderer=Dt),Vv(nt,!1,st),nt.asyncDep){if(z&&z.registerDep(nt,G,st),!v.el){const ct=nt.subTree=In(qi);m(null,ct,P,O),v.placeholder=ct.el}}else G(nt,v,P,O,z,Y,st)},it=(v,P,O)=>{const $=P.component=v.component;if(yv(v,P,O))if($.asyncDep&&!$.asyncResolved){q($,P,O);return}else $.next=P,$.update();else P.el=v.el,$.vnode=P},G=(v,P,O,$,z,Y,st)=>{const nt=()=>{if(v.isMounted){let{next:U,bu:B,u:Z,parent:tt,vnode:At}=v;{const mt=Mm(v);if(mt){U&&(U.el=At.el,q(v,U,st)),mt.asyncDep.then(()=>{rn(()=>{v.isUnmounted||M()},z)});return}}let yt=U,pt;os(v,!1),U?(U.el=At.el,q(v,U,st)):U=At,B&&Sa(B),(pt=U.props&&U.props.onVnodeBeforeUpdate)&&kn(pt,tt,U,At),os(v,!0);const _t=Yh(v),Ut=v.subTree;v.subTree=_t,g(Ut,_t,h(Ut.el),St(Ut),v,z,Y),U.el=_t.el,yt===null&&Mv(v,_t.el),Z&&rn(Z,z),(pt=U.props&&U.props.onVnodeUpdated)&&rn(()=>kn(pt,tt,U,At),z)}else{let U;const{el:B,props:Z}=P,{bm:tt,m:At,parent:yt,root:pt,type:_t}=v,Ut=to(P);os(v,!1),tt&&Sa(tt),!Ut&&(U=Z&&Z.onVnodeBeforeMount)&&kn(U,yt,P),os(v,!0);{pt.ce&&pt.ce._hasShadowRoot()&&pt.ce._injectChildStyle(_t,v.parent?v.parent.type:void 0);const mt=v.subTree=Yh(v);g(null,mt,O,$,v,z,Y),P.el=mt.el}if(At&&rn(At,z),!Ut&&(U=Z&&Z.onVnodeMounted)){const mt=P;rn(()=>kn(U,yt,mt),z)}(P.shapeFlag&256||yt&&to(yt.vnode)&&yt.vnode.shapeFlag&256)&&v.a&&rn(v.a,z),v.isMounted=!0,P=O=$=null}};v.scope.on();const ct=v.effect=new Fp(nt);v.scope.off();const M=v.update=ct.run.bind(ct),x=v.job=ct.runIfDirty.bind(ct);x.i=v,x.id=v.uid,ct.scheduler=()=>Wu(x),os(v,!0),M()},q=(v,P,O)=>{P.component=v;const $=v.vnode.props;v.vnode=P,v.next=null,bv(v,P.props,$,O),Cv(v,P.children,O),Mi(),Hh(v),Ei()},W=(v,P,O,$,z,Y,st,nt,ct=!1)=>{const M=v&&v.children,x=v?v.shapeFlag:0,U=P.children,{patchFlag:B,shapeFlag:Z}=P;if(B>0){if(B&128){ft(M,U,O,$,z,Y,st,nt,ct);return}else if(B&256){rt(M,U,O,$,z,Y,st,nt,ct);return}}Z&8?(x&16&&et(M,z,Y),U!==M&&u(O,U)):x&16?Z&16?ft(M,U,O,$,z,Y,st,nt,ct):et(M,z,Y,!0):(x&8&&u(O,""),Z&16&&D(U,O,$,z,Y,st,nt,ct))},rt=(v,P,O,$,z,Y,st,nt,ct)=>{v=v||ur,P=P||ur;const M=v.length,x=P.length,U=Math.min(M,x);let B;for(B=0;B<U;B++){const Z=P[B]=ct?di(P[B]):Wn(P[B]);g(v[B],Z,O,null,z,Y,st,nt,ct)}M>x?et(v,z,Y,!0,!1,U):D(P,O,$,z,Y,st,nt,ct,U)},ft=(v,P,O,$,z,Y,st,nt,ct)=>{let M=0;const x=P.length;let U=v.length-1,B=x-1;for(;M<=U&&M<=B;){const Z=v[M],tt=P[M]=ct?di(P[M]):Wn(P[M]);if(zr(Z,tt))g(Z,tt,O,null,z,Y,st,nt,ct);else break;M++}for(;M<=U&&M<=B;){const Z=v[U],tt=P[B]=ct?di(P[B]):Wn(P[B]);if(zr(Z,tt))g(Z,tt,O,null,z,Y,st,nt,ct);else break;U--,B--}if(M>U){if(M<=B){const Z=B+1,tt=Z<x?P[Z].el:$;for(;M<=B;)g(null,P[M]=ct?di(P[M]):Wn(P[M]),O,tt,z,Y,st,nt,ct),M++}}else if(M>B)for(;M<=U;)Et(v[M],z,Y,!0),M++;else{const Z=M,tt=M,At=new Map;for(M=tt;M<=B;M++){const Ct=P[M]=ct?di(P[M]):Wn(P[M]);Ct.key!=null&&At.set(Ct.key,M)}let yt,pt=0;const _t=B-tt+1;let Ut=!1,mt=0;const se=new Array(_t);for(M=0;M<_t;M++)se[M]=0;for(M=Z;M<=U;M++){const Ct=v[M];if(pt>=_t){Et(Ct,z,Y,!0);continue}let bt;if(Ct.key!=null)bt=At.get(Ct.key);else for(yt=tt;yt<=B;yt++)if(se[yt-tt]===0&&zr(Ct,P[yt])){bt=yt;break}bt===void 0?Et(Ct,z,Y,!0):(se[bt-tt]=M+1,bt>=mt?mt=bt:Ut=!0,g(Ct,P[bt],O,null,z,Y,st,nt,ct),pt++)}const Vt=Ut?Dv(se):ur;for(yt=Vt.length-1,M=_t-1;M>=0;M--){const Ct=tt+M,bt=P[Ct],Pt=P[Ct+1],C=Ct+1<x?Pt.el||Em(Pt):$;se[M]===0?g(null,bt,O,C,z,Y,st,nt,ct):Ut&&(yt<0||M!==Vt[yt]?vt(bt,O,C,2):yt--)}}},vt=(v,P,O,$,z=null)=>{const{el:Y,type:st,transition:nt,children:ct,shapeFlag:M}=v;if(M&6){vt(v.component.subTree,P,O,$);return}if(M&128){v.suspense.move(P,O,$);return}if(M&64){st.move(v,P,O,Dt);return}if(st===Gn){i(Y,P,O);for(let U=0;U<ct.length;U++)vt(ct[U],P,O,$);i(v.anchor,P,O);return}if(st===Jl){S(v,P,O);return}if($!==2&&M&1&&nt)if($===0)nt.persisted&&!Y[ql]?i(Y,P,O):(nt.beforeEnter(Y),i(Y,P,O),rn(()=>nt.enter(Y),z));else{const{leave:U,delayLeave:B,afterLeave:Z}=nt,tt=()=>{v.ctx.isUnmounted?s(Y):i(Y,P,O)},At=()=>{const yt=Y._isLeaving||!!Y[ql];Y._isLeaving&&Y[ql](!0),nt.persisted&&!yt?tt():U(Y,()=>{tt(),Z&&Z()})};B?B(Y,tt,At):At()}else i(Y,P,O)},Et=(v,P,O,$=!1,z=!1)=>{const{type:Y,props:st,ref:nt,children:ct,dynamicChildren:M,shapeFlag:x,patchFlag:U,dirs:B,cacheIndex:Z,memo:tt}=v;if(U===-2&&(z=!1),nt!=null&&(Mi(),Qr(nt,null,O,v,!0),Ei()),Z!=null&&(P.renderCache[Z]=void 0),x&256){P.ctx.deactivate(v);return}const At=x&1&&B,yt=!to(v);let pt;if(yt&&(pt=st&&st.onVnodeBeforeUnmount)&&kn(pt,P,v),x&6)k(v.component,O,$);else{if(x&128){v.suspense.unmount(O,$);return}At&&rs(v,null,P,"beforeUnmount"),x&64?v.type.remove(v,P,O,Dt,$):M&&!M.hasOnce&&(Y!==Gn||U>0&&U&64)?et(M,P,O,!1,!0):(Y===Gn&&U&384||!z&&x&16)&&et(ct,P,O),$&&Ot(v)}const _t=tt!=null&&Z==null;(yt&&(pt=st&&st.onVnodeUnmounted)||At||_t)&&rn(()=>{pt&&kn(pt,P,v),At&&rs(v,null,P,"unmounted"),_t&&(v.el=null)},O)},Ot=v=>{const{type:P,el:O,anchor:$,transition:z}=v;if(P===Gn){J(O,$);return}if(P===Jl){b(v);return}const Y=()=>{s(O),z&&!z.persisted&&z.afterLeave&&z.afterLeave()};if(v.shapeFlag&1&&z&&!z.persisted){const{leave:st,delayLeave:nt}=z,ct=()=>st(O,Y);nt?nt(v.el,Y,ct):ct()}else Y()},J=(v,P)=>{let O;for(;v!==P;)O=f(v),s(v),v=O;s(P)},k=(v,P,O)=>{const{bum:$,scope:z,job:Y,subTree:st,um:nt,m:ct,a:M}=v;Zh(ct),Zh(M),$&&Sa($),z.stop(),Y&&(Y.flags|=8,Et(st,v,P,O)),nt&&rn(nt,P),rn(()=>{v.isUnmounted=!0},P)},et=(v,P,O,$=!1,z=!1,Y=0)=>{for(let st=Y;st<v.length;st++)Et(v[st],P,O,$,z)},St=v=>{if(v.shapeFlag&6)return St(v.component.subTree);if(v.shapeFlag&128)return v.suspense.next();const P=f(v.anchor||v.el),O=P&&P[j0];return O?f(O):P};let dt=!1;const at=(v,P,O)=>{let $;v==null?P._vnode&&(Et(P._vnode,null,null,!0),$=P._vnode.component):g(P._vnode||null,v,P,null,null,null,O),P._vnode=v,dt||(dt=!0,Hh($),tm(),dt=!1)},Dt={p:g,um:Et,m:vt,r:Ot,mt:N,mc:D,pc:W,pbc:y,n:St,o:n};return{render:at,hydrate:void 0,createApp:mv(at)}}function Zl({type:n,props:t},e){return e==="svg"&&n==="foreignObject"||e==="mathml"&&n==="annotation-xml"&&t&&t.encoding&&t.encoding.includes("html")?void 0:e}function os({effect:n,job:t},e){e?(n.flags|=32,t.flags|=4):(n.flags&=-33,t.flags&=-5)}function Pv(n,t){return(!n||n&&!n.pendingBranch)&&t&&!t.persisted}function ym(n,t,e=!1){const i=n.children,s=t.children;if(kt(i)&&kt(s))for(let r=0;r<i.length;r++){const o=i[r];let a=s[r];a.shapeFlag&1&&!a.dynamicChildren&&((a.patchFlag<=0||a.patchFlag===32)&&(a=s[r]=di(s[r]),a.el=o.el),!e&&a.patchFlag!==-2&&ym(o,a)),a.type===gl&&(a.patchFlag===-1&&(a=s[r]=di(a)),a.el=o.el),a.type===qi&&!a.el&&(a.el=o.el)}}function Dv(n){const t=n.slice(),e=[0];let i,s,r,o,a;const l=n.length;for(i=0;i<l;i++){const c=n[i];if(c!==0){if(s=e[e.length-1],n[s]<c){t[i]=s,e.push(i);continue}for(r=0,o=e.length-1;r<o;)a=r+o>>1,n[e[a]]<c?r=a+1:o=a;c<n[e[r]]&&(r>0&&(t[i]=e[r-1]),e[r]=i)}}for(r=e.length,o=e[r-1];r-- >0;)e[r]=o,o=t[o];return e}function Mm(n){const t=n.subTree.component;if(t)return t.asyncDep&&!t.asyncResolved?t:Mm(t)}function Zh(n){if(n)for(let t=0;t<n.length;t++)n[t].flags|=8}function Em(n){if(n.placeholder)return n.placeholder;const t=n.component;return t?Em(t.subTree):null}const bm=n=>n.__isSuspense;function Iv(n,t){t&&t.pendingBranch?kt(n)?t.effects.push(...n):t.effects.push(n):z0(n)}const Gn=Symbol.for("v-fgt"),gl=Symbol.for("v-txt"),qi=Symbol.for("v-cmt"),Jl=Symbol.for("v-stc"),no=[];let dn=null;function Ln(n=!1){no.push(dn=n?null:[])}function Uv(){no.pop(),dn=no[no.length-1]||null}let uo=1;function Jh(n,t=!1){uo+=n,n<0&&dn&&t&&(dn.hasOnce=!0)}function wm(n){return n.dynamicChildren=uo>0?dn||ur:null,Uv(),uo>0&&dn&&dn.push(n),n}function Gi(n,t,e,i,s,r){return wm(ot(n,t,e,i,s,r,!0))}function ou(n,t,e,i,s){return wm(In(n,t,e,i,s,!0))}function Tm(n){return n?n.__v_isVNode===!0:!1}function zr(n,t){return n.type===t.type&&n.key===t.key}const Am=({key:n})=>n??null,ya=({ref:n,ref_key:t,ref_for:e})=>(typeof n=="number"&&(n=""+n),n!=null?xe(n)||Se(n)||Xt(n)?{i:Mn,r:n,k:t,f:!!e}:n:null);function ot(n,t=null,e=null,i=0,s=null,r=n===Gn?0:1,o=!1,a=!1){const l={__v_isVNode:!0,__v_skip:!0,type:n,props:t,key:t&&Am(t),ref:t&&ya(t),scopeId:nm,slotScopeIds:null,children:e,component:null,suspense:null,ssContent:null,ssFallback:null,dirs:null,transition:null,el:null,anchor:null,target:null,targetStart:null,targetAnchor:null,staticCount:0,shapeFlag:r,patchFlag:i,dynamicProps:s,dynamicChildren:null,appContext:null,ctx:Mn};return a?(qu(l,e),r&128&&n.normalize(l)):e&&(l.shapeFlag|=xe(e)?8:16),uo>0&&!o&&dn&&(l.patchFlag>0||r&6)&&l.patchFlag!==32&&dn.push(l),l}const In=Nv;function Nv(n,t=null,e=null,i=0,s=null,r=!1){if((!n||n===ov)&&(n=qi),Tm(n)){const a=Mr(n,t,!0);return e&&qu(a,e),uo>0&&!r&&dn&&(a.shapeFlag&6?dn[dn.indexOf(n)]=a:dn.push(a)),a.patchFlag=-2,a}if($v(n)&&(n=n.__vccOpts),t){t=Ov(t);let{class:a,style:l}=t;a&&!xe(a)&&(t.class=vs(a)),oe(l)&&(fl(l)&&!kt(l)&&(l=Ye({},l)),t.style=Nu(l))}const o=xe(n)?1:bm(n)?128:Y0(n)?64:oe(n)?4:Xt(n)?2:0;return ot(n,t,e,i,s,o,r,!0)}function Ov(n){return n?fl(n)||mm(n)?Ye({},n):n:null}function Mr(n,t,e=!1,i=!1){const{props:s,ref:r,patchFlag:o,children:a,transition:l}=n,c=t?kv(s||{},t):s,u={__v_isVNode:!0,__v_skip:!0,type:n.type,props:c,key:c&&Am(c),ref:t&&t.ref?e&&r?kt(r)?r.concat(ya(t)):[r,ya(t)]:ya(t):r,scopeId:n.scopeId,slotScopeIds:n.slotScopeIds,children:a,target:n.target,targetStart:n.targetStart,targetAnchor:n.targetAnchor,staticCount:n.staticCount,shapeFlag:n.shapeFlag,patchFlag:t&&n.type!==Gn?o===-1?16:o|16:o,dynamicProps:n.dynamicProps,dynamicChildren:n.dynamicChildren,appContext:n.appContext,dirs:n.dirs,transition:l,component:n.component,suspense:n.suspense,ssContent:n.ssContent&&Mr(n.ssContent),ssFallback:n.ssFallback&&Mr(n.ssFallback),placeholder:n.placeholder,el:n.el,anchor:n.anchor,ctx:n.ctx,ce:n.ce};return l&&i&&Xu(u,l.clone(u)),u}function Fv(n=" ",t=0){return In(gl,null,n,t)}function au(n="",t=!1){return t?(Ln(),ou(qi,null,n)):In(qi,null,n)}function Wn(n){return n==null||typeof n=="boolean"?In(qi):kt(n)?In(Gn,null,n.slice()):Tm(n)?di(n):In(gl,null,String(n))}function di(n){return n.el===null&&n.patchFlag!==-1||n.memo?n:Mr(n)}function qu(n,t){let e=0;const{shapeFlag:i}=n;if(t==null)t=null;else if(kt(t))e=16;else if(typeof t=="object")if(i&65){const s=t.default;s&&(s._c&&(s._d=!1),qu(n,s()),s._c&&(s._d=!0));return}else{e=32;const s=t._;!s&&!mm(t)?t._ctx=Mn:s===3&&Mn&&(Mn.slots._===1?t._=1:(t._=2,n.patchFlag|=1024))}else Xt(t)?(t={default:t,_ctx:Mn},e=32):(t=String(t),i&64?(e=16,t=[Fv(t)]):e=8);n.children=t,n.shapeFlag|=e}function kv(...n){const t={};for(let e=0;e<n.length;e++){const i=n[e];for(const s in i)if(s==="class")t.class!==i.class&&(t.class=vs([t.class,i.class]));else if(s==="style")t.style=Nu([t.style,i.style]);else if(il(s)){const r=t[s],o=i[s];o&&r!==o&&!(kt(r)&&r.includes(o))?t[s]=r?[].concat(r,o):o:o==null&&r==null&&!sl(s)&&(t[s]=o)}else s!==""&&(t[s]=i[s])}return t}function kn(n,t,e,i=null){On(n,t,7,[e,i])}const Bv=um();let zv=0;function Hv(n,t,e){const i=n.type,s=(t?t.appContext:n.appContext)||Bv,r={uid:zv++,vnode:n,type:i,parent:t,appContext:s,root:null,next:null,subTree:null,effect:null,update:null,job:null,scope:new Up(!0),render:null,proxy:null,exposed:null,exposeProxy:null,withProxy:null,provides:t?t.provides:Object.create(s.provides),ids:t?t.ids:["",0,0],accessCache:null,renderCache:[],components:null,directives:null,propsOptions:_m(i,s),emitsOptions:hm(i,s),emit:null,emitted:null,propsDefaults:ue,inheritAttrs:i.inheritAttrs,ctx:ue,data:ue,props:ue,attrs:ue,slots:ue,refs:ue,setupState:ue,setupContext:null,suspense:e,suspenseId:e?e.pendingId:0,asyncDep:null,asyncResolved:!1,isMounted:!1,isUnmounted:!1,isDeactivated:!1,bc:null,c:null,bm:null,m:null,bu:null,u:null,um:null,bum:null,da:null,a:null,rtg:null,rtc:null,ec:null,sp:null};return r.ctx={_:r},r.root=t?t.root:r,r.emit=_v.bind(null,r),n.ce&&n.ce(r),r}let tn=null;const Cm=()=>tn||Mn;let Ia,lu;{const n=cl(),t=(e,i)=>{let s;return(s=n[e])||(s=n[e]=[]),s.push(i),r=>{s.length>1?s.forEach(o=>o(r)):s[0](r)}};Ia=t("__VUE_INSTANCE_SETTERS__",e=>tn=e),lu=t("__VUE_SSR_SETTERS__",e=>ho=e)}const Ao=n=>{const t=tn;return Ia(n),n.scope.on(),()=>{n.scope.off(),Ia(t)}},Qh=()=>{tn&&tn.scope.off(),Ia(null)};function Rm(n){return n.vnode.shapeFlag&4}let ho=!1;function Vv(n,t=!1,e=!1){t&&lu(t);const{props:i,children:s}=n.vnode,r=Rm(n);Ev(n,i,r,t),Av(n,s,e||t);const o=r?Gv(n,t):void 0;return t&&lu(!1),o}function Gv(n,t){const e=n.type;n.accessCache=Object.create(null),n.proxy=new Proxy(n.ctx,lv);const{setup:i}=e;if(i){Mi();const s=n.setupContext=i.length>1?Xv(n):null,r=Ao(n),o=wo(i,n,0,[n.props,s]),a=Tp(o);if(Ei(),r(),(a||n.sp)&&!to(n)&&rm(n),a){if(o.then(Qh,Qh),t)return o.then(l=>{tf(n,l)}).catch(l=>{dl(l,n,0)});n.asyncDep=o}else tf(n,o)}else Lm(n)}function tf(n,t,e){Xt(t)?n.type.__ssrInlineRender?n.ssrRender=t:n.render=t:oe(t)&&(n.setupState=Zp(t)),Lm(n)}function Lm(n,t,e){const i=n.type;n.render||(n.render=i.render||Yn);{const s=Ao(n);Mi();try{cv(n)}finally{Ei(),s()}}}const Wv={get(n,t){return $e(n,"get",""),n[t]}};function Xv(n){const t=e=>{n.exposed=e||{}};return{attrs:new Proxy(n.attrs,Wv),slots:n.slots,emit:n.emit,expose:t}}function _l(n){return n.exposed?n.exposeProxy||(n.exposeProxy=new Proxy(Zp(Vu(n.exposed)),{get(t,e){if(e in t)return t[e];if(e in eo)return eo[e](n)},has(t,e){return e in t||e in eo}})):n.proxy}function $v(n){return Xt(n)&&"__vccOpts"in n}const Pm=(n,t)=>N0(n,t,ho),jv="3.5.35";/**
* @vue/runtime-dom v3.5.35
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/let cu;const ef=typeof window<"u"&&window.trustedTypes;if(ef)try{cu=ef.createPolicy("vue",{createHTML:n=>n})}catch{}const Dm=cu?n=>cu.createHTML(n):n=>n,Yv="http://www.w3.org/2000/svg",qv="http://www.w3.org/1998/Math/MathML",fi=typeof document<"u"?document:null,nf=fi&&fi.createElement("template"),Kv={insert:(n,t,e)=>{t.insertBefore(n,e||null)},remove:n=>{const t=n.parentNode;t&&t.removeChild(n)},createElement:(n,t,e,i)=>{const s=t==="svg"?fi.createElementNS(Yv,n):t==="mathml"?fi.createElementNS(qv,n):e?fi.createElement(n,{is:e}):fi.createElement(n);return n==="select"&&i&&i.multiple!=null&&s.setAttribute("multiple",i.multiple),s},createText:n=>fi.createTextNode(n),createComment:n=>fi.createComment(n),setText:(n,t)=>{n.nodeValue=t},setElementText:(n,t)=>{n.textContent=t},parentNode:n=>n.parentNode,nextSibling:n=>n.nextSibling,querySelector:n=>fi.querySelector(n),setScopeId(n,t){n.setAttribute(t,"")},insertStaticContent(n,t,e,i,s,r){const o=e?e.previousSibling:t.lastChild;if(s&&(s===r||s.nextSibling))for(;t.insertBefore(s.cloneNode(!0),e),!(s===r||!(s=s.nextSibling)););else{nf.innerHTML=Dm(i==="svg"?`<svg>${n}</svg>`:i==="mathml"?`<math>${n}</math>`:n);const a=nf.content;if(i==="svg"||i==="mathml"){const l=a.firstChild;for(;l.firstChild;)a.appendChild(l.firstChild);a.removeChild(l)}t.insertBefore(a,e)}return[o?o.nextSibling:t.firstChild,e?e.previousSibling:t.lastChild]}},Zv=Symbol("_vtc");function Jv(n,t,e){const i=n[Zv];i&&(t=(t?[t,...i]:[...i]).join(" ")),t==null?n.removeAttribute("class"):e?n.setAttribute("class",t):n.className=t}const sf=Symbol("_vod"),Qv=Symbol("_vsh"),tx=Symbol(""),ex=/(?:^|;)\s*display\s*:/;function nx(n,t,e){const i=n.style,s=xe(e);let r=!1;if(e&&!s){if(t)if(xe(t))for(const o of t.split(";")){const a=o.slice(0,o.indexOf(":")).trim();e[a]==null&&Yr(i,a,"")}else for(const o in t)e[o]==null&&Yr(i,o,"");for(const o in e){o==="display"&&(r=!0);const a=e[o];a!=null?sx(n,o,!xe(t)&&t?t[o]:void 0,a)||Yr(i,o,a):Yr(i,o,"")}}else if(s){if(t!==e){const o=i[tx];o&&(e+=";"+o),i.cssText=e,r=ex.test(e)}}else t&&n.removeAttribute("style");sf in n&&(n[sf]=r?i.display:"",n[Qv]&&(i.display="none"))}const rf=/\s*!important$/;function Yr(n,t,e){if(kt(e))e.forEach(i=>Yr(n,t,i));else if(e==null&&(e=""),t.startsWith("--"))n.setProperty(t,e);else{const i=ix(n,t);rf.test(e)?n.setProperty(Us(i),e.replace(rf,""),"important"):n[i]=e}}const of=["Webkit","Moz","ms"],Ql={};function ix(n,t){const e=Ql[t];if(e)return e;let i=Pn(t);if(i!=="filter"&&i in n)return Ql[t]=i;i=Rp(i);for(let s=0;s<of.length;s++){const r=of[s]+i;if(r in n)return Ql[t]=r}return t}function sx(n,t,e,i){return n.tagName==="TEXTAREA"&&(t==="width"||t==="height")&&xe(i)&&e===i}const af="http://www.w3.org/1999/xlink";function lf(n,t,e,i,s,r=r0(t)){i&&t.startsWith("xlink:")?e==null?n.removeAttributeNS(af,t.slice(6,t.length)):n.setAttributeNS(af,t,e):e==null||r&&!Pp(e)?n.removeAttribute(t):n.setAttribute(t,r?"":bn(e)?String(e):e)}function cf(n,t,e,i,s){if(t==="innerHTML"||t==="textContent"){e!=null&&(n[t]=t==="innerHTML"?Dm(e):e);return}const r=n.tagName;if(t==="value"&&r!=="PROGRESS"&&!r.includes("-")){const a=r==="OPTION"?n.getAttribute("value")||"":n.value,l=e==null?n.type==="checkbox"?"on":"":String(e);(a!==l||!("_value"in n))&&(n.value=l),e==null&&n.removeAttribute(t),n._value=e;return}let o=!1;if(e===""||e==null){const a=typeof n[t];a==="boolean"?e=Pp(e):e==null&&a==="string"?(e="",o=!0):a==="number"&&(e=0,o=!0)}try{n[t]=e}catch{}o&&n.removeAttribute(s||t)}function ms(n,t,e,i){n.addEventListener(t,e,i)}function rx(n,t,e,i){n.removeEventListener(t,e,i)}const uf=Symbol("_vei");function ox(n,t,e,i,s=null){const r=n[uf]||(n[uf]={}),o=r[t];if(i&&o)o.value=i;else{const[a,l]=ax(t);if(i){const c=r[t]=ux(i,s);ms(n,a,c,l)}else o&&(rx(n,a,o,l),r[t]=void 0)}}const hf=/(?:Once|Passive|Capture)$/;function ax(n){let t;if(hf.test(n)){t={};let i;for(;i=n.match(hf);)n=n.slice(0,n.length-i[0].length),t[i[0].toLowerCase()]=!0}return[n[2]===":"?n.slice(3):Us(n.slice(2)),t]}let tc=0;const lx=Promise.resolve(),cx=()=>tc||(lx.then(()=>tc=0),tc=Date.now());function ux(n,t){const e=i=>{if(!i._vts)i._vts=Date.now();else if(i._vts<=e.attached)return;const s=e.value;if(kt(s)){const r=i.stopImmediatePropagation;i.stopImmediatePropagation=()=>{r.call(i),i._stopped=!0};const o=s.slice(),a=[i];for(let l=0;l<o.length&&!i._stopped;l++){const c=o[l];c&&On(c,t,5,a)}}else On(s,t,5,[i])};return e.value=n,e.attached=cx(),e}const ff=n=>n.charCodeAt(0)===111&&n.charCodeAt(1)===110&&n.charCodeAt(2)>96&&n.charCodeAt(2)<123,hx=(n,t,e,i,s,r)=>{const o=s==="svg";t==="class"?Jv(n,i,o):t==="style"?nx(n,e,i):il(t)?sl(t)||ox(n,t,e,i,r):(t[0]==="."?(t=t.slice(1),!0):t[0]==="^"?(t=t.slice(1),!1):fx(n,t,i,o))?(cf(n,t,i),!n.tagName.includes("-")&&(t==="value"||t==="checked"||t==="selected")&&lf(n,t,i,o,r,t!=="value")):n._isVueCE&&(dx(n,t)||n._def.__asyncLoader&&(/[A-Z]/.test(t)||!xe(i)))?cf(n,Pn(t),i,r,t):(t==="true-value"?n._trueValue=i:t==="false-value"&&(n._falseValue=i),lf(n,t,i,o))};function fx(n,t,e,i){if(i)return!!(t==="innerHTML"||t==="textContent"||t in n&&ff(t)&&Xt(e));if(t==="spellcheck"||t==="draggable"||t==="translate"||t==="autocorrect"||t==="sandbox"&&n.tagName==="IFRAME"||t==="form"||t==="list"&&n.tagName==="INPUT"||t==="type"&&n.tagName==="TEXTAREA")return!1;if(t==="width"||t==="height"){const s=n.tagName;if(s==="IMG"||s==="VIDEO"||s==="CANVAS"||s==="SOURCE")return!1}return ff(t)&&xe(e)?!1:t in n}function dx(n,t){const e=n._def.props;if(!e)return!1;const i=Pn(t);return Array.isArray(e)?e.some(s=>Pn(s)===i):Object.keys(e).some(s=>Pn(s)===i)}const Ua=n=>{const t=n.props["onUpdate:modelValue"]||!1;return kt(t)?e=>Sa(t,e):t};function px(n){n.target.composing=!0}function df(n){const t=n.target;t.composing&&(t.composing=!1,t.dispatchEvent(new Event("input")))}const dr=Symbol("_assign");function pf(n,t,e){return t&&(n=n.trim()),e&&(n=ll(n)),n}const Fi={created(n,{modifiers:{lazy:t,trim:e,number:i}},s){n[dr]=Ua(s);const r=i||s.props&&s.props.type==="number";ms(n,t?"change":"input",o=>{o.target.composing||n[dr](pf(n.value,e,r))}),(e||r)&&ms(n,"change",()=>{n.value=pf(n.value,e,r)}),t||(ms(n,"compositionstart",px),ms(n,"compositionend",df),ms(n,"change",df))},mounted(n,{value:t}){n.value=t??""},beforeUpdate(n,{value:t,oldValue:e,modifiers:{lazy:i,trim:s,number:r}},o){if(n[dr]=Ua(o),n.composing)return;const a=(r||n.type==="number")&&!/^0\d/.test(n.value)?ll(n.value):n.value,l=t??"";if(a===l)return;const c=n.getRootNode();(c instanceof Document||c instanceof ShadowRoot)&&c.activeElement===n&&n.type!=="range"&&(i&&t===e||s&&n.value.trim()===l)||(n.value=l)}},mx={deep:!0,created(n,{value:t,modifiers:{number:e}},i){const s=rl(t);ms(n,"change",()=>{const r=Array.prototype.filter.call(n.options,o=>o.selected).map(o=>e?ll(Na(o)):Na(o));n[dr](n.multiple?s?new Set(r):r:r[0]),n._assigning=!0,Gu(()=>{n._assigning=!1})}),n[dr]=Ua(i)},mounted(n,{value:t}){mf(n,t)},beforeUpdate(n,t,e){n[dr]=Ua(e)},updated(n,{value:t}){n._assigning||mf(n,t)}};function mf(n,t){const e=n.multiple,i=kt(t);if(!(e&&!i&&!rl(t))){for(let s=0,r=n.options.length;s<r;s++){const o=n.options[s],a=Na(o);if(e)if(i){const l=typeof a;l==="string"||l==="number"?o.selected=t.some(c=>String(c)===String(a)):o.selected=a0(t,a)>-1}else o.selected=t.has(a);else if(bo(Na(o),t)){n.selectedIndex!==s&&(n.selectedIndex=s);return}}!e&&n.selectedIndex!==-1&&(n.selectedIndex=-1)}}function Na(n){return"_value"in n?n._value:n.value}const gx=Ye({patchProp:hx},Kv);let gf;function _x(){return gf||(gf=Rv(gx))}const vx=(...n)=>{const t=_x().createApp(...n),{mount:e}=t;return t.mount=i=>{const s=Sx(i);if(!s)return;const r=t._component;!Xt(r)&&!r.render&&!r.template&&(r.template=s.innerHTML),s.nodeType===1&&(s.textContent="");const o=e(s,!1,xx(s));return s instanceof Element&&(s.removeAttribute("v-cloak"),s.setAttribute("data-v-app","")),o},t};function xx(n){if(n instanceof SVGElement)return"svg";if(typeof MathMLElement=="function"&&n instanceof MathMLElement)return"mathml"}function Sx(n){return xe(n)?document.querySelector(n):n}/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */let Im;const vl=n=>Im=n,Um=Symbol();function uu(n){return n&&typeof n=="object"&&Object.prototype.toString.call(n)==="[object Object]"&&typeof n.toJSON!="function"}var io;(function(n){n.direct="direct",n.patchObject="patch object",n.patchFunction="patch function"})(io||(io={}));function yx(){const n=Np(!0),t=n.run(()=>te({}));let e=[],i=[];const s=Vu({install(r){vl(s),s._a=r,r.provide(Um,s),r.config.globalProperties.$pinia=s,i.forEach(o=>e.push(o)),i=[]},use(r){return this._a?e.push(r):i.push(r),this},_p:e,_a:null,_e:n,_s:new Map,state:t});return s}const Nm=()=>{};function _f(n,t,e,i=Nm){n.push(t);const s=()=>{const r=n.indexOf(t);r>-1&&(n.splice(r,1),i())};return!e&&Op()&&l0(s),s}function Bs(n,...t){n.slice().forEach(e=>{e(...t)})}const Mx=n=>n(),vf=Symbol(),ec=Symbol();function hu(n,t){n instanceof Map&&t instanceof Map?t.forEach((e,i)=>n.set(i,e)):n instanceof Set&&t instanceof Set&&t.forEach(n.add,n);for(const e in t){if(!t.hasOwnProperty(e))continue;const i=t[e],s=n[e];uu(s)&&uu(i)&&n.hasOwnProperty(e)&&!Se(i)&&!xi(i)?n[e]=hu(s,i):n[e]=i}return n}const Ex=Symbol();function bx(n){return!uu(n)||!n.hasOwnProperty(Ex)}const{assign:ki}=Object;function wx(n){return!!(Se(n)&&n.effect)}function Tx(n,t,e,i){const{state:s,actions:r,getters:o}=t,a=e.state.value[n];let l;function c(){a||(e.state.value[n]=s?s():{});const u=P0(e.state.value[n]);return ki(u,r,Object.keys(o||{}).reduce((h,f)=>(h[f]=Vu(Pm(()=>{vl(e);const p=e._s.get(n);return o[f].call(p,p)})),h),{}))}return l=Om(n,c,t,e,i,!0),l}function Om(n,t,e={},i,s,r){let o;const a=ki({actions:{}},e),l={deep:!0};let c,u,h=[],f=[],p;const _=i.state.value[n];!r&&!_&&(i.state.value[n]={});let g;function d(D){let V;c=u=!1,typeof D=="function"?(D(i.state.value[n]),V={type:io.patchFunction,storeId:n,events:p}):(hu(i.state.value[n],D),V={type:io.patchObject,payload:D,storeId:n,events:p});const y=g=Symbol();Gu().then(()=>{g===y&&(c=!0)}),u=!0,Bs(h,V,i.state.value[n])}const m=r?function(){const{state:V}=e,y=V?V():{};this.$patch(A=>{ki(A,y)})}:Nm;function E(){o.stop(),h=[],f=[],i._s.delete(n)}const S=(D,V="")=>{if(vf in D)return D[ec]=V,D;const y=function(){vl(i);const A=Array.from(arguments),lt=[],ht=[];function N(q){lt.push(q)}function it(q){ht.push(q)}Bs(f,{args:A,name:y[ec],store:L,after:N,onError:it});let G;try{G=D.apply(this&&this.$id===n?this:L,A)}catch(q){throw Bs(ht,q),q}return G instanceof Promise?G.then(q=>(Bs(lt,q),q)).catch(q=>(Bs(ht,q),Promise.reject(q))):(Bs(lt,G),G)};return y[vf]=!0,y[ec]=V,y},b={_p:i,$id:n,$onAction:_f.bind(null,f),$patch:d,$reset:m,$subscribe(D,V={}){const y=_f(h,D,V.detached,()=>A()),A=o.run(()=>qn(()=>i.state.value[n],lt=>{(V.flush==="sync"?u:c)&&D({storeId:n,type:io.direct,events:p},lt)},ki({},l,V)));return y},$dispose:E},L=hl(b);i._s.set(n,L);const T=(i._a&&i._a.runWithContext||Mx)(()=>i._e.run(()=>(o=Np()).run(()=>t({action:S}))));for(const D in T){const V=T[D];if(Se(V)&&!wx(V)||xi(V))r||(_&&bx(V)&&(Se(V)?V.value=_[D]:hu(V,_[D])),i.state.value[n][D]=V);else if(typeof V=="function"){const y=S(V,D);T[D]=y,a.actions[D]=V}}return ki(L,T),ki(Qt(L),T),Object.defineProperty(L,"$state",{get:()=>i.state.value[n],set:D=>{d(V=>{ki(V,D)})}}),i._p.forEach(D=>{ki(L,o.run(()=>D({store:L,app:i._a,pinia:i,options:a})))}),_&&r&&e.hydrate&&e.hydrate(L.$state,_),c=!0,u=!0,L}/*! #__NO_SIDE_EFFECTS__ */function Ax(n,t,e){let i,s;const r=typeof t=="function";i=n,s=r?e:t;function o(a,l){const c=G0();return a=a||(c?Jr(Um,null):null),a&&vl(a),a=Im,a._s.has(i)||(r?Om(i,t,s,a):Tx(i,s,a)),a._s.get(i)}return o.$id=i,o}const ln=()=>new Map,fu=n=>{const t=ln();return n.forEach((e,i)=>{t.set(i,e)}),t},ti=(n,t,e)=>{let i=n.get(t);return i===void 0&&n.set(t,i=e()),i},Cx=(n,t)=>{const e=[];for(const[i,s]of n)e.push(t(s,i));return e},Rx=(n,t)=>{for(const[e,i]of n)if(t(i,e))return!0;return!1},Ki=()=>new Set,nc=n=>n[n.length-1],Lx=(n,t)=>{for(let e=0;e<t.length;e++)n.push(t[e])},wi=Array.from,Ku=(n,t)=>{for(let e=0;e<n.length;e++)if(!t(n[e],e,n))return!1;return!0},Fm=(n,t)=>{for(let e=0;e<n.length;e++)if(t(n[e],e,n))return!0;return!1},Px=(n,t)=>{const e=new Array(n);for(let i=0;i<n;i++)e[i]=t(i,e);return e},xl=Array.isArray;class Dx{constructor(){this._observers=ln()}on(t,e){return ti(this._observers,t,Ki).add(e),e}once(t,e){const i=(...s)=>{this.off(t,i),e(...s)};this.on(t,i)}off(t,e){const i=this._observers.get(t);i!==void 0&&(i.delete(e),i.size===0&&this._observers.delete(t))}emit(t,e){return wi((this._observers.get(t)||ln()).values()).forEach(i=>i(...e))}destroy(){this._observers=ln()}}class km{constructor(){this._observers=ln()}on(t,e){ti(this._observers,t,Ki).add(e)}once(t,e){const i=(...s)=>{this.off(t,i),e(...s)};this.on(t,i)}off(t,e){const i=this._observers.get(t);i!==void 0&&(i.delete(e),i.size===0&&this._observers.delete(t))}emit(t,e){return wi((this._observers.get(t)||ln()).values()).forEach(i=>i(...e))}destroy(){this._observers=ln()}}const Fn=Math.floor,Ma=Math.abs,Zu=(n,t)=>n<t?n:t,Ns=(n,t)=>n>t?n:t,Ix=Math.pow,Bm=n=>n!==0?n<0:1/n<0,xf=1,Sf=2,ic=4,sc=8,fo=32,Si=64,mn=128,Sl=31,du=63,Es=127,Ux=2147483647,Oa=Number.MAX_SAFE_INTEGER,yf=Number.MIN_SAFE_INTEGER,Nx=Number.isInteger||(n=>typeof n=="number"&&isFinite(n)&&Fn(n)===n),zm=String.fromCharCode,Ox=n=>n.toLowerCase(),Fx=/^\s*/g,kx=n=>n.replace(Fx,""),Bx=/([A-Z])/g,Mf=(n,t)=>kx(n.replace(Bx,e=>`${t}${Ox(e)}`)),zx=n=>{const t=unescape(encodeURIComponent(n)),e=t.length,i=new Uint8Array(e);for(let s=0;s<e;s++)i[s]=t.codePointAt(s);return i},po=typeof TextEncoder<"u"?new TextEncoder:null,Hx=n=>po.encode(n),Vx=po?Hx:zx;let so=typeof TextDecoder>"u"?null:new TextDecoder("utf-8",{fatal:!0,ignoreBOM:!0});so&&so.decode(new Uint8Array).length===1&&(so=null);const Gx=(n,t)=>Px(t,()=>n).join("");class Co{constructor(){this.cpos=0,this.cbuf=new Uint8Array(100),this.bufs=[]}}const We=()=>new Co,Ju=n=>{let t=n.cpos;for(let e=0;e<n.bufs.length;e++)t+=n.bufs[e].length;return t},_e=n=>{const t=new Uint8Array(Ju(n));let e=0;for(let i=0;i<n.bufs.length;i++){const s=n.bufs[i];t.set(s,e),e+=s.length}return t.set(new Uint8Array(n.cbuf.buffer,0,n.cpos),e),t},Wx=(n,t)=>{const e=n.cbuf.length;e-n.cpos<t&&(n.bufs.push(new Uint8Array(n.cbuf.buffer,0,n.cpos)),n.cbuf=new Uint8Array(Ns(e,t)*2),n.cpos=0)},Ie=(n,t)=>{const e=n.cbuf.length;n.cpos===e&&(n.bufs.push(n.cbuf),n.cbuf=new Uint8Array(e*2),n.cpos=0),n.cbuf[n.cpos++]=t},pu=Ie,Nt=(n,t)=>{for(;t>Es;)Ie(n,mn|Es&t),t=Fn(t/128);Ie(n,Es&t)},Qu=(n,t)=>{const e=Bm(t);for(e&&(t=-t),Ie(n,(t>du?mn:0)|(e?Si:0)|du&t),t=Fn(t/64);t>0;)Ie(n,(t>Es?mn:0)|Es&t),t=Fn(t/128)},mu=new Uint8Array(3e4),Xx=mu.length/3,$x=(n,t)=>{if(t.length<Xx){const e=po.encodeInto(t,mu).written||0;Nt(n,e);for(let i=0;i<e;i++)Ie(n,mu[i])}else Ee(n,Vx(t))},jx=(n,t)=>{const e=unescape(encodeURIComponent(t)),i=e.length;Nt(n,i);for(let s=0;s<i;s++)Ie(n,e.codePointAt(s))},bs=po&&po.encodeInto?$x:jx,yl=(n,t)=>{const e=n.cbuf.length,i=n.cpos,s=Zu(e-i,t.length),r=t.length-s;n.cbuf.set(t.subarray(0,s),i),n.cpos+=s,r>0&&(n.bufs.push(n.cbuf),n.cbuf=new Uint8Array(Ns(e*2,r)),n.cbuf.set(t.subarray(s)),n.cpos=r)},Ee=(n,t)=>{Nt(n,t.byteLength),yl(n,t)},th=(n,t)=>{Wx(n,t);const e=new DataView(n.cbuf.buffer,n.cpos,t);return n.cpos+=t,e},Yx=(n,t)=>th(n,4).setFloat32(0,t,!1),qx=(n,t)=>th(n,8).setFloat64(0,t,!1),Kx=(n,t)=>th(n,8).setBigInt64(0,t,!1),Ef=new DataView(new ArrayBuffer(4)),Zx=n=>(Ef.setFloat32(0,n),Ef.getFloat32(0)===n),mo=(n,t)=>{switch(typeof t){case"string":Ie(n,119),bs(n,t);break;case"number":Nx(t)&&Ma(t)<=Ux?(Ie(n,125),Qu(n,t)):Zx(t)?(Ie(n,124),Yx(n,t)):(Ie(n,123),qx(n,t));break;case"bigint":Ie(n,122),Kx(n,t);break;case"object":if(t===null)Ie(n,126);else if(xl(t)){Ie(n,117),Nt(n,t.length);for(let e=0;e<t.length;e++)mo(n,t[e])}else if(t instanceof Uint8Array)Ie(n,116),Ee(n,t);else{Ie(n,118);const e=Object.keys(t);Nt(n,e.length);for(let i=0;i<e.length;i++){const s=e[i];bs(n,s),mo(n,t[s])}}break;case"boolean":Ie(n,t?120:121);break;default:Ie(n,127)}};class bf extends Co{constructor(t){super(),this.w=t,this.s=null,this.count=0}write(t){this.s===t?this.count++:(this.count>0&&Nt(this,this.count-1),this.count=1,this.w(this,t),this.s=t)}}const wf=n=>{n.count>0&&(Qu(n.encoder,n.count===1?n.s:-n.s),n.count>1&&Nt(n.encoder,n.count-2))};class Ea{constructor(){this.encoder=new Co,this.s=0,this.count=0}write(t){this.s===t?this.count++:(wf(this),this.count=1,this.s=t)}toUint8Array(){return wf(this),_e(this.encoder)}}const Tf=n=>{if(n.count>0){const t=n.diff*2+(n.count===1?0:1);Qu(n.encoder,t),n.count>1&&Nt(n.encoder,n.count-2)}};class rc{constructor(){this.encoder=new Co,this.s=0,this.count=0,this.diff=0}write(t){this.diff===t-this.s?(this.s=t,this.count++):(Tf(this),this.count=1,this.diff=t-this.s,this.s=t)}toUint8Array(){return Tf(this),_e(this.encoder)}}class Jx{constructor(){this.sarr=[],this.s="",this.lensE=new Ea}write(t){this.s+=t,this.s.length>19&&(this.sarr.push(this.s),this.s=""),this.lensE.write(t.length)}toUint8Array(){const t=new Co;return this.sarr.push(this.s),this.s="",bs(t,this.sarr.join("")),yl(t,this.lensE.toUint8Array()),_e(t)}}const Zn=n=>new Error(n),Un=()=>{throw Zn("Method unimplemented")},wn=()=>{throw Zn("Unexpected case")},Hm=Zn("Unexpected end of array"),Vm=Zn("Integer out of Range");class Ml{constructor(t){this.arr=t,this.pos=0}}const ts=n=>new Ml(n),Qx=n=>n.pos!==n.arr.length,tS=(n,t)=>{const e=new Uint8Array(n.arr.buffer,n.pos+n.arr.byteOffset,t);return n.pos+=t,e},Ge=n=>tS(n,zt(n)),Er=n=>n.arr[n.pos++],zt=n=>{let t=0,e=1;const i=n.arr.length;for(;n.pos<i;){const s=n.arr[n.pos++];if(t=t+(s&Es)*e,e*=128,s<mn)return t;if(t>Oa)throw Vm}throw Hm},eh=n=>{let t=n.arr[n.pos++],e=t&du,i=64;const s=(t&Si)>0?-1:1;if(!(t&mn))return s*e;const r=n.arr.length;for(;n.pos<r;){if(t=n.arr[n.pos++],e=e+(t&Es)*i,i*=128,t<mn)return s*e;if(e>Oa)throw Vm}throw Hm},eS=n=>{let t=zt(n);if(t===0)return"";{let e=String.fromCodePoint(Er(n));if(--t<100)for(;t--;)e+=String.fromCodePoint(Er(n));else for(;t>0;){const i=t<1e4?t:1e4,s=n.arr.subarray(n.pos,n.pos+i);n.pos+=i,e+=String.fromCodePoint.apply(null,s),t-=i}return decodeURIComponent(escape(e))}},nS=n=>so.decode(Ge(n)),$i=so?nS:eS,nh=(n,t)=>{const e=new DataView(n.arr.buffer,n.arr.byteOffset+n.pos,t);return n.pos+=t,e},iS=n=>nh(n,4).getFloat32(0,!1),sS=n=>nh(n,8).getFloat64(0,!1),rS=n=>nh(n,8).getBigInt64(0,!1),oS=[n=>{},n=>null,eh,iS,sS,rS,n=>!1,n=>!0,$i,n=>{const t=zt(n),e={};for(let i=0;i<t;i++){const s=$i(n);e[s]=go(n)}return e},n=>{const t=zt(n),e=[];for(let i=0;i<t;i++)e.push(go(n));return e},Ge],go=n=>oS[127-Er(n)](n);class Af extends Ml{constructor(t,e){super(t),this.reader=e,this.s=null,this.count=0}read(){return this.count===0&&(this.s=this.reader(this),Qx(this)?this.count=zt(this)+1:this.count=-1),this.count--,this.s}}class ba extends Ml{constructor(t){super(t),this.s=0,this.count=0}read(){if(this.count===0){this.s=eh(this);const t=Bm(this.s);this.count=1,t&&(this.s=-this.s,this.count=zt(this)+2)}return this.count--,this.s}}class oc extends Ml{constructor(t){super(t),this.s=0,this.count=0,this.diff=0}read(){if(this.count===0){const t=eh(this),e=t&1;this.diff=Fn(t/2),this.count=1,e&&(this.count=zt(this)+2)}return this.s+=this.diff,this.count--,this.s}}class aS{constructor(t){this.decoder=new ba(t),this.str=$i(this.decoder),this.spos=0}read(){const t=this.spos+this.decoder.read(),e=this.str.slice(this.spos,t);return this.spos=t,e}}const lS=crypto.getRandomValues.bind(crypto),Gm=()=>lS(new Uint32Array(1))[0],cS="10000000-1000-4000-8000"+-1e11,uS=()=>cS.replace(/[018]/g,n=>(n^Gm()&15>>n/4).toString(16)),As=Date.now,Cf=n=>new Promise(n);Promise.all.bind(Promise);const Rf=n=>n===void 0?null:n;class hS{constructor(){this.map=new Map}setItem(t,e){this.map.set(t,e)}getItem(t){return this.map.get(t)}}let Wm=new hS,ih=!0;try{typeof localStorage<"u"&&localStorage&&(Wm=localStorage,ih=!1)}catch{}const Xm=Wm,fS=n=>ih||addEventListener("storage",n),dS=n=>ih||removeEventListener("storage",n),_o=Symbol("Equality"),$m=(n,t)=>{var e;return n===t||!!((e=n==null?void 0:n[_o])!=null&&e.call(n,t))||!1},pS=n=>typeof n=="object",mS=Object.assign,gS=Object.keys,_S=(n,t)=>{for(const e in n)t(n[e],e)},vS=(n,t)=>{const e=[];for(const i in n)e.push(t(n[i],i));return e},Fa=n=>gS(n).length,xS=n=>{for(const t in n)return!1;return!0},Ro=(n,t)=>{for(const e in n)if(!t(n[e],e))return!1;return!0},sh=(n,t)=>Object.prototype.hasOwnProperty.call(n,t),SS=(n,t)=>n===t||Fa(n)===Fa(t)&&Ro(n,(e,i)=>(e!==void 0||sh(t,i))&&$m(t[i],e)),yS=Object.freeze,jm=n=>{for(const t in n){const e=n[t];(typeof e=="object"||typeof e=="function")&&jm(n[t])}return yS(n)},rh=(n,t,e=0)=>{try{for(;e<n.length;e++)n[e](...t)}finally{e<n.length&&rh(n,t,e+1)}},MS=n=>n,pr=(n,t)=>{if(n===t)return!0;if(n==null||t==null||n.constructor!==t.constructor&&(n.constructor||Object)!==(t.constructor||Object))return!1;if(n[_o]!=null)return n[_o](t);switch(n.constructor){case ArrayBuffer:n=new Uint8Array(n),t=new Uint8Array(t);case Uint8Array:{if(n.byteLength!==t.byteLength)return!1;for(let e=0;e<n.length;e++)if(n[e]!==t[e])return!1;break}case Set:{if(n.size!==t.size)return!1;for(const e of n)if(!t.has(e))return!1;break}case Map:{if(n.size!==t.size)return!1;for(const e of n.keys())if(!t.has(e)||!pr(n.get(e),t.get(e)))return!1;break}case void 0:case Object:if(Fa(n)!==Fa(t))return!1;for(const e in n)if(!sh(n,e)||!pr(n[e],t[e]))return!1;break;case Array:if(n.length!==t.length)return!1;for(let e=0;e<n.length;e++)if(!pr(n[e],t[e]))return!1;break;default:return!1}return!0},ES=(n,t)=>t.includes(n);var Ym={};const Zi=typeof process<"u"&&process.release&&/node|io\.js/.test(process.release.name)&&Object.prototype.toString.call(typeof process<"u"?process:0)==="[object process]",qm=typeof window<"u"&&typeof document<"u"&&!Zi;let Bn;const bS=()=>{if(Bn===void 0)if(Zi){Bn=ln();const n=process.argv;let t=null;for(let e=0;e<n.length;e++){const i=n[e];i[0]==="-"?(t!==null&&Bn.set(t,""),t=i):t!==null&&(Bn.set(t,i),t=null)}t!==null&&Bn.set(t,"")}else typeof location=="object"?(Bn=ln(),(location.search||"?").slice(1).split("&").forEach(n=>{if(n.length!==0){const[t,e]=n.split("=");Bn.set(`--${Mf(t,"-")}`,e),Bn.set(`-${Mf(t,"-")}`,e)}})):Bn=ln();return Bn},gu=n=>bS().has(n),ka=n=>Rf(Zi?Ym[n.toUpperCase().replaceAll("-","_")]:Xm.getItem(n)),Km=n=>gu("--"+n)||ka(n)!==null,wS=Km("production"),TS=Zi&&ES(Ym.FORCE_COLOR,["true","1","2"]),AS=TS||!gu("--no-colors")&&!Km("no-color")&&(!Zi||process.stdout.isTTY)&&(!Zi||gu("--color")||ka("COLORTERM")!==null||(ka("TERM")||"").includes("color")),Zm=n=>new Uint8Array(n),CS=(n,t,e)=>new Uint8Array(n,t,e),RS=n=>new Uint8Array(n),LS=n=>{let t="";for(let e=0;e<n.byteLength;e++)t+=zm(n[e]);return btoa(t)},PS=n=>Buffer.from(n.buffer,n.byteOffset,n.byteLength).toString("base64"),DS=n=>{const t=atob(n),e=Zm(t.length);for(let i=0;i<t.length;i++)e[i]=t.charCodeAt(i);return e},IS=n=>{const t=Buffer.from(n,"base64");return CS(t.buffer,t.byteOffset,t.byteLength)},US=qm?LS:PS,NS=qm?DS:IS,OS=n=>{const t=Zm(n.byteLength);return t.set(n),t};class FS{constructor(t,e){this.left=t,this.right=e}}const si=(n,t)=>new FS(n,t),Lf=n=>n.next()>=.5,ac=(n,t,e)=>Fn(n.next()*(e+1-t)+t),Jm=(n,t,e)=>Fn(n.next()*(e+1-t)+t),oh=(n,t,e)=>Jm(n,t,e),kS=n=>zm(oh(n,97,122)),BS=(n,t=0,e=20)=>{const i=oh(n,t,e);let s="";for(let r=0;r<i;r++)s+=kS(n);return s},lc=(n,t)=>t[oh(n,0,t.length-1)],zS=Symbol("0schema");class HS{constructor(){this._rerrs=[]}extend(t,e,i,s=null){this._rerrs.push({path:t,expected:e,has:i,message:s})}toString(){const t=[];for(let e=this._rerrs.length-1;e>0;e--){const i=this._rerrs[e];t.push(Gx(" ",(this._rerrs.length-e)*2)+`${i.path!=null?`[${i.path}] `:""}${i.has} doesn't match ${i.expected}. ${i.message}`)}return t.join(`
`)}}const _u=(n,t)=>n===t?!0:n==null||t==null||n.constructor!==t.constructor?!1:n[_o]?$m(n,t):xl(n)?Ku(n,e=>Fm(t,i=>_u(e,i))):pS(n)?Ro(n,(e,i)=>_u(e,t[i])):!1;class qe{extends(t){let[e,i]=[this.shape,t.shape];return this.constructor._dilutes&&([i,e]=[e,i]),_u(e,i)}equals(t){return this.constructor===t.constructor&&pr(this.shape,t.shape)}[zS](){return!0}[_o](t){return this.equals(t)}validate(t){return this.check(t)}check(t,e){Un()}get nullable(){return Dr(this,Al)}get optional(){return new eg(this)}cast(t){return Pf(t,this),t}expect(t){return Pf(t,this),t}}zo(qe,"_dilutes",!1);class ah extends qe{constructor(t,e){super(),this.shape=t,this._c=e}check(t,e=void 0){const i=(t==null?void 0:t.constructor)===this.shape&&(this._c==null||this._c(t));return!i&&(e==null||e.extend(null,this.shape.name,t==null?void 0:t.constructor.name,(t==null?void 0:t.constructor)!==this.shape?"Constructor match failed":"Check failed")),i}}const we=(n,t=null)=>new ah(n,t);we(ah);class lh extends qe{constructor(t){super(),this.shape=t}check(t,e){const i=this.shape(t);return!i&&(e==null||e.extend(null,"custom prop",t==null?void 0:t.constructor.name,"failed to check custom prop")),i}}const Ne=n=>new lh(n);we(lh);class El extends qe{constructor(t){super(),this.shape=t}check(t,e){const i=this.shape.some(s=>s===t);return!i&&(e==null||e.extend(null,this.shape.join(" | "),t.toString())),i}}const bl=(...n)=>new El(n),Qm=we(El),VS=RegExp.escape||(n=>n.replace(/[().|&,$^[\]]/g,t=>"\\"+t)),tg=n=>{if(br.check(n))return[VS(n)];if(Qm.check(n))return n.shape.map(t=>t+"");if(ug.check(n))return["[+-]?\\d+.?\\d*"];if(hg.check(n))return[".*"];if(za.check(n))return n.shape.map(tg).flat(1);wn()};class GS extends qe{constructor(t){super(),this.shape=t,this._r=new RegExp("^"+t.map(tg).map(e=>`(${e.join("|")})`).join("")+"$")}check(t,e){const i=this._r.exec(t)!=null;return!i&&(e==null||e.extend(null,this._r.toString(),t.toString(),"String doesn't match string template.")),i}}we(GS);const WS=Symbol("optional");class eg extends qe{constructor(t){super(),this.shape=t}check(t,e){const i=t===void 0||this.shape.check(t);return!i&&(e==null||e.extend(null,"undefined (optional)","()")),i}get[WS](){return!0}}const XS=we(eg);class $S extends qe{check(t,e){return e==null||e.extend(null,"never",typeof t),!1}}we($S);const nl=class nl extends qe{constructor(t,e=!1){super(),this.shape=t,this._isPartial=e}get partial(){return new nl(this.shape,!0)}check(t,e){return t==null?(e==null||e.extend(null,"object","null"),!1):Ro(this.shape,(i,s)=>{const r=this._isPartial&&!sh(t,s)||i.check(t[s],e);return!r&&(e==null||e.extend(s.toString(),i.toString(),typeof t[s],"Object property does not match")),r})}};zo(nl,"_dilutes",!0);let Ba=nl;const jS=n=>new Ba(n),YS=we(Ba),qS=Ne(n=>n!=null&&(n.constructor===Object||n.constructor==null));class ng extends qe{constructor(t,e){super(),this.shape={keys:t,values:e}}check(t,e){return t!=null&&Ro(t,(i,s)=>{const r=this.shape.keys.check(s,e);return!r&&(e==null||e.extend(s+"","Record",typeof t,r?"Key doesn't match schema":"Value doesn't match value")),r&&this.shape.values.check(i,e)})}}const ig=(n,t)=>new ng(n,t),KS=we(ng);class sg extends qe{constructor(t){super(),this.shape=t}check(t,e){return t!=null&&Ro(this.shape,(i,s)=>{const r=i.check(t[s],e);return!r&&(e==null||e.extend(s.toString(),"Tuple",typeof i)),r})}}const ZS=(...n)=>new sg(n);we(sg);class rg extends qe{constructor(t){super(),this.shape=t.length===1?t[0]:new wl(t)}check(t,e){const i=xl(t)&&Ku(t,s=>this.shape.check(s));return!i&&(e==null||e.extend(null,"Array","")),i}}const og=(...n)=>new rg(n),JS=we(rg),QS=Ne(n=>xl(n));class ag extends qe{constructor(t,e){super(),this.shape=t,this._c=e}check(t,e){const i=t instanceof this.shape&&(this._c==null||this._c(t));return!i&&(e==null||e.extend(null,this.shape.name,t==null?void 0:t.constructor.name)),i}}const ty=(n,t=null)=>new ag(n,t);we(ag);const ey=ty(qe);class ny extends qe{constructor(t){super(),this.len=t.length-1,this.args=ZS(...t.slice(-1)),this.res=t[this.len]}check(t,e){const i=t.constructor===Function&&t.length<=this.len;return!i&&(e==null||e.extend(null,"function",typeof t)),i}}const iy=we(ny),sy=Ne(n=>typeof n=="function");class ry extends qe{constructor(t){super(),this.shape=t}check(t,e){const i=Ku(this.shape,s=>s.check(t,e));return!i&&(e==null||e.extend(null,"Intersectinon",typeof t)),i}}we(ry,n=>n.shape.length>0);class wl extends qe{constructor(t){super(),this.shape=t}check(t,e){const i=Fm(this.shape,s=>s.check(t,e));return e==null||e.extend(null,"Union",typeof t),i}}zo(wl,"_dilutes",!0);const Dr=(...n)=>n.findIndex(t=>za.check(t))>=0?Dr(...n.map(t=>vo(t)).map(t=>za.check(t)?t.shape:[t]).flat(1)):n.length===1?n[0]:new wl(n),za=we(wl),lg=()=>!0,Ha=Ne(lg),oy=we(lh,n=>n.shape===lg),ch=Ne(n=>typeof n=="bigint"),ay=Ne(n=>n===ch),cg=Ne(n=>typeof n=="symbol");Ne(n=>n===cg);const mr=Ne(n=>typeof n=="number"),ug=Ne(n=>n===mr),br=Ne(n=>typeof n=="string"),hg=Ne(n=>n===br),Tl=Ne(n=>typeof n=="boolean"),ly=Ne(n=>n===Tl),fg=bl(void 0);we(El,n=>n.shape.length===1&&n.shape[0]===void 0);bl(void 0);const Al=bl(null),cy=we(El,n=>n.shape.length===1&&n.shape[0]===null);we(Uint8Array);we(ah,n=>n.shape===Uint8Array);const uy=Dr(mr,br,Al,fg,ch,Tl,cg);(()=>{const n=og(Ha),t=ig(br,Ha),e=Dr(mr,br,Al,Tl,n,t);return n.shape=e,t.shape.values=e,e})();const vo=n=>{if(ey.check(n))return n;if(qS.check(n)){const t={};for(const e in n)t[e]=vo(n[e]);return jS(t)}else{if(QS.check(n))return Dr(...n.map(vo));if(uy.check(n))return bl(n);if(sy.check(n))return we(n)}wn()},Pf=wS?()=>{}:(n,t)=>{const e=new HS;if(!t.check(n,e))throw Zn(`Expected value to be of type ${t.constructor.name}.
${e.toString()}`)};class hy{constructor(t){this.patterns=[],this.$state=t}if(t,e){return this.patterns.push({if:vo(t),h:e}),this}else(t){return this.if(Ha,t)}done(){return(t,e)=>{for(let i=0;i<this.patterns.length;i++){const s=this.patterns[i];if(s.if.check(t))return s.h(t,e)}throw Zn("Unhandled pattern")}}}const fy=n=>new hy(n),dg=fy(Ha).if(ug,(n,t)=>ac(t,yf,Oa)).if(hg,(n,t)=>BS(t)).if(ly,(n,t)=>Lf(t)).if(ay,(n,t)=>BigInt(ac(t,yf,Oa))).if(za,(n,t)=>zs(t,lc(t,n.shape))).if(YS,(n,t)=>{const e={};for(const i in n.shape){let s=n.shape[i];if(XS.check(s)){if(Lf(t))continue;s=s.shape}e[i]=dg(s,t)}return e}).if(JS,(n,t)=>{const e=[],i=Jm(t,0,42);for(let s=0;s<i;s++)e.push(zs(t,n.shape));return e}).if(Qm,(n,t)=>lc(t,n.shape)).if(cy,(n,t)=>null).if(iy,(n,t)=>{const e=zs(t,n.res);return()=>e}).if(oy,(n,t)=>zs(t,lc(t,[mr,br,Al,fg,ch,Tl,og(mr),ig(Dr("a","b","c"),mr)]))).if(KS,(n,t)=>{const e={},i=ac(t,0,3);for(let s=0;s<i;s++){const r=zs(t,n.shape.keys),o=zs(t,n.shape.values);e[r]=o}return e}).done(),zs=(n,t)=>dg(vo(t),n),Cl=typeof document<"u"?document:{};Ne(n=>n.nodeType===_y);typeof DOMParser<"u"&&new DOMParser;Ne(n=>n.nodeType===py);Ne(n=>n.nodeType===my);const dy=n=>Cx(n,(t,e)=>`${e}:${t};`).join(""),py=Cl.ELEMENT_NODE,my=Cl.TEXT_NODE,gy=Cl.DOCUMENT_NODE,_y=Cl.DOCUMENT_FRAGMENT_NODE;Ne(n=>n.nodeType===gy);const Ri=Symbol,pg=Ri(),mg=Ri(),vy=Ri(),xy=Ri(),Sy=Ri(),gg=Ri(),yy=Ri(),uh=Ri(),My=Ri(),Ey=n=>{var s;n.length===1&&((s=n[0])==null?void 0:s.constructor)===Function&&(n=n[0]());const t=[],e=[];let i=0;for(;i<n.length;i++){const r=n[i];if(r===void 0)break;if(r.constructor===String||r.constructor===Number)t.push(r);else if(r.constructor===Object)break}for(i>0&&e.push(t.join(""));i<n.length;i++){const r=n[i];r instanceof Symbol||e.push(r)}return e},by={[pg]:si("font-weight","bold"),[mg]:si("font-weight","normal"),[vy]:si("color","blue"),[Sy]:si("color","green"),[xy]:si("color","grey"),[gg]:si("color","red"),[yy]:si("color","purple"),[uh]:si("color","orange"),[My]:si("color","black")},wy=n=>{var o;n.length===1&&((o=n[0])==null?void 0:o.constructor)===Function&&(n=n[0]());const t=[],e=[],i=ln();let s=[],r=0;for(;r<n.length;r++){const a=n[r],l=by[a];if(l!==void 0)i.set(l.left,l.right);else{if(a===void 0)break;if(a.constructor===String||a.constructor===Number){const c=dy(i);r>0||c.length>0?(t.push("%c"+a),e.push(c)):t.push(a)}else break}}for(r>0&&(s=e,s.unshift(t.join("")));r<n.length;r++){const a=n[r];a instanceof Symbol||s.push(a)}return s},_g=AS?wy:Ey,Ty=(...n)=>{console.log(..._g(n)),vg.forEach(t=>t.print(n))},Ay=(...n)=>{console.warn(..._g(n)),n.unshift(uh),vg.forEach(t=>t.print(n))},vg=Ki(),xg=n=>({[Symbol.iterator](){return this},next:n}),Cy=(n,t)=>xg(()=>{let e;do e=n.next();while(!e.done&&!t(e.value));return e}),cc=(n,t)=>xg(()=>{const{done:e,value:i}=n.next();return{done:e,value:e?void 0:t(i)}});class Rl{constructor(t,e){this.clock=t,this.len=e}}class Lo{constructor(){this.clients=new Map}}const Sg=(n,t,e)=>t.clients.forEach((i,s)=>{const r=n.doc.store.clients.get(s);if(r!=null){const o=r[r.length-1],a=o.id.clock+o.length;for(let l=0,c=i[l];l<i.length&&c.clock<a;c=i[++l])Ig(n,r,c.clock,c.len,e)}}),Ry=(n,t)=>{let e=0,i=n.length-1;for(;e<=i;){const s=Fn((e+i)/2),r=n[s],o=r.clock;if(o<=t){if(t<o+r.len)return s;e=s+1}else i=s-1}return null},yg=(n,t)=>{const e=n.clients.get(t.client);return e!==void 0&&Ry(e,t.clock)!==null},hh=n=>{n.clients.forEach(t=>{t.sort((s,r)=>s.clock-r.clock);let e,i;for(e=1,i=1;e<t.length;e++){const s=t[i-1],r=t[e];s.clock+s.len>=r.clock?t[i-1]=new Rl(s.clock,Ns(s.len,r.clock+r.len-s.clock)):(i<e&&(t[i]=r),i++)}t.length=i})},Ly=n=>{const t=new Lo;for(let e=0;e<n.length;e++)n[e].clients.forEach((i,s)=>{if(!t.clients.has(s)){const r=i.slice();for(let o=e+1;o<n.length;o++)Lx(r,n[o].clients.get(s)||[]);t.clients.set(s,r)}});return hh(t),t},Va=(n,t,e,i)=>{ti(n.clients,t,()=>[]).push(new Rl(e,i))},Py=()=>new Lo,Dy=n=>{const t=Py();return n.clients.forEach((e,i)=>{const s=[];for(let r=0;r<e.length;r++){const o=e[r];if(o.deleted){const a=o.id.clock;let l=o.length;if(r+1<e.length)for(let c=e[r+1];r+1<e.length&&c.deleted;c=e[++r+1])l+=c.length;s.push(new Rl(a,l))}}s.length>0&&t.clients.set(i,s)}),t},Ir=(n,t)=>{Nt(n.restEncoder,t.clients.size),wi(t.clients.entries()).sort((e,i)=>i[0]-e[0]).forEach(([e,i])=>{n.resetDsCurVal(),Nt(n.restEncoder,e);const s=i.length;Nt(n.restEncoder,s);for(let r=0;r<s;r++){const o=i[r];n.writeDsClock(o.clock),n.writeDsLen(o.len)}})},fh=n=>{const t=new Lo,e=zt(n.restDecoder);for(let i=0;i<e;i++){n.resetDsCurVal();const s=zt(n.restDecoder),r=zt(n.restDecoder);if(r>0){const o=ti(t.clients,s,()=>[]);for(let a=0;a<r;a++)o.push(new Rl(n.readDsClock(),n.readDsLen()))}}return t},Df=(n,t,e)=>{const i=new Lo,s=zt(n.restDecoder);for(let r=0;r<s;r++){n.resetDsCurVal();const o=zt(n.restDecoder),a=zt(n.restDecoder),l=e.clients.get(o)||[],c=Ue(e,o);for(let u=0;u<a;u++){const h=n.readDsClock(),f=h+n.readDsLen();if(h<c){c<f&&Va(i,o,c,f-c);let p=Jn(l,h),_=l[p];for(!_.deleted&&_.id.clock<h&&(l.splice(p+1,0,qa(t,_,h-_.id.clock)),p++);p<l.length&&(_=l[p++],_.id.clock<f);)_.deleted||(f<_.id.clock+_.length&&l.splice(p,0,qa(t,_,f-_.id.clock)),_.delete(t))}else Va(i,o,h,f-h)}}if(i.clients.size>0){const r=new Cs;return Nt(r.restEncoder,0),Ir(r,i),r.toUint8Array()}return null},Mg=Gm;class Ur extends Dx{constructor({guid:t=uS(),collectionid:e=null,gc:i=!0,gcFilter:s=()=>!0,meta:r=null,autoLoad:o=!1,shouldLoad:a=!0}={}){super(),this.gc=i,this.gcFilter=s,this.clientID=Mg(),this.guid=t,this.collectionid=e,this.share=new Map,this.store=new Pg,this._transaction=null,this._transactionCleanups=[],this.subdocs=new Set,this._item=null,this.shouldLoad=a,this.autoLoad=o,this.meta=r,this.isLoaded=!1,this.isSynced=!1,this.isDestroyed=!1,this.whenLoaded=Cf(c=>{this.on("load",()=>{this.isLoaded=!0,c(this)})});const l=()=>Cf(c=>{const u=h=>{(h===void 0||h===!0)&&(this.off("sync",u),c())};this.on("sync",u)});this.on("sync",c=>{c===!1&&this.isSynced&&(this.whenSynced=l()),this.isSynced=c===void 0||c===!0,this.isSynced&&!this.isLoaded&&this.emit("load",[this])}),this.whenSynced=l()}load(){const t=this._item;t!==null&&!this.shouldLoad&&fe(t.parent.doc,e=>{e.subdocsLoaded.add(this)},null,!0),this.shouldLoad=!0}getSubdocs(){return this.subdocs}getSubdocGuids(){return new Set(wi(this.subdocs).map(t=>t.guid))}transact(t,e=null){return fe(this,t,e)}get(t,e=ke){const i=ti(this.share,t,()=>{const r=new e;return r._integrate(this,null),r}),s=i.constructor;if(e!==ke&&s!==e)if(s===ke){const r=new e;r._map=i._map,i._map.forEach(o=>{for(;o!==null;o=o.left)o.parent=r}),r._start=i._start;for(let o=r._start;o!==null;o=o.right)o.parent=r;return r._length=i._length,this.share.set(t,r),r._integrate(this,null),r}else throw new Error(`Type with the name ${t} has already been defined with a different constructor`);return i}getArray(t=""){return this.get(t,_r)}getText(t=""){return this.get(t,Tr)}getMap(t=""){return this.get(t,on)}getXmlElement(t=""){return this.get(t,Ar)}getXmlFragment(t=""){return this.get(t,Rs)}toJSON(){const t={};return this.share.forEach((e,i)=>{t[i]=e.toJSON()}),t}destroy(){this.isDestroyed=!0,wi(this.subdocs).forEach(e=>e.destroy());const t=this._item;if(t!==null){this._item=null;const e=t.content;e.doc=new Ur({guid:this.guid,...e.opts,shouldLoad:!1}),e.doc._item=t,fe(t.parent.doc,i=>{const s=e.doc;t.deleted||i.subdocsAdded.add(s),i.subdocsRemoved.add(this)},null,!0)}this.emit("destroyed",[!0]),this.emit("destroy",[this]),super.destroy()}}class Eg{constructor(t){this.restDecoder=t}resetDsCurVal(){}readDsClock(){return zt(this.restDecoder)}readDsLen(){return zt(this.restDecoder)}}class bg extends Eg{readLeftID(){return Zt(zt(this.restDecoder),zt(this.restDecoder))}readRightID(){return Zt(zt(this.restDecoder),zt(this.restDecoder))}readClient(){return zt(this.restDecoder)}readInfo(){return Er(this.restDecoder)}readString(){return $i(this.restDecoder)}readParentInfo(){return zt(this.restDecoder)===1}readTypeRef(){return zt(this.restDecoder)}readLen(){return zt(this.restDecoder)}readAny(){return go(this.restDecoder)}readBuf(){return OS(Ge(this.restDecoder))}readJSON(){return JSON.parse($i(this.restDecoder))}readKey(){return $i(this.restDecoder)}}class Iy{constructor(t){this.dsCurrVal=0,this.restDecoder=t}resetDsCurVal(){this.dsCurrVal=0}readDsClock(){return this.dsCurrVal+=zt(this.restDecoder),this.dsCurrVal}readDsLen(){const t=zt(this.restDecoder)+1;return this.dsCurrVal+=t,t}}class wr extends Iy{constructor(t){super(t),this.keys=[],zt(t),this.keyClockDecoder=new oc(Ge(t)),this.clientDecoder=new ba(Ge(t)),this.leftClockDecoder=new oc(Ge(t)),this.rightClockDecoder=new oc(Ge(t)),this.infoDecoder=new Af(Ge(t),Er),this.stringDecoder=new aS(Ge(t)),this.parentInfoDecoder=new Af(Ge(t),Er),this.typeRefDecoder=new ba(Ge(t)),this.lenDecoder=new ba(Ge(t))}readLeftID(){return new gr(this.clientDecoder.read(),this.leftClockDecoder.read())}readRightID(){return new gr(this.clientDecoder.read(),this.rightClockDecoder.read())}readClient(){return this.clientDecoder.read()}readInfo(){return this.infoDecoder.read()}readString(){return this.stringDecoder.read()}readParentInfo(){return this.parentInfoDecoder.read()===1}readTypeRef(){return this.typeRefDecoder.read()}readLen(){return this.lenDecoder.read()}readAny(){return go(this.restDecoder)}readBuf(){return Ge(this.restDecoder)}readJSON(){return go(this.restDecoder)}readKey(){const t=this.keyClockDecoder.read();if(t<this.keys.length)return this.keys[t];{const e=this.stringDecoder.read();return this.keys.push(e),e}}}class wg{constructor(){this.restEncoder=We()}toUint8Array(){return _e(this.restEncoder)}resetDsCurVal(){}writeDsClock(t){Nt(this.restEncoder,t)}writeDsLen(t){Nt(this.restEncoder,t)}}class Po extends wg{writeLeftID(t){Nt(this.restEncoder,t.client),Nt(this.restEncoder,t.clock)}writeRightID(t){Nt(this.restEncoder,t.client),Nt(this.restEncoder,t.clock)}writeClient(t){Nt(this.restEncoder,t)}writeInfo(t){pu(this.restEncoder,t)}writeString(t){bs(this.restEncoder,t)}writeParentInfo(t){Nt(this.restEncoder,t?1:0)}writeTypeRef(t){Nt(this.restEncoder,t)}writeLen(t){Nt(this.restEncoder,t)}writeAny(t){mo(this.restEncoder,t)}writeBuf(t){Ee(this.restEncoder,t)}writeJSON(t){bs(this.restEncoder,JSON.stringify(t))}writeKey(t){bs(this.restEncoder,t)}}class Tg{constructor(){this.restEncoder=We(),this.dsCurrVal=0}toUint8Array(){return _e(this.restEncoder)}resetDsCurVal(){this.dsCurrVal=0}writeDsClock(t){const e=t-this.dsCurrVal;this.dsCurrVal=t,Nt(this.restEncoder,e)}writeDsLen(t){t===0&&wn(),Nt(this.restEncoder,t-1),this.dsCurrVal+=t}}class Cs extends Tg{constructor(){super(),this.keyMap=new Map,this.keyClock=0,this.keyClockEncoder=new rc,this.clientEncoder=new Ea,this.leftClockEncoder=new rc,this.rightClockEncoder=new rc,this.infoEncoder=new bf(pu),this.stringEncoder=new Jx,this.parentInfoEncoder=new bf(pu),this.typeRefEncoder=new Ea,this.lenEncoder=new Ea}toUint8Array(){const t=We();return Nt(t,0),Ee(t,this.keyClockEncoder.toUint8Array()),Ee(t,this.clientEncoder.toUint8Array()),Ee(t,this.leftClockEncoder.toUint8Array()),Ee(t,this.rightClockEncoder.toUint8Array()),Ee(t,_e(this.infoEncoder)),Ee(t,this.stringEncoder.toUint8Array()),Ee(t,_e(this.parentInfoEncoder)),Ee(t,this.typeRefEncoder.toUint8Array()),Ee(t,this.lenEncoder.toUint8Array()),yl(t,_e(this.restEncoder)),_e(t)}writeLeftID(t){this.clientEncoder.write(t.client),this.leftClockEncoder.write(t.clock)}writeRightID(t){this.clientEncoder.write(t.client),this.rightClockEncoder.write(t.clock)}writeClient(t){this.clientEncoder.write(t)}writeInfo(t){this.infoEncoder.write(t)}writeString(t){this.stringEncoder.write(t)}writeParentInfo(t){this.parentInfoEncoder.write(t?1:0)}writeTypeRef(t){this.typeRefEncoder.write(t)}writeLen(t){this.lenEncoder.write(t)}writeAny(t){mo(this.restEncoder,t)}writeBuf(t){Ee(this.restEncoder,t)}writeJSON(t){mo(this.restEncoder,t)}writeKey(t){const e=this.keyMap.get(t);e===void 0?(this.keyClockEncoder.write(this.keyClock++),this.stringEncoder.write(t)):this.keyClockEncoder.write(e)}}const Uy=(n,t,e,i)=>{i=Ns(i,t[0].id.clock);const s=Jn(t,i);Nt(n.restEncoder,t.length-s),n.writeClient(e),Nt(n.restEncoder,i);const r=t[s];r.write(n,i-r.id.clock);for(let o=s+1;o<t.length;o++)t[o].write(n,0)},dh=(n,t,e)=>{const i=new Map;e.forEach((s,r)=>{Ue(t,r)>s&&i.set(r,s)}),Ll(t).forEach((s,r)=>{e.has(r)||i.set(r,0)}),Nt(n.restEncoder,i.size),wi(i.entries()).sort((s,r)=>r[0]-s[0]).forEach(([s,r])=>{Uy(n,t.clients.get(s),s,r)})},Ny=(n,t)=>{const e=ln(),i=zt(n.restDecoder);for(let s=0;s<i;s++){const r=zt(n.restDecoder),o=new Array(r),a=n.readClient();let l=zt(n.restDecoder);e.set(a,{i:0,refs:o});for(let c=0;c<r;c++){const u=n.readInfo();switch(Sl&u){case 0:{const h=n.readLen();o[c]=new xn(Zt(a,l),h),l+=h;break}case 10:{const h=zt(n.restDecoder);o[c]=new Sn(Zt(a,l),h),l+=h;break}default:{const h=(u&(Si|mn))===0,f=new Ae(Zt(a,l),null,(u&mn)===mn?n.readLeftID():null,null,(u&Si)===Si?n.readRightID():null,h?n.readParentInfo()?t.get(n.readString()):n.readLeftID():null,h&&(u&fo)===fo?n.readString():null,Jg(n,u));o[c]=f,l+=f.length}}}}return e},Oy=(n,t,e)=>{const i=[];let s=wi(e.keys()).sort((p,_)=>p-_);if(s.length===0)return null;const r=()=>{if(s.length===0)return null;let p=e.get(s[s.length-1]);for(;p.refs.length===p.i;)if(s.pop(),s.length>0)p=e.get(s[s.length-1]);else return null;return p};let o=r();if(o===null)return null;const a=new Pg,l=new Map,c=(p,_)=>{const g=l.get(p);(g==null||g>_)&&l.set(p,_)};let u=o.refs[o.i++];const h=new Map,f=()=>{for(const p of i){const _=p.id.client,g=e.get(_);g?(g.i--,a.clients.set(_,g.refs.slice(g.i)),e.delete(_),g.i=0,g.refs=[]):a.clients.set(_,[p]),s=s.filter(d=>d!==_)}i.length=0};for(;;){if(u.constructor!==Sn){const _=ti(h,u.id.client,()=>Ue(t,u.id.client))-u.id.clock;if(_<0)i.push(u),c(u.id.client,u.id.clock-1),f();else{const g=u.getMissing(n,t);if(g!==null){i.push(u);const d=e.get(g)||{refs:[],i:0};if(d.refs.length===d.i)c(g,Ue(t,g)),f();else{u=d.refs[d.i++];continue}}else(_===0||_<u.length)&&(u.integrate(n,_),h.set(u.id.client,u.id.clock+u.length))}}if(i.length>0)u=i.pop();else if(o!==null&&o.i<o.refs.length)u=o.refs[o.i++];else{if(o=r(),o===null)break;u=o.refs[o.i++]}}if(a.clients.size>0){const p=new Cs;return dh(p,a,new Map),Nt(p.restEncoder,0),{missing:l,update:p.toUint8Array()}}return null},Fy=(n,t)=>dh(n,t.doc.store,t.beforeState),ky=(n,t,e,i=new wr(n))=>fe(t,s=>{s.local=!1;let r=!1;const o=s.doc,a=o.store,l=Ny(i,o),c=Oy(s,a,l),u=a.pendingStructs;if(u){for(const[f,p]of u.missing)if(p<Ue(a,f)){r=!0;break}if(c){for(const[f,p]of c.missing){const _=u.missing.get(f);(_==null||_>p)&&u.missing.set(f,p)}u.update=Ga([u.update,c.update])}}else a.pendingStructs=c;const h=Df(i,s,a);if(a.pendingDs){const f=new wr(ts(a.pendingDs));zt(f.restDecoder);const p=Df(f,s,a);h&&p?a.pendingDs=Ga([h,p]):a.pendingDs=h||p}else a.pendingDs=h;if(r){const f=a.pendingStructs.update;a.pendingStructs=null,Ag(s.doc,f)}},e,!1),Ag=(n,t,e,i=wr)=>{const s=ts(t);ky(s,n,e,new i(s))},By=(n,t,e)=>Ag(n,t,e,bg),zy=(n,t,e=new Map)=>{dh(n,t.store,e),Ir(n,Dy(t.store))},Hy=(n,t=new Uint8Array([0]),e=new Cs)=>{const i=Cg(t);zy(e,n,i);const s=[e.toUint8Array()];if(n.store.pendingDs&&s.push(n.store.pendingDs),n.store.pendingStructs&&s.push(iM(n.store.pendingStructs.update,t)),s.length>1){if(e.constructor===Po)return eM(s.map((r,o)=>o===0?r:rM(r)));if(e.constructor===Cs)return Ga(s)}return s[0]},Vy=(n,t)=>Hy(n,t,new Po),Gy=n=>{const t=new Map,e=zt(n.restDecoder);for(let i=0;i<e;i++){const s=zt(n.restDecoder),r=zt(n.restDecoder);t.set(s,r)}return t},Cg=n=>Gy(new Eg(ts(n))),Rg=(n,t)=>(Nt(n.restEncoder,t.size),wi(t.entries()).sort((e,i)=>i[0]-e[0]).forEach(([e,i])=>{Nt(n.restEncoder,e),Nt(n.restEncoder,i)}),n),Wy=(n,t)=>Rg(n,Ll(t.store)),Xy=(n,t=new Tg)=>(n instanceof Map?Rg(t,n):Wy(t,n),t.toUint8Array()),$y=n=>Xy(n,new wg);class jy{constructor(){this.l=[]}}const If=()=>new jy,Uf=(n,t)=>n.l.push(t),Nf=(n,t)=>{const e=n.l,i=e.length;n.l=e.filter(s=>t!==s),i===n.l.length&&console.error("[yjs] Tried to remove event handler that doesn't exist.")},Lg=(n,t,e)=>rh(n.l,[t,e]);class gr{constructor(t,e){this.client=t,this.clock=e}}const Wo=(n,t)=>n===t||n!==null&&t!==null&&n.client===t.client&&n.clock===t.clock,Zt=(n,t)=>new gr(n,t),Yy=n=>{for(const[t,e]of n.doc.share.entries())if(e===n)return t;throw wn()},or=(n,t)=>t===void 0?!n.deleted:t.sv.has(n.id.client)&&(t.sv.get(n.id.client)||0)>n.id.clock&&!yg(t.ds,n.id),vu=(n,t)=>{const e=ti(n.meta,vu,Ki),i=n.doc.store;e.has(t)||(t.sv.forEach((s,r)=>{s<Ue(i,r)&&Ji(n,Zt(r,s))}),Sg(n,t.ds,s=>{}),e.add(t))};class Pg{constructor(){this.clients=new Map,this.pendingStructs=null,this.pendingDs=null}}const Ll=n=>{const t=new Map;return n.clients.forEach((e,i)=>{const s=e[e.length-1];t.set(i,s.id.clock+s.length)}),t},Ue=(n,t)=>{const e=n.clients.get(t);if(e===void 0)return 0;const i=e[e.length-1];return i.id.clock+i.length},Dg=(n,t)=>{let e=n.clients.get(t.id.client);if(e===void 0)e=[],n.clients.set(t.id.client,e);else{const i=e[e.length-1];if(i.id.clock+i.length!==t.id.clock)throw wn()}e.push(t)},Jn=(n,t)=>{let e=0,i=n.length-1,s=n[i],r=s.id.clock;if(r===t)return i;let o=Fn(t/(r+s.length-1)*i);for(;e<=i;){if(s=n[o],r=s.id.clock,r<=t){if(t<r+s.length)return o;e=o+1}else i=o-1;o=Fn((e+i)/2)}throw wn()},qy=(n,t)=>{const e=n.clients.get(t.client);return e[Jn(e,t.clock)]},uc=qy,xu=(n,t,e)=>{const i=Jn(t,e),s=t[i];return s.id.clock<e&&s instanceof Ae?(t.splice(i+1,0,qa(n,s,e-s.id.clock)),i+1):i},Ji=(n,t)=>{const e=n.doc.store.clients.get(t.client);return e[xu(n,e,t.clock)]},Of=(n,t,e)=>{const i=t.clients.get(e.client),s=Jn(i,e.clock),r=i[s];return e.clock!==r.id.clock+r.length-1&&r.constructor!==xn&&i.splice(s+1,0,qa(n,r,e.clock-r.id.clock+1)),r},Ky=(n,t,e)=>{const i=n.clients.get(t.id.client);i[Jn(i,t.id.clock)]=e},Ig=(n,t,e,i,s)=>{if(i===0)return;const r=e+i;let o=xu(n,t,e),a;do a=t[o++],r<a.id.clock+a.length&&xu(n,t,r),s(a);while(o<t.length&&t[o].id.clock<r)};class Zy{constructor(t,e,i){this.doc=t,this.deleteSet=new Lo,this.beforeState=Ll(t.store),this.afterState=new Map,this.changed=new Map,this.changedParentTypes=new Map,this._mergeStructs=[],this.origin=e,this.meta=new Map,this.local=i,this.subdocsAdded=new Set,this.subdocsRemoved=new Set,this.subdocsLoaded=new Set,this._needFormattingCleanup=!1}}const Ff=(n,t)=>t.deleteSet.clients.size===0&&!Rx(t.afterState,(e,i)=>t.beforeState.get(i)!==e)?!1:(hh(t.deleteSet),Fy(n,t),Ir(n,t.deleteSet),!0),kf=(n,t,e)=>{const i=t._item;(i===null||i.id.clock<(n.beforeState.get(i.id.client)||0)&&!i.deleted)&&ti(n.changed,t,Ki).add(e)},wa=(n,t)=>{let e=n[t],i=n[t-1],s=t;for(;s>0;e=i,i=n[--s-1]){if(i.deleted===e.deleted&&i.constructor===e.constructor&&i.mergeWith(e)){e instanceof Ae&&e.parentSub!==null&&e.parent._map.get(e.parentSub)===e&&e.parent._map.set(e.parentSub,i);continue}break}const r=t-s;return r&&n.splice(t+1-r,r),r},Jy=(n,t,e)=>{for(const[i,s]of n.clients.entries()){const r=t.clients.get(i);for(let o=s.length-1;o>=0;o--){const a=s[o],l=a.clock+a.len;for(let c=Jn(r,a.clock),u=r[c];c<r.length&&u.id.clock<l;u=r[++c]){const h=r[c];if(a.clock+a.len<=h.id.clock)break;h instanceof Ae&&h.deleted&&!h.keep&&e(h)&&h.gc(t,!1)}}}},Qy=(n,t)=>{n.clients.forEach((e,i)=>{const s=t.clients.get(i);for(let r=e.length-1;r>=0;r--){const o=e[r],a=Zu(s.length-1,1+Jn(s,o.clock+o.len-1));for(let l=a,c=s[l];l>0&&c.id.clock>=o.clock;c=s[l])l-=1+wa(s,l)}})},Ug=(n,t)=>{if(t<n.length){const e=n[t],i=e.doc,s=i.store,r=e.deleteSet,o=e._mergeStructs;try{hh(r),e.afterState=Ll(e.doc.store),i.emit("beforeObserverCalls",[e,i]);const a=[];e.changed.forEach((l,c)=>a.push(()=>{(c._item===null||!c._item.deleted)&&c._callObserver(e,l)})),a.push(()=>{e.changedParentTypes.forEach((l,c)=>{c._dEH.l.length>0&&(c._item===null||!c._item.deleted)&&(l=l.filter(u=>u.target._item===null||!u.target._item.deleted),l.forEach(u=>{u.currentTarget=c,u._path=null}),l.sort((u,h)=>u.path.length-h.path.length),a.push(()=>{Lg(c._dEH,l,e)}))}),a.push(()=>i.emit("afterTransaction",[e,i])),a.push(()=>{e._needFormattingCleanup&&xM(e)})}),rh(a,[])}finally{i.gc&&Jy(r,s,i.gcFilter),Qy(r,s),e.afterState.forEach((u,h)=>{const f=e.beforeState.get(h)||0;if(f!==u){const p=s.clients.get(h),_=Ns(Jn(p,f),1);for(let g=p.length-1;g>=_;)g-=1+wa(p,g)}});for(let u=o.length-1;u>=0;u--){const{client:h,clock:f}=o[u].id,p=s.clients.get(h),_=Jn(p,f);_+1<p.length&&wa(p,_+1)>1||_>0&&wa(p,_)}if(!e.local&&e.afterState.get(i.clientID)!==e.beforeState.get(i.clientID)&&(Ty(uh,pg,"[yjs] ",mg,gg,"Changed the client-id because another client seems to be using it."),i.clientID=Mg()),i.emit("afterTransactionCleanup",[e,i]),i._observers.has("update")){const u=new Po;Ff(u,e)&&i.emit("update",[u.toUint8Array(),e.origin,i,e])}if(i._observers.has("updateV2")){const u=new Cs;Ff(u,e)&&i.emit("updateV2",[u.toUint8Array(),e.origin,i,e])}const{subdocsAdded:a,subdocsLoaded:l,subdocsRemoved:c}=e;(a.size>0||c.size>0||l.size>0)&&(a.forEach(u=>{u.clientID=i.clientID,u.collectionid==null&&(u.collectionid=i.collectionid),i.subdocs.add(u)}),c.forEach(u=>i.subdocs.delete(u)),i.emit("subdocs",[{loaded:l,added:a,removed:c},i,e]),c.forEach(u=>u.destroy())),n.length<=t+1?(i._transactionCleanups=[],i.emit("afterAllTransactions",[i,n])):Ug(n,t+1)}}},fe=(n,t,e=null,i=!0)=>{const s=n._transactionCleanups;let r=!1,o=null;n._transaction===null&&(r=!0,n._transaction=new Zy(n,e,i),s.push(n._transaction),s.length===1&&n.emit("beforeAllTransactions",[n]),n.emit("beforeTransaction",[n._transaction,n]));try{o=t(n._transaction)}finally{if(r){const a=n._transaction===s[0];n._transaction=null,a&&Ug(s,0)}}return o};function*tM(n){const t=zt(n.restDecoder);for(let e=0;e<t;e++){const i=zt(n.restDecoder),s=n.readClient();let r=zt(n.restDecoder);for(let o=0;o<i;o++){const a=n.readInfo();if(a===10){const l=zt(n.restDecoder);yield new Sn(Zt(s,r),l),r+=l}else if(Sl&a){const l=(a&(Si|mn))===0,c=new Ae(Zt(s,r),null,(a&mn)===mn?n.readLeftID():null,null,(a&Si)===Si?n.readRightID():null,l?n.readParentInfo()?n.readString():n.readLeftID():null,l&&(a&fo)===fo?n.readString():null,Jg(n,a));yield c,r+=c.length}else{const l=n.readLen();yield new xn(Zt(s,r),l),r+=l}}}}class ph{constructor(t,e){this.gen=tM(t),this.curr=null,this.done=!1,this.filterSkips=e,this.next()}next(){do this.curr=this.gen.next().value||null;while(this.filterSkips&&this.curr!==null&&this.curr.constructor===Sn);return this.curr}}class mh{constructor(t){this.currClient=0,this.startClock=0,this.written=0,this.encoder=t,this.clientStructs=[]}}const eM=n=>Ga(n,bg,Po),nM=(n,t)=>{if(n.constructor===xn){const{client:e,clock:i}=n.id;return new xn(Zt(e,i+t),n.length-t)}else if(n.constructor===Sn){const{client:e,clock:i}=n.id;return new Sn(Zt(e,i+t),n.length-t)}else{const e=n,{client:i,clock:s}=e.id;return new Ae(Zt(i,s+t),null,Zt(i,s+t-1),null,e.rightOrigin,e.parent,e.parentSub,e.content.splice(t))}},Ga=(n,t=wr,e=Cs)=>{if(n.length===1)return n[0];const i=n.map(u=>new t(ts(u)));let s=i.map(u=>new ph(u,!0)),r=null;const o=new e,a=new mh(o);for(;s=s.filter(f=>f.curr!==null),s.sort((f,p)=>{if(f.curr.id.client===p.curr.id.client){const _=f.curr.id.clock-p.curr.id.clock;return _===0?f.curr.constructor===p.curr.constructor?0:f.curr.constructor===Sn?1:-1:_}else return p.curr.id.client-f.curr.id.client}),s.length!==0;){const u=s[0],h=u.curr.id.client;if(r!==null){let f=u.curr,p=!1;for(;f!==null&&f.id.clock+f.length<=r.struct.id.clock+r.struct.length&&f.id.client>=r.struct.id.client;)f=u.next(),p=!0;if(f===null||f.id.client!==h||p&&f.id.clock>r.struct.id.clock+r.struct.length)continue;if(h!==r.struct.id.client)Hi(a,r.struct,r.offset),r={struct:f,offset:0},u.next();else if(r.struct.id.clock+r.struct.length<f.id.clock)if(r.struct.constructor===Sn)r.struct.length=f.id.clock+f.length-r.struct.id.clock;else{Hi(a,r.struct,r.offset);const _=f.id.clock-r.struct.id.clock-r.struct.length;r={struct:new Sn(Zt(h,r.struct.id.clock+r.struct.length),_),offset:0}}else{const _=r.struct.id.clock+r.struct.length-f.id.clock;_>0&&(r.struct.constructor===Sn?r.struct.length-=_:f=nM(f,_)),r.struct.mergeWith(f)||(Hi(a,r.struct,r.offset),r={struct:f,offset:0},u.next())}}else r={struct:u.curr,offset:0},u.next();for(let f=u.curr;f!==null&&f.id.client===h&&f.id.clock===r.struct.id.clock+r.struct.length&&f.constructor!==Sn;f=u.next())Hi(a,r.struct,r.offset),r={struct:f,offset:0}}r!==null&&(Hi(a,r.struct,r.offset),r=null),gh(a);const l=i.map(u=>fh(u)),c=Ly(l);return Ir(o,c),o.toUint8Array()},iM=(n,t,e=wr,i=Cs)=>{const s=Cg(t),r=new i,o=new mh(r),a=new e(ts(n)),l=new ph(a,!1);for(;l.curr;){const u=l.curr,h=u.id.client,f=s.get(h)||0;if(l.curr.constructor===Sn){l.next();continue}if(u.id.clock+u.length>f)for(Hi(o,u,Ns(f-u.id.clock,0)),l.next();l.curr&&l.curr.id.client===h;)Hi(o,l.curr,0),l.next();else for(;l.curr&&l.curr.id.client===h&&l.curr.id.clock+l.curr.length<=f;)l.next()}gh(o);const c=fh(a);return Ir(r,c),r.toUint8Array()},Ng=n=>{n.written>0&&(n.clientStructs.push({written:n.written,restEncoder:_e(n.encoder.restEncoder)}),n.encoder.restEncoder=We(),n.written=0)},Hi=(n,t,e)=>{n.written>0&&n.currClient!==t.id.client&&Ng(n),n.written===0&&(n.currClient=t.id.client,n.encoder.writeClient(t.id.client),Nt(n.encoder.restEncoder,t.id.clock+e)),t.write(n.encoder,e),n.written++},gh=n=>{Ng(n);const t=n.encoder.restEncoder;Nt(t,n.clientStructs.length);for(let e=0;e<n.clientStructs.length;e++){const i=n.clientStructs[e];Nt(t,i.written),yl(t,i.restEncoder)}},sM=(n,t,e,i)=>{const s=new e(ts(n)),r=new ph(s,!1),o=new i,a=new mh(o);for(let c=r.curr;c!==null;c=r.next())Hi(a,t(c),0);gh(a);const l=fh(s);return Ir(o,l),o.toUint8Array()},rM=n=>sM(n,MS,wr,Po),Bf="You must not compute changes after the event-handler fired.";class Pl{constructor(t,e){this.target=t,this.currentTarget=t,this.transaction=e,this._changes=null,this._keys=null,this._delta=null,this._path=null}get path(){return this._path||(this._path=oM(this.currentTarget,this.target))}deletes(t){return yg(this.transaction.deleteSet,t.id)}get keys(){if(this._keys===null){if(this.transaction.doc._transactionCleanups.length===0)throw Zn(Bf);const t=new Map,e=this.target;this.transaction.changed.get(e).forEach(s=>{if(s!==null){const r=e._map.get(s);let o,a;if(this.adds(r)){let l=r.left;for(;l!==null&&this.adds(l);)l=l.left;if(this.deletes(r))if(l!==null&&this.deletes(l))o="delete",a=nc(l.content.getContent());else return;else l!==null&&this.deletes(l)?(o="update",a=nc(l.content.getContent())):(o="add",a=void 0)}else if(this.deletes(r))o="delete",a=nc(r.content.getContent());else return;t.set(s,{action:o,oldValue:a})}}),this._keys=t}return this._keys}get delta(){return this.changes.delta}adds(t){return t.id.clock>=(this.transaction.beforeState.get(t.id.client)||0)}get changes(){let t=this._changes;if(t===null){if(this.transaction.doc._transactionCleanups.length===0)throw Zn(Bf);const e=this.target,i=Ki(),s=Ki(),r=[];if(t={added:i,deleted:s,delta:r,keys:this.keys},this.transaction.changed.get(e).has(null)){let a=null;const l=()=>{a&&r.push(a)};for(let c=e._start;c!==null;c=c.right)c.deleted?this.deletes(c)&&!this.adds(c)&&((a===null||a.delete===void 0)&&(l(),a={delete:0}),a.delete+=c.length,s.add(c)):this.adds(c)?((a===null||a.insert===void 0)&&(l(),a={insert:[]}),a.insert=a.insert.concat(c.content.getContent()),i.add(c)):((a===null||a.retain===void 0)&&(l(),a={retain:0}),a.retain+=c.length);a!==null&&a.retain===void 0&&l()}this._changes=t}return t}}const oM=(n,t)=>{const e=[];for(;t._item!==null&&t!==n;){if(t._item.parentSub!==null)e.unshift(t._item.parentSub);else{let i=0,s=t._item.parent._start;for(;s!==t._item&&s!==null;)!s.deleted&&s.countable&&(i+=s.length),s=s.right;e.unshift(i)}t=t._item.parent}return e},je=()=>{Ay("Invalid access: Add Yjs type to a document before reading data.")},Og=80;let _h=0;class aM{constructor(t,e){t.marker=!0,this.p=t,this.index=e,this.timestamp=_h++}}const lM=n=>{n.timestamp=_h++},Fg=(n,t,e)=>{n.p.marker=!1,n.p=t,t.marker=!0,n.index=e,n.timestamp=_h++},cM=(n,t,e)=>{if(n.length>=Og){const i=n.reduce((s,r)=>s.timestamp<r.timestamp?s:r);return Fg(i,t,e),i}else{const i=new aM(t,e);return n.push(i),i}},Dl=(n,t)=>{if(n._start===null||t===0||n._searchMarker===null)return null;const e=n._searchMarker.length===0?null:n._searchMarker.reduce((r,o)=>Ma(t-r.index)<Ma(t-o.index)?r:o);let i=n._start,s=0;for(e!==null&&(i=e.p,s=e.index,lM(e));i.right!==null&&s<t;){if(!i.deleted&&i.countable){if(t<s+i.length)break;s+=i.length}i=i.right}for(;i.left!==null&&s>t;)i=i.left,!i.deleted&&i.countable&&(s-=i.length);for(;i.left!==null&&i.left.id.client===i.id.client&&i.left.id.clock+i.left.length===i.id.clock;)i=i.left,!i.deleted&&i.countable&&(s-=i.length);return e!==null&&Ma(e.index-s)<i.parent.length/Og?(Fg(e,i,s),e):cM(n._searchMarker,i,s)},xo=(n,t,e)=>{for(let i=n.length-1;i>=0;i--){const s=n[i];if(e>0){let r=s.p;for(r.marker=!1;r&&(r.deleted||!r.countable);)r=r.left,r&&!r.deleted&&r.countable&&(s.index-=r.length);if(r===null||r.marker===!0){n.splice(i,1);continue}s.p=r,r.marker=!0}(t<s.index||e>0&&t===s.index)&&(s.index=Ns(t,s.index+e))}},Il=(n,t,e)=>{const i=n,s=t.changedParentTypes;for(;ti(s,n,()=>[]).push(e),n._item!==null;)n=n._item.parent;Lg(i._eH,e,t)};class ke{constructor(){this._item=null,this._map=new Map,this._start=null,this.doc=null,this._length=0,this._eH=If(),this._dEH=If(),this._searchMarker=null}get parent(){return this._item?this._item.parent:null}_integrate(t,e){this.doc=t,this._item=e}_copy(){throw Un()}clone(){throw Un()}_write(t){}get _first(){let t=this._start;for(;t!==null&&t.deleted;)t=t.right;return t}_callObserver(t,e){!t.local&&this._searchMarker&&(this._searchMarker.length=0)}observe(t){Uf(this._eH,t)}observeDeep(t){Uf(this._dEH,t)}unobserve(t){Nf(this._eH,t)}unobserveDeep(t){Nf(this._dEH,t)}toJSON(){}}const kg=(n,t,e)=>{n.doc??je(),t<0&&(t=n._length+t),e<0&&(e=n._length+e);let i=e-t;const s=[];let r=n._start;for(;r!==null&&i>0;){if(r.countable&&!r.deleted){const o=r.content.getContent();if(o.length<=t)t-=o.length;else{for(let a=t;a<o.length&&i>0;a++)s.push(o[a]),i--;t=0}}r=r.right}return s},Bg=n=>{n.doc??je();const t=[];let e=n._start;for(;e!==null;){if(e.countable&&!e.deleted){const i=e.content.getContent();for(let s=0;s<i.length;s++)t.push(i[s])}e=e.right}return t},So=(n,t)=>{let e=0,i=n._start;for(n.doc??je();i!==null;){if(i.countable&&!i.deleted){const s=i.content.getContent();for(let r=0;r<s.length;r++)t(s[r],e++,n)}i=i.right}},zg=(n,t)=>{const e=[];return So(n,(i,s)=>{e.push(t(i,s,n))}),e},uM=n=>{let t=n._start,e=null,i=0;return{[Symbol.iterator](){return this},next:()=>{if(e===null){for(;t!==null&&t.deleted;)t=t.right;if(t===null)return{done:!0,value:void 0};e=t.content.getContent(),i=0,t=t.right}const s=e[i++];return e.length<=i&&(e=null),{done:!1,value:s}}}},Hg=(n,t)=>{n.doc??je();const e=Dl(n,t);let i=n._start;for(e!==null&&(i=e.p,t-=e.index);i!==null;i=i.right)if(!i.deleted&&i.countable){if(t<i.length)return i.content.getContent()[t];t-=i.length}},Wa=(n,t,e,i)=>{let s=e;const r=n.doc,o=r.clientID,a=r.store,l=e===null?t._start:e.right;let c=[];const u=()=>{c.length>0&&(s=new Ae(Zt(o,Ue(a,o)),s,s&&s.lastId,l,l&&l.id,t,null,new Ls(c)),s.integrate(n,0),c=[])};i.forEach(h=>{if(h===null)c.push(h);else switch(h.constructor){case Number:case Object:case Boolean:case Array:case String:c.push(h);break;default:switch(u(),h.constructor){case Uint8Array:case ArrayBuffer:s=new Ae(Zt(o,Ue(a,o)),s,s&&s.lastId,l,l&&l.id,t,null,new Do(new Uint8Array(h))),s.integrate(n,0);break;case Ur:s=new Ae(Zt(o,Ue(a,o)),s,s&&s.lastId,l,l&&l.id,t,null,new Io(h)),s.integrate(n,0);break;default:if(h instanceof ke)s=new Ae(Zt(o,Ue(a,o)),s,s&&s.lastId,l,l&&l.id,t,null,new Li(h)),s.integrate(n,0);else throw new Error("Unexpected content type in insert operation")}}}),u()},Vg=()=>Zn("Length exceeded!"),Gg=(n,t,e,i)=>{if(e>t._length)throw Vg();if(e===0)return t._searchMarker&&xo(t._searchMarker,e,i.length),Wa(n,t,null,i);const s=e,r=Dl(t,e);let o=t._start;for(r!==null&&(o=r.p,e-=r.index,e===0&&(o=o.prev,e+=o&&o.countable&&!o.deleted?o.length:0));o!==null;o=o.right)if(!o.deleted&&o.countable){if(e<=o.length){e<o.length&&Ji(n,Zt(o.id.client,o.id.clock+e));break}e-=o.length}return t._searchMarker&&xo(t._searchMarker,s,i.length),Wa(n,t,o,i)},hM=(n,t,e)=>{let s=(t._searchMarker||[]).reduce((r,o)=>o.index>r.index?o:r,{index:0,p:t._start}).p;if(s)for(;s.right;)s=s.right;return Wa(n,t,s,e)},Wg=(n,t,e,i)=>{if(i===0)return;const s=e,r=i,o=Dl(t,e);let a=t._start;for(o!==null&&(a=o.p,e-=o.index);a!==null&&e>0;a=a.right)!a.deleted&&a.countable&&(e<a.length&&Ji(n,Zt(a.id.client,a.id.clock+e)),e-=a.length);for(;i>0&&a!==null;)a.deleted||(i<a.length&&Ji(n,Zt(a.id.client,a.id.clock+i)),a.delete(n),i-=a.length),a=a.right;if(i>0)throw Vg();t._searchMarker&&xo(t._searchMarker,s,-r+i)},Xa=(n,t,e)=>{const i=t._map.get(e);i!==void 0&&i.delete(n)},vh=(n,t,e,i)=>{const s=t._map.get(e)||null,r=n.doc,o=r.clientID;let a;if(i==null)a=new Ls([i]);else switch(i.constructor){case Number:case Object:case Boolean:case Array:case String:case Date:case BigInt:a=new Ls([i]);break;case Uint8Array:a=new Do(i);break;case Ur:a=new Io(i);break;default:if(i instanceof ke)a=new Li(i);else throw new Error("Unexpected content type")}new Ae(Zt(o,Ue(r.store,o)),s,s&&s.lastId,null,null,t,e,a).integrate(n,0)},xh=(n,t)=>{n.doc??je();const e=n._map.get(t);return e!==void 0&&!e.deleted?e.content.getContent()[e.length-1]:void 0},Xg=n=>{const t={};return n.doc??je(),n._map.forEach((e,i)=>{e.deleted||(t[i]=e.content.getContent()[e.length-1])}),t},$g=(n,t)=>{n.doc??je();const e=n._map.get(t);return e!==void 0&&!e.deleted},fM=(n,t)=>{const e={};return n._map.forEach((i,s)=>{let r=i;for(;r!==null&&(!t.sv.has(r.id.client)||r.id.clock>=(t.sv.get(r.id.client)||0));)r=r.left;r!==null&&or(r,t)&&(e[s]=r.content.getContent()[r.length-1])}),e},Xo=n=>(n.doc??je(),Cy(n._map.entries(),t=>!t[1].deleted));class dM extends Pl{}class _r extends ke{constructor(){super(),this._prelimContent=[],this._searchMarker=[]}static from(t){const e=new _r;return e.push(t),e}_integrate(t,e){super._integrate(t,e),this.insert(0,this._prelimContent),this._prelimContent=null}_copy(){return new _r}clone(){const t=new _r;return t.insert(0,this.toArray().map(e=>e instanceof ke?e.clone():e)),t}get length(){return this.doc??je(),this._length}_callObserver(t,e){super._callObserver(t,e),Il(this,t,new dM(this,t))}insert(t,e){this.doc!==null?fe(this.doc,i=>{Gg(i,this,t,e)}):this._prelimContent.splice(t,0,...e)}push(t){this.doc!==null?fe(this.doc,e=>{hM(e,this,t)}):this._prelimContent.push(...t)}unshift(t){this.insert(0,t)}delete(t,e=1){this.doc!==null?fe(this.doc,i=>{Wg(i,this,t,e)}):this._prelimContent.splice(t,e)}get(t){return Hg(this,t)}toArray(){return Bg(this)}slice(t=0,e=this.length){return kg(this,t,e)}toJSON(){return this.map(t=>t instanceof ke?t.toJSON():t)}map(t){return zg(this,t)}forEach(t){So(this,t)}[Symbol.iterator](){return uM(this)}_write(t){t.writeTypeRef(kM)}}const pM=n=>new _r;class mM extends Pl{constructor(t,e,i){super(t,e),this.keysChanged=i}}class on extends ke{constructor(t){super(),this._prelimContent=null,t===void 0?this._prelimContent=new Map:this._prelimContent=new Map(t)}_integrate(t,e){super._integrate(t,e),this._prelimContent.forEach((i,s)=>{this.set(s,i)}),this._prelimContent=null}_copy(){return new on}clone(){const t=new on;return this.forEach((e,i)=>{t.set(i,e instanceof ke?e.clone():e)}),t}_callObserver(t,e){Il(this,t,new mM(this,t,e))}toJSON(){this.doc??je();const t={};return this._map.forEach((e,i)=>{if(!e.deleted){const s=e.content.getContent()[e.length-1];t[i]=s instanceof ke?s.toJSON():s}}),t}get size(){return[...Xo(this)].length}keys(){return cc(Xo(this),t=>t[0])}values(){return cc(Xo(this),t=>t[1].content.getContent()[t[1].length-1])}entries(){return cc(Xo(this),t=>[t[0],t[1].content.getContent()[t[1].length-1]])}forEach(t){this.doc??je(),this._map.forEach((e,i)=>{e.deleted||t(e.content.getContent()[e.length-1],i,this)})}[Symbol.iterator](){return this.entries()}delete(t){this.doc!==null?fe(this.doc,e=>{Xa(e,this,t)}):this._prelimContent.delete(t)}set(t,e){return this.doc!==null?fe(this.doc,i=>{vh(i,this,t,e)}):this._prelimContent.set(t,e),e}get(t){return xh(this,t)}has(t){return $g(this,t)}clear(){this.doc!==null?fe(this.doc,t=>{this.forEach(function(e,i,s){Xa(t,s,i)})}):this._prelimContent.clear()}_write(t){t.writeTypeRef(BM)}}const gM=n=>new on,Wi=(n,t)=>n===t||typeof n=="object"&&typeof t=="object"&&n&&t&&SS(n,t);class Su{constructor(t,e,i,s){this.left=t,this.right=e,this.index=i,this.currentAttributes=s}forward(){switch(this.right===null&&wn(),this.right.content.constructor){case Ce:this.right.deleted||Nr(this.currentAttributes,this.right.content);break;default:this.right.deleted||(this.index+=this.right.length);break}this.left=this.right,this.right=this.right.right}}const zf=(n,t,e)=>{for(;t.right!==null&&e>0;){switch(t.right.content.constructor){case Ce:t.right.deleted||Nr(t.currentAttributes,t.right.content);break;default:t.right.deleted||(e<t.right.length&&Ji(n,Zt(t.right.id.client,t.right.id.clock+e)),t.index+=t.right.length,e-=t.right.length);break}t.left=t.right,t.right=t.right.right}return t},$o=(n,t,e,i)=>{const s=new Map,r=i?Dl(t,e):null;if(r){const o=new Su(r.p.left,r.p,r.index,s);return zf(n,o,e-r.index)}else{const o=new Su(null,t._start,0,s);return zf(n,o,e)}},jg=(n,t,e,i)=>{for(;e.right!==null&&(e.right.deleted===!0||e.right.content.constructor===Ce&&Wi(i.get(e.right.content.key),e.right.content.value));)e.right.deleted||i.delete(e.right.content.key),e.forward();const s=n.doc,r=s.clientID;i.forEach((o,a)=>{const l=e.left,c=e.right,u=new Ae(Zt(r,Ue(s.store,r)),l,l&&l.lastId,c,c&&c.id,t,null,new Ce(a,o));u.integrate(n,0),e.right=u,e.forward()})},Nr=(n,t)=>{const{key:e,value:i}=t;i===null?n.delete(e):n.set(e,i)},Yg=(n,t)=>{for(;n.right!==null;){if(!(n.right.deleted||n.right.content.constructor===Ce&&Wi(t[n.right.content.key]??null,n.right.content.value)))break;n.forward()}},qg=(n,t,e,i)=>{const s=n.doc,r=s.clientID,o=new Map;for(const a in i){const l=i[a],c=e.currentAttributes.get(a)??null;if(!Wi(c,l)){o.set(a,c);const{left:u,right:h}=e;e.right=new Ae(Zt(r,Ue(s.store,r)),u,u&&u.lastId,h,h&&h.id,t,null,new Ce(a,l)),e.right.integrate(n,0),e.forward()}}return o},hc=(n,t,e,i,s)=>{e.currentAttributes.forEach((f,p)=>{s[p]===void 0&&(s[p]=null)});const r=n.doc,o=r.clientID;Yg(e,s);const a=qg(n,t,e,s),l=i.constructor===String?new Qn(i):i instanceof ke?new Li(i):new Os(i);let{left:c,right:u,index:h}=e;t._searchMarker&&xo(t._searchMarker,e.index,l.getLength()),u=new Ae(Zt(o,Ue(r.store,o)),c,c&&c.lastId,u,u&&u.id,t,null,l),u.integrate(n,0),e.right=u,e.index=h,e.forward(),jg(n,t,e,a)},Hf=(n,t,e,i,s)=>{const r=n.doc,o=r.clientID;Yg(e,s);const a=qg(n,t,e,s);t:for(;e.right!==null&&(i>0||a.size>0&&(e.right.deleted||e.right.content.constructor===Ce));){if(!e.right.deleted)switch(e.right.content.constructor){case Ce:{const{key:l,value:c}=e.right.content,u=s[l];if(u!==void 0){if(Wi(u,c))a.delete(l);else{if(i===0)break t;a.set(l,c)}e.right.delete(n)}else e.currentAttributes.set(l,c);break}default:i<e.right.length&&Ji(n,Zt(e.right.id.client,e.right.id.clock+i)),i-=e.right.length;break}e.forward()}if(i>0){let l="";for(;i>0;i--)l+=`
`;e.right=new Ae(Zt(o,Ue(r.store,o)),e.left,e.left&&e.left.lastId,e.right,e.right&&e.right.id,t,null,new Qn(l)),e.right.integrate(n,0),e.forward()}jg(n,t,e,a)},Kg=(n,t,e,i,s)=>{let r=t;const o=ln();for(;r&&(!r.countable||r.deleted);){if(!r.deleted&&r.content.constructor===Ce){const c=r.content;o.set(c.key,c)}r=r.right}let a=0,l=!1;for(;t!==r;){if(e===t&&(l=!0),!t.deleted){const c=t.content;switch(c.constructor){case Ce:{const{key:u,value:h}=c,f=i.get(u)??null;(o.get(u)!==c||f===h)&&(t.delete(n),a++,!l&&(s.get(u)??null)===h&&f!==h&&(f===null?s.delete(u):s.set(u,f))),!l&&!t.deleted&&Nr(s,c);break}}}t=t.right}return a},_M=(n,t)=>{for(;t&&t.right&&(t.right.deleted||!t.right.countable);)t=t.right;const e=new Set;for(;t&&(t.deleted||!t.countable);){if(!t.deleted&&t.content.constructor===Ce){const i=t.content.key;e.has(i)?t.delete(n):e.add(i)}t=t.left}},vM=n=>{let t=0;return fe(n.doc,e=>{let i=n._start,s=n._start,r=ln();const o=fu(r);for(;s;){if(s.deleted===!1)switch(s.content.constructor){case Ce:Nr(o,s.content);break;default:t+=Kg(e,i,s,r,o),r=fu(o),i=s;break}s=s.right}}),t},xM=n=>{const t=new Set,e=n.doc;for(const[i,s]of n.afterState.entries()){const r=n.beforeState.get(i)||0;s!==r&&Ig(n,e.store.clients.get(i),r,s,o=>{!o.deleted&&o.content.constructor===Ce&&o.constructor!==xn&&t.add(o.parent)})}fe(e,i=>{Sg(n,n.deleteSet,s=>{if(s instanceof xn||!s.parent._hasFormatting||t.has(s.parent))return;const r=s.parent;s.content.constructor===Ce?t.add(r):_M(i,s)});for(const s of t)vM(s)})},Vf=(n,t,e)=>{const i=e,s=fu(t.currentAttributes),r=t.right;for(;e>0&&t.right!==null;){if(t.right.deleted===!1)switch(t.right.content.constructor){case Li:case Os:case Qn:e<t.right.length&&Ji(n,Zt(t.right.id.client,t.right.id.clock+e)),e-=t.right.length,t.right.delete(n);break}t.forward()}r&&Kg(n,r,t.right,s,t.currentAttributes);const o=(t.left||t.right).parent;return o._searchMarker&&xo(o._searchMarker,t.index,-i+e),t};class SM extends Pl{constructor(t,e,i){super(t,e),this.childListChanged=!1,this.keysChanged=new Set,i.forEach(s=>{s===null?this.childListChanged=!0:this.keysChanged.add(s)})}get changes(){if(this._changes===null){const t={keys:this.keys,delta:this.delta,added:new Set,deleted:new Set};this._changes=t}return this._changes}get delta(){if(this._delta===null){const t=this.target.doc,e=[];fe(t,i=>{const s=new Map,r=new Map;let o=this.target._start,a=null;const l={};let c="",u=0,h=0;const f=()=>{if(a!==null){let p=null;switch(a){case"delete":h>0&&(p={delete:h}),h=0;break;case"insert":(typeof c=="object"||c.length>0)&&(p={insert:c},s.size>0&&(p.attributes={},s.forEach((_,g)=>{_!==null&&(p.attributes[g]=_)}))),c="";break;case"retain":u>0&&(p={retain:u},xS(l)||(p.attributes=mS({},l))),u=0;break}p&&e.push(p),a=null}};for(;o!==null;){switch(o.content.constructor){case Li:case Os:this.adds(o)?this.deletes(o)||(f(),a="insert",c=o.content.getContent()[0],f()):this.deletes(o)?(a!=="delete"&&(f(),a="delete"),h+=1):o.deleted||(a!=="retain"&&(f(),a="retain"),u+=1);break;case Qn:this.adds(o)?this.deletes(o)||(a!=="insert"&&(f(),a="insert"),c+=o.content.str):this.deletes(o)?(a!=="delete"&&(f(),a="delete"),h+=o.length):o.deleted||(a!=="retain"&&(f(),a="retain"),u+=o.length);break;case Ce:{const{key:p,value:_}=o.content;if(this.adds(o)){if(!this.deletes(o)){const g=s.get(p)??null;Wi(g,_)?_!==null&&o.delete(i):(a==="retain"&&f(),Wi(_,r.get(p)??null)?delete l[p]:l[p]=_)}}else if(this.deletes(o)){r.set(p,_);const g=s.get(p)??null;Wi(g,_)||(a==="retain"&&f(),l[p]=g)}else if(!o.deleted){r.set(p,_);const g=l[p];g!==void 0&&(Wi(g,_)?g!==null&&o.delete(i):(a==="retain"&&f(),_===null?delete l[p]:l[p]=_))}o.deleted||(a==="insert"&&f(),Nr(s,o.content));break}}o=o.right}for(f();e.length>0;){const p=e[e.length-1];if(p.retain!==void 0&&p.attributes===void 0)e.pop();else break}}),this._delta=e}return this._delta}}class Tr extends ke{constructor(t){super(),this._pending=t!==void 0?[()=>this.insert(0,t)]:[],this._searchMarker=[],this._hasFormatting=!1}get length(){return this.doc??je(),this._length}_integrate(t,e){super._integrate(t,e);try{this._pending.forEach(i=>i())}catch(i){console.error(i)}this._pending=null}_copy(){return new Tr}clone(){const t=new Tr;return t.applyDelta(this.toDelta()),t}_callObserver(t,e){super._callObserver(t,e);const i=new SM(this,t,e);Il(this,t,i),!t.local&&this._hasFormatting&&(t._needFormattingCleanup=!0)}toString(){this.doc??je();let t="",e=this._start;for(;e!==null;)!e.deleted&&e.countable&&e.content.constructor===Qn&&(t+=e.content.str),e=e.right;return t}toJSON(){return this.toString()}applyDelta(t,{sanitize:e=!0}={}){this.doc!==null?fe(this.doc,i=>{const s=new Su(null,this._start,0,new Map);for(let r=0;r<t.length;r++){const o=t[r];if(o.insert!==void 0){const a=!e&&typeof o.insert=="string"&&r===t.length-1&&s.right===null&&o.insert.slice(-1)===`
`?o.insert.slice(0,-1):o.insert;(typeof a!="string"||a.length>0)&&hc(i,this,s,a,o.attributes||{})}else o.retain!==void 0?Hf(i,this,s,o.retain,o.attributes||{}):o.delete!==void 0&&Vf(i,s,o.delete)}}):this._pending.push(()=>this.applyDelta(t))}toDelta(t,e,i){this.doc??je();const s=[],r=new Map,o=this.doc;let a="",l=this._start;function c(){if(a.length>0){const h={};let f=!1;r.forEach((_,g)=>{f=!0,h[g]=_});const p={insert:a};f&&(p.attributes=h),s.push(p),a=""}}const u=()=>{for(;l!==null;){if(or(l,t)||e!==void 0&&or(l,e))switch(l.content.constructor){case Qn:{const h=r.get("ychange");t!==void 0&&!or(l,t)?(h===void 0||h.user!==l.id.client||h.type!=="removed")&&(c(),r.set("ychange",i?i("removed",l.id):{type:"removed"})):e!==void 0&&!or(l,e)?(h===void 0||h.user!==l.id.client||h.type!=="added")&&(c(),r.set("ychange",i?i("added",l.id):{type:"added"})):h!==void 0&&(c(),r.delete("ychange")),a+=l.content.str;break}case Li:case Os:{c();const h={insert:l.content.getContent()[0]};if(r.size>0){const f={};h.attributes=f,r.forEach((p,_)=>{f[_]=p})}s.push(h);break}case Ce:or(l,t)&&(c(),Nr(r,l.content));break}l=l.right}c()};return t||e?fe(o,h=>{t&&vu(h,t),e&&vu(h,e),u()},"cleanup"):u(),s}insert(t,e,i){if(e.length<=0)return;const s=this.doc;s!==null?fe(s,r=>{const o=$o(r,this,t,!i);i||(i={},o.currentAttributes.forEach((a,l)=>{i[l]=a})),hc(r,this,o,e,i)}):this._pending.push(()=>this.insert(t,e,i))}insertEmbed(t,e,i){const s=this.doc;s!==null?fe(s,r=>{const o=$o(r,this,t,!i);hc(r,this,o,e,i||{})}):this._pending.push(()=>this.insertEmbed(t,e,i||{}))}delete(t,e){if(e===0)return;const i=this.doc;i!==null?fe(i,s=>{Vf(s,$o(s,this,t,!0),e)}):this._pending.push(()=>this.delete(t,e))}format(t,e,i){if(e===0)return;const s=this.doc;s!==null?fe(s,r=>{const o=$o(r,this,t,!1);o.right!==null&&Hf(r,this,o,e,i)}):this._pending.push(()=>this.format(t,e,i))}removeAttribute(t){this.doc!==null?fe(this.doc,e=>{Xa(e,this,t)}):this._pending.push(()=>this.removeAttribute(t))}setAttribute(t,e){this.doc!==null?fe(this.doc,i=>{vh(i,this,t,e)}):this._pending.push(()=>this.setAttribute(t,e))}getAttribute(t){return xh(this,t)}getAttributes(){return Xg(this)}_write(t){t.writeTypeRef(zM)}}const yM=n=>new Tr;class fc{constructor(t,e=()=>!0){this._filter=e,this._root=t,this._currentNode=t._start,this._firstCall=!0,t.doc??je()}[Symbol.iterator](){return this}next(){let t=this._currentNode,e=t&&t.content&&t.content.type;if(t!==null&&(!this._firstCall||t.deleted||!this._filter(e)))do if(e=t.content.type,!t.deleted&&(e.constructor===Ar||e.constructor===Rs)&&e._start!==null)t=e._start;else for(;t!==null;){const i=t.next;if(i!==null){t=i;break}else t.parent===this._root?t=null:t=t.parent._item}while(t!==null&&(t.deleted||!this._filter(t.content.type)));return this._firstCall=!1,t===null?{value:void 0,done:!0}:(this._currentNode=t,{value:t.content.type,done:!1})}}class Rs extends ke{constructor(){super(),this._prelimContent=[]}get firstChild(){const t=this._first;return t?t.content.getContent()[0]:null}_integrate(t,e){super._integrate(t,e),this.insert(0,this._prelimContent),this._prelimContent=null}_copy(){return new Rs}clone(){const t=new Rs;return t.insert(0,this.toArray().map(e=>e instanceof ke?e.clone():e)),t}get length(){return this.doc??je(),this._prelimContent===null?this._length:this._prelimContent.length}createTreeWalker(t){return new fc(this,t)}querySelector(t){t=t.toUpperCase();const i=new fc(this,s=>s.nodeName&&s.nodeName.toUpperCase()===t).next();return i.done?null:i.value}querySelectorAll(t){return t=t.toUpperCase(),wi(new fc(this,e=>e.nodeName&&e.nodeName.toUpperCase()===t))}_callObserver(t,e){Il(this,t,new bM(this,e,t))}toString(){return zg(this,t=>t.toString()).join("")}toJSON(){return this.toString()}toDOM(t=document,e={},i){const s=t.createDocumentFragment();return i!==void 0&&i._createAssociation(s,this),So(this,r=>{s.insertBefore(r.toDOM(t,e,i),null)}),s}insert(t,e){this.doc!==null?fe(this.doc,i=>{Gg(i,this,t,e)}):this._prelimContent.splice(t,0,...e)}insertAfter(t,e){if(this.doc!==null)fe(this.doc,i=>{const s=t&&t instanceof ke?t._item:t;Wa(i,this,s,e)});else{const i=this._prelimContent,s=t===null?0:i.findIndex(r=>r===t)+1;if(s===0&&t!==null)throw Zn("Reference item not found");i.splice(s,0,...e)}}delete(t,e=1){this.doc!==null?fe(this.doc,i=>{Wg(i,this,t,e)}):this._prelimContent.splice(t,e)}toArray(){return Bg(this)}push(t){this.insert(this.length,t)}unshift(t){this.insert(0,t)}get(t){return Hg(this,t)}slice(t=0,e=this.length){return kg(this,t,e)}forEach(t){So(this,t)}_write(t){t.writeTypeRef(VM)}}const MM=n=>new Rs;class Ar extends Rs{constructor(t="UNDEFINED"){super(),this.nodeName=t,this._prelimAttrs=new Map}get nextSibling(){const t=this._item?this._item.next:null;return t?t.content.type:null}get prevSibling(){const t=this._item?this._item.prev:null;return t?t.content.type:null}_integrate(t,e){super._integrate(t,e),this._prelimAttrs.forEach((i,s)=>{this.setAttribute(s,i)}),this._prelimAttrs=null}_copy(){return new Ar(this.nodeName)}clone(){const t=new Ar(this.nodeName),e=this.getAttributes();return _S(e,(i,s)=>{t.setAttribute(s,i)}),t.insert(0,this.toArray().map(i=>i instanceof ke?i.clone():i)),t}toString(){const t=this.getAttributes(),e=[],i=[];for(const a in t)i.push(a);i.sort();const s=i.length;for(let a=0;a<s;a++){const l=i[a];e.push(l+'="'+t[l]+'"')}const r=this.nodeName.toLocaleLowerCase(),o=e.length>0?" "+e.join(" "):"";return`<${r}${o}>${super.toString()}</${r}>`}removeAttribute(t){this.doc!==null?fe(this.doc,e=>{Xa(e,this,t)}):this._prelimAttrs.delete(t)}setAttribute(t,e){this.doc!==null?fe(this.doc,i=>{vh(i,this,t,e)}):this._prelimAttrs.set(t,e)}getAttribute(t){return xh(this,t)}hasAttribute(t){return $g(this,t)}getAttributes(t){return t?fM(this,t):Xg(this)}toDOM(t=document,e={},i){const s=t.createElement(this.nodeName),r=this.getAttributes();for(const o in r){const a=r[o];typeof a=="string"&&s.setAttribute(o,a)}return So(this,o=>{s.appendChild(o.toDOM(t,e,i))}),i!==void 0&&i._createAssociation(s,this),s}_write(t){t.writeTypeRef(HM),t.writeKey(this.nodeName)}}const EM=n=>new Ar(n.readKey());class bM extends Pl{constructor(t,e,i){super(t,i),this.childListChanged=!1,this.attributesChanged=new Set,e.forEach(s=>{s===null?this.childListChanged=!0:this.attributesChanged.add(s)})}}class $a extends on{constructor(t){super(),this.hookName=t}_copy(){return new $a(this.hookName)}clone(){const t=new $a(this.hookName);return this.forEach((e,i)=>{t.set(i,e)}),t}toDOM(t=document,e={},i){const s=e[this.hookName];let r;return s!==void 0?r=s.createDom(this):r=document.createElement(this.hookName),r.setAttribute("data-yjs-hook",this.hookName),i!==void 0&&i._createAssociation(r,this),r}_write(t){t.writeTypeRef(GM),t.writeKey(this.hookName)}}const wM=n=>new $a(n.readKey());class ja extends Tr{get nextSibling(){const t=this._item?this._item.next:null;return t?t.content.type:null}get prevSibling(){const t=this._item?this._item.prev:null;return t?t.content.type:null}_copy(){return new ja}clone(){const t=new ja;return t.applyDelta(this.toDelta()),t}toDOM(t=document,e,i){const s=t.createTextNode(this.toString());return i!==void 0&&i._createAssociation(s,this),s}toString(){return this.toDelta().map(t=>{const e=[];for(const s in t.attributes){const r=[];for(const o in t.attributes[s])r.push({key:o,value:t.attributes[s][o]});r.sort((o,a)=>o.key<a.key?-1:1),e.push({nodeName:s,attrs:r})}e.sort((s,r)=>s.nodeName<r.nodeName?-1:1);let i="";for(let s=0;s<e.length;s++){const r=e[s];i+=`<${r.nodeName}`;for(let o=0;o<r.attrs.length;o++){const a=r.attrs[o];i+=` ${a.key}="${a.value}"`}i+=">"}i+=t.insert;for(let s=e.length-1;s>=0;s--)i+=`</${e[s].nodeName}>`;return i}).join("")}toJSON(){return this.toString()}_write(t){t.writeTypeRef(WM)}}const TM=n=>new ja;class Sh{constructor(t,e){this.id=t,this.length=e}get deleted(){throw Un()}mergeWith(t){return!1}write(t,e,i){throw Un()}integrate(t,e){throw Un()}}const AM=0;class xn extends Sh{get deleted(){return!0}delete(){}mergeWith(t){return this.constructor!==t.constructor?!1:(this.length+=t.length,!0)}integrate(t,e){e>0&&(this.id.clock+=e,this.length-=e),Dg(t.doc.store,this)}write(t,e){t.writeInfo(AM),t.writeLen(this.length-e)}getMissing(t,e){return null}}class Do{constructor(t){this.content=t}getLength(){return 1}getContent(){return[this.content]}isCountable(){return!0}copy(){return new Do(this.content)}splice(t){throw Un()}mergeWith(t){return!1}integrate(t,e){}delete(t){}gc(t){}write(t,e){t.writeBuf(this.content)}getRef(){return 3}}const CM=n=>new Do(n.readBuf());class yo{constructor(t){this.len=t}getLength(){return this.len}getContent(){return[]}isCountable(){return!1}copy(){return new yo(this.len)}splice(t){const e=new yo(this.len-t);return this.len=t,e}mergeWith(t){return this.len+=t.len,!0}integrate(t,e){Va(t.deleteSet,e.id.client,e.id.clock,this.len),e.markDeleted()}delete(t){}gc(t){}write(t,e){t.writeLen(this.len-e)}getRef(){return 1}}const RM=n=>new yo(n.readLen()),Zg=(n,t)=>new Ur({guid:n,...t,shouldLoad:t.shouldLoad||t.autoLoad||!1});class Io{constructor(t){t._item&&console.error("This document was already integrated as a sub-document. You should create a second instance instead with the same guid."),this.doc=t;const e={};this.opts=e,t.gc||(e.gc=!1),t.autoLoad&&(e.autoLoad=!0),t.meta!==null&&(e.meta=t.meta)}getLength(){return 1}getContent(){return[this.doc]}isCountable(){return!0}copy(){return new Io(Zg(this.doc.guid,this.opts))}splice(t){throw Un()}mergeWith(t){return!1}integrate(t,e){this.doc._item=e,t.subdocsAdded.add(this.doc),this.doc.shouldLoad&&t.subdocsLoaded.add(this.doc)}delete(t){t.subdocsAdded.has(this.doc)?t.subdocsAdded.delete(this.doc):t.subdocsRemoved.add(this.doc)}gc(t){}write(t,e){t.writeString(this.doc.guid),t.writeAny(this.opts)}getRef(){return 9}}const LM=n=>new Io(Zg(n.readString(),n.readAny()));class Os{constructor(t){this.embed=t}getLength(){return 1}getContent(){return[this.embed]}isCountable(){return!0}copy(){return new Os(this.embed)}splice(t){throw Un()}mergeWith(t){return!1}integrate(t,e){}delete(t){}gc(t){}write(t,e){t.writeJSON(this.embed)}getRef(){return 5}}const PM=n=>new Os(n.readJSON());class Ce{constructor(t,e){this.key=t,this.value=e}getLength(){return 1}getContent(){return[]}isCountable(){return!1}copy(){return new Ce(this.key,this.value)}splice(t){throw Un()}mergeWith(t){return!1}integrate(t,e){const i=e.parent;i._searchMarker=null,i._hasFormatting=!0}delete(t){}gc(t){}write(t,e){t.writeKey(this.key),t.writeJSON(this.value)}getRef(){return 6}}const DM=n=>new Ce(n.readKey(),n.readJSON());class Ya{constructor(t){this.arr=t}getLength(){return this.arr.length}getContent(){return this.arr}isCountable(){return!0}copy(){return new Ya(this.arr)}splice(t){const e=new Ya(this.arr.slice(t));return this.arr=this.arr.slice(0,t),e}mergeWith(t){return this.arr=this.arr.concat(t.arr),!0}integrate(t,e){}delete(t){}gc(t){}write(t,e){const i=this.arr.length;t.writeLen(i-e);for(let s=e;s<i;s++){const r=this.arr[s];t.writeString(r===void 0?"undefined":JSON.stringify(r))}}getRef(){return 2}}const IM=n=>{const t=n.readLen(),e=[];for(let i=0;i<t;i++){const s=n.readString();s==="undefined"?e.push(void 0):e.push(JSON.parse(s))}return new Ya(e)},UM=ka("node_env")==="development";class Ls{constructor(t){this.arr=t,UM&&jm(t)}getLength(){return this.arr.length}getContent(){return this.arr}isCountable(){return!0}copy(){return new Ls(this.arr)}splice(t){const e=new Ls(this.arr.slice(t));return this.arr=this.arr.slice(0,t),e}mergeWith(t){return this.arr=this.arr.concat(t.arr),!0}integrate(t,e){}delete(t){}gc(t){}write(t,e){const i=this.arr.length;t.writeLen(i-e);for(let s=e;s<i;s++){const r=this.arr[s];t.writeAny(r)}}getRef(){return 8}}const NM=n=>{const t=n.readLen(),e=[];for(let i=0;i<t;i++)e.push(n.readAny());return new Ls(e)};class Qn{constructor(t){this.str=t}getLength(){return this.str.length}getContent(){return this.str.split("")}isCountable(){return!0}copy(){return new Qn(this.str)}splice(t){const e=new Qn(this.str.slice(t));this.str=this.str.slice(0,t);const i=this.str.charCodeAt(t-1);return i>=55296&&i<=56319&&(this.str=this.str.slice(0,t-1)+"�",e.str="�"+e.str.slice(1)),e}mergeWith(t){return this.str+=t.str,!0}integrate(t,e){}delete(t){}gc(t){}write(t,e){t.writeString(e===0?this.str:this.str.slice(e))}getRef(){return 4}}const OM=n=>new Qn(n.readString()),FM=[pM,gM,yM,EM,MM,wM,TM],kM=0,BM=1,zM=2,HM=3,VM=4,GM=5,WM=6;class Li{constructor(t){this.type=t}getLength(){return 1}getContent(){return[this.type]}isCountable(){return!0}copy(){return new Li(this.type._copy())}splice(t){throw Un()}mergeWith(t){return!1}integrate(t,e){this.type._integrate(t.doc,e)}delete(t){let e=this.type._start;for(;e!==null;)e.deleted?e.id.clock<(t.beforeState.get(e.id.client)||0)&&t._mergeStructs.push(e):e.delete(t),e=e.right;this.type._map.forEach(i=>{i.deleted?i.id.clock<(t.beforeState.get(i.id.client)||0)&&t._mergeStructs.push(i):i.delete(t)}),t.changed.delete(this.type)}gc(t){let e=this.type._start;for(;e!==null;)e.gc(t,!0),e=e.right;this.type._start=null,this.type._map.forEach(i=>{for(;i!==null;)i.gc(t,!0),i=i.left}),this.type._map=new Map}write(t,e){this.type._write(t)}getRef(){return 7}}const XM=n=>new Li(FM[n.readTypeRef()](n)),qa=(n,t,e)=>{const{client:i,clock:s}=t.id,r=new Ae(Zt(i,s+e),t,Zt(i,s+e-1),t.right,t.rightOrigin,t.parent,t.parentSub,t.content.splice(e));return t.deleted&&r.markDeleted(),t.keep&&(r.keep=!0),t.redone!==null&&(r.redone=Zt(t.redone.client,t.redone.clock+e)),t.right=r,r.right!==null&&(r.right.left=r),n._mergeStructs.push(r),r.parentSub!==null&&r.right===null&&r.parent._map.set(r.parentSub,r),t.length=e,r};class Ae extends Sh{constructor(t,e,i,s,r,o,a,l){super(t,l.getLength()),this.origin=i,this.left=e,this.right=s,this.rightOrigin=r,this.parent=o,this.parentSub=a,this.redone=null,this.content=l,this.info=this.content.isCountable()?Sf:0}set marker(t){(this.info&sc)>0!==t&&(this.info^=sc)}get marker(){return(this.info&sc)>0}get keep(){return(this.info&xf)>0}set keep(t){this.keep!==t&&(this.info^=xf)}get countable(){return(this.info&Sf)>0}get deleted(){return(this.info&ic)>0}set deleted(t){this.deleted!==t&&(this.info^=ic)}markDeleted(){this.info|=ic}getMissing(t,e){if(this.origin&&this.origin.client!==this.id.client&&this.origin.clock>=Ue(e,this.origin.client))return this.origin.client;if(this.rightOrigin&&this.rightOrigin.client!==this.id.client&&this.rightOrigin.clock>=Ue(e,this.rightOrigin.client))return this.rightOrigin.client;if(this.parent&&this.parent.constructor===gr&&this.id.client!==this.parent.client&&this.parent.clock>=Ue(e,this.parent.client))return this.parent.client;if(this.origin&&(this.left=Of(t,e,this.origin),this.origin=this.left.lastId),this.rightOrigin&&(this.right=Ji(t,this.rightOrigin),this.rightOrigin=this.right.id),this.left&&this.left.constructor===xn||this.right&&this.right.constructor===xn)this.parent=null;else if(!this.parent)this.left&&this.left.constructor===Ae?(this.parent=this.left.parent,this.parentSub=this.left.parentSub):this.right&&this.right.constructor===Ae&&(this.parent=this.right.parent,this.parentSub=this.right.parentSub);else if(this.parent.constructor===gr){const i=uc(e,this.parent);i.constructor===xn?this.parent=null:this.parent=i.content.type}return null}integrate(t,e){if(e>0&&(this.id.clock+=e,this.left=Of(t,t.doc.store,Zt(this.id.client,this.id.clock-1)),this.origin=this.left.lastId,this.content=this.content.splice(e),this.length-=e),this.parent){if(!this.left&&(!this.right||this.right.left!==null)||this.left&&this.left.right!==this.right){let i=this.left,s;if(i!==null)s=i.right;else if(this.parentSub!==null)for(s=this.parent._map.get(this.parentSub)||null;s!==null&&s.left!==null;)s=s.left;else s=this.parent._start;const r=new Set,o=new Set;for(;s!==null&&s!==this.right;){if(o.add(s),r.add(s),Wo(this.origin,s.origin)){if(s.id.client<this.id.client)i=s,r.clear();else if(Wo(this.rightOrigin,s.rightOrigin))break}else if(s.origin!==null&&o.has(uc(t.doc.store,s.origin)))r.has(uc(t.doc.store,s.origin))||(i=s,r.clear());else break;s=s.right}this.left=i}if(this.left!==null){const i=this.left.right;this.right=i,this.left.right=this}else{let i;if(this.parentSub!==null)for(i=this.parent._map.get(this.parentSub)||null;i!==null&&i.left!==null;)i=i.left;else i=this.parent._start,this.parent._start=this;this.right=i}this.right!==null?this.right.left=this:this.parentSub!==null&&(this.parent._map.set(this.parentSub,this),this.left!==null&&this.left.delete(t)),this.parentSub===null&&this.countable&&!this.deleted&&(this.parent._length+=this.length),Dg(t.doc.store,this),this.content.integrate(t,this),kf(t,this.parent,this.parentSub),(this.parent._item!==null&&this.parent._item.deleted||this.parentSub!==null&&this.right!==null)&&this.delete(t)}else new xn(this.id,this.length).integrate(t,0)}get next(){let t=this.right;for(;t!==null&&t.deleted;)t=t.right;return t}get prev(){let t=this.left;for(;t!==null&&t.deleted;)t=t.left;return t}get lastId(){return this.length===1?this.id:Zt(this.id.client,this.id.clock+this.length-1)}mergeWith(t){if(this.constructor===t.constructor&&Wo(t.origin,this.lastId)&&this.right===t&&Wo(this.rightOrigin,t.rightOrigin)&&this.id.client===t.id.client&&this.id.clock+this.length===t.id.clock&&this.deleted===t.deleted&&this.redone===null&&t.redone===null&&this.content.constructor===t.content.constructor&&this.content.mergeWith(t.content)){const e=this.parent._searchMarker;return e&&e.forEach(i=>{i.p===t&&(i.p=this,!this.deleted&&this.countable&&(i.index-=this.length))}),t.keep&&(this.keep=!0),this.right=t.right,this.right!==null&&(this.right.left=this),this.length+=t.length,!0}return!1}delete(t){if(!this.deleted){const e=this.parent;this.countable&&this.parentSub===null&&(e._length-=this.length),this.markDeleted(),Va(t.deleteSet,this.id.client,this.id.clock,this.length),kf(t,e,this.parentSub),this.content.delete(t)}}gc(t,e){if(!this.deleted)throw wn();this.content.gc(t),e?Ky(t,this,new xn(this.id,this.length)):this.content=new yo(this.length)}write(t,e){const i=e>0?Zt(this.id.client,this.id.clock+e-1):this.origin,s=this.rightOrigin,r=this.parentSub,o=this.content.getRef()&Sl|(i===null?0:mn)|(s===null?0:Si)|(r===null?0:fo);if(t.writeInfo(o),i!==null&&t.writeLeftID(i),s!==null&&t.writeRightID(s),i===null&&s===null){const a=this.parent;if(a._item!==void 0){const l=a._item;if(l===null){const c=Yy(a);t.writeParentInfo(!0),t.writeString(c)}else t.writeParentInfo(!1),t.writeLeftID(l.id)}else a.constructor===String?(t.writeParentInfo(!0),t.writeString(a)):a.constructor===gr?(t.writeParentInfo(!1),t.writeLeftID(a)):wn();r!==null&&t.writeString(r)}this.content.write(t,e)}}const Jg=(n,t)=>$M[t&Sl](n),$M=[()=>{wn()},RM,IM,CM,OM,PM,DM,XM,NM,LM,()=>{wn()}],jM=10;class Sn extends Sh{get deleted(){return!0}delete(){}mergeWith(t){return this.constructor!==t.constructor?!1:(this.length+=t.length,!0)}integrate(t,e){wn()}write(t,e){t.writeInfo(jM),Nt(t.restEncoder,this.length-e)}getMissing(t,e){return null}}const Qg=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:{},t_="__ $YJS$ __";Qg[t_]===!0&&console.error("Yjs was already imported. This breaks constructor checks and will lead to issues! - https://github.com/yjs/yjs/issues/438");Qg[t_]=!0;const e_=new Map;class YM{constructor(t){this.room=t,this.onmessage=null,this._onChange=e=>e.key===t&&this.onmessage!==null&&this.onmessage({data:NS(e.newValue||"")}),fS(this._onChange)}postMessage(t){Xm.setItem(this.room,US(RS(t)))}close(){dS(this._onChange)}}const qM=typeof BroadcastChannel>"u"?YM:BroadcastChannel,yh=n=>ti(e_,n,()=>{const t=Ki(),e=new qM(n);return e.onmessage=i=>t.forEach(s=>s(i.data,"broadcastchannel")),{bc:e,subs:t}}),KM=(n,t)=>(yh(n).subs.add(t),t),ZM=(n,t)=>{const e=yh(n),i=e.subs.delete(t);return i&&e.subs.size===0&&(e.bc.close(),e_.delete(n)),i},ar=(n,t,e=null)=>{const i=yh(n);i.bc.postMessage(t),i.subs.forEach(s=>s(t,e))},n_=0,Mh=1,i_=2,yu=(n,t)=>{Nt(n,n_);const e=$y(t);Ee(n,e)},s_=(n,t,e)=>{Nt(n,Mh),Ee(n,Vy(t,e))},JM=(n,t,e)=>s_(t,e,Ge(n)),r_=(n,t,e,i)=>{try{By(t,Ge(n),e)}catch(s){i!=null&&i(s),console.error("Caught error while handling a Yjs update",s)}},QM=(n,t)=>{Nt(n,i_),Ee(n,t)},tE=r_,eE=(n,t,e,i,s)=>{const r=zt(n);switch(r){case n_:JM(n,t,e);break;case Mh:r_(n,e,i,s);break;case i_:tE(n,e,i,s);break;default:throw new Error("Unknown message type")}return r},nE=0,iE=(n,t,e)=>{switch(zt(n)){case nE:e(t,$i(n))}},dc=3e4;class sE extends km{constructor(t){super(),this.doc=t,this.clientID=t.clientID,this.states=new Map,this.meta=new Map,this._checkInterval=setInterval(()=>{const e=As();this.getLocalState()!==null&&dc/2<=e-this.meta.get(this.clientID).lastUpdated&&this.setLocalState(this.getLocalState());const i=[];this.meta.forEach((s,r)=>{r!==this.clientID&&dc<=e-s.lastUpdated&&this.states.has(r)&&i.push(r)}),i.length>0&&Eh(this,i,"timeout")},Fn(dc/10)),t.on("destroy",()=>{this.destroy()}),this.setLocalState({})}destroy(){this.emit("destroy",[this]),this.setLocalState(null),super.destroy(),clearInterval(this._checkInterval)}getLocalState(){return this.states.get(this.clientID)||null}setLocalState(t){const e=this.clientID,i=this.meta.get(e),s=i===void 0?0:i.clock+1,r=this.states.get(e);t===null?this.states.delete(e):this.states.set(e,t),this.meta.set(e,{clock:s,lastUpdated:As()});const o=[],a=[],l=[],c=[];t===null?c.push(e):r==null?t!=null&&o.push(e):(a.push(e),pr(r,t)||l.push(e)),(o.length>0||l.length>0||c.length>0)&&this.emit("change",[{added:o,updated:l,removed:c},"local"]),this.emit("update",[{added:o,updated:a,removed:c},"local"])}setLocalStateField(t,e){const i=this.getLocalState();i!==null&&this.setLocalState({...i,[t]:e})}getStates(){return this.states}}const Eh=(n,t,e)=>{const i=[];for(let s=0;s<t.length;s++){const r=t[s];if(n.states.has(r)){if(n.states.delete(r),r===n.clientID){const o=n.meta.get(r);n.meta.set(r,{clock:o.clock+1,lastUpdated:As()})}i.push(r)}}i.length>0&&(n.emit("change",[{added:[],updated:[],removed:i},e]),n.emit("update",[{added:[],updated:[],removed:i},e]))},ro=(n,t,e=n.states)=>{const i=t.length,s=We();Nt(s,i);for(let r=0;r<i;r++){const o=t[r],a=e.get(o)||null,l=n.meta.get(o).clock;Nt(s,o),Nt(s,l),bs(s,JSON.stringify(a))}return _e(s)},rE=(n,t,e)=>{const i=ts(t),s=As(),r=[],o=[],a=[],l=[],c=zt(i);for(let u=0;u<c;u++){const h=zt(i);let f=zt(i);const p=JSON.parse($i(i)),_=n.meta.get(h),g=n.states.get(h),d=_===void 0?0:_.clock;(d<f||d===f&&p===null&&n.states.has(h))&&(p===null?h===n.clientID&&n.getLocalState()!=null?f++:n.states.delete(h):n.states.set(h,p),n.meta.set(h,{clock:f,lastUpdated:s}),_===void 0&&p!==null?r.push(h):_!==void 0&&p===null?l.push(h):p!==null&&(pr(p,g)||a.push(h),o.push(h)))}(r.length>0||a.length>0||l.length>0)&&n.emit("change",[{added:r,updated:a,removed:l},e]),(r.length>0||o.length>0||l.length>0)&&n.emit("update",[{added:r,updated:o,removed:l},e])},oE=n=>vS(n,(t,e)=>`${encodeURIComponent(e)}=${encodeURIComponent(t)}`).join("&"),xs=0,o_=3,vr=1,aE=2,Uo=[];Uo[xs]=(n,t,e,i,s)=>{Nt(n,xs);const r=eE(t,n,e.doc,e);i&&r===Mh&&!e.synced&&(e.synced=!0)};Uo[o_]=(n,t,e,i,s)=>{Nt(n,vr),Ee(n,ro(e.awareness,Array.from(e.awareness.getStates().keys())))};Uo[vr]=(n,t,e,i,s)=>{rE(e.awareness,Ge(t),e)};Uo[aE]=(n,t,e,i,s)=>{iE(t,e.doc,(r,o)=>lE(e,o))};const Gf=3e4,lE=(n,t)=>console.warn(`Permission denied to access ${n.url}.
${t}`),a_=(n,t,e)=>{const i=ts(t),s=We(),r=zt(i),o=n.messageHandlers[r];return o?o(s,i,n,e,r):console.error("Unable to compute message"),s},l_=n=>{if(n.shouldConnect&&n.ws===null){const t=new n._WS(n.url);t.binaryType="arraybuffer",n.ws=t,n.wsconnecting=!0,n.wsconnected=!1,n.synced=!1,t.onmessage=e=>{n.wsLastMessageReceived=As();const i=a_(n,new Uint8Array(e.data),!0);Ju(i)>1&&t.send(_e(i))},t.onerror=e=>{n.emit("connection-error",[e,n])},t.onclose=e=>{n.emit("connection-close",[e,n]),n.ws=null,n.wsconnecting=!1,n.wsconnected?(n.wsconnected=!1,n.synced=!1,Eh(n.awareness,Array.from(n.awareness.getStates().keys()).filter(i=>i!==n.doc.clientID),n),n.emit("status",[{status:"disconnected"}])):n.wsUnsuccessfulReconnects++,setTimeout(l_,Zu(Ix(2,n.wsUnsuccessfulReconnects)*100,n.maxBackoffTime),n)},t.onopen=()=>{n.wsLastMessageReceived=As(),n.wsconnecting=!1,n.wsconnected=!0,n.wsUnsuccessfulReconnects=0,n.emit("status",[{status:"connected"}]);const e=We();if(Nt(e,xs),yu(e,n.doc),t.send(_e(e)),n.awareness.getLocalState()!==null){const i=We();Nt(i,vr),Ee(i,ro(n.awareness,[n.doc.clientID])),t.send(_e(i))}},n.emit("status",[{status:"connecting"}])}},pc=(n,t)=>{const e=n.ws;n.wsconnected&&e&&e.readyState===e.OPEN&&e.send(t),n.bcconnected&&ar(n.bcChannel,t,n)};class cE extends km{constructor(t,e,i,{connect:s=!0,awareness:r=new sE(i),params:o={},WebSocketPolyfill:a=WebSocket,resyncInterval:l=-1,maxBackoffTime:c=2500,disableBc:u=!1}={}){for(super();t[t.length-1]==="/";)t=t.slice(0,t.length-1);const h=oE(o);this.maxBackoffTime=c,this.bcChannel=t+"/"+e,this.url=t+"/"+e+(h.length===0?"":"?"+h),this.roomname=e,this.doc=i,this._WS=a,this.awareness=r,this.wsconnected=!1,this.wsconnecting=!1,this.bcconnected=!1,this.disableBc=u,this.wsUnsuccessfulReconnects=0,this.messageHandlers=Uo.slice(),this._synced=!1,this.ws=null,this.wsLastMessageReceived=0,this.shouldConnect=s,this._resyncInterval=0,l>0&&(this._resyncInterval=setInterval(()=>{if(this.ws&&this.ws.readyState===WebSocket.OPEN){const f=We();Nt(f,xs),yu(f,i),this.ws.send(_e(f))}},l)),this._bcSubscriber=(f,p)=>{if(p!==this){const _=a_(this,new Uint8Array(f),!1);Ju(_)>1&&ar(this.bcChannel,_e(_),this)}},this._updateHandler=(f,p)=>{if(p!==this){const _=We();Nt(_,xs),QM(_,f),pc(this,_e(_))}},this.doc.on("update",this._updateHandler),this._awarenessUpdateHandler=({added:f,updated:p,removed:_},g)=>{const d=f.concat(p).concat(_),m=We();Nt(m,vr),Ee(m,ro(r,d)),pc(this,_e(m))},this._exitHandler=()=>{Eh(this.awareness,[i.clientID],"app closed")},Zi&&typeof process<"u"&&process.on("exit",this._exitHandler),r.on("update",this._awarenessUpdateHandler),this._checkInterval=setInterval(()=>{this.wsconnected&&Gf<As()-this.wsLastMessageReceived&&this.ws.close()},Gf/10),s&&this.connect()}get synced(){return this._synced}set synced(t){this._synced!==t&&(this._synced=t,this.emit("synced",[t]),this.emit("sync",[t]))}destroy(){this._resyncInterval!==0&&clearInterval(this._resyncInterval),clearInterval(this._checkInterval),this.disconnect(),Zi&&typeof process<"u"&&process.off("exit",this._exitHandler),this.awareness.off("update",this._awarenessUpdateHandler),this.doc.off("update",this._updateHandler),super.destroy()}connectBc(){if(this.disableBc)return;this.bcconnected||(KM(this.bcChannel,this._bcSubscriber),this.bcconnected=!0);const t=We();Nt(t,xs),yu(t,this.doc),ar(this.bcChannel,_e(t),this);const e=We();Nt(e,xs),s_(e,this.doc),ar(this.bcChannel,_e(e),this);const i=We();Nt(i,o_),ar(this.bcChannel,_e(i),this);const s=We();Nt(s,vr),Ee(s,ro(this.awareness,[this.doc.clientID])),ar(this.bcChannel,_e(s),this)}disconnectBc(){const t=We();Nt(t,vr),Ee(t,ro(this.awareness,[this.doc.clientID],new Map)),pc(this,_e(t)),this.bcconnected&&(ZM(this.bcChannel,this._bcSubscriber),this.bcconnected=!1)}disconnect(){this.shouldConnect=!1,this.disconnectBc(),this.ws!==null&&this.ws.close()}connect(){this.shouldConnect=!0,!this.wsconnected&&this.ws===null&&(l_(this),this.connectBc())}}const Wf=27778e-8;class uE{constructor(t,e){this.ydoc=new Ur,this.userId=e||crypto.randomUUID(),this.cubeId=t,this.ySources=this.ydoc.getMap("sources"),this.yMetadata=this.ydoc.getMap("metadata"),this.pendingConfirmations=new Map,this.localSourceBuffer=new Map,this.onRemoteAdd=null,this.onRemoteUpdate=null,this.onRemoteDelete=null,this.onConflict=null,this.ySources.observe(i=>{var s,r,o;for(const[a,l]of i.changes.keys)if(l.action==="add"){const c=this.ySources.get(a);if(c&&c.get("userId")!==this.userId){const u=this.checkSpatialConflict(a,c);u?this.resolveConflict(a,c,u):(s=this.onRemoteAdd)==null||s.call(this,this.ySourceToObj(a,c))}}else if(l.action==="update"){const c=this.ySources.get(a);c&&c.get("userId")!==this.userId&&((r=this.onRemoteUpdate)==null||r.call(this,this.ySourceToObj(a,c)))}else l.action==="delete"&&((o=this.onRemoteDelete)==null||o.call(this,a))}),this.wsProvider=null}connect(t){try{this.wsProvider=new cE(t,`astro-cube-${this.cubeId}`,this.ydoc)}catch(e){console.warn("WebSocket connection failed, operating in offline mode:",e)}}disconnect(){this.wsProvider&&this.wsProvider.disconnect(),this.ydoc.destroy()}addSource(t){var a,l,c,u,h,f;const e=`${this.userId}-${Date.now()}-${Math.random().toString(36).substr(2,9)}`,i=this.findNearestSource(t.position);if(i){const p=this.resolveSpatialConflict(t,i);if(p.action==="merge")return this.updateSource(i.id,{...p.mergedData,mergedWith:e,mergedAt:new Date().toISOString()}),{id:i.id,status:"merged",mergedWith:e};if(p.action==="reject")return{id:null,status:"rejected",reason:"duplicate"}}const s=new on;s.set("id",e),s.set("userId",this.userId),s.set("name",t.name||`Source_${Date.now()}`),s.set("type",t.type||"unknown"),s.set("redshift",t.redshift||0),s.set("notes",t.notes||""),s.set("createdAt",new Date().toISOString()),s.set("version",1);const r=new on;r.set("x",((a=t.position)==null?void 0:a.x)||0),r.set("y",((l=t.position)==null?void 0:l.y)||0),r.set("z",((c=t.position)==null?void 0:c.z)||0),s.set("position",r);const o=new on;return o.set("x",((u=t.worldPosition)==null?void 0:u.x)||0),o.set("y",((h=t.worldPosition)==null?void 0:h.y)||0),o.set("z",((f=t.worldPosition)==null?void 0:f.z)||0),s.set("worldPosition",o),this.ySources.set(e,s),this.localSourceBuffer.set(e,t),{id:e,status:"created"}}updateSource(t,e){const i=this.ySources.get(t);if(!i)return!1;const s=i.get("version")||1;i.set("version",s+1),i.set("updatedAt",new Date().toISOString()),i.set("updatedBy",this.userId);for(const[r,o]of Object.entries(e))if(r==="position"&&typeof o=="object"){const a=i.get("position");if(a&&a instanceof on)for(const[l,c]of Object.entries(o))a.set(l,c)}else if(r==="worldPosition"&&typeof o=="object"){const a=i.get("worldPosition");if(a&&a instanceof on)for(const[l,c]of Object.entries(o))a.set(l,c)}else r!=="id"&&i.set(r,o);return!0}deleteSource(t){return this.ySources.has(t)?(this.ySources.delete(t),this.localSourceBuffer.delete(t),!0):!1}checkSpatialConflict(t,e){const i=this.getPositionFromYSource(e);if(!i)return null;for(const[s,r]of this.ySources){if(s===t)continue;const o=this.getPositionFromYSource(r);if(!o)continue;const a=this.compute3DDistance(i,o);if(a<Wf)return{id:s,distance:a,source:r}}return null}findNearestSource(t){if(!t)return null;let e=null,i=Wf;for(const[s,r]of this.ySources){const o=this.getPositionFromYSource(r);if(!o)continue;const a=this.compute3DDistance(t,o);a<i&&(i=a,e={id:s,distance:a,position:o,source:r})}return e}resolveSpatialConflict(t,e){var s,r,o,a;const i=this.userId;(r=(s=e.source)==null?void 0:s.get)!=null&&r.call(s,"userId");{const l=new Date(t.createdAt||Date.now()),c=new Date(((a=(o=e.source)==null?void 0:o.get)==null?void 0:a.call(o,"createdAt"))||Date.now());return l<c?{action:"replace",winnerId:i,winnerTime:l}:{action:"reject",reason:"existing_is_earlier",existingTime:c}}}resolveConflict(t,e,i){var o,a,l,c,u,h,f,p;this.getPositionFromYSource(e),this.getPositionFromYSource(i.source);const s=e.get("id")||t,r=((a=(o=i.source)==null?void 0:o.get)==null?void 0:a.call(o,"id"))||i.id;e.get("userId"),(c=(l=i.source)==null?void 0:l.get)!=null&&c.call(l,"userId");{const _=new Date(e.get("createdAt")||Date.now()),g=new Date(((h=(u=i.source)==null?void 0:u.get)==null?void 0:h.call(u,"createdAt"))||Date.now());_<g||i.id;const d=_<g?i.id:t,m=_<g?_:g,E=_<g?g:_;d===t?(this.ySources.delete(t),(f=this.onConflict)==null||f.call(this,{type:"spatial_duplicate",winner:r,loser:s,distance:i.distance,resolution:"existing_wins",reason:"earlier_timestamp",winnerTime:m.toISOString(),loserTime:E.toISOString()})):(this.ySources.delete(i.id),(p=this.onConflict)==null||p.call(this,{type:"spatial_duplicate",winner:s,loser:r,distance:i.distance,resolution:"incoming_wins",reason:"earlier_timestamp",winnerTime:m.toISOString(),loserTime:E.toISOString()}))}}compute3DDistance(t,e){const i=(t.x||0)-(e.x||0),s=(t.y||0)-(e.y||0),r=(t.z||0)-(e.z||0);return Math.sqrt(i*i+s*s+r*r)}getPositionFromYSource(t){if(!t)return null;const e=t.get("position");return e?e instanceof on?{x:e.get("x"),y:e.get("y"),z:e.get("z")}:e:null}ySourceToObj(t,e){if(!e)return null;const i=e.get("position"),s=e.get("worldPosition");return{id:e.get("id")||t,name:e.get("name")||"",type:e.get("type")||"unknown",userId:e.get("userId")||"",redshift:e.get("redshift")||0,notes:e.get("notes")||"",version:e.get("version")||1,createdAt:e.get("createdAt")||"",position:i instanceof on?{x:i.get("x"),y:i.get("y"),z:i.get("z")}:i,worldPosition:s instanceof on?{x:s.get("x"),y:s.get("y"),z:s.get("z")}:s}}getAllSources(){const t=[];for(const[e,i]of this.ySources){const s=this.ySourceToObj(e,i);s&&t.push(s)}return t}getSourceById(t){const e=this.ySources.get(t);return e?this.ySourceToObj(t,e):null}getSourceCount(){return this.ySources.size}}const bh=Ax("data",()=>{const n=te(null),t=te({x:0,y:0,z:0}),e=te(null),i=te([]),s=te(null),r=te(null),o=te(!1),a=te(null),l=te([]);let c=null;const u=crypto.randomUUID(),h=te({r:[{pos:0,val:0},{pos:.5,val:.5},{pos:1,val:1}],g:[{pos:0,val:0},{pos:.5,val:.5},{pos:1,val:1}],b:[{pos:0,val:0},{pos:.5,val:.5},{pos:1,val:1}],a:[{pos:0,val:0},{pos:.3,val:.1},{pos:.7,val:.3},{pos:1,val:.8}]}),f=te({sampleRate:.5,brightness:1,density:1,threshold:.05,channelMix:{r:0,g:1,b:2}}),p=te({cameraPosition:{x:0,y:0,z:3},rotation:{x:0,y:0,z:0},zoom:1});function _(T){c&&c.disconnect(),c=new uE(T,u),c.onRemoteAdd=D=>{i.value.find(y=>y.id===D.id)||i.value.push(D)},c.onRemoteUpdate=D=>{const V=i.value.findIndex(y=>y.id===D.id);V>=0&&(i.value[V]=D)},c.onRemoteDelete=D=>{const V=i.value.findIndex(y=>y.id===D);V>=0&&i.value.splice(V,1)},c.onConflict=D=>{l.value.push({...D,timestamp:new Date().toISOString()}),g()},c.connect("ws://localhost:8080/ws")}function g(){c&&(i.value=c.getAllSources())}async function d(T){o.value=!0,a.value=null;try{const V=await(await fetch(`/api/cube/${T}`)).json();n.value=V.data,t.value=V.dimensions,e.value=V.wcs,i.value=V.sources||[],_(T);for(const y of i.value)c.addSource(y)}catch(D){a.value=D.message}finally{o.value=!1}}async function m(T,D,V){try{const y=await fetch(`/api/spectrum?x=${T}&y=${D}&z=${V}`);return r.value=await y.json(),r.value}catch(y){return a.value=y.message,null}}async function E(T){try{let D=null;if(c){if(D=c.addSource(T),D.status==="rejected")return a.value="该位置附近已存在标记，操作被拒绝（空间去重）",null;if(D.status==="merged"){g();const A=c.getSourceById(D.id);if(A)try{await fetch("/api/sources",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...A,cube_id:"default",status:"merged"})})}catch(lt){console.warn("Failed to sync merged source to server:",lt)}return D}}const y=await(await fetch("/api/sources",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({...T,cube_id:"default",userId:u})})).json();return!c&&y?i.value.push(y):c&&g(),y}catch(D){return a.value=D.message,null}}async function S(T,D){c&&(c.updateSource(T,D),g());try{await fetch(`/api/sources/${T}`,{method:"PUT",headers:{"Content-Type":"application/json"},body:JSON.stringify(D)})}catch(V){a.value=V.message}}async function b(T){if(c)c.deleteSource(T),g();else{const D=i.value.findIndex(V=>V.id===T);D>=0&&i.value.splice(D,1)}try{await fetch(`/api/sources/${T}`,{method:"DELETE"})}catch(D){a.value=D.message}}function L(T,D){h.value[T]=D}function R(T){Object.assign(f.value,T)}return{volumeData:n,dataDimensions:t,wcsInfo:e,sources:i,selectedSource:s,currentSpectrum:r,isLoading:o,error:a,conflictEvents:l,transferFunction:h,renderSettings:f,viewState:p,loadCubeData:d,loadSpectrum:m,addSource:E,updateSource:S,deleteSource:b,updateTransferFunction:L,updateRenderSettings:R,initCRDT:_}}),c_=(n,t)=>{const e=n.__vccOpts||n;for(const[i,s]of t)e[i]=s;return e},hE={class:"sidebar"},fE={class:"panel"},dE={class:"panel"},pE={class:"slider-container"},mE={class:"slider-label"},gE={class:"slider-container"},_E={class:"slider-label"},vE={class:"slider-container"},xE={class:"slider-label"},SE={class:"slider-container"},yE={class:"slider-label"},ME={class:"panel"},EE={class:"channel-selector"},bE={class:"tf-editor"},wE={class:"panel"},TE={class:"slider-container"},AE={class:"slider-label"},CE={class:"slider-container"},RE={class:"slider-label"},LE={class:"slider-container"},PE={class:"slider-label"},DE={class:"panel"},IE={class:"panel-title"},UE={class:"source-list"},NE=["onClick"],OE={class:"source-name"},FE={class:"source-type"},kE={key:0,style:{color:"#888","font-size":"12px"}},BE={__name:"Sidebar",setup(n){const t=bh(),e=te(""),i=te("a"),s=te(null),r=te(!1),o=te(-1);To(()=>{a()}),qn(()=>t.transferFunction,()=>{a()},{deep:!0}),qn(i,()=>{a()});function a(){const _=s.value;if(!_)return;const g=_.getContext("2d"),d=_.getBoundingClientRect();_.width=d.width*window.devicePixelRatio,_.height=d.height*window.devicePixelRatio,g.scale(window.devicePixelRatio,window.devicePixelRatio);const m=d.width,E=d.height,S=10;g.fillStyle="#000",g.fillRect(0,0,m,E),g.strokeStyle="#333",g.lineWidth=1;for(let R=0;R<=4;R++){const T=S+(E-2*S)*(R/4);g.beginPath(),g.moveTo(S,T),g.lineTo(m-S,T),g.stroke()}const b=t.transferFunction[i.value],L=g.createLinearGradient(S,0,m-S,0);i.value==="r"?(L.addColorStop(0,"#000"),L.addColorStop(1,"#ff6b6b")):i.value==="g"?(L.addColorStop(0,"#000"),L.addColorStop(1,"#4ecdc4")):i.value==="b"?(L.addColorStop(0,"#000"),L.addColorStop(1,"#45b7d1")):(L.addColorStop(0,"#333"),L.addColorStop(1,"#fff")),g.fillStyle=L,g.fillRect(S,E-S,m-2*S,4),g.strokeStyle=i.value==="r"?"#ff6b6b":i.value==="g"?"#4ecdc4":i.value==="b"?"#45b7d1":"#fff",g.lineWidth=2,g.beginPath(),b.forEach((R,T)=>{const D=S+R.pos*(m-2*S),V=E-S-R.val*(E-2*S);T===0?g.moveTo(D,V):g.lineTo(D,V)}),g.stroke(),b.forEach((R,T)=>{const D=S+R.pos*(m-2*S),V=E-S-R.val*(E-2*S);g.beginPath(),g.arc(D,V,6,0,Math.PI*2),g.fillStyle="rgba(233, 69, 96, 0.8)",g.fill(),g.strokeStyle="#fff",g.lineWidth=1,g.stroke()})}function l(_){const g=s.value.getBoundingClientRect(),d=_.clientX-g.left,m=_.clientY-g.top,E=t.transferFunction[i.value],S=10,b=g.width,L=g.height;for(let R=0;R<E.length;R++){const T=S+E[R].pos*(b-2*S),D=L-S-E[R].val*(L-2*S);if(Math.sqrt((d-T)**2+(m-D)**2)<15){r.value=!0,o.value=R;return}}}function c(_){if(!r.value||o.value<0)return;const g=s.value.getBoundingClientRect(),d=Math.max(0,Math.min(1,(_.clientX-g.left-10)/(g.width-20))),m=Math.max(0,Math.min(1,1-(_.clientY-g.top-10)/(g.height-20))),E=[...t.transferFunction[i.value]];E[o.value]={pos:d,val:m},o.value>0&&(E[o.value].pos=Math.max(E[o.value-1].pos+.01,d)),o.value<E.length-1&&(E[o.value].pos=Math.min(E[o.value+1].pos-.01,E[o.value].pos)),t.updateTransferFunction(i.value,E)}function u(){r.value=!1,o.value=-1}function h(){e.value&&t.loadCubeData(e.value)}function f(_){t.selectedSource=_}function p(){console.log("导出源目标列表...")}return(_,g)=>(Ln(),Gi("div",hE,[ot("div",fE,[g[13]||(g[13]=ot("div",{class:"panel-title"},"📊 数据加载",-1)),ui(ot("select",{class:"data-select","onUpdate:modelValue":g[0]||(g[0]=d=>e.value=d)},[...g[12]||(g[12]=[ot("option",{value:""},"选择数据立方体...",-1),ot("option",{value:"cube1"},"M81 星系团 - HI 波段",-1),ot("option",{value:"cube2"},"Orion 星云 - CO 波段",-1),ot("option",{value:"cube3"},"模拟数据立方体",-1)])],512),[[mx,e.value]]),ot("button",{class:"btn btn-primary",style:{width:"100%","margin-top":"8px"},onClick:h},ce(le(t).isLoading?"加载中...":"加载数据"),1)]),ot("div",dE,[g[18]||(g[18]=ot("div",{class:"panel-title"},"🎨 渲染设置",-1)),ot("div",pE,[ot("div",mE,[g[14]||(g[14]=ot("span",null,"采样率",-1)),ot("span",null,ce(le(t).renderSettings.sampleRate.toFixed(2)),1)]),ui(ot("input",{type:"range","onUpdate:modelValue":g[1]||(g[1]=d=>le(t).renderSettings.sampleRate=d),min:"0.1",max:"2",step:"0.1"},null,512),[[Fi,le(t).renderSettings.sampleRate,void 0,{number:!0}]])]),ot("div",gE,[ot("div",_E,[g[15]||(g[15]=ot("span",null,"亮度",-1)),ot("span",null,ce(le(t).renderSettings.brightness.toFixed(2)),1)]),ui(ot("input",{type:"range","onUpdate:modelValue":g[2]||(g[2]=d=>le(t).renderSettings.brightness=d),min:"0.1",max:"3",step:"0.1"},null,512),[[Fi,le(t).renderSettings.brightness,void 0,{number:!0}]])]),ot("div",vE,[ot("div",xE,[g[16]||(g[16]=ot("span",null,"密度",-1)),ot("span",null,ce(le(t).renderSettings.density.toFixed(2)),1)]),ui(ot("input",{type:"range","onUpdate:modelValue":g[3]||(g[3]=d=>le(t).renderSettings.density=d),min:"0.1",max:"2",step:"0.1"},null,512),[[Fi,le(t).renderSettings.density,void 0,{number:!0}]])]),ot("div",SE,[ot("div",yE,[g[17]||(g[17]=ot("span",null,"阈值",-1)),ot("span",null,ce(le(t).renderSettings.threshold.toFixed(3)),1)]),ui(ot("input",{type:"range","onUpdate:modelValue":g[4]||(g[4]=d=>le(t).renderSettings.threshold=d),min:"0",max:"0.5",step:"0.01"},null,512),[[Fi,le(t).renderSettings.threshold,void 0,{number:!0}]])])]),ot("div",ME,[g[19]||(g[19]=ot("div",{class:"panel-title"},"🌈 传输函数",-1)),ot("div",EE,[ot("button",{class:vs(["channel-btn red",{active:i.value==="r"}]),onClick:g[5]||(g[5]=d=>i.value="r")},"R",2),ot("button",{class:vs(["channel-btn green",{active:i.value==="g"}]),onClick:g[6]||(g[6]=d=>i.value="g")},"G",2),ot("button",{class:vs(["channel-btn blue",{active:i.value==="b"}]),onClick:g[7]||(g[7]=d=>i.value="b")},"B",2),ot("button",{class:vs(["channel-btn",{active:i.value==="a"}]),onClick:g[8]||(g[8]=d=>i.value="a")},"α",2)]),ot("div",bE,[ot("canvas",{ref_key:"tfCanvas",ref:s,class:"tf-canvas",onMousedown:l,onMousemove:c,onMouseup:u},null,544)])]),ot("div",wE,[g[23]||(g[23]=ot("div",{class:"panel-title"},"🔭 RGB 通道混合",-1)),ot("div",TE,[ot("div",AE,[g[20]||(g[20]=ot("span",{style:{color:"#ff6b6b"}},"红通道波段",-1)),ot("span",null,ce(le(t).renderSettings.channelMix.r),1)]),ui(ot("input",{type:"range","onUpdate:modelValue":g[9]||(g[9]=d=>le(t).renderSettings.channelMix.r=d),min:"0",max:"2",step:"1"},null,512),[[Fi,le(t).renderSettings.channelMix.r,void 0,{number:!0}]])]),ot("div",CE,[ot("div",RE,[g[21]||(g[21]=ot("span",{style:{color:"#4ecdc4"}},"绿通道波段",-1)),ot("span",null,ce(le(t).renderSettings.channelMix.g),1)]),ui(ot("input",{type:"range","onUpdate:modelValue":g[10]||(g[10]=d=>le(t).renderSettings.channelMix.g=d),min:"0",max:"2",step:"1"},null,512),[[Fi,le(t).renderSettings.channelMix.g,void 0,{number:!0}]])]),ot("div",LE,[ot("div",PE,[g[22]||(g[22]=ot("span",{style:{color:"#45b7d1"}},"蓝通道波段",-1)),ot("span",null,ce(le(t).renderSettings.channelMix.b),1)]),ui(ot("input",{type:"range","onUpdate:modelValue":g[11]||(g[11]=d=>le(t).renderSettings.channelMix.b=d),min:"0",max:"2",step:"1"},null,512),[[Fi,le(t).renderSettings.channelMix.b,void 0,{number:!0}]])])]),ot("div",DE,[ot("div",IE,"⭐ 源目标列表 ("+ce(le(t).sources.length)+")",1),ot("div",UE,[(Ln(!0),Gi(Gn,null,av(le(t).sources,d=>(Ln(),Gi("div",{key:d.id||d.name,class:"source-item",onClick:m=>f(d)},[ot("span",OE,ce(d.name),1),ot("span",FE,ce(d.type),1)],8,NE))),128)),le(t).sources.length===0?(Ln(),Gi("div",kE," 暂无标记源，在 3D 视图中点击添加 ")):au("",!0)]),ot("button",{class:"btn btn-secondary",style:{width:"100%","margin-top":"8px"},onClick:p}," 导出 VO Table ")])]))}},zE=c_(BE,[["__scopeId","data-v-a5104ae6"]]);/**
 * @license
 * Copyright 2010-2023 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const wh="162",Hs={ROTATE:0,DOLLY:1,PAN:2},Vs={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},HE=0,Xf=1,VE=2,u_=1,GE=2,hi=3,Qi=0,en=1,gi=2,ji=0,xr=1,$f=2,jf=3,Yf=4,WE=5,gs=100,XE=101,$E=102,qf=103,Kf=104,jE=200,YE=201,qE=202,KE=203,Mu=204,Eu=205,ZE=206,JE=207,QE=208,tb=209,eb=210,nb=211,ib=212,sb=213,rb=214,ob=0,ab=1,lb=2,Ka=3,cb=4,ub=5,hb=6,fb=7,h_=0,db=1,pb=2,Yi=0,mb=1,gb=2,_b=3,vb=4,xb=5,Sb=6,yb=7,f_=300,Cr=301,Rr=302,bu=303,wu=304,Ul=306,Tu=1e3,an=1001,Au=1002,Oe=1003,Zf=1004,Hr=1005,Xe=1006,mc=1007,Ss=1008,yi=1009,Mb=1010,Eb=1011,Th=1012,d_=1013,Xi=1014,_i=1015,Mo=1016,p_=1017,m_=1018,ws=1020,bb=1021,yn=1023,wb=1024,Tb=1025,Ts=1026,Lr=1027,g_=1028,__=1029,Ab=1030,v_=1031,x_=1033,gc=33776,_c=33777,vc=33778,xc=33779,Jf=35840,Qf=35841,td=35842,ed=35843,S_=36196,nd=37492,id=37496,sd=37808,rd=37809,od=37810,ad=37811,ld=37812,cd=37813,ud=37814,hd=37815,fd=37816,dd=37817,pd=37818,md=37819,gd=37820,_d=37821,Sc=36492,vd=36494,xd=36495,Cb=36283,Sd=36284,yd=36285,Md=36286,Rb=3200,Lb=3201,Pb=0,Db=1,Vi="",Hn="srgb",es="srgb-linear",Ah="display-p3",Nl="display-p3-linear",Za="linear",pe="srgb",Ja="rec709",Qa="p3",Gs=7680,Ed=519,Ib=512,Ub=513,Nb=514,y_=515,Ob=516,Fb=517,kb=518,Bb=519,bd=35044,wd="300 es",Cu=1035,vi=2e3,tl=2001;class Fs{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;const i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;const s=this._listeners[t];if(s!==void 0){const r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;const i=this._listeners[t.type];if(i!==void 0){t.target=this;const s=i.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}}const He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],oo=Math.PI/180,Ru=180/Math.PI;function No(){const n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]).toLowerCase()}function Qe(n,t,e){return Math.max(t,Math.min(e,n))}function zb(n,t){return(n%t+t)%t}function yc(n,t,e){return(1-e)*n+e*t}function Td(n){return(n&n-1)===0&&n!==0}function Lu(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vr(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function sn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Hb={DEG2RAD:oo};class Ht{constructor(t=0,e=0){Ht.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*i-o*s+t.x,this.y=r*s+o*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Yt{constructor(t,e,i,s,r,o,a,l,c){Yt.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c)}set(t,e,i,s,r,o,a,l,c){const u=this.elements;return u[0]=t,u[1]=s,u[2]=a,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],_=i[8],g=s[0],d=s[3],m=s[6],E=s[1],S=s[4],b=s[7],L=s[2],R=s[5],T=s[8];return r[0]=o*g+a*E+l*L,r[3]=o*d+a*S+l*R,r[6]=o*m+a*b+l*T,r[1]=c*g+u*E+h*L,r[4]=c*d+u*S+h*R,r[7]=c*m+u*b+h*T,r[2]=f*g+p*E+_*L,r[5]=f*d+p*S+_*R,r[8]=f*m+p*b+_*T,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-i*r*u+i*a*l+s*r*c-s*o*l}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=u*o-a*c,f=a*l-u*r,p=c*r-o*l,_=e*h+i*f+s*p;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);const g=1/_;return t[0]=h*g,t[1]=(s*c-u*i)*g,t[2]=(a*i-s*o)*g,t[3]=f*g,t[4]=(u*e-s*l)*g,t[5]=(s*r-a*e)*g,t[6]=p*g,t[7]=(i*l-c*e)*g,t[8]=(o*e-i*r)*g,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,o,a){const l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*o+c*a)+o+t,-s*c,s*l,-s*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(Mc.makeScale(t,e)),this}rotate(t){return this.premultiply(Mc.makeRotation(-t)),this}translate(t,e){return this.premultiply(Mc.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Mc=new Yt;function M_(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function el(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Vb(){const n=el("canvas");return n.style.display="block",n}const Ad={};function Gb(n){n in Ad||(Ad[n]=!0,console.warn(n))}const Cd=new Yt().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Rd=new Yt().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),jo={[es]:{transfer:Za,primaries:Ja,toReference:n=>n,fromReference:n=>n},[Hn]:{transfer:pe,primaries:Ja,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Nl]:{transfer:Za,primaries:Qa,toReference:n=>n.applyMatrix3(Rd),fromReference:n=>n.applyMatrix3(Cd)},[Ah]:{transfer:pe,primaries:Qa,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Rd),fromReference:n=>n.applyMatrix3(Cd).convertLinearToSRGB()}},Wb=new Set([es,Nl]),re={enabled:!0,_workingColorSpace:es,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Wb.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;const i=jo[t].toReference,s=jo[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return jo[n].primaries},getTransfer:function(n){return n===Vi?Za:jo[n].transfer}};function Sr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ec(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ws;class E_{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ws===void 0&&(Ws=el("canvas")),Ws.width=t.width,Ws.height=t.height;const i=Ws.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ws}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=el("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=Sr(r[o]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Sr(e[i]/255)*255):e[i]=Sr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let Xb=0;class b_{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Xb++}),this.uuid=No(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(bc(s[o].image)):r.push(bc(s[o]))}else r=bc(s);i.url=r}return e||(t.images[this.uuid]=i),i}}function bc(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?E_.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let $b=0;class nn extends Fs{constructor(t=nn.DEFAULT_IMAGE,e=nn.DEFAULT_MAPPING,i=an,s=an,r=Xe,o=Ss,a=yn,l=yi,c=nn.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$b++}),this.uuid=No(),this.name="",this.source=new b_(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ht(0,0),this.repeat=new Ht(1,1),this.center=new Ht(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Yt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==f_)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Tu:t.x=t.x-Math.floor(t.x);break;case an:t.x=t.x<0?0:1;break;case Au:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Tu:t.y=t.y-Math.floor(t.y);break;case an:t.y=t.y<0?0:1;break;case Au:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}}nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=f_;nn.DEFAULT_ANISOTROPY=1;class Fe{constructor(t=0,e=0,i=0,s=1){Fe.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*i+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*i+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*i+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*i+o[11]*s+o[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r;const l=t.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],_=l[9],g=l[2],d=l[6],m=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-g)<.01&&Math.abs(_-d)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+g)<.1&&Math.abs(_+d)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const S=(c+1)/2,b=(p+1)/2,L=(m+1)/2,R=(u+f)/4,T=(h+g)/4,D=(_+d)/4;return S>b&&S>L?S<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(S),s=R/i,r=T/i):b>L?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=R/s,r=D/s):L<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(L),i=T/r,s=D/r),this.set(i,s,r,e),this}let E=Math.sqrt((d-_)*(d-_)+(h-g)*(h-g)+(f-u)*(f-u));return Math.abs(E)<.001&&(E=1),this.x=(d-_)/E,this.y=(h-g)/E,this.z=(f-u)/E,this.w=Math.acos((c+p+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class jb extends Fs{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Fe(0,0,t,e),this.scissorTest=!1,this.viewport=new Fe(0,0,t,e);const s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xe,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);const r=new nn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];const o=i.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const e=Object.assign({},t.texture.image);return this.texture.source=new b_(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Ps extends jb{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class w_ extends nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class T_ extends nn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Oe,this.minFilter=Oe,this.wrapR=an,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ds{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,o,a){let l=i[s+0],c=i[s+1],u=i[s+2],h=i[s+3];const f=r[o+0],p=r[o+1],_=r[o+2],g=r[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h;return}if(a===1){t[e+0]=f,t[e+1]=p,t[e+2]=_,t[e+3]=g;return}if(h!==g||l!==f||c!==p||u!==_){let d=1-a;const m=l*f+c*p+u*_+h*g,E=m>=0?1:-1,S=1-m*m;if(S>Number.EPSILON){const L=Math.sqrt(S),R=Math.atan2(L,m*E);d=Math.sin(d*R)/L,a=Math.sin(a*R)/L}const b=a*E;if(l=l*d+f*b,c=c*d+p*b,u=u*d+_*b,h=h*d+g*b,d===1-a){const L=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=L,c*=L,u*=L,h*=L}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=h}static multiplyQuaternionsFlat(t,e,i,s,r,o){const a=i[s],l=i[s+1],c=i[s+2],u=i[s+3],h=r[o],f=r[o+1],p=r[o+2],_=r[o+3];return t[e]=a*_+u*h+l*p-c*f,t[e+1]=l*_+u*f+c*h-a*p,t[e+2]=c*_+u*p+a*f-l*h,t[e+3]=u*_-a*h-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(s/2),h=a(r/2),f=l(i/2),p=l(s/2),_=l(r/2);switch(o){case"XYZ":this._x=f*u*h+c*p*_,this._y=c*p*h-f*u*_,this._z=c*u*_+f*p*h,this._w=c*u*h-f*p*_;break;case"YXZ":this._x=f*u*h+c*p*_,this._y=c*p*h-f*u*_,this._z=c*u*_-f*p*h,this._w=c*u*h+f*p*_;break;case"ZXY":this._x=f*u*h-c*p*_,this._y=c*p*h+f*u*_,this._z=c*u*_+f*p*h,this._w=c*u*h-f*p*_;break;case"ZYX":this._x=f*u*h-c*p*_,this._y=c*p*h+f*u*_,this._z=c*u*_-f*p*h,this._w=c*u*h+f*p*_;break;case"YZX":this._x=f*u*h+c*p*_,this._y=c*p*h+f*u*_,this._z=c*u*_-f*p*h,this._w=c*u*h-f*p*_;break;case"XZY":this._x=f*u*h-c*p*_,this._y=c*p*h-f*u*_,this._z=c*u*_+f*p*h,this._w=c*u*h+f*p*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],s=e[4],r=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],h=e[10],f=i+a+h;if(f>0){const p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-c)*p,this._z=(o-s)*p}else if(i>a&&i>h){const p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(s+o)/p,this._z=(r+c)/p}else if(a>h){const p=2*Math.sqrt(1+a-i-h);this._w=(r-c)/p,this._x=(s+o)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+h-i-a);this._w=(o-s)/p,this._x=(r+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,s=t._y,r=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=i*u+o*a+s*c-r*l,this._y=s*u+o*l+r*a-i*c,this._z=r*u+o*c+i*l-s*a,this._w=o*u-i*a-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,s=this._y,r=this._z,o=this._w;let a=o*t._w+i*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=i,this._y=s,this._z=r,this;const l=1-a*a;if(l<=Number.EPSILON){const p=1-e;return this._w=p*o+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=s*h+this._y*f,this._z=r*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class F{constructor(t=0,e=0,i=0){F.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Ld.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Ld.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*o,this}applyQuaternion(t){const e=this.x,i=this.y,s=this.z,r=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*s-a*i),u=2*(a*e-r*s),h=2*(r*i-o*e);return this.x=e+l*c+o*h-a*u,this.y=i+l*u+a*c-r*h,this.z=s+l*h+r*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,s=t.y,r=t.z,o=e.x,a=e.y,l=e.z;return this.x=s*l-r*a,this.y=r*o-i*l,this.z=i*a-s*o,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return wc.copy(this).projectOnVector(t),this.sub(wc)}reflect(t){return this.sub(wc.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Qe(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const wc=new F,Ld=new Ds;class Or{constructor(t=new F(1/0,1/0,1/0),e=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=Tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Tn):Tn.fromBufferAttribute(r,o),Tn.applyMatrix4(t.matrixWorld),this.expandByPoint(Tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Yo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Yo.copy(i.boundingBox)),Yo.applyMatrix4(t.matrixWorld),this.union(Yo)}const s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Tn),Tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Gr),qo.subVectors(this.max,Gr),Xs.subVectors(t.a,Gr),$s.subVectors(t.b,Gr),js.subVectors(t.c,Gr),Pi.subVectors($s,Xs),Di.subVectors(js,$s),as.subVectors(Xs,js);let e=[0,-Pi.z,Pi.y,0,-Di.z,Di.y,0,-as.z,as.y,Pi.z,0,-Pi.x,Di.z,0,-Di.x,as.z,0,-as.x,-Pi.y,Pi.x,0,-Di.y,Di.x,0,-as.y,as.x,0];return!Tc(e,Xs,$s,js,qo)||(e=[1,0,0,0,1,0,0,0,1],!Tc(e,Xs,$s,js,qo))?!1:(Ko.crossVectors(Pi,Di),e=[Ko.x,Ko.y,Ko.z],Tc(e,Xs,$s,js,qo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ri),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const ri=[new F,new F,new F,new F,new F,new F,new F,new F],Tn=new F,Yo=new Or,Xs=new F,$s=new F,js=new F,Pi=new F,Di=new F,as=new F,Gr=new F,qo=new F,Ko=new F,ls=new F;function Tc(n,t,e,i,s){for(let r=0,o=n.length-3;r<=o;r+=3){ls.fromArray(n,r);const a=s.x*Math.abs(ls.x)+s.y*Math.abs(ls.y)+s.z*Math.abs(ls.z),l=t.dot(ls),c=e.dot(ls),u=i.dot(ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}const Yb=new Or,Wr=new F,Ac=new F;class Ol{constructor(t=new F,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):Yb.setFromPoints(t).getCenter(i);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Wr.subVectors(t,this.center);const e=Wr.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Wr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ac.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Wr.copy(t.center).add(Ac)),this.expandByPoint(Wr.copy(t.center).sub(Ac))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const oi=new F,Cc=new F,Zo=new F,Ii=new F,Rc=new F,Jo=new F,Lc=new F;class Fl{constructor(t=new F,e=new F(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,oi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=oi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(oi.copy(this.origin).addScaledVector(this.direction,e),oi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Cc.copy(t).add(e).multiplyScalar(.5),Zo.copy(e).sub(t).normalize(),Ii.copy(this.origin).sub(Cc);const r=t.distanceTo(e)*.5,o=-this.direction.dot(Zo),a=Ii.dot(this.direction),l=-Ii.dot(Zo),c=Ii.lengthSq(),u=Math.abs(1-o*o);let h,f,p,_;if(u>0)if(h=o*l-a,f=o*a-l,_=r*u,h>=0)if(f>=-_)if(f<=_){const g=1/u;h*=g,f*=g,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-_?(h=Math.max(0,-(-o*r+a)),f=h>0?-r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c):f<=_?(h=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(h=Math.max(0,-(o*r+a)),f=h>0?r:Math.min(Math.max(-r,-l),r),p=-h*h+f*(f+2*l)+c);else f=o>0?-r:r,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),s&&s.copy(Cc).addScaledVector(Zo,f),p}intersectSphere(t,e){oi.subVectors(t.center,this.origin);const i=oi.dot(this.direction),s=oi.dot(oi)-i*i,r=t.radius*t.radius;if(s>r)return null;const o=Math.sqrt(r-s),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,o,a,l;const c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,o=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,o=(t.min.y-f.y)*u),i>o||r>s||((r>i||isNaN(i))&&(i=r),(o<s||isNaN(s))&&(s=o),h>=0?(a=(t.min.z-f.z)*h,l=(t.max.z-f.z)*h):(a=(t.max.z-f.z)*h,l=(t.min.z-f.z)*h),i>l||a>s)||((a>i||i!==i)&&(i=a),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,oi)!==null}intersectTriangle(t,e,i,s,r){Rc.subVectors(e,t),Jo.subVectors(i,t),Lc.crossVectors(Rc,Jo);let o=this.direction.dot(Lc),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,t);const l=a*this.direction.dot(Jo.crossVectors(Ii,Jo));if(l<0)return null;const c=a*this.direction.dot(Rc.cross(Ii));if(c<0||l+c>o)return null;const u=-a*Ii.dot(Lc);return u<0?null:this.at(u/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ye{constructor(t,e,i,s,r,o,a,l,c,u,h,f,p,_,g,d){ye.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,o,a,l,c,u,h,f,p,_,g,d)}set(t,e,i,s,r,o,a,l,c,u,h,f,p,_,g,d){const m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=o,m[9]=a,m[13]=l,m[2]=c,m[6]=u,m[10]=h,m[14]=f,m[3]=p,m[7]=_,m[11]=g,m[15]=d,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ye().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,s=1/Ys.setFromMatrixColumn(t,0).length(),r=1/Ys.setFromMatrixColumn(t,1).length(),o=1/Ys.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*o,e[9]=i[9]*o,e[10]=i[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,s=t.y,r=t.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(s),c=Math.sin(s),u=Math.cos(r),h=Math.sin(r);if(t.order==="XYZ"){const f=o*u,p=o*h,_=a*u,g=a*h;e[0]=l*u,e[4]=-l*h,e[8]=c,e[1]=p+_*c,e[5]=f-g*c,e[9]=-a*l,e[2]=g-f*c,e[6]=_+p*c,e[10]=o*l}else if(t.order==="YXZ"){const f=l*u,p=l*h,_=c*u,g=c*h;e[0]=f+g*a,e[4]=_*a-p,e[8]=o*c,e[1]=o*h,e[5]=o*u,e[9]=-a,e[2]=p*a-_,e[6]=g+f*a,e[10]=o*l}else if(t.order==="ZXY"){const f=l*u,p=l*h,_=c*u,g=c*h;e[0]=f-g*a,e[4]=-o*h,e[8]=_+p*a,e[1]=p+_*a,e[5]=o*u,e[9]=g-f*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){const f=o*u,p=o*h,_=a*u,g=a*h;e[0]=l*u,e[4]=_*c-p,e[8]=f*c+g,e[1]=l*h,e[5]=g*c+f,e[9]=p*c-_,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){const f=o*l,p=o*c,_=a*l,g=a*c;e[0]=l*u,e[4]=g-f*h,e[8]=_*h+p,e[1]=h,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=p*h+_,e[10]=f-g*h}else if(t.order==="XZY"){const f=o*l,p=o*c,_=a*l,g=a*c;e[0]=l*u,e[4]=-h,e[8]=c*u,e[1]=f*h+g,e[5]=o*u,e[9]=p*h-_,e[2]=_*h-p,e[6]=a*u,e[10]=g*h+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qb,t,Kb)}lookAt(t,e,i){const s=this.elements;return hn.subVectors(t,e),hn.lengthSq()===0&&(hn.z=1),hn.normalize(),Ui.crossVectors(i,hn),Ui.lengthSq()===0&&(Math.abs(i.z)===1?hn.x+=1e-4:hn.z+=1e-4,hn.normalize(),Ui.crossVectors(i,hn)),Ui.normalize(),Qo.crossVectors(hn,Ui),s[0]=Ui.x,s[4]=Qo.x,s[8]=hn.x,s[1]=Ui.y,s[5]=Qo.y,s[9]=hn.y,s[2]=Ui.z,s[6]=Qo.z,s[10]=hn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,s=e.elements,r=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],_=i[2],g=i[6],d=i[10],m=i[14],E=i[3],S=i[7],b=i[11],L=i[15],R=s[0],T=s[4],D=s[8],V=s[12],y=s[1],A=s[5],lt=s[9],ht=s[13],N=s[2],it=s[6],G=s[10],q=s[14],W=s[3],rt=s[7],ft=s[11],vt=s[15];return r[0]=o*R+a*y+l*N+c*W,r[4]=o*T+a*A+l*it+c*rt,r[8]=o*D+a*lt+l*G+c*ft,r[12]=o*V+a*ht+l*q+c*vt,r[1]=u*R+h*y+f*N+p*W,r[5]=u*T+h*A+f*it+p*rt,r[9]=u*D+h*lt+f*G+p*ft,r[13]=u*V+h*ht+f*q+p*vt,r[2]=_*R+g*y+d*N+m*W,r[6]=_*T+g*A+d*it+m*rt,r[10]=_*D+g*lt+d*G+m*ft,r[14]=_*V+g*ht+d*q+m*vt,r[3]=E*R+S*y+b*N+L*W,r[7]=E*T+S*A+b*it+L*rt,r[11]=E*D+S*lt+b*G+L*ft,r[15]=E*V+S*ht+b*q+L*vt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],h=t[6],f=t[10],p=t[14],_=t[3],g=t[7],d=t[11],m=t[15];return _*(+r*l*h-s*c*h-r*a*f+i*c*f+s*a*p-i*l*p)+g*(+e*l*p-e*c*f+r*o*f-s*o*p+s*c*u-r*l*u)+d*(+e*c*h-e*a*p-r*o*h+i*o*p+r*a*u-i*c*u)+m*(-s*a*u-e*l*h+e*a*f+s*o*h-i*o*f+i*l*u)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],h=t[9],f=t[10],p=t[11],_=t[12],g=t[13],d=t[14],m=t[15],E=h*d*c-g*f*c+g*l*p-a*d*p-h*l*m+a*f*m,S=_*f*c-u*d*c-_*l*p+o*d*p+u*l*m-o*f*m,b=u*g*c-_*h*c+_*a*p-o*g*p-u*a*m+o*h*m,L=_*h*l-u*g*l-_*a*f+o*g*f+u*a*d-o*h*d,R=e*E+i*S+s*b+r*L;if(R===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const T=1/R;return t[0]=E*T,t[1]=(g*f*r-h*d*r-g*s*p+i*d*p+h*s*m-i*f*m)*T,t[2]=(a*d*r-g*l*r+g*s*c-i*d*c-a*s*m+i*l*m)*T,t[3]=(h*l*r-a*f*r-h*s*c+i*f*c+a*s*p-i*l*p)*T,t[4]=S*T,t[5]=(u*d*r-_*f*r+_*s*p-e*d*p-u*s*m+e*f*m)*T,t[6]=(_*l*r-o*d*r-_*s*c+e*d*c+o*s*m-e*l*m)*T,t[7]=(o*f*r-u*l*r+u*s*c-e*f*c-o*s*p+e*l*p)*T,t[8]=b*T,t[9]=(_*h*r-u*g*r-_*i*p+e*g*p+u*i*m-e*h*m)*T,t[10]=(o*g*r-_*a*r+_*i*c-e*g*c-o*i*m+e*a*m)*T,t[11]=(u*a*r-o*h*r-u*i*c+e*h*c+o*i*p-e*a*p)*T,t[12]=L*T,t[13]=(u*g*s-_*h*s+_*i*f-e*g*f-u*i*d+e*h*d)*T,t[14]=(_*a*s-o*g*s-_*i*l+e*g*l+o*i*d-e*a*d)*T,t[15]=(o*h*s-u*a*s+u*i*l-e*h*l-o*i*f+e*a*f)*T,this}scale(t){const e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),s=Math.sin(e),r=1-i,o=t.x,a=t.y,l=t.z,c=r*o,u=r*a;return this.set(c*o+i,c*a-s*l,c*l+s*a,0,c*a+s*l,u*a+i,u*l-s*o,0,c*l-s*a,u*l+s*o,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,o){return this.set(1,i,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){const s=this.elements,r=e._x,o=e._y,a=e._z,l=e._w,c=r+r,u=o+o,h=a+a,f=r*c,p=r*u,_=r*h,g=o*u,d=o*h,m=a*h,E=l*c,S=l*u,b=l*h,L=i.x,R=i.y,T=i.z;return s[0]=(1-(g+m))*L,s[1]=(p+b)*L,s[2]=(_-S)*L,s[3]=0,s[4]=(p-b)*R,s[5]=(1-(f+m))*R,s[6]=(d+E)*R,s[7]=0,s[8]=(_+S)*T,s[9]=(d-E)*T,s[10]=(1-(f+g))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){const s=this.elements;let r=Ys.set(s[0],s[1],s[2]).length();const o=Ys.set(s[4],s[5],s[6]).length(),a=Ys.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],An.copy(this);const c=1/r,u=1/o,h=1/a;return An.elements[0]*=c,An.elements[1]*=c,An.elements[2]*=c,An.elements[4]*=u,An.elements[5]*=u,An.elements[6]*=u,An.elements[8]*=h,An.elements[9]*=h,An.elements[10]*=h,e.setFromRotationMatrix(An),i.x=r,i.y=o,i.z=a,this}makePerspective(t,e,i,s,r,o,a=vi){const l=this.elements,c=2*r/(e-t),u=2*r/(i-s),h=(e+t)/(e-t),f=(i+s)/(i-s);let p,_;if(a===vi)p=-(o+r)/(o-r),_=-2*o*r/(o-r);else if(a===tl)p=-o/(o-r),_=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,o,a=vi){const l=this.elements,c=1/(e-t),u=1/(i-s),h=1/(o-r),f=(e+t)*c,p=(i+s)*u;let _,g;if(a===vi)_=(o+r)*h,g=-2*h;else if(a===tl)_=r*h,g=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=g,l[14]=-_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ys=new F,An=new ye,qb=new F(0,0,0),Kb=new F(1,1,1),Ui=new F,Qo=new F,hn=new F,Pd=new ye,Dd=new Ds;class Ti{constructor(t=0,e=0,i=0,s=Ti.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const s=t.elements,r=s[0],o=s[4],a=s[8],l=s[1],c=s[5],u=s[9],h=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Pd.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Pd,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Dd.setFromEuler(this),this.setFromQuaternion(Dd,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Ti.DEFAULT_ORDER="XYZ";class Ch{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let Zb=0;const Id=new F,qs=new Ds,ai=new ye,ta=new F,Xr=new F,Jb=new F,Qb=new Ds,Ud=new F(1,0,0),Nd=new F(0,1,0),Od=new F(0,0,1),tw={type:"added"},ew={type:"removed"},Pc={type:"childadded",child:null},Dc={type:"childremoved",child:null};class cn extends Fs{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zb++}),this.uuid=No(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=cn.DEFAULT_UP.clone();const t=new F,e=new Ti,i=new Ds,s=new F(1,1,1);function r(){i.setFromEuler(e,!1)}function o(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ye},normalMatrix:{value:new Yt}}),this.matrix=new ye,this.matrixWorld=new ye,this.matrixAutoUpdate=cn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ch,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.multiply(qs),this}rotateOnWorldAxis(t,e){return qs.setFromAxisAngle(t,e),this.quaternion.premultiply(qs),this}rotateX(t){return this.rotateOnAxis(Ud,t)}rotateY(t){return this.rotateOnAxis(Nd,t)}rotateZ(t){return this.rotateOnAxis(Od,t)}translateOnAxis(t,e){return Id.copy(t).applyQuaternion(this.quaternion),this.position.add(Id.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Ud,t)}translateY(t){return this.translateOnAxis(Nd,t)}translateZ(t){return this.translateOnAxis(Od,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ai.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ta.copy(t):ta.set(t,e,i);const s=this.parent;this.updateWorldMatrix(!0,!1),Xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ai.lookAt(Xr,ta,this.up):ai.lookAt(ta,Xr,this.up),this.quaternion.setFromRotationMatrix(ai),s&&(ai.extractRotation(s.matrixWorld),qs.setFromRotationMatrix(ai),this.quaternion.premultiply(qs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(tw),Pc.child=t,this.dispatchEvent(Pc),Pc.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ew),Dc.child=t,this.dispatchEvent(Dc),Dc.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ai.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ai.multiply(t.parent.matrixWorld)),t.applyMatrix4(ai),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){const o=this.children[i].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,t,Jb),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Xr,Qb,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,s=e.length;i<s;i++){const r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){const s=this.children;for(let r=0,o=s.length;r<o;r++){const a=s[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);const a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){const l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const h=l[c];r(t.shapes,h)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(t.materials,this.material[l]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){const l=this.animations[a];s.animations.push(r(t.animations,l))}}if(e){const a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),h=o(t.shapes),f=o(t.skeletons),p=o(t.animations),_=o(t.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),_.length>0&&(i.nodes=_)}return i.object=s,i;function o(a){const l=[];for(const c in a){const u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const s=t.children[i];this.add(s.clone())}return this}}cn.DEFAULT_UP=new F(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Cn=new F,li=new F,Ic=new F,ci=new F,Ks=new F,Zs=new F,Fd=new F,Uc=new F,Nc=new F,Oc=new F;class Rn{constructor(t=new F,e=new F,i=new F){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Cn.subVectors(t,e),s.cross(Cn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Cn.subVectors(s,e),li.subVectors(i,e),Ic.subVectors(t,e);const o=Cn.dot(Cn),a=Cn.dot(li),l=Cn.dot(Ic),c=li.dot(li),u=li.dot(Ic),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;const f=1/h,p=(c*l-a*u)*f,_=(o*u-a*l)*f;return r.set(1-p-_,_,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ci)===null?!1:ci.x>=0&&ci.y>=0&&ci.x+ci.y<=1}static getInterpolation(t,e,i,s,r,o,a,l){return this.getBarycoord(t,e,i,s,ci)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ci.x),l.addScaledVector(o,ci.y),l.addScaledVector(a,ci.z),l)}static isFrontFacing(t,e,i,s){return Cn.subVectors(i,e),li.subVectors(t,e),Cn.cross(li).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Cn.subVectors(this.c,this.b),li.subVectors(this.a,this.b),Cn.cross(li).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Rn.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return Rn.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return Rn.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return Rn.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Rn.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,s=this.b,r=this.c;let o,a;Ks.subVectors(s,i),Zs.subVectors(r,i),Uc.subVectors(t,i);const l=Ks.dot(Uc),c=Zs.dot(Uc);if(l<=0&&c<=0)return e.copy(i);Nc.subVectors(t,s);const u=Ks.dot(Nc),h=Zs.dot(Nc);if(u>=0&&h<=u)return e.copy(s);const f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(i).addScaledVector(Ks,o);Oc.subVectors(t,r);const p=Ks.dot(Oc),_=Zs.dot(Oc);if(_>=0&&p<=_)return e.copy(r);const g=p*c-l*_;if(g<=0&&c>=0&&_<=0)return a=c/(c-_),e.copy(i).addScaledVector(Zs,a);const d=u*_-p*h;if(d<=0&&h-u>=0&&p-_>=0)return Fd.subVectors(r,s),a=(h-u)/(h-u+(p-_)),e.copy(s).addScaledVector(Fd,a);const m=1/(d+g+f);return o=g*m,a=f*m,e.copy(i).addScaledVector(Ks,o).addScaledVector(Zs,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const A_={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},ea={h:0,s:0,l:0};function Fc(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}class ee{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Hn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,re.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=re.workingColorSpace){return this.r=t,this.g=e,this.b=i,re.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=re.workingColorSpace){if(t=zb(t,1),e=Qe(e,0,1),i=Qe(i,0,1),e===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+e):i+e-i*e,o=2*i-r;this.r=Fc(o,r,t+1/3),this.g=Fc(o,r,t),this.b=Fc(o,r,t-1/3)}return re.toWorkingColorSpace(this,s),this}setStyle(t,e=Hn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r;const o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){const r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Hn){const i=A_[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Sr(t.r),this.g=Sr(t.g),this.b=Sr(t.b),this}copyLinearToSRGB(t){return this.r=Ec(t.r),this.g=Ec(t.g),this.b=Ec(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Hn){return re.fromWorkingColorSpace(Ve.copy(this),t),Math.round(Qe(Ve.r*255,0,255))*65536+Math.round(Qe(Ve.g*255,0,255))*256+Math.round(Qe(Ve.b*255,0,255))}getHexString(t=Hn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=re.workingColorSpace){re.fromWorkingColorSpace(Ve.copy(this),e);const i=Ve.r,s=Ve.g,r=Ve.b,o=Math.max(i,s,r),a=Math.min(i,s,r);let l,c;const u=(a+o)/2;if(a===o)l=0,c=0;else{const h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(s-r)/h+(s<r?6:0);break;case s:l=(r-i)/h+2;break;case r:l=(i-s)/h+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=re.workingColorSpace){return re.fromWorkingColorSpace(Ve.copy(this),e),t.r=Ve.r,t.g=Ve.g,t.b=Ve.b,t}getStyle(t=Hn){re.fromWorkingColorSpace(Ve.copy(this),t);const e=Ve.r,i=Ve.g,s=Ve.b;return t!==Hn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(ea);const i=yc(Ni.h,ea.h,e),s=yc(Ni.s,ea.s,e),r=yc(Ni.l,ea.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ve=new ee;ee.NAMES=A_;let nw=0;class Oo extends Fs{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nw++}),this.uuid=No(),this.name="",this.type="Material",this.blending=xr,this.side=Qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Mu,this.blendDst=Eu,this.blendEquation=gs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ee(0,0,0),this.blendAlpha=0,this.depthFunc=Ka,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ed,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Gs,this.stencilZFail=Gs,this.stencilZPass=Gs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==xr&&(i.blending=this.blending),this.side!==Qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Mu&&(i.blendSrc=this.blendSrc),this.blendDst!==Eu&&(i.blendDst=this.blendDst),this.blendEquation!==gs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ka&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ed&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Gs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Gs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Gs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const o=[];for(const a in r){const l=r[a];delete l.metadata,o.push(l)}return o}if(e){const r=s(t.textures),o=s(t.images);r.length>0&&(i.textures=r),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class C_ extends Oo{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ee(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ti,this.combine=h_,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const be=new F,na=new Ht;class Kn{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=bd,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=_i,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Gb("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)na.fromBufferAttribute(this,e),na.applyMatrix3(t),this.setXY(e,na.x,na.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix3(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyMatrix4(t),this.setXYZ(e,be.x,be.y,be.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.applyNormalMatrix(t),this.setXYZ(e,be.x,be.y,be.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)be.fromBufferAttribute(this,e),be.transformDirection(t),this.setXYZ(e,be.x,be.y,be.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Vr(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=sn(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Vr(e,this.array)),e}setX(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Vr(e,this.array)),e}setY(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Vr(e,this.array)),e}setZ(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Vr(e,this.array)),e}setW(t,e){return this.normalized&&(e=sn(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array),s=sn(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=sn(e,this.array),i=sn(i,this.array),s=sn(s,this.array),r=sn(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==bd&&(t.usage=this.usage),t}}class R_ extends Kn{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class L_ extends Kn{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class En extends Kn{constructor(t,e,i){super(new Float32Array(t),e,i)}}let iw=0;const _n=new ye,kc=new cn,Js=new F,fn=new Or,$r=new Or,De=new F;class ei extends Fs{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:iw++}),this.uuid=No(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(M_(t)?L_:R_)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new Yt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return _n.makeRotationFromQuaternion(t),this.applyMatrix4(_n),this}rotateX(t){return _n.makeRotationX(t),this.applyMatrix4(_n),this}rotateY(t){return _n.makeRotationY(t),this.applyMatrix4(_n),this}rotateZ(t){return _n.makeRotationZ(t),this.applyMatrix4(_n),this}translate(t,e,i){return _n.makeTranslation(t,e,i),this.applyMatrix4(_n),this}scale(t,e,i){return _n.makeScale(t,e,i),this.applyMatrix4(_n),this}lookAt(t){return kc.lookAt(t),kc.updateMatrix(),this.applyMatrix4(kc.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Js).negate(),this.translate(Js.x,Js.y,Js.z),this}setFromPoints(t){const e=[];for(let i=0,s=t.length;i<s;i++){const r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new En(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Or);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){const r=e[i];fn.setFromBufferAttribute(r),this.morphTargetsRelative?(De.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(De),De.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(De)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ol);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(t){const i=this.boundingSphere.center;if(fn.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){const a=e[r];$r.setFromBufferAttribute(a),this.morphTargetsRelative?(De.addVectors(fn.min,$r.min),fn.expandByPoint(De),De.addVectors(fn.max,$r.max),fn.expandByPoint(De)):(fn.expandByPoint($r.min),fn.expandByPoint($r.max))}fn.getCenter(i);let s=0;for(let r=0,o=t.count;r<o;r++)De.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(De));if(e)for(let r=0,o=e.length;r<o;r++){const a=e[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)De.fromBufferAttribute(a,c),l&&(Js.fromBufferAttribute(t,c),De.add(Js)),s=Math.max(s,i.distanceToSquared(De))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kn(new Float32Array(4*i.count),4));const o=this.getAttribute("tangent"),a=[],l=[];for(let D=0;D<i.count;D++)a[D]=new F,l[D]=new F;const c=new F,u=new F,h=new F,f=new Ht,p=new Ht,_=new Ht,g=new F,d=new F;function m(D,V,y){c.fromBufferAttribute(i,D),u.fromBufferAttribute(i,V),h.fromBufferAttribute(i,y),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,V),_.fromBufferAttribute(r,y),u.sub(c),h.sub(c),p.sub(f),_.sub(f);const A=1/(p.x*_.y-_.x*p.y);isFinite(A)&&(g.copy(u).multiplyScalar(_.y).addScaledVector(h,-p.y).multiplyScalar(A),d.copy(h).multiplyScalar(p.x).addScaledVector(u,-_.x).multiplyScalar(A),a[D].add(g),a[V].add(g),a[y].add(g),l[D].add(d),l[V].add(d),l[y].add(d))}let E=this.groups;E.length===0&&(E=[{start:0,count:t.count}]);for(let D=0,V=E.length;D<V;++D){const y=E[D],A=y.start,lt=y.count;for(let ht=A,N=A+lt;ht<N;ht+=3)m(t.getX(ht+0),t.getX(ht+1),t.getX(ht+2))}const S=new F,b=new F,L=new F,R=new F;function T(D){L.fromBufferAttribute(s,D),R.copy(L);const V=a[D];S.copy(V),S.sub(L.multiplyScalar(L.dot(V))).normalize(),b.crossVectors(R,V);const A=b.dot(l[D])<0?-1:1;o.setXYZW(D,S.x,S.y,S.z,A)}for(let D=0,V=E.length;D<V;++D){const y=E[D],A=y.start,lt=y.count;for(let ht=A,N=A+lt;ht<N;ht+=3)T(t.getX(ht+0)),T(t.getX(ht+1)),T(t.getX(ht+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);const s=new F,r=new F,o=new F,a=new F,l=new F,c=new F,u=new F,h=new F;if(t)for(let f=0,p=t.count;f<p;f+=3){const _=t.getX(f+0),g=t.getX(f+1),d=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,g),o.fromBufferAttribute(e,d),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),a.fromBufferAttribute(i,_),l.fromBufferAttribute(i,g),c.fromBufferAttribute(i,d),a.add(u),l.add(u),c.add(u),i.setXYZ(_,a.x,a.y,a.z),i.setXYZ(g,l.x,l.y,l.z),i.setXYZ(d,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),o.fromBufferAttribute(e,f+2),u.subVectors(o,r),h.subVectors(s,r),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)De.fromBufferAttribute(t,e),De.normalize(),t.setXYZ(e,De.x,De.y,De.z)}toNonIndexed(){function t(a,l){const c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u);let p=0,_=0;for(let g=0,d=l.length;g<d;g++){a.isInterleavedBufferAttribute?p=l[g]*a.data.stride+a.offset:p=l[g]*u;for(let m=0;m<u;m++)f[_++]=c[p++]}return new Kn(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new ei,i=this.index.array,s=this.attributes;for(const a in s){const l=s[a],c=t(l,i);e.setAttribute(a,c)}const r=this.morphAttributes;for(const a in r){const l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){const f=c[u],p=t(f,i);l.push(p)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;const o=this.groups;for(let a=0,l=o.length;a<l;a++){const c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const s={};let r=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){const p=c[h];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);const o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));const a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone(e));const s=t.attributes;for(const c in s){const u=s[c];this.setAttribute(c,u.clone(e))}const r=t.morphAttributes;for(const c in r){const u=[],h=r[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;const o=t.groups;for(let c=0,u=o.length;c<u;c++){const h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}const a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const kd=new ye,cs=new Fl,ia=new Ol,Bd=new F,Qs=new F,tr=new F,er=new F,Bc=new F,sa=new F,ra=new Ht,oa=new Ht,aa=new Ht,zd=new F,Hd=new F,Vd=new F,la=new F,ca=new F;class jn extends cn{constructor(t=new ei,e=new C_){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,o=i.morphTargetsRelative;e.fromBufferAttribute(s,t);const a=this.morphTargetInfluences;if(r&&a){sa.set(0,0,0);for(let l=0,c=r.length;l<c;l++){const u=a[l],h=r[l];u!==0&&(Bc.fromBufferAttribute(h,t),o?sa.addScaledVector(Bc,u):sa.addScaledVector(Bc.sub(e),u))}e.add(sa)}return e}raycast(t,e){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(r),cs.copy(t.ray).recast(t.near),!(ia.containsPoint(cs.origin)===!1&&(cs.intersectSphere(ia,Bd)===null||cs.origin.distanceToSquared(Bd)>(t.far-t.near)**2))&&(kd.copy(r).invert(),cs.copy(t.ray).applyMatrix4(kd),!(i.boundingBox!==null&&cs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,cs)))}_computeIntersections(t,e,i){let s;const r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,f=r.groups,p=r.drawRange;if(a!==null)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){const d=f[_],m=o[d.materialIndex],E=Math.max(d.start,p.start),S=Math.min(a.count,Math.min(d.start+d.count,p.start+p.count));for(let b=E,L=S;b<L;b+=3){const R=a.getX(b),T=a.getX(b+1),D=a.getX(b+2);s=ua(this,m,t,i,c,u,h,R,T,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),g=Math.min(a.count,p.start+p.count);for(let d=_,m=g;d<m;d+=3){const E=a.getX(d),S=a.getX(d+1),b=a.getX(d+2);s=ua(this,o,t,i,c,u,h,E,S,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(o))for(let _=0,g=f.length;_<g;_++){const d=f[_],m=o[d.materialIndex],E=Math.max(d.start,p.start),S=Math.min(l.count,Math.min(d.start+d.count,p.start+p.count));for(let b=E,L=S;b<L;b+=3){const R=b,T=b+1,D=b+2;s=ua(this,m,t,i,c,u,h,R,T,D),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=d.materialIndex,e.push(s))}}else{const _=Math.max(0,p.start),g=Math.min(l.count,p.start+p.count);for(let d=_,m=g;d<m;d+=3){const E=d,S=d+1,b=d+2;s=ua(this,o,t,i,c,u,h,E,S,b),s&&(s.faceIndex=Math.floor(d/3),e.push(s))}}}}function sw(n,t,e,i,s,r,o,a){let l;if(t.side===en?l=i.intersectTriangle(o,r,s,!0,a):l=i.intersectTriangle(s,r,o,t.side===Qi,a),l===null)return null;ca.copy(a),ca.applyMatrix4(n.matrixWorld);const c=e.ray.origin.distanceTo(ca);return c<e.near||c>e.far?null:{distance:c,point:ca.clone(),object:n}}function ua(n,t,e,i,s,r,o,a,l,c){n.getVertexPosition(a,Qs),n.getVertexPosition(l,tr),n.getVertexPosition(c,er);const u=sw(n,t,e,i,Qs,tr,er,la);if(u){s&&(ra.fromBufferAttribute(s,a),oa.fromBufferAttribute(s,l),aa.fromBufferAttribute(s,c),u.uv=Rn.getInterpolation(la,Qs,tr,er,ra,oa,aa,new Ht)),r&&(ra.fromBufferAttribute(r,a),oa.fromBufferAttribute(r,l),aa.fromBufferAttribute(r,c),u.uv1=Rn.getInterpolation(la,Qs,tr,er,ra,oa,aa,new Ht)),o&&(zd.fromBufferAttribute(o,a),Hd.fromBufferAttribute(o,l),Vd.fromBufferAttribute(o,c),u.normal=Rn.getInterpolation(la,Qs,tr,er,zd,Hd,Vd,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a,b:l,c,normal:new F,materialIndex:0};Rn.getNormal(Qs,tr,er,h.normal),u.face=h}return u}class Is extends ei{constructor(t=1,e=1,i=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:o};const a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);const l=[],c=[],u=[],h=[];let f=0,p=0;_("z","y","x",-1,-1,i,e,t,o,r,0),_("z","y","x",1,-1,i,e,-t,o,r,1),_("x","z","y",1,1,t,i,e,s,o,2),_("x","z","y",1,-1,t,i,-e,s,o,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new En(c,3)),this.setAttribute("normal",new En(u,3)),this.setAttribute("uv",new En(h,2));function _(g,d,m,E,S,b,L,R,T,D,V){const y=b/T,A=L/D,lt=b/2,ht=L/2,N=R/2,it=T+1,G=D+1;let q=0,W=0;const rt=new F;for(let ft=0;ft<G;ft++){const vt=ft*A-ht;for(let Et=0;Et<it;Et++){const Ot=Et*y-lt;rt[g]=Ot*E,rt[d]=vt*S,rt[m]=N,c.push(rt.x,rt.y,rt.z),rt[g]=0,rt[d]=0,rt[m]=R>0?1:-1,u.push(rt.x,rt.y,rt.z),h.push(Et/T),h.push(1-ft/D),q+=1}}for(let ft=0;ft<D;ft++)for(let vt=0;vt<T;vt++){const Et=f+vt+it*ft,Ot=f+vt+it*(ft+1),J=f+(vt+1)+it*(ft+1),k=f+(vt+1)+it*ft;l.push(Et,Ot,k),l.push(Ot,J,k),W+=6}a.addGroup(p,W,V),p+=W,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Is(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function Pr(n){const t={};for(const e in n){t[e]={};for(const i in n[e]){const s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ze(n){const t={};for(let e=0;e<n.length;e++){const i=Pr(n[e]);for(const s in i)t[s]=i[s]}return t}function rw(n){const t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function P_(n){return n.getRenderTarget()===null?n.outputColorSpace:re.workingColorSpace}const ow={clone:Pr,merge:Ze};var aw=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lw=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Ai extends Oo{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=aw,this.fragmentShader=lw,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Pr(t.uniforms),this.uniformsGroups=rw(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const s in this.uniforms){const o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class D_ extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ye,this.projectionMatrix=new ye,this.projectionMatrixInverse=new ye,this.coordinateSystem=vi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Oi=new F,Gd=new Ht,Wd=new Ht;class vn extends D_{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=Ru*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(oo*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ru*2*Math.atan(Math.tan(oo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z),Oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Oi.x,Oi.y).multiplyScalar(-t/Oi.z)}getViewSize(t,e){return this.getViewBounds(t,Gd,Wd),e.subVectors(Wd,Gd)}setViewOffset(t,e,i,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(oo*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s;const o=this.view;if(this.view!==null&&this.view.enabled){const l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*s/l,e-=o.offsetY*i/c,s*=o.width/l,i*=o.height/c}const a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const nr=-90,ir=1;class cw extends cn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new vn(nr,ir,t,e);s.layers=this.layers,this.add(s);const r=new vn(nr,ir,t,e);r.layers=this.layers,this.add(r);const o=new vn(nr,ir,t,e);o.layers=this.layers,this.add(o);const a=new vn(nr,ir,t,e);a.layers=this.layers,this.add(a);const l=new vn(nr,ir,t,e);l.layers=this.layers,this.add(l);const c=new vn(nr,ir,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,s,r,o,a,l]=e;for(const c of e)this.remove(c);if(t===vi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===tl)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[r,o,a,l,c,u]=this.children,h=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;const g=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,o),t.setRenderTarget(i,2,s),t.render(e,a),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=g,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(h,f,p),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}}class I_ extends nn{constructor(t,e,i,s,r,o,a,l,c,u){t=t!==void 0?t:[],e=e!==void 0?e:Cr,super(t,e,i,s,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class uw extends Ps{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new I_(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Xe}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Is(5,5,5),r=new Ai({name:"CubemapFromEquirect",uniforms:Pr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:en,blending:ji});r.uniforms.tEquirect.value=e;const o=new jn(s,r),a=e.minFilter;return e.minFilter===Ss&&(e.minFilter=Xe),new cw(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,i,s){const r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,i,s);t.setRenderTarget(r)}}const zc=new F,hw=new F,fw=new Yt;class zi{constructor(t=new F(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const s=zc.subVectors(i,e).cross(hw.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(zc),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||fw.getNormalMatrix(t),s=this.coplanarPoint(zc).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const us=new Ol,ha=new F;class Rh{constructor(t=new zi,e=new zi,i=new zi,s=new zi,r=new zi,o=new zi){this.planes=[t,e,i,s,r,o]}set(t,e,i,s,r,o){const a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(i),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=vi){const i=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],l=s[3],c=s[4],u=s[5],h=s[6],f=s[7],p=s[8],_=s[9],g=s[10],d=s[11],m=s[12],E=s[13],S=s[14],b=s[15];if(i[0].setComponents(l-r,f-c,d-p,b-m).normalize(),i[1].setComponents(l+r,f+c,d+p,b+m).normalize(),i[2].setComponents(l+o,f+u,d+_,b+E).normalize(),i[3].setComponents(l-o,f-u,d-_,b-E).normalize(),i[4].setComponents(l-a,f-h,d-g,b-S).normalize(),e===vi)i[5].setComponents(l+a,f+h,d+g,b+S).normalize();else if(e===tl)i[5].setComponents(a,h,g,S).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(t){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(t.matrixWorld),this.intersectsSphere(us)}intersectsSphere(t){const e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const s=e[i];if(ha.x=s.normal.x>0?t.max.x:t.min.x,ha.y=s.normal.y>0?t.max.y:t.min.y,ha.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ha)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function U_(){let n=null,t=!1,e=null,i=null;function s(r,o){e(r,o),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function dw(n,t){const e=t.isWebGL2,i=new WeakMap;function s(c,u){const h=c.array,f=c.usage,p=h.byteLength,_=n.createBuffer();n.bindBuffer(u,_),n.bufferData(u,h,f),c.onUploadCallback();let g;if(h instanceof Float32Array)g=n.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)g=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else g=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)g=n.SHORT;else if(h instanceof Uint32Array)g=n.UNSIGNED_INT;else if(h instanceof Int32Array)g=n.INT;else if(h instanceof Int8Array)g=n.BYTE;else if(h instanceof Uint8Array)g=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)g=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:_,type:g,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,u,h){const f=u.array,p=u._updateRange,_=u.updateRanges;if(n.bindBuffer(h,c),p.count===-1&&_.length===0&&n.bufferSubData(h,0,f),_.length!==0){for(let g=0,d=_.length;g<d;g++){const m=_[g];e?n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f,m.start,m.count):n.bufferSubData(h,m.start*f.BYTES_PER_ELEMENT,f.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(h,p.offset*f.BYTES_PER_ELEMENT,f,p.offset,p.count):n.bufferSubData(h,p.offset*f.BYTES_PER_ELEMENT,f.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);const u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function l(c,u){if(c.isGLBufferAttribute){const f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);const h=i.get(c);if(h===void 0)i.set(c,s(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}class kl extends ei{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};const r=t/2,o=e/2,a=Math.floor(i),l=Math.floor(s),c=a+1,u=l+1,h=t/a,f=e/l,p=[],_=[],g=[],d=[];for(let m=0;m<u;m++){const E=m*f-o;for(let S=0;S<c;S++){const b=S*h-r;_.push(b,-E,0),g.push(0,0,1),d.push(S/a),d.push(1-m/l)}}for(let m=0;m<l;m++)for(let E=0;E<a;E++){const S=E+c*m,b=E+c*(m+1),L=E+1+c*(m+1),R=E+1+c*m;p.push(S,b,R),p.push(b,L,R)}this.setIndex(p),this.setAttribute("position",new En(_,3)),this.setAttribute("normal",new En(g,3)),this.setAttribute("uv",new En(d,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kl(t.width,t.height,t.widthSegments,t.heightSegments)}}var pw=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,mw=`#ifdef USE_ALPHAHASH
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
#endif`,gw=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_w=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vw=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xw=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sw=`#ifdef USE_AOMAP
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
#endif`,yw=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Mw=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Ew=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,bw=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ww=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Tw=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Aw=`#ifdef USE_IRIDESCENCE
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
#endif`,Cw=`#ifdef USE_BUMPMAP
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
#endif`,Rw=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pw=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Dw=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Iw=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Uw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nw=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Ow=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Fw=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,kw=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Bw=`vec3 transformedNormal = objectNormal;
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
#endif`,zw=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Hw=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vw=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Gw=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ww="gl_FragColor = linearToOutputTexel( gl_FragColor );",Xw=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,$w=`#ifdef USE_ENVMAP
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
#endif`,jw=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yw=`#ifdef USE_ENVMAP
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
#endif`,qw=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Kw=`#ifdef USE_ENVMAP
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
#endif`,Zw=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jw=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Qw=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,tT=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eT=`#ifdef USE_GRADIENTMAP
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
}`,nT=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,iT=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sT=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,rT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,oT=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,aT=`#ifdef USE_ENVMAP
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
#endif`,lT=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,cT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,uT=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,hT=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,fT=`PhysicalMaterial material;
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
#endif`,dT=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,pT=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,mT=`#if defined( RE_IndirectDiffuse )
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
#endif`,gT=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_T=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,vT=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xT=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,ST=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,yT=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,MT=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ET=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bT=`#if defined( USE_POINTS_UV )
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
#endif`,wT=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,TT=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,AT=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,CT=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,RT=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,LT=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,PT=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,DT=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,IT=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,UT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,NT=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,OT=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,FT=`#ifdef USE_NORMALMAP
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
#endif`,kT=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,BT=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,zT=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,HT=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,VT=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,GT=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,WT=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,XT=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$T=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,jT=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,YT=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,qT=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,KT=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,ZT=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,JT=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,QT=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,tA=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,eA=`#ifdef USE_SKINNING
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
#endif`,nA=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,iA=`#ifdef USE_SKINNING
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
#endif`,sA=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,rA=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,oA=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,aA=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,lA=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,cA=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,fA=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dA=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const pA=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,mA=`uniform sampler2D t2D;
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
}`,gA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_A=`#ifdef ENVMAP_TYPE_CUBE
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
}`,vA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xA=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,SA=`#include <common>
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
}`,yA=`#if DEPTH_PACKING == 3200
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
	#endif
}`,MA=`#define DISTANCE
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
}`,EA=`#define DISTANCE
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
}`,bA=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,wA=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,TA=`uniform float scale;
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
}`,AA=`uniform vec3 diffuse;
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
}`,CA=`#include <common>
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
}`,RA=`uniform vec3 diffuse;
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
}`,LA=`#define LAMBERT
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
}`,PA=`#define LAMBERT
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
}`,DA=`#define MATCAP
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
}`,IA=`#define MATCAP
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
}`,UA=`#define NORMAL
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
}`,NA=`#define NORMAL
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
}`,OA=`#define PHONG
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
}`,FA=`#define PHONG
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
}`,kA=`#define STANDARD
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
}`,BA=`#define STANDARD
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
}`,zA=`#define TOON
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
}`,HA=`#define TOON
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
}`,VA=`uniform float size;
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
}`,GA=`uniform vec3 diffuse;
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
}`,WA=`#include <common>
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
}`,XA=`uniform vec3 color;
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
}`,$A=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,jA=`uniform vec3 diffuse;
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
}`,jt={alphahash_fragment:pw,alphahash_pars_fragment:mw,alphamap_fragment:gw,alphamap_pars_fragment:_w,alphatest_fragment:vw,alphatest_pars_fragment:xw,aomap_fragment:Sw,aomap_pars_fragment:yw,batching_pars_vertex:Mw,batching_vertex:Ew,begin_vertex:bw,beginnormal_vertex:ww,bsdfs:Tw,iridescence_fragment:Aw,bumpmap_pars_fragment:Cw,clipping_planes_fragment:Rw,clipping_planes_pars_fragment:Lw,clipping_planes_pars_vertex:Pw,clipping_planes_vertex:Dw,color_fragment:Iw,color_pars_fragment:Uw,color_pars_vertex:Nw,color_vertex:Ow,common:Fw,cube_uv_reflection_fragment:kw,defaultnormal_vertex:Bw,displacementmap_pars_vertex:zw,displacementmap_vertex:Hw,emissivemap_fragment:Vw,emissivemap_pars_fragment:Gw,colorspace_fragment:Ww,colorspace_pars_fragment:Xw,envmap_fragment:$w,envmap_common_pars_fragment:jw,envmap_pars_fragment:Yw,envmap_pars_vertex:qw,envmap_physical_pars_fragment:aT,envmap_vertex:Kw,fog_vertex:Zw,fog_pars_vertex:Jw,fog_fragment:Qw,fog_pars_fragment:tT,gradientmap_pars_fragment:eT,lightmap_fragment:nT,lightmap_pars_fragment:iT,lights_lambert_fragment:sT,lights_lambert_pars_fragment:rT,lights_pars_begin:oT,lights_toon_fragment:lT,lights_toon_pars_fragment:cT,lights_phong_fragment:uT,lights_phong_pars_fragment:hT,lights_physical_fragment:fT,lights_physical_pars_fragment:dT,lights_fragment_begin:pT,lights_fragment_maps:mT,lights_fragment_end:gT,logdepthbuf_fragment:_T,logdepthbuf_pars_fragment:vT,logdepthbuf_pars_vertex:xT,logdepthbuf_vertex:ST,map_fragment:yT,map_pars_fragment:MT,map_particle_fragment:ET,map_particle_pars_fragment:bT,metalnessmap_fragment:wT,metalnessmap_pars_fragment:TT,morphinstance_vertex:AT,morphcolor_vertex:CT,morphnormal_vertex:RT,morphtarget_pars_vertex:LT,morphtarget_vertex:PT,normal_fragment_begin:DT,normal_fragment_maps:IT,normal_pars_fragment:UT,normal_pars_vertex:NT,normal_vertex:OT,normalmap_pars_fragment:FT,clearcoat_normal_fragment_begin:kT,clearcoat_normal_fragment_maps:BT,clearcoat_pars_fragment:zT,iridescence_pars_fragment:HT,opaque_fragment:VT,packing:GT,premultiplied_alpha_fragment:WT,project_vertex:XT,dithering_fragment:$T,dithering_pars_fragment:jT,roughnessmap_fragment:YT,roughnessmap_pars_fragment:qT,shadowmap_pars_fragment:KT,shadowmap_pars_vertex:ZT,shadowmap_vertex:JT,shadowmask_pars_fragment:QT,skinbase_vertex:tA,skinning_pars_vertex:eA,skinning_vertex:nA,skinnormal_vertex:iA,specularmap_fragment:sA,specularmap_pars_fragment:rA,tonemapping_fragment:oA,tonemapping_pars_fragment:aA,transmission_fragment:lA,transmission_pars_fragment:cA,uv_pars_fragment:uA,uv_pars_vertex:hA,uv_vertex:fA,worldpos_vertex:dA,background_vert:pA,background_frag:mA,backgroundCube_vert:gA,backgroundCube_frag:_A,cube_vert:vA,cube_frag:xA,depth_vert:SA,depth_frag:yA,distanceRGBA_vert:MA,distanceRGBA_frag:EA,equirect_vert:bA,equirect_frag:wA,linedashed_vert:TA,linedashed_frag:AA,meshbasic_vert:CA,meshbasic_frag:RA,meshlambert_vert:LA,meshlambert_frag:PA,meshmatcap_vert:DA,meshmatcap_frag:IA,meshnormal_vert:UA,meshnormal_frag:NA,meshphong_vert:OA,meshphong_frag:FA,meshphysical_vert:kA,meshphysical_frag:BA,meshtoon_vert:zA,meshtoon_frag:HA,points_vert:VA,points_frag:GA,shadow_vert:WA,shadow_frag:XA,sprite_vert:$A,sprite_frag:jA},Mt={common:{diffuse:{value:new ee(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Yt}},envmap:{envMap:{value:null},envMapRotation:{value:new Yt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Yt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Yt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Yt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Yt},normalScale:{value:new Ht(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Yt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Yt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Yt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Yt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ee(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ee(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0},uvTransform:{value:new Yt}},sprite:{diffuse:{value:new ee(16777215)},opacity:{value:1},center:{value:new Ht(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Yt},alphaMap:{value:null},alphaMapTransform:{value:new Yt},alphaTest:{value:0}}},Xn={basic:{uniforms:Ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.fog]),vertexShader:jt.meshbasic_vert,fragmentShader:jt.meshbasic_frag},lambert:{uniforms:Ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new ee(0)}}]),vertexShader:jt.meshlambert_vert,fragmentShader:jt.meshlambert_frag},phong:{uniforms:Ze([Mt.common,Mt.specularmap,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,Mt.lights,{emissive:{value:new ee(0)},specular:{value:new ee(1118481)},shininess:{value:30}}]),vertexShader:jt.meshphong_vert,fragmentShader:jt.meshphong_frag},standard:{uniforms:Ze([Mt.common,Mt.envmap,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.roughnessmap,Mt.metalnessmap,Mt.fog,Mt.lights,{emissive:{value:new ee(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag},toon:{uniforms:Ze([Mt.common,Mt.aomap,Mt.lightmap,Mt.emissivemap,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.gradientmap,Mt.fog,Mt.lights,{emissive:{value:new ee(0)}}]),vertexShader:jt.meshtoon_vert,fragmentShader:jt.meshtoon_frag},matcap:{uniforms:Ze([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,Mt.fog,{matcap:{value:null}}]),vertexShader:jt.meshmatcap_vert,fragmentShader:jt.meshmatcap_frag},points:{uniforms:Ze([Mt.points,Mt.fog]),vertexShader:jt.points_vert,fragmentShader:jt.points_frag},dashed:{uniforms:Ze([Mt.common,Mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:jt.linedashed_vert,fragmentShader:jt.linedashed_frag},depth:{uniforms:Ze([Mt.common,Mt.displacementmap]),vertexShader:jt.depth_vert,fragmentShader:jt.depth_frag},normal:{uniforms:Ze([Mt.common,Mt.bumpmap,Mt.normalmap,Mt.displacementmap,{opacity:{value:1}}]),vertexShader:jt.meshnormal_vert,fragmentShader:jt.meshnormal_frag},sprite:{uniforms:Ze([Mt.sprite,Mt.fog]),vertexShader:jt.sprite_vert,fragmentShader:jt.sprite_frag},background:{uniforms:{uvTransform:{value:new Yt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:jt.background_vert,fragmentShader:jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Yt}},vertexShader:jt.backgroundCube_vert,fragmentShader:jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:jt.cube_vert,fragmentShader:jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:jt.equirect_vert,fragmentShader:jt.equirect_frag},distanceRGBA:{uniforms:Ze([Mt.common,Mt.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:jt.distanceRGBA_vert,fragmentShader:jt.distanceRGBA_frag},shadow:{uniforms:Ze([Mt.lights,Mt.fog,{color:{value:new ee(0)},opacity:{value:1}}]),vertexShader:jt.shadow_vert,fragmentShader:jt.shadow_frag}};Xn.physical={uniforms:Ze([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Yt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Yt},clearcoatNormalScale:{value:new Ht(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Yt},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Yt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Yt},sheen:{value:0},sheenColor:{value:new ee(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Yt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Yt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Yt},transmissionSamplerSize:{value:new Ht},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Yt},attenuationDistance:{value:0},attenuationColor:{value:new ee(0)},specularColor:{value:new ee(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Yt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Yt},anisotropyVector:{value:new Ht},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Yt}}]),vertexShader:jt.meshphysical_vert,fragmentShader:jt.meshphysical_frag};const fa={r:0,b:0,g:0},hs=new Ti,YA=new ye;function qA(n,t,e,i,s,r,o){const a=new ee(0);let l=r===!0?0:1,c,u,h=null,f=0,p=null;function _(d,m){let E=!1,S=m.isScene===!0?m.background:null;S&&S.isTexture&&(S=(m.backgroundBlurriness>0?e:t).get(S)),S===null?g(a,l):S&&S.isColor&&(g(S,1),E=!0);const b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||E)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),S&&(S.isCubeTexture||S.mapping===Ul)?(u===void 0&&(u=new jn(new Is(1,1,1),new Ai({name:"BackgroundCubeMaterial",uniforms:Pr(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:en,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,R,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),hs.copy(m.backgroundRotation),hs.x*=-1,hs.y*=-1,hs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),u.material.uniforms.envMap.value=S,u.material.uniforms.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(YA.makeRotationFromEuler(hs)),u.material.toneMapped=re.getTransfer(S.colorSpace)!==pe,(h!==S||f!==S.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=S,f=S.version,p=n.toneMapping),u.layers.enableAll(),d.unshift(u,u.geometry,u.material,0,0,null)):S&&S.isTexture&&(c===void 0&&(c=new jn(new kl(2,2),new Ai({name:"BackgroundMaterial",uniforms:Pr(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:Qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=S,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=re.getTransfer(S.colorSpace)!==pe,S.matrixAutoUpdate===!0&&S.updateMatrix(),c.material.uniforms.uvTransform.value.copy(S.matrix),(h!==S||f!==S.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=S,f=S.version,p=n.toneMapping),c.layers.enableAll(),d.unshift(c,c.geometry,c.material,0,0,null))}function g(d,m){d.getRGB(fa,P_(n)),i.buffers.color.setClear(fa.r,fa.g,fa.b,m,o)}return{getClearColor:function(){return a},setClearColor:function(d,m=1){a.set(d),l=m,g(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(d){l=d,g(a,l)},render:_}}function KA(n,t,e,i){const s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),o=i.isWebGL2||r!==null,a={},l=d(null);let c=l,u=!1;function h(N,it,G,q,W){let rt=!1;if(o){const ft=g(q,G,it);c!==ft&&(c=ft,p(c.object)),rt=m(N,q,G,W),rt&&E(N,q,G,W)}else{const ft=it.wireframe===!0;(c.geometry!==q.id||c.program!==G.id||c.wireframe!==ft)&&(c.geometry=q.id,c.program=G.id,c.wireframe=ft,rt=!0)}W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(rt||u)&&(u=!1,D(N,it,G,q),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(N){return i.isWebGL2?n.bindVertexArray(N):r.bindVertexArrayOES(N)}function _(N){return i.isWebGL2?n.deleteVertexArray(N):r.deleteVertexArrayOES(N)}function g(N,it,G){const q=G.wireframe===!0;let W=a[N.id];W===void 0&&(W={},a[N.id]=W);let rt=W[it.id];rt===void 0&&(rt={},W[it.id]=rt);let ft=rt[q];return ft===void 0&&(ft=d(f()),rt[q]=ft),ft}function d(N){const it=[],G=[],q=[];for(let W=0;W<s;W++)it[W]=0,G[W]=0,q[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:it,enabledAttributes:G,attributeDivisors:q,object:N,attributes:{},index:null}}function m(N,it,G,q){const W=c.attributes,rt=it.attributes;let ft=0;const vt=G.getAttributes();for(const Et in vt)if(vt[Et].location>=0){const J=W[Et];let k=rt[Et];if(k===void 0&&(Et==="instanceMatrix"&&N.instanceMatrix&&(k=N.instanceMatrix),Et==="instanceColor"&&N.instanceColor&&(k=N.instanceColor)),J===void 0||J.attribute!==k||k&&J.data!==k.data)return!0;ft++}return c.attributesNum!==ft||c.index!==q}function E(N,it,G,q){const W={},rt=it.attributes;let ft=0;const vt=G.getAttributes();for(const Et in vt)if(vt[Et].location>=0){let J=rt[Et];J===void 0&&(Et==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),Et==="instanceColor"&&N.instanceColor&&(J=N.instanceColor));const k={};k.attribute=J,J&&J.data&&(k.data=J.data),W[Et]=k,ft++}c.attributes=W,c.attributesNum=ft,c.index=q}function S(){const N=c.newAttributes;for(let it=0,G=N.length;it<G;it++)N[it]=0}function b(N){L(N,0)}function L(N,it){const G=c.newAttributes,q=c.enabledAttributes,W=c.attributeDivisors;G[N]=1,q[N]===0&&(n.enableVertexAttribArray(N),q[N]=1),W[N]!==it&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,it),W[N]=it)}function R(){const N=c.newAttributes,it=c.enabledAttributes;for(let G=0,q=it.length;G<q;G++)it[G]!==N[G]&&(n.disableVertexAttribArray(G),it[G]=0)}function T(N,it,G,q,W,rt,ft){ft===!0?n.vertexAttribIPointer(N,it,G,W,rt):n.vertexAttribPointer(N,it,G,q,W,rt)}function D(N,it,G,q){if(i.isWebGL2===!1&&(N.isInstancedMesh||q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;S();const W=q.attributes,rt=G.getAttributes(),ft=it.defaultAttributeValues;for(const vt in rt){const Et=rt[vt];if(Et.location>=0){let Ot=W[vt];if(Ot===void 0&&(vt==="instanceMatrix"&&N.instanceMatrix&&(Ot=N.instanceMatrix),vt==="instanceColor"&&N.instanceColor&&(Ot=N.instanceColor)),Ot!==void 0){const J=Ot.normalized,k=Ot.itemSize,et=e.get(Ot);if(et===void 0)continue;const St=et.buffer,dt=et.type,at=et.bytesPerElement,Dt=i.isWebGL2===!0&&(dt===n.INT||dt===n.UNSIGNED_INT||Ot.gpuType===d_);if(Ot.isInterleavedBufferAttribute){const wt=Ot.data,v=wt.stride,P=Ot.offset;if(wt.isInstancedInterleavedBuffer){for(let O=0;O<Et.locationSize;O++)L(Et.location+O,wt.meshPerAttribute);N.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=wt.meshPerAttribute*wt.count)}else for(let O=0;O<Et.locationSize;O++)b(Et.location+O);n.bindBuffer(n.ARRAY_BUFFER,St);for(let O=0;O<Et.locationSize;O++)T(Et.location+O,k/Et.locationSize,dt,J,v*at,(P+k/Et.locationSize*O)*at,Dt)}else{if(Ot.isInstancedBufferAttribute){for(let wt=0;wt<Et.locationSize;wt++)L(Et.location+wt,Ot.meshPerAttribute);N.isInstancedMesh!==!0&&q._maxInstanceCount===void 0&&(q._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let wt=0;wt<Et.locationSize;wt++)b(Et.location+wt);n.bindBuffer(n.ARRAY_BUFFER,St);for(let wt=0;wt<Et.locationSize;wt++)T(Et.location+wt,k/Et.locationSize,dt,J,k*at,k/Et.locationSize*wt*at,Dt)}}else if(ft!==void 0){const J=ft[vt];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(Et.location,J);break;case 3:n.vertexAttrib3fv(Et.location,J);break;case 4:n.vertexAttrib4fv(Et.location,J);break;default:n.vertexAttrib1fv(Et.location,J)}}}}R()}function V(){lt();for(const N in a){const it=a[N];for(const G in it){const q=it[G];for(const W in q)_(q[W].object),delete q[W];delete it[G]}delete a[N]}}function y(N){if(a[N.id]===void 0)return;const it=a[N.id];for(const G in it){const q=it[G];for(const W in q)_(q[W].object),delete q[W];delete it[G]}delete a[N.id]}function A(N){for(const it in a){const G=a[it];if(G[N.id]===void 0)continue;const q=G[N.id];for(const W in q)_(q[W].object),delete q[W];delete G[N.id]}}function lt(){ht(),u=!0,c!==l&&(c=l,p(c.object))}function ht(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:lt,resetDefaultState:ht,dispose:V,releaseStatesOfGeometry:y,releaseStatesOfProgram:A,initAttributes:S,enableAttribute:b,disableUnusedAttributes:R}}function ZA(n,t,e,i){const s=i.isWebGL2;let r;function o(u){r=u}function a(u,h){n.drawArrays(r,u,h),e.update(h,r,1)}function l(u,h,f){if(f===0)return;let p,_;if(s)p=n,_="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[_](r,u,h,f),e.update(h,r,f)}function c(u,h,f){if(f===0)return;const p=t.get("WEBGL_multi_draw");if(p===null)for(let _=0;_<f;_++)this.render(u[_],h[_]);else{p.multiDrawArraysWEBGL(r,u,0,h,0,f);let _=0;for(let g=0;g<f;g++)_+=h[g];e.update(_,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function JA(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){const T=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(T){if(T==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}const o=typeof WebGL2RenderingContext<"u"&&n.constructor.name==="WebGL2RenderingContext";let a=e.precision!==void 0?e.precision:"highp";const l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);const c=o||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,h=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),d=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),E=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),S=f>0,b=o||t.has("OES_texture_float"),L=S&&b,R=o?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:f,maxTextureSize:p,maxCubemapSize:_,maxAttributes:g,maxVertexUniforms:d,maxVaryings:m,maxFragmentUniforms:E,vertexTextures:S,floatFragmentTextures:b,floatVertexTextures:L,maxSamples:R}}function QA(n){const t=this;let e=null,i=0,s=!1,r=!1;const o=new zi,a=new Yt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){const p=h.length!==0||f||i!==0||s;return s=f,i=h.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,f){e=u(h,f,0)},this.setState=function(h,f,p){const _=h.clippingPlanes,g=h.clipIntersection,d=h.clipShadows,m=n.get(h);if(!s||_===null||_.length===0||r&&!d)r?u(null):c();else{const E=r?0:i,S=E*4;let b=m.clippingState||null;l.value=b,b=u(_,f,S,p);for(let L=0;L!==S;++L)b[L]=e[L];m.clippingState=b,this.numIntersection=g?this.numPlanes:0,this.numPlanes+=E}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(h,f,p,_){const g=h!==null?h.length:0;let d=null;if(g!==0){if(d=l.value,_!==!0||d===null){const m=p+g*4,E=f.matrixWorldInverse;a.getNormalMatrix(E),(d===null||d.length<m)&&(d=new Float32Array(m));for(let S=0,b=p;S!==g;++S,b+=4)o.copy(h[S]).applyMatrix4(E,a),o.normal.toArray(d,b),d[b+3]=o.constant}l.value=d,l.needsUpdate=!0}return t.numPlanes=g,t.numIntersection=0,d}}function tC(n){let t=new WeakMap;function e(o,a){return a===bu?o.mapping=Cr:a===wu&&(o.mapping=Rr),o}function i(o){if(o&&o.isTexture){const a=o.mapping;if(a===bu||a===wu)if(t.has(o)){const l=t.get(o).texture;return e(l,o.mapping)}else{const l=o.image;if(l&&l.height>0){const c=new uw(l.height);return c.fromEquirectangularTexture(n,o),t.set(o,c),o.addEventListener("dispose",s),e(c.texture,o.mapping)}else return null}}return o}function s(o){const a=o.target;a.removeEventListener("dispose",s);const l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}class eC extends D_{constructor(t=-1,e=1,i=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-t,o=i+t,a=s+e,l=s-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}const lr=4,Xd=[.125,.215,.35,.446,.526,.582],_s=20,Hc=new eC,$d=new ee;let Vc=null,Gc=0,Wc=0;const ps=(1+Math.sqrt(5))/2,sr=1/ps,jd=[new F(1,1,1),new F(-1,1,1),new F(1,1,-1),new F(-1,1,-1),new F(0,ps,sr),new F(0,ps,-sr),new F(sr,0,ps),new F(-sr,0,ps),new F(ps,sr,0),new F(-ps,sr,0)];class Yd{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel(),this._setSize(256);const r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zd(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kd(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Vc,Gc,Wc),t.scissorTest=!1,da(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Cr||t.mapping===Rr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Vc=this._renderer.getRenderTarget(),Gc=this._renderer.getActiveCubeFace(),Wc=this._renderer.getActiveMipmapLevel();const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Xe,minFilter:Xe,generateMipmaps:!1,type:Mo,format:yn,colorSpace:es,depthBuffer:!1},s=qd(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qd(t,e,i);const{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=nC(r)),this._blurMaterial=iC(r,t,e)}return s}_compileMaterial(t){const e=new jn(this._lodPlanes[0],t);this._renderer.compile(e,Hc)}_sceneToCubeUV(t,e,i,s){const a=new vn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,f=u.toneMapping;u.getClearColor($d),u.toneMapping=Yi,u.autoClear=!1;const p=new C_({name:"PMREM.Background",side:en,depthWrite:!1,depthTest:!1}),_=new jn(new Is,p);let g=!1;const d=t.background;d?d.isColor&&(p.color.copy(d),t.background=null,g=!0):(p.color.copy($d),g=!0);for(let m=0;m<6;m++){const E=m%3;E===0?(a.up.set(0,l[m],0),a.lookAt(c[m],0,0)):E===1?(a.up.set(0,0,l[m]),a.lookAt(0,c[m],0)):(a.up.set(0,l[m],0),a.lookAt(0,0,c[m]));const S=this._cubeSize;da(s,E*S,m>2?S:0,S,S),u.setRenderTarget(s),g&&u.render(_,a),u.render(t,a)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=h,t.background=d}_textureToCubeUV(t,e){const i=this._renderer,s=t.mapping===Cr||t.mapping===Rr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zd()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kd());const r=s?this._cubemapMaterial:this._equirectMaterial,o=new jn(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;const l=this._cubeSize;da(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(o,Hc)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){const r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=jd[(s-1)%jd.length];this._blur(t,s-1,s,r,o)}e.autoClear=i}_blur(t,e,i,s,r){const o=this._pingPongRenderTarget;this._halfBlur(t,o,e,i,s,"latitudinal",r),this._halfBlur(o,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,o,a){const l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,h=new jn(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*_s-1),g=r/_,d=isFinite(r)?1+Math.floor(u*g):_s;d>_s&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${d} samples when the maximum is set to ${_s}`);const m=[];let E=0;for(let T=0;T<_s;++T){const D=T/g,V=Math.exp(-D*D/2);m.push(V),T===0?E+=V:T<d&&(E+=2*V)}for(let T=0;T<m.length;T++)m[T]=m[T]/E;f.envMap.value=t.texture,f.samples.value=d,f.weights.value=m,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);const{_lodMax:S}=this;f.dTheta.value=_,f.mipInt.value=S-i;const b=this._sizeLods[s],L=3*b*(s>S-lr?s-S+lr:0),R=4*(this._cubeSize-b);da(e,L,R,3*b,2*b),l.setRenderTarget(e),l.render(h,Hc)}}function nC(n){const t=[],e=[],i=[];let s=n;const r=n-lr+1+Xd.length;for(let o=0;o<r;o++){const a=Math.pow(2,s);e.push(a);let l=1/a;o>n-lr?l=Xd[o-n+lr-1]:o===0&&(l=0),i.push(l);const c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,_=6,g=3,d=2,m=1,E=new Float32Array(g*_*p),S=new Float32Array(d*_*p),b=new Float32Array(m*_*p);for(let R=0;R<p;R++){const T=R%3*2/3-1,D=R>2?0:-1,V=[T,D,0,T+2/3,D,0,T+2/3,D+1,0,T,D,0,T+2/3,D+1,0,T,D+1,0];E.set(V,g*_*R),S.set(f,d*_*R);const y=[R,R,R,R,R,R];b.set(y,m*_*R)}const L=new ei;L.setAttribute("position",new Kn(E,g)),L.setAttribute("uv",new Kn(S,d)),L.setAttribute("faceIndex",new Kn(b,m)),t.push(L),s>lr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function qd(n,t,e){const i=new Ps(n,t,e);return i.texture.mapping=Ul,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function da(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function iC(n,t,e){const i=new Float32Array(_s),s=new F(0,1,0);return new Ai({name:"SphericalGaussianBlur",defines:{n:_s,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Kd(){return new Ai({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lh(),fragmentShader:`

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
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Zd(){return new Ai({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ji,depthTest:!1,depthWrite:!1})}function Lh(){return`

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
	`}function sC(n){let t=new WeakMap,e=null;function i(a){if(a&&a.isTexture){const l=a.mapping,c=l===bu||l===wu,u=l===Cr||l===Rr;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=t.get(a);return e===null&&(e=new Yd(n)),h=c?e.fromEquirectangular(a,h):e.fromCubemap(a,h),t.set(a,h),h.texture}else{if(t.has(a))return t.get(a).texture;{const h=a.image;if(c&&h&&h.height>0||u&&h&&s(h)){e===null&&(e=new Yd(n));const f=c?e.fromEquirectangular(a):e.fromCubemap(a);return t.set(a,f),a.addEventListener("dispose",r),f.texture}else return null}}}return a}function s(a){let l=0;const c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){const l=a.target;l.removeEventListener("dispose",r);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:o}}function rC(n){const t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){const s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function oC(n,t,e,i){const s={},r=new WeakMap;function o(h){const f=h.target;f.index!==null&&t.remove(f.index);for(const _ in f.attributes)t.remove(f.attributes[_]);for(const _ in f.morphAttributes){const g=f.morphAttributes[_];for(let d=0,m=g.length;d<m;d++)t.remove(g[d])}f.removeEventListener("dispose",o),delete s[f.id];const p=r.get(f);p&&(t.remove(p),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function a(h,f){return s[f.id]===!0||(f.addEventListener("dispose",o),s[f.id]=!0,e.memory.geometries++),f}function l(h){const f=h.attributes;for(const _ in f)t.update(f[_],n.ARRAY_BUFFER);const p=h.morphAttributes;for(const _ in p){const g=p[_];for(let d=0,m=g.length;d<m;d++)t.update(g[d],n.ARRAY_BUFFER)}}function c(h){const f=[],p=h.index,_=h.attributes.position;let g=0;if(p!==null){const E=p.array;g=p.version;for(let S=0,b=E.length;S<b;S+=3){const L=E[S+0],R=E[S+1],T=E[S+2];f.push(L,R,R,T,T,L)}}else if(_!==void 0){const E=_.array;g=_.version;for(let S=0,b=E.length/3-1;S<b;S+=3){const L=S+0,R=S+1,T=S+2;f.push(L,R,R,T,T,L)}}else return;const d=new(M_(f)?L_:R_)(f,1);d.version=g;const m=r.get(h);m&&t.remove(m),r.set(h,d)}function u(h){const f=r.get(h);if(f){const p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function aC(n,t,e,i){const s=i.isWebGL2;let r;function o(p){r=p}let a,l;function c(p){a=p.type,l=p.bytesPerElement}function u(p,_){n.drawElements(r,_,a,p*l),e.update(_,r,1)}function h(p,_,g){if(g===0)return;let d,m;if(s)d=n,m="drawElementsInstanced";else if(d=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",d===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}d[m](r,_,a,p*l,g),e.update(_,r,g)}function f(p,_,g){if(g===0)return;const d=t.get("WEBGL_multi_draw");if(d===null)for(let m=0;m<g;m++)this.render(p[m]/l,_[m]);else{d.multiDrawElementsWEBGL(r,_,0,a,p,0,g);let m=0;for(let E=0;E<g;E++)m+=_[E];e.update(m,r,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=f}function lC(n){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,o,a){switch(e.calls++,o){case n.TRIANGLES:e.triangles+=a*(r/3);break;case n.LINES:e.lines+=a*(r/2);break;case n.LINE_STRIP:e.lines+=a*(r-1);break;case n.LINE_LOOP:e.lines+=a*r;break;case n.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function cC(n,t){return n[0]-t[0]}function uC(n,t){return Math.abs(t[1])-Math.abs(n[1])}function hC(n,t,e){const i={},s=new Float32Array(8),r=new WeakMap,o=new Fe,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){const f=c.morphTargetInfluences;if(t.isWebGL2===!0){const _=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=_!==void 0?_.length:0;let d=r.get(u);if(d===void 0||d.count!==g){let ht=function(){A.dispose(),r.delete(u),u.removeEventListener("dispose",ht)};var p=ht;d!==void 0&&d.texture.dispose();const m=u.morphAttributes.position!==void 0,E=u.morphAttributes.normal!==void 0,S=u.morphAttributes.color!==void 0,b=u.morphAttributes.position||[],L=u.morphAttributes.normal||[],R=u.morphAttributes.color||[];let T=0;m===!0&&(T=1),E===!0&&(T=2),S===!0&&(T=3);let D=u.attributes.position.count*T,V=1;D>t.maxTextureSize&&(V=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);const y=new Float32Array(D*V*4*g),A=new w_(y,D,V,g);A.type=_i,A.needsUpdate=!0;const lt=T*4;for(let N=0;N<g;N++){const it=b[N],G=L[N],q=R[N],W=D*V*4*N;for(let rt=0;rt<it.count;rt++){const ft=rt*lt;m===!0&&(o.fromBufferAttribute(it,rt),y[W+ft+0]=o.x,y[W+ft+1]=o.y,y[W+ft+2]=o.z,y[W+ft+3]=0),E===!0&&(o.fromBufferAttribute(G,rt),y[W+ft+4]=o.x,y[W+ft+5]=o.y,y[W+ft+6]=o.z,y[W+ft+7]=0),S===!0&&(o.fromBufferAttribute(q,rt),y[W+ft+8]=o.x,y[W+ft+9]=o.y,y[W+ft+10]=o.z,y[W+ft+11]=q.itemSize===4?o.w:1)}}d={count:g,texture:A,size:new Ht(D,V)},r.set(u,d),u.addEventListener("dispose",ht)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)h.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let m=0;for(let S=0;S<f.length;S++)m+=f[S];const E=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(n,"morphTargetBaseInfluence",E),h.getUniforms().setValue(n,"morphTargetInfluences",f)}h.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),h.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}else{const _=f===void 0?0:f.length;let g=i[u.id];if(g===void 0||g.length!==_){g=[];for(let b=0;b<_;b++)g[b]=[b,0];i[u.id]=g}for(let b=0;b<_;b++){const L=g[b];L[0]=b,L[1]=f[b]}g.sort(uC);for(let b=0;b<8;b++)b<_&&g[b][1]?(a[b][0]=g[b][0],a[b][1]=g[b][1]):(a[b][0]=Number.MAX_SAFE_INTEGER,a[b][1]=0);a.sort(cC);const d=u.morphAttributes.position,m=u.morphAttributes.normal;let E=0;for(let b=0;b<8;b++){const L=a[b],R=L[0],T=L[1];R!==Number.MAX_SAFE_INTEGER&&T?(d&&u.getAttribute("morphTarget"+b)!==d[R]&&u.setAttribute("morphTarget"+b,d[R]),m&&u.getAttribute("morphNormal"+b)!==m[R]&&u.setAttribute("morphNormal"+b,m[R]),s[b]=T,E+=T):(d&&u.hasAttribute("morphTarget"+b)===!0&&u.deleteAttribute("morphTarget"+b),m&&u.hasAttribute("morphNormal"+b)===!0&&u.deleteAttribute("morphNormal"+b),s[b]=0)}const S=u.morphTargetsRelative?1:1-E;h.getUniforms().setValue(n,"morphTargetBaseInfluence",S),h.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function fC(n,t,e,i){let s=new WeakMap;function r(l){const c=i.render.frame,u=l.geometry,h=t.get(l,u);if(s.get(h)!==c&&(t.update(h),s.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){const f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return h}function o(){s=new WeakMap}function a(l){const c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:o}}class N_ extends nn{constructor(t,e,i,s,r,o,a,l,c,u){if(u=u!==void 0?u:Ts,u!==Ts&&u!==Lr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===Ts&&(i=Xi),i===void 0&&u===Lr&&(i=ws),super(null,s,r,o,a,l,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:Oe,this.minFilter=l!==void 0?l:Oe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}const O_=new nn,F_=new N_(1,1);F_.compareFunction=y_;const k_=new w_,B_=new T_,z_=new I_,Jd=[],Qd=[],tp=new Float32Array(16),ep=new Float32Array(9),np=new Float32Array(4);function Fr(n,t,e){const i=n[0];if(i<=0||i>0)return n;const s=t*e;let r=Jd[s];if(r===void 0&&(r=new Float32Array(s),Jd[s]=r),t!==0){i.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,n[o].toArray(r,a)}return r}function Re(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Le(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Bl(n,t){let e=Qd[t];e===void 0&&(e=new Int32Array(t),Qd[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function dC(n,t){const e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function pC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2fv(this.addr,t),Le(e,t)}}function mC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Re(e,t))return;n.uniform3fv(this.addr,t),Le(e,t)}}function gC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4fv(this.addr,t),Le(e,t)}}function _C(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Le(e,t)}else{if(Re(e,i))return;np.set(i),n.uniformMatrix2fv(this.addr,!1,np),Le(e,i)}}function vC(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Le(e,t)}else{if(Re(e,i))return;ep.set(i),n.uniformMatrix3fv(this.addr,!1,ep),Le(e,i)}}function xC(n,t){const e=this.cache,i=t.elements;if(i===void 0){if(Re(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Le(e,t)}else{if(Re(e,i))return;tp.set(i),n.uniformMatrix4fv(this.addr,!1,tp),Le(e,i)}}function SC(n,t){const e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function yC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2iv(this.addr,t),Le(e,t)}}function MC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3iv(this.addr,t),Le(e,t)}}function EC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4iv(this.addr,t),Le(e,t)}}function bC(n,t){const e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function wC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Re(e,t))return;n.uniform2uiv(this.addr,t),Le(e,t)}}function TC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Re(e,t))return;n.uniform3uiv(this.addr,t),Le(e,t)}}function AC(n,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Re(e,t))return;n.uniform4uiv(this.addr,t),Le(e,t)}}function CC(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);const r=this.type===n.SAMPLER_2D_SHADOW?F_:O_;e.setTexture2D(t||r,s)}function RC(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||B_,s)}function LC(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||z_,s)}function PC(n,t,e){const i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||k_,s)}function DC(n){switch(n){case 5126:return dC;case 35664:return pC;case 35665:return mC;case 35666:return gC;case 35674:return _C;case 35675:return vC;case 35676:return xC;case 5124:case 35670:return SC;case 35667:case 35671:return yC;case 35668:case 35672:return MC;case 35669:case 35673:return EC;case 5125:return bC;case 36294:return wC;case 36295:return TC;case 36296:return AC;case 35678:case 36198:case 36298:case 36306:case 35682:return CC;case 35679:case 36299:case 36307:return RC;case 35680:case 36300:case 36308:case 36293:return LC;case 36289:case 36303:case 36311:case 36292:return PC}}function IC(n,t){n.uniform1fv(this.addr,t)}function UC(n,t){const e=Fr(t,this.size,2);n.uniform2fv(this.addr,e)}function NC(n,t){const e=Fr(t,this.size,3);n.uniform3fv(this.addr,e)}function OC(n,t){const e=Fr(t,this.size,4);n.uniform4fv(this.addr,e)}function FC(n,t){const e=Fr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function kC(n,t){const e=Fr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function BC(n,t){const e=Fr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function zC(n,t){n.uniform1iv(this.addr,t)}function HC(n,t){n.uniform2iv(this.addr,t)}function VC(n,t){n.uniform3iv(this.addr,t)}function GC(n,t){n.uniform4iv(this.addr,t)}function WC(n,t){n.uniform1uiv(this.addr,t)}function XC(n,t){n.uniform2uiv(this.addr,t)}function $C(n,t){n.uniform3uiv(this.addr,t)}function jC(n,t){n.uniform4uiv(this.addr,t)}function YC(n,t,e){const i=this.cache,s=t.length,r=Bl(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||O_,r[o])}function qC(n,t,e){const i=this.cache,s=t.length,r=Bl(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||B_,r[o])}function KC(n,t,e){const i=this.cache,s=t.length,r=Bl(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||z_,r[o])}function ZC(n,t,e){const i=this.cache,s=t.length,r=Bl(e,s);Re(i,r)||(n.uniform1iv(this.addr,r),Le(i,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||k_,r[o])}function JC(n){switch(n){case 5126:return IC;case 35664:return UC;case 35665:return NC;case 35666:return OC;case 35674:return FC;case 35675:return kC;case 35676:return BC;case 5124:case 35670:return zC;case 35667:case 35671:return HC;case 35668:case 35672:return VC;case 35669:case 35673:return GC;case 5125:return WC;case 36294:return XC;case 36295:return $C;case 36296:return jC;case 35678:case 36198:case 36298:case 36306:case 35682:return YC;case 35679:case 36299:case 36307:return qC;case 35680:case 36300:case 36308:case 36293:return KC;case 36289:case 36303:case 36311:case 36292:return ZC}}class QC{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=DC(e.type)}}class t1{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=JC(e.type)}}class e1{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const s=this.seq;for(let r=0,o=s.length;r!==o;++r){const a=s[r];a.setValue(t,e[a.id],i)}}}const Xc=/(\w+)(\])?(\[|\.)?/g;function ip(n,t){n.seq.push(t),n.map[t.id]=t}function n1(n,t,e){const i=n.name,s=i.length;for(Xc.lastIndex=0;;){const r=Xc.exec(i),o=Xc.lastIndex;let a=r[1];const l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===s){ip(e,c===void 0?new QC(a,n,t):new t1(a,n,t));break}else{let h=e.map[a];h===void 0&&(h=new e1(a),ip(e,h)),e=h}}}class Ta{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);n1(r,o,this)}}setValue(t,e,i,s){const r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){const s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,o=e.length;r!==o;++r){const a=e[r],l=i[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,s)}}static seqWithValue(t,e){const i=[];for(let s=0,r=t.length;s!==r;++s){const o=t[s];o.id in e&&i.push(o)}return i}}function sp(n,t,e){const i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}const i1=37297;let s1=0;function r1(n,t){const e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){const a=o+1;i.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return i.join(`
`)}function o1(n){const t=re.getPrimaries(re.workingColorSpace),e=re.getPrimaries(n);let i;switch(t===e?i="":t===Qa&&e===Ja?i="LinearDisplayP3ToLinearSRGB":t===Ja&&e===Qa&&(i="LinearSRGBToLinearDisplayP3"),n){case es:case Nl:return[i,"LinearTransferOETF"];case Hn:case Ah:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function rp(n,t,e){const i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";const r=/ERROR: 0:(\d+)/.exec(s);if(r){const o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+r1(n.getShaderSource(t),o)}else return s}function a1(n,t){const e=o1(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function l1(n,t){let e;switch(t){case mb:e="Linear";break;case gb:e="Reinhard";break;case _b:e="OptimizedCineon";break;case vb:e="ACESFilmic";break;case Sb:e="AgX";break;case yb:e="Neutral";break;case xb:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function c1(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(cr).join(`
`)}function u1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(cr).join(`
`)}function h1(n){const t=[];for(const e in n){const i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function f1(n,t){const e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(t,s),o=r.name;let a=1;r.type===n.FLOAT_MAT2&&(a=2),r.type===n.FLOAT_MAT3&&(a=3),r.type===n.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:n.getAttribLocation(t,o),locationSize:a}}return e}function cr(n){return n!==""}function op(n,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ap(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const d1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Pu(n){return n.replace(d1,m1)}const p1=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function m1(n,t){let e=jt[t];if(e===void 0){const i=p1.get(t);if(i!==void 0)e=jt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Pu(e)}const g1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function lp(n){return n.replace(g1,_1)}function _1(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function cp(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	`;return n.isWebGL2&&(t+=`precision ${n.precision} sampler3D;
		precision ${n.precision} sampler2DArray;
		precision ${n.precision} sampler2DShadow;
		precision ${n.precision} samplerCubeShadow;
		precision ${n.precision} sampler2DArrayShadow;
		precision ${n.precision} isampler2D;
		precision ${n.precision} isampler3D;
		precision ${n.precision} isamplerCube;
		precision ${n.precision} isampler2DArray;
		precision ${n.precision} usampler2D;
		precision ${n.precision} usampler3D;
		precision ${n.precision} usamplerCube;
		precision ${n.precision} usampler2DArray;
		`),n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function v1(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===u_?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===GE?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===hi&&(t="SHADOWMAP_TYPE_VSM"),t}function x1(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Cr:case Rr:t="ENVMAP_TYPE_CUBE";break;case Ul:t="ENVMAP_TYPE_CUBE_UV";break}return t}function S1(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Rr:t="ENVMAP_MODE_REFRACTION";break}return t}function y1(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case h_:t="ENVMAP_BLENDING_MULTIPLY";break;case db:t="ENVMAP_BLENDING_MIX";break;case pb:t="ENVMAP_BLENDING_ADD";break}return t}function M1(n){const t=n.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function E1(n,t,e,i){const s=n.getContext(),r=e.defines;let o=e.vertexShader,a=e.fragmentShader;const l=v1(e),c=x1(e),u=S1(e),h=y1(e),f=M1(e),p=e.isWebGL2?"":c1(e),_=u1(e),g=h1(r),d=s.createProgram();let m,E,S=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cr).join(`
`),m.length>0&&(m+=`
`),E=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(cr).join(`
`),E.length>0&&(E+=`
`)):(m=[cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(cr).join(`
`),E=[p,cp(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?jt.tonemapping_pars_fragment:"",e.toneMapping!==Yi?l1("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",jt.colorspace_pars_fragment,a1("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(cr).join(`
`)),o=Pu(o),o=op(o,e),o=ap(o,e),a=Pu(a),a=op(a,e),a=ap(a,e),o=lp(o),a=lp(a),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(S=`#version 300 es
`,m=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,E=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===wd?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===wd?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+E);const b=S+m+o,L=S+E+a,R=sp(s,s.VERTEX_SHADER,b),T=sp(s,s.FRAGMENT_SHADER,L);s.attachShader(d,R),s.attachShader(d,T),e.index0AttributeName!==void 0?s.bindAttribLocation(d,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(d,0,"position"),s.linkProgram(d);function D(lt){if(n.debug.checkShaderErrors){const ht=s.getProgramInfoLog(d).trim(),N=s.getShaderInfoLog(R).trim(),it=s.getShaderInfoLog(T).trim();let G=!0,q=!0;if(s.getProgramParameter(d,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,d,R,T);else{const W=rp(s,R,"vertex"),rt=rp(s,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(d,s.VALIDATE_STATUS)+`

Material Name: `+lt.name+`
Material Type: `+lt.type+`

Program Info Log: `+ht+`
`+W+`
`+rt)}else ht!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ht):(N===""||it==="")&&(q=!1);q&&(lt.diagnostics={runnable:G,programLog:ht,vertexShader:{log:N,prefix:m},fragmentShader:{log:it,prefix:E}})}s.deleteShader(R),s.deleteShader(T),V=new Ta(s,d),y=f1(s,d)}let V;this.getUniforms=function(){return V===void 0&&D(this),V};let y;this.getAttributes=function(){return y===void 0&&D(this),y};let A=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return A===!1&&(A=s.getProgramParameter(d,i1)),A},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(d),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=s1++,this.cacheKey=t,this.usedTimes=1,this.program=d,this.vertexShader=R,this.fragmentShader=T,this}let b1=0;class w1{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new T1(t),e.set(t,i)),i}}class T1{constructor(t){this.id=b1++,this.code=t,this.usedTimes=0}}function A1(n,t,e,i,s,r,o){const a=new Ch,l=new w1,c=new Set,u=[],h=s.isWebGL2,f=s.logarithmicDepthBuffer,p=s.vertexTextures;let _=s.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function d(y){return c.add(y),y===0?"uv":`uv${y}`}function m(y,A,lt,ht,N){const it=ht.fog,G=N.geometry,q=y.isMeshStandardMaterial?ht.environment:null,W=(y.isMeshStandardMaterial?e:t).get(y.envMap||q),rt=W&&W.mapping===Ul?W.image.height:null,ft=g[y.type];y.precision!==null&&(_=s.getMaxPrecision(y.precision),_!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",_,"instead."));const vt=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Et=vt!==void 0?vt.length:0;let Ot=0;G.morphAttributes.position!==void 0&&(Ot=1),G.morphAttributes.normal!==void 0&&(Ot=2),G.morphAttributes.color!==void 0&&(Ot=3);let J,k,et,St;if(ft){const ie=Xn[ft];J=ie.vertexShader,k=ie.fragmentShader}else J=y.vertexShader,k=y.fragmentShader,l.update(y),et=l.getVertexShaderID(y),St=l.getFragmentShaderID(y);const dt=n.getRenderTarget(),at=N.isInstancedMesh===!0,Dt=N.isBatchedMesh===!0,wt=!!y.map,v=!!y.matcap,P=!!W,O=!!y.aoMap,$=!!y.lightMap,z=!!y.bumpMap,Y=!!y.normalMap,st=!!y.displacementMap,nt=!!y.emissiveMap,ct=!!y.metalnessMap,M=!!y.roughnessMap,x=y.anisotropy>0,U=y.clearcoat>0,B=y.iridescence>0,Z=y.sheen>0,tt=y.transmission>0,At=x&&!!y.anisotropyMap,yt=U&&!!y.clearcoatMap,pt=U&&!!y.clearcoatNormalMap,_t=U&&!!y.clearcoatRoughnessMap,Ut=B&&!!y.iridescenceMap,mt=B&&!!y.iridescenceThicknessMap,se=Z&&!!y.sheenColorMap,Vt=Z&&!!y.sheenRoughnessMap,Ct=!!y.specularMap,bt=!!y.specularColorMap,Pt=!!y.specularIntensityMap,C=tt&&!!y.transmissionMap,ut=tt&&!!y.thicknessMap,Lt=!!y.gradientMap,I=!!y.alphaMap,xt=y.alphaTest>0,X=!!y.alphaHash,gt=!!y.extensions;let Tt=Yi;y.toneMapped&&(dt===null||dt.isXRRenderTarget===!0)&&(Tt=n.toneMapping);const Kt={isWebGL2:h,shaderID:ft,shaderType:y.type,shaderName:y.name,vertexShader:J,fragmentShader:k,defines:y.defines,customVertexShaderID:et,customFragmentShaderID:St,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:_,batching:Dt,instancing:at,instancingColor:at&&N.instanceColor!==null,instancingMorph:at&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:dt===null?n.outputColorSpace:dt.isXRRenderTarget===!0?dt.texture.colorSpace:es,alphaToCoverage:!!y.alphaToCoverage,map:wt,matcap:v,envMap:P,envMapMode:P&&W.mapping,envMapCubeUVHeight:rt,aoMap:O,lightMap:$,bumpMap:z,normalMap:Y,displacementMap:p&&st,emissiveMap:nt,normalMapObjectSpace:Y&&y.normalMapType===Db,normalMapTangentSpace:Y&&y.normalMapType===Pb,metalnessMap:ct,roughnessMap:M,anisotropy:x,anisotropyMap:At,clearcoat:U,clearcoatMap:yt,clearcoatNormalMap:pt,clearcoatRoughnessMap:_t,iridescence:B,iridescenceMap:Ut,iridescenceThicknessMap:mt,sheen:Z,sheenColorMap:se,sheenRoughnessMap:Vt,specularMap:Ct,specularColorMap:bt,specularIntensityMap:Pt,transmission:tt,transmissionMap:C,thicknessMap:ut,gradientMap:Lt,opaque:y.transparent===!1&&y.blending===xr&&y.alphaToCoverage===!1,alphaMap:I,alphaTest:xt,alphaHash:X,combine:y.combine,mapUv:wt&&d(y.map.channel),aoMapUv:O&&d(y.aoMap.channel),lightMapUv:$&&d(y.lightMap.channel),bumpMapUv:z&&d(y.bumpMap.channel),normalMapUv:Y&&d(y.normalMap.channel),displacementMapUv:st&&d(y.displacementMap.channel),emissiveMapUv:nt&&d(y.emissiveMap.channel),metalnessMapUv:ct&&d(y.metalnessMap.channel),roughnessMapUv:M&&d(y.roughnessMap.channel),anisotropyMapUv:At&&d(y.anisotropyMap.channel),clearcoatMapUv:yt&&d(y.clearcoatMap.channel),clearcoatNormalMapUv:pt&&d(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&d(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ut&&d(y.iridescenceMap.channel),iridescenceThicknessMapUv:mt&&d(y.iridescenceThicknessMap.channel),sheenColorMapUv:se&&d(y.sheenColorMap.channel),sheenRoughnessMapUv:Vt&&d(y.sheenRoughnessMap.channel),specularMapUv:Ct&&d(y.specularMap.channel),specularColorMapUv:bt&&d(y.specularColorMap.channel),specularIntensityMapUv:Pt&&d(y.specularIntensityMap.channel),transmissionMapUv:C&&d(y.transmissionMap.channel),thicknessMapUv:ut&&d(y.thicknessMap.channel),alphaMapUv:I&&d(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(Y||x),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!G.attributes.uv&&(wt||I),fog:!!it,useFog:y.fog===!0,fogExp2:!!it&&it.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:N.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Et,morphTextureStride:Ot,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&lt.length>0,shadowMapType:n.shadowMap.type,toneMapping:Tt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:wt&&y.map.isVideoTexture===!0&&re.getTransfer(y.map.colorSpace)===pe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===gi,flipSided:y.side===en,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:gt&&y.extensions.derivatives===!0,extensionFragDepth:gt&&y.extensions.fragDepth===!0,extensionDrawBuffers:gt&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:gt&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:gt&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:gt&&y.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:h||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:h||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:h||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return Kt.vertexUv1s=c.has(1),Kt.vertexUv2s=c.has(2),Kt.vertexUv3s=c.has(3),c.clear(),Kt}function E(y){const A=[];if(y.shaderID?A.push(y.shaderID):(A.push(y.customVertexShaderID),A.push(y.customFragmentShaderID)),y.defines!==void 0)for(const lt in y.defines)A.push(lt),A.push(y.defines[lt]);return y.isRawShaderMaterial===!1&&(S(A,y),b(A,y),A.push(n.outputColorSpace)),A.push(y.customProgramCacheKey),A.join()}function S(y,A){y.push(A.precision),y.push(A.outputColorSpace),y.push(A.envMapMode),y.push(A.envMapCubeUVHeight),y.push(A.mapUv),y.push(A.alphaMapUv),y.push(A.lightMapUv),y.push(A.aoMapUv),y.push(A.bumpMapUv),y.push(A.normalMapUv),y.push(A.displacementMapUv),y.push(A.emissiveMapUv),y.push(A.metalnessMapUv),y.push(A.roughnessMapUv),y.push(A.anisotropyMapUv),y.push(A.clearcoatMapUv),y.push(A.clearcoatNormalMapUv),y.push(A.clearcoatRoughnessMapUv),y.push(A.iridescenceMapUv),y.push(A.iridescenceThicknessMapUv),y.push(A.sheenColorMapUv),y.push(A.sheenRoughnessMapUv),y.push(A.specularMapUv),y.push(A.specularColorMapUv),y.push(A.specularIntensityMapUv),y.push(A.transmissionMapUv),y.push(A.thicknessMapUv),y.push(A.combine),y.push(A.fogExp2),y.push(A.sizeAttenuation),y.push(A.morphTargetsCount),y.push(A.morphAttributeCount),y.push(A.numDirLights),y.push(A.numPointLights),y.push(A.numSpotLights),y.push(A.numSpotLightMaps),y.push(A.numHemiLights),y.push(A.numRectAreaLights),y.push(A.numDirLightShadows),y.push(A.numPointLightShadows),y.push(A.numSpotLightShadows),y.push(A.numSpotLightShadowsWithMaps),y.push(A.numLightProbes),y.push(A.shadowMapType),y.push(A.toneMapping),y.push(A.numClippingPlanes),y.push(A.numClipIntersection),y.push(A.depthPacking)}function b(y,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.instancingMorph&&a.enable(4),A.matcap&&a.enable(5),A.envMap&&a.enable(6),A.normalMapObjectSpace&&a.enable(7),A.normalMapTangentSpace&&a.enable(8),A.clearcoat&&a.enable(9),A.iridescence&&a.enable(10),A.alphaTest&&a.enable(11),A.vertexColors&&a.enable(12),A.vertexAlphas&&a.enable(13),A.vertexUv1s&&a.enable(14),A.vertexUv2s&&a.enable(15),A.vertexUv3s&&a.enable(16),A.vertexTangents&&a.enable(17),A.anisotropy&&a.enable(18),A.alphaHash&&a.enable(19),A.batching&&a.enable(20),y.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.alphaToCoverage&&a.enable(20),y.push(a.mask)}function L(y){const A=g[y.type];let lt;if(A){const ht=Xn[A];lt=ow.clone(ht.uniforms)}else lt=y.uniforms;return lt}function R(y,A){let lt;for(let ht=0,N=u.length;ht<N;ht++){const it=u[ht];if(it.cacheKey===A){lt=it,++lt.usedTimes;break}}return lt===void 0&&(lt=new E1(n,A,y,r),u.push(lt)),lt}function T(y){if(--y.usedTimes===0){const A=u.indexOf(y);u[A]=u[u.length-1],u.pop(),y.destroy()}}function D(y){l.remove(y)}function V(){l.dispose()}return{getParameters:m,getProgramCacheKey:E,getUniforms:L,acquireProgram:R,releaseProgram:T,releaseShaderCache:D,programs:u,dispose:V}}function C1(){let n=new WeakMap;function t(r){let o=n.get(r);return o===void 0&&(o={},n.set(r,o)),o}function e(r){n.delete(r)}function i(r,o,a){n.get(r)[o]=a}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function R1(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function up(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function hp(){const n=[];let t=0;const e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function o(h,f,p,_,g,d){let m=n[t];return m===void 0?(m={id:h.id,object:h,geometry:f,material:p,groupOrder:_,renderOrder:h.renderOrder,z:g,group:d},n[t]=m):(m.id=h.id,m.object=h,m.geometry=f,m.material=p,m.groupOrder=_,m.renderOrder=h.renderOrder,m.z=g,m.group=d),t++,m}function a(h,f,p,_,g,d){const m=o(h,f,p,_,g,d);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(h,f,p,_,g,d){const m=o(h,f,p,_,g,d);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(h,f){e.length>1&&e.sort(h||R1),i.length>1&&i.sort(f||up),s.length>1&&s.sort(f||up)}function u(){for(let h=t,f=n.length;h<f;h++){const p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:a,unshift:l,finish:u,sort:c}}function L1(){let n=new WeakMap;function t(i,s){const r=n.get(i);let o;return r===void 0?(o=new hp,n.set(i,[o])):s>=r.length?(o=new hp,r.push(o)):o=r[s],o}function e(){n=new WeakMap}return{get:t,dispose:e}}function P1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new F,color:new ee};break;case"SpotLight":e={position:new F,direction:new F,color:new ee,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new F,color:new ee,distance:0,decay:0};break;case"HemisphereLight":e={direction:new F,skyColor:new ee,groundColor:new ee};break;case"RectAreaLight":e={color:new ee,position:new F,halfWidth:new F,halfHeight:new F};break}return n[t.id]=e,e}}}function D1(){const n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ht,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}let I1=0;function U1(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function N1(n,t){const e=new P1,i=D1(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new F);const r=new F,o=new ye,a=new ye;function l(u,h){let f=0,p=0,_=0;for(let lt=0;lt<9;lt++)s.probe[lt].set(0,0,0);let g=0,d=0,m=0,E=0,S=0,b=0,L=0,R=0,T=0,D=0,V=0;u.sort(U1);const y=h===!0?Math.PI:1;for(let lt=0,ht=u.length;lt<ht;lt++){const N=u[lt],it=N.color,G=N.intensity,q=N.distance,W=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=it.r*G*y,p+=it.g*G*y,_+=it.b*G*y;else if(N.isLightProbe){for(let rt=0;rt<9;rt++)s.probe[rt].addScaledVector(N.sh.coefficients[rt],G);V++}else if(N.isDirectionalLight){const rt=e.get(N);if(rt.color.copy(N.color).multiplyScalar(N.intensity*y),N.castShadow){const ft=N.shadow,vt=i.get(N);vt.shadowBias=ft.bias,vt.shadowNormalBias=ft.normalBias,vt.shadowRadius=ft.radius,vt.shadowMapSize=ft.mapSize,s.directionalShadow[g]=vt,s.directionalShadowMap[g]=W,s.directionalShadowMatrix[g]=N.shadow.matrix,b++}s.directional[g]=rt,g++}else if(N.isSpotLight){const rt=e.get(N);rt.position.setFromMatrixPosition(N.matrixWorld),rt.color.copy(it).multiplyScalar(G*y),rt.distance=q,rt.coneCos=Math.cos(N.angle),rt.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),rt.decay=N.decay,s.spot[m]=rt;const ft=N.shadow;if(N.map&&(s.spotLightMap[T]=N.map,T++,ft.updateMatrices(N),N.castShadow&&D++),s.spotLightMatrix[m]=ft.matrix,N.castShadow){const vt=i.get(N);vt.shadowBias=ft.bias,vt.shadowNormalBias=ft.normalBias,vt.shadowRadius=ft.radius,vt.shadowMapSize=ft.mapSize,s.spotShadow[m]=vt,s.spotShadowMap[m]=W,R++}m++}else if(N.isRectAreaLight){const rt=e.get(N);rt.color.copy(it).multiplyScalar(G),rt.halfWidth.set(N.width*.5,0,0),rt.halfHeight.set(0,N.height*.5,0),s.rectArea[E]=rt,E++}else if(N.isPointLight){const rt=e.get(N);if(rt.color.copy(N.color).multiplyScalar(N.intensity*y),rt.distance=N.distance,rt.decay=N.decay,N.castShadow){const ft=N.shadow,vt=i.get(N);vt.shadowBias=ft.bias,vt.shadowNormalBias=ft.normalBias,vt.shadowRadius=ft.radius,vt.shadowMapSize=ft.mapSize,vt.shadowCameraNear=ft.camera.near,vt.shadowCameraFar=ft.camera.far,s.pointShadow[d]=vt,s.pointShadowMap[d]=W,s.pointShadowMatrix[d]=N.shadow.matrix,L++}s.point[d]=rt,d++}else if(N.isHemisphereLight){const rt=e.get(N);rt.skyColor.copy(N.color).multiplyScalar(G*y),rt.groundColor.copy(N.groundColor).multiplyScalar(G*y),s.hemi[S]=rt,S++}}E>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_FLOAT_1,s.rectAreaLTC2=Mt.LTC_FLOAT_2):(s.rectAreaLTC1=Mt.LTC_HALF_1,s.rectAreaLTC2=Mt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_FLOAT_1,s.rectAreaLTC2=Mt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=Mt.LTC_HALF_1,s.rectAreaLTC2=Mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=p,s.ambient[2]=_;const A=s.hash;(A.directionalLength!==g||A.pointLength!==d||A.spotLength!==m||A.rectAreaLength!==E||A.hemiLength!==S||A.numDirectionalShadows!==b||A.numPointShadows!==L||A.numSpotShadows!==R||A.numSpotMaps!==T||A.numLightProbes!==V)&&(s.directional.length=g,s.spot.length=m,s.rectArea.length=E,s.point.length=d,s.hemi.length=S,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=L,s.pointShadowMap.length=L,s.spotShadow.length=R,s.spotShadowMap.length=R,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=L,s.spotLightMatrix.length=R+T-D,s.spotLightMap.length=T,s.numSpotLightShadowsWithMaps=D,s.numLightProbes=V,A.directionalLength=g,A.pointLength=d,A.spotLength=m,A.rectAreaLength=E,A.hemiLength=S,A.numDirectionalShadows=b,A.numPointShadows=L,A.numSpotShadows=R,A.numSpotMaps=T,A.numLightProbes=V,s.version=I1++)}function c(u,h){let f=0,p=0,_=0,g=0,d=0;const m=h.matrixWorldInverse;for(let E=0,S=u.length;E<S;E++){const b=u[E];if(b.isDirectionalLight){const L=s.directional[f];L.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(m),f++}else if(b.isSpotLight){const L=s.spot[_];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(m),L.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),L.direction.sub(r),L.direction.transformDirection(m),_++}else if(b.isRectAreaLight){const L=s.rectArea[g];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(m),a.identity(),o.copy(b.matrixWorld),o.premultiply(m),a.extractRotation(o),L.halfWidth.set(b.width*.5,0,0),L.halfHeight.set(0,b.height*.5,0),L.halfWidth.applyMatrix4(a),L.halfHeight.applyMatrix4(a),g++}else if(b.isPointLight){const L=s.point[p];L.position.setFromMatrixPosition(b.matrixWorld),L.position.applyMatrix4(m),p++}else if(b.isHemisphereLight){const L=s.hemi[d];L.direction.setFromMatrixPosition(b.matrixWorld),L.direction.transformDirection(m),d++}}}return{setup:l,setupView:c,state:s}}function fp(n,t){const e=new N1(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function o(h){i.push(h)}function a(h){s.push(h)}function l(h){e.setup(i,h)}function c(h){e.setupView(i,h)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function O1(n,t){let e=new WeakMap;function i(r,o=0){const a=e.get(r);let l;return a===void 0?(l=new fp(n,t),e.set(r,[l])):o>=a.length?(l=new fp(n,t),a.push(l)):l=a[o],l}function s(){e=new WeakMap}return{get:i,dispose:s}}class F1 extends Oo{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class k1 extends Oo{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const B1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,z1=`uniform sampler2D shadow_pass;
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
}`;function H1(n,t,e){let i=new Rh;const s=new Ht,r=new Ht,o=new Fe,a=new F1({depthPacking:Lb}),l=new k1,c={},u=e.maxTextureSize,h={[Qi]:en,[en]:Qi,[gi]:gi},f=new Ai({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ht},radius:{value:4}},vertexShader:B1,fragmentShader:z1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;const _=new ei;_.setAttribute("position",new Kn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const g=new jn(_,f),d=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=u_;let m=this.type;this.render=function(R,T,D){if(d.enabled===!1||d.autoUpdate===!1&&d.needsUpdate===!1||R.length===0)return;const V=n.getRenderTarget(),y=n.getActiveCubeFace(),A=n.getActiveMipmapLevel(),lt=n.state;lt.setBlending(ji),lt.buffers.color.setClear(1,1,1,1),lt.buffers.depth.setTest(!0),lt.setScissorTest(!1);const ht=m!==hi&&this.type===hi,N=m===hi&&this.type!==hi;for(let it=0,G=R.length;it<G;it++){const q=R[it],W=q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);const rt=W.getFrameExtents();if(s.multiply(rt),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/rt.x),s.x=r.x*rt.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/rt.y),s.y=r.y*rt.y,W.mapSize.y=r.y)),W.map===null||ht===!0||N===!0){const vt=this.type!==hi?{minFilter:Oe,magFilter:Oe}:{};W.map!==null&&W.map.dispose(),W.map=new Ps(s.x,s.y,vt),W.map.texture.name=q.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();const ft=W.getViewportCount();for(let vt=0;vt<ft;vt++){const Et=W.getViewport(vt);o.set(r.x*Et.x,r.y*Et.y,r.x*Et.z,r.y*Et.w),lt.viewport(o),W.updateMatrices(q,vt),i=W.getFrustum(),b(T,D,W.camera,q,this.type)}W.isPointLightShadow!==!0&&this.type===hi&&E(W,D),W.needsUpdate=!1}m=this.type,d.needsUpdate=!1,n.setRenderTarget(V,y,A)};function E(R,T){const D=t.update(g);f.defines.VSM_SAMPLES!==R.blurSamples&&(f.defines.VSM_SAMPLES=R.blurSamples,p.defines.VSM_SAMPLES=R.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),R.mapPass===null&&(R.mapPass=new Ps(s.x,s.y)),f.uniforms.shadow_pass.value=R.map.texture,f.uniforms.resolution.value=R.mapSize,f.uniforms.radius.value=R.radius,n.setRenderTarget(R.mapPass),n.clear(),n.renderBufferDirect(T,null,D,f,g,null),p.uniforms.shadow_pass.value=R.mapPass.texture,p.uniforms.resolution.value=R.mapSize,p.uniforms.radius.value=R.radius,n.setRenderTarget(R.map),n.clear(),n.renderBufferDirect(T,null,D,p,g,null)}function S(R,T,D,V){let y=null;const A=D.isPointLight===!0?R.customDistanceMaterial:R.customDepthMaterial;if(A!==void 0)y=A;else if(y=D.isPointLight===!0?l:a,n.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){const lt=y.uuid,ht=T.uuid;let N=c[lt];N===void 0&&(N={},c[lt]=N);let it=N[ht];it===void 0&&(it=y.clone(),N[ht]=it,T.addEventListener("dispose",L)),y=it}if(y.visible=T.visible,y.wireframe=T.wireframe,V===hi?y.side=T.shadowSide!==null?T.shadowSide:T.side:y.side=T.shadowSide!==null?T.shadowSide:h[T.side],y.alphaMap=T.alphaMap,y.alphaTest=T.alphaTest,y.map=T.map,y.clipShadows=T.clipShadows,y.clippingPlanes=T.clippingPlanes,y.clipIntersection=T.clipIntersection,y.displacementMap=T.displacementMap,y.displacementScale=T.displacementScale,y.displacementBias=T.displacementBias,y.wireframeLinewidth=T.wireframeLinewidth,y.linewidth=T.linewidth,D.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const lt=n.properties.get(y);lt.light=D}return y}function b(R,T,D,V,y){if(R.visible===!1)return;if(R.layers.test(T.layers)&&(R.isMesh||R.isLine||R.isPoints)&&(R.castShadow||R.receiveShadow&&y===hi)&&(!R.frustumCulled||i.intersectsObject(R))){R.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,R.matrixWorld);const ht=t.update(R),N=R.material;if(Array.isArray(N)){const it=ht.groups;for(let G=0,q=it.length;G<q;G++){const W=it[G],rt=N[W.materialIndex];if(rt&&rt.visible){const ft=S(R,rt,V,y);R.onBeforeShadow(n,R,T,D,ht,ft,W),n.renderBufferDirect(D,null,ht,ft,R,W),R.onAfterShadow(n,R,T,D,ht,ft,W)}}}else if(N.visible){const it=S(R,N,V,y);R.onBeforeShadow(n,R,T,D,ht,it,null),n.renderBufferDirect(D,null,ht,it,R,null),R.onAfterShadow(n,R,T,D,ht,it,null)}}const lt=R.children;for(let ht=0,N=lt.length;ht<N;ht++)b(lt[ht],T,D,V,y)}function L(R){R.target.removeEventListener("dispose",L);for(const D in c){const V=c[D],y=R.target.uuid;y in V&&(V[y].dispose(),delete V[y])}}}function V1(n,t,e){const i=e.isWebGL2;function s(){let I=!1;const xt=new Fe;let X=null;const gt=new Fe(0,0,0,0);return{setMask:function(Tt){X!==Tt&&!I&&(n.colorMask(Tt,Tt,Tt,Tt),X=Tt)},setLocked:function(Tt){I=Tt},setClear:function(Tt,Kt,ie,ae,ve){ve===!0&&(Tt*=ae,Kt*=ae,ie*=ae),xt.set(Tt,Kt,ie,ae),gt.equals(xt)===!1&&(n.clearColor(Tt,Kt,ie,ae),gt.copy(xt))},reset:function(){I=!1,X=null,gt.set(-1,0,0,0)}}}function r(){let I=!1,xt=null,X=null,gt=null;return{setTest:function(Tt){Tt?at(n.DEPTH_TEST):Dt(n.DEPTH_TEST)},setMask:function(Tt){xt!==Tt&&!I&&(n.depthMask(Tt),xt=Tt)},setFunc:function(Tt){if(X!==Tt){switch(Tt){case ob:n.depthFunc(n.NEVER);break;case ab:n.depthFunc(n.ALWAYS);break;case lb:n.depthFunc(n.LESS);break;case Ka:n.depthFunc(n.LEQUAL);break;case cb:n.depthFunc(n.EQUAL);break;case ub:n.depthFunc(n.GEQUAL);break;case hb:n.depthFunc(n.GREATER);break;case fb:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}X=Tt}},setLocked:function(Tt){I=Tt},setClear:function(Tt){gt!==Tt&&(n.clearDepth(Tt),gt=Tt)},reset:function(){I=!1,xt=null,X=null,gt=null}}}function o(){let I=!1,xt=null,X=null,gt=null,Tt=null,Kt=null,ie=null,ae=null,ve=null;return{setTest:function(Jt){I||(Jt?at(n.STENCIL_TEST):Dt(n.STENCIL_TEST))},setMask:function(Jt){xt!==Jt&&!I&&(n.stencilMask(Jt),xt=Jt)},setFunc:function(Jt,de,Be){(X!==Jt||gt!==de||Tt!==Be)&&(n.stencilFunc(Jt,de,Be),X=Jt,gt=de,Tt=Be)},setOp:function(Jt,de,Be){(Kt!==Jt||ie!==de||ae!==Be)&&(n.stencilOp(Jt,de,Be),Kt=Jt,ie=de,ae=Be)},setLocked:function(Jt){I=Jt},setClear:function(Jt){ve!==Jt&&(n.clearStencil(Jt),ve=Jt)},reset:function(){I=!1,xt=null,X=null,gt=null,Tt=null,Kt=null,ie=null,ae=null,ve=null}}}const a=new s,l=new r,c=new o,u=new WeakMap,h=new WeakMap;let f={},p={},_=new WeakMap,g=[],d=null,m=!1,E=null,S=null,b=null,L=null,R=null,T=null,D=null,V=new ee(0,0,0),y=0,A=!1,lt=null,ht=null,N=null,it=null,G=null;const q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let W=!1,rt=0;const ft=n.getParameter(n.VERSION);ft.indexOf("WebGL")!==-1?(rt=parseFloat(/^WebGL (\d)/.exec(ft)[1]),W=rt>=1):ft.indexOf("OpenGL ES")!==-1&&(rt=parseFloat(/^OpenGL ES (\d)/.exec(ft)[1]),W=rt>=2);let vt=null,Et={};const Ot=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),k=new Fe().fromArray(Ot),et=new Fe().fromArray(J);function St(I,xt,X,gt){const Tt=new Uint8Array(4),Kt=n.createTexture();n.bindTexture(I,Kt),n.texParameteri(I,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(I,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ie=0;ie<X;ie++)i&&(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)?n.texImage3D(xt,0,n.RGBA,1,1,gt,0,n.RGBA,n.UNSIGNED_BYTE,Tt):n.texImage2D(xt+ie,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Tt);return Kt}const dt={};dt[n.TEXTURE_2D]=St(n.TEXTURE_2D,n.TEXTURE_2D,1),dt[n.TEXTURE_CUBE_MAP]=St(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(dt[n.TEXTURE_2D_ARRAY]=St(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),dt[n.TEXTURE_3D]=St(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),at(n.DEPTH_TEST),l.setFunc(Ka),st(!1),nt(Xf),at(n.CULL_FACE),z(ji);function at(I){f[I]!==!0&&(n.enable(I),f[I]=!0)}function Dt(I){f[I]!==!1&&(n.disable(I),f[I]=!1)}function wt(I,xt){return p[I]!==xt?(n.bindFramebuffer(I,xt),p[I]=xt,i&&(I===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=xt),I===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=xt)),!0):!1}function v(I,xt){let X=g,gt=!1;if(I){X=_.get(xt),X===void 0&&(X=[],_.set(xt,X));const Tt=I.textures;if(X.length!==Tt.length||X[0]!==n.COLOR_ATTACHMENT0){for(let Kt=0,ie=Tt.length;Kt<ie;Kt++)X[Kt]=n.COLOR_ATTACHMENT0+Kt;X.length=Tt.length,gt=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,gt=!0);if(gt)if(e.isWebGL2)n.drawBuffers(X);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(X);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function P(I){return d!==I?(n.useProgram(I),d=I,!0):!1}const O={[gs]:n.FUNC_ADD,[XE]:n.FUNC_SUBTRACT,[$E]:n.FUNC_REVERSE_SUBTRACT};if(i)O[qf]=n.MIN,O[Kf]=n.MAX;else{const I=t.get("EXT_blend_minmax");I!==null&&(O[qf]=I.MIN_EXT,O[Kf]=I.MAX_EXT)}const $={[jE]:n.ZERO,[YE]:n.ONE,[qE]:n.SRC_COLOR,[Mu]:n.SRC_ALPHA,[eb]:n.SRC_ALPHA_SATURATE,[QE]:n.DST_COLOR,[ZE]:n.DST_ALPHA,[KE]:n.ONE_MINUS_SRC_COLOR,[Eu]:n.ONE_MINUS_SRC_ALPHA,[tb]:n.ONE_MINUS_DST_COLOR,[JE]:n.ONE_MINUS_DST_ALPHA,[nb]:n.CONSTANT_COLOR,[ib]:n.ONE_MINUS_CONSTANT_COLOR,[sb]:n.CONSTANT_ALPHA,[rb]:n.ONE_MINUS_CONSTANT_ALPHA};function z(I,xt,X,gt,Tt,Kt,ie,ae,ve,Jt){if(I===ji){m===!0&&(Dt(n.BLEND),m=!1);return}if(m===!1&&(at(n.BLEND),m=!0),I!==WE){if(I!==E||Jt!==A){if((S!==gs||R!==gs)&&(n.blendEquation(n.FUNC_ADD),S=gs,R=gs),Jt)switch(I){case xr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $f:n.blendFunc(n.ONE,n.ONE);break;case jf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yf:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}else switch(I){case xr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case $f:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case jf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Yf:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",I);break}b=null,L=null,T=null,D=null,V.set(0,0,0),y=0,E=I,A=Jt}return}Tt=Tt||xt,Kt=Kt||X,ie=ie||gt,(xt!==S||Tt!==R)&&(n.blendEquationSeparate(O[xt],O[Tt]),S=xt,R=Tt),(X!==b||gt!==L||Kt!==T||ie!==D)&&(n.blendFuncSeparate($[X],$[gt],$[Kt],$[ie]),b=X,L=gt,T=Kt,D=ie),(ae.equals(V)===!1||ve!==y)&&(n.blendColor(ae.r,ae.g,ae.b,ve),V.copy(ae),y=ve),E=I,A=!1}function Y(I,xt){I.side===gi?Dt(n.CULL_FACE):at(n.CULL_FACE);let X=I.side===en;xt&&(X=!X),st(X),I.blending===xr&&I.transparent===!1?z(ji):z(I.blending,I.blendEquation,I.blendSrc,I.blendDst,I.blendEquationAlpha,I.blendSrcAlpha,I.blendDstAlpha,I.blendColor,I.blendAlpha,I.premultipliedAlpha),l.setFunc(I.depthFunc),l.setTest(I.depthTest),l.setMask(I.depthWrite),a.setMask(I.colorWrite);const gt=I.stencilWrite;c.setTest(gt),gt&&(c.setMask(I.stencilWriteMask),c.setFunc(I.stencilFunc,I.stencilRef,I.stencilFuncMask),c.setOp(I.stencilFail,I.stencilZFail,I.stencilZPass)),M(I.polygonOffset,I.polygonOffsetFactor,I.polygonOffsetUnits),I.alphaToCoverage===!0?at(n.SAMPLE_ALPHA_TO_COVERAGE):Dt(n.SAMPLE_ALPHA_TO_COVERAGE)}function st(I){lt!==I&&(I?n.frontFace(n.CW):n.frontFace(n.CCW),lt=I)}function nt(I){I!==HE?(at(n.CULL_FACE),I!==ht&&(I===Xf?n.cullFace(n.BACK):I===VE?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Dt(n.CULL_FACE),ht=I}function ct(I){I!==N&&(W&&n.lineWidth(I),N=I)}function M(I,xt,X){I?(at(n.POLYGON_OFFSET_FILL),(it!==xt||G!==X)&&(n.polygonOffset(xt,X),it=xt,G=X)):Dt(n.POLYGON_OFFSET_FILL)}function x(I){I?at(n.SCISSOR_TEST):Dt(n.SCISSOR_TEST)}function U(I){I===void 0&&(I=n.TEXTURE0+q-1),vt!==I&&(n.activeTexture(I),vt=I)}function B(I,xt,X){X===void 0&&(vt===null?X=n.TEXTURE0+q-1:X=vt);let gt=Et[X];gt===void 0&&(gt={type:void 0,texture:void 0},Et[X]=gt),(gt.type!==I||gt.texture!==xt)&&(vt!==X&&(n.activeTexture(X),vt=X),n.bindTexture(I,xt||dt[I]),gt.type=I,gt.texture=xt)}function Z(){const I=Et[vt];I!==void 0&&I.type!==void 0&&(n.bindTexture(I.type,null),I.type=void 0,I.texture=void 0)}function tt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function At(){try{n.compressedTexImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function yt(){try{n.texSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function pt(){try{n.texSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function _t(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ut(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function mt(){try{n.texStorage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function se(){try{n.texStorage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Vt(){try{n.texImage2D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function Ct(){try{n.texImage3D.apply(n,arguments)}catch(I){console.error("THREE.WebGLState:",I)}}function bt(I){k.equals(I)===!1&&(n.scissor(I.x,I.y,I.z,I.w),k.copy(I))}function Pt(I){et.equals(I)===!1&&(n.viewport(I.x,I.y,I.z,I.w),et.copy(I))}function C(I,xt){let X=h.get(xt);X===void 0&&(X=new WeakMap,h.set(xt,X));let gt=X.get(I);gt===void 0&&(gt=n.getUniformBlockIndex(xt,I.name),X.set(I,gt))}function ut(I,xt){const gt=h.get(xt).get(I);u.get(xt)!==gt&&(n.uniformBlockBinding(xt,gt,I.__bindingPointIndex),u.set(xt,gt))}function Lt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},vt=null,Et={},p={},_=new WeakMap,g=[],d=null,m=!1,E=null,S=null,b=null,L=null,R=null,T=null,D=null,V=new ee(0,0,0),y=0,A=!1,lt=null,ht=null,N=null,it=null,G=null,k.set(0,0,n.canvas.width,n.canvas.height),et.set(0,0,n.canvas.width,n.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:at,disable:Dt,bindFramebuffer:wt,drawBuffers:v,useProgram:P,setBlending:z,setMaterial:Y,setFlipSided:st,setCullFace:nt,setLineWidth:ct,setPolygonOffset:M,setScissorTest:x,activeTexture:U,bindTexture:B,unbindTexture:Z,compressedTexImage2D:tt,compressedTexImage3D:At,texImage2D:Vt,texImage3D:Ct,updateUBOMapping:C,uniformBlockBinding:ut,texStorage2D:mt,texStorage3D:se,texSubImage2D:yt,texSubImage3D:pt,compressedTexSubImage2D:_t,compressedTexSubImage3D:Ut,scissor:bt,viewport:Pt,reset:Lt}}function G1(n,t,e,i,s,r,o){const a=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Ht,h=new WeakMap;let f;const p=new WeakMap;let _=!1;try{_=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,x){return _?new OffscreenCanvas(M,x):el("canvas")}function d(M,x,U,B){let Z=1;const tt=ct(M);if((tt.width>B||tt.height>B)&&(Z=B/Math.max(tt.width,tt.height)),Z<1||x===!0)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap||typeof VideoFrame<"u"&&M instanceof VideoFrame){const At=x?Lu:Math.floor,yt=At(Z*tt.width),pt=At(Z*tt.height);f===void 0&&(f=g(yt,pt));const _t=U?g(yt,pt):f;return _t.width=yt,_t.height=pt,_t.getContext("2d").drawImage(M,0,0,yt,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+tt.width+"x"+tt.height+") to ("+yt+"x"+pt+")."),_t}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+tt.width+"x"+tt.height+")."),M;return M}function m(M){const x=ct(M);return Td(x.width)&&Td(x.height)}function E(M){return a?!1:M.wrapS!==an||M.wrapT!==an||M.minFilter!==Oe&&M.minFilter!==Xe}function S(M,x){return M.generateMipmaps&&x&&M.minFilter!==Oe&&M.minFilter!==Xe}function b(M){n.generateMipmap(M)}function L(M,x,U,B,Z=!1){if(a===!1)return x;if(M!==null){if(n[M]!==void 0)return n[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let tt=x;if(x===n.RED&&(U===n.FLOAT&&(tt=n.R32F),U===n.HALF_FLOAT&&(tt=n.R16F),U===n.UNSIGNED_BYTE&&(tt=n.R8)),x===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(tt=n.R8UI),U===n.UNSIGNED_SHORT&&(tt=n.R16UI),U===n.UNSIGNED_INT&&(tt=n.R32UI),U===n.BYTE&&(tt=n.R8I),U===n.SHORT&&(tt=n.R16I),U===n.INT&&(tt=n.R32I)),x===n.RG&&(U===n.FLOAT&&(tt=n.RG32F),U===n.HALF_FLOAT&&(tt=n.RG16F),U===n.UNSIGNED_BYTE&&(tt=n.RG8)),x===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(tt=n.RG8UI),U===n.UNSIGNED_SHORT&&(tt=n.RG16UI),U===n.UNSIGNED_INT&&(tt=n.RG32UI),U===n.BYTE&&(tt=n.RG8I),U===n.SHORT&&(tt=n.RG16I),U===n.INT&&(tt=n.RG32I)),x===n.RGBA){const At=Z?Za:re.getTransfer(B);U===n.FLOAT&&(tt=n.RGBA32F),U===n.HALF_FLOAT&&(tt=n.RGBA16F),U===n.UNSIGNED_BYTE&&(tt=At===pe?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT_4_4_4_4&&(tt=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(tt=n.RGB5_A1)}return(tt===n.R16F||tt===n.R32F||tt===n.RG16F||tt===n.RG32F||tt===n.RGBA16F||tt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),tt}function R(M,x,U){return S(M,U)===!0||M.isFramebufferTexture&&M.minFilter!==Oe&&M.minFilter!==Xe?Math.log2(Math.max(x.width,x.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?x.mipmaps.length:1}function T(M){return M===Oe||M===Zf||M===Hr?n.NEAREST:n.LINEAR}function D(M){const x=M.target;x.removeEventListener("dispose",D),y(x),x.isVideoTexture&&h.delete(x)}function V(M){const x=M.target;x.removeEventListener("dispose",V),lt(x)}function y(M){const x=i.get(M);if(x.__webglInit===void 0)return;const U=M.source,B=p.get(U);if(B){const Z=B[x.__cacheKey];Z.usedTimes--,Z.usedTimes===0&&A(M),Object.keys(B).length===0&&p.delete(U)}i.remove(M)}function A(M){const x=i.get(M);n.deleteTexture(x.__webglTexture);const U=M.source,B=p.get(U);delete B[x.__cacheKey],o.memory.textures--}function lt(M){const x=i.get(M);if(M.depthTexture&&M.depthTexture.dispose(),M.isWebGLCubeRenderTarget)for(let B=0;B<6;B++){if(Array.isArray(x.__webglFramebuffer[B]))for(let Z=0;Z<x.__webglFramebuffer[B].length;Z++)n.deleteFramebuffer(x.__webglFramebuffer[B][Z]);else n.deleteFramebuffer(x.__webglFramebuffer[B]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[B])}else{if(Array.isArray(x.__webglFramebuffer))for(let B=0;B<x.__webglFramebuffer.length;B++)n.deleteFramebuffer(x.__webglFramebuffer[B]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let B=0;B<x.__webglColorRenderbuffer.length;B++)x.__webglColorRenderbuffer[B]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[B]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const U=M.textures;for(let B=0,Z=U.length;B<Z;B++){const tt=i.get(U[B]);tt.__webglTexture&&(n.deleteTexture(tt.__webglTexture),o.memory.textures--),i.remove(U[B])}i.remove(M)}let ht=0;function N(){ht=0}function it(){const M=ht;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),ht+=1,M}function G(M){const x=[];return x.push(M.wrapS),x.push(M.wrapT),x.push(M.wrapR||0),x.push(M.magFilter),x.push(M.minFilter),x.push(M.anisotropy),x.push(M.internalFormat),x.push(M.format),x.push(M.type),x.push(M.generateMipmaps),x.push(M.premultiplyAlpha),x.push(M.flipY),x.push(M.unpackAlignment),x.push(M.colorSpace),x.join()}function q(M,x){const U=i.get(M);if(M.isVideoTexture&&st(M),M.isRenderTargetTexture===!1&&M.version>0&&U.__version!==M.version){const B=M.image;if(B===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(B.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(U,M,x);return}}e.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+x)}function W(M,x){const U=i.get(M);if(M.version>0&&U.__version!==M.version){et(U,M,x);return}e.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+x)}function rt(M,x){const U=i.get(M);if(M.version>0&&U.__version!==M.version){et(U,M,x);return}e.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+x)}function ft(M,x){const U=i.get(M);if(M.version>0&&U.__version!==M.version){St(U,M,x);return}e.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+x)}const vt={[Tu]:n.REPEAT,[an]:n.CLAMP_TO_EDGE,[Au]:n.MIRRORED_REPEAT},Et={[Oe]:n.NEAREST,[Zf]:n.NEAREST_MIPMAP_NEAREST,[Hr]:n.NEAREST_MIPMAP_LINEAR,[Xe]:n.LINEAR,[mc]:n.LINEAR_MIPMAP_NEAREST,[Ss]:n.LINEAR_MIPMAP_LINEAR},Ot={[Ib]:n.NEVER,[Bb]:n.ALWAYS,[Ub]:n.LESS,[y_]:n.LEQUAL,[Nb]:n.EQUAL,[kb]:n.GEQUAL,[Ob]:n.GREATER,[Fb]:n.NOTEQUAL};function J(M,x,U){if(x.type===_i&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Xe||x.magFilter===mc||x.magFilter===Hr||x.magFilter===Ss||x.minFilter===Xe||x.minFilter===mc||x.minFilter===Hr||x.minFilter===Ss)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),U?(n.texParameteri(M,n.TEXTURE_WRAP_S,vt[x.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,vt[x.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,vt[x.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,Et[x.magFilter]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,Et[x.minFilter])):(n.texParameteri(M,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(M,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(x.wrapS!==an||x.wrapT!==an)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(M,n.TEXTURE_MAG_FILTER,T(x.magFilter)),n.texParameteri(M,n.TEXTURE_MIN_FILTER,T(x.minFilter)),x.minFilter!==Oe&&x.minFilter!==Xe&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),x.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,Ot[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Oe||x.minFilter!==Hr&&x.minFilter!==Ss||x.type===_i&&t.has("OES_texture_float_linear")===!1||a===!1&&x.type===Mo&&t.has("OES_texture_half_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const B=t.get("EXT_texture_filter_anisotropic");n.texParameterf(M,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function k(M,x){let U=!1;M.__webglInit===void 0&&(M.__webglInit=!0,x.addEventListener("dispose",D));const B=x.source;let Z=p.get(B);Z===void 0&&(Z={},p.set(B,Z));const tt=G(x);if(tt!==M.__cacheKey){Z[tt]===void 0&&(Z[tt]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,U=!0),Z[tt].usedTimes++;const At=Z[M.__cacheKey];At!==void 0&&(Z[M.__cacheKey].usedTimes--,At.usedTimes===0&&A(x)),M.__cacheKey=tt,M.__webglTexture=Z[tt].texture}return U}function et(M,x,U){let B=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(B=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(B=n.TEXTURE_3D);const Z=k(M,x),tt=x.source;e.bindTexture(B,M.__webglTexture,n.TEXTURE0+U);const At=i.get(tt);if(tt.version!==At.__version||Z===!0){e.activeTexture(n.TEXTURE0+U);const yt=re.getPrimaries(re.workingColorSpace),pt=x.colorSpace===Vi?null:re.getPrimaries(x.colorSpace),_t=x.colorSpace===Vi||yt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);const Ut=E(x)&&m(x.image)===!1;let mt=d(x.image,Ut,!1,s.maxTextureSize);mt=nt(x,mt);const se=m(mt)||a,Vt=r.convert(x.format,x.colorSpace);let Ct=r.convert(x.type),bt=L(x.internalFormat,Vt,Ct,x.colorSpace,x.isVideoTexture);J(B,x,se);let Pt;const C=x.mipmaps,ut=a&&x.isVideoTexture!==!0&&bt!==S_,Lt=At.__version===void 0||Z===!0,I=tt.dataReady,xt=R(x,mt,se);if(x.isDepthTexture)bt=n.DEPTH_COMPONENT,a?x.type===_i?bt=n.DEPTH_COMPONENT32F:x.type===Xi?bt=n.DEPTH_COMPONENT24:x.type===ws?bt=n.DEPTH24_STENCIL8:bt=n.DEPTH_COMPONENT16:x.type===_i&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),x.format===Ts&&bt===n.DEPTH_COMPONENT&&x.type!==Th&&x.type!==Xi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),x.type=Xi,Ct=r.convert(x.type)),x.format===Lr&&bt===n.DEPTH_COMPONENT&&(bt=n.DEPTH_STENCIL,x.type!==ws&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),x.type=ws,Ct=r.convert(x.type))),Lt&&(ut?e.texStorage2D(n.TEXTURE_2D,1,bt,mt.width,mt.height):e.texImage2D(n.TEXTURE_2D,0,bt,mt.width,mt.height,0,Vt,Ct,null));else if(x.isDataTexture)if(C.length>0&&se){ut&&Lt&&e.texStorage2D(n.TEXTURE_2D,xt,bt,C[0].width,C[0].height);for(let X=0,gt=C.length;X<gt;X++)Pt=C[X],ut?I&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,Pt.width,Pt.height,Vt,Ct,Pt.data):e.texImage2D(n.TEXTURE_2D,X,bt,Pt.width,Pt.height,0,Vt,Ct,Pt.data);x.generateMipmaps=!1}else ut?(Lt&&e.texStorage2D(n.TEXTURE_2D,xt,bt,mt.width,mt.height),I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,mt.width,mt.height,Vt,Ct,mt.data)):e.texImage2D(n.TEXTURE_2D,0,bt,mt.width,mt.height,0,Vt,Ct,mt.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){ut&&Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,bt,C[0].width,C[0].height,mt.depth);for(let X=0,gt=C.length;X<gt;X++)Pt=C[X],x.format!==yn?Vt!==null?ut?I&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Pt.width,Pt.height,mt.depth,Vt,Pt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,bt,Pt.width,Pt.height,mt.depth,0,Pt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?I&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,Pt.width,Pt.height,mt.depth,Vt,Ct,Pt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,bt,Pt.width,Pt.height,mt.depth,0,Vt,Ct,Pt.data)}else{ut&&Lt&&e.texStorage2D(n.TEXTURE_2D,xt,bt,C[0].width,C[0].height);for(let X=0,gt=C.length;X<gt;X++)Pt=C[X],x.format!==yn?Vt!==null?ut?I&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,Pt.width,Pt.height,Vt,Pt.data):e.compressedTexImage2D(n.TEXTURE_2D,X,bt,Pt.width,Pt.height,0,Pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):ut?I&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,Pt.width,Pt.height,Vt,Ct,Pt.data):e.texImage2D(n.TEXTURE_2D,X,bt,Pt.width,Pt.height,0,Vt,Ct,Pt.data)}else if(x.isDataArrayTexture)ut?(Lt&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,bt,mt.width,mt.height,mt.depth),I&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,mt.width,mt.height,mt.depth,Vt,Ct,mt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,bt,mt.width,mt.height,mt.depth,0,Vt,Ct,mt.data);else if(x.isData3DTexture)ut?(Lt&&e.texStorage3D(n.TEXTURE_3D,xt,bt,mt.width,mt.height,mt.depth),I&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,mt.width,mt.height,mt.depth,Vt,Ct,mt.data)):e.texImage3D(n.TEXTURE_3D,0,bt,mt.width,mt.height,mt.depth,0,Vt,Ct,mt.data);else if(x.isFramebufferTexture){if(Lt)if(ut)e.texStorage2D(n.TEXTURE_2D,xt,bt,mt.width,mt.height);else{let X=mt.width,gt=mt.height;for(let Tt=0;Tt<xt;Tt++)e.texImage2D(n.TEXTURE_2D,Tt,bt,X,gt,0,Vt,Ct,null),X>>=1,gt>>=1}}else if(C.length>0&&se){if(ut&&Lt){const X=ct(C[0]);e.texStorage2D(n.TEXTURE_2D,xt,bt,X.width,X.height)}for(let X=0,gt=C.length;X<gt;X++)Pt=C[X],ut?I&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,Vt,Ct,Pt):e.texImage2D(n.TEXTURE_2D,X,bt,Vt,Ct,Pt);x.generateMipmaps=!1}else if(ut){if(Lt){const X=ct(mt);e.texStorage2D(n.TEXTURE_2D,xt,bt,X.width,X.height)}I&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Vt,Ct,mt)}else e.texImage2D(n.TEXTURE_2D,0,bt,Vt,Ct,mt);S(x,se)&&b(B),At.__version=tt.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function St(M,x,U){if(x.image.length!==6)return;const B=k(M,x),Z=x.source;e.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+U);const tt=i.get(Z);if(Z.version!==tt.__version||B===!0){e.activeTexture(n.TEXTURE0+U);const At=re.getPrimaries(re.workingColorSpace),yt=x.colorSpace===Vi?null:re.getPrimaries(x.colorSpace),pt=x.colorSpace===Vi||At===yt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const _t=x.isCompressedTexture||x.image[0].isCompressedTexture,Ut=x.image[0]&&x.image[0].isDataTexture,mt=[];for(let X=0;X<6;X++)!_t&&!Ut?mt[X]=d(x.image[X],!1,!0,s.maxCubemapSize):mt[X]=Ut?x.image[X].image:x.image[X],mt[X]=nt(x,mt[X]);const se=mt[0],Vt=m(se)||a,Ct=r.convert(x.format,x.colorSpace),bt=r.convert(x.type),Pt=L(x.internalFormat,Ct,bt,x.colorSpace),C=a&&x.isVideoTexture!==!0,ut=tt.__version===void 0||B===!0,Lt=Z.dataReady;let I=R(x,se,Vt);J(n.TEXTURE_CUBE_MAP,x,Vt);let xt;if(_t){C&&ut&&e.texStorage2D(n.TEXTURE_CUBE_MAP,I,Pt,se.width,se.height);for(let X=0;X<6;X++){xt=mt[X].mipmaps;for(let gt=0;gt<xt.length;gt++){const Tt=xt[gt];x.format!==yn?Ct!==null?C?Lt&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,gt,0,0,Tt.width,Tt.height,Ct,Tt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,gt,Pt,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):C?Lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,gt,0,0,Tt.width,Tt.height,Ct,bt,Tt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,gt,Pt,Tt.width,Tt.height,0,Ct,bt,Tt.data)}}}else{if(xt=x.mipmaps,C&&ut){xt.length>0&&I++;const X=ct(mt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,I,Pt,X.width,X.height)}for(let X=0;X<6;X++)if(Ut){C?Lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,mt[X].width,mt[X].height,Ct,bt,mt[X].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Pt,mt[X].width,mt[X].height,0,Ct,bt,mt[X].data);for(let gt=0;gt<xt.length;gt++){const Kt=xt[gt].image[X].image;C?Lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,gt+1,0,0,Kt.width,Kt.height,Ct,bt,Kt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,gt+1,Pt,Kt.width,Kt.height,0,Ct,bt,Kt.data)}}else{C?Lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Ct,bt,mt[X]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,Pt,Ct,bt,mt[X]);for(let gt=0;gt<xt.length;gt++){const Tt=xt[gt];C?Lt&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,gt+1,0,0,Ct,bt,Tt.image[X]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,gt+1,Pt,Ct,bt,Tt.image[X])}}}S(x,Vt)&&b(n.TEXTURE_CUBE_MAP),tt.__version=Z.version,x.onUpdate&&x.onUpdate(x)}M.__version=x.version}function dt(M,x,U,B,Z,tt){const At=r.convert(U.format,U.colorSpace),yt=r.convert(U.type),pt=L(U.internalFormat,At,yt,U.colorSpace);if(!i.get(x).__hasExternalTextures){const Ut=Math.max(1,x.width>>tt),mt=Math.max(1,x.height>>tt);Z===n.TEXTURE_3D||Z===n.TEXTURE_2D_ARRAY?e.texImage3D(Z,tt,pt,Ut,mt,x.depth,0,At,yt,null):e.texImage2D(Z,tt,pt,Ut,mt,0,At,yt,null)}e.bindFramebuffer(n.FRAMEBUFFER,M),Y(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,B,Z,i.get(U).__webglTexture,0,z(x)):(Z===n.TEXTURE_2D||Z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,B,Z,i.get(U).__webglTexture,tt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function at(M,x,U){if(n.bindRenderbuffer(n.RENDERBUFFER,M),x.depthBuffer&&!x.stencilBuffer){let B=a===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(U||Y(x)){const Z=x.depthTexture;Z&&Z.isDepthTexture&&(Z.type===_i?B=n.DEPTH_COMPONENT32F:Z.type===Xi&&(B=n.DEPTH_COMPONENT24));const tt=z(x);Y(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,tt,B,x.width,x.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,tt,B,x.width,x.height)}else n.renderbufferStorage(n.RENDERBUFFER,B,x.width,x.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,M)}else if(x.depthBuffer&&x.stencilBuffer){const B=z(x);U&&Y(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,B,n.DEPTH24_STENCIL8,x.width,x.height):Y(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,B,n.DEPTH24_STENCIL8,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,M)}else{const B=x.textures;for(let Z=0;Z<B.length;Z++){const tt=B[Z],At=r.convert(tt.format,tt.colorSpace),yt=r.convert(tt.type),pt=L(tt.internalFormat,At,yt,tt.colorSpace),_t=z(x);U&&Y(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,pt,x.width,x.height):Y(x)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,pt,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,pt,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Dt(M,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,M),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(x.depthTexture).__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),q(x.depthTexture,0);const B=i.get(x.depthTexture).__webglTexture,Z=z(x);if(x.depthTexture.format===Ts)Y(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,B,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,B,0);else if(x.depthTexture.format===Lr)Y(x)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,B,0,Z):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,B,0);else throw new Error("Unknown depthTexture format")}function wt(M){const x=i.get(M),U=M.isWebGLCubeRenderTarget===!0;if(M.depthTexture&&!x.__autoAllocateDepthBuffer){if(U)throw new Error("target.depthTexture not supported in Cube render targets");Dt(x.__webglFramebuffer,M)}else if(U){x.__webglDepthbuffer=[];for(let B=0;B<6;B++)e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[B]),x.__webglDepthbuffer[B]=n.createRenderbuffer(),at(x.__webglDepthbuffer[B],M,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer=n.createRenderbuffer(),at(x.__webglDepthbuffer,M,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function v(M,x,U){const B=i.get(M);x!==void 0&&dt(B.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&wt(M)}function P(M){const x=M.texture,U=i.get(M),B=i.get(x);M.addEventListener("dispose",V);const Z=M.textures,tt=M.isWebGLCubeRenderTarget===!0,At=Z.length>1,yt=m(M)||a;if(At||(B.__webglTexture===void 0&&(B.__webglTexture=n.createTexture()),B.__version=x.version,o.memory.textures++),tt){U.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(a&&x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer[pt]=[];for(let _t=0;_t<x.mipmaps.length;_t++)U.__webglFramebuffer[pt][_t]=n.createFramebuffer()}else U.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(a&&x.mipmaps&&x.mipmaps.length>0){U.__webglFramebuffer=[];for(let pt=0;pt<x.mipmaps.length;pt++)U.__webglFramebuffer[pt]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(At)if(s.drawBuffers)for(let pt=0,_t=Z.length;pt<_t;pt++){const Ut=i.get(Z[pt]);Ut.__webglTexture===void 0&&(Ut.__webglTexture=n.createTexture(),o.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&M.samples>0&&Y(M)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let pt=0;pt<Z.length;pt++){const _t=Z[pt];U.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[pt]);const Ut=r.convert(_t.format,_t.colorSpace),mt=r.convert(_t.type),se=L(_t.internalFormat,Ut,mt,_t.colorSpace,M.isXRRenderTarget===!0),Vt=z(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,se,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,U.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),at(U.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(tt){e.bindTexture(n.TEXTURE_CUBE_MAP,B.__webglTexture),J(n.TEXTURE_CUBE_MAP,x,yt);for(let pt=0;pt<6;pt++)if(a&&x.mipmaps&&x.mipmaps.length>0)for(let _t=0;_t<x.mipmaps.length;_t++)dt(U.__webglFramebuffer[pt][_t],M,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,_t);else dt(U.__webglFramebuffer[pt],M,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);S(x,yt)&&b(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let pt=0,_t=Z.length;pt<_t;pt++){const Ut=Z[pt],mt=i.get(Ut);e.bindTexture(n.TEXTURE_2D,mt.__webglTexture),J(n.TEXTURE_2D,Ut,yt),dt(U.__webglFramebuffer,M,Ut,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,0),S(Ut,yt)&&b(n.TEXTURE_2D)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(a?pt=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(pt,B.__webglTexture),J(pt,x,yt),a&&x.mipmaps&&x.mipmaps.length>0)for(let _t=0;_t<x.mipmaps.length;_t++)dt(U.__webglFramebuffer[_t],M,x,n.COLOR_ATTACHMENT0,pt,_t);else dt(U.__webglFramebuffer,M,x,n.COLOR_ATTACHMENT0,pt,0);S(x,yt)&&b(pt),e.unbindTexture()}M.depthBuffer&&wt(M)}function O(M){const x=m(M)||a,U=M.textures;for(let B=0,Z=U.length;B<Z;B++){const tt=U[B];if(S(tt,x)){const At=M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,yt=i.get(tt).__webglTexture;e.bindTexture(At,yt),b(At),e.unbindTexture()}}}function $(M){if(a&&M.samples>0&&Y(M)===!1){const x=M.textures,U=M.width,B=M.height;let Z=n.COLOR_BUFFER_BIT;const tt=[],At=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(M),pt=x.length>1;if(pt)for(let _t=0;_t<x.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let _t=0;_t<x.length;_t++){tt.push(n.COLOR_ATTACHMENT0+_t),M.depthBuffer&&tt.push(At);const Ut=yt.__ignoreDepthValues!==void 0?yt.__ignoreDepthValues:!1;if(Ut===!1&&(M.depthBuffer&&(Z|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&(Z|=n.STENCIL_BUFFER_BIT)),pt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]),Ut===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[At]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[At])),pt){const mt=i.get(x[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,mt,0)}n.blitFramebuffer(0,0,U,B,0,0,U,B,Z,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let _t=0;_t<x.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,yt.__webglColorRenderbuffer[_t]);const Ut=i.get(x[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,Ut,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}}function z(M){return Math.min(s.maxSamples,M.samples)}function Y(M){const x=i.get(M);return a&&M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function st(M){const x=o.render.frame;h.get(M)!==x&&(h.set(M,x),M.update())}function nt(M,x){const U=M.colorSpace,B=M.format,Z=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||M.format===Cu||U!==es&&U!==Vi&&(re.getTransfer(U)===pe?a===!1?t.has("EXT_sRGB")===!0&&B===yn?(M.format=Cu,M.minFilter=Xe,M.generateMipmaps=!1):x=E_.sRGBToLinear(x):(B!==yn||Z!==yi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",U)),x}function ct(M){return typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement?(u.width=M.naturalWidth||M.width,u.height=M.naturalHeight||M.height):typeof VideoFrame<"u"&&M instanceof VideoFrame?(u.width=M.displayWidth,u.height=M.displayHeight):(u.width=M.width,u.height=M.height),u}this.allocateTextureUnit=it,this.resetTextureUnits=N,this.setTexture2D=q,this.setTexture2DArray=W,this.setTexture3D=rt,this.setTextureCube=ft,this.rebindTextures=v,this.setupRenderTarget=P,this.updateRenderTargetMipmap=O,this.updateMultisampleRenderTarget=$,this.setupDepthRenderbuffer=wt,this.setupFrameBufferTexture=dt,this.useMultisampledRTT=Y}function W1(n,t,e){const i=e.isWebGL2;function s(r,o=Vi){let a;const l=re.getTransfer(o);if(r===yi)return n.UNSIGNED_BYTE;if(r===p_)return n.UNSIGNED_SHORT_4_4_4_4;if(r===m_)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Mb)return n.BYTE;if(r===Eb)return n.SHORT;if(r===Th)return n.UNSIGNED_SHORT;if(r===d_)return n.INT;if(r===Xi)return n.UNSIGNED_INT;if(r===_i)return n.FLOAT;if(r===Mo)return i?n.HALF_FLOAT:(a=t.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===bb)return n.ALPHA;if(r===yn)return n.RGBA;if(r===wb)return n.LUMINANCE;if(r===Tb)return n.LUMINANCE_ALPHA;if(r===Ts)return n.DEPTH_COMPONENT;if(r===Lr)return n.DEPTH_STENCIL;if(r===Cu)return a=t.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===g_)return n.RED;if(r===__)return n.RED_INTEGER;if(r===Ab)return n.RG;if(r===v_)return n.RG_INTEGER;if(r===x_)return n.RGBA_INTEGER;if(r===gc||r===_c||r===vc||r===xc)if(l===pe)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===gc)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===_c)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===vc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===xc)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===gc)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===_c)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===vc)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===xc)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Jf||r===Qf||r===td||r===ed)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Jf)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Qf)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===td)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===ed)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===S_)return a=t.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===nd||r===id)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(r===nd)return l===pe?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===id)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===sd||r===rd||r===od||r===ad||r===ld||r===cd||r===ud||r===hd||r===fd||r===dd||r===pd||r===md||r===gd||r===_d)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(r===sd)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===rd)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===od)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ad)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===ld)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===cd)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ud)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===hd)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===fd)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===dd)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===pd)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===md)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===gd)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===_d)return l===pe?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Sc||r===vd||r===xd)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(r===Sc)return l===pe?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===vd)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===xd)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Cb||r===Sd||r===yd||r===Md)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(r===Sc)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Sd)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===yd)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Md)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ws?i?n.UNSIGNED_INT_24_8:(a=t.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}class X1 extends vn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}}class pa extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const $1={type:"move"};class $c{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new pa,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new pa,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new pa,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,o=null;const a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(const g of t.hand.values()){const d=e.getJointPose(g,i),m=this._getHandJoint(c,g);d!==null&&(m.matrix.fromArray(d.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=d.radius),m.visible=d!==null}const u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,_=.005;c.inputState.pinching&&f>p+_?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-_&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent($1)))}return a!==null&&(a.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new pa;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}const j1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Y1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class q1{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const s=new nn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){const i=e.cameras[0].viewport,s=new Ai({extensions:{fragDepth:!0},vertexShader:j1,fragmentShader:Y1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new jn(new kl(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}}class K1 extends Fs{constructor(t,e){super();const i=this;let s=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,_=null;const g=new q1,d=e.getContextAttributes();let m=null,E=null;const S=[],b=[],L=new Ht;let R=null;const T=new vn;T.layers.enable(1),T.viewport=new Fe;const D=new vn;D.layers.enable(2),D.viewport=new Fe;const V=[T,D],y=new X1;y.layers.enable(1),y.layers.enable(2);let A=null,lt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let k=S[J];return k===void 0&&(k=new $c,S[J]=k),k.getTargetRaySpace()},this.getControllerGrip=function(J){let k=S[J];return k===void 0&&(k=new $c,S[J]=k),k.getGripSpace()},this.getHand=function(J){let k=S[J];return k===void 0&&(k=new $c,S[J]=k),k.getHandSpace()};function ht(J){const k=b.indexOf(J.inputSource);if(k===-1)return;const et=S[k];et!==void 0&&(et.update(J.inputSource,J.frame,c||o),et.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){s.removeEventListener("select",ht),s.removeEventListener("selectstart",ht),s.removeEventListener("selectend",ht),s.removeEventListener("squeeze",ht),s.removeEventListener("squeezestart",ht),s.removeEventListener("squeezeend",ht),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",it);for(let J=0;J<S.length;J++){const k=b[J];k!==null&&(b[J]=null,S[J].disconnect(k))}A=null,lt=null,g.reset(),t.setRenderTarget(m),p=null,f=null,h=null,s=null,E=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(R),t.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",ht),s.addEventListener("selectstart",ht),s.addEventListener("selectend",ht),s.addEventListener("squeeze",ht),s.addEventListener("squeezestart",ht),s.addEventListener("squeezeend",ht),s.addEventListener("end",N),s.addEventListener("inputsourceschange",it),d.xrCompatible!==!0&&await e.makeXRCompatible(),R=t.getPixelRatio(),t.getSize(L),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){const k={antialias:s.renderState.layers===void 0?d.antialias:!0,alpha:!0,depth:d.depth,stencil:d.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,k),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),E=new Ps(p.framebufferWidth,p.framebufferHeight,{format:yn,type:yi,colorSpace:t.outputColorSpace,stencilBuffer:d.stencil})}else{let k=null,et=null,St=null;d.depth&&(St=d.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,k=d.stencil?Lr:Ts,et=d.stencil?ws:Xi);const dt={colorFormat:e.RGBA8,depthFormat:St,scaleFactor:r};h=new XRWebGLBinding(s,e),f=h.createProjectionLayer(dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),E=new Ps(f.textureWidth,f.textureHeight,{format:yn,type:yi,depthTexture:new N_(f.textureWidth,f.textureHeight,et,void 0,void 0,void 0,void 0,void 0,void 0,k),stencilBuffer:d.stencil,colorSpace:t.outputColorSpace,samples:d.antialias?4:0});const at=t.properties.get(E);at.__ignoreDepthValues=f.ignoreDepthValues}E.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await s.requestReferenceSpace(a),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function it(J){for(let k=0;k<J.removed.length;k++){const et=J.removed[k],St=b.indexOf(et);St>=0&&(b[St]=null,S[St].disconnect(et))}for(let k=0;k<J.added.length;k++){const et=J.added[k];let St=b.indexOf(et);if(St===-1){for(let at=0;at<S.length;at++)if(at>=b.length){b.push(et),St=at;break}else if(b[at]===null){b[at]=et,St=at;break}if(St===-1)break}const dt=S[St];dt&&dt.connect(et)}}const G=new F,q=new F;function W(J,k,et){G.setFromMatrixPosition(k.matrixWorld),q.setFromMatrixPosition(et.matrixWorld);const St=G.distanceTo(q),dt=k.projectionMatrix.elements,at=et.projectionMatrix.elements,Dt=dt[14]/(dt[10]-1),wt=dt[14]/(dt[10]+1),v=(dt[9]+1)/dt[5],P=(dt[9]-1)/dt[5],O=(dt[8]-1)/dt[0],$=(at[8]+1)/at[0],z=Dt*O,Y=Dt*$,st=St/(-O+$),nt=st*-O;k.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(nt),J.translateZ(st),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();const ct=Dt+st,M=wt+st,x=z-nt,U=Y+(St-nt),B=v*wt/M*ct,Z=P*wt/M*ct;J.projectionMatrix.makePerspective(x,U,B,Z,ct,M),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function rt(J,k){k===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(k.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;g.texture!==null&&(J.near=g.depthNear,J.far=g.depthFar),y.near=D.near=T.near=J.near,y.far=D.far=T.far=J.far,(A!==y.near||lt!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),A=y.near,lt=y.far,T.near=A,T.far=lt,D.near=A,D.far=lt,T.updateProjectionMatrix(),D.updateProjectionMatrix(),J.updateProjectionMatrix());const k=J.parent,et=y.cameras;rt(y,k);for(let St=0;St<et.length;St++)rt(et[St],k);et.length===2?W(y,T,D):y.projectionMatrix.copy(T.projectionMatrix),ft(J,y,k)};function ft(J,k,et){et===null?J.matrix.copy(k.matrixWorld):(J.matrix.copy(et.matrixWorld),J.matrix.invert(),J.matrix.multiply(k.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(k.projectionMatrix),J.projectionMatrixInverse.copy(k.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ru*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(J){l=J,f!==null&&(f.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return g.texture!==null};let vt=null;function Et(J,k){if(u=k.getViewerPose(c||o),_=k,u!==null){const et=u.views;p!==null&&(t.setRenderTargetFramebuffer(E,p.framebuffer),t.setRenderTarget(E));let St=!1;et.length!==y.cameras.length&&(y.cameras.length=0,St=!0);for(let at=0;at<et.length;at++){const Dt=et[at];let wt=null;if(p!==null)wt=p.getViewport(Dt);else{const P=h.getViewSubImage(f,Dt);wt=P.viewport,at===0&&(t.setRenderTargetTextures(E,P.colorTexture,f.ignoreDepthValues?void 0:P.depthStencilTexture),t.setRenderTarget(E))}let v=V[at];v===void 0&&(v=new vn,v.layers.enable(at),v.viewport=new Fe,V[at]=v),v.matrix.fromArray(Dt.transform.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale),v.projectionMatrix.fromArray(Dt.projectionMatrix),v.projectionMatrixInverse.copy(v.projectionMatrix).invert(),v.viewport.set(wt.x,wt.y,wt.width,wt.height),at===0&&(y.matrix.copy(v.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),St===!0&&y.cameras.push(v)}const dt=s.enabledFeatures;if(dt&&dt.includes("depth-sensing")){const at=h.getDepthInformation(et[0]);at&&at.isValid&&at.texture&&g.init(t,at,s.renderState)}}for(let et=0;et<S.length;et++){const St=b[et],dt=S[et];St!==null&&dt!==void 0&&dt.update(St,k,c||o)}g.render(t,y),vt&&vt(J,k),k.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:k}),_=null}const Ot=new U_;Ot.setAnimationLoop(Et),this.setAnimationLoop=function(J){vt=J},this.dispose=function(){}}}const fs=new Ti,Z1=new ye;function J1(n,t){function e(d,m){d.matrixAutoUpdate===!0&&d.updateMatrix(),m.value.copy(d.matrix)}function i(d,m){m.color.getRGB(d.fogColor.value,P_(n)),m.isFog?(d.fogNear.value=m.near,d.fogFar.value=m.far):m.isFogExp2&&(d.fogDensity.value=m.density)}function s(d,m,E,S,b){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(d,m):m.isMeshToonMaterial?(r(d,m),h(d,m)):m.isMeshPhongMaterial?(r(d,m),u(d,m)):m.isMeshStandardMaterial?(r(d,m),f(d,m),m.isMeshPhysicalMaterial&&p(d,m,b)):m.isMeshMatcapMaterial?(r(d,m),_(d,m)):m.isMeshDepthMaterial?r(d,m):m.isMeshDistanceMaterial?(r(d,m),g(d,m)):m.isMeshNormalMaterial?r(d,m):m.isLineBasicMaterial?(o(d,m),m.isLineDashedMaterial&&a(d,m)):m.isPointsMaterial?l(d,m,E,S):m.isSpriteMaterial?c(d,m):m.isShadowMaterial?(d.color.value.copy(m.color),d.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(d,m){d.opacity.value=m.opacity,m.color&&d.diffuse.value.copy(m.color),m.emissive&&d.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.bumpMap&&(d.bumpMap.value=m.bumpMap,e(m.bumpMap,d.bumpMapTransform),d.bumpScale.value=m.bumpScale,m.side===en&&(d.bumpScale.value*=-1)),m.normalMap&&(d.normalMap.value=m.normalMap,e(m.normalMap,d.normalMapTransform),d.normalScale.value.copy(m.normalScale),m.side===en&&d.normalScale.value.negate()),m.displacementMap&&(d.displacementMap.value=m.displacementMap,e(m.displacementMap,d.displacementMapTransform),d.displacementScale.value=m.displacementScale,d.displacementBias.value=m.displacementBias),m.emissiveMap&&(d.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,d.emissiveMapTransform)),m.specularMap&&(d.specularMap.value=m.specularMap,e(m.specularMap,d.specularMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest);const E=t.get(m),S=E.envMap,b=E.envMapRotation;if(S&&(d.envMap.value=S,fs.copy(b),fs.x*=-1,fs.y*=-1,fs.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(fs.y*=-1,fs.z*=-1),d.envMapRotation.value.setFromMatrix4(Z1.makeRotationFromEuler(fs)),d.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,d.reflectivity.value=m.reflectivity,d.ior.value=m.ior,d.refractionRatio.value=m.refractionRatio),m.lightMap){d.lightMap.value=m.lightMap;const L=n._useLegacyLights===!0?Math.PI:1;d.lightMapIntensity.value=m.lightMapIntensity*L,e(m.lightMap,d.lightMapTransform)}m.aoMap&&(d.aoMap.value=m.aoMap,d.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,d.aoMapTransform))}function o(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform))}function a(d,m){d.dashSize.value=m.dashSize,d.totalSize.value=m.dashSize+m.gapSize,d.scale.value=m.scale}function l(d,m,E,S){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.size.value=m.size*E,d.scale.value=S*.5,m.map&&(d.map.value=m.map,e(m.map,d.uvTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function c(d,m){d.diffuse.value.copy(m.color),d.opacity.value=m.opacity,d.rotation.value=m.rotation,m.map&&(d.map.value=m.map,e(m.map,d.mapTransform)),m.alphaMap&&(d.alphaMap.value=m.alphaMap,e(m.alphaMap,d.alphaMapTransform)),m.alphaTest>0&&(d.alphaTest.value=m.alphaTest)}function u(d,m){d.specular.value.copy(m.specular),d.shininess.value=Math.max(m.shininess,1e-4)}function h(d,m){m.gradientMap&&(d.gradientMap.value=m.gradientMap)}function f(d,m){d.metalness.value=m.metalness,m.metalnessMap&&(d.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,d.metalnessMapTransform)),d.roughness.value=m.roughness,m.roughnessMap&&(d.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,d.roughnessMapTransform)),t.get(m).envMap&&(d.envMapIntensity.value=m.envMapIntensity)}function p(d,m,E){d.ior.value=m.ior,m.sheen>0&&(d.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),d.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(d.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,d.sheenColorMapTransform)),m.sheenRoughnessMap&&(d.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,d.sheenRoughnessMapTransform))),m.clearcoat>0&&(d.clearcoat.value=m.clearcoat,d.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(d.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,d.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(d.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,d.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(d.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,d.clearcoatNormalMapTransform),d.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===en&&d.clearcoatNormalScale.value.negate())),m.iridescence>0&&(d.iridescence.value=m.iridescence,d.iridescenceIOR.value=m.iridescenceIOR,d.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],d.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(d.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,d.iridescenceMapTransform)),m.iridescenceThicknessMap&&(d.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,d.iridescenceThicknessMapTransform))),m.transmission>0&&(d.transmission.value=m.transmission,d.transmissionSamplerMap.value=E.texture,d.transmissionSamplerSize.value.set(E.width,E.height),m.transmissionMap&&(d.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,d.transmissionMapTransform)),d.thickness.value=m.thickness,m.thicknessMap&&(d.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,d.thicknessMapTransform)),d.attenuationDistance.value=m.attenuationDistance,d.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(d.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(d.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,d.anisotropyMapTransform))),d.specularIntensity.value=m.specularIntensity,d.specularColor.value.copy(m.specularColor),m.specularColorMap&&(d.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,d.specularColorMapTransform)),m.specularIntensityMap&&(d.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,d.specularIntensityMapTransform))}function _(d,m){m.matcap&&(d.matcap.value=m.matcap)}function g(d,m){const E=t.get(m).light;d.referencePosition.value.setFromMatrixPosition(E.matrixWorld),d.nearDistance.value=E.shadow.camera.near,d.farDistance.value=E.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Q1(n,t,e,i){let s={},r={},o=[];const a=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(E,S){const b=S.program;i.uniformBlockBinding(E,b)}function c(E,S){let b=s[E.id];b===void 0&&(_(E),b=u(E),s[E.id]=b,E.addEventListener("dispose",d));const L=S.program;i.updateUBOMapping(E,L);const R=t.render.frame;r[E.id]!==R&&(f(E),r[E.id]=R)}function u(E){const S=h();E.__bindingPointIndex=S;const b=n.createBuffer(),L=E.__size,R=E.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,L,R),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,b),b}function h(){for(let E=0;E<a;E++)if(o.indexOf(E)===-1)return o.push(E),E;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(E){const S=s[E.id],b=E.uniforms,L=E.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let R=0,T=b.length;R<T;R++){const D=Array.isArray(b[R])?b[R]:[b[R]];for(let V=0,y=D.length;V<y;V++){const A=D[V];if(p(A,R,V,L)===!0){const lt=A.__offset,ht=Array.isArray(A.value)?A.value:[A.value];let N=0;for(let it=0;it<ht.length;it++){const G=ht[it],q=g(G);typeof G=="number"||typeof G=="boolean"?(A.__data[0]=G,n.bufferSubData(n.UNIFORM_BUFFER,lt+N,A.__data)):G.isMatrix3?(A.__data[0]=G.elements[0],A.__data[1]=G.elements[1],A.__data[2]=G.elements[2],A.__data[3]=0,A.__data[4]=G.elements[3],A.__data[5]=G.elements[4],A.__data[6]=G.elements[5],A.__data[7]=0,A.__data[8]=G.elements[6],A.__data[9]=G.elements[7],A.__data[10]=G.elements[8],A.__data[11]=0):(G.toArray(A.__data,N),N+=q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,lt,A.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(E,S,b,L){const R=E.value,T=S+"_"+b;if(L[T]===void 0)return typeof R=="number"||typeof R=="boolean"?L[T]=R:L[T]=R.clone(),!0;{const D=L[T];if(typeof R=="number"||typeof R=="boolean"){if(D!==R)return L[T]=R,!0}else if(D.equals(R)===!1)return D.copy(R),!0}return!1}function _(E){const S=E.uniforms;let b=0;const L=16;for(let T=0,D=S.length;T<D;T++){const V=Array.isArray(S[T])?S[T]:[S[T]];for(let y=0,A=V.length;y<A;y++){const lt=V[y],ht=Array.isArray(lt.value)?lt.value:[lt.value];for(let N=0,it=ht.length;N<it;N++){const G=ht[N],q=g(G),W=b%L;W!==0&&L-W<q.boundary&&(b+=L-W),lt.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),lt.__offset=b,b+=q.storage}}}const R=b%L;return R>0&&(b+=L-R),E.__size=b,E.__cache={},this}function g(E){const S={boundary:0,storage:0};return typeof E=="number"||typeof E=="boolean"?(S.boundary=4,S.storage=4):E.isVector2?(S.boundary=8,S.storage=8):E.isVector3||E.isColor?(S.boundary=16,S.storage=12):E.isVector4?(S.boundary=16,S.storage=16):E.isMatrix3?(S.boundary=48,S.storage=48):E.isMatrix4?(S.boundary=64,S.storage=64):E.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",E),S}function d(E){const S=E.target;S.removeEventListener("dispose",d);const b=o.indexOf(S.__bindingPointIndex);o.splice(b,1),n.deleteBuffer(s[S.id]),delete s[S.id],delete r[S.id]}function m(){for(const E in s)n.deleteBuffer(s[E]);o=[],s={},r={}}return{bind:l,update:c,dispose:m}}class H_{constructor(t={}){const{canvas:e=Vb(),context:i=null,depth:s=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=o;const p=new Uint32Array(4),_=new Int32Array(4);let g=null,d=null;const m=[],E=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Hn,this._useLegacyLights=!1,this.toneMapping=Yi,this.toneMappingExposure=1;const S=this;let b=!1,L=0,R=0,T=null,D=-1,V=null;const y=new Fe,A=new Fe;let lt=null;const ht=new ee(0);let N=0,it=e.width,G=e.height,q=1,W=null,rt=null;const ft=new Fe(0,0,it,G),vt=new Fe(0,0,it,G);let Et=!1;const Ot=new Rh;let J=!1,k=!1,et=null;const St=new ye,dt=new Ht,at=new F,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function wt(){return T===null?q:1}let v=i;function P(w,H){for(let K=0;K<w.length;K++){const Q=w[K],j=e.getContext(Q,H);if(j!==null)return j}return null}try{const w={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wh}`),e.addEventListener("webglcontextlost",Lt,!1),e.addEventListener("webglcontextrestored",I,!1),e.addEventListener("webglcontextcreationerror",xt,!1),v===null){const H=["webgl2","webgl","experimental-webgl"];if(S.isWebGL1Renderer===!0&&H.shift(),v=P(H,w),v===null)throw P(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&v instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),v.getShaderPrecisionFormat===void 0&&(v.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let O,$,z,Y,st,nt,ct,M,x,U,B,Z,tt,At,yt,pt,_t,Ut,mt,se,Vt,Ct,bt,Pt;function C(){O=new rC(v),$=new JA(v,O,t),O.init($),Ct=new W1(v,O,$),z=new V1(v,O,$),Y=new lC(v),st=new C1,nt=new G1(v,O,z,st,$,Ct,Y),ct=new tC(S),M=new sC(S),x=new dw(v,$),bt=new KA(v,O,x,$),U=new oC(v,x,Y,bt),B=new fC(v,U,x,Y),mt=new hC(v,$,nt),pt=new QA(st),Z=new A1(S,ct,M,O,$,bt,pt),tt=new J1(S,st),At=new L1,yt=new O1(O,$),Ut=new qA(S,ct,M,z,B,f,l),_t=new H1(S,B,$),Pt=new Q1(v,Y,$,z),se=new ZA(v,O,Y,$),Vt=new aC(v,O,Y,$),Y.programs=Z.programs,S.capabilities=$,S.extensions=O,S.properties=st,S.renderLists=At,S.shadowMap=_t,S.state=z,S.info=Y}C();const ut=new K1(S,v);this.xr=ut,this.getContext=function(){return v},this.getContextAttributes=function(){return v.getContextAttributes()},this.forceContextLoss=function(){const w=O.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=O.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return q},this.setPixelRatio=function(w){w!==void 0&&(q=w,this.setSize(it,G,!1))},this.getSize=function(w){return w.set(it,G)},this.setSize=function(w,H,K=!0){if(ut.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}it=w,G=H,e.width=Math.floor(w*q),e.height=Math.floor(H*q),K===!0&&(e.style.width=w+"px",e.style.height=H+"px"),this.setViewport(0,0,w,H)},this.getDrawingBufferSize=function(w){return w.set(it*q,G*q).floor()},this.setDrawingBufferSize=function(w,H,K){it=w,G=H,q=K,e.width=Math.floor(w*K),e.height=Math.floor(H*K),this.setViewport(0,0,w,H)},this.getCurrentViewport=function(w){return w.copy(y)},this.getViewport=function(w){return w.copy(ft)},this.setViewport=function(w,H,K,Q){w.isVector4?ft.set(w.x,w.y,w.z,w.w):ft.set(w,H,K,Q),z.viewport(y.copy(ft).multiplyScalar(q).round())},this.getScissor=function(w){return w.copy(vt)},this.setScissor=function(w,H,K,Q){w.isVector4?vt.set(w.x,w.y,w.z,w.w):vt.set(w,H,K,Q),z.scissor(A.copy(vt).multiplyScalar(q).round())},this.getScissorTest=function(){return Et},this.setScissorTest=function(w){z.setScissorTest(Et=w)},this.setOpaqueSort=function(w){W=w},this.setTransparentSort=function(w){rt=w},this.getClearColor=function(w){return w.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(w=!0,H=!0,K=!0){let Q=0;if(w){let j=!1;if(T!==null){const Rt=T.texture.format;j=Rt===x_||Rt===v_||Rt===__}if(j){const Rt=T.texture.type,It=Rt===yi||Rt===Xi||Rt===Th||Rt===ws||Rt===p_||Rt===m_,Ft=Ut.getClearColor(),Bt=Ut.getClearAlpha(),qt=Ft.r,Gt=Ft.g,Wt=Ft.b;It?(p[0]=qt,p[1]=Gt,p[2]=Wt,p[3]=Bt,v.clearBufferuiv(v.COLOR,0,p)):(_[0]=qt,_[1]=Gt,_[2]=Wt,_[3]=Bt,v.clearBufferiv(v.COLOR,0,_))}else Q|=v.COLOR_BUFFER_BIT}H&&(Q|=v.DEPTH_BUFFER_BIT),K&&(Q|=v.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),v.clear(Q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Lt,!1),e.removeEventListener("webglcontextrestored",I,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),At.dispose(),yt.dispose(),st.dispose(),ct.dispose(),M.dispose(),B.dispose(),bt.dispose(),Pt.dispose(),Z.dispose(),ut.dispose(),ut.removeEventListener("sessionstart",ve),ut.removeEventListener("sessionend",Jt),et&&(et.dispose(),et=null),de.stop()};function Lt(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function I(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const w=Y.autoReset,H=_t.enabled,K=_t.autoUpdate,Q=_t.needsUpdate,j=_t.type;C(),Y.autoReset=w,_t.enabled=H,_t.autoUpdate=K,_t.needsUpdate=Q,_t.type=j}function xt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function X(w){const H=w.target;H.removeEventListener("dispose",X),gt(H)}function gt(w){Tt(w),st.remove(w)}function Tt(w){const H=st.get(w).programs;H!==void 0&&(H.forEach(function(K){Z.releaseProgram(K)}),w.isShaderMaterial&&Z.releaseShaderCache(w))}this.renderBufferDirect=function(w,H,K,Q,j,Rt){H===null&&(H=Dt);const It=j.isMesh&&j.matrixWorld.determinant()<0,Ft=W_(w,H,K,Q,j);z.setMaterial(Q,It);let Bt=K.index,qt=1;if(Q.wireframe===!0){if(Bt=U.getWireframeAttribute(K),Bt===void 0)return;qt=2}const Gt=K.drawRange,Wt=K.attributes.position;let Me=Gt.start*qt,un=(Gt.start+Gt.count)*qt;Rt!==null&&(Me=Math.max(Me,Rt.start*qt),un=Math.min(un,(Rt.start+Rt.count)*qt)),Bt!==null?(Me=Math.max(Me,0),un=Math.min(un,Bt.count)):Wt!=null&&(Me=Math.max(Me,0),un=Math.min(un,Wt.count));const Pe=un-Me;if(Pe<0||Pe===1/0)return;bt.setup(j,Q,Ft,K,Bt);let ni,ge=se;if(Bt!==null&&(ni=x.get(Bt),ge=Vt,ge.setIndex(ni)),j.isMesh)Q.wireframe===!0?(z.setLineWidth(Q.wireframeLinewidth*wt()),ge.setMode(v.LINES)):ge.setMode(v.TRIANGLES);else if(j.isLine){let $t=Q.linewidth;$t===void 0&&($t=1),z.setLineWidth($t*wt()),j.isLineSegments?ge.setMode(v.LINES):j.isLineLoop?ge.setMode(v.LINE_LOOP):ge.setMode(v.LINE_STRIP)}else j.isPoints?ge.setMode(v.POINTS):j.isSprite&&ge.setMode(v.TRIANGLES);if(j.isBatchedMesh)ge.renderMultiDraw(j._multiDrawStarts,j._multiDrawCounts,j._multiDrawCount);else if(j.isInstancedMesh)ge.renderInstances(Me,Pe,j.count);else if(K.isInstancedBufferGeometry){const $t=K._maxInstanceCount!==void 0?K._maxInstanceCount:1/0,zl=Math.min(K.instanceCount,$t);ge.renderInstances(Me,Pe,zl)}else ge.render(Me,Pe)};function Kt(w,H,K){w.transparent===!0&&w.side===gi&&w.forceSinglePass===!1?(w.side=en,w.needsUpdate=!0,Bo(w,H,K),w.side=Qi,w.needsUpdate=!0,Bo(w,H,K),w.side=gi):Bo(w,H,K)}this.compile=function(w,H,K=null){K===null&&(K=w),d=yt.get(K),d.init(),E.push(d),K.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),w!==K&&w.traverseVisible(function(j){j.isLight&&j.layers.test(H.layers)&&(d.pushLight(j),j.castShadow&&d.pushShadow(j))}),d.setupLights(S._useLegacyLights);const Q=new Set;return w.traverse(function(j){const Rt=j.material;if(Rt)if(Array.isArray(Rt))for(let It=0;It<Rt.length;It++){const Ft=Rt[It];Kt(Ft,K,j),Q.add(Ft)}else Kt(Rt,K,j),Q.add(Rt)}),E.pop(),d=null,Q},this.compileAsync=function(w,H,K=null){const Q=this.compile(w,H,K);return new Promise(j=>{function Rt(){if(Q.forEach(function(It){st.get(It).currentProgram.isReady()&&Q.delete(It)}),Q.size===0){j(w);return}setTimeout(Rt,10)}O.get("KHR_parallel_shader_compile")!==null?Rt():setTimeout(Rt,10)})};let ie=null;function ae(w){ie&&ie(w)}function ve(){de.stop()}function Jt(){de.start()}const de=new U_;de.setAnimationLoop(ae),typeof self<"u"&&de.setContext(self),this.setAnimationLoop=function(w){ie=w,ut.setAnimationLoop(w),w===null?de.stop():de.start()},ut.addEventListener("sessionstart",ve),ut.addEventListener("sessionend",Jt),this.render=function(w,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),ut.enabled===!0&&ut.isPresenting===!0&&(ut.cameraAutoUpdate===!0&&ut.updateCamera(H),H=ut.getCamera()),w.isScene===!0&&w.onBeforeRender(S,w,H,T),d=yt.get(w,E.length),d.init(),E.push(d),St.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ot.setFromProjectionMatrix(St),k=this.localClippingEnabled,J=pt.init(this.clippingPlanes,k),g=At.get(w,m.length),g.init(),m.push(g),Be(w,H,0,S.sortObjects),g.finish(),S.sortObjects===!0&&g.sort(W,rt),this.info.render.frame++,J===!0&&pt.beginShadows();const K=d.state.shadowsArray;if(_t.render(K,w,H),J===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(ut.enabled===!1||ut.isPresenting===!1||ut.hasDepthSensing()===!1)&&Ut.render(g,w),d.setupLights(S._useLegacyLights),H.isArrayCamera){const Q=H.cameras;for(let j=0,Rt=Q.length;j<Rt;j++){const It=Q[j];ns(g,w,It,It.viewport)}}else ns(g,w,H);T!==null&&(nt.updateMultisampleRenderTarget(T),nt.updateRenderTargetMipmap(T)),w.isScene===!0&&w.onAfterRender(S,w,H),bt.resetDefaultState(),D=-1,V=null,E.pop(),E.length>0?d=E[E.length-1]:d=null,m.pop(),m.length>0?g=m[m.length-1]:g=null};function Be(w,H,K,Q){if(w.visible===!1)return;if(w.layers.test(H.layers)){if(w.isGroup)K=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(H);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||Ot.intersectsSprite(w)){Q&&at.setFromMatrixPosition(w.matrixWorld).applyMatrix4(St);const It=B.update(w),Ft=w.material;Ft.visible&&g.push(w,It,Ft,K,at.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||Ot.intersectsObject(w))){const It=B.update(w),Ft=w.material;if(Q&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),at.copy(w.boundingSphere.center)):(It.boundingSphere===null&&It.computeBoundingSphere(),at.copy(It.boundingSphere.center)),at.applyMatrix4(w.matrixWorld).applyMatrix4(St)),Array.isArray(Ft)){const Bt=It.groups;for(let qt=0,Gt=Bt.length;qt<Gt;qt++){const Wt=Bt[qt],Me=Ft[Wt.materialIndex];Me&&Me.visible&&g.push(w,It,Me,K,at.z,Wt)}}else Ft.visible&&g.push(w,It,Ft,K,at.z,null)}}const Rt=w.children;for(let It=0,Ft=Rt.length;It<Ft;It++)Be(Rt[It],H,K,Q)}function ns(w,H,K,Q){const j=w.opaque,Rt=w.transmissive,It=w.transparent;d.setupLightsView(K),J===!0&&pt.setGlobalState(S.clippingPlanes,K),Rt.length>0&&Fo(j,Rt,H,K),Q&&z.viewport(y.copy(Q)),j.length>0&&ko(j,H,K),Rt.length>0&&ko(Rt,H,K),It.length>0&&ko(It,H,K),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function Fo(w,H,K,Q){if((K.isScene===!0?K.overrideMaterial:null)!==null)return;const Rt=$.isWebGL2;et===null&&(et=new Ps(1,1,{generateMipmaps:!0,type:O.has("EXT_color_buffer_half_float")?Mo:yi,minFilter:Ss,samples:Rt?4:0})),S.getDrawingBufferSize(dt),Rt?et.setSize(dt.x,dt.y):et.setSize(Lu(dt.x),Lu(dt.y));const It=S.getRenderTarget();S.setRenderTarget(et),S.getClearColor(ht),N=S.getClearAlpha(),N<1&&S.setClearColor(16777215,.5),S.clear();const Ft=S.toneMapping;S.toneMapping=Yi,ko(w,K,Q),nt.updateMultisampleRenderTarget(et),nt.updateRenderTargetMipmap(et);let Bt=!1;for(let qt=0,Gt=H.length;qt<Gt;qt++){const Wt=H[qt],Me=Wt.object,un=Wt.geometry,Pe=Wt.material,ni=Wt.group;if(Pe.side===gi&&Me.layers.test(Q.layers)){const ge=Pe.side;Pe.side=en,Pe.needsUpdate=!0,Dh(Me,K,Q,un,Pe,ni),Pe.side=ge,Pe.needsUpdate=!0,Bt=!0}}Bt===!0&&(nt.updateMultisampleRenderTarget(et),nt.updateRenderTargetMipmap(et)),S.setRenderTarget(It),S.setClearColor(ht,N),S.toneMapping=Ft}function ko(w,H,K){const Q=H.isScene===!0?H.overrideMaterial:null;for(let j=0,Rt=w.length;j<Rt;j++){const It=w[j],Ft=It.object,Bt=It.geometry,qt=Q===null?It.material:Q,Gt=It.group;Ft.layers.test(K.layers)&&Dh(Ft,H,K,Bt,qt,Gt)}}function Dh(w,H,K,Q,j,Rt){w.onBeforeRender(S,H,K,Q,j,Rt),w.modelViewMatrix.multiplyMatrices(K.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),j.onBeforeRender(S,H,K,Q,w,Rt),j.transparent===!0&&j.side===gi&&j.forceSinglePass===!1?(j.side=en,j.needsUpdate=!0,S.renderBufferDirect(K,H,Q,j,w,Rt),j.side=Qi,j.needsUpdate=!0,S.renderBufferDirect(K,H,Q,j,w,Rt),j.side=gi):S.renderBufferDirect(K,H,Q,j,w,Rt),w.onAfterRender(S,H,K,Q,j,Rt)}function Bo(w,H,K){H.isScene!==!0&&(H=Dt);const Q=st.get(w),j=d.state.lights,Rt=d.state.shadowsArray,It=j.state.version,Ft=Z.getParameters(w,j.state,Rt,H,K),Bt=Z.getProgramCacheKey(Ft);let qt=Q.programs;Q.environment=w.isMeshStandardMaterial?H.environment:null,Q.fog=H.fog,Q.envMap=(w.isMeshStandardMaterial?M:ct).get(w.envMap||Q.environment),Q.envMapRotation=Q.environment!==null&&w.envMap===null?H.environmentRotation:w.envMapRotation,qt===void 0&&(w.addEventListener("dispose",X),qt=new Map,Q.programs=qt);let Gt=qt.get(Bt);if(Gt!==void 0){if(Q.currentProgram===Gt&&Q.lightsStateVersion===It)return Uh(w,Ft),Gt}else Ft.uniforms=Z.getUniforms(w),w.onBuild(K,Ft,S),w.onBeforeCompile(Ft,S),Gt=Z.acquireProgram(Ft,Bt),qt.set(Bt,Gt),Q.uniforms=Ft.uniforms;const Wt=Q.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Wt.clippingPlanes=pt.uniform),Uh(w,Ft),Q.needsLights=$_(w),Q.lightsStateVersion=It,Q.needsLights&&(Wt.ambientLightColor.value=j.state.ambient,Wt.lightProbe.value=j.state.probe,Wt.directionalLights.value=j.state.directional,Wt.directionalLightShadows.value=j.state.directionalShadow,Wt.spotLights.value=j.state.spot,Wt.spotLightShadows.value=j.state.spotShadow,Wt.rectAreaLights.value=j.state.rectArea,Wt.ltc_1.value=j.state.rectAreaLTC1,Wt.ltc_2.value=j.state.rectAreaLTC2,Wt.pointLights.value=j.state.point,Wt.pointLightShadows.value=j.state.pointShadow,Wt.hemisphereLights.value=j.state.hemi,Wt.directionalShadowMap.value=j.state.directionalShadowMap,Wt.directionalShadowMatrix.value=j.state.directionalShadowMatrix,Wt.spotShadowMap.value=j.state.spotShadowMap,Wt.spotLightMatrix.value=j.state.spotLightMatrix,Wt.spotLightMap.value=j.state.spotLightMap,Wt.pointShadowMap.value=j.state.pointShadowMap,Wt.pointShadowMatrix.value=j.state.pointShadowMatrix),Q.currentProgram=Gt,Q.uniformsList=null,Gt}function Ih(w){if(w.uniformsList===null){const H=w.currentProgram.getUniforms();w.uniformsList=Ta.seqWithValue(H.seq,w.uniforms)}return w.uniformsList}function Uh(w,H){const K=st.get(w);K.outputColorSpace=H.outputColorSpace,K.batching=H.batching,K.instancing=H.instancing,K.instancingColor=H.instancingColor,K.instancingMorph=H.instancingMorph,K.skinning=H.skinning,K.morphTargets=H.morphTargets,K.morphNormals=H.morphNormals,K.morphColors=H.morphColors,K.morphTargetsCount=H.morphTargetsCount,K.numClippingPlanes=H.numClippingPlanes,K.numIntersection=H.numClipIntersection,K.vertexAlphas=H.vertexAlphas,K.vertexTangents=H.vertexTangents,K.toneMapping=H.toneMapping}function W_(w,H,K,Q,j){H.isScene!==!0&&(H=Dt),nt.resetTextureUnits();const Rt=H.fog,It=Q.isMeshStandardMaterial?H.environment:null,Ft=T===null?S.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:es,Bt=(Q.isMeshStandardMaterial?M:ct).get(Q.envMap||It),qt=Q.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,Gt=!!K.attributes.tangent&&(!!Q.normalMap||Q.anisotropy>0),Wt=!!K.morphAttributes.position,Me=!!K.morphAttributes.normal,un=!!K.morphAttributes.color;let Pe=Yi;Q.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Pe=S.toneMapping);const ni=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,ge=ni!==void 0?ni.length:0,$t=st.get(Q),zl=d.state.lights;if(J===!0&&(k===!0||w!==V)){const gn=w===V&&Q.id===D;pt.setState(Q,w,gn)}let me=!1;Q.version===$t.__version?($t.needsLights&&$t.lightsStateVersion!==zl.state.version||$t.outputColorSpace!==Ft||j.isBatchedMesh&&$t.batching===!1||!j.isBatchedMesh&&$t.batching===!0||j.isInstancedMesh&&$t.instancing===!1||!j.isInstancedMesh&&$t.instancing===!0||j.isSkinnedMesh&&$t.skinning===!1||!j.isSkinnedMesh&&$t.skinning===!0||j.isInstancedMesh&&$t.instancingColor===!0&&j.instanceColor===null||j.isInstancedMesh&&$t.instancingColor===!1&&j.instanceColor!==null||j.isInstancedMesh&&$t.instancingMorph===!0&&j.morphTexture===null||j.isInstancedMesh&&$t.instancingMorph===!1&&j.morphTexture!==null||$t.envMap!==Bt||Q.fog===!0&&$t.fog!==Rt||$t.numClippingPlanes!==void 0&&($t.numClippingPlanes!==pt.numPlanes||$t.numIntersection!==pt.numIntersection)||$t.vertexAlphas!==qt||$t.vertexTangents!==Gt||$t.morphTargets!==Wt||$t.morphNormals!==Me||$t.morphColors!==un||$t.toneMapping!==Pe||$.isWebGL2===!0&&$t.morphTargetsCount!==ge)&&(me=!0):(me=!0,$t.__version=Q.version);let is=$t.currentProgram;me===!0&&(is=Bo(Q,H,j));let Nh=!1,kr=!1,Hl=!1;const ze=is.getUniforms(),ss=$t.uniforms;if(z.useProgram(is.program)&&(Nh=!0,kr=!0,Hl=!0),Q.id!==D&&(D=Q.id,kr=!0),Nh||V!==w){ze.setValue(v,"projectionMatrix",w.projectionMatrix),ze.setValue(v,"viewMatrix",w.matrixWorldInverse);const gn=ze.map.cameraPosition;gn!==void 0&&gn.setValue(v,at.setFromMatrixPosition(w.matrixWorld)),$.logarithmicDepthBuffer&&ze.setValue(v,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(Q.isMeshPhongMaterial||Q.isMeshToonMaterial||Q.isMeshLambertMaterial||Q.isMeshBasicMaterial||Q.isMeshStandardMaterial||Q.isShaderMaterial)&&ze.setValue(v,"isOrthographic",w.isOrthographicCamera===!0),V!==w&&(V=w,kr=!0,Hl=!0)}if(j.isSkinnedMesh){ze.setOptional(v,j,"bindMatrix"),ze.setOptional(v,j,"bindMatrixInverse");const gn=j.skeleton;gn&&($.floatVertexTextures?(gn.boneTexture===null&&gn.computeBoneTexture(),ze.setValue(v,"boneTexture",gn.boneTexture,nt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}j.isBatchedMesh&&(ze.setOptional(v,j,"batchingTexture"),ze.setValue(v,"batchingTexture",j._matricesTexture,nt));const Vl=K.morphAttributes;if((Vl.position!==void 0||Vl.normal!==void 0||Vl.color!==void 0&&$.isWebGL2===!0)&&mt.update(j,K,is),(kr||$t.receiveShadow!==j.receiveShadow)&&($t.receiveShadow=j.receiveShadow,ze.setValue(v,"receiveShadow",j.receiveShadow)),Q.isMeshGouraudMaterial&&Q.envMap!==null&&(ss.envMap.value=Bt,ss.flipEnvMap.value=Bt.isCubeTexture&&Bt.isRenderTargetTexture===!1?-1:1),kr&&(ze.setValue(v,"toneMappingExposure",S.toneMappingExposure),$t.needsLights&&X_(ss,Hl),Rt&&Q.fog===!0&&tt.refreshFogUniforms(ss,Rt),tt.refreshMaterialUniforms(ss,Q,q,G,et),Ta.upload(v,Ih($t),ss,nt)),Q.isShaderMaterial&&Q.uniformsNeedUpdate===!0&&(Ta.upload(v,Ih($t),ss,nt),Q.uniformsNeedUpdate=!1),Q.isSpriteMaterial&&ze.setValue(v,"center",j.center),ze.setValue(v,"modelViewMatrix",j.modelViewMatrix),ze.setValue(v,"normalMatrix",j.normalMatrix),ze.setValue(v,"modelMatrix",j.matrixWorld),Q.isShaderMaterial||Q.isRawShaderMaterial){const gn=Q.uniformsGroups;for(let Gl=0,j_=gn.length;Gl<j_;Gl++)if($.isWebGL2){const Oh=gn[Gl];Pt.update(Oh,is),Pt.bind(Oh,is)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return is}function X_(w,H){w.ambientLightColor.needsUpdate=H,w.lightProbe.needsUpdate=H,w.directionalLights.needsUpdate=H,w.directionalLightShadows.needsUpdate=H,w.pointLights.needsUpdate=H,w.pointLightShadows.needsUpdate=H,w.spotLights.needsUpdate=H,w.spotLightShadows.needsUpdate=H,w.rectAreaLights.needsUpdate=H,w.hemisphereLights.needsUpdate=H}function $_(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return L},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(w,H,K){st.get(w.texture).__webglTexture=H,st.get(w.depthTexture).__webglTexture=K;const Q=st.get(w);Q.__hasExternalTextures=!0,Q.__autoAllocateDepthBuffer=K===void 0,Q.__autoAllocateDepthBuffer||O.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,H){const K=st.get(w);K.__webglFramebuffer=H,K.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(w,H=0,K=0){T=w,L=H,R=K;let Q=!0,j=null,Rt=!1,It=!1;if(w){const Bt=st.get(w);Bt.__useDefaultFramebuffer!==void 0?(z.bindFramebuffer(v.FRAMEBUFFER,null),Q=!1):Bt.__webglFramebuffer===void 0?nt.setupRenderTarget(w):Bt.__hasExternalTextures&&nt.rebindTextures(w,st.get(w.texture).__webglTexture,st.get(w.depthTexture).__webglTexture);const qt=w.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(It=!0);const Gt=st.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(Gt[H])?j=Gt[H][K]:j=Gt[H],Rt=!0):$.isWebGL2&&w.samples>0&&nt.useMultisampledRTT(w)===!1?j=st.get(w).__webglMultisampledFramebuffer:Array.isArray(Gt)?j=Gt[K]:j=Gt,y.copy(w.viewport),A.copy(w.scissor),lt=w.scissorTest}else y.copy(ft).multiplyScalar(q).floor(),A.copy(vt).multiplyScalar(q).floor(),lt=Et;if(z.bindFramebuffer(v.FRAMEBUFFER,j)&&$.drawBuffers&&Q&&z.drawBuffers(w,j),z.viewport(y),z.scissor(A),z.setScissorTest(lt),Rt){const Bt=st.get(w.texture);v.framebufferTexture2D(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,v.TEXTURE_CUBE_MAP_POSITIVE_X+H,Bt.__webglTexture,K)}else if(It){const Bt=st.get(w.texture),qt=H||0;v.framebufferTextureLayer(v.FRAMEBUFFER,v.COLOR_ATTACHMENT0,Bt.__webglTexture,K||0,qt)}D=-1},this.readRenderTargetPixels=function(w,H,K,Q,j,Rt,It){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ft=st.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&It!==void 0&&(Ft=Ft[It]),Ft){z.bindFramebuffer(v.FRAMEBUFFER,Ft);try{const Bt=w.texture,qt=Bt.format,Gt=Bt.type;if(qt!==yn&&Ct.convert(qt)!==v.getParameter(v.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}const Wt=Gt===Mo&&(O.has("EXT_color_buffer_half_float")||$.isWebGL2&&O.has("EXT_color_buffer_float"));if(Gt!==yi&&Ct.convert(Gt)!==v.getParameter(v.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Gt===_i&&($.isWebGL2||O.has("OES_texture_float")||O.has("WEBGL_color_buffer_float")))&&!Wt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=w.width-Q&&K>=0&&K<=w.height-j&&v.readPixels(H,K,Q,j,Ct.convert(qt),Ct.convert(Gt),Rt)}finally{const Bt=T!==null?st.get(T).__webglFramebuffer:null;z.bindFramebuffer(v.FRAMEBUFFER,Bt)}}},this.copyFramebufferToTexture=function(w,H,K=0){const Q=Math.pow(2,-K),j=Math.floor(H.image.width*Q),Rt=Math.floor(H.image.height*Q);nt.setTexture2D(H,0),v.copyTexSubImage2D(v.TEXTURE_2D,K,0,0,w.x,w.y,j,Rt),z.unbindTexture()},this.copyTextureToTexture=function(w,H,K,Q=0){const j=H.image.width,Rt=H.image.height,It=Ct.convert(K.format),Ft=Ct.convert(K.type);nt.setTexture2D(K,0),v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,K.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,K.unpackAlignment),H.isDataTexture?v.texSubImage2D(v.TEXTURE_2D,Q,w.x,w.y,j,Rt,It,Ft,H.image.data):H.isCompressedTexture?v.compressedTexSubImage2D(v.TEXTURE_2D,Q,w.x,w.y,H.mipmaps[0].width,H.mipmaps[0].height,It,H.mipmaps[0].data):v.texSubImage2D(v.TEXTURE_2D,Q,w.x,w.y,It,Ft,H.image),Q===0&&K.generateMipmaps&&v.generateMipmap(v.TEXTURE_2D),z.unbindTexture()},this.copyTextureToTexture3D=function(w,H,K,Q,j=0){if(S.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}const Rt=Math.round(w.max.x-w.min.x),It=Math.round(w.max.y-w.min.y),Ft=w.max.z-w.min.z+1,Bt=Ct.convert(Q.format),qt=Ct.convert(Q.type);let Gt;if(Q.isData3DTexture)nt.setTexture3D(Q,0),Gt=v.TEXTURE_3D;else if(Q.isDataArrayTexture||Q.isCompressedArrayTexture)nt.setTexture2DArray(Q,0),Gt=v.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}v.pixelStorei(v.UNPACK_FLIP_Y_WEBGL,Q.flipY),v.pixelStorei(v.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Q.premultiplyAlpha),v.pixelStorei(v.UNPACK_ALIGNMENT,Q.unpackAlignment);const Wt=v.getParameter(v.UNPACK_ROW_LENGTH),Me=v.getParameter(v.UNPACK_IMAGE_HEIGHT),un=v.getParameter(v.UNPACK_SKIP_PIXELS),Pe=v.getParameter(v.UNPACK_SKIP_ROWS),ni=v.getParameter(v.UNPACK_SKIP_IMAGES),ge=K.isCompressedTexture?K.mipmaps[j]:K.image;v.pixelStorei(v.UNPACK_ROW_LENGTH,ge.width),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,ge.height),v.pixelStorei(v.UNPACK_SKIP_PIXELS,w.min.x),v.pixelStorei(v.UNPACK_SKIP_ROWS,w.min.y),v.pixelStorei(v.UNPACK_SKIP_IMAGES,w.min.z),K.isDataTexture||K.isData3DTexture?v.texSubImage3D(Gt,j,H.x,H.y,H.z,Rt,It,Ft,Bt,qt,ge.data):Q.isCompressedArrayTexture?v.compressedTexSubImage3D(Gt,j,H.x,H.y,H.z,Rt,It,Ft,Bt,ge.data):v.texSubImage3D(Gt,j,H.x,H.y,H.z,Rt,It,Ft,Bt,qt,ge),v.pixelStorei(v.UNPACK_ROW_LENGTH,Wt),v.pixelStorei(v.UNPACK_IMAGE_HEIGHT,Me),v.pixelStorei(v.UNPACK_SKIP_PIXELS,un),v.pixelStorei(v.UNPACK_SKIP_ROWS,Pe),v.pixelStorei(v.UNPACK_SKIP_IMAGES,ni),j===0&&Q.generateMipmaps&&v.generateMipmap(Gt),z.unbindTexture()},this.initTexture=function(w){w.isCubeTexture?nt.setTextureCube(w,0):w.isData3DTexture?nt.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?nt.setTexture2DArray(w,0):nt.setTexture2D(w,0),z.unbindTexture()},this.resetState=function(){L=0,R=0,T=null,z.reset(),bt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return vi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=t===Ah?"display-p3":"srgb",e.unpackColorSpace=re.workingColorSpace===Nl?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}}class tR extends H_{}tR.prototype.isWebGL1Renderer=!0;class eR extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ti,this.environmentRotation=new Ti,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class nR extends nn{constructor(t=null,e=1,i=1,s,r,o,a,l,c=Oe,u=Oe,h,f){super(null,o,a,l,c,u,s,r,h,f),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ph extends Oo{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ee(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const dp=new F,pp=new F,mp=new ye,jc=new Fl,ma=new Ol;class iR extends cn{constructor(t=new ei,e=new Ph){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let s=1,r=e.count;s<r;s++)dp.fromBufferAttribute(e,s-1),pp.fromBufferAttribute(e,s),i[s]=i[s-1],i[s]+=dp.distanceTo(pp);t.setAttribute("lineDistance",new En(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,s=this.matrixWorld,r=t.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ma.copy(i.boundingSphere),ma.applyMatrix4(s),ma.radius+=r,t.ray.intersectsSphere(ma)===!1)return;mp.copy(s).invert(),jc.copy(t.ray).applyMatrix4(mp);const a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new F,u=new F,h=new F,f=new F,p=this.isLineSegments?2:1,_=i.index,d=i.attributes.position;if(_!==null){const m=Math.max(0,o.start),E=Math.min(_.count,o.start+o.count);for(let S=m,b=E-1;S<b;S+=p){const L=_.getX(S),R=_.getX(S+1);if(c.fromBufferAttribute(d,L),u.fromBufferAttribute(d,R),jc.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);const D=t.ray.origin.distanceTo(f);D<t.near||D>t.far||e.push({distance:D,point:h.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}else{const m=Math.max(0,o.start),E=Math.min(d.count,o.start+o.count);for(let S=m,b=E-1;S<b;S+=p){if(c.fromBufferAttribute(d,S),u.fromBufferAttribute(d,S+1),jc.distanceSqToSegment(c,u,f,h)>l)continue;f.applyMatrix4(this.matrixWorld);const R=t.ray.origin.distanceTo(f);R<t.near||R>t.far||e.push({distance:R,point:h.clone().applyMatrix4(this.matrixWorld),index:S,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){const a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}const gp=new F,_p=new F;class V_ extends iR{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let s=0,r=e.count;s<r;s+=2)gp.fromBufferAttribute(e,s),_p.fromBufferAttribute(e,s+1),i[s]=s===0?0:i[s-1],i[s+1]=i[s]+gp.distanceTo(_p);t.setAttribute("lineDistance",new En(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}const ga=new F,_a=new F,Yc=new F,va=new Rn;class sR extends ei{constructor(t=null,e=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:t,thresholdAngle:e},t!==null){const s=Math.pow(10,4),r=Math.cos(oo*e),o=t.getIndex(),a=t.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f={},p=[];for(let _=0;_<l;_+=3){o?(c[0]=o.getX(_),c[1]=o.getX(_+1),c[2]=o.getX(_+2)):(c[0]=_,c[1]=_+1,c[2]=_+2);const{a:g,b:d,c:m}=va;if(g.fromBufferAttribute(a,c[0]),d.fromBufferAttribute(a,c[1]),m.fromBufferAttribute(a,c[2]),va.getNormal(Yc),h[0]=`${Math.round(g.x*s)},${Math.round(g.y*s)},${Math.round(g.z*s)}`,h[1]=`${Math.round(d.x*s)},${Math.round(d.y*s)},${Math.round(d.z*s)}`,h[2]=`${Math.round(m.x*s)},${Math.round(m.y*s)},${Math.round(m.z*s)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let E=0;E<3;E++){const S=(E+1)%3,b=h[E],L=h[S],R=va[u[E]],T=va[u[S]],D=`${b}_${L}`,V=`${L}_${b}`;V in f&&f[V]?(Yc.dot(f[V].normal)<=r&&(p.push(R.x,R.y,R.z),p.push(T.x,T.y,T.z)),f[V]=null):D in f||(f[D]={index0:c[E],index1:c[S],normal:Yc.clone()})}}for(const _ in f)if(f[_]){const{index0:g,index1:d}=f[_];ga.fromBufferAttribute(a,g),_a.fromBufferAttribute(a,d),p.push(ga.x,ga.y,ga.z),p.push(_a.x,_a.y,_a.z)}this.setAttribute("position",new En(p,3))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}}const vp=new ye;class rR{constructor(t,e,i=0,s=1/0){this.ray=new Fl(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Ch,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return vp.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(vp),this}intersectObject(t,e=!0,i=[]){return Du(t,this,i,e),i.sort(xp),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Du(t[s],this,i,e);return i.sort(xp),i}}function xp(n,t){return n.distance-t.distance}function Du(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){const s=n.children;for(let r=0,o=s.length;r<o;r++)Du(s[r],t,e,!0)}}class Sp{constructor(t=1,e=0,i=0){return this.radius=t,this.phi=e,this.theta=i,this}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Math.max(1e-6,Math.min(Math.PI-1e-6,this.phi)),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Qe(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}class oR extends V_{constructor(t=1){const e=[0,0,0,t,0,0,0,0,0,0,t,0,0,0,0,0,0,t],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],s=new ei;s.setAttribute("position",new En(e,3)),s.setAttribute("color",new En(i,3));const r=new Ph({vertexColors:!0,toneMapped:!1});super(s,r),this.type="AxesHelper"}setColors(t,e,i){const s=new ee,r=this.geometry.attributes.color.array;return s.set(t),s.toArray(r,0),s.toArray(r,3),s.set(e),s.toArray(r,6),s.toArray(r,9),s.set(i),s.toArray(r,12),s.toArray(r,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wh}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wh);const yp={type:"change"},qc={type:"start"},Mp={type:"end"},xa=new Fl,Ep=new zi,aR=Math.cos(70*Hb.DEG2RAD);class lR extends Fs{constructor(t,e){super(),this.object=t,this.domElement=e,this.domElement.style.touchAction="none",this.enabled=!0,this.target=new F,this.cursor=new F,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:Hs.ROTATE,MIDDLE:Hs.DOLLY,RIGHT:Hs.PAN},this.touches={ONE:Vs.ROTATE,TWO:Vs.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this.getPolarAngle=function(){return a.phi},this.getAzimuthalAngle=function(){return a.theta},this.getDistance=function(){return this.object.position.distanceTo(this.target)},this.listenToKeyEvents=function(C){C.addEventListener("keydown",yt),this._domElementKeyEvents=C},this.stopListenToKeyEvents=function(){this._domElementKeyEvents.removeEventListener("keydown",yt),this._domElementKeyEvents=null},this.saveState=function(){i.target0.copy(i.target),i.position0.copy(i.object.position),i.zoom0=i.object.zoom},this.reset=function(){i.target.copy(i.target0),i.object.position.copy(i.position0),i.object.zoom=i.zoom0,i.object.updateProjectionMatrix(),i.dispatchEvent(yp),i.update(),r=s.NONE},this.update=function(){const C=new F,ut=new Ds().setFromUnitVectors(t.up,new F(0,1,0)),Lt=ut.clone().invert(),I=new F,xt=new Ds,X=new F,gt=2*Math.PI;return function(Kt=null){const ie=i.object.position;C.copy(ie).sub(i.target),C.applyQuaternion(ut),a.setFromVector3(C),i.autoRotate&&r===s.NONE&&lt(y(Kt)),i.enableDamping?(a.theta+=l.theta*i.dampingFactor,a.phi+=l.phi*i.dampingFactor):(a.theta+=l.theta,a.phi+=l.phi);let ae=i.minAzimuthAngle,ve=i.maxAzimuthAngle;isFinite(ae)&&isFinite(ve)&&(ae<-Math.PI?ae+=gt:ae>Math.PI&&(ae-=gt),ve<-Math.PI?ve+=gt:ve>Math.PI&&(ve-=gt),ae<=ve?a.theta=Math.max(ae,Math.min(ve,a.theta)):a.theta=a.theta>(ae+ve)/2?Math.max(ae,a.theta):Math.min(ve,a.theta)),a.phi=Math.max(i.minPolarAngle,Math.min(i.maxPolarAngle,a.phi)),a.makeSafe(),i.enableDamping===!0?i.target.addScaledVector(u,i.dampingFactor):i.target.add(u),i.target.sub(i.cursor),i.target.clampLength(i.minTargetRadius,i.maxTargetRadius),i.target.add(i.cursor);let Jt=!1;if(i.zoomToCursor&&R||i.object.isOrthographicCamera)a.radius=ft(a.radius);else{const de=a.radius;a.radius=ft(a.radius*c),Jt=de!=a.radius}if(C.setFromSpherical(a),C.applyQuaternion(Lt),ie.copy(i.target).add(C),i.object.lookAt(i.target),i.enableDamping===!0?(l.theta*=1-i.dampingFactor,l.phi*=1-i.dampingFactor,u.multiplyScalar(1-i.dampingFactor)):(l.set(0,0,0),u.set(0,0,0)),i.zoomToCursor&&R){let de=null;if(i.object.isPerspectiveCamera){const Be=C.length();de=ft(Be*c);const ns=Be-de;i.object.position.addScaledVector(b,ns),i.object.updateMatrixWorld(),Jt=!!ns}else if(i.object.isOrthographicCamera){const Be=new F(L.x,L.y,0);Be.unproject(i.object);const ns=i.object.zoom;i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),i.object.updateProjectionMatrix(),Jt=ns!==i.object.zoom;const Fo=new F(L.x,L.y,0);Fo.unproject(i.object),i.object.position.sub(Fo).add(Be),i.object.updateMatrixWorld(),de=C.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),i.zoomToCursor=!1;de!==null&&(this.screenSpacePanning?i.target.set(0,0,-1).transformDirection(i.object.matrix).multiplyScalar(de).add(i.object.position):(xa.origin.copy(i.object.position),xa.direction.set(0,0,-1).transformDirection(i.object.matrix),Math.abs(i.object.up.dot(xa.direction))<aR?t.lookAt(i.target):(Ep.setFromNormalAndCoplanarPoint(i.object.up,i.target),xa.intersectPlane(Ep,i.target))))}else if(i.object.isOrthographicCamera){const de=i.object.zoom;i.object.zoom=Math.max(i.minZoom,Math.min(i.maxZoom,i.object.zoom/c)),de!==i.object.zoom&&(i.object.updateProjectionMatrix(),Jt=!0)}return c=1,R=!1,Jt||I.distanceToSquared(i.object.position)>o||8*(1-xt.dot(i.object.quaternion))>o||X.distanceToSquared(i.target)>o?(i.dispatchEvent(yp),I.copy(i.object.position),xt.copy(i.object.quaternion),X.copy(i.target),!0):!1}}(),this.dispose=function(){i.domElement.removeEventListener("contextmenu",Ut),i.domElement.removeEventListener("pointerdown",nt),i.domElement.removeEventListener("pointercancel",M),i.domElement.removeEventListener("wheel",B),i.domElement.removeEventListener("pointermove",ct),i.domElement.removeEventListener("pointerup",M),i.domElement.getRootNode().removeEventListener("keydown",tt,{capture:!0}),i._domElementKeyEvents!==null&&(i._domElementKeyEvents.removeEventListener("keydown",yt),i._domElementKeyEvents=null)};const i=this,s={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6};let r=s.NONE;const o=1e-6,a=new Sp,l=new Sp;let c=1;const u=new F,h=new Ht,f=new Ht,p=new Ht,_=new Ht,g=new Ht,d=new Ht,m=new Ht,E=new Ht,S=new Ht,b=new F,L=new Ht;let R=!1;const T=[],D={};let V=!1;function y(C){return C!==null?2*Math.PI/60*i.autoRotateSpeed*C:2*Math.PI/60/60*i.autoRotateSpeed}function A(C){const ut=Math.abs(C*.01);return Math.pow(.95,i.zoomSpeed*ut)}function lt(C){l.theta-=C}function ht(C){l.phi-=C}const N=function(){const C=new F;return function(Lt,I){C.setFromMatrixColumn(I,0),C.multiplyScalar(-Lt),u.add(C)}}(),it=function(){const C=new F;return function(Lt,I){i.screenSpacePanning===!0?C.setFromMatrixColumn(I,1):(C.setFromMatrixColumn(I,0),C.crossVectors(i.object.up,C)),C.multiplyScalar(Lt),u.add(C)}}(),G=function(){const C=new F;return function(Lt,I){const xt=i.domElement;if(i.object.isPerspectiveCamera){const X=i.object.position;C.copy(X).sub(i.target);let gt=C.length();gt*=Math.tan(i.object.fov/2*Math.PI/180),N(2*Lt*gt/xt.clientHeight,i.object.matrix),it(2*I*gt/xt.clientHeight,i.object.matrix)}else i.object.isOrthographicCamera?(N(Lt*(i.object.right-i.object.left)/i.object.zoom/xt.clientWidth,i.object.matrix),it(I*(i.object.top-i.object.bottom)/i.object.zoom/xt.clientHeight,i.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),i.enablePan=!1)}}();function q(C){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c/=C:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function W(C){i.object.isPerspectiveCamera||i.object.isOrthographicCamera?c*=C:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),i.enableZoom=!1)}function rt(C,ut){if(!i.zoomToCursor)return;R=!0;const Lt=i.domElement.getBoundingClientRect(),I=C-Lt.left,xt=ut-Lt.top,X=Lt.width,gt=Lt.height;L.x=I/X*2-1,L.y=-(xt/gt)*2+1,b.set(L.x,L.y,1).unproject(i.object).sub(i.object.position).normalize()}function ft(C){return Math.max(i.minDistance,Math.min(i.maxDistance,C))}function vt(C){h.set(C.clientX,C.clientY)}function Et(C){rt(C.clientX,C.clientX),m.set(C.clientX,C.clientY)}function Ot(C){_.set(C.clientX,C.clientY)}function J(C){f.set(C.clientX,C.clientY),p.subVectors(f,h).multiplyScalar(i.rotateSpeed);const ut=i.domElement;lt(2*Math.PI*p.x/ut.clientHeight),ht(2*Math.PI*p.y/ut.clientHeight),h.copy(f),i.update()}function k(C){E.set(C.clientX,C.clientY),S.subVectors(E,m),S.y>0?q(A(S.y)):S.y<0&&W(A(S.y)),m.copy(E),i.update()}function et(C){g.set(C.clientX,C.clientY),d.subVectors(g,_).multiplyScalar(i.panSpeed),G(d.x,d.y),_.copy(g),i.update()}function St(C){rt(C.clientX,C.clientY),C.deltaY<0?W(A(C.deltaY)):C.deltaY>0&&q(A(C.deltaY)),i.update()}function dt(C){let ut=!1;switch(C.code){case i.keys.UP:C.ctrlKey||C.metaKey||C.shiftKey?ht(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):G(0,i.keyPanSpeed),ut=!0;break;case i.keys.BOTTOM:C.ctrlKey||C.metaKey||C.shiftKey?ht(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):G(0,-i.keyPanSpeed),ut=!0;break;case i.keys.LEFT:C.ctrlKey||C.metaKey||C.shiftKey?lt(2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):G(i.keyPanSpeed,0),ut=!0;break;case i.keys.RIGHT:C.ctrlKey||C.metaKey||C.shiftKey?lt(-2*Math.PI*i.rotateSpeed/i.domElement.clientHeight):G(-i.keyPanSpeed,0),ut=!0;break}ut&&(C.preventDefault(),i.update())}function at(C){if(T.length===1)h.set(C.pageX,C.pageY);else{const ut=bt(C),Lt=.5*(C.pageX+ut.x),I=.5*(C.pageY+ut.y);h.set(Lt,I)}}function Dt(C){if(T.length===1)_.set(C.pageX,C.pageY);else{const ut=bt(C),Lt=.5*(C.pageX+ut.x),I=.5*(C.pageY+ut.y);_.set(Lt,I)}}function wt(C){const ut=bt(C),Lt=C.pageX-ut.x,I=C.pageY-ut.y,xt=Math.sqrt(Lt*Lt+I*I);m.set(0,xt)}function v(C){i.enableZoom&&wt(C),i.enablePan&&Dt(C)}function P(C){i.enableZoom&&wt(C),i.enableRotate&&at(C)}function O(C){if(T.length==1)f.set(C.pageX,C.pageY);else{const Lt=bt(C),I=.5*(C.pageX+Lt.x),xt=.5*(C.pageY+Lt.y);f.set(I,xt)}p.subVectors(f,h).multiplyScalar(i.rotateSpeed);const ut=i.domElement;lt(2*Math.PI*p.x/ut.clientHeight),ht(2*Math.PI*p.y/ut.clientHeight),h.copy(f)}function $(C){if(T.length===1)g.set(C.pageX,C.pageY);else{const ut=bt(C),Lt=.5*(C.pageX+ut.x),I=.5*(C.pageY+ut.y);g.set(Lt,I)}d.subVectors(g,_).multiplyScalar(i.panSpeed),G(d.x,d.y),_.copy(g)}function z(C){const ut=bt(C),Lt=C.pageX-ut.x,I=C.pageY-ut.y,xt=Math.sqrt(Lt*Lt+I*I);E.set(0,xt),S.set(0,Math.pow(E.y/m.y,i.zoomSpeed)),q(S.y),m.copy(E);const X=(C.pageX+ut.x)*.5,gt=(C.pageY+ut.y)*.5;rt(X,gt)}function Y(C){i.enableZoom&&z(C),i.enablePan&&$(C)}function st(C){i.enableZoom&&z(C),i.enableRotate&&O(C)}function nt(C){i.enabled!==!1&&(T.length===0&&(i.domElement.setPointerCapture(C.pointerId),i.domElement.addEventListener("pointermove",ct),i.domElement.addEventListener("pointerup",M)),!Vt(C)&&(mt(C),C.pointerType==="touch"?pt(C):x(C)))}function ct(C){i.enabled!==!1&&(C.pointerType==="touch"?_t(C):U(C))}function M(C){switch(se(C),T.length){case 0:i.domElement.releasePointerCapture(C.pointerId),i.domElement.removeEventListener("pointermove",ct),i.domElement.removeEventListener("pointerup",M),i.dispatchEvent(Mp),r=s.NONE;break;case 1:const ut=T[0],Lt=D[ut];pt({pointerId:ut,pageX:Lt.x,pageY:Lt.y});break}}function x(C){let ut;switch(C.button){case 0:ut=i.mouseButtons.LEFT;break;case 1:ut=i.mouseButtons.MIDDLE;break;case 2:ut=i.mouseButtons.RIGHT;break;default:ut=-1}switch(ut){case Hs.DOLLY:if(i.enableZoom===!1)return;Et(C),r=s.DOLLY;break;case Hs.ROTATE:if(C.ctrlKey||C.metaKey||C.shiftKey){if(i.enablePan===!1)return;Ot(C),r=s.PAN}else{if(i.enableRotate===!1)return;vt(C),r=s.ROTATE}break;case Hs.PAN:if(C.ctrlKey||C.metaKey||C.shiftKey){if(i.enableRotate===!1)return;vt(C),r=s.ROTATE}else{if(i.enablePan===!1)return;Ot(C),r=s.PAN}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(qc)}function U(C){switch(r){case s.ROTATE:if(i.enableRotate===!1)return;J(C);break;case s.DOLLY:if(i.enableZoom===!1)return;k(C);break;case s.PAN:if(i.enablePan===!1)return;et(C);break}}function B(C){i.enabled===!1||i.enableZoom===!1||r!==s.NONE||(C.preventDefault(),i.dispatchEvent(qc),St(Z(C)),i.dispatchEvent(Mp))}function Z(C){const ut=C.deltaMode,Lt={clientX:C.clientX,clientY:C.clientY,deltaY:C.deltaY};switch(ut){case 1:Lt.deltaY*=16;break;case 2:Lt.deltaY*=100;break}return C.ctrlKey&&!V&&(Lt.deltaY*=10),Lt}function tt(C){C.key==="Control"&&(V=!0,i.domElement.getRootNode().addEventListener("keyup",At,{passive:!0,capture:!0}))}function At(C){C.key==="Control"&&(V=!1,i.domElement.getRootNode().removeEventListener("keyup",At,{passive:!0,capture:!0}))}function yt(C){i.enabled===!1||i.enablePan===!1||dt(C)}function pt(C){switch(Ct(C),T.length){case 1:switch(i.touches.ONE){case Vs.ROTATE:if(i.enableRotate===!1)return;at(C),r=s.TOUCH_ROTATE;break;case Vs.PAN:if(i.enablePan===!1)return;Dt(C),r=s.TOUCH_PAN;break;default:r=s.NONE}break;case 2:switch(i.touches.TWO){case Vs.DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;v(C),r=s.TOUCH_DOLLY_PAN;break;case Vs.DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;P(C),r=s.TOUCH_DOLLY_ROTATE;break;default:r=s.NONE}break;default:r=s.NONE}r!==s.NONE&&i.dispatchEvent(qc)}function _t(C){switch(Ct(C),r){case s.TOUCH_ROTATE:if(i.enableRotate===!1)return;O(C),i.update();break;case s.TOUCH_PAN:if(i.enablePan===!1)return;$(C),i.update();break;case s.TOUCH_DOLLY_PAN:if(i.enableZoom===!1&&i.enablePan===!1)return;Y(C),i.update();break;case s.TOUCH_DOLLY_ROTATE:if(i.enableZoom===!1&&i.enableRotate===!1)return;st(C),i.update();break;default:r=s.NONE}}function Ut(C){i.enabled!==!1&&C.preventDefault()}function mt(C){T.push(C.pointerId)}function se(C){delete D[C.pointerId];for(let ut=0;ut<T.length;ut++)if(T[ut]==C.pointerId){T.splice(ut,1);return}}function Vt(C){for(let ut=0;ut<T.length;ut++)if(T[ut]==C.pointerId)return!0;return!1}function Ct(C){let ut=D[C.pointerId];ut===void 0&&(ut=new Ht,D[C.pointerId]=ut),ut.set(C.pageX,C.pageY)}function bt(C){const ut=C.pointerId===T[0]?T[1]:T[0];return D[ut]}i.domElement.addEventListener("contextmenu",Ut),i.domElement.addEventListener("pointerdown",nt),i.domElement.addEventListener("pointercancel",M),i.domElement.addEventListener("wheel",B,{passive:!1}),i.domElement.getRootNode().addEventListener("keydown",tt,{passive:!0,capture:!0}),this.update()}}const cR=64,Kc=512,Zc=1024,uR=1,bp=8,hR=0;class fR{constructor(t){this.renderer=t,this.gl=t.getContext(),this.brickSize=cR,this.bricks=new Map,this.ramCache=new Map,this.visibleBricks=new Set,this.preloadQueue=[],this.volumeDimensions={x:0,y:0,z:0},this.gridSize={x:0,y:0,z:0},this.maxTextureSize=this._getMax3DTextureSize(),this.lruCache=[],this.ramLruCache=[],this.hierarchyMin=null,this.hierarchyMax=null,this.emptyBricks=new Set,this.loadingBricks=new Set,this.isLoading=!1,this.sourceData=null,this.lodLevel=hR,this.onLoadProgress=null}_getMax3DTextureSize(){return this.gl.getParameter(this.gl.MAX_3D_TEXTURE_SIZE)||2048}_getSafeBrickSize(){const t=this.maxTextureSize,e=Math.min(this.brickSize,t),i=e*e*e*4,s=256*1024*1024;return i>s?Math.floor(Math.cbrt(s/4)):e}computeGrid(t){this.volumeDimensions={...t};const e=this._getSafeBrickSize();this.brickSize=e,this.gridSize={x:Math.ceil(t.x/e),y:Math.ceil(t.y/e),z:Math.ceil(t.z/e)};const i=this.gridSize.x*this.gridSize.y*this.gridSize.z;return{gridSize:this.gridSize,totalBricks:i,brickSize:e}}setSourceData(t,e){this.sourceData=t,this.volumeDimensions={...e},this.computeGrid(e),this.computeMinMaxHierarchy(t,e)}createBrickKey(t,e,i,s=0){return`${t}_${e}_${i}_L${s}`}parseBrickKey(t){const e=t.split("_");return{bx:parseInt(e[0]),by:parseInt(e[1]),bz:parseInt(e[2]),lod:parseInt(e[3].substring(1))}}computeMinMaxHierarchy(t,e){const i=this.brickSize;this.hierarchyMin=new Float32Array(this.gridSize.x*this.gridSize.y*this.gridSize.z),this.hierarchyMax=new Float32Array(this.gridSize.x*this.gridSize.y*this.gridSize.z),this.emptyBricks.clear();for(let s=0;s<this.gridSize.z;s++)for(let r=0;r<this.gridSize.y;r++)for(let o=0;o<this.gridSize.x;o++){const a=this.createBrickKey(o,r,s),l=s*this.gridSize.y*this.gridSize.x+r*this.gridSize.x+o;let c=1/0,u=-1/0;const h=o*i,f=r*i,p=s*i,_=Math.min(h+i,e.x),g=Math.min(f+i,e.y),d=Math.min(p+i,e.z);for(let m=p;m<d;m++)for(let E=f;E<g;E++)for(let S=h;S<_;S++){const b=m*e.y*e.x+E*e.x+S,L=t[b];L<c&&(c=L),L>u&&(u=L)}this.hierarchyMin[l]=c,this.hierarchyMax[l]=u,u<=.001&&this.emptyBricks.add(a)}}extractBrickDataUint8(t,e,i,s,r,o=0){const a=Math.pow(2,o),l=Math.max(1,this.brickSize/a),c=new Uint8Array(l*l*l),u=i*this.brickSize,h=s*this.brickSize,f=r*this.brickSize,p=Math.min(u+this.brickSize,e.x),_=Math.min(h+this.brickSize,e.y),g=Math.min(f+this.brickSize,e.z);for(let d=f;d<g;d+=a)for(let m=h;m<_;m+=a)for(let E=u;E<p;E+=a){let S=0,b=0;for(let y=0;y<a&&d+y<g;y++)for(let A=0;A<a&&m+A<_;A++)for(let lt=0;lt<a&&E+lt<p;lt++){const ht=(d+y)*e.y*e.x+(m+A)*e.x+(E+lt);S+=t[ht],b++}const L=S/b,R=Math.floor((E-u)/a),T=Math.floor((m-h)/a),V=Math.floor((d-f)/a)*l*l+T*l+R;c[V]=Math.round(Math.min(255,Math.max(0,L*255)))}return{data:c,size:l}}createBrickTexture(t,e){const i=new T_(t,e,e,e);return i.format=g_,i.type=yi,i.minFilter=Xe,i.magFilter=Xe,i.wrapS=an,i.wrapT=an,i.wrapR=an,i.needsUpdate=!0,i}async loadBrickToRam(t,e,i,s,r=0){if(this.ramCache.has(t)||this.loadingBricks.has(t))return this.ramCache.get(t);if(!this.sourceData)return null;this.loadingBricks.add(t),await this._yieldToMainThread();const{data:o,size:a}=this.extractBrickDataUint8(this.sourceData,this.volumeDimensions,e,i,s,r),l={data:o,size:a,lod:r,lastUsed:performance.now()};return this.ramCache.set(t,l),this._touchRamLRU(t),this.ramCache.size>Zc&&this._evictRamLRU(),this.loadingBricks.delete(t),this.onLoadProgress&&this.onLoadProgress({loaded:this.ramCache.size,total:this.gridSize.x*this.gridSize.y*this.gridSize.z,current:t}),l}async loadBrickToGpu(t){if(this.bricks.has(t))return this._touchLRU(t),this.bricks.get(t);const e=this.ramCache.get(t);if(!e){const r=this.parseBrickKey(t);return await this.loadBrickToRam(t,r.bx,r.by,r.bz,r.lod),this.loadBrickToGpu(t)}this.bricks.size>=Kc&&this._evictLRU();const s={texture:this.createBrickTexture(e.data,e.size),size:e.size,lod:e.lod,lastUsed:performance.now()};return this.bricks.set(t,s),this._touchLRU(t),s}async loadBricks(t,e="visible"){const i=e==="visible"?this._sortByDistanceToCenter(t):t;for(let s=0;s<i.length;s+=bp){const r=i.slice(s,s+bp);await Promise.all(r.map(o=>this._ensureBrickLoaded(o))),await this._yieldToMainThread()}}async _ensureBrickLoaded(t){if(!this.bricks.has(t)){const e=this.parseBrickKey(t);await this.loadBrickToRam(t,e.bx,e.by,e.bz,e.lod),await this.loadBrickToGpu(t)}return this.bricks.get(t)}getNeighborBricks(t,e,i,s=uR){const r=[];for(let o=-s;o<=s;o++)for(let a=-s;a<=s;a++)for(let l=-s;l<=s;l++){if(l===0&&a===0&&o===0)continue;const c=t+l,u=e+a,h=i+o;c>=0&&c<this.gridSize.x&&u>=0&&u<this.gridSize.y&&h>=0&&h<this.gridSize.z&&r.push({bx:c,by:u,bz:h,key:this.createBrickKey(c,u,h)})}return r}_sortByDistanceToCenter(t){const e=this.gridSize.x/2,i=this.gridSize.y/2,s=this.gridSize.z/2;return[...t].sort((r,o)=>{const a=this.parseBrickKey(r),l=this.parseBrickKey(o),c=Math.sqrt((a.bx-e)**2+(a.by-i)**2+(a.bz-s)**2),u=Math.sqrt((l.bx-e)**2+(l.by-i)**2+(l.bz-s)**2);return c-u})}computeVisibleBricks(t){this.visibleBricks.clear();const e=new Rh,i=new ye;i.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),e.setFromProjectionMatrix(i);const s=this.brickSize,r=this.gridSize,o=this.volumeDimensions,a=[];for(let l=0;l<r.z;l++)for(let c=0;c<r.y;c++)for(let u=0;u<r.x;u++){const h=this.createBrickKey(u,c,l);if(this.emptyBricks.has(h))continue;const f=l*r.y*r.x+c*r.x+u;if(this.hierarchyMax&&this.hierarchyMax[f]<=.001)continue;const p=this._getBrickBounds(u,c,l,o,s);if(e.intersectsBox(p)){this.visibleBricks.add(h);const _=this.getNeighborBricks(u,c,l);for(const g of _)!this.visibleBricks.has(g.key)&&!this.emptyBricks.has(g.key)&&a.push(g.key)}}return this._schedulePreload([...new Set(a)]),this.visibleBricks}_getBrickBounds(t,e,i,s,r){const o=new F(t*r/s.x-.5,e*r/s.y-.5,i*r/s.z-.5),a=new F(Math.min((t+1)*r,s.x)/s.x-.5,Math.min((e+1)*r,s.y)/s.y-.5,Math.min((i+1)*r,s.z)/s.z-.5);return new Or(o,a)}async _schedulePreload(t){const e=t.filter(i=>!this.bricks.has(i)&&!this.loadingBricks.has(i));if(e.length!==0){e.sort((i,s)=>{this.parseBrickKey(i),this.parseBrickKey(s);const r=this.visibleBricks.has(i)?0:1,o=this.visibleBricks.has(s)?0:1;return r-o});for(const i of e.slice(0,16)){const s=this.parseBrickKey(i);this.loadBrickToRam(i,s.bx,s.by,s.bz,s.lod)}}}unloadBrick(t){const e=this.bricks.get(t);if(e){e.texture.dispose(),this.bricks.delete(t);const i=this.lruCache.indexOf(t);i>=0&&this.lruCache.splice(i,1)}}_touchLRU(t){const e=this.lruCache.indexOf(t);e>=0&&this.lruCache.splice(e,1),this.lruCache.push(t)}_touchRamLRU(t){const e=this.ramLruCache.indexOf(t);e>=0&&this.ramLruCache.splice(e,1),this.ramLruCache.push(t)}_evictLRU(){for(;this.bricks.size>=Kc&&this.lruCache.length>0;){const t=this.lruCache.shift();if(!this.visibleBricks.has(t)){this.unloadBrick(t);break}}}_evictRamLRU(){for(;this.ramCache.size>=Zc&&this.ramLruCache.length>0;){const t=this.ramLruCache.shift();if(!(this.bricks.has(t)||this.loadingBricks.has(t))){this.ramCache.delete(t);break}}}_yieldToMainThread(){return new Promise(t=>setTimeout(t,0))}isBrickLoaded(t){return this.bricks.has(t)}isBrickInRam(t){return this.ramCache.has(t)}getBrick(t,e,i,s=0){const r=this.createBrickKey(t,e,i,s),o=this.bricks.get(r);return o&&(o.lastUsed=performance.now(),this._touchLRU(r)),o}getBrickWorldBounds(t,e,i,s=0){const r=Math.pow(2,s),o=this.brickSize*r,a=this.volumeDimensions;return{min:new F(t*o/a.x-.5,e*o/a.y-.5,i*o/a.z-.5),max:new F(Math.min((t+1)*o,a.x)/a.x-.5,Math.min((e+1)*o,a.y)/a.y-.5,Math.min((i+1)*o,a.z)/a.z-.5)}}setLODLevel(t){this.lodLevel=Math.max(0,Math.min(3,t))}getStats(){return{gpuLoaded:this.bricks.size,ramLoaded:this.ramCache.size,visible:this.visibleBricks.size,loading:this.loadingBricks.size,totalGrid:this.gridSize.x*this.gridSize.y*this.gridSize.z,empty:this.emptyBricks.size,maxGpu:Kc,maxRam:Zc}}dispose(){for(const[t,e]of this.bricks)e.texture.dispose();this.bricks.clear(),this.ramCache.clear(),this.lruCache=[],this.ramLruCache=[],this.visibleBricks.clear(),this.loadingBricks.clear(),this.preloadQueue=[]}}var dR=`uniform vec3 uBrickOffset;\r
uniform vec3 uBrickScale;

varying vec3 vWorldPosition;\r
varying vec3 vLocalPosition;\r
varying vec3 vBrickUVW;

void main() {\r
    vLocalPosition = position;\r
    vWorldPosition = (modelMatrix * vec4(position, 1.0)).xyz;\r
    vBrickUVW = (position - uBrickOffset) * uBrickScale;\r
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);\r
}`,pR=`uniform sampler3D uVolumeData;\r
uniform sampler2D uTransferFunc;\r
uniform vec3 uVolumeSize;\r
uniform float uSampleRate;\r
uniform float uBrightness;\r
uniform float uDensity;\r
uniform float uThreshold;\r
uniform vec3 uChannelMix;\r
uniform vec3 uBrickOffset;\r
uniform vec3 uBrickScale;\r
uniform vec3 uBrickMin;\r
uniform vec3 uBrickMax;

varying vec3 vWorldPosition;\r
varying vec3 vLocalPosition;\r
varying vec3 vBrickUVW;

vec3 rayBoxIntersect(vec3 ro, vec3 rd, vec3 boxMin, vec3 boxMax) {\r
    vec3 tMin = (boxMin - ro) / rd;\r
    vec3 tMax = (boxMax - ro) / rd;\r
    vec3 t1 = min(tMin, tMax);\r
    vec3 t2 = max(tMin, tMax);\r
    float tNear = max(max(t1.x, t1.y), t1.z);\r
    float tFar = min(min(t2.x, t2.y), t2.z);\r
    return vec3(tNear, tFar, tFar - tNear);\r
}

vec4 applyTransferFunction(float intensity) {\r
    return texture2D(uTransferFunc, vec2(intensity, 0.5));\r
}

void main() {\r
    vec3 ro = cameraPosition;\r
    vec3 rd = normalize(vWorldPosition - cameraPosition);\r
    \r
    vec3 intersect = rayBoxIntersect(ro, rd, uBrickMin, uBrickMax);\r
    float tNear = intersect.x;\r
    float tFar = intersect.y;\r
    \r
    if (tFar < 0.0 || tNear > tFar) {\r
        discard;\r
    }\r
    \r
    tNear = max(tNear, 0.0);\r
    \r
    float stepSize = (1.0 / uSampleRate) * 0.01;\r
    int maxSteps = int((tFar - tNear) / stepSize) + 1;\r
    maxSteps = min(maxSteps, 512);\r
    \r
    vec4 dst = vec4(0.0);\r
    \r
    for (int i = 0; i < 512; i++) {\r
        if (i >= maxSteps) break;\r
        if (dst.a >= 0.99) break;\r
        \r
        float t = tNear + float(i) * stepSize;\r
        vec3 pos = ro + rd * t;\r
        \r
        vec3 brickLocal = (pos - uBrickOffset) * uBrickScale;\r
        \r
        if (brickLocal.x < 0.0 || brickLocal.x > 1.0 ||\r
            brickLocal.y < 0.0 || brickLocal.y > 1.0 ||\r
            brickLocal.z < 0.0 || brickLocal.z > 1.0) {\r
            continue;\r
        }\r
        \r
        float intensity = texture3D(uVolumeData, brickLocal).r;\r
        \r
        if (intensity < uThreshold) continue;\r
        \r
        vec4 color = applyTransferFunction(intensity);\r
        color.rgb *= uBrightness;\r
        color.a *= uDensity * stepSize * 100.0;\r
        \r
        dst.rgb += (1.0 - dst.a) * color.rgb * color.a;\r
        dst.a += (1.0 - dst.a) * color.a;\r
    }\r
    \r
    if (dst.a < 0.01) {\r
        discard;\r
    }\r
    \r
    gl_FragColor = vec4(dst.rgb, dst.a);\r
}`;const mR={class:"toolbar"},gR={class:"status-bar"},_R={style:{"margin-left":"20px"}},vR={style:{"margin-left":"20px"}},xR={style:{"margin-left":"20px"}},SR={__name:"Viewer3D",setup(n){const t=bh(),e=te(null),i=te(null),s=te("0, 0, 0"),r=te("0.000"),o=te(0),a=te(!1),l=te(0),c=te(0);let u,h,f,p,_,g=0,d=performance.now(),m,E,S,b=new Map,L,R=null,T={x:0,y:0,z:0};To(()=>{D(),ht(),J()}),$u(()=>{_&&cancelAnimationFrame(_),S&&S.dispose();for(const[,k]of b)k.geometry.dispose(),k.material.dispose();f&&f.dispose()});function D(){u=new eR,u.background=new ee(0);const{clientWidth:k,clientHeight:et}=e.value;h=new vn(60,k/et,.1,1e3),h.position.set(2,2,2),f=new H_({canvas:i.value,antialias:!0,alpha:!0}),f.setSize(k,et),f.setPixelRatio(Math.min(window.devicePixelRatio,2)),p=new lR(h,f.domElement),p.enableDamping=!0,p.dampingFactor=.05,m=new rR,E=new Ht,S=new fR(f),V(),y(),L=A(),window.addEventListener("resize",W),f.domElement.addEventListener("mousemove",rt),f.domElement.addEventListener("click",ft)}function V(){const k=new oR(1.5);u.add(k)}function y(){const k=new Is(1,1,1),et=new sR(k),St=new V_(et,new Ph({color:4020864,opacity:.5,transparent:!0}));u.add(St)}function A(){const et=new Uint8Array(1024);for(let dt=0;dt<256;dt++){const at=dt/255,Dt=lt(t.transferFunction.r,at),wt=lt(t.transferFunction.g,at),v=lt(t.transferFunction.b,at),P=lt(t.transferFunction.a,at);et[dt*4]=Math.floor(Dt*255),et[dt*4+1]=Math.floor(wt*255),et[dt*4+2]=Math.floor(v*255),et[dt*4+3]=Math.floor(P*255)}const St=new nR(et,256,1,yn);return St.needsUpdate=!0,St}function lt(k,et){var St;if(k.length<2)return((St=k[0])==null?void 0:St.val)||0;for(let dt=0;dt<k.length-1;dt++)if(et>=k[dt].pos&&et<=k[dt+1].pos){const at=k[dt+1].pos-k[dt].pos,Dt=(et-k[dt].pos)/at;return k[dt].val+Dt*(k[dt+1].val-k[dt].val)}return et<k[0].pos?k[0].val:k[k.length-1].val}function ht(){const k={x:128,y:128,z:128},et=new Float32Array(k.x*k.y*k.z);for(let St=0;St<k.z;St++)for(let dt=0;dt<k.y;dt++)for(let at=0;at<k.x;at++){const Dt=St*k.y*k.x+dt*k.x+at,wt=at/(k.x-1)-.5,v=dt/(k.y-1)-.5,P=St/(k.z-1)-.5,O=Math.sqrt(wt*wt+v*v+P*P),$=Math.exp(-O*O*20),z=wt+.2,Y=v-.15,st=P+.1,nt=Math.sqrt(z*z+Y*Y+st*st),ct=.7*Math.exp(-nt*nt*30),M=(Math.sin(at*.5)*Math.sin(dt*.3)*Math.sin(St*.4)+1)*.05;et[Dt]=Math.min(1,Math.max(0,$+ct+M))}N(et,k)}function N(k,et){R=k,T={...et};for(const[,at]of b)u.remove(at),at.geometry.dispose(),at.material.dispose();b.clear(),S.setSourceData(k,et);const St=S.computeGrid(et);c.value=St.totalBricks;const dt=S.computeVisibleBricks(h);requestAnimationFrame(()=>{it(dt)})}async function it(k){const et=S._sortByDistanceToCenter(Array.from(k)),St=4;let dt=0;for(let at=0;at<et.length;at+=St){const Dt=et.slice(at,at+St);await Promise.all(Dt.map(async wt=>{const v=S.parseBrickKey(wt),{bx:P,by:O,bz:$}=v;if(!S.emptyBricks.has(wt)&&!b.has(wt))try{const z=await S.loadBrickToGpu(wt);if(z){const Y=S.getBrickWorldBounds(P,O,$);G(P,O,$,z.texture,Y)}}catch(z){console.warn("Failed to load brick",wt,z)}})),dt+=Dt.length,l.value=S.bricks.size,await new Promise(wt=>setTimeout(wt,16))}}function G(k,et,St,dt,at){const Dt=S.createBrickKey(k,et,St);if(b.has(Dt)){const z=b.get(Dt);u.remove(z),z.geometry.dispose(),z.material.dispose()}const wt=new F;at.max.sub(at.min),wt.copy(at.max);const v=new F;v.addVectors(at.min,at.max).multiplyScalar(.5);const P=new Is(wt.x,wt.y,wt.z),O=new Ai({vertexShader:dR,fragmentShader:pR,uniforms:{uVolumeData:{value:dt},uTransferFunc:{value:L},uVolumeSize:{value:new F(1,1,1)},uSampleRate:{value:t.renderSettings.sampleRate},uBrightness:{value:t.renderSettings.brightness},uDensity:{value:t.renderSettings.density},uThreshold:{value:t.renderSettings.threshold},uChannelMix:{value:new F(t.renderSettings.channelMix.r,t.renderSettings.channelMix.g,t.renderSettings.channelMix.b)},uBrickOffset:{value:at.min},uBrickScale:{value:new F(1/wt.x,1/wt.y,1/wt.z)},uBrickMin:{value:at.min},uBrickMax:{value:at.max}},transparent:!0,side:en,depthWrite:!1}),$=new jn(P,O);$.position.copy(v),$.userData.brickKey=Dt,$.userData.brickCoords={bx:k,by:et,bz:St},u.add($),b.set(Dt,$)}function q(){if(!S||!h)return;const k=S.computeVisibleBricks(h);for(const[et,St]of b)St.visible=k.has(et);for(const et of k)if(!b.has(et)){const St=et.split("_"),dt=parseInt(St[0]),at=parseInt(St[1]),Dt=parseInt(St[2]);if(!S.bricks.has(et)&&R){const v=S.extractBrickDataUint8(R,T,dt,at,Dt),P=S.createBrickTexture(v);S.loadBrick(et,P)}const wt=S.bricks.get(et);if(wt){const v=S.getBrickWorldBounds(dt,at,Dt);G(dt,at,Dt,wt.texture,v)}}l.value=S.bricks.size}function W(){const{clientWidth:k,clientHeight:et}=e.value;h.aspect=k/et,h.updateProjectionMatrix(),f.setSize(k,et)}function rt(k){const et=f.domElement.getBoundingClientRect();E.x=(k.clientX-et.left)/et.width*2-1,E.y=-((k.clientY-et.top)/et.height)*2+1,m.setFromCamera(E,h);const St=Array.from(b.values()).filter(dt=>dt.visible);if(St.length>0){const dt=m.intersectObjects(St);if(dt.length>0){const at=dt[0].point;s.value=`${(at.x+.5).toFixed(3)}, ${(at.y+.5).toFixed(3)}, ${(at.z+.5).toFixed(3)}`,r.value="0.500"}}}function ft(k){if(!a.value)return;const et=f.domElement.getBoundingClientRect();E.x=(k.clientX-et.left)/et.width*2-1,E.y=-((k.clientY-et.top)/et.height)*2+1,m.setFromCamera(E,h);const St=Array.from(b.values()).filter(dt=>dt.visible);if(St.length>0){const dt=m.intersectObjects(St);if(dt.length>0){const at=dt[0].point;t.addSource({position:{x:at.x+.5,y:at.y+.5,z:at.z+.5},worldPosition:{x:at.x,y:at.y,z:at.z},name:`Source_${t.sources.length+1}`,type:"galaxy",redshift:0})}}}function vt(){h.position.set(2,2,2),p.reset()}function Et(){p.autoRotate=!p.autoRotate}let Ot=0;function J(){_=requestAnimationFrame(J),p.update(),Ot++,Ot%10===0&&q(),f.render(u,h),g++;const k=performance.now();k-d>=1e3&&(o.value=g,g=0,d=k)}return qn(()=>t.transferFunction,()=>{L=A();for(const[,k]of b)k.material.uniforms.uTransferFunc.value=L},{deep:!0}),qn(()=>t.renderSettings,k=>{for(const[,et]of b)et.material.uniforms.uSampleRate.value=k.sampleRate,et.material.uniforms.uBrightness.value=k.brightness,et.material.uniforms.uDensity.value=k.density,et.material.uniforms.uThreshold.value=k.threshold},{deep:!0}),(k,et)=>(Ln(),Gi("div",{class:"canvas-container",ref_key:"containerRef",ref:e},[ot("canvas",{ref_key:"canvasRef",ref:i,id:"three-canvas"},null,512),ot("div",mR,[ot("button",{class:"btn btn-primary",onClick:vt},"重置视角"),ot("button",{class:"btn btn-secondary",onClick:Et},"自动旋转"),ot("button",{class:"btn btn-secondary",onClick:et[0]||(et[0]=St=>a.value=!a.value)},ce(a.value?"取消标记":"添加源"),1)]),ot("div",gR,[ot("span",null,"坐标: "+ce(s.value),1),ot("span",_R,"强度: "+ce(r.value),1),ot("span",vR,"帧率: "+ce(o.value)+" FPS",1),ot("span",xR,"砖块: "+ce(l.value)+"/"+ce(c.value),1)])],512))}},yR={class:"spectrum-popup"},MR={style:{display:"flex","justify-content":"space-between","align-items":"center","margin-bottom":"8px"}},ER={style:{"font-weight":"600","font-size":"13px"}},bR={style:{height:"calc(100% - 30px)",position:"relative"}},wR={__name:"SpectrumPopup",props:{data:Object,position:{type:String,default:"0, 0, 0"}},emits:["close"],setup(n){const t=n,e=te(null);To(()=>{i()}),qn(()=>t.data,()=>{i()});function i(){const r=e.value;if(!r)return;const o=r.getContext("2d"),a=r.getBoundingClientRect();r.width=a.width*window.devicePixelRatio,r.height=a.height*window.devicePixelRatio,o.scale(window.devicePixelRatio,window.devicePixelRatio);const l=a.width,c=a.height,u={top:20,right:20,bottom:30,left:50};o.fillStyle="transparent",o.fillRect(0,0,l,c),o.strokeStyle="#333",o.lineWidth=1,o.strokeRect(u.left,u.top,l-u.left-u.right,c-u.top-u.bottom),o.strokeStyle="#2a2a2a";for(let g=0;g<=4;g++){const d=u.left+(l-u.left-u.right)*(g/4),m=u.top+(c-u.top-u.bottom)*(g/4);o.beginPath(),o.moveTo(d,u.top),o.lineTo(d,c-u.bottom),o.stroke(),o.beginPath(),o.moveTo(u.left,m),o.lineTo(l-u.right,m),o.stroke()}const h=s(100),f=g=>u.left+g*(l-u.left-u.right),p=g=>c-u.bottom-g*(c-u.top-u.bottom),_=o.createLinearGradient(0,u.top,0,c-u.bottom);_.addColorStop(0,"rgba(233, 69, 96, 0.5)"),_.addColorStop(1,"rgba(233, 69, 96, 0.1)"),o.beginPath(),o.moveTo(f(0),p(0)),h.forEach((g,d)=>{o.lineTo(f(d/(h.length-1)),p(g))}),o.lineTo(f(1),p(0)),o.closePath(),o.fillStyle=_,o.fill(),o.beginPath(),h.forEach((g,d)=>{const m=f(d/(h.length-1)),E=p(g);d===0?o.moveTo(m,E):o.lineTo(m,E)}),o.strokeStyle="#e94560",o.lineWidth=2,o.stroke(),o.fillStyle="#888",o.font="10px monospace",o.textAlign="center";for(let g=0;g<=4;g++){const d=u.left+(l-u.left-u.right)*(g/4);o.fillText(`${(g*25).toFixed(0)}`,d,c-10)}o.textAlign="right";for(let g=0;g<=4;g++){const d=u.top+(c-u.top-u.bottom)*(g/4);o.fillText(`${((4-g)*.25).toFixed(2)}`,u.left-5,d+3)}o.fillStyle="#aaa",o.font="11px sans-serif",o.textAlign="center",o.fillText("波长通道 (λ)",l/2,c-5),o.save(),o.translate(15,c/2),o.rotate(-Math.PI/2),o.fillText("相对强度",0,0),o.restore()}function s(r){const o=[];for(let a=0;a<r;a++){const l=a/(r-1),c=Math.exp(-((l-.3)**2)/.01)*.8,u=Math.exp(-((l-.55)**2)/.02)*.5,h=Math.exp(-((l-.8)**2)/.005)*.6,f=(Math.random()-.5)*.05;o.push(Math.max(0,Math.min(1,c+u+h+f)))}return o}return(r,o)=>(Ln(),Gi("div",yR,[ot("div",MR,[ot("span",ER,"📈 光谱剖面 - "+ce(n.position),1),ot("button",{onClick:o[0]||(o[0]=a=>r.$emit("close")),style:{background:"none",border:"none",color:"#aaa",cursor:"pointer","font-size":"18px"}},"×")]),ot("div",bR,[ot("canvas",{ref_key:"chartCanvas",ref:e,style:{width:"100%",height:"100%"}},null,512)])]))}},TR={class:"info-panel"},AR={style:{display:"flex","justify-content":"space-between","align-items":"center","margin-bottom":"12px"}},CR={style:{"font-weight":"600"}},RR={class:"info-row"},LR={class:"info-value"},PR={class:"info-row"},DR={class:"info-value"},IR={class:"info-row"},UR={class:"info-value coords-display"},NR={class:"info-row"},OR={class:"info-value coords-display"},FR={class:"info-row"},kR={class:"info-value coords-display"},BR={class:"info-row"},zR={class:"info-value"},HR={class:"info-row"},VR={class:"info-value"},GR={style:{"margin-top":"12px"}},WR={style:{"margin-top":"12px"}},XR={__name:"SourceInfoPanel",props:{source:{type:Object,required:!0}},emits:["close"],setup(n){const t=n,e=te(null);To(()=>{i()}),qn(()=>t.source,()=>{i()});function i(){const a=e.value;if(!a)return;const l=a.getContext("2d"),c=a.getBoundingClientRect();a.width=c.width*window.devicePixelRatio,a.height=c.height*window.devicePixelRatio,l.scale(window.devicePixelRatio,window.devicePixelRatio);const u=c.width,h=c.height;l.fillStyle="#000",l.fillRect(0,0,u,h);const f=s(50);l.beginPath(),f.forEach((p,_)=>{const g=_/(f.length-1)*u,d=h-p*h*.8-h*.1;_===0?l.moveTo(g,d):l.lineTo(g,d)}),l.strokeStyle="#4ecdc4",l.lineWidth=1.5,l.stroke()}function s(a){const l=[];for(let c=0;c<a;c++){const u=c/(a-1),h=Math.exp(-((u-.35)**2)/.005)*.9,f=Math.exp(-((u-.6)**2)/.01)*.6,p=(Math.random()-.5)*.05;l.push(Math.max(.1,Math.min(1,h+f+p)))}return l}function r(){console.log("查看完整光谱:",t.source.name)}function o(){console.log("编辑源:",t.source.name)}return(a,l)=>{var c,u,h,f,p,_,g,d,m;return Ln(),Gi("div",TR,[ot("div",AR,[ot("span",CR,"⭐ "+ce(n.source.name),1),ot("button",{onClick:l[0]||(l[0]=E=>a.$emit("close")),style:{background:"none",border:"none",color:"#aaa",cursor:"pointer","font-size":"18px"}},"×")]),ot("div",RR,[l[2]||(l[2]=ot("span",{class:"info-label"},"类型",-1)),ot("span",LR,ce(n.source.type),1)]),ot("div",PR,[l[3]||(l[3]=ot("span",{class:"info-label"},"红移 z",-1)),ot("span",DR,ce(((c=n.source.redshift)==null?void 0:c.toFixed(4))||"0.0000"),1)]),ot("div",IR,[l[4]||(l[4]=ot("span",{class:"info-label"},"位置 X",-1)),ot("span",UR,ce(((h=(u=n.source.position)==null?void 0:u.x)==null?void 0:h.toFixed(3))||"0.000"),1)]),ot("div",NR,[l[5]||(l[5]=ot("span",{class:"info-label"},"位置 Y",-1)),ot("span",OR,ce(((p=(f=n.source.position)==null?void 0:f.y)==null?void 0:p.toFixed(3))||"0.000"),1)]),ot("div",FR,[l[6]||(l[6]=ot("span",{class:"info-label"},"位置 Z",-1)),ot("span",kR,ce(((g=(_=n.source.position)==null?void 0:_.z)==null?void 0:g.toFixed(3))||"0.000"),1)]),ot("div",BR,[l[7]||(l[7]=ot("span",{class:"info-label"},"视星等",-1)),ot("span",zR,ce(((d=n.source.magnitude)==null?void 0:d.toFixed(2))||"--"),1)]),ot("div",HR,[l[8]||(l[8]=ot("span",{class:"info-label"},"信噪比",-1)),ot("span",VR,ce(((m=n.source.snr)==null?void 0:m.toFixed(1))||"--"),1)]),ot("div",GR,[l[9]||(l[9]=ot("div",{style:{"font-size":"12px",color:"#888","margin-bottom":"8px"}},"光谱特征",-1)),ot("canvas",{ref_key:"miniSpectrum",ref:e,style:{width:"100%",height:"60px",background:"#000","border-radius":"4px"}},null,512)]),ot("div",{style:{"margin-top":"12px",display:"flex",gap:"8px"}},[ot("button",{class:"btn btn-secondary",style:{flex:"1"},onClick:r},"查看光谱"),ot("button",{class:"btn btn-primary",style:{flex:"1"},onClick:o},"编辑")]),ot("div",WR,[l[10]||(l[10]=ot("div",{style:{"font-size":"12px",color:"#888","margin-bottom":"8px"}},"备注",-1)),ui(ot("textarea",{"onUpdate:modelValue":l[1]||(l[1]=E=>n.source.notes=E),style:{width:"100%",height:"60px",background:"#000",border:"1px solid #3d5a80","border-radius":"4px",color:"#fff",padding:"8px","font-size":"12px",resize:"none"},placeholder:"添加备注..."},null,512),[[Fi,n.source.notes]])])])}}},$R=c_(XR,[["__scopeId","data-v-e90200bc"]]),jR={class:"app-container"},YR={class:"main-content"},qR={__name:"App",setup(n){bh();const t=te(!1),e=te(null),i=te(null);return(s,r)=>(Ln(),Gi("div",jR,[In(zE),ot("div",YR,[In(SR),t.value?(Ln(),ou(wR,{key:0,data:e.value,onClose:r[0]||(r[0]=o=>t.value=!1)},null,8,["data"])):au("",!0),i.value?(Ln(),ou($R,{key:1,source:i.value,onClose:r[1]||(r[1]=o=>i.value=null)},null,8,["source"])):au("",!0)])]))}},G_=vx(qR),KR=yx();G_.use(KR);G_.mount("#app");
