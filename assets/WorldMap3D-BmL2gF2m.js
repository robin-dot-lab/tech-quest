import{i as e,l as t,n,o as r,r as i,t as a}from"./index-V70C9aBw.js";import{At as o,C as s,D as c,Dt as l,Et as u,G as d,K as f,M as p,Ot as m,St as h,Tt as g,U as _,a as v,at as y,bt as b,c as x,dt as S,f as C,g as w,ht as T,i as E,it as ee,pt as D,q as te,rt as ne,s as O,t as k,ut as A,w as j,y as re,yt as M}from"./LimitedCanvas-PEXpP2PK.js";import{t as N}from"./extends-CvVTau-c.js";import{a as P,c as ie,i as ae,l as F,t as oe}from"./models-Dso7LmnZ.js";import{t as I}from"./IslandModel-DcY8eNt6.js";var L=F>=125?`uv1`:`uv2`,se=Object.defineProperty,ce=(e,t,n)=>t in e?se(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,le=(e,t,n)=>(ce(e,typeof t==`symbol`?t:t+``,n),n),ue=class{constructor(){le(this,`_listeners`)}addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let n=this._listeners[e];if(n!==void 0){let e=n.indexOf(t);e!==-1&&n.splice(e,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let t=this._listeners[e.type];if(t!==void 0){e.target=this;let n=t.slice(0);for(let t=0,r=n.length;t<r;t++)n[t].call(this,e);e.target=null}}},de=Object.defineProperty,fe=(e,t,n)=>t in e?de(e,t,{enumerable:!0,configurable:!0,writable:!0,value:n}):e[t]=n,R=(e,t,n)=>(fe(e,typeof t==`symbol`?t:t+``,n),n),pe=new D,me=new y,he=Math.cos(Math.PI/180*70),ge=(e,t)=>(e%t+t)%t,_e=class extends ue{constructor(e,t){super(),R(this,`object`),R(this,`domElement`),R(this,`enabled`,!0),R(this,`target`,new l),R(this,`minDistance`,0),R(this,`maxDistance`,1/0),R(this,`minZoom`,0),R(this,`maxZoom`,1/0),R(this,`minPolarAngle`,0),R(this,`maxPolarAngle`,Math.PI),R(this,`minAzimuthAngle`,-1/0),R(this,`maxAzimuthAngle`,1/0),R(this,`enableDamping`,!1),R(this,`dampingFactor`,.05),R(this,`enableZoom`,!0),R(this,`zoomSpeed`,1),R(this,`enableRotate`,!0),R(this,`rotateSpeed`,1),R(this,`enablePan`,!0),R(this,`panSpeed`,1),R(this,`screenSpacePanning`,!0),R(this,`keyPanSpeed`,7),R(this,`zoomToCursor`,!1),R(this,`autoRotate`,!1),R(this,`autoRotateSpeed`,2),R(this,`reverseOrbit`,!1),R(this,`reverseHorizontalOrbit`,!1),R(this,`reverseVerticalOrbit`,!1),R(this,`keys`,{LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`}),R(this,`mouseButtons`,{LEFT:_.ROTATE,MIDDLE:_.DOLLY,RIGHT:_.PAN}),R(this,`touches`,{ONE:h.ROTATE,TWO:h.DOLLY_PAN}),R(this,`target0`),R(this,`position0`),R(this,`zoom0`),R(this,`_domElementKeyEvents`,null),R(this,`getPolarAngle`),R(this,`getAzimuthalAngle`),R(this,`setPolarAngle`),R(this,`setAzimuthalAngle`),R(this,`getDistance`),R(this,`getZoomScale`),R(this,`listenToKeyEvents`),R(this,`stopListenToKeyEvents`),R(this,`saveState`),R(this,`reset`),R(this,`update`),R(this,`connect`),R(this,`dispose`),R(this,`dollyIn`),R(this,`dollyOut`),R(this,`getScale`),R(this,`setScale`),this.object=e,this.domElement=t,this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this.getPolarAngle=()=>d.phi,this.getAzimuthalAngle=()=>d.theta,this.setPolarAngle=e=>{let t=ge(e,2*Math.PI),r=d.phi;r<0&&(r+=2*Math.PI),t<0&&(t+=2*Math.PI);let i=Math.abs(t-r);2*Math.PI-i<i&&(t<r?t+=2*Math.PI:r+=2*Math.PI),f.phi=t-r,n.update()},this.setAzimuthalAngle=e=>{let t=ge(e,2*Math.PI),r=d.theta;r<0&&(r+=2*Math.PI),t<0&&(t+=2*Math.PI);let i=Math.abs(t-r);2*Math.PI-i<i&&(t<r?t+=2*Math.PI:r+=2*Math.PI),f.theta=t-r,n.update()},this.getDistance=()=>n.object.position.distanceTo(n.target),this.listenToKeyEvents=e=>{e.addEventListener(`keydown`,Z),this._domElementKeyEvents=e},this.stopListenToKeyEvents=()=>{this._domElementKeyEvents.removeEventListener(`keydown`,Z),this._domElementKeyEvents=null},this.saveState=()=>{n.target0.copy(n.target),n.position0.copy(n.object.position),n.zoom0=n.object.zoom},this.reset=()=>{n.target.copy(n.target0),n.object.position.copy(n.position0),n.object.zoom=n.zoom0,n.object.updateProjectionMatrix(),n.dispatchEvent(r),n.update(),s=o.NONE},this.update=(()=>{let t=new l,i=new l(0,1,0),a=new S().setFromUnitVectors(e.up,i),u=a.clone().invert(),h=new l,g=new S,_=2*Math.PI;return function(){let v=n.object.position;a.setFromUnitVectors(e.up,i),u.copy(a).invert(),t.copy(v).sub(n.target),t.applyQuaternion(a),d.setFromVector3(t),n.autoRotate&&s===o.NONE&&N(re()),n.enableDamping?(d.theta+=f.theta*n.dampingFactor,d.phi+=f.phi*n.dampingFactor):(d.theta+=f.theta,d.phi+=f.phi);let y=n.minAzimuthAngle,b=n.maxAzimuthAngle;isFinite(y)&&isFinite(b)&&(y<-Math.PI?y+=_:y>Math.PI&&(y-=_),b<-Math.PI?b+=_:b>Math.PI&&(b-=_),y<=b?d.theta=Math.max(y,Math.min(b,d.theta)):d.theta=d.theta>(y+b)/2?Math.max(y,d.theta):Math.min(b,d.theta)),d.phi=Math.max(n.minPolarAngle,Math.min(n.maxPolarAngle,d.phi)),d.makeSafe(),n.enableDamping===!0?n.target.addScaledVector(m,n.dampingFactor):n.target.add(m),n.zoomToCursor&&k||n.object.isOrthographicCamera?d.radius=ce(d.radius):d.radius=ce(d.radius*p),t.setFromSpherical(d),t.applyQuaternion(u),v.copy(n.target).add(t),n.object.matrixAutoUpdate||n.object.updateMatrix(),n.object.lookAt(n.target),n.enableDamping===!0?(f.theta*=1-n.dampingFactor,f.phi*=1-n.dampingFactor,m.multiplyScalar(1-n.dampingFactor)):(f.set(0,0,0),m.set(0,0,0));let x=!1;if(n.zoomToCursor&&k){let r=null;if(n.object instanceof ee&&n.object.isPerspectiveCamera){let e=t.length();r=ce(e*p);let i=e-r;n.object.position.addScaledVector(te,i),n.object.updateMatrixWorld()}else if(n.object.isOrthographicCamera){let e=new l(O.x,O.y,0);e.unproject(n.object),n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/p)),n.object.updateProjectionMatrix(),x=!0;let i=new l(O.x,O.y,0);i.unproject(n.object),n.object.position.sub(i).add(e),n.object.updateMatrixWorld(),r=t.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),n.zoomToCursor=!1;r!==null&&(n.screenSpacePanning?n.target.set(0,0,-1).transformDirection(n.object.matrix).multiplyScalar(r).add(n.object.position):(pe.origin.copy(n.object.position),pe.direction.set(0,0,-1).transformDirection(n.object.matrix),Math.abs(n.object.up.dot(pe.direction))<he?e.lookAt(n.target):(me.setFromNormalAndCoplanarPoint(n.object.up,n.target),pe.intersectPlane(me,n.target))))}else n.object instanceof ne&&n.object.isOrthographicCamera&&(x=p!==1,x&&(n.object.zoom=Math.max(n.minZoom,Math.min(n.maxZoom,n.object.zoom/p)),n.object.updateProjectionMatrix()));return p=1,k=!1,x||h.distanceToSquared(n.object.position)>c||8*(1-g.dot(n.object.quaternion))>c?(n.dispatchEvent(r),h.copy(n.object.position),g.copy(n.object.quaternion),x=!1,!0):!1}})(),this.connect=e=>{n.domElement=e,n.domElement.style.touchAction=`none`,n.domElement.addEventListener(`contextmenu`,De),n.domElement.addEventListener(`pointerdown`,G),n.domElement.addEventListener(`pointercancel`,q),n.domElement.addEventListener(`wheel`,X)},this.dispose=()=>{var e,t,r,i,a,o;n.domElement&&(n.domElement.style.touchAction=`auto`),(e=n.domElement)==null||e.removeEventListener(`contextmenu`,De),(t=n.domElement)==null||t.removeEventListener(`pointerdown`,G),(r=n.domElement)==null||r.removeEventListener(`pointercancel`,q),(i=n.domElement)==null||i.removeEventListener(`wheel`,X),(a=n.domElement)==null||a.ownerDocument.removeEventListener(`pointermove`,K),(o=n.domElement)==null||o.ownerDocument.removeEventListener(`pointerup`,q),n._domElementKeyEvents!==null&&n._domElementKeyEvents.removeEventListener(`keydown`,Z)};let n=this,r={type:`change`},i={type:`start`},a={type:`end`},o={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},s=o.NONE,c=1e-6,d=new b,f=new b,p=1,m=new l,g=new u,v=new u,y=new u,x=new u,C=new u,w=new u,T=new u,E=new u,D=new u,te=new l,O=new u,k=!1,A=[],j={};function re(){return 2*Math.PI/60/60*n.autoRotateSpeed}function M(){return .95**n.zoomSpeed}function N(e){n.reverseOrbit||n.reverseHorizontalOrbit?f.theta+=e:f.theta-=e}function P(e){n.reverseOrbit||n.reverseVerticalOrbit?f.phi+=e:f.phi-=e}let ie=(()=>{let e=new l;return function(t,n){e.setFromMatrixColumn(n,0),e.multiplyScalar(-t),m.add(e)}})(),ae=(()=>{let e=new l;return function(t,r){n.screenSpacePanning===!0?e.setFromMatrixColumn(r,1):(e.setFromMatrixColumn(r,0),e.crossVectors(n.object.up,e)),e.multiplyScalar(t),m.add(e)}})(),F=(()=>{let e=new l;return function(t,r){let i=n.domElement;if(i&&n.object instanceof ee&&n.object.isPerspectiveCamera){let a=n.object.position;e.copy(a).sub(n.target);let o=e.length();o*=Math.tan(n.object.fov/2*Math.PI/180),ie(2*t*o/i.clientHeight,n.object.matrix),ae(2*r*o/i.clientHeight,n.object.matrix)}else i&&n.object instanceof ne&&n.object.isOrthographicCamera?(ie(t*(n.object.right-n.object.left)/n.object.zoom/i.clientWidth,n.object.matrix),ae(r*(n.object.top-n.object.bottom)/n.object.zoom/i.clientHeight,n.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),n.enablePan=!1)}})();function oe(e){n.object instanceof ee&&n.object.isPerspectiveCamera||n.object instanceof ne&&n.object.isOrthographicCamera?p=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),n.enableZoom=!1)}function I(e){oe(p/e)}function L(e){oe(p*e)}function se(e){if(!n.zoomToCursor||!n.domElement)return;k=!0;let t=n.domElement.getBoundingClientRect(),r=e.clientX-t.left,i=e.clientY-t.top,a=t.width,o=t.height;O.x=r/a*2-1,O.y=-(i/o)*2+1,te.set(O.x,O.y,1).unproject(n.object).sub(n.object.position).normalize()}function ce(e){return Math.max(n.minDistance,Math.min(n.maxDistance,e))}function le(e){g.set(e.clientX,e.clientY)}function ue(e){se(e),T.set(e.clientX,e.clientY)}function de(e){x.set(e.clientX,e.clientY)}function fe(e){v.set(e.clientX,e.clientY),y.subVectors(v,g).multiplyScalar(n.rotateSpeed);let t=n.domElement;t&&(N(2*Math.PI*y.x/t.clientHeight),P(2*Math.PI*y.y/t.clientHeight)),g.copy(v),n.update()}function _e(e){E.set(e.clientX,e.clientY),D.subVectors(E,T),D.y>0?I(M()):D.y<0&&L(M()),T.copy(E),n.update()}function ve(e){C.set(e.clientX,e.clientY),w.subVectors(C,x).multiplyScalar(n.panSpeed),F(w.x,w.y),x.copy(C),n.update()}function z(e){se(e),e.deltaY<0?L(M()):e.deltaY>0&&I(M()),n.update()}function ye(e){let t=!1;switch(e.code){case n.keys.UP:F(0,n.keyPanSpeed),t=!0;break;case n.keys.BOTTOM:F(0,-n.keyPanSpeed),t=!0;break;case n.keys.LEFT:F(n.keyPanSpeed,0),t=!0;break;case n.keys.RIGHT:F(-n.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),n.update())}function be(){if(A.length==1)g.set(A[0].pageX,A[0].pageY);else{let e=.5*(A[0].pageX+A[1].pageX),t=.5*(A[0].pageY+A[1].pageY);g.set(e,t)}}function B(){if(A.length==1)x.set(A[0].pageX,A[0].pageY);else{let e=.5*(A[0].pageX+A[1].pageX),t=.5*(A[0].pageY+A[1].pageY);x.set(e,t)}}function V(){let e=A[0].pageX-A[1].pageX,t=A[0].pageY-A[1].pageY,n=Math.sqrt(e*e+t*t);T.set(0,n)}function xe(){n.enableZoom&&V(),n.enablePan&&B()}function Se(){n.enableZoom&&V(),n.enableRotate&&be()}function H(e){if(A.length==1)v.set(e.pageX,e.pageY);else{let t=Ae(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);v.set(n,r)}y.subVectors(v,g).multiplyScalar(n.rotateSpeed);let t=n.domElement;t&&(N(2*Math.PI*y.x/t.clientHeight),P(2*Math.PI*y.y/t.clientHeight)),g.copy(v)}function U(e){if(A.length==1)C.set(e.pageX,e.pageY);else{let t=Ae(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);C.set(n,r)}w.subVectors(C,x).multiplyScalar(n.panSpeed),F(w.x,w.y),x.copy(C)}function W(e){let t=Ae(e),r=e.pageX-t.x,i=e.pageY-t.y,a=Math.sqrt(r*r+i*i);E.set(0,a),D.set(0,(E.y/T.y)**+n.zoomSpeed),I(D.y),T.copy(E)}function Ce(e){n.enableZoom&&W(e),n.enablePan&&U(e)}function we(e){n.enableZoom&&W(e),n.enableRotate&&H(e)}function G(e){var t,r;n.enabled!==!1&&(A.length===0&&((t=n.domElement)==null||t.ownerDocument.addEventListener(`pointermove`,K),(r=n.domElement)==null||r.ownerDocument.addEventListener(`pointerup`,q)),Oe(e),e.pointerType===`touch`?Te(e):J(e))}function K(e){n.enabled!==!1&&(e.pointerType===`touch`?Ee(e):Y(e))}function q(e){var t,r,i;ke(e),A.length===0&&((t=n.domElement)==null||t.releasePointerCapture(e.pointerId),(r=n.domElement)==null||r.ownerDocument.removeEventListener(`pointermove`,K),(i=n.domElement)==null||i.ownerDocument.removeEventListener(`pointerup`,q)),n.dispatchEvent(a),s=o.NONE}function J(e){let t;switch(e.button){case 0:t=n.mouseButtons.LEFT;break;case 1:t=n.mouseButtons.MIDDLE;break;case 2:t=n.mouseButtons.RIGHT;break;default:t=-1}switch(t){case _.DOLLY:if(n.enableZoom===!1)return;ue(e),s=o.DOLLY;break;case _.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(n.enablePan===!1)return;de(e),s=o.PAN}else{if(n.enableRotate===!1)return;le(e),s=o.ROTATE}break;case _.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(n.enableRotate===!1)return;le(e),s=o.ROTATE}else{if(n.enablePan===!1)return;de(e),s=o.PAN}break;default:s=o.NONE}s!==o.NONE&&n.dispatchEvent(i)}function Y(e){if(n.enabled!==!1)switch(s){case o.ROTATE:if(n.enableRotate===!1)return;fe(e);break;case o.DOLLY:if(n.enableZoom===!1)return;_e(e);break;case o.PAN:if(n.enablePan===!1)return;ve(e)}}function X(e){n.enabled===!1||n.enableZoom===!1||s!==o.NONE&&s!==o.ROTATE||(e.preventDefault(),n.dispatchEvent(i),z(e),n.dispatchEvent(a))}function Z(e){n.enabled!==!1&&n.enablePan!==!1&&ye(e)}function Te(e){switch(Q(e),A.length){case 1:switch(n.touches.ONE){case h.ROTATE:if(n.enableRotate===!1)return;be(),s=o.TOUCH_ROTATE;break;case h.PAN:if(n.enablePan===!1)return;B(),s=o.TOUCH_PAN;break;default:s=o.NONE}break;case 2:switch(n.touches.TWO){case h.DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;xe(),s=o.TOUCH_DOLLY_PAN;break;case h.DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;Se(),s=o.TOUCH_DOLLY_ROTATE;break;default:s=o.NONE}break;default:s=o.NONE}s!==o.NONE&&n.dispatchEvent(i)}function Ee(e){switch(Q(e),s){case o.TOUCH_ROTATE:if(n.enableRotate===!1)return;H(e),n.update();break;case o.TOUCH_PAN:if(n.enablePan===!1)return;U(e),n.update();break;case o.TOUCH_DOLLY_PAN:if(n.enableZoom===!1&&n.enablePan===!1)return;Ce(e),n.update();break;case o.TOUCH_DOLLY_ROTATE:if(n.enableZoom===!1&&n.enableRotate===!1)return;we(e),n.update();break;default:s=o.NONE}}function De(e){n.enabled!==!1&&e.preventDefault()}function Oe(e){A.push(e)}function ke(e){delete j[e.pointerId];for(let t=0;t<A.length;t++)if(A[t].pointerId==e.pointerId){A.splice(t,1);return}}function Q(e){let t=j[e.pointerId];t===void 0&&(t=new u,j[e.pointerId]=t),t.set(e.pageX,e.pageY)}function Ae(e){let t=e.pointerId===A[0].pointerId?A[1]:A[0];return j[t.pointerId]}this.dollyIn=(e=M())=>{L(e),n.update()},this.dollyOut=(e=M())=>{I(e),n.update()},this.getScale=()=>p,this.setScale=e=>{oe(e),n.update()},this.getZoomScale=()=>M(),t!==void 0&&this.connect(t),this.update()}},ve=new C,z=new l,ye=class extends s{constructor(){super(),this.isLineSegmentsGeometry=!0,this.type=`LineSegmentsGeometry`,this.setIndex([0,2,1,2,3,1,2,4,3,4,5,3,4,6,5,6,7,5]),this.setAttribute(`position`,new re([-1,2,0,1,2,0,-1,1,0,1,1,0,-1,0,0,1,0,0,-1,-1,0,1,-1,0],3)),this.setAttribute(`uv`,new re([-1,2,1,2,-1,1,1,1,-1,-1,1,-1,-1,-2,1,-2],2))}applyMatrix4(e){let t=this.attributes.instanceStart,n=this.attributes.instanceEnd;return t!==void 0&&(t.applyMatrix4(e),n.applyMatrix4(e),t.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}setPositions(e){let t;e instanceof Float32Array?t=e:Array.isArray(e)&&(t=new Float32Array(e));let n=new j(t,6,1);return this.setAttribute(`instanceStart`,new c(n,3,0)),this.setAttribute(`instanceEnd`,new c(n,3,3)),this.computeBoundingBox(),this.computeBoundingSphere(),this}setColors(e,t=3){let n;e instanceof Float32Array?n=e:Array.isArray(e)&&(n=new Float32Array(e));let r=new j(n,t*2,1);return this.setAttribute(`instanceColorStart`,new c(r,t,0)),this.setAttribute(`instanceColorEnd`,new c(r,t,t)),this}fromWireframeGeometry(e){return this.setPositions(e.attributes.position.array),this}fromEdgesGeometry(e){return this.setPositions(e.attributes.position.array),this}fromMesh(e){return this.fromWireframeGeometry(new o(e.geometry)),this}fromLineSegments(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new C);let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;e!==void 0&&t!==void 0&&(this.boundingBox.setFromBufferAttribute(e),ve.setFromBufferAttribute(t),this.boundingBox.union(ve))}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new M),this.boundingBox===null&&this.computeBoundingBox();let e=this.attributes.instanceStart,t=this.attributes.instanceEnd;if(e!==void 0&&t!==void 0){let n=this.boundingSphere.center;this.boundingBox.getCenter(n);let r=0;for(let i=0,a=e.count;i<a;i++)z.fromBufferAttribute(e,i),r=Math.max(r,n.distanceToSquared(z)),z.fromBufferAttribute(t,i),r=Math.max(r,n.distanceToSquared(z));this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error(`THREE.LineSegmentsGeometry.computeBoundingSphere(): Computed radius is NaN. The instanced position data is likely to have NaN values.`,this)}}toJSON(){}applyMatrix(e){return console.warn(`THREE.LineSegmentsGeometry: applyMatrix() has been renamed to applyMatrix4().`),this.applyMatrix4(e)}},be=class extends ye{constructor(){super(),this.isLineGeometry=!0,this.type=`LineGeometry`}setPositions(e){let t=e.length-3,n=new Float32Array(2*t);for(let r=0;r<t;r+=3)n[2*r]=e[r],n[2*r+1]=e[r+1],n[2*r+2]=e[r+2],n[2*r+3]=e[r+3],n[2*r+4]=e[r+4],n[2*r+5]=e[r+5];return super.setPositions(n),this}setColors(e,t=3){let n=e.length-t,r=new Float32Array(2*n);if(t===3)for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5];else for(let i=0;i<n;i+=t)r[2*i]=e[i],r[2*i+1]=e[i+1],r[2*i+2]=e[i+2],r[2*i+3]=e[i+3],r[2*i+4]=e[i+4],r[2*i+5]=e[i+5],r[2*i+6]=e[i+6],r[2*i+7]=e[i+7];return super.setColors(r,t),this}fromLine(e){let t=e.geometry;return this.setPositions(t.attributes.position.array),this}},B=class extends T{constructor(e){super({type:`LineMaterial`,uniforms:g.clone(g.merge([x.common,x.fog,{worldUnits:{value:1},linewidth:{value:1},resolution:{value:new u(1,1)},dashOffset:{value:0},dashScale:{value:1},dashSize:{value:1},gapSize:{value:1}}])),vertexShader:`
				#include <common>
				#include <fog_pars_vertex>
				#include <logdepthbuf_pars_vertex>
				#include <clipping_planes_pars_vertex>

				uniform float linewidth;
				uniform vec2 resolution;

				attribute vec3 instanceStart;
				attribute vec3 instanceEnd;

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
						attribute vec4 instanceColorStart;
						attribute vec4 instanceColorEnd;
					#else
						varying vec3 vLineColor;
						attribute vec3 instanceColorStart;
						attribute vec3 instanceColorEnd;
					#endif
				#endif

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#ifdef USE_DASH

					uniform float dashScale;
					attribute float instanceDistanceStart;
					attribute float instanceDistanceEnd;
					varying float vLineDistance;

				#endif

				void trimSegment( const in vec4 start, inout vec4 end ) {

					// trim end segment so it terminates between the camera plane and the near plane

					// conservative estimate of the near plane
					float a = projectionMatrix[ 2 ][ 2 ]; // 3nd entry in 3th column
					float b = projectionMatrix[ 3 ][ 2 ]; // 3nd entry in 4th column
					float nearEstimate = - 0.5 * b / a;

					float alpha = ( nearEstimate - start.z ) / ( end.z - start.z );

					end.xyz = mix( start.xyz, end.xyz, alpha );

				}

				void main() {

					#ifdef USE_COLOR

						vLineColor = ( position.y < 0.5 ) ? instanceColorStart : instanceColorEnd;

					#endif

					#ifdef USE_DASH

						vLineDistance = ( position.y < 0.5 ) ? dashScale * instanceDistanceStart : dashScale * instanceDistanceEnd;
						vUv = uv;

					#endif

					float aspect = resolution.x / resolution.y;

					// camera space
					vec4 start = modelViewMatrix * vec4( instanceStart, 1.0 );
					vec4 end = modelViewMatrix * vec4( instanceEnd, 1.0 );

					#ifdef WORLD_UNITS

						worldStart = start.xyz;
						worldEnd = end.xyz;

					#else

						vUv = uv;

					#endif

					// special case for perspective projection, and segments that terminate either in, or behind, the camera plane
					// clearly the gpu firmware has a way of addressing this issue when projecting into ndc space
					// but we need to perform ndc-space calculations in the shader, so we must address this issue directly
					// perhaps there is a more elegant solution -- WestLangley

					bool perspective = ( projectionMatrix[ 2 ][ 3 ] == - 1.0 ); // 4th entry in the 3rd column

					if ( perspective ) {

						if ( start.z < 0.0 && end.z >= 0.0 ) {

							trimSegment( start, end );

						} else if ( end.z < 0.0 && start.z >= 0.0 ) {

							trimSegment( end, start );

						}

					}

					// clip space
					vec4 clipStart = projectionMatrix * start;
					vec4 clipEnd = projectionMatrix * end;

					// ndc space
					vec3 ndcStart = clipStart.xyz / clipStart.w;
					vec3 ndcEnd = clipEnd.xyz / clipEnd.w;

					// direction
					vec2 dir = ndcEnd.xy - ndcStart.xy;

					// account for clip-space aspect ratio
					dir.x *= aspect;
					dir = normalize( dir );

					#ifdef WORLD_UNITS

						// get the offset direction as perpendicular to the view vector
						vec3 worldDir = normalize( end.xyz - start.xyz );
						vec3 offset;
						if ( position.y < 0.5 ) {

							offset = normalize( cross( start.xyz, worldDir ) );

						} else {

							offset = normalize( cross( end.xyz, worldDir ) );

						}

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						float forwardOffset = dot( worldDir, vec3( 0.0, 0.0, 1.0 ) );

						// don't extend the line if we're rendering dashes because we
						// won't be rendering the endcaps
						#ifndef USE_DASH

							// extend the line bounds to encompass  endcaps
							start.xyz += - worldDir * linewidth * 0.5;
							end.xyz += worldDir * linewidth * 0.5;

							// shift the position of the quad so it hugs the forward edge of the line
							offset.xy -= dir * forwardOffset;
							offset.z += 0.5;

						#endif

						// endcaps
						if ( position.y > 1.0 || position.y < 0.0 ) {

							offset.xy += dir * 2.0 * forwardOffset;

						}

						// adjust for linewidth
						offset *= linewidth * 0.5;

						// set the world position
						worldPos = ( position.y < 0.5 ) ? start : end;
						worldPos.xyz += offset;

						// project the worldpos
						vec4 clip = projectionMatrix * worldPos;

						// shift the depth of the projected points so the line
						// segments overlap neatly
						vec3 clipPose = ( position.y < 0.5 ) ? ndcStart : ndcEnd;
						clip.z = clipPose.z * clip.w;

					#else

						vec2 offset = vec2( dir.y, - dir.x );
						// undo aspect ratio adjustment
						dir.x /= aspect;
						offset.x /= aspect;

						// sign flip
						if ( position.x < 0.0 ) offset *= - 1.0;

						// endcaps
						if ( position.y < 0.0 ) {

							offset += - dir;

						} else if ( position.y > 1.0 ) {

							offset += dir;

						}

						// adjust for linewidth
						offset *= linewidth;

						// adjust for clip-space to screen-space conversion // maybe resolution should be based on viewport ...
						offset /= resolution.y;

						// select end
						vec4 clip = ( position.y < 0.5 ) ? clipStart : clipEnd;

						// back to clip space
						offset *= clip.w;

						clip.xy += offset;

					#endif

					gl_Position = clip;

					vec4 mvPosition = ( position.y < 0.5 ) ? start : end; // this is an approximation

					#include <logdepthbuf_vertex>
					#include <clipping_planes_vertex>
					#include <fog_vertex>

				}
			`,fragmentShader:`
				uniform vec3 diffuse;
				uniform float opacity;
				uniform float linewidth;

				#ifdef USE_DASH

					uniform float dashOffset;
					uniform float dashSize;
					uniform float gapSize;

				#endif

				varying float vLineDistance;

				#ifdef WORLD_UNITS

					varying vec4 worldPos;
					varying vec3 worldStart;
					varying vec3 worldEnd;

					#ifdef USE_DASH

						varying vec2 vUv;

					#endif

				#else

					varying vec2 vUv;

				#endif

				#include <common>
				#include <fog_pars_fragment>
				#include <logdepthbuf_pars_fragment>
				#include <clipping_planes_pars_fragment>

				#ifdef USE_COLOR
					#ifdef USE_LINE_COLOR_ALPHA
						varying vec4 vLineColor;
					#else
						varying vec3 vLineColor;
					#endif
				#endif

				vec2 closestLineToLine(vec3 p1, vec3 p2, vec3 p3, vec3 p4) {

					float mua;
					float mub;

					vec3 p13 = p1 - p3;
					vec3 p43 = p4 - p3;

					vec3 p21 = p2 - p1;

					float d1343 = dot( p13, p43 );
					float d4321 = dot( p43, p21 );
					float d1321 = dot( p13, p21 );
					float d4343 = dot( p43, p43 );
					float d2121 = dot( p21, p21 );

					float denom = d2121 * d4343 - d4321 * d4321;

					float numer = d1343 * d4321 - d1321 * d4343;

					mua = numer / denom;
					mua = clamp( mua, 0.0, 1.0 );
					mub = ( d1343 + d4321 * ( mua ) ) / d4343;
					mub = clamp( mub, 0.0, 1.0 );

					return vec2( mua, mub );

				}

				void main() {

					#include <clipping_planes_fragment>

					#ifdef USE_DASH

						if ( vUv.y < - 1.0 || vUv.y > 1.0 ) discard; // discard endcaps

						if ( mod( vLineDistance + dashOffset, dashSize + gapSize ) > dashSize ) discard; // todo - FIX

					#endif

					float alpha = opacity;

					#ifdef WORLD_UNITS

						// Find the closest points on the view ray and the line segment
						vec3 rayEnd = normalize( worldPos.xyz ) * 1e5;
						vec3 lineDir = worldEnd - worldStart;
						vec2 params = closestLineToLine( worldStart, worldEnd, vec3( 0.0, 0.0, 0.0 ), rayEnd );

						vec3 p1 = worldStart + lineDir * params.x;
						vec3 p2 = rayEnd * params.y;
						vec3 delta = p1 - p2;
						float len = length( delta );
						float norm = len / linewidth;

						#ifndef USE_DASH

							#ifdef USE_ALPHA_TO_COVERAGE

								float dnorm = fwidth( norm );
								alpha = 1.0 - smoothstep( 0.5 - dnorm, 0.5 + dnorm, norm );

							#else

								if ( norm > 0.5 ) {

									discard;

								}

							#endif

						#endif

					#else

						#ifdef USE_ALPHA_TO_COVERAGE

							// artifacts appear on some hardware if a derivative is taken within a conditional
							float a = vUv.x;
							float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
							float len2 = a * a + b * b;
							float dlen = fwidth( len2 );

							if ( abs( vUv.y ) > 1.0 ) {

								alpha = 1.0 - smoothstep( 1.0 - dlen, 1.0 + dlen, len2 );

							}

						#else

							if ( abs( vUv.y ) > 1.0 ) {

								float a = vUv.x;
								float b = ( vUv.y > 0.0 ) ? vUv.y - 1.0 : vUv.y + 1.0;
								float len2 = a * a + b * b;

								if ( len2 > 1.0 ) discard;

							}

						#endif

					#endif

					vec4 diffuseColor = vec4( diffuse, alpha );
					#ifdef USE_COLOR
						#ifdef USE_LINE_COLOR_ALPHA
							diffuseColor *= vLineColor;
						#else
							diffuseColor.rgb *= vLineColor;
						#endif
					#endif

					#include <logdepthbuf_fragment>

					gl_FragColor = diffuseColor;

					#include <tonemapping_fragment>
					#include <${F>=154?`colorspace_fragment`:`encodings_fragment`}>
					#include <fog_fragment>
					#include <premultiplied_alpha_fragment>

				}
			`,clipping:!0}),this.isLineMaterial=!0,this.onBeforeCompile=function(){this.transparent?this.defines.USE_LINE_COLOR_ALPHA=`1`:delete this.defines.USE_LINE_COLOR_ALPHA},Object.defineProperties(this,{color:{enumerable:!0,get:function(){return this.uniforms.diffuse.value},set:function(e){this.uniforms.diffuse.value=e}},worldUnits:{enumerable:!0,get:function(){return`WORLD_UNITS`in this.defines},set:function(e){e===!0?this.defines.WORLD_UNITS=``:delete this.defines.WORLD_UNITS}},linewidth:{enumerable:!0,get:function(){return this.uniforms.linewidth.value},set:function(e){this.uniforms.linewidth.value=e}},dashed:{enumerable:!0,get:function(){return`USE_DASH`in this.defines},set(e){!!e!=`USE_DASH`in this.defines&&(this.needsUpdate=!0),e===!0?this.defines.USE_DASH=``:delete this.defines.USE_DASH}},dashScale:{enumerable:!0,get:function(){return this.uniforms.dashScale.value},set:function(e){this.uniforms.dashScale.value=e}},dashSize:{enumerable:!0,get:function(){return this.uniforms.dashSize.value},set:function(e){this.uniforms.dashSize.value=e}},dashOffset:{enumerable:!0,get:function(){return this.uniforms.dashOffset.value},set:function(e){this.uniforms.dashOffset.value=e}},gapSize:{enumerable:!0,get:function(){return this.uniforms.gapSize.value},set:function(e){this.uniforms.gapSize.value=e}},opacity:{enumerable:!0,get:function(){return this.uniforms.opacity.value},set:function(e){this.uniforms.opacity.value=e}},resolution:{enumerable:!0,get:function(){return this.uniforms.resolution.value},set:function(e){this.uniforms.resolution.value.copy(e)}},alphaToCoverage:{enumerable:!0,get:function(){return`USE_ALPHA_TO_COVERAGE`in this.defines},set:function(e){!!e!=`USE_ALPHA_TO_COVERAGE`in this.defines&&(this.needsUpdate=!0),e===!0?(this.defines.USE_ALPHA_TO_COVERAGE=``,this.extensions.derivatives=!0):(delete this.defines.USE_ALPHA_TO_COVERAGE,this.extensions.derivatives=!1)}}}),this.setValues(e)}},V=new m,xe=new l,Se=new l,H=new m,U=new m,W=new m,Ce=new l,we=new f,G=new p,K=new l,q=new C,J=new M,Y=new m,X,Z;function Te(e,t,n){return Y.set(0,0,-t,1).applyMatrix4(e.projectionMatrix),Y.multiplyScalar(1/Y.w),Y.x=Z/n.width,Y.y=Z/n.height,Y.applyMatrix4(e.projectionMatrixInverse),Y.multiplyScalar(1/Y.w),Math.abs(Math.max(Y.x,Y.y))}function Ee(e,t){let n=e.matrixWorld,r=e.geometry,i=r.attributes.instanceStart,a=r.attributes.instanceEnd,o=Math.min(r.instanceCount,i.count);for(let r=0,s=o;r<s;r++){G.start.fromBufferAttribute(i,r),G.end.fromBufferAttribute(a,r),G.applyMatrix4(n);let o=new l,s=new l;X.distanceSqToSegment(G.start,G.end,s,o),s.distanceTo(o)<Z*.5&&t.push({point:s,pointOnLine:o,distance:X.origin.distanceTo(s),object:e,face:null,faceIndex:r,uv:null,[L]:null})}}function De(e,t,n){let r=t.projectionMatrix,i=e.material.resolution,a=e.matrixWorld,o=e.geometry,s=o.attributes.instanceStart,c=o.attributes.instanceEnd,u=Math.min(o.instanceCount,s.count),f=-t.near;X.at(1,W),W.w=1,W.applyMatrix4(t.matrixWorldInverse),W.applyMatrix4(r),W.multiplyScalar(1/W.w),W.x*=i.x/2,W.y*=i.y/2,W.z=0,Ce.copy(W),we.multiplyMatrices(t.matrixWorldInverse,a);for(let t=0,o=u;t<o;t++){if(H.fromBufferAttribute(s,t),U.fromBufferAttribute(c,t),H.w=1,U.w=1,H.applyMatrix4(we),U.applyMatrix4(we),H.z>f&&U.z>f)continue;if(H.z>f){let e=H.z-U.z,t=(H.z-f)/e;H.lerp(U,t)}else if(U.z>f){let e=U.z-H.z,t=(U.z-f)/e;U.lerp(H,t)}H.applyMatrix4(r),U.applyMatrix4(r),H.multiplyScalar(1/H.w),U.multiplyScalar(1/U.w),H.x*=i.x/2,H.y*=i.y/2,U.x*=i.x/2,U.y*=i.y/2,G.start.copy(H),G.start.z=0,G.end.copy(U),G.end.z=0;let o=G.closestPointToPointParameter(Ce,!0);G.at(o,K);let u=d.lerp(H.z,U.z,o),p=u>=-1&&u<=1,m=Ce.distanceTo(K)<Z*.5;if(p&&m){G.start.fromBufferAttribute(s,t),G.end.fromBufferAttribute(c,t),G.start.applyMatrix4(a),G.end.applyMatrix4(a);let r=new l,i=new l;X.distanceSqToSegment(G.start,G.end,i,r),n.push({point:i,pointOnLine:r,distance:X.origin.distanceTo(i),object:e,face:null,faceIndex:t,uv:null,[L]:null})}}}var Oe=class extends te{constructor(e=new ye,t=new B({color:Math.random()*0xffffff})){super(e,t),this.isLineSegments2=!0,this.type=`LineSegments2`}computeLineDistances(){let e=this.geometry,t=e.attributes.instanceStart,n=e.attributes.instanceEnd,r=new Float32Array(2*t.count);for(let e=0,i=0,a=t.count;e<a;e++,i+=2)xe.fromBufferAttribute(t,e),Se.fromBufferAttribute(n,e),r[i]=i===0?0:r[i-1],r[i+1]=r[i]+xe.distanceTo(Se);let i=new j(r,2,1);return e.setAttribute(`instanceDistanceStart`,new c(i,1,0)),e.setAttribute(`instanceDistanceEnd`,new c(i,1,1)),this}raycast(e,t){let n=this.material.worldUnits,r=e.camera;r===null&&!n&&console.error(`LineSegments2: "Raycaster.camera" needs to be set in order to raycast against LineSegments2 while worldUnits is set to false.`);let i=e.params.Line2===void 0?0:e.params.Line2.threshold||0;X=e.ray;let a=this.matrixWorld,o=this.geometry,s=this.material;Z=s.linewidth+i,o.boundingSphere===null&&o.computeBoundingSphere(),J.copy(o.boundingSphere).applyMatrix4(a);let c;if(c=n?Z*.5:Te(r,Math.max(r.near,J.distanceToPoint(X.origin)),s.resolution),J.radius+=c,X.intersectsSphere(J)===!1)return;o.boundingBox===null&&o.computeBoundingBox(),q.copy(o.boundingBox).applyMatrix4(a);let l;l=n?Z*.5:Te(r,Math.max(r.near,q.distanceToPoint(X.origin)),s.resolution),q.expandByScalar(l),X.intersectsBox(q)!==!1&&(n?Ee(this,t):De(this,r,t))}onBeforeRender(e){let t=this.material.uniforms;t&&t.resolution&&(e.getViewport(V),this.material.uniforms.resolution.value.set(V.z,V.w))}},ke=class extends Oe{constructor(e=new be,t=new B({color:Math.random()*0xffffff})){super(e,t),this.isLine2=!0,this.type=`Line2`}},Q=t(r()),Ae=Q.forwardRef(function({points:e,color:t=0xffffff,vertexColors:n,linewidth:r,lineWidth:i,segments:a,dashed:o,...s},c){var d;let f=O(e=>e.size),p=Q.useMemo(()=>a?new Oe:new ke,[a]),[h]=Q.useState(()=>new B),g=(n==null||(d=n[0])==null?void 0:d.length)===4?4:3,_=Q.useMemo(()=>{let r=a?new ye:new be,i=e.map(e=>{let t=Array.isArray(e);return e instanceof l||e instanceof m?[e.x,e.y,e.z]:e instanceof u?[e.x,e.y,0]:t&&e.length===3?[e[0],e[1],e[2]]:t&&e.length===2?[e[0],e[1],0]:e});if(r.setPositions(i.flat()),n){t=0xffffff;let e=n.map(e=>e instanceof w?e.toArray():e);r.setColors(e.flat(),g)}return r},[e,a,n,g]);return Q.useLayoutEffect(()=>{p.computeLineDistances()},[e,p]),Q.useLayoutEffect(()=>{o?h.defines.USE_DASH=``:delete h.defines.USE_DASH,h.needsUpdate=!0},[o,h]),Q.useEffect(()=>()=>{_.dispose(),h.dispose()},[_]),Q.createElement(`primitive`,N({object:p,ref:c},s),Q.createElement(`primitive`,{object:_,attach:`geometry`}),Q.createElement(`primitive`,N({object:h,attach:`material`,color:t,vertexColors:!!n,resolution:[f.width,f.height],linewidth:r??i??1,dashed:o,transparent:g===4},s)))}),je=new l,Me=Q.forwardRef(function({start:e=[0,0,0],end:t=[0,0,0],mid:n,segments:r=20,...i},a){let o=Q.useRef(null);Q.useImperativeHandle(a,()=>o.current);let[s]=Q.useState(()=>new A(void 0,void 0,void 0)),c=Q.useCallback((e,t,n,r=20)=>(e instanceof l?s.v0.copy(e):s.v0.set(...e),t instanceof l?s.v2.copy(t):s.v2.set(...t),n instanceof l?s.v1.copy(n):Array.isArray(n)?s.v1.set(...n):s.v1.copy(s.v0.clone().add(s.v2.clone().sub(s.v0)).add(je.set(0,s.v0.y-s.v2.y,0))),s.getPoints(r)),[]);Q.useLayoutEffect(()=>{o.current.setPoints=(e,t,n)=>{let r=c(e,t,n);o.current.geometry&&o.current.geometry.setPositions(r.map(e=>e.toArray()).flat())}},[]);let u=Q.useMemo(()=>c(e,t,n,r),[e,t,n,r]);return Q.createElement(Ae,N({ref:o,points:u},i))}),Ne=parseInt(`187`.replace(/\D+/g,``)),Pe=Q.forwardRef(({makeDefault:e,camera:t,regress:n,domElement:r,enableDamping:i=!0,keyEvents:a=!1,onChange:o,onStart:s,onEnd:c,...l},u)=>{let d=O(e=>e.invalidate),f=O(e=>e.camera),p=O(e=>e.gl),m=O(e=>e.events),h=O(e=>e.setEvents),g=O(e=>e.set),_=O(e=>e.get),y=O(e=>e.performance),b=t||f,x=r||m.connected||p.domElement,S=Q.useMemo(()=>new _e(b),[b]);return v(()=>{S.enabled&&S.update()},-1),Q.useEffect(()=>(a&&S.connect(a===!0?x:a),S.connect(x),()=>void S.dispose()),[a,x,n,S,d]),Q.useEffect(()=>{let e=e=>{d(),n&&y.regress(),o&&o(e)},t=e=>{s&&s(e)},r=e=>{c&&c(e)};return S.addEventListener(`change`,e),S.addEventListener(`start`,t),S.addEventListener(`end`,r),()=>{S.removeEventListener(`start`,t),S.removeEventListener(`end`,r),S.removeEventListener(`change`,e)}},[o,s,c,S,d,h]),Q.useEffect(()=>{if(e){let e=_().controls;return g({controls:S}),()=>g({controls:e})}},[e,S]),Q.createElement(`primitive`,N({ref:u,object:S,enableDamping:i},l))}),Fe=class extends T{constructor(){super({uniforms:{time:{value:0},fade:{value:1}},vertexShader:`
      uniform float time;
      attribute float size;
      varying vec3 vColor;
      void main() {
        vColor = color;
        vec4 mvPosition = modelViewMatrix * vec4(position, 0.5);
        gl_PointSize = size * (30.0 / -mvPosition.z) * (3.0 + sin(time + 100.0));
        gl_Position = projectionMatrix * mvPosition;
      }`,fragmentShader:`
      uniform sampler2D pointTexture;
      uniform float fade;
      varying vec3 vColor;
      void main() {
        float opacity = 1.0;
        if (fade == 1.0) {
          float d = distance(gl_PointCoord, vec2(0.5, 0.5));
          opacity = 1.0 / (1.0 + exp(16.0 * (d - 0.25)));
        }
        gl_FragColor = vec4(vColor, opacity);

        #include <tonemapping_fragment>
	      #include <${Ne>=154?`colorspace_fragment`:`encodings_fragment`}>
      }`})}},Ie=e=>new l().setFromSpherical(new b(e,Math.acos(1-Math.random()*2),Math.random()*2*Math.PI)),Le=Q.forwardRef(({radius:e=100,depth:t=50,count:n=5e3,saturation:r=0,factor:i=4,fade:a=!1,speed:o=1},s)=>{let c=Q.useRef(null),[l,u,d]=Q.useMemo(()=>{let a=[],o=[],s=Array.from({length:n},()=>(.5+.5*Math.random())*i),c=new w,l=e+t,u=t/n;for(let e=0;e<n;e++)l-=u*Math.random(),a.push(...Ie(l).toArray()),c.setHSL(e/n,r,.9),o.push(c.r,c.g,c.b);return[new Float32Array(a),new Float32Array(o),new Float32Array(s)]},[n,t,i,e,r]);v(e=>c.current&&(c.current.uniforms.time.value=e.clock.elapsedTime*o));let[f]=Q.useState(()=>new Fe);return Q.createElement(`points`,{ref:s},Q.createElement(`bufferGeometry`,null,Q.createElement(`bufferAttribute`,{attach:`attributes-position`,args:[l,3]}),Q.createElement(`bufferAttribute`,{attach:`attributes-color`,args:[u,3]}),Q.createElement(`bufferAttribute`,{attach:`attributes-size`,args:[d,1]})),Q.createElement(`primitive`,{ref:c,object:f,attach:`material`,blending:2,"uniforms-fade-value":a,depthWrite:!1,transparent:!0,vertexColors:!0}))}),Re=class extends T{constructor(){super({uniforms:{time:{value:0},pixelRatio:{value:1}},vertexShader:`
        uniform float pixelRatio;
        uniform float time;
        attribute float size;  
        attribute float speed;  
        attribute float opacity;
        attribute vec3 noise;
        attribute vec3 color;
        varying vec3 vColor;
        varying float vOpacity;

        void main() {
          vec4 modelPosition = modelMatrix * vec4(position, 1.0);
          modelPosition.y += sin(time * speed + modelPosition.x * noise.x * 100.0) * 0.2;
          modelPosition.z += cos(time * speed + modelPosition.x * noise.y * 100.0) * 0.2;
          modelPosition.x += cos(time * speed + modelPosition.x * noise.z * 100.0) * 0.2;
          vec4 viewPosition = viewMatrix * modelPosition;
          vec4 projectionPostion = projectionMatrix * viewPosition;
          gl_Position = projectionPostion;
          gl_PointSize = size * 25. * pixelRatio;
          gl_PointSize *= (1.0 / - viewPosition.z);
          vColor = color;
          vOpacity = opacity;
        }
      `,fragmentShader:`
        varying vec3 vColor;
        varying float vOpacity;
        void main() {
          float distanceToCenter = distance(gl_PointCoord, vec2(0.5));
          float strength = 0.05 / distanceToCenter - 0.1;
          gl_FragColor = vec4(vColor, strength * vOpacity);
          #include <tonemapping_fragment>
          #include <${Ne>=154?`colorspace_fragment`:`encodings_fragment`}>
        }
      `})}get time(){return this.uniforms.time.value}set time(e){this.uniforms.time.value=e}get pixelRatio(){return this.uniforms.pixelRatio.value}set pixelRatio(e){this.uniforms.pixelRatio.value=e}},ze=e=>e&&e.constructor===Float32Array,Be=e=>[e.r,e.g,e.b],Ve=e=>e instanceof u||e instanceof l||e instanceof m,He=e=>Array.isArray(e)?e:Ve(e)?e.toArray():[e,e,e];function Ue(e,t,n){return Q.useMemo(()=>{if(t!==void 0){if(ze(t))return t;if(t instanceof w){let n=Array.from({length:e*3},()=>Be(t)).flat();return Float32Array.from(n)}if(Ve(t)||Array.isArray(t)){let n=Array.from({length:e*3},()=>He(t)).flat();return Float32Array.from(n)}return Float32Array.from({length:e},()=>t)}return Float32Array.from({length:e},n)},[t])}var We=Q.forwardRef(({noise:e=1,count:t=100,speed:n=1,opacity:r=1,scale:i=1,size:a,color:o,children:s,...c},l)=>{Q.useMemo(()=>E({SparklesImplMaterial:Re}),[]);let u=Q.useRef(null),f=O(e=>e.viewport.dpr),p=He(i),m=Q.useMemo(()=>Float32Array.from(Array.from({length:t},()=>p.map(d.randFloatSpread)).flat()),[t,...p]),h=Ue(t,a,Math.random),g=Ue(t,r),_=Ue(t,n),y=Ue(t*3,e),b=Ue(o===void 0?t*3:t,ze(o)?o:new w(o),()=>1);return v(e=>{u.current&&u.current.material&&(u.current.material.time=e.clock.elapsedTime)}),Q.useImperativeHandle(l,()=>u.current,[]),Q.createElement(`points`,N({key:`particle-${t}-${JSON.stringify(i)}`},c,{ref:u}),Q.createElement(`bufferGeometry`,null,Q.createElement(`bufferAttribute`,{attach:`attributes-position`,args:[m,3]}),Q.createElement(`bufferAttribute`,{attach:`attributes-size`,args:[h,1]}),Q.createElement(`bufferAttribute`,{attach:`attributes-opacity`,args:[g,1]}),Q.createElement(`bufferAttribute`,{attach:`attributes-speed`,args:[_,1]}),Q.createElement(`bufferAttribute`,{attach:`attributes-color`,args:[b,3]}),Q.createElement(`bufferAttribute`,{attach:`attributes-noise`,args:[y,3]})),s||Q.createElement(`sparklesImplMaterial`,{transparent:!0,pixelRatio:f,depthWrite:!1}))}),$=e();Object.values(oe).forEach(e=>ie.preload(e));function Ge({world:e,index:t,state:n,onSelect:r,registry:i}){let a=ae[e.island]??ae.data,o=n===`locked`||n===`soon`,s=(0,Q.useRef)(null),c=(0,Q.useRef)(null),[u,d]=(0,Q.useState)(!1),[f,p,m]=P[t];return v(({clock:e},r)=>{let i=e.getElapsedTime();if(s.current){s.current.position.y=p+Math.sin(i*.55+t*1.3)*.12;let e=u?1.07:1;s.current.scale.lerp(new l(e,e,e),Math.min(1,r*8))}if(c.current){let e=c.current.material;e.opacity=(n===`open`?.55:.3)+Math.sin(i*2+t)*.15+(u?.2:0)}}),(0,Q.useEffect)(()=>{let t=s.current;return t&&i.groups.set(e.id,t),()=>{i.groups.delete(e.id)}},[i,e.id]),(0,Q.useEffect)(()=>{i.labels.get(e.id)?.classList.toggle(`is-hover`,u)},[u,i,e.id]),(0,$.jsxs)(`group`,{ref:s,position:[f,p,m],onClick:t=>{t.stopPropagation(),r(e.id)},onPointerOver:e=>{e.stopPropagation(),d(!0),document.body.style.cursor=`pointer`},onPointerOut:()=>{d(!1),document.body.style.cursor=``},children:[(0,$.jsx)(I,{def:a,accent:e.accent,locked:o}),!o&&(0,$.jsxs)(`mesh`,{ref:c,rotation:[-Math.PI/2,0,0],position:[0,-.02,0],children:[(0,$.jsx)(`ringGeometry`,{args:[1.75,1.9,48]}),(0,$.jsx)(`meshBasicMaterial`,{color:e.accent,transparent:!0,opacity:.4,toneMapped:!1})]}),n===`open`&&(0,$.jsxs)(`mesh`,{position:[0,3.2,0],children:[(0,$.jsx)(`cylinderGeometry`,{args:[.05,.22,4.4,16,1,!0]}),(0,$.jsx)(`meshBasicMaterial`,{color:e.accent,transparent:!0,opacity:.28,toneMapped:!1,side:2,depthWrite:!1,blending:2})]})]})}function Ke({from:e,to:t,lit:n,accent:r}){let i=(0,Q.useRef)(null);v((e,t)=>{n&&i.current&&(i.current.material.dashOffset-=t*.8)});let a=new l(...P[e]).add(new l(0,-.4,0)),o=new l(...P[t]).add(new l(0,-.4,0)),s=a.clone().lerp(o,.5).add(new l(0,-1.1,0));return(0,$.jsx)(Me,{ref:i,start:a,end:o,mid:s,color:n?r:`#4a4268`,lineWidth:n?2.6:1.4,dashed:n,dashSize:.35,gapSize:.18,transparent:!0,opacity:n?.95:.55,toneMapped:!1})}var qe=new l(-.3,0,-.2);function Je(){let{camera:e,size:t}=O();return(0,Q.useEffect)(()=>{let n=e,r=t.width/Math.max(1,t.height),i=Math.min(52,Math.max(24,21/(.728*r))),a=new l(0,.72,.69).normalize();n.position.copy(qe.clone().addScaledVector(a,i)),n.lookAt(qe),n.updateProjectionMatrix()},[e,t]),null}function Ye({registry:e,states:t}){let r=(0,Q.useMemo)(()=>new l,[]);return v(({camera:i,size:a})=>{n.worlds.forEach((n,o)=>{let s=e.groups.get(n.id),c=e.labels.get(n.id);if(!s||!c)return;s.getWorldPosition(r),r.y+=t[o]===`open`?2.7:2.1,r.project(i);let l=r.z>1,u=(r.x+1)/2*a.width,d=(1-r.y)/2*a.height;c.style.transform=`translate(${u.toFixed(1)}px, ${d.toFixed(1)}px) translate(-50%, -100%)`,c.style.visibility=l?`hidden`:`visible`})}),null}function Xe({onSelect:e,registry:t}){let{progress:r}=i(),o=n.worlds.map(e=>a(e.id,r)),s=new Map(n.worlds.map((e,t)=>[e.id,t]));return(0,$.jsxs)($.Fragment,{children:[(0,$.jsx)(Je,{}),(0,$.jsx)(`color`,{attach:`background`,args:[`#1d1a29`]}),(0,$.jsx)(`fog`,{attach:`fog`,args:[`#1d1a29`,34,75]}),(0,$.jsx)(`hemisphereLight`,{args:[`#ece6ff`,`#2a2340`,.9]}),(0,$.jsx)(`directionalLight`,{position:[9,15,8],intensity:1.9,color:`#fff4e2`}),(0,$.jsx)(`directionalLight`,{position:[-10,6,-8],intensity:.5,color:`#a68cff`}),(0,$.jsx)(Le,{radius:70,depth:30,count:500,factor:3,saturation:0,fade:!0,speed:.4}),(0,$.jsx)(We,{count:28,scale:[34,8,22],position:[0,1,-1],size:2.2,speed:.25,opacity:.5,color:`#b9a6f5`}),n.worlds.map((e,t)=>e.requires.map(r=>{let i=s.get(r);if(i===void 0)return null;let a=o[i]===`cleared`&&(o[t]===`open`||o[t]===`cleared`);return(0,$.jsx)(Ke,{from:i,to:t,lit:a,accent:n.worlds[i].accent},`${r}-${e.id}`)})),n.worlds.map((n,r)=>(0,$.jsx)(Ge,{world:n,index:r,state:o[r],onSelect:e,registry:t},n.id)),(0,$.jsx)(Ye,{registry:t,states:o}),(0,$.jsx)(Pe,{target:qe,enablePan:!1,enableDamping:!0,dampingFactor:.08,minDistance:9,maxDistance:60,minPolarAngle:.45,maxPolarAngle:1.2,rotateSpeed:.5,zoomSpeed:.6})]})}function Ze({onSelect:e}){let{progress:t}=i(),r=(0,Q.useMemo)(()=>({groups:new Map,labels:new Map}),[]),[o,s]=(0,Q.useState)(!1);return(0,$.jsxs)(`div`,{className:`map3d`,"aria-label":`Carte en 3D de l'archipel. La liste des mondes, à côté, donne les mêmes accès au clavier.`,children:[(0,$.jsx)(k,{fps:30,camera:{position:[-.5,19,18],fov:40,near:.5,far:140},children:(0,$.jsxs)(Q.Suspense,{fallback:null,children:[(0,$.jsx)(Xe,{onSelect:e,registry:r}),(0,$.jsx)(Qe,{onReady:()=>s(!0)})]})}),(0,$.jsx)(`div`,{className:`island-labels`,"aria-hidden":`true`,children:n.worlds.map(e=>{let n=a(e.id,t);return(0,$.jsxs)(`div`,{ref:t=>{t?r.labels.set(e.id,t):r.labels.delete(e.id)},className:`island-tag is-${n}`,style:{"--accent":e.accent,visibility:`hidden`},children:[(0,$.jsx)(`span`,{className:`island-tag-num`,children:e.order}),(0,$.jsx)(`span`,{className:`island-tag-name`,children:e.title})]},e.id)})}),!o&&(0,$.jsx)(`div`,{className:`map-loading`,children:`Chargement de l'archipel…`}),(0,$.jsx)(`p`,{className:`map-help`,"aria-hidden":`true`,children:`Fais glisser pour tourner · molette pour zoomer · clique sur une île`})]})}function Qe({onReady:e}){return(0,Q.useEffect)(()=>{e()},[e]),null}export{Ze as default};