var OC=Object.create;var la=Object.defineProperty;var LC=Object.getOwnPropertyDescriptor;var MC=Object.getOwnPropertyNames;var BC=Object.getPrototypeOf,UC=Object.prototype.hasOwnProperty;var ca=(r,e)=>()=>{try{return e||r((e={exports:{}}).exports,e),e.exports}catch(t){throw e=0,t}},xt=(r,e)=>{for(var t in e)la(r,t,{get:e[t],enumerable:!0})},VC=(r,e,t,o)=>{if(e&&typeof e=="object"||typeof e=="function")for(let n of MC(e))!UC.call(r,n)&&n!==t&&la(r,n,{get:()=>e[n],enumerable:!(o=LC(e,n))||o.enumerable});return r};var WC=(r,e,t)=>(t=r!=null?OC(BC(r)):{},VC(e||!r||!r.__esModule?la(t,"default",{value:r,enumerable:!0}):t,r));var Ep=ca((nR,$p)=>{$p.exports=J;var ze=null;try{ze=new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0,97,115,109,1,0,0,0,1,13,2,96,0,1,127,96,4,127,127,127,127,1,127,3,7,6,0,1,1,1,1,1,6,6,1,127,1,65,0,11,7,50,6,3,109,117,108,0,1,5,100,105,118,95,115,0,2,5,100,105,118,95,117,0,3,5,114,101,109,95,115,0,4,5,114,101,109,95,117,0,5,8,103,101,116,95,104,105,103,104,0,0,10,191,1,6,4,0,35,0,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,126,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,127,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,128,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,129,34,4,66,32,135,167,36,0,32,4,167,11,36,1,1,126,32,0,173,32,1,173,66,32,134,132,32,2,173,32,3,173,66,32,134,132,130,34,4,66,32,135,167,36,0,32,4,167,11])),{}).exports}catch{}function J(r,e,t){this.low=r|0,this.high=e|0,this.unsigned=!!t}J.prototype.__isLong__;Object.defineProperty(J.prototype,"__isLong__",{value:!0});function Pe(r){return(r&&r.__isLong__)===!0}J.isLong=Pe;var xp={},bp={};function jt(r,e){var t,o,n;return e?(r>>>=0,(n=0<=r&&r<256)&&(o=bp[r],o)?o:(t=ee(r,(r|0)<0?-1:0,!0),n&&(bp[r]=t),t)):(r|=0,(n=-128<=r&&r<128)&&(o=xp[r],o)?o:(t=ee(r,r<0?-1:0,!1),n&&(xp[r]=t),t))}J.fromInt=jt;function He(r,e){if(isNaN(r))return e?Xt:Ke;if(e){if(r<0)return Xt;if(r>=Sp)return Tp}else{if(r<=-yp)return De;if(r+1>=yp)return Ip}return r<0?He(-r,e).neg():ee(r%_r|0,r/_r|0,e)}J.fromNumber=He;function ee(r,e,t){return new J(r,e,t)}J.fromBits=ee;var Wn=Math.pow;function va(r,e,t){if(r.length===0)throw Error("empty string");if(r==="NaN"||r==="Infinity"||r==="+Infinity"||r==="-Infinity")return Ke;if(typeof e=="number"?(t=e,e=!1):e=!!e,t=t||10,t<2||36<t)throw RangeError("radix");var o;if((o=r.indexOf("-"))>0)throw Error("interior hyphen");if(o===0)return va(r.substring(1),e,t).neg();for(var n=He(Wn(t,8)),s=Ke,i=0;i<r.length;i+=8){var a=Math.min(8,r.length-i),l=parseInt(r.substring(i,i+a),t);if(a<8){var c=He(Wn(t,a));s=s.mul(c).add(He(l))}else s=s.mul(n),s=s.add(He(l))}return s.unsigned=e,s}J.fromString=va;function Je(r,e){return typeof r=="number"?He(r,e):typeof r=="string"?va(r,e):ee(r.low,r.high,typeof e=="boolean"?e:r.unsigned)}J.fromValue=Je;var Cp=65536,hy=1<<24,_r=Cp*Cp,Sp=_r*_r,yp=Sp/2,wp=jt(hy),Ke=jt(0);J.ZERO=Ke;var Xt=jt(0,!0);J.UZERO=Xt;var Fr=jt(1);J.ONE=Fr;var vp=jt(1,!0);J.UONE=vp;var Sa=jt(-1);J.NEG_ONE=Sa;var Ip=ee(-1,2147483647,!1);J.MAX_VALUE=Ip;var Tp=ee(-1,-1,!0);J.MAX_UNSIGNED_VALUE=Tp;var De=ee(0,-2147483648,!1);J.MIN_VALUE=De;var _=J.prototype;_.toInt=function(){return this.unsigned?this.low>>>0:this.low};_.toNumber=function(){return this.unsigned?(this.high>>>0)*_r+(this.low>>>0):this.high*_r+(this.low>>>0)};_.toString=function(e){if(e=e||10,e<2||36<e)throw RangeError("radix");if(this.isZero())return"0";if(this.isNegative())if(this.eq(De)){var t=He(e),o=this.div(t),n=o.mul(t).sub(this);return o.toString(e)+n.toInt().toString(e)}else return"-"+this.neg().toString(e);for(var s=He(Wn(e,6),this.unsigned),i=this,a="";;){var l=i.div(s),c=i.sub(l.mul(s)).toInt()>>>0,u=c.toString(e);if(i=l,i.isZero())return u+a;for(;u.length<6;)u="0"+u;a=""+u+a}};_.getHighBits=function(){return this.high};_.getHighBitsUnsigned=function(){return this.high>>>0};_.getLowBits=function(){return this.low};_.getLowBitsUnsigned=function(){return this.low>>>0};_.getNumBitsAbs=function(){if(this.isNegative())return this.eq(De)?64:this.neg().getNumBitsAbs();for(var e=this.high!=0?this.high:this.low,t=31;t>0&&(e&1<<t)==0;t--);return this.high!=0?t+33:t+1};_.isZero=function(){return this.high===0&&this.low===0};_.eqz=_.isZero;_.isNegative=function(){return!this.unsigned&&this.high<0};_.isPositive=function(){return this.unsigned||this.high>=0};_.isOdd=function(){return(this.low&1)===1};_.isEven=function(){return(this.low&1)===0};_.equals=function(e){return Pe(e)||(e=Je(e)),this.unsigned!==e.unsigned&&this.high>>>31===1&&e.high>>>31===1?!1:this.high===e.high&&this.low===e.low};_.eq=_.equals;_.notEquals=function(e){return!this.eq(e)};_.neq=_.notEquals;_.ne=_.notEquals;_.lessThan=function(e){return this.comp(e)<0};_.lt=_.lessThan;_.lessThanOrEqual=function(e){return this.comp(e)<=0};_.lte=_.lessThanOrEqual;_.le=_.lessThanOrEqual;_.greaterThan=function(e){return this.comp(e)>0};_.gt=_.greaterThan;_.greaterThanOrEqual=function(e){return this.comp(e)>=0};_.gte=_.greaterThanOrEqual;_.ge=_.greaterThanOrEqual;_.compare=function(e){if(Pe(e)||(e=Je(e)),this.eq(e))return 0;var t=this.isNegative(),o=e.isNegative();return t&&!o?-1:!t&&o?1:this.unsigned?e.high>>>0>this.high>>>0||e.high===this.high&&e.low>>>0>this.low>>>0?-1:1:this.sub(e).isNegative()?-1:1};_.comp=_.compare;_.negate=function(){return!this.unsigned&&this.eq(De)?De:this.not().add(Fr)};_.neg=_.negate;_.add=function(e){Pe(e)||(e=Je(e));var t=this.high>>>16,o=this.high&65535,n=this.low>>>16,s=this.low&65535,i=e.high>>>16,a=e.high&65535,l=e.low>>>16,c=e.low&65535,u=0,p=0,f=0,m=0;return m+=s+c,f+=m>>>16,m&=65535,f+=n+l,p+=f>>>16,f&=65535,p+=o+a,u+=p>>>16,p&=65535,u+=t+i,u&=65535,ee(f<<16|m,u<<16|p,this.unsigned)};_.subtract=function(e){return Pe(e)||(e=Je(e)),this.add(e.neg())};_.sub=_.subtract;_.multiply=function(e){if(this.isZero())return Ke;if(Pe(e)||(e=Je(e)),ze){var t=ze.mul(this.low,this.high,e.low,e.high);return ee(t,ze.get_high(),this.unsigned)}if(e.isZero())return Ke;if(this.eq(De))return e.isOdd()?De:Ke;if(e.eq(De))return this.isOdd()?De:Ke;if(this.isNegative())return e.isNegative()?this.neg().mul(e.neg()):this.neg().mul(e).neg();if(e.isNegative())return this.mul(e.neg()).neg();if(this.lt(wp)&&e.lt(wp))return He(this.toNumber()*e.toNumber(),this.unsigned);var o=this.high>>>16,n=this.high&65535,s=this.low>>>16,i=this.low&65535,a=e.high>>>16,l=e.high&65535,c=e.low>>>16,u=e.low&65535,p=0,f=0,m=0,d=0;return d+=i*u,m+=d>>>16,d&=65535,m+=s*u,f+=m>>>16,m&=65535,m+=i*c,f+=m>>>16,m&=65535,f+=n*u,p+=f>>>16,f&=65535,f+=s*c,p+=f>>>16,f&=65535,f+=i*l,p+=f>>>16,f&=65535,p+=o*u+n*c+s*l+i*a,p&=65535,ee(m<<16|d,p<<16|f,this.unsigned)};_.mul=_.multiply;_.divide=function(e){if(Pe(e)||(e=Je(e)),e.isZero())throw Error("division by zero");if(ze){if(!this.unsigned&&this.high===-2147483648&&e.low===-1&&e.high===-1)return this;var t=(this.unsigned?ze.div_u:ze.div_s)(this.low,this.high,e.low,e.high);return ee(t,ze.get_high(),this.unsigned)}if(this.isZero())return this.unsigned?Xt:Ke;var o,n,s;if(this.unsigned){if(e.unsigned||(e=e.toUnsigned()),e.gt(this))return Xt;if(e.gt(this.shru(1)))return vp;s=Xt}else{if(this.eq(De)){if(e.eq(Fr)||e.eq(Sa))return De;if(e.eq(De))return Fr;var i=this.shr(1);return o=i.div(e).shl(1),o.eq(Ke)?e.isNegative()?Fr:Sa:(n=this.sub(e.mul(o)),s=o.add(n.div(e)),s)}else if(e.eq(De))return this.unsigned?Xt:Ke;if(this.isNegative())return e.isNegative()?this.neg().div(e.neg()):this.neg().div(e).neg();if(e.isNegative())return this.div(e.neg()).neg();s=Ke}for(n=this;n.gte(e);){o=Math.max(1,Math.floor(n.toNumber()/e.toNumber()));for(var a=Math.ceil(Math.log(o)/Math.LN2),l=a<=48?1:Wn(2,a-48),c=He(o),u=c.mul(e);u.isNegative()||u.gt(n);)o-=l,c=He(o,this.unsigned),u=c.mul(e);c.isZero()&&(c=Fr),s=s.add(c),n=n.sub(u)}return s};_.div=_.divide;_.modulo=function(e){if(Pe(e)||(e=Je(e)),ze){var t=(this.unsigned?ze.rem_u:ze.rem_s)(this.low,this.high,e.low,e.high);return ee(t,ze.get_high(),this.unsigned)}return this.sub(this.div(e).mul(e))};_.mod=_.modulo;_.rem=_.modulo;_.not=function(){return ee(~this.low,~this.high,this.unsigned)};_.and=function(e){return Pe(e)||(e=Je(e)),ee(this.low&e.low,this.high&e.high,this.unsigned)};_.or=function(e){return Pe(e)||(e=Je(e)),ee(this.low|e.low,this.high|e.high,this.unsigned)};_.xor=function(e){return Pe(e)||(e=Je(e)),ee(this.low^e.low,this.high^e.high,this.unsigned)};_.shiftLeft=function(e){return Pe(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?ee(this.low<<e,this.high<<e|this.low>>>32-e,this.unsigned):ee(0,this.low<<e-32,this.unsigned)};_.shl=_.shiftLeft;_.shiftRight=function(e){return Pe(e)&&(e=e.toInt()),(e&=63)===0?this:e<32?ee(this.low>>>e|this.high<<32-e,this.high>>e,this.unsigned):ee(this.high>>e-32,this.high>=0?0:-1,this.unsigned)};_.shr=_.shiftRight;_.shiftRightUnsigned=function(e){if(Pe(e)&&(e=e.toInt()),e&=63,e===0)return this;var t=this.high;if(e<32){var o=this.low;return ee(o>>>e|t<<32-e,t>>>e,this.unsigned)}else return e===32?ee(t,0,this.unsigned):ee(t>>>e-32,0,this.unsigned)};_.shru=_.shiftRightUnsigned;_.shr_u=_.shiftRightUnsigned;_.toSigned=function(){return this.unsigned?ee(this.low,this.high,!1):this};_.toUnsigned=function(){return this.unsigned?this:ee(this.low,this.high,!0)};_.toBytes=function(e){return e?this.toBytesLE():this.toBytesBE()};_.toBytesLE=function(){var e=this.high,t=this.low;return[t&255,t>>>8&255,t>>>16&255,t>>>24,e&255,e>>>8&255,e>>>16&255,e>>>24]};_.toBytesBE=function(){var e=this.high,t=this.low;return[e>>>24,e>>>16&255,e>>>8&255,e&255,t>>>24,t>>>16&255,t>>>8&255,t&255]};J.fromBytes=function(e,t,o){return o?J.fromBytesLE(e,t):J.fromBytesBE(e,t)};J.fromBytesLE=function(e,t){return new J(e[0]|e[1]<<8|e[2]<<16|e[3]<<24,e[4]|e[5]<<8|e[6]<<16|e[7]<<24,t)};J.fromBytesBE=function(e,t){return new J(e[4]<<24|e[5]<<16|e[6]<<8|e[7],e[0]<<24|e[1]<<16|e[2]<<8|e[3],t)}});var nf=ca(()=>{});var sf=ca(()=>{});var po=class{constructor(e,t){this.backend=e,this.dataMover=t,this.data=new WeakMap,this.dataIdsCount=0}get(e){return this.data.has(e)||this.dataMover.moveData(this.backend,e),this.data.get(e)}set(e,t){this.dataIdsCount++,this.data.set(e,t)}has(e){return this.data.has(e)}delete(e){return this.dataIdsCount--,this.data.delete(e)}numDataIds(){return this.dataIdsCount}},Vt=class{refCount(e){return _e("refCount")}incRef(e){return _e("incRef")}timerAvailable(){return!0}time(e){return _e("time")}read(e){return _e("read")}readSync(e){return _e("readSync")}readToGPU(e,t){return _e("readToGPU")}numDataIds(){return _e("numDataIds")}disposeData(e,t){return _e("disposeData")}write(e,t,o){return _e("write")}move(e,t,o,n,s){return _e("move")}createTensorFromGPUData(e,t,o){return _e("createTensorFromGPUData")}memory(){return _e("memory")}floatPrecision(){return _e("floatPrecision")}epsilon(){return this.floatPrecision()===32?1e-7:1e-4}dispose(){return _e("dispose")}};function _e(r){throw new Error(`'${r}' not yet implemented or not found in the registry. This kernel may not be supported by the tfjs backend you have chosen`)}function Sc(r){let e=r.length,t=0;for(;e>0;)t=Math.random()*e|0,e--,Xo(r,e,t)}function GC(r,e){if(r.length!==e.length)throw new Error(`Array sizes must match to be shuffled together First array length was ${r.length}Second array length was ${e.length}`);let t=r.length,o=0;for(;t>0;)o=Math.random()*t|0,t--,Xo(r,t,o),Xo(e,t,o)}function gr(r,e,t){return Math.max(r,Math.min(e,t))}function zC(r){return r%2===0?r:r+1}function Xo(r,e,t){let o=r[e];r[e]=r[t],r[t]=o}function HC(r){let e=0;for(let t=0;t<r.length;t++)e+=r[t];return e}function KC(r,e){let t=Math.random();return e*t+(1-t)*r}function qC(r,e){let t=0;for(let o=0;o<r.length;o++){let n=Number(r[o])-Number(e[o]);t+=n*n}return t}function T(r,e){if(!r)throw new Error(typeof e=="string"?e:e())}function jo(r,e,t=""){T(xr(r,e),()=>t+` Shapes ${r} and ${e} must match`)}function Gt(r){T(r!=null,()=>"The input to the tensor constructor must be a non-null value.")}function oe(r){if(r.length===0)return 1;let e=r[0];for(let t=1;t<r.length;t++)e*=r[t];return e}function XC(r){return r.length===0}function jC(r,e){if(r===e)return!0;if(r==null||e==null||r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==null&&e[t]!==null&&r[t]!==e[t])return!1;return!0}function xr(r,e){if(r===e)return!0;if(r==null||e==null||r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0}function fo(r){return r%1===0}function YC(r){if(Math.tanh!=null)return Math.tanh(r);if(r===1/0)return 1;if(r===-1/0)return-1;{let e=Math.exp(2*r);return(e-1)/(e+1)}}function ZC(r){let e=Math.ceil(Math.sqrt(r));return[e,Math.ceil(r/e)]}function QC(r){let e=new Uint32Array(r);for(let t=0;t<r;++t)e[t]=t;return Sc(e),e}function zt(r,e){return e<=r.length?r:r+" ".repeat(e-r.length)}function JC(r,e=n=>0,t,o){return new Promise((n,s)=>{let i=0,a=()=>{if(r()){n();return}i++;let l=e(i);if(t!=null&&i>=t){s();return}o!=null?o(a,l):setTimeout(a,l)};a()})}function ey(r,e){let t=1,o=-1;for(let s=0;s<r.length;++s)if(r[s]>=0)t*=r[s];else if(r[s]===-1){if(o!==-1)throw Error(`Shapes can only have 1 implicit size. Found -1 at dim ${o} and dim ${s}`);o=s}else if(r[s]<0)throw Error(`Shapes can not be < 0. Found ${r[s]} at dim ${s}`);if(o===-1){if(e>0&&e!==t)throw Error(`Size(${e}) must match the product of shape ${r}`);return r}if(t===0)throw Error(`Cannot infer the missing size in [${r}] when there are 0 elements`);if(e%t!==0)throw Error(`The implicit shape can't be a fractional number. Got ${e} / ${t}`);let n=r.slice();return n[o]=e/t,n}function vc(r,e){let t=e.length;return r=r==null?e.map((o,n)=>n):[].concat(r),T(r.every(o=>o>=-t&&o<t),()=>`All values in axis param must be in range [-${t}, ${t}) but got axis ${r}`),T(r.every(o=>fo(o)),()=>`All values in axis param must be integers but got axis ${r}`),r.map(o=>o<0?t+o:o)}function ty(r,e){let t=[],o=[],n=e!=null&&Array.isArray(e)&&e.length===0,s=e==null||n?null:vc(e,r).sort(),i=0;for(let a=0;a<r.length;++a){if(s!=null){if(s[i]===a&&r[a]!==1)throw new Error(`Can't squeeze axis ${a} since its dim '${r[a]}' is not 1`);(s[i]==null||s[i]>a)&&r[a]===1&&(t.push(r[a]),o.push(a)),s[i]<=a&&i++}r[a]!==1&&(t.push(r[a]),o.push(a))}return{newShape:t,keptDims:o}}function ry(r,e){return Yo(r,e)}function Yo(r,e){let t=null;if(r==null||r==="float32")t=new Float32Array(e);else if(r==="int32")t=new Int32Array(e);else if(r==="bool")t=new Uint8Array(e);else if(r==="string")t=new Array(e);else throw new Error(`Unknown data type ${r}`);return t}function ua(r,e){for(let t=0;t<r.length;t++){let o=r[t];if(isNaN(o)||!isFinite(o))throw Error(`A tensor of type ${e} being uploaded contains ${o}.`)}}function pa(r){return r==="bool"||r==="complex64"||r==="float32"||r==="int32"||r==="string"}function oy(r,e){return!(e==="complex64"||e==="float32"&&r!=="complex64"||e==="int32"&&r!=="float32"&&r!=="complex64"||e==="bool"&&r==="bool")}function br(r){if(r==="float32"||r==="int32")return 4;if(r==="complex64")return 8;if(r==="bool")return 1;throw new Error(`Unknown dtype ${r}`)}function fa(r){if(r==null)return 0;let e=0;return r.forEach(t=>e+=t.length),e}function Cr(r){return typeof r=="string"||r instanceof String}function Ic(r){return typeof r=="boolean"}function Tc(r){return typeof r=="number"}function kt(r){return Array.isArray(r)?kt(r[0]):r instanceof Float32Array?"float32":r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray?"int32":Tc(r)?"float32":Cr(r)?"string":Ic(r)?"bool":"float32"}function yr(r){return!!(r&&r.constructor&&r.call&&r.apply)}function wr(r,e){for(let t=e;t<r;++t)if(r%t===0)return t;return r}function at(r){let e=r.length;if(e<2)return[];let t=new Array(e-1);t[e-2]=r[e-1];for(let o=e-3;o>=0;--o)t[o]=t[o+1]*r[o+1];return t}function $c(r,e,t,o=!1){let n=new Array;if(e.length===1){let s=e[0]*(o?2:1);for(let i=0;i<s;i++)n[i]=t[r+i]}else{let s=e[0],i=e.slice(1),a=i.reduce((l,c)=>l*c)*(o?2:1);for(let l=0;l<s;l++)n[l]=$c(r+l*a,i,t,o)}return n}function Wt(r,e,t=!1){if(r.length===0)return e[0];let o=r.reduce((n,s)=>n*s)*(t?2:1);if(o===0)return[];if(o!==e.length)throw new Error(`[${r}] does not match the input size ${e.length}${t?" for a complex tensor":""}.`);return $c(0,r,e,t)}function ny(r,e){if(Array.isArray(r))return r;if(e==="float32")return r instanceof Float32Array?r:new Float32Array(r);if(e==="int32")return r instanceof Int32Array?r:new Int32Array(r);if(e==="bool"||e==="string")return Uint8Array.from(new Int32Array(r));throw new Error(`Unknown dtype ${e}`)}function ma(r,e){let t=Sr(r,e);for(let o=0;o<t.length;o++)t[o]=1;return t}function Sr(r,e){if(e==null||e==="float32"||e==="complex64")return new Float32Array(r);if(e==="int32")return new Int32Array(r);if(e==="bool")return new Uint8Array(r);throw new Error(`Unknown data type ${e}`)}function sy(r,e){let t=r.reduce((o,n)=>o*n,1);if(e==null||e==="float32")return Wt(r,new Float32Array(t));if(e==="int32")return Wt(r,new Int32Array(t));if(e==="bool")return Wt(r,new Uint8Array(t));throw new Error(`Unknown data type ${e}`)}function Qe(r){r.forEach(e=>{T(Number.isInteger(e)&&e>=0,()=>`Tensor must have a shape comprised of positive integers but got shape [${r}].`)})}function iy(r,e,t){if(e===0)return 0;if(e===1)return r[0];let o=r[r.length-1];for(let n=0;n<r.length-1;++n)o+=t[n]*r[n];return o}function ay(r,e,t){if(e===0)return[];if(e===1)return[r];let o=new Array(e);for(let n=0;n<o.length-1;++n)o[n]=Math.floor(r/t[n]),r-=o[n]*t[n];return o[o.length-1]=r,o}function Ht(r){return r&&r.then&&typeof r.then=="function"}var Ec="tfjsflags",mo=class{constructor(e){this.global=e,this.flags={},this.flagRegistry={},this.urlFlags={},this.getQueryParams=cy,this.populateURLFlags()}setPlatform(e,t){this.platform!=null&&(S().getBool("IS_TEST")||S().getBool("PROD")||console.warn(`Platform ${this.platformName} has already been set. Overwriting the platform with ${e}.`)),this.platformName=e,this.platform=t}registerFlag(e,t,o){if(this.flagRegistry[e]={evaluationFn:t,setHook:o},this.urlFlags[e]!=null){let n=this.urlFlags[e];S().getBool("IS_TEST")||S().getBool("PROD")||console.warn(`Setting feature override from URL ${e}: ${n}.`),this.set(e,n)}}async getAsync(e){return e in this.flags?this.flags[e]:(this.flags[e]=await this.evaluateFlag(e),this.flags[e])}get(e){if(e in this.flags)return this.flags[e];let t=this.evaluateFlag(e);if(Ht(t))throw new Error(`Flag ${e} cannot be synchronously evaluated. Please use getAsync() instead.`);return this.flags[e]=t,this.flags[e]}getNumber(e){return this.get(e)}getBool(e){return this.get(e)}getString(e){return this.get(e)}getFlags(){return this.flags}get features(){return this.flags}set(e,t){if(this.flagRegistry[e]==null)throw new Error(`Cannot set flag ${e} as it has not been registered.`);this.flags[e]=t,this.flagRegistry[e].setHook!=null&&this.flagRegistry[e].setHook(t)}evaluateFlag(e){if(this.flagRegistry[e]==null)throw new Error(`Cannot evaluate flag '${e}': no evaluation function found.`);return this.flagRegistry[e].evaluationFn()}setFlags(e){this.flags=Object.assign({},e)}reset(){this.flags={},this.urlFlags={},this.populateURLFlags()}populateURLFlags(){if(typeof this.global>"u"||typeof this.global.location>"u"||typeof this.global.location.search>"u")return;let e=this.getQueryParams(this.global.location.search);Ec in e&&e[Ec].split(",").forEach(o=>{let[n,s]=o.split(":");this.urlFlags[n]=py(n,s)})}};function cy(r){let e={};return r.replace(/[?&]([^=?&]+)(?:=([^&]*))?/g,(t,...o)=>(uy(e,o[0],o[1]),o.join("="))),e}function uy(r,e,t){r[decodeURIComponent(e)]=decodeURIComponent(t||"")}function py(r,e){let t=e.toLowerCase();return t==="true"||t==="false"?t==="true":`${+t}`===t?+t:e}function S(){return da}var da=null;function Rc(r){da=r}var ha;function ga(){if(ha==null){let r;if(typeof window<"u")r=window;else if(typeof global<"u")r=global;else if(typeof process<"u")r=process;else if(typeof self<"u")r=self;else throw new Error("Could not find a global object");ha=r}return ha}function fy(){let r=ga();return r._tfGlobals==null&&(r._tfGlobals=new Map),r._tfGlobals}function ho(r,e){let t=fy();if(t.has(r))return t.get(r);{let o=e();return t.set(r,o),t.get(r)}}var Nc="Acos",kc="Acosh";var Ac="AddN";var Fc="ArgMax",_c="ArgMin",Dc="Asin",Pc="Asinh",Oc="Atan",Lc="Atanh",Mc="Atan2",Bc="AvgPool",Uc="AvgPoolGrad",Vc="AvgPool3D",Wc="AvgPool3DGrad",Gc="BatchMatMul",zc="BatchToSpaceND",Zo="Bincount",Qo="BitwiseAnd";var Hc="BroadcastArgs",Kt="Cast",Jo="Ceil",en="ClipByValue",go="Complex",tn="ComplexAbs",rn="Concat",on="Conv2D",Kc="Conv2DBackpropFilter",qc="Conv2DBackpropInput",Xc="Conv3D",jc="Conv3DBackpropFilterV2",Yc="Conv3DBackpropInputV2";var Zc="Cosh",Qc="Cumprod",Jc="Cumsum",nn="CropAndResize",eu="DenseBincount",sn="DepthToSpace",tu="DepthwiseConv2dNative",ru="DepthwiseConv2dNativeBackpropFilter",ou="DepthwiseConv2dNativeBackpropInput",nu="Diag",su="Dilation2D";var xa="Draw",an="RealDiv",ln="Einsum";var iu="EluGrad";var cn="Equal";var un="ExpandDims",pn="Expm1";var fn="Fill",mn="FlipLeftRight",dn="Floor",vr="FloorDiv",au="FusedBatchNorm",lu="GatherV2",cu="GatherNd",Ir="Greater",hn="GreaterEqual",qt="Identity",uu="IFFT",pu="Imag",fu="IsFinite",mu="IsInf",du="IsNan",gn="LeakyRelu",xn="Less",Tr="LessEqual",hu="LinSpace";var gu="Log1p",xu="LogicalAnd",bu="LogicalNot",Cu="LogicalOr";var yu="LRNGrad";var $r="Maximum",wu="MaxPool",Su="MaxPoolGrad",vu="MaxPool3D",Iu="MaxPool3DGrad",Tu="MaxPoolWithArgmax",$u="Mean";var bn="Minimum",Eu="MirrorPad";var Ru="Multinomial",Er="Multiply";var Cn="NotEqual",yn="NonMaxSuppressionV3",wn="NonMaxSuppressionV4",Sn="NonMaxSuppressionV5",Nu="OnesLike",ku="OneHot",Au="Pack",Fu="PadV2";var vn="Prelu",ba="Prod",_u="RaggedGather",Du="RaggedRange",Pu="RaggedTensorToTensor",In="Range",Ca="Real",Ou="Reciprocal",Tn="Relu",$n="Reshape",En="ResizeNearestNeighbor",Lu="ResizeNearestNeighborGrad",Rn="ResizeBilinear",Mu="ResizeBilinearGrad",Nn="Relu6",Bu="Reverse",kn="Round",An="Rsqrt",Uu="ScatterNd",Vu="TensorScatterUpdate",Wu="SearchSorted",Fn="Select",Gu="Selu",xo="Slice";var zu="Sinh",Hu="Sign",Rr="Sigmoid",Ku="Softplus",Nr="Sqrt";var qu="SpaceToBatchND",_n="SplitV",Xu="Softmax",ju="SparseFillEmptyRows",Yu="SparseReshape",Zu="SparseSegmentMean",Qu="SparseSegmentSum",Ju="SparseToDense",Dn="SquaredDifference",ep="Square",Pn="StaticRegexReplace",tp="StridedSlice",rp="StringNGrams",op="StringSplit",np="StringToHashBucketFast";var sp="Tanh",kr="Tile",ip="TopK",On="Transform",ap="Transpose",lp="Unique",cp="Unpack",up="UnsortedSegmentSum";var Ln="ZerosLike",Mn="Step",bo="FromPixels",Bn="RotateWithOffset",pp="_FusedMatMul",fp="FusedConv2D",mp="FusedDepthwiseConv2D";function bt(...r){S().getBool("IS_TEST")||S().getBool("PROD")||console.warn(...r)}function my(...r){S().getBool("IS_TEST")||S().getBool("PROD")||console.log(...r)}var Un=ho("kernelRegistry",()=>new Map),dy=ho("gradRegistry",()=>new Map);function Ar(r,e){let t=gp(r,e);return Un.get(t)}function ya(r){return dy.get(r)}function wa(r){let e=Un.entries(),t=[];for(;;){let{done:o,value:n}=e.next();if(o)break;let[s,i]=n,[a]=s.split("_");a===r&&t.push(i)}return t}function hp(r){let{kernelName:e,backendName:t}=r,o=gp(e,t);Un.has(o)&&bt(`The kernel '${e}' for backend '${t}' is already registered`),Un.set(o,r)}function gp(r,e){return`${e}_${r}`}var b={};xt(b,{arraysEqual:()=>xr,arraysEqualWithNull:()=>jC,assert:()=>T,assertNonNegativeIntegerDimensions:()=>Qe,assertNonNull:()=>Gt,assertShapesMatch:()=>jo,bytesFromStringArray:()=>fa,bytesPerElement:()=>br,checkConversionForErrors:()=>ua,clamp:()=>gr,computeStrides:()=>at,convertBackendValuesAndArrayBuffer:()=>ny,createScalarValue:()=>wy,createShuffledIndices:()=>QC,decodeString:()=>Or,distSquared:()=>qC,encodeString:()=>Pr,fetch:()=>vy,fingerPrint64:()=>yy,flatten:()=>Ft,getArrayFromDType:()=>Yo,getTypedArrayFromDType:()=>ry,hasEncodingLoss:()=>oy,hexToLong:()=>Co,indexToLoc:()=>ay,inferDtype:()=>kt,inferFromImplicitShape:()=>ey,isBoolean:()=>Ic,isFunction:()=>yr,isInt:()=>fo,isNumber:()=>Tc,isPromise:()=>Ht,isScalarShape:()=>XC,isString:()=>Cr,isTypedArray:()=>ge,isValidDtype:()=>pa,locToIndex:()=>iy,makeOnesTypedArray:()=>ma,makeZerosNestedTypedArray:()=>sy,makeZerosTypedArray:()=>Sr,nearestDivisor:()=>wr,nearestLargerEven:()=>zC,now:()=>Qt,parseAxisParam:()=>vc,randUniform:()=>KC,repeatedTry:()=>JC,rightPad:()=>zt,shuffle:()=>Sc,shuffleCombo:()=>GC,sizeFromShape:()=>oe,sizeToSquarishShape:()=>ZC,squeezeShape:()=>ty,sum:()=>HC,swap:()=>Xo,tanh:()=>YC,toNestedArray:()=>Wt,toTypedArray:()=>Dr});function Vn(r){return r instanceof Float32Array||r instanceof Int32Array||r instanceof Uint8Array||r instanceof Uint8ClampedArray}var Ta=WC(Ep());var Zt=Ta.default||Ta;function Co(r){return Zt.fromString(r,!0,16)}var Np=Co("c3a5c85c97cb3127"),Yt=Co("b492b66fbe98f273"),we=Co("9ae16a3b2f90404f");function Ia(r){return r.xor(r.shru(47))}function kp(r,e,t){let o=r.slice(e,e+t);return Zt.fromBytes(Array.from(o),!0,!0)}function Z(r,e){return kp(r,e,8)}function Rp(r,e){return kp(r,e,4)}function ce(r,e){return e===0?r:r.shru(e).or(r.shl(64-e))}function At(r,e,t=Co("9ddfea08eb382d69")){let o=r.xor(e).mul(t);o=o.xor(o.shru(47));let n=e.xor(o).mul(t);return n=n.xor(n.shru(47)),n=n.mul(t),n}function gy(r,e,t,o,n,s){n=n.add(r),s=ce(s.add(n).add(o),21);let i=n;return n=n.add(e),n=n.add(t),s=s.add(ce(n,44)),[n.add(o),s.add(i)]}function Gn(r,e,t,o){return gy(Z(r,e),Z(r,e+8),Z(r,e+16),Z(r,e+24),t,o)}function xy(r,e=r.length){if(e>=8){let t=we.add(e*2),o=Z(r,0).add(we),n=Z(r,e-8),s=ce(n,37).mul(t).add(o),i=ce(o,25).add(n).mul(t);return At(s,i,t)}if(e>=4){let t=we.add(e*2),o=Rp(r,0);return At(o.shl(3).add(e),Rp(r,e-4),t)}if(e>0){let t=r[0],o=r[e>>1],n=r[e-1],s=t+(o<<8),i=e+(n<<2);return Ia(we.mul(s).xor(Np.mul(i))).mul(we)}return we}function by(r,e=r.length){let t=we.add(e*2),o=Z(r,0).mul(Yt),n=Z(r,8),s=Z(r,e-8).mul(t),i=Z(r,e-16).mul(we);return At(ce(o.add(n),43).add(ce(s,30)).add(i),o.add(ce(n.add(we),18)).add(s),t)}function Cy(r,e=r.length){let t=we.add(e*2),o=Z(r,0).mul(we),n=Z(r,8),s=Z(r,e-8).mul(t),i=Z(r,e-16).mul(we),a=ce(o.add(n),43).add(ce(s,30)).add(i),l=At(a,o.add(ce(n.add(we),18)).add(s),t),c=Z(r,16).mul(t),u=Z(r,24),p=a.add(Z(r,e-32)).mul(t),f=l.add(Z(r,e-24)).mul(t);return At(ce(c.add(u),43).add(ce(p,30)).add(f),c.add(ce(u.add(o),18)).add(p),t)}function yy(r,e=r.length){let t=Zt.fromNumber(81,!0);if(e<=32)return e<=16?xy(r,e):by(r,e);if(e<=64)return Cy(r,e);let o=t,n=t.mul(Yt).add(113),s=Ia(n.mul(we).add(113)).mul(we),i=[Zt.UZERO,Zt.UZERO],a=[Zt.UZERO,Zt.UZERO];o=o.mul(we).add(Z(r,0));let l=0,c=(e-1>>6)*64,u=c+(e-1&63)-63;do o=ce(o.add(n).add(i[0]).add(Z(r,l+8)),37).mul(Yt),n=ce(n.add(i[1]).add(Z(r,l+48)),42).mul(Yt),o=o.xor(a[1]),n=n.add(i[0]).add(Z(r,l+40)),s=ce(s.add(a[0]),33).mul(Yt),i=Gn(r,l,i[1].mul(Yt),o.add(a[0])),a=Gn(r,l+32,s.add(a[1]),n.add(Z(r,l+16))),[s,o]=[o,s],l+=64;while(l!==c);let p=Yt.add(s.and(255).shl(1));return l=u,a[0]=a[0].add(e-1&63),i[0]=i[0].add(a[0]),a[0]=a[0].add(i[0]),o=ce(o.add(n).add(i[0]).add(Z(r,l+8)),37).mul(p),n=ce(n.add(i[1]).add(Z(r,l+48)),42).mul(p),o=o.xor(a[1].mul(9)),n=n.add(i[0].mul(9).add(Z(r,l+40))),s=ce(s.add(a[0]),33).mul(p),i=Gn(r,l,i[1].mul(p),o.add(a[0])),a=Gn(r,l+32,s.add(a[1]),n.add(Z(r,l+16))),[s,o]=[o,s],At(At(i[0],a[0],p).add(Ia(n).mul(Np)).add(s),At(i[1],a[1],p).add(o),p)}function wy(r,e){return e==="string"?Pr(r):Dr([r],e)}function Sy(r,e){return r instanceof Float32Array&&e==="float32"||r instanceof Int32Array&&e==="int32"||r instanceof Uint8Array&&e==="bool"}function Dr(r,e){if(e==="string")throw new Error("Cannot convert a string[] to a TypedArray");if(Array.isArray(r)&&(r=Ft(r)),S().getBool("DEBUG")&&ua(r,e),Sy(r,e))return r;if(e==null||e==="float32"||e==="complex64")return new Float32Array(r);if(e==="int32")return new Int32Array(r);if(e==="bool"){let t=new Uint8Array(r.length);for(let o=0;o<t.length;++o)Math.round(r[o])!==0&&(t[o]=1);return t}else throw new Error(`Unknown data type ${e}`)}function Qt(){return S().platform.now()}function vy(r,e){return S().platform.fetch(r,e)}function Pr(r,e="utf-8"){return e=e||"utf-8",S().platform.encode(r,e)}function Or(r,e="utf-8"){return e=e||"utf-8",S().platform.decode(r,e)}function ge(r){return S().platform.isTypedArray!=null?S().platform.isTypedArray(r):Vn(r)}function Ft(r,e=[],t=!1){if(e==null&&(e=[]),typeof r=="boolean"||typeof r=="number"||typeof r=="string"||Ht(r)||r==null||ge(r)&&t)e.push(r);else if(Array.isArray(r)||ge(r))for(let o=0;o<r.length;++o)Ft(r[o],e,t);else{let o=-1;for(let n of Object.keys(r))/^([1-9]+[0-9]*|0)$/.test(n)&&(o=Math.max(o,Number(n)));for(let n=0;n<=o;n++)Ft(r[n],e,t)}return e}var zn=class{constructor(e,t){this.backendTimer=e,this.logger=t,t==null&&(this.logger=new $a)}profileKernel(e,t,o){let n,s=()=>{n=o()},i,a=Qt();if(this.backendTimer.timerAvailable())i=this.backendTimer.time(s);else{s();for(let c of n)c.dataSync();i=Promise.resolve({kernelMs:Qt()-a})}if(S().getBool("CHECK_COMPUTATION_FOR_ERRORS"))for(let c=0;c<n.length;c++){let u=n[c];u.data().then(p=>{Iy(p,u.dtype,e)})}return{kernelName:e,outputs:n,inputs:t,timeMs:i.then(c=>c.kernelMs),extraInfo:i.then(c=>c.getExtraProfileInfo!=null?c.getExtraProfileInfo():"")}}logKernelProfile(e){let{kernelName:t,outputs:o,timeMs:n,inputs:s,extraInfo:i}=e;o.forEach(a=>{Promise.all([a.data(),n,i]).then(l=>{this.logger.logKernelProfile(t,a,l[0],l[1],s,l[2])})})}};function Iy(r,e,t){if(e!=="float32")return!1;for(let o=0;o<r.length;o++){let n=r[o];if(isNaN(n)||!isFinite(n))return console.warn(`Found ${n} in the result of '${t}'`),!0}return!1}var $a=class{logKernelProfile(e,t,o,n,s,i){let a=typeof n=="number"?zt(`${n}ms`,9):n.error,l=zt(e,25),c=t.rank,u=t.size,p=zt(t.shape.toString(),14),f="";for(let m in s){let d=s[m];if(d!=null){let x=d.shape||t.shape,h=x.length;f+=`${m}: ${h}D ${h>0?x:""} `}}console.log(`%c${l}	%c${a}	%c${c}D ${p}	%c${u}	%c${f}	%c${i}`,"font-weight:bold","color:red","color:blue","color: orange","color: green","color: steelblue")}};function Ap(r,e,t){let o={},n={};for(let l=0;l<e.length;l++)o[e[l].id]=!0;for(let l=0;l<r.length;l++){let c=r[l],u=c.inputs;for(let p in u){let f=u[p],m=!1;for(let d=0;d<e.length;d++)if(o[f.id]){c.outputs.forEach(x=>o[x.id]=!0),m=!0,n[c.id]=!0;break}if(m)break}}let s={};s[t.id]=!0;let i={};for(let l=r.length-1;l>=0;l--){let c=r[l],u=c.inputs;for(let p=0;p<c.outputs.length;p++)if(s[c.outputs[p].id]){for(let f in u)s[u[f].id]=!0,i[c.id]=!0;break}}let a=[];for(let l=0;l<r.length;l++){let c=r[l];if(n[c.id]&&i[c.id]){let u={};for(let f in c.inputs){let m=c.inputs[f];o[m.id]&&(u[f]=m)}let p=Object.assign({},c);p.inputs=u,p.outputs=c.outputs,a.push(p)}}return a}function Fp(r,e,t,o){for(let n=e.length-1;n>=0;n--){let s=e[n],i=[];if(s.outputs.forEach(l=>{let c=r[l.id];c!=null?i.push(c):i.push(null)}),s.gradient==null)throw new Error(`Cannot compute gradient: gradient function not found for ${s.kernelName}.`);let a=s.gradient(i);for(let l in s.inputs){if(!(l in a))throw new Error(`Cannot backprop through input ${l}. Available gradients found: ${Object.keys(a)}.`);let c=t(()=>a[l]());if(c.dtype!=="float32")throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input ${l} must have 'float32' dtype, but has '${c.dtype}'`);let u=s.inputs[l];if(!xr(c.shape,u.shape))throw new Error(`Error in gradient for op ${s.kernelName}. The gradient of input '${l}' has shape '${c.shape}', which does not match the shape of the input '${u.shape}'`);if(r[u.id]==null)r[u.id]=c;else{let p=r[u.id];r[u.id]=o(p,c),p.dispose()}}}}var _p=20,yo=3,Ea=7;function Dp(r,e,t,o){let n=at(e),s=Ty(r,e,t,n),i=e.length,a=Hn(r,e,t,n,s),l=["Tensor"];return o&&(l.push(`  dtype: ${t}`),l.push(`  rank: ${i}`),l.push(`  shape: [${e}]`),l.push("  values:")),l.push(a.map(c=>"    "+c).join(`
`)),l.join(`
`)}function Ty(r,e,t,o){let n=oe(e),s=o[o.length-1],i=new Array(s).fill(0),a=e.length,l=t==="complex64"?So(r):r;if(a>1)for(let c=0;c<n/s;c++){let u=c*s;for(let p=0;p<s;p++)i[p]=Math.max(i[p],wo(l[u+p],0,t).length)}return i}function wo(r,e,t){let o;return Array.isArray(r)?o=`${parseFloat(r[0].toFixed(Ea))} + ${parseFloat(r[1].toFixed(Ea))}j`:Cr(r)?o=`'${r}'`:t==="bool"?o=Pp(r):o=parseFloat(r.toFixed(Ea)).toString(),zt(o,e)}function Pp(r){return r===0?"false":"true"}function Hn(r,e,t,o,n,s=!0){let i=t==="complex64"?2:1,a=e[0],l=e.length;if(l===0){if(t==="complex64"){let x=So(r);return[wo(x[0],0,t)]}return t==="bool"?[Pp(r[0])]:[r[0].toString()]}if(l===1){if(a>_p){let h=yo*i,g=Array.from(r.slice(0,h)),C=Array.from(r.slice((a-yo)*i,a*i));return t==="complex64"&&(g=So(g),C=So(C)),["["+g.map((w,v)=>wo(w,n[v],t)).join(", ")+", ..., "+C.map((w,v)=>wo(w,n[a-yo+v],t)).join(", ")+"]"]}return["["+(t==="complex64"?So(r):Array.from(r)).map((h,g)=>wo(h,n[g],t)).join(", ")+"]"]}let c=e.slice(1),u=o.slice(1),p=o[0]*i,f=[];if(a>_p){for(let x=0;x<yo;x++){let h=x*p,g=h+p;f.push(...Hn(r.slice(h,g),c,t,u,n,!1))}f.push("...");for(let x=a-yo;x<a;x++){let h=x*p,g=h+p;f.push(...Hn(r.slice(h,g),c,t,u,n,x===a-1))}}else for(let x=0;x<a;x++){let h=x*p,g=h+p;f.push(...Hn(r.slice(h,g),c,t,u,n,x===a-1))}let m=l===2?",":"";f[0]="["+(a>0?f[0]+m:"");for(let x=1;x<f.length-1;x++)f[x]=" "+f[x]+m;let d=`,
`;for(let x=2;x<l;x++)d+=`
`;return f[f.length-1]=" "+f[f.length-1]+"]"+(s?"":d),f}function So(r){let e=[];for(let t=0;t<r.length;t+=2)e.push([r[t],r[t+1]]);return e}var lt=class{constructor(e,t,o){if(this.dtype=t,this.shape=e.slice(),this.size=oe(e),o!=null){let n=o.length;T(n===this.size,()=>`Length of values '${n}' does not match the size inferred by the shape '${this.size}'.`)}if(t==="complex64")throw new Error("complex64 dtype TensorBuffers are not supported. Please create a TensorBuffer for the real and imaginary parts separately and call tf.complex(real, imag).");this.values=o||Yo(t,this.size),this.strides=at(e)}set(e,...t){t.length===0&&(t=[0]),T(t.length===this.rank,()=>`The number of provided coordinates (${t.length}) must match the rank (${this.rank})`);let o=this.locToIndex(t);this.values[o]=e}get(...e){e.length===0&&(e=[0]);let t=0;for(let n of e){if(n<0||n>=this.shape[t]){let s=`Requested out of range element at ${e}.   Buffer shape=${this.shape}`;throw new Error(s)}t++}let o=e[e.length-1];for(let n=0;n<e.length-1;++n)o+=this.strides[n]*e[n];return this.values[o]}locToIndex(e){if(this.rank===0)return 0;if(this.rank===1)return e[0];let t=e[e.length-1];for(let o=0;o<e.length-1;++o)t+=this.strides[o]*e[o];return t}indexToLoc(e){if(this.rank===0)return[];if(this.rank===1)return[e];let t=new Array(this.shape.length);for(let o=0;o<t.length-1;++o)t[o]=Math.floor(e/this.strides[o]),e-=t[o]*this.strides[o];return t[t.length-1]=e,t}get rank(){return this.shape.length}toTensor(){return et().makeTensor(this.values,this.shape,this.dtype)}},et=null,Lr=null,$y=null;function Op(r){et=r}function Lp(r){Lr=r}function Mp(r){$y=r}var ie=class{constructor(e,t,o,n){this.kept=!1,this.isDisposedInternal=!1,this.shape=e.slice(),this.dtype=t||"float32",this.size=oe(e),this.strides=at(e),this.dataId=o,this.id=n,this.rankType=this.rank<5?this.rank.toString():"higher"}get rank(){return this.shape.length}async buffer(){let e=await this.data();return Lr.buffer(this.shape,this.dtype,e)}bufferSync(){return Lr.buffer(this.shape,this.dtype,this.dataSync())}async array(){let e=await this.data();return Wt(this.shape,e,this.dtype==="complex64")}arraySync(){return Wt(this.shape,this.dataSync(),this.dtype==="complex64")}async data(){this.throwIfDisposed();let e=et().read(this.dataId);if(this.dtype==="string"){let t=await e;try{return t.map(o=>Or(o))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}}return e}dataToGPU(e){return this.throwIfDisposed(),et().readToGPU(this.dataId,e)}dataSync(){this.throwIfDisposed();let e=et().readSync(this.dataId);if(this.dtype==="string")try{return e.map(t=>Or(t))}catch{throw new Error("Failed to decode the string bytes into utf-8. To get the original bytes, call tensor.bytes().")}return e}async bytes(){this.throwIfDisposed();let e=await et().read(this.dataId);return this.dtype==="string"?e:new Uint8Array(e.buffer)}dispose(){this.isDisposed||(this.kerasMask&&this.kerasMask.dispose(),et().disposeTensor(this),this.isDisposedInternal=!0)}get isDisposed(){return this.isDisposedInternal}throwIfDisposed(){if(this.isDisposed)throw new Error("Tensor is disposed.")}print(e=!1){return Lr.print(this,e)}clone(){return this.throwIfDisposed(),Lr.clone(this)}toString(e=!1){let t=this.dataSync();return Dp(t,this.shape,this.dtype,e)}cast(e){return this.throwIfDisposed(),Lr.cast(this,e)}variable(e=!0,t,o){return this.throwIfDisposed(),et().makeVariable(this,e,t,o)}};Object.defineProperty(ie,Symbol.hasInstance,{value:r=>!!r&&r.data!=null&&r.dataSync!=null&&r.throwIfDisposed!=null});function Ra(){return ho("Tensor",()=>ie)}Ra();var Ct=class extends ie{constructor(e,t,o,n){super(e.shape,e.dtype,e.dataId,n),this.trainable=t,this.name=o}assign(e){if(e.dtype!==this.dtype)throw new Error(`dtype of the new value (${e.dtype}) and previous value (${this.dtype}) must match`);if(!xr(e.shape,this.shape))throw new Error(`shape of the new value (${e.shape}) and previous value (${this.shape}) must match`);et().disposeTensor(this),this.dataId=e.dataId,et().incRef(this,null)}dispose(){et().disposeVariable(this),this.isDisposedInternal=!0}};Object.defineProperty(Ct,Symbol.hasInstance,{value:r=>r instanceof ie&&r.assign!=null&&r.assign instanceof Function});var Na;(function(r){r.R0="R0",r.R1="R1",r.R2="R2",r.R3="R3",r.R4="R4",r.R5="R5",r.R6="R6"})(Na||(Na={}));var ka;(function(r){r.float32="float32",r.int32="int32",r.bool="int32",r.complex64="complex64"})(ka||(ka={}));var Aa;(function(r){r.float32="float32",r.int32="int32",r.bool="bool",r.complex64="complex64"})(Aa||(Aa={}));var Fa;(function(r){r.float32="float32",r.int32="float32",r.bool="float32",r.complex64="complex64"})(Fa||(Fa={}));var _a;(function(r){r.float32="complex64",r.int32="complex64",r.bool="complex64",r.complex64="complex64"})(_a||(_a={}));var Ey={float32:Fa,int32:ka,bool:Aa,complex64:_a};function xe(r,e){if(r==="string"||e==="string"){if(r==="string"&&e==="string")return"string";throw new Error(`Can not upcast ${r} with ${e}`)}return Ey[r][e]}function Jt(r){return xe(r,"int32")}function Kn(r){return r!=null&&typeof r=="object"&&"texture"in r&&r.texture instanceof WebGLTexture}function qn(r){return typeof GPUBuffer<"u"&&r!=null&&typeof r=="object"&&"buffer"in r&&r.buffer instanceof GPUBuffer}function me(r,e){if(r.dtype===e.dtype)return[r,e];let t=xe(r.dtype,e.dtype);return[r.cast(t),e.cast(t)]}function Xn(r){let e=[];return Bp(r,e,new Set),e}function Bp(r,e,t){if(r==null)return;if(r instanceof ie){e.push(r);return}if(!Ry(r))return;let o=r;for(let n in o){let s=o[n];t.has(s)||(t.add(s),Bp(s,e,t))}}function Ry(r){return Array.isArray(r)||typeof r=="object"}function Da(r){return r.kernelName!=null}var jn=class{constructor(){this.registeredVariables={},this.nextTapeNodeId=0,this.numBytes=0,this.numTensors=0,this.numStringTensors=0,this.numDataBuffers=0,this.gradientDepth=0,this.kernelDepth=0,this.scopeStack=[],this.numDataMovesStack=[],this.nextScopeId=0,this.tensorInfo=new WeakMap,this.profiling=!1,this.activeProfile={newBytes:0,newTensors:0,peakBytes:0,kernels:[],result:null,get kernelNames(){return Array.from(new Set(this.kernels.map(e=>e.name)))}}}dispose(){for(let e in this.registeredVariables)this.registeredVariables[e].dispose()}},vo=class r{constructor(e){this.ENV=e,this.registry={},this.registryFactory={},this.pendingBackendInitId=0,this.state=new jn}async ready(){if(this.pendingBackendInit!=null)return this.pendingBackendInit.then(()=>{});if(this.backendInstance!=null)return;let e=this.getSortedBackends();for(let t=0;t<e.length;t++){let o=e[t];if(await this.initializeBackend(o).success){await this.setBackend(o);return}}throw new Error("Could not initialize any backends, all backend initializations failed.")}get backend(){if(this.pendingBackendInit!=null)throw new Error(`Backend '${this.backendName}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);if(this.backendInstance==null){let{name:e,asyncInit:t}=this.initializeBackendsAndReturnBest();if(t)throw new Error(`The highest priority backend '${e}' has not yet been initialized. Make sure to await tf.ready() or await tf.setBackend() before calling other methods`);this.setBackend(e)}return this.backendInstance}backendNames(){return Object.keys(this.registryFactory)}findBackend(e){if(!(e in this.registry))if(e in this.registryFactory){let{asyncInit:t}=this.initializeBackend(e);if(t)return null}else return null;return this.registry[e]}findBackendFactory(e){return e in this.registryFactory?this.registryFactory[e].factory:null}registerBackend(e,t,o=1){return e in this.registryFactory?(bt(`${e} backend was already registered. Reusing existing backend factory.`),!1):(this.registryFactory[e]={factory:t,priority:o},!0)}async setBackend(e){if(this.registryFactory[e]==null)throw new Error(`Backend name '${e}' not found in registry`);if(this.backendName=e,this.registry[e]==null){this.backendInstance=null;let{success:t,asyncInit:o}=this.initializeBackend(e);if(!(o?await t:t))return!1}return this.backendInstance=this.registry[e],this.setupRegisteredKernels(),this.profiler=new zn(this.backendInstance),!0}setupRegisteredKernels(){wa(this.backendName).forEach(t=>{t.setupFunc!=null&&t.setupFunc(this.backendInstance)})}disposeRegisteredKernels(e){wa(e).forEach(o=>{o.disposeFunc!=null&&o.disposeFunc(this.registry[e])})}initializeBackend(e){let t=this.registryFactory[e];if(t==null)throw new Error(`Cannot initialize backend ${e}, no registration found.`);try{let o=t.factory();if(o&&!(o instanceof Vt)&&typeof o.then=="function"){let n=++this.pendingBackendInitId,s=o.then(i=>n<this.pendingBackendInitId?!1:(this.registry[e]=i,this.pendingBackendInit=null,!0)).catch(i=>(n<this.pendingBackendInitId||(this.pendingBackendInit=null,bt(`Initialization of backend ${e} failed`),bt(i.stack||i.message)),!1));return this.pendingBackendInit=s,{success:s,asyncInit:!0}}else return this.registry[e]=o,{success:!0,asyncInit:!1}}catch(o){return bt(`Initialization of backend ${e} failed`),bt(o.stack||o.message),{success:!1,asyncInit:!1}}}removeBackend(e){if(!(e in this.registryFactory))throw new Error(`${e} backend not found in registry`);this.backendName===e&&this.pendingBackendInit!=null&&this.pendingBackendInitId++,e in this.registry&&(this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e]),delete this.registryFactory[e],this.backendName===e&&(this.pendingBackendInit=null,this.backendName=null,this.backendInstance=null)}getSortedBackends(){if(Object.keys(this.registryFactory).length===0)throw new Error("No backend found in registry.");return Object.keys(this.registryFactory).sort((e,t)=>this.registryFactory[t].priority-this.registryFactory[e].priority)}initializeBackendsAndReturnBest(){let e=this.getSortedBackends();for(let t=0;t<e.length;t++){let o=e[t],{success:n,asyncInit:s}=this.initializeBackend(o);if(s||n)return{name:o,asyncInit:s}}throw new Error("Could not initialize any backends, all backend initializations failed.")}moveData(e,t){let o=this.state.tensorInfo.get(t),n=o.backend,s=this.readSync(t),i=n.refCount(t);n.disposeData(t,!0),o.backend=e,e.move(t,s,o.shape,o.dtype,i),this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack[this.state.numDataMovesStack.length-1]++}tidy(e,t){let o=null;if(t==null){if(typeof e!="function")throw new Error("Please provide a function to tidy()");t=e}else{if(typeof e!="string"&&!(e instanceof String))throw new Error("When calling with two arguments, the first argument to tidy() must be a string");if(typeof t!="function")throw new Error("When calling with two arguments, the 2nd argument to tidy() must be a function");o=e}let n;return this.scopedRun(()=>this.startScope(o),()=>this.endScope(n),()=>(n=t(),n instanceof Promise&&console.error("Cannot return a Promise inside of tidy."),n))}scopedRun(e,t,o){e();try{let n=o();return t(),n}catch(n){throw t(),n}}nextTensorId(){return r.nextTensorId++}nextVariableId(){return r.nextVariableId++}clone(e){let t=I.runKernel(qt,{x:e}),o={x:e},n=i=>({x:()=>{let a="float32",l={x:i},c={dtype:a};return I.runKernel(Kt,l,c)}}),s=[];return this.addTapeNode(this.state.activeScope.name,o,[t],n,s,{}),t}runKernel(e,t,o){if(this.backendName==null&&this.backend,!(Ar(e,this.backendName)!=null))throw new Error(`Kernel '${e}' not registered for backend '${this.backendName}'`);return this.runKernelFunc({kernelName:e,inputs:t,attrs:o})}shouldCheckForMemLeaks(){return this.ENV.getBool("IS_TEST")}checkKernelForMemLeak(e,t,o){let n=this.backend.numDataIds(),s=0;o.forEach(l=>{s+=l.dtype==="complex64"?3:1});let i=this.state.numDataMovesStack[this.state.numDataMovesStack.length-1],a=n-t-s-i;if(a>0)throw new Error(`Backend '${this.backendName}' has an internal memory leak (${a} data ids) after running '${e}'`)}runKernelFunc(e){let t,o=[],n=this.isTapeOn(),s=this.state.numBytes,i=this.state.numTensors;this.shouldCheckForMemLeaks()&&this.state.numDataMovesStack.push(0);let a;this.backendName==null&&this.backend;let l,c=Da(e)?e.kernelName:this.state.activeScope!=null?this.state.activeScope.name:"";if(Da(e)){let{kernelName:d,inputs:x,attrs:h}=e;this.backendName==null&&this.backend;let g=Ar(d,this.backendName);T(g!=null,()=>`Cannot find registered kernel '${d}' for backend '${this.backendName}'`),a=()=>{let C=this.backend.numDataIds();l=g.kernelFunc({inputs:x,attrs:h,backend:this.backend});let w=Array.isArray(l)?l:[l];this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(d,C,w);let v=w.map($=>$.rank!=null?$:this.makeTensorFromTensorInfo($));if(n){let $=this.getTensorsForGradient(d,x,v);o=this.saveTensorsForBackwardMode($)}return v}}else{let{forwardFunc:d}=e,x=h=>{n&&(o=h.map(g=>this.keep(this.clone(g))))};a=()=>{let h=this.backend.numDataIds();l=this.tidy(()=>d(this.backend,x));let g=Array.isArray(l)?l:[l];return this.shouldCheckForMemLeaks()&&this.checkKernelForMemLeak(c,h,g),g}}let{inputs:u,attrs:p}=e,f=Da(e)?null:e.backwardsFunc,m;return this.scopedRun(()=>this.state.kernelDepth++,()=>this.state.kernelDepth--,()=>{!this.ENV.getBool("DEBUG")&&!this.state.profiling?t=a():(m=this.profiler.profileKernel(c,u,()=>a()),this.ENV.getBool("DEBUG")&&this.profiler.logKernelProfile(m),t=m.outputs)}),n&&this.addTapeNode(c,u,t,f,o,p),this.state.profiling&&this.state.activeProfile.kernels.push({name:c,bytesAdded:this.state.numBytes-s,totalBytesSnapshot:this.state.numBytes,tensorsAdded:this.state.numTensors-i,totalTensorsSnapshot:this.state.numTensors,inputShapes:Object.keys(u).map(d=>u[d]!=null?u[d].shape:null),outputShapes:t.map(d=>d.shape),kernelTimeMs:m.timeMs,extraInfo:m.extraInfo}),Array.isArray(l)?t:t[0]}saveTensorsForBackwardMode(e){return e.map(o=>this.keep(this.clone(o)))}getTensorsForGradient(e,t,o){let n=ya(e);if(n!=null){let s=n.inputsToSave||[],i=n.outputsToSave||[],a;n.saveAllInputs?(T(Array.isArray(t),()=>"saveAllInputs is true, expected inputs to be an array."),a=Object.keys(t).map(c=>t[c])):a=s.map(c=>t[c]);let l=o.filter((c,u)=>i[u]);return a.concat(l)}return[]}makeTensor(e,t,o,n){if(e==null)throw new Error("Values passed to engine.makeTensor() are null");o=o||"float32",n=n||this.backend;let s=e;o==="string"&&Cr(e[0])&&(s=e.map(l=>Pr(l)));let i=n.write(s,t,o),a=new ie(t,o,i,this.nextTensorId());if(this.trackTensor(a,n),o==="string"){let l=this.state.tensorInfo.get(i),c=fa(s);this.state.numBytes+=c-l.bytes,l.bytes=c}return a}makeTensorFromDataId(e,t,o,n){o=o||"float32";let s={dataId:e,shape:t,dtype:o};return this.makeTensorFromTensorInfo(s,n)}makeTensorFromTensorInfo(e,t){let{dataId:o,shape:n,dtype:s}=e,i=new ie(n,s,o,this.nextTensorId());return this.trackTensor(i,t),i}makeVariable(e,t=!0,o,n){o=o||this.nextVariableId().toString(),n!=null&&n!==e.dtype&&(e=e.cast(n));let s=new Ct(e,t,o,this.nextTensorId());if(this.state.registeredVariables[s.name]!=null)throw new Error(`Variable with name ${s.name} was already registered`);return this.state.registeredVariables[s.name]=s,this.incRef(s,this.backend),s}trackTensor(e,t){this.state.numTensors++,e.dtype==="string"&&this.state.numStringTensors++;let o=0;e.dtype!=="complex64"&&e.dtype!=="string"&&(o=e.size*br(e.dtype)),this.state.numBytes+=o,this.state.tensorInfo.has(e.dataId)||(this.state.numDataBuffers++,this.state.tensorInfo.set(e.dataId,{backend:t||this.backend,dtype:e.dtype,shape:e.shape,bytes:o})),e instanceof Ct||this.track(e)}incRef(e,t){this.trackTensor(e,t),this.backend.incRef(e.dataId)}removeDataId(e,t){this.state.tensorInfo.has(e)&&this.state.tensorInfo.get(e).backend===t&&(this.state.tensorInfo.delete(e),this.state.numDataBuffers--)}disposeTensor(e){if(!this.state.tensorInfo.has(e.dataId))return;let t=this.state.tensorInfo.get(e.dataId);if(this.state.numTensors--,e.dtype==="string"&&(this.state.numStringTensors--,this.state.numBytes-=t.bytes),e.dtype!=="complex64"&&e.dtype!=="string"){let o=e.size*br(e.dtype);this.state.numBytes-=o}t.backend.disposeData(e.dataId)&&this.removeDataId(e.dataId,t.backend)}disposeVariables(){for(let e in this.state.registeredVariables){let t=this.state.registeredVariables[e];this.disposeVariable(t)}}disposeVariable(e){this.disposeTensor(e),this.state.registeredVariables[e.name]!=null&&delete this.state.registeredVariables[e.name]}memory(){let e=this.backend.memory();return e.numTensors=this.state.numTensors,e.numDataBuffers=this.state.numDataBuffers,e.numBytes=this.state.numBytes,this.state.numStringTensors>0&&(e.unreliable=!0,e.reasons==null&&(e.reasons=[]),e.reasons.push("Memory usage by string tensors is approximate (2 bytes per character)")),e}async profile(e){this.state.profiling=!0;let t=this.state.numBytes,o=this.state.numTensors;this.state.activeProfile.kernels=[],this.state.activeProfile.result=await e(),this.state.profiling=!1,this.state.activeProfile.peakBytes=Math.max(...this.state.activeProfile.kernels.map(n=>n.totalBytesSnapshot)),this.state.activeProfile.newBytes=this.state.numBytes-t,this.state.activeProfile.newTensors=this.state.numTensors-o;for(let n of this.state.activeProfile.kernels)n.kernelTimeMs=await n.kernelTimeMs,n.extraInfo=await n.extraInfo;return this.state.activeProfile}isTapeOn(){return this.state.gradientDepth>0&&this.state.kernelDepth===0}addTapeNode(e,t,o,n,s,i){let a={id:this.state.nextTapeNodeId++,kernelName:e,inputs:t,outputs:o,saved:s},l=ya(e);l!=null&&(n=l.gradFunc),n!=null&&(a.gradient=c=>(c=c.map((u,p)=>{if(u==null){let f=o[p],m=Sr(f.size,f.dtype);return this.makeTensor(m,f.shape,f.dtype)}return u}),n(c.length>1?c:c[0],s,i))),this.state.activeTape.push(a)}keep(e){return e.kept=!0,e}startTape(){this.state.gradientDepth===0&&(this.state.activeTape=[]),this.state.gradientDepth++}endTape(){this.state.gradientDepth--}startScope(e){let t={track:[],name:"unnamed scope",id:this.state.nextScopeId++};e&&(t.name=e),this.state.scopeStack.push(t),this.state.activeScope=t}endScope(e){let t=Xn(e),o=new Set(t.map(s=>s.id));for(let s=0;s<this.state.activeScope.track.length;s++){let i=this.state.activeScope.track[s];!i.kept&&!o.has(i.id)&&i.dispose()}let n=this.state.scopeStack.pop();this.state.activeScope=this.state.scopeStack.length===0?null:this.state.scopeStack[this.state.scopeStack.length-1],t.forEach(s=>{!s.kept&&s.scopeId===n.id&&this.track(s)})}gradients(e,t,o,n=!1){if(T(t.length>0,()=>"gradients() received an empty list of xs."),o!=null&&o.dtype!=="float32")throw new Error(`dy must have 'float32' dtype, but has '${o.dtype}'`);let s=this.scopedRun(()=>this.startTape(),()=>this.endTape(),()=>this.tidy("forward",e));T(s instanceof ie,()=>"The result y returned by f() must be a tensor.");let i=Ap(this.state.activeTape,t,s);if(!n&&i.length===0&&t.length>0)throw new Error("Cannot compute gradient of y=f(x) with respect to x. Make sure that the f you passed encloses all operations that lead from x to y.");return this.tidy("backward",()=>{let a={};a[s.id]=o??Ny(s.shape),Fp(a,i,c=>this.tidy(c),ky);let l=t.map(c=>a[c.id]);return this.state.gradientDepth===0&&(this.state.activeTape.forEach(c=>{for(let u of c.saved)u.dispose()}),this.state.activeTape=null),{value:s,grads:l}})}customGrad(e){return T(yr(e),()=>"The f passed in customGrad(f) must be a function."),(...t)=>{T(t.every(a=>a instanceof ie),()=>"The args passed in customGrad(f)(x1, x2,...) must all be tensors");let o,n={};t.forEach((a,l)=>{n[l]=a});let s=(a,l)=>(o=e(...t,l),T(o.value instanceof ie,()=>"The function f passed in customGrad(f) must return an object where `obj.value` is a tensor"),T(yr(o.gradFunc),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function."),o.value),i=(a,l)=>{let c=o.gradFunc(a,l),u=Array.isArray(c)?c:[c];T(u.length===t.length,()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns the same number of tensors as inputs passed to f(...)."),T(u.every(f=>f instanceof ie),()=>"The function f passed in customGrad(f) must return an object where `obj.gradFunc` is a function that returns a list of only tensors.");let p={};return u.forEach((f,m)=>{p[m]=()=>f}),p};return this.runKernelFunc({forwardFunc:s,backwardsFunc:i,inputs:n})}}readSync(e){return this.state.tensorInfo.get(e).backend.readSync(e)}read(e){return this.state.tensorInfo.get(e).backend.read(e)}readToGPU(e,t){return this.state.tensorInfo.get(e).backend.readToGPU(e,t)}async time(e){let t=Qt(),o=await this.backend.time(e);return o.wallMs=Qt()-t,o}track(e){return this.state.activeScope!=null&&(e.scopeId=this.state.activeScope.id,this.state.activeScope.track.push(e)),e}get registeredVariables(){return this.state.registeredVariables}reset(){this.pendingBackendInitId++,this.state.dispose(),this.ENV.reset(),this.state=new jn;for(let e in this.registry)this.disposeRegisteredKernels(e),this.registry[e].dispose(),delete this.registry[e];this.backendName=null,this.backendInstance=null,this.pendingBackendInit=null}};vo.nextTensorId=0;vo.nextVariableId=0;function Ny(r){let e=ma(oe(r),"float32");return I.makeTensor(e,r,"float32")}function Pa(){let r=ga();if(r._tfengine==null){let e=new mo(r);r._tfengine=new vo(e)}return Rc(r._tfengine.ENV),Op(()=>r._tfengine),r._tfengine}var I=Pa();function ky(r,e){let t={a:r,b:e};return I.runKernel("Add",t)}var _t={};xt(_t,{isBrowser:()=>La,isMobile:()=>_y,mockIsMobile:()=>Fy});function Ay(){return typeof navigator<"u"&&navigator!=null}var Oa;function Fy(r){Oa=r}function _y(r){if(Oa!==void 0)return Oa;if(r||Ay()){if(r||(r=navigator),r.product==="ReactNative")return!0;let e=r.userAgent||r.vendor||(typeof window<"u"?window.opera:"");if(!e){let t=r;return t.userAgentData&&t.userAgentData.mobile}return/(android|bb\d+|meego).+mobile|avantgo|bada\/|blackberry|blazer|compal|elaine|fennec|hiptop|iemobile|ip(hone|od)|iris|kindle|lge |maemo|midp|mmp|mobile.+firefox|netfront|opera m(ob|in)i|palm( os)?|phone|p(ixi|re)\/|plucker|pocket|psp|series(4|6)0|symbian|treo|up\.(browser|link)|vodafone|wap|windows ce|xda|xiino/i.test(e)||/1207|6310|6590|3gso|4thp|50[1-6]i|770s|802s|a wa|abac|ac(er|oo|s\-)|ai(ko|rn)|al(av|ca|co)|amoi|an(ex|ny|yw)|aptu|ar(ch|go)|as(te|us)|attw|au(di|\-m|r |s )|avan|be(ck|ll|nq)|bi(lb|rd)|bl(ac|az)|br(e|v)w|bumb|bw\-(n|u)|c55\/|capi|ccwa|cdm\-|cell|chtm|cldc|cmd\-|co(mp|nd)|craw|da(it|ll|ng)|dbte|dc\-s|devi|dica|dmob|do(c|p)o|ds(12|\-d)|el(49|ai)|em(l2|ul)|er(ic|k0)|esl8|ez([4-7]0|os|wa|ze)|fetc|fly(\-|_)|g1 u|g560|gene|gf\-5|g\-mo|go(\.w|od)|gr(ad|un)|haie|hcit|hd\-(m|p|t)|hei\-|hi(pt|ta)|hp( i|ip)|hs\-c|ht(c(\-| |_|a|g|p|s|t)|tp)|hu(aw|tc)|i\-(20|go|ma)|i230|iac( |\-|\/)|ibro|idea|ig01|ikom|im1k|inno|ipaq|iris|ja(t|v)a|jbro|jemu|jigs|kddi|keji|kgt( |\/)|klon|kpt |kwc\-|kyo(c|k)|le(no|xi)|lg( g|\/(k|l|u)|50|54|\-[a-w])|libw|lynx|m1\-w|m3ga|m50\/|ma(te|ui|xo)|mc(01|21|ca)|m\-cr|me(rc|ri)|mi(o8|oa|ts)|mmef|mo(01|02|bi|de|do|t(\-| |o|v)|zz)|mt(50|p1|v )|mwbp|mywa|n10[0-2]|n20[2-3]|n30(0|2)|n50(0|2|5)|n7(0(0|1)|10)|ne((c|m)\-|on|tf|wf|wg|wt)|nok(6|i)|nzph|o2im|op(ti|wv)|oran|owg1|p800|pan(a|d|t)|pdxg|pg(13|\-([1-8]|c))|phil|pire|pl(ay|uc)|pn\-2|po(ck|rt|se)|prox|psio|pt\-g|qa\-a|qc(07|12|21|32|60|\-[2-7]|i\-)|qtek|r380|r600|raks|rim9|ro(ve|zo)|s55\/|sa(ge|ma|mm|ms|ny|va)|sc(01|h\-|oo|p\-)|sdk\/|se(c(\-|0|1)|47|mc|nd|ri)|sgh\-|shar|sie(\-|m)|sk\-0|sl(45|id)|sm(al|ar|b3|it|t5)|so(ft|ny)|sp(01|h\-|v\-|v )|sy(01|mb)|t2(18|50)|t6(00|10|18)|ta(gt|lk)|tcl\-|tdg\-|tel(i|m)|tim\-|t\-mo|to(pl|sh)|ts(70|m\-|m3|m5)|tx\-9|up(\.b|g1|si)|utst|v400|v750|veri|vi(rg|te)|vk(40|5[0-3]|\-v)|vm40|voda|vulc|vx(52|53|60|61|70|80|81|83|85|98)|w3c(\-| )|webc|whit|wi(g |nc|nw)|wmlb|wonu|x700|yas\-|your|zeto|zte\-/i.test(e.substr(0,4))}return!1}function La(){return typeof window<"u"&&window.document!=null||typeof WorkerGlobalScope<"u"}var Ie=S();Ie.registerFlag("DEBUG",()=>!1,r=>{r&&console.warn("Debugging mode is ON. The output of every math call will be downloaded to CPU and checked for NaNs. This significantly impacts performance.")});Ie.registerFlag("IS_BROWSER",()=>La());Ie.registerFlag("IS_NODE",()=>typeof process<"u"&&typeof process.versions<"u"&&typeof process.versions.node<"u");Ie.registerFlag("IS_CHROME",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Chrome/.test(navigator.userAgent)&&/Google Inc/.test(navigator.vendor));Ie.registerFlag("IS_SAFARI",()=>typeof navigator<"u"&&navigator!=null&&navigator.userAgent!=null&&/Safari/.test(navigator.userAgent)&&/Apple/.test(navigator.vendor));Ie.registerFlag("PROD",()=>!1);Ie.registerFlag("TENSORLIKE_CHECK_SHAPE_CONSISTENCY",()=>Ie.getBool("DEBUG"));Ie.registerFlag("DEPRECATION_WARNINGS_ENABLED",()=>!0);Ie.registerFlag("IS_TEST",()=>!1);Ie.registerFlag("CHECK_COMPUTATION_FOR_ERRORS",()=>Ie.getBool("DEBUG"));Ie.registerFlag("WRAP_TO_IMAGEBITMAP",()=>!1);Ie.registerFlag("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU",()=>!1);Ie.registerFlag("USE_SETTIMEOUTCUSTOM",()=>!1);function yt(r,e){let t=r;if(ge(r))return e==="string"?[]:[r.length];if(Kn(r)){let n=r.channels||"RGBA";return[r.height,r.width*n.length]}else if(qn(r))return[r.buffer.size/(e==null?4:br(e))];if(!Array.isArray(r))return[];let o=[];for(;Array.isArray(t)||ge(t)&&e!=="string";)o.push(t.length),t=t[0];return Array.isArray(r)&&S().getBool("TENSORLIKE_CHECK_SHAPE_CONSISTENCY")&&Vp(r,o,[]),o}function Vp(r,e,t){if(t=t||[],!Array.isArray(r)&&!ge(r)){T(e.length===0,()=>`Element arr[${t.join("][")}] is a primitive, but should be an array/TypedArray of ${e[0]} elements`);return}T(e.length>0,()=>`Element arr[${t.join("][")}] should be a primitive, but is an array of ${r.length} elements`),T(r.length===e[0],()=>`Element arr[${t.join("][")}] should have ${e[0]} elements, but has ${r.length} elements`);let o=e.slice(1);for(let n=0;n<r.length;++n)Vp(r[n],o,t.concat(n))}function Up(r,e,t,o){if(r!=="string_or_numeric"){if(r==null)throw new Error("Expected dtype cannot be null.");if(r!=="numeric"&&r!==e||r==="numeric"&&e==="string")throw new Error(`Argument '${t}' passed to '${o}' must be ${r} tensor, but got ${e} tensor`)}}function E(r,e,t,o="numeric"){if(r instanceof Ra())return Up(o,r.dtype,e,t),r;let n=kt(r);if(n!=="string"&&["bool","int32","float32"].indexOf(o)>=0&&(n=o),Up(o,n,e,t),r==null||!ge(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string"){let l=r==null?"null":r.constructor.name;throw new Error(`Argument '${e}' passed to '${t}' must be a Tensor or TensorLike, but got '${l}'`)}let s=yt(r,n);!ge(r)&&!Array.isArray(r)&&(r=[r]);let a=n!=="string"?Dr(r,n):Ft(r,[],!0);return I.makeTensor(a,s,n)}function Wp(r,e,t,o="numeric"){if(!Array.isArray(r))throw new Error(`Argument ${e} passed to ${t} must be a \`Tensor[]\` or \`TensorLike[]\``);return r.map((s,i)=>E(s,`${e}[${i}]`,t,o))}var Dy="__op";function N(r){let e=Object.keys(r);if(e.length!==1)throw new Error(`Please provide an object with a single key (operation name) mapping to a function. Got an object with ${e.length} keys.`);let t=e[0],o=r[t];t.endsWith("_")&&(t=t.substring(0,t.length-1)),t=t+Dy;let n=(...s)=>{I.startScope(t);try{let i=o(...s);return Ht(i)&&console.error("Cannot return a Promise inside of tidy."),I.endScope(i),i}catch(i){throw I.endScope(null),i}};return Object.defineProperty(n,"name",{value:t,configurable:!0}),n}function Py(r,e){let t=E(r,"real","complex"),o=E(e,"imag","complex");jo(t.shape,o.shape,`real and imag shapes, ${t.shape} and ${o.shape}, must match in call to tf.complex().`);let n={real:t,imag:o};return I.runKernel(go,n)}var Gp=N({complex_:Py});function ct(r,e,t,o){if(o==null)o=kt(r);else if(o==="complex64")throw new Error("Cannot construct a complex64 tensor directly. Please use tf.complex(real, imag).");if(qn(r)||Kn(r)){if(o!=="float32"&&o!=="int32")throw new Error(`Creating tensor from GPU data only supports 'float32'|'int32' dtype, while the dtype is ${o}.`);return I.backend.createTensorFromGPUData(r,e||t,o)}if(!ge(r)&&!Array.isArray(r)&&typeof r!="number"&&typeof r!="boolean"&&typeof r!="string")throw new Error("values passed to tensor(values) must be a number/boolean/string or an array of numbers/booleans/strings, or a TypedArray");if(e!=null){Qe(e);let n=oe(e),s=oe(t);T(n===s,()=>`Based on the provided shape, [${e}], the tensor should have ${n} values but has ${s}`);for(let i=0;i<t.length;++i){let a=t[i],l=i===t.length-1?a!==oe(e.slice(i)):!0;T(t[i]===e[i]||!l,()=>`Error creating a new Tensor. Inferred shape (${t}) does not match the provided shape (${e}). `)}}return!ge(r)&&!Array.isArray(r)&&(r=[r]),e=e||t,r=o!=="string"?Dr(r,o):Ft(r,[],!0),I.makeTensor(r,e,o)}function zp(r,e,t){let o=yt(r,t);return ct(r,e,o,t)}var Oe=class r{static join(e){return new r(e).slice()}constructor(e){if(this.shards=[],this.previousShardIndex=0,e==null||(e instanceof Array||(e=[e]),e=e.map(o=>ge(o)?o.buffer:o),e.length===0))return;this.bufferUniformSize=e[0].byteLength;let t=0;for(let o=0;o<e.length;o++){let n=e[o];o!==e.length-1&&n.byteLength!==this.bufferUniformSize&&(this.bufferUniformSize=void 0);let s=t+n.byteLength;this.shards.push({buffer:n,start:t,end:s}),t=s}this.shards.length===0&&(this.byteLength=0),this.byteLength=this.shards[this.shards.length-1].end}slice(e=0,t=this.byteLength){if(this.shards.length===0)return new ArrayBuffer(0);if(e=isNaN(Number(e))?0:e,t=isNaN(Number(t))?0:t,e=Math.max(0,e),t=Math.min(this.byteLength,t),t<=e)return new ArrayBuffer(0);let o=this.findShardForByte(e);if(o===-1)throw new Error(`Could not find start shard for byte ${e}`);let n=t-e,s=new ArrayBuffer(n),i=new Uint8Array(s),a=0;for(let l=o;l<this.shards.length;l++){let c=this.shards[l],p=e+a-c.start,f=a,d=Math.min(t,c.end)-c.start,x=new Uint8Array(c.buffer,p,d-p);if(i.set(x,f),a+=x.length,t<c.end)break}return s}findShardForByte(e){if(this.shards.length===0||e<0||e>=this.byteLength)return-1;if(this.bufferUniformSize!=null)return this.previousShardIndex=Math.floor(e/this.bufferUniformSize),this.previousShardIndex;function t(n){return e<n.start?-1:e>=n.end?1:0}if(t(this.shards[this.previousShardIndex])===0)return this.previousShardIndex;let o=Oy(this.shards,t);return o===-1?-1:(this.previousShardIndex=o,this.previousShardIndex)}};function Oy(r,e){let t=0,o=r.length;for(;t<=o;){let n=Math.floor((o-t)/2)+t,s=e(r[n]);if(s===0)return n;s<0?o=n:t=n+1}return-1}function Ly(r){S().getBool("DEPRECATION_WARNINGS_ENABLED")&&console.warn(r+" You can disable deprecation warnings with tf.disableDeprecationWarnings().")}Mp(Ly);function wt(){return I}function q(r,e){return I.tidy(r,e)}function se(r){Xn(r).forEach(t=>t.dispose())}function Hp(r){return I.keep(r)}function My(r){return I.setBackend(r)}function By(){return I.ready()}function Uy(){return I.backendName}function Kp(r,e,t=1){return I.registerBackend(r,e,t)}var Ma=typeof Buffer<"u"&&(typeof Blob>"u"||typeof atob>"u"||typeof btoa>"u");function qp(r){return Ma?Buffer.byteLength(r,"utf8"):new Blob([r]).size}function Xp(r){if(Ma)return Buffer.from(r).toString("base64");let e=new Uint8Array(r),t="";for(let o=0,n=e.length;o<n;o++)t+=String.fromCharCode(e[o]);return btoa(t)}function jp(r){if(Ma){let o=Buffer.from(r,"base64");return o.buffer.slice(o.byteOffset,o.byteOffset+o.byteLength)}let e=atob(r),t=new Uint8Array(e.length);for(let o=0;o<e.length;++o)t.set([e.charCodeAt(o)],o);return t.buffer}function Yn(r,e){let t={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy,weightsManifest:e};return r.signature!=null&&(t.signature=r.signature),r.userDefinedMetadata!=null&&(t.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(t.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(t.initializerSignature=r.initializerSignature),r.trainingConfig!=null&&(t.trainingConfig=r.trainingConfig),t}function Yp(r,e,t){let o={modelTopology:r.modelTopology,format:r.format,generatedBy:r.generatedBy,convertedBy:r.convertedBy};if(r.trainingConfig!=null&&(o.trainingConfig=r.trainingConfig),r.weightsManifest!=null){if(!e)throw new Error("modelJSON has weightsManifest but weightSpecs is null");if(!t)throw new Error("modelJSON has weightsManifest but weightData is null");o.weightSpecs=e,o.weightData=t}return r.signature!=null&&(o.signature=r.signature),r.userDefinedMetadata!=null&&(o.userDefinedMetadata=r.userDefinedMetadata),r.modelInitializer!=null&&(o.modelInitializer=r.modelInitializer),r.initializerSignature!=null&&(o.initializerSignature=r.initializerSignature),o}async function Zn(r,e){let t,o;return r.weightsManifest!=null&&([t,o]=await e(r.weightsManifest)),Yp(r,t,o)}function St(r){if(r.modelTopology instanceof ArrayBuffer)throw new Error("Expected JSON model topology, received ArrayBuffer.");return{dateSaved:new Date,modelTopologyType:"JSON",modelTopologyBytes:r.modelTopology==null?0:qp(JSON.stringify(r.modelTopology)),weightSpecsBytes:r.weightSpecs==null?0:qp(JSON.stringify(r.weightSpecs)),weightDataBytes:r.weightData==null?0:new Oe(r.weightData).byteLength}}function Qn(r){let e=[];for(let t of r)e.push(...t.weights);return e}var Le=class r{constructor(){this.saveRouters=[],this.loadRouters=[]}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerSaveRouter(e){r.getInstance().saveRouters.push(e)}static registerLoadRouter(e){r.getInstance().loadRouters.push(e)}static getSaveHandlers(e){return r.getHandlers(e,"save")}static getLoadHandlers(e,t){return r.getHandlers(e,"load",t)}static getHandlers(e,t,o){let n=[];return(t==="load"?r.getInstance().loadRouters:r.getInstance().saveRouters).forEach(i=>{let a=i(e,o);a!==null&&n.push(a)}),n}};var Ba="tensorflowjs",Ua=1,er="models_store",Dt="model_info_store";function Zp(){if(!S().getBool("IS_BROWSER"))throw new Error("Failed to obtain IndexedDB factory because the current environmentis not a web browser.");let r=typeof window>"u"?self:window,e=r.indexedDB||r.mozIndexedDB||r.webkitIndexedDB||r.msIndexedDB||r.shimIndexedDB;if(e==null)throw new Error("The current browser does not appear to support IndexedDB.");return e}function Va(r){let e=r.result;e.createObjectStore(er,{keyPath:"modelPath"}),e.createObjectStore(Dt,{keyPath:"modelPath"})}var ut=class{constructor(e){if(this.indexedDB=Zp(),e==null||!e)throw new Error("For IndexedDB, modelPath must not be null, undefined or empty.");this.modelPath=e}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");return this.databaseAction(this.modelPath,e)}async load(){return this.databaseAction(this.modelPath)}databaseAction(e,t){return new Promise((o,n)=>{let s=this.indexedDB.open(Ba,Ua);s.onupgradeneeded=()=>Va(s),s.onsuccess=()=>{let i=s.result;if(t==null){let a=i.transaction(er,"readonly"),c=a.objectStore(er).get(this.modelPath);c.onsuccess=()=>{if(c.result==null)return i.close(),n(new Error(`Cannot find model with path '${this.modelPath}' in IndexedDB.`));o(c.result.modelArtifacts)},c.onerror=u=>(i.close(),n(c.error)),a.oncomplete=()=>i.close()}else{t.weightData=Oe.join(t.weightData);let a=St(t),l=i.transaction(Dt,"readwrite"),c=l.objectStore(Dt),u;try{u=c.put({modelPath:this.modelPath,modelArtifactsInfo:a})}catch(f){return n(f)}let p;u.onsuccess=()=>{p=i.transaction(er,"readwrite");let f=p.objectStore(er),m;try{m=f.put({modelPath:this.modelPath,modelArtifacts:t,modelArtifactsInfo:a})}catch(d){return n(d)}m.onsuccess=()=>o({modelArtifactsInfo:a}),m.onerror=d=>{c=l.objectStore(Dt);let x=c.delete(this.modelPath);x.onsuccess=()=>(i.close(),n(m.error)),x.onerror=h=>(i.close(),n(m.error))}},u.onerror=f=>(i.close(),n(u.error)),l.oncomplete=()=>{p==null?i.close():p.oncomplete=()=>i.close()}}},s.onerror=i=>n(s.error)})}};ut.URL_SCHEME="indexeddb://";var Qp=r=>S().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(ut.URL_SCHEME)?Wy(r.slice(ut.URL_SCHEME.length)):null;Le.registerSaveRouter(Qp);Le.registerLoadRouter(Qp);function Wy(r){return new ut(r)}function Gy(r){return r.startsWith(ut.URL_SCHEME)?r.slice(ut.URL_SCHEME.length):r}var Jn=class{constructor(){this.indexedDB=Zp()}async listModels(){return new Promise((e,t)=>{let o=this.indexedDB.open(Ba,Ua);o.onupgradeneeded=()=>Va(o),o.onsuccess=()=>{let n=o.result,s=n.transaction(Dt,"readonly"),a=s.objectStore(Dt).getAll();a.onsuccess=()=>{let l={};for(let c of a.result)l[c.modelPath]=c.modelArtifactsInfo;e(l)},a.onerror=l=>(n.close(),t(a.error)),s.oncomplete=()=>n.close()},o.onerror=n=>t(o.error)})}async removeModel(e){return e=Gy(e),new Promise((t,o)=>{let n=this.indexedDB.open(Ba,Ua);n.onupgradeneeded=()=>Va(n),n.onsuccess=()=>{let s=n.result,i=s.transaction(Dt,"readwrite"),a=i.objectStore(Dt),l=a.get(e),c;l.onsuccess=()=>{if(l.result==null)return s.close(),o(new Error(`Cannot find model with path '${e}' in IndexedDB.`));{let u=a.delete(e),p=()=>{c=s.transaction(er,"readwrite");let m=c.objectStore(er).delete(e);m.onsuccess=()=>t(l.result.modelArtifactsInfo),m.onerror=d=>o(l.error)};u.onsuccess=p,u.onerror=f=>(p(),s.close(),o(l.error))}},l.onerror=u=>(s.close(),o(l.error)),i.oncomplete=()=>{c==null?s.close():c.oncomplete=()=>s.close()}},n.onerror=s=>o(n.error)})}};var vt="/",Br="tensorflowjs_models",Jp="info",zy="model_topology",Hy="weight_specs",Ky="weight_data",qy="model_metadata";function ef(r){return{info:[Br,r,Jp].join(vt),topology:[Br,r,zy].join(vt),weightSpecs:[Br,r,Hy].join(vt),weightData:[Br,r,Ky].join(vt),modelMetadata:[Br,r,qy].join(vt)}}function tf(r){for(let e of Object.values(r))window.localStorage.removeItem(e)}function Xy(r){let e=r.split(vt);if(e.length<3)throw new Error(`Invalid key format: ${r}`);return e.slice(1,e.length-1).join(vt)}function jy(r){return r.startsWith(pt.URL_SCHEME)?r.slice(pt.URL_SCHEME.length):r}var pt=class{constructor(e){if(!S().getBool("IS_BROWSER")||typeof window>"u"||typeof window.localStorage>"u")throw new Error("The current environment does not support local storage.");if(this.LS=window.localStorage,e==null||!e)throw new Error("For local storage, modelPath must not be null, undefined or empty.");this.modelPath=e,this.keys=ef(this.modelPath)}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserLocalStorage.save() does not support saving model topology in binary formats yet.");{let t=JSON.stringify(e.modelTopology),o=JSON.stringify(e.weightSpecs),n=St(e),s=Oe.join(e.weightData);try{this.LS.setItem(this.keys.info,JSON.stringify(n)),this.LS.setItem(this.keys.topology,t),this.LS.setItem(this.keys.weightSpecs,o),this.LS.setItem(this.keys.weightData,Xp(s));let i={format:e.format,generatedBy:e.generatedBy,convertedBy:e.convertedBy,signature:e.signature!=null?e.signature:void 0,userDefinedMetadata:e.userDefinedMetadata!=null?e.userDefinedMetadata:void 0,modelInitializer:e.modelInitializer!=null?e.modelInitializer:void 0,initializerSignature:e.initializerSignature!=null?e.initializerSignature:void 0,trainingConfig:e.trainingConfig!=null?e.trainingConfig:void 0};return this.LS.setItem(this.keys.modelMetadata,JSON.stringify(i)),{modelArtifactsInfo:n}}catch{throw tf(this.keys),new Error(`Failed to save model '${this.modelPath}' to local storage: size quota being exceeded is a possible cause of this failure: modelTopologyBytes=${n.modelTopologyBytes}, weightSpecsBytes=${n.weightSpecsBytes}, weightDataBytes=${n.weightDataBytes}.`)}}}async load(){let e=JSON.parse(this.LS.getItem(this.keys.info));if(e==null)throw new Error(`In local storage, there is no model with name '${this.modelPath}'`);if(e.modelTopologyType!=="JSON")throw new Error("BrowserLocalStorage does not support loading non-JSON model topology yet.");let t={},o=JSON.parse(this.LS.getItem(this.keys.topology));if(o==null)throw new Error(`In local storage, the topology of model '${this.modelPath}' is missing.`);t.modelTopology=o;let n=JSON.parse(this.LS.getItem(this.keys.weightSpecs));if(n==null)throw new Error(`In local storage, the weight specs of model '${this.modelPath}' are missing.`);t.weightSpecs=n;let s=this.LS.getItem(this.keys.modelMetadata);if(s!=null){let a=JSON.parse(s);t.format=a.format,t.generatedBy=a.generatedBy,t.convertedBy=a.convertedBy,a.signature!=null&&(t.signature=a.signature),a.userDefinedMetadata!=null&&(t.userDefinedMetadata=a.userDefinedMetadata),a.modelInitializer!=null&&(t.modelInitializer=a.modelInitializer),a.initializerSignature!=null&&(t.initializerSignature=a.initializerSignature),a.trainingConfig!=null&&(t.trainingConfig=a.trainingConfig)}let i=this.LS.getItem(this.keys.weightData);if(i==null)throw new Error(`In local storage, the binary weight values of model '${this.modelPath}' are missing.`);return t.weightData=jp(i),t}};pt.URL_SCHEME="localstorage://";var rf=r=>S().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(pt.URL_SCHEME)?Yy(r.slice(pt.URL_SCHEME.length)):null;Le.registerSaveRouter(rf);Le.registerLoadRouter(rf);function Yy(r){return new pt(r)}var es=class{constructor(){T(S().getBool("IS_BROWSER"),()=>"Current environment is not a web browser"),T(typeof window>"u"||typeof window.localStorage<"u",()=>"Current browser does not appear to support localStorage"),this.LS=window.localStorage}async listModels(){let e={},t=Br+vt,o=vt+Jp;for(let n=0;n<this.LS.length;++n){let s=this.LS.key(n);if(s.startsWith(t)&&s.endsWith(o)){let i=Xy(s);e[i]=JSON.parse(this.LS.getItem(s))}}return e}async removeModel(e){e=jy(e);let t=ef(e);if(this.LS.getItem(t.info)==null)throw new Error(`Cannot find model at path '${e}'`);let o=JSON.parse(this.LS.getItem(t.info));return tf(t),o}};var of="://",Io=class r{constructor(){this.managers={}}static getInstance(){return r.instance==null&&(r.instance=new r),r.instance}static registerManager(e,t){T(e!=null,()=>"scheme must not be undefined or null."),e.endsWith(of)&&(e=e.slice(0,e.indexOf(of))),T(e.length>0,()=>"scheme must not be an empty string.");let o=r.getInstance();T(o.managers[e]==null,()=>`A model store manager is already registered for scheme '${e}'.`),o.managers[e]=t}static getManager(e){let t=r.getInstance().managers[e];if(t==null)throw new Error(`Cannot find model manager for scheme '${e}'`);return t}static getSchemes(){return Object.keys(r.getInstance().managers)}};var Wa=class{constructor(){this.messageName="setTimeoutCustom",this.functionRefs=[],this.handledMessageCount=0,this.hasEventListener=!1}fetch(e,t){return fetch(e,t)}now(){return performance.now()}encode(e,t){if(t!=="utf-8"&&t!=="utf8")throw new Error(`Browser's encoder only supports utf-8, but got ${t}`);return this.textEncoder==null&&(this.textEncoder=new TextEncoder),this.textEncoder.encode(e)}decode(e,t){return new TextDecoder(t).decode(e)}setTimeoutCustom(e,t){if(typeof window>"u"||!S().getBool("USE_SETTIMEOUTCUSTOM")){setTimeout(e,t);return}this.functionRefs.push(e),setTimeout(()=>{window.postMessage({name:this.messageName,index:this.functionRefs.length-1},"*")},t),this.hasEventListener||(this.hasEventListener=!0,window.addEventListener("message",o=>{if(o.source===window&&o.data.name===this.messageName){o.stopPropagation();let n=this.functionRefs[o.data.index];n(),this.handledMessageCount++,this.handledMessageCount===this.functionRefs.length&&(this.functionRefs=[],this.handledMessageCount=0)}},!0))}isTypedArray(e){return Vn(e)}};if(S().get("IS_BROWSER")){S().setPlatform("browser",new Wa);try{Io.registerManager(pt.URL_SCHEME,new es)}catch{}try{Io.registerManager(ut.URL_SCHEME,new Jn)}catch{}}var Zy={importFetch:()=>nf()},Ga;var za=class{constructor(){this.util=sf(),this.textEncoder=new this.util.TextEncoder}fetch(e,t){return S().global.fetch!=null?S().global.fetch(e,t):(Ga==null&&(Ga=Zy.importFetch()),Ga(e,t))}now(){let e=process.hrtime();return e[0]*1e3+e[1]/1e6}encode(e,t){if(t!=="utf-8"&&t!=="utf8")throw new Error(`Node built-in encoder only supports utf-8, but got ${t}`);return this.textEncoder.encode(e)}decode(e,t){return e.length===0?"":new this.util.TextDecoder(t).decode(e)}isTypedArray(e){return this.util.types.isFloat32Array(e)||this.util.types.isInt32Array(e)||this.util.types.isUint8Array(e)||this.util.types.isUint8ClampedArray(e)}};S().get("IS_NODE")&&!S().get("IS_BROWSER")&&S().setPlatform("node",new za);function K(r,e="float32",t){return e=e||"float32",Qe(r),new lt(r,e,t)}function Qy(r,e){let t=E(r,"x","cast");if(!pa(e))throw new Error(`Failed to cast to unknown dtype ${e}`);if(e==="string"&&t.dtype!=="string"||e!=="string"&&t.dtype==="string")throw new Error("Only strings can be casted to strings");let o={x:t},n={dtype:e};return I.runKernel(Kt,o,n)}var Se=N({cast_:Qy});function Jy(r){let t={x:E(r,"x","clone","string_or_numeric")};return I.runKernel(qt,t)}var Ur=N({clone_:Jy});function af(r,e=!1){console.log(r.toString(e))}Pa();var ew={buffer:K,cast:Se,clone:Ur,print:af};Lp(ew);function tw(r,e){let t=E(r,"a","add"),o=E(e,"b","add");[t,o]=me(t,o);let n={a:t,b:o};return I.runKernel("Add",n)}var V=N({add_:tw});function rw(r,e){let t=E(r,"a","floorDiv"),o=E(e,"b","floorDiv");[t,o]=me(t,o);let n={a:t,b:o};return I.runKernel(vr,n)}var lf=N({floorDiv_:rw});function ow(r,e){let t=E(r,"a","div"),o=E(e,"b","div");if([t,o]=me(t,o),t.dtype==="int32"&&o.dtype==="int32")return lf(t,o);let n={a:t,b:o},s={};return I.runKernel(an,n,s)}var ae=N({div_:ow});function nw(r,e){let t=E(r,"a","mul"),o=E(e,"b","mul");[t,o]=me(t,o);let n={a:t,b:o};return I.runKernel(Er,n)}var M=N({mul_:nw});function sw(r){let e=E(r,"x","abs");if(e.dtype==="complex64"){let t={x:e};return I.runKernel(tn,t)}else{let t={x:e};return I.runKernel("Abs",t)}}var cf=N({abs_:sw});function iw(r,e,t,o,n="NHWC",s){let i=r[3],a=[...e,i],l=pf(n);return qa(r,a,t,s,o,null,null,l)}function aw(r,e,t,o,n,s,i="channelsLast"){let[a,l]=To(e),c;if(i==="channelsLast")c=[a,l,r[3],r[3]];else if(i==="channelsFirst")c=[a,l,r[1],r[1]];else throw new Error(`Unknown dataFormat ${i}`);return qa(r,c,t,o,n,s,!1,i)}function lw(r,e,t,o,n,s,i="NDHWC"){let[a,l,c]=Ha(e),u,p;if(i==="NDHWC")p="channelsLast",u=[a,l,c,r[4],r[4]];else if(i==="NCDHW")p="channelsFirst",u=[a,l,c,r[1],r[1]];else throw new Error(`Unknown dataFormat ${i}`);return uf(r,u,t,o,n,!1,p,s)}function qa(r,e,t,o,n,s,i=!1,a="channelsLast"){let[l,c,u,p]=[-1,-1,-1,-1];if(a==="channelsLast")[l,c,u,p]=r;else if(a==="channelsFirst")[l,p,c,u]=r;else throw new Error(`Unknown dataFormat ${a}`);let[f,m,,d]=e,[x,h]=To(t),[g,C]=To(o),w=Vr(f,g),v=Vr(m,C),{padInfo:$,outHeight:F,outWidth:A}=pw(n,c,u,x,h,w,v,s,a),k=i?d*p:d,L;return a==="channelsFirst"?L=[l,k,F,A]:a==="channelsLast"&&(L=[l,F,A,k]),{batchSize:l,dataFormat:a,inHeight:c,inWidth:u,inChannels:p,outHeight:F,outWidth:A,outChannels:k,padInfo:$,strideHeight:x,strideWidth:h,filterHeight:f,filterWidth:m,effectiveFilterHeight:w,effectiveFilterWidth:v,dilationHeight:g,dilationWidth:C,inShape:r,outShape:L,filterShape:e}}function uf(r,e,t,o,n,s=!1,i="channelsLast",a){let[l,c,u,p,f]=[-1,-1,-1,-1,-1];if(i==="channelsLast")[l,c,u,p,f]=r;else if(i==="channelsFirst")[l,f,c,u,p]=r;else throw new Error(`Unknown dataFormat ${i}`);let[m,d,x,,h]=e,[g,C,w]=Ha(t),[v,$,F]=Ha(o),A=Vr(m,v),k=Vr(d,$),L=Vr(x,F),{padInfo:B,outDepth:W,outHeight:z,outWidth:Fe}=fw(n,c,u,p,g,C,w,A,k,L,a),fe=s?h*f:h,he;return i==="channelsFirst"?he=[l,fe,W,z,Fe]:i==="channelsLast"&&(he=[l,W,z,Fe,fe]),{batchSize:l,dataFormat:i,inDepth:c,inHeight:u,inWidth:p,inChannels:f,outDepth:W,outHeight:z,outWidth:Fe,outChannels:fe,padInfo:B,strideDepth:g,strideHeight:C,strideWidth:w,filterDepth:m,filterHeight:d,filterWidth:x,effectiveFilterDepth:A,effectiveFilterHeight:k,effectiveFilterWidth:L,dilationDepth:v,dilationHeight:$,dilationWidth:F,inShape:r,outShape:he,filterShape:e}}function cw(r,e,t,o,n){o==null&&(o=Xa(r,e,t));let s=r[0],i=r[1],a=$o((s-e+2*o)/t+1,n),l=$o((i-e+2*o)/t+1,n);return[a,l]}function uw(r,e,t,o,n,s){n==null&&(n=Xa(r,e[0],o[0]));let i=[0,0,0,t];for(let a=0;a<3;a++)r[a]+2*n>=e[a]&&(i[a]=$o((r[a]-e[a]+2*n)/o[a]+1,s));return i}function Xa(r,e,t,o=1){let n=Vr(e,o);return Math.floor((r[0]*(t-1)-t+n)/2)}function To(r){return typeof r=="number"?[r,r,r]:r.length===2?[r[0],r[1],1]:r}function Ha(r){return typeof r=="number"?[r,r,r]:r}function Vr(r,e){return e<=1?r:r+(r-1)*(e-1)}function pw(r,e,t,o,n,s,i,a,l){let c,u,p;if(typeof r=="number"){c={top:r,bottom:r,left:r,right:r,type:r===0?"VALID":"NUMBER"};let m=cw([e,t],s,o,r,a);u=m[0],p=m[1]}else if(r==="same"){u=Math.ceil(e/o),p=Math.ceil(t/n);let f=Math.max(0,(u-1)*o+s-e),m=Math.max(0,(p-1)*n+i-t),d=Math.floor(f/2),x=f-d,h=Math.floor(m/2),g=m-h;c={top:d,bottom:x,left:h,right:g,type:"SAME"}}else if(r==="valid")c={top:0,bottom:0,left:0,right:0,type:"VALID"},u=Math.ceil((e-s+1)/o),p=Math.ceil((t-i+1)/n);else if(typeof r=="object"){let f=l==="channelsLast"?r[1][0]:r[2][0],m=l==="channelsLast"?r[1][1]:r[2][1],d=l==="channelsLast"?r[2][0]:r[3][0],x=l==="channelsLast"?r[2][1]:r[3][1];c={top:f,bottom:m,left:d,right:x,type:f===0&&m===0&&d===0&&x===0?"VALID":"EXPLICIT"},u=$o((e-s+f+m)/o+1,a),p=$o((t-i+d+x)/n+1,a)}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:c,outHeight:u,outWidth:p}}function fw(r,e,t,o,n,s,i,a,l,c,u){let p,f,m,d;if(r==="valid"&&(r=0),typeof r=="number"){p={top:r,bottom:r,left:r,right:r,front:r,back:r,type:r===0?"VALID":"NUMBER"};let h=uw([e,t,o,1],[a,l,c],1,[n,s,i],r,u);f=h[0],m=h[1],d=h[2]}else if(r==="same"){f=Math.ceil(e/n),m=Math.ceil(t/s),d=Math.ceil(o/i);let x=(f-1)*n+a-e,h=(m-1)*s+l-t,g=(d-1)*i+c-o,C=Math.floor(x/2),w=x-C,v=Math.floor(h/2),$=h-v,F=Math.floor(g/2),A=g-F;p={top:v,bottom:$,left:F,right:A,front:C,back:w,type:"SAME"}}else throw Error(`Unknown padding parameter: ${r}`);return{padInfo:p,outDepth:f,outHeight:m,outWidth:d}}function $o(r,e){if(!e)return Math.trunc(r);switch(e){case"round":return Math.round(r);case"ceil":return Math.ceil(r);case"floor":return Math.floor(r);default:throw new Error(`Unknown roundingMode ${e}`)}}function Ka(r){let[e,t,o]=To(r);return e===1&&t===1&&o===1}function ja(r,e){return Ka(r)||Ka(e)}function rs(r){return To(r).every(e=>e>0)}function pf(r){if(r==="NHWC")return"channelsLast";if(r==="NCHW")return"channelsFirst";throw new Error(`Unknown dataFormat ${r}`)}function Ya(r,e,t){if(t!=null){if(typeof e=="string")throw Error(`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${e}.`);if(typeof e=="number")T(fo(e),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${e}.`);else if(typeof e=="object")e.forEach(o=>{o.forEach(n=>{T(fo(n),()=>`Error in ${r}: pad must be an integer when using dimRoundingMode ${t} but got pad ${n}.`)})});else throw Error(`Error in ${r}: Unknown padding parameter: ${e}`)}}function dw(r,e){let o={x:E(r,"x","reshape","string_or_numeric")},n={shape:e};return I.runKernel($n,o,n)}var ve=N({reshape_:dw});function hw(r,e=0){T(r.length>=1,()=>"Pass at least one tensor to concat");let t=Wp(r,"tensors","concat","string_or_numeric");if(t[0].dtype==="complex64"&&t.forEach(s=>{if(s.dtype!=="complex64")throw new Error(`Cannot concatenate complex64 tensors with a tensor
          with dtype ${s.dtype}. `)}),t.length===1)return Ur(t[0]);let o=t,n={axis:e};return I.runKernel(rn,o,n)}var ff=N({concat_:hw});function gw(r){let t={x:E(r,"x","sigmoid","float32")};return I.runKernel(Rr,t)}var mf=N({sigmoid_:gw});function xw(r,e,t){let o=E(r,"x","slice","string_or_numeric");if(o.rank===0)throw new Error("Slicing scalar is not possible");let n={x:o},s={begin:e,size:t};return I.runKernel(xo,n,s)}var Za=N({slice_:xw});function bw(r,e,t){let o=E(r,"x","bincount"),n=E(e,"weights","bincount");T(o.dtype==="int32",()=>`Error in bincount: input dtype must be int32, but got ${o.dtype}`),T(t>=0,()=>`size must be non-negative, but got ${t}.`),T(n.size===o.size||n.size===0,()=>`Error in bincount: weights must have the same size as input or0-length, but got input shape: ${o.shape}, weights shape: ${n.shape}.`);let s={x:o,weights:n},i={size:t};return I.runKernel(Zo,s,i)}var df=N({bincount_:bw});function Cw(r,e){let t=E(r,"broadcastTo","x"),o=t.shape;if(Qe(e),e.length<t.rank)throw new Error(`broadcastTo(): shape.length=${e.length} < input.rank=${t.rank}.`);if(e.length>t.rank){let c=t.shape.slice();for(;c.length<e.length;)c.unshift(1);t=ve(t,c)}let n=t.shape,s=Array.from(e);for(let c=e.length-1;c>=0;c--)if(n[c]===e[c])s[c]=1;else if(t.shape[c]!==1)throw new Error(`broadcastTo(): [${o}] cannot be broadcast to [${e}].`);if(s.map((c,u)=>c>1?u:-1).filter(c=>c>=0).length===0)return Ur(t);let a={x:t},l={reps:s};return I.runKernel(kr,a,l)}var tr=N({broadcastTo_:Cw});function Wr(r,e,t){Qe(r),t=t||kt(e);let o={shape:r,value:e,dtype:t};return I.runKernel(fn,{},o)}function yw(r,e,t){let o=E(r,"x","clipByValue");if(T(e<=t,()=>`Error in clip: min (${e}) must be less than or equal to max (${t}).`),e===t)return Wr(o.shape,e,o.dtype);let n={x:o},s={clipValueMin:e,clipValueMax:t};return I.runKernel(en,n,s)}var hf=N({clipByValue_:yw});function ww(r,e,t,o,n="NHWC",s=[1,1],i){let a=E(r,"x","conv2d","float32"),l=E(e,"filter","conv2d","float32"),c=a,u=!1;a.rank===3&&(u=!0,c=ve(a,[1,a.shape[0],a.shape[1],a.shape[2]])),T(c.rank===4,()=>`Error in conv2d: input must be rank 4, but got rank ${c.rank}.`),T(l.rank===4,()=>`Error in conv2d: filter must be rank 4, but got rank ${l.rank}.`),Ya("conv2d",o,i);let p=n==="NHWC"?c.shape[3]:c.shape[1];T(p===l.shape[2],()=>`Error in conv2d: depth of input (${p}) must match input depth for filter ${l.shape[2]}.`),T(ja(t,s),()=>`Error in conv2D: Either strides or dilations must be 1. Got strides ${t} and dilations '${s}'`),T(rs(s),()=>"Error in conv2D: Dilated rates should be larger than 0."),T(rs(t),()=>"Error in conv2D: Strides should be larger than 0.");let f={x:c,filter:l},m={strides:t,pad:o,dataFormat:n,dilations:s,dimRoundingMode:i},d=I.runKernel(on,f,m);return u?ve(d,[d.shape[1],d.shape[2],d.shape[3]]):d}var gf=N({conv2d_:ww});function Sw(r,e,t="NHWC"){let o=E(r,"x","depthToSpace","float32"),n=t==="NHWC"?o.shape[1]:o.shape[2],s=t==="NHWC"?o.shape[2]:o.shape[3],i=t==="NHWC"?o.shape[3]:o.shape[1];T(e>1,()=>`blockSize should be > 1 for depthToSpace, but was: ${e}`),T(n*e>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${n} and ${e}  for depthToSpace with input shape
    ${o.shape}`),T(s*e>=0,()=>`Negative dimension size caused by overflow when multiplying
    ${s} and ${e} for depthToSpace with input shape
        ${o.shape}`),T(i%(e*e)===0,()=>`Dimension size must be evenly divisible by ${e*e} but is ${i} for depthToSpace with input shape ${o.shape}`);let a={x:o},l={blockSize:e,dataFormat:t};return I.runKernel(sn,a,l)}var xf=N({depthToSpace_:Sw});var Eo={};xt(Eo,{assertAndGetBroadcastShape:()=>tt,getBroadcastDims:()=>bf,getReductionAxes:()=>os});function bf(r,e){let t=r.length,o=[];for(let n=0;n<t;n++){let s=t-1-n,i=r[s]||1;(e[e.length-1-n]||1)>1&&i===1&&o.unshift(s)}return o}function os(r,e){let t=[];for(let o=0;o<e.length;o++){let n=r[r.length-o-1],s=e.length-o-1,i=e[s];(n==null||n===1&&i>1)&&t.unshift(s)}return t}function tt(r,e){let t=Math.max(r.length,e.length),o=new Array(t);for(let n=0;n<t;n++){let s=r[r.length-n-1];s==null&&(s=1);let i=e[e.length-n-1];if(i==null&&(i=1),s===1)o[t-n-1]=i;else if(i===1)o[t-n-1]=s;else if(s!==i){let a=`Operands could not be broadcast together with shapes ${r} and ${e}.`;throw Error(a)}else o[t-n-1]=s}return o}function vw(r,e,t){let o=E(e,"a","where"),n=E(t,"b","where"),s=E(r,"condition","where","bool"),i=tt(tt(s.shape,o.shape),n.shape),a=tr(s,i),l=tr(o,i),c=tr(n,i),u={condition:a,t:l,e:c};return I.runKernel(Fn,u)}var Qa=N({where_:vw});function Iw(r){let t={x:E(r,"x","zerosLike")};return I.runKernel(Ln,t)}var Te=N({zerosLike_:Iw});function Tw(r,...e){let t=e.map((n,s)=>E(n,`tensors${s}`,"einsum")),o={equation:r};return I.runKernel(ln,t,o)}var Gr=N({einsum_:Tw});function $w(r){let t={x:E(r,"x","elu","float32")};return I.runKernel("Elu",t)}var yf=N({elu_:$w});function Ja(r,e){for(let t=0;t<r.length;++t)if(r[r.length-t-1]!==e-1-t)return!1;return!0}function wf(r,e,t){let o=r.length+e.length,n=[],s=0,i=0;for(let a=0;a<o;a++)t.indexOf(a)===-1?n.push(r[s++]):n.push(e[i++]);return n}function Ew(r,e){let t=[],o=r.length;for(let s=0;s<o;s++)e.indexOf(s)===-1&&t.push(r[s]);let n=e.map(s=>r[s]);return[t,n]}function Rw(r,e){let t=e.map(o=>1);return wf(r,t,e)}function Nw(r,e,t){T(Ja(e,t),()=>`${r} supports only inner-most axes for now. Got axes ${e} and rank-${t} input.`)}function kw(r,e){if(Ja(r,e))return null;let t=[];for(let o=0;o<e;++o)r.indexOf(o)===-1&&t.push(o);return r.forEach(o=>t.push(o)),t}function Aw(r){return r.map((e,t)=>[t,e]).sort((e,t)=>e[1]-t[1]).map(e=>e[0])}function Fw(r,e){let t=[];for(let o=e-r;o<e;++o)t.push(o);return t}function _w(r,e){let t=E(r,"base","pow"),o=E(e,"exp","pow");[t,o]=me(t,o);let n={a:t,b:o};return I.runKernel("Pow",n)}var el=N({pow_:_w});function be(r,e){if((ge(r)&&e!=="string"||Array.isArray(r))&&e!=="complex64")throw new Error("Error creating a new Scalar: value must be a primitive (number|boolean|string)");if(e==="string"&&ge(r)&&!(r instanceof Uint8Array))throw new Error("When making a scalar from encoded string, the value must be `Uint8Array`.");return ct(r,[],[],e)}function Dw(r){let t={x:E(r,"x","sqrt","float32")};return I.runKernel(Nr,t)}var rt=N({sqrt_:Dw});function Pw(r){let e=E(r,"x","square"),t={};return I.runKernel("Square",{x:e},t)}var ot=N({square_:Pw});function Ow(r,e=null,t=!1){let o=E(r,"x","sum");o.dtype==="bool"&&(o=Se(o,"int32"));let n={x:o},s={axis:e,keepDims:t};return I.runKernel("Sum",n,s)}var It=N({sum_:Ow});function Lw(r,e=0){let t=E(r,"x","expandDims","string_or_numeric");T(e<=t.rank,()=>"Axis must be <= rank of the tensor");let o={input:t},n={dim:e};return I.runKernel(un,o,n)}var If=N({expandDims_:Lw});function Mw(r,e){let t=E(r,"x","tile","string_or_numeric");T(t.rank===e.length,()=>`Error in transpose: rank of input ${t.rank} must match length of reps ${e}.`);let o={x:t},n={reps:e};return I.runKernel(kr,o,n)}var Tf=N({tile_:Mw});function Bw(r,e){let t=E(r,"a","greater","string_or_numeric"),o=E(e,"b","greater","string_or_numeric");[t,o]=me(t,o),tt(t.shape,o.shape);let n={a:t,b:o};return I.runKernel(Ir,n)}var tl=N({greater_:Bw});function Uw(r,e=.2){let o={x:E(r,"x","leakyRelu")},n={alpha:e};return I.runKernel(gn,o,n)}var $f=N({leakyRelu_:Uw});function Vw(r,e){let t=E(r,"a","lessEqual","string_or_numeric"),o=E(e,"b","lessEqual","string_or_numeric");[t,o]=me(t,o),tt(t.shape,o.shape);let n={a:t,b:o};return I.runKernel(Tr,n)}var Ef=N({lessEqual_:Vw});function Rf(r,e){T(yr(r),()=>"The f passed in variableGrads(f) must be a function"),T(e==null||Array.isArray(e)&&e.every(c=>c instanceof Ct),()=>"The varList passed in variableGrads(f, varList) must be an array of variables");let t=e!=null;if(!t){e=[];for(let c in I.registeredVariables)e.push(I.registeredVariables[c])}let o=t?e.filter(c=>!c.trainable):null,n=e.length;e=e.filter(c=>c.trainable),T(e.length>0,()=>`variableGrads() expects at least one of the input variables to be trainable, but none of the ${n} variables is trainable.`);let s=!0,{value:i,grads:a}=I.gradients(r,e,null,s);T(a.some(c=>c!=null),()=>"Cannot find a connection between any variable and the result of the loss function y=f(x). Please make sure the operations that use variables are inside the function f passed to minimize()."),T(i.rank===0,()=>`The f passed in variableGrads(f) must return a scalar, but it returned a rank-${i.rank} tensor`);let l={};return e.forEach((c,u)=>{a[u]!=null&&(l[c.name]=a[u])}),o?.forEach(c=>l[c.name]=null),{value:i,grads:l}}function Ww(r,e){let t=E(r,"a","sub"),o=E(e,"b","sub");[t,o]=me(t,o);let n={a:t,b:o};return I.runKernel("Sub",n)}var qe=N({sub_:Ww});function Gw(r,e){let t=E(r,"a","maximum"),o=E(e,"b","maximum");[t,o]=me(t,o),t.dtype==="bool"&&(t=Se(t,"int32"),o=Se(o,"int32")),tt(t.shape,o.shape);let n={a:t,b:o};return I.runKernel($r,n)}var Nf=N({maximum_:Gw});function Ro(r,e="float32"){if(Qe(r),e==="complex64"){let o=Ro(r,"float32"),n=Ro(r,"float32");return Gp(o,n)}let t=Sr(oe(r),e);return I.makeTensor(t,r,e)}function zw(r,e){let t=E(r,"x","prelu"),o=E(e,"alpha","prelu"),n={x:t,alpha:o};return I.runKernel(vn,n)}var ss=N({prelu_:zw});function rl(r,e,t=1,o="float32"){if(t===0)throw new Error("Cannot have a step of zero");let n={start:r,stop:e,step:t,dtype:o};return I.runKernel(In,{},n)}function Hw(r){let t={x:E(r,"x","relu")};return I.runKernel(Tn,t)}var kf=N({relu_:Hw});function Kw(r){let t={x:E(r,"x","relu6")};return I.runKernel(Nn,t)}var Af=N({relu6_:Kw});function qw(r){let t={x:E(r,"x","round")};return I.runKernel(kn,t)}var Ff=N({round_:qw});function Xw(r,e,t=0){let n={x:E(r,"x","split")},s={numOrSizeSplits:e,axis:t};return I.runKernel(_n,n,s)}var _f=N({split_:Xw});function jw(r,e=0){let o={x:E(r,"x","step")},n={alpha:e};return I.runKernel(Mn,o,n)}var Df=N({step_:jw});function Ce(r,e){Gt(r);let t=yt(r,e);if(t.length!==1)throw new Error("tensor1d() requires values to be a flat/TypedArray");return ct(r,null,t,e)}function Pf(r,e,t){if(Gt(r),e!=null&&e.length!==3)throw new Error("tensor3d() requires shape to have three numbers");let o=yt(r,t);if(o.length!==3&&o.length!==1)throw new Error("tensor3d() requires values to be number[][][] or flat/TypedArray");if(o.length===1&&e==null)throw new Error("tensor3d() requires shape to be provided when `values` are a flat array");return ct(r,e,o,t)}function Of(r,e,t){if(Gt(r),e!=null&&e.length!==4)throw new Error("tensor4d() requires shape to have four numbers");let o=yt(r,t);if(o.length!==4&&o.length!==1)throw new Error("tensor4d() requires values to be number[][][][] or flat/TypedArray");if(o.length===1&&e==null)throw new Error("tensor4d() requires shape to be provided when `values` are a flat array");return ct(r,e,o,t)}function Lf(r,e,t){let o=e.rank>1?e.shape[e.rank-1]:1,n=e.rank>1?e.rank-1:1,s=`Must have updates.shape = indices.shape[:batchDim] + shape[sliceDim:], got updates.shape: ${t.shape}, indices.shape: ${e.shape}, shape: ${r}, sliceDim: ${o}, and batchDim: ${n}.`;if(t.rank<n)throw new Error(s+` update.rank < ${n}. `);if(r.length<o+(t.rank-n))throw new Error(s+` Output shape length < ${o+(t.rank-n)}`);if(t.rank!==n+r.length-o)throw new Error(s+` update.rank != ${n+r.length-o}`);for(let i=0;i<n;++i)if(t.shape[i]!==e.shape[i])throw new Error(s+` updates.shape[${i}] (${t.shape[i]}) != indices.shape[${i}] (${e.shape[i]}).`);for(let i=0;i<t.rank-n;++i)if(t.shape[i+n]!==r[i+o])throw new Error(s+` updates.shape[${i+n}] (${t.shape[i+n]}) != shape[${i+n}] (${r[i+n]})`)}function Yw(r,e,t){if(e.rank<1)throw new Error(`tf.scatterND() expects the indices to be rank 1 or higher, but the rank was ${e.rank}.`);if(r.rank<1)throw new Error(`tf.scatterND() expects the updates to be rank 1 or higher, but the rank was ${r.rank}.`);if(e.dtype!=="int32")throw new Error(`The dtype of 'indices' should be int32, but got dtype: ${e.dtype}`);if(t.length<1)throw new Error(`Output rank must be greater or equal to 1, but got shape: ${t}`);if(t.length===0){if(e.size===0)throw new Error(`Indices specified for empty output. indices shape: ${e.shape}`);if(r.size===0)throw new Error(`Updates specified for empty output. updates shape: ${r.shape}`)}Lf(t,e,r)}function Zw(r,e,t){let o=e.shape.length,n=o>1?e.shape[o-1]:1,s=t.length,i=1;for(let p=n;p<s;++p)i*=t[p];let a=n<1?1:n,l=oe(e.shape)/a,c=[...at(t.slice(0,n)),1],u=oe(t);return{sliceRank:n,numUpdates:l,sliceSize:i,strides:c,outputSize:u}}function Mf(r,e){let t=[];for(let s=0;s<e.length;s++)e[s]&&t.push(s);let o=K(r,"int32"),n=K([t.length,r.length],"int32");for(let s=0;s<t.length;s++){let i=o.indexToLoc(t[s]),a=s*r.length;n.values.set(i,a)}return n.toTensor()}function Qw(r,e,t){if(t==null||t==="linear")return r;if(t==="relu")return M(r,Df(e));throw new Error(`Cannot compute gradient for fused activation ${t}.`)}function Jw(r,e){let t=e,o=os(r.shape,e.shape);return o.length>0&&(t=It(t,o)),ve(t,r.shape)}function e0(r,e,t,o){if(e==="linear")return r;if(e==="relu")return kf(r);if(e==="elu")return yf(r);if(e==="relu6")return Af(r);if(e==="prelu")return ss(r,t);if(e==="leakyrelu")return $f(r,o);if(e==="sigmoid")return mf(r);throw new Error(`Unknown fused activation ${e}.`)}var t0=(r,e)=>!(r>0)||e==="linear";function r0(r,e,t,o,n="bilinear",s=0){let i=E(r,"image","cropAndResize"),a=E(e,"boxes","cropAndResize","float32"),l=E(t,"boxInd","cropAndResize","int32"),c=a.shape[0];T(i.rank===4,()=>`Error in cropAndResize: image must be rank 4,but got rank ${i.rank}.`),T(a.rank===2&&a.shape[1]===4,()=>`Error in cropAndResize: boxes must be have size [${c},4] but had shape ${a.shape}.`),T(l.rank===1&&l.shape[0]===c,()=>`Error in cropAndResize: boxInd must be have size [${c}] but had shape ${a.shape}.`),T(o.length===2,()=>`Error in cropAndResize: cropSize must be of length 2, but got length ${o.length}.`),T(o[0]>=1&&o[1]>=1,()=>`cropSize must be atleast [1,1], but was ${o}`),T(n==="bilinear"||n==="nearest",()=>`method must be bilinear or nearest, but was ${n}`);let u={image:i,boxes:a,boxInd:l},p={method:n,extrapolationValue:s,cropSize:o};return I.runKernel(nn,u,p)}var Bf=N({cropAndResize_:r0});function o0(r){let e=E(r,"image","flipLeftRight","float32");T(e.rank===4,()=>`Error in flipLeftRight: image must be rank 4,but got rank ${e.rank}.`);let t={image:e};return I.runKernel(mn,t,{})}var Uf=N({flipLeftRight_:o0});function n0(r){let e=E(r,"image","grayscaleToRGB"),t=e.rank-1,o=e.shape[t];T(e.rank>=2,()=>`Error in grayscaleToRGB: images must be at least rank 2, but got rank ${e.rank}.`),T(o===1,()=>`Error in grayscaleToRGB: last dimension of a grayscale image should be size 1, but got size ${o}.`);let n=new Array(e.rank);return n.fill(1,0,t),n[t]=3,Tf(e,n)}var Vf=N({grayscaleToRGB_:n0});function s0(r){let e=E(r,"image","RGBToGrayscale"),t=e.rank-1,o=e.shape[t];T(e.rank>=2,()=>`Error in RGBToGrayscale: images must be at least rank 2, but got rank ${e.rank}.`),T(o===3,()=>`Error in RGBToGrayscale: last dimension of an RGB image should be size 3, but got size ${o}.`);let n=e.dtype,s=Se(e,"float32"),i=Ce([.2989,.587,.114]),a;switch(e.rank){case 2:a=Gr("ij,j->i",s,i);break;case 3:a=Gr("ijk,k->ij",s,i);break;case 4:a=Gr("ijkl,l->ijk",s,i);break;case 5:a=Gr("ijklm,m->ijkl",s,i);break;case 6:a=Gr("ijklmn,n->ijklm",s,i);break;default:throw new Error("Not a valid tensor rank.")}return a=If(a,-1),Se(a,n)}var Wf=N({rgbToGrayscale_:s0});function i0(r,e,t=0,o=.5){let n=E(r,"image","rotateWithOffset","float32");T(n.rank===4,()=>`Error in rotateWithOffset: image must be rank 4,but got rank ${n.rank}.`);let s={image:n},i={radians:e,fillValue:t,center:o};return I.runKernel(Bn,s,i)}var Gf=N({rotateWithOffset_:i0});function Xe(r,e,t,o,n,s){o==null&&(o=.5),n==null&&(n=Number.NEGATIVE_INFINITY),s==null&&(s=0);let i=r.shape[0];return t=Math.min(t,i),T(0<=o&&o<=1,()=>`iouThreshold must be in [0, 1], but was '${o}'`),T(r.rank===2,()=>`boxes must be a 2D tensor, but was of rank '${r.rank}'`),T(r.shape[1]===4,()=>`boxes must have 4 columns, but 2nd dimension was ${r.shape[1]}`),T(e.rank===1,()=>"scores must be a 1D tensor"),T(e.shape[0]===i,()=>`scores has incompatible shape with boxes. Expected ${i}, but was ${e.shape[0]}`),T(0<=s&&s<=1,()=>`softNmsSigma must be in [0, 1], but was '${s}'`),{maxOutputSize:t,iouThreshold:o,scoreThreshold:n,softNmsSigma:s}}function a0(r,e,t,o=.5,n=Number.NEGATIVE_INFINITY){let s=E(r,"boxes","nonMaxSuppression","float32"),i=E(e,"scores","nonMaxSuppression","float32"),a=Xe(s,i,t,o,n);t=a.maxOutputSize,o=a.iouThreshold,n=a.scoreThreshold;let l={maxOutputSize:t,iouThreshold:o,scoreThreshold:n};return I.runKernel(yn,{boxes:s,scores:i},l)}var zf=N({nonMaxSuppression_:a0});function Hf(r,e,t){let o=l0(r,e,t),n=o<0?-(o+1):o;r.splice(n,0,e)}function l0(r,e,t){return u0(r,e,t||c0)}function c0(r,e){return r>e?1:r<e?-1:0}function u0(r,e,t){let o=0,n=r.length,s=0,i=!1;for(;o<n;){s=o+(n-o>>>1);let a=t(e,r[s]);a>0?o=s+1:(n=s,i=!a)}return i?o:-o-1}function is(r,e,t,o,n){return ol(r,e,t,o,n,0)}function as(r,e,t,o,n,s){return ol(r,e,t,o,n,0,!1,s,!0)}function ls(r,e,t,o,n,s){return ol(r,e,t,o,n,s,!0)}function ol(r,e,t,o,n,s,i=!1,a=!1,l=!1){let c=[];for(let h=0;h<e.length;h++)e[h]>n&&c.push({score:e[h],boxIndex:h,suppressBeginIndex:0});c.sort(Kf);let u=s>0?-.5/s:0,p=[],f=[];for(;p.length<t&&c.length>0;){let h=c.pop(),{score:g,boxIndex:C,suppressBeginIndex:w}=h;if(g<n)break;let v=!1;for(let $=p.length-1;$>=w;--$){let F=p0(r,C,p[$]);if(F>=o){v=!0;break}if(h.score=h.score*f0(o,u,F),h.score<=n)break}h.suppressBeginIndex=p.length,v||(h.score===g?(p.push(C),f.push(h.score)):h.score>n&&Hf(c,h,Kf))}let m=p.length,d=t-m;a&&d>0&&(p.push(...new Array(d).fill(0)),f.push(...new Array(d).fill(0)));let x={selectedIndices:p};return i&&(x.selectedScores=f),l&&(x.validOutputs=m),x}function p0(r,e,t){let o=r.subarray(e*4,e*4+4),n=r.subarray(t*4,t*4+4),s=Math.min(o[0],o[2]),i=Math.min(o[1],o[3]),a=Math.max(o[0],o[2]),l=Math.max(o[1],o[3]),c=Math.min(n[0],n[2]),u=Math.min(n[1],n[3]),p=Math.max(n[0],n[2]),f=Math.max(n[1],n[3]),m=(a-s)*(l-i),d=(p-c)*(f-u);if(m<=0||d<=0)return 0;let x=Math.max(s,c),h=Math.max(i,u),g=Math.min(a,p),C=Math.min(l,f),w=Math.max(g-x,0)*Math.max(C-h,0);return w/(m+d-w)}function f0(r,e,t){let o=Math.exp(e*t*t);return t<=r?o:0}function Kf(r,e){return r.score-e.score||r.score===e.score&&e.boxIndex-r.boxIndex}async function m0(r,e,t,o=.5,n=Number.NEGATIVE_INFINITY){let s=E(r,"boxes","nonMaxSuppressionAsync"),i=E(e,"scores","nonMaxSuppressionAsync"),a=Xe(s,i,t,o,n);t=a.maxOutputSize,o=a.iouThreshold,n=a.scoreThreshold;let l=await Promise.all([s.data(),i.data()]),c=l[0],u=l[1],{selectedIndices:p}=is(c,u,t,o,n);return s!==r&&s.dispose(),i!==e&&i.dispose(),Ce(p,"int32")}var qf=m0;function d0(r,e,t,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let i=E(r,"boxes","nonMaxSuppression"),a=E(e,"scores","nonMaxSuppression"),l=Xe(i,a,t,o,n,s);t=l.maxOutputSize,o=l.iouThreshold,n=l.scoreThreshold,s=l.softNmsSigma;let c={boxes:i,scores:a},u={maxOutputSize:t,iouThreshold:o,scoreThreshold:n,softNmsSigma:s},p=I.runKernel(Sn,c,u);return{selectedIndices:p[0],selectedScores:p[1]}}var Xf=N({nonMaxSuppressionWithScore_:d0});async function h0(r,e,t,o=.5,n=Number.NEGATIVE_INFINITY,s=0){let i=E(r,"boxes","nonMaxSuppressionAsync"),a=E(e,"scores","nonMaxSuppressionAsync"),l=Xe(i,a,t,o,n,s);t=l.maxOutputSize,o=l.iouThreshold,n=l.scoreThreshold,s=l.softNmsSigma;let c=await Promise.all([i.data(),a.data()]),u=c[0],p=c[1],{selectedIndices:f,selectedScores:m}=ls(u,p,t,o,n,s);return i!==r&&i.dispose(),a!==e&&a.dispose(),{selectedIndices:Ce(f,"int32"),selectedScores:Ce(m)}}var jf=h0;function g0(r,e,t,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let i=E(r,"boxes","nonMaxSuppression"),a=E(e,"scores","nonMaxSuppression"),l=Xe(i,a,t,o,n,null),c=l.maxOutputSize,u=l.iouThreshold,p=l.scoreThreshold,f={boxes:i,scores:a},m={maxOutputSize:c,iouThreshold:u,scoreThreshold:p,padToMaxOutputSize:s},d=I.runKernel(wn,f,m);return{selectedIndices:d[0],validOutputs:d[1]}}var Yf=N({nonMaxSuppressionPadded_:g0});async function x0(r,e,t,o=.5,n=Number.NEGATIVE_INFINITY,s=!1){let i=E(r,"boxes","nonMaxSuppressionAsync"),a=E(e,"scores","nonMaxSuppressionAsync"),l=Xe(i,a,t,o,n,null),c=l.maxOutputSize,u=l.iouThreshold,p=l.scoreThreshold,[f,m]=await Promise.all([i.data(),a.data()]),{selectedIndices:d,validOutputs:x}=as(f,m,c,u,p,s);return i!==r&&i.dispose(),a!==e&&a.dispose(),{selectedIndices:Ce(d,"int32"),validOutputs:be(x,"int32")}}var Zf=x0;function b0(r,e,t=!1,o=!1){let n=E(r,"images","resizeBilinear");T(n.rank===3||n.rank===4,()=>`Error in resizeBilinear: x must be rank 3 or 4, but got rank ${n.rank}.`),T(e.length===2,()=>`Error in resizeBilinear: new shape must 2D, but got shape ${e}.`),T(o===!1||t===!1,()=>"Error in resizeBilinear: If halfPixelCenters is true, alignCorners must be false.");let s=n,i=!1;n.rank===3&&(i=!0,s=ve(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=e,a={images:s},l={alignCorners:t,halfPixelCenters:o,size:e},c=I.runKernel(Rn,a,l);return i?ve(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var Qf=N({resizeBilinear_:b0});function C0(r,e,t=!1,o=!1){let n=E(r,"images","resizeNearestNeighbor");T(n.rank===3||n.rank===4,()=>`Error in resizeNearestNeighbor: x must be rank 3 or 4, but got rank ${n.rank}.`),T(e.length===2,()=>`Error in resizeNearestNeighbor: new shape must 2D, but got shape ${e}.`),T(n.dtype==="float32"||n.dtype==="int32",()=>"`images` must have `int32` or `float32` as dtype"),T(o===!1||t===!1,()=>"Error in resizeNearestNeighbor: If halfPixelCenters is true, alignCorners must be false.");let s=n,i=!1;n.rank===3&&(i=!0,s=ve(n,[1,n.shape[0],n.shape[1],n.shape[2]]));let[]=e,a={images:s},l={alignCorners:t,halfPixelCenters:o,size:e},c=I.runKernel(En,a,l);return i?ve(c,[c.shape[1],c.shape[2],c.shape[3]]):c}var Jf=N({resizeNearestNeighbor_:C0});function y0(r,e="binary",t=!1,o=.5){let n=E(r,"image","threshold"),s=.2989,i=.587,a=.114,l=n.shape[0]*n.shape[1],c=M(Ce([o]),255),u,p,f,m;if(T(n.rank===3,()=>`Error in threshold: image must be rank 3,but got rank ${n.rank}.`),T(n.shape[2]===3||n.shape[2]===1,()=>`Error in threshold: image color channel must be equal to 3 or 1but got ${n.shape[2]}.`),T(n.dtype==="int32"||n.dtype==="float32",()=>`Error in dtype: image dtype must be int32 or float32,but got dtype ${n.dtype}.`),T(e==="otsu"||e==="binary",()=>`Method must be binary or otsu, but was ${e}`),n.shape[2]===3){[u,p,f]=_f(n,[1,1,1],-1);let h=M(u,s),g=M(p,i),C=M(f,a);m=V(V(h,g),C)}else m=r;if(e==="otsu"){let h=df(Se(Ff(m),"int32"),zp([]),256);c=w0(h,l)}let d=t?Ef(m,c):tl(m,c);return Se(M(d,255),"int32")}function w0(r,e){let t=Ce([-1]),o=Ce([0]),n=Ce([0]),s,i,a,l,c,u;for(let p=0;p<r.size-1;p++){s=Za(r,0,p+1),i=Za(r,p+1),c=ae(It(s),e),u=ae(It(i),e);let f=It(M(s,rl(0,s.size)));a=ae(f,It(s));let m=Wr(i.shape,s.size),d=V(rl(0,i.size),m),x=M(i,d);l=ae(It(x),It(i));let h=qe(a,l),g=qe(a,l),C=M(c,u);n=M(M(C,h),g);let w=tl(n,o);o=Qa(w,n,o),t=Qa(w,Ce([p]),t)}return t}var em=N({threshold_:y0});function S0(r,e,t="nearest",o="constant",n=0,s){let i=E(r,"image","transform","float32"),a=E(e,"transforms","transform","float32");T(i.rank===4,()=>`Error in transform: image must be rank 4,but got rank ${i.rank}.`),T(a.rank===2&&(a.shape[0]===i.shape[0]||a.shape[0]===1)&&a.shape[1]===8,()=>"Error in transform: Input transform should be batch x 8 or 1 x 8"),T(s==null||s.length===2,()=>`Error in transform: outputShape must be [height, width] or null, but got ${s}.`);let l={image:i,transforms:a},c={interpolation:t,fillMode:o,fillValue:n,outputShape:s};return I.runKernel(On,l,c)}var tm=N({transform_:S0});var v0={flipLeftRight:Uf,grayscaleToRGB:Vf,resizeNearestNeighbor:Jf,resizeBilinear:Qf,rgbToGrayscale:Wf,rotateWithOffset:Gf,cropAndResize:Bf,nonMaxSuppression:zf,nonMaxSuppressionAsync:qf,nonMaxSuppressionWithScore:Xf,nonMaxSuppressionWithScoreAsync:jf,nonMaxSuppressionPadded:Yf,nonMaxSuppressionPaddedAsync:Zf,threshold:em,transform:tm};var I0=new Map,T0=new Map,cs=class{getClassName(){return this.constructor.className}static fromConfig(e,t){return new e(t)}},nl=class r{constructor(){this.classNameMap={}}static getMap(){return r.instance==null&&(r.instance=new r),r.instance}static register(e){r.getMap().classNameMap[e.className]=[e,e.fromConfig]}};function rm(r,e,t){T(r.className!=null,()=>"Class being registered does not have the static className property defined."),T(typeof r.className=="string",()=>"className is required to be a string, but got type "+typeof r.className),T(r.className.length>0,()=>"Class being registered has an empty-string as its className, which is disallowed."),typeof e>"u"&&(e="Custom"),typeof t>"u"&&(t=r.className);let o=t,n=e+">"+o;return nl.register(r),I0.set(n,r),T0.set(r,n),r}var $e=class extends cs{minimize(e,t=!1,o){let{value:n,grads:s}=this.computeGradients(e,o);if(o!=null){let i=o.map(a=>({name:a.name,tensor:s[a.name]}));this.applyGradients(i)}else this.applyGradients(s);return se(s),t?n:(n.dispose(),null)}get iterations(){return this.iterations_==null&&(this.iterations_=0),this.iterations_}incrementIterations(){this.iterations_=this.iterations+1}computeGradients(e,t){return Rf(e,t)}dispose(){this.iterations_!=null&&se(this.iterations_)}async saveIterations(){return this.iterations_==null&&(this.iterations_=0),{name:"iter",tensor:be(this.iterations_,"int32")}}async getWeights(){throw new Error("getWeights() is not implemented for this optimizer yet.")}async setWeights(e){throw new Error(`setWeights() is not implemented for this optimizer class ${this.getClassName()}`)}async extractIterations(e){return this.iterations_=(await e[0].tensor.data())[0],e.slice(1)}};Object.defineProperty($e,Symbol.hasInstance,{value:r=>r.minimize!=null&&r.computeGradients!=null&&r.applyGradients!=null});var us=class extends $e{static get className(){return"Adadelta"}constructor(e,t,o=null){super(),this.learningRate=e,this.rho=t,this.epsilon=o,this.accumulatedGrads=[],this.accumulatedUpdates=[],o==null&&(this.epsilon=I.backend.epsilon())}applyGradients(e){(Array.isArray(e)?e.map(o=>o.name):Object.keys(e)).forEach((o,n)=>{let s=I.registeredVariables[o],i=!1;this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accum_grad`,variable:q(()=>Te(s).variable(i))}),this.accumulatedUpdates[n]==null&&(this.accumulatedUpdates[n]={originalName:`${o}/accum_var`,variable:q(()=>Te(s).variable(i))});let a=Array.isArray(e)?e[n].tensor:e[o];if(a==null)return;let l=this.accumulatedGrads[n].variable,c=this.accumulatedUpdates[n].variable;q(()=>{let u=V(M(l,this.rho),M(ot(a),1-this.rho)),p=M(ae(rt(V(c,this.epsilon)),rt(V(l,this.epsilon))),a),f=V(M(c,this.rho),M(ot(p),1-this.rho));l.assign(u),c.assign(f);let m=V(M(p,-this.learningRate),s);s.assign(m)})}),this.incrementIterations()}dispose(){this.accumulatedUpdates!=null&&(se(this.accumulatedGrads.map(e=>e.variable)),se(this.accumulatedUpdates.map(e=>e.variable)))}async getWeights(){let e=[...this.accumulatedGrads,...this.accumulatedUpdates];return[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=e.length/2,o=!1;this.accumulatedGrads=e.slice(0,t).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedUpdates=e.slice(t,t*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,rho:this.rho,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.rho,t.epsilon)}};var ps=class extends $e{static get className(){return"Adagrad"}constructor(e,t=.1){super(),this.learningRate=e,this.initialAccumulatorValue=t,this.accumulatedGrads=[]}applyGradients(e){(Array.isArray(e)?e.map(o=>o.name):Object.keys(e)).forEach((o,n)=>{let s=I.registeredVariables[o];this.accumulatedGrads[n]==null&&(this.accumulatedGrads[n]={originalName:`${o}/accumulator`,variable:q(()=>Wr(s.shape,this.initialAccumulatorValue).variable(!1))});let i=Array.isArray(e)?e[n].tensor:e[o];if(i==null)return;let a=this.accumulatedGrads[n].variable;q(()=>{let l=V(a,ot(i));a.assign(l);let c=V(M(ae(i,rt(V(l,I.backend.epsilon()))),-this.learningRate),s);s.assign(c)})}),this.incrementIterations()}dispose(){this.accumulatedGrads!=null&&se(this.accumulatedGrads.map(e=>e.variable))}async getWeights(){return[await this.saveIterations()].concat(this.accumulatedGrads.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=!1;this.accumulatedGrads=e.map(o=>({originalName:o.name,variable:o.tensor.variable(t)}))}getConfig(){return{learningRate:this.learningRate,initialAccumulatorValue:this.initialAccumulatorValue}}static fromConfig(e,t){return new e(t.learningRate,t.initialAccumulatorValue)}};var fs=class extends $e{static get className(){return"Adam"}constructor(e,t,o,n=null){super(),this.learningRate=e,this.beta1=t,this.beta2=o,this.epsilon=n,this.accumulatedFirstMoment=[],this.accumulatedSecondMoment=[],q(()=>{this.accBeta1=be(t).variable(),this.accBeta2=be(o).variable()}),n==null&&(this.epsilon=I.backend.epsilon())}applyGradients(e){let t=Array.isArray(e)?e.map(o=>o.name):Object.keys(e);q(()=>{let o=qe(1,this.accBeta1),n=qe(1,this.accBeta2);t.forEach((s,i)=>{let a=I.registeredVariables[s],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:q(()=>Te(a).variable(l))}),this.accumulatedSecondMoment[i]==null&&(this.accumulatedSecondMoment[i]={originalName:`${s}/v`,variable:q(()=>Te(a).variable(l))});let c=Array.isArray(e)?e[i].tensor:e[s];if(c==null)return;let u=this.accumulatedFirstMoment[i].variable,p=this.accumulatedSecondMoment[i].variable,f=V(M(u,this.beta1),M(c,1-this.beta1)),m=V(M(p,this.beta2),M(ot(c),1-this.beta2)),d=ae(f,o),x=ae(m,n);u.assign(f),p.assign(m);let h=V(M(ae(d,V(rt(x),this.epsilon)),-this.learningRate),a);a.assign(h)}),this.accBeta1.assign(M(this.accBeta1,this.beta1)),this.accBeta2.assign(M(this.accBeta2,this.beta2))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.accBeta2.dispose(),this.accumulatedFirstMoment!=null&&se(this.accumulatedFirstMoment.map(e=>e.variable)),this.accumulatedSecondMoment!=null&&se(this.accumulatedSecondMoment.map(e=>e.variable))}async getWeights(){let e=[...this.accumulatedFirstMoment,...this.accumulatedSecondMoment];return[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e),q(()=>{this.accBeta1.assign(el(this.beta1,this.iterations_+1)),this.accBeta2.assign(el(this.beta2,this.iterations_+1))});let t=e.length/2,o=!1;this.accumulatedFirstMoment=e.slice(0,t).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedSecondMoment=e.slice(t,t*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)}))}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon)}};var ms=class extends $e{static get className(){return"Adamax"}constructor(e,t,o,n=null,s=0){super(),this.learningRate=e,this.beta1=t,this.beta2=o,this.epsilon=n,this.decay=s,this.accumulatedFirstMoment=[],this.accumulatedWeightedInfNorm=[],q(()=>{this.iteration=be(0).variable(),this.accBeta1=be(t).variable()}),n==null&&(this.epsilon=I.backend.epsilon())}applyGradients(e){let t=Array.isArray(e)?e.map(o=>o.name):Object.keys(e);q(()=>{let o=qe(1,this.accBeta1),n=ae(-this.learningRate,V(M(this.iteration,this.decay),1));t.forEach((s,i)=>{let a=I.registeredVariables[s],l=!1;this.accumulatedFirstMoment[i]==null&&(this.accumulatedFirstMoment[i]={originalName:`${s}/m`,variable:Te(a).variable(l)}),this.accumulatedWeightedInfNorm[i]==null&&(this.accumulatedWeightedInfNorm[i]={originalName:`${s}/v`,variable:Te(a).variable(l)});let c=Array.isArray(e)?e[i].tensor:e[s];if(c==null)return;let u=this.accumulatedFirstMoment[i].variable,p=this.accumulatedWeightedInfNorm[i].variable,f=V(M(u,this.beta1),M(c,1-this.beta1)),m=M(p,this.beta2),d=cf(c),x=Nf(m,d);u.assign(f),p.assign(x);let h=V(M(ae(n,o),ae(f,V(x,this.epsilon))),a);a.assign(h)}),this.iteration.assign(V(this.iteration,1)),this.accBeta1.assign(M(this.accBeta1,this.beta1))}),this.incrementIterations()}dispose(){this.accBeta1.dispose(),this.iteration.dispose(),this.accumulatedFirstMoment!=null&&se(this.accumulatedFirstMoment.map(e=>e.variable)),this.accumulatedWeightedInfNorm!=null&&se(this.accumulatedWeightedInfNorm.map(e=>e.variable))}async getWeights(){throw new Error("getWeights() is not implemented for Adamax yet.")}async setWeights(e){throw new Error("setWeights() is not implemented for Adamax yet.")}getConfig(){return{learningRate:this.learningRate,beta1:this.beta1,beta2:this.beta2,epsilon:this.epsilon,decay:this.decay}}static fromConfig(e,t){return new e(t.learningRate,t.beta1,t.beta2,t.epsilon,t.decay)}};var zr=class extends $e{static get className(){return"SGD"}constructor(e){super(),this.learningRate=e,this.setLearningRate(e)}applyGradients(e){(Array.isArray(e)?e.map(o=>o.name):Object.keys(e)).forEach((o,n)=>{let s=Array.isArray(e)?e[n].tensor:e[o];if(s==null)return;let i=I.registeredVariables[o];q(()=>{let a=V(M(this.c,s),i);i.assign(a)})}),this.incrementIterations()}setLearningRate(e){this.learningRate=e,this.c!=null&&this.c.dispose(),this.c=Hp(be(-e))}dispose(){this.c.dispose()}async getWeights(){return[await this.saveIterations()]}async setWeights(e){if(e=await this.extractIterations(e),e.length!==0)throw new Error("SGD optimizer does not have settable weights.")}getConfig(){return{learningRate:this.learningRate}}static fromConfig(e,t){return new e(t.learningRate)}};var ds=class extends zr{static get className(){return"Momentum"}constructor(e,t,o=!1){super(e),this.learningRate=e,this.momentum=t,this.useNesterov=o,this.accumulations=[],this.m=be(this.momentum)}applyGradients(e){(Array.isArray(e)?e.map(o=>o.name):Object.keys(e)).forEach((o,n)=>{let s=I.registeredVariables[o];this.accumulations[n]==null&&(this.accumulations[n]={originalName:`${o}/momentum`,variable:q(()=>Te(s).variable(!1))});let i=this.accumulations[n].variable,a=Array.isArray(e)?e[n].tensor:e[o];a!=null&&q(()=>{let l,c=V(M(this.m,i),a);this.useNesterov?l=V(M(this.c,V(a,M(c,this.m))),s):l=V(M(this.c,c),s),i.assign(c),s.assign(l)})}),this.incrementIterations()}dispose(){this.m.dispose(),this.accumulations!=null&&se(this.accumulations.map(e=>e.variable))}setMomentum(e){this.momentum=e}async getWeights(){return[await this.saveIterations()].concat(this.accumulations.map(e=>({name:e.originalName,tensor:e.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=!1;this.accumulations=e.map(o=>({originalName:o.name,variable:o.tensor.variable(t)}))}getConfig(){return{learningRate:this.learningRate,momentum:this.momentum,useNesterov:this.useNesterov}}static fromConfig(e,t){return new e(t.learningRate,t.momentum,t.useNesterov)}};var hs=class extends $e{static get className(){return"RMSProp"}constructor(e,t=.9,o=0,n=null,s=!1){if(super(),this.learningRate=e,this.decay=t,this.momentum=o,this.epsilon=n,this.accumulatedMeanSquares=[],this.accumulatedMoments=[],this.accumulatedMeanGrads=[],this.centered=s,n==null&&(this.epsilon=I.backend.epsilon()),e==null)throw new Error("learningRate for RMSPropOptimizer must be defined.")}applyGradients(e){(Array.isArray(e)?e.map(o=>o.name):Object.keys(e)).forEach((o,n)=>{let s=I.registeredVariables[o],i=!1;this.accumulatedMeanSquares[n]==null&&(this.accumulatedMeanSquares[n]={originalName:`${o}/rms`,variable:q(()=>Te(s).variable(i))}),this.accumulatedMoments[n]==null&&(this.accumulatedMoments[n]={originalName:`${o}/momentum`,variable:q(()=>Te(s).variable(i))}),this.accumulatedMeanGrads[n]==null&&this.centered&&(this.accumulatedMeanGrads[n]={originalName:`${o}/mg`,variable:q(()=>Te(s).variable(i))});let a=Array.isArray(e)?e[n].tensor:e[o];if(a==null)return;let l=this.accumulatedMeanSquares[n].variable,c=this.accumulatedMoments[n].variable;q(()=>{let u=V(M(l,this.decay),M(ot(a),1-this.decay));if(this.centered){let p=this.accumulatedMeanGrads[n].variable,f=V(M(p,this.decay),M(a,1-this.decay)),m=ae(M(a,this.learningRate),rt(qe(u,V(ot(f),this.epsilon)))),d=V(M(c,this.momentum),m);l.assign(u),p.assign(f),c.assign(d);let x=qe(s,d);s.assign(x)}else{let p=V(M(l,this.decay),M(ot(a),1-this.decay)),f=V(M(c,this.momentum),ae(M(a,this.learningRate),rt(V(p,this.epsilon))));l.assign(p),c.assign(f);let m=qe(s,f);s.assign(m)}})}),this.incrementIterations()}dispose(){this.accumulatedMeanSquares!=null&&se(this.accumulatedMeanSquares.map(e=>e.variable)),this.accumulatedMeanGrads!=null&&this.centered&&se(this.accumulatedMeanGrads.map(e=>e.variable)),this.accumulatedMoments!=null&&se(this.accumulatedMoments.map(e=>e.variable))}async getWeights(){let e=[...this.accumulatedMeanSquares,...this.accumulatedMoments];return this.centered&&e.push(...this.accumulatedMeanGrads),[await this.saveIterations()].concat(e.map(t=>({name:t.originalName,tensor:t.variable})))}async setWeights(e){e=await this.extractIterations(e);let t=this.centered?e.length/3:e.length/2,o=!1;this.accumulatedMeanSquares=e.slice(0,t).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.accumulatedMoments=e.slice(t,t*2).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})),this.centered&&(this.accumulatedMeanGrads=e.slice(t*2,t*3).map(n=>({originalName:n.name,variable:n.tensor.variable(o)})))}getConfig(){return{learningRate:this.learningRate,decay:this.decay,momentum:this.momentum,epsilon:this.epsilon,centered:this.centered}}static fromConfig(e,t){return new e(t.learningRate,t.decay,t.momentum,t.epsilon,t.centered)}};var $0=[us,ps,fs,ms,ds,hs,zr];function om(){for(let r of $0)rm(r)}var E0="model",R0=".json",N0=".weights.bin";function nm(r){return new Promise(e=>setTimeout(e)).then(r)}var Hr=class r{constructor(e){if(!S().getBool("IS_BROWSER"))throw new Error("browserDownloads() cannot proceed because the current environment is not a browser.");e.startsWith(r.URL_SCHEME)&&(e=e.slice(r.URL_SCHEME.length)),(e==null||e.length===0)&&(e=E0),this.modelJsonFileName=e+R0,this.weightDataFileName=e+N0}async save(e){if(typeof document>"u")throw new Error("Browser downloads are not supported in this environment since `document` is not present");let t=Oe.join(e.weightData),o=window.URL.createObjectURL(new Blob([t],{type:"application/octet-stream"}));if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserDownloads.save() does not support saving model topology in binary formats yet.");{let n=[{paths:["./"+this.weightDataFileName],weights:e.weightSpecs}],s=Yn(e,n),i=window.URL.createObjectURL(new Blob([JSON.stringify(s)],{type:"application/json"})),a=this.modelJsonAnchor==null?document.createElement("a"):this.modelJsonAnchor;if(a.download=this.modelJsonFileName,a.href=i,await nm(()=>a.dispatchEvent(new MouseEvent("click"))),e.weightData!=null){let l=this.weightDataAnchor==null?document.createElement("a"):this.weightDataAnchor;l.download=this.weightDataFileName,l.href=o,await nm(()=>l.dispatchEvent(new MouseEvent("click")))}return{modelArtifactsInfo:St(e)}}}};Hr.URL_SCHEME="downloads://";var k0=r=>S().getBool("IS_BROWSER")&&!Array.isArray(r)&&r.startsWith(Hr.URL_SCHEME)?A0(r.slice(Hr.URL_SCHEME.length)):null;Le.registerSaveRouter(k0);function A0(r="model"){return new Hr(r)}function sl(r,e,t,o){i(r),t=t??0,o=o??1,a(t,o);let n=0,s=l=>(l.then(c=>{let u=t+ ++n/r.length*(o-t);return e(u),c}),l);function i(l){T(l!=null&&Array.isArray(l)&&l.length>0,()=>"promises must be a none empty array")}function a(l,c){T(l>=0&&l<=1,()=>`Progress fraction must be in range [0, 1], but got startFraction ${l}`),T(c>=0&&c<=1,()=>`Progress fraction must be in range [0, 1], but got endFraction ${c}`),T(c>=l,()=>`startFraction must be no more than endFraction, but got startFraction ${l} and endFraction ${c}`)}return Promise.all(r.map(s))}async function sm(r,e){e==null&&(e={});let t=e.fetchFunc==null?S().platform.fetch:e.fetchFunc,o=r.map(p=>t(p,e.requestInit,{isBinary:!0})),a=(e.onProgress==null?await Promise.all(o):await sl(o,e.onProgress,0,.5)).map(p=>p.arrayBuffer());return e.onProgress==null?await Promise.all(a):await sl(a,e.onProgress,.5,1)}function im(r,e){var t;let o=e.fetchFunc==null?S().platform.fetch:e.fetchFunc,n=0,s;return(t=e.onProgress)===null||t===void 0||t.call(e,0),new ReadableStream({pull:async i=>{for(var a;n<r.length;){s||(s=(await o(r[n],e.requestInit,{isBinary:!0})).body.getReader());let{done:l,value:c}=await s.read();if(l){n++,s=void 0,(a=e.onProgress)===null||a===void 0||a.call(e,n/r.length);continue}i.enqueue(c);return}i.close()}})}var _0="application/octet-stream",D0="application/json",No=class{constructor(e,t){if(this.DEFAULT_METHOD="POST",t==null&&(t={}),this.weightPathPrefix=t.weightPathPrefix,this.weightUrlConverter=t.weightUrlConverter,t.fetchFunc!=null?(T(typeof t.fetchFunc=="function",()=>"Must pass a function that matches the signature of `fetch` (see https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API)"),this.fetch=t.fetchFunc):this.fetch=S().platform.fetch,T(e!=null&&e.length>0,()=>"URL path for http must not be null, undefined or empty."),Array.isArray(e)&&T(e.length===2,()=>`URL paths for http must have a length of 2, (actual length is ${e.length}).`),this.path=e,t.requestInit!=null&&t.requestInit.body!=null)throw new Error("requestInit is expected to have no pre-existing body, but has one.");this.requestInit=t.requestInit||{},this.loadOptions=t}async save(e){if(e.modelTopology instanceof ArrayBuffer)throw new Error("BrowserHTTPRequest.save() does not support saving model topology in binary formats yet.");let t=Object.assign({method:this.DEFAULT_METHOD},this.requestInit);t.body=new FormData;let o=[{paths:["./model.weights.bin"],weights:e.weightSpecs}],n=Yn(e,o);if(t.body.append("model.json",new Blob([JSON.stringify(n)],{type:D0}),"model.json"),e.weightData!=null){let i=Oe.join(e.weightData);t.body.append("model.weights.bin",new Blob([i],{type:_0}),"model.weights.bin")}let s=await this.fetch(this.path,t);if(s.ok)return{modelArtifactsInfo:St(e),responses:[s]};throw new Error(`BrowserHTTPRequest.save() failed due to HTTP response status ${s.status}.`)}async loadModelJSON(){let e=await this.fetch(this.path,this.requestInit);if(!e.ok)throw new Error(`Request to ${this.path} failed with status code ${e.status}. Please verify this URL points to the model JSON of the model to load.`);let t;try{t=await e.json()}catch{let i=`Failed to parse model JSON of response from ${this.path}.`;throw this.path.endsWith(".pb")?i+=" Your path contains a .pb file extension. Support for .pb models have been removed in TensorFlow.js 1.0 in favor of .json models. You can re-convert your Python TensorFlow model using the TensorFlow.js 1.0 conversion scripts or you can convert your.pb models with the 'pb2json'NPM script in the tensorflow/tfjs-converter repository.":i+=" Please make sure the server is serving valid JSON for this request.",new Error(i)}let o=t.modelTopology,n=t.weightsManifest;if(o==null&&n==null)throw new Error(`The JSON from HTTP path ${this.path} contains neither model topology or manifest for weights.`);return t}async load(){if(this.loadOptions.streamWeights)return this.loadStream();let e=await this.loadModelJSON();return Zn(e,t=>this.loadWeights(t))}async loadStream(){let e=await this.loadModelJSON(),t=await this.getWeightUrls(e.weightsManifest),o=Qn(e.weightsManifest),n=()=>im(t,this.loadOptions);return Object.assign(Object.assign({},e),{weightSpecs:o,getWeightStream:n})}async getWeightUrls(e){let t=Array.isArray(this.path)?this.path[1]:this.path,[o,n]=P0(t),s=this.weightPathPrefix||o,i=[],a=[];for(let l of e)for(let c of l.paths)this.weightUrlConverter!=null?a.push(this.weightUrlConverter(c)):i.push(s+c+n);return this.weightUrlConverter&&i.push(...await Promise.all(a)),i}async loadWeights(e){let t=await this.getWeightUrls(e),o=Qn(e),n=await sm(t,this.loadOptions);return[o,n]}};No.URL_SCHEME_REGEX=/^https?:\/\//;function P0(r){let e=r.lastIndexOf("/"),t=r.lastIndexOf("?"),o=r.substring(0,e),n=t>e?r.substring(t):"";return[o+"/",n]}function il(r){return r.match(No.URL_SCHEME_REGEX)!=null}var am=(r,e)=>{if(typeof fetch>"u"&&(e==null||e.fetchFunc==null))return null;{let t=!0;if(Array.isArray(r)?t=r.every(o=>il(o)):t=il(r),t)return lm(r,e)}return null};Le.registerSaveRouter(am);Le.registerLoadRouter(am);function lm(r,e){return new No(r,e)}var al={};xt(al,{draw:()=>z0,fromPixels:()=>H0,fromPixelsAsync:()=>V0,toPixels:()=>G0});var rr,cm=!1;function um(r,e=3){if(e>4)throw new Error("Cannot construct Tensor with more than 4 channels from pixels.");if(r==null)throw new Error("pixels passed to tf.browser.fromPixels() can not be null");let t=!1,o=!1,n=!1,s=!1,i=!1,a=!1;if(r.data instanceof Uint8Array)t=!0;else if(typeof ImageData<"u"&&r instanceof ImageData)o=!0;else if(typeof HTMLVideoElement<"u"&&r instanceof HTMLVideoElement)n=!0;else if(typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement)s=!0;else if(r.getContext!=null)i=!0;else if(typeof ImageBitmap<"u"&&r instanceof ImageBitmap)a=!0;else throw new Error(`pixels passed to tf.browser.fromPixels() must be either an HTMLVideoElement, HTMLImageElement, HTMLCanvasElement, ImageData in browser, or OffscreenCanvas, ImageData in webworker or {data: Uint32Array, width: number, height: number}, but was ${r.constructor.name}`);if(Ar(bo,I.backendName)!=null){let d={pixels:r},x={numChannels:e};return I.runKernel(bo,d,x)}let[c,u]=n?[r.videoWidth,r.videoHeight]:[r.width,r.height],p;if(i)p=r.getContext("2d").getImageData(0,0,c,u).data;else if(o||t)p=r.data;else if(s||n||a){if(rr==null)if(typeof document>"u")if(typeof OffscreenCanvas<"u"&&typeof OffscreenCanvasRenderingContext2D<"u")rr=new OffscreenCanvas(1,1).getContext("2d");else throw new Error("Cannot parse input in current context. Reason: OffscreenCanvas Context2D rendering is not supported.");else rr=document.createElement("canvas").getContext("2d",{willReadFrequently:!0});rr.canvas.width=c,rr.canvas.height=u,rr.drawImage(r,0,0,c,u),p=rr.getImageData(0,0,c,u).data}let f;if(e===4)f=new Int32Array(p);else{let d=c*u;f=new Int32Array(d*e);for(let x=0;x<d;x++)for(let h=0;h<e;++h)f[x*e+h]=p[x*4+h]}return Pf(f,[u,c,e],"int32")}function L0(r){return r!=null&&r.data instanceof Uint8Array}function M0(){return typeof window<"u"&&typeof ImageBitmap<"u"&&window.hasOwnProperty("createImageBitmap")}function B0(r){return r!=null&&r.width!==0&&r.height!==0}function U0(r){return M0()&&!(r instanceof ImageBitmap)&&B0(r)&&!L0(r)}async function V0(r,e=3){let t=null;if(S().getBool("WRAP_TO_IMAGEBITMAP")&&U0(r)){let o;try{o=await createImageBitmap(r,{premultiplyAlpha:"none"})}catch{o=null}o!=null&&o.width===r.width&&o.height===r.height?t=o:t=r}else t=r;return um(t,e)}function pm(r){if(r.rank!==2&&r.rank!==3)throw new Error(`toPixels only supports rank 2 or 3 tensors, got rank ${r.rank}.`);let e=r.rank===2?1:r.shape[2];if(e>4||e===2)throw new Error(`toPixels only supports depth of size 1, 3 or 4 but got ${e}`);if(r.dtype!=="float32"&&r.dtype!=="int32")throw new Error(`Unsupported type for toPixels: ${r.dtype}. Please use float32 or int32 tensors.`)}function W0(r){let e=r?.alpha||1;if(e>1||e<0)throw new Error(`Alpha value ${e} is suppoed to be in range [0 - 1].`)}async function G0(r,e){let t=E(r,"img","toPixels");if(!(r instanceof ie)){let c=t;t=Se(c,"int32"),c.dispose()}pm(t);let[o,n]=t.shape.slice(0,2),s=t.rank===2?1:t.shape[2],i=await t.data(),a=t.dtype==="float32"?255:1,l=new Uint8ClampedArray(n*o*4);for(let c=0;c<o*n;++c){let u=[0,0,0,255];for(let f=0;f<s;f++){let m=i[c*s+f];if(t.dtype==="float32"){if(m<0||m>1)throw new Error(`Tensor values for a float32 Tensor must be in the range [0 - 1] but encountered ${m}.`)}else if(t.dtype==="int32"&&(m<0||m>255))throw new Error(`Tensor values for a int32 Tensor must be in the range [0 - 255] but encountered ${m}.`);s===1?(u[0]=m*a,u[1]=m*a,u[2]=m*a):u[f]=m*a}let p=c*4;l[p+0]=Math.round(u[0]),l[p+1]=Math.round(u[1]),l[p+2]=Math.round(u[2]),l[p+3]=Math.round(u[3])}if(e!=null){cm||Ar(xa,I.backendName)!=null&&(console.warn("tf.browser.toPixels is not efficient to draw tensor on canvas. Please try tf.browser.draw instead."),cm=!0),e.width=n,e.height=o;let c=e.getContext("2d"),u=new ImageData(l,n,o);c.putImageData(u,0,0)}return t!==r&&t.dispose(),l}function z0(r,e,t){let o=E(r,"img","draw");if(!(r instanceof ie)){let i=o;o=Se(i,"int32"),i.dispose()}pm(o),W0(t?.imageOptions);let n={image:o},s={canvas:e,options:t};I.runKernel(xa,n,s)}var H0=N({fromPixels_:um});function K0(r,e){let t=r.shape.length,o=e.shape.length;if(t<1)throw new Error(`tf.gatherND() expects the input to be rank 1 or higher, but the rank was ${t}.`);if(o<1)throw new Error(`tf.gatherND() expects the indices to be rank 1 or higher, but the rank was ${o}.`);if(e.dtype!=="int32")throw new Error(`tf.gatherND() expects the indices to be int32 type, but the dtype was ${e.dtype}.`);if(e.shape[o-1]>t)throw new Error(`index innermost dimension length must be <= tensor rank; saw: ${e.shape[o-1]} vs. ${t}`);if(oe(r.shape)===0)throw new Error(`Requested more than 0 entries, but input is empty. Input shape: ${r.shape}.`);let n=e.shape,s=n[n.length-1],i=1;for(let p=0;p<n.length-1;++p)i*=n[p];let a=r.shape,l=n.slice();l.pop();let c=1;for(let p=s;p<t;++p)c*=a[p],l.push(a[p]);let u=[...at(r.shape).map(p=>p/c),1].slice(0,s);return[l,i,c,u]}var Ee={};xt(Ee,{assertParamsValid:()=>X0,computeFlatOffset:()=>J0,computeOutShape:()=>Y0,getNormalizedAxes:()=>Z0,isSliceContinous:()=>Q0,maskToAxes:()=>j0,parseSliceParams:()=>eS,sliceInfo:()=>tS,startForAxis:()=>Cm,startIndicesWithElidedDims:()=>gm,stopForAxis:()=>ym,stopIndicesWithElidedDims:()=>xm,stridesForAxis:()=>bm,stridesWithElidedDims:()=>mm});var ll=-2,q0=-1;function X0(r,e,t){let o=r.shape.length;T(o===e.length,()=>`Error in slice${o}D: Length of begin ${e} must match the rank of the array (${o}).`),T(o===t.length,()=>`Error in slice${o}D: Length of size ${t} must match the rank of the array (${o}).`);for(let n=0;n<o;++n)T(e[n]+t[n]<=r.shape[n],()=>`Error in slice${o}D: begin[${n}] + size[${n}] (${e[n]+t[n]}) would overflow input.shape[${n}] (${r.shape[n]})`)}function j0(r){let e=[],t=0;for(;r>0;)r&1&&e.push(t),r/=2,t++;return e}function Y0(r,e,t){let o=[];for(let n=0;n<r.length;n++)o[n]=Math.ceil((e[n]-r[n])/t[n]);return o}function mm(r,e,t,o){let n=[...r];for(let s=n.length;s<o.length;s++)n.push(1);for(let s=0;s<t;s++)s===0?n[e]=1:(n.splice(e,0,1),n.pop());return n}function dm(r,e,t){return t<=r?t:t-(e-1)}function hm(r,e){let t=[];for(let o=0;o<r;o++)t.push(e+o);return t}function Z0(r,e,t,o,n,s,i,a,l){let c=r.length,u=new Array(c),p=new Array(c),f=new Array(c);if(e.length&&t>0){let m=e[0],d=t+1;u=gm(i,m,d,o,r),p=xm(a,m,d,n,r),f=mm(s,m,d,r)}else for(let m=0;m<c;m++)u[m]=Cm(i,o,s,r,m,l),p[m]=ym(a,n,s,r,m,l),f[m]=bm(s,m,l);return{begin:u,end:p,strides:f}}function gm(r,e,t,o,n){let s=[...n],i=hm(t,e);for(let a=0;a<s.length;a++)if(i.indexOf(a)>-1)s[a]=0;else{let l=dm(e,t,a),c=o[l];r&1<<l&&(c=0),s[a]=c}return s}function xm(r,e,t,o,n){let s=[...n],i=hm(t,e);for(let a=0;a<s.length;a++)if(i.indexOf(a)>-1)s[a]=Number.MAX_SAFE_INTEGER;else{let l=dm(e,t,a),c=o[l];r&1<<l&&(c=Number.MAX_SAFE_INTEGER),s[a]=c}for(let a=0;a<s.length;a++){let l=n[a];s[a]<0&&(s[a]+=l),s[a]=gr(0,s[a],n[a])}return s}function bm(r,e,t){let o=r[e];return(t&1<<e||o==null)&&(o=1),o}function Cm(r,e,t,o,n,s){let i=e[n],a=t[n]||1;(r&1<<n||s&1<<n||i==null)&&(a>0?i=Number.MIN_SAFE_INTEGER:i=Number.MAX_SAFE_INTEGER);let l=o[n];return i<0&&(i+=l),i=gr(0,i,l-1),i}function ym(r,e,t,o,n,s){let i=e[n],a=t[n]||1;(r&1<<n||s&1<<n||i==null)&&(a>0?i=Number.MAX_SAFE_INTEGER:i=Number.MIN_SAFE_INTEGER);let l=o[n];return i<0&&(i+=l),a>0?i=gr(0,i,l):i=gr(-1,i,l-1),i}function Q0(r,e,t){let o=t.length;for(let n=0;n<t.length;n++)if(t[n]>1){o=n;break}for(let n=o+1;n<t.length;n++)if(e[n]>0||t[n]!==r[n])return!1;return!0}function J0(r,e){let t=r.length>0?r[r.length-1]:1;for(let o=0;o<r.length-1;o++)t+=r[o]*e[o];return t}function eS(r,e,t){let o,n=r.shape.length;typeof e=="number"?o=[e,...new Array(n-1).fill(0)]:e.length<n?o=e.concat(new Array(n-e.length).fill(0)):o=e.slice(),o.forEach(i=>{T(i!==-1,()=>"slice() does not support negative begin indexing.")});let s;return t==null?s=new Array(n).fill(-1):typeof t=="number"?s=[t,...new Array(n-1).fill(-1)]:t.length<n?s=t.concat(new Array(n-t.length).fill(-1)):s=t,s=s.map((i,a)=>i>=0?i:(T(i===-1,()=>`Negative size values should be exactly -1 but got ${i} for the slice() size at index ${a}.`),r.shape[a]-o[a])),[o,s]}function tS(r,e,t,o,n,s,i,a,l){let c;if(o==null?(c=new Array(e.length),c.fill(1)):c=o,i!=null&&(i&i-1)!==0)throw new Error("Multiple ellipses in slice is not allowed.");let u=!1,p={dims:c.length,numAddAxisAfterEllipsis:0,begin:e.slice(),end:t.slice(),strides:c.slice(),beginMask:n,endMask:s,ellipsisMask:i,newAxisMask:a,shrinkAxisMask:l};for(let w=0;w<p.dims;w++)u&&(1<<w&a)!==0&&p.numAddAxisAfterEllipsis++,1<<w&i&&(u=!0);u||(p.ellipsisMask|=1<<p.dims,p.dims++);let f={dims:r.length,beginMask:0,endMask:0,beginValid:!1,endValid:!1};rS(p,f);let m=!0,d=!0,x=!0,h=[],g=[];for(let w=0;w<r.length;++w){if(f.strides[w]===0)throw Error(`strides[${w}] must be non-zero`);let v=!!(f.shrinkAxisMask&1<<w),$=r[w];if($===-1){h.push(v?1:-1);continue}let F=[f.beginMask&1<<w,f.endMask&1<<w],A=[f.strides[w]>0?0:-1,f.strides[w]>0?$:$-1];if(v&&f.strides[w]<=0)throw Error("only stride 1 allowed on non-range indexing.");x=x&&f.strides[w]===1;let k=!!(f.beginMask&1<<w&&f.endMask&1<<w);if(f.beginValid&&f.endValid){if(v){let z=f.begin[w]<0?$+f.begin[w]:f.begin[w];if(f.begin[w]=z,f.end[w]=f.begin[w]+1,z<0||z>=$)throw Error(`slice index ${f.begin[w]} of dimension ${w} out of bounds.`)}else f.begin[w]=fm(f.begin[w],0,f.strides[w],$,F,A),f.end[w]=fm(f.end[w],1,f.strides[w],$,F,A);let W=f.strides[w]===1&&f.begin[w]===0&&f.end[w]===$;m=m&&W,d=d&&(w===0&&f.strides[w]===1||W)}else m=m&&f.strides[w]===1&&k,d=d&&(w===0&&f.strides[w]===1||k);let L,B=!1;if(f.beginValid&&f.endValid?(L=f.end[w]-f.begin[w],B=!0):v?(L=1,B=!0):k&&$>=0&&(f.strides[w]<0?L=-$:L=$,B=!0),B){let W;L===0||L<0!=f.strides[w]<0?W=0:W=Math.trunc(L/f.strides[w])+(L%f.strides[w]!==0?1:0),h.push(W)}else h.push(-1)}for(let w=0;w<f.finalShapeGatherIndices.length;++w){let v=f.finalShapeGatherIndices[w];v>=0?g.push(h[v]):v===ll&&g.push(1)}return{finalShapeSparse:g.filter((w,v)=>f.finalShapeGatherIndices[v]!==ll),finalShape:g,isIdentity:m,sliceDim0:d,isSimpleSlice:x,begin:f.begin,end:f.end,strides:f.strides}}function rS(r,e){e.beginMask=0,e.endMask=0,e.shrinkAxisMask=0;let t=0;e.beginValid=r.begin!=null,e.endValid=r.end!=null,e.begin=new Array(e.dims),e.end=new Array(e.dims),e.strides=new Array(e.dims),e.finalShapeGatherIndices=[],e.finalShapeGatherIndicesSparse=[],e.inputShapeGatherIndicesSparse=new Array(e.dims);for(let o=0;o<r.dims;o++)if(1<<o&r.ellipsisMask){let n=Math.min(e.dims-(r.dims-o)+1+r.numAddAxisAfterEllipsis,e.dims);for(;t<n;t++)e.begin[t]=0,e.end[t]=0,e.strides[t]=1,e.beginMask|=1<<t,e.endMask|=1<<t,e.finalShapeGatherIndices.push(t),e.finalShapeGatherIndicesSparse.push(-1),e.inputShapeGatherIndicesSparse[t]=o}else if(1<<o&r.newAxisMask)e.finalShapeGatherIndices.push(ll),e.finalShapeGatherIndicesSparse.push(-1);else{if(t===e.begin.length)throw Error(`Index out of range using input dim ${t}; input has only ${e.dims} dims, ${e.begin.length}.`);r.begin!=null&&(e.begin[t]=r.begin[o]),r.end!=null&&(e.end[t]=r.end[o]),e.strides[t]=r.strides[o],r.beginMask&1<<o&&(e.beginMask|=1<<t),r.endMask&1<<o&&(e.endMask|=1<<t),r.shrinkAxisMask&1<<o?(e.finalShapeGatherIndices.push(q0),e.finalShapeGatherIndicesSparse.push(-1),e.shrinkAxisMask|=1<<t):(e.finalShapeGatherIndices.push(t),e.finalShapeGatherIndicesSparse.push(o)),e.inputShapeGatherIndicesSparse[t]=o,t++}}function fm(r,e,t,o,n,s){if(n[e])return t>0?s[e]:s[e+1&1];{let i=r<0?o+r:r;return i<s[0]?s[0]:i>s[1]?s[1]:i}}var oS=typeof requestAnimationFrame<"u"?requestAnimationFrame:typeof setImmediate<"u"?setImmediate:r=>r();function cl(){return new Promise(r=>oS(()=>r()))}var y={};xt(y,{ERF_A1:()=>yS,ERF_A2:()=>wS,ERF_A3:()=>SS,ERF_A4:()=>vS,ERF_A5:()=>IS,ERF_P:()=>CS,PARALLELIZE_THRESHOLD:()=>gs,RowPartitionType:()=>ft,SELU_SCALE:()=>bS,SELU_SCALEALPHA:()=>xS,applyActivation:()=>e0,assertAndGetBroadcastShape:()=>tt,assertAxesAreInnerMostDims:()=>Nw,assertParamsConsistent:()=>nS,assignToTypedArray:()=>kS,axesAreInnerMostDims:()=>Ja,calculateShapes:()=>Zw,checkEinsumDimSizes:()=>OS,checkPadOnDimRoundingMode:()=>Ya,combineLocations:()=>wf,combineRaggedTensorToTensorShapes:()=>iS,complexWithEvenIndex:()=>ES,complexWithOddIndex:()=>RS,computeConv2DInfo:()=>qa,computeConv3DInfo:()=>uf,computeDefaultPad:()=>Xa,computeDilation2DInfo:()=>iw,computeOptimalWindowSize:()=>uS,computeOutAndReduceShapes:()=>Ew,computeOutShape:()=>sS,computePool2DInfo:()=>aw,computePool3DInfo:()=>lw,convertConv2DDataFormat:()=>pf,decodeEinsumEquation:()=>DS,eitherStridesOrDilationsAreOne:()=>ja,expandShapeToKeepDim:()=>Rw,exponent:()=>FS,exponents:()=>AS,fromStringArrayToUint8:()=>ov,fromUint8ToStringArray:()=>rv,getAxesPermutation:()=>kw,getBroadcastDims:()=>bf,getComplexWithIndex:()=>NS,getEinsumComputePath:()=>LS,getEinsumPermutation:()=>PS,getFusedBiasGradient:()=>Jw,getFusedDyActivation:()=>Qw,getImageCenter:()=>pS,getInnerMostAxes:()=>Fw,getPermuted:()=>mS,getRaggedRank:()=>lS,getReductionAxes:()=>os,getReshaped:()=>fS,getReshapedPermuted:()=>dS,getRowPartitionTypesHelper:()=>aS,getSliceBeginCoords:()=>hS,getSliceSize:()=>gS,getSparseFillEmptyRowsIndicesDenseShapeMismatch:()=>VS,getSparseFillEmptyRowsNegativeIndexErrorMessage:()=>WS,getSparseFillEmptyRowsOutOfRangeIndexErrorMessage:()=>GS,getSparseReshapeEmptyTensorZeroOutputDimErrorMessage:()=>KS,getSparseReshapeInputOutputMismatchErrorMessage:()=>XS,getSparseReshapeInputOutputMultipleErrorMessage:()=>qS,getSparseReshapeMultipleNegativeOneOutputDimErrorMessage:()=>zS,getSparseReshapeNegativeOutputDimErrorMessage:()=>HS,getSparseSegmentReductionIndicesOutOfRangeErrorMessage:()=>QS,getSparseSegmentReductionNegativeSegmentIdsErrorMessage:()=>jS,getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage:()=>YS,getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage:()=>ZS,getUndoAxesPermutation:()=>Aw,isIdentityPermutation:()=>MS,log:()=>my,mergeRealAndImagArrays:()=>TS,prepareAndValidate:()=>K0,prepareSplitSize:()=>US,segment_util:()=>pl,shouldFuse:()=>t0,slice_util:()=>Ee,splitRealAndImagArrays:()=>$S,stridesOrDilationsArePositive:()=>rs,tupleValuesAreOne:()=>Ka,upcastType:()=>xe,validateDefaultValueShape:()=>cS,validateInput:()=>Yw,validateUpdateShape:()=>Lf,warn:()=>bt});function nS(r,e){let t=r[0].length;r.forEach((n,s)=>{T(n.length===t,()=>`Error in concat${t}D: rank of tensors[${s}] must be the same as the rank of the rest (${t})`)}),T(e>=0&&e<t,()=>`Error in concat${t}D: axis must be between 0 and ${t-1}.`);let o=r[0];r.forEach((n,s)=>{for(let i=0;i<t;i++)T(i===e||n[i]===o[i],()=>`Error in concat${t}D: Shape of tensors[${s}] (${n}) does not match the shape of the rest (${o}) along the non-concatenated axis ${s}.`)})}function sS(r,e){let t=r[0].slice();for(let o=1;o<r.length;o++)t[e]+=r[o][e];return t}var ft;(function(r){r[r.FIRST_DIM_SIZE=0]="FIRST_DIM_SIZE",r[r.VALUE_ROWIDS=1]="VALUE_ROWIDS",r[r.ROW_LENGTHS=2]="ROW_LENGTHS",r[r.ROW_SPLITS=3]="ROW_SPLITS",r[r.ROW_LIMITS=4]="ROW_LIMITS",r[r.ROW_STARTS=5]="ROW_STARTS"})(ft||(ft={}));function iS(r,e,t){let o=new Array;if(t==null&&e==null)return o;if(e==null)for(;o.length<r+t.length;)o.push(-1);else o=e.slice();if(t==null)return o;if(r+t.length!==o.length)throw new Error(`rt input.shape and shape=${e} are incompatible: rt input.rank = ${r+t.length}, but shape.rank = ${o.length}`);for(let n=1;n<t.length;++n){let s=t[n],i=o[o.length-t.length+n],a=o[i];if(s>=0)if(a>=0){if(a!==s)throw new Error(`rt input.shape and shape=${e} are incompatible: rt input.shape[${n+r}] = ${s} but shape[${n+r}] = ${a}`)}else o[i]=s}return o}function aS(r){let e={FIRST_DIM_SIZE:ft.FIRST_DIM_SIZE,VALUE_ROWIDS:ft.VALUE_ROWIDS,ROW_LENGTHS:ft.ROW_LENGTHS,ROW_SPLITS:ft.ROW_SPLITS,ROW_LIMITS:ft.ROW_LIMITS,ROW_STARTS:ft.ROW_STARTS},t=[];for(let o of r)if(o in e)t.push(e[o]);else break;return t}function lS(r){return r.length===0?0:r[0]===ft.FIRST_DIM_SIZE?r.length-1:r.length}function cS(r,e){if(r==null||e==null)return;let t=r.length,o=e.length;if(t>=o)throw new Error(`defaultValue.shape=${r} and ragged tensor flatValues.shape=${e}, are incompatible: defaultValue.rank = ${t} must be less than ragged tensor input flatValues.rank = ${o})`);for(let n=0;n<Math.min(t,o-1);++n){let s=r[n],i=e[n+1];if(s>=0&&i>=0&&s!==1&&s!==i)throw new Error(`defaultValue.shape=${r}, and ragged tensor input flatValues.shape=${e} are incompatible: defaultValue.shape[${n-r.length}] = ${s} but ragged tensor input.flatValues.shape[${n-r.length}] = ${i}`)}}var gs=30;function uS(r){return r<=gs?r:wr(r,Math.floor(Math.sqrt(r)))}function pS(r,e,t){let o=t*(typeof r=="number"?r:r[0]),n=e*(typeof r=="number"?r:r[1]);return[o,n]}function fS(r,e,t,o=!0){let n=[];if(o)n=n.concat(e.slice(0)),n.push(r[0]/t),n=n.concat(r.slice(1));else{n=n.concat(r[0]);let s=e.length;for(let i=0;i<s;++i)n=n.concat([r[i+1]/e[i],e[i]]);n=n.concat(r.slice(s+1))}return n}function mS(r,e,t=!0){let o=[];if(t){o.push(e);for(let n=e+1;n<r;++n)n<=2*e?(o.push(n),o.push(n-(e+1))):o.push(n)}else{let n=[],s=[];for(let i=1;i<r;++i)i>=e*2+1||i%2===1?s.push(i):n.push(i);o.push(...n),o.push(0),o.push(...s)}return o}function dS(r,e,t,o=!0){let n=[];o?n.push(r[0]/t):n.push(r[0]*t);for(let s=1;s<r.length;++s)s<=e.length?o?n.push(e[s-1]*r[s]):n.push(r[s]/e[s-1]):n.push(r[s]);return n}function hS(r,e){let t=[0];for(let o=0;o<e;++o)t.push(r[o][0]);return t}function gS(r,e,t){let o=r.slice(0,1);for(let n=0;n<t;++n)o.push(r[n+1]-e[n][0]-e[n][1]);return o}var xS=1.7580993408473768,bS=1.0507009873554805;var CS=.3275911,yS=.254829592,wS=-.284496736,SS=1.421413741,vS=-1.453152027,IS=1.061405429;function TS(r,e){if(r.length!==e.length)throw new Error(`Cannot merge real and imag arrays of different lengths. real:${r.length}, imag: ${e.length}.`);let t=new Float32Array(r.length*2);for(let o=0;o<t.length;o+=2)t[o]=r[o/2],t[o+1]=e[o/2];return t}function $S(r){let e=new Float32Array(r.length/2),t=new Float32Array(r.length/2);for(let o=0;o<r.length;o+=2)e[o/2]=r[o],t[o/2]=r[o+1];return{real:e,imag:t}}function ES(r){let e=Math.ceil(r.length/4),t=new Float32Array(e),o=new Float32Array(e);for(let n=0;n<r.length;n+=4)t[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:t,imag:o}}function RS(r){let e=Math.floor(r.length/4),t=new Float32Array(e),o=new Float32Array(e);for(let n=2;n<r.length;n+=4)t[Math.floor(n/4)]=r[n],o[Math.floor(n/4)]=r[n+1];return{real:t,imag:o}}function NS(r,e){let t=r[e*2],o=r[e*2+1];return{real:t,imag:o}}function kS(r,e,t,o){r[o*2]=e,r[o*2+1]=t}function AS(r,e){let t=new Float32Array(r/2),o=new Float32Array(r/2);for(let n=0;n<Math.ceil(r/2);n++){let s=(e?2:-2)*Math.PI*(n/r);t[n]=Math.cos(s),o[n]=Math.sin(s)}return{real:t,imag:o}}function FS(r,e,t){let o=(t?2:-2)*Math.PI*(r/e),n=Math.cos(o),s=Math.sin(o);return{real:n,imag:s}}var ul="->",_S=/->/g,wm=",",Sm="...";function DS(r,e){r=r.replace(/\s/g,"");let t=(r.length-r.replace(_S,"").length)/ul.length;if(t<1)throw new Error("Equations without an arrow are not supported.");if(t>1)throw new Error(`Equation must contain exactly one arrow ("${ul}").`);let[o,n]=r.split(ul);T(o.indexOf(Sm)===-1,()=>`The ellipsis notation ("${Sm}") is not supported yet.`);let s=o.split(wm),i=s.length;if(e!==i)throw new Error(`Expected ${i} input tensors, received ${e}`);if(i>2)throw new Error("Support for more than 2 input tensors is not implemented yet.");let a=[];for(let f=0;f<n.length;++f){let m=n[f];if(!s.some(d=>d.indexOf(m)!==-1))throw new Error(`Output subscripts contain the label ${m} not present in the input subscripts.`);a.indexOf(m)===-1&&a.push(m)}for(let f=0;f<o.length;++f){let m=o[f];a.indexOf(m)===-1&&m!==wm&&a.push(m)}let l=new Array(s.length);for(let f=0;f<i;++f){if(new Set(s[f].split("")).size!==s[f].length)throw new Error(`Found duplicate axes in input component ${s[f]}. Support for duplicate axes in input is not implemented yet.`);l[f]=[];for(let m=0;m<s[f].length;++m)l[f].push(a.indexOf(s[f][m]))}let c=a.length,u=n.length,p=[];for(let f=u;f<c;++f)p.push(f);return{allDims:a,summedDims:p,idDims:l}}function PS(r,e){let t=new Array(r);t.fill(-1);for(let n=0;n<e.length;++n)t[e[n]]=n;let o=[];for(let n=0;n<r;++n)t[n]===-1&&o.push(n);return t=t.filter(n=>n!==-1),{permutationIndices:t,expandDims:o}}function OS(r,e,t){let o=new Array(r);for(let n=0;n<t.length;++n){let s=t[n].shape;for(let i=0;i<e[n].length;++i)o[e[n][i]]===void 0?o[e[n][i]]=s[i]:T(o[e[n][i]]===s[i],()=>`Expected dimension ${o[e[n][i]]} at axis ${i} of input shaped ${JSON.stringify(s)}, but got dimension ${s[i]}`)}}function LS(r,e){let t=r,o=[],n=0;r.length===0&&t.push(-1),n=r.length+1;for(let i=0;i<n;++i)o.push([]);let s=[];for(let i=0;i<t.length;++i){let a=t[i],l=BS(e,a);for(let c of l)s.indexOf(c)===-1&&(o[i].push(c),s.push(c))}return{path:t,steps:o}}function MS(r){return r.every((e,t)=>e===t)}function BS(r,e){let t=[];for(let o=0;o<r.length;++o)(r[o].length===0||r[o].indexOf(e)!==-1||e===-1)&&t.push(o);return t}function US(r,e,t=0){let o=[];if(typeof e=="number")T(r.shape[t]%e===0,()=>"Number of splits must evenly divide the axis."),o=new Array(e).fill(r.shape[t]/e);else{let n=e.reduce((i,a)=>(a===-1&&(i+=1),i),0);T(n<=1,()=>"There should be only one negative value in split array.");let s=e.indexOf(-1);if(s!==-1){let i=e.reduce((a,l)=>l>0?a+l:a);e[s]=r.shape[t]-i}T(r.shape[t]===e.reduce((i,a)=>i+a),()=>"The sum of sizes must match the size of the axis dimension."),o=e}return o}function VS(r){return`Received SparseTensor with denseShape[0] = 0 but
  indices.shape[0] = ${r}`}function WS(r,e){return`indices(${r}, 0) is invalid: ${e} < 0`}function GS(r,e,t){return`indices(${r}, 0) is invalid: ${e} >= ${t}`}function zS(r,e){return`only one output dimension may be -1, not both ${r} and ${e}`}function HS(r,e){return`size ${r} must be non-negative, not ${e}`}function KS(){return"reshape cannot infer the missing input size for an empty tensor unless all specified input sizes are non-zero"}function qS(r,e){let t=oe(r),o=oe(e);return`Input to reshape is a SparseTensor with ${t}
  dense values, but the requested shape requires a multiple of ${o}. inputShape=${r} outputShape= ${e}`}function XS(r,e){let t=oe(r),o=oe(e);return`Input to reshape is a tensor with ${t} dense values, but the requested shape has ${o}. inputShape=${r} outputShape=${e}`}function jS(){return"segment ids must be >= 0"}function YS(){return"segment ids are not increasing"}function ZS(r,e){return`Segment id ${r} out of range [0, ${e}), possibly because segmentIds input is not sorted.`}function QS(r,e,t){return`Bad: indices[${r}] == ${e} out of range [0, ${t})`}var pl={};xt(pl,{collectGatherOpShapeInfo:()=>tv,computeOutShape:()=>ev,segOpComputeOptimalWindowSize:()=>JS});function JS(r,e){let t=!1,o;for(r<=gs?(o=r,t=!0):o=wr(r,Math.floor(Math.sqrt(r)));!t;)o>e||o===r?t=!0:o=wr(r,o+1);return o}function ev(r,e,t){let o=[],n=r.length;for(let s=0;s<n;s++)s!==e?o.push(r[s]):o.push(t);return o}function tv(r,e,t,o){let n=e.shape.length,s=r.shape.length;if(o!==0&&(o<-n||o>n))throw new Error(`Expect batchDims in the range of [-${n}, ${n}], but got ${o}`);if(o<0&&(o+=n),o>s)throw new Error(`batchDims (${o}) must be less than rank(x) (
    ${s}).`);if(t<o)throw new Error(`batchDims (${o}) must be less than or equal to axis (${t}).`);for(let p=0;p<o;++p)if(r.shape[p]!==e.shape[p])throw new Error(`x.shape[${p}]: ${r.shape[p]} should be equal to indices.shape[${p}]: ${e.shape[p]}.`);let i=r.shape[t],a=[],l=1,c=1,u=1;for(let p=0;p<o;++p)a.push(r.shape[p]),l*=r.shape[p];for(let p=o;p<t;p++)a.push(r.shape[p]),c*=r.shape[p];for(let p=o;p<n;p++)a.push(e.shape[p]);for(let p=t+1;p<s;p++)a.push(r.shape[p]),u*=r.shape[p];return{batchSize:l,sliceSize:u,outerSize:c,dimSize:i,outputShape:a}}function rv(r){try{return r.map(e=>Or(e))}catch(e){throw new Error(`Failed to decode encoded string bytes into utf-8, error: ${e}`)}}function ov(r){return r.map(e=>Pr(e))}var mt={};xt(mt,{nonMaxSuppressionV3Impl:()=>is,nonMaxSuppressionV4Impl:()=>as,nonMaxSuppressionV5Impl:()=>ls,whereImpl:()=>Mf});om();var or={},xs={alpha:!1,antialias:!1,premultipliedAlpha:!1,preserveDrawingBuffer:!1,depth:!1,stencil:!1,failIfMajorPerformanceCaveat:!0};function vm(r,e){or[r]=e}function Me(r,e){if(!(r in or)||e!=null){let o=iv(r,e);if(o!==null)or[r]=o;else return console.log("Could not get context for WebGL version",r),null}let t=or[r];return t==null||t.isContextLost()?(delete or[r],Me(r)):(t.disable(t.DEPTH_TEST),t.disable(t.STENCIL_TEST),t.disable(t.BLEND),t.disable(t.DITHER),t.disable(t.POLYGON_OFFSET_FILL),t.disable(t.SAMPLE_COVERAGE),t.enable(t.SCISSOR_TEST),t.enable(t.CULL_FACE),t.cullFace(t.BACK),or[r])}function sv(r){if(!S().getBool("IS_SAFARI")&&typeof OffscreenCanvas<"u"&&r===2)return new OffscreenCanvas(300,150);if(typeof document<"u")return document.createElement("canvas");throw new Error("Cannot create a canvas in this context")}function iv(r,e){if(r!==1&&r!==2)throw new Error("Cannot get WebGL rendering context, WebGL is disabled.");let t=e??sv(r);return t.addEventListener("webglcontextlost",o=>{o.preventDefault(),delete or[r]},!1),S().getBool("SOFTWARE_WEBGL_ENABLED")&&(xs.failIfMajorPerformanceCaveat=!1),r===1?t.getContext("webgl",xs)||t.getContext("experimental-webgl",xs):t.getContext("webgl2",xs)}var Pt;(function(r){r[r.DENSE=0]="DENSE",r[r.SHARED_BATCH=1]="SHARED_BATCH"})(Pt||(Pt={}));var de;(function(r){r[r.RENDER=0]="RENDER",r[r.UPLOAD=1]="UPLOAD",r[r.PIXELS=2]="PIXELS",r[r.DOWNLOAD=3]="DOWNLOAD"})(de||(de={}));var ue;(function(r){r[r.UNPACKED_FLOAT16=0]="UNPACKED_FLOAT16",r[r.UNPACKED_FLOAT32=1]="UNPACKED_FLOAT32",r[r.PACKED_4X1_UNSIGNED_BYTE=2]="PACKED_4X1_UNSIGNED_BYTE",r[r.PACKED_2X2_FLOAT32=3]="PACKED_2X2_FLOAT32",r[r.PACKED_2X2_FLOAT16=4]="PACKED_2X2_FLOAT16"})(ue||(ue={}));function nr(r,e){return[e,r]}function Im(r,e){return r*e}function ko(r){let e=b.sizeFromShape(r),t=Math.ceil(e/4);return b.sizeToSquarishShape(t)}function dt(r,e){return[Math.max(1,Math.ceil(e/2)),Math.max(1,Math.ceil(r/2))]}function Tm(r,e){let[t,o]=dt(r,e);return t*o*4}function Ao(r,e){let t=r,o,n,s,i,a,l,c,u,p,f;return S().getNumber("WEBGL_VERSION")===2?(o=t.R32F,n=t.R16F,s=t.RGBA16F,i=t.RGBA32F,a=t.RED,c=4,u=1,p=t.HALF_FLOAT,f=t.FLOAT,l=t.RGBA8):(o=r.RGBA,n=r.RGBA,s=r.RGBA,i=t.RGBA,a=r.RGBA,c=4,u=4,p=e!=null?e.HALF_FLOAT_OES:null,f=r.FLOAT,l=r.RGBA),{internalFormatFloat:o,internalFormatHalfFloat:n,internalFormatPackedHalfFloat:s,internalFormatPackedFloat:i,textureFormatFloat:a,downloadTextureFormat:l,downloadUnpackNumChannels:c,defaultNumChannels:u,textureTypeHalfFloat:p,textureTypeFloat:f}}function D(r,e){let t=e();return S().getBool("DEBUG")&&av(r),t}function av(r){let e=r.getError();if(e!==r.NO_ERROR)throw new Error("WebGL Error: "+uv(r,e))}var lv=596e-10,cv=65504;function $m(r){return!!(S().getBool("WEBGL_RENDER_FLOAT32_ENABLED")||r===0||lv<Math.abs(r)&&Math.abs(r)<cv)}function uv(r,e){switch(e){case r.NO_ERROR:return"NO_ERROR";case r.INVALID_ENUM:return"INVALID_ENUM";case r.INVALID_VALUE:return"INVALID_VALUE";case r.INVALID_OPERATION:return"INVALID_OPERATION";case r.INVALID_FRAMEBUFFER_OPERATION:return"INVALID_FRAMEBUFFER_OPERATION";case r.OUT_OF_MEMORY:return"OUT_OF_MEMORY";case r.CONTEXT_LOST_WEBGL:return"CONTEXT_LOST_WEBGL";default:return`Unknown error code ${e}`}}function Fo(r,e){return Tt(r,()=>r.getExtension(e),'Extension "'+e+'" not supported on this browser.')}function Em(r,e){let t=Tt(r,()=>r.createShader(r.VERTEX_SHADER),"Unable to create vertex WebGLShader.");if(D(r,()=>r.shaderSource(t,e)),D(r,()=>r.compileShader(t)),r.getShaderParameter(t,r.COMPILE_STATUS)===!1)throw console.log(r.getShaderInfoLog(t)),new Error("Failed to compile vertex shader.");return t}function Rm(r,e){let t=Tt(r,()=>r.createShader(r.FRAGMENT_SHADER),"Unable to create fragment WebGLShader.");if(D(r,()=>r.shaderSource(t,e)),D(r,()=>r.compileShader(t)),S().get("ENGINE_COMPILE_ONLY"))return t;if(r.getShaderParameter(t,r.COMPILE_STATUS)===!1)throw gl(e,r.getShaderInfoLog(t)),new Error("Failed to compile fragment shader.");return t}var pv=/ERROR: [0-9]+:([0-9]+):/g;function gl(r,e){let t=pv.exec(e);if(t==null){console.log(`Couldn't parse line number in error: ${e}`),console.log(r);return}let o=+t[1],n=r.split(`
`),s=n.length.toString().length+2,i=n.map((p,f)=>b.rightPad((f+1).toString(),s)+p),a=0;for(let p=0;p<i.length;p++)a=Math.max(i[p].length,a);let l=i.slice(0,o-1),c=i.slice(o-1,o),u=i.slice(o);console.log(l.join(`
`)),console.log(e.split(`
`)[0]),console.log(`%c ${b.rightPad(c[0],a)}`,"border:1px solid red; background-color:#e3d2d2; color:#a61717"),console.log(u.join(`
`))}function Nm(r){return Tt(r,()=>r.createProgram(),"Unable to create WebGLProgram.")}function km(r,e){if(D(r,()=>r.linkProgram(e)),!S().get("ENGINE_COMPILE_ONLY")&&r.getProgramParameter(e,r.LINK_STATUS)===!1)throw console.log(r.getProgramInfoLog(e)),new Error("Failed to link vertex and fragment shaders.")}function Cs(r,e){if(D(r,()=>r.validateProgram(e)),r.getProgramParameter(e,r.VALIDATE_STATUS)===!1)throw console.log(r.getProgramInfoLog(e)),new Error("Shader program validation failed.")}function Am(r,e){let t=Tt(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return D(r,()=>r.bindBuffer(r.ARRAY_BUFFER,t)),D(r,()=>r.bufferData(r.ARRAY_BUFFER,e,r.STATIC_DRAW)),t}function Fm(r,e){let t=Tt(r,()=>r.createBuffer(),"Unable to create WebGLBuffer");return D(r,()=>r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,t)),D(r,()=>r.bufferData(r.ELEMENT_ARRAY_BUFFER,e,r.STATIC_DRAW)),t}function _m(r){return Tt(r,()=>r.createTexture(),"Unable to create WebGLTexture.")}function Dm(r,e){let t=S().getNumber("WEBGL_MAX_TEXTURE_SIZE");if(r<=0||e<=0){let o=`[${r}x${e}]`;throw new Error("Requested texture size "+o+" is invalid.")}if(r>t||e>t){let o=`[${r}x${e}]`,n=`[${t}x${t}]`;throw new Error("Requested texture size "+o+" greater than WebGL maximum on this browser / GPU "+n+".")}}function Pm(r){return Tt(r,()=>r.createFramebuffer(),"Unable to create WebGLFramebuffer.")}function xl(r,e,t,o,n,s,i){let a=r.getAttribLocation(e,t);return a===-1?!1:(D(r,()=>r.bindBuffer(r.ARRAY_BUFFER,o)),D(r,()=>r.vertexAttribPointer(a,n,r.FLOAT,!1,s,i)),D(r,()=>r.enableVertexAttribArray(a)),!0)}function fv(r,e,t){dv(r,t),D(r,()=>r.activeTexture(r.TEXTURE0+t)),D(r,()=>r.bindTexture(r.TEXTURE_2D,e))}function Om(r,e,t){return Tt(r,()=>r.getUniformLocation(e,t),'uniform "'+t+'" not present in program.')}function Lm(r,e,t){return r.getUniformLocation(e,t)}function Mm(r,e,t,o){D(r,()=>fv(r,e,o)),D(r,()=>r.uniform1i(t,o))}function ys(r,e,t){D(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,t)),D(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,e,0))}function bl(r,e){D(r,()=>r.bindFramebuffer(r.FRAMEBUFFER,e)),D(r,()=>r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,null,0))}function _o(r){let e=r.checkFramebufferStatus(r.FRAMEBUFFER);if(e!==r.FRAMEBUFFER_COMPLETE)throw new Error("Error binding framebuffer: "+mv(r,e))}function mv(r,e){switch(e){case r.FRAMEBUFFER_INCOMPLETE_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT:return"FRAMEBUFFER_INCOMPLETE_MISSING_ATTACHMENT";case r.FRAMEBUFFER_INCOMPLETE_DIMENSIONS:return"FRAMEBUFFER_INCOMPLETE_DIMENSIONS";case r.FRAMEBUFFER_UNSUPPORTED:return"FRAMEBUFFER_UNSUPPORTED";default:return`unknown error ${e}`}}function Tt(r,e,t){let o=D(r,()=>e());if(o==null)throw new Error(t);return o}function dv(r,e){let t=r.MAX_COMBINED_TEXTURE_IMAGE_UNITS-1,o=e+r.TEXTURE0;if(o<r.TEXTURE0||o>t){let n=`[gl.TEXTURE0, gl.TEXTURE${t}]`;throw new Error(`textureUnit must be in ${n}.`)}}function Ot(r,e=2){return b.sizeFromShape(r.slice(0,r.length-e))}function Lt(r){if(r.length===0)throw Error("Cannot get rows and columns of an empty shape array.");return[r.length>1?r[r.length-2]:1,r[r.length-1]]}function Do(r){let e=[1,1,1];return r.length===0||r.length===1&&r[0]===1||(e=[Ot(r),...Lt(r)]),e}function Bm(r,e=!1){let t=S().getNumber("WEBGL_MAX_TEXTURE_SIZE"),o=S().getNumber("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE");o===1/0&&S().getBool("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE")&&(o=t/2),e&&(t=t*2,o=o*2,r=r.map((a,l)=>l>=r.length-2?b.nearestLargerEven(r[l]):r[l]),r.length===1&&(r=[2,r[0]])),r.length!==2&&(r=b.squeezeShape(r).newShape);let n=b.sizeFromShape(r),s=null;r.length<=1&&n<=t?s=[1,n]:r.length===2&&r[0]<=t&&r[1]<=t?s=r:r.length===3&&r[0]*r[1]<=t&&r[2]<=t?s=[r[0]*r[1],r[2]]:r.length===3&&r[0]<=t&&r[1]*r[2]<=t?s=[r[0],r[1]*r[2]]:r.length===4&&r[0]*r[1]*r[2]<=t&&r[3]<=t?s=[r[0]*r[1]*r[2],r[3]]:r.length===4&&r[0]<=t&&r[1]*r[2]*r[3]<=t&&(s=[r[0],r[1]*r[2]*r[3]]);let i=s!=null&&Math.max(...s)>o&&Math.min(...s)<=(e?2:1)&&Math.min(...s)>0;if(s==null||i)if(e){let a=Ot(r),l=2,c=2;r.length&&([l,c]=Lt(r)),n=a*(l/2)*(c/2),s=b.sizeToSquarishShape(n).map(u=>u*2)}else s=b.sizeToSquarishShape(n);return s}function bs(r){return r%2===0}function sr(r,e){if(r=r.slice(-2),e=e.slice(-2),b.arraysEqual(r,e)||!r.length||!e.length||r[0]===0||r[1]===0||e[0]===0||e[1]===0)return!0;if(r.length!==e.length){let t=r[r.length-1],o=e[e.length-1];if(t===o||bs(t)&&bs(o)&&(r[0]===1||e[0]===1))return!0}return r[1]===e[1]&&bs(r[0])&&bs(e[0])}var ml,dl;function Um(r){if(ml==null){let e=Me(r);ml=e.getParameter(e.MAX_TEXTURE_SIZE)}return ml}function Vm(r){if(dl==null){let e=Me(r);dl=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS)}return Math.min(16,dl)}function Wm(r){if(r===0)return 0;let e,t=Me(r);return We(t,"EXT_disjoint_timer_query_webgl2")&&r===2?e=2:We(t,"EXT_disjoint_timer_query")?e=1:e=0,e}function We(r,e){return r.getExtension(e)!=null}function Cl(r){try{if(Me(r)!=null)return!0}catch(e){return console.log("Error when getting WebGL context: ",e),!1}return!1}function Gm(r){if(r===0)return!1;let e=Me(r);if(r===1){if(!We(e,"OES_texture_float"))return!1}else if(!We(e,"EXT_color_buffer_float"))return!1;return hl(e)}function zm(r){if(r===0)return!1;let e=Me(r);if(r===1){if(!We(e,"OES_texture_float")||!We(e,"WEBGL_color_buffer_float"))return!1}else{if(We(e,"EXT_color_buffer_float"))return hl(e);let o="EXT_color_buffer_half_float";if(We(e,o)){let n=e.getExtension(o);return hv(e,n)}return!1}return hl(e)}function hl(r){let e=Ao(r),t=r.createTexture();r.bindTexture(r.TEXTURE_2D,t),r.texImage2D(r.TEXTURE_2D,0,e.internalFormatFloat,1,1,0,e.textureFormatFloat,e.textureTypeFloat,null);let s=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,s),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,t,0);let i=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(t),r.deleteFramebuffer(s),i}function hv(r,e){let t=Ao(r,e),o=r.createTexture();r.bindTexture(r.TEXTURE_2D,o),r.texImage2D(r.TEXTURE_2D,0,t.internalFormatHalfFloat,1,1,0,t.textureFormatFloat,t.textureTypeHalfFloat,null);let i=r.createFramebuffer();r.bindFramebuffer(r.FRAMEBUFFER,i),r.framebufferTexture2D(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,o,0);let a=r.checkFramebufferStatus(r.FRAMEBUFFER)===r.FRAMEBUFFER_COMPLETE;return r.bindTexture(r.TEXTURE_2D,null),r.bindFramebuffer(r.FRAMEBUFFER,null),r.deleteTexture(o),r.deleteFramebuffer(i),a}function Hm(r){return r!==2?!1:Me(r).fenceSync!=null}function ht(r,e){Array.isArray(r)||(r=[r]),r.forEach(t=>{t!=null&&b.assert(t.dtype!=="complex64",()=>`${e} does not support complex64 tensors in the WebGL backend.`)})}var O=S();O.registerFlag("HAS_WEBGL",()=>O.getNumber("WEBGL_VERSION")>0);O.registerFlag("WEBGL_VERSION",()=>Cl(2)?2:Cl(1)?1:0);O.registerFlag("WEBGL_CHECK_NUMERICAL_PROBLEMS",()=>!1);O.registerFlag("WEBGL_BUFFER_SUPPORTED",()=>O.get("WEBGL_VERSION")===2);O.registerFlag("WEBGL_CPU_FORWARD",()=>!0);O.registerFlag("WEBGL_FORCE_F16_TEXTURES",()=>!1);O.registerFlag("WEBGL_PACK",()=>O.getBool("HAS_WEBGL"));O.registerFlag("WEBGL_PACK_NORMALIZATION",()=>O.getBool("WEBGL_PACK"));O.registerFlag("WEBGL_PACK_CLIP",()=>O.getBool("WEBGL_PACK"));O.registerFlag("WEBGL_PACK_DEPTHWISECONV",()=>O.getBool("WEBGL_PACK"));O.registerFlag("WEBGL_PACK_BINARY_OPERATIONS",()=>O.getBool("WEBGL_PACK"));O.registerFlag("WEBGL_PACK_UNARY_OPERATIONS",()=>O.getBool("WEBGL_PACK"));O.registerFlag("WEBGL_PACK_ARRAY_OPERATIONS",()=>O.getBool("WEBGL_PACK"));O.registerFlag("WEBGL_PACK_IMAGE_OPERATIONS",()=>O.getBool("WEBGL_PACK"));O.registerFlag("WEBGL_PACK_REDUCE",()=>O.getBool("WEBGL_PACK"));O.registerFlag("WEBGL_LAZILY_UNPACK",()=>O.getBool("WEBGL_PACK"));O.registerFlag("WEBGL_CONV_IM2COL",()=>O.getBool("WEBGL_PACK"));O.registerFlag("WEBGL_PACK_CONV2DTRANSPOSE",()=>O.getBool("WEBGL_PACK"));O.registerFlag("WEBGL_MAX_TEXTURE_SIZE",()=>Um(O.getNumber("WEBGL_VERSION")));O.registerFlag("WEBGL_MAX_TEXTURES_IN_SHADER",()=>Vm(O.getNumber("WEBGL_VERSION")));O.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION",()=>{let r=O.getNumber("WEBGL_VERSION");return r===0?0:Wm(r)});O.registerFlag("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE",()=>O.getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0&&!_t.isMobile());O.registerFlag("WEBGL_RENDER_FLOAT32_CAPABLE",()=>Gm(O.getNumber("WEBGL_VERSION")));O.registerFlag("WEBGL_RENDER_FLOAT32_ENABLED",()=>O.getBool("WEBGL_FORCE_F16_TEXTURES")?!1:O.getBool("WEBGL_RENDER_FLOAT32_CAPABLE"));O.registerFlag("WEBGL_DOWNLOAD_FLOAT_ENABLED",()=>zm(O.getNumber("WEBGL_VERSION")));O.registerFlag("WEBGL_FENCE_API_ENABLED",()=>Hm(O.getNumber("WEBGL_VERSION")));O.registerFlag("WEBGL_SIZE_UPLOAD_UNIFORM",()=>O.getBool("WEBGL_RENDER_FLOAT32_ENABLED")?4:0);O.registerFlag("WEBGL_DELETE_TEXTURE_THRESHOLD",()=>-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_DELETE_TEXTURE_THRESHOLD must be -1 (indicating never delete) or at least 0, but got ${r}.`)});O.registerFlag("WEBGL_FLUSH_THRESHOLD",()=>_t.isMobile()?1:-1,r=>{if(typeof r!="number")throw new Error(`WEBGL_FLUSH_THRESHOLD must be a number but got ${r}.`);if(r<0&&r!==-1)throw new Error(`WEBGL_FLUSH_THRESHOLD must be -1 (indicating never manual flush) or at least 0, but got ${r}.`)});O.registerFlag("CPU_HANDOFF_SIZE_THRESHOLD",()=>128);O.registerFlag("WEBGL_USE_SHAPES_UNIFORMS",()=>!1);O.registerFlag("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD",()=>1e5);O.registerFlag("TOPK_K_CPU_HANDOFF_THRESHOLD",()=>128);O.registerFlag("WEBGL_EXP_CONV",()=>!1);O.registerFlag("SOFTWARE_WEBGL_ENABLED",()=>O.getBool("IS_TEST"));O.registerFlag("WEBGL_MAX_SIZE_FOR_NARROW_TEXTURE",()=>1/0);O.registerFlag("WEBGL_AUTO_SQUARIFY_NARROW_TEXTURE_SHAPE",()=>!1);O.registerFlag("WEBGL2_ISNAN_CUSTOM",()=>!1);O.registerFlag("ENGINE_COMPILE_ONLY",()=>!1);function Q(){let r,e,t,o,n,s,i,a,l,c;return S().getNumber("WEBGL_VERSION")===2?(r="#version 300 es",e="in",t="out",o="in",n="texture",s="outputColor",i="out vec4 outputColor;",a=S().getBool("WEBGL2_ISNAN_CUSTOM")?`
      bool isnan_custom(float val) {
        uint floatToUint = floatBitsToUint(val);
        return (floatToUint & 0x7fffffffu) > 0x7f800000u;
      }

      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan_custom(val.x),
          isnan_custom(val.y), isnan_custom(val.z), isnan_custom(val.w));
      }

      #define isnan(value) isnan_custom(value)
    `:"",l="",c=`
      #define round(value) newRound(value)
      int newRound(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 newRound(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `):(r="",e="attribute",t="varying",o="varying",n="texture2D",s="gl_FragColor",i="",a=`
      #define isnan(value) isnan_custom(value)
      bool isnan_custom(float val) {
        return (val > 0. || val < 1. || val == 0.) ? false : true;
      }
      bvec4 isnan_custom(vec4 val) {
        return bvec4(isnan(val.x), isnan(val.y), isnan(val.z), isnan(val.w));
      }
    `,l=`
      uniform float INFINITY;

      bool isinf(float val) {
        return abs(val) == INFINITY;
      }
      bvec4 isinf(vec4 val) {
        return equal(abs(val), vec4(INFINITY));
      }
    `,c=`
      int round(float value) {
        return int(floor(value + 0.5));
      }

      ivec4 round(vec4 value) {
        return ivec4(floor(value + vec4(0.5)));
      }
    `),{version:r,attribute:e,varyingVs:t,varyingFs:o,texture2D:n,output:s,defineOutput:i,defineSpecialNaN:a,defineSpecialInf:l,defineRound:c}}function nt(r,e,t="index"){let o=b.computeStrides(e);return o.map((n,s)=>{let i=`int ${r[s]} = ${t} / ${n}`,a=s===o.length-1?`int ${r[s+1]} = ${t} - ${r[s]} * ${n}`:`index -= ${r[s]} * ${n}`;return`${i}; ${a};`}).join("")}function ir(r,e,t="index"){let o=b.computeStrides(e);return o.map((n,s)=>{let i=`int ${r[s]} = ${t} / outShapeStrides[${s}]`,a=s===o.length-1?`int ${r[s+1]} = ${t} - ${r[s]} * outShapeStrides[${s}]`:`index -= ${r[s]} * outShapeStrides[${s}]`;return`${i}; ${a};`}).join("")}function gv(r,e){let t=r.length,o=r.map(s=>`${e}[${s}]`),n=new Array(t-1);n[t-2]=o[t-1];for(let s=t-3;s>=0;--s)n[s]=`(${n[s+1]} * ${o[s+1]})`;return n}function Km(r,e,t="index"){let o=r.map((s,i)=>i),n=gv(o,e);return n.map((s,i)=>{let a=`int ${r[i]} = ${t} / ${n[i]}`,l=i===n.length-1?`int ${r[i+1]} = ${t} - ${r[i]} * ${n[i]}`:`index -= ${r[i]} * ${n[i]}`;return`${a}; ${l};`}).join("")}function Kr(r){let e=b.computeStrides(r).map(t=>t.toString());return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * ${e[0]} + coords.y * ${e[1]} + coords.z;
  }
`}function qr(){return`
  int getFlatIndex(ivec3 coords) {
    return coords.x * outShapeStrides[0] + coords.y * outShapeStrides[1] + coords.z;
  }
`}var Ss=`
  const float FLOAT_MAX = 1.70141184e38;
  const float FLOAT_MIN = 1.17549435e-38;

  lowp vec4 encode_float(highp float v) {
    if (isnan(v)) {
      return vec4(255, 255, 255, 255);
    }

    highp float av = abs(v);

    if(av < FLOAT_MIN) {
      return vec4(0.0, 0.0, 0.0, 0.0);
    } else if(v > FLOAT_MAX) {
      return vec4(0.0, 0.0, 128.0, 127.0) / 255.0;
    } else if(v < -FLOAT_MAX) {
      return vec4(0.0, 0.0,  128.0, 255.0) / 255.0;
    }

    highp vec4 c = vec4(0,0,0,0);

    highp float e = floor(log2(av));
    highp float m = exp2(fract(log2(av))) - 1.0;

    c[2] = floor(128.0 * m);
    m -= c[2] / 128.0;
    c[1] = floor(32768.0 * m);
    m -= c[1] / 32768.0;
    c[0] = floor(8388608.0 * m);

    highp float ebias = e + 127.0;
    c[3] = floor(ebias / 2.0);
    ebias -= c[3] * 2.0;
    c[2] += floor(ebias) * 128.0;

    c[3] += 128.0 * step(0.0, -v);

    return c / 255.0;
  }
`;var{getBroadcastDims:qm}=y;function Xm(r,e,t){let o=[];if(r.forEach(m=>{let d=b.sizeFromShape(m.shapeInfo.logicalShape);if(m.shapeInfo.isUniform?o.push(`uniform float ${m.name}${d>1?`[${d}]`:""};`):(o.push(`uniform sampler2D ${m.name};`),o.push(`uniform int offset${m.name};`)),t.enableShapeUniforms){let{uniformShape:x}=vs(t.packedInputs,m.shapeInfo.logicalShape,m.shapeInfo.texShape);switch(x.length){case 1:o.push(`uniform int ${m.name}Shape;`);break;case 2:o.push(`uniform ivec2 ${m.name}Shape;`);break;case 3:o.push(`uniform ivec3 ${m.name}Shape;`);break;case 4:o.push(`uniform ivec4 ${m.name}Shape;`);break;default:break}o.push(`uniform ivec2 ${m.name}TexShape;`)}}),t.enableShapeUniforms){switch(e.logicalShape.length){case 1:o.push("uniform int outShape;");break;case 2:o.push("uniform ivec2 outShape;"),o.push("uniform int outShapeStrides;");break;case 3:o.push("uniform ivec3 outShape;"),o.push("uniform ivec2 outShapeStrides;");break;case 4:o.push("uniform ivec4 outShape;"),o.push("uniform ivec3 outShapeStrides;");break;default:break}o.push("uniform ivec2 outTexShape;")}t.customUniforms&&t.customUniforms.forEach(m=>{o.push(`uniform ${m.type} ${m.name}${m.arrayIndex?`[${m.arrayIndex}]`:""};`)});let n=o.join(`
`),s=r.map(m=>xv(m,e,t.packedInputs,t.enableShapeUniforms)).join(`
`),i=e.texShape,a=Q(),l=yv(a),c,u,p=vv(a);return e.isPacked?(c=bv(e.logicalShape,i,t.enableShapeUniforms),u=Sv(a)):(c=Cv(e.logicalShape,i,t.enableShapeUniforms),u=wv(a)),t.packedInputs&&(p+=Ev),[p,l,u,n,c,s,t.userCode].join(`
`)}function jr(r,e=!1){let t=r.shapeInfo.logicalShape;switch(t.length){case 0:return Bv(r,e);case 1:return Vv(r,e);case 2:return Gv(r,e);case 3:return Hv(r,e);case 4:return qv(r,e);case 5:return Xv(r);case 6:return jv(r);default:throw new Error(`${t.length}-D input sampling is not yet supported`)}}function jm(r,e){switch(r.shapeInfo.logicalShape.length){case 0:return Mv(r);case 1:return Uv(r,e);case 2:return Wv(r,e);case 3:return zv(r,e);default:return Kv(r,e)}}function xv(r,e,t=!1,o){let n="";t?n+=jm(r,o):n+=jr(r,o);let s=r.shapeInfo.logicalShape,i=e.logicalShape;return s.length<=i.length&&(t?n+=Yv(r,e):n+=Zv(r,e)),n}function bv(r,e,t){switch(r.length){case 0:return Ym();case 1:return Rv(r,e,t);case 2:return Ov(r,e,t);case 3:return kv(r,e,t);default:return Fv(r,e,t)}}function Cv(r,e,t){switch(r.length){case 0:return Ym();case 1:return Nv(r,e,t);case 2:return Lv(r,e,t);case 3:return Av(r,e,t);case 4:return _v(r,e,t);case 5:return Dv(r,e);case 6:return Pv(r,e);default:throw new Error(`${r.length}-D output sampling is not yet supported`)}}function yv(r){return`
    float sampleTexture(sampler2D textureSampler, vec2 uv) {
      return ${r.texture2D}(textureSampler, uv).r;
    }
  `}function wv(r){return`
    void setOutput(float val) {
      ${r.output} = vec4(val, 0, 0, 0);
    }
  `}function Sv(r){return`
    void setOutput(vec4 val) {
      ${r.output} = val;
    }
  `}function vv(r){return`${r.version}
    precision highp float;
    precision highp int;
    precision highp sampler2D;
    ${r.varyingFs} vec2 resultUV;
    ${r.defineOutput}
    const vec2 halfCR = vec2(0.5, 0.5);

    struct ivec5
    {
      int x;
      int y;
      int z;
      int w;
      int u;
    };

    struct ivec6
    {
      int x;
      int y;
      int z;
      int w;
      int u;
      int v;
    };

    uniform float NAN;
    ${r.defineSpecialNaN}
    ${r.defineSpecialInf}
    ${r.defineRound}

    int imod(int x, int y) {
      return x - y * (x / y);
    }

    int idiv(int a, int b, float sign) {
      int res = a / b;
      int mod = imod(a, b);
      if (sign < 0. && mod != 0) {
        res -= 1;
      }
      return res;
    }

    //Based on the work of Dave Hoskins
    //https://www.shadertoy.com/view/4djSRW
    #define HASHSCALE1 443.8975
    float random(float seed){
      vec2 p = resultUV * seed;
      vec3 p3  = fract(vec3(p.xyx) * HASHSCALE1);
      p3 += dot(p3, p3.yzx + 19.19);
      return fract((p3.x + p3.y) * p3.z);
    }

    ${Iv}
    ${Tv}
    ${$v}
  `}var Iv=`
vec2 uvFromFlat(int texNumR, int texNumC, int index) {
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
vec2 packedUVfrom1D(int texNumR, int texNumC, int index) {
  int texelIndex = index / 2;
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,Tv=`
vec2 packedUVfrom2D(int texelsInLogicalRow, int texNumR,
  int texNumC, int row, int col) {
  int texelIndex = (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = texelIndex / texNumC;
  int texC = texelIndex - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,$v=`
vec2 packedUVfrom3D(int texNumR, int texNumC,
    int texelsInBatch, int texelsInLogicalRow, int b,
    int row, int col) {
  int index = b * texelsInBatch + (row / 2) * texelsInLogicalRow + (col / 2);
  int texR = index / texNumC;
  int texC = index - texR * texNumC;
  return (vec2(texC, texR) + halfCR) / vec2(texNumC, texNumR);
}
`,Ev=`
  float getChannel(vec4 frag, vec2 innerDims) {
    vec2 modCoord = mod(innerDims, 2.);
    return modCoord.x == 0. ?
      (modCoord.y == 0. ? frag.r : frag.g) :
      (modCoord.y == 0. ? frag.b : frag.a);
  }
  float getChannel(vec4 frag, int dim) {
    float modCoord = mod(float(dim), 2.);
    return modCoord == 0. ? frag.r : frag.g;
  }
`;function Ym(){return`
    int getOutputCoords() {
      return 0;
    }
  `}function Rv(r,e,t){let o=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)];return o[0]===1?t?`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ceil(float(outTexShape[1]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.x * ${o[1]}.0);
      }
    `:o[1]===1?t?`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ceil(float(outTexShape[0]) / 2.0));
      }
    `:`
      int getOutputCoords() {
        return 2 * int(resultUV.y * ${o[0]}.0);
      }
    `:t?`
    int getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      return 2 * (resTexRC.x * packedTexShape[1] + resTexRC.y);
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      return 2 * (resTexRC.x * ${o[1]} + resTexRC.y);
    }
  `}function Nv(r,e,t){return e[0]===1?t?`
      int getOutputCoords() {
        return int(resultUV.x * float(outTexShape[1]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.x * ${e[1]}.0);
      }
    `:e[1]===1?t?`
      int getOutputCoords() {
        return int(resultUV.y * float(outTexShape[0]));
      }
    `:`
      int getOutputCoords() {
        return int(resultUV.y * ${e[0]}.0);
      }
    `:t?`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      return resTexRC.x * outTexShape[1] + resTexRC.y;
    }
  `:`
    int getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      return resTexRC.x * ${e[1]} + resTexRC.y;
    }
  `}function kv(r,e,t){if(t)return`
    ivec3 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec3(b, r, c);
    }
  `;let o=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)],n=Math.ceil(r[2]/2),s=n*Math.ceil(r[1]/2);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec3(b, r, c);
    }
  `}function Av(r,e,t){if(t)return`
  ivec3 getOutputCoords() {
    ivec2 resTexRC = ivec2(resultUV.yx *
                           vec2(outTexShape[0], outTexShape[1]));
    int index = resTexRC.x * outTexShape[1] + resTexRC.y;
    ${ir(["r","c","d"],r)}
    return ivec3(r, c, d);
  }
`;let o=nt(["r","c","d"],r);return`
    ivec3 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      ${o}
      return ivec3(r, c, d);
    }
  `}function Fv(r,e,t){if(t)return`
    ivec4 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));
      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;

      int texelsInLogicalRow = int(ceil(float(outShape[3]) / 2.0));
      int texelsInBatch = texelsInLogicalRow * int(ceil(float(outShape[2]) / 2.0));
      int texelsInBatchN = texelsInBatch * outShape[1];

      int b2 = index / texelsInBatchN;
      index -= b2 * texelsInBatchN;

      int b = index / texelsInBatch;
      index -= b * texelsInBatch;

      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec4(b2, b, r, c);
    }
  `;let o=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)],n=Math.ceil(r[r.length-1]/2),s=n*Math.ceil(r[r.length-2]/2),i=s,a="",l="b, r, c";for(let c=2;c<r.length-1;c++)i*=r[r.length-c-1],a=`
      int b${c} = index / ${i};
      index -= b${c} * ${i};
    `+a,l=`b${c}, `+l;return`
    ivec${r.length} getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));
      int index = resTexRC.x * ${o[1]} + resTexRC.y;

      ${a}

      int b = index / ${s};
      index -= b * ${s};

      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec${r.length}(${l});
    }
  `}function _v(r,e,t){if(t)return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      ${ir(["r","c","d","d2"],r)}
      return ivec4(r, c, d, d2);
    }
  `;let o=nt(["r","c","d","d2"],r);return`
    ivec4 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      ${o}
      return ivec4(r, c, d, d2);
    }
  `}function Dv(r,e){let t=nt(["r","c","d","d2","d3"],r);return`
    ivec5 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx * vec2(${e[0]},
                             ${e[1]}));

      int index = resTexRC.x * ${e[1]} + resTexRC.y;

      ${t}

      ivec5 outShape = ivec5(r, c, d, d2, d3);
      return outShape;
    }
  `}function Pv(r,e){let t=nt(["r","c","d","d2","d3","d4"],r);return`
    ivec6 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
        vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;

      ${t}

      ivec6 result = ivec6(r, c, d, d2, d3, d4);
      return result;
    }
  `}function Ov(r,e,t){let o=[Math.ceil(e[0]/2),Math.ceil(e[1]/2)];if(b.arraysEqual(r,e))return t?`
      ivec2 getOutputCoords() {
        ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
        return 2 * ivec2(resultUV.yx * vec2(packedTexShape[0], packedTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return 2 * ivec2(resultUV.yx * vec2(${o[0]}, ${o[1]}));
      }
    `;let n=Math.ceil(r[1]/2);return t?`
    ivec2 getOutputCoords() {
      ivec2 packedTexShape = ivec2(ceil(float(outTexShape[0]) / 2.0), ceil(float(outTexShape[1]) / 2.0));
      int texelsInLogicalRow = int(ceil(float(outShape[1]) / 2.0));
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(packedTexShape[0], packedTexShape[1]));

      int index = resTexRC.x * packedTexShape[1] + resTexRC.y;
      int r = 2 * (index / texelsInLogicalRow);
      int c = imod(index, texelsInLogicalRow) * 2;

      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${o[0]}, ${o[1]}));

      int index = resTexRC.x * ${o[1]} + resTexRC.y;
      int r = 2 * (index / ${n});
      int c = imod(index, ${n}) * 2;

      return ivec2(r, c);
    }
  `}function Lv(r,e,t){return b.arraysEqual(r,e)?t?`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(outTexShape[0], outTexShape[1]));
      }
    `:`
      ivec2 getOutputCoords() {
        return ivec2(resultUV.yx * vec2(${e[0]}, ${e[1]}));
      }
    `:r[1]===1?t?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(index, 0);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${e[0]}, ${e[1]}));
        int index = resTexRC.x * ${e[1]} + resTexRC.y;
        return ivec2(index, 0);
      }
    `:r[0]===1?t?`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(outTexShape[0], outTexShape[1]));
        int index = resTexRC.x * outTexShape[1] + resTexRC.y;
        return ivec2(0, index);
      }
    `:`
      ivec2 getOutputCoords() {
        ivec2 resTexRC = ivec2(resultUV.yx *
                               vec2(${e[0]}, ${e[1]}));
        int index = resTexRC.x * ${e[1]} + resTexRC.y;
        return ivec2(0, index);
      }
    `:t?`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(outTexShape[0], outTexShape[1]));
      int index = resTexRC.x * outTexShape[1] + resTexRC.y;
      int r = index / outShape[1];
      int c = index - r * outShape[1];
      return ivec2(r, c);
    }
  `:`
    ivec2 getOutputCoords() {
      ivec2 resTexRC = ivec2(resultUV.yx *
                             vec2(${e[0]}, ${e[1]}));
      int index = resTexRC.x * ${e[1]} + resTexRC.y;
      int r = index / ${r[1]};
      int c = index - r * ${r[1]};
      return ivec2(r, c);
    }
  `}function ar(r){return`offset${r}`}function Mv(r){let e=r.name,t="get"+e.charAt(0).toUpperCase()+e.slice(1),o=Q();return`
    vec4 ${t}() {
      return ${o.texture2D}(${e}, halfCR);
    }
  `}function Bv(r,e){let t=r.name,o="get"+t.charAt(0).toUpperCase()+t.slice(1);if(r.shapeInfo.isUniform)return`float ${o}() {return ${t};}`;let[n,s]=r.shapeInfo.texShape;if(n===1&&s===1)return`
      float ${o}() {
        return sampleTexture(${t}, halfCR);
      }
    `;let i=ar(t);if(e)return`
    float ${o}() {
      vec2 uv = uvFromFlat(${t}TexShape[0], ${t}TexShape[1], ${i});
      return sampleTexture(${t}, uv);
    }
  `;let[a,l]=r.shapeInfo.texShape;return`
    float ${o}() {
      vec2 uv = uvFromFlat(${a}, ${l}, ${i});
      return sampleTexture(${t}, uv);
    }
  `}function Uv(r,e){let t=r.name,o="get"+t.charAt(0).toUpperCase()+t.slice(1),n=r.shapeInfo.texShape,s=Q();if(e)return`
    vec4 ${o}(int index) {
      ivec2 packedTexShape = ivec2(ceil(float(${t}TexShape[0]) / 2.0), ceil(float(${t}TexShape[1]) / 2.0));
      vec2 uv = packedUVfrom1D(
        packedTexShape[0], packedTexShape[1], index);
      return ${s.texture2D}(${t}, uv);
    }
  `;let i=[Math.ceil(n[0]/2),Math.ceil(n[1]/2)];return`
    vec4 ${o}(int index) {
      vec2 uv = packedUVfrom1D(
        ${i[0]}, ${i[1]}, index);
      return ${s.texture2D}(${t}, uv);
    }
  `}function Vv(r,e){let t=r.name,o="get"+t.charAt(0).toUpperCase()+t.slice(1);if(r.shapeInfo.isUniform)return`
      float ${o}(int index) {
        ${Yr(r)}
      }
    `;let n=r.shapeInfo.texShape,s=n[0],i=n[1];if(i===1&&s===1)return`
      float ${o}(int index) {
        return sampleTexture(${t}, halfCR);
      }
    `;let a=ar(t);return i===1?e?`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${a}) + 0.5) / float(${t}TexShape[0]));
        return sampleTexture(${t}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2(0.5, (float(index + ${a}) + 0.5) / ${s}.0);
        return sampleTexture(${t}, uv);
      }
    `:s===1?e?`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${a}) + 0.5) / float(${t}TexShape[1]), 0.5);
        return sampleTexture(${t}, uv);
      }
    `:`
      float ${o}(int index) {
        vec2 uv = vec2((float(index + ${a}) + 0.5) / ${i}.0, 0.5);
        return sampleTexture(${t}, uv);
      }
    `:e?`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${t}TexShape[0], ${t}TexShape[1], index + ${a});
      return sampleTexture(${t}, uv);
    }
  `:`
    float ${o}(int index) {
      vec2 uv = uvFromFlat(${s}, ${i}, index + ${a});
      return sampleTexture(${t}, uv);
    }
  `}function Wv(r,e){let t=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,i=s[0],a=s[1],l=Q();if(s!=null&&b.arraysEqual(t,s))return e?`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);

        return ${l.texture2D}(${o}, uv);
      }
    `:`
      vec4 ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${a}.0, ${i}.0);

        return ${l.texture2D}(${o}, uv);
      }
    `;if(e)return`
    vec4 ${n}(int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom2D(valuesPerRow, packedTexShape[0], packedTexShape[1], row, col);
      return ${l.texture2D}(${o}, uv);
    }
  `;let c=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)],u=Math.ceil(t[1]/2);return`
    vec4 ${n}(int row, int col) {
      vec2 uv = packedUVfrom2D(${u}, ${c[0]}, ${c[1]}, row, col);
      return ${l.texture2D}(${o}, uv);
    }
  `}function Gv(r,e){let t=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape;if(s!=null&&b.arraysEqual(t,s)){if(e)return`
      float ${n}(int row, int col) {
        vec2 uv = (vec2(col, row) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `;let f=s[0],m=s[1];return`
    float ${n}(int row, int col) {
      vec2 uv = (vec2(col, row) + halfCR) / vec2(${m}.0, ${f}.0);
      return sampleTexture(${o}, uv);
    }
  `}let{newShape:i,keptDims:a}=b.squeezeShape(t),l=i;if(l.length<t.length){let f=Zr(r,l),m=["row","col"];return`
      ${jr(f,e)}
      float ${n}(int row, int col) {
        return ${n}(${Qr(m,a)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col) {
        int index = round(dot(vec2(row, col), vec2(${t[1]}, 1)));
        ${Yr(r)}
      }
    `;let c=s[0],u=s[1],p=ar(o);return u===1?e?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2(0.5, (index + 0.5) / float(${o}TexShape[0]));
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${t[1]}, 1, 1));
      vec2 uv = vec2(0.5, (index + 0.5) / ${c}.0);
      return sampleTexture(${o}, uv);
    }
  `:c===1?e?`
      float ${n}(int row, int col) {
        float index = dot(vec3(row, col, ${p}), vec3(${o}Shape[1], 1, 1));
        vec2 uv = vec2((index + 0.5) / float(${o}TexShape[1]), 0.5);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col) {
      float index = dot(vec3(row, col, ${p}), vec3(${t[1]}, 1, 1));
      vec2 uv = vec2((index + 0.5) / ${u}.0, 0.5);
      return sampleTexture(${o}, uv);
    }
  `:e?`
      float ${n}(int row, int col) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${o}Shape[1] + col + ${p};
        vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
        return sampleTexture(${o}, uv);
      }
    `:`
  float ${n}(int row, int col) {
    // Explicitly use integer operations as dot() only works on floats.
    int index = row * ${t[1]} + col + ${p};
    vec2 uv = uvFromFlat(${c}, ${u}, index);
    return sampleTexture(${o}, uv);
  }
`}function zv(r,e){let t=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=r.shapeInfo.texShape,i=[Math.ceil(s[0]/2),Math.ceil(s[1]/2)];if(t[0]===1){let f=t.slice(1),m=[1,2],d=Zr(r,f),x=["b","row","col"];return`
        ${jm(d,e)}
        vec4 ${n}(int b, int row, int col) {
          return ${n}(${Qr(x,m)});
        }
      `}let a=Q();if(e)return`
    vec4 ${n}(int b, int row, int col) {
      ivec2 packedTexShape = ivec2(ceil(float(${o}TexShape[0]) / 2.0), ceil(float(${o}TexShape[1]) / 2.0));
      int valuesPerRow = int(ceil(float(${o}Shape[2]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${o}Shape[1]) / 2.0));
      vec2 uv = packedUVfrom3D(
        packedTexShape[0], packedTexShape[1], texelsInBatch, valuesPerRow, b, row, col);
      return ${a.texture2D}(${o}, uv);
    }
  `;let l=i[0],c=i[1],u=Math.ceil(t[2]/2),p=u*Math.ceil(t[1]/2);return`
    vec4 ${n}(int b, int row, int col) {
      vec2 uv = packedUVfrom3D(
        ${l}, ${c}, ${p}, ${u}, b, row, col);
      return ${a.texture2D}(${o}, uv);
    }
  `}function Hv(r,e){let t=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=t[1]*t[2],i=t[2],{newShape:a,keptDims:l}=b.squeezeShape(t),c=a;if(c.length<t.length){let x=Zr(r,c),h=["row","col","depth"];return`
        ${jr(x,e)}
        float ${n}(int row, int col, int depth) {
          return ${n}(${Qr(h,l)});
        }
      `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth) {
        int index = round(dot(vec3(row, col, depth),
                          vec3(${s}, ${i}, 1)));
        ${Yr(r)}
      }
    `;let u=r.shapeInfo.texShape,p=u[0],f=u[1],m=r.shapeInfo.flatOffset;if(f===s&&m==null)return e?`
      float ${n}(int row, int col, int depth) {
        int stride1 = ${o}Shape[2];
        float texR = float(row);
        float texC = dot(vec2(col, depth), vec2(stride1, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
        float ${n}(int row, int col, int depth) {
          float texR = float(row);
          float texC = dot(vec2(col, depth), vec2(${i}, 1));
          vec2 uv = (vec2(texC, texR) + halfCR) /
                     vec2(${f}.0, ${p}.0);
          return sampleTexture(${o}, uv);
        }
      `;if(f===i&&m==null)return e?`
      float ${n}(int row, int col, int depth) {
        float texR = dot(vec2(row, col), vec2(${o}Shape[1], 1));
        float texC = float(depth);
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
    float ${n}(int row, int col, int depth) {
      float texR = dot(vec2(row, col), vec2(${t[1]}, 1));
      float texC = float(depth);
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${f}.0, ${p}.0);
      return sampleTexture(${o}, uv);
    }
  `;let d=ar(o);return e?`
    float ${n}(int row, int col, int depth) {
      // Explicitly use integer operations as dot() only works on floats.
      int stride0 = ${o}Shape[1] * ${o}Shape[2];
      int stride1 = ${o}Shape[2];
      int index = row * stride0 + col * stride1 + depth + ${d};
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index);
      return sampleTexture(${o}, uv);
    }
    `:`
      float ${n}(int row, int col, int depth) {
        // Explicitly use integer operations as dot() only works on floats.
        int index = row * ${s} + col * ${i} + depth + ${d};
        vec2 uv = uvFromFlat(${p}, ${f}, index);
        return sampleTexture(${o}, uv);
      }
  `}function Kv(r,e){let t=r.name,o="get"+t.charAt(0).toUpperCase()+t.slice(1),n=Q();if(e)return`
    vec4 ${o}(int b2, int b, int row, int col) {
      int valuesPerRow = int(ceil(float(${t}Shape[3]) / 2.0));
      int texelsInBatch = valuesPerRow * int(ceil(float(${t}Shape[2]) / 2.0));
      int index = b * texelsInBatch + (row / 2) * valuesPerRow + (col / 2);
      texelsInBatch *= ${t}Shape[1];
      index = b2 * texelsInBatch + index;
      ivec2 packedTexShape = ivec2(ceil(float(${t}TexShape[0]) / 2.0), ceil(float(${t}TexShape[1]) / 2.0));
      int texR = index / packedTexShape[1];
      int texC = index - texR * packedTexShape[1];
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(packedTexShape[1], packedTexShape[0]); return ${n.texture2D}(${t}, uv);
    }
  `;let s=r.shapeInfo.logicalShape,i=s.length,a=r.shapeInfo.texShape,l=[Math.ceil(a[0]/2),Math.ceil(a[1]/2)],c=l[0],u=l[1],p=Math.ceil(s[i-1]/2),f=p*Math.ceil(s[i-2]/2),m="int b, int row, int col",d=`b * ${f} + (row / 2) * ${p} + (col / 2)`;for(let x=2;x<i-1;x++)m=`int b${x}, `+m,f*=s[i-x-1],d=`b${x} * ${f} + `+d;return`
    vec4 ${o}(${m}) {
      int index = ${d};
      int texR = index / ${u};
      int texC = index - texR * ${u};
      vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${u}, ${c});
      return ${n.texture2D}(${t}, uv);
    }
  `}function qv(r,e){let t=r.shapeInfo.logicalShape,o=r.name,n="get"+o.charAt(0).toUpperCase()+o.slice(1),s=t[3],i=t[2]*s,a=t[1]*i,{newShape:l,keptDims:c}=b.squeezeShape(t);if(l.length<t.length){let C=Zr(r,l),w=["row","col","depth","depth2"];return`
      ${jr(C,e)}
      float ${n}(int row, int col, int depth, int depth2) {
        return ${n}(${Qr(w,c)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${n}(int row, int col, int depth, int depth2) {
        int index = round(dot(vec4(row, col, depth, depth2),
                          vec4(${a}, ${i}, ${s}, 1)));
        ${Yr(r)}
      }
    `;let u=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,f=p[0],m=p[1],d=`int stride2 = ${o}Shape[3];`,x=`int stride1 = ${o}Shape[2] * stride2;`,h=`int stride0 = ${o}Shape[1] * stride1;`;if(m===a&&u==null)return e?`
      float ${n}(int row, int col, int depth, int depth2) {
        ${d}
        ${x}
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(stride1, stride2, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = float(row);
        float texC =
            dot(vec3(col, depth, depth2),
                vec3(${i}, ${s}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${m}.0, ${f}.0);
        return sampleTexture(${o}, uv);
      }
    `;if(m===s&&u==null)return e?`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${o}Shape[1] * ${o}Shape[2], ${o}Shape[2], 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${o}TexShape[1], ${o}TexShape[0]);
        return sampleTexture(${o}, uv);
      }
    `:`
      float ${n}(int row, int col, int depth, int depth2) {
        float texR = dot(vec3(row, col, depth),
                         vec3(${t[1]*t[2]}, ${t[2]}, 1));
        float texC = float(depth2);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${m}.0, ${f}.0);
        return sampleTexture(${o}, uv);
      }
    `;let g=ar(o);return e?`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      ${d}
      ${x}
      ${h}
      int index = row * stride0 + col * stride1 +
          depth * stride2 + depth2;
      vec2 uv = uvFromFlat(${o}TexShape[0], ${o}TexShape[1], index + ${g});
      return sampleTexture(${o}, uv);
    }
  `:`
    float ${n}(int row, int col, int depth, int depth2) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${a} + col * ${i} +
          depth * ${s} + depth2;
      vec2 uv = uvFromFlat(${f}, ${m}, index + ${g});
      return sampleTexture(${o}, uv);
    }
  `}function Xv(r){let e=r.shapeInfo.logicalShape,t=r.name,o="get"+t.charAt(0).toUpperCase()+t.slice(1),n=e[4],s=e[3]*n,i=e[2]*s,a=e[1]*i,{newShape:l,keptDims:c}=b.squeezeShape(e);if(l.length<e.length){let x=Zr(r,l),h=["row","col","depth","depth2","depth3"];return`
      ${jr(x)}
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        return ${o}(${Qr(h,c)});
      }
    `}if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float index = dot(
          vec4(row, col, depth, depth2),
          vec4(${a}, ${i}, ${s}, ${n})) +
          depth3;
        ${Yr(r)}
      }
    `;let u=r.shapeInfo.flatOffset,p=r.shapeInfo.texShape,f=p[0],m=p[1];if(m===a&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
                         vec4(${i}, ${s}, ${n}, 1));
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${m}.0, ${f}.0);
        return sampleTexture(${t}, uv);
      }
    `;if(m===n&&u==null)return`
      float ${o}(int row, int col, int depth, int depth2, int depth3) {
        float texR = dot(
          vec4(row, col, depth, depth2),
          vec4(${e[1]*e[2]*e[3]},
               ${e[2]*e[3]}, ${e[3]}, 1));
        int texC = depth3;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${m}.0, ${f}.0);
        return sampleTexture(${t}, uv);
      }
    `;let d=ar(t);return`
    float ${o}(int row, int col, int depth, int depth2, int depth3) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${a} + col * ${i} + depth * ${s} +
          depth2 * ${n} + depth3 + ${d};
      vec2 uv = uvFromFlat(${f}, ${m}, index);
      return sampleTexture(${t}, uv);
    }
  `}function jv(r){let e=r.shapeInfo.logicalShape,t=r.name,o="get"+t.charAt(0).toUpperCase()+t.slice(1),{newShape:n,keptDims:s}=b.squeezeShape(e);if(n.length<e.length){let h=Zr(r,n),g=["row","col","depth","depth2","depth3","depth4"];return`
      ${jr(h)}
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        return ${o}(${Qr(g,s)});
      }
    `}let i=e[5],a=e[4]*i,l=e[3]*a,c=e[2]*l,u=e[1]*c;if(r.shapeInfo.isUniform)return`
      float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
        int index = round(dot(
          vec4(row, col, depth, depth2),
          vec4(${u}, ${c}, ${l}, ${a})) +
          dot(
            vec2(depth3, depth4),
            vec2(${i}, 1)));
        ${Yr(r)}
      }
    `;let p=r.shapeInfo.flatOffset,f=r.shapeInfo.texShape,m=f[0],d=f[1];if(d===u&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        int texR = row;
        float texC = dot(vec4(col, depth, depth2, depth3),
          vec4(${c}, ${l}, ${a}, ${i})) +
               float(depth4);
        vec2 uv = (vec2(texC, texR) + halfCR) /
                   vec2(${d}.0, ${m}.0);
        return sampleTexture(${t}, uv);
      }
    `;if(d===i&&p==null)return`
      float ${o}(int row, int col, int depth,
                    int depth2, int depth3, int depth4) {
        float texR = dot(vec4(row, col, depth, depth2),
          vec4(${e[1]*e[2]*e[3]*e[4]},
               ${e[2]*e[3]*e[4]},
               ${e[3]*e[4]},
               ${e[4]})) + float(depth3);
        int texC = depth4;
        vec2 uv = (vec2(texC, texR) + halfCR) /
                  vec2(${d}.0, ${m}.0);
        return sampleTexture(${t}, uv);
      }
    `;let x=ar(t);return`
    float ${o}(int row, int col, int depth,
                  int depth2, int depth3, int depth4) {
      // Explicitly use integer operations as dot() only works on floats.
      int index = row * ${u} + col * ${c} + depth * ${l} +
          depth2 * ${a} + depth3 * ${i} + depth4 + ${x};
      vec2 uv = uvFromFlat(${m}, ${d}, index);
      return sampleTexture(${t}, uv);
    }
  `}function Yr(r){let e=r.name,t=b.sizeFromShape(r.shapeInfo.logicalShape);return t<2?`return ${e};`:`
    for (int i = 0; i < ${t}; i++) {
      if (i == index) {
        return ${e}[i];
      }
    }
  `}function Yv(r,e){let t=r.name,o=t.charAt(0).toUpperCase()+t.slice(1),n="get"+o+"AtOutCoords",s=r.shapeInfo.logicalShape.length,i=e.logicalShape.length,a=qm(r.shapeInfo.logicalShape,e.logicalShape),l=U(i),c=i-s,u,p=["x","y","z","w","u","v"];s===0?u="":i<2&&a.length>=1?u="coords = 0;":u=a.map(C=>`coords.${p[C+c]} = 0;`).join(`
`);let f="";i<2&&s>0?f="coords":f=r.shapeInfo.logicalShape.map((C,w)=>`coords.${p[w+c]}`).join(", ");let m="return outputValue;",x=b.sizeFromShape(r.shapeInfo.logicalShape)===1,g=b.sizeFromShape(e.logicalShape)===1;if(s===1&&!x&&!g)m=`
      return vec4(outputValue.xy, outputValue.xy);
    `;else if(x&&!g)i===1?m=`
        return vec4(outputValue.x, outputValue.x, 0., 0.);
      `:m=`
        return vec4(outputValue.x);
      `;else if(a.length){let C=s-2,w=s-1;a.indexOf(C)>-1&&a.indexOf(w)>-1?m="return vec4(outputValue.x);":a.indexOf(C)>-1?m="return vec4(outputValue.x, outputValue.y, outputValue.x, outputValue.y);":a.indexOf(w)>-1&&(m="return vec4(outputValue.xx, outputValue.zz);")}return`
    vec4 ${n}() {
      ${l} coords = getOutputCoords();
      ${u}
      vec4 outputValue = get${o}(${f});
      ${m}
    }
  `}function Zv(r,e){let t=r.name,o=t.charAt(0).toUpperCase()+t.slice(1),n="get"+o+"AtOutCoords",s=e.texShape,i=r.shapeInfo.texShape,a=r.shapeInfo.logicalShape.length,l=e.logicalShape.length;if(!r.shapeInfo.isUniform&&a===l&&r.shapeInfo.flatOffset==null&&b.arraysEqual(i,s))return`
      float ${n}() {
        return sampleTexture(${t}, resultUV);
      }
    `;let c=U(l),u=qm(r.shapeInfo.logicalShape,e.logicalShape),p=l-a,f,m=["x","y","z","w","u","v"];a===0?f="":l<2&&u.length>=1?f="coords = 0;":f=u.map(x=>`coords.${m[x+p]} = 0;`).join(`
`);let d="";return l<2&&a>0?d="coords":d=r.shapeInfo.logicalShape.map((x,h)=>`coords.${m[h+p]}`).join(", "),`
    float ${n}() {
      ${c} coords = getOutputCoords();
      ${f}
      return get${o}(${d});
    }
  `}function U(r){if(r<=1)return"int";if(r===2)return"ivec2";if(r===3)return"ivec3";if(r===4)return"ivec4";if(r===5)return"ivec5";if(r===6)return"ivec6";throw Error(`GPU for rank ${r} is not yet supported`)}function vs(r,e,t){let{newShape:o,keptDims:n}=b.squeezeShape(e),s=e.length,i=r&&s===3&&e[0]===1,a=i?e.slice(1):o,l=!r&&s>1&&!b.arraysEqual(e,t)&&o.length<s||i;return{useSqueezeShape:l,uniformShape:l?a:e,keptDims:n}}function Zr(r,e){let t=JSON.parse(JSON.stringify(r));return t.shapeInfo.logicalShape=e,t}function Qr(r,e){return e.map(t=>r[t]).join(", ")}function Qm(r,e,t,o){let n=t.map((u,p)=>{let f={logicalShape:u.shape,texShape:u.isUniform?null:u.texData.texShape,isUniform:u.isUniform,isPacked:u.isUniform?!1:u.texData.isPacked,flatOffset:null};return u.texData!=null&&u.texData.slice!=null&&u.texData.slice.flatOffset>0&&(f.flatOffset=u.texData.slice.flatOffset),{name:e.variableNames[p],shapeInfo:f}}),s=n.map(u=>u.shapeInfo),i={logicalShape:o.shape,texShape:o.texData.texShape,isUniform:!1,isPacked:o.texData.isPacked,flatOffset:null},a=Xm(n,i,e),l=Rm(r.gl,a),c=r.createProgram(l);return S().get("ENGINE_COMPILE_ONLY")?{program:e,fragmentShader:l,source:a,webGLProgram:c,inShapeInfos:s,outShapeInfo:i,variablesLocations:null,customUniformLocations:null,infLoc:null,nanLoc:null,outShapeLocation:null,outShapeStridesLocation:null,outTexShapeLocation:null}:(r.buildVao(c),Object.assign({program:e,fragmentShader:l,source:a,webGLProgram:c,inShapeInfos:s,outShapeInfo:i},yl(r,e,c)))}function yl(r,e,t){let o=[],n=[],s,i,a,l=null,c=null;c=r.getUniformLocation(t,"NAN",!1),S().getNumber("WEBGL_VERSION")===1&&(l=r.getUniformLocation(t,"INFINITY",!1));let u=!1;for(let p of e.variableNames){let f={name:p,uniform:r.getUniformLocation(t,p,u),offset:r.getUniformLocation(t,`offset${p}`,u)};e.enableShapeUniforms&&(f.shape=r.getUniformLocation(t,`${p}Shape`,u),f.texShape=r.getUniformLocation(t,`${p}TexShape`,u)),o.push(f)}if(e.enableShapeUniforms&&(s=r.getUniformLocation(t,"outShape",u),a=r.getUniformLocation(t,"outShapeStrides",u),i=r.getUniformLocation(t,"outTexShape",u)),e.customUniforms)for(let p of e.customUniforms)n.push(r.getUniformLocation(t,p.name,u));return{variablesLocations:o,customUniformLocations:n,infLoc:l,nanLoc:c,outShapeLocation:s,outShapeStridesLocation:a,outTexShapeLocation:i}}function Zm(r,e){if(r.length!==e.length)throw Error(`Binary was compiled with ${r.length} inputs, but was executed with ${e.length} inputs`);r.forEach((t,o)=>{let n=t.logicalShape,s=e[o],i=s.shape;if(!b.arraysEqual(n,i))throw Error(`Binary was compiled with different shapes than the current args. Shapes ${n} and ${i} must match`);if(t.isUniform&&s.isUniform)return;let a=t.texShape,l=s.isUniform?null:s.texData.texShape;if(!b.arraysEqual(a,l))throw Error(`Binary was compiled with different texture shapes than the current args. Shape ${a} and ${l} must match`)})}function Jm(r,e,t,o,n){e.program.enableShapeUniforms||(Zm(e.inShapeInfos,t),Zm([e.outShapeInfo],[o]));let s=o.texData.texture,i=o.texData.texShape;o.texData.isPacked?r.setOutputPackedMatrixTexture(s.texture,i[0],i[1]):r.setOutputMatrixTexture(s.texture,i[0],i[1]),r.setProgram(e.webGLProgram),r.bindVertexArray(e.webGLProgram.vao),S().getNumber("WEBGL_VERSION")===1&&e.infLoc!==null&&r.gl.uniform1f(e.infLoc,1/0),e.nanLoc!==null&&r.gl.uniform1f(e.nanLoc,NaN);for(let l=0;l<t.length;++l){let c=t[l],{uniform:u,offset:p,shape:f,texShape:m}=e.variablesLocations[l];if(f){let{uniformShape:d}=vs(e.program.packedInputs,c.shape,c.texData.texShape);switch(d.length){case 1:r.gl.uniform1iv(f,new Int32Array(d));break;case 2:r.gl.uniform2iv(f,new Int32Array(d));break;case 3:r.gl.uniform3iv(f,new Int32Array(d));break;case 4:r.gl.uniform4iv(f,new Int32Array(d));break;default:break}}if(m&&r.gl.uniform2i(m,c.texData.texShape[0],c.texData.texShape[1]),u!=null){if(c.isUniform){if(b.sizeFromShape(c.shape)<2)r.gl.uniform1f(u,c.uniformValues[0]);else{let d=c.uniformValues;d instanceof Float32Array||(d=new Float32Array(d)),r.gl.uniform1fv(u,d)}continue}c.texData.slice!=null&&p!=null&&r.gl.uniform1i(p,c.texData.slice.flatOffset),r.setInputMatrixTexture(c.texData.texture.texture,u,l)}}let a=e.outShapeLocation;if(a)switch(o.shape.length){case 1:r.gl.uniform1iv(a,new Int32Array(o.shape));break;case 2:r.gl.uniform2iv(a,new Int32Array(o.shape));break;case 3:r.gl.uniform3iv(a,new Int32Array(o.shape));break;case 4:r.gl.uniform4iv(a,new Int32Array(o.shape));break;default:break}if(e.outShapeStridesLocation){let l=b.computeStrides(o.shape);switch(o.shape.length){case 2:r.gl.uniform1iv(e.outShapeStridesLocation,new Int32Array(l));break;case 3:r.gl.uniform2iv(e.outShapeStridesLocation,new Int32Array(l));break;case 4:r.gl.uniform3iv(e.outShapeStridesLocation,new Int32Array(l));break;default:break}}if(e.outTexShapeLocation&&r.gl.uniform2i(e.outTexShapeLocation,o.texData.texShape[0],o.texData.texShape[1]),e.program.customUniforms&&n)for(let l=0;l<e.program.customUniforms.length;++l){let c=e.program.customUniforms[l],u=e.customUniformLocations[l],p=n[l];if(c.type==="float")r.gl.uniform1fv(u,p);else if(c.type==="vec2")r.gl.uniform2fv(u,p);else if(c.type==="vec3")r.gl.uniform3fv(u,p);else if(c.type==="vec4")r.gl.uniform4fv(u,p);else if(c.type==="int")r.gl.uniform1iv(u,p);else if(c.type==="ivec2")r.gl.uniform2iv(u,p);else if(c.type==="ivec3")r.gl.uniform3iv(u,p);else if(c.type==="ivec4")r.gl.uniform4iv(u,p);else throw Error(`uniform type ${c.type} is not supported yet.`)}r.executeProgram()}function ed(r,e,t){let o="";e.concat(t).forEach(i=>{let a=i.texData!=null&&i.texData.slice!=null&&i.texData.slice.flatOffset>0;if(r.enableShapeUniforms&&!i.isUniform){let l=i.texData.texShape,{useSqueezeShape:c,uniformShape:u,keptDims:p}=vs(r.packedInputs,i.shape,l),f="",m="",d="";if(u.length===1&&r.packedInputs){let $=[Math.ceil(l[0]/2),Math.ceil(l[1]/2)];f=`${$[0]>1}_${$[1]>1}`}else if(u.length===2&&!r.packedInputs)m=`${u[0]>1}_${u[1]>1}`;else if(u.length>2&&!r.packedInputs){let $=b.computeStrides(u);d=`${$[0]===l[1]}_${$[$.length-1]===l[1]}`}let x=i.shape.length,h=u.length===2&&b.arraysEqual(i.shape,l),g=b.sizeFromShape(i.shape)===1,C=y.getBroadcastDims(i.shape,t.shape),w=!r.packedInputs&&x===t.shape.length&&b.arraysEqual(l,t.texData.texShape),v=r.packedInputs||u.length>2?"":`${l[0]>1}_${l[1]>1}`;o+=`${x}_${w}_${c?p:""}_${u.length}_${g}_${C}_${h}_${f}_${m}_${d}_${v}_${a}`}else{let l=i.isUniform?"uniform":i.texData.texShape;o+=`${i.shape}_${l}_${a}`}});let n=r.userCode,s=r.constructor.name;return s+="_"+o+"_"+n+`${S().getNumber("WEBGL_VERSION")}`,s}function H(r){return S().getBool("WEBGL_USE_SHAPES_UNIFORMS")&&r<=4}var Is=class{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outPackingScheme=Pt.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let t=Q();this.outputShape=e,this.enableShapeUniforms=H(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?ir(["r","c","d"],e):nt(["r","c","d"],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getA(rc.x, rc.y, rc.z);
        }

        ${t.output} = result;
      }
    `}};var Ts=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outPackingScheme=Pt.DENSE,this.customUniforms=[{name:"texShape",type:"ivec2"}];let t=Q();this.outputShape=e,this.enableShapeUniforms=H(this.outputShape.length),this.userCode=`
      ivec3 outCoordsFromFlatIndex(int index) {
        ${this.enableShapeUniforms?ir(["r","c","d"],e):nt(["r","c","d"],e)}
        return ivec3(r, c, d);
      }

      void main() {
        ivec2 resTexRC = ivec2(resultUV.yx * vec2(texShape[0], texShape[1]));
        int index = 4 * (resTexRC.x * texShape[1] + resTexRC.y);

        vec4 result = vec4(0.);

        for (int i=0; i<4; i++) {
          int flatIndex = index + i;
          ivec3 rc = outCoordsFromFlatIndex(flatIndex);
          result[i] = getChannel(getA(rc.x, rc.y, rc.z), vec2(rc.y, rc.z));
        }

        ${t.output} = result;
      }
    `}};var $s=class{constructor(e){this.variableNames=["A"],this.outTexUsage=de.DOWNLOAD;let t=Q();this.outputShape=e,this.userCode=`
      ${Ss}

      void main() {
        float x = getAAtOutCoords();
        ${t.output} = encode_float(x);
      }
    `}};var Es=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outTexUsage=de.DOWNLOAD;let t=Q();this.outputShape=e,this.userCode=`
      ${Ss}

      void main() {
        ivec3 coords = getOutputCoords();
        float x = getChannel(getAAtOutCoords(), vec2(coords.y, coords.z));
        ${t.output} = encode_float(x);
      }
    `}};var eI={R:0,G:1,B:2,A:3},Po=class{constructor(e,t=!1,o="RGBA"){this.variableNames=["A"],this.customUniforms=[{name:"texShape",type:"ivec2"}];let n=Q();this.outputShape=e,this.enableShapeUniforms=H(this.outputShape.length);let s="result";t&&(s="floor(result * 255. + 0.5)");let i="";for(let a=0;a<o.length;a++){let l=o[a];i+=`
          if(offset == ${a}) {
            result = values[${eI[l]}];
          }`}this.userCode=`
      ${this.enableShapeUniforms?qr():Kr(e)}

      void main() {
        ivec3 coords = getOutputCoords();
        int flatIndex = getFlatIndex(coords);
        float result = 0.;
        int offset = imod(flatIndex, ${o.length});

        flatIndex = idiv(flatIndex, ${o.length}, 1.);

        int r = flatIndex / texShape[1];
        if (r < texShape[0]) {
          int c = imod(flatIndex, texShape[1]);
          vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
          vec4 values = ${n.texture2D}(A, uv);
          ${i}
        }
        ${n.output} = vec4(${s}, 0., 0., 0.);
      }
    `}};var Rs=class{constructor(e,t=!1){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.customUniforms=[{name:"texShape",type:"ivec2"}];let o=Q();this.outputShape=e,this.enableShapeUniforms=H(this.outputShape.length);let n="",s="result";t&&(s="floor(result * 255. + 0.5)");for(let i=0;i<=1;i++)for(let a=0;a<=1;a++){let l=i*2+a;n+=`
          localCoords = coords;
          if(localCoords[2] + ${a} < ${this.enableShapeUniforms?"outShape[2]":`${e[2]}`}) {
          localCoords[2] += ${a};
          if (localCoords[1] + ${i} < ${this.enableShapeUniforms?"outShape[1]":`${e[1]}`}) {
            localCoords[1] += ${i};

            flatIndex = getFlatIndex(localCoords);
            offset = imod(flatIndex, 4);

            flatIndex = idiv(flatIndex, 4, 1.);

            int r = flatIndex / texShape[1];
            int c = imod(flatIndex, texShape[1]);
            vec2 uv = (vec2(c, r) + halfCR) / vec2(texShape[1], texShape[0]);
            values = ${o.texture2D}(A, uv);

            if (offset == 0) {
              result[${l}] = values[0];
            } else if (offset == 1) {
              result[${l}] = values[1];
            } else if (offset == 2) {
              result[${l}] = values[2];
            } else {
              result[${l}] = values[3];
            }
          }
        }
        `}this.userCode=`
        ${this.enableShapeUniforms?qr():Kr(e)}

        void main() {
          ivec3 coords = getOutputCoords();

          vec4 result = vec4(0.);
          int flatIndex, r, c, offset;
          ivec3 localCoords;
          vec2 uv;
          vec4 values;

          ${n}

          ${o.output} = ${s};
        }
    `}};function td(r){let e=Q(),t=`${e.version}
    precision highp float;
    ${e.attribute} vec3 clipSpacePos;
    ${e.attribute} vec2 uv;
    ${e.varyingVs} vec2 resultUV;

    void main() {
      gl_Position = vec4(clipSpacePos, 1);
      resultUV = uv;
    }`;return Em(r,t)}function rd(r){let e=new Float32Array([-1,1,0,0,1,-1,-1,0,0,0,1,1,0,1,1,1,-1,0,1,0]);return Am(r,e)}function od(r){let e=new Uint16Array([0,1,2,2,1,3]);return Fm(r,e)}function Oo(r,e,t,o,n,s){Dm(e,t);let i=_m(r),a=r.TEXTURE_2D;return D(r,()=>r.bindTexture(a,i)),D(r,()=>r.texParameteri(a,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE)),D(r,()=>r.texParameteri(a,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)),D(r,()=>r.texParameteri(a,r.TEXTURE_MIN_FILTER,r.NEAREST)),D(r,()=>r.texParameteri(a,r.TEXTURE_MAG_FILTER,r.NEAREST)),S().getNumber("WEBGL_VERSION")===1?D(r,()=>r.texImage2D(a,0,o,e,t,0,n,s,null)):D(r,()=>r.texStorage2D(a,1,o,e,t)),D(r,()=>r.bindTexture(r.TEXTURE_2D,null)),{texture:i,texShape:[t,e]}}function wl(r){return r.internalFormatFloat}function nd(r,e,t,o){let[n,s]=nr(e,t);return Oo(r,n,s,wl(o),o.textureFormatFloat,r.FLOAT)}function Sl(r){return r.internalFormatHalfFloat}function sd(r,e,t,o){let[n,s]=nr(e,t);return Oo(r,n,s,Sl(o),o.textureFormatFloat,o.textureTypeHalfFloat)}function vl(r){return r.downloadTextureFormat}function id(r,e,t,o){let[n,s]=nr(e,t);return Oo(r,n,s,vl(o),r.RGBA,r.UNSIGNED_BYTE)}function Il(r){return r.internalFormatPackedFloat}function ad(r,e,t,o){let[n,s]=dt(e,t);return Oo(r,n,s,Il(o),r.RGBA,r.FLOAT)}function Tl(r){return r.internalFormatPackedHalfFloat}function ld(r,e,t,o){let[n,s]=dt(e,t);return Oo(r,n,s,Tl(o),r.RGBA,o.textureTypeHalfFloat)}function cd(r,e,t){return D(r,()=>r.bindBuffer(r.ARRAY_BUFFER,t)),xl(r,e,"clipSpacePos",t,3,20,0)&&xl(r,e,"uv",t,2,20,12)}function ud(r,e,t,o,n,s){D(r,()=>r.bindTexture(r.TEXTURE_2D,e));let i,a,l;n instanceof Uint8Array?(i=new Uint8Array(t*o*4),a=r.UNSIGNED_BYTE,l=r.RGBA):(i=new Float32Array(t*o*4),a=r.FLOAT,l=s.internalFormatPackedFloat),i.set(n),S().getNumber("WEBGL_VERSION")===2?D(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,t,o,r.RGBA,a,i)):D(r,()=>r.texImage2D(r.TEXTURE_2D,0,l,t,o,0,r.RGBA,a,i)),D(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function pd(r,e,t){D(r,()=>r.bindTexture(r.TEXTURE_2D,e)),t.data instanceof Uint8Array?S().getNumber("WEBGL_VERSION")===2?D(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,t.width,t.height,r.RGBA,r.UNSIGNED_BYTE,t.data)):D(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,t.width,t.height,0,r.RGBA,r.UNSIGNED_BYTE,t.data)):S().getNumber("WEBGL_VERSION")===2?D(r,()=>r.texSubImage2D(r.TEXTURE_2D,0,0,0,r.RGBA,r.UNSIGNED_BYTE,t)):D(r,()=>r.texImage2D(r.TEXTURE_2D,0,r.RGBA,r.RGBA,r.UNSIGNED_BYTE,t)),D(r,()=>r.bindTexture(r.TEXTURE_2D,null))}function fd(r,e,t,o){let n=r.createBuffer();D(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,n));let a=4*4*e*t;return D(r,()=>r.bufferData(r.PIXEL_PACK_BUFFER,a,r.STREAM_READ)),D(r,()=>r.readPixels(0,0,t,e,r.RGBA,r.FLOAT,0)),D(r,()=>r.bindBuffer(r.PIXEL_PACK_BUFFER,null)),n}function md(r,e,t){let o=r,n=new Float32Array(t);return o.bindBuffer(o.PIXEL_PACK_BUFFER,e),o.getBufferSubData(o.PIXEL_PACK_BUFFER,0,n),o.bindBuffer(o.PIXEL_PACK_BUFFER,null),n}function dd(r,e,t,o){let[n,s]=nr(e,t),i=4,a=new Uint8Array(Im(e*t,i));return D(r,()=>r.readPixels(0,0,n,s,o.downloadTextureFormat,r.UNSIGNED_BYTE,a)),new Float32Array(a.buffer)}function hd(r,e,t,o,n,s,i,a){let l=r,c=new Float32Array(Tm(s,i));return l.bindBuffer(l.PIXEL_PACK_BUFFER,e),l.getBufferSubData(l.PIXEL_PACK_BUFFER,0,c),l.bindBuffer(l.PIXEL_PACK_BUFFER,null),c}function gd(r,e,t){let o=new Float32Array(e*t*4);return D(r,()=>r.readPixels(0,0,t,e,r.RGBA,r.FLOAT,o)),o}var Jr=class{constructor(e){this.outputTexture=null,this.program=null,this.disposed=!1,this.itemsToPoll=[];let t=S().getNumber("WEBGL_VERSION");if(e!=null?(this.gl=e,vm(t,e)):this.gl=Me(t),e=this.gl,S().getNumber("WEBGL_VERSION")===2){let s=e;this.createVertexArray=()=>D(s,()=>s.createVertexArray()),this.bindVertexArray=i=>D(s,()=>s.bindVertexArray(i)),this.deleteVertexArray=i=>D(s,()=>s.deleteVertexArray(i)),this.getVertexArray=()=>D(s,()=>s.getParameter(s.VERTEX_ARRAY_BINDING))}else if(e!=null){let s=e.getExtension("OES_vertex_array_object");if(s==null)throw new Error("All WebGL1 implementations are expected to offer OES_vertex_array_object.");this.createVertexArray=()=>D(e,()=>s.createVertexArrayOES()),this.bindVertexArray=i=>D(e,()=>s.bindVertexArrayOES(i)),this.deleteVertexArray=i=>D(e,()=>s.deleteVertexArrayOES(i)),this.getVertexArray=()=>D(e,()=>e.getParameter(s.VERTEX_ARRAY_BINDING_OES))}let o="WEBGL_color_buffer_float",n="EXT_color_buffer_half_float";if(this.parallelCompilationExtension=this.gl.getExtension("KHR_parallel_shader_compile"),S().getNumber("WEBGL_VERSION")===1){let s="OES_texture_float",i="OES_texture_half_float";if(this.textureFloatExtension=Fo(this.gl,s),We(this.gl,i))this.textureHalfFloatExtension=Fo(this.gl,i);else if(S().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support half float textures, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.");if(this.colorBufferFloatExtension=this.gl.getExtension(o),We(this.gl,n))this.colorBufferHalfFloatExtension=Fo(this.gl,n);else if(S().get("WEBGL_FORCE_F16_TEXTURES"))throw new Error("GL context does not support color renderable half floats, yet the environment flag WEBGL_FORCE_F16_TEXTURES is set to true.")}else if(o="EXT_color_buffer_float",We(this.gl,o))this.colorBufferFloatExtension=this.gl.getExtension(o);else if(We(this.gl,n))this.colorBufferHalfFloatExtension=this.gl.getExtension(n);else throw new Error("GL context does not support color renderable floats");this.vertexBuffer=rd(this.gl),this.indexBuffer=od(this.gl),this.framebuffer=Pm(this.gl),this.textureConfig=Ao(this.gl,this.textureHalfFloatExtension)}get debug(){return S().getBool("DEBUG")}dispose(){if(this.disposed)return;this.program!=null&&console.warn("Disposing a GPGPUContext that still has a bound WebGLProgram. This is probably a resource leak, delete the program with GPGPUContext.deleteProgram before disposing."),this.outputTexture!=null&&console.warn("Disposing a GPGPUContext that still has a bound output matrix texture.  This is probably a resource leak, delete the output matrix texture with GPGPUContext.deleteMatrixTexture before disposing.");let e=this.gl;D(e,()=>e.finish()),D(e,()=>e.bindFramebuffer(e.FRAMEBUFFER,null)),D(e,()=>e.deleteFramebuffer(this.framebuffer)),D(e,()=>e.bindBuffer(e.ARRAY_BUFFER,null)),D(e,()=>e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,null)),D(e,()=>e.deleteBuffer(this.indexBuffer)),this.disposed=!0}createFloat32MatrixTexture(e,t){return this.throwIfDisposed(),nd(this.gl,e,t,this.textureConfig)}createFloat16MatrixTexture(e,t){return this.throwIfDisposed(),sd(this.gl,e,t,this.textureConfig)}createUnsignedBytesMatrixTexture(e,t){return this.throwIfDisposed(),id(this.gl,e,t,this.textureConfig)}uploadPixelDataToTexture(e,t){this.throwIfDisposed(),pd(this.gl,e,t)}uploadDenseMatrixToTexture(e,t,o,n){this.throwIfDisposed(),ud(this.gl,e,t,o,n,this.textureConfig)}createFloat16PackedMatrixTexture(e,t){return this.throwIfDisposed(),ld(this.gl,e,t,this.textureConfig)}createPackedMatrixTexture(e,t){return this.throwIfDisposed(),ad(this.gl,e,t,this.textureConfig)}deleteMatrixTexture(e){this.throwIfDisposed(),this.outputTexture===e&&(bl(this.gl,this.framebuffer),this.outputTexture=null),D(this.gl,()=>this.gl.deleteTexture(e))}downloadByteEncodedFloatMatrixFromOutputTexture(e,t,o){return this.downloadMatrixDriver(e,()=>dd(this.gl,t,o,this.textureConfig))}downloadPackedMatrixFromBuffer(e,t,o,n,s,i){return hd(this.gl,e,t,o,n,s,i,this.textureConfig)}downloadFloat32MatrixFromBuffer(e,t){return md(this.gl,e,t)}createBufferFromTexture(e,t,o){this.bindTextureToFrameBuffer(e);let n=fd(this.gl,t,o,this.textureConfig);return this.unbindTextureToFrameBuffer(),n}createAndWaitForFence(){let e=this.createFence(this.gl);return this.pollFence(e)}createFence(e){let t,o;if(S().getBool("WEBGL_FENCE_API_ENABLED")){let n=e,s=n.fenceSync(n.SYNC_GPU_COMMANDS_COMPLETE,0);e.flush(),o=()=>{let i=n.clientWaitSync(s,0,0);return i===n.ALREADY_SIGNALED||i===n.CONDITION_SATISFIED},t=s}else S().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")>0?(t=this.beginQuery(),this.endQuery(),o=()=>this.isQueryAvailable(t,S().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))):o=()=>!0;return{query:t,isFencePassed:o}}downloadMatrixFromPackedTexture(e,t,o){return this.downloadMatrixDriver(e,()=>gd(this.gl,t,o))}createProgram(e){this.throwIfDisposed();let t=this.gl;this.vertexShader==null&&(this.vertexShader=td(t));let o=Nm(t);D(t,()=>t.attachShader(o,this.vertexShader)),D(t,()=>t.attachShader(o,e)),km(t,o);let n=Object.assign(o,{vao:this.createVertexArray()});return this.debug&&Cs(t,n),n}buildVao(e){this.setProgram(e),this.bindVertexArray(e.vao);let t=this.gl;D(t,()=>t.bindBuffer(t.ELEMENT_ARRAY_BUFFER,this.indexBuffer)),cd(t,e,this.vertexBuffer)}deleteProgram(e){this.throwIfDisposed(),e===this.program&&(this.program=null),e!=null&&(D(this.gl,()=>this.gl.deleteProgram(e)),this.deleteVertexArray(e.vao))}setProgram(e){this.throwIfDisposed(),this.program=e,this.program!=null&&this.debug&&Cs(this.gl,this.program),D(this.gl,()=>this.gl.useProgram(e))}getUniformLocation(e,t,o=!0){return this.throwIfDisposed(),o?Om(this.gl,e,t):Lm(this.gl,e,t)}getAttributeLocation(e,t){return this.throwIfDisposed(),D(this.gl,()=>this.gl.getAttribLocation(e,t))}getUniformLocationNoThrow(e,t){return this.throwIfDisposed(),this.gl.getUniformLocation(e,t)}setInputMatrixTexture(e,t,o){this.throwIfDisposed(),this.throwIfNoProgram(),Mm(this.gl,e,t,o)}setOutputMatrixTexture(e,t,o){this.setOutputMatrixTextureDriver(e,o,t)}setOutputPackedMatrixTexture(e,t,o){this.throwIfDisposed();let[n,s]=dt(t,o);this.setOutputMatrixTextureDriver(e,n,s)}setOutputMatrixWriteRegion(e,t,o,n){this.setOutputMatrixWriteRegionDriver(o,e,n,t)}setOutputPackedMatrixWriteRegion(e,t,o,n){throw new Error("setOutputPackedMatrixWriteRegion not implemented.")}debugValidate(){this.program!=null&&Cs(this.gl,this.program),_o(this.gl)}executeProgram(){this.throwIfDisposed(),this.throwIfNoProgram();let e=this.gl;if(this.debug){let t=this.getVertexArray();console.assert(t===this.program.vao,"VAO changed between setProgram and executeProgram!"),this.debugValidate()}D(e,()=>e.drawElements(e.TRIANGLES,6,e.UNSIGNED_SHORT,0))}blockUntilAllProgramsCompleted(){this.throwIfDisposed(),D(this.gl,()=>this.gl.finish())}getQueryTimerExtension(){return this.disjointQueryTimerExtension==null&&(this.disjointQueryTimerExtension=Fo(this.gl,S().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2?"EXT_disjoint_timer_query_webgl2":"EXT_disjoint_timer_query")),this.disjointQueryTimerExtension}getQueryTimerExtensionWebGL2(){return this.getQueryTimerExtension()}getQueryTimerExtensionWebGL1(){return this.getQueryTimerExtension()}beginQuery(){if(S().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.createQuery();return o.beginQuery(n.TIME_ELAPSED_EXT,s),s}let e=this.getQueryTimerExtensionWebGL1(),t=e.createQueryEXT();return e.beginQueryEXT(e.TIME_ELAPSED_EXT,t),t}endQuery(){if(S().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION")===2){let t=this.gl,o=this.getQueryTimerExtensionWebGL2();t.endQuery(o.TIME_ELAPSED_EXT);return}let e=this.getQueryTimerExtensionWebGL1();e.endQueryEXT(e.TIME_ELAPSED_EXT)}async waitForQueryAndGetTime(e){return await b.repeatedTry(()=>this.disposed||this.isQueryAvailable(e,S().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))),this.getQueryTime(e,S().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_VERSION"))}getQueryTime(e,t){if(t===0)return null;if(t===2){let o=this.gl;return o.getQueryParameter(e,o.QUERY_RESULT)/1e6}else{let o=this.getQueryTimerExtensionWebGL1();return o.getQueryObjectEXT(e,o.QUERY_RESULT_EXT)/1e6}}isQueryAvailable(e,t){if(t===0)return!0;if(t===2){let o=this.gl,n=this.getQueryTimerExtensionWebGL2(),s=o.getQueryParameter(e,o.QUERY_RESULT_AVAILABLE);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(n.GPU_DISJOINT_EXT)),s&&!this.disjoint}else{let o=this.getQueryTimerExtensionWebGL1(),n=o.getQueryObjectEXT(e,o.QUERY_RESULT_AVAILABLE_EXT);return this.disjoint==null&&(this.disjoint=this.gl.getParameter(o.GPU_DISJOINT_EXT)),n&&!this.disjoint}}pollFence(e){return new Promise(t=>{this.addItemToPoll(()=>e.isFencePassed(),()=>t())})}pollItems(){let e=rI(this.itemsToPoll.map(t=>t.isDoneFn));for(let t=0;t<=e;++t){let{resolveFn:o}=this.itemsToPoll[t];o()}this.itemsToPoll=this.itemsToPoll.slice(e+1)}addItemToPoll(e,t){if(this.itemsToPoll.push({isDoneFn:e,resolveFn:t}),this.itemsToPoll.length>1)return;let o;"setTimeoutCustom"in S().platform&&(o=S().platform.setTimeoutCustom.bind(S().platform)),b.repeatedTry(()=>(this.pollItems(),this.itemsToPoll.length===0),()=>0,null,o)}bindTextureToFrameBuffer(e){this.throwIfDisposed(),ys(this.gl,e,this.framebuffer),this.debug&&_o(this.gl)}unbindTextureToFrameBuffer(){this.outputTexture!=null?(ys(this.gl,this.outputTexture,this.framebuffer),this.debug&&_o(this.gl)):bl(this.gl,this.framebuffer)}downloadMatrixDriver(e,t){this.bindTextureToFrameBuffer(e);let o=t();return this.unbindTextureToFrameBuffer(),o}setOutputMatrixTextureDriver(e,t,o){this.throwIfDisposed();let n=this.gl;ys(n,e,this.framebuffer),this.debug&&_o(n),this.outputTexture=e,D(n,()=>n.viewport(0,0,t,o)),D(n,()=>n.scissor(0,0,t,o))}setOutputMatrixWriteRegionDriver(e,t,o,n){this.throwIfDisposed(),D(this.gl,()=>this.gl.scissor(e,t,o,n))}throwIfDisposed(){if(this.disposed)throw new Error("Attempted to use disposed GPGPUContext.")}throwIfNoProgram(){if(this.program==null)throw new Error("No GPU program is currently set.")}};function rI(r){let e=0;for(;e<r.length&&r[e]();++e);return e-1}var Ql={};xt(Ql,{addImpl:()=>Rl,bincountImpl:()=>Cd,bincountReduceImpl:()=>yd,bitwiseAndImpl:()=>Nl,castImpl:()=>El,ceilImpl:()=>kl,concatImpl:()=>wd,equalImpl:()=>Al,expImpl:()=>_l,expm1Impl:()=>Dl,floorDivImpl:()=>Ol,floorImpl:()=>Pl,gatherNdImpl:()=>Sd,gatherV2Impl:()=>vd,greaterEqualImpl:()=>Ml,greaterImpl:()=>Ll,lessEqualImpl:()=>Ul,lessImpl:()=>Bl,linSpaceImpl:()=>Id,logImpl:()=>Wl,maxImpl:()=>Td,maximumImpl:()=>Gl,minimumImpl:()=>zl,multiplyImpl:()=>Mo,negImpl:()=>Ed,notEqualImpl:()=>Hl,prodImpl:()=>Nd,raggedGatherImpl:()=>Ad,raggedRangeImpl:()=>_d,raggedTensorToTensorImpl:()=>Od,rangeImpl:()=>Ld,rsqrtImpl:()=>ql,scatterImpl:()=>Md,sigmoidImpl:()=>Bd,simpleAbsImpl:()=>xd,sliceImpl:()=>Ud,sparseFillEmptyRowsImpl:()=>Vd,sparseReshapeImpl:()=>Wd,sparseSegmentReductionImpl:()=>Gd,sqrtImpl:()=>zd,squaredDifferenceImpl:()=>Xl,staticRegexReplaceImpl:()=>jl,stridedSliceImpl:()=>Hd,stringNGramsImpl:()=>Kd,stringSplitImpl:()=>qd,stringToHashBucketFastImpl:()=>Xd,subImpl:()=>Zl,tileImpl:()=>jd,topKImpl:()=>Zd,transposeImpl:()=>Rd,uniqueImpl:()=>Qd});function Ns(r,e){Array.isArray(r)||(r=[r]),r.forEach(t=>{t!=null&&b.assert(t.dtype!=="complex64",()=>`${e} does not support complex64 tensors in the CPU backend.`)})}function xd(r){let e=new Float32Array(r.length);for(let t=0;t<r.length;++t)e[t]=Math.abs(r[t]);return e}function X(r){return(e,t,o,n,s)=>{let i=y.assertAndGetBroadcastShape(e,t),a=i.length,l=b.computeStrides(i),c=b.sizeFromShape(i),u=b.getTypedArrayFromDType(s,c),p=e.length,f=t.length,m=b.computeStrides(e),d=b.computeStrides(t),x=y.getBroadcastDims(e,i),h=y.getBroadcastDims(t,i);if(x.length+h.length===0)for(let g=0;g<u.length;++g)u[g]=r(o[g%o.length],n[g%n.length]);else for(let g=0;g<u.length;++g){let C=b.indexToLoc(g,a,l),w=C.slice(-p);x.forEach(A=>w[A]=0);let v=b.locToIndex(w,p,m),$=C.slice(-f);h.forEach(A=>$[A]=0);let F=b.locToIndex($,f,d);u[g]=r(o[v],n[F])}return[u,i]}}function eo(r){let{inputs:e,backend:t}=r,{real:o,imag:n}=e,s=t.data.get(o.dataId).values,i=t.data.get(n.dataId).values,a=t.makeTensorInfo(o.shape,"complex64"),l=t.data.get(a.dataId);return l.complexTensorInfos={real:t.makeTensorInfo(o.shape,"float32",s),imag:t.makeTensorInfo(n.shape,"float32",i)},a}function ks(r,e,t="float32"){if(t==="complex64"){let n=ks(r,e,"float32"),s=ks(r,e,"float32");return eo({inputs:{real:n,imag:s},backend:r})}let o=b.makeZerosTypedArray(b.sizeFromShape(e),t);return r.makeTensorInfo(e,t,o)}function $l(r){let{inputs:e,backend:t}=r,{x:o}=e;return t.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function bd(r){let{inputs:e,backend:t}=r,{input:o}=e,n=t.data.get(o.dataId).complexTensorInfos.real,s=t.data.get(n.dataId).values;return t.makeTensorInfo(n.shape,n.dtype,s)}function El(r,e,t,o){if(o==="int32"){let n=Int32Array.from(r);return[e,"int32",n]}if(o==="bool"){let n=b.toTypedArray([0],t),[s,i]=X((a,l)=>a!==l?1:0)(e,[],r,n,"bool");return[i,"bool",s]}throw new Error(`Error in Cast: failed to cast ${t} to ${o}`)}function Lo(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return $l({inputs:{x:n},backend:t});let u=ks(t,n.shape,n.dtype),p=Lo({inputs:{x:n},backend:t,attrs:{dtype:"float32"}}),f=eo({inputs:{real:p,imag:u},backend:t});return t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(p),f}if(n.dtype==="complex64"){let u=bd({inputs:{input:n},backend:t}),p=Lo({inputs:{x:u},backend:t,attrs:{dtype:s}});return t.disposeIntermediateTensorInfo(u),p}if(!b.hasEncodingLoss(n.dtype,s)){let u=$l({inputs:{x:n},backend:t});return{dataId:u.dataId,shape:u.shape,dtype:s}}let i=t.data.get(n.dataId).values,[a,l,c]=El(i,n.shape,n.dtype,s);return t.makeTensorInfo(a,l,c)}function j(r,e,t,o){return t==null?({inputs:n,backend:s})=>{let{a:i,b:a}=n,l=s;Ns([i,a],r);let c=l.data.get(i.dataId).values,u=l.data.get(a.dataId).values,p=i.dtype==="string"?y.fromUint8ToStringArray(c):c,f=i.dtype==="string"?y.fromUint8ToStringArray(u):u,m=o||i.dtype,[d,x]=e(i.shape,a.shape,p,f,m);return l.makeTensorInfo(x,m,d)}:({inputs:n,backend:s})=>{let{a:i,b:a}=n,l=s;if(i.dtype==="complex64"||a.dtype==="complex64"){let c=Lo({inputs:{x:i},backend:l,attrs:{dtype:"complex64"}}),u=l.data.get(c.dataId),p=u.complexTensorInfos.real,f=u.complexTensorInfos.imag,m=l.data.get(p.dataId).values,d=l.data.get(f.dataId).values,x=Lo({inputs:{x:a},backend:l,attrs:{dtype:"complex64"}}),h=l.data.get(x.dataId),g=h.complexTensorInfos.real,C=h.complexTensorInfos.imag,w=l.data.get(g.dataId).values,v=l.data.get(C.dataId).values,[$,F,A]=t(i.shape,a.shape,m,d,w,v),k=l.makeTensorInfo(A,"float32",$),L=l.makeTensorInfo(A,"float32",F),B=eo({inputs:{real:k,imag:L},backend:l});return l.disposeIntermediateTensorInfo(c),l.disposeIntermediateTensorInfo(x),l.disposeIntermediateTensorInfo(k),l.disposeIntermediateTensorInfo(L),B}else{let c=l.data.get(i.dataId).values,u=l.data.get(a.dataId).values,p=o||i.dtype,[f,m]=e(i.shape,a.shape,c,u,p);return l.makeTensorInfo(m,p,f)}}}function to(r){return(e,t,o,n,s,i)=>{let a=y.assertAndGetBroadcastShape(e,t),l=b.sizeFromShape(a),c=a.length,u=b.computeStrides(a),p=b.getTypedArrayFromDType("float32",l),f=b.getTypedArrayFromDType("float32",l),m=y.getBroadcastDims(e,a),d=y.getBroadcastDims(t,a),x=y.mergeRealAndImagArrays(o,n),h=y.mergeRealAndImagArrays(s,i),g=e.length,C=b.computeStrides(e),w=t.length,v=b.computeStrides(t);if(m.length+d.length===0)for(let $=0;$<p.length;$++){let F=$%x.length,A=$%h.length,k=r(x[F*2],x[F*2+1],h[A*2],h[A*2+1]);p[$]=k.real,f[$]=k.imag}else for(let $=0;$<p.length;$++){let F=b.indexToLoc($,c,u),A=F.slice(-g);m.forEach(z=>A[z]=0);let k=b.locToIndex(A,g,C),L=F.slice(-w);d.forEach(z=>L[z]=0);let B=b.locToIndex(L,w,v),W=r(x[k*2],x[k*2+1],h[B*2],h[B*2+1]);p[$]=W.real,f[$]=W.imag}return[p,f,a]}}var Rl=X(((r,e)=>r+e)),oI=to(((r,e,t,o)=>({real:r+t,imag:e+o}))),RU=j("Add",Rl,oI);function Cd(r,e,t,o,n){let s=b.sizeFromShape(o),i=b.makeZerosTypedArray(n,t);for(let a=0;a<r.length;a++){let l=r[a];if(l<0)throw new Error("Input x must be non-negative!");l>=n||(s>0?i[l]+=e[a]:i[l]+=1)}return i}function yd(r,e,t,o=!1){let n=r.shape[0],s=r.shape[1],i=K([n,t],e.dtype);for(let a=0;a<n;a++)for(let l=0;l<s;l++){let c=r.get(a,l);if(c<0)throw new Error("Input x must be non-negative!");c>=t||(o?i.set(1,a,c):e.size>0?i.set(i.get(a,c)+e.get(a,l),a,c):i.set(i.get(a,c)+1,a,c))}return i}var Nl=X(((r,e)=>r&e)),PU=j(Qo,Nl);function le(r){return(e,t,o)=>{let n=b.getArrayFromDType(t,e.length);for(let s=0;s<e.length;++s)n[s]=r(e[s],o);return n}}function As(r,e,t){let o=le(e);return Re(r,o,t)}function Re(r,e,t){return({inputs:o,attrs:n,backend:s})=>{let{x:i}=o;Ns(i,r);let a=s,l=a.data.get(i.dataId).values,c;if(i.dtype==="string"){if(!Array.isArray(l))throw new Error("String tensor's value was not an instance of Array");c=y.fromUint8ToStringArray(l)}else c=l;let u=t||i.dtype,p=e(c,u,n);return a.makeTensorInfo(i.shape,u,p)}}var kl=le(r=>Math.ceil(r)),KU=Re(Jo,kl);function wd(r,e,t,o){let n=b.getArrayFromDType(t,b.sizeFromShape(e));if(o&&t!=="string"){let s=0;r.forEach(i=>{let a=b.sizeFromShape(i.shape);n.set(i.vals,s),s+=a})}else{let s=0;r.forEach(i=>{let a=t==="string"?y.fromUint8ToStringArray(i.vals):i.vals,l=0;for(let c=0;c<i.shape[0];++c){let u=c*e[1]+s;for(let p=0;p<i.shape[1];++p)n[u+p]=a[l++]}s+=i.shape[1]})}return n}var Al=X((r,e)=>r===e?1:0),JU=j(cn,Al,null,"bool");var _l=le(r=>Math.exp(r)),nV=Re("Exp",_l,"float32");var Dl=le(r=>Math.expm1(r)),cV=Re(pn,Dl);var Pl=le(r=>Math.floor(r)),dV=Re(dn,Pl);var Ol=X((r,e)=>Math.floor(r/e)),CV=j(vr,Ol,null,"int32");function Sd(r,e,t,o,n,s,i,a,l){let c=K([o,s],t);for(let u=0;u<o;u++){let p=[],f=0;for(let m=0;m<n;m++){let d=r[u*n+m];f+=d*i[m],p.push(d)}if(f<0||f>=l/s)throw new Error(`Invalid indices: ${p} does not index into ${a}`);for(let m=0;m<s;m++)c.values[u*s+m]=e.get(...e.indexToLoc(f*s+m))}return c}function vd(r,e,t){let o=K(t,r.dtype);for(let n=0;n<o.size;++n){let i=o.indexToLoc(n).slice(),a=i[0],l=i[2],c=e.locToIndex([a,l]);i[2]=e.values[c];let u=r.locToIndex(i);0<=u&&u<r.values.length&&(o.values[n]=r.values[u])}return o}var Ll=X((r,e)=>r>e?1:0),RV=j(Ir,Ll,null,"bool");var Ml=X((r,e)=>r>=e?1:0),_V=j(hn,Ml,null,"bool");var Bl=X((r,e)=>r<e?1:0),MV=j(xn,Bl,null,"bool");var Ul=X((r,e)=>r<=e?1:0),GV=j(Tr,Ul,null,"bool");function Id(r,e,t){let o=(e-r)/(t-1),n=b.makeZerosTypedArray(t,"float32");n[0]=r;for(let s=1;s<n.length;s++)n[s]=n[s-1]+o;return n}var Wl=le(r=>Math.log(r)),YV=Re("Log",Wl);function Td(r,e,t,o){let n=b.getTypedArrayFromDType(o,b.sizeFromShape(t));for(let s=0;s<n.length;++s){let i=s*e,a=r[i];for(let l=0;l<e;++l){let c=r[i+l];(Number.isNaN(c)||c>a)&&(a=c)}n[s]=a}return n}var Gl=X(((r,e)=>Math.max(r,e))),o4=j($r,Gl);var zl=X(((r,e)=>Math.min(r,e))),l4=j(bn,zl);var Mo=X(((r,e)=>r*e)),nI=to(((r,e,t,o)=>({real:r*t-e*o,imag:r*o+e*t}))),m4=j(Er,Mo,nI);function Ed(r,e,t){let o=b.createScalarValue(-1,t);return Mo([],e,o,r,t)}var Hl=X(((r,e)=>r!==e?1:0)),w4=j(Cn,Hl,null,"bool");function Rd(r,e,t,o,n){let s=e.length,i=b.sizeFromShape(e),a=b.computeStrides(e),l=b.computeStrides(n),c=b.getTypedArrayFromDType(t,b.sizeFromShape(n));for(let u=0;u<i;++u){let p=b.indexToLoc(u,s,a),f=new Array(p.length);for(let d=0;d<f.length;d++)f[d]=p[o[d]];let m=b.locToIndex(f,s,l);c[m]=r[u]}return c}function Nd(r,e,t,o){let[n,s]=y.computeOutAndReduceShapes(r,o),i=xe(e,"int32"),a=b.makeZerosTypedArray(b.sizeFromShape(n),i),l=b.sizeFromShape(s);for(let c=0;c<a.length;++c){let u=c*l,p=1;for(let f=0;f<l;++f)p*=t[u+f];a[c]=p}return{outVals:a,outShape:n,outDtype:i}}function sI(r,e,t){r.forEach((o,n)=>{if(o<0||o>=t){let s=b.indexToLoc(n,e.length,b.computeStrides(e)).join(",");throw new Error(`indices[${s}] = ${o} is not in [0, ${t})`)}})}function iI(r,e){for(let t=0;t<r.length;++t){let o=r[t],n=t===r.length-1?e:r[t+1].length;if(o.length===0)throw new Error("Ragged splits may not be empty");if(o[0]<0)throw new Error("Ragged splits must be non-negative");if(o[o.length-1]>n)throw new Error("Ragged splits must not point past values");for(let s=1;s<o.length;++s)if(o[s-1]>o[s])throw new Error("Ragged splits must be sorted in ascending order")}}function aI(r,e,t,o){let n=[],s=0,i=e.length-1+t.length,a=new Array(i).fill(null).map(()=>[0]);iI(t,o);let l=1;for(let c=0;c<e.length-1;++c){l*=e[c];let u=e[c+1];for(let p=1;p<l+1;++p)a[c].push(p*u)}for(let c=0;c<r.length;++c){let u=r[c],p=r[c]+1;for(let f=0;f<t.length;++f){let m=t[f],d=f+e.length-1;if(d>=0){let x=a[d],h=x[x.length-1]-m[u];for(let g=u;g<p;++g)a[d].push(m[g+1]+h)}u=m[u],p=m[p]}p!==u&&(n.push([u,p]),s+=p-u)}return{outSplits:a,valueSlices:n,numValues:s}}function lI(r){let e=[];for(let t=0;t<r.length;++t){let o=r[t].length,n=b.getArrayFromDType("int32",o);e.push(n),r[t].forEach((s,i)=>n[i]=s)}return e}function kd(r,e){let t=r.slice(0,e);for(;t.length<e;)t.push(1);for(let o=e;o<r.length;o++)t[e-1]*=r[o];return t}function cI(r,e,t,o,n,s){let i=kd(e,2)[1],a=kd(s,2)[1],l=0;for(let c of t)for(let u=c[0];u<c[1];++u){for(let p=0;p<o;++p)n[l*a+p]=r[u*i+p];++l}}function uI(r,e,t,o,n){let s=e.slice();s[0]=n;let i=b.getArrayFromDType(t,b.sizeFromShape(s)),a=r.length,l=a===0?0:a/e[0];return cI(r,e,o,l,i,s),[i,s]}function Ad(r,e,t,o,n,s,i,a){if(r.length===0)throw new Error("paramsNestedSplits must be non empty");if(e[0].length===0)throw new Error("Split tensors must not be scalars");let l=e[0][0]-1;if(sI(s,i,l),o.length===0)throw new Error("params.rank must be nonzero");let c=o[0],{outSplits:u,valueSlices:p,numValues:f}=aI(s,i,r,c),m=lI(u),d=uI(t,o,n,p,f);return[m,d[0],d[1]]}var Fd=2147483647;function _d(r,e,t,o,n,s,i){if(e.length>1)throw new Error("starts must be a scalar or vector");if(n.length>1)throw new Error("limits must be a scalar or vector");if(i.length>1)throw new Error("deltas must be a scalar or vector");let a=e.length===0,l=n.length===0,c=i.length===0,u=[];a||u.push(e[0]),l||u.push(n[0]),c||u.push(i[0]);for(let h=1;h<u.length;++h)if(u[h]!==u[h-1])throw new Error("starts, limits, and deltas must have the same shape");let p=u.length===0?1:u[0],f=b.getArrayFromDType("int32",p+1);f[0]=0;for(let h=0;h<p;++h){let g=a?r[0]:r[h],C=l?o[0]:o[h],w=c?s[0]:s[h];if(w===0)throw new Error("Requires delta != 0");let v;if(w>0&&C<g||w<0&&C>g)v=0;else if(v=Math.ceil(Math.abs((C-g)/w)),v>Fd)throw new Error(`Requires ((limit - start) / delta) <= ${Fd}`);f[h+1]=f[h]+v}let m=f[p],d=b.getArrayFromDType(t,m),x=0;for(let h=0;h<p;++h){let g=f[h+1]-f[h],C=a?r[0]:r[h],w=c?s[0]:s[h];for(let v=0;v<g;++v)d[x++]=C,C+=w}return[f,d]}var je=y.RowPartitionType,Kl=class r{constructor(e,t,o,n,s,i,a,l,c,u){this.shape=e,this.shapeShape=t,this.values=o,this.valuesShape=n,this.valuesDType=s,this.defaultValue=i,this.defaultValueShape=a,this.rowPartitionValues=l,this.rowPartitionValuesShapes=c,this.rowPartitionTypes=y.getRowPartitionTypesHelper(u),this.raggedRank=y.getRaggedRank(this.rowPartitionTypes)}getRowPartitionTypeByDimension(e){return this.rowPartitionTypes[0]===je.FIRST_DIM_SIZE?this.rowPartitionTypes[e+1]:this.rowPartitionTypes[e]}getRowPartitionTensor(e){return this.rowPartitionTypes[0]===je.FIRST_DIM_SIZE?this.rowPartitionValues[e+1]:this.rowPartitionValues[e]}getMaxWidth(e){let t=this.getRowPartitionTensor(e-1);switch(this.getRowPartitionTypeByDimension(e-1)){case je.VALUE_ROWIDS:return r.getMaxWidthValueRowID(t);case je.ROW_SPLITS:return r.getMaxWidthRowSplit(t);default:throw new Error(`Cannot handle partition type ${je[this.getRowPartitionTypeByDimension(e-1)]}`)}}static getMaxWidthRowSplit(e){let t=e.length;if(t===0||t===1)return 0;let o=0;for(let n=0;n<t-1;++n){let s=e[n+1]-e[n];s>o&&(o=s)}return o}static getMaxWidthValueRowID(e){let t=e.length;if(t===0)return 0;let o=0,n=e[0],s=0;for(let i=1;i<t;++i){let a=e[i];a!==n&&(n=a,s=Math.max(i-o,s),o=i)}return Math.max(t-o,s)}tensorShapeFromTensor(e,t,o=!0){if(t.length===0){if(e[0]===-1)return[];throw new Error("The only valid scalar shape tensor is the fully unknown shape specified as -1.")}return Pd(e,o)}calculateOutputSize(e){let t=this.valuesShape,o=this.defaultValueShape;y.validateDefaultValueShape(o,t);let n=this.tensorShapeFromTensor(this.shape,this.shapeShape),i=y.combineRaggedTensorToTensorShapes(this.raggedRank,n,t);i[0]<0&&(i[0]=e);for(let a=1;a<=this.raggedRank;++a)i[a]<0&&(i[a]=this.getMaxWidth(a));return i}calculateFirstParentOutputIndex(e,t,o){let n=Math.min(e,o),s=[],i=0;for(let a=0;a<n;++a,i+=t)s.push(i);for(let a=n;a<e;++a)s.push(-1);return b.assert(s.length===e,()=>"Final length of result must be equal to firstDimension."),s}calculateOutputIndexRowSplit(e,t,o,n){let s=e.length,i=[];for(let a=0;a<s-1;++a){let l=e[a+1]-e[a],c=Math.min(n,l),u=t[a];u===-1&&(c=0);for(let p=0;p<c;++p)i.push(u),u+=o;for(let p=0;p<l-c;++p)i.push(-1)}if(s>0&&i.length!==e[s-1])throw new Error("Invalid row split size.");return i}calculateOutputIndexValueRowID(e,t,o,n){let s=e.length,i=[];if(s===0)return[];let a=0,l=e[0];if(l>=t.length)throw new Error(`Got currentValueRowId=${l}, which is not less than ${t.length}`);let c=t[l];i.push(c);for(let u=1;u<s;++u){let p=e[u];if(p===l)c>=0&&(++a,a<n?c+=o:c=-1);else{if(a=0,l=p,p>=t.length)throw new Error(`Got nextValueRowId=${p} which is not less than ${t.length}`);c=t[p]}i.push(c)}if(i.length!==e.length)throw new Error("Invalid row ids.");return i}calculateOutputIndex(e,t,o,n){let s=this.getRowPartitionTensor(e),i=this.getRowPartitionTypeByDimension(e);switch(i){case je.VALUE_ROWIDS:return this.calculateOutputIndexValueRowID(s,t,o,n);case je.ROW_SPLITS:if(s.length-1>t.length)throw new Error(`Row partition size is greater than output size: ${s.length-1} > ${t.length}`);return this.calculateOutputIndexRowSplit(s,t,o,n);default:throw new Error(`Unsupported partition type: ${je[i]}`)}}getFirstDimensionSize(){let e=this.rowPartitionValues[0];if(this.rowPartitionTypes.length===0)throw new Error("No row_partition_types given.");let t=this.rowPartitionTypes[0];switch(t){case je.FIRST_DIM_SIZE:return e[0];case je.VALUE_ROWIDS:throw new Error("Cannot handle VALUE_ROWIDS in first dimension.");case je.ROW_SPLITS:return this.rowPartitionValuesShapes[0][0]-1;default:throw new Error(`Cannot handle type ${je[t]}`)}}compute(){if(this.rowPartitionValues[0].length<=0)throw new Error("Invalid first partition input. Tensor requires at least one element.");let t=this.getFirstDimensionSize(),o=this.calculateOutputSize(t),n=new Array(this.raggedRank+1);n[n.length-1]=1;for(let l=n.length-2;l>=0;--l)n[l]=n[l+1]*o[l+1];let s=Pd(o,!1),i=b.getArrayFromDType(this.valuesDType,b.sizeFromShape(s));if(n[0]*o[0]>0){let l=this.calculateFirstParentOutputIndex(t,n[0],o[0]);for(let c=1;c<=this.raggedRank;++c)l=this.calculateOutputIndex(c-1,l,n[c],o[c]);this.setOutput(this.raggedRank,l,i,s)}return[s,i]}setOutput(e,t,o,n){if(o.length===0)return;let s=this.values,i=o,a=n.slice();a=a.slice(e+1);let l=b.sizeFromShape(a),c=t.length,u=this.defaultValue;if(u.length!==l&&u.length!==1){let d=this.defaultValueShape;q(()=>{let x=ve(u,d);u=tr(x,a).dataSync()})}let p=0,f=0,m=0;for(let d=0;d<=c;++d){let x=d<c?t[d]:-1;if(x===m){++m;continue}if(f<m){let h=s.subarray(p*l),g=i.subarray(f*l),C=(m-f)*l;Dd(g,h,C)}if(d>=c){let h=o.length;x=Math.floor(h/l)}if(x>m)if(this.defaultValue.length===1)i.subarray(m*l,x*l).fill(this.defaultValue[0]),m=x;else for(;x>m;){let h=i.slice(m*l);Dd(h,u,l),++m}x<0?(p=d+1,f=m):(p=d,f=m,m=f+1)}}};function Dd(r,e,t){for(let o=0;o<t;o++)r[o]=e[o]}function Pd(r,e){let t=[];for(let o of r){if(o<0){if(!e)throw new Error(`Dimension ${o} must be >= 0`);if(o<-1)throw new Error(`Dimension ${o} must be >= -1`);o=-1}t.push(o)}return t}function Od(r,e,t,o,n,s,i,a,l,c){return new Kl(r,e,t,o,n,s,i,a,l,c).compute()}function Ld(r,e,t,o){let n=r===e,s=r<e&&t<0,i=e<r&&t>1;if(n||s||i)return b.makeZerosTypedArray(0,o);let a=Math.abs(Math.ceil((e-r)/t)),l=b.makeZerosTypedArray(a,o);e<r&&t===1&&(t=-1),l[0]=r;for(let c=1;c<l.length;c++)l[c]=l[c-1]+t;return l}var ql=le(r=>1/Math.sqrt(r)),M4=Re(An,ql);function Md(r,e,t,o,n,s,i,a,l,c){let u=[o/n,n],p=r.values,f=e.values;if(o===0)return K(t,e.dtype);let m=l instanceof lt?l:K(u,e.dtype);typeof l=="string"||typeof l=="number"?m.values.fill(l):typeof l=="boolean"&&m.values.fill(+l);for(let d=0;d<s;d++){let x=[],h=0;for(let g=0;g<i;g++){let C=p[d*i+g];x.push(C),h+=C*a[g]}if(h<0||h>=o/n)throw new Error(`Invalid indices: ${x} does not index into ${t}`);for(let g=0;g<n;g++)c?m.values[h*n+g]+=f[d*n+g]:m.values[h*n+g]=e.rank===0?f[0]:f[d*n+g]}return m}var Bd=le(r=>1/(1+Math.exp(-r))),H4=As(Rr,r=>1/(1+Math.exp(-r)));function Ud(r,e,t,o,n){let s=Ee.isSliceContinous(o,e,t),i=b.sizeFromShape(t),a=b.computeStrides(o);if(s){let p=Ee.computeFlatOffset(e,a);return n==="string"?r.slice(p,p+i):r.subarray(p,p+i)}let l=n==="string"?y.fromUint8ToStringArray(r):r,c=K(o,n,l),u=K(t,n);for(let p=0;p<u.size;++p){let f=u.indexToLoc(p),m=f.map((d,x)=>d+e[x]);u.set(c.get(...m),...f)}return n==="string"?y.fromStringArrayToUint8(u.values):u.values}function Vd(r,e,t,o,n,s,i){let a=e[0],l=s[0],c=new Array(l),u=new Array(a),p=e[1];if(l===0){if(a!==0)throw new Error(y.getSparseFillEmptyRowsIndicesDenseShapeMismatch(a));let h=b.getArrayFromDType(t,0),g=b.getArrayFromDType(n,0);return[h,[0,p],g,c,u]}let f=!0,m=0,d=new Array(l).fill(0);for(let h=0;h<a;++h){let g=r[h*p];if(g<0)throw new Error(y.getSparseFillEmptyRowsNegativeIndexErrorMessage(h,g));if(g>=l)throw new Error(y.getSparseFillEmptyRowsOutOfRangeIndexErrorMessage(h,g,l));++d[g],f=f&&g>=m,m=g}let x=!0;for(let h=0;h<l;++h){let g=d[h]===0;c[h]=g,x=x&&!g,d[h]=Math.max(d[h],1),h>0&&(d[h]+=d[h-1])}if(x&&f){let h=r,g=o;for(let C=0;C<a;++C)u[C]=C;return[h,[a,p],g,c,u]}else{let h=d[l-1],g=b.getArrayFromDType(t,h*p),C=b.getArrayFromDType(n,h),w=new Array(l).fill(0);for(let v=0;v<a;++v){let $=r[v*p],F=w[$],A=($===0?0:d[$-1])+F;w[$]++;for(let k=0;k<p;++k)g[A*p+k]=r[v*p+k];C[A]=o[v],u[v]=A}for(let v=0;v<l;++v)if(w[v]===0){let F=v===0?0:d[v-1];g[F*p+0]=v;for(let A=1;A<p;++A)g[F*p+A]=0;C[F]=i}return[g,[h,p],C,c,u]}}function Wd(r,e,t,o,n){let s=b.sizeFromShape(o),i=e[0],a=n.length,l=[],c=1,u=-1;for(let h=0;h<a;++h){let g=n[h];if(g===-1){if(u!==-1)throw new Error(y.getSparseReshapeMultipleNegativeOneOutputDimErrorMessage(u,h));u=h,l.push(1)}else{if(g<0)throw new Error(y.getSparseReshapeNegativeOutputDimErrorMessage(h,g));c*=g,l.push(g)}}if(u!==-1){if(c<=0)throw new Error(y.getSparseReshapeEmptyTensorZeroOutputDimErrorMessage());let h=Math.trunc(s/c);if(c*h!==s)throw new Error(y.getSparseReshapeInputOutputMultipleErrorMessage(o,l));l[u]=h}if(b.sizeFromShape(l)!==s)throw new Error(y.getSparseReshapeInputOutputMismatchErrorMessage(o,l));let f=o.length,m=[];if(f>0){m[f-1]=1;for(let h=f-2;h>=0;--h)m[h]=m[h+1]*o[h+1]}let d=[];if(a>0){d[a-1]=1;for(let h=a-2;h>=0;--h)d[h]=d[h+1]*l[h+1]}let x=b.getArrayFromDType(t,i*a);for(let h=0;h<i;++h){let g=0;for(let C=0;C<f;++C)g+=r[h*f+C]*m[C];for(let C=0;C<a;++C)x[h*a+C]=Math.trunc(g/d[C]),g%=d[C]}return[x,[i,a],l]}function Gd(r,e,t,o,n,s=!1,i=0){let a=o.length,l=[e[0],r.length/e[0]],c=l[1],p=a>0?n[a-1]+1:0;if(p<0)throw new Error(y.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let f=e.slice();f[0]=p;let m=f.reduce((w,v)=>w*v,1),d=b.getArrayFromDType(t,m);if(a===0)return p>0&&d.fill(i),[d,f];if(p<=0)throw new Error(y.getSparseSegmentReductionNegativeSegmentIdsErrorMessage());let x=0,h=1,g=0,C=n[x];for(;;){let w=0;if(h<a){if(w=n[h],C===w){++h;continue}if(C>=w)throw new Error(y.getSparseSegmentReductionNonIncreasingSegmentIdsErrorMessage())}if(C<0||C>=p)throw new Error(y.getSparseSegmentReductionSegmentIdOutOfRangeErrorMessage(C,p));C>g&&d.fill(i,g*c,C*c);for(let v=x;v<h;++v){let $=o[v];if($<0||$>=l[0])throw new Error(y.getSparseSegmentReductionIndicesOutOfRangeErrorMessage(v,o[v],l[0]));for(let F=0;F<c;F++)d[C*c+F]+=r[$*c+F]}if(s)for(let v=0;v<c;v++)d[C*c+v]/=h-x;if(x=h,++h,g=C+1,C=w,h>a)break}return g<p&&d.fill(i,g*c,p*c),[d,f]}var zd=le(r=>Math.sqrt(r)),nW=As(Nr,r=>Math.sqrt(r));var Xl=X(((r,e)=>{let t=r-e;return t*t})),cW=j(Dn,Xl);var jl=le((r,e)=>{let{pattern:t,replaceGlobal:o,rewrite:n}=e;return r.replace(new RegExp(t,o?"g":""),n)}),dW=Re(Pn,jl);function Hd(r,e,t,o){let n=K(r,e.dtype);for(let s=0;s<n.size;s++){let i=n.indexToLoc(s),a=new Array(i.length);for(let l=0;l<a.length;l++)a[l]=i[l]*t[l]+o[l];n.set(e.get(...a),...i)}return n}var Yl=class{constructor(e,t,o,n,s,i){this.separator=b.encodeString(e),this.nGramWidths=t,this.leftPad=b.encodeString(o),this.rightPad=b.encodeString(n),this.padWidth=s,this.preserveShort=i}getPadWidth(e){return Math.min(this.padWidth<0?e-1:this.padWidth,e-1)}getNumNGrams(e,t){let o=this.getPadWidth(t);return Math.max(0,e+2*o-t+1)}createNGrams(e,t,o,n,s,i){for(let a=0;a<s;++a){let l=this.getPadWidth(i),c=Math.max(0,l-a),u=Math.max(0,l-(s-(a+1))),p=i-(c+u),f=t+(c>0?0:a-l),m=0;m+=c*this.leftPad.length;for(let C=0;C<p;++C)m+=e[f+C].length;m+=u*this.rightPad.length;let d=c+u+p-1;m+=d*this.separator.length,o[n+a]=new Uint8Array(m);let x=o[n+a],h=0,g=C=>C.forEach(w=>x[h++]=w);for(let C=0;C<c;++C)g(this.leftPad),g(this.separator);for(let C=0;C<p-1;++C)g(e[f+C]),g(this.separator);if(p>0){g(e[f+p-1]);for(let C=0;C<u;++C)g(this.separator),g(this.rightPad)}else{for(let C=0;C<u-1;++C)g(this.rightPad),g(this.separator);g(this.rightPad)}}}compute(e,t){let o=e.length,n=t.length;if(n>0){let l=t[0];if(l!==0)throw new Error(`First split value must be 0, got ${l}`);for(let c=1;c<n;++c){let u=t[c]>=l;if(u=u&&t[c]<=o,!u)throw new Error(`Invalid split value ${t[c]}, must be in [${l}, ${o}]`);l=t[c]}if(l!==o)throw new Error(`Last split value must be data size. Expected ${o}, got ${l}`)}let s=n-1,i=b.getArrayFromDType("int32",n);if(o===0||n===0){let l=new Array(o);for(let c=0;c<=s;++c)i[c]=0;return[l,i]}i[0]=0;for(let l=1;l<=s;++l){let c=t[l]-t[l-1],u=0;this.nGramWidths.forEach(p=>{u+=this.getNumNGrams(c,p)}),this.preserveShort&&c>0&&u===0&&(u=1),i[l]=i[l-1]+u}let a=new Array(i[s]);for(let l=0;l<s;++l){let c=t[l],u=i[l];if(this.nGramWidths.forEach(p=>{let f=t[l+1]-t[l],m=this.getNumNGrams(f,p);this.createNGrams(e,c,a,u,m,p),u+=m}),this.preserveShort&&u===i[l]){let p=t[l+1]-t[l];if(p===0)continue;let f=p+2*this.padWidth;this.createNGrams(e,c,a,u,1,f)}}return[a,i]}};function Kd(r,e,t,o,n,s,i,a){return new Yl(t,o,n,s,i,a).compute(r,e)}function pI(r,e,t,o){if(!r.length)return;if(e.length===0){for(let s=0;s<r.length;++s)o.push(r.subarray(s,s+1));return}if(e.length===1){let s=e[0],i=r.indexOf(s);for(;i!==-1;){let a=r.subarray(0,i);(!t||a.length!==0)&&o.push(a),r=r.subarray(i+1),i=r.indexOf(s)}(!t||r.length!==0)&&o.push(r);return}let n=0;for(let s=0;s<r.length+1;s++)if(s===r.length||e.indexOf(r[s])!==-1){let i=r.subarray(n,s);(!t||i.length!==0)&&o.push(i),n=s+1}}function qd(r,e,t){let o=r.length,n=[],s=0,i=0,a=new Array(o);for(let f=0;f<o;++f){let m=n.length;pI(r[f],e,t,n);let d=n.length-m;a[f]=d,s+=d,i=Math.max(i,d)}let l=b.getArrayFromDType("int32",s*2),c=new Array(s),u=[o,i],p=0;for(let f=0;f<o;++f)for(let m=0;m<a[f];++m)l[p*2]=f,l[p*2+1]=m,c[p]=n[p],++p;return[l,c,u]}function Xd(r,e){let t=b.getArrayFromDType("int32",r.length);for(let o=0;o<r.length;++o)t[o]=b.fingerPrint64(r[o]).modulo(e).getLowBitsUnsigned();return t}var Zl=X(((r,e)=>r-e)),fI=to(((r,e,t,o)=>({real:r-t,imag:e-o}))),EW=j("Sub",Zl,fI);function jd(r,e){let t=new Array(r.rank);for(let n=0;n<t.length;n++)t[n]=r.shape[n]*e[n];let o=K(t,r.dtype);for(let n=0;n<o.values.length;++n){let s=o.indexToLoc(n),i=new Array(r.rank);for(let l=0;l<i.length;l++)i[l]=s[l]%r.shape[l];let a=r.locToIndex(i);o.values[n]=r.values[a]}return o}var Bo=(r,e)=>{let t=e.value-r.value;return t===0?r.index-e.index:t};function Yd(r,e,t=0,o=r.length-1){for(;o>t;){if(o-t>600){let a=o-t+1,l=e-t+1,c=Math.log(a),u=.5*Math.exp(2*c/3),p=.5*Math.sqrt(c*u*(a-u)/a)*Math.sign(l-a/2),f=Math.max(t,Math.floor(e-l*u/a+p)),m=Math.min(o,Math.floor(e+(a-l)*u/a+p));Yd(r,e,f,m)}let n=r[e],s=t,i=o;for(b.swap(r,t,e),Bo(r[o],n)>0&&b.swap(r,t,o);s<i;){for(b.swap(r,s,i),s++,i--;Bo(r[s],n)<0;)s=s+1;for(;Bo(r[i],n)>0;)i=i-1}Bo(r[t],n)===0?b.swap(r,t,i):(i=i+1,b.swap(r,i,o)),i<=e&&(t=i+1),e<=i&&(o=i-1)}}function Zd(r,e,t,o,n){let s=e[e.length-1],[i,a]=[r.length/s,s],l=b.getTypedArrayFromDType(t,i*o),c=b.getTypedArrayFromDType("int32",i*o);for(let p=0;p<i;p++){let f=p*a,m=r.subarray(f,f+a),d=new Array(m.length);m.forEach((C,w)=>d[w]={value:C,index:w}),o<d.length&&(Yd(d,o),d=d.slice(0,o)),n&&d.sort(Bo);let x=p*o,h=l.subarray(x,x+o),g=c.subarray(x,x+o);for(let C=0;C<o;C++)h[C]=d[C].value,g[C]=d[C].index}let u=e.slice();return u[u.length-1]=o,[K(u,t,l),K(u,"int32",c)]}function Qd(r,e,t,o){let n=b.parseAxisParam(e,t)[0],s=[1,t[0],1];for(let d=0;d<n;d++)s[0]*=t[d];s[1]=t[n];for(let d=n+1;d<t.length;d++)s[2]*=t[d];let i=new Map,a=new Int32Array(t[n]),l=new lt(s,o,r),c=[],u=s[0]===1&&s[2]===1;for(let d=0;d<t[n];d++){let x;if(u)x=r[d].toString();else{let g=[];for(let C=0;C<s[0];C++)for(let w=0;w<s[2];w++)g.push(l.get(C,d,w));x=g.join(",")}let h=i.get(x);if(h!=null)a[d]=h;else{let g=i.size;i.set(x,g),a[d]=g,c.push(d)}}let p=s.slice();p[1]=i.size;let f=new lt(p,o);c.forEach((d,x)=>{for(let h=0;h<s[0];h++)for(let g=0;g<s[2];g++)f.set(l.get(h,d,g),h,x,g)});let m=t.slice();return m[n]=p[1],{outputValues:f.values,outputShape:m,indices:a}}var{addImpl:Jd,bincountImpl:Fs,bincountReduceImpl:eh,bitwiseAndImpl:th,castImpl:rh,ceilImpl:oh,concatImpl:nh,equalImpl:sh,expImpl:ih,expm1Impl:ah,floorImpl:lh,gatherNdImpl:ch,gatherV2Impl:uh,greaterImpl:ph,greaterEqualImpl:fh,lessImpl:mh,lessEqualImpl:dh,linSpaceImpl:hh,logImpl:gh,maxImpl:xh,maximumImpl:bh,minimumImpl:Ch,multiplyImpl:yh,negImpl:wh,notEqualImpl:Sh,prodImpl:vh,raggedGatherImpl:Ih,raggedRangeImpl:Th,raggedTensorToTensorImpl:$h,rangeImpl:Eh,rsqrtImpl:Rh,scatterImpl:Nh,sigmoidImpl:kh,simpleAbsImpl:_s,sliceImpl:Ah,sparseFillEmptyRowsImpl:Fh,sparseReshapeImpl:_h,sparseSegmentReductionImpl:Ds,sqrtImpl:Dh,staticRegexReplaceImpl:Ph,stridedSliceImpl:Oh,stringNGramsImpl:Lh,stringSplitImpl:Mh,stringToHashBucketFastImpl:Bh,subImpl:Uh,tileImpl:Vh,topKImpl:Wh,transposeImpl:lr,uniqueImpl:Gh}=Ql;function Jl(r,e){return["x","y","z","w","u","v"].slice(0,e).map(t=>`${r}.${t}`)}function te(r,e){return e===1?[r]:Jl(r,e)}function zh(r,e){if(r===1)return"rc";let t="";for(let o=0;o<r;o++)t+=e[o],o<r-1&&(t+=",");return t}var Ps=class{constructor(e){if(this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.enableShapeUniforms=H(this.outputShape.length),this.rank===0)this.userCode=`
        void main() {
          setOutput(vec4(getA(), 0., 0., 0.));
        }
      `;else{let t=te("rc",this.rank),o=U(this.rank),n=this.getOutOfBoundsCondition(t),s=this.getSetup(t),i=this.getOutput(t);this.userCode=`
        void main() {
          ${o} rc = getOutputCoords();

          if(${n}) {
            setOutput(vec4(0));
          } else {
            ${s}

            setOutput(vec4(${i}));
          }
        }
      `}}getSourceCoordsArr(e){let t=[];for(let o=0;o<=1;o++)for(let n=0;n<=1;n++){let s=`${o===0?"r":"rp1"}, ${n===0?"c":"cp1"}`;for(let i=2;i<this.rank;i++)s=`${e[e.length-1-i]},`+s;t.push(s)}return t}getOutOfBoundsCondition(e){if(this.rank===1)return`rc > ${this.enableShapeUniforms?"outShape":this.outputShape[0]}`;let t="";for(let o=this.rank-2;o<this.rank;o++)t+=`${e[o]} >= ${this.enableShapeUniforms?`outShape[${o}]`:this.outputShape[o]}`,o<this.rank-1&&(t+="||");return t}getSetup(e){if(this.rank===1)return"";let t=e.slice(-2),o=this.enableShapeUniforms?`outShape[${this.rank} - 1]`:this.outputShape[this.rank-1],n=this.enableShapeUniforms?`outShape[${this.rank} - 2]`:this.outputShape[this.rank-2];return`
      int r = ${t[0]};
      int c = ${t[1]};
      int rp1 = r + 1;
      int cp1 = c + 1;

      bool cEdge = cp1 >= ${o};
      bool rEdge = rp1 >= ${n};
    `}getOutput(e){let t=this.getSourceCoordsArr(e);return this.rank===1?`getA(rc), (rc + 1 >= ${this.enableShapeUniforms?"outShape":this.outputShape[0]} ? 0. : getA(rc + 1)), 0, 0`:`getA(${t[0]}),
            cEdge ? 0. : getA(${t[1]}),
            rEdge ? 0. : getA(${t[2]}),
            rEdge || cEdge ? 0. : getA(${t[3]})`}};var ro=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec3"}],this.outputShape=e,this.enableShapeUniforms=H(this.outputShape.length);let o="";for(let n=0;n<4;n++){let s="thisRC = rc;";n%2===1&&(s+="thisRC.z += 1;"),n>1&&(s+="thisRC.y += 1;"),o+=`
        ${s}
        ${n>0?"if(thisRC.y < rows && thisRC.z < cols){":""}
          int flatIndex = getFlatIndex(thisRC);

          ivec3 inputRC = inputCoordsFromReshapedOutCoords(flatIndex);
          vec2 inputRCInnerDims = vec2(float(inputRC.y),float(inputRC.z));

          result[${n}] =
            getChannel(getA(inputRC.x, inputRC.y, inputRC.z), inputRCInnerDims);
        ${n>0?"}":""}
      `}this.userCode=`
      ${mI(t,this.enableShapeUniforms)}
      ${this.enableShapeUniforms?qr():Kr(e)}

      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0.);

        ivec3 thisRC;
        int rows = ${this.enableShapeUniforms?"outShape[1]":e[1]};
        int cols = ${this.enableShapeUniforms?"outShape[2]":e[2]};

        ${o}

        setOutput(result);
      }
    `}};function mI(r,e){return`
    ivec3 inputCoordsFromReshapedOutCoords(int index) {
      ${e?Km(["r","c","d"],"inputShape"):nt(["r","c","d"],r)}
      return ivec3(r, c, d);
    }
  `}var Os=class{constructor(e){this.gpgpu=e,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0,this.freeTextures={},this.usedTextures={},this.logEnabled=!1}acquireTexture(e,t,o){let n=Kh(t,o),s=qh(e,n,o);s in this.freeTextures||(this.freeTextures[s]=[]),s in this.usedTextures||(this.usedTextures[s]=[]);let i=Hh(e,n,this.gpgpu.gl,this.gpgpu.textureConfig,o);if(this.freeTextures[s].length>0){this.numFreeTextures--,this.numUsedTextures++,this._numBytesFree-=i,this.log();let l=this.freeTextures[s].pop();return this.usedTextures[s].push(l),l}let a;return n===ue.PACKED_2X2_FLOAT32?a=this.gpgpu.createPackedMatrixTexture(e[0],e[1]):n===ue.PACKED_2X2_FLOAT16?a=this.gpgpu.createFloat16PackedMatrixTexture(e[0],e[1]):n===ue.UNPACKED_FLOAT32?a=this.gpgpu.createFloat32MatrixTexture(e[0],e[1]):n===ue.UNPACKED_FLOAT16?a=this.gpgpu.createFloat16MatrixTexture(e[0],e[1]):n===ue.PACKED_4X1_UNSIGNED_BYTE&&(a=this.gpgpu.createUnsignedBytesMatrixTexture(e[0],e[1])),this.usedTextures[s].push(a),this.numUsedTextures++,this._numBytesAllocated+=i,this.log(),a}releaseTexture(e,t,o,n){if(this.freeTextures==null)return;let s=Kh(o,n),i=qh(t,s,n);i in this.freeTextures||(this.freeTextures[i]=[]);let a=Hh(t,s,this.gpgpu.gl,this.gpgpu.textureConfig,n),l=S().getNumber("WEBGL_DELETE_TEXTURE_THRESHOLD");l!==-1&&this._numBytesAllocated>l?(this.gpgpu.deleteMatrixTexture(e.texture),this._numBytesAllocated-=a):(this.freeTextures[i].push(e),this.numFreeTextures++,this._numBytesFree+=a),this.numUsedTextures--;let c=this.usedTextures[i],u=c&&c.indexOf(e);if(u==null||u<0)throw new Error("Cannot release a texture that was never provided by this texture manager");c[u]=c[c.length-1],c.pop(),this.log()}log(){if(!this.logEnabled)return;let e=this.numFreeTextures+this.numUsedTextures;console.log("Free/Used",`${this.numFreeTextures} / ${this.numUsedTextures}`,`(${e})`);let t=this._numBytesFree/this._numBytesAllocated;console.log(`Bytes allocated: ${this._numBytesAllocated}`),console.log(`Bytes unused: ${this._numBytesFree} (${Math.round(100*t)}%)`)}get numBytesAllocated(){return this._numBytesAllocated}get numBytesFree(){return this._numBytesFree}getNumUsedTextures(){return this.numUsedTextures}getNumFreeTextures(){return this.numFreeTextures}dispose(){if(this.freeTextures!=null){for(let e in this.freeTextures)this.freeTextures[e].forEach(t=>{this.gpgpu.deleteMatrixTexture(t.texture)});for(let e in this.usedTextures)this.usedTextures[e].forEach(t=>{this.gpgpu.deleteMatrixTexture(t.texture)});this.freeTextures=null,this.usedTextures=null,this.numUsedTextures=0,this.numFreeTextures=0,this._numBytesAllocated=0,this._numBytesFree=0}}};function dI(r,e){let t=r;if(e===t.R32F)return 4;if(e===t.R16F)return 2;if(e===t.RGBA32F)return 16;if(e===r.RGBA)return 16;if(e===t.RGBA16F)return 8;if(e===t.RGBA8)return 4;throw new Error(`Unknown internal format ${e}`)}function Hh(r,e,t,o,n){let s=hI(e,o),i;if(n){let[l,c]=dt(r[0],r[1]);i=l*c}else{let[l,c]=nr(r[0],r[1]);i=l*c}let a=dI(t,s);return i*a}function hI(r,e){switch(r){case ue.PACKED_2X2_FLOAT32:return Il(e);case ue.PACKED_2X2_FLOAT16:return Tl(e);case ue.UNPACKED_FLOAT32:return wl(e);case ue.UNPACKED_FLOAT16:return Sl(e);case ue.PACKED_4X1_UNSIGNED_BYTE:return vl(e);default:throw new Error(`Unknown physical texture type ${r}`)}}function gI(r){return S().getBool("WEBGL_RENDER_FLOAT32_ENABLED")?r?ue.PACKED_2X2_FLOAT32:ue.UNPACKED_FLOAT32:r?ue.PACKED_2X2_FLOAT16:ue.UNPACKED_FLOAT16}function Kh(r,e){if(r===de.UPLOAD)return ue.PACKED_2X2_FLOAT32;if(r===de.RENDER||r==null)return gI(e);if(r===de.DOWNLOAD||r===de.PIXELS)return ue.PACKED_4X1_UNSIGNED_BYTE;throw new Error(`Unknown logical texture type ${r}`)}function qh(r,e,t){return`${r[0]}_${r[1]}_${e}_${t}`}var pe=class{constructor(e,t){this.variableNames=["A"],this.outputShape=e,this.enableShapeUniforms=H(this.outputShape.length),this.userCode=`
      float unaryOperation(float x) {
        ${t}
      }

      void main() {
        float x = getAAtOutCoords();
        float y = unaryOperation(x);

        setOutput(y);
      }
    `}},ne="if (isnan(x)) return x;",Xh="return x;",ec="return abs(x);";var jh="return (x >= 0.0) ? x : (exp(x) - 1.0);",Yh=ne+`
  return (x < 0.0) ? 0.0 : x;
`,Zh=ne+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,gt="return x;",Qh="return 1.0 / (1.0 + exp(-1.0 * x));";var eg="return x;",tg=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,rg=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,og=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,ng="return 1.0 / (1.0 + exp(-1.0 * x));",Ne=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.enableShapeUniforms=H(this.outputShape.length),this.userCode=`
      vec4 unaryOperation(vec4 x) {
        ${t}
      }

      void main() {
        vec4 x = getAAtOutCoords();
        vec4 y = unaryOperation(x);

        setOutput(y);
      }
    `}};var Ls=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!1,this.outputShape=e,this.enableShapeUniforms=H(this.outputShape.length);let t=e.length,o=te("rc",t),n=U(t),s=zh(t,o),i=o.slice(-2),a=t<=1?"rc":`vec2(${i.join(",")})`;this.userCode=`
      void main() {
        ${n} rc = getOutputCoords();
        vec4 packedInput = getA(${s});

        setOutput(getChannel(packedInput, ${a}));
      }
    `}};var bI=mt.whereImpl,CI=1e-7,yI=1e-4,Ms={};function wI(r){return r in Ms||(Ms[r]={}),Ms[r]}var SI=S().getNumber("CPU_HANDOFF_SIZE_THRESHOLD"),vI=600;function II(){return S().global.screen==null?1024:S().global.screen.height*S().global.screen.width*window.devicePixelRatio*vI/1024/1024}var Uo=class r extends Vt{nextDataId(){return r.nextDataId++}constructor(e){if(super(),this.pendingRead=new WeakMap,this.pendingDisposal=new WeakSet,this.dataRefCount=new WeakMap,this.numBytesInGPU=0,this.uploadWaitMs=0,this.downloadWaitMs=0,this.lastGlFlushTime=0,this.warnedAboutMemory=!1,this.pendingDeletes=0,this.disposed=!1,!S().getBool("HAS_WEBGL"))throw new Error("WebGL is not supported on this device");let t;if(e!=null){if(e instanceof Jr)t=e;else{let o=Me(S().getNumber("WEBGL_VERSION"),e);t=new Jr(o)}this.binaryCache={},this.gpgpuCreatedLocally=!1}else{let o=Me(S().getNumber("WEBGL_VERSION"));t=new Jr(o),this.binaryCache=wI(S().getNumber("WEBGL_VERSION")),this.gpgpuCreatedLocally=!0}this.gpgpu=t,this.canvas=this.gpgpu.gl.canvas,this.textureManager=new Os(this.gpgpu),this.numMBBeforeWarning=II(),this.texData=new po(this,wt())}numDataIds(){return this.texData.numDataIds()-this.pendingDeletes}writeTexture(e,t,o,n,s,i){let a=this.makeTensorInfo(t,o),l=this.texData.get(a.dataId);l.isPacked=!1,l.texture={texture:e,texShape:[n,s]},l.texShape=[n,s];let c=Do(t),u=new Po(c,!1,i),p=this.runWebGLProgram(u,[a],o,[[n,s]]);return p.shape=t,l.texture=null,this.disposeIntermediateTensorInfo(a),p.dataId}write(e,t,o){if((S().getBool("WEBGL_CHECK_NUMERICAL_PROBLEMS")||S().getBool("DEBUG"))&&this.checkNumericalProblems(e),o==="complex64"&&e!=null)throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");let n={id:this.nextDataId()};return this.texData.set(n,{shape:t,dtype:o,values:e,usage:de.UPLOAD,refCount:1}),n}refCount(e){return this.texData.has(e)?this.texData.get(e).refCount:0}incRef(e){let t=this.texData.get(e);t.refCount++}decRef(e){if(this.texData.has(e)){let t=this.texData.get(e);t.refCount--}}move(e,t,o,n,s){if(S().getBool("DEBUG")&&this.checkNumericalProblems(t),n==="complex64")throw new Error("Cannot write to a complex64 dtype. Please use tf.complex(real, imag).");this.texData.set(e,{shape:o,dtype:n,values:t,usage:de.UPLOAD,refCount:s})}disposeIntermediateTensorInfo(e){this.disposeData(e.dataId)}readSync(e){let t=this.texData.get(e),{values:o,dtype:n,complexTensorInfos:s,slice:i,shape:a,isPacked:l}=t;if(i!=null){let f;l?f=new Ne(a,gt):f=new pe(a,gt);let m=this.runWebGLProgram(f,[{dataId:e,shape:a,dtype:n}],n),d=this.readSync(m.dataId);return this.disposeIntermediateTensorInfo(m),d}if(o!=null)return this.convertAndCacheOnCPU(e);if(n==="string")return o;let c=this.activeTimers!=null,u;c&&(u=b.now());let p;if(n==="complex64"){let f=this.readSync(s.real.dataId),m=this.readSync(s.imag.dataId);p=y.mergeRealAndImagArrays(f,m)}else p=this.getValuesFromTexture(e);return c&&(this.downloadWaitMs+=b.now()-u),this.convertAndCacheOnCPU(e,p)}async read(e){if(this.pendingRead.has(e)){let d=this.pendingRead.get(e);return new Promise(x=>d.push(x))}let t=this.texData.get(e),{values:o,shape:n,slice:s,dtype:i,complexTensorInfos:a,isPacked:l}=t;if(s!=null){let d;l?d=new Ne(n,gt):d=new pe(n,gt);let x=this.runWebGLProgram(d,[{dataId:e,shape:n,dtype:i}],i),h=this.read(x.dataId);return this.disposeIntermediateTensorInfo(x),h}if(o!=null)return this.convertAndCacheOnCPU(e);if(S().getBool("DEBUG")&&!S().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")&&S().getNumber("WEBGL_VERSION")===2)throw new Error("tensor.data() with WEBGL_DOWNLOAD_FLOAT_ENABLED=false and WEBGL_VERSION=2 not yet supported.");let c=null,u;if(i!=="complex64"&&S().get("WEBGL_BUFFER_SUPPORTED")){u=this.decode(e);let d=this.texData.get(u.dataId);c=this.gpgpu.createBufferFromTexture(d.texture.texture,...ko(n))}this.pendingRead.set(e,[]),i!=="complex64"&&await this.gpgpu.createAndWaitForFence();let p;if(i==="complex64"){let d=await Promise.all([this.read(a.real.dataId),this.read(a.imag.dataId)]),x=d[0],h=d[1];p=y.mergeRealAndImagArrays(x,h)}else if(c==null)p=this.getValuesFromTexture(e);else{let d=b.sizeFromShape(n);p=this.gpgpu.downloadFloat32MatrixFromBuffer(c,d)}if(u!=null&&this.disposeIntermediateTensorInfo(u),c!=null){let d=this.gpgpu.gl;D(d,()=>d.deleteBuffer(c))}let f=this.convertAndCacheOnCPU(e,p),m=this.pendingRead.get(e);return this.pendingRead.delete(e),m.forEach(d=>d(f)),this.pendingDisposal.has(e)&&(this.pendingDisposal.delete(e),this.disposeData(e)&&wt().removeDataId(e,this),this.pendingDeletes--),f}readToGPU(e,t={}){let o=this.texData.get(e),{values:n,shape:s,slice:i,dtype:a,isPacked:l,texture:c}=o;if(a==="complex64")throw new Error("Does not support reading texture for complex64 dtype.");if(i!=null){let m;l?m=new Ne(s,gt):m=new pe(s,gt);let d=this.runWebGLProgram(m,[{dataId:e,shape:s,dtype:a}],a),x=this.readToGPU(d,t);return this.disposeIntermediateTensorInfo(d),x}if(c==null)throw n!=null?new Error("Data is not on GPU but on CPU."):new Error("There is no data on GPU or CPU.");let u=this.decode(e,t.customTexShape),p=wt().makeTensorFromTensorInfo(u),f=this.texData.get(u.dataId);return Object.assign({tensorRef:p},f.texture)}bufferSync(e){let t=this.readSync(e.dataId);if(e.dtype==="string")try{let o=t.map(n=>b.decodeString(n));return K(e.shape,e.dtype,o)}catch{throw new Error("Failed to decode encoded string bytes into utf-8")}return K(e.shape,e.dtype,t)}checkNumericalProblems(e){if(e!=null)for(let t=0;t<e.length;t++){let o=e[t];if(!$m(o))throw S().getBool("WEBGL_RENDER_FLOAT32_CAPABLE")?Error(`The value ${o} cannot be represented with your current settings. Consider enabling float32 rendering: 'tf.env().set('WEBGL_RENDER_FLOAT32_ENABLED', true);'`):Error(`The value ${o} cannot be represented on this device.`)}}getValuesFromTexture(e){let{shape:t,dtype:o,isPacked:n}=this.texData.get(e),s=b.sizeFromShape(t);if(S().getBool("WEBGL_DOWNLOAD_FLOAT_ENABLED")){let f=this.decode(e),m=this.texData.get(f.dataId),d=this.gpgpu.downloadMatrixFromPackedTexture(m.texture.texture,...ko(t)).subarray(0,s);return this.disposeIntermediateTensorInfo(f),d}let i=S().getBool("WEBGL_PACK")&&n===!0,a=i?Do(t):t,l=i?new Es(a):new $s(a),c=this.runWebGLProgram(l,[{shape:a,dtype:o,dataId:e}],"float32"),u=this.texData.get(c.dataId),p=this.gpgpu.downloadByteEncodedFloatMatrixFromOutputTexture(u.texture.texture,u.texShape[0],u.texShape[1]).subarray(0,s);return this.disposeIntermediateTensorInfo(c),p}timerAvailable(){return S().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0}time(e){let t=this.activeTimers,o=[],n=!1;this.programTimersStack==null?(this.programTimersStack=o,n=!0):this.activeTimers.push(o),this.activeTimers=o,e();let s=b.flatten(this.activeTimers.map(l=>l.query)).filter(l=>l!=null),i=b.flatten(this.activeTimers.map(l=>l.name)).filter(l=>l!=null);this.activeTimers=t,n&&(this.programTimersStack=null);let a={uploadWaitMs:this.uploadWaitMs,downloadWaitMs:this.downloadWaitMs,kernelMs:null,wallMs:null};return(async()=>{if(S().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0){let l=await Promise.all(s);a.kernelMs=b.sum(l),a.getExtraProfileInfo=()=>l.map((c,u)=>({name:i[u],ms:c})).map(c=>`${c.name}: ${c.ms}`).join(", ")}else a.kernelMs={error:"WebGL query timers are not supported in this environment."};return this.uploadWaitMs=0,this.downloadWaitMs=0,a})()}memory(){return{unreliable:!1,numBytesInGPU:this.numBytesInGPU,numBytesInGPUAllocated:this.textureManager.numBytesAllocated,numBytesInGPUFree:this.textureManager.numBytesFree}}startTimer(){return S().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?this.gpgpu.beginQuery():{startMs:b.now(),endMs:null}}endTimer(e){return S().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0?(this.gpgpu.endQuery(),e):(e.endMs=b.now(),e)}async getQueryTime(e){if(S().getNumber("WEBGL_DISJOINT_QUERY_TIMER_EXTENSION_RELIABLE")>0)return this.gpgpu.waitForQueryAndGetTime(e);let t=e;return t.endMs-t.startMs}disposeData(e,t=!1){if(this.pendingDisposal.has(e))return!1;if(!this.texData.has(e))return!0;if(t?this.texData.get(e).refCount=0:this.texData.get(e).refCount--,!t&&this.texData.get(e).refCount>0)return!1;if(this.pendingRead.has(e))return this.pendingDisposal.add(e),this.pendingDeletes++,!1;this.releaseGPUData(e);let{complexTensorInfos:o}=this.texData.get(e);return o!=null&&(this.disposeData(o.real.dataId,t),this.disposeData(o.imag.dataId,t)),this.texData.delete(e),!0}releaseGPUData(e){let{texture:t,dtype:o,texShape:n,usage:s,isPacked:i,slice:a}=this.texData.get(e),l=a&&a.origDataId||e,c=this.dataRefCount.get(l);c>1?this.dataRefCount.set(l,c-1):(this.dataRefCount.delete(l),t!=null&&(this.numBytesInGPU-=this.computeBytes(n,o),this.textureManager.releaseTexture(t,n,s,i)));let u=this.texData.get(e);u.texture=null,u.texShape=null,u.isPacked=!1,u.slice=null}getTexture(e){return this.uploadToGPU(e),this.texData.get(e).texture.texture}getDataInfo(e){return this.texData.get(e)}shouldExecuteOnCPU(e,t=SI){return S().getBool("WEBGL_CPU_FORWARD")&&e.every(o=>this.texData.get(o.dataId).texture==null&&b.sizeFromShape(o.shape)<t)}getGPGPUContext(){return this.gpgpu}where(e){y.warn("tf.where() in webgl locks the UI thread. Call tf.whereAsync() instead");let t=e.dataSync();return bI(e.shape,t)}packedUnaryOp(e,t,o){let n=new Ne(e.shape,t),s=this.compileAndRun(n,[e],o);return wt().makeTensorFromTensorInfo(s)}abs(e){if(this.shouldExecuteOnCPU([e])&&e.dtype!=="complex64"){let n=_s(this.texData.get(e.dataId).values);return this.makeOutput(e.shape,e.dtype,n)}if(S().getBool("WEBGL_PACK_UNARY_OPERATIONS"))return this.packedUnaryOp(e,ec,e.dtype);let t=new pe(e.shape,ec),o=this.compileAndRun(t,[e]);return wt().makeTensorFromTensorInfo(o)}makeTensorInfo(e,t,o){let n;if(t==="string"&&o!=null&&o.length>0&&b.isString(o[0])){let s=o.map(i=>b.encodeString(i));n=this.write(s,e,t)}else n=this.write(o,e,t);return this.texData.get(n).usage=null,{dataId:n,shape:e,dtype:t}}makeOutput(e,t,o){return wt().makeTensorFromTensorInfo(this.makeTensorInfo(e,t,o),this)}unpackTensor(e){let t=new Ls(e.shape);return this.runWebGLProgram(t,[e],e.dtype)}packTensor(e){let t=new Ps(e.shape);return this.runWebGLProgram(t,[e],e.dtype,null,!0)}packedReshape(e,t){let o=[Ot(e.shape),...Lt(e.shape)],n={dtype:e.dtype,shape:o,dataId:e.dataId},s=[Ot(t),...Lt(t)],i=new ro(s,o),a=!0,l=[o],c=this.runWebGLProgram(i,[n],e.dtype,l,a);return{dataId:c.dataId,shape:t,dtype:c.dtype}}decode(e,t){let o=this.texData.get(e),{isPacked:n,shape:s,dtype:i}=o;if(t!=null){let f=b.sizeFromShape(s),m=t[0]*t[1]*4;b.assert(f<=m,()=>"customTexShape is too small. Row * Column * 4 should be equal or larger than the size of the tensor data.")}let a=Do(s),l;n?l=new Ts(a):l=new Is(a);let c=!0,u=[t??ko(a)],p=this.runWebGLProgram(l,[{shape:a,dtype:i,dataId:e}],i,u,c,t);return{dtype:i,shape:s,dataId:p.dataId}}runWebGLProgram(e,t,o,n,s=!1,i){let a=this.makeTensorInfo(e.outputShape,o),l=this.texData.get(a.dataId);if(e.packedOutput&&(l.isPacked=!0),e.outPackingScheme===Pt.DENSE){let g=i??ko(e.outputShape);l.texShape=g.map(C=>C*2)}if(e.outTexUsage!=null&&(l.usage=e.outTexUsage),b.sizeFromShape(a.shape)===0)return l.values=b.getTypedArrayFromDType(a.dtype,0),a;let c=[],u=t.map(g=>{if(g.dtype==="complex64")throw new Error("GPGPUProgram does not support complex64 input. For complex64 dtypes, please separate the program into real and imaginary parts.");let C=this.texData.get(g.dataId);if(C.texture==null){if(!e.packedInputs&&b.sizeFromShape(g.shape)<=S().getNumber("WEBGL_SIZE_UPLOAD_UNIFORM"))return{shape:g.shape,texData:null,isUniform:!0,uniformValues:C.values};e.packedInputs&&(C.isPacked=!0,C.shape=g.shape)}if(this.uploadToGPU(g.dataId),!!C.isPacked!=!!e.packedInputs)g=C.isPacked?this.unpackTensor(g):this.packTensor(g),c.push(g),C=this.texData.get(g.dataId);else if(C.isPacked&&!sr(C.shape,g.shape)){let w=g,v=g.shape;g.shape=C.shape,g=this.packedReshape(g,v),c.push(g),C=this.texData.get(g.dataId),w.shape=v}return{shape:g.shape,texData:C,isUniform:!1}});this.uploadToGPU(a.dataId);let p={shape:a.shape,texData:l,isUniform:!1},f=ed(e,u,p),m=this.getAndSaveBinary(f,()=>Qm(this.gpgpu,e,u,p)),d=this.activeTimers!=null,x;d&&(x=this.startTimer()),S().get("ENGINE_COMPILE_ONLY")||Jm(this.gpgpu,m,u,p,n),c.forEach(g=>this.disposeIntermediateTensorInfo(g)),d&&(x=this.endTimer(x),this.activeTimers.push({name:e.constructor.name,query:this.getQueryTime(x)}));let h=S().getNumber("WEBGL_FLUSH_THRESHOLD");if(h>0){let g=b.now();g-this.lastGlFlushTime>h&&(this.gpgpu.gl.flush(),this.lastGlFlushTime=g)}if(!S().getBool("WEBGL_LAZILY_UNPACK")&&l.isPacked&&s===!1){let g=this.unpackTensor(a);return this.disposeIntermediateTensorInfo(a),g}return a}compileAndRun(e,t,o,n,s=!1){return o=o||t[0].dtype,this.runWebGLProgram(e,t,o,n,s)}getAndSaveBinary(e,t){return e in this.binaryCache||(this.binaryCache[e]=t()),this.binaryCache[e]}getTextureManager(){return this.textureManager}dispose(){this.disposed||(S().getBool("IS_TEST")||Object.keys(this.binaryCache).forEach(t=>{this.gpgpu.deleteProgram(this.binaryCache[t].webGLProgram),delete this.binaryCache[t]}),this.textureManager.dispose(),this.canvas!=null&&typeof HTMLCanvasElement<"u"&&this.canvas instanceof HTMLCanvasElement?this.canvas.remove():this.canvas=null,this.gpgpuCreatedLocally&&(this.gpgpu.program=null,this.gpgpu.dispose()),this.disposed=!0)}floatPrecision(){return this.floatPrecisionValue==null&&(this.floatPrecisionValue=q(()=>{if(!S().get("WEBGL_RENDER_FLOAT32_ENABLED")){let e=S().getBool("DEBUG");S().set("DEBUG",!1);let t=this.abs(be(1e-8)).dataSync()[0];if(S().set("DEBUG",e),t>0)return 32}return 16})),this.floatPrecisionValue}epsilon(){return this.floatPrecision()===32?CI:yI}uploadToGPU(e){let t=this.texData.get(e),{shape:o,dtype:n,values:s,texture:i,usage:a,isPacked:l}=t;if(i!=null)return;let c=this.activeTimers!=null,u;c&&(u=b.now());let p=t.texShape;if(p==null&&(p=Bm(o,l),t.texShape=p),s!=null){let f=Do(o),m,d=p[1],x=p[0],h=s instanceof Uint8Array||s instanceof Uint8ClampedArray;(l||!h)&&([d,x]=dt(p[0],p[1])),l?m=new Rs(f,h):m=new Po(f,h);let g=h?[x,d]:p,C=this.makeTensorInfo(g,n),w=this.texData.get(C.dataId);h?w.usage=de.PIXELS:w.usage=de.UPLOAD,w.texShape=g,this.gpgpu.uploadDenseMatrixToTexture(this.getTexture(C.dataId),d,x,s);let v=[[x,d]],F=this.runWebGLProgram(m,[C],n,v,!0),A=this.texData.get(F.dataId);t.texShape=A.texShape,t.isPacked=A.isPacked,t.usage=A.usage,S().get("ENGINE_COMPILE_ONLY")?this.disposeData(F.dataId):(t.texture=A.texture,t.values=null,this.texData.delete(F.dataId)),this.disposeIntermediateTensorInfo(C),c&&(this.uploadWaitMs+=b.now()-u)}else{let f=this.acquireTexture(p,a,n,l);t.texture=f}}convertAndCacheOnCPU(e,t){let o=this.texData.get(e),{dtype:n}=o;return t!=null&&(o.values=TI(t,n)),o.values}acquireTexture(e,t,o,n){if(this.numBytesInGPU+=this.computeBytes(e,o),!this.warnedAboutMemory&&this.numBytesInGPU>this.numMBBeforeWarning*1024*1024){let s=(this.numBytesInGPU/1024/1024).toFixed(2);this.warnedAboutMemory=!0,console.warn(`High memory usage in GPU: ${s} MB, most likely due to a memory leak`)}return this.textureManager.acquireTexture(e,t,n)}computeBytes(e,t){return e[0]*e[1]*b.bytesPerElement(t)}checkCompileCompletion(){for(let[,e]of Object.entries(this.binaryCache))this.checkCompletion_(e)}async checkCompileCompletionAsync(){let e=[];if(this.gpgpu.parallelCompilationExtension){for(let[,t]of Object.entries(this.binaryCache))e.push(this.checkCompletionAsync_(t));return Promise.all(e)}else{for(let[,t]of Object.entries(this.binaryCache)){let o=new Promise(n=>{try{this.checkCompletion_(t),n(!0)}catch(s){throw s}});e.push(o)}return Promise.all(e)}}async checkCompletionAsync_(e){return this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.parallelCompilationExtension.COMPLETION_STATUS_KHR)?this.checkCompletion_(e):(await cl(),this.checkCompletionAsync_(e))}checkCompletion_(e){if(this.gpgpu.gl.getProgramParameter(e.webGLProgram,this.gpgpu.gl.LINK_STATUS)===!1)throw console.log(this.gpgpu.gl.getProgramInfoLog(e.webGLProgram)),this.gpgpu.gl.getShaderParameter(e.fragmentShader,this.gpgpu.gl.COMPILE_STATUS)===!1?(gl(e.source,this.gpgpu.gl.getShaderInfoLog(e.fragmentShader)),new Error("Failed to compile fragment shader.")):new Error("Failed to link vertex and fragment shaders.");return!0}getUniformLocations(){for(let e of Object.values(this.binaryCache)){this.gpgpu.buildVao(e.webGLProgram);let{variablesLocations:t,customUniformLocations:o,infLoc:n,nanLoc:s,outShapeLocation:i,outShapeStridesLocation:a,outTexShapeLocation:l}=yl(this.gpgpu,e.program,e.webGLProgram);e.variablesLocations=t,e.customUniformLocations=o,e.infLoc=n,e.nanLoc=s,e.outShapeLocation=i,e.outShapeStridesLocation=a,e.outTexShapeLocation=l}}createTensorFromGPUData(e,t,o){e.channels=e.channels||"RGBA";let{texture:n,height:s,width:i,channels:a}=e,l=wt().backend;if(!l.gpgpu.gl.isTexture(n))throw new Error("The texture is invalid. Also, please make sure the texture and the TFJS WebGL backend are using the same canvas. If you want to use your own custom canvas, you have to create and use the custom TFJS WebGL backend created from the canvas through 'new tf.MathBackendWebGL(customCanvas)'.");let c=l.writeTexture(n,t,o,s,i,a);return wt().makeTensorFromDataId(c,t,o,l)}};Uo.nextDataId=0;function TI(r,e){if(e==="float32"||e==="complex64")return r;if(e==="int32"||e==="bool"){let t=e==="int32"?new Int32Array(r.length):new Uint8Array(r.length);for(let o=0;o<t.length;++o)t[o]=Math.round(r[o]);return t}else throw new Error(`Unknown dtype ${e}`)}_t.isBrowser()&&Kp("webgl",()=>new Uo,2);var oo=`
  if (isnan(a)) return a;
  if (isnan(b)) return b;
`;var ke=class{constructor(e,t,o){this.variableNames=["A","B"],this.outputShape=y.assertAndGetBroadcastShape(t,o),this.enableShapeUniforms=H(this.outputShape.length),this.userCode=`
      float binaryOperation(float a, float b) {
        ${e}
      }

      void main() {
        float a = getAAtOutCoords();
        float b = getBAtOutCoords();
        setOutput(binaryOperation(a, b));
      }
    `}};var Ue=`
  result.r = isNaN.r ? NAN : result.r;
  result.g = isNaN.g ? NAN : result.g;
  result.b = isNaN.b ? NAN : result.b;
  result.a = isNaN.a ? NAN : result.a;
`;var Be=class{constructor(e,t,o,n=!1){this.variableNames=["A","B"],this.supportsBroadcasting=!0,this.packedInputs=!0,this.packedOutput=!0,this.outputShape=y.assertAndGetBroadcastShape(t,o);let s=this.outputShape.length;this.enableShapeUniforms=H(s);let i="";if(n)if(s===0||b.sizeFromShape(this.outputShape)===1)i=`
          result.y = 0.;
          result.z = 0.;
          result.w = 0.;
        `;else if(i=`
          ${U(s)} coords = getOutputCoords();
        `,s===1)this.enableShapeUniforms?i+=`
            result.y = (coords + 1) >= outShape ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `:i+=`
            result.y = (coords + 1) >= ${this.outputShape[0]} ? 0. : result.y;
            result.z = 0.;
            result.w = 0.;
          `;else{let l=te("coords",s);this.enableShapeUniforms?i+=`
            bool nextRowOutOfBounds =
              (${l[s-2]} + 1) >= outShape[${s} - 2];
            bool nextColOutOfBounds =
              (${l[s-1]} + 1) >= outShape[${s} - 1];
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `:i+=`
            bool nextRowOutOfBounds =
              (${l[s-2]} + 1) >= ${this.outputShape[s-2]};
            bool nextColOutOfBounds =
              (${l[s-1]} + 1) >= ${this.outputShape[s-1]};
            result.y = nextColOutOfBounds ? 0. : result.y;
            result.z = nextRowOutOfBounds ? 0. : result.z;
            result.w = nextColOutOfBounds || nextRowOutOfBounds ? 0. : result.w;
          `}this.userCode=`
      vec4 binaryOperation(vec4 a, vec4 b) {
        ${e}
      }

      void main() {
        vec4 a = getAAtOutCoords();
        vec4 b = getBAtOutCoords();

        vec4 result = binaryOperation(a, b);
        ${i}

        setOutput(result);
      }
    `}};function re(r){let{inputs:e,backend:t}=r,{x:o}=e;return t.incRef(o.dataId),{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}var sg={kernelName:qt,backendName:"webgl",kernelFunc:re};function Ae(r){let{inputs:e,backend:t}=r,{real:o,imag:n}=e,s=t.makeTensorInfo(o.shape,"complex64"),i=t.texData.get(s.dataId),a=re({inputs:{x:o},backend:t}),l=re({inputs:{x:n},backend:t});return i.complexTensorInfos={real:a,imag:l},s}var ig={kernelName:go,backendName:"webgl",kernelFunc:Ae};var tc="return (a < 0.) ? b * a : a;",rc=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function $I(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{alpha:s}=o,i=t.makeTensorInfo([],"float32",b.createScalarValue(s,"float32")),a=S().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Be(rc,n.shape,i.shape):new ke(tc,n.shape,i.shape),l=t.runWebGLProgram(a,[n,i],"float32");return t.disposeIntermediateTensorInfo(i),l}var ag={kernelName:gn,backendName:"webgl",kernelFunc:$I};var oc="return (a < 0.) ? b * a : a;",nc=`
  vec4 aLessThanZero = vec4(lessThan(a, vec4(0.)));
  return (aLessThanZero * (b * a)) + ((vec4(1.0) - aLessThanZero) * a);
`;function EI(r){let{inputs:e,backend:t}=r,{x:o,alpha:n}=e,s=S().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Be(nc,o.shape,n.shape):new ke(oc,o.shape,n.shape);return t.runWebGLProgram(s,[o,n],"float32")}var lg={kernelName:vn,backendName:"webgl",kernelFunc:EI};var Ye="if (isnan(x)) return x;";function P({opSnippet:r,packedOpSnippet:e,cpuKernelImpl:t,dtype:o}){return({inputs:n,backend:s})=>{let{x:i}=n,a=s,l=o||i.dtype;if(a.shouldExecuteOnCPU([i])&&t!=null){let p=a.texData.get(i.dataId),f=t(p.values,l);return a.makeTensorInfo(i.shape,l,f)}let c=S().getBool("WEBGL_PACK_UNARY_OPERATIONS")&&e!=null,u;return c?u=new Ne(i.shape,e):u=new pe(i.shape,r),a.runWebGLProgram(u,[i],l)}}function G({opSnippet:r,packedOpSnippet:e,checkOutOfBounds:t=!1,supportsComplex:o=!1,cpuKernelImpl:n,dtype:s}){return({inputs:i,backend:a})=>{let{a:l,b:c}=i,u=a;if(o&&l.dtype==="complex64"){let d=u.texData.get(l.dataId),x=u.texData.get(c.dataId),[h,g]=[[d.complexTensorInfos.real,x.complexTensorInfos.real],[d.complexTensorInfos.imag,x.complexTensorInfos.imag]].map(w=>{let[v,$]=w,F={dataId:v.dataId,dtype:v.dtype,shape:l.shape},A={dataId:$.dataId,dtype:$.dtype,shape:c.shape},k=new ke(r,l.shape,c.shape);return u.runWebGLProgram(k,[F,A],xe(v.dtype,$.dtype))}),C=Ae({inputs:{real:h,imag:g},backend:u});return u.disposeIntermediateTensorInfo(h),u.disposeIntermediateTensorInfo(g),C}let p=s||xe(l.dtype,c.dtype);if((l.dtype==="string"||c.dtype==="string"||u.shouldExecuteOnCPU([l,c]))&&n!=null){let d=u.texData.get(l.dataId).values,x=u.texData.get(c.dataId).values,h=l.dtype==="string"?y.fromUint8ToStringArray(d):d,g=l.dtype==="string"?y.fromUint8ToStringArray(x):x,[C,w]=n(l.shape,c.shape,h,g,p),v=u.makeTensorInfo(w,p),$=u.texData.get(v.dataId);return $.values=C,v}let f=S().getBool("WEBGL_PACK_BINARY_OPERATIONS")&&e!=null,m;return f?m=new Be(e,l.shape,c.shape,t):m=new ke(r,l.shape,c.shape),u.runWebGLProgram(m,[l,c],p)}}function $t(r,e=!1){if(r==="linear")return e?eg:Xh;if(r==="relu")return e?rg:Yh;if(r==="elu")return e?tg:jh;if(r==="relu6")return e?og:Zh;if(r==="prelu")return e?nc:oc;if(r==="leakyrelu")return e?rc:tc;if(r==="sigmoid")return e?ng:Qh;throw new Error(`Activation ${r} has not been implemented for the WebGL backend.`)}var no=class{constructor(e,t,o,n=!1,s=!1,i=!1,a=null,l=!1,c=!1){this.variableNames=["matrixA","matrixB"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=o,this.enableShapeUniforms=H(this.outputShape.length);let u=n?e[1]:e[2],p=Math.ceil(u/2),f=n?"i * 2, rc.y":"rc.y, i * 2",m=s?"rc.z, i * 2":"i * 2, rc.z",d=n?["a.xxyy","a.zzww"]:["a.xxzz","a.yyww"],x=s?["b.xzxz","b.ywyw"]:["b.xyxy","b.zwzw"],h="",g="";a&&(l?h=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${a}
        }`:c?h=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${a}
        }`:h=`vec4 activation(vec4 x) {
          ${a}
        }`,g="result = activation(result);");let C=i?"result += getBiasAtOutCoords();":"";i&&this.variableNames.push("bias"),l&&this.variableNames.push("preluActivationWeights"),c&&this.variableNames.push("leakyreluAlpha");let w="rc.x",v="rc.x";e[0]<t[0]?w=`imod(rc.x, ${e[0]})`:t[0]<e[0]&&(v=`imod(rc.x, ${t[0]})`),this.userCode=`
      ${h}
      // Don't use uniform for sharedDimensionPacked for performance.
      const float sharedDimension = ${p}.0;

      vec4 dot2x2ARowBCol(ivec3 rc) {
        vec4 result = vec4(0);
        int batchA = ${w};
        int batchB = ${v};
        for (int i = 0; i < ${p}; i++) {
          vec4 a = getMatrixA(batchA, ${f});
          vec4 b = getMatrixB(batchB, ${m});

          // These swizzled products need to be separately added.
          // See: https://github.com/tensorflow/tfjs/issues/1735
          result += (${d[0]} * ${x[0]});
          result += (${d[1]} * ${x[1]});
        }
        return result;
      }

      void main() {
        ivec3 rc = getOutputCoords();
        vec4 result = dot2x2ARowBCol(rc);

        ${C}

        ${g}

        setOutput(result);
      }
    `}};var sc={REAL:"return areal * breal - aimag * bimag;",IMAG:"return areal * bimag + aimag * breal;"},Vo=class{constructor(e,t,o){this.variableNames=["AReal","AImag","BReal","BImag"],this.outputShape=y.assertAndGetBroadcastShape(t,o),this.userCode=`
      float binaryOpComplex(
          float areal, float aimag, float breal, float bimag) {
        ${e}
      }

      void main() {
        float areal = getARealAtOutCoords();
        float aimag = getAImagAtOutCoords();
        float breal = getBRealAtOutCoords();
        float bimag = getBImagAtOutCoords();
        setOutput(binaryOpComplex(areal, aimag, breal, bimag));
      }
    `}};var cg="return a * b;";function Wo(r){let{inputs:e,backend:t}=r,{a:o,b:n}=e,s=y.upcastType(o.dtype,n.dtype);if(o.dtype==="complex64"){let a=t.texData.get(o.dataId),l=t.texData.get(n.dataId),c=new Vo(sc.REAL,o.shape,n.shape),u=new Vo(sc.IMAG,o.shape,n.shape),p=[{dataId:a.complexTensorInfos.real.dataId,dtype:a.complexTensorInfos.real.dtype,shape:o.shape},{dataId:a.complexTensorInfos.imag.dataId,dtype:a.complexTensorInfos.imag.dtype,shape:o.shape},{dataId:l.complexTensorInfos.real.dataId,dtype:l.complexTensorInfos.real.dtype,shape:n.shape},{dataId:l.complexTensorInfos.imag.dataId,dtype:l.complexTensorInfos.imag.dtype,shape:n.shape}],f=t.runWebGLProgram(c,p,"float32"),m=t.runWebGLProgram(u,p,"float32"),d=Ae({inputs:{real:f,imag:m},backend:t});return t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(m),d}if(t.shouldExecuteOnCPU([o,n])){let a=t.texData.get(o.dataId),l=t.texData.get(n.dataId),[c,u]=yh(o.shape,n.shape,a.values,l.values,s),p=t.makeTensorInfo(u,s),f=t.texData.get(p.dataId);return f.values=c,p}let i;return S().getBool("WEBGL_PACK_BINARY_OPERATIONS")?i=new Be(cg,o.shape,n.shape):i=new ke(cg,o.shape,n.shape),t.runWebGLProgram(i,[o,n],s)}var ug={kernelName:Er,backendName:"webgl",kernelFunc:Wo};function pg(r,e,t){let o=[Ot(r.shape),...Lt(r.shape)],n={dtype:r.dtype,shape:o,dataId:r.dataId},s=[Ot(e),...Lt(e)],i=new ro(s,o),a=!0,l=[o],c=t.runWebGLProgram(i,[n],r.dtype,l,a);return{dataId:c.dataId,shape:e,dtype:c.dtype}}function R(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{shape:s}=o,i=t,a=b.sizeFromShape(n.shape),l=b.inferFromImplicitShape(s,a),c=b.sizeFromShape(l);b.assert(a===c,()=>`The new shape (${l}) has ${c} elements and the old shape (${n.shape}) has ${a} elements. The new shape and old shape must have the same number of elements.`);let u=i.texData.get(n.dataId);return u.isPacked&&!sr(n.shape,l)&&!(u.texture!==null&&sr(u.shape,l))?pg(n,l,i):(i.incRef(n.dataId),{dataId:n.dataId,shape:l,dtype:n.dtype})}var fg={kernelName:$n,backendName:"webgl",kernelFunc:R};var Go=class{constructor(e,t){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:i}=e;this.outputShape=[n,i];let a=Math.floor(o/4)*4,l=o%4,c="sumValue += dot(values, ones);";if(t!=null){let p=1/t;c=`sumValue += dot(values * ${b.isInt(p)?p.toPrecision(2):p}, ones);`}let u="";s%o>0&&(u=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return 0.0;
        }
      `),this.userCode=`
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${u}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        float sumValue = 0.0;

        for (int i = 0; i < ${a}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${c}
        }

        int inIdx = inOffset + ${a};
        if (${l===1}) {
          vec4 values = vec4(getValue(batch, inIdx), 0.0, 0.0, 0.0);

          ${c}
        } else if (${l===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1), 0.0, 0.0);

          ${c}
        } else if (${l===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2), 0.0);

          ${c}
        }
        setOutput(sumValue);
      }
    `}};var Bs=class{constructor(e,t){this.variableNames=["x"];let{windowSize:o,batchSize:n,inSize:s,outSize:i}=e;this.outputShape=[n,i];let a="0.0",l="";t==="prod"?a="1.0":t==="min"?(a="1.0 / 1e-20",l="min"):t==="max"&&(a="-1.0 / 1e-20",l="max");let c=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="sum"?c="sumValue":t==="prod"?c="prodValue":t==="all"?c="allValue":t==="any"&&(c="anyValue");let u=Math.floor(o/4)*4,p=o%4,f=`
      if (${t==="sum"}) {
        sumValue += dot(values, ones);
      } else if (${t==="prod"}) {
        vec2 tmp = vec2(values[0], values[1]) * vec2(values[2], values[3]);
        prodValue *= tmp[0] * tmp[1];
      } else {
        minMaxValue = ${l}(values, minMaxValue);
        if (${t==="min"} || ${t==="max"}) {
          minMaxValue = ${l}(values, minMaxValue);
          bvec4 isNaN = isnan(values);
          if (isNaN.r || isNaN.g || isNaN.b || isNaN.a) {
            minMaxValue = vec4(NAN);
          }
        }
      }
    `,m="vec4";t==="all"?(a="1.0",f=`
        bool reducedAllValue = all(values);
        float floatedReducedAllValue = float(reducedAllValue);
        allValue = float(allValue >= 1.0 && floatedReducedAllValue >= 1.0);
      `,m="bvec4"):t==="any"&&(a="0.0",f=`
        bool reducedAnyValue = any(values);
        float floatedReducedAnyValue = float(reducedAnyValue);
        anyValue = float(anyValue >= 1.0 || floatedReducedAnyValue >= 1.0);
      `,m="bvec4");let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `),this.userCode=`
      const float initializationValue = ${a};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float getValue(int batch, int inIdx) {
        ${d}
        return getX(batch, inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${o};

        vec4 minMaxValue = vec4(${a});
        float prodValue = 1.0;
        float sumValue = 0.0;
        float allValue = 1.0;
        float anyValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          ${m} values = ${m}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          ${f}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          ${m} values = ${m}(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          ${f}
        } else if (${p===2}) {
          ${m} values = ${m}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          ${f}
        } else if (${p===3}) {
          ${m} values = ${m}(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          ${f}
        }
        setOutput(${c});
      }
    `}};function NI(r){let e=[];for(;e.length===0||e[e.length-1].outSize!==1;){let t=e.length?e[e.length-1].outSize:r[1],o=y.computeOptimalWindowSize(t);e.push({inSize:t,windowSize:o,outSize:Math.ceil(t/o)})}return e}function Ve(r,e,t,o){let n=NI(r.shape),s=r;for(let i=0;i<n.length;i++){let{inSize:a,windowSize:l,outSize:c}=n[i],u,p;t==="mean"?u=i===0?new Go({windowSize:l,inSize:a,batchSize:r.shape[0],outSize:c},a):new Go({windowSize:l,inSize:a,batchSize:r.shape[0],outSize:c}):u=new Bs({windowSize:l,inSize:a,batchSize:r.shape[0],outSize:c},t),p=s,s=o.runWebGLProgram(u,[s],e),p.dataId!==r.dataId&&o.disposeIntermediateTensorInfo(p)}return s}var Us=class{constructor(e,t){this.variableNames=["A"];let o=new Array(e.length);for(let i=0;i<o.length;i++)o[i]=e[t[i]];this.outputShape=o,this.rank=o.length;let n=U(this.rank),s=kI(t);this.userCode=`
    void main() {
      ${n} resRC = getOutputCoords();
      setOutput(getA(${s}));
    }
    `}};function kI(r){let e=r.length;if(e>6)throw Error(`Transpose for rank ${e} is not yet supported`);let t=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u","resRC.v"],o=new Array(e);for(let n=0;n<r.length;n++)o[r[n]]=t[n];return o.join()}var Vs=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0;let o=new Array(e.length);for(let u=0;u<o.length;u++)o[u]=e[t[u]];if(this.outputShape=o,this.rank=o.length,this.rank>6)throw Error(`Packed transpose for rank ${this.rank} is not yet supported.`);let n=U(this.rank),s=Jl("rc",this.rank),i=new Array(this.rank);for(let u=0;u<t.length;u++)i[t[u]]=s[u];let a=`vec2(${i.slice(-2).join()})`,l=`++${s[this.rank-1]} < ${o[this.rank-1]}`,c=`getChannel(getA(${i.join()}), ${a})`;this.userCode=`
    void main() {
      ${n} rc = getOutputCoords();
      vec4 result = vec4(0.);
      result[0] = ${c};
      if(${l}) {
        result[1] = ${c};
      }
      --${s[this.rank-1]};
      if(++${s[this.rank-2]} < ${o[this.rank-2]}) {
        result[2] = ${c};
        if(${l}) {
          result[3] = ${c};
        }
      }
      setOutput(result);
    }
    `}};function Mt(r,e,t){let o=S().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Vs(r.shape,e):new Us(r.shape,e);return t.runWebGLProgram(o,[r],r.dtype)}function mg(r,e,t,o){let n=e,s=r.shape.length,i=b.parseAxisParam(n,r.shape),a=i,l=y.getAxesPermutation(a,s),c=l!=null,u=r;c&&(u=Mt(r,l,o),a=y.getInnerMostAxes(a.length,s)),y.assertAxesAreInnerMostDims("sum",a,s);let[p,f]=y.computeOutAndReduceShapes(u.shape,a),m=p;t&&(m=y.expandShapeToKeepDim(p,i));let d=b.sizeFromShape(f),h=b.sizeFromShape(r.shape)/d,g=R({inputs:{x:u},attrs:{shape:[h,d]},backend:o}),C=Jt(r.dtype),w=Ve(g,C,"sum",o),v=R({inputs:{x:w},attrs:{shape:m},backend:o});return o.disposeIntermediateTensorInfo(g),o.disposeIntermediateTensorInfo(w),c&&o.disposeIntermediateTensorInfo(u),v}function cr(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{axis:s,keepDims:i}=o;return mg(n,s,i,t)}var dg={kernelName:"Sum",backendName:"webgl",kernelFunc:cr};function Y(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{perm:s}=o,i=t,a=n.shape.length,l=new Array(a);for(let u=0;u<l.length;u++)l[u]=n.shape[s[u]];let c;if(i.shouldExecuteOnCPU([n])){let p=i.texData.get(n.dataId).values,f=lr(p,n.shape,n.dtype,s,l);c=i.makeTensorInfo(l,n.dtype);let m=i.texData.get(c.dataId);m.values=f}else c=Mt(n,s,i);return c}var hg={kernelName:ap,backendName:"webgl",kernelFunc:Y};var ic=1e3;function ur({a:r,b:e,transposeA:t,transposeB:o,backend:n,bias:s=null,preluActivationWeights:i=null,leakyreluAlpha:a=0,activation:l=null}){let c=r.shape.length,u=e.shape.length,p=t?r.shape[c-2]:r.shape[c-1],f=o?e.shape[u-1]:e.shape[u-2],m=t?r.shape[c-1]:r.shape[c-2],d=o?e.shape[u-2]:e.shape[u-1],x=r.shape.slice(0,-2),h=e.shape.slice(0,-2),g=b.sizeFromShape(x),C=b.sizeFromShape(h),v=Eo.assertAndGetBroadcastShape(r.shape.slice(0,-2),e.shape.slice(0,-2)).concat([m,d]);b.assert(p===f,()=>`Error in matMul: inner shapes (${p}) and (${f}) of Tensors with shapes ${r.shape} and ${e.shape} and transposeA=${t} and transposeB=${o} must match.`);let $=t?[g,p,m]:[g,m,p],F=o?[C,d,f]:[C,f,d],A=R({inputs:{x:r},backend:n,attrs:{shape:$}}),k=R({inputs:{x:e},backend:n,attrs:{shape:F}}),L=[A,k],B=Math.max(g,C),W=t?A.shape[1]:A.shape[2],z=s!=null,Fe=i!=null,fe=l==="leakyrelu",he=l!=null?$t(l,!0):null,Ge=z||Fe||fe||he!=null,Ze;if((m===1||d===1)&&W>ic&&Ge===!1){let Nt=A,dr=k;t&&(Nt=Y({inputs:{x:A},backend:n,attrs:{perm:[0,2,1]}}),L.push(Nt)),o&&(dr=Y({inputs:{x:k},backend:n,attrs:{perm:[0,2,1]}}),L.push(dr));let hr=d!==1,qo=d===1,ia=Nt;hr&&(ia=R({inputs:{x:Nt},backend:n,attrs:{shape:[B,W,1]}}),L.push(ia));let PC=d===1?2:1,aa=dr;qo&&(aa=R({inputs:{x:dr},backend:n,attrs:{shape:[B,1,W]}}),L.push(aa));let wc=Wo({inputs:{a:ia,b:aa},backend:n});Ze=cr({inputs:{x:wc},backend:n,attrs:{axis:PC,keepDims:!0}}),L.push(wc)}else{let Nt=xe(r.dtype,e.dtype),dr=new no($,F,[B,m,d],t,o,z,he,Fe,fe),hr=[A,k];if(s!=null&&hr.push(s),Fe&&hr.push(i),fe){let qo=n.makeTensorInfo([],"float32",b.createScalarValue(a,"float32"));hr.push(qo),L.push(qo)}Ze=n.runWebGLProgram(dr,hr,Nt)}let ye=R({inputs:{x:Ze},backend:n,attrs:{shape:v}});L.push(Ze);for(let Nt of L)n.disposeIntermediateTensorInfo(Nt);return ye}function AI(r){let{inputs:e,backend:t,attrs:o}=r,{a:n,b:s,bias:i,preluActivationWeights:a}=e,{transposeA:l,transposeB:c,activation:u,leakyreluAlpha:p}=o;return ur({a:n,b:s,transposeA:l,transposeB:c,backend:t,bias:i,preluActivationWeights:a,leakyreluAlpha:p,activation:u})}var gg={kernelName:pp,backendName:"webgl",kernelFunc:AI};var xg="return abs(x);";function FI(r){let{inputs:e,backend:t}=r,{x:o}=e;if(t.shouldExecuteOnCPU([o])&&o.dtype!=="complex64"){let s=t.texData.get(o.dataId),i=_s(s.values);return t.makeTensorInfo(o.shape,o.dtype,i)}let n;return S().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Ne(o.shape,xg):n=new pe(o.shape,xg),t.runWebGLProgram(n,[o],o.dtype)}var bg={kernelName:"Abs",backendName:"webgl",kernelFunc:FI};var _I=ne+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return acos(x);
`,DI=P({opSnippet:_I}),Cg={kernelName:Nc,backendName:"webgl",kernelFunc:DI};var PI=ne+`
  if (x < 1.0) return NAN;
return log(x + sqrt(x * x - 1.0));`,OI=P({opSnippet:PI}),yg={kernelName:kc,backendName:"webgl",kernelFunc:OI};var wg="return a + b;",LI=G({opSnippet:wg,packedOpSnippet:wg,supportsComplex:!0,cpuKernelImpl:Jd}),Sg={kernelName:"Add",backendName:"webgl",kernelFunc:LI};var Ws=class{constructor(e,t){this.outputShape=[],this.outputShape=e,this.variableNames=t.map((s,i)=>`T${i}`);let o=[];this.variableNames.forEach(s=>{o.push(`float v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        float result = ${n};
        setOutput(result);
      }
    `}};var Gs=class{constructor(e,t){this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.variableNames=t.map((s,i)=>`T${i}`);let o=[];this.variableNames.forEach(s=>{o.push(`vec4 v${s} = get${s}AtOutCoords();`)});let n=this.variableNames.map(s=>`v${s}`).join(" + ");this.userCode=`
      void main() {
        ${o.join(`
        `)}

        vec4 result = ${n};
        setOutput(result);
      }
    `}};function zs(r){let{inputs:e,backend:t}=r,o=e;if(o.length===1)return re({inputs:{x:o[0]},backend:t});if(o.length>S().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER")){let l=Math.floor(o.length/2),c=zs({inputs:o.slice(0,l),backend:t}),u=zs({inputs:o.slice(l),backend:t});return zs({inputs:[c,u],backend:t})}let n=o.map(l=>l.dtype).reduce((l,c)=>xe(l,c)),s=o.map(l=>l.shape),a=S().getBool("WEBGL_PACK")?new Gs(o[0].shape,s):new Ws(o[0].shape,s);return t.runWebGLProgram(a,o,n)}var vg={kernelName:Ac,backendName:"webgl",kernelFunc:zs};function BI(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{axis:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=y.getAxesPermutation(c,a),p=n;u!=null&&(p=Y({inputs:{x:n},backend:t,attrs:{perm:u}}),c=y.getInnerMostAxes(c.length,a)),y.assertAxesAreInnerMostDims("all",c,a);let[f,m]=y.computeOutAndReduceShapes(p.shape,c),d=b.sizeFromShape(m),x=R({inputs:{x:p},backend:t,attrs:{shape:[-1,d]}}),h=Ve(x,x.dtype,"all",t),g;if(i){let C=y.expandShapeToKeepDim(f,l);g=R({inputs:{x:h},backend:t,attrs:{shape:C}})}else g=R({inputs:{x:h},backend:t,attrs:{shape:f}});return t.disposeIntermediateTensorInfo(x),t.disposeIntermediateTensorInfo(h),u!=null&&t.disposeIntermediateTensorInfo(p),g}var Ig={kernelName:"All",backendName:"webgl",kernelFunc:BI};function VI(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{axis:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=y.getAxesPermutation(c,a),p=n;u!=null&&(p=Y({inputs:{x:n},backend:t,attrs:{perm:u}}),c=y.getInnerMostAxes(c.length,a)),y.assertAxesAreInnerMostDims("any",c,a);let[f,m]=y.computeOutAndReduceShapes(p.shape,c),d=b.sizeFromShape(m),x=R({inputs:{x:p},backend:t,attrs:{shape:[-1,d]}}),h=Ve(x,x.dtype,"any",t),g;if(i){let C=y.expandShapeToKeepDim(f,l);g=R({inputs:{x:h},backend:t,attrs:{shape:C}})}else g=R({inputs:{x:h},backend:t,attrs:{shape:f}});return t.disposeIntermediateTensorInfo(x),t.disposeIntermediateTensorInfo(h),u!=null&&t.disposeIntermediateTensorInfo(p),g}var Tg={kernelName:"Any",backendName:"webgl",kernelFunc:VI};var Hs=class{constructor(e,t,o){this.variableNames=["A"];let{windowSize:n,batchSize:s,outSize:i}=e;o||this.variableNames.push("bestIndicesA"),this.outputShape=[s,i];let a=t==="max"?">":"<",l=o?"inOffset + i;":"round(getBestIndicesA(batch, inOffset + i));";this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = outIdx * ${n};

        int bestIndex = inOffset;
        float bestValue = getA(batch, bestIndex);

        for (int i = 0; i < ${n}; i++) {
          int inIdx = ${l};
          float candidate = getA(batch, inIdx);
          if (candidate ${a} bestValue) {
            bestValue = candidate;
            bestIndex = inIdx;
          }
        }
        setOutput(float(bestIndex));
      }
    `}};var Ks=class{constructor(e,t,o,n){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,b.assert(e.length>2,()=>`Packed arg${o.charAt(0).toUpperCase()+o.slice(1)} supports only inputs with rank above 2.`);let s=e[e.length-1],i=Math.ceil(s/t);this.outputShape=e.slice(0,-1),i>1&&this.outputShape.push(i),n||this.variableNames.push("bestIndicesA");let a=this.outputShape,l=a.length,c=U(l),u=te("coords",l),p,f;if(i===1){f=l+1;let k=U(f);p=`
        ${k} sourceLocR = ${k}(${u.join()}, 0);
        ++${u[l-1]};
        ${k} sourceLocG = ${k}(${u.join()}, 0);
        ++${u[l-2]};
        ${k} sourceLocA = ${k}(${u.join()}, 0);
        --${u[l-1]};
        ${k} sourceLocB = ${k}(${u.join()}, 0);
        --${u[l-2]};`}else f=l,p=`
        ${c} sourceLocR = coords;
        ++${u[l-1]};
        ${c} sourceLocG = coords;
        ++${u[l-2]};
        ${c} sourceLocA = coords;
        --${u[l-1]};
        ${c} sourceLocB = coords;
        --${u[l-2]};`;let m=["x","y","z","w","u","v"].slice(0,f),d="."+m[f-1],x=m.map(k=>"int "+k),h=te("sourceLocR",f-1).concat("inIdx.r"),g=te("sourceLocG",f-1).concat("inIdx.g"),C=te("sourceLocB",f-1).concat("inIdx.b"),w=te("sourceLocA",f-1).concat("inIdx.a"),v=o==="max"?"greaterThan":"lessThan",$=n?"":`
          inIdx = round(vec4(getBestIndicesAChannel(${h.join()}),
                             getBestIndicesAChannel(${g.join()}),
                             getBestIndicesAChannel(${C.join()}),
                             getBestIndicesAChannel(${w.join()})));`,F=`vec4(
            getAChannel(${h.join()}),
            hasNextCol ? getAChannel(${g.join()}) : 0.,
            hasNextRow ? getAChannel(${C.join()}) : 0.,
            hasNextRow && hasNextCol ? getAChannel(${w.join()}) : 0.)`,A=n?"":`
      float getBestIndicesAChannel(${x.join()}) {
        return getChannel(getBestIndicesA(${m.join()}),
                                          vec2(${m.slice(-2).join()}));
      }`;this.userCode=`
      float getAChannel(${x.join()}) {
        return getChannel(getA(${m.join()}),
                               vec2(${m.slice(-2).join()}));
      }
      ${A}
      void main() {
        ${c} coords = getOutputCoords();
        bool hasNextCol = ${u[l-1]} < ${a[l-1]-1};
        bool hasNextRow = ${u[l-2]} < ${a[l-2]-1};
        ${p}
        ivec4 srcIdx = ivec4(sourceLocR${d}, sourceLocG${d},
          sourceLocB${d}, sourceLocA${d}) * ${t};
        ivec4 inIdx = srcIdx;
        vec4 bestIndex = vec4(inIdx);
        vec4 bestValue = ${F};

        for (int i = 0; i < ${t}; i++) {
          inIdx = srcIdx;
          ${$}
          vec4 candidate = ${F};
          bvec4 nan = isnan(candidate);
          bvec4 replace = bvec4(
            vec4(${v}(candidate, bestValue)) * (vec4(1.0) - vec4(nan)));

          bestValue = vec4(replace.x  ? candidate.x : bestValue.x,
                           replace.y  ? candidate.y : bestValue.y,
                           replace.z  ? candidate.z : bestValue.z,
                           replace.w  ? candidate.w : bestValue.w);
          bestIndex = mix(bestIndex, vec4(inIdx), vec4(replace));
          srcIdx++;
        }
        setOutput(bestIndex);
      }
    `}};function $g(r,e,t,o=null){let n=e.shape[0],s=e.shape[1];o!=null&&(n=o.shape[0],s=o.shape[1]);let i=y.computeOptimalWindowSize(s),a={windowSize:i,inSize:s,batchSize:n,outSize:Math.ceil(s/i)},l=new Hs(a,t,o==null),c=[e];o!=null&&c.push(o);let u=r.runWebGLProgram(l,c,"int32");if(u.shape[1]===1)return u;let p=$g(r,e,t,u);return r.disposeIntermediateTensorInfo(u),p}function Eg(r,e,t,o=null){let n=o!=null?o.shape:e.shape,s=n[n.length-1],i=y.computeOptimalWindowSize(s),a=new Ks(n,i,t,o==null),l=o==null?[e]:[e,o],c=r.runWebGLProgram(a,l,"int32");if(c.shape.length===e.shape.length){let u=Eg(r,e,t,c);return r.disposeIntermediateTensorInfo(c),u}return c}function qs(r,e,t,o){let n=[t];if(y.assertAxesAreInnerMostDims("arg"+o.charAt(0).toUpperCase()+o.slice(1),n,e.shape.length),!S().getBool("WEBGL_PACK_REDUCE")||e.shape.length<=2){let s=[],i=r.texData.get(e.dataId),a=i!==null&&i.isPacked,l=e;a&&(l=r.unpackTensor(e),s.push(l));let[c,u]=y.computeOutAndReduceShapes(l.shape,n),p=b.sizeFromShape(u),f=R({inputs:{x:l},backend:r,attrs:{shape:[-1,p]}});s.push(f);let m=$g(r,f,o);s.push(m);let d=R({inputs:{x:m},backend:r,attrs:{shape:c}});return s.forEach(x=>r.disposeIntermediateTensorInfo(x)),d}return Eg(r,e,o)}function WI(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{axis:s}=o,i=b.parseAxisParam(s,n.shape),a=y.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=Y({inputs:{x:n},backend:t,attrs:{perm:a}}),c.push(l),i=y.getInnerMostAxes(i.length,l.shape.length)),y.assertAxesAreInnerMostDims("argMax",[i[0]],l.shape.length);let u=qs(t,l,i[0],"max");return c.forEach(p=>t.disposeIntermediateTensorInfo(p)),u}var Rg={kernelName:Fc,backendName:"webgl",kernelFunc:WI};function GI(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{axis:s}=o,i=b.parseAxisParam(s,n.shape),a=y.getAxesPermutation(i,n.shape.length),l=n,c=[];a!=null&&(l=Y({inputs:{x:n},backend:t,attrs:{perm:a}}),c.push(l),i=y.getInnerMostAxes(i.length,l.shape.length)),y.assertAxesAreInnerMostDims("argMin",[i[0]],l.shape.length);let u=qs(t,l,i[0],"min");return c.forEach(p=>t.disposeIntermediateTensorInfo(p)),u}var Ng={kernelName:_c,backendName:"webgl",kernelFunc:GI};var zI=ne+`
  if (abs(x) > 1.) {
    return NAN;
  }
  return asin(x);
`,HI=P({opSnippet:zI}),kg={kernelName:Dc,backendName:"webgl",kernelFunc:HI};var KI=ne+"return log(x + sqrt(x * x + 1.0));",qI=P({opSnippet:KI}),Ag={kernelName:Pc,backendName:"webgl",kernelFunc:qI};var XI=ne+`
  return atan(x);
`,jI=P({opSnippet:XI}),Fg={kernelName:Oc,backendName:"webgl",kernelFunc:jI};var YI=oo+`
  return atan(a, b);
`,ZI=`
  vec4 result = atan(a, b);
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Ue+`
  return result;
`,QI=G({opSnippet:YI,packedOpSnippet:ZI}),_g={kernelName:Mc,backendName:"webgl",kernelFunc:QI};var JI=ne+`
  if ((x < -1.0) || (x > 1.0)) return NAN;
return (log(1.0 + x) - log(1.0 - x)) / 2.0;`,e1=P({opSnippet:JI}),Dg={kernelName:Lc,backendName:"webgl",kernelFunc:e1};var st=class{constructor(e,t,o,n=!1,s=!1){if(this.variableNames=["x"],t==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let i=e.filterWidth,a=e.strideHeight,l=e.strideWidth,c=e.dilationHeight,u=e.dilationWidth,p=e.effectiveFilterHeight,f=e.effectiveFilterWidth,m=e.padInfo.top,d=e.padInfo.left;this.outputShape=e.outShape;let x=t==="avg",h=`((batch  * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + d`,g=`(xR * ${e.inWidth} + xC) * ${e.inChannels} + d`,C="0.0";if(x||(C="-1.0 / 1e-20"),o){this.userCode=`
        const ivec2 strides = ivec2(${a}, ${l});
        const ivec2 pads = ivec2(${m}, ${d});

        void main() {
          ivec4 coords = getOutputCoords();
          int batch = coords[0];
          int d = coords[3];

          ivec2 xRCCorner = coords.yz * strides - pads;
          int xRCorner = xRCCorner.x;
          int xCCorner = xRCCorner.y;

          // max/min x(?, ?, d) to get y(yR, yC, d).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;
          float avgValue = 0.0;

          for (int wR = 0; wR < ${p};
              wR += ${c}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${f};
                wC += ${u}) {
              int xC = xCCorner + wC;

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float value = getX(batch, xR, xC, d);

              // If a min / max value has already been found, use it. If not,
              // use the current value.
              float currMinMaxValue = mix(
                  value, minMaxValue, minMaxValueFound);
              if (value >= currMinMaxValue) {
                minMaxValue = value;
                minMaxValueFound = 1.0;
                minMaxPosition = ${n?s?h:g:`wR * ${f} + wC`};
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let w="max",v=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="avg"&&(v="avgValue / max(count, 1.0)");let $=Math.floor(i/4)*4,F=i%4,A=`
      if (${x}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${w}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec2 strides = ivec2(${a}, ${l});
      const ivec2 pads = ivec2(${m}, ${d});
      const float initializationValue = ${C};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xR, int xC, int d) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xR, xC, d);
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d = coords[3];

        ivec2 xRCCorner = coords.yz * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // max/min x(?, ?, d) to get y(yR, yC, d).
        // ? = to be determined
        vec4 minMaxValue = vec4(${C});
        float avgValue = 0.0;
        count = 0.0;

        for (int wR = 0; wR < ${p};
            wR += ${c}) {
          int xR = xRCorner + wR;

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${$}; wC += 4) {
            int xC = xCCorner + wC * ${u};

            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              getValue(batch, xR, xC + 3 * ${u}, d)
            );

            ${A}
          }

          int xC = xCCorner + ${$};
          if (${F===1}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              initializationValue,
              initializationValue,
              initializationValue
            );

            ${A}
          } else if (${F===2}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              initializationValue,
              initializationValue
            );

            ${A}
          } else if (${F===3}) {
            vec4 values = vec4(
              getValue(batch, xR, xC, d),
              getValue(batch, xR, xC + ${u}, d),
              getValue(batch, xR, xC + 2 * ${u}, d),
              initializationValue
            );

            ${A}
          }
        }
        setOutput(${v});
      }
    `}},Bt=class{constructor(e,t,o,n=!1,s=!1){if(this.variableNames=["x"],t==="avg"&&o)throw new Error("Cannot compute positions for average pool.");let i=e.filterWidth,a=e.strideDepth,l=e.strideHeight,c=e.strideWidth,u=e.dilationDepth,p=e.dilationHeight,f=e.dilationWidth,m=e.effectiveFilterDepth,d=e.effectiveFilterHeight,x=e.effectiveFilterWidth,h=e.padInfo.front,g=e.padInfo.top,C=e.padInfo.left;this.outputShape=e.outShape;let w=t==="avg",v="0.0";if(w||(v="-1.0 / 1e-20"),o){this.userCode=`
        const ivec3 strides =
            ivec3(${a}, ${l}, ${c});
        const ivec3 pads = ivec3(${h}, ${g}, ${C});

        void main() {
          ivec5 coords = getOutputCoords();
          int batch = coords.x;
          int ch = coords.u;

          ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
          int xDCorner = xCorner.x;
          int xRCorner = xCorner.y;
          int xCCorner = xCorner.z;

          // max/min x(?, ?, ?, ch) to get y(yD, yR, yC, ch).
          // ? = to be determined
          float minMaxValue = 0.0;
          float minMaxValueFound = 0.0;
          int minMaxPosition = 0;

          for (int wD = 0; wD < ${m};
              wD += ${u}) {
            int xD = xDCorner + wD;

            if (xD < 0 || xD >= ${e.inDepth}) {
              continue;
            }

            for (int wR = 0; wR < ${d};
                wR += ${p}) {
              int xR = xRCorner + wR;

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int wC = 0; wC < ${x};
                  wC += ${f}) {
                int xC = xCCorner + wC;

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float value = getX(batch, xD, xR, xC, ch);

                // If a min / max value has already been found, use it. If not,
                // use the current value.
                float currMinMaxValue = mix(
                    value, minMaxValue, minMaxValueFound);
                if (value >= currMinMaxValue) {
                  minMaxValue = value;
                  minMaxValueFound = 1.0;
                  minMaxPosition = ${n?s?`(((batch * ${e.inDepth} + xD) * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`((xD * ${e.inHeight} + xR) * ${e.inWidth} + xC) * ${e.inChannels} + ch`:`wD * ${d} * ${x} +
                      wR * ${x} + wC`};
                }
              }
            }
          }
          setOutput(float(minMaxPosition));
        }
      `;return}let $="max",F=`${t}(${t}(${t}(minMaxValue[0], minMaxValue[1]), minMaxValue[2]), minMaxValue[3])`;t==="avg"&&(F="avgValue / max(count, 1.0)");let A=Math.floor(i/4)*4,k=i%4,L=`
      if (${w}) {
        avgValue += dot(values, ones);
      } else {
        minMaxValue = ${$}(values, minMaxValue);
      }
    `;this.userCode=`
      const ivec3 strides =
        ivec3(${a}, ${l}, ${c});
      const ivec3 pads = ivec3(${h}, ${g}, ${C});
      const float initializationValue = ${v};
      const vec4 ones = vec4(1.0, 1.0, 1.0, 1.0);

      float count = 0.0;

      float getValue(int batch, int xD, int xR, int xC, int ch) {
        if (xC < 0 || xC >= ${e.inWidth}) {
          return initializationValue;
        }
        count += 1.0;
        return getX(batch, xD, xR, xC, ch);
      }

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 xCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xDCorner = xCorner.x;
        int xRCorner = xCorner.y;
        int xCCorner = xCorner.z;

        // max/min x(?, ?, ?, d) to get y(yD, yR, yC, ch).
        // ? = to be determined
        vec4 minMaxValue = vec4(${v});
        float avgValue = 0.0;
        count = 0.0;

        for (int wD = 0; wD < ${m};
            wD += ${u}) {
          int xD = xDCorner + wD;

          if (xD < 0 || xD >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${d};
            wR += ${p}) {
            int xR = xRCorner + wR;

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${A}; wC += 4) {
              int xC = xCCorner + wC * ${f};

              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${f}, ch),
                getValue(batch, xD, xR, xC + 2 * ${f}, ch),
                getValue(batch, xD, xR, xC + 3 * ${f}, ch)
              );

              ${L}
            }

            int xC = xCCorner + ${A};
            if (${k===1}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                initializationValue,
                initializationValue,
                initializationValue
              );

              ${L}
            } else if (${k===2}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${f}, ch),
                initializationValue,
                initializationValue
              );

              ${L}
            } else if (${k===3}) {
              vec4 values = vec4(
                getValue(batch, xD, xR, xC, ch),
                getValue(batch, xD, xR, xC + ${f}, ch),
                getValue(batch, xD, xR, xC + 2 * ${f}, ch),
                initializationValue
              );

              ${L}
            }
          }
        }
        setOutput(${F});
      }
    `}};function t1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e;ht(n,"avgPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;b.assert(y.eitherStridesOrDilationsAreOne(i,c),()=>`Error in avgPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=y.computePool2DInfo(n.shape,s,i,c,a,l);if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))return re({inputs:{x:n},backend:t});let p=new st(u,"avg",!1);return t.runWebGLProgram(p,[n],"float32")}var Pg={kernelName:Bc,backendName:"webgl",kernelFunc:t1};function r1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{filterSize:s,strides:i,pad:a,dimRoundingMode:l,dataFormat:c}=o,u=[1,1,1],p=y.computePool3DInfo(n.shape,s,i,u,a,l,c),f=new Bt(p,"avg",!1);return t.runWebGLProgram(f,[n],"float32")}var Og={kernelName:Vc,backendName:"webgl",kernelFunc:r1};var Xs=class{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;let t=e.filterHeight,o=e.filterWidth,n=e.strideHeight,s=e.strideWidth,i=e.dilationHeight,a=e.dilationWidth,l=e.effectiveFilterHeight,c=e.effectiveFilterWidth,u=l-1-e.padInfo.top,p=c-1-e.padInfo.left,f=1/(t*o);this.userCode=`
      const ivec2 pads = ivec2(${u}, ${p});
      const float avgMultiplier = float(${f});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${l};
            wR += ${i}) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${c};
            wC+= ${a}) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);

            dotProd += dyValue * avgMultiplier;
          }
        }
        setOutput(dotProd);
      }
    `}},js=class{constructor(e){this.variableNames=["dy"],this.outputShape=e.inShape;let t=e.filterDepth,o=e.filterHeight,n=e.filterWidth,s=e.strideDepth,i=e.strideHeight,a=e.strideWidth,l=e.dilationDepth,c=e.dilationHeight,u=e.dilationWidth,p=e.effectiveFilterDepth,f=e.effectiveFilterHeight,m=e.effectiveFilterWidth,d=p-1-e.padInfo.front,x=f-1-e.padInfo.top,h=m-1-e.padInfo.left,g=1/(t*o*n);this.userCode=`
      const ivec3 pads = ivec3(${d}, ${x}, ${h});
      const float avgMultiplier = float(${g});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, d) with pos mask(:, :, :, ch) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${p};
            wD += ${l}) {
          float dyD = float(dyDCorner + wD) / ${s}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${f};
              wR += ${c}) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${m};
                wC += ${u}) {
              float dyC = float(dyCCorner + wC) / ${a}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);

              dotProd += dyValue * avgMultiplier;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function o1(r){let{inputs:e,backend:t,attrs:o}=r,{dy:n,input:s}=e,i=s,{filterSize:a,strides:l,pad:c,dimRoundingMode:u}=o,p=[1,1,1],f=y.computePool3DInfo(i.shape,a,l,p,c,u),m=new js(f);return t.runWebGLProgram(m,[n],i.dtype)}var Lg={kernelName:Wc,backendName:"webgl",kernelFunc:o1};function n1(r){let{inputs:e,backend:t,attrs:o}=r,{dy:n,input:s}=e,i=s;ht([n,s],"avgPoolGrad");let{filterSize:a,strides:l,pad:c}=o,u=y.computePool2DInfo(i.shape,a,l,1,c),p=new Xs(u);return t.runWebGLProgram(p,[n],i.dtype)}var Mg={kernelName:Uc,backendName:"webgl",kernelFunc:n1};function s1(r){let{inputs:e,backend:t,attrs:o}=r,{a:n,b:s}=e,{transposeA:i,transposeB:a}=o;return ur({a:n,b:s,transposeA:i,transposeB:a,backend:t})}var Bg={kernelName:Gc,backendName:"webgl",kernelFunc:s1};var Ys=class{constructor(e,t,o,n,s,i){this.outputShape=[],this.variableNames=["x","mean","variance"],y.assertAndGetBroadcastShape(e,t),y.assertAndGetBroadcastShape(e,o);let a="0.0";n!=null&&(y.assertAndGetBroadcastShape(e,n),this.variableNames.push("offset"),a="getOffsetAtOutCoords()");let l="1.0";s!=null&&(y.assertAndGetBroadcastShape(e,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        float x = getXAtOutCoords();
        float mean = getMeanAtOutCoords();
        float variance = getVarianceAtOutCoords();
        float offset = ${a};
        float scale = ${l};
        float inv = scale * inversesqrt(variance + float(${i}));
        setOutput(dot(vec3(x, -mean, offset), vec3(inv, inv, 1)));
      }
    `}};var Zs=class{constructor(e,t,o,n,s,i){this.packedInputs=!0,this.packedOutput=!0,this.variableNames=["x","mean","variance"],y.assertAndGetBroadcastShape(e,t),y.assertAndGetBroadcastShape(e,o);let a="vec4(0.0)";n!=null&&(y.assertAndGetBroadcastShape(e,n),this.variableNames.push("offset"),a="getOffsetAtOutCoords()");let l="vec4(1.0)";s!=null&&(y.assertAndGetBroadcastShape(e,s),this.variableNames.push("scale"),l="getScaleAtOutCoords()"),this.outputShape=e,this.userCode=`
      void main() {
        vec4 offset = ${a};
        vec4 scale = ${l};

        vec4 x = getXAtOutCoords();
        vec4 mean = getMeanAtOutCoords();
        vec4 variance = getVarianceAtOutCoords();

        vec4 inv = scale * inversesqrt(variance + vec4(${i}));

        setOutput((x - mean) * inv + offset);
      }
    `}};var i1=({inputs:r,backend:e,attrs:t})=>{let{x:o,mean:n,variance:s,offset:i,scale:a}=r;b.assert(n.shape.length===s.shape.length,()=>"Batch normalization gradient requires mean and variance to have equal ranks."),b.assert(i==null||n.shape.length===i.shape.length,()=>"Batch normalization gradient requires mean and offset to have equal ranks."),b.assert(a==null||n.shape.length===a.shape.length,()=>"Batch normalization gradient requires mean and scale to have equal ranks.");let{varianceEpsilon:l}=t;l==null&&(l=.001);let c=[o,n,s],u=null;i!=null&&(u=i.shape,c.push(i));let p=null;a!=null&&(p=a.shape,c.push(a));let f=S().getBool("WEBGL_PACK_NORMALIZATION")?new Zs(o.shape,n.shape,s.shape,u,p,l):new Ys(o.shape,n.shape,s.shape,u,p,l);return e.runWebGLProgram(f,c,c[0].dtype)},Ug={kernelName:au,backendName:"webgl",kernelFunc:i1};var Qs=class{constructor(e){this.variableNames=["source"],this.outputShape=e,this.rank=e.length;let t=U(this.rank);this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let o=a1(this.rank),n,s=e.map((i,a)=>`sourceLoc.${ac[a]} = start[${a}] + coords.${ac[a]};`);n=`
        ${t} sourceLoc;
        ${t} coords = getOutputCoords();
        ${s.join(`
`)}
      `,this.userCode=`
      void main() {
        ${n}
        setOutput(getSource(${o}));
      }
    `}},ac=["x","y","z","w","u","v"];function a1(r){if(r===1)return"sourceLoc";if(r<=6)return ac.slice(0,r).map(e=>"sourceLoc."+e).join(",");throw Error(`Slicing for rank ${r} is not yet supported`)}var Js=class{constructor(e){this.variableNames=["source"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=e,this.rank=e.length,this.customUniforms=[{name:"start",arrayIndex:this.rank,type:"int"}];let t=U(this.rank),o=te("coords",this.rank),n=te("sourceLoc",this.rank),s=this.rank===1?"sourceLoc":`vec2(${n.slice(-2).join()})`,i=`getChannel(getSource(${n.join()}), ${s})`,a=`
      result.x = ${i};
      if (++${o[this.rank-1]} < ${e[this.rank-1]}) {
        ++${n[this.rank-1]};
        result.y = ${i};
        --${n[this.rank-1]};
      }
    `,l=this.rank===1?"":`
      --${o[this.rank-1]};
      if (++${o[this.rank-2]} < ${e[this.rank-2]}) {
        ++${n[this.rank-2]};
        result.z = ${i};
        if (++${o[this.rank-1]} < ${e[this.rank-1]}) {
          ++${n[this.rank-1]};
          result.w = ${i};
        }
      }
    `,c=this.rank<=4?`sourceLoc = coords +
            ${t}(${e.map((u,p)=>`start[${p}]`).join()});`:e.map((u,p)=>`${n[p]} = ${o[p]} + start[${p}];`).join(`
`);this.userCode=`
      void main() {
        ${t} coords = getOutputCoords();
        ${t} sourceLoc;
        ${c}
        vec4 result = vec4(0.);
        ${a}
        ${l}
        setOutput(result);
      }
    `}};function l1(r,e,t,o){let n=o.texData.get(r.dataId),s=o.makeTensorInfo(t,r.dtype),i=o.texData.get(s.dataId);Object.assign(i,n),i.refCount=1,i.shape=t,i.dtype=r.dtype;let a=Ee.computeFlatOffset(e,b.computeStrides(r.shape));n.slice&&(a+=n.slice.flatOffset),i.slice={flatOffset:a,origDataId:n.slice&&n.slice.origDataId||r.dataId};let l=o.dataRefCount.get(i.slice.origDataId)||1;return o.dataRefCount.set(i.slice.origDataId,l+1),s}function it(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{begin:s,size:i}=o,[a,l]=Ee.parseSliceParams(n,s,i);if(Ee.assertParamsValid(n,a,l),b.sizeFromShape(l)===0)return t.makeTensorInfo(l,n.dtype,[]);if(t.shouldExecuteOnCPU([n])||n.dtype==="string"){let p=t.texData.get(n.dataId),f=Ah(p.values,a,l,n.shape,n.dtype);return t.makeTensorInfo(l,n.dtype,f)}let{isPacked:c}=t.texData.get(n.dataId),u=Ee.isSliceContinous(n.shape,a,l);if(c||!u){let p=S().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Js(l):new Qs(l),f=[a];return t.runWebGLProgram(p,[n],n.dtype,f)}return t.uploadToGPU(n.dataId),l1(n,a,l,t)}var Vg={kernelName:xo,backendName:"webgl",kernelFunc:it};var c1=r=>{let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{blockShape:s,crops:i}=o;b.assert(n.shape.length<=4,()=>"batchToSpaceND for rank > 4 with a WebGL backend not implemented yet");let a=s.reduce((C,w)=>C*w),l=y.getReshaped(n.shape,s,a),c=y.getPermuted(l.length,s.length),u=y.getReshapedPermuted(n.shape,s,a),p=y.getSliceBeginCoords(i,s.length),f=y.getSliceSize(u,i,s.length),m=[],d=R({inputs:{x:n},backend:t,attrs:{shape:l}}),x=Y({inputs:{x:d},backend:t,attrs:{perm:c}}),h=R({inputs:{x},backend:t,attrs:{shape:u}}),g=it({inputs:{x:h},backend:t,attrs:{begin:p,size:f}});return m.push(d),m.push(x),m.push(h),m.forEach(C=>t.disposeIntermediateTensorInfo(C)),g},Wg={kernelName:zc,backendName:"webgl",kernelFunc:c1};function u1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n,weights:s}=e,{size:i}=o,a=t.readSync(n.dataId),l=t.readSync(s.dataId),c=Fs(a,l,s.dtype,s.shape,i);return t.makeTensorInfo([i],s.dtype,c)}var Gg={kernelName:Zo,backendName:"webgl",kernelFunc:u1};var p1=`
  int r = int(a.r) & int(b.r);
  int g = int(a.g) & int(b.g);
  int rb = int(a.b) & int(b.b);
  int ra = int(a.a) & int(b.a);
  return vec4(r, g, rb, ra);
`,f1=`
  return float(int(a.r) & int(b.r));
`;function m1(r){let{inputs:e,backend:t}=r,{a:o,b:n}=e,s=S().getBool("WEBGL_PACK_BINARY_OPERATIONS"),i=S().getNumber("WEBGL_VERSION");if(t.shouldExecuteOnCPU([o,n])||i===1){let l=t.texData.get(o.dataId).values,c=t.texData.get(n.dataId).values,[u,p]=th(o.shape,n.shape,l,c,o.dtype),f=t.makeTensorInfo(p,o.dtype),m=t.texData.get(f.dataId);return m.values=u,f}let a;return s?a=new Be(p1,o.shape,n.shape,!1):a=new ke(f1,o.shape,n.shape),t.runWebGLProgram(a,[o,n],o.dtype)}var zg={kernelName:Qo,backendName:"webgl",kernelFunc:m1};function d1(r){let{inputs:e,backend:t}=r,{s0:o,s1:n}=e,s=t.readSync(o.dataId),i=t.readSync(n.dataId),a=y.assertAndGetBroadcastShape(Array.from(s),Array.from(i));return t.makeTensorInfo([a.length],"int32",Int32Array.from(a))}var Hg={kernelName:Hc,backendName:"webgl",kernelFunc:d1};var h1="return float(a != b);",lc=G({opSnippet:h1,cpuKernelImpl:Sh,dtype:"bool"}),Kg={kernelName:Cn,backendName:"webgl",kernelFunc:lc};function Et(r){let{inputs:e,backend:t}=r,{input:o}=e,n=t.texData.get(o.dataId);return re({inputs:{x:n.complexTensorInfos.real},backend:t})}var qg={kernelName:Ca,backendName:"webgl",kernelFunc:Et};var g1="return float(int(x));";function Xg(r,e){let t=new pe(r.shape,g1),o=e.runWebGLProgram(t,[r],"int32");return{dataId:o.dataId,shape:o.shape,dtype:o.dtype}}function cc(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{dtype:s}=o;if(s==="complex64"){if(n.dtype==="complex64")return re({inputs:{x:n},backend:t});let i=Ro(n.shape),a=cc({inputs:{x:n},backend:t,attrs:{dtype:"float32"}}),l=Ae({inputs:{real:a,imag:i},backend:t});return i.dispose(),t.disposeIntermediateTensorInfo(a),l}if(n.dtype==="complex64"){let i=Et({inputs:{input:n},backend:t}),a=cc({inputs:{x:i},backend:t,attrs:{dtype:s}});return t.disposeIntermediateTensorInfo(i),a}if(!b.hasEncodingLoss(n.dtype,s)){let i=re({inputs:{x:n},backend:t});return{dataId:i.dataId,shape:i.shape,dtype:s}}if(t.shouldExecuteOnCPU([n])){let i=t.texData.get(n.dataId).values,[a,l,c]=rh(i,n.shape,n.dtype,s);return t.makeTensorInfo(a,l,c)}if(s==="int32")return Xg(n,t);if(s==="bool"){let i=t.makeTensorInfo([],"bool",b.getTypedArrayFromDType("bool",1)),l=lc({inputs:{a:n,b:i},backend:t});return t.disposeIntermediateTensorInfo(i),l}throw new Error(`Error in Cast: failed to cast ${n.dtype} to ${s}`)}var jg={kernelName:Kt,backendName:"webgl",kernelFunc:cc};var Yg="return ceil(x);",x1=P({opSnippet:Yg,packedOpSnippet:Yg,cpuKernelImpl:oh}),Zg={kernelName:Jo,backendName:"webgl",kernelFunc:x1};var ei=class{constructor(e){this.variableNames=["A"],this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`

      void main() {
        float value = getAAtOutCoords();
        if (isnan(value)) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, minVal, maxVal));
      }
    `}};var ti=class{constructor(e){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"minVal",type:"float"},{name:"maxVal",type:"float"}],this.outputShape=e,this.userCode=`
      void main() {
        vec4 value = getAAtOutCoords();

        if (any(isnan(value))) {
          setOutput(value);
          return;
        }

        setOutput(clamp(value, vec4(minVal), vec4(maxVal)));
      }
    `}};function b1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{clipValueMin:s,clipValueMax:i}=o,a;S().getBool("WEBGL_PACK_CLIP")?a=new ti(n.shape):a=new ei(n.shape);let l=[[s],[i]];return t.runWebGLProgram(a,[n],n.dtype,l)}var Qg={kernelName:en,backendName:"webgl",kernelFunc:b1};var ri=class{constructor(e){this.variableNames=["real","imag"],this.outputShape=e,this.userCode=`
      void main() {
        float re = abs(getRealAtOutCoords());
        float im = abs(getImagAtOutCoords());
        float mx = max(re, im);

        // sadly the length function in glsl is not underflow-safe
        // (at least not on Intel GPUs). So the safe solution is
        // to ensure underflow-safety in all cases.
        setOutput(
          mx == 0.0 ? 0.0 : mx * length(vec2(1, min(re, im)/mx))
        );
      }
    `}};function Jg(r,e){return{dataId:e.dataId,dtype:e.dtype,shape:r.shape}}function C1(r){let{inputs:e,backend:t}=r,{x:o}=e,n=t.texData.get(o.dataId),s=new ri(o.shape),i=[Jg(o,n.complexTensorInfos.real),Jg(o,n.complexTensorInfos.imag)];return t.runWebGLProgram(s,i,i[0].dtype)}var ex={kernelName:tn,backendName:"webgl",kernelFunc:C1};var oi=class{constructor(e){this.outputShape=[],this.outputShape=y.computeOutShape(e,1),this.variableNames=e.map((i,a)=>`T${a}`);let t=new Array(e.length-1);t[0]=e[0][1];for(let i=1;i<t.length;i++)t[i]=t[i-1]+e[i][1];let o=[`if (yC < ${t[0]}) setOutput(getT0(yR, yC));`];for(let i=1;i<t.length;i++){let a=t[i-1];o.push(`else if (yC < ${t[i]}) setOutput(getT${i}(yR, yC-${a}));`)}let n=t.length,s=t[t.length-1];o.push(`else setOutput(getT${n}(yR, yC-${s}));`),this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int yR = coords.x;
        int yC = coords.y;

        ${o.join(`
        `)}
      }
    `}};var si=class{constructor(e,t){this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[],this.outputShape=y.computeOutShape(e,t);let o=this.outputShape,n=o.length,s=U(n),i=te("coords",n),a=["x","y","z","w","u","v"].slice(0,n);this.variableNames=e.map((x,h)=>`T${h}`);let l=new Array(e.length-1);l[0]=e[0][t];for(let x=1;x<l.length;x++)l[x]=l[x-1]+e[x][t];let c=a[t],u=a.slice(-2),p=a.join(),f=`if (${c} < ${l[0]}) {
        return getChannel(
            getT0(${p}), vec2(${u.join()}));
        }`;for(let x=1;x<l.length;x++){let h=l[x-1];f+=`
        if (${c} < ${l[x]}  && ${c} >= ${l[x-1]}) {
          return getChannel(
            getT${x}(${ni(a,c,h)}),
            vec2(${ni(u,c,h)}));
        }`}let m=l.length,d=l[l.length-1];f+=`
        return getChannel(
          getT${m}(${ni(a,c,d)}),
          vec2(${ni(u,c,d)}));`,this.userCode=`
      float getValue(${a.map(x=>"int "+x)}) {
        ${f}
      }

      void main() {
        ${s} coords = getOutputCoords();
        vec4 result = vec4(getValue(${i}), 0., 0., 0.);

        ${i[n-1]} = ${i[n-1]} + 1;
        if (${i[n-1]} < ${o[n-1]}) {
          result.g = getValue(${i});
        }

        ${i[n-2]} = ${i[n-2]} + 1;
        if (${i[n-2]} < ${o[n-2]}) {
          result.a = getValue(${i});
        }

        ${i[n-1]} = ${i[n-1]} - 1;
        if (${i[n-2]} < ${o[n-2]} &&
            ${i[n-1]} < ${o[n-1]}) {
          result.b = getValue(${i});
        }
        setOutput(result);
      }
    `}};function ni(r,e,t){let o=r.indexOf(e);return r.map((s,i)=>i===o?`${s} - ${t}`:s).join()}function pr(r){let{inputs:e,backend:t}=r,{input:o}=e,n=t.texData.get(o.dataId);return re({inputs:{x:n.complexTensorInfos.imag},backend:t})}var tx={kernelName:pu,backendName:"webgl",kernelFunc:pr};function so(r,e,t){let o=r[0].dtype;if(o==="complex64"){let m=r.map(C=>Et({inputs:{input:C},backend:t})),d=r.map(C=>pr({inputs:{input:C},backend:t})),x=so(m,e,t),h=so(d,e,t),g=Ae({inputs:{real:x,imag:h},backend:t});return m.forEach(C=>t.disposeIntermediateTensorInfo(C)),d.forEach(C=>t.disposeIntermediateTensorInfo(C)),t.disposeIntermediateTensorInfo(x),t.disposeIntermediateTensorInfo(h),g}let n=t.shouldExecuteOnCPU(r);if(o==="string"&&(n=!0),n){let m=r.map(v=>{let F=[-1,b.sizeFromShape(v.shape.slice(e))];return R({inputs:{x:v},backend:t,attrs:{shape:F}})}),d=m.map(v=>({vals:t.readSync(v.dataId),shape:v.shape})),x=y.computeOutShape(m.map(v=>v.shape),1),h=m[0].shape[0]===1,g=nh(d,x,o,h),C=y.computeOutShape(r.map(v=>v.shape),e),w=t.makeTensorInfo(C,o,g);return m.forEach(v=>t.disposeIntermediateTensorInfo(v)),w}let s=r.filter(m=>b.sizeFromShape(m.shape)>0),i=S().getBool("WEBGL_PACK_ARRAY_OPERATIONS")&&s[0].shape.length>1;if(s.length===1){let m=i?new pe(r[0].shape,gt):new Ne(r[0].shape,gt);return t.runWebGLProgram(m,r,o)}let a=S().getNumber("WEBGL_MAX_TEXTURES_IN_SHADER");if(s.length>a){let m=[];for(let x=0;x<s.length;x+=a){let h=s.slice(x,x+a);m.push(so(h,e,t))}let d=so(m,e,t);for(let x of m)t.disposeIntermediateTensorInfo(x);return d}if(i){let m=new si(s.map(d=>d.shape),e);return t.runWebGLProgram(m,s,o)}let{tensors2D:l,outShape:c}=y1(s,e,t),u=new oi(l.map(m=>m.shape)),p=t.runWebGLProgram(u,l,o);l.forEach(m=>t.disposeIntermediateTensorInfo(m));let f=R({inputs:{x:p},attrs:{shape:c},backend:t});return t.disposeIntermediateTensorInfo(p),f}function y1(r,e,t){let o=y.computeOutShape(r.map(s=>s.shape),e);return{tensors2D:r.map(s=>R({inputs:{x:s},attrs:{shape:[-1,b.sizeFromShape(s.shape.slice(e))]},backend:t})),outShape:o}}function uc(r){let{inputs:e,backend:t,attrs:o}=r,{axis:n}=o,s=b.parseAxisParam(n,e[0].shape)[0],i=e.map(c=>c.shape);y.assertParamsConsistent(i,s);let a=y.computeOutShape(e.map(c=>c.shape),s);if(b.sizeFromShape(a)===0)return t.makeTensorInfo(a,e[0].dtype,[]);let l=e.filter(c=>b.sizeFromShape(c.shape)>0);return l.length===1?re({inputs:{x:l[0]},backend:t}):so(l,s,t)}var rx={kernelName:rn,backendName:"webgl",kernelFunc:uc};var io=class{constructor(e,t=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.outputShape=e.outShape;let i=e.padInfo.top,a=e.padInfo.left,l=e.strideHeight,c=e.strideWidth,u=e.dilationHeight,p=e.dilationWidth,f=e.filterHeight,m=e.filterWidth,d=Math.floor(e.inChannels/4)*4,x=e.inChannels%4,h=e.dataFormat==="channelsLast",g=h?1:2,C=h?2:3,w=h?3:1,v="",$="";o&&(n?v=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?v=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:v=`
          float activation(float x) {
            ${o}
          }
        `,$="result = activation(result);");let F=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${v}

      const ivec2 strides = ivec2(${l}, ${c});
      const ivec2 pads = ivec2(${i}, ${a});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d2 = coords[${w}];

        ivec2 xRCCorner =
            ivec2(coords[${g}], coords[${C}]) * strides - pads;
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, d2) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${f}; wR++) {
          int xR = xRCorner + wR * ${u};

          if (xR < 0 || xR >= ${e.inHeight}) {
            continue;
          }

          for (int wC = 0; wC < ${m}; wC++) {
            int xC = xCCorner + wC * ${p};

            if (xC < 0 || xC >= ${e.inWidth}) {
              continue;
            }

            for (int d1 = 0; d1 < ${d}; d1 += 4) {
              vec4 wValues = vec4(
                getW(wR, wC, d1, d2),
                getW(wR, wC, d1 + 1, d2),
                getW(wR, wC, d1 + 2, d2),
                getW(wR, wC, d1 + 3, d2)
              );

              if (${h}) {
                vec4 xValues = vec4(
                  getX(batch, xR, xC, d1),
                  getX(batch, xR, xC, d1 + 1),
                  getX(batch, xR, xC, d1 + 2),
                  getX(batch, xR, xC, d1 + 3)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec4 xValues = vec4(
                  getX(batch, d1, xR, xC),
                  getX(batch, d1 + 1, xR, xC),
                  getX(batch, d1 + 2, xR, xC),
                  getX(batch, d1 + 3, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }
            }

            if (${x===1}) {

              if (${h}) {
                dotProd +=
                    getX(batch, xR, xC, ${d}) *
                    getW(wR, wC, ${d}, d2);
              } else {
                dotProd +=
                    getX(batch, ${d}, xR, xC) *
                    getW(wR, wC, ${d}, d2);
              }

            } else if (${x===2}) {
              vec2 wValues = vec2(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2)
              );

              if (${h}) {
                vec2 xValues = vec2(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec2 xValues = vec2(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            } else if (${x===3}) {
              vec3 wValues = vec3(
                getW(wR, wC, ${d}, d2),
                getW(wR, wC, ${d} + 1, d2),
                getW(wR, wC, ${d} + 2, d2)
              );

              if (${h}) {
                vec3 xValues = vec3(
                  getX(batch, xR, xC, ${d}),
                  getX(batch, xR, xC, ${d} + 1),
                  getX(batch, xR, xC, ${d} + 2)
                );
                dotProd += dot(xValues, wValues);
              } else {
                vec3 xValues = vec3(
                  getX(batch, ${d}, xR, xC),
                  getX(batch, ${d} + 1, xR, xC),
                  getX(batch, ${d} + 2, xR, xC)
                );
                dotProd += dot(xValues, wValues);
              }

            }
          }
        }

        float result = dotProd;
        ${F}
        ${$}
        setOutput(result);
      }
    `}},ii=class{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;let t=e.padInfo.front,o=e.padInfo.top,n=e.padInfo.left,s=e.strideDepth,i=e.strideHeight,a=e.strideWidth,l=e.dilationDepth,c=e.dilationHeight,u=e.dilationWidth,p=e.filterDepth,f=e.filterHeight,m=e.filterWidth,d=Math.floor(e.inChannels/4)*4,x=e.inChannels%4;this.userCode=`
      const ivec3 strides = ivec3(${s}, ${i}, ${a});
      const ivec3 pads = ivec3(${t}, ${o}, ${n});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d2 = coords.u;

        ivec3 xFRCCorner = ivec3(coords.y, coords.z, coords.w) * strides - pads;
        int xFCorner = xFRCCorner.x;
        int xRCorner = xFRCCorner.y;
        int xCCorner = xFRCCorner.z;

        // Convolve x(?, ?, ?, d1) with w(:, :, :, d1, d2) to get
        // y(yF, yR, yC, d2). ? = to be determined. : = across all
        // values in that axis.
        float dotProd = 0.0;
        for (int wF = 0; wF < ${p}; wF++) {
          int xF = xFCorner + wF * ${l};

          if (xF < 0 || xF >= ${e.inDepth}) {
            continue;
          }

          for (int wR = 0; wR < ${f}; wR++) {
            int xR = xRCorner + wR * ${c};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int wC = 0; wC < ${m}; wC++) {
              int xC = xCCorner + wC * ${u};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              for (int d1 = 0; d1 < ${d}; d1 += 4) {
                vec4 xValues = vec4(
                  getX(batch, xF, xR, xC, d1),
                  getX(batch, xF, xR, xC, d1 + 1),
                  getX(batch, xF, xR, xC, d1 + 2),
                  getX(batch, xF, xR, xC, d1 + 3)
                );
                vec4 wValues = vec4(
                  getW(wF, wR, wC, d1, d2),
                  getW(wF, wR, wC, d1 + 1, d2),
                  getW(wF, wR, wC, d1 + 2, d2),
                  getW(wF, wR, wC, d1 + 3, d2)
                );

                dotProd += dot(xValues, wValues);
              }

              if (${x===1}) {
                dotProd +=
                  getX(batch, xF, xR, xC, ${d}) *
                  getW(wF, wR, wC, ${d}, d2);
              } else if (${x===2}) {
                vec2 xValues = vec2(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1)
                );
                vec2 wValues = vec2(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2)
                );
                dotProd += dot(xValues, wValues);
              } else if (${x===3}) {
                vec3 xValues = vec3(
                  getX(batch, xF, xR, xC, ${d}),
                  getX(batch, xF, xR, xC, ${d} + 1),
                  getX(batch, xF, xR, xC, ${d} + 2)
                );
                vec3 wValues = vec3(
                  getW(wF, wR, wC, ${d}, d2),
                  getW(wF, wR, wC, ${d} + 1, d2),
                  getW(wF, wR, wC, ${d} + 2, d2)
                );
                dotProd += dot(xValues, wValues);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};var ao=class{constructor(e,t=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=H(this.outputShape.length);let i=e.padInfo.left,a=e.strideWidth,l=e.dilationWidth,c=e.filterHeight,u=e.filterWidth,p=u,f=`
       int xR; int xC; int xCOffset;
       vec4 wTexel; vec4 previous; vec4 final;`;for(let h=0;h<u;h++)f+=`
           vec4 xTexelC${h*2};
           int xTexelC${h*2}Ready;
           vec4 xTexelC${h*2+1};
           int xTexelC${h*2+1}Ready;
           vec4 xC${h};`;f+=`
     for (int r = 0; r < ${c}; r++) {
      for (int d1 = 0; d1 < ${e.inChannels}; d1 += 2) {
       `;for(let h=0;h<u;h++)f+=`
           xTexelC${h*2} = vec4(0.0);
           xTexelC${h*2}Ready = 0;
           xTexelC${h*2+1} = vec4(0.0);
           xTexelC${h*2+1}Ready = 0;
           xC${h} = vec4(0.0);`;f+=`
         xR = xRCorner + r * dilations[0];
         if (xR >=0 && xR < inDims[0]) {
       `;for(let h=0;h<(p+1)/2;h++){let g=h*2;if(f+=`
           xC = xCCorner + ${g*l};
           `,a===1){if(g<u&&(i%2===1?(f+=`
                 xCOffset = xC + 1;
                 if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${g}Ready == 0) {
                   xTexelC${g} = getX(batch, xR, xCOffset, d1);

                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${g}.zw = vec2(0.0);
                   }
                   xTexelC${g}Ready = 1;
                 }
               `,l===1&&g>0?f+=`
                 xC${g} = vec4(xTexelC${g-2}.zw, xTexelC${g}.xy);
                 `:f+=`
                   xCOffset = xC + 1 - 2;

                   if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       previous.zw = vec2(0.0);
                     }

                     xC${g} = vec4(previous.zw, xTexelC${g}.xy);
                   } else {
                     xC${g} = vec4(0.0, 0.0, xTexelC${g}.xy);
                   }
                   `):f+=`
                 if (xC >= 0 && xC < inDims[1] && xTexelC${g}Ready == 0) {
                   xTexelC${g} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${g}.zw = vec2(0.0);
                   }
                   xTexelC${g}Ready = 1;
                 }

                 xC${g} = xTexelC${g};
                 `,g+1<u)){let C=i%2===0?b.nearestLargerEven(l):l;l%2===0&&i%2===1||l%2!==0&&i%2!==1?(f+=`
                   xCOffset = xC + imod(pads[1], 2) + ${C};

                   if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${g+1}Ready == 0) {
                     xTexelC${g+1} = getX(batch, xR, xCOffset, d1);

                     // Need to manually clear unused channels in case
                     // we're reading from recycled texture.
                     if (xCOffset + 1 >= inDims[1]) {
                       xTexelC${g+1}.zw = vec2(0.0);
                     }
                     xTexelC${g+1}Ready = 1;
                   }
                   `,l>1?f+=`
                     xCOffset -= 2;
                     if (xCOffset >= 0 && xCOffset < inDims[1]) {
                      previous = getX(batch, xR, xCOffset, d1);
                      xC${g+1} = vec4(previous.zw, xTexelC${g+1}.xy);
                     } else {
                      xC${g+1} = vec4(0.0, 0.0, xTexelC${g+1}.xy);
                     }
                     `:f+=`
                     xC${g+1} = vec4(xTexelC${g}.zw, xTexelC${g+1}.xy);
                     `):C===1?f+=`
                     xC${g+1} = xTexelC${g};
                     `:f+=`
                     xCOffset = xC + ${C};

                     if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${g+1}Ready == 0) {
                       xTexelC${g+1} = getX(batch, xR, xCOffset, d1);
                       if (xCOffset + 1 >= inDims[1]) {
                         xTexelC${g+1}.zw = vec2(0.0);
                       }
                       xTexelC${g+1}Ready = 1;
                     }

                     xC${g+1} = xTexelC${g+1};
                     `}}else g<u&&(i%2===1?(f+=`
                 xCOffset = xC + 1 - strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${g}Ready == 0) {
                   xTexelC${g} = getX(batch, xR, xCOffset, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${g}.zw = vec2(0.0);
                   }
                   xTexelC${g}Ready = 1;
                 }

                 if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${g+1}Ready == 0) {
                   xTexelC${g+1} = getX(batch, xR, xC + 1, d1);
                   // Need to manually clear unused channels in case
                   // we're reading from recycled texture.
                   if (xC + 2 >= inDims[1]) {
                     xTexelC${g+1}.zw = vec2(0.0);
                   }
                   xTexelC${g+1}Ready = 1;
                 }

                 xC${g} = vec4(xTexelC${g}.zw, xTexelC${g+1}.zw);
               `,g+1<u&&(f+=`
                   final = vec4(0.0);
                   xCOffset = xC + 1 + strides[1];
                   if(xCOffset >= 0 && xCOffset < inDims[1]) {
                     final = getX(batch, xR, xCOffset, d1);
                   }
                   xC${g+1} = vec4(xTexelC${g+1}.xy, final.xy);
                 `)):(f+=`
                 if(xC >= 0 && xC < inDims[1] && xTexelC${g}Ready == 0) {
                   xTexelC${g} = getX(batch, xR, xC, d1);
                   if (xC + 1 >= inDims[1]) {
                     xTexelC${g}.zw = vec2(0.0);
                   }
                   xTexelC${g}Ready = 1;
                 }

                 xCOffset = xC + strides[1];
                 if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${g+1}Ready == 0) {
                   xTexelC${g+1} = getX(batch, xR, xCOffset, d1);
                   if (xCOffset + 1 >= inDims[1]) {
                     xTexelC${g+1}.zw = vec2(0.);
                   }
                   xTexelC${g+1}Ready = 1;
                 }

                 xC${g} = vec4(
                   xTexelC${g}.xy, xTexelC${g+1}.xy);
               `,g+1<u&&(f+=`
                   xC${g+1} = vec4(xTexelC${g}.zw, xTexelC${g+1}.zw);
                 `)));g<u&&(f+=`
             wTexel = getW(r, ${g}, d1, d2);
             dotProd += xC${g}.xxzz * vec4(wTexel.xy, wTexel.xy);
             if(d1 + 1 < ${e.inChannels}) {
               dotProd += xC${g}.yyww * vec4(wTexel.zw, wTexel.zw);
             }
           `,g+1<u&&(f+=`
               wTexel = getW(r, ${g+1}, d1, d2);
               dotProd += xC${g+1}.xxzz * vec4(wTexel.xy, wTexel.xy);
               if(d1 + 1 < ${e.inChannels}) {
                 dotProd += xC${g+1}.yyww * vec4(wTexel.zw, wTexel.zw);
               }
             `))}f+=`
     }
   `,f+=`
     }
   `,f+=`
     }
   `;let m="",d="";o&&(n?m=`vec4 activation(vec4 a) {
           vec4 b = getPreluActivationWeightsAtOutCoords();
           ${o}
         }`:s?m=`vec4 activation(vec4 a) {
           vec4 b = getLeakyreluAlphaAtOutCoords();
           ${o}
         }`:m=`vec4 activation(vec4 x) {
           ${o}
         }`,d="result = activation(result);");let x=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
       ${m}

       void main() {
         ivec4 coords = getOutputCoords();
         int batch = coords.x;
         ivec2 xRCCorner = coords.yz * strides - pads;
         int d2 = coords.w;
         int xRCorner = xRCCorner.x;
         int xCCorner = xRCCorner.y;

         //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
         vec4 dotProd = vec4(0.000000000000001);

         ${f}

         vec4 result = dotProd - vec4(0.000000000000001);
         ${x}
         ${d}
         setOutput(result);
       }
     `}};var ai=class{constructor(e,t){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"inputShape",type:"ivec4"},{name:"pad",type:"ivec2"},{name:"stride",type:"ivec2"},{name:"dilation",type:"ivec2"},{name:"inChannels",type:"int"},{name:"itemsPerBlockRow",type:"int"},{name:"outWidth",type:"int"}],this.outputShape=e,this.enableShapeUniforms=H(this.outputShape.length);let{dataFormat:o}=t,n=Q(),s=o==="channelsLast",i=s?1:2,a=s?2:3,l=this.enableShapeUniforms?"if(blockIndex < outShape[2] && pos < outShape[1]) {":`if(blockIndex < ${e[2]} && pos < ${e[1]}) {`,c="";for(let u=0;u<=1;u++)for(let p=0;p<=1;p++)c+=`
          blockIndex = rc.z + ${p};
          pos = rc.y + ${u};

          ${l}
            offsetY = int(blockIndex / outWidth) * stride[0] - pad[0];
            d0 = offsetY + dilation[0] * (pos / itemsPerBlockRow);

            if(d0 < inputShape[${i}] && d0 >= 0) {
              // Use custom imod instead mod. On Intel GPU, mod may generate
              // unexpected value.
              // https://github.com/tensorflow/tfjs/issues/5447
              offsetX = imod(blockIndex, outWidth) * stride[1] - pad[1];
              d1 = offsetX + dilation[1] * (imod(pos, itemsPerBlockRow) /
                  inChannels);

              if(d1 < inputShape[${a}] && d1 >= 0) {

                ch = imod(pos, inChannels);

                if (${s}) {
                  innerDims = vec2(d1, ch);
                  result[${u*2+p}] = getChannel(
                    getA(rc.x, d0, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                } else {
                  innerDims = vec2(d0, d1);
                  result[${u*2+p}] = getChannel(
                    getA(rc.x, ch, int(innerDims.x),
                    int(innerDims.y)), innerDims);
                }
              }
            }
          }
        `;this.userCode=`
      void main() {
        ivec3 rc = getOutputCoords();

        vec4 result = vec4(0);

        int blockIndex, pos, offsetY, d0, offsetX, d1, ch;
        vec2 innerDims;

        ${c}

        ${n.output} = result;
      }
    `}};function li(r,e){let t=r.length;return t>=3?e?[...r.slice(0,-3),r[t-3]*r[t-2],r[t-1]]:[...r.slice(0,-3),r[t-3],r[t-2]*r[t-1]]:!e&&t===1&&r[0]>1?[r[0],1]:null}function ci({x:r,filter:e,convInfo:t,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:a=null}){let l=r.shape,c=o.texData.get(r.dataId),u=t.inChannels,p=l[0]*l[1]*l[2],f=t.outChannels,m=t.dataFormat==="channelsLast",d=!1,x=!1,h,g=[];if(s!=null){let v=li(s.shape,m);v!=null&&(s=R({inputs:{x:s},backend:o,attrs:{shape:v}}),g.push(s))}if(n!=null){let v=li(n.shape,m);v!=null&&(n=R({inputs:{x:n},backend:o,attrs:{shape:v}}),g.push(n))}if(!((p===1||f===1)&&u>ic)&&c.isPacked&&m&&c.texture!=null&&l[2]%2!==0&&b.arraysEqual(c.shape.slice(-3),l.slice(-3))){let v=l[0]*l[1]*(l[2]+1),$={dataId:r.dataId,shape:[1,v,t.inChannels],dtype:r.dtype},F=c.shape;c.shape=c.shape.slice(),c.shape[c.shape.length-2]++,b.assert(sr(c.shape,$.shape),()=>`packed reshape ${c.shape} to ${$.shape} isn't free`);let A=R({inputs:{x:e},backend:o,attrs:{shape:[1,t.inChannels,t.outChannels]}});g.push(A);let k=ur({a:$,b:A,backend:o,transposeA:d,transposeB:x,bias:n,activation:a,preluActivationWeights:s,leakyreluAlpha:i}),L=o.texData.get(k.dataId);b.assert(L.isPacked,()=>"batchMatMul result is expected to be packed"),c.shape=F,L.shape=t.outShape,h=re({inputs:{x:k},backend:o}),h.shape=t.outShape,g.push(k)}else{let v=t.outHeight*t.outWidth,$=R({inputs:{x:r},backend:o,attrs:{shape:m?[t.batchSize,v,t.inChannels]:[t.batchSize,t.inChannels,v]}}),F=R({inputs:{x:e},backend:o,attrs:{shape:[1,t.inChannels,t.outChannels]}}),A=ur({a:m?$:F,b:m?F:$,transposeA:!m,transposeB:x,backend:o,bias:n,activation:a,preluActivationWeights:s,leakyreluAlpha:i});h=R({inputs:{x:A},backend:o,attrs:{shape:t.outShape}}),g.push($),g.push(F),g.push(A)}for(let v of g)o.disposeIntermediateTensorInfo(v);return h}function ui({x:r,filter:e,convInfo:t,backend:o,bias:n=null,preluActivationWeights:s=null,leakyreluAlpha:i=0,activation:a=null}){let{filterWidth:l,filterHeight:c,inChannels:u,outWidth:p,outHeight:f,dataFormat:m}=t,d=m==="channelsLast",x=l*c*u,h=f*p,g=[t.batchSize,x,h],C=!0,w=!1,v=[];if(s!=null){let ye=li(s.shape,d);ye!=null&&(s=R({inputs:{x:s},backend:o,attrs:{shape:ye}}),v.push(s))}if(n!=null){let ye=li(n.shape,d);ye!=null&&(n=R({inputs:{x:n},backend:o,attrs:{shape:ye}}),v.push(n))}let $=R({inputs:{x:e},backend:o,attrs:{shape:[1,x,b.sizeFromShape(e.shape)/x]}});v.push($);let F=new ai(g,t),A=[r.shape,[t.padInfo.top,t.padInfo.left],[t.strideHeight,t.strideWidth],[t.dilationHeight,t.dilationWidth],[t.inChannels],[t.filterWidth*t.inChannels],[t.outWidth]],k=o.runWebGLProgram(F,[r],"float32",A),L=R({inputs:{x:k},backend:o,attrs:{shape:g}});v.push(k),v.push(L);let B=n!=null,W=s!=null,z=a==="leakyrelu",Fe=a?$t(a,!0):null,fe=new no(d?L.shape:$.shape,d?$.shape:L.shape,d?[t.batchSize,h,t.outChannels]:[t.batchSize,t.outChannels,h],C,w,B,Fe,W,z),he=d?[L,$]:[$,L];if(n&&he.push(n),W&&he.push(s),z){let ye=o.makeTensorInfo([],"float32",b.createScalarValue(i,"float32"));he.push(ye),v.push(ye)}let Ge=o.runWebGLProgram(fe,he,"float32"),Ze=R({inputs:{x:Ge},backend:o,attrs:{shape:t.outShape}});v.push(Ge);for(let ye of v)o.disposeIntermediateTensorInfo(ye);return Ze}function w1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n,filter:s}=e,{strides:i,pad:a,dataFormat:l,dilations:c,dimRoundingMode:u}=o,p=y.convertConv2DDataFormat(l),f=y.computeConv2DInfo(n.shape,s.shape,i,c,a,u,!1,p),m;if(f.filterHeight===1&&f.filterWidth===1&&f.dilationHeight===1&&f.dilationWidth===1&&f.strideHeight===1&&f.strideWidth===1&&(f.padInfo.type==="SAME"||f.padInfo.type==="VALID"))m=ci({x:n,filter:s,convInfo:f,backend:t});else if(f.strideWidth<=2&&p==="channelsLast"&&S().getBool("WEBGL_EXP_CONV")){let x=new ao(f),h=[[f.padInfo.top,f.padInfo.left],[f.strideHeight,f.strideWidth],[f.dilationHeight,f.dilationWidth],[f.inHeight,f.inWidth]];m=t.runWebGLProgram(x,[n,s],"float32",h)}else if(S().getBool("WEBGL_CONV_IM2COL"))m=ui({x:n,filter:s,convInfo:f,backend:t});else{let x=new io(f);m=t.runWebGLProgram(x,[n,s],"float32")}let d=R({inputs:{x:m},backend:t,attrs:{shape:f.outShape}});return t.disposeIntermediateTensorInfo(m),d}var ox={kernelName:on,backendName:"webgl",kernelFunc:w1};var pi=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideHeight,o=e.strideWidth,n=e.padInfo.top,s=e.padInfo.left,i=e.dataFormat==="channelsLast";this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int d2 = coords.w;

        // Convolve x(?, ?, d1) with dy(:, :, d2) to get dw(wR, wC, d1, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${n};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              ${i?`float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);`:`float dyValue = getDy(b, d2, yR, yC);
              float xValue = getX(b, d1, xR, xC);
              dotProd += (xValue * dyValue);`}
            }
          }
        }
        setOutput(dotProd);
      }
    `}},fi=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterHeight,o=e.filterWidth,n=e.strideHeight,s=e.strideWidth,i=e.dataFormat==="channelsLast",a=t-1-e.padInfo.top,l=o-1-e.padInfo.left,c=i?1:2,u=i?2:3,p=i?3:1;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[${p}];

        ivec2 dyCorner = ivec2(coords[${c}], coords[${u}]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        // Convolve dy(?, ?, d2) with w(:, :, d1, d2) to compute dx(xR, xC, d1).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            for (int d2 = 0; d2 < ${e.outChannels}; d2++) {

              if (${i}) {
                float xValue = getDy(batch, idyR, idyC, d2);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              } else {
                float xValue = getDy(batch, d2, idyR, idyC);
                float wValue = getW(wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }

            }
          }
        }
        setOutput(dotProd);
      }
    `}},mi=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideDepth,o=e.strideHeight,n=e.strideWidth,s=e.padInfo.front,i=e.padInfo.top,a=e.padInfo.left;this.userCode=`
      void main() {
        ivec5 coords = getOutputCoords();
        int wF = coords.x;
        int wR = coords.y;
        int wC = coords.z;
        int d1 = coords.w;
        int d2 = coords.u;

        float dotProd = 0.0;

        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yF = 0; yF < ${e.outDepth}; yF++) {
            int xF = wF + yF * ${t} - ${s};

            if (xF < 0 || xF >= ${e.inDepth}) {
              continue;
            }

            for (int yR = 0; yR < ${e.outHeight}; yR++) {
              int xR = wR + yR * ${o} - ${i};

              if (xR < 0 || xR >= ${e.inHeight}) {
                continue;
              }

              for (int yC = 0; yC < ${e.outWidth}; yC++) {
                int xC = wC + yC * ${n} - ${a};

                if (xC < 0 || xC >= ${e.inWidth}) {
                  continue;
                }

                float dyValue = getDy(b, yF, yR, yC, d2);
                float xValue = getX(b, xF, xR, xC, d1);
                dotProd += (xValue * dyValue);
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}},di=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterDepth,o=e.filterHeight,n=e.filterWidth,s=e.strideDepth,i=e.strideHeight,a=e.strideWidth,l=t-1-e.padInfo.front,c=o-1-e.padInfo.top,u=n-1-e.padInfo.left;this.userCode=`
      const ivec3 pads = ivec3(${l}, ${c}, ${u});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.u;


        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyFCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        float dotProd = 0.0;
        for (int wF = 0; wF < ${t}; wF++) {
          float dyF = float(dyFCorner + wF) / ${s}.0;

          if (dyF < 0.0 || dyF >= ${e.outDepth}.0 || fract(dyF) > 0.0) {
            continue;
          }
          int idyF = int(dyF);

          int wFPerm = ${t} - 1 - wF;

          for (int wR = 0; wR < ${o}; wR++) {
            float dyR = float(dyRCorner + wR) / ${i}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
              fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            int wRPerm = ${o} - 1 - wR;

            for (int wC = 0; wC < ${n}; wC++) {
              float dyC = float(dyCCorner + wC) / ${a}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              int wCPerm = ${n} - 1 - wC;

              for (int d2 = 0; d2 < ${e.outChannels}; d2++) {
                float xValue = getDy(batch, idyF, idyR, idyC, d2);
                float wValue = getW(wFPerm, wRPerm, wCPerm, d1, d2);
                dotProd += xValue * wValue;
              }
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function S1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n,dy:s}=e,{strides:i,pad:a,dataFormat:l,dimRoundingMode:c,filterShape:u}=o,p=y.convertConv2DDataFormat(l),f=y.computeConv2DInfo(n.shape,u,i,1,a,c,!1,p),m=new pi(f);return t.runWebGLProgram(m,[n,s],"float32")}var nx={kernelName:Kc,backendName:"webgl",kernelFunc:S1};var hi=class{constructor(e){this.variableNames=["dy","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"strides",type:"vec2"}],this.outputShape=e.inShape,this.enableShapeUniforms=H(this.outputShape.length);let t=e.filterHeight,o=e.filterWidth,n=t-1-e.padInfo.top,s=o-1-e.padInfo.left;this.userCode=`
      const ivec2 pads = ivec2(${n}, ${s});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];

        ivec2 dyCorner = ivec2(coords[1], coords[2]) - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        vec4 result = vec4(0.);
        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / strides[0];
          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);
          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            int wCPerm = ${o} - 1 - wC;

            float dyC = float(dyCCorner + wC) / strides[1];
            bool idyCVal = (dyC >= 0.0) && (dyC < ${e.outWidth}.0)
              && (fract(dyC) == 0.0);
            int idyC = int(dyC);

            float dyC2 = float(dyCCorner + wC + 1) / strides[1];
            bool idyCVal2 = (dyC2 >= 0.0) && (dyC2 < ${e.outWidth}.0)
              && (fract(dyC2) == 0.0);
            int idyC2 = int(dyC2);

            if (idyCVal && idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec4 dySample2 = (idyC / 2 == idyC2 / 2) ?
                  dySample : getDy(batch, idyR, idyC2, d2);

                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));

                dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample2.xy : dySample2.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC, d2);
                vec2 dyValue = mod(float(idyC), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.xy += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            } else if (idyCVal2) {
              for (int d2 = 0; d2 < ${e.outChannels}; d2 += 2) {
                vec4 wValue = getW(wRPerm, wCPerm, d1, d2);
                vec4 dySample = getDy(batch, idyR, idyC2, d2);
                vec2 dyValue = mod(float(idyC2), 2.) == 0. ?
                  dySample.xy : dySample.zw;
                result.zw += vec2(dot(dyValue, wValue.xy),
                  dot(dyValue, wValue.zw));
              }
            }
          }
        }
        setOutput(result);
      }
    `}};function v1(r){let{inputs:e,backend:t,attrs:o}=r,{dy:n,filter:s}=e,{inputShape:i,strides:a,pad:l,dataFormat:c,dimRoundingMode:u}=o,p=y.convertConv2DDataFormat(c),f=y.computeConv2DInfo(i,s.shape,a,1,l,u,!1,p);if(S().getBool("WEBGL_PACK_CONV2DTRANSPOSE")&&p==="channelsLast"){let m=[[f.strideHeight,f.strideWidth]],d=new hi(f);return t.runWebGLProgram(d,[n,s],"float32",m)}else{let m=new fi(f);return t.runWebGLProgram(m,[n,s],"float32")}}var sx={kernelName:qc,backendName:"webgl",kernelFunc:v1};function I1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n,filter:s}=e,{strides:i,pad:a,dilations:l}=o,c=y.computeConv3DInfo(n.shape,s.shape,i,l,a),u=new ii(c);return t.runWebGLProgram(u,[n,s],"float32")}var ix={kernelName:Xc,backendName:"webgl",kernelFunc:I1};function T1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n,dy:s}=e,{strides:i,pad:a,filterShape:l}=o,c=y.computeConv3DInfo(n.shape,l,i,1,a),u=new mi(c);return t.runWebGLProgram(u,[n,s],"float32")}var ax={kernelName:jc,backendName:"webgl",kernelFunc:T1};function $1(r){let{inputs:e,backend:t,attrs:o}=r,{dy:n,filter:s}=e,{pad:i,strides:a,inputShape:l}=o,c=y.computeConv3DInfo(l,s.shape,a,1,i),u=new di(c);return t.runWebGLProgram(u,[n,s],"float32")}var lx={kernelName:Yc,backendName:"webgl",kernelFunc:$1};var R1=Ye+`
  return cos(x);
`,N1=`
  vec4 result = cos(x);
  bvec4 isNaN = isnan(x);
  ${Ue}
  return result;
`,k1=P({opSnippet:R1,packedOpSnippet:N1}),cx={kernelName:"Cos",backendName:"webgl",kernelFunc:k1};var A1=`
  float e2x = exp(-x);
  return (e2x + 1.0 / e2x) / 2.0;
`,F1=P({opSnippet:A1}),ux={kernelName:Zc,backendName:"webgl",kernelFunc:F1};var gi=class{constructor(e,t,o,n,s){this.variableNames=["Image","Boxes","BoxInd"],this.outputShape=[];let[i,a,l,c]=e,[u]=t,[p,f]=o;this.outputShape=[u,p,f,c];let m=n==="bilinear"?1:0,[d,x]=[`${a-1}.0`,`${l-1}.0`],[h,g,C]=p>1?[`${(a-1)/(p-1)}`,"(y2-y1) * height_ratio",`y1*${d} + float(y)*(height_scale)`]:["0.0","0.0",`0.5 * (y1+y2) * ${d}`],[w,v,$]=f>1?[`${(l-1)/(f-1)}`,"(x2-x1) * width_ratio",`x1*${x} + float(x)*(width_scale)`]:["0.0","0.0",`0.5 * (x1+x2) * ${x}`];this.userCode=`
      const float height_ratio = float(${h});
      const float width_ratio = float(${w});
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int y = coords[1];
        int x = coords[2];
        int d = coords[3];

        // get box vals
        float y1 = getBoxes(b,0);
        float x1 = getBoxes(b,1);
        float y2 = getBoxes(b,2);
        float x2 = getBoxes(b,3);

        // get image in batch index
        int bInd = round(getBoxInd(b));
        if(bInd < 0 || bInd >= ${i}) {
          return;
        }

        float height_scale = ${g};
        float width_scale = ${v};

        float in_y = ${C};
        if( in_y < 0.0 || in_y > ${d} ) {
          setOutput(float(${s}));
          return;
        }
        float in_x = ${$};
        if( in_x < 0.0 || in_x > ${x} ) {
          setOutput(float(${s}));
          return;
        }

        vec2 sourceFracIndexCR = vec2(in_x,in_y);
        if(${m} == 1) {
          // Compute the four integer indices.
          ivec2 sourceFloorCR = ivec2(sourceFracIndexCR);
          ivec2 sourceCeilCR = ivec2(ceil(sourceFracIndexCR));

          float topLeft = getImage(b, sourceFloorCR.y, sourceFloorCR.x, d);
          float bottomLeft = getImage(b, sourceCeilCR.y, sourceFloorCR.x, d);
          float topRight = getImage(b, sourceFloorCR.y, sourceCeilCR.x, d);
          float bottomRight = getImage(b, sourceCeilCR.y, sourceCeilCR.x, d);

          vec2 fracCR = sourceFracIndexCR - vec2(sourceFloorCR);

          float top = topLeft + (topRight - topLeft) * fracCR.x;
          float bottom = bottomLeft + (bottomRight - bottomLeft) * fracCR.x;
          float newValue = top + (bottom - top) * fracCR.y;
          setOutput(newValue);
        } else {
          // Compute the coordinators of nearest neighbor point.
          ivec2 sourceNearestCR = ivec2(floor(
            sourceFracIndexCR + vec2(0.5,0.5)));
          float newValue = getImage(b, sourceNearestCR.y, sourceNearestCR.x, d);
          setOutput(newValue);
        }
      }
    `}};var _1=r=>{let{inputs:e,backend:t,attrs:o}=r,{image:n,boxes:s,boxInd:i}=e,{cropSize:a,method:l,extrapolationValue:c}=o,u=new gi(n.shape,s.shape,a,l,c);return t.runWebGLProgram(u,[n,s,i],"float32")},px={kernelName:nn,backendName:"webgl",kernelFunc:_1};var fr;(function(r){r.Prod="*",r.Sum="+"})(fr||(fr={}));var zo=class{constructor(e,t,o,n){this.op=e,this.outputShape=t,this.variableNames=["x"],this.customUniforms=[{name:"index",type:"float"}];let s=this.outputShape.length,i=this.op===fr.Prod?"1.0":"0.0",a=o?i:`getX(${fx(s,"coords",this.op)})`,l=this.outputShape[this.outputShape.length-1],c="",u="";o?(c=n?`end != ${l-1}`:"end != 0",u=n?"end + 1":"end - 1"):(c=n?`end + pow2 < ${l}`:"end >= pow2",u=n?"end + pow2":"end - pow2"),this.userCode=`
      void main() {
        ${U(s)} coords = getOutputCoords();
        int end = ${mx(s,"coords",this.op)};
        float val = ${a};
        int pow2 = int(pow(2.0, index));
        if (${c}) {
          int idx = ${u};
          ${mx(s,"coords",this.op)} = idx;
          val ${this.op}= getX(${fx(s,"coords",this.op)});
        }
        setOutput(val);
      }
    `}};function fx(r,e,t){if(r===1)return`${e}`;if(r===2)return`${e}.x, ${e}.y`;if(r===3)return`${e}.x, ${e}.y, ${e}.z`;if(r===4)return`${e}.x, ${e}.y, ${e}.z, ${e}.w`;throw new Error(`Cumulative ${t} for rank ${r} is not yet supported`)}function mx(r,e,t){if(r===1)return`${e}`;if(r===2)return`${e}.y`;if(r===3)return`${e}.z`;if(r===4)return`${e}.w`;throw new Error(`Cumulative ${t} for rank ${r} is not yet supported`)}function xi(r,e,t,o,n,s){let i=e.shape.length,a=y.getAxesPermutation([o],i),l=e;a!=null&&(l=Y({inputs:{x:e},backend:t,attrs:{perm:a}}));let c=y.getInnerMostAxes(1,i)[0];if(c!==i-1)throw new Error(`WebGL cumprod shader expects an inner-most axis=${e.shape.length-1} but got axis=${o}`);let u=l.shape[c],p=re({inputs:{x:l},backend:t});for(let f=0;f<=Math.ceil(Math.log2(u))-1;f++){let m=new zo(r,l.shape,!1,s),d=[[f]],x=p;p=t.runWebGLProgram(m,[p],p.dtype,d),t.disposeIntermediateTensorInfo(x)}if(n){let f=new zo(r,l.shape,n,s),m=p;p=t.runWebGLProgram(f,[p],p.dtype),t.disposeIntermediateTensorInfo(m)}if(a!=null){let f=y.getUndoAxesPermutation(a),m=Y({inputs:{x:p},backend:t,attrs:{perm:f}});return t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(l),m}return p}function D1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{axis:s,exclusive:i,reverse:a}=o;return xi(fr.Prod,n,t,s,i,a)}var dx={kernelName:Qc,backendName:"webgl",kernelFunc:D1};function P1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{axis:s,exclusive:i,reverse:a}=o;return xi(fr.Sum,n,t,s,i,a)}var hx={kernelName:Jc,backendName:"webgl",kernelFunc:P1};function O1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n,weights:s}=e,{size:i,binaryOutput:a}=o;if(n.shape.length===1){let l=t.readSync(n.dataId),c=t.readSync(s.dataId),u=Fs(l,c,s.dtype,s.shape,i);return t.makeTensorInfo([i],s.dtype,u)}else if(n.shape.length===2){let l=t.bufferSync(n),c=t.bufferSync(s),u=eh(l,c,i,a);return t.makeTensorInfo(u.shape,s.dtype,u.values)}throw new Error(`Error in denseBincount: input must be at most rank 2, but got rank${n.shape.length}.`)}var gx={kernelName:eu,backendName:"webgl",kernelFunc:O1};var bi=class{constructor(e,t,o){this.variableNames=["x"],this.outputShape=[],this.outputShape=e,this.blockSize=t,this.dataFormat=o,this.userCode=`
    void main() {
      ivec4 coords = getOutputCoords();
      int b = coords[0];
      int h = ${this.getHeightCoordString()};
      int w = ${this.getWidthCoordString()};
      int d = ${this.getDepthCoordString()};

      int in_h = h / ${t};
      int offset_h = imod(h, ${t});
      int in_w = w / ${t};
      int offset_w = imod(w, ${t});
      int offset_d = (offset_h * ${t} + offset_w) *
        ${this.getOutputDepthSize()};
      int in_d = d + offset_d;

      float result = ${this.getInputSamplingString()};
      setOutput(result);
    }
  `}getHeightCoordString(){return this.dataFormat==="NHWC"?"coords[1]":"coords[2]"}getWidthCoordString(){return this.dataFormat==="NHWC"?"coords[2]":"coords[3]"}getDepthCoordString(){return this.dataFormat==="NHWC"?"coords[3]":"coords[1]"}getOutputDepthSize(){return this.dataFormat==="NHWC"?this.outputShape[3]:this.outputShape[1]}getInputSamplingString(){return this.dataFormat==="NHWC"?"getX(b, in_h, in_w, in_d)":"getX(b, in_d, in_h, in_w)"}};function L1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{blockSize:s,dataFormat:i}=o,a=n.shape[0],l=i==="NHWC"?n.shape[1]:n.shape[2],c=i==="NHWC"?n.shape[2]:n.shape[3],u=i==="NHWC"?n.shape[3]:n.shape[1],p=l*s,f=c*s,m=u/(s*s),d=i==="NHWC"?[a,p,f,m]:[a,m,p,f],x=new bi(d,s,i);return t.runWebGLProgram(x,[n],n.dtype)}var xx={kernelName:sn,backendName:"webgl",kernelFunc:L1};var lo=class{constructor(e,t=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=H(this.outputShape.length);let i=e.filterHeight,a=e.filterWidth,l=e.outChannels/e.inChannels,c="",u="";o&&(n?c=`float activation(float a) {
          float b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?c=`float activation(float a) {
          float b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:c=`
          float activation(float x) {
            ${o}
          }
        `,u="result = activation(result);");let p=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${c}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${l};
        int q = d2 - d1 * ${l};

        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        // Convolve x(?, ?, d1) with w(:, :, d1, q) to get y(yR, yC, d2).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        // TO DO(dsmilkov): Flatten the two for loops and vec4 the operations.
        for (int wR = 0; wR < ${i}; wR++) {
          int xR = xRCorner + wR * dilations[0];

          if (xR < 0 || xR >= inDims[0]) {
            continue;
          }

          for (int wC = 0; wC < ${a}; wC++) {
            int xC = xCCorner + wC * dilations[1];

            if (xC < 0 || xC >= inDims[1]) {
              continue;
            }

            float xVal = getX(batch, xR, xC, d1);
            float wVal = getW(wR, wC, d1, q);
            dotProd += xVal * wVal;
          }
        }

        float result = dotProd;
        ${p}
        ${u}
        setOutput(result);
      }
    `}};var co=class{constructor(e,t=!1,o=null,n=!1,s=!1){this.variableNames=["x","W"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"pads",type:"ivec2"},{name:"strides",type:"ivec2"},{name:"dilations",type:"ivec2"},{name:"inDims",type:"ivec2"}],this.outputShape=e.outShape,this.enableShapeUniforms=H(this.outputShape.length);let i=e.outChannels/e.inChannels,a=e.padInfo.left,l=e.strideWidth,c=e.dilationWidth,u=e.filterHeight,p=e.filterWidth,f=p,m=`
      int xR; int xC; int xCOffset;
      vec4 wTexel; vec4 previous; vec4 final;`;for(let g=0;g<p;g++)m+=`
          vec4 xTexelC${g*2};
          int xTexelC${g*2}Ready;
          vec4 xTexelC${g*2+1};
          int xTexelC${g*2+1}Ready;
          vec4 xC${g};`;m+=`
    for (int r = 0; r < ${u}; r++) {
      `;for(let g=0;g<p;g++)m+=`
          xTexelC${g*2} = vec4(0.0);
          xTexelC${g*2}Ready = 0;
          xTexelC${g*2+1} = vec4(0.0);
          xTexelC${g*2+1}Ready = 0;
          xC${g} = vec4(0.0);`;m+=`
        xR = xRCorner + r * dilations[0];
        if (xR >=0 && xR < inDims[0]) {
      `;for(let g=0;g<(f+1)/2;g++){let C=g*2;if(m+=`
          xC = xCCorner + ${C*c};
          `,l===1){if(C<p&&(a%2===1?(m+=`
                xCOffset = xC + 1;
                if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xCOffset, d1);

                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }
              `,c===1&&C>0?m+=`
                xC${C} = vec4(xTexelC${C-2}.zw, xTexelC${C}.xy);
                `:m+=`
                  xCOffset = xC + 1 - 2;

                  if (xCOffset >= 0 && xCOffset < inDims[1]) {
                    previous = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      previous.zw = vec2(0.0);
                    }

                    xC${C} = vec4(previous.zw, xTexelC${C}.xy);
                  } else {
                    xC${C} = vec4(0.0, 0.0, xTexelC${C}.xy);
                  }
                  `):m+=`
                if (xC >= 0 && xC < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }

                xC${C} = xTexelC${C};
                `,C+1<p)){let w=a%2===0?b.nearestLargerEven(c):c;c%2===0&&a%2===1||c%2!==0&&a%2!==1?(m+=`
                  xCOffset = xC + imod(pads[1], 2) + ${w};

                  if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C+1}Ready == 0) {
                    xTexelC${C+1} = getX(batch, xR, xCOffset, d1);

                    // Need to manually clear unused channels in case
                    // we're reading from recycled texture.
                    if (xCOffset + 1 >= inDims[1]) {
                      xTexelC${C+1}.zw = vec2(0.0);
                    }
                    xTexelC${C+1}Ready = 1;
                  }
                  `,c>1?m+=`
                    xCOffset -= 2;
                    if (xCOffset >= 0 && xCOffset < inDims[1]) {
                     previous = getX(batch, xR, xCOffset, d1);
                     xC${C+1} = vec4(previous.zw, xTexelC${C+1}.xy);
                    } else {
                     xC${C+1} = vec4(0.0, 0.0, xTexelC${C+1}.xy);
                    }
                    `:m+=`
                    xC${C+1} = vec4(xTexelC${C}.zw, xTexelC${C+1}.xy);
                    `):w===1?m+=`
                    xC${C+1} = xTexelC${C};
                    `:m+=`
                    xCOffset = xC + ${w};

                    if (xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C+1}Ready == 0) {
                      xTexelC${C+1} = getX(batch, xR, xCOffset, d1);
                      if (xCOffset + 1 >= inDims[1]) {
                        xTexelC${C+1}.zw = vec2(0.0);
                      }
                      xTexelC${C+1}Ready = 1;
                    }

                    xC${C+1} = xTexelC${C+1};
                    `}}else C<p&&(a%2===1?(m+=`
                xCOffset = xC + 1 - strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xCOffset, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }

                if(xC + 1 >= 0 && xC + 1 < inDims[1] && xTexelC${C+1}Ready == 0) {
                  xTexelC${C+1} = getX(batch, xR, xC + 1, d1);
                  // Need to manually clear unused channels in case
                  // we're reading from recycled texture.
                  if (xC + 2 >= inDims[1]) {
                    xTexelC${C+1}.zw = vec2(0.0);
                  }
                  xTexelC${C+1}Ready = 1;
                }

                xC${C} = vec4(xTexelC${C}.zw, xTexelC${C+1}.zw);
              `,C+1<p&&(m+=`
                  final = vec4(0.0);
                  xCOffset = xC + 1 + strides[1];
                  if(xCOffset >= 0 && xCOffset < inDims[1]) {
                    final = getX(batch, xR, xCOffset, d1);
                  }
                  xC${C+1} = vec4(xTexelC${C+1}.xy, final.xy);
                `)):(m+=`
                if(xC >= 0 && xC < inDims[1] && xTexelC${C}Ready == 0) {
                  xTexelC${C} = getX(batch, xR, xC, d1);
                  if (xC + 1 >= inDims[1]) {
                    xTexelC${C}.zw = vec2(0.0);
                  }
                  xTexelC${C}Ready = 1;
                }

                xCOffset = xC + strides[1];
                if(xCOffset >= 0 && xCOffset < inDims[1] && xTexelC${C+1}Ready == 0) {
                  xTexelC${C+1} = getX(batch, xR, xCOffset, d1);
                  if (xCOffset + 1 >= inDims[1]) {
                    xTexelC${C+1}.zw = vec2(0.);
                  }
                  xTexelC${C+1}Ready = 1;
                }

                xC${C} = vec4(
                  xTexelC${C}.xy, xTexelC${C+1}.xy);
              `,C+1<p&&(m+=`
                  xC${C+1} = vec4(xTexelC${C}.zw, xTexelC${C+1}.zw);
                `)));C<p&&(m+=`
            wTexel = getW(r, ${C}, d1, q);
            dotProd += xC${C} * vec4(wTexel.xz, wTexel.xz);
          `,C+1<p&&(m+=`
              wTexel = getW(r, ${C+1}, d1, q);
              dotProd += xC${C+1} * vec4(wTexel.xz, wTexel.xz);
            `))}m+=`
    }
  `,m+=`
      }
    `;let d="",x="";o&&(n?d=`vec4 activation(vec4 a) {
          vec4 b = getPreluActivationWeightsAtOutCoords();
          ${o}
        }`:s?d=`vec4 activation(vec4 a) {
          vec4 b = getLeakyreluAlphaAtOutCoords();
          ${o}
        }`:d=`vec4 activation(vec4 x) {
          ${o}
        }`,x="result = activation(result);");let h=t?"result += getBiasAtOutCoords();":"";t&&this.variableNames.push("bias"),n&&this.variableNames.push("preluActivationWeights"),s&&this.variableNames.push("leakyreluAlpha"),this.userCode=`
      ${d}

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        ivec2 xRCCorner = coords.yz * strides - pads;
        int d2 = coords.w;
        int d1 = d2 / ${i};
        int q = d2 - d1 * ${i};
        int xRCorner = xRCCorner.x;
        int xCCorner = xRCCorner.y;

        //intialize dotProd with a small epsilon seems to reduce GPU accuracy loss.
        vec4 dotProd = vec4(0.000000000000001);

        ${m}

        vec4 result = dotProd - vec4(0.000000000000001);
        ${h}
        ${x}
        setOutput(result);
      }
    `}};function M1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n,filter:s}=e,{strides:i,pad:a,dilations:l,dimRoundingMode:c}=o,u=l;u==null&&(u=[1,1]),b.assert(y.eitherStridesOrDilationsAreOne(i,u),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${i} and dilations '${u}'`);let p=y.computeConv2DInfo(n.shape,s.shape,i,u,a,c,!0),f;S().getBool("WEBGL_PACK_DEPTHWISECONV")&&p.strideWidth<=2&&p.outChannels/p.inChannels===1?f=new co(p):f=new lo(p);let m=[[p.padInfo.top,p.padInfo.left],[p.strideHeight,p.strideWidth],[p.dilationHeight,p.dilationWidth],[p.inHeight,p.inWidth]];return t.runWebGLProgram(f,[n,s],"float32",m)}var bx={kernelName:tu,backendName:"webgl",kernelFunc:M1};var Ci=class{constructor(e){this.variableNames=["x","dy"],this.outputShape=e.filterShape;let t=e.strideHeight,o=e.strideWidth,n=e.padInfo.top,s=e.padInfo.left,i=e.outChannels/e.inChannels;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int wR = coords.x;
        int wC = coords.y;
        int d1 = coords.z;
        int dm = coords.w;
        int d2 = d1 * ${i} + dm;

        float dotProd = 0.0;

        // TO DO: Vec4 over the batch size
        for (int b = 0; b < ${e.batchSize}; b++) {
          for (int yR = 0; yR < ${e.outHeight}; yR++) {
            int xR = wR + yR * ${t} - ${n};

            if (xR < 0 || xR >= ${e.inHeight}) {
              continue;
            }

            for (int yC = 0; yC < ${e.outWidth}; yC++) {
              int xC = wC + yC * ${o} - ${s};

              if (xC < 0 || xC >= ${e.inWidth}) {
                continue;
              }

              float dyValue = getDy(b, yR, yC, d2);
              float xValue = getX(b, xR, xC, d1);
              dotProd += (xValue * dyValue);
            }
          }
        }
        setOutput(dotProd);
      }
    `}},yi=class{constructor(e){this.variableNames=["dy","W"],this.outputShape=e.inShape;let t=e.filterHeight,o=e.filterWidth,n=e.strideHeight,s=e.strideWidth,i=t-1-e.padInfo.top,a=o-1-e.padInfo.left,l=e.outChannels/e.inChannels;this.userCode=`
      const ivec2 pads = ivec2(${i}, ${a});

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords[0];
        int d1 = coords[3];
        ivec2 dyCorner = coords.yz - pads;
        int dyRCorner = dyCorner.x;
        int dyCCorner = dyCorner.y;

        float dotProd = 0.0;

        for (int wR = 0; wR < ${t}; wR++) {
          float dyR = float(dyRCorner + wR) / ${n}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          int wRPerm = ${t} - 1 - wR;

          for (int wC = 0; wC < ${o}; wC++) {
            float dyC = float(dyCCorner + wC) / ${s}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            int wCPerm = ${o} - 1 - wC;

            // TO DO: Vec4 over the channelMul
            for (int dm = 0; dm < ${l}; dm++) {
              int d2 = d1 * ${l} + dm;
              float xValue = getDy(batch, idyR, idyC, d2);
              float wValue = getW(wRPerm, wCPerm, d1, dm);
              dotProd += xValue * wValue;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function B1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n,dy:s}=e,{strides:i,dilations:a,pad:l,dimRoundingMode:c,filterShape:u}=o,p=y.computeConv2DInfo(n.shape,u,i,a,l,c,!0),f=new Ci(p);return t.runWebGLProgram(f,[n,s],"float32")}var Cx={kernelName:ru,backendName:"webgl",kernelFunc:B1};function U1(r){let{inputs:e,backend:t,attrs:o}=r,{dy:n,filter:s}=e,{strides:i,dilations:a,pad:l,dimRoundingMode:c,inputShape:u}=o,p=y.computeConv2DInfo(u,s.shape,i,a,l,c,!0),f=new yi(p);return t.runWebGLProgram(f,[n,s],"float32")}var yx={kernelName:ou,backendName:"webgl",kernelFunc:U1};var wi=class{constructor(e){this.variableNames=["X"],this.outputShape=[e,e],this.userCode=`
      void main() {
          ivec2 coords = getOutputCoords();
          float val = coords[0] == coords[1] ? getX(coords[0]) : 0.0;
          setOutput(val);
      }
    `}};function V1(r){let{inputs:e,backend:t}=r,{x:o}=e,n=[...o.shape,...o.shape],s=b.sizeFromShape(o.shape),i=R({inputs:{x:o},backend:t,attrs:{shape:[s]}}),a=new wi(s),l=t.runWebGLProgram(a,[i],i.dtype),c=R({inputs:{x:l},backend:t,attrs:{shape:n}});return t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(l),c}var wx={kernelName:nu,backendName:"webgl",kernelFunc:V1};var Si=class{constructor(e){this.variableNames=["x","W"],this.outputShape=e.outShape;let{inHeight:t,inWidth:o,padInfo:n,strideHeight:s,strideWidth:i,filterHeight:a,filterWidth:l,dilationHeight:c,dilationWidth:u}=e,{top:p,left:f}=n;this.userCode=`
      const ivec2 strides = ivec2(${s}, ${i});
      const ivec2 pads = ivec2(${p}, ${f});
      const float neg_infinity = -3.4e38;

      void main() {
        ivec4 coords = getOutputCoords();
        int batch = coords.x;
        int d1 = coords.w;
        ivec2 outTopLeftCorner =
            coords.yz * strides - pads;
        int hBeg = outTopLeftCorner.x;
        int wBeg = outTopLeftCorner.y;

        float curVal = neg_infinity;
        for (int h = 0; h < ${a}; h++) {
          int hIn = hBeg + h * ${c};

          if (hIn >= 0 && hIn < ${t}) {
            for (int w = 0; w < ${l}; w++) {
              int wIn = wBeg + w * ${u};

              if (wIn >= 0 && wIn < ${o}) {
                float xVal = getX(batch, hIn, wIn, d1);
                float wVal = getW(h, w, d1);

                float val = xVal + wVal;
                if (val > curVal) {
                  curVal = val;
                }
              }
            }
          }
        }

        float result = curVal;
        setOutput(result);
      }
    `}};function W1(r){let{inputs:e,backend:t,attrs:o}=r,{x:n,filter:s}=e,{strides:i,pad:a,dilations:l}=o,c=y.computeDilation2DInfo(n.shape,s.shape,i,a,"NHWC",l),u,p=new Si(c);u=t.runWebGLProgram(p,[n,s],"float32");let f=R({inputs:{x:u},backend:t,attrs:{shape:c.outShape}});return t.disposeIntermediateTensorInfo(u),f}var Sx={kernelName:su,backendName:"webgl",kernelFunc:W1};function G1(r){let{inputs:e,backend:t,attrs:o}=r,{equation:n}=o,s=e,{allDims:i,summedDims:a,idDims:l}=y.decodeEinsumEquation(n,s.length);y.checkEinsumDimSizes(i.length,l,s);let{path:c,steps:u}=y.getEinsumComputePath(a,l),p=u.length,f=null,m=i.length,d=[];for(let x=0;x<p;++x){for(let h of u[x]){let{permutationIndices:g,expandDims:C}=y.getEinsumPermutation(m,l[h]),w;y.isIdentityPermutation(g)?w=s[h]:(w=Y({inputs:{x:s[h]},backend:t,attrs:{perm:g}}),d.push(w));let v=w.shape.slice();for(let $=0;$<C.length;++$)v.splice(C[$],0,1);b.arraysEqual(w.shape,v)||(w=R({inputs:{x:w},backend:t,attrs:{shape:v}}),d.push(w)),f===null?f=w:(f=Wo({inputs:{a:w,b:f},backend:t}),d.push(f))}x<p-1&&(c[x]>=0&&(f=cr({inputs:{x:f},backend:t,attrs:{axis:c[x]-(i.length-m),keepDims:!1}}),d.push(f)),m--)}for(let x of d)x!==f&&t.disposeIntermediateTensorInfo(x);return f}var vx={kernelName:ln,backendName:"webgl",kernelFunc:G1};var z1="return (x >= 0.0) ? x : (exp(x) - 1.0);",H1=`
  vec4 result;

  result.r = (x.r >= 0.0) ? x.r : (exp(x.r) - 1.0);
  result.g = (x.g >= 0.0) ? x.g : (exp(x.g) - 1.0);
  result.b = (x.b >= 0.0) ? x.b : (exp(x.b) - 1.0);
  result.a = (x.a >= 0.0) ? x.a : (exp(x.a) - 1.0);

  return result;
`,K1=P({opSnippet:z1,packedOpSnippet:H1}),Ix={kernelName:"Elu",backendName:"webgl",kernelFunc:K1};var q1="return (b >= 0.0) ? a : a * (b + 1.0);",X1=`
  vec4 bGTEZero = vec4(greaterThanEqual(b, vec4(0.)));
  return (bGTEZero * a) + ((vec4(1.0) - bGTEZero) * (a * (b + vec4(1.0))));
`,j1=r=>{let{inputs:e,backend:t}=r,{dy:o,y:n}=e,s=S().getBool("WEBGL_PACK_BINARY_OPERATIONS")?new Be(X1,o.shape,n.shape):new ke(q1,o.shape,n.shape);return t.runWebGLProgram(s,[o,n],o.dtype)},Tx={kernelName:iu,backendName:"webgl",kernelFunc:j1};var Y1=`
  return vec4(equal(a, b));
`,Z1="return float(a == b);",Q1=G({opSnippet:Z1,packedOpSnippet:Y1,dtype:"bool",cpuKernelImpl:sh}),$x={kernelName:cn,backendName:"webgl",kernelFunc:Q1};var eT=`
  // Error function is calculated approximately with elementary function.
  // See "Handbook of Mathematical Functions with Formulas,
  // Graphs, and Mathematical Tables", Abramowitz and Stegun.
  float p = ${y.ERF_P};
  float a1 = ${y.ERF_A1};
  float a2 = ${y.ERF_A2};
  float a3 = ${y.ERF_A3};
  float a4 = ${y.ERF_A4};
  float a5 = ${y.ERF_A5};

  float sign = sign(x);
  x = abs(x);
  float t = 1.0 / (1.0 + p * x);
  return sign * (1.0 - (((((a5*t + a4)*t) + a3)*t + a2)*t + a1)*t*exp(-x*x));
`,tT=P({opSnippet:eT}),Ex={kernelName:"Erf",backendName:"webgl",kernelFunc:tT};var rT=Ye+`
  return exp(x);
`,oT=`
  vec4 result = exp(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,pc=P({opSnippet:rT,packedOpSnippet:oT,cpuKernelImpl:ih,dtype:"float32"}),Rx={kernelName:"Exp",backendName:"webgl",kernelFunc:pc};function vi(r){let{inputs:e,attrs:t,backend:o}=r,{dim:n}=t,{input:s}=e,i=s.shape.length,a=s.shape.slice(),l=n;return n<0&&(b.assert(-(i+1)<=n,()=>`Axis must be in the interval [${-(i+1)}, ${i}]`),l=i+n+1),a.splice(l,0,1),R({inputs:{x:s},backend:o,attrs:{shape:a}})}var Nx={kernelName:un,backendName:"webgl",kernelFunc:vi};var kx="return exp(x) - 1.0;",nT=P({opSnippet:kx,packedOpSnippet:kx,cpuKernelImpl:ah}),Ax={kernelName:pn,backendName:"webgl",kernelFunc:nT};var Ho=class{constructor(e,t,o){this.variableNames=["real","imag"];let n=t[1];this.outputShape=t;let s=o?`2.0 * ${Math.PI}`:`-2.0 * ${Math.PI}`,i=o?`${n}.0`:"1.0",a;if(e==="real")a="return real * expR - imag * expI;";else if(e==="imag")a="return real * expI + imag * expR;";else throw new Error(`FFT component must be either "real" or "imag", got ${e}.`);this.userCode=`
      const float exponentMultiplier = ${s};

      float unaryOpComplex(float real, float expR, float imag, float expI) {
        ${a}
      }

      float mulMatDFT(int batch, int index) {
        float indexRatio = float(index) / float(${n});
        float exponentMultiplierTimesIndexRatio =
            exponentMultiplier * indexRatio;

        float result = 0.0;

        for (int i = 0; i < ${n}; i++) {
          // x = (-2|2 * PI / N) * index * i;
          float x = exponentMultiplierTimesIndexRatio * float(i);
          float expR = cos(x);
          float expI = sin(x);
          float real = getReal(batch, i);
          float imag = getImag(batch, i);

          result +=
              unaryOpComplex(real, expR, imag, expI) / ${i};
        }

        return result;
      }

      void main() {
        ivec2 coords = getOutputCoords();
        setOutput(mulMatDFT(coords[0], coords[1]));
      }
    `}};function Ii(r,e,t){let o=t.texData.get(r.dataId),n=b.sizeFromShape(r.shape),s=r.shape[r.shape.length-1],i=n/s,a=R({inputs:{x:r},backend:t,attrs:{shape:[i,s]}}),l=a.shape,c=new Ho("real",l,e),u=new Ho("imag",l,e),p=[{dataId:o.complexTensorInfos.real.dataId,dtype:o.complexTensorInfos.real.dtype,shape:l},{dataId:o.complexTensorInfos.imag.dataId,dtype:o.complexTensorInfos.imag.dtype,shape:l}],f=t.runWebGLProgram(c,p,"float32"),m=t.runWebGLProgram(u,p,"float32"),d=Ae({inputs:{real:f,imag:m},backend:t});t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(m);let x=R({inputs:{x:d},backend:t,attrs:{shape:r.shape}});return t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(d),x}function iT(r){let{inputs:e,backend:t}=r,{input:o}=e;return Ii(o,!1,t)}var Fx={kernelName:"FFT",backendName:"webgl",kernelFunc:iT};var Ti=class{constructor(e,t){this.outputShape=[],this.customUniforms=[{name:"value",type:"float"}],this.variableNames=["x"],this.outputShape=e,this.userCode=`
      void main() {
        // Input can be obtained from uniform value.
        setOutput(value);
      }
    `}};function Rt(r){let{backend:e,attrs:t}=r,{shape:o,value:n}=t,{dtype:s}=t;if(s=s||b.inferDtype(n),s==="string"){let i=b.getArrayFromDType(s,b.sizeFromShape(o));return i.fill(n),e.makeTensorInfo(o,s,i)}else{let i=new Ti(o,n),a=[[n]];return e.runWebGLProgram(i,[],s,a)}}var _x={kernelName:fn,backendName:"webgl",kernelFunc:Rt};var $i=class{constructor(e){this.variableNames=["Image"],this.outputShape=[];let t=e[2];this.outputShape=e,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];

          int coordX = ${t} - x - 1;
          float outputValue;
          if(coordX >= 0 && coordX < ${t}) {
            outputValue = getImage(coords[0], coords[1], coordX, coords[3]);
          } else {
            outputValue = getImage(coords[0], coords[1], coords[2], coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var Dx={kernelName:mn,backendName:"webgl",kernelFunc:({inputs:r,backend:e})=>{let{image:t}=r,o=e,n=new $i(t.shape);return o.runWebGLProgram(n,[t],t.dtype)}};var Px="return floor(x);",aT=P({opSnippet:Px,packedOpSnippet:Px,cpuKernelImpl:lh}),Ox={kernelName:dn,backendName:"webgl",kernelFunc:aT};var lT=`
  float s = sign(a) * sign(b);
  int ia = round(a);
  int ib = round(b);
  if (ib != 0) {
    // Windows (D3D) wants guaranteed non-zero int division at compile-time.
    return float(idiv(ia, ib, s));
  } else {
    return NAN;
  }
`,cT=`
  ivec4 ia = round(a);
  ivec4 ib = round(b);
  bvec4 cond = notEqual(ib, ivec4(0));
  ivec4 result = ivec4(0);
  vec4 s = sign(a) * sign(b);

  // Windows (D3D) wants guaranteed non-zero int division at compile-time.
  if (cond[0]) {
    result[0] = idiv(ia[0], ib[0], s[0]);
  }
  if (cond[1]) {
    result[1] = idiv(ia[1], ib[1], s[1]);
  }
  if (cond[2]) {
    result[2] = idiv(ia[2], ib[2], s[2]);
  }
  if (cond[3]) {
    result[3] = idiv(ia[3], ib[3], s[3]);
  }
  return vec4(result);
`,uT=G({opSnippet:lT,packedOpSnippet:cT,dtype:"int32"}),Lx={kernelName:vr,backendName:"webgl",kernelFunc:uT};var Ei=class{constructor(e){this.variableNames=["A"];let t=Q(),[o,n]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];
        vec2 uv = (vec2(texC, texR) + halfCR) / vec2(${n}.0, ${o}.0);

        vec4 values = ${t.texture2D}(A, uv);
        float value;
        if (depth == 0) {
          value = values.r;
        } else if (depth == 1) {
          value = values.g;
        } else if (depth == 2) {
          value = values.b;
        } else if (depth == 3) {
          value = values.a;
        }

        setOutput(floor(value * 255.0 + 0.5));
      }
    `}};var Ri=class{constructor(e){this.variableNames=["A"],this.packedInputs=!1,this.packedOutput=!0;let t=Q(),[o,n]=e;this.outputShape=e,this.userCode=`
      void main() {
        ivec3 coords = getOutputCoords();
        int texR = coords[0];
        int texC = coords[1];
        int depth = coords[2];

        vec4 result = vec4(0.);

        for(int row=0; row<=1; row++) {
          for(int col=0; col<=1; col++) {
            texC = coords[1] + row;
            depth = coords[2] + col;

            vec2 uv = (vec2(texC, texR) + halfCR) /
                       vec2(${n}.0, ${o}.0);
            vec4 values = ${t.texture2D}(A, uv);
            float value;
            if (depth == 0) {
              value = values.r;
            } else if (depth == 1) {
              value = values.g;
            } else if (depth == 2) {
              value = values.b;
            } else if (depth == 3) {
              value = values.a;
            }

            result[row * 2 + col] = floor(value * 255.0 + 0.5);
          }
        }

        ${t.output} = result;
      }
    `}};var Mx={kernelName:bo,backendName:"webgl",kernelFunc:pT},uo,fc=S().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");function pT(r){let{inputs:e,backend:t,attrs:o}=r,{pixels:n}=e,{numChannels:s}=o,i=typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement,a=typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement,[l,c]=i?[n.videoWidth,n.videoHeight]:[n.width,n.height],u=[c,l],p=[c,l,s];if(a||i){let x=S().getBool("CANVAS2D_WILL_READ_FREQUENTLY_FOR_GPU");(uo==null||x!==fc)&&(fc=x,uo=document.createElement("canvas").getContext("2d",{willReadFrequently:fc})),uo.canvas.width=l,uo.canvas.height=c,uo.drawImage(n,0,0,l,c),n=uo.canvas}let f=t.makeTensorInfo(u,"int32");t.texData.get(f.dataId).usage=de.PIXELS,t.gpgpu.uploadPixelDataToTexture(t.getTexture(f.dataId),n);let m=S().getBool("WEBGL_PACK")?new Ri(p):new Ei(p),d=t.runWebGLProgram(m,[f],"int32");return t.disposeData(f.dataId),d}function fT(r){let{inputs:e,backend:t,attrs:o}=r,{x:n,filter:s,bias:i,preluActivationWeights:a}=e,{strides:l,pad:c,dataFormat:u,dilations:p,dimRoundingMode:f,activation:m,leakyreluAlpha:d}=o,x=y.convertConv2DDataFormat(u),h=y.computeConv2DInfo(n.shape,s.shape,l,p,c,f,!1,x),g,C=[],w=i!=null,v=a!=null,$=m==="leakyrelu",F=()=>{let k=[n,s],L=(B,W)=>{if(W==="NCHW"&&B.shape.length===1&&B.shape[0]!==1){let z=R({inputs:{x:B},backend:t,attrs:{shape:[B.shape[0],1,1]}});return C.push(z),z}return B};if(w&&k.push(L(i,u)),v&&k.push(L(a,u)),$){let B=t.makeTensorInfo([],"float32",b.createScalarValue(d,"float32"));k.push(B),C.push(B)}return k};if(h.filterHeight===1&&h.filterWidth===1&&h.dilationHeight===1&&h.dilationWidth===1&&h.strideHeight===1&&h.strideWidth===1&&(h.padInfo.type==="SAME"||h.padInfo.type==="VALID"))g=ci({x:n,filter:s,convInfo:h,backend:t,bias:i,activation:m,preluActivationWeights:a,leakyreluAlpha:d});else if(h.strideWidth<=2&&x==="channelsLast"&&S().getBool("WEBGL_EXP_CONV")){let k=m?$t(m,!0):null,L=new ao(h,w,k,v,$),B=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],W=F();g=t.runWebGLProgram(L,W,"float32",B)}else if(S().getBool("WEBGL_CONV_IM2COL"))g=ui({x:n,filter:s,convInfo:h,backend:t,bias:i,activation:m,preluActivationWeights:a,leakyreluAlpha:d});else{let k=m?$t(m,!1):null,L=new io(h,w,k,v,$),B=F();g=t.runWebGLProgram(L,B,"float32")}let A=R({inputs:{x:g},backend:t,attrs:{shape:h.outShape}});return C.push(g),C.forEach(k=>t.disposeIntermediateTensorInfo(k)),A}var Bx={kernelName:fp,backendName:"webgl",kernelFunc:fT};function mT(r){let{inputs:e,backend:t,attrs:o}=r,{x:n,filter:s,bias:i,preluActivationWeights:a}=e,{strides:l,pad:c,dilations:u,dimRoundingMode:p,activation:f,leakyreluAlpha:m}=o,d=[],x=u;x==null&&(x=[1,1]),b.assert(y.eitherStridesOrDilationsAreOne(l,x),()=>`Error in depthwiseConv2d: Either strides or dilations must be 1. Got strides ${l} and dilations '${x}'`);let h=y.computeConv2DInfo(n.shape,s.shape,l,x,c,p,!0),g=S().getBool("WEBGL_PACK_DEPTHWISECONV")&&h.strideWidth<=2&&h.outChannels/h.inChannels===1,C=f?$t(f,g):null,w=[n,s],v=i!=null,$=a!=null,F=f==="leakyrelu";if(v&&w.push(i),$&&w.push(a),F){let B=t.makeTensorInfo([],"float32",b.createScalarValue(m,"float32"));w.push(B),d.push(B)}let A;g?A=new co(h,v,C,$,F):A=new lo(h,v,C,$,F);let k=[[h.padInfo.top,h.padInfo.left],[h.strideHeight,h.strideWidth],[h.dilationHeight,h.dilationWidth],[h.inHeight,h.inWidth]],L=t.runWebGLProgram(A,w,"float32",k);return d.forEach(B=>t.disposeIntermediateTensorInfo(B)),L}var Ux={kernelName:mp,backendName:"webgl",kernelFunc:mT};var Ni=class{constructor(e,t,o,n){this.sliceDim=e,this.strides=t,this.paramsShape=n,this.variableNames=["x","indices"],this.outputShape=o;let s=U(o.length),i=`
    int index;`;for(let a=0;a<this.sliceDim;a++)i+=`
          index = round(getIndices(coords[0], ${a}));
          out_of_bounds = out_of_bounds || index < 0;
          out_of_bounds = out_of_bounds || index >= ${this.paramsShape[a]};
          flattenIndex += index * ${this.strides[a]};`;this.userCode=`
         void main() {
          ${s} coords = getOutputCoords();
          int flattenIndex = 0;
          bool out_of_bounds = false;

          ${i}

          setOutput(out_of_bounds ? 0.0 : getX(flattenIndex, coords[1]));
        }
      `}};function dT(r){let{inputs:e,backend:t}=r,{params:o,indices:n}=e,s=n.shape,i=s[s.length-1],a=b.sizeFromShape(o.shape),[l,c,u,p]=y.prepareAndValidate(o,n),f=R({inputs:{x:n},backend:t,attrs:{shape:[c,i]}}),m=R({inputs:{x:o},backend:t,attrs:{shape:[b.sizeFromShape(o.shape)/u,u]}});if(t.shouldExecuteOnCPU([o,n])||o.dtype==="string"){let g=t.readSync(n.dataId),C=t.bufferSync(o),w=ch(g,C,o.dtype,c,i,u,p,o.shape,a);return t.makeTensorInfo(l,o.dtype,w.values)}let d=new Ni(i,p,[c,u],o.shape),x=t.runWebGLProgram(d,[m,f],m.dtype),h=R({inputs:{x},backend:t,attrs:{shape:l}});return t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(x),h}var Vx={kernelName:cu,backendName:"webgl",kernelFunc:dT};var ki=class{constructor(e,t){this.variableNames=["A","indices"],this.outputShape=t,this.rank=t.length;let o=U(this.rank),n=hT(e,2);this.userCode=`
      void main() {
        ${o} resRC = getOutputCoords();
        int index = int(getIndices(resRC.x, resRC.z));
        float inBounds = (index >= 0) && (index < ${e[2]}) ? 1.0 : 0.0;
        setOutput(inBounds * getA(${n}));
      }
    `}};function hT(r,e){let t=["resRC.x","resRC.y","resRC.z","resRC.w"],o=[];for(let n=0;n<r.length;n++)n===2?o.push("index"):o.push(`${t[n]}`);return o.join()}function mc(r){let{inputs:e,backend:t,attrs:o}=r,{x:n,indices:s}=e,{axis:i,batchDims:a}=o,l=b.parseAxisParam(i,n.shape)[0];if(S().get("DEBUG")){let C=t.readSync(s.dataId),w=n.shape[l];for(let v=0;v<C.length;++v){let $=C[v];b.assert($<=w-1&&$>=0,()=>`GatherV2: the index value ${$} is not in [0, ${w-1}]`)}}let c=y.segment_util.collectGatherOpShapeInfo(n,s,l,a),u=b.sizeFromShape(s.shape),p=[],f=R({inputs:{x:n},backend:t,attrs:{shape:[c.batchSize,c.outerSize,c.dimSize,c.sliceSize]}}),m=R({inputs:{x:s},backend:t,attrs:{shape:[c.batchSize,u/c.batchSize]}});p.push(f),p.push(m);let d=[c.batchSize,c.outerSize,u/c.batchSize,c.sliceSize];if(t.shouldExecuteOnCPU([n,s])||n.dtype==="string"){let C=t.bufferSync(m),w=t.bufferSync(f),v=uh(w,C,d);return p.forEach($=>t.disposeIntermediateTensorInfo($)),t.makeTensorInfo(c.outputShape,v.dtype,v.values)}let x=new ki(f.shape,d),h=t.runWebGLProgram(x,[f,m],f.dtype);p.push(h);let g=R({inputs:{x:h},backend:t,attrs:{shape:c.outputShape}});return p.forEach(C=>t.disposeIntermediateTensorInfo(C)),g}var Wx={kernelName:lu,backendName:"webgl",kernelFunc:mc};var gT="return float(a > b);",xT=`
  return vec4(greaterThan(a, b));
`,bT=G({opSnippet:gT,packedOpSnippet:xT,cpuKernelImpl:ph,dtype:"bool"}),Gx={kernelName:Ir,backendName:"webgl",kernelFunc:bT};var CT="return float(a >= b);",yT=`
  return vec4(greaterThanEqual(a, b));
`,wT=G({opSnippet:CT,packedOpSnippet:yT,dtype:"bool",cpuKernelImpl:fh}),zx={kernelName:hn,backendName:"webgl",kernelFunc:wT};function ST(r){let{inputs:e,backend:t}=r,{input:o}=e;return Ii(o,!0,t)}var Hx={kernelName:uu,backendName:"webgl",kernelFunc:ST};var vT="return float(!isnan(x) && !isinf(x));",IT=P({opSnippet:vT,dtype:"bool"}),Kx={kernelName:fu,backendName:"webgl",kernelFunc:IT};var TT="return float(isinf(x));",$T=P({opSnippet:TT,dtype:"bool"}),qx={kernelName:mu,backendName:"webgl",kernelFunc:$T};var ET="return float(isnan(x));",RT=P({opSnippet:ET,dtype:"bool"}),Xx={kernelName:du,backendName:"webgl",kernelFunc:RT};var NT="return float(a < b);",kT=`
  return vec4(lessThan(a, b));
`,AT=G({opSnippet:NT,packedOpSnippet:kT,cpuKernelImpl:mh,dtype:"bool"}),jx={kernelName:xn,backendName:"webgl",kernelFunc:AT};var FT="return float(a <= b);",_T=`
  return vec4(lessThanEqual(a, b));
`,DT=G({opSnippet:FT,packedOpSnippet:_T,cpuKernelImpl:dh,dtype:"bool"}),Yx={kernelName:Tr,backendName:"webgl",kernelFunc:DT};function PT(r){let{backend:e,attrs:t}=r,{start:o,stop:n,num:s}=t,i=hh(o,n,s);return e.makeTensorInfo([i.length],"float32",i)}var Zx={kernelName:hu,backendName:"webgl",kernelFunc:PT};var OT=Ye+`
  return x < 0.0 ? 0./0. : log(x);
`,LT=`
  vec4 result = log(x);
  bvec4 isNaN = isnan(x);
  result.r = isNaN.r ? x.r : (x.r < 0.0 ? 0./0. : result.r);
  result.g = isNaN.g ? x.g : (x.g < 0.0 ? 0./0. : result.g);
  result.b = isNaN.b ? x.b : (x.b < 0.0 ? 0./0. : result.b);
  result.a = isNaN.a ? x.a : (x.a < 0.0 ? 0./0. : result.a);
  return result;
`,MT=P({opSnippet:OT,packedOpSnippet:LT,cpuKernelImpl:gh}),Qx={kernelName:"Log",backendName:"webgl",kernelFunc:MT};var BT=Ye+`
  return log(1.0 + x);
`,UT=P({opSnippet:BT}),Jx={kernelName:gu,backendName:"webgl",kernelFunc:UT};var VT="return float(a >= 1.0 && b >= 1.0);",WT=`
  return vec4(
    vec4(greaterThanEqual(a, vec4(1.0))) *
    vec4(greaterThanEqual(b, vec4(1.0))));
`,GT=G({opSnippet:VT,packedOpSnippet:WT,dtype:"bool"}),eb={kernelName:xu,backendName:"webgl",kernelFunc:GT};var zT="return float(!(x >= 1.0));",HT=P({opSnippet:zT}),tb={kernelName:bu,backendName:"webgl",kernelFunc:HT};var KT="return float(a >= 1.0 || b >= 1.0);",qT=`
  return min(
    vec4(greaterThanEqual(a, vec4(1.0))) +
    vec4(greaterThanEqual(b, vec4(1.0))),
    vec4(1.0));
`,XT=G({opSnippet:KT,packedOpSnippet:qT,dtype:"bool"}),rb={kernelName:Cu,backendName:"webgl",kernelFunc:XT};var Ai=class{constructor(e,t,o,n,s){this.variableNames=["x"],this.outputShape=[];let i=t,a=e[3]-1;this.outputShape=e;let l,c=`float(${o}) + float(${n}) * sum`;s===.5?l=`inversesqrt(${c})`:s===1?l=`1.0/(${c})`:l=`exp(log(${c}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];
        int d = coords[3];
        float x = getX(b, r, c, d);
        float sum = 0.0;
        for (int j = -${i}; j <= ${i}; j++) {
          int idx = d + j;
          if (idx >= 0 && idx <=  ${a}) {
            float z = getX(b, r, c, idx);
            sum += z * z;
          }
        }
        float val = x * ${l};
        setOutput(val);
      }
    `}};var Fi=class{constructor(e,t,o,n,s){this.variableNames=["x"],this.outputShape=[],this.packedInputs=!0,this.packedOutput=!0;let i=t,a=e[3]-1;this.outputShape=e;let l,c=`float(${o}) + float(${n}) * sum`;s===.5?l=`inversesqrt(${c})`:s===1?l=`1.0/(${c})`:l=`exp(log(${c}) * float(-${s}));`,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords.x;
        int r = coords.y;
        int c = coords.z;
        int d = coords.w;

        bool hasNextCol = d < ${this.outputShape[3]};
        bool hasNextRow = c < ${this.outputShape[2]};

        vec4 sum = vec4(0.);
        vec4 xFragAtOutputCoords = getX(b, r, c, d);

        vec4 xAtOutputCoords = vec4(
          getChannel(xFragAtOutputCoords, vec2(c, d)),
          hasNextCol ?
            getChannel(xFragAtOutputCoords, vec2(c, d + 1)) : 0.0,
          hasNextRow ?
            getChannel(xFragAtOutputCoords , vec2(c + 1, d)) : 0.0,
          (hasNextRow && hasNextCol) ?
            getChannel(xFragAtOutputCoords, vec2(c + 1, d + 1)) : 0.0
        );

        int firstChannel = d - ${i};
        vec2 cache = vec2(0.);
        if(firstChannel >= 0){
          vec4 firstChannelFrag = getX(b, r, c, firstChannel);
          cache.x = getChannel(firstChannelFrag, vec2(c, firstChannel));
            if(hasNextRow){
              cache.y = getChannel(firstChannelFrag, vec2(c + 1, firstChannel));
            }
        }

        ivec2 depth = ivec2(d, d + 1);
        for (int j = - ${i}; j <= ${i}; j++) {
          ivec2 idx = depth + j;
          bvec2 aboveLowerBound = greaterThanEqual(idx, ivec2(0));
          bvec2 belowUpperBound = lessThanEqual(idx, ivec2(${a}));

          bool depthInRange = aboveLowerBound.x && belowUpperBound.x;
          bool depthPlusOneInRange = aboveLowerBound.y && belowUpperBound.y;

          if(depthInRange || depthPlusOneInRange){
            vec4 z = vec4(0.);
            vec4 xFragAtCurrentDepth;
            z.xz = cache.xy;
            if(depthPlusOneInRange && hasNextCol){
              xFragAtCurrentDepth = idx.y != d ?
                getX(b, r, c, idx.y) : xFragAtOutputCoords;
              z.y = getChannel(xFragAtCurrentDepth, vec2(c, idx.y));
              if(hasNextRow){
                z.w = getChannel(xFragAtCurrentDepth, vec2(c + 1, idx.y));
              }
            }
            cache.xy = z.yw;
            sum += z * z;
          }
        }
        vec4 result = xAtOutputCoords * ${l};
        setOutput(result);
      }
    `}};var YT=r=>{let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{depthRadius:s,bias:i,alpha:a,beta:l}=o,c=S().getBool("WEBGL_PACK_NORMALIZATION")?new Fi(n.shape,s,i,a,l):new Ai(n.shape,s,i,a,l);return t.runWebGLProgram(c,[n],n.dtype)},ob={kernelName:"LRN",backendName:"webgl",kernelFunc:YT};var _i=class{constructor(e,t,o,n,s){this.variableNames=["inputImage","outputImage","dy"],this.outputShape=[],this.outputShape=e,this.depth=e[3],this.depthRadius=t,this.bias=o,this.alpha=n,this.beta=s,this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int r = coords[1];
        int c = coords[2];

        float result = 0.0;
        for (int d = 0; d < ${this.depth}; ++d) {
          int depthBegin = int(max(0.0, float(d - ${t})));
          int depthEnd = int(min(float(${this.depth}),
              float(d + ${t} + 1)));

          const int MIN_DEPTH_BEGIN = 0;
          const int MAX_DEPTH_END = ${this.depth};

          float norm = 0.0;
          for (int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k) {
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd) {
              norm += getInputImage(b, r, c, k) * getInputImage(b, r, c, k);
            }
            else {
              break;
            }
          }

          norm = float(${n}) * norm + float(${o});

          for(int k = MIN_DEPTH_BEGIN; k < MAX_DEPTH_END; ++k){
            if (k < depthBegin){
              continue;
            }
            else if (k >= depthBegin && k < depthEnd){
              float dyi = -2.0 * float(${n})
                * float(${s})
                * getInputImage(b, r, c, k) * getOutputImage(b, r, c, d)
                / norm;
              if (k == d) {
                dyi += pow(norm, -1.0 * ${s});
              }
              if (k == coords[3]) {
                dyi *= getDy(b, r, c, d);
                result += dyi;
              }
            }
            else {
              break;
            }
          }
      }
      setOutput(result);
      }
    `}};var ZT=r=>{let{inputs:e,backend:t,attrs:o}=r,{x:n,y:s,dy:i}=e,{depthRadius:a,bias:l,alpha:c,beta:u}=o,p=new _i(n.shape,a,l,c,u);return t.runWebGLProgram(p,[n,s,i],n.dtype)},nb={kernelName:yu,backendName:"webgl",kernelFunc:ZT};function sb(r,e,t,o){let n=b.sizeFromShape(e),i=b.sizeFromShape(r.shape)/n,a=R({inputs:{x:r},attrs:{shape:[i,n]},backend:o}),l=Ve(a,r.dtype,"max",o),c=R({inputs:{x:l},attrs:{shape:t},backend:o});return o.disposeIntermediateTensorInfo(a),o.disposeIntermediateTensorInfo(l),c}function dc(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{reductionIndices:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=y.getAxesPermutation(c,a),p=u!=null,f=t.shouldExecuteOnCPU([n]),m=n;if(p){if(f){let w=t.texData.get(m.dataId).values,v=new Array(a);for(let A=0;A<v.length;A++)v[A]=n.shape[u[A]];let $=lr(w,n.shape,n.dtype,u,v);m=t.makeTensorInfo(v,n.dtype);let F=t.texData.get(m.dataId);F.values=$}else m=Mt(n,u,t);c=y.getInnerMostAxes(c.length,a)}y.assertAxesAreInnerMostDims("max",c,a);let[d,x]=y.computeOutAndReduceShapes(m.shape,c),h=d;i&&(h=y.expandShapeToKeepDim(d,l));let g;if(f){let w=t.texData.get(m.dataId).values,v=xh(w,b.sizeFromShape(x),h,n.dtype);g=t.makeTensorInfo(h,n.dtype);let $=t.texData.get(g.dataId);$.values=v}else g=sb(m,x,h,t);return p&&t.disposeIntermediateTensorInfo(m),g}var ib={kernelName:"Max",backendName:"webgl",kernelFunc:dc};var JT=oo+`
  return max(a, b);
`,e$=`
  vec4 result = vec4(max(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Ue+`
  return result;
`,t$=G({opSnippet:JT,packedOpSnippet:e$,cpuKernelImpl:bh}),ab={kernelName:$r,backendName:"webgl",kernelFunc:t$};function r$(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e;ht(n,"maxPool");let{filterSize:s,strides:i,pad:a,dimRoundingMode:l}=o,c=1;b.assert(y.eitherStridesOrDilationsAreOne(i,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${i} and dilations '${c}'`);let u=y.computePool2DInfo(n.shape,s,i,c,a,l);if(u.filterWidth===1&&u.filterHeight===1&&b.arraysEqual(u.inShape,u.outShape))return re({inputs:{x:n},backend:t});let p=new st(u,"max",!1);return t.runWebGLProgram(p,[n],n.dtype)}var lb={kernelName:wu,backendName:"webgl",kernelFunc:r$};function o$(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{filterSize:s,strides:i,pad:a,dataFormat:l,dimRoundingMode:c}=o,u=[1,1,1],p=y.computePool3DInfo(n.shape,s,i,u,a,c,l),f=new Bt(p,"max",!1);return t.runWebGLProgram(f,[n],n.dtype)}var cb={kernelName:vu,backendName:"webgl",kernelFunc:o$};var Di=class{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;let t=e.strideHeight,o=e.strideWidth,n=e.dilationHeight,s=e.effectiveFilterHeight,i=e.effectiveFilterWidth,a=s-1-e.padInfo.top,l=i-1-e.padInfo.left,c=s*i-1;this.userCode=`
      const ivec2 pads = ivec2(${a}, ${l});

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];

        ivec2 dyRCCorner = coords.yz - pads;
        int dyRCorner = dyRCCorner.x;
        int dyCCorner = dyRCCorner.y;

        // Convolve dy(?, ?, d) with pos mask(:, :, d) to get dx(xR, xC, d).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;
        for (int wR = 0; wR < ${s};
          wR += ${n}) {
          float dyR = float(dyRCorner + wR) / ${t}.0;

          if (dyR < 0.0 || dyR >= ${e.outHeight}.0 || fract(dyR) > 0.0) {
            continue;
          }
          int idyR = int(dyR);

          for (int wC = 0; wC < ${i}; wC++) {
            float dyC = float(dyCCorner + wC) / ${o}.0;

            if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                fract(dyC) > 0.0) {
              continue;
            }
            int idyC = int(dyC);

            float dyValue = getDy(b, idyR, idyC, d);
            int maxPosValue = ${c} - int(getMaxPos(b, idyR, idyC, d));

            // Get the current value, check it against the value from the
            // position matrix.
            int curPosValue = wR * ${i} + wC;
            float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

            dotProd += dyValue * mask;
          }
        }
        setOutput(dotProd);
      }
    `}},Pi=class{constructor(e){this.variableNames=["dy","maxPos"],this.outputShape=e.inShape;let t=e.strideDepth,o=e.strideHeight,n=e.strideWidth,s=e.dilationDepth,i=e.dilationHeight,a=e.dilationWidth,l=e.effectiveFilterDepth,c=e.effectiveFilterHeight,u=e.effectiveFilterWidth,p=l-1-e.padInfo.front,f=c-1-e.padInfo.top,m=u-1-e.padInfo.left,d=l*c*u-1;this.userCode=`
      const ivec3 pads = ivec3(${p}, ${f}, ${m});

      void main() {
        ivec5 coords = getOutputCoords();
        int batch = coords.x;
        int ch = coords.u;

        ivec3 dyCorner = ivec3(coords.y, coords.z, coords.w) - pads;
        int dyDCorner = dyCorner.x;
        int dyRCorner = dyCorner.y;
        int dyCCorner = dyCorner.z;

        // Convolve dy(?, ?, ?, ch) with pos mask(:, :, :, d) to get
        // dx(xD, xR, xC, ch).
        // ? = to be determined. : = across all values in that axis.
        float dotProd = 0.0;

        for (int wD = 0; wD < ${l};
           wD += ${s}) {
          float dyD = float(dyDCorner + wD) / ${t}.0;

          if (dyD < 0.0 || dyD >= ${e.outDepth}.0 || fract(dyD) > 0.0) {
            continue;
          }
          int idyD = int(dyD);

          for (int wR = 0; wR < ${c};
              wR += ${i}) {
            float dyR = float(dyRCorner + wR) / ${o}.0;

            if (dyR < 0.0 || dyR >= ${e.outHeight}.0 ||
                fract(dyR) > 0.0) {
              continue;
            }
            int idyR = int(dyR);

            for (int wC = 0; wC < ${u};
                wC += ${a}) {
              float dyC = float(dyCCorner + wC) / ${n}.0;

              if (dyC < 0.0 || dyC >= ${e.outWidth}.0 ||
                  fract(dyC) > 0.0) {
                continue;
              }
              int idyC = int(dyC);

              float dyValue = getDy(batch, idyD, idyR, idyC, ch);
              int maxPosValue = ${d} -
                  int(getMaxPos(batch, idyD, idyR, idyC, ch));

              // Get the current value, check it against the value from the
              // position matrix.
              int curPosValue =
                  wD * ${c} * ${u} +
                  wR * ${u} + wC;
              float mask = float(maxPosValue == curPosValue ? 1.0 : 0.0);

              dotProd += dyValue * mask;
            }
          }
        }
        setOutput(dotProd);
      }
    `}};function n$(r){let{inputs:e,backend:t,attrs:o}=r,{dy:n,input:s}=e,i=s,{filterSize:a,strides:l,pad:c,dimRoundingMode:u}=o,p=[1,1,1],f=y.computePool3DInfo(i.shape,a,l,p,c,u),m=new Bt(f,"max",!0),d=t.runWebGLProgram(m,[i],i.dtype),x=new Pi(f),h=t.runWebGLProgram(x,[n,d],i.dtype);return t.disposeIntermediateTensorInfo(d),h}var ub={kernelName:Iu,backendName:"webgl",kernelFunc:n$};function s$(r){let{inputs:e,backend:t,attrs:o}=r,{dy:n,input:s,output:i}=e,a=s;ht([s,i],"maxPoolGrad");let{filterSize:l,strides:c,pad:u,dimRoundingMode:p}=o,f=y.computePool2DInfo(a.shape,l,c,1,u,p),m=!0,d=new st(f,"max",m),x=t.runWebGLProgram(d,[a],a.dtype),h=new Di(f),g=t.runWebGLProgram(h,[n,x],a.dtype);return t.disposeIntermediateTensorInfo(x),g}var pb={kernelName:Su,backendName:"webgl",kernelFunc:s$};function fb(r,e,t,o){let n=new st(t,"max",!1),s=o.runWebGLProgram(n,[r],"float32");n=new st(t,"max",!0,!0,e);let i=o.runWebGLProgram(n,[r],"float32");return[s,i]}var mb={kernelName:Tu,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{x:o}=r,{filterSize:n,strides:s,pad:i,includeBatchInIndex:a}=e,l=t;b.assert(o.shape.length===4,()=>`Error in maxPool: input must be rank 4 but got rank ${o.shape.length}.`);let c=[1,1];b.assert(y.eitherStridesOrDilationsAreOne(s,c),()=>`Error in maxPool: Either strides or dilations must be 1. Got strides ${s} and dilations '${c}'`);let u=y.computePool2DInfo(o.shape,n,s,c,i),[p,f]=fb(o,a,u,l);return[p,f]}};function db(r,e,t,o){let n=b.sizeFromShape(e),i=b.sizeFromShape(r.shape)/n,a=R({inputs:{x:r},attrs:{shape:[i,n]},backend:o}),l=Ve(a,"float32","mean",o),c=R({inputs:{x:l},attrs:{shape:t},backend:o});return o.disposeIntermediateTensorInfo(a),o.disposeIntermediateTensorInfo(l),c}var hb={kernelName:$u,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{x:o}=r,{keepDims:n,axis:s}=e,i=t,a=o.shape.length,l=b.parseAxisParam(s,o.shape),c=l,u=y.getAxesPermutation(c,a),p=u!=null,f=i.shouldExecuteOnCPU([o]),m=[],d=o;if(p){if(f){let v=i.texData.get(d.dataId).values,$=new Array(a);for(let k=0;k<$.length;k++)$[k]=o.shape[u[k]];let F=lr(v,o.shape,o.dtype,u,$);d=i.makeTensorInfo($,o.dtype);let A=i.texData.get(d.dataId);A.values=F}else d=Mt(o,u,i);m.push(d),c=y.getInnerMostAxes(c.length,a)}y.assertAxesAreInnerMostDims("sum",c,a);let[x,h]=y.computeOutAndReduceShapes(d.shape,c),g=x;n&&(g=y.expandShapeToKeepDim(x,l));let C=db(d,h,g,i);for(let w of m)i.disposeIntermediateTensorInfo(w);return C}};function a$(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{axis:s,keepDims:i}=o,a=n.shape.length,l=b.parseAxisParam(s,n.shape),c=l,u=y.getAxesPermutation(c,a),p=n;u!=null&&(p=Y({inputs:{x:n},backend:t,attrs:{perm:u}}),c=y.getInnerMostAxes(c.length,n.shape.length)),y.assertAxesAreInnerMostDims("min",c,a);let[f,m]=y.computeOutAndReduceShapes(p.shape,c),d=b.sizeFromShape(m),x=R({inputs:{x:p},backend:t,attrs:{shape:[-1,d]}}),h=Ve(x,x.dtype,"min",t),g;if(i){let C=y.expandShapeToKeepDim(f,l);g=R({inputs:{x:h},backend:t,attrs:{shape:C}})}else g=R({inputs:{x:h},backend:t,attrs:{shape:f}});return t.disposeIntermediateTensorInfo(x),t.disposeIntermediateTensorInfo(h),u!=null&&t.disposeIntermediateTensorInfo(p),g}var gb={kernelName:"Min",backendName:"webgl",kernelFunc:a$};var l$=oo+`
  return min(a, b);
`,c$=`
  vec4 result = vec4(min(a, b));
  bvec4 isNaNA = isnan(a);
  bvec4 isNaNB = isnan(b);
  bvec4 isNaN = bvec4(isNaNA.x || isNaNB.x, isNaNA.y || isNaNB.y, isNaNA.z || isNaNB.z, isNaNA.w || isNaNB.w);
  `+Ue+`
  return result;
`,u$=G({opSnippet:l$,packedOpSnippet:c$,cpuKernelImpl:Ch}),xb={kernelName:bn,backendName:"webgl",kernelFunc:u$};var Oi=class{constructor(e,t,o){this.variableNames=["x"],this.outputShape=t.map((u,p)=>u[0]+e[p]+u[1]);let n=e.length,s=U(n),i=t.map(u=>u[0]).join(","),a=t.map((u,p)=>u[0]+e[p]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n),c=o==="reflect"?0:1;if(n===1){this.userCode=`
        int start = ${i};
        int end = ${a};

        void main() {
          int outC = getOutputCoords();
          if (outC < start) {
            outC = start * 2 - outC - ${c};
          } else if(outC >= end) {
            outC = (end - 1) * 2 - outC + ${c};
          }
          setOutput(getX(outC - start));
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${i});
      ${s} end = ${s}(${a});

      void main() {
        ${s} outC = getOutputCoords();
        for (int i = 0; i < ${n}; i++) {
          if (outC[i] < start[i]) {
            outC[i] = start[i] * 2 - outC[i] - ${c};
          } else if(outC[i] >= end[i]) {
            outC[i] = (end[i] - 1) * 2 - outC[i] + ${c};
          }
        }
        ${s} coords = outC - start;
        setOutput(getX(${l}));
      }
    `}};var Li=class{constructor(e,t,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=t.map((d,x)=>d[0]+e[x]+d[1]);let n=e.length,s=U(n),i=t.map(d=>d[0]).join(","),a=t.map((d,x)=>d[0]+e[x]).join(","),l=te("rc",n),c=te("source",n),u=`${l[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${c.slice(-2).join()})`,f=o==="reflect"?0:1,m="";if(n===1){let d=`
        ${s} source = rc;
        if (source < start) {
          source = start * 2 - source - ${f};
        } else if (source >= end) {
          source = (end - 1) * 2 - source + ${f};
        }
        source -= start;
      `;m=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${c.join()}), ${p});
        ${l[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${c.join()}), ${p});
        }
      `}else{let d=`
        ${s} source = rc;
        ${s} lt = ${s}(lessThan(source, start));
        ${s} gte = ${s}(greaterThanEqual(source, end));
        ${s} orig = 1 - (lt + gte);
        source = orig * source +
                lt * (start * 2 - source - ${f}) +
                gte * ((end - 1) * 2 - source + ${f});
        source -= start;
      `;m=`
        ${s} rc = outputLoc;
        ${d}
        result[0] = getChannel(getX(${c.join()}), ${p});
        ${l[n-1]} += 1;
        if(${u}) {
          ${d}
          result[1] = getChannel(getX(${c.join()}), ${p});
        }
        rc = outputLoc;
        ${l[n-2]} += 1;
        if(${l[n-2]} < ${this.outputShape[n-2]}) {
          ${d}
          result[2] = getChannel(getX(${c.join()}), ${p});
          ${l[n-1]} += 1;
          if(${u}) {
            ${d}
            result[3] = getChannel(getX(${c.join()}), ${p});
          }
        }
      `}this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${a});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${m}
        setOutput(result);
      }
    `}};var p$=({inputs:r,backend:e,attrs:t})=>{let{x:o}=r,{paddings:n,mode:s}=t,i=S().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Li(o.shape,n,s):new Oi(o.shape,n,s);return e.runWebGLProgram(i,[o],o.dtype)},bb={kernelName:Eu,backendName:"webgl",kernelFunc:p$};var m$=`if (b == 0.0) return NAN;
  return mod(a, b);`,d$=`
  vec4 result = mod(a, b);
  bvec4 isNaN = equal(b, vec4(0.0));
  `+Ue+`
  return result;
`,h$=G({opSnippet:m$,packedOpSnippet:d$}),Cb={kernelName:"Mod",backendName:"webgl",kernelFunc:h$};var Mi=class{constructor(e,t,o){this.variableNames=["probs"],this.customUniforms=[{name:"seed",type:"float"}],this.outputShape=[e,o],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];

        float r = random(seed);
        float cdf = 0.0;

        for (int i = 0; i < ${t-1}; i++) {
          cdf += getProbs(batch, i);

          if (r < cdf) {
            setOutput(float(i));
            return;
          }
        }

        // If no other event happened, last event happened.
        setOutput(float(${t-1}));
      }
    `}};var g$=`
if (a == b) {
  return 1.0;
};
return a / b;`,x$=`
  // vec4 one = vec4(equal(a, b));
  // return one + (vec4(1.0) - one) * a / b;
  vec4 result = a / b;
  if(a.x == b.x) {
    result.x = 1.;
  }
  if(a.y == b.y) {
    result.y = 1.;
  }
  if(a.z == b.z) {
    result.z = 1.;
  }
  if(a.w == b.w) {
    result.w = 1.;
  }

  return result;
`,hc=G({opSnippet:g$,packedOpSnippet:x$,checkOutOfBounds:!0}),yb={kernelName:an,backendName:"webgl",kernelFunc:hc};var wb="return a - b;",gc=G({opSnippet:wb,packedOpSnippet:wb,supportsComplex:!0,cpuKernelImpl:Uh}),Sb={kernelName:"Sub",backendName:"webgl",kernelFunc:gc};function xc(r){let{inputs:e,backend:t,attrs:o}=r,{logits:n}=e,{dim:s}=o,i=b.parseAxisParam([s],n.shape),a=dc({inputs:{x:n},backend:t,attrs:{reductionIndices:i,keepDims:!1}}),l=y.expandShapeToKeepDim(a.shape,i),c=R({inputs:{x:a},backend:t,attrs:{shape:l}}),u=gc({inputs:{a:n,b:c},backend:t}),p=pc({inputs:{x:u},backend:t}),f=cr({inputs:{x:p},backend:t,attrs:{axis:i,keepDims:!1}}),m=R({inputs:{x:f},backend:t,attrs:{shape:l}}),d=hc({inputs:{a:p,b:m},backend:t});return t.disposeIntermediateTensorInfo(a),t.disposeIntermediateTensorInfo(c),t.disposeIntermediateTensorInfo(u),t.disposeIntermediateTensorInfo(p),t.disposeIntermediateTensorInfo(f),t.disposeIntermediateTensorInfo(m),d}var vb={kernelName:Xu,backendName:"webgl",kernelFunc:xc};function b$(r){let{inputs:e,backend:t,attrs:o}=r,{logits:n}=e,{numSamples:s,seed:i,normalized:a}=o,l=a?n:xc({inputs:{logits:n},backend:t,attrs:{dim:n.shape.length-1}}),c=l.shape[0],u=l.shape[1],p=new Mi(c,u,s),f=[[i]],m=t.runWebGLProgram(p,[l],"int32",f);return a||t.disposeIntermediateTensorInfo(l),m}var Ib={kernelName:Ru,backendName:"webgl",kernelFunc:b$};var C$=ne+`
  return -x;
`,y$=`
  vec4 result = -x;
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`;function w$(r){let{inputs:e,backend:t}=r,{x:o}=e;if(t.shouldExecuteOnCPU([o])){let s=t.texData.get(o.dataId),[i,a]=wh(s.values,o.shape,o.dtype);return t.makeTensorInfo(a,o.dtype,i)}let n;return S().getBool("WEBGL_PACK_UNARY_OPERATIONS")?n=new Ne(o.shape,y$):n=new pe(o.shape,C$),t.runWebGLProgram(n,[o],o.dtype)}var Tb={kernelName:"Neg",backendName:"webgl",kernelFunc:w$};var S$=mt.nonMaxSuppressionV3Impl;function v$(r){y.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:o}=r,{boxes:n,scores:s}=e,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l}=o,c=t.readSync(n.dataId),u=t.readSync(s.dataId),{selectedIndices:p}=S$(c,u,i,a,l);return t.makeTensorInfo([p.length],"int32",new Int32Array(p))}var $b={kernelName:yn,backendName:"webgl",kernelFunc:v$};var I$=mt.nonMaxSuppressionV4Impl;function T$(r){y.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:o}=r,{boxes:n,scores:s}=e,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,padToMaxOutputSize:c}=o,u=t.readSync(n.dataId),p=t.readSync(s.dataId),{selectedIndices:f,validOutputs:m}=I$(u,p,i,a,l,c);return[t.makeTensorInfo([f.length],"int32",new Int32Array(f)),t.makeTensorInfo([],"int32",new Int32Array([m]))]}var Eb={kernelName:wn,backendName:"webgl",kernelFunc:T$};var $$=mt.nonMaxSuppressionV5Impl;function E$(r){y.warn("tf.nonMaxSuppression() in webgl locks the UI thread. Call tf.nonMaxSuppressionAsync() instead");let{inputs:e,backend:t,attrs:o}=r,{boxes:n,scores:s}=e,{maxOutputSize:i,iouThreshold:a,scoreThreshold:l,softNmsSigma:c}=o,u=t.readSync(n.dataId),p=t.readSync(s.dataId),f=i,m=a,d=l,x=c,{selectedIndices:h,selectedScores:g}=$$(u,p,f,m,d,x);return[t.makeTensorInfo([h.length],"int32",new Int32Array(h)),t.makeTensorInfo([g.length],"float32",new Float32Array(g))]}var Rb={kernelName:Sn,backendName:"webgl",kernelFunc:E$};var Bi=class{constructor(e,t,o,n){this.variableNames=["indices"],this.outputShape=[e,t],this.userCode=`
      void main() {
        ivec2 coords = getOutputCoords();
        int index = round(getIndices(coords.x));
        setOutput(mix(float(${n}), float(${o}),
                      float(index == coords.y)));
      }
    `}};var R$=r=>{let{inputs:e,backend:t,attrs:o}=r,{indices:n}=e,{dtype:s,depth:i,onValue:a,offValue:l}=o,c=b.sizeFromShape(n.shape),u=new Bi(c,i,a,l),p=R({inputs:{x:n},backend:t,attrs:{shape:[c]}}),f=t.runWebGLProgram(u,[p],s);t.disposeIntermediateTensorInfo(p);let m=[...n.shape,i],d=R({inputs:{x:f},backend:t,attrs:{shape:m}});return t.disposeIntermediateTensorInfo(f),d},Nb={kernelName:ku,backendName:"webgl",kernelFunc:R$};function Ko(r){let{inputs:e,backend:t}=r,{x:o}=e;if(o.dtype==="complex64"){let n=Et({inputs:{input:o},backend:t}),s=Ko({inputs:{x:n},backend:t}),i=pr({inputs:{input:o},backend:t}),a=Ko({inputs:{x:i},backend:t}),l=Ae({inputs:{real:s,imag:a},backend:t});return t.disposeIntermediateTensorInfo(n),t.disposeIntermediateTensorInfo(s),t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(a),l}else return Rt({attrs:{shape:o.shape,dtype:o.dtype,value:o.dtype==="string"?"":0},backend:t})}var kb={kernelName:Ln,backendName:"webgl",kernelFunc:Ko};function Ab(r){let{inputs:e,backend:t}=r,{x:o}=e;if(o.dtype==="string")throw new Error("onesLike is not supported under string dtype");if(o.dtype==="complex64"){let n=Et({inputs:{input:o},backend:t}),s=Ab({inputs:{x:n},backend:t}),i=pr({inputs:{input:o},backend:t}),a=Ko({inputs:{x:i},backend:t}),l=Ae({inputs:{real:s,imag:a},backend:t});return t.disposeIntermediateTensorInfo(n),t.disposeIntermediateTensorInfo(s),t.disposeIntermediateTensorInfo(i),t.disposeIntermediateTensorInfo(a),l}else return Rt({attrs:{shape:o.shape,dtype:o.dtype,value:1},backend:t})}var Fb={kernelName:Nu,backendName:"webgl",kernelFunc:Ab};function N$(r){let{inputs:e,backend:t,attrs:o}=r,{axis:n}=o;if(e.length===1)return vi({inputs:{input:e[0]},backend:t,attrs:{dim:n}});let s=e[0].shape,i=e[0].dtype;e.forEach(u=>{b.assertShapesMatch(s,u.shape,"All tensors passed to stack must have matching shapes"),b.assert(i===u.dtype,()=>"All tensors passed to stack must have matching dtypes")});let a=[],l=e.map(u=>{let p=vi({inputs:{input:u},backend:t,attrs:{dim:n}});return a.push(p),p}),c=uc({inputs:l,backend:t,attrs:{axis:n}});return a.forEach(u=>t.disposeIntermediateTensorInfo(u)),c}var _b={kernelName:Au,backendName:"webgl",kernelFunc:N$};var Ui=class{constructor(e,t,o){this.variableNames=["x"],this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((c,u)=>c[0]+e[u]+c[1]);let n=e.length,s=U(n),i=t.map(c=>c[0]).join(","),a=t.map((c,u)=>c[0]+e[u]).join(","),l=["coords[0]","coords[1]","coords[2]","coords[3]"].slice(0,n);if(n===1){this.userCode=`
        int start = ${i};
        int end = ${a};

        void main() {
          int outC = getOutputCoords();
          if (outC < start || outC >= end) {
            setOutput(value);
          } else {
            setOutput(getX(outC - start));
          }
        }
      `;return}this.userCode=`
      ${s} start = ${s}(${i});
      ${s} end = ${s}(${a});

      void main() {
        ${s} outC = getOutputCoords();
        if (any(lessThan(outC, start)) || any(greaterThanEqual(outC, end))) {
          setOutput(value);
        } else {
          ${s} coords = outC - start;
          setOutput(getX(${l}));
        }
      }
    `}};var Vi=class{constructor(e,t,o){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0,this.customUniforms=[{name:"value",type:"float"}],this.outputShape=t.map((x,h)=>x[0]+e[h]+x[1]);let n=e.length,s=U(n),i=t.map(x=>x[0]).join(","),a=t.map((x,h)=>x[0]+e[h]).join(","),l=te("rc",n),c=te("source",n),u=`${l[n-1]} < ${this.outputShape[n-1]}`,p=n===1?"source":`vec2(${c.slice(-2).join()})`,f=[`${s} rc = outputLoc;`,`${l[n-1]} += 1;
       if(${u}) {
      `,n===1?"":`}
       rc = outputLoc;
       ${l[n-2]} += 1;
       if(${l[n-2]} < ${this.outputShape[n-2]}) {`,n===1?"":`  ${l[n-1]} += 1;
         if(${u}) {`],m=n===1?"rc < start || rc >= end":"any(lessThan(rc, start)) || any(greaterThanEqual(rc, end))",d="";for(let x=0,h=n===1?2:4;x<h;x++)d+=`
        ${f[x]}
        if (${m}) {
          result[${x}] = float(value);
        } else {
          ${s} source = rc - start;
          result[${x}] = getChannel(getX(${c.join()}), ${p});
        }
      `;d+=n===1?"} ":"}}",this.userCode=`
      const ${s} start = ${s}(${i});
      const ${s} end = ${s}(${a});

      void main() {
        ${s} outputLoc = getOutputCoords();
        vec4 result = vec4(0.);
        ${d}
        setOutput(result);
      }
    `}};var bc=r=>{let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{paddings:s,constantValue:i}=o;if(b.sizeFromShape(n.shape)===0){let c=s.map((u,p)=>u[0]+n.shape[p]+u[1]);return Rt({backend:t,attrs:{shape:c,value:i,dtype:n.dtype}})}let a=S().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new Vi(n.shape,s,i):new Ui(n.shape,s,i),l=[[i]];return t.runWebGLProgram(a,[n],n.dtype,l)},Db={kernelName:Fu,backendName:"webgl",kernelFunc:bc};var k$=`
  if(a < 0.0 && floor(b) < b){
    return NAN;
  }
  if (b == 0.0) {
    return 1.0;
  }
  return (round(mod(b, 2.0)) != 1) ?
      pow(abs(a), b) : sign(a) * pow(abs(a), b);
`,A$=`
  // isModRound1 has 1 for components with round(mod(b, 2.0)) == 1, 0 otherwise.
  vec4 isModRound1 = vec4(equal(round(mod(b, 2.0)), ivec4(1)));
  vec4 multiplier = sign(a) * isModRound1 + (vec4(1.0) - isModRound1);
  vec4 result = multiplier * pow(abs(a), b);

  // Ensure that a^0 = 1, including 0^0 = 1 as this correspond to TF and JS
  bvec4 isExpZero = equal(b, vec4(0.0));
  result.r = isExpZero.r ? 1.0 : result.r;
  result.g = isExpZero.g ? 1.0 : result.g;
  result.b = isExpZero.b ? 1.0 : result.b;
  result.a = isExpZero.a ? 1.0 : result.a;

  bvec4 isNaN1 = lessThan(a, vec4(0.0));
  bvec4 isNaN2 = lessThan(floor(b), b);
  bvec4 isNaN = bvec4(isNaN1.x && isNaN2.x, isNaN1.y && isNaN2.y, isNaN1.z && isNaN2.z, isNaN1.w && isNaN2.w);
  `+Ue+`
  return result;
`,F$=G({opSnippet:k$,packedOpSnippet:A$}),Pb={kernelName:"Pow",backendName:"webgl",kernelFunc:F$};function _$(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{axis:s,keepDims:i}=o,a=n.shape.length,l=[],c=b.parseAxisParam(s,n.shape),u=c,p=y.getAxesPermutation(u,a),f=n;p!=null&&(f=Y({inputs:{x:n},backend:t,attrs:{perm:p}}),u=y.getInnerMostAxes(u.length,a),l.push(f)),y.assertAxesAreInnerMostDims("prod",u,a);let m;if(t.shouldExecuteOnCPU([f])){let d=t.texData.get(f.dataId).values,{outVals:x,outShape:h,outDtype:g}=vh(f.shape,f.dtype,d,u);m=t.makeTensorInfo(h,g,x)}else{let[d,x]=y.computeOutAndReduceShapes(f.shape,u),h=b.sizeFromShape(x),g=R({inputs:{x:f},backend:t,attrs:{shape:[-1,h]}}),C=Jt(n.dtype),w=Ve(g,C,"prod",t);m=R({inputs:{x:w},backend:t,attrs:{shape:d}}),l.push(g),l.push(w)}if(i){l.push(m);let d=y.expandShapeToKeepDim(m.shape,c);m=R({inputs:{x:m},backend:t,attrs:{shape:d}})}return l.forEach(d=>t.disposeIntermediateTensorInfo(d)),m}var Ob={kernelName:ba,backendName:"webgl",kernelFunc:_$};function D$(r){let{inputs:e,backend:t,attrs:o}=r,{paramsNestedSplits:n,paramsDenseValues:s,indices:i}=e,{outputRaggedRank:a}=o,l=n.map(g=>t.readSync(g.dataId)),c=n.map(g=>g.shape),u=t.readSync(s.dataId),p=t.readSync(i.dataId),[f,m,d]=Ih(l,c,u,s.shape,s.dtype,p,i.shape,a),x=f.map(g=>t.makeTensorInfo([g.length],"int32",g)),h=t.makeTensorInfo(d,s.dtype,m);return x.concat([h])}var Lb={kernelName:_u,backendName:"webgl",kernelFunc:D$};function P$(r){let{inputs:e,backend:t}=r,{starts:o,limits:n,deltas:s}=e,i=t.readSync(o.dataId),a=t.readSync(n.dataId),l=t.readSync(s.dataId),[c,u]=Th(i,o.shape,o.dtype,a,n.shape,l,s.shape),p=t.makeTensorInfo([c.length],"int32",c),f=t.makeTensorInfo([u.length],o.dtype,u);return[p,f]}var Mb={kernelName:Du,backendName:"webgl",kernelFunc:P$};function O$(r){let{inputs:e,backend:t,attrs:o}=r,{shape:n,values:s,defaultValue:i,rowPartitionTensors:a}=e,{rowPartitionTypes:l}=o,c=t.readSync(n.dataId),u=t.readSync(s.dataId),p=t.readSync(i.dataId),f=a.map(h=>t.readSync(h.dataId)),m=a.map(h=>h.shape),[d,x]=$h(c,n.shape,u,s.shape,s.dtype,p,i.shape,f,m,l);return t.makeTensorInfo(d,s.dtype,x)}var Bb={kernelName:Pu,backendName:"webgl",kernelFunc:O$};var Cc=r=>{let{backend:e,attrs:t}=r,{start:o,stop:n,step:s,dtype:i}=t,a=Eh(o,n,s,i);return e.makeTensorInfo([a.length],i,a)},Ub={kernelName:In,backendName:"webgl",kernelFunc:Cc};var L$="return 1.0 / x;",M$=P({opSnippet:L$}),Vb={kernelName:Ou,backendName:"webgl",kernelFunc:M$};var B$=ne+`
  return (x < 0.0) ? 0.0 : x;
`,U$=`
  vec4 result = x * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,V$=P({opSnippet:B$,packedOpSnippet:U$}),Wb={kernelName:Tn,backendName:"webgl",kernelFunc:V$};var W$=ne+`
  return (x < 0.0) ? 0.0 : min(6.0, x);
`,G$=`
  vec4 result = min(x, vec4(6.)) * vec4(greaterThanEqual(x, vec4(0.0)));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,z$=P({opSnippet:W$,packedOpSnippet:G$}),Gb={kernelName:Nn,backendName:"webgl",kernelFunc:z$};var Wi=class{constructor(e,t,o,n,s){this.variableNames=["A"],this.outputShape=[];let[i,a,l,c]=e;this.outputShape=[i,t,o,c];let u=[n&&t>1?a-1:a,n&&o>1?l-1:l],p=[n&&t>1?t-1:t,n&&o>1?o-1:o],f;s?f="(vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC - vec2(0.5)":f="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/p[0]},
          ${u[1]/p[1]});
      const vec2 inputShapeRC = vec2(${a}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${f};

        // Compute the four integer indices.
        ivec2 sourceFloorRC = ivec2(max(sourceFracIndexRC, vec2(0.0)));
        ivec2 sourceCeilRC = ivec2(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        float topLeft = getA(b, sourceFloorRC.x, sourceFloorRC.y, d);
        float bottomLeft = getA(b, sourceCeilRC.x, sourceFloorRC.y, d);
        float topRight = getA(b, sourceFloorRC.x, sourceCeilRC.y, d);
        float bottomRight = getA(b, sourceCeilRC.x, sourceCeilRC.y, d);

        vec2 fracRC = sourceFracIndexRC - vec2(sourceFloorRC);

        float top = topLeft + (topRight - topLeft) * fracRC.y;
        float bottom = bottomLeft + (bottomRight - bottomLeft) * fracRC.y;
        float newValue = top + (bottom - top) * fracRC.x;

        setOutput(newValue);
      }
    `}};var Gi=class{constructor(e,t,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,a,l,c]=e;this.outputShape=[i,t,o,c];let u=[n&&t>1?a-1:a,n&&o>1?l-1:l],p=[n&&t>1?t-1:t,n&&o>1?o-1:o],f;s?f="(vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC - vec3(0.5)":f="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/p[0]},
          ${u[1]/p[1]},
          ${u[1]/p[1]});
      const vec3 inputShapeRC = vec3(${a}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${f};

        // Compute the four integer indices.
        ivec3 sourceFloorRC = ivec3(max(sourceFracIndexRC, vec3(0.0)));
        ivec3 sourceCeilRC = ivec3(
          min(inputShapeRC - 1.0, ceil(sourceFracIndexRC)));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${c-1};
        bool hasNextRow = coords.z < ${o-1};

        // In parallel, construct four corners for all four components in
        // packed 2x2 cell.
        vec4 topLeft = vec4(
          getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 bottomLeft = vec4(
          getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceFloorRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceFloorRC.z, d + 1) : 0.0);

        vec4 topRight = vec4(
          getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceFloorRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceFloorRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec4 bottomRight = vec4(
          getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d),
          hasNextCol ? getAValue(b, sourceCeilRC.x, sourceCeilRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceCeilRC.x, sourceCeilRC.z, d + 1) : 0.0);

        vec3 fracRC = sourceFracIndexRC - vec3(sourceFloorRC);

        vec4 top = mix(topLeft, topRight, fracRC.yyzz);
        vec4 bottom = mix(bottomLeft, bottomRight, fracRC.yyzz);
        vec4 newValue = mix(top, bottom, fracRC.x);

        setOutput(newValue);
      }
    `}};function H$(r){let{inputs:e,backend:t,attrs:o}=r,{images:n}=e,{alignCorners:s,halfPixelCenters:i,size:a}=o,[l,c]=a,u=S().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Gi(n.shape,l,c,s,i):new Wi(n.shape,l,c,s,i);return t.runWebGLProgram(u,[n],"float32")}var zb={kernelName:Rn,backendName:"webgl",kernelFunc:H$};var zi=class{constructor(e,t,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;let[,n,s]=t,[,i,a]=e,l=[o&&i>1?n-1:n,o&&a>1?s-1:s],c=[o&&i>1?i-1:i,o&&a>1?a-1:a],u=l[0]/c[0],p=l[1]/c[1],f=1/u,m=1/p,d=Math.ceil(f)*2+2,x=Math.ceil(m)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${f});
        const float invWidthScale = float(${m});

        const int winHeight = int(${d});
        const int winWidth = int(${x});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(startRLerp - float(winHeight / 2));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(startCLerp - float(winWidth / 2));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${a}) {
              continue;
            }

            float dxR = float(dyR) * heightScale;
            int topDxRIndex = int(floor(dxR));
            int bottomDxRIndex = int(min(ceil(dxR), ${n-1}.0));
            float dxRLerp = dxR - float(topDxRIndex);
            float inverseDxRLerp = 1.0 - dxRLerp;

            float dxC = float(dyC) * widthScale;
            int leftDxCIndex = int(floor(dxC));
            int rightDxCIndex = int(min(ceil(dxC), ${s-1}.0));
            float dxCLerp = dxC - float(leftDxCIndex);
            float inverseDxCLerp = 1.0 - dxCLerp;

            if (r == topDxRIndex && c == leftDxCIndex) {
              // topLeft
              accumulator +=
                getDy(b, dyR, dyC, d) * inverseDxRLerp * inverseDxCLerp;
            }

            if (r == topDxRIndex && c == rightDxCIndex) {
              // topRight
              accumulator += getDy(b, dyR, dyC, d) * inverseDxRLerp * dxCLerp;
            }

            if (r == bottomDxRIndex && c == leftDxCIndex) {
              // bottomLeft
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * inverseDxCLerp;
            }

            if (r == bottomDxRIndex && c == rightDxCIndex) {
              // bottomRight
              accumulator += getDy(b, dyR, dyC, d) * dxRLerp * dxCLerp;
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function K$(r){let{inputs:e,backend:t,attrs:o}=r,{images:n,dy:s}=e,{alignCorners:i}=o,a=new zi(s.shape,n.shape,i);return t.runWebGLProgram(a,[s],s.dtype)}var Hb={kernelName:Mu,backendName:"webgl",kernelFunc:K$};var Hi=class{constructor(e,t,o,n,s){this.variableNames=["A"],this.outputShape=[];let[i,a,l,c]=e;this.outputShape=[i,t,o,c];let u=[n&&t>1?a-1:a,n&&o>1?l-1:l],p=[n&&t>1?t-1:t,n&&o>1?o-1:o],f=n?"0.5":"0.0",m;s?m="max((vec2(yRC) + vec2(0.5)) * effectiveInputOverOutputRatioRC, vec2(0.0))":m="vec2(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec2 effectiveInputOverOutputRatioRC = vec2(
          ${u[0]/p[0]},
          ${u[1]/p[1]});
      const vec2 inputShapeRC = vec2(${a}.0, ${l}.0);

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        ivec2 yRC = coords.yz;

        // Fractional source index.
        vec2 sourceFracIndexRC = ${m};

        // Compute the coordinators of nearest neighbor point.
        ivec2 sourceNearestRC = ivec2(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${f})));
        float newValue = getA(b, sourceNearestRC.x, sourceNearestRC.y, d);

        setOutput(newValue);
      }
    `}};var Ki=class{constructor(e,t,o,n,s){this.variableNames=["A"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=[];let[i,a,l,c]=e;this.outputShape=[i,t,o,c];let u=[n&&t>1?a-1:a,n&&o>1?l-1:l],p=[n&&t>1?t-1:t,n&&o>1?o-1:o],f=n?"0.5":"0.0",m;s?m="max((vec3(yRC) + vec3(0.5)) * effectiveInputOverOutputRatioRC, vec3(0.0))":m="vec3(yRC) * effectiveInputOverOutputRatioRC",this.userCode=`
      const vec3 effectiveInputOverOutputRatioRC = vec3(
          ${u[0]/p[0]},
          ${u[1]/p[1]},
          ${u[1]/p[1]});
      const vec3 inputShapeRC = vec3(${a}.0, ${l}.0,
                                     ${l}.0);

      float getAValue(int b, int r, int c, int d) {
        return getChannel(getA(b, r, c, d), vec2(c, d));
      }

      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        // Calculate values for next column in yRC.z.
        ivec3 yRC = coords.yzz + ivec3(0, 0, 1);

        // Fractional source index.
        vec3 sourceFracIndexRC = ${m};

        // Compute the coordinators of nearest neighbor point.
        ivec3 sourceNearestRC = ivec3(
          min(inputShapeRC - 1.0, floor(sourceFracIndexRC + ${f})));

        // Should we calculate next column and row elements in 2x2 packed cell.
        bool hasNextCol = d < ${c-1};
        bool hasNextRow = coords.z < ${o-1};

        vec4 newValue = vec4(
          getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d),
          hasNextCol ? getAValue(b, sourceNearestRC.x, sourceNearestRC.y, d + 1)
                     : 0.0,
          hasNextRow ? getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d)
                     : 0.0,
          (hasNextRow && hasNextCol) ?
            getAValue(b, sourceNearestRC.x, sourceNearestRC.z, d + 1) : 0.0);

        setOutput(newValue);
      }
    `}};function q$(r){let{inputs:e,backend:t,attrs:o}=r,{images:n}=e,{alignCorners:s,halfPixelCenters:i,size:a}=o,[l,c]=a,u=S().getBool("WEBGL_PACK_IMAGE_OPERATIONS")?new Ki(n.shape,l,c,s,i):new Hi(n.shape,l,c,s,i);return t.runWebGLProgram(u,[n],n.dtype)}var Kb={kernelName:En,backendName:"webgl",kernelFunc:q$};var qi=class{constructor(e,t,o){this.variableNames=["dy"],this.outputShape=[],this.outputShape=t;let[,n,s]=t,[,i,a]=e,l=[o&&i>1?n-1:n,o&&a>1?s-1:s],c=[o&&i>1?i-1:i,o&&a>1?a-1:a],u=l[0]/c[0],p=l[1]/c[1],f=1/u,m=1/p,d=Math.ceil(f)*2+2,x=Math.ceil(m)*2+2;this.userCode=`
      void main() {
        ivec4 coords = getOutputCoords();
        int b = coords[0];
        int d = coords[3];
        int r = coords[1];
        int c = coords[2];

        float accumulator = 0.0;

        const float heightScale = float(${u});
        const float widthScale = float(${p});

        const float invHeightScale = float(${f});
        const float invWidthScale = float(${m});

        const int winHeight = int(${d});
        const int winWidth = int(${x});

        // Compute bounds for where in dy we will look
        float startRLerp = floor(float(r) * invHeightScale);
        int startDyR = int(floor(startRLerp - float(winHeight / 2)));

        float startCLerp = floor(float(c) * invWidthScale);
        int startDyC = int(floor(startCLerp - float(winWidth / 2)));

        // Loop over dy
        for (int dyROffset = 0; dyROffset < winHeight; dyROffset++) {
          int dyR = dyROffset + startDyR;

          // Guard against the window exceeding the bounds of dy
          if (dyR < 0 || dyR >= ${i}) {
            continue;
          }

          for (int dyCOffset = 0; dyCOffset < winWidth; dyCOffset++) {
            int dyC = dyCOffset + startDyC;

            // Guard against the window exceeding the bounds of dy
            if (dyC < 0 || dyC >= ${a}) {
              continue;
            }

            float sourceFracRow =
              float(${l[0]}) *
                (float(dyR) / float(${c[0]}));

            float sourceFracCol =
                float(${l[1]}) *
                  (float(dyC) / float(${c[1]}));

            int sourceNearestRow = int(min(
                float(int(${n}) - 1),
                ${o} ? float(round(sourceFracRow)) :
                                  float(floor(sourceFracRow))));

            int sourceNearestCol = int(min(
                float(int(${s}) - 1),
                ${o} ? float(round(sourceFracCol)) :
                                  float(floor(sourceFracCol))));

            if (r == sourceNearestRow && c == sourceNearestCol) {
              accumulator += getDy(b, dyR, dyC, d);
            }
          }
        }
        // End loop over dy

        setOutput(accumulator);
      }
    `}};function X$(r){let{inputs:e,backend:t,attrs:o}=r,{images:n,dy:s}=e,{alignCorners:i}=o,a=new qi(s.shape,n.shape,i);return t.runWebGLProgram(a,[s],s.dtype)}var qb={kernelName:Lu,backendName:"webgl",kernelFunc:X$};var Xi=class{constructor(e,t){this.variableNames=["x"];let o=e.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);if(this.outputShape=e,o===1){this.userCode=`
        void main() {
          int coord = getOutputCoords();
          setOutput(getX(${e[0]} - coord - 1));
        }
      `;return}let n=a=>t.indexOf(a)!==-1&&e[a]!==1?`${e[a]} - coords[${a}] - 1`:`coords[${a}]`,s=e.map((a,l)=>n(l)).join(","),i=U(o);this.userCode=`
      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${s}));
      }
    `}};var ji=class{constructor(e,t){this.variableNames=["x"],this.packedInputs=!0,this.packedOutput=!0;let o=e.length;if(o>4)throw new Error(`WebGL backend: Reverse of rank-${o} tensor is not yet supported`);this.outputShape=e;let n=te("rc",o),s=`${n[o-1]} + 1 < ${this.outputShape[o-1]}`,i=`${n[o-2]} + 1 < ${this.outputShape[o-2]}`,a=U(o);o===1?this.userCode=`
        void main(){
          int rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = getChannel(getX(${e[0]} - rc - 1),
            ${e[0]} - rc - 1);
          if(${s}){
              result.g = getChannel(getX(${e[0]} - (rc  + 1) - 1),
                ${e[0]} - (rc  + 1) - 1);
          }
          setOutput(result);
        }
      `:this.userCode=`
        void main() {
          ${a} rc = getOutputCoords();
          vec4 result = vec4(0.);
          result.r = ${l(n.slice())};
          if(${s}){
            result.g = ${c(n.slice())};
          }
          if(${i}) {
            result.b = ${u(n.slice())};
            if(${s}) {
              result.a = ${p(n.slice())};
            }
          }
          setOutput(result);
        }
    `;function l(d){return f(d)}function c(d){return d[o-1]="("+d[o-1]+" + 1)",f(d)}function u(d){return d[o-2]="("+d[o-2]+" + 1)",f(d)}function p(d){return d[o-1]="("+d[o-1]+" + 1)",d[o-2]="("+d[o-2]+" + 1)",f(d)}function f(d){let x=e.map((C,w)=>m(w,d)),h=x.join(","),g=x.slice(-2).join(",");return`getChannel(getX(${h}), vec2(${g}))`}function m(d,x){return t.indexOf(d)!==-1&&e[d]!==1?`${e[d]} - ${x[d]} - 1`:`${x[d]}`}}};function j$(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{dims:s}=o,i=n.shape.length,a=b.parseAxisParam(s,n.shape);if(i===0)return re({inputs:{x:n},backend:t});let l=S().getBool("WEBGL_PACK_ARRAY_OPERATIONS")?new ji(n.shape,a):new Xi(n.shape,a);return t.runWebGLProgram(l,[n],n.dtype)}var Xb={kernelName:Bu,backendName:"webgl",kernelFunc:j$};var Yi=class{constructor(e,t){this.variableNames=["Image"],this.outputShape=[],this.customUniforms=[{name:"params",type:"vec4"}];let o=e[1],n=e[2];this.outputShape=e;let s="";typeof t=="number"?s=`float outputValue = ${t.toFixed(2)};`:s=`
        vec3 fill = vec3(${t.join(",")});
        float outputValue = fill[coords[3]];`,this.userCode=`
        void main() {
          ivec4 coords = getOutputCoords();
          int x = coords[2];
          int y = coords[1];
          float coordXFloat = (float(x) - params[0]) * params[3] -
            (float(y) - params[1]) * params[2];
          float coordYFloat = (float(x) - params[0]) * params[2] +
            (float(y) - params[1]) * params[3];
          int coordX = int(round(coordXFloat + params[0]));
          int coordY = int(round(coordYFloat + params[1]));
          ${s}
          if(coordX >= 0 && coordX < ${n} && coordY >= 0 && coordY < ${o}) {
            outputValue = getImage(coords[0], coordY, coordX, coords[3]);
          }
          setOutput(outputValue);
        }
    `}};var jb={kernelName:Bn,backendName:"webgl",kernelFunc:({inputs:r,attrs:e,backend:t})=>{let{image:o}=r,{radians:n,fillValue:s,center:i}=e,a=t,l=new Yi(o.shape,s),[c,u]=y.getImageCenter(i,o.shape[1],o.shape[2]),p=[[c,u,Math.sin(n),Math.cos(n)]];return a.runWebGLProgram(l,[o],o.dtype,p)}};var Y$=`
  // OpenGL ES does not support round function.
  // The algorithm is based on banker's rounding.
  float base = floor(x);
  if ((x - base) < 0.5) {
    return floor(x);
  } else if ((x - base) > 0.5) {
    return ceil(x);
  } else {
    if (mod(base, 2.0) == 0.0) {
      return base;
    } else {
      return base + 1.0;
    }
  }
`,Z$=P({opSnippet:Y$}),Yb={kernelName:kn,backendName:"webgl",kernelFunc:Z$};var Q$="return inversesqrt(x);",J$=P({opSnippet:Q$,cpuKernelImpl:Rh}),Zb={kernelName:An,backendName:"webgl",kernelFunc:J$};var Ut=class{constructor(e,t,o,n,s,i,a=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.outputShape=i;let c=U(s.length),u=U(i.length),p="";o===1?p="i":o===2&&(p="i, j");let f=`getIndices(${p})`,m="";n===1?m="i":n===2&&(m="i, coords[1]");let d=`getUpdates(${m})`,x="";l&&(x="coords[0], coords[1]");let h=`getDefaultValue(${x})`,g=t>1?"strides[j]":"strides";this.userCode=`
        ${c} strides = ${c}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          float sum = 0.0;
          bool found = false;
          for (int i = 0; i < ${e}; i++) {
            int flattenedIndex = 0;
            for (int j = 0; j < ${t}; j++) {
              int index = round(${f});
              flattenedIndex += index * ${g};
            }
            if (flattenedIndex == coords[0]) {
              sum += ${d};
              found = true;
            }
          }
          setOutput(mix(${h}, sum, float(found)));
        }
      `}};var Zi=class{constructor(e,t,o,n,s,i,a=!0,l=!1){this.variableNames=["updates","indices","defaultValue"],this.packedInputs=!0,this.packedOutput=!0,this.outputShape=i;let c=U(s.length),u=U(i.length),p="";o===1?p="i":o===2&&(p="i, j");let f=`getIndices(${p})`,m="";n===1?m="i":n===2&&(m="i, coords[1]");let d=`getUpdates(${m})`,x="";l&&(x="coords[0], coords[1]");let h=`getDefaultValue(${x})`,g=t>1?"strides[j]":"strides",C=t>1?"strides[j + 1]":"strides";this.userCode=`
        ${c} strides = ${c}(${s});

        void main() {
          ${u} coords = getOutputCoords();
          vec4 sum = vec4(0.);
          vec4 found = vec4(0.);
          for (int i = 0; i < ${e}; i+=2) {
            ivec2 flattenedIndex = ivec2(0);
            for (int j = 0; j < ${t}; j+=2) {
              ivec4 index = round(${f});
              flattenedIndex += index.xz * ${g};
              if (j + 1 < ${t}) {
                flattenedIndex += index.yw * ${C};
              }
            }
            if (flattenedIndex[0] == coords[0] || flattenedIndex[1] == coords[0] ||
                flattenedIndex[0] == coords[0] + 1 || flattenedIndex[1] == coords[0] + 1) {
              vec4 updVals = ${d};
              if (flattenedIndex[0] == coords[0]) {
                sum.xy += updVals.xy;
                found.xy = vec2(1.);
              } else if (flattenedIndex[0] == coords[0] + 1) {
                sum.zw += updVals.xy;
                found.zw = vec2(1.);
              }
              if (flattenedIndex[1] == coords[0]) {
                sum.xy += updVals.zw;
                found.xy = vec2(1.);
              } else if (flattenedIndex[1] == coords[0] + 1) {
                sum.zw += updVals.zw;
                found.zw = vec2(1.);
              }
            }
          }
          setOutput(mix(${h}, sum, found));
        }
      `}};function eE(r){let{inputs:e,backend:t,attrs:o}=r,{indices:n,updates:s}=e,{shape:i}=o,{sliceRank:a,numUpdates:l,sliceSize:c,strides:u,outputSize:p}=y.calculateShapes(s,n,i),f=[p/c,c];if(p===0)return t.makeTensorInfo(i,n.dtype);let m=R({inputs:{x:n},backend:t,attrs:{shape:[l,a]}}),d=R({inputs:{x:s},backend:t,attrs:{shape:[l,c]}}),x=t.makeTensorInfo([],"float32",new Float32Array([0])),h;S().getBool("WEBGL_PACK")?h=new Zi(l,a,m.shape.length,d.shape.length,u,f):h=new Ut(l,a,m.shape.length,d.shape.length,u,f);let g=t.runWebGLProgram(h,[d,m,x],d.dtype),C=R({inputs:{x:g},backend:t,attrs:{shape:i}});return t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(g),t.disposeIntermediateTensorInfo(x),C}var Qb={kernelName:Uu,backendName:"webgl",kernelFunc:eE};var Qi=class{constructor(e,t,o,n){this.variableNames=["sortedSequence","values"],this.customUniforms=[{name:"numInputs",type:"int"}],this.outputShape=[e,o];let s="while (left < right) {",i=`for (int i = 0; i < ${Math.ceil(Math.log2(t+1))}; ++i) { if (left >= right) break;`,a=S().getNumber("WEBGL_VERSION")===2?s:i,l=n==="left"?"<":"<=";this.userCode=`
       int findBound(int batch, float value) {
         int left = 0;
         int right = numInputs;
         int mid;
         ${a}
           mid = (left + right) / 2;
           if (getSortedSequence(batch, mid) ${l} value) {
             left = mid + 1;
           } else {
             right = mid;
           }
         }
         return right;
       }

       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int valueIndex = coords[1];

         float value = getValues(batch, valueIndex);

         setOutput(float(findBound(batch, value)));
       }
     `}};function tE(r){let{inputs:e,backend:t,attrs:o}=r,{sortedSequence:n,values:s}=e,{side:i}=o,a=new Qi(n.shape[0],n.shape[1],s.shape[1],i),l=[[n.shape[1]]];return t.runWebGLProgram(a,[n,s],"int32",l)}var Jb={kernelName:Wu,backendName:"webgl",kernelFunc:tE};var Ji=class{constructor(e,t,o){this.variableNames=["c","a","b"],this.outputShape=t;let n,s;if(o>4)throw Error(`Where for rank ${o} is not yet supported`);if(o===1)s="resRC",n="resRC";else{let a=["resRC.x","resRC.y","resRC.z","resRC.w"],l=[],c=[];for(let u=0;u<t.length;u++)c.push(`${a[u]}`),u<e&&l.push(`${a[u]}`);n=l.join(),s=c.join()}let i=U(o);this.userCode=`
      void main() {
        ${i} resRC = getOutputCoords();
        float cVal = getC(${n});
        if (cVal >= 1.0) {
          setOutput(getA(${s}));
        } else {
          setOutput(getB(${s}));
        }
      }
    `}};function rE(r){let{inputs:e,backend:t}=r,{condition:o,t:n,e:s}=e,i=new Ji(o.shape.length,n.shape,n.shape.length);return t.runWebGLProgram(i,[o,n,s],xe(n.dtype,s.dtype))}var eC={kernelName:Fn,backendName:"webgl",kernelFunc:rE};var oE=`
  // Stable and Attracting Fixed Point (0, 1) for Normalized Weights.
  // see: https://arxiv.org/abs/1706.02515
  float scaleAlpha = ${y.SELU_SCALEALPHA};
  float scale = ${y.SELU_SCALE};
  return (x >= 0.0) ? scale * x : scaleAlpha * (exp(x) - 1.0);
`,nE=P({opSnippet:oE}),tC={kernelName:Gu,backendName:"webgl",kernelFunc:nE};var sE=Ye+`
  return 1.0 / (1.0 + exp(-1.0 * x));
`,iE=`
  vec4 result = 1.0 / (1.0 + exp(-1.0 * x));
  bvec4 isNaN = isnan(x);

  result.r = isNaN.r ? x.r : result.r;
  result.g = isNaN.g ? x.g : result.g;
  result.b = isNaN.b ? x.b : result.b;
  result.a = isNaN.a ? x.a : result.a;

  return result;
`,aE=P({opSnippet:sE,packedOpSnippet:iE,cpuKernelImpl:kh}),rC={kernelName:Rr,backendName:"webgl",kernelFunc:aE};var lE=`
  if (isnan(x)) { return 0.0; }
  return sign(x);
`,cE=P({opSnippet:lE}),oC={kernelName:Hu,backendName:"webgl",kernelFunc:cE};var pE=Ye+`
  return sin(x);
`,fE=`
  vec4 result = sin(x);
  bvec4 isNaN = isnan(x);
  ${Ue}
  return result;
`,mE=P({opSnippet:pE,packedOpSnippet:fE}),nC={kernelName:"Sin",backendName:"webgl",kernelFunc:mE};var dE=`
  float e2x = exp(x);
  return (e2x - 1.0 / e2x) / 2.0;
`,hE=P({opSnippet:dE}),sC={kernelName:zu,backendName:"webgl",kernelFunc:hE};var gE=`
  float epsilon = 1.1920928955078125e-7;
  float threshold = log(epsilon) + 2.0;

  bool too_large = x > -threshold;
  bool too_small = x < threshold;

  float result;
  float exp_x = exp(x);

  if (too_large){
    result = x;
  }
  else if (too_small){
    result = exp_x;
  }
  else{
    result = log(exp_x + 1.0);
  }
  return result;
`,xE=P({opSnippet:gE}),iC={kernelName:Ku,backendName:"webgl",kernelFunc:xE};var bE=r=>{let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{blockShape:s,paddings:i}=o;b.assert(n.shape.length<=4,()=>"spaceToBatchND for rank > 4 with a WebGL backend not implemented yet");let a=s.reduce((g,C)=>g*C),l=[[0,0]];l.push(...i);for(let g=1+s.length;g<n.shape.length;++g)l.push([0,0]);let c=[],u=bc({inputs:{x:n},backend:t,attrs:{paddings:l,constantValue:0}}),p=y.getReshaped(u.shape,s,a,!1),f=y.getPermuted(p.length,s.length,!1),m=y.getReshapedPermuted(u.shape,s,a,!1),d=R({inputs:{x:u},backend:t,attrs:{shape:p}}),x=Y({inputs:{x:d},backend:t,attrs:{perm:f}}),h=R({inputs:{x},backend:t,attrs:{shape:m}});return c.push(u),c.push(d),c.push(x),c.forEach(g=>t.disposeIntermediateTensorInfo(g)),h},aC={kernelName:qu,backendName:"webgl",kernelFunc:bE};function CE(r){let{inputs:e,backend:t}=r,{indices:o,values:n,denseShape:s,defaultValue:i}=e;if(s.shape.length!==1)throw new Error(`Dense shape must be a vector, saw:
         ${s.shape}`);if(o.shape.length!==2)throw new Error(`Indices must be a matrix, saw:
         ${o.shape}`);if(n.shape.length!==1)throw new Error(`Values must be a vector, saw:
         ${n.shape}`);if(i.shape.length!==0)throw new Error(`Default value must be a scalar, saw:
        ${i.shape}`);let a=t.readSync(o.dataId),l=t.readSync(n.dataId),c=t.readSync(s.dataId),u=t.readSync(i.dataId)[0],[p,f,m,d,x]=Fh(a,o.shape,o.dtype,l,n.dtype,c,u);return[t.makeTensorInfo(f,o.dtype,p),t.makeTensorInfo([f[0]],n.dtype,m),t.makeTensorInfo([d.length],"bool",new Uint8Array(d.map(h=>Number(h)))),t.makeTensorInfo([x.length],o.dtype,new Int32Array(x))]}var lC={kernelName:ju,backendName:"webgl",kernelFunc:CE};function yE(r){let{inputs:e,backend:t}=r,{inputIndices:o,inputShape:n,newShape:s}=e;if(o.shape.length!==2)throw new Error(`Input indices should be a matrix but received shape ${o.shape}`);if(n.shape.length!==1)throw new Error(`Input shape should be a vector but received shape ${n.shape}`);if(s.shape.length!==1)throw new Error(`Target shape should be a vector but received shape ${s.shape}`);let i=Array.from(t.readSync(n.dataId)),a=t.readSync(o.dataId),l=Array.from(t.readSync(s.dataId)),[c,u,p]=_h(a,o.shape,o.dtype,i,l);return[t.makeTensorInfo(u,o.dtype,c),t.makeTensorInfo([p.length],s.dtype,new Int32Array(p))]}var cC={kernelName:Yu,backendName:"webgl",kernelFunc:yE};function wE(r){let{inputs:e,backend:t}=r,{data:o,indices:n,segmentIds:s}=e;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
              ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
              ${s.shape}`);let i=t.readSync(o.dataId),a=t.readSync(n.dataId),l=t.readSync(s.dataId),[c,u]=Ds(i,o.shape,o.dtype,a,l,!0);return t.makeTensorInfo(u,o.dtype,c)}var uC={kernelName:Zu,backendName:"webgl",kernelFunc:wE};function SE(r){let{inputs:e,backend:t}=r,{data:o,indices:n,segmentIds:s}=e;if(o.shape.length<1)throw new Error("Data should be at least 1 dimensional but received scalar");if(n.shape.length!==1)throw new Error(`Indices should be a vector but received shape
             ${n.shape}`);if(s.shape.length!==1)throw new Error(`Segment ids should be a vector but received shape
             ${s.shape}`);let i=t.readSync(o.dataId),a=t.readSync(n.dataId),l=t.readSync(s.dataId),[c,u]=Ds(i,o.shape,o.dtype,a,l);return t.makeTensorInfo(u,o.dtype,c)}var pC={kernelName:Qu,backendName:"webgl",kernelFunc:SE};function vE(r){let{inputs:e,backend:t,attrs:o}=r,{sparseIndices:n,sparseValues:s,defaultValue:i}=e,{outputShape:a}=o,{sliceRank:l,numUpdates:c,sliceSize:u,strides:p,outputSize:f}=y.calculateShapes(s,n,a),m=!1;if(s.dtype==="string"){let g=t.bufferSync(n),C=t.bufferSync(s),w=b.decodeString(t.readSync(i.dataId)[0]),v=Nh(g,C,a,f,u,c,l,p,w,m);return t.makeTensorInfo(a,v.dtype,v.values)}let d=new Ut(c,l,n.shape.length,s.shape.length,p,[f,1],m),x=t.runWebGLProgram(d,[s,n,i],s.dtype),h=R({inputs:{x},backend:t,attrs:{shape:a}});return t.disposeIntermediateTensorInfo(x),h}var fC={kernelName:Ju,backendName:"webgl",kernelFunc:vE};function IE(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{numOrSizeSplits:s,axis:i}=o,a=b.parseAxisParam(i,n.shape)[0],l=y.prepareSplitSize(n,s,a),c=n.shape.length,u=new Array(c).fill(0),p=n.shape.slice();return l.map(f=>{let m=[...p];m[a]=f;let d=it({inputs:{x:n},backend:t,attrs:{begin:u,size:m}});return u[a]+=f,d})}var mC={kernelName:_n,backendName:"webgl",kernelFunc:IE};var dC="return sqrt(x);",TE=P({opSnippet:dC,packedOpSnippet:dC,cpuKernelImpl:Dh}),hC={kernelName:Nr,backendName:"webgl",kernelFunc:TE};var $E="return x * x;",EE=P({opSnippet:$E}),gC={kernelName:ep,backendName:"webgl",kernelFunc:EE};var xC="return (a - b) * (a - b);",RE=G({opSnippet:xC,packedOpSnippet:xC}),bC={kernelName:Dn,backendName:"webgl",kernelFunc:RE};function NE(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e;if(n.dtype!=="string")throw new Error("Input must be of datatype string");let s=t.readSync(n.dataId),i=y.fromUint8ToStringArray(s),a=Ph(i,"string",o);return t.makeTensorInfo(n.shape,"string",a)}var CC={kernelName:Pn,backendName:"webgl",kernelFunc:NE};function kE({inputs:r,attrs:e,backend:t}){let{x:o}=r,n=ne+`
    return x > 0.0 ? 1.0 : float(${e.alpha});
  `,s=new pe(o.shape,n);return t.runWebGLProgram(s,[o],o.dtype)}var yC={kernelName:Mn,backendName:"webgl",kernelFunc:kE};var ea=class{constructor(e,t,o){this.variableNames=["x"],this.outputShape=o;let n=o.length,s=U(o.length),i=U(o.length),a="";if(n===1)a="coords * strides + begin";else{let l=0;a=o.map((c,u)=>(l++,o.length===1?`coords * strides[${u}] + begin[${u}]`:`coords[${l-1}] * strides[${u}] + begin[${u}]`)).join(",")}this.userCode=`
      ${s} begin = ${s}(${e});
      ${s} strides = ${s}(${t});

      void main() {
        ${i} coords = getOutputCoords();
        setOutput(getX(${a}));
      }
    `}};function AE(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{begin:s,end:i,strides:a,beginMask:l,endMask:c,ellipsisMask:u,newAxisMask:p,shrinkAxisMask:f}=o,{finalShapeSparse:m,finalShape:d,isIdentity:x,sliceDim0:h,isSimpleSlice:g,begin:C,end:w,strides:v}=Ee.sliceInfo(n.shape,s,i,a,l,c,u,p,f),$;if(x)$=R({inputs:{x:n},backend:t,attrs:{shape:d}});else if(h||g){b.assert(n.shape.length>=1,()=>`Input must have rank at least 1, got: ${n.shape.length}`);let A=Ee.computeOutShape(C,w,v),k=it({inputs:{x:n},backend:t,attrs:{begin:C,size:A}});$=R({inputs:{x:k},backend:t,attrs:{shape:d}}),t.disposeIntermediateTensorInfo(k)}else if(t.shouldExecuteOnCPU([n])){let k=t.readSync(n.dataId),L=K(n.shape,n.dtype,k),B=Oh(m,L,v,C);$=t.makeTensorInfo(d,n.dtype,B.values)}else{let k=new ea(C,v,m);$=t.runWebGLProgram(k,[n],n.dtype)}let F=R({inputs:{x:$},backend:t,attrs:{shape:d}});return t.disposeIntermediateTensorInfo($),F}var wC={kernelName:tp,backendName:"webgl",kernelFunc:AE};function FE(r){let{inputs:e,backend:t,attrs:o}=r,{separator:n,nGramWidths:s,leftPad:i,rightPad:a,padWidth:l,preserveShortSequences:c}=o,{data:u,dataSplits:p}=e,f=t.readSync(u.dataId),m=t.readSync(p.dataId),[d,x]=Lh(f,m,n,s,i,a,l,c);return[t.makeTensorInfo([d.length],"string",d),t.makeTensorInfo(p.shape,"int32",x)]}var SC={kernelName:rp,backendName:"webgl",kernelFunc:FE};function _E(r){let{inputs:e,backend:t,attrs:o}=r,{skipEmpty:n}=o,{input:s,delimiter:i}=e;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(s.shape.length!==1)throw new Error(`Input must be a vector, got shape: ${s.shape}`);if(i.shape.length!==0)throw new Error(`Delimiter must be a scalar, got shape: ${i.shape}`);let a=t.readSync(s.dataId),l=t.readSync(i.dataId)[0],[c,u,p]=Mh(a,l,n),f=u.length;return[t.makeTensorInfo([f,2],"int32",c),t.makeTensorInfo([f],"string",u),t.makeTensorInfo([2],"int32",new Int32Array(p))]}var vC={kernelName:op,backendName:"webgl",kernelFunc:_E};function DE(r){let{inputs:e,backend:t,attrs:o}=r,{numBuckets:n}=o,{input:s}=e;if(s.dtype!=="string")throw new Error("Input must be of datatype string");if(n<=0)throw new Error("Number of buckets must be at least 1");let i=t.readSync(s.dataId),a=Bh(i,n);return t.makeTensorInfo(s.shape,"int32",a)}var IC={kernelName:np,backendName:"webgl",kernelFunc:DE};var OE="return tan(x);",LE=P({opSnippet:OE}),TC={kernelName:"Tan",backendName:"webgl",kernelFunc:LE};var ME=`
  float e2x = exp(-2.0 * abs(x));
  return sign(x) * (1.0 - e2x) / (1.0 + e2x);
`,BE=P({opSnippet:ME}),$C={kernelName:sp,backendName:"webgl",kernelFunc:BE};function UE(r){let{inputs:e,backend:t,attrs:o}=r,{tensor:n,indices:s,updates:i}=e,{}=o,{sliceRank:a,numUpdates:l,sliceSize:c,strides:u,outputSize:p}=y.calculateShapes(i,s,n.shape),f=[p/c,c];if(p===0)return t.makeTensorInfo(n.shape,s.dtype);let m=R({inputs:{x:s},backend:t,attrs:{shape:[l,a]}}),d=R({inputs:{x:i},backend:t,attrs:{shape:[l,c]}}),x=R({inputs:{x:n},backend:t,attrs:{shape:f}}),h=new Ut(l,a,m.shape.length,d.shape.length,u,f,!1,!0),g=t.runWebGLProgram(h,[d,m,x],x.dtype),C=R({inputs:{x:g},backend:t,attrs:{shape:n.shape}});return t.disposeIntermediateTensorInfo(m),t.disposeIntermediateTensorInfo(d),t.disposeIntermediateTensorInfo(x),t.disposeIntermediateTensorInfo(g),C}var EC={kernelName:Vu,backendName:"webgl",kernelFunc:UE};var ta=class{constructor(e,t){this.variableNames=["A"];let o=new Array(e.length);for(let i=0;i<o.length;i++)o[i]=e[i]*t[i];this.outputShape=o,this.rank=o.length;let n=U(this.rank),s=VE(e);this.userCode=`
      void main() {
        ${n} resRC = getOutputCoords();
        setOutput(getA(${s}));
      }
    `}};function VE(r){let e=r.length;if(e>5)throw Error(`Tile for rank ${e} is not yet supported`);if(e===1)return`imod(resRC, ${r[0]})`;let t=["resRC.x","resRC.y","resRC.z","resRC.w","resRC.u"],o=[];for(let n=0;n<r.length;n++)o.push(`imod(${t[n]}, ${r[n]})`);return o.join()}function yc(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{reps:s}=o;if(n.dtype==="string"||n.shape.length>5){let l=t.readSync(n.dataId),c=n.dtype==="string"?l.map(f=>b.decodeString(f)):l,u=K(n.shape,n.dtype,c),p=Vh(u,s);return t.makeTensorInfo(p.shape,p.dtype,p.values)}let i=new ta(n.shape,s);return t.runWebGLProgram(i,[n],n.dtype)}var RC={kernelName:kr,backendName:"webgl",kernelFunc:yc};var ra=class{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"negativeInf",type:"float"},{name:"dir",type:"int"},{name:"inc",type:"int"}],this.outputShape=e,this.userCode=`
       void main() {
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // We compare elements pair-wise within a group of size 2 * inc.
         // The comparing rule for each group alternates between ascending
         // and descending. Within each group, we compare each pair at
         // positions i and i+inc. To decide whether an element at position i
         // is x0 or x1, we mod it by 2 * inc, if the result is smaller than
         // inc, it is in the first half of the group, we denote it as x0,
         // otherwise we denote it as x1.
         // For example, as shown in the Bitonic top K paper referenced above,
         // Figure5(a) shows that element[1] is in the
         // second half of the group when group size is 2, but it is in the
         // first half of the group when group size is 4.

         bool isFirstInPair = imod(elemIdx, 2 * inc) < inc;
         int i = isFirstInPair ? elemIdx : elemIdx - inc;

         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + inc : int(getIndices(batch, i + inc));
         float x0 = i0 < n ? getX(batch, i0) : negativeInf;
         float x1 = i1 < n ? getX(batch, i1) : negativeInf;

         // Denotes which direction indices are in (ascending or descending).
         bool reverse = imod(elemIdx, 2 * dir) >= dir;
         bool isGreater = x0 > x1 || (x0 == x1 && i1 > i0);
         if (reverse == isGreater) { // Elements in opposite order of direction
           int iTemp = i0;
           i0 = i1;
           i1 = iTemp;
         }
         if (isFirstInPair) {
            setOutput(float(i0));
         } else {
            setOutput(float(i1));
         }
       }
     `}},oa=class{constructor(e){this.variableNames=["x","indices"],this.customUniforms=[{name:"n",type:"int"},{name:"firstPass",type:"int"},{name:"k",type:"int"}],this.outputShape=e,this.userCode=`
    void main() {
         // Takes max of indices (0, k), (1, k + 1), (2, k + 2) ...
         ivec2 coords = getOutputCoords();
         int batch = coords[0];
         int elemIdx = coords[1];

         // The output size is half of the previous size.
         // If the previous sequence is | | | | _ _ _ _  | | | |  _ _ _ _ (k=4),
         // we only need to output the indices at positions |, the indices at
         // positions _ can be thrown away, see Figure5(b) After Phase 2
         // (Merge phase) in the Bitonic Top K paper referenced above.
         // For example, the paper shows we only need to output the orange bars.
         // The output sequence should look like this | | | | | | | |.
         // Because the sequence is halved, to map the output index back
         // to the previous sequence to find the corresponding value,
         // we need to double the index. When we double the index,
         // we basically interpolate a position, so 2i looks like
         // | _ | _ | _ | _ | _ | _ | _. We move the | to the first k position
         // of each 2k positions by - elemIdx % k. E.g. for output at
         // index 4,5,6,7, we want to get the corresponding element at
         // original index 8,9,10,11, for output at index 8,9,10,11,
         // we want to get the corresponding element at original index
         // 16,17,18,19, so on and so forth.

         int i = elemIdx < k ? elemIdx : (elemIdx * 2 - imod(elemIdx, k));
         int i0 = firstPass == 1 ? i : int(getIndices(batch, i));
         int i1 = firstPass == 1 ? i + k : int(getIndices(batch, i + k));

         float x0 = getX(batch, i0);
         float x1 = i1 < n ? getX(batch, i1) : x0;

         setOutput(x0 >= x1 ? float(i0) : float(i1));
       }
     `}};function mr(r,e){e!==null&&r.disposeIntermediateTensorInfo(e)}function NC(r){let e=1;for(;e<r;)e*=2;return e}function WE(r){let{inputs:e,backend:t,attrs:o}=r,{x:n}=e,{k:s,sorted:i}=o,a=S().getNumber("TOPK_LAST_DIM_CPU_HANDOFF_SIZE_THRESHOLD"),l=S().getNumber("TOPK_K_CPU_HANDOFF_THRESHOLD"),c=n.shape,u=c[c.length-1];if(t.shouldExecuteOnCPU([n])||u<a||s>l){let B=t.readSync(n.dataId),[W,z]=Wh(B,c,n.dtype,s,i);return[t.makeTensorInfo(W.shape,W.dtype,W.values),t.makeTensorInfo(z.shape,z.dtype,z.values)]}if(s===0)return c[c.length-1]=0,[t.makeTensorInfo(c,n.dtype,[]),t.makeTensorInfo(c,"int32",[])];if(u===1)return[n,Rt({attrs:{shape:c,dtype:"int32",value:0},backend:t})];let p=t.texData.get(n.dataId),f=p!==null&&p.isPacked,m=f?t.unpackTensor(n):n,x=b.sizeFromShape(c)/u,h=R({inputs:{x:m},attrs:{shape:[x,u]},backend:t});f&&mr(t,m);let g=NC(s),C=NC(u),w=null,v=()=>w===null?[h,h]:[h,w],$=(B,W,z)=>{let Fe=v(),fe=new ra(z),Ge=[[u],[w===null?1:0],[Number.NEGATIVE_INFINITY],[B],[W]],Ze=w;w=t.runWebGLProgram(fe,Fe,"int32",Ge),mr(t,Ze)};for(let B=1;B<g;B*=2){let W=B*2;for(let z=B;z>=1;z/=2)$(W,z,[x,C])}for(let B=C;B>g;B/=2){let W=v(),z=new oa([x,B/2]),fe=[[u],[w===null?1:0],[g]],he=w;w=t.runWebGLProgram(z,W,"int32",fe),mr(t,he);let Ge=g/2,Ze=Ge*2;for(let ye=Ge;ye>=1;ye/=2)$(Ze,ye,w.shape)}let F=w;w=it({inputs:{x:w},backend:t,attrs:{begin:0,size:[x,s]}}),mr(t,F);let A=mc({inputs:{x:h,indices:w},backend:t,attrs:{axis:1,batchDims:1}});mr(t,h);let k=c.slice(0,-1);k.push(s),F=w,w=R({inputs:{x:w},attrs:{shape:k},backend:t}),mr(t,F);let L=A;return A=R({inputs:{x:A},attrs:{shape:k},backend:t}),mr(t,L),[A,w]}var kC={kernelName:ip,backendName:"webgl",kernelFunc:WE};var na=class{constructor(e,t,o,n,s,i){this.variableNames=["Image","Transforms"],this.outputShape=i;let a=o==="nearest"?1:2,l;switch(n){case"constant":l=1;break;case"reflect":l=2;break;case"wrap":l=3;break;case"nearest":l=4;break;default:l=1;break}this.userCode=`
            float mapCoord(float outCoord, float len) {
              float inCoord = outCoord;
              if(${l} == 2) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    if (inCoord < sz2) {
                      inCoord = sz2 * float(int(float(-inCoord / sz2))) +
                      inCoord;
                    }
                    inCoord = inCoord < -len ? inCoord + sz2 : -inCoord - 1.0;
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz2 = 2.0 * len;
                    inCoord -= sz2 * float(int(float(inCoord / sz2)));
                    if (inCoord >= len) {
                      inCoord = sz2 - inCoord - 1.0;
                    }
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 3) {
                if (inCoord < 0.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord += len * (float(int(float(-inCoord / sz))) + 1.0);
                  }
                } else if (inCoord > len - 1.0) {
                  if (len <= 1.0) {
                    inCoord = 0.0;
                  } else {
                    float sz = len - 1.0;
                    inCoord -= len * float(int(float(inCoord / sz)));
                  }
                }
                return clamp(inCoord, 0.0, len - 1.0);
              } else if (${l} == 4) {
                return clamp(outCoord, 0.0, len - 1.0);
              } else {
                return outCoord;
              }
            }

            float readWithFillValue(int batch, int coordY, int coordX,
              int channel) {
              float outputValue;
              if (0 <= coordY && coordY < ${e} && 0 <= coordX && coordX < ${t}) {
                  outputValue = getImage(batch, coordY, coordX, channel);
              } else {
                outputValue = float(${s});
              }
              return outputValue;
            }

            void main() {
              ivec4 coords = getOutputCoords();
              float outputValue;
              int batch = coords[0];
              int x = coords[2];
              int y = coords[1];
              int channel = coords[3];
              float xf = float(x);
              float yf = float(y);
              float a1 = getTransforms(batch, 0);
              float a2 = getTransforms(batch, 1);
              float a3 = getTransforms(batch, 2);
              float b1 = getTransforms(batch, 3);
              float b2 = getTransforms(batch, 4);
              float b3 = getTransforms(batch, 5);
              float c1 = getTransforms(batch, 6);
              float c2 = getTransforms(batch, 7);
              float projection = c1 * xf + c2 * yf + 1.0;
              if (projection == 0.0) {
                outputValue = float(${s});
              } else {
                float inX = (a1 * xf + a2 * yf + a3) / projection;
                float inY = (b1 * xf + b2 * yf + b3) / projection;
                float mapX = mapCoord(inX, float(${t}));
                float mapY = mapCoord(inY, float(${e}));

                if (${a} == 1) {
                  int coordY = int(round(mapY));
                  int coordX = int(round(mapX));
                  outputValue = readWithFillValue(batch, coordY, coordX,
                    channel);
                } else {
                  float yFloor = floor(mapY);
                  float xFloor = floor(mapX);
                  float yCeil = yFloor + 1.0;
                  float xCeil = xFloor + 1.0;
                  float valueYFloor = (xCeil - mapX) *
                  readWithFillValue(batch, int(yFloor), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yFloor), int(xCeil), channel);
                  float valueYCeil = (xCeil - mapX) *
                  readWithFillValue(batch, int(yCeil), int(xFloor), channel) +
                  (mapX - xFloor) *
                  readWithFillValue(batch, int(yCeil), int(xCeil), channel);
                  outputValue = (yCeil - mapY) * valueYFloor +
                  (mapY - yFloor) * valueYCeil;
                }
              }
              setOutput(outputValue);
            }
        `}};function GE(r){let{inputs:e,backend:t,attrs:o}=r,{image:n,transforms:s}=e,{interpolation:i,fillMode:a,fillValue:l,outputShape:c}=o,[u,p,f,m]=n.shape,[d,x]=c??[p,f],h=[u,d,x,m],g=new na(p,f,i,a,l,h);return t.runWebGLProgram(g,[n,s],"float32")}var AC={kernelName:On,backendName:"webgl",kernelFunc:GE};function zE(r){let{inputs:e,attrs:t,backend:o}=r,{axis:n}=t,{x:s}=e;ht(s,"unique"),console.warn("WARNING: ","UI might be locked temporarily as data is being downloaded");let i=o.readSync(s.dataId),{outputValues:a,outputShape:l,indices:c}=Gh(i,n,s.shape,s.dtype);return[o.makeTensorInfo(l,s.dtype,a),o.makeTensorInfo([c.length],"int32",c)]}var FC={kernelName:lp,backendName:"webgl",kernelFunc:zE};function HE(r){let{inputs:e,backend:t,attrs:o}=r,{value:n}=e,{axis:s}=o;s<0&&(s+=n.shape.length);let i=n,a=i.shape.length,l=n.shape[s],c=new Array(a-1),u=0;for(let x=0;x<a;x++)x!==s&&(c[u++]=i.shape[x]);let p=[],f=new Array(a).fill(0),m=i.shape.slice();m[s]=1;let d=new Array(l);for(let x=0;x<d.length;x++){f[s]=x;let h=it({inputs:{x:i},backend:t,attrs:{begin:f,size:m}}),g=R({inputs:{x:h},backend:t,attrs:{shape:c}});d[x]=g,p.push(h)}return p.forEach(x=>t.disposeIntermediateTensorInfo(x)),d}var _C={kernelName:cp,backendName:"webgl",kernelFunc:HE};var sa=class{constructor(e,t){this.variableNames=["x","segmentIds"];let o=e.windowSize,n=e.batchSize,s=e.inSize,i=e.numSegments,a=i*Math.ceil(s/o);this.outputShape=[n,a];let l="0.0",c="sumValue",u=Math.floor(o/4)*4,p=o%4,f=`
        sumValue += dot(values, segFilter);
    `,m="";s%o>0&&(m=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return initializationValue;
        }
      `);let d="";s%o>0&&(d=`
        if (inIdx < 0 || inIdx >= ${s}) {
          return -1.0;
        }
      `),this.userCode=`
      const float initializationValue = ${l};

      float getValue(int batch, int inIdx) {
        ${m}
        return getX(batch, inIdx);
      }

      float getSegmentIdAtIndex(int inIdx) {
        ${d}
        return getSegmentIds(inIdx);
      }

      void main() {
        ivec2 coords = getOutputCoords();
        int batch = coords[0];
        int outIdx = coords[1];
        int inOffset = int(floor(float(outIdx) / float(
          ${i})) * float(${o}));
        int currentSeg = int(mod(float(outIdx), float(${i})));

        float sumValue = 0.0;

        for (int i = 0; i < ${u}; i += 4) {
          int inIdx = inOffset + i;
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            getValue(batch, inIdx + 3)
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 3)) == currentSeg ? 1 : 0
          );

          ${f}
        }

        int inIdx = inOffset + ${u};
        if (${p===1}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            initializationValue,
            initializationValue,
            initializationValue
          );

          int inIdxSeg = int(getSegmentIdAtIndex(inIdx));

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            0,
            0,
            0
          );

          ${f}
        } else if (${p===2}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            initializationValue,
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
              0,
              0
          );

          ${f}
        } else if (${p===3}) {
          vec4 values = vec4(
            getValue(batch, inIdx),
            getValue(batch, inIdx + 1),
            getValue(batch, inIdx + 2),
            initializationValue
          );

          vec4 segFilter = vec4(
            int(getSegmentIdAtIndex(inIdx)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 1)) == currentSeg ? 1 : 0,
            int(getSegmentIdAtIndex(inIdx + 2)) == currentSeg ? 1 : 0,
            0
          );

          ${f}
        }
        setOutput(${c});
      }
    `}};function KE(r){let{inputs:e,backend:t,attrs:o}=r,{x:n,segmentIds:s}=e,{numSegments:i}=o,a=n.shape.length,l=[],c=0,u=y.getAxesPermutation([c],a),p=n;u!=null&&(p=Y({inputs:{x:n},backend:t,attrs:{perm:u}}),l.push(p),c=y.getInnerMostAxes(1,a)[0]);let f=y.segment_util.computeOutShape(p.shape,c,i),m=b.sizeFromShape([p.shape[c]]),d=R({inputs:{x:p},backend:t,attrs:{shape:[-1,m]}});l.push(d);let x=Jt(n.dtype),h=(v,$,F,A,k)=>{let L=v.shape[0],B=v.shape[1],W=y.segment_util.segOpComputeOptimalWindowSize(B,k),z={windowSize:W,inSize:B,batchSize:L,numSegments:k},Fe=new sa(z,$),fe=t.compileAndRun(Fe,[v,F],A);if(l.push(fe),fe.shape[1]===k)return fe;let he=Cc({backend:t,attrs:{start:0,stop:k,step:1,dtype:"float32"}}),Ge=yc({inputs:{x:he},backend:t,attrs:{reps:[B/W]}});return l.push(he),l.push(Ge),h(fe,$,Ge,A,k)},g=h(d,"unsortedSegmentSum",s,x,i),C=R({inputs:{x:g},backend:t,attrs:{shape:f}}),w=C;if(u!=null){l.push(C);let v=y.getUndoAxesPermutation(u);w=Y({inputs:{x:w},backend:t,attrs:{perm:v}})}return l.forEach(v=>t.disposeIntermediateTensorInfo(v)),w}var DC={kernelName:up,backendName:"webgl",kernelFunc:KE};var qE=[gg,bg,Cg,yg,Sg,vg,Ig,Tg,Rg,Ng,kg,Ag,Fg,_g,Dg,Pg,Og,Lg,Mg,Bg,Ug,Wg,Gg,zg,Hg,jg,Zg,Qg,ig,ex,rx,ox,nx,sx,ix,ax,lx,cx,ux,px,dx,hx,gx,xx,bx,Cx,yx,wx,Sx,vx,Ix,Tx,$x,Ex,Rx,Nx,Ax,Fx,_x,Dx,Ox,Lx,Mx,Bx,Ux,Vx,Wx,Gx,zx,sg,Hx,tx,Kx,qx,Xx,ag,jx,Yx,Zx,Qx,Jx,eb,tb,rb,ob,nb,ib,ab,lb,cb,ub,pb,mb,hb,gb,xb,bb,Cb,Ib,ug,Tb,$b,Eb,Rb,Kg,Nb,Fb,_b,Db,Pb,lg,Ob,Lb,Mb,Bb,Ub,qg,yb,Vb,Wb,Gb,fg,zb,Hb,Kb,qb,Xb,jb,Yb,Zb,Qb,Jb,eC,tC,rC,oC,nC,sC,Vg,vb,iC,aC,lC,cC,uC,pC,fC,mC,hC,gC,bC,CC,yC,wC,SC,vC,IC,Sb,dg,TC,$C,EC,RC,kC,AC,hg,FC,_C,DC,kb];for(let r of qE)hp(r);export{V as add,al as browser,hf as clipByValue,ff as concat,gf as conv2d,xf as depthToSpace,se as dispose,S as env,Uy as getBackend,v0 as image,M as mul,ss as prelu,By as ready,My as setBackend,Ce as tensor1d,Of as tensor4d,q as tidy};
/*! Bundled license information:

@tensorflow/tfjs-core/dist/backends/backend.js:
@tensorflow/tfjs-core/dist/util_base.js:
@tensorflow/tfjs-core/dist/global_util.js:
@tensorflow/tfjs-core/dist/ops/complex.js:
@tensorflow/tfjs-core/dist/ops/clone.js:
@tensorflow/tfjs-core/dist/ops/add.js:
@tensorflow/tfjs-core/dist/ops/floorDiv.js:
@tensorflow/tfjs-core/dist/ops/div.js:
@tensorflow/tfjs-core/dist/ops/mul.js:
@tensorflow/tfjs-core/dist/ops/conv_util.js:
@tensorflow/tfjs-core/dist/ops/reshape.js:
@tensorflow/tfjs-core/dist/ops/concat.js:
@tensorflow/tfjs-core/dist/ops/bincount.js:
@tensorflow/tfjs-core/dist/ops/broadcast_to.js:
@tensorflow/tfjs-core/dist/ops/fill.js:
@tensorflow/tfjs-core/dist/ops/conv2d.js:
@tensorflow/tfjs-core/dist/ops/depth_to_space.js:
@tensorflow/tfjs-core/dist/ops/where.js:
@tensorflow/tfjs-core/dist/ops/elu.js:
@tensorflow/tfjs-core/dist/ops/pow.js:
@tensorflow/tfjs-core/dist/ops/expand_dims.js:
@tensorflow/tfjs-core/dist/ops/tile.js:
@tensorflow/tfjs-core/dist/ops/greater.js:
@tensorflow/tfjs-core/dist/ops/leaky_relu.js:
@tensorflow/tfjs-core/dist/ops/less_equal.js:
@tensorflow/tfjs-core/dist/ops/sub.js:
@tensorflow/tfjs-core/dist/ops/maximum.js:
@tensorflow/tfjs-core/dist/ops/prelu.js:
@tensorflow/tfjs-core/dist/ops/relu.js:
@tensorflow/tfjs-core/dist/ops/relu6.js:
@tensorflow/tfjs-core/dist/ops/split.js:
@tensorflow/tfjs-core/dist/ops/image/crop_and_resize.js:
@tensorflow/tfjs-core/dist/ops/image/flip_left_right.js:
@tensorflow/tfjs-core/dist/ops/image/rotate_with_offset.js:
@tensorflow/tfjs-core/dist/ops/nonmax_util.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_impl.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_with_score_async.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded.js:
@tensorflow/tfjs-core/dist/ops/image/non_max_suppression_padded_async.js:
@tensorflow/tfjs-core/dist/ops/image/resize_bilinear.js:
@tensorflow/tfjs-core/dist/ops/image/resize_nearest_neighbor.js:
@tensorflow/tfjs-core/dist/ops/ops.js:
@tensorflow/tfjs-core/dist/ops/rotate_util.js:
@tensorflow/tfjs-core/dist/backends/kernel_impls.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-cpu/dist/utils/zeros_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Real.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-cpu/dist/utils/binary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Add.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Bincount_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_impl.js:
@tensorflow/tfjs-backend-cpu/dist/utils/unary_utils.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherV2_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Less.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/LinSpace_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Range_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Scatter_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StridedSlice_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/TopK_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Unique_impl.js:
@tensorflow/tfjs-backend-cpu/dist/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/shared.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Identity.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Complex.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LeakyRelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prelu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/kernel_funcs_utils.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multiply.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reshape.js:
@tensorflow/tfjs-backend-webgl/dist/mean_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/reduce.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transpose.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Acosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Add.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AddN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/All.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Any.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/arg_min_max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ArgMin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Asinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atan2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Atanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/AvgPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchNorm.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Slice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BatchToSpaceND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Bincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NotEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Real.js:
@tensorflow/tfjs-backend-webgl/dist/kernel_utils/int.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cast.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ClipByValue.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ComplexAbs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Imag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Concat.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv2DBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropFilterV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Conv3DBackpropInputV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cos.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cosh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/CropAndResize.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DenseBincount.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthToSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNative.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropFilter.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/DepthwiseConv2dNativeBackpropInput.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Diag.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Dilation2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Elu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/EluGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Equal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Erf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Fill.js:
@tensorflow/tfjs-backend-webgl/dist/flip_left_right_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FlipLeftRight.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FloorDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FusedDepthwiseConv2D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GatherV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Greater.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/GreaterEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IFFT.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsFinite.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsInf.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/IsNaN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Less.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LessEqual.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LinSpace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Log1p.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalAnd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalNot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LogicalOr.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRN.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/LRNGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Max.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Maximum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3D.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPool3DGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MaxPoolWithArgmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Min.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Minimum.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mirror_pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/MirrorPad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Mod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RealDiv.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sub.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softmax.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Multinomial.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Neg.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV3.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV4.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/NonMaxSuppressionV5.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OneHot.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ZerosLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/OnesLike.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/PadV2.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Pow.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Prod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Range.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reciprocal.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Relu6.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinear.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeBilinearGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighbor.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ResizeNearestNeighborGrad.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Reverse.js:
@tensorflow/tfjs-backend-webgl/dist/rotate_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RotateWithOffset.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Round.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ScatterNd.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Select.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Selu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sign.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sin.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sinh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Softplus.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SpaceToBatchND.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseToDense.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SplitV.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SquaredDifference.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Step.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StridedSlice.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tan.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tanh.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Tile.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TopK.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unpack.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/UnsortedSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/register_all_kernels.js:
@tensorflow/tfjs-backend-webgl/dist/index.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/environment.js:
@tensorflow/tfjs-core/dist/util.js:
@tensorflow/tfjs-core/dist/tape.js:
@tensorflow/tfjs-core/dist/tensor.js:
@tensorflow/tfjs-core/dist/types.js:
@tensorflow/tfjs-core/dist/device_util.js:
@tensorflow/tfjs-core/dist/ops/broadcast_util.js:
@tensorflow/tfjs-core/dist/ops/axis_util.js:
@tensorflow/tfjs-core/dist/browser_util.js:
@tensorflow/tfjs-core/dist/ops/concat_util.js:
@tensorflow/tfjs-core/dist/ops/reduce_util.js:
@tensorflow/tfjs-core/dist/index.js:
@tensorflow/tfjs-backend-webgl/dist/tex_util.js:
@tensorflow/tfjs-backend-webgl/dist/webgl_util.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_math.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_util.js:
@tensorflow/tfjs-backend-webgl/dist/gpgpu_context.js:
@tensorflow/tfjs-backend-webgl/dist/texture_manager.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/backend_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reduce_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pool_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/avg_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/crop_and_resize_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/dilation_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/gather_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/max_pool_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/multinomial_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/onehot_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/select_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/strided_slice_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/tile_gpu.js:
  (**
   * @license
   * Copyright 2017 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/log.js:
@tensorflow/tfjs-core/dist/profiler.js:
@tensorflow/tfjs-core/dist/tensor_format.js:
@tensorflow/tfjs-core/dist/tensor_util.js:
@tensorflow/tfjs-core/dist/engine.js:
@tensorflow/tfjs-core/dist/tensor_util_env.js:
@tensorflow/tfjs-core/dist/ops/operation.js:
@tensorflow/tfjs-core/dist/ops/tensor_ops_util.js:
@tensorflow/tfjs-core/dist/ops/tensor.js:
@tensorflow/tfjs-core/dist/io/types.js:
@tensorflow/tfjs-core/dist/globals.js:
@tensorflow/tfjs-core/dist/io/io_utils.js:
@tensorflow/tfjs-core/dist/io/router_registry.js:
@tensorflow/tfjs-core/dist/io/indexed_db.js:
@tensorflow/tfjs-core/dist/io/local_storage.js:
@tensorflow/tfjs-core/dist/io/model_management.js:
@tensorflow/tfjs-core/dist/ops/abs.js:
@tensorflow/tfjs-core/dist/ops/sigmoid.js:
@tensorflow/tfjs-core/dist/ops/slice.js:
@tensorflow/tfjs-core/dist/ops/clip_by_value.js:
@tensorflow/tfjs-core/dist/ops/zeros_like.js:
@tensorflow/tfjs-core/dist/ops/scalar.js:
@tensorflow/tfjs-core/dist/ops/sqrt.js:
@tensorflow/tfjs-core/dist/ops/sum.js:
@tensorflow/tfjs-core/dist/gradients.js:
@tensorflow/tfjs-core/dist/ops/zeros.js:
@tensorflow/tfjs-core/dist/ops/range.js:
@tensorflow/tfjs-core/dist/ops/round.js:
@tensorflow/tfjs-core/dist/ops/step.js:
@tensorflow/tfjs-core/dist/ops/tensor1d.js:
@tensorflow/tfjs-core/dist/ops/tensor3d.js:
@tensorflow/tfjs-core/dist/ops/tensor4d.js:
@tensorflow/tfjs-core/dist/backends/where_impl.js:
@tensorflow/tfjs-core/dist/serialization.js:
@tensorflow/tfjs-core/dist/optimizers/optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adadelta_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adagrad_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adam_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/adamax_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/sgd_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/momentum_optimizer.js:
@tensorflow/tfjs-core/dist/optimizers/rmsprop_optimizer.js:
@tensorflow/tfjs-core/dist/io/browser_files.js:
@tensorflow/tfjs-core/dist/io/weights_loader.js:
@tensorflow/tfjs-core/dist/io/http.js:
@tensorflow/tfjs-core/dist/io/passthrough.js:
@tensorflow/tfjs-core/dist/io/io.js:
@tensorflow/tfjs-core/dist/ops/array_ops_util.js:
@tensorflow/tfjs-core/dist/ops/selu_util.js:
@tensorflow/tfjs-core/dist/ops/erf_util.js:
@tensorflow/tfjs-core/dist/backends/complex_util.js:
@tensorflow/tfjs-core/dist/ops/segment_util.js:
@tensorflow/tfjs-core/dist/backends/backend_util.js:
@tensorflow/tfjs-backend-webgl/dist/canvas_util.js:
@tensorflow/tfjs-backend-webgl/dist/glsl_version.js:
@tensorflow/tfjs-backend-webgl/dist/shader_compiler_util.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_float_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/encode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/packing_util.js:
@tensorflow/tfjs-backend-webgl/dist/pack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reshape_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/unpack_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/mulmat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/binaryop_complex_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/batchnorm_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/clip_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/complex_abs_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/depth_to_space_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_gpu_depthwise.js:
@tensorflow/tfjs-backend-webgl/dist/fft_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels_utils/from_pixels_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_grad_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_backprop_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/segment_gpu.js:
  (**
   * @license
   * Copyright 2018 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/kernel_registry.js:
@tensorflow/tfjs-core/dist/flags.js:
@tensorflow/tfjs-core/dist/platforms/platform_browser.js:
@tensorflow/tfjs-core/dist/platforms/platform_node.js:
@tensorflow/tfjs-core/dist/ops/square.js:
@tensorflow/tfjs-core/dist/ops/fused_util.js:
@tensorflow/tfjs-core/dist/backends/non_max_suppression_util.js:
@tensorflow/tfjs-core/dist/io/progress.js:
@tensorflow/tfjs-core/dist/ops/browser.js:
@tensorflow/tfjs-backend-webgl/dist/flags_webgl.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/decode_matrix_packed_gpu.js:
@tensorflow/tfjs-backend-cpu/dist/cpu_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Tile_impl.js:
@tensorflow/tfjs-backend-webgl/dist/transpose_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/addn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/argminmax_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/slice_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/concat_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/im2col_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/diag_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/fill_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/FromPixels.js:
@tensorflow/tfjs-backend-webgl/dist/lrn_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/pad_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_bilinear_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/resize_nearest_neighbor_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/reverse_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Square.js:
  (**
   * @license
   * Copyright 2019 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/platforms/is_typed_array_browser.js:
@tensorflow/tfjs-core/dist/ops/image/rgb_to_grayscale.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/BitwiseAnd.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StaticRegexReplace.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BitwiseAnd.js:
@tensorflow/tfjs-backend-webgl/dist/conv_backprop_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/scatter_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StaticRegexReplace.js:
  (**
   * @license
   * Copyright 2023 Google LLC.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/hash_util.js:
@tensorflow/tfjs-core/dist/ops/einsum.js:
@tensorflow/tfjs-core/dist/ops/image/grayscale_to_rgb.js:
@tensorflow/tfjs-core/dist/ops/image/transform.js:
@tensorflow/tfjs-core/dist/ops/slice_util.js:
@tensorflow/tfjs-core/dist/backends/einsum_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_fill_empty_rows_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_reshape_util.js:
@tensorflow/tfjs-core/dist/ops/sparse/sparse_segment_reduction_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/GatherNd_Impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseFillEmptyRows_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseReshape_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/SparseSegmentReduction_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringNGrams_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringSplit_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/StringToHashBucketFast_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/BroadcastArgs.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Einsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseFillEmptyRows.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseReshape.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentMean.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SparseSegmentSum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringNGrams.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringSplit.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/StringToHashBucketFast.js:
@tensorflow/tfjs-backend-webgl/dist/transform_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Transform.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/buffer.js:
@tensorflow/tfjs-core/dist/ops/cast.js:
@tensorflow/tfjs-core/dist/ops/print.js:
@tensorflow/tfjs-core/dist/base_side_effects.js:
@tensorflow/tfjs-core/dist/base.js:
@tensorflow/tfjs-backend-webgl/dist/base.js:
  (**
   * @license
   * Copyright 2020 Google Inc. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/image/threshold.js:
  (**
   * @license
   * Copyright 2021 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * https://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/optimizers/register_optimizers.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedRange_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedRange.js:
  (**
   * @license
   * Copyright 2022 Google LLC.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-core/dist/ops/ragged_to_dense_util.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedGather_impl.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/RaggedTensorToTensor_impl.js:
@tensorflow/tfjs-backend-webgl/dist/conv_packed_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cum_impl.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumprod.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Cumsum.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedGather.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/RaggedTensorToTensor.js:
@tensorflow/tfjs-backend-webgl/dist/search_sorted_gpu.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/SearchSorted.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/TensorScatterUpdate.js:
  (**
   * @license
   * Copyright 2022 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the "License");
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an "AS IS" BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)

@tensorflow/tfjs-backend-cpu/dist/kernels/Abs.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Ceil.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Exp.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Expm1.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Floor.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Log.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Rsqrt.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sigmoid.js:
@tensorflow/tfjs-backend-cpu/dist/kernels/Sqrt.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/_FusedMatMul.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/ExpandDims.js:
@tensorflow/tfjs-backend-webgl/dist/kernels/Unique.js:
  (**
   * @license
   * Copyright 2020 Google LLC. All Rights Reserved.
   * Licensed under the Apache License, Version 2.0 (the License);
   * you may not use this file except in compliance with the License.
   * You may obtain a copy of the License at
   *
   * http://www.apache.org/licenses/LICENSE-2.0
   *
   * Unless required by applicable law or agreed to in writing, software
   * distributed under the License is distributed on an AS IS BASIS,
   * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
   * See the License for the specific language governing permissions and
   * limitations under the License.
   * =============================================================================
   *)
*/
