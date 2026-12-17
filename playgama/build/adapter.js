/* Heli Missions 3D – Playgama Bridge adapter.
   Startup order: Bridge initialize -> load saves (one storage.get) -> load engine -> load game
   (with setGameLoadingProgress) -> game_ready once the menu is on screen.
   Saves go only through bridge.storage (the game's store is redirected to __pgStore).
   Handles pause / audio state, shows an interstitial between missions and offers an
   opt-in rewarded bonus on the result screen. */
(function(){
'use strict';
var KEYS=['heliEinsatz.profil.v1','heliEinsatz.sterne.v3','heliEinsatz.medaillen.v1','heliEinsatz.rennen.v1','heliEinsatz.dienst.v2','heliEinsatz.tasten.v1','heliEinsatz.grafik.v5','heliEinsatz.gfx','heliEinsatz.hilfe','heliEinsatz.karte','heliEinsatz.menuTod'];
var B=window.bridge,sdk=false,started=false;
window.__PG_NOESC=true;   // Esc is reserved by the browser on Playgama
window.__SNDPACK=true;    // replaced at build time by the list of recorded sounds in sounds/*.mp3
window.__SNDLOOP={};      // replaced at build time by sounds/loops.json (loop points in seconds)
function log(){try{console.log.apply(console,['[heli-pg]'].concat([].slice.call(arguments)))}catch(e){}}
function fmt(n){return '\u20ac'+String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g,',')}
function progress(p){if(!sdk)return;try{B.setGameLoadingProgress(p)}catch(e){}}
function msg(m){if(!sdk)return;try{B.platform.sendMessage(m)}catch(e){log('sendMessage failed',m,e)}}

/* ---------- save data: in-memory store, persisted only through bridge.storage ---------- */
var mem={},pend={},flushTm=null;
function flush(){
 clearTimeout(flushTm);flushTm=null;var ks=Object.keys(pend);if(!ks.length||!sdk)return;
 var vs=ks.map(function(k){return pend[k]});pend={};
 try{var p=B.storage.set(ks,vs);if(p&&p.catch)p.catch(function(e){log('storage.set failed',e)})}catch(e){log('storage.set error',e)}
}
window.__pgStore={
 getItem:function(k){k=String(k);return Object.prototype.hasOwnProperty.call(mem,k)?mem[k]:null},
 setItem:function(k,v){k=String(k);v=String(v);if(mem[k]===v)return;mem[k]=v;pend[k]=v;if(!flushTm)flushTm=setTimeout(flush,2000)},
 removeItem:function(k){k=String(k);if(!(k in mem))return;delete mem[k];if(sdk){try{B.storage.delete([k])}catch(e){}}}
};
function loadSaves(){
 try{
  return Promise.resolve(B.storage.get(KEYS,false)).then(function(vals){
   (vals||[]).forEach(function(v,i){if(v===null||v===undefined||v==='')return;mem[KEYS[i]]=typeof v==='string'?v:JSON.stringify(v)});
  }).catch(function(e){log('storage.get failed',e)});
 }catch(e){log('storage error',e);return Promise.resolve()}
}

/* ---------- start: engine, then game ---------- */
function runScript(id){var g=document.getElementById(id),s=document.createElement('script');s.text=g.textContent;g.parentNode.removeChild(g);document.body.appendChild(s)}
function startGame(){
 if(started)return;started=true;
 var tpl=document.getElementById('pgBody');if(tpl){document.body.insertBefore(tpl.content,tpl);tpl.parentNode.removeChild(tpl)}
 var pre=document.getElementById('pgPre');if(pre)pre.parentNode.removeChild(pre);
 progress(20);
 setTimeout(function(){
  try{runScript('heliThree')}catch(e){log('engine failed',e)}
  progress(50);
  setTimeout(function(){
   try{runScript('heliGame')}catch(e){log('game failed',e)}
   progress(80);
   wire();
  },30);
 },30);
}

/* ---------- pause / mute ---------- */
var adOpen=false,platPaused=false,audioOn=true,hidden=!!document.hidden,G=null;
function held(){return adOpen||platPaused||hidden}
function applyMute(){
 var au=G&&G.AU;if(!au||!au.ctx)return;var c=au.ctx,want=held()||!audioOn;
 try{if(want&&c.state==='running')c.suspend();else if(!want&&c.state==='suspended')c.resume()}catch(e){}
}
function applyHold(){G=window.__G;if(!G)return;if(held()&&G.state==='play')G.setState('paused');applyMute()}
document.addEventListener('visibilitychange',function(){hidden=!!document.hidden;if(hidden)flush();applyHold()});
window.addEventListener('pagehide',flush);

/* ---------- interstitial at the end of a mission (the Bridge decides how often) ---------- */
var pendBtn=null,pendTm=null,passing=false;
function adsI(){try{return !!(sdk&&B.advertisement&&B.advertisement.isInterstitialSupported)}catch(e){return false}}
function adsR(){try{return !!(sdk&&B.advertisement&&B.advertisement.isRewardedSupported)}catch(e){return false}}
function cont(){if(!pendBtn)return;var b=pendBtn;pendBtn=null;clearTimeout(pendTm);passing=true;try{b.click()}finally{passing=false}}
document.addEventListener('click',function(e){
 if(passing)return;var b=e.target&&e.target.closest&&e.target.closest('#rAgain,#rMenu');
 if(!b||pendBtn||!adsI())return;
 e.stopImmediatePropagation();e.preventDefault();pendBtn=b;flush();
 pendTm=setTimeout(cont,8000);
 try{B.advertisement.showInterstitial('mission_end')}catch(err){cont()}
},true);

/* ---------- opt-in rewarded bonus on the result screen ---------- */
var rew=null;
function rewardRow(pay){
 if(!adsR()||pay<=0)return;var card=document.querySelector('#result .card');if(!card)return;
 var bonus=Math.min(pay,5000),row=document.createElement('div');row.className='row';row.id='pgRew';
 var bt=document.createElement('button');bt.className='pri';bt.textContent='Watch an ad: +'+fmt(bonus)+' bonus';
 row.appendChild(bt);var last=card.querySelector('.row');card.insertBefore(row,last);
 bt.addEventListener('click',function(){if(rew)return;rew={b:bt,bonus:bonus,got:false};bt.disabled=true;bt.textContent='Loading ad \u2026';
  try{B.advertisement.showRewarded('mission_bonus')}catch(e){rew=null;bt.textContent='No ad available right now'}});
}
function dropRewardRow(){var r=document.getElementById('pgRew');if(r)r.parentNode.removeChild(r);rew=null}

/* ---------- wiring ---------- */
function wire(){
 if(sdk){
  var P=B.platform,A=B.advertisement;
  try{audioOn=P.isAudioEnabled!==false}catch(e){}
  try{platPaused=!!P.isPaused}catch(e){}
  try{P.on('audio_state_changed',function(on){audioOn=!!on;applyMute()})}catch(e){}
  try{P.on('pause_state_changed',function(p){platPaused=!!p;applyHold()})}catch(e){}
  try{A.on('interstitial_state_changed',function(s){
    if(s==='loading'){clearTimeout(pendTm);pendTm=setTimeout(cont,12000)}
    else if(s==='opened'){adOpen=true;clearTimeout(pendTm);applyHold()}
    else if(s==='closed'||s==='failed'){adOpen=false;applyHold();cont()}
   })}catch(e){}
  try{A.on('rewarded_state_changed',function(s){
    if(s==='opened'){adOpen=true;applyHold()}
    else if(s==='rewarded'){if(rew&&!rew.got&&window.__G){rew.got=true;window.__G.earn(rew.bonus)}}
    else if(s==='closed'||s==='failed'){adOpen=false;applyHold();
     if(rew){var r=rew;r.b.textContent=r.got?'\u2713 +'+fmt(r.bonus)+' added':(s==='failed'?'No ad available right now':'Bonus not collected');if(!r.got)rew=null}}
   })}catch(e){}
 }
 var ready=false,last=null,cashAt=0;
 setInterval(function(){
  G=window.__G;if(!G)return;
  var ld=document.getElementById('loading');
  if(!ready&&G.state==='menu'&&!(ld&&ld.classList.contains('on'))){ready=true;progress(100);setTimeout(function(){msg('game_ready')},50)}
  var s=G.state;
  if(s!==last){
   if(s==='play'&&last!=='paused')cashAt=G.PROF.cash;
   if(s==='play')msg('gameplay_started');else if(last==='play')msg('gameplay_stopped');
   if(s==='end'){var pay=G.PROF.cash-cashAt;flush();setTimeout(function(){if(G.state==='end'&&!document.getElementById('pgRew'))rewardRow(pay)},250)}
   if(last==='end')dropRewardRow();
   last=s;
  }
  if(held()&&s==='play')G.setState('paused');
  applyMute();
 },250);
}

/* ---------- boot ---------- */
if(!(B&&typeof B.initialize==='function')){log('no SDK, starting without it');startGame();return}
var fallback=setTimeout(function(){log('SDK init timeout, starting game');startGame()},15000);
B.initialize().then(function(){sdk=true;progress(5);
  // the control scheme follows device.type (desktop: keyboard and mouse only; mobile and tablet: touch)
  try{window.__PG_DEVICE=String(B.device.type||'')}catch(e){}
  // platform.language, read once: the game ships in English only, which is the default and the fallback
  try{window.__PG_LANG=String(B.platform.language||'en')}catch(e){}
  return loadSaves()})
 .catch(function(e){log('SDK init failed',e)})
 .then(function(){clearTimeout(fallback);startGame()});
})();
