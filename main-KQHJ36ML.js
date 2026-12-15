import{$b as Ve,A as ce,Aa as xe,Ba as Ce,C as w,D as H,Da as Q,Db as Fe,E as R,Ea as $,F as Z,G as s,H as le,Hb as Ne,I as de,Ia as Se,J as me,Ja as X,K as pe,Ka as Y,Lb as je,M as y,N as ue,Ob as Le,P as F,Pa as Ee,Ra as p,Sa as h,Ta as I,Ub as ee,V as he,Vb as Ue,Wb as ze,Xb as te,Y as d,Z as q,_ as fe,a as _,ba as x,ca as G,cc as We,d as P,da as N,e as b,ec as He,fa as be,ga as j,gb as J,h as oe,hb as Me,ic as ne,j as v,ja as _e,ka as K,la as ge,ma as ve,n as g,na as ke,nb as Ae,o as D,ob as De,oc as Ze,pb as Te,q as E,qb as Re,rc as qe,sa as we,sb as Ie,sc as Ge,ta as m,tb as Oe,ua as c,ub as Be,uc as Ke,va as C,vc as Qe,w as T,wc as $e,x as se,xb as Pe,z as k,za as ye,zc as Xe}from"./chunk-5ETN27BM.js";var ae="Service workers are disabled or not supported by this browser",M=class{serviceWorker;worker;registration;events;constructor(i,e){if(this.serviceWorker=i,!i)this.worker=this.events=this.registration=new P(t=>t.error(new k(5601,!1)));else{let t=null,n=new b;this.worker=new P(u=>(t!==null&&u.next(t),n.subscribe(S=>u.next(S))));let r=()=>{let{controller:u}=i;u!==null&&(t=u,n.next(t))};i.addEventListener("controllerchange",r),r(),this.registration=this.worker.pipe(T(()=>i.getRegistration().then(u=>{if(!u)throw new k(5601,!1);return u})));let o=new b;this.events=o.asObservable();let l=u=>{let{data:S}=u;S?.type&&o.next(S)};i.addEventListener("message",l),e?.get(K,null,{optional:!0})?.onDestroy(()=>{i.removeEventListener("controllerchange",r),i.removeEventListener("message",l)})}}postMessage(i,e){return new Promise(t=>{this.worker.pipe(E(1)).subscribe(n=>{n.postMessage(_({action:i},e)),t()})})}postMessageWithOperation(i,e,t){let n=this.waitForOperationCompleted(t),r=this.postMessage(i,e);return Promise.all([r,n]).then(([,o])=>o)}generateNonce(){return Math.round(Math.random()*1e7)}eventsOfType(i){let e;return typeof i=="string"?e=t=>t.type===i:e=t=>i.includes(t.type),this.events.pipe(D(e))}nextEventOfType(i){return this.eventsOfType(i).pipe(E(1))}waitForOperationCompleted(i){return new Promise((e,t)=>{this.eventsOfType("OPERATION_COMPLETED").pipe(D(n=>n.nonce===i),E(1),v(n=>{if(n.result!==void 0)return n.result;throw new Error(n.error)})).subscribe({next:e,error:t})})}get isEnabled(){return!!this.serviceWorker}},Je=(()=>{class a{sw;messages;notificationClicks;notificationCloses;pushSubscriptionChanges;subscription;get isEnabled(){return this.sw.isEnabled}pushManager=null;subscriptionChanges=new b;constructor(e){if(this.sw=e,!e.isEnabled){this.messages=g,this.notificationClicks=g,this.notificationCloses=g,this.pushSubscriptionChanges=g,this.subscription=g;return}this.messages=this.sw.eventsOfType("PUSH").pipe(v(n=>n.data)),this.notificationClicks=this.sw.eventsOfType("NOTIFICATION_CLICK").pipe(v(n=>n.data)),this.notificationCloses=this.sw.eventsOfType("NOTIFICATION_CLOSE").pipe(v(n=>n.data)),this.pushSubscriptionChanges=this.sw.eventsOfType("PUSH_SUBSCRIPTION_CHANGE").pipe(v(n=>n.data)),this.pushManager=this.sw.registration.pipe(v(n=>n.pushManager));let t=this.pushManager.pipe(T(n=>n.getSubscription()));this.subscription=new P(n=>{let r=t.subscribe(n),o=this.subscriptionChanges.subscribe(n);return()=>{r.unsubscribe(),o.unsubscribe()}})}requestSubscription(e){if(!this.sw.isEnabled||this.pushManager===null)return Promise.reject(new Error(ae));let t={userVisibleOnly:!0},n=this.decodeBase64(e.serverPublicKey.replace(/_/g,"/").replace(/-/g,"+")),r=new Uint8Array(new ArrayBuffer(n.length));for(let o=0;o<n.length;o++)r[o]=n.charCodeAt(o);return t.applicationServerKey=r,new Promise((o,l)=>{this.pushManager.pipe(T(f=>f.subscribe(t)),E(1)).subscribe({next:f=>{this.subscriptionChanges.next(f),o(f)},error:l})})}unsubscribe(){if(!this.sw.isEnabled)return Promise.reject(new Error(ae));let e=t=>{if(t===null)throw new k(5602,!1);return t.unsubscribe().then(n=>{if(!n)throw new k(5603,!1);this.subscriptionChanges.next(null)})};return new Promise((t,n)=>{this.subscription.pipe(E(1),T(e)).subscribe({next:t,error:n})})}decodeBase64(e){return atob(e)}static \u0275fac=function(t){return new(t||a)(Z(M))};static \u0275prov=w({token:a,factory:a.\u0275fac})}return a})(),U=(()=>{class a{sw;versionUpdates;unrecoverable;get isEnabled(){return this.sw.isEnabled}ongoingCheckForUpdate=null;constructor(e){if(this.sw=e,!e.isEnabled){this.versionUpdates=g,this.unrecoverable=g;return}this.versionUpdates=this.sw.eventsOfType(["VERSION_DETECTED","VERSION_INSTALLATION_FAILED","VERSION_READY","NO_NEW_VERSION_DETECTED"]),this.unrecoverable=this.sw.eventsOfType("UNRECOVERABLE_STATE")}checkForUpdate(){if(!this.sw.isEnabled)return Promise.reject(new Error(ae));if(this.ongoingCheckForUpdate)return this.ongoingCheckForUpdate;let e=this.sw.generateNonce();return this.ongoingCheckForUpdate=this.sw.postMessageWithOperation("CHECK_FOR_UPDATES",{nonce:e},e).finally(()=>{this.ongoingCheckForUpdate=null}),this.ongoingCheckForUpdate}activateUpdate(){if(!this.sw.isEnabled)return Promise.reject(new k(5601,!1));let e=this.sw.generateNonce();return this.sw.postMessageWithOperation("ACTIVATE_UPDATE",{nonce:e},e)}static \u0275fac=function(t){return new(t||a)(Z(M))};static \u0275prov=w({token:a,factory:a.\u0275fac})}return a})(),et=new R("");function ot(){let a=s(O);if(!("serviceWorker"in navigator&&a.enabled!==!1))return;let i=s(et),e=s(F),t=s(K);e.runOutsideAngular(()=>{let n=navigator.serviceWorker,r=()=>n.controller?.postMessage({action:"INITIALIZE"});n.addEventListener("controllerchange",r),t.onDestroy(()=>{n.removeEventListener("controllerchange",r)})}),e.runOutsideAngular(()=>{let n,{registrationStrategy:r}=a;if(typeof r=="function")n=new Promise(o=>r().subscribe(()=>o()));else{let[o,...l]=(r||"registerWhenStable:30000").split(":");switch(o){case"registerImmediately":n=Promise.resolve();break;case"registerWithDelay":n=Ye(+l[0]||0);break;case"registerWhenStable":n=Promise.race([t.whenStable(),Ye(+l[0])]);break;default:throw new k(5600,!1)}}n.then(()=>{t.destroyed||navigator.serviceWorker.register(i,{scope:a.scope,updateViaCache:a.updateViaCache,type:a.type}).catch(o=>console.error(ce(5604,!1)))})})}function Ye(a){return new Promise(i=>setTimeout(i,a))}function st(){let a=s(O),i=s(y),e=!0;return new M(e&&a.enabled!==!1?navigator.serviceWorker:void 0,i)}var O=class{enabled;updateViaCache;type;scope;registrationStrategy};function ct(a,i={}){return le([Je,U,{provide:et,useValue:a},{provide:O,useValue:i},{provide:M,useFactory:st},_e(ot)])}var tt=(()=>{class a{static register(e,t={}){return{ngModule:a,providers:[ct(e,t)]}}static \u0275fac=function(t){return new(t||a)};static \u0275mod=G({type:a});static \u0275inj=H({providers:[Je,U]})}return a})();function lt(a,i){if(a&1){let e=Ce();m(0,"div",1)(1,"button",2),Q("click",function(){me(e);let n=$();return pe(n.action())}),p(2),c()()}if(a&2){let e=$();d(2),I(" ",e.data.action," ")}}var dt=["label"];function mt(a,i){}var pt=Math.pow(2,31)-1,B=class{_overlayRef;instance;containerInstance;_afterDismissed=new b;_afterOpened=new b;_onAction=new b;_durationTimeoutId;_dismissedByAction=!1;constructor(i,e){this._overlayRef=e,this.containerInstance=i,i._onExit.subscribe(()=>this._finishDismiss())}dismiss(){this._afterDismissed.closed||this.containerInstance.exit(),clearTimeout(this._durationTimeoutId)}dismissWithAction(){this._onAction.closed||(this._dismissedByAction=!0,this._onAction.next(),this._onAction.complete(),this.dismiss()),clearTimeout(this._durationTimeoutId)}closeWithAction(){this.dismissWithAction()}_dismissAfter(i){this._durationTimeoutId=setTimeout(()=>this.dismiss(),Math.min(i,pt))}_open(){this._afterOpened.closed||(this._afterOpened.next(),this._afterOpened.complete())}_finishDismiss(){this._overlayRef.dispose(),this._onAction.closed||this._onAction.complete(),this._afterDismissed.next({dismissedByAction:this._dismissedByAction}),this._afterDismissed.complete(),this._dismissedByAction=!1}afterDismissed(){return this._afterDismissed}afterOpened(){return this.containerInstance._onEnter}onAction(){return this._onAction}},nt=new R("MatSnackBarData"),A=class{politeness="polite";announcementMessage="";viewContainerRef;duration=0;panelClass;direction;data=null;horizontalPosition="center";verticalPosition="bottom"},ut=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275dir=N({type:a,selectors:[["","matSnackBarLabel",""]],hostAttrs:[1,"mat-mdc-snack-bar-label","mdc-snackbar__label"]})}return a})(),ht=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275dir=N({type:a,selectors:[["","matSnackBarActions",""]],hostAttrs:[1,"mat-mdc-snack-bar-actions","mdc-snackbar__actions"]})}return a})(),ft=(()=>{class a{static \u0275fac=function(t){return new(t||a)};static \u0275dir=N({type:a,selectors:[["","matSnackBarAction",""]],hostAttrs:[1,"mat-mdc-snack-bar-action","mdc-snackbar__action"]})}return a})(),bt=(()=>{class a{snackBarRef=s(B);data=s(nt);constructor(){}action(){this.snackBarRef.dismissWithAction()}get hasAction(){return!!this.data.action}static \u0275fac=function(t){return new(t||a)};static \u0275cmp=x({type:a,selectors:[["simple-snack-bar"]],hostAttrs:[1,"mat-mdc-simple-snack-bar"],exportAs:["matSnackBar"],decls:3,vars:2,consts:[["matSnackBarLabel",""],["matSnackBarActions",""],["matButton","","matSnackBarAction","",3,"click"]],template:function(t,n){t&1&&(m(0,"div",0),p(1),c(),ve(2,lt,3,1,"div",1)),t&2&&(d(),I(" ",n.data.message,`
`),d(),ke(n.hasAction?2:-1))},dependencies:[Ze,ut,ht,ft],styles:[`.mat-mdc-simple-snack-bar {
  display: flex;
}
.mat-mdc-simple-snack-bar .mat-mdc-snack-bar-label {
  max-height: 50vh;
  overflow: auto;
}
`],encapsulation:2,changeDetection:0})}return a})(),ie="_mat-snack-bar-enter",re="_mat-snack-bar-exit",_t=(()=>{class a extends ze{_ngZone=s(F);_elementRef=s(he);_changeDetectorRef=s(Me);_platform=s(Pe);_animationsDisabled=ne();snackBarConfig=s(A);_document=s(ue);_trackedModals=new Set;_enterFallback;_exitFallback;_injector=s(y);_announceDelay=150;_announceTimeoutId;_destroyed=!1;_portalOutlet;_onAnnounce=new b;_onExit=new b;_onEnter=new b;_animationState="void";_live;_label;_role;_liveElementId=s(je).getId("mat-snack-bar-container-live-");constructor(){super();let e=this.snackBarConfig;e.politeness==="assertive"&&!e.announcementMessage?this._live="assertive":e.politeness==="off"?this._live="off":this._live="polite",this._platform.FIREFOX&&(this._live==="polite"&&(this._role="status"),this._live==="assertive"&&(this._role="alert"))}attachComponentPortal(e){this._assertNotAttached();let t=this._portalOutlet.attachComponentPortal(e);return this._afterPortalAttached(),t}attachTemplatePortal(e){this._assertNotAttached();let t=this._portalOutlet.attachTemplatePortal(e);return this._afterPortalAttached(),t}attachDomPortal=e=>{this._assertNotAttached();let t=this._portalOutlet.attachDomPortal(e);return this._afterPortalAttached(),t};onAnimationEnd(e){e===re?this._completeExit():e===ie&&(clearTimeout(this._enterFallback),this._ngZone.run(()=>{this._onEnter.next(),this._onEnter.complete()}))}enter(){this._destroyed||(this._animationState="visible",this._changeDetectorRef.markForCheck(),this._changeDetectorRef.detectChanges(),this._screenReaderAnnounce(),this._animationsDisabled?q(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(ie)))},{injector:this._injector}):(clearTimeout(this._enterFallback),this._enterFallback=setTimeout(()=>{this._elementRef.nativeElement.classList.add("mat-snack-bar-fallback-visible"),this.onAnimationEnd(ie)},200)))}exit(){return this._destroyed?oe(void 0):(this._ngZone.run(()=>{this._animationState="hidden",this._changeDetectorRef.markForCheck(),this._elementRef.nativeElement.setAttribute("mat-exit",""),clearTimeout(this._announceTimeoutId),this._animationsDisabled?q(()=>{this._ngZone.run(()=>queueMicrotask(()=>this.onAnimationEnd(re)))},{injector:this._injector}):(clearTimeout(this._exitFallback),this._exitFallback=setTimeout(()=>this.onAnimationEnd(re),200))}),this._onExit)}ngOnDestroy(){this._destroyed=!0,this._clearFromModals(),this._completeExit()}_completeExit(){clearTimeout(this._exitFallback),queueMicrotask(()=>{this._onExit.next(),this._onExit.complete()})}_afterPortalAttached(){let e=this._elementRef.nativeElement,t=this.snackBarConfig.panelClass;t&&(Array.isArray(t)?t.forEach(o=>e.classList.add(o)):e.classList.add(t)),this._exposeToModals();let n=this._label.nativeElement,r="mdc-snackbar__label";n.classList.toggle(r,!n.querySelector(`.${r}`))}_exposeToModals(){let e=this._liveElementId,t=this._document.querySelectorAll('body > .cdk-overlay-container [aria-modal="true"]');for(let n=0;n<t.length;n++){let r=t[n],o=r.getAttribute("aria-owns");this._trackedModals.add(r),o?o.indexOf(e)===-1&&r.setAttribute("aria-owns",o+" "+e):r.setAttribute("aria-owns",e)}}_clearFromModals(){this._trackedModals.forEach(e=>{let t=e.getAttribute("aria-owns");if(t){let n=t.replace(this._liveElementId,"").trim();n.length>0?e.setAttribute("aria-owns",n):e.removeAttribute("aria-owns")}}),this._trackedModals.clear()}_assertNotAttached(){this._portalOutlet.hasAttached()}_screenReaderAnnounce(){this._announceTimeoutId||this._ngZone.runOutsideAngular(()=>{this._announceTimeoutId=setTimeout(()=>{if(this._destroyed)return;let e=this._elementRef.nativeElement,t=e.querySelector("[aria-hidden]"),n=e.querySelector("[aria-live]");if(t&&n){let r=null;this._platform.isBrowser&&document.activeElement instanceof HTMLElement&&t.contains(document.activeElement)&&(r=document.activeElement),t.removeAttribute("aria-hidden"),n.appendChild(t),r?.focus(),this._onAnnounce.next(),this._onAnnounce.complete()}},this._announceDelay)})}static \u0275fac=function(t){return new(t||a)};static \u0275cmp=x({type:a,selectors:[["mat-snack-bar-container"]],viewQuery:function(t,n){if(t&1&&Se(te,7)(dt,7),t&2){let r;X(r=Y())&&(n._portalOutlet=r.first),X(r=Y())&&(n._label=r.first)}},hostAttrs:[1,"mdc-snackbar","mat-mdc-snack-bar-container"],hostVars:6,hostBindings:function(t,n){t&1&&Q("animationend",function(o){return n.onAnimationEnd(o.animationName)})("animationcancel",function(o){return n.onAnimationEnd(o.animationName)}),t&2&&Ee("mat-snack-bar-container-enter",n._animationState==="visible")("mat-snack-bar-container-exit",n._animationState==="hidden")("mat-snack-bar-container-animations-enabled",!n._animationsDisabled)},features:[be],decls:6,vars:3,consts:[["label",""],[1,"mdc-snackbar__surface","mat-mdc-snackbar-surface"],[1,"mat-mdc-snack-bar-label"],["aria-hidden","true"],["cdkPortalOutlet",""]],template:function(t,n){t&1&&(m(0,"div",1)(1,"div",2,0)(3,"div",3),j(4,mt,0,0,"ng-template",4),c(),C(5,"div"),c()()),t&2&&(d(5),ge("aria-live",n._live)("role",n._role)("id",n._liveElementId))},dependencies:[te],styles:[`@keyframes _mat-snack-bar-enter {
  from {
    transform: scale(0.8);
    opacity: 0;
  }
  to {
    transform: scale(1);
    opacity: 1;
  }
}
@keyframes _mat-snack-bar-exit {
  from {
    opacity: 1;
  }
  to {
    opacity: 0;
  }
}
.mat-mdc-snack-bar-container {
  display: flex;
  align-items: center;
  justify-content: center;
  box-sizing: border-box;
  -webkit-tap-highlight-color: rgba(0, 0, 0, 0);
  margin: 8px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snack-bar-container {
  width: 100vw;
}

.mat-snack-bar-container-animations-enabled {
  opacity: 0;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-fallback-visible {
  opacity: 1;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-enter {
  animation: _mat-snack-bar-enter 150ms cubic-bezier(0, 0, 0.2, 1) forwards;
}
.mat-snack-bar-container-animations-enabled.mat-snack-bar-container-exit {
  animation: _mat-snack-bar-exit 75ms cubic-bezier(0.4, 0, 1, 1) forwards;
}

.mat-mdc-snackbar-surface {
  box-shadow: 0px 3px 5px -1px rgba(0, 0, 0, 0.2), 0px 6px 10px 0px rgba(0, 0, 0, 0.14), 0px 1px 18px 0px rgba(0, 0, 0, 0.12);
  display: flex;
  align-items: center;
  justify-content: flex-start;
  box-sizing: border-box;
  padding-left: 0;
  padding-right: 8px;
}
[dir=rtl] .mat-mdc-snackbar-surface {
  padding-right: 0;
  padding-left: 8px;
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  min-width: 344px;
  max-width: 672px;
}
.mat-mdc-snack-bar-handset .mat-mdc-snackbar-surface {
  width: 100%;
  min-width: 0;
}
@media (forced-colors: active) {
  .mat-mdc-snackbar-surface {
    outline: solid 1px;
  }
}
.mat-mdc-snack-bar-container .mat-mdc-snackbar-surface {
  color: var(--mat-snack-bar-supporting-text-color, var(--mat-sys-inverse-on-surface));
  border-radius: var(--mat-snack-bar-container-shape, var(--mat-sys-corner-extra-small));
  background-color: var(--mat-snack-bar-container-color, var(--mat-sys-inverse-surface));
}

.mdc-snackbar__label {
  width: 100%;
  flex-grow: 1;
  box-sizing: border-box;
  margin: 0;
  padding: 14px 8px 14px 16px;
}
[dir=rtl] .mdc-snackbar__label {
  padding-left: 8px;
  padding-right: 16px;
}
.mat-mdc-snack-bar-container .mdc-snackbar__label {
  font-family: var(--mat-snack-bar-supporting-text-font, var(--mat-sys-body-medium-font));
  font-size: var(--mat-snack-bar-supporting-text-size, var(--mat-sys-body-medium-size));
  font-weight: var(--mat-snack-bar-supporting-text-weight, var(--mat-sys-body-medium-weight));
  line-height: var(--mat-snack-bar-supporting-text-line-height, var(--mat-sys-body-medium-line-height));
}

.mat-mdc-snack-bar-actions {
  display: flex;
  flex-shrink: 0;
  align-items: center;
  box-sizing: border-box;
}

.mat-mdc-snack-bar-handset,
.mat-mdc-snack-bar-container,
.mat-mdc-snack-bar-label {
  flex: 1 1 auto;
}

.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled).mat-unthemed {
  color: var(--mat-snack-bar-button-color, var(--mat-sys-inverse-primary));
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) {
  --mat-button-text-state-layer-color: currentColor;
  --mat-button-text-ripple-color: currentColor;
}
.mat-mdc-snack-bar-container .mat-mdc-button.mat-mdc-snack-bar-action:not(:disabled) .mat-ripple-element {
  opacity: 0.1;
}
`],encapsulation:2})}return a})(),gt=new R("mat-snack-bar-default-options",{providedIn:"root",factory:()=>new A}),at=(()=>{class a{_live=s(Ne);_injector=s(y);_breakpointObserver=s(Fe);_parentSnackBar=s(a,{optional:!0,skipSelf:!0});_defaultConfig=s(gt);_animationsDisabled=ne();_snackBarRefAtThisLevel=null;simpleSnackBarComponent=bt;snackBarContainerComponent=_t;handsetCssClass="mat-mdc-snack-bar-handset";get _openedSnackBarRef(){let e=this._parentSnackBar;return e?e._openedSnackBarRef:this._snackBarRefAtThisLevel}set _openedSnackBarRef(e){this._parentSnackBar?this._parentSnackBar._openedSnackBarRef=e:this._snackBarRefAtThisLevel=e}constructor(){}openFromComponent(e,t){return this._attach(e,t)}openFromTemplate(e,t){return this._attach(e,t)}open(e,t="",n){let r=_(_({},this._defaultConfig),n);return r.data={message:e,action:t},r.announcementMessage===e&&(r.announcementMessage=void 0),this.openFromComponent(this.simpleSnackBarComponent,r)}dismiss(){this._openedSnackBarRef&&this._openedSnackBarRef.dismiss()}ngOnDestroy(){this._snackBarRefAtThisLevel&&this._snackBarRefAtThisLevel.dismiss()}_attachSnackBarContainer(e,t){let n=t&&t.viewContainerRef&&t.viewContainerRef.injector,r=y.create({parent:n||this._injector,providers:[{provide:A,useValue:t}]}),o=new ee(this.snackBarContainerComponent,t.viewContainerRef,r),l=e.attach(o);return l.instance.snackBarConfig=t,l.instance}_attach(e,t){let n=_(_(_({},new A),this._defaultConfig),t),r=this._createOverlay(n),o=this._attachSnackBarContainer(r,n),l=new B(o,r);if(e instanceof fe){let f=new Ue(e,null,{$implicit:n.data,snackBarRef:l});l.instance=o.attachTemplatePortal(f)}else{let f=this._createInjector(n,l),u=new ee(e,void 0,f),S=o.attachComponentPortal(u);l.instance=S.instance}return this._breakpointObserver.observe(Le.HandsetPortrait).pipe(se(r.detachments())).subscribe(f=>{r.overlayElement.classList.toggle(this.handsetCssClass,f.matches)}),n.announcementMessage&&o._onAnnounce.subscribe(()=>{this._live.announce(n.announcementMessage,n.politeness)}),this._animateSnackBar(l,n),this._openedSnackBarRef=l,this._openedSnackBarRef}_animateSnackBar(e,t){e.afterDismissed().subscribe(()=>{this._openedSnackBarRef==e&&(this._openedSnackBarRef=null),t.announcementMessage&&this._live.clear()}),t.duration&&t.duration>0&&e.afterOpened().subscribe(()=>e._dismissAfter(t.duration)),this._openedSnackBarRef?(this._openedSnackBarRef.afterDismissed().subscribe(()=>{e.containerInstance.enter()}),this._openedSnackBarRef.dismiss()):e.containerInstance.enter()}_createOverlay(e){let t=new Ve;t.direction=e.direction;let n=We(this._injector),r=e.direction==="rtl",o=e.horizontalPosition==="left"||e.horizontalPosition==="start"&&!r||e.horizontalPosition==="end"&&r,l=!o&&e.horizontalPosition!=="center";return o?n.left("0"):l?n.right("0"):n.centerHorizontally(),e.verticalPosition==="top"?n.top("0"):n.bottom("0"),t.positionStrategy=n,t.disableAnimations=this._animationsDisabled,He(this._injector,t)}_createInjector(e,t){let n=e&&e.viewContainerRef&&e.viewContainerRef.injector;return y.create({parent:n||this._injector,providers:[{provide:B,useValue:t},{provide:nt,useValue:e.data}]})}static \u0275fac=function(t){return new(t||a)};static \u0275prov=w({token:a,factory:a.\u0275fac,providedIn:"root"})}return a})();var z=class a{title="gwt-randomizers";swUpdate=s(U);snackbar=s(at);translocoService=s(qe);ngOnInit(){this.swUpdate.unrecoverable.subscribe(i=>{this.snackbar.open(`An error occurred that we cannot recover from:
`+i.reason+`

Please reload the page.`,"Reload").onAction().subscribe(()=>{window.location.reload()}),console.debug(`An error occurred that we cannot recover from:
`+i.reason+`

Please reload the page.`)}),this.swUpdate.versionUpdates.pipe(D(i=>i.type==="VERSION_DETECTED")).subscribe(()=>{this.snackbar.open(this.translocoService.translate("messages.update-available"),"Reload").onAction().subscribe(()=>{window.location.reload()})})}static \u0275fac=function(e){return new(e||a)};static \u0275cmp=x({type:a,selectors:[["app-root"]],decls:1,vars:0,template:function(e,t){e&1&&C(0,"router-outlet")},dependencies:[Ie,Ke],encapsulation:2})};var V=class a{http=s(De);getTranslation(i){return this.http.get(`i18n/${i}.json`)}static \u0275fac=function(e){return new(e||a)};static \u0275prov=w({token:a,factory:a.\u0275fac,providedIn:"root"})};function kt(a,i){if(a&1&&(ye(0),m(1,"div",1)(2,"header",2)(3,"div",3)(4,"div")(5,"h1",4),p(6),c(),m(7,"p",5),p(8),c()(),C(9,"app-language-selector"),c()(),m(10,"main",6)(11,"div",7)(12,"a",8)(13,"h2",9),p(14),c(),m(15,"p",10),p(16),c()(),m(17,"a",11)(18,"h2",9),p(19),c(),m(20,"p",10),p(21),c()(),m(22,"a",12)(23,"h2",9),p(24),c(),m(25,"p",10),p(26),c()(),m(27,"a",13)(28,"h2",9),p(29),c(),m(30,"p",10),p(31),c()(),m(32,"a",14)(33,"h2",9),p(34),c(),m(35,"p",10),p(36),c()()()(),C(37,"app-page-footer"),c(),xe()),a&2){let e=i.$implicit;d(6),h(e("title")),d(2),I(" ",e("subtitle")," "),d(6),h(e("second-edition.title")),d(2),h(e("second-edition.description")),d(3),h(e("argentina.title")),d(2),h(e("argentina.description")),d(3),h(e("new-zealand.title")),d(2),h(e("new-zealand.description")),d(3),h(e("riffwelten.title")),d(2),h(e("riffwelten.description")),d(3),h(e("res-arcana.title")),d(2),h(e("res-arcana.description"))}}var W=class a{static \u0275fac=function(e){return new(e||a)};static \u0275cmp=x({type:a,selectors:[["app-randomizers-dashboard"]],decls:1,vars:1,consts:[[4,"transloco","translocoRead"],[1,"dashboard","flex","min-h-screen","flex-col"],[1,"dashboard__hero","px-4","py-6","xSmall:px-8","xSmall:py-8"],[1,"dashboard__topbar","mb-8","flex","items-start","justify-between","gap-4"],[1,"dashboard__title","text-4xl","xSmall:text-5xl"],[1,"dashboard__subtitle","mt-3","max-w-3xl","text-base","xSmall:text-lg"],[1,"flex-1","px-4","pb-8","xSmall:px-8"],[1,"mx-auto","grid","max-w-7xl","gap-x-2","gap-y-4","lg:grid-cols-3"],["routerLink","/gwt-2nd-edition",1,"dashboard-card","w-full"],[1,"dashboard-card__title"],[1,"mt-4"],["routerLink","/gwt-argentina",1,"dashboard-card","w-full"],["routerLink","/gwt-new-zealand",1,"dashboard-card","w-full"],["routerLink","/shallow-sea",1,"dashboard-card","w-full"],["routerLink","/res-arcana",1,"dashboard-card","w-full"]],template:function(e,t){e&1&&j(0,kt,38,12,"ng-container",0),e&2&&we("translocoRead","dashboard")},dependencies:[Ge,Oe,$e,Xe],styles:[".dashboard__eyebrow[_ngcontent-%COMP%]{color:#8d6e63;font-size:.85rem;font-weight:700;letter-spacing:.16em;text-transform:uppercase}.dashboard__title[_ngcontent-%COMP%]{color:#fff;font-weight:700;line-height:1}.dashboard__subtitle[_ngcontent-%COMP%]{color:#fff}.dashboard-card[_ngcontent-%COMP%]{display:block;width:100%;background:#fffcf7e0;border-radius:.75rem;box-shadow:0 18px 40px #3e27231a;color:#3e2723;cursor:pointer;padding:1rem;text-decoration:none;transition:box-shadow .2s ease,transform .2s ease}.dashboard-card__title[_ngcontent-%COMP%]{color:#3e2723;font-size:1.25rem;font-weight:600}.dashboard-card[_ngcontent-%COMP%]   p[_ngcontent-%COMP%]{color:#5d4037}.dashboard-card[_ngcontent-%COMP%]:hover{box-shadow:0 24px 48px #3e27232e;transform:translateY(-2px)}.dashboard-card[_ngcontent-%COMP%]:focus-visible{outline:3px solid #fff;outline-offset:3px}"]})};var it=[{path:"",component:W},{path:"gwt-argentina",loadComponent:()=>import("./chunk-RXZU6GQ7.js").then(a=>a.GwtArgentinaComponent)},{path:"gwt-2nd-edition",loadComponent:()=>import("./chunk-B4TPJKJZ.js").then(a=>a.GwtSecondEditionComponent)},{path:"gwt-new-zealand",loadComponent:()=>import("./chunk-USQR3IP2.js").then(a=>a.GwtNewZealandComponent)},{path:"shallow-sea",loadComponent:()=>import("./chunk-7A25N5R2.js").then(a=>a.RiffweltenComponent)},{path:"res-arcana",loadComponent:()=>import("./chunk-RX7BLJDE.js").then(a=>a.ResArcanaComponent)},{path:"**",redirectTo:"",pathMatch:"full"}];var rt={providers:[Be(it),Te(Re()),Qe({config:{availableLangs:["de","en","pl"],defaultLang:"en",fallbackLang:"en",missingHandler:{useFallbackTranslation:!0},reRenderOnLangChange:!0,prodMode:!J()},loader:V}),de(tt.register("ngsw-worker.js",{enabled:!J(),registrationStrategy:"registerWhenStable:30000"}))]};Ae(z,rt).catch(a=>console.error(a));
