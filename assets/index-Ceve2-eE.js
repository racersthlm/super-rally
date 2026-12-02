var Nd=Object.defineProperty;var Ud=(n,e,t)=>e in n?Nd(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var I=(n,e,t)=>Ud(n,typeof e!="symbol"?e+"":e,t);(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))i(s);new MutationObserver(s=>{for(const r of s)if(r.type==="childList")for(const a of r.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(s){const r={};return s.integrity&&(r.integrity=s.integrity),s.referrerPolicy&&(r.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?r.credentials="include":s.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function i(s){if(s.ep)return;s.ep=!0;const r=t(s);fetch(s.href,r)}})();const vn=[{name:"RED",body:[228,46,40],shade:[152,24,24],highlight:[255,118,98],stripe:[246,248,252],wing:[246,248,252],hex:"#e63229",accentHex:"#ffffff"},{name:"BLUE",body:[34,108,232],shade:[20,62,156],highlight:[96,168,255],stripe:[252,212,58],wing:[252,212,58],hex:"#226ce8",accentHex:"#fcd43a"},{name:"YEL",body:[244,186,30],shade:[176,118,16],highlight:[255,234,118],stripe:[30,36,48],wing:[26,30,42],hex:"#f4ba1e",accentHex:"#1e2430"},{name:"GRN",body:[38,178,86],shade:[20,114,54],highlight:[112,236,146],stripe:[244,248,252],wing:[244,248,252],hex:"#26b256",accentHex:"#f4f8fc"}],Qs=64,sn=20;function Fd(n,e,t){const i=Math.abs(n),s=Math.abs(e),r=n>=2.1&&n<=4.7&&s>=3.4&&s<=4.6,a=n>=-4.7&&n<=-2.1&&s>=3.4&&s<=4.6;if(r||a)return[24,26,32,255];const o=n>4.6?3.2:n<-5.2?3.5:3.9;return i>6.4||s>o?null:n>5.2&&s>1.2&&s<2.8?[255,248,176,255]:n<-4.9&&s<3.6?[t.wing[0],t.wing[1],t.wing[2],255]:n<-5.8&&s>1.3&&s<2.9?[255,64,54,255]:n>=.9&&n<=2.9&&s<=2.75?e<-.6&&n>1.6?[142,206,242,255]:[26,46,74,255]:n>=-3.8&&n<=-2.5&&s<=2.4?[28,42,66,255]:n>=-2.5&&n<=.9&&s<=2.55?n>=-.8&&n<=.4&&s<=.85?[t.stripe[0],t.stripe[1],t.stripe[2],255]:[t.highlight[0],t.highlight[1],t.highlight[2],255]:s<=1.05&&n>=-4.8&&n<=5.4?[t.stripe[0],t.stripe[1],t.stripe[2],255]:e>2.3||n<-4.2?[t.shade[0],t.shade[1],t.shade[2],255]:e<-2.3&&n>-2?[t.highlight[0],t.highlight[1],t.highlight[2],255]:[t.body[0],t.body[1],t.body[2],255]}function Bd(n,e){const t=document.createElement("canvas");t.width=sn,t.height=sn;const i=t.getContext("2d"),s=i.createImageData(sn,sn),r=s.data,a=Math.cos(e),o=Math.sin(e),c=sn*.5,l=new Uint8Array(sn*sn);for(let h=0;h<sn;h++)for(let d=0;d<sn;d++){const u=d+.5-c,f=h+.5-c,p=u*a+f*o,v=-u*o+f*a,m=Fd(p,v,n);if(m){const g=h*sn+d;l[g]=1;const M=g*4;r[M]=m[0],r[M+1]=m[1],r[M+2]=m[2],r[M+3]=m[3]}}for(let h=1;h<sn-1;h++)for(let d=1;d<sn-1;d++){const u=h*sn+d;if(!l[u]&&(l[u-1]||l[u+1]||l[u-sn]||l[u+sn])){const f=u*4;r[f]=14,r[f+1]=16,r[f+2]=22,r[f+3]=255}}return i.putImageData(s,0,0),t}class Od{constructor(){I(this,"carFrames",[]);for(let e=0;e<vn.length;e++){const t=[];for(let i=0;i<Qs;i++){const s=i/Qs*Math.PI*2;t.push(Bd(vn[e],s))}this.carFrames.push(t)}}getCarFrame(e,t){const i=(t%(Math.PI*2)+Math.PI*2)%(Math.PI*2),s=Math.round(i/(Math.PI*2)*Qs)%Qs;return this.carFrames[e%this.carFrames.length][s]}}function Ll(n,e,t,i){const s=Math.round(e),r=Math.round(t),a=Math.round(Math.sin(i)*1.5),o=Math.max(.35,Math.abs(Math.cos(i*.7)));n.save(),n.translate(s,r+a),n.fillStyle="rgba(0,0,0,0.4)",n.fillRect(-4,4-a,8,2),n.scale(o,1),n.fillStyle="#241808",n.fillRect(-5,-4,10,8),n.fillStyle="#f5a623",n.fillRect(-4,-3,3,6),n.fillRect(1,-3,3,6),n.fillRect(-2,-1,4,2),n.fillStyle="#241808",n.fillRect(-4,-1,1,2),n.fillRect(3,-1,1,2),n.fillStyle="#fff394",n.fillRect(-3,-3,2,1),n.fillRect(-1,-1,2,1),n.fillRect(1,-3,2,1),n.restore()}function Hd(n,e,t,i){const s=Math.round(e),r=Math.round(t);n.save(),n.translate(s,r),n.fillStyle="rgba(0,0,0,0.32)",n.fillRect(-8,16,16,7),n.fillStyle="#d93829",n.fillRect(-14,-2,8,4),n.fillStyle="#ffd54f",n.fillRect(-15,-4,3,7),n.fillStyle="#141822",n.fillRect(-7,-6,15,12),n.fillStyle="#f2c94c",n.fillRect(-6,-5,13,10),n.fillStyle="#d93829",n.fillRect(-6,-2,13,4),n.fillStyle="#7cd4ff",n.fillRect(3,-4,4,8);const a=i*26;n.strokeStyle="rgba(240, 248, 255, 0.85)",n.lineWidth=2,n.beginPath(),n.moveTo(Math.cos(a)*-15,Math.sin(a)*-15),n.lineTo(Math.cos(a)*15,Math.sin(a)*15),n.moveTo(Math.cos(a+Math.PI*.5)*-15,Math.sin(a+Math.PI*.5)*-15),n.lineTo(Math.cos(a+Math.PI*.5)*15,Math.sin(a+Math.PI*.5)*15),n.stroke(),n.fillStyle="#202634",n.fillRect(-2,-2,4,4),n.restore()}function zd(n,e,t,i){const s=Math.round(e),r=Math.round(t);n.save(),n.translate(s,r),n.fillStyle="rgba(0,0,0,0.28)",n.fillRect(-7,4,14,4);const a=[{y:3,r:4,col:"#9e6b43"},{y:0,r:6,col:"#c48d5e"},{y:-3,r:8,col:"#dfb285"},{y:-6,r:10,col:"#f2d3af"}];for(let o=0;o<a.length;o++){const c=a[o],l=Math.round(Math.sin(i+o*1.5)*2.5);n.fillStyle=c.col,n.fillRect(l-c.r,c.y-1,c.r*2,3)}n.restore()}const Pt=544,wn=360,Xt=28,ze=1280,Ye=800,Gn=1/60,on=4;var S=(n=>(n[n.Wall=0]="Wall",n[n.OffTrack=1]="OffTrack",n[n.Tarmac=2]="Tarmac",n[n.WetTarmac=3]="WetTarmac",n[n.Gravel=4]="Gravel",n[n.Mud=5]="Mud",n[n.Water=6]="Water",n[n.Snow=7]="Snow",n[n.Ramp=8]="Ramp",n[n.Oil=9]="Oil",n))(S||{});function qa(){return{health:100,front:0,rear:0,left:0,right:0,roof:0,frontBumper:"intact",hood:"intact",rearBumper:"intact",spoiler:"intact",leftDoor:"intact",rightDoor:"intact",leftHeadlightBroken:!1,rightHeadlightBroken:!1,fireTimer:0,repairFlashTimer:0}}function Ka(){return{heave:0,heaveVel:0,pitch:0,pitchVel:0,roll:0,rollVel:0,wheelTravel:[0,0,0,0],hoodAngle:0,hoodVel:0,leftDoorAngle:0,leftDoorVel:0,rightDoorAngle:0,rightDoorVel:0,frontBumperSag:0,rearBumperSag:0,spoilerTilt:0,prevForwardVel:0,noseStandAngle:0,noseStandVel:0,rearGrounded:!0,throttleActive:!1}}function ca(){return{held:null,antigravTimer:0,starTimer:0,shieldTimer:0,megaBoostTimer:0,empSlowTimer:0,frozenTimer:0,magnetTimer:0,magnetTargetId:-1,aiUseDelay:0,statusBadge:"",statusColor:"#ffffff",statusTimer:0}}const Pn={[S.Wall]:{id:S.Wall,name:"Barrier",pillClass:"pill-tarmac",lateralRetention:.7,linearDrag:.9,accelMult:.3,maxSpeedMult:.3,steerMult:.5,particleColor:"#ffd27d",particleAltColor:"#ff7a3d",skidColor:"#1a1a1a",skidAlpha:0,audioKind:"none"},[S.OffTrack]:{id:S.OffTrack,name:"Verge",pillClass:"pill-gravel",lateralRetention:.88,linearDrag:.945,accelMult:.65,maxSpeedMult:.62,steerMult:.85,particleColor:"#6d8a3a",particleAltColor:"#8d6e46",skidColor:"#3f5220",skidAlpha:.28,audioKind:"gravel"},[S.Tarmac]:{id:S.Tarmac,name:"Tarmac",pillClass:"pill-tarmac",lateralRetention:.905,linearDrag:.986,accelMult:1,maxSpeedMult:1,steerMult:1,particleColor:"#d9dee8",particleAltColor:"#9aa4b8",skidColor:"#11141c",skidAlpha:.4,audioKind:"tarmac"},[S.WetTarmac]:{id:S.WetTarmac,name:"Wet",pillClass:"pill-wet",lateralRetention:.946,linearDrag:.984,accelMult:.94,maxSpeedMult:.95,steerMult:.92,particleColor:"#cfe9ff",particleAltColor:"#8ec4f0",skidColor:"#0e1926",skidAlpha:.28,audioKind:"wet"},[S.Gravel]:{id:S.Gravel,name:"Gravel",pillClass:"pill-gravel",lateralRetention:.956,linearDrag:.98,accelMult:.92,maxSpeedMult:.93,steerMult:.98,particleColor:"#e0bd8b",particleAltColor:"#b58852",skidColor:"#7a5832",skidAlpha:.38,audioKind:"gravel"},[S.Mud]:{id:S.Mud,name:"Mud",pillClass:"pill-mud",lateralRetention:.962,linearDrag:.978,accelMult:.85,maxSpeedMult:.85,steerMult:.88,particleColor:"#694326",particleAltColor:"#452814",skidColor:"#2e1a0c",skidAlpha:.48,audioKind:"mud"},[S.Water]:{id:S.Water,name:"Water",pillClass:"pill-water",lateralRetention:.956,linearDrag:.978,accelMult:.84,maxSpeedMult:.84,steerMult:.86,particleColor:"#e8fbff",particleAltColor:"#6ad1ff",skidColor:"#a6e9ff",skidAlpha:.22,audioKind:"water"},[S.Snow]:{id:S.Snow,name:"Snow/Ice",pillClass:"pill-snow",lateralRetention:.978,linearDrag:.991,accelMult:.82,maxSpeedMult:.88,steerMult:.88,particleColor:"#ffffff",particleAltColor:"#b8dcff",skidColor:"#8db2d6",skidAlpha:.34,audioKind:"snow"},[S.Ramp]:{id:S.Ramp,name:"Ramp",pillClass:"pill-gravel",lateralRetention:.84,linearDrag:.99,accelMult:1.08,maxSpeedMult:1.05,steerMult:.7,particleColor:"#ffe082",particleAltColor:"#ffab40",skidColor:"#241d15",skidAlpha:.25,audioKind:"gravel"},[S.Oil]:{id:S.Oil,name:"Oil",pillClass:"pill-tarmac",lateralRetention:.99,linearDrag:.995,accelMult:.4,maxSpeedMult:.95,steerMult:.3,particleColor:"#3a324d",particleAltColor:"#1b1724",skidColor:"#120e1c",skidAlpha:.4,audioKind:"wet"}},Gd=""+new URL("Intro-BY5ORIPA.mp3",import.meta.url).href,Vd=""+new URL("vo_powerup-BOULyhn6.wav",import.meta.url).href,Wd=""+new URL("vo_mystery_box-Dhv9YUnF.wav",import.meta.url).href,Xd=""+new URL("vo_oil_drop-BcJ-HOsH.wav",import.meta.url).href,$d=""+new URL("vo_antigrav-Ulx_d_2h.wav",import.meta.url).href,Yd=""+new URL("vo_rocket-CUiRzydw.wav",import.meta.url).href,qd=""+new URL("vo_nitro_star-GpKYZrT0.wav",import.meta.url).href,Kd=""+new URL("vo_mine-B7_kMh9V.wav",import.meta.url).href,Zd=""+new URL("vo_emp_shock-DP1Kim8K.wav",import.meta.url).href,Jd=""+new URL("vo_shockwave-NiPco6zN.wav",import.meta.url).href,Qd=""+new URL("vo_mega_boost-BRSY3taM.wav",import.meta.url).href,jd=""+new URL("vo_spring_jump-C9g5OyY3.wav",import.meta.url).href,eu=""+new URL("vo_shield-B6u_mqBS.wav",import.meta.url).href,tu=""+new URL("vo_ice_freeze-D3yDQzZp.wav",import.meta.url).href,nu=""+new URL("vo_swap_warp-cRySheBE.wav",import.meta.url).href,iu=""+new URL("vo_direct_hit-CQt_auPH.wav",import.meta.url).href,su=""+new URL("vo_oil_hit-DrKHCdxz.wav",import.meta.url).href,ru=""+new URL("vo_rocket_hit-U7fxoASo.wav",import.meta.url).href,au=""+new URL("vo_mine_hit-BXKYyP22.wav",import.meta.url).href,ou=""+new URL("vo_freeze_hit-CaxWO-6m.wav",import.meta.url).href,lu=""+new URL("vo_multi_hit-Bvj1zsjU.wav",import.meta.url).href,cu=""+new URL("vo_wipeout-BVFTeQJf.wav",import.meta.url).href,hu=""+new URL("vo_shield_blocked-fZxn8giE.wav",import.meta.url).href,du=""+new URL("vo_antigrav_lost-B1fKRTBF.wav",import.meta.url).href,uu=""+new URL("vo_final_lap-nQWbsXcK.wav",import.meta.url).href,fu=""+new URL("vo_new_leader-bAr0TNIz.wav",import.meta.url).href,pu=""+new URL("vo_lead_red-SLm8vzj0.wav",import.meta.url).href,mu=""+new URL("vo_lead_blue-CHykvwRK.wav",import.meta.url).href,gu=""+new URL("vo_lead_yellow-G8eKh3pV.wav",import.meta.url).href,vu=""+new URL("vo_lead_green-BxbQ373e.wav",import.meta.url).href,xu=""+new URL("vo_laprec_red-C2y8eFha.wav",import.meta.url).href,yu=""+new URL("vo_laprec_blue-DjViALMP.wav",import.meta.url).href,Mu=""+new URL("vo_laprec_yellow-UEVtjG-6.wav",import.meta.url).href,Su=""+new URL("vo_laprec_green-wFpgZP8c.wav",import.meta.url).href,js=["red","blue","yellow","green"],_u={red:"Red",blue:"Blue",yellow:"Yellow",green:"Green"},ha={powerup:Vd,mystery_box:Wd,oil_drop:Xd,antigrav:$d,rocket:Yd,nitro_star:qd,mine:Kd,emp_shock:Zd,shockwave:Jd,mega_boost:Qd,spring_jump:jd,shield:eu,ice_freeze:tu,swap_warp:nu,direct_hit:iu,oil_hit:su,rocket_hit:ru,mine_hit:au,freeze_hit:ou,multi_hit:lu,wipeout:cu,shield_blocked:hu,antigrav_lost:du,final_lap:uu,new_leader:fu,lead_red:pu,lead_blue:mu,lead_yellow:gu,lead_green:vu,laprec_red:xu,laprec_blue:yu,laprec_yellow:Mu,laprec_green:Su},bu={powerup:"POWER UP!",mystery_box:"MYSTERY BOX!",oil_drop:"OIL DEPLOYED!",antigrav:"ANTI-GRAVITY!",rocket:"HOMING ROCKET AWAY!",nitro_star:"SUPER STAR! UNSTOPPABLE!",mine:"BLAST MINE ARMED!",emp_shock:"EMP LIGHTNING!",shockwave:"SONIC PULSE!",mega_boost:"HYPER JET ENGAGED!",spring_jump:"MEGA JUMP!",shield:"PLASMA SHIELD UP!",ice_freeze:"CRYO WAVE!",swap_warp:"MAGNET SLINGSHOT!",direct_hit:"DIRECT HIT!",oil_hit:"OIL TRAP SPRUNG! WHAT A SPIN!",rocket_hit:"BULLSEYE! ROCKET IMPACT!",mine_hit:"BOOM! MINE DETONATED!",freeze_hit:"FROZEN SOLID!",multi_hit:"MULTI-HIT! INCREDIBLE!",wipeout:"WHAT A WIPEOUT!",shield_blocked:"SHIELD BLOCKED!",antigrav_lost:"OFF TRACK! ANTI-GRAVITY LOST!",final_lap:"FINAL LAP!",new_leader:"NEW LEADER!",lead_red:"RED CAR TAKES THE LEAD!",lead_blue:"BLUE CAR TAKES THE LEAD!",lead_yellow:"YELLOW CAR TAKES THE LEAD!",lead_green:"GREEN CAR TAKES THE LEAD!",laprec_red:"NEW LAP RECORD BY THE RED CAR!",laprec_blue:"NEW LAP RECORD BY THE BLUE CAR!",laprec_yellow:"NEW LAP RECORD BY THE YELLOW CAR!",laprec_green:"NEW LAP RECORD BY THE GREEN CAR!"},wu={powerup:1,mystery_box:1,oil_drop:2,antigrav:2,rocket:2,nitro_star:2,mine:2,emp_shock:2,shockwave:2,mega_boost:2,spring_jump:2,shield:2,ice_freeze:2,swap_warp:2,shield_blocked:2,freeze_hit:3,direct_hit:3,oil_hit:3,rocket_hit:3,mine_hit:3,multi_hit:4,wipeout:3,antigrav_lost:3,new_leader:3,lead_red:3,lead_blue:3,lead_yellow:3,lead_green:3,laprec_red:3,laprec_blue:3,laprec_yellow:3,laprec_green:3,final_lap:4},Tu=""+new URL("engine_1000-B1gWaF1Y.wav",import.meta.url).href,Eu=""+new URL("engine_2000-BOcUoN03.wav",import.meta.url).href,Au=""+new URL("engine_4000-oSgsSO1U.wav",import.meta.url).href,Ru=""+new URL("engine_7000-ElZvq6_y.wav",import.meta.url).href,Cu=""+new URL("turbo_spool-Grb-oxxU.wav",import.meta.url).href,Pu=""+new URL("turbo_flutter-zYgBU-3y.wav",import.meta.url).href,Lu=""+new URL("backfire-CZITvkJg.wav",import.meta.url).href,Du=""+new URL("gear_shift-BlLwtggn.wav",import.meta.url).href,Iu=""+new URL("gravel-DCdGawn5.wav",import.meta.url).href,ku=""+new URL("tire_squeal-DV3PKzmV.wav",import.meta.url).href,Nu=""+new URL("grass-C7Xxi9bz.wav",import.meta.url).href,Uu=""+new URL("mud-BZk8ENtR.wav",import.meta.url).href,Fu=""+new URL("water-Clgmni5O.wav",import.meta.url).href,Bu=""+new URL("wind-DmAuzo5S.wav",import.meta.url).href,Ou=""+new URL("bump_front-BaEC5gAk.wav",import.meta.url).href,Hu=""+new URL("bump_rear-BYxLquIO.wav",import.meta.url).href,zu=""+new URL("wall_hit-P4Y0nCPY.wav",import.meta.url).href,Gu=""+new URL("car_bump-BVlfp4GL.wav",import.meta.url).href,Vu=""+new URL("part_detach-b_5yLvKa.wav",import.meta.url).href,Wu=""+new URL("prop_hit-DC9QyO_5.wav",import.meta.url).href,Xu=""+new URL("explosion-CxXIC_2F.wav",import.meta.url).href,$u=""+new URL("helicopter-ChM9xR8A.wav",import.meta.url).href,Yu=""+new URL("horn-DZUG82VH.wav",import.meta.url).href,qu=""+new URL("wrench-DbXq8uzi.wav",import.meta.url).href,Ku=""+new URL("countdown_beep-xtw8MVvu.wav",import.meta.url).href,Zu=""+new URL("countdown_go-ttPVv1A5.wav",import.meta.url).href,Ju=""+new URL("lap-mfqC3RPf.wav",import.meta.url).href,Qu=""+new URL("finish-DPBwZ70n.wav",import.meta.url).href,da={engine1000:Tu,engine2000:Eu,engine4000:Au,engine7000:Ru,turboSpool:Cu,turboFlutter:Pu,backfire:Lu,gearShift:Du,gravel:Iu,tireSqueal:ku,grass:Nu,mud:Uu,water:Fu,wind:Bu,bumpFront:Ou,bumpRear:Hu,wallHit:zu,carBump:Gu,partDetach:Vu,propHit:Wu,explosion:Xu,helicopter:$u,horn:Yu,wrench:qu,countdownBeep:Ku,countdownGo:Zu,lap:Ju,finish:Qu};class ju{constructor(){I(this,"ctx",null);I(this,"masterGain",null);I(this,"engineBus",null);I(this,"engineFilter",null);I(this,"engineMasterGain",null);I(this,"surfaceBus",null);I(this,"sfxBus",null);I(this,"voiceBus",null);I(this,"rawPromises",new Map);I(this,"buffers",new Map);I(this,"rawVoicePromises",new Map);I(this,"voiceBuffers",new Map);I(this,"decodeStarted",!1);I(this,"activeVoice",null);I(this,"queuedVoice",null);I(this,"lastCuePlayedMs",new Map);I(this,"engineBands",[]);I(this,"loops",new Map);I(this,"currentGear",0);I(this,"wasBoosting",!1);I(this,"wasThrottle",!1);I(this,"smoothedRpm",.08);I(this,"shiftCutUntil",0);I(this,"lastBumpAudioMs",0);I(this,"lastFlutterMs",0);I(this,"lastBackfireMs",0);I(this,"menuAudio",null);I(this,"wantsMenuMusic",!1);I(this,"muted",!1);I(this,"unlocked",!1);typeof fetch<"u"&&this.prefetchRawAudio()}prefetchRawAudio(){for(const e of Object.keys(da)){if(this.rawPromises.has(e))continue;const t=fetch(da[e]).then(i=>i.ok?i.arrayBuffer():null).catch(()=>null);this.rawPromises.set(e,t)}for(const e of Object.keys(ha)){if(this.rawVoicePromises.has(e))continue;const t=fetch(ha[e]).then(i=>i.ok?i.arrayBuffer():null).catch(()=>null);this.rawVoicePromises.set(e,t)}}ensureMenuAudio(){if(typeof Audio>"u")return null;if(!this.menuAudio){const e=new Audio(Gd);e.loop=!0,e.volume=.42,e.preload="auto",this.menuAudio=e}return this.menuAudio}setMenuMusic(e){this.wantsMenuMusic=e;const t=this.ensureMenuAudio();if(t)if(e&&!this.muted){if(t.muted=!1,t.paused){const i=t.play();i&&i.catch(()=>{})}}else t.paused||t.pause(),e||(t.currentTime=0)}unlock(){if(this.wantsMenuMusic&&!this.muted&&this.setMenuMusic(!0),this.unlocked){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume();return}const e=window.AudioContext||window.webkitAudioContext;if(e)try{const t=new e;this.ctx=t;const i=t.createGain();i.gain.value=this.muted?0:.72;const s=t.createDynamicsCompressor();s.threshold.value=-5,s.knee.value=10,s.ratio.value=6,s.attack.value=.002,s.release.value=.1;const r=t.createGain();r.gain.value=1;const a=t.createBiquadFilter();a.type="lowpass",a.frequency.value=2600,a.Q.value=.65;const o=t.createGain();o.gain.value=0,o.connect(a),a.connect(r),r.connect(s);const c=t.createGain();c.gain.value=1.05,c.connect(s);const l=t.createGain();l.gain.value=1.2,l.connect(s);const h=t.createBiquadFilter();h.type="peaking",h.frequency.value=2800,h.Q.value=.9,h.gain.value=3.2;const d=t.createGain();d.gain.value=1.38,d.connect(h),h.connect(s),s.connect(i),i.connect(t.destination),this.masterGain=i,this.engineBus=r,this.engineFilter=a,this.engineMasterGain=o,this.surfaceBus=c,this.sfxBus=l,this.voiceBus=d,this.unlocked=!0,this.startDecodingSamples(t)}catch{}}startDecodingSamples(e){if(this.decodeStarted)return;this.decodeStarted=!0,this.prefetchRawAudio();const t=[{key:"engine1000",rpm:1e3},{key:"engine2000",rpm:2e3},{key:"engine4000",rpm:4e3},{key:"engine7000",rpm:7e3}],i=[{key:"gravel",bus:"surface"},{key:"tireSqueal",bus:"surface"},{key:"grass",bus:"surface"},{key:"mud",bus:"surface"},{key:"water",bus:"surface"},{key:"wind",bus:"surface"},{key:"turboSpool",bus:"engine"}];for(const s of Object.keys(da)){const r=this.rawPromises.get(s);r&&r.then(async a=>{if(!(!a||!this.ctx))try{const o=await e.decodeAudioData(a.slice(0));this.buffers.set(s,o);const c=t.find(h=>h.key===s);c&&this.engineMasterGain&&this.attachEngineBand(e,o,c.rpm);const l=i.find(h=>h.key===s);if(l){const h=l.bus==="engine"?this.engineBus:this.surfaceBus;h&&this.attachLoop(e,s,o,h)}}catch{}})}for(const s of Object.keys(ha)){const r=this.rawVoicePromises.get(s);r&&r.then(async a=>{if(!(!a||!this.ctx))try{const o=await e.decodeAudioData(a.slice(0));this.voiceBuffers.set(s,o)}catch{}})}}attachEngineBand(e,t,i){if(!this.engineMasterGain)return;const s=e.createBufferSource();s.buffer=t,s.loop=!0,s.playbackRate.value=1;const r=e.createGain();r.gain.value=0,s.connect(r),r.connect(this.engineMasterGain),s.start(0,Math.random()*Math.max(.05,t.duration*.5)),this.engineBands.push({rpm:i,src:s,gain:r}),this.engineBands.sort((a,o)=>a.rpm-o.rpm)}attachLoop(e,t,i,s){if(this.loops.has(t))return;const r=e.createBufferSource();r.buffer=i,r.loop=!0;const a=e.createGain();a.gain.value=0,r.connect(a),a.connect(s),r.start(0,Math.random()*Math.max(.05,i.duration*.4)),this.loops.set(t,{src:r,gain:a})}toggleMute(){return this.muted=!this.muted,this.masterGain&&this.ctx&&this.masterGain.gain.setTargetAtTime(this.muted?0:.72,this.ctx.currentTime,.025),this.setMenuMusic(this.wantsMenuMusic),this.muted}duckEngine(e=.45,t=.22){if(!this.ctx||!this.engineBus)return;const i=this.ctx.currentTime;this.engineBus.gain.cancelScheduledValues(i),this.engineBus.gain.setTargetAtTime(e,i,.008),this.engineBus.gain.setTargetAtTime(1,i+.04,t)}playSample(e,t=.8,i=1,s=0,r){if(!this.ctx||!this.sfxBus||this.muted)return;const a=this.buffers.get(e);if(!a)return;const o=this.ctx,c=o.currentTime+s,l=o.createBufferSource();l.buffer=a,r!=null&&r.loop&&(l.loop=!0);const h=(r==null?void 0:r.jitter)??0,d=Math.max(.25,i*(1+(Math.random()*2-1)*h));l.playbackRate.setValueAtTime(d,c);const u=o.createGain(),f=(r==null?void 0:r.fadeIn)??0,p=r==null?void 0:r.maxDur,v=(r==null?void 0:r.fadeOut)??0;if(f>0?(u.gain.setValueAtTime(.001,c),u.gain.linearRampToValueAtTime(t,c+f)):u.gain.setValueAtTime(t,c),p!==void 0){if((r==null?void 0:r.endRate)!==void 0&&l.playbackRate.exponentialRampToValueAtTime(Math.max(.25,r.endRate),c+p),v>0){const m=Math.max(c+f,c+p-v);u.gain.setValueAtTime(t,m),u.gain.exponentialRampToValueAtTime(.001,c+p)}l.connect(u),u.connect(this.sfxBus),l.start(c,(r==null?void 0:r.offset)??0),l.stop(c+p+.02)}else l.connect(u),u.connect(this.sfxBus),l.start(c,(r==null?void 0:r.offset)??0)}playTurboFlutter(e=1){const t=performance.now();t-this.lastFlutterMs<360||(this.lastFlutterMs=t,this.playSample("turboFlutter",.95*e,1.02,0,{jitter:.06}))}playGearShift(){this.playSample("gearShift",.85,1,0,{jitter:.07})}setLoop(e,t,i,s,r=.04){const a=this.loops.get(e);a&&(a.gain.gain.setTargetAtTime(t,s,r),a.src.playbackRate.setTargetAtTime(Math.max(.35,Math.min(2.2,i)),s,r))}updateDrivingAudio(e,t,i,s,r,a=!1,o=!0,c=!0){if(!this.ctx||!this.engineMasterGain||!this.engineFilter)return;const l=this.ctx.currentTime;if(!e||this.muted){this.engineMasterGain.gain.setTargetAtTime(0,l,.06);for(const ae of this.loops.values())ae.gain.gain.setTargetAtTime(0,l,.06);this.wasBoosting=!1,this.wasThrottle=!1;return}this.wasBoosting&&!a?(this.playTurboFlutter(1.1),this.playBackfire()):this.wasThrottle&&!o&&t>160&&this.playTurboFlutter(.7),this.wasBoosting=a,this.wasThrottle=o;const h=Math.max(0,Math.min(1.5,t/225)),d=[.24,.48,.72,.96,99],u=[-1,.18,.4,.62,.85];let f=this.currentGear;for(;f<4&&h>d[f];)f++,this.shiftCutUntil=l+.048,this.playGearShift(),t>125&&this.playTurboFlutter(.55);for(;f>0&&h<u[f];)f--,t>65&&this.playGearShift();this.currentGear=f;const p=[0,.18,.4,.62,.84][f],v=[.28,.34,.36,.38,.62][f];let m=Math.max(.02,Math.min(1,(h-p)/v));(!c||r)&&(o||a)?m=Math.sin(l*62)>0?1.03:.91:i>.28&&o&&(m=Math.min(1.02,m+i*.14)),this.smoothedRpm+=(m-this.smoothedRpm)*.2;const M=this.smoothedRpm,b=l<this.shiftCutUntil,x=1050+M*6750+(a?450:0),E=this.engineBands;for(let ae=0;ae<E.length;ae++){const $=E[ae],se=Math.max(.5,Math.min(1.85,x/$.rpm));$.src.playbackRate.setTargetAtTime(se,l,.028);let q=0;if(E.length===1)q=1;else if(ae===0&&x<=$.rpm)q=1;else if(ae===E.length-1&&x>=$.rpm)q=1;else if(ae>0&&x>=E[ae-1].rpm&&x<=$.rpm){const ue=(x-E[ae-1].rpm)/Math.max(1,$.rpm-E[ae-1].rpm);q=Math.sin(ue*Math.PI*.5)}else if(ae<E.length-1&&x>=$.rpm&&x<=E[ae+1].rpm){const ue=(x-$.rpm)/Math.max(1,E[ae+1].rpm-$.rpm);q=Math.cos(ue*Math.PI*.5)}$.gain.gain.setTargetAtTime(q,l,.028)}const T=o||a?1:.36,y=1900+M*5500*T+(a?2500:0);this.engineFilter.frequency.setTargetAtTime(y,l,.04);const w=b?.12:(.26+M*.22+(a?.09:0))*(.68+T*.32);this.engineMasterGain.gain.setTargetAtTime(w,l,.028);const D=a?1:o&&M>.65?(M-.65)*.45:0;this.setLoop("turboSpool",D*(a?.34:.1),.78+M*.48+(a?.18:0),l,.05);const R=Pn[s].audioKind;let P=0,k=0,N=0,L=0,V=0;!r&&c&&t>14&&(R==="tarmac"?i>.18&&(k=Math.min(.55,(i-.14)*.68)):R==="wet"?(V=Math.min(.62,.14+h*.28+i*.24),i>.28&&(k=Math.min(.24,(i-.24)*.32))):R==="gravel"?P=Math.min(.95,.18+h*.42+i*.46):R==="mud"?(L=Math.min(.9,.2+h*.42+i*.32),P=Math.min(.25,h*.18)):R==="water"?V=Math.min(1.25,.35+h*.65+i*.3):R==="snow"&&(N=Math.min(.58,.14+h*.26+i*.28))),this.setLoop("gravel",P,.8+h*.45+i*.18,l,.04),this.setLoop("tireSqueal",k,.86+h*.22+i*.22,l,.035),this.setLoop("grass",N,1.05+h*.35,l,.04),this.setLoop("mud",L,.82+h*.38,l,.04),this.setLoop("water",V,.85+h*.42,l,.04);const G=Math.max(0,Math.min(1,(t-110)/140));this.setLoop("wind",G*(a?.44:.28),.82+G*.45+(a?.16:0),l,.06)}playCountdown(e){e?this.playSample("countdownGo",.95,1):this.playSample("countdownBeep",.95,.96)}playWrench(){this.duckEngine(.55,.25),this.playSample("wrench",.9,1.15,0,{maxDur:.45,fadeOut:.14}),this.playSample("countdownBeep",.75,1.32,.12),this.playSample("countdownBeep",.8,1.56,.22)}playWallHit(e){const t=Math.min(1.15,Math.max(.32,e/95));this.duckEngine(.45,.2),this.playSample("wallHit",.85*t,.92+(1-t)*.18,0,{jitter:.08})}playBumpThump(e,t=1){const i=performance.now(),s=e==="washboard"?75:135;if(i-this.lastBumpAudioMs<s)return;this.lastBumpAudioMs=i;const r=Math.min(1.15,Math.max(.4,t));e==="pothole"?this.playSample("bumpFront",.72*r,.86,0,{jitter:.08}):e==="bump"?this.playSample("bumpRear",.65*r,1.02,0,{jitter:.08}):this.playSample("bumpRear",.48*r,1.26,0,{jitter:.1})}playBump(e=40){const t=Math.min(1.15,Math.max(.45,e/85));this.duckEngine(.38,.25),this.playSample("carBump",.95*t,.95,0,{jitter:.08})}playPartDetach(){this.duckEngine(.4,.28),this.playSample("partDetach",1.15,1,0,{jitter:.09})}playPropHit(e){e==="cone"?this.playSample("bumpFront",.55,1.75,0,{jitter:.12}):(this.duckEngine(.62,.18),this.playSample("propHit",1.35,.96,0,{maxDur:.58,fadeOut:.18,jitter:.08}))}playBackfire(){const e=performance.now();e-this.lastBackfireMs<140||(this.lastBackfireMs=e,this.duckEngine(.62,.15),this.playSample("backfire",1.15,1,0,{jitter:.1}),Math.random()<.45&&this.playSample("backfire",.78,1.12,.095,{jitter:.1}))}playHonk(e=0,t=!0){const i=[1,.92,1.1,.85],s=i[e%i.length];this.playSample("horn",.52,s,0),t&&this.playSample("horn",.52,s,.19)}playRamp(){this.playSample("bumpRear",.52,1.24,0,{jitter:.06}),this.playSample("wind",.65,1.28,.02,{maxDur:.38,fadeIn:.05,fadeOut:.18})}playOilSpin(){this.playSample("tireSqueal",.62,1.28,0,{maxDur:.48,fadeIn:.02,fadeOut:.18,endRate:.78})}playCrash(){this.duckEngine(.14,.65),this.playSample("explosion",1.85,.95,0),this.playSample("carBump",.95,.82,.02),this.playSample("helicopter",.34,.72,.32,{maxDur:1.35,fadeIn:.24,fadeOut:.32,loop:!0})}playLap(e){e?this.playSample("finish",1.25,1):this.playSample("lap",1.15,1)}playUpgrade(){this.playSample("gearShift",.95,1.12,0),this.playSample("countdownBeep",.85,1.35,.08)}playPowerUpPickup(){this.playSample("countdownBeep",.85,1.25,0),this.playSample("countdownBeep",.9,1.62,.08)}playPowerUpActivate(e){switch(e){case"oil_drop":case"mine":this.playSample("gearShift",1,.85,0),this.playSample("bumpRear",.65,.9,.03);break;case"antigrav":this.playSample("turboSpool",.85,.72,0,{maxDur:.55,endRate:1.55,fadeOut:.2}),this.playSample("wind",.75,1.25,.05,{maxDur:.45,fadeOut:.18});break;case"rocket":this.duckEngine(.55,.2),this.playSample("backfire",1.25,.92,0),this.playSample("wind",.9,1.45,.03,{maxDur:.42,fadeOut:.18});break;case"nitro_star":this.playSample("countdownGo",.95,1.25,0),this.playSample("turboFlutter",.95,1.15,.06);break;case"emp_shock":this.duckEngine(.4,.25),this.playSample("explosion",1.35,1.35,0),this.playSample("partDetach",.85,1.45,.04);break;case"shockwave":this.duckEngine(.45,.25),this.playSample("explosion",1.45,1.05,0);break;case"mega_boost":this.playSample("backfire",1.15,1,0),this.playSample("turboSpool",.95,1,.04,{maxDur:.65,endRate:1.65,fadeOut:.22});break;case"spring_jump":this.playSample("bumpFront",.85,1.45,0),this.playSample("wind",.8,1.35,.04,{maxDur:.45,fadeOut:.18});break;case"shield":this.playSample("lap",.95,1.22,0,{maxDur:.55,fadeOut:.2});break;case"ice_freeze":this.playSample("wind",.95,1.75,0,{maxDur:.45,fadeOut:.18}),this.playSample("tireSqueal",.45,1.55,.02,{maxDur:.35,fadeOut:.14});break;case"swap_warp":this.playSample("turboSpool",.9,.85,0,{maxDur:.5,endRate:1.5,fadeOut:.18}),this.playSample("countdownBeep",.8,1.45,.05);break}}playPowerUpHit(e,t){if(t){this.playSample("partDetach",.95,1.65,0,{maxDur:.35,fadeOut:.12}),this.playSample("countdownBeep",.75,1.5,.02);return}this.duckEngine(.32,.32),e==="rocket"||e==="mine"||e==="nitro_star"?(this.playSample("explosion",1.65,.95,0),this.playSample("carBump",.95,.88,.02)):e==="emp_shock"||e==="shockwave"?(this.playSample("wallHit",.95,1.22,0),this.playSample("partDetach",.8,1.3,.03)):e==="ice_freeze"&&this.playSample("tireSqueal",.65,1.45,0,{maxDur:.42,endRate:.95,fadeOut:.16})}playAntiGravDrop(){this.duckEngine(.5,.2),this.playSample("turboSpool",.95,1.45,0,{maxDur:.36,endRate:.42,fadeOut:.1}),this.playSample("bumpFront",.9,.78,.12)}playHitConfirm(e,t){if(t){this.playSample("partDetach",.6,1.85,0,{maxDur:.2,fadeOut:.08});return}this.playSample("countdownBeep",.92,1.55,0),this.playSample("countdownBeep",.98,1.92,.075),(e==="rocket"||e==="mine"||e==="nitro_star")&&this.playSample("explosion",.72,1.12,.04,{maxDur:.45,fadeOut:.16})}playAnnouncer(e){if(this.muted)return;const t=performance.now(),i=this.lastCuePlayedMs.get(e)??0;if(t-i<1100)return;const s=wu[e]??2;if(this.activeVoice&&t<this.activeVoice.endsAtMs)if(s>this.activeVoice.priority)this.fadeOutActiveVoice(),this.queuedVoice=null;else{(!this.queuedVoice||s>=this.queuedVoice.priority)&&(this.queuedVoice={cue:e,priority:s,queuedAtMs:t});return}this.startAnnouncerClip(e,s)}fadeOutActiveVoice(){if(!this.activeVoice||!this.ctx)return;const{src:e,gain:t}=this.activeVoice,i=this.ctx.currentTime;try{t.gain.cancelScheduledValues(i),t.gain.setTargetAtTime(1e-4,i,.012),e.stop(i+.055)}catch{}this.activeVoice=null}startAnnouncerClip(e,t){if(this.lastCuePlayedMs.set(e,performance.now()),!this.ctx||!this.voiceBus){this.speakFallback(e);return}const i=this.voiceBuffers.get(e);if(!i){this.speakFallback(e);return}const s=this.ctx,r=s.currentTime,a=s.createBufferSource();a.buffer=i;const o=1.01+Math.random()*.03;a.playbackRate.setValueAtTime(o,r);const c=s.createGain();c.gain.setValueAtTime(1,r),a.connect(c),c.connect(this.voiceBus);const l=i.duration/o;this.engineBus&&(this.engineBus.gain.cancelScheduledValues(r),this.engineBus.gain.setTargetAtTime(.62,r,.025),this.engineBus.gain.setTargetAtTime(1,r+Math.max(.18,l-.12),.16));const h=performance.now()+l*1e3,d={cue:e,priority:t,src:a,gain:c,endsAtMs:h};this.activeVoice=d,a.onended=()=>{if(this.activeVoice===d&&(this.activeVoice=null),this.queuedVoice&&!this.muted){const u=this.queuedVoice;this.queuedVoice=null,performance.now()-u.queuedAtMs<1400&&this.startAnnouncerClip(u.cue,u.priority)}},a.start(r)}speakFallback(e){if(!(typeof window>"u"||!("speechSynthesis"in window)))try{const t=new SpeechSynthesisUtterance(bu[e]);t.rate=1.18,t.pitch=1.05,t.volume=.85,window.speechSynthesis.cancel(),window.speechSynthesis.speak(t)}catch{}}}const Ei={oil_drop:{id:"oil_drop",name:"Oil Slick",shortName:"OIL DROP",icon:"🛢️",color:"#a78bfa",bgGlow:"rgba(167, 139, 250, 0.35)",desc:"Drops a slippery oil trap behind you",leadWeight:1.5,trailWeight:.7},antigrav:{id:"antigrav",name:"Anti-Gravity",shortName:"ANTI-GRAV",icon:"🛸",color:"#22d3ee",bgGlow:"rgba(34, 211, 238, 0.38)",desc:"Float 3m above track — drops instantly off-road!",leadWeight:1.1,trailWeight:1.2},rocket:{id:"rocket",name:"Homing Rocket",shortName:"ROCKET",icon:"🚀",color:"#ff453a",bgGlow:"rgba(255, 69, 58, 0.42)",desc:"Tracks the rival ahead and blasts them sky-high",leadWeight:.5,trailWeight:1.6},nitro_star:{id:"nitro_star",name:"Super Star",shortName:"STAR",icon:"⭐",color:"#facc15",bgGlow:"rgba(250, 204, 21, 0.45)",desc:"Invincible speed frenzy — ram rivals on contact!",leadWeight:.35,trailWeight:1.4},mine:{id:"mine",name:"Blast Mine",shortName:"BOMB MINE",icon:"💣",color:"#fb923c",bgGlow:"rgba(251, 146, 60, 0.4)",desc:"Drops a proximity explosive behind your car",leadWeight:1.5,trailWeight:.75},emp_shock:{id:"emp_shock",name:"EMP Lightning",shortName:"EMP BOLT",icon:"⚡",color:"#fde047",bgGlow:"rgba(253, 224, 71, 0.42)",desc:"Zaps every rival on the track and cuts their power",leadWeight:.3,trailWeight:1.35},shockwave:{id:"shockwave",name:"Sonic Pulse",shortName:"PULSE",icon:"💥",color:"#f472b6",bgGlow:"rgba(244, 114, 182, 0.4)",desc:"Blasts nearby rivals & clears rockets/oil around you",leadWeight:1.2,trailWeight:1},mega_boost:{id:"mega_boost",name:"Hyper Jet",shortName:"HYPER JET",icon:"🔥",color:"#38bdf8",bgGlow:"rgba(56, 189, 248, 0.42)",desc:"Roaring rocket jet + instant 100% Turbo refill",leadWeight:.9,trailWeight:1.35},spring_jump:{id:"spring_jump",name:"Mega Spring",shortName:"MEGA JUMP",icon:"🦘",color:"#4ade80",bgGlow:"rgba(74, 222, 128, 0.38)",desc:"Launches sky-high over rivals, hairpins & hazards",leadWeight:1,trailWeight:1},shield:{id:"shield",name:"Plasma Shield",shortName:"SHIELD",icon:"🛡️",color:"#67e8f9",bgGlow:"rgba(103, 232, 249, 0.4)",desc:"Energy dome blocks the next crash, rocket or hazard",leadWeight:1.45,trailWeight:.85},ice_freeze:{id:"ice_freeze",name:"Cryo Wave",shortName:"FREEZE",icon:"❄️",color:"#93c5fd",bgGlow:"rgba(147, 197, 253, 0.42)",desc:"Fires an ice blast that freezes rivals’ tires solid",leadWeight:.85,trailWeight:1.25},swap_warp:{id:"swap_warp",name:"Magnet Slingshot",shortName:"MAGNET",icon:"🧲",color:"#c084fc",bgGlow:"rgba(192, 132, 252, 0.42)",desc:"Grapples the rival ahead for a huge slingshot pull",leadWeight:.35,trailWeight:1.45}},Dl=Object.keys(Ei);function ef(n,e,t){const i=e<=1?.5:Math.max(0,Math.min(1,(n-1)/(e-1)));let s=0;const r=[];for(const o of Dl){const c=Ei[o];let l=c.leadWeight+(c.trailWeight-c.leadWeight)*i;t&&o===t&&(l*=.25),r.push({kind:o,w:l}),s+=l}let a=Math.random()*s;for(const o of r)if(a-=o.w,a<=0)return o.kind;return Dl[0]}function st(n,e,t){const i=e/ze,s=t/Ye,r=Math.max(0,Math.min(1,1.4-Math.hypot((i-.5)*1.45,(s-.5)*1.45)));let a=0;switch(n){case"alpine":{const o=(1-s)*62,c=Math.sin(i*Math.PI*2.6+.5)*19*(.45+.55*(1-s)),l=-Math.exp(-((i-.22)**2/.032+(s-.44)**2/.032))*24,h=Math.exp(-((i-.85)**2/.036+(s-.55)**2/.036))*28,d=Math.exp(-((i-.52)**2/.028+(s-.82)**2/.02))*20;a=Math.max(0,o+c+l+h+d+8);break}case"forest":{const o=-Math.exp(-((i-.5)**2/.028+(s-.52)**2/.04))*24,c=Math.exp(-((i-.86)**2/.045+(s-.28)**2/.06))*46,l=Math.exp(-((i-.16)**2/.045+(s-.26)**2/.06))*42,h=Math.sin(i*Math.PI*2.4)*15*s,d=Math.sin(i*Math.PI*3.4)*Math.cos(s*Math.PI*2.4)*13;a=Math.max(0,24+o+c+l+h+d);break}case"highland":{const o=(1-s)*38+Math.sin(i*Math.PI*3.4)*20,c=-Math.exp(-((i-.88)**2/.025+(s-.62)**2/.032))*22,l=-Math.exp(-((i-.14)**2/.025+(s-.36)**2/.032))*22,h=Math.exp(-((i-.5)**2/.032+(s-.25)**2/.032))*32;a=Math.max(0,20+o+c+l+h);break}case"canyon":{const o=Math.sin(i*Math.PI*2.8-.4)*24+Math.cos(s*Math.PI*2.6)*20,c=-Math.exp(-((i-.5)**2/.032+(s-.54)**2/.04))*32,l=(1-s)*46,h=Math.exp(-((i-.14)**2/.032+(s-.2)**2/.036))*30;a=Math.max(0,28+o+c+l+h);break}case"monte":{const o=Math.pow(Math.max(0,1-s),1.12)*82,c=Math.sin(i*Math.PI*2.8)*16*(1-s*.45),l=Math.sin(s*Math.PI*3.6)*12;a=Math.max(0,6+o+c+l);break}case"rallycross":{const o=-Math.exp(-((i-.5)**2/.028+(s-.5)**2/.036))*22,c=Math.exp(-((i-.88)**2/.04+(s-.48)**2/.07))*38,l=Math.exp(-((i-.13)**2/.04+(s-.45)**2/.07))*36,h=Math.exp(-((i-.5)**2/.065+(s-.12)**2/.024))*30;a=Math.max(0,22+o+c+l+h);break}case"sakura":{const o=Math.pow(Math.max(0,1-s),1.15)*86,c=Math.exp(-((i-.84)**2/.042+(s-.34)**2/.065))*42,l=-Math.exp(-((i-.24)**2/.03+(s-.54)**2/.04))*26,h=Math.sin(i*Math.PI*3+.4)*14;a=Math.max(0,12+o+c+l+h);break}case"midnight":{const o=Math.exp(-((i-.5)**2/.14+(s-.14)**2/.032))*38,c=Math.sin(i*Math.PI*2.2)*14,l=-Math.exp(-((i-.5)**2/.05+(s-.52)**2/.04))*18,h=Math.sin(i*Math.PI*1.5)*8*s;a=Math.max(0,16+o+c+l+h);break}case"aurora":{const o=Math.pow(Math.max(0,1-s),1.05)*90,c=Math.exp(-((i-.2)**2/.035+(s-.22)**2/.04))*38+Math.exp(-((i-.82)**2/.035+(s-.24)**2/.04))*44,l=-Math.exp(-((i-.5)**2/.03+(s-.58)**2/.04))*26,h=Math.cos(i*Math.PI*3.2)*12;a=Math.max(0,10+o+c+l+h);break}case"sahara":{const o=Math.sin(i*Math.PI*3.4+s*1.4)*26,c=Math.cos(s*Math.PI*2.8-i*1.2)*22,l=Math.exp(-((i-.62)**2/.06+(s-.22)**2/.04))*46,h=-Math.exp(-((i-.24)**2/.032+(s-.62)**2/.032))*22;a=Math.max(0,32+o+c+l+h);break}case"autumn":{const o=(1-s)*68,c=Math.sin(i*Math.PI*4)*21,l=-Math.exp(-((i-.5)**2/.028+(s-.5)**2/.036))*28,h=Math.exp(-((i-.86)**2/.04+(s-.36)**2/.05))*36;a=Math.max(0,18+o+c+l+h);break}case"volcano":{const o=Math.pow(Math.max(0,1-s),1.18)*98,c=Math.exp(-((i-.18)**2/.045+(s-.25)**2/.05))*42,l=-Math.exp(-((i-.52)**2/.042+(s-.54)**2/.045))*38,h=Math.sin(i*Math.PI*2.6-.6)*18;a=Math.max(0,16+o+c+l+h);break}case"nordic":{const o=Math.sin(i*Math.PI*5.2)*18+Math.cos(s*Math.PI*3.2)*16,c=Math.exp(-((i-.48)**2/.07+(s-.16)**2/.035))*44,l=-Math.exp(-((i-.8)**2/.035+(s-.56)**2/.04))*22,h=Math.exp(-((i-.16)**2/.04+(s-.44)**2/.05))*34;a=Math.max(0,26+o+c+l+h);break}case"jungle":{const o=Math.exp(-((i-.14)**2/.045+(s-.32)**2/.06))*56+Math.exp(-((i-.86)**2/.045+(s-.36)**2/.06))*58,c=(1-s)*44,l=-Math.exp(-((i-.5)**2/.035+(s-.52)**2/.048))*34,h=Math.sin(i*Math.PI*3)*Math.sin(s*Math.PI*2.5)*14;a=Math.max(0,24+o+c+l+h);break}case"mediterranean":{const o=Math.pow(Math.max(0,1-s),1.08)*84,c=Math.exp(-((i-.78)**2/.05+(s-.24)**2/.045))*36,l=-Math.exp(-((i-.32)**2/.04+(s-.78)**2/.035))*20,h=Math.sin(i*Math.PI*2.6)*15;a=Math.max(0,14+o+c+l+h);break}case"glacier":{const o=Math.pow(Math.max(0,1-s),1.22)*105,c=Math.exp(-((i-.86)**2/.04+(s-.22)**2/.045))*46,l=Math.exp(-((i-.14)**2/.04+(s-.26)**2/.045))*42,h=-Math.exp(-((i-.5)**2/.026+(s-.54)**2/.04))*36,d=Math.cos(i*Math.PI*3)*14;a=Math.max(0,14+o+c+l+h+d);break}}return Math.max(0,a)*r}function Ns(n,e,t,i){const s=Math.cos(i),r=Math.sin(i),a=-r,o=s,c=8,l=st(n,e,t),h=st(n,e+s*c,t+r*c),d=st(n,e-s*c,t-r*c),u=st(n,e+a*c,t+o*c),f=st(n,e-a*c,t-o*c),p=(h-d)/(2*c),v=(u-f)/(2*c),m=(2*l-h-d)/(c*c);return{height:l,forwardSlope:p,rightSlope:v,crestCurvature:m}}function ua(){return{wallHit:[],carBump:[],partDetached:[],bumpThump:[],honks:[],propHit:[],backfire:[],crash:[],lapCompleted:[],wrenchPicked:[],rampLaunch:[],oilSpin:[],powerUpPicked:[],powerUpUsed:[],powerUpHit:[],antigravDrop:[],screenShake:0}}function Mi(n,e,t,i){if(i.partDetached.push({kind:e,involvesHuman:n.isHuman}),!t)return;let s=t.find(f=>!f.active);s||(t.length<28?(s={active:!1,kind:e,colorHex:n.primaryColor,accentHex:n.accentColor,x:0,y:0,z:0,vx:0,vy:0,vz:0,rx:0,ry:0,rz:0,vrx:0,vry:0,vrz:0,layer:0,life:0,maxLife:7.5},t.push(s)):s=t.reduce((f,p)=>f.life<p.life?f:p));const r=Math.cos(n.angle),a=Math.sin(n.angle),o=-a,c=r;let l=0,h=0,d=2.6;e==="frontBumper"?(l=6.2,d=1.4):e==="rearBumper"?(l=-6.2,d=1.4):e==="hood"?(l=3.2,d=3.2):e==="spoiler"?(l=-5.8,d=4.2):e==="leftDoor"?(h=-3.4,d=2.4):e==="rightDoor"&&(h=3.4,d=2.4);const u=(Math.random()-.5)*44;s.active=!0,s.kind=e,s.colorHex=n.primaryColor,s.accentHex=n.accentColor,s.x=n.x+r*l+o*h,s.y=n.y+a*l+c*h,s.z=n.z+d,s.vx=n.vx*.68+r*l*4+o*(h*9+u),s.vy=n.vy*.68+a*l*4+c*(h*9+u),s.vz=42+Math.random()*44,s.rx=(Math.random()-.5)*.4,s.ry=-n.angle,s.rz=(Math.random()-.5)*.4,s.vrx=(Math.random()-.5)*14,s.vry=(Math.random()-.5)*12,s.vrz=(Math.random()-.5)*14,s.layer=n.layer,s.maxLife=7.5,s.life=7.5}function dh(n){n.damage=qa(),n.suspension=Ka()}function tf(n){const e=n.damage,t=n.suspension;e.health=Math.min(100,e.health+42),e.fireTimer=0,e.repairFlashTimer=.9,e.front*=.35,e.rear*=.35,e.left*=.35,e.right*=.35,e.roof*=.35,e.leftHeadlightBroken=!1,e.rightHeadlightBroken=!1,t.frontBumperSag*=.3,t.rearBumperSag*=.3,t.spoilerTilt*=.3;const i=s=>s==="loose"||s==="detached"&&e.health>=72?"intact":s;e.frontBumper=i(e.frontBumper),e.hood=i(e.hood),e.rearBumper=i(e.rearBumper),e.spoiler=i(e.spoiler),e.leftDoor=i(e.leftDoor),e.rightDoor=i(e.rightDoor),e.hood==="intact"&&(t.hoodAngle=0,t.hoodVel=0),e.leftDoor==="intact"&&(t.leftDoorAngle=0,t.leftDoorVel=0),e.rightDoor==="intact"&&(t.rightDoorAngle=0,t.rightDoorVel=0)}function Us(n,e,t,i,s,r,a,o=!1){if(i<24||n.invulnTimer>0||n.crashTimer>0||n.respawnTimer>0)return;const c=n.damage,l=n.suspension,h=Math.hypot(e,t)||1,d=e/h,u=t/h,f=Math.cos(n.angle),p=Math.sin(n.angle),v=-p,m=f,g=d*f+u*p,M=d*v+u*m,b=Math.min(.52,(i-22)/145),x=Math.min(24,(i-22)*.16)*(n.isHuman?1:.45);c.health=Math.max(0,c.health-x),l.heaveVel-=Math.min(18,i*.16),l.pitchVel+=g*Math.min(4.2,i*.045),l.rollVel+=M*Math.min(5,i*.055),o&&(c.roof=Math.min(1,c.roof+.42),l.spoilerTilt+=(Math.random()<.5?1:-1)*.35,c.spoiler==="intact"?c.spoiler="loose":c.spoiler==="loose"&&c.roof>.52&&(c.spoiler="detached",Mi(n,"spoiler",a,r)),c.hood==="intact"&&Math.random()<.45&&(c.hood="loose",l.hoodVel+=5.5)),g>.28&&(c.front=Math.min(1,c.front+b*1.25),l.frontBumperSag=Math.min(1,l.frontBumperSag+b*1.2),c.front>.22&&(M<=.22&&(c.leftHeadlightBroken=!0),M>=-.22&&(c.rightHeadlightBroken=!0)),c.frontBumper==="intact"&&c.front>.24?c.frontBumper="loose":c.frontBumper==="loose"&&c.front>.54&&(c.frontBumper="detached",Mi(n,"frontBumper",a,r)),c.hood==="intact"&&c.front>.38?(c.hood="loose",l.hoodVel+=7.5):c.hood==="loose"&&c.front>.78&&(c.hood="detached",Mi(n,"hood",a,r))),g<-.28&&(c.rear=Math.min(1,c.rear+b*1.25),l.rearBumperSag=Math.min(1,l.rearBumperSag+b*1.2),l.spoilerTilt+=(M>=0?1:-1)*b*.52,c.rearBumper==="intact"&&c.rear>.24?c.rearBumper="loose":c.rearBumper==="loose"&&c.rear>.55&&(c.rearBumper="detached",Mi(n,"rearBumper",a,r)),c.spoiler==="intact"&&c.rear>.34?c.spoiler="loose":c.spoiler==="loose"&&c.rear>.66&&(c.spoiler="detached",Mi(n,"spoiler",a,r))),M<-.3&&(c.left=Math.min(1,c.left+b*1.25),c.leftDoor==="intact"&&c.left>.28?(c.leftDoor="loose",l.leftDoorVel+=6.5):c.leftDoor==="loose"&&c.left>.64&&(c.leftDoor="detached",Mi(n,"leftDoor",a,r))),M>.3&&(c.right=Math.min(1,c.right+b*1.25),c.rightDoor==="intact"&&c.right>.28?(c.rightDoor="loose",l.rightDoorVel+=6.5):c.rightDoor==="loose"&&c.right>.64&&(c.rightDoor="detached",Mi(n,"rightDoor",a,r))),c.health<=0&&c.fireTimer<=0&&(c.fireTimer=.68,s.emitCollisionBurst(n.x+f*4,n.y+p*4,f,p,n.layer,14))}function nf(n,e,t,i,s,r,a){const o=n.suspension,c=n.damage,l=Math.cos(n.angle),h=Math.sin(n.angle),d=-h,u=l,f=n.vx*l+n.vy*h,p=n.vx*d+n.vy*u,v=Math.hypot(n.vx,n.vy),m=Math.max(-340,Math.min(340,(f-o.prevForwardVel)/Math.max(.008,t)));if(o.prevForwardVel=f,s){const R=(.35+Math.min(1.4,v*.009))*t;o.noseStandVel-=R,o.noseStandAngle=Math.max(-.46,Math.min(.18,o.noseStandAngle+o.noseStandVel*t)),o.noseStandVel*=Math.pow(.96,t*60)}else if(o.noseStandAngle<-.002||o.noseStandVel<-.02){if(o.noseStandVel+=11.2*t,o.noseStandAngle+=o.noseStandVel*t,o.noseStandAngle<-.84&&(o.noseStandAngle=-.84,o.noseStandVel=Math.max(0,-o.noseStandVel*.25)),o.noseStandAngle>=0){const R=Math.abs(o.noseStandVel);if(o.noseStandAngle=0,R>1.35){o.noseStandVel=-R*.34,o.heaveVel-=Math.min(14,R*2.4);const P=n.x-l*4.5,k=n.y-h*4.5;r.emitSurfaceSpray(P,k,n.vx,n.vy,n.currentSurface,.85,n.layer)}else o.noseStandVel=0}}else o.noseStandAngle=0,o.noseStandVel=0;o.rearGrounded=!s&&o.noseStandAngle>-.14;const M=((s||!o.rearGrounded?0:Math.max(-.22,Math.min(.22,m*72e-5+(n.boosting?.085:0))))-o.pitch)*62-o.pitchVel*8.2;o.pitchVel+=M*t,o.pitch=Math.max(-.32,Math.min(.32,o.pitch+o.pitchVel*t));const x=((s?0:Math.max(-.3,Math.min(.3,p*.0056+n.angularVel*.04)))-o.roll)*60-o.rollVel*8.4;o.rollVel+=x*t,o.roll=Math.max(-.38,Math.min(.38,o.roll+o.rollVel*t));const E=n.currentSurface===S.Gravel?1.05:n.currentSurface===S.Mud||n.currentSurface===S.Water?1.3:n.currentSurface===S.Snow?.68:.28,T=s?0:Math.min(1,v/85)*.28*E,y=-o.heave*76-o.heaveVel*7.2;o.heaveVel+=y*t,o.heave=Math.max(-1.25,Math.min(1.15,o.heave+o.heaveVel*t));const w=[[1,-1,0],[1,1,1.7],[-1,-1,3.1],[-1,1,4.9]],D=Math.min(1,22*t);for(let R=0;R<4;R++){const[P,k,N]=w[R],L=R>=2;let V;if(s||L&&!o.rearGrounded)V=-.98;else{const Y=Math.sin(i*(19+v*.14)+N)*T+Math.cos(i*(31+v*.18)+N*1.9)*T*.55,G=!L&&o.noseStandAngle<-.05?Math.min(.75,-o.noseStandAngle*1.4):0;V=Math.max(-.78,Math.min(.95,-o.heave*.9-P*o.pitch*3.4+k*o.roll*2.9+Y+G))}o.wheelTravel[R]+=(V-o.wheelTravel[R])*D}if(!s&&n.layer===0&&v>24&&e.roadBumps.length>0){const R=Math.min(1.3,v/150);let P=null,k=0;for(let N=0;N<e.roadBumps.length;N++){const L=e.roadBumps[N],V=n.x-L.x,Y=n.y-L.y,G=L.radius+7.5;if(!(V*V+Y*Y>G*G))for(let ae=0;ae<4;ae++){const[$,se]=w[ae],q=n.x+l*($*3.7)+d*(se*3.7),ue=n.y+h*($*3.7)+u*(se*3.7),Pe=q-L.x,O=ue-L.y,K=Pe*Pe+O*O;if(K>L.radius*L.radius)continue;const de=1-Math.sqrt(K)/Math.max(1,L.radius),be=L.severity*(.55+de*.65)*R;if(L.kind==="pothole")o.wheelTravel[ae]=Math.max(-.96,o.wheelTravel[ae]-.62*be),o.heaveVel-=5.8*be*(t*60),o.rollVel+=se*1.35*be*(t*60),o.pitchVel-=$*.9*be*(t*60),ae<2&&n.isHuman&&(n.angularVel+=se*.55*be*t),c.hood==="loose"&&(o.hoodVel+=2.2*be),Math.random()<.25&&r.emitSurfaceSpray(q,ue,n.vx*.5,n.vy*.5,n.currentSurface,.55,n.layer),P="pothole",k=Math.max(k,be);else if(L.kind==="bump")o.wheelTravel[ae]=Math.min(.96,o.wheelTravel[ae]+.72*be),o.heaveVel+=7.2*be*(t*60),o.rollVel-=se*1.25*be*(t*60),o.pitchVel+=$*1.05*be*(t*60),v>142&&n.z<=.1&&n.vz<=0&&de>.45&&L.severity>.92&&(n.vz=16+L.severity*9.5,n.z=.55,n.isHuman&&(o.pitchVel+=1.4)),P="bump",k=Math.max(k,be);else{const H=Pe*L.tx+O*L.ty,F=Math.sin(H*1.15);o.wheelTravel[ae]=Math.max(-.85,Math.min(.92,o.wheelTravel[ae]+F*.52*be)),o.heaveVel+=F*5.2*be*(t*60),o.rollVel+=F*se*.65*be*(t*60),n.isHuman&&ae>=2&&o.throttleActive&&v>90&&(n.angularVel+=F*.45*be*t),P="washboard",k=Math.max(k,be*.75)}}}P&&k>.25&&(a.bumpThump.push({kind:P,intensity:k,isHuman:n.isHuman}),n.isHuman&&k>.65&&(a.screenShake=Math.max(a.screenShake,Math.min(1.6,k*1.15))))}if(c.hood==="loose"){const R=Math.min(1.08,Math.max(0,f*f*38e-6)),P=Math.sin(i*22+n.id*2)*Math.min(.18,v*.0014),N=(Math.max(.08,R+P-m*6e-4)-o.hoodAngle)*42-o.hoodVel*6.5;o.hoodVel+=N*t,o.hoodAngle+=o.hoodVel*t,o.hoodAngle<.05?(o.hoodAngle=.05,o.hoodVel=Math.abs(o.hoodVel)*.45):o.hoodAngle>1.18&&(o.hoodAngle=1.18,o.hoodVel=-Math.abs(o.hoodVel)*.35)}else o.hoodAngle*=Math.pow(.8,t*60),o.hoodVel=0;if(c.leftDoor==="loose"){const R=Math.max(0,.22+p*.0085-m*.0015+n.angularVel*.11),k=(Math.min(1.05,R)-o.leftDoorAngle)*34-o.leftDoorVel*5.8;o.leftDoorVel+=k*t,o.leftDoorAngle+=o.leftDoorVel*t,o.leftDoorAngle<.04?(o.leftDoorAngle=.04,o.leftDoorVel=Math.abs(o.leftDoorVel)*.4):o.leftDoorAngle>1.15&&(o.leftDoorAngle=1.15,o.leftDoorVel=-Math.abs(o.leftDoorVel)*.35)}else o.leftDoorAngle*=Math.pow(.8,t*60),o.leftDoorVel=0;if(c.rightDoor==="loose"){const R=Math.max(0,.22-p*.0085-m*.0015-n.angularVel*.11),k=(Math.min(1.05,R)-o.rightDoorAngle)*34-o.rightDoorVel*5.8;o.rightDoorVel+=k*t,o.rightDoorAngle+=o.rightDoorVel*t,o.rightDoorAngle<.04?(o.rightDoorAngle=.04,o.rightDoorVel=Math.abs(o.rightDoorVel)*.4):o.rightDoorAngle>1.15&&(o.rightDoorAngle=1.15,o.rightDoorVel=-Math.abs(o.rightDoorVel)*.35)}else o.rightDoorAngle*=Math.pow(.8,t*60),o.rightDoorVel=0}function Il(n,e){for(let t=0;t<n.length;t++){const i=n[t];if(i.active){if(i.life-=e,i.life<=0){i.active=!1;continue}i.x=Math.max(4,Math.min(ze-4,i.x+i.vx*e)),i.y=Math.max(4,Math.min(Ye-4,i.y+i.vy*e)),i.z+=i.vz*e,i.vz-=215*e,i.rx+=i.vrx*e,i.ry+=i.vry*e,i.rz+=i.vrz*e,i.vx*=Math.pow(.985,e*60),i.vy*=Math.pow(.985,e*60),i.z<=.4&&(i.z=.4,Math.abs(i.vz)>22?(i.vz=-i.vz*.42,i.vx*=.7,i.vy*=.7,i.vrx*=.7,i.vry*=.7,i.vrz*=.7):(i.vz=0,i.vx*=Math.pow(.82,e*60),i.vy*=Math.pow(.82,e*60),i.vrx*=Math.pow(.75,e*60),i.vry*=Math.pow(.75,e*60),i.vrz*=Math.pow(.75,e*60)))}}}function fn(n,e,t,i){const s=Math.max(0,Math.min(ze-1,Math.round(e))),a=Math.max(0,Math.min(Ye-1,Math.round(t)))*ze+s;if(i===1){const o=n.bridgeSurface[a];return o!==S.Wall?{surface:o,nx:n.bridgeNormalX[a]/127,ny:n.bridgeNormalY[a]/127}:{surface:S.Wall,nx:n.bridgeNormalX[a]/127,ny:n.bridgeNormalY[a]/127}}return{surface:n.groundSurface[a],nx:n.groundNormalX[a]/127,ny:n.groundNormalY[a]/127}}function sf(n,e,t,i,s){const r=e.nodes,a=r.length,o=n.lastNodeIdx;let c=o,l=1/0;for(let f=-22;f<=32;f++){const p=(o+f+a)%a,v=n.x-r[p].x,m=n.y-r[p].y,g=v*v+m*m;g<l&&(l=g,c=p)}if(l>7225)for(let f=0;f<a;f++){if((r[f].bridge?1:0)!==n.layer)continue;const p=n.x-r[f].x,v=n.y-r[f].y,m=p*p+v*v;m<l&&(l=m,c=f)}n.lastNodeIdx=c;let h=r[c].bridge;if(!h&&e.bridges.length>0)for(let f=0;f<e.bridges.length;f++){const p=e.bridges[f],v=(c-p.startIdx+a)%a,m=(p.startIdx-c+a)%a,g=(c-p.endIdx+a)%a;if(c>=p.startIdx&&c<=p.endIdx||m<=8||g<=8||v===0){h=!0;break}}n.layer=h?1:0;const d=c/a;if(n.checkpointStage===0&&d>=.2&&d<.45)n.checkpointStage=1;else if(n.checkpointStage===1&&d>=.45&&d<.72)n.checkpointStage=2;else if(n.checkpointStage===2&&d>=.72)n.checkpointStage=3;else if(n.checkpointStage===3&&d<.15&&o>a*.8){const f=Math.max(1,t-n.lapStartTime);n.lastLapTime=f,(n.bestLapTime===null||f<n.bestLapTime)&&(n.bestLapTime=f),n.lapStartTime=t,n.checkpointStage=0,n.lap+=1;const p=!s&&n.lap>on;p&&!n.finished&&(n.finished=!0,n.finishTime=t),i.lapCompleted.push({carId:n.id,lap:s?n.lap:Math.min(n.lap,on),isHuman:n.isHuman,finished:p,lapTime:f})}const u=n.checkpointStage===0&&d>.8?d-1:d;n.totalProgress=n.lap-1+Math.max(-.2,u)}function uh(n,e,t){const i=e.nodes,s=(n.lastNodeIdx-4+i.length)%i.length,r=i[s];n.respawnToX=r.x,n.respawnToY=r.y,n.respawnAngle=Math.atan2(r.ty,r.tx),n.respawnLayer=r.bridge?1:0,t?(n.respawnFromX=n.x,n.respawnFromY=n.y):(n.respawnFromX=n.respawnToX<ze*.5?Math.max(0,n.respawnToX-110):Math.min(ze,n.respawnToX+110),n.respawnFromY=Math.max(16,n.respawnToY-75))}function Qi(n,e,t,i=1,s){n.rollTimer>0||n.crashTimer>0||n.respawnTimer>0||n.invulnTimer>0||(n.rollTimer=.92,n.rollVel=i*(12+Math.random()*3.5),n.pitchVel=(Math.random()-.5)*5,n.vz=Math.max(n.vz,48+Math.random()*18),n.z=Math.max(n.z,2),n.smokeTimer=Math.max(n.smokeTimer,1.5),n.boosting=!1,Us(n,-Math.sin(n.angle)*i,Math.cos(n.angle)*i,62,e,t,s,!0),e.emitCollisionBurst(n.x,n.y,Math.cos(n.angle),Math.sin(n.angle),n.layer,14),t.wallHit.push({carId:n.id,impact:95,isHuman:n.isHuman}),n.isHuman&&(t.screenShake=Math.max(t.screenShake,4.5)))}function Za(n,e,t,i){n.crashTimer>0||n.respawnTimer>0||n.invulnTimer>0||(t.emitExplosion(n.x,n.y,n.layer),n.crashTimer=.45,n.rollTimer=0,n.rollAngle=0,n.pitchAngle=0,n.vx=0,n.vy=0,n.z=0,n.vz=0,n.boosting=!1,uh(n,e,!1),i.crash.push({carId:n.id,isHuman:n.isHuman}),n.isHuman&&(i.screenShake=Math.max(i.screenShake,5.5)))}function ps(n,e,t,i,s,r,a,o=!1,c=1,l=.72,h){if(n.rollTimer>0){n.rollTimer-=s;const _e=n.x,oe=n.y;n.x=Math.max(10,Math.min(ze-10,n.x+n.vx*s)),n.y=Math.max(10,Math.min(Ye-10,n.y+n.vy*s)),n.vx*=Math.pow(.975,s*60),n.vy*=Math.pow(.975,s*60),n.z+=n.vz*s,n.vz-=255*s;const Se=fn(t,_e,oe,n.layer).surface!==S.Wall||fn(t,_e,oe,0).surface!==S.Wall,A=fn(t,n.x,n.y,n.layer),_=A.surface===S.Wall&&fn(t,n.x,n.y,0).surface===S.Wall;if(Se&&_&&n.z<=3.2){let U=A.nx,ie=A.ny;const W=Math.hypot(U,ie);if(W>.1){U/=W,ie/=W,n.x=_e+U*2,n.y=oe+ie*2;const te=n.vx*U+n.vy*ie;te<0&&(n.vx-=1.4*te*U,n.vy-=1.4*te*ie)}}if(n.rollTimer<.28&&!_){const U=Math.round(n.rollAngle/(Math.PI*2))*Math.PI*2;n.rollAngle+=(U-n.rollAngle)*Math.min(1,16*s),n.pitchAngle*=Math.pow(.75,s*60)}else n.rollAngle+=n.rollVel*s,n.pitchAngle+=n.pitchVel*s,n.rollVel*=Math.pow(.975,s*60),n.pitchVel*=Math.pow(.94,s*60);if(n.z<=0)if(n.z=0,Math.abs(n.vz)>20)n.vz=-n.vz*.42,i.emitCollisionBurst(n.x,n.y,Math.cos(n.angle),Math.sin(n.angle),n.layer,7),a.wallHit.push({carId:n.id,impact:44,isHuman:n.isHuman}),n.isHuman&&(a.screenShake=Math.max(a.screenShake,2.4));else{if(n.vz=0,_){const U=Math.round(n.rollAngle/Math.PI)*Math.PI;n.rollAngle+=(U-n.rollAngle)*Math.min(1,10*s)}n.pitchAngle*=Math.pow(.82,s*60)}Math.random()<.22&&i.emitHitSmoke(n.x,n.y,n.vx,n.vy,n.layer,!1),n.rollTimer<=0&&(fn(t,n.x,n.y,n.layer).surface===S.Wall&&fn(t,n.x,n.y,0).surface===S.Wall?(uh(n,t,!0),n.respawnTimer=1.15,a.crash.push({carId:n.id,isHuman:n.isHuman})):(n.rollAngle=0,n.rollVel=0,n.pitchAngle=0,n.pitchVel=0,n.z=0,n.vz=0,n.airborneOffTrack=!1,n.invulnTimer=.85));return}if(n.crashTimer>0){n.crashTimer-=s,n.crashTimer<=0&&(n.respawnTimer=1.1);return}if(n.respawnTimer>0){n.respawnTimer-=s;const oe=1-Math.max(0,n.respawnTimer)/1.15;if(oe<.25){const Se=oe/.25;n.x=n.respawnFromX,n.y=n.respawnFromY,n.z=Se*26,n.rollAngle*=1-Se*.6,n.pitchAngle*=1-Se*.6}else if(oe<.8){const Se=(oe-.25)/.55,A=Se*Se*(3-2*Se);n.x=n.respawnFromX+(n.respawnToX-n.respawnFromX)*A,n.y=n.respawnFromY+(n.respawnToY-n.respawnFromY)*A,n.z=26,n.angle=n.respawnAngle,n.layer=n.respawnLayer,n.rollAngle*=.82,n.pitchAngle*=.82}else{const Se=(oe-.8)/.2;n.x=n.respawnToX,n.y=n.respawnToY,n.z=(1-Se)*26,n.angle=n.respawnAngle,n.layer=n.respawnLayer,n.rollAngle=0,n.pitchAngle=0}n.respawnTimer<=0&&(n.x=n.respawnToX,n.y=n.respawnToY,n.prevX=n.x,n.prevY=n.y,n.prevZ=0,n.prevAngle=n.angle,n.vx=0,n.vy=0,n.z=0,n.vz=0,n.rollAngle=0,n.rollVel=0,n.pitchAngle=0,n.pitchVel=0,n.airborneOffTrack=!1,n.invulnTimer=1.25,dh(n));return}if(n.invulnTimer>0&&(n.invulnTimer=Math.max(0,n.invulnTimer-s)),n.damage.repairFlashTimer>0&&(n.damage.repairFlashTimer=Math.max(0,n.damage.repairFlashTimer-s)),n.damage.fireTimer>0){n.damage.fireTimer-=s;const _e=n.x+Math.cos(n.angle)*4.2,oe=n.y+Math.sin(n.angle)*4.2;if(Math.random()<.75&&i.emitBackfirePop(_e,oe,n.angle+Math.PI,n.vx*.4,n.vy*.4,n.layer),Math.random()<.45&&i.emitHitSmoke(_e,oe,n.vx,n.vy,n.layer,!0),n.damage.fireTimer<=0){Za(n,t,i,a);return}}n.honkTimer>0&&(n.honkTimer=Math.max(0,n.honkTimer-s)),n.honkCooldown>0&&(n.honkCooldown=Math.max(0,n.honkCooldown-s));const d=n.damage.health<42;if(n.smokeTimer>0||d){n.smokeTimer>0&&(n.smokeTimer=Math.max(0,n.smokeTimer-s));const _e=n.damage.health<22?.28:n.smokeTimer>1?.2:.11;if(Math.random()<_e){const oe=n.x+Math.cos(n.angle)*3.8,Se=n.y+Math.sin(n.angle)*3.8;i.emitHitSmoke(oe,Se,n.vx,n.vy,n.layer,n.damage.health<26||n.smokeTimer>1.3)}}let u=fn(t,n.x,n.y,n.layer);if(u.surface===S.Wall){const _e=t.nodes[n.lastNodeIdx],oe=t.nodes[(n.lastNodeIdx-8+t.nodes.length)%t.nodes.length].bridge,Se=t.nodes[(n.lastNodeIdx+8)%t.nodes.length].bridge;if(!_e.bridge||_e.bridge!==oe||_e.bridge!==Se){const A=fn(t,n.x,n.y,n.layer===1?0:1);A.surface!==S.Wall&&(u=A)}}const f=u.surface;f!==S.Wall&&(n.currentSurface=f);const p=n.powerUps;p.starTimer>0&&(p.starTimer=Math.max(0,p.starTimer-s)),p.shieldTimer>0&&(p.shieldTimer=Math.max(0,p.shieldTimer-s)),p.megaBoostTimer>0&&(p.megaBoostTimer=Math.max(0,p.megaBoostTimer-s)),p.empSlowTimer>0&&(p.empSlowTimer=Math.max(0,p.empSlowTimer-s)),p.frozenTimer>0&&(p.frozenTimer=Math.max(0,p.frozenTimer-s)),p.statusTimer>0&&(p.statusTimer=Math.max(0,p.statusTimer-s),p.statusTimer<=0&&(p.statusBadge="")),p.magnetTimer>0&&(p.magnetTimer=Math.max(0,p.magnetTimer-s),p.magnetTimer<=0&&(p.magnetTargetId=-1));let v=!1;if(p.antigravTimer>0){if(p.antigravTimer=Math.max(0,p.antigravTimer-s),f===S.Wall||f===S.OffTrack){p.antigravTimer=0,n.vz=Math.min(n.vz,-58);for(let oe=0;oe<12;oe++){const Se=oe/12*Math.PI*2;i.spawn(n.x,n.y,Math.cos(Se)*44,Math.sin(Se)*44,.3,2.5,"#22d3ee",n.layer)}a.antigravDrop.push({carId:n.id,isHuman:n.isHuman&&!n.isRemoteHuman})}else if(p.antigravTimer>0){v=!0;const oe=11.5+Math.sin(r*6.5+n.id)*.55;n.vz=(oe-n.z)*14,n.z=Math.max(0,n.z+n.vz*s),n.suspension.noseStandAngle*=Math.exp(-12*s),n.suspension.noseStandVel=0,Math.random()<.55&&i.spawn(n.x+(Math.random()-.5)*6,n.y+(Math.random()-.5)*6,-n.vx*.15+(Math.random()-.5)*20,-n.vy*.15+(Math.random()-.5)*20,.22,2.2,Math.random()<.5?"#22d3ee":"#e0f2fe",n.layer)}}if(p.starTimer>0&&Math.random()<.75){const _e=["#facc15","#ff453a","#38bdf8","#4ade80","#f472b6"];i.spawn(n.x+(Math.random()-.5)*8,n.y+(Math.random()-.5)*8,-n.vx*.2+(Math.random()-.5)*32,-n.vy*.2+(Math.random()-.5)*32,.28,2.6,_e[Math.floor(Math.random()*_e.length)],n.layer)}else p.empSlowTimer>0&&Math.random()<.5?i.spawn(n.x+(Math.random()-.5)*8,n.y+(Math.random()-.5)*8,(Math.random()-.5)*45,(Math.random()-.5)*45,.16,2.3,"#fde047",n.layer):p.frozenTimer>0&&Math.random()<.55&&i.spawn(n.x+(Math.random()-.5)*8,n.y+(Math.random()-.5)*8,(Math.random()-.5)*24,(Math.random()-.5)*24,.28,2.3,"#bfdbfe",n.layer);const m=n.upgrades.tires,g=n.upgrades.suspension,M=n.upgrades.turbo,b=n.upgrades.topSpeed,x=n.isHuman?1:Math.max(.8,Math.min(1.65,n.aiPaceMult||1)),E=!n.isHuman&&x>1.08,T=n.damage.health<45?.94+n.damage.health/45*.06:1,y=(p.starTimer>0?1.32:1)*(p.megaBoostTimer>0?1.24:1)*(v?1.12:1)*(p.empSlowTimer>0?.58:1),w=(p.starTimer>0?1.45:1)*(p.megaBoostTimer>0?1.55:1)*(v?1.18:1)*(p.empSlowTimer>0?.55:1),D=(182+b*9)*c*x*T*y,R=(210+M*18)*l*w*(n.isHuman?1:1+Math.max(0,x-1)*1.45),P=250*Math.max(.85,c),k=(4.15+m*.14)*(c<.95?.98:1)*(p.frozenTimer>0?.65:1),N=Pn[n.currentSurface],L=m*.006;let V=Math.max(.88,N.lateralRetention-L);p.frozenTimer>0&&(V=.99);let Y=N.accelMult,G=N.maxSpeedMult,ae=N.linearDrag;if(v||p.starTimer>0||p.megaBoostTimer>0)Y=Math.max(Y,1.02),G=Math.max(G,1.02),ae=Math.max(ae,.993);else if(n.currentSurface===S.Mud||n.currentSurface===S.Water){const _e=g*.04+(E?.16:0);Y=Math.min(.98,N.accelMult+_e),G=Math.min(.97,N.maxSpeedMult+_e),ae=Math.min(.99,N.linearDrag+g*.004+(E?.012:0))}const $=!v&&n.z>.5,se=v||!$&&n.suspension.rearGrounded;n.suspension.throttleActive=!!(e.up||n.boosting);const q=Math.hypot(n.vx,n.vy),ue=Math.cos(n.angle),Pe=Math.sin(n.angle),O=n.vx*ue+n.vy*Pe,K=n.vx*-Pe+n.vy*ue,be=Math.atan2(Math.abs(K),Math.abs(O)+8)*(180/Math.PI),H=(e.up||n.boosting)&&se,F=n.currentSurface===S.Tarmac?H?9:14:n.currentSurface===S.WetTarmac?H?6:10:H?5:8,j=(e.left||e.right)&&!$&&n.spinTimer<=0,re=!!(e.down&&j&&se&&O>55),Ie=se&&q>38&&(be>F||n.handbraking||re);if(n.isHuman){if(re)V=Math.min(.992,V+.048);else if(j&&H&&q>34){const _e=Math.min(1,(q-34)/85),oe=n.boosting?.068:.048;V=Math.min(.991,V+oe*_e)}else if(j&&q>46){const _e=Math.min(1,(q-46)/95);V=Math.min(.982,V+.022*_e)}if(Ie){const _e=Math.min(1,(be-F)/26);V=Math.min(.992,V+(H?.032:.008)*_e)}}else E&&(V=Math.min(V,.86));n.handbraking=e.handbrake&&!$&&n.spinTimer<=0,n.handbraking&&(V=Math.min(.992,V+.065),ae*=.994);const ye=(e.boost||p.megaBoostTimer>0)&&!$&&n.spinTimer<=0;if(p.megaBoostTimer>0)n.boosting=!0,n.turboEnergy=100;else if(ye&&(n.boosting?n.turboEnergy>.5:n.turboEnergy>=50))n.boosting=!0,n.turboEnergy=Math.max(0,n.turboEnergy-46*s),n.turboCooldown=1.2,n.turboEnergy<=0&&(n.boosting=!1);else if(n.boosting=!1,n.turboCooldown>0)n.turboCooldown=Math.max(0,n.turboCooldown-s);else if(n.turboEnergy<100){const _e=n.driftIntensity>.22?1.75:1,oe=(6.5+M*.85)*_e;n.turboEnergy=Math.min(100,n.turboEnergy+oe*s)}const Q=1-Math.exp(-12*s);n.effectiveLateralRetention+=(V-n.effectiveLateralRetention)*Q,n.effectiveDrag+=(ae-n.effectiveDrag)*Q,n.effectiveAccel+=(Y-n.effectiveAccel)*Q,n.effectiveMaxSpeed+=(G-n.effectiveMaxSpeed)*Q,n.effectiveSteer+=(N.steerMult-n.effectiveSteer)*Q,!$&&!v&&n.currentSurface===S.Oil&&n.spinTimer<=0&&p.starTimer<=0&&Math.hypot(n.vx,n.vy)>45&&(p.shieldTimer>0?(p.shieldTimer=0,a.powerUpHit.push({carId:n.id,attackerId:-1,kind:"oil_drop",blocked:!0,isHuman:n.isHuman&&!n.isRemoteHuman})):(n.spinTimer=.58,n.angularVel=(Math.random()<.5?1:-1)*11.5,a.oilSpin.push({carId:n.id,isHuman:n.isHuman})));let X=!1;if(n.vz<=0&&n.currentSurface===S.Ramp){const _e=Math.hypot(n.vx,n.vy);for(const oe of t.ramps){const Se=n.x-oe.x,A=n.y-oe.y,_=Se*oe.tx+A*oe.ty,U=Math.abs(-Se*oe.ty+A*oe.tx);if(Math.abs(_)<=oe.halfLen+3&&U<=oe.halfWidth+2&&(_e>5?(n.vx*oe.tx+n.vy*oe.ty)/_e:1)>.35){X=!0;const W=Math.max(0,Math.min(1,(_+oe.halfLen)/(oe.halfLen*2)));n.z=Math.max(n.z,W*5.5),_>oe.halfLen*.45&&_e>36*c&&(n.vz=oe.launchVz*.78*Math.min(1.15,_e/(120*c))*(1+g*.02),n.z=Math.max(n.z,5.5),X=!1,a.rampLaunch.push({carId:n.id,isHuman:n.isHuman}));break}}}const le=Math.cos(n.angle),ve=Math.sin(n.angle),xe=-ve,Be=le;let we=n.vx*le+n.vy*ve,Re=n.vx*xe+n.vy*Be;const De=!v&&(n.vz>0||!X&&n.z>.5);if(n.spinTimer>0)n.spinTimer-=s,n.angle+=n.angularVel*s,n.vx*=.985,n.vy*=.985;else if(De){const _e=(e.right?1:0)-(e.left?1:0);if(_e!==0&&(n.angle+=_e*k*.28*s),e.down?n.suspension.noseStandVel-=1.8*s:e.up&&(n.suspension.noseStandVel+=.65*s),n.z+=n.vz*s,n.vz-=240*s,n.z<=0){const oe=Math.abs(n.vz),Se=Math.hypot(n.vx,n.vy);if(n.z=0,fn(t,n.x,n.y,n.layer).surface===S.Wall&&fn(t,n.x,n.y,0).surface===S.Wall){n.vz=0,n.airborneOffTrack=!1,Qi(n,i,a,Math.random()<.5?1:-1,h);return}if(n.isHuman&&oe>58&&Se>75&&n.invulnTimer<=0){const U=Math.cos(n.angle),ie=Math.sin(n.angle),W=n.vx*-ie+n.vy*U,te=n.vx*U+n.vy*ie;if(Math.atan2(Math.abs(W),Math.abs(te)+5)>.72){n.vz=0,Qi(n,i,a,Math.sign(W)||1,h);return}}if(n.suspension.heaveVel-=Math.min(36,oe*.54),n.suspension.pitchVel-=Math.min(3.8,oe*.048),Se>105*c&&oe>28){const U=Math.min(1.2,(Se-95*c)/(72*c)),ie=(2.6+U*3.8)*Math.min(1.35,oe/48)*(n.isHuman?1:.65);if(n.suspension.noseStandVel-=ie,n.suspension.noseStandAngle=Math.min(n.suspension.noseStandAngle,-.18-U*.22),Se>135*c){const W=n.x+Math.cos(n.angle)*5.5,te=n.y+Math.sin(n.angle)*5.5;i.emitSparks(W,te,-Math.cos(n.angle),-Math.sin(n.angle),n.layer,7)}}oe>34?(n.vz=oe*.44,n.z=.65,n.vx*=.965,n.vy*=.965):n.vz=0,i.emitSurfaceSpray(n.x,n.y,n.vx,n.vy,n.currentSurface,1,n.layer),n.isHuman&&(a.screenShake=Math.max(a.screenShake,Math.min(4.2,1.8+oe*.035))),n.airborneOffTrack=!1}}else{!X&&!v&&n.z>0&&(n.z=Math.max(0,n.z-40*s));const _e=(e.right?1:0)-(e.left?1:0),oe=Math.hypot(n.vx,n.vy),Se=Math.min(1,oe/20)*(.48+.52*n.effectiveSteer)*(se?1:.55),A=we<-10?-1:1,_=_e!==0&&Math.abs(Re)>10&&Math.sign(_e)!==Math.sign(Re),U=n.isHuman&&re&&!_?1.32:n.isHuman&&H&&!_&&oe>40?n.boosting?1.48:n.currentSurface===S.Tarmac?1.24:1.38:1,W=n.isHuman&&!n.handbraking&&be>=28&&be<=48&&!_?.78:1,te=(n.handbraking?1.56:Ie&&!_&&n.isHuman?Math.max(1.32,U):U)*W;if(_e!==0){const Ne=_e*k*Se*te*A;n.angularVel+=(Ne-n.angularVel)*Math.min(1,34*s)}else n.angularVel*=Math.exp(-52*s),Math.abs(n.angularVel)<.08&&(n.angularVel=0);if(n.isHuman&&H&&_e!==0&&!_&&oe>42){const Ne=n.currentSurface===S.Tarmac?.55:1,at=_e*(n.boosting?2.6:1.45)*Ne*s;n.angularVel+=at}if(n.angle+=n.angularVel*s,n.isHuman&&!n.handbraking&&oe>42){const Ne=Math.atan2(n.vy,n.vx);let at=n.angle-Ne;for(;at>Math.PI;)at-=Math.PI*2;for(;at<-Math.PI;)at+=Math.PI*2;const Tt=H?1.06:.9;Math.abs(at)>Tt&&(n.angle=Ne+Math.sign(at)*Tt,n.angularVel*=.45)}const ge=Math.cos(n.angle),ee=Math.sin(n.angle),ne=-ee,Ee=ge;we=n.vx*ge+n.vy*ee,Re=n.vx*ne+n.vy*Ee;const B=n.layer===0?Ns(t.def.biome,n.x,n.y,n.angle):{forwardSlope:0,crestCurvature:0},he=n.boosting?1.3:1,ce=n.boosting?1.85:1,Le=Math.max(-.08,Math.min(.12,-B.forwardSlope*.35)),Ce=D*n.effectiveMaxSpeed*he*(1+Le);if(e.up||n.boosting)if(se){const Ne=Math.max(0,Math.min(1,we/Math.max(1,Ce))),at=n.boosting?1.25-Ne*.25:1.08-Ne*.34,Tt=R*n.effectiveAccel*ce*at;we+=Tt*s}else we*=Math.pow(.988,s*60);else e.down&&(we>8?(we-=P*s,se||(n.suspension.noseStandVel-=2.2*s)):se&&(we-=R*.58*s));if(n.layer===0&&Math.abs(B.forwardSlope)>.005&&(we-=B.forwardSlope*96*s),n.layer===0&&!X&&n.vz<=0&&n.z<=.1&&B.crestCurvature>.0023&&we>138*c){const Ne=we*we*B.crestCurvature;Ne>46&&(n.vz=Math.min(50,Math.max(24,(Ne-34)*.48)),n.z=.8,n.vz>=30&&a.rampLaunch.push({carId:n.id,isHuman:n.isHuman}))}const ke=s*60,je=n.handbraking?1:_e===0?.968:_?.992:1,ht=n.currentSurface===S.Mud||n.currentSurface===S.Water,Fe=e.up||n.boosting?1-(1-n.effectiveDrag)*(ht?.55:.22):n.effectiveDrag,nt=Ie&&H?.45:1,ct=_e!==0&&!n.boosting&&!E?1-Math.min(.0082,(Math.abs(n.angularVel)*.0014+n.driftIntensity*.003)*nt):1;if(we*=Math.pow(Fe*ct,ke),Re*=Math.pow(n.effectiveLateralRetention*je,ke),n.boosting){const Ne=n.x-ge*6.5,at=n.y-ee*6.5;i.emitTurboFlame(Ne,at,n.angle,n.vx,n.vy,n.layer)}else if(we>88&&(n.handbraking||e.down||!e.up&&n.driftIntensity>.35)&&Math.random()<.055){const Ne=n.x-ge*6.5,at=n.y-ee*6.5;i.emitBackfirePop(Ne,at,n.angle,n.vx,n.vy,n.layer),a.backfire.push({carId:n.id,isHuman:n.isHuman})}if(we>Ce&&(we+=(Ce-we)*Math.min(1,8*s)),we<-44&&(we=-44),n.vx=ge*we+ne*Re,n.vy=ee*we+Ee*Re,(e.up||n.boosting)&&se&&!n.handbraking&&we>32&&Math.abs(Re)>10){const Ne=Math.hypot(n.vx,n.vy),at=n.currentSurface===S.Tarmac?2.25:n.currentSurface===S.Snow?1.15:1.85,Tt=Math.min(.15,at*s),xn=n.vx/(Ne||1),ds=n.vy/(Ne||1),Ui=xn+(ge-xn)*Tt,Ks=ds+(ee-ds)*Tt,us=Math.hypot(Ui,Ks)||1;n.vx=Ui/us*Ne,n.vy=Ks/us*Ne}}const $e=n.x,z=n.y;n.x+=n.vx*s,n.y+=n.vy*s,n.x=Math.max(8,Math.min(ze-8,n.x)),n.y=Math.max(8,Math.min(Ye-8,n.y));const tt=fn(t,n.x,n.y,n.layer);let Ge=tt.surface===S.Wall;if(Ge&&n.z>3.2)n.airborneOffTrack=!0,Ge=!1;else if(Ge){const _e=t.nodes[n.lastNodeIdx],oe=t.nodes[(n.lastNodeIdx-8+t.nodes.length)%t.nodes.length].bridge,Se=t.nodes[(n.lastNodeIdx+8)%t.nodes.length].bridge;(n.layer===1&&!_e.bridge||_e.bridge!==oe||_e.bridge!==Se)&&fn(t,n.x,n.y,n.layer===1?0:1).surface!==S.Wall&&(Ge=!1)}if(Ge){if(n.airborneOffTrack){n.airborneOffTrack=!1,Qi(n,i,a,Math.random()<.5?1:-1,h);return}let _e=tt.nx,oe=tt.ny;const Se=Math.hypot(_e,oe);if(Se<.1){const U=t.nodes[n.lastNodeIdx],ie=U.x-n.x,W=U.y-n.y,te=Math.hypot(ie,W)||1;_e=ie/te,oe=W/te}else _e/=Se,oe/=Se;n.x=$e+_e*2.2,n.y=z+oe*2.2;const A=n.vx*_e+n.vy*oe,_=Math.max(0,-A);if(A<0){const U=Math.abs(-Math.sin(n.angle)*_e+Math.cos(n.angle)*oe),ie=(n.isHuman?76:112)*Math.max(1,c);if(_>ie&&U>.65&&n.invulnTimer<=0&&!De){const Ee=-Math.sin(n.angle)*_e+Math.cos(n.angle)*oe>=0?1:-1;n.vx-=1.25*A*_e,n.vy-=1.25*A*oe,n.vx*=.72,n.vy*=.72,Qi(n,i,a,Ee,h);return}const W=118*Math.max(1,c);if(_>W&&n.invulnTimer<=0&&!De){Us(n,-_e,-oe,_,i,a,h,!1),Za(n,t,i,a);return}const te=Math.hypot(n.vx,n.vy)||1,ge=Math.min(1,_/te),ee=.34;n.vx-=(1+ee)*A*_e,n.vy-=(1+ee)*A*oe;const ne=.97-ge*.19;n.vx*=ne,n.vy*=ne,_>18&&(Us(n,-_e,-oe,_,i,a,h,!1),i.emitSparks(n.x-_e*4,n.y-oe*4,_e,oe,n.layer,_>55?11:5),_>52&&(n.smokeTimer=Math.max(n.smokeTimer,1.8)),a.wallHit.push({carId:n.id,impact:_,isHuman:n.isHuman}),n.isHuman&&_>42&&(a.screenShake=Math.max(a.screenShake,Math.min(4,_/25))))}}const Ke=Math.abs(Re),Te=Math.hypot(n.vx,n.vy);if(n.driftIntensity=se?Math.min(1,Ke/44):0,se&&Te>20){const _e=Math.cos(n.angle),oe=Math.sin(n.angle),Se=n.x-_e*5.2,A=n.y-oe*5.2,_=Se-oe*3.1,U=A+_e*3.1,ie=Se+oe*3.1,W=A-_e*3.1,te=n.currentSurface===S.Mud||n.currentSurface===S.Snow||n.currentSurface===S.Gravel;if(n.driftIntensity>.22||n.handbraking||te&&Te>36){const ee=Math.max(n.driftIntensity,te?.45:0);i.stampTireTracks(_,U,ie,W,n.currentSurface,ee,n.layer)}const ge=n.currentSurface===S.Water?.52:n.currentSurface===S.Mud?.36:n.currentSurface===S.Gravel?.16+n.driftIntensity*.32:n.currentSurface===S.Snow?.16+n.driftIntensity*.3:n.driftIntensity>.38?.28:0;Math.random()<ge&&i.emitSurfaceSpray(Se,A,n.vx,n.vy,n.currentSurface,n.driftIntensity,n.layer)}nf(n,t,s,r,$,i,a),sf(n,t,r,a,o)}function kl(n,e,t,i,s){for(let a=0;a<n.length;a++){const o=n[a];if(!(o.crashTimer>0||o.respawnTimer>0))for(let c=a+1;c<n.length;c++){const l=n[c];if(l.crashTimer>0||l.respawnTimer>0||o.layer!==l.layer||Math.abs(o.z-l.z)>7)continue;const h=l.x-o.x,d=l.y-o.y,u=Math.hypot(h,d);if(u>.01&&u<12.2){const f=h/u,p=d/u,v=(12.2-u)*.65+.8;o.x-=f*v,o.y-=p*v,l.x+=f*v,l.y+=p*v;const m=l.vx-o.vx,g=l.vy-o.vy,M=m*f+g*p,b=(o.x+l.x)*.5,x=(o.y+l.y)*.5;if(o.powerUps.starTimer>0&&l.powerUps.starTimer<=0){const se=l.spinTimer<.55;l.vx+=f*165,l.vy+=p*165,l.vz=Math.max(l.vz,92),l.z=Math.max(l.z,2),l.spinTimer=Math.max(l.spinTimer,.95),l.angularVel=(Math.random()<.5?1:-1)*11,t.emitExplosion(b,x,o.layer),se&&i.powerUpHit.push({carId:l.id,attackerId:o.id,kind:"nitro_star",blocked:!1,isHuman:l.isHuman&&!l.isRemoteHuman});continue}else if(l.powerUps.starTimer>0&&o.powerUps.starTimer<=0){const se=o.spinTimer<.55;o.vx-=f*165,o.vy-=p*165,o.vz=Math.max(o.vz,92),o.z=Math.max(o.z,2),o.spinTimer=Math.max(o.spinTimer,.95),o.angularVel=(Math.random()<.5?1:-1)*11,t.emitExplosion(b,x,l.layer),se&&i.powerUpHit.push({carId:o.id,attackerId:l.id,kind:"nitro_star",blocked:!1,isHuman:o.isHuman&&!o.isRemoteHuman});continue}const E=Math.max(0,-M),T=Math.hypot(o.vx,o.vy),y=Math.hypot(l.vx,l.vy),w=o.boosting||l.boosting?1.35:1,D=Math.max(48,(E*1.45+30)*w);o.vx-=f*D*(o.boosting&&!l.boosting?.55:1),o.vy-=p*D*(o.boosting&&!l.boosting?.55:1),l.vx+=f*D*(l.boosting&&!o.boosting?.55:1),l.vy+=p*D*(l.boosting&&!o.boosting?.55:1);const R=(-Math.sin(o.angle)*f+Math.cos(o.angle)*p)*(2.2+E*.03),P=(-Math.sin(l.angle)*-f+Math.cos(l.angle)*-p)*(2.2+E*.03);o.angularVel+=Math.max(-5.5,Math.min(5.5,R)),l.angularVel+=Math.max(-5.5,Math.min(5.5,P));const k=(o.x+l.x)*.5,N=(o.y+l.y)*.5,L=Math.min(24,12+Math.floor(E/10));t.emitCollisionBurst(k,N,f,p,o.layer,L);const V=Math.max(24,E+(o.boosting||l.boosting?26:0));Us(o,f,p,V*(o.boosting&&!l.boosting?.55:1),t,i,s,!1),Us(l,-f,-p,V*(l.boosting&&!o.boosting?.55:1),t,i,s,!1);const Y=1.2+Math.min(1.2,E/45);o.smokeTimer=Math.max(o.smokeTimer,Y),l.smokeTimer=Math.max(l.smokeTimer,Y);const G=o.isHuman&&!o.isRemoteHuman||l.isHuman&&!l.isRemoteHuman;i.carBump.push({impact:Math.max(32,E),involvesHuman:G,carA:o.id,carB:l.id,nx:f,ny:p,impulse:D,torqueA:Math.max(-5.5,Math.min(5.5,R)),torqueB:Math.max(-5.5,Math.min(5.5,P)),takedown:(o.boosting||l.boosting)&&E>46}),G&&(i.screenShake=Math.max(i.screenShake,Math.min(5.5,2.2+E/26)));const ae=(se,q,ue,Pe)=>{const O=Math.cos(se.angle),de=-Math.sin(se.angle),be=O,H=q*de+ue*be,F=Math.abs(H)>.08?Math.sign(H):Math.random()<.5?1:-1,j=(38+Math.min(55,Pe*.65))*F;se.vx+=de*j,se.vy+=be*j,se.angularVel+=F*(4.5+Math.min(4.5,Pe*.04)),se.effectiveLateralRetention=.992,se.isHuman||(se.aiMistakeKind="wiggle",se.aiMistakeTimer=.75+Math.min(.55,Pe*.005),se.aiMistakeDir=F)},$=(se,q,ue,Pe,O)=>{if(q.invulnTimer>0)return;if(ue*Math.cos(q.angle)+Pe*Math.sin(q.angle)>.52){ae(q,ue,Pe,E+(se.boosting?35:0));return}se.boosting&&!q.boosting&&O>130?E>95?(Za(q,e,t,i),se.turboEnergy=Math.min(100,se.turboEnergy+30)):E>52?(Qi(q,t,i,Math.random()<.5?1:-1,s),se.turboEnergy=Math.min(100,se.turboEnergy+25)):ae(q,ue,Pe,E+40):E>98&&q.rollTimer<=0&&Qi(q,t,i,Math.random()<.5?1:-1,s)};o.boosting&&!l.boosting?$(o,l,f,p,T):l.boosting&&!o.boosting?$(l,o,-f,-p,y):T>=y&&E>24?$(o,l,f,p,T):E>24&&$(l,o,-f,-p,y)}}}}function Nl(n,e,t,i,s){for(let r=0;r<n.length;r++){const a=n[r];if(!a.intact){a.flying&&(a.x+=a.vx*i,a.y+=a.vy*i,a.z+=a.vz*i,a.vz-=210*i,a.rot+=a.vRot*i,a.vx*=.98,a.vy*=.98,a.z<=0&&(a.z=0,Math.abs(a.vz)>28?(a.vz=-a.vz*.42,a.vx*=.72,a.vy*=.72):(a.vz=0,a.vx*=.85,a.vy*=.85,a.vRot*=.85,Math.hypot(a.vx,a.vy)<4&&(a.flying=!1)))),a.respawnTimer-=i,a.respawnTimer<=0&&(a.x=a.homeX,a.y=a.homeY,a.z=0,a.vx=0,a.vy=0,a.vz=0,a.rot=0,a.vRot=0,a.intact=!0,a.flying=!1);continue}const o=a.kind==="haybale"?10.5:8.5;for(let c=0;c<e.length;c++){const l=e[c];if(l.crashTimer>0||l.respawnTimer>0||l.layer!==a.layer||l.z>5)continue;const h=a.x-l.x,d=a.y-l.y;if(h*h+d*d<o*o){a.intact=!1,a.respawnTimer=18;const u=Math.hypot(l.vx,l.vy);if(a.kind==="cone"){a.flying=!0;const f=Math.max(65,u*1.35),p=Math.atan2(d,h)+(Math.random()-.5)*.5;a.vx=Math.cos(p)*f,a.vy=Math.sin(p)*f,a.vz=68+Math.random()*52,a.vRot=(Math.random()<.5?1:-1)*(10+Math.random()*8),t.emitSparks(a.x,a.y,Math.cos(p),Math.sin(p),a.layer,3)}else a.flying=!1,t.emitHayBurst(a.x,a.y,l.vx,l.vy,a.layer),l.vx*=.88,l.vy*=.88,l.isHuman&&(s.screenShake=Math.max(s.screenShake,2));s.propHit.push({kind:a.kind,involvesHuman:l.isHuman});break}}}}function Ul(n,e,t,i){for(const s of n){if(s.spinPhase+=t*5.2,!s.active){s.respawnTimer-=t,s.respawnTimer<=0&&(s.active=!0);continue}for(const r of e){if(r.crashTimer>0||r.respawnTimer>0||r.layer!==s.layer)continue;if(Math.hypot(r.x-s.x,r.y-s.y)<11){s.active=!1,s.respawnTimer=14,r.wrenches+=1,r.stageWrenches+=1,tf(r),i.wrenchPicked.push({carId:r.id,isHuman:r.isHuman});break}}}}function Fl(n,e,t,i,s,r){if(!n.active)return;n.phase+=s*11;const a=e.nodes;n.nodeIdx=(n.nodeIdx-s*13+a.length)%a.length;const o=Math.floor(n.nodeIdx)%a.length,c=a[o],l=Math.sin(n.phase*.32)*c.halfWidth*.55,h=c.x+c.nx*l,d=c.y+c.ny*l;if(n.x+=(h-n.x)*Math.min(1,5*s),n.y+=(d-n.y)*Math.min(1,5*s),Math.random()<.65){const u=n.phase;i.spawn(n.x+Math.cos(u)*6,n.y+Math.sin(u)*6,-Math.sin(u)*28,Math.cos(u)*28,.32,2,Math.random()<.5?"#e8c496":"#c28b59",0)}for(const u of t){if(u.crashTimer>0||u.respawnTimer>0||u.invulnTimer>0||u.z>5)continue;if(Math.hypot(u.x-n.x,u.y-n.y)<13&&u.spinTimer<=0){u.spinTimer=.52,u.invulnTimer=1.6,u.angularVel=12;const p=Math.atan2(u.y-n.y,u.x-n.x);u.vx+=Math.cos(p)*44,u.vy+=Math.sin(p)*44,r.oilSpin.push({carId:u.id,isHuman:u.isHuman}),u.isHuman&&(r.screenShake=Math.max(r.screenShake,3.5))}}}function er(n){for(;n>Math.PI;)n-=Math.PI*2;for(;n<-Math.PI;)n+=Math.PI*2;return n}function tr(n,e,t,i,s,r,a=1,o){const c=t.nodes,l=c.length,h=Math.hypot(n.vx,n.vy),d=c[n.lastNodeIdx];if(n.aiOffsetTimer-=s,n.aiOffsetTimer<=0&&(n.aiOffsetTimer=1.3+Math.random()*1.4,n.aiTargetOffset=(Math.random()-.5)*.6),h<14&&n.crashTimer<=0&&n.respawnTimer<=0&&n.spinTimer<=0&&n.rollTimer<=0?n.aiStuckTimer+=s:n.aiStuckTimer=Math.max(0,n.aiStuckTimer-s*3),n.aiStuckTimer>.45){const ye=c[(n.lastNodeIdx+8)%l],Q=Math.atan2(ye.y-n.y,ye.x-n.x),X=er(Q-n.angle);return n.aiStuckTimer>1.05&&(n.aiStuckTimer=0),Math.abs(X)<1&&h>4?{left:X<-.06,right:X>.06,up:!0,down:!1,handbrake:!1,boost:!1,powerUp:!1}:{left:X>0,right:X<0,up:!1,down:!0,handbrake:!1,boost:!1,powerUp:!1}}let u=0,f=0,p=0,v=!1;for(let ye=4;ye<=18;ye++){const Q=c[(n.lastNodeIdx+ye)%l];Math.abs(Q.curvature)>Math.abs(u)&&(u=Q.curvature)}for(let ye=16;ye<=34;ye++){const Q=c[(n.lastNodeIdx+ye)%l];Math.abs(Q.curvature)>Math.abs(f)&&(f=Q.curvature,p=Q.curvature),(Q.surface===S.Snow||Q.surface===S.WetTarmac)&&(v=!0)}let m=-99;for(const ye of e)ye.isHuman&&ye.totalProgress>m&&(m=ye.totalProgress);const g=[.015,.012,-.008,-.025][n.id%4]??0;let M=n.aiSkill,b=!1,x=!1;if(m>-50){const ye=n.totalProgress-(m+g);if(ye>.035){b=!0;const Q=Math.min(.16,(ye-.035)*.65);M=Math.max(.86,n.aiSkill*(1-Q))}else if(ye<-.012){x=!0;const Q=-ye-.012,X=Math.min(.62,.12+Q*2.8);M=Math.min(1.62,Math.max(n.aiSkill,1.04)+X)}else M=Math.max(n.aiSkill,1.05)}if(n.aiPaceMult+=(M-n.aiPaceMult)*Math.min(1,7*s),n.aiMistakeTimer>0)n.aiMistakeTimer-=s,n.aiMistakeTimer<=0&&(n.aiMistakeKind="none");else if(h>95&&b&&!x){const ye=.045*(Math.abs(u)>.35?1.5:.4);Math.random()<ye*s&&(n.aiMistakeKind=Math.random()<.7?"wide":"lift",n.aiMistakeTimer=.45+Math.random()*.3,n.aiMistakeDir=u>=0?-1:1)}let E=n.aiTargetOffset*.22;Math.abs(u)>.24?E=u>0?.26:-.26:Math.abs(f)>.28&&(E=p>0?-.2:.2),n.aiMistakeKind==="wide"&&(E=n.aiMistakeDir*.34);const T=Math.cos(n.angle),y=Math.sin(n.angle);for(const ye of e){if(ye.id===n.id||ye.layer!==n.layer||ye.crashTimer>0||ye.respawnTimer>0)continue;const Q=ye.x-n.x,X=ye.y-n.y,le=Math.hypot(Q,X);if(le<78&&le>2){const ve=Q*T+X*y,xe=Q*-y+X*T;if(ve>8&&Math.abs(xe)<16){E=((ye.x-d.x)*d.nx+(ye.y-d.y)*d.ny)/Math.max(1,d.halfWidth)>.05?-.34:.34;break}}}const w=Math.min(1,Math.max(Math.abs(u),Math.abs(f)*.7)/.55),D=Math.max(8,Math.min(24,Math.round(8+h/12)));let R=Math.max(7,Math.round(D*(1-w*.52)));const P=((n.x-d.x)*d.nx+(n.y-d.y)*d.ny)/Math.max(1,d.halfWidth),k=n.vx*d.nx+n.vy*d.ny,N=P+k*.3/Math.max(1,d.halfWidth);(Math.abs(N)>.42||Math.abs(P)>.44)&&(E=(N>=0?-1:1)*.24,R=Math.min(R,8));const L=c[(n.lastNodeIdx+R)%l];if(o&&o.active&&n.layer===0&&Math.hypot(o.x-n.x,o.y-n.y)<72&&(E=(o.x-L.x)*L.nx+(o.y-L.y)*L.ny>=0?-.38:.38),n.aiMistakeKind==="none"&&Math.abs(P)<.42)for(const ye of i){if(!ye.active||ye.layer!==n.layer)continue;if(Math.hypot(ye.x-L.x,ye.y-L.y)<L.halfWidth*.55){const X=(ye.x-L.x)*L.nx+(ye.y-L.y)*L.ny;E=Math.max(-.34,Math.min(.34,X/L.halfWidth));break}}const V=L.x+L.nx*E*L.halfWidth,Y=L.y+L.ny*E*L.halfWidth;fn(t,V,Y,L.bridge?1:0).surface===S.Oil&&(E=E>=0?-.36:.36),E=Math.max(-.38,Math.min(.38,E));const ae=L.x+L.nx*E*L.halfWidth,$=L.y+L.ny*E*L.halfWidth,se=h>28?Math.atan2(n.vy,n.vx):n.angle,q=er(n.angle+er(se-n.angle)*.42),ue=Math.atan2($-n.y,ae-n.x),Pe=er(ue-q),O=Math.max(Math.abs(u),Math.abs(f)*.8),K=v?.9:1,de=Math.min(1.04,a),be=O>.3?215/(1+(O-.26)*1.45)*K*(x?1.12:1)*de:999,H=Math.min(be,(188+n.upgrades.topSpeed*9)*n.effectiveMaxSpeed*n.aiPaceMult*a),F=n.aiMistakeKind==="lift"||h>be*1.12&&O>.42||Math.abs(Pe)>1.25,j=Math.abs(u)>.56&&Math.abs(Pe)>.55&&h>92*a&&n.currentSurface!==S.Snow,re=!F&&(Math.abs(Pe)<1.05||h<52*a)&&h<H,Ie=re&&!b&&O<.2&&Math.abs(Pe)<.22&&h>75*a&&(n.boosting?n.turboEnergy>5:n.turboEnergy>=(x?50:62));return{left:Pe<-.065,right:Pe>.065,up:re,down:F&&h>58,handbrake:j,boost:Ie,powerUp:!1}}const ms=420;class rf{constructor(){I(this,"particles",[]);I(this,"weatherDrops",[]);I(this,"decalGroundCanvas");I(this,"decalGroundCtx");I(this,"decalBridgeCanvas");I(this,"decalBridgeCtx");I(this,"cursor",0);I(this,"weatherKind","clear");for(let e=0;e<ms;e++)this.particles.push({active:!1,x:0,y:0,vx:0,vy:0,life:0,maxLife:1,size:2,color:"#ffffff",layer:0,gravity:0,soft:!1});this.decalGroundCanvas=document.createElement("canvas"),this.decalGroundCanvas.width=ze,this.decalGroundCanvas.height=Ye,this.decalGroundCtx=this.decalGroundCanvas.getContext("2d"),this.decalBridgeCanvas=document.createElement("canvas"),this.decalBridgeCanvas.width=ze,this.decalBridgeCanvas.height=Ye,this.decalBridgeCtx=this.decalBridgeCanvas.getContext("2d")}reset(e){for(let i=0;i<ms;i++)this.particles[i].active=!1;this.decalGroundCtx.clearRect(0,0,ze,Ye),this.decalBridgeCtx.clearRect(0,0,ze,Ye),this.weatherKind=e,this.weatherDrops.length=0;const t=e==="rain"?75:e==="snow"?60:e==="petals"?46:e==="ash"?44:e==="dust"?28:0;for(let i=0;i<t;i++)this.weatherDrops.push({x:Math.random()*Pt,y:Xt+Math.random()*(wn-Xt),vx:e==="rain"?-46:e==="snow"?-14+Math.random()*10:e==="petals"?24+Math.random()*18:e==="ash"?18+Math.random()*16:38+Math.random()*20,vy:e==="rain"?175+Math.random()*55:e==="snow"?26+Math.random()*18:e==="petals"?18+Math.random()*14:e==="ash"?-14-Math.random()*12:6+Math.random()*8,len:e==="rain"?6+Math.random()*4:e==="snow"?2:3,color:e==="rain"?"rgba(176, 220, 255, 0.55)":e==="snow"?"rgba(245, 252, 255, 0.8)":e==="petals"?"rgba(255, 182, 213, 0.82)":e==="ash"?i%3===0?"rgba(255, 130, 42, 0.85)":"rgba(195, 175, 165, 0.5)":"rgba(224, 178, 120, 0.35)"})}spawn(e,t,i,s,r,a,o,c=0,l=0,h=!1){const d=this.particles[this.cursor];this.cursor=(this.cursor+1)%ms,d.active=!0,d.x=e,d.y=t,d.vx=i,d.vy=s,d.life=r,d.maxLife=r,d.size=a,d.color=o,d.layer=c,d.gravity=l,d.soft=h}emitSurfaceSpray(e,t,i,s,r,a,o){const c=Pn[r];if(r===S.Wall)return;const l=r===S.Water?2:1,h=r===S.Tarmac||r===S.WetTarmac||r===S.Gravel||r===S.Snow;for(let d=0;d<l;d++){const u=(Math.random()-.5)*38,f=(Math.random()-.5)*38,p=Math.random()<.55?c.particleColor:c.particleAltColor,v=r===S.Mud||r===S.Water?2:a>.75?2.4:1.8,m=r===S.Water?.2+Math.random()*.12:.22+Math.random()*.16;this.spawn(e+(Math.random()-.5)*4,t+(Math.random()-.5)*4,-i*.2+u,-s*.2+f,m,v,p,o,0,h)}}emitSparks(e,t,i,s,r,a=6){for(let o=0;o<a;o++){const c=Math.atan2(s,i)+(Math.random()-.5)*2.2,l=42+Math.random()*105,h=o%3===0?"#ffffff":o%3===1?"#fff282":"#ff7b29";this.spawn(e+(Math.random()-.5)*3,t+(Math.random()-.5)*3,Math.cos(c)*l,Math.sin(c)*l,.18+Math.random()*.2,o%4===0?3:2,h,r)}}emitCollisionBurst(e,t,i,s,r,a=14){this.emitSparks(e,t,i,s,r,Math.ceil(a*.55)),this.emitSparks(e,t,-i,-s,r,Math.floor(a*.45));for(let o=0;o<3;o++){const c=Math.random()*Math.PI*2,l=12+Math.random()*24;this.spawn(e+(Math.random()-.5)*4,t+(Math.random()-.5)*4,Math.cos(c)*l,Math.sin(c)*l-6,.28+Math.random()*.18,2.4,o%2===0?"#cfd6e0":"#8e98a8",r,-10,!0)}}emitHitSmoke(e,t,i,s,r,a=!1){const o=a?["#788294","#9aa4b5","#c8d0de"]:["#9ea8b8","#c6d0de","#e0e6f0"];this.spawn(e+(Math.random()-.5)*3,t+(Math.random()-.5)*3,-i*.1+(Math.random()-.5)*14,-s*.1-8+(Math.random()-.5)*10,.3+Math.random()*.2,a?2.5:2,o[Math.floor(Math.random()*o.length)],r,-8,!0)}emitTurboFlame(e,t,i,s,r,a){const o=-Math.cos(i),c=-Math.sin(i),l=["#7cf6ff","#fff282","#ff8c24","#ff431a"];for(let h=0;h<2;h++){const d=l[Math.floor(Math.random()*l.length)];this.spawn(e+(Math.random()-.5)*3,t+(Math.random()-.5)*3,s*.2+o*(55+Math.random()*45)+(Math.random()-.5)*18,r*.2+c*(55+Math.random()*45)+(Math.random()-.5)*18,.13+Math.random()*.09,Math.random()<.5?3:2,d,a)}}emitExplosion(e,t,i){const s=["#ffffff","#fff59d","#ffca28","#ff7043","#d84315","#37474f","#1c222b"];for(let r=0;r<42;r++){const a=Math.random()*Math.PI*2,o=28+Math.random()*135;this.spawn(e+(Math.random()-.5)*6,t+(Math.random()-.5)*6,Math.cos(a)*o,Math.sin(a)*o,.35+Math.random()*.45,Math.random()<.5?4:3,s[r%s.length],i)}}emitHayBurst(e,t,i,s,r){const a=["#f5d76e","#e0b342","#c48f2a","#fff0a8"];for(let o=0;o<16;o++){const c=Math.random()*Math.PI*2,l=30+Math.random()*85;this.spawn(e+(Math.random()-.5)*6,t+(Math.random()-.5)*6,i*.35+Math.cos(c)*l,s*.35+Math.sin(c)*l,.35+Math.random()*.35,Math.random()<.5?3:2,a[o%a.length],r)}}emitBackfirePop(e,t,i,s,r,a){const o=-Math.cos(i),c=-Math.sin(i),l=["#ffffff","#ffe566","#ff7a1f"];for(let h=0;h<5;h++)this.spawn(e,t,s*.15+o*(50+Math.random()*55)+(Math.random()-.5)*20,r*.15+c*(50+Math.random()*55)+(Math.random()-.5)*20,.12+Math.random()*.08,h===0?4:2,l[h%l.length],a)}stampTireTracks(e,t,i,s,r,a,o){const c=Pn[r];if(c.skidAlpha<=0||a<=.05)return;const l=o===1?this.decalBridgeCtx:this.decalGroundCtx;l.save(),l.globalAlpha=Math.min(.6,c.skidAlpha*a),l.fillStyle=c.skidColor;const h=r===S.Mud?2:1.5;l.fillRect(Math.round(e),Math.round(t),h,h),l.fillRect(Math.round(i),Math.round(s),h,h),l.restore()}update(e){for(let t=0;t<ms;t++){const i=this.particles[t];if(i.active){if(i.life-=e,i.life<=0){i.active=!1;continue}i.x+=i.vx*e,i.y+=i.vy*e,i.vx*=.94,i.vy*=.94,i.vy+=i.gravity*e}}if(this.weatherKind!=="clear")for(let t=0;t<this.weatherDrops.length;t++){const i=this.weatherDrops[t];i.x+=i.vx*e,i.y+=i.vy*e,i.y>=wn&&(i.y=Xt+1,i.x=Math.random()*Pt),i.x<0&&(i.x+=Pt),i.x>=Pt&&(i.x-=Pt)}}render(e,t){for(let i=0;i<ms;i++){const s=this.particles[i];if(!s.active||s.layer!==t)continue;const r=Math.max(0,Math.min(1,s.life/s.maxLife))*(s.soft?.36:.92);e.globalAlpha=r,e.fillStyle=s.color,e.fillRect(Math.round(s.x-s.size*.5),Math.round(s.y-s.size*.5),s.size,s.size)}e.globalAlpha=1}renderWeather(e){if(this.weatherKind!=="clear")for(let t=0;t<this.weatherDrops.length;t++){const i=this.weatherDrops[t];e.fillStyle=i.color,this.weatherKind==="rain"?(e.strokeStyle=i.color,e.lineWidth=1,e.beginPath(),e.moveTo(Math.round(i.x),Math.round(i.y)),e.lineTo(Math.round(i.x-2),Math.round(i.y+i.len)),e.stroke()):e.fillRect(Math.round(i.x),Math.round(i.y),i.len,i.len)}}}let gs=1;function Yo(n,e,t,i){const s=n.nodes,r=s.length;for(let l=0;l<28;l++){const h=16+Math.floor(Math.random()*Math.max(1,r-32)),d=s[h%r],u=(Math.random()*2-1)*.56,f=d.x+d.nx*u*d.halfWidth,p=d.y+d.ny*u*d.halfWidth;let v=!1;for(const m of e)if(!(m===i||!m.active)&&Math.hypot(m.x-f,m.y-p)<72){v=!0;break}if(!v){for(const m of t)if(Math.hypot(m.x-f,m.y-p)<55){v=!0;break}if(!v)return{x:f,y:p,layer:d.bridge?1:0}}}const a=16+Math.floor(Math.random()*Math.max(1,r-32)),o=s[a%r],c=(Math.random()*2-1)*.5;return{x:o.x+o.nx*c*o.halfWidth,y:o.y+o.ny*c*o.halfWidth,layer:o.bridge?1:0}}function af(n){if(n.nodes.length<20)return[];const t=[],i=8;for(let s=0;s<i;s++){const r=Yo(n,t,[]);t.push({x:r.x,y:r.y,layer:r.layer,active:!0,respawnTimer:0,spinPhase:Math.random()*Math.PI*2})}return t}function Bl(n,e,t){for(const i of n){if(t.some(a=>Math.hypot(a.x-i.x,a.y-i.y)<75))continue;const r=Yo(e,n,t,i);i.x=r.x,i.y=r.y,i.layer=r.layer,i.active=!0,i.respawnTimer=0}}function of(n,e){let t=1;for(const i of e)i.id!==n.id&&i.totalProgress>n.totalProgress&&t++;return t}function Ol(n,e,t,i,s,r){for(let a=0;a<n.length;a++){const o=n[a];if(o.spinPhase+=s*3.8,!o.active){if(o.respawnTimer-=s,o.respawnTimer<=0){const c=Yo(t,n,e,o);o.x=c.x,o.y=c.y,o.layer=c.layer,o.active=!0}continue}for(const c of e){if(c.crashTimer>0||c.respawnTimer>0||c.layer!==o.layer||c.z>16)continue;if(Math.hypot(c.x-o.x,c.y-o.y)<14.5){o.active=!1,o.respawnTimer=7.5;const h=of(c,e),d=ef(h,e.length,c.powerUps.held);c.powerUps.held=d,c.isHuman||(c.powerUps.aiUseDelay=1.6+Math.random()*2.6);const u=Ei[d];for(let f=0;f<14;f++){const p=f/14*Math.PI*2,v=32+Math.random()*58;i.spawn(o.x,o.y,Math.cos(p)*v,Math.sin(p)*v,.35+Math.random()*.2,2.6,f%2===0?u.color:"#ffffff",o.layer)}r.powerUpPicked.push({carId:c.id,kind:d,isHuman:c.isHuman&&!c.isRemoteHuman});break}}}}function Hl(n,e){let t=null,i=1/0,s=null,r=1/0;for(const a of e){if(a.id===n.id||a.crashTimer>0||a.respawnTimer>0)continue;const o=a.totalProgress-n.totalProgress;o>.002&&o<i&&(i=o,t=a);const c=Math.hypot(a.x-n.x,a.y-n.y);c<r&&(r=c,s=a)}return t??s}function As(n,e,t,i=-1,s="shield"){if(n.powerUps.starTimer>0)return!0;if(n.powerUps.shieldTimer>0){n.powerUps.shieldTimer=0;for(let r=0;r<18;r++){const a=r/18*Math.PI*2,o=48+Math.random()*65;e.spawn(n.x,n.y,Math.cos(a)*o,Math.sin(a)*o,.35,2.8,r%2===0?"#67e8f9":"#ffffff",n.layer)}return t.powerUpHit.push({carId:n.id,attackerId:i,kind:s,blocked:!0,isHuman:n.isHuman&&!n.isRemoteHuman}),!0}return!1}function Fi(n,e,t,i,s,r){const a=r??n.powerUps.held;if(!a||n.crashTimer>0||n.respawnTimer>0)return null;r||(n.powerUps.held=null);const o=Math.cos(n.angle),c=Math.sin(n.angle),l=n.isHuman&&!n.isRemoteHuman;let h,d;switch(a){case"oil_drop":{t.push({id:gs++,kind:"oil",ownerId:n.id,x:n.x-o*14,y:n.y-c*14,z:0,vx:0,vy:0,angle:n.angle,layer:n.layer,radius:13,maxRadius:13,life:20,maxLife:20,armTimer:.45,targetCarId:-1});for(let u=0;u<10;u++)i.spawn(n.x-o*12,n.y-c*12,-o*25+(Math.random()-.5)*35,-c*25+(Math.random()-.5)*35,.35,2.6,u%2===0?"#1e1b2e":"#7c3aed",n.layer);break}case"antigrav":{n.powerUps.antigravTimer=6.5,n.z=Math.max(n.z,2.2),n.vz=Math.max(n.vz,58);for(let u=0;u<18;u++){const f=u/18*Math.PI*2;i.spawn(n.x+Math.cos(f)*6,n.y+Math.sin(f)*6,Math.cos(f)*42,Math.sin(f)*42,.42,2.6,u%2===0?"#22d3ee":"#e0f2fe",n.layer)}break}case"rocket":{const u=Hl(n,e);h=u?u.id:-1;const f=Math.max(290,Math.hypot(n.vx,n.vy)+120);t.push({id:gs++,kind:"rocket",ownerId:n.id,x:n.x+o*13,y:n.y+c*13,z:Math.max(2.5,n.z+2.5),vx:o*f,vy:c*f,angle:n.angle,layer:n.layer,radius:9.5,maxRadius:9.5,life:6.5,maxLife:6.5,armTimer:.14,targetCarId:u?u.id:-1}),i.emitBackfirePop(n.x+o*11,n.y+c*11,n.angle+Math.PI,n.vx,n.vy,n.layer);break}case"nitro_star":{n.powerUps.starTimer=6,n.powerUps.empSlowTimer=0,n.powerUps.frozenTimer=0,n.spinTimer=0,n.vx+=o*65,n.vy+=c*65;for(let u=0;u<20;u++){const f=u/20*Math.PI*2,p=["#facc15","#ff453a","#38bdf8","#4ade80","#f472b6"];i.spawn(n.x,n.y,Math.cos(f)*65,Math.sin(f)*65,.4,3,p[u%p.length],n.layer)}break}case"mine":{t.push({id:gs++,kind:"mine",ownerId:n.id,x:n.x-o*15,y:n.y-c*15,z:0,vx:0,vy:0,angle:0,layer:n.layer,radius:12.5,maxRadius:12.5,life:24,maxLife:24,armTimer:.55,targetCarId:-1});break}case"emp_shock":{let u=0;for(const f of e)if(f.id!==n.id&&!(f.crashTimer>0||f.respawnTimer>0)&&!As(f,i,s,n.id,"emp_shock")){f.powerUps.empSlowTimer=4.2,f.vx*=.62,f.vy*=.62,f.angularVel+=(Math.random()<.5?1:-1)*4.2,f.spinTimer=Math.max(f.spinTimer,.45),u++;for(let p=0;p<16;p++){const v=p/16*Math.PI*2;i.spawn(f.x,f.y,Math.cos(v)*58,Math.sin(v)*58,.38,2.8,p%2===0?"#fde047":"#ffffff",f.layer)}s.powerUpHit.push({carId:f.id,attackerId:n.id,kind:"emp_shock",blocked:!1,isHuman:f.isHuman&&!f.isRemoteHuman})}d=u,s.screenShake=Math.max(s.screenShake,4.2);break}case"shockwave":{t.push({id:gs++,kind:"shockwave",ownerId:n.id,x:n.x,y:n.y,z:n.z+1.5,vx:0,vy:0,angle:0,layer:n.layer,radius:10,maxRadius:72,life:.48,maxLife:.48,armTimer:0,targetCarId:-1,hitCarIds:[]}),s.screenShake=Math.max(s.screenShake,l?4.8:2);break}case"mega_boost":{n.turboEnergy=100,n.turboCooldown=0,n.powerUps.megaBoostTimer=3.6,n.powerUps.empSlowTimer=0,n.vx+=o*105,n.vy+=c*105,i.emitTurboFlame(n.x-o*8,n.y-c*8,n.angle,n.vx,n.vy,n.layer);break}case"spring_jump":{n.z=Math.max(n.z,2.5),n.vz=158,n.vx+=o*48,n.vy+=c*48;for(let u=0;u<14;u++){const f=u/14*Math.PI*2;i.spawn(n.x,n.y,Math.cos(f)*44,Math.sin(f)*44,.35,2.6,u%2===0?"#4ade80":"#dcfce7",n.layer)}s.rampLaunch.push({carId:n.id,isHuman:l});break}case"shield":{n.powerUps.shieldTimer=9,n.powerUps.empSlowTimer=0,n.powerUps.frozenTimer=0;break}case"ice_freeze":{const u=Math.max(255,Math.hypot(n.vx,n.vy)+110);t.push({id:gs++,kind:"ice_wave",ownerId:n.id,x:n.x+o*13,y:n.y+c*13,z:n.z+2,vx:o*u,vy:c*u,angle:n.angle,layer:n.layer,radius:13.5,maxRadius:13.5,life:3.4,maxLife:3.4,armTimer:.12,targetCarId:-1});break}case"swap_warp":{const u=Hl(n,e);h=u?u.id:-1,n.powerUps.magnetTimer=2.6,n.powerUps.magnetTargetId=u?u.id:-1,n.vx+=o*72,n.vy+=c*72;break}}return s.powerUpUsed.push({carId:n.id,kind:a,isHuman:l,targetCarId:h,hitCount:d}),a}function zl(n,e,t,i,s,r){for(const c of e)if(c.powerUps.magnetTimer>0&&c.powerUps.magnetTargetId>=0){const l=e.find(h=>h.id===c.powerUps.magnetTargetId);if(l&&l.crashTimer<=0&&l.respawnTimer<=0){const h=l.x-c.x,d=l.y-c.y,u=Math.hypot(h,d);if(u>14&&u<520){const f=h/u,p=d/u;if(c.vx+=f*185*s,c.vy+=p*185*s,l.powerUps.starTimer<=0&&l.powerUps.shieldTimer<=0&&(l.vx*=Math.pow(.992,s*60),l.vy*=Math.pow(.992,s*60)),Math.random()<.7){const v=Math.random();i.spawn(c.x+h*v,c.y+d*v,(Math.random()-.5)*18,(Math.random()-.5)*18,.18,2.2,Math.random()<.5?"#c084fc":"#ffffff",c.layer)}}}}const a=t.nodes,o=a.length;for(let c=n.length-1;c>=0;c--){const l=n[c];if(l.life-=s,l.armTimer>0&&(l.armTimer=Math.max(0,l.armTimer-s)),l.life<=0){n.splice(c,1);continue}if(l.kind==="shockwave"){const h=e[l.ownerId];h&&(l.x=h.x,l.y=h.y,l.z=h.z+1.5,l.layer=h.layer);const d=1-l.life/l.maxLife;l.radius=10+(l.maxRadius-10)*d;for(let u=n.length-1;u>=0;u--){if(u===c)continue;const f=n[u];f.kind!=="shockwave"&&Math.hypot(f.x-l.x,f.y-l.y)<=l.radius&&(i.emitSparks(f.x,f.y,0,-1,f.layer,8),n.splice(u,1),u<c&&c--)}l.hitCarIds||(l.hitCarIds=[]);for(const u of e){if(u.id===l.ownerId||u.crashTimer>0||u.respawnTimer>0||l.hitCarIds.includes(u.id))continue;const f=u.x-l.x,p=u.y-l.y,v=Math.hypot(f,p);if(v>.1&&v<=l.radius&&Math.abs(v-l.radius)<16){if(l.hitCarIds.push(u.id),As(u,i,r,l.ownerId,"shockwave"))continue;const m=f/v,g=p/v;u.vx+=m*135,u.vy+=g*135,u.vz=Math.max(u.vz,55),u.angularVel+=(Math.random()<.5?1:-1)*7.5,u.spinTimer=Math.max(u.spinTimer,.7),i.emitCollisionBurst(u.x,u.y,m,g,u.layer,12),r.powerUpHit.push({carId:u.id,attackerId:l.ownerId,kind:"shockwave",blocked:!1,isHuman:u.isHuman&&!u.isRemoteHuman})}}continue}if(l.kind==="rocket"){let h=l.targetCarId>=0?e.find(u=>u.id===l.targetCarId):void 0;if(!h||h.crashTimer>0||h.respawnTimer>0){let u=1/0;for(const f of e){if(f.id===l.ownerId||f.crashTimer>0||f.respawnTimer>0)continue;const p=Math.hypot(f.x-l.x,f.y-l.y);p<u&&(u=p,h=f)}l.targetCarId=h?h.id:-1}const d=295;if(h){const u=h.x-l.x,f=h.y-l.y;let v=Math.atan2(f,u)-l.angle;for(;v>Math.PI;)v-=Math.PI*2;for(;v<-Math.PI;)v+=Math.PI*2;l.angle+=Math.max(-5.8*s,Math.min(5.8*s,v)),l.layer=h.layer,l.z+=(h.z+2.2-l.z)*Math.min(1,7*s)}else if(o>0){let u=0,f=1/0;for(let g=0;g<o;g+=4){const M=Math.hypot(a[g].x-l.x,a[g].y-l.y);M<f&&(f=M,u=g)}const p=a[(u+10)%o];let m=Math.atan2(p.y-l.y,p.x-l.x)-l.angle;for(;m>Math.PI;)m-=Math.PI*2;for(;m<-Math.PI;)m+=Math.PI*2;l.angle+=Math.max(-4.5*s,Math.min(4.5*s,m))}l.vx=Math.cos(l.angle)*d,l.vy=Math.sin(l.angle)*d,l.x+=l.vx*s,l.y+=l.vy*s,Math.random()<.85&&i.spawn(l.x-Math.cos(l.angle)*5,l.y-Math.sin(l.angle)*5,-l.vx*.1+(Math.random()-.5)*18,-l.vy*.1+(Math.random()-.5)*18,.22,2.6,Math.random()<.5?"#ff5722":"#fde047",l.layer)}l.kind==="ice_wave"&&(l.x+=l.vx*s,l.y+=l.vy*s,Math.random()<.85&&i.spawn(l.x+(Math.random()-.5)*8,l.y+(Math.random()-.5)*8,(Math.random()-.5)*20,(Math.random()-.5)*20,.28,2.5,Math.random()<.5?"#93c5fd":"#ffffff",l.layer));for(const h of e){if(h.crashTimer>0||h.respawnTimer>0||h.id===l.ownerId&&l.armTimer>0||h.layer!==l.layer||(l.kind==="oil"||l.kind==="mine")&&h.z>4.2||l.kind==="rocket"&&Math.abs(h.z-l.z)>16||Math.hypot(h.x-l.x,h.y-l.y)>l.radius+5.5)continue;const u=h.isHuman&&!h.isRemoteHuman;if(l.kind==="oil"){if(h.spinTimer>.25)continue;if(As(h,i,r,l.ownerId,"oil_drop")){n.splice(c,1);break}h.spinTimer=1.05,h.angularVel=(Math.random()<.5?1:-1)*11.5,h.vx*=.82,h.vy*=.82,r.oilSpin.push({carId:h.id,isHuman:u}),r.powerUpHit.push({carId:h.id,attackerId:l.ownerId,kind:"oil_drop",blocked:!1,isHuman:u}),n.splice(c,1);break}if(l.kind==="mine"||l.kind==="rocket"){i.emitExplosion(l.x,l.y,l.layer);const f=l.kind==="mine"?"mine":"rocket";As(h,i,r,l.ownerId,f)||(h.vx*=.35,h.vy*=.35,h.vz=105,h.z=Math.max(h.z,2),h.rollTimer=.85,h.rollVel=(Math.random()<.5?1:-1)*10.5,h.spinTimer=.9,h.angularVel=(Math.random()<.5?1:-1)*9,h.damage.health=Math.max(15,h.damage.health-22),h.smokeTimer=Math.max(h.smokeTimer,2.5),u&&(r.screenShake=Math.max(r.screenShake,7.5)),r.powerUpHit.push({carId:h.id,attackerId:l.ownerId,kind:f,blocked:!1,isHuman:u})),n.splice(c,1);break}if(l.kind==="ice_wave"){if(!As(h,i,r,l.ownerId,"ice_freeze")){h.powerUps.frozenTimer=4.5,h.angularVel+=(Math.random()<.5?1:-1)*5.2;for(let f=0;f<14;f++){const p=f/14*Math.PI*2;i.spawn(h.x,h.y,Math.cos(p)*45,Math.sin(p)*45,.35,2.8,"#bfdbfe",h.layer)}r.powerUpHit.push({carId:h.id,attackerId:l.ownerId,kind:"ice_freeze",blocked:!1,isHuman:u})}n.splice(c,1);break}}}}class lf{constructor(e){I(this,"keys",new Set);I(this,"onGlobalKey");I(this,"handleKeyDown",e=>{var s;const t=(s=e.target)==null?void 0:s.tagName;if(t==="INPUT"||t==="TEXTAREA")return;["ArrowUp","ArrowDown","ArrowLeft","ArrowRight","Space","Tab"].includes(e.code)&&e.preventDefault(),!e.repeat&&this.onGlobalKey&&this.onGlobalKey(e.code),this.keys.add(e.code)});I(this,"handleKeyUp",e=>{this.keys.delete(e.code)});I(this,"handleBlur",()=>{this.keys.clear()});this.onGlobalKey=e,window.addEventListener("keydown",this.handleKeyDown,{passive:!1}),window.addEventListener("keyup",this.handleKeyUp),window.addEventListener("blur",this.handleBlur)}readGamepad(e){var f,p,v,m,g,M,b,x,E,T,y,w;const t={left:!1,right:!1,up:!1,down:!1,handbrake:!1,boost:!1,powerUp:!1};if(typeof navigator>"u"||!navigator.getGamepads)return t;const s=navigator.getGamepads()[e];if(!s)return t;const r=s.axes[0]??0,a=r<-.25||!!((f=s.buttons[14])!=null&&f.pressed),o=r>.25||!!((p=s.buttons[15])!=null&&p.pressed),c=!!((v=s.buttons[0])!=null&&v.pressed)||!!((m=s.buttons[7])!=null&&m.pressed)||!!((g=s.buttons[12])!=null&&g.pressed),l=!!((M=s.buttons[1])!=null&&M.pressed)||!!((b=s.buttons[6])!=null&&b.pressed)||!!((x=s.buttons[13])!=null&&x.pressed),h=!!((E=s.buttons[4])!=null&&E.pressed),d=!!((T=s.buttons[3])!=null&&T.pressed)||!!((y=s.buttons[5])!=null&&y.pressed),u=!!((w=s.buttons[2])!=null&&w.pressed);return{left:a,right:o,up:c,down:l,handbrake:h,boost:d,powerUp:u}}getPlayerInput(e,t){const i=this.readGamepad(e);return t===1&&e===0?{left:this.keys.has("KeyA")||this.keys.has("ArrowLeft")||i.left,right:this.keys.has("KeyD")||this.keys.has("ArrowRight")||i.right,up:this.keys.has("KeyW")||this.keys.has("ArrowUp")||i.up,down:this.keys.has("KeyS")||this.keys.has("ArrowDown")||i.down,handbrake:this.keys.has("KeyC")||this.keys.has("ControlLeft")||this.keys.has("KeyX")||i.handbrake,boost:this.keys.has("ShiftLeft")||this.keys.has("ShiftRight")||this.keys.has("KeyF")||i.boost,powerUp:this.keys.has("Space")||i.powerUp}:e===0?{left:this.keys.has("KeyA")||i.left,right:this.keys.has("KeyD")||i.right,up:this.keys.has("KeyW")||i.up,down:this.keys.has("KeyS")||i.down,handbrake:this.keys.has("KeyC")||this.keys.has("ControlLeft")||i.handbrake,boost:this.keys.has("ShiftLeft")||this.keys.has("KeyF")||i.boost,powerUp:this.keys.has("Space")||i.powerUp}:{left:this.keys.has("ArrowLeft")||i.left,right:this.keys.has("ArrowRight")||i.right,up:this.keys.has("ArrowUp")||i.up,down:this.keys.has("ArrowDown")||i.down,handbrake:this.keys.has("ControlRight")||this.keys.has("Comma")||i.handbrake,boost:this.keys.has("ShiftRight")||this.keys.has("Period")||i.boost,powerUp:this.keys.has("Enter")||this.keys.has("Slash")||i.powerUp}}getDroneControls(){var o,c,l,h,d,u;let e=0,t=0,i=0,s=0,r=0;(this.keys.has("KeyW")||this.keys.has("ArrowUp"))&&(e+=1),(this.keys.has("KeyS")||this.keys.has("ArrowDown"))&&(e-=1),(this.keys.has("KeyD")||this.keys.has("ArrowRight"))&&(t+=1),(this.keys.has("KeyA")||this.keys.has("ArrowLeft"))&&(t-=1),(this.keys.has("Space")||this.keys.has("KeyE"))&&(i+=1),(this.keys.has("KeyC")||this.keys.has("KeyQ")||this.keys.has("ControlLeft"))&&(i-=1),this.keys.has("KeyL")&&(s+=1.9),this.keys.has("KeyJ")&&(s-=1.9),this.keys.has("KeyI")&&(r+=1.4),this.keys.has("KeyK")&&(r-=1.4);let a=this.keys.has("ShiftLeft")||this.keys.has("ShiftRight");if(typeof navigator<"u"&&navigator.getGamepads){const f=navigator.getGamepads()[0];if(f){const p=f.axes[0]??0,v=f.axes[1]??0,m=f.axes[2]??0,g=f.axes[3]??0;Math.abs(p)>.18&&(t+=p),Math.abs(v)>.18&&(e-=v),Math.abs(m)>.18&&(s+=m*2.4),Math.abs(g)>.18&&(r-=g*1.6),((o=f.buttons[7])!=null&&o.pressed||(c=f.buttons[0])!=null&&c.pressed)&&(i+=1),((l=f.buttons[6])!=null&&l.pressed||(h=f.buttons[1])!=null&&h.pressed)&&(i-=1),((d=f.buttons[4])!=null&&d.pressed||(u=f.buttons[5])!=null&&u.pressed)&&(a=!0)}}return{forward:Math.max(-1,Math.min(1,e)),strafe:Math.max(-1,Math.min(1,t)),ascend:Math.max(-1,Math.min(1,i)),yawRate:s,pitchRate:r,boost:a}}}const fh=52,ph=1,mh=2,gh=4,vh=8,xh=16,yh=32,Mh=64,Sh=128,_h=256,bh=512,wh=1024,Th=2048,Eh=4096,Ah=8192,Rh=16384,Ch=32768;function cf(n,e,t){const i=new ArrayBuffer(fh),s=new DataView(i);let r=0;n.layer===1&&(r|=ph),n.boosting&&(r|=mh),n.handbraking&&(r|=gh),n.rollTimer>0&&(r|=vh),n.crashTimer>0&&(r|=xh),n.respawnTimer>0&&(r|=yh),n.airborneOffTrack&&(r|=Mh),n.suspension.rearGrounded&&(r|=Sh),n.suspension.throttleActive&&(r|=_h),n.finished&&(r|=bh),n.damage.frontBumper==="detached"&&(r|=wh),n.damage.hood==="detached"&&(r|=Th),n.damage.rearBumper==="detached"&&(r|=Eh),n.damage.spoiler==="detached"&&(r|=Ah),n.damage.leftDoor==="detached"&&(r|=Rh),n.damage.rightDoor==="detached"&&(r|=Ch);const a=n.pitchAngle+n.suspension.noseStandAngle+n.suspension.pitch,o=Math.max(0,Math.min(1023,n.lastNodeIdx|0)),c=Math.max(0,Math.min(15,n.lap|0)),l=o|c<<10;return s.setUint8(0,e&255),s.setUint8(1,n.currentSurface&255),s.setUint16(2,r,!0),s.setUint32(4,Math.max(0,Math.round(t))>>>0,!0),s.setFloat32(8,n.x,!0),s.setFloat32(12,n.y,!0),s.setFloat32(16,n.z,!0),s.setFloat32(20,n.vx,!0),s.setFloat32(24,n.vy,!0),s.setFloat32(28,n.vz,!0),s.setFloat32(32,n.angle,!0),s.setFloat32(36,n.angularVel,!0),s.setFloat32(40,n.rollAngle,!0),s.setFloat32(44,a,!0),s.setUint8(48,Math.max(0,Math.min(255,Math.round(n.driftIntensity*255)))),s.setUint8(49,Math.max(0,Math.min(100,Math.round(n.damage.health)))),s.setUint16(50,l,!0),new Uint8Array(i)}function hf(n){if(n.byteLength<fh)return null;const e=new DataView(n.buffer,n.byteOffset,n.byteLength),t=e.getUint16(50,!0);return{slot:e.getUint8(0),surface:e.getUint8(1),flags:e.getUint16(2,!0),simTimeMs:e.getUint32(4,!0),x:e.getFloat32(8,!0),y:e.getFloat32(12,!0),z:e.getFloat32(16,!0),vx:e.getFloat32(20,!0),vy:e.getFloat32(24,!0),vz:e.getFloat32(28,!0),angle:e.getFloat32(32,!0),angularVel:e.getFloat32(36,!0),rollAngle:e.getFloat32(40,!0),pitchAngle:e.getFloat32(44,!0),driftIntensity:e.getUint8(48)/255,health:e.getUint8(49),lastNodeIdx:t&1023,lap:t>>10&15}}const df=72,uf=.16,ff=10;function Gl(n,e,t){let i=e-n;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return n+i*t}class pf{constructor(){I(this,"streams",new Map)}reset(){this.streams.clear()}clearSlot(e){this.streams.delete(e)}pushPacket(e,t){let i=this.streams.get(e.slot);i||(i=[],this.streams.set(e.slot,i)),!(i.length>0&&e.simTimeMs<i[i.length-1].pkt.simTimeMs-40)&&(i.push({recvMs:t,pkt:e}),i.length>ff&&i.shift())}applyToCar(e,t,i,s,r,a){const o=this.streams.get(t);if(!o||o.length===0)return!1;const c=i-df,l=o[o.length-1];let h=l.pkt.x,d=l.pkt.y,u=l.pkt.z,f=l.pkt.vx,p=l.pkt.vy,v=l.pkt.vz,m=l.pkt.angle,g=l.pkt.angularVel,M=l.pkt.rollAngle,b=l.pkt.pitchAngle,x=l.pkt;if(o.length>=2&&c<=l.recvMs){let R=o.length-2;for(;R>0&&o[R].recvMs>c;)R--;const P=o[R],k=o[R+1],N=Math.max(1,k.recvMs-P.recvMs),L=Math.max(0,Math.min(1,(c-P.recvMs)/N));Math.hypot(k.pkt.x-P.pkt.x,k.pkt.y-P.pkt.y)>95?(h=k.pkt.x,d=k.pkt.y,u=k.pkt.z,m=k.pkt.angle):(h=P.pkt.x+(k.pkt.x-P.pkt.x)*L,d=P.pkt.y+(k.pkt.y-P.pkt.y)*L,u=P.pkt.z+(k.pkt.z-P.pkt.z)*L,m=Gl(P.pkt.angle,k.pkt.angle,L)),f=P.pkt.vx+(k.pkt.vx-P.pkt.vx)*L,p=P.pkt.vy+(k.pkt.vy-P.pkt.vy)*L,v=P.pkt.vz+(k.pkt.vz-P.pkt.vz)*L,g=P.pkt.angularVel+(k.pkt.angularVel-P.pkt.angularVel)*L,M=P.pkt.rollAngle+(k.pkt.rollAngle-P.pkt.rollAngle)*L,b=P.pkt.pitchAngle+(k.pkt.pitchAngle-P.pkt.pitchAngle)*L,x=L>=.5?k.pkt:P.pkt}else{const R=Math.max(0,Math.min(uf,(c-l.recvMs)/1e3));h=l.pkt.x+l.pkt.vx*R,d=l.pkt.y+l.pkt.vy*R,u=Math.max(0,l.pkt.z+l.pkt.vz*R),m=l.pkt.angle+l.pkt.angularVel*R}if(Math.hypot(h-e.x,d-e.y)>70)e.x=h,e.y=d,e.z=u,e.angle=m;else{const R=Math.min(1,s*26);e.x+=(h-e.x)*R,e.y+=(d-e.y)*R,e.z+=(u-e.z)*R,e.angle=Gl(e.angle,m,R)}e.vx=f,e.vy=p,e.vz=v,e.angularVel=g,e.rollAngle=M,e.pitchAngle=b,e.suspension.noseStandAngle=0,e.suspension.pitch=0;const T=x.flags;e.layer=(T&ph)!==0?1:0,e.boosting=(T&mh)!==0,e.handbraking=(T&gh)!==0,e.rollTimer=(T&vh)!==0?.25:0,e.crashTimer=(T&xh)!==0?.3:0,e.respawnTimer=(T&yh)!==0?.3:0,e.airborneOffTrack=(T&Mh)!==0,e.suspension.rearGrounded=(T&Sh)!==0,e.suspension.throttleActive=(T&_h)!==0,(T&bh)!==0&&!e.finished&&(e.finished=!0),e.damage.health=x.health;const y=Math.max(0,Math.min(1,(100-x.health)/100));e.damage.front=Math.max(e.damage.front,y*.85),e.damage.rear=Math.max(e.damage.rear,y*.6),e.damage.frontBumper=(T&wh)!==0?"detached":y>.35?"loose":"intact",e.damage.hood=(T&Th)!==0?"detached":y>.45?"loose":"intact",e.damage.rearBumper=(T&Eh)!==0?"detached":y>.4?"loose":"intact",e.damage.spoiler=(T&Ah)!==0?"detached":y>.5?"loose":"intact",e.damage.leftDoor=(T&Rh)!==0?"detached":y>.5?"loose":"intact",e.damage.rightDoor=(T&Ch)!==0?"detached":y>.5?"loose":"intact",e.currentSurface=x.surface,e.driftIntensity=x.driftIntensity,e.lastNodeIdx=x.lastNodeIdx%Math.max(1,r.nodes.length),x.lap>e.lap&&(e.lap=x.lap);const w=Math.max(1,r.nodes.length);e.totalProgress=e.lap-1+e.lastNodeIdx/w;const D=Math.hypot(f,p);if(e.z<=.6&&e.crashTimer<=0&&e.respawnTimer<=0&&D>28){const R=Math.cos(e.angle),P=Math.sin(e.angle),k=e.x-R*5,N=e.y-P*5,L=Pn[e.currentSurface]??Pn[S.Tarmac];if((e.driftIntensity>.28||e.currentSurface===S.Gravel||e.currentSurface===S.Water||e.currentSurface===S.Mud)&&(Math.random()<(e.driftIntensity>.3?.65:.32)&&a.emitSurfaceSpray(k,N,f,p,e.currentSurface,Math.max(.45,e.driftIntensity),e.layer),e.driftIntensity>.32&&L.skidAlpha>0)){const V=-P*2.6,Y=R*2.6;a.stampTireTracks(k+V,N+Y,k-V,N-Y,e.currentSurface,Math.min(1,e.driftIntensity),e.layer)}e.boosting&&Math.random()<.75&&a.emitTurboFlame(k-R*2.5,N-P*2.5,e.angle,f,p,e.layer)}return!0}}const Ph=new TextEncoder,mf=new TextDecoder;function gf(n){const e=[];let t=n;do{let i=t&127;t>>>=7,t>0&&(i|=128),e.push(i)}while(t>0);return e}function vs(n){const e=Ph.encode(n),t=new Uint8Array(2+e.length);return t[0]=e.length>>8&255,t[1]=e.length&255,t.set(e,2),t}function Lh(n){let e=0;for(const s of n)e+=s.length;const t=new Uint8Array(e);let i=0;for(const s of n)t.set(s,i),i+=s.length;return t}function nr(n,e){let t=0;for(const s of e)t+=s.length;const i=new Uint8Array([n,...gf(t)]);return Lh([i,...e])}class Vl{constructor(e){I(this,"opts");I(this,"ws",null);I(this,"connected",!1);I(this,"closed",!1);I(this,"brokerIdx",0);I(this,"nextPacketId",1);I(this,"keepaliveTimer",null);I(this,"connectTimeoutTimer",null);I(this,"reconnectTimer",null);I(this,"rxBuf",new Uint8Array(0));I(this,"subscriptions",new Set);I(this,"activeBroker","");this.opts=e,this.connectNextBroker()}isConnected(){return this.connected&&this.ws!==null&&this.ws.readyState===WebSocket.OPEN}subscribe(e){this.subscriptions.add(e),this.isConnected()&&this.sendSubscribe(e)}unsubscribe(e){if(this.subscriptions.delete(e),!this.isConnected()||!this.ws)return;const t=this.allocPacketId(),i=nr(162,[new Uint8Array([t>>8&255,t&255]),vs(e)]);try{this.ws.send(i)}catch{}}publish(e,t,i=!1){if(!this.isConnected()||!this.ws)return;const s=typeof t=="string"?Ph.encode(t):t,a=nr(i?49:48,[vs(e),s]);try{this.ws.send(a)}catch{}}close(){if(this.closed=!0,this.clearTimers(),this.ws){if(this.connected&&this.ws.readyState===WebSocket.OPEN)try{this.ws.send(new Uint8Array([224,0]))}catch{}try{this.ws.close()}catch{}this.ws=null}this.connected=!1}allocPacketId(){const e=this.nextPacketId;return this.nextPacketId=this.nextPacketId>=65535?1:this.nextPacketId+1,e}clearTimers(){this.keepaliveTimer!==null&&(clearInterval(this.keepaliveTimer),this.keepaliveTimer=null),this.connectTimeoutTimer!==null&&(clearTimeout(this.connectTimeoutTimer),this.connectTimeoutTimer=null),this.reconnectTimer!==null&&(clearTimeout(this.reconnectTimer),this.reconnectTimer=null)}connectNextBroker(){if(this.closed)return;this.clearTimers(),this.connected=!1,this.rxBuf=new Uint8Array(0);const e=this.opts.brokers[this.brokerIdx%this.opts.brokers.length];this.brokerIdx+=1,this.activeBroker=e;let t;try{t=new WebSocket(e,"mqtt")}catch{this.scheduleReconnect("WebSocket init failed");return}t.binaryType="arraybuffer",this.ws=t,this.connectTimeoutTimer=setTimeout(()=>{if(!this.connected&&this.ws===t){try{t.close()}catch{}this.scheduleReconnect("Broker connect timeout")}},6e3),t.onopen=()=>{this.closed||this.ws!==t||this.sendConnectPacket(t)},t.onmessage=i=>{this.closed||this.ws!==t||(i.data instanceof ArrayBuffer?this.handleIncomingBytes(new Uint8Array(i.data)):i.data instanceof Blob&&i.data.arrayBuffer().then(s=>{!this.closed&&this.ws===t&&this.handleIncomingBytes(new Uint8Array(s))}))},t.onerror=()=>{},t.onclose=()=>{if(this.closed||this.ws!==t)return;const i=this.connected;this.connected=!1,this.ws=null,this.clearTimers(),i&&this.opts.onDisconnect("Connection dropped — reconnecting…"),this.scheduleReconnect("Socket closed")}}scheduleReconnect(e){this.closed||this.reconnectTimer===null&&(this.opts.onDisconnect(e),this.reconnectTimer=setTimeout(()=>{this.reconnectTimer=null,this.connectNextBroker()},650))}sendConnectPacket(e){let i=2;const s=[vs(this.opts.clientId)];if(this.opts.will){i|=4,s.push(vs(this.opts.will.topic));const o=this.opts.will.payload,c=new Uint8Array([o.length>>8&255,o.length&255]);s.push(c,o)}const r=new Uint8Array([0,4,77,81,84,84,4,i,0,45]),a=nr(16,[r,...s]);try{e.send(a)}catch{}}sendSubscribe(e){if(!this.ws||this.ws.readyState!==WebSocket.OPEN)return;const t=this.allocPacketId(),i=nr(130,[new Uint8Array([t>>8&255,t&255]),vs(e),new Uint8Array([0])]);try{this.ws.send(i)}catch{}}handleIncomingBytes(e){for(this.rxBuf.length===0?this.rxBuf=e:this.rxBuf=Lh([this.rxBuf,e]);this.rxBuf.length>=2;){const t=this.rxBuf[0];let i=1,s=0,r=1,a=!1;for(;r<this.rxBuf.length&&r<=4;){const l=this.rxBuf[r];if(s+=(l&127)*i,r++,(l&128)===0){a=!0;break}i*=128}if(!a)break;const o=r+s;if(this.rxBuf.length<o)break;const c=this.rxBuf.subarray(r,o);this.rxBuf=this.rxBuf.subarray(o),this.dispatchPacket(t,c)}}dispatchPacket(e,t){const i=e>>4&15;if(i===2&&t.length>=2){if(t[1]===0){this.connectTimeoutTimer!==null&&(clearTimeout(this.connectTimeoutTimer),this.connectTimeoutTimer=null),this.connected=!0;for(const s of this.subscriptions)this.sendSubscribe(s);this.keepaliveTimer=setInterval(()=>{if(this.isConnected()&&this.ws)try{this.ws.send(new Uint8Array([192,0]))}catch{}},25e3),this.opts.onConnect(this.activeBroker)}else this.scheduleReconnect(`Broker refused connection (code ${t[1]})`);return}if(i===3&&t.length>=2){const s=e>>1&3;let a=2+(t[0]<<8|t[1]);if(a>t.length)return;const o=mf.decode(t.subarray(2,a));if(s>0&&(a+=2),a>t.length)return;const c=t.subarray(a);this.opts.onMessage(o,c)}}}const Vn="superrally/racersthlm/v1",Wl="ABCDEFGHJKLMNPQRSTUVWXYZ23456789",Xl=["wss://broker.hivemq.com:8884/mqtt","wss://broker.emqx.io:8084/mqtt","wss://test.mosquitto.org:8081/mqtt"],Jn=3,vf=new TextEncoder,$l=new TextDecoder;function Ja(){let n="";for(let e=0;e<4;e++)n+=Wl[Math.floor(Math.random()*Wl.length)];return n}function Ti(n){return n.toUpperCase().replace(/[^A-Z0-9]/g,"").slice(0,6)}function Yl(){const n=Math.random().toString(36).slice(2,8),e=Math.random().toString(36).slice(2,6);return`p_${n}${e}`}class xf{constructor(e){I(this,"callbacks");I(this,"dirMqtt",null);I(this,"discoveredRooms",new Map);I(this,"roomMqtt",null);I(this,"heartbeatTimer",null);I(this,"pingTimer",null);I(this,"hostWaitTimer",null);I(this,"dirAdTimer",null);I(this,"unloadHandler",null);I(this,"peerPings",new Map);I(this,"peerLastSeen",new Map);I(this,"remoteProfiles",new Map);I(this,"selfPeerId","");I(this,"roomCode","");I(this,"status","idle");I(this,"lastError","");I(this,"hostWaitTimedOut",!1);I(this,"createdRoom",!1);I(this,"hasSeenRemotePeer",!1);I(this,"localProfile",{name:"Driver",livery:0,ready:!1,joinedAt:Date.now(),isCreator:!1,spectator:!1});I(this,"localSettings",{stageIdx:0,aiFill:!0,isPublic:!0,inRace:!1,raceId:0});I(this,"wasHost",!1);this.callbacks=e}getRelayStats(){var t;return{open:(t=this.roomMqtt)!=null&&t.isConnected()?1:0,total:1}}startDirectory(){if(this.dirMqtt)return;const e=`sr_dir_${Yl()}`;this.dirMqtt=new Vl({brokers:Xl,clientId:e,onConnect:()=>{var t;(t=this.dirMqtt)==null||t.subscribe(`${Vn}/dir/+`),this.publishPublicAd()},onMessage:(t,i)=>{const s=`${Vn}/dir/`;if(!t.startsWith(s))return;const r=t.slice(s.length);if(r){if(i.length===0){this.discoveredRooms.delete(r),this.callbacks.onDirectoryChange();return}try{const a=JSON.parse($l.decode(i));a&&a.code&&(this.discoveredRooms.set(a.code,{...a,updatedAt:Date.now()}),this.callbacks.onDirectoryChange())}catch{}}},onDisconnect:()=>{}})}stopDirectory(){this.dirAdTimer!==null&&(window.clearInterval(this.dirAdTimer),this.dirAdTimer=null),this.dirMqtt&&(this.dirMqtt.close(),this.dirMqtt=null),this.discoveredRooms.clear()}getPublicRooms(){const e=Date.now(),t=[];for(const[i,s]of this.discoveredRooms.entries()){if(e-s.updatedAt>14e3){this.discoveredRooms.delete(i);continue}i!==this.roomCode&&t.push(s)}return t.sort((i,s)=>Number(i.inRace)-Number(s.inRace)||s.players-i.players)}publishPublicAd(){if(!this.roomMqtt||!this.roomMqtt.isConnected()||!this.roomCode)return;const e=`${Vn}/dir/${this.roomCode}`;if(!(this.status==="connected"&&this.isHost()&&this.localSettings.isPublic))return;const i={code:this.roomCode,hostName:this.localProfile.name,stageIdx:this.localSettings.stageIdx,players:this.getPlayers().length,spectators:this.getSpectators().length,maxPlayers:Jn,inRace:this.localSettings.inRace,updatedAt:Date.now()};this.roomMqtt.publish(e,JSON.stringify(i),!1)}sendHello(e=!1){this.publishCtrl({type:"hello",profile:this.localProfile,settings:this.isHost()?this.localSettings:null,reply:e})}publishCtrl(e){if(!this.roomMqtt||!this.roomMqtt.isConnected()||!this.roomCode||!this.selfPeerId)return;const t=`${Vn}/room/${this.roomCode}/ctrl/${this.selfPeerId}`;this.roomMqtt.publish(t,JSON.stringify(e),!1)}isWaitingForHost(){return this.status==="connected"&&!this.createdRoom&&!this.hasSeenRemotePeer&&this.remoteProfiles.size===0}claimHostNow(){this.status==="connected"&&(this.createdRoom=!0,this.hostWaitTimedOut=!1,this.localProfile={...this.localProfile,isCreator:!0},this.checkHostMigration(),this.sendHello(!1),this.publishPublicAd(),this.callbacks.onLobbyChange())}async connectRoom(e,t,i){await this.leaveRoom();const s=Ti(e)||Ja(),r=!!(i!=null&&i.isCreate);this.roomCode=s,this.selfPeerId=Yl(),this.status="connecting",this.lastError="",this.hostWaitTimedOut=!1,this.createdRoom=r,this.hasSeenRemotePeer=!1,this.peerPings.clear(),this.peerLastSeen.clear(),this.remoteProfiles.clear(),this.wasHost=r;const a=t.trim().slice(0,14)||"Rally Driver",o=!!(i!=null&&i.spectator);this.localProfile={name:a,livery:(i==null?void 0:i.preferredLivery)??(r?0:1),ready:o,joinedAt:Date.now(),isCreator:r,spectator:o},this.localSettings={stageIdx:(i==null?void 0:i.stageIdx)??0,aiFill:!0,isPublic:(i==null?void 0:i.isPublic)??!0,inRace:!1,raceId:0},this.callbacks.onLobbyChange();const c=`${Vn}/room/${s}/ctrl/${this.selfPeerId}`,l=vf.encode(JSON.stringify({type:"bye"}));this.roomMqtt=new Vl({brokers:Xl,clientId:`sr_${s}_${this.selfPeerId}`,will:{topic:c,payload:l},onConnect:()=>{this.roomMqtt&&(this.status="connected",this.roomMqtt.subscribe(`${Vn}/room/${s}/#`),this.sendHello(!1),window.setTimeout(()=>{this.status==="connected"&&this.sendHello(!1)},350),r?this.publishPublicAd():this.hostWaitTimer===null&&(this.hostWaitTimer=window.setTimeout(()=>{this.isWaitingForHost()&&(this.hostWaitTimedOut=!0,this.callbacks.onLobbyChange())},8e3)),this.wasHost=this.isHost(),this.callbacks.onLobbyChange())},onMessage:(h,d)=>{this.handleRoomMessage(h,d)},onDisconnect:()=>{this.status==="connected"&&this.callbacks.onLobbyChange()}}),this.heartbeatTimer=window.setInterval(()=>{if(this.status!=="connected")return;this.sendHello(!0);const h=Date.now();let d=!1;for(const[u,f]of this.peerLastSeen.entries())h-f>9e3&&(this.peerLastSeen.delete(u),this.remoteProfiles.delete(u),this.peerPings.delete(u),this.callbacks.onPeerDisconnected(u),d=!0);d&&(this.checkHostMigration(),this.callbacks.onLobbyChange())},2e3),this.pingTimer=window.setInterval(()=>{this.status!=="connected"||this.remoteProfiles.size===0||this.publishCtrl({type:"ping",t:Date.now()})},2600),this.dirAdTimer=window.setInterval(()=>{this.publishPublicAd()},4500),this.unloadHandler=()=>{this.publishCtrl({type:"bye"})},window.addEventListener("beforeunload",this.unloadHandler)}handleRoomMessage(e,t){var c,l;const i=`${Vn}/room/${this.roomCode}/`;if(!e.startsWith(i))return;const s=e.slice(i.length),r=s.indexOf("/");if(r<0)return;const a=s.slice(0,r),o=s.slice(r+1);if(!(!o||o===this.selfPeerId)){if(this.peerLastSeen.set(o,Date.now()),a==="car"){const h=hf(t);h&&this.callbacks.onTelemetry(h,o);return}if(a==="ctrl"){let h;try{h=JSON.parse($l.decode(t))}catch{return}if(h.type==="hello"){const d=!this.remoteProfiles.has(o);if(d&&!this.createdRoom&&!this.localProfile.spectator){let v=0;for(const m of this.remoteProfiles.values())m.spectator||v++;h.profile.spectator||v++,v>=Jn&&(this.localProfile={...this.localProfile,spectator:!0,ready:!0})}const u=this.remoteProfiles.get(o),f=!u||u.name!==h.profile.name||u.livery!==h.profile.livery||u.ready!==h.profile.ready||!!u.spectator!=!!h.profile.spectator||u.isCreator!==h.profile.isCreator;this.remoteProfiles.set(o,h.profile),this.hasSeenRemotePeer=!0,this.hostWaitTimedOut=!1;let p=!1;if(h.settings&&!this.isHost()){const v=((c=this.localSettings.activeSlots)==null?void 0:c.length)??0,m=((l=h.settings.activeSlots)==null?void 0:l.length)??0;(h.settings.stageIdx!==this.localSettings.stageIdx||h.settings.aiFill!==this.localSettings.aiFill||h.settings.inRace!==this.localSettings.inRace||h.settings.raceId!==this.localSettings.raceId||h.settings.isPublic!==this.localSettings.isPublic||v!==m)&&(this.localSettings={...h.settings},p=!0)}(d||!h.reply)&&this.sendHello(!0),this.reconcileLiveryCollision(),this.checkHostMigration(),(d||f||p)&&(this.publishPublicAd(),this.callbacks.onLobbyChange());return}if(h.type==="bye"){(this.remoteProfiles.has(o)||this.peerLastSeen.has(o))&&(this.remoteProfiles.delete(o),this.peerLastSeen.delete(o),this.peerPings.delete(o),this.checkHostMigration(),this.publishPublicAd(),this.callbacks.onPeerDisconnected(o),this.callbacks.onLobbyChange());return}if(h.type==="ping"){this.publishCtrl({type:"pong",to:o,t:h.t});return}if(h.type==="pong"){if(h.to===this.selfPeerId){const d=Math.max(1,Math.min(999,Date.now()-h.t)),u=this.peerPings.get(o);this.peerPings.set(o,d),(u===void 0||Math.abs(u-d)>=4)&&this.callbacks.onLobbyChange()}return}this.callbacks.onControl(h,o)}}}reconcileLiveryCollision(){if(!this.selfPeerId)return;const e=this.getPlayers(),t=e.find(s=>s.isSelf);if(!t)return;const i=new Set(e.filter(s=>s.slot<t.slot).map(s=>s.livery));if(i.has(t.livery)){for(let s=0;s<4;s++)if(!i.has(s)){this.localProfile={...this.localProfile,livery:s},this.sendHello(!0);break}}}checkHostMigration(){const e=this.isHost();e!==this.wasHost&&(this.wasHost=e,e&&this.status==="connected"&&this.publishPublicAd(),this.callbacks.onHostChanged(e))}async leaveRoom(){this.unloadHandler&&(window.removeEventListener("beforeunload",this.unloadHandler),this.unloadHandler=null),this.heartbeatTimer!==null&&(window.clearInterval(this.heartbeatTimer),this.heartbeatTimer=null),this.pingTimer!==null&&(window.clearInterval(this.pingTimer),this.pingTimer=null),this.hostWaitTimer!==null&&(window.clearTimeout(this.hostWaitTimer),this.hostWaitTimer=null),this.dirAdTimer!==null&&(window.clearInterval(this.dirAdTimer),this.dirAdTimer=null),this.roomMqtt&&this.roomMqtt.isConnected()&&(this.roomCode&&this.isHost()&&this.roomMqtt.publish(`${Vn}/dir/${this.roomCode}`,new Uint8Array(0),!1),this.publishCtrl({type:"bye"})),this.roomMqtt&&(this.roomMqtt.close(),this.roomMqtt=null),this.roomCode="",this.selfPeerId="",this.status="idle",this.lastError="",this.hostWaitTimedOut=!1,this.createdRoom=!1,this.hasSeenRemotePeer=!1,this.peerPings.clear(),this.peerLastSeen.clear(),this.remoteProfiles.clear(),this.wasHost=!1}getAllMembersSorted(){if(!this.selfPeerId)return[];const e=[{peerId:this.selfPeerId,profile:this.localProfile}];for(const[t,i]of this.remoteProfiles.entries())e.push({peerId:t,profile:i});return e.sort((t,i)=>(i.profile.isCreator?1:0)-(t.profile.isCreator?1:0)||t.profile.joinedAt-i.profile.joinedAt||t.peerId.localeCompare(i.peerId)),e}getPlayers(){const e=this.getAllMembersSorted();if(e.length===0)return[];const i=this.isWaitingForHost()?"":e[0].peerId;return e.filter(s=>!s.profile.spectator).slice(0,Jn).map((s,r)=>({peerId:s.peerId,slot:r,isSelf:s.peerId===this.selfPeerId,isHost:s.peerId===i,spectator:!1,name:s.profile.name,livery:s.profile.livery,ready:s.profile.ready,joinedAt:s.profile.joinedAt,pingMs:s.peerId===this.selfPeerId?0:this.peerPings.get(s.peerId)??null}))}getSpectators(){const e=this.getAllMembersSorted();if(e.length===0)return[];const i=this.isWaitingForHost()?"":e[0].peerId;return e.filter(s=>!!s.profile.spectator).map(s=>({peerId:s.peerId,slot:-1,isSelf:s.peerId===this.selfPeerId,isHost:s.peerId===i,spectator:!0,name:s.profile.name,livery:s.profile.livery,ready:!0,joinedAt:s.profile.joinedAt,pingMs:s.peerId===this.selfPeerId?0:this.peerPings.get(s.peerId)??null}))}isSelfSpectator(){return!!this.localProfile.spectator}getSettings(){return this.localSettings}isHost(){if(this.isWaitingForHost())return!1;const e=this.getAllMembersSorted();return e.length>0&&e[0].peerId===this.selfPeerId}getSelfSlot(){var t;return((t=this.getPlayers().find(i=>i.isSelf))==null?void 0:t.slot)??-1}getAveragePingMs(){const e=[...this.peerPings.values()];return e.length===0?null:Math.round(e.reduce((t,i)=>t+i,0)/e.length)}setReady(e){this.localProfile={...this.localProfile,ready:e},this.sendHello(!0),this.callbacks.onLobbyChange()}setSpectator(e){!e&&this.getPlayers().length>=Jn&&this.localProfile.spectator||(this.localProfile={...this.localProfile,spectator:e,ready:e?!0:this.localProfile.ready},this.reconcileLiveryCollision(),this.sendHello(!0),this.publishPublicAd(),this.callbacks.onLobbyChange())}setLivery(e){this.localProfile={...this.localProfile,livery:(e%4+4)%4},this.sendHello(!0),this.callbacks.onLobbyChange()}setDriverName(e){const t=e.trim().slice(0,14)||"Rally Driver";this.localProfile={...this.localProfile,name:t},this.sendHello(!0),this.publishPublicAd(),this.callbacks.onLobbyChange()}updateRoomSettings(e){this.isHost()&&(this.localSettings={...this.localSettings,...e},this.sendHello(!0),this.publishPublicAd(),this.callbacks.onLobbyChange())}buildRaceAssignments(){const e=this.getPlayers(),t=new Set(e.map(s=>s.livery)),i=e.map((s,r)=>({slot:r,peerId:s.peerId,name:s.name,livery:s.livery}));if(this.localSettings.aiFill||i.length===0){const s=["CPU LANCIA","CPU SUBARU","CPU AUDI","CPU FORD"];for(let r=i.length;r<4;r++){let a=0;for(;t.has(a)&&a<4;)a++;t.add(a),i.push({slot:r,peerId:null,name:s[a%s.length],livery:a%4})}}return i}sendCarTelemetry(e,t,i){if(!this.roomMqtt||!this.roomMqtt.isConnected()||this.status!=="connected"||this.remoteProfiles.size===0)return;const s=cf(e,t,i),r=`${Vn}/room/${this.roomCode}/car/${this.selfPeerId}`;this.roomMqtt.publish(r,s,!1)}sendControl(e){!this.roomMqtt||!this.roomMqtt.isConnected()||this.status!=="connected"||this.remoteProfiles.size!==0&&this.publishCtrl(e)}destroy(){this.leaveRoom(),this.stopDirectory()}}function ql(n){const e=Math.floor(n/60),t=Math.floor(n%60),i=Math.floor(n*10%10);return`${e}:${t.toString().padStart(2,"0")}.${i}`}function yf(n){switch(n){case S.Tarmac:return"#94a3b8";case S.WetTarmac:return"#60a5fa";case S.Gravel:return"#d99b52";case S.Mud:return"#a1623b";case S.Water:return"#38bdf8";case S.Snow:return"#f1f5f9";case S.Ramp:return"#facc15";default:return"#94a3b8"}}function ir(n,e){return e?"rgba(255, 59, 48, 0.25)":n>.55?"#ff3b30":n>.22?"#ffb800":"#2ee59d"}class Mf{constructor(){I(this,"root",null);I(this,"splitDivider",null);I(this,"posCard",null);I(this,"posNum",null);I(this,"posTotal",null);I(this,"lapEl",null);I(this,"timerEl",null);I(this,"stageLabelEl",null);I(this,"wrenchEl",null);I(this,"pacePill",null);I(this,"paceIcon",null);I(this,"paceText",null);I(this,"lapToastPill",null);I(this,"minimapCard",null);I(this,"minimapCanvas",null);I(this,"minimapCtx",null);I(this,"camBtn",null);I(this,"rtxBtn",null);I(this,"muteBtn",null);I(this,"onlineBadgeEl",null);I(this,"nameplateLayer",null);I(this,"nameplateEls",[]);I(this,"powerupCardEl",null);I(this,"powerupIconEl",null);I(this,"powerupNameEl",null);I(this,"powerupDescEl",null);I(this,"powerupKeyEl",null);I(this,"activeEffectPill",null);I(this,"sportsBannerEl",null);I(this,"sportsBannerIconEl",null);I(this,"sportsBannerEyebrowEl",null);I(this,"sportsBannerHeadlineEl",null);I(this,"sportsBannerSublineEl",null);I(this,"lastBannerId",-1);I(this,"broadcastFeedEl",null);I(this,"lastFeedSig","");I(this,"telemetry",[]);I(this,"cachedTrackId","");I(this,"trackStaticCanvas",null)}mount(e,t,i,s,r,a,o=!1){var u,f,p,v,m,g,M;const c=s==="chase3d"?"Chase":s==="overhead3d"?"Overview":"2D",l=i?'<button class="mini-btn" id="hud-tt-next">Next Stage</button>':"",h=t===2&&!i?2:1,d=Array.from({length:h},(b,x)=>{const E=h===2?`<span class="speed-unit" style="color:${x===0?"#ff6b5b":"#38bdf8"};margin-right:4px;">P${x+1}</span>`:"";return`
        <div class="telemetry-card" id="hud-tel-${x}">
          <div class="telemetry-main-row">
            <div class="dmg-diagram-wrap" title="Car Integrity (Grab Golden Wrenches to Repair!)">
              <svg class="dmg-svg" viewBox="0 0 36 58" aria-hidden="true">
                <rect id="hud-dmg-f-${x}" x="8" y="3" width="20" height="8" rx="3" fill="#2ee59d" />
                <rect id="hud-dmg-l-${x}" x="3" y="13" width="5" height="30" rx="2" fill="#2ee59d" />
                <rect id="hud-dmg-r-${x}" x="28" y="13" width="5" height="30" rx="2" fill="#2ee59d" />
                <rect id="hud-dmg-c-${x}" x="10" y="14" width="16" height="28" rx="4" fill="#2ee59d" fill-opacity="0.82" />
                <rect id="hud-dmg-b-${x}" x="8" y="45" width="20" height="8" rx="3" fill="#2ee59d" />
              </svg>
              <span class="dmg-hp-val" id="hud-dmg-hp-${x}">100%</span>
            </div>
            <div class="telemetry-right-col">
              <div class="telemetry-top">
                <div class="speed-readout">
                  ${E}
                  <span class="speed-val" id="hud-spd-${x}">0</span>
                  <span class="speed-unit">km/h</span>
                </div>
                <div class="telemetry-badges">
                  <span class="drift-badge" id="hud-drift-${x}">Drift</span>
                  <span class="surface-pill pill-tarmac" id="hud-surf-${x}">Tarmac</span>
                </div>
              </div>
              <div class="turbo-section">
                <div class="turbo-header">
                  <span class="turbo-label">Turbo Boost</span>
                  <span class="turbo-status ready" id="hud-turbo-st-${x}">Ready</span>
                </div>
                <div class="turbo-track">
                  <div class="turbo-fill" id="hud-turbo-fill-${x}"></div>
                  <div class="turbo-notch"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `}).join("");e.innerHTML=`
      <div class="race-hud" id="race-hud-root">
        <div class="hud-nameplates" id="hud-nameplates">
          <div class="car-nameplate" id="hud-np-0" style="display:none;"></div>
          <div class="car-nameplate" id="hud-np-1" style="display:none;"></div>
          <div class="car-nameplate" id="hud-np-2" style="display:none;"></div>
          <div class="car-nameplate" id="hud-np-3" style="display:none;"></div>
        </div>
        <div class="hud-split-divider" id="hud-split-div" style="display:none;"></div>

        <div class="hud-top-row">
          <div class="hud-timing-cluster">
            <div class="hud-pos-card p1" id="hud-pos-card" style="${i?"display:none;":""}">
              <span class="hud-pos-num" id="hud-pos-num">1</span>
              <span class="hud-pos-total" id="hud-pos-total">/4</span>
            </div>
            <div class="hud-info-card">
              <div class="hud-info-top">
                <span class="hud-lap" id="hud-lap">Lap 1/${on}</span>
                <span class="hud-timer" id="hud-timer">0:00.0</span>
              </div>
              <div class="hud-info-bottom">
                <span class="hud-stage-label" id="hud-stage">Alpine Hairpins</span>
                <span class="hud-wrench-pill" id="hud-wrench"></span>
              </div>
            </div>
          </div>

          <div class="hud-actions">
            <span class="online-hud-pill" id="hud-online-pill" style="display:none;"></span>
            <button class="mini-btn" id="hud-cam" title="Switch Camera (V) or Zoom (Z / Scroll)">${c}</button>
            <button class="mini-btn ${o?"rtx-active":""}" id="hud-rtx" title="Toggle Insane GPU Ray-Tracing Graphics (G)">${o?"RTX ON":"RTX"}</button>
            ${l}
            <button class="mini-btn" id="hud-mute">${r?"Muted":"Audio"}</button>
            <button class="mini-btn" id="hud-restart" title="Restart Stage (R)">Restart</button>
            <button class="mini-btn" id="hud-menu" title="Main Menu (Esc)">Menu</button>
          </div>
        </div>

        <div class="hud-center-col">
          <div class="sports-banner hidden" id="hud-sports-banner">
            <div class="sports-banner-icon" id="hud-sb-icon">🎯</div>
            <div class="sports-banner-body">
              <div class="sports-banner-eyebrow" id="hud-sb-eyebrow">RACE COMMENTARY</div>
              <div class="sports-banner-headline" id="hud-sb-headline">DIRECT HIT!</div>
              <div class="sports-banner-subline" id="hud-sb-subline"></div>
            </div>
          </div>
          <div class="pace-note-pill hidden" id="hud-pace">
            <span class="pace-icon-box" id="hud-pace-icon">&#8593;</span>
            <span class="pace-note-text" id="hud-pace-text">Sharp Left</span>
          </div>
          <div class="lap-toast-pill hidden" id="hud-lap-toast"></div>
        </div>

        <div class="broadcast-feed" id="hud-broadcast-feed"></div>

        <div class="hud-bottom-row">
          <div class="minimap-card" id="hud-minimap-card">
            <canvas class="minimap-canvas" id="hud-minimap-canvas" width="320" height="200"></canvas>
          </div>

          <div class="hud-powerup-col" style="${i?"display:none;":""}">
            <div class="active-effect-pill hidden" id="hud-active-effect"></div>
            <div class="powerup-slot empty" id="hud-pu-card">
              <div class="powerup-icon-wrap" id="hud-pu-icon">?</div>
              <div class="powerup-info">
                <div class="powerup-name" id="hud-pu-name">NO POWER-UP</div>
                <div class="powerup-desc" id="hud-pu-desc">Grab a Mystery Box</div>
              </div>
              <span class="powerup-keycap" id="hud-pu-key">SPACE</span>
            </div>
          </div>

          <div class="telemetry-stack">${d}</div>
        </div>
      </div>
    `,this.root=e.querySelector("#race-hud-root"),this.splitDivider=e.querySelector("#hud-split-div"),this.posCard=e.querySelector("#hud-pos-card"),this.posNum=e.querySelector("#hud-pos-num"),this.posTotal=e.querySelector("#hud-pos-total"),this.lapEl=e.querySelector("#hud-lap"),this.timerEl=e.querySelector("#hud-timer"),this.stageLabelEl=e.querySelector("#hud-stage"),this.wrenchEl=e.querySelector("#hud-wrench"),this.pacePill=e.querySelector("#hud-pace"),this.paceIcon=e.querySelector("#hud-pace-icon"),this.paceText=e.querySelector("#hud-pace-text"),this.lapToastPill=e.querySelector("#hud-lap-toast"),this.minimapCard=e.querySelector("#hud-minimap-card"),this.minimapCanvas=e.querySelector("#hud-minimap-canvas"),this.minimapCtx=((u=this.minimapCanvas)==null?void 0:u.getContext("2d"))??null,this.camBtn=e.querySelector("#hud-cam"),this.rtxBtn=e.querySelector("#hud-rtx"),this.muteBtn=e.querySelector("#hud-mute"),this.onlineBadgeEl=e.querySelector("#hud-online-pill"),this.nameplateLayer=e.querySelector("#hud-nameplates"),this.nameplateEls=[0,1,2,3].map(b=>e.querySelector(`#hud-np-${b}`)).filter(b=>b!==null),this.powerupCardEl=e.querySelector("#hud-pu-card"),this.powerupIconEl=e.querySelector("#hud-pu-icon"),this.powerupNameEl=e.querySelector("#hud-pu-name"),this.powerupDescEl=e.querySelector("#hud-pu-desc"),this.powerupKeyEl=e.querySelector("#hud-pu-key"),this.activeEffectPill=e.querySelector("#hud-active-effect"),this.sportsBannerEl=e.querySelector("#hud-sports-banner"),this.sportsBannerIconEl=e.querySelector("#hud-sb-icon"),this.sportsBannerEyebrowEl=e.querySelector("#hud-sb-eyebrow"),this.sportsBannerHeadlineEl=e.querySelector("#hud-sb-headline"),this.sportsBannerSublineEl=e.querySelector("#hud-sb-subline"),this.broadcastFeedEl=e.querySelector("#hud-broadcast-feed"),this.lastBannerId=-1,this.lastFeedSig="",this.telemetry=[];for(let b=0;b<h;b++){const x=e.querySelector(`#hud-tel-${b}`),E=e.querySelector(`#hud-spd-${b}`),T=e.querySelector(`#hud-surf-${b}`),y=e.querySelector(`#hud-drift-${b}`),w=e.querySelector(`#hud-turbo-st-${b}`),D=e.querySelector(`#hud-turbo-fill-${b}`),R=e.querySelector(`#hud-dmg-f-${b}`),P=e.querySelector(`#hud-dmg-b-${b}`),k=e.querySelector(`#hud-dmg-l-${b}`),N=e.querySelector(`#hud-dmg-r-${b}`),L=e.querySelector(`#hud-dmg-c-${b}`),V=e.querySelector(`#hud-dmg-hp-${b}`);x&&E&&T&&y&&w&&D&&R&&P&&k&&N&&L&&V&&this.telemetry.push({card:x,speedVal:E,surfPill:T,driftBadge:y,turboStatus:w,turboFill:D,dmgFront:R,dmgRear:P,dmgLeft:k,dmgRight:N,dmgCore:L,dmgHpText:V})}(f=this.camBtn)==null||f.addEventListener("click",a.onCycleCamera),(p=this.rtxBtn)==null||p.addEventListener("click",a.onToggleRtx),(v=e.querySelector("#hud-tt-next"))==null||v.addEventListener("click",a.onNextTimeTrialStage),(m=this.muteBtn)==null||m.addEventListener("click",a.onToggleMute),(g=e.querySelector("#hud-restart"))==null||g.addEventListener("click",a.onRestart),(M=e.querySelector("#hud-menu"))==null||M.addEventListener("click",a.onMenu)}unmount(){this.root=null,this.telemetry=[],this.minimapCanvas=null,this.minimapCtx=null,this.onlineBadgeEl=null,this.nameplateLayer=null,this.nameplateEls=[],this.powerupCardEl=null,this.powerupIconEl=null,this.powerupNameEl=null,this.powerupDescEl=null,this.powerupKeyEl=null,this.activeEffectPill=null,this.sportsBannerEl=null,this.sportsBannerIconEl=null,this.sportsBannerEyebrowEl=null,this.sportsBannerHeadlineEl=null,this.sportsBannerSublineEl=null,this.broadcastFeedEl=null,this.lastBannerId=-1,this.lastFeedSig=""}updateNameplates(e){if(!(!this.nameplateLayer||this.nameplateEls.length===0))for(let t=0;t<this.nameplateEls.length;t++){const i=this.nameplateEls[t],s=e[t];if(!s){i.style.display="none";continue}i.style.display="inline-flex",i.style.transform=`translate3d(${s.screenX.toFixed(1)}px, ${s.screenY.toFixed(1)}px, 0) translate(-50%, -100%)`;const r=!!s.statusBadge;i.className=`car-nameplate ${s.isRemote?"remote":"ai"}${r?" has-status":""}`;const a=`${s.name}|${s.color}|${s.statusBadge??""}|${s.statusColor??""}`;if(i.dataset.sig!==a){i.dataset.sig=a,i.innerHTML="";const o=document.createElement("span");o.className="np-dot",o.style.background=s.color;const c=document.createElement("span");if(c.className="np-txt",c.textContent=s.name,i.appendChild(o),i.appendChild(c),s.statusBadge){const l=document.createElement("span");l.className="np-status-pill",l.textContent=s.statusBadge,l.style.background=s.statusColor??"#ff453a",i.appendChild(l)}}}}syncButtons(e,t,i){this.camBtn&&(this.camBtn.textContent=e==="chase3d"?"Chase":e==="overhead3d"?"Overview":"2D"),this.rtxBtn&&i!==void 0&&(this.rtxBtn.textContent=i?"RTX ON":"RTX",this.rtxBtn.classList.toggle("rtx-active",i)),this.muteBtn&&(this.muteBtn.textContent=t?"Muted":"Audio")}ensureStaticMiniMap(e){if(this.cachedTrackId===e.track.def.id&&this.trackStaticCanvas)return;this.cachedTrackId=e.track.def.id;const t=320,i=200,s=document.createElement("canvas");s.width=t,s.height=i;const r=s.getContext("2d"),a=14,o=(t-a*2)/ze,c=(i-a*2)/Ye,l=e.track.nodes,h=l.length;r.lineCap="round",r.lineJoin="round",r.lineWidth=10,r.strokeStyle="rgba(0, 0, 0, 0.55)",r.beginPath();for(let u=0;u<=h;u+=2){const f=l[u%h],p=a+f.x*o,v=a+f.y*c;u===0?r.moveTo(p,v):r.lineTo(p,v)}r.stroke(),r.lineWidth=5.5;for(let u=0;u<h;u+=2){const f=l[u],p=l[(u+2)%h];r.strokeStyle=yf(f.surface),r.beginPath(),r.moveTo(a+f.x*o,a+f.y*c),r.lineTo(a+p.x*o,a+p.y*c),r.stroke()}const d=e.track.startNode;r.fillStyle="#ffffff",r.beginPath(),r.arc(a+d.x*o,a+d.y*c,4.5,0,Math.PI*2),r.fill(),this.trackStaticCanvas=s}drawMiniMap(e){if(!this.minimapCtx||!this.minimapCanvas)return;this.ensureStaticMiniMap(e);const t=this.minimapCtx,i=this.minimapCanvas.width,s=this.minimapCanvas.height;t.clearRect(0,0,i,s),this.trackStaticCanvas&&t.drawImage(this.trackStaticCanvas,0,0);const r=14,a=(i-r*2)/ze,o=(s-r*2)/Ye;if(e.ghostPose){const c=r+e.ghostPose.x*a,l=r+e.ghostPose.y*o;t.fillStyle="rgba(103, 232, 249, 0.85)",t.beginPath(),t.arc(c,l,4.5,0,Math.PI*2),t.fill()}for(const c of[!1,!0])for(const l of e.cars){if(l.isHuman!==c)continue;const h=r+l.x*a,d=r+l.y*o,u=l.isHuman?6.5:4.5;t.fillStyle=l.primaryColor,t.beginPath(),t.arc(h,d,u,0,Math.PI*2),t.fill(),l.isHuman&&(t.strokeStyle="#ffffff",t.lineWidth=2.5,t.stroke())}}updatePaceNote(e,t){if(!this.pacePill||!this.paceIcon||!this.paceText)return;const i=e.focusCarIdx??0,s=e.cars[i]??e.cars[0];if(!t||!s){this.pacePill.classList.add("hidden");return}const r=e.track.nodes,a=r.length;let o=0,c=!1,l=!1;for(let f=14;f<=44;f++){const p=r[(s.lastNodeIdx+f)%a];Math.abs(p.curvature)>Math.abs(o)&&(o=p.curvature),p.surface===S.Ramp&&(c=!0),p.bridge&&!r[s.lastNodeIdx].bridge&&(l=!0)}let h="",d="↑",u="";if(c?(h="Jump Crest",d="▲",u="sev-jump"):Math.abs(o)>.54?(h=o>0?"Hairpin Right":"Hairpin Left",d=o>0?"↱":"↰",u="sev-danger"):Math.abs(o)>.34?(h=o>0?"Sharp Right":"Sharp Left",d=o>0?"↗":"↖",u=""):l&&(h="Bridge Overpass",d="⇪",u="sev-jump"),!h){this.pacePill.classList.add("hidden");return}this.pacePill.className=`pace-note-pill ${u}`,this.paceIcon.textContent=d,this.paceText.textContent=h}update(e,t,i){if(!this.root)return;const s=e.focusCarIdx??0,r=e.cars[s]??e.cars[0];if(!r)return;if(this.onlineBadgeEl)if(e.mode==="online"&&e.onlineRoomCode){const l=e.onlinePingMs!==null&&e.onlinePingMs!==void 0?` · ${e.onlinePingMs}ms`:"";this.onlineBadgeEl.textContent=`ONLINE · ${e.onlineRoomCode}${l}`,this.onlineBadgeEl.style.display="inline-flex"}else this.onlineBadgeEl.style.display="none";const a=e.mode==="timetrial",o=t==="chase3d"&&i===2&&!a&&e.cars.length>=2;if(this.splitDivider&&(this.splitDivider.style.display=o?"block":"none"),!a&&this.posCard&&this.posNum&&this.posTotal){const h=[...e.cars].sort((d,u)=>d.finished&&u.finished?d.finishOrder-u.finishOrder:d.finished?-1:u.finished?1:u.totalProgress-d.totalProgress).findIndex(d=>d.id===r.id)+1;this.posNum.textContent=String(h),this.posTotal.textContent=`/${e.cars.length}`,this.posCard.className=`hud-pos-card p${Math.min(4,Math.max(1,h))}`}if(this.lapEl&&(a?this.lapEl.textContent=`Time Trial · Lap ${r.lap}`:this.lapEl.textContent=`Lap ${Math.min(r.lap,on)}/${on}`),this.timerEl){const l=a?Math.max(0,e.raceTime-r.lapStartTime):e.raceTime;this.timerEl.textContent=ql(l)}this.stageLabelEl&&(this.stageLabelEl.textContent=e.track.def.name),this.wrenchEl&&(a?this.wrenchEl.textContent=e.savedBestLap?`Best ${ql(e.savedBestLap)}`:"No Record":this.wrenchEl.textContent=`· ${r.wrenches}W`);const c=e.sportsBanner&&e.sportsBanner.timer>0?e.sportsBanner:null;if(this.sportsBannerEl&&this.sportsBannerIconEl&&this.sportsBannerEyebrowEl&&this.sportsBannerHeadlineEl&&this.sportsBannerSublineEl)if(c){this.lastBannerId!==c.id&&(this.lastBannerId=c.id,this.sportsBannerEl.className=`sports-banner tone-${c.tone}`,this.sportsBannerEl.style.borderLeftColor=c.accentColor,this.sportsBannerEl.style.boxShadow=`0 12px 34px rgba(0, 0, 0, 0.55), 0 0 22px ${c.accentColor}44`,this.sportsBannerIconEl.textContent=c.icon,this.sportsBannerEyebrowEl.textContent=c.eyebrow,this.sportsBannerEyebrowEl.style.color=c.accentColor,this.sportsBannerHeadlineEl.textContent=c.headline,this.sportsBannerSublineEl.textContent=c.subline,this.sportsBannerSublineEl.style.display=c.subline?"block":"none",this.sportsBannerEl.offsetWidth,this.sportsBannerEl.classList.add("pop"));const l=Math.min(1,c.timer/.32);this.sportsBannerEl.style.opacity=l.toFixed(2)}else this.sportsBannerEl.className="sports-banner hidden",this.sportsBannerEl.style.opacity="0",this.lastBannerId=-1;if(this.broadcastFeedEl){const l=e.broadcastFeed??[],h=l.map(d=>`${d.id}:${d.timer<.4?"f":"v"}`).join("|");if(h!==this.lastFeedSig){this.lastFeedSig=h,this.broadcastFeedEl.innerHTML="";for(const d of l){const u=document.createElement("div");u.className=`feed-pill tone-${d.tone}${d.timer<.4?" fading":""}`,u.style.borderLeftColor=d.accentColor;const f=document.createElement("span");f.className="feed-icon",f.textContent=d.icon;const p=document.createElement("span");p.className="feed-text",p.textContent=d.text,u.appendChild(f),u.appendChild(p),this.broadcastFeedEl.appendChild(u)}}}if(this.updatePaceNote(e,t==="chase3d"&&!c&&(!e.lapToast||e.lapToast.timer<=0)),this.lapToastPill&&(!c&&e.lapToast&&e.lapToast.timer>0?(this.lapToastPill.textContent=e.lapToast.text,this.lapToastPill.className=`lap-toast-pill ${e.lapToast.good?"":"warn"}`):this.lapToastPill.classList.add("hidden")),this.minimapCard&&(t==="overhead3d"?this.minimapCard.classList.add("hidden"):(this.minimapCard.classList.remove("hidden"),this.drawMiniMap(e))),this.powerupCardEl&&this.powerupIconEl&&this.powerupNameEl&&this.powerupDescEl&&this.powerupKeyEl){const l=r.powerUps.held;if(l){const h=Ei[l];this.powerupCardEl.className="powerup-slot ready",this.powerupCardEl.style.borderColor=h.color,this.powerupCardEl.style.boxShadow=`0 10px 28px ${h.bgGlow}`,this.powerupIconEl.textContent=h.icon,this.powerupNameEl.textContent=h.shortName,this.powerupNameEl.style.color=h.color,this.powerupDescEl.textContent=h.desc,this.powerupKeyEl.style.opacity="1"}else this.powerupCardEl.className="powerup-slot empty",this.powerupCardEl.style.borderColor="",this.powerupCardEl.style.boxShadow="",this.powerupIconEl.textContent="?",this.powerupNameEl.textContent="NO POWER-UP",this.powerupNameEl.style.color="",this.powerupDescEl.textContent="Hit a Mystery Box",this.powerupKeyEl.style.opacity="0.35"}if(this.activeEffectPill){const l=r.powerUps;let h="",d="#22d3ee";l.antigravTimer>0?(h=`🛸 ANTI-GRAV HOVER ${l.antigravTimer.toFixed(1)}s · STAY ON TRACK!`,d="#22d3ee"):l.starTimer>0?(h=`⭐ SUPER STAR ${l.starTimer.toFixed(1)}s`,d="#facc15"):l.megaBoostTimer>0?(h=`🔥 HYPER JET ${l.megaBoostTimer.toFixed(1)}s`,d="#38bdf8"):l.shieldTimer>0?(h=`🛡️ PLASMA SHIELD ${l.shieldTimer.toFixed(1)}s`,d="#67e8f9"):l.magnetTimer>0?(h=`🧲 MAGNET PULL ${l.magnetTimer.toFixed(1)}s`,d="#c084fc"):l.empSlowTimer>0?(h=`⚡ EMP ZAPPED ${l.empSlowTimer.toFixed(1)}s`,d="#fde047"):l.frozenTimer>0&&(h=`❄️ FROZEN TIRES ${l.frozenTimer.toFixed(1)}s`,d="#93c5fd"),h?(this.activeEffectPill.textContent=h,this.activeEffectPill.style.borderColor=d,this.activeEffectPill.style.color=d,this.activeEffectPill.className="active-effect-pill"):this.activeEffectPill.className="active-effect-pill hidden"}for(let l=0;l<this.telemetry.length;l++){const h=this.telemetry.length===1?r:e.cars[l],d=this.telemetry[l];if(!h)continue;const u=Math.round(Math.hypot(h.vx,h.vy)*1.18);d.speedVal.textContent=String(u);const f=Pn[h.currentSurface];d.surfPill.textContent=f.name,d.surfPill.className=`surface-pill ${f.pillClass}`;const p=!h.suspension.rearGrounded&&h.crashTimer<=0&&h.respawnTimer<=0,v=!p&&h.driftIntensity>.24&&u>42;p?(d.driftBadge.textContent=h.z>.6?"Airborne":"No Grip",d.driftBadge.className="drift-badge active nogrip"):v?(d.driftBadge.textContent="2WD Drift",d.driftBadge.className="drift-badge active"):d.driftBadge.className="drift-badge";const m=Math.max(0,Math.min(100,h.turboEnergy)),g=m>=50||h.boosting;d.turboFill.style.width=`${m.toFixed(1)}%`,d.turboFill.className=`turbo-fill ${h.boosting?"firing":g?"":"low"}`,d.card.classList.toggle("boosting",h.boosting),h.boosting?(d.turboStatus.textContent="Boosting",d.turboStatus.className="turbo-status firing"):m>=50?(d.turboStatus.textContent="Ready",d.turboStatus.className="turbo-status ready"):(d.turboStatus.textContent=`${Math.floor(m)}%`,d.turboStatus.className="turbo-status");const M=h.damage,b=Math.round(Math.max(0,Math.min(100,M.health))),x=M.repairFlashTimer>0;d.card.classList.toggle("repaired",x),d.dmgFront.setAttribute("fill",x?"#5ef2b6":ir(M.front,M.frontBumper==="detached"&&M.hood==="detached")),d.dmgRear.setAttribute("fill",x?"#5ef2b6":ir(M.rear,M.rearBumper==="detached"&&M.spoiler==="detached")),d.dmgLeft.setAttribute("fill",x?"#5ef2b6":ir(M.left,M.leftDoor==="detached")),d.dmgRight.setAttribute("fill",x?"#5ef2b6":ir(M.right,M.rightDoor==="detached"));const E=x?"#5ef2b6":b<28?"#ff3b30":b<60?"#ffb800":"#2ee59d";d.dmgCore.setAttribute("fill",E),d.dmgHpText.textContent=x?"FIXED":`${b}%`,d.dmgHpText.style.color=E}}}class Sf{constructor(e){I(this,"ctx");I(this,"atlas");const t=e.getContext("2d",{alpha:!0});if(!t)throw new Error("2D context unavailable");this.ctx=t,this.ctx.imageSmoothingEnabled=!1,this.atlas=new Od}drawCar(e,t,i){const s=this.ctx;if(e.crashTimer>0||e.invulnTimer>0&&Math.floor(t*16)%2===0)return;const r=e.prevX+(e.x-e.prevX)*i,a=e.prevY+(e.y-e.prevY)*i,o=e.prevZ+(e.z-e.prevZ)*i;let c=e.angle-e.prevAngle;for(;c>Math.PI;)c-=Math.PI*2;for(;c<-Math.PI;)c+=Math.PI*2;const l=e.prevAngle+c*i,h=this.atlas.getCarFrame(e.liveryIndex,l),d=1+Math.min(.45,o/38),u=e.rollTimer>0?Math.max(.3,Math.abs(Math.cos(e.rollAngle))):1,f=Math.round(h.width*d*u),p=Math.round(h.height*d),v=2+Math.round(o*.42),m=3+Math.round(o*.52);s.fillStyle="rgba(0, 0, 0, 0.36)",s.fillRect(Math.round(r-6+v),Math.round(a-4+m),12,8);const g=Math.round(r-f*.5),M=Math.round(a-p*.5-o*.85);if(s.drawImage(h,g,M,f,p),e.isHuman&&e.respawnTimer<=0){const b=M-4,x=Math.round(r);s.fillStyle="#0c1018",s.fillRect(x-4,b-1,9,4),s.fillStyle=e.playerSlot===0?"#ffe169":"#64d2ff",s.fillRect(x-3,b,7,2)}}drawSpectators(e,t,i){const s=this.ctx,r=i?14:5;for(let a=0;a<e.spectators.length;a++){const o=e.spectators[a],c=Math.sin(t*r+o.phase)>.35?-1:0;s.fillStyle="rgba(0,0,0,0.35)",s.fillRect(o.x,o.y+2,3,2),s.fillStyle=o.color,s.fillRect(o.x,o.y+c,3,3),s.fillStyle="#ffd6b0",s.fillRect(o.x+1,o.y-1+c,1,1)}}drawGhostCar(e){const t=this.ctx,i=this.atlas.getCarFrame(1,e.angle),s=1+Math.min(.45,e.z/38),r=Math.round(i.width*s),a=Math.round(i.height*s),o=Math.round(e.x-r*.5),c=Math.round(e.y-a*.5-e.z*.85);t.save(),t.globalAlpha=.44,t.drawImage(i,o,c,r,a),t.globalAlpha=.72,t.fillStyle="#6cf0ff",t.fillRect(Math.round(e.x)-3,c-3,6,2),t.restore()}formatLap(e){if(e===null||!Number.isFinite(e))return"--:--.-";const t=Math.floor(e/60),i=Math.floor(e%60),s=Math.floor(e*10%10);return`${t}:${i.toString().padStart(2,"0")}.${s}`}drawTimeTrialHUD(e){const t=this.ctx,i=e.cars[0],s=Pn[i.currentSurface],r=Math.max(0,e.raceTime-i.lapStartTime);if(t.fillStyle="#1b4d3e",t.fillRect(6,4,72,19),t.fillStyle="#5ee6a8",t.fillRect(6,4,3,19),t.font="bold 8px monospace",t.fillStyle="#e6fff2",t.fillText("TIME TRIAL",12,5),t.fillStyle="#ffe275",t.fillText(`LAP ${i.lap}`,12,14),t.font="bold 8px monospace",t.fillStyle="#8ea9cf",t.fillText("CUR LAP",88,4),t.font="bold 10px monospace",t.fillStyle="#ffffff",t.fillText(this.formatLap(r),88,13),t.font="bold 8px monospace",t.fillStyle="#8ea9cf",t.fillText("LAST LAP",158,4),t.font="bold 10px monospace",t.fillStyle="#d4e2f7",t.fillText(this.formatLap(i.lastLapTime),158,13),e.lastLapDelta!==null){const c=e.lastLapDelta<=0?"-":"+";t.font="bold 8px monospace",t.fillStyle=e.lastLapDelta<=0?"#5ef29a":"#ff6b6b",t.fillText(`${c}${Math.abs(e.lastLapDelta).toFixed(1)}s`,212,14)}const a=i.bestLapTime!==null&&e.savedBestLap!==null?Math.min(i.bestLapTime,e.savedBestLap):i.bestLapTime??e.savedBestLap;t.font="bold 8px monospace",t.fillStyle="#ffd54f",t.fillText("BEST LAP",256,4),t.font="bold 10px monospace",t.fillStyle="#ffe985",t.fillText(this.formatLap(a),256,13),t.font="bold 8px monospace",t.fillStyle=e.ghostPose?"#6cf0ff":"#536785",t.fillText(e.ghostPose?"GHOST:ON":"GHOST:--",324,9);const o=378;t.fillStyle="#1b2436",t.fillRect(o,4,62,18),t.fillStyle=s.particleColor,t.fillRect(o+3,6,4,14),t.font="bold 7px monospace",t.fillStyle="#8ea9cf",t.fillText("ROAD",o+10,5),t.font="bold 8px monospace",t.fillStyle="#f4f7fc",t.fillText(s.name.toUpperCase().slice(0,7),o+10,13)}drawArcadeHUD(e){const t=this.ctx;if(t.fillStyle="#0e131e",t.fillRect(0,0,Pt,Xt),t.fillStyle="#2b3952",t.fillRect(0,Xt-2,Pt,2),t.textBaseline="top",e.mode==="timetrial"){this.drawTimeTrialHUD(e);return}const i=[...e.cars].sort((f,p)=>f.finished&&p.finished?f.finishTime-p.finishTime:f.finished?-1:p.finished?1:p.totalProgress-f.totalProgress),s=new Map;i.forEach((f,p)=>s.set(f.id,p+1)),t.textBaseline="top";const r=104;for(let f=0;f<e.cars.length;f++){const p=e.cars[f],v=6+f*r,m=s.get(p.id)??f+1;t.fillStyle=p.primaryColor,t.fillRect(v,4,8,18),t.fillStyle=p.accentColor,t.fillRect(v+2,4,3,18),t.font="bold 8px monospace",t.fillStyle=p.isHuman?"#ffe275":"#95a9c9";const g=p.isHuman?p.playerSlot===0?"P1":"P2":p.name;t.fillText(`${g} #${m}`,v+11,3),t.font="bold 9px monospace",t.fillStyle="#f2f6ff";const M=Math.min(p.lap,on);t.fillText(`L${M}/${on}`,v+11,14),t.fillStyle="#ffd54f",t.font="bold 8px monospace",t.fillText(`W:${p.wrenches}`,v+48,3),t.fillStyle="#8ce8b6",t.fillText(`${p.points}PT`,v+48,14),f<3&&(t.fillStyle="#202b40",t.fillRect(v+r-5,4,1,19))}const a=424,o=e.cars.find(f=>f.playerSlot===0)??e.cars[0],c=Pn[o.currentSurface];t.fillStyle="#1b2436",t.fillRect(a,3,62,10),t.fillStyle=c.particleColor,t.fillRect(a+2,5,4,6),t.font="bold 8px monospace",t.fillStyle="#f4f7fc",t.fillText(c.name.toUpperCase().slice(0,7),a+9,4);const l=Math.floor(e.raceTime/60),h=Math.floor(e.raceTime%60),d=Math.floor(e.raceTime*10%10),u=`${l}:${h.toString().padStart(2,"0")}.${d}`;t.font="bold 9px monospace",t.fillStyle="#a5c4eb",t.fillText(u,a+2,15)}drawMiniMap(e){const t=this.ctx,i=104,s=66,r=Pt-i-7,a=wn-s-7;t.save(),t.fillStyle="rgba(10, 14, 22, 0.78)",t.fillRect(r,a,i,s),t.strokeStyle="#4c6082",t.lineWidth=1,t.strokeRect(r+.5,a+.5,i-1,s-1);const o=(i-12)/ze,c=(s-10)/Ye,l=r+6,h=a+5,d=v=>l+v*o,u=v=>h+v*c,f=e.track.nodes;t.lineWidth=3;for(let v=0;v<f.length;v+=3){const m=f[v],g=f[(v+3)%f.length];t.strokeStyle=Pn[m.surface].particleColor,t.beginPath(),t.moveTo(d(m.x),u(m.y)),t.lineTo(d(g.x),u(g.y)),t.stroke()}const p=e.track.startNode;t.fillStyle="#ffffff",t.fillRect(Math.round(d(p.x))-2,Math.round(u(p.y))-2,4,4),t.fillStyle="#ffd54f";for(const v of e.wrenches)v.active&&t.fillRect(Math.round(d(v.x))-1,Math.round(u(v.y))-1,2,2);e.ghostPose&&(t.fillStyle="#6cf0ff",t.fillRect(Math.round(d(e.ghostPose.x))-2,Math.round(u(e.ghostPose.y))-2,3,3));for(const v of e.cars){const m=Math.round(d(v.x)),g=Math.round(u(v.y));t.fillStyle="#0a0e16",t.fillRect(m-3,g-3,6,6),t.fillStyle=v.primaryColor,t.fillRect(m-2,g-2,4,4)}t.restore()}drawPaceNote(e){const t=e.cars.find(v=>v.playerSlot===0);if(!t||t.crashTimer>0||t.respawnTimer>0)return;const i=e.track.nodes,s=i.length;let r=0,a="";for(let v=12;v<=38;v++){const m=i[(t.lastNodeIdx+v)%s];Math.abs(m.curvature)>Math.abs(r)&&(r=m.curvature),!a&&m.surface!==t.currentSurface&&(m.surface===5?a="MUD AHEAD":m.surface===6?a="WATER SPLASH":m.surface===7&&(a="SNOW / ICE"))}for(const v of e.track.ramps){const m=Math.hypot(v.x-t.x,v.y-t.y),g=(v.x-t.x)*Math.cos(t.angle)+(v.y-t.y)*Math.sin(t.angle);if(m<130&&g>24){a="JUMP AHEAD!";break}}let o="",c="#ffd54f";if(Math.abs(r)>.44)o=r>0?"HAIRPIN RIGHT >>>":"<<< HAIRPIN LEFT",c="#ff5252";else if(Math.abs(r)>.25)o=r>0?"HARD RIGHT >>":"<< HARD LEFT",c="#ffd54f";else if(a)o=a,c="#64d2ff";else return;const l=Math.abs(r)>.44&&Math.floor(e.time*10)%2===0,h=this.ctx;h.save(),h.font="bold 10px monospace";const d=h.measureText(o).width,u=Math.round(d+16),f=Math.round((Pt-u)*.5),p=Xt+7;h.fillStyle=l?"rgba(180, 32, 24, 0.88)":"rgba(12, 16, 26, 0.82)",h.fillRect(f,p,u,16),h.strokeStyle=c,h.lineWidth=1,h.strokeRect(f+.5,p+.5,u-1,15),h.fillStyle=l?"#ffffff":c,h.textAlign="center",h.textBaseline="middle",h.fillText(o,Pt*.5,p+8.5),h.restore()}drawTurboMeters(e){const t=this.ctx,i=e.cars.filter(s=>s.isHuman);if(i.length!==0)for(let s=0;s<i.length;s++){const r=i[s],a=s===0?8:Math.round(Pt*.5)+8,o=wn-19,c=78,l=12,h=Math.max(0,Math.min(1,r.turboEnergy/100)),d=r.boosting||h>=.5;t.save(),t.fillStyle="rgba(10, 14, 22, 0.82)",t.fillRect(a,o,c,l),t.strokeStyle=r.boosting?"#ff9d2e":d?"#5ce1ff":"#4a5770",t.lineWidth=1,t.strokeRect(a+.5,o+.5,c-1,l-1);const u=Math.round((c-4)*h);u>0&&(t.fillStyle=r.boosting?Math.floor(e.time*24)%2===0?"#ff8c24":"#ffe159":h>=.99?"#5ef29a":d?"#3ac8ff":"#3b5878",t.fillRect(a+2,o+2,u,l-4));const f=Math.round(a+c*.5);t.fillStyle=d?"rgba(255, 255, 255, 0.45)":"#ffd54f",t.fillRect(f,o+1,1,l-2);const p=r.boosting?"BOOST!":d?"TURBO [SHIFT]":"CHARGING";t.font="bold 7px monospace",t.textBaseline="middle",t.textAlign="center",t.fillStyle="#0c1018",t.fillText(p,a+c*.5+1,o+l*.5+1),t.fillStyle=d?"#ffffff":"#9eb2cc",t.fillText(p,a+c*.5,o+l*.5),t.restore()}}clearHUD(){this.ctx.clearRect(0,0,Pt,wn)}renderOverlayHUD(e,t,i,s){const r=this.ctx;if(r.clearRect(0,0,Pt,wn),t==="chase3d"&&i===2&&e.mode!=="timetrial"&&e.cars.length>=2&&(r.fillStyle="#121826",r.fillRect(Math.round(Pt*.5)-1,Xt,2,wn-Xt),r.fillStyle="#f2c94c",r.font="bold 8px monospace",r.textBaseline="top",r.fillText("P1",6,Xt+5),r.fillStyle="#64d2ff",r.fillText("P2",Math.round(Pt*.5)+6,Xt+5)),t==="chase3d"&&(this.drawMiniMap(e),(!e.lapToast||e.lapToast.timer<=0)&&this.drawPaceNote(e)),this.drawTurboMeters(e),this.drawArcadeHUD(e),e.lapToast&&e.lapToast.timer>0){const o=Math.min(1,e.lapToast.timer*1.5);r.save(),r.globalAlpha=o,r.font="bold 11px monospace";const c=Math.max(150,r.measureText(e.lapToast.text).width+20),l=Math.round((Pt-c)*.5),h=Xt+8;r.fillStyle="rgba(12, 16, 26, 0.88)",r.fillRect(l,h,c,19),r.strokeStyle=e.lapToast.good?"#5ef29a":"#f2c94c",r.lineWidth=1,r.strokeRect(l+.5,h+.5,c-1,18),r.fillStyle=e.lapToast.good?"#5ef29a":"#ffe275",r.textAlign="center",r.textBaseline="middle",r.fillText(e.lapToast.text,Pt*.5,h+10),r.restore()}}render(e){const t=this.ctx;t.imageSmoothingEnabled=!1;const i=e.shakeAmount>.2?Math.round((Math.random()-.5)*e.shakeAmount*2):0,s=e.shakeAmount>.2?Math.round((Math.random()-.5)*e.shakeAmount*2):0,r=e.interpAlpha,a=e.cars.find(v=>v.playerSlot===0)??e.cars[0],o=wn-Xt,c=a?a.prevX+(a.x-a.prevX)*r:ze*.5,l=a?a.prevY+(a.y-a.prevY)*r:Ye*.5,h=a?c+Math.cos(a.angle)*28:ze*.5,d=a?l+Math.sin(a.angle)*22:Ye*.5,u=Math.max(0,Math.min(ze-Pt,Math.round(h-Pt*.5))),f=Math.max(0,Math.min(Ye-o,Math.round(d-o*.5)));t.save(),t.beginPath(),t.rect(0,Xt,Pt,o),t.clip(),t.translate(i-u,Xt+s-f),t.drawImage(e.track.groundCanvas,0,0),t.drawImage(e.particles.decalGroundCanvas,0,0);const p=e.cars.some(v=>v.lap>=on);this.drawSpectators(e.track,e.time,p);for(const v of e.wrenches)v.active&&v.layer===0&&Ll(t,v.x,v.y,v.spinPhase);for(const v of e.powerUpBoxes){if(!v.active)continue;const m=Math.round(v.x),g=Math.round(v.y-Math.sin(v.spinPhase*1.4)*2);t.fillStyle="#38bdf8",t.fillRect(m-4,g-4,8,8),t.strokeStyle="#facc15",t.lineWidth=1,t.strokeRect(m-4,g-4,8,8),t.fillStyle="#ffffff",t.font="bold 7px monospace",t.fillText("?",m-2,g-3)}for(const v of e.powerUpHazards){const m=Math.round(v.x),g=Math.round(v.y-v.z*.7);v.kind==="oil"?(t.fillStyle="rgba(24, 16, 46, 0.85)",t.beginPath(),t.ellipse(m,g,v.radius*.8,v.radius*.6,0,0,Math.PI*2),t.fill()):v.kind==="mine"?(t.fillStyle="#1f2937",t.beginPath(),t.arc(m,g,4.5,0,Math.PI*2),t.fill(),t.fillStyle=Math.sin(e.time*18)>0?"#ff3b30":"#7f1d1d",t.beginPath(),t.arc(m,g,2,0,Math.PI*2),t.fill()):v.kind==="rocket"?(t.fillStyle="#ff3b30",t.fillRect(m-3,g-3,6,6),t.fillStyle="#fde047",t.fillRect(m-1,g-1,2,2)):v.kind==="ice_wave"?(t.fillStyle="#7dd3fc",t.beginPath(),t.arc(m,g,5,0,Math.PI*2),t.fill()):v.kind==="shockwave"&&(t.strokeStyle="#f472b6",t.lineWidth=2,t.beginPath(),t.arc(m,g,v.radius,0,Math.PI*2),t.stroke())}for(const v of e.props){if(!v.intact&&!v.flying)continue;const m=Math.round(v.x),g=Math.round(v.y-v.z*.7);v.kind==="cone"?(t.fillStyle="rgba(0,0,0,0.35)",t.fillRect(m-2,Math.round(v.y)+1,4,2),t.fillStyle="#ff5a1f",t.fillRect(m-2,g-2,4,4),t.fillStyle="#ffffff",t.fillRect(m-1,g-1,2,1)):(t.fillStyle="rgba(0,0,0,0.35)",t.fillRect(m-3,g-1,7,5),t.fillStyle="#e3b842",t.fillRect(m-4,g-3,7,5),t.fillStyle="#7d5022",t.fillRect(m-2,g-3,1,5),t.fillRect(m+1,g-3,1,5))}e.ghostPose&&e.ghostPose.layer===0&&e.ghostPose.z<=2&&this.drawGhostCar(e.ghostPose);for(const v of e.cars)v.layer===0&&v.z<=2&&this.drawCar(v,e.time,r);e.particles.render(t,0),e.tornado.active&&zd(t,e.tornado.x,e.tornado.y,e.tornado.phase),t.drawImage(e.track.bridgeCanvas,0,0),t.drawImage(e.particles.decalBridgeCanvas,0,0);for(const v of e.wrenches)v.active&&v.layer===1&&Ll(t,v.x,v.y,v.spinPhase);e.ghostPose&&(e.ghostPose.layer===1||e.ghostPose.z>2)&&this.drawGhostCar(e.ghostPose);for(const v of e.cars)(v.layer===1||v.z>2)&&this.drawCar(v,e.time,r);e.particles.render(t,1);for(const v of e.cars)v.respawnTimer>0&&Hd(t,v.x,v.y-v.z*.85-10,e.time);if(e.countdownValue!==null){const v=e.track.startNode,m=Math.max(40,Math.min(ze-40,Math.round(v.x))),g=Math.max(24,Math.min(Ye-24,Math.round(v.y-38)));t.fillStyle="#111622",t.fillRect(m-21,g-8,42,16),t.strokeStyle="#f2c94c",t.lineWidth=1,t.strokeRect(m-20.5,g-7.5,41,15);for(let M=0;M<3;M++){const b=m-14+M*14,x=e.countdownValue===0,E=e.countdownValue>0&&3-e.countdownValue>=M;t.fillStyle=x?"#4df58b":E?"#ff3b30":"#2c3445",t.fillRect(b-4,g-4,8,8)}}t.restore(),e.particles.renderWeather(t)}}function _f(n){const e=Math.floor(n/60),t=Math.floor(n%60),i=Math.floor(n*10%10);return`${e}:${t.toString().padStart(2,"0")}.${i}`}class bf{constructor(){I(this,"root",null);I(this,"nameplateEls",[]);I(this,"stageLabelEl",null);I(this,"timerEl",null);I(this,"leaderboardEl",null);I(this,"lastLeaderboardSig","");I(this,"sportsBannerEl",null);I(this,"sportsBannerIconEl",null);I(this,"sportsBannerEyebrowEl",null);I(this,"sportsBannerHeadlineEl",null);I(this,"sportsBannerSublineEl",null);I(this,"lastBannerId",-1);I(this,"broadcastFeedEl",null);I(this,"lastFeedSig","");I(this,"autoBtn",null);I(this,"lockBtn",null);I(this,"rtxBtn",null);I(this,"muteBtn",null);I(this,"onlinePillEl",null);I(this,"isOnline",!1);I(this,"altValEl",null);I(this,"spdValEl",null);I(this,"hdgValEl",null);I(this,"modePillEl",null);I(this,"perimeterPillEl",null);I(this,"reticleEl",null);I(this,"finishPillEl",null);I(this,"onSelectTrackCar",null)}mount(e,t,i,s,r,a,o,c=!1,l=!1){this.onSelectTrackCar=o.onSelectTrackCar,this.isOnline=c;const h=c?'<span class="online-hud-pill" id="spec-online-pill" style="display:none;"></span>':`
          <button class="mini-btn" id="spec-prev-stage" title="Previous Stage">&#8592;</button>
          <button class="mini-btn" id="spec-next-stage" title="Next Stage">&#8594;</button>
        `,d=c?"":'<button class="mini-btn" id="spec-restart-btn" title="Restart Race (R)">Restart</button>',u=c?"Lobby":"Menu";e.innerHTML=`
      <div class="spectator-hud" id="spec-hud-root">
        <div class="hud-nameplates" id="spec-nameplates">
          <div class="car-nameplate" id="spec-np-0" style="display:none;"></div>
          <div class="car-nameplate" id="spec-np-1" style="display:none;"></div>
          <div class="car-nameplate" id="spec-np-2" style="display:none;"></div>
          <div class="car-nameplate" id="spec-np-3" style="display:none;"></div>
        </div>

        <div class="spec-reticle" id="spec-reticle"></div>

        <div class="spec-top-left">
          <div class="spec-stage-card">
            <div class="spec-stage-top">
              <span class="spec-live-badge"><span class="pulse-dot"></span>${c?"LIVE SPEC":"DRONE CAM"}</span>
              <span class="spec-stage-name" id="spec-stage-label">${String(t+1).padStart(2,"0")} ${i}</span>
              <span class="spec-timer" id="spec-timer">0:00.0</span>
            </div>
            <div class="spec-tower" id="spec-leaderboard"></div>
          </div>
        </div>

        <div class="hud-actions spec-actions">
          ${h}
          <button class="mini-btn ${s?"spec-active-btn":""}" id="spec-auto-btn" title="Toggle Auto-Drone / Manual Pilot (P)">
            ${s?"Auto-Drone":"Manual Pilot"}
          </button>
          <button class="mini-btn ${r?"spec-active-btn":""}" id="spec-lock-btn" title="Toggle Mouse Free-Look">
            ${r?"Look Locked":"Free Look"}
          </button>
          ${d}
          <button class="mini-btn ${l?"rtx-active":""}" id="spec-rtx-btn" title="Toggle Insane GPU Ray-Tracing Graphics (G)">
            ${l?"RTX ON":"RTX"}
          </button>
          <button class="mini-btn" id="spec-mute-btn" title="Toggle Audio (M)">${a?"Muted":"Audio"}</button>
          <button class="mini-btn drone-back" id="spec-menu-btn" title="${c?"Return to Online Lobby (Esc)":"Main Menu (Esc)"}">${u}</button>
        </div>

        <div class="hud-center-col">
          <div class="sports-banner hidden" id="spec-sports-banner">
            <div class="sports-banner-icon" id="spec-sb-icon">🎯</div>
            <div class="sports-banner-body">
              <div class="sports-banner-eyebrow" id="spec-sb-eyebrow">RACE COMMENTARY</div>
              <div class="sports-banner-headline" id="spec-sb-headline"></div>
              <div class="sports-banner-subline" id="spec-sb-subline"></div>
            </div>
          </div>
          <div class="spec-finish-pill hidden" id="spec-finish-pill"></div>
        </div>

        <div class="broadcast-feed" id="spec-broadcast-feed"></div>

        <div class="spec-bottom-dock">
          <div class="spec-perimeter-pill hidden" id="spec-perimeter-pill">ARENA PERIMETER REACHED</div>
          <div class="spec-telemetry-bar">
            <span class="spec-tel-chip"><strong>ALT</strong> <span id="spec-alt">0m</span></span>
            <span class="spec-tel-chip"><strong>SPD</strong> <span id="spec-spd">0</span> km/h</span>
            <span class="spec-tel-chip"><strong>HDG</strong> <span id="spec-hdg">000°</span></span>
            <span class="spec-mode-pill" id="spec-mode-pill">MANUAL PILOT</span>
          </div>
          <div class="spec-controls-hint">
            <span><kbd>WASD</kbd> Fly</span>
            <span><kbd>Space</kbd>/<kbd>C</kbd> Altitude</span>
            <span><kbd>Drag</kbd> Look</span>
            <span><kbd>Shift</kbd> Fast</span>
            <span><kbd>1</kbd>-<kbd>4</kbd> Track Car</span>
            <span><kbd>F</kbd> Free Cam</span>
            <span><kbd>P</kbd> Auto-Pilot</span>
          </div>
        </div>
      </div>
    `,this.root=e.querySelector("#spec-hud-root"),this.nameplateEls=[0,1,2,3].map(p=>e.querySelector(`#spec-np-${p}`)).filter(p=>p!==null),this.stageLabelEl=e.querySelector("#spec-stage-label"),this.timerEl=e.querySelector("#spec-timer"),this.leaderboardEl=e.querySelector("#spec-leaderboard"),this.lastLeaderboardSig="",this.sportsBannerEl=e.querySelector("#spec-sports-banner"),this.sportsBannerIconEl=e.querySelector("#spec-sb-icon"),this.sportsBannerEyebrowEl=e.querySelector("#spec-sb-eyebrow"),this.sportsBannerHeadlineEl=e.querySelector("#spec-sb-headline"),this.sportsBannerSublineEl=e.querySelector("#spec-sb-subline"),this.lastBannerId=-1,this.broadcastFeedEl=e.querySelector("#spec-broadcast-feed"),this.lastFeedSig="",this.autoBtn=e.querySelector("#spec-auto-btn"),this.lockBtn=e.querySelector("#spec-lock-btn"),this.rtxBtn=e.querySelector("#spec-rtx-btn"),this.muteBtn=e.querySelector("#spec-mute-btn"),this.onlinePillEl=e.querySelector("#spec-online-pill"),this.altValEl=e.querySelector("#spec-alt"),this.spdValEl=e.querySelector("#spec-spd"),this.hdgValEl=e.querySelector("#spec-hdg"),this.modePillEl=e.querySelector("#spec-mode-pill"),this.perimeterPillEl=e.querySelector("#spec-perimeter-pill"),this.reticleEl=e.querySelector("#spec-reticle"),this.finishPillEl=e.querySelector("#spec-finish-pill");const f=(p,v)=>{var m;(m=e.querySelector(p))==null||m.addEventListener("click",g=>{g.stopPropagation(),v()})};f("#spec-prev-stage",o.onPrevStage),f("#spec-next-stage",o.onNextStage),f("#spec-auto-btn",o.onToggleAutoPilot),f("#spec-lock-btn",o.onTogglePointerLock),f("#spec-restart-btn",o.onRestartRace),f("#spec-rtx-btn",o.onToggleRtx),f("#spec-mute-btn",o.onToggleMute),f("#spec-menu-btn",o.onMenu)}unmount(){this.root=null,this.nameplateEls=[],this.leaderboardEl=null,this.sportsBannerEl=null,this.broadcastFeedEl=null,this.onSelectTrackCar=null}syncButtons(e,t,i,s){this.autoBtn&&(this.autoBtn.textContent=e?"Auto-Drone":"Manual Pilot",this.autoBtn.classList.toggle("spec-active-btn",e)),this.lockBtn&&(this.lockBtn.textContent=t?"Look Locked":"Free Look",this.lockBtn.classList.toggle("spec-active-btn",t)),this.rtxBtn&&s!==void 0&&(this.rtxBtn.textContent=s?"RTX ON":"RTX",this.rtxBtn.classList.toggle("rtx-active",s)),this.muteBtn&&(this.muteBtn.textContent=i?"Muted":"Audio")}updateNameplates(e){if(this.nameplateEls.length!==0)for(let t=0;t<this.nameplateEls.length;t++){const i=this.nameplateEls[t],s=e[t];if(!s){i.style.display="none";continue}i.style.display="inline-flex",i.style.transform=`translate3d(${s.screenX.toFixed(1)}px, ${s.screenY.toFixed(1)}px, 0) translate(-50%, -100%)`;const r=!!s.statusBadge;i.className=`car-nameplate ${s.isRemote?"remote":"ai"}${r?" has-status":""}`;const a=`${s.name}|${s.color}|${s.statusBadge??""}|${s.statusColor??""}`;if(i.dataset.sig!==a){i.dataset.sig=a,i.innerHTML="";const o=document.createElement("span");o.className="np-dot",o.style.background=s.color;const c=document.createElement("span");if(c.className="np-txt",c.textContent=s.name,i.appendChild(o),i.appendChild(c),s.statusBadge){const l=document.createElement("span");l.className="np-status-pill",l.textContent=s.statusBadge,l.style.background=s.statusColor??"#ff453a",i.appendChild(l)}}}}update(e,t){if(!this.root)return;if(this.onlinePillEl)if(this.isOnline&&e.onlineRoomCode){const s=e.onlinePingMs!==null&&e.onlinePingMs!==void 0?` · ${e.onlinePingMs}ms`:"";this.onlinePillEl.textContent=`SPECTATING · ${e.onlineRoomCode}${s}`,this.onlinePillEl.style.display="inline-flex"}else this.onlinePillEl.style.display="none";if(this.stageLabelEl&&(this.stageLabelEl.textContent=`${String(e.stageIndex+1).padStart(2,"0")} ${e.track.def.name}`),this.timerEl&&(this.timerEl.textContent=_f(e.raceTime)),this.leaderboardEl){const s=[...e.cars].sort((a,o)=>a.finished&&o.finished?a.finishOrder-o.finishOrder:a.finished?-1:o.finished?1:o.totalProgress-a.totalProgress),r=s.map(a=>`${a.id}:${Math.min(a.lap,on)}:${a.finished?1:0}:${t.trackCarId===a.id?1:0}`).join("|");if(r!==this.lastLeaderboardSig&&(this.lastLeaderboardSig=r,this.leaderboardEl.innerHTML="",s.forEach((a,o)=>{const c=document.createElement("button");c.className=`spec-tower-row${t.trackCarId===a.id?" tracked":""}`,c.title=`Click to track ${a.name}`,c.addEventListener("click",f=>{var p;f.stopPropagation(),(p=this.onSelectTrackCar)==null||p.call(this,a.id)});const l=document.createElement("span");l.className=`spec-pos p${o+1}`,l.textContent=`P${o+1}`;const h=document.createElement("span");h.className="spec-car-swatch",h.style.background=a.primaryColor;const d=document.createElement("span");d.className="spec-car-name",d.textContent=a.name;const u=document.createElement("span");u.className="spec-car-lap",u.textContent=a.finished?"FIN":`L${Math.min(a.lap,on)}/${on}`,c.append(l,h,d,u),this.leaderboardEl.appendChild(c)})),this.finishPillEl){const a=s[0];a&&a.finished?(this.finishPillEl.textContent=this.isOnline?`🏁 ${a.name} WON THE RACE! · Waiting for remaining drivers…`:`🏁 ${a.name} WON THE HEAT! · Press R for New Heat or → for Next Stage`,this.finishPillEl.classList.remove("hidden")):this.finishPillEl.classList.add("hidden")}}const i=e.sportsBanner&&e.sportsBanner.timer>0?e.sportsBanner:null;if(this.sportsBannerEl&&this.sportsBannerIconEl&&this.sportsBannerEyebrowEl&&this.sportsBannerHeadlineEl&&this.sportsBannerSublineEl)if(i){this.lastBannerId!==i.id&&(this.lastBannerId=i.id,this.sportsBannerEl.className=`sports-banner tone-${i.tone}`,this.sportsBannerEl.style.borderLeftColor=i.accentColor,this.sportsBannerEl.style.boxShadow=`0 12px 34px rgba(0, 0, 0, 0.55), 0 0 22px ${i.accentColor}44`,this.sportsBannerIconEl.textContent=i.icon,this.sportsBannerEyebrowEl.textContent=i.eyebrow,this.sportsBannerEyebrowEl.style.color=i.accentColor,this.sportsBannerHeadlineEl.textContent=i.headline,this.sportsBannerSublineEl.textContent=i.subline,this.sportsBannerSublineEl.style.display=i.subline?"block":"none",this.sportsBannerEl.offsetWidth,this.sportsBannerEl.classList.add("pop"));const s=Math.min(1,i.timer/.32);this.sportsBannerEl.style.opacity=s.toFixed(2)}else this.sportsBannerEl.className="sports-banner hidden",this.sportsBannerEl.style.opacity="0",this.lastBannerId=-1;if(this.broadcastFeedEl){const s=e.broadcastFeed??[],r=s.map(a=>`${a.id}:${a.timer<.4?"f":"v"}`).join("|");if(r!==this.lastFeedSig){this.lastFeedSig=r,this.broadcastFeedEl.innerHTML="";for(const a of s){const o=document.createElement("div");o.className=`feed-pill tone-${a.tone}${a.timer<.4?" fading":""}`,o.style.borderLeftColor=a.accentColor;const c=document.createElement("span");c.className="feed-icon",c.textContent=a.icon;const l=document.createElement("span");l.className="feed-text",l.textContent=a.text,o.append(c,l),this.broadcastFeedEl.appendChild(o)}}}if(this.altValEl&&(this.altValEl.textContent=`${t.altitudeM}m`),this.spdValEl&&(this.spdValEl.textContent=String(t.speedKmh)),this.hdgValEl&&(this.hdgValEl.textContent=`${String(t.yawDeg).padStart(3,"0")}°`),this.modePillEl){const s=t.trackCarId>=0?e.cars[t.trackCarId]:void 0;t.autoPilot?(this.modePillEl.textContent=s?`AUTO · ${s.name}`:"AUTO-DRONE",this.modePillEl.className="spec-mode-pill auto"):s?(this.modePillEl.textContent=`LOCKED · ${s.name}`,this.modePillEl.className="spec-mode-pill locked"):(this.modePillEl.textContent="MANUAL PILOT",this.modePillEl.className="spec-mode-pill manual")}this.perimeterPillEl&&this.perimeterPillEl.classList.toggle("hidden",!t.atPerimeter),this.reticleEl&&(this.reticleEl.classList.toggle("perimeter",t.atPerimeter),this.reticleEl.classList.toggle("hidden",t.autoPilot))}}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const qo="187",wf=0,Kl=1,Tf=2,Ur=1,Dh=2,Rs=3,Ri=0,ln=1,Tn=2,an=0,Ds=1,Vr=2,Zl=3,Jl=4,Ih=5,Un=100,Ef=101,Af=102,Rf=103,Cf=104,Cs=200,Pf=201,Lf=202,Df=203,kh=204,Nh=205,Qa=206,If=207,ja=208,kf=209,Nf=210,Uf=211,Ff=212,Bf=213,Of=214,eo=0,to=1,no=2,Fs=3,io=4,so=5,ro=6,ao=7,Uh=0,Hf=1,zf=2,ti=0,Ko=1,Zo=2,Jo=3,jr=4,Qo=5,jo=6,el=7,Fh=300,ts=301,Bs=302,fa=303,pa=304,si=1e3,Qn=1001,oo=1002,Lt=1003,Gf=1004,sr=1005,$t=1006,ma=1007,jn=1008,hn=1009,Bh=1010,Oh=1011,Os=1012,tl=1013,On=1014,An=1015,Gt=1016,nl=1017,il=1018,Ci=1020,Hh=35902,zh=35899,Gh=1021,Vh=1022,Rn=1023,mi=1026,ei=1027,sl=1028,rl=1029,Pi=1030,al=1031,ol=1033,Fr=33776,Br=33777,Or=33778,Hr=33779,lo=35840,co=35841,ho=35842,uo=35843,fo=36196,po=37492,mo=37496,go=37488,vo=37489,Wr=37490,xo=37491,yo=37808,Mo=37809,So=37810,_o=37811,bo=37812,wo=37813,To=37814,Eo=37815,Ao=37816,Ro=37817,Co=37818,Po=37819,Lo=37820,Do=37821,Io=36492,ko=36494,No=36495,Uo=36283,Fo=36284,Xr=36285,Bo=36286,Vf=3200,$r=0,Wf=1,ui="",jt="srgb",Yr="srgb-linear",qr="linear",_t="srgb",ga=7680,Xf=519,$f=512,Yf=513,qf=514,Wh=515,Kf=516,Zf=517,Xh=518,$h=519,Jf=35044,va=35048,Ql="300 es",Cn=2e3,Hs=2001;function Qf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function Kr(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function jf(){const n=Kr("canvas");return n.style.display="block",n}const jl={};function ec(...n){const e="THREE."+n.shift();console.log(e,...n)}function Yh(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function rt(...n){n=Yh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function xt(...n){n=Yh(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function zr(...n){const e=n.join(" ");e in jl||(jl[e]=!0,rt(...n))}function ep(n,e,t){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,t);break;default:i()}}setTimeout(r,t)})}const tp={[eo]:eo,[no]:ro,[io]:io,[Fs]:so,[to]:to,[ro]:no,[ao]:ao,[so]:Fs};class Ii{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const s=i[e];if(s!==void 0){const r=s.indexOf(t);r!==-1&&s.splice(r,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,e);e.target=null}}}const Zt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],xa=Math.PI/180,Oo=180/Math.PI;function os(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Zt[n&255]+Zt[n>>8&255]+Zt[n>>16&255]+Zt[n>>24&255]+"-"+Zt[e&255]+Zt[e>>8&255]+"-"+Zt[e>>16&15|64]+Zt[e>>24&255]+"-"+Zt[t&63|128]+Zt[t>>8&255]+"-"+Zt[t>>16&255]+Zt[t>>24&255]+Zt[i&255]+Zt[i>>8&255]+Zt[i>>16&255]+Zt[i>>24&255]).toLowerCase()}function ut(n,e,t){return Math.max(e,Math.min(t,n))}function np(n,e){return(n%e+e)%e}function ya(n,e,t){return(1-t)*n+t*e}function ip(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ll(n){switch(n.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function sp(n,e){if(e.constructor===Float32Array)return n;const t=ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(n/t,-1)}function rp(n,e){if(e.constructor===Float32Array)return n;const t=ll(e);if(t===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(n*t)}const xl=class xl{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6],this.y=s[1]*t+s[4]*i+s[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),s=Math.sin(t),r=this.x-e.x,a=this.y-e.y;return this.x=r*i-a*s+e.x,this.y=r*s+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};xl.prototype.isVector2=!0;let Ue=xl;class ls{constructor(e=0,t=0,i=0,s=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=s}static slerpFlat(e,t,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],p=r[a+2],v=r[a+3];if(d!==v||c!==u||l!==f||h!==p){let m=c*u+l*f+h*p+d*v;m<0&&(u=-u,f=-f,p=-p,v=-v,m=-m);let g=1-o;if(m<.9995){const M=Math.acos(m),b=Math.sin(M);g=Math.sin(g*M)/b,o=Math.sin(o*M)/b,c=c*g+u*o,l=l*g+f*o,h=h*g+p*o,d=d*g+v*o}else{c=c*g+u*o,l=l*g+f*o,h=h*g+p*o,d=d*g+v*o;const M=1/Math.sqrt(c*c+l*l+h*h+d*d);c*=M,l*=M,h*=M,d*=M}}e[t]=c,e[t+1]=l,e[t+2]=h,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,s,r,a){const o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],p=r[a+3];return e[t]=o*p+h*d+c*f-l*u,e[t+1]=c*p+h*u+l*d-o*f,e[t+2]=l*p+h*f+o*u-c*d,e[t+3]=h*p-o*d-c*u-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,s){return this._x=e,this._y=t,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,s=e._y,r=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),d=o(r/2),u=c(i/2),f=c(s/2),p=c(r/2);switch(a){case"XYZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"YXZ":this._x=u*h*d+l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"ZXY":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d-u*f*p;break;case"ZYX":this._x=u*h*d-l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d+u*f*p;break;case"YZX":this._x=u*h*d+l*f*p,this._y=l*f*d+u*h*p,this._z=l*h*p-u*f*d,this._w=l*h*d-u*f*p;break;case"XZY":this._x=u*h*d-l*f*p,this._y=l*f*d-u*h*p,this._z=l*h*p+u*f*d,this._w=l*h*d+u*f*p;break;default:rt("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,s=Math.sin(i);return this._x=e.x*s,this._y=e.y*s,this._z=e.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],s=t[4],r=t[8],a=t[1],o=t[5],c=t[9],l=t[2],h=t[6],d=t[10],u=i+o+d;if(u>0){const f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ut(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const s=Math.min(1,t/i);return this.slerp(e,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,s=e._y,r=e._z,a=e._w,o=t._x,c=t._y,l=t._z,h=t._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,s=e._y,r=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,s=-s,r=-r,a=-a,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),h=Math.sin(l);c=Math.sin(c*l)/h,t=Math.sin(t*l)/h,this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+s*t,this._z=this._z*c+r*t,this._w=this._w*c+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(e),s*Math.cos(e),r*Math.sin(t),r*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const yl=class yl{constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(tc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(tc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6]*s,this.y=r[1]*t+r[4]*i+r[7]*s,this.z=r[2]*t+r[5]*i+r[8]*s,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=e.elements,a=1/(r[3]*t+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*t+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*t+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*t+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,s=this.z,r=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*s-o*i),h=2*(o*t-r*s),d=2*(r*i-a*t);return this.x=t+c*l+a*d-o*h,this.y=i+c*h+o*l-r*d,this.z=s+c*d+r*h-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,s=this.z,r=e.elements;return this.x=r[0]*t+r[4]*i+r[8]*s,this.y=r[1]*t+r[5]*i+r[9]*s,this.z=r[2]*t+r[6]*i+r[10]*s,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,s=e.y,r=e.z,a=t.x,o=t.y,c=t.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Ma.copy(this).projectOnVector(e),this.sub(Ma)}reflect(e){return this.sub(Ma.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ut(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,s=this.z-e.z;return t*t+i*i+s*s}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const s=Math.sin(t)*e;return this.x=s*Math.sin(i),this.y=Math.cos(t)*e,this.z=s*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),s=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=s,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};yl.prototype.isVector3=!0;let J=yl;const Ma=new J,tc=new ls,Ml=class Ml{constructor(e,t,i,s,r,a,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l)}set(e,t,i,s,r,a,o,c,l){const h=this.elements;return h[0]=e,h[1]=s,h[2]=o,h[3]=t,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],d=i[7],u=i[2],f=i[5],p=i[8],v=s[0],m=s[3],g=s[6],M=s[1],b=s[4],x=s[7],E=s[2],T=s[5],y=s[8];return r[0]=a*v+o*M+c*E,r[3]=a*m+o*b+c*T,r[6]=a*g+o*x+c*y,r[1]=l*v+h*M+d*E,r[4]=l*m+h*b+d*T,r[7]=l*g+h*x+d*y,r[2]=u*v+f*M+p*E,r[5]=u*m+f*b+p*T,r[8]=u*g+f*x+p*y,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8];return t*a*h-t*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=h*a-o*l,u=o*c-h*r,f=l*r-a*c,p=t*d+i*u+s*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/p;return e[0]=d*v,e[1]=(s*l-h*i)*v,e[2]=(o*i-s*a)*v,e[3]=u*v,e[4]=(h*t-s*c)*v,e[5]=(s*r-o*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(a*t-i*r)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,s,r,a,o){const c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-s*l,s*c,-s*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return zr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Sa.makeScale(e,t)),this}rotate(e){return zr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Sa.makeRotation(-e)),this}translate(e,t){return zr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Sa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<9;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}};Ml.prototype.isMatrix3=!0;let ot=Ml;const Sa=new ot,nc=new ot().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),ic=new ot().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function ap(){const n={enabled:!0,workingColorSpace:Yr,spaces:{},convert:function(s,r,a){return this.enabled===!1||r===a||!r||!a||(this.spaces[r].transfer===_t&&(s.r=ni(s.r),s.g=ni(s.g),s.b=ni(s.b)),this.spaces[r].primaries!==this.spaces[a].primaries&&(s.applyMatrix3(this.spaces[r].toXYZ),s.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===_t&&(s.r=es(s.r),s.g=es(s.g),s.b=es(s.b))),s},workingToColorSpace:function(s,r){return this.convert(s,this.workingColorSpace,r)},colorSpaceToWorking:function(s,r){return this.convert(s,r,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===ui?qr:this.spaces[s].transfer},getToneMappingMode:function(s){return this.spaces[s].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(s,r=this.workingColorSpace){return s.fromArray(this.spaces[r].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,r,a){return s.copy(this.spaces[a].fromXYZ).multiply(this.spaces[r].toXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Yr]:{primaries:e,whitePoint:i,transfer:qr,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:jt},outputColorSpaceConfig:{drawingBufferColorSpace:jt}},[jt]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:nc,fromXYZ:ic,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:jt}}}),n}const mt=ap();function ni(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function es(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Bi;class op{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Bi===void 0&&(Bi=Kr("canvas")),Bi.width=e.width,Bi.height=e.height;const s=Bi.getContext("2d");e instanceof ImageData?s.putImageData(e,0,0):s.drawImage(e,0,0,e.width,e.height),i=Bi}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Kr("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const s=i.getImageData(0,0,e.width,e.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ni(r[a]/255)*255;return i.putImageData(s,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ni(t[i]/255)*255):t[i]=ni(t[i]);return{data:t,width:e.width,height:e.height}}else return rt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let lp=0;class cl{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=os(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width||0,t.height||0,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(_a(s[a].image)):r.push(_a(s[a]))}else r=_a(s);i.url=r}return t||(e.images[this.uuid]=i),i}}function _a(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?op.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(rt("Texture: Unable to serialize Texture."),{})}let cp=0;const ba=new J;class en extends Ii{constructor(e=en.DEFAULT_IMAGE,t=en.DEFAULT_MAPPING,i=Qn,s=Qn,r=$t,a=jn,o=Rn,c=hn,l=en.DEFAULT_ANISOTROPY,h=ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cp++}),this.uuid=os(),this.name="",this.source=new cl(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ue(0,0),this.repeat=new Ue(1,1),this.center=new Ue(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ot,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ba).x}get height(){return this.source.getSize(ba).y}get depth(){return this.source.getSize(ba).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){rt(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){rt(`Texture.setValues(): property '${t}' does not exist.`);continue}s&&i&&s.isVector2&&i.isVector2||s&&i&&s.isVector3&&i.isVector3||s&&i&&s.isMatrix3&&i.isMatrix3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Fh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case si:e.x=e.x-Math.floor(e.x);break;case Qn:e.x=e.x<0?0:1;break;case oo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case si:e.y=e.y-Math.floor(e.y);break;case Qn:e.y=e.y<0?0:1;break;case oo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}en.DEFAULT_IMAGE=null;en.DEFAULT_MAPPING=Fh;en.DEFAULT_ANISOTROPY=1;const Sl=class Sl{constructor(e=0,t=0,i=0,s=1){this.x=e,this.y=t,this.z=i,this.w=s}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,s){return this.x=e,this.y=t,this.z=i,this.w=s,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,s=this.z,r=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*t+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*t+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*t+a[7]*i+a[11]*s+a[15]*r,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,s,r;const c=e.elements,l=c[0],h=c[4],d=c[8],u=c[1],f=c[5],p=c[9],v=c[2],m=c[6],g=c[10];if(Math.abs(h-u)<.01&&Math.abs(d-v)<.01&&Math.abs(p-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+v)<.1&&Math.abs(p+m)<.1&&Math.abs(l+f+g-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const b=(l+1)/2,x=(f+1)/2,E=(g+1)/2,T=(h+u)/4,y=(d+v)/4,w=(p+m)/4;return b>x&&b>E?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=T/i,r=y/i):x>E?x<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),i=T/s,r=w/s):E<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(E),i=y/r,s=w/r),this.set(i,s,r,t),this}let M=Math.sqrt((m-p)*(m-p)+(d-v)*(d-v)+(u-h)*(u-h));return Math.abs(M)<.001&&(M=1),this.x=(m-p)/M,this.y=(d-v)/M,this.z=(u-h)/M,this.w=Math.acos((l+f+g-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ut(this.x,e.x,t.x),this.y=ut(this.y,e.y,t.y),this.z=ut(this.z,e.z,t.z),this.w=ut(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ut(this.x,e,t),this.y=ut(this.y,e,t),this.z=ut(this.z,e,t),this.w=ut(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ut(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Sl.prototype.isVector4=!0;let Rt=Sl;class hp extends Ii{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:$t,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t),this.textures=[];const s=i.count;for(let r=0;r<s;r++)this.textures[r]=new en({width:e,height:t,depth:i.depth}),this.textures[r].isRenderTargetTexture=!0,this.textures[r].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:$t,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=e,this.textures[s].image.height=t,this.textures[s].image.depth=i,this.textures[s].isData3DTexture!==!0&&(this.textures[s].isArrayTexture=this.textures[s].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const s=Object.assign({},e.textures[t].image);this.textures[t].source=new cl(s)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Yt extends hp{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class qh extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class dp extends en{constructor(e=null,t=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:s},this.magFilter=Lt,this.minFilter=Lt,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}const Qr=class Qr{constructor(e,t,i,s,r,a,o,c,l,h,d,u,f,p,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,s,r,a,o,c,l,h,d,u,f,p,v,m)}set(e,t,i,s,r,a,o,c,l,h,d,u,f,p,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=s,g[1]=r,g[5]=a,g[9]=o,g[13]=c,g[2]=l,g[6]=h,g[10]=d,g[14]=u,g[3]=f,g[7]=p,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Qr().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,s=1/Oi.setFromMatrixColumn(e,0).length(),r=1/Oi.setFromMatrixColumn(e,1).length(),a=1/Oi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*s,t[1]=i[1]*s,t[2]=i[2]*s,t[3]=0,t[4]=i[4]*r,t[5]=i[5]*r,t[6]=i[6]*r,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,s=e.y,r=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(e.order==="XYZ"){const u=a*h,f=a*d,p=o*h,v=o*d;t[0]=c*h,t[4]=-c*d,t[8]=l,t[1]=f+p*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=p+f*l,t[10]=a*c}else if(e.order==="YXZ"){const u=c*h,f=c*d,p=l*h,v=l*d;t[0]=u+v*o,t[4]=p*o-f,t[8]=a*l,t[1]=a*d,t[5]=a*h,t[9]=-o,t[2]=f*o-p,t[6]=v+u*o,t[10]=a*c}else if(e.order==="ZXY"){const u=c*h,f=c*d,p=l*h,v=l*d;t[0]=u-v*o,t[4]=-a*d,t[8]=p+f*o,t[1]=f+p*o,t[5]=a*h,t[9]=v-u*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const u=a*h,f=a*d,p=o*h,v=o*d;t[0]=c*h,t[4]=p*l-f,t[8]=u*l+v,t[1]=c*d,t[5]=v*l+u,t[9]=f*l-p,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const u=a*c,f=a*l,p=o*c,v=o*l;t[0]=c*h,t[4]=v-u*d,t[8]=p*d+f,t[1]=d,t[5]=a*h,t[9]=-o*h,t[2]=-l*h,t[6]=f*d+p,t[10]=u-v*d}else if(e.order==="XZY"){const u=a*c,f=a*l,p=o*c,v=o*l;t[0]=c*h,t[4]=-d,t[8]=l*h,t[1]=u*d+v,t[5]=a*h,t[9]=f*d-p,t[2]=p*d-f,t[6]=o*h,t[10]=v*d+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(up,e,fp)}lookAt(e,t,i){const s=this.elements;return dn.subVectors(e,t),dn.lengthSq()===0&&(dn.z=1),dn.normalize(),ai.crossVectors(i,dn),ai.lengthSq()===0&&(Math.abs(i.z)===1?dn.x+=1e-4:dn.z+=1e-4,dn.normalize(),ai.crossVectors(i,dn)),ai.normalize(),rr.crossVectors(dn,ai),s[0]=ai.x,s[4]=rr.x,s[8]=dn.x,s[1]=ai.y,s[5]=rr.y,s[9]=dn.y,s[2]=ai.z,s[6]=rr.z,s[10]=dn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,s=t.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],d=i[5],u=i[9],f=i[13],p=i[2],v=i[6],m=i[10],g=i[14],M=i[3],b=i[7],x=i[11],E=i[15],T=s[0],y=s[4],w=s[8],D=s[12],R=s[1],P=s[5],k=s[9],N=s[13],L=s[2],V=s[6],Y=s[10],G=s[14],ae=s[3],$=s[7],se=s[11],q=s[15];return r[0]=a*T+o*R+c*L+l*ae,r[4]=a*y+o*P+c*V+l*$,r[8]=a*w+o*k+c*Y+l*se,r[12]=a*D+o*N+c*G+l*q,r[1]=h*T+d*R+u*L+f*ae,r[5]=h*y+d*P+u*V+f*$,r[9]=h*w+d*k+u*Y+f*se,r[13]=h*D+d*N+u*G+f*q,r[2]=p*T+v*R+m*L+g*ae,r[6]=p*y+v*P+m*V+g*$,r[10]=p*w+v*k+m*Y+g*se,r[14]=p*D+v*N+m*G+g*q,r[3]=M*T+b*R+x*L+E*ae,r[7]=M*y+b*P+x*V+E*$,r[11]=M*w+b*k+x*Y+E*se,r[15]=M*D+b*N+x*G+E*q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[12],a=e[1],o=e[5],c=e[9],l=e[13],h=e[2],d=e[6],u=e[10],f=e[14],p=e[3],v=e[7],m=e[11],g=e[15],M=c*f-l*u,b=o*f-l*d,x=o*u-c*d,E=a*f-l*h,T=a*u-c*h,y=a*d-o*h;return t*(v*M-m*b+g*x)-i*(p*M-m*E+g*T)+s*(p*b-v*E+g*y)-r*(p*x-v*T+m*y)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],s=e[8],r=e[1],a=e[5],o=e[9],c=e[2],l=e[6],h=e[10];return t*(a*h-o*l)-i*(r*h-o*c)+s*(r*l-a*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const s=this.elements;return e.isVector3?(s[12]=e.x,s[13]=e.y,s[14]=e.z):(s[12]=e,s[13]=t,s[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],s=e[2],r=e[3],a=e[4],o=e[5],c=e[6],l=e[7],h=e[8],d=e[9],u=e[10],f=e[11],p=e[12],v=e[13],m=e[14],g=e[15],M=t*o-i*a,b=t*c-s*a,x=t*l-r*a,E=i*c-s*o,T=i*l-r*o,y=s*l-r*c,w=h*v-d*p,D=h*m-u*p,R=h*g-f*p,P=d*m-u*v,k=d*g-f*v,N=u*g-f*m,L=M*N-b*k+x*P+E*R-T*D+y*w;if(L===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/L;return e[0]=(o*N-c*k+l*P)*V,e[1]=(s*k-i*N-r*P)*V,e[2]=(v*y-m*T+g*E)*V,e[3]=(u*T-d*y-f*E)*V,e[4]=(c*R-a*N-l*D)*V,e[5]=(t*N-s*R+r*D)*V,e[6]=(m*x-p*y-g*b)*V,e[7]=(h*y-u*x+f*b)*V,e[8]=(a*k-o*R+l*w)*V,e[9]=(i*R-t*k-r*w)*V,e[10]=(p*T-v*x+g*M)*V,e[11]=(d*x-h*T-f*M)*V,e[12]=(o*D-a*P-c*w)*V,e[13]=(t*P-i*D+s*w)*V,e[14]=(v*b-p*E-m*M)*V,e[15]=(h*E-d*b+u*M)*V,this}scale(e){const t=this.elements,i=e.x,s=e.y,r=e.z;return t[0]*=i,t[4]*=s,t[8]*=r,t[1]*=i,t[5]*=s,t[9]*=r,t[2]*=i,t[6]*=s,t[10]*=r,t[3]*=i,t[7]*=s,t[11]*=r,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],s=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,s))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),s=Math.sin(t),r=1-i,a=e.x,o=e.y,c=e.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,s,r,a){return this.set(1,i,r,0,e,1,a,0,t,s,1,0,0,0,0,1),this}compose(e,t,i){const s=this.elements,r=t._x,a=t._y,o=t._z,c=t._w,l=r+r,h=a+a,d=o+o,u=r*l,f=r*h,p=r*d,v=a*h,m=a*d,g=o*d,M=c*l,b=c*h,x=c*d,E=i.x,T=i.y,y=i.z;return s[0]=(1-(v+g))*E,s[1]=(f+x)*E,s[2]=(p-b)*E,s[3]=0,s[4]=(f-x)*T,s[5]=(1-(u+g))*T,s[6]=(m+M)*T,s[7]=0,s[8]=(p+b)*y,s[9]=(m-M)*y,s[10]=(1-(u+v))*y,s[11]=0,s[12]=e.x,s[13]=e.y,s[14]=e.z,s[15]=1,this}decompose(e,t,i){const s=this.elements;e.x=s[12],e.y=s[13],e.z=s[14];const r=this.determinantAffine();if(r===0)return i.set(1,1,1),t.identity(),this;let a=Oi.set(s[0],s[1],s[2]).length();const o=Oi.set(s[4],s[5],s[6]).length(),c=Oi.set(s[8],s[9],s[10]).length();r<0&&(a=-a),Mn.copy(this);const l=1/a,h=1/o,d=1/c;return Mn.elements[0]*=l,Mn.elements[1]*=l,Mn.elements[2]*=l,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=d,Mn.elements[9]*=d,Mn.elements[10]*=d,t.setFromRotationMatrix(Mn),i.x=a,i.y=o,i.z=c,this}makePerspective(e,t,i,s,r,a,o=Cn,c=!1){const l=this.elements,h=2*r/(t-e),d=2*r/(i-s),u=(t+e)/(t-e),f=(i+s)/(i-s);let p,v;if(c)p=r/(a-r),v=a*r/(a-r);else if(o===Cn)p=-(a+r)/(a-r),v=-2*a*r/(a-r);else if(o===Hs)p=-a/(a-r),v=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=d,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,s,r,a,o=Cn,c=!1){const l=this.elements,h=2/(t-e),d=2/(i-s),u=-(t+e)/(t-e),f=-(i+s)/(i-s);let p,v;if(c)p=1/(a-r),v=a/(a-r);else if(o===Cn)p=-2/(a-r),v=-(a+r)/(a-r);else if(o===Hs)p=-1/(a-r),v=-r/(a-r);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=d,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=p,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let s=0;s<16;s++)if(t[s]!==i[s])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}};Qr.prototype.isMatrix4=!0;let St=Qr;const Oi=new J,Mn=new St,up=new J(0,0,0),fp=new J(1,1,1),ai=new J,rr=new J,dn=new J,sc=new St,rc=new ls;class gi{constructor(e=0,t=0,i=0,s=gi.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=s}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,s=this._order){return this._x=e,this._y=t,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const s=e.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(t){case"XYZ":this._y=Math.asin(ut(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ut(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(ut(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ut(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(ut(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ut(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:rt("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return sc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(sc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return rc.setFromEuler(this),this.setFromQuaternion(rc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}gi.DEFAULT_ORDER="XYZ";class Kh{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let pp=0;const ac=new J,Hi=new ls,Wn=new St,ar=new J,xs=new J,mp=new J,gp=new ls,oc=new J(1,0,0),lc=new J(0,1,0),cc=new J(0,0,1),hc={type:"added"},vp={type:"removed"},zi={type:"childadded",child:null},wa={type:"childremoved",child:null};class Vt extends Ii{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:pp++}),this.uuid=os(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Vt.DEFAULT_UP.clone();const e=new J,t=new gi,i=new ls,s=new J(1,1,1);function r(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new St},normalMatrix:{value:new ot}}),this.matrix=new St,this.matrixWorld=new St,this.matrixAutoUpdate=Vt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Kh,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.multiply(Hi),this}rotateOnWorldAxis(e,t){return Hi.setFromAxisAngle(e,t),this.quaternion.premultiply(Hi),this}rotateX(e){return this.rotateOnAxis(oc,e)}rotateY(e){return this.rotateOnAxis(lc,e)}rotateZ(e){return this.rotateOnAxis(cc,e)}translateOnAxis(e,t){return ac.copy(e).applyQuaternion(this.quaternion),this.position.add(ac.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oc,e)}translateY(e){return this.translateOnAxis(lc,e)}translateZ(e){return this.translateOnAxis(cc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?ar.copy(e):ar.set(e,t,i);const s=this.parent;this.updateWorldMatrix(!0,!1),xs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(xs,ar,this.up):Wn.lookAt(ar,xs,this.up),this.quaternion.setFromRotationMatrix(Wn),s&&(Wn.extractRotation(s.matrixWorld),Hi.setFromRotationMatrix(Wn),this.quaternion.premultiply(Hi.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(xt("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(hc),zi.child=e,this.dispatchEvent(zi),zi.child=null):xt("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vp),wa.child=e,this.dispatchEvent(wa),wa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(hc),zi.child=e,this.dispatchEvent(zi),zi.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,s=this.children.length;i<s;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,e,mp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xs,gp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,s=e.z,r=this.matrix.elements;r[12]+=t-r[0]*t-r[4]*i-r[8]*s,r[13]+=i-r[1]*t-r[5]*i-r[9]*s,r[14]+=s-r[2]*t-r[6]*i-r[10]*s}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,s=t.length;i<s;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const s=this.parent;if(e===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const r=this.children;for(let a=0,o=r.length;a<o;a++)r[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const s={};s.uuid=this.uuid,s.type=this.type,s.name=this.name,s.castShadow=this.castShadow,s.receiveShadow=this.receiveShadow,s.visible=this.visible,s.frustumCulled=this.frustumCulled,s.renderOrder=this.renderOrder,s.static=this.static,s.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.pivot!==null&&(s.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(s.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(s.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),s.instanceInfo=this._instanceInfo.map(o=>({...o})),s.availableInstanceIds=this._availableInstanceIds.slice(),s.availableGeometryIds=this._availableGeometryIds.slice(),s.nextIndexStart=this._nextIndexStart,s.nextVertexStart=this._nextVertexStart,s.geometryCount=this._geometryCount,s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.matricesTexture=this._matricesTexture.toJSON(e),s.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(s.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(s.boundingBox=this.boundingBox.toJSON()));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){const d=c[l];r(e.shapes,d)}else r(e.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(e.materials,this.material[c]));s.material=o}else s.material=r(e.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];s.animations.push(r(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),h=a(e.images),d=a(e.shapes),u=a(e.skeletons),f=a(e.animations),p=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),p.length>0&&(i.nodes=p)}return i.object=s,i;function a(o){const c=[];for(const l in o){const h=o[l];delete h.metadata,c.push(h)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const s=e.children[i];this.add(s.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Vt.DEFAULT_UP=new J(0,1,0);Vt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Vt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class vt extends Vt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const xp={type:"move"};class Ta{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new vt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new vt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new J,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new J),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new vt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new J,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new J,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let s=null,r=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),g=this._getHandJoint(l,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.quaternion,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const h=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,p=.005;l.inputState.pinching&&u>f+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=f-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.quaternion,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(s=t.getPose(e.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(xp)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new vt;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},oi={h:0,s:0,l:0},or={h:0,s:0,l:0};function Ea(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class it{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const s=e;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,mt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,s=mt.workingColorSpace){return this.r=e,this.g=t,this.b=i,mt.colorSpaceToWorking(this,s),this}setHSL(e,t,i,s=mt.workingColorSpace){if(e=np(e,1),t=ut(t,0,1),i=ut(i,0,1),t===0)this.r=this.g=this.b=i;else{const r=i<=.5?i*(1+t):i+t-i*t,a=2*i-r;this.r=Ea(a,r,e+1/3),this.g=Ea(a,r,e),this.b=Ea(a,r,e-1/3)}return mt.colorSpaceToWorking(this,s),this}setStyle(e,t=jt){function i(r){r!==void 0&&parseFloat(r)<1&&rt("Color: Alpha component of "+e+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(e)){let r;const a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseFloat(r[1]))/100,Math.min(100,parseFloat(r[2]))/100,Math.min(100,parseFloat(r[3]))/100,t);break;case"hsl":case"hsla":if(r=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:rt("Color: Unknown color model "+e)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(e)){const r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(r,16),t);rt("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=jt){const i=Zh[e.toLowerCase()];return i!==void 0?this.setHex(i,t):rt("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ni(e.r),this.g=ni(e.g),this.b=ni(e.b),this}copyLinearToSRGB(e){return this.r=es(e.r),this.g=es(e.g),this.b=es(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=jt){return mt.workingToColorSpace(Jt.copy(this),e),Math.round(ut(Jt.r*255,0,255))*65536+Math.round(ut(Jt.g*255,0,255))*256+Math.round(ut(Jt.b*255,0,255))}getHexString(e=jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=mt.workingColorSpace){mt.workingToColorSpace(Jt.copy(this),t);const i=Jt.r,s=Jt.g,r=Jt.b,a=Math.max(i,s,r),o=Math.min(i,s,r);let c,l;const h=(o+a)/2;if(o===a)c=0,l=0;else{const d=a-o;switch(l=h<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return e.h=c,e.s=l,e.l=h,e}getRGB(e,t=mt.workingColorSpace){return mt.workingToColorSpace(Jt.copy(this),t),e.r=Jt.r,e.g=Jt.g,e.b=Jt.b,e}getStyle(e=jt){mt.workingToColorSpace(Jt.copy(this),e);const t=Jt.r,i=Jt.g,s=Jt.b;return e!==jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(e,t,i){return this.getHSL(oi),this.setHSL(oi.h+e,oi.s+t,oi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(oi),e.getHSL(or);const i=ya(oi.h,or.h,t),s=ya(oi.s,or.s,t),r=ya(oi.l,or.l,t);return this.setHSL(i,s,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,s=this.b,r=e.elements;return this.r=r[0]*t+r[3]*i+r[6]*s,this.g=r[1]*t+r[4]*i+r[7]*s,this.b=r[2]*t+r[5]*i+r[8]*s,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Jt=new it;it.NAMES=Zh;class hl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new it(e),this.near=t,this.far=i}clone(){return new hl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class dc extends Vt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentIntensity=1,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background!==null?e.background.clone():null,this.environment=e.environment!==null?e.environment.clone():null,this.fog=e.fog!==null?e.fog.clone():null,this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial!==null?e.overrideMaterial.clone():null,this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Sn=new J,Xn=new J,Aa=new J,$n=new J,Gi=new J,Vi=new J,uc=new J,Ra=new J,Ca=new J,Pa=new J,La=new Rt,Da=new Rt,Ia=new Rt;class En{constructor(e=new J,t=new J,i=new J){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,s){s.subVectors(i,t),Sn.subVectors(e,t),s.cross(Sn);const r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(e,t,i,s,r){Sn.subVectors(s,t),Xn.subVectors(i,t),Aa.subVectors(e,t);const a=Sn.dot(Sn),o=Sn.dot(Xn),c=Sn.dot(Aa),l=Xn.dot(Xn),h=Xn.dot(Aa),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;const u=1/d,f=(l*c-o*h)*u,p=(a*h-o*c)*u;return r.set(1-f-p,p,f)}static containsPoint(e,t,i,s){return this.getBarycoord(e,t,i,s,$n)===null?!1:$n.x>=0&&$n.y>=0&&$n.x+$n.y<=1}static getInterpolation(e,t,i,s,r,a,o,c){return this.getBarycoord(e,t,i,s,$n)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,$n.x),c.addScaledVector(a,$n.y),c.addScaledVector(o,$n.z),c)}static getInterpolatedAttribute(e,t,i,s,r,a){return La.setScalar(0),Da.setScalar(0),Ia.setScalar(0),La.fromBufferAttribute(e,t),Da.fromBufferAttribute(e,i),Ia.fromBufferAttribute(e,s),a.setScalar(0),a.addScaledVector(La,r.x),a.addScaledVector(Da,r.y),a.addScaledVector(Ia,r.z),a}static isFrontFacing(e,t,i,s){return Sn.subVectors(i,t),Xn.subVectors(e,t),Sn.cross(Xn).dot(s)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,s){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[s]),this}setFromAttributeAndIndices(e,t,i,s){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,s),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Sn.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),Sn.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return En.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return En.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,s,r){return En.getInterpolation(e,this.a,this.b,this.c,t,i,s,r)}containsPoint(e){return En.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return En.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,s=this.b,r=this.c;let a,o;Gi.subVectors(s,i),Vi.subVectors(r,i),Ra.subVectors(e,i);const c=Gi.dot(Ra),l=Vi.dot(Ra);if(c<=0&&l<=0)return t.copy(i);Ca.subVectors(e,s);const h=Gi.dot(Ca),d=Vi.dot(Ca);if(h>=0&&d<=h)return t.copy(s);const u=c*d-h*l;if(u<=0&&c>=0&&h<=0&&c-h>0)return a=c/(c-h),t.copy(i).addScaledVector(Gi,a);Pa.subVectors(e,r);const f=Gi.dot(Pa),p=Vi.dot(Pa);if(p>=0&&f<=p)return t.copy(r);const v=f*l-c*p;if(v<=0&&l>=0&&p<=0)return o=l/(l-p),t.copy(i).addScaledVector(Vi,o);const m=h*p-f*d;if(m<=0&&d-h>=0&&f-p>=0)return uc.subVectors(r,s),o=(d-h)/(d-h+(f-p)),t.copy(s).addScaledVector(uc,o);const g=1/(m+v+u);return a=v*g,o=u*g,t.copy(i).addScaledVector(Gi,a).addScaledVector(Vi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class ki{constructor(e=new J(1/0,1/0,1/0),t=new J(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(_n.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(_n.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=_n.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const r=i.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let a=0,o=r.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(e.matrixWorld),this.expandByPoint(_n);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),lr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),lr.copy(i.boundingBox)),lr.applyMatrix4(e.matrixWorld),this.union(lr)}const s=e.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,_n),_n.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ys),cr.subVectors(this.max,ys),Wi.subVectors(e.a,ys),Xi.subVectors(e.b,ys),$i.subVectors(e.c,ys),li.subVectors(Xi,Wi),ci.subVectors($i,Xi),Si.subVectors(Wi,$i);let t=[0,-li.z,li.y,0,-ci.z,ci.y,0,-Si.z,Si.y,li.z,0,-li.x,ci.z,0,-ci.x,Si.z,0,-Si.x,-li.y,li.x,0,-ci.y,ci.x,0,-Si.y,Si.x,0];return!ka(t,Wi,Xi,$i,cr)||(t=[1,0,0,0,1,0,0,0,1],!ka(t,Wi,Xi,$i,cr))?!1:(hr.crossVectors(li,ci),t=[hr.x,hr.y,hr.z],ka(t,Wi,Xi,$i,cr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,_n).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(_n).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Yn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Yn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Yn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Yn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Yn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Yn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Yn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Yn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Yn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Yn=[new J,new J,new J,new J,new J,new J,new J,new J],_n=new J,lr=new ki,Wi=new J,Xi=new J,$i=new J,li=new J,ci=new J,Si=new J,ys=new J,cr=new J,hr=new J,_i=new J;function ka(n,e,t,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){_i.fromArray(n,r);const o=s.x*Math.abs(_i.x)+s.y*Math.abs(_i.y)+s.z*Math.abs(_i.z),c=e.dot(_i),l=t.dot(_i),h=i.dot(_i);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}const It=new J,dr=new Ue;let yp=0;class pi extends Ii{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:yp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jf,this.updateRanges=[],this.gpuType=An,this.version=0,this._normalizationScale=e!==void 0?ll(e):void 0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[e+s]=t.array[i+s];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)dr.fromBufferAttribute(this,t),dr.applyMatrix3(e),this.setXY(t,dr.x,dr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=this._denormalize(i)),i}setComponent(e,t,i){return this.normalized&&(i=this._normalize(i)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,s){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this}setXYZW(e,t,i,s,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),i=this._normalize(i),s=this._normalize(s),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=s,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(e){const t=this._normalizationScale;return t!==void 0?Math.max(e/t,-1):sp(e,this.array)}_normalize(e){const t=this._normalizationScale;return t!==void 0?Math.round(e*t):rp(e,this.array)}}class Jh extends pi{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Qh extends pi{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class bt extends pi{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Mp=new ki,Ms=new J,Na=new J;class $s{constructor(e=new J,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Mp.setFromPoints(e).getCenter(i);let s=0;for(let r=0,a=e.length;r<a;r++)s=Math.max(s,i.distanceToSquared(e[r]));return this.radius=Math.sqrt(s),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Ms.subVectors(e,this.center);const t=Ms.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),s=(i-this.radius)*.5;this.center.addScaledVector(Ms,s/i),this.radius+=s}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Na.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Ms.copy(e.center).add(Na)),this.expandByPoint(Ms.copy(e.center).sub(Na))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Sp=0;const mn=new St,Ua=new Vt,Yi=new J,un=new ki,Ss=new ki,Ht=new J;class tn extends Ii{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sp++}),this.uuid=os(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?Qh:Jh)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const r=new ot().getNormalMatrix(e);i.applyNormalMatrix(r),i.needsUpdate=!0}const s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(e),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return mn.makeRotationFromQuaternion(e),this.applyMatrix4(mn),this}rotateX(e){return mn.makeRotationX(e),this.applyMatrix4(mn),this}rotateY(e){return mn.makeRotationY(e),this.applyMatrix4(mn),this}rotateZ(e){return mn.makeRotationZ(e),this.applyMatrix4(mn),this}translate(e,t,i){return mn.makeTranslation(e,t,i),this.applyMatrix4(mn),this}scale(e,t,i){return mn.makeScale(e,t,i),this.applyMatrix4(mn),this}lookAt(e){return Ua.lookAt(e),Ua.updateMatrix(),this.applyMatrix4(Ua.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Yi).negate(),this.translate(Yi.x,Yi.y,Yi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let s=0,r=e.length;s<r;s++){const a=e[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new bt(i,3))}else{const i=Math.min(e.length,t.count);for(let s=0;s<i;s++){const r=e[s];t.setXYZ(s,r.x,r.y,r.z||0)}e.length>t.count&&rt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new J(-1/0,-1/0,-1/0),new J(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,s=t.length;i<s;i++){const r=t[i];un.setFromBufferAttribute(r),this.morphTargetsRelative?(Ht.addVectors(this.boundingBox.min,un.min),this.boundingBox.expandByPoint(Ht),Ht.addVectors(this.boundingBox.max,un.max),this.boundingBox.expandByPoint(Ht)):(this.boundingBox.expandByPoint(un.min),this.boundingBox.expandByPoint(un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&xt('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new $s);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){xt("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new J,1/0);return}if(e){const i=this.boundingSphere.center;if(un.setFromBufferAttribute(e),t)for(let r=0,a=t.length;r<a;r++){const o=t[r];Ss.setFromBufferAttribute(o),this.morphTargetsRelative?(Ht.addVectors(un.min,Ss.min),un.expandByPoint(Ht),Ht.addVectors(un.max,Ss.max),un.expandByPoint(Ht)):(un.expandByPoint(Ss.min),un.expandByPoint(Ss.max))}un.getCenter(i);let s=0;for(let r=0,a=e.count;r<a;r++)Ht.fromBufferAttribute(e,r),s=Math.max(s,i.distanceToSquared(Ht));if(t)for(let r=0,a=t.length;r<a;r++){const o=t[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ht.fromBufferAttribute(o,l),c&&(Yi.fromBufferAttribute(e,l),Ht.add(Yi)),s=Math.max(s,i.distanceToSquared(Ht))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&xt('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){xt("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,s=t.normal,r=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new pi(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],c=[],l=new Uint8Array(i.count);for(let D=0;D<i.count;D++)o[D]=new J,c[D]=new J;const h=new J,d=new J,u=new J,f=new Ue,p=new Ue,v=new Ue,m=new J,g=new J;function M(D,R,P){l[D]=l[R]=l[P]=1,h.fromBufferAttribute(i,D),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,P),f.fromBufferAttribute(r,D),p.fromBufferAttribute(r,R),v.fromBufferAttribute(r,P),d.sub(h),u.sub(h),p.sub(f),v.sub(f);const k=1/(p.x*v.y-v.x*p.y);isFinite(k)&&(m.copy(d).multiplyScalar(v.y).addScaledVector(u,-p.y).multiplyScalar(k),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-v.x).multiplyScalar(k),o[D].add(m),o[R].add(m),o[P].add(m),c[D].add(g),c[R].add(g),c[P].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let D=0,R=b.length;D<R;++D){const P=b[D],k=P.start,N=P.count;for(let L=k,V=k+N;L<V;L+=3)M(e.getX(L+0),e.getX(L+1),e.getX(L+2))}const x=new J,E=new J,T=new J,y=new J;function w(D){T.fromBufferAttribute(s,D),y.copy(T);const R=o[D];x.copy(R),x.sub(T.multiplyScalar(T.dot(R))).normalize(),E.crossVectors(y,R);const k=E.dot(c[D])<0?-1:1;a.setXYZW(D,x.x,x.y,x.z,k)}for(let D=0,R=i.count;D<R;++D)l[D]&&w(D);this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new pi(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);const s=new J,r=new J,a=new J,o=new J,c=new J,l=new J,h=new J,d=new J;if(e)for(let u=0,f=e.count;u<f;u+=3){const p=e.getX(u+0),v=e.getX(u+1),m=e.getX(u+2);s.fromBufferAttribute(t,p),r.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,p),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,m),o.add(h),c.add(h),l.add(h),i.setXYZ(p,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let u=0,f=t.count;u<f;u+=3)s.fromBufferAttribute(t,u+0),r.fromBufferAttribute(t,u+1),a.fromBufferAttribute(t,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Ht.fromBufferAttribute(e,t),Ht.normalize(),e.setXYZ(t,Ht.x,Ht.y,Ht.z)}toNonIndexed(){function e(o,c){const l=o.array,h=o.itemSize,d=o.normalized,u=new l.constructor(c.length*h);let f=0,p=0;for(let v=0,m=c.length;v<m;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*h;for(let g=0;g<h;g++)u[p++]=l[f++]}return new pi(u,h,d)}if(this.index===null)return rt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new tn,i=this.index.array,s=this.attributes;for(const o in s){const c=s[o],l=e(c,i);t.setAttribute(o,l)}const r=this.morphAttributes;for(const o in r){const c=[],l=r[o];for(let h=0,d=l.length;h<d;h++){const u=l[h],f=e(u,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const s={};let r=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],h=[];for(let d=0,u=l.length;d<u;d++){const f=l[d];h.push(f.toJSON(e.data))}h.length>0&&(s[c]=h,r=!0)}r&&(e.data.morphAttributes=s,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const s=e.attributes;for(const l in s){const h=s[l];this.setAttribute(l,h.clone(t))}const r=e.morphAttributes;for(const l in r){const h=[],d=r[l];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(t));this.morphAttributes[l]=h}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,h=a.length;l<h;l++){const d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Fa=new J,_p=new J,bp=new ot;class di{constructor(e=new J(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,s){return this.normal.set(e,t,i),this.constant=s,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const s=Fa.subVectors(i,t).cross(_p.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(s,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const s=e.delta(Fa),r=this.normal.dot(s);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/r;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(s,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||bp.getNormalMatrix(e),s=this.coplanarPoint(Fa).applyMatrix4(e),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let wp=0;class cs extends Ii{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wp++}),this.uuid=os(),this.name="",this.type="Material",this.blending=Ds,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kh,this.blendDst=Nh,this.blendEquation=Un,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new it(0,0,0),this.blendAlpha=0,this.depthFunc=Fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ga,this.stencilZFail=ga,this.stencilZPass=ga,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){rt(`Material: parameter '${t}' has value of undefined.`);continue}const s=this[t];if(s===void 0){rt(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector2&&i&&i.isVector2||s&&s.isEuler&&i&&i.isEuler||s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(i.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(i.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(i.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(i.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(r=>r.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){const a=[];for(const o in r){const c=r[o];delete c.metadata,a.push(c)}return a}if(t){const r=s(e.textures),a=s(e.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new it().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new di().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ue().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ue().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const s=t.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=t[r].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const qn=new J,Ba=new J,ur=new J,fr=new J;class Tp{constructor(e=new J,t=new J(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,qn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=qn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(qn.copy(this.origin).addScaledVector(this.direction,t),qn.distanceToSquared(e))}distanceSqToSegment(e,t,i,s){Ba.copy(e).add(t).multiplyScalar(.5),ur.copy(t).sub(e).normalize(),fr.copy(this.origin).sub(Ba);const r=e.distanceTo(t)*.5,a=-this.direction.dot(ur),o=fr.dot(this.direction),c=-fr.dot(ur),l=fr.lengthSq(),h=Math.abs(1-a*a);let d,u,f,p;if(h>0)if(d=a*c-o,u=a*o-c,p=r*h,d>=0)if(u>=-p)if(u<=p){const v=1/h;d*=v,u*=v,f=d*(d+a*u+2*o)+u*(a*d+u+2*c)+l}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;else u<=-p?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l):u<=p?(d=0,u=Math.min(Math.max(-r,-c),r),f=u*(u+2*c)+l):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-c),r),f=-d*d+u*(u+2*c)+l);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ba).addScaledVector(ur,u),f}intersectSphere(e,t){if(e.radius<0)return null;qn.subVectors(e.center,this.origin);const i=qn.dot(this.direction),s=qn.dot(qn)-i*i,r=e.radius*e.radius;if(s>r)return null;const a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,s,r,a,o,c;const l=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,s=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,s=(e.min.x-u.x)*l),h>=0?(r=(e.min.y-u.y)*h,a=(e.max.y-u.y)*h):(r=(e.max.y-u.y)*h,a=(e.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(e.min.z-u.z)*d,c=(e.max.z-u.z)*d):(o=(e.max.z-u.z)*d,c=(e.min.z-u.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,t)}intersectsBox(e){return this.intersectBox(e,qn)!==null}intersectTriangle(e,t,i,s,r){const a=this.origin,o=this.direction,c=o.x,l=o.y,h=o.z,d=e.x-a.x,u=e.y-a.y,f=e.z-a.z,p=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=i.x-a.x,M=i.y-a.y,b=i.z-a.z,x=Math.abs(c),E=Math.abs(l),T=Math.abs(h);let y,w,D,R,P,k,N,L,V,Y,G,ae;if(x>=E&&x>=T?(D=c,k=d,V=p,ae=g,c>=0?(y=l,w=h,R=u,P=f,N=v,L=m,Y=M,G=b):(y=h,w=l,R=f,P=u,N=m,L=v,Y=b,G=M)):E>=T?(D=l,k=u,V=v,ae=M,l>=0?(y=h,w=c,R=f,P=d,N=m,L=p,Y=b,G=g):(y=c,w=h,R=d,P=f,N=p,L=m,Y=g,G=b)):(D=h,k=f,V=m,ae=b,h>=0?(y=c,w=l,R=d,P=u,N=p,L=v,Y=g,G=M):(y=l,w=c,R=u,P=d,N=v,L=p,Y=M,G=g)),D===0)return null;const $=y/D,se=w/D,q=1/D,ue=R-$*k,Pe=P-se*k,O=N-$*V,K=L-se*V,de=Y-$*ae,be=G-se*ae,H=de*K-be*O,F=ue*be-Pe*de,j=O*Pe-K*ue;if(s){if(H<0||F<0||j<0)return null}else if((H<0||F<0||j<0)&&(H>0||F>0||j>0))return null;const re=H+F+j;if(re===0)return null;const Ie=q*(H*k+F*V+j*ae);return(re>0?Ie<0:Ie>0)?null:this.at(Ie/re,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Ut extends cs{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new it(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=Uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const fc=new St,bi=new Tp,pr=new $s,pc=new J,mr=new J,gr=new J,vr=new J,Oa=new J,xr=new J,mc=new J,yr=new J;class Ae extends Vt{constructor(e=new tn,t=new Ut){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0?this.morphTargetInfluences=e.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,e.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const s=t[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){const o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(e,t){const i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(s,e);const o=this.morphTargetInfluences;if(r&&o){xr.set(0,0,0);for(let c=0,l=r.length;c<l;c++){const h=o[c],d=r[c];h!==0&&(Oa.fromBufferAttribute(d,e),a?xr.addScaledVector(Oa,h):xr.addScaledVector(Oa.sub(t),h))}t.add(xr)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),pr.copy(i.boundingSphere),pr.applyMatrix4(r),bi.copy(e.ray).recast(e.near),!(pr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(pr,pc)===null||bi.origin.distanceToSquared(pc)>(e.far-e.near)**2))&&(fc.copy(r).invert(),bi.copy(e.ray).applyMatrix4(fc),!(i.boundingBox!==null&&bi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,bi)))}_computeIntersections(e,t,i){let s;const r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,E=b;x<E;x+=3){const T=o.getX(x),y=o.getX(x+1),w=o.getX(x+2);s=Mr(this,g,e,i,l,h,d,T,y,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const M=o.getX(m),b=o.getX(m+1),x=o.getX(m+2);s=Mr(this,a,e,i,l,h,d,M,b,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let p=0,v=u.length;p<v;p++){const m=u[p],g=a[m.materialIndex],M=Math.max(m.start,f.start),b=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let x=M,E=b;x<E;x+=3){const T=x,y=x+1,w=x+2;s=Mr(this,g,e,i,l,h,d,T,y,w),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,t.push(s))}}else{const p=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let m=p,g=v;m<g;m+=3){const M=m,b=m+1,x=m+2;s=Mr(this,a,e,i,l,h,d,M,b,x),s&&(s.faceIndex=Math.floor(m/3),t.push(s))}}}}function Ep(n,e,t,i,s,r,a,o){let c;if(e.side===ln?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,e.side===Ri,o),c===null)return null;yr.copy(o),yr.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(yr);return l<t.near||l>t.far?null:{distance:l,point:yr.clone(),object:n}}function Mr(n,e,t,i,s,r,a,o,c,l){n.getVertexPosition(o,mr),n.getVertexPosition(c,gr),n.getVertexPosition(l,vr);const h=Ep(n,e,t,i,mr,gr,vr,mc);if(h){const d=new J;En.getBarycoord(mc,mr,gr,vr,d),s&&(h.uv=En.getInterpolatedAttribute(s,o,c,l,d,new Ue)),r&&(h.uv1=En.getInterpolatedAttribute(r,o,c,l,d,new Ue)),a&&(h.normal=En.getInterpolatedAttribute(a,o,c,l,d,new J),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new J,materialIndex:0};En.getNormal(mr,gr,vr,u.normal),h.face=u,h.barycoord=d}return h}class ea extends en{constructor(e=null,t=1,i=1,s,r,a,o,c,l=Lt,h=Lt,d,u){super(null,a,o,c,l,h,s,r,d,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class gc extends pi{constructor(e,t,i,s=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const qi=new St,vc=new St,Sr=[],xc=new ki,Ap=new St,_s=new Ae,bs=new $s;class Ha extends Ae{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new gc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let s=0;s<i;s++)this.setMatrixAt(s,Ap)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new ki),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qi),xc.copy(e.boundingBox).applyMatrix4(qi),this.boundingBox.union(xc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new $s),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,qi),bs.copy(e.boundingSphere).applyMatrix4(qi),this.boundingSphere.union(bs)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture!==null?e.morphTexture.clone():null,this.instanceColor=e.instanceColor!==null?e.instanceColor.clone():null,this.count=e.count,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,s=this.morphTexture.source.data.data,r=i.length+1,a=e*r+1;for(let o=0;o<i.length;o++)i[o]=s[a+o]}raycast(e,t){const i=this.matrixWorld,s=this.count;if(_s.geometry=this.geometry,_s.material=this.material,_s.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),bs.copy(this.boundingSphere),bs.applyMatrix4(i),e.ray.intersectsSphere(bs)!==!1))for(let r=0;r<s;r++){this.getMatrixAt(r,qi),vc.multiplyMatrices(i,qi),_s.matrixWorld=vc,_s.raycast(e,Sr);for(let a=0,o=Sr.length;a<o;a++){const c=Sr[a];c.instanceId=r,c.object=this,t.push(c)}Sr.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new gc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){const i=t.morphTargetInfluences,s=i.length+1;this.morphTexture===null&&(this.morphTexture=new ea(new Float32Array(s*this.count),s,this.count,sl,An));const r=this.morphTexture.source.data.data;let a=0;for(let l=0;l<i.length;l++)a+=i[l];const o=this.geometry.morphTargetsRelative?1:1-a,c=s*e;return r[c]=o,r.set(i,c+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const wi=new $s,Rp=new Ue(.5,.5),_r=new J;class zs{constructor(e=new di,t=new di,i=new di,s=new di,r=new di,a=new di){this.planes=[e,t,i,s,r,a]}set(e,t,i,s,r,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Cn,i=!1){const s=this.planes,r=e.elements,a=r[0],o=r[1],c=r[2],l=r[3],h=r[4],d=r[5],u=r[6],f=r[7],p=r[8],v=r[9],m=r[10],g=r[11],M=r[12],b=r[13],x=r[14],E=r[15];if(s[0].setComponents(l-a,f-h,g-p,E-M).normalize(),s[1].setComponents(l+a,f+h,g+p,E+M).normalize(),s[2].setComponents(l+o,f+d,g+v,E+b).normalize(),s[3].setComponents(l-o,f-d,g-v,E-b).normalize(),i)s[4].setComponents(c,u,m,x).normalize(),s[5].setComponents(l-c,f-u,g-m,E-x).normalize();else if(s[4].setComponents(l-c,f-u,g-m,E-x).normalize(),t===Cn)s[5].setComponents(l+c,f+u,g+m,E+x).normalize();else if(t===Hs)s[5].setComponents(c,u,m,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),wi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),wi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(wi)}intersectsSprite(e){wi.center.set(0,0,0);const t=Rp.distanceTo(e.center);return wi.radius=.7071067811865476+t,wi.applyMatrix4(e.matrixWorld),this.intersectsSphere(wi)}intersectsSphere(e){const t=this.planes,i=e.center,s=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const s=t[i];if(_r.x=s.normal.x>0?e.max.x:e.min.x,_r.y=s.normal.y>0?e.max.y:e.min.y,_r.z=s.normal.z>0?e.max.z:e.min.z,s.distanceToPoint(_r)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const yc=new St;class dl{constructor(){this.coordinateSystem=Cn,this._frustums=[],this._count=0}setFromArrayCamera(e){const t=e.cameras,i=this._frustums;for(let s=0;s<t.length;s++){const r=t[s];yc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),i[s]===void 0&&(i[s]=new zs),i[s].setFromProjectionMatrix(yc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsObject(e))return!0;return!1}intersectsSprite(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSprite(e))return!0;return!1}intersectsSphere(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsSphere(e))return!0;return!1}intersectsBox(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].intersectsBox(e))return!0;return!1}containsPoint(e){const t=this._frustums;for(let i=0;i<this._count;i++)if(t[i].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;const t=this._frustums,i=e._frustums;for(let s=0;s<e._count;s++)t[s]===void 0&&(t[s]=new zs),t[s].copy(i[s]);return this._count=e._count,this}clone(){return new dl().copy(this)}}class jh extends en{constructor(e=[],t=ts,i,s,r,a,o,c,l,h){super(e,t,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ta extends en{constructor(e,t,i,s,r,a,o,c,l){super(e,t,i,s,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Li extends en{constructor(e,t,i=On,s,r,a,o=Lt,c=Lt,l,h=mi,d=1){if(h!==mi&&h!==ei)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:d};super(u,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new cl(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class ed extends Li{constructor(e,t=On,i=ts,s,r,a=Lt,o=Lt,c,l=mi){const h={width:e,height:e,depth:1},d=[h,h,h,h,h,h];super(e,e,t,i,s,r,a,o,c,l),this.image=d,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class td extends en{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Xe extends tn{constructor(e=1,t=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};const o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);const c=[],l=[],h=[],d=[];let u=0,f=0;p("z","y","x",-1,-1,i,t,e,a,r,0),p("z","y","x",1,-1,i,t,-e,a,r,1),p("x","z","y",1,1,e,i,t,s,a,2),p("x","z","y",1,-1,e,i,-t,s,a,3),p("x","y","z",1,-1,e,t,i,s,r,4),p("x","y","z",-1,-1,e,t,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(d,2));function p(v,m,g,M,b,x,E,T,y,w,D){const R=x/y,P=E/w,k=x/2,N=E/2,L=T/2,V=y+1,Y=w+1;let G=0,ae=0;const $=new J;for(let se=0;se<Y;se++){const q=se*P-N;for(let ue=0;ue<V;ue++){const Pe=ue*R-k;$[v]=Pe*M,$[m]=q*b,$[g]=L,l.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[g]=T>0?1:-1,h.push($.x,$.y,$.z),d.push(ue/y),d.push(1-se/w),G+=1}}for(let se=0;se<w;se++)for(let q=0;q<y;q++){const ue=u+q+V*se,Pe=u+q+V*(se+1),O=u+(q+1)+V*(se+1),K=u+(q+1)+V*se;c.push(ue,Pe,K),c.push(Pe,O,K),ae+=6}o.addGroup(f,ae,D),f+=ae,u+=G}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Xe(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Nt extends tn{constructor(e=1,t=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};const l=this;s=Math.floor(s),r=Math.floor(r);const h=[],d=[],u=[],f=[];let p=0;const v=[],m=i/2;let g=0;M(),a===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(h),this.setAttribute("position",new bt(d,3)),this.setAttribute("normal",new bt(u,3)),this.setAttribute("uv",new bt(f,2));function M(){const x=new J,E=new J;let T=0;const y=(t-e)/i;for(let w=0;w<=r;w++){const D=[],R=w/r,P=R*(t-e)+e;for(let k=0;k<=s;k++){const N=k/s,L=N*c+o,V=Math.sin(L),Y=Math.cos(L);E.x=P*V,E.y=-R*i+m,E.z=P*Y,d.push(E.x,E.y,E.z),x.set(V,y,Y).normalize(),u.push(x.x,x.y,x.z),f.push(N,1-R),D.push(p++)}v.push(D)}for(let w=0;w<s;w++)for(let D=0;D<r;D++){const R=v[D][w],P=v[D+1][w],k=v[D+1][w+1],N=v[D][w+1];(e>0||D!==0)&&(h.push(R,P,N),T+=3),(t>0||D!==r-1)&&(h.push(P,k,N),T+=3)}l.addGroup(g,T,0),g+=T}function b(x){const E=p,T=new Ue,y=new J;let w=0;const D=x===!0?e:t,R=x===!0?1:-1;for(let k=1;k<=s;k++)d.push(0,m*R,0),u.push(0,R,0),f.push(.5,.5),p++;const P=p;for(let k=0;k<=s;k++){const L=k/s*c+o,V=Math.cos(L),Y=Math.sin(L);y.x=D*Y,y.y=m*R,y.z=D*V,d.push(y.x,y.y,y.z),u.push(0,R,0),T.x=V*.5+.5,T.y=Y*.5*R+.5,f.push(T.x,T.y),p++}for(let k=0;k<s;k++){const N=E+k,L=P+k;x===!0?h.push(L,L+1,N):h.push(L+1,L,N),w+=3}l.addGroup(g,w,x===!0?1:2),g+=w}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Bn extends Nt{constructor(e=1,t=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,e,t,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Bn(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Ys extends tn{constructor(e=[],t=[],i=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:s};const r=[],a=[];o(s),l(i),h(),this.setAttribute("position",new bt(r,3)),this.setAttribute("normal",new bt(r.slice(),3)),this.setAttribute("uv",new bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const b=new J,x=new J,E=new J;for(let T=0;T<t.length;T+=3)f(t[T+0],b),f(t[T+1],x),f(t[T+2],E),c(b,x,E,M)}function c(M,b,x,E){const T=E+1,y=[];for(let w=0;w<=T;w++){y[w]=[];const D=M.clone().lerp(x,w/T),R=b.clone().lerp(x,w/T),P=T-w;for(let k=0;k<=P;k++)k===0&&w===T?y[w][k]=D:y[w][k]=D.clone().lerp(R,k/P)}for(let w=0;w<T;w++)for(let D=0;D<2*(T-w)-1;D++){const R=Math.floor(D/2);D%2===0?(u(y[w][R+1]),u(y[w+1][R]),u(y[w][R])):(u(y[w][R+1]),u(y[w+1][R+1]),u(y[w+1][R]))}}function l(M){const b=new J;for(let x=0;x<r.length;x+=3)b.x=r[x+0],b.y=r[x+1],b.z=r[x+2],b.normalize().multiplyScalar(M),r[x+0]=b.x,r[x+1]=b.y,r[x+2]=b.z}function h(){const M=new J;for(let b=0;b<r.length;b+=3){M.x=r[b+0],M.y=r[b+1],M.z=r[b+2];const x=m(M)/2/Math.PI+.5,E=g(M)/Math.PI+.5;a.push(x,1-E)}p(),d()}function d(){for(let M=0;M<a.length;M+=6){const b=a[M+0],x=a[M+2],E=a[M+4],T=Math.max(b,x,E),y=Math.min(b,x,E);T>.9&&y<.1&&(b<.2&&(a[M+0]+=1),x<.2&&(a[M+2]+=1),E<.2&&(a[M+4]+=1))}}function u(M){r.push(M.x,M.y,M.z)}function f(M,b){const x=M*3;b.x=e[x+0],b.y=e[x+1],b.z=e[x+2]}function p(){const M=new J,b=new J,x=new J,E=new J,T=new Ue,y=new Ue,w=new Ue;for(let D=0,R=0;D<r.length;D+=9,R+=6){M.set(r[D+0],r[D+1],r[D+2]),b.set(r[D+3],r[D+4],r[D+5]),x.set(r[D+6],r[D+7],r[D+8]),T.set(a[R+0],a[R+1]),y.set(a[R+2],a[R+3]),w.set(a[R+4],a[R+5]),E.copy(M).add(b).add(x).divideScalar(3);const P=m(E);v(T,R+0,M,P),v(y,R+2,b,P),v(w,R+4,x,P)}}function v(M,b,x,E){E<0&&M.x===1&&(a[b]=M.x-1),x.x===0&&x.z===0&&(a[b]=E/2/Math.PI+.5)}function m(M){return Math.atan2(M.z,-M.x)}function g(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ys(e.vertices,e.indices,e.radius,e.detail)}}class na extends Ys{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=1/i,r=[-1,-1,-1,-1,-1,1,-1,1,-1,-1,1,1,1,-1,-1,1,-1,1,1,1,-1,1,1,1,0,-s,-i,0,-s,i,0,s,-i,0,s,i,-s,-i,0,-s,i,0,s,-i,0,s,i,0,-i,0,-s,i,0,-s,-i,0,s,i,0,s],a=[3,11,7,3,7,15,3,15,13,7,19,17,7,17,6,7,6,15,17,4,8,17,8,10,17,10,6,8,0,16,8,16,2,8,2,10,0,12,1,0,1,18,0,18,16,6,10,2,6,2,13,6,13,15,2,16,18,2,18,3,2,3,13,18,1,9,18,9,11,18,11,3,4,14,12,4,12,0,4,0,8,11,9,5,11,5,19,11,19,7,19,5,14,19,14,4,19,4,17,1,12,14,1,14,5,1,5,9];super(r,a,e,t),this.type="DodecahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new na(e.radius,e.detail)}}class Hn{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){rt("Curve: .getPoint() not implemented.")}getPointAt(e,t){const i=this.getUtoTmapping(e);return this.getPoint(i,t)}getPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return t}getSpacedPoints(e=5){const t=[];for(let i=0;i<=e;i++)t.push(this.getPointAt(i/e));return t}getLength(){const e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;const t=[];let i,s=this.getPoint(0),r=0;t.push(0);for(let a=1;a<=e;a++)i=this.getPoint(a/e),r+=i.distanceTo(s),t.push(r),s=i;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){const i=this.getLengths();let s=0;const r=i.length;let a;t?a=t:a=e*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);const h=i[s],u=i[s+1]-h,f=(a-h)/u;return(s+f)/(r-1)}getTangent(e,t){let s=e-1e-4,r=e+1e-4;s<0&&(s=0),r>1&&(r=1);const a=this.getPoint(s),o=this.getPoint(r),c=t||(a.isVector2?new Ue:new J);return c.copy(o).sub(a).normalize(),c}getTangentAt(e,t){const i=this.getUtoTmapping(e);return this.getTangent(i,t)}computeFrenetFrames(e,t=!1){const i=new J,s=[],r=[],a=[],o=new J,c=new St;for(let f=0;f<=e;f++){const p=f/e;s[f]=this.getTangentAt(p,new J)}r[0]=new J,a[0]=new J;let l=Number.MAX_VALUE;const h=Math.abs(s[0].x),d=Math.abs(s[0].y),u=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),d<=l&&(l=d,i.set(0,1,0)),u<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();const p=Math.acos(ut(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,p))}a[f].crossVectors(s[f],r[f])}if(t===!0){let f=Math.acos(ut(r[0].dot(r[e]),-1,1));f/=e,s[0].dot(o.crossVectors(r[0],r[e]))>0&&(f=-f);for(let p=1;p<=e;p++)r[p].applyMatrix4(c.makeRotationAxis(s[p],f*p)),a[p].crossVectors(s[p],r[p])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){const e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}}class ul extends Hn{constructor(e=0,t=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(e,t=new Ue){const i=t,s=Math.PI*2;let r=this.aEndAngle-this.aStartAngle;const a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);const o=this.aStartAngle+e*r;let c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){const h=Math.cos(this.aRotation),d=Math.sin(this.aRotation),u=c-this.aX,f=l-this.aY;c=u*h-f*d+this.aX,l=u*d+f*h+this.aY}return i.set(c,l)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){const e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}}class Cp extends ul{constructor(e,t,i,s,r,a){super(e,t,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}}function fl(){let n=0,e=0,t=0,i=0;function s(r,a,o,c){n=r,e=o,t=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,d){let u=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+d)+(c-o)/d;u*=h,f*=h,s(a,o,u,f)},calc:function(r){const a=r*r,o=a*r;return n+e*r+t*a+i*o}}}const Mc=new J,Sc=new J,za=new fl,Ga=new fl,Va=new fl;class Pp extends Hn{constructor(e=[],t=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=i,this.tension=s}getPoint(e,t=new J){const i=t,s=this.points,r=s.length,a=(r-(this.closed?0:1))*e;let o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Sc.subVectors(s[0],s[1]).add(s[0]),l=Sc);const d=s[o%r],u=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Mc.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Mc),this.curveType==="centripetal"||this.curveType==="chordal"){const f=this.curveType==="chordal"?.5:.25;let p=Math.pow(l.distanceToSquared(d),f),v=Math.pow(d.distanceToSquared(u),f),m=Math.pow(u.distanceToSquared(h),f);v<1e-4&&(v=1),p<1e-4&&(p=v),m<1e-4&&(m=v),za.initNonuniformCatmullRom(l.x,d.x,u.x,h.x,p,v,m),Ga.initNonuniformCatmullRom(l.y,d.y,u.y,h.y,p,v,m),Va.initNonuniformCatmullRom(l.z,d.z,u.z,h.z,p,v,m)}else this.curveType==="catmullrom"&&(za.initCatmullRom(l.x,d.x,u.x,h.x,this.tension),Ga.initCatmullRom(l.y,d.y,u.y,h.y,this.tension),Va.initCatmullRom(l.z,d.z,u.z,h.z,this.tension));return i.set(za.calc(c),Ga.calc(c),Va.calc(c)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new J().fromArray(s))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}}function _c(n,e,t,i,s){const r=(i-e)*.5,a=(s-t)*.5,o=n*n,c=n*o;return(2*t-2*i+r+a)*c+(-3*t+3*i-2*r-a)*o+r*n+t}function Lp(n,e){const t=1-n;return t*t*e}function Dp(n,e){return 2*(1-n)*n*e}function Ip(n,e){return n*n*e}function Is(n,e,t,i){return Lp(n,e)+Dp(n,t)+Ip(n,i)}function kp(n,e){const t=1-n;return t*t*t*e}function Np(n,e){const t=1-n;return 3*t*t*n*e}function Up(n,e){return 3*(1-n)*n*n*e}function Fp(n,e){return n*n*n*e}function ks(n,e,t,i,s){return kp(n,e)+Np(n,t)+Up(n,i)+Fp(n,s)}class nd extends Hn{constructor(e=new Ue,t=new Ue,i=new Ue,s=new Ue){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new Ue){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ks(e,s.x,r.x,a.x,o.x),ks(e,s.y,r.y,a.y,o.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class Bp extends Hn{constructor(e=new J,t=new J,i=new J,s=new J){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=i,this.v3=s}getPoint(e,t=new J){const i=t,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ks(e,s.x,r.x,a.x,o.x),ks(e,s.y,r.y,a.y,o.y),ks(e,s.z,r.z,a.z,o.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}}class id extends Hn{constructor(e=new Ue,t=new Ue){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ue){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ue){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Op extends Hn{constructor(e=new J,t=new J){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new J){const i=t;return e===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(e).add(this.v1)),i}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new J){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class sd extends Hn{constructor(e=new Ue,t=new Ue,i=new Ue){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new Ue){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Is(e,s.x,r.x,a.x),Is(e,s.y,r.y,a.y)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class Hp extends Hn{constructor(e=new J,t=new J,i=new J){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=i}getPoint(e,t=new J){const i=t,s=this.v0,r=this.v1,a=this.v2;return i.set(Is(e,s.x,r.x,a.x),Is(e,s.y,r.y,a.y),Is(e,s.z,r.z,a.z)),i}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){const e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}}class rd extends Hn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ue){const i=t,s=this.points,r=(s.length-1)*e,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],d=s[a>s.length-3?s.length-1:a+2];return i.set(_c(o,c.x,l.x,h.x,d.x),_c(o,c.y,l.y,h.y,d.y)),i}copy(e){super.copy(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.points=[];for(let t=0,i=this.points.length;t<i;t++){const s=this.points[t];e.points.push(s.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,i=e.points.length;t<i;t++){const s=e.points[t];this.points.push(new Ue().fromArray(s))}return this}}var Ho=Object.freeze({__proto__:null,ArcCurve:Cp,CatmullRomCurve3:Pp,CubicBezierCurve:nd,CubicBezierCurve3:Bp,EllipseCurve:ul,LineCurve:id,LineCurve3:Op,QuadraticBezierCurve:sd,QuadraticBezierCurve3:Hp,SplineCurve:rd});class zp extends Hn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){const e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){const i=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ho[i](t,e))}return this}getPoint(e,t){const i=e*this.getLength(),s=this.getCurveLengths();let r=0;for(;r<s.length;){if(s[r]>=i){const a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,t)}r++}return null}getLength(){const e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;const e=[];let t=0;for(let i=0,s=this.curves.length;i<s;i++)t+=this.curves[i].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){const t=[];for(let i=0;i<=e;i++)t.push(this.getPoint(i/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){const t=[];let i;for(let s=0,r=this.curves;s<r.length;s++){const a=r[s],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,c=a.getPoints(o);for(let l=0;l<c.length;l++){const h=c[l];i&&i.equals(h)||(t.push(h),i=h)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(s.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){const e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,i=this.curves.length;t<i;t++){const s=this.curves[t];e.curves.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,i=e.curves.length;t<i;t++){const s=e.curves[t];this.curves.push(new Ho[s.type]().fromJSON(s))}return this.cacheLengths=null,this}}class bc extends zp{constructor(e){super(),this.type="Path",this.currentPoint=new Ue,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,i=e.length;t<i;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){const i=new id(this.currentPoint.clone(),new Ue(e,t));return this.curves.push(i),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,i,s){const r=new sd(this.currentPoint.clone(),new Ue(e,t),new Ue(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(e,t,i,s,r,a){const o=new nd(this.currentPoint.clone(),new Ue(e,t),new Ue(i,s),new Ue(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(e){const t=[this.currentPoint.clone()].concat(e),i=new rd(t);return this.curves.push(i),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,i,s,r,a){const o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(e+o,t+c,i,s,r,a),this}absarc(e,t,i,s,r,a){return this.absellipse(e,t,i,i,s,r,a),this}ellipse(e,t,i,s,r,a,o,c){const l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(e+l,t+h,i,s,r,a,o,c),this}absellipse(e,t,i,s,r,a,o,c){const l=new ul(e,t,i,s,r,a,o,c);if(this.curves.length>0){const d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);const h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){const e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}}class ad extends bc{constructor(e){super(e),this.uuid=os(),this.type="Shape",this.holes=[]}getPointsHoles(e){const t=[];for(let i=0,s=this.holes.length;i<s;i++)t[i]=this.holes[i].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(s.clone())}return this}toJSON(){const e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,i=this.holes.length;t<i;t++){const s=this.holes[t];e.holes.push(s.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,i=e.holes.length;t<i;t++){const s=e.holes[t];this.holes.push(new bc().fromJSON(s))}return this}}function Gp(n,e,t=2){const i=e&&e.length,s=i?e[0]*t:n.length;let r=od(n,0,s,t,!0);const a=[];if(!r||r.next===r.prev)return a;let o,c,l;if(i&&(r=Yp(n,e,r,t)),n.length>80*t){o=n[0],c=n[1];let h=o,d=c;for(let u=t;u<s;u+=t){const f=n[u],p=n[u+1];f<o&&(o=f),p<c&&(c=p),f>h&&(h=f),p>d&&(d=p)}l=Math.max(h-o,d-c),l=l!==0?32767/l:0}return Gs(r,a,t,o,c,l,0),a}function od(n,e,t,i,s){let r;if(s===sm(n,e,t,i)>0)for(let a=e;a<t;a+=i)r=wc(a/i|0,n[a],n[a+1],r);else for(let a=t-i;a>=e;a-=i)r=wc(a/i|0,n[a],n[a+1],r);return r&&ns(r,r.next)&&(Ws(r),r=r.next),r}function Di(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(ns(t,t.next)||Ct(t.prev,t,t.next)===0)){if(Ws(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function Gs(n,e,t,i,s,r,a){if(!n)return;!a&&r&&Qp(n,i,s,r);let o=n;for(;n.prev!==n.next;){const c=n.prev,l=n.next;if(r?Wp(n,i,s,r):Vp(n)){e.push(c.i,n.i,l.i),Ws(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=Xp(Di(n),e),Gs(n,e,t,i,s,r,2)):a===2&&$p(n,e,t,i,s,r):Gs(Di(n),e,t,i,s,r,1);break}}}function Vp(n){const e=n.prev,t=n,i=n.next;if(Ct(e,t,i)>=0)return!1;const s=e.x,r=t.x,a=i.x,o=e.y,c=t.y,l=i.y,h=Math.min(s,r,a),d=Math.min(o,c,l),u=Math.max(s,r,a),f=Math.max(o,c,l);let p=i.next;for(;p!==e;){if(p.x>=h&&p.x<=u&&p.y>=d&&p.y<=f&&Ps(s,o,r,c,a,l,p.x,p.y)&&Ct(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function Wp(n,e,t,i){const s=n.prev,r=n,a=n.next;if(Ct(s,r,a)>=0)return!1;const o=s.x,c=r.x,l=a.x,h=s.y,d=r.y,u=a.y,f=Math.min(o,c,l),p=Math.min(h,d,u),v=Math.max(o,c,l),m=Math.max(h,d,u),g=zo(f,p,e,t,i),M=zo(v,m,e,t,i);let b=n.prevZ,x=n.nextZ;for(;b&&b.z>=g&&x&&x.z<=M;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Ps(o,h,c,d,l,u,b.x,b.y)&&Ct(b.prev,b,b.next)>=0||(b=b.prevZ,x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&Ps(o,h,c,d,l,u,x.x,x.y)&&Ct(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;b&&b.z>=g;){if(b.x>=f&&b.x<=v&&b.y>=p&&b.y<=m&&b!==s&&b!==a&&Ps(o,h,c,d,l,u,b.x,b.y)&&Ct(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;x&&x.z<=M;){if(x.x>=f&&x.x<=v&&x.y>=p&&x.y<=m&&x!==s&&x!==a&&Ps(o,h,c,d,l,u,x.x,x.y)&&Ct(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Xp(n,e){let t=n;do{const i=t.prev,s=t.next.next;!ns(i,s)&&cd(i,t,t.next,s)&&Vs(i,s)&&Vs(s,i)&&(e.push(i.i,t.i,s.i),Ws(t),Ws(t.next),t=n=s),t=t.next}while(t!==n);return Di(t)}function $p(n,e,t,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&tm(a,o)){let c=hd(a,o);a=Di(a,a.next),c=Di(c,c.next),Gs(a,e,t,i,s,r,0),Gs(c,e,t,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function Yp(n,e,t,i){const s=[];for(let r=0,a=e.length;r<a;r++){const o=e[r]*i,c=r<a-1?e[r+1]*i:n.length,l=od(n,o,c,i,!1);l===l.next&&(l.steiner=!0),s.push(em(l))}s.sort(qp);for(let r=0;r<s.length;r++)t=Kp(s[r],t);return t}function qp(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){const i=(n.next.y-n.y)/(n.next.x-n.x),s=(e.next.y-e.y)/(e.next.x-e.x);t=i-s}return t}function Kp(n,e){const t=Zp(n,e);if(!t)return e;const i=hd(t,n);return Di(i,i.next),Di(t,t.next)}function Zp(n,e){let t=e;const i=n.x,s=n.y;let r=-1/0,a;if(ns(n,t))return t;do{if(ns(n,t.next))return t.next;if(s<=t.y&&s>=t.next.y&&t.next.y!==t.y){const d=t.x+(s-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=i&&d>r&&(r=d,a=t.x<t.next.x?t:t.next,d===i))return a}t=t.next}while(t!==e);if(!a)return null;const o=a,c=a.x,l=a.y;let h=1/0;t=a;do{if(i>=t.x&&t.x>=c&&i!==t.x&&ld(s<l?i:r,s,c,l,s<l?r:i,s,t.x,t.y)){const d=Math.abs(s-t.y)/(i-t.x);Vs(t,n)&&(d<h||d===h&&(t.x>a.x||t.x===a.x&&Jp(a,t)))&&(a=t,h=d)}t=t.next}while(t!==o);return a}function Jp(n,e){return Ct(n.prev,n,e.prev)<0&&Ct(e.next,n,n.next)<0}function Qp(n,e,t,i){let s=n;do s.z===0&&(s.z=zo(s.x,s.y,e,t,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,jp(s)}function jp(n){let e,t=1;do{let i=n,s;n=null;let r=null;for(e=0;i;){e++;let a=i,o=0;for(let l=0;l<t&&(o++,a=a.nextZ,!!a);l++);let c=t;for(;o>0||c>0&&a;)o!==0&&(c===0||!a||i.z<=a.z)?(s=i,i=i.nextZ,o--):(s=a,a=a.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;i=a}r.nextZ=null,t*=2}while(e>1);return n}function zo(n,e,t,i,s){return n=(n-t)*s|0,e=(e-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function em(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function ld(n,e,t,i,s,r,a,o){return(s-a)*(e-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(t-a)*(e-o)&&(t-a)*(r-o)>=(s-a)*(i-o)}function Ps(n,e,t,i,s,r,a,o){return!(n===a&&e===o)&&ld(n,e,t,i,s,r,a,o)}function tm(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!nm(n,e)&&(Vs(n,e)&&Vs(e,n)&&im(n,e)&&(Ct(n.prev,n,e.prev)||Ct(n,e.prev,e))||ns(n,e)&&Ct(n.prev,n,n.next)>0&&Ct(e.prev,e,e.next)>0)}function Ct(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function ns(n,e){return n.x===e.x&&n.y===e.y}function cd(n,e,t,i){const s=wr(Ct(n,e,t)),r=wr(Ct(n,e,i)),a=wr(Ct(t,i,n)),o=wr(Ct(t,i,e));return!!(s!==r&&a!==o||s===0&&br(n,t,e)||r===0&&br(n,i,e)||a===0&&br(t,n,i)||o===0&&br(t,e,i))}function br(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function wr(n){return n>0?1:n<0?-1:0}function nm(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&cd(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function Vs(n,e){return Ct(n.prev,n,n.next)<0?Ct(n,e,n.next)>=0&&Ct(n,n.prev,e)>=0:Ct(n,e,n.prev)<0||Ct(n,n.next,e)<0}function im(n,e){let t=n,i=!1;const s=(n.x+e.x)/2,r=(n.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&s<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function hd(n,e){const t=Go(n.i,n.x,n.y),i=Go(e.i,e.x,e.y),s=n.next,r=e.prev;return n.next=e,e.prev=n,t.next=s,s.prev=t,i.next=t,t.prev=i,r.next=i,i.prev=r,i}function wc(n,e,t,i){const s=Go(n,e,t);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function Ws(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Go(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function sm(n,e,t,i){let s=0;for(let r=e,a=t-i;r<t;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}class rm{static triangulate(e,t,i=2){return Gp(e,t,i)}}class ji{static area(e){const t=e.length;let i=0;for(let s=t-1,r=0;r<t;s=r++)i+=e[s].x*e[r].y-e[r].x*e[s].y;return i*.5}static isClockWise(e){return ji.area(e)<0}static triangulateShape(e,t){const i=[],s=[],r=[];Tc(e),Ec(i,e);let a=e.length;t.forEach(Tc);for(let c=0;c<t.length;c++)s.push(a),a+=t[c].length,Ec(i,t[c]);const o=rm.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}}function Tc(n){const e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function Ec(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}class pl extends tn{constructor(e=new ad([new Ue(.5,.5),new Ue(-.5,.5),new Ue(-.5,-.5),new Ue(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];const i=this,s=[],r=[];for(let o=0,c=e.length;o<c;o++){const l=e[o];a(l)}this.setAttribute("position",new bt(s,3)),this.setAttribute("uv",new bt(r,2)),this.computeVertexNormals();function a(o){const c=[],l=t.curveSegments!==void 0?t.curveSegments:12,h=t.steps!==void 0?t.steps:1,d=t.depth!==void 0?t.depth:1;let u=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,p=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3;const g=t.extrudePath,M=t.UVGenerator!==void 0?t.UVGenerator:am;let b,x=!1,E,T,y,w;if(g){b=g.getSpacedPoints(h),x=!0,u=!1;const Q=g.isCatmullRomCurve3?g.closed:!1;E=g.computeFrenetFrames(h,Q),T=new J,y=new J,w=new J}u||(m=0,f=0,p=0,v=0);const D=o.extractPoints(l);let R=D.shape;const P=D.holes;if(!ji.isClockWise(R)){R=R.reverse();for(let Q=0,X=P.length;Q<X;Q++){const le=P[Q];ji.isClockWise(le)&&(P[Q]=le.reverse())}}function N(Q){const le=10000000000000001e-36;let ve=Q[0];for(let xe=1;xe<=Q.length;xe++){const Be=xe%Q.length,we=Q[Be],Re=we.x-ve.x,De=we.y-ve.y,$e=Re*Re+De*De,z=Math.max(Math.abs(we.x),Math.abs(we.y),Math.abs(ve.x),Math.abs(ve.y)),tt=le*z*z;if($e<=tt){Q.splice(Be,1),xe--;continue}ve=we}}N(R),P.forEach(N);const L=P.length,V=R;for(let Q=0;Q<L;Q++){const X=P[Q];R=R.concat(X)}function Y(Q,X,le){return X||xt("ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(X,le)}const G=R.length;function ae(Q,X,le){let ve,xe,Be;const we=Q.x-X.x,Re=Q.y-X.y,De=le.x-Q.x,$e=le.y-Q.y,z=we*we+Re*Re,tt=we*$e-Re*De;if(Math.abs(tt)>Number.EPSILON){const Ge=Math.sqrt(z),Ke=Math.sqrt(De*De+$e*$e),Te=X.x-Re/Ge,_e=X.y+we/Ge,oe=le.x-$e/Ke,Se=le.y+De/Ke,A=((oe-Te)*$e-(Se-_e)*De)/(we*$e-Re*De);ve=Te+we*A-Q.x,xe=_e+Re*A-Q.y;const _=ve*ve+xe*xe;if(_<=2)return new Ue(ve,xe);Be=Math.sqrt(_/2)}else{let Ge=!1;we>Number.EPSILON?De>Number.EPSILON&&(Ge=!0):we<-Number.EPSILON?De<-Number.EPSILON&&(Ge=!0):Math.sign(Re)===Math.sign($e)&&(Ge=!0),Ge?(ve=-Re,xe=we,Be=Math.sqrt(z)):(ve=we,xe=Re,Be=Math.sqrt(z/2))}return new Ue(ve/Be,xe/Be)}const $=[];for(let Q=0,X=V.length,le=X-1,ve=Q+1;Q<X;Q++,le++,ve++)le===X&&(le=0),ve===X&&(ve=0),$[Q]=ae(V[Q],V[le],V[ve]);const se=[];let q,ue=$.concat();for(let Q=0,X=L;Q<X;Q++){const le=P[Q];q=[];for(let ve=0,xe=le.length,Be=xe-1,we=ve+1;ve<xe;ve++,Be++,we++)Be===xe&&(Be=0),we===xe&&(we=0),q[ve]=ae(le[ve],le[Be],le[we]);se.push(q),ue=ue.concat(q)}let Pe;if(m===0)Pe=ji.triangulateShape(V,P);else{const Q=[],X=[];for(let le=0;le<m;le++){const ve=le/m,xe=f*Math.cos(ve*Math.PI/2),Be=p*Math.sin(ve*Math.PI/2)+v;for(let we=0,Re=V.length;we<Re;we++){const De=Y(V[we],$[we],Be);F(De.x,De.y,-xe),ve===0&&Q.push(De)}for(let we=0,Re=L;we<Re;we++){const De=P[we];q=se[we];const $e=[];for(let z=0,tt=De.length;z<tt;z++){const Ge=Y(De[z],q[z],Be);F(Ge.x,Ge.y,-xe),ve===0&&$e.push(Ge)}ve===0&&X.push($e)}}Pe=ji.triangulateShape(Q,X)}const O=Pe.length,K=p+v;for(let Q=0;Q<G;Q++){const X=u?Y(R[Q],ue[Q],K):R[Q];x?(y.copy(E.normals[0]).multiplyScalar(X.x),T.copy(E.binormals[0]).multiplyScalar(X.y),w.copy(b[0]).add(y).add(T),F(w.x,w.y,w.z)):F(X.x,X.y,0)}for(let Q=1;Q<=h;Q++)for(let X=0;X<G;X++){const le=u?Y(R[X],ue[X],K):R[X];x?(y.copy(E.normals[Q]).multiplyScalar(le.x),T.copy(E.binormals[Q]).multiplyScalar(le.y),w.copy(b[Q]).add(y).add(T),F(w.x,w.y,w.z)):F(le.x,le.y,d/h*Q)}for(let Q=m-1;Q>=0;Q--){const X=Q/m,le=f*Math.cos(X*Math.PI/2),ve=p*Math.sin(X*Math.PI/2)+v;for(let xe=0,Be=V.length;xe<Be;xe++){const we=Y(V[xe],$[xe],ve);F(we.x,we.y,d+le)}for(let xe=0,Be=P.length;xe<Be;xe++){const we=P[xe];q=se[xe];for(let Re=0,De=we.length;Re<De;Re++){const $e=Y(we[Re],q[Re],ve);x?F($e.x,$e.y+b[h-1].y,b[h-1].x+le):F($e.x,$e.y,d+le)}}}de(),be();function de(){const Q=s.length/3;if(u){let X=0,le=G*X;for(let ve=0;ve<O;ve++){const xe=Pe[ve];j(xe[2]+le,xe[1]+le,xe[0]+le)}X=h+m*2,le=G*X;for(let ve=0;ve<O;ve++){const xe=Pe[ve];j(xe[0]+le,xe[1]+le,xe[2]+le)}}else{for(let X=0;X<O;X++){const le=Pe[X];j(le[2],le[1],le[0])}for(let X=0;X<O;X++){const le=Pe[X];j(le[0]+G*h,le[1]+G*h,le[2]+G*h)}}i.addGroup(Q,s.length/3-Q,0)}function be(){const Q=s.length/3;let X=0;H(V,X),X+=V.length;for(let le=0,ve=P.length;le<ve;le++){const xe=P[le];H(xe,X),X+=xe.length}i.addGroup(Q,s.length/3-Q,1)}function H(Q,X){let le=Q.length;for(;--le>=0;){const ve=le;let xe=le-1;xe<0&&(xe=Q.length-1);for(let Be=0,we=h+m*2;Be<we;Be++){const Re=G*Be,De=G*(Be+1),$e=X+ve+Re,z=X+xe+Re,tt=X+xe+De,Ge=X+ve+De;re($e,z,tt,Ge)}}}function F(Q,X,le){c.push(Q),c.push(X),c.push(le)}function j(Q,X,le){Ie(Q),Ie(X),Ie(le);const ve=s.length/3,xe=M.generateTopUV(i,s,ve-3,ve-2,ve-1);ye(xe[0]),ye(xe[1]),ye(xe[2])}function re(Q,X,le,ve){Ie(Q),Ie(X),Ie(ve),Ie(X),Ie(le),Ie(ve);const xe=s.length/3,Be=M.generateSideWallUV(i,s,xe-6,xe-3,xe-2,xe-1);ye(Be[0]),ye(Be[1]),ye(Be[3]),ye(Be[1]),ye(Be[2]),ye(Be[3])}function Ie(Q){s.push(c[Q*3+0]),s.push(c[Q*3+1]),s.push(c[Q*3+2])}function ye(Q){r.push(Q.x),r.push(Q.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){const e=super.toJSON(),t=this.parameters.shapes,i=this.parameters.options;return om(t,i,e)}static fromJSON(e,t){const i=[];for(let r=0,a=e.shapes.length;r<a;r++){const o=t[e.shapes[r]];i.push(o)}const s=e.options.extrudePath;return s!==void 0&&(e.options.extrudePath=new Ho[s.type]().fromJSON(s)),new pl(i,e.options)}}const am={generateTopUV:function(n,e,t,i,s){const r=e[t*3],a=e[t*3+1],o=e[i*3],c=e[i*3+1],l=e[s*3],h=e[s*3+1];return[new Ue(r,a),new Ue(o,c),new Ue(l,h)]},generateSideWallUV:function(n,e,t,i,s,r){const a=e[t*3],o=e[t*3+1],c=e[t*3+2],l=e[i*3],h=e[i*3+1],d=e[i*3+2],u=e[s*3],f=e[s*3+1],p=e[s*3+2],v=e[r*3],m=e[r*3+1],g=e[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new Ue(a,1-c),new Ue(l,1-d),new Ue(u,1-p),new Ue(v,1-g)]:[new Ue(o,1-c),new Ue(h,1-d),new Ue(f,1-p),new Ue(m,1-g)]}};function om(n,e,t){if(t.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){const r=n[i];t.shapes.push(r.uuid)}else t.shapes.push(n.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}class ml extends Ys{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,s=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ml(e.radius,e.detail)}}class ia extends Ys{constructor(e=1,t=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],s=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,s,e,t),this.type="OctahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ia(e.radius,e.detail)}}class is extends tn{constructor(e=1,t=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:s};const r=e/2,a=t/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,d=e/o,u=t/c,f=[],p=[],v=[],m=[];for(let g=0;g<h;g++){const M=g*u-a;for(let b=0;b<l;b++){const x=b*d-r;p.push(x,-M,0),v.push(0,0,1),m.push(b/o),m.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<o;M++){const b=M+l*g,x=M+l*(g+1),E=M+1+l*(g+1),T=M+1+l*g;f.push(b,x,T),f.push(x,E,T)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new is(e.width,e.height,e.widthSegments,e.heightSegments)}}class ii extends tn{constructor(e=1,t=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const h=[],d=new J,u=new J,f=[],p=[],v=[],m=[];for(let g=0;g<=i;g++){const M=[],b=g/i,x=a+b*o,E=e*Math.cos(x),T=Math.sqrt(e*e-E*E);let y=0;g===0&&a===0?y=.5/t:g===i&&c===Math.PI&&(y=-.5/t);for(let w=0;w<=t;w++){const D=w/t,R=s+D*r;d.x=-T*Math.cos(R),d.y=E,d.z=T*Math.sin(R),p.push(d.x,d.y,d.z),u.copy(d).normalize(),v.push(u.x,u.y,u.z),m.push(D+y,1-b),M.push(l++)}h.push(M)}for(let g=0;g<i;g++)for(let M=0;M<t;M++){const b=h[g][M+1],x=h[g][M],E=h[g+1][M],T=h[g+1][M+1];(g!==0||a>0)&&f.push(b,x,T),(g!==i-1||c<Math.PI)&&f.push(x,E,T)}this.setIndex(f),this.setAttribute("position",new bt(p,3)),this.setAttribute("normal",new bt(v,3)),this.setAttribute("uv",new bt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ii(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class ss extends tn{constructor(e=1,t=.4,i=12,s=48,r=Math.PI*2,a=0,o=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:s,arc:r,thetaStart:a,thetaLength:o},i=Math.floor(i),s=Math.floor(s);const c=[],l=[],h=[],d=[],u=new J,f=new J,p=new J;for(let v=0;v<=i;v++){const m=a+v/i*o;for(let g=0;g<=s;g++){const M=g/s*r;f.x=(e+t*Math.cos(m))*Math.cos(M),f.y=(e+t*Math.cos(m))*Math.sin(M),f.z=t*Math.sin(m),l.push(f.x,f.y,f.z),u.x=e*Math.cos(M),u.y=e*Math.sin(M),p.subVectors(f,u).normalize(),h.push(p.x,p.y,p.z),d.push(g/s),d.push(v/i)}}for(let v=1;v<=i;v++)for(let m=1;m<=s;m++){const g=(s+1)*v+m-1,M=(s+1)*(v-1)+m-1,b=(s+1)*(v-1)+m,x=(s+1)*v+m;c.push(g,M,x),c.push(M,b,x)}this.setIndex(c),this.setAttribute("position",new bt(l,3)),this.setAttribute("normal",new bt(h,3)),this.setAttribute("uv",new bt(d,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ss(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc,e.thetaStart,e.thetaLength)}}function rs(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const s=n[t][i];if(Ac(s))s.isRenderTargetTexture?(rt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=s.clone();else if(Array.isArray(s))if(Ac(s[0])){const r=[];for(let a=0,o=s.length;a<o;a++)r[a]=s[a].clone();e[t][i]=r}else e[t][i]=s.slice();else e[t][i]=s}}return e}function rn(n){const e={};for(let t=0;t<n.length;t++){const i=rs(n[t]);for(const s in i)e[s]=i[s]}return e}function Ac(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function lm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function dd(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:mt.workingColorSpace}const Fn={clone:rs,merge:rn};var cm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,hm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class zt extends cs{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=cm,this.fragmentShader=hm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=rs(e.uniforms),this.uniformsGroups=lm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const s in this.uniforms){const a=this.uniforms[s].value;a&&a.isTexture?t.uniforms[s]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[s]={type:"m4",value:a.toArray()}:t.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const s=e.uniforms[i];switch(this.uniforms[i]={},s.type){case"t":this.uniforms[i].value=t[s.value]||null;break;case"c":this.uniforms[i].value=new it().setHex(s.value);break;case"v2":this.uniforms[i].value=new Ue().fromArray(s.value);break;case"v3":this.uniforms[i].value=new J().fromArray(s.value);break;case"v4":this.uniforms[i].value=new Rt().fromArray(s.value);break;case"m3":this.uniforms[i].value=new ot().fromArray(s.value);break;case"m4":this.uniforms[i].value=new St().fromArray(s.value);break;default:this.uniforms[i].value=s.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ud extends zt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class qe extends cs{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new it(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new it(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dm extends cs{constructor(e){super(),this.isMeshNormalMaterial=!0,this.type="MeshNormalMaterial",this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$r,this.normalScale=new Ue(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.flatShading=!1,this.setValues(e)}copy(e){return super.copy(e),this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.flatShading=e.flatShading,this}}class um extends cs{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class fm extends cs{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class gl extends Vt{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new it(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}}class pm extends gl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new it(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){const t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}}const Wa=new St,Rc=new J,Cc=new J;class fd{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ue(512,512),this.mapType=hn,this.map=null,this.mapPass=null,this.matrix=new St,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new zs,this._frameExtents=new Ue(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera;Rc.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rc),Cc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Cc),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,i,s){Wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),i.setFromProjectionMatrix(Wa,e.coordinateSystem,e.reversedDepth);const r=this._frameExtents,a=s?s.z/r.x:1,o=s?s.w/r.y:1,c=s?s.x/r.x:0,l=s?s.y/r.y:0;e.coordinateSystem===Hs||e.reversedDepth?t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+c,0,.5*o,0,.5*o+l,0,0,.5,.5,0,0,0,1),t.multiply(Wa)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Tr=new J,Er=new ls,Ln=new J;class pd extends Vt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new St,this.projectionMatrix=new St,this.projectionMatrixInverse=new St,this.coordinateSystem=Cn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Tr,Er,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tr,Er,Ln.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Tr,Er,Ln),Ln.x===1&&Ln.y===1&&Ln.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tr,Er,Ln.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const hi=new J,Pc=new Ue,Lc=new Ue;class pn extends pd{constructor(e=50,t=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Oo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Oo*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,Pc,Lc),t.subVectors(Lc,Pc)}setViewOffset(e,t,i,s,r,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(xa*.5*this.fov)/this.zoom,i=2*t,s=this.aspect*i,r=-.5*s;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,t-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(r+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class mm extends fd{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0}}class ws extends gl{constructor(e,t,i=0,s=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=s,this.shadow=new mm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}}class vl extends pd{constructor(e=-1,t=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2;let r=i-e,a=i+e,o=s+t,c=s-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class gm extends fd{constructor(){super(new vl(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class vm extends gl{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Vt.DEFAULT_UP),this.updateMatrix(),this.target=new Vt,this.shadow=new gm}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){const t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}}const Ki=-90,Zi=1;class Zr extends Vt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const s=new pn(Ki,Zi,e,t);s.layers=this.layers,this.add(s);const r=new pn(Ki,Zi,e,t);r.layers=this.layers,this.add(r);const a=new pn(Ki,Zi,e,t);a.layers=this.layers,this.add(a);const o=new pn(Ki,Zi,e,t);o.layers=this.layers,this.add(o);const c=new pn(Ki,Zi,e,t);c.layers=this.layers,this.add(c);const l=new pn(Ki,Zi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,s,r,a,o,c]=t;for(const l of t)this.remove(l);if(e===Cn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Hs)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[r,a,o,c,l,h]=this.children,d=e.getRenderTarget(),u=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.mipmapsAutoUpdate;i.texture.mipmapsAutoUpdate=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,r),e.setRenderTarget(i,1,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.mipmapsAutoUpdate=v,e.setRenderTarget(i,5,s),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),e.setRenderTarget(d,u,f),e.xr.enabled=p,i.texture.needsPMREMUpdate=!0}}class xm extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}}class ym{constructor(){this._previousTime=0,this._currentTime=0,this._startTime=performance.now(),this._delta=0,this._elapsed=0,this._timescale=1,this._document=null,this._pageVisibilityHandler=null}connect(e){this._document=e,e.hidden!==void 0&&(this._pageVisibilityHandler=Mm.bind(this),e.addEventListener("visibilitychange",this._pageVisibilityHandler,!1))}disconnect(){this._pageVisibilityHandler!==null&&(this._document.removeEventListener("visibilitychange",this._pageVisibilityHandler),this._pageVisibilityHandler=null),this._document=null}getDelta(){return this._delta/1e3}getElapsed(){return this._elapsed/1e3}getTimescale(){return this._timescale}setTimescale(e){return this._timescale=e,this}reset(){return this._currentTime=performance.now()-this._startTime,this}dispose(){this.disconnect()}update(e){return this._pageVisibilityHandler!==null&&this._document.hidden===!0?this._delta=0:(this._previousTime=this._currentTime,this._currentTime=(e!==void 0?e:performance.now())-this._startTime,this._delta=(this._currentTime-this._previousTime)*this._timescale,this._elapsed+=this._delta),this}}function Mm(){this._document.hidden===!1&&this.reset()}function Dc(n,e,t,i){const s=Sm(i);switch(t){case Gh:return n*e;case sl:return n*e/s.components*s.byteLength;case rl:return n*e/s.components*s.byteLength;case Pi:return n*e*2/s.components*s.byteLength;case al:return n*e*2/s.components*s.byteLength;case Vh:return n*e*3/s.components*s.byteLength;case Rn:return n*e*4/s.components*s.byteLength;case ol:return n*e*4/s.components*s.byteLength;case Fr:case Br:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Or:case Hr:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case co:case uo:return Math.max(n,16)*Math.max(e,8)/4;case lo:case ho:return Math.max(n,8)*Math.max(e,8)/2;case fo:case po:case go:case vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mo:case Wr:case xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Mo:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case So:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case _o:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case wo:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case To:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case Eo:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Co:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Po:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Lo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Do:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Io:case ko:case No:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Uo:case Fo:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Xr:case Bo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Sm(n){switch(n){case hn:case Bh:return{byteLength:1,components:1};case Os:case Oh:case Gt:return{byteLength:2,components:1};case nl:case il:return{byteLength:2,components:4};case On:case tl:case An:return{byteLength:4,components:1};case Hh:case zh:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:qo}}));typeof window<"u"&&(window.__THREE__?rt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=qo);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function md(){let n=null,e=!1,t=null,i=null;function s(r,a){i=n.requestAnimationFrame(s),t(r,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(s),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){n=r}}}function _m(n){const e=new WeakMap;function t(o,c){const l=o.array,h=o.usage,d=l.byteLength,u=n.createBuffer();n.bindBuffer(c,u),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,c,l){const h=c.array,d=c.updateRanges;if(n.bindBuffer(l,o),d.length===0)n.bufferSubData(l,0,h);else{d.sort((f,p)=>f.start-p.start);let u=0;for(let f=1;f<d.length;f++){const p=d[u],v=d[f];v.start<=p.start+p.count+1?p.count=Math.max(p.count,v.start+v.count-p.start):(++u,d[u]=v)}d.length=u+1;for(let f=0,p=d.length;f<p;f++){const v=d[f];n.bufferSubData(l,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=e.get(o);(!h||h.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,wm=`#ifdef USE_ALPHAHASH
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
#endif`,Tm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Em=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Am=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Rm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Cm=`#ifdef USE_AOMAP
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
#endif`,Pm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Lm=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,Dm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Im=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Nm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Um=`#ifdef USE_IRIDESCENCE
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
#endif`,Fm=`#ifdef USE_BUMPMAP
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
#endif`,Bm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Om=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Hm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Gm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Vm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Wm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Xm=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,$m=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,Ym=`vec3 transformedNormal = objectNormal;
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
#endif`,qm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Km=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Zm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Jm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",jm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,e0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,t0=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,n0=`#ifdef USE_ENVMAP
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
#endif`,i0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,s0=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,r0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,a0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,o0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,l0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,c0=`#ifdef USE_GRADIENTMAP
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
}`,h0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,d0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,u0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,f0=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,p0=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,m0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,g0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,v0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,x0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,y0=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,M0=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,S0=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,b0=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,w0=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,T0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,E0=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,A0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,R0=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,C0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,P0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,L0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,D0=`#if defined( USE_POINTS_UV )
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
#endif`,I0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,k0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,N0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,U0=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,F0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,B0=`#ifdef USE_MORPHTARGETS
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
#endif`,O0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,H0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,G0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,V0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,W0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,X0=`#ifdef USE_NORMALMAP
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
#endif`,$0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Y0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,q0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,K0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Z0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,J0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Q0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,j0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,eg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,tg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,ng=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ig=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,sg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,rg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,ag=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,og=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,lg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cg=`#ifdef USE_SKINNING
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
#endif`,hg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dg=`#ifdef USE_SKINNING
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
#endif`,ug=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,fg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,pg=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,mg=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,gg=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,vg=`#ifdef USE_TRANSMISSION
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
#endif`,xg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,yg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,Sg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const _g=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,bg=`uniform sampler2D t2D;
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
}`,wg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tg=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Eg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ag=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`#include <common>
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
}`,Cg=`#if DEPTH_PACKING == 3200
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Pg=`#define DISTANCE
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
}`,Lg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,Dg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ig=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,kg=`uniform float scale;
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
}`,Ng=`uniform vec3 diffuse;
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
}`,Ug=`#include <common>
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
}`,Fg=`uniform vec3 diffuse;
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
}`,Bg=`#define LAMBERT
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
}`,Og=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,Hg=`#define MATCAP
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
}`,zg=`#define MATCAP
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
}`,Gg=`#define NORMAL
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
}`,Vg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Wg=`#define PHONG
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
}`,Xg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,$g=`#define STANDARD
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
}`,Yg=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,qg=`#define TOON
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
}`,Kg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,Zg=`uniform float size;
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
}`,Jg=`uniform vec3 diffuse;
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
}`,Qg=`#include <common>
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
}`,jg=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,ev=`uniform float rotation;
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
}`,tv=`uniform vec3 diffuse;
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
}`,dt={alphahash_fragment:bm,alphahash_pars_fragment:wm,alphamap_fragment:Tm,alphamap_pars_fragment:Em,alphatest_fragment:Am,alphatest_pars_fragment:Rm,aomap_fragment:Cm,aomap_pars_fragment:Pm,batching_pars_vertex:Lm,batching_vertex:Dm,begin_vertex:Im,beginnormal_vertex:km,bsdfs:Nm,iridescence_fragment:Um,bumpmap_pars_fragment:Fm,clipping_planes_fragment:Bm,clipping_planes_pars_fragment:Om,clipping_planes_pars_vertex:Hm,clipping_planes_vertex:zm,color_fragment:Gm,color_pars_fragment:Vm,color_pars_vertex:Wm,color_vertex:Xm,common:$m,defaultnormal_vertex:Ym,displacementmap_pars_vertex:qm,displacementmap_vertex:Km,emissivemap_fragment:Zm,emissivemap_pars_fragment:Jm,colorspace_fragment:Qm,colorspace_pars_fragment:jm,envmap_fragment:e0,envmap_common_pars_fragment:t0,envmap_pars_fragment:n0,envmap_pars_vertex:i0,envmap_physical_pars_fragment:p0,envmap_vertex:s0,fog_vertex:r0,fog_pars_vertex:a0,fog_fragment:o0,fog_pars_fragment:l0,gradientmap_pars_fragment:c0,lightmap_pars_fragment:h0,lights_lambert_fragment:d0,lights_lambert_pars_fragment:u0,lights_pars_begin:f0,lights_toon_fragment:m0,lights_toon_pars_fragment:g0,lights_phong_fragment:v0,lights_phong_pars_fragment:x0,lights_physical_fragment:y0,lights_physical_pars_fragment:M0,lights_fragment_begin:S0,lights_fragment_maps:_0,lights_fragment_end:b0,lightprobes_pars_fragment:w0,logdepthbuf_fragment:T0,logdepthbuf_pars_fragment:E0,logdepthbuf_pars_vertex:A0,logdepthbuf_vertex:R0,map_fragment:C0,map_pars_fragment:P0,map_particle_fragment:L0,map_particle_pars_fragment:D0,metalnessmap_fragment:I0,metalnessmap_pars_fragment:k0,morphinstance_vertex:N0,morphcolor_vertex:U0,morphnormal_vertex:F0,morphtarget_pars_vertex:B0,morphtarget_vertex:O0,normal_fragment_begin:H0,normal_fragment_maps:z0,normal_pars_fragment:G0,normal_pars_vertex:V0,normal_vertex:W0,normalmap_pars_fragment:X0,clearcoat_normal_fragment_begin:$0,clearcoat_normal_fragment_maps:Y0,clearcoat_pars_fragment:q0,iridescence_pars_fragment:K0,opaque_fragment:Z0,packing:J0,premultiplied_alpha_fragment:Q0,project_vertex:j0,dithering_fragment:eg,dithering_pars_fragment:tg,roughnessmap_fragment:ng,roughnessmap_pars_fragment:ig,shadowmap_pars_fragment:sg,shadowmap_pars_vertex:rg,shadowmap_vertex:ag,shadowmask_pars_fragment:og,skinbase_vertex:lg,skinning_pars_vertex:cg,skinning_vertex:hg,skinnormal_vertex:dg,specularmap_fragment:ug,specularmap_pars_fragment:fg,tonemapping_fragment:pg,tonemapping_pars_fragment:mg,transmission_fragment:gg,transmission_pars_fragment:vg,uv_pars_fragment:xg,uv_pars_vertex:yg,uv_vertex:Mg,worldpos_vertex:Sg,background_vert:_g,background_frag:bg,backgroundCube_vert:wg,backgroundCube_frag:Tg,cube_vert:Eg,cube_frag:Ag,depth_vert:Rg,depth_frag:Cg,distance_vert:Pg,distance_frag:Lg,equirect_vert:Dg,equirect_frag:Ig,linedashed_vert:kg,linedashed_frag:Ng,meshbasic_vert:Ug,meshbasic_frag:Fg,meshlambert_vert:Bg,meshlambert_frag:Og,meshmatcap_vert:Hg,meshmatcap_frag:zg,meshnormal_vert:Gg,meshnormal_frag:Vg,meshphong_vert:Wg,meshphong_frag:Xg,meshphysical_vert:$g,meshphysical_frag:Yg,meshtoon_vert:qg,meshtoon_frag:Kg,points_vert:Zg,points_frag:Jg,shadow_vert:Qg,shadow_frag:jg,sprite_vert:ev,sprite_frag:tv},Ve={common:{diffuse:{value:new it(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ot}},envmap:{envMap:{value:null},envMapRotation:{value:new ot},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ot}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ot}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ot},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ot},normalScale:{value:new Ue(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ot},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ot}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ot}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ot}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new it(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new it(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0},uvTransform:{value:new ot}},sprite:{diffuse:{value:new it(16777215)},opacity:{value:1},center:{value:new Ue(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ot},alphaMap:{value:null},alphaMapTransform:{value:new ot},alphaTest:{value:0}}},Nn={basic:{uniforms:rn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:dt.meshbasic_vert,fragmentShader:dt.meshbasic_frag},lambert:{uniforms:rn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new it(0)},envMapIntensity:{value:1}}]),vertexShader:dt.meshlambert_vert,fragmentShader:dt.meshlambert_frag},phong:{uniforms:rn([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new it(0)},specular:{value:new it(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:dt.meshphong_vert,fragmentShader:dt.meshphong_frag},standard:{uniforms:rn([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new it(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag},toon:{uniforms:rn([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new it(0)}}]),vertexShader:dt.meshtoon_vert,fragmentShader:dt.meshtoon_frag},matcap:{uniforms:rn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:dt.meshmatcap_vert,fragmentShader:dt.meshmatcap_frag},points:{uniforms:rn([Ve.points,Ve.fog]),vertexShader:dt.points_vert,fragmentShader:dt.points_frag},dashed:{uniforms:rn([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:dt.linedashed_vert,fragmentShader:dt.linedashed_frag},depth:{uniforms:rn([Ve.common,Ve.displacementmap]),vertexShader:dt.depth_vert,fragmentShader:dt.depth_frag},normal:{uniforms:rn([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:dt.meshnormal_vert,fragmentShader:dt.meshnormal_frag},sprite:{uniforms:rn([Ve.sprite,Ve.fog]),vertexShader:dt.sprite_vert,fragmentShader:dt.sprite_frag},background:{uniforms:{uvTransform:{value:new ot},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:dt.background_vert,fragmentShader:dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ot}},vertexShader:dt.backgroundCube_vert,fragmentShader:dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:dt.cube_vert,fragmentShader:dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:dt.equirect_vert,fragmentShader:dt.equirect_frag},distance:{uniforms:rn([Ve.common,Ve.displacementmap,{referencePosition:{value:new J},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:dt.distance_vert,fragmentShader:dt.distance_frag},shadow:{uniforms:rn([Ve.lights,Ve.fog,{color:{value:new it(0)},opacity:{value:1}}]),vertexShader:dt.shadow_vert,fragmentShader:dt.shadow_frag}};Nn.physical={uniforms:rn([Nn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ot},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ot},clearcoatNormalScale:{value:new Ue(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ot},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ot},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ot},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ot},sheen:{value:0},sheenColor:{value:new it(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ot},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ot},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ot},transmissionSamplerSize:{value:new Ue},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ot},attenuationDistance:{value:0},attenuationColor:{value:new it(0)},specularColor:{value:new it(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ot},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ot},anisotropyVector:{value:new Ue},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ot}}]),vertexShader:dt.meshphysical_vert,fragmentShader:dt.meshphysical_frag};const Ar={r:0,b:0,g:0},nv=new St,gd=new ot;gd.set(-1,0,0,0,1,0,0,0,1);function iv(n,e,t,i,s,r){const a=new it(0);let o=s===!0?0:1,c,l,h=null,d=0,u=null;function f(M){let b=M.isScene===!0?M.background:null;if(b&&b.isTexture){const x=M.backgroundBlurriness>0;b=e.get(b,x)}return b}function p(M){let b=!1;const x=f(M);x===null?m(a,o):x&&x.isColor&&(m(x,1),b=!0);const E=n.xr.getEnvironmentBlendMode();E==="additive"?t.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,r),(n.autoClear||b)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(M,b){const x=f(b);x&&x.isCubeTexture?(l===void 0&&(l=new Ae(new Xe(1,1,1),new zt({name:"BackgroundCubeMaterial",uniforms:rs(Nn.backgroundCube.uniforms),vertexShader:Nn.backgroundCube.vertexShader,fragmentShader:Nn.backgroundCube.fragmentShader,side:ln,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(E,T,y){this.matrixWorld.copyPosition(y.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=b.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(nv.makeRotationFromEuler(b.backgroundRotation)).transpose(),x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(gd),l.material.toneMapped=mt.getTransfer(x.colorSpace)!==_t,(h!==x||d!==x.version||u!==n.toneMapping)&&(l.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Ae(new is(2,2),new zt({name:"BackgroundMaterial",uniforms:rs(Nn.background.uniforms),vertexShader:Nn.background.vertexShader,fragmentShader:Nn.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=b.backgroundIntensity,c.material.toneMapped=mt.getTransfer(x.colorSpace)!==_t,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||u!==n.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,u=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function m(M,b){M.getRGB(Ar,dd(n)),t.buffers.color.setClear(Ar.r,Ar.g,Ar.b,b,r)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(M,b=1){a.set(M),o=b,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,m(a,o)},render:p,addToRenderList:v,dispose:g}}function sv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=u(null);let r=s,a=!1;function o(P,k,N,L,V){let Y=!1;const G=d(P,L,N,k);r!==G&&(r=G,l(r.object)),Y=f(P,L,N,V),Y&&p(P,L,N,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(Y||a)&&(a=!1,x(P,k,N,L),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function c(){return n.createVertexArray()}function l(P){return n.bindVertexArray(P)}function h(P){return n.deleteVertexArray(P)}function d(P,k,N,L){const V=L.wireframe===!0;let Y=i[k.id];Y===void 0&&(Y={},i[k.id]=Y);const G=P.isInstancedMesh===!0?P.id:0;let ae=Y[G];ae===void 0&&(ae={},Y[G]=ae);let $=ae[N.id];$===void 0&&($={},ae[N.id]=$);let se=$[V];return se===void 0&&(se=u(c()),$[V]=se),se}function u(P){const k=[],N=[],L=[];for(let V=0;V<t;V++)k[V]=0,N[V]=0,L[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:k,enabledAttributes:N,attributeDivisors:L,object:P,attributes:{},index:null}}function f(P,k,N,L){const V=r.attributes,Y=k.attributes;let G=0;const ae=N.getAttributes();for(const $ in ae)if(ae[$].location>=0){const q=V[$];let ue=Y[$];if(ue===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(ue=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(ue=P.instanceColor)),q===void 0||q.attribute!==ue||ue&&q.data!==ue.data)return!0;G++}return r.attributesNum!==G||r.index!==L}function p(P,k,N,L){const V={},Y=k.attributes;let G=0;const ae=N.getAttributes();for(const $ in ae)if(ae[$].location>=0){let q=Y[$];q===void 0&&($==="instanceMatrix"&&P.instanceMatrix&&(q=P.instanceMatrix),$==="instanceColor"&&P.instanceColor&&(q=P.instanceColor));const ue={};ue.attribute=q,q&&q.data&&(ue.data=q.data),V[$]=ue,G++}r.attributes=V,r.attributesNum=G,r.index=L}function v(){const P=r.newAttributes;for(let k=0,N=P.length;k<N;k++)P[k]=0}function m(P){g(P,0)}function g(P,k){const N=r.newAttributes,L=r.enabledAttributes,V=r.attributeDivisors;N[P]=1,L[P]===0&&(n.enableVertexAttribArray(P),L[P]=1),V[P]!==k&&(n.vertexAttribDivisor(P,k),V[P]=k)}function M(){const P=r.newAttributes,k=r.enabledAttributes;for(let N=0,L=k.length;N<L;N++)k[N]!==P[N]&&(n.disableVertexAttribArray(N),k[N]=0)}function b(P,k,N,L,V,Y,G){G===!0?n.vertexAttribIPointer(P,k,N,V,Y):n.vertexAttribPointer(P,k,N,L,V,Y)}function x(P,k,N,L){v();const V=L.attributes,Y=N.getAttributes(),G=k.defaultAttributeValues;for(const ae in Y){const $=Y[ae];if($.location>=0){let se=V[ae];if(se===void 0&&(ae==="instanceMatrix"&&P.instanceMatrix&&(se=P.instanceMatrix),ae==="instanceColor"&&P.instanceColor&&(se=P.instanceColor)),se!==void 0){const q=se.normalized,ue=se.itemSize,Pe=e.get(se);if(Pe===void 0)continue;const O=Pe.buffer,K=Pe.type,de=Pe.bytesPerElement,be=K===n.INT||K===n.UNSIGNED_INT||se.gpuType===tl;if(se.isInterleavedBufferAttribute){const H=se.data,F=H.isInterleavedBuffer===!0?H.stride:H.itemSize,j=se.offset;if(H.isInstancedInterleavedBuffer||H.isInstancedBufferAttribute){for(let re=0;re<$.locationSize;re++)g($.location+re,H.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let re=0;re<$.locationSize;re++)m($.location+re);n.bindBuffer(n.ARRAY_BUFFER,O);for(let re=0;re<$.locationSize;re++)b($.location+re,ue/$.locationSize,K,q,F*de,(j+ue/$.locationSize*re)*de,be)}else{if(se.isInstancedBufferAttribute){for(let H=0;H<$.locationSize;H++)g($.location+H,se.meshPerAttribute);P.isInstancedMesh!==!0&&L._maxInstanceCount===void 0&&(L._maxInstanceCount=se.meshPerAttribute*se.count)}else for(let H=0;H<$.locationSize;H++)m($.location+H);n.bindBuffer(n.ARRAY_BUFFER,O);for(let H=0;H<$.locationSize;H++)b($.location+H,ue/$.locationSize,K,q,ue*de,ue/$.locationSize*H*de,be)}}else if(G!==void 0){const q=G[ae];if(q!==void 0)switch(q.length){case 2:n.vertexAttrib2fv($.location,q);break;case 3:n.vertexAttrib3fv($.location,q);break;case 4:n.vertexAttrib4fv($.location,q);break;default:n.vertexAttrib1fv($.location,q)}}}}M()}function E(){D();for(const P in i){const k=i[P];for(const N in k){const L=k[N];for(const V in L){const Y=L[V];for(const G in Y)h(Y[G].object),delete Y[G];delete L[V]}}delete i[P]}}function T(P){if(i[P.id]===void 0)return;const k=i[P.id];for(const N in k){const L=k[N];for(const V in L){const Y=L[V];for(const G in Y)h(Y[G].object),delete Y[G];delete L[V]}}delete i[P.id]}function y(P){for(const k in i){const N=i[k];for(const L in N){const V=N[L];if(V[P.id]===void 0)continue;const Y=V[P.id];for(const G in Y)h(Y[G].object),delete Y[G];delete V[P.id]}}}function w(P){for(const k in i){const N=i[k],L=P.isInstancedMesh===!0?P.id:0,V=N[L];if(V!==void 0){for(const Y in V){const G=V[Y];for(const ae in G)h(G[ae].object),delete G[ae];delete V[Y]}delete N[L],Object.keys(N).length===0&&delete i[k]}}}function D(){R(),a=!0,r!==s&&(r=s,l(r.object))}function R(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:D,resetDefaultState:R,dispose:E,releaseStatesOfGeometry:T,releaseStatesOfObject:w,releaseStatesOfProgram:y,initAttributes:v,enableAttribute:m,disableUnusedAttributes:M}}function rv(n,e,t){let i;function s(c){i=c}function r(c,l){n.drawArrays(i,c,l),t.update(l,i,1)}function a(c,l,h){h!==0&&(n.drawArraysInstanced(i,c,l,h),t.update(l,i,h))}function o(c,l,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,h);let u=0;for(let f=0;f<h;f++)u+=l[f];t.update(u,i,1)}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o}function av(n,e,t,i){let s;function r(){if(s!==void 0)return s;if(e.has("EXT_texture_filter_anisotropic")===!0){const y=e.get("EXT_texture_filter_anisotropic");s=n.getParameter(y.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(y){return!(y!==Rn&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(y){const w=y===Gt&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(y!==hn&&y!==An&&!w&&i.convert(y)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function c(y){if(y==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";y="mediump"}return y==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const h=c(l);h!==l&&(rt("WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);const d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),u=t.logarithmicDepthBuffer===!0&&d===!1;t.reversedDepthBuffer===!0&&d===!1&&rt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),t.logarithmicDepthBuffer===!0&&d===!0&&rt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:d,maxTextures:f,maxVertexTextures:p,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:x,maxSamples:E,samples:T}}function ov(n){const e=this;let t=null,i=0,s=!1,r=!1;const a=new di,o=new ot,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){const f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){t=h(d,u,0)},this.setState=function(d,u,f){const p=d.clippingPlanes,v=d.clipIntersection,m=d.clipShadows,g=n.get(d);if(!s||p===null||p.length===0||r&&!m)r?h(null):l();else{const M=r?0:i,b=M*4;let x=g.clippingState||null;c.value=x,x=h(p,u,b,f);for(let E=0;E!==b;++E)x[E]=t[E];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function h(d,u,f,p){const v=d!==null?d.length:0;let m=null;if(v!==0){if(m=c.value,p!==!0||m===null){const g=f+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(m===null||m.length<g)&&(m=new Float32Array(g));for(let b=0,x=f;b!==v;++b,x+=4)a.copy(d[b]).applyMatrix4(M,o),a.normal.toArray(m,x),m[x+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}class sa extends Yt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},s=[i,i,i,i,i,i];this.texture=new jh(s),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xe(5,5,5),r=new zt({name:"CubemapFromEquirect",uniforms:rs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:ln,blending:an});r.uniforms.tEquirect.value=t;const a=new Ae(s,r),o=t.minFilter;return t.minFilter===jn&&(t.minFilter=$t),new Zr(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,s=!0){const r=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,s);e.setRenderTarget(r)}}const Ic=256,lv=3,cv=20,vd=256,xd=16,hv=3,dv=new J,uv=new it;class Xs{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new Zr(1,10,null),this._boxMesh=new Ae(new Xe(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,i=.1,s=100,r={}){const{size:a=256,position:o=dv}=r,c=this._renderer;this._setSize(a);const l=this._allocateTarget(),h=this._getSourceTarget(!0);t>0&&(h.texture.mipmapsAutoUpdate=!1);const d=c.autoClear,u=c.autoClearColor,f=c.autoClearDepth,p=c.autoClearStencil,v=e.background;c.autoClear=!0,c.autoClearColor=!0,c.autoClearDepth=!0,c.autoClearStencil=!0,v===null&&(e.background=c.getClearColor(uv));const m=new Zr(i,s,h);return m.position.copy(o),m.update(c,e),c.autoClear=d,c.autoClearColor=u,c.autoClearDepth=f,c.autoClearStencil=p,e.background=v,t>0&&(h.texture.mipmapsAutoUpdate=!0,this._blur(l,t)),this._applyPMREM(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Uc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Nc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(Ic,ip(e))}_fromTexture(e,t){e.mapping===ts||e.mapping===Bs?this._setSize(e.image.length===0?Ic:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);const i=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(i),i}_allocateTarget(){const e=this._cubeSize,t=kc(e,!1,!1),i=Math.log2(e)-lv;for(let s=0;s<=i;s++)t.texture.mipmaps.push({width:e>>s,height:e>>s});return t.texture.name="PMREM",t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){const t=this._cubeSize,i=this._sourceTarget;return(i===null||i.width!==t||e&&i.depthBuffer===!1)&&(i!==null&&i.dispose(),this._sourceTarget=kc(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,i){const s=this._boxMesh,r=this._cubeCamera;s.material=i,r.renderTarget=e,r.activeMipmapLevel=t;const a=e.width>>t;e.viewport.set(0,0,a,a),r.update(this._renderer,s),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===ts||e.mapping===Bs?(this._cubemapMaterial===null&&(this._cubemapMaterial=Uc()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Nc()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(e){this._ggxMaterial===null&&(this._ggxMaterial=fv(),this._integrationMaterial=pv());const t=this._cubeSize,i=e.texture.mipmaps.length-1,s=this._ggxMaterial.uniforms;s.envMap.value=this._sourceTarget.texture;const r=this._integrationMaterial.uniforms;r.envMap.value=this._sourceTarget.texture,r.sourceLod.value=Math.log2(t/xd);for(let a=0;a<=i;a++){const o=Xs.lodToRoughness(a,i);if(a>i-hv)r.roughness.value=o,this._renderCube(e,a,this._integrationMaterial);else{const c=o>0?Math.log2(t)+.5*Math.log2(6/(vd*Math.pow(o,4)))+.5:0;s.roughness.value=o,s.lodBias.value=c,this._renderCube(e,a,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=mv());const i=this._blurMaterial,s=i.uniforms,r=this._sourceTarget;s.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,s.envMap.value=r.texture,this._renderCube(e,0,i),s.envMap.value=e.texture,this._renderCube(r,0,i)}}function kc(n,e,t){return new sa(n,{minFilter:jn,generateMipmaps:e,type:Gt,colorSpace:Yr,depthBuffer:t})}function qs(n,e,t){return new zt({name:n,uniforms:e,vertexShader:dt.cube_vert,fragmentShader:t,side:ln,blending:an,depthTest:!1,depthWrite:!1})}function fv(){return qs("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${vd}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function pv(){return qs("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:xd}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function mv(){return qs("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${cv}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function Nc(){return qs("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Uc(){return qs("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function gv(n){let e=new WeakMap,t=new WeakMap,i=null;function s(u,f=!1){return u==null?null:f?a(u):r(u)}function r(u){if(u&&u.isTexture){const f=u.mapping;if(f===fa||f===pa)if(e.has(u)){const p=e.get(u).texture;return o(p,u.mapping)}else{const p=u.image;if(p&&p.height>0){const v=new sa(p.height);return v.fromEquirectangularTexture(n,u),e.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function a(u){if(u&&u.isTexture&&u.isPMREMTexture!==!0){const f=u.mapping,p=f===fa||f===pa,v=f===ts||f===Bs;if(p||v){let m=t.get(u);const g=m!==void 0?m.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==g)return i===null&&(i=new Xs(n)),m=p?i.fromEquirectangular(u,m):i.fromCubemap(u,m),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),m.texture;if(m!==void 0)return m.texture;{const M=u.image;return p&&M&&M.height>0||v&&M&&c(M)?(i===null&&(i=new Xs(n)),m=p?i.fromEquirectangular(u):i.fromCubemap(u),m.texture.pmremVersion=u.pmremVersion,t.set(u,m),u.addEventListener("dispose",h),m.texture):null}}}return u}function o(u,f){return f===fa?u.mapping=ts:f===pa&&(u.mapping=Bs),u}function c(u){let f=0;const p=6;for(let v=0;v<p;v++)u[v]!==void 0&&f++;return f===p}function l(u){const f=u.target;f.removeEventListener("dispose",l);const p=e.get(f);p!==void 0&&(e.delete(f),p.dispose())}function h(u){const f=u.target;f.removeEventListener("dispose",h);const p=t.get(f);p!==void 0&&(t.delete(f),p.dispose())}function d(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:s,dispose:d}}function vv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const s=n.getExtension(i);return e[i]=s,s}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const s=t(i);return s===null&&zr("WebGLRenderer: "+i+" extension not supported."),s}}}function xv(n,e,t,i){const s={},r=new WeakMap,a=new FinalizationRegistry(p=>delete s[p]);function o(p){c(p.target)}function c(p){p.index!==null&&e.remove(p.index);for(const m in p.attributes)e.remove(p.attributes[m]);p.removeEventListener("dispose",o),delete s[p.id],a.unregister(p);const v=r.get(p);v&&(e.remove(v),r.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function l(p,v){return s[v.id]!==void 0||(v.addEventListener("dispose",o),s[v.id]=new WeakRef(v),a.register(v,v.id,v),t.memory.geometries++),v}function h(p){const v=p.attributes;for(const m in v)e.update(v[m],n.ARRAY_BUFFER)}function d(p){const v=p.index,m=p.attributes.position;let g=0;if(m===void 0)return;const M=v!==null?v.array.length:m.array.length/3-1,b=m.count>=65535?Qh:Jh,x=new b(Math.ceil(M/3)*6,1),E=x.array;if(v!==null){const y=v.array;g=v.version;for(let w=0,D=0;w<M;w+=3){const R=y[w+0],P=y[w+1],k=y[w+2];E[D++]=R,E[D++]=P,E[D++]=P,E[D++]=k,E[D++]=k,E[D++]=R}}else{g=m.version;for(let y=0,w=0;y<M;y+=3){const D=y+0,R=y+1,P=y+2;E[w++]=D,E[w++]=R,E[w++]=R,E[w++]=P,E[w++]=P,E[w++]=D}}x.version=g;const T=r.get(p);T&&e.remove(T),r.set(p,x)}function u(p){const v=r.get(p);if(v){const m=p.index;m!==null&&v.version<m.version&&d(p)}else d(p);return r.get(p)}function f(){for(const p in s){const v=s[p].deref();v!==void 0&&c(v)}}return{get:l,update:h,getWireframeAttribute:u,dispose:f}}function yv(n,e,t){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,u){n.drawElements(i,u,r,d*a),t.update(u,i,1)}function l(d,u,f){f!==0&&(n.drawElementsInstanced(i,u,r,d*a,f),t.update(u,i,f))}function h(d,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,r,d,0,f);let v=0;for(let m=0;m<f;m++)v+=u[m];t.update(v,i,1)}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h}function Mv(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(r/3);break;case n.LINES:t.lines+=o*(r/2);break;case n.LINE_STRIP:t.lines+=o*(r-1);break;case n.LINE_LOOP:t.lines+=o*r;break;case n.POINTS:t.points+=o*r;break;default:xt("WebGLInfo: Unknown draw mode:",a);break}}function s(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:s,update:i}}function Sv(n,e,t){const i=new WeakMap,s=new Rt;function r(a,o,c){const l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=h!==void 0?h.length:0;let u=i.get(o);if(u===void 0||u.count!==d){let D=function(){y.dispose(),i.delete(o),o.removeEventListener("dispose",D)};u!==void 0&&u.texture.dispose();const f=o.morphAttributes.position!==void 0,p=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],g=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let b=0;f===!0&&(b=1),p===!0&&(b=2),v===!0&&(b=3);let x=o.attributes.position.count*b,E=1;x>e.maxTextureSize&&(E=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);const T=new Float32Array(x*E*4*d),y=new qh(T,x,E,d);y.type=An,y.needsUpdate=!0;const w=b*4;for(let R=0;R<d;R++){const P=m[R],k=g[R],N=M[R],L=x*E*4*R;for(let V=0;V<P.count;V++){const Y=V*w;f===!0&&(s.fromBufferAttribute(P,V),T[L+Y+0]=s.x,T[L+Y+1]=s.y,T[L+Y+2]=s.z,T[L+Y+3]=0),p===!0&&(s.fromBufferAttribute(k,V),T[L+Y+4]=s.x,T[L+Y+5]=s.y,T[L+Y+6]=s.z,T[L+Y+7]=0),v===!0&&(s.fromBufferAttribute(N,V),T[L+Y+8]=s.x,T[L+Y+9]=s.y,T[L+Y+10]=s.z,T[L+Y+11]=N.itemSize===4?s.w:1)}}u={count:d,texture:y,size:new Ue(x,E)},i.set(o,u),o.addEventListener("dispose",D)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const p=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",p),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",u.size)}return{update:r}}function _v(n,e,t,i,s){let r=new WeakMap;function a(l){const h=s.render.frame,d=l.geometry,u=e.get(l,d);if(r.get(u)!==h&&(e.update(u),r.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),r.get(l)!==h&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,h))),l.isSkinnedMesh){const f=l.skeleton;r.get(f)!==h&&(f.update(),r.set(f,h))}return u}function o(){r=new WeakMap}function c(l){const h=l.target;h.removeEventListener("dispose",c),i.releaseStatesOfObject(h),t.remove(h.instanceMatrix),h.instanceColor!==null&&t.remove(h.instanceColor)}return{update:a,dispose:o}}const bv={[Ko]:"LINEAR_TONE_MAPPING",[Zo]:"REINHARD_TONE_MAPPING",[Jo]:"CINEON_TONE_MAPPING",[jr]:"ACES_FILMIC_TONE_MAPPING",[jo]:"AGX_TONE_MAPPING",[el]:"NEUTRAL_TONE_MAPPING",[Qo]:"CUSTOM_TONE_MAPPING"};function wv(n,e,t,i,s,r){const a=new Yt(e,t,{type:n,depthBuffer:s,stencilBuffer:r,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null,l=null;const h=new tn;h.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new bt([0,2,0,0,2,0],2));const d=new ud({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),u=new Ae(h,d),f=new vl(-1,1,1,-1,0,1);let p=null,v=null,m=!1,g,M=null,b=[],x=!1;this.setSize=function(E,T){a.setSize(E,T),o!==null&&o.setSize(E,T),c!==null&&c.setSize(E,T);for(let y=0;y<b.length;y++){const w=b[y];w.setSize&&w.setSize(E,T)}},this.setEffects=function(E){b=E,x=b.length>0&&b[0].isRenderPass===!0;const T=a.width,y=a.height;b.length>0&&o===null&&(o=new Yt(T,y,{type:Gt,depthBuffer:!1,stencilBuffer:!1}),c=new Yt(T,y,{type:Gt,depthBuffer:!1,stencilBuffer:!1}));const w=s===!0&&b.some(D=>D.needsDepthTexture===!0);w!==(a.depthTexture!==null)&&(w===!0&&l===null&&(l=new Li(T,y),r===!0&&(l.format=ei,l.type=Ci)),a.dispose(),a.depthTexture=w?l:null,a.resolveDepthBuffer=w,a.storeMultisampledDepthBuffer=w);for(let D=0;D<b.length;D++){const R=b[D];R.setSize&&R.setSize(T,y),w&&R.needsDepthTexture===!0&&R.setDepthTexture&&R.setDepthTexture(l)}},this.begin=function(E,T){if(m||E.toneMapping===ti&&b.length===0)return!1;if(M=T,T!==null){const y=T.width,w=T.height;(a.width!==y||a.height!==w)&&this.setSize(y,w)}return x===!1&&E.setRenderTarget(a),g=E.toneMapping,E.toneMapping=ti,!0},this.hasRenderPass=function(){return x},this.end=function(E,T){E.toneMapping=g,m=!0;let y=a,w=o;for(let D=0;D<b.length;D++){const R=b[D];R.enabled!==!1&&(R.render(E,w,y,T),R.needsSwap!==!1&&(y=w,w=w===o?c:o))}if(p!==E.outputColorSpace||v!==E.toneMapping){p=E.outputColorSpace,v=E.toneMapping,d.defines={},mt.getTransfer(p)===_t&&(d.defines.SRGB_TRANSFER="");const D=bv[v];D&&(d.defines[D]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=y.texture,E.setRenderTarget(M),E.render(u,f),M=null,m=!1},this.isCompositing=function(){return m},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),h.dispose(),d.dispose()}}const yd=new en,Md=new Li(1,1),Sd=new ed(1),_d=new qh,bd=new dp,wd=new jh,Fc=[],Bc=[],Oc=new Float32Array(16),Hc=new Float32Array(9),zc=new Float32Array(4);function hs(n,e,t){const i=n[0];if(i<=0||i>0)return n;const s=e*t;let r=Fc[s];if(r===void 0&&(r=new Float32Array(s),Fc[s]=r),e!==0){i.toArray(r,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(r,o)}return r}function Ft(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function ra(n,e){let t=Bc[e];t===void 0&&(t=new Int32Array(e),Bc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Tv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Ev(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2fv(this.addr,e),Bt(t,e)}}function Av(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ft(t,e))return;n.uniform3fv(this.addr,e),Bt(t,e)}}function Rv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4fv(this.addr,e),Bt(t,e)}}function Cv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,i))return;zc.set(i),n.uniformMatrix2fv(this.addr,!1,zc),Bt(t,i)}}function Pv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,i))return;Hc.set(i),n.uniformMatrix3fv(this.addr,!1,Hc),Bt(t,i)}}function Lv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Ft(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Bt(t,e)}else{if(Ft(t,i))return;Oc.set(i),n.uniformMatrix4fv(this.addr,!1,Oc),Bt(t,i)}}function Dv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Iv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2iv(this.addr,e),Bt(t,e)}}function kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3iv(this.addr,e),Bt(t,e)}}function Nv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4iv(this.addr,e),Bt(t,e)}}function Uv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Fv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ft(t,e))return;n.uniform2uiv(this.addr,e),Bt(t,e)}}function Bv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ft(t,e))return;n.uniform3uiv(this.addr,e),Bt(t,e)}}function Ov(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ft(t,e))return;n.uniform4uiv(this.addr,e),Bt(t,e)}}function aa(n){return n.version===0&&(n.compareFunction=$h,n.needsUpdate=!0),n}function Hv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?r=aa(Md):r=yd,t.setTexture2D(e||r,s)}function zv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture3D(e||bd,s)}function Gv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_CUBE_SHADOW?r=aa(Sd):r=wd,t.setTextureCube(e||r,s)}function Vv(n,e,t){const i=this.cache,s=t.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),t.setTexture2DArray(e||_d,s)}function Wv(n){switch(n){case 5126:return Tv;case 35664:return Ev;case 35665:return Av;case 35666:return Rv;case 35674:return Cv;case 35675:return Pv;case 35676:return Lv;case 5124:case 35670:return Dv;case 35667:case 35671:return Iv;case 35668:case 35672:return kv;case 35669:case 35673:return Nv;case 5125:return Uv;case 36294:return Fv;case 36295:return Bv;case 36296:return Ov;case 35678:case 36198:case 36298:case 36306:case 35682:return Hv;case 35679:case 36299:case 36307:return zv;case 35680:case 36300:case 36308:case 36293:return Gv;case 36289:case 36303:case 36311:case 36292:return Vv}}function Xv(n,e){n.uniform1fv(this.addr,e)}function $v(n,e){const t=hs(e,this.size,2);n.uniform2fv(this.addr,t)}function Yv(n,e){const t=hs(e,this.size,3);n.uniform3fv(this.addr,t)}function qv(n,e){const t=hs(e,this.size,4);n.uniform4fv(this.addr,t)}function Kv(n,e){const t=hs(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Zv(n,e){const t=hs(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Jv(n,e){const t=hs(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Qv(n,e){n.uniform1iv(this.addr,e)}function jv(n,e){n.uniform2iv(this.addr,e)}function ex(n,e){n.uniform3iv(this.addr,e)}function tx(n,e){n.uniform4iv(this.addr,e)}function nx(n,e){n.uniform1uiv(this.addr,e)}function ix(n,e){n.uniform2uiv(this.addr,e)}function sx(n,e){n.uniform3uiv(this.addr,e)}function rx(n,e){n.uniform4uiv(this.addr,e)}function ax(n,e,t){const i=this.cache,s=e.length,r=ra(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));let a;this.type===n.SAMPLER_2D_SHADOW?a=aa(Md):a=yd;for(let o=0;o!==s;++o)t.setTexture2D(e[o]||a,r[o])}function ox(n,e,t){const i=this.cache,s=e.length,r=ra(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture3D(e[a]||bd,r[a])}function lx(n,e,t){const i=this.cache,s=e.length,r=ra(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));let a;this.type===n.SAMPLER_CUBE_SHADOW?a=aa(Sd):a=wd;for(let o=0;o!==s;++o)t.setTextureCube(e[o]||a,r[o])}function cx(n,e,t){const i=this.cache,s=e.length,r=ra(t,s);Ft(i,r)||(n.uniform1iv(this.addr,r),Bt(i,r));for(let a=0;a!==s;++a)t.setTexture2DArray(e[a]||_d,r[a])}function hx(n){switch(n){case 5126:return Xv;case 35664:return $v;case 35665:return Yv;case 35666:return qv;case 35674:return Kv;case 35675:return Zv;case 35676:return Jv;case 5124:case 35670:return Qv;case 35667:case 35671:return jv;case 35668:case 35672:return ex;case 35669:case 35673:return tx;case 5125:return nx;case 36294:return ix;case 36295:return sx;case 36296:return rx;case 35678:case 36198:case 36298:case 36306:case 35682:return ax;case 35679:case 36299:case 36307:return ox;case 35680:case 36300:case 36308:case 36293:return lx;case 36289:case 36303:case 36311:case 36292:return cx}}class dx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Wv(t.type)}}class ux{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=hx(t.type)}}class fx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const s=this.seq;for(let r=0,a=s.length;r!==a;++r){const o=s[r];o.setValue(e,t[o.id],i)}}}const Xa=/(\w+)(\])?(\[|\.)?/g;function Gc(n,e){n.seq.push(e),n.map[e.id]=e}function px(n,e,t){const i=n.name,s=i.length;for(Xa.lastIndex=0;;){const r=Xa.exec(i),a=Xa.lastIndex;let o=r[1];const c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){Gc(t,l===void 0?new dx(o,n,e):new ux(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new fx(o),Gc(t,d)),t=d}}}class Gr{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),c=e.getUniformLocation(t,o.name);px(o,c,this)}const s=[],r=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?s.push(a):r.push(a);s.length>0&&(this.seq=s.concat(r))}setValue(e,t,i,s){const r=this.map[t];r!==void 0&&r.setValue(e,i,s)}setOptional(e,t,i){const s=t[i];s!==void 0&&this.setValue(e,i,s)}static upload(e,t,i,s){for(let r=0,a=t.length;r!==a;++r){const o=t[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,s)}}static seqWithValue(e,t){const i=[];for(let s=0,r=e.length;s!==r;++s){const a=e[s];a.id in t&&i.push(a)}return i}}function Vc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const mx=37297;let gx=0;function vx(n,e){const t=n.split(`
`),i=[],s=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let a=s;a<r;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Wc=new ot;function xx(n){mt._getMatrix(Wc,mt.workingColorSpace,n);const e=`mat3( ${Wc.elements.map(t=>t.toFixed(4))} )`;switch(mt.getTransfer(n)){case qr:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return rt("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Xc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const a=/ERROR: 0:(\d+)/.exec(r);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+r+`

`+vx(n.getShaderSource(e),o)}else return r}function yx(n,e){const t=xx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( ${t[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const Mx={[Ko]:"Linear",[Zo]:"Reinhard",[Jo]:"Cineon",[jr]:"ACESFilmic",[jo]:"AgX",[el]:"Neutral",[Qo]:"Custom"};function Sx(n,e){const t=Mx[e];return t===void 0?(rt("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Rr=new J;function _x(){mt.getLuminanceCoefficients(Rr);const n=Rr.x.toFixed(4),e=Rr.y.toFixed(4),t=Rr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function bx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ls).join(`
`)}function wx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Tx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){const r=n.getActiveAttrib(e,s),a=r.name;let o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),t[a]={type:r.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Ls(n){return n!==""}function $c(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,e.numLightProbeGrids)}function Yc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function Vo(n){return n.replace(Ex,Ax)}function Ax(n,e){const t=dt[e];if(t===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">");return Vo(t)}const Rx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qc(n){return n.replace(Rx,Cx)}function Cx(n,e,t,i){let s="";for(let r=parseInt(e);r<parseInt(t);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Kc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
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
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Px={[Ur]:"SHADOWMAP_TYPE_PCF",[Rs]:"SHADOWMAP_TYPE_VSM"};function Lx(n){return Px[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Dx={[Bs]:"ENVMAP_MODE_REFRACTION"};function Ix(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Dx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const kx={[Uh]:"ENVMAP_BLENDING_MULTIPLY",[Hf]:"ENVMAP_BLENDING_MIX",[zf]:"ENVMAP_BLENDING_ADD"};function Nx(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":kx[n.combine]||"ENVMAP_BLENDING_NONE"}function Ux(n,e,t,i){const s=n.getContext(),r=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Lx(t),l=t.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",h=Ix(t),d=Nx(t),u=bx(t),f=wx(r),p=s.createProgram();let v,m,g=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(v=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ls).join(`
`),v.length>0&&(v+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(Ls).join(`
`),m.length>0&&(m+=`
`)):(v=[Kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+t.diffuseRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ls).join(`
`),m=[Kc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+h:"",t.envMap?"#define "+d:"",t.envMapPMREM?"#define ENVMAP_MAX_LOD "+t.envMapMaxLod+".0":"",t.envMapPMREM?"#define ENVMAP_SIZE "+t.envMapSize+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",t.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ti?"#define TONE_MAPPING":"",t.toneMapping!==ti?dt.tonemapping_pars_fragment:"",t.toneMapping!==ti?Sx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",dt.colorspace_pars_fragment,yx("linearToOutputTexel",t.outputColorSpace),_x(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ls).join(`
`)),a=Vo(a),a=$c(a,t),a=Yc(a,t),o=Vo(o),o=$c(o,t),o=Yc(o,t),a=qc(a),o=qc(o),t.isRawShaderMaterial!==!0&&(g=`#version 300 es
`,v=[u,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+v,m=["#define varying in",t.glslVersion===Ql?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ql?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const M=g+v+a,b=g+m+o,x=Vc(s,s.VERTEX_SHADER,M),E=Vc(s,s.FRAGMENT_SHADER,b);s.attachShader(p,x),s.attachShader(p,E),t.index0AttributeName!==void 0?s.bindAttribLocation(p,0,t.index0AttributeName):t.hasPositionAttribute===!0&&s.bindAttribLocation(p,0,"position"),s.linkProgram(p);function T(R){if(n.debug.checkShaderErrors){const P=s.getProgramInfoLog(p)||"",k=s.getShaderInfoLog(x)||"",N=s.getShaderInfoLog(E)||"",L=P.trim(),V=k.trim(),Y=N.trim();let G=!0,ae=!0;if(s.getProgramParameter(p,s.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,p,x,E);else{const $=Xc(s,x,"vertex"),se=Xc(s,E,"fragment");xt("WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(p,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+$+`
`+se)}else L!==""?rt("WebGLProgram: Program Info Log:",L):(V===""||Y==="")&&(ae=!1);ae&&(R.diagnostics={runnable:G,programLog:L,vertexShader:{log:V,prefix:v},fragmentShader:{log:Y,prefix:m}})}s.deleteShader(x),s.deleteShader(E),y=new Gr(s,p),w=Tx(s,p)}let y;this.getUniforms=function(){return y===void 0&&T(this),y};let w;this.getAttributes=function(){return w===void 0&&T(this),w};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(p,mx)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(p),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gx++,this.cacheKey=e,this.usedTimes=1,this.program=p,this.vertexShader=x,this.fragmentShader=E,this}let Fx=0;class Bx{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const s=this._getShaderCacheForMaterial(e);return s.has(t)===!1&&(s.add(t),t.usedTimes++),s.has(i)===!1&&(s.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Ox(e),t.set(e,i)),i}}class Ox{constructor(e){this.id=Fx++,this.code=e,this.usedTimes=0}}function Hx(n){return n===Pi||n===Wr||n===Xr}function zx(n,e,t,i,s,r){const a=new Kh,o=new Bx,c=new Set,l=[],h=new Map,d=i.logarithmicDepthBuffer,u={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,w,D,R,P,k){const N=R.fog,L=P.geometry,V=y.isMeshStandardMaterial||y.isMeshLambertMaterial||y.isMeshPhongMaterial?R.environment:null,Y=y.isMeshStandardMaterial||y.isMeshLambertMaterial&&!y.envMap||y.isMeshPhongMaterial&&!y.envMap,G=e.get(y.envMap||V,Y),ae=u[y.type];let $=i.precision;y.precision!==null&&($=i.getMaxPrecision(y.precision),$!==y.precision&&rt("WebGLProgram.getParameters:",y.precision,"not supported, using",$,"instead."));const se=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,q=se!==void 0?se.length:0;let ue=0;L.morphAttributes.position!==void 0&&(ue=1),L.morphAttributes.normal!==void 0&&(ue=2),L.morphAttributes.color!==void 0&&(ue=3);let Pe,O,K,de;if(ae){const Ne=Nn[ae];Pe=Ne.vertexShader,O=Ne.fragmentShader}else{Pe=y.vertexShader,O=y.fragmentShader;const Ne=o.getVertexShaderStage(y),at=o.getFragmentShaderStage(y);o.update(y,Ne,at),K=Ne.id,de=at.id}const be=n.getRenderTarget(),H=n.state.buffers.depth.getReversed(),F=P.isInstancedMesh===!0,j=P.isBatchedMesh===!0,re=!!y.map,Ie=!!y.matcap,ye=!!G,Q=ye&&G.isPMREMTexture===!0,X=!!y.aoMap,le=!!y.lightMap,ve=!!y.bumpMap&&y.wireframe===!1,xe=!!y.normalMap,Be=!!y.displacementMap,we=!!y.emissiveMap,Re=!!y.metalnessMap,De=!!y.roughnessMap,$e=y.anisotropy>0,z=y.clearcoat>0,tt=y.diffuseRoughness>0,Ge=y.dispersion>0,Ke=y.retroreflectivity>0,Te=y.iridescence>0,_e=y.sheen>0,oe=y.transmission>0,Se=$e&&!!y.anisotropyMap,A=z&&!!y.clearcoatMap,_=z&&!!y.clearcoatNormalMap,U=z&&!!y.clearcoatRoughnessMap,ie=tt&&!!y.diffuseRoughnessMap,W=Te&&!!y.iridescenceMap,te=Te&&!!y.iridescenceThicknessMap,ge=_e&&!!y.sheenColorMap,ee=_e&&!!y.sheenRoughnessMap,ne=!!y.specularMap,Ee=!!y.specularColorMap,B=!!y.specularIntensityMap,he=oe&&!!y.transmissionMap,ce=oe&&!!y.thicknessMap,Le=!!y.gradientMap,Ce=!!y.alphaMap,ke=y.alphaTest>0,je=!!y.alphaHash,ht=!!y.extensions;let Fe=ti;y.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(Fe=n.toneMapping);const nt=Q?G.isCompressedCubeTexture?G.image[0].mipmaps:G.mipmaps:null,ct={shaderID:ae,shaderType:y.type,shaderName:y.name,vertexShader:Pe,fragmentShader:O,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:de,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:$,batching:j,batchingColor:j&&P._colorsTexture!==null,instancing:F,instancingColor:F&&P.instanceColor!==null,instancingMorph:F&&P.morphTexture!==null,outputColorSpace:be===null?n.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:mt.workingColorSpace,alphaToCoverage:!!y.alphaToCoverage,map:re,matcap:Ie,envMap:ye,envMapMode:ye&&G.mapping,envMapPMREM:Q,envMapMaxLod:Q?nt.length-1:null,envMapSize:Q?nt[0].width:null,aoMap:X,lightMap:le,bumpMap:ve,normalMap:xe,displacementMap:Be,emissiveMap:we,normalMapObjectSpace:xe&&y.normalMapType===Wf,normalMapTangentSpace:xe&&y.normalMapType===$r,packedNormalMap:xe&&y.normalMapType===$r&&Hx(y.normalMap.format),metalnessMap:Re,roughnessMap:De,anisotropy:$e,anisotropyMap:Se,clearcoat:z,clearcoatMap:A,clearcoatNormalMap:_,clearcoatRoughnessMap:U,diffuseRoughness:tt,diffuseRoughnessMap:ie,dispersion:Ge,retroreflection:Ke,iridescence:Te,iridescenceMap:W,iridescenceThicknessMap:te,sheen:_e,sheenColorMap:ge,sheenRoughnessMap:ee,specularMap:ne,specularColorMap:Ee,specularIntensityMap:B,transmission:oe,transmissionMap:he,thicknessMap:ce,gradientMap:Le,opaque:y.transparent===!1&&y.blending===Ds&&y.alphaToCoverage===!1,alphaMap:Ce,alphaTest:ke,alphaHash:je,combine:y.combine,mapUv:re&&f(y.map.channel),aoMapUv:X&&f(y.aoMap.channel),lightMapUv:le&&f(y.lightMap.channel),bumpMapUv:ve&&f(y.bumpMap.channel),normalMapUv:xe&&f(y.normalMap.channel),displacementMapUv:Be&&f(y.displacementMap.channel),emissiveMapUv:we&&f(y.emissiveMap.channel),metalnessMapUv:Re&&f(y.metalnessMap.channel),roughnessMapUv:De&&f(y.roughnessMap.channel),anisotropyMapUv:Se&&f(y.anisotropyMap.channel),clearcoatMapUv:A&&f(y.clearcoatMap.channel),clearcoatNormalMapUv:_&&f(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:U&&f(y.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:ie&&f(y.diffuseRoughnessMap.channel),iridescenceMapUv:W&&f(y.iridescenceMap.channel),iridescenceThicknessMapUv:te&&f(y.iridescenceThicknessMap.channel),sheenColorMapUv:ge&&f(y.sheenColorMap.channel),sheenRoughnessMapUv:ee&&f(y.sheenRoughnessMap.channel),specularMapUv:ne&&f(y.specularMap.channel),specularColorMapUv:Ee&&f(y.specularColorMap.channel),specularIntensityMapUv:B&&f(y.specularIntensityMap.channel),transmissionMapUv:he&&f(y.transmissionMap.channel),thicknessMapUv:ce&&f(y.thicknessMap.channel),alphaMapUv:Ce&&f(y.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(xe||$e),vertexNormals:!!L.attributes.normal,vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(re||Ce),fog:!!N,useFog:y.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:y.wireframe===!1&&(y.flatShading===!0||L.attributes.normal===void 0&&xe===!1&&(y.isMeshLambertMaterial||y.isMeshPhongMaterial||y.isMeshStandardMaterial||y.isMeshPhysicalMaterial)),sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:H,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:q,morphTextureStride:ue,numSunLights:w.sun.length,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numSunLightShadows:w.sunShadowMap.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numLightProbeGrids:k.filter(Ne=>Ne.texture!==null).length,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:Fe,decodeVideoTexture:re&&y.map.isVideoTexture===!0&&mt.getTransfer(y.map.colorSpace)===_t,decodeVideoTextureEmissive:we&&y.emissiveMap.isVideoTexture===!0&&mt.getTransfer(y.emissiveMap.colorSpace)===_t,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Tn,flipSided:y.side===ln,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:ht&&y.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ht&&y.extensions.multiDraw===!0||j)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ct.vertexUv1s=c.has(1),ct.vertexUv2s=c.has(2),ct.vertexUv3s=c.has(3),c.clear(),ct}function v(y){const w=[];if(y.shaderID?w.push(y.shaderID):(w.push(y.customVertexShaderID),w.push(y.customFragmentShaderID)),y.defines!==void 0)for(const D in y.defines)w.push(D),w.push(y.defines[D]);return y.isRawShaderMaterial===!1&&(m(w,y),g(w,y),w.push(n.outputColorSpace)),w.push(y.customProgramCacheKey),w.join()}function m(y,w){y.push(w.precision),y.push(w.outputColorSpace),y.push(w.envMapMode),y.push(w.envMapPMREM),y.push(w.envMapMaxLod),y.push(w.envMapSize),y.push(w.mapUv),y.push(w.alphaMapUv),y.push(w.lightMapUv),y.push(w.aoMapUv),y.push(w.bumpMapUv),y.push(w.normalMapUv),y.push(w.displacementMapUv),y.push(w.emissiveMapUv),y.push(w.metalnessMapUv),y.push(w.roughnessMapUv),y.push(w.anisotropyMapUv),y.push(w.clearcoatMapUv),y.push(w.clearcoatNormalMapUv),y.push(w.clearcoatRoughnessMapUv),y.push(w.diffuseRoughnessMapUv),y.push(w.iridescenceMapUv),y.push(w.iridescenceThicknessMapUv),y.push(w.sheenColorMapUv),y.push(w.sheenRoughnessMapUv),y.push(w.specularMapUv),y.push(w.specularColorMapUv),y.push(w.specularIntensityMapUv),y.push(w.transmissionMapUv),y.push(w.thicknessMapUv),y.push(w.combine),y.push(w.fogExp2),y.push(w.sizeAttenuation),y.push(w.morphTargetsCount),y.push(w.numSunLights),y.push(w.numDirLights),y.push(w.numPointLights),y.push(w.numSpotLights),y.push(w.numSpotLightMaps),y.push(w.numHemiLights),y.push(w.numRectAreaLights),y.push(w.numSunLightShadows),y.push(w.numDirLightShadows),y.push(w.numPointLightShadows),y.push(w.numSpotLightShadows),y.push(w.numSpotLightShadowsWithMaps),y.push(w.numLightProbes),y.push(w.numLightProbeGrids),y.push(w.shadowMapType),y.push(w.toneMapping),y.push(w.numClippingPlanes),y.push(w.numClipIntersection),y.push(w.depthPacking)}function g(y,w){a.disableAll(),w.instancing&&a.enable(0),w.instancingColor&&a.enable(1),w.instancingMorph&&a.enable(2),w.matcap&&a.enable(3),w.envMap&&a.enable(4),w.normalMapObjectSpace&&a.enable(5),w.normalMapTangentSpace&&a.enable(6),w.clearcoat&&a.enable(7),w.iridescence&&a.enable(8),w.alphaTest&&a.enable(9),w.vertexColors&&a.enable(10),w.vertexAlphas&&a.enable(11),w.vertexUv1s&&a.enable(12),w.vertexUv2s&&a.enable(13),w.vertexUv3s&&a.enable(14),w.vertexTangents&&a.enable(15),w.anisotropy&&a.enable(16),w.alphaHash&&a.enable(17),w.batching&&a.enable(18),w.dispersion&&a.enable(19),w.retroreflection&&a.enable(24),w.diffuseRoughness&&a.enable(25),w.batchingColor&&a.enable(20),w.gradientMap&&a.enable(21),w.packedNormalMap&&a.enable(22),w.vertexNormals&&a.enable(23),y.push(a.mask),a.disableAll(),w.fog&&a.enable(0),w.useFog&&a.enable(1),w.flatShading&&a.enable(2),w.logarithmicDepthBuffer&&a.enable(3),w.reversedDepthBuffer&&a.enable(4),w.skinning&&a.enable(5),w.morphTargets&&a.enable(6),w.morphNormals&&a.enable(7),w.morphColors&&a.enable(8),w.premultipliedAlpha&&a.enable(9),w.shadowMapEnabled&&a.enable(10),w.doubleSided&&a.enable(11),w.flipSided&&a.enable(12),w.useDepthPacking&&a.enable(13),w.dithering&&a.enable(14),w.transmission&&a.enable(15),w.sheen&&a.enable(16),w.opaque&&a.enable(17),w.pointsUvs&&a.enable(18),w.decodeVideoTexture&&a.enable(19),w.decodeVideoTextureEmissive&&a.enable(20),w.alphaToCoverage&&a.enable(21),w.numLightProbeGrids>0&&a.enable(22),w.hasPositionAttribute&&a.enable(23),y.push(a.mask)}function M(y){const w=u[y.type];let D;if(w){const R=Nn[w];D=Fn.clone(R.uniforms)}else D=y.uniforms;return D}function b(y,w){let D=h.get(w);return D!==void 0?++D.usedTimes:(D=new Ux(n,w,y,s),l.push(D),h.set(w,D)),D}function x(y){if(--y.usedTimes===0){const w=l.indexOf(y);l[w]=l[l.length-1],l.pop(),h.delete(y.cacheKey),y.destroy()}}function E(y){o.remove(y)}function T(){o.dispose()}return{getParameters:p,getProgramCacheKey:v,getUniforms:M,acquireProgram:b,releaseProgram:x,releaseShaderCache:E,programs:l,dispose:T}}function Gx(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:e,get:t,remove:i,update:s,dispose:r}}function Vx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function Zc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Jc(){const n=[];let e=0;const t=[],i=[],s=[];function r(){e=0,t.length=0,i.length=0,s.length=0}function a(u){let f=0;return u.isInstancedMesh&&(f+=2),u.isSkinnedMesh&&(f+=1),f}function o(u,f,p,v,m,g){let M=n[e];return M===void 0?(M={id:u.id,object:u,geometry:f,material:p,materialVariant:a(u),groupOrder:v,renderOrder:u.renderOrder,z:m,group:g},n[e]=M):(M.id=u.id,M.object=u,M.geometry=f,M.material=p,M.materialVariant=a(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=m,M.group=g),e++,M}function c(u,f,p,v,m,g,M){M.reversedDepth===!0&&(m=-m);const b=o(u,f,p,v,m,g);p.transmission>0?i.push(b):p.transparent===!0?s.push(b):t.push(b)}function l(u,f,p,v,m,g){const M=o(u,f,p,v,m,g);p.transmission>0?i.unshift(M):p.transparent===!0?s.unshift(M):t.unshift(M)}function h(u,f){t.length>1&&t.sort(u||Vx),i.length>1&&i.sort(f||Zc),s.length>1&&s.sort(f||Zc)}function d(){for(let u=e,f=n.length;u<f;u++){const p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:s,init:r,push:c,unshift:l,finish:d,sort:h}}function Wx(){let n=new WeakMap;function e(i,s){const r=n.get(i);let a;return r===void 0?(a=new Jc,n.set(i,[a])):s>=r.length?(a=new Jc,r.push(a)):a=r[s],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Xx(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new J,color:new it};break;case"SpotLight":t={position:new J,direction:new J,color:new it,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new J,color:new it,distance:0,decay:0};break;case"HemisphereLight":t={direction:new J,skyColor:new it,groundColor:new it};break;case"RectAreaLight":t={color:new it,position:new J,halfWidth:new J,halfHeight:new J};break}return n[e.id]=t,t}}}function $x(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ue,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let Yx=0;function qx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Kx(n){const e=new Xx,t=$x(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new J);const s=new J,r=new St,a=new St;function o(l){let h=0,d=0,u=0;for(let k=0;k<9;k++)i.probe[k].set(0,0,0);let f=0,p=0,v=0,m=0,g=0,M=0,b=0,x=0,E=0,T=0,y=0,w=0,D=0,R=0;l.sort(qx);for(let k=0,N=l.length;k<N;k++){const L=l[k],V=L.color,Y=L.intensity,G=L.distance;let ae=null;if(L.shadow&&L.shadow.map&&(L.shadow.map.texture.format===Pi?ae=L.shadow.map.texture:ae=L.shadow.map.depthTexture||L.shadow.map.texture),L.isAmbientLight)h+=V.r*Y,d+=V.g*Y,u+=V.b*Y;else if(L.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(L.sh.coefficients[$],Y);R++}else if(L.isSunLight){const $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const se=L.shadow,q=t.get(L);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize.copy(se.mapSize).multiply(se.getFrameExtents()),i.sunShadow[p]=q,i.sunShadowMap[p]=ae;const ue=se.getViewportCount();for(let Pe=0;Pe<ue;Pe++)i.sunShadowMatrix[v+Pe]=se.getMatrix(Pe),i.sunShadowCascade[v+Pe]=se._cascadeData[Pe];v+=ue,p++}i.sun[f]=$,f++}else if(L.isDirectionalLight){const $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),L.castShadow){const se=L.shadow,q=t.get(L);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,i.directionalShadow[m]=q,i.directionalShadowMap[m]=ae,i.directionalShadowMatrix[m]=L.shadow.matrix,E++}i.directional[m]=$,m++}else if(L.isSpotLight){const $=e.get(L);$.position.setFromMatrixPosition(L.matrixWorld),$.color.copy(V).multiplyScalar(Y),$.distance=G,$.coneCos=Math.cos(L.angle),$.penumbraCos=Math.cos(L.angle*(1-L.penumbra)),$.decay=L.decay,i.spot[M]=$;const se=L.shadow;if(L.map&&(i.spotLightMap[w]=L.map,w++,se.updateMatrices(L),L.castShadow&&D++),i.spotLightMatrix[M]=se.matrix,L.castShadow){const q=t.get(L);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,i.spotShadow[M]=q,i.spotShadowMap[M]=ae,y++}M++}else if(L.isRectAreaLight){const $=e.get(L);$.color.copy(V).multiplyScalar(Y),$.halfWidth.set(L.width*.5,0,0),$.halfHeight.set(0,L.height*.5,0),i.rectArea[b]=$,b++}else if(L.isPointLight){const $=e.get(L);if($.color.copy(L.color).multiplyScalar(L.intensity),$.distance=L.distance,$.decay=L.decay,L.castShadow){const se=L.shadow,q=t.get(L);q.shadowIntensity=se.intensity,q.shadowBias=se.bias,q.shadowNormalBias=se.normalBias,q.shadowRadius=se.radius,q.shadowMapSize=se.mapSize,q.shadowCameraNear=se.camera.near,q.shadowCameraFar=se.camera.far,i.pointShadow[g]=q,i.pointShadowMap[g]=ae,i.pointShadowMatrix[g]=L.shadow.matrix,T++}i.point[g]=$,g++}else if(L.isHemisphereLight){const $=e.get(L);$.skyColor.copy(L.color).multiplyScalar(Y),$.groundColor.copy(L.groundColor).multiplyScalar(Y),i.hemi[x]=$,x++}}b>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ve.LTC_FLOAT_1,i.rectAreaLTC2=Ve.LTC_FLOAT_2):(i.rectAreaLTC1=Ve.LTC_HALF_1,i.rectAreaLTC2=Ve.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=d,i.ambient[2]=u;const P=i.hash;(P.sunLength!==f||P.directionalLength!==m||P.pointLength!==g||P.spotLength!==M||P.rectAreaLength!==b||P.hemiLength!==x||P.numSunShadows!==p||P.numDirectionalShadows!==E||P.numPointShadows!==T||P.numSpotShadows!==y||P.numSpotMaps!==w||P.numLightProbes!==R)&&(i.sun.length=f,i.directional.length=m,i.spot.length=M,i.rectArea.length=b,i.point.length=g,i.hemi.length=x,i.sunShadow.length=p,i.sunShadowMap.length=p,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=E,i.directionalShadowMap.length=E,i.directionalShadowMatrix.length=E,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=y,i.spotShadowMap.length=y,i.spotLightMatrix.length=y+w-D,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=D,i.numLightProbes=R,P.sunLength=f,P.directionalLength=m,P.pointLength=g,P.spotLength=M,P.rectAreaLength=b,P.hemiLength=x,P.numSunShadows=p,P.numDirectionalShadows=E,P.numPointShadows=T,P.numSpotShadows=y,P.numSpotMaps=w,P.numLightProbes=R,i.version=Yx++)}function c(l,h){let d=0,u=0,f=0,p=0,v=0,m=0;const g=h.matrixWorldInverse;for(let M=0,b=l.length;M<b;M++){const x=l[M];if(x.isSunLight){const E=i.sun[d];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(g),d++}else if(x.isDirectionalLight){const E=i.directional[u];E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),u++}else if(x.isSpotLight){const E=i.spot[p];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),E.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),E.direction.sub(s),E.direction.transformDirection(g),p++}else if(x.isRectAreaLight){const E=i.rectArea[v];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),E.halfWidth.set(x.width*.5,0,0),E.halfHeight.set(0,x.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),v++}else if(x.isPointLight){const E=i.point[f];E.position.setFromMatrixPosition(x.matrixWorld),E.position.applyMatrix4(g),f++}else if(x.isHemisphereLight){const E=i.hemi[m];E.direction.setFromMatrixPosition(x.matrixWorld),E.direction.transformDirection(g),m++}}}return{setup:o,setupView:c,state:i}}function Qc(n){const e=new Kx(n),t=[],i=[],s=[];function r(d){h.camera=d,t.length=0,i.length=0,s.length=0}function a(d){d.isLightProbeGrid?s.push(d):t.push(d)}function o(d){i.push(d)}function c(){e.setup(t),s.sort((d,u)=>d.priority-u.priority||d.id-u.id)}function l(d){e.setupView(t,d)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:s,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:r,state:h,setupLights:c,setupLightsView:l,pushLight:a,pushShadow:o}}function Zx(n){let e=new WeakMap;function t(s,r=0){const a=e.get(s);let o;return a===void 0?(o=new Qc(n),e.set(s,[o])):r>=a.length?(o=new Qc(n),a.push(o)):o=a[r],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Jx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qx=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,jx=[new J(1,0,0),new J(-1,0,0),new J(0,1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1)],ey=[new J(0,-1,0),new J(0,-1,0),new J(0,0,1),new J(0,0,-1),new J(0,-1,0),new J(0,-1,0)],jc=new St,Ts=new J,$a=new J;function ty(n,e,t){let i=new zs;const s=new Ue,r=new Ue,a=new Rt,o=new um,c=new fm,l={},h=t.maxTextureSize,d={[Ri]:ln,[ln]:Ri,[Tn]:Tn},u=new zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ue},radius:{value:4}},vertexShader:Jx,fragmentShader:Qx}),f=u.clone();f.defines.HORIZONTAL_PASS=1;const p=new tn;p.setAttribute("position",new pi(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Ae(p,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ur;let g=this.type;this.render=function(T,y,w){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Dh&&(rt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ur);const D=n.getRenderTarget(),R=n.getActiveCubeFace(),P=n.getActiveMipmapLevel(),k=n.state;k.setBlending(an),k.buffers.depth.getReversed()===!0?k.buffers.color.setClear(0,0,0,0):k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);const N=g!==this.type;N&&y.traverse(function(L){L.material&&(Array.isArray(L.material)?L.material.forEach(V=>V.needsUpdate=!0):L.material.needsUpdate=!0)});for(let L=0,V=T.length;L<V;L++){const Y=T[L],G=Y.shadow;if(G===void 0){rt("WebGLShadowMap:",Y,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);const ae=G.getFrameExtents();s.multiply(ae),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ae.x),s.x=r.x*ae.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ae.y),s.y=r.y*ae.y,G.mapSize.y=r.y));const $=n.state.buffers.depth.getReversed();if(G.camera._reversedDepth=$,G.map===null||N===!0){if(G.map!==null&&(G.map.depthTexture!==null&&(G.map.depthTexture.dispose(),G.map.depthTexture=null),G.map.dispose()),this.type===Rs){if(Y.isPointLight){rt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}G.map=new Yt(s.x,s.y,{format:Pi,type:Gt,minFilter:$t,magFilter:$t,generateMipmaps:!1}),G.map.texture.name=Y.name+".shadowMap",G.map.depthTexture=new Li(s.x,s.y,An),G.map.depthTexture.name=Y.name+".shadowMapDepth",G.map.depthTexture.format=mi,G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Lt,G.map.depthTexture.magFilter=Lt}else Y.isPointLight?(G.map=new sa(s.x),G.map.depthTexture=new ed(s.x,On)):(G.map=new Yt(s.x,s.y),G.map.depthTexture=new Li(s.x,s.y,On)),G.map.depthTexture.name=Y.name+".shadowMap",G.map.depthTexture.format=mi,this.type===Ur?(G.map.depthTexture.compareFunction=$?Xh:Wh,G.map.depthTexture.minFilter=$t,G.map.depthTexture.magFilter=$t):(G.map.depthTexture.compareFunction=null,G.map.depthTexture.minFilter=Lt,G.map.depthTexture.magFilter=Lt);G.camera.updateProjectionMatrix()}G.map.isWebGLCubeRenderTarget!==!0&&(G.map.width!==s.x||G.map.height!==s.y)&&G.map.setSize(s.x,s.y);const se=G.map.isWebGLCubeRenderTarget?6:G.getViewportCount();Y.isPointLight!==!0&&G.updateMatrices(Y,w);const q=(G.camera.layers.mask&4294967294)!==0?G.camera.layers:w.layers;for(let ue=0;ue<se;ue++){const Pe=G.getCamera(ue);if(Y.isPointLight){const O=G.camera,K=G.matrix,de=Y.distance||O.far;de!==O.far&&(O.far=de,O.updateProjectionMatrix()),Ts.setFromMatrixPosition(Y.matrixWorld),O.position.copy(Ts),$a.copy(O.position),$a.add(jx[ue]),O.up.copy(ey[ue]),O.lookAt($a),O.updateMatrixWorld(),K.makeTranslation(-Ts.x,-Ts.y,-Ts.z),jc.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),G._frustum.setFromProjectionMatrix(jc,O.coordinateSystem,O.reversedDepth)}if(G.map.isWebGLCubeRenderTarget)n.setRenderTarget(G.map,ue),n.clear();else{ue===0&&(n.setRenderTarget(G.map),n.clear());const O=G.getViewport(ue);a.set(r.x*O.x,r.y*O.y,r.x*O.z,r.y*O.w),k.viewport(a)}i=G.getFrustum(ue),x(y,w,Pe,Y,q,this.type)}G.isPointLightShadow!==!0&&this.type===Rs&&M(G,w),G.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(D,R,P)};function M(T,y){const w=e.update(v);u.defines.VSM_SAMPLES!==T.blurSamples&&(u.defines.VSM_SAMPLES=T.blurSamples,f.defines.VSM_SAMPLES=T.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),T.mapPass===null?T.mapPass=new Yt(s.x,s.y,{format:Pi,type:Gt}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),u.uniforms.shadow_pass.value=T.map.depthTexture,u.uniforms.resolution.value.set(T.map.width,T.map.height),u.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(y,null,w,u,v,null),f.uniforms.shadow_pass.value=T.mapPass.texture,f.uniforms.resolution.value.set(T.map.width,T.map.height),f.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(y,null,w,f,v,null)}function b(T,y,w,D){let R=null;const P=w.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(P!==void 0)R=P;else if(R=w.isPointLight===!0?c:o,n.localClippingEnabled&&y.clipShadows===!0&&Array.isArray(y.clippingPlanes)&&y.clippingPlanes.length!==0||y.displacementMap&&y.displacementScale!==0||y.alphaMap&&y.alphaTest>0||y.map&&y.alphaTest>0||y.alphaToCoverage===!0){const k=R.uuid,N=y.uuid;let L=l[k];L===void 0&&(L={},l[k]=L);let V=L[N];V===void 0&&(V=R.clone(),L[N]=V,y.addEventListener("dispose",E)),R=V}if(R.visible=y.visible,R.wireframe=y.wireframe,D===Rs?R.side=y.shadowSide!==null?y.shadowSide:y.side:R.side=y.shadowSide!==null?y.shadowSide:d[y.side],R.alphaMap=y.alphaMap,R.alphaTest=y.alphaToCoverage===!0?.5:y.alphaTest,R.map=y.map,R.clipShadows=y.clipShadows,R.clippingPlanes=y.clippingPlanes,R.clipIntersection=y.clipIntersection,R.displacementMap=y.displacementMap,R.displacementScale=y.displacementScale,R.displacementBias=y.displacementBias,R.wireframeLinewidth=y.wireframeLinewidth,R.linewidth=y.linewidth,w.isPointLight===!0&&R.isMeshDistanceMaterial===!0){const k=n.properties.get(R);k.light=w}return R}function x(T,y,w,D,R,P){if(T.visible===!1)return;if(T.layers.test(R)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===Rs)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(w.matrixWorldInverse,T.matrixWorld);const L=e.update(T),V=T.material;if(Array.isArray(V)){const Y=L.groups;for(let G=0,ae=Y.length;G<ae;G++){const $=Y[G],se=V[$.materialIndex];if(se&&se.visible){const q=b(T,se,D,P);T.onBeforeShadow(n,T,y,w,L,q,$),n.renderBufferDirect(w,null,L,q,T,$),T.onAfterShadow(n,T,y,w,L,q,$)}}}else if(V.visible){const Y=b(T,V,D,P);T.onBeforeShadow(n,T,y,w,L,Y,null),n.renderBufferDirect(w,null,L,Y,T,null),T.onAfterShadow(n,T,y,w,L,Y,null)}}const N=T.children;for(let L=0,V=N.length;L<V;L++)x(N[L],y,w,D,R,P)}function E(T){T.target.removeEventListener("dispose",E);for(const w in l){const D=l[w],R=T.target.uuid;R in D&&(D[R].dispose(),delete D[R])}}}function ny(n,e){function t(){let B=!1;const he=new Rt;let ce=null;const Le=new Rt(0,0,0,0);return{setMask:function(Ce){ce!==Ce&&!B&&(n.colorMask(Ce,Ce,Ce,Ce),ce=Ce)},setLocked:function(Ce){B=Ce},setClear:function(Ce,ke,je,ht,Fe){Fe===!0&&(Ce*=ht,ke*=ht,je*=ht),he.set(Ce,ke,je,ht),Le.equals(he)===!1&&(n.clearColor(Ce,ke,je,ht),Le.copy(he))},reset:function(){B=!1,ce=null,Le.set(-1,0,0,0)}}}function i(){let B=!1,he=!1,ce=null,Le=null,Ce=null;return{setReversed:function(ke){if(he!==ke){const je=e.get("EXT_clip_control");ke?je.clipControlEXT(je.LOWER_LEFT_EXT,je.ZERO_TO_ONE_EXT):je.clipControlEXT(je.LOWER_LEFT_EXT,je.NEGATIVE_ONE_TO_ONE_EXT),he=ke;const ht=Ce;Ce=null,this.setClear(ht)}},getReversed:function(){return he},setTest:function(ke){ke?H(n.DEPTH_TEST):F(n.DEPTH_TEST)},setMask:function(ke){ce!==ke&&!B&&(n.depthMask(ke),ce=ke)},setFunc:function(ke){if(he&&(ke=tp[ke]),Le!==ke){switch(ke){case eo:n.depthFunc(n.NEVER);break;case to:n.depthFunc(n.ALWAYS);break;case no:n.depthFunc(n.LESS);break;case Fs:n.depthFunc(n.LEQUAL);break;case io:n.depthFunc(n.EQUAL);break;case so:n.depthFunc(n.GEQUAL);break;case ro:n.depthFunc(n.GREATER);break;case ao:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Le=ke}},setLocked:function(ke){B=ke},setClear:function(ke){Ce!==ke&&(Ce=ke,he&&(ke=1-ke),n.clearDepth(ke))},reset:function(){B=!1,ce=null,Le=null,Ce=null,he=!1}}}function s(){let B=!1,he=null,ce=null,Le=null,Ce=null,ke=null,je=null,ht=null,Fe=null;return{setTest:function(nt){B||(nt?H(n.STENCIL_TEST):F(n.STENCIL_TEST))},setMask:function(nt){he!==nt&&!B&&(n.stencilMask(nt),he=nt)},setFunc:function(nt,ct,Ne){(ce!==nt||Le!==ct||Ce!==Ne)&&(n.stencilFunc(nt,ct,Ne),ce=nt,Le=ct,Ce=Ne)},setOp:function(nt,ct,Ne){(ke!==nt||je!==ct||ht!==Ne)&&(n.stencilOp(nt,ct,Ne),ke=nt,je=ct,ht=Ne)},setLocked:function(nt){B=nt},setClear:function(nt){Fe!==nt&&(n.clearStencil(nt),Fe=nt)},reset:function(){B=!1,he=null,ce=null,Le=null,Ce=null,ke=null,je=null,ht=null,Fe=null}}}const r=new t,a=new i,o=new s;let c={};const l=new WeakMap;let h={},d={},u={},f=new WeakMap,p=[],v=null,m=!1,g=null,M=null,b=null,x=null,E=null,T=null,y=null,w=new it(0,0,0),D=0,R=!1,P=null,k=null,N=null,L=null,V=null;const Y=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let G=!1,ae=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(ae=parseFloat(/^WebGL (\d)/.exec($)[1]),G=ae>=1):$.indexOf("OpenGL ES")!==-1&&(ae=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),G=ae>=2);let se=null,q={};const ue=n.getParameter(n.SCISSOR_BOX),Pe=n.getParameter(n.VIEWPORT),O=new Rt().fromArray(ue),K=new Rt().fromArray(Pe);function de(B,he,ce,Le){const Ce=new Uint8Array(4),ke=n.createTexture();n.bindTexture(B,ke),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let je=0;je<ce;je++)B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY?n.texImage3D(he,0,n.RGBA,1,1,Le,0,n.RGBA,n.UNSIGNED_BYTE,Ce):n.texImage2D(he+je,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,Ce);return ke}const be={};be[n.TEXTURE_2D]=de(n.TEXTURE_2D,n.TEXTURE_2D,1),be[n.TEXTURE_CUBE_MAP]=de(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),be[n.TEXTURE_2D_ARRAY]=de(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),be[n.TEXTURE_3D]=de(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),H(n.DEPTH_TEST),a.setFunc(Fs),ve(!1),xe(Kl),H(n.CULL_FACE),X(an);function H(B){h[B]!==!0&&(n.enable(B),h[B]=!0)}function F(B){h[B]!==!1&&(n.disable(B),h[B]=!1)}function j(B,he){return u[B]!==he?(n.bindFramebuffer(B,he),u[B]=he,B===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=he),B===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=he),!0):!1}function re(B,he){let ce=p,Le=!1;if(B){ce=f.get(he),ce===void 0&&(ce=[],f.set(he,ce));const Ce=B.textures;if(ce.length!==Ce.length||ce[0]!==n.COLOR_ATTACHMENT0){for(let ke=0,je=Ce.length;ke<je;ke++)ce[ke]=n.COLOR_ATTACHMENT0+ke;ce.length=Ce.length,Le=!0}}else ce[0]!==n.BACK&&(ce[0]=n.BACK,Le=!0);Le&&n.drawBuffers(ce)}function Ie(B){return v!==B?(n.useProgram(B),v=B,!0):!1}const ye={[Un]:n.FUNC_ADD,[Ef]:n.FUNC_SUBTRACT,[Af]:n.FUNC_REVERSE_SUBTRACT};ye[Rf]=n.MIN,ye[Cf]=n.MAX;const Q={[Cs]:n.ZERO,[Pf]:n.ONE,[Lf]:n.SRC_COLOR,[kh]:n.SRC_ALPHA,[Nf]:n.SRC_ALPHA_SATURATE,[ja]:n.DST_COLOR,[Qa]:n.DST_ALPHA,[Df]:n.ONE_MINUS_SRC_COLOR,[Nh]:n.ONE_MINUS_SRC_ALPHA,[kf]:n.ONE_MINUS_DST_COLOR,[If]:n.ONE_MINUS_DST_ALPHA,[Uf]:n.CONSTANT_COLOR,[Ff]:n.ONE_MINUS_CONSTANT_COLOR,[Bf]:n.CONSTANT_ALPHA,[Of]:n.ONE_MINUS_CONSTANT_ALPHA};function X(B,he,ce,Le,Ce,ke,je,ht,Fe,nt){if(B===an){m===!0&&(F(n.BLEND),m=!1);return}if(m===!1&&(H(n.BLEND),m=!0),B!==Ih){if(B!==g||nt!==R){if((M!==Un||E!==Un)&&(n.blendEquation(n.FUNC_ADD),M=Un,E=Un),nt)switch(B){case Ds:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vr:n.blendFunc(n.ONE,n.ONE);break;case Zl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Jl:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:xt("WebGLState: Invalid blending: ",B);break}else switch(B){case Ds:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Vr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Zl:xt("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Jl:xt("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:xt("WebGLState: Invalid blending: ",B);break}b=null,x=null,T=null,y=null,w.set(0,0,0),D=0,g=B,R=nt}return}Ce=Ce||he,ke=ke||ce,je=je||Le,(he!==M||Ce!==E)&&(n.blendEquationSeparate(ye[he],ye[Ce]),M=he,E=Ce),(ce!==b||Le!==x||ke!==T||je!==y)&&(n.blendFuncSeparate(Q[ce],Q[Le],Q[ke],Q[je]),b=ce,x=Le,T=ke,y=je),(ht.equals(w)===!1||Fe!==D)&&(n.blendColor(ht.r,ht.g,ht.b,Fe),w.copy(ht),D=Fe),g=B,R=!1}function le(B,he){B.side===Tn?F(n.CULL_FACE):H(n.CULL_FACE);let ce=B.side===ln;he&&(ce=!ce),ve(ce),B.blending===Ds&&B.transparent===!1?X(an):X(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),a.setFunc(B.depthFunc),a.setTest(B.depthTest),a.setMask(B.depthWrite),r.setMask(B.colorWrite);const Le=B.stencilWrite;o.setTest(Le),Le&&(o.setMask(B.stencilWriteMask),o.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),o.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),we(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):F(n.SAMPLE_ALPHA_TO_COVERAGE)}function ve(B){P!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),P=B)}function xe(B){B!==wf?(H(n.CULL_FACE),B!==k&&(B===Kl?n.cullFace(n.BACK):B===Tf?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):F(n.CULL_FACE),k=B}function Be(B){B!==N&&(G&&n.lineWidth(B),N=B)}function we(B,he,ce){B?(H(n.POLYGON_OFFSET_FILL),(L!==he||V!==ce)&&(L=he,V=ce,a.getReversed()&&(he=-he,ce=-ce),n.polygonOffset(he,ce))):F(n.POLYGON_OFFSET_FILL)}function Re(B){B?H(n.SCISSOR_TEST):F(n.SCISSOR_TEST)}function De(B){B===void 0&&(B=n.TEXTURE0+Y-1),se!==B&&(n.activeTexture(B),se=B)}function $e(B,he,ce){ce===void 0&&(se===null?ce=n.TEXTURE0+Y-1:ce=se);let Le=q[ce];Le===void 0&&(Le={type:void 0,texture:void 0},q[ce]=Le),(Le.type!==B||Le.texture!==he)&&(se!==ce&&(n.activeTexture(ce),se=ce),n.bindTexture(B,he||be[B]),Le.type=B,Le.texture=he)}function z(){const B=q[se];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function tt(){try{n.compressedTexImage2D(...arguments)}catch(B){xt("WebGLState:",B)}}function Ge(){try{n.compressedTexImage3D(...arguments)}catch(B){xt("WebGLState:",B)}}function Ke(){try{n.texSubImage2D(...arguments)}catch(B){xt("WebGLState:",B)}}function Te(){try{n.texSubImage3D(...arguments)}catch(B){xt("WebGLState:",B)}}function _e(){try{n.compressedTexSubImage2D(...arguments)}catch(B){xt("WebGLState:",B)}}function oe(){try{n.compressedTexSubImage3D(...arguments)}catch(B){xt("WebGLState:",B)}}function Se(){try{n.texStorage2D(...arguments)}catch(B){xt("WebGLState:",B)}}function A(){try{n.texStorage3D(...arguments)}catch(B){xt("WebGLState:",B)}}function _(){try{n.texImage2D(...arguments)}catch(B){xt("WebGLState:",B)}}function U(){try{n.texImage3D(...arguments)}catch(B){xt("WebGLState:",B)}}function ie(B){return d[B]!==void 0?d[B]:n.getParameter(B)}function W(B,he){d[B]!==he&&(n.pixelStorei(B,he),d[B]=he)}function te(B){O.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),O.copy(B))}function ge(B){K.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),K.copy(B))}function ee(B,he){let ce=l.get(he);ce===void 0&&(ce=new WeakMap,l.set(he,ce));let Le=ce.get(B);Le===void 0&&(Le=n.getUniformBlockIndex(he,B.name),n.uniformBlockBinding(he,Le,Le),ce.set(B,Le))}function ne(B,he,ce){const Ce=l.get(he).get(B);c[Ce]!==ce&&(n.bindBufferBase(n.UNIFORM_BUFFER,Ce,ce),c[Ce]=ce)}function Ee(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),h={},d={},se=null,q={},u={},c={},f=new WeakMap,p=[],v=null,m=!1,g=null,M=null,b=null,x=null,E=null,T=null,y=null,w=new it(0,0,0),D=0,R=!1,P=null,k=null,N=null,L=null,V=null,O.set(0,0,n.canvas.width,n.canvas.height),K.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:H,disable:F,bindFramebuffer:j,drawBuffers:re,useProgram:Ie,setBlending:X,setMaterial:le,setFlipSided:ve,setCullFace:xe,setLineWidth:Be,setPolygonOffset:we,setScissorTest:Re,activeTexture:De,bindTexture:$e,unbindTexture:z,compressedTexImage2D:tt,compressedTexImage3D:Ge,texImage2D:_,texImage3D:U,pixelStorei:W,getParameter:ie,updateUBOMapping:ee,uniformBlockBinding:ne,texStorage2D:Se,texStorage3D:A,texSubImage2D:Ke,texSubImage3D:Te,compressedTexSubImage2D:_e,compressedTexSubImage3D:oe,scissor:te,viewport:ge,reset:Ee}}function iy(n,e,t,i,s,r,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ue,h=new WeakMap,d=new Set;let u;const f=new WeakMap,p=new Set,v=new FinalizationRegistry(A=>p.delete(A));let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,_){return m?new OffscreenCanvas(A,_):Kr("canvas")}function M(A,_,U){let ie=1;const W=Se(A);if((W.width>U||W.height>U)&&(ie=U/Math.max(W.width,W.height)),ie<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const te=Math.floor(ie*W.width),ge=Math.floor(ie*W.height);u===void 0&&(u=g(te,ge));const ee=_?g(te,ge):u;return ee.width=te,ee.height=ge,ee.getContext("2d").drawImage(A,0,0,te,ge),rt("WebGLRenderer: Texture has been resized from ("+W.width+"x"+W.height+") to ("+te+"x"+ge+")."),ee}else return"data"in A&&rt("WebGLRenderer: Image in DataTexture is too big ("+W.width+"x"+W.height+")."),A;return A}function b(A){return A.generateMipmaps}function x(A){n.generateMipmap(A)}function E(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function T(A,_,U,ie,W,te=!1){if(A!==null){if(n[A]!==void 0)return n[A];rt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let ge;ie&&(ge=e.get("EXT_texture_norm16"),ge||rt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let ee=_;if(_===n.RED&&(U===n.FLOAT&&(ee=n.R32F),U===n.HALF_FLOAT&&(ee=n.R16F),U===n.UNSIGNED_BYTE&&(ee=n.R8),U===n.UNSIGNED_SHORT&&ge&&(ee=ge.R16_EXT),U===n.SHORT&&ge&&(ee=ge.R16_SNORM_EXT)),_===n.RED_INTEGER&&(U===n.UNSIGNED_BYTE&&(ee=n.R8UI),U===n.UNSIGNED_SHORT&&(ee=n.R16UI),U===n.UNSIGNED_INT&&(ee=n.R32UI),U===n.BYTE&&(ee=n.R8I),U===n.SHORT&&(ee=n.R16I),U===n.INT&&(ee=n.R32I)),_===n.RG&&(U===n.FLOAT&&(ee=n.RG32F),U===n.HALF_FLOAT&&(ee=n.RG16F),U===n.UNSIGNED_BYTE&&(ee=n.RG8),U===n.UNSIGNED_SHORT&&ge&&(ee=ge.RG16_EXT),U===n.SHORT&&ge&&(ee=ge.RG16_SNORM_EXT)),_===n.RG_INTEGER&&(U===n.UNSIGNED_BYTE&&(ee=n.RG8UI),U===n.UNSIGNED_SHORT&&(ee=n.RG16UI),U===n.UNSIGNED_INT&&(ee=n.RG32UI),U===n.BYTE&&(ee=n.RG8I),U===n.SHORT&&(ee=n.RG16I),U===n.INT&&(ee=n.RG32I)),_===n.RGB_INTEGER&&(U===n.UNSIGNED_BYTE&&(ee=n.RGB8UI),U===n.UNSIGNED_SHORT&&(ee=n.RGB16UI),U===n.UNSIGNED_INT&&(ee=n.RGB32UI),U===n.BYTE&&(ee=n.RGB8I),U===n.SHORT&&(ee=n.RGB16I),U===n.INT&&(ee=n.RGB32I)),_===n.RGBA_INTEGER&&(U===n.UNSIGNED_BYTE&&(ee=n.RGBA8UI),U===n.UNSIGNED_SHORT&&(ee=n.RGBA16UI),U===n.UNSIGNED_INT&&(ee=n.RGBA32UI),U===n.BYTE&&(ee=n.RGBA8I),U===n.SHORT&&(ee=n.RGBA16I),U===n.INT&&(ee=n.RGBA32I)),_===n.RGB&&(U===n.UNSIGNED_SHORT&&ge&&(ee=ge.RGB16_EXT),U===n.SHORT&&ge&&(ee=ge.RGB16_SNORM_EXT),U===n.UNSIGNED_INT_5_9_9_9_REV&&(ee=n.RGB9_E5),U===n.UNSIGNED_INT_10F_11F_11F_REV&&(ee=n.R11F_G11F_B10F)),_===n.RGBA){const ne=te?qr:mt.getTransfer(W);U===n.FLOAT&&(ee=n.RGBA32F),U===n.HALF_FLOAT&&(ee=n.RGBA16F),U===n.UNSIGNED_BYTE&&(ee=ne===_t?n.SRGB8_ALPHA8:n.RGBA8),U===n.UNSIGNED_SHORT&&ge&&(ee=ge.RGBA16_EXT),U===n.SHORT&&ge&&(ee=ge.RGBA16_SNORM_EXT),U===n.UNSIGNED_SHORT_4_4_4_4&&(ee=n.RGBA4),U===n.UNSIGNED_SHORT_5_5_5_1&&(ee=n.RGB5_A1)}return(ee===n.R16F||ee===n.R32F||ee===n.RG16F||ee===n.RG32F||ee===n.RGBA16F||ee===n.RGBA32F)&&e.get("EXT_color_buffer_float"),ee}function y(A,_){let U;return A?_===null||_===On||_===Ci?U=n.DEPTH24_STENCIL8:_===An?U=n.DEPTH32F_STENCIL8:_===Os&&(U=n.DEPTH24_STENCIL8,rt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):_===null||_===On||_===Ci?U=n.DEPTH_COMPONENT24:_===An?U=n.DEPTH_COMPONENT32F:_===Os&&(U=n.DEPTH_COMPONENT16),U}function w(A,_){return b(A)===!0||A.isFramebufferTexture&&A.minFilter!==Lt&&A.minFilter!==$t?Math.log2(Math.max(_.width,_.height))+1:A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?_.mipmaps.length:1}function D(A){const _=new WeakRef(A);i.get(A).__ref=_,p.add(_),v.register(A,_,_)}function R(A){const _=i.get(A).__ref;_!==void 0&&(p.delete(_),v.unregister(_))}function P(A){N(A.target)}function k(A){L(A.target)}function N(A){A.removeEventListener("dispose",P),R(A),Y(A),A.isVideoTexture&&h.delete(A),A.isHTMLTexture&&d.delete(A)}function L(A){A.removeEventListener("dispose",k),R(A),ae(A)}function V(){for(const A of p){const _=A.deref();_!==void 0&&(_.isRenderTarget===!0?L(_):N(_))}p.clear(),d.clear()}function Y(A){const _=i.get(A);if(_.__webglInit===void 0)return;const U=A.source,ie=f.get(U);if(ie){const W=ie[_.__cacheKey];W.usedTimes--,W.usedTimes===0&&G(A),Object.keys(ie).length===0&&f.delete(U)}i.remove(A)}function G(A){const _=i.get(A);n.deleteTexture(_.__webglTexture);const U=A.source,ie=f.get(U);delete ie[_.__cacheKey],a.memory.textures--}function ae(A){const _=i.get(A);_.__depthDisposeCallback&&_.__depthDisposeCallback();const U=A.depthTexture;if(U&&U.renderTarget===A&&N(U),A.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(_.__webglFramebuffer[W]))for(let te=0;te<_.__webglFramebuffer[W].length;te++)n.deleteFramebuffer(_.__webglFramebuffer[W][te]);else n.deleteFramebuffer(_.__webglFramebuffer[W]);_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer[W])}else{if(Array.isArray(_.__webglFramebuffer))for(let W=0;W<_.__webglFramebuffer.length;W++)n.deleteFramebuffer(_.__webglFramebuffer[W]);else n.deleteFramebuffer(_.__webglFramebuffer);if(_.__webglDepthbuffer&&n.deleteRenderbuffer(_.__webglDepthbuffer),_.__webglMultisampledFramebuffer&&n.deleteFramebuffer(_.__webglMultisampledFramebuffer),_.__webglColorRenderbuffer)for(let W=0;W<_.__webglColorRenderbuffer.length;W++)_.__webglColorRenderbuffer[W]&&n.deleteRenderbuffer(_.__webglColorRenderbuffer[W]);_.__webglDepthRenderbuffer&&n.deleteRenderbuffer(_.__webglDepthRenderbuffer)}const ie=A.textures;for(let W=0,te=ie.length;W<te;W++){const ge=i.get(ie[W]);ge.__webglTexture&&(n.deleteTexture(ge.__webglTexture),a.memory.textures--),i.remove(ie[W])}i.remove(A)}let $=0;function se(){$=0}function q(){return $}function ue(A){$=A}function Pe(){const A=$;return A>=s.maxTextures&&rt("WebGLTextures: Trying to use "+(A+1)+" texture units while this GPU supports only "+s.maxTextures),$+=1,A}function O(A){const _=[];return _.push(A.wrapS),_.push(A.wrapT),_.push(A.wrapR||0),_.push(A.magFilter),_.push(A.minFilter),_.push(A.anisotropy),_.push(A.internalFormat),_.push(A.format),_.push(A.type),_.push(A.generateMipmaps),_.push(A.mipmapsAutoUpdate),_.push(A.premultiplyAlpha),_.push(A.flipY),_.push(A.unpackAlignment),_.push(A.colorSpace),_.join()}function K(A,_){const U=i.get(A);if(A.isVideoTexture&&_e(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&U.__version!==A.version){const ie=A.image;if(ie===null)rt("WebGLRenderer: Texture marked for update but no image data found.");else if(ie.complete===!1)rt("WebGLRenderer: Texture marked for update but image is incomplete");else{le(U,A,_);return}}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,U.__webglTexture,n.TEXTURE0+_)}function de(A,_){const U=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){le(U,A,_);return}else A.isExternalTexture&&(U.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,U.__webglTexture,n.TEXTURE0+_)}function be(A,_){const U=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&U.__version!==A.version){le(U,A,_);return}t.bindTexture(n.TEXTURE_3D,U.__webglTexture,n.TEXTURE0+_)}function H(A,_){const U=i.get(A);if(A.version>0&&U.__version!==A.version){ve(U,A,_);return}t.bindTexture(n.TEXTURE_CUBE_MAP,U.__webglTexture,n.TEXTURE0+_)}const F={[si]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[oo]:n.MIRRORED_REPEAT},j={[Lt]:n.NEAREST,[Gf]:n.NEAREST_MIPMAP_NEAREST,[sr]:n.NEAREST_MIPMAP_LINEAR,[$t]:n.LINEAR,[ma]:n.LINEAR_MIPMAP_NEAREST,[jn]:n.LINEAR_MIPMAP_LINEAR},re={[$f]:n.NEVER,[$h]:n.ALWAYS,[Yf]:n.LESS,[Wh]:n.LEQUAL,[qf]:n.EQUAL,[Xh]:n.GEQUAL,[Kf]:n.GREATER,[Zf]:n.NOTEQUAL};function Ie(A,_){if(_.type===An&&e.has("OES_texture_float_linear")===!1&&(_.magFilter===$t||_.magFilter===ma||_.magFilter===sr||_.magFilter===jn||_.minFilter===$t||_.minFilter===ma||_.minFilter===sr||_.minFilter===jn)&&rt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,F[_.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,F[_.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,F[_.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,j[_.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,j[_.minFilter]),_.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,re[_.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(_.magFilter===Lt||_.minFilter!==sr&&_.minFilter!==jn||_.type===An&&e.has("OES_texture_float_linear")===!1)return;if(_.anisotropy>1||i.get(_).__currentAnisotropy){const U=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,U.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(_.anisotropy,s.getMaxAnisotropy())),i.get(_).__currentAnisotropy=_.anisotropy}}}function ye(A,_){let U=!1;A.__webglInit===void 0&&(A.__webglInit=!0,_.addEventListener("dispose",P),D(_));const ie=_.source;let W=f.get(ie);W===void 0&&(W={},f.set(ie,W));const te=O(_);if(te!==A.__cacheKey){W[te]===void 0&&(W[te]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,U=!0),W[te].usedTimes++;const ge=W[A.__cacheKey];ge!==void 0&&(W[A.__cacheKey].usedTimes--,ge.usedTimes===0&&G(_)),A.__cacheKey=te,A.__webglTexture=W[te].texture}return U}function Q(A,_,U){return Math.floor(Math.floor(A/U)/_)}function X(A,_,U,ie){const te=A.updateRanges;if(te.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,_.width,_.height,U,ie,_.data);else{te.sort((B,he)=>B.start-he.start);let ge=0;for(let B=1;B<te.length;B++){const he=te[ge],ce=te[B],Le=he.start+he.count,Ce=Q(ce.start,_.width,4),ke=Q(he.start,_.width,4);ce.start<=Le+1&&Ce===ke&&Q(ce.start+ce.count-1,_.width,4)===Ce?he.count=Math.max(he.count,ce.start+ce.count-he.start):(++ge,te[ge]=ce)}te.length=ge+1;const ee=t.getParameter(n.UNPACK_ROW_LENGTH),ne=t.getParameter(n.UNPACK_SKIP_PIXELS),Ee=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,_.width);for(let B=0,he=te.length;B<he;B++){const ce=te[B],Le=Math.floor(ce.start/4),Ce=Math.ceil(ce.count/4),ke=Le%_.width,je=Math.floor(Le/_.width),ht=Ce,Fe=1;t.pixelStorei(n.UNPACK_SKIP_PIXELS,ke),t.pixelStorei(n.UNPACK_SKIP_ROWS,je),t.texSubImage2D(n.TEXTURE_2D,0,ke,je,ht,Fe,U,ie,_.data)}A.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,ee),t.pixelStorei(n.UNPACK_SKIP_PIXELS,ne),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function le(A,_,U){let ie=n.TEXTURE_2D;(_.isDataArrayTexture||_.isCompressedArrayTexture)&&(ie=n.TEXTURE_2D_ARRAY),_.isData3DTexture&&(ie=n.TEXTURE_3D);const W=ye(A,_),te=_.source;t.bindTexture(ie,A.__webglTexture,n.TEXTURE0+U);const ge=i.get(te);if(te.version!==ge.__version||W===!0){if(t.activeTexture(n.TEXTURE0+U),(typeof ImageBitmap<"u"&&_.image instanceof ImageBitmap)===!1){const Fe=mt.getPrimaries(mt.workingColorSpace),nt=_.colorSpace===ui?null:mt.getPrimaries(_.colorSpace),ct=_.colorSpace===ui||Fe===nt?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ct)}t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment);let ne=M(_.image,!1,s.maxTextureSize);ne=oe(_,ne);const Ee=r.convert(_.format,_.colorSpace),B=r.convert(_.type);let he=T(_.internalFormat,Ee,B,_.normalized,_.colorSpace,_.isVideoTexture);Ie(ie,_);let ce;const Le=_.mipmaps,Ce=_.isVideoTexture!==!0,ke=ge.__version===void 0||W===!0,je=te.dataReady,ht=w(_,ne);if(_.isDepthTexture)he=y(_.format===ei,_.type),ke&&(Ce?t.texStorage2D(n.TEXTURE_2D,1,he,ne.width,ne.height):t.texImage2D(n.TEXTURE_2D,0,he,ne.width,ne.height,0,Ee,B,null));else if(_.isDataTexture)if(Le.length>0){Ce&&ke&&t.texStorage2D(n.TEXTURE_2D,ht,he,Le[0].width,Le[0].height);for(let Fe=0,nt=Le.length;Fe<nt;Fe++)ce=Le[Fe],Ce?je&&t.texSubImage2D(n.TEXTURE_2D,Fe,0,0,ce.width,ce.height,Ee,B,ce.data):t.texImage2D(n.TEXTURE_2D,Fe,he,ce.width,ce.height,0,Ee,B,ce.data);_.generateMipmaps=!1}else Ce?(ke&&t.texStorage2D(n.TEXTURE_2D,ht,he,ne.width,ne.height),je&&X(_,ne,Ee,B)):t.texImage2D(n.TEXTURE_2D,0,he,ne.width,ne.height,0,Ee,B,ne.data);else if(_.isCompressedTexture)if(_.isCompressedArrayTexture){Ce&&ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ht,he,Le[0].width,Le[0].height,ne.depth);for(let Fe=0,nt=Le.length;Fe<nt;Fe++)if(ce=Le[Fe],_.format!==Rn)if(Ee!==null)if(Ce){if(je)if(_.layerUpdates.size>0){const ct=Dc(ce.width,ce.height,_.format,_.type);for(const Ne of _.layerUpdates){const at=ce.data.subarray(Ne*ct/ce.data.BYTES_PER_ELEMENT,(Ne+1)*ct/ce.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Fe,0,0,Ne,ce.width,ce.height,1,Ee,at)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Fe,0,0,0,ce.width,ce.height,ne.depth,Ee,ce.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Fe,he,ce.width,ce.height,ne.depth,0,ce.data,0,0);else rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ce?je&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,Fe,0,0,0,ce.width,ce.height,ne.depth,Ee,B,ce.data):t.texImage3D(n.TEXTURE_2D_ARRAY,Fe,he,ce.width,ce.height,ne.depth,0,Ee,B,ce.data);_.layerUpdates.size>0&&_.clearLayerUpdates()}else{Ce&&ke&&t.texStorage2D(n.TEXTURE_2D,ht,he,Le[0].width,Le[0].height);for(let Fe=0,nt=Le.length;Fe<nt;Fe++)ce=Le[Fe],_.format!==Rn?Ee!==null?Ce?je&&t.compressedTexSubImage2D(n.TEXTURE_2D,Fe,0,0,ce.width,ce.height,Ee,ce.data):t.compressedTexImage2D(n.TEXTURE_2D,Fe,he,ce.width,ce.height,0,ce.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ce?je&&t.texSubImage2D(n.TEXTURE_2D,Fe,0,0,ce.width,ce.height,Ee,B,ce.data):t.texImage2D(n.TEXTURE_2D,Fe,he,ce.width,ce.height,0,Ee,B,ce.data)}else if(_.isDataArrayTexture)if(Ce){if(ke&&t.texStorage3D(n.TEXTURE_2D_ARRAY,ht,he,ne.width,ne.height,ne.depth),je)if(_.layerUpdates.size>0){const Fe=Dc(ne.width,ne.height,_.format,_.type);for(const nt of _.layerUpdates){const ct=ne.data.subarray(nt*Fe/ne.data.BYTES_PER_ELEMENT,(nt+1)*Fe/ne.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,nt,ne.width,ne.height,1,Ee,B,ct)}_.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ne.width,ne.height,ne.depth,Ee,B,ne.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,he,ne.width,ne.height,ne.depth,0,Ee,B,ne.data);else if(_.isData3DTexture)Ce?(ke&&t.texStorage3D(n.TEXTURE_3D,ht,he,ne.width,ne.height,ne.depth),je&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ne.width,ne.height,ne.depth,Ee,B,ne.data)):t.texImage3D(n.TEXTURE_3D,0,he,ne.width,ne.height,ne.depth,0,Ee,B,ne.data);else if(_.isFramebufferTexture){if(ke)if(Ce)t.texStorage2D(n.TEXTURE_2D,ht,he,ne.width,ne.height);else{let Fe=ne.width,nt=ne.height;for(let ct=0;ct<ht;ct++)t.texImage2D(n.TEXTURE_2D,ct,he,Fe,nt,0,Ee,B,null),Fe>>=1,nt>>=1}}else if(_.isHTMLTexture){if("texElementImage2D"in n){const Fe=n.canvas;if(Fe.hasAttribute("layoutsubtree")||Fe.setAttribute("layoutsubtree","true"),ne.parentNode!==Fe){Fe.appendChild(ne),d.add(_),Fe.onpaint=nt=>{const ct=nt.changedElements;for(const Ne of d)ct.includes(Ne.image)&&(Ne.needsUpdate=!0)},Fe.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,ne);else{const ct=n.RGBA,Ne=n.RGBA,at=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ct,Ne,at,ne)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(Le.length>0){if(Ce&&ke){const Fe=Se(Le[0]);t.texStorage2D(n.TEXTURE_2D,ht,he,Fe.width,Fe.height)}for(let Fe=0,nt=Le.length;Fe<nt;Fe++)ce=Le[Fe],Ce?je&&t.texSubImage2D(n.TEXTURE_2D,Fe,0,0,Ee,B,ce):t.texImage2D(n.TEXTURE_2D,Fe,he,Ee,B,ce);_.generateMipmaps=!1}else if(Ce){if(ke){const Fe=Se(ne);t.texStorage2D(n.TEXTURE_2D,ht,he,Fe.width,Fe.height)}je&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,B,ne)}else t.texImage2D(n.TEXTURE_2D,0,he,Ee,B,ne);b(_)&&_.mipmapsAutoUpdate===!0&&x(ie),ge.__version=te.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function ve(A,_,U){if(_.image.length!==6)return;const ie=ye(A,_),W=_.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+U);const te=i.get(W);if(W.version!==te.__version||ie===!0){t.activeTexture(n.TEXTURE0+U);const ge=mt.getPrimaries(mt.workingColorSpace),ee=_.colorSpace===ui?null:mt.getPrimaries(_.colorSpace),ne=_.colorSpace===ui||ge===ee?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,_.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,_.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,_.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);const Ee=_.isCompressedTexture||_.image[0].isCompressedTexture,B=_.image[0]&&_.image[0].isDataTexture,he=[];for(let Ne=0;Ne<6;Ne++)!Ee&&!B?he[Ne]=M(_.image[Ne],!0,s.maxCubemapSize):he[Ne]=B?_.image[Ne].image:_.image[Ne],he[Ne]=oe(_,he[Ne]);const ce=he[0],Le=r.convert(_.format,_.colorSpace),Ce=r.convert(_.type);let ke=T(_.internalFormat,Le,Ce,_.normalized,_.colorSpace);const je=_.isVideoTexture!==!0,ht=te.__version===void 0||ie===!0,Fe=W.dataReady;let nt=w(_,ce);Ie(n.TEXTURE_CUBE_MAP,_);let ct;if(_.isDepthTexture){if(ke=y(_.format===ei,_.type),ht)if(je)t.texStorage2D(n.TEXTURE_CUBE_MAP,1,ke,ce.width,ce.height);else for(let Ne=0;Ne<6;Ne++)t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,ke,ce.width,ce.height,0,Le,Ce,null)}else if(Ee){je&&ht&&t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,ke,ce.width,ce.height);for(let Ne=0;Ne<6;Ne++){ct=he[Ne].mipmaps;for(let at=0;at<ct.length;at++){const Tt=ct[at];_.format!==Rn?Le!==null?je?Fe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at,0,0,Tt.width,Tt.height,Le,Tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at,ke,Tt.width,Tt.height,0,Tt.data):rt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):je?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at,0,0,Tt.width,Tt.height,Le,Ce,Tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at,ke,Tt.width,Tt.height,0,Le,Ce,Tt.data)}}}else{if(ct=_.mipmaps,je&&ht){ct.length>0&&nt++;const Ne=Se(he[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,nt,ke,Ne.width,Ne.height)}for(let Ne=0;Ne<6;Ne++)if(B){je?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,he[Ne].width,he[Ne].height,Le,Ce,he[Ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,ke,he[Ne].width,he[Ne].height,0,Le,Ce,he[Ne].data);for(let at=0;at<ct.length;at++){const xn=ct[at].image[Ne].image;je?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at+1,0,0,xn.width,xn.height,Le,Ce,xn.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at+1,ke,xn.width,xn.height,0,Le,Ce,xn.data)}}else{je?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,0,0,Le,Ce,he[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,0,ke,Le,Ce,he[Ne]);for(let at=0;at<ct.length;at++){const Tt=ct[at];je?Fe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at+1,0,0,Le,Ce,Tt.image[Ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Ne,at+1,ke,Le,Ce,Tt.image[Ne])}}}b(_)&&_.mipmapsAutoUpdate===!0&&x(n.TEXTURE_CUBE_MAP),te.__version=W.version,_.onUpdate&&_.onUpdate(_)}A.__version=_.version}function xe(A,_,U,ie,W,te){const ge=r.convert(U.format,U.colorSpace),ee=r.convert(U.type),ne=T(U.internalFormat,ge,ee,U.normalized,U.colorSpace),Ee=i.get(_),B=i.get(U);if(B.__renderTarget=_,!Ee.__hasExternalTextures){const he=Math.max(1,_.width>>te),ce=Math.max(1,_.height>>te);W===n.TEXTURE_3D||W===n.TEXTURE_2D_ARRAY?t.texImage3D(W,te,ne,he,ce,_.depth,0,ge,ee,null):t.texImage2D(W,te,ne,he,ce,0,ge,ee,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),Te(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,ie,W,B.__webglTexture,0,Ke(_)):(W===n.TEXTURE_2D||W>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&W<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,ie,W,B.__webglTexture,te),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Be(A,_,U){if(n.bindRenderbuffer(n.RENDERBUFFER,A),_.depthBuffer){const ie=_.depthTexture,W=ie&&ie.isDepthTexture?ie.type:null,te=y(_.stencilBuffer,W),ge=_.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Te(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke(_),te,_.width,_.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke(_),te,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,te,_.width,_.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ge,n.RENDERBUFFER,A)}else{const ie=_.textures;for(let W=0;W<ie.length;W++){const te=ie[W],ge=r.convert(te.format,te.colorSpace),ee=r.convert(te.type),ne=T(te.internalFormat,ge,ee,te.normalized,te.colorSpace);Te(_)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ke(_),ne,_.width,_.height):U?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ke(_),ne,_.width,_.height):n.renderbufferStorage(n.RENDERBUFFER,ne,_.width,_.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function we(A,_,U){const ie=_.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(_.depthTexture&&_.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const W=i.get(_.depthTexture);W.__renderTarget=_;const te=ie?_.depthTexture.image[0]:_.depthTexture.image;(!W.__webglTexture||te.width!==_.width||te.height!==_.height)&&(te.width=_.width,te.height=_.height,_.depthTexture.needsUpdate=!0),ie?H(_.depthTexture,0):K(_.depthTexture,0);const ge=W.__webglTexture,ee=Ke(_),ne=ie?n.TEXTURE_CUBE_MAP_POSITIVE_X+U:n.TEXTURE_2D,Ee=_.depthTexture.format===ei?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(_.depthTexture.format===mi)Te(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ne,ge,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ne,ge,0);else if(_.depthTexture.format===ei)Te(_)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Ee,ne,ge,0,ee):n.framebufferTexture2D(n.FRAMEBUFFER,Ee,ne,ge,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Re(A){const _=i.get(A),U=A.isWebGLCubeRenderTarget===!0;if(_.__boundDepthTexture!==A.depthTexture){const ie=A.depthTexture;if(_.__depthDisposeCallback&&_.__depthDisposeCallback(),ie){const W=()=>{delete _.__boundDepthTexture,delete _.__depthDisposeCallback,ie.removeEventListener("dispose",W)};ie.addEventListener("dispose",W),_.__depthDisposeCallback=W}_.__boundDepthTexture=ie}if(A.depthTexture&&!_.__autoAllocateDepthBuffer)if(U)for(let ie=0;ie<6;ie++)we(_.__webglFramebuffer[ie],A,ie);else A.texture.mipmaps.length>0?we(_.__webglFramebuffer[0],A,0):we(_.__webglFramebuffer,A,0);else if(U){_.__webglDepthbuffer=[];for(let ie=0;ie<6;ie++)if(t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[ie]),_.__webglDepthbuffer[ie]===void 0)_.__webglDepthbuffer[ie]=n.createRenderbuffer(),Be(_.__webglDepthbuffer[ie],A,!1);else{const W=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=_.__webglDepthbuffer[ie];n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,te)}}else if(A.texture.mipmaps.length>0?t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,_.__webglFramebuffer),_.__webglDepthbuffer===void 0)_.__webglDepthbuffer=n.createRenderbuffer(),Be(_.__webglDepthbuffer,A,!1);else{const W=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=_.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,W,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function De(A,_,U){const ie=i.get(A);_!==void 0&&xe(ie.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),U!==void 0&&Re(A)}function $e(A){const _=A.texture,U=i.get(A),ie=i.get(_);A.addEventListener("dispose",k),D(A);const W=A.textures,te=A.isWebGLCubeRenderTarget===!0,ge=W.length>1;if(ge||(ie.__webglTexture===void 0&&(ie.__webglTexture=n.createTexture()),ie.__version=_.version,a.memory.textures++),te){U.__webglFramebuffer=[];for(let ee=0;ee<6;ee++)if(_.mipmaps.length>0){U.__webglFramebuffer[ee]=[];for(let ne=0;ne<_.mipmaps.length;ne++)U.__webglFramebuffer[ee][ne]=n.createFramebuffer()}else U.__webglFramebuffer[ee]=n.createFramebuffer()}else{if(_.mipmaps.length>0){U.__webglFramebuffer=[];for(let ee=0;ee<_.mipmaps.length;ee++)U.__webglFramebuffer[ee]=n.createFramebuffer()}else U.__webglFramebuffer=n.createFramebuffer();if(ge)for(let ee=0,ne=W.length;ee<ne;ee++){const Ee=i.get(W[ee]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&Te(A)===!1){U.__webglMultisampledFramebuffer=n.createFramebuffer(),U.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,U.__webglMultisampledFramebuffer);for(let ee=0;ee<W.length;ee++){const ne=W[ee];U.__webglColorRenderbuffer[ee]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,U.__webglColorRenderbuffer[ee]);const Ee=r.convert(ne.format,ne.colorSpace),B=r.convert(ne.type),he=T(ne.internalFormat,Ee,B,ne.normalized,ne.colorSpace,A.isXRRenderTarget===!0),ce=Ke(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,he,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ee,n.RENDERBUFFER,U.__webglColorRenderbuffer[ee])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(U.__webglDepthRenderbuffer=n.createRenderbuffer(),Be(U.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(te){t.bindTexture(n.TEXTURE_CUBE_MAP,ie.__webglTexture),Ie(n.TEXTURE_CUBE_MAP,_);for(let ee=0;ee<6;ee++)if(_.mipmaps.length>0)for(let ne=0;ne<_.mipmaps.length;ne++)xe(U.__webglFramebuffer[ee][ne],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,ne);else xe(U.__webglFramebuffer[ee],A,_,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ee,0);b(_)?x(n.TEXTURE_CUBE_MAP):_.mipmaps.length>0&&n.texParameteri(n.TEXTURE_CUBE_MAP,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}else if(ge){for(let ee=0,ne=W.length;ee<ne;ee++){const Ee=W[ee],B=i.get(Ee);let he=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(he=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(he,B.__webglTexture),Ie(he,Ee),xe(U.__webglFramebuffer,A,Ee,n.COLOR_ATTACHMENT0+ee,he,0),b(Ee)&&x(he)}t.unbindTexture()}else{let ee=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ee=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ee,ie.__webglTexture),Ie(ee,_),_.mipmaps.length>0)for(let ne=0;ne<_.mipmaps.length;ne++)xe(U.__webglFramebuffer[ne],A,_,n.COLOR_ATTACHMENT0,ee,ne);else xe(U.__webglFramebuffer,A,_,n.COLOR_ATTACHMENT0,ee,0);b(_)?x(ee):_.mipmaps.length>0&&n.texParameteri(ee,n.TEXTURE_MAX_LEVEL,_.mipmaps.length-1),t.unbindTexture()}A.depthBuffer&&Re(A)}function z(A){const _=A.textures;for(let U=0,ie=_.length;U<ie;U++){const W=_[U];if(b(W)&&W.mipmapsAutoUpdate===!0){const te=E(A),ge=i.get(W).__webglTexture;t.bindTexture(te,ge),x(te),t.unbindTexture()}}}const tt=[];function Ge(A){if(A.samples>0){if(Te(A)===!1){const _=A.textures,U=A.width,ie=A.height;let W=n.COLOR_BUFFER_BIT;const te=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ge=i.get(A),ee=_.length>1;if(ee)for(let Ee=0;Ee<_.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer),A.texture.mipmaps.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let Ee=0;Ee<_.length;Ee++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(W|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(W|=n.STENCIL_BUFFER_BIT)),ee){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Ee]);const B=i.get(_[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,B,0)}n.blitFramebuffer(0,0,U,ie,0,0,U,ie,W,n.NEAREST),c===!0&&(tt.length=0,tt.push(n.COLOR_ATTACHMENT0+Ee),A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&tt.push(te),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,tt))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ee)for(let Ee=0;Ee<_.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,ge.__webglColorRenderbuffer[Ee]);const B=i.get(_[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,B,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.storeMultisampledDepthBuffer===!1&&c){const _=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[_])}}}function Ke(A){return Math.min(s.maxSamples,A.samples)}function Te(A){const _=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&_.__useRenderToTexture!==!1}function _e(A){const _=a.render.frame;h.get(A)!==_&&(h.set(A,_),A.update())}function oe(A,_){const U=A.colorSpace,ie=A.format,W=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||U!==Yr&&U!==ui&&(mt.getTransfer(U)===_t?(ie!==Rn||W!==hn)&&rt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):xt("WebGLTextures: Unsupported texture color space:",U)),_}function Se(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=Pe,this.resetTextureUnits=se,this.getTextureUnits=q,this.setTextureUnits=ue,this.setTexture2D=K,this.setTexture2DArray=de,this.setTexture3D=be,this.setTextureCube=H,this.rebindTextures=De,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=z,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=xe,this.useMultisampledRTT=Te,this.dispose=V}function sy(n,e){function t(i,s=ui){let r;const a=mt.getTransfer(s);if(i===hn)return n.UNSIGNED_BYTE;if(i===nl)return n.UNSIGNED_SHORT_4_4_4_4;if(i===il)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Hh)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===zh)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Bh)return n.BYTE;if(i===Oh)return n.SHORT;if(i===Os)return n.UNSIGNED_SHORT;if(i===tl)return n.INT;if(i===On)return n.UNSIGNED_INT;if(i===An)return n.FLOAT;if(i===Gt)return n.HALF_FLOAT;if(i===Gh)return n.ALPHA;if(i===Vh)return n.RGB;if(i===Rn)return n.RGBA;if(i===mi)return n.DEPTH_COMPONENT;if(i===ei)return n.DEPTH_STENCIL;if(i===sl)return n.RED;if(i===rl)return n.RED_INTEGER;if(i===Pi)return n.RG;if(i===al)return n.RG_INTEGER;if(i===ol)return n.RGBA_INTEGER;if(i===Fr||i===Br||i===Or||i===Hr)if(a===_t)if(r=e.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=e.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Or)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lo||i===co||i===ho||i===uo)if(r=e.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===lo)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===co)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ho)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===fo||i===po||i===mo||i===go||i===vo||i===Wr||i===xo)if(r=e.get("WEBGL_compressed_texture_etc"),r!==null){if(i===fo||i===po)return a===_t?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===mo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC;if(i===go)return r.COMPRESSED_R11_EAC;if(i===vo)return r.COMPRESSED_SIGNED_R11_EAC;if(i===Wr)return r.COMPRESSED_RG11_EAC;if(i===xo)return r.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yo||i===Mo||i===So||i===_o||i===bo||i===wo||i===To||i===Eo||i===Ao||i===Ro||i===Co||i===Po||i===Lo||i===Do)if(r=e.get("WEBGL_compressed_texture_astc"),r!==null){if(i===yo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Mo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===So)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_o)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===wo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===To)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Eo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ao)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ro)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Co)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Po)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Lo)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Do)return a===_t?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Io||i===ko||i===No)if(r=e.get("EXT_texture_compression_bptc"),r!==null){if(i===Io)return a===_t?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===ko)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===No)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Uo||i===Fo||i===Xr||i===Bo)if(r=e.get("EXT_texture_compression_rgtc"),r!==null){if(i===Uo)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xr)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Bo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ci?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const ry=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ay=`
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

}`;class oy{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new td(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new zt({vertexShader:ry,fragmentShader:ay,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Ae(new is(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class ly extends Ii{constructor(e,t){super();const i=this;let s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,d=null,u=null,f=null,p=null;const v=typeof XRWebGLBinding<"u",m=new oy,g={},M=t.getContextAttributes();let b=null,x=null;const E=[],T=[],y=new Ue;let w=null,D=null;const R=new pn;R.viewport=new Rt;const P=new pn;P.viewport=new Rt;const k=[R,P],N=new xm;let L=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(O){let K=E[O];return K===void 0&&(K=new Ta,E[O]=K),K.getTargetRaySpace()},this.getControllerGrip=function(O){let K=E[O];return K===void 0&&(K=new Ta,E[O]=K),K.getGripSpace()},this.getHand=function(O){let K=E[O];return K===void 0&&(K=new Ta,E[O]=K),K.getHandSpace()};function Y(O){const K=T.indexOf(O.inputSource);if(K===-1)return;const de=E[K];de!==void 0&&(de.update(O.inputSource,O.frame,l||a),de.dispatchEvent({type:O.type,data:O.inputSource}))}function G(){s.removeEventListener("select",Y),s.removeEventListener("selectstart",Y),s.removeEventListener("selectend",Y),s.removeEventListener("squeeze",Y),s.removeEventListener("squeezestart",Y),s.removeEventListener("squeezeend",Y),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",ae);for(let O=0;O<E.length;O++){const K=T[O];K!==null&&(T[O]=null,E[O].disconnect(K))}L=null,V=null,m.reset();for(const O in g)delete g[O];if(e.setRenderTarget(b),f=null,u=null,d=null,s=null,x=null,Pe.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(y.width,y.height,!1),D!==null){const O=D.camera;O.fov=D.fov,O.zoom=D.zoom,O.updateProjectionMatrix(),D=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(O){r=O,i.isPresenting===!0&&rt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(O){o=O,i.isPresenting===!0&&rt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(O){l=O},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d===null&&v&&(d=new XRWebGLBinding(s,t)),d},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(O){if(s=O,s!==null){if(b=e.getRenderTarget(),s.addEventListener("select",Y),s.addEventListener("selectstart",Y),s.addEventListener("selectend",Y),s.addEventListener("squeeze",Y),s.addEventListener("squeezestart",Y),s.addEventListener("squeezeend",Y),s.addEventListener("end",G),s.addEventListener("inputsourceschange",ae),M.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(y),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let de=null,be=null,H=null;M.depth&&(H=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,de=M.stencil?ei:mi,be=M.stencil?Ci:On);const F={colorFormat:t.RGBA8,depthFormat:H,scaleFactor:r};d=this.getBinding(),u=d.createProjectionLayer(F),s.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new Yt(u.textureWidth,u.textureHeight,{format:Rn,type:hn,depthTexture:new Li(u.textureWidth,u.textureHeight,be,void 0,void 0,void 0,void 0,void 0,void 0,de),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const de={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,t,de),s.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Yt(f.framebufferWidth,f.framebufferHeight,{format:Rn,type:hn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Pe.setContext(s),Pe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function ae(O){for(let K=0;K<O.removed.length;K++){const de=O.removed[K],be=T.indexOf(de);be>=0&&(T[be]=null,E[be].disconnect(de))}for(let K=0;K<O.added.length;K++){const de=O.added[K];let be=T.indexOf(de);if(be===-1){for(let F=0;F<E.length;F++)if(F>=T.length){T.push(de),be=F;break}else if(T[F]===null){T[F]=de,be=F;break}if(be===-1)break}const H=E[be];H&&H.connect(de)}}function $(O,K){K===null?O.matrixWorld.copy(O.matrix):O.matrixWorld.multiplyMatrices(K.matrixWorld,O.matrix),O.matrixWorldInverse.copy(O.matrixWorld).invert()}this.updateCamera=function(O){if(s===null)return;let K=O.near,de=O.far;m.texture!==null&&(m.depthNear>0&&(K=m.depthNear),m.depthFar>0&&(de=m.depthFar)),N.near=P.near=R.near=K,N.far=P.far=R.far=de,(L!==N.near||V!==N.far)&&(s.updateRenderState({depthNear:N.near,depthFar:N.far}),L=N.near,V=N.far),N.layers.mask=O.layers.mask|6,R.layers.mask=N.layers.mask&-5,P.layers.mask=N.layers.mask&-3;const be=O.parent,H=N.cameras;$(N,be);for(let F=0;F<H.length;F++)$(H[F],be);N.projectionMatrix.copy(R.projectionMatrix),N.projectionMatrixInverse.copy(R.projectionMatrixInverse),D===null&&O.isPerspectiveCamera&&(D={camera:O,fov:O.fov,zoom:O.zoom}),se(O,N,be)};function se(O,K,de){de===null?O.matrix.copy(K.matrixWorld):(O.matrix.copy(de.matrixWorld),O.matrix.invert(),O.matrix.multiply(K.matrixWorld)),O.matrix.decompose(O.position,O.quaternion,O.scale),O.updateMatrixWorld(!0),O.projectionMatrix.copy(K.projectionMatrix),O.projectionMatrixInverse.copy(K.projectionMatrixInverse),O.isPerspectiveCamera&&(O.fov=Oo*2*Math.atan(1/O.projectionMatrix.elements[5]),O.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&f===null))return c},this.setFoveation=function(O){c=O,u!==null&&(u.fixedFoveation=O),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=O)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(O){return g[O]};let q=null;function ue(O,K){if(h=K.getViewerPose(l||a),p=K,h!==null){const de=h.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let be=!1;de.length!==N.cameras.length&&(N.cameras.length=0,be=!0);for(let re=0;re<de.length;re++){const Ie=de[re];let ye=null;if(f!==null)ye=f.getViewport(Ie);else{const X=d.getViewSubImage(u,Ie);ye=X.viewport,re===0&&(e.setRenderTargetTextures(x,X.colorTexture,X.depthStencilTexture),e.setRenderTarget(x))}let Q=k[re];Q===void 0&&(Q=new pn,Q.layers.enable(re),Q.viewport=new Rt,k[re]=Q),Q.matrix.fromArray(Ie.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Ie.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(ye.x,ye.y,ye.width,ye.height),re===0&&(N.matrix.copy(Q.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),be===!0&&N.cameras.push(Q)}const H=s.enabledFeatures;if(H&&H.includes("depth-sensing")&&s.depthUsage=="gpu-optimized"&&v){d=i.getBinding();const re=d.getDepthInformation(de[0]);re&&re.isValid&&re.texture&&m.init(re,s.renderState)}if(H&&H.includes("camera-access")&&v){e.state.unbindTexture(),d=i.getBinding();for(let re=0;re<de.length;re++){const Ie=de[re].camera;if(Ie){let ye=g[Ie];ye||(ye=new td,g[Ie]=ye);const Q=d.getCameraImage(Ie);ye.sourceTexture=Q}}}}for(let de=0;de<E.length;de++){const be=T[de],H=E[de];be!==null&&H!==void 0&&H.update(be,K,l||a)}q&&q(O,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),p=null}const Pe=new md;Pe.setAnimationLoop(ue),this.setAnimationLoop=function(O){q=O},this.dispose=function(){}}}const cy=new St,Td=new ot;Td.set(-1,0,0,0,1,0,0,0,1);function hy(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,dd(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function s(m,g,M,b,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?r(m,g):g.isMeshLambertMaterial?(r(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(r(m,g),d(m,g)):g.isMeshPhongMaterial?(r(m,g),h(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(r(m,g),u(m,g),g.isMeshPhysicalMaterial&&f(m,g,x)):g.isMeshMatcapMaterial?(r(m,g),p(m,g)):g.isMeshDepthMaterial?r(m,g):g.isMeshDistanceMaterial?(r(m,g),v(m,g)):g.isMeshNormalMaterial?r(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?c(m,g,M,b):g.isSpriteMaterial?l(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function r(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===ln&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===ln&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const M=e.get(g),b=M.envMap,x=M.envMapRotation;b&&(m.envMap.value=b,m.envMapRotation.value.setFromMatrix4(cy.makeRotationFromEuler(x)).transpose(),b.isCubeTexture&&b.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Td),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function c(m,g,M,b){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*M,m.scale.value=b*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function l(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function d(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function u(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function f(m,g,M){m.ior.value=g.ior,g.diffuseRoughness>0&&(m.diffuseRoughness.value=g.diffuseRoughness,g.diffuseRoughnessMap&&(m.diffuseRoughnessMap.value=g.diffuseRoughnessMap,t(g.diffuseRoughnessMap,m.diffuseRoughnessMapTransform))),g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===ln&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessMinimum,m.iridescenceThicknessMaximum.value=g.iridescenceThicknessMaximum,g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=M.texture,m.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function p(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const M=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(M.matrixWorld),m.nearDistance.value=M.shadow.camera.near,m.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function dy(n,e,t,i){let s={},r={};function a(M,b){const x=b.program;i.uniformBlockBinding(M,x,s[M.id])}function o(M,b){let x=s[M.id];x===void 0&&(p(M),x=c(M),s[M.id]=x,M.addEventListener("dispose",m));const E=b.program;i.updateUBOMapping(M,E);const T=e.render.frame;r[M.id]!==T&&(l(M),r[M.id]=T)}function c(M){const b=n.createBuffer(),x=M.__size,E=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,x,E),n.bindBuffer(n.UNIFORM_BUFFER,null),b}function l(M){const b=s[M.id],x=M.uniforms,E=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let T=0,y=x.length;T<y;T++){const w=x[T];if(Array.isArray(w))for(let D=0,R=w.length;D<R;D++)h(w[D],T,D,E);else h(w,T,0,E)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function h(M,b,x,E){if(u(M,b,x,E)===!0){const T=M.__offset,y=M.value;if(Array.isArray(y)){let w=0;for(let D=0;D<y.length;D++){const R=y[D],P=v(R,!0);d(R,M.__data,w),w+=P.storage/Float32Array.BYTES_PER_ELEMENT}}else d(y,M.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,T,M.__data)}}function d(M,b,x){typeof M=="number"||typeof M=="boolean"?b[x]=M:M.isMatrix3?(b[x]=M.elements[0],b[x+1]=M.elements[1],b[x+2]=M.elements[2],b[x+3]=0,b[x+4]=M.elements[3],b[x+5]=M.elements[4],b[x+6]=M.elements[5],b[x+7]=0,b[x+8]=M.elements[6],b[x+9]=M.elements[7],b[x+10]=M.elements[8],b[x+11]=0):ArrayBuffer.isView(M)?b.set(M.subarray(0,b.length-x),x):M.toArray(b,x)}function u(M,b,x,E){const T=M.value,y=b+"_"+x;if(Array.isArray(T)){E[y]===void 0&&(E[y]=[]);const w=E[y];let D=!1;for(let R=0;R<T.length;R++)f(T[R],w,R)===!0&&(D=!0);return D}return f(T,E,y)}function f(M,b,x){if(b[x]===void 0)return typeof M=="number"||typeof M=="boolean"?b[x]=M:ArrayBuffer.isView(M)?b[x]=M.slice():b[x]=M.clone(),!0;{const E=b[x];if(typeof M=="number"||typeof M=="boolean"){if(E!==M)return b[x]=M,!0}else{if(ArrayBuffer.isView(M))return!0;if(E.equals(M)===!1)return E.copy(M),!0}}return!1}function p(M){const b=M.uniforms;let x=0;const E=16;for(let y=0,w=b.length;y<w;y++){const D=Array.isArray(b[y])?b[y]:[b[y]];for(let R=0,P=D.length;R<P;R++){const k=D[R],N=Array.isArray(k.value)?k.value:[k.value],L=Array.isArray(b[y])||Array.isArray(k.value);let V=x;for(let G=0,ae=N.length;G<ae;G++){const $=N[G],se=v($,L),q=x%E,ue=q%se.boundary,Pe=q+ue;x+=ue,Pe!==0&&E-Pe<se.storage&&(x+=E-Pe),G===0&&(V=x),x+=se.storage}const Y=k.type==="int"?Int32Array:k.type==="uint"?Uint32Array:Float32Array;k.__data=new Y((x-V)/Float32Array.BYTES_PER_ELEMENT),k.__offset=V}}const T=x%E;return T>0&&(x+=E-T),M.__size=x,M.__cache={},this}function v(M,b){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=16,x.storage=48):M.isMatrix4?(x.boundary=16,x.storage=64):M.isTexture?rt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(M)?(x.boundary=16,x.storage=M.byteLength):rt("WebGLRenderer: Unsupported uniform value type.",M),b===!0&&(x.boundary=16,x.storage=Math.ceil(x.storage/16)*16),x}function m(M){const b=M.target;b.removeEventListener("dispose",m),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function g(){for(const M in s)n.deleteBuffer(s[M]);s={},r={}}return{bind:a,update:o,dispose:g}}const uy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Dn=null;function fy(){return Dn===null&&(Dn=new ea(uy,16,16,Pi,Gt),Dn.name="DFG_LUT",Dn.minFilter=$t,Dn.magFilter=$t,Dn.wrapS=Qn,Dn.wrapT=Qn,Dn.generateMipmaps=!1,Dn.needsUpdate=!0),Dn}class py{constructor(e={}){const{canvas:t=jf(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1,reversedDepthBuffer:u=!1,outputBufferType:f=hn}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;const v=f,m=new Set([ol,al,rl]),g=new Set([hn,On,Os,Ci,nl,il]),M=new Uint32Array(4),b=new Int32Array(4),x={textures:[],min:[],max:[],resolution:[]};let E=null,T=null;const y=[],w=[];let D=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ti,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const R=this;let P=!1,k=null,N=null,L=null,V=null;this._outputColorSpace=jt;let Y=0,G=0,ae=null,$=-1,se=null;const q=new Rt,ue=new Rt;let Pe=null;const O=new it(0);let K=0,de=t.width,be=t.height,H=1,F=null,j=null;const re=new Rt(0,0,de,be),Ie=new Rt(0,0,de,be);let ye=!1;const Q=new zs,X=new dl;let le=!1,ve=!1;const xe=new St,Be=new J,we=new Rt,Re={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let De=!1;function $e(){return ae===null?H:1}let z=i;function tt(C,Z){return t.getContext(C,Z)}let Ge,Ke,Te,_e,oe,Se,A,_,U,ie,W,te,ge,ee,ne,Ee,B,he,ce,Le,Ce,ke,je;try{const C={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${qo}`),t.addEventListener("webglcontextlost",nt,!1),t.addEventListener("webglcontextrestored",ct,!1),t.addEventListener("webglcontextcreationerror",Ne,!1),z===null){const Z="webgl2";if(z=tt(Z,C),z===null)throw tt(Z)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}ht()}catch(C){throw t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),xt("WebGLRenderer: "+C.message),C}function ht(){Ge=new vv(z),Ge.init(),Ce=new sy(z,Ge),Ke=new av(z,Ge,e,Ce),Te=new ny(z,Ge),Ke.reversedDepthBuffer&&u&&Te.buffers.depth.setReversed(!0),N=z.createFramebuffer(),L=z.createFramebuffer(),V=z.createFramebuffer(),_e=new Mv(z),oe=new Gx,Se=new iy(z,Ge,Te,oe,Ke,Ce,_e),A=new gv(R),_=new _m(z),ke=new sv(z,_),U=new xv(z,_,_e,ke),ie=new _v(z,U,_,ke,_e),he=new Sv(z,Ke,Se),ne=new ov(oe),W=new zx(R,A,Ge,Ke,ke,ne),te=new hy(R,oe),ge=new Wx,ee=new Zx(Ge),B=new iv(R,A,Te,ie,p,c),Ee=new ty(R,ie,Ke),je=new dy(z,_e,Ke,Te),ce=new rv(z,Ge,_e),Le=new yv(z,Ge,_e),_e.programs=W.programs,R.capabilities=Ke,R.extensions=Ge,R.properties=oe,R.renderLists=ge,R.shadowMap=Ee,R.state=Te,R.info=_e}v!==hn&&(D=new wv(v,t.width,t.height,o,s,r));const Fe=new ly(R,z);this.xr=Fe,this.getContext=function(){return z},this.getContextAttributes=function(){return z.getContextAttributes()},this.forceContextLoss=function(){const C=Ge.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=Ge.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(C){C!==void 0&&(H=C,this.setSize(de,be,!1))},this.getSize=function(C){return C.set(de,be)},this.setSize=function(C,Z,Me=!0){if(Fe.isPresenting){rt("WebGLRenderer: Can't change size while VR device is presenting.");return}de=C,be=Z,t.width=Math.floor(C*H),t.height=Math.floor(Z*H),Me===!0&&(t.style.width=C+"px",t.style.height=Z+"px"),D!==null&&D.setSize(t.width,t.height),this.setViewport(0,0,C,Z)},this.getDrawingBufferSize=function(C){return C.set(de*H,be*H).floor()},this.setDrawingBufferSize=function(C,Z,Me){de=C,be=Z,H=Me,t.width=Math.floor(C*Me),t.height=Math.floor(Z*Me),this.setViewport(0,0,C,Z)},this.setEffects=function(C){if(v===hn){xt("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let Z=0;Z<C.length;Z++)if(C[Z].isOutputPass===!0){rt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}D.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(q)},this.getViewport=function(C){return C.copy(re)},this.setViewport=function(C,Z,Me,fe){C.isVector4?re.set(C.x,C.y,C.z,C.w):re.set(C,Z,Me,fe),Te.viewport(q.copy(re).multiplyScalar($e()).round())},this.getScissor=function(C){return C.copy(Ie)},this.setScissor=function(C,Z,Me,fe){C.isVector4?Ie.set(C.x,C.y,C.z,C.w):Ie.set(C,Z,Me,fe),Te.scissor(ue.copy(Ie).multiplyScalar($e()).round())},this.getScissorTest=function(){return ye},this.setScissorTest=function(C){Te.setScissorTest(ye=C)},this.setOpaqueSort=function(C){F=C},this.setTransparentSort=function(C){j=C},this.getClearColor=function(C){return C.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(C=!0,Z=!0,Me=!0){let fe=0;if(C){let me=!1;if(ae!==null){const He=ae.texture.format;me=m.has(He)}if(me){const He=ae.texture.type,Ze=g.has(He),Oe=B.getClearColor(),We=B.getClearAlpha(),et=Oe.r,lt=Oe.g,ft=Oe.b;Ze?(M[0]=et,M[1]=lt,M[2]=ft,M[3]=We,z.clearBufferuiv(z.COLOR,0,M)):(b[0]=et,b[1]=lt,b[2]=ft,b[3]=We,z.clearBufferiv(z.COLOR,0,b))}else fe|=z.COLOR_BUFFER_BIT}Z&&(fe|=z.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Me&&(fe|=z.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),fe!==0&&z.clear(fe)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),k=C},this.dispose=function(){t.removeEventListener("webglcontextlost",nt,!1),t.removeEventListener("webglcontextrestored",ct,!1),t.removeEventListener("webglcontextcreationerror",Ne,!1),B.dispose(),ge.dispose(),ee.dispose(),Se.dispose(),oe.dispose(),A.dispose(),ie.dispose(),U.dispose(),ke.dispose(),je.dispose(),W.dispose(),Fe.dispose(),Fe.removeEventListener("sessionstart",us),Fe.removeEventListener("sessionend",_l),vi.stop()};function nt(C){C.preventDefault(),ec("WebGLRenderer: Context Lost."),P=!0}function ct(){ec("WebGLRenderer: Context Restored."),P=!1;const C=_e.autoReset,Z=Ee.enabled,Me=Ee.autoUpdate,fe=Ee.needsUpdate,me=Ee.type;ht(),_e.autoReset=C,Ee.enabled=Z,Ee.autoUpdate=Me,Ee.needsUpdate=fe,Ee.type=me}function Ne(C){xt("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function at(C){const Z=C.target;Z.removeEventListener("dispose",at),Tt(Z)}function Tt(C){xn(C),oe.remove(C)}function xn(C){const Z=oe.get(C).programs;Z!==void 0&&(Z.forEach(function(Me){W.releaseProgram(Me)}),C.isShaderMaterial&&W.releaseShaderCache(C))}this.renderBufferDirect=function(C,Z,Me,fe,me,He){Z===null&&(Z=Re);const Ze=me.isMesh&&me.matrixWorld.determinantAffine()<0,Oe=Dd(C,Z,Me,fe,me);Te.setMaterial(fe,Ze);let We=Me.index,et=1;if(fe.wireframe===!0){if(We=U.getWireframeAttribute(Me),We===void 0)return;et=2}const lt=Me.drawRange,ft=Me.attributes.position;let Je=lt.start*et,pt=(lt.start+lt.count)*et;He!==null&&(Je=Math.max(Je,He.start*et),pt=Math.min(pt,(He.start+He.count)*et)),We!==null?(Je=Math.max(Je,0),pt=Math.min(pt,We.count)):ft!=null&&(Je=Math.max(Je,0),pt=Math.min(pt,ft.count));const Dt=pt-Je;if(Dt<0||Dt===1/0)return;ke.setup(me,fe,Oe,Me,We);let Et,wt=ce;if(We!==null&&(Et=_.get(We),wt=Le,wt.setIndex(Et)),me.isMesh)fe.wireframe===!0?(Te.setLineWidth(fe.wireframeLinewidth*$e()),wt.setMode(z.LINES)):wt.setMode(z.TRIANGLES);else if(me.isLine){let qt=fe.linewidth;qt===void 0&&(qt=1),Te.setLineWidth(qt*$e()),me.isLineSegments?wt.setMode(z.LINES):me.isLineLoop?wt.setMode(z.LINE_LOOP):wt.setMode(z.LINE_STRIP)}else me.isPoints?wt.setMode(z.POINTS):me.isSprite&&wt.setMode(z.TRIANGLES);if(me.isBatchedMesh)if(Ge.get("WEBGL_multi_draw"))wt.renderMultiDraw(me._multiDrawStarts,me._multiDrawCounts,me._multiDrawCount);else{const qt=me._multiDrawStarts,Qe=me._multiDrawCounts,nn=me._multiDrawCount,yt=We?_.get(We).bytesPerElement:1,xi=oe.get(fe).currentProgram.getUniforms();for(let Kt=0;Kt<nn;Kt++)xi.setValue(z,"_gl_DrawID",Kt),wt.render(qt[Kt]/yt,Qe[Kt])}else if(me.isInstancedMesh)wt.renderInstances(Je,Dt,me.count);else if(Me.isInstancedBufferGeometry){const qt=Me._maxInstanceCount!==void 0?Me._maxInstanceCount:1/0,Qe=Math.min(Me.instanceCount,qt);wt.renderInstances(Je,Dt,Qe)}else wt.render(Je,Dt)};function ds(C,Z,Me,fe){k!==null&&C.isNodeMaterial&&k.setObject(fe,C),le===!0&&ne.setState(C,Me,!1),C.transparent===!0&&C.side===Tn&&C.forceSinglePass===!1?(C.side=ln,C.needsUpdate=!0,fs(C,Z,fe),C.side=Ri,C.needsUpdate=!0,fs(C,Z,fe),C.side=Tn):fs(C,Z,fe)}this.compile=function(C,Z,Me=null){Me===null&&(Me=C),k!==null&&k.renderStart(C,Z,Me),T=ee.get(Me),T.init(Z),w.push(T),Me.traverseVisible(function(me){me.isLight&&me.layers.test(Z.layers)&&(T.pushLight(me),me.castShadow&&T.pushShadow(me))}),C!==Me&&C.traverseVisible(function(me){me.isLight&&me.layers.test(Z.layers)&&(T.pushLight(me),me.castShadow&&T.pushShadow(me))}),T.setupLights(),k!==null&&k.updateLights(T.state.lightsArray),ve=this.localClippingEnabled,le=ne.init(this.clippingPlanes,ve),le===!0&&ne.setGlobalState(this.clippingPlanes,Z),k!==null&&Ee.render(T.state.shadowsArray,Me,Z);const fe=new Set;return C.traverse(function(me){if(!(me.isMesh||me.isPoints||me.isLine||me.isSprite))return;const He=me.material;if(He)if(Array.isArray(He))for(let Ze=0;Ze<He.length;Ze++){const Oe=He[Ze];ds(Oe,Me,Z,me),fe.add(Oe)}else ds(He,Me,Z,me),fe.add(He)}),T=w.pop(),k!==null&&k.renderEnd(),fe},this.compileAsync=function(C,Z,Me=null){const fe=this.compile(C,Z,Me);return new Promise(me=>{function He(){if(fe.forEach(function(Ze){const We=oe.get(Ze).currentProgram;(We===void 0||We.isReady())&&fe.delete(Ze)}),fe.size===0){me(C);return}setTimeout(He,10)}Ge.get("KHR_parallel_shader_compile")!==null?He():setTimeout(He,10)})};let Ui=null;function Ks(C){Ui&&Ui(C)}function us(){vi.stop()}function _l(){vi.start()}const vi=new md;vi.setAnimationLoop(Ks),typeof self<"u"&&vi.setContext(self),this.setAnimationLoop=function(C){Ui=C,Fe.setAnimationLoop(C),C===null?vi.stop():vi.start()},Fe.addEventListener("sessionstart",us),Fe.addEventListener("sessionend",_l),this.render=function(C,Z){if(Z!==void 0&&Z.isCamera!==!0){xt("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;k!==null&&k.renderStart(C,Z);const Me=Fe.enabled===!0&&Fe.isPresenting===!0,fe=D!==null&&(ae===null||Me)&&D.begin(R,ae);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),Z.parent===null&&Z.matrixWorldAutoUpdate===!0&&Z.updateMatrixWorld(),Fe.enabled===!0&&Fe.isPresenting===!0&&(D===null||D.isCompositing()===!1)&&(Fe.cameraAutoUpdate===!0&&Fe.updateCamera(Z),Z=Fe.getCamera()),C.isScene===!0&&C.onBeforeRender(R,C,Z,ae),T=ee.get(C,w.length),T.init(Z),T.state.textureUnits=Se.getTextureUnits(),w.push(T),xe.multiplyMatrices(Z.projectionMatrix,Z.matrixWorldInverse),Z.isArrayCamera?X.setFromArrayCamera(Z):Q.setFromProjectionMatrix(xe,Cn,Z.reversedDepth),ve=this.localClippingEnabled,le=ne.init(this.clippingPlanes,ve),E=ge.get(C,y.length),E.init(),y.push(E),this.info.render.frame++,Fe.enabled===!0&&Fe.isPresenting===!0){const Ze=R.xr.getDepthSensingMesh();Ze!==null&&la(Ze,Z,-1/0,R.sortObjects)}la(C,Z,0,R.sortObjects),E.finish(),k!==null&&k.updateLights(T.state.lightsArray),R.sortObjects===!0&&E.sort(F,j),De=Fe.enabled===!1||Fe.isPresenting===!1||Fe.hasDepthSensing()===!1,De&&B.addToRenderList(E,C),this.info.autoReset===!0&&this.info.reset(),le===!0&&ne.beginShadows();const me=T.state.shadowsArray;if(Ee.render(me,C,Z),le===!0&&ne.endShadows(),(fe&&D.hasRenderPass())===!1){const Ze=E.opaque,Oe=E.transmissive;if(T.setupLights(),Z.isArrayCamera){const We=Z.cameras;if(Oe.length>0)for(let et=0,lt=We.length;et<lt;et++){const ft=We[et];wl(Ze,Oe,C,ft)}De&&B.render(C);for(let et=0,lt=We.length;et<lt;et++){const ft=We[et];bl(E,C,ft,ft.viewport)}}else Oe.length>0&&wl(Ze,Oe,C,Z),De&&B.render(C),bl(E,C,Z)}ae!==null&&G===0&&(Se.updateMultisampleRenderTarget(ae),Se.updateRenderTargetMipmap(ae)),fe&&D.end(R),C.isScene===!0&&C.onAfterRender(R,C,Z),ke.resetDefaultState(),$=-1,se=null,w.pop(),w.length>0?(T=w[w.length-1],Se.setTextureUnits(T.state.textureUnits),le===!0&&ne.setGlobalState(R.clippingPlanes,T.state.camera)):T=null,y.pop(),y.length>0?E=y[y.length-1]:E=null,k!==null&&k.renderEnd()};function la(C,Z,Me,fe){if(C.visible===!1)return;if(C.layers.test(Z.layers)){if(C.isGroup)Me=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(Z);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){const Ze=Z.isArrayCamera?X:Q;if(!C.frustumCulled||C.intersectsFrustum(Ze)){fe&&we.setFromMatrixPosition(C.matrixWorld).applyMatrix4(xe);const Oe=ie.update(C),We=C.material;We.visible&&E.push(C,Oe,We,Me,we.z,null,Z)}}else if(C.isMesh||C.isLine||C.isPoints){const Ze=Z.isArrayCamera?X:Q;if(!C.frustumCulled||C.intersectsFrustum(Ze)){const Oe=ie.update(C),We=C.material;if(fe&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),we.copy(C.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),we.copy(Oe.boundingSphere.center)),we.applyMatrix4(C.matrixWorld).applyMatrix4(xe)),Array.isArray(We)){const et=Oe.groups;for(let lt=0,ft=et.length;lt<ft;lt++){const Je=et[lt],pt=We[Je.materialIndex];pt&&pt.visible&&E.push(C,Oe,pt,Me,we.z,Je,Z)}}else We.visible&&E.push(C,Oe,We,Me,we.z,null,Z)}}}const He=C.children;for(let Ze=0,Oe=He.length;Ze<Oe;Ze++)la(He[Ze],Z,Me,fe)}function bl(C,Z,Me,fe){const{opaque:me,transmissive:He,transparent:Ze}=C;T.setupLightsView(Me),le===!0&&ne.setGlobalState(R.clippingPlanes,Me),fe&&Te.viewport(q.copy(fe)),me.length>0&&Zs(me,Z,Me),He.length>0&&Zs(He,Z,Me),Ze.length>0&&Zs(Ze,Z,Me),Te.buffers.depth.setTest(!0),Te.buffers.depth.setMask(!0),Te.buffers.color.setMask(!0),Te.setPolygonOffset(!1)}function wl(C,Z,Me,fe){if((Me.isScene===!0?Me.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[fe.id]===void 0){const Je=Ge.has("EXT_color_buffer_half_float")||Ge.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[fe.id]=new Yt(1,1,{generateMipmaps:!0,type:Je?Gt:hn,minFilter:jn,samples:Math.max(4,Ke.samples),stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:mt.workingColorSpace})}const He=T.state.transmissionRenderTarget[fe.id],Ze=fe.viewport||q;He.setSize(Ze.z*R.transmissionResolutionScale,Ze.w*R.transmissionResolutionScale);const Oe=R.getRenderTarget(),We=R.getActiveCubeFace(),et=R.getActiveMipmapLevel();R.setRenderTarget(He),R.getClearColor(O),K=R.getClearAlpha(),K<1&&R.setClearColor(16777215,.5),R.clear(),De&&B.render(Me);const lt=R.toneMapping;R.toneMapping=ti;const ft=fe.viewport;if(fe.viewport!==void 0&&(fe.viewport=void 0),T.setupLightsView(fe),le===!0&&ne.setGlobalState(R.clippingPlanes,fe),Zs(C,Me,fe),Se.updateMultisampleRenderTarget(He),Se.updateRenderTargetMipmap(He),Ge.has("WEBGL_multisampled_render_to_texture")===!1){let Je=!1;for(let pt=0,Dt=Z.length;pt<Dt;pt++){const Et=Z[pt],{object:wt,geometry:qt,material:Qe,group:nn}=Et;if(Qe.side===Tn&&wt.layers.test(fe.layers)){const yt=Qe.side;Qe.side=ln,Qe.needsUpdate=!0,Tl(wt,Me,fe,qt,Qe,nn),Qe.side=yt,Qe.needsUpdate=!0,Je=!0}}Je===!0&&(Se.updateMultisampleRenderTarget(He),Se.updateRenderTargetMipmap(He))}R.setRenderTarget(Oe,We,et),R.setClearColor(O,K),ft!==void 0&&(fe.viewport=ft),R.toneMapping=lt}function Zs(C,Z,Me){const fe=Z.isScene===!0?Z.overrideMaterial:null;for(let me=0,He=C.length;me<He;me++){const Ze=C[me],{object:Oe,geometry:We,group:et}=Ze;let lt=Ze.material;lt.allowOverride===!0&&fe!==null&&(lt=fe),Oe.layers.test(Me.layers)&&Tl(Oe,Z,Me,We,lt,et)}}function Tl(C,Z,Me,fe,me,He){k!==null&&me.isNodeMaterial&&k.setObject(C,me),C.onBeforeRender(R,Z,Me,fe,me,He),C.modelViewMatrix.multiplyMatrices(Me.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),me.onBeforeRender(R,Z,Me,fe,C,He),me.transparent===!0&&me.side===Tn&&me.forceSinglePass===!1?(me.side=ln,me.needsUpdate=!0,R.renderBufferDirect(Me,Z,fe,me,C,He),me.side=Ri,me.needsUpdate=!0,R.renderBufferDirect(Me,Z,fe,me,C,He),me.side=Tn):R.renderBufferDirect(Me,Z,fe,me,C,He),C.onAfterRender(R,Z,Me,fe,me,He)}function El(C){let Z=0;for(const Me of C)Me.texture!==null&&Z++;return Z}function fs(C,Z,Me){Z.isScene!==!0&&(Z=Re);const fe=oe.get(C),me=T.state.lights,He=T.state.shadowsArray,Ze=me.state.version,Oe=W.getParameters(C,me.state,He,Z,Me,T.state.lightProbeGridArray),We=W.getProgramCacheKey(Oe);let et=fe.programs;fe.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?Z.environment:null,fe.fog=Z.fog;const lt=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;fe.envMap=A.get(C.envMap||fe.environment,lt),fe.envMapRotation=fe.environment!==null&&C.envMap===null?Z.environmentRotation:C.envMapRotation,et===void 0&&(C.addEventListener("dispose",at),et=new Map,fe.programs=et,fe.programVariants=new Map);let ft=et.get(We);if(ft!==void 0){if(fe.currentProgram===ft&&fe.lightsStateVersion===Ze)return Rl(C,Oe),ft}else Oe.uniforms=W.getUniforms(C),k!==null&&C.isNodeMaterial&&k.build(C,Me,Oe),C.onBeforeCompile(Oe,R),ft=W.acquireProgram(Oe,We),et.set(We,ft),fe.uniforms=Oe.uniforms;const Je=fe.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Je.clippingPlanes=ne.uniform),Rl(C,Oe),fe.needsLights=kd(C),fe.lightsStateVersion=Ze,fe.needsLights&&(Je.ambientLightColor.value=me.state.ambient,Je.lightProbe.value=me.state.probe,Je.sunLights.value=me.state.sun,Je.sunLightShadows.value=me.state.sunShadow,Je.directionalLights.value=me.state.directional,Je.directionalLightShadows.value=me.state.directionalShadow,Je.spotLights.value=me.state.spot,Je.spotLightShadows.value=me.state.spotShadow,Je.rectAreaLights.value=me.state.rectArea,Je.ltc_1.value=me.state.rectAreaLTC1,Je.ltc_2.value=me.state.rectAreaLTC2,Je.pointLights.value=me.state.point,Je.pointLightShadows.value=me.state.pointShadow,Je.hemisphereLights.value=me.state.hemi,Je.sunShadowMatrix.value=me.state.sunShadowMatrix,Je.sunShadowCascade.value=me.state.sunShadowCascade,Je.directionalShadowMatrix.value=me.state.directionalShadowMatrix,Je.spotLightMatrix.value=me.state.spotLightMatrix,Je.spotLightMap.value=me.state.spotLightMap,Je.pointShadowMatrix.value=me.state.pointShadowMatrix),fe.numLightProbeGrids=El(T.state.lightProbeGridArray),fe.currentProgram=ft,fe.uniformsList=null,ft}function Ld(C,Z,Me,fe,me){const He=oe.get(C),Ze=He.currentProgram.id+","+fe+","+me;let Oe=He.programVariants.get(Ze);return Oe===void 0?(Oe=fs(C,Z,Me),He.programVariants.set(Ze,Oe)):(He.currentProgram=Oe,He.uniformsList=null,He.outputColorSpace=fe,He.toneMapping=me),Oe}function Al(C){if(C.uniformsList===null){const Z=C.currentProgram.getUniforms();C.uniformsList=Gr.seqWithValue(Z.seq,C.uniforms)}return C.uniformsList}function Rl(C,Z){const Me=oe.get(C);Me.outputColorSpace=Z.outputColorSpace,Me.batching=Z.batching,Me.batchingColor=Z.batchingColor,Me.instancing=Z.instancing,Me.instancingColor=Z.instancingColor,Me.instancingMorph=Z.instancingMorph,Me.skinning=Z.skinning,Me.morphTargets=Z.morphTargets,Me.morphNormals=Z.morphNormals,Me.morphColors=Z.morphColors,Me.morphTargetsCount=Z.morphTargetsCount,Me.numClippingPlanes=Z.numClippingPlanes,Me.numIntersection=Z.numClipIntersection,Me.vertexAlphas=Z.vertexAlphas,Me.vertexTangents=Z.vertexTangents,Me.toneMapping=Z.toneMapping}function Dd(C,Z,Me,fe,me){Z.isScene!==!0&&(Z=Re),Se.resetTextureUnits();const He=Z.fog,Ze=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial?Z.environment:null,Oe=ae===null?R.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:mt.workingColorSpace,We=fe.isMeshStandardMaterial||fe.isMeshLambertMaterial&&!fe.envMap||fe.isMeshPhongMaterial&&!fe.envMap,et=A.get(fe.envMap||Ze,We),lt=fe.vertexColors===!0&&!!Me.attributes.color&&Me.attributes.color.itemSize===4,ft=!!Me.attributes.tangent&&(!!fe.normalMap||fe.anisotropy>0),Je=!!Me.morphAttributes.position,pt=!!Me.morphAttributes.normal,Dt=!!Me.morphAttributes.color;let Et=ti;fe.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(Et=R.toneMapping);const wt=Me.morphAttributes.position||Me.morphAttributes.normal||Me.morphAttributes.color,qt=wt!==void 0?wt.length:0,Qe=oe.get(fe),nn=T.state.lights;if(le===!0&&(ve===!0||C!==se)){const At=C===se&&fe.id===$;ne.setState(fe,C,At)}let yt=!1,xi=!1;fe.version===Qe.__version?Qe.needsLights&&Qe.lightsStateVersion!==nn.state.version||me.isBatchedMesh&&Qe.batching===!1||!me.isBatchedMesh&&Qe.batching===!0||me.isBatchedMesh&&Qe.batchingColor===!0&&me._colorsTexture===null||me.isBatchedMesh&&Qe.batchingColor===!1&&me._colorsTexture!==null||me.isInstancedMesh&&Qe.instancing===!1||!me.isInstancedMesh&&Qe.instancing===!0||me.isSkinnedMesh&&Qe.skinning===!1||!me.isSkinnedMesh&&Qe.skinning===!0||me.isInstancedMesh&&Qe.instancingColor===!0&&me.instanceColor===null||me.isInstancedMesh&&Qe.instancingColor===!1&&me.instanceColor!==null||me.isInstancedMesh&&Qe.instancingMorph===!0&&me.morphTexture===null||me.isInstancedMesh&&Qe.instancingMorph===!1&&me.morphTexture!==null||Qe.envMap!==et||fe.fog===!0&&Qe.fog!==He||Qe.numClippingPlanes!==void 0&&(Qe.numClippingPlanes!==ne.numPlanes||Qe.numIntersection!==ne.numIntersection)||Qe.vertexAlphas!==lt||Qe.vertexTangents!==ft||Qe.morphTargets!==Je||Qe.morphNormals!==pt||Qe.morphColors!==Dt||Qe.morphTargetsCount!==qt||Qe.numLightProbeGrids!==El(T.state.lightProbeGridArray)?yt=!0:(Qe.outputColorSpace!==Oe||Qe.toneMapping!==Et)&&(xi=!0):(yt=!0,Qe.__version=fe.version);let Kt=Qe.currentProgram;(yt===!0||xi===!0)&&(Kt=xi===!0?Ld(fe,Z,me,Oe,Et):fs(fe,Z,me),k&&fe.isNodeMaterial&&k.onUpdateProgram(fe,Kt,Qe));let Js=!1,ri=!1,yi=!1;const gt=Kt.getUniforms(),Wt=Qe.uniforms;if(Te.useProgram(Kt.program)&&(Js=!0,ri=!0,yi=!0),fe.id!==$&&($=fe.id,ri=!0),Js||se!==C){Te.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),gt.setValue(z,"projectionMatrix",C.projectionMatrix),gt.setValue(z,"viewMatrix",C.matrixWorldInverse);const Ot=gt.map.cameraPosition;Ot!==void 0&&Ot.setValue(z,Be.setFromMatrixPosition(C.matrixWorld)),Ke.logarithmicDepthBuffer&&gt.setValue(z,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(fe.isMeshPhongMaterial||fe.isMeshToonMaterial||fe.isMeshLambertMaterial||fe.isMeshBasicMaterial||fe.isMeshStandardMaterial||fe.isShaderMaterial)&&gt.setValue(z,"isOrthographic",C.isOrthographicCamera===!0),se!==C&&(se=C,ri=!0,yi=!0)}if(Qe.needsLights&&(nn.state.sunShadowMap.length>0&&gt.setValue(z,"sunShadowMap",nn.state.sunShadowMap,Se),nn.state.directionalShadowMap.length>0&&gt.setValue(z,"directionalShadowMap",nn.state.directionalShadowMap,Se),nn.state.spotShadowMap.length>0&&gt.setValue(z,"spotShadowMap",nn.state.spotShadowMap,Se),nn.state.pointShadowMap.length>0&&gt.setValue(z,"pointShadowMap",nn.state.pointShadowMap,Se)),me.isSkinnedMesh){gt.setOptional(z,me,"bindMatrix"),gt.setOptional(z,me,"bindMatrixInverse");const At=me.skeleton;At&&(At.boneTexture===null&&At.computeBoneTexture(),gt.setValue(z,"boneTexture",At.boneTexture,Se))}me.isBatchedMesh&&(gt.setOptional(z,me,"batchingTexture"),gt.setValue(z,"batchingTexture",me._matricesTexture,Se),gt.setOptional(z,me,"batchingIdTexture"),gt.setValue(z,"batchingIdTexture",me._indirectTexture,Se),gt.setOptional(z,me,"batchingColorTexture"),me._colorsTexture!==null&&gt.setValue(z,"batchingColorTexture",me._colorsTexture,Se));const yn=Me.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&he.update(me,Me,Kt),(ri||Qe.receiveShadow!==me.receiveShadow)&&(Qe.receiveShadow=me.receiveShadow,gt.setValue(z,"receiveShadow",me.receiveShadow)),(fe.isMeshStandardMaterial||fe.isMeshLambertMaterial||fe.isMeshPhongMaterial)&&fe.envMap===null&&Z.environment!==null&&(Wt.envMapIntensity.value=Z.environmentIntensity),Wt.dfgLUT!==void 0&&(Wt.dfgLUT.value=fy()),ri){if(gt.setValue(z,"toneMappingExposure",R.toneMappingExposure),Qe.needsLights&&Id(Wt,yi),He&&fe.fog===!0&&te.refreshFogUniforms(Wt,He),te.refreshMaterialUniforms(Wt,fe,H,be,T.state.transmissionRenderTarget[C.id]),Qe.needsLights&&Qe.numLightProbeGrids>0){const At=x;let Ot=0;for(const zn of T.state.lightProbeGridArray)zn.texture!==null&&(At.textures[Ot]=zn.texture,At.min[Ot]=zn.boundingBox.min,At.max[Ot]=zn.boundingBox.max,At.resolution[Ot]=zn.resolution,Ot++);for(const zn in At)At[zn].length=Ot;Wt.probesSH.value=At.textures,Wt.probesMin.value=At.min,Wt.probesMax.value=At.max,Wt.probesResolution.value=At.resolution}Gr.upload(z,Al(Qe),Wt,Se)}if(fe.isShaderMaterial&&fe.uniformsNeedUpdate===!0&&(Gr.upload(z,Al(Qe),Wt,Se),fe.uniformsNeedUpdate=!1),fe.isSpriteMaterial&&gt.setValue(z,"center",me.center),gt.setValue(z,"modelViewMatrix",me.modelViewMatrix),gt.setValue(z,"normalMatrix",me.normalMatrix),gt.setValue(z,"modelMatrix",me.matrixWorld),fe.uniformsGroups!==void 0){const At=fe.uniformsGroups;for(let Ot=0,zn=At.length;Ot<zn;Ot++){const Pl=At[Ot];je.update(Pl,Kt),je.bind(Pl,Kt)}}return Kt}function Id(C,Z){C.ambientLightColor.needsUpdate=Z,C.lightProbe.needsUpdate=Z,C.sunLights.needsUpdate=Z,C.sunLightShadows.needsUpdate=Z,C.directionalLights.needsUpdate=Z,C.directionalLightShadows.needsUpdate=Z,C.pointLights.needsUpdate=Z,C.pointLightShadows.needsUpdate=Z,C.spotLights.needsUpdate=Z,C.spotLightShadows.needsUpdate=Z,C.rectAreaLights.needsUpdate=Z,C.hemisphereLights.needsUpdate=Z}function kd(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return Y},this.getActiveMipmapLevel=function(){return G},this.getRenderTarget=function(){return ae},this.setRenderTargetTextures=function(C,Z,Me){const fe=oe.get(C);fe.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,fe.__autoAllocateDepthBuffer===!1&&(fe.__useRenderToTexture=!1),oe.get(C.texture).__webglTexture=Z,oe.get(C.depthTexture).__webglTexture=fe.__autoAllocateDepthBuffer?void 0:Me,fe.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,Z){const Me=oe.get(C);Me.__webglFramebuffer=Z,Me.__useDefaultFramebuffer=Z===void 0},this.setRenderTarget=function(C,Z=0,Me=0){ae=C,Y=Z,G=Me;let fe=null,me=!1,He=!1;if(C){const Oe=oe.get(C);if(Oe.__useDefaultFramebuffer!==void 0){Te.bindFramebuffer(z.FRAMEBUFFER,Oe.__webglFramebuffer),q.copy(C.viewport),ue.copy(C.scissor),Pe=C.scissorTest,Te.viewport(q),Te.scissor(ue),Te.setScissorTest(Pe),$=-1;return}else if(Oe.__webglFramebuffer===void 0)Se.setupRenderTarget(C);else if(Oe.__hasExternalTextures)Se.rebindTextures(C,oe.get(C.texture).__webglTexture,oe.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const lt=C.depthTexture;if(Oe.__boundDepthTexture!==lt){if(lt!==null&&oe.has(lt)&&(C.width!==lt.image.width||C.height!==lt.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(C)}}const We=C.texture;(We.isData3DTexture||We.isDataArrayTexture||We.isCompressedArrayTexture)&&(He=!0);const et=oe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(et[Z])?fe=et[Z][Me]:fe=et[Z],me=!0):C.samples>0&&Se.useMultisampledRTT(C)===!1?fe=oe.get(C).__webglMultisampledFramebuffer:Array.isArray(et)?fe=et[Me]:fe=et,q.copy(C.viewport),ue.copy(C.scissor),Pe=C.scissorTest}else q.copy(re).multiplyScalar(H).floor(),ue.copy(Ie).multiplyScalar(H).floor(),Pe=ye;if(Me!==0&&(fe=N),Te.bindFramebuffer(z.FRAMEBUFFER,fe)&&Te.drawBuffers(C,fe),Te.viewport(q),Te.scissor(ue),Te.setScissorTest(Pe),me){const Oe=oe.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_CUBE_MAP_POSITIVE_X+Z,Oe.__webglTexture,Me)}else if(He){const Oe=Z;for(let We=0;We<C.textures.length;We++){const et=oe.get(C.textures[We]);z.framebufferTextureLayer(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0+We,et.__webglTexture,Me,Oe)}}else if(C!==null&&Me!==0){const Oe=oe.get(C.texture);z.framebufferTexture2D(z.FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Oe.__webglTexture,Me)}$=-1};function Cl(C){const Z=oe.get(C);return(Z.__readFormat!==C.format||Z.__readType!==C.type)&&(Z.__readFormat=C.format,Z.__readType=C.type,Z.__formatReadable=Ke.textureFormatReadable(C.format),Z.__typeReadable=Ke.textureTypeReadable(C.type)),Z}this.readRenderTargetPixels=function(C,Z,Me,fe,me,He,Ze,Oe=0){if(!(C&&C.isWebGLRenderTarget)){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let We=oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ze!==void 0&&(We=We[Ze],Array.isArray(We)&&(We=We[0])),We){Te.bindFramebuffer(z.FRAMEBUFFER,We);try{const et=C.textures[Oe],lt=et.format,ft=et.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Oe);const Je=Cl(et);if(Je.__formatReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Je.__typeReadable===!1){xt("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Z>=0&&Z<=C.width-fe&&Me>=0&&Me<=C.height-me&&z.readPixels(Z,Me,fe,me,Ce.convert(lt),Ce.convert(ft),He)}finally{const et=ae!==null?oe.get(ae).__webglFramebuffer:null;Te.bindFramebuffer(z.FRAMEBUFFER,et)}}},this.readRenderTargetPixelsAsync=async function(C,Z,Me,fe,me,He,Ze,Oe=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let We=oe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ze!==void 0&&(We=We[Ze],Array.isArray(We)&&(We=We[0])),We)if(Z>=0&&Z<=C.width-fe&&Me>=0&&Me<=C.height-me){Te.bindFramebuffer(z.FRAMEBUFFER,We);const et=C.textures[Oe],lt=et.format,ft=et.type;C.textures.length>1&&z.readBuffer(z.COLOR_ATTACHMENT0+Oe);const Je=Cl(et);if(Je.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Je.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const pt=z.createBuffer();z.bindBuffer(z.PIXEL_PACK_BUFFER,pt),z.bufferData(z.PIXEL_PACK_BUFFER,He.byteLength,z.STREAM_READ),z.readPixels(Z,Me,fe,me,Ce.convert(lt),Ce.convert(ft),0),z.bindBuffer(z.PIXEL_PACK_BUFFER,null);const Dt=ae!==null?oe.get(ae).__webglFramebuffer:null;Te.bindFramebuffer(z.FRAMEBUFFER,Dt);const Et=z.fenceSync(z.SYNC_GPU_COMMANDS_COMPLETE,0);return z.flush(),await ep(z,Et,4),z.bindBuffer(z.PIXEL_PACK_BUFFER,pt),z.getBufferSubData(z.PIXEL_PACK_BUFFER,0,He),z.bindBuffer(z.PIXEL_PACK_BUFFER,null),z.deleteBuffer(pt),z.deleteSync(Et),He}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,Z=null,Me=0){const fe=Math.pow(2,-Me),me=Math.floor(C.image.width*fe),He=Math.floor(C.image.height*fe),Ze=Z!==null?Z.x:0,Oe=Z!==null?Z.y:0;Se.setTexture2D(C,0),z.copyTexSubImage2D(z.TEXTURE_2D,Me,0,0,Ze,Oe,me,He),Te.unbindTexture()},this.copyTextureToTexture=function(C,Z,Me=null,fe=null,me=0,He=0){let Ze,Oe,We,et,lt,ft,Je,pt,Dt;const Et=C.isCompressedTexture?C.mipmaps[He]:C.image;if(Me!==null)Ze=Me.max.x-Me.min.x,Oe=Me.max.y-Me.min.y,We=Me.isBox3?Me.max.z-Me.min.z:1,et=Me.min.x,lt=Me.min.y,ft=Me.isBox3?Me.min.z:0;else{const gt=Math.pow(2,-me);Ze=Math.floor(Et.width*gt),Oe=Math.floor(Et.height*gt),C.isDataArrayTexture?We=Et.depth:C.isData3DTexture?We=Math.floor(Et.depth*gt):We=1,et=0,lt=0,ft=0}fe!==null?(Je=fe.x,pt=fe.y,Dt=fe.z):(Je=0,pt=0,Dt=0);const wt=Ce.convert(Z.format),qt=Ce.convert(Z.type);let Qe;Z.isData3DTexture?(Se.setTexture3D(Z,0),Qe=z.TEXTURE_3D):Z.isDataArrayTexture||Z.isCompressedArrayTexture?(Se.setTexture2DArray(Z,0),Qe=z.TEXTURE_2D_ARRAY):(Se.setTexture2D(Z,0),Qe=z.TEXTURE_2D),Te.activeTexture(z.TEXTURE0),Te.pixelStorei(z.UNPACK_FLIP_Y_WEBGL,Z.flipY),Te.pixelStorei(z.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),Te.pixelStorei(z.UNPACK_ALIGNMENT,Z.unpackAlignment);const nn=Te.getParameter(z.UNPACK_ROW_LENGTH),yt=Te.getParameter(z.UNPACK_IMAGE_HEIGHT),xi=Te.getParameter(z.UNPACK_SKIP_PIXELS),Kt=Te.getParameter(z.UNPACK_SKIP_ROWS),Js=Te.getParameter(z.UNPACK_SKIP_IMAGES);Te.pixelStorei(z.UNPACK_ROW_LENGTH,Et.width),Te.pixelStorei(z.UNPACK_IMAGE_HEIGHT,Et.height),Te.pixelStorei(z.UNPACK_SKIP_PIXELS,et),Te.pixelStorei(z.UNPACK_SKIP_ROWS,lt),Te.pixelStorei(z.UNPACK_SKIP_IMAGES,ft);const ri=C.isDataArrayTexture||C.isData3DTexture,yi=Z.isDataArrayTexture||Z.isData3DTexture;if(C.isDepthTexture){const gt=oe.get(C),Wt=oe.get(Z),yn=oe.get(gt.__renderTarget),At=oe.get(Wt.__renderTarget);Te.bindFramebuffer(z.READ_FRAMEBUFFER,yn.__webglFramebuffer),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let Ot=0;Ot<We;Ot++)ri&&(z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,oe.get(C).__webglTexture,me,ft+Ot),z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,oe.get(Z).__webglTexture,He,Dt+Ot)),z.blitFramebuffer(et,lt,et+Ze,lt+Oe,Je,pt,Je+Ze,pt+Oe,z.DEPTH_BUFFER_BIT,z.NEAREST);Te.bindFramebuffer(z.READ_FRAMEBUFFER,null),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else if(me!==0||C.isRenderTargetTexture||oe.has(C)){const gt=oe.get(C),Wt=oe.get(Z);Te.bindFramebuffer(z.READ_FRAMEBUFFER,L),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,V);for(let yn=0;yn<We;yn++)ri?z.framebufferTextureLayer(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,gt.__webglTexture,me,ft+yn):z.framebufferTexture2D(z.READ_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,gt.__webglTexture,me),yi?z.framebufferTextureLayer(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,Wt.__webglTexture,He,Dt+yn):z.framebufferTexture2D(z.DRAW_FRAMEBUFFER,z.COLOR_ATTACHMENT0,z.TEXTURE_2D,Wt.__webglTexture,He),me!==0?z.blitFramebuffer(et,lt,et+Ze,lt+Oe,Je,pt,Je+Ze,pt+Oe,z.COLOR_BUFFER_BIT,z.NEAREST):yi?z.copyTexSubImage3D(Qe,He,Je,pt,Dt+yn,et,lt,Ze,Oe):z.copyTexSubImage2D(Qe,He,Je,pt,et,lt,Ze,Oe);Te.bindFramebuffer(z.READ_FRAMEBUFFER,null),Te.bindFramebuffer(z.DRAW_FRAMEBUFFER,null)}else yi?C.isDataTexture||C.isData3DTexture?z.texSubImage3D(Qe,He,Je,pt,Dt,Ze,Oe,We,wt,qt,Et.data):Z.isCompressedArrayTexture?z.compressedTexSubImage3D(Qe,He,Je,pt,Dt,Ze,Oe,We,wt,Et.data):z.texSubImage3D(Qe,He,Je,pt,Dt,Ze,Oe,We,wt,qt,Et):C.isDataTexture?z.texSubImage2D(z.TEXTURE_2D,He,Je,pt,Ze,Oe,wt,qt,Et.data):C.isCompressedTexture?z.compressedTexSubImage2D(z.TEXTURE_2D,He,Je,pt,Et.width,Et.height,wt,Et.data):z.texSubImage2D(z.TEXTURE_2D,He,Je,pt,Ze,Oe,wt,qt,Et);Te.pixelStorei(z.UNPACK_ROW_LENGTH,nn),Te.pixelStorei(z.UNPACK_IMAGE_HEIGHT,yt),Te.pixelStorei(z.UNPACK_SKIP_PIXELS,xi),Te.pixelStorei(z.UNPACK_SKIP_ROWS,Kt),Te.pixelStorei(z.UNPACK_SKIP_IMAGES,Js),He===0&&Z.generateMipmaps===!0&&Z.mipmapsAutoUpdate===!0&&z.generateMipmap(Qe),Te.unbindTexture()},this.initRenderTarget=function(C){oe.get(C).__webglFramebuffer===void 0&&Se.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?Se.setTextureCube(C,0):C.isData3DTexture?Se.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?Se.setTexture2DArray(C,0):Se.setTexture2D(C,0),Te.unbindTexture()},this.resetState=function(){Y=0,G=0,ae=null,Te.reset(),ke.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=mt._getDrawingBufferColorSpace(e),t.unpackColorSpace=mt._getUnpackColorSpace()}}const Ai={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class Ni{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const my=new vl(-1,1,1,-1,0,1);class gy extends tn{constructor(){super(),this.setAttribute("position",new bt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new bt([0,2,0,0,2,0],2))}}const vy=new gy;class oa{constructor(e){this._mesh=new Ae(vy,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,my)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}}class Ed extends Ni{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof zt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Fn.clone(e.uniforms),this.material=new zt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new oa(this.material)}render(e,t,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class eh extends Ni{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,i){const s=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let a,o;this.inverse?(a=0,o=1):(a=1,o=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(s.REPLACE,s.REPLACE,s.REPLACE),r.buffers.stencil.setFunc(s.ALWAYS,a,4294967295),r.buffers.stencil.setClear(o),r.buffers.stencil.setLocked(!0),e.setRenderTarget(i),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(s.EQUAL,1,4294967295),r.buffers.stencil.setOp(s.KEEP,s.KEEP,s.KEEP),r.buffers.stencil.setLocked(!0)}}class xy extends Ni{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}}class yy{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){const i=e.getSize(new Ue);this._width=i.width,this._height=i.height,t=new Yt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Gt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Ed(Ai),this.copyPass.material.blending=an,this.timer=new ym}swapBuffers(){const e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){const t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());const t=this.renderer.getRenderTarget();let i=!1;for(let s=0,r=this.passes.length;s<r;s++){const a=this.passes[s];if(a.enabled!==!1){if(a.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(s),a.render(this.renderer,this.writeBuffer,this.readBuffer,e,i),a.needsSwap){if(i){const o=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}eh!==void 0&&(a instanceof eh?i=!0:a instanceof xy&&(i=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){const t=this.renderer.getSize(new Ue);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;const i=this._width*this._pixelRatio,s=this._height*this._pixelRatio;this.renderTarget1.setSize(i,s),this.renderTarget2.setSize(i,s);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(i,s)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const Cr={defines:{PERSPECTIVE_CAMERA:1,SAMPLES:16,NORMAL_VECTOR_TYPE:1,SCREEN_SPACE_RADIUS:0,SCREEN_SPACE_RADIUS_SCALE:100,SCENE_CLIP_BOX:0},uniforms:{tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ue},cameraNear:{value:null},cameraFar:{value:null},cameraProjectionMatrix:{value:new St},cameraProjectionMatrixInverse:{value:new St},cameraWorldMatrix:{value:new St},radius:{value:.25},distanceExponent:{value:1},thickness:{value:1},distanceFallOff:{value:1},scale:{value:1},sceneBoxMin:{value:new J(-1,-1,-1)},sceneBoxMax:{value:new J(1,1,1)}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		varying vec2 vUv;
		uniform highp sampler2D tNormal;
		uniform highp sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform float cameraNear;
		uniform float cameraFar;
		uniform mat4 cameraProjectionMatrix;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform mat4 cameraWorldMatrix;
		uniform float radius;
		uniform float distanceExponent;
		uniform float thickness;
		uniform float distanceFallOff;
		uniform float scale;
		#if SCENE_CLIP_BOX == 1
			uniform vec3 sceneBoxMin;
			uniform vec3 sceneBoxMax;
		#endif

		#include <common>
		#include <packing>

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(vec3(ao), 1.)
		#endif

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		float getViewZ(const in float depth) {
			#if PERSPECTIVE_CAMERA == 1
				return perspectiveDepthToViewZ(depth, cameraNear, cameraFar);
			#else
				return orthographicDepthToViewZ(depth, cameraNear, cameraFar);
			#endif
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ? ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz : -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ? ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz : -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
			#if NORMAL_VECTOR_TYPE == 2
				return normalize(textureLod(tNormal, uv, 0.).rgb);
			#elif NORMAL_VECTOR_TYPE == 1
				return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
			#else
				return computeNormalFromDepth(uv);
			#endif
		}

		vec3 getSceneUvAndDepth(vec3 sampleViewPos) {
			vec4 sampleClipPos = cameraProjectionMatrix * vec4(sampleViewPos, 1.);
			vec2 sampleUv = sampleClipPos.xy / sampleClipPos.w * 0.5 + 0.5;
			float sampleSceneDepth = getDepth(sampleUv);
			return vec3(sampleUv, sampleSceneDepth);
		}

		void main() {
			float depth = getDepth(vUv.xy);

			#ifdef USE_REVERSED_DEPTH_BUFFER
				if (depth <= 0.0) {
					discard;
					return;
				}
			#else
				if (depth >= 1.0) {
					discard;
					return;
				}
			#endif
			
			vec3 viewPos = getViewPosition(vUv, depth);
			vec3 viewNormal = getViewNormal(vUv);

			float radiusToUse = radius;
			float distanceFalloffToUse = thickness;
			#if SCREEN_SPACE_RADIUS == 1
				float radiusScale = getViewPosition(vec2(0.5 + float(SCREEN_SPACE_RADIUS_SCALE) / resolution.x, 0.0), depth).x;
				radiusToUse *= radiusScale;
				distanceFalloffToUse *= radiusScale;
			#endif

			#if SCENE_CLIP_BOX == 1
				vec3 worldPos = (cameraWorldMatrix * vec4(viewPos, 1.0)).xyz;
				float boxDistance = length(max(vec3(0.0), max(sceneBoxMin - worldPos, worldPos - sceneBoxMax)));
				if (boxDistance > radiusToUse) {
					discard;
					return;
				}
			#endif

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
			vec3 randomVec = noiseTexel.xyz * 2.0 - 1.0;
			vec3 tangent = normalize(vec3(randomVec.xy, 0.));
			vec3 bitangent = vec3(-tangent.y, tangent.x, 0.);
			mat3 kernelMatrix = mat3(tangent, bitangent, vec3(0., 0., 1.));

			const int DIRECTIONS = SAMPLES < 30 ? 3 : 5;
			const int STEPS = (SAMPLES + DIRECTIONS - 1) / DIRECTIONS;
			float ao = 0.0;
			for (int i = 0; i < DIRECTIONS; ++i) {

				float angle = float(i) / float(DIRECTIONS) * PI;
				vec4 sampleDir = vec4(cos(angle), sin(angle), 0., 0.5 + 0.5 * noiseTexel.w);
				sampleDir.xyz = normalize(kernelMatrix * sampleDir.xyz);

				#if PERSPECTIVE_CAMERA == 1
					vec3 viewDir = normalize(-viewPos.xyz);
				#else
					vec3 viewDir = vec3(0., 0., 1.);
				#endif
				vec3 sliceBitangent = normalize(cross(sampleDir.xyz, viewDir));
				vec3 sliceTangent = cross(sliceBitangent, viewDir);
				vec3 normalInSlice = normalize(viewNormal - sliceBitangent * dot(viewNormal, sliceBitangent));

				vec3 tangentToNormalInSlice = cross(normalInSlice, sliceBitangent);
				vec2 cosHorizons = vec2(dot(viewDir, tangentToNormalInSlice), dot(viewDir, -tangentToNormalInSlice));

				for (int j = 0; j < STEPS; ++j) {
					vec3 sampleViewOffset = sampleDir.xyz * radiusToUse * sampleDir.w * pow(float(j + 1) / float(STEPS), distanceExponent);

					vec3 sampleSceneUvDepth = getSceneUvAndDepth(viewPos + sampleViewOffset);
					vec3 sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					vec3 viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.x += max(0., (sampleCosHorizon - cosHorizons.x) * mix(1., 2. / float(j + 2), distanceFallOff));
					}

					sampleSceneUvDepth = getSceneUvAndDepth(viewPos - sampleViewOffset);
					sampleSceneViewPos = getViewPosition(sampleSceneUvDepth.xy, sampleSceneUvDepth.z);
					viewDelta = sampleSceneViewPos - viewPos;
					if (abs(viewDelta.z) < thickness) {
						float sampleCosHorizon = dot(viewDir, normalize(viewDelta));
						cosHorizons.y += max(0., (sampleCosHorizon - cosHorizons.y) * mix(1., 2. / float(j + 2), distanceFallOff));
					}
				}

				vec2 sinHorizons = sqrt(1. - cosHorizons * cosHorizons);
				float nx = dot(normalInSlice, sliceTangent);
				float ny = dot(normalInSlice, viewDir);
				float nxb = 1. / 2. * (acos(cosHorizons.y) - acos(cosHorizons.x) + sinHorizons.x * cosHorizons.x - sinHorizons.y * cosHorizons.y);
				float nyb = 1. / 2. * (2. - cosHorizons.x * cosHorizons.x - cosHorizons.y * cosHorizons.y);
				float occlusion = nx * nxb + ny * nyb;
				ao += occlusion;
			}

			ao = clamp(ao / float(DIRECTIONS), 0., 1.);
		#if SCENE_CLIP_BOX == 1
			ao = mix(ao, 1., smoothstep(0., radiusToUse, boxDistance));
		#endif
			ao = pow(ao, scale);

			gl_FragColor = FRAGMENT_OUTPUT;
		}`},Pr={defines:{PERSPECTIVE_CAMERA:1},uniforms:{tDepth:{value:null},cameraNear:{value:null},cameraFar:{value:null}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform sampler2D tDepth;
		uniform float cameraNear;
		uniform float cameraFar;
		varying vec2 vUv;

		#include <packing>

		float getLinearDepth( const in vec2 screenPosition ) {
			#if PERSPECTIVE_CAMERA == 1
				float fragCoordZ = texture2D( tDepth, screenPosition ).x;
				float viewZ = perspectiveDepthToViewZ( fragCoordZ, cameraNear, cameraFar );
				return viewZToOrthographicDepth( viewZ, cameraNear, cameraFar );
			#else
				return texture2D( tDepth, screenPosition ).x;
			#endif
		}

		void main() {
			float depth = getLinearDepth( vUv );
			gl_FragColor = vec4( vec3( 1.0 - depth ), 1.0 );

		}`},Ya={uniforms:{tDiffuse:{value:null},intensity:{value:1}},vertexShader:`
		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`
		uniform float intensity;
		uniform sampler2D tDiffuse;
		varying vec2 vUv;

		void main() {
			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = vec4(mix(vec3(1.), texel.rgb, intensity), texel.a);
		}`};function My(n=5){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=Sy(e),i=t.length,s=new Uint8Array(i*4);for(let a=0;a<i;++a){const o=t[a],c=2*Math.PI*o/i,l=new J(Math.cos(c),Math.sin(c),0).normalize();s[a*4]=(l.x*.5+.5)*255,s[a*4+1]=(l.y*.5+.5)*255,s[a*4+2]=127,s[a*4+3]=255}const r=new ea(s,e,e);return r.wrapS=si,r.wrapT=si,r.needsUpdate=!0,r}function Sy(n){const e=Math.floor(n)%2===0?Math.floor(n)+1:Math.floor(n),t=e*e,i=Array(t).fill(0);let s=Math.floor(e/2),r=e-1;for(let a=1;a<=t;){if(s===-1&&r===e?(r=e-2,s=0):(r===e&&(r=0),s<0&&(s=e-1)),i[s*e+r]!==0){r-=2,s++;continue}else i[s*e+r]=a++;r++,s--}return i}const Lr={defines:{SAMPLES:16,SAMPLE_VECTORS:Ad(16,2,1),NORMAL_VECTOR_TYPE:1},uniforms:{tDiffuse:{value:null},tNormal:{value:null},tDepth:{value:null},tNoise:{value:null},resolution:{value:new Ue},cameraProjectionMatrixInverse:{value:new St},lumaPhi:{value:5},depthPhi:{value:5},normalPhi:{value:5},radius:{value:4},index:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {
			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
		}`,fragmentShader:`

		varying vec2 vUv;

		uniform sampler2D tDiffuse;
		uniform sampler2D tNormal;
		uniform sampler2D tDepth;
		uniform sampler2D tNoise;
		uniform vec2 resolution;
		uniform mat4 cameraProjectionMatrixInverse;
		uniform float lumaPhi;
		uniform float depthPhi;
		uniform float normalPhi;
		uniform float radius;
		uniform int index;

		#include <common>
		#include <packing>

		#ifndef SAMPLE_LUMINANCE
		#define SAMPLE_LUMINANCE dot(vec3(0.2125, 0.7154, 0.0721), a)
		#endif

		#ifndef FRAGMENT_OUTPUT
		#define FRAGMENT_OUTPUT vec4(denoised, 1.)
		#endif

		float getLuminance(const in vec3 a) {
			return SAMPLE_LUMINANCE;
		}

		const vec3 poissonDisk[SAMPLES] = SAMPLE_VECTORS;

		vec3 getViewPosition( const in vec2 screenPosition, const in float depth ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				vec4 clipSpacePosition = vec4( vec2( screenPosition ) * 2.0 - 1.0, depth, 1.0 );
			#else
				vec4 clipSpacePosition = vec4( vec3( screenPosition, depth ) * 2.0 - 1.0, 1.0 );
			#endif
			vec4 viewSpacePosition = cameraProjectionMatrixInverse * clipSpacePosition;
			return viewSpacePosition.xyz / viewSpacePosition.w;
		}

		float getDepth(const vec2 uv) {
			return textureLod(tDepth, uv.xy, 0.0).r;
		}

		float fetchDepth(const ivec2 uv) {
			return texelFetch(tDepth, uv.xy, 0).r;
		}

		vec3 computeNormalFromDepth(const vec2 uv) {
			vec2 size = vec2(textureSize(tDepth, 0));
			ivec2 p = ivec2(uv * size);
			float c0 = fetchDepth(p);
			float l2 = fetchDepth(p - ivec2(2, 0));
			float l1 = fetchDepth(p - ivec2(1, 0));
			float r1 = fetchDepth(p + ivec2(1, 0));
			float r2 = fetchDepth(p + ivec2(2, 0));
			float b2 = fetchDepth(p - ivec2(0, 2));
			float b1 = fetchDepth(p - ivec2(0, 1));
			float t1 = fetchDepth(p + ivec2(0, 1));
			float t2 = fetchDepth(p + ivec2(0, 2));
			float dl = abs((2.0 * l1 - l2) - c0);
			float dr = abs((2.0 * r1 - r2) - c0);
			float db = abs((2.0 * b1 - b2) - c0);
			float dt = abs((2.0 * t1 - t2) - c0);
			vec3 ce = getViewPosition(uv, c0).xyz;
			vec3 dpdx = (dl < dr) ?  ce - getViewPosition((uv - vec2(1.0 / size.x, 0.0)), l1).xyz
									: -ce + getViewPosition((uv + vec2(1.0 / size.x, 0.0)), r1).xyz;
			vec3 dpdy = (db < dt) ?  ce - getViewPosition((uv - vec2(0.0, 1.0 / size.y)), b1).xyz
									: -ce + getViewPosition((uv + vec2(0.0, 1.0 / size.y)), t1).xyz;
			return normalize(cross(dpdx, dpdy));
		}

		vec3 getViewNormal(const vec2 uv) {
		#if NORMAL_VECTOR_TYPE == 2
			return normalize(textureLod(tNormal, uv, 0.).rgb);
		#elif NORMAL_VECTOR_TYPE == 1
			return unpackRGBToNormal(textureLod(tNormal, uv, 0.).rgb);
		#else
			return computeNormalFromDepth(uv);
		#endif
		}

		void denoiseSample(in vec3 center, in vec3 viewNormal, in vec3 viewPos, in vec2 sampleUv, inout vec3 denoised, inout float totalWeight) {
			vec4 sampleTexel = textureLod(tDiffuse, sampleUv, 0.0);
			float sampleDepth = getDepth(sampleUv);
			vec3 sampleNormal = getViewNormal(sampleUv);
			vec3 neighborColor = sampleTexel.rgb;
			vec3 viewPosSample = getViewPosition(sampleUv, sampleDepth);

			float normalDiff = dot(viewNormal, sampleNormal);
			float normalSimilarity = pow(max(normalDiff, 0.), normalPhi);
			float lumaDiff = abs(getLuminance(neighborColor) - getLuminance(center));
			float lumaSimilarity = max(1.0 - lumaDiff / lumaPhi, 0.0);
			float depthDiff = abs(dot(viewPos - viewPosSample, viewNormal));
			float depthSimilarity = max(1. - depthDiff / depthPhi, 0.);
			float w = lumaSimilarity * depthSimilarity * normalSimilarity;

			denoised += w * neighborColor;
			totalWeight += w;
		}

		void main() {
			float depth = getDepth(vUv.xy);
			vec3 viewNormal = getViewNormal(vUv);
			if (depth == 1. || dot(viewNormal, viewNormal) == 0.) {
				discard;
				return;
			}
			vec4 texel = textureLod(tDiffuse, vUv, 0.0);
			vec3 center = texel.rgb;
			vec3 viewPos = getViewPosition(vUv, depth);

			vec2 noiseResolution = vec2(textureSize(tNoise, 0));
			vec2 noiseUv = vUv * resolution / noiseResolution;
			vec4 noiseTexel = textureLod(tNoise, noiseUv, 0.0);
      		vec2 noiseVec = vec2(sin(noiseTexel[index % 4] * 2. * PI), cos(noiseTexel[index % 4] * 2. * PI));
    		mat2 rotationMatrix = mat2(noiseVec.x, -noiseVec.y, noiseVec.x, noiseVec.y);

			float totalWeight = 1.0;
			vec3 denoised = texel.rgb;
			for (int i = 0; i < SAMPLES; i++) {
				vec3 sampleDir = poissonDisk[i];
				vec2 offset = rotationMatrix * (sampleDir.xy * (1. + sampleDir.z * (radius - 1.)) / resolution);
				vec2 sampleUv = vUv + offset;
				denoiseSample(center, viewNormal, viewPos, sampleUv, denoised, totalWeight);
			}

			if (totalWeight > 0.) {
				denoised /= totalWeight;
			}
			gl_FragColor = FRAGMENT_OUTPUT;
		}`};function Ad(n,e,t){const i=_y(n,e,t);let s="vec3[SAMPLES](";for(let r=0;r<n;r++){const a=i[r];s+=`vec3(${a.x}, ${a.y}, ${a.z})${r<n-1?",":")"}`}return s}function _y(n,e,t){const i=[];for(let s=0;s<n;s++){const r=2*Math.PI*e*s/n,a=Math.pow(s/(n-1),t);i.push(new J(Math.cos(r),Math.sin(r),a))}return i}class by{constructor(e=Math){this.grad3=[[1,1,0],[-1,1,0],[1,-1,0],[-1,-1,0],[1,0,1],[-1,0,1],[1,0,-1],[-1,0,-1],[0,1,1],[0,-1,1],[0,1,-1],[0,-1,-1]],this.grad4=[[0,1,1,1],[0,1,1,-1],[0,1,-1,1],[0,1,-1,-1],[0,-1,1,1],[0,-1,1,-1],[0,-1,-1,1],[0,-1,-1,-1],[1,0,1,1],[1,0,1,-1],[1,0,-1,1],[1,0,-1,-1],[-1,0,1,1],[-1,0,1,-1],[-1,0,-1,1],[-1,0,-1,-1],[1,1,0,1],[1,1,0,-1],[1,-1,0,1],[1,-1,0,-1],[-1,1,0,1],[-1,1,0,-1],[-1,-1,0,1],[-1,-1,0,-1],[1,1,1,0],[1,1,-1,0],[1,-1,1,0],[1,-1,-1,0],[-1,1,1,0],[-1,1,-1,0],[-1,-1,1,0],[-1,-1,-1,0]],this.p=[];for(let t=0;t<256;t++)this.p[t]=Math.floor(e.random()*256);this.perm=[];for(let t=0;t<512;t++)this.perm[t]=this.p[t&255];this.simplex=[[0,1,2,3],[0,1,3,2],[0,0,0,0],[0,2,3,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,3,0],[0,2,1,3],[0,0,0,0],[0,3,1,2],[0,3,2,1],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,3,2,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[1,2,0,3],[0,0,0,0],[1,3,0,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,3,0,1],[2,3,1,0],[1,0,2,3],[1,0,3,2],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,3,1],[0,0,0,0],[2,1,3,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[0,0,0,0],[2,0,1,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,0,1,2],[3,0,2,1],[0,0,0,0],[3,1,2,0],[2,1,0,3],[0,0,0,0],[0,0,0,0],[0,0,0,0],[3,1,0,2],[0,0,0,0],[3,2,0,1],[3,2,1,0]]}noise(e,t){let i,s,r;const a=.5*(Math.sqrt(3)-1),o=(e+t)*a,c=Math.floor(e+o),l=Math.floor(t+o),h=(3-Math.sqrt(3))/6,d=(c+l)*h,u=c-d,f=l-d,p=e-u,v=t-f;let m,g;p>v?(m=1,g=0):(m=0,g=1);const M=p-m+h,b=v-g+h,x=p-1+2*h,E=v-1+2*h,T=c&255,y=l&255,w=this.perm[T+this.perm[y]]%12,D=this.perm[T+m+this.perm[y+g]]%12,R=this.perm[T+1+this.perm[y+1]]%12;let P=.5-p*p-v*v;P<0?i=0:(P*=P,i=P*P*this._dot(this.grad3[w],p,v));let k=.5-M*M-b*b;k<0?s=0:(k*=k,s=k*k*this._dot(this.grad3[D],M,b));let N=.5-x*x-E*E;return N<0?r=0:(N*=N,r=N*N*this._dot(this.grad3[R],x,E)),70*(i+s+r)}noise3d(e,t,i){let s,r,a,o;const l=(e+t+i)*.3333333333333333,h=Math.floor(e+l),d=Math.floor(t+l),u=Math.floor(i+l),f=1/6,p=(h+d+u)*f,v=h-p,m=d-p,g=u-p,M=e-v,b=t-m,x=i-g;let E,T,y,w,D,R;M>=b?b>=x?(E=1,T=0,y=0,w=1,D=1,R=0):M>=x?(E=1,T=0,y=0,w=1,D=0,R=1):(E=0,T=0,y=1,w=1,D=0,R=1):b<x?(E=0,T=0,y=1,w=0,D=1,R=1):M<x?(E=0,T=1,y=0,w=0,D=1,R=1):(E=0,T=1,y=0,w=1,D=1,R=0);const P=M-E+f,k=b-T+f,N=x-y+f,L=M-w+2*f,V=b-D+2*f,Y=x-R+2*f,G=M-1+3*f,ae=b-1+3*f,$=x-1+3*f,se=h&255,q=d&255,ue=u&255,Pe=this.perm[se+this.perm[q+this.perm[ue]]]%12,O=this.perm[se+E+this.perm[q+T+this.perm[ue+y]]]%12,K=this.perm[se+w+this.perm[q+D+this.perm[ue+R]]]%12,de=this.perm[se+1+this.perm[q+1+this.perm[ue+1]]]%12;let be=.6-M*M-b*b-x*x;be<0?s=0:(be*=be,s=be*be*this._dot3(this.grad3[Pe],M,b,x));let H=.6-P*P-k*k-N*N;H<0?r=0:(H*=H,r=H*H*this._dot3(this.grad3[O],P,k,N));let F=.6-L*L-V*V-Y*Y;F<0?a=0:(F*=F,a=F*F*this._dot3(this.grad3[K],L,V,Y));let j=.6-G*G-ae*ae-$*$;return j<0?o=0:(j*=j,o=j*j*this._dot3(this.grad3[de],G,ae,$)),32*(s+r+a+o)}noise4d(e,t,i,s){const r=this.grad4,a=this.simplex,o=this.perm,c=(Math.sqrt(5)-1)/4,l=(5-Math.sqrt(5))/20;let h,d,u,f,p;const v=(e+t+i+s)*c,m=Math.floor(e+v),g=Math.floor(t+v),M=Math.floor(i+v),b=Math.floor(s+v),x=(m+g+M+b)*l,E=m-x,T=g-x,y=M-x,w=b-x,D=e-E,R=t-T,P=i-y,k=s-w,N=D>R?32:0,L=D>P?16:0,V=R>P?8:0,Y=D>k?4:0,G=R>k?2:0,ae=P>k?1:0,$=N+L+V+Y+G+ae,se=a[$][0]>=3?1:0,q=a[$][1]>=3?1:0,ue=a[$][2]>=3?1:0,Pe=a[$][3]>=3?1:0,O=a[$][0]>=2?1:0,K=a[$][1]>=2?1:0,de=a[$][2]>=2?1:0,be=a[$][3]>=2?1:0,H=a[$][0]>=1?1:0,F=a[$][1]>=1?1:0,j=a[$][2]>=1?1:0,re=a[$][3]>=1?1:0,Ie=D-se+l,ye=R-q+l,Q=P-ue+l,X=k-Pe+l,le=D-O+2*l,ve=R-K+2*l,xe=P-de+2*l,Be=k-be+2*l,we=D-H+3*l,Re=R-F+3*l,De=P-j+3*l,$e=k-re+3*l,z=D-1+4*l,tt=R-1+4*l,Ge=P-1+4*l,Ke=k-1+4*l,Te=m&255,_e=g&255,oe=M&255,Se=b&255,A=o[Te+o[_e+o[oe+o[Se]]]]%32,_=o[Te+se+o[_e+q+o[oe+ue+o[Se+Pe]]]]%32,U=o[Te+O+o[_e+K+o[oe+de+o[Se+be]]]]%32,ie=o[Te+H+o[_e+F+o[oe+j+o[Se+re]]]]%32,W=o[Te+1+o[_e+1+o[oe+1+o[Se+1]]]]%32;let te=.6-D*D-R*R-P*P-k*k;te<0?h=0:(te*=te,h=te*te*this._dot4(r[A],D,R,P,k));let ge=.6-Ie*Ie-ye*ye-Q*Q-X*X;ge<0?d=0:(ge*=ge,d=ge*ge*this._dot4(r[_],Ie,ye,Q,X));let ee=.6-le*le-ve*ve-xe*xe-Be*Be;ee<0?u=0:(ee*=ee,u=ee*ee*this._dot4(r[U],le,ve,xe,Be));let ne=.6-we*we-Re*Re-De*De-$e*$e;ne<0?f=0:(ne*=ne,f=ne*ne*this._dot4(r[ie],we,Re,De,$e));let Ee=.6-z*z-tt*tt-Ge*Ge-Ke*Ke;return Ee<0?p=0:(Ee*=Ee,p=Ee*Ee*this._dot4(r[W],z,tt,Ge,Ke)),27*(h+d+u+f+p)}_dot(e,t,i){return e[0]*t+e[1]*i}_dot3(e,t,i,s){return e[0]*t+e[1]*i+e[2]*s}_dot4(e,t,i,s,r){return e[0]*t+e[1]*i+e[2]*s+e[3]*r}}class bn extends Ni{constructor(e,t,i=512,s=512,r,a,o){super(),this.width=i,this.height=s,this.clear=!0,this.camera=t,this.scene=e,this.output=0,this._renderGBuffer=!0,this._visibilityCache=[],this.blendIntensity=1,this.pdRings=2,this.pdRadiusExponent=2,this.pdSamples=16,this.gtaoNoiseTexture=My(),this.pdNoiseTexture=this._generateNoise(),this.gtaoRenderTarget=new Yt(this.width,this.height,{type:Gt,depthBuffer:!1}),this.pdRenderTarget=this.gtaoRenderTarget.clone(),this.gtaoMaterial=new zt({defines:Object.assign({},Cr.defines),uniforms:Fn.clone(Cr.uniforms),vertexShader:Cr.vertexShader,fragmentShader:Cr.fragmentShader,blending:an,depthTest:!1,depthWrite:!1}),this.gtaoMaterial.defines.PERSPECTIVE_CAMERA=this.camera.isPerspectiveCamera?1:0,this.gtaoMaterial.uniforms.tNoise.value=this.gtaoNoiseTexture,this.gtaoMaterial.uniforms.resolution.value.set(this.width,this.height),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.normalMaterial=new dm,this.normalMaterial.blending=an,this.pdMaterial=new zt({defines:Object.assign({},Lr.defines),uniforms:Fn.clone(Lr.uniforms),vertexShader:Lr.vertexShader,fragmentShader:Lr.fragmentShader,depthTest:!1,depthWrite:!1}),this.pdMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.pdMaterial.uniforms.tNoise.value=this.pdNoiseTexture,this.pdMaterial.uniforms.resolution.value.set(this.width,this.height),this.pdMaterial.uniforms.lumaPhi.value=10,this.pdMaterial.uniforms.depthPhi.value=2,this.pdMaterial.uniforms.normalPhi.value=3,this.pdMaterial.uniforms.radius.value=8,this.depthRenderMaterial=new zt({defines:Object.assign({},Pr.defines),uniforms:Fn.clone(Pr.uniforms),vertexShader:Pr.vertexShader,fragmentShader:Pr.fragmentShader,blending:an}),this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this.copyMaterial=new zt({uniforms:Fn.clone(Ai.uniforms),vertexShader:Ai.vertexShader,fragmentShader:Ai.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blendSrc:ja,blendDst:Cs,blendEquation:Un,blendSrcAlpha:Qa,blendDstAlpha:Cs,blendEquationAlpha:Un}),this.blendMaterial=new zt({uniforms:Fn.clone(Ya.uniforms),vertexShader:Ya.vertexShader,fragmentShader:Ya.fragmentShader,transparent:!0,depthTest:!1,depthWrite:!1,blending:Ih,blendSrc:ja,blendDst:Cs,blendEquation:Un,blendSrcAlpha:Qa,blendDstAlpha:Cs,blendEquationAlpha:Un}),this._fsQuad=new oa(null),this._originalClearColor=new it,this.setGBuffer(r?r.depthTexture:void 0,r?r.normalTexture:void 0),a!==void 0&&this.updateGtaoMaterial(a),o!==void 0&&this.updatePdMaterial(o)}setSize(e,t){this.width=e,this.height=t,this.gtaoRenderTarget.setSize(e,t),this.normalRenderTarget&&this.normalRenderTarget.setSize(e,t),this.pdRenderTarget.setSize(e,t),this.gtaoMaterial.uniforms.resolution.value.set(e,t),this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.pdMaterial.uniforms.resolution.value.set(e,t),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse)}dispose(){this.gtaoNoiseTexture.dispose(),this.pdNoiseTexture.dispose(),this.normalRenderTarget&&this.normalRenderTarget.dispose(),this.gtaoRenderTarget.dispose(),this.pdRenderTarget.dispose(),this.normalMaterial.dispose(),this.pdMaterial.dispose(),this.copyMaterial.dispose(),this.depthRenderMaterial.dispose(),this._fsQuad.dispose()}get gtaoMap(){return this.pdRenderTarget.texture}setGBuffer(e,t){if(e!==void 0)this.depthTexture=e,this.normalTexture=t,this._renderGBuffer=!1;else{if(this.normalRenderTarget===void 0){const s=new Li;s.format=ei,s.type=Ci,this.normalRenderTarget=new Yt(this.width,this.height,{minFilter:Lt,magFilter:Lt,type:Gt,depthTexture:s})}this.depthTexture=this.normalRenderTarget.depthTexture,this.normalTexture=this.normalRenderTarget.texture,this._renderGBuffer=!0}const i=this.normalTexture?1:0;this.gtaoMaterial.defines.NORMAL_VECTOR_TYPE=i,this.gtaoMaterial.needsUpdate=!0,this.gtaoMaterial.uniforms.tNormal.value=this.normalTexture,this.gtaoMaterial.uniforms.tDepth.value=this.depthTexture,this.pdMaterial.defines.NORMAL_VECTOR_TYPE=i,this.pdMaterial.needsUpdate=!0,this.pdMaterial.uniforms.tNormal.value=this.normalTexture,this.pdMaterial.uniforms.tDepth.value=this.depthTexture,this.depthRenderMaterial.uniforms.tDepth.value=this.depthTexture}setSceneClipBox(e){e?(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX!==1,this.gtaoMaterial.defines.SCENE_CLIP_BOX=1,this.gtaoMaterial.uniforms.sceneBoxMin.value.copy(e.min),this.gtaoMaterial.uniforms.sceneBoxMax.value.copy(e.max)):(this.gtaoMaterial.needsUpdate=this.gtaoMaterial.defines.SCENE_CLIP_BOX===0,this.gtaoMaterial.defines.SCENE_CLIP_BOX=0)}updateGtaoMaterial(e){e.radius!==void 0&&(this.gtaoMaterial.uniforms.radius.value=e.radius),e.distanceExponent!==void 0&&(this.gtaoMaterial.uniforms.distanceExponent.value=e.distanceExponent),e.thickness!==void 0&&(this.gtaoMaterial.uniforms.thickness.value=e.thickness),e.distanceFallOff!==void 0&&(this.gtaoMaterial.uniforms.distanceFallOff.value=e.distanceFallOff,this.gtaoMaterial.needsUpdate=!0),e.scale!==void 0&&(this.gtaoMaterial.uniforms.scale.value=e.scale),e.samples!==void 0&&e.samples!==this.gtaoMaterial.defines.SAMPLES&&(this.gtaoMaterial.defines.SAMPLES=e.samples,this.gtaoMaterial.needsUpdate=!0),e.screenSpaceRadius!==void 0&&(e.screenSpaceRadius?1:0)!==this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS&&(this.gtaoMaterial.defines.SCREEN_SPACE_RADIUS=e.screenSpaceRadius?1:0,this.gtaoMaterial.needsUpdate=!0)}updatePdMaterial(e){let t=!1;e.lumaPhi!==void 0&&(this.pdMaterial.uniforms.lumaPhi.value=e.lumaPhi),e.depthPhi!==void 0&&(this.pdMaterial.uniforms.depthPhi.value=e.depthPhi),e.normalPhi!==void 0&&(this.pdMaterial.uniforms.normalPhi.value=e.normalPhi),e.radius!==void 0&&e.radius!==this.radius&&(this.pdMaterial.uniforms.radius.value=e.radius),e.radiusExponent!==void 0&&e.radiusExponent!==this.pdRadiusExponent&&(this.pdRadiusExponent=e.radiusExponent,t=!0),e.rings!==void 0&&e.rings!==this.pdRings&&(this.pdRings=e.rings,t=!0),e.samples!==void 0&&e.samples!==this.pdSamples&&(this.pdSamples=e.samples,t=!0),t&&(this.pdMaterial.defines.SAMPLES=this.pdSamples,this.pdMaterial.defines.SAMPLE_VECTORS=Ad(this.pdSamples,this.pdRings,this.pdRadiusExponent),this.pdMaterial.needsUpdate=!0)}render(e,t,i){switch(this._renderGBuffer&&(this._overrideVisibility(),this._renderOverride(e,this.normalMaterial,this.normalRenderTarget,7829503,1),this._restoreVisibility()),this.gtaoMaterial.uniforms.cameraNear.value=this.camera.near,this.gtaoMaterial.uniforms.cameraFar.value=this.camera.far,this.gtaoMaterial.uniforms.cameraProjectionMatrix.value.copy(this.camera.projectionMatrix),this.gtaoMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this.gtaoMaterial.uniforms.cameraWorldMatrix.value.copy(this.camera.matrixWorld),this._renderPass(e,this.gtaoMaterial,this.gtaoRenderTarget,16777215,1),this.pdMaterial.uniforms.cameraProjectionMatrixInverse.value.copy(this.camera.projectionMatrixInverse),this._renderPass(e,this.pdMaterial,this.pdRenderTarget,16777215,1),this.output){case bn.OUTPUT.Off:break;case bn.OUTPUT.Diffuse:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case bn.OUTPUT.AO:this.copyMaterial.uniforms.tDiffuse.value=this.gtaoRenderTarget.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case bn.OUTPUT.Denoise:this.copyMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case bn.OUTPUT.Depth:this.depthRenderMaterial.uniforms.cameraNear.value=this.camera.near,this.depthRenderMaterial.uniforms.cameraFar.value=this.camera.far,this._renderPass(e,this.depthRenderMaterial,this.renderToScreen?null:t);break;case bn.OUTPUT.Normal:this.copyMaterial.uniforms.tDiffuse.value=this.normalTexture||null,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t);break;case bn.OUTPUT.Default:this.copyMaterial.uniforms.tDiffuse.value=i.texture,this.copyMaterial.blending=an,this._renderPass(e,this.copyMaterial,this.renderToScreen?null:t),this.blendMaterial.uniforms.intensity.value=this.blendIntensity,this.blendMaterial.uniforms.tDiffuse.value=this.pdRenderTarget.texture,this._renderPass(e,this.blendMaterial,this.renderToScreen?null:t);break;default:console.warn("THREE.GTAOPass: Unknown output type.")}}_renderPass(e,t,i,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this._fsQuad.material=t,this._fsQuad.render(e),e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_renderOverride(e,t,i,s,r){e.getClearColor(this._originalClearColor);const a=e.getClearAlpha(),o=e.autoClear;e.setRenderTarget(i),e.autoClear=!1,s=t.clearColor||s,r=t.clearAlpha||r,s!=null&&(e.setClearColor(s),e.setClearAlpha(r||0),e.clear()),this.scene.overrideMaterial=t,e.render(this.scene,this.camera),this.scene.overrideMaterial=null,e.autoClear=o,e.setClearColor(this._originalClearColor),e.setClearAlpha(a)}_overrideVisibility(){const e=this.scene,t=this._visibilityCache;e.traverse(function(i){(i.isPoints||i.isLine||i.isLine2)&&i.visible&&(i.visible=!1,t.push(i))})}_restoreVisibility(){const e=this._visibilityCache;for(let t=0;t<e.length;t++)e[t].visible=!0;e.length=0}_generateNoise(e=64){const t=new by,i=e*e*4,s=new Uint8Array(i);for(let a=0;a<e;a++)for(let o=0;o<e;o++){const c=a,l=o;s[(a*e+o)*4]=(t.noise(c,l)*.5+.5)*255,s[(a*e+o)*4+1]=(t.noise(c+e,l)*.5+.5)*255,s[(a*e+o)*4+2]=(t.noise(c,l+e)*.5+.5)*255,s[(a*e+o)*4+3]=(t.noise(c+e,l+e)*.5+.5)*255}const r=new ea(s,e,e,Rn,hn);return r.wrapS=si,r.wrapT=si,r.needsUpdate=!0,r}}bn.OUTPUT={Off:-1,Default:0,Diffuse:1,Depth:2,Normal:3,AO:4,Denoise:5};const Dr={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class wy extends Ni{constructor(){super(),this.isOutputPass=!0,this.uniforms=Fn.clone(Dr.uniforms),this.material=new ud({name:Dr.name,uniforms:this.uniforms,vertexShader:Dr.vertexShader,fragmentShader:Dr.fragmentShader}),this._fsQuad=new oa(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},mt.getTransfer(this._outputColorSpace)===_t&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ko?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Zo?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Jo?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===jr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===jo?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===el?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Qo&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class Ty extends Ni{constructor(e,t,i=null,s=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=i,this.clearColor=s,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new it}render(e,t,i){const s=e.autoClear;e.autoClear=!1;let r,a;this.overrideMaterial!==null&&(a=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=a),e.autoClear=s}}const Ey={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new it(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class as extends Ni{constructor(e,t=1,i,s){super(),this.strength=t,this.radius=i,this.threshold=s,this.resolution=e!==void 0?new Ue(e.x,e.y):new Ue(256,256),this.clearColor=new it(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);this.renderTargetBright=new Yt(r,a,{type:Gt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const d=new Yt(r,a,{type:Gt,depthBuffer:!1});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);const u=new Yt(r,a,{type:Gt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+h,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),r=Math.round(r/2),a=Math.round(a/2)}const o=Ey;this.highPassUniforms=Fn.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=s,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new zt({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const c=[6,10,14,18,22];r=Math.round(this.resolution.x/2),a=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new Ue(1/r,1/a),r=Math.round(r/2),a=Math.round(a/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;const l=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=l,this.bloomTintColors=[new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1),new J(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=Fn.clone(Ai.uniforms),this.blendMaterial=new zt({uniforms:this.copyUniforms,vertexShader:Ai.vertexShader,fragmentShader:Ai.fragmentShader,premultipliedAlpha:!0,blending:Vr,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new it,this._oldClearAlpha=1,this._basic=new Ut,this._fsQuad=new oa(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let i=Math.round(e/2),s=Math.round(t/2);this.renderTargetBright.setSize(i,s);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(i,s),this.renderTargetsVertical[r].setSize(i,s),this.separableBlurMaterials[r].uniforms.invSize.value=new Ue(1/i,1/s),i=Math.round(i/2),s=Math.round(s/2)}render(e,t,i,s,r){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();const a=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let o=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[c].uniforms.direction.value=as.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=as.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),o=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(i),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=a}_getSeparableBlurMaterial(e){const t=[],i=e/3;for(let a=0;a<e;a++)t.push(.39894*Math.exp(-.5*a*a/(i*i))/i);const s=[],r=[];for(let a=1;a<e;a+=2){const o=t[a],c=a+1<e?t[a+1]:0,l=o+c;s.push((a*o+(a+1)*c)/l),r.push(l)}return new zt({defines:{KERNEL_PAIRS:s.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ue(.5,.5)},direction:{value:new Ue(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:s},gaussianWeights:{value:r}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new zt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}}as.BlurDirectionX=new Ue(1,0);as.BlurDirectionY=new Ue(0,1);const Ay={uniforms:{tDiffuse:{value:null},uSunScreen:{value:new Ue(.5,.72)},uSunVisible:{value:0},uSunColor:{value:new it(16769192)},uGodRayStrength:{value:.28},uFlareStrength:{value:.22},uSpeedFrac:{value:0},uNightMode:{value:0},uResolution:{value:new Ue(1280,720)}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform vec2 uSunScreen;
    uniform float uSunVisible;
    uniform vec3 uSunColor;
    uniform float uGodRayStrength;
    uniform float uFlareStrength;
    uniform float uSpeedFrac;
    uniform float uNightMode;
    uniform vec2 uResolution;
    varying vec2 vUv;

    float luma(vec3 c) {
      return dot(c, vec3(0.2126, 0.7152, 0.0722));
    }

    void main() {
      // Subtle radial edge chromatic dispersion at blistering turbo speeds
      vec2 toCenter = vUv - vec2(0.5);
      float edgeDist = dot(toCenter, toCenter);
      float ca = uSpeedFrac * 0.0028 * edgeDist;

      vec3 baseCol;
      if (ca > 0.00005) {
        vec2 dir = normalize(toCenter + vec2(1e-5)) * ca;
        baseCol.r = texture2D(tDiffuse, vUv + dir).r;
        baseCol.g = texture2D(tDiffuse, vUv).g;
        baseCol.b = texture2D(tDiffuse, vUv - dir).b;
      } else {
        baseCol = texture2D(tDiffuse, vUv).rgb;
      }

      // 1. 24-tap Screen-Space Volumetric Sun / Aurora / Lava God-Rays
      vec3 rays = vec3(0.0);
      if (uSunVisible > 0.01 && uGodRayStrength > 0.001) {
        vec2 delta = (vUv - uSunScreen) * (0.86 / 24.0);
        vec2 sampleUv = vUv;
        float illumDecay = 1.0;
        for (int i = 0; i < 24; i++) {
          sampleUv -= delta;
          vec3 s = texture2D(tDiffuse, clamp(sampleUv, 0.001, 0.999)).rgb;
          float bright = max(0.0, luma(s) - 0.62);
          rays += s * bright * illumDecay;
          illumDecay *= 0.935;
        }
        rays /= 24.0;
        float distFalloff = smoothstep(1.35, 0.0, length(vUv - uSunScreen));
        baseCol += rays * uSunColor * (uGodRayStrength * uSunVisible * (0.45 + 0.55 * distFalloff));
      }

      // 2. Horizontal Anamorphic Lens Streak on HDR highlights (headlights, Tokyo neon, turbo, explosions!)
      vec3 streak = vec3(0.0);
      float px = 1.0 / max(320.0, uResolution.x);
      for (int k = -5; k <= 5; k++) {
        float fk = float(k);
        float w = exp(-abs(fk) * 0.34);
        vec2 suv = vec2(clamp(vUv.x + fk * px * 5.2, 0.001, 0.999), vUv.y);
        vec3 s = texture2D(tDiffuse, suv).rgb;
        float hi = max(0.0, luma(s) - 0.96);
        streak += s * hi * w;
      }
      streak *= (0.042 * uFlareStrength * (1.0 + uNightMode * 0.65));
      baseCol += streak * vec3(0.82, 0.94, 1.18);

      // 3. Filmic cinema micro-vignette & rich color depth
      float vig = 1.0 - edgeDist * (0.28 + uNightMode * 0.14);
      baseCol *= clamp(vig, 0.72, 1.0);

      // Gentle HDR saturation pop so reflections & foliage look vivid
      float lum = luma(baseCol);
      baseCol = mix(vec3(lum), baseCol, 1.10);

      gl_FragColor = vec4(max(baseCol, vec3(0.0)), 1.0);
    }
  `};class Ry{constructor(e,t,i){I(this,"renderer");I(this,"scene");I(this,"camera");I(this,"composer",null);I(this,"renderPass",null);I(this,"gtaoPass",null);I(this,"bloomPass",null);I(this,"volumetricPass",null);I(this,"outputPass",null);I(this,"cubeRT",null);I(this,"cubeCam",null);I(this,"cubeTick",0);I(this,"lastW",0);I(this,"lastH",0);I(this,"initialized",!1);this.renderer=e,this.scene=t,this.camera=i}ensureInitialized(e,t){var i,s;if(!this.initialized){this.initialized=!0;const r=new Yt(e,t,{type:Gt,samples:4}),a=new yy(this.renderer,r);a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setSize(e,t);const o=new Ty(this.scene,this.camera);a.addPass(o);const c=new bn(this.scene,this.camera,e,t);c.output=bn.OUTPUT.Default,c.blendIntensity=.72,c.updateGtaoMaterial({radius:12.5,distanceExponent:1.4,thickness:6.5,scale:1.15,samples:16,distanceFallOff:.85}),c.updatePdMaterial({lumaPhi:10,depthPhi:2,normalPhi:3,radius:4,radiusExponent:2,rings:2,samples:12}),a.addPass(c);const l=new as(new Ue(e,t),.48,.62,.86);a.addPass(l);const h=new Ed(Ay);a.addPass(h);const d=new wy;a.addPass(d),this.composer=a,this.renderPass=o,this.gtaoPass=c,this.bloomPass=l,this.volumetricPass=h,this.outputPass=d,this.cubeRT=new sa(256,{type:Gt,generateMipmaps:!0,minFilter:jn}),this.cubeCam=new Zr(4,1600,this.cubeRT),this.lastW=e,this.lastH=t;return}if(this.composer&&(e!==this.lastW||t!==this.lastH)){this.lastW=e,this.lastH=t;const r=Math.min(window.devicePixelRatio||1,2);this.composer.setPixelRatio(r),this.composer.setSize(e,t),(i=this.gtaoPass)==null||i.setSize(e,t),(s=this.bloomPass)==null||s.setSize(e,t)}}updateLiveReflections(e,t,i=!1){if(!this.cubeCam||!this.cubeRT)return null;if(this.cubeTick++,!i&&this.cubeTick%2!==0)return this.cubeRT.texture;const s=t?t.visible:!1;t&&(t.visible=!1);const r=this.scene.fog;return this.cubeCam.position.copy(e),this.cubeCam.update(this.renderer,this.scene),this.scene.fog=r,t&&(t.visible=s),this.cubeRT.texture}getReflectionTexture(){var e;return((e=this.cubeRT)==null?void 0:e.texture)??null}render(e){if(this.ensureInitialized(e.width,e.height),!this.composer||!this.volumetricPass||!this.bloomPass)return;const t=e.sunWorldPos.clone().project(this.camera),i=t.z<1&&t.z>-1,s=t.x*.5+.5,r=t.y*.5+.5,a=i?Math.max(0,1-Math.max(0,Math.hypot(s-.5,r-.5)-.35)*1.15):0,o=this.volumetricPass.uniforms;o.uSunScreen.value.set(s,r),o.uSunVisible.value=a,o.uSunColor.value.setHex(e.sunColorHex),o.uGodRayStrength.value=e.nightMode?.34:.28,o.uFlareStrength.value=e.nightMode?.34:.22,o.uSpeedFrac.value=Math.max(0,Math.min(1,e.speedFrac)),o.uNightMode.value=e.nightMode?1:0,o.uResolution.value.set(e.width,e.height),this.bloomPass.strength=e.bloomStrength??(e.nightMode?.62:.42),this.bloomPass.threshold=e.nightMode?.78:.88,this.composer.render()}dispose(){var e,t,i,s,r,a;(e=this.composer)==null||e.dispose(),(t=this.gtaoPass)==null||t.dispose(),(i=this.bloomPass)==null||i.dispose(),(s=this.renderPass)==null||s.dispose(),(r=this.outputPass)==null||r.dispose(),(a=this.cubeRT)==null||a.dispose(),this.composer=null,this.renderPass=null,this.gtaoPass=null,this.bloomPass=null,this.volumetricPass=null,this.outputPass=null,this.cubeRT=null,this.cubeCam=null,this.initialized=!1}}const Ji=15.5,Jr=8;function fi(n,e){const t=n.nodes.length,i=n.def.biome,s=(r,a,o,c,l)=>{let h=r-a;h<-t*.5&&(h+=t),h>t*.5&&(h-=t);const d=Math.max(0,Math.min(1,h/Math.max(1,o))),u=Math.sin(d*Math.PI),f=n.nodes[(r+t)%t],p=st(i,f.x,f.y),v=c*(1-d)+l*d;return Math.max(v+u*Ji,p+u*14.5)};for(let r=0;r<n.bridges.length;r++){const a=n.bridges[r],o=a.startIdx-Jr,c=a.endIdx+Jr,l=c-o;if(l<=0)continue;let h=e-o;if(h<-t*.5&&(h+=t),h>t*.5&&(h-=t),h>=0&&h<=l){const d=n.nodes[(o+t)%t],u=n.nodes[(c+t)%t],f=st(i,d.x,d.y),p=st(i,u.x,u.y),v=s(e,o,l,f,p),m=s(e-1,o,l,f,p),g=s(e+1,o,l,f,p),M=n.nodes[(e-1+t)%t],b=n.nodes[(e+1+t)%t],x=Math.max(1,Math.hypot(b.x-M.x,b.y-M.y)),E=Math.atan2(g-m,x);return{height:v,pitch:E,onBridge:!0}}}return{height:0,pitch:0,onBridge:!1}}function Wo(n){switch(n){case"alpine":return{skyHex:5940971,zenithHex:2386116,horizonHex:16768941,fogHex:11195637,fogNear:300,fogFar:1180,sunHex:16770216,sunIntensity:2.85,sunDir:[340,76,-180],hemiSkyHex:10278143,hemiGroundHex:2711088,skirtHex:2916918,mountainHex:4942732,mountainSnowCap:!0,headlights:!1,exposure:1.08};case"forest":return{skyHex:7119564,zenithHex:3500963,horizonHex:16768946,fogHex:9943741,fogNear:260,fogFar:1050,sunHex:16766860,sunIntensity:2.75,sunDir:[320,70,175],hemiSkyHex:10277094,hemiGroundHex:1919523,skirtHex:2186281,mountainHex:2709819,mountainSnowCap:!1,headlights:!1,exposure:1.08};case"highland":return{skyHex:3492193,zenithHex:1845821,horizonHex:7111324,fogHex:4939896,fogNear:160,fogFar:620,sunHex:13690623,sunIntensity:1.75,sunDir:[-280,95,-160],hemiSkyHex:8099512,hemiGroundHex:2639150,skirtHex:2904628,mountainHex:3360601,mountainSnowCap:!1,headlights:!0,exposure:1.16};case"canyon":return{skyHex:15109703,zenithHex:4156840,horizonHex:16763776,fogHex:15115621,fogNear:290,fogFar:1140,sunHex:16763256,sunIntensity:3,sunDir:[350,62,-160],hemiSkyHex:16764820,hemiGroundHex:9061151,skirtHex:10902323,mountainHex:10045993,mountainSnowCap:!1,headlights:!1,exposure:1.04};case"monte":return{skyHex:1979737,zenithHex:924728,horizonHex:6918591,fogHex:3823226,fogNear:180,fogFar:680,sunHex:14216447,sunIntensity:1.95,sunDir:[-260,88,170],hemiSkyHex:8564185,hemiGroundHex:6059409,skirtHex:9284036,mountainHex:4941186,mountainSnowCap:!0,headlights:!0,exposure:1.18};case"rallycross":return{skyHex:5151718,zenithHex:2319551,horizonHex:16769202,fogHex:9750256,fogNear:300,fogFar:1180,sunHex:16769955,sunIntensity:2.85,sunDir:[-330,76,-170],hemiSkyHex:10278143,hemiGroundHex:2780211,skirtHex:3046712,mountainHex:4679810,mountainSnowCap:!1,headlights:!1,exposure:1.08};case"sakura":return{skyHex:13929656,zenithHex:3880312,horizonHex:16762585,fogHex:14262464,fogNear:250,fogFar:980,sunHex:16762040,sunIntensity:2.35,sunDir:[310,60,-180],hemiSkyHex:16764902,hemiGroundHex:3561789,skirtHex:3500868,mountainHex:5721466,mountainSnowCap:!0,headlights:!0,exposure:1.12};case"midnight":return{skyHex:725542,zenithHex:263954,horizonHex:1911635,fogHex:1055283,fogNear:155,fogFar:640,sunHex:8173823,sunIntensity:1.25,sunDir:[-220,110,-150],hemiSkyHex:3692696,hemiGroundHex:1383984,skirtHex:1186089,mountainHex:1582402,mountainSnowCap:!1,headlights:!0,exposure:1.24};case"aurora":return{skyHex:863038,zenithHex:463398,horizonHex:3926192,fogHex:1787732,fogNear:165,fogFar:680,sunHex:9370336,sunIntensity:1.5,sunDir:[240,92,-190],hemiSkyHex:4908738,hemiGroundHex:2902622,skirtHex:7906488,mountainHex:2377564,mountainSnowCap:!0,headlights:!0,exposure:1.22};case"sahara":return{skyHex:15768646,zenithHex:8211515,horizonHex:16769182,fogHex:15117671,fogNear:210,fogFar:860,sunHex:16765562,sunIntensity:3.15,sunDir:[360,54,150],hemiSkyHex:16767907,hemiGroundHex:10906158,skirtHex:13210187,mountainHex:11892278,mountainSnowCap:!1,headlights:!1,exposure:1.05};case"autumn":return{skyHex:6462164,zenithHex:2644638,horizonHex:16766110,fogHex:12759710,fogNear:280,fogFar:1120,sunHex:16764026,sunIntensity:2.8,sunDir:[330,68,175],hemiSkyHex:12244725,hemiGroundHex:7227167,skirtHex:8018984,mountainHex:7686710,mountainSnowCap:!1,headlights:!1,exposure:1.08};case"volcano":return{skyHex:3874594,zenithHex:1445655,horizonHex:16739116,fogHex:5187360,fogNear:165,fogFar:680,sunHex:16747594,sunIntensity:1.95,sunDir:[-260,74,-180],hemiSkyHex:9391682,hemiGroundHex:3873298,skirtHex:2827302,mountainHex:3549226,mountainSnowCap:!1,headlights:!0,exposure:1.2};case"nordic":return{skyHex:7517931,zenithHex:2977474,horizonHex:16773304,fogHex:11918066,fogNear:330,fogFar:1320,sunHex:16771235,sunIntensity:2.95,sunDir:[360,58,-190],hemiSkyHex:11919615,hemiGroundHex:3042102,skirtHex:3176508,mountainHex:3959640,mountainSnowCap:!1,headlights:!1,exposure:1.08};case"jungle":return{skyHex:2772806,zenithHex:1387303,horizonHex:6459262,fogHex:3957592,fogNear:150,fogFar:590,sunHex:12775645,sunIntensity:1.8,sunDir:[270,96,150],hemiSkyHex:7317654,hemiGroundHex:1589792,skirtHex:1527074,mountainHex:1918770,mountainSnowCap:!1,headlights:!0,exposure:1.16};case"mediterranean":return{skyHex:4037877,zenithHex:939709,horizonHex:14283519,fogHex:10148090,fogNear:340,fogFar:1360,sunHex:16774358,sunIntensity:3.2,sunDir:[-310,108,165],hemiSkyHex:11067647,hemiGroundHex:10260072,skirtHex:1210536,mountainHex:13156526,mountainSnowCap:!1,headlights:!1,exposure:1.05};case"glacier":return{skyHex:4549519,zenithHex:1848660,horizonHex:13428991,fogHex:9155796,fogNear:155,fogFar:610,sunHex:15135999,sunIntensity:2.15,sunDir:[-280,82,-165],hemiSkyHex:11918586,hemiGroundHex:7049909,skirtHex:10405859,mountainHex:6064557,mountainSnowCap:!0,headlights:!0,exposure:1.15}}}function th(n,e=!1){const t=new vt,i=new vt;t.add(i);const s=e?6483967:new it(n.hex).getHex(),r=e?14679295:new it(n.accentHex).getHex(),a=e?{transparent:!0,opacity:.42,depthWrite:!1}:{},o=new qe({color:s,roughness:e?.2:.24,metalness:e?.1:.34,...a}),c=new qe({color:r,roughness:.28,metalness:.2,...a}),l=new qe({color:e?2518394:1777707,roughness:.72,metalness:.28,...a}),h=new qe({color:e?9170687:12109012,roughness:.28,metalness:.82,...a}),d=new qe({color:e?10090239:16763938,emissive:e?0:5585664,emissiveIntensity:.45,roughness:.35,metalness:.35,...a}),u=new qe({color:e?10090239:1717332,roughness:.08,metalness:.72,...a}),f=new qe({color:e?2050388:1382431,roughness:.92,metalness:.05,...a}),p=new qe({color:e?10090239:15660026,roughness:.22,metalness:.75,...a}),v=new qe({color:16775116,emissive:16771476,emissiveIntensity:2,roughness:.1,...a}),m=new qe({color:16775116,emissive:16771476,emissiveIntensity:2,roughness:.1,...a}),g=new qe({color:11149336,emissive:16722463,emissiveIntensity:.55,roughness:.2,...a}),M=new qe({color:4344409,emissive:0,emissiveIntensity:0,roughness:.35,metalness:.85,...a}),b=new qe({color:12727332,emissive:0,emissiveIntensity:0,roughness:.4,metalness:.65,...a}),x=(W,te=i)=>{e||(W.castShadow=!0,W.receiveShadow=!0),te.add(W)},E=new Ae(new Xe(11.4,.9,4.4),l);E.position.set(0,1.65,0),x(E);const T=new Ae(new Xe(5.6,1.5,5.6),l);T.position.set(-.5,2.35,0),x(T);for(const W of[-3.15,3.15]){const te=new Ae(new Xe(4.4,.55,.85),o);te.position.set(-.3,1.65,W),x(te);const ge=new Ae(new Xe(3.2,.55,.95),o);ge.position.set(3.7,3.05,W),x(ge);const ee=new Ae(new Xe(3.2,.55,.95),o);ee.position.set(-3.7,3.05,W),x(ee)}const y=new Ae(new Xe(5.4,1.85,5.4),o);y.position.set(-.65,4.05,0),x(y);const w=new Ae(new Xe(5.45,.2,1.85),c);w.position.set(-.65,5.02,0),x(w);const D=new Ae(new Xe(1.9,.55,1.5),c);D.position.set(.1,5.2,0),x(D);for(const W of[-2.4,2.4]){const te=new Ae(new Nt(.16,.16,2.2,6),c);te.position.set(-.6,3.7,W),x(te)}const R=new Ae(new Xe(1.85,1.45,4.9),u);R.position.set(2.05,3.85,0),R.rotation.z=-.52,x(R);const P=new Ae(new Xe(1.5,1.35,4.8),u);P.position.set(-3.45,3.85,0),P.rotation.z=.45,x(P);const k=new Ae(new Xe(4.3,1.15,5.52),u);k.position.set(-.65,4.05,0),x(k);const N=new vt;N.position.set(3.9,2.3,0),i.add(N);for(const W of[-2.65,2.65]){const te=new Ae(new Xe(3.8,1.35,1.2),o);te.position.set(.1,.1,W),x(te,N)}const L=new Ae(new Xe(.65,1.25,4.4),l);L.position.set(1.75,0,0),x(L,N);const V=new Ae(new Xe(2.4,1.15,2.5),h);V.position.set(0,.05,0),x(V,N);for(const W of[-.72,.72]){const te=new Ae(new Xe(2.1,.35,.65),b);te.position.set(0,.72,W),x(te,N)}const Y=new Ae(new Nt(.45,.45,.7,8),h);Y.rotation.x=Math.PI*.5,Y.position.set(1.1,.45,.65),x(Y,N);const G=new Xe(.48,.72,1.25),ae=new Ae(G,v);ae.position.set(2.15,.12,-2.05),N.add(ae);const $=new Ae(new Xe(.46,.52,.68),v);$.position.set(2.2,.05,-.82),N.add($);const se=new Ae(G,m);se.position.set(2.15,.12,2.05),N.add(se);const q=new Ae(new Xe(.46,.52,.68),m);q.position.set(2.2,.05,.82),N.add(q);const ue=new vt;ue.position.set(1.9,3.12,0),i.add(ue);const Pe=new Ae(new Xe(4.15,.28,4.9),o);Pe.position.set(2.05,.05,0),x(Pe,ue);const O=new Ae(new Xe(4.2,.32,1.85),c);O.position.set(2.05,.09,0),x(O,ue);const K=new Ae(new Xe(1.15,.25,1.4),l);K.position.set(2.1,.24,0),x(K,ue);const de=new vt;de.position.set(6.05,1.55,0),i.add(de);const be=new Ae(new Xe(1.15,1.15,6.75),l);x(be,de);const H=new Ae(new Xe(.65,.45,4.2),h);H.position.set(.42,-.35,0),x(H,de);const F=new Ae(new Xe(.35,.28,6.4),c);F.position.set(.48,.32,0),x(F,de);const j=new vt;j.position.set(-4.35,2.35,0),i.add(j);const re=new Ae(new Xe(3.4,1.45,6.5),o);x(re,j);const Ie=new Ae(new Xe(3.45,.24,1.85),c);Ie.position.set(0,.78,0),x(Ie,j);for(const W of[-2.1,2.1]){const te=new Ae(new Xe(.42,.65,1.42),g);te.position.set(-1.75,.15,W),j.add(te)}const ye=new Nt(.32,.36,1.2,8);ye.rotateZ(Math.PI*.5);for(const W of[-1.45,1.45]){const te=new Ae(ye,M);te.position.set(-1.85,-.58,W),j.add(te)}const Q=new vt;Q.position.set(-6.15,1.45,0),i.add(Q);const X=new Ae(new Xe(.95,1.05,6.65),l);x(X,Q);const le=new Xe(.22,.95,1.35);for(const W of[-2.75,2.75]){const te=new Ae(le,c);te.position.set(-.22,-.45,W),x(te,Q)}const ve=new vt;ve.position.set(-5.65,3.25,0),i.add(ve);const xe=new Ae(new Xe(1.55,.36,6.8),c);xe.position.set(-.1,.95,0),xe.rotation.z=.15,x(xe,ve);const Be=new Xe(1.7,.9,.22);for(const W of[-3.35,3.35]){const te=new Ae(Be,o);te.position.set(-.1,.95,W),x(te,ve)}const we=new Xe(.55,1.15,.38);for(const W of[-2.35,2.35]){const te=new Ae(we,l);te.position.set(.05,.38,W),x(te,ve)}const Re=W=>{const te=new vt;te.position.set(1.85,2.45,W*3.32),i.add(te);const ge=new Ae(new Xe(4.45,1.45,.36),o);ge.position.set(-2.22,0,0),x(ge,te);const ee=new Ae(new Xe(4.3,.28,.42),c);ee.position.set(-2.22,-.1,0),x(ee,te);const ne=new Ae(new Xe(.55,.42,.72),l);return ne.position.set(-.45,.85,W*.38),x(ne,te),te},De=Re(-1),$e=Re(1),z=new Bn(8.2,30,8,1,!0);z.rotateZ(Math.PI*.5);const tt=new Ut({color:16774333,transparent:!0,opacity:.13,depthWrite:!1,blending:Vr,side:Tn}),Ge=new Ae(z,tt);Ge.position.set(21,2.3,0),Ge.visible=!1,i.add(Ge);const Ke=new Nt(1.42,1.42,1.32,12);Ke.rotateX(Math.PI*.5);const Te=new Nt(.74,.74,1.38,8);Te.rotateX(Math.PI*.5);const _e=new Nt(.36,.36,1.5,8),oe=new Nt(.18,.18,1.85,6),Se=new Xe(.55,.24,2.35),A=[],_=[],U=[],ie=[{x:3.7,z:-3.72,front:!0},{x:3.7,z:3.72,front:!0},{x:-3.7,z:-3.72,front:!1},{x:-3.7,z:3.72,front:!1}];for(const W of ie){const te=new vt;te.position.set(W.x,1.42,W.z);const ge=new Ae(Ke,f),ee=new Ae(Te,p);e||(ge.castShadow=!0,ge.receiveShadow=!0),ge.add(ee),te.add(ge),t.add(te);const ne=Math.sign(W.z),Ee=new Ae(_e,d);Ee.position.set(W.x,2.25,W.z-ne*.72),Ee.rotation.x=ne*.22,t.add(Ee);const B=new Ae(oe,h);B.position.set(W.x,2.25,W.z-ne*.72),B.rotation.x=ne*.22,t.add(B);const he=new Ae(Se,l);he.position.set(W.x,1.48,ne*2.35),t.add(he),A.push({pivot:te,tire:ge,spring:Ee,strut:B,wishbone:he,baseX:W.x,baseZ:W.z,isFront:W.front}),_.push(ge),W.front&&U.push(te)}return{root:t,body:i,frontNoseGroup:N,rearTailGroup:j,frontBumperGroup:de,rearBumperGroup:Q,hoodPivot:ue,spoilerGroup:ve,leftDoorPivot:De,rightDoorPivot:$e,wheelAssemblies:A,wheels:_,frontWheelPivots:U,leftHeadlightMat:v,rightHeadlightMat:m,brakeLightMat:g,exhaustMat:M,engineGlowMat:b,headlightBeam:Ge}}function Cy(){const n=new vt,e=new qe({color:15088690,roughness:.35,metalness:.3}),t=new qe({color:16119802,roughness:.35,metalness:.25}),i=new Ae(new Xe(1,1,1),e);i.castShadow=!0,i.receiveShadow=!0,n.add(i);const s=new Ae(new Xe(1,1,1),t);return s.castShadow=!0,n.add(s),{root:n,mainMesh:i,trimMesh:s,mainMat:e,trimMat:t}}function cn(n,e,t=1337){let i=n*374761393+e*668265263+t*1442695041|0;return i=(i^i>>>13)*1274126177,((i^i>>>16)>>>0)/4294967296}function Py(n){const e=document.createElement("canvas");e.width=ze,e.height=Ye;const t=e.getContext("2d"),i=t.createImageData(ze,Ye),s=document.createElement("canvas");s.width=ze,s.height=Ye;const r=s.getContext("2d"),a=r.createImageData(ze,Ye),o=document.createElement("canvas");o.width=ze,o.height=Ye;const c=o.getContext("2d"),l=c.createImageData(ze,Ye),h=i.data,d=a.data,u=l.data;for(let p=0;p<Ye;p++)for(let v=0;v<ze;v++){const m=n.groundSurface[p*ze+v],g=cn(v,p,83),M=(p*ze+v)*4,b=p;let x=232,E=0,T=135+Math.round((g-.5)*32);switch(m){case S.Water:{const y=(v*2+b*3)%14<2?14:0;x=18+y,E=118,T=68+y*2;break}case S.WetTarmac:{const y=Math.sin(v*.11+b*.08)+Math.cos(v*.07-b*.12)>.35;x=y?34:78,E=y?72:28,T=112+Math.round((g-.5)*18);break}case S.Snow:{const y=g>.62;x=y?42:165,E=y?58:8,T=y?110:148+Math.round((g-.5)*26);break}case S.Mud:{const y=Math.sin(v*.14+b*.09)+Math.cos(v*.08-b*.16)>.95;x=y?52:215,E=y?56:0,T=y?80:142+Math.round((g-.5)*48);break}case S.Oil:{x=14,E=145,T=96;break}case S.Tarmac:{x=158+Math.round((g-.5)*24),E=12,T=118+Math.round((g-.5)*16);break}case S.Gravel:{x=228+Math.round((g-.5)*20),E=0,T=132+Math.round((g-.5)*62);break}default:{x=236,E=0,T=154+Math.round((g-.5)*34);break}}h[M]=h[M+1]=h[M+2]=Math.max(0,Math.min(255,x)),h[M+3]=255,d[M]=d[M+1]=d[M+2]=Math.max(0,Math.min(255,E)),d[M+3]=255,u[M]=u[M+1]=u[M+2]=Math.max(0,Math.min(255,T)),u[M+3]=255}t.putImageData(i,0,0),r.putImageData(a,0,0),c.putImageData(l,0,0);const f=p=>{const v=new ta(p);return v.magFilter=Lt,v.minFilter=$t,v};return{roughTex:f(e),metalTex:f(s),bumpTex:f(o)}}function In(n,e,t,i,s,r,a,o=1){const c=a.r*o,l=a.g*o,h=a.b*o;n.push(t[0],t[1],t[2],i[0],i[1],i[2],s[0],s[1],s[2],t[0],t[1],t[2],s[0],s[1],s[2],r[0],r[1],r[2]);for(let d=0;d<6;d++)e.push(c,l,h)}function Ly(n){const e=n.nodes,t=e.length,i=2,s=Math.floor(t/i),[r,a]=n.def.biome==="forest"?[10907454,8212522]:n.def.biome==="highland"?[9608358,7371397]:[15088690,15922682],o=new it(r),c=new it(a),l=[],h=[];for(const p of[-1,1]){const v=[];for(let m=0;m<s;m++){const g=m*i%t,M=e[g],b=fi(n,g),x=b.onBridge,E=M.halfWidth+(x?.4:1),T=E+2.4,y=M.x+M.nx*p*E,w=M.y+M.ny*p*E,D=M.x+M.nx*p*T,R=M.y+M.ny*p*T;let P=!0;if(!x){const L=Math.max(0,Math.min(ze-1,Math.round((y+D)*.5))),V=Math.max(0,Math.min(Ye-1,Math.round((w+R)*.5)));n.groundSurface[V*ze+L]!==S.Wall&&(P=!1)}const k=x?3.2:2.6,N=x?b.height:st(n.def.biome,(y+D)*.5,(w+R)*.5);v.push({valid:P,ix:y,iz:w,ox:D,oz:R,yBot:x?N-.6:N-1.5,yTop:N+k})}for(let m=0;m<s;m++){const g=v[m],M=v[(m+1)%s];if(!g.valid||!M.valid)continue;const b=e[m*i%t],x=M.ix-g.ix,E=M.iz-g.iz;x*b.tx+E*b.ty<.5&&(M.ix=g.ix,M.iz=g.iz,M.ox=g.ox,M.oz=g.oz)}for(let m=0;m<s;m++){const g=v[m],M=v[(m+1)%s];if(!g.valid||!M.valid||Math.hypot(M.ix-g.ix,M.iz-g.iz)<.05)continue;const b=(m&1)===0?o:c,x=[g.ix,g.yBot,g.iz],E=[g.ix,g.yTop,g.iz],T=[g.ox,g.yBot,g.oz],y=[g.ox,g.yTop,g.oz],w=[M.ix,M.yBot,M.iz],D=[M.ix,M.yTop,M.iz],R=[M.ox,M.yBot,M.oz],P=[M.ox,M.yTop,M.oz];p===1?(In(l,h,E,y,P,D,b,1),In(l,h,x,E,D,w,b,.88),In(l,h,R,P,y,T,b,.72)):(In(l,h,y,E,D,P,b,1),In(l,h,w,D,E,x,b,.88),In(l,h,T,y,P,R,b,.72));const k=v[(m-1+s)%s],N=v[(m+2)%s];k.valid||(p===1?In(l,h,T,y,E,x,b,.8):In(l,h,x,E,y,T,b,.8)),N.valid||(p===1?In(l,h,w,D,P,R,b,.8):In(l,h,R,P,D,w,b,.8))}}const d=new tn;d.setAttribute("position",new bt(l,3)),d.setAttribute("color",new bt(h,3)),d.computeVertexNormals();const u=new qe({vertexColors:!0,roughness:.65,metalness:.08,flatShading:!0}),f=new Ae(d,u);return f.castShadow=!0,f.receiveShadow=!0,{mesh:f,geo:d,mat:u}}function Dy(n,e,t){if(n.bridges.length===0)return;const i=n.nodes,s=i.length,r=o=>{const c=document.createElement("canvas");c.width=64,c.height=64;const l=c.getContext("2d");if(o)for(let d=0;d<64;d++){const u=d%8===0,f=d>>3&1;for(let p=0;p<64;p++){const v=(cn(p,d,42)-.5)*18,m=u?72:(f?156:138)+v,g=u?46:(f?104:90)+v*.7,M=u?24:(f?58:48)+v*.5;l.fillStyle=`rgb(${Math.round(m)},${Math.round(g)},${Math.round(M)})`,l.fillRect(p,d,1,1)}}else for(let d=0;d<64;d++)for(let u=0;u<64;u++){const f=(cn(u,d,77)-.5)*14,p=Math.abs(u-32)<2&&d%16<9,v=u<3||u>=61;l.fillStyle=p?"#dfd598":v?"#d4dce8":`rgb(${Math.round(52+f)},${Math.round(55+f)},${Math.round(64+f)})`,l.fillRect(u,d,1,1)}const h=new ta(c);return h.wrapS=si,h.wrapT=si,h.magFilter=Lt,h.minFilter=$t,h.colorSpace=jt,h},a=new qe({color:6050634,roughness:.85,metalness:.05});t.push(a);for(const o of n.bridges){const c=o.startIdx-Jr,l=o.endIdx+Jr,h=o.style==="wood",d=r(h),u=new qe({map:d,roughness:h?.82:.55,metalness:h?.04:.12}),f=new qe({color:h?7029538:6120821,roughness:.8,metalness:.08,flatShading:!0});t.push(d,u,f);const p=[],v=[],m=[],g=1.6;let M=0;for(let y=c;y<l;y++){const w=(y+s)%s,D=(y+1+s)%s,R=i[w],P=i[D],k=fi(n,w).height+.06,N=fi(n,D).height+.06,L=R.halfWidth+1,V=P.halfWidth+1,Y=[R.x-R.nx*L,k,R.y-R.ny*L],G=[R.x+R.nx*L,k,R.y+R.ny*L],ae=[P.x-P.nx*V,N,P.y-P.ny*V],$=[P.x+P.nx*V,N,P.y+P.ny*V],se=Math.hypot(P.x-R.x,P.y-R.y),q=M+se/24;p.push(Y[0],Y[1],Y[2],ae[0],ae[1],ae[2],$[0],$[1],$[2],Y[0],Y[1],Y[2],$[0],$[1],$[2],G[0],G[1],G[2]),v.push(0,M,0,q,1,q,0,M,1,q,1,M),M=q;const ue=[Y[0],k-g,Y[2]],Pe=[G[0],k-g,G[2]],O=[ae[0],N-g,ae[2]],K=[$[0],N-g,$[2]];if(m.push(ue[0],ue[1],ue[2],Pe[0],Pe[1],Pe[2],K[0],K[1],K[2],ue[0],ue[1],ue[2],K[0],K[1],K[2],O[0],O[1],O[2]),m.push(ue[0],ue[1],ue[2],O[0],O[1],O[2],ae[0],ae[1],ae[2],ue[0],ue[1],ue[2],ae[0],ae[1],ae[2],Y[0],Y[1],Y[2]),m.push(K[0],K[1],K[2],Pe[0],Pe[1],Pe[2],G[0],G[1],G[2],K[0],K[1],K[2],G[0],G[1],G[2],$[0],$[1],$[2]),y-c===7||l-y===8)for(const de of[-1,1]){const be=R.x+R.nx*de*(R.halfWidth-1.5),H=R.y+R.ny*de*(R.halfWidth-1.5),F=st(n.def.biome,be,H)-2,j=Math.max(3,k-g-F),re=new Xe(3.2,j,3.2),Ie=new Ae(re,a);Ie.position.set(be,F+j*.5,H),Ie.castShadow=!0,Ie.receiveShadow=!0,e.add(Ie),t.push(re)}}const b=new tn;b.setAttribute("position",new bt(p,3)),b.setAttribute("uv",new bt(v,2)),b.computeVertexNormals();const x=new Ae(b,u);x.castShadow=!0,x.receiveShadow=!0,e.add(x),t.push(b);const E=new tn;E.setAttribute("position",new bt(m,3)),E.computeVertexNormals();const T=new Ae(E,f);T.castShadow=!0,T.receiveShadow=!0,e.add(T),t.push(E)}}function Iy(n){const e=new vt,t=[],i=Wo(n.def.biome),s=document.createElement("canvas");s.width=ze,s.height=Ye;const r=s.getContext("2d");r.imageSmoothingEnabled=!1,r.drawImage(n.groundCanvas,0,0);const a=new ta(s);a.magFilter=Lt,a.minFilter=$t,a.colorSpace=jt,t.push(a);const{roughTex:o,metalTex:c,bumpTex:l}=Py(n);t.push(o,c,l);const h=new is(ze,Ye,160,100);h.rotateX(-Math.PI*.5);const d=h.attributes.position,u=ze*.5,f=Ye*.5;for(let U=0;U<d.count;U++){const ie=d.getX(U)+u,W=d.getZ(U)+f;let te=st(n.def.biome,ie,W);for(let ge=0;ge<n.roadBumps.length;ge++){const ee=n.roadBumps[ge],ne=ie-ee.x,Ee=W-ee.y,B=ne*ne+Ee*Ee,he=ee.radius*1.15;if(B<he*he){const ce=1-Math.sqrt(B)/he,Le=ce*ce*(3-2*ce);ee.kind==="pothole"?te-=Le*1.15*ee.severity:ee.kind==="bump"&&(te+=Le*1.35*ee.severity)}}d.setY(U,te)}d.needsUpdate=!0,h.computeVertexNormals();const p=new qe({map:a,roughnessMap:o,roughness:1,metalnessMap:c,metalness:1,bumpMap:l,bumpScale:.95,envMapIntensity:1.65}),v=new Ae(h,p);if(v.position.set(u,0,f),v.castShadow=!0,v.receiveShadow=!0,e.add(v),t.push(h,p),n.roadBumps.length>0){const U=new qe({color:n.def.biome==="highland"?1715264:1840915,roughness:n.def.biome==="highland"?.18:.92,metalness:n.def.biome==="highland"?.45:.02,flatShading:!0}),ie=new qe({color:n.def.biome==="monte"?14543863:n.def.biome==="canyon"?12088390:n.def.biome==="alpine"?8089958:10255186,roughness:.88,metalness:.04,flatShading:!0}),W=new qe({color:n.def.biome==="monte"?13426928:10912598,roughness:.9,metalness:.02,flatShading:!0}),te=new Nt(.65,1,1,7),ge=new Nt(.92,.72,.32,7),ee=new Xe(1.8,.55,1);t.push(U,ie,W,te,ge,ee);for(const ne of n.roadBumps){const Ee=Math.atan2(ne.ty,ne.tx),B=Ns(n.def.biome,ne.x,ne.y,Ee),he=new vt;if(he.position.set(ne.x,B.height,ne.y),he.rotation.order="YXZ",he.rotation.y=-Ee,he.rotation.z=Math.atan(B.forwardSlope),he.rotation.x=-Math.atan(B.rightSlope),ne.kind==="pothole"){const ce=new Ae(ge,U);ce.scale.set(ne.radius*.9,.75,ne.radius*.72),ce.position.y=-.06,ce.receiveShadow=!0,he.add(ce)}else if(ne.kind==="bump"){const ce=new Ae(te,ie),Le=.36+ne.severity*.34;ce.scale.set(ne.radius*.68,Le,ne.radius*.88),ce.position.y=Le*.22,ce.castShadow=!0,ce.receiveShadow=!0,he.add(ce)}else{const ce=ne.radius*1.45;for(let Le=-2;Le<=2;Le++){const Ce=new Ae(ee,W);Ce.scale.set(.85,.45+ne.severity*.22,ce),Ce.position.set(Le*5.2,.08,0),Ce.castShadow=!0,Ce.receiveShadow=!0,he.add(Ce)}}e.add(he)}}const m=new qe({color:i.skirtHex,roughness:.94,metalness:0});t.push(m);const g=1600,M=(U,ie,W,te,ge,ee)=>{const ne=new is(ie-U,te-W,ge,ee);ne.rotateX(-Math.PI*.5);const Ee=(U+ie)*.5,B=(W+te)*.5,he=ne.attributes.position;for(let Le=0;Le<he.count;Le++){const Ce=he.getX(Le)+Ee,ke=he.getZ(Le)+B;he.setY(Le,st(n.def.biome,Ce,ke))}he.needsUpdate=!0,ne.computeVertexNormals();const ce=new Ae(ne,m);ce.position.set(Ee,0,B),ce.receiveShadow=!0,e.add(ce),t.push(ne)};M(0,ze,-g,0,160,10),M(0,ze,Ye,Ye+g,160,10),M(-g,0,0,Ye,10,100),M(ze,ze+g,0,Ye,10,100),M(-g,0,-g,0,10,10),M(ze,ze+g,-g,0,10,10),M(-g,0,Ye,Ye+g,10,10),M(ze,ze+g,Ye,Ye+g,10,10);const b=new ii(38,14,14),x=new Ut({color:16775388,fog:!1}),E=new Ae(b,x);E.position.set(ze*.5+i.sunDir[0]*2.9,i.sunDir[1]*2.4,Ye*.5+i.sunDir[2]*2.9),e.add(E);const T=new ii(72,12,12),y=new Ut({color:i.sunHex,transparent:!0,opacity:.25,fog:!1,depthWrite:!1}),w=new Ae(T,y);w.position.copy(E.position),e.add(w),t.push(b,x,T,y);const D=new qe({color:i.mountainHex,roughness:.88,metalness:.04,flatShading:!0}),R=new qe({color:15792383,roughness:.35,metalness:.1,flatShading:!0});t.push(D,R);const P=38;for(let U=0;U<P;U++){const ie=U/P*Math.PI*2,W=940+cn(U,7,19)*240,te=110+cn(U,13,23)*85,ge=140+cn(U,29,31)*165,ee=new Bn(te,ge,5),ne=new Ae(ee,D);if(ne.position.set(ze*.5+Math.cos(ie)*W,ge*.45-2,Ye*.5+Math.sin(ie)*W),ne.rotation.y=cn(U,41,43)*Math.PI,e.add(ne),t.push(ee),i.mountainSnowCap){const Ee=new Bn(te*.36,ge*.36,5),B=new Ae(Ee,R);B.position.y=ge*.33,ne.add(B),t.push(Ee)}}const k=Ly(n);e.add(k.mesh),t.push(k.geo,k.mat),Dy(n,e,t);const N=new qe({color:11892027,roughness:.78,metalness:.05}),L=new qe({color:16769618,emissive:6704384,emissiveIntensity:.4,roughness:.4});t.push(N,L);for(const U of n.ramps){const ie=Math.atan2(U.ty,U.tx),W=Ns(n.def.biome,U.x,U.y,ie),te=new vt;te.position.set(U.x,W.height-.45,U.y),te.rotation.order="YXZ",te.rotation.y=-ie,te.rotation.z=Math.atan(W.forwardSlope),te.rotation.x=-Math.atan(W.rightSlope);const ge=new ad;ge.moveTo(-U.halfLen,0),ge.lineTo(U.halfLen,0),ge.lineTo(U.halfLen,5.2),ge.closePath();const ee=new pl(ge,{depth:U.halfWidth*2,bevelEnabled:!1});ee.translate(0,0,-U.halfWidth);const ne=new Ae(ee,N);ne.castShadow=!0,ne.receiveShadow=!0,te.add(ne),t.push(ee);const Ee=Math.atan2(5.2,U.halfLen*2);for(const ce of[-U.halfLen*.4,0,U.halfLen*.45]){const Le=new Xe(2.6,.25,U.halfWidth*1.45),Ce=new Ae(Le,L),ke=(ce+U.halfLen)/(U.halfLen*2);Ce.position.set(ce,ke*5.2+.14,0),Ce.rotation.z=Ee,te.add(Ce),t.push(Le)}const B=new Xe(1.4,.35,U.halfWidth*2.02),he=new Ae(B,L);he.position.set(U.halfLen-.5,5.25,0),te.add(he),t.push(B),e.add(te)}const V=n.startNode,Y=st(n.def.biome,V.x,V.y),G=new vt;G.position.set(V.x,Y-.5,V.y),G.rotation.y=-Math.atan2(V.ty,V.tx);const ae=new qe({color:2239552,roughness:.45,metalness:.45}),$=new qe({color:14235689,roughness:.42,metalness:.15}),se=new qe({color:16766287,roughness:.3,metalness:.35});t.push(ae,$,se);const q=V.halfWidth+4.5,ue=new Xe(3,20,3);for(const U of[-q,q]){const ie=new Ae(ue,ae);ie.position.set(0,6.2,U),ie.castShadow=!0,ie.receiveShadow=!0,G.add(ie)}const Pe=new Xe(3.4,4.2,q*2+3.5),O=new Ae(Pe,$);O.position.set(0,14.2,0),O.castShadow=!0,G.add(O);const K=new Xe(3.6,.7,q*2+3.6),de=new Ae(K,se);de.position.set(0,16.2,0),G.add(de),t.push(ue,Pe,K);const be=[],H=new Xe(.8,2,2);t.push(H);for(let U=0;U<3;U++){const ie=new qe({color:2896965,emissive:0,emissiveIntensity:2.2,roughness:.2});be.push(ie),t.push(ie);const W=new Ae(H,ie);W.position.set(-1.9,14.2,(U-1)*4.5),G.add(W)}e.add(G);const F=n.nodes,j=F.length,re=new qe({color:2502205,roughness:.5,metalness:.4}),Ie=new qe({color:16766287,emissive:6046720,emissiveIntensity:.45,roughness:.35}),ye=new qe({color:16731195,emissive:6033672,emissiveIntensity:.45,roughness:.35});t.push(re,Ie,ye);let Q=-24;for(let U=0;U<j;U+=6){const ie=F[U];if(!ie.bridge&&Math.abs(ie.curvature)>.32&&U-Q>=20){const W=ie.curvature>0?-1:1,te=ie.x+ie.nx*W*(ie.halfWidth+9.5),ge=ie.y+ie.ny*W*(ie.halfWidth+9.5),ee=Math.round(te),ne=Math.round(ge);if(ee>12&&ee<ze-12&&ne>12&&ne<Ye-12&&n.groundSurface[ne*ze+ee]===S.Wall){const Ee=new vt,B=st(n.def.biome,te,ge);Ee.position.set(te,B-.6,ge),Ee.rotation.y=-Math.atan2(ie.ty,ie.tx);const he=new Xe(.9,6.2,.9),ce=new Ae(he,re);ce.position.y=3.1,ce.castShadow=!0,Ee.add(ce);const Le=new Xe(8.2,3.2,1),Ce=new Ae(Le,ie.curvature<0?Ie:ye);Ce.position.y=6.2,Ce.castShadow=!0,Ee.add(Ce),e.add(Ee),t.push(he,Le),Q=U}}}const X=n.def.biome,le=new qe({color:X==="nordic"?14276302:X==="midnight"?1976635:6044706,roughness:X==="midnight"?.35:.92,metalness:X==="midnight"?.65:0}),ve=new qe({color:X==="monte"||X==="aurora"?2383442:X==="forest"||X==="jungle"?1468711:X==="sakura"?16752324:X==="mediterranean"?4943413:X==="glacier"?2846346:2721079,roughness:.84,metalness:0,flatShading:!0}),xe=new qe({color:X==="sakura"?16762590:X==="autumn"?14235678:X==="aurora"?8322272:X==="glacier"?11068671:15135999,roughness:X==="glacier"||X==="aurora"?.32:.78,metalness:X==="glacier"?.12:.02,emissive:X==="aurora"?1331780:0,emissiveIntensity:X==="aurora"?.45:0,flatShading:!0}),Be=new qe({color:X==="autumn"?16347926:X==="jungle"?2267460:16436245,roughness:.82,metalness:0,flatShading:!0}),we=new qe({color:X==="autumn"?16436245:16757575,roughness:.8,metalness:0,flatShading:!0}),Re=new qe({color:X==="sahara"?13933652:X==="volcano"?2827562:X==="mediterranean"?15262940:X==="glacier"?10149887:11888957,roughness:X==="glacier"?.22:.88,metalness:X==="glacier"?.18:.04,flatShading:!0}),De=new qe({color:X==="volcano"?16733457:2282478,emissive:X==="volcano"?16729344:2282478,emissiveIntensity:X==="volcano"?1.45:2.1,roughness:.2}),$e=new qe({color:16007006,emissive:16007006,emissiveIntensity:2,roughness:.2});t.push(le,ve,xe,Be,we,Re,De,$e);const z=new Nt(1.3,1.8,5.5,6),tt=new Bn(6.5,13,6),Ge=new Bn(4.8,9.5,6),Ke=new na(6.2,0),Te=new Xe(1.5,16,1.5),_e=new Xe(4.5,1.2,1.4);t.push(z,tt,Ge,Ke,Te,_e);for(let U=20;U<Ye-16;U+=28)for(let ie=20;ie<ze-16;ie+=28){const W=ie+(cn(ie,U,301)-.5)*14,te=U+(cn(ie,U,307)-.5)*14;if(W<12||W>=ze-12||te<12||te>=Ye-12)continue;let ge=999;for(let ee=0;ee<j;ee+=4){const ne=Math.hypot(W-F[ee].x,te-F[ee].y)-F[ee].halfWidth;ne<ge&&(ge=ne)}if(ge>18&&cn(ie,U,313)>.38){const ee=.85+cn(ie,U,317)*.65,ne=st(X,W,te),Ee=cn(ie,U,331);if(X==="midnight"){const B=new vt;B.position.set(W,ne-.5,te),B.scale.setScalar(ee);const he=new Ae(Te,le);he.position.y=8,he.castShadow=!0,B.add(he);const ce=new Ae(_e,Ee<.5?De:$e);ce.position.y=15.5,B.add(ce),e.add(B)}else if(X==="canyon"||X==="sahara"||X==="volcano"){const B=X==="volcano"&&Ee>.72,he=new Ae(Ke,B?De:Re);he.position.set(W,ne+2.2*ee,te),he.scale.set(ee*1.15,ee*(X==="volcano"?1.25:.85),ee),he.rotation.set(cn(ie,U,11),cn(ie,U,17),0),he.castShadow=!0,he.receiveShadow=!0,e.add(he)}else if((X==="glacier"||X==="mediterranean")&&Ee>.58){const B=new Ae(X==="glacier"?tt:Ke,Re);B.position.set(W,ne+(X==="glacier"?6:2.2)*ee,te),B.scale.set(ee*1,ee*(X==="glacier"?1.45:.9),ee),B.castShadow=!0,B.receiveShadow=!0,e.add(B)}else{const B=new vt;B.position.set(W,ne-.9,te),B.scale.setScalar(ee);const he=new Ae(z,le);he.position.y=2.7,he.castShadow=!0,B.add(he);let ce=ve,Le=ve;X==="monte"||X==="aurora"||X==="glacier"?Le=xe:X==="sakura"?(ce=ve,Le=xe):X==="autumn"?(ce=Ee<.34?xe:Ee<.68?Be:we,Le=Ee<.5?Be:we):X==="jungle"&&(Le=Be);const Ce=new Ae(tt,ce);Ce.position.y=10.2,Ce.castShadow=!0,Ce.receiveShadow=!0,B.add(Ce);const ke=new Ae(Ge,Le);ke.position.y=16.5,ke.castShadow=!0,B.add(ke),e.add(B)}}}const oe=[],Se=new Xe(2,3.2,2),A=new Xe(1.5,1.5,1.5),_=new qe({color:16766384,roughness:.7});t.push(Se,A,_);for(const U of n.spectators){const ie=new qe({color:new it(U.color).getHex(),roughness:.7});t.push(ie);const W=new Ae(Se,ie),te=st(n.def.biome,U.x,U.y)+1.5;W.position.set(U.x,te,U.y),W.castShadow=!0;const ge=new Ae(A,_);ge.position.y=2.3,ge.castShadow=!0,W.add(ge),e.add(W),oe.push({mesh:W,baseY:te,phase:U.phase})}return{group:e,groundTexCanvas:s,groundTexCtx:r,groundTexture:a,gantryLights:be,spectatorMeshes:oe,disposables:t}}function ky(){const n=new vt,e=new qe({color:16765243,emissive:7227136,emissiveIntensity:.55,roughness:.16,metalness:.88}),t=new Ae(new Xe(6.8,1.4,1.8),e);t.castShadow=!0,n.add(t);for(const i of[-3.6,3.6]){const s=new Ae(new Xe(2.2,1.6,3.6),e);s.position.x=i,s.castShadow=!0,n.add(s)}return n}function Ny(){const n=new vt,e=new qe({color:15911244,roughness:.3,metalness:.25}),t=new qe({color:14235689,roughness:.3,metalness:.25}),i=new qe({color:8180991,roughness:.1,metalness:.7}),s=new qe({color:2238518,roughness:.5,metalness:.4}),r=new Ae(new Xe(11,5.5,6),e);r.castShadow=!0,n.add(r);const a=new Ae(new Xe(11.2,1.8,6.2),t);n.add(a);const o=new Ae(new Xe(3.5,3.2,5.2),i);o.position.set(4.5,.5,0),n.add(o);const c=new Ae(new Xe(9.5,1.8,1.8),t);c.position.set(-9.5,.8,0),c.castShadow=!0,n.add(c);const l=new Ae(new Xe(2,4.5,.9),e);l.position.set(-13.8,2.2,0),n.add(l);const h=new vt;h.position.y=3.8;const d=new Ae(new Xe(22,.35,1.2),s),u=new Ae(new Xe(1.2,.35,22),s);d.castShadow=!0,u.castShadow=!0,h.add(d,u),n.add(h);const f=new qe({color:13687012,roughness:.4,metalness:.7}),p=new Ae(new Nt(.28,.28,12.5,6),f);return p.position.y=-7.2,n.add(p),{root:n,rotor:h}}function Uy(){const n=new vt,e=[],t=[{y:2,r:3.5,col:10382147},{y:6,r:5.2,col:12223574},{y:10.5,r:7.2,col:14066806},{y:15.5,r:9.5,col:15517598}];for(const i of t){const s=new qe({color:i.col,roughness:.92,transparent:!0,opacity:.86}),r=new Ae(new Nt(i.r*1.15,i.r*.8,4.2,8),s);r.position.y=i.y,r.castShadow=!0,n.add(r),e.push(r)}return{root:n,rings:e}}function Fy(){const n=new vt,e=new qe({color:1974827,roughness:.85}),t=new qe({color:16734751,roughness:.45,emissive:3870464}),i=new qe({color:16054527,roughness:.25,emissive:2237998}),s=new Ae(new Xe(3.4,.55,3.4),e);s.position.y=.28,s.castShadow=!0,n.add(s);const r=new Ae(new Bn(1.35,3.8,6),t);r.position.y=2.2,r.castShadow=!0,n.add(r);const a=new Ae(new Nt(.68,.96,.95,6),i);return a.position.y=2.2,n.add(a),n}function By(){const n=new vt,e=new qe({color:14923842,roughness:.94,flatShading:!0}),t=new qe({color:7029792,roughness:.9}),i=new Ae(new Xe(6.8,3.8,4.6),e);i.position.y=1.9,i.castShadow=!0,i.receiveShadow=!0,n.add(i);for(const s of[-1.8,1.8]){const r=new Ae(new Xe(.45,3.92,4.72),t);r.position.set(s,1.9,0),n.add(r)}return n}function Oy(){const n=new vt,e=new qe({color:3718648,emissive:1920728,emissiveIntensity:.65,roughness:.15,metalness:.25,transparent:!0,opacity:.78}),t=new Ae(new Xe(5.6,5.6,5.6),e);t.castShadow=!0,n.add(t);const i=new Ut({color:16774557}),s=new Ae(new ia(2.3,0),i);n.add(s);const r=new Ut({color:16020150,transparent:!0,opacity:.72}),a=new Ae(new ss(4.4,.32,8,20),r);return a.rotation.x=Math.PI*.5,n.add(a),{root:n,outer:t,core:s,ring:a}}function Hy(){const n=new vt,e=new Ut({color:2282478,transparent:!0,opacity:.88}),t=new Ae(new ss(5.8,.55,8,24),e);t.rotation.x=Math.PI*.5,t.position.y=-1.2,t.visible=!1,n.add(t);const i=new Ut({color:3718648,transparent:!0,opacity:.28,side:Tn}),s=new Ae(new Nt(4.2,6.2,10.5,14,1,!0),i);s.position.y=-6.2,s.visible=!1,n.add(s);const r=new qe({color:6809849,emissive:440020,emissiveIntensity:.75,roughness:.1,metalness:.1,transparent:!0,opacity:.34}),a=new Ae(new ii(7.6,16,12),r);a.scale.set(1.22,.72,.85),a.position.y=2,a.visible=!1,n.add(a);const o=new Ut({color:16436245,transparent:!0,opacity:.42,wireframe:!0}),c=new Ae(new ml(7.5,1),o);c.scale.set(1.25,.78,.86),c.position.y=2.2,c.visible=!1,n.add(c);const l=new qe({color:12248829,emissive:3718648,emissiveIntensity:.5,roughness:.08,transparent:!0,opacity:.48,flatShading:!0}),h=new Ae(new na(6.8,0),l);return h.scale.set(1.3,.7,.88),h.position.y=2,h.visible=!1,n.add(h),{root:n,hoverRing:t,hoverBeam:s,shieldDome:a,starShell:c,iceShell:h}}function zy(){const n=new vt,e=new qe({color:1117724,emissive:3018853,emissiveIntensity:.45,roughness:.08,metalness:.75}),t=new Ae(new Nt(11.5,12.2,.35,16),e);t.position.y=.2,t.scale.set(1.15,1,.88),t.visible=!1,n.add(t);const i=new vt,s=new Ae(new Nt(3.8,4.6,1.8,10),new qe({color:2040880,roughness:.5,metalness:.7}));s.position.y=.9,s.castShadow=!0,i.add(s);const r=new Ae(new ii(1.5,10,8),new Ut({color:16726832}));r.position.y=2.1,i.add(r);const a=new Ae(new ss(6.5,.22,6,20),new Ut({color:16734751,transparent:!0,opacity:.65}));a.rotation.x=Math.PI*.5,a.position.y=.25,i.add(a),i.visible=!1,n.add(i);const o=new vt,c=new Ae(new Nt(1.4,1.5,7.6,10),new qe({color:16723232,emissive:8391680,roughness:.25,metalness:.4}));c.rotation.z=-Math.PI*.5,c.castShadow=!0,o.add(c);const l=new Ae(new Bn(1.42,3.2,10),new qe({color:16317180,roughness:.2}));l.rotation.z=-Math.PI*.5,l.position.x=5.4,o.add(l);const h=new Ae(new Bn(1.25,3.8,8),new Ut({color:16436245}));h.rotation.z=Math.PI*.5,h.position.x=-5.4,o.add(h),o.visible=!1,n.add(o);const d=new qe({color:8246268,emissive:165063,emissiveIntensity:.85,roughness:.12,transparent:!0,opacity:.84}),u=new Ae(new ia(4.8,0),d);u.scale.set(1.2,.55,2.1),u.visible=!1,n.add(u);const f=new Ut({color:16020150,transparent:!0,opacity:.85}),p=new Ae(new ss(1,.12,8,32),f);return p.rotation.x=Math.PI*.5,p.visible=!1,n.add(p),{root:n,oilMesh:t,mineGroup:i,mineLight:r,rocketGroup:o,iceWaveMesh:u,shockRing:p}}function Xo(n,e,t){let i=e-n;for(;i>Math.PI;)i-=Math.PI*2;for(;i<-Math.PI;)i+=Math.PI*2;return n+i*t}function Es(n,e){return{x:n.prevX+(n.x-n.prevX)*e,y:n.prevY+(n.y-n.prevY)*e,z:n.prevZ+(n.z-n.prevZ)*e,angle:Xo(n.prevAngle,n.angle,e)}}const Ir=420,kr=160;class Gy{constructor(e){I(this,"renderer");I(this,"pmrem");I(this,"envRenderTarget",null);I(this,"scene");I(this,"cam1");I(this,"cam2");I(this,"sunLight");I(this,"hemiLight");I(this,"headlight1");I(this,"headlight2");I(this,"sparkLight");I(this,"rtxUnderglowLight");I(this,"rtxTailLight");I(this,"rtx");I(this,"rtxEnabled",!1);I(this,"rtxProbePos",new J);I(this,"rtxSunWorldPos",new J);I(this,"currentTrackId","");I(this,"trackAssets",null);I(this,"carRigs",[]);I(this,"carAuras",[]);I(this,"ghostRig");I(this,"wrenchMeshes",[]);I(this,"powerUpBoxMeshes",[]);I(this,"powerUpHazardMeshes",[]);I(this,"coneMeshes",[]);I(this,"hayMeshes",[]);I(this,"debrisMeshes",[]);I(this,"heliMeshes",[]);I(this,"tornadoMesh");I(this,"particleInst");I(this,"smokeInst");I(this,"dummy",new Vt);I(this,"tempCol",new it);I(this,"projVec",new J);I(this,"projectedNameplates",[]);I(this,"weatherInst");I(this,"weatherSeeds",[]);I(this,"chaseState",[{angle:0,backDist:28,camHeight:16,carY:0,prevSpeed:0,surge:0,initialized:!1},{angle:0,backDist:28,camHeight:16,carY:0,prevSpeed:0,surge:0,initialized:!1}]);I(this,"overviewBlend",0);I(this,"zoomTarget",0);I(this,"droneTime",0);I(this,"droneInitialized",!1);I(this,"dronePos",new J);I(this,"droneLook",new J);I(this,"freeDroneInitialized",!1);I(this,"freeDronePos",new J(ze*.5,110,Ye*.65));I(this,"freeDroneVel",new J);I(this,"freeDroneYaw",-Math.PI*.5);I(this,"freeDronePitch",-.38);I(this,"freeDroneBank",0);I(this,"lastSpectatorTelemetry",{x:ze*.5,altitudeM:28,z:Ye*.65,speedKmh:0,yawDeg:0,atPerimeter:!1,autoPilot:!1,trackCarId:-1,nearestCarDist:999,nearestCarSpeed:0});I(this,"decalTick",0);this.renderer=new py({canvas:e,antialias:!0,alpha:!1,powerPreference:"high-performance"}),this.renderer.outputColorSpace=jt,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=Dh,this.renderer.toneMapping=jr,this.renderer.toneMappingExposure=1.1,this.pmrem=new Xs(this.renderer),this.pmrem.compileEquirectangularShader(),this.scene=new dc,this.cam1=new pn(54,Pt/(wn-Xt),1,3800),this.cam2=new pn(54,Pt*.5/(wn-Xt),1,3800),this.hemiLight=new pm(11196671,2911028,.72),this.scene.add(this.hemiLight),this.sunLight=new vm(16771248,2.8),this.sunLight.position.set(ze*.5+340,76,Ye*.5-180),this.sunLight.target.position.set(ze*.5,0,Ye*.5),this.sunLight.castShadow=!0,this.sunLight.shadow.mapSize.width=2048,this.sunLight.shadow.mapSize.height=2048,this.sunLight.shadow.camera.near=20,this.sunLight.shadow.camera.far=1100,this.sunLight.shadow.camera.left=-240,this.sunLight.shadow.camera.right=240,this.sunLight.shadow.camera.top=240,this.sunLight.shadow.camera.bottom=-240,this.sunLight.shadow.bias=-45e-5,this.sunLight.shadow.normalBias=.28,this.scene.add(this.sunLight),this.scene.add(this.sunLight.target),this.headlight1=new ws(16773570,0,88,1.45),this.scene.add(this.headlight1),this.headlight2=new ws(16773570,0,88,1.45),this.scene.add(this.headlight2),this.sparkLight=new ws(16751931,0,62,1.5),this.scene.add(this.sparkLight),this.rtxUnderglowLight=new ws(2282478,0,56,1.6),this.scene.add(this.rtxUnderglowLight),this.rtxTailLight=new ws(16722474,0,46,1.6),this.scene.add(this.rtxTailLight),this.rtx=new Ry(this.renderer,this.scene,this.cam1);for(let c=0;c<vn.length;c++){const l=th(vn[c],!1);l.root.visible=!1,this.scene.add(l.root),this.carRigs.push(l)}this.ghostRig=th(vn[1],!0),this.ghostRig.root.visible=!1,this.scene.add(this.ghostRig.root);for(let c=0;c<6;c++){const l=ky();l.visible=!1,this.scene.add(l),this.wrenchMeshes.push(l)}for(let c=0;c<60;c++){const l=Fy();l.visible=!1,this.scene.add(l),this.coneMeshes.push(l)}for(let c=0;c<24;c++){const l=By();l.visible=!1,this.scene.add(l),this.hayMeshes.push(l)}for(let c=0;c<28;c++){const l=Cy();l.root.visible=!1,this.scene.add(l.root),this.debrisMeshes.push(l)}for(let c=0;c<4;c++){const l=Ny();l.root.visible=!1,this.scene.add(l.root),this.heliMeshes.push(l);const h=Hy();h.root.visible=!1,this.scene.add(h.root),this.carAuras.push(h)}for(let c=0;c<12;c++){const l=Oy();l.root.visible=!1,this.scene.add(l.root),this.powerUpBoxMeshes.push(l)}for(let c=0;c<24;c++){const l=zy();l.root.visible=!1,this.scene.add(l.root),this.powerUpHazardMeshes.push(l)}this.tornadoMesh=Uy(),this.tornadoMesh.root.visible=!1,this.scene.add(this.tornadoMesh.root);const t=new Xe(1,1,1),i=new Ut({color:16777215,transparent:!0,opacity:.88});this.particleInst=new Ha(t,i,Ir),this.particleInst.instanceMatrix.setUsage(va),this.particleInst.frustumCulled=!1,this.scene.add(this.particleInst);const s=new Xe(1,1,1),r=new Ut({color:16777215,transparent:!0,opacity:.3,depthWrite:!1});this.smokeInst=new Ha(s,r,Ir),this.smokeInst.instanceMatrix.setUsage(va),this.smokeInst.frustumCulled=!1,this.scene.add(this.smokeInst);const a=new Xe(.45,1,.45),o=new Ut({color:14217471,transparent:!0,opacity:.72});this.weatherInst=new Ha(a,o,kr),this.weatherInst.instanceMatrix.setUsage(va),this.weatherInst.frustumCulled=!1,this.weatherInst.visible=!1,this.scene.add(this.weatherInst);for(let c=0;c<kr;c++)this.weatherSeeds.push({ox:(Math.random()-.5)*180,oy:Math.random()*68,oz:(Math.random()-.5)*180,spd:.8+Math.random()*.5})}rebuildEnvironmentMap(e){const t=new dc,i=new ii(50,16,12),s=document.createElement("canvas");s.width=64,s.height=32;const r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,32),o="#"+e.zenithHex.toString(16).padStart(6,"0"),c="#"+e.horizonHex.toString(16).padStart(6,"0"),l="#"+e.hemiGroundHex.toString(16).padStart(6,"0");a.addColorStop(0,o),a.addColorStop(.46,c),a.addColorStop(.54,l),a.addColorStop(1,"#10151c"),r.fillStyle=a,r.fillRect(0,0,64,32);const h=new ta(s);h.colorSpace=jt;const d=new Ut({map:h,side:ln});t.add(new Ae(i,d));const u=new ii(6.5,10,10),f=new Ut({color:16777215}),p=new Ae(u,f),v=new J(e.sunDir[0],e.sunDir[1],e.sunDir[2]).normalize();p.position.copy(v.multiplyScalar(38)),t.add(p);const m=new ii(12,10,10),g=new Ut({color:e.sunHex,transparent:!0,opacity:.45}),M=new Ae(m,g);M.position.copy(p.position),t.add(M),this.envRenderTarget&&this.envRenderTarget.dispose(),this.envRenderTarget=this.pmrem.fromScene(t,.02),this.scene.environment=this.envRenderTarget.texture,i.dispose(),d.dispose(),h.dispose(),u.dispose(),f.dispose(),m.dispose(),g.dispose()}resetCameraSnap(e){if(this.chaseState[0].initialized=!1,this.chaseState[1].initialized=!1,this.droneInitialized=!1,e!==void 0){const t=Math.max(0,Math.min(1,e));this.zoomTarget=t,this.overviewBlend=t}}startDroneFlyover(e=!1){e||(this.droneTime=0,this.droneInitialized=!1)}initSpectatorDrone(e,t=!1){if(t&&this.droneInitialized){this.freeDronePos.copy(this.dronePos);const i=this.droneLook.x-this.dronePos.x,s=this.droneLook.y-this.dronePos.y,r=this.droneLook.z-this.dronePos.z,a=Math.hypot(i,r)||1;this.freeDroneYaw=Math.atan2(r,i),this.freeDronePitch=Math.max(-1.25,Math.min(.45,Math.atan2(s,a)))}else{const i=e.startNode,s=i.x-i.tx*75+i.nx*35,r=i.y-i.ty*75+i.ny*35,a=st(e.def.biome,s,r);this.freeDronePos.set(s,a+56,r);const o=i.x-s,c=st(e.def.biome,i.x,i.y)+6-(a+56),l=i.y-r,h=Math.hypot(o,l)||1;this.freeDroneYaw=Math.atan2(l,o),this.freeDronePitch=Math.max(-1.25,Math.min(.45,Math.atan2(c,h)))}this.freeDroneVel.set(0,0,0),this.freeDroneBank=0,this.freeDroneInitialized=!0}swoopSpectatorToCar(e,t){const i=e.x-Math.cos(e.angle)*58+Math.sin(e.angle)*24,s=e.y-Math.sin(e.angle)*58-Math.cos(e.angle)*24,r=-140,a=ze+140,o=-140,c=Ye+140,l=Math.max(r,Math.min(a,i)),h=Math.max(o,Math.min(c,s)),d=st(t.def.biome,l,h),u=st(t.def.biome,e.x,e.y)+e.z;this.freeDronePos.set(l,Math.max(d+20,u+34),h),this.freeDroneVel.set(e.vx*.45,0,e.vy*.45);const f=e.x-l,p=u+4-this.freeDronePos.y,v=e.y-h,m=Math.hypot(f,v)||1;this.freeDroneYaw=Math.atan2(v,f),this.freeDronePitch=Math.max(-1.25,Math.min(.45,Math.atan2(p,m))),this.freeDroneInitialized=!0}getSpectatorTelemetry(){return this.lastSpectatorTelemetry}setZoomTarget(e,t=!1){this.zoomTarget=Math.max(0,Math.min(1,e)),t&&(this.overviewBlend=this.zoomTarget)}adjustZoom(e){return this.zoomTarget=Math.max(0,Math.min(1,this.zoomTarget+e)),this.zoomTarget}getZoomTarget(){return this.zoomTarget}getProjectedNameplates(){return this.projectedNameplates}setRtxMode(e){if(this.rtxEnabled===e)return;this.rtxEnabled=e;const t=e?4096:2048;this.sunLight.shadow.mapSize.width!==t&&(this.sunLight.shadow.mapSize.set(t,t),this.sunLight.shadow.bias=e?-28e-5:-45e-5,this.sunLight.shadow.normalBias=e?.18:.28,this.sunLight.shadow.map&&(this.sunLight.shadow.map.dispose(),this.sunLight.shadow.map=null),this.sunLight.shadow.needsUpdate=!0),e||(this.rtxUnderglowLight.intensity=0,this.rtxTailLight.intensity=0),this.applyRtxMaterialEnhancements(e,null)}isRtxEnabled(){return this.rtxEnabled}applyRtxMaterialEnhancements(e,t){const i=e&&t?t:null;for(const s of this.carRigs)s.root.traverse(r=>{if(!(r instanceof Ae))return;const a=r.material;a instanceof qe&&(a.userData.baseEnvInt===void 0&&(a.userData.baseEnvInt=a.envMapIntensity,a.userData.baseRough=a.roughness,a.userData.baseMetal=a.metalness),a.envMap=i,a.envMapIntensity=e?Math.max(2.1,a.userData.baseEnvInt*1.65):a.userData.baseEnvInt,a.userData.baseRough<.55&&(a.roughness=e?Math.max(.05,a.userData.baseRough*.52):a.userData.baseRough,a.metalness=e?Math.min(.92,a.userData.baseMetal+.16):a.userData.baseMetal),a.needsUpdate=!0)});this.trackAssets&&this.trackAssets.group.traverse(s=>{if(!(s instanceof Ae))return;const r=s.material;r instanceof qe&&(r.userData.baseEnvInt===void 0&&(r.userData.baseEnvInt=r.envMapIntensity),r.envMapIntensity=e?Math.min(2.6,r.userData.baseEnvInt*1.45):r.userData.baseEnvInt)})}updateRtxDynamicCarLights(e,t,i){if(!this.rtxEnabled||!e||!t||e.crashTimer>0){this.rtxUnderglowLight.intensity=0,this.rtxTailLight.intensity=0;return}const s=e.powerUps;s.antigravTimer>0?(this.rtxUnderglowLight.color.setHex(2282478),this.rtxUnderglowLight.intensity=135,this.rtxUnderglowLight.position.set(t.x,t.y-2,t.z)):s.starTimer>0?(this.rtxUnderglowLight.color.setHSL(i*2.2%1,1,.55),this.rtxUnderglowLight.intensity=155,this.rtxUnderglowLight.position.set(t.x,t.y+1.5,t.z)):s.shieldTimer>0?(this.rtxUnderglowLight.color.setHex(6809849),this.rtxUnderglowLight.intensity=95,this.rtxUnderglowLight.position.set(t.x,t.y+1.5,t.z)):e.boosting||s.megaBoostTimer>0?(this.rtxUnderglowLight.color.setHex(16742938),this.rtxUnderglowLight.intensity=125,this.rtxUnderglowLight.position.set(t.x-Math.cos(e.angle)*9,t.y+1.4,t.z-Math.sin(e.angle)*9)):this.rtxUnderglowLight.intensity=0;const r=e.handbraking?1.85:1;this.rtxTailLight.intensity=42*r,this.rtxTailLight.position.set(t.x-Math.cos(e.angle)*8.5,t.y+2.2,t.z-Math.sin(e.angle)*8.5)}ensureSize(){const e=this.renderer.domElement,t=e.getBoundingClientRect(),i=Math.min(window.devicePixelRatio||1,2),s=Math.max(320,Math.round(t.width)),r=Math.max(200,Math.round(t.height));return(e.width!==Math.round(s*i)||e.height!==Math.round(r*i))&&(this.renderer.setPixelRatio(i),this.renderer.setSize(s,r,!1)),{width:s,height:r}}syncTrack(e){const t=e.track;if(this.currentTrackId===t.def.id&&this.trackAssets)return;if(this.trackAssets){this.scene.remove(this.trackAssets.group);for(const s of this.trackAssets.disposables)s.dispose()}this.trackAssets=Iy(t),this.scene.add(this.trackAssets.group),this.currentTrackId=t.def.id;const i=Wo(t.def.biome);this.scene.background=new it(i.skyHex),this.scene.fog=new hl(i.fogHex,i.fogNear,i.fogFar),this.renderer.toneMappingExposure=i.exposure,this.sunLight.color.setHex(i.sunHex),this.sunLight.intensity=i.sunIntensity,this.sunLight.position.set(ze*.5+i.sunDir[0],i.sunDir[1],Ye*.5+i.sunDir[2]),this.sunLight.target.position.set(ze*.5,0,Ye*.5),this.hemiLight.color.setHex(i.hemiSkyHex),this.hemiLight.groundColor.setHex(i.hemiGroundHex),this.rebuildEnvironmentMap(i),this.rtxEnabled&&this.applyRtxMaterialEnhancements(!0,this.rtx.getReflectionTexture());for(const s of this.carRigs)s.headlightBeam.visible=i.headlights;this.resetCameraSnap()}computeChasePose(e,t,i,s){const r=i.cars[t]??i.cars[0],a=Es(r,i.interpAlpha),o=Math.hypot(r.vx,r.vy),c=i.track.def.biome,l=r.layer===1?fi(i.track,r.lastNodeIdx):{height:0,pitch:0,onBridge:!1},h=Ns(c,a.x,a.y,a.angle),u=(l.onBridge?l.height:h.height)+a.z*.9;let f=a.angle;if(o>26){const V=Math.atan2(r.vy,r.vx);Math.cos(a.angle)*Math.cos(V)+Math.sin(a.angle)*Math.sin(V)>.05&&(f=Xo(a.angle,V,.82))}const p=e.initialized?(o-e.prevSpeed)/Math.max(.008,s):0;e.prevSpeed=o;const v=Math.max(-3.6,Math.min(4.8,p*.016+(r.boosting?2.8:0)));e.surge+=(v-e.surge)*(1-Math.exp(-8.5*s));const m=27.5+Math.min(5.5,o*.025)+e.surge,g=15.8+Math.min(1.8,o*.008)+a.z*.24;if(!e.initialized)e.angle=f,e.backDist=m,e.camHeight=g,e.carY=u,e.surge=0,e.initialized=!0;else{const V=1-Math.exp(-7.2*s),Y=1-Math.exp(-10.5*s);e.angle=Xo(e.angle,f,V),e.backDist+=(m-e.backDist)*Y,e.camHeight+=(g-e.camHeight)*Y,e.carY+=(u-e.carY)*Y}const M=r.currentSurface!==2&&r.currentSurface!==3,b=r.z<=.5&&o>135?Math.min(.42,(o-135)/140*(M?.36:.14)):0,x=b>0?Math.sin(i.time*58+t)*b:0,E=b>0?Math.cos(i.time*73+t)*b*.8:0,T=a.x-Math.cos(e.angle)*e.backDist+x,y=a.y-Math.sin(e.angle)*e.backDist,w=st(c,T,y),D=Math.max(w+9.5,e.carY+e.camHeight)+E,R=a.x+Math.cos(e.angle)*42,P=a.y+Math.sin(e.angle)*42,k=l.onBridge?l.pitch*18:Math.max(-14,Math.min(18,h.forwardSlope*34)),L=56+Math.min(1,o/225)*16+(r.boosting?10:0);return{camX:T,camY:D,camZ:y,lookX:R,lookY:e.carY+2.8+k,lookZ:P,fov:L}}applyChaseCamera(e,t,i,s,r){const a=this.computeChasePose(t,i,s,r),o=s.shakeAmount>.2?s.shakeAmount*.45:0;e.position.set(a.camX+(Math.random()-.5)*o,a.camY+(Math.random()-.5)*o,a.camZ+(Math.random()-.5)*o),e.lookAt(a.lookX,a.lookY,a.lookZ),Math.abs(e.fov-a.fov)>.1&&(e.fov+=(a.fov-e.fov)*Math.min(1,8*r),e.updateProjectionMatrix())}render(e,t,i,s,r=!1,a=!1,o){var de,be;this.syncTrack(e);const{width:c,height:l}=this.ensureSize();if(this.decalTick++,this.trackAssets&&this.decalTick%3===0&&(this.trackAssets.groundTexCtx.drawImage(e.track.groundCanvas,0,0),this.trackAssets.groundTexCtx.drawImage(e.particles.decalGroundCanvas,0,0),this.trackAssets.groundTexture.needsUpdate=!0),this.trackAssets){for(let j=0;j<this.trackAssets.gantryLights.length;j++){const re=this.trackAssets.gantryLights[j];if(e.countdownValue===null)re.color.setHex(2896965),re.emissive.setHex(0);else if(e.countdownValue===0)re.color.setHex(5109131),re.emissive.setHex(3600506);else{const Ie=3-e.countdownValue>=j;re.color.setHex(Ie?16726832:2896965),re.emissive.setHex(Ie?16720408:0)}}const H=e.cars.some(j=>j.lap>=4),F=H?14:5;for(const j of this.trackAssets.spectatorMeshes){const re=Math.max(0,Math.sin(e.time*F+j.phase))*(H?1.8:.7);j.mesh.position.y=j.baseY+re}}const h=e.track.def.biome,d=Wo(h),u=Math.max(0,Math.min(Math.max(0,e.cars.length-1),e.focusCarIdx??0)),f=e.cars[u]??e.cars[0];for(let H=0;H<this.carRigs.length;H++)this.carRigs[H].root.visible=!1,this.heliMeshes[H].root.visible=!1,this.carAuras[H].root.visible=!1;const p=[!1,!1,!1,!1],v=[];for(let H=0;H<e.cars.length&&H<this.carRigs.length;H++){const F=e.cars[H];let j=(F.liveryIndex%4+4)%4;if(p[j]){const A=p.findIndex(_=>!_);A>=0&&(j=A)}p[j]=!0;const re=this.carRigs[j],Ie=this.heliMeshes[H],ye=F.invulnTimer>0&&Math.floor(e.time*16)%2===0;re.root.visible=F.crashTimer<=0&&!ye;const Q=Es(F,e.interpAlpha),X=F.layer===1?fi(e.track,F.lastNodeIdx):{height:0,pitch:0,onBridge:!1},le=Ns(h,Q.x,Q.y,Q.angle),xe=(X.onBridge?X.height:le.height)+Q.z*.9;v[H]={x:Q.x,y:xe,z:Q.y},re.root.position.set(Q.x,xe,Q.y),re.root.rotation.y=-Q.angle;const Be=Math.hypot(F.vx,F.vy),we=-Math.sin(Q.angle)*F.vx+Math.cos(Q.angle)*F.vy,Re=F.suspension,De=F.damage;if(F.rollTimer>0||Math.abs(F.rollAngle)>.05){re.body.position.y=0,re.body.rotation.x=0,re.body.rotation.z=0,re.root.rotation.order="YXZ",re.root.rotation.x=F.rollAngle,re.root.rotation.z=F.pitchAngle;const A=(1-Math.cos(F.rollAngle))*2.4;re.root.position.y=xe+A}else{re.root.rotation.order="YXZ",re.root.rotation.x=0,re.root.rotation.z=Re.noseStandAngle;const A=Re.noseStandAngle<0?3.7*Math.sin(-Re.noseStandAngle):0;re.root.position.y=xe+A;const _=X.onBridge?X.pitch:Math.atan(le.forwardSlope),U=X.onBridge?0:-Math.atan(le.rightSlope)*.85,ie=Math.max(-.52,Math.min(.52,U+Re.roll)),W=Q.z>.5?Math.max(-.28,Math.min(.32,F.vz*.0042)):_+Re.pitch;re.body.position.y=Re.heave*.78,re.body.rotation.x+=(ie-re.body.rotation.x)*Math.min(1,18*s),re.body.rotation.z+=(W-re.body.rotation.z)*Math.min(1,18*s)}const $e=Be*s*.35,z=Re.throttleActive&&(!Re.rearGrounded||F.boosting||F.driftIntensity>.28)?Math.max($e*2.4,18*s):$e,tt=Math.max(-.58,Math.min(.58,-F.angularVel*.11+we*.0062));for(let A=0;A<re.wheelAssemblies.length;A++){const _=re.wheelAssemblies[A],ie=1.42+(Re.wheelTravel[A]??0)*.68;_.pivot.position.y=ie,_.tire.rotation.z-=_.isFront?$e:z,_.isFront&&(_.pivot.rotation.y=tt);const W=3.05+re.body.position.y,te=Math.max(.55,W-ie);_.spring.position.y=ie+te*.5,_.spring.scale.y=te/1.5,_.strut.position.y=ie+te*.5,_.strut.scale.y=te/1.85;const ge=Math.sign(_.baseZ),ee=ie-(1.6+re.body.position.y);_.wishbone.position.y=1.6+re.body.position.y+ee*.5,_.wishbone.rotation.x=-ge*Math.atan2(ee,2.2)}if(re.frontNoseGroup.scale.x=1-De.front*.14,re.frontNoseGroup.position.x=3.9-De.front*.35,re.frontNoseGroup.rotation.z=-De.front*.08,re.rearTailGroup.scale.x=1-De.rear*.13,re.rearTailGroup.position.x=-4.35+De.rear*.3,re.rearTailGroup.rotation.z=De.rear*.07,re.frontBumperGroup.visible=De.frontBumper!=="detached",re.frontBumperGroup.visible){const A=De.frontBumper==="loose",_=A?Math.sin(e.time*28+F.id)*.06*Math.min(1,Be/70):0;re.frontBumperGroup.position.set(6.05-De.front*.45,1.55-Re.frontBumperSag*.42,A?.22:0),re.frontBumperGroup.rotation.set(Re.frontBumperSag*.18+_,A?.14:0,-Re.frontBumperSag*.12)}if(re.rearBumperGroup.visible=De.rearBumper!=="detached",re.rearBumperGroup.visible){const A=De.rearBumper==="loose",_=A?Math.sin(e.time*24+F.id*3)*.06*Math.min(1,Be/70):0;re.rearBumperGroup.position.set(-6.15+De.rear*.38,1.45-Re.rearBumperSag*.42,A?-.22:0),re.rearBumperGroup.rotation.set(-Re.rearBumperSag*.2+_,A?-.14:0,Re.rearBumperSag*.12)}if(re.hoodPivot.visible=De.hood!=="detached",re.hoodPivot.visible&&(re.hoodPivot.rotation.z=Re.hoodAngle,re.hoodPivot.rotation.x=De.hood==="loose"?Math.sin(e.time*18+F.id)*.04:0),re.leftDoorPivot.visible=De.leftDoor!=="detached",re.leftDoorPivot.visible&&(re.leftDoorPivot.rotation.y=-Re.leftDoorAngle),re.rightDoorPivot.visible=De.rightDoor!=="detached",re.rightDoorPivot.visible&&(re.rightDoorPivot.rotation.y=Re.rightDoorAngle),re.spoilerGroup.visible=De.spoiler!=="detached",re.spoilerGroup.visible){const A=De.spoiler==="loose";re.spoilerGroup.rotation.set(Re.spoilerTilt*.55+(A?Math.sin(e.time*22+F.id)*.05:0),A?Re.spoilerTilt*.25:0,0)}const Ge=De.leftHeadlightBroken&&Math.sin(e.time*47+F.id)>.85?.35:0,Ke=De.rightHeadlightBroken&&Math.sin(e.time*53+F.id)>.85?.35:0;re.leftHeadlightMat.emissiveIntensity=De.leftHeadlightBroken?Ge:2,re.leftHeadlightMat.color.setHex(De.leftHeadlightBroken?2764602:16775116),re.rightHeadlightMat.emissiveIntensity=De.rightHeadlightBroken?Ke:2,re.rightHeadlightMat.color.setHex(De.rightHeadlightBroken?2764602:16775116),F.boosting?(re.exhaustMat.emissive.setHex(3718648),re.exhaustMat.emissiveIntensity=2.6+Math.sin(e.time*45)*.6):(re.exhaustMat.emissive.setHex(16733440),re.exhaustMat.emissiveIntensity=Math.max(0,(Be-120)*.01)),De.fireTimer>0||De.health<28?(re.engineGlowMat.emissive.setHex(16726784),re.engineGlowMat.emissiveIntensity=De.fireTimer>0?3.5:1.4):re.engineGlowMat.emissiveIntensity=0,re.brakeLightMat.emissiveIntensity=F.handbraking?3.4:.65;const Te=(De.leftHeadlightBroken?0:1)+(De.rightHeadlightBroken?0:1);if(re.headlightBeam.visible=d.headlights&&Te>0,H===u||H===1&&i===2&&u===0){const A=H===u?this.headlight1:this.headlight2;F.crashTimer<=0&&Te>0?(A.position.set(Q.x+Math.cos(Q.angle)*16,xe+5.5,Q.y+Math.sin(Q.angle)*16),A.intensity=(d.headlights?160:52)*(Te*.5)):A.intensity=0}F.respawnTimer>0?(Ie.root.visible=!0,Ie.root.position.set(Q.x,xe+14,Q.y),Ie.root.rotation.y=-Q.angle,Ie.rotor.rotation.y+=s*28):Ie.root.visible=!1;const _e=this.carAuras[H],oe=F.powerUps,Se=F.crashTimer<=0&&(oe.antigravTimer>0||oe.shieldTimer>0||oe.starTimer>0||oe.frozenTimer>0);if(_e.root.visible=Se,Se){_e.root.position.set(Q.x,xe,Q.y),_e.root.rotation.y=-Q.angle;const A=oe.antigravTimer>0;if(_e.hoverRing.visible=A,_e.hoverBeam.visible=A,A){const _=1+Math.sin(e.time*16)*.08;_e.hoverRing.scale.set(_,_,1),_e.hoverBeam.scale.set(1,Math.max(.2,Q.z*.9/10.5),1),_e.hoverBeam.position.y=-(Q.z*.45)}if(_e.shieldDome.visible=oe.shieldTimer>0,oe.shieldTimer>0){const _=1+Math.sin(e.time*9)*.04;_e.shieldDome.scale.set(1.22*_,.72*_,.85*_)}if(_e.starShell.visible=oe.starTimer>0,oe.starTimer>0){const _=(e.time*1.9+H*.25)%1;_e.starShell.material.color.setHSL(_,1,.6),_e.starShell.rotation.y=e.time*5.5,_e.starShell.rotation.x=e.time*3.2}_e.iceShell.visible=oe.frozenTimer>0}}if((i<2||e.cars.length<2||u!==0)&&(this.headlight2.intensity=0),e.shakeAmount>.8&&f){const H=f,F=H.layer===1?fi(e.track,H.lastNodeIdx):{height:0,onBridge:!1},j=F.onBridge?F.height:st(h,H.x,H.y);this.sparkLight.color.setHex(16751931),this.sparkLight.position.set(H.x,j+H.z+5,H.y),this.sparkLight.intensity=Math.min(260,e.shakeAmount*55)}else if(f!=null&&f.boosting){const H=f,F=Es(H,e.interpAlpha),j=H.layer===1?fi(e.track,H.lastNodeIdx):{height:0,onBridge:!1},re=j.onBridge?j.height:st(h,F.x,F.y);this.sparkLight.color.setHex(6742271),this.sparkLight.position.set(F.x-Math.cos(F.angle)*9,re+F.z+3,F.y-Math.sin(F.angle)*9),this.sparkLight.intensity=120+Math.sin(e.time*45)*35}else this.sparkLight.intensity*=Math.max(0,1-14*s);if(e.ghostPose){const H=e.ghostPose;let F=st(h,H.x,H.y);if(H.layer===1){let j=1/0,re=0;for(let ye=0;ye<e.track.nodes.length;ye+=2){const Q=e.track.nodes[ye],X=(Q.x-H.x)*(Q.x-H.x)+(Q.y-H.y)*(Q.y-H.y);X<j&&(j=X,re=ye)}const Ie=fi(e.track,re);Ie.onBridge&&(F=Ie.height)}this.ghostRig.root.visible=!0,this.ghostRig.root.position.set(H.x,F+H.z*.9,H.y),this.ghostRig.root.rotation.y=-H.angle}else this.ghostRig.root.visible=!1;let m=0,g=0;for(let H=0;H<e.props.length;H++){const F=e.props[H];if(F.kind==="cone"){if(m>=this.coneMeshes.length)continue;const j=this.coneMeshes[m++];if(!F.intact&&!F.flying)j.visible=!1;else{j.visible=!0;const re=st(h,F.x,F.y);j.position.set(F.x,re+F.z*.9,F.y),j.rotation.set(F.flying?F.rot:0,F.rot*.7,F.flying?F.rot*.8:0)}}else{if(g>=this.hayMeshes.length)continue;const j=this.hayMeshes[g++];if(j.visible=F.intact,F.intact){const re=st(h,F.x,F.y);j.position.set(F.x,re-.3,F.y),j.rotation.y=H*1.1%Math.PI}}}for(let H=m;H<this.coneMeshes.length;H++)this.coneMeshes[H].visible=!1;for(let H=g;H<this.hayMeshes.length;H++)this.hayMeshes[H].visible=!1;for(let H=0;H<this.powerUpBoxMeshes.length;H++){const F=this.powerUpBoxMeshes[H],j=e.powerUpBoxes[H];if(!j||!j.active){F.root.visible=!1;continue}F.root.visible=!0;const re=st(h,j.x,j.y)+(j.layer===1?Ji*.72:0),Ie=Math.sin(j.spinPhase*1.3)*1.1;F.root.position.set(j.x,re+4.4+Ie,j.y),F.outer.rotation.set(j.spinPhase*.7,j.spinPhase,j.spinPhase*.45),F.core.rotation.set(-j.spinPhase*1.4,-j.spinPhase*1.1,0),F.ring.rotation.z=j.spinPhase*1.6;const ye=(e.time*.55+H*.14)%1;F.outer.material.color.setHSL(ye,.9,.58),F.outer.material.emissive.setHSL(ye,.9,.28)}for(let H=0;H<this.powerUpHazardMeshes.length;H++){const F=this.powerUpHazardMeshes[H],j=e.powerUpHazards[H];if(!j){F.root.visible=!1;continue}F.root.visible=!0;const re=st(h,j.x,j.y)+(j.layer===1?Ji*.72:0);if(F.root.position.set(j.x,re+j.z*.9,j.y),F.root.rotation.y=-j.angle,F.oilMesh.visible=j.kind==="oil",F.mineGroup.visible=j.kind==="mine",F.rocketGroup.visible=j.kind==="rocket",F.iceWaveMesh.visible=j.kind==="ice_wave",F.shockRing.visible=j.kind==="shockwave",j.kind==="mine"){const Ie=Math.sin(e.time*18)>0;F.mineLight.material.color.setHex(Ie?16726832:7016202)}else if(j.kind==="ice_wave")F.iceWaveMesh.rotation.y=e.time*6;else if(j.kind==="shockwave"){F.shockRing.scale.set(j.radius,j.radius,1);const Ie=Math.max(.05,j.life/Math.max(.01,j.maxLife));F.shockRing.material.opacity=Ie*.88}}let M=0;for(let H=0;H<e.debris.length&&M<this.debrisMeshes.length;H++){const F=e.debris[H];if(!F.active)continue;const j=this.debrisMeshes[M++];j.root.visible=!0;const re=st(h,F.x,F.y)+(F.layer===1?Ji*.72:0);j.root.position.set(F.x,re+F.z*.9,F.y),j.root.rotation.set(F.rx,F.ry,F.rz);const Ie=F.life<1.2?Math.max(.05,F.life/1.2):1;j.root.scale.setScalar(Ie),F.kind==="frontBumper"||F.kind==="rearBumper"?(j.mainMat.color.setHex(2041138),j.trimMat.color.set(F.accentHex),j.mainMesh.scale.set(1.1,1.05,6.5),j.trimMesh.scale.set(.35,.32,6.2),j.trimMesh.position.set(.45,.25,0)):F.kind==="hood"?(j.mainMat.color.set(F.colorHex),j.trimMat.color.set(F.accentHex),j.mainMesh.scale.set(4.1,.3,4.9),j.trimMesh.scale.set(4.15,.34,1.85),j.trimMesh.position.set(0,.04,0)):F.kind==="spoiler"?(j.mainMat.color.set(F.accentHex),j.trimMat.color.setHex(2041138),j.mainMesh.scale.set(1.5,.35,6.7),j.trimMesh.scale.set(.55,1,4.6),j.trimMesh.position.set(0,-.5,0)):(j.mainMat.color.set(F.colorHex),j.trimMat.color.set(F.accentHex),j.mainMesh.scale.set(4.4,1.4,.38),j.trimMesh.scale.set(4.2,.28,.44),j.trimMesh.position.set(0,-.1,0))}for(let H=M;H<this.debrisMeshes.length;H++)this.debrisMeshes[H].root.visible=!1;for(let H=0;H<this.wrenchMeshes.length;H++){const F=this.wrenchMeshes[H],j=e.wrenches[H];if(!j||!j.active){F.visible=!1;continue}F.visible=!0;const re=st(h,j.x,j.y)+(j.layer===1?Ji*.85:0);F.position.set(j.x,re+3.2+Math.sin(j.spinPhase)*1.2,j.y),F.rotation.y=j.spinPhase}if(e.tornado.active){this.tornadoMesh.root.visible=!0;const H=st(h,e.tornado.x,e.tornado.y);this.tornadoMesh.root.position.set(e.tornado.x,H,e.tornado.y);for(let F=0;F<this.tornadoMesh.rings.length;F++){const j=this.tornadoMesh.rings[F];j.position.x=Math.sin(e.tornado.phase+F*1.4)*2.2,j.position.z=Math.cos(e.tornado.phase+F*1.4)*2.2,j.rotation.y=e.tornado.phase*(F%2===0?1:-1)}}else this.tornadoMesh.root.visible=!1;let b=0,x=0;const E=e.particles.particles;for(let H=0;H<E.length;H++){const F=E[H];if(!F.active)continue;const j=1-F.life/F.maxLife,Ie=st(h,F.x,F.y)+(F.layer===1?Ji*.72:0)+(F.soft?1.1+j*4.2:1.4+j*6.5),ye=F.size*(F.soft?.55+(1-j)*.45:.6+(1-j)*.5);this.dummy.position.set(F.x,Ie,F.y),this.dummy.scale.set(ye,ye,ye),this.dummy.rotation.set(j*2,j*3,0),this.dummy.updateMatrix(),this.tempCol.set(F.color),F.soft?x<Ir&&(this.smokeInst.setMatrixAt(x,this.dummy.matrix),this.smokeInst.setColorAt(x,this.tempCol),x++):b<Ir&&(this.particleInst.setMatrixAt(b,this.dummy.matrix),this.particleInst.setColorAt(b,this.tempCol),b++)}this.particleInst.count=b,this.particleInst.instanceMatrix.needsUpdate=!0,this.particleInst.instanceColor&&(this.particleInst.instanceColor.needsUpdate=!0),this.smokeInst.count=x,this.smokeInst.instanceMatrix.needsUpdate=!0,this.smokeInst.instanceColor&&(this.smokeInst.instanceColor.needsUpdate=!0);const T=!!o,y=!!(o&&!o.autoPilot);if(r||T){let H=58,F=!1,j=0;if(y&&o){this.freeDroneInitialized||this.initSpectatorDrone(e.track,this.droneInitialized),this.freeDroneYaw+=o.yawDelta,this.freeDronePitch=Math.max(-1.26,Math.min(.48,this.freeDronePitch+o.pitchDelta));const le=Math.cos(this.freeDroneYaw),ve=Math.sin(this.freeDroneYaw),xe=-Math.sin(this.freeDroneYaw),Be=Math.cos(this.freeDroneYaw),we=o.boost?345:165,Re=o.boost?185:95,De=(le*o.forward+xe*o.strafe)*we,$e=(ve*o.forward+Be*o.strafe)*we,z=o.ascend*Re,tt=1-Math.exp(-6.8*s);this.freeDroneVel.x+=(De-this.freeDroneVel.x)*tt,this.freeDroneVel.y+=(z-this.freeDroneVel.y)*tt,this.freeDroneVel.z+=($e-this.freeDroneVel.z)*tt,this.freeDronePos.x+=this.freeDroneVel.x*s,this.freeDronePos.y+=this.freeDroneVel.y*s,this.freeDronePos.z+=this.freeDroneVel.z*s;const Ge=-155,Ke=ze+155,Te=-155,_e=Ye+155,oe=395;this.freeDronePos.x<=Ge?(this.freeDronePos.x=Ge,this.freeDroneVel.x=Math.max(0,this.freeDroneVel.x),F=!0):this.freeDronePos.x>=Ke&&(this.freeDronePos.x=Ke,this.freeDroneVel.x=Math.min(0,this.freeDroneVel.x),F=!0),this.freeDronePos.z<=Te?(this.freeDronePos.z=Te,this.freeDroneVel.z=Math.max(0,this.freeDroneVel.z),F=!0):this.freeDronePos.z>=_e&&(this.freeDronePos.z=_e,this.freeDroneVel.z=Math.min(0,this.freeDroneVel.z),F=!0);const Se=st(h,this.freeDronePos.x,this.freeDronePos.z)+12;this.freeDronePos.y<Se?(this.freeDronePos.y=Se,this.freeDroneVel.y=Math.max(0,this.freeDroneVel.y)):this.freeDronePos.y>=oe&&(this.freeDronePos.y=oe,this.freeDroneVel.y=Math.min(0,this.freeDroneVel.y),F=!0);const A=o.trackCarId>=0?e.cars[o.trackCarId]:void 0;if(A&&A.crashTimer<=0){const ge=Es(A,e.interpAlpha),ee=st(h,ge.x,ge.y)+ge.z+5,ne=ge.x-this.freeDronePos.x,Ee=ee-this.freeDronePos.y,B=ge.y-this.freeDronePos.z,he=Math.hypot(ne,B)||1,ce=Math.atan2(B,ne),Le=Math.max(-1.26,Math.min(.45,Math.atan2(Ee,he)));let Ce=ce-this.freeDroneYaw;for(;Ce>Math.PI;)Ce-=Math.PI*2;for(;Ce<-Math.PI;)Ce+=Math.PI*2;const ke=1-Math.exp(-7.5*s);this.freeDroneYaw+=Ce*ke,this.freeDronePitch+=(Le-this.freeDronePitch)*ke}const _=Math.cos(this.freeDroneYaw)*Math.cos(this.freeDronePitch),U=Math.sin(this.freeDronePitch),ie=Math.sin(this.freeDroneYaw)*Math.cos(this.freeDronePitch);this.dronePos.copy(this.freeDronePos),this.droneLook.set(this.freeDronePos.x+_*120,this.freeDronePos.y+U*120,this.freeDronePos.z+ie*120),this.droneInitialized=!0;const W=this.freeDroneVel.x*xe+this.freeDroneVel.z*Be,te=Math.max(-.11,Math.min(.11,-W*55e-5));this.freeDroneBank+=(te-this.freeDroneBank)*Math.min(1,7*s),j=this.freeDroneBank,H=o.boost?66:58}else{this.droneTime+=s;const le=this.droneTime,ve=e.track.nodes,xe=ve.length,Be=Math.floor(le/9.5)%3;let we=ze*.5,Re=140,De=Ye*.5,$e=ze*.5,z=25,tt=Ye*.5;H=56;let Ge=o&&o.trackCarId>=0?e.cars[o.trackCarId]:e.cars[0];if(!o||o.trackCarId<0)for(const Se of e.cars)Se&&(!Ge||Se.totalProgress>Ge.totalProgress)&&(Ge=Se);if(Be===0&&xe>0&&(!o||o.trackCarId<0)){const Se=Math.floor(le*.058%1*xe)%xe,A=(Se+24)%xe,_=ve[Se],U=ve[A],ie=Math.sin(le*.85)*46;we=_.x+_.nx*ie,De=_.y+_.ny*ie,Re=st(h,we,De)+34+Math.sin(le*.72)*14,$e=U.x,tt=U.y,z=st(h,$e,tt)+8,H=58}else if((Be===1||o&&o.trackCarId>=0)&&Ge){const Se=Es(Ge,e.interpAlpha),A=le*.52,_=82+Math.sin(le*.65)*26;we=Se.x+Math.cos(A)*_,De=Se.y+Math.sin(A)*_;const U=st(h,we,De),ie=st(h,Se.x,Se.y)+Se.z;Re=Math.max(U+18,ie+42+Math.cos(le*.58)*18),$e=Se.x+Math.cos(Se.angle)*16,tt=Se.y+Math.sin(Se.angle)*16,z=ie+5,H=52}else{const Se=le*.24-.6;we=ze*.5+Math.cos(Se)*510,De=Ye*.5+Math.sin(Se)*340;const A=st(h,we,De);Re=Math.max(A+60,215+Math.sin(le*.45)*55),$e=ze*.5+Math.cos(Se+1.4)*110,tt=Ye*.5+Math.sin(Se+1.4)*75,z=st(h,$e,tt)+12,H=48}if(!this.droneInitialized)this.dronePos.set(we,Re,De),this.droneLook.set($e,z,tt),this.droneInitialized=!0;else{const Se=1-Math.exp(-2.4*s);this.dronePos.x+=(we-this.dronePos.x)*Se,this.dronePos.y+=(Re-this.dronePos.y)*Se,this.dronePos.z+=(De-this.dronePos.z)*Se,this.droneLook.x+=($e-this.droneLook.x)*Se,this.droneLook.y+=(z-this.droneLook.y)*Se,this.droneLook.z+=(tt-this.droneLook.z)*Se}const Ke=st(h,this.dronePos.x,this.dronePos.z)+15;this.dronePos.y<Ke&&(this.dronePos.y=Ke),this.freeDronePos.copy(this.dronePos),this.freeDroneVel.set(0,0,0);const Te=this.droneLook.x-this.dronePos.x,_e=this.droneLook.y-this.dronePos.y,oe=this.droneLook.z-this.dronePos.z;this.freeDroneYaw=Math.atan2(oe,Te),this.freeDronePitch=Math.max(-1.26,Math.min(.45,Math.atan2(_e,Math.hypot(Te,oe)||1))),this.freeDroneInitialized=!0}if(T){let le=9999,ve=0;for(const we of e.cars){if(!we||we.crashTimer>0)continue;const Re=st(h,we.x,we.y)+we.z,De=Math.hypot(we.x-this.dronePos.x,Re-this.dronePos.y,we.y-this.dronePos.z);De<le&&(le=De,ve=Math.hypot(we.vx,we.vy))}const xe=st(h,this.dronePos.x,this.dronePos.z),Be=(this.freeDroneYaw*180/Math.PI%360+360)%360;this.lastSpectatorTelemetry={x:this.dronePos.x,altitudeM:Math.max(1,Math.round((this.dronePos.y-xe)/3.2)),z:this.dronePos.z,speedKmh:Math.round(this.freeDroneVel.length()*.72),yawDeg:Math.round(Be),atPerimeter:F,autoPilot:!!(o!=null&&o.autoPilot),trackCarId:(o==null?void 0:o.trackCarId)??-1,nearestCarDist:le,nearestCarSpeed:ve}}const re=Math.max(0,Math.min(1,(this.dronePos.y-35)/210)),Ie=this.scene.fog;Ie&&(Ie.near=d.fogNear+260+(1750-d.fogNear)*re,Ie.far=d.fogFar+700+(3400-d.fogFar)*re);const ye=e.track.def.weather;if(ye!=="clear"){this.weatherInst.visible=!0,this.weatherInst.material.color.setHex(ye==="rain"?12116223:ye==="snow"?16777215:ye==="petals"?16757718:ye==="ash"?16743209:14923910);const ve=ye==="rain"?4.2:ye==="petals"?.9:1.1,xe=ye==="rain"?.35:ye==="petals"?1.45:1.1,Be=ye==="rain"?115:ye==="snow"?22:ye==="petals"?13:ye==="ash"?-15:10,we=y?this.dronePos:this.droneLook;for(let Re=0;Re<kr;Re++){const De=this.weatherSeeds[Re],$e=we.y+((De.oy-e.time*Be*De.spd)%68+68)%68-24,z=ye==="dust"?e.time*45*De.spd%180-90:ye==="petals"?Math.sin(e.time*1.9+Re)*16+e.time*18*De.spd%140-70:ye==="ash"?Math.sin(e.time*2.4+Re)*10:0;this.dummy.position.set(we.x+De.ox+z,$e,we.z+De.oz),this.dummy.scale.set(xe,ve,xe),this.dummy.rotation.set(ye==="petals"?e.time*2+Re:0,ye==="petals"?e.time*1.6+Re:0,ye==="rain"?.16:0),this.dummy.updateMatrix(),this.weatherInst.setMatrixAt(Re,this.dummy.matrix)}this.weatherInst.instanceMatrix.needsUpdate=!0}else this.weatherInst.visible=!1;const Q=340+360*re;Math.abs(this.sunLight.shadow.camera.right-Q)>2&&(this.sunLight.shadow.camera.left=-Q,this.sunLight.shadow.camera.right=Q,this.sunLight.shadow.camera.top=Q*.8,this.sunLight.shadow.camera.bottom=-Q*.8,this.sunLight.shadow.camera.updateProjectionMatrix());const X=y?new J(this.dronePos.x+Math.cos(this.freeDroneYaw)*90,st(h,this.dronePos.x,this.dronePos.z),this.dronePos.z+Math.sin(this.freeDroneYaw)*90):this.droneLook;if(this.sunLight.target.position.copy(X),this.sunLight.position.set(X.x+d.sunDir[0],X.y+d.sunDir[1]+45,X.z+d.sunDir[2]),this.sunLight.target.updateMatrixWorld(),this.cam1.aspect=c/Math.max(100,l),Math.abs(j)>5e-4){const le=-Math.sin(this.freeDroneYaw),ve=Math.cos(this.freeDroneYaw);this.cam1.up.set(le*Math.sin(j),Math.cos(j),ve*Math.sin(j))}else this.cam1.up.set(0,1,0);if(this.cam1.position.copy(this.dronePos),this.cam1.lookAt(this.droneLook),this.cam1.fov+=(H-this.cam1.fov)*Math.min(1,5*s),this.cam1.updateProjectionMatrix(),this.renderer.setScissorTest(!1),this.renderer.setViewport(0,0,c,l),this.rtxEnabled){const le=u<v.length?u:0,ve=v[le];if(ve){this.rtxProbePos.set(ve.x,ve.y+4.5,ve.z);const xe=this.rtx.updateLiveReflections(this.rtxProbePos,((de=this.carRigs[le])==null?void 0:de.root)??null);if(xe)for(const Be of this.carRigs)Be.root.traverse(we=>{we instanceof Ae&&we.material instanceof qe&&(we.material.envMap=xe)});this.updateRtxDynamicCarLights(e.cars[le],ve,e.time)}this.rtxSunWorldPos.set(this.dronePos.x+d.sunDir[0]*3.5,this.dronePos.y+d.sunDir[1]*3.5+140,this.dronePos.z+d.sunDir[2]*3.5),this.rtx.render({width:c,height:l,sunWorldPos:this.rtxSunWorldPos,sunColorHex:d.sunHex,nightMode:d.headlights,speedFrac:0})}else this.renderer.render(this.scene,this.cam1);if(this.projectedNameplates=[],T){this.cam1.updateMatrixWorld();for(let le=0;le<e.cars.length;le++){const ve=e.cars[le],xe=v[le];if(!ve||!xe||ve.crashTimer>0)continue;const Be=ve.powerUps.statusTimer>0&&ve.powerUps.statusBadge.length>0;if(this.projVec.set(xe.x,xe.y+8.8,xe.z).project(this.cam1),this.projVec.z>1||this.projVec.z<-1)continue;const we=(this.projVec.x*.5+.5)*c,Re=(-this.projVec.y*.5+.5)*l;we<-60||we>c+60||Re<24||Re>l-24||this.projectedNameplates.push({carId:ve.id,name:ve.name,color:ve.primaryColor,isRemote:!!(o&&o.trackCarId===ve.id),screenX:we,screenY:Re,statusBadge:Be?ve.powerUps.statusBadge:void 0,statusColor:Be?ve.powerUps.statusColor:void 0})}}return[]}this.cam1.up.set(0,1,0);const w=1-Math.exp(-5.8*s);this.overviewBlend+=(this.zoomTarget-this.overviewBlend)*w,Math.abs(this.zoomTarget-this.overviewBlend)<.002&&(this.overviewBlend=this.zoomTarget);const D=this.overviewBlend*this.overviewBlend*(3-2*this.overviewBlend),R=this.scene.fog;R&&(R.near=d.fogNear+(2e3-d.fogNear)*D,R.far=d.fogFar+(3800-d.fogFar)*D);const P=e.track.def.weather;if(P!=="clear"&&f){this.weatherInst.visible=!0;const H=f.x+(ze*.5-f.x)*D,F=f.y+(Ye*.5-f.y)*D,j=st(h,H,F);this.weatherInst.material.color.setHex(P==="rain"?12116223:P==="snow"?16777215:P==="petals"?16757718:P==="ash"?16743209:14923910);const Ie=P==="rain"?4.2:P==="petals"?.9:1.1,ye=P==="rain"?.35:P==="petals"?1.45:1.1,Q=P==="rain"?115:P==="snow"?22:P==="petals"?13:P==="ash"?-15:10;for(let X=0;X<kr;X++){const le=this.weatherSeeds[X],ve=j+((le.oy-e.time*Q*le.spd)%68+68)%68,xe=P==="dust"?e.time*45*le.spd%180-90:P==="petals"?Math.sin(e.time*1.9+X)*16+e.time*18*le.spd%140-70:P==="ash"?Math.sin(e.time*2.4+X)*10:0;this.dummy.position.set(H+le.ox+xe,ve,F+le.oz),this.dummy.scale.set(ye,Ie,ye),this.dummy.rotation.set(P==="petals"?e.time*2+X:0,P==="petals"?e.time*1.6+X:0,P==="rain"?.16:0),this.dummy.updateMatrix(),this.weatherInst.setMatrixAt(X,this.dummy.matrix)}this.weatherInst.instanceMatrix.needsUpdate=!0}else this.weatherInst.visible=!1;const k=f,N=k?Math.round(k.x/2)*2:ze*.5,L=k?Math.round(k.y/2)*2:Ye*.5,V=Math.round(st(h,N,L)/2)*2,Y=240+480*D,G=240+300*D;Math.abs(this.sunLight.shadow.camera.right-Y)>1.5&&(this.sunLight.shadow.camera.left=-Y,this.sunLight.shadow.camera.right=Y,this.sunLight.shadow.camera.top=G,this.sunLight.shadow.camera.bottom=-G,this.sunLight.shadow.camera.updateProjectionMatrix());const ae=N+(ze*.5-N)*D,$=V+(25-V)*D,se=L+(Ye*.5-L)*D,q=24+31*D;this.sunLight.target.position.set(ae,$,se),this.sunLight.position.set(ae+d.sunDir[0],$+d.sunDir[1]+q,se+d.sunDir[2]),this.sunLight.target.updateMatrixWorld();const ue=a?0:Math.round(Xt/wn*l),Pe=Math.max(100,l-ue),O=t==="chase3d"&&D<.04&&i===2&&e.mode!=="timetrial"&&e.cars.length>=2;this.renderer.setScissorTest(!0);const K=[];if(this.projectedNameplates=[],O){const H=Math.floor(c*.5);this.cam1.aspect=H/Pe,this.cam2.aspect=(c-H)/Pe,this.applyChaseCamera(this.cam1,this.chaseState[0],0,e,s),this.applyChaseCamera(this.cam2,this.chaseState[1],1,e,s),this.cam1.updateProjectionMatrix(),this.cam2.updateProjectionMatrix(),this.renderer.setViewport(0,0,H,Pe),this.renderer.setScissor(0,0,H,Pe),this.renderer.render(this.scene,this.cam1),this.renderer.setViewport(H,0,c-H,Pe),this.renderer.setScissor(H,0,c-H,Pe),this.renderer.render(this.scene,this.cam2)}else{this.cam1.aspect=c/Pe;const H=this.computeChasePose(this.chaseState[0],u,e,s),F=ze*.5,j=760,re=Ye+245,Ie=ze*.5,ye=24,Q=Ye*.5,X=44,le=H.camX+(F-H.camX)*D,ve=H.camZ+(re-H.camZ)*D,xe=Math.sin(D*Math.PI)*58,Be=st(h,le,ve)+12,we=Math.max(Be,H.camY+(j-H.camY)*D+xe),Re=H.lookX+(Ie-H.lookX)*D,De=H.lookY+(ye-H.lookY)*D,$e=H.lookZ+(Q-H.lookZ)*D,z=H.fov+(X-H.fov)*D,tt=e.shakeAmount>.2?e.shakeAmount*.45*(1-D*.75):0;if(this.cam1.position.set(le+(Math.random()-.5)*tt,we+(Math.random()-.5)*tt,ve+(Math.random()-.5)*tt),this.cam1.lookAt(Re,De,$e),this.cam1.fov+=(z-this.cam1.fov)*Math.min(1,10*s),this.cam1.updateProjectionMatrix(),this.renderer.setViewport(0,0,c,Pe),this.renderer.setScissor(0,0,c,Pe),this.rtxEnabled&&a){const Ke=v[u];if(Ke){this.rtxProbePos.set(Ke.x,Ke.y+4.5,Ke.z);const _e=this.rtx.updateLiveReflections(this.rtxProbePos,((be=this.carRigs[u])==null?void 0:be.root)??null);if(_e)for(const oe of this.carRigs)oe.root.traverse(Se=>{Se instanceof Ae&&Se.material instanceof qe&&(Se.material.envMap=_e)});this.updateRtxDynamicCarLights(f,Ke,e.time)}const Te=f?Math.max(0,Math.min(1,(Math.hypot(f.vx,f.vy)-165)/135)):0;this.rtxSunWorldPos.set(le+d.sunDir[0]*3.5,we+d.sunDir[1]*3.5+140,ve+d.sunDir[2]*3.5),this.renderer.setScissorTest(!1),this.rtx.render({width:c,height:Pe,sunWorldPos:this.rtxSunWorldPos,sunColorHex:d.sunHex,nightMode:d.headlights,speedFrac:f!=null&&f.boosting?Math.max(.55,Te):Te})}else this.renderer.render(this.scene,this.cam1);const Ge=e.mode==="online";this.cam1.updateMatrixWorld();for(let Ke=0;Ke<e.cars.length;Ke++){if(Ke===u)continue;const Te=e.cars[Ke],_e=v[Ke];if(!Te||!_e||Te.crashTimer>0)continue;const oe=Te.powerUps.statusTimer>0&&Te.powerUps.statusBadge.length>0;if(!Ge&&!oe||(this.projVec.set(_e.x,_e.y+8.8,_e.z).project(this.cam1),this.projVec.z>1||this.projVec.z<-1))continue;const Se=(this.projVec.x*.5+.5)*c,A=(-this.projVec.y*.5+.5)*Pe+ue;Se<-60||Se>c+60||A<24||A>l-24||this.projectedNameplates.push({carId:Te.id,name:Te.name,color:Te.primaryColor,isRemote:!!Te.isRemoteHuman,screenX:Se,screenY:A,statusBadge:oe?Te.powerUps.statusBadge:void 0,statusColor:oe?Te.powerUps.statusColor:void 0})}}return this.renderer.setScissorTest(!1),K}}function gn(n,e,t=1337){let i=n*374761393+e*668265263+t*1442695041|0;return i=(i^i>>>13)*1274126177,((i^i>>>16)>>>0)/4294967296}const Vy=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];function $o(n,e){return Vy[(e&3)<<2|n&3]/16}function nh(n,e,t,i,s){const r=s*s,a=r*s;return .5*(2*e+(-n+t)*s+(2*n-5*e+4*t-i)*r+(-n+3*e-3*t+i)*a)}function Wy(n){const e=n.points,t=e.length,i=24,s=[];for(let d=0;d<t;d++){const u=e[(d-1+t)%t],f=e[d],p=e[(d+1)%t],v=e[(d+2)%t],m=f.width??n.defaultWidth,g=p.width??n.defaultWidth;for(let M=0;M<i;M++){const b=M/i,x=nh(u.x,f.x,p.x,v.x,b),E=nh(u.y,f.y,p.y,v.y,b),T=m+(g-m)*b,y=(b<.5||p.surface===f.surface,f.surface),w=!!(f.bridge&&p.bridge)||!!(f.bridge&&b<.72)||!!(p.bridge&&b>.28);s.push({x,y:E,halfWidth:T,surface:y,bridge:w,kerb:f.kerb??"yellow-black",segIdx:d,segFrac:b})}}const r=new Float64Array(s.length+1);for(let d=0;d<s.length;d++){const u=s[d],f=s[(d+1)%s.length];r[d+1]=r[d]+Math.hypot(f.x-u.x,f.y-u.y)}const a=r[s.length],o=640,c=[],l=[];let h=0;for(let d=0;d<o;d++){const u=d/o*a;for(;h<s.length-1&&r[h+1]<u;)h++;const f=Math.max(1e-6,r[h+1]-r[h]),p=(u-r[h])/f,v=s[h],m=s[(h+1)%s.length];c.push({x:v.x+(m.x-v.x)*p,y:v.y+(m.y-v.y)*p,tx:1,ty:0,nx:0,ny:1,halfWidth:v.halfWidth+(m.halfWidth-v.halfWidth)*p,surface:p<.5?v.surface:m.surface,bridge:v.bridge||m.bridge,curvature:0,distFromStart:u,t:d/o}),l.push(v.kerb)}for(let d=0;d<o;d++){const u=c[(d-2+o)%o],f=c[(d+2)%o],p=f.x-u.x,v=f.y-u.y,m=Math.hypot(p,v)||1;c[d].tx=p/m,c[d].ty=v/m,c[d].nx=-c[d].ty,c[d].ny=c[d].tx}for(let d=0;d<o;d++){const u=c[(d-6+o)%o],f=c[(d+6)%o];c[d].curvature=u.tx*f.ty-u.ty*f.tx}return{nodes:c,kerbs:l,totalLength:a}}function pe(n,e,t){return{r:n,g:e,b:t}}function Xy(n){switch(n){case"alpine":return{grass1:pe(42,146,52),grass2:pe(33,126,44),grass3:pe(56,166,62),hillDark:pe(25,98,36),wallTop:pe(224,232,240),wallSide:pe(118,130,148),treeLight:pe(46,140,56),treeMid:pe(28,102,42),treeDark:pe(16,66,28)};case"forest":return{grass1:pe(34,104,42),grass2:pe(26,84,34),grass3:pe(46,122,48),hillDark:pe(19,64,26),wallTop:pe(168,118,72),wallSide:pe(96,64,36),treeLight:pe(40,118,46),treeMid:pe(22,82,32),treeDark:pe(12,52,22)};case"highland":return{grass1:pe(52,98,56),grass2:pe(42,82,48),grass3:pe(68,114,62),hillDark:pe(31,62,38),wallTop:pe(160,168,174),wallSide:pe(94,102,110),treeLight:pe(54,102,54),treeMid:pe(36,76,40),treeDark:pe(20,48,26)};case"canyon":return{grass1:pe(186,108,62),grass2:pe(162,88,48),grass3:pe(206,128,76),hillDark:pe(128,64,36),wallTop:pe(232,206,162),wallSide:pe(148,108,72),treeLight:pe(92,138,64),treeMid:pe(62,104,44),treeDark:pe(38,68,28)};case"monte":return{grass1:pe(172,198,218),grass2:pe(146,176,202),grass3:pe(202,222,238),hillDark:pe(110,138,168),wallTop:pe(226,234,242),wallSide:pe(118,136,158),treeLight:pe(180,212,226),treeMid:pe(44,94,78),treeDark:pe(22,56,52)};case"rallycross":return{grass1:pe(48,138,56),grass2:pe(38,118,46),grass3:pe(62,156,66),hillDark:pe(28,92,36),wallTop:pe(234,238,244),wallSide:pe(124,132,146),treeLight:pe(56,146,62),treeMid:pe(32,106,42),treeDark:pe(18,68,28)};case"sakura":return{grass1:pe(54,128,68),grass2:pe(42,108,56),grass3:pe(74,148,86),hillDark:pe(32,78,48),wallTop:pe(248,224,234),wallSide:pe(146,110,126),treeLight:pe(255,192,220),treeMid:pe(242,132,176),treeDark:pe(168,72,114)};case"midnight":return{grass1:pe(24,32,48),grass2:pe(18,24,38),grass3:pe(32,42,62),hillDark:pe(12,18,30),wallTop:pe(56,214,245),wallSide:pe(30,44,68),treeLight:pe(56,220,248),treeMid:pe(38,92,146),treeDark:pe(18,34,62)};case"aurora":return{grass1:pe(146,186,206),grass2:pe(122,164,188),grass3:pe(176,214,228),hillDark:pe(74,112,138),wallTop:pe(168,248,228),wallSide:pe(62,98,122),treeLight:pe(138,238,218),treeMid:pe(34,96,86),treeDark:pe(18,54,58)};case"sahara":return{grass1:pe(216,166,94),grass2:pe(196,144,76),grass3:pe(234,188,116),hillDark:pe(154,102,48),wallTop:pe(245,224,178),wallSide:pe(168,126,72),treeLight:pe(196,148,86),treeMid:pe(148,102,54),treeDark:pe(98,64,34)};case"autumn":return{grass1:pe(136,112,44),grass2:pe(116,92,34),grass3:pe(164,128,48),hillDark:pe(88,64,26),wallTop:pe(214,152,92),wallSide:pe(118,72,38),treeLight:pe(246,168,38),treeMid:pe(218,88,30),treeDark:pe(146,38,24)};case"volcano":return{grass1:pe(56,48,52),grass2:pe(42,36,40),grass3:pe(78,56,52),hillDark:pe(28,24,28),wallTop:pe(252,124,48),wallSide:pe(74,42,38),treeLight:pe(255,110,42),treeMid:pe(72,56,58),treeDark:pe(32,26,30)};case"nordic":return{grass1:pe(54,144,64),grass2:pe(44,124,54),grass3:pe(72,164,78),hillDark:pe(32,94,44),wallTop:pe(236,238,242),wallSide:pe(134,140,150),treeLight:pe(78,162,74),treeMid:pe(38,112,48),treeDark:pe(20,68,32)};case"jungle":return{grass1:pe(24,108,44),grass2:pe(18,86,34),grass3:pe(38,134,54),hillDark:pe(12,58,24),wallTop:pe(154,134,96),wallSide:pe(84,68,44),treeLight:pe(44,154,62),treeMid:pe(20,104,40),treeDark:pe(10,58,24)};case"mediterranean":return{grass1:pe(174,164,126),grass2:pe(150,140,104),grass3:pe(208,200,174),hillDark:pe(118,112,82),wallTop:pe(246,248,252),wallSide:pe(166,178,192),treeLight:pe(92,126,66),treeMid:pe(62,94,46),treeDark:pe(38,62,30)};case"glacier":return{grass1:pe(182,216,238),grass2:pe(152,192,222),grass3:pe(216,238,250),hillDark:pe(94,138,176),wallTop:pe(228,246,255),wallSide:pe(104,156,198),treeLight:pe(164,228,252),treeMid:pe(72,146,184),treeDark:pe(36,86,124)}}}function ih(n,e,t,i){const s=gn(e,t,71),r=$o(e,t);switch(n){case S.Tarmac:{const a=s>.78?58:s<.2?42:49,o=i>.88?-6:0;return pe(a+o,a+2+o,a+10+o)}case S.WetTarmac:{const a=(e+t*2)%19<2&&s>.45?18:0,o=s>.75?44:36;return pe(o+a*.7,o+10+a*.9,o+24+a*1.1)}case S.Gravel:{const a=Math.abs(i-.42)<.16?-12:0,o=s>.88?22:s<.14?-18:r>.55?6:-4;return pe(172+o+a,132+o*.8+a,84+o*.6+a*.7)}case S.Mud:{if(Math.sin(e*.14+t*.09)+Math.cos(e*.08-t*.16)>1.15)return s>.8?pe(104,86,72):pe(62,42,26);const o=s>.82?14:s<.18?-14:0;return pe(92+o,58+o*.7,32+o*.5)}case S.Water:{if((e*2+t*3)%16<2&&s>.35||s>.93)return pe(198,240,255);const o=i<.55?-10:8;return pe(38+o,128+o,186+o)}case S.Snow:{if(Math.abs(i-.4)<.18)return s>.7?pe(174,210,238):pe(148,190,224);const o=s>.9?16:s<.2?-12:0;return pe(222+o,234+o,246+o)}case S.Oil:{const a=e+t&7;return a===0&&s>.5?pe(82,52,110):a===3&&s>.5?pe(44,90,96):pe(24,22,32)}case S.Ramp:return pe(164,114,60);default:return pe(60,60,60)}}function sh(n,e,t,i){let s=1/0,r=-1,a=0,o=0;for(let f=0;f<i.length;f++){const p=i[f],v=t[p],m=t[(p+1)%t.length],g=m.x-v.x,M=m.y-v.y,b=g*g+M*M;let x=b>1e-6?((n-v.x)*g+(e-v.y)*M)/b:0;x<0?x=0:x>1&&(x=1);const E=v.x+g*x,T=v.y+M*x,y=n-E,w=e-T,D=y*y+w*w;D<s&&(s=D,r=p,a=E,o=T)}if(r<0)return null;const c=t[r],l=n-a,h=e-o,d=Math.sqrt(s),u=l*c.nx+h*c.ny;return{dist:d,signedDist:u,nodeIdx:r,node:c,nearX:a,nearY:o}}function rh(n,e,t,i){const s=Math.ceil(ze/t),r=Math.ceil(Ye/t),a=Array.from({length:s*r},()=>[]);for(let o=0;o<n.length;o++){const c=n[o],l=n[(o+1)%n.length];if(e){if(!c.bridge&&!l.bridge)continue}else if(c.bridge&&l.bridge)continue;const h=Math.max(c.halfWidth,l.halfWidth)+i,d=Math.max(0,Math.floor((Math.min(c.x,l.x)-h)/t)),u=Math.min(s-1,Math.floor((Math.max(c.x,l.x)+h)/t)),f=Math.max(0,Math.floor((Math.min(c.y,l.y)-h)/t)),p=Math.min(r-1,Math.floor((Math.max(c.y,l.y)+h)/t));for(let v=f;v<=p;v++)for(let m=d;m<=u;m++)a[v*s+m].push(o)}return{cols:s,rows:r,cells:a}}function $y(n,e,t,i,s,r){const a=Math.round(e),o=Math.round(t);if(n.fillStyle="rgba(0,0,0,0.28)",n.fillRect(a-i+2,o-i+4,i*2,i*2-2),r==="canyon"||r==="sahara"||r==="volcano"){n.fillStyle="#8a4c2d",n.fillRect(a-i,o-i+1,i*2,i*2-2),n.fillStyle="#c47a49",n.fillRect(a-i+1,o-i,i*2-3,i*2-4),n.fillStyle="#e6a56e",n.fillRect(a-i+2,o-i+1,Math.max(2,i-2),Math.max(2,i-2));return}n.fillStyle=`rgb(${s.treeDark.r},${s.treeDark.g},${s.treeDark.b})`,n.fillRect(a-i,o-i+2,i*2,i*2-3),n.fillRect(a-i+2,o-i,i*2-4,i*2),n.fillStyle=`rgb(${s.treeMid.r},${s.treeMid.g},${s.treeMid.b})`,n.fillRect(a-i+1,o-i+1,i*2-3,i*2-4),n.fillStyle=`rgb(${s.treeLight.r},${s.treeLight.g},${s.treeLight.b})`,n.fillRect(a-i+2,o-i+1,Math.max(3,i),Math.max(3,i)),n.fillStyle=r==="monte"?"#f0f8ff":"#96df7c",n.fillRect(a-1,o-i+2,2,2)}function Yy(n,e,t,i,s){n.save(),n.translate(Math.round(e),Math.round(t)),n.rotate(i),n.fillStyle="rgba(0,0,0,0.4)",n.fillRect(-5,-2,12,6),n.fillStyle="#181c24",n.fillRect(-6,-3,12,5),n.fillStyle=s?"#ffd54f":"#ff4c3b",n.fillRect(-5,-2,10,3),n.fillStyle="#ffffff",n.fillRect(-2,-2,2,3),n.fillRect(2,-2,2,3),n.restore()}function qy(n){const{nodes:e,kerbs:t,totalLength:i}=Wy(n),s=Xy(n.biome),r=[];let a=!1,o=0;for(let O=0;O<e.length;O++)if(e[O].bridge&&!a)a=!0,o=O;else if(!e[O].bridge&&a){a=!1;const K=e[o],de=e[O-1];r.push({startIdx:o,endIdx:O-1,entryX:K.x,entryY:K.y,exitX:de.x,exitY:de.y,style:n.biome==="forest"||n.biome==="sakura"||n.biome==="autumn"||n.biome==="jungle"?"wood":"stone"})}const c=ze*Ye,l=new Uint8Array(c),h=new Uint8Array(c),d=new Int8Array(c),u=new Int8Array(c),f=new Int8Array(c),p=new Int8Array(c),v=document.createElement("canvas");v.width=ze,v.height=Ye;const m=v.getContext("2d"),g=m.createImageData(ze,Ye),M=g.data,b=document.createElement("canvas");b.width=ze,b.height=Ye;const x=b.getContext("2d"),E=x.createImageData(ze,Ye),T=E.data,y=32,w=rh(e,!1,y,22),D=rh(e,!0,y,20),R=n.patches.map(O=>{const K=Math.floor((O.t%1+1)%1*e.length)%e.length,de=e[K];return{cx:de.x+de.nx*O.lateralFrac*de.halfWidth,cy:de.y+de.ny*O.lateralFrac*de.halfWidth,rx:O.radiusX,ry:O.radiusY,surface:O.surface,bridge:de.bridge}}),P=n.ramps.map(O=>{const K=Math.floor((O.t%1+1)%1*e.length)%e.length,de=e[K];return{x:de.x,y:de.y,tx:de.tx,ty:de.ty,halfLen:O.length*.5,halfWidth:de.halfWidth*O.widthFrac,launchVz:O.launchVz}});for(let O=0;O<Ye;O++){const K=Math.floor(O/y);for(let de=0;de<ze;de++){const be=O*ze+de,H=be*4,F=Math.floor(de/y),j=w.cells[K*w.cols+F],re=j.length>0?sh(de,O,e,j):null,Ie=Math.sin(de*.025+O*.018)*.5+Math.cos(de*.015-O*.032)*.5,ye=gn(de,O,29),Q=$o(de,O);let X=Ie>.35+Q*.25?s.grass3:Ie<-.35+Q*.2?s.hillDark:Q>.5?s.grass1:s.grass2;ye>.96&&(X=s.grass3);let le=X.r,ve=X.g,xe=X.b;if(re){const{dist:Be,nodeIdx:we,node:Re,nearX:De,nearY:$e}=re,z=Re.halfWidth,tt=De-de,Ge=$e-O,Ke=Be>1e-4?1/Be:0;if(d[be]=Math.round(tt*Ke*127),u[be]=Math.round(Ge*Ke*127),Be<=z){const Te=e[(we+3)%e.length],_e=e[(we-3+e.length)%e.length];let oe=Re.surface;Te.surface!==oe&&gn(de,O,91)>.62?oe=Te.surface:_e.surface!==oe&&gn(de,O,97)>.68&&(oe=_e.surface);for(let A=0;A<R.length;A++){const _=R[A];if(_.bridge)continue;const U=(de-_.cx)/_.rx,ie=(O-_.cy)/_.ry;U*U+ie*ie<.82+$o(de,O)*.36&&(oe=_.surface)}for(let A=0;A<P.length;A++){const _=P[A],U=de-_.x,ie=O-_.y,W=U*_.tx+ie*_.ty,te=Math.abs(-U*_.ty+ie*_.tx);Math.abs(W)<=_.halfLen&&te<=_.halfWidth&&(oe=S.Ramp)}l[be]=oe;const Se=ih(oe,de,O,Be/z);le=Se.r,ve=Se.g,xe=Se.b,(oe===S.Tarmac||oe===S.WetTarmac)&&Be<1.3&&(Math.floor(Re.distFromStart/10)&1)===0&&(le=212,ve=204,xe=152),(oe===S.Tarmac||oe===S.WetTarmac)&&Be>z-1.6&&(le=208,ve=214,xe=224)}else if(Be<=z+5.2){l[be]=S.Wall;const Te=Be-z,_e=Math.floor(Re.distFromStart/7)&1,oe=t[we];Te<2.2?oe==="yellow-black"?_e===0?(le=242,ve=204,xe=48):(le=26,ve=28,xe=34):oe==="red-white"?_e===0?(le=224,ve=48,xe=42):(le=240,ve=242,xe=248):oe==="wood"?(le=_e===0?156:124,ve=_e===0?104:78,xe=_e===0?58:42):(le=_e===0?174:142,ve=_e===0?180:148,xe=_e===0?188:156):Te<4?(le=s.wallTop.r,ve=s.wallTop.g,xe=s.wallTop.b):(le=s.wallSide.r,ve=s.wallSide.g,xe=s.wallSide.b)}else Be<=z+8.5?(l[be]=S.Wall,le=Math.round(le*.56),ve=Math.round(ve*.56),xe=Math.round(xe*.56)):l[be]=S.Wall}else l[be]=S.Wall;M[H]=le,M[H+1]=ve,M[H+2]=xe,M[H+3]=255}}if(r.length>0)for(let O=0;O<Ye;O++){const K=Math.floor(O/y);for(let de=0;de<ze;de++){const be=Math.floor(de/y),H=D.cells[K*D.cols+be];if(H.length===0)continue;const F=sh(de,O,e,H);if(!F)continue;const j=O*ze+de,re=j*4,{dist:Ie,node:ye,nearX:Q,nearY:X}=F;let le=!1;for(let Re=0;Re<r.length;Re++){const De=r[Re],$e=e[De.startIdx],z=e[De.endIdx],tt=(de-$e.x)*$e.tx+(O-$e.y)*$e.ty>=-2,Ge=(de-z.x)*z.tx+(O-z.y)*z.ty<=2;if(tt&&Ge){le=!0;break}}if(!le)continue;const ve=ye.halfWidth,xe=Q-de,Be=X-O,we=Ie>1e-4?1/Ie:0;if(f[j]=Math.round(xe*we*127),p[j]=Math.round(Be*we*127),Ie<=ve){h[j]=ye.surface;let Re;if(n.biome==="forest"){const z=Math.floor(ye.distFromStart/4)&1,tt=Math.floor(ye.distFromStart)%4===0,Ge=gn(de,O,55);if(tt)Re=pe(78,50,28);else{const Ke=z?148:132,Te=Ge>.7?10:Ge<.25?-10:0;Re=pe(Ke+Te,Ke*.68+Te,Ke*.4+Te)}}else Re=ih(ye.surface,de,O,Ie/ve),Ie<1.3&&(Math.floor(ye.distFromStart/10)&1)===0&&(Re=pe(224,212,152));T[re]=Re.r,T[re+1]=Re.g,T[re+2]=Re.b,T[re+3]=255;const De=de+5,$e=O+6;if(De<ze&&$e<Ye){const z=($e*ze+De)*4;M[z]=Math.round(M[z]*.52),M[z+1]=Math.round(M[z+1]*.52),M[z+2]=Math.round(M[z+2]*.52)}}else if(Ie<=ve+4.5){h[j]=S.Wall;const Re=Math.floor(ye.distFromStart/9)&1;n.biome==="forest"?(T[re]=Re?192:132,T[re+1]=Re?136:86,T[re+2]=Re?78:46):(T[re]=Re?236:210,T[re+1]=Re?240:54,T[re+2]=Re?246:46),T[re+3]=255}}}m.putImageData(g,0,0),x.putImageData(E,0,0);for(const O of P){m.save(),m.translate(Math.round(O.x),Math.round(O.y)),m.rotate(Math.atan2(O.ty,O.tx)),m.fillStyle="#3b2616",m.fillRect(-O.halfLen-1,-O.halfWidth-1,O.halfLen*2+2,O.halfWidth*2+2),m.fillStyle="#a36b38",m.fillRect(-O.halfLen,-O.halfWidth,O.halfLen*2,O.halfWidth*2),m.fillStyle="#7d4d24";for(let K=-O.halfLen+3;K<O.halfLen;K+=5)m.fillRect(K,-O.halfWidth,1,O.halfWidth*2);m.fillStyle="#ffe052";for(let K=-O.halfLen+4;K<O.halfLen-4;K+=7)m.fillRect(K,-5,3,2),m.fillRect(K+2,-3,3,2),m.fillRect(K+4,-1,3,2),m.fillRect(K+2,1,3,2),m.fillRect(K,3,3,2);m.fillStyle="#fff5b8",m.fillRect(O.halfLen-2,-O.halfWidth,2,O.halfWidth*2),m.restore()}const k=e[0];m.save(),m.translate(Math.round(k.x),Math.round(k.y)),m.rotate(Math.atan2(k.ty,k.tx));const N=Math.round(k.halfWidth);for(let O=-N+2;O<N-2;O+=4){const K=Math.floor((O+N)/4);m.fillStyle=(K&1)===0?"#f4f7fc":"#151820",m.fillRect(-3,O,3,4),m.fillStyle=(K&1)===0?"#151820":"#f4f7fc",m.fillRect(0,O,3,4)}m.fillStyle="#ffd64d";const L=[{x:-16,y:-9},{x:-16,y:5},{x:-30,y:-9},{x:-30,y:5}];for(const O of L)m.fillRect(O.x,O.y-3,7,1),m.fillRect(O.x+6,O.y-3,1,7),m.fillRect(O.x,O.y+3,7,1);m.fillStyle="#1b202c",m.fillRect(-3,-N-6,6,5),m.fillRect(-3,N+1,6,5),m.fillStyle="#f2c94c",m.fillRect(-2,-N-5,4,3),m.fillRect(-2,N+2,4,3),m.restore(),x.save(),x.translate(Math.round(k.x),Math.round(k.y)),x.rotate(Math.atan2(k.ty,k.tx)),x.fillStyle="rgba(0,0,0,0.35)",x.fillRect(-1,-N-2,7,N*2+4),x.fillStyle="#20293d",x.fillRect(-4,-N-4,8,N*2+8),x.fillStyle="#d93829",x.fillRect(-3,-N-2,6,N*2+4),x.fillStyle="#ffe169",x.fillRect(-2,-N+3,4,N*2-6),x.fillStyle="#141926",x.fillRect(-1,-N+5,2,N*2-10),x.restore();let V=-24;for(let O=0;O<e.length;O+=6){const K=e[O];if(!K.bridge&&Math.abs(K.curvature)>.34&&O-V>=22){const de=K.curvature>0?-1:1,be=K.x+K.nx*de*(K.halfWidth+10),H=K.y+K.ny*de*(K.halfWidth+10);if(be>14&&be<ze-14&&H>14&&H<Ye-14){const F=Math.round(be),j=Math.round(H);l[j*ze+F]===S.Wall&&(Yy(m,be,H,Math.atan2(K.ty,K.tx),K.curvature<0),V=O)}}}const Y=[],G=["#ff5252","#ffd740","#40c4ff","#69f0ae","#ff80ab","#ffffff"];for(let O=18;O<Ye-14;O+=24)for(let K=18;K<ze-14;K+=24){const de=K+Math.round((gn(K,O,301)-.5)*12),be=O+Math.round((gn(K,O,307)-.5)*12);if(de<12||de>=ze-12||be<12||be>=Ye-12)continue;let H=999;for(let F=0;F<e.length;F+=4){const j=Math.hypot(de-e[F].x,be-e[F].y)-e[F].halfWidth;j<H&&(H=j)}if(H>14&&H<28&&gn(K,O,409)>.72&&Y.length<56)for(let F=0;F<2;F++)Y.push({x:de+F*5-2,y:be+(F&1)*2,color:G[Math.floor(gn(K+F,O,503)*G.length)],phase:gn(K,O+F,509)*Math.PI*2});else if(H>18&&gn(K,O,313)>.36){const F=6+Math.floor(gn(K,O,317)*5);$y(m,de,be,F,s,n.biome)}}const ae=n.wrenchTs.map((O,K)=>{const de=Math.floor((O%1+1)%1*e.length)%e.length,be=e[de],H=K%2===0?.35:-.35;return{x:be.x+be.nx*H*be.halfWidth,y:be.y+be.ny*H*be.halfWidth,layer:be.bridge?1:0}}),$=[];let se=16;for(let O=20;O<e.length-16;O+=4){const K=e[O];if(!K.bridge&&Math.abs(K.curvature)>.24&&O-se>=18){const de=K.curvature>0?1:-1,be=-de;for(const H of[-2,0,2]){const F=e[(O+H+e.length)%e.length];F.bridge||$.push({x:F.x+F.nx*de*(F.halfWidth-4.5),y:F.y+F.ny*de*(F.halfWidth-4.5),layer:0,kind:"cone"})}Math.abs(K.curvature)>.34&&$.push({x:K.x+K.nx*be*(K.halfWidth-5.5),y:K.y+K.ny*be*(K.halfWidth-5.5),layer:0,kind:"haybale"}),se=O}}const q=[],ue=6+Math.floor(Math.random()*3);let Pe=0;for(;q.length<ue&&Pe<140;){Pe++;const O=24+Math.floor(Math.random()*(e.length-44)),K=e[O];if(K.bridge||K.surface===S.Ramp||K.surface===S.Water)continue;let de=!1;for(const X of P)if(Math.hypot(K.x-X.x,K.y-X.y)<X.halfLen+45){de=!0;break}if(!de){for(const X of q)if(Math.hypot(K.x-X.x,K.y-X.y)<165){de=!0;break}}if(de)continue;const be=K.surface===S.Gravel||K.surface===S.Mud||K.surface===S.Snow;if(!be&&Math.random()<.6)continue;const H=Math.random(),F=be&&H>.8?"washboard":H>.38?"pothole":"bump",j=F==="washboard"?(Math.random()-.5)*.25:(Math.random()-.5)*1.25,re=K.x+K.nx*j*(K.halfWidth-7),Ie=K.y+K.ny*j*(K.halfWidth-7),ye=F==="washboard"?K.halfWidth*.52:F==="pothole"?4+Math.random()*2.8:4.5+Math.random()*2.8,Q=.7+Math.random()*.45;if(q.push({x:re,y:Ie,tx:K.tx,ty:K.ty,radius:ye,kind:F,severity:Q,layer:0}),m.save(),m.translate(re,Ie),m.rotate(Math.atan2(K.ty,K.tx)),F==="pothole"){const X=Math.round(ye*1.15),le=Math.round(ye*.85);m.fillStyle=K.surface===S.Tarmac||K.surface===S.WetTarmac?"#6d7787":"#bfa074",m.fillRect(-X,-le,X*2,le*2),m.fillStyle=n.biome==="highland"||K.surface===S.WetTarmac?"#192a3d":"#1b1612",m.fillRect(-X+2,-le+2,X*2-4,le*2-4),(n.biome==="highland"||K.surface===S.WetTarmac||K.surface===S.Mud)&&(m.fillStyle="#4e8cc2",m.fillRect(-X+4,-le+3,Math.max(3,X-3),Math.max(2,le-4)))}else if(F==="bump"){const X=Math.round(ye*.75),le=Math.round(ye*1.1);m.fillStyle="rgba(0, 0, 0, 0.32)",m.fillRect(-X+2,-le+2,X*2,le*2),m.fillStyle=K.surface===S.Snow?"#eef7ff":K.surface===S.Tarmac||K.surface===S.WetTarmac?"#525b6b":"#c79f6b",m.fillRect(-X,-le,X*2-1,le*2-1),m.fillStyle=K.surface===S.Snow?"#ffffff":"rgba(255, 244, 214, 0.45)",m.fillRect(-X+1,-le+1,Math.max(2,X),le*2-3)}else{const X=Math.round(ye*.85);for(let le=-2;le<=2;le++){const ve=le*5;m.fillStyle="rgba(20, 14, 8, 0.36)",m.fillRect(ve,-X,2,X*2),m.fillStyle=K.surface===S.Snow?"rgba(255,255,255,0.55)":"rgba(235, 206, 158, 0.45)",m.fillRect(ve-2,-X,2,X*2)}}m.restore()}return{def:n,nodes:e,totalLength:i,bridges:r,ramps:P,spectators:Y,propSpawns:$,roadBumps:q,groundCanvas:v,bridgeCanvas:b,groundSurface:l,bridgeSurface:h,groundNormalX:d,groundNormalY:u,bridgeNormalX:f,bridgeNormalY:p,wrenchSpots:ae,startNode:k}}function Qt(n){const e=ze/544,t=Ye/332;return n.map(i=>({...i,x:Math.round(i.x*e),y:Math.round((i.y-28)*t),width:i.width?Math.round(i.width*1.28):void 0}))}const Mt=[{id:"alpine-hairpins",name:"Alpine Hairpins",subtitle:"Long tarmac switchbacks into a sweeping gravel pass & creek",biome:"alpine",weather:"clear",defaultWidth:32,featuredSurfaces:[S.Tarmac,S.Gravel,S.Water],parLapSec:29,points:Qt([{x:148,y:320,surface:S.Tarmac,kerb:"yellow-black"},{x:320,y:320,surface:S.Tarmac,kerb:"yellow-black"},{x:458,y:316,surface:S.Tarmac,kerb:"yellow-black"},{x:492,y:266,surface:S.Tarmac,kerb:"red-white"},{x:472,y:214,surface:S.Gravel,kerb:"red-white"},{x:356,y:214,surface:S.Gravel,kerb:"yellow-black"},{x:334,y:158,surface:S.Gravel,kerb:"red-white"},{x:452,y:142,surface:S.Gravel,kerb:"yellow-black"},{x:490,y:92,surface:S.Tarmac,kerb:"red-white"},{x:438,y:58,surface:S.Tarmac,kerb:"yellow-black"},{x:270,y:58,surface:S.Tarmac,kerb:"yellow-black"},{x:108,y:60,surface:S.Gravel,kerb:"red-white"},{x:56,y:96,surface:S.Gravel,kerb:"red-white"},{x:74,y:148,surface:S.Water,kerb:"wood"},{x:204,y:162,surface:S.Gravel,kerb:"yellow-black"},{x:222,y:226,surface:S.Tarmac,kerb:"red-white"},{x:104,y:234,surface:S.Tarmac,kerb:"red-white"},{x:56,y:274,surface:S.Tarmac,kerb:"yellow-black"},{x:84,y:316,surface:S.Tarmac,kerb:"yellow-black"}]),patches:[{t:.25,lateralFrac:-.32,radiusX:22,radiusY:16,surface:S.Mud},{t:.67,lateralFrac:0,radiusX:28,radiusY:20,surface:S.Water},{t:.87,lateralFrac:.25,radiusX:16,radiusY:12,surface:S.Oil}],ramps:[{t:.07,length:28,widthFrac:.72,launchVz:78},{t:.49,length:26,widthFrac:.72,launchVz:74}],wrenchTs:[.27,.56,.82]},{id:"timber-creek",name:"Timber Creek",subtitle:"Forest gravel figure-8 with wooden bridge & mud bogs",biome:"forest",weather:"clear",defaultWidth:32,featuredSurfaces:[S.Gravel,S.Mud,S.Tarmac],parLapSec:28,points:Qt([{x:106,y:318,surface:S.Gravel,kerb:"wood"},{x:196,y:318,surface:S.Gravel,kerb:"wood"},{x:236,y:262,surface:S.Gravel,bridge:!0,kerb:"wood"},{x:272,y:190,surface:S.Gravel,bridge:!0,kerb:"wood"},{x:314,y:120,surface:S.Gravel,bridge:!0,kerb:"wood"},{x:392,y:62,surface:S.Tarmac,kerb:"red-white"},{x:474,y:78,surface:S.Gravel,kerb:"wood"},{x:492,y:162,surface:S.Mud,kerb:"wood"},{x:486,y:258,surface:S.Gravel,kerb:"wood"},{x:422,y:318,surface:S.Mud,kerb:"wood"},{x:344,y:276,surface:S.Gravel,kerb:"wood"},{x:272,y:190,surface:S.Mud,kerb:"wood"},{x:204,y:112,surface:S.Gravel,kerb:"wood"},{x:128,y:62,surface:S.Tarmac,kerb:"red-white"},{x:64,y:94,surface:S.Gravel,kerb:"wood"},{x:56,y:184,surface:S.Mud,kerb:"wood"},{x:62,y:278,surface:S.Gravel,kerb:"wood"}]),patches:[{t:.44,lateralFrac:-.25,radiusX:25,radiusY:18,surface:S.Mud},{t:.65,lateralFrac:0,radiusX:26,radiusY:20,surface:S.Mud},{t:.89,lateralFrac:.25,radiusX:24,radiusY:17,surface:S.Mud}],ramps:[{t:.4,length:28,widthFrac:.72,launchVz:80}],wrenchTs:[.35,.56,.85]},{id:"highland-downpour",name:"Highland Downpour",subtitle:"Rain-soaked tarmac, river crossings & muddy stone bends",biome:"highland",weather:"rain",defaultWidth:32,featuredSurfaces:[S.WetTarmac,S.Water,S.Mud],parLapSec:31,points:Qt([{x:176,y:320,surface:S.WetTarmac,kerb:"stone"},{x:374,y:320,surface:S.WetTarmac,kerb:"stone"},{x:482,y:300,surface:S.WetTarmac,kerb:"red-white"},{x:492,y:226,surface:S.Water,kerb:"stone"},{x:406,y:206,surface:S.Mud,kerb:"stone"},{x:376,y:152,surface:S.WetTarmac,kerb:"stone"},{x:478,y:134,surface:S.WetTarmac,kerb:"red-white"},{x:474,y:66,surface:S.WetTarmac,kerb:"stone"},{x:372,y:60,surface:S.Gravel,kerb:"stone"},{x:304,y:116,surface:S.Mud,kerb:"stone"},{x:230,y:116,surface:S.Mud,kerb:"stone"},{x:166,y:60,surface:S.WetTarmac,kerb:"red-white"},{x:76,y:68,surface:S.WetTarmac,kerb:"stone"},{x:56,y:138,surface:S.Water,kerb:"stone"},{x:136,y:182,surface:S.Mud,kerb:"stone"},{x:242,y:196,surface:S.WetTarmac,kerb:"stone"},{x:234,y:252,surface:S.WetTarmac,kerb:"red-white"},{x:108,y:248,surface:S.Gravel,kerb:"stone"},{x:56,y:284,surface:S.WetTarmac,kerb:"stone"},{x:94,y:318,surface:S.WetTarmac,kerb:"stone"}]),patches:[{t:.16,lateralFrac:0,radiusX:28,radiusY:20,surface:S.Water},{t:.49,lateralFrac:0,radiusX:26,radiusY:18,surface:S.Mud},{t:.67,lateralFrac:0,radiusX:28,radiusY:20,surface:S.Water},{t:.87,lateralFrac:.28,radiusX:18,radiusY:13,surface:S.Oil}],ramps:[{t:.05,length:28,widthFrac:.72,launchVz:78}],wrenchTs:[.23,.55,.83]},{id:"red-rock",name:"Red Rock Canyon",subtitle:"High-speed desert gravel, jump ramps & dust tornado",biome:"canyon",weather:"dust",hasTornado:!0,defaultWidth:34,featuredSurfaces:[S.Gravel,S.Tarmac,S.Mud],parLapSec:28.5,points:Qt([{x:166,y:320,surface:S.Tarmac,kerb:"yellow-black"},{x:370,y:320,surface:S.Tarmac,kerb:"yellow-black"},{x:484,y:292,surface:S.Gravel,kerb:"red-white"},{x:492,y:184,surface:S.Gravel,kerb:"yellow-black"},{x:468,y:76,surface:S.Gravel,kerb:"red-white"},{x:378,y:60,surface:S.Gravel,kerb:"yellow-black"},{x:326,y:136,surface:S.Mud,kerb:"wood"},{x:272,y:210,surface:S.Gravel,kerb:"yellow-black"},{x:216,y:136,surface:S.Gravel,kerb:"red-white"},{x:172,y:62,surface:S.Tarmac,kerb:"yellow-black"},{x:76,y:70,surface:S.Gravel,kerb:"red-white"},{x:56,y:152,surface:S.Gravel,kerb:"yellow-black"},{x:138,y:212,surface:S.Gravel,kerb:"yellow-black"},{x:62,y:268,surface:S.Gravel,kerb:"red-white"},{x:90,y:318,surface:S.Tarmac,kerb:"yellow-black"}]),patches:[{t:.42,lateralFrac:0,radiusX:28,radiusY:20,surface:S.Mud},{t:.77,lateralFrac:-.25,radiusX:24,radiusY:17,surface:S.Mud}],ramps:[{t:.08,length:30,widthFrac:.78,launchVz:82},{t:.22,length:30,widthFrac:.76,launchVz:78}],wrenchTs:[.27,.56,.87]},{id:"col-de-turini",name:"Col de Turini",subtitle:"Monte Carlo tarmac into icy snow hairpins & wet descent",biome:"monte",weather:"snow",defaultWidth:32,featuredSurfaces:[S.Tarmac,S.Snow,S.WetTarmac],parLapSec:30.5,points:Qt([{x:172,y:320,surface:S.Tarmac,kerb:"red-white"},{x:394,y:320,surface:S.Tarmac,kerb:"red-white"},{x:486,y:294,surface:S.WetTarmac,kerb:"red-white"},{x:482,y:224,surface:S.Snow,kerb:"stone"},{x:356,y:216,surface:S.Snow,kerb:"stone"},{x:338,y:154,surface:S.Snow,kerb:"red-white"},{x:472,y:142,surface:S.Snow,kerb:"stone"},{x:484,y:74,surface:S.Snow,kerb:"red-white"},{x:386,y:60,surface:S.Snow,kerb:"stone"},{x:256,y:62,surface:S.Snow,kerb:"red-white"},{x:108,y:64,surface:S.Snow,kerb:"red-white"},{x:56,y:104,surface:S.Snow,kerb:"stone"},{x:76,y:168,surface:S.WetTarmac,kerb:"red-white"},{x:204,y:176,surface:S.WetTarmac,kerb:"stone"},{x:212,y:238,surface:S.WetTarmac,kerb:"red-white"},{x:96,y:244,surface:S.Tarmac,kerb:"red-white"},{x:56,y:282,surface:S.Tarmac,kerb:"red-white"},{x:96,y:318,surface:S.Tarmac,kerb:"red-white"}]),patches:[{t:.27,lateralFrac:.15,radiusX:24,radiusY:16,surface:S.Snow},{t:.65,lateralFrac:-.2,radiusX:24,radiusY:16,surface:S.Water},{t:.89,lateralFrac:0,radiusX:18,radiusY:12,surface:S.Oil}],ramps:[{t:.08,length:28,widthFrac:.72,launchVz:78},{t:.51,length:26,widthFrac:.7,launchVz:74}],wrenchTs:[.31,.59,.84]},{id:"rallycross-finale",name:"Rallycross Finale",subtitle:"All surfaces in one long lap with stadium bridge & jump",biome:"rallycross",weather:"clear",defaultWidth:32,featuredSurfaces:[S.Tarmac,S.Gravel,S.Mud,S.Water,S.WetTarmac],parLapSec:28.5,points:Qt([{x:104,y:318,surface:S.Tarmac,kerb:"red-white"},{x:196,y:318,surface:S.Tarmac,kerb:"red-white"},{x:238,y:262,surface:S.Tarmac,bridge:!0,kerb:"red-white"},{x:274,y:190,surface:S.Tarmac,bridge:!0,kerb:"red-white"},{x:316,y:118,surface:S.Tarmac,bridge:!0,kerb:"red-white"},{x:398,y:62,surface:S.WetTarmac,kerb:"yellow-black"},{x:480,y:86,surface:S.WetTarmac,kerb:"red-white"},{x:492,y:184,surface:S.Gravel,kerb:"yellow-black"},{x:480,y:282,surface:S.Gravel,kerb:"red-white"},{x:406,y:318,surface:S.Gravel,kerb:"yellow-black"},{x:336,y:266,surface:S.Mud,kerb:"wood"},{x:274,y:190,surface:S.Water,kerb:"stone"},{x:204,y:112,surface:S.Gravel,kerb:"yellow-black"},{x:124,y:62,surface:S.WetTarmac,kerb:"red-white"},{x:60,y:102,surface:S.Gravel,kerb:"yellow-black"},{x:56,y:196,surface:S.Mud,kerb:"wood"},{x:64,y:286,surface:S.Tarmac,kerb:"red-white"}]),patches:[{t:.65,lateralFrac:0,radiusX:30,radiusY:22,surface:S.Water},{t:.61,lateralFrac:.15,radiusX:24,radiusY:17,surface:S.Mud},{t:.88,lateralFrac:-.2,radiusX:24,radiusY:17,surface:S.Mud}],ramps:[{t:.36,length:28,widthFrac:.74,launchVz:72}],wrenchTs:[.34,.56,.84]},{id:"kyoto-sakura",name:"Kyoto Sakura Touge",subtitle:"Spring cherry blossoms, steep mountain touge & downhill chute",biome:"sakura",weather:"petals",defaultWidth:32,featuredSurfaces:[S.Tarmac,S.Gravel,S.WetTarmac],parLapSec:30,points:Qt([{x:140,y:318,surface:S.Tarmac,kerb:"red-white"},{x:350,y:318,surface:S.Tarmac,kerb:"red-white"},{x:478,y:304,surface:S.Tarmac,kerb:"red-white"},{x:492,y:242,surface:S.Tarmac,kerb:"yellow-black"},{x:392,y:218,surface:S.Tarmac,kerb:"red-white"},{x:374,y:162,surface:S.Gravel,kerb:"wood"},{x:484,y:142,surface:S.Tarmac,kerb:"red-white"},{x:482,y:66,surface:S.Tarmac,kerb:"red-white"},{x:356,y:58,surface:S.Tarmac,kerb:"yellow-black"},{x:256,y:112,surface:S.WetTarmac,kerb:"wood"},{x:162,y:58,surface:S.Tarmac,kerb:"red-white"},{x:64,y:74,surface:S.Tarmac,kerb:"red-white"},{x:58,y:176,surface:S.Tarmac,kerb:"yellow-black"},{x:158,y:204,surface:S.Gravel,kerb:"wood"},{x:148,y:256,surface:S.Tarmac,kerb:"red-white"},{x:62,y:274,surface:S.Tarmac,kerb:"red-white"},{x:84,y:316,surface:S.Tarmac,kerb:"red-white"}]),patches:[{t:.53,lateralFrac:0,radiusX:24,radiusY:16,surface:S.Water},{t:.78,lateralFrac:.22,radiusX:20,radiusY:14,surface:S.Oil}],ramps:[{t:.07,length:28,widthFrac:.75,launchVz:82},{t:.67,length:28,widthFrac:.75,launchVz:86}],wrenchTs:[.28,.58,.85]},{id:"tokyo-midnight",name:"Tokyo Midnight",subtitle:"Neon-lit night rain, flat-out expressway straights & overpass",biome:"midnight",weather:"rain",defaultWidth:35,featuredSurfaces:[S.WetTarmac,S.Tarmac,S.Water],parLapSec:25.5,points:Qt([{x:108,y:318,surface:S.Tarmac,kerb:"red-white"},{x:276,y:318,surface:S.Tarmac,kerb:"red-white"},{x:446,y:318,surface:S.WetTarmac,kerb:"red-white"},{x:492,y:276,surface:S.WetTarmac,kerb:"yellow-black"},{x:492,y:176,surface:S.WetTarmac,kerb:"red-white"},{x:474,y:78,surface:S.WetTarmac,kerb:"yellow-black"},{x:386,y:58,surface:S.Tarmac,kerb:"red-white"},{x:272,y:58,surface:S.Tarmac,bridge:!0,kerb:"red-white"},{x:146,y:58,surface:S.Tarmac,kerb:"red-white"},{x:60,y:84,surface:S.WetTarmac,kerb:"yellow-black"},{x:58,y:162,surface:S.WetTarmac,kerb:"red-white"},{x:186,y:186,surface:S.WetTarmac,kerb:"yellow-black"},{x:186,y:244,surface:S.Tarmac,kerb:"red-white"},{x:64,y:256,surface:S.WetTarmac,kerb:"yellow-black"},{x:68,y:310,surface:S.Tarmac,kerb:"red-white"}]),patches:[{t:.24,lateralFrac:-.25,radiusX:26,radiusY:16,surface:S.Water},{t:.62,lateralFrac:.2,radiusX:22,radiusY:14,surface:S.Oil},{t:.84,lateralFrac:0,radiusX:24,radiusY:16,surface:S.Water}],ramps:[{t:.09,length:32,widthFrac:.8,launchVz:84},{t:.45,length:32,widthFrac:.8,launchVz:88}],wrenchTs:[.3,.56,.86]},{id:"lofoten-aurora",name:"Lofoten Aurora Ice",subtitle:"Arctic polar night, Northern Lights & steep snow-packed fjords",biome:"aurora",weather:"snow",defaultWidth:33,featuredSurfaces:[S.Snow,S.WetTarmac,S.Water],parLapSec:30,points:Qt([{x:152,y:318,surface:S.Snow,kerb:"stone"},{x:356,y:318,surface:S.Snow,kerb:"stone"},{x:484,y:292,surface:S.Snow,kerb:"red-white"},{x:490,y:196,surface:S.Snow,kerb:"stone"},{x:416,y:152,surface:S.WetTarmac,kerb:"red-white"},{x:486,y:84,surface:S.Snow,kerb:"stone"},{x:394,y:58,surface:S.Snow,kerb:"red-white"},{x:274,y:118,surface:S.Snow,kerb:"stone"},{x:166,y:58,surface:S.Snow,kerb:"red-white"},{x:64,y:74,surface:S.Snow,kerb:"stone"},{x:58,y:164,surface:S.Water,kerb:"stone"},{x:174,y:204,surface:S.Snow,kerb:"red-white"},{x:144,y:256,surface:S.WetTarmac,kerb:"stone"},{x:60,y:274,surface:S.Snow,kerb:"red-white"},{x:90,y:316,surface:S.Snow,kerb:"stone"}]),patches:[{t:.36,lateralFrac:0,radiusX:28,radiusY:18,surface:S.Snow},{t:.67,lateralFrac:0,radiusX:28,radiusY:20,surface:S.Water},{t:.89,lateralFrac:-.2,radiusX:20,radiusY:14,surface:S.Oil}],ramps:[{t:.08,length:30,widthFrac:.78,launchVz:84},{t:.48,length:28,widthFrac:.75,launchVz:80},{t:.75,length:28,widthFrac:.75,launchVz:82}],wrenchTs:[.25,.54,.83]},{id:"sahara-blitz",name:"Sahara Dune Blitz",subtitle:"Blazing sunset dunes, super-fast sand straights & desert tornado",biome:"sahara",weather:"dust",hasTornado:!0,defaultWidth:36,featuredSurfaces:[S.Gravel,S.Tarmac,S.Mud],parLapSec:26.5,points:Qt([{x:118,y:318,surface:S.Gravel,kerb:"yellow-black"},{x:296,y:318,surface:S.Gravel,kerb:"yellow-black"},{x:468,y:310,surface:S.Gravel,kerb:"red-white"},{x:492,y:222,surface:S.Gravel,kerb:"yellow-black"},{x:472,y:116,surface:S.Gravel,kerb:"red-white"},{x:392,y:60,surface:S.Tarmac,kerb:"yellow-black"},{x:248,y:60,surface:S.Gravel,kerb:"yellow-black"},{x:102,y:66,surface:S.Gravel,kerb:"red-white"},{x:58,y:136,surface:S.Gravel,kerb:"yellow-black"},{x:196,y:178,surface:S.Gravel,kerb:"red-white"},{x:344,y:184,surface:S.Mud,kerb:"wood"},{x:348,y:242,surface:S.Gravel,kerb:"yellow-black"},{x:162,y:244,surface:S.Gravel,kerb:"red-white"},{x:60,y:268,surface:S.Gravel,kerb:"yellow-black"},{x:78,y:316,surface:S.Gravel,kerb:"yellow-black"}]),patches:[{t:.68,lateralFrac:0,radiusX:28,radiusY:18,surface:S.Mud},{t:.85,lateralFrac:.25,radiusX:24,radiusY:16,surface:S.Mud}],ramps:[{t:.09,length:32,widthFrac:.82,launchVz:90},{t:.37,length:30,widthFrac:.8,launchVz:86},{t:.78,length:30,widthFrac:.8,launchVz:84}],wrenchTs:[.24,.52,.82]},{id:"vermont-autumn",name:"Vermont Maple Ridge",subtitle:"Golden autumn hills, wooden bridge figure-8 & leaf-lined bends",biome:"autumn",weather:"clear",defaultWidth:33,featuredSurfaces:[S.Tarmac,S.Gravel,S.Mud,S.Water],parLapSec:28.5,points:Qt([{x:108,y:318,surface:S.Tarmac,kerb:"wood"},{x:204,y:318,surface:S.Tarmac,kerb:"wood"},{x:244,y:258,surface:S.Gravel,bridge:!0,kerb:"wood"},{x:274,y:188,surface:S.Gravel,bridge:!0,kerb:"wood"},{x:312,y:118,surface:S.Gravel,bridge:!0,kerb:"wood"},{x:396,y:60,surface:S.Tarmac,kerb:"red-white"},{x:484,y:84,surface:S.Tarmac,kerb:"yellow-black"},{x:490,y:192,surface:S.Gravel,kerb:"wood"},{x:472,y:294,surface:S.Gravel,kerb:"red-white"},{x:392,y:316,surface:S.Mud,kerb:"wood"},{x:326,y:256,surface:S.Gravel,kerb:"wood"},{x:274,y:188,surface:S.Water,kerb:"wood"},{x:210,y:112,surface:S.Gravel,kerb:"wood"},{x:124,y:60,surface:S.Tarmac,kerb:"red-white"},{x:58,y:98,surface:S.Tarmac,kerb:"yellow-black"},{x:58,y:198,surface:S.Gravel,kerb:"wood"},{x:64,y:286,surface:S.Tarmac,kerb:"wood"}]),patches:[{t:.56,lateralFrac:0,radiusX:26,radiusY:18,surface:S.Mud},{t:.65,lateralFrac:0,radiusX:30,radiusY:22,surface:S.Water}],ramps:[{t:.38,length:28,widthFrac:.76,launchVz:82},{t:.84,length:28,widthFrac:.76,launchVz:80}],wrenchTs:[.32,.58,.86]},{id:"etna-volcano",name:"Etna Volcano Descent",subtitle:"Monster steep caldera climb, glowing volcanic ash & corkscrew drop",biome:"volcano",weather:"ash",defaultWidth:32,featuredSurfaces:[S.Tarmac,S.Gravel],parLapSec:30.5,points:Qt([{x:158,y:318,surface:S.Tarmac,kerb:"yellow-black"},{x:368,y:318,surface:S.Tarmac,kerb:"yellow-black"},{x:486,y:290,surface:S.Gravel,kerb:"red-white"},{x:488,y:212,surface:S.Gravel,kerb:"yellow-black"},{x:374,y:194,surface:S.Tarmac,kerb:"red-white"},{x:374,y:132,surface:S.Gravel,kerb:"yellow-black"},{x:486,y:112,surface:S.Tarmac,kerb:"red-white"},{x:468,y:58,surface:S.Tarmac,kerb:"yellow-black"},{x:284,y:58,surface:S.Gravel,kerb:"red-white"},{x:96,y:60,surface:S.Tarmac,kerb:"red-white"},{x:56,y:108,surface:S.Gravel,kerb:"yellow-black"},{x:162,y:154,surface:S.Gravel,kerb:"red-white"},{x:260,y:198,surface:S.Tarmac,kerb:"yellow-black"},{x:196,y:256,surface:S.Gravel,kerb:"red-white"},{x:64,y:252,surface:S.Tarmac,kerb:"yellow-black"},{x:68,y:312,surface:S.Tarmac,kerb:"yellow-black"}]),patches:[{t:.25,lateralFrac:.2,radiusX:20,radiusY:14,surface:S.Oil},{t:.68,lateralFrac:-.2,radiusX:22,radiusY:15,surface:S.Oil}],ramps:[{t:.08,length:30,widthFrac:.78,launchVz:88},{t:.49,length:30,widthFrac:.76,launchVz:92}],wrenchTs:[.29,.56,.84]},{id:"jyvaskyla-lakes",name:"Jyvaskyla 1000 Lakes",subtitle:"Flat-out Finnish gravel straights & 5 massive blind-crest jumps",biome:"nordic",weather:"clear",defaultWidth:36,featuredSurfaces:[S.Gravel,S.Tarmac,S.Water],parLapSec:25,points:Qt([{x:112,y:318,surface:S.Gravel,kerb:"yellow-black"},{x:294,y:318,surface:S.Gravel,kerb:"yellow-black"},{x:468,y:314,surface:S.Gravel,kerb:"red-white"},{x:492,y:244,surface:S.Water,kerb:"wood"},{x:490,y:122,surface:S.Gravel,kerb:"yellow-black"},{x:454,y:60,surface:S.Gravel,kerb:"red-white"},{x:280,y:58,surface:S.Gravel,kerb:"yellow-black"},{x:112,y:60,surface:S.Gravel,kerb:"red-white"},{x:58,y:102,surface:S.Gravel,kerb:"yellow-black"},{x:58,y:204,surface:S.Tarmac,kerb:"red-white"},{x:162,y:238,surface:S.Gravel,kerb:"yellow-black"},{x:64,y:274,surface:S.Gravel,kerb:"red-white"},{x:76,y:316,surface:S.Gravel,kerb:"yellow-black"}]),patches:[{t:.24,lateralFrac:0,radiusX:30,radiusY:22,surface:S.Water},{t:.81,lateralFrac:.22,radiusX:22,radiusY:16,surface:S.Mud}],ramps:[{t:.08,length:32,widthFrac:.85,launchVz:94},{t:.16,length:30,widthFrac:.82,launchVz:88},{t:.34,length:32,widthFrac:.82,launchVz:92},{t:.51,length:32,widthFrac:.85,launchVz:96},{t:.69,length:30,widthFrac:.8,launchVz:88}],wrenchTs:[.28,.57,.86]},{id:"borneo-monsoon",name:"Borneo Monsoon",subtitle:"Tropical storm canyon, flooded rivers, deep mud & jungle bridge",biome:"jungle",weather:"rain",defaultWidth:33,featuredSurfaces:[S.Mud,S.Water,S.WetTarmac,S.Gravel],parLapSec:31.5,points:Qt([{x:112,y:318,surface:S.WetTarmac,kerb:"wood"},{x:208,y:318,surface:S.Gravel,kerb:"wood"},{x:244,y:256,surface:S.Gravel,bridge:!0,kerb:"wood"},{x:276,y:186,surface:S.Gravel,bridge:!0,kerb:"wood"},{x:316,y:118,surface:S.Gravel,bridge:!0,kerb:"wood"},{x:406,y:60,surface:S.Mud,kerb:"wood"},{x:486,y:92,surface:S.Water,kerb:"wood"},{x:490,y:196,surface:S.Mud,kerb:"wood"},{x:472,y:298,surface:S.WetTarmac,kerb:"wood"},{x:386,y:316,surface:S.Mud,kerb:"wood"},{x:324,y:256,surface:S.Mud,kerb:"wood"},{x:276,y:186,surface:S.Water,kerb:"wood"},{x:214,y:108,surface:S.Mud,kerb:"wood"},{x:122,y:60,surface:S.WetTarmac,kerb:"wood"},{x:58,y:108,surface:S.Water,kerb:"wood"},{x:58,y:214,surface:S.Mud,kerb:"wood"},{x:66,y:294,surface:S.WetTarmac,kerb:"wood"}]),patches:[{t:.37,lateralFrac:0,radiusX:30,radiusY:22,surface:S.Water},{t:.51,lateralFrac:0,radiusX:28,radiusY:20,surface:S.Mud},{t:.65,lateralFrac:0,radiusX:32,radiusY:22,surface:S.Water},{t:.84,lateralFrac:0,radiusX:28,radiusY:20,surface:S.Water}],ramps:[{t:.43,length:28,widthFrac:.74,launchVz:82}],wrenchTs:[.33,.58,.88]},{id:"santorini-cliff",name:"Santorini Cliff Sprint",subtitle:"Sun-drenched Aegean cliff terrace, blazing tarmac & white gravel",biome:"mediterranean",weather:"clear",defaultWidth:34,featuredSurfaces:[S.Tarmac,S.Gravel],parLapSec:27.5,points:Qt([{x:118,y:318,surface:S.Tarmac,kerb:"red-white"},{x:312,y:318,surface:S.Tarmac,kerb:"red-white"},{x:472,y:312,surface:S.Tarmac,kerb:"red-white"},{x:492,y:244,surface:S.Tarmac,kerb:"yellow-black"},{x:382,y:222,surface:S.Gravel,kerb:"stone"},{x:368,y:158,surface:S.Gravel,kerb:"stone"},{x:486,y:138,surface:S.Tarmac,kerb:"red-white"},{x:474,y:62,surface:S.Tarmac,kerb:"red-white"},{x:318,y:58,surface:S.Tarmac,kerb:"yellow-black"},{x:134,y:60,surface:S.Tarmac,kerb:"red-white"},{x:58,y:92,surface:S.Gravel,kerb:"stone"},{x:64,y:176,surface:S.Gravel,kerb:"stone"},{x:196,y:196,surface:S.Tarmac,kerb:"red-white"},{x:192,y:256,surface:S.Tarmac,kerb:"yellow-black"},{x:66,y:266,surface:S.Tarmac,kerb:"red-white"},{x:74,y:314,surface:S.Tarmac,kerb:"red-white"}]),patches:[{t:.28,lateralFrac:.2,radiusX:20,radiusY:14,surface:S.Oil},{t:.67,lateralFrac:-.22,radiusX:22,radiusY:15,surface:S.Mud}],ramps:[{t:.08,length:30,widthFrac:.8,launchVz:86},{t:.5,length:30,widthFrac:.8,launchVz:88}],wrenchTs:[.27,.56,.85]},{id:"patagonia-glacier",name:"Patagonia Glacier",subtitle:"Extreme 105m Andean blizzard climb, ice bridge & plunging descent",biome:"glacier",weather:"snow",defaultWidth:33,featuredSurfaces:[S.Snow,S.WetTarmac,S.Water],parLapSec:30.5,points:Qt([{x:108,y:318,surface:S.Snow,kerb:"stone"},{x:204,y:318,surface:S.Snow,kerb:"stone"},{x:242,y:256,surface:S.Snow,bridge:!0,kerb:"stone"},{x:274,y:186,surface:S.Snow,bridge:!0,kerb:"stone"},{x:314,y:118,surface:S.Snow,bridge:!0,kerb:"stone"},{x:402,y:58,surface:S.Snow,kerb:"red-white"},{x:486,y:86,surface:S.Snow,kerb:"stone"},{x:488,y:192,surface:S.WetTarmac,kerb:"red-white"},{x:470,y:294,surface:S.Snow,kerb:"stone"},{x:386,y:318,surface:S.Snow,kerb:"red-white"},{x:326,y:256,surface:S.Snow,kerb:"stone"},{x:274,y:186,surface:S.Water,kerb:"stone"},{x:210,y:112,surface:S.Snow,kerb:"stone"},{x:118,y:58,surface:S.Snow,kerb:"red-white"},{x:58,y:98,surface:S.Snow,kerb:"stone"},{x:58,y:196,surface:S.WetTarmac,kerb:"red-white"},{x:64,y:288,surface:S.Snow,kerb:"stone"}]),patches:[{t:.43,lateralFrac:-.2,radiusX:26,radiusY:18,surface:S.Snow},{t:.65,lateralFrac:0,radiusX:30,radiusY:22,surface:S.Water},{t:.87,lateralFrac:.2,radiusX:22,radiusY:16,surface:S.Oil}],ramps:[{t:.36,length:30,widthFrac:.78,launchVz:90},{t:.83,length:30,widthFrac:.78,launchVz:88}],wrenchTs:[.32,.59,.86]}],ah="super_rally_sprint_best_laps_v1",oh="super_rally_sprint_driver_name_v1",lh="super_rally_sprint_rtx_v1",ch=[10,6,4,2],hh=[3,2,1,1],Nr=2,Kn=5,Ky=[{key:"tires",label:"TIRES & GRIP",desc:"Sharper turn-in & tighter drifts on gravel, wet & snow"},{key:"suspension",label:"MUD SUSPENSION",desc:"Cuts bogging in deep mud pits & river crossings"},{key:"turbo",label:"TURBO ACCEL",desc:"Explosive hairpin exits & quicker crash recovery"},{key:"topSpeed",label:"TOP SPEED",desc:"Higher straightaway velocity on tarmac & gravel"}];function kn(n){return String(n).padStart(2,"0")}function kt(n){return n.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}function Zn(n){if(n===null||!Number.isFinite(n))return"--:--.-";const e=Math.floor(n/60),t=Math.floor(n%60),i=Math.floor(n*10%10);return`${e}:${t.toString().padStart(2,"0")}.${i}`}class Zy{constructor(e,t,i){I(this,"glCanvas");I(this,"renderer");I(this,"renderer3d");I(this,"raceHud");I(this,"spectatorHud");I(this,"particles");I(this,"sound");I(this,"input");I(this,"overlay");I(this,"net");I(this,"interpolator",new pf);I(this,"driverName","Driver");I(this,"onlineLocalSlot",0);I(this,"onlineIsSpectator",!1);I(this,"pendingSpectateJoin",!1);I(this,"onlineRaceId",0);I(this,"lastNetSendMs",0);I(this,"lastBumpSendMs",new Map);I(this,"lobbyIsPublic",!0);I(this,"lobbyJoinCode","");I(this,"copyLinkLabel","Copy Invite Link");I(this,"lobbyNotice","");I(this,"onlineFinishWait",0);I(this,"trackCache",new Map);I(this,"ghostCache",new Map);I(this,"bestLaps",{});I(this,"currentLapGhost",[]);I(this,"lastLapDelta",null);I(this,"lapToast",null);I(this,"sportsBanner",null);I(this,"broadcastFeed",[]);I(this,"nextBroadcastId",1);I(this,"currentLeaderId",-1);I(this,"lastLeadChangeAt",-10);I(this,"raceFastestLap",null);I(this,"phase","title");I(this,"droneShowcase",!1);I(this,"spectatorAutoPilot",!1);I(this,"spectatorTrackCarId",-1);I(this,"spectatorDragging",!1);I(this,"spectatorLastX",0);I(this,"spectatorLastY",0);I(this,"spectatorYawDelta",0);I(this,"spectatorPitchDelta",0);I(this,"spectatorWheelAscend",0);I(this,"mode","championship");I(this,"cameraMode","chase3d");I(this,"rtxEnabled",!1);I(this,"playerCount",1);I(this,"selectedStageIdx",0);I(this,"currentStageIdx",0);I(this,"shopPlayerSlot",0);I(this,"track");I(this,"cars",[]);I(this,"wrenches",[]);I(this,"powerUpBoxes",[]);I(this,"powerUpHazards",[]);I(this,"prevPowerUpBtn",[!1,!1]);I(this,"props",[]);I(this,"debris",[]);I(this,"tornado",{active:!1,x:0,y:0,vx:0,vy:0,phase:0,nodeIdx:0});I(this,"simTime",0);I(this,"raceTime",0);I(this,"phaseTimer",0);I(this,"lastCountdownShown",-1);I(this,"shakeAmount",0);I(this,"finishCounter",0);I(this,"postFinishTimer",0);I(this,"rafId",0);I(this,"lastFrameMs",0);I(this,"accumulator",0);I(this,"loop",e=>{const t=Math.min(.05,Math.max(0,(e-this.lastFrameMs)/1e3));for(this.lastFrameMs=e,this.accumulator+=t;this.accumulator>=Gn;)this.stepSimulation(Gn),this.accumulator-=Gn;const i=this.phase==="countdown"?Math.max(0,Math.min(3,Math.ceil(this.phaseTimer/.8))):null;let s=null;if(this.mode==="timetrial"&&this.phase==="racing"&&this.cars[0]){const a=this.ghostCache.get(this.track.def.id);if(a&&a.samples.length>0){const o=Math.max(0,this.raceTime-this.cars[0].lapStartTime),c=Math.floor(o/Gn)%a.samples.length;s=a.samples[c]}}const r={track:this.track,cars:this.cars,wrenches:this.wrenches,powerUpBoxes:this.powerUpBoxes,powerUpHazards:this.powerUpHazards,props:this.props,debris:this.debris,tornado:this.tornado,particles:this.particles,time:this.simTime,raceTime:this.raceTime,shakeAmount:this.shakeAmount,countdownValue:i,stageIndex:this.currentStageIdx,totalStages:Mt.length,mode:this.mode,ghostPose:s,savedBestLap:this.bestLaps[this.track.def.id]??null,lastLapDelta:this.lastLapDelta,lapToast:this.lapToast,sportsBanner:this.sportsBanner,broadcastFeed:this.broadcastFeed,interpAlpha:Math.max(0,Math.min(1,this.accumulator/Gn)),focusCarIdx:this.mode==="online"?this.onlineLocalSlot:0,onlineRoomCode:this.mode==="online"?this.net.roomCode:null,onlinePingMs:this.mode==="online"?this.net.getAveragePingMs():null};if(this.phase==="title")this.renderer3d.render(r,this.cameraMode,this.playerCount,t||Gn,!0,!0),this.renderer.clearHUD();else if(this.phase==="online_lobby")this.cameraMode!=="retro2d"?(this.renderer3d.render(r,this.cameraMode,this.playerCount,t||Gn,!0,!0),this.renderer.clearHUD()):this.renderer.render(r);else if(this.isSpectatingRace()){const a=t||Gn,o=this.input.getDroneControls(),c=Math.max(-1,Math.min(1,o.ascend+this.spectatorWheelAscend));this.spectatorWheelAscend*=Math.exp(-9*a),Math.abs(this.spectatorWheelAscend)<.02&&(this.spectatorWheelAscend=0);const l={forward:o.forward,strafe:o.strafe,ascend:c,yawDelta:this.spectatorYawDelta+o.yawRate*a,pitchDelta:this.spectatorPitchDelta+o.pitchRate*a,boost:o.boost,autoPilot:this.spectatorAutoPilot,trackCarId:this.spectatorTrackCarId};this.spectatorYawDelta=0,this.spectatorPitchDelta=0,this.renderer3d.render(r,"chase3d",1,a,!0,!0,l),this.renderer.clearHUD(),this.spectatorHud.update(r,this.renderer3d.getSpectatorTelemetry()),this.spectatorHud.updateNameplates(this.renderer3d.getProjectedNameplates())}else this.cameraMode==="retro2d"?(this.renderer.render(r),this.phase==="racing"&&(this.raceHud.update(r,this.cameraMode,this.playerCount),this.raceHud.updateNameplates([]))):(this.renderer3d.render(r,this.cameraMode,this.playerCount,t||Gn,!1,!0),this.renderer.clearHUD(),this.phase==="racing"&&(this.raceHud.update(r,this.cameraMode,this.playerCount),this.raceHud.updateNameplates(this.renderer3d.getProjectedNameplates())));this.rafId=requestAnimationFrame(this.loop)});this.glCanvas=e,this.overlay=i,this.renderer=new Sf(t),this.renderer3d=new Gy(e),this.raceHud=new Mf,this.spectatorHud=new bf,this.particles=new rf,this.sound=new ju,this.input=new lf(c=>this.handleGlobalKey(c)),window.addEventListener("pointerdown",c=>{if(!this.isSpectatingRace()||c.button!==0)return;const l=c.target;l!=null&&l.closest("button, .spec-stage-card, .hud-actions")||(this.spectatorDragging=!0,this.spectatorLastX=c.clientX,this.spectatorLastY=c.clientY)}),window.addEventListener("pointermove",c=>{if(!this.isSpectatingRace())return;if(document.pointerLockElement===this.glCanvas){this.spectatorYawDelta+=c.movementX*.0024,this.spectatorPitchDelta-=c.movementY*.0024,Math.abs(c.movementX)+Math.abs(c.movementY)>4&&(this.spectatorTrackCarId=-1,this.spectatorAutoPilot=!1);return}if(!this.spectatorDragging)return;const l=c.clientX-this.spectatorLastX,h=c.clientY-this.spectatorLastY;this.spectatorLastX=c.clientX,this.spectatorLastY=c.clientY,this.spectatorYawDelta+=l*.0034,this.spectatorPitchDelta-=h*.0034,Math.abs(l)+Math.abs(h)>3&&(this.spectatorTrackCarId=-1,this.spectatorAutoPilot=!1)}),window.addEventListener("pointerup",()=>{this.spectatorDragging=!1}),window.addEventListener("blur",()=>{this.spectatorDragging=!1}),document.addEventListener("pointerlockchange",()=>{this.isSpectatingRace()&&this.spectatorHud.syncButtons(this.spectatorAutoPilot,document.pointerLockElement===this.glCanvas,this.sound.muted)}),this.glCanvas.addEventListener("dblclick",()=>{this.isSpectatingRace()&&this.toggleSpectatorPointerLock()}),window.addEventListener("wheel",c=>{if(this.isSpectatingRace()){c.preventDefault(),this.spectatorWheelAscend=Math.max(-1.6,Math.min(1.6,this.spectatorWheelAscend-Math.sign(c.deltaY)*.85));return}if(this.cameraMode==="retro2d"||this.phase!=="racing"&&this.phase!=="countdown"&&this.phase!=="stage_intro")return;c.preventDefault();const l=Math.sign(c.deltaY)*.16,d=this.renderer3d.adjustZoom(l)>=.55?"overhead3d":"chase3d";d!==this.cameraMode&&(this.cameraMode=d,this.phase==="racing"?this.raceHud.syncButtons(this.cameraMode,this.sound.muted):this.renderOverlay())},{passive:!1}),this.loadBestLaps(),this.loadDriverName(),this.loadRtxPref(),this.net=new xf({onLobbyChange:()=>{if(this.phase==="online_lobby"){const c=this.net.getSettings();if(this.net.status==="connected"&&c.stageIdx!==this.selectedStageIdx&&(this.selectedStageIdx=c.stageIdx,this.setupStage(this.selectedStageIdx,!0)),this.net.status==="connected"&&this.pendingSpectateJoin&&c.inRace&&c.activeSlots&&c.activeSlots.length>0){this.pendingSpectateJoin=!1,this.launchOnlineRace(c.raceId,c.stageIdx,c.activeSlots,!0);return}this.refreshOnlineLobbyUI()}},onDirectoryChange:()=>{this.phase==="online_lobby"&&this.net.status!=="connected"&&this.refreshOpenRoomsOnly()},onTelemetry:c=>this.handleNetTelemetry(c),onControl:(c,l)=>this.handleNetControl(c,l),onHostChanged:c=>this.handleHostChanged(c),onPeerDisconnected:c=>this.handlePeerDisconnected(c),onError:c=>{this.lobbyNotice=c,this.phase==="online_lobby"&&this.renderOverlay()}}),this.syncCameraVisibility(),window.addEventListener("pointerdown",()=>this.sound.unlock(),{passive:!0}),window.addEventListener("keydown",()=>this.sound.unlock(),{passive:!0});const s=new URLSearchParams(window.location.search),r=s.get("room"),a=s.get("spectate")==="1",o=r?Ti(r):"";o.length>=3?this.openOnlineLobby(o,a):this.enterTitle(),this.lastFrameMs=performance.now(),this.rafId=requestAnimationFrame(this.loop)}loadDriverName(){try{const e=localStorage.getItem(oh);if(e&&e.trim()){this.driverName=e.trim().slice(0,14);return}}catch{}this.driverName=`Driver-${Math.floor(100+Math.random()*900)}`}saveDriverName(e){const t=e.trim().slice(0,14)||"Rally Driver";this.driverName=t;try{localStorage.setItem(oh,t)}catch{}}loadRtxPref(){try{localStorage.getItem(lh)==="1"&&(this.rtxEnabled=!0,this.renderer3d.setRtxMode(!0))}catch{}}toggleRtxMode(){this.rtxEnabled=!this.rtxEnabled,this.renderer3d.setRtxMode(this.rtxEnabled);try{localStorage.setItem(lh,this.rtxEnabled?"1":"0")}catch{}this.phase==="racing"?(this.isSpectatingRace()?this.spectatorHud.syncButtons(this.spectatorAutoPilot,document.pointerLockElement===this.glCanvas,this.sound.muted,this.rtxEnabled):this.raceHud.syncButtons(this.cameraMode,this.sound.muted,this.rtxEnabled),this.showSportsBanner("GPU RENDERING PIPELINE",this.rtxEnabled?"INSANE RTX GRAPHICS ON!":"STANDARD GRAPHICS",this.rtxEnabled?"4K Shadows · Live Cube Reflections · GTAO · HDR Bloom & God-Rays":"Switched back to standard high-FPS renderer",this.rtxEnabled?"✨":"⚡",this.rtxEnabled?"#34d399":"#94a3b8",this.rtxEnabled?"hit":"deploy",2.3)):this.renderOverlay()}setUrlRoomParam(e){try{const t=new URL(window.location.href);e?t.searchParams.set("room",e):t.searchParams.delete("room"),window.history.replaceState({},"",t.toString())}catch{}}loadBestLaps(){try{const e=localStorage.getItem(ah);e&&(this.bestLaps=JSON.parse(e))}catch{this.bestLaps={}}}saveBestLap(e,t){const i=this.bestLaps[e];if(i===void 0||t<i){this.bestLaps[e]=t;try{localStorage.setItem(ah,JSON.stringify(this.bestLaps))}catch{}}}getBakedTrack(e){const t=Mt[e%Mt.length],i=this.trackCache.get(t.id);if(i)return i;const s=qy(t);return this.trackCache.set(t.id,s),s}createFreshCars(e,t=!1){const i=[.98,.97,.93,.89];return(t?[0]:[0,1,2,3]).map(r=>{const a=vn[r],o=!e&&(r===0||!t&&r===1&&this.playerCount===2),c=o?r:null;return{id:r,name:o?r===0?"P1 RED":"P2 BLUE":`CPU ${a.name}`,isHuman:o,playerSlot:c,liveryIndex:r,primaryColor:a.hex,accentColor:a.accentHex,x:0,y:0,prevX:0,prevY:0,prevZ:0,prevAngle:0,vx:0,vy:0,angle:0,angularVel:0,layer:0,z:0,vz:0,currentSurface:S.Tarmac,effectiveLateralRetention:.85,effectiveDrag:.985,effectiveAccel:1,effectiveMaxSpeed:1,effectiveSteer:1,handbraking:!1,driftIntensity:0,turboEnergy:100,turboCooldown:0,boosting:!1,spinTimer:0,rollTimer:0,rollAngle:0,rollVel:0,pitchAngle:0,pitchVel:0,airborneOffTrack:!1,crashTimer:0,respawnTimer:0,respawnFromX:0,respawnFromY:0,respawnToX:0,respawnToY:0,respawnAngle:0,respawnLayer:0,invulnTimer:0,smokeTimer:0,honkTimer:0,honkCooldown:0,honkText:"",lap:1,finished:!1,finishTime:0,finishOrder:0,lastNodeIdx:0,checkpointStage:0,totalProgress:0,lapStartTime:0,bestLapTime:null,lastLapTime:null,points:0,wrenches:e?0:2,stageWrenches:0,upgrades:{tires:t?1:0,suspension:t?1:0,turbo:t?1:0,topSpeed:t?1:0},damage:qa(),suspension:Ka(),powerUps:ca(),aiTargetOffset:(r-1.5)*.25,aiOffsetTimer:1+r*.4,aiSkill:i[r]??.92,aiPaceMult:i[r]??.92,aiStuckTimer:0,aiMistakeTimer:0,aiMistakeKind:"none",aiMistakeDir:1}})}placeCarsOnStartingGrid(e){const t=e.nodes,i=t.length,r=this.cars.length===1?[{backNodes:4,side:0}]:[{backNodes:4,side:-.34},{backNodes:4,side:.34},{backNodes:9,side:-.34},{backNodes:9,side:.34}];this.cars.forEach((a,o)=>{const c=r[o],l=(i-c.backNodes)%i,h=t[l];a.x=h.x+h.nx*c.side*h.halfWidth,a.y=h.y+h.ny*c.side*h.halfWidth,a.prevX=a.x,a.prevY=a.y,a.vx=0,a.vy=0,a.angle=Math.atan2(h.ty,h.tx),a.prevAngle=a.angle,a.angularVel=0,a.layer=h.bridge?1:0,a.z=0,a.prevZ=0,a.vz=0,a.currentSurface=h.surface,a.spinTimer=0,a.rollTimer=0,a.rollAngle=0,a.rollVel=0,a.pitchAngle=0,a.pitchVel=0,a.airborneOffTrack=!1,a.crashTimer=0,a.respawnTimer=0,a.invulnTimer=0,a.smokeTimer=0,a.honkTimer=0,a.honkCooldown=0,a.honkText="",a.turboEnergy=100,a.turboCooldown=0,a.boosting=!1,a.lap=1,a.finished=!1,a.finishTime=0,a.finishOrder=0,a.lastNodeIdx=l,a.checkpointStage=0,a.totalProgress=-c.backNodes/i,a.lapStartTime=0,a.bestLapTime=null,a.lastLapTime=null,a.stageWrenches=0,a.aiStuckTimer=0,a.aiPaceMult=a.aiSkill,dh(a),a.powerUps=ca(),a.aiMistakeTimer=0,a.aiMistakeKind="none"})}setupStage(e,t=!1){if(this.currentStageIdx=e,this.track=this.getBakedTrack(e),this.particles.reset(this.track.def.weather),this.raceTime=0,this.finishCounter=0,this.postFinishTimer=0,this.shakeAmount=0,this.currentLapGhost=[],this.lastLapDelta=null,this.lapToast=null,this.sportsBanner=null,this.broadcastFeed=[],this.currentLeaderId=-1,this.lastLeadChangeAt=-10,this.raceFastestLap=null,t&&(this.cars=this.createFreshCars(!0,!1)),!t&&this.mode==="championship"){const a=Math.max(0,Math.min(3,e-1));for(const o of this.cars)o.isHuman||(o.upgrades.tires=Math.min(Kn,Math.floor(a*.7)),o.upgrades.suspension=Math.min(Kn,Math.floor(a*.6)),o.upgrades.turbo=Math.min(Kn,Math.floor(a*.65)),o.upgrades.topSpeed=Math.min(Kn,Math.floor(a*.6)))}this.placeCarsOnStartingGrid(this.track);const i=!t&&this.mode==="timetrial";this.wrenches=i?[]:this.track.wrenchSpots.map((a,o)=>({x:a.x,y:a.y,layer:a.layer,active:!0,respawnTimer:0,spinPhase:o*1.6})),this.powerUpBoxes=i?[]:af(this.track),this.powerUpHazards=[],this.prevPowerUpBtn=[!1,!1],this.props=this.track.propSpawns.map(a=>({homeX:a.x,homeY:a.y,x:a.x,y:a.y,z:0,vx:0,vy:0,vz:0,rot:0,vRot:0,layer:a.layer,kind:a.kind,intact:!0,flying:!1,respawnTimer:0})),this.debris=[];const s=Math.floor(this.track.nodes.length*.55),r=this.track.nodes[s];this.tornado={active:!!this.track.def.hasTornado,x:r.x,y:r.y,vx:0,vy:0,phase:0,nodeIdx:s},this.renderer3d.resetCameraSnap(this.cameraMode==="overhead3d"?1:0)}isSpectatingRace(){return this.phase==="racing"&&(this.mode==="spectator"||this.mode==="online"&&this.onlineIsSpectator)}syncCameraVisibility(){const e=this.phase==="title"||this.mode==="spectator"||this.mode==="online"&&this.onlineIsSpectator||this.cameraMode!=="retro2d";this.glCanvas.style.display=e?"block":"none"}cycleCameraMode(){const e=this.cameraMode,t=["chase3d","overhead3d","retro2d"],i=t.indexOf(this.cameraMode);if(this.cameraMode=t[(i+1)%t.length],this.syncCameraVisibility(),this.cameraMode==="chase3d"||this.cameraMode==="overhead3d"){const s=this.cameraMode==="overhead3d"?1:0;e==="retro2d"?this.renderer3d.resetCameraSnap(s):this.renderer3d.setZoomTarget(s,!1)}this.phase==="racing"?this.raceHud.syncButtons(this.cameraMode,this.sound.muted):this.renderOverlay()}toggleOverviewZoom(){this.cameraMode==="retro2d"?(this.cameraMode="overhead3d",this.syncCameraVisibility(),this.renderer3d.resetCameraSnap(0),this.renderer3d.setZoomTarget(1,!1)):this.renderer3d.getZoomTarget()<.5?(this.cameraMode="overhead3d",this.renderer3d.setZoomTarget(1,!1)):(this.cameraMode="chase3d",this.renderer3d.setZoomTarget(0,!1)),this.phase==="racing"?this.raceHud.syncButtons(this.cameraMode,this.sound.muted):this.renderOverlay()}cameraLabel(){return this.cameraMode==="chase3d"?"3D Chase":this.cameraMode==="overhead3d"?"3D Overview":"2D Retro"}enterTitle(){var e;document.pointerLockElement===this.glCanvas&&((e=document.exitPointerLock)==null||e.call(document)),this.spectatorDragging=!1,this.spectatorHud.unmount(),this.net.status!=="idle"&&this.net.leaveRoom(),this.net.stopDirectory(),this.setUrlRoomParam(null),this.phase="title",this.droneShowcase=!1,this.mode="championship",this.onlineLocalSlot=0,this.onlineIsSpectator=!1,this.pendingSpectateJoin=!1,this.syncCameraVisibility(),this.sound.updateDrivingAudio(!1,0,0,S.Tarmac,!1),this.sound.setMenuMusic(!0),this.setupStage(this.selectedStageIdx,!0),this.renderer3d.startDroneFlyover(!1),this.renderOverlay()}openOnlineLobby(e,t=!1){this.sound.unlock(),this.phase="online_lobby",this.droneShowcase=!1,this.mode="online",this.playerCount=1,this.lobbyNotice="",this.copyLinkLabel="Copy Invite Link",this.syncCameraVisibility(),this.sound.updateDrivingAudio(!1,0,0,S.Tarmac,!1),this.sound.setMenuMusic(!0),this.setupStage(this.selectedStageIdx,!0),this.net.startDirectory(),this.renderOverlay(),e&&(this.lobbyJoinCode=Ti(e),this.joinOnlineRoom(this.lobbyJoinCode,!1,t))}async joinOnlineRoom(e,t,i=!1){const s=Ti(e)||Ja();this.lobbyNotice="",this.copyLinkLabel="Copy Invite Link",this.pendingSpectateJoin=i,this.setUrlRoomParam(s),await this.net.connectRoom(s,this.driverName,{isCreate:t,isPublic:t?this.lobbyIsPublic:!0,stageIdx:this.selectedStageIdx,preferredLivery:0,spectator:i}),this.phase==="online_lobby"&&this.renderOverlay()}async leaveOnlineRoom(e=!1){var t;document.pointerLockElement===this.glCanvas&&((t=document.exitPointerLock)==null||t.call(document)),await this.net.leaveRoom(),this.setUrlRoomParam(null),this.lobbyNotice="",this.onlineLocalSlot=0,this.onlineIsSpectator=!1,this.pendingSpectateJoin=!1,e?this.enterTitle():(this.phase="online_lobby",this.net.startDirectory(),this.setupStage(this.selectedStageIdx,!0),this.renderOverlay())}startOnlineRaceAsHost(){if(!this.net.isHost()||this.net.status!=="connected")return;const e=this.net.getSettings(),t=(e.raceId||0)+1,i=this.net.buildRaceAssignments();this.net.updateRoomSettings({inRace:!0,raceId:t,activeSlots:i});const s={type:"race_start",raceId:t,stageIdx:e.stageIdx,aiFill:e.aiFill,slots:i};this.net.sendControl(s),this.launchOnlineRace(t,e.stageIdx,i,!1)}launchOnlineRace(e,t,i,s=!1){this.sound.unlock(),this.mode="online",this.playerCount=1,this.onlineRaceId=e,this.onlineFinishWait=0,this.lastNetSendMs=0,this.lastBumpSendMs.clear(),this.interpolator.reset();const r=[.97,.96,.93,.89],a=this.net.selfPeerId;if(this.onlineLocalSlot=-1,this.onlineIsSpectator=!1,this.cars=i.map((o,c)=>{const l=vn[o.livery%vn.length],h=!s&&o.peerId!==null&&o.peerId===a,d=o.peerId!==null&&!h;return h&&(this.onlineLocalSlot=c),{id:c,name:o.name,isHuman:o.peerId!==null,isRemoteHuman:d,netPeerId:o.peerId,playerSlot:h?0:null,liveryIndex:o.livery%vn.length,primaryColor:l.hex,accentColor:l.accentHex,x:0,y:0,prevX:0,prevY:0,prevZ:0,prevAngle:0,vx:0,vy:0,angle:0,angularVel:0,layer:0,z:0,vz:0,currentSurface:S.Tarmac,effectiveLateralRetention:.85,effectiveDrag:.985,effectiveAccel:1,effectiveMaxSpeed:1,effectiveSteer:1,handbraking:!1,driftIntensity:0,turboEnergy:100,turboCooldown:0,boosting:!1,spinTimer:0,rollTimer:0,rollAngle:0,rollVel:0,pitchAngle:0,pitchVel:0,airborneOffTrack:!1,crashTimer:0,respawnTimer:0,respawnFromX:0,respawnFromY:0,respawnToX:0,respawnToY:0,respawnAngle:0,respawnLayer:0,invulnTimer:0,smokeTimer:0,honkTimer:0,honkCooldown:0,honkText:"",lap:1,finished:!1,finishTime:0,finishOrder:0,lastNodeIdx:0,checkpointStage:0,totalProgress:0,lapStartTime:0,bestLapTime:null,lastLapTime:null,points:0,wrenches:0,stageWrenches:0,upgrades:{tires:1,suspension:1,turbo:1,topSpeed:1},damage:qa(),suspension:Ka(),powerUps:ca(),aiTargetOffset:(c-1.5)*.24,aiOffsetTimer:1+c*.4,aiSkill:r[c]??.92,aiPaceMult:r[c]??.92,aiStuckTimer:0,aiMistakeTimer:0,aiMistakeKind:"none",aiMistakeDir:1}}),this.selectedStageIdx=t,this.onlineLocalSlot<0){this.onlineIsSpectator=!0,this.droneShowcase=!1,this.sound.setMenuMusic(!1),this.spectatorAutoPilot=!1,this.spectatorTrackCarId=-1,this.spectatorDragging=!1,this.spectatorYawDelta=0,this.spectatorPitchDelta=0,this.spectatorWheelAscend=0,this.setupStage(t,!1),this.syncCameraVisibility(),this.renderer3d.initSpectatorDrone(this.track,!1),this.phase="racing",this.renderOverlay();return}this.startStage(t)}handleNetTelemetry(e){if(this.mode!=="online"||this.phase!=="racing"&&this.phase!=="countdown"||e.slot===this.onlineLocalSlot)return;const t=this.cars[e.slot];t&&(!t.isRemoteHuman&&this.net.isHost()||this.interpolator.pushPacket(e,performance.now()))}handleNetControl(e,t){if(e.type==="race_start"){(this.phase==="online_lobby"||this.phase==="stage_results")&&this.launchOnlineRace(e.raceId,e.stageIdx,e.slots);return}if(e.type==="return_lobby"){this.mode==="online"&&this.net.status==="connected"&&this.returnToOnlineLobby();return}if(!(this.mode!=="online"||this.phase!=="racing")){if(e.type==="car_bump"){const i=this.cars[e.toSlot];if(!i||i.playerSlot!==0||i.crashTimer>0||i.respawnTimer>0)return;i.vx+=e.dvx,i.vy+=e.dvy,i.angularVel+=e.spinKick,i.smokeTimer=Math.max(i.smokeTimer,1.4),e.takedown&&i.spinTimer<=0&&(i.spinTimer=.72),this.shakeAmount=Math.max(this.shakeAmount,Math.min(5.5,2.2+e.impact/28)),this.particles.emitCollisionBurst(i.x,i.y,0,0,i.layer,14),this.sound.playBump(e.impact);return}if(e.type==="powerup_use"){const i=this.cars[e.slot];if(!i||i.playerSlot===0)return;const s=ua();Fi(i,this.cars,this.powerUpHazards,this.particles,s,e.kind),this.processPowerUpBroadcastEvents(s);return}if(e.type==="lap_finish"&&e.raceId===this.onlineRaceId){const i=this.cars[e.slot];if(!i||i.playerSlot===0)return;i.lap=Math.max(i.lap,e.lap),e.bestLapTime!==null&&(i.bestLapTime=i.bestLapTime===null?e.bestLapTime:Math.min(i.bestLapTime,e.bestLapTime)),e.lapTime>4&&this.announceLapRecordIfBeaten(i,e.lapTime),e.finished&&!i.finished&&(i.finished=!0,i.finishTime=e.finishTime,this.finishCounter+=1)}}}handleHostChanged(e){if(this.mode==="online"&&this.phase==="racing"&&e){for(let t=0;t<this.cars.length;t++)this.cars[t].isHuman||this.interpolator.clearSlot(t);this.lapToast={text:"Host migrated — you are now Host",good:!0,timer:2.5}}this.phase==="online_lobby"&&this.refreshOnlineLobbyUI()}handlePeerDisconnected(e){if(this.mode==="online"&&(this.phase==="racing"||this.phase==="countdown")){const t=this.cars.findIndex(i=>i.netPeerId===e);if(t>=0){const i=this.cars[t],s=i.name;i.isHuman=!1,i.isRemoteHuman=!1,i.netPeerId=null,i.name=`${s} (AI)`,this.net.isHost()&&this.interpolator.clearSlot(t),this.lapToast={text:`${s} left — AI took over`,good:!1,timer:2.4}}}}refreshOnlineLobbyUI(){var t;if(this.phase!=="online_lobby")return;if(((t=document.activeElement)==null?void 0:t.tagName)==="INPUT"&&this.net.status!=="connected"){this.refreshOpenRoomsOnly();return}this.renderOverlay()}refreshOpenRoomsOnly(){const e=this.overlay.querySelector("#lobby-open-rooms");e&&(e.innerHTML=this.renderOpenRoomsHtml(),this.bindOpenRoomButtons(e))}setDroneShowcase(e){this.phase==="title"&&(this.droneShowcase=e,this.syncCameraVisibility(),e&&(this.sound.unlock(),this.renderer3d.startDroneFlyover(!0)),this.renderOverlay())}toggleSpectatorPointerLock(){var e,t,i;document.pointerLockElement===this.glCanvas?(e=document.exitPointerLock)==null||e.call(document):(i=(t=this.glCanvas).requestPointerLock)==null||i.call(t)}startSpectatorMode(e,t=!1){this.sound.unlock(),this.sound.setMenuMusic(!1),this.droneShowcase=!1,this.mode="spectator",this.selectedStageIdx=e,this.spectatorAutoPilot=!1,this.spectatorTrackCarId=-1,this.spectatorDragging=!1,this.spectatorYawDelta=0,this.spectatorPitchDelta=0,this.spectatorWheelAscend=0,this.cars=this.createFreshCars(!0,!1),this.setupStage(e,!1),this.syncCameraVisibility(),this.renderer3d.initSpectatorDrone(this.track,t),this.phase="racing",this.renderOverlay()}selectSpectatorTrackCar(e){if(this.isSpectatingRace()){if(this.spectatorTrackCarId===e)this.spectatorTrackCarId=-1;else{const t=this.cars[e];if(!t)return;this.spectatorTrackCarId=e,this.spectatorAutoPilot||this.renderer3d.swoopSpectatorToCar(t,this.track)}this.spectatorHud.syncButtons(this.spectatorAutoPilot,document.pointerLockElement===this.glCanvas,this.sound.muted)}}returnToOnlineLobby(){var e;document.pointerLockElement===this.glCanvas&&((e=document.exitPointerLock)==null||e.call(document)),this.spectatorDragging=!1,this.spectatorHud.unmount(),this.onlineIsSpectator=!1,this.pendingSpectateJoin=!1,this.net.setReady(this.net.isSelfSpectator()),this.phase="online_lobby",this.sound.updateDrivingAudio(!1,0,0,S.Tarmac,!1),this.sound.setMenuMusic(!0),this.setupStage(this.selectedStageIdx,!0),this.renderOverlay()}startNewGame(e,t){this.sound.unlock(),this.mode=e,this.cars=this.createFreshCars(!1,e==="timetrial"),this.startStage(t)}startStage(e){this.droneShowcase=!1,this.sound.setMenuMusic(!1),this.setupStage(e,!1),this.syncCameraVisibility(),this.phase="stage_intro",this.phaseTimer=1.65,this.lastCountdownShown=-1,this.renderOverlay()}handleGlobalKey(e){var t;if(this.phase==="title"&&this.droneShowcase){if(e==="Escape"||e==="Enter"||e==="Space"){this.setDroneShowcase(!1);return}if(e==="ArrowRight"||e==="KeyD"){this.selectedStageIdx=(this.selectedStageIdx+1)%Mt.length,this.setupStage(this.selectedStageIdx,!0),this.renderer3d.startDroneFlyover(!1),this.renderOverlay();return}if(e==="ArrowLeft"||e==="KeyA"){this.selectedStageIdx=(this.selectedStageIdx-1+Mt.length)%Mt.length,this.setupStage(this.selectedStageIdx,!0),this.renderer3d.startDroneFlyover(!1),this.renderOverlay();return}}if(this.isSpectatingRace()){if(e==="KeyP"){this.spectatorAutoPilot=!this.spectatorAutoPilot,this.spectatorHud.syncButtons(this.spectatorAutoPilot,document.pointerLockElement===this.glCanvas,this.sound.muted);return}if(e==="KeyF"||e==="Digit0"){this.spectatorTrackCarId=-1,this.spectatorAutoPilot=!1,this.spectatorHud.syncButtons(!1,document.pointerLockElement===this.glCanvas,this.sound.muted);return}if(e==="Digit1"||e==="Digit2"||e==="Digit3"||e==="Digit4"){const i=Number(e.slice(-1))-1;this.selectSpectatorTrackCar(i);return}if(this.mode==="spectator"&&e==="BracketRight"){this.startSpectatorMode((this.currentStageIdx+1)%Mt.length,!1);return}if(this.mode==="spectator"&&e==="BracketLeft"){this.startSpectatorMode((this.currentStageIdx-1+Mt.length)%Mt.length,!1);return}if(this.mode==="spectator"&&e==="KeyR"){this.startSpectatorMode(this.currentStageIdx,!0);return}if(e==="KeyG"){this.toggleRtxMode();return}if(e==="KeyM"){this.sound.toggleMute(),this.spectatorHud.syncButtons(this.spectatorAutoPilot,document.pointerLockElement===this.glCanvas,this.sound.muted,this.rtxEnabled);return}if(e==="Escape"){if(document.pointerLockElement===this.glCanvas){(t=document.exitPointerLock)==null||t.call(document);return}this.mode==="online"&&this.net.status==="connected"?this.returnToOnlineLobby():this.enterTitle();return}return}if(e==="KeyG")this.toggleRtxMode();else if(e==="KeyM")this.sound.toggleMute(),this.phase==="racing"?this.raceHud.syncButtons(this.cameraMode,this.sound.muted,this.rtxEnabled):this.renderOverlay();else if(e==="KeyV")this.cycleCameraMode();else if(e==="KeyZ"||e==="Tab")this.toggleOverviewZoom();else if((e==="KeyH"||e==="KeyE")&&(this.phase==="racing"||this.phase==="countdown")){const i=this.cars.find(s=>s.playerSlot===0);i&&i.honkCooldown<=0&&(i.honkCooldown=.35,this.sound.playHonk(i.id,!0))}else e==="KeyR"&&(this.phase==="racing"||this.phase==="countdown")?this.mode!=="online"&&this.startStage(this.currentStageIdx):e==="Escape"&&this.phase!=="title"&&(this.mode==="online"&&this.phase!=="online_lobby"&&this.net.status==="connected"?(this.net.setReady(!1),this.phase="online_lobby",this.sound.updateDrivingAudio(!1,0,0,S.Tarmac,!1),this.sound.setMenuMusic(!0),this.setupStage(this.selectedStageIdx,!0),this.renderOverlay()):this.enterTitle())}finishStage(){var t;document.pointerLockElement===this.glCanvas&&((t=document.exitPointerLock)==null||t.call(document)),this.spectatorDragging=!1,this.spectatorHud.unmount(),this.phase="stage_results",this.sound.updateDrivingAudio(!1,0,0,S.Tarmac,!1),this.mode==="online"&&this.net.isHost()&&this.net.updateRoomSettings({inRace:!1,activeSlots:void 0}),[...this.cars].sort((i,s)=>i.finished&&s.finished?i.finishTime-s.finishTime:i.finished?-1:s.finished?1:s.totalProgress-i.totalProgress).forEach((i,s)=>{i.finishOrder=s+1,i.points+=ch[s]??1,i.wrenches+=hh[s]??1}),this.renderOverlay()}openServicePark(){this.phase="service_park",this.shopPlayerSlot=0,this.renderOverlay()}buyUpgrade(e,t){const i=this.cars.find(s=>s.playerSlot===e);i&&(i.wrenches<Nr||i.upgrades[t]>=Kn||(i.wrenches-=Nr,i.upgrades[t]+=1,this.sound.playUpgrade(),this.renderOverlay()))}showSportsBanner(e,t,i,s,r,a,o=2.1){this.sportsBanner={id:this.nextBroadcastId++,eyebrow:e,headline:t,subline:i,icon:s,accentColor:r,tone:a,timer:o,maxTimer:o}}pushBroadcastFeed(e,t,i,s,r=4.4){this.broadcastFeed.unshift({id:this.nextBroadcastId++,icon:e,text:t,accentColor:i,tone:s,timer:r,maxTimer:r}),this.broadcastFeed.length>4&&(this.broadcastFeed.length=4)}setCarCombatBadge(e,t,i,s=2.4){e&&(e.powerUps.statusBadge=t,e.powerUps.statusColor=i,e.powerUps.statusTimer=s)}isLocalPlayerCar(e){const t=this.cars[e];return!t||!t.isHuman||t.isRemoteHuman?!1:this.mode==="online"?e===this.onlineLocalSlot:!0}getCarColorMeta(e){const t=(e.liveryIndex%js.length+js.length)%js.length,i=js[t];return{key:i,label:_u[i],hex:e.primaryColor}}announceLapRecordIfBeaten(e,t){if(!e||!Number.isFinite(t)||t<4)return!1;const i=this.track.def.id,s=this.bestLaps[i]??null,r=s!==null&&t<s-.01,a=this.raceFastestLap!==null&&t<this.raceFastestLap-.01,o=s===null&&this.raceFastestLap===null;if((this.raceFastestLap===null||t<this.raceFastestLap)&&(this.raceFastestLap=t),!r&&!a&&!o)return!1;const c=this.getCarColorMeta(e),l=`laprec_${c.key}`,h=r?`${Zn(t)} — New all-time stage record!`:o?`${Zn(t)} — New stage benchmark!`:`${Zn(t)} — Fastest lap of the race!`;return this.sound.playAnnouncer(l),this.setCarCombatBadge(e,"⏱️ LAP RECORD!",c.hex,2.8),this.showSportsBanner(r?"ALL-TIME TRACK RECORD":"NEW FASTEST LAP",`NEW LAP RECORD BY ${c.label.toUpperCase()} CAR!`,`${e.name} · ${h}`,"⏱️",c.hex,"hype",2.6),this.pushBroadcastFeed("⏱️",`New lap record by ${c.label} car (${e.name}) — ${Zn(t)}!`,c.hex,this.isLocalPlayerCar(e.id)?"hit":"info",5),!0}checkLeadChangeCommentary(){if(this.mode==="timetrial"||this.cars.length<2||this.raceTime<2)return;let e=this.cars[0];for(let a=1;a<this.cars.length;a++){const o=this.cars[a];o.finished&&e.finished?o.finishOrder>0&&(e.finishOrder<=0||o.finishOrder<e.finishOrder)&&(e=o):(o.finished||!e.finished&&o.totalProgress>e.totalProgress)&&(e=o)}if(!e)return;if(this.currentLeaderId<0){this.currentLeaderId=e.id;return}if(e.id===this.currentLeaderId)return;const t=this.cars[this.currentLeaderId];if(t&&!e.finished&&!t.finished&&e.totalProgress-t.totalProgress<.0045||this.raceTime-this.lastLeadChangeAt<3.2)return;this.currentLeaderId=e.id,this.lastLeadChangeAt=this.raceTime;const i=this.getCarColorMeta(e),s=this.isLocalPlayerCar(e.id),r=`lead_${i.key}`;this.sound.playAnnouncer(r),s||this.setCarCombatBadge(e,"👑 LEADER!",i.hex,2.4),this.showSportsBanner("LEAD CHANGE · P1",`${i.label.toUpperCase()} CAR TAKES THE LEAD!`,s?"You moved into 1st place — defend the line!":`${e.name} just overtook into 1st place!`,"👑",i.hex,s?"hype":"deploy",2.25),this.pushBroadcastFeed("👑",`${i.label} car (${e.name}) takes the lead!`,i.hex,s?"hit":"info",4.4)}processPowerUpBroadcastEvents(e){for(const i of e.powerUpPicked){const s=Ei[i.kind];this.isLocalPlayerCar(i.carId)&&(this.sound.playPowerUpPickup(),this.sound.playAnnouncer(Math.random()<.72?"powerup":"mystery_box"),this.showSportsBanner("POWER-UP READY · PRESS SPACE",`${s.name.toUpperCase()}!`,s.desc,s.icon,s.color,"deploy",1.95))}let t=!1;for(const i of e.powerUpUsed){const s=this.cars[i.carId],r=Ei[i.kind],a=this.isLocalPlayerCar(i.carId),o=i.targetCarId!==void 0&&i.targetCarId>=0?this.cars[i.targetCarId]:void 0;if(s&&!a&&(i.kind==="antigrav"?this.setCarCombatBadge(s,"🛸 ANTI-GRAV","#22d3ee",2.4):i.kind==="nitro_star"?this.setCarCombatBadge(s,"⭐ SUPER STAR","#facc15",2.6):i.kind==="shield"?this.setCarCombatBadge(s,"🛡️ SHIELDED","#67e8f9",2):i.kind==="mega_boost"&&this.setCarCombatBadge(s,"🔥 HYPER JET","#38bdf8",2)),a){this.sound.playPowerUpActivate(i.kind);let c=`${r.name.toUpperCase()}!`,l=r.desc,h="SPORTS COMMENTARY",d="deploy",u=i.kind;switch(i.kind){case"oil_drop":c="OIL DEPLOYED!",l="Slippery trap laid behind you — watch the mirrors!";break;case"antigrav":c="ANTI-GRAVITY!",l="Floating 3m over the track — stay inside the road!";break;case"rocket":c="HOMING ROCKET AWAY!",l=o?`Locked onto ${o.name}!`:"Tracking down the stage!";break;case"nitro_star":c="SUPER STAR!",l="Invincible rainbow frenzy — smash through rivals!",d="hype";break;case"mine":c="BLAST MINE ARMED!",l="Proximity explosive armed on the racing line!";break;case"emp_shock":(i.hitCount??0)>=2?(t=!0,h="MULTI-HIT SURGE!",c=`EMP ZAPPED ${i.hitCount} RIVALS!`,l="Power cut across the field — massive gain!",d="hit",u="multi_hit",this.sound.playHitConfirm("emp_shock",!1)):(c="EMP LIGHTNING!",l=(i.hitCount??0)===1?"Rival power cut across the stage!":"Electric surge unleashed!");break;case"shockwave":c="SONIC PULSE!",l="Blast wave clearing nearby rivals & traps!";break;case"mega_boost":c="HYPER JET ENGAGED!",l="100% Turbo refill + overdrive afterburner!";break;case"spring_jump":c="MEGA JUMP!",l="Vaulting sky-high over traps & hairpins!";break;case"shield":c="PLASMA SHIELD UP!",l="Next rocket, mine, oil, or shockwave blocked!",d="shield";break;case"ice_freeze":c="CRYO WAVE!",l="Sub-zero frost blast launched down the road!";break;case"swap_warp":c="MAGNET SLINGSHOT!",l=o?`Grapple locked onto ${o.name}!`:"Magnetic surge engaged!";break}this.sound.playAnnouncer(u),this.showSportsBanner(h,c,l,r.icon,r.color,d,2.05);const f=i.kind==="oil_drop"?"You deployed Oil Slick!":i.kind==="mine"?"You armed a Blast Mine!":i.kind==="rocket"&&o?`You fired a Rocket at ${o.name}!`:i.kind==="swap_warp"&&o?`You grappled onto ${o.name}!`:i.kind==="emp_shock"&&(i.hitCount??0)>0?`Your EMP zapped ${i.hitCount} rival${i.hitCount===1?"":"s"}!`:`You activated ${r.name}!`;this.pushBroadcastFeed(r.icon,f,r.color,t?"hit":"deploy")}else if(s){const c=i.kind==="oil_drop"?`${s.name} deployed Oil Slick`:i.kind==="mine"?`${s.name} dropped a Blast Mine`:i.kind==="rocket"?`${s.name} fired a Homing Rocket!`:i.kind==="emp_shock"?`${s.name} triggered EMP Lightning!`:i.kind==="antigrav"?`${s.name} engaged Anti-Gravity!`:`${s.name} used ${r.name}`;this.pushBroadcastFeed(r.icon,c,r.color,"deploy",3.6)}}for(const i of e.powerUpHit){const s=this.cars[i.carId],r=i.attackerId>=0?this.cars[i.attackerId]:void 0,a=Ei[i.kind],o=this.isLocalPlayerCar(i.carId),c=r?this.isLocalPlayerCar(r.id):!1;if(s)if(i.blocked)this.setCarCombatBadge(s,"🛡️ BLOCKED!","#67e8f9",2.2);else{const l={oil_drop:"🛢️ SPUN OUT!",rocket:"🚀 BLASTED!",mine:"💣 BLOWN UP!",ice_freeze:"❄️ FROZEN!",emp_shock:"⚡ ZAPPED!",shockwave:"💥 PULSED!",nitro_star:"⭐ SMASHED!",antigrav:"🛸 HIT!",mega_boost:"🔥 HIT!",spring_jump:"🦘 HIT!",shield:"🛡️ HIT!",swap_warp:"🧲 PULLED!"};this.setCarCombatBadge(s,l[i.kind]??"💥 HIT!",a.color,2.6)}if(c&&!o&&s)if(this.sound.playHitConfirm(i.kind,i.blocked),i.blocked)this.sound.playAnnouncer("shield_blocked"),this.showSportsBanner("BLOCKED BY RIVAL","SHIELD BLOCKED!",`${s.name}'s Plasma Shield absorbed your ${a.name}!`,"🛡️","#67e8f9","shield",2.15),this.pushBroadcastFeed("🛡️",`${s.name} blocked your ${a.name}!`,"#67e8f9","shield");else{if(i.kind==="emp_shock"&&t){this.pushBroadcastFeed("⚡",`Your EMP zapped ${s.name}!`,"#2ee59d","hit");continue}let l="direct_hit",h="DIRECT HIT!",d="TARGET WIPED OUT!",u=`${s.name} hit by your ${a.name}!`,f=`🎯 Your ${a.name} hit ${s.name}!`;i.kind==="oil_drop"?(l="oil_hit",h="OIL TRAP SPRUNG!",d="WHAT A SPIN!",u=`${s.name} spun out on your Oil Slick!`,f=`🛢️ ${s.name} spun out on YOUR Oil Slick!`):i.kind==="rocket"?(l="rocket_hit",h="DIRECT HIT!",d="BULLSEYE!",u=`Your Homing Rocket blasted ${s.name} sky-high!`,f=`🚀 YOUR Rocket blasted ${s.name}!`):i.kind==="mine"?(l="mine_hit",h="MINE DETONATED!",d="BOOM!",u=`${s.name} drove right into your Blast Mine!`,f=`💣 ${s.name} hit YOUR Blast Mine!`):i.kind==="ice_freeze"?(l="freeze_hit",h="CRYO IMPACT!",d="FROZEN SOLID!",u=`${s.name}'s tires are frozen by your Cryo Wave!`,f=`❄️ YOUR Cryo Wave froze ${s.name}!`):i.kind==="shockwave"?(l="wipeout",h="SONIC BLAST!",d="WHAT A WIPEOUT!",u=`Your Sonic Pulse launched ${s.name} sideways!`,f=`💥 YOUR Sonic Pulse blasted ${s.name}!`):i.kind==="nitro_star"?(l="wipeout",h="STAR TAKEDOWN!",d="UNSTOPPABLE!",u=`You smashed right through ${s.name}!`,f=`⭐ You smashed ${s.name} with Super Star!`):i.kind==="emp_shock"&&(l="direct_hit",h="EMP DIRECT HIT!",d="POWER CUT!",u=`Your EMP zapped ${s.name}!`,f=`⚡ YOUR EMP zapped ${s.name}!`),this.sound.playAnnouncer(l),this.showSportsBanner(h,d,u,a.icon,"#2ee59d","hit",2.45),this.pushBroadcastFeed(a.icon,f,"#2ee59d","hit",4.8)}else if(o)if(this.sound.playPowerUpHit(i.kind,i.blocked),i.blocked)this.sound.playAnnouncer("shield_blocked"),this.showSportsBanner("PLASMA DEFENSE","SHIELD BLOCKED!",r?`Blocked ${r.name}'s ${a.name}!`:`Plasma Shield blocked ${a.name}!`,"🛡️","#67e8f9","shield",2.1),this.pushBroadcastFeed("🛡️",r?`Your Shield blocked ${r.name}'s ${a.name}!`:"Your Shield blocked a hazard!","#67e8f9","shield");else{const l=i.kind==="ice_freeze"?"freeze_hit":"wipeout";this.sound.playAnnouncer(l),this.showSportsBanner("INCOMING HIT!",`${a.shortName} IMPACT!`,r?`Hit by ${r.name}'s ${a.name}!`:`Spun out on ${a.name}!`,a.icon,"#ff453a","danger",2.15),this.pushBroadcastFeed(a.icon,r?`${r.name} hit YOU with ${a.name}!`:`You spun out on ${a.name}!`,"#ff453a","danger")}else if(s&&r){const l=i.blocked?`${s.name}'s Shield blocked ${r.name}'s ${a.shortName}`:i.kind==="oil_drop"?`${s.name} spun out on ${r.name}'s Oil!`:i.kind==="rocket"?`${r.name} rocketed ${s.name}!`:i.kind==="mine"?`${s.name} hit ${r.name}'s Blast Mine!`:i.kind==="ice_freeze"?`${r.name} froze ${s.name}!`:`${r.name} hit ${s.name} with ${a.shortName}!`;if(this.pushBroadcastFeed(i.blocked?"🛡️":a.icon,l,i.blocked?"#67e8f9":a.color,"info",3.8),this.isSpectatingRace()){this.sound.playPowerUpHit(i.kind,i.blocked);const h=i.blocked?"shield_blocked":i.kind==="oil_drop"?"oil_hit":i.kind==="rocket"?"rocket_hit":i.kind==="mine"?"mine_hit":i.kind==="ice_freeze"?"freeze_hit":"wipeout";this.sound.playAnnouncer(h),this.showSportsBanner(i.blocked?"DEFENSE":"LIVE TRACK ACTION",i.blocked?"SHIELD BLOCKED!":`${a.shortName} HIT!`,l,i.blocked?"🛡️":a.icon,i.blocked?"#67e8f9":a.color,i.blocked?"shield":"deploy",2.1)}}}for(const i of e.antigravDrop){const s=this.cars[i.carId];this.setCarCombatBadge(s,"🛸 OFF-TRACK!","#22d3ee",2.2),this.isLocalPlayerCar(i.carId)?(this.sound.playAntiGravDrop(),this.sound.playAnnouncer("antigrav_lost"),this.showSportsBanner("ANTI-GRAVITY CUTOUT","OFF-TRACK DROP!","Drifted off the road — anti-gravity disengaged!","🛸","#ff453a","danger",2.2),this.pushBroadcastFeed("🛸","You drifted off-track & lost Anti-Gravity!","#ff453a","danger")):s&&(this.pushBroadcastFeed("🛸",`${s.name} lost Anti-Gravity off-track!`,"#22d3ee","info",3.6),this.isSpectatingRace()&&(this.sound.playAntiGravDrop(),this.sound.playAnnouncer("antigrav_lost"),this.showSportsBanner("ANTI-GRAVITY CUTOUT","OFF-TRACK DROP!",`${s.name} drifted outside the road and plummeted!`,"🛸","#22d3ee","danger",2.1)))}}stepSimulation(e){this.simTime+=e,this.shakeAmount=Math.max(0,this.shakeAmount-e*14);for(let t=0;t<this.cars.length;t++){const i=this.cars[t];i.prevX=i.x,i.prevY=i.y,i.prevZ=i.z,i.prevAngle=i.angle}if(this.phase==="title"||this.phase==="online_lobby"){const t=ua(),i=this.cameraMode==="chase3d"?1.16:1.12,s=.96;for(const r of this.cars){const a=tr(r,this.cars,this.track,this.wrenches,e,void 0,i,this.tornado);ps(r,a,this.track,this.particles,e,this.simTime,t,!1,i,s,this.debris)}kl(this.cars,this.track,this.particles,t,this.debris),Nl(this.props,this.cars,this.particles,e,t),Il(this.debris,e),Ul(this.wrenches,this.cars,e,t),Ol(this.powerUpBoxes,this.cars,this.track,this.particles,e,t);for(const r of this.cars)r.powerUps.held&&(r.powerUps.aiUseDelay-=e,r.powerUps.aiUseDelay<=0&&Fi(r,this.cars,this.powerUpHazards,this.particles,t));zl(this.powerUpHazards,this.cars,this.track,this.particles,e,t),Fl(this.tornado,this.track,this.cars,this.particles,e,t),this.particles.update(e);return}if(this.phase==="stage_intro"){this.phaseTimer-=e,this.particles.update(e),this.phaseTimer<=0&&(this.phase="countdown",this.phaseTimer=2.6,this.lastCountdownShown=-1,this.renderOverlay());return}if(this.phase==="countdown"){this.phaseTimer-=e,this.particles.update(e);const t=this.input.getPlayerInput(0,this.mode==="timetrial"?1:this.playerCount),i=t.up||t.boost?78:0;this.sound.updateDrivingAudio(!0,i,0,S.Tarmac,!1,t.boost,t.up||t.boost,!0);const s=Math.ceil(this.phaseTimer/.8),r=Math.max(0,Math.min(3,s));r!==this.lastCountdownShown&&(this.lastCountdownShown=r,this.sound.playCountdown(r===0),this.renderOverlay()),this.phaseTimer<=0&&(this.phase="racing",this.sound.playCountdown(!0),this.renderOverlay());return}if(this.phase==="racing"){this.raceTime+=e,this.lapToast&&(this.lapToast.timer-=e,this.lapToast.timer<=0&&(this.lapToast=null)),this.sportsBanner&&(this.sportsBanner.timer-=e,this.sportsBanner.timer<=0&&(this.sportsBanner=null));for(let h=this.broadcastFeed.length-1;h>=0;h--)this.broadcastFeed[h].timer-=e,this.broadcastFeed[h].timer<=0&&this.broadcastFeed.splice(h,1);const t=ua(),i=this.mode==="timetrial",s=this.mode==="online",r=s&&this.net.isHost(),a=this.cameraMode==="chase3d"?1.18:1.14,o=.96,c=performance.now();for(let h=0;h<this.cars.length;h++){const d=this.cars[h];if(s)if(d.playerSlot===0){const u=this.input.getPlayerInput(0,1);if(!d.finished&&u.powerUp&&!this.prevPowerUpBtn[0]&&d.powerUps.held){const p=Fi(d,this.cars,this.powerUpHazards,this.particles,t);p&&this.net.sendControl({type:"powerup_use",slot:h,kind:p})}this.prevPowerUpBtn[0]=u.powerUp;const f=d.finished?tr(d,this.cars,this.track,this.wrenches,e,t,a,this.tornado):u;ps(d,f,this.track,this.particles,e,this.raceTime,t,!1,a,o,this.debris)}else if(!d.isHuman&&r){if(d.powerUps.held&&!d.finished&&(d.powerUps.aiUseDelay-=e,d.powerUps.aiUseDelay<=0)){const f=Fi(d,this.cars,this.powerUpHazards,this.particles,t);f&&this.net.sendControl({type:"powerup_use",slot:h,kind:f})}const u=tr(d,this.cars,this.track,this.wrenches,e,t,a,this.tornado);ps(d,u,this.track,this.particles,e,this.raceTime,t,!1,a,o,this.debris)}else this.interpolator.applyToCar(d,h,c,e,this.track,this.particles);else if(d.isHuman&&!d.finished&&d.playerSlot!==null){const u=d.playerSlot,f=this.input.getPlayerInput(u,i?1:this.playerCount);f.powerUp&&!this.prevPowerUpBtn[u]&&d.powerUps.held&&Fi(d,this.cars,this.powerUpHazards,this.particles,t),this.prevPowerUpBtn[u]=f.powerUp,ps(d,f,this.track,this.particles,e,this.raceTime,t,i,a,o,this.debris)}else{!i&&d.powerUps.held&&!d.finished&&(d.powerUps.aiUseDelay-=e,d.powerUps.aiUseDelay<=0&&Fi(d,this.cars,this.powerUpHazards,this.particles,t));const u=tr(d,this.cars,this.track,this.wrenches,e,t,a,this.tornado);ps(d,u,this.track,this.particles,e,this.raceTime,t,i,a,o,this.debris)}}if(i&&this.cars[0]){const h=this.cars[0];this.currentLapGhost.length<7200&&this.currentLapGhost.push({x:h.x,y:h.y,angle:h.angle,layer:h.layer,z:h.z})}if(kl(this.cars,this.track,this.particles,t,this.debris),Nl(this.props,this.cars,this.particles,e,t),Il(this.debris,e),Ul(this.wrenches,this.cars,e,t),Ol(this.powerUpBoxes,this.cars,this.track,this.particles,e,t),zl(this.powerUpHazards,this.cars,this.track,this.particles,e,t),Fl(this.tornado,this.track,this.cars,this.particles,e,t),this.particles.update(e),t.screenShake>0&&(this.shakeAmount=Math.max(this.shakeAmount,t.screenShake)),s&&c-this.lastNetSendMs>=50){this.lastNetSendMs=c;const h=this.raceTime*1e3;if(this.onlineLocalSlot>=0){const d=this.cars[this.onlineLocalSlot];d&&this.net.sendCarTelemetry(d,this.onlineLocalSlot,h)}if(r)for(let d=0;d<this.cars.length;d++)this.cars[d].isHuman||this.net.sendCarTelemetry(this.cars[d],d,h)}if(s)for(const h of t.carBump){if(h.carA===void 0||h.carB===void 0||h.nx===void 0||h.ny===void 0)continue;const d=this.cars[h.carA],u=this.cars[h.carB];if(!d||!u||!(d.playerSlot===0&&u.isRemoteHuman||u.playerSlot===0&&d.isRemoteHuman))continue;const p=d.playerSlot===0?h.carA:h.carB,v=d.playerSlot===0?h.carB:h.carA,m=`${p}-${v}`,g=this.lastBumpSendMs.get(m)??0;if(c-g<160)continue;this.lastBumpSendMs.set(m,c);const M=d.playerSlot===0?1:-1,b=h.impulse??52;this.net.sendControl({type:"car_bump",fromSlot:p,toSlot:v,dvx:h.nx*b*M*.85,dvy:h.ny*b*M*.85,spinKick:(d.playerSlot===0?h.torqueB:h.torqueA)??0,impact:h.impact,takedown:!!h.takedown})}const l=h=>s?h===this.onlineLocalSlot:!0;for(const h of t.wallHit)h.isHuman&&l(h.carId)&&this.sound.playWallHit(h.impact);for(const h of t.carBump)h.involvesHuman&&this.sound.playBump(h.impact);for(const h of t.partDetached)h.involvesHuman&&this.sound.playPartDetach();for(const h of t.bumpThump)h.isHuman&&this.sound.playBumpThump(h.kind,h.intensity);for(const h of t.honks)this.sound.playHonk(h.carId,h.doubleHonk);for(const h of t.propHit)h.involvesHuman&&this.sound.playPropHit(h.kind);for(const h of t.backfire)h.isHuman&&l(h.carId)&&this.sound.playBackfire();for(const h of t.crash)h.isHuman&&l(h.carId)&&this.sound.playCrash();for(const h of t.wrenchPicked)h.isHuman&&l(h.carId)&&this.sound.playWrench();for(const h of t.rampLaunch)h.isHuman&&l(h.carId)&&this.sound.playRamp();for(const h of t.oilSpin)h.isHuman&&l(h.carId)&&this.sound.playOilSpin();this.processPowerUpBroadcastEvents(t);for(const h of t.lapCompleted){const d=this.cars[h.carId];if(s&&d&&(d.playerSlot===0||!d.isHuman&&r)&&this.net.sendControl({type:"lap_finish",raceId:this.onlineRaceId,slot:h.carId,lap:h.lap,lapTime:h.lapTime,finished:h.finished,finishTime:d.finishTime||this.raceTime,bestLapTime:d.bestLapTime}),h.isHuman&&l(h.carId)){const u=this.track.def.id,f=this.bestLaps[u]??null;if(i){this.lastLapDelta=f!==null?h.lapTime-f:null;const v=f===null||h.lapTime<f,m=this.ghostCache.get(u);(!m||h.lapTime<m.lapTime)&&this.currentLapGhost.length>30&&this.ghostCache.set(u,{lapTime:h.lapTime,samples:this.currentLapGhost}),this.currentLapGhost=[];const g=this.lastLapDelta!==null?` (${this.lastLapDelta<=0?"-":"+"}${Math.abs(this.lastLapDelta).toFixed(1)}s)`:"";this.lapToast={text:v?`NEW BEST LAP! ${Zn(h.lapTime)}`:`LAP ${h.lap-1}: ${Zn(h.lapTime)}${g}`,good:v||this.lastLapDelta!==null&&this.lastLapDelta<=0,timer:2.3}}const p=this.announceLapRecordIfBeaten(d,h.lapTime);this.saveBestLap(u,h.lapTime),this.sound.playLap(h.finished||i&&(f===null||h.lapTime<f)),!i&&!h.finished&&(Bl(this.powerUpBoxes,this.track,this.cars),h.lap===on?(this.sound.playAnnouncer("final_lap"),p||this.showSportsBanner("WHITE FLAG · LAP 3 OF 3","FINAL LAP!","Mystery Boxes reshuffled to new random locations!","🏁","#facc15","hype",2.6),this.pushBroadcastFeed("🏁","FINAL LAP! Mystery Boxes reshuffled!","#facc15","info",4.6)):this.pushBroadcastFeed("🎁",`Lap ${h.lap} — Mystery Boxes reshuffled!`,"#38bdf8","info",3.6))}else i||(this.announceLapRecordIfBeaten(d,h.lapTime),this.isSpectatingRace()&&!h.finished&&h.carId===this.currentLeaderId&&(Bl(this.powerUpBoxes,this.track,this.cars),h.lap===on&&(this.sound.playAnnouncer("final_lap"),this.pushBroadcastFeed("🏁","FINAL LAP! Mystery Boxes reshuffled!","#facc15","info",4.6))));if(h.finished&&(this.finishCounter+=1,this.isSpectatingRace()&&this.finishCounter===1&&d)){this.sound.playLap(!0);const u=this.getCarColorMeta(d);this.showSportsBanner("CHECKERED FLAG",`${u.label.toUpperCase()} CAR WINS!`,`${d.name} takes the heat in ${Zn(d.finishTime||this.raceTime)}!`,"🏆",u.hex,"hype",4)}}if(this.checkLeadChangeCommentary(),this.isSpectatingRace()){const h=this.renderer3d.getSpectatorTelemetry(),d=Math.max(0,1-h.nearestCarDist/165);d>.05?this.sound.updateDrivingAudio(!0,h.nearestCarSpeed*d,0,S.Gravel,!1,!1,d>.35,!0):this.sound.updateDrivingAudio(!1,0,0,S.Tarmac,!1,!1,!1,!0)}else{const h=this.cars.find(d=>d.playerSlot===0);if(h&&h.crashTimer<=0&&h.respawnTimer<=0){const d=Math.hypot(h.vx,h.vy);this.sound.updateDrivingAudio(!0,d,h.driftIntensity,h.currentSurface,h.z>.8,h.boosting,h.suspension.throttleActive,h.suspension.rearGrounded)}else this.sound.updateDrivingAudio(!1,0,0,S.Tarmac,!1,!1,!1,!0)}if(!i&&this.mode!=="spectator"){const h=this.cars.find(p=>p.playerSlot===0),d=this.cars.filter(p=>p.isHuman),u=d.length>0?d.every(p=>p.finished):s&&this.cars.length>0&&this.cars.every(p=>p.finished),f=!!(h!=null&&h.finished);s&&f&&!u&&(this.onlineFinishWait+=e),(u||s&&!this.onlineIsSpectator&&this.onlineFinishWait>=12)&&(this.postFinishTimer+=e,this.postFinishTimer>=1.35&&this.finishStage())}return}this.particles.update(e)}renderSurfacePills(e){return e.map(t=>{const i=Pn[t];return`<span class="surface-pill ${i.pillClass}">${i.name}</span>`}).join("")}renderOverlay(){var t,i,s,r,a,o,c,l,h,d,u,f,p,v,m,g,M,b,x,E,T,y,w,D,R,P,k;const e=this.overlay;if(this.phase==="racing"){if(e.classList.remove("interactive","title-backdrop","drone-backdrop"),e.onclick=null,this.isSpectatingRace()){const N=this.mode==="online";this.raceHud.unmount(),this.spectatorHud.mount(e,this.currentStageIdx,this.track.def.name,this.spectatorAutoPilot,document.pointerLockElement===this.glCanvas,this.sound.muted,{onPrevStage:()=>{N||this.startSpectatorMode((this.currentStageIdx-1+Mt.length)%Mt.length,!1)},onNextStage:()=>{N||this.startSpectatorMode((this.currentStageIdx+1)%Mt.length,!1)},onToggleAutoPilot:()=>{this.spectatorAutoPilot=!this.spectatorAutoPilot,this.spectatorHud.syncButtons(this.spectatorAutoPilot,document.pointerLockElement===this.glCanvas,this.sound.muted)},onTogglePointerLock:()=>this.toggleSpectatorPointerLock(),onSelectTrackCar:L=>this.selectSpectatorTrackCar(L),onToggleRtx:()=>this.toggleRtxMode(),onToggleMute:()=>{this.sound.toggleMute(),this.spectatorHud.syncButtons(this.spectatorAutoPilot,document.pointerLockElement===this.glCanvas,this.sound.muted,this.rtxEnabled)},onRestartRace:()=>{N||this.startSpectatorMode(this.currentStageIdx,!0)},onMenu:()=>{N&&this.net.status==="connected"?this.returnToOnlineLobby():this.enterTitle()}},N,this.rtxEnabled);return}this.spectatorHud.unmount(),this.raceHud.mount(e,this.playerCount,this.mode==="timetrial",this.cameraMode,this.sound.muted,{onCycleCamera:()=>this.cycleCameraMode(),onNextTimeTrialStage:()=>{const N=(this.currentStageIdx+1)%Mt.length;this.selectedStageIdx=N,this.startStage(N)},onToggleRtx:()=>this.toggleRtxMode(),onToggleMute:()=>{this.sound.toggleMute(),this.raceHud.syncButtons(this.cameraMode,this.sound.muted,this.rtxEnabled)},onRestart:()=>{this.mode==="online"?this.net.isHost()&&this.startOnlineRaceAsHost():this.startStage(this.currentStageIdx)},onMenu:()=>{this.mode==="online"&&this.net.status==="connected"?(this.net.setReady(!1),this.phase="online_lobby",this.sound.updateDrivingAudio(!1,0,0,S.Tarmac,!1),this.sound.setMenuMusic(!0),this.setupStage(this.selectedStageIdx,!0),this.renderOverlay()):this.enterTitle()}},this.rtxEnabled);return}if(this.raceHud.unmount(),this.phase==="stage_intro"){e.classList.remove("interactive","title-backdrop","drone-backdrop"),e.onclick=null;const N=this.mode==="timetrial"?"Time Trial · Solo Practice":`Stage ${kn(this.currentStageIdx+1)} / ${kn(Mt.length)}`;e.innerHTML=`
        <div class="banner-toast">
          <div class="banner-eyebrow">${N}</div>
          <div class="banner-stage">${this.track.def.name}</div>
          <div class="banner-sub">${this.mode==="timetrial"?"Unlimited Laps · Best-Lap Ghost Active":this.track.def.subtitle}</div>
          <div class="stage-tags" style="justify-content:center; margin-top:12px;">
            ${this.renderSurfacePills(this.track.def.featuredSurfaces)}
          </div>
        </div>
      `;return}if(this.phase==="countdown"){e.classList.remove("interactive","title-backdrop","drone-backdrop"),e.onclick=null;const N=Math.max(0,Math.min(3,Math.ceil(this.phaseTimer/.8))),L=N===0?"GO!":String(N);e.innerHTML=`
        <div class="banner-countdown-wrap">
          <div class="banner-countdown ${N===0?"banner-go":""}">${L}</div>
        </div>
      `;return}if(e.classList.add("interactive"),this.phase==="title"&&this.droneShowcase){e.classList.remove("title-backdrop"),e.classList.add("drone-backdrop"),e.innerHTML=`
        <div class="drone-bar">
          <button class="mini-btn" id="btn-drone-prev" title="Previous Stage (←)">&#8592;</button>
          <span class="pulse-dot"></span>
          <span class="drone-title">Drone Cam &middot; ${kn(this.selectedStageIdx+1)} ${this.track.def.name}</span>
          <button class="mini-btn" id="btn-drone-next" title="Next Stage (→)">&#8594;</button>
          <button class="mini-btn ${this.rtxEnabled?"rtx-active":""}" id="btn-drone-rtx" title="Toggle Insane GPU Ray-Tracing Graphics (G)">${this.rtxEnabled?"✨ RTX ON":"RTX"}</button>
          <button class="mini-btn spec-active-btn" id="btn-drone-spectate" title="Take Manual Control of the Drone">Fly Drone</button>
          <button class="mini-btn drone-back" id="btn-drone-menu">Return to Menu</button>
        </div>
      `,e.onclick=N=>{N.target===e&&this.setDroneShowcase(!1)},(t=e.querySelector("#btn-drone-prev"))==null||t.addEventListener("click",N=>{N.stopPropagation(),this.selectedStageIdx=(this.selectedStageIdx-1+Mt.length)%Mt.length,this.setupStage(this.selectedStageIdx,!0),this.renderer3d.startDroneFlyover(!1),this.renderOverlay()}),(i=e.querySelector("#btn-drone-next"))==null||i.addEventListener("click",N=>{N.stopPropagation(),this.selectedStageIdx=(this.selectedStageIdx+1)%Mt.length,this.setupStage(this.selectedStageIdx,!0),this.renderer3d.startDroneFlyover(!1),this.renderOverlay()}),(s=e.querySelector("#btn-drone-rtx"))==null||s.addEventListener("click",N=>{N.stopPropagation(),this.toggleRtxMode()}),(r=e.querySelector("#btn-drone-spectate"))==null||r.addEventListener("click",N=>{N.stopPropagation(),this.startSpectatorMode(this.selectedStageIdx,!0)}),(a=e.querySelector("#btn-drone-menu"))==null||a.addEventListener("click",N=>{N.stopPropagation(),this.setDroneShowcase(!1)});return}if(e.classList.remove("drone-backdrop"),e.onclick=null,this.phase==="title"){e.classList.add("title-backdrop");const N=Mt[this.selectedStageIdx]??Mt[0],L=this.bestLaps[N.id]??null,V=Mt.map((Y,G)=>`
          <button class="stage-chip ${G===this.selectedStageIdx?"selected":""}" data-stage="${G}">
            <span class="stage-chip-num">${kn(G+1)}</span>
            <span class="stage-chip-name">${Y.name}</span>
          </button>
        `).join("");e.innerHTML=`
        <div class="title-screen">
          <aside class="title-dock">
            <div class="brand-header">
              <div class="brand-eyebrow">World Rally Championship</div>
              <div class="brand-title">SUPER <span>RALLY</span></div>
              <div class="brand-sub">Mixed-surface hills, crests &amp; gravel drift action</div>
            </div>

            <div class="mode-stack">
              <button class="nav-cta primary" id="btn-championship">
                <span class="nav-cta-text">
                  <span class="nav-cta-title">Championship</span>
                  <span class="nav-cta-desc">${Mt.length}-stage world tour &middot; Service Park upgrades</span>
                </span>
                <span class="nav-cta-arrow">&#8594;</span>
              </button>

              <button class="nav-cta" id="btn-single">
                <span class="nav-cta-text">
                  <span class="nav-cta-title">Single Stage</span>
                  <span class="nav-cta-desc">4-lap race on ${N.name}</span>
                </span>
                <span class="nav-cta-arrow">&#8594;</span>
              </button>

              <button class="nav-cta" id="btn-timetrial">
                <span class="nav-cta-text">
                  <span class="nav-cta-title">Time Trial</span>
                  <span class="nav-cta-desc">Solo practice &middot; Best-lap ghost car</span>
                </span>
                <span class="nav-cta-arrow">&#8594;</span>
              </button>

              <button class="nav-cta online-cta" id="btn-online">
                <span class="nav-cta-text">
                  <span class="nav-cta-title"><span class="online-badge-dot"></span>Online Lobby</span>
                  <span class="nav-cta-desc">Race friends or fly Drone Spectator in live rooms</span>
                </span>
                <span class="nav-cta-arrow">&#8594;</span>
              </button>
            </div>

            <div class="settings-group">
              <div class="seg-row">
                <div class="seg-control" role="group" aria-label="Players">
                  <button class="seg-btn ${this.playerCount===1?"active":""}" id="btn-1p">1 Player</button>
                  <button class="seg-btn ${this.playerCount===2?"active":""}" id="btn-2p">2P Split</button>
                </div>
              </div>
              <div class="seg-row">
                <button class="icon-pill-btn" style="flex:1;" id="btn-title-cam" title="Switch Camera View (V)">
                  Camera: ${this.cameraLabel()}
                </button>
                <button class="icon-pill-btn ${this.sound.muted?"muted":""}" id="btn-title-mute" title="Toggle Audio (M)">
                  ${this.sound.muted?"Audio Off":"Audio On"}
                </button>
              </div>
              <div class="seg-row">
                <button class="icon-pill-btn ${this.rtxEnabled?"rtx-active":""}" style="flex:1;" id="btn-title-rtx" title="Toggle Insane GPU Ray-Tracing: 4K Shadows, GTAO, Live Reflections, HDR Bloom & God-Rays (G)">
                  ${this.rtxEnabled?"✨ RTX Graphics: INSANE":"Graphics: Standard (Enable RTX)"}
                </button>
              </div>
            </div>

            <div class="keycap-footer">
              ${this.playerCount===1?`
                    <span class="keycap-item"><kbd>WASD</kbd> / <kbd>&#8593;&#8595;&#8592;&#8594;</kbd> Drive</span>
                    <span class="keycap-item"><kbd>Space</kbd> Power-Up</span>
                    <span class="keycap-item"><kbd>C</kbd> Drift</span>
                    <span class="keycap-item"><kbd>Shift</kbd> Turbo</span>
                  `:`
                    <span class="keycap-item"><strong>P1</strong> <kbd>WASD</kbd> <kbd>Space</kbd> Item <kbd>C</kbd> Drift <kbd>L-Shift</kbd></span>
                    <span class="keycap-item"><strong>P2</strong> <kbd>&#8593;&#8595;&#8592;&#8594;</kbd> <kbd>Enter</kbd> Item <kbd>R-Shift</kbd></span>
                  `}
            </div>
          </aside>

          <section class="title-right-col">
            <button class="drone-hint-pill" id="btn-drone-launch">
              <span class="pulse-dot"></span>
              Click outside for Full Drone View
            </button>

            <div class="stage-strip-wrap">
              <div class="stage-spotlight">
                <div class="stage-spotlight-left">
                  <div class="stage-code">Stage ${kn(this.selectedStageIdx+1)} of ${kn(Mt.length)}</div>
                  <div class="stage-spotlight-name">${N.name}</div>
                  <div class="stage-spotlight-sub">${N.subtitle}</div>
                </div>
                <div class="stage-spotlight-meta">
                  <div class="stage-best-badge"><span>BEST</span>${Zn(L)}</div>
                  <div class="stage-tags">${this.renderSurfacePills(N.featuredSurfaces)}</div>
                </div>
              </div>
              <div class="stage-selector-grid">${V}</div>
            </div>
          </section>
        </div>
      `,(o=e.querySelector("#btn-1p"))==null||o.addEventListener("click",()=>{this.playerCount=1,this.renderOverlay()}),(c=e.querySelector("#btn-2p"))==null||c.addEventListener("click",()=>{this.playerCount=2,this.renderOverlay()}),(l=e.querySelector("#btn-title-cam"))==null||l.addEventListener("click",()=>{this.cycleCameraMode()}),(h=e.querySelector("#btn-title-mute"))==null||h.addEventListener("click",()=>{this.sound.unlock(),this.sound.toggleMute(),this.renderOverlay()}),(d=e.querySelector("#btn-title-rtx"))==null||d.addEventListener("click",()=>{this.toggleRtxMode()}),(u=e.querySelector("#btn-championship"))==null||u.addEventListener("click",()=>{this.startNewGame("championship",0)}),(f=e.querySelector("#btn-single"))==null||f.addEventListener("click",()=>{this.startNewGame("single",this.selectedStageIdx)}),(p=e.querySelector("#btn-timetrial"))==null||p.addEventListener("click",()=>{this.startNewGame("timetrial",this.selectedStageIdx)}),(v=e.querySelector("#btn-online"))==null||v.addEventListener("click",()=>{this.openOnlineLobby()}),(m=e.querySelector("#btn-drone-launch"))==null||m.addEventListener("click",Y=>{Y.stopPropagation(),this.setDroneShowcase(!0)}),e.onclick=Y=>{const G=Y.target;G!=null&&G.closest(".title-dock, .stage-strip-wrap, button")||this.setDroneShowcase(!0)},e.querySelectorAll(".stage-chip").forEach(Y=>{Y.addEventListener("click",()=>{const G=Number(Y.dataset.stage??0);this.selectedStageIdx=G,this.setupStage(G,!0),this.renderer3d.startDroneFlyover(!1),this.renderOverlay()})});return}if(e.classList.remove("title-backdrop"),this.phase==="online_lobby"){this.renderOnlineLobbyOverlay(e);return}if(this.phase==="stage_results"){const L=[...this.cars].sort((G,ae)=>G.finishOrder-ae.finishOrder).map((G,ae)=>{const $=ch[ae]??1,se=hh[ae]??1;return`
            <tr class="${ae===0?"podium-1":""}">
              <td><span class="pos-badge ${ae===0?"p1":ae===1?"p2":ae===2?"p3":""}">${G.finishOrder}</span></td>
              <td><span class="driver-cell"><span class="swatch" style="background:${G.primaryColor}"></span>${kt(G.name)}</span></td>
              <td>${Zn(G.bestLapTime)}</td>
              <td><span class="pts-delta">+${$}</span> <span style="color:var(--text-muted)">(${G.points})</span></td>
              <td><span class="wrench-delta">+${se+G.stageWrenches} W</span></td>
            </tr>
          `}).join(""),V=this.mode==="championship"&&this.currentStageIdx>=Mt.length-1,Y=this.mode==="online"&&this.net.isHost();e.innerHTML=`
        <div class="glass-modal">
          <div class="modal-header">
            <div>
              <div class="modal-eyebrow">${this.mode==="online"?`Online Room ${kt(this.net.roomCode)} &middot; ${on} Laps`:`Stage ${kn(this.currentStageIdx+1)} Finish &middot; ${on} Laps`}</div>
              <div class="modal-title">${this.track.def.name}</div>
              <div class="modal-sub">${this.track.def.subtitle}</div>
            </div>
          </div>
          <table class="results-table">
            <thead>
              <tr>
                <th>Pos</th>
                <th>Driver</th>
                <th>Best Lap</th>
                <th>Points</th>
                <th>Wrenches</th>
              </tr>
            </thead>
            <tbody>${L}</tbody>
          </table>
          <div class="btn-row">
            <button class="btn-modern" id="btn-results-menu">Main Menu</button>
            ${this.mode==="online"?`<button class="btn-modern secondary" id="btn-online-back-lobby">Back to Lobby</button>
                   ${Y?'<button class="btn-modern primary" id="btn-online-rematch">Race Again &#8594;</button>':""}`:this.mode==="championship"?V?'<button class="btn-modern primary" id="btn-final-podium">Final Standings &#8594;</button>':'<button class="btn-modern primary" id="btn-service-park">Service Park Upgrades &#8594;</button>':`<button class="btn-modern secondary" id="btn-replay">Race Again</button>
                     <button class="btn-modern primary" id="btn-next-single">Next Stage &#8594;</button>`}
          </div>
        </div>
      `,(g=e.querySelector("#btn-service-park"))==null||g.addEventListener("click",()=>this.openServicePark()),(M=e.querySelector("#btn-final-podium"))==null||M.addEventListener("click",()=>{this.phase="championship_over",this.renderOverlay()}),(b=e.querySelector("#btn-replay"))==null||b.addEventListener("click",()=>this.startStage(this.currentStageIdx)),(x=e.querySelector("#btn-next-single"))==null||x.addEventListener("click",()=>{const G=(this.currentStageIdx+1)%Mt.length;this.selectedStageIdx=G,this.startStage(G)}),(E=e.querySelector("#btn-online-back-lobby"))==null||E.addEventListener("click",()=>{this.net.setReady(!1),this.net.isHost()&&(this.net.updateRoomSettings({inRace:!1}),this.net.sendControl({type:"return_lobby"})),this.phase="online_lobby",this.sound.setMenuMusic(!0),this.setupStage(this.selectedStageIdx,!0),this.renderOverlay()}),(T=e.querySelector("#btn-online-rematch"))==null||T.addEventListener("click",()=>{this.startOnlineRaceAsHost()}),(y=e.querySelector("#btn-results-menu"))==null||y.addEventListener("click",()=>this.enterTitle());return}if(this.phase==="service_park"){const N=this.cars.find(G=>G.playerSlot===this.shopPlayerSlot)??this.cars[0],L=Mt[this.currentStageIdx+1],V=this.playerCount===2?`
            <div class="p-tabs">
              <div class="seg-control" style="max-width:340px;">
                <button class="seg-btn ${this.shopPlayerSlot===0?"active":""}" id="tab-p1">P1 Red (${this.cars[0].wrenches}W)</button>
                <button class="seg-btn ${this.shopPlayerSlot===1?"active":""}" id="tab-p2">P2 Blue (${this.cars[1].wrenches}W)</button>
              </div>
            </div>
          `:"",Y=Ky.map(G=>{const ae=N.upgrades[G.key],$=N.wrenches>=Nr&&ae<Kn,se=Array.from({length:Kn},(q,ue)=>`<div class="pip ${ue<ae?"filled":""}"></div>`).join("");return`
          <div class="upgrade-card">
            <div class="upgrade-header">
              <span>${G.label}</span>
              <span class="upgrade-lvl">LV ${ae}/${Kn}</span>
            </div>
            <div class="pip-bar">${se}</div>
            <div class="upgrade-desc">${G.desc}</div>
            <button class="btn-modern ${$?"secondary":""}" style="width:100%; padding:8px 12px;" data-upgrade="${G.key}" ${$?"":"disabled"}>
              ${ae>=Kn?"Max Level":`Upgrade · ${Nr} Wrenches`}
            </button>
          </div>
        `}).join("");e.innerHTML=`
        <div class="glass-modal wide">
          <div class="modal-header">
            <div>
              <div class="modal-eyebrow">Service Park Garage</div>
              <div class="modal-title">Car Setup &amp; Upgrades</div>
              <div class="modal-sub">Next Stage: ${kn(this.currentStageIdx+2)} ${L.name} &mdash; ${L.subtitle}</div>
            </div>
            <div class="wrench-chip">${N.name} &middot; ${N.wrenches} Wrenches</div>
          </div>
          ${V}
          <div class="upgrade-grid">${Y}</div>
          <div class="btn-row">
            <button class="btn-modern primary" id="btn-next-stage">Start Stage ${kn(this.currentStageIdx+2)}: ${L.name} &#8594;</button>
          </div>
        </div>
      `,(w=e.querySelector("#tab-p1"))==null||w.addEventListener("click",()=>{this.shopPlayerSlot=0,this.renderOverlay()}),(D=e.querySelector("#tab-p2"))==null||D.addEventListener("click",()=>{this.shopPlayerSlot=1,this.renderOverlay()}),e.querySelectorAll("[data-upgrade]").forEach(G=>{G.addEventListener("click",()=>{const ae=G.dataset.upgrade;this.buyUpgrade(this.shopPlayerSlot,ae)})}),(R=e.querySelector("#btn-next-stage"))==null||R.addEventListener("click",()=>{this.startStage(this.currentStageIdx+1)});return}if(this.phase==="championship_over"){const N=[...this.cars].sort((Y,G)=>G.points-Y.points),L=N[0],V=N.map((Y,G)=>`
            <tr class="${G===0?"podium-1":""}">
              <td><span class="pos-badge ${G===0?"p1":G===1?"p2":G===2?"p3":""}">${G+1}</span></td>
              <td><span class="driver-cell"><span class="swatch" style="background:${Y.primaryColor}"></span>${Y.name}</span></td>
              <td><span class="pts-delta">${Y.points} PTS</span></td>
              <td style="color:var(--text-secondary); font-size:12px;">T:${Y.upgrades.tires} &middot; S:${Y.upgrades.suspension} &middot; A:${Y.upgrades.turbo} &middot; V:${Y.upgrades.topSpeed}</td>
            </tr>
          `).join("");e.innerHTML=`
        <div class="glass-modal">
          <div class="modal-header">
            <div>
              <div class="modal-eyebrow">World Tour Complete</div>
              <div class="modal-title">Championship Podium</div>
              <div class="modal-sub">Winner: ${L.name} with ${L.points} points</div>
            </div>
          </div>
          <table class="results-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Driver</th>
                <th>Total Pts</th>
                <th>Final Setup</th>
              </tr>
            </thead>
            <tbody>${V}</tbody>
          </table>
          <div class="btn-row">
            <button class="btn-modern" id="btn-champ-menu">Main Menu</button>
            <button class="btn-modern primary" id="btn-new-champ">New Championship &#8594;</button>
          </div>
        </div>
      `,(P=e.querySelector("#btn-new-champ"))==null||P.addEventListener("click",()=>this.startNewGame("championship",0)),(k=e.querySelector("#btn-champ-menu"))==null||k.addEventListener("click",()=>this.enterTitle())}}renderOpenRoomsHtml(){const e=this.net.getPublicRooms();return e.length===0?`<div style="color:var(--text-muted); font-size:13px; padding:14px 4px; line-height:1.5;">
        Listening on P2P relays for open rooms&hellip;<br/>
        Create a room on the left and share the 4-letter code or invite link!
      </div>`:e.map(t=>{var o;const i=((o=Mt[t.stageIdx%Mt.length])==null?void 0:o.name)??"Alpine Hairpins",s=t.players>=t.maxPlayers||t.inRace,r=t.spectators??0,a=r>0?` &middot; ${r} Drone${r===1?"":"s"}`:"";return`
          <div class="open-room-row">
            <div>
              <div style="font-weight:700; font-size:14px; color:#f8fafc;">
                ${kt(t.hostName)}'s Room <span style="color:#7dd3fc; font-family:'Barlow Condensed',sans-serif; letter-spacing:0.1em; margin-left:6px;">${kt(t.code)}</span>
              </div>
              <div style="font-size:12px; color:var(--text-muted);">
                ${kt(i)} &middot; ${t.players}/${t.maxPlayers} drivers${a} ${t.inRace?"&middot; Racing":"&middot; Open"}
              </div>
            </div>
            <div style="display:flex; gap:6px; flex-shrink:0;">
              <button class="btn-modern ${s?"":"secondary"}" style="padding:6px 10px; font-size:12px;" data-join-code="${kt(t.code)}" ${s?"disabled":""}>
                ${t.inRace?"In Race":t.players>=t.maxPlayers?"Full":"Join"}
              </button>
              <button class="btn-modern spec-btn" style="padding:6px 10px; font-size:12px;" data-spectate-code="${kt(t.code)}" title="Join as Free-Flying Drone Spectator">
                🛸 Spectate
              </button>
            </div>
          </div>
        `}).join("")}bindOpenRoomButtons(e){e.querySelectorAll("[data-join-code]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.joinCode??"";i&&this.joinOnlineRoom(i,!1,!1)})}),e.querySelectorAll("[data-spectate-code]").forEach(t=>{t.addEventListener("click",()=>{const i=t.dataset.spectateCode??"";i&&this.joinOnlineRoom(i,!1,!0)})})}renderOnlineLobbyOverlay(e){var T,y,w,D,R,P,k,N,L,V,Y,G,ae,$,se;if(!(this.net.status==="connected"||this.net.status==="connecting")){e.innerHTML=`
        <div class="glass-modal wide">
          <div class="modal-header">
            <div>
              <div class="modal-eyebrow"><span class="online-badge-dot"></span>Live Online Multiplayer</div>
              <div class="modal-title">Online Rally Lobby</div>
              <div class="modal-sub">Race up to ${Jn} friends with instant 4-letter room codes &mdash; no account needed</div>
            </div>
          </div>

          ${this.lobbyNotice?`<div class="lobby-error-banner">${kt(this.lobbyNotice)}</div>`:""}

          <div class="lobby-grid">
            <div class="lobby-panel">
              <div class="lobby-panel-title">Your Driver Profile</div>
              <input
                class="lobby-input"
                id="inp-driver-name"
                type="text"
                maxlength="14"
                placeholder="Driver Name"
                value="${kt(this.driverName)}"
              />

              <div class="lobby-panel-title" style="margin-top:4px;">Create a Room</div>
              <div class="seg-control" role="group">
                <button class="seg-btn ${this.lobbyIsPublic?"active":""}" id="btn-vis-public">Public Room</button>
                <button class="seg-btn ${this.lobbyIsPublic?"":"active"}" id="btn-vis-private">Private Code</button>
              </div>
              <button class="btn-modern primary" id="btn-create-room" style="width:100%;">
                Create Room &amp; Get Invite Link &#8594;
              </button>

              <div class="lobby-panel-title" style="margin-top:6px;">Join with Room Code</div>
              <div class="lobby-input-row">
                <input
                  class="lobby-input code-input"
                  id="inp-room-code"
                  type="text"
                  maxlength="6"
                  placeholder="WRC7"
                  value="${kt(this.lobbyJoinCode)}"
                />
                <button class="btn-modern secondary" id="btn-join-code" style="flex:1;">Join</button>
                <button class="btn-modern spec-btn" id="btn-spectate-code" title="Join room as Free-Flying Drone Spectator">🛸 Spectate</button>
              </div>
            </div>

            <div class="lobby-panel">
              <div class="lobby-panel-title">
                <span>Open Public Rooms</span>
                <span class="lobby-tag ping">Live P2P</span>
              </div>
              <div class="open-rooms-list" id="lobby-open-rooms">
                ${this.renderOpenRoomsHtml()}
              </div>
            </div>
          </div>

          <div class="btn-row">
            <button class="btn-modern" id="btn-lobby-back">Back to Main Menu</button>
          </div>
        </div>
      `;const q=e.querySelector("#inp-driver-name");q==null||q.addEventListener("input",()=>{this.saveDriverName(q.value)});const ue=e.querySelector("#inp-room-code");ue==null||ue.addEventListener("input",()=>{this.lobbyJoinCode=Ti(ue.value),ue.value=this.lobbyJoinCode}),ue==null||ue.addEventListener("keydown",Pe=>{Pe.key==="Enter"&&this.lobbyJoinCode.length>=3&&this.joinOnlineRoom(this.lobbyJoinCode,!1)}),(T=e.querySelector("#btn-vis-public"))==null||T.addEventListener("click",()=>{this.lobbyIsPublic=!0,this.renderOverlay()}),(y=e.querySelector("#btn-vis-private"))==null||y.addEventListener("click",()=>{this.lobbyIsPublic=!1,this.renderOverlay()}),(w=e.querySelector("#btn-create-room"))==null||w.addEventListener("click",()=>{q&&this.saveDriverName(q.value),this.joinOnlineRoom(Ja(),!0)}),(D=e.querySelector("#btn-join-code"))==null||D.addEventListener("click",()=>{q&&this.saveDriverName(q.value);const Pe=Ti((ue==null?void 0:ue.value)??this.lobbyJoinCode);if(Pe.length<3){this.lobbyNotice="Enter a 4-letter room code to join.",this.renderOverlay();return}this.joinOnlineRoom(Pe,!1,!1)}),(R=e.querySelector("#btn-spectate-code"))==null||R.addEventListener("click",()=>{q&&this.saveDriverName(q.value);const Pe=Ti((ue==null?void 0:ue.value)??this.lobbyJoinCode);if(Pe.length<3){this.lobbyNotice="Enter a 4-letter room code to spectate.",this.renderOverlay();return}this.joinOnlineRoom(Pe,!1,!0)}),(P=e.querySelector("#btn-lobby-back"))==null||P.addEventListener("click",()=>this.enterTitle()),this.bindOpenRoomButtons(e);return}const i=this.net.getPlayers(),s=this.net.getSpectators(),r=this.net.getSettings(),a=this.net.isHost(),o=this.net.isSelfSpectator(),c=i.find(q=>q.isSelf),l=i.every(q=>q.isHost||q.ready),h=this.net.status==="connecting",d=i.length>=Jn&&o,u=!h&&r.inRace&&!!(r.activeSlots&&r.activeSlots.length>0),f=[];for(let q=0;q<Jn;q++){const ue=i[q];if(ue){const Pe=vn[ue.livery%vn.length],O=ue.isSelf?`<div class="livery-picker">
              ${vn.map((K,de)=>`<button class="livery-dot-btn ${ue.livery===de?"active":""}" data-livery="${de}" style="background:${K.hex};" title="${K.name}"></button>`).join("")}
            </div>`:"";f.push(`
          <div class="lobby-seat-card ${ue.isSelf?"self":""}">
            <div class="lobby-seat-left">
              <span class="swatch" style="background:${Pe.hex}; width:14px; height:14px;"></span>
              <div>
                <div class="lobby-seat-name">
                  ${kt(ue.name)}${ue.isSelf?' <span style="color:#7dd3fc; font-weight:500;">(You)</span>':""}
                </div>
                <div style="display:flex; gap:5px; margin-top:3px;">
                  ${ue.isHost?'<span class="lobby-tag host">Host</span>':""}
                  ${ue.isHost?"":ue.ready?'<span class="lobby-tag ready">Ready</span>':'<span class="lobby-tag wait">Not Ready</span>'}
                  ${!ue.isSelf&&ue.pingMs!==null?`<span class="lobby-tag ping">${ue.pingMs} ms</span>`:""}
                </div>
              </div>
            </div>
            ${O}
          </div>
        `)}else f.push(`
          <div class="lobby-seat-card empty">
            <div class="lobby-seat-left">
              <span class="swatch" style="background:rgba(148,163,184,0.35); width:14px; height:14px;"></span>
              <div style="font-size:13px; color:var(--text-muted);">
                ${r.aiFill?"Open Seat (AI Fill if empty)":`Open Seat &mdash; Share code ${kt(this.net.roomCode)}`}
              </div>
            </div>
          </div>
        `)}const p=Mt.map((q,ue)=>`
        <button class="lobby-stage-btn ${r.stageIdx===ue?"selected":""}" data-lobby-stage="${ue}" ${a?"":"disabled"}>
          ${kn(ue+1)} ${kt(q.name)}
        </button>
      `).join(""),v=Mt[r.stageIdx%Mt.length]??Mt[0],m=this.net.isWaitingForHost(),M=this.net.getRelayStats().open>0?"Online":"Reconnecting…",b=s.length>0?` · ${s.length} Drone${s.length===1?"":"s"}`:"",x=h?"Connecting to Rally Relay…":m?`Connecting to Host in ${kt(this.net.roomCode)}… · ${M}`:`${r.isPublic?"Public Room":"Private Room"} · ${i.length}/${Jn} Drivers${b} · ${M}`,E=s.length>0?`
          <div class="lobby-spectator-strip">
            <span class="lobby-spec-label">🛸 Drone Spectators</span>
            <div class="lobby-spec-chips">
              ${s.map(q=>`
                    <span class="lobby-spec-chip ${q.isSelf?"self":""}">
                      ${kt(q.name)}${q.isSelf?" (You)":""}${q.isHost?" · Host":""}
                    </span>
                  `).join("")}
            </div>
          </div>
        `:"";e.innerHTML=`
      <div class="glass-modal wide">
        <div class="room-code-banner">
          <div>
            <div class="modal-eyebrow" style="margin-bottom:2px;">
              <span class="online-badge-dot"></span>${x}
            </div>
            <div class="room-code-big">${kt(this.net.roomCode)}</div>
          </div>
          <div style="display:flex; gap:8px; align-items:center;">
            <button class="btn-modern secondary" id="btn-copy-invite" style="padding:8px 14px; font-size:13px;">
              ${kt(this.copyLinkLabel)}
            </button>
          </div>
        </div>

        ${this.lobbyNotice?`<div class="lobby-error-banner" style="margin-top:10px;">${kt(this.lobbyNotice)}</div>`:""}
        ${m&&this.net.hostWaitTimedOut?`<div class="lobby-error-banner" style="margin-top:10px; display:flex; align-items:center; justify-content:space-between; gap:12px; background:rgba(245,158,11,0.16); border-color:rgba(245,158,11,0.45); color:#fef3c7;">
                <span>Still searching for Host in <strong>${kt(this.net.roomCode)}</strong>. Keep the host tab open on the same version, or take over as Host.</span>
                <button class="mini-btn" id="btn-claim-host" style="flex-shrink:0;">Become Host</button>
              </div>`:""}

        <div class="lobby-grid">
          <div class="lobby-panel">
            <div class="lobby-panel-title">
              <span>Your Role</span>
              <span>${o?"Free-Fly Drone Cam":"Driving on Grid"}</span>
            </div>
            <div class="seg-control" role="group" aria-label="Role">
              <button class="seg-btn ${o?"":"active"}" id="btn-role-driver" ${d?'disabled title="Driver seats full"':""}>
                🏎️ Driver
              </button>
              <button class="seg-btn ${o?"active":""}" id="btn-role-spectator">
                🛸 Drone Spectator
              </button>
            </div>

            <div class="lobby-panel-title" style="margin-top:4px;">
              <span>Starting Grid (${i.length}/${Jn} Human)</span>
              <span>${r.aiFill||i.length===0?"4 Cars w/ AI":"Humans Only"}</span>
            </div>
            <div class="lobby-seat-list">${f.join("")}</div>
            ${E}
          </div>

          <div class="lobby-panel">
            <div class="lobby-panel-title">
              <span>Stage Selection</span>
              <span>${a?"Host Controls":"Host Picks"}</span>
            </div>
            <div class="lobby-stage-grid">${p}</div>
            <div style="font-size:12px; color:var(--text-muted); margin-top:2px;">
              ${kt(v.subtitle)}
            </div>
            <div style="display:flex; align-items:center; justify-content:space-between; margin-top:auto; padding-top:6px; border-top:1px solid rgba(255,255,255,0.08);">
              <span style="font-size:13px; color:#e2e8f0; font-weight:600;">Fill Empty Slots with AI</span>
              <button class="mini-btn" id="btn-toggle-aifill" ${a?"":"disabled"}>
                ${r.aiFill?"AI Fill: ON":"AI Fill: OFF"}
              </button>
            </div>
          </div>
        </div>

        <div class="btn-row">
          <button class="btn-modern" id="btn-leave-room">Leave Room</button>
          ${u?`<button class="btn-modern spec-btn" id="btn-join-live-spec">
                  🛸 Race Live &mdash; Fly Drone Spectator &#8594;
                </button>`:a?`<button class="btn-modern primary" id="btn-start-online" ${h?"disabled":""}>
                    ${o?"Start Race (Fly Drone) &#8594;":l?"Start Race &#8594;":"Start Race Anyway &#8594;"}
                  </button>`:m?'<button class="btn-modern" disabled>Waiting for Host…</button>':o?'<button class="btn-modern spec-btn" disabled>🛸 Ready as Drone Spectator</button>':`<button class="btn-modern ${c!=null&&c.ready?"secondary":"primary"}" id="btn-toggle-ready" ${h?"disabled":""}>
                        ${c!=null&&c.ready?"Ready ✓ (Click to Cancel)":"Ready Up ✓"}
                      </button>`}
        </div>
      </div>
    `,(k=e.querySelector("#btn-claim-host"))==null||k.addEventListener("click",()=>{this.net.claimHostNow()}),(N=e.querySelector("#btn-copy-invite"))==null||N.addEventListener("click",()=>{var ue;const q=`${window.location.origin}${window.location.pathname}?room=${encodeURIComponent(this.net.roomCode)}`;(ue=navigator.clipboard)!=null&&ue.writeText&&navigator.clipboard.writeText(q).then(()=>{this.copyLinkLabel="Link Copied ✓",this.phase==="online_lobby"&&this.renderOverlay(),window.setTimeout(()=>{this.copyLinkLabel="Copy Invite Link",this.phase==="online_lobby"&&this.renderOverlay()},2200)})}),e.querySelectorAll("[data-livery]").forEach(q=>{q.addEventListener("click",()=>{const ue=Number(q.dataset.livery??0);this.net.setLivery(ue)})}),e.querySelectorAll("[data-lobby-stage]").forEach(q=>{q.addEventListener("click",()=>{if(!this.net.isHost())return;const ue=Number(q.dataset.lobbyStage??0);this.selectedStageIdx=ue,this.setupStage(ue,!0),this.net.updateRoomSettings({stageIdx:ue})})}),(L=e.querySelector("#btn-toggle-aifill"))==null||L.addEventListener("click",()=>{this.net.isHost()&&this.net.updateRoomSettings({aiFill:!this.net.getSettings().aiFill})}),(V=e.querySelector("#btn-role-driver"))==null||V.addEventListener("click",()=>{this.pendingSpectateJoin=!1,this.net.setSpectator(!1)}),(Y=e.querySelector("#btn-role-spectator"))==null||Y.addEventListener("click",()=>{this.net.setSpectator(!0)}),(G=e.querySelector("#btn-join-live-spec"))==null||G.addEventListener("click",()=>{const q=this.net.getSettings();q.inRace&&q.activeSlots&&q.activeSlots.length>0&&(this.net.setSpectator(!0),this.launchOnlineRace(q.raceId,q.stageIdx,q.activeSlots,!0))}),(ae=e.querySelector("#btn-toggle-ready"))==null||ae.addEventListener("click",()=>{this.net.setReady(!(c!=null&&c.ready))}),($=e.querySelector("#btn-start-online"))==null||$.addEventListener("click",()=>{this.startOnlineRaceAsHost()}),(se=e.querySelector("#btn-leave-room"))==null||se.addEventListener("click",()=>{this.leaveOnlineRoom(!1)})}destroy(){cancelAnimationFrame(this.rafId),this.net.destroy()}}const Rd=document.getElementById("gl-canvas"),Cd=document.getElementById("game-canvas"),Pd=document.getElementById("ui-overlay");if(!Rd||!Cd||!Pd)throw new Error("Missing #gl-canvas, #game-canvas, or #ui-overlay root elements");new Zy(Rd,Cd,Pd);
