// ===== Discord Activity bootstrap (added by the patcher) =====
import * as DiscordEmbedded from '@discord/embedded-app-sdk';
import { createClient } from '@supabase/supabase-js';
import '@fontsource/chakra-petch/600.css';
import '@fontsource/chakra-petch/700.css';
import '@fontsource/jetbrains-mono/500.css';
import '@fontsource/jetbrains-mono/700.css';
import '@fontsource/plus-jakarta-sans/400.css';
import '@fontsource/plus-jakarta-sans/500.css';
import '@fontsource/plus-jakarta-sans/600.css';
import '@fontsource/plus-jakarta-sans/700.css';
import './cursor-lock.js';

// Developer Portal -> your app -> General Information -> Application ID
const DISCORD_CLIENT_ID = '1541662551396327516';

// Discord adds ?frame_id=... when it opens the game; a normal browser tab doesn't.
const IN_DISCORD = new URLSearchParams(window.location.search).has('frame_id');
if (IN_DISCORD) {
  try {
    // Routes requests for these sites through Discord's proxy (needs matching URL mappings in the portal).
    DiscordEmbedded.patchUrlMappings?.([
      { prefix: '/supabase', target: 'tiaiqkbjygdgvxorsbqu.supabase.co' },
    ]);
    const discordSdk = new DiscordEmbedded.DiscordSDK(DISCORD_CLIENT_ID);
    discordSdk.ready().then(() => console.log('Discord SDK ready')).catch(console.error);
  } catch (err) {
    console.error('Discord SDK failed to start', err);
  }
}
// ===== end of Discord bootstrap =====

    import * as THREE from 'three';
    import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

    const PRIMARY_WEAPONS = ['rifle','ak74','smg','p90','shotgun','autoshotgun','burst','famas','lmg','minigun','sniper','dmr','plasma','arc_burst','cryo_smg','gauss'];
    const SECONDARY_WEAPONS = ['pistol','usp','revolver','deagle','autopistol','burst_pistol','sawnoff','plasma_pistol','flak_pistol'];
    const WEAPON_ORDER = [...PRIMARY_WEAPONS, ...SECONDARY_WEAPONS];
    const STARTER_WEAPONS = ['rifle', 'pistol'];
    const WEAPON_SPECS = {
      rifle:        { id:'rifle',        wSlot:'primary',   slot:1,  price:0,    shortLabel:'AR',   name:'VX-47 Carbine',    category:'Assault Rifle',         catGroup:'Assault',  accentColor:'#f59e0b', roleSummary:'Balanced mid-range rifle',           fireMode:'auto',  damage:22, hsMult:1.65, pellets:1, rpm:630,  magSize:30,  reserveMax:150, reloadDur:1.65, baseSpread:0.0085, adsSpread:0.0022, moveSpread:0.017, airSpread:0.026, recoilPitch:0.021, recoilYaw:0.010, adsFov:58, range:160, falloffStart:28,  falloffEnd:65,  minFalloff:0.68, moveMult:1.00, tracerColor:0xfbbf24, description:'Modular tactical carbine featuring a milled upper rail, skeletonized handguard, and curved 30-round polymer mag. Built for reliable all-range automatic fire with predictable vertical climb.' },
      ak74:         { id:'ak74',         wSlot:'primary',   slot:2,  price:400,  shortLabel:'AK',   name:'AK-74M Spectre',   category:'Heavy Assault Rifle',   catGroup:'Assault',  accentColor:'#ef4444', roleSummary:'Hard-hitting 7.62/5.45 stamped rifle',fireMode:'auto',  damage:28, hsMult:1.72, pellets:1, rpm:545,  magSize:30,  reserveMax:150, reloadDur:1.80, baseSpread:0.0110, adsSpread:0.0026, moveSpread:0.020, airSpread:0.032, recoilPitch:0.029, recoilYaw:0.013, adsFov:57, range:165, falloffStart:32,  falloffEnd:72,  minFalloff:0.72, moveMult:0.97, tracerColor:0xf97316, description:'Stamped-steel Kalashnikov modernized with a skeleton folding stock, ribbed handguard, and curved polymer mag. Punches harder per bullet than the VX-47 with firmer vertical kick.' },
      smg:          { id:'smg',          wSlot:'primary',   slot:3,  price:250,  shortLabel:'SMG',  name:'K-9 Vector',       category:'Submachine Gun',        catGroup:'SMG',      accentColor:'#06b6d4', roleSummary:'920 RPM close-quarters & fast strafe',fireMode:'auto',  damage:15, hsMult:1.50, pellets:1, rpm:920,  magSize:34,  reserveMax:170, reloadDur:1.35, baseSpread:0.0055, adsSpread:0.0032, moveSpread:0.008, airSpread:0.016, recoilPitch:0.014, recoilYaw:0.011, adsFov:64, range:95,  falloffStart:14,  falloffEnd:36,  minFalloff:0.48, moveMult:1.07, tracerColor:0x22d3ee, description:'Compact delayed-blowback PDW with a recessed shroud, angled forward grip, and high-angle stick magazine. Excels at high-speed strafing and tearing through targets at close range.' },
      p90:          { id:'p90',          wSlot:'primary',   slot:4,  price:560,  shortLabel:'PDW',  name:'P90 Phantom',      category:'Tactical PDW',          catGroup:'SMG',      accentColor:'#38bdf8', roleSummary:'50-round top-fed bullet hose',       fireMode:'auto',  damage:14, hsMult:1.48, pellets:1, rpm:980,  magSize:50,  reserveMax:200, reloadDur:1.75, baseSpread:0.0068, adsSpread:0.0034, moveSpread:0.007, airSpread:0.014, recoilPitch:0.013, recoilYaw:0.010, adsFov:63, range:105, falloffStart:16,  falloffEnd:40,  minFalloff:0.50, moveMult:1.06, tracerColor:0x38bdf8, description:'Futuristic bullpup personal defense weapon fed by a horizontal 50-round top magazine. Unmatched hip-fire sprint control and sustained CQB pressure without constant reloading.' },
      shotgun:      { id:'shotgun',      wSlot:'primary',   slot:5,  price:320,  shortLabel:'SG',   name:'M8 Breacher',      category:'Tactical Shotgun',      catGroup:'Shotgun',  accentColor:'#f97316', roleSummary:'High burst up close, steep dropoff',  fireMode:'pump',  damage:15, hsMult:1.40, pellets:8, rpm:78,   magSize:6,   reserveMax:36,  reloadDur:1.90, baseSpread:0.0660, adsSpread:0.0320, moveSpread:0.014, airSpread:0.022, recoilPitch:0.080, recoilYaw:0.025, adsFov:64, range:55,  falloffStart:8,   falloffEnd:24,  minFalloff:0.28, moveMult:1.02, tracerColor:0xf97316, description:'Heavy-gauge pump-action combat shotgun with a ribbed heat-shield barrel, under-tube magazine, and twin-rail pump forend. Delivers an 8-pellet wall of buckshot that punishes close peeks.' },
      autoshotgun:  { id:'autoshotgun',  wSlot:'primary',   slot:6,  price:650,  shortLabel:'ASG',  name:'SPAS-12 Combat',   category:'Semi-Auto Shotgun',     catGroup:'Shotgun',  accentColor:'#fb923c', roleSummary:'Rapid 7-pellet semi-auto breacher',   fireMode:'semi',  damage:12, hsMult:1.35, pellets:7, rpm:210,  magSize:8,   reserveMax:48,  reloadDur:2.10, baseSpread:0.0720, adsSpread:0.0410, moveSpread:0.016, airSpread:0.026, recoilPitch:0.062, recoilYaw:0.022, adsFov:64, range:50,  falloffStart:7,   falloffEnd:22,  minFalloff:0.26, moveMult:0.99, tracerColor:0xfb923c, description:'Ventilated dual-mode combat shotgun featuring a perforated heat shroud, folding hook stock, and 8-shell tube. Rapidly clears tight rooms with fast semi-auto follow-up blasts.' },
      burst:        { id:'burst',        wSlot:'primary',   slot:7,  price:720,  shortLabel:'BR',   name:'BR-15 Striker',    category:'Burst Marksman',        catGroup:'Marksman', accentColor:'#8b5cf6', roleSummary:'3-round laser bursts at range',       fireMode:'burst', burstCount:3, burstInt:0.055, damage:25, hsMult:1.80, pellets:1, rpm:215,  magSize:27,  reserveMax:135, reloadDur:1.70, baseSpread:0.0070, adsSpread:0.0010, moveSpread:0.015, airSpread:0.026, recoilPitch:0.016, recoilYaw:0.006, adsFov:50, range:190, falloffStart:40,  falloffEnd:85,  minFalloff:0.82, moveMult:0.98, tracerColor:0xa78bfa, description:'Precision-machined DMR frame with a free-floating match barrel and low-profile gas block. Fires tight 3-round bursts that lock onto heads across mid-to-long arena sightlines.' },
      famas:        { id:'famas',        wSlot:'primary',   slot:8,  price:480,  shortLabel:'FMS',  name:'FAMAS-G2 Pulse',   category:'Bullpup Burst',         catGroup:'Assault',  accentColor:'#6366f1', roleSummary:'Hyper-fast 3-round CQB burst',        fireMode:'burst', burstCount:3, burstInt:0.042, damage:20, hsMult:1.68, pellets:1, rpm:290,  magSize:30,  reserveMax:150, reloadDur:1.60, baseSpread:0.0075, adsSpread:0.0018, moveSpread:0.012, airSpread:0.022, recoilPitch:0.015, recoilYaw:0.008, adsFov:56, range:155, falloffStart:26,  falloffEnd:62,  minFalloff:0.68, moveMult:1.02, tracerColor:0x818cf8, description:'Compact French bullpup assault rifle with a signature raised rail shroud, rear magazine well, and blistering 1400 RPM intra-burst cyclic cadence for aggressive mid-range duels.' },
      lmg:          { id:'lmg',          wSlot:'primary',   slot:9,  price:920,  shortLabel:'LMG',  name:'MK-48 Titan',      category:'Heavy LMG',             catGroup:'Heavy',    accentColor:'#ea580c', roleSummary:'60-rd belt suppression, heavy handling',fireMode:'auto',  damage:25, hsMult:1.55, pellets:1, rpm:530,  magSize:60,  reserveMax:180, reloadDur:2.75, baseSpread:0.0160, adsSpread:0.0038, moveSpread:0.028, airSpread:0.042, recoilPitch:0.027, recoilYaw:0.014, adsFov:60, range:165, falloffStart:32,  falloffEnd:72,  minFalloff:0.72, moveMult:0.88, tracerColor:0xfb923c, description:'Squad automatic light machine gun built around a vented barrel shroud, chunky box magazine, and reinforced carry frame. Trades movement speed for sustained 60-round lane lock-down.' },
      minigun:      { id:'minigun',      wSlot:'primary',   slot:10, price:1400, shortLabel:'MINI', name:'VULCAN-6 Rotary',  category:'Heavy Rotary Cannon',   catGroup:'Heavy',    accentColor:'#f43f5e', roleSummary:'1150 RPM 6-barrel hailstorm, slow move',fireMode:'auto', damage:13, hsMult:1.38, pellets:1, rpm:1150, magSize:100, reserveMax:300, reloadDur:3.25, baseSpread:0.0185, adsSpread:0.0095, moveSpread:0.026, airSpread:0.045, recoilPitch:0.015, recoilYaw:0.012, adsFov:62, range:140, falloffStart:22,  falloffEnd:58,  minFalloff:0.55, moveMult:0.80, tracerColor:0xfbbf24, description:'Man-portable 6-barrel Gatling rotary cannon fed by a 100-round ammo pod. Heavily reduces sprint agility, but unleashes an unstoppable 1150 RPM wall of lead.' },
      sniper:       { id:'sniper',       wSlot:'primary',   slot:11, price:1300, shortLabel:'SR',   name:'SR-90 Rail',       category:'Precision Rifle',       catGroup:'Marksman', accentColor:'#38bdf8', roleSummary:'1-shot headshot, slow bolt cycle',    fireMode:'bolt',  damage:82, hsMult:2.10, pellets:1, rpm:44,   magSize:5,   reserveMax:25,  reloadDur:2.20, baseSpread:0.0480, adsSpread:0.0002, moveSpread:0.034, airSpread:0.058, recoilPitch:0.105, recoilYaw:0.020, adsFov:28, range:240, falloffStart:200, falloffEnd:240, minFalloff:1.00, moveMult:0.93, tracerColor:0x38bdf8, description:'Long-action anti-materiel bolt rifle with a fluted heavy barrel, monolithic scope rail, and weighted cheek rest. Zero damage dropoff across the arena and lethal on a single clean headshot.' },
      dmr:          { id:'dmr',          wSlot:'primary',   slot:12, price:1000, shortLabel:'DMR',  name:'M14 EBR Marksman', category:'Tactical DMR',          catGroup:'Marksman', accentColor:'#10b981', roleSummary:'High-velocity semi-auto 2-tap rifle', fireMode:'semi',  damage:44, hsMult:1.90, pellets:1, rpm:240,  magSize:15,  reserveMax:75,  reloadDur:1.95, baseSpread:0.0150, adsSpread:0.0006, moveSpread:0.022, airSpread:0.038, recoilPitch:0.042, recoilYaw:0.011, adsFov:44, range:220, falloffStart:50,  falloffEnd:110, minFalloff:0.85, moveMult:0.95, tracerColor:0x34d399, description:'Enhanced Battle Rifle chassis with collapsible twin-rod stock, long fluted match barrel, and 15-round box mag. Drops opponents in two rapid aimed headshots at long range.' },
      plasma:       { id:'plasma',       wSlot:'primary',   slot:13, price:3300, shortLabel:'PLS',  name:'X-09 Volt',        category:'Sci-Fi Energy Rifle',   catGroup:'Sci-Fi',   accentColor:'#39ff9a', roleSummary:'740 RPM zero-drop xeno plasma rifle',  fireMode:'auto',  damage:27, hsMult:1.78, pellets:1, rpm:740,  magSize:42,  reserveMax:210, reloadDur:1.35, baseSpread:0.0034, adsSpread:0.0007, moveSpread:0.0065,airSpread:0.011, recoilPitch:0.009, recoilYaw:0.004, adsFov:58, range:215, falloffStart:90,  falloffEnd:175, minFalloff:0.94, moveMult:1.05, tracerColor:0x39ff9a, description:'Xeno-grown plasma carbine with a pulsing bio-core, glyph-etched chitin plating and a floating emitter halo. Superheated green bolts hold their line across the whole arena.' },
      arc_burst:    { id:'arc_burst',    wSlot:'primary',   slot:14, price:3600, shortLabel:'ARC',  name:'ARC-7 Railcarbine',category:'Sci-Fi Rail Burst',     catGroup:'Sci-Fi',   accentColor:'#39ff9a', roleSummary:'40 dmg twin-bolt lethal xeno lance',  fireMode:'burst', burstCount:2, burstInt:0.032, damage:40, hsMult:1.95, pellets:1, rpm:305,  magSize:28,  reserveMax:140, reloadDur:1.40, baseSpread:0.0038, adsSpread:0.0003, moveSpread:0.007, airSpread:0.013, recoilPitch:0.013, recoilYaw:0.003, adsFov:52, range:235, falloffStart:85,  falloffEnd:165, minFalloff:0.94, moveMult:1.03, tracerColor:0x39ff9a, description:'Salvaged alien rail-lance fused with living circuitry. Fires paired green flechettes that hit like a thrown spear, crowned with forked plasma mandibles.' },
      cryo_smg:     { id:'cryo_smg',     wSlot:'primary',   slot:15, price:2550, shortLabel:'CRYO', name:'HELIX-9 Cryo',     category:'Sci-Fi Cryo PDW',       catGroup:'Sci-Fi',   accentColor:'#39ff9a', roleSummary:'960 RPM zero-recoil helix shredder',  fireMode:'auto',  damage:20, hsMult:1.68, pellets:1, rpm:960,  magSize:54,  reserveMax:270, reloadDur:1.25, baseSpread:0.0026, adsSpread:0.0009, moveSpread:0.0028,airSpread:0.006, recoilPitch:0.0065,recoilYaw:0.0035,adsFov:64, range:145, falloffStart:32,  falloffEnd:78,  minFalloff:0.78, moveMult:1.12, tracerColor:0x39ff9a, description:'Cold-core xeno drum gun whose double-helix coolant glows like deep-sea algae. Spits needle-thin green bursts with almost no climb, even while strafing.' },
      gauss:        { id:'gauss',        wSlot:'primary',   slot:16, price:4500, shortLabel:'GAU',  name:'CHRONO-50 Gauss',  category:'Sci-Fi Heavy Railgun',  catGroup:'Sci-Fi',   accentColor:'#39ff9a', roleSummary:'115 body / 253 HS alien apex lance',  fireMode:'bolt',  damage:115,hsMult:2.20, pellets:1, rpm:46,   magSize:6,   reserveMax:30,  reloadDur:1.95, baseSpread:0.0280, adsSpread:0.00005,moveSpread:0.020, airSpread:0.034, recoilPitch:0.088, recoilYaw:0.014, adsFov:24, range:300, falloffStart:260, falloffEnd:300, minFalloff:1.00, moveMult:0.96, tracerColor:0x39ff9a, description:'Hive-forged gauss lance with a split magnetic spine and orbiting field rings. One slug of stabilised alien matter ends a duel at any range.' },
      pistol:       { id:'pistol',       wSlot:'secondary', slot:1,  price:0,    shortLabel:'P12',  name:'P-12 Tactical',    category:'Tactical Sidearm',      catGroup:'Pistol',   accentColor:'#eab308', roleSummary:'Crisp semi-auto & 1.1s reload',       fireMode:'semi',  damage:21, hsMult:1.62, pellets:1, rpm:380,  magSize:15,  reserveMax:90,  reloadDur:1.10, baseSpread:0.0055, adsSpread:0.0016, moveSpread:0.007, airSpread:0.015, recoilPitch:0.025, recoilYaw:0.008, adsFov:65, range:120, falloffStart:22,  falloffEnd:55,  minFalloff:0.60, moveMult:1.09, tracerColor:0xfde047, description:'Striker-fired alloy pistol with serrated slide cuts, tritium front sight, and flared magwell. Offers lightning-fast draw and reload speeds for reliable midrange finishing shots.' },
      usp:          { id:'usp',          wSlot:'secondary', slot:2,  price:200,  shortLabel:'USP',  name:'USP-45 Shadow',    category:'Spec-Ops Sidearm',      catGroup:'Pistol',   accentColor:'#64748b', roleSummary:'Laser-equipped .45 ACP precision pistol',fireMode:'semi', damage:27, hsMult:1.75, pellets:1, rpm:305,  magSize:12,  reserveMax:72,  reloadDur:1.18, baseSpread:0.0040, adsSpread:0.0010, moveSpread:0.006, airSpread:0.012, recoilPitch:0.028, recoilYaw:0.006, adsFov:64, range:135, falloffStart:26,  falloffEnd:64,  minFalloff:0.66, moveMult:1.08, tracerColor:0xe2e8f0, description:'Heavy-frame special-operations pistol equipped with an under-barrel LAM laser module and match trigger. Packs higher caliber stopping power and pinpoint hip stability.' },
      revolver:     { id:'revolver',     wSlot:'secondary', slot:3,  price:500,  shortLabel:'REV',  name:'R-44 Magnum',      category:'Heavy Revolver',        catGroup:'Magnum',   accentColor:'#f59e0b', roleSummary:'6-shot hand cannon, 104 HS',          fireMode:'semi',  damage:52, hsMult:2.00, pellets:1, rpm:155,  magSize:6,   reserveMax:42,  reloadDur:1.65, baseSpread:0.0080, adsSpread:0.0008, moveSpread:0.012, airSpread:0.024, recoilPitch:0.068, recoilYaw:0.016, adsFov:56, range:155, falloffStart:32,  falloffEnd:78,  minFalloff:0.72, moveMult:1.04, tracerColor:0xfde68a, description:'Sculpted steel wheelgun featuring a full-underlug vented rib, exposed six-chamber cylinder, and walnut grip panels. Hits like a pocket marksman rifle if you land crisp headshots.' },
      deagle:       { id:'deagle',       wSlot:'secondary', slot:4,  price:750,  shortLabel:'DE',   name:'D-50 Eagle',       category:'Heavy Magnum Pistol',   catGroup:'Magnum',   accentColor:'#fbbf24', roleSummary:'58 dmg semi-auto mag-fed hand cannon',fireMode:'semi',  damage:58, hsMult:2.05, pellets:1, rpm:175,  magSize:7,   reserveMax:49,  reloadDur:1.50, baseSpread:0.0105, adsSpread:0.0009, moveSpread:0.015, airSpread:0.028, recoilPitch:0.078, recoilYaw:0.019, adsFov:58, range:160, falloffStart:34,  falloffEnd:80,  minFalloff:0.74, moveMult:1.02, tracerColor:0xfef08a, description:'Gas-operated .50 caliber magnum pistol with a massive triangular alloy barrel shroud and crisp box mag reload. Punishes peeks with 119-damage headshots.' },
      autopistol:   { id:'autopistol',   wSlot:'secondary', slot:5,  price:350,  shortLabel:'AUTO', name:'VX-19 Auto',       category:'Machine Pistol',        catGroup:'SMG',      accentColor:'#0ea5e9', roleSummary:'860 RPM full-auto CQB backup',        fireMode:'auto',  damage:14, hsMult:1.50, pellets:1, rpm:860,  magSize:22,  reserveMax:132, reloadDur:1.25, baseSpread:0.0090, adsSpread:0.0038, moveSpread:0.011, airSpread:0.020, recoilPitch:0.017, recoilYaw:0.011, adsFov:65, range:85,  falloffStart:12,  falloffEnd:32,  minFalloff:0.46, moveMult:1.08, tracerColor:0x38bdf8, description:'Ported full-auto micro pistol equipped with a ventilated compensator slide and extended 22-round stick mag. Built as an emergency close-range hose when your primary runs dry.' },
      burst_pistol: { id:'burst_pistol', wSlot:'secondary', slot:6,  price:280,  shortLabel:'93R',  name:'M93-R Hydra',      category:'Burst Sidearm',         catGroup:'Pistol',   accentColor:'#818cf8', roleSummary:'Rapid 3-round burst tactical pistol', fireMode:'burst', burstCount:3, burstInt:0.045, damage:16, hsMult:1.58, pellets:1, rpm:310,  magSize:24,  reserveMax:144, reloadDur:1.30, baseSpread:0.0072, adsSpread:0.0022, moveSpread:0.010, airSpread:0.018, recoilPitch:0.016, recoilYaw:0.008, adsFov:64, range:110, falloffStart:18,  falloffEnd:48,  minFalloff:0.56, moveMult:1.07, tracerColor:0xa5b4fc, description:'Select-fire machine pistol fitted with a folding metal foregrip, extended ported barrel, and 24-round magazine. Shreds targets cleanly with controllable 3-round bursts.' },
      sawnoff:      { id:'sawnoff',      wSlot:'secondary', slot:7,  price:420,  shortLabel:'DB',   name:'S-2 Shorty',       category:'Double-Barrel Sidearm', catGroup:'Shotgun',  accentColor:'#fb923c', roleSummary:'2-shell point-blank pocket blast',    fireMode:'semi',  damage:13, hsMult:1.35, pellets:6, rpm:140,  magSize:2,   reserveMax:24,  reloadDur:1.45, baseSpread:0.0720, adsSpread:0.0440, moveSpread:0.014, airSpread:0.022, recoilPitch:0.088, recoilYaw:0.028, adsFov:66, range:42,  falloffStart:6,   falloffEnd:18,  minFalloff:0.25, moveMult:1.07, tracerColor:0xf97316, description:'Sawed-off break-action sidearm pairing side-by-side blued barrels with twin brass breech shells and a carved walnut grip. Devastating at point-blank corners before a quick break-open reload.' },
      plasma_pistol:{ id:'plasma_pistol',wSlot:'secondary', slot:8,  price:1740, shortLabel:'ION',  name:'ION-4 Blaster',    category:'Sci-Fi Energy Pistol',  catGroup:'Sci-Fi',   accentColor:'#39ff9a', roleSummary:'36 dmg 390 RPM pinpoint xeno sidearm', fireMode:'semi',  damage:36, hsMult:1.95, pellets:1, rpm:390,  magSize:18,  reserveMax:108, reloadDur:0.95, baseSpread:0.0018, adsSpread:0.0002, moveSpread:0.0025,airSpread:0.0055,recoilPitch:0.011, recoilYaw:0.003, adsFov:63, range:185, falloffStart:65,  falloffEnd:130, minFalloff:0.92, moveMult:1.13, tracerColor:0x39ff9a, description:'Palm-sized alien sidearm with a living ion cell and a halo muzzle. Eerily accurate, silent glow, and brutal on clean headshots.' },
      flak_pistol:  { id:'flak_pistol',  wSlot:'secondary', slot:9,  price:1920, shortLabel:'FLAK', name:'SW-12 Pocket Flak', category:'Sci-Fi Flechette',      catGroup:'Sci-Fi',   accentColor:'#39ff9a', roleSummary:'6-flechette 90 dmg rapid xeno scatter',fireMode:'semi',  damage:15, hsMult:1.55, pellets:6, rpm:230,  magSize:6,   reserveMax:42,  reloadDur:1.25, baseSpread:0.0420, adsSpread:0.0180, moveSpread:0.007, airSpread:0.012, recoilPitch:0.044, recoilYaw:0.014, adsFov:65, range:80,  falloffStart:16,  falloffEnd:38,  minFalloff:0.55, moveMult:1.11, tracerColor:0x39ff9a, description:'Hex-hive xeno flechette launcher sprouting armored mandibles. Scatters six glowing green crystal needles that shred anyone who rushes you.' },
    };

    /*ALIEN-SCIFI*/
    const SCIFI_IDS = new Set(['plasma','arc_burst','cryo_smg','gauss','plasma_pistol','flak_pistol']);
    const ALIEN_DESC = {
      plasma: 'Xeno-grown plasma carbine with a pulsing bio-core, swept carapace plating and a floating emitter halo. Superheated green bolts hold their line across the whole arena.',
      arc_burst: 'Salvaged alien rail-lance fused with living circuitry. Fires paired green flechettes that hit like a thrown spear, crowned with forked plasma mandibles.',
      cryo_smg: 'Cold-core xeno drum gun whose double-helix coolant glows like deep-sea algae. Spits needle-thin green bursts with almost no climb, even while strafing.',
      gauss: 'Hive-forged gauss lance with a split magnetic spine and orbiting field rings. One slug of stabilised alien matter ends a duel at any range.',
      plasma_pistol: 'Palm-sized alien sidearm with a living ion cell and a halo muzzle. Eerily accurate, silent glow, and brutal on clean headshots.',
      flak_pistol: 'Hex-hive xeno flechette launcher sprouting armored mandibles. Scatters six glowing green crystal needles that shred anyone who rushes you.'
    };
    for (const id of SCIFI_IDS) {
      const s = WEAPON_SPECS[id]; if (!s) continue;
      s.tracerColor = 0x39ff9a; s.accentColor = '#39ff9a';
      if (ALIEN_DESC[id]) s.description = ALIEN_DESC[id];
    }

    const SKINS = {
      cobalt: { name:'Cobalt Strike', primary: 0x0284c7, accent: 0x38bdf8 },
      solar: { name:'Solar Flare', primary: 0xf97316, accent: 0xfbbf24 },
      arctic: { name:'Arctic Alloy', primary: 0xe2e8f0, accent: 0x64748b },
      crimson: { name:'Crimson Viper', primary: 0xe11d48, accent: 0xfb7185 },
    };
    const OPTICS = {
      iron:      { name:'Iron Sights',   fovMult:1.10, adsSpreadMult:1.12, adsSpdMult:1.35, falloffMult:1.00, moveMult:1.03 },
      cqb_dot:   { name:'Micro Red Dot', fovMult:1.02, adsSpreadMult:0.85, adsSpdMult:1.18, falloffMult:1.00, moveMult:1.01 },
      holo:      { name:'Holo Reflex',   fovMult:0.94, adsSpreadMult:0.72, adsSpdMult:1.00, falloffMult:1.06, moveMult:1.00 },
      precision: { name:'2.5× Marksman', fovMult:0.58, adsSpreadMult:0.42, adsSpdMult:0.78, falloffMult:1.16, moveMult:0.97 },
    };
    const BARRELS = {
      short:       { name:'CQB Short Barrel',    dmgMult:0.95, rpmMult:1.22, recMult:1.32, bloomMult:1.25, spreadMult:0.72, adsSpreadMult:1.18, rngMult:0.72, falloffMult:0.70, adsSpdMult:1.25, moveMult:1.06, sup:false, lenScale:0.66, hasComp:false },
      compensator: { name:'Heavy Compensator',   dmgMult:1.00, rpmMult:1.00, recMult:0.58, bloomMult:0.72, spreadMult:0.92, adsSpreadMult:0.90, rngMult:1.00, falloffMult:1.00, adsSpdMult:0.94, moveMult:0.99, sup:false, lenScale:1.02, hasComp:true },
      extended:    { name:'Long Heavy Barrel',   dmgMult:1.14, rpmMult:0.96, recMult:1.18, bloomMult:1.00, spreadMult:0.74, adsSpreadMult:0.65, rngMult:1.35, falloffMult:1.45, adsSpdMult:0.85, moveMult:0.94, sup:false, lenScale:1.38, hasComp:false },
      suppressor:  { name:'Tactical Suppressor', dmgMult:0.94, rpmMult:1.00, recMult:0.72, bloomMult:0.80, spreadMult:0.85, adsSpreadMult:0.85, rngMult:0.86, falloffMult:0.82, adsSpdMult:0.92, moveMult:0.98, sup:true,  lenScale:1.00, hasComp:false },
    };
    const MAG_STOCKS = {
      quickmag:    { name:'Quick-Draw Mag',     dmgMult:1.00, hsMult:1.00, rpmMult:1.00, recMult:1.00, magMult:1.00, relMult:0.60, spdMult:1.01, adsSpdMult:1.14, mvSprMult:1.00, magScale:1.00 },
      extended:    { name:'High-Cap Drum',      dmgMult:1.00, hsMult:1.00, rpmMult:1.00, recMult:1.05, magMult:1.55, relMult:1.22, spdMult:0.95, adsSpdMult:0.90, mvSprMult:1.12, magScale:1.44 },
      highcal:     { name:'Heavy Hollow-Point', dmgMult:1.18, hsMult:1.12, rpmMult:0.90, recMult:1.28, magMult:0.75, relMult:1.05, spdMult:0.98, adsSpdMult:0.95, mvSprMult:1.08, magScale:0.92 },
      lightweight: { name:'Polymer Sprint Mag', dmgMult:1.00, hsMult:1.00, rpmMult:1.04, recMult:0.95, magMult:0.85, relMult:0.80, spdMult:1.07, adsSpdMult:1.10, mvSprMult:0.65, magScale:0.84 },
    };
    const STOCKS = {
      tactical:     { name:'Tactical Stock',       recMult:0.88, bloomMult:0.90, spreadMult:0.95, adsSpreadMult:0.90, mvSprMult:0.90, spdMult:1.00, adsSpdMult:1.00, showStock:true,  stockScale:1.00 },
      nostock:      { name:'Removed / No Stock',   recMult:1.38, bloomMult:1.35, spreadMult:0.60, adsSpreadMult:1.25, mvSprMult:0.62, spdMult:1.12, adsSpdMult:1.35, showStock:false, stockScale:0.00 },
      heavy_anchor: { name:'Heavy Anchor & Bipod', recMult:0.55, bloomMult:0.55, spreadMult:1.10, adsSpreadMult:0.70, mvSprMult:1.18, spdMult:0.91, adsSpdMult:0.82, showStock:true,  stockScale:1.20 },
      angled:       { name:'Angled Grip & Carbon', recMult:0.76, bloomMult:0.82, spreadMult:0.86, adsSpreadMult:0.86, mvSprMult:0.78, spdMult:1.05, adsSpdMult:1.22, showStock:true,  stockScale:0.88 },
    };

    function computeEffStats(wId, ld) {
      const sp = WEAPON_SPECS[wId], op = OPTICS[ld.optic], br = BARRELS[ld.barrel], mg = MAG_STOCKS[ld.magStock], st = STOCKS[ld.stock];
      const dmg = Math.max(1, Math.round(sp.damage * br.dmgMult * mg.dmgMult));
      const hsMult = Number((sp.hsMult * mg.hsMult).toFixed(2));
      const hsDmg = Math.round(dmg * hsMult);
      const farDmg = Math.max(1, Math.round(dmg * sp.minFalloff));
      const bc = sp.burstCount || 3;
      const perTrig = dmg * (sp.fireMode === 'burst' ? bc : sp.pellets);
      const rpmScale = br.rpmMult * mg.rpmMult;
      const rpm = Math.max(20, Math.round(sp.rpm * rpmScale));
      const burstInt = (sp.burstInt || 0.055) / rpmScale;
      const baseCyc = sp.fireMode === 'burst' ? Math.max(60/sp.rpm, (bc-1)*(sp.burstInt||0.055)+0.14) : 60/sp.rpm;
      const baseDps = Math.round((sp.damage * (sp.fireMode === 'burst' ? bc : sp.pellets)) / baseCyc);
      const effCyc = sp.fireMode === 'burst' ? Math.max(60/rpm, (bc-1)*burstInt+0.12) : 60/rpm;
      const dpsBody = Math.round(perTrig / effCyc);
      const dpsHead = Math.round(dpsBody * hsMult);
      const magSize = Math.max(1, Math.round(sp.magSize * mg.magMult));
      const reserveMax = Math.max(magSize, Math.round(sp.reserveMax * mg.magMult));
      const reloadDur = Number((sp.reloadDur * mg.relMult).toFixed(2));
      const baseSpread = sp.baseSpread * br.spreadMult * st.spreadMult;
      const adsSpread = sp.adsSpread * op.adsSpreadMult * br.adsSpreadMult * st.adsSpreadMult;
      const moveSpread = sp.moveSpread * mg.mvSprMult * st.mvSprMult;
      const airSpread = sp.airSpread * mg.mvSprMult * st.mvSprMult;
      const hipDeg = Number(((baseSpread*180)/Math.PI).toFixed(2));
      const adsDeg = Number(((adsSpread*180)/Math.PI).toFixed(2));
      const recPitch = sp.recoilPitch * br.recMult * mg.recMult * st.recMult;
      const recYaw = sp.recoilYaw * br.recMult * mg.recMult * st.recMult;
      const recDeg = Number(((recPitch*180)/Math.PI).toFixed(2));
      const bloomMult = br.bloomMult * st.bloomMult;
      const adsFov = Math.max(16, Math.min(74, Math.round(sp.adsFov * op.fovMult)));
      const adsZoom = Number((76 / adsFov).toFixed(2));
      const adsSpdMult = op.adsSpdMult * br.adsSpdMult * mg.adsSpdMult * st.adsSpdMult;
      const baseAdsMs = Math.round(180 + (1 - sp.moveMult) * 140);
      const adsMs = Math.round(baseAdsMs / adsSpdMult);
      const range = Math.round(sp.range * br.rngMult);
      const fStart = Math.round(sp.falloffStart * op.falloffMult * br.falloffMult);
      const fEnd = Math.max(fStart + 5, Math.round(sp.falloffEnd * op.falloffMult * br.falloffMult));
      const moveMult = Number((sp.moveMult * op.moveMult * br.moveMult * mg.spdMult * st.spdMult).toFixed(3));
      const pct = (v, b) => Math.round(((v - b) / b) * 100);
      return {
        dmg, hsMult, hsDmg, farDmg, perTrig, rpm, burstInt, dpsBody, dpsHead, magSize, reserveMax, reloadDur,
        baseSpread, adsSpread, moveSpread, airSpread, hipDeg, adsDeg, recPitch, recYaw, recDeg, bloomMult,
        adsFov, adsZoom, adsSpdMult, adsMs, range, fStart, fEnd, minFalloff: sp.minFalloff, moveMult, sup: br.sup,
        deltas: {
          dmg: pct(dmg, sp.damage), dps: pct(dpsBody, baseDps), rpm: pct(rpm, sp.rpm), range: pct(fStart, sp.falloffStart),
          rec: pct(recPitch, sp.recoilPitch), adsSpr: pct(adsSpread, sp.adsSpread), hipSpr: pct(baseSpread, sp.baseSpread),
          rel: pct(reloadDur, sp.reloadDur), adsMs: pct(adsMs, baseAdsMs), spd: pct(moveMult, sp.moveMult), mag: pct(magSize, sp.magSize),
        },
      };
    }

    const PHYS = {
      GRAVITY: 27.5, WALK: 8.8, SPRINT: 12.2, ADS: 5.4, SLIDE: 16.0,
      ACCEL: 15.5, FRICTION: 9.5, AIR_ACCEL: 9.0, AIR_MAX_MULT: 0.78, AIR_DRAG: 2.2, JUMP: 8.8,
      COYOTE: 0.14, JBUF: 0.12, STEP: 0.5, RAD: 0.42, H: 1.78, EYE: 1.56, SLIDE_EYE: 0.94,
    };

    // --- Procedural Web Audio ---
    class SoundFX {
      constructor() { this.ctx = null; this.master = null; this.noise = null; this.muted = false; }
      ensure() {
        if (this.muted) return null;
        if (!this.ctx) {
          const AC = window.AudioContext || window.webkitAudioContext;
          if (!AC) return null;
          this.ctx = new AC();
          this.master = this.ctx.createGain();
          this.master.gain.value = 0.4;
          this.master.connect(this.ctx.destination);
          const len = this.ctx.sampleRate * 1.2;
          this.noise = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
          const d = this.noise.getChannelData(0);
          for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
        }
        if (this.ctx.state === 'suspended') this.ctx.resume();
        return this.ctx;
      }
      shoot(w, quiet = false) {
        const ctx = this.ensure(); if (!ctx) return;
        const t = ctx.currentTime, v = quiet ? 0.42 : 1;
        const osc = ctx.createOscillator(), og = ctx.createGain();
        const ns = ctx.createBufferSource(), flt = ctx.createBiquadFilter(), ng = ctx.createGain();
        let osc2 = null, og2 = null;
        ns.buffer = this.noise;
        if (w === 'shotgun' || w === 'autoshotgun') {
          const isAutoSg = w === 'autoshotgun';
          osc.type = 'triangle'; osc.frequency.setValueAtTime(isAutoSg ? 155 : 140, t); osc.frequency.exponentialRampToValueAtTime(34, t + (isAutoSg ? 0.16 : 0.19));
          og.gain.setValueAtTime((isAutoSg ? 0.52 : 0.6)*v, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.2);
          flt.type = 'lowpass'; flt.frequency.setValueAtTime(isAutoSg ? 2450 : 2100, t);
          ng.gain.setValueAtTime((isAutoSg ? 0.54 : 0.6)*v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + (isAutoSg ? 0.19 : 0.24));
        } else if (w === 'sniper' || w === 'dmr') {
          const isDmr = w === 'dmr';
          osc.type = 'sawtooth'; osc.frequency.setValueAtTime(isDmr ? 260 : 320, t); osc.frequency.exponentialRampToValueAtTime(isDmr ? 46 : 38, t + (isDmr ? 0.17 : 0.26));
          og.gain.setValueAtTime((isDmr ? 0.46 : 0.55)*v, t); og.gain.exponentialRampToValueAtTime(0.001, t + (isDmr ? 0.18 : 0.28));
          flt.type = 'highpass'; flt.frequency.setValueAtTime(isDmr ? 820 : 650, t);
          ng.gain.setValueAtTime((isDmr ? 0.44 : 0.55)*v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + (isDmr ? 0.21 : 0.32));
        } else if (w === 'gauss') {
          osc.type = 'sawtooth'; osc.frequency.setValueAtTime(1620, t); osc.frequency.exponentialRampToValueAtTime(44, t + 0.31);
          og.gain.setValueAtTime(0.48*v, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.33);
          osc2 = ctx.createOscillator(); og2 = ctx.createGain();
          osc2.type = 'sine'; osc2.frequency.setValueAtTime(260, t); osc2.frequency.exponentialRampToValueAtTime(48, t + 0.29);
          og2.gain.setValueAtTime(0.45*v, t); og2.gain.exponentialRampToValueAtTime(0.001, t + 0.31);
          flt.type = 'bandpass'; flt.frequency.setValueAtTime(3100, t);
          ng.gain.setValueAtTime(0.44*v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.28);
        } else if (w === 'plasma' || w === 'arc_burst' || w === 'cryo_smg' || w === 'plasma_pistol') {
          const fStart = w === 'arc_burst' ? 1240 : w === 'cryo_smg' ? 980 : w === 'plasma_pistol' ? 1080 : 880;
          const fEnd = w === 'cryo_smg' ? 230 : w === 'arc_burst' ? 145 : 175;
          const dur = w === 'cryo_smg' ? 0.062 : w === 'plasma_pistol' ? 0.092 : 0.105;
          osc.type = w === 'arc_burst' ? 'square' : 'sine';
          osc.frequency.setValueAtTime(fStart, t); osc.frequency.exponentialRampToValueAtTime(fEnd, t + dur);
          og.gain.setValueAtTime(0.32*v, t); og.gain.exponentialRampToValueAtTime(0.001, t + dur + 0.015);
          osc2 = ctx.createOscillator(); og2 = ctx.createGain();
          osc2.type = 'triangle'; osc2.frequency.setValueAtTime(fStart * 0.52, t); osc2.frequency.exponentialRampToValueAtTime(74, t + dur);
          og2.gain.setValueAtTime(0.24*v, t); og2.gain.exponentialRampToValueAtTime(0.001, t + dur + 0.01);
          flt.type = 'highpass'; flt.frequency.setValueAtTime(2300, t);
          ng.gain.setValueAtTime(0.16*v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + dur);
        } else if (w === 'flak_pistol') {
          osc.type = 'sawtooth'; osc.frequency.setValueAtTime(660, t); osc.frequency.exponentialRampToValueAtTime(52, t + 0.14);
          og.gain.setValueAtTime(0.42*v, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
          osc2 = ctx.createOscillator(); og2 = ctx.createGain();
          osc2.type = 'square'; osc2.frequency.setValueAtTime(1480, t); osc2.frequency.exponentialRampToValueAtTime(290, t + 0.08);
          og2.gain.setValueAtTime(0.2*v, t); og2.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
          flt.type = 'bandpass'; flt.frequency.setValueAtTime(2500, t);
          ng.gain.setValueAtTime(0.46*v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
        } else if (w === 'smg' || w === 'p90') {
          const isP90 = w === 'p90';
          osc.type = 'triangle'; osc.frequency.setValueAtTime(isP90 ? 320 : 280, t); osc.frequency.exponentialRampToValueAtTime(isP90 ? 88 : 75, t + 0.052);
          og.gain.setValueAtTime((isP90 ? 0.23 : 0.26)*v, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.06);
          flt.type = 'bandpass'; flt.frequency.setValueAtTime(isP90 ? 2500 : 2100, t);
          ng.gain.setValueAtTime(0.28*v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.068);
        } else if (w === 'minigun') {
          osc.type = 'sawtooth'; osc.frequency.setValueAtTime(195, t); osc.frequency.exponentialRampToValueAtTime(58, t + 0.048);
          og.gain.setValueAtTime(0.28*v, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.052);
          flt.type = 'lowpass'; flt.frequency.setValueAtTime(2200, t);
          ng.gain.setValueAtTime(0.32*v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.056);
        } else if (w === 'lmg' || w === 'ak74') {
          const isAk = w === 'ak74';
          osc.type = 'sawtooth'; osc.frequency.setValueAtTime(isAk ? 168 : 145, t); osc.frequency.exponentialRampToValueAtTime(isAk ? 46 : 40, t + (isAk ? 0.105 : 0.12));
          og.gain.setValueAtTime((isAk ? 0.38 : 0.42)*v, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
          flt.type = 'lowpass'; flt.frequency.setValueAtTime(isAk ? 1750 : 1600, t);
          ng.gain.setValueAtTime((isAk ? 0.39 : 0.42)*v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
        } else if (w === 'burst' || w === 'famas') {
          const isFamas = w === 'famas';
          osc.type = 'sawtooth'; osc.frequency.setValueAtTime(isFamas ? 285 : 240, t); osc.frequency.exponentialRampToValueAtTime(isFamas ? 74 : 62, t + 0.07);
          og.gain.setValueAtTime((isFamas ? 0.28 : 0.32)*v, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
          flt.type = 'bandpass'; flt.frequency.setValueAtTime(isFamas ? 2050 : 1750, t);
          ng.gain.setValueAtTime(0.31*v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.085);
        } else if (w === 'revolver' || w === 'deagle') {
          const isDe = w === 'deagle';
          osc.type = 'sawtooth'; osc.frequency.setValueAtTime(isDe ? 235 : 215, t); osc.frequency.exponentialRampToValueAtTime(isDe ? 36 : 42, t + (isDe ? 0.19 : 0.16));
          og.gain.setValueAtTime((isDe ? 0.54 : 0.46)*v, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.20);
          flt.type = 'bandpass'; flt.frequency.setValueAtTime(isDe ? 1320 : 1450, t);
          ng.gain.setValueAtTime((isDe ? 0.52 : 0.46)*v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.21);
        } else if (w === 'autopistol' || w === 'burst_pistol') {
          const isBp = w === 'burst_pistol';
          osc.type = 'square'; osc.frequency.setValueAtTime(isBp ? 310 : 340, t); osc.frequency.exponentialRampToValueAtTime(isBp ? 84 : 92, t + 0.055);
          og.gain.setValueAtTime(0.22*v, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.062);
          flt.type = 'bandpass'; flt.frequency.setValueAtTime(isBp ? 2100 : 2350, t);
          ng.gain.setValueAtTime(0.26*v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.068);
        } else if (w === 'sawnoff') {
          osc.type = 'triangle'; osc.frequency.setValueAtTime(125, t); osc.frequency.exponentialRampToValueAtTime(30, t + 0.21);
          og.gain.setValueAtTime(0.62*v, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.22);
          flt.type = 'lowpass'; flt.frequency.setValueAtTime(1850, t);
          ng.gain.setValueAtTime(0.64*v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
        } else if (w === 'usp') {
          osc.type = 'triangle'; osc.frequency.setValueAtTime(390, t); osc.frequency.exponentialRampToValueAtTime(82, t + 0.068);
          og.gain.setValueAtTime(0.25*v, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.075);
          flt.type = 'bandpass'; flt.frequency.setValueAtTime(1950, t);
          ng.gain.setValueAtTime(0.22*v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.08);
        } else {
          osc.type = 'sawtooth'; osc.frequency.setValueAtTime(w === 'pistol' ? 250 : 190, t); osc.frequency.exponentialRampToValueAtTime(52, t + 0.08);
          og.gain.setValueAtTime(0.3*v, t); og.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
          flt.type = 'bandpass'; flt.frequency.setValueAtTime(1500, t);
          ng.gain.setValueAtTime(0.35*v, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        }
        osc.connect(og).connect(this.master); ns.connect(flt).connect(ng).connect(this.master);
        if (osc2 && og2) { osc2.connect(og2).connect(this.master); osc2.start(t); osc2.stop(t + 0.34); }
        osc.start(t); osc.stop(t + 0.34); ns.start(t); ns.stop(t + 0.36);
      }
      reload(step) {
        const ctx = this.ensure(); if (!ctx) return;
        const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'square';
        const f1 = step === 1 ? 520 : step === 2 ? 260 : 720;
        const f2 = step === 1 ? 240 : step === 2 ? 640 : 1180;
        o.frequency.setValueAtTime(f1, t); o.frequency.exponentialRampToValueAtTime(f2, t + 0.07);
        g.gain.setValueAtTime(0.15, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.09);
        o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.1);
      }
      hit(head) {
        const ctx = this.ensure(); if (!ctx) return;
        const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
        o.type = head ? 'sine' : 'triangle';
        o.frequency.setValueAtTime(head ? 1560 : 880, t);
        o.frequency.exponentialRampToValueAtTime(head ? 2350 : 460, t + (head ? 0.085 : 0.055));
        g.gain.setValueAtTime(head ? 0.34 : 0.24, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
        o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.14);
        if (head) {
          const o2 = ctx.createOscillator(), g2 = ctx.createGain();
          o2.type = 'triangle'; o2.frequency.setValueAtTime(2200, t + 0.015);
          g2.gain.setValueAtTime(0.22, t + 0.015); g2.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
          o2.connect(g2).connect(this.master); o2.start(t + 0.015); o2.stop(t + 0.14);
        }
      }
      kill() {
        const ctx = this.ensure(); if (!ctx) return;
        const t = ctx.currentTime;
        [720, 1080].forEach((freq, i) => {
          const o = ctx.createOscillator(), g = ctx.createGain(), st = t + i * 0.055;
          o.type = 'sine'; o.frequency.setValueAtTime(freq, st);
          g.gain.setValueAtTime(0.24, st); g.gain.exponentialRampToValueAtTime(0.001, st + 0.14);
          o.connect(g).connect(this.master); o.start(st); o.stop(st + 0.15);
        });
      }
      overheat(ready = false) {
        const ctx = this.ensure(); if (!ctx) return;
        const t = ctx.currentTime;
        if (ready) {
          [660, 990].forEach((f, i) => {
            const o = ctx.createOscillator(), g = ctx.createGain(), st = t + i * 0.05;
            o.type = 'sine'; o.frequency.setValueAtTime(f, st);
            g.gain.setValueAtTime(0.14, st); g.gain.exponentialRampToValueAtTime(0.001, st + 0.11);
            o.connect(g).connect(this.master); o.start(st); o.stop(st + 0.12);
          });
          return;
        }
        const o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sawtooth'; o.frequency.setValueAtTime(760, t); o.frequency.exponentialRampToValueAtTime(140, t + 0.36);
        g.gain.setValueAtTime(0.22, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.38);
        o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.4);
        const nb = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.42), ctx.sampleRate), nd = nb.getChannelData(0);
        for (let i = 0; i < nd.length; i++) nd[i] = (Math.random() * 2 - 1) * (1 - i / nd.length);
        const ns = ctx.createBufferSource(), flt = ctx.createBiquadFilter(), ng = ctx.createGain();
        ns.buffer = nb; flt.type = 'bandpass'; flt.frequency.setValueAtTime(2400, t); flt.frequency.exponentialRampToValueAtTime(700, t + 0.4);
        ng.gain.setValueAtTime(0.26, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
        ns.connect(flt).connect(ng).connect(this.master); ns.start(t); ns.stop(t + 0.43);
      }
      playerHit() {
        const ctx = this.ensure(); if (!ctx) return;
        const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
        o.type = 'sawtooth'; o.frequency.setValueAtTime(145, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.14);
        g.gain.setValueAtTime(0.32, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.15);
        o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.16);
        const ns = ctx.createBufferSource(), f = ctx.createBiquadFilter(), ng = ctx.createGain();
        ns.buffer = this.noise; f.type = 'bandpass'; f.frequency.value = 950;
        ng.gain.setValueAtTime(0.28, t); ng.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        ns.connect(f).connect(ng).connect(this.master); ns.start(t); ns.stop(t + 0.11);
      }
      step(sprint) {
        const ctx = this.ensure(); if (!ctx) return;
        const t = ctx.currentTime, ns = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
        ns.buffer = this.noise; f.type = 'lowpass'; f.frequency.value = sprint ? 480 : 340;
        g.gain.setValueAtTime(sprint ? 0.1 : 0.06, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.065);
        ns.connect(f).connect(g).connect(this.master); ns.start(t); ns.stop(t + 0.07);
      }
      jump(dbl) {
        const ctx = this.ensure(); if (!ctx) return;
        const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.setValueAtTime(dbl ? 260 : 170, t); o.frequency.exponentialRampToValueAtTime(dbl ? 520 : 330, t + 0.11);
        g.gain.setValueAtTime(0.12, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.12);
        o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.13);
      }
      land() {
        const ctx = this.ensure(); if (!ctx) return;
        const t = ctx.currentTime, o = ctx.createOscillator(), g = ctx.createGain();
        o.frequency.setValueAtTime(115, t); o.frequency.exponentialRampToValueAtTime(42, t + 0.09);
        g.gain.setValueAtTime(0.16, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.1);
        o.connect(g).connect(this.master); o.start(t); o.stop(t + 0.11);
      }
    }
    const audio = new SoundFX();

    // --- 4-Map Registry & Procedural PBR Biome Textures ---
    const MAP_ORDER = ['proving_grounds', 'orbital_spire', 'canyon_outpost', 'arctic_rig'];
    const MAPS = {
      proving_grounds: { id: 'proving_grounds', name: 'Apex Proving Grounds', shortName: 'Proving Grounds', biome: 'Military Day', accent: '#38bdf8', desc: 'Steel skybridge, tactical containers & dual launch pads' },
      orbital_spire:   { id: 'orbital_spire',   name: 'Orbital Reactor',      shortName: 'Orbital Reactor', biome: 'Sci-Fi Night', accent: '#39ff9a', desc: 'Starlit plasma core, crystal pylons & anti-grav pads' },
      canyon_outpost:  { id: 'canyon_outpost',  name: 'Redrock Outpost',      shortName: 'Redrock Canyon',  biome: 'Desert Sunset', accent: '#fb923c', desc: 'Twin sandstone mesas, center underpass & catwalk bridge' },
      arctic_rig:      { id: 'arctic_rig',      name: 'Frostline Rig',        shortName: 'Frostline Rig',   biome: 'Arctic Sea',   accent: '#67e8f9', desc: 'Offshore sea rig, aurora sky & twin cryo bunkers' },
    };

    function makeGridTex(aniso) {
      const c = document.createElement('canvas'); c.width = 512; c.height = 512;
      const x = c.getContext('2d');
      x.fillStyle = '#9aa8b8'; x.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 4200; i++) {
        const px = Math.random() * 512, py = Math.random() * 512, sz = 1 + Math.random() * 2.5;
        x.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.06)' : 'rgba(15,23,42,0.08)';
        x.fillRect(px, py, sz, sz);
      }
      x.fillStyle = 'rgba(226,232,240,0.16)'; x.fillRect(4, 4, 248, 248); x.fillRect(260, 260, 248, 248);
      x.fillStyle = 'rgba(51,65,85,0.1)'; x.fillRect(260, 4, 248, 248); x.fillRect(4, 260, 248, 248);
      x.strokeStyle = '#334155'; x.lineWidth = 4; x.strokeRect(2, 2, 508, 508);
      x.beginPath(); x.moveTo(256, 0); x.lineTo(256, 512); x.moveTo(0, 256); x.lineTo(512, 256); x.stroke();
      x.strokeStyle = 'rgba(248,250,252,0.22)'; x.lineWidth = 1.5;
      x.beginPath(); x.moveTo(259, 0); x.lineTo(259, 512); x.moveTo(0, 259); x.lineTo(512, 259); x.stroke();
      x.fillStyle = 'rgba(30,41,59,0.5)';
      for (const [bx, by] of [[18,18],[238,18],[18,238],[238,238],[274,18],[494,18],[274,238],[494,238],[18,274],[238,274],[18,494],[238,494],[274,274],[494,274],[274,494],[494,494]]) {
        x.beginPath(); x.arc(bx, by, 3, 0, Math.PI * 2); x.fill();
      }
      x.strokeStyle = 'rgba(15,23,42,0.25)'; x.lineWidth = 2;
      x.beginPath(); x.moveTo(120, 128); x.lineTo(136, 128); x.moveTo(128, 120); x.lineTo(128, 136); x.stroke();
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(15, 18);
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
    }
    function makeAsphaltTex(aniso, base = '#364152') {
      const c = document.createElement('canvas'); c.width = 512; c.height = 512;
      const x = c.getContext('2d');
      x.fillStyle = base; x.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 6500; i++) {
        const px = Math.random() * 512, py = Math.random() * 512;
        x.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.08)' : 'rgba(2,6,23,0.16)';
        x.fillRect(px, py, 2, 2);
      }
      x.strokeStyle = 'rgba(15,23,42,0.45)'; x.lineWidth = 2;
      x.strokeRect(1, 1, 510, 510);
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(36, 36);
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
    }
    function makeWallPanelTex(aniso, bg = '#526074', ribCol = '#1e293b', stripeCol = '#f59e0b') {
      const c = document.createElement('canvas'); c.width = 512; c.height = 256;
      const x = c.getContext('2d');
      x.fillStyle = bg; x.fillRect(0, 0, 512, 256);
      for (let i = 0; i < 2400; i++) {
        x.fillStyle = Math.random() > 0.5 ? 'rgba(255,255,255,0.04)' : 'rgba(2,6,23,0.07)';
        x.fillRect(Math.random() * 512, Math.random() * 256, 2, 2);
      }
      for (let bx = 0; bx < 512; bx += 128) {
        x.fillStyle = 'rgba(255,255,255,0.06)'; x.fillRect(bx + 8, 10, 112, 210);
        x.strokeStyle = ribCol; x.lineWidth = 4; x.strokeRect(bx + 2, 2, 124, 252);
        for (let rib = 24; rib < 112; rib += 22) {
          x.fillStyle = 'rgba(15,23,42,0.22)'; x.fillRect(bx + rib, 22, 6, 186);
          x.fillStyle = 'rgba(255,255,255,0.08)'; x.fillRect(bx + rib + 6, 22, 2, 186);
        }
      }
      x.fillStyle = ribCol; x.fillRect(0, 226, 512, 30);
      x.fillStyle = stripeCol;
      for (let i = -32; i < 544; i += 32) {
        x.beginPath(); x.moveTo(i, 232); x.lineTo(i + 14, 232); x.lineTo(i + 4, 252); x.lineTo(i - 10, 252); x.closePath(); x.fill();
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 1);
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
    }
    function makeCrateTex(aniso, baseHex = '#334155', accentHex = '#f97316', codeTxt = 'APX-04') {
      const c = document.createElement('canvas'); c.width = 256; c.height = 256;
      const x = c.getContext('2d');
      x.fillStyle = baseHex; x.fillRect(0, 0, 256, 256);
      for (let rx = 14; rx < 242; rx += 16) {
        x.fillStyle = 'rgba(2,6,23,0.28)'; x.fillRect(rx, 16, 7, 224);
        x.fillStyle = 'rgba(255,255,255,0.09)'; x.fillRect(rx + 7, 16, 3, 224);
      }
      x.strokeStyle = '#0f172a'; x.lineWidth = 14; x.strokeRect(7, 7, 242, 242);
      x.strokeStyle = 'rgba(255,255,255,0.16)'; x.lineWidth = 2; x.strokeRect(15, 15, 226, 226);
      x.fillStyle = '#0f172a'; x.fillRect(28, 32, 74, 26);
      x.fillStyle = accentHex; x.fillRect(32, 36, 12, 18);
      x.fillStyle = '#e2e8f0'; x.font = 'bold 12px monospace'; x.fillText(codeTxt, 49, 49);
      x.fillStyle = accentHex; x.fillRect(190, 210, 42, 10); x.fillRect(24, 210, 42, 10);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
    }
    function makeHazardTex(aniso, bg = '#1e293b', stripe = '#f59e0b') {
      const c = document.createElement('canvas'); c.width = 256; c.height = 256;
      const x = c.getContext('2d');
      x.fillStyle = bg; x.fillRect(0, 0, 256, 256);
      for (let gx = 12; gx < 256; gx += 24) {
        for (let gy = 12; gy < 256; gy += 24) {
          x.fillStyle = 'rgba(148,163,184,0.22)'; x.fillRect(gx - 3, gy - 1, 6, 2);
          x.fillRect(gx - 1, gy - 3, 2, 6);
        }
      }
      x.fillStyle = stripe;
      for (let i = -256; i < 512; i += 48) {
        x.beginPath(); x.moveTo(i, 0); x.lineTo(i + 20, 0); x.lineTo(i + 68, 42); x.lineTo(i + 48, 42); x.closePath(); x.fill();
        x.beginPath(); x.moveTo(i, 214); x.lineTo(i + 20, 214); x.lineTo(i + 68, 256); x.lineTo(i + 48, 256); x.closePath(); x.fill();
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2, 1);
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
    }
    function makeHelipadTex(aniso) {
      const c = document.createElement('canvas'); c.width = 512; c.height = 512;
      const x = c.getContext('2d');
      x.fillStyle = '#334155'; x.fillRect(0, 0, 512, 512);
      x.strokeStyle = '#fbbf24'; x.lineWidth = 18;
      x.beginPath(); x.arc(256, 256, 190, 0, Math.PI * 2); x.stroke();
      x.strokeStyle = '#e2e8f0'; x.lineWidth = 10;
      x.beginPath(); x.arc(256, 256, 155, 0, Math.PI * 2); x.stroke();
      x.fillStyle = '#fbbf24';
      x.fillRect(184, 156, 28, 200); x.fillRect(300, 156, 28, 200); x.fillRect(184, 240, 144, 30);
      const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
    }
    function makeTechHexTex(aniso) {
      const c = document.createElement('canvas'); c.width = 512; c.height = 512;
      const x = c.getContext('2d');
      x.fillStyle = '#0c1522'; x.fillRect(0, 0, 512, 512);
      const r = 44, dx = r * 1.5, dy = r * Math.sqrt(3);
      for (let col = -1; col < 10; col++) {
        for (let row = -1; row < 10; row++) {
          const cx = col * dx, cy = row * dy + (col % 2 ? dy * 0.5 : 0);
          x.beginPath();
          for (let k = 0; k < 6; k++) {
            const a = (k / 6) * Math.PI * 2;
            const px = cx + Math.cos(a) * (r - 2), py = cy + Math.sin(a) * (r - 2);
            if (k === 0) x.moveTo(px, py); else x.lineTo(px, py);
          }
          x.closePath();
          x.fillStyle = ((col + row) % 3 === 0) ? '#112233' : '#0d1927';
          x.fill();
          x.strokeStyle = ((col * 3 + row) % 7 === 0) ? 'rgba(57,255,154,0.42)' : 'rgba(56,189,248,0.18)';
          x.lineWidth = 2;
          x.stroke();
        }
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(9, 11);
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
    }
    function makeSandstoneTex(aniso) {
      const c = document.createElement('canvas'); c.width = 512; c.height = 512;
      const x = c.getContext('2d');
      x.fillStyle = '#c48a62'; x.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 4800; i++) {
        const px = Math.random() * 512, py = Math.random() * 512;
        x.fillStyle = Math.random() > 0.5 ? 'rgba(254,215,170,0.14)' : 'rgba(124,45,18,0.12)';
        x.fillRect(px, py, 2 + Math.random() * 4, 2);
      }
      x.strokeStyle = 'rgba(120,53,15,0.22)'; x.lineWidth = 3;
      for (let y = 0; y < 512; y += 128) {
        x.beginPath(); x.moveTo(0, y); x.lineTo(512, y); x.stroke();
      }
      for (let x0 = 0; x0 < 512; x0 += 256) {
        x.beginPath(); x.moveTo(x0, 0); x.lineTo(x0, 512); x.stroke();
      }
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14, 17);
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
    }
    function makeCanyonWallTex(aniso) {
      const c = document.createElement('canvas'); c.width = 512; c.height = 256;
      const x = c.getContext('2d');
      const bands = ['#8c3f26', '#a44d2e', '#78351f', '#b55d3a', '#6b2f1c'];
      for (let y = 0; y < 256; y += 32) {
        x.fillStyle = bands[(y / 32) % bands.length];
        x.fillRect(0, y, 512, 32);
      }
      for (let i = 0; i < 2800; i++) {
        x.fillStyle = Math.random() > 0.5 ? 'rgba(254,215,170,0.08)' : 'rgba(40,12,4,0.12)';
        x.fillRect(Math.random() * 512, Math.random() * 256, 3, 2);
      }
      x.fillStyle = '#451a03'; x.fillRect(0, 224, 512, 32);
      x.fillStyle = '#d97706'; x.fillRect(0, 224, 512, 6);
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(4, 1);
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
    }
    function makeFrostDeckTex(aniso) {
      const c = document.createElement('canvas'); c.width = 512; c.height = 512;
      const x = c.getContext('2d');
      x.fillStyle = '#8aa8c2'; x.fillRect(0, 0, 512, 512);
      for (let i = 0; i < 3800; i++) {
        const px = Math.random() * 512, py = Math.random() * 512;
        x.fillStyle = Math.random() > 0.38 ? 'rgba(240,249,255,0.22)' : 'rgba(30,58,95,0.12)';
        x.fillRect(px, py, 2 + Math.random() * 3, 2 + Math.random() * 3);
      }
      x.strokeStyle = '#3b5875'; x.lineWidth = 4; x.strokeRect(2, 2, 508, 508);
      x.beginPath(); x.moveTo(256, 0); x.lineTo(256, 512); x.moveTo(0, 256); x.lineTo(512, 256); x.stroke();
      x.fillStyle = 'rgba(224,242,254,0.25)'; x.fillRect(10, 10, 236, 236); x.fillRect(266, 266, 236, 236);
      const t = new THREE.CanvasTexture(c);
      t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(14, 17);
      t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = aniso; return t;
    }

    // --- Renderer & Scene ---
    const isSoftwareGl = (() => {
      try {
        const gl = document.createElement('canvas').getContext('webgl2');
        if (!gl) return true;
        const ext = gl.getExtension('WEBGL_debug_renderer_info');
        const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
        const gpu = String(gl.getParameter(param) || '');
        gl.getExtension('WEBGL_lose_context')?.loseContext();
        return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
      } catch { return false; }
    })();
    const wrap = document.getElementById('canvas-wrap');
    const renderer = new THREE.WebGLRenderer({ antialias: !isSoftwareGl, powerPreference: 'high-performance' });
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.08;
    renderer.setPixelRatio(isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, 2));
    renderer.setSize(wrap.clientWidth || window.innerWidth, wrap.clientHeight || window.innerHeight);
    renderer.shadowMap.enabled = !isSoftwareGl;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    wrap.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0xbcd8f5);
    scene.fog = new THREE.FogExp2(0xc4ddf6, 0.0052);
    const pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    pmrem.dispose();

    const camera = new THREE.PerspectiveCamera(76, (wrap.clientWidth || window.innerWidth) / Math.max(1, wrap.clientHeight || window.innerHeight), 0.08, 380);
    scene.add(camera);

    // Dynamic Atmospheric Sky Dome (Daylight clouds / Sunset dusk / Space starfield / Arctic aurora)
    const sunDir = new THREE.Vector3(34, 42, 24).normalize();
    const skyMat = new THREE.ShaderMaterial({
      side: THREE.BackSide, depthWrite: false, fog: false,
      uniforms: {
        uSunDir: { value: sunDir.clone() },
        uZenith: { value: new THREE.Color(0.11, 0.25, 0.52) },
        uMid: { value: new THREE.Color(0.42, 0.66, 0.90) },
        uHorizon: { value: new THREE.Color(0.77, 0.87, 0.96) },
        uSunColor: { value: new THREE.Color(1.0, 0.88, 0.65) },
        uCloudColor: { value: new THREE.Color(0.96, 0.98, 1.0) },
        uStars: { value: 0.0 },
        uAurora: { value: 0.0 },
        uTime: { value: 0.0 },
      },
      vertexShader: `
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: `
        varying vec3 vWorldDir;
        uniform vec3 uSunDir, uZenith, uMid, uHorizon, uSunColor, uCloudColor;
        uniform float uStars, uAurora, uTime;
        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) {
          vec2 i = floor(p), f = fract(p);
          f = f * f * (3.0 - 2.0 * f);
          return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
                     mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
        }
        float fbm(vec2 p) {
          float v = 0.0, a = 0.5;
          for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.05; a *= 0.5; }
          return v;
        }
        void main() {
          vec3 d = normalize(vWorldDir);
          float h = clamp(d.y, 0.0, 1.0);
          vec3 col = mix(uHorizon, uMid, smoothstep(0.0, 0.24, h));
          col = mix(col, uZenith, smoothstep(0.22, 0.85, h));
          float sunAmt = max(dot(d, normalize(uSunDir)), 0.0);
          col += uSunColor * pow(sunAmt, 10.0) * 0.28;
          col += mix(uSunColor, vec3(1.0), 0.45) * smoothstep(0.997, 0.9993, sunAmt) * 1.25;
          if (d.y > 0.03) {
            vec2 uv = d.xz / (d.y + 0.18) * 1.35;
            float cl = smoothstep(0.52, 0.82, fbm(uv + vec2(2.4, -1.1)));
            col = mix(col, uCloudColor, cl * (0.42 * (1.0 - uStars * 0.72)) * smoothstep(0.03, 0.22, d.y));
          }
          if (uStars > 0.05 && d.y > 0.01) {
            vec2 sp = floor((d.xz / (d.y + 0.35)) * 115.0);
            float sh = hash(sp);
            float star = step(0.992, sh) * (0.55 + 0.45 * sin(uTime * 2.2 + sh * 62.0));
            col += vec3(0.82, 0.96, 1.0) * star * uStars * smoothstep(0.02, 0.28, d.y);
          }
          if (uAurora > 0.05 && d.y > 0.06) {
            float wave = sin(d.x * 5.2 + uTime * 0.35 + fbm(d.xz * 2.2) * 3.0);
            float band = smoothstep(0.55, 0.98, 1.0 - abs(d.y - 0.32 - wave * 0.08) * 5.0);
            col += mix(vec3(0.08, 0.95, 0.62), vec3(0.22, 0.75, 1.0), 0.5 + 0.5 * wave) * band * uAurora * 0.52;
          }
          gl_FragColor = vec4(col, 1.0);
        }
      `,
    });
    scene.add(new THREE.Mesh(new THREE.SphereGeometry(240, 32, 20), skyMat));

    const hemiLight = new THREE.HemisphereLight(0xdbeafe, 0x334155, 0.92);
    scene.add(hemiLight);
    const keyLight = new THREE.DirectionalLight(0xfff1d6, 2.05);
    keyLight.position.set(34, 42, 24); keyLight.castShadow = !isSoftwareGl;
    keyLight.shadow.mapSize.set(2048, 2048);
    keyLight.shadow.camera.near = 2; keyLight.shadow.camera.far = 115;
    keyLight.shadow.camera.left = keyLight.shadow.camera.bottom = -34;
    keyLight.shadow.camera.right = keyLight.shadow.camera.top = 34;
    keyLight.shadow.bias = -0.0005; keyLight.shadow.normalBias = 0.02;
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x7dd3fc, 0.68);
    rimLight.position.set(-28, 18, -26); scene.add(rimLight);

    // --- Shared Cached Materials Across All 4 Maps ---
    const aniso = renderer.capabilities.getMaxAnisotropy();
    const mats = {
      floor: new THREE.MeshStandardMaterial({ map: makeGridTex(aniso), roughness: 0.78, metalness: 0.08 }),
      asphalt: new THREE.MeshStandardMaterial({ map: makeAsphaltTex(aniso), roughness: 0.9, metalness: 0.04 }),
      platform: new THREE.MeshStandardMaterial({ color: 0xcbd5e1, roughness: 0.52, metalness: 0.16 }),
      concreteDark: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.84, metalness: 0.06 }),
      wall: new THREE.MeshStandardMaterial({ map: makeWallPanelTex(aniso), roughness: 0.68, metalness: 0.18 }),
      orange: new THREE.MeshStandardMaterial({ color: 0xf97316, roughness: 0.34, metalness: 0.28 }),
      cyan: new THREE.MeshStandardMaterial({ color: 0x0284c7, roughness: 0.34, metalness: 0.28 }),
      crate: new THREE.MeshStandardMaterial({ map: makeCrateTex(aniso, '#334155', '#f59e0b', 'APX-04'), roughness: 0.52, metalness: 0.42 }),
      crateAlpha: new THREE.MeshStandardMaterial({ map: makeCrateTex(aniso, '#1e3a5f', '#38bdf8', 'ALP-01'), roughness: 0.5, metalness: 0.44 }),
      crateBravo: new THREE.MeshStandardMaterial({ map: makeCrateTex(aniso, '#4a2518', '#fb923c', 'BRV-02'), roughness: 0.5, metalness: 0.44 }),
      steel: new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.28, metalness: 0.85 }),
      steelDark: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.35, metalness: 0.78 }),
      ramp: new THREE.MeshStandardMaterial({ map: makeHazardTex(aniso), roughness: 0.48, metalness: 0.42 }),
      pad: new THREE.MeshStandardMaterial({ color: 0x06b6d4, emissive: 0x0284c7, emissiveIntensity: 0.75, roughness: 0.2, metalness: 0.7 }),
      glowCyan: new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0ea5e9, emissiveIntensity: 1.2, roughness: 0.2 }),
      glowOrange: new THREE.MeshStandardMaterial({ color: 0xfb923c, emissive: 0xea580c, emissiveIntensity: 1.2, roughness: 0.2 }),
      glowLamp: new THREE.MeshStandardMaterial({ color: 0xfffbeb, emissive: 0xfef3c7, emissiveIntensity: 1.4, roughness: 0.15 }),
      glowBeacon: new THREE.MeshStandardMaterial({ color: 0xf87171, emissive: 0xef4444, emissiveIntensity: 1.5, roughness: 0.2 }),
      mountain: new THREE.MeshStandardMaterial({ color: 0x475569, roughness: 0.94, metalness: 0.02, flatShading: true }),
      helipad: new THREE.MeshStandardMaterial({ map: makeHelipadTex(aniso), roughness: 0.82, metalness: 0.08 }),
      glassBarrier: new THREE.MeshStandardMaterial({ color: 0xbae6fd, roughness: 0.1, metalness: 0.15, transparent: true, opacity: 0.18, depthWrite: false, side: THREE.DoubleSide }),
      // Orbital Reactor mats
      techFloor: new THREE.MeshStandardMaterial({ map: makeTechHexTex(aniso), roughness: 0.42, metalness: 0.48 }),
      spaceVoid: new THREE.MeshStandardMaterial({ color: 0x050b14, roughness: 0.82, metalness: 0.3 }),
      scifiWall: new THREE.MeshStandardMaterial({ map: makeWallPanelTex(aniso, '#111e2e', '#070f1a', '#39ff9a'), roughness: 0.42, metalness: 0.62 }),
      obsidian: new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.32, metalness: 0.78 }),
      titanium: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.24, metalness: 0.88 }),
      scifiCrate: new THREE.MeshStandardMaterial({ map: makeCrateTex(aniso, '#0b2920', '#39ff9a', 'ORB-09'), roughness: 0.36, metalness: 0.58 }),
      glowGreen: new THREE.MeshStandardMaterial({ color: 0x39ff9a, emissive: 0x00e68a, emissiveIntensity: 1.45, roughness: 0.15 }),
      padGreen: new THREE.MeshStandardMaterial({ color: 0x34d399, emissive: 0x10b981, emissiveIntensity: 0.95, roughness: 0.2, metalness: 0.7 }),
      // Redrock Outpost mats
      sandstoneFloor: new THREE.MeshStandardMaterial({ map: makeSandstoneTex(aniso), roughness: 0.88, metalness: 0.02 }),
      desertSand: new THREE.MeshStandardMaterial({ map: makeAsphaltTex(aniso, '#b46f48'), roughness: 0.96, metalness: 0.0 }),
      canyonWall: new THREE.MeshStandardMaterial({ map: makeCanyonWallTex(aniso), roughness: 0.88, metalness: 0.04 }),
      redRock: new THREE.MeshStandardMaterial({ color: 0x9a4228, roughness: 0.94, metalness: 0.02, flatShading: true }),
      mesaDark: new THREE.MeshStandardMaterial({ color: 0x6b2f1c, roughness: 0.92, metalness: 0.04 }),
      sandbag: new THREE.MeshStandardMaterial({ color: 0xc29b6b, roughness: 0.92, metalness: 0.02 }),
      desertCrate: new THREE.MeshStandardMaterial({ map: makeCrateTex(aniso, '#6b4c35', '#f59e0b', 'CYN-07'), roughness: 0.64, metalness: 0.32 }),
      timber: new THREE.MeshStandardMaterial({ color: 0x784421, roughness: 0.82, metalness: 0.05 }),
      // Frostline Rig mats
      frostFloor: new THREE.MeshStandardMaterial({ map: makeFrostDeckTex(aniso), roughness: 0.52, metalness: 0.25 }),
      arcticOcean: new THREE.MeshStandardMaterial({ color: 0x0a253b, roughness: 0.16, metalness: 0.65 }),
      iceWall: new THREE.MeshStandardMaterial({ map: makeWallPanelTex(aniso, '#94b2cc', '#1e3a5f', '#38bdf8'), roughness: 0.48, metalness: 0.32 }),
      snowWhite: new THREE.MeshStandardMaterial({ color: 0xe6f4ff, roughness: 0.78, metalness: 0.05 }),
      glacialIce: new THREE.MeshStandardMaterial({ color: 0x99d6f2, roughness: 0.28, metalness: 0.18, flatShading: true }),
      arcticCrate: new THREE.MeshStandardMaterial({ map: makeCrateTex(aniso, '#dbeafe', '#f97316', 'ARC-12'), roughness: 0.46, metalness: 0.32 }),
      // Range Target shared materials
      rDesk: new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.6, metalness: 0.35 }),
      rLane: new THREE.MeshStandardMaterial({ color: 0x38bdf8, emissive: 0x0284c7, emissiveIntensity: 0.4, roughness: 0.3, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }),
      tBody: new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.45, metalness: 0.35 }),
      tChestBase: new THREE.MeshStandardMaterial({ color: 0x38bdf8, roughness: 0.35, metalness: 0.25 }),
      tHeadBase: new THREE.MeshStandardMaterial({ color: 0xf97316, emissive: 0xea580c, emissiveIntensity: 0.35, roughness: 0.3 }),
    };
    const sharedMatsSet = new Set(Object.values(mats));

    const colliders = [], worldMeshes = [], jumpPads = [], jumpRings = [], rangeTargets = [], mapAnimProps = [];
    const arenaGrp = new THREE.Group(); scene.add(arenaGrp);
    const rangeRoot = new THREE.Group(); rangeRoot.visible = false; arenaGrp.add(rangeRoot);
    let currentMapId = null;

    function clearArenaGroup() {
      const disposeTree = (root) => {
        root.traverse((obj) => {
          if (obj.geometry) obj.geometry.dispose();
          if (obj.material) {
            const arr = Array.isArray(obj.material) ? obj.material : [obj.material];
            for (const m of arr) { if (m && !sharedMatsSet.has(m)) m.dispose(); }
          }
        });
      };
      for (const ch of [...arenaGrp.children]) {
        if (ch === rangeRoot) {
          for (const rch of [...rangeRoot.children]) { disposeTree(rch); rangeRoot.remove(rch); }
        } else {
          disposeTree(ch);
          arenaGrp.remove(ch);
        }
      }
      colliders.length = 0; worldMeshes.length = 0; jumpPads.length = 0; jumpRings.length = 0;
      rangeTargets.length = 0; mapAnimProps.length = 0;
    }

    function addBox(x, y, z, w, h, d, mat, col = true, shadow = true, hitBlock = true) {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
      m.position.set(x, y + h * 0.5, z); m.castShadow = shadow; m.receiveShadow = true;
      arenaGrp.add(m); if (hitBlock) worldMeshes.push(m);
      if (col) colliders.push({ minX: x - w*0.5, maxX: x + w*0.5, minY: y, maxY: y + h, minZ: z - d*0.5, maxZ: z + d*0.5 });
      return m;
    }
    function addRamp(x, y, z, w, h, d, axis, dir, mat = mats.ramp, railMat = mats.steelDark) {
      const len = axis === 'x' ? w : d, wid = axis === 'x' ? d : w;
      const sh = new THREE.Shape();
      if (dir === 1) { sh.moveTo(-len*0.5, 0); sh.lineTo(len*0.5, 0); sh.lineTo(len*0.5, h); }
      else { sh.moveTo(-len*0.5, 0); sh.lineTo(len*0.5, 0); sh.lineTo(-len*0.5, h); }
      sh.closePath();
      const geo = new THREE.ExtrudeGeometry(sh, { depth: wid, bevelEnabled: false });
      geo.translate(0, 0, -wid * 0.5);
      if (axis === 'z') geo.rotateY(-Math.PI / 2);
      const m = new THREE.Mesh(geo, mat); m.position.set(x, y, z); m.castShadow = true; m.receiveShadow = true;
      arenaGrp.add(m); worldMeshes.push(m);
      colliders.push({ minX: x - w*0.5, maxX: x + w*0.5, minY: y, maxY: y + h, minZ: z - d*0.5, maxZ: z + d*0.5, isRamp: true, rampAxis: axis, rampSlopeDir: dir });
      const angle = Math.atan2(h, len) * (dir === 1 ? 1 : -1);
      for (const side of [-1, 1]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(len * 1.06, 0.24, 0.16), railMat);
        if (axis === 'x') {
          rail.position.set(x, y + h * 0.5 + 0.12, z + side * (wid * 0.5 - 0.08));
          rail.rotation.z = angle;
        } else {
          rail.position.set(x + side * (wid * 0.5 - 0.08), y + h * 0.5 + 0.12, z);
          rail.rotation.y = Math.PI / 2;
          rail.rotation.z = -angle;
        }
        rail.castShadow = false; rail.receiveShadow = true;
        arenaGrp.add(rail);
      }
    }
    const addDecalPlane = (x, y, z, w, d, mat) => {
      const mMat = mat.clone();
      mMat.polygonOffset = true; mMat.polygonOffsetFactor = -1; mMat.polygonOffsetUnits = -1;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2), mMat);
      m.position.set(x, y, z); arenaGrp.add(m); return m;
    };
    const addJumpPad = (px, pz, padMat = mats.pad, ringMat = mats.glowCyan, frameMat = mats.steelDark, boostY = 16.5) => {
      const b = new THREE.Mesh(new THREE.CylinderGeometry(1.45, 1.72, 0.26, 8), frameMat); b.position.set(px, 0.13, pz); b.castShadow = true; b.receiveShadow = true; arenaGrp.add(b);
      const shroud = new THREE.Mesh(new THREE.CylinderGeometry(1.22, 1.38, 0.28, 24), mats.steel); shroud.position.set(px, 0.16, pz); arenaGrp.add(shroud);
      const g = new THREE.Mesh(new THREE.CylinderGeometry(1.02, 1.02, 0.3, 24), padMat); g.position.set(px, 0.17, pz); arenaGrp.add(g);
      for (let a = 0; a < 4; a++) {
        const ang = (a * Math.PI) / 2 + Math.PI / 4;
        addBox(px + Math.cos(ang) * 1.4, 0, pz + Math.sin(ang) * 1.4, 0.28, 0.38, 0.28, ringMat, false, false, false);
      }
      const r = new THREE.Mesh(new THREE.TorusGeometry(1.15, 0.06, 10, 28).rotateX(Math.PI/2), padMat);
      r.position.set(px, 0.35, pz); r.userData.baseY = 0.35; arenaGrp.add(r);
      jumpRings.push(r);
      jumpPads.push({ x: px, y: 0, z: pz, radius: 1.45, boostY, boostForward: 6.0 });
    };
    const addPerimeterWalls = (wallMat, plinthMat, fasciaNorthMat, fasciaSouthMat, glowN, glowS, cornerGlowN, cornerGlowS, glassTint = true) => {
      const addPW = (x, z, w, d) => {
        addBox(x, 0, z, w, 3.2, d, wallMat, false, true, true);
        colliders.push({ minX: x - w*0.5, maxX: x + w*0.5, minY: 0, maxY: 22, minZ: z - d*0.5, maxZ: z + d*0.5 });
        addBox(x, 0, z, w + 0.16, 0.28, d + 0.16, plinthMat, false, false, false);
        const isEW = d > w, span = isEW ? d : w;
        for (let o = -span * 0.44; o <= span * 0.44 + 0.1; o += 6.5) {
          addBox(isEW ? x : x + o, 0, isEW ? z + o : z, isEW ? 1.55 : 0.72, 3.38, isEW ? 0.72 : 1.55, plinthMat, false, true, false);
        }
      };
      addPW(0, -26, 42, 1.2); addPW(0, 26, 42, 1.2);
      addPW(-21, 0, 1.2, 52); addPW(21, 0, 1.2, 52);
      if (glassTint) {
        const addBR = (x, z, w, d) => {
          const glass = addBox(x, 3.2, z, w, 1.55, d, mats.glassBarrier, false, false, false);
          glass.renderOrder = 2;
          const isEW = d > w, span = isEW ? d : w;
          addBox(x, 4.75, z, isEW ? 0.2 : w, 0.12, isEW ? d : 0.2, mats.steelDark, false, false, false);
          for (let o = -span * 0.45; o <= span * 0.45 + 0.1; o += 6.5) {
            addBox(isEW ? x : x + o, 3.2, isEW ? z + o : z, 0.18, 1.62, 0.18, mats.steel, false, false, false);
          }
        };
        addBR(0, -26, 42, 0.08); addBR(0, 26, 42, 0.08);
        addBR(-21, 0, 0.08, 52); addBR(21, 0, 0.08, 52);
      }
      addBox(0, 3.2, -26, 42, 0.34, 1.32, fasciaNorthMat, false, false, false);
      addBox(0, 3.2, 26, 42, 0.34, 1.32, fasciaSouthMat, false, false, false);
      if (glowN) addBox(0, 2.7, -25.32, 14, 0.14, 0.12, glowN, false, false, false);
      if (glowS) addBox(0, 2.7, 25.32, 14, 0.14, 0.12, glowS, false, false, false);
      for (const [cx, cz] of [[-21,-26],[21,-26],[-21,26],[21,26]]) {
        addBox(cx, 0, cz, 2.8, 5.4, 2.8, plinthMat, false, true, false);
        addBox(cx, 5.4, cz, 3.1, 0.45, 3.1, mats.steelDark, false, false, false);
        addBox(cx, 5.85, cz, 1.8, 0.3, 1.8, cz < 0 ? cornerGlowN : cornerGlowS, false, false, false);
      }
    };
    const addShippingContainer = (x, z, w, h, d, mat, accentMat, trimMat = mats.steelDark) => {
      addBox(x, 0, z, w, h, d, mat, true, true, true);
      addBox(x, 0, z, w + 0.12, 0.16, d + 0.12, trimMat, false, false, false);
      addBox(x, h - 0.14, z, w + 0.12, 0.16, d + 0.12, trimMat, false, false, false);
      for (const sx of [-1, 1]) for (const sz of [-1, 1]) {
        addBox(x + sx * (w * 0.5 - 0.04), 0, z + sz * (d * 0.5 - 0.04), 0.22, h, 0.22, trimMat, false, false, false);
      }
      addBox(x, h * 0.52, z, w + 0.06, 0.12, d + 0.06, accentMat, false, false, false);
    };
    const addSpawnPads = (padMat, alphaLineMat, bravoLineMat) => {
      for (const [sz, colMat] of [[20, alphaLineMat], [-20, bravoLineMat]]) {
        addDecalPlane(0, 0.02, sz, 9.2, 4.4, padMat);
        addDecalPlane(0, 0.024, sz + (sz > 0 ? -2.1 : 2.1), 9.2, 0.18, colMat);
        addDecalPlane(-4.5, 0.024, sz, 0.18, 4.4, colMat);
        addDecalPlane(4.5, 0.024, sz, 0.18, 4.4, colMat);
      }
    };
    function buildRangeOverlay(centerTargetY = 2.4, centerTargetZ = -2.5, accentMat = mats.orange, crateMat = mats.crate) {
      if (!arenaGrp.children.includes(rangeRoot)) arenaGrp.add(rangeRoot);
      for (const lz of [10, 0, -10]) {
        const line = new THREE.Mesh(new THREE.PlaneGeometry(28, 0.18).rotateX(-Math.PI / 2), mats.rLane);
        line.position.set(0, 0.03, lz); rangeRoot.add(line);
      }
      for (const bx of [-9.5, -4.4, 4.4, 9.5]) {
        const bench = new THREE.Mesh(new THREE.BoxGeometry(2.2, 0.95, 0.75), mats.rDesk);
        bench.position.set(bx, 0.475, 16.4); bench.castShadow = true; bench.receiveShadow = true; rangeRoot.add(bench);
        const top = new THREE.Mesh(new THREE.BoxGeometry(2.34, 0.08, 0.88), mats.steel);
        top.position.set(bx, 0.96, 16.4); rangeRoot.add(top);
        const ammoBox = new THREE.Mesh(new THREE.BoxGeometry(0.45, 0.24, 0.3), crateMat);
        ammoBox.position.set(bx - 0.55, 1.12, 16.4); rangeRoot.add(ammoBox);
      }
      for (const [rx, ry, rz, rlen] of [[0, 0.04, -14.8, 10.2], [0, centerTargetY + 0.04, centerTargetZ, 8.2], [11.8, 0.04, -18.5, 6.4]]) {
        const rail = new THREE.Mesh(new THREE.BoxGeometry(rlen, 0.08, 0.24), mats.steelDark);
        rail.position.set(rx, ry, rz); rangeRoot.add(rail);
        for (const endS of [-1, 1]) {
          const stop = new THREE.Mesh(new THREE.BoxGeometry(0.22, 0.24, 0.36), accentMat);
          stop.position.set(rx + endS * rlen * 0.5, ry + 0.08, rz); rangeRoot.add(stop);
        }
      }
      [
        [-6.0, 0, -9.8, 0, 0],
        [0, 0, -14.8, 4.2, 1.8],
        [6.0, 0, -9.8, 0, 0],
        [0, centerTargetY, centerTargetZ, 3.2, 2.2],
        [-11.8, 0, -18.5, 0, 0],
        [11.8, 0, -18.5, 2.4, 1.45],
      ].forEach(([tx, ty, tz, span, spd], idx) => {
        const tg = new THREE.Group(); tg.position.set(tx, ty, tz);
        const chestMat = mats.tChestBase.clone(), headMat = mats.tHeadBase.clone();
        const bDisc = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.4, 0.1, 20), mats.steelDark); bDisc.position.y = 0.05; tg.add(bDisc);
        for (const s of [-1, 1]) {
          const lg = new THREE.Mesh(new THREE.CapsuleGeometry(0.065, 0.62, 6, 12), mats.tBody); lg.position.set(s * 0.12, 0.44, 0); tg.add(lg);
          const am = new THREE.Mesh(new THREE.CapsuleGeometry(0.055, 0.36, 6, 10), mats.tBody); am.position.set(s * 0.29, 1.15, 0); am.rotation.z = s * 0.1; tg.add(am);
        }
        const wst = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.15, 0.22, 16), mats.tBody); wst.scale.set(1.15, 1, 0.72); wst.position.y = 0.9; tg.add(wst);
        const tr = new THREE.Mesh(new THREE.CapsuleGeometry(0.22, 0.28, 10, 18).rotateZ(Math.PI / 2), chestMat);
        tr.scale.set(0.95, 1, 0.62); tr.position.y = 1.24; tr.userData = { hitboxType: 'body', targetId: idx }; tg.add(tr);
        const bullseye = new THREE.Mesh(new THREE.RingGeometry(0.06, 0.1, 16), accentMat);
        bullseye.position.set(0, 1.24, 0.14); tg.add(bullseye);
        const nk = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.075, 0.14, 14), mats.tBody); nk.position.y = 1.5; tg.add(nk);
        const hd = new THREE.Mesh(new THREE.SphereGeometry(0.155, 20, 16), headMat);
        hd.scale.set(0.92, 1.08, 1.04); hd.position.y = 1.72; hd.userData = { hitboxType: 'head', targetId: idx }; tg.add(hd);
        const vsr = new THREE.Mesh(new THREE.CylinderGeometry(0.158, 0.154, 0.06, 18, 1, false, -0.95, 1.9), mats.tBody);
        vsr.scale.set(0.92, 1, 1.06); vsr.position.y = 1.72; tg.add(vsr);
        rangeRoot.add(tg);
        rangeTargets.push({ id: idx, group: tg, hitMeshes: [tr, hd], chestMat, headMat, hitFlash: 0, baseX: tx, moveSpan: span, speed: spd, hp: 100, respawn: 0 });
      });
    }

    function loadArenaMap(mapId, force = false) {
      const id = MAPS[mapId] ? mapId : 'proving_grounds';
      if (!force && currentMapId === id) return;
      currentMapId = id;
      clearArenaGroup();

      if (id === 'proving_grounds') {
        // MAP 1: Apex Proving Grounds (Sunlit Military Facility)
        scene.background.setHex(0xbcd8f5);
        scene.fog.color.setHex(0xc4ddf6); scene.fog.density = 0.0052;
        skyMat.uniforms.uSunDir.value.set(34, 42, 24).normalize();
        skyMat.uniforms.uZenith.value.setRGB(0.11, 0.25, 0.52);
        skyMat.uniforms.uMid.value.setRGB(0.42, 0.66, 0.90);
        skyMat.uniforms.uHorizon.value.setRGB(0.77, 0.87, 0.96);
        skyMat.uniforms.uSunColor.value.setRGB(1.0, 0.84, 0.58);
        skyMat.uniforms.uCloudColor.value.setRGB(0.96, 0.98, 1.0);
        skyMat.uniforms.uStars.value = 0.0; skyMat.uniforms.uAurora.value = 0.0;
        hemiLight.color.setHex(0xdbeafe); hemiLight.groundColor.setHex(0x334155); hemiLight.intensity = 0.92;
        keyLight.color.setHex(0xfff1d6); keyLight.intensity = 2.05; keyLight.position.set(34, 42, 24);
        rimLight.color.setHex(0x7dd3fc); rimLight.intensity = 0.68;
        renderer.toneMappingExposure = 1.08;

        const outerApron = new THREE.Mesh(new THREE.PlaneGeometry(460, 460).rotateX(-Math.PI / 2), mats.asphalt);
        outerApron.position.y = -0.14; outerApron.receiveShadow = true; arenaGrp.add(outerApron);
        const fl = new THREE.Mesh(new THREE.PlaneGeometry(43.2, 53.2).rotateX(-Math.PI / 2), mats.floor);
        fl.receiveShadow = true; arenaGrp.add(fl); worldMeshes.push(fl);

        addDecalPlane(0, 0.02, 0, 39.6, 0.34, mats.steelDark);
        addDecalPlane(-11.5, 0.022, -0.35, 13, 0.14, mats.orange);
        addDecalPlane(11.5, 0.022, 0.35, 13, 0.14, mats.cyan);
        const cring = new THREE.Mesh(new THREE.RingGeometry(5.6, 5.95, 48).rotateX(-Math.PI / 2), mats.steelDark);
        cring.position.set(0, 0.022, 0); arenaGrp.add(cring);
        addSpawnPads(mats.concreteDark, mats.cyan, mats.orange);
        addPerimeterWalls(mats.wall, mats.concreteDark, mats.orange, mats.cyan, mats.glowOrange, mats.glowCyan, mats.glowOrange, mats.glowCyan, true);

        // Center Skybridge Command Deck
        addBox(0, 0, 0, 10, 2.4, 8, mats.platform, true, true, true);
        addBox(0, 2.34, 0, 10.22, 0.14, 8.22, mats.steelDark, false, false, false);
        addBox(0, 0, 0, 10.28, 0.24, 8.28, mats.concreteDark, false, false, false);
        for (const bx of [-4.4, -1.6, 1.6, 4.4]) addBox(bx, 0.24, 0, 0.42, 2.1, 8.32, mats.steelDark, false, true, false);
        for (const sz of [-4.05, 4.05]) {
          addBox(0, 0.7, sz, 2.8, 1.2, 0.12, mats.steel, false, false, false);
          addBox(0, 1.25, sz + (sz > 0 ? 0.05 : -0.05), 2.2, 0.1, 0.08, sz > 0 ? mats.glowCyan : mats.glowOrange, false, false, false);
        }
        for (const sz of [-3.65, 3.65]) {
          addBox(0, 2.4, sz, 3.6, 1.05, 0.55, mats.concreteDark, true, true, true);
          addBox(0, 3.38, sz, 3.72, 0.14, 0.64, mats.steel, false, false, false);
          addBox(0, 2.82, sz + (sz > 0 ? 0.29 : -0.29), 2.6, 0.12, 0.08, sz > 0 ? mats.glowCyan : mats.glowOrange, false, false, false);
        }
        addRamp(-8.5, 0, 0, 7, 2.4, 4.2, 'x', 1);
        addRamp(8.5, 0, 0, 7, 2.4, 4.2, 'x', -1);

        for (const z of [-13, 13]) {
          const cMat = z < 0 ? mats.crateBravo : mats.crateAlpha, aMat = z < 0 ? mats.orange : mats.cyan;
          addShippingContainer(-8, z, 2.8, 2.0, 2.8, cMat, aMat);
          addShippingContainer(8, z, 2.8, 2.0, 2.8, cMat, aMat);
          for (const sx of [-5.2, 5.2]) {
            addBox(sx, 0, z, 2.2, 1.2, 2.2, mats.crate, true, true, true);
            addBox(sx, 1.14, z, 2.28, 0.12, 2.28, mats.steelDark, false, false, false);
            addBox(sx, 0.12, z, 2.26, 0.12, 2.26, mats.steelDark, false, false, false);
          }
        }
        for (const [bz, colMat, glowMat] of [[-17.5, mats.orange, mats.glowOrange], [17.5, mats.cyan, mats.glowCyan]]) {
          addBox(0, 0, bz, 5.2, 1.8, 1.2, mats.concreteDark, true, true, true);
          addBox(0, 0, bz, 5.5, 0.36, 1.56, mats.steelDark, false, false, false);
          addBox(0, 1.72, bz, 5.32, 0.24, 1.32, colMat, false, false, false);
          addBox(0, 1.1, bz + (bz > 0 ? -0.62 : 0.62), 3.6, 0.14, 0.08, glowMat, false, false, false);
          for (const rx of [-2.1, -0.7, 0.7, 2.1]) addBox(rx, 0.36, bz, 0.18, 1.36, 1.34, mats.steel, false, false, false);
        }
        for (const [kx, kz] of [[-16.5, 22], [16.5, 22], [-16.5, -22], [16.5, -22]]) {
          addBox(kx, 0, kz, 2.6, 1.5, 1.8, kz > 0 ? mats.crateAlpha : mats.crateBravo, true, true, true);
          addBox(kx, 1.5, kz, 1.4, 0.7, 1.1, mats.steelDark, true, true, true);
        }
        for (const [px, pz] of [[-15.5,-7],[15.5,-7],[-15.5,7],[15.5,7]]) {
          addBox(px, 0, pz, 2.4, 4.6, 2.4, mats.steel, true, true, true);
          addBox(px, 0, pz, 2.9, 0.45, 2.9, mats.concreteDark, false, true, false);
          addBox(px, 4.6, pz, 2.75, 0.4, 2.75, mats.steelDark, false, true, false);
          addBox(px, 1.2, pz, 2.52, 0.25, 2.52, pz > 0 ? mats.glowCyan : mats.glowOrange, false, false, false);
          addBox(px, 5.0, pz, 1.5, 0.75, 1.5, mats.concreteDark, false, false, false);
          addBox(px + (px > 0 ? 0.5 : -0.5), 5.0, pz, 0.14, 4.8, 0.14, mats.steelDark, false, false, false);
        }
        for (const gz of [-7, 7]) {
          addBox(0, 9.3, gz, 31.6, 0.55, 0.7, mats.steelDark, false, false, false);
          addBox(0, 9.95, gz, 31.6, 0.28, 0.45, mats.steel, false, false, false);
          for (let gx = -12; gx <= 12; gx += 6) addBox(gx, 9.15, gz, 1.1, 0.22, 0.5, mats.glowLamp, false, false, false);
        }
        addJumpPad(-14.5, 0); addJumpPad(14.5, 0);

        const addInd = (x, z, w, h, d, hasSilo, hasBeacon) => {
          addBox(x, -0.14, z, w, h, d, mats.concreteDark, false, false, false);
          addBox(x, h - 0.14, z, w * 0.88, 1.4, d * 0.88, mats.steelDark, false, false, false);
          addBox(x - w * 0.2, h + 1.26, z + d * 0.15, w * 0.28, 1.6, d * 0.28, mats.steel, false, false, false);
          addBox(x + w * 0.22, h + 1.26, z - d * 0.18, w * 0.2, 1.1, d * 0.22, mats.platform, false, false, false);
          addBox(x, h * 0.45, z, w + 0.14, 0.5, d + 0.14, z < 0 ? mats.orange : mats.cyan, false, false, false);
          if (hasSilo) {
            const silo = new THREE.Mesh(new THREE.CylinderGeometry(w * 0.24, w * 0.24, h * 1.15, 16), mats.steel);
            silo.position.set(x + w * 0.56, h * 0.57 - 0.14, z); arenaGrp.add(silo);
          }
          if (hasBeacon) {
            addBox(x, h + 1.26, z, 0.35, 9.5, 0.35, mats.steelDark, false, false, false);
            addBox(x, h + 10.76, z, 0.55, 0.55, 0.55, mats.glowBeacon, false, false, false);
          }
        };
        addInd(-42, -38, 13, 18, 12, true, true); addInd(-18, -48, 16, 26, 14, false, true);
        addInd(20, -45, 14, 21, 12, true, false); addInd(44, -36, 13, 17, 13, false, true);
        addInd(-44, 34, 13, 19, 12, false, false); addInd(-16, 48, 15, 24, 13, true, true);
        addInd(18, 46, 14, 27, 14, false, true); addInd(42, 36, 12, 16, 12, true, false);
        addInd(-46, 0, 11, 14, 26, true, false); addInd(46, 0, 11, 14, 26, true, false);

        const hPad = new THREE.Mesh(new THREE.CylinderGeometry(8.5, 9.2, 0.45, 8), mats.helipad);
        hPad.position.set(-32, 0.08, -12); arenaGrp.add(hPad);
        for (let ha = 0; ha < 8; ha++) {
          const ang = (ha / 8) * Math.PI * 2;
          addBox(-32 + Math.cos(ang) * 8.6, 0.2, -12 + Math.sin(ang) * 8.6, 0.32, 0.25, 0.32, mats.glowOrange, false, false, false);
        }
        const fPosts = new THREE.InstancedMesh(new THREE.BoxGeometry(0.22, 3.2, 0.22), mats.steelDark, 64);
        const fD = new THREE.Object3D(); let fpIdx = 0;
        for (let i = 0; i < 16; i++) {
          const t = -56 + (i / 15) * 112;
          for (const [fx, fz] of [[t, -56], [t, 56], [-56, t], [56, t]]) {
            if (fpIdx < 64) { fD.position.set(fx, 1.46, fz); fD.updateMatrix(); fPosts.setMatrixAt(fpIdx++, fD.matrix); }
          }
        }
        fPosts.count = fpIdx; fPosts.instanceMatrix.needsUpdate = true; fPosts.computeBoundingSphere(); arenaGrp.add(fPosts);

        const mCount = 44, mountains = new THREE.InstancedMesh(new THREE.ConeGeometry(16, 36, 6), mats.mountain, mCount), mD = new THREE.Object3D();
        for (let i = 0; i < mCount; i++) {
          const ang = (i / mCount) * Math.PI * 2 + (i % 3) * 0.04, rad = 138 + ((i * 37) % 38);
          const scXZ = 0.9 + ((i * 19) % 10) * 0.14, scY = 0.65 + ((i * 23) % 12) * 0.11;
          mD.position.set(Math.cos(ang) * rad, (36 * scY) * 0.42 - 2, Math.sin(ang) * rad);
          mD.rotation.y = i * 0.7; mD.scale.set(scXZ, scY, scXZ); mD.updateMatrix(); mountains.setMatrixAt(i, mD.matrix);
        }
        mountains.instanceMatrix.needsUpdate = true; mountains.computeBoundingSphere(); arenaGrp.add(mountains);
        buildRangeOverlay(2.4, -2.5, mats.orange, mats.crate);
      } else if (id === 'orbital_spire') {
        // MAP 2: Orbital Reactor (Sci-Fi Neon Night Citadel)
        scene.background.setHex(0x050d1a);
        scene.fog.color.setHex(0x071424); scene.fog.density = 0.0058;
        skyMat.uniforms.uSunDir.value.set(-28, 36, -30).normalize();
        skyMat.uniforms.uZenith.value.setRGB(0.01, 0.02, 0.07);
        skyMat.uniforms.uMid.value.setRGB(0.03, 0.10, 0.22);
        skyMat.uniforms.uHorizon.value.setRGB(0.06, 0.20, 0.30);
        skyMat.uniforms.uSunColor.value.setRGB(0.22, 1.0, 0.62);
        skyMat.uniforms.uCloudColor.value.setRGB(0.18, 0.45, 0.58);
        skyMat.uniforms.uStars.value = 1.0; skyMat.uniforms.uAurora.value = 0.35;
        hemiLight.color.setHex(0x7dd3fc); hemiLight.groundColor.setHex(0x081421); hemiLight.intensity = 0.85;
        keyLight.color.setHex(0xd8f3ff); keyLight.intensity = 1.72; keyLight.position.set(-28, 38, -26);
        rimLight.color.setHex(0x39ff9a); rimLight.intensity = 1.05;
        renderer.toneMappingExposure = 1.15;

        const spaceApron = new THREE.Mesh(new THREE.PlaneGeometry(460, 460).rotateX(-Math.PI / 2), mats.spaceVoid);
        spaceApron.position.y = -3.8; arenaGrp.add(spaceApron);
        const dockRing = new THREE.Mesh(new THREE.RingGeometry(36, 52, 8).rotateX(-Math.PI / 2), mats.obsidian);
        dockRing.position.y = -0.35; arenaGrp.add(dockRing);
        const fl = new THREE.Mesh(new THREE.PlaneGeometry(43.2, 53.2).rotateX(-Math.PI / 2), mats.techFloor);
        fl.receiveShadow = true; arenaGrp.add(fl); worldMeshes.push(fl);

        addDecalPlane(0, 0.022, 0, 39.6, 0.26, mats.glowGreen);
        addDecalPlane(0, 0.022, 0, 0.26, 48, mats.glowCyan);
        const cRing = new THREE.Mesh(new THREE.RingGeometry(6.2, 6.55, 8).rotateX(-Math.PI / 2), mats.glowGreen);
        cRing.position.set(0, 0.024, 0); arenaGrp.add(cRing);
        addSpawnPads(mats.obsidian, mats.glowCyan, mats.glowGreen);
        addPerimeterWalls(mats.scifiWall, mats.obsidian, mats.glowGreen, mats.glowCyan, mats.glowGreen, mats.glowCyan, mats.glowGreen, mats.glowCyan, true);

        // Central Plasma Reactor Deck (y = 2.6, wide 10.6 x 9.6 deck with spire at z = 0)
        addBox(0, 0, 0, 10.6, 2.6, 9.6, mats.obsidian, true, true, true);
        addBox(0, 2.52, 0, 10.85, 0.14, 9.85, mats.titanium, false, false, false);
        addBox(0, 1.3, 0, 10.75, 0.14, 9.75, mats.glowGreen, false, false, false);
        for (const bx of [-4.6, 4.6]) for (const bz of [-4.1, 4.1]) addBox(bx, 0, bz, 0.65, 2.6, 0.65, mats.titanium, false, true, false);
        // Central Plasma Containment Spire (y=2.6..8.2, at x=0, z=0) + Rotating Energy Rings
        addBox(0, 2.6, 0, 1.85, 1.15, 1.85, mats.titanium, true, true, true);
        const coreCol = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 4.2, 12), mats.glowGreen);
        coreCol.position.set(0, 5.2, 0); arenaGrp.add(coreCol);
        addBox(0, 7.2, 0, 2.1, 0.5, 2.1, mats.obsidian, false, false, false);
        for (let ri = 0; ri < 2; ri++) {
          const halo = new THREE.Mesh(new THREE.TorusGeometry(1.45 + ri * 0.35, 0.07, 8, 28), ri === 0 ? mats.glowGreen : mats.glowCyan);
          halo.position.set(0, 5.2, 0);
          arenaGrp.add(halo);
          mapAnimProps.push({ mesh: halo, update: (el) => { halo.rotation.x = el * (0.9 + ri * 0.4); halo.rotation.y = el * (1.2 - ri * 0.3); } });
        }
        // Deck perimeter energy cover walls (leaving z=-3.2 unobstructed for range target)
        for (const [cx, cz, cw, cd, gm] of [[-3.6, -4.3, 2.6, 0.5, mats.glowGreen], [3.6, -4.3, 2.6, 0.5, mats.glowGreen], [-3.6, 4.3, 2.6, 0.5, mats.glowCyan], [3.6, 4.3, 2.6, 0.5, mats.glowCyan]]) {
          addBox(cx, 2.6, cz, cw, 1.05, cd, mats.obsidian, true, true, true);
          addBox(cx, 3.6, cz, cw + 0.1, 0.1, cd + 0.1, gm, false, false, false);
        }
        addRamp(-8.8, 0, 0, 7, 2.6, 4.4, 'x', 1, mats.titanium, mats.glowGreen);
        addRamp(8.8, 0, 0, 7, 2.6, 4.4, 'x', -1, mats.titanium, mats.glowGreen);

        // 4 Crystal Energy Conduit Pylons (x = +/-11.5, z = +/-9)
        for (const [px, pz] of [[-11.5, -8.8], [11.5, -8.8], [-11.5, 8.8], [11.5, 8.8]]) {
          addBox(px, 0, pz, 2.2, 1.6, 2.2, mats.obsidian, true, true, true);
          const crystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.95, 0), pz < 0 ? mats.glowGreen : mats.glowCyan);
          crystal.scale.set(0.75, 1.9, 0.75); crystal.position.set(px, 3.1, pz);
          arenaGrp.add(crystal);
          mapAnimProps.push({ mesh: crystal, update: (el) => { crystal.rotation.y = el * 0.85; crystal.position.y = 3.1 + Math.sin(el * 2 + px) * 0.14; } });
          addBox(px, 0, pz + (pz > 0 ? 1.55 : -1.55), 3.4, 1.25, 0.55, mats.titanium, true, true, true);
        }

        // Flanking Cryo-Pods & Bio-Vault Bunkers (z = +/-13.5, x = +/-8.2)
        for (const z of [-13.5, 13.5]) {
          const gm = z < 0 ? mats.glowGreen : mats.glowCyan;
          for (const sx of [-8.2, 8.2]) {
            addShippingContainer(sx, z, 3.0, 2.0, 2.6, mats.scifiCrate, gm, mats.obsidian);
            addBox(sx + (sx > 0 ? -2.7 : 2.7), 0, z, 2.0, 1.15, 2.0, mats.titanium, true, true, true);
          }
        }
        // Split Spawn Energy Gates (open center peek slit, safe at z = +/-17.2)
        for (const [bz, gm] of [[-17.2, mats.glowGreen], [17.2, mats.glowCyan]]) {
          for (const gx of [-2.4, 2.4]) {
            addBox(gx, 0, bz, 2.4, 1.75, 1.0, mats.obsidian, true, true, true);
            addBox(gx, 1.72, bz, 2.48, 0.14, 1.08, gm, false, false, false);
          }
          addBox(0, 0, bz, 1.3, 1.05, 0.9, mats.titanium, true, true, true);
        }
        // Dual Emerald Anti-Grav Jump Pads
        addJumpPad(-15.2, 0, mats.padGreen, mats.glowGreen, mats.obsidian, 17.2);
        addJumpPad(15.2, 0, mats.padGreen, mats.glowGreen, mats.obsidian, 17.2);

        // Outer Orbital Space Spires + Giant Ringed Station Horizon
        const orbitalRing = new THREE.Mesh(new THREE.TorusGeometry(132, 2.2, 12, 72).rotateX(Math.PI * 0.36), mats.titanium);
        orbitalRing.position.set(0, 28, -40); arenaGrp.add(orbitalRing);
        const orbitalGlow = new THREE.Mesh(new THREE.TorusGeometry(130, 0.55, 8, 72).rotateX(Math.PI * 0.36), mats.glowGreen);
        orbitalGlow.position.set(0, 28, -40); arenaGrp.add(orbitalGlow);
        for (let i = 0; i < 12; i++) {
          const ang = (i / 12) * Math.PI * 2 + 0.25, rad = 52 + (i % 3) * 14;
          const sx = Math.cos(ang) * rad, sz = Math.sin(ang) * rad, sh = 24 + (i % 4) * 9;
          addBox(sx, -4, sz, 7, sh, 7, mats.obsidian, false, false, false);
          addBox(sx, sh - 4, sz, 4.2, 4, 4.2, mats.titanium, false, false, false);
          addBox(sx, sh * 0.55, sz, 7.2, 0.45, 7.2, i % 2 === 0 ? mats.glowGreen : mats.glowCyan, false, false, false);
          const spBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.18, 0.18, 18, 8), i % 2 === 0 ? mats.glowGreen : mats.glowCyan);
          spBeam.position.set(sx, sh + 9, sz); arenaGrp.add(spBeam);
        }
        buildRangeOverlay(2.6, -3.2, mats.glowGreen, mats.scifiCrate);
      } else if (id === 'canyon_outpost') {
        // MAP 3: Redrock Canyon Outpost (Desert Sunset Mesa)
        scene.background.setHex(0xd98a5f);
        scene.fog.color.setHex(0xd98a5f); scene.fog.density = 0.0046;
        skyMat.uniforms.uSunDir.value.set(-40, 14, -22).normalize();
        skyMat.uniforms.uZenith.value.setRGB(0.16, 0.11, 0.29);
        skyMat.uniforms.uMid.value.setRGB(0.62, 0.28, 0.22);
        skyMat.uniforms.uHorizon.value.setRGB(0.96, 0.61, 0.34);
        skyMat.uniforms.uSunColor.value.setRGB(1.0, 0.82, 0.48);
        skyMat.uniforms.uCloudColor.value.setRGB(0.98, 0.72, 0.52);
        skyMat.uniforms.uStars.value = 0.16; skyMat.uniforms.uAurora.value = 0.0;
        hemiLight.color.setHex(0xfde68a); hemiLight.groundColor.setHex(0x451a03); hemiLight.intensity = 0.88;
        keyLight.color.setHex(0xffcf87); keyLight.intensity = 2.22; keyLight.position.set(-40, 26, -18);
        rimLight.color.setHex(0xc084fc); rimLight.intensity = 0.62;
        renderer.toneMappingExposure = 1.06;

        const desertOuter = new THREE.Mesh(new THREE.PlaneGeometry(460, 460).rotateX(-Math.PI / 2), mats.desertSand);
        desertOuter.position.y = -0.14; desertOuter.receiveShadow = true; arenaGrp.add(desertOuter);
        const fl = new THREE.Mesh(new THREE.PlaneGeometry(43.2, 53.2).rotateX(-Math.PI / 2), mats.sandstoneFloor);
        fl.receiveShadow = true; arenaGrp.add(fl); worldMeshes.push(fl);

        addDecalPlane(0, 0.02, 0, 38, 0.3, mats.timber);
        addSpawnPads(mats.mesaDark, mats.cyan, mats.orange);
        addPerimeterWalls(mats.canyonWall, mats.mesaDark, mats.orange, mats.cyan, mats.glowOrange, mats.glowCyan, mats.glowOrange, mats.glowCyan, false);

        // Twin Elevated Sandstone Mesas at x = +/-6.8 connected by Center Overlook Catwalk Bridge (y = 2.2)
        for (const mx of [-6.8, 6.8]) {
          addBox(mx, 0, 0, 5.4, 2.2, 8.6, mats.canyonWall, true, true, true);
          addBox(mx, 2.08, 0, 5.6, 0.18, 8.8, mats.timber, false, false, false);
          addBox(mx + (mx > 0 ? 2.4 : -2.4), 2.2, 0, 0.55, 1.05, 5.2, mats.mesaDark, true, true, true);
          // Z-axis timber/hazard ramps climbing North & South onto twin mesas
          addRamp(mx, 0, -6.85, 4.0, 2.2, 5.1, 'z', 1, mats.ramp, mats.timber);
          addRamp(mx, 0, 6.85, 4.0, 2.2, 5.1, 'z', -1, mats.ramp, mats.timber);
        }
        // Center Overlook Catwalk Bridge spanning x = -4.1..+4.1 at y = 1.85..2.2 (walkable pass underneath!)
        addBox(0, 1.85, 0, 8.2, 0.35, 4.6, mats.steelDark, true, true, true);
        addBox(0, 2.18, 0, 8.2, 0.08, 4.7, mats.timber, false, false, false);
        for (const sz of [-2.15, 2.15]) addBox(0, 2.2, sz, 4.8, 0.95, 0.45, mats.sandbag, true, true, true);

        // Canyon Floor Sandbag Bunkers & Desert Shipping Containers
        for (const [bx, bz] of [[0, -12.2], [0, 12.2]]) {
          addBox(bx, 0, bz, 3.8, 1.05, 1.15, mats.sandbag, true, true, true);
          addBox(bx, 1.02, bz, 3.9, 0.14, 1.25, mats.timber, false, false, false);
        }
        for (const [cx, cz] of [[-14.2, -11.5], [14.2, -11.5], [-14.2, 11.5], [14.2, 11.5]]) {
          addShippingContainer(cx, cz, 3.2, 2.0, 2.6, mats.desertCrate, cz < 0 ? mats.orange : mats.cyan, mats.timber);
          addBox(cx + (cx > 0 ? -2.8 : 2.8), 0, cz, 2.0, 1.15, 2.0, mats.sandbag, true, true, true);
        }
        // Spawn Fortified Timber & Concrete Barricades (z = +/-17.6)
        for (const [bz, colMat] of [[-17.6, mats.orange], [17.6, mats.cyan]]) {
          addBox(0, 0, bz, 5.0, 1.65, 1.1, mats.mesaDark, true, true, true);
          addBox(0, 1.65, bz, 5.2, 0.25, 1.25, colMat, false, false, false);
        }
        addJumpPad(-16.2, 0, mats.pad, mats.glowOrange, mats.mesaDark, 16.8);
        addJumpPad(16.2, 0, mats.pad, mats.glowOrange, mats.mesaDark, 16.8);

        // Outer Outpost Radar Tower + Solar Array + Redrock Mesa Horizon Cliffs
        addBox(-34, -0.14, -22, 6, 12, 6, mats.mesaDark, false, false, false);
        addBox(-34, 11.86, -22, 7.2, 0.8, 7.2, mats.timber, false, false, false);
        const dishMast = new THREE.Group(); dishMast.position.set(-34, 13.5, -22);
        const dish = new THREE.Mesh(new THREE.ConeGeometry(3.2, 1.8, 16, 1, true), mats.platform);
        dish.rotation.x = Math.PI * 0.35; dishMast.add(dish);
        arenaGrp.add(dishMast);
        mapAnimProps.push({ mesh: dishMast, update: (el) => { dishMast.rotation.y = Math.sin(el * 0.45) * 0.9; } });

        for (let si = 0; si < 4; si++) {
          const sx = 28 + (si % 2) * 7, sz = -20 + Math.floor(si / 2) * 8;
          addBox(sx, 0, sz, 0.5, 1.8, 0.5, mats.steelDark, false, false, false);
          const p = addBox(sx, 1.8, sz, 4.8, 0.16, 3.0, mats.cyan, false, false, false);
          p.rotation.x = 0.38;
        }
        const buttes = new THREE.InstancedMesh(new THREE.CylinderGeometry(12, 20, 32, 7), mats.redRock, 36), bD = new THREE.Object3D();
        for (let i = 0; i < 36; i++) {
          const ang = (i / 36) * Math.PI * 2, rad = 118 + ((i * 29) % 44);
          const scXZ = 0.85 + ((i * 17) % 8) * 0.18, scY = 0.7 + ((i * 13) % 10) * 0.14;
          bD.position.set(Math.cos(ang) * rad, (32 * scY) * 0.44 - 2, Math.sin(ang) * rad);
          bD.rotation.y = i * 0.9; bD.scale.set(scXZ, scY, scXZ); bD.updateMatrix(); buttes.setMatrixAt(i, bD.matrix);
        }
        buttes.instanceMatrix.needsUpdate = true; buttes.computeBoundingSphere(); arenaGrp.add(buttes);
        buildRangeOverlay(2.2, -1.0, mats.orange, mats.desertCrate);
      } else {
        // MAP 4: Frostline Offshore Rig (Arctic Aurora Twilight Sea)
        scene.background.setHex(0x4b7fa3);
        scene.fog.color.setHex(0x5b91b5); scene.fog.density = 0.0052;
        skyMat.uniforms.uSunDir.value.set(28, 18, -36).normalize();
        skyMat.uniforms.uZenith.value.setRGB(0.03, 0.10, 0.22);
        skyMat.uniforms.uMid.value.setRGB(0.11, 0.29, 0.46);
        skyMat.uniforms.uHorizon.value.setRGB(0.54, 0.76, 0.87);
        skyMat.uniforms.uSunColor.value.setRGB(0.68, 0.95, 1.0);
        skyMat.uniforms.uCloudColor.value.setRGB(0.82, 0.94, 1.0);
        skyMat.uniforms.uStars.value = 0.68; skyMat.uniforms.uAurora.value = 0.95;
        hemiLight.color.setHex(0xe0f2fe); hemiLight.groundColor.setHex(0x1e293b); hemiLight.intensity = 0.96;
        keyLight.color.setHex(0xeef8ff); keyLight.intensity = 1.92; keyLight.position.set(28, 36, -24);
        rimLight.color.setHex(0x38bdf8); rimLight.intensity = 0.88;
        renderer.toneMappingExposure = 1.08;

        const ocean = new THREE.Mesh(new THREE.PlaneGeometry(460, 460).rotateX(-Math.PI / 2), mats.arcticOcean);
        ocean.position.y = -2.4; ocean.receiveShadow = true; arenaGrp.add(ocean);
        addBox(0, -2.4, 0, 43.4, 2.35, 53.4, mats.steelDark, false, false, false);
        const fl = new THREE.Mesh(new THREE.PlaneGeometry(43.2, 53.2).rotateX(-Math.PI / 2), mats.frostFloor);
        fl.receiveShadow = true; arenaGrp.add(fl); worldMeshes.push(fl);

        addDecalPlane(0, 0.02, 0, 39.6, 0.3, mats.cyan);
        const hCenter = new THREE.Mesh(new THREE.CylinderGeometry(5.8, 5.8, 0.04, 24), mats.helipad);
        hCenter.position.set(0, 2.41, 0); arenaGrp.add(hCenter);
        addSpawnPads(mats.steelDark, mats.glowCyan, mats.glowOrange);
        addPerimeterWalls(mats.iceWall, mats.steelDark, mats.orange, mats.cyan, mats.glowOrange, mats.glowCyan, mats.glowOrange, mats.glowCyan, true);

        // Central 2-Tier Offshore Helipad & Command Deck (11.6 x 7.6, y = 2.4)
        addBox(0, 0, 0, 11.6, 2.4, 7.6, mats.steel, true, true, true);
        addBox(0, 2.3, 0, 11.85, 0.16, 7.85, mats.snowWhite, false, false, false);
        for (const bx of [-5.2, 0, 5.2]) addBox(bx, 0, 0, 0.7, 2.35, 7.9, mats.steelDark, false, true, false);
        for (const sz of [-3.4, 3.4]) {
          addBox(0, 2.4, sz, 4.4, 1.0, 0.52, mats.iceWall, true, true, true);
          addBox(0, 3.38, sz, 4.55, 0.12, 0.62, sz < 0 ? mats.glowOrange : mats.glowCyan, false, false, false);
        }
        addRamp(-9.3, 0, 0, 7, 2.4, 4.2, 'x', 1, mats.ramp, mats.steel);
        addRamp(9.3, 0, 0, 7, 2.4, 4.2, 'x', -1, mats.ramp, mats.steel);

        // Flanking Polar Research Cryo Bunkers (x = +/-12.5, z = +/-10.8) + Roof Step Crates
        for (const cx of [-12.5, 12.5]) {
          for (const cz of [-10.8, 10.8]) {
            addShippingContainer(cx, cz, 3.4, 1.85, 2.8, mats.arcticCrate, cz < 0 ? mats.orange : mats.cyan, mats.steelDark);
            addBox(cx, 1.85, cz, 3.5, 0.14, 2.9, mats.snowWhite, false, false, false);
            addBox(cx + (cx > 0 ? -2.9 : 2.9), 0, cz, 2.2, 1.05, 2.2, mats.crate, true, true, true);
          }
        }
        // Spawn Thermal Windbreaks (z = +/-17.6)
        for (const [bz, colMat, glowMat] of [[-17.6, mats.orange, mats.glowOrange], [17.6, mats.cyan, mats.glowCyan]]) {
          addBox(0, 0, bz, 5.2, 1.75, 1.15, mats.iceWall, true, true, true);
          addBox(0, 1.75, bz, 5.4, 0.2, 1.25, colMat, false, false, false);
          addBox(0, 1.15, bz + (bz > 0 ? -0.6 : 0.6), 3.6, 0.12, 0.08, glowMat, false, false, false);
        }
        // Diagonal Thermal Jump Pads
        addJumpPad(-15.5, -5.2, mats.pad, mats.glowCyan, mats.steelDark, 16.8);
        addJumpPad(15.5, 5.2, mats.pad, mats.glowCyan, mats.steelDark, 16.8);

        // Outer Offshore Crane Derrick + Flare Stack + Wind Turbine + Floating Icebergs
        addBox(32, -2.4, -14, 10, 16, 10, mats.steelDark, false, false, false);
        addBox(32, 13.6, -14, 1.2, 14, 1.2, mats.orange, false, false, false);
        addBox(26, 26, -14, 14, 1.1, 1.1, mats.orange, false, false, false);
        const rotorGrp = new THREE.Group(); rotorGrp.position.set(-34, 19, 14);
        addBox(-34, -2.4, 14, 5, 21.4, 5, mats.steel, false, false, false);
        for (let b = 0; b < 3; b++) {
          const blade = new THREE.Mesh(new THREE.BoxGeometry(0.45, 7.5, 0.16), mats.snowWhite);
          blade.rotation.z = (b / 3) * Math.PI * 2;
          blade.geometry.translate(0, 3.8, 0);
          rotorGrp.add(blade);
        }
        arenaGrp.add(rotorGrp);
        mapAnimProps.push({ mesh: rotorGrp, update: (el) => { rotorGrp.rotation.z = el * 1.1; } });

        const bergs = new THREE.InstancedMesh(new THREE.ConeGeometry(12, 22, 5), mats.glacialIce, 34), iD = new THREE.Object3D();
        for (let i = 0; i < 34; i++) {
          const ang = (i / 34) * Math.PI * 2, rad = 64 + ((i * 31) % 72);
          const scXZ = 0.75 + ((i * 17) % 9) * 0.18, scY = 0.5 + ((i * 19) % 10) * 0.12;
          iD.position.set(Math.cos(ang) * rad, (22 * scY) * 0.34 - 2.4, Math.sin(ang) * rad);
          iD.rotation.y = i * 1.1; iD.scale.set(scXZ, scY, scXZ); iD.updateMatrix(); bergs.setMatrixAt(i, iD.matrix);
        }
        bergs.instanceMatrix.needsUpdate = true; bergs.computeBoundingSphere(); arenaGrp.add(bergs);
        buildRangeOverlay(2.4, -2.2, mats.orange, mats.arcticCrate);
      }
      if (typeof syncRangeMapUi === 'function') syncRangeMapUi();
    }
    loadArenaMap('proving_grounds', true);

    // --- 4-Map Voting & Live Map-Switching Helpers ---
    let soloPlayerVote = 'proving_grounds';
    let soloBotVote = 'orbital_spire';
    let rangeSelectedMapId = 'proving_grounds';
    let lastRoVoteSig = '';

    function resolveSoloMapId() {
      if (soloPlayerVote === soloBotVote && MAPS[soloPlayerVote]) return soloPlayerVote;
      return MAPS[soloPlayerVote] ? soloPlayerVote : 'proving_grounds';
    }

    function rerollSoloBotVote() {
      const others = MAP_ORDER.filter(id => id !== soloBotVote);
      soloBotVote = others[Math.floor(Math.random() * others.length)] || MAP_ORDER[0];
      renderDuelMapVoteUi();
      renderRoMapVoteUi(true);
    }

    function populateRangeMapSelect() {
      const sel = document.getElementById('range-map-select');
      if (!sel) return;
      sel.textContent = '';
      for (const id of MAP_ORDER) {
        const m = MAPS[id];
        const opt = document.createElement('option');
        opt.value = id;
        opt.textContent = `${m.shortName} · ${m.biome}`;
        sel.appendChild(opt);
      }
      sel.value = MAPS[currentMapId] ? currentMapId : rangeSelectedMapId;
    }

    function syncRangeMapUi() {
      const sel = document.getElementById('range-map-select');
      if (!sel) return;
      if (!sel.options.length) populateRangeMapSelect();
      if (MAPS[currentMapId]) sel.value = currentMapId;
    }

    function renderDuelMapVoteUi() {
      const grid = document.getElementById('duel-map-grid');
      const sum = document.getElementById('map-vote-summary');
      if (!grid) return;
      const winnerId = resolveSoloMapId();
      if (sum) {
        const pName = MAPS[soloPlayerVote]?.shortName || 'Proving Grounds';
        const bName = MAPS[soloBotVote]?.shortName || 'Orbital Reactor';
        const wName = MAPS[winnerId]?.shortName || pName;
        sum.textContent = `You: ${pName} · AI Vote: ${bName} · Selected: ${wName}`;
      }
      grid.textContent = '';
      for (const id of MAP_ORDER) {
        const m = MAPS[id];
        const isMine = soloPlayerVote === id;
        const isBot = soloBotVote === id;
        const isWinner = winnerId === id;
        const card = document.createElement('button');
        card.type = 'button';
        card.className = 'map-vote-card' + (isMine ? ' voted' : '');
        card.style.borderLeft = `3px solid ${m.accent}`;

        const top = document.createElement('div');
        top.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:4px;';
        const nm = document.createElement('span');
        nm.className = 'font-display';
        nm.style.cssText = 'font-size:12.5px;font-weight:700;color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
        nm.textContent = m.shortName;
        const bio = document.createElement('span');
        bio.className = 'font-mono-num';
        bio.style.cssText = `font-size:9px;font-weight:700;color:${m.accent};white-space:nowrap;`;
        bio.textContent = m.biome;
        top.append(nm, bio);

        const desc = document.createElement('div');
        desc.style.cssText = 'font-size:9.5px;color:#94a3b8;line-height:1.25;';
        desc.textContent = m.desc;

        const badges = document.createElement('div');
        badges.style.cssText = 'display:flex;align-items:center;gap:4px;flex-wrap:wrap;margin-top:2px;';
        if (isMine) {
          const b = document.createElement('span');
          b.className = 'map-badge';
          b.style.cssText = 'background:rgba(56,189,248,0.2);color:#7dd3fc;border:1px solid rgba(56,189,248,0.45);';
          b.textContent = 'YOUR VOTE';
          badges.appendChild(b);
        }
        if (isBot) {
          const b = document.createElement('span');
          b.className = 'map-badge';
          b.style.cssText = 'background:rgba(249,115,22,0.18);color:#fdba74;border:1px solid rgba(249,115,22,0.4);';
          b.textContent = 'AI VOTE';
          badges.appendChild(b);
        }
        if (isWinner && !isMine && !isBot) {
          const b = document.createElement('span');
          b.className = 'map-badge';
          b.style.cssText = 'background:rgba(16,185,129,0.2);color:#6ee7b7;';
          b.textContent = 'LEADING';
          badges.appendChild(b);
        }
        if (!badges.childElementCount) {
          const b = document.createElement('span');
          b.className = 'map-badge';
          b.style.cssText = 'background:rgba(148,163,184,0.12);color:#64748b;';
          b.textContent = 'CLICK TO VOTE & PREVIEW';
          badges.appendChild(b);
        }

        card.append(top, desc, badges);
        card.onclick = () => voteMap(id, 'duel');
        grid.appendChild(card);
      }
      const mNameEl = document.getElementById('menu-hub-map-name');
      const mBioEl = document.getElementById('menu-hub-map-biome');
      if (mNameEl) mNameEl.textContent = MAPS[winnerId]?.name || 'Apex Proving Grounds';
      if (mBioEl) {
        mBioEl.textContent = MAPS[winnerId]?.biome || 'Military Day';
        mBioEl.style.color = MAPS[winnerId]?.accent || '#7dd3fc';
      }
    }

    function renderLiveVoteUi() {
      const container = document.getElementById('live-wait-maps');
      if (!container || !liveRoom) return;
      const counts = liveRoom.mapVotes || {};
      const myVote = liveRoom.playerVotes?.[localPlayerId] || liveRoom.selectedMap || 'proving_grounds';
      const leadId = MAPS[liveRoom.selectedMap] ? liveRoom.selectedMap : 'proving_grounds';
      container.textContent = '';
      const lbl = document.createElement('span');
      lbl.style.cssText = 'font-size:10px;font-weight:700;color:#94a3b8;text-transform:uppercase;letter-spacing:0.04em;margin-right:2px;';
      lbl.textContent = 'Vote Map:';
      container.appendChild(lbl);
      for (const id of MAP_ORDER) {
        const m = MAPS[id];
        const vCount = Number(counts[id] || 0);
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'wait-map-btn' + (myVote === id ? ' voted' : '') + (leadId === id ? ' leading' : '');
        btn.textContent = `${m.shortName}${vCount > 0 ? ` (${vCount})` : ''}`;
        btn.title = `${m.name} · ${m.biome}`;
        btn.onclick = () => voteMap(id, 'live');
        container.appendChild(btn);
      }
    }

    function renderRoMapVoteUi(force = false) {
      const box = document.getElementById('ro-map-vote');
      const row = document.getElementById('ro-map-vote-row');
      if (!box || !row) return;
      const isOver = roundState === 'match_over';
      const isLive = gameMode === 'live1v1' || gameMode === 'live2v2';
      if (!isOver || (gameMode !== 'duel' && !isLive)) {
        box.style.display = 'none';
        lastRoVoteSig = '';
        return;
      }
      box.style.display = 'flex';
      const sig = isLive && liveRoom
        ? `live:${liveRoom.selectedMap}:${JSON.stringify(liveRoom.mapVotes || {})}:${liveRoom.playerVotes?.[localPlayerId] || ''}`
        : `duel:${soloPlayerVote}:${soloBotVote}`;
      if (!force && sig === lastRoVoteSig && row.childElementCount === MAP_ORDER.length) return;
      lastRoVoteSig = sig;
      row.textContent = '';
      for (const id of MAP_ORDER) {
        const m = MAPS[id];
        const btn = document.createElement('button');
        btn.type = 'button';
        if (isLive && liveRoom) {
          const myVote = liveRoom.playerVotes?.[localPlayerId] || '';
          const cnt = Number(liveRoom.mapVotes?.[id] || 0);
          const lead = liveRoom.selectedMap === id;
          btn.className = 'wait-map-btn' + (myVote === id ? ' voted' : '') + (lead ? ' leading' : '');
          btn.textContent = `${m.shortName}${cnt > 0 ? ` (${cnt})` : ''}`;
          btn.onclick = () => voteMap(id, 'live');
        } else {
          const isMine = soloPlayerVote === id;
          const isBot = soloBotVote === id;
          btn.className = 'wait-map-btn' + (isMine ? ' voted' : '') + (resolveSoloMapId() === id ? ' leading' : '');
          btn.textContent = `${m.shortName}${isBot ? ' · AI' : ''}`;
          btn.onclick = () => voteMap(id, 'duel');
        }
        row.appendChild(btn);
      }
    }

    function voteMap(mapId, source = 'duel') {
      if (!MAPS[mapId]) return;
      if (source === 'live' && (gameMode === 'live1v1' || gameMode === 'live2v2') && liveRoom) {
        sendMpRaw({ type: 'vote_map', mapId });
      } else {
        soloPlayerVote = mapId;
        if (screen === 'home') loadArenaMap(mapId);
        renderDuelMapVoteUi();
        renderRoMapVoteUi(true);
      }
    }

    // --- Neutral 15-Part R15 Avatar Rig (Beveled R15 Blocks + Lathe Head + Articulated Gait) ---
    function createBeveledBlockGeo(w, h, d, bevel = 0.018) {
      const b = Math.min(bevel, w * 0.24, h * 0.24, d * 0.24);
      const iw = Math.max(0.004, w - b * 2), ih = Math.max(0.004, h - b * 2);
      const hw = iw * 0.5, hh = ih * 0.5, r = Math.min(b * 0.45, hw * 0.38, hh * 0.38);
      const sh = new THREE.Shape();
      sh.moveTo(-hw + r, -hh); sh.lineTo(hw - r, -hh); sh.quadraticCurveTo(hw, -hh, hw, -hh + r);
      sh.lineTo(hw, hh - r); sh.quadraticCurveTo(hw, hh, hw - r, hh);
      sh.lineTo(-hw + r, hh); sh.quadraticCurveTo(-hw, hh, -hw, hh - r);
      sh.lineTo(-hw, -hh + r); sh.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
      const depth = Math.max(0.004, d - b * 2);
      const geo = new THREE.ExtrudeGeometry(sh, { depth, bevelEnabled: true, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 4 });
      geo.translate(0, 0, -depth * 0.5);
      geo.computeVertexNormals();
      return geo;
    }

    function createR15HeadGeo(radius = 0.148, height = 0.3, fillet = 0.046) {
      const pts = [], halfH = height * 0.5, f = Math.min(fillet, radius * 0.6, halfH * 0.55), steps = 6;
      pts.push(new THREE.Vector2(0, -halfH), new THREE.Vector2(radius - f, -halfH));
      for (let i = 1; i <= steps; i++) {
        const a = -Math.PI * 0.5 + (i / steps) * (Math.PI * 0.5);
        pts.push(new THREE.Vector2(radius - f + Math.cos(a) * f, -halfH + f + Math.sin(a) * f));
      }
      pts.push(new THREE.Vector2(radius, halfH - f));
      for (let i = 1; i <= steps; i++) {
        const a = (i / steps) * (Math.PI * 0.5);
        pts.push(new THREE.Vector2(radius - f + Math.cos(a) * f, halfH - f + Math.sin(a) * f));
      }
      pts.push(new THREE.Vector2(0, halfH));
      const geo = new THREE.LatheGeometry(pts, 24);
      geo.computeVertexNormals();
      return geo;
    }

    function createProfileGeo(pts, thickness, bevel = 0.004, holes = null) {
      const b = Math.min(bevel, thickness * 0.28);
      const shape = new THREE.Shape();
      shape.moveTo(pts[0][0], pts[0][1]);
      for (let i = 1; i < pts.length; i++) shape.lineTo(pts[i][0], pts[i][1]);
      shape.closePath();
      if (holes) {
        for (let hi = 0; hi < holes.length; hi++) {
          const hPts = holes[hi], hole = new THREE.Path();
          hole.moveTo(hPts[0][0], hPts[0][1]);
          for (let j = 1; j < hPts.length; j++) hole.lineTo(hPts[j][0], hPts[j][1]);
          hole.closePath();
          shape.holes.push(hole);
        }
      }
      const depth = Math.max(0.003, thickness - b * 2);
      const geo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: b > 0.0005, bevelThickness: b, bevelSize: b, bevelSegments: 2, curveSegments: 4 });
      geo.rotateY(-Math.PI / 2);
      geo.translate(depth * 0.5, 0, 0);
      geo.computeVertexNormals();
      return geo;
    }

    const _ikXAxis = new THREE.Vector3(1, 0, 0), _ikToT = new THREE.Vector3(), _ikU = new THREE.Vector3();
    const _ikBnd = new THREE.Vector3(), _ikD1 = new THREE.Vector3(), _ikXs = new THREE.Vector3(), _ikYs = new THREE.Vector3(), _ikZs = new THREE.Vector3();
    const _ikM4 = new THREE.Matrix4(), _ikElbQ = new THREE.Quaternion();
    const _rShP = new THREE.Vector3(-0.295, 0.34, 0), _lShP = new THREE.Vector3(0.295, 0.34, 0);
    const _rPole = new THREE.Vector3(-0.75, -0.55, -0.55), _lPole = new THREE.Vector3(0.75, -0.55, -0.55);
    const _wpTPos = new THREE.Vector3(), _wpTEul = new THREE.Euler(0, 0, 0, 'YXZ'), _wpTQ = new THREE.Quaternion();
    const _rHQ = new THREE.Quaternion(), _lHQ = new THREE.Quaternion(), _lHLoc = new THREE.Vector3(), _lHGoal = new THREE.Vector3(), _lHTgt = new THREE.Vector3();

    function solveArmIK(sh, el, shP, tgtP, pole, L1, L2, outQ) {
      _ikToT.subVectors(tgtP, shP);
      const raw = _ikToT.length(), d = THREE.MathUtils.clamp(raw, Math.abs(L1 - L2) + 0.025, L1 + L2 - 0.004);
      if (raw > 1e-5) _ikU.copy(_ikToT).divideScalar(raw); else _ikU.set(0, -1, 0);
      const cA = THREE.MathUtils.clamp((L1*L1 + d*d - L2*L2) / (2*L1*d), -1, 1);
      const cB = THREE.MathUtils.clamp((L2*L2 + d*d - L1*L1) / (2*L2*d), -1, 1);
      const aA = Math.acos(cA), aB = Math.acos(cB);
      _ikBnd.copy(pole).addScaledVector(_ikU, -pole.dot(_ikU));
      if (_ikBnd.lengthSq() < 1e-6) _ikBnd.set(0, -1, -1).addScaledVector(_ikU, _ikU.y + _ikU.z);
      _ikBnd.normalize();
      _ikD1.copy(_ikU).multiplyScalar(cA).addScaledVector(_ikBnd, Math.sin(aA)).normalize();
      _ikYs.copy(_ikD1).negate();
      _ikXs.crossVectors(_ikU, _ikBnd);
      if (_ikXs.lengthSq() < 1e-6) _ikXs.set(1, 0, 0); else _ikXs.normalize();
      _ikZs.crossVectors(_ikXs, _ikYs).normalize();
      sh.quaternion.setFromRotationMatrix(_ikM4.makeBasis(_ikXs, _ikYs, _ikZs));
      const ex = -(aA + aB);
      el.rotation.set(ex, 0, 0);
      if (outQ) outQ.copy(sh.quaternion).multiply(_ikElbQ.setFromAxisAngle(_ikXAxis, ex));
    }

    function createRig(team) {
      const isAlpha = team === 'alpha', isBravo = team === 'bravo', isP = team === 'player' || isAlpha, root = new THREE.Group();
      const skin = new THREE.MeshStandardMaterial({ color: isP ? 0xd8d5ce : 0xc6c1b7, roughness: 0.64, metalness: 0.04 });
      const shirt = new THREE.MeshStandardMaterial({ color: isAlpha ? 0x0369a1 : isBravo ? 0xc2410c : isP ? 0x64748b : 0x3f3f46, roughness: 0.78, metalness: 0.05 });
      const pants = new THREE.MeshStandardMaterial({ color: isAlpha ? 0x1e293b : isBravo ? 0x27272a : isP ? 0x334155 : 0x27272a, roughness: 0.84, metalness: 0.04 });
      const shoe = new THREE.MeshStandardMaterial({ color: isP ? 0x1e293b : 0x18181b, roughness: 0.72, metalness: 0.08 });
      const soleMat = new THREE.MeshStandardMaterial({ color: isAlpha ? 0x38bdf8 : isBravo ? 0xfb923c : isP ? 0x94a3b8 : 0x71717a, roughness: 0.85, metalness: 0.05 });
      const jointMat = new THREE.MeshStandardMaterial({ color: 0x1f2937, roughness: 0.9, metalness: 0.05 });
      const faceMat = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.45, metalness: 0.05, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
      const gMat = new THREE.MeshStandardMaterial({ color: 0x172030, roughness: 0.34, metalness: 0.84 });
      const gSteel = new THREE.MeshStandardMaterial({ color: 0x334155, roughness: 0.26, metalness: 0.88 });
      const gAlloy = new THREE.MeshStandardMaterial({ color: 0x94a3b8, roughness: 0.2, metalness: 0.92 });
      const gPoly = new THREE.MeshStandardMaterial({ color: 0x1e293b, roughness: 0.72, metalness: 0.14 });
      const gWood = new THREE.MeshStandardMaterial({ color: 0x6b3e26, roughness: 0.56, metalness: 0.05 });
      const gBrass = new THREE.MeshStandardMaterial({ color: 0xd9a441, roughness: 0.22, metalness: 0.92 });
      const gShell = new THREE.MeshStandardMaterial({ color: 0xb91c1c, roughness: 0.52, metalness: 0.08 });
      const gaMat = new THREE.MeshStandardMaterial({ color: 0x64748b, roughness: 0.35, metalness: 0.45 });
      const hitMeshes = [];
      const reg = (m, part) => { m.castShadow = true; m.receiveShadow = true; m.userData = { hitboxType: part, team }; hitMeshes.push(m); return m; };

      const shadowMat = new THREE.MeshBasicMaterial({ color:0x020617, transparent:true, opacity:0.36, depthWrite:false });
      const shadow = new THREE.Mesh(new THREE.CircleGeometry(0.46, 20).rotateX(-Math.PI/2), shadowMat);
      shadow.position.y = 0.02; root.add(shadow);

      // 1. LowerTorso
      const pelvis = new THREE.Group(); pelvis.position.set(0, 0.88, 0); root.add(pelvis);
      const lt = reg(new THREE.Mesh(createBeveledBlockGeo(0.43, 0.16, 0.23, 0.018), pants), 'body');
      lt.position.set(0, 0.015, 0); pelvis.add(lt);
      const wt = reg(new THREE.Mesh(createBeveledBlockGeo(0.438, 0.032, 0.238, 0.008), shoe), 'body');
      wt.position.set(0, 0.082, 0); pelvis.add(wt);

      // 2. UpperTorso
      const torso = new THREE.Group(); torso.position.set(0, 0.095, 0); pelvis.add(torso);
      const ut = reg(new THREE.Mesh(createBeveledBlockGeo(0.44, 0.39, 0.245, 0.022), shirt), 'body');
      ut.position.set(0, 0.2, 0); torso.add(ut);
      const col = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.082, 0.092, 0.024, 16), shoe), 'body');
      col.position.set(0, 0.396, 0); torso.add(col);
      const nk = reg(new THREE.Mesh(new THREE.CylinderGeometry(0.058, 0.064, 0.075, 14), skin), 'body');
      nk.position.set(0, 0.425, 0); torso.add(nk);

      // 3. Head + minimal neutral R15 face
      const head = new THREE.Group(); head.position.set(0, 0.44, 0); torso.add(head);
      const hm = reg(new THREE.Mesh(createR15HeadGeo(0.148, 0.3, 0.046), skin), 'head');
      hm.scale.set(1.02, 1, 0.96); hm.position.set(0, 0.175, 0); head.add(hm);
      for (const s of [-1, 1]) {
        const eye = new THREE.Mesh(new THREE.CapsuleGeometry(0.011, 0.016, 4, 8), faceMat);
        eye.scale.set(1, 1, 0.45); eye.position.set(s * 0.044, 0.19, 0.139); eye.rotation.y = s * 0.26; head.add(eye);
      }
      const mouth = new THREE.Mesh(new THREE.CapsuleGeometry(0.0055, 0.036, 4, 8), faceMat);
      mouth.rotation.z = Math.PI / 2; mouth.scale.set(1, 1, 0.45); mouth.position.set(0, 0.122, 0.141); head.add(mouth);

      // 4-9. Arms (UpperArm L1=0.235 -> LowerArm -> HandSocket L2=0.265)
      const arm = (side) => {
        const sh = new THREE.Group(); sh.position.set(side * 0.295, 0.34, 0); torso.add(sh);
        sh.add(new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), jointMat));
        const ua = reg(new THREE.Mesh(createBeveledBlockGeo(0.136, 0.24, 0.14, 0.018), shirt), 'body');
        ua.position.set(0, -0.11, 0); sh.add(ua);
        const el = new THREE.Group(); el.position.set(0, -0.235, 0); sh.add(el);
        el.add(new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), jointMat));
        const fa = reg(new THREE.Mesh(createBeveledBlockGeo(0.13, 0.215, 0.134, 0.016), shirt), 'body');
        fa.position.set(0, -0.1075, 0); el.add(fa);
        const cf = reg(new THREE.Mesh(createBeveledBlockGeo(0.134, 0.022, 0.138, 0.006), shoe), 'body');
        cf.position.set(0, -0.205, 0); el.add(cf);
        const hd = reg(new THREE.Mesh(createBeveledBlockGeo(0.12, 0.105, 0.122, 0.016), skin), 'body');
        hd.position.set(0, -0.265, 0); el.add(hd);
        const hs = new THREE.Group(); hs.position.set(0, -0.265, 0); el.add(hs);
        return { sh, el, hs };
      };
      const leftArm = arm(1), rightArm = arm(-1);

      const weaponPivot = new THREE.Group();
      rightArm.hs.add(weaponPivot);
      const gunOffset = new THREE.Group(); gunOffset.position.set(0, 0.075, 0.02); weaponPivot.add(gunOffset);

      const wStock = new THREE.Mesh(createProfileGeo([[-0.29,-0.025],[-0.11,-0.01],[-0.11,0.032],[-0.29,0.042],[-0.29,-0.085],[-0.255,-0.085],[-0.17,-0.035]], 0.048, 0.004), gMat); gunOffset.add(wStock);
      const wBody = new THREE.Mesh(createProfileGeo([[-0.11,-0.042],[0.27,-0.034],[0.28,0.046],[-0.11,0.048]], 0.062, 0.005), gMat); gunOffset.add(wBody);
      const wTrim = new THREE.Mesh(new THREE.BoxGeometry(0.068,0.022,0.26), gaMat); wTrim.position.set(0,0.025,0.14); gunOffset.add(wTrim);
      const wRail = new THREE.Mesh(new THREE.BoxGeometry(0.034,0.012,0.34), gSteel); wRail.position.set(0,0.054,0.08); gunOffset.add(wRail);
      const wGrip = new THREE.Mesh(createProfileGeo([[-0.085,-0.038],[-0.03,-0.038],[-0.065,-0.148],[-0.118,-0.142]], 0.044, 0.004), gPoly); gunOffset.add(wGrip);
      const wTrig = new THREE.Mesh(createProfileGeo([[-0.028,-0.038],[0.035,-0.038],[0.032,-0.072],[-0.028,-0.072]], 0.016, 0.002, [[[-0.016,-0.044],[0.022,-0.044],[0.02,-0.064],[-0.016,-0.064]]]), gSteel); gunOffset.add(wTrig);
      const wBar = new THREE.Mesh(new THREE.CylinderGeometry(0.017,0.022,0.36,12).rotateX(Math.PI/2), gSteel); wBar.position.set(0,0.028,0.44); gunOffset.add(wBar);
      const compMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.024,0.022,0.085,10).rotateX(Math.PI/2), gAlloy); compMesh.position.set(0,0.028,0.62); compMesh.visible = false; gunOffset.add(compMesh);
      const supMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.028,0.028,0.16,12).rotateX(Math.PI/2), gPoly); supMesh.position.set(0,0.028,0.64); supMesh.visible = false; gunOffset.add(supMesh);
      const scopeMesh = new THREE.Mesh(new THREE.CylinderGeometry(0.022,0.025,0.16,12).rotateX(Math.PI/2), gSteel); scopeMesh.position.set(0,0.084,0.08); gunOffset.add(scopeMesh);
      const worldMag = new THREE.Mesh(createProfileGeo([[0.09,0.07],[0.155,0.07],[0.178,-0.065],[0.118,-0.078]], 0.038, 0.003), gaMat); worldMag.position.set(0,-0.095,0.0); gunOffset.add(worldMag);
      const alienRigGroup = new THREE.Group(); alienRigGroup.visible = false;
      const alGlowMat = new THREE.MeshBasicMaterial({ color: 0x39ff9a });
      const alChitinMat = new THREE.MeshStandardMaterial({ color: 0x06241a, roughness: 0.3, metalness: 0.78 });
      for (const sd of [-1, 1]) {
        const prong = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
          new THREE.Vector3(sd*0.038, 0.02, 0.06),
          new THREE.Vector3(sd*0.048, 0.034, 0.28),
          new THREE.Vector3(sd*0.022, 0.028, 0.52)
        ]), 14, 0.011, 6, false), alChitinMat);
        const vein = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([
          new THREE.Vector3(sd*0.042, 0.018, 0.02),
          new THREE.Vector3(sd*0.044, 0.034, 0.26),
          new THREE.Vector3(sd*0.025, 0.028, 0.48)
        ]), 12, 0.004, 5, false), alGlowMat);
        alienRigGroup.add(prong, vein);
      }
      const alHalo = new THREE.Mesh(new THREE.TorusGeometry(0.046, 0.0045, 6, 18), alGlowMat); alHalo.position.set(0, 0.028, 0.48);
      const alCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.024, 0), alGlowMat); alCore.position.set(0, 0.035, 0.14);
      alienRigGroup.add(alHalo, alCore);
      gunOffset.add(alienRigGroup);
      const muzzlePoint = new THREE.Object3D(); muzzlePoint.position.set(0,0.028,0.65); gunOffset.add(muzzlePoint);

      // 10-15. Legs (UpperLeg -> LowerLeg -> Foot)
      const leg = (side) => {
        const hp = new THREE.Group(); hp.position.set(side * 0.112, -0.04, 0); pelvis.add(hp);
        hp.add(new THREE.Mesh(new THREE.SphereGeometry(0.068, 10, 8), jointMat));
        const ul = reg(new THREE.Mesh(createBeveledBlockGeo(0.205, 0.38, 0.215, 0.018), pants), 'body');
        ul.position.set(0, -0.18, 0); hp.add(ul);
        const kn = new THREE.Group(); kn.position.set(0, -0.37, 0); hp.add(kn);
        kn.add(new THREE.Mesh(new THREE.SphereGeometry(0.064, 10, 8), jointMat));
        const ll = reg(new THREE.Mesh(createBeveledBlockGeo(0.198, 0.33, 0.208, 0.018), pants), 'body');
        ll.position.set(0, -0.165, 0); kn.add(ll);
        const ak = new THREE.Group(); ak.position.set(0, -0.33, 0); kn.add(ak);
        ak.add(new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), jointMat));
        const ft = reg(new THREE.Mesh(createBeveledBlockGeo(0.198, 0.115, 0.24, 0.016), shoe), 'body');
        ft.position.set(0, -0.068, 0.016); ak.add(ft);
        const sl = reg(new THREE.Mesh(createBeveledBlockGeo(0.202, 0.026, 0.246, 0.008), soleMat), 'body');
        sl.position.set(0, -0.127, 0.016); ak.add(sl);
        return { hp, kn, ak };
      };
      const leftLeg = leg(1), rightLeg = leg(-1);

      let activeW = 'rifle';
      const rigOut = {
        root, pelvis, torso, head, leftArm, rightArm, weaponPivot, activeW, worldMag, muzzlePoint, leftLeg, rightLeg, hitMeshes, shadow, shadowMat, applyLoadout: null, setHitFlash: null, setHitboxMeta: null, dispose: null,
        mem: { phase:0, runB:0, airB:0, slideB:0, relB:0, walkB:0, lean:0, jumpArcT:0 },
      };

      const applyLoadout = (ld) => {
        const w = ld.weapon;
        rigOut.activeW = w;
        worldMag.scale.set(1,1,1); wStock.scale.set(1,1,1);
        let bZ = 0.44, bSY = 1.0;
        if (w === 'rifle' || w === 'ak74') { wStock.visible=true; wBody.scale.set(1,1,1); wBar.scale.set(1,1,1); bZ=0.44; bSY=1.0; worldMag.visible=true; }
        else if (w === 'smg' || w === 'cryo_smg') { wStock.visible=true; wStock.scale.set(0.85,0.85,0.72); wBody.scale.set(0.84,0.85,0.72); wBar.scale.set(0.8,0.48,0.8); bZ=0.3; bSY=0.48; worldMag.visible=true; worldMag.scale.set(w==='cryo_smg'?1.1:0.8, w==='cryo_smg'?0.75:1.15, w==='cryo_smg'?1.4:0.72); }
        else if (w === 'p90') { wStock.visible=true; wStock.scale.set(0.9,0.92,0.75); wBody.scale.set(0.88,1.02,0.82); wBar.scale.set(0.82,0.42,0.82); bZ=0.31; bSY=0.42; worldMag.visible=false; }
        else if (w === 'shotgun' || w === 'autoshotgun') { wStock.visible=true; wBody.scale.set(1.2,1.1,0.95); wBar.scale.set(1.3,0.95,1.3); bZ=0.42; bSY=0.95; worldMag.visible=false; }
        else if (w === 'burst' || w === 'famas' || w === 'arc_burst') { wStock.visible=true; wBody.scale.set(0.94,0.98,1.04); wBar.scale.set(0.92,1.15,0.92); bZ=0.48; bSY=1.15; worldMag.visible=true; }
        else if (w === 'plasma') { wStock.visible=true; wBody.scale.set(1.06,1.08,1.05); wBar.scale.set(1.12,1.05,1.12); bZ=0.46; bSY=1.05; worldMag.visible=true; }
        else if (w === 'lmg') { wStock.visible=true; wBody.scale.set(1.35,1.18,1.15); wBar.scale.set(1.25,1.25,1.25); bZ=0.52; bSY=1.25; worldMag.visible=true; worldMag.scale.set(2.3,0.95,1.5); }
        else if (w === 'minigun') { wStock.visible=false; wBody.scale.set(1.65,1.45,1.35); wBar.scale.set(2.2,1.55,2.2); bZ=0.60; bSY=1.55; worldMag.visible=true; worldMag.scale.set(2.8,1.15,2.1); }
        else if (w === 'sniper' || w === 'gauss' || w === 'dmr') { wStock.visible=true; wBody.scale.set(w==='gauss'?1.12:0.95, w==='gauss'?1.08:1, w==='dmr'?1.12:1.25); wBar.scale.set(w==='gauss'?1.15:0.85, w==='dmr'?1.35:1.6, w==='gauss'?1.15:0.85); bZ=w==='dmr'?0.54:0.62; bSY=w==='dmr'?1.35:1.6; worldMag.visible=true; }
        else if (w === 'revolver' || w === 'deagle' || w === 'flak_pistol') { wStock.visible=false; wBody.scale.set(w==='flak_pistol'?0.92:0.78,0.88,0.52); wBar.scale.set(w==='flak_pistol'?1.2:0.9,0.48,0.9); bZ=0.27; bSY=0.48; worldMag.visible=true; worldMag.scale.set(w==='deagle'?0.72:1.15, w==='deagle'?0.95:0.42, 0.85); }
        else if (w === 'autopistol' || w === 'burst_pistol') { wStock.visible=false; wBody.scale.set(0.76,0.82,0.56); wBar.scale.set(0.78,0.38,0.78); bZ=0.25; bSY=0.38; worldMag.visible=true; worldMag.scale.set(0.65,1.08,0.65); }
        else if (w === 'sawnoff') { wStock.visible=false; wBody.scale.set(1.08,0.92,0.58); wBar.scale.set(1.38,0.58,1.05); bZ=0.3; bSY=0.58; worldMag.visible=false; }
        else { wStock.visible=false; wBody.scale.set(0.7,0.78,0.5); wBar.scale.set(0.75,0.35,0.75); bZ=0.24; bSY=0.35; worldMag.visible=false; }

        const isSci = SCIFI_IDS.has(w);
        gMat.color.setHex(isSci ? 0x06291c : 0x172030);
        gSteel.color.setHex(isSci ? 0x0d4f38 : 0x334155);
        gaMat.color.setHex(isSci ? 0x39ff9a : SKINS[ld.skin].primary);
        gaMat.emissive.setHex(isSci ? 0x00e68a : 0x000000);
        gaMat.emissiveIntensity = isSci ? 1.25 : 0;
        wRail.visible = !isSci; wTrim.visible = !isSci;
        alienRigGroup.visible = isSci;
        if (isSci) {
          const alS = (w === 'plasma_pistol' || w === 'flak_pistol') ? 0.56 : w === 'cryo_smg' ? 0.72 : w === 'gauss' ? 1.24 : 1.0;
          alienRigGroup.scale.set(alS, alS, w === 'gauss' ? 1.38 : alS);
        }
        const br = BARRELS[ld.barrel], mg = MAG_STOCKS[ld.magStock], st = STOCKS[ld.stock];
        const nSY = bSY * br.lenScale, dLen = 0.36 * (nSY - bSY);
        wBar.scale.y = nSY; wBar.position.z = bZ + dLen * 0.5;
        const tipZ = bZ + 0.18 * nSY + dLen * 0.5;
        compMesh.visible = br.hasComp; compMesh.position.z = tipZ + 0.03;
        supMesh.visible = br.sup; supMesh.position.z = tipZ + 0.08;
        muzzlePoint.position.z = tipZ + (br.sup ? 0.16 : br.hasComp ? 0.07 : 0.02);

        scopeMesh.visible = ld.optic !== 'iron';
        if (ld.optic === 'precision') scopeMesh.scale.set(1.1,1.1,1.55);
        else if (ld.optic === 'cqb_dot') scopeMesh.scale.set(0.8,0.8,0.52);
        else scopeMesh.scale.set(1,1,0.95);

        worldMag.scale.y *= mg.magScale;
        const isSec = WEAPON_SPECS[w]?.wSlot === 'secondary';
        if (!isSec) {
          wStock.visible = st.showStock;
          if (st.showStock) wStock.scale.z *= st.stockScale;
        }
      };

      const setHitFlash = (intensity, isHead = false) => {
        const k = THREE.MathUtils.clamp(intensity, 0, 1);
        const col = isHead ? 0xfbbf24 : 0xffffff;
        [skin, shirt, pants, shoe].forEach((mt) => { mt.emissive.setHex(k > 0.01 ? col : 0x000000); mt.emissiveIntensity = k * (isHead ? 1.45 : 1.25); });
      };

      const setHitboxMeta = (teamTag, playerId = null) => {
        for (const hm of hitMeshes) { hm.userData.team = teamTag; hm.userData.remotePlayerId = playerId; }
      };

      const dispose = () => {
        root.traverse((obj) => {
          if (obj.isMesh) {
            obj.geometry?.dispose?.();
            if (Array.isArray(obj.material)) obj.material.forEach(m => m?.dispose?.());
            else obj.material?.dispose?.();
          }
        });
      };

      rigOut.applyLoadout = applyLoadout;
      rigOut.setHitFlash = setHitFlash;
      rigOut.setHitboxMeta = setHitboxMeta;
      rigOut.dispose = dispose;
      return rigOut;
    }

    function animateRig(rig, inp) {
      const m = rig.mem, d = 1 - Math.exp(-16 * inp.dt);
      const isAir = !inp.grounded || inp.state === 'jump';
      const isMov = inp.speed > 0.35 || inp.state === 'walk' || inp.state === 'run';
      const isRun = (inp.sprinting && isMov) || inp.state === 'run';
      m.airB = THREE.MathUtils.lerp(m.airB, isAir ? 1 : 0, d);
      m.slideB = THREE.MathUtils.lerp(m.slideB, inp.sliding ? 1 : 0, d);
      m.runB = THREE.MathUtils.lerp(m.runB, isRun && !isAir && !inp.sliding ? 1 : 0, d);
      m.walkB = THREE.MathUtils.lerp(m.walkB, isMov && !isRun && !isAir && !inp.sliding ? 1 : 0, d);
      m.relB = THREE.MathUtils.lerp(m.relB, inp.reloading || inp.state === 'reload' ? 1 : 0, d);

      // Foot-speed matched stride frequency to eliminate gliding
      const effSpd = isMov ? Math.max(inp.speed, isRun ? 10.8 : 6.8) : 0;
      const freq = isMov ? (effSpd / 1.52) * Math.PI * 2 : 2.0;
      const dirSign = inp.fwdDir < -0.2 ? -1 : 1;
      m.phase += inp.dt * freq * dirSign;

      const s = Math.sin(m.phase), c = Math.cos(m.phase), moveB = Math.max(m.walkB, m.runB);
      const amp = THREE.MathUtils.lerp(0.68, 1.05, m.runB) * moveB;

      let bounceOff = 0, effVy = inp.vy, landSquash = inp.dip;
      if (inp.previewBounce) {
        m.jumpArcT = (m.jumpArcT + inp.dt) % 1.15;
        const jt = m.jumpArcT;
        if (jt < 0.14) { landSquash = Math.sin((jt/0.14)*Math.PI)*0.85; effVy = 0; }
        else if (jt < 0.92) { const at = (jt-0.14)/0.78; bounceOff = 4*at*(1-at)*1.45; effVy = (1-2*at)*10.5; }
        else { landSquash = Math.sin(((jt-0.92)/0.23)*Math.PI)*0.95; effVy = 0; }
      } else m.jumpArcT = 0;

      const walkBob = -Math.abs(c)*0.055*m.walkB, runBob = -Math.abs(c)*0.095*m.runB;
      const idleBr = Math.sin(inp.time*2.2)*0.012*(1-moveB);
      rig.pelvis.position.y = 0.88 + bounceOff + walkBob + runBob + idleBr - m.slideB*0.38 - landSquash*0.24;

      const hipTw = s*(0.09*m.walkB + 0.16*m.runB);
      const hipRl = c*(0.045*m.walkB + 0.08*m.runB) + inp.strDir*0.08*moveB;
      rig.pelvis.rotation.y = hipTw*(1-m.airB);
      rig.pelvis.rotation.z = hipRl*(1-m.airB);
      rig.pelvis.rotation.x = inp.djFlip > 0 ? inp.djFlip * Math.PI * 2 : 0;

      const fwdW = THREE.MathUtils.clamp(Math.abs(inp.fwdDir) + (Math.abs(inp.strDir)<0.2?1:0), 0.35, 1);
      const lhw = -s*amp*fwdW, rhw = s*amp*fwdW;
      const lkw = Math.max(0,-c)*(0.85*m.walkB+1.38*m.runB) + Math.max(0,s)*0.24*m.runB + landSquash*1.05;
      const rkw = Math.max(0,c)*(0.85*m.walkB+1.38*m.runB) + Math.max(0,-s)*0.24*m.runB + landSquash*1.05;
      const law = s*(0.34*m.walkB+0.48*m.runB), raw = -s*(0.34*m.walkB+0.48*m.runB);
      const strSt = s*0.36*Math.abs(inp.strDir)*moveB;

      let jlh=-0.75, jrh=-0.35, jlk=1.25, jrk=0.72, jla=0.25, jra=0.35;
      if (effVy > 4.5) {
        const lt = THREE.MathUtils.clamp((effVy-4.5)/6.5, 0, 1);
        jlh = THREE.MathUtils.lerp(-0.85,-1.24,lt); jlk = THREE.MathUtils.lerp(1.3,1.72,lt);
        jrh = THREE.MathUtils.lerp(-0.3,0.44,lt); jrk = THREE.MathUtils.lerp(0.65,0.14,lt);
        jla = 0.35; jra = 0.48;
      } else if (effVy > -2.5) {
        jlh = -0.84; jlk = 1.42; jrh = -0.52; jrk = 1.04; jla = 0.28; jra = 0.32;
      } else {
        const ft = THREE.MathUtils.clamp((-effVy-2.5)/10, 0, 1);
        jlh = THREE.MathUtils.lerp(-0.75,-0.34,ft); jlk = THREE.MathUtils.lerp(1.25,0.42,ft);
        jrh = THREE.MathUtils.lerp(-0.42,0.16,ft); jrk = THREE.MathUtils.lerp(0.95,0.26,ft);
        jla = -0.22*ft; jra = -0.26*ft;
      }

      let lhx = THREE.MathUtils.lerp(lhw, jlh, m.airB), rhx = THREE.MathUtils.lerp(rhw, jrh, m.airB);
      let lkx = THREE.MathUtils.lerp(lkw, jlk, m.airB), rkx = THREE.MathUtils.lerp(rkw, jrk, m.airB);
      if (m.slideB > 0.01) {
        lhx = THREE.MathUtils.lerp(lhx, -1.05, m.slideB); lkx = THREE.MathUtils.lerp(lkx, 0.2, m.slideB);
        rhx = THREE.MathUtils.lerp(rhx, -0.35, m.slideB); rkx = THREE.MathUtils.lerp(rkx, 1.35, m.slideB);
      }
      rig.leftLeg.hp.rotation.set(lhx, 0, 0.05*(1-moveB)+strSt);
      rig.rightLeg.hp.rotation.set(rhx, 0, -0.05*(1-moveB)-strSt);
      rig.leftLeg.kn.rotation.x = lkx; rig.rightLeg.kn.rotation.x = rkx;
      rig.leftLeg.ak.rotation.x = THREE.MathUtils.lerp(law, jla, m.airB);
      rig.rightLeg.ak.rotation.x = THREE.MathUtils.lerp(raw, jra, m.airB);

      const jLean = effVy>3 ? -0.1 : effVy<-3 ? 0.16 : 0.06;
      const tl = m.runB*0.24 + m.walkB*0.07 + m.airB*jLean - m.slideB*0.32 + landSquash*0.26;
      m.lean = THREE.MathUtils.lerp(m.lean, tl, d);
      const tTw = -hipTw*0.65, flinch = inp.hitFlinch || 0, stanceYaw = -0.22*(1-m.runB);
      rig.torso.rotation.set(m.lean - inp.shoot*0.08 - flinch*0.28, tTw + stanceYaw + flinch*0.14, -hipRl*0.55);
      rig.head.rotation.set(THREE.MathUtils.clamp(-inp.pitch*0.65,-0.55,0.55) - m.lean*0.6 + inp.shoot*0.05 - flinch*0.34, -tTw*0.7 - stanceYaw, 0);

      let wpx = -0.075, wpy = 0.215 - inp.shoot*0.01, wpz = 0.175 - inp.shoot*0.038;
      let wrx = -inp.pitch*0.72 - m.lean*0.7 - inp.shoot*0.11, wry = 0.22*(1-m.runB), wrz = 0;

      if (m.runB > 0.01) {
        wpx = THREE.MathUtils.lerp(wpx, 0.015, m.runB); wpy = THREE.MathUtils.lerp(wpy, 0.185+Math.abs(s)*0.028, m.runB); wpz = THREE.MathUtils.lerp(wpz, 0.19, m.runB);
        wrx = THREE.MathUtils.lerp(wrx, 0.18+s*0.06*m.runB, m.runB); wry = THREE.MathUtils.lerp(wry, 0.78, m.runB); wrz = THREE.MathUtils.lerp(wrz, -0.22, m.runB);
      }
      if (m.airB > 0.01) { wpy += (effVy>2?-0.14:0.1)*0.05*m.airB; }
      if (m.walkB > 0.01) { wpy += Math.abs(s)*0.014*m.walkB; wrz += c*0.022*m.walkB; }

      if (rig.activeW === 'pistol' || rig.activeW === 'usp' || rig.activeW === 'revolver' || rig.activeW === 'deagle' || rig.activeW === 'plasma_pistol') _lHLoc.set(0.01, -0.015, -0.005);
      else if (rig.activeW === 'smg' || rig.activeW === 'p90' || rig.activeW === 'cryo_smg' || rig.activeW === 'autopistol' || rig.activeW === 'burst_pistol' || rig.activeW === 'sawnoff' || rig.activeW === 'flak_pistol') _lHLoc.set(0, 0.045, 0.145);
      else if (rig.activeW === 'shotgun' || rig.activeW === 'autoshotgun' || rig.activeW === 'minigun') _lHLoc.set(0, 0.045, 0.17);
      else _lHLoc.set(0, 0.052, 0.165);

      const baseMagY = rig.magRestY ?? -0.105;
      rig.worldMag.position.y = baseMagY;
      if (m.relB > 0.02) {
        const rp = inp.relProg;
        wpx = THREE.MathUtils.lerp(wpx, -0.05, m.relB); wpy = THREE.MathUtils.lerp(wpy, 0.21, m.relB); wpz = THREE.MathUtils.lerp(wpz, 0.19, m.relB);
        wrx = THREE.MathUtils.lerp(wrx, -0.28, m.relB); wry = THREE.MathUtils.lerp(wry, 0.48, m.relB); wrz = THREE.MathUtils.lerp(wrz, -0.35, m.relB);
        if (rp < 0.34) {
          const t1 = rp/0.34; rig.worldMag.position.y = baseMagY - t1*0.18;
          _lHGoal.set(0, -0.02 - t1*0.18, 0.16); _lHLoc.lerp(_lHGoal, m.relB);
        } else if (rp < 0.7) {
          const t2 = (rp-0.34)/0.36; rig.worldMag.position.y = baseMagY - 0.18 + t2*0.18;
          _lHGoal.set(0, -0.2 + t2*0.18, 0.16); _lHLoc.lerp(_lHGoal, m.relB);
        } else {
          const pull = Math.sin(((rp-0.7)/0.3)*Math.PI);
          _lHGoal.set(0.03, 0.095, 0.08 + pull*0.07); _lHLoc.lerp(_lHGoal, m.relB);
        }
      }

      _wpTPos.set(wpx, wpy, wpz);
      _wpTEul.set(wrx, wry, wrz, 'YXZ');
      _wpTQ.setFromEuler(_wpTEul);

      solveArmIK(rig.rightArm.sh, rig.rightArm.el, _rShP, _wpTPos, _rPole, 0.235, 0.265, _rHQ);
      rig.weaponPivot.position.set(0, 0, 0);
      rig.weaponPivot.quaternion.copy(_rHQ).invert().multiply(_wpTQ);
      _lHTgt.copy(_lHLoc).applyQuaternion(_wpTQ).add(_wpTPos);
      solveArmIK(rig.leftArm.sh, rig.leftArm.el, _lShP, _lHTgt, _lPole, 0.235, 0.265, _lHQ);
      const hFade = THREE.MathUtils.clamp(1 - bounceOff*0.35 - (isAir?0.22:0), 0.35, 1);
      rig.shadow.scale.setScalar(hFade); rig.shadowMat.opacity = 0.36 * hFade;
    }

    // --- First-Person Viewmodel ---
    const vmRoot = new THREE.Group(); vmRoot.visible = false; camera.add(vmRoot);
    const gunC = new THREE.Group(); vmRoot.add(gunC);
    const vmPoly = new THREE.MeshStandardMaterial({ color:0x1e293b, roughness:0.78, metalness:0.10 });
    const vmGrip = new THREE.MeshStandardMaterial({ color:0x111827, roughness:0.92, metalness:0.04 });
    const vmDark = new THREE.MeshStandardMaterial({ color:0x050811, roughness:0.94, metalness:0.08 });
    const vmSteel = new THREE.MeshStandardMaterial({ color:0x334155, roughness:0.28, metalness:0.86 });
    const vmBlued = new THREE.MeshStandardMaterial({ color:0x172030, roughness:0.36, metalness:0.78 });
    const vmAlloy = new THREE.MeshStandardMaterial({ color:0x94a3b8, roughness:0.19, metalness:0.93 });
    const vmChrome = new THREE.MeshStandardMaterial({ color:0xdbe4f0, roughness:0.14, metalness:0.96 });
    const vmWood = new THREE.MeshStandardMaterial({ color:0x6b3e26, roughness:0.56, metalness:0.05 });
    const vmBrass = new THREE.MeshStandardMaterial({ color:0xd9a441, roughness:0.22, metalness:0.92 });
    const vmShell = new THREE.MeshStandardMaterial({ color:0xb91c1c, roughness:0.52, metalness:0.08 });
    const vmSkin = new THREE.MeshStandardMaterial({ color:0x0284c7, roughness:0.32, metalness:0.38 });
    const vmAccent = new THREE.MeshStandardMaterial({ color:0x38bdf8, emissive:0x0284c7, emissiveIntensity:0.95 });
    const vmSlv = new THREE.MeshStandardMaterial({ color:0x64748b, roughness:0.78, metalness:0.05 });
    const vmFore = new THREE.MeshStandardMaterial({ color:0x566478, roughness:0.76, metalness:0.05 });
    const vmGlv = new THREE.MeshStandardMaterial({ color:0xd8d5ce, roughness:0.64, metalness:0.04 });
    const vmScopeTube = new THREE.MeshStandardMaterial({ color:0x293548, roughness:0.24, metalness:0.88, side:THREE.DoubleSide });
    const vmGlass = new THREE.MeshBasicMaterial({ color:0x38bdf8, transparent:true, opacity:0.10, depthWrite:false, side:THREE.DoubleSide });
    const vmRetDot = new THREE.MeshBasicMaterial({ color:0xff3b30, transparent:true, opacity:0.96, depthWrite:false, side:THREE.DoubleSide });
    const vmRetHolo = new THREE.MeshBasicMaterial({ color:0x38bdf8, transparent:true, opacity:0.90, depthWrite:false, side:THREE.DoubleSide });
    const vmFiber = new THREE.MeshBasicMaterial({ color:0x34d399 });
    const vmScopeWire = new THREE.MeshBasicMaterial({ color:0x0f172a, transparent:true, opacity:0.68, depthWrite:false });

    const rGlove = new THREE.Mesh(new THREE.BoxGeometry(0.072,0.076,0.092), vmGlv);
    const rFore = new THREE.Mesh(new THREE.BoxGeometry(0.088,0.088,1), vmFore);
    const rUpper = new THREE.Mesh(new THREE.BoxGeometry(0.102,0.102,1), vmSlv);
    vmRoot.add(rGlove, rFore, rUpper);

    const lGlove = new THREE.Mesh(new THREE.BoxGeometry(0.07,0.074,0.092), vmGlv);
    const lFore = new THREE.Mesh(new THREE.BoxGeometry(0.086,0.086,1), vmFore);
    const lUpper = new THREE.Mesh(new THREE.BoxGeometry(0.102,0.102,1), vmSlv);
    vmRoot.add(lGlove, lFore, lUpper);

    const _zAxis = new THREE.Vector3(0,0,1), _limbDir = new THREE.Vector3();
    const _rShoulder = new THREE.Vector3(0.29,-0.28,0.22), _lShoulder = new THREE.Vector3(-0.29,-0.28,0.22);
    const _rHandLoc = new THREE.Vector3(), _lHandLoc = new THREE.Vector3(), _rHandR = new THREE.Vector3(), _lHandR = new THREE.Vector3();
    const _rElbR = new THREE.Vector3(), _lElbR = new THREE.Vector3(), _gunQuat = new THREE.Quaternion();
    function placeLimb(mesh, a, b) {
      mesh.position.copy(a).lerp(b, 0.5);
      _limbDir.subVectors(b, a);
      const len = _limbDir.length();
      mesh.scale.set(1, 1, Math.max(0.04, len + 0.035));
      if (len > 1e-4) { _limbDir.divideScalar(len); mesh.quaternion.setFromUnitVectors(_zAxis, _limbDir); }
    }

    function buildWeaponArsenal(gunC, vmSkin, vmAccent) {
      const vmWeapons = {};
      const am = alienMats();

      const addAlienTube = (p, pts, r, mat, segs = 18, rSegs = 8) => {
        const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map(q => new THREE.Vector3(q[0], q[1], q[2]))), segs, r, rSegs, false), mat);
        p.add(m); return m;
      };

      const addAlienAmpoule = (p, rMax, len, matShell, matCore) => {
        const hh = len * 0.5;
        const pts = [
          [0, -hh], [rMax*0.42, -hh*0.86], [rMax*0.92, -hh*0.42], [rMax, 0],
          [rMax*0.92, hh*0.42], [rMax*0.42, hh*0.86], [0, hh]
        ].map(q => new THREE.Vector2(q[0], q[1]));
        const shell = new THREE.Mesh(new THREE.LatheGeometry(pts, 16), matShell);
        p.add(shell);
        if (matCore) {
          const cPts = pts.map(v => new THREE.Vector2(v.x * 0.62, v.y * 0.82));
          const core = new THREE.Mesh(new THREE.LatheGeometry(cPts, 12), matCore);
          p.add(core);
        }
        return shell;
      };

      const addAlienTrigger = (p, y, z, sc = 1) => {
        addAlienTube(p, [
          [0, y + 0.002*sc, z - 0.03*sc],
          [0, y - 0.025*sc, z - 0.015*sc],
          [0, y - 0.031*sc, z + 0.012*sc],
          [0, y - 0.004*sc, z + 0.028*sc]
        ], 0.0042*sc, am.chitin, 14, 7);
        const trig = new THREE.Mesh(createProfileGeo(
          [[0.004*sc, -0.002*sc], [0.009*sc, -0.003*sc], [0.002*sc, -0.019*sc], [-0.006*sc, -0.022*sc], [-0.002*sc, -0.011*sc]],
          0.0045*sc, 0.001
        ), vmAccent);
        trig.position.set(0, y, z + 0.003*sc); p.add(trig);
        const node = new THREE.Mesh(new THREE.OctahedronGeometry(0.0055*sc, 0), am.glowSolid);
        node.position.set(-0.026*sc, y + 0.018*sc, z + 0.024*sc); p.add(node);
      };

      const makeAlienComp = (y, z, sc = 1) => {
        const cg = new THREE.Group();
        const col = new THREE.Mesh(new THREE.LatheGeometry([
          new THREE.Vector2(0.013*sc, 0.035*sc), new THREE.Vector2(0.022*sc, 0.016*sc),
          new THREE.Vector2(0.024*sc, -0.012*sc), new THREE.Vector2(0.014*sc, -0.036*sc)
        ], 12).rotateX(Math.PI/2), am.chitin);
        cg.add(col);
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.023*sc, 0.003*sc, 6, 18), am.glow);
        ring.position.z = -0.008*sc; cg.add(ring);
        for (let i = 0; i < 3; i++) {
          const a = (i / 3) * Math.PI * 2 + Math.PI * 0.5;
          const cx = Math.cos(a) * sc, cy = Math.sin(a) * sc;
          addAlienTube(cg, [
            [cx*0.015, cy*0.015, 0.02*sc],
            [cx*0.028, cy*0.028, -0.015*sc],
            [cx*0.014, cy*0.014, -0.056*sc]
          ], 0.0042*sc, am.carapace, 10, 6);
        }
        cg.position.set(0, y, z); cg.visible = false; return cg;
      };

      const makeAlienSup = (y, z, r = 0.023, l = 0.18) => {
        const sg = new THREE.Group();
        const hh = l * 0.5;
        const pts = [];
        for (let i = 0; i <= 14; i++) {
          const t = i / 14, yy = -hh + t * l;
          const swell = 0.72 + Math.sin(t * Math.PI) * 0.36 + Math.sin(t * Math.PI * 6) * 0.06;
          pts.push(new THREE.Vector2(r * swell, yy));
        }
        pts.unshift(new THREE.Vector2(0.008, -hh));
        pts.push(new THREE.Vector2(0.008, hh));
        const body = new THREE.Mesh(new THREE.LatheGeometry(pts, 14).rotateX(Math.PI/2), am.chitin);
        sg.add(body);
        for (let i = -1; i <= 1; i++) {
          const rg = new THREE.Mesh(new THREE.TorusGeometry(r * (1.06 - Math.abs(i)*0.08), 0.0024, 6, 18), am.glow);
          rg.position.z = i * (l * 0.24); sg.add(rg);
        }
        const tipGlow = new THREE.Mesh(new THREE.TorusGeometry(r * 0.68, 0.0022, 6, 14), am.glowSolid);
        tipGlow.position.z = -hh - 0.002; sg.add(tipGlow);
        sg.position.set(0, y, z); sg.visible = false; return sg;
      };

      const addPicatinny = (p, y, zF, zR, w = 0.026, mat = vmSteel) => {
        const len = Math.abs(zR - zF), cz = (zF + zR) * 0.5;
        const base = new THREE.Mesh(createBeveledBlockGeo(w * 0.86, 0.0055, len, 0.0015), mat);
        base.position.set(0, y + 0.0028, cz); p.add(base);
        const top = new THREE.Mesh(createBeveledBlockGeo(w, 0.004, len, 0.0012), mat);
        top.position.set(0, y + 0.007, cz); p.add(top);
        const step = 0.015;
        for (let z = zF + 0.009; z < zR - 0.007; z += step) {
          const slot = new THREE.Mesh(new THREE.BoxGeometry(w + 0.0012, 0.0028, 0.0055), vmDark);
          slot.position.set(0, y + 0.0082, z); p.add(slot);
        }
      };

      const addTriggerAsm = (p, y, z, matG = vmPoly, matT = vmChrome, sc = 1) => {
        const tg = new THREE.Mesh(createProfileGeo(
          [[-0.026*sc,0],[0.024*sc,0],[0.022*sc,-0.032*sc],[-0.018*sc,-0.032*sc]],
          0.012*sc, 0.002,
          [[[-0.018*sc,-0.004*sc],[0.016*sc,-0.004*sc],[0.014*sc,-0.025*sc],[-0.013*sc,-0.025*sc]]]
        ), matG);
        tg.position.set(0, y, z); p.add(tg);
        const trig = new THREE.Mesh(createProfileGeo(
          [[0.002*sc,-0.002*sc],[0.008*sc,-0.002*sc],[0.001*sc,-0.021*sc],[-0.004*sc,-0.019*sc]],
          0.005*sc, 0.001
        ), matT);
        trig.position.set(0, y, z + 0.003*sc); p.add(trig);
        const sel = new THREE.Mesh(new THREE.CylinderGeometry(0.005*sc, 0.005*sc, 0.004*sc, 8).rotateZ(Math.PI/2), vmAlloy);
        sel.position.set(-0.029*sc, y + 0.02*sc, z + 0.026*sc);
        const selArm = new THREE.Mesh(new THREE.BoxGeometry(0.0035*sc, 0.004*sc, 0.018*sc), vmAlloy);
        selArm.position.set(-0.031*sc, y + 0.022*sc, z + 0.018*sc); selArm.rotation.x = 0.3;
        p.add(sel, selArm);
      };

      const addEjectionPort = (p, x, y, z, l = 0.068, h = 0.018, matBolt = vmChrome) => {
        const sd = x >= 0 ? 1 : -1;
        const cav = new THREE.Mesh(new THREE.BoxGeometry(0.004, h, l), vmDark);
        cav.position.set(x, y, z);
        const bf = new THREE.Mesh(createBeveledBlockGeo(0.005, h * 0.72, l * 0.78, 0.0015), matBolt);
        bf.position.set(x - sd * 0.0015, y, z);
        const defl = new THREE.Mesh(createProfileGeo([[-0.008,0],[0.012,-0.006],[0.012,0.014],[-0.004,0.014]], 0.011, 0.002), vmSteel);
        defl.position.set(x + sd * 0.004, y - 0.004, z + l * 0.56);
        p.add(cav, bf, defl);
      };

      const addBore = (p, r, pos, rotX = 0) => {
        const b = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.62, r * 0.62, 0.006, 12), vmDark);
        const cr = new THREE.Mesh(new THREE.TorusGeometry(r * 0.82, r * 0.16, 6, 14), vmChrome);
        if (rotX) { b.rotation.x = rotX; cr.rotation.x = rotX; }
        b.position.copy(pos); cr.position.copy(pos);
        if (!rotX) { cr.rotation.x = Math.PI / 2; cr.position.y -= 0.001; }
        p.add(b, cr);
      };

      const makeVmComp = (y, z, sc = 1, tank = false) => {
        const cg = new THREE.Group();
        if (tank) {
          cg.add(new THREE.Mesh(createProfileGeo(
            [[-0.048*sc,-0.016*sc],[0.048*sc,-0.016*sc],[0.048*sc,0.016*sc],[-0.048*sc,0.016*sc]],
            0.064*sc, 0.005*sc
          ), vmAlloy));
          [-0.022*sc, 0.014*sc].forEach(pz => {
            const port = new THREE.Mesh(new THREE.BoxGeometry(0.068*sc, 0.016*sc, 0.022*sc), vmDark);
            port.position.z = pz; cg.add(port);
          });
          const nut = new THREE.Mesh(new THREE.CylinderGeometry(0.02*sc, 0.022*sc, 0.022*sc, 6).rotateX(Math.PI/2), vmSteel);
          nut.position.z = 0.048*sc; cg.add(nut);
          addBore(cg, 0.014*sc, new THREE.Vector3(0, 0, -0.048*sc), Math.PI/2);
        } else {
          cg.add(new THREE.Mesh(new THREE.CylinderGeometry(0.018*sc, 0.019*sc, 0.086*sc, 8).rotateX(Math.PI/2), vmAlloy));
          const col = new THREE.Mesh(new THREE.CylinderGeometry(0.021*sc, 0.021*sc, 0.018*sc, 6).rotateX(Math.PI/2), vmSteel);
          col.position.z = 0.038*sc; cg.add(col);
          [-0.022*sc, 0.004*sc].forEach(pz => {
            const port = new THREE.Mesh(new THREE.BoxGeometry(0.039*sc, 0.012*sc, 0.016*sc), vmDark);
            port.position.z = pz; cg.add(port);
          });
          addBore(cg, 0.012*sc, new THREE.Vector3(0, 0, -0.043*sc), Math.PI/2);
        }
        cg.position.set(0, y, z); cg.visible = false; return cg;
      };

      const makeVmSup = (y, z, r = 0.023, l = 0.18, mat = vmPoly, hex = false) => {
        const sg = new THREE.Group();
        const segs = hex ? 6 : 16;
        const body = new THREE.Mesh(new THREE.CylinderGeometry(r, r * 1.02, l, segs).rotateX(Math.PI/2), mat);
        const collar = new THREE.Mesh(new THREE.CylinderGeometry(r * 1.12, r * 1.12, 0.026, 12).rotateX(Math.PI/2), vmAlloy);
        collar.position.z = l * 0.44;
        const cap = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.86, r, 0.018, segs).rotateX(Math.PI/2), vmSteel);
        cap.position.z = -l * 0.48;
        sg.add(body, collar, cap);
        for (let i = -1; i <= 1; i++) {
          const rib = new THREE.Mesh(new THREE.TorusGeometry(r * 1.01, 0.0018, 6, segs), vmBlued);
          rib.position.z = i * (l * 0.22); sg.add(rib);
        }
        addBore(sg, r * 0.56, new THREE.Vector3(0, 0, -l * 0.52), Math.PI/2);
        sg.position.set(0, y, z); sg.visible = false; return sg;
      };

      function buildVmSight(parent, opts) {
        const s = opts.scale || 1, al = Boolean(opts.alien);
        const { mountY, ironSightY, opticSightY, opticZ, ironRearZ, ironFrontZ, adsZ } = opts;

        const ironGroup = new THREE.Group();
        const rgY = Math.max(0.008, ironSightY - mountY);
        if (al) {
          [-1, 1].forEach(sd => {
            addAlienTube(ironGroup, [
              [sd*0.009*s, mountY-0.002, ironRearZ+0.006],
              [sd*0.016*s, mountY+rgY*0.65, ironRearZ],
              [sd*0.010*s, ironSightY+0.003, ironRearZ-0.006]
            ], 0.0024*s, am.chitin, 10, 6);
            const rNode = new THREE.Mesh(new THREE.OctahedronGeometry(0.0022*s, 0), am.glowSolid);
            rNode.position.set(sd*0.0105*s, ironSightY-0.0005, ironRearZ+0.004); ironGroup.add(rNode);
            addAlienTube(ironGroup, [
              [sd*0.008*s, mountY-0.001, ironFrontZ+0.006],
              [sd*0.013*s, mountY+rgY*0.75, ironFrontZ],
              [sd*0.007*s, ironSightY+0.004, ironFrontZ-0.005]
            ], 0.002*s, am.carapace, 8, 6);
          });
          const fNeedle = new THREE.Mesh(new THREE.ConeGeometry(0.0022*s, Math.max(0.008, rgY+0.002), 5), am.glowSolid);
          fNeedle.position.set(0, mountY+(rgY*0.5), ironFrontZ);
          ironGroup.add(fNeedle);
        } else {
          const rBase = new THREE.Mesh(createBeveledBlockGeo(0.028*s, 0.007, 0.026, 0.0015), vmSteel); rBase.position.set(0, mountY+0.0035, ironRearZ);
          const rHood = new THREE.Mesh(createProfileGeo(
            [[-0.012,0],[0.012,0],[0.01,rgY+0.006],[-0.01,rgY+0.006]],
            0.028*s, 0.002,
            [[[-0.013,0.004],[0.013,0.004],[0.013,rgY+0.001],[-0.013,rgY+0.001]]]
          ), vmPoly);
          rHood.position.set(0, mountY, ironRearZ);
          const rEarL = new THREE.Mesh(createBeveledBlockGeo(0.0055*s, rgY+0.005, 0.018, 0.001), vmSteel); rEarL.position.set(-0.0105*s, mountY+(rgY+0.005)*0.5, ironRearZ);
          const rEarR = new THREE.Mesh(createBeveledBlockGeo(0.0055*s, rgY+0.005, 0.018, 0.001), vmSteel); rEarR.position.set(0.0105*s, mountY+(rgY+0.005)*0.5, ironRearZ);
          const wDial = new THREE.Mesh(new THREE.CylinderGeometry(0.0045*s, 0.0045*s, 0.006*s, 10).rotateZ(Math.PI/2), vmAlloy);
          wDial.position.set(0.016*s, mountY+0.007, ironRearZ);
          const rDotL = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.002, 8).rotateX(Math.PI/2), vmRetDot); rDotL.position.set(-0.0102*s, ironSightY-0.001, ironRearZ+0.01);
          const rDotR = new THREE.Mesh(new THREE.CylinderGeometry(0.0015, 0.0015, 0.002, 8).rotateX(Math.PI/2), vmRetDot); rDotR.position.set(0.0102*s, ironSightY-0.001, ironRearZ+0.01);
          ironGroup.add(rBase, rHood, rEarL, rEarR, wDial, rDotL, rDotR);

          const fBase = new THREE.Mesh(createBeveledBlockGeo(0.022*s, 0.006, 0.022, 0.0015), vmSteel); fBase.position.set(0, mountY+0.003, ironFrontZ);
          const fPost = new THREE.Mesh(new THREE.BoxGeometry(0.003, Math.max(0.006, rgY-0.002), 0.007), vmSteel); fPost.position.set(0, mountY+(rgY-0.002)*0.5, ironFrontZ);
          const fFib = new THREE.Mesh(new THREE.CylinderGeometry(0.0018, 0.0018, 0.012, 8).rotateX(Math.PI/2), vmFiber); fFib.position.set(0, ironSightY-0.0012, ironFrontZ);
          [-1, 1].forEach(sd => {
            const fw = new THREE.Mesh(createProfileGeo([[-0.008,0],[0.008,0],[0.004,rgY+0.005],[-0.004,rgY+0.005]], 0.0032, 0.0008), vmPoly);
            fw.position.set(sd*0.0092*s, mountY+0.002, ironFrontZ); ironGroup.add(fw);
          });
          ironGroup.add(fBase, fPost, fFib);
        }
        parent.add(ironGroup);

        const opticGroup = new THREE.Group();
        parent.add(opticGroup);

        const cqbDotGroup = new THREE.Group();
        const dbH = Math.max(0.008, opticSightY - 0.015 - mountY);
        if (al) {
          const dBase = new THREE.Mesh(createProfileGeo([[-0.026*s,0],[0.024*s,0],[0.016*s,dbH],[-0.02*s,dbH]], 0.028*s, 0.002), am.chitin);
          dBase.position.set(0, mountY, opticZ);
          [-1, 1].forEach(sd => {
            addAlienTube(cqbDotGroup, [
              [sd*0.014*s, opticSightY-0.014*s, opticZ+0.016*s],
              [sd*0.022*s, opticSightY+0.002*s, opticZ],
              [sd*0.011*s, opticSightY+0.018*s, opticZ-0.014*s]
            ], 0.0032*s, am.carapace, 10, 6);
            addAlienTube(cqbDotGroup, [
              [sd*0.017*s, opticSightY-0.008*s, opticZ+0.01*s],
              [sd*0.023*s, opticSightY+0.004*s, opticZ],
              [sd*0.015*s, opticSightY+0.014*s, opticZ-0.01*s]
            ], 0.0012*s, am.glow, 8, 5);
          });
          const dG = new THREE.Mesh(new THREE.CircleGeometry(0.015*s, 18), am.glass); dG.position.set(0, opticSightY, opticZ);
          const dRet = new THREE.Mesh(new THREE.CircleGeometry(0.0018*s, 12), am.retDot); dRet.position.set(0, opticSightY, opticZ+0.001); dRet.renderOrder = 4;
          cqbDotGroup.add(dBase, dG, dRet);
        } else {
          const dBase = new THREE.Mesh(createBeveledBlockGeo(0.036*s, dbH, 0.056*s, 0.0025), vmSteel); dBase.position.set(0, mountY+dbH*0.5, opticZ);
          const dNut = new THREE.Mesh(new THREE.CylinderGeometry(0.005*s, 0.005*s, 0.006*s, 8).rotateZ(Math.PI/2), vmAlloy); dNut.position.set(-0.02*s, mountY+dbH*0.5, opticZ+0.01*s);
          const dHood = new THREE.Mesh(createProfileGeo(
            [[-0.018*s,-0.015*s],[0.018*s,-0.015*s],[0.014*s,0.019*s],[-0.014*s,0.019*s]],
            0.038*s, 0.0025,
            [[[-0.014*s,-0.011*s],[0.014*s,-0.011*s],[0.011*s,0.014*s],[-0.011*s,0.014*s]]]
          ), vmPoly);
          dHood.rotation.y = Math.PI/2; dHood.position.set(0, opticSightY, opticZ);
          const dG = new THREE.Mesh(new THREE.PlaneGeometry(0.028*s, 0.026*s), vmGlass); dG.position.set(0, opticSightY, opticZ);
          const dRet = new THREE.Mesh(new THREE.CircleGeometry(0.0017*s, 12), vmRetDot); dRet.position.set(0, opticSightY, opticZ+0.001); dRet.renderOrder = 4;
          cqbDotGroup.add(dBase, dNut, dHood, dG, dRet);
        }
        opticGroup.add(cqbDotGroup);

        const holoGroup = new THREE.Group();
        const hbH = Math.max(0.008, opticSightY - 0.017 - mountY);
        if (al) {
          const hBase = new THREE.Mesh(createProfileGeo([[-0.044*s,0],[0.042*s,0],[0.032*s,hbH],[-0.036*s,hbH]], 0.036*s, 0.0025), am.chitin);
          hBase.position.set(0, mountY, opticZ);
          [-1, 1].forEach(sd => {
            addAlienTube(holoGroup, [
              [sd*0.018*s, opticSightY-0.016*s, opticZ+0.026*s],
              [sd*0.028*s, opticSightY+0.004*s, opticZ],
              [sd*0.015*s, opticSightY+0.023*s, opticZ-0.024*s]
            ], 0.0038*s, am.carapace, 12, 6);
            addAlienTube(holoGroup, [
              [sd*0.024*s, opticSightY-0.010*s, opticZ+0.018*s],
              [sd*0.030*s, opticSightY+0.006*s, opticZ],
              [sd*0.020*s, opticSightY+0.018*s, opticZ-0.016*s]
            ], 0.0014*s, am.glow, 10, 5);
          });
          const hG = new THREE.Mesh(new THREE.CircleGeometry(0.018*s, 20), am.glass); hG.position.set(0, opticSightY, opticZ);
          const hRing = new THREE.Mesh(new THREE.RingGeometry(0.0068*s, 0.0086*s, 6), am.retHolo); hRing.position.set(0, opticSightY, opticZ+0.001); hRing.renderOrder = 4;
          const hCtr = new THREE.Mesh(new THREE.CircleGeometry(0.0017*s, 12), am.retDot); hCtr.position.set(0, opticSightY, opticZ+0.0015); hCtr.renderOrder = 5;
          holoGroup.add(hBase, hG, hRing, hCtr);
        } else {
          const hBase = new THREE.Mesh(createProfileGeo(
            [[-0.048*s,0],[0.048*s,0],[0.044*s,hbH],[-0.044*s,hbH]],
            0.044*s, 0.003
          ), vmPoly);
          hBase.position.set(0, mountY, opticZ);
          const hHood = new THREE.Mesh(createProfileGeo(
            [[-0.024*s,-0.017*s],[0.024*s,-0.017*s],[0.02*s,0.022*s],[-0.02*s,0.022*s]],
            0.068*s, 0.003,
            [[[-0.018*s,-0.013*s],[0.018*s,-0.013*s],[0.015*s,0.016*s],[-0.015*s,0.016*s]]]
          ), vmSteel);
          hHood.rotation.y = Math.PI/2; hHood.position.set(0, opticSightY, opticZ);
          const hDial = new THREE.Mesh(new THREE.CylinderGeometry(0.0045*s, 0.0045*s, 0.006*s, 8).rotateZ(Math.PI/2), vmAlloy); hDial.position.set(0.024*s, opticSightY-0.006*s, opticZ+0.01*s);
          const hG = new THREE.Mesh(new THREE.PlaneGeometry(0.036*s, 0.032*s), vmGlass); hG.position.set(0, opticSightY, opticZ);
          const hRing = new THREE.Mesh(new THREE.RingGeometry(0.0068*s, 0.0084*s, 24), vmRetHolo); hRing.position.set(0, opticSightY, opticZ+0.001); hRing.renderOrder = 4;
          const hCtr = new THREE.Mesh(new THREE.CircleGeometry(0.0016*s, 12), vmRetDot); hCtr.position.set(0, opticSightY, opticZ+0.0015); hCtr.renderOrder = 5;
          holoGroup.add(hBase, hHood, hDial, hG, hRing, hCtr);
        }
        opticGroup.add(holoGroup);

        const precisionGroup = new THREE.Group();
        const rgH = Math.max(0.008, opticSightY - mountY);
        if (al) {
          [-0.052*s, 0.052*s].forEach(rz => {
            addAlienTube(precisionGroup, [
              [-0.014*s, mountY-0.001, opticZ+rz],
              [-0.022*s, mountY+rgH*0.6, opticZ+rz],
              [-0.014*s, opticSightY+0.012*s, opticZ+rz]
            ], 0.0038*s, am.chitin, 10, 6);
            addAlienTube(precisionGroup, [
              [0.014*s, mountY-0.001, opticZ+rz],
              [0.022*s, mountY+rgH*0.6, opticZ+rz],
              [0.014*s, opticSightY+0.012*s, opticZ+rz]
            ], 0.0038*s, am.chitin, 10, 6);
          });
          const lathePts = [
            [0.025*s,-0.12*s],[0.023*s,-0.072*s],[0.016*s,-0.04*s],
            [0.016*s,0.048*s],[0.022*s,0.078*s],[0.021*s,0.112*s]
          ].map(p => new THREE.Vector2(p[0], p[1]));
          const tube = new THREE.Mesh(new THREE.LatheGeometry(lathePts, 10).rotateX(Math.PI/2), am.scopeTube);
          tube.position.set(0, opticSightY, opticZ);
          for (const sd of [-1, 1]) {
            addAlienTube(precisionGroup, [
              [sd*0.024*s, opticSightY, opticZ+0.095*s],
              [sd*0.019*s, opticSightY+0.006*s, opticZ],
              [sd*0.026*s, opticSightY, opticZ-0.105*s]
            ], 0.0018*s, am.glow, 12, 5);
          }
          const sG = new THREE.Mesh(new THREE.CircleGeometry(0.018*s, 18), am.glass); sG.position.set(0, opticSightY, opticZ);
          const cH = new THREE.Mesh(new THREE.PlaneGeometry(0.034*s, 0.001), am.retHolo); cH.position.set(0, opticSightY, opticZ+0.001);
          const cV = new THREE.Mesh(new THREE.PlaneGeometry(0.001, 0.034*s), am.retHolo); cV.position.set(0, opticSightY, opticZ+0.001);
          const sDot = new THREE.Mesh(new THREE.CircleGeometry(0.0019*s, 12), am.retDot); sDot.position.set(0, opticSightY, opticZ+0.0015); sDot.renderOrder = 4;
          precisionGroup.add(tube, sG, cH, cV, sDot);
        } else {
          [-0.056*s, 0.056*s].forEach(rz => {
            const mnt = new THREE.Mesh(createBeveledBlockGeo(0.034*s, rgH*0.72, 0.022, 0.0025), vmPoly); mnt.position.set(0, mountY+rgH*0.34, opticZ+rz);
            const ring = new THREE.Mesh(new THREE.TorusGeometry(0.0178*s, 0.0042*s, 8, 16), vmSteel); ring.position.set(0, opticSightY, opticZ+rz);
            const bolt = new THREE.Mesh(new THREE.CylinderGeometry(0.0035*s, 0.0035*s, 0.038*s, 8).rotateZ(Math.PI/2), vmAlloy); bolt.position.set(0, mountY+rgH*0.45, opticZ+rz);
            precisionGroup.add(mnt, ring, bolt);
          });
          const lathePts = [
            [0.0225*s,-0.115*s],[0.0225*s,-0.075*s],[0.0165*s,-0.045*s],
            [0.0165*s,0.05*s],[0.021*s,0.072*s],[0.021*s,0.108*s]
          ].map(p => new THREE.Vector2(p[0], p[1]));
          const tube = new THREE.Mesh(new THREE.LatheGeometry(lathePts, 20).rotateX(Math.PI/2), vmScopeTube);
          tube.position.set(0, opticSightY, opticZ);
          const zRing = new THREE.Mesh(new THREE.CylinderGeometry(0.0228*s, 0.0228*s, 0.016*s, 14).rotateX(Math.PI/2), vmPoly); zRing.position.set(0, opticSightY, opticZ+0.068*s);
          const tTur = new THREE.Mesh(new THREE.CylinderGeometry(0.008*s, 0.0085*s, 0.015*s, 12), vmAlloy); tTur.position.set(0, opticSightY+0.023*s, opticZ);
          const sTur = new THREE.Mesh(new THREE.CylinderGeometry(0.0075*s, 0.008*s, 0.015*s, 12).rotateZ(Math.PI/2), vmAlloy); sTur.position.set(0.023*s, opticSightY, opticZ);
          const sG = new THREE.Mesh(new THREE.CircleGeometry(0.018*s, 18), vmGlass); sG.position.set(0, opticSightY, opticZ);
          const cH = new THREE.Mesh(new THREE.PlaneGeometry(0.034*s, 0.001), vmScopeWire); cH.position.set(0, opticSightY, opticZ+0.001);
          const cV = new THREE.Mesh(new THREE.PlaneGeometry(0.001, 0.034*s), vmScopeWire); cV.position.set(0, opticSightY, opticZ+0.001);
          const sDot = new THREE.Mesh(new THREE.CircleGeometry(0.0018*s, 12), vmRetDot); sDot.position.set(0, opticSightY, opticZ+0.0015); sDot.renderOrder = 4;
          precisionGroup.add(tube, zRing, tTur, sTur, sG, cH, cV, sDot);
        }
        opticGroup.add(precisionGroup);

        return { ironGroup, opticGroup, cqbDotGroup, holoGroup, precisionGroup, ironSightY, opticSightY, adsZ };
      }

      { // 1. MK-14 Assault Rifle (M4/SCAR-style multi-contour receiver + vented M-LOK handguard + Picatinny + contoured magwell)
        const g = new THREE.Group(), st = new THREE.Group();
        const bt = new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.016,0.23,12).rotateX(Math.PI/2), vmAlloy); bt.position.set(0,0.024,0.27);
        const sb = new THREE.Mesh(createProfileGeo(
          [[0.18,0.04],[0.25,0.044],[0.39,0.04],[0.40,-0.09],[0.345,-0.09],[0.31,-0.045],[0.215,-0.016]],
          0.044, 0.005, [[[0.255,0.012],[0.355,0.01],[0.355,-0.042],[0.265,-0.014]]]
        ), vmPoly);
        const bp = new THREE.Mesh(createBeveledBlockGeo(0.048,0.132,0.02,0.004), vmGrip); bp.position.set(0,-0.024,0.406);
        st.add(bt, sb, bp); g.add(st);
        g.add(new THREE.Mesh(createProfileGeo([[-0.18,-0.028],[-0.11,-0.048],[-0.01,-0.048],[0.03,-0.038],[0.175,-0.038],[0.185,0.016],[0.165,0.048],[-0.175,0.048]], 0.06, 0.005), vmSteel));
        const up = new THREE.Mesh(createProfileGeo([[-0.175,0.014],[0.175,0.014],[0.168,0.056],[-0.175,0.056]], 0.056, 0.005), vmSkin); g.add(up);
        const ch = new THREE.Mesh(createBeveledBlockGeo(0.034,0.01,0.024,0.002), vmAlloy); ch.position.set(0,0.046,0.184); g.add(ch);
        addPicatinny(g, 0.056, -0.39, 0.165, 0.026, vmAlloy);
        const hg = new THREE.Mesh(new THREE.CylinderGeometry(0.031,0.033,0.28,8).rotateX(Math.PI/2), vmBlued); hg.position.set(0,0.016,-0.31); g.add(hg);
        for (let i=0;i<4;i++) {
          const z = -0.205 - i*0.064;
          const v = new THREE.Mesh(new THREE.BoxGeometry(0.064,0.009,0.038), vmDark); v.position.set(0,0.016,z); g.add(v);
          const ac = new THREE.Mesh(new THREE.BoxGeometry(0.063,0.005,0.032), vmAccent); ac.position.set(0,-0.006,z); g.add(ac);
        }
        const gb = new THREE.Mesh(createProfileGeo([[-0.018,-0.005],[0.018,-0.005],[0.014,0.046],[-0.014,0.046]], 0.024, 0.003), vmSteel); gb.position.set(0,0.016,-0.465); g.add(gb);
        const br = new THREE.Group();
        br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.0115,0.0145,0.24,14), vmSteel));
        const bRing = new THREE.Mesh(new THREE.CylinderGeometry(0.0155,0.0155,0.02,12), vmAlloy); bRing.position.y = 0.05;
        br.add(bRing); addBore(br, 0.0115, new THREE.Vector3(0,-0.12,0));
        br.rotation.x = Math.PI/2; br.position.set(0,0.016,-0.55); g.add(br);
        const cmp = makeVmComp(0.016,-0.68); g.add(cmp);
        const sup = makeVmSup(0.016,-0.73,0.023,0.18,vmBlued); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.065, ironSightY:0.088, opticSightY:0.102, opticZ:0.01, ironRearZ:0.14, ironFrontZ:-0.38, adsZ:-0.25 });
        g.add(new THREE.Mesh(createProfileGeo([[0.092,-0.038],[0.146,-0.038],[0.186,-0.155],[0.132,-0.16]], 0.04, 0.006), vmGrip));
        g.add(new THREE.Mesh(createProfileGeo([[0.098,-0.052],[0.142,-0.052],[0.172,-0.142],[0.132,-0.145]], 0.043, 0.003), vmPoly));
        addTriggerAsm(g, -0.038, 0.072);
        addEjectionPort(g, 0.031, 0.028, -0.02);
        const mag = new THREE.Group();
        mag.add(new THREE.Mesh(createProfileGeo([[-0.085,0.09],[-0.022,0.09],[-0.04,-0.035],[-0.085,-0.105],[-0.145,-0.085],[-0.102,-0.025]], 0.036, 0.004), vmSkin));
        for (let r=0;r<3;r++) { const rib=new THREE.Mesh(new THREE.BoxGeometry(0.039,0.012,0.054), vmPoly); rib.position.set(0,-0.025*r-0.01,-0.065-0.012*r); rib.rotation.x=-0.16; mag.add(rib); }
        mag.position.set(0,-0.125,-0.01); g.add(mag);
        const blt = new THREE.Mesh(createBeveledBlockGeo(0.018,0.014,0.064,0.002), vmChrome); blt.position.set(0.031,0.028,-0.02); g.add(blt);
        gunC.add(g);
        vmWeapons.rifle = { g, mag, blt, br, sup, cmp, sight, st, bZ:-0.55, bLen:0.24, mZ:-0.68, muzzle:new THREE.Vector3(0,0.016,-0.71), hipPos:new THREE.Vector3(0.20,-0.185,-0.37), hipRot:new THREE.Euler(0.015,0.042,-0.02), adsPos:new THREE.Vector3(0,-0.102,-0.25), rh:new THREE.Vector3(0.005,-0.072,0.12), lh:new THREE.Vector3(-0.012,-0.022,-0.27) };
      }
      { // 2. Apex-12 Pump Shotgun (Sculpted Monte Carlo stock + ventilated barrel rib + shell saddle + ribbed pump forend)
        const g = new THREE.Group(); g.visible = false;
        const st = new THREE.Group();
        st.add(new THREE.Mesh(createProfileGeo([[0.075,-0.032],[0.15,-0.004],[0.39,0.022],[0.415,-0.118],[0.35,-0.11],[0.21,-0.068],[0.12,-0.092],[0.055,-0.048]], 0.046, 0.007), vmPoly));
        const pad = new THREE.Mesh(createBeveledBlockGeo(0.048,0.136,0.02,0.004), vmGrip); pad.position.set(0,-0.048,0.408); pad.rotation.x=0.1; st.add(pad);
        g.add(st);
        g.add(new THREE.Mesh(createProfileGeo([[-0.18,-0.036],[0.11,-0.042],[0.125,0.024],[0.09,0.046],[-0.175,0.046]], 0.064, 0.006), vmSteel));
        addPicatinny(g, 0.046, -0.14, 0.08, 0.024, vmAlloy);
        addTriggerAsm(g, -0.038, 0.045);
        addEjectionPort(g, 0.033, 0.016, -0.04, 0.075, 0.02);
        const sp = new THREE.Mesh(createBeveledBlockGeo(0.008,0.044,0.17,0.002), vmBlued); sp.position.set(-0.035,0.004,-0.03); g.add(sp);
        for (let i=0;i<5;i++) {
          const sz=-0.092+i*0.031, sb=new THREE.Mesh(new THREE.CylinderGeometry(0.0078,0.0078,0.042,10), vmShell); sb.position.set(-0.042,0.008,sz);
          const sr=new THREE.Mesh(new THREE.CylinderGeometry(0.0085,0.0085,0.013,10), vmBrass); sr.position.set(-0.042,-0.016,sz); g.add(sb, sr);
        }
        const br = new THREE.Group();
        br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.022,0.52,14), vmAlloy));
        const vent = new THREE.Mesh(new THREE.BoxGeometry(0.012,0.50,0.01), vmSteel); vent.position.z = -0.022; br.add(vent);
        addBore(br, 0.016, new THREE.Vector3(0,-0.26,0));
        br.rotation.x=Math.PI/2; br.position.set(0,0.026,-0.42); g.add(br);
        const hs = new THREE.Mesh(new THREE.CylinderGeometry(0.0235,0.0235,0.34,12,1,false,-Math.PI*0.45,Math.PI*0.9), vmBlued); hs.rotation.x=Math.PI/2; hs.rotation.z=-Math.PI/2; hs.position.set(0,0.028,-0.34); g.add(hs);
        const mt = new THREE.Mesh(new THREE.CylinderGeometry(0.0155,0.0155,0.46,12).rotateX(Math.PI/2), vmSteel); mt.position.set(0,-0.014,-0.38); g.add(mt);
        const tc = new THREE.Mesh(new THREE.CylinderGeometry(0.0195,0.0195,0.034,12).rotateX(Math.PI/2), vmAlloy); tc.position.set(0,-0.014,-0.615); g.add(tc);
        const clamp = new THREE.Mesh(createBeveledBlockGeo(0.036,0.058,0.024,0.003), vmSteel); clamp.position.set(0,0.006,-0.55); g.add(clamp);
        const cmp = makeVmComp(0.026,-0.69,1.25); g.add(cmp);
        const sup = makeVmSup(0.026,-0.74,0.028,0.18,vmPoly,true); g.add(sup);
        const blt = new THREE.Group();
        blt.add(new THREE.Mesh(new THREE.CylinderGeometry(0.032,0.034,0.19,14).rotateX(Math.PI/2), vmSkin));
        for (let r=-3;r<=3;r++) { const rib=new THREE.Mesh(new THREE.TorusGeometry(0.0335,0.0036,6,14), vmGrip); rib.position.z=r*0.024; blt.add(rib); }
        blt.position.set(0,-0.015,-0.34); g.add(blt);
        const sight = buildVmSight(g, { mountY:0.055, ironSightY:0.073, opticSightY:0.088, opticZ:-0.01, ironRearZ:0.06, ironFrontZ:-0.58, adsZ:-0.26, scale:0.96 });
        const mag = new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,0.05,8).rotateX(Math.PI/2), vmBrass); mag.position.set(0,-0.07,-0.1); mag.visible=false; g.add(mag);
        gunC.add(g);
        vmWeapons.shotgun = { g, mag, blt, br, sup, cmp, sight, st, bZ:-0.42, bLen:0.52, mZ:-0.68, muzzle:new THREE.Vector3(0,0.026,-0.69), hipPos:new THREE.Vector3(0.21,-0.195,-0.36), hipRot:new THREE.Euler(0.015,0.04,-0.02), adsPos:new THREE.Vector3(0,-0.088,-0.26), rh:new THREE.Vector3(0.005,-0.048,0.14), lh:new THREE.Vector3(-0.01,-0.032,-0.34) };
      }
      { // 3. Longbow .338 Bolt Sniper (Skeleton chassis + fluted free-float barrel + tank brake + folding bipod + turn-down bolt)
        const g = new THREE.Group(); g.visible = false;
        const st = new THREE.Group();
        const sb = new THREE.Mesh(createProfileGeo(
          [[0.08,-0.04],[0.16,-0.012],[0.42,0.012],[0.43,-0.11],[0.36,-0.11],[0.22,-0.06],[0.14,-0.135],[0.09,-0.135]],
          0.046, 0.006, [[[0.19,-0.02],[0.35,-0.014],[0.35,-0.08],[0.22,-0.055]]]
        ), vmPoly);
        const cr = new THREE.Mesh(createBeveledBlockGeo(0.052,0.026,0.13,0.005), vmGrip); cr.position.set(0,0.028,0.29);
        const bp = new THREE.Mesh(createBeveledBlockGeo(0.05,0.12,0.018,0.004), vmGrip); bp.position.set(0,-0.048,0.428);
        st.add(sb, cr, bp); g.add(st);
        g.add(new THREE.Mesh(createProfileGeo([[-0.34,-0.022],[-0.26,-0.038],[0.10,-0.038],[0.11,0.042],[-0.30,0.042]], 0.054, 0.005), vmBlued));
        const tr = new THREE.Mesh(createBeveledBlockGeo(0.06,0.018,0.36,0.003), vmAccent); tr.position.set(0,0.018,-0.14); g.add(tr);
        addPicatinny(g, 0.042, -0.31, 0.09, 0.026, vmSteel);
        addTriggerAsm(g, -0.038, 0.055);
        addEjectionPort(g, 0.028, 0.024, -0.02, 0.08, 0.018);
        const br = new THREE.Group();
        br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.014,0.021,0.62,16), vmAlloy));
        for (let f=0;f<4;f++) {
          const a = (f/4)*Math.PI*2;
          const fl = new THREE.Mesh(new THREE.CylinderGeometry(0.003,0.003,0.44,6), vmDark);
          fl.position.set(Math.cos(a)*0.017, 0.03, Math.sin(a)*0.017); br.add(fl);
        }
        addBore(br, 0.013, new THREE.Vector3(0,-0.31,0));
        br.rotation.x=Math.PI/2; br.position.set(0,0.022,-0.56); g.add(br);
        const cmp = makeVmComp(0.022,-0.89,1.15,true); g.add(cmp);
        const sup = makeVmSup(0.022,-0.94,0.026,0.22,vmPoly); g.add(sup);
        [-1,1].forEach(sd => {
          const lg=new THREE.Mesh(new THREE.CylinderGeometry(0.007,0.0085,0.19,10).rotateX(Math.PI/2-0.18), vmSteel); lg.position.set(sd*0.042,-0.036,-0.34);
          const ft=new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.014,0.016,8).rotateX(Math.PI/2-0.18), vmGrip); ft.position.set(sd*0.042,-0.052,-0.43); g.add(lg, ft);
        });
        const sight = buildVmSight(g, { mountY:0.051, ironSightY:0.071, opticSightY:0.092, opticZ:-0.05, ironRearZ:0.09, ironFrontZ:-0.30, adsZ:-0.22, scale:1.06 });
        const mag = new THREE.Group();
        mag.add(new THREE.Mesh(createBeveledBlockGeo(0.034,0.115,0.09,0.004), vmSkin));
        const fp = new THREE.Mesh(createBeveledBlockGeo(0.038,0.014,0.096,0.003), vmAlloy); fp.position.y = -0.054; mag.add(fp);
        mag.position.set(0,-0.09,-0.08); g.add(mag);
        const blt = new THREE.Group();
        const bCyl = new THREE.Mesh(new THREE.CylinderGeometry(0.011,0.011,0.075,12).rotateX(Math.PI/2), vmChrome);
        const bArm = new THREE.Mesh(new THREE.CylinderGeometry(0.0055,0.0065,0.052,8).rotateZ(Math.PI/2), vmAlloy); bArm.position.set(0.024,-0.004,0.02);
        const bKnb = new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.015,0.022,12), vmBlued); bKnb.position.set(0.052,-0.01,0.02);
        blt.add(bCyl, bArm, bKnb); blt.position.set(0.02,0.024,0.01); g.add(blt);
        gunC.add(g);
        vmWeapons.sniper = { g, mag, blt, br, sup, cmp, sight, st, bZ:-0.56, bLen:0.62, mZ:-0.87, muzzle:new THREE.Vector3(0,0.022,-0.89), hipPos:new THREE.Vector3(0.21,-0.185,-0.37), hipRot:new THREE.Euler(0.015,0.04,-0.02), adsPos:new THREE.Vector3(0,-0.092,-0.22), rh:new THREE.Vector3(0.005,-0.072,0.125), lh:new THREE.Vector3(-0.012,-0.025,-0.25) };
      }
      { // 4. P-12 Tactical Pistol (Beveled chamfered slide + stippled grip + tactical rail light + undercut trigger guard + exposed hammer)
        const g = new THREE.Group(); g.visible = false;
        g.add(new THREE.Mesh(createProfileGeo([[-0.162,0.016],[0.068,0.016],[0.08,-0.005],[0.062,-0.018],[-0.05,-0.02],[-0.075,-0.01],[-0.162,-0.01]], 0.04, 0.004), vmPoly));
        const tl = new THREE.Mesh(createBeveledBlockGeo(0.032,0.024,0.068,0.003), vmBlued); tl.position.set(0,-0.022,-0.125);
        const tBez = new THREE.Mesh(new THREE.CylinderGeometry(0.011,0.011,0.014,12).rotateX(Math.PI/2), vmAlloy); tBez.position.set(0,-0.022,-0.158);
        const tLens = new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,0.004,12).rotateX(Math.PI/2), vmAccent); tLens.position.set(0,-0.022,-0.165); g.add(tl, tBez, tLens);
        const blt = new THREE.Group();
        blt.add(new THREE.Mesh(createProfileGeo([[-0.16,0.016],[0.086,0.016],[0.084,0.044],[-0.158,0.044]], 0.044, 0.004), vmAlloy));
        blt.add(new THREE.Mesh(createProfileGeo([[-0.156,0.042],[0.082,0.042],[0.078,0.058],[-0.15,0.058]], 0.032, 0.004), vmAlloy));
        for (let s=0;s<5;s++) { const rb=new THREE.Mesh(new THREE.BoxGeometry(0.046,0.022,0.004), vmDark); rb.position.set(0,0.03,0.028+s*0.01); blt.add(rb); }
        addEjectionPort(blt, 0.021, 0.04, -0.025, 0.048, 0.014, vmChrome);
        blt.position.set(0,0,-0.01); g.add(blt);
        const hm = new THREE.Mesh(createProfileGeo([[0.074,0.02],[0.092,0.042],[0.098,0.036],[0.082,0.012]], 0.008, 0.0015), vmSteel); g.add(hm);
        const br = new THREE.Group();
        br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.0095,0.01,0.082,12), vmChrome));
        addBore(br, 0.009, new THREE.Vector3(0,-0.041,0));
        br.rotation.x=Math.PI/2; br.position.set(0,0.036,-0.19); g.add(br);
        const cmp = makeVmComp(0.036,-0.24,0.72); g.add(cmp);
        const sup = makeVmSup(0.036,-0.28,0.018,0.14,vmPoly); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.058, ironSightY:0.069, opticSightY:0.081, opticZ:-0.01, ironRearZ:0.065, ironFrontZ:-0.155, adsZ:-0.31, scale:0.74 });
        g.add(new THREE.Mesh(createProfileGeo([[0.012,-0.014],[0.068,-0.014],[0.095,-0.132],[0.038,-0.132]], 0.036, 0.006), vmPoly));
        g.add(new THREE.Mesh(createProfileGeo([[0.02,-0.028],[0.064,-0.028],[0.086,-0.118],[0.042,-0.118]], 0.04, 0.003), vmGrip));
        addTriggerAsm(g, -0.016, -0.008, vmPoly, vmChrome, 0.85);
        const mag = new THREE.Group();
        mag.add(new THREE.Mesh(createBeveledBlockGeo(0.028,0.11,0.04,0.003), vmSkin));
        const mb = new THREE.Mesh(createBeveledBlockGeo(0.034,0.014,0.046,0.003), vmAlloy); mb.position.y=-0.055; mag.add(mb);
        mag.position.set(0,-0.082,0.052); mag.rotation.x=0.24; g.add(mag);
        gunC.add(g);
        vmWeapons.pistol = { g, mag, blt, br, sup, cmp, sight, st:null, bZ:-0.19, bLen:0.08, mZ:-0.23, muzzle:new THREE.Vector3(0,0.036,-0.24), hipPos:new THREE.Vector3(0.19,-0.175,-0.40), hipRot:new THREE.Euler(0.01,0.035,-0.015), adsPos:new THREE.Vector3(0,-0.081,-0.31), rh:new THREE.Vector3(0.005,-0.062,0.048), lh:new THREE.Vector3(-0.022,-0.075,0.042) };
      }
      { // 5. Viper-9 Compact SMG (KRISS Vector super-V angled chassis + sliding PDW stock + ribbed vert grip + canted stick mag)
        const g = new THREE.Group(); g.visible = false;
        const st = new THREE.Group();
        [-0.025,0.025].forEach(sx => { const rd=new THREE.Mesh(new THREE.CylinderGeometry(0.0055,0.0055,0.21,10).rotateX(Math.PI/2), vmAlloy); rd.position.set(sx,0.018,0.22); st.add(rd); });
        const wb = new THREE.Mesh(createProfileGeo([[0.315,0.035],[0.335,0.035],[0.335,-0.055],[0.31,-0.055]], 0.058, 0.005), vmGrip); st.add(wb); g.add(st);
        g.add(new THREE.Mesh(createProfileGeo([[-0.255,-0.018],[-0.175,-0.095],[-0.08,-0.095],[0.02,-0.036],[0.14,-0.036],[0.145,0.026],[-0.255,0.026]], 0.052, 0.005), vmBlued));
        const up = new THREE.Mesh(createBeveledBlockGeo(0.056,0.024,0.36,0.004), vmSteel); up.position.set(0,0.032,-0.05); g.add(up);
        const tr = new THREE.Mesh(createBeveledBlockGeo(0.06,0.013,0.25,0.002), vmSkin); tr.position.set(0,0.012,-0.07); g.add(tr);
        addPicatinny(g, 0.044, -0.22, 0.12, 0.024, vmAlloy);
        addTriggerAsm(g, -0.036, 0.035);
        addEjectionPort(g, 0.029, 0.028, -0.05, 0.052, 0.015);
        const fg = new THREE.Group();
        fg.add(new THREE.Mesh(new THREE.CylinderGeometry(0.0155,0.0135,0.082,12), vmGrip));
        for (let r=-1;r<=1;r++) { const rg=new THREE.Mesh(new THREE.TorusGeometry(0.0155,0.0025,6,12).rotateX(Math.PI/2), vmSteel); rg.position.y=r*0.02; fg.add(rg); }
        fg.position.set(0,-0.062,-0.22); g.add(fg);
        const br = new THREE.Group();
        br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.0185,0.14,14), vmAlloy));
        addBore(br, 0.013, new THREE.Vector3(0,-0.07,0));
        br.rotation.x=Math.PI/2; br.position.set(0,0.01,-0.32); g.add(br);
        const cmp = makeVmComp(0.01,-0.4,0.9); g.add(cmp);
        const sup = makeVmSup(0.01,-0.47,0.022,0.16,vmPoly); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.053, ironSightY:0.072, opticSightY:0.084, opticZ:-0.03, ironRearZ:0.08, ironFrontZ:-0.21, adsZ:-0.24, scale:0.92 });
        g.add(new THREE.Mesh(createProfileGeo([[0.065,-0.036],[0.115,-0.036],[0.145,-0.142],[0.095,-0.142]], 0.038, 0.005), vmGrip));
        const mag = new THREE.Group();
        mag.add(new THREE.Mesh(createProfileGeo([[-0.04,0.085],[0.005,0.085],[-0.075,-0.115],[-0.118,-0.102]], 0.026, 0.003), vmSkin));
        const mPad = new THREE.Mesh(createBeveledBlockGeo(0.032,0.016,0.048,0.003), vmPoly); mPad.position.set(0,-0.11,-0.096); mPad.rotation.x=0.35; mag.add(mPad);
        mag.position.set(0,-0.135,-0.115); g.add(mag);
        const blt = new THREE.Mesh(new THREE.CylinderGeometry(0.0085,0.0085,0.034,10).rotateZ(Math.PI/2), vmAlloy); blt.position.set(-0.038,0.022,-0.16); g.add(blt);
        gunC.add(g);
        vmWeapons.smg = { g, mag, blt, br, sup, cmp, sight, st, bZ:-0.32, bLen:0.14, mZ:-0.39, muzzle:new THREE.Vector3(0,0.01,-0.41), hipPos:new THREE.Vector3(0.185,-0.175,-0.35), hipRot:new THREE.Euler(0.012,0.045,-0.025), adsPos:new THREE.Vector3(0,-0.084,-0.24), rh:new THREE.Vector3(0.005,-0.068,0.09), lh:new THREE.Vector3(-0.008,-0.055,-0.22) };
      }
      { // 6. Kestrel-3 Bullpup Burst (FAMAS carry handle + knuckle guard + cheek riser + bayonet lug + bullpup mag)
        const g = new THREE.Group(); g.visible = false;
        const st = new THREE.Mesh(createProfileGeo([[0.08,-0.055],[0.36,-0.068],[0.37,0.05],[0.06,0.048]], 0.064, 0.006), vmPoly); g.add(st);
        const bp = new THREE.Mesh(createBeveledBlockGeo(0.062,0.114,0.018,0.004), vmGrip); bp.position.set(0,-0.008,0.372); g.add(bp);
        g.add(new THREE.Mesh(createProfileGeo([[-0.38,-0.024],[-0.34,0.036],[0.08,0.046],[0.08,-0.045],[-0.14,-0.042]], 0.056, 0.005), vmSteel));
        g.add(new THREE.Mesh(createProfileGeo([[-0.29,0.036],[-0.23,0.082],[0.22,0.082],[0.26,0.046]], 0.036, 0.004, [[[-0.21,0.046],[-0.19,0.068],[0.17,0.068],[0.19,0.046]]]), vmBlued));
        addPicatinny(g, 0.082, -0.22, 0.21, 0.024, vmAlloy);
        g.add(new THREE.Mesh(createProfileGeo([[-0.08,-0.038],[0.01,-0.038],[0.03,-0.145],[-0.02,-0.145],[-0.075,-0.075]], 0.026, 0.004, [[[-0.055,-0.05],[-0.01,-0.05],[0.005,-0.12],[-0.025,-0.12]]]), vmAccent));
        const ac = new THREE.Mesh(createBeveledBlockGeo(0.06,0.016,0.34,0.003), vmSkin); ac.position.set(0,0.015,-0.15); g.add(ac);
        addTriggerAsm(g, -0.04, -0.008);
        addEjectionPort(g, 0.03, 0.02, 0.14, 0.06, 0.016);
        const br = new THREE.Group();
        br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.015,0.28,14), vmAlloy));
        const bRing = new THREE.Mesh(new THREE.CylinderGeometry(0.016,0.016,0.022,12), vmSteel); bRing.position.y = -0.04; br.add(bRing);
        addBore(br, 0.0115, new THREE.Vector3(0,-0.14,0));
        br.rotation.x=Math.PI/2; br.position.set(0,0.016,-0.51); g.add(br);
        const cmp = makeVmComp(0.016,-0.66); g.add(cmp);
        const sup = makeVmSup(0.016,-0.71,0.023,0.18,vmPoly); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.091, ironSightY:0.11, opticSightY:0.124, opticZ:-0.04, ironRearZ:0.14, ironFrontZ:-0.21, adsZ:-0.22 });
        g.add(new THREE.Mesh(createProfileGeo([[0.01,-0.038],[0.058,-0.038],[0.085,-0.145],[0.032,-0.145]], 0.04, 0.005), vmGrip));
        const mag = new THREE.Mesh(createProfileGeo([[0.18,0.065],[0.24,0.065],[0.255,-0.09],[0.195,-0.09]], 0.038, 0.004), vmSkin); mag.position.y=-0.115; g.add(mag);
        const blt = new THREE.Mesh(createBeveledBlockGeo(0.018,0.014,0.062,0.002), vmChrome); blt.position.set(0,0.058,-0.14); g.add(blt);
        gunC.add(g);
        vmWeapons.burst = { g, mag, blt, br, sup, cmp, sight, st, bZ:-0.51, bLen:0.28, mZ:-0.66, muzzle:new THREE.Vector3(0,0.016,-0.68), hipPos:new THREE.Vector3(0.20,-0.185,-0.37), hipRot:new THREE.Euler(0.014,0.04,-0.018), adsPos:new THREE.Vector3(0,-0.124,-0.22), rh:new THREE.Vector3(0.005,-0.072,0.045), lh:new THREE.Vector3(-0.012,-0.026,-0.26) };
      }
      { // 7. Titan-60 Heavy LMG (Hinged feed tray cover + ventilated heat shroud + bipod + carry handle + brass link belt)
        const g = new THREE.Group(); g.visible = false;
        const st = new THREE.Mesh(createProfileGeo([[0.16,0.04],[0.40,0.04],[0.41,-0.095],[0.35,-0.095],[0.28,-0.025],[0.16,-0.025]], 0.06, 0.006, [[[0.24,0.01],[0.34,0.01],[0.34,-0.045],[0.27,-0.015]]]), vmPoly); g.add(st);
        g.add(new THREE.Mesh(createBeveledBlockGeo(0.088,0.106,0.42,0.006), vmSteel));
        const fc = new THREE.Mesh(createBeveledBlockGeo(0.092,0.026,0.23,0.004), vmAlloy); fc.position.set(0,0.065,0.01); g.add(fc);
        addPicatinny(g, 0.078, -0.095, 0.115, 0.028, vmSteel);
        addTriggerAsm(g, -0.054, 0.065);
        addEjectionPort(g, 0.045, 0.026, -0.04, 0.078, 0.022);
        const cs = new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,0.09,8), vmAlloy); cs.position.set(0.055,0.06,-0.23); cs.rotation.z=-0.55;
        const cg = new THREE.Mesh(new THREE.CylinderGeometry(0.014,0.014,0.11,12).rotateX(Math.PI/2), vmGrip); cg.position.set(0.088,0.095,-0.23); g.add(cs, cg);
        const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.04,0.042,0.34,12).rotateX(Math.PI/2), vmBlued); sh.position.set(0,0.012,-0.34); g.add(sh);
        for (let i=0;i<4;i++) {
          const z = -0.21-i*0.076;
          const bd=new THREE.Mesh(new THREE.TorusGeometry(0.0415,0.0038,6,12), vmAccent); bd.position.set(0,0.012,z); g.add(bd);
          const vent=new THREE.Mesh(new THREE.BoxGeometry(0.084,0.014,0.03), vmDark); vent.position.set(0,0.012,z-0.036); g.add(vent);
        }
        const gt = new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,0.36,12).rotateX(Math.PI/2), vmSteel); gt.position.set(0,-0.036,-0.35); g.add(gt);
        [-1,1].forEach(sd => { const lg=new THREE.Mesh(new THREE.CylinderGeometry(0.009,0.009,0.25,10).rotateX(Math.PI/2), vmSteel); lg.position.set(sd*0.052,-0.048,-0.37); g.add(lg); });
        const br = new THREE.Group();
        br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.018,0.021,0.36,14), vmAlloy));
        const fins = new THREE.Mesh(new THREE.CylinderGeometry(0.023,0.023,0.1,12), vmSteel); fins.position.y = 0.08; br.add(fins);
        addBore(br, 0.016, new THREE.Vector3(0,-0.18,0));
        br.rotation.x=Math.PI/2; br.position.set(0,0.022,-0.62); g.add(br);
        const cmp = makeVmComp(0.022,-0.82,1.3); g.add(cmp);
        const sup = makeVmSup(0.022,-0.88,0.029,0.2,vmPoly); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.087, ironSightY:0.106, opticSightY:0.122, opticZ:0.02, ironRearZ:0.11, ironFrontZ:-0.45, adsZ:-0.24, scale:1.05 });
        const gr = new THREE.Mesh(createProfileGeo([[0.08,-0.05],[0.13,-0.05],[0.165,-0.15],[0.112,-0.155]], 0.046, 0.005), vmGrip); g.add(gr);
        const mag = new THREE.Group();
        mag.add(new THREE.Mesh(createBeveledBlockGeo(0.135,0.14,0.12,0.006), vmSkin));
        const mLatch = new THREE.Mesh(createBeveledBlockGeo(0.02,0.05,0.08,0.003), vmAlloy); mLatch.position.set(0.068,0.02,0); mag.add(mLatch);
        for (let c=0;c<6;c++) {
          const rd=new THREE.Mesh(new THREE.CylinderGeometry(0.0055,0.006,0.056,8).rotateX(Math.PI/2), vmBrass); rd.position.set(-0.068,0.075+c*0.015,-0.01+(c%2)*0.003);
          const tip=new THREE.Mesh(new THREE.ConeGeometry(0.0055,0.016,8).rotateX(-Math.PI/2), vmChrome); tip.position.set(-0.068,0.075+c*0.015,-0.044); mag.add(rd, tip);
        }
        mag.position.set(0,-0.12,-0.05); g.add(mag);
        const blt = new THREE.Mesh(createBeveledBlockGeo(0.024,0.02,0.076,0.003), vmChrome); blt.position.set(0.046,0.028,-0.04); g.add(blt);
        gunC.add(g);
        vmWeapons.lmg = { g, mag, blt, br, sup, cmp, sight, st, bZ:-0.62, bLen:0.36, mZ:-0.81, muzzle:new THREE.Vector3(0,0.022,-0.84), hipPos:new THREE.Vector3(0.22,-0.205,-0.35), hipRot:new THREE.Euler(0.018,0.038,-0.02), adsPos:new THREE.Vector3(0,-0.122,-0.24), rh:new THREE.Vector3(0.008,-0.078,0.12), lh:new THREE.Vector3(-0.015,-0.038,-0.31) };
      }
      { // 8. R-44 Magnum Revolver (Curved walnut grip + 6-shot fluted cylinder + ventilated rib underlug barrel + hammer spur)
        const g = new THREE.Group(); g.visible = false;
        g.add(new THREE.Mesh(createProfileGeo([[-0.08,0.045],[0.055,0.045],[0.07,0.02],[0.045,-0.025],[-0.08,-0.025],[-0.08,-0.01],[0.02,-0.01],[0.02,0.034],[-0.08,0.034]], 0.032, 0.004), vmAlloy));
        g.add(new THREE.Mesh(createProfileGeo([[0.02,-0.012],[0.065,-0.008],[0.105,-0.118],[0.055,-0.13],[0.035,-0.068]], 0.038, 0.006), vmWood));
        const gm = new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,0.041,10).rotateZ(Math.PI/2), vmSkin); gm.position.set(0,-0.068,0.062); g.add(gm);
        addTriggerAsm(g, -0.024, -0.005, vmAlloy, vmChrome, 0.85);
        const mag = new THREE.Group(); mag.add(new THREE.Mesh(new THREE.CylinderGeometry(0.031,0.031,0.066,18).rotateX(Math.PI/2), vmSteel));
        for (let k=0;k<6;k++) {
          const a=(k/6)*Math.PI*2, fl=new THREE.Mesh(new THREE.CylinderGeometry(0.0072,0.0072,0.058,8).rotateX(Math.PI/2), vmDark); fl.position.set(Math.cos(a)*0.029,Math.sin(a)*0.029,0);
          const pr=new THREE.Mesh(new THREE.CylinderGeometry(0.0058,0.0058,0.069,8).rotateX(Math.PI/2), vmBrass); pr.position.set(Math.cos(a)*0.018,Math.sin(a)*0.018,0); mag.add(fl, pr);
        }
        mag.position.set(0,0.014,-0.025); g.add(mag);
        const br = new THREE.Group(); br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.017,0.17,12), vmAlloy));
        const ul = new THREE.Mesh(createBeveledBlockGeo(0.022,0.165,0.032,0.003), vmSteel); ul.position.z=0.016;
        const vr = new THREE.Mesh(createBeveledBlockGeo(0.016,0.168,0.012,0.002), vmBlued); vr.position.z=-0.016;
        br.add(ul, vr);
        for (let s=0;s<3;s++) { const sl=new THREE.Mesh(new THREE.BoxGeometry(0.024,0.022,0.006), vmDark); sl.position.set(0,-0.045+s*0.045,-0.016); br.add(sl); }
        addBore(br, 0.013, new THREE.Vector3(0,-0.085,0));
        br.rotation.x=Math.PI/2; br.position.set(0,0.03,-0.17); g.add(br);
        const cmp = makeVmComp(0.03,-0.265,0.78); g.add(cmp);
        const sup = makeVmSup(0.03,-0.31,0.019,0.14,vmPoly); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.052, ironSightY:0.064, opticSightY:0.076, opticZ:-0.05, ironRearZ:0.04, ironFrontZ:-0.24, adsZ:-0.30, scale:0.72 });
        const blt = new THREE.Mesh(createProfileGeo([[0.045,0.028],[0.068,0.054],[0.082,0.048],[0.058,0.018]], 0.012, 0.002), vmChrome); g.add(blt);
        gunC.add(g);
        vmWeapons.revolver = { g, mag, blt, br, sup, cmp, sight, st:null, bZ:-0.17, bLen:0.17, mZ:-0.255, muzzle:new THREE.Vector3(0,0.03,-0.265), hipPos:new THREE.Vector3(0.195,-0.175,-0.39), hipRot:new THREE.Euler(0.012,0.036,-0.016), adsPos:new THREE.Vector3(0,-0.076,-0.30), rh:new THREE.Vector3(0.005,-0.062,0.055), lh:new THREE.Vector3(-0.022,-0.074,0.05) };
      }
      { // 9. VX-19 Machine Pistol (Beveled PDW receiver + vented upper shroud + folding foregrip + extended stick mag)
        const g = new THREE.Group(); g.visible = false;
        const up = new THREE.Mesh(createProfileGeo([[-0.17,-0.002],[0.09,-0.002],[0.09,0.052],[-0.165,0.052]], 0.05, 0.005), vmBlued);
        const fb = new THREE.Mesh(createBeveledBlockGeo(0.054,0.008,0.23,0.002), vmAlloy); fb.position.set(0,0.054,-0.04);
        const tr = new THREE.Mesh(createBeveledBlockGeo(0.054,0.014,0.2,0.002), vmAccent); tr.position.set(0,0.026,-0.04); g.add(up, fb, tr);
        addPicatinny(g, 0.056, -0.15, 0.075, 0.024, vmSteel);
        addTriggerAsm(g, -0.005, -0.004, vmPoly, vmChrome, 0.85);
        addEjectionPort(g, 0.026, 0.034, -0.04, 0.05, 0.015);
        const br = new THREE.Group();
        br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.019,0.021,0.13,12), vmSteel));
        const bCol = new THREE.Mesh(new THREE.CylinderGeometry(0.023,0.023,0.02,10), vmAlloy); bCol.position.y = 0.045; br.add(bCol);
        addBore(br, 0.015, new THREE.Vector3(0,-0.065,0));
        br.rotation.x=Math.PI/2; br.position.set(0,0.028,-0.225); g.add(br);
        const cmp = makeVmComp(0.028,-0.30,0.78); g.add(cmp);
        const sup = makeVmSup(0.028,-0.34,0.021,0.14,vmPoly); g.add(sup);
        g.add(new THREE.Mesh(createProfileGeo([[0.01,0.004],[0.068,0.004],[0.088,-0.115],[0.032,-0.115]], 0.038, 0.005), vmGrip));
        const sp = new THREE.Group();
        sp.add(new THREE.Mesh(new THREE.CylinderGeometry(0.011,0.009,0.075,10), vmGrip));
        for (let r=-1;r<=1;r++) { const rg=new THREE.Mesh(new THREE.TorusGeometry(0.0115,0.002,6,10).rotateX(Math.PI/2), vmSteel); rg.position.y=r*0.018; sp.add(rg); }
        sp.position.set(0,-0.035,-0.14); g.add(sp);
        const mag = new THREE.Group();
        mag.add(new THREE.Mesh(createBeveledBlockGeo(0.028,0.195,0.038,0.003), vmSkin));
        const bp = new THREE.Mesh(createBeveledBlockGeo(0.034,0.016,0.046,0.003), vmPoly); bp.position.y=-0.098; mag.add(bp);
        mag.position.set(0,-0.125,0.055); mag.rotation.x=0.22; g.add(mag);
        const blt = new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,0.03,10).rotateZ(Math.PI/2), vmChrome); blt.position.set(-0.034,0.034,-0.06); g.add(blt);
        const sight = buildVmSight(g, { mountY:0.064, ironSightY:0.075, opticSightY:0.086, opticZ:-0.01, ironRearZ:0.068, ironFrontZ:-0.155, adsZ:-0.30, scale:0.74 });
        gunC.add(g);
        vmWeapons.autopistol = { g, mag, blt, br, sup, cmp, sight, st:null, bZ:-0.225, bLen:0.13, mZ:-0.29, muzzle:new THREE.Vector3(0,0.028,-0.30), hipPos:new THREE.Vector3(0.19,-0.175,-0.39), hipRot:new THREE.Euler(0.01,0.038,-0.016), adsPos:new THREE.Vector3(0,-0.086,-0.30), rh:new THREE.Vector3(0.005,-0.06,0.048), lh:new THREE.Vector3(-0.008,-0.045,-0.14) };
      }
      { // 10. S-2 Shorty Sawed-Off Double Barrel (Engraved boxlock action + twin hammers + walnut coach grip & forend + twin tapered barrels)
        const g = new THREE.Group(); g.visible = false;
        const rc = new THREE.Mesh(createProfileGeo([[-0.095,-0.02],[0.06,-0.022],[0.075,0.01],[0.045,0.034],[-0.095,0.034]], 0.064, 0.005), vmSteel); g.add(rc);
        const sp = new THREE.Mesh(createBeveledBlockGeo(0.068,0.03,0.09,0.003), vmAlloy); sp.position.set(0,0.008,-0.02); g.add(sp);
        addTriggerAsm(g, -0.022, 0.035, vmSteel, vmBrass, 0.9);
        g.add(new THREE.Mesh(createProfileGeo([[0.045,0.02],[0.13,-0.015],[0.175,-0.105],[0.125,-0.125],[0.065,-0.045]], 0.044, 0.008), vmWood));
        g.add(new THREE.Mesh(createProfileGeo([[-0.25,-0.018],[-0.095,-0.018],[-0.095,0.014],[-0.245,0.012]], 0.06, 0.007), vmWood));
        const br = new THREE.Group();
        [-0.0175,0.0175].forEach(bx => {
          const p=new THREE.Mesh(new THREE.CylinderGeometry(0.0155,0.0178,0.27,14), vmBlued); p.position.x=bx; br.add(p);
          addBore(br, 0.014, new THREE.Vector3(bx,-0.135,0));
        });
        const cr = new THREE.Mesh(createBeveledBlockGeo(0.014,0.268,0.014,0.002), vmAlloy); cr.position.z=-0.014; br.add(cr);
        br.rotation.x=Math.PI/2; br.position.set(0,0.024,-0.22); g.add(br);
        const cmp = makeVmComp(0.024,-0.365,1.15); g.add(cmp);
        const sup = makeVmSup(0.024,-0.41,0.028,0.14,vmPoly,true); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.042, ironSightY:0.058, opticSightY:0.072, opticZ:-0.02, ironRearZ:0.045, ironFrontZ:-0.33, adsZ:-0.28, scale:0.78 });
        const mag = new THREE.Group();
        [-0.017,0.017].forEach(sx => {
          const rb=new THREE.Mesh(new THREE.CylinderGeometry(0.014,0.014,0.022,12).rotateX(Math.PI/2), vmBrass); rb.position.set(sx,0,0.018);
          const hl=new THREE.Mesh(new THREE.CylinderGeometry(0.013,0.013,0.036,12).rotateX(Math.PI/2), vmShell); hl.position.set(sx,0,-0.008); mag.add(rb, hl);
        });
        mag.position.set(0,0.024,-0.082); g.add(mag);
        const blt = new THREE.Mesh(createProfileGeo([[-0.01,0],[0.035,0],[0.04,0.014],[-0.01,0.01]], 0.016, 0.002), vmAccent); blt.position.set(0,0.034,0.015); g.add(blt);
        gunC.add(g);
        vmWeapons.sawnoff = { g, mag, blt, br, sup, cmp, sight, st:null, bZ:-0.22, bLen:0.27, mZ:-0.355, muzzle:new THREE.Vector3(0,0.024,-0.365), hipPos:new THREE.Vector3(0.20,-0.185,-0.37), hipRot:new THREE.Euler(0.014,0.04,-0.02), adsPos:new THREE.Vector3(0,-0.072,-0.28), rh:new THREE.Vector3(0.006,-0.056,0.11), lh:new THREE.Vector3(-0.01,-0.016,-0.18) };
      }
      { // 11. AK-74M Spectre (Stamped steel receiver + ribbed dust cover + wood/laminate handguard + angled gas block + cleaning rod + bakelite curved mag)
        const g = new THREE.Group(); g.visible = false;
        const st = new THREE.Group();
        const sArm = new THREE.Mesh(createProfileGeo(
          [[0.15,0.025],[0.38,0.025],[0.38,-0.085],[0.345,-0.085],[0.15,-0.01]],
          0.02, 0.003,
          [[[0.19,0.008],[0.35,0.008],[0.35,-0.062],[0.19,-0.008]]]
        ), vmSteel);
        const sPad = new THREE.Mesh(createBeveledBlockGeo(0.038,0.118,0.022,0.004), vmGrip); sPad.position.set(0,-0.03,0.388);
        st.add(sArm, sPad); g.add(st);
        g.add(new THREE.Mesh(createProfileGeo([[-0.18,-0.04],[0.16,-0.036],[0.16,0.042],[-0.16,0.042]], 0.056, 0.004), vmBlued));
        const dc = new THREE.Mesh(new THREE.CylinderGeometry(0.028,0.028,0.28,12,1,false,-Math.PI*0.45,Math.PI*0.9).rotateX(Math.PI/2), vmSteel);
        dc.rotation.z = -Math.PI/2; dc.position.set(0,0.032,0.01); g.add(dc);
        for (let r=0;r<4;r++) { const rib=new THREE.Mesh(new THREE.TorusGeometry(0.0285,0.0022,6,10,Math.PI*0.85), vmAlloy); rib.rotation.z=Math.PI*0.08; rib.position.set(0,0.032,-0.08+r*0.048); g.add(rib); }
        const hgL = new THREE.Mesh(createProfileGeo([[-0.41,-0.025],[-0.18,-0.035],[-0.18,0.008],[-0.405,0.008]], 0.054, 0.006), vmWood);
        const hgU = new THREE.Mesh(createBeveledBlockGeo(0.044,0.024,0.21,0.005), vmWood); hgU.position.set(0,0.026,-0.285);
        const hBand = new THREE.Mesh(createBeveledBlockGeo(0.056,0.046,0.02,0.003), vmBlued); hBand.position.set(0,0.006,-0.405);
        g.add(hgL, hgU, hBand);
        addPicatinny(g, 0.054, -0.10, 0.12, 0.024, vmAlloy);
        addTriggerAsm(g, -0.036, 0.068, vmSteel, vmChrome);
        addEjectionPort(g, 0.028, 0.026, -0.02, 0.068, 0.016, vmChrome);
        const fs = new THREE.Mesh(createProfileGeo([[-0.505,0.015],[-0.475,0.015],[-0.482,0.052],[-0.498,0.052]], 0.02, 0.002), vmSteel); g.add(fs);
        const br = new THREE.Group();
        const bPipe = new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.0145,0.26,14), vmSteel);
        const gTube = new THREE.Mesh(new THREE.CylinderGeometry(0.009,0.009,0.18,10), vmBlued); gTube.position.set(0,0.04,-0.022);
        const cRod = new THREE.Mesh(new THREE.CylinderGeometry(0.0035,0.0035,0.25,8), vmAlloy); cRod.position.set(0,0.01,0.018);
        br.add(bPipe, gTube, cRod); addBore(br, 0.011, new THREE.Vector3(0,-0.13,0));
        br.rotation.x = Math.PI/2; br.position.set(0,0.016,-0.54); g.add(br);
        const cmp = makeVmComp(0.016,-0.68); g.add(cmp);
        const sup = makeVmSup(0.016,-0.73,0.024,0.18,vmPoly); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.062, ironSightY:0.084, opticSightY:0.098, opticZ:0.01, ironRearZ:0.11, ironFrontZ:-0.49, adsZ:-0.25 });
        g.add(new THREE.Mesh(createProfileGeo([[0.09,-0.036],[0.14,-0.036],[0.18,-0.15],[0.128,-0.155]], 0.038, 0.006), vmGrip));
        const mag = new THREE.Mesh(createProfileGeo([[-0.085,0.095],[-0.024,0.095],[-0.045,-0.03],[-0.095,-0.115],[-0.16,-0.09],[-0.11,-0.02]], 0.034, 0.004), vmSkin); mag.position.set(0,-0.13,-0.02); g.add(mag);
        const blt = new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,0.068,10).rotateX(Math.PI/2), vmChrome); blt.position.set(0.034,0.024,0.01); g.add(blt);
        gunC.add(g);
        vmWeapons.ak74 = { g, mag, blt, br, sup, cmp, sight, st, bZ:-0.54, bLen:0.26, mZ:-0.67, muzzle:new THREE.Vector3(0,0.016,-0.70), hipPos:new THREE.Vector3(0.20,-0.185,-0.37), hipRot:new THREE.Euler(0.015,0.042,-0.02), adsPos:new THREE.Vector3(0,-0.098,-0.25), rh:new THREE.Vector3(0.005,-0.072,0.12), lh:new THREE.Vector3(-0.012,-0.022,-0.28) };
      }
      { // 12. P90 Phantom (Swooped thumbhole P90 frame + top horizontal 50rd translucent-effect magazine with visible brass cartridges)
        const g = new THREE.Group(); g.visible = false;
        const st = new THREE.Mesh(createProfileGeo([[0.06,-0.06],[0.31,-0.064],[0.32,0.042],[0.06,0.042]], 0.058, 0.007), vmPoly); g.add(st);
        const bp = new THREE.Mesh(createBeveledBlockGeo(0.056,0.098,0.016,0.004), vmGrip); bp.position.set(0,-0.01,0.32); g.add(bp);
        g.add(new THREE.Mesh(createProfileGeo(
          [[-0.27,-0.02],[-0.19,-0.088],[-0.03,-0.088],[0.01,-0.036],[0.085,-0.036],[0.085,0.04],[-0.265,0.04]],
          0.054, 0.006, [[[-0.145,-0.02],[-0.055,-0.02],[-0.045,-0.068],[-0.135,-0.068]]]
        ), vmBlued));
        const shroud = new THREE.Mesh(createProfileGeo([[-0.24,0.035],[-0.04,0.035],[-0.04,0.075],[-0.21,0.075]], 0.046, 0.004), vmSteel); g.add(shroud);
        addPicatinny(g, 0.074, -0.21, -0.05, 0.024, vmAlloy);
        addTriggerAsm(g, -0.022, -0.09, vmPoly, vmChrome, 0.85);
        const mag = new THREE.Group();
        const mBody = new THREE.Mesh(createBeveledBlockGeo(0.05,0.024,0.29,0.004), vmSkin);
        const mStrip = new THREE.Mesh(createBeveledBlockGeo(0.053,0.008,0.24,0.002), vmAccent); mStrip.position.y = 0.008;
        mag.add(mBody, mStrip);
        for (let i=0;i<7;i++) { const rd=new THREE.Mesh(new THREE.CylinderGeometry(0.0045,0.0045,0.044,8).rotateZ(Math.PI/2), vmBrass); rd.position.set(0,0.011,-0.105+i*0.034); mag.add(rd); }
        mag.position.set(0,0.048,0.06); g.add(mag);
        const blt = new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.008,0.036,10).rotateZ(Math.PI/2), vmChrome); blt.position.set(-0.034,0.032,-0.12); g.add(blt);
        const br = new THREE.Group();
        br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.014,0.0165,0.15,14), vmAlloy));
        addBore(br, 0.012, new THREE.Vector3(0,-0.075,0));
        br.rotation.x = Math.PI/2; br.position.set(0,0.016,-0.32); g.add(br);
        const cmp = makeVmComp(0.016,-0.405,0.88); g.add(cmp);
        const sup = makeVmSup(0.016,-0.47,0.022,0.16,vmPoly); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.082, ironSightY:0.098, opticSightY:0.109, opticZ:-0.14, ironRearZ:-0.06, ironFrontZ:-0.21, adsZ:-0.23, scale:0.9 });
        gunC.add(g);
        vmWeapons.p90 = { g, mag, blt, br, sup, cmp, sight, st, bZ:-0.32, bLen:0.15, mZ:-0.395, muzzle:new THREE.Vector3(0,0.016,-0.41), hipPos:new THREE.Vector3(0.185,-0.175,-0.34), hipRot:new THREE.Euler(0.012,0.044,-0.02), adsPos:new THREE.Vector3(0,-0.109,-0.23), rh:new THREE.Vector3(0.005,-0.055,-0.07), lh:new THREE.Vector3(-0.01,-0.045,-0.21) };
      }
      { // 13. FAMAS-G2 Pulse (Sculpted bullpup chassis + raised Picatinny bridge + twin bipod legs + bayonet mount)
        const g = new THREE.Group(); g.visible = false;
        const st = new THREE.Mesh(createProfileGeo([[0.07,-0.052],[0.35,-0.06],[0.36,0.046],[0.06,0.046]], 0.06, 0.006), vmPoly); g.add(st);
        const bp = new THREE.Mesh(createBeveledBlockGeo(0.058,0.108,0.018,0.004), vmGrip); bp.position.set(0,-0.007,0.362); g.add(bp);
        g.add(new THREE.Mesh(createProfileGeo([[-0.365,-0.022],[-0.32,0.038],[0.07,0.046],[0.07,-0.042],[-0.13,-0.04]], 0.052, 0.005), vmBlued));
        const hood = new THREE.Mesh(createProfileGeo([[-0.24,0.048],[0.20,0.048],[0.19,0.074],[-0.23,0.074]], 0.036, 0.003), vmSteel);
        const rStr1 = new THREE.Mesh(createBeveledBlockGeo(0.026,0.022,0.044,0.002), vmPoly); rStr1.position.set(0,0.044,-0.19);
        const rStr2 = new THREE.Mesh(createBeveledBlockGeo(0.026,0.022,0.044,0.002), vmPoly); rStr2.position.set(0,0.044,0.14);
        g.add(hood, rStr1, rStr2);
        addPicatinny(g, 0.074, -0.22, 0.18, 0.024, vmAlloy);
        const ac = new THREE.Mesh(createBeveledBlockGeo(0.056,0.013,0.3,0.002), vmAccent); ac.position.set(0,0.014,-0.15); g.add(ac);
        addTriggerAsm(g, -0.04, -0.008);
        addEjectionPort(g, 0.028, 0.02, 0.14, 0.06, 0.016);
        [-1,1].forEach(sd => { const bp2=new THREE.Mesh(new THREE.CylinderGeometry(0.005,0.006,0.22,8).rotateX(Math.PI/2), vmAlloy); bp2.position.set(sd*0.03,0.022,-0.26); g.add(bp2); });
        const br = new THREE.Group();
        br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.0125,0.015,0.26,14), vmAlloy));
        addBore(br, 0.011, new THREE.Vector3(0,-0.13,0));
        br.rotation.x = Math.PI/2; br.position.set(0,0.016,-0.49); g.add(br);
        const cmp = makeVmComp(0.016,-0.635); g.add(cmp);
        const sup = makeVmSup(0.016,-0.68,0.022,0.18,vmPoly); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.083, ironSightY:0.102, opticSightY:0.116, opticZ:-0.02, ironRearZ:0.15, ironFrontZ:-0.21, adsZ:-0.22 });
        g.add(new THREE.Mesh(createProfileGeo([[0.01,-0.036],[0.056,-0.036],[0.08,-0.142],[0.03,-0.142]], 0.038, 0.005), vmGrip));
        const mag = new THREE.Mesh(createProfileGeo([[0.17,0.06],[0.23,0.06],[0.24,-0.095],[0.185,-0.095]], 0.036, 0.004), vmSkin); mag.position.y=-0.115; g.add(mag);
        const blt = new THREE.Mesh(createBeveledBlockGeo(0.018,0.014,0.058,0.002), vmChrome); blt.position.set(0.028,0.048,-0.12); g.add(blt);
        gunC.add(g);
        vmWeapons.famas = { g, mag, blt, br, sup, cmp, sight, st, bZ:-0.49, bLen:0.26, mZ:-0.62, muzzle:new THREE.Vector3(0,0.016,-0.65), hipPos:new THREE.Vector3(0.20,-0.185,-0.37), hipRot:new THREE.Euler(0.014,0.04,-0.018), adsPos:new THREE.Vector3(0,-0.116,-0.22), rh:new THREE.Vector3(0.005,-0.072,0.045), lh:new THREE.Vector3(-0.012,-0.026,-0.25) };
      }
      { // 14. SPAS-12 Combat Shotgun (Perforated ventilated heat shield + folding hook stock + twin tube + shell carrier)
        const g = new THREE.Group(); g.visible = false;
        const st = new THREE.Group();
        const sArm = new THREE.Mesh(createProfileGeo([[0.11,0.028],[0.36,0.032],[0.36,0.044],[0.11,0.044]], 0.042, 0.003), vmSteel);
        const sHook = new THREE.Mesh(createProfileGeo([[0.34,0.044],[0.36,0.044],[0.36,-0.065],[0.28,-0.08],[0.28,-0.062],[0.34,-0.048]], 0.044, 0.003), vmAlloy);
        st.add(sArm, sHook); g.add(st);
        g.add(new THREE.Mesh(createProfileGeo([[-0.185,-0.04],[0.13,-0.04],[0.13,0.044],[-0.185,0.044]], 0.064, 0.005), vmBlued));
        addPicatinny(g, 0.044, -0.15, 0.1, 0.024, vmAlloy);
        addTriggerAsm(g, -0.04, 0.025);
        addEjectionPort(g, 0.033, 0.018, -0.02, 0.076, 0.02);
        g.add(new THREE.Mesh(createProfileGeo([[0.06,-0.038],[0.12,-0.038],[0.155,-0.145],[0.105,-0.145]], 0.04, 0.005), vmGrip));
        const shroud = new THREE.Mesh(createProfileGeo([[-0.48,-0.005],[-0.17,-0.005],[-0.17,0.045],[-0.46,0.042]], 0.06, 0.005), vmSteel); g.add(shroud);
        for (let i=0;i<5;i++) {
          const z = -0.20 - i*0.054;
          const sl=new THREE.Mesh(new THREE.BoxGeometry(0.064,0.01,0.022), vmDark); sl.position.set(0,0.032,z); g.add(sl);
          const ac=new THREE.Mesh(new THREE.BoxGeometry(0.063,0.005,0.018), vmAccent); ac.position.set(0,0.012,z); g.add(ac);
        }
        const br = new THREE.Group();
        br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.0175,0.021,0.46,14), vmAlloy));
        const mt = new THREE.Mesh(new THREE.CylinderGeometry(0.015,0.015,0.42,12), vmBlued); mt.position.z=0.036; br.add(mt);
        addBore(br, 0.0155, new THREE.Vector3(0,-0.23,0));
        br.rotation.x=Math.PI/2; br.position.set(0,0.024,-0.42); g.add(br);
        const cmp = makeVmComp(0.024,-0.66,1.25); g.add(cmp);
        const sup = makeVmSup(0.024,-0.71,0.028,0.18,vmPoly,true); g.add(sup);
        const blt = new THREE.Mesh(createBeveledBlockGeo(0.022,0.016,0.072,0.003), vmChrome); blt.position.set(0.034,0.02,-0.02); g.add(blt);
        const sight = buildVmSight(g, { mountY:0.053, ironSightY:0.071, opticSightY:0.088, opticZ:-0.01, ironRearZ:0.08, ironFrontZ:-0.58, adsZ:-0.26, scale:0.96 });
        const mag = new THREE.Group();
        for (let i=0;i<4;i++) {
          const sb=new THREE.Mesh(new THREE.CylinderGeometry(0.0078,0.0078,0.04,10), vmShell); sb.position.set(-0.04,0.008,-0.08+i*0.032);
          const sr=new THREE.Mesh(new THREE.CylinderGeometry(0.0085,0.0085,0.012,10), vmBrass); sr.position.set(-0.04,-0.015,-0.08+i*0.032); mag.add(sb,sr);
        }
        g.add(mag);
        gunC.add(g);
        vmWeapons.autoshotgun = { g, mag, blt, br, sup, cmp, sight, st, bZ:-0.42, bLen:0.46, mZ:-0.65, muzzle:new THREE.Vector3(0,0.024,-0.66), hipPos:new THREE.Vector3(0.21,-0.195,-0.36), hipRot:new THREE.Euler(0.015,0.04,-0.02), adsPos:new THREE.Vector3(0,-0.088,-0.26), rh:new THREE.Vector3(0.005,-0.068,0.12), lh:new THREE.Vector3(-0.01,-0.025,-0.32) };
      }
      { // 15. M14 EBR Marksman (CNC skeletonized chassis + twin-rod telescopic stock + cheek rest + fluted barrel + bipod)
        const g = new THREE.Group(); g.visible = false;
        const st = new THREE.Group();
        [-0.024,0.024].forEach(sx => { const r=new THREE.Mesh(new THREE.CylinderGeometry(0.006,0.006,0.23,10).rotateX(Math.PI/2), vmAlloy); r.position.set(sx,0.015,0.25); st.add(r); });
        const bPad = new THREE.Mesh(createBeveledBlockGeo(0.052,0.11,0.024,0.004), vmGrip); bPad.position.set(0,-0.015,0.368);
        const ck = new THREE.Mesh(createBeveledBlockGeo(0.048,0.024,0.11,0.004), vmPoly); ck.position.set(0,0.035,0.27);
        st.add(bPad, ck); g.add(st);
        g.add(new THREE.Mesh(createProfileGeo([[-0.31,-0.024],[-0.20,-0.038],[0.14,-0.038],[0.14,0.04],[-0.29,0.038]], 0.054, 0.005), vmAlloy));
        const tr = new THREE.Mesh(createBeveledBlockGeo(0.06,0.02,0.34,0.003), vmSteel); tr.position.set(0,0.016,-0.11); g.add(tr);
        addPicatinny(g, 0.04, -0.28, 0.12, 0.026, vmSteel);
        addTriggerAsm(g, -0.038, 0.055);
        addEjectionPort(g, 0.029, 0.026, -0.02, 0.072, 0.018);
        [-1,1].forEach(sd => { const lg=new THREE.Mesh(new THREE.CylinderGeometry(0.007,0.0085,0.18,10).rotateX(Math.PI/2-0.16), vmBlued); lg.position.set(sd*0.038,-0.036,-0.32); g.add(lg); });
        const br = new THREE.Group();
        br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.014,0.018,0.48,14), vmSteel));
        const gb = new THREE.Mesh(createBeveledBlockGeo(0.024,0.03,0.036,0.003), vmAlloy); gb.position.set(0,-0.06,-0.015); br.add(gb);
        addBore(br, 0.013, new THREE.Vector3(0,-0.24,0));
        br.rotation.x=Math.PI/2; br.position.set(0,0.02,-0.51); g.add(br);
        const cmp = makeVmComp(0.02,-0.76,1.1); g.add(cmp);
        const sup = makeVmSup(0.02,-0.82,0.025,0.2,vmPoly); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.049, ironSightY:0.069, opticSightY:0.09, opticZ:-0.04, ironRearZ:0.10, ironFrontZ:-0.42, adsZ:-0.23, scale:1.02 });
        g.add(new THREE.Mesh(createProfileGeo([[0.07,-0.036],[0.12,-0.036],[0.15,-0.145],[0.098,-0.145]], 0.038, 0.005), vmGrip));
        const mag = new THREE.Group();
        mag.add(new THREE.Mesh(createBeveledBlockGeo(0.034,0.135,0.08,0.003), vmSkin));
        const mp = new THREE.Mesh(createBeveledBlockGeo(0.038,0.014,0.086,0.003), vmAlloy); mp.position.y=-0.066; mag.add(mp);
        mag.position.set(0,-0.10,-0.06); g.add(mag);
        const blt = new THREE.Mesh(createBeveledBlockGeo(0.02,0.016,0.072,0.002), vmChrome); blt.position.set(0.03,0.026,-0.02); g.add(blt);
        gunC.add(g);
        vmWeapons.dmr = { g, mag, blt, br, sup, cmp, sight, st, bZ:-0.51, bLen:0.48, mZ:-0.75, muzzle:new THREE.Vector3(0,0.02,-0.77), hipPos:new THREE.Vector3(0.205,-0.185,-0.37), hipRot:new THREE.Euler(0.015,0.04,-0.02), adsPos:new THREE.Vector3(0,-0.09,-0.23), rh:new THREE.Vector3(0.005,-0.072,0.115), lh:new THREE.Vector3(-0.012,-0.024,-0.27) };
      }
      { // 16. X-09 Volt (Alien Bio-Plasma Carbine: swept mantis carapace + open rib cage + suspended plasma crystal + tri-mandible emitter)
        const g = new THREE.Group(); g.visible = false;
        const alienAnim = { rings: [], orbs: [] };
        const st = new THREE.Group();
        const stWing = new THREE.Mesh(createProfileGeo(
          [[0.12,0.036],[0.24,0.032],[0.38,0.044],[0.365,-0.015],[0.39,-0.095],[0.335,-0.092],[0.285,-0.038],[0.165,-0.018]],
          0.036, 0.004,
          [[[0.19,0.012],[0.315,0.014],[0.31,-0.032],[0.21,-0.008]]]
        ), am.chitin);
        st.add(stWing);
        for (const sd of [-1, 1]) addAlienTube(st, [[sd*0.014,-0.018,0.14],[sd*0.020,-0.045,0.24],[sd*0.012,-0.088,0.36]], 0.0048, am.carapace, 12, 6);
        const stNode = new THREE.Mesh(new THREE.OctahedronGeometry(0.011, 0), am.crystal); stNode.position.set(0, 0.004, 0.25); st.add(stNode);
        g.add(st);

        // Curved sculpted carapace upper spine + hollowed thorax
        g.add(new THREE.Mesh(createProfileGeo(
          [[-0.35,0.016],[-0.26,0.046],[-0.08,0.05],[-0.01,0.044],[0.12,0.046],[0.155,0.022],[0.125,-0.018],[0.03,-0.038],[-0.16,-0.034],[-0.32,-0.01]],
          0.048, 0.005,
          [[[-0.255,0.024],[-0.085,0.028],[-0.085,-0.008],[-0.255,-0.004]]]
        ), am.carapace));
        // Cheek fins & glowing bio-vein conduits flanking open chest
        for (const sd of [-1, 1]) {
          addAlienTube(g, [[sd*0.022, 0.032, 0.12],[sd*0.035, 0.018, -0.08],[sd*0.024, 0.022, -0.34]], 0.0062, am.chitin, 16, 7);
          addAlienTube(g, [[sd*0.026, 0.024, 0.10],[sd*0.038, 0.010, -0.08],[sd*0.027, 0.014, -0.32]], 0.0022, am.glow, 16, 5);
          addAlienTube(g, [[sd*0.022, -0.022, 0.06],[sd*0.030, -0.036, -0.14],[sd*0.020, -0.012, -0.33]], 0.0042, am.chitin, 14, 6);
        }
        // Suspended spinning crystal plasma core inside hollowed chest
        const coreGrp = new THREE.Group(); coreGrp.position.set(0, 0.012, -0.17);
        coreGrp.add(new THREE.Mesh(new THREE.OctahedronGeometry(0.014, 0), am.glowSolid));
        const coreCage = new THREE.Mesh(new THREE.IcosahedronGeometry(0.022, 0), am.wire);
        coreGrp.add(coreCage); g.add(coreGrp); alienAnim.orbs.push({ m: coreCage, ph: 0.4 });
        // Plasma spine conduit running into barrel throat
        const coreTube = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.009, 0.42, 10).rotateX(Math.PI/2), am.crystal);
        coreTube.position.set(0, 0.014, -0.15); g.add(coreTube);

        // Tri-mandible curved alien emitter barrel (no top prong so ADS stays 100% clear)
        const br = new THREE.Group();
        const bBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.0065, 0.0085, 0.25, 10), am.glowSolid); br.add(bBeam);
        const bWrap = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.014, 0.22, 10), am.wire); br.add(bWrap);
        for (const a of [Math.PI*0.5, -Math.PI*0.14, Math.PI*1.14]) {
          const mx = Math.cos(a), mz = Math.sin(a);
          addAlienTube(br, [[mx*0.024, 0.125, mz*0.024],[mx*0.034, 0.0, mz*0.034],[mx*0.017, -0.135, mz*0.017]], 0.0058, am.chitin, 14, 6);
          addAlienTube(br, [[mx*0.026, 0.11, mz*0.026],[mx*0.036, 0.0, mz*0.036],[mx*0.020, -0.12, mz*0.020]], 0.0018, am.glow, 12, 5);
        }
        // Open-top crescent accelerator collars
        for (const yOff of [-0.075, 0.035]) {
          const arc = new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.0032, 6, 18, Math.PI*1.45), am.glow);
          arc.rotation.x = Math.PI/2; arc.rotation.z = Math.PI*0.775; arc.position.y = yOff; br.add(arc);
        }
        br.rotation.x = Math.PI/2; br.position.set(0, 0.016, -0.49); g.add(br);

        // Floating animated emitter halo near forward barrel (open-crescent style ring)
        const ringGrp = new THREE.Group(); ringGrp.position.set(0, 0.016, -0.57);
        const rArc1 = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.0024, 6, 22, Math.PI*0.7), am.glow);
        const rArc2 = new THREE.Mesh(new THREE.TorusGeometry(0.036, 0.0024, 6, 22, Math.PI*0.7), am.glow); rArc2.rotation.z = Math.PI;
        ringGrp.add(rArc1, rArc2); g.add(ringGrp); alienAnim.rings.push({ m: ringGrp, ph: 0.2, sp: 1.4, z0: -0.57 });

        const cmp = makeAlienComp(0.016, -0.63, 1.0); g.add(cmp);
        const sup = makeAlienSup(0.016, -0.68, 0.024, 0.18); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.052, ironSightY:0.074, opticSightY:0.09, opticZ:-0.01, ironRearZ:0.12, ironFrontZ:-0.30, adsZ:-0.24, alien:true });

        // Curved claw grip & organic trigger arc
        g.add(new THREE.Mesh(createProfileGeo([[0.074,-0.034],[0.128,-0.028],[0.155,-0.088],[0.172,-0.152],[0.118,-0.152],[0.104,-0.085]], 0.036, 0.005), am.obsidian));
        for (const sd of [-1, 1]) addAlienTube(g, [[sd*0.019,-0.038,0.115],[sd*0.021,-0.095,0.135],[sd*0.015,-0.145,0.148]], 0.0022, am.glow, 10, 5);
        addAlienTrigger(g, -0.036, 0.058, 1);

        // Faceted alien crystal-pod magazine
        const mag = new THREE.Group();
        const mPod = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.013, 0.12, 6), am.crystal); mPod.rotation.x = -0.15; mag.add(mPod);
        const mTip = new THREE.Mesh(new THREE.ConeGeometry(0.014, 0.034, 6), am.glowSolid); mTip.position.set(0, -0.074, -0.01); mTip.rotation.x = Math.PI - 0.15; mag.add(mTip);
        for (const sd of [-1, 1]) addAlienTube(mag, [[sd*0.02,0.052,0.012],[sd*0.024,-0.01,0],[sd*0.015,-0.068,-0.012]], 0.004, am.chitin, 10, 6);
        mag.position.set(0, -0.095, -0.04); g.add(mag);

        // Floating dorsal plasma prism shuttle (bolt)
        const blt = new THREE.Group(); blt.position.set(0, 0.038, -0.03);
        const bPrism = new THREE.Mesh(new THREE.OctahedronGeometry(0.012, 0), am.glowSolid); bPrism.scale.set(1.1, 0.65, 2.8); blt.add(bPrism);
        g.add(blt);

        gunC.add(g);
        vmWeapons.plasma = { g, mag, blt, br, sup, cmp, sight, st, alienAnim, bZ:-0.49, bLen:0.26, mZ:-0.62, muzzle:new THREE.Vector3(0,0.016,-0.64), hipPos:new THREE.Vector3(0.20,-0.185,-0.37), hipRot:new THREE.Euler(0.015,0.042,-0.02), adsPos:new THREE.Vector3(0,-0.09,-0.24), rh:new THREE.Vector3(0.005,-0.072,0.11), lh:new THREE.Vector3(-0.012,-0.022,-0.27) };
      }
      { // 17. ARC-7 Railcarbine (Alien Bullpup Rail-Lance: mantis dorsal arch + open plasma spine + forked pincer lance)
        const g = new THREE.Group(); g.visible = false;
        const alienAnim = { rings: [], orbs: [] };
        const st = new THREE.Mesh(createProfileGeo(
          [[0.075,-0.044],[0.21,-0.056],[0.365,-0.068],[0.375,0.038],[0.26,0.052],[0.07,0.046]],
          0.052, 0.006,
          [[[0.14,0.018],[0.30,0.015],[0.30,-0.024],[0.15,-0.018]]]
        ), am.chitin);
        g.add(st);
        const bpCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.016, 0), am.crystal); bpCore.scale.set(1.2, 0.9, 2.1); bpCore.position.set(0, 0.004, 0.24); g.add(bpCore);

        // Swept predatory bullpup carapace + mantis upper arch
        g.add(new THREE.Mesh(createProfileGeo(
          [[-0.39,-0.006],[-0.31,0.042],[-0.15,0.062],[0.08,0.056],[0.085,-0.04],[0.0,-0.038],[-0.16,-0.038],[-0.33,-0.024]],
          0.046, 0.005,
          [[[-0.29,0.022],[-0.08,0.038],[-0.08,0.005],[-0.29,0.004]]]
        ), am.carapace));
        for (const sd of [-1, 1]) {
          addAlienTube(g, [[sd*0.024,0.038,0.08],[sd*0.034,0.028,-0.16],[sd*0.022,0.018,-0.38]], 0.005, am.chitin, 16, 6);
          addAlienTube(g, [[sd*0.026,0.022,0.08],[sd*0.035,0.016,-0.16],[sd*0.024,0.012,-0.36]], 0.0022, am.glow, 16, 5);
        }
        addAlienTrigger(g, -0.038, -0.008, 1);

        // Twin-forked curved pincer lance + open-top accelerator arcs
        const br = new THREE.Group();
        const bSpine = new THREE.Mesh(new THREE.CylinderGeometry(0.0055, 0.0075, 0.33, 10), am.glowSolid); br.add(bSpine);
        for (const sd of [-1, 1]) {
          addAlienTube(br, [[sd*0.018, 0.165, 0.004],[sd*0.030, 0.02, -0.006],[sd*0.015, -0.17, 0.002]], 0.0062, am.chitin, 16, 6);
          addAlienTube(br, [[sd*0.021, 0.145, -0.008],[sd*0.032, 0.02, -0.014],[sd*0.018, -0.15, -0.006]], 0.002, am.glow, 14, 5);
        }
        for (let i = 0; i < 3; i++) {
          const arc = new THREE.Mesh(new THREE.TorusGeometry(0.028 - i*0.0025, 0.003, 6, 18, Math.PI*1.35), am.glow);
          arc.rotation.x = Math.PI/2; arc.rotation.z = Math.PI*0.825; arc.position.y = 0.09 - i*0.10; br.add(arc);
        }
        br.rotation.x = Math.PI/2; br.position.set(0, 0.018, -0.52); g.add(br);

        const ringGrp = new THREE.Group(); ringGrp.position.set(0, 0.018, -0.60);
        const rA1 = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.0022, 6, 20, Math.PI*0.65), am.glow);
        const rA2 = new THREE.Mesh(new THREE.TorusGeometry(0.034, 0.0022, 6, 20, Math.PI*0.65), am.glow); rA2.rotation.z = Math.PI;
        ringGrp.add(rA1, rA2); g.add(ringGrp); alienAnim.rings.push({ m: ringGrp, ph: 1.1, sp: -1.6, z0: -0.60 });

        const cmp = makeAlienComp(0.018, -0.71, 1.0); g.add(cmp);
        const sup = makeAlienSup(0.018, -0.76, 0.024, 0.18); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.064, ironSightY:0.086, opticSightY:0.102, opticZ:-0.03, ironRearZ:0.10, ironFrontZ:-0.30, adsZ:-0.23, alien:true });

        // Swept forward grip
        g.add(new THREE.Mesh(createProfileGeo([[0.012,-0.034],[0.06,-0.03],[0.088,-0.145],[0.036,-0.145]], 0.036, 0.005), am.obsidian));
        // Rear bullpup crystal spore-battery magazine
        const mag = new THREE.Group();
        const mBody = new THREE.Mesh(new THREE.CylinderGeometry(0.019, 0.015, 0.12, 6), am.crystal); mag.add(mBody);
        for (const sd of [-1, 1]) addAlienTube(mag, [[sd*0.022,0.055,0],[sd*0.025,0,0],[sd*0.018,-0.058,0]], 0.0042, am.chitin, 10, 6);
        mag.position.set(0, -0.105, 0.21); mag.rotation.x = 0.16; g.add(mag);

        const blt = new THREE.Mesh(new THREE.OctahedronGeometry(0.011, 0), am.glowSolid);
        blt.scale.set(0.9, 0.65, 2.4); blt.position.set(0, 0.044, -0.14); g.add(blt);

        gunC.add(g);
        vmWeapons.arc_burst = { g, mag, blt, br, sup, cmp, sight, st, alienAnim, bZ:-0.52, bLen:0.34, mZ:-0.69, muzzle:new THREE.Vector3(0,0.018,-0.71), hipPos:new THREE.Vector3(0.20,-0.185,-0.37), hipRot:new THREE.Euler(0.014,0.04,-0.018), adsPos:new THREE.Vector3(0,-0.102,-0.23), rh:new THREE.Vector3(0.005,-0.072,0.045), lh:new THREE.Vector3(-0.012,-0.026,-0.26) };
      }
      { // 18. HELIX-9 Cryo (Cold-Core Xeno PDW: nautilus carapace + counter-twisting cryo double-helix orb + trident needles)
        const g = new THREE.Group(); g.visible = false;
        const alienAnim = { rings: [], orbs: [], helices: [] };
        const st = new THREE.Group();
        for (const sd of [-1, 1]) {
          addAlienTube(st, [[sd*0.022,0.022,0.11],[sd*0.032,0.016,0.21],[sd*0.024,-0.018,0.305]], 0.0045, am.chitin, 10, 6);
        }
        const stClaw = new THREE.Mesh(createProfileGeo([[0.285,0.028],[0.32,0.018],[0.315,-0.062],[0.275,-0.056],[0.295,-0.015]], 0.046, 0.004), am.obsidian);
        st.add(stClaw); g.add(st);

        // Organic nautilus carapace hood
        g.add(new THREE.Mesh(createProfileGeo(
          [[-0.275,-0.005],[-0.21,0.042],[-0.04,0.048],[0.13,0.042],[0.145,0.008],[0.11,-0.026],[-0.08,-0.026],[-0.24,-0.014]],
          0.050, 0.006,
          [[[-0.19,0.022],[-0.04,0.026],[-0.04,0.004],[-0.19,0.004]]]
        ), am.carapace));
        for (const sd of [-1, 1]) {
          for (let k = 0; k < 3; k++) {
            const gz = -0.18 + k * 0.065;
            addAlienTube(g, [[sd*0.026,0.032,gz+0.02],[sd*0.031,0.014,gz],[sd*0.025,-0.008,gz-0.016]], 0.0022, am.glow, 8, 5);
          }
        }
        addAlienTrigger(g, -0.028, 0.035, 0.92);

        // Double-helix glowing cryo-core canister (mag)
        const mag = new THREE.Group();
        addAlienAmpoule(mag, 0.024, 0.22, am.crystal, am.glowSolid);
        mag.children.forEach(m => m.rotation.x = Math.PI/2);
        const hxGrp = new THREE.Group();
        for (let strand = 0; strand < 2; strand++) {
          const pts = [];
          for (let i = 0; i <= 22; i++) {
            const t = i / 22, ang = t * Math.PI * 4 + strand * Math.PI, zz = -0.10 + t * 0.20;
            pts.push([Math.cos(ang)*0.028, Math.sin(ang)*0.028, zz]);
          }
          addAlienTube(hxGrp, pts, 0.0024, am.glow, 28, 5);
        }
        mag.add(hxGrp); alienAnim.helices.push({ m: hxGrp, sp: 2.2 });
        for (let i = -1; i <= 1; i++) {
          const cage = new THREE.Mesh(new THREE.TorusGeometry(0.031, 0.0032, 6, 14), am.chitin);
          cage.position.z = i * 0.068; mag.add(cage);
        }
        mag.position.set(0, -0.044, -0.14); g.add(mag);

        // Trident xeno needle-emitter barrel (open at top)
        const br = new THREE.Group();
        const bCore = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.008, 0.16, 10), am.glowSolid); br.add(bCore);
        for (const a of [Math.PI*0.16, Math.PI*0.84, Math.PI*1.5]) {
          const mx = Math.cos(a), mz = Math.sin(a);
          const needle = new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.0062, 0.17, 8), am.chitin);
          needle.position.set(mx*0.017, -0.005, mz*0.017); br.add(needle);
        }
        const bRing = new THREE.Mesh(new THREE.TorusGeometry(0.024, 0.0026, 6, 18, Math.PI*1.4), am.glow);
        bRing.rotation.x = Math.PI/2; bRing.rotation.z = Math.PI*0.8; bRing.position.y = -0.05; br.add(bRing);
        br.rotation.x = Math.PI/2; br.position.set(0, 0.014, -0.34); g.add(br);

        const cmp = makeAlienComp(0.014, -0.43, 0.9); g.add(cmp);
        const sup = makeAlienSup(0.014, -0.49, 0.022, 0.16); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.050, ironSightY:0.070, opticSightY:0.086, opticZ:-0.02, ironRearZ:0.08, ironFrontZ:-0.22, adsZ:-0.24, scale:0.92, alien:true });

        g.add(new THREE.Mesh(createProfileGeo([[0.056,-0.026],[0.106,-0.024],[0.138,-0.135],[0.086,-0.135]], 0.036, 0.005), am.obsidian));
        const blt = new THREE.Mesh(new THREE.OctahedronGeometry(0.0095, 0), am.glowSolid);
        blt.scale.set(0.8, 0.7, 2.2); blt.position.set(-0.031, 0.022, -0.12); g.add(blt);

        gunC.add(g);
        vmWeapons.cryo_smg = { g, mag, blt, br, sup, cmp, sight, st, alienAnim, bZ:-0.34, bLen:0.16, mZ:-0.42, muzzle:new THREE.Vector3(0,0.014,-0.44), hipPos:new THREE.Vector3(0.185,-0.175,-0.35), hipRot:new THREE.Euler(0.012,0.045,-0.025), adsPos:new THREE.Vector3(0,-0.086,-0.24), rh:new THREE.Vector3(0.005,-0.068,0.09), lh:new THREE.Vector3(-0.01,-0.052,-0.19) };
      }
      { // 19. VULCAN-6 Rotary Cannon (Armored drive motor + chainsaw top handle + 6-barrel Gatling rotor with 3 clamps + drum)
        const g = new THREE.Group(); g.visible = false;
        const st = new THREE.Mesh(createBeveledBlockGeo(0.07,0.088,0.16,0.006), vmPoly); st.position.set(0,-0.01,0.16); g.add(st);
        const drum = new THREE.Mesh(new THREE.CylinderGeometry(0.056,0.058,0.22,18).rotateX(Math.PI/2), vmBlued); drum.position.set(0,-0.015,-0.04); g.add(drum);
        const topBar = new THREE.Mesh(createBeveledBlockGeo(0.082,0.016,0.26,0.003), vmAlloy); topBar.position.set(0,0.064,-0.04);
        addPicatinny(g, 0.072, -0.15, 0.08, 0.028, vmSteel);
        const cHandle = new THREE.Mesh(new THREE.CylinderGeometry(0.012,0.012,0.096,12).rotateZ(Math.PI/2), vmGrip); cHandle.position.set(0,0.108,-0.24);
        const cStr1 = new THREE.Mesh(createBeveledBlockGeo(0.014,0.08,0.022,0.003), vmAlloy); cStr1.position.set(-0.044,0.068,-0.24);
        const cStr2 = new THREE.Mesh(createBeveledBlockGeo(0.014,0.08,0.022,0.003), vmAlloy); cStr2.position.set(0.044,0.068,-0.24);
        g.add(topBar, cHandle, cStr1, cStr2);
        const br = new THREE.Group();
        const rotor = new THREE.Group();
        for (let i=0;i<6;i++) {
          const a=(i/6)*Math.PI*2, bx=Math.cos(a)*0.028, bz=Math.sin(a)*0.028;
          const p=new THREE.Mesh(new THREE.CylinderGeometry(0.0085,0.0085,0.46,10), vmSteel);
          p.position.set(bx, 0, bz); rotor.add(p);
          addBore(rotor, 0.007, new THREE.Vector3(bx,-0.23,bz));
        }
        const c1=new THREE.Mesh(new THREE.CylinderGeometry(0.043,0.043,0.022,16), vmAccent); c1.position.y=-0.16;
        const c2=new THREE.Mesh(new THREE.CylinderGeometry(0.043,0.043,0.022,16), vmSteel); c2.position.y=0.0;
        const c3=new THREE.Mesh(new THREE.CylinderGeometry(0.043,0.043,0.022,16), vmAlloy); c3.position.y=0.15;
        rotor.add(c1, c2, c3); br.add(rotor);
        br.rotation.x=Math.PI/2; br.position.set(0,-0.01,-0.38); g.add(br);
        const cmp = makeVmComp(-0.01,-0.63,1.45,true); g.add(cmp);
        const sup = makeVmSup(-0.01,-0.71,0.046,0.2,vmPoly); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.081, ironSightY:0.098, opticSightY:0.115, opticZ:0.01, ironRearZ:0.07, ironFrontZ:-0.14, adsZ:-0.25, scale:1.05 });
        const gr = new THREE.Mesh(createProfileGeo([[0.07,-0.05],[0.12,-0.05],[0.155,-0.15],[0.105,-0.152]], 0.046, 0.005), vmGrip); g.add(gr);
        addTriggerAsm(g, -0.052, 0.045);
        const mag = new THREE.Group();
        mag.add(new THREE.Mesh(new THREE.CylinderGeometry(0.066,0.066,0.14,18).rotateZ(Math.PI/2), vmSkin));
        mag.add(new THREE.Mesh(new THREE.CylinderGeometry(0.032,0.032,0.146,12).rotateZ(Math.PI/2), vmAlloy));
        mag.position.set(-0.05,-0.12,-0.05); g.add(mag);
        const blt = new THREE.Mesh(createBeveledBlockGeo(0.034,0.022,0.078,0.003), vmBrass); blt.position.set(-0.05,0.02,-0.04); g.add(blt);
        gunC.add(g);
        vmWeapons.minigun = { g, mag, blt, br, rotor, sup, cmp, sight, st, bZ:-0.38, bLen:0.46, mZ:-0.61, muzzle:new THREE.Vector3(0,-0.01,-0.64), hipPos:new THREE.Vector3(0.225,-0.215,-0.35), hipRot:new THREE.Euler(0.02,0.035,-0.02), adsPos:new THREE.Vector3(0,-0.115,-0.25), rh:new THREE.Vector3(0.008,-0.078,0.11), lh:new THREE.Vector3(-0.04,0.098,-0.24) };
      }
      { // 20. CHRONO-50 Gauss (Hive-Forged Apex Lance: split floating carapace + orbiting field rings + twin swept gauss horns)
        const g = new THREE.Group(); g.visible = false;
        const alienAnim = { rings: [], orbs: [] };
        const st = new THREE.Group();
        const sb = new THREE.Mesh(createProfileGeo(
          [[0.09,-0.042],[0.24,-0.012],[0.42,0.02],[0.41,-0.115],[0.33,-0.11],[0.27,-0.06],[0.16,-0.072]],
          0.046, 0.005,
          [[[0.19,-0.006],[0.35,-0.004],[0.345,-0.068],[0.22,-0.044]]]
        ), am.chitin);
        st.add(sb);
        const stCrystal = new THREE.Mesh(new THREE.OctahedronGeometry(0.015, 0), am.crystal); stCrystal.scale.set(1, 0.7, 2.2); stCrystal.position.set(0, -0.022, 0.27); st.add(stCrystal);
        g.add(st);

        // Long split-spine predatory alien chassis
        g.add(new THREE.Mesh(createProfileGeo(
          [[-0.36,-0.008],[-0.27,0.046],[-0.08,0.052],[0.12,0.048],[0.13,-0.036],[-0.22,-0.038]],
          0.052, 0.005,
          [[[-0.26,0.026],[-0.03,0.03],[-0.03,-0.006],[-0.26,-0.004]]]
        ), am.carapace));
        for (const sd of [-1, 1]) {
          addAlienTube(g, [[sd*0.026,0.034,0.12],[sd*0.040,0.022,-0.14],[sd*0.028,0.026,-0.36]], 0.0065, am.chitin, 18, 6);
          addAlienTube(g, [[sd*0.028,0.018,0.10],[sd*0.042,0.010,-0.14],[sd*0.030,0.016,-0.34]], 0.0024, am.glow, 18, 5);
        }
        g.add(new THREE.Mesh(createProfileGeo([[0.072,-0.034],[0.124,-0.032],[0.155,-0.145],[0.102,-0.148]], 0.038, 0.005), am.obsidian));
        addAlienTrigger(g, -0.038, 0.062, 1);

        // Split-rail xeno lance barrel (left/right/lower curved chitin horns + plasma core + open crescent coils)
        const br = new THREE.Group();
        const rBeam = new THREE.Mesh(new THREE.CylinderGeometry(0.0072, 0.0085, 0.60, 10), am.glowSolid); br.add(rBeam);
        const rWire = new THREE.Mesh(new THREE.CylinderGeometry(0.013, 0.015, 0.56, 8), am.wire); br.add(rWire);
        for (const sd of [-1, 1]) {
          addAlienTube(br, [[sd*0.020, 0.30, 0.006],[sd*0.032, 0.04, -0.008],[sd*0.016, -0.31, 0.002]], 0.0072, am.chitin, 20, 7);
          addAlienTube(br, [[sd*0.023, 0.27, -0.006],[sd*0.034, 0.04, -0.018],[sd*0.018, -0.29, -0.008]], 0.0022, am.glow, 18, 5);
        }
        addAlienTube(br, [[0, 0.28, 0.022],[0, 0.0, 0.032],[0, -0.30, 0.018]], 0.006, am.carapace, 18, 6);
        for (let i = 0; i < 4; i++) {
          const arc = new THREE.Mesh(new THREE.TorusGeometry(0.033 - i*0.0025, 0.0036, 6, 18, Math.PI*1.32), am.glow);
          arc.rotation.x = Math.PI/2; arc.rotation.z = Math.PI*0.84; arc.position.y = 0.20 - i*0.14; br.add(arc);
        }
        br.rotation.x = Math.PI/2; br.position.set(0, 0.022, -0.59); g.add(br);

        // Dual counter-rotating gyroscopic field rings along lance
        [[-0.48, 0.042, 1.3], [-0.74, 0.036, -1.7]].forEach(([rz, rad, sp], idx) => {
          const rg = new THREE.Group(); rg.position.set(0, 0.022, rz);
          const a1 = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.0026, 6, 22, Math.PI*0.65), am.glow);
          const a2 = new THREE.Mesh(new THREE.TorusGeometry(rad, 0.0026, 6, 22, Math.PI*0.65), am.glow); a2.rotation.z = Math.PI;
          const n1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.0055, 0), am.glowSolid); n1.position.set(rad, 0, 0);
          const n2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.0055, 0), am.glowSolid); n2.position.set(-rad, 0, 0);
          rg.add(a1, a2, n1, n2); g.add(rg);
          alienAnim.rings.push({ m: rg, ph: idx * 1.8, sp, z0: rz });
        });

        const cmp = makeAlienComp(0.022, -0.92, 1.25); g.add(cmp);
        const sup = makeAlienSup(0.022, -0.98, 0.028, 0.22); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.056, ironSightY:0.078, opticSightY:0.098, opticZ:-0.05, ironRearZ:0.10, ironFrontZ:-0.32, adsZ:-0.22, scale:1.06, alien:true });

        // Heavy stasis crystal cluster magazine
        const mag = new THREE.Group();
        const mCore = new THREE.Mesh(new THREE.CylinderGeometry(0.021, 0.015, 0.11, 6), am.crystal); mag.add(mCore);
        for (const sd of [-1, 1]) addAlienTube(mag, [[sd*0.024,0.048,0.024],[sd*0.028,-0.01,0],[sd*0.018,-0.058,-0.024]], 0.0046, am.chitin, 10, 6);
        mag.position.set(0, -0.092, -0.07); g.add(mag);

        // Floating gravity prism bolt inside open breech spine
        const blt = new THREE.Group(); blt.position.set(0, 0.036, -0.03);
        const bCrys = new THREE.Mesh(new THREE.OctahedronGeometry(0.013, 0), am.glowSolid); bCrys.scale.set(1.0, 0.7, 2.8); blt.add(bCrys);
        g.add(blt);

        gunC.add(g);
        vmWeapons.gauss = { g, mag, blt, br, sup, cmp, sight, st, alienAnim, bZ:-0.59, bLen:0.62, mZ:-0.90, muzzle:new THREE.Vector3(0,0.022,-0.92), hipPos:new THREE.Vector3(0.21,-0.185,-0.37), hipRot:new THREE.Euler(0.015,0.04,-0.02), adsPos:new THREE.Vector3(0,-0.098,-0.22), rh:new THREE.Vector3(0.005,-0.072,0.12), lh:new THREE.Vector3(-0.012,-0.025,-0.26) };
      }
      { // 21. USP-45 Shadow (Tactical HK frame + LAM laser/light module + chamfered serrated slide + ejection port + hammer)
        const g = new THREE.Group(); g.visible = false;
        g.add(new THREE.Mesh(createProfileGeo([[-0.172,0.018],[0.068,0.018],[0.076,-0.006],[0.062,-0.018],[-0.172,-0.018]], 0.042, 0.004), vmPoly));
        const lam = new THREE.Mesh(createBeveledBlockGeo(0.036,0.03,0.082,0.003), vmBlued); lam.position.set(0,-0.032,-0.125);
        const lamBez = new THREE.Mesh(new THREE.CylinderGeometry(0.01,0.01,0.01,10).rotateX(Math.PI/2), vmAlloy); lamBez.position.set(0,-0.032,-0.166);
        const lamDot = new THREE.Mesh(new THREE.CylinderGeometry(0.0065,0.0065,0.004,10).rotateX(Math.PI/2), vmRetDot); lamDot.position.set(0,-0.032,-0.171); g.add(lam, lamBez, lamDot);
        const blt = new THREE.Group();
        blt.add(new THREE.Mesh(createProfileGeo([[-0.17,0.018],[0.086,0.018],[0.084,0.048],[-0.168,0.048]], 0.044, 0.004), vmSteel));
        blt.add(new THREE.Mesh(createProfileGeo([[-0.166,0.046],[0.082,0.046],[0.078,0.062],[-0.16,0.062]], 0.032, 0.004), vmSteel));
        for (let s=0;s<5;s++) { const rb=new THREE.Mesh(new THREE.BoxGeometry(0.046,0.022,0.004), vmDark); rb.position.set(0,0.032,0.03+s*0.01); blt.add(rb); }
        addEjectionPort(blt, 0.021, 0.042, -0.025, 0.048, 0.014, vmChrome);
        blt.position.set(0,0,-0.01); g.add(blt);
        const hm = new THREE.Mesh(createProfileGeo([[0.074,0.02],[0.09,0.042],[0.095,0.034],[0.08,0.012]], 0.008, 0.0015), vmAlloy); g.add(hm);
        const br = new THREE.Group();
        br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.0105,0.011,0.092,12), vmChrome));
        addBore(br, 0.0095, new THREE.Vector3(0,-0.046,0));
        br.rotation.x=Math.PI/2; br.position.set(0,0.038,-0.205); g.add(br);
        const cmp = makeVmComp(0.038,-0.255,0.74); g.add(cmp);
        const sup = makeVmSup(0.038,-0.31,0.02,0.16,vmBlued); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.062, ironSightY:0.073, opticSightY:0.085, opticZ:-0.01, ironRearZ:0.068, ironFrontZ:-0.165, adsZ:-0.31, scale:0.74 });
        g.add(new THREE.Mesh(createProfileGeo([[0.012,-0.016],[0.068,-0.016],[0.092,-0.13],[0.036,-0.13]], 0.038, 0.006), vmGrip));
        addTriggerAsm(g, -0.016, -0.006, vmPoly, vmChrome, 0.85);
        const mag = new THREE.Group();
        mag.add(new THREE.Mesh(createBeveledBlockGeo(0.03,0.11,0.04,0.003), vmSkin));
        const mp = new THREE.Mesh(createBeveledBlockGeo(0.035,0.016,0.046,0.003), vmPoly); mp.position.y=-0.056; mag.add(mp);
        mag.position.set(0,-0.082,0.052); mag.rotation.x=0.22; g.add(mag);
        gunC.add(g);
        vmWeapons.usp = { g, mag, blt, br, sup, cmp, sight, st:null, bZ:-0.205, bLen:0.09, mZ:-0.25, muzzle:new THREE.Vector3(0,0.038,-0.26), hipPos:new THREE.Vector3(0.19,-0.175,-0.40), hipRot:new THREE.Euler(0.01,0.035,-0.015), adsPos:new THREE.Vector3(0,-0.085,-0.31), rh:new THREE.Vector3(0.005,-0.062,0.048), lh:new THREE.Vector3(-0.022,-0.075,0.042) };
      }
      { // 22. D-50 Eagle (Brushed-alloy triangular Desert Eagle shroud + fluted rib + massive bevel slide + exposed hammer)
        const g = new THREE.Group(); g.visible = false;
        g.add(new THREE.Mesh(createProfileGeo([[-0.185,0.02],[0.07,0.02],[0.082,-0.006],[0.066,-0.02],[-0.185,-0.02]], 0.046, 0.004), vmAlloy));
        const blt = new THREE.Group();
        blt.add(new THREE.Mesh(createProfileGeo([[-0.08,0.02],[0.09,0.02],[0.088,0.05],[-0.08,0.05]], 0.048, 0.004), vmSkin));
        blt.add(new THREE.Mesh(createProfileGeo([[-0.078,0.048],[0.086,0.048],[0.082,0.066],[-0.076,0.066]], 0.036, 0.004), vmSkin));
        for (let s=0;s<5;s++) { const rb=new THREE.Mesh(new THREE.BoxGeometry(0.05,0.022,0.0045), vmDark); rb.position.set(0,0.035,0.03+s*0.01); blt.add(rb); }
        addEjectionPort(blt, 0.023, 0.044, -0.02, 0.048, 0.014, vmChrome);
        blt.position.set(0,0,-0.01); g.add(blt);
        const hm = new THREE.Mesh(createProfileGeo([[0.076,0.02],[0.096,0.046],[0.102,0.038],[0.084,0.012]], 0.01, 0.002), vmAlloy); g.add(hm);
        const br = new THREE.Group();
        const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.025,0.03,0.16,3), vmAlloy); sh.rotation.y=Math.PI;
        const topRib = new THREE.Mesh(createBeveledBlockGeo(0.022,0.16,0.012,0.002), vmSteel); topRib.position.z=-0.024;
        br.add(sh, topRib); addBore(br, 0.0125, new THREE.Vector3(0,-0.08,0));
        br.rotation.x=Math.PI/2; br.position.set(0,0.04,-0.18); g.add(br);
        const cmp = makeVmComp(0.04,-0.275,0.88,true); g.add(cmp);
        const sup = makeVmSup(0.04,-0.32,0.022,0.15,vmPoly); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.066, ironSightY:0.078, opticSightY:0.09, opticZ:-0.01, ironRearZ:0.065, ironFrontZ:-0.22, adsZ:-0.30, scale:0.78 });
        g.add(new THREE.Mesh(createProfileGeo([[0.015,-0.016],[0.076,-0.016],[0.105,-0.135],[0.045,-0.135]], 0.042, 0.006), vmGrip));
        addTriggerAsm(g, -0.018, -0.006, vmAlloy, vmChrome, 0.9);
        const mag = new THREE.Group();
        mag.add(new THREE.Mesh(createBeveledBlockGeo(0.034,0.118,0.046,0.003), vmSteel));
        const mp = new THREE.Mesh(createBeveledBlockGeo(0.04,0.014,0.052,0.003), vmAlloy); mp.position.y=-0.058; mag.add(mp);
        mag.position.set(0,-0.086,0.058); mag.rotation.x=0.22; g.add(mag);
        gunC.add(g);
        vmWeapons.deagle = { g, mag, blt, br, sup, cmp, sight, st:null, bZ:-0.18, bLen:0.16, mZ:-0.26, muzzle:new THREE.Vector3(0,0.04,-0.275), hipPos:new THREE.Vector3(0.195,-0.175,-0.39), hipRot:new THREE.Euler(0.012,0.036,-0.016), adsPos:new THREE.Vector3(0,-0.09,-0.30), rh:new THREE.Vector3(0.005,-0.062,0.055), lh:new THREE.Vector3(-0.022,-0.074,0.05) };
      }
      { // 23. M93-R Hydra (Open-top Beretta burst pistol + ported extended barrel + folding foregrip + 24-rd bumper mag)
        const g = new THREE.Group(); g.visible = false;
        g.add(new THREE.Mesh(createProfileGeo([[-0.162,0.016],[0.07,0.016],[0.078,-0.006],[0.064,-0.018],[-0.162,-0.018]], 0.04, 0.004), vmBlued));
        const blt = new THREE.Group();
        blt.add(new THREE.Mesh(createProfileGeo([[-0.14,0.016],[0.084,0.016],[0.08,0.044],[-0.135,0.044]], 0.04, 0.003), vmSteel));
        blt.add(new THREE.Mesh(createProfileGeo([[-0.136,0.042],[0.08,0.042],[0.076,0.056],[-0.13,0.056]], 0.028, 0.003), vmSteel));
        for (let s=0;s<4;s++) { const rb=new THREE.Mesh(new THREE.BoxGeometry(0.042,0.02,0.004), vmDark); rb.position.set(0,0.03,0.03+s*0.01); blt.add(rb); }
        addEjectionPort(blt, 0.019, 0.038, -0.025, 0.054, 0.014, vmChrome);
        blt.position.set(0,0,-0.01); g.add(blt);
        const hm = new THREE.Mesh(createProfileGeo([[0.072,0.018],[0.088,0.04],[0.093,0.032],[0.078,0.01]], 0.008, 0.0015), vmAlloy); g.add(hm);
        const fg = new THREE.Mesh(new THREE.CylinderGeometry(0.008,0.007,0.075,10), vmAlloy); fg.position.set(0,-0.044,-0.145); fg.rotation.x=-0.25; g.add(fg);
        const br = new THREE.Group();
        br.add(new THREE.Mesh(new THREE.CylinderGeometry(0.013,0.0145,0.12,12), vmAccent));
        for (let p=0;p<2;p++) { const pt=new THREE.Mesh(new THREE.BoxGeometry(0.01,0.014,0.006), vmDark); pt.position.set(0,-0.022-p*0.022,-0.013); br.add(pt); }
        addBore(br, 0.0105, new THREE.Vector3(0,-0.06,0));
        br.rotation.x=Math.PI/2; br.position.set(0,0.034,-0.22); g.add(br);
        const cmp = makeVmComp(0.034,-0.29,0.78); g.add(cmp);
        const sup = makeVmSup(0.034,-0.33,0.02,0.14,vmPoly); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.056, ironSightY:0.068, opticSightY:0.08, opticZ:-0.01, ironRearZ:0.065, ironFrontZ:-0.21, adsZ:-0.30, scale:0.74 });
        g.add(new THREE.Mesh(createProfileGeo([[0.01,-0.016],[0.068,-0.016],[0.09,-0.125],[0.035,-0.125]], 0.036, 0.006), vmGrip));
        addTriggerAsm(g, -0.016, -0.008, vmPoly, vmChrome, 0.85);
        const mag = new THREE.Group();
        mag.add(new THREE.Mesh(createBeveledBlockGeo(0.028,0.175,0.038,0.003), vmSkin));
        const mp = new THREE.Mesh(createBeveledBlockGeo(0.034,0.018,0.046,0.003), vmPoly); mp.position.y=-0.088; mag.add(mp);
        mag.position.set(0,-0.115,0.056); mag.rotation.x=0.22; g.add(mag);
        gunC.add(g);
        vmWeapons.burst_pistol = { g, mag, blt, br, sup, cmp, sight, st:null, bZ:-0.22, bLen:0.12, mZ:-0.28, muzzle:new THREE.Vector3(0,0.034,-0.29), hipPos:new THREE.Vector3(0.19,-0.175,-0.39), hipRot:new THREE.Euler(0.01,0.038,-0.016), adsPos:new THREE.Vector3(0,-0.08,-0.30), rh:new THREE.Vector3(0.005,-0.06,0.048), lh:new THREE.Vector3(-0.008,-0.045,-0.14) };
      }
      { // 24. ION-4 Blaster (Alien Symbiote Sidearm: curved organic spine + pulsing bio-sac + pincer plasma muzzle + halo)
        const g = new THREE.Group(); g.visible = false;
        const alienAnim = { rings: [], orbs: [] };
        g.add(new THREE.Mesh(createProfileGeo([[-0.16,0.014],[0.068,0.014],[0.076,-0.016],[-0.11,-0.022],[-0.16,-0.004]], 0.038, 0.005), am.chitin));
        const sac = new THREE.Mesh(new THREE.OctahedronGeometry(0.016, 1), am.crystal); sac.scale.set(1.15, 0.72, 2.2); sac.position.set(0, -0.002, -0.06); g.add(sac);
        const blt = new THREE.Group();
        blt.add(new THREE.Mesh(createProfileGeo([[-0.155,0.016],[0.072,0.016],[0.066,0.052],[-0.08,0.054],[-0.148,0.034]], 0.040, 0.005), am.carapace));
        for (const sd of [-1, 1]) {
          addAlienTube(blt, [[sd*0.020,0.032,0.055],[sd*0.024,0.036,-0.04],[sd*0.018,0.030,-0.135]], 0.0022, am.glow, 12, 5);
        }
        blt.position.set(0, 0, -0.01); g.add(blt);

        const br = new THREE.Group();
        const bNeed = new THREE.Mesh(new THREE.CylinderGeometry(0.0045, 0.0065, 0.105, 8), am.glowSolid); br.add(bNeed);
        for (const sd of [-1, 1]) {
          addAlienTube(br, [[sd*0.014, 0.052, 0],[sd*0.021, 0.0, 0],[sd*0.011, -0.062, 0]], 0.0042, am.chitin, 10, 6);
        }
        br.rotation.x = Math.PI/2; br.position.set(0, 0.034, -0.20); g.add(br);

        const ringGrp = new THREE.Group(); ringGrp.position.set(0, 0.034, -0.235);
        const rA1 = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.0018, 6, 16, Math.PI*0.65), am.glow);
        const rA2 = new THREE.Mesh(new THREE.TorusGeometry(0.022, 0.0018, 6, 16, Math.PI*0.65), am.glow); rA2.rotation.z = Math.PI;
        ringGrp.add(rA1, rA2); g.add(ringGrp); alienAnim.rings.push({ m: ringGrp, ph: 0.7, sp: 1.9, z0: -0.235 });

        const cmp = makeAlienComp(0.034, -0.265, 0.72); g.add(cmp);
        const sup = makeAlienSup(0.034, -0.30, 0.019, 0.14); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.056, ironSightY:0.070, opticSightY:0.082, opticZ:-0.02, ironRearZ:0.06, ironFrontZ:-0.15, adsZ:-0.30, scale:0.74, alien:true });

        g.add(new THREE.Mesh(createProfileGeo([[0.012,-0.016],[0.068,-0.014],[0.095,-0.125],[0.038,-0.125]], 0.036, 0.006), am.obsidian));
        addAlienTrigger(g, -0.018, -0.006, 0.85);
        const mag = new THREE.Group();
        addAlienAmpoule(mag, 0.0145, 0.095, am.crystal, am.glowSolid);
        for (const sd of [-1, 1]) addAlienTube(mag, [[sd*0.015,0.04,0],[sd*0.018,0,0],[sd*0.013,-0.044,0]], 0.0028, am.chitin, 8, 5);
        mag.position.set(0, -0.065, 0.052); mag.rotation.x = 0.25; g.add(mag);

        gunC.add(g);
        vmWeapons.plasma_pistol = { g, mag, blt, br, sup, cmp, sight, st:null, alienAnim, bZ:-0.20, bLen:0.11, mZ:-0.255, muzzle:new THREE.Vector3(0,0.034,-0.265), hipPos:new THREE.Vector3(0.19,-0.175,-0.40), hipRot:new THREE.Euler(0.01,0.035,-0.015), adsPos:new THREE.Vector3(0,-0.082,-0.30), rh:new THREE.Vector3(0.005,-0.062,0.048), lh:new THREE.Vector3(-0.022,-0.075,0.042) };
      }
      { // 25. SW-12 Pocket Flak (Hex-Hive Flechette Launcher: ribbed chitin thorax + 6-crystal bio-needle pod + 3-jaw scatter muzzle)
        const g = new THREE.Group(); g.visible = false;
        const alienAnim = { rings: [], orbs: [] };
        g.add(new THREE.Mesh(createProfileGeo([[-0.10,-0.014],[0.055,-0.018],[0.065,0.016],[0.038,0.038],[-0.088,0.036]], 0.056, 0.006), am.carapace));
        for (const sd of [-1, 1]) {
          addAlienTube(g, [[sd*0.028,0.028,0.05],[sd*0.035,0.014,-0.03],[sd*0.028,0.018,-0.09]], 0.0032, am.glow, 10, 5);
        }
        addAlienTrigger(g, -0.018, 0.015, 0.85);
        g.add(new THREE.Mesh(createProfileGeo([[0.035,0.016],[0.095,-0.014],[0.135,-0.115],[0.085,-0.128],[0.045,-0.048]], 0.040, 0.006), am.obsidian));

        // 6-crystal hive pod cassette
        const mag = new THREE.Group();
        mag.add(new THREE.Mesh(new THREE.CylinderGeometry(0.031, 0.029, 0.058, 6).rotateX(Math.PI/2), am.chitin));
        mag.add(new THREE.Mesh(new THREE.CylinderGeometry(0.0325, 0.0325, 0.014, 6).rotateX(Math.PI/2), am.glow));
        for (let k = 0; k < 6; k++) {
          const a = (k / 6) * Math.PI * 2;
          const needle = new THREE.Mesh(new THREE.ConeGeometry(0.0058, 0.072, 5).rotateX(-Math.PI/2), am.crystal);
          needle.position.set(Math.cos(a)*0.019, Math.sin(a)*0.019, -0.004); mag.add(needle);
        }
        mag.position.set(0, 0.016, -0.035); g.add(mag);

        // 3-jaw flared hex-mandible scatter muzzle
        const br = new THREE.Group();
        const bCore = new THREE.Mesh(new THREE.CylinderGeometry(0.014, 0.018, 0.14, 6), am.wire); br.add(bCore);
        const bGlow = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.011, 0.15, 6), am.glowSolid); br.add(bGlow);
        for (const a of [Math.PI*0.14, Math.PI*0.86, Math.PI*1.5]) {
          const mx = Math.cos(a), mz = Math.sin(a);
          addAlienTube(br, [[mx*0.025, 0.082, mz*0.025],[mx*0.034, 0.0, mz*0.034],[mx*0.029, -0.09, mz*0.029]], 0.006, am.chitin, 12, 6);
        }
        const fArc = new THREE.Mesh(new THREE.TorusGeometry(0.030, 0.0028, 6, 16, Math.PI*1.4), am.glow);
        fArc.rotation.x = Math.PI/2; fArc.rotation.z = Math.PI*0.8; fArc.position.y = -0.055; br.add(fArc);
        br.rotation.x = Math.PI/2; br.position.set(0, 0.024, -0.18); g.add(br);

        const cmp = makeAlienComp(0.024, -0.28, 1.0); g.add(cmp);
        const sup = makeAlienSup(0.024, -0.33, 0.027, 0.14); g.add(sup);
        const sight = buildVmSight(g, { mountY:0.048, ironSightY:0.066, opticSightY:0.080, opticZ:-0.02, ironRearZ:0.04, ironFrontZ:-0.23, adsZ:-0.29, scale:0.78, alien:true });
        const blt = new THREE.Mesh(new THREE.OctahedronGeometry(0.010, 0), am.glowSolid);
        blt.scale.set(1.2, 0.65, 2.0); blt.position.set(0, 0.042, 0.01); g.add(blt);

        gunC.add(g);
        vmWeapons.flak_pistol = { g, mag, blt, br, sup, cmp, sight, st:null, alienAnim, bZ:-0.18, bLen:0.17, mZ:-0.265, muzzle:new THREE.Vector3(0,0.024,-0.275), hipPos:new THREE.Vector3(0.20,-0.18,-0.38), hipRot:new THREE.Euler(0.014,0.04,-0.018), adsPos:new THREE.Vector3(0,-0.080,-0.29), rh:new THREE.Vector3(0.006,-0.058,0.09), lh:new THREE.Vector3(-0.01,-0.022,-0.16) };
      }
    alienizeArsenal(vmWeapons);
      for (const key of Object.keys(vmWeapons)) {
      const vw = vmWeapons[key];
      vw.restMagY = vw.mag.position.y;
      vw.restMagX = vw.mag.position.x;
      vw.restBltZ = vw.blt.position.z;
    }
    return vmWeapons;
    }

    /*ALIEN-SCIFI-FN*/
    const ALIEN_CFG = {
      plasma:        { z0:-0.33,  z1:0.15,  y:0.010, top:0.046, hw:0.029, bz:-0.49, bl:0.26, by:0.016, br:0.034 },
      arc_burst:     { z0:-0.385, z1:0.08,  y:0.010, top:0.048, hw:0.027, bz:-0.52, bl:0.34, by:0.018, br:0.040 },
      cryo_smg:      { z0:-0.265, z1:0.13,  y:0.010, top:0.044, hw:0.027, bz:-0.34, bl:0.16, by:0.014, br:0.034 },
      gauss:         { z0:-0.35,  z1:0.12,  y:0.010, top:0.048, hw:0.030, bz:-0.59, bl:0.62, by:0.022, br:0.044 },
      plasma_pistol: { z0:-0.15,  z1:0.07,  y:0.030, top:0.054, hw:0.021, bz:-0.20, bl:0.11, by:0.034, br:0.027 },
      flak_pistol:   { z0:-0.095, z1:0.065, y:0.008, top:0.036, hw:0.030, bz:-0.18, bl:0.17, by:0.024, br:0.035 }
    };
    const ALIEN_ANIM = [];
    let ALIEN_MATS = null, ALIEN_LOOP = false;

    function alienMats() {
      if (ALIEN_MATS) return ALIEN_MATS;
      const std = (c, r, m) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
      const glow = new THREE.MeshBasicMaterial({ color: 0x39ff9a, transparent: true, opacity: 0.92, depthWrite: false });
      const glowSolid = new THREE.MeshBasicMaterial({ color: 0x8dffc2 });
      const wire = new THREE.MeshBasicMaterial({ color: 0x39ff9a, wireframe: true, transparent: true, opacity: 0.82 });
      const chitin = std(0x062017, 0.30, 0.76);
      const carapace = std(0x0b3a29, 0.25, 0.84);
      const obsidian = std(0x030e0a, 0.62, 0.28);
      const silver = std(0x7de8b5, 0.18, 0.92);
      const crystal = new THREE.MeshStandardMaterial({ color: 0x22ff88, emissive: 0x00d977, emissiveIntensity: 1.15, roughness: 0.14, metalness: 0.22, transparent: true, opacity: 0.88 });
      const scopeTube = new THREE.MeshStandardMaterial({ color: 0x082a1e, roughness: 0.22, metalness: 0.86, side: THREE.DoubleSide });
      const glass = new THREE.MeshBasicMaterial({ color: 0x39ff9a, transparent: true, opacity: 0.12, depthWrite: false, side: THREE.DoubleSide });
      const retDot = new THREE.MeshBasicMaterial({ color: 0x39ff9a, transparent: true, opacity: 0.98, depthWrite: false, side: THREE.DoubleSide });
      const retHolo = new THREE.MeshBasicMaterial({ color: 0x8dffc2, transparent: true, opacity: 0.92, depthWrite: false, side: THREE.DoubleSide });
      const cv = document.createElement('canvas'); cv.width = 512; cv.height = 64;
      const cx = cv.getContext('2d');
      cx.strokeStyle = '#39ff9a'; cx.lineWidth = 3; cx.lineCap = 'round';
      for (let i = 0; i < 16; i++) {
        const x0 = 10 + i * 31, k = i % 4;
        cx.beginPath();
        if (k === 0) { cx.moveTo(x0, 12); cx.lineTo(x0 + 14, 52); cx.moveTo(x0 + 14, 12); cx.lineTo(x0, 52); }
        else if (k === 1) { cx.arc(x0 + 8, 32, 14, 0, Math.PI * 1.6); }
        else if (k === 2) { cx.moveTo(x0, 10); cx.lineTo(x0 + 16, 10); cx.lineTo(x0 + 8, 54); cx.moveTo(x0 + 8, 30); cx.lineTo(x0 + 20, 30); }
        else { cx.moveTo(x0, 52); cx.lineTo(x0 + 8, 8); cx.lineTo(x0 + 16, 52); cx.moveTo(x0 + 3, 36); cx.lineTo(x0 + 13, 36); }
        cx.stroke();
      }
      const tex = new THREE.CanvasTexture(cv); tex.colorSpace = THREE.SRGBColorSpace;
      const glyph = new THREE.MeshBasicMaterial({ map: tex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
      const bio = new THREE.MeshStandardMaterial({ color: 0x1fbf6a, emissive: 0x00e68a, emissiveIntensity: 1.25, roughness: 0.35, metalness: 0.25 });
      const tint = new Map([
        [vmPoly, std(0x0a2a1f, 0.74, 0.12)], [vmGrip, obsidian], [vmDark, std(0x010604, 0.95, 0.1)],
        [vmSteel, carapace], [vmBlued, chitin], [vmAlloy, silver],
        [vmChrome, std(0xc8ffe0, 0.12, 0.96)], [vmWood, carapace], [vmBrass, bio], [vmShell, bio]
      ]);
      ALIEN_MATS = { glow, glowSolid, wire, chitin, carapace, obsidian, silver, crystal, scopeTube, glass, retDot, retHolo, glyph, bio, tint };
      return ALIEN_MATS;
    }

    function alienStartLoop() {
      if (ALIEN_LOOP) return;
      ALIEN_LOOP = true;
      const t0 = performance.now();
      const step = () => {
        const t = (performance.now() - t0) / 1000;
        for (const a of ALIEN_ANIM) {
          if (a.kind === 'ring') { a.m.rotation.z = a.ph + t * a.sp; a.m.position.z = a.z0 + Math.sin(t * 1.6 + a.ph) * 0.005; }
          else if (a.kind === 'orb') { a.m.rotation.y = t * 1.4 + a.ph; a.m.rotation.x = t * 0.9; a.m.scale.setScalar(1 + Math.sin(t * 3 + a.ph) * 0.12); }
          else if (a.kind === 'helix') { a.m.rotation.z = t * a.sp; }
        }
        if (ALIEN_MATS) {
          ALIEN_MATS.glow.opacity = 0.76 + Math.sin(t * 2.4) * 0.2;
          ALIEN_MATS.crystal.emissiveIntensity = 1.05 + Math.sin(t * 2.8) * 0.35;
        }
        requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    }

    function alienGlyph(parent, mats, c) {
      const len = (c.z1 - c.z0) * 0.48;
      for (const sd of [-1, 1]) {
        const pl = new THREE.Mesh(new THREE.PlaneGeometry(len, 0.015), mats.glyph);
        pl.position.set(sd * (c.hw + 0.002), c.y + 0.002, c.z0 + len * 0.62);
        pl.rotation.y = sd * Math.PI / 2;
        parent.add(pl);
      }
    }

    function alienizeArsenal(wSet) {
      const mats = alienMats();
      alienStartLoop();
      for (const id of SCIFI_IDS) {
        const vw = wSet[id], c = ALIEN_CFG[id];
        if (!vw || !c) continue;
        vw.g.traverse((o) => { if (o.isMesh) { const m = mats.tint.get(o.material); if (m) o.material = m; } });
        alienGlyph(vw.g, mats, c);
        if (vw.alienAnim) {
          for (const r of (vw.alienAnim.rings || [])) ALIEN_ANIM.push({ kind: 'ring', m: r.m, ph: r.ph, sp: r.sp, z0: r.z0 });
          for (const o of (vw.alienAnim.orbs || [])) ALIEN_ANIM.push({ kind: 'orb', m: o.m, ph: o.ph });
          for (const h of (vw.alienAnim.helices || [])) ALIEN_ANIM.push({ kind: 'helix', m: h.m, sp: h.sp });
        }
      }
    }

    function applyWeaponVisualSet(wSet, skinMat, accentMat, glvMat, ld) {
      const wId = ld.weapon;
      Object.keys(wSet).forEach(k => wSet[k].g.visible = k === wId);
      const sk = SKINS[ld.skin], br = BARRELS[ld.barrel], mg = MAG_STOCKS[ld.magStock], st = STOCKS[ld.stock];
      skinMat.color.setHex(sk.primary);
      accentMat.color.setHex(sk.accent);
      accentMat.emissive.setHex(sk.primary);
      if (glvMat) glvMat.color.setHex(sk.primary); /*ALIEN-SCIFI-COLOR*/ if (SCIFI_IDS.has(wId)) { skinMat.color.setHex(0x0d8a5c); accentMat.color.setHex(0x39ff9a); accentMat.emissive.setHex(0x00e68a); accentMat.emissiveIntensity = 1.5; if (glvMat) glvMat.color.setHex(0x1f6f4a); } else { accentMat.emissiveIntensity = 0.95; }

      const vm = wSet[wId];
      const lenDelta = vm.bLen * (br.lenScale - 1);
      vm.br.scale.set(1, br.lenScale, 1); vm.br.position.z = vm.bZ - lenDelta * 0.5;
      const tipZ = vm.mZ - lenDelta;
      vm.cmp.visible = br.hasComp; vm.cmp.position.z = tipZ - 0.025;
      vm.sup.visible = br.sup; vm.sup.position.z = tipZ - 0.08;
      vm.muzzle.z = tipZ - (br.sup ? 0.16 : br.hasComp ? 0.07 : 0.01);

      const isIron = ld.optic === 'iron';
      vm.sight.ironGroup.visible = isIron;
      vm.sight.opticGroup.visible = !isIron;
      vm.sight.cqbDotGroup.visible = ld.optic === 'cqb_dot';
      vm.sight.holoGroup.visible = ld.optic === 'holo';
      vm.sight.precisionGroup.visible = ld.optic === 'precision';
      vm.adsPos.set(0, -(isIron ? vm.sight.ironSightY : vm.sight.opticSightY), vm.sight.adsZ);
      if (wId === 'revolver' || wId === 'sawnoff' || wId === 'p90' || wId === 'cryo_smg' || wId === 'flak_pistol') vm.mag.scale.setScalar(1);
      else vm.mag.scale.y = mg.magScale;
      if (vm.st) {
        vm.st.visible = st.showStock;
        if (st.showStock) vm.st.scale.set(Math.max(0.9, st.stockScale), Math.max(0.88, st.stockScale), st.stockScale);
      }
      return vm;
    }

    const vmWeapons = buildWeaponArsenal(gunC, vmSkin, vmAccent);

    // --- Dedicated 3D Weapon Showcase (#weapon-preview-wrap) ---
    const pvWrap = document.getElementById('weapon-preview-wrap');
    let pvRend = null, pvScene = null, pvCam = null, pvPivot = null, pvGunC = null, pvRim = null, pvWeapons = null;
    const pvSkin = vmSkin.clone(), pvAccent = vmAccent.clone();
    let pvYaw = -1.35, pvPitch = 0.18, pvDrag = false, pvLX = 0, pvLY = 0, pvHighlight = 0, pvPrevKey = '';
    const _pvBox = new THREE.Box3(), _pvTmpBox = new THREE.Box3(), _pvCtr = new THREE.Vector3(), _pvSz = new THREE.Vector3();

    function framePvWeapon() {
      if (!pvGunC || !pvCam) return;
      pvGunC.position.set(0, 0, 0);
      pvGunC.rotation.set(0, 0, 0);
      pvGunC.updateMatrixWorld(true);
      const visGroup = pvGunC.children.find(c => c.visible) || pvGunC;
      _pvBox.makeEmpty();
      visGroup.traverse((obj) => {
        let cur = obj;
        while (cur) {
          if (!cur.visible) return;
          if (cur === visGroup) break;
          cur = cur.parent;
        }
        if (obj.isMesh && obj.geometry) {
          if (!obj.geometry.boundingBox) obj.geometry.computeBoundingBox();
          if (obj.geometry.boundingBox) {
            _pvTmpBox.copy(obj.geometry.boundingBox).applyMatrix4(obj.matrixWorld);
            _pvBox.union(_pvTmpBox);
          }
        }
      });
      if (!_pvBox.isEmpty()) {
        _pvBox.getCenter(_pvCtr);
        _pvBox.getSize(_pvSz);
        pvGunC.position.set(-_pvCtr.x, -_pvCtr.y, -_pvCtr.z);
        const maxDim = Math.max(_pvSz.x, _pvSz.y, _pvSz.z, 0.25);
        const aspScale = pvCam.aspect < 1.4 ? (1.4 / Math.max(0.85, pvCam.aspect)) : 1;
        const dist = Math.max(0.4, Math.min(1.5, maxDim * 1.12 * aspScale));
        pvCam.position.set(0, 0.04, dist);
        pvCam.lookAt(0, 0, 0);
      }
    }

    function pvResize() {
      if (!pvRend || !pvCam || !pvWrap) return;
      const w = Math.max(1, pvWrap.clientWidth), h = Math.max(1, pvWrap.clientHeight);
      pvRend.setSize(w, h, false);
      pvCam.aspect = w / h;
      pvCam.updateProjectionMatrix();
    }

    try {
      pvRend = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
      pvRend.outputColorSpace = THREE.SRGBColorSpace;
      pvRend.toneMapping = THREE.ACESFilmicToneMapping;
      pvRend.toneMappingExposure = 1.28;
      pvRend.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
      pvRend.domElement.style.cssText = 'width:100%;height:100%;display:block;';
      pvWrap.insertBefore(pvRend.domElement, pvWrap.firstChild);
      pvScene = new THREE.Scene();
      const pvPmrem = new THREE.PMREMGenerator(pvRend);
      pvScene.environment = pvPmrem.fromScene(new RoomEnvironment(), 0.04).texture;
      pvPmrem.dispose();
      pvCam = new THREE.PerspectiveCamera(36, 1.6, 0.04, 20);
      pvScene.add(new THREE.HemisphereLight(0xe0f2fe, 0x0f172a, 1.5));
      const pvKey = new THREE.DirectionalLight(0xffffff, 2.35); pvKey.position.set(2.4, 2.8, 3.2); pvScene.add(pvKey);
      pvRim = new THREE.DirectionalLight(0x38bdf8, 1.6); pvRim.position.set(-2.6, 1.4, -2.5); pvScene.add(pvRim);
      const pvFill = new THREE.DirectionalLight(0xfbbf24, 0.75); pvFill.position.set(1.2, -1.6, 2.0); pvScene.add(pvFill);
      pvPivot = new THREE.Group(); pvScene.add(pvPivot);
      pvGunC = new THREE.Group(); pvPivot.add(pvGunC);
      pvWeapons = buildWeaponArsenal(pvGunC, pvSkin, pvAccent);
      if (window.ResizeObserver) new ResizeObserver(pvResize).observe(pvWrap);
      pvWrap.addEventListener('pointerdown', (e) => {
        pvDrag = true; pvLX = e.clientX; pvLY = e.clientY;
        try { pvWrap.setPointerCapture(e.pointerId); } catch {}
      });
      pvWrap.addEventListener('pointermove', (e) => {
        if (!pvDrag) return;
        pvYaw += (e.clientX - pvLX) * 0.012;
        pvPitch = THREE.MathUtils.clamp(pvPitch + (e.clientY - pvLY) * 0.01, -0.65, 0.65);
        pvLX = e.clientX; pvLY = e.clientY;
      });
      pvWrap.addEventListener('pointerup', (e) => {
        pvDrag = false;
        try { if (pvWrap.hasPointerCapture(e.pointerId)) pvWrap.releasePointerCapture(e.pointerId); } catch {}
      });
      pvWrap.addEventListener('pointercancel', () => { pvDrag = false; });
      const pvResetBtn = document.getElementById('lo-reset-view-btn');
      if (pvResetBtn) {
        pvResetBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
        pvResetBtn.addEventListener('click', () => { pvYaw = -1.35; pvPitch = 0.16; });
      }
    } catch {
      const fb = document.createElement('div');
      fb.style.cssText = 'display:flex;align-items:center;justify-content:center;height:100%;font-size:12px;color:#94a3b8;';
      fb.textContent = '3D weapon preview requires WebGL';
      pvWrap.appendChild(fb);
    }

    function updateShowcasePreview(ld) {
      if (!pvWeapons) return;
      applyWeaponVisualSet(pvWeapons, pvSkin, pvAccent, null, ld);
      if (pvRim) pvRim.color.setHex(SCIFI_IDS.has(ld.weapon) ? 0x39ff9a : 0x38bdf8);
      framePvWeapon();
      const nextKey = `${ld.weapon}|${ld.skin}|${ld.optic}|${ld.barrel}|${ld.magStock}|${ld.stock}`;
      if (pvPrevKey && pvPrevKey !== nextKey) {
        if (!pvDrag) pvYaw = (ld.stock === 'nostock' || ld.stock === 'heavy_anchor') ? -1.75 : -1.32;
        pvHighlight = 1.0;
      }
      pvPrevKey = nextKey;
    }

    const flashMat = new THREE.MeshBasicMaterial({ color:0xfef08a, transparent:true, opacity:0, depthWrite:false });
    const muzzleFlash = new THREE.Mesh(new THREE.OctahedronGeometry(0.08,0), flashMat);
    muzzleFlash.scale.set(1,1,2.2); muzzleFlash.visible = false; gunC.add(muzzleFlash);
    const muzzleLight = new THREE.PointLight(0xfbbf24, 0, 7); gunC.add(muzzleLight);

    // --- Physics Helper ---
    const makeBody = (x, y, z) => ({
      pos: new THREE.Vector3(x,y,z), vel: new THREE.Vector3(),
      grounded: false, coyote: 0, jbuf: 0, slideT: 0, slideCd: 0, stepAcc: 0, landInt: 0,
    });
    function rampY(r, x, z) {
      if (x<r.minX||x>r.maxX||z<r.minZ||z>r.maxZ) return null;
      let t = r.rampAxis==='x' ? (x-r.minX)/(r.maxX-r.minX) : (z-r.minZ)/(r.maxZ-r.minZ);
      if (r.rampSlopeDir===-1) t = 1 - t;
      return r.minY + THREE.MathUtils.clamp(t, 0, 1)*(r.maxY - r.minY);
    }
    function stepPhys(b, inp, dt) {
      const sDt = Math.min(dt, 0.04);
      let jumped=false, landed=false; b.landInt = 0;
      if (b.slideCd>0) b.slideCd=Math.max(0,b.slideCd-sDt);
      if (b.slideT>0) b.slideT=Math.max(0,b.slideT-sDt);
      b.jbuf = inp.jump ? PHYS.JBUF : Math.max(0, b.jbuf - sDt);

      const sy = Math.sin(inp.yaw), cy = Math.cos(inp.yaw);
      const fx = -sy, fz = -cy, rx = cy, rz = -sy;
      let wx = fx*inp.fwd + rx*inp.str, wz = fz*inp.fwd + rz*inp.str;
      const wl = Math.hypot(wx, wz); if (wl > 1e-4) { wx /= wl; wz /= wl; }

      if (inp.slide && b.grounded && b.slideCd <= 0) {
        const dx = wl>0.1 ? wx : fx, dz = wl>0.1 ? wz : fz;
        b.slideT = 0.48; b.slideCd = 0.78; b.vel.x = dx*PHYS.SLIDE; b.vel.z = dz*PHYS.SLIDE;
      }
      const tSpd = (inp.ads ? PHYS.ADS : (inp.sprint && inp.fwd >= -0.25 ? PHYS.SPRINT : PHYS.WALK)) * (inp.spdMult || 1);
      if (b.grounded) {
        if (b.slideT > 0) {
          const dr = Math.exp(-2.1*sDt); b.vel.x = b.vel.x*dr + wx*2.5*sDt; b.vel.z = b.vel.z*dr + wz*2.5*sDt;
        } else if (wl > 0.05) {
          const bl = 1 - Math.exp(-PHYS.ACCEL*sDt);
          b.vel.x = THREE.MathUtils.lerp(b.vel.x, wx*tSpd, bl); b.vel.z = THREE.MathUtils.lerp(b.vel.z, wz*tSpd, bl);
        } else {
          const fr = Math.exp(-PHYS.FRICTION*sDt); b.vel.x *= fr; b.vel.z *= fr;
          if (Math.hypot(b.vel.x, b.vel.z) < 0.03) { b.vel.x = 0; b.vel.z = 0; }
        }
      } else {
        const prevAir = Math.hypot(b.vel.x, b.vel.z), airCap = tSpd * PHYS.AIR_MAX_MULT;
        if (wl > 0.05) {
          b.vel.x += wx*PHYS.AIR_ACCEL*sDt; b.vel.z += wz*PHYS.AIR_ACCEL*sDt;
        } else {
          const id = Math.exp(-1.8*sDt); b.vel.x *= id; b.vel.z *= id;
        }
        const maxAir = Math.max(airCap, prevAir * Math.exp(-PHYS.AIR_DRAG * sDt));
        const ns = Math.hypot(b.vel.x, b.vel.z);
        if (ns > maxAir && ns > 0.001) {
          const k = maxAir / ns;
          b.vel.x *= k; b.vel.z *= k;
        }
      }

      if (b.grounded) b.coyote = PHYS.COYOTE; else b.coyote = Math.max(0, b.coyote - sDt);
      if (b.jbuf > 0 && b.coyote > 0) {
        const th = Math.hypot(b.vel.x, b.vel.z), mth = PHYS.SPRINT * 0.85 * (inp.spdMult || 1);
        if (th > 0.001) { const k = Math.min(th*0.86, mth)/th; b.vel.x *= k; b.vel.z *= k; }
        if (b.slideT > 0) b.slideT = 0;
        b.vel.y = PHYS.JUMP; b.grounded = false; b.coyote = 0; b.jbuf = 0; jumped = true;
      }
      b.vel.y -= PHYS.GRAVITY * sDt;
      const pg = b.grounded, pvy = b.vel.y;
      b.pos.x += b.vel.x * sDt; b.pos.z += b.vel.z * sDt;
      for (const bx of colliders) {
        if (bx.isRamp) continue;
        if (b.pos.y + PHYS.STEP < bx.maxY && b.pos.y + PHYS.H > bx.minY) {
          const cx = THREE.MathUtils.clamp(b.pos.x, bx.minX, bx.maxX), cz = THREE.MathUtils.clamp(b.pos.z, bx.minZ, bx.maxZ);
          const dx = b.pos.x - cx, dz = b.pos.z - cz, d2 = dx*dx + dz*dz;
          if (d2 < PHYS.RAD * PHYS.RAD) {
            const dist = Math.sqrt(d2) || 0.0001, nx = dx/dist, nz = dz/dist, push = PHYS.RAD - dist;
            b.pos.x += nx*push; b.pos.z += nz*push;
            const vn = b.vel.x*nx + b.vel.z*nz; if (vn < 0) { b.vel.x -= nx*vn; b.vel.z -= nz*vn; }
          }
        }
      }
      b.pos.y += b.vel.y * sDt;
      let hg = 0;
      for (const bx of colliders) {
        if (bx.isRamp) {
          const ry = rampY(bx, b.pos.x, b.pos.z);
          if (ry !== null && b.pos.y <= ry + 0.42 && b.pos.y + PHYS.H >= bx.minY && ry > hg) hg = ry;
          continue;
        }
        if (b.pos.x + PHYS.RAD*0.85 > bx.minX && b.pos.x - PHYS.RAD*0.85 < bx.maxX && b.pos.z + PHYS.RAD*0.85 > bx.minZ && b.pos.z - PHYS.RAD*0.85 < bx.maxZ) {
          if (b.vel.y <= 0.6 && b.pos.y <= bx.maxY && b.pos.y >= bx.maxY - PHYS.STEP - 0.35 && bx.maxY > hg) hg = bx.maxY;
          else if (b.vel.y > 0 && b.pos.y + PHYS.H > bx.minY && b.pos.y < bx.minY) { b.pos.y = bx.minY - PHYS.H; b.vel.y = 0; }
        }
      }
      if (b.pos.y <= hg + 0.015 && b.vel.y <= 0.6) {
        b.pos.y = hg; b.vel.y = 0; b.grounded = true;
        if (!pg && pvy < -3) { landed = true; b.landInt = THREE.MathUtils.clamp(-pvy/15, 0.2, 1); }
      } else b.grounded = false;

      for (const p of jumpPads) {
        const dx = b.pos.x - p.x, dz = b.pos.z - p.z;
        if (dx*dx + dz*dz <= p.radius*p.radius && Math.abs(b.pos.y - p.y) < 0.85) {
          b.vel.y = p.boostY; b.vel.x += fx*p.boostForward; b.vel.z += fz*p.boostForward;
          b.grounded = false;
        }
      }
      b.pos.x = THREE.MathUtils.clamp(b.pos.x, -19.8, 19.8);
      b.pos.z = THREE.MathUtils.clamp(b.pos.z, -24.8, 24.8);
      return { jumped, landed };
    }

    // --- State & Loadout ---
    const pBody = makeBody(0, 0, 20), rBody = makeBody(0, 0, -20);
    const pRig = createRig('player'); scene.add(pRig.root);
    const rRig = createRig('rival'); rRig.root.visible = false; scene.add(rRig.root);

    let screen = 'home', homeView = 'menu';
    const loadout = { primary:'rifle', secondary:'pistol', weapon:'rifle', skin:'cobalt', optic:'holo', barrel:'compensator', magStock:'quickmag', stock:'tactical' };
    let inspectedWeapon = 'rifle';

    // --- Standalone Supabase Username+Password + Cloud Profile Client (no email, no bundler required) ---
    const SUPA_ACCOUNT_URL = 'https://tiaiqkbjygdgvxorsbqu.supabase.co';
    const SUPA_ACCOUNT_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRpYWlxa2JqeWdkZ3Z4b3JzYnF1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3OTU0NjA3ODQsImV4cCI6MjExMTAzNjc4NH0.IAwy1DiFayNbAX9KggsmOGHiC90MMq--qgNsbdjEUuc';
    const isSupabaseAccountConfigured = Boolean(SUPA_ACCOUNT_URL && SUPA_ACCOUNT_ANON_KEY);
    const ACCOUNT_SESSION_KEY = 'rivals_strike_session_v1';
    let _supaSdkMod = null;
    let _supaAccClient = null;
    async function loadSupaModule() {
      if (_supaSdkMod) return _supaSdkMod;
      _supaSdkMod = { createClient };
      return _supaSdkMod;
    }
    async function getSupaAccountClient() {
      if (!isSupabaseAccountConfigured) return null;
      if (_supaAccClient) return _supaAccClient;
      const mod = await loadSupaModule();
      _supaAccClient = mod.createClient(SUPA_ACCOUNT_URL, SUPA_ACCOUNT_ANON_KEY, {
        auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
      });
      return _supaAccClient;
    }
    const getMpSupabaseFallbackConfig = () => isSupabaseAccountConfigured
      ? { supabaseConfigured: true, supabaseUrl: SUPA_ACCOUNT_URL, supabaseAnonKey: SUPA_ACCOUNT_ANON_KEY }
      : null;

    // SHA-256 hex digest with pure-JS fallback so username+password works even on http:// or file://
    const sha256HexFallback = (str) => {
      const K = [
        0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
        0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
        0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
        0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
        0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
        0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
        0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
        0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
      ];
      const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
      const bytes = Array.from(new TextEncoder().encode(str));
      const bitLen = bytes.length * 8;
      bytes.push(0x80);
      while ((bytes.length % 64) !== 56) bytes.push(0);
      const hi = Math.floor(bitLen / 0x100000000), lo = bitLen >>> 0;
      bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255);
      bytes.push((lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
      const rotr = (n, x) => (x >>> n) | (x << (32 - n));
      const w = new Uint32Array(64);
      for (let i = 0; i < bytes.length; i += 64) {
        for (let j = 0; j < 16; j++) {
          w[j] = (bytes[i + j * 4] << 24) | (bytes[i + j * 4 + 1] << 16) | (bytes[i + j * 4 + 2] << 8) | bytes[i + j * 4 + 3];
        }
        for (let j = 16; j < 64; j++) {
          const s0 = rotr(7, w[j - 15]) ^ rotr(18, w[j - 15]) ^ (w[j - 15] >>> 3);
          const s1 = rotr(17, w[j - 2]) ^ rotr(19, w[j - 2]) ^ (w[j - 2] >>> 10);
          w[j] = (w[j - 16] + s0 + w[j - 7] + s1) >>> 0;
        }
        let [a, b, c, d, e, f, g, h] = H;
        for (let j = 0; j < 64; j++) {
          const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
          const ch = (e & f) ^ ((~e) & g);
          const temp1 = (h + S1 + ch + K[j] + w[j]) >>> 0;
          const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
          const maj = (a & b) ^ (a & c) ^ (b & c);
          const temp2 = (S0 + maj) >>> 0;
          h = g; g = f; f = e; e = (d + temp1) >>> 0; d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
        }
        H[0] = (H[0] + a) >>> 0; H[1] = (H[1] + b) >>> 0; H[2] = (H[2] + c) >>> 0; H[3] = (H[3] + d) >>> 0;
        H[4] = (H[4] + e) >>> 0; H[5] = (H[5] + f) >>> 0; H[6] = (H[6] + g) >>> 0; H[7] = (H[7] + h) >>> 0;
      }
      return H.map(v => v.toString(16).padStart(8, '0')).join('');
    };
    async function hashUserPassword(username, password) {
      const uKey = String(username || '').trim().toLowerCase();
      const input = `rivals_strike:${uKey}:${password}`;
      try {
        if (window.crypto && window.crypto.subtle) {
          const buf = await window.crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
          return Array.from(new Uint8Array(buf)).map(b => b.toString(16).padStart(2, '0')).join('');
        }
      } catch {}
      return sha256HexFallback(input);
    }
    const isMissingRpcErr = (err) => {
      if (!err) return false;
      const code = String(err.code || '');
      const msg = String(err.message || '').toLowerCase();
      return code === '42883' || code === 'PGRST202' || code === '42P01' || code === 'PGRST205'
        || msg.includes('rivals_signup') || msg.includes('rivals_signin') || msg.includes('rivals_save_progress')
        || msg.includes('rivals_accounts') || msg.includes('could not find the function') || msg.includes('schema cache');
    };
    const saveAuthSession = (sess) => {
      try {
        if (sess) localStorage.setItem(ACCOUNT_SESSION_KEY, JSON.stringify(sess));
        else localStorage.removeItem(ACCOUNT_SESSION_KEY);
      } catch {}
    };
    const loadAuthSession = () => {
      try {
        const raw = localStorage.getItem(ACCOUNT_SESSION_KEY);
        if (!raw) return null;
        const p = JSON.parse(raw);
        if (p && typeof p.username === 'string' && typeof p.passHash === 'string' && p.passHash.length >= 16) return p;
      } catch {}
      return null;
    };
    async function signUpUsernameAccount(username, password) {
      try {
        const cl = await getSupaAccountClient();
        if (!cl) return { profile: null, error: 'Supabase is not configured.' };
        const cleanName = username.trim().slice(0, 16);
        const passHash = await hashUserPassword(cleanName, password);
        const { data, error } = await cl.rpc('rivals_signup', {
          p_username: cleanName,
          p_password_hash: passHash,
        });
        if (error) return { profile: null, missingTable: isMissingRpcErr(error), error: error.message };
        const profile = Array.isArray(data) ? data[0] : data;
        return { profile, passHash, error: null };
      } catch (err) {
        return { profile: null, error: String(err?.message || err) };
      }
    }
    async function signInUsernameAccount(username, passwordOrHash, isPreHashed = false) {
      try {
        const cl = await getSupaAccountClient();
        if (!cl) return { profile: null, error: 'Supabase is not configured.' };
        const cleanName = username.trim().slice(0, 16);
        const passHash = isPreHashed ? passwordOrHash : await hashUserPassword(cleanName, passwordOrHash);
        const { data, error } = await cl.rpc('rivals_signin', {
          p_username: cleanName,
          p_password_hash: passHash,
        });
        if (error) return { profile: null, missingTable: isMissingRpcErr(error), error: error.message };
        const profile = Array.isArray(data) ? data[0] : data;
        return { profile, passHash, error: null };
      } catch (err) {
        return { profile: null, error: String(err?.message || err) };
      }
    }
    async function saveCloudAccountProgress(sess, payload) {
      try {
        const cl = await getSupaAccountClient();
        if (!cl || !sess) return { profile: null, error: 'Not signed in.' };
        const { data, error } = await cl.rpc('rivals_save_progress', {
          p_username: sess.username,
          p_password_hash: sess.passHash,
          p_coins: payload.coins,
          p_wins: payload.wins,
          p_losses: payload.losses,
          p_total_matches: payload.total_matches,
          p_unlocked_weapons: payload.unlocked_weapons,
          p_weapon_stats: payload.weapon_stats,
          p_favorite_weapon: payload.favorite_weapon,
          p_best_win_sec: payload.best_win_sec,
        });
        if (error) return { profile: null, missingTable: isMissingRpcErr(error), error: error.message };
        const profile = Array.isArray(data) ? data[0] : data;
        return { profile: profile ?? null, error: null };
      } catch (err) {
        return { profile: null, error: String(err?.message || err) };
      }
    }

    // --- Account, Progression, Coins (10-30/win) & Weapon Shop (200-4500) ---
    const ACCOUNT_STORAGE_KEY = 'rivals_strike_account_v1';
    const makeDefaultAccountState = () => ({
      username: 'Striker',
      coins: 0,
      wins: 0,
      losses: 0,
      totalMatches: 0,
      unlockedWeapons: [...STARTER_WEAPONS],
      weaponStats: {},
      favoriteWeapon: 'rifle',
      bestWinSec: null,
      lastAccountId: null,
    });
    const isAdminUsername = (u) => String(u || '').trim().toLowerCase() === 'admin';
    const sanitizeUnlockedList = (list, username = '') => {
      if (isAdminUsername(username)) return [...WEAPON_ORDER];
      const set = new Set(STARTER_WEAPONS);
      if (Array.isArray(list)) {
        for (const w of list) if (WEAPON_SPECS[w]) set.add(w);
      }
      return WEAPON_ORDER.filter(w => set.has(w));
    };
    const sanitizeWeaponStats = (raw) => {
      const out = {};
      if (!raw || typeof raw !== 'object') return out;
      for (const [k, v] of Object.entries(raw)) {
        if (!WEAPON_SPECS[k] || !v || typeof v !== 'object') continue;
        out[k] = {
          kills: Math.max(0, Math.floor(Number(v.kills) || 0)),
          hits: Math.max(0, Math.floor(Number(v.hits) || 0)),
          rounds: Math.max(0, Math.floor(Number(v.rounds) || 0)),
        };
      }
      return out;
    };
    const computeFavoriteWeapon = (stats, fallback = 'rifle') => {
      let bestId = WEAPON_SPECS[fallback] ? fallback : 'rifle';
      let bestScore = 0;
      for (const wId of WEAPON_ORDER) {
        const s = stats?.[wId];
        if (!s) continue;
        const sc = (s.kills || 0) * 100 + (s.rounds || 0) * 12 + (s.hits || 0) * 3;
        if (sc > bestScore) { bestScore = sc; bestId = wId; }
      }
      return bestId;
    };
    const loadLocalAccountState = () => {
      const def = makeDefaultAccountState();
      try {
        const raw = localStorage.getItem(ACCOUNT_STORAGE_KEY);
        if (!raw) return def;
        const p = JSON.parse(raw);
        if (!p || typeof p !== 'object') return def;
        const ws = sanitizeWeaponStats(p.weaponStats);
        const uw = sanitizeUnlockedList(p.unlockedWeapons);
        const fav = WEAPON_SPECS[p.favoriteWeapon] ? p.favoriteWeapon : computeFavoriteWeapon(ws, 'rifle');
        return {
          username: typeof p.username === 'string' && p.username.trim() ? p.username.trim().slice(0, 16) : def.username,
          coins: Math.max(0, Math.floor(Number(p.coins) || 0)),
          wins: Math.max(0, Math.floor(Number(p.wins) || 0)),
          losses: Math.max(0, Math.floor(Number(p.losses) || 0)),
          totalMatches: Math.max(0, Math.floor(Number(p.totalMatches) || 0)),
          unlockedWeapons: uw,
          weaponStats: ws,
          favoriteWeapon: fav,
          bestWinSec: p.bestWinSec ? Math.max(1, Number(p.bestWinSec)) : null,
          lastAccountId: typeof p.lastAccountId === 'string' ? p.lastAccountId : null,
        };
      } catch {
        return def;
      }
    };
    let accountState = loadLocalAccountState();
    let currentAuthUser = null; // { id, username, passHash }
    let accAuthMode = 'signin';
    let accSyncing = false;
    let accMissingTable = false;
    let matchStartTime = performance.now();
    let matchRewardGranted = false;
    let matchHeadshots = 0;
    let lastMatchReward = null;

    const saveLocalAccountState = () => {
      try { localStorage.setItem(ACCOUNT_STORAGE_KEY, JSON.stringify(accountState)); } catch {}
    };
    const isAdminAccount = () => Boolean(currentAuthUser && isAdminUsername(currentAuthUser.username || accountState.username));
    const isWeaponOwned = (wId) => {
      const sp = WEAPON_SPECS[wId];
      if (!sp) return false;
      if ((sp.price || 0) <= 0 || isAdminAccount()) return true;
      return accountState.unlockedWeapons.includes(wId);
    };
    let trialWeaponId = null;
    let savedBeforeTrial = null;
    const isPracticeTrialMode = () => screen === 'playing' && (gameMode === 'range' || gameMode === 'lab');
    const isWeaponUsableNow = (wId) => Boolean(WEAPON_SPECS[wId]) && (isWeaponOwned(wId) || isPracticeTrialMode());
    const enforceOwnedLoadout = () => {
      if (isPracticeTrialMode()) return;
      if (!isWeaponOwned(loadout.primary)) loadout.primary = 'rifle';
      if (!isWeaponOwned(loadout.secondary)) loadout.secondary = 'pistol';
      if (!isWeaponOwned(loadout.weapon)) loadout.weapon = loadout.primary;
      if (!WEAPON_SPECS[inspectedWeapon]) inspectedWeapon = loadout.weapon;
    };
    const clearTrialWeapon = () => {
      if (savedBeforeTrial) {
        loadout.primary = savedBeforeTrial.primary;
        loadout.secondary = savedBeforeTrial.secondary;
        loadout.weapon = savedBeforeTrial.weapon;
        savedBeforeTrial = null;
      }
      trialWeaponId = null;
      enforceOwnedLoadout();
      if (!WEAPON_SPECS[inspectedWeapon] || (!isWeaponOwned(inspectedWeapon) && homeView !== 'loadout')) {
        inspectedWeapon = loadout.weapon;
      }
    };
    const populateRangeTrySelect = () => {
      const sel = document.getElementById('range-try-select');
      if (!sel) return;
      sel.textContent = '';
      const addGroup = (label, ids) => {
        const og = document.createElement('optgroup');
        og.label = label;
        for (const wId of ids) {
          const w = WEAPON_SPECS[wId];
          if (!w) continue;
          const opt = document.createElement('option');
          opt.value = wId;
          opt.textContent = isWeaponOwned(wId) ? `${w.name} (Owned)` : `${w.name} (Try · ${w.price}c)`;
          og.appendChild(opt);
        }
        sel.appendChild(og);
      };
      addGroup('Slot 1 · Primaries', PRIMARY_WEAPONS);
      addGroup('Slot 2 · Secondaries', SECONDARY_WEAPONS);
    };
    const syncRangeTrialUi = () => {
      const sel = document.getElementById('range-try-select');
      const buyBtn = document.getElementById('range-buy-btn');
      const banner = document.getElementById('mode-banner-text');
      const inTrial = isPracticeTrialMode();
      if (sel) {
        if (!sel.options.length) populateRangeTrySelect();
        if (WEAPON_SPECS[activeW]) sel.value = activeW;
      }
      if (banner && inTrial) {
        const sp = WEAPON_SPECS[activeW];
        const unowned = sp && !isWeaponOwned(activeW);
        banner.textContent = gameMode === 'lab'
          ? (unowned ? `Lab · Trying ${sp.name}` : 'Animation & Movement Lab')
          : (unowned ? `Range · Trying ${sp.name}` : 'Practice Range · Dynamic Targets');
        banner.style.color = unowned ? '#fde68a' : '#fff';
      }
      if (buyBtn) {
        const sp = WEAPON_SPECS[activeW];
        if (inTrial && sp && !isWeaponOwned(activeW)) {
          const price = Number(sp.price) || 0;
          const canAfford = accountState.coins >= price;
          buyBtn.style.display = 'inline-flex';
          buyBtn.className = 'shop-unlock-btn' + (canAfford ? '' : ' cant-afford');
          buyBtn.textContent = canAfford ? `Buy · ${price}c` : `${price}c`;
        } else {
          buyBtn.style.display = 'none';
        }
      }
    };
    function tryWeaponInRange(wId) {
      const sp = WEAPON_SPECS[wId];
      if (!sp) return;
      if (!savedBeforeTrial) {
        savedBeforeTrial = { primary: loadout.primary, secondary: loadout.secondary, weapon: loadout.weapon };
      }
      trialWeaponId = isWeaponOwned(wId) ? null : wId;
      if (sp.wSlot === 'primary') loadout.primary = wId;
      else loadout.secondary = wId;
      loadout.weapon = wId;
      inspectedWeapon = wId;
      deployMode('range', wId);
      showToast(isWeaponOwned(wId) ? `Testing ${sp.name} in Practice Range` : `Trying ${sp.name} in Practice Range (Preview Only)`, true);
    }
    function switchTrialWeaponLive(wId) {
      const sp = WEAPON_SPECS[wId];
      if (!sp || !isPracticeTrialMode()) return;
      if (!savedBeforeTrial) {
        savedBeforeTrial = { primary: loadout.primary, secondary: loadout.secondary, weapon: loadout.weapon };
      }
      trialWeaponId = isWeaponOwned(wId) ? null : wId;
      if (sp.wSlot === 'primary') loadout.primary = wId;
      else loadout.secondary = wId;
      loadout.weapon = wId;
      inspectedWeapon = wId;
      reloading = false; adsToggled = false; adsBlend = 0; burstRem = 0; burstT = 0; relT = 0; fireCd = 0.16; smoothVmPos.y -= 0.14;
      resetAlienHeat(); resetAlienThermalGlow();
      applyAllLoadout();
      inv[wId].mag = effMag(wId);
      inv[wId].res = effRes(wId);
      syncRangeTrialUi();
      showToast(isWeaponOwned(wId) ? `Equipped ${sp.name}` : `Trying ${sp.name} (Trial — Buy to keep)`, true);
    }
    const recordWeaponStat = (wId, kind) => {
      if (!WEAPON_SPECS[wId]) return;
      if (!accountState.weaponStats[wId]) accountState.weaponStats[wId] = { kills: 0, hits: 0, rounds: 0 };
      if (kind === 'kill') accountState.weaponStats[wId].kills++;
      else if (kind === 'hit') accountState.weaponStats[wId].hits++;
      else if (kind === 'round') accountState.weaponStats[wId].rounds++;
      accountState.favoriteWeapon = computeFavoriteWeapon(accountState.weaponStats, loadout.primary);
      saveLocalAccountState();
    };
    const setAccountFeedback = (msg, kind = 'info') => {
      const el = document.getElementById('acc-feedback');
      if (!el) return;
      if (!msg) { el.className = 'acc-feedback'; el.textContent = ''; return; }
      el.className = 'acc-feedback ' + (kind === 'ok' ? 'ok' : kind === 'warn' ? 'warn' : 'err');
      el.textContent = msg;
    };
    const syncAccountUi = () => {
      const coinsEl = document.getElementById('home-coins-val');
      const tagEl = document.getElementById('home-acc-tag');
      const menuSub = document.getElementById('menu-account-sub');
      const menuPill = document.getElementById('menu-account-pill');
      if (coinsEl) coinsEl.textContent = String(accountState.coins);
      if (tagEl) {
        tagEl.textContent = currentAuthUser ? (accountState.username || 'Account') : 'Guest';
        tagEl.classList.toggle('signed', Boolean(currentAuthUser));
      }
      if (menuSub && menuPill) {
        if (currentAuthUser) {
          const totalM = accountState.wins + accountState.losses;
          const wrPct = totalM > 0 ? Math.round((accountState.wins / totalM) * 100) : 0;
          menuSub.textContent = `${accountState.username} · ${accountState.coins} Coins · ${wrPct}% Win Rate`;
          menuPill.textContent = 'PROFILE';
        } else {
          menuSub.textContent = 'Sign up / Sign in · Save coins, win rate & unlocks';
          menuPill.textContent = 'SIGN IN';
        }
      }
      const statCoins = document.getElementById('acc-stat-coins');
      const statWr = document.getElementById('acc-stat-winrate');
      const statRec = document.getElementById('acc-stat-record');
      const statFav = document.getElementById('acc-stat-fav');
      const statFavSub = document.getElementById('acc-stat-fav-sub');
      const statOwned = document.getElementById('acc-stat-owned');
      const statHead = document.getElementById('acc-stats-heading');
      const statSub = document.getElementById('acc-stats-sub');

      const total = accountState.wins + accountState.losses;
      const wr = total > 0 ? Math.round((accountState.wins / total) * 100) : 0;
      const favSpec = WEAPON_SPECS[accountState.favoriteWeapon] || WEAPON_SPECS.rifle;
      const favSt = accountState.weaponStats[favSpec.id];
      const bestStr = accountState.bestWinSec ? `${accountState.bestWinSec.toFixed(1)}s` : '--s';

      if (statCoins) statCoins.textContent = `${accountState.coins} Coins`;
      if (statWr) statWr.textContent = `${wr}%`;
      if (statRec) statRec.textContent = `${accountState.wins}W · ${accountState.losses}L · Best ${bestStr}`;
      if (statFav) statFav.textContent = favSpec.name;
      if (statFavSub) statFavSub.textContent = favSt ? `${favSt.kills} kills · ${favSt.rounds} rounds` : 'Default primary';
      if (statOwned) statOwned.textContent = `${accountState.unlockedWeapons.length} / ${WEAPON_ORDER.length}`;
      const hubCoins = document.getElementById('menu-hub-coins');
      const hubWr = document.getElementById('menu-hub-winrate');
      const hubOwned = document.getElementById('menu-hub-owned');
      if (hubCoins) hubCoins.textContent = String(accountState.coins);
      if (hubWr) hubWr.textContent = `${wr}%`;
      if (hubOwned) hubOwned.textContent = `${accountState.unlockedWeapons.length} / ${WEAPON_ORDER.length}`;

      const soEl = document.getElementById('acc-signed-out');
      const siEl = document.getElementById('acc-signed-in');
      if (soEl && siEl) {
        soEl.style.display = currentAuthUser ? 'none' : 'flex';
        siEl.style.display = currentAuthUser ? 'flex' : 'none';
      }
      if (currentAuthUser) {
        const pn = document.getElementById('acc-profile-name');
        const ps = document.getElementById('acc-profile-sub');
        const sb = document.getElementById('acc-sync-badge');
        if (pn) pn.textContent = accountState.username || 'Striker';
        if (ps) ps.textContent = `Username account · ${accountState.unlockedWeapons.length} weapons unlocked`;
        if (sb) {
          sb.textContent = accMissingTable ? 'SQL Needed' : accSyncing ? 'Syncing...' : 'Cloud Synced';
          sb.style.color = accMissingTable ? '#fde68a' : '#6ee7b7';
          sb.style.borderColor = accMissingTable ? 'rgba(251,191,36,0.5)' : 'rgba(52,211,153,0.45)';
        }
        if (statHead) statHead.textContent = 'Cloud Saved Stats';
        if (statSub) statSub.textContent = 'Automatically synced with your Supabase account';
      } else {
        if (statHead) statHead.textContent = 'Local Session Stats';
        if (statSub) statSub.textContent = 'Sign in or sign up above to save permanently to cloud';
      }
      const mIn = document.getElementById('acc-mode-signin'), mUp = document.getElementById('acc-mode-signup');
      const subBtn = document.getElementById('acc-submit-btn');
      const pwInp = document.getElementById('acc-password');
      if (mIn && mUp && subBtn) {
        mIn.classList.toggle('active-emerald', accAuthMode === 'signin');
        mUp.classList.toggle('active-emerald', accAuthMode === 'signup');
        subBtn.textContent = accAuthMode === 'signup' ? 'Create Account' : 'Sign In';
      }
      if (pwInp) pwInp.autocomplete = accAuthMode === 'signup' ? 'new-password' : 'current-password';
    };
    const buildCloudPayload = () => ({
      coins: accountState.coins,
      wins: accountState.wins,
      losses: accountState.losses,
      total_matches: accountState.totalMatches,
      unlocked_weapons: sanitizeUnlockedList(accountState.unlockedWeapons, currentAuthUser?.username),
      weapon_stats: accountState.weaponStats,
      favorite_weapon: computeFavoriteWeapon(accountState.weaponStats, accountState.favoriteWeapon),
      best_win_sec: accountState.bestWinSec,
    });
    const applyCloudRowToState = (row) => {
      if (!row) return;
      const ws = sanitizeWeaponStats(row.weapon_stats);
      const uw = sanitizeUnlockedList(row.unlocked_weapons, row.username);
      accountState = {
        username: row.username || accountState.username || 'Striker',
        coins: Math.max(0, Math.floor(Number(row.coins) || 0)),
        wins: Math.max(0, Math.floor(Number(row.wins) || 0)),
        losses: Math.max(0, Math.floor(Number(row.losses) || 0)),
        totalMatches: Math.max(0, Math.floor(Number(row.total_matches) || 0)),
        unlockedWeapons: uw,
        weaponStats: ws,
        favoriteWeapon: WEAPON_SPECS[row.favorite_weapon] ? row.favorite_weapon : computeFavoriteWeapon(ws, 'rifle'),
        bestWinSec: row.best_win_sec ? Number(row.best_win_sec) : null,
        lastAccountId: row.id || accountState.lastAccountId,
      };
      const cs = document.getElementById('callsign-input');
      if (cs && accountState.username) cs.value = accountState.username;
      enforceOwnedLoadout();
      saveLocalAccountState();
      syncAccountUi();
      if (typeof applyAllLoadout === 'function') applyAllLoadout();
    };
    async function syncAccountToCloud() {
      if (!currentAuthUser || !isSupabaseAccountConfigured) return;
      accSyncing = true;
      syncAccountUi();
      const res = await saveCloudAccountProgress(currentAuthUser, buildCloudPayload());
      accSyncing = false;
      if (res.missingTable) {
        accMissingTable = true;
        setAccountFeedback('Supabase account table/functions missing. Run the SQL snippet in Supabase SQL Editor to enable cloud saving.', 'warn');
      } else if (res.error) {
        setAccountFeedback('Cloud sync error: ' + res.error, 'err');
      } else {
        accMissingTable = false;
        accountState.lastAccountId = currentAuthUser.id;
        saveLocalAccountState();
      }
      syncAccountUi();
    }
    async function hydrateSignedInProfile(profile, passHash, silent = false) {
      if (!profile) return;
      currentAuthUser = { id: profile.id, username: profile.username, passHash };
      saveAuthSession(currentAuthUser);
      accMissingTable = false;
      const cs = document.getElementById('callsign-input');
      if (cs && profile.username) cs.value = profile.username;

      const isAdmin = isAdminUsername(profile.username);
      const hadSameUserLocal = accountState.lastAccountId === profile.id && accountState.totalMatches > (Number(profile.total_matches) || 0);
      const hadGuestProgress = !accountState.lastAccountId && (accountState.totalMatches > 0 || accountState.coins > 0 || accountState.unlockedWeapons.length > STARTER_WEAPONS.length);
      if (hadSameUserLocal) {
        accountState.username = profile.username;
        if (isAdmin) accountState.unlockedWeapons = [...WEAPON_ORDER];
        await syncAccountToCloud();
      } else if (hadGuestProgress) {
        accountState.username = profile.username;
        accountState.coins += Math.max(0, Number(profile.coins) || 0);
        accountState.wins += Math.max(0, Number(profile.wins) || 0);
        accountState.losses += Math.max(0, Number(profile.losses) || 0);
        accountState.totalMatches += Math.max(0, Number(profile.total_matches) || 0);
        accountState.unlockedWeapons = sanitizeUnlockedList([...(profile.unlocked_weapons || []), ...accountState.unlockedWeapons], profile.username);
        const mergedStats = sanitizeWeaponStats(profile.weapon_stats);
        for (const [wk, wv] of Object.entries(accountState.weaponStats)) {
          if (!mergedStats[wk]) mergedStats[wk] = { kills: 0, hits: 0, rounds: 0 };
          mergedStats[wk].kills += wv.kills || 0;
          mergedStats[wk].hits += wv.hits || 0;
          mergedStats[wk].rounds += wv.rounds || 0;
        }
        accountState.weaponStats = mergedStats;
        accountState.favoriteWeapon = computeFavoriteWeapon(mergedStats, profile.favorite_weapon || 'rifle');
        if (profile.best_win_sec && (!accountState.bestWinSec || profile.best_win_sec < accountState.bestWinSec)) {
          accountState.bestWinSec = Number(profile.best_win_sec);
        }
        accountState.lastAccountId = profile.id;
        saveLocalAccountState();
        enforceOwnedLoadout();
        if (typeof applyAllLoadout === 'function') applyAllLoadout();
        await syncAccountToCloud();
      } else {
        applyCloudRowToState(profile);
        if (isAdmin && sanitizeUnlockedList(profile.unlocked_weapons).length < WEAPON_ORDER.length) {
          await syncAccountToCloud();
        }
      }
      if (!silent) setAccountFeedback(`Signed in as ${profile.username} — progress synced.`, 'ok');
      syncAccountUi();
    }
    function buyWeapon(wId) {
      const sp = WEAPON_SPECS[wId];
      if (!sp) return;
      if (isWeaponOwned(wId)) {
        if (sp.wSlot === 'primary') loadout.primary = wId;
        else loadout.secondary = wId;
        loadout.weapon = wId;
        inspectedWeapon = wId;
        applyAllLoadout();
        return;
      }
      const price = Math.max(0, Number(sp.price) || 0);
      if (accountState.coins < price) {
        showToast(`Need ${price - accountState.coins} more Coins for ${sp.name} (win matches to earn 10–30 Coins)`);
        return;
      }
      accountState.coins -= price;
      accountState.unlockedWeapons = sanitizeUnlockedList([...accountState.unlockedWeapons, wId]);
      if (sp.wSlot === 'primary') loadout.primary = wId;
      else loadout.secondary = wId;
      loadout.weapon = wId;
      inspectedWeapon = wId;
      if (savedBeforeTrial) {
        if (sp.wSlot === 'primary') savedBeforeTrial.primary = wId;
        else savedBeforeTrial.secondary = wId;
        savedBeforeTrial.weapon = wId;
      }
      if (trialWeaponId === wId) trialWeaponId = null;
      saveLocalAccountState();
      syncAccountUi();
      populateRangeTrySelect();
      applyAllLoadout();
      syncRangeTrialUi();
      if (typeof audio !== 'undefined') { audio.ensure(); audio.kill(); }
      showToast(`Unlocked ${sp.name} for ${price} Coins!`, true);
      syncAccountToCloud();
    }
    function computeMatchCoinReward(elapsedSec, myScore, oppScore) {
      // Base 10 + Speed Bonus (0..14) + Score Margin (0..4) + Headshot Bonus (0..2) => Clamped 10..30
      let speedBonus = 0;
      if (elapsedSec <= 35) speedBonus = 14;
      else if (elapsedSec <= 55) speedBonus = 11;
      else if (elapsedSec <= 80) speedBonus = 8;
      else if (elapsedSec <= 115) speedBonus = 5;
      else if (elapsedSec <= 160) speedBonus = 2;

      const margin = (Number(myScore) || 0) - (Number(oppScore) || 0);
      const marginBonus = oppScore === 0 && myScore >= 2 ? 4 : margin >= 2 ? 2 : 1;
      const hsBonus = matchHeadshots >= 2 ? 2 : matchHeadshots === 1 ? 1 : 0;
      const total = Math.max(10, Math.min(30, 10 + speedBonus + marginBonus + hsBonus));

      const tags = [`${elapsedSec.toFixed(1)}s Win (+${10 + speedBonus})`];
      if (oppScore === 0 && myScore >= 2) tags.push('Shutout (+4)');
      else if (margin >= 2) tags.push(`+${margin} Lead (+2)`);
      if (hsBonus > 0) tags.push(`${matchHeadshots} HS (+${hsBonus})`);
      return { coins: total, elapsedSec, tags };
    }
    function finalizeMatchOutcome(won, myScore, oppScore) {
      if (matchRewardGranted) return;
      if (gameMode !== 'duel' && gameMode !== 'live1v1' && gameMode !== 'live2v2') return;
      matchRewardGranted = true;
      const elapsedSec = Math.max(1, (performance.now() - matchStartTime) / 1000);
      accountState.totalMatches++;
      if (won) {
        accountState.wins++;
        if (!accountState.bestWinSec || elapsedSec < accountState.bestWinSec) {
          accountState.bestWinSec = Number(elapsedSec.toFixed(1));
        }
        const reward = computeMatchCoinReward(elapsedSec, myScore, oppScore);
        accountState.coins += reward.coins;
        lastMatchReward = reward;
        showToast(`Victory! +${reward.coins} Coins (${elapsedSec.toFixed(1)}s)`, true);
      } else {
        accountState.losses++;
        lastMatchReward = { coins: 0, elapsedSec, tags: ['Match Lost · Win for 10–30 Coins'] };
      }
      accountState.favoriteWeapon = computeFavoriteWeapon(accountState.weaponStats, loadout.primary);
      saveLocalAccountState();
      syncAccountUi();
      syncAccountToCloud();
    }

    let yaw = 0, pitch = 0, lookDX = 0, lookDY = 0, smoothEye = PHYS.EYE, smoothRoll = 0, bobPh = 0, landCamDip = 0;
    let orbitYaw = 0.32, orbitPitch = 0.16, dragAim = false, dragDist = 0, lx = 0, ly = 0;
    const thirdCam = new THREE.Vector3(0, 2.2, 23.6);
    let camMode = 'first', gameMode = 'duel', forcedAnim = null;
    let locked = false, mLeft = false, mJust = false, mRight = false, adsToggled = false, hoverX = null, hoverY = null, qJump = false, qSlide = false;
    const keys = new Set();
    const detectDeviceType = () => {
      const coarse = typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
      const uaMob = /Android|iPhone|iPad|iPod|Mobile|Tablet|Silk|Kindle/i.test(navigator.userAgent || '');
      const hasTouch = (navigator.maxTouchPoints || 0) > 0 || ('ontouchstart' in window);
      return (coarse || uaMob || (hasTouch && window.innerWidth <= 900)) ? 'mobile' : 'pc';
    };
    let deviceType = detectDeviceType(), deviceManualOverride = false;
    let touchMoveX = 0, touchMoveY = 0, touchSprint = false;

    const SETTINGS_STORAGE_KEY = 'rivals_strike_settings_v1';
    const DEFAULT_TOUCH_LAYOUT = {
      joy:    { x: 12, y: 72, scale: 1.00 },
      fire:   { x: 89, y: 69, scale: 1.00 },
      ads:    { x: 75, y: 74, scale: 1.00 },
      jump:   { x: 76, y: 59, scale: 1.00 },
      slide:  { x: 66, y: 62, scale: 1.00 },
      reload: { x: 87, y: 50, scale: 1.00 },
      cam:    { x: 74, y: 50, scale: 1.00 },
    };
    const TOUCH_PRESETS = {
      default: DEFAULT_TOUCH_LAYOUT,
      claw: {
        joy:    { x: 13, y: 71, scale: 1.00 },
        fire:   { x: 16, y: 27, scale: 1.05 },
        ads:    { x: 85, y: 27, scale: 1.00 },
        jump:   { x: 86, y: 63, scale: 1.05 },
        slide:  { x: 74, y: 71, scale: 1.00 },
        reload: { x: 73, y: 26, scale: 0.95 },
        cam:    { x: 60, y: 26, scale: 0.90 },
      },
      large: {
        joy:    { x: 14, y: 70, scale: 1.25 },
        fire:   { x: 88, y: 68, scale: 1.30 },
        ads:    { x: 73, y: 73, scale: 1.15 },
        jump:   { x: 75, y: 55, scale: 1.15 },
        slide:  { x: 63, y: 60, scale: 1.10 },
        reload: { x: 88, y: 45, scale: 1.10 },
        cam:    { x: 74, y: 42, scale: 1.05 },
      },
      lefty: {
        joy:    { x: 87, y: 72, scale: 1.00 },
        fire:   { x: 11, y: 69, scale: 1.05 },
        ads:    { x: 25, y: 74, scale: 1.00 },
        jump:   { x: 24, y: 59, scale: 1.00 },
        slide:  { x: 34, y: 62, scale: 1.00 },
        reload: { x: 13, y: 50, scale: 1.00 },
        cam:    { x: 26, y: 50, scale: 1.00 },
      },
    };
    const TOUCH_CTRL_NAMES = { joy: 'Joystick', fire: 'Fire', ads: 'Aim / ADS', jump: 'Jump', slide: 'Slide', reload: 'Reload', cam: 'Camera' };
    const cloneTouchLayout = (src) => {
      const out = {};
      for (const k of Object.keys(DEFAULT_TOUCH_LAYOUT)) {
        const s = (src && src[k]) || DEFAULT_TOUCH_LAYOUT[k];
        out[k] = {
          x: THREE.MathUtils.clamp(Number(s.x) || DEFAULT_TOUCH_LAYOUT[k].x, 6, 94),
          y: THREE.MathUtils.clamp(Number(s.y) || DEFAULT_TOUCH_LAYOUT[k].y, 14, 88),
          scale: THREE.MathUtils.clamp(Number(s.scale) || 1, 0.65, 1.75),
        };
      }
      return out;
    };
    const makeDefaultSettings = () => ({
      lookSens: 1.00,
      adsSens: 1.00,
      touchSens: 1.00,
      fov: 76,
      invertY: false,
      autoSprint: false,
      touchShowMode: 'auto', // 'auto' | 'always' | 'off'
      btnScale: 1.00,
      btnOpacity: 0.92,
      crosshairColor: '#ffffff',
      crosshairScale: 1.00,
      touchLayout: cloneTouchLayout(DEFAULT_TOUCH_LAYOUT),
    });
    const loadSettings = () => {
      const def = makeDefaultSettings();
      try {
        const raw = localStorage.getItem(SETTINGS_STORAGE_KEY);
        if (!raw) return def;
        const parsed = JSON.parse(raw);
        if (!parsed || typeof parsed !== 'object') return def;
        return {
          lookSens: THREE.MathUtils.clamp(Number(parsed.lookSens) || def.lookSens, 0.2, 3.0),
          adsSens: THREE.MathUtils.clamp(Number(parsed.adsSens) || def.adsSens, 0.2, 2.0),
          touchSens: THREE.MathUtils.clamp(Number(parsed.touchSens) || def.touchSens, 0.3, 3.0),
          fov: THREE.MathUtils.clamp(Math.round(Number(parsed.fov) || def.fov), 60, 105),
          invertY: Boolean(parsed.invertY),
          autoSprint: Boolean(parsed.autoSprint),
          touchShowMode: ['auto', 'always', 'off'].includes(parsed.touchShowMode) ? parsed.touchShowMode : 'auto',
          btnScale: THREE.MathUtils.clamp(Number(parsed.btnScale) || def.btnScale, 0.65, 1.6),
          btnOpacity: THREE.MathUtils.clamp(Number(parsed.btnOpacity) || def.btnOpacity, 0.35, 1.0),
          crosshairColor: typeof parsed.crosshairColor === 'string' ? parsed.crosshairColor : def.crosshairColor,
          crosshairScale: THREE.MathUtils.clamp(Number(parsed.crosshairScale) || def.crosshairScale, 0.6, 1.8),
          touchLayout: cloneTouchLayout(parsed.touchLayout),
        };
      } catch {
        return def;
      }
    };
    let rivalsSettings = loadSettings();
    let settingsSelectedBtn = 'joy';
    const saveSettings = () => {
      try { localStorage.setItem(SETTINGS_STORAGE_KEY, JSON.stringify(rivalsSettings)); } catch {}
    };
    const isSettingsOverlayOpen = () => {
      const sm = document.getElementById('settings-modal');
      const am = document.getElementById('account-modal');
      const le = document.getElementById('layout-editor');
      return (sm && sm.style.display === 'flex') || (am && am.style.display === 'flex') || (le && le.style.display === 'block');
    };
    const TOUCH_CTRL_IDS = {
      joy: 'touch-joy', fire: 'touch-fire-btn', ads: 'touch-ads-btn',
      jump: 'touch-jump-btn', slide: 'touch-slide-btn', reload: 'touch-reload-btn', cam: 'touch-cam-btn',
    };
    const applyTouchLayout = () => {
      for (const k of Object.keys(TOUCH_CTRL_IDS)) {
        const el = document.getElementById(TOUCH_CTRL_IDS[k]);
        const cfg = rivalsSettings.touchLayout[k] || DEFAULT_TOUCH_LAYOUT[k];
        if (!el) continue;
        el.style.left = cfg.x + '%';
        el.style.top = cfg.y + '%';
        const sc = (cfg.scale || 1) * (rivalsSettings.btnScale || 1);
        el.style.transform = `translate(-50%, -50%) scale(${sc.toFixed(3)})`;
        el.style.opacity = String(rivalsSettings.btnOpacity);
      }
    };
    const applySettings = () => {
      applyTouchLayout();
      if (screen === 'home' && Math.abs(camera.fov - rivalsSettings.fov) > 0.1) {
        camera.fov = rivalsSettings.fov;
        camera.updateProjectionMatrix();
      }
      saveSettings();
      if (typeof syncDeviceUi === 'function') syncDeviceUi();
    };

    const BOT_PRIMARIES = PRIMARY_WEAPONS.filter(w => !SCIFI_IDS.has(w));
    const BOT_SECONDARIES = SECONDARY_WEAPONS.filter(w => !SCIFI_IDS.has(w));
    const BOT_DIFFS = {
      easy:   { label:'Easy',   desc:'Relaxed aim, slower reactions & gentle pacing',       rMaxHp:100, fireDelayMult:1.85, spread:0.145, hitScale:0.42, dmgScale:0.48, hsChance:0.00, strafeMin:1.35, strafeSpan:1.15, strafeAmp:0.65, jumpMin:3.8, jumpSpan:2.4, speedMult:0.78, slideChance:0.00 },
      medium: { label:'Medium', desc:'Balanced aim, strafing & random non-alien loadout',   rMaxHp:100, fireDelayMult:1.18, spread:0.075, hitScale:0.68, dmgScale:0.68, hsChance:0.12, strafeMin:0.85, strafeSpan:0.75, strafeAmp:0.85, jumpMin:2.2, jumpSpan:1.8, speedMult:0.94, slideChance:0.00 },
      hard:   { label:'Hard',   desc:'Sharp tracking, fast strafes, slides & weapon swaps', rMaxHp:120, fireDelayMult:0.82, spread:0.034, hitScale:0.90, dmgScale:0.86, hsChance:0.26, strafeMin:0.42, strafeSpan:0.55, strafeAmp:1.00, jumpMin:1.4, jumpSpan:1.3, speedMult:1.06, slideChance:0.28 },
    };
    let botDifficulty = 'medium';
    const rLoadout = { primary:'rifle', secondary:'pistol', weapon:'rifle', skin:'cobalt', optic:'holo', barrel:'compensator', magStock:'quickmag', stock:'tactical' };
    const rollBotLoadout = () => {
      const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
      const pri = pick(BOT_PRIMARIES);
      const sec = pick(BOT_SECONDARIES);
      rLoadout.primary = pri;
      rLoadout.secondary = sec;
      rLoadout.weapon = pri;
      rLoadout.skin = pick(Object.keys(SKINS));
      rLoadout.optic = pick(Object.keys(OPTICS));
      rLoadout.barrel = pick(Object.keys(BARRELS));
      rLoadout.magStock = pick(Object.keys(MAG_STOCKS));
      rLoadout.stock = pick(Object.keys(STOCKS));
      rRig.applyLoadout(rLoadout);
      rMaxHp = BOT_DIFFS[botDifficulty].rMaxHp;
      rHp = rMaxHp;
      rAmmo = WEAPON_SPECS[rLoadout.weapon].magSize;
      rRel = 0; rRelDur = WEAPON_SPECS[rLoadout.weapon].reloadDur || 1.75; rCd = 0.8;
    };

    const ALIEN_HEAT_CFG = {
      plasma:    { perShot: 2.15, coolDelay: 0.28, coolRate: 25, overheatCoolRate: 32 },
      arc_burst: { perShot: 3.05, coolDelay: 0.30, coolRate: 24, overheatCoolRate: 31 },
    };
    const alienHeat = { plasma: 0, arc_burst: 0 };
    const alienOverheated = { plasma: false, arc_burst: false };
    const alienHeatHold = { plasma: 0, arc_burst: 0 };
    const resetAlienHeat = () => {
      for (const k of Object.keys(ALIEN_HEAT_CFG)) {
        alienHeat[k] = 0; alienOverheated[k] = false; alienHeatHold[k] = 0;
      }
    };
    const resetAlienThermalGlow = () => {
      if (!ALIEN_MATS) return;
      ALIEN_MATS.glow.color.setHex(0x39ff9a);
      ALIEN_MATS.glowSolid.color.setHex(0x8dffc2);
      ALIEN_MATS.crystal.emissive.setHex(0x00d977);
    };

    let hp = 200, maxHp = 200, stamina = 100, rHp = 100, rMaxHp = 100, rAmmo = 30, rRel = 0, rRelDur = 1.75, rCd = 0.8, rStrafe = 1, rStT = 1.2, rJpT = 2, rSlideT = 2.6;
    let pScore = 0, rScore = 0, roundNo = 1, roundState = 'active', roundWinner = null, roundWait = 0;
    let activeW = 'rifle', fireCd = 0, burstRem = 0, burstT = 0, reloading = false, relT = 0, relStage = 0, shootPulse = 0, landDip = 0, rShoot = 0, rDip = 0;
    let adsBlend = 0, isFocusAim = false, focusStam = 100, focusExhausted = false, aimDistM = null, aimOnTgt = false;
    const aimTgtScratch = [];
    let recPitch = 0, recYaw = 0, dynSpread = 0, hitType = 'none', hitKill = false, hitT = 0, flashT = 0, vmWalk = 0;
    let dmgFlash = 0, dmgAngle = 0, dmgRoll = 0, rDmgFlash = 0, rHitT = 0, rHitHead = false;
    let smoothVmPos = new THREE.Vector3().copy(vmWeapons.rifle.hipPos), smoothVmRot = new THREE.Euler().copy(vmWeapons.rifle.hipRot), swayX = 0, swayY = 0, airLag = 0;
    const inv = Object.fromEntries(WEAPON_ORDER.map(id => [id, { mag: WEAPON_SPECS[id].magSize, res: WEAPON_SPECS[id].reserveMax }]));
    const tracers = [], sparks = [];
    const tracerGeo = new THREE.CylinderGeometry(0.018,0.018,1,6).rotateX(Math.PI/2);
    const sparkGeo = new THREE.BoxGeometry(0.06,0.06,0.06);
    const ray = new THREE.Raycaster(), euler = new THREE.Euler(0,0,0,'YXZ'), vA = new THREE.Vector3(), vB = new THREE.Vector3(), vC = new THREE.Vector3();

    // --- Live Multiplayer State & Dual Transport (Supabase Realtime Broadcast+Presence + WebSocket Fallback) ---
    const SHARED_APP_URL = 'https://ais-pre-ctagynx6toybswhzlascvf-721831828562.us-west2.run.app';
    const DEV_APP_URL = 'https://ais-dev-ctagynx6toybswhzlascvf-721831828562.us-west2.run.app';
    const isExternalEmbedHost = /googleusercontent\.com|sites\.google\.com|github\.io|^$/i.test(window.location.hostname || '');
    const injectedMpCfg = /*__RIVALS_MP_CONFIG_JSON__*/ (typeof window !== 'undefined' && window.__RIVALS_MP_CONFIG__) || null;
    const urlParams = new URLSearchParams(window.location.search);
    const savedServerUrl = (() => { try { return localStorage.getItem('rivals_mp_server_url') || ''; } catch { return ''; } })();
    const rawServerParam = urlParams.get('server') || (injectedMpCfg && injectedMpCfg.serverUrl) || savedServerUrl || (isExternalEmbedHost ? SHARED_APP_URL : '');
    let mpHttpBase = '';
    const setMpHttpBase = (raw) => {
      mpHttpBase = '';
      if (!raw) return;
      try {
        const parsed = new URL(raw, window.location.origin);
        if (parsed.protocol === 'http:' || parsed.protocol === 'https:') mpHttpBase = parsed.origin;
      } catch {}
    };
    setMpHttpBase(rawServerParam);
    const serverInpEl = document.getElementById('mp-server-input');
    if (serverInpEl) serverInpEl.value = mpHttpBase || SHARED_APP_URL;
    const getMpWsUrl = () => mpHttpBase
      ? mpHttpBase.replace(/^http/i, 'ws') + '/ws'
      : (window.location.protocol === 'https:' ? 'wss:' : 'ws:') + '//' + window.location.host + '/ws';
    const inviteCodeParam = (urlParams.get('room') || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 8);
    let inviteConsumed = inviteCodeParam.length < 2;

    let mpWs = null, mpConnected = false, mpReconTimer = null, mpReconDelay = 800, mpLastStateAt = 0;
    const mpPending = [];
    let mpTransport = 'pending'; // 'pending' | 'supabase' | 'ws'
    let mpInitError = '';
    let mpSupaClient = null, mpSupaLobby = null, mpSupaRoom = null, mpSupaActive = false;
    let mpSupaInitPromise = null;
    const mpSupaPendingActions = [];
    let localPlayerId = (typeof crypto !== 'undefined' && crypto.randomUUID) ? crypto.randomUUID().slice(0, 12) : Math.random().toString(36).slice(2, 14);
    let localTeam = 'alpha', liveRoom = null, liveAlive = true, spectatingName = null;
    let privRoomMode = 'live1v1', roomsPollTimer = null;
    const remoteActors = new Map();
    const markerEls = new Map();
    let toastTimer = null;

    // Supabase host-authority state
    let supaHostRoom = null, supaLastRoomSnap = null, supaLocalJoinedAt = Date.now();
    let supaJoinTimer = null, supaAwaitingCode = null;
    const supaPeerJoinedAt = new Map(), supaPeerLoadouts = new Map(), supaPeerMotions = new Map();

    function showToast(msg, ok = false) {
      const el = document.getElementById('live-toast');
      el.textContent = msg;
      el.style.background = ok ? 'rgba(6, 78, 59, 0.94)' : 'rgba(153, 27, 27, 0.94)';
      el.style.borderColor = ok ? 'rgba(52, 211, 153, 0.55)' : 'rgba(248, 113, 113, 0.5)';
      el.style.color = ok ? '#d1fae5' : '#fee2e2';
      el.style.display = 'block';
      if (toastTimer) clearTimeout(toastTimer);
      toastTimer = setTimeout(() => { el.style.display = 'none'; }, 3200);
    }

    function getCallsign() {
      const inp = document.getElementById('callsign-input');
      const cleaned = (inp ? inp.value : 'Striker').replace(/[^a-zA-Z0-9 _.-]/g, '').trim().slice(0, 16);
      return cleaned.length >= 2 ? cleaned : 'Striker';
    }

    function updateConnTag(txt, ok) {
      const tag = document.getElementById('mp-conn-tag');
      if (tag) {
        tag.textContent = txt;
        tag.style.color = ok ? '#34d399' : '#94a3b8';
      }
      const sw = document.getElementById('mp-server-wrap');
      if (sw) {
        sw.style.display = (!ok && mpTransport === 'ws' && isExternalEmbedHost && !mpInitError) ? 'flex' : 'none';
      }
      if (!ok && mpInitError && tag) {
        tag.textContent = mpInitError;
        tag.style.color = '#fbbf24';
      }
    }

    const supaSpawnFor = (team, slot) => {
      const x = slot === 0 ? -2.2 : 2.2;
      return team === 'alpha' ? { x, y: 0, z: 20, yaw: 0 } : { x, y: 0, z: -20, yaw: Math.PI };
    };
    const supaDefaultMotion = (sp) => ({
      x: sp.x, y: sp.y, z: sp.z, yaw: sp.yaw, pitch: 0, vx: 0, vy: 0, vz: 0,
      grounded: true, sliding: false, sprinting: false, reloading: false, reloadProgress: 0, shootPulse: 0, animState: 'idle',
    });
    const supaGenCode = () => {
      const abc = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
      let out = '';
      for (let i = 0; i < 6; i++) out += abc[Math.floor(Math.random() * abc.length)];
      return out;
    };
    const supaSanitizeLoadout = (raw) => {
      if (!raw || typeof raw !== 'object') return { ...loadout };
      return {
        weapon: WEAPON_SPECS[raw.weapon] ? raw.weapon : loadout.primary,
        primary: WEAPON_SPECS[raw.primary] ? raw.primary : loadout.primary,
        secondary: WEAPON_SPECS[raw.secondary] ? raw.secondary : loadout.secondary,
        skin: SKINS[raw.skin] ? raw.skin : loadout.skin,
        optic: OPTICS[raw.optic] ? raw.optic : loadout.optic,
        barrel: BARRELS[raw.barrel] ? raw.barrel : loadout.barrel,
        magStock: MAG_STOCKS[raw.magStock] ? raw.magStock : loadout.magStock,
        stock: STOCKS[raw.stock] ? raw.stock : loadout.stock,
      };
    };

    async function initMpSupabaseConfig() {
      try {
        let cfg = (injectedMpCfg && injectedMpCfg.supabaseConfigured) ? injectedMpCfg : null;
        if (!cfg) {
          const bases = mpHttpBase ? [mpHttpBase] : [''];
          if (isExternalEmbedHost) {
            if (!bases.includes(SHARED_APP_URL)) bases.push(SHARED_APP_URL);
            if (!bases.includes(DEV_APP_URL)) bases.push(DEV_APP_URL);
          }
          for (const base of bases) {
            try {
              const res = await fetch(`${base}/api/multiplayer-config`);
              if (res.ok) {
                const candidate = await res.json();
                if (candidate && candidate.supabaseConfigured) {
                  cfg = candidate;
                  if (base) {
                    setMpHttpBase(base);
                    const si = document.getElementById('mp-server-input');
                    if (si) si.value = base;
                  }
                  break;
                }
              }
            } catch {}
          }
        }
        if (!cfg) {
          cfg = getMpSupabaseFallbackConfig();
        }
        if (cfg && cfg.supabaseConfigured && cfg.supabaseUrl && cfg.supabaseAnonKey) {
          const mod = await loadSupaModule();
          mpSupaClient = mod.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey, {
            auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
            realtime: { params: { eventsPerSecond: 30 } },
          });
          mpTransport = 'supabase';
          mpInitError = '';
          return;
        }
      } catch (err) {
        mpInitError = 'Realtime load error: ' + String(err && err.message ? err.message : err).slice(0, 42);
      }
      mpTransport = 'ws';
    }
    mpSupaInitPromise = initMpSupabaseConfig();

    function refreshActorTeams() {
      for (const actor of remoteActors.values()) {
        actor.rig.setHitboxMeta(actor.team === localTeam ? 'ally' : 'rival', actor.id);
      }
    }

    function clearRemoteActors() {
      for (const actor of remoteActors.values()) {
        scene.remove(actor.rig.root);
        actor.rig.dispose();
      }
      remoteActors.clear();
      for (const el of markerEls.values()) el.remove();
      markerEls.clear();
      document.getElementById('remote-markers').textContent = '';
    }

    function removeRemoteActor(id) {
      const actor = remoteActors.get(id);
      if (actor) {
        scene.remove(actor.rig.root);
        actor.rig.dispose();
        remoteActors.delete(id);
      }
      const mk = markerEls.get(id);
      if (mk) { mk.remove(); markerEls.delete(id); }
    }

    function upsertRemoteActor(peer) {
      let actor = remoteActors.get(peer.id);
      if (!actor) {
        const rig = createRig(peer.team === 'bravo' ? 'bravo' : 'alpha');
        scene.add(rig.root);
        actor = {
          id: peer.id,
          name: peer.name,
          team: peer.team,
          hp: peer.hp ?? 200,
          maxHp: peer.maxHp ?? 200,
          alive: peer.alive !== false,
          rig,
          currentPos: new THREE.Vector3(peer.motion?.x || 0, peer.motion?.y || 0, peer.motion?.z || 0),
          targetPos: new THREE.Vector3(peer.motion?.x || 0, peer.motion?.y || 0, peer.motion?.z || 0),
          currentYaw: peer.motion?.yaw || 0,
          targetYaw: peer.motion?.yaw || 0,
          targetPitch: peer.motion?.pitch || 0,
          vx: 0, vy: 0, vz: 0,
          grounded: true, sliding: false, sprinting: false, reloading: false, reloadProgress: 0,
          shootPulse: 0, animState: 'idle', hitFlashTimer: 0, hitIsHead: false,
        };
        rig.root.position.copy(actor.currentPos);
        rig.root.rotation.y = actor.currentYaw + Math.PI;
        remoteActors.set(peer.id, actor);
      }
      actor.name = peer.name;
      if (actor.team !== peer.team) {
        scene.remove(actor.rig.root);
        actor.rig.dispose();
        actor.rig = createRig(peer.team === 'bravo' ? 'bravo' : 'alpha');
        scene.add(actor.rig.root);
        actor.team = peer.team;
      }
      actor.hp = peer.hp ?? 200;
      actor.maxHp = peer.maxHp ?? 200;
      actor.alive = peer.alive !== false;
      actor.rig.root.visible = actor.alive;
      if (peer.loadout) actor.rig.applyLoadout(peer.loadout);
      actor.rig.setHitboxMeta(actor.team === localTeam ? 'ally' : 'rival', actor.id);
      return actor;
    }

    function syncLiveScoreboard() {
      if (!liveRoom) return;
      document.getElementById('alpha-score').textContent = liveRoom.alphaScore;
      document.getElementById('bravo-score').textContent = liveRoom.bravoScore;
      document.getElementById('alpha-lbl').textContent = localTeam === 'alpha' ? 'Alpha (You)' : 'Alpha';
      document.getElementById('bravo-lbl').textContent = localTeam === 'bravo' ? 'Bravo (You)' : 'Bravo';
      const ml = liveRoom.mode === 'live2v2' ? 'LIVE 2v2' : 'LIVE 1v1';
      document.getElementById('live-mode-rnd').textContent = `${ml} · R${liveRoom.roundNumber}`;
      document.getElementById('live-room-code').textContent = `Room ${liveRoom.code}`;

      const renderTeamBars = (containerId, teamId, color) => {
        const el = document.getElementById(containerId);
        el.textContent = '';
        const list = (liveRoom.players || []).filter(p => p.team === teamId);
        for (const pl of list) {
          const track = document.createElement('div');
          track.className = 'bar-track';
          track.style.cssText = 'width:52px;height:6px;background:rgba(15,23,42,0.9);border:1px solid rgba(255,255,255,0.1);';
          const fill = document.createElement('div');
          fill.className = 'bar-fill';
          fill.style.width = `${pl.alive ? Math.max(0, Math.min(100, (pl.hp / Math.max(1, pl.maxHp)) * 100)) : 0}%`;
          fill.style.background = pl.alive ? color : '#334155';
          track.appendChild(fill);
          el.appendChild(track);
        }
      };
      renderTeamBars('alpha-hp-bars', 'alpha', '#38bdf8');
      renderTeamBars('bravo-hp-bars', 'bravo', '#f97316');

      const wb = document.getElementById('live-waiting-bar');
      if (liveRoom.state === 'waiting') {
        wb.style.display = 'flex';
        document.getElementById('live-wait-text').textContent = `Waiting for players (${liveRoom.players.length}/${liveRoom.maxPlayers}) · ${MAPS[liveRoom.selectedMap]?.shortName || 'Proving Grounds'}`;
        const se = document.getElementById('start-early-btn');
        se.style.display = (liveRoom.hostId === localPlayerId && liveRoom.players.length >= 2) ? 'inline-block' : 'none';
        renderLiveVoteUi();
      } else {
        wb.style.display = 'none';
      }
    }

    function handleMpMessage(msg) {
      if (!msg || typeof msg.type !== 'string') return;
      if (msg.type === 'welcome') {
        localPlayerId = String(msg.playerId || '');
      } else if (msg.type === 'room:joined') {
        clearRemoteActors();
        localPlayerId = msg.playerId;
        localTeam = msg.team;
        liveRoom = msg.room;
        supaLastRoomSnap = msg.room;
        liveAlive = true;
        spectatingName = null;
        deployLiveArena(msg.room.mode, msg.spawn, msg.room.selectedMap);
        for (const peer of (msg.peers || [])) upsertRemoteActor(peer);
        syncLiveScoreboard();
      } else if (msg.type === 'room:update') { /*FIX-LEAVE-A*/ if (msg.room && msg.room.state === 'waiting' && roundState !== 'active') { roundState = 'active'; roundWinner = null; hp = maxHp; stamina = 100; liveAlive = true; reloading = false; adsToggled = false; adsBlend = 0; burstRem = 0; burstT = 0; relT = 0; document.getElementById('round-overlay').style.display = 'none'; for (const k of Object.keys(inv)) { inv[k].mag = effMag(k); inv[k].res = effRes(k); } }
        liveRoom = msg.room;
        supaLastRoomSnap = msg.room;
        if (liveRoom && liveRoom.state === 'waiting' && liveRoom.selectedMap && MAPS[liveRoom.selectedMap] && currentMapId !== liveRoom.selectedMap) {
          loadArenaMap(liveRoom.selectedMap);
          pBody.pos.y = Math.max(0, pBody.pos.y);
        }
        if (liveRoom && Array.isArray(liveRoom.players)) {
          for (const p of liveRoom.players) {
            if (p.id === localPlayerId) { localTeam = p.team; hp = p.hp; liveAlive = p.alive; }
            else if (remoteActors.has(p.id)) {
              const a = remoteActors.get(p.id);
              a.hp = p.hp; a.maxHp = p.maxHp; a.alive = p.alive; a.name = p.name;
              a.rig.root.visible = a.alive;
              if (a.team !== p.team) upsertRemoteActor(p);
            }
          }
          refreshActorTeams();
        }
        syncLiveScoreboard();
        if (roundState === 'match_over') renderRoMapVoteUi(true);
      } else if (msg.type === 'team:switched') {
        localTeam = msg.team;
        if (msg.spawn) {
          pBody.pos.set(msg.spawn.x, msg.spawn.y, msg.spawn.z);
          pBody.vel.set(0, 0, 0);
          yaw = msg.spawn.yaw || 0; pitch = 0;
        }
        refreshActorTeams();
        syncLiveScoreboard();
      } else if (msg.type === 'player:joined') {
        liveRoom = msg.room;
        supaLastRoomSnap = msg.room;
        if (msg.player && msg.player.id !== localPlayerId) upsertRemoteActor(msg.player);
        syncLiveScoreboard();
      } else if (msg.type === 'player:left') {
        removeRemoteActor(String(msg.playerId));
      } else if (msg.type === 'player:state') {
        const actor = remoteActors.get(msg.playerId);
        if (actor && msg.motion) {
          actor.targetPos.set(msg.motion.x, msg.motion.y, msg.motion.z);
          actor.targetYaw = msg.motion.yaw;
          actor.targetPitch = msg.motion.pitch;
          actor.vx = msg.motion.vx; actor.vy = msg.motion.vy; actor.vz = msg.motion.vz;
          actor.grounded = msg.motion.grounded; actor.sliding = msg.motion.sliding;
          actor.sprinting = msg.motion.sprinting; actor.reloading = msg.motion.reloading;
          actor.reloadProgress = msg.motion.reloadProgress;
          if (msg.motion.shootPulse > actor.shootPulse) actor.shootPulse = msg.motion.shootPulse;
          actor.animState = msg.motion.animState || 'idle';
          if (msg.team && msg.team !== actor.team) { actor.team = msg.team; actor.rig.setHitboxMeta(actor.team === localTeam ? 'ally' : 'rival', actor.id); }
          if (msg.loadout) actor.rig.applyLoadout(msg.loadout);
        }
      } else if (msg.type === 'player:fire') {
        if (msg.playerId !== localPlayerId) {
          const actor = remoteActors.get(msg.playerId);
          if (actor) actor.shootPulse = 1.0;
          const col = WEAPON_SPECS[msg.weapon]?.tracerColor || 0xf97316;
          spawnTracer(new THREE.Vector3(msg.sx, msg.sy, msg.sz), new THREE.Vector3(msg.ex, msg.ey, msg.ez), col, Boolean(msg.suppressed));
          audio.shoot(msg.weapon || 'rifle', true);
        }
      } else if (msg.type === 'combat:damage') {
        if (msg.victimId === localPlayerId) {
          hp = Math.max(0, msg.victimHp);
          liveAlive = hp > 0;
          dmgFlash = 1.0; recPitch += 0.042; dmgRoll = (Math.random() > 0.5 ? 1 : -1) * 0.075;
          audio.playerHit();
          if (msg.shooterPos) {
            const dx = msg.shooterPos.x - pBody.pos.x, dz = msg.shooterPos.z - pBody.pos.z;
            const fx = -Math.sin(yaw), fz = -Math.cos(yaw), rx = Math.cos(yaw), rz = -Math.sin(yaw);
            dmgAngle = Math.atan2(dx*rx + dz*rz, dx*fx + dz*fz);
          }
        } else {
          const actor = remoteActors.get(msg.victimId);
          if (actor) {
            actor.hp = Math.max(0, msg.victimHp);
            actor.alive = actor.hp > 0;
            actor.hitFlashTimer = 0.16;
            actor.hitIsHead = Boolean(msg.isHeadshot);
            actor.rig.root.visible = actor.alive;
          }
        }
        if (msg.killed) addKf(msg.shooterName, msg.victimName, msg.weaponName, Boolean(msg.isHeadshot));
      } else if (msg.type === 'round:start') {
        liveRoom = msg.room;
        supaLastRoomSnap = msg.room;
        if (liveRoom && liveRoom.selectedMap && MAPS[liveRoom.selectedMap] && currentMapId !== liveRoom.selectedMap) {
          loadArenaMap(liveRoom.selectedMap);
        }
        roundNo = liveRoom.roundNumber;
        if (roundNo <= 1 && liveRoom.alphaScore === 0 && liveRoom.bravoScore === 0) {
          matchStartTime = performance.now();
          matchRewardGranted = false;
          matchHeadshots = 0;
          lastMatchReward = null;
        }
        recordWeaponStat(loadout.primary, 'round');
        roundState = 'active';
        roundWinner = null;
        spectatingName = null;
        document.getElementById('round-overlay').style.display = 'none';
        hp = maxHp; stamina = 100; liveAlive = true;
        reloading = false; adsToggled = false; adsBlend = 0; burstRem = 0; burstT = 0; relT = 0; recPitch = recYaw = 0; dmgFlash = 0; dmgRoll = 0;
        enforceOwnedLoadout();
        loadout.weapon = loadout.primary;
        applyAllLoadout();
        for (const k of Object.keys(inv)) { inv[k].mag = effMag(k); inv[k].res = effRes(k); }
        const mySp = msg.spawns?.[localPlayerId];
        if (mySp) { pBody.pos.set(mySp.x, mySp.y, mySp.z); pBody.vel.set(0, 0, 0); yaw = mySp.yaw || 0; pitch = 0; }
        for (const pl of (liveRoom.players || [])) {
          if (pl.id === localPlayerId) continue;
          const actor = remoteActors.get(pl.id);
          const sp = msg.spawns?.[pl.id];
          if (actor && sp) {
            actor.hp = maxHp; actor.maxHp = maxHp; actor.alive = true; actor.rig.root.visible = true;
            actor.currentPos.set(sp.x, sp.y, sp.z); actor.targetPos.set(sp.x, sp.y, sp.z);
            actor.currentYaw = sp.yaw; actor.targetYaw = sp.yaw;
            actor.rig.setHitFlash(0, false);
          }
        }
        syncLiveScoreboard();
      } else if (msg.type === 'round:end') {
        liveRoom = msg.room;
        supaLastRoomSnap = msg.room;
        roundState = liveRoom.state === 'match_over' ? 'match_over' : 'round_over';
        roundWinner = liveRoom.roundWinner === localTeam ? 'player' : 'rival';
        if (liveRoom.state === 'match_over') {
          if (locked) document.exitPointerLock();
          const myS = localTeam === 'alpha' ? liveRoom.alphaScore : liveRoom.bravoScore;
          const opS = localTeam === 'alpha' ? liveRoom.bravoScore : liveRoom.alphaScore;
          finalizeMatchOutcome(liveRoom.roundWinner === localTeam, myS, opS);
          renderRoMapVoteUi(true);
        }
        syncLiveScoreboard();
      } else if (msg.type === 'room:left') {
        liveRoom = null;
        supaLastRoomSnap = null;
        clearRemoteActors();
      } else if (msg.type === 'error') {
        showToast(msg.message || 'Multiplayer error');
      }
    }

    function supaSyncLobbyPresence() {
      if (!mpSupaLobby || !mpSupaActive) return;
      if (supaHostRoom && supaHostRoom.state === 'waiting' && supaHostRoom.players.size < supaHostRoom.maxPlayers) {
        mpSupaLobby.track({
          code: supaHostRoom.code, mode: supaHostRoom.mode,
          playerCount: supaHostRoom.players.size, maxPlayers: supaHostRoom.maxPlayers,
          state: supaHostRoom.state, updatedAt: Date.now(),
        });
      } else {
        mpSupaLobby.untrack();
      }
    }

    function supaComputeWinningMap(room) {
      if (!room || !room.mapVotes || room.mapVotes.size === 0) return MAPS[room?.selectedMap] ? room.selectedMap : 'proving_grounds';
      const counts = new Map();
      for (const id of MAP_ORDER) counts.set(id, 0);
      for (const v of room.mapVotes.values()) {
        if (MAPS[v]) counts.set(v, (counts.get(v) || 0) + 1);
      }
      const hostVote = room.mapVotes.get(room.hostId);
      let bestId = MAPS[hostVote] ? hostVote : (MAPS[room.selectedMap] ? room.selectedMap : 'proving_grounds');
      let bestVotes = counts.get(bestId) || 0;
      for (const id of MAP_ORDER) {
        const c = counts.get(id) || 0;
        if (c > bestVotes) { bestVotes = c; bestId = id; }
      }
      return bestId;
    }

    function supaSerializeRoom(room) {
      const players = Array.from(room.players.values()).map(p => ({
        id: p.id, name: p.name, team: p.team, slot: p.slot, hp: p.hp, maxHp: p.maxHp,
        alive: p.alive, kills: p.kills, deaths: p.deaths, weapon: p.loadout.weapon, ready: p.ready,
      })).sort((a, b) => (a.team === b.team ? a.slot - b.slot : a.team === 'alpha' ? -1 : 1));
      const mapVotes = {};
      for (const id of MAP_ORDER) mapVotes[id] = 0;
      if (room.mapVotes) {
        for (const v of room.mapVotes.values()) {
          if (MAPS[v]) mapVotes[v] = (mapVotes[v] || 0) + 1;
        }
      }
      return {
        code: room.code, mode: room.mode, hostId: room.hostId, state: room.state,
        alphaScore: room.alphaScore, bravoScore: room.bravoScore, roundNumber: room.roundNumber,
        roundWinner: room.roundWinner, maxPlayers: room.maxPlayers, players, transport: 'supabase',
        selectedMap: MAPS[room.selectedMap] ? room.selectedMap : 'proving_grounds',
        mapVotes,
        playerVotes: room.mapVotes ? Object.fromEntries(room.mapVotes) : {},
      };
    }

    function supaHostBroadcast(event, payload) {
      if (mpSupaRoom) mpSupaRoom.send({ type: 'broadcast', event, payload });
    }

    function supaStartActiveRound(room) {
      if (room.roundTimer) { clearTimeout(room.roundTimer); room.roundTimer = null; }
      room.selectedMap = supaComputeWinningMap(room);
      room.state = 'active'; room.roundWinner = null;
      const spawns = {};
      for (const p of room.players.values()) {
        p.hp = maxHp; p.maxHp = maxHp; p.alive = true;
        const sp = supaSpawnFor(p.team, p.slot);
        p.motion = { ...p.motion, x: sp.x, y: sp.y, z: sp.z, yaw: sp.yaw, pitch: 0, vx: 0, vy: 0, vz: 0 };
        spawns[p.id] = sp;
      }
      const info = supaSerializeRoom(room);
      supaSyncLobbyPresence();
      supaHostBroadcast('round:start', { room: info, spawns });
      handleMpMessage({ type: 'round:start', room: info, spawns });
    }

    function supaCheckTeamWipe(room) {
      if (room.state !== 'active') return;
      let aA = 0, bA = 0, aT = 0, bT = 0;
      for (const p of room.players.values()) {
        if (p.team === 'alpha') { aT++; if (p.alive) aA++; } else { bT++; if (p.alive) bA++; }
      }
      if (aT === 0 || bT === 0) {
        const w = bT === 0 ? 'alpha' : 'bravo';
        if (w === 'alpha') room.alphaScore++; else room.bravoScore++;
        room.roundWinner = w; room.state = 'match_over';
        const info = supaSerializeRoom(room);
        supaHostBroadcast('round:end', { room: info, reason: 'forfeit' }); /*FIX-LEAVE-B*/ room.roundTimer = setTimeout(() => { room.roundTimer = null; if (!supaHostRoom || supaHostRoom.code !== room.code || room.state !== 'match_over') return; room.state = 'waiting'; room.alphaScore = 0; room.bravoScore = 0; room.roundNumber = 1; room.roundWinner = null; const up = supaSerializeRoom(room); supaSyncLobbyPresence(); supaHostBroadcast('room:update', { room: up }); handleMpMessage({ type: 'room:update', room: up }); }, 3200);
        handleMpMessage({ type: 'round:end', room: info, reason: 'forfeit' });
        return;
      }
      if (aA > 0 && bA > 0) return;
      const w = bA === 0 ? 'alpha' : 'bravo';
      if (w === 'alpha') room.alphaScore++; else room.bravoScore++;
      room.roundWinner = w;
      if (room.alphaScore >= 3 || room.bravoScore >= 3) {
        room.state = 'match_over';
        const info = supaSerializeRoom(room);
        supaHostBroadcast('round:end', { room: info, reason: 'elimination' });
        handleMpMessage({ type: 'round:end', room: info, reason: 'elimination' });
      } else {
        room.state = 'round_over';
        const info = supaSerializeRoom(room);
        supaHostBroadcast('round:end', { room: info, reason: 'elimination' });
        handleMpMessage({ type: 'round:end', room: info, reason: 'elimination' });
        room.roundTimer = setTimeout(() => {
          room.roundTimer = null;
          if (!supaHostRoom || supaHostRoom.code !== room.code) return;
          let a = 0, b = 0;
          for (const pl of room.players.values()) { if (pl.team === 'alpha') a++; else b++; }
          if (a > 0 && b > 0) { room.roundNumber++; supaStartActiveRound(room); }
          else {
            room.state = 'waiting';
            const up = supaSerializeRoom(room);
            supaSyncLobbyPresence();
            supaHostBroadcast('room:update', { room: up });
            handleMpMessage({ type: 'room:update', room: up });
          }
        }, 2800);
      }
    }

    function supaProcessAction(actorId, action, extra = null) {
      const room = supaHostRoom;
      if (!room) return;
      if (action === 'switch_team') {
        if (room.state !== 'waiting') return;
        const p = room.players.get(actorId);
        if (!p) return;
        const desired = p.team === 'alpha' ? 'bravo' : 'alpha';
        const cap = room.mode === 'live1v1' ? 1 : 2;
        let cnt = 0;
        for (const pl of room.players.values()) if (pl.team === desired) cnt++;
        if (cnt >= cap) return;
        p.team = desired;
        const used = new Set();
        for (const pl of room.players.values()) if (pl.id !== p.id && pl.team === desired) used.add(pl.slot);
        let slot = 0; while (used.has(slot)) slot++;
        p.slot = slot;
        const sp = supaSpawnFor(desired, slot);
        p.motion = { ...p.motion, x: sp.x, y: sp.y, z: sp.z, yaw: sp.yaw };
        const info = supaSerializeRoom(room);
        if (actorId === localPlayerId) handleMpMessage({ type: 'team:switched', team: desired, spawn: sp });
        else supaHostBroadcast('team:switched', { targetId: actorId, team: desired, spawn: sp });
        supaHostBroadcast('room:update', { room: info });
        handleMpMessage({ type: 'room:update', room: info });
      } else if (action === 'vote_map') {
        if (room.state !== 'waiting' && room.state !== 'match_over') return;
        const mId = String(extra || '');
        if (!MAPS[mId]) return;
        if (!room.mapVotes) room.mapVotes = new Map();
        room.mapVotes.set(actorId, mId);
        room.selectedMap = supaComputeWinningMap(room);
        const info = supaSerializeRoom(room);
        supaHostBroadcast('room:update', { room: info });
        handleMpMessage({ type: 'room:update', room: info });
      } else if (action === 'start_early') {
        if (room.hostId !== actorId || room.state !== 'waiting') return;
        let a = 0, b = 0;
        for (const pl of room.players.values()) { if (pl.team === 'alpha') a++; else b++; }
        if (a < 1 || b < 1) {
          const msg = 'Need at least 1 player on each team to start.';
          if (actorId === localPlayerId) showToast(msg);
          else supaHostBroadcast('room:error', { targetId: actorId, message: msg });
          return;
        }
        supaStartActiveRound(room);
      } else if (action === 'rematch') {
        if (room.state !== 'match_over') return;
        room.selectedMap = supaComputeWinningMap(room);
        room.alphaScore = 0; room.bravoScore = 0; room.roundNumber = 1; room.roundWinner = null;
        for (const pl of room.players.values()) { pl.kills = 0; pl.deaths = 0; }
        let a = 0, b = 0;
        for (const pl of room.players.values()) { if (pl.team === 'alpha') a++; else b++; }
        if (a >= 1 && b >= 1) supaStartActiveRound(room);
        else {
          room.state = 'waiting';
          const info = supaSerializeRoom(room);
          supaSyncLobbyPresence();
          supaHostBroadcast('room:update', { room: info });
          handleMpMessage({ type: 'room:update', room: info });
        }
      }
    }

    function supaProcessHit(shooterId, payload) {
      const room = supaHostRoom;
      if (!room || room.state !== 'active') return;
      const shooter = room.players.get(shooterId);
      const victim = room.players.get(String(payload.victimId || ''));
      if (!shooter || !shooter.alive || !victim || !victim.alive || victim.team === shooter.team) return;
      const wId = WEAPON_SPECS[payload.weapon] ? payload.weapon : shooter.loadout.weapon;
      const ldt = supaSanitizeLoadout(payload.loadout); ldt.weapon = wId;
      const sp = WEAPON_SPECS[wId], eff = computeEffStats(wId, ldt);
      const now = Date.now();
      const maxHits = sp.pellets > 1 ? sp.pellets : sp.fireMode === 'burst' ? (sp.burstCount || 3) : 1;
      const minMs = (60000 / eff.rpm) * 0.65;
      if (now - shooter.lastShotBurstStart > Math.max(120, minMs)) { shooter.lastShotBurstStart = now; shooter.shotBurstWindowCount = 0; }
      if (shooter.shotBurstWindowCount >= maxHits) return;
      shooter.shotBurstWindowCount++;
      const isH = Boolean(payload.isHeadshot);
      const hitDist = Math.max(0, Math.min(eff.range + 4, Number(payload.hitDist) || 15));
      const fT = Math.max(0, Math.min(1, (hitDist - eff.fStart) / Math.max(1, eff.fEnd - eff.fStart)));
      const fMult = 1 + (eff.minFalloff - 1) * fT;
      const dmg = Math.max(1, Math.round(eff.dmg * fMult * (isH ? eff.hsMult : 1)));
      victim.hp = Math.max(0, victim.hp - dmg);
      const killed = victim.hp === 0;
      if (killed) { victim.alive = false; victim.deaths++; shooter.kills++; }
      const ev = {
        type: 'combat:damage', shooterId: shooter.id, shooterName: shooter.name,
        victimId: victim.id, victimName: victim.name, amount: dmg, isHeadshot: isH, killed,
        weaponName: sp.name, victimHp: victim.hp, victimMaxHp: victim.maxHp,
        shooterPos: { x: shooter.motion.x, y: shooter.motion.y, z: shooter.motion.z },
      };
      supaHostBroadcast('combat:damage', ev);
      handleMpMessage(ev);
      if (killed) supaCheckTeamWipe(room);
      else {
        const info = supaSerializeRoom(room);
        supaHostBroadcast('room:update', { room: info });
        handleMpMessage({ type: 'room:update', room: info });
      }
    }

    function supaCleanupRoom() {
      if (supaJoinTimer) { clearTimeout(supaJoinTimer); supaJoinTimer = null; }
      supaAwaitingCode = null;
      if (supaHostRoom?.roundTimer) { clearTimeout(supaHostRoom.roundTimer); supaHostRoom.roundTimer = null; }
      supaHostRoom = null; supaLastRoomSnap = null;
      supaPeerJoinedAt.clear(); supaPeerLoadouts.clear(); supaPeerMotions.clear();
      if (mpSupaRoom && mpSupaClient) {
        const ch = mpSupaRoom; mpSupaRoom = null;
        try { ch.untrack(); mpSupaClient.removeChannel(ch); } catch {}
      }
      supaSyncLobbyPresence();
    }

    function supaOpenRoom(code, isHostCreate, mode, callsign, votedMap = 'proving_grounds') {
      if (!mpSupaClient) return;
      supaCleanupRoom();
      supaLocalJoinedAt = Date.now();
      supaPeerJoinedAt.set(localPlayerId, supaLocalJoinedAt);
      if (isHostCreate) {
        const sp = supaSpawnFor('alpha', 0);
        const players = new Map();
        players.set(localPlayerId, {
          id: localPlayerId, name: callsign, team: 'alpha', slot: 0, hp: maxHp, maxHp,
          alive: true, kills: 0, deaths: 0, ready: true, joinedAt: supaLocalJoinedAt,
          loadout: { ...loadout }, motion: supaDefaultMotion(sp), shotBurstWindowCount: 0, lastShotBurstStart: 0,
        });
        const initMap = MAPS[votedMap] ? votedMap : 'proving_grounds';
        const mapVotes = new Map([[localPlayerId, initMap]]);
        supaHostRoom = {
          code, mode, hostId: localPlayerId, state: 'waiting', alphaScore: 0, bravoScore: 0,
          roundNumber: 1, roundWinner: null, maxPlayers: mode === 'live2v2' ? 4 : 2, players,
          mapVotes, selectedMap: initMap, roundTimer: null,
        };
      } else {
        supaAwaitingCode = code;
      }

      const ch = mpSupaClient.channel(`rivals-room:${code}`, {
        config: { broadcast: { self: false }, presence: { key: localPlayerId } },
      });
      mpSupaRoom = ch;

      ch.on('presence', { event: 'leave' }, ({ key }) => {
        if (!key || key === localPlayerId) return;
        if (supaHostRoom) {
          if (!supaHostRoom.players.has(key)) return;
          supaHostRoom.players.delete(key);
          if (supaHostRoom.mapVotes) supaHostRoom.mapVotes.delete(key);
          supaHostRoom.selectedMap = supaComputeWinningMap(supaHostRoom);
          handleMpMessage({ type: 'player:left', playerId: key });
          supaHostBroadcast('player:left', { playerId: key });
          if (supaHostRoom.state === 'active') supaCheckTeamWipe(supaHostRoom);
          else {
            if (supaHostRoom.players.size < 2 && supaHostRoom.state !== 'match_over') {
              if (supaHostRoom.roundTimer) { clearTimeout(supaHostRoom.roundTimer); supaHostRoom.roundTimer = null; }
              supaHostRoom.state = 'waiting';
            }
            const info = supaSerializeRoom(supaHostRoom);
            supaSyncLobbyPresence();
            supaHostBroadcast('room:update', { room: info });
            handleMpMessage({ type: 'room:update', room: info });
          }
        } else {
          handleMpMessage({ type: 'player:left', playerId: key });
          if (supaLastRoomSnap && supaLastRoomSnap.hostId === key) {
            const rem = supaLastRoomSnap.players.map(p => p.id).filter(id => id !== key);
            rem.sort((a, b) => ((supaPeerJoinedAt.get(a) || 9e15) - (supaPeerJoinedAt.get(b) || 9e15)) || a.localeCompare(b));
            if (rem[0] === localPlayerId) {
              const players = new Map();
              let aS = 0, bS = 0;
              for (const ps of supaLastRoomSnap.players) {
                if (ps.id === key) continue;
                const sl = ps.team === 'alpha' ? aS++ : bS++;
                const sp = supaSpawnFor(ps.team, sl);
                players.set(ps.id, {
                  id: ps.id, name: ps.name, team: ps.team, slot: sl, hp: ps.hp, maxHp: ps.maxHp,
                  alive: ps.alive, kills: ps.kills, deaths: ps.deaths, ready: ps.ready,
                  joinedAt: supaPeerJoinedAt.get(ps.id) || Date.now(),
                  loadout: supaPeerLoadouts.get(ps.id) || { ...loadout },
                  motion: supaPeerMotions.get(ps.id) || supaDefaultMotion(sp),
                  shotBurstWindowCount: 0, lastShotBurstStart: 0,
                });
              }
              const mapVotes = new Map();
              if (supaLastRoomSnap.playerVotes) {
                for (const [vid, vm] of Object.entries(supaLastRoomSnap.playerVotes)) {
                  if (vid !== key && MAPS[vm]) mapVotes.set(vid, vm);
                }
              }
              supaHostRoom = {
                code: supaLastRoomSnap.code, mode: supaLastRoomSnap.mode, hostId: localPlayerId,
                state: supaLastRoomSnap.state, alphaScore: supaLastRoomSnap.alphaScore, bravoScore: supaLastRoomSnap.bravoScore,
                roundNumber: supaLastRoomSnap.roundNumber, roundWinner: supaLastRoomSnap.roundWinner,
                maxPlayers: supaLastRoomSnap.maxPlayers, players, mapVotes,
                selectedMap: MAPS[supaLastRoomSnap.selectedMap] ? supaLastRoomSnap.selectedMap : 'proving_grounds',
                roundTimer: null,
              }; /*FIX-LEAVE-C*/ { let ta = 0, tb = 0; for (const pl of supaHostRoom.players.values()) { if (pl.team === 'alpha') ta++; else tb++; } if (supaHostRoom.state === 'active' || supaHostRoom.state === 'round_over') { if (ta === 0 || tb === 0) { supaHostRoom.state = 'waiting'; supaHostRoom.alphaScore = 0; supaHostRoom.bravoScore = 0; supaHostRoom.roundNumber = 1; supaHostRoom.roundWinner = null; } else if (supaHostRoom.state === 'round_over') { supaHostRoom.roundNumber++; supaStartActiveRound(supaHostRoom); } } }
              supaHostRoom.selectedMap = supaComputeWinningMap(supaHostRoom);
              const info = supaSerializeRoom(supaHostRoom);
              supaSyncLobbyPresence();
              supaHostBroadcast('room:update', { room: info });
              handleMpMessage({ type: 'room:update', room: info });
            }
          }
        }
      });

      ch.on('broadcast', { event: 'room:hello' }, ({ payload }) => {
        if (!supaHostRoom || !payload) return;
        const pid = String(payload.playerId || '');
        if (!pid || pid === localPlayerId || supaHostRoom.players.has(pid)) return;
        if (supaHostRoom.players.size >= supaHostRoom.maxPlayers) {
          supaHostBroadcast('room:error', { targetId: pid, message: `Room ${supaHostRoom.code} is already full.` });
          return;
        }
        const cap = supaHostRoom.mode === 'live1v1' ? 1 : 2;
        let aC = 0, bC = 0;
        for (const pl of supaHostRoom.players.values()) if (pl.team === 'alpha') aC++; else bC++;
        const team = aC <= bC && aC < cap ? 'alpha' : 'bravo';
        const used = new Set();
        for (const pl of supaHostRoom.players.values()) if (pl.team === team) used.add(pl.slot);
        let slot = 0; while (used.has(slot)) slot++;
        const sp = supaSpawnFor(team, slot);
        const jl = supaSanitizeLoadout(payload.loadout);
        const rec = {
          id: pid, name: String(payload.name || 'Player').slice(0, 16), team, slot, hp: maxHp, maxHp,
          alive: supaHostRoom.state === 'waiting', kills: 0, deaths: 0, ready: true,
          joinedAt: Number(payload.joinedAt) || Date.now(), loadout: jl, motion: supaDefaultMotion(sp),
          shotBurstWindowCount: 0, lastShotBurstStart: 0,
        };
        supaPeerJoinedAt.set(pid, rec.joinedAt); supaPeerLoadouts.set(pid, jl); supaPeerMotions.set(pid, rec.motion);
        const peers = Array.from(supaHostRoom.players.values()).map(p => ({
          id: p.id, name: p.name, team: p.team, slot: p.slot, hp: p.hp, maxHp: p.maxHp, alive: p.alive, loadout: p.loadout, motion: p.motion,
        }));
        supaHostRoom.players.set(pid, rec);
        const info = supaSerializeRoom(supaHostRoom);
        supaSyncLobbyPresence();
        supaHostBroadcast('room:welcome', { targetId: pid, playerId: pid, team, spawn: sp, room: info, peers });
        const joinedPeer = { id: rec.id, name: rec.name, team: rec.team, slot: rec.slot, hp: rec.hp, maxHp: rec.maxHp, alive: rec.alive, loadout: rec.loadout, motion: rec.motion };
        handleMpMessage({ type: 'player:joined', player: joinedPeer, room: info });
        supaHostBroadcast('player:joined', { targetExcludeId: pid, player: joinedPeer, room: info });
        if (supaHostRoom.state === 'waiting' && supaHostRoom.players.size >= supaHostRoom.maxPlayers) {
          supaStartActiveRound(supaHostRoom);
        }
      });

      ch.on('broadcast', { event: 'room:welcome' }, ({ payload }) => {
        if (!payload || payload.targetId !== localPlayerId) return;
        if (supaJoinTimer) { clearTimeout(supaJoinTimer); supaJoinTimer = null; }
        supaAwaitingCode = null;
        for (const pr of (payload.peers || [])) { supaPeerLoadouts.set(pr.id, pr.loadout); supaPeerMotions.set(pr.id, pr.motion); }
        handleMpMessage({ type: 'room:joined', playerId: localPlayerId, team: payload.team, spawn: payload.spawn, room: payload.room, peers: payload.peers });
      });

      ch.on('broadcast', { event: 'room:error' }, ({ payload }) => {
        if (!payload || (payload.targetId && payload.targetId !== localPlayerId)) return;
        if (supaAwaitingCode) supaCleanupRoom();
        showToast(payload.message || 'Multiplayer error');
      });

      ch.on('broadcast', { event: 'player:joined' }, ({ payload }) => {
        if (!payload || payload.targetExcludeId === localPlayerId) return;
        if (payload.player) { supaPeerLoadouts.set(payload.player.id, payload.player.loadout); supaPeerMotions.set(payload.player.id, payload.player.motion); }
        handleMpMessage({ type: 'player:joined', player: payload.player, room: payload.room });
      });
      ch.on('broadcast', { event: 'player:left' }, ({ payload }) => {
        if (payload && payload.playerId !== localPlayerId) handleMpMessage({ type: 'player:left', playerId: payload.playerId });
      });
      ch.on('broadcast', { event: 'room:update' }, ({ payload }) => { if (payload?.room) handleMpMessage({ type: 'room:update', room: payload.room }); });
      ch.on('broadcast', { event: 'team:switched' }, ({ payload }) => {
        if (payload && payload.targetId === localPlayerId) handleMpMessage({ type: 'team:switched', team: payload.team, spawn: payload.spawn });
      });
      ch.on('broadcast', { event: 'round:start' }, ({ payload }) => { if (payload?.room) handleMpMessage({ type: 'round:start', room: payload.room, spawns: payload.spawns }); });
      ch.on('broadcast', { event: 'round:end' }, ({ payload }) => { if (payload?.room) handleMpMessage({ type: 'round:end', room: payload.room, reason: payload.reason }); });
      ch.on('broadcast', { event: 'player_state' }, ({ payload }) => {
        if (!payload || payload.playerId === localPlayerId) return;
        const ldt = supaSanitizeLoadout(payload.loadout);
        supaPeerLoadouts.set(payload.playerId, ldt); supaPeerMotions.set(payload.playerId, payload.motion);
        if (supaHostRoom) { const r = supaHostRoom.players.get(payload.playerId); if (r) { r.loadout = ldt; r.motion = payload.motion; } }
        handleMpMessage({ type: 'player:state', playerId: payload.playerId, team: payload.team, loadout: ldt, motion: payload.motion });
      });
      ch.on('broadcast', { event: 'player_fire' }, ({ payload }) => { if (payload) handleMpMessage({ ...payload, type: 'player:fire' }); });
      ch.on('broadcast', { event: 'player_hit' }, ({ payload }) => {
        if (supaHostRoom && payload && payload.shooterId !== localPlayerId) supaProcessHit(String(payload.shooterId), payload);
      });
      ch.on('broadcast', { event: 'combat:damage' }, ({ payload }) => { if (payload) handleMpMessage({ ...payload, type: 'combat:damage' }); });
      ch.on('broadcast', { event: 'room_action' }, ({ payload }) => {
        if (supaHostRoom && payload) supaProcessAction(String(payload.playerId || ''), String(payload.action || ''), payload.mapId);
      });

      ch.subscribe((status) => {
        if (mpSupaRoom !== ch) return;
        if (status === 'SUBSCRIBED') {
          ch.track({ id: localPlayerId, name: callsign, joinedAt: supaLocalJoinedAt });
          if (isHostCreate && supaHostRoom) {
            const info = supaSerializeRoom(supaHostRoom);
            supaSyncLobbyPresence();
            handleMpMessage({ type: 'room:joined', playerId: localPlayerId, team: 'alpha', spawn: supaSpawnFor('alpha', 0), room: info, peers: [] });
          } else {
            ch.send({ type: 'broadcast', event: 'room:hello', payload: { playerId: localPlayerId, name: callsign, loadout, joinedAt: supaLocalJoinedAt } });
            supaJoinTimer = setTimeout(() => {
              if (supaAwaitingCode === code) { supaCleanupRoom(); showToast(`Room "${code}" was not found.`); }
            }, 2600);
          }
        }
      });
    }

    function supaListLobbyRooms() {
      if (!mpSupaLobby) return [];
      const st = mpSupaLobby.presenceState();
      const map = new Map();
      for (const metas of Object.values(st)) {
        for (const r of metas) {
          if (!r || !r.code) continue;
          const mode = r.mode === 'live2v2' ? 'live2v2' : 'live1v1';
          const maxPlayers = mode === 'live2v2' ? 4 : 2;
          const playerCount = Number(r.playerCount) || 1;
          const state = r.state || 'waiting';
          if (playerCount < maxPlayers || state === 'waiting') map.set(r.code, { code: r.code, mode, playerCount, maxPlayers, state });
        }
      }
      return Array.from(map.values()).slice(0, 24);
    }

    function sendMpRaw(payload) {
      if (!payload || typeof payload.type !== 'string') return;
      if (mpTransport === 'supabase') {
        const exec = () => {
          const cs = getCallsign();
          const votedMap = payload.mapId || resolveSoloMapId();
          if (payload.type === 'create_room') supaOpenRoom(supaGenCode(), true, payload.mode === 'live2v2' ? 'live2v2' : 'live1v1', cs, votedMap);
          else if (payload.type === 'join_room') supaOpenRoom(String(payload.code || '').trim().toUpperCase().replace(/[^A-Z0-9]/g, ''), false, 'live1v1', cs, votedMap);
          else if (payload.type === 'quick_match') {
            const m = payload.mode === 'live2v2' ? 'live2v2' : 'live1v1';
            const found = supaListLobbyRooms().find(r => r.mode === m && r.state === 'waiting' && r.playerCount < r.maxPlayers);
            if (found) supaOpenRoom(found.code, false, m, cs, votedMap);
            else supaOpenRoom(supaGenCode(), true, m, cs, votedMap);
          } else if (payload.type === 'leave_room') {
            supaCleanupRoom();
            handleMpMessage({ type: 'room:left' });
          } else if (payload.type === 'vote_map') {
            if (supaHostRoom) supaProcessAction(localPlayerId, 'vote_map', payload.mapId);
            else supaHostBroadcast('room_action', { playerId: localPlayerId, action: 'vote_map', mapId: payload.mapId });
          } else if (payload.type === 'switch_team' || payload.type === 'start_early' || payload.type === 'rematch') {
            if (supaHostRoom) supaProcessAction(localPlayerId, payload.type);
            else supaHostBroadcast('room_action', { playerId: localPlayerId, action: payload.type });
          } else if (payload.type === 'player_fire') {
            const { type: _t, ...fireData } = payload;
            supaHostBroadcast('player_fire', { playerId: localPlayerId, ...fireData });
          } else if (payload.type === 'player_hit') {
            const { type: _t, ...hitData } = payload;
            if (supaHostRoom) supaProcessHit(localPlayerId, hitData);
            else supaHostBroadcast('player_hit', { shooterId: localPlayerId, ...hitData });
          }
        };
        connectMp();
        if (mpSupaActive) exec();
        else if (mpSupaPendingActions.length < 6) mpSupaPendingActions.push(exec);
        return;
      }
      if (mpWs && mpWs.readyState === WebSocket.OPEN) {
        mpWs.send(JSON.stringify(payload));
      } else {
        connectMp();
        if (mpPending.length < 8) mpPending.push(payload);
      }
    }

    async function connectMp() {
      await mpSupaInitPromise;
      if (mpTransport === 'supabase' && mpSupaClient) {
        if (mpSupaLobby) return;
        updateConnTag('Connecting Realtime...', false);
        mpSupaLobby = mpSupaClient.channel('rivals-strike-lobby', { config: { presence: { key: localPlayerId } } });
        mpSupaLobby.on('presence', { event: 'sync' }, () => {});
        mpSupaLobby.subscribe((status) => {
          if (status === 'SUBSCRIBED') {
            mpSupaActive = true; mpConnected = true;
            updateConnTag('Supabase Realtime Online', true);
            supaSyncLobbyPresence();
            while (mpSupaPendingActions.length > 0) { const fn = mpSupaPendingActions.shift(); if (fn) fn(); }
            if (!inviteConsumed && inviteCodeParam.length >= 2) {
              inviteConsumed = true;
              sendMpRaw({ type: 'join_room', code: inviteCodeParam, name: getCallsign(), loadout });
            }
          } else if (status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
            mpSupaActive = false; mpConnected = false;
            updateConnTag('Reconnecting Realtime...', false);
          }
        });
        return;
      }
      if (mpWs && (mpWs.readyState === WebSocket.OPEN || mpWs.readyState === WebSocket.CONNECTING)) return;
      updateConnTag('Connecting...', false);
      try {
        mpWs = new WebSocket(getMpWsUrl());
      } catch {
        updateConnTag('Offline', false);
        return;
      }
      mpWs.onopen = () => {
        mpConnected = true; mpReconDelay = 800;
        updateConnTag('Server Online', true);
        while (mpPending.length > 0) sendMpRaw(mpPending.shift());
        if (!inviteConsumed && inviteCodeParam.length >= 2) {
          inviteConsumed = true;
          sendMpRaw({ type: 'join_room', code: inviteCodeParam, name: getCallsign(), loadout });
        }
      };
      mpWs.onmessage = (ev) => {
        let msg;
        try { msg = JSON.parse(String(ev.data)); } catch { return; }
        handleMpMessage(msg);
      };
      mpWs.onclose = () => {
        mpConnected = false; mpWs = null;
        updateConnTag('Offline', false);
        if (mpReconTimer) clearTimeout(mpReconTimer);
        mpReconTimer = setTimeout(() => { mpReconTimer = null; connectMp(); }, mpReconDelay);
        mpReconDelay = Math.min(4000, Math.round(mpReconDelay * 1.5));
      };
      mpWs.onerror = () => {};
    }

    function sendMpState(force = false, isSprinting = false) {
      if (!liveRoom) return;
      const now = performance.now();
      if (!force && now - mpLastStateAt < 33) return;
      const motion = {
        x: pBody.pos.x, y: pBody.pos.y, z: pBody.pos.z, yaw, pitch,
        vx: pBody.vel.x, vy: pBody.vel.y, vz: pBody.vel.z,
        grounded: pBody.grounded, sliding: pBody.slideT > 0, sprinting: isSprinting,
        reloading, reloadProgress: reloading ? relT / Math.max(0.1, computeEffStats(activeW, loadout).reloadDur) : 0,
        shootPulse, animState: reloading ? 'reload' : !pBody.grounded ? 'jump' : shootPulse > 0.35 ? 'shoot' : Math.hypot(pBody.vel.x, pBody.vel.z) > 0.6 ? (isSprinting ? 'run' : 'walk') : 'idle',
      };
      if (mpTransport === 'supabase') {
        if (!mpSupaRoom) return;
        mpLastStateAt = now;
        if (supaHostRoom) { const r = supaHostRoom.players.get(localPlayerId); if (r) { r.loadout = { ...loadout }; r.motion = motion; } }
        supaHostBroadcast('player_state', { playerId: localPlayerId, team: localTeam, loadout, motion });
        return;
      }
      if (!mpWs || mpWs.readyState !== WebSocket.OPEN) return;
      mpLastStateAt = now;
      mpWs.send(JSON.stringify({ type: 'player_state', loadout, ...motion }));
    }

    async function refreshPublicRooms() {
      const listEl = document.getElementById('open-rooms-list');
      const cntEl = document.getElementById('open-rooms-count');
      try {
        await mpSupaInitPromise;
        const rooms = mpTransport === 'supabase' ? supaListLobbyRooms() : await (async () => {
          const res = await fetch(`${mpHttpBase}/api/rooms`);
          return res.ok ? await res.json() : [];
        })();
        cntEl.textContent = `Open Lobbies (${rooms.length})`;
        listEl.textContent = '';
        if (!rooms.length) {
          const empty = document.createElement('div');
          empty.style.cssText = 'font-size:11px;color:#64748b;';
          empty.textContent = 'No waiting rooms right now — start Quick Match or Create a Room!';
          listEl.appendChild(empty);
          return;
        }
        for (const rm of rooms) {
          const row = document.createElement('div');
          row.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:8px;padding:5px 8px;border-radius:6px;background:rgba(2,6,23,0.8);border:1px solid rgba(255,255,255,0.08);';
          const info = document.createElement('div');
          const codeSp = document.createElement('span');
          codeSp.className = 'font-mono-num';
          codeSp.style.cssText = 'font-weight:700;color:#7dd3fc;margin-right:7px;';
          codeSp.textContent = rm.code;
          const hostSp = document.createElement('span');
          hostSp.style.cssText = 'color:#cbd5e1;';
          hostSp.textContent = `${rm.mode === 'live2v2' ? '2v2' : '1v1'} · ${rm.playerCount}/${rm.maxPlayers}`;
          info.append(codeSp, hostSp);
          const btn = document.createElement('button');
          btn.className = 'btn';
          btn.style.cssText = 'padding:3px 9px;background:#38bdf8;color:#020617;font-size:11px;';
          btn.textContent = 'Join';
          btn.onclick = () => {
            connectMp();
            sendMpRaw({ type: 'join_room', code: rm.code, name: getCallsign(), loadout });
          };
          row.append(info, btn);
          listEl.appendChild(row);
        }
      } catch {}
    }

    const effMag = (w) => (w === loadout.primary || w === loadout.secondary || w === loadout.weapon) ? computeEffStats(w, loadout).magSize : WEAPON_SPECS[w].magSize;
    const effRes = (w) => (w === loadout.primary || w === loadout.secondary || w === loadout.weapon) ? computeEffStats(w, loadout).reserveMax : WEAPON_SPECS[w].reserveMax;
    const fmtDelta = (pct, invGood = false) => {
      if (!pct) return '';
      const good = invGood ? pct < 0 : pct > 0;
      return `<span style="margin-left:5px;color:${good?'#34d399':'#fb7185'};font-weight:700;">${pct>0?'+':''}${pct}%</span>`;
    };

    function applyAllLoadout() {
      enforceOwnedLoadout();
      activeW = loadout.weapon;
      const inLoadout = (screen === 'home' && homeView === 'loadout');
      const dispW = (inLoadout && WEAPON_SPECS[inspectedWeapon]) ? inspectedWeapon : activeW;
      const previewLoadout = dispW === loadout.weapon ? loadout : { ...loadout, weapon: dispW };

      applyWeaponVisualSet(vmWeapons, vmSkin, vmAccent, vmGlv, loadout);
      updateShowcasePreview(previewLoadout);

      pRig.applyLoadout(loadout);
      const eff = computeEffStats(dispW, previewLoadout);
      const activeEff = computeEffStats(activeW, loadout);
      inv[loadout.primary].mag = effMag(loadout.primary); inv[loadout.primary].res = effRes(loadout.primary);
      inv[loadout.secondary].mag = effMag(loadout.secondary); inv[loadout.secondary].res = effRes(loadout.secondary);

      const sk = SKINS[loadout.skin], op = OPTICS[loadout.optic], br = BARRELS[loadout.barrel], mg = MAG_STOCKS[loadout.magStock], st = STOCKS[loadout.stock];
      const sp = WEAPON_SPECS[dispW];
      const pSp = WEAPON_SPECS[loadout.primary], sSp = WEAPON_SPECS[loadout.secondary];
      const inspSec = sp.wSlot === 'secondary';
      document.getElementById('menu-build-name').textContent = `${pSp.name} + ${sSp.name} · ${sk.name}`;
      document.getElementById('menu-build-mods').textContent = `${op.name} · ${br.name} · ${mg.name} · ${st.name}`;
      document.getElementById('menu-build-summary').innerHTML =
        `<span>DPS ${activeEff.dpsBody} (${activeEff.dpsHead} HS)</span><span>·</span><span>${activeEff.rpm} RPM</span><span>·</span><span>${activeEff.magSize} rds · ${Math.round(activeEff.moveMult*100)}% spd</span>`;

      document.getElementById('lo-weapon-title').textContent = sp.name;
      const badge = document.getElementById('lo-slot-badge');
      badge.textContent = inspSec ? 'Slot 2 · Secondary' : 'Slot 1 · Primary';
      badge.style.color = inspSec ? '#fcd34d' : '#7dd3fc';
      document.getElementById('lo-weapon-sub').textContent = `${sp.category} · ${sp.fireMode.toUpperCase()} · ${eff.sup ? 'Suppressed' : 'Standard Muzzle'}`;

      const shopWrap = document.getElementById('lo-shop-actions');
      if (shopWrap) {
        shopWrap.textContent = '';
        if (isWeaponOwned(dispW)) {
          const ob = document.createElement('span');
          ob.className = 'owned-badge';
          ob.textContent = (dispW === loadout.primary || dispW === loadout.secondary) ? 'Owned · Equipped' : 'Owned';
          shopWrap.appendChild(ob);
        } else {
          const price = Number(sp.price) || 0;
          const canAfford = accountState.coins >= price;
          const buyBtn = document.createElement('button');
          buyBtn.type = 'button';
          buyBtn.className = 'shop-unlock-btn' + (canAfford ? '' : ' cant-afford');
          buyBtn.textContent = canAfford ? `Buy · ${price} Coins` : `Locked · ${price} Coins`;
          buyBtn.onclick = () => buyWeapon(dispW);
          shopWrap.appendChild(buyBtn);
        }
        const tryBtn = document.createElement('button');
        tryBtn.type = 'button';
        tryBtn.className = 'try-range-btn';
        tryBtn.textContent = 'Try in Range';
        tryBtn.title = `Test ${sp.name} in Practice Range`;
        tryBtn.onclick = () => tryWeaponInRange(dispW);
        shopWrap.appendChild(tryBtn);
      }

      const skinColorHex = '#' + sk.accent.toString(16).padStart(6, '0');
      document.getElementById('sc-skin-dot').style.background = skinColorHex;
      document.getElementById('sc-skin-name').textContent = sk.name;
      const skinBadge = document.getElementById('sc-skin-badge');
      if (skinBadge) skinBadge.textContent = sk.name;
      document.getElementById('sc-weapon-desc').textContent = sp.description || '';
      document.getElementById('sc-optic-val').textContent = op.name;
      document.getElementById('sc-barrel-val').textContent = br.name;
      document.getElementById('sc-mag-val').textContent = mg.name;
      document.getElementById('sc-stock-val').textContent = st.name;

      const ipBtn = document.getElementById('inspect-primary-btn');
      const isBtn = document.getElementById('inspect-secondary-btn');
      ipBtn.textContent = `[1] ${pSp.name}`;
      isBtn.textContent = `[2] ${sSp.name}`;
      ipBtn.classList.toggle('active-sky', !inspSec);
      isBtn.classList.toggle('active-amber', inspSec);
      document.getElementById('tab-weapon').textContent = `Armory (${WEAPON_ORDER.length})`;
      renderWeaponCatalog();

      document.getElementById('lbl-optic').textContent = op.name;
      document.getElementById('lbl-barrel').textContent = br.name;
      document.getElementById('lbl-mag').textContent = mg.name;
      document.getElementById('lbl-stock').textContent = st.name;

      const pwr = Math.min(100, Math.round((eff.dpsBody / 280) * 100));
      const rt = Math.min(100, Math.round(((sp.fireMode==='burst' ? eff.rpm * (sp.burstCount||3) * 0.75 : eff.rpm) / 1150) * 100));
      const ctrl = Math.max(8, Math.min(100, Math.round((1 - eff.recPitch * 4.4) * 100)));
      const rng = Math.min(100, Math.round((eff.fEnd / 120) * 100));
      const mob = Math.max(10, Math.min(100, Math.round(((eff.moveMult - 0.72) / 0.52) * 100)));
      [['pwr',pwr],['rpm',rt],['ctrl',ctrl],['rng',rng],['mob',mob]].forEach(([k,v]) => {
        document.getElementById('bval-'+k).textContent = v;
        document.getElementById('bar-'+k).style.width = v + '%';
      });

      const d = eff.deltas, px = sp.pellets > 1 ? '×'+sp.pellets : '';
      document.getElementById('stats-detail-grid').innerHTML = [
        ['Body Damage', `${eff.dmg}${px}${fmtDelta(d.dmg)}`],
        [`Head (${eff.hsMult}×)`, `<span style="color:#fcd34d;">${eff.hsDmg}${px}</span>`],
        ['DPS (Body/HS)', `${eff.dpsBody}/${eff.dpsHead}${fmtDelta(d.dps)}`],
        ['Fire Rate', `${eff.rpm} RPM${fmtDelta(d.rpm)}`],
        ['Mag / Reserve', `${eff.magSize}/${eff.reserveMax}${fmtDelta(d.mag)}`],
        ['Reload Time', `${eff.reloadDur}s${fmtDelta(d.rel, true)}`],
        [`Falloff (${eff.farDmg})`, `${eff.fStart}–${eff.fEnd}m${fmtDelta(d.range)}`],
        ['ADS / Zoom', `${eff.adsMs}ms · ${eff.adsZoom}×${fmtDelta(d.adsMs, true)}`],
        ['Recoil Kick', `${eff.recDeg}°${fmtDelta(d.rec, true)}`],
        ['ADS Spread', `${eff.adsDeg}°${fmtDelta(d.adsSpr, true)}`],
        ['Hip Spread', `${eff.hipDeg}°${fmtDelta(d.hipSpr, true)}`],
        ['Move Speed', `${Math.round(eff.moveMult*100)}%${fmtDelta(d.spd)}`],
      ].map(([l,v]) => `<div class="stat-row"><span style="color:#94a3b8;">${l}</span><span style="color:#fff;font-weight:600;">${v}</span></div>`).join('');

      document.getElementById('slot1-name').textContent = pSp.name;
      document.getElementById('slot2-name').textContent = sSp.name;
      document.getElementById('slot1-btn').classList.toggle('active-orange', activeW === loadout.primary);
      document.getElementById('slot2-btn').classList.toggle('active-orange', activeW === loadout.secondary);
      syncRangeTrialUi();
    }

    function switchW(w) {
      if (activeW === w || !isWeaponUsableNow(w)) return;
      loadout.weapon = w; reloading = false; adsToggled = false; adsBlend = 0; burstRem = 0; burstT = 0; relT = 0; fireCd = 0.16; smoothVmPos.y -= 0.14;
      applyAllLoadout();
    }
    function startReload() {
      const st = inv[activeW];
      if (reloading || st.mag >= effMag(activeW) || st.res <= 0) return;
      reloading = true; adsToggled = false; burstRem = 0; burstT = 0; relT = 0; relStage = 0;
    }
    function setCam(c) {
      camMode = c;
      const isF = c === 'first' && screen === 'playing';
      vmRoot.visible = isF; pRig.root.visible = !isF;
      if (c === 'orbit' && locked) document.exitPointerLock();
      document.querySelectorAll('[data-cam]').forEach(b => b.classList.toggle('active-sky', b.dataset.cam === c));
      syncDeviceUi();
    }
    function resetRound(keepW = null) {
      roundState = 'active'; roundWinner = null; hp = maxHp; stamina = 100; reloading = false; adsToggled = false; adsBlend = 0; isFocusAim = false; focusStam = 100; focusExhausted = false; aimDistM = null; aimOnTgt = false; burstRem = 0; burstT = 0; relT = 0; recPitch = recYaw = 0;
      resetAlienHeat(); resetAlienThermalGlow();
      dmgFlash = 0; dmgRoll = 0; rDmgFlash = 0; rHitT = 0; hitKill = false; hitType = 'none'; hitT = 0; rRig.setHitFlash(0, false);
      loadout.weapon = (isPracticeTrialMode() && keepW && WEAPON_SPECS[keepW]) ? keepW : loadout.primary;
      applyAllLoadout();
      for (const k of Object.keys(inv)) { inv[k].mag = effMag(k); inv[k].res = effRes(k); }
      pBody.pos.set(0,0,20); pBody.vel.set(0,0,0); yaw = 0; pitch = 0;
      rBody.pos.set(0,0,-20); rBody.vel.set(0,0,0); rStrafe = Math.random()>0.5?1:-1; rStT = 1.0; rJpT = 2.0; rSlideT = 2.2;
      rollBotLoadout();
      document.getElementById('round-overlay').style.display = 'none';
      syncDeviceUi();
    }
    function resetMatch(keepW = null) {
      pScore = 0; rScore = 0; roundNo = 1;
      matchStartTime = performance.now(); matchRewardGranted = false; matchHeadshots = 0; lastMatchReward = null;
      if (gameMode === 'duel') {
        loadArenaMap(resolveSoloMapId());
        recordWeaponStat(loadout.primary, 'round');
      }
      resetRound(keepW);
    }

    function deployLiveArena(m, spawn, mapId = null) {
      audio.ensure(); screen = 'playing'; forcedAnim = null; gameMode = m;
      clearTrialWeapon();
      enforceOwnedLoadout();
      loadout.weapon = loadout.primary;
      loadArenaMap(mapId || liveRoom?.selectedMap || 'proving_grounds');
      matchStartTime = performance.now(); matchRewardGranted = false; matchHeadshots = 0; lastMatchReward = null;
      if (roomsPollTimer) { clearInterval(roomsPollTimer); roomsPollTimer = null; }
      document.getElementById('home-screen').style.display = 'none';
      document.getElementById('hud').style.display = 'flex';
      rangeRoot.visible = false; rRig.root.visible = false;
      document.getElementById('live-board-wrap').style.display = 'flex';
      document.getElementById('duel-board').style.display = 'none';
      document.getElementById('range-board').style.display = 'none';
      document.getElementById('reset-btn').style.display = 'none';
      document.getElementById('home-btn').textContent = 'Leave Room';
      const dw = document.querySelector('.dock-wrap');
      if (dw) dw.style.display = 'none';
      document.getElementById('killfeed').textContent = '';
      setCam('first');
      roundState = 'active'; roundWinner = null; hp = maxHp; stamina = 100; liveAlive = true;
      reloading = false; adsToggled = false; adsBlend = 0; isFocusAim = false; focusStam = 100; focusExhausted = false;
      burstRem = 0; burstT = 0; relT = 0; recPitch = recYaw = 0; dmgFlash = 0; dmgRoll = 0;
      resetAlienHeat(); resetAlienThermalGlow();
      applyAllLoadout();
      for (const k of Object.keys(inv)) { inv[k].mag = effMag(k); inv[k].res = effRes(k); }
      if (spawn) { pBody.pos.set(spawn.x, spawn.y, spawn.z); pBody.vel.set(0, 0, 0); yaw = spawn.yaw || 0; pitch = 0; }
      document.getElementById('round-overlay').style.display = 'none';
      sendMpState(true, false);
      syncDeviceUi();
      tryLock();
    }

    function deployMode(m, keepW = null) {
      if (liveRoom) { liveRoom = null; clearRemoteActors(); }
      if (roomsPollTimer) { clearInterval(roomsPollTimer); roomsPollTimer = null; }
      audio.ensure(); screen = 'playing'; forcedAnim = null; gameMode = m;
      if (m !== 'range' && m !== 'lab') {
        clearTrialWeapon();
        loadout.weapon = loadout.primary;
      } else {
        if (!savedBeforeTrial) {
          savedBeforeTrial = { primary: loadout.primary, secondary: loadout.secondary, weapon: loadout.weapon };
        }
        loadout.weapon = (keepW && WEAPON_SPECS[keepW]) ? keepW : loadout.primary;
      }
      if (m === 'duel') {
        const targetMap = resolveSoloMapId();
        loadArenaMap(targetMap);
        showToast(`Map: ${MAPS[targetMap]?.name || targetMap}`, true);
      } else {
        loadArenaMap(rangeSelectedMapId);
        populateRangeMapSelect();
        syncRangeMapUi();
      }
      document.getElementById('home-screen').style.display = 'none';
      document.getElementById('hud').style.display = 'flex';
      rangeRoot.visible = m === 'range'; rRig.root.visible = m === 'duel';
      document.getElementById('live-board-wrap').style.display = 'none';
      document.getElementById('duel-board').style.display = m === 'duel' ? 'flex' : 'none';
      document.getElementById('range-board').style.display = m !== 'duel' ? 'flex' : 'none';
      document.getElementById('reset-btn').style.display = 'inline-block';
      document.getElementById('home-btn').textContent = 'Loadout';
      const dw = document.querySelector('.dock-wrap');
      if (dw) dw.style.display = deviceType === 'pc' ? '' : 'none';
      document.querySelectorAll('[data-mode]').forEach(x => x.classList.toggle('active-orange', x.dataset.mode === m));
      setCam(m === 'lab' ? 'third' : 'first');
      if (m === 'range' || m === 'lab') populateRangeTrySelect();
      resetMatch(keepW);
      syncRangeTrialUi();
      syncDeviceUi();
      if (m !== 'lab') tryLock();
    }
    function returnHome() {
      if (liveRoom) {
        sendMpRaw({ type: 'leave_room' });
        liveRoom = null; clearRemoteActors();
      }
      screen = 'home'; dmgFlash = 0; hitType = 'none'; hitKill = false; hitT = 0; spectatingName = null;
      clearTrialWeapon();
      touchMoveX = 0; touchMoveY = 0; touchSprint = false; mLeft = false; mRight = false;
      if (locked) document.exitPointerLock();
      document.getElementById('hud').style.display = 'none';
      document.getElementById('crosshair').style.display = 'none';
      document.getElementById('hitmarker-wrap').style.display = 'none';
      document.getElementById('damage-dir-wrap').style.display = 'none';
      document.getElementById('damage-vignette').style.opacity = 0;
      document.getElementById('sniper-scope').style.display = 'none';
      document.getElementById('round-overlay').style.display = 'none';
      document.getElementById('spectate-banner').style.display = 'none';
      document.getElementById('remote-markers').textContent = '';
      document.getElementById('home-screen').style.display = 'flex';
      vmRoot.visible = false; pRig.root.visible = true; rRig.root.visible = false; rangeRoot.visible = false;
      pBody.pos.set(0,0,20); pBody.vel.set(0,0,0); orbitYaw = 0.32; orbitPitch = 0.16;
      resetAlienHeat(); resetAlienThermalGlow();
      applyAllLoadout();
      setHomeView('menu');
      syncDeviceUi();
    }

    function addPopup(pt, amt, head) {
      const pr = pt.clone().project(camera); if (pr.z > 1) return;
      const el = document.createElement('div');
      el.className = 'dmg-pop';
      el.style.left = ((pr.x + 1)*0.5*(wrap.clientWidth||window.innerWidth)) + 'px';
      el.style.top = ((-pr.y + 1)*0.5*(wrap.clientHeight||window.innerHeight)) + 'px';
      el.style.color = head ? '#fcd34d' : '#ffffff'; el.style.fontSize = head ? '22px' : '17px';
      el.textContent = head ? amt + '!' : amt; document.getElementById('popups').appendChild(el);
      setTimeout(() => el.remove(), 630);
    }
    function addKf(killer, victim, wName, head) {
      const kf = document.getElementById('killfeed'), d = document.createElement('div');
      d.className = 'kf-item';
      const kSp = document.createElement('span');
      kSp.style.cssText = `color:${killer === 'You' || killer === getCallsign() ? '#7dd3fc' : '#fb923c'};font-weight:600;`;
      kSp.textContent = killer;
      const wSp = document.createElement('span');
      wSp.style.color = '#94a3b8';
      wSp.textContent = ` [${wName}${head ? ' · Headshot' : ''}] `;
      const vSp = document.createElement('span');
      vSp.style.cssText = `color:${victim === 'You' || victim === getCallsign() ? '#7dd3fc' : '#fb923c'};font-weight:600;`;
      vSp.textContent = victim;
      d.append(kSp, wSp, vSp);
      kf.prepend(d); if (kf.children.length > 4) kf.lastChild.remove();
    }
    function spawnTracer(a, b, col, sup = false) {
      const dist = a.distanceTo(b); if (dist < 0.2) return;
      const m = new THREE.Mesh(tracerGeo, new THREE.MeshBasicMaterial({ color:col, transparent:true, opacity: sup?0.36:0.9, depthWrite:false }));
      m.position.copy(a).lerp(b, 0.5); const th = sup?0.52:1; m.scale.set(th,th,dist); m.lookAt(b); scene.add(m);
      tracers.push({ m, life: sup?0.05:0.085, maxLife: sup?0.05:0.085 });
    }
    function spawnSparks(pt, col, n) {
      for (let i=0;i<n;i++) {
        const m = new THREE.Mesh(sparkGeo, new THREE.MeshBasicMaterial({ color:col, transparent:true, opacity:1 }));
        m.position.copy(pt); scene.add(m);
        sparks.push({ m, vel: new THREE.Vector3((Math.random()-0.5)*7, Math.random()*5+1.5, (Math.random()-0.5)*7), life: 0.3 });
      }
    }

    function fireSingleShot() {
      const sp = WEAPON_SPECS[activeW], st = inv[activeW], eff = computeEffStats(activeW, loadout);
      if (alienOverheated[activeW]) { burstRem = 0; return; }
      if (st.mag <= 0) { startReload(); return; }
      st.mag--; shootPulse = 1; flashT = eff.sup ? 0.026 : 0.055;
      const heatCfg = ALIEN_HEAT_CFG[activeW];
      if (heatCfg) {
        alienHeat[activeW] = Math.min(100, (alienHeat[activeW] || 0) + heatCfg.perShot);
        alienHeatHold[activeW] = heatCfg.coolDelay;
        if (alienHeat[activeW] >= 100) {
          alienHeat[activeW] = 100;
          alienOverheated[activeW] = true;
          burstRem = 0;
          audio.overheat(false);
          showToast(`${sp.name} Overheated! Let it cool down`);
        }
      }
      flashMat.color.setHex(sp.tracerColor); muzzleLight.color.setHex(sp.tracerColor);
      muzzleFlash.position.copy(vmWeapons[activeW].muzzle); muzzleFlash.scale.setScalar(eff.sup ? 0.35 : 1); muzzleFlash.rotation.z = Math.random()*Math.PI;
      muzzleLight.position.copy(vmWeapons[activeW].muzzle);
      audio.shoot(activeW, eff.sup);

      const isLiveMode = gameMode === 'live1v1' || gameMode === 'live2v2';
      const spd = Math.hypot(pBody.vel.x, pBody.vel.z);
      let spread = THREE.MathUtils.lerp(eff.baseSpread, eff.adsSpread, adsBlend) + (spd/PHYS.SPRINT)*eff.moveSpread + (pBody.grounded?0:eff.airSpread) + dynSpread;
      if (isFocusAim) spread *= 0.72;
      const tgts = [...worldMeshes];
      if (gameMode === 'duel' && rHp > 0) tgts.push(...rRig.hitMeshes);
      else if (isLiveMode) { for (const actor of remoteActors.values()) if (actor.alive) tgts.push(...actor.rig.hitMeshes); }
      else if (gameMode === 'range') rangeTargets.forEach(t => { if (t.hp > 0) tgts.push(...t.hitMeshes); });

      const mOrig = vC;
      if (camMode === 'first') {
        if (vmRoot.visible) { mOrig.copy(muzzleFlash.position); gunC.localToWorld(mOrig); }
        else mOrig.copy(camera.position).add(new THREE.Vector3(0,-0.08,-0.5).applyQuaternion(camera.quaternion));
      } else pRig.muzzlePoint.getWorldPosition(mOrig);

      const cOrig = camera.position, cDir = vA.set(0,0,-1).applyQuaternion(camera.quaternion).normalize(), rng = eff.range;
      const fS = eff.fStart, fE = eff.fEnd;
      let best = 'none', didKill = false, firstEnd = null;
      for (let i=0;i<sp.pellets;i++) {
        const dir = vB.copy(cDir);
        dir.x += (Math.random()-0.5)*2*spread; dir.y += (Math.random()-0.5)*2*spread; dir.z += (Math.random()-0.5)*spread*0.5; dir.normalize();
        ray.set(cOrig, dir); ray.far = rng;
        const hits = ray.intersectObjects(tgts, false);
        let endPt = cOrig.clone().addScaledVector(dir, rng);
        if (hits.length > 0) {
          endPt = hits[0].point; const hm = hits[0].object, ht = hm.userData.hitboxType;
          if (ht && hm.userData.team !== 'ally') {
            const isH = ht === 'head';
            const fT = THREE.MathUtils.clamp((hits[0].distance - fS) / Math.max(1, fE - fS), 0, 1);
            const fMult = THREE.MathUtils.lerp(1.0, eff.minFalloff, fT);
            const dmg = Math.max(1, Math.round(eff.dmg * fMult * (isH ? eff.hsMult : 1)));
            best = isH ? 'head' : (best === 'head' ? 'head' : 'body');
            spawnSparks(endPt, SCIFI_IDS.has(activeW) ? 0x39ff9a : (isH ? 0xfbbf24 : 0xf97316), 6); addPopup(endPt, dmg, isH);
            if (gameMode === 'duel' && hm.userData.team === 'rival' && rHp > 0 && roundState === 'active') {
              rHp = Math.max(0, rHp - dmg); rDmgFlash = 1.0; rHitT = 0.16; rHitHead = isH;
              recordWeaponStat(activeW, 'hit');
              if (isH) matchHeadshots++;
              if (rHp === 0) {
                didKill = true; pScore++; addKf('You', `Rival (${BOT_DIFFS[botDifficulty].label})`, sp.name, isH); rRig.root.visible = false;
                recordWeaponStat(activeW, 'kill');
                roundWinner = 'player'; roundState = pScore >= 3 ? 'match_over' : 'round_over'; roundWait = 2.6;
                if (roundState === 'match_over') finalizeMatchOutcome(true, pScore, rScore);
              }
            } else if (isLiveMode && hm.userData.team === 'rival' && hm.userData.remotePlayerId && liveRoom?.state === 'active') {
              const victimId = String(hm.userData.remotePlayerId);
              const actor = remoteActors.get(victimId);
              recordWeaponStat(activeW, 'hit');
              if (isH) matchHeadshots++;
              if (actor && actor.hp - dmg <= 0) { didKill = true; recordWeaponStat(activeW, 'kill'); }
              sendMpRaw({ type: 'player_hit', victimId, weapon: activeW, isHeadshot: isH, hitDist: hits[0].distance, loadout });
            } else if (gameMode === 'range' && hm.userData.targetId !== undefined) {
              const t = rangeTargets[hm.userData.targetId];
              if (t && t.hp > 0) {
                t.hp = Math.max(0, t.hp - dmg); t.hitFlash = 0.16;
                if (t.hp === 0) { didKill = true; t.group.visible = false; t.respawn = 2.2; }
              }
            }
          } else spawnSparks(endPt, SCIFI_IDS.has(activeW) ? 0x39ff9a : 0xe2e8f0, 4);
        }
        if (!firstEnd) firstEnd = endPt;
        spawnTracer(mOrig, endPt, sp.tracerColor, eff.sup);
      }
      if (isLiveMode && firstEnd) {
        sendMpRaw({ type: 'player_fire', weapon: activeW, suppressed: eff.sup, sx: mOrig.x, sy: mOrig.y, sz: mOrig.z, ex: firstEnd.x, ey: firstEnd.y, ez: firstEnd.z });
      }
      if (best !== 'none') {
        hitType = best; hitKill = didKill; hitT = didKill ? 0.28 : 0.18;
        audio.hit(best === 'head'); if (didKill) audio.kill();
      }
      const adsRecScale = THREE.MathUtils.lerp(1.0, 0.65, adsBlend) * (isFocusAim ? 0.78 : 1.0);
      recPitch += eff.recPitch * adsRecScale; recYaw += (Math.random()-0.5)*2*eff.recYaw*adsRecScale;
      dynSpread = Math.min(0.065, dynSpread + eff.recPitch*0.36*eff.bloomMult);
      if (st.mag === 0 && st.res > 0) startReload();
    }

    function damagePlayer(amt, attPos, isHs = false, wName = null) {
      if (roundState !== 'active') return;
      hp = Math.max(0, hp - amt);
      dmgFlash = 1.0; recPitch += 0.042; dmgRoll = (Math.random() > 0.5 ? 1 : -1) * 0.075;
      audio.playerHit();
      if (attPos) {
        const dx = attPos.x - pBody.pos.x, dz = attPos.z - pBody.pos.z;
        const fx = -Math.sin(yaw), fz = -Math.cos(yaw), rx = Math.cos(yaw), rz = -Math.sin(yaw);
        dmgAngle = Math.atan2(dx*rx + dz*rz, dx*fx + dz*fz);
      }
      if (hp === 0) {
        const bWep = wName || WEAPON_SPECS[rLoadout.weapon]?.name || 'VX-47 Carbine';
        rScore++; addKf(`Rival (${BOT_DIFFS[botDifficulty].label})`, 'You', bWep, isHs);
        roundWinner = 'rival'; roundState = rScore >= 3 ? 'match_over' : 'round_over'; roundWait = 2.6;
        if (roundState === 'match_over') finalizeMatchOutcome(false, pScore, rScore);
      }
    }

    // --- Event Bindings ---
    window.addEventListener('resize', () => {
      const w = wrap.clientWidth || window.innerWidth, h = wrap.clientHeight || window.innerHeight;
      camera.aspect = w / Math.max(1, h); camera.updateProjectionMatrix(); renderer.setSize(w, h);
      if (homeView === 'loadout') { pvResize(); framePvWeapon(); }
    });
    const syncDeviceUi = () => {
      document.getElementById('home-dev-pc').classList.toggle('active-sky', deviceType === 'pc');
      document.getElementById('home-dev-mobile').classList.toggle('active-sky', deviceType === 'mobile');
      document.getElementById('hud-dev-pc').classList.toggle('active-sky', deviceType === 'pc');
      document.getElementById('hud-dev-mobile').classList.toggle('active-sky', deviceType === 'mobile');
      document.getElementById('home-device-hint').textContent = deviceType === 'mobile'
        ? 'Mobile Mode: Virtual Stick + Touch Aim + Fire Buttons'
        : 'PC Mode: Click to Lock Mouse · WASD Move · Drag right to rotate';
      const dw = document.querySelector('.dock-wrap');
      if (dw && gameMode !== 'live1v1' && gameMode !== 'live2v2') {
        dw.style.display = deviceType === 'pc' ? '' : 'none';
      }
      const showTouch = screen === 'playing' && roundState === 'active' && !isSettingsOverlayOpen() && (
        rivalsSettings.touchShowMode === 'always' || (rivalsSettings.touchShowMode === 'auto' && deviceType === 'mobile')
      );
      document.getElementById('lock-btn').style.display = (deviceType === 'pc' && !locked && camMode !== 'orbit') ? 'inline-block' : 'none';
      document.getElementById('pc-lock-banner').style.display = (screen === 'playing' && deviceType === 'pc' && !locked && camMode !== 'orbit' && roundState === 'active' && !isSettingsOverlayOpen()) ? 'block' : 'none';
      document.getElementById('mobile-controls').style.display = showTouch ? 'block' : 'none';
      const camLbl = document.getElementById('touch-cam-lbl');
      if (camLbl) camLbl.textContent = camMode === 'first' ? '1ST' : '3RD';
      const adsBtn = document.getElementById('touch-ads-btn');
      adsBtn.classList.toggle('active', adsToggled);
    };
    const setDeviceType = (type, manual = true) => {
      if (manual) deviceManualOverride = true;
      deviceType = type;
      if (type === 'mobile' && locked) document.exitPointerLock();
      if (type === 'pc') { touchMoveX = 0; touchMoveY = 0; touchSprint = false; mLeft = false; }
      syncDeviceUi();
    };
    document.addEventListener('pointerlockchange', () => {
      locked = document.pointerLockElement === renderer.domElement;
      if (locked && !deviceManualOverride && deviceType !== 'pc') deviceType = 'pc';
      if (!locked) { mLeft = false; mRight = false; }
      syncDeviceUi();
    });
    document.addEventListener('pointerlockerror', () => { locked = false; syncDeviceUi(); });
    window.addEventListener('touchstart', () => {
      if (!deviceManualOverride && deviceType !== 'mobile') setDeviceType('mobile', false);
    }, { passive: true });
    const tryLock = () => {
      audio.ensure();
      if (deviceType === 'mobile' || isSettingsOverlayOpen()) return;
      if (camMode === 'orbit') setCam('first');
      try { const p = renderer.domElement.requestPointerLock(); if (p && p.catch) p.catch(()=>{}); } catch {}
    };
    renderer.domElement.addEventListener('mousedown', (e) => {
      audio.ensure();
      if (isSettingsOverlayOpen()) return;
      if (e.button === 0) { dragAim = true; dragDist = 0; lx = e.clientX; ly = e.clientY; }
      if (screen === 'home' || camMode === 'orbit') return;
      if (!locked && deviceType === 'pc') tryLock();
      if (e.button === 0) { mLeft = true; mJust = true; }
      else if (e.button === 2) mRight = true;
    });
    renderer.domElement.addEventListener('mouseenter', (e) => { hoverX = e.clientX; hoverY = e.clientY; });
    renderer.domElement.addEventListener('mouseleave', () => { hoverX = null; hoverY = null; });
    renderer.domElement.addEventListener('contextmenu', e => e.preventDefault());
    window.addEventListener('mouseup', (e) => { if (e.button === 0) { mLeft = false; dragAim = false; } else if (e.button === 2) mRight = false; });
    window.addEventListener('mousemove', (e) => {
      if (isSettingsOverlayOpen()) return;
      if ((screen === 'home' || camMode === 'orbit') && dragAim) {
        const dx = e.clientX - lx, dy = e.clientY - ly; lx = e.clientX; ly = e.clientY;
        orbitYaw -= dx*0.008; orbitPitch = THREE.MathUtils.clamp(orbitPitch + dy*0.006, -0.25, 0.85); return;
      }
      if (screen === 'home' || camMode === 'orbit') return;
      const aimNow = (mRight || adsToggled) && !reloading;
      const ySign = rivalsSettings.invertY ? -1 : 1;
      const sens = (aimNow ? 0.0014 * (computeEffStats(activeW, loadout).adsFov / 76) * rivalsSettings.adsSens : 0.0021) * rivalsSettings.lookSens;
      if (locked) {
        yaw -= e.movementX*sens; pitch = THREE.MathUtils.clamp(pitch - e.movementY*sens*ySign, -1.42, 1.42);
        lookDX += e.movementX; lookDY += e.movementY * ySign;
      } else if (e.target === renderer.domElement || dragAim) {
        if (hoverX === null || hoverY === null) { hoverX = e.clientX; hoverY = e.clientY; return; }
        const dx = e.clientX - hoverX, dy = e.clientY - hoverY; hoverX = e.clientX; hoverY = e.clientY;
        dragDist += Math.hypot(dx, dy);
        yaw -= dx*sens*1.45; pitch = THREE.MathUtils.clamp(pitch - dy*sens*1.45*ySign, -1.42, 1.42);
        lookDX += dx*1.45; lookDY += dy*1.45 * ySign;
      } else {
        hoverX = null; hoverY = null;
      }
    });
    renderer.domElement.addEventListener('wheel', (e) => {
      if (screen !== 'playing' || camMode === 'orbit' || isSettingsOverlayOpen()) return;
      if (Math.abs(e.deltaY) < 4) return;
      switchW(activeW === loadout.primary ? loadout.secondary : loadout.primary);
    }, { passive: true });
    window.addEventListener('keydown', (e) => {
      if (e.repeat) return;
      if (e.code === 'Escape' && isSettingsOverlayOpen()) {
        if (document.getElementById('layout-editor').style.display === 'block') closeLayoutEditor();
        else if (document.getElementById('account-modal').style.display === 'flex') closeAccountModal();
        else closeSettingsModal();
        return;
      }
      keys.add(e.code);
      if (screen === 'home' || isSettingsOverlayOpen()) return;
      if (e.code === 'Space') { qJump = true; if (locked) e.preventDefault(); }
      else if (e.code === 'KeyC' || e.code === 'ControlLeft') qSlide = true;
      else if (e.code === 'KeyE') { adsToggled = !adsToggled; }
      else if (e.code === 'KeyR') startReload();
      else if (e.code === 'KeyF') { mJust = true; mLeft = true; }
      else if (e.code === 'Digit1') switchW(loadout.primary);
      else if (e.code === 'Digit2') switchW(loadout.secondary);
      else if (e.code === 'KeyQ') switchW(activeW === loadout.primary ? loadout.secondary : loadout.primary);
      else if (e.code === 'KeyV') { const o = ['first','third','orbit']; setCam(o[(o.indexOf(camMode)+1)%3]); }
      else if (e.code === 'KeyH') {
        const p = document.getElementById('dock-panel'), b = document.getElementById('dock-toggle');
        const hide = p.style.display !== 'none'; p.style.display = hide ? 'none' : 'flex'; b.textContent = hide ? 'Show Controls (H)' : 'Hide Controls (H)';
      }
    });
    window.addEventListener('keyup', (e) => { keys.delete(e.code); if (e.code === 'KeyF') mLeft = false; });

    // Scalable Armory Catalog Renderer & Filters
    let loTabMode = 'weapons';
    let loSlotFilter = 'primary';
    let loCatFilter = 'All';
    let loSearchQuery = '';

    function renderWeaponCatalog() {
      const catBar = document.getElementById('lo-cat-bar');
      const listEl = document.getElementById('lo-weapon-list');
      if (!catBar || !listEl) return;

      const cats = ['All'];
      for (const wId of WEAPON_ORDER) {
        const w = WEAPON_SPECS[wId];
        if (!w) continue;
        const cg = w.catGroup || w.category;
        if (loSlotFilter === 'all' || w.wSlot === loSlotFilter) {
          if (!cats.includes(cg)) cats.push(cg);
        }
      }
      if (!cats.includes(loCatFilter)) loCatFilter = 'All';

      catBar.textContent = '';
      for (const cat of cats) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'armory-cat-btn' + (loCatFilter === cat ? ' active' : '');
        btn.textContent = cat;
        btn.onclick = () => { loCatFilter = cat; renderWeaponCatalog(); };
        catBar.appendChild(btn);
      }

      const q = loSearchQuery.trim().toLowerCase();
      const filtered = WEAPON_ORDER.filter((wId) => {
        const w = WEAPON_SPECS[wId];
        if (!w) return false;
        const cg = w.catGroup || w.category;
        if (loSlotFilter !== 'all' && w.wSlot !== loSlotFilter) return false;
        if (loCatFilter !== 'All' && cg !== loCatFilter) return false;
        if (!q) return true;
        return (
          w.name.toLowerCase().includes(q) ||
          w.category.toLowerCase().includes(q) ||
          cg.toLowerCase().includes(q) ||
          w.shortLabel.toLowerCase().includes(q) ||
          (w.roleSummary || '').toLowerCase().includes(q) ||
          w.fireMode.toLowerCase().includes(q)
        );
      });

      listEl.classList.toggle('cols-3', filtered.length > 16);
      listEl.textContent = '';
      if (filtered.length === 0) {
        const empty = document.createElement('div');
        empty.style.cssText = 'display:flex;flex-direction:column;align-items:center;gap:8px;padding:32px 16px;text-align:center;grid-column:1 / -1;';
        const msg = document.createElement('div');
        msg.style.cssText = 'font-size:12px;color:#94a3b8;';
        msg.textContent = 'No weapons match your current filter.';
        const rst = document.createElement('button');
        rst.type = 'button';
        rst.className = 'btn btn-ghost';
        rst.style.cssText = 'font-size:11px;padding:5px 11px;color:#7dd3fc;';
        rst.textContent = 'Reset Filters';
        rst.onclick = () => {
          loSearchQuery = '';
          loSlotFilter = 'primary';
          loCatFilter = 'All';
          document.getElementById('lo-weapon-search').value = '';
          document.getElementById('lo-search-clear').style.display = 'none';
          syncSlotFilterBtns();
          renderWeaponCatalog();
        };
        empty.append(msg, rst);
        listEl.appendChild(empty);
        return;
      }

      for (const wId of filtered) {
        const w = WEAPON_SPECS[wId];
        const owned = isWeaponOwned(wId);
        const isPriEq = loadout.primary === wId;
        const isSecEq = loadout.secondary === wId;
        const isEq = isPriEq || isSecEq;
        const isInsp = inspectedWeapon === wId;

        const row = document.createElement('button');
        row.type = 'button';
        row.dataset.wslot = w.wSlot;
        row.className = 'armory-row' + (isInsp ? (w.wSlot === 'secondary' ? ' insp-sec' : ' insp-pri') : isEq ? ' equipped' : '') + (owned ? '' : ' is-locked');

        const bar = document.createElement('span');
        bar.className = 'armory-bar';
        bar.style.backgroundColor = w.accentColor || '#38bdf8';
        bar.style.opacity = isInsp ? '1' : isEq ? '0.65' : '0.25';

        const body = document.createElement('div');
        body.style.cssText = 'min-width:0;flex:1;';

        const topRow = document.createElement('div');
        topRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:5px;';

        const titleWrap = document.createElement('div');
        titleWrap.style.cssText = 'display:flex;align-items:center;gap:4px;min-width:0;';
        const title = document.createElement('span');
        title.className = 'font-display';
        title.style.cssText = `font-size:12.5px;font-weight:700;color:${owned ? '#fff' : '#cbd5e1'};white-space:nowrap;overflow:hidden;text-overflow:ellipsis;`;
        title.textContent = w.name;
        titleWrap.appendChild(title);

        if (isPriEq || isSecEq) {
          const slotLbl = document.createElement('span');
          slotLbl.className = 'font-mono-num';
          slotLbl.style.cssText = `font-size:8.5px;font-weight:700;padding:1px 3.5px;border-radius:3px;flex-shrink:0;color:${isPriEq ? '#7dd3fc' : '#fcd34d'};background:${isPriEq ? 'rgba(56,189,248,0.18)' : 'rgba(251,191,36,0.18)'};`;
          slotLbl.textContent = isPriEq ? 'S1' : 'S2';
          titleWrap.appendChild(slotLbl);
        }

        const rightTag = document.createElement('span');
        rightTag.className = 'font-mono-num';
        if (owned) {
          rightTag.style.cssText = 'font-size:10px;font-weight:700;color:#fcd34d;flex-shrink:0;';
          rightTag.textContent = `${w.damage}${w.pellets > 1 ? '×' + w.pellets : w.fireMode === 'burst' ? '×' + (w.burstCount || 3) : ''}`;
        } else {
          const canBuy = accountState.coins >= (w.price || 0);
          rightTag.style.cssText = `font-size:9.5px;font-weight:700;padding:1px 5px;border-radius:4px;flex-shrink:0;border:1px solid ${canBuy ? 'rgba(52,211,153,0.55)' : 'rgba(251,191,36,0.45)'};color:${canBuy ? '#6ee7b7' : '#fde68a'};background:${canBuy ? 'rgba(6,78,59,0.45)' : 'rgba(120,53,15,0.3)'};`;
          rightTag.textContent = `${w.price}c`;
        }
        topRow.append(titleWrap, rightTag);

        const botRow = document.createElement('div');
        botRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;gap:5px;margin-top:1.5px;font-size:9.5px;color:#94a3b8;';
        const desc = document.createElement('span');
        desc.style.cssText = 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
        desc.textContent = owned ? `${w.catGroup || w.category}` : `Locked · ${w.catGroup || w.category}`;
        const rpmMag = document.createElement('span');
        rpmMag.className = 'font-mono-num';
        rpmMag.style.cssText = 'font-size:9px;color:#cbd5e1;flex-shrink:0;';
        rpmMag.textContent = `${w.rpm} · ${w.magSize}rd`;
        botRow.append(desc, rpmMag);

        body.append(topRow, botRow);
        row.append(bar, body);
        row.onclick = () => {
          inspectedWeapon = wId;
          if (owned) {
            if (w.wSlot === 'primary') loadout.primary = wId;
            else loadout.secondary = wId;
            loadout.weapon = wId;
          }
          applyAllLoadout();
        };
        listEl.appendChild(row);
      }
    }

    function setArmoryTab(mode) {
      loTabMode = mode;
      const tw = document.getElementById('tab-weapon'), ta = document.getElementById('tab-attach');
      const pw = document.getElementById('panel-weapon'), pa = document.getElementById('panel-attach');
      const sw = document.getElementById('lo-switch-tab-btn');
      tw.classList.toggle('active', mode === 'weapons');
      ta.classList.toggle('active', mode === 'attachments');
      pw.style.display = mode === 'weapons' ? 'flex' : 'none';
      pa.style.display = mode === 'attachments' ? 'block' : 'none';
      if (sw) sw.textContent = mode === 'weapons' ? 'Customize Attachments' : 'Browse Armory';
    }

    function syncSlotFilterBtns() {
      const bAll = document.getElementById('lo-slot-all'), bPri = document.getElementById('lo-slot-pri'), bSec = document.getElementById('lo-slot-sec');
      bAll.textContent = `All (${WEAPON_ORDER.length})`;
      bPri.textContent = `Slot 1 (${PRIMARY_WEAPONS.length})`;
      bSec.textContent = `Slot 2 (${SECONDARY_WEAPONS.length})`;
      bAll.classList.toggle('active-white', loSlotFilter === 'all');
      bPri.classList.toggle('active-white', loSlotFilter === 'primary');
      bSec.classList.toggle('active-white', loSlotFilter === 'secondary');
    }

    // Home UI listeners (Main Menu + Duel/Live Lobby + Full-Viewport Armory Studio)
    const setHomeView = (v) => {
      homeView = v;
      const isLo = v === 'loadout';
      if (isLo) {
        enforceOwnedLoadout();
        inspectedWeapon = loadout.weapon;
      }
      document.getElementById('home-screen').classList.toggle('armory-mode', isLo);
      document.getElementById('main-menu-panel').style.display = v === 'menu' ? 'flex' : 'none';
      document.getElementById('duel-panel').style.display = v === 'duel' ? 'flex' : 'none';
      document.getElementById('loadout-stage').style.display = isLo ? 'flex' : 'none';
      document.getElementById('back-menu-btn').style.display = isLo ? 'inline-block' : 'none';
      document.getElementById('lo-slot-switcher').style.display = isLo ? 'flex' : 'none';
      document.getElementById('lo-deploy-btn').style.display = isLo ? 'inline-block' : 'none';
      document.getElementById('home-bottom').style.display = isLo ? 'none' : 'flex';
      document.getElementById('home-subtitle').textContent =
        v === 'menu' ? 'Main Menu' : v === 'duel' ? 'Duel & Live Arena' : 'Armory & Gunsmith';
      if (roomsPollTimer) { clearInterval(roomsPollTimer); roomsPollTimer = null; }
      if (v === 'duel') {
        renderDuelMapVoteUi();
        loadArenaMap(resolveSoloMapId());
        connectMp();
        refreshPublicRooms();
        roomsPollTimer = setInterval(refreshPublicRooms, 3000);
      } else if (isLo) {
        loSlotFilter = WEAPON_SPECS[inspectedWeapon]?.wSlot === 'secondary' ? 'secondary' : 'primary';
        syncSlotFilterBtns();
        applyAllLoadout();
        requestAnimationFrame(() => { pvResize(); updateShowcasePreview({ ...loadout, weapon: inspectedWeapon }); });
      }
    };
    document.getElementById('menu-duel-btn').onclick = () => setHomeView('duel');
    document.getElementById('menu-quick-duel-btn').onclick = () => setHomeView('duel');
    document.getElementById('duel-back-btn').onclick = () => setHomeView('menu');
    document.getElementById('menu-range-btn').onclick = () => deployMode('range');
    document.getElementById('menu-loadout-btn').onclick = () => setHomeView('loadout');
    document.getElementById('menu-quick-armory-btn').onclick = () => setHomeView('loadout');
    document.getElementById('back-menu-btn').onclick = () => setHomeView('menu');
    document.getElementById('lo-deploy-btn').onclick = () => setHomeView('duel');
    const syncBotDiffUi = () => {
      const cfg = BOT_DIFFS[botDifficulty] || BOT_DIFFS.medium;
      document.querySelectorAll('#bot-diff-group [data-botdiff]').forEach(b => {
        const on = b.dataset.botdiff === botDifficulty;
        b.classList.toggle('active-emerald', on && botDifficulty === 'easy');
        b.classList.toggle('active-orange', on && botDifficulty === 'medium');
        b.classList.toggle('active-sky', false);
        if (on && botDifficulty === 'hard') {
          b.style.background = '#ef4444'; b.style.color = '#fff';
        } else {
          b.style.background = ''; b.style.color = '';
        }
      });
      const sub = document.getElementById('bot-duel-sub');
      const desc = document.getElementById('bot-diff-desc');
      const badge = document.getElementById('bot-diff-badge');
      if (sub) sub.textContent = `Offline 1v1 · Random human weapons · ${cfg.label} AI`;
      if (desc) desc.textContent = cfg.desc;
      if (badge) {
        badge.textContent = cfg.label.toUpperCase();
        badge.style.color = botDifficulty === 'easy' ? '#6ee7b7' : botDifficulty === 'hard' ? '#fca5a5' : '#fbbf24';
      }
    };
    document.querySelectorAll('#bot-diff-group [data-botdiff]').forEach(b => {
      b.onclick = () => { botDifficulty = b.dataset.botdiff || 'medium'; syncBotDiffUi(); };
    });
    syncBotDiffUi();
    document.getElementById('solo-duel-btn').onclick = () => deployMode('duel');

    // Settings Modal & Interactive Button Layout Editor Logic
    const syncSettingsUi = () => {
      document.getElementById('inp-look-sens').value = rivalsSettings.lookSens.toFixed(2);
      document.getElementById('val-look-sens').textContent = rivalsSettings.lookSens.toFixed(2) + '×';
      document.getElementById('inp-ads-sens').value = rivalsSettings.adsSens.toFixed(2);
      document.getElementById('val-ads-sens').textContent = rivalsSettings.adsSens.toFixed(2) + '×';
      document.getElementById('inp-touch-sens').value = rivalsSettings.touchSens.toFixed(2);
      document.getElementById('val-touch-sens').textContent = rivalsSettings.touchSens.toFixed(2) + '×';
      document.getElementById('inp-fov').value = String(rivalsSettings.fov);
      document.getElementById('val-fov').textContent = rivalsSettings.fov + '°';
      document.getElementById('inv-y-off').classList.toggle('active-emerald', !rivalsSettings.invertY);
      document.getElementById('inv-y-on').classList.toggle('active-emerald', rivalsSettings.invertY);
      document.getElementById('autosprint-off').classList.toggle('active-emerald', !rivalsSettings.autoSprint);
      document.getElementById('autosprint-on').classList.toggle('active-emerald', rivalsSettings.autoSprint);

      document.getElementById('tshow-auto').classList.toggle('active-sky', rivalsSettings.touchShowMode === 'auto');
      document.getElementById('tshow-always').classList.toggle('active-sky', rivalsSettings.touchShowMode === 'always');
      document.getElementById('tshow-off').classList.toggle('active-sky', rivalsSettings.touchShowMode === 'off');

      document.getElementById('inp-btn-scale').value = rivalsSettings.btnScale.toFixed(2);
      document.getElementById('val-btn-scale').textContent = Math.round(rivalsSettings.btnScale * 100) + '%';
      document.getElementById('inp-btn-op').value = rivalsSettings.btnOpacity.toFixed(2);
      document.getElementById('val-btn-op').textContent = Math.round(rivalsSettings.btnOpacity * 100) + '%';

      const one = rivalsSettings.touchLayout[settingsSelectedBtn] || DEFAULT_TOUCH_LAYOUT.joy;
      document.querySelectorAll('#btn-sel-group [data-bsel]').forEach(b => b.classList.toggle('active-sky', b.dataset.bsel === settingsSelectedBtn));
      document.getElementById('inp-one-scale').value = one.scale.toFixed(2);
      document.getElementById('val-one-scale').textContent = Math.round(one.scale * 100) + '%';
      document.getElementById('inp-one-x').value = String(Math.round(one.x));
      document.getElementById('val-one-x').textContent = Math.round(one.x) + '%';
      document.getElementById('inp-one-y').value = String(Math.round(one.y));
      document.getElementById('val-one-y').textContent = Math.round(one.y) + '%';

      document.querySelectorAll('#ch-color-swatches [data-chcol]').forEach(b => b.classList.toggle('active', b.dataset.chcol === rivalsSettings.crosshairColor));
      document.getElementById('inp-ch-scale').value = rivalsSettings.crosshairScale.toFixed(2);
      document.getElementById('val-ch-scale').textContent = rivalsSettings.crosshairScale.toFixed(2) + '×';
    };
    const setSettingsTab = (tabName) => {
      const valid = ['sens', 'buttons', 'crosshair'].includes(tabName) ? tabName : 'sens';
      document.querySelectorAll('.settings-tab').forEach(b => b.classList.toggle('active', b.dataset.stab === valid));
      document.getElementById('stab-sens').style.display = valid === 'sens' ? 'flex' : 'none';
      document.getElementById('stab-buttons').style.display = valid === 'buttons' ? 'flex' : 'none';
      document.getElementById('stab-crosshair').style.display = valid === 'crosshair' ? 'flex' : 'none';
    };
    const openSettingsModal = (tab = 'sens') => {
      if (locked) document.exitPointerLock();
      mLeft = false; mRight = false;
      syncSettingsUi();
      setSettingsTab(tab);
      document.getElementById('settings-modal').style.display = 'flex';
      syncDeviceUi();
    };
    const closeSettingsModal = () => {
      document.getElementById('settings-modal').style.display = 'none';
      applySettings();
    };
    const openAccountModal = () => {
      if (locked) document.exitPointerLock();
      mLeft = false; mRight = false;
      syncAccountUi();
      document.getElementById('account-modal').style.display = 'flex';
      syncDeviceUi();
    };
    const closeAccountModal = () => {
      document.getElementById('account-modal').style.display = 'none';
    };

    const renderLayoutEditorStage = () => {
      const stage = document.getElementById('le-stage');
      stage.textContent = '';
      const one = rivalsSettings.touchLayout[settingsSelectedBtn] || DEFAULT_TOUCH_LAYOUT.joy;
      document.getElementById('le-sel-name').textContent = TOUCH_CTRL_NAMES[settingsSelectedBtn] || settingsSelectedBtn;
      document.getElementById('le-sel-scale').value = one.scale.toFixed(2);
      document.getElementById('le-sel-scale-val').textContent = Math.round(one.scale * 100) + '%';

      for (const k of Object.keys(TOUCH_CTRL_IDS)) {
        const src = document.getElementById(TOUCH_CTRL_IDS[k]);
        if (!src) continue;
        const ghost = src.cloneNode(true);
        ghost.removeAttribute('id');
        ghost.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
        const cfg = rivalsSettings.touchLayout[k] || DEFAULT_TOUCH_LAYOUT[k];
        const sc = (cfg.scale || 1) * (rivalsSettings.btnScale || 1);
        ghost.classList.add('le-ghost-ctrl');
        ghost.classList.toggle('selected', k === settingsSelectedBtn);
        ghost.style.left = cfg.x + '%';
        ghost.style.top = cfg.y + '%';
        ghost.style.transform = `translate(-50%, -50%) scale(${sc.toFixed(3)})`;
        ghost.style.opacity = String(Math.max(0.6, rivalsSettings.btnOpacity));

        let dragPid = null;
        ghost.addEventListener('pointerdown', (ev) => {
          ev.stopPropagation();
          settingsSelectedBtn = k;
          document.querySelectorAll('#le-stage .le-ghost-ctrl').forEach(g => g.classList.toggle('selected', g === ghost));
          const c = rivalsSettings.touchLayout[k];
          document.getElementById('le-sel-name').textContent = TOUCH_CTRL_NAMES[k] || k;
          document.getElementById('le-sel-scale').value = c.scale.toFixed(2);
          document.getElementById('le-sel-scale-val').textContent = Math.round(c.scale * 100) + '%';
          dragPid = ev.pointerId;
          try { ghost.setPointerCapture(ev.pointerId); } catch {}
        });
        ghost.addEventListener('pointermove', (ev) => {
          if (dragPid !== ev.pointerId) return;
          const w = window.innerWidth || 1, h = window.innerHeight || 1;
          const nx = THREE.MathUtils.clamp(Math.round((ev.clientX / w) * 100), 6, 94);
          const ny = THREE.MathUtils.clamp(Math.round((ev.clientY / h) * 100), 14, 88);
          rivalsSettings.touchLayout[k].x = nx;
          rivalsSettings.touchLayout[k].y = ny;
          ghost.style.left = nx + '%';
          ghost.style.top = ny + '%';
        });
        const stopDrag = (ev) => {
          if (dragPid !== ev.pointerId) return;
          dragPid = null;
          applySettings();
        };
        ghost.addEventListener('pointerup', stopDrag);
        ghost.addEventListener('pointercancel', stopDrag);
        stage.appendChild(ghost);
      }
    };
    const openLayoutEditor = () => {
      document.getElementById('settings-modal').style.display = 'none';
      document.getElementById('layout-editor').style.display = 'block';
      renderLayoutEditorStage();
      syncDeviceUi();
    };
    function closeLayoutEditor() {
      document.getElementById('layout-editor').style.display = 'none';
      applySettings();
      syncSettingsUi();
      document.getElementById('settings-modal').style.display = 'flex';
      setSettingsTab('buttons');
      syncDeviceUi();
    }

    document.getElementById('menu-settings-btn').onclick = () => openSettingsModal('sens');
    document.getElementById('menu-account-btn').onclick = () => openAccountModal();
    document.getElementById('hud-settings-btn').onclick = () => openSettingsModal('sens');
    document.getElementById('home-coins-btn').onclick = () => openAccountModal();
    document.getElementById('settings-close-btn').onclick = closeSettingsModal;
    document.getElementById('settings-done-btn').onclick = closeSettingsModal;
    document.getElementById('account-close-btn').onclick = closeAccountModal;
    document.getElementById('account-done-btn').onclick = closeAccountModal;
    document.querySelectorAll('.settings-tab').forEach(b => b.onclick = () => setSettingsTab(b.dataset.stab));

    // Account Auth & Sync UI bindings (Username + 6-character Password only)
    document.getElementById('acc-mode-signin').onclick = () => { accAuthMode = 'signin'; setAccountFeedback(''); syncAccountUi(); };
    document.getElementById('acc-mode-signup').onclick = () => { accAuthMode = 'signup'; setAccountFeedback(''); syncAccountUi(); };
    const submitAccountForm = async () => {
      const username = (document.getElementById('acc-username').value || '').trim().slice(0, 16);
      const password = document.getElementById('acc-password').value || '';
      if (username.length < 2) { setAccountFeedback('Username must be at least 2 characters.', 'err'); return; }
      if (!/^[A-Za-z0-9_ -]+$/.test(username)) { setAccountFeedback('Username can only use letters, numbers, spaces, _ or -.', 'err'); return; }
      if (password.length < 6) { setAccountFeedback('Password must be at least 6 characters.', 'err'); return; }
      const btn = document.getElementById('acc-submit-btn');
      btn.disabled = true;
      btn.textContent = accAuthMode === 'signup' ? 'Creating...' : 'Signing In...';
      setAccountFeedback('');

      const res = accAuthMode === 'signup'
        ? await signUpUsernameAccount(username, password)
        : await signInUsernameAccount(username, password);
      btn.disabled = false;
      if (res.missingTable) {
        accMissingTable = true;
        setAccountFeedback('Run the SQL snippet in Supabase SQL Editor first to enable Username accounts.', 'warn');
        syncAccountUi();
        return;
      }
      if (res.error) { setAccountFeedback(res.error, 'err'); syncAccountUi(); return; }
      if (res.profile) {
        accountState.username = res.profile.username || username;
        await hydrateSignedInProfile(res.profile, res.passHash);
        if (accAuthMode === 'signup') {
          setAccountFeedback(`Account "${accountState.username}" created and synced!`, 'ok');
        }
      }
      document.getElementById('acc-password').value = '';
      syncAccountUi();
    };
    document.getElementById('acc-submit-btn').onclick = submitAccountForm;
    document.getElementById('acc-username').addEventListener('keydown', (e) => { if (e.key === 'Enter') submitAccountForm(); });
    document.getElementById('acc-password').addEventListener('keydown', (e) => { if (e.key === 'Enter') submitAccountForm(); });
    document.getElementById('acc-sync-btn').onclick = async () => {
      await syncAccountToCloud();
      if (!accMissingTable) setAccountFeedback('Profile synced to Supabase.', 'ok');
    };
    document.getElementById('acc-signout-btn').onclick = () => {
      saveAuthSession(null);
      currentAuthUser = null;
      accMissingTable = false;
      accountState = makeDefaultAccountState();
      saveLocalAccountState();
      enforceOwnedLoadout();
      loadout.weapon = loadout.primary;
      inspectedWeapon = loadout.weapon;
      applyAllLoadout();
      syncAccountUi();
      setAccountFeedback('Signed out cleanly.', 'ok');
    };
    document.getElementById('callsign-input').addEventListener('change', () => {
      accountState.username = getCallsign();
      saveLocalAccountState();
      syncAccountUi();
    });

    document.getElementById('inp-look-sens').addEventListener('input', (e) => {
      rivalsSettings.lookSens = Number(e.target.value);
      syncSettingsUi(); applySettings();
    });
    document.getElementById('inp-ads-sens').addEventListener('input', (e) => {
      rivalsSettings.adsSens = Number(e.target.value);
      syncSettingsUi(); applySettings();
    });
    document.getElementById('inp-touch-sens').addEventListener('input', (e) => {
      rivalsSettings.touchSens = Number(e.target.value);
      syncSettingsUi(); applySettings();
    });
    document.getElementById('inp-fov').addEventListener('input', (e) => {
      rivalsSettings.fov = Math.round(Number(e.target.value));
      syncSettingsUi(); applySettings();
    });
    document.getElementById('inv-y-off').onclick = () => { rivalsSettings.invertY = false; syncSettingsUi(); applySettings(); };
    document.getElementById('inv-y-on').onclick = () => { rivalsSettings.invertY = true; syncSettingsUi(); applySettings(); };
    document.getElementById('autosprint-off').onclick = () => { rivalsSettings.autoSprint = false; syncSettingsUi(); applySettings(); };
    document.getElementById('autosprint-on').onclick = () => { rivalsSettings.autoSprint = true; syncSettingsUi(); applySettings(); };

    document.getElementById('tshow-auto').onclick = () => { rivalsSettings.touchShowMode = 'auto'; syncSettingsUi(); applySettings(); };
    document.getElementById('tshow-always').onclick = () => { rivalsSettings.touchShowMode = 'always'; syncSettingsUi(); applySettings(); };
    document.getElementById('tshow-off').onclick = () => { rivalsSettings.touchShowMode = 'off'; syncSettingsUi(); applySettings(); };
    document.getElementById('open-layout-editor-btn').onclick = openLayoutEditor;

    document.querySelectorAll('[data-lpreset]').forEach(b => b.onclick = () => {
      const pre = TOUCH_PRESETS[b.dataset.lpreset];
      if (!pre) return;
      rivalsSettings.touchLayout = cloneTouchLayout(pre);
      syncSettingsUi(); applySettings();
      showToast(`Applied ${b.textContent} button layout`, true);
    });
    document.getElementById('inp-btn-scale').addEventListener('input', (e) => {
      rivalsSettings.btnScale = Number(e.target.value);
      syncSettingsUi(); applySettings();
    });
    document.getElementById('inp-btn-op').addEventListener('input', (e) => {
      rivalsSettings.btnOpacity = Number(e.target.value);
      syncSettingsUi(); applySettings();
    });
    document.querySelectorAll('#btn-sel-group [data-bsel]').forEach(b => b.onclick = () => {
      settingsSelectedBtn = b.dataset.bsel;
      syncSettingsUi();
    });
    document.getElementById('inp-one-scale').addEventListener('input', (e) => {
      rivalsSettings.touchLayout[settingsSelectedBtn].scale = Number(e.target.value);
      syncSettingsUi(); applySettings();
    });
    document.getElementById('inp-one-x').addEventListener('input', (e) => {
      rivalsSettings.touchLayout[settingsSelectedBtn].x = Number(e.target.value);
      syncSettingsUi(); applySettings();
    });
    document.getElementById('inp-one-y').addEventListener('input', (e) => {
      rivalsSettings.touchLayout[settingsSelectedBtn].y = Number(e.target.value);
      syncSettingsUi(); applySettings();
    });
    document.getElementById('reset-layout-btn').onclick = () => {
      rivalsSettings.touchLayout = cloneTouchLayout(DEFAULT_TOUCH_LAYOUT);
      rivalsSettings.btnScale = 1.00;
      rivalsSettings.btnOpacity = 0.92;
      syncSettingsUi(); applySettings();
    };
    document.querySelectorAll('#ch-color-swatches [data-chcol]').forEach(b => b.onclick = () => {
      rivalsSettings.crosshairColor = b.dataset.chcol;
      syncSettingsUi(); applySettings();
    });
    document.getElementById('inp-ch-scale').addEventListener('input', (e) => {
      rivalsSettings.crosshairScale = Number(e.target.value);
      syncSettingsUi(); applySettings();
    });
    document.getElementById('settings-reset-all-btn').onclick = () => {
      rivalsSettings = makeDefaultSettings();
      syncSettingsUi(); applySettings();
      showToast('Settings reset to defaults', true);
    };

    document.getElementById('le-sel-scale').addEventListener('input', (e) => {
      const val = Number(e.target.value);
      rivalsSettings.touchLayout[settingsSelectedBtn].scale = val;
      document.getElementById('le-sel-scale-val').textContent = Math.round(val * 100) + '%';
      const idx = Object.keys(TOUCH_CTRL_IDS).indexOf(settingsSelectedBtn);
      const ghost = document.getElementById('le-stage').children[idx];
      if (ghost) {
        const sc = val * rivalsSettings.btnScale;
        ghost.style.transform = `translate(-50%, -50%) scale(${sc.toFixed(3)})`;
      }
      applySettings();
    });
    document.getElementById('le-reset-btn').onclick = () => {
      rivalsSettings.touchLayout = cloneTouchLayout(DEFAULT_TOUCH_LAYOUT);
      applySettings();
      renderLayoutEditorStage();
    };
    document.getElementById('le-done-btn').onclick = closeLayoutEditor;

    document.getElementById('live-1v1-btn').onclick = () => {
      connectMp();
      sendMpRaw({ type: 'quick_match', mode: 'live1v1', name: getCallsign(), loadout, mapId: resolveSoloMapId() });
    };
    document.getElementById('live-2v2-btn').onclick = () => {
      connectMp();
      sendMpRaw({ type: 'quick_match', mode: 'live2v2', name: getCallsign(), loadout, mapId: resolveSoloMapId() });
    };
    const setPrivRoomMode = (m) => {
      privRoomMode = m;
      document.getElementById('pm-1v1').classList.toggle('active-orange', m === 'live1v1');
      document.getElementById('pm-2v2').classList.toggle('active-sky', m === 'live2v2');
      document.getElementById('create-room-btn').textContent = m === 'live2v2' ? '+ Create 2v2' : '+ Create 1v1';
    };
    document.getElementById('pm-1v1').onclick = () => setPrivRoomMode('live1v1');
    document.getElementById('pm-2v2').onclick = () => setPrivRoomMode('live2v2');
    document.getElementById('create-room-btn').onclick = () => {
      connectMp();
      sendMpRaw({ type: 'create_room', mode: privRoomMode, name: getCallsign(), loadout, mapId: resolveSoloMapId() });
    };
    document.getElementById('join-room-btn').onclick = () => {
      const code = (document.getElementById('room-code-input').value || '').trim().toUpperCase();
      if (code.length < 2) { showToast('Enter a valid room code'); return; }
      connectMp();
      sendMpRaw({ type: 'join_room', code, name: getCallsign(), loadout });
    };
    document.getElementById('room-code-input').addEventListener('keydown', (e) => {
      if (e.key === 'Enter') document.getElementById('join-room-btn').click();
    });
    document.getElementById('refresh-rooms-btn').onclick = refreshPublicRooms;

    document.getElementById('mp-server-btn').onclick = async () => {
      const val = (document.getElementById('mp-server-input').value || '').trim();
      if (!val) { showToast('Paste your App URL (https://...)'); return; }
      setMpHttpBase(val);
      if (!mpHttpBase) { showToast('Invalid URL — must start with https:// or http://'); return; }
      try { localStorage.setItem('rivals_mp_server_url', mpHttpBase); } catch {}
      if (mpWs) { try { mpWs.close(); } catch {} mpWs = null; }
      if (mpSupaLobby && mpSupaClient) { try { mpSupaClient.removeChannel(mpSupaLobby); } catch {} mpSupaLobby = null; mpSupaActive = false; }
      mpTransport = 'pending';
      mpSupaInitPromise = initMpSupabaseConfig();
      await connectMp();
      refreshPublicRooms();
    };
    document.getElementById('copy-invite-btn').onclick = async () => {
      if (!liveRoom) return;
      const base = (mpHttpBase && /googleusercontent\.com|sites\.google\.com/i.test(window.location.hostname || ''))
        ? `${mpHttpBase}/`
        : window.location.href;
      const url = new URL(base);
      url.searchParams.set('room', liveRoom.code);
      try {
        await navigator.clipboard.writeText(url.toString());
        showToast(`Copied invite link for Room ${liveRoom.code}`, true);
      } catch {
        showToast(`Room Code: ${liveRoom.code}`, true);
      }
    };
    document.getElementById('switch-team-btn').onclick = () => sendMpRaw({ type: 'switch_team' });
    document.getElementById('start-early-btn').onclick = () => sendMpRaw({ type: 'start_early' });

    document.getElementById('inspect-primary-btn').onclick = () => { loadout.weapon = loadout.primary; inspectedWeapon = loadout.primary; loSlotFilter = 'primary'; syncSlotFilterBtns(); applyAllLoadout(); };
    document.getElementById('inspect-secondary-btn').onclick = () => { loadout.weapon = loadout.secondary; inspectedWeapon = loadout.secondary; loSlotFilter = 'secondary'; syncSlotFilterBtns(); applyAllLoadout(); };

    document.getElementById('tab-weapon').onclick = () => setArmoryTab('weapons');
    document.getElementById('tab-attach').onclick = () => setArmoryTab('attachments');
    document.getElementById('lo-switch-tab-btn').onclick = () => setArmoryTab(loTabMode === 'weapons' ? 'attachments' : 'weapons');

    document.getElementById('lo-slot-all').onclick = () => { loSlotFilter = 'all'; syncSlotFilterBtns(); renderWeaponCatalog(); };
    document.getElementById('lo-slot-pri').onclick = () => { loSlotFilter = 'primary'; syncSlotFilterBtns(); renderWeaponCatalog(); };
    document.getElementById('lo-slot-sec').onclick = () => { loSlotFilter = 'secondary'; syncSlotFilterBtns(); renderWeaponCatalog(); };
    document.getElementById('lo-weapon-search').addEventListener('input', (e) => {
      loSearchQuery = e.target.value || '';
      document.getElementById('lo-search-clear').style.display = loSearchQuery ? 'block' : 'none';
      renderWeaponCatalog();
    });
    document.getElementById('lo-search-clear').onclick = () => {
      loSearchQuery = '';
      document.getElementById('lo-weapon-search').value = '';
      document.getElementById('lo-search-clear').style.display = 'none';
      renderWeaponCatalog();
    };

    document.querySelectorAll('[data-skin]').forEach(b => b.onclick = () => {
      loadout.skin = b.dataset.skin;
      document.querySelectorAll('[data-skin]').forEach(x => x.classList.toggle('active-sky', x === b));
      applyAllLoadout();
    });
    document.querySelectorAll('[data-optic]').forEach(b => b.onclick = () => {
      loadout.optic = b.dataset.optic;
      document.querySelectorAll('[data-optic]').forEach(x => x.classList.toggle('active-sky', x === b));
      applyAllLoadout();
    });
    document.querySelectorAll('[data-barrel]').forEach(b => b.onclick = () => {
      loadout.barrel = b.dataset.barrel;
      document.querySelectorAll('[data-barrel]').forEach(x => x.classList.toggle('active-sky', x === b));
      applyAllLoadout();
    });
    document.querySelectorAll('[data-magstock]').forEach(b => b.onclick = () => {
      loadout.magStock = b.dataset.magstock;
      document.querySelectorAll('[data-magstock]').forEach(x => x.classList.toggle('active-sky', x === b));
      applyAllLoadout();
    });
    document.querySelectorAll('[data-stock]').forEach(b => b.onclick = () => {
      loadout.stock = b.dataset.stock;
      document.querySelectorAll('[data-stock]').forEach(x => x.classList.toggle('active-sky', x === b));
      applyAllLoadout();
    });

    // Gameplay HUD listeners
    const syncMute = () => {
      audio.muted = !audio.muted;
      const txt = audio.muted ? 'Muted' : 'Sound On';
      document.getElementById('mute-btn').textContent = txt;
      document.getElementById('home-mute-btn').textContent = txt;
    };
    document.getElementById('mute-btn').onclick = syncMute;
    document.getElementById('home-mute-btn').onclick = syncMute;
    document.getElementById('home-dev-pc').onclick = () => setDeviceType('pc', true);
    document.getElementById('home-dev-mobile').onclick = () => setDeviceType('mobile', true);
    document.getElementById('hud-dev-pc').onclick = () => setDeviceType('pc', true);
    document.getElementById('hud-dev-mobile').onclick = () => setDeviceType('mobile', true);
    document.getElementById('home-btn').onclick = returnHome;
    document.getElementById('ro-home-btn').onclick = returnHome;
    document.getElementById('lock-btn').onclick = tryLock;
    document.getElementById('pc-lock-banner').onclick = tryLock;

    // Mobile Touch Controls bindings
    let joyPid = null, joyCx = 0, joyCy = 0, aimPid = null, aimLx = 0, aimLy = 0;
    const joyEl = document.getElementById('touch-joy'), joyKnob = document.getElementById('touch-joy-knob');
    const updateJoy = (cx, cy) => {
      const jsc = (rivalsSettings.touchLayout.joy?.scale || 1) * (rivalsSettings.btnScale || 1);
      const dx = (cx - joyCx) / Math.max(0.25, jsc), dy = (cy - joyCy) / Math.max(0.25, jsc);
      const maxR = 42, dist = Math.hypot(dx, dy) || 1, cl = Math.min(dist, maxR);
      const kx = (dx / dist) * cl, ky = (dy / dist) * cl;
      joyKnob.style.transform = `translate(${kx}px, ${ky}px)`;
      touchMoveX = (dx / dist) * (cl / maxR);
      touchMoveY = -(dy / dist) * (cl / maxR);
      touchSprint = touchMoveY > 0.78;
    };
    joyEl.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      const r = joyEl.getBoundingClientRect();
      joyPid = e.pointerId; joyCx = r.left + r.width / 2; joyCy = r.top + r.height / 2;
      try { joyEl.setPointerCapture(e.pointerId); } catch {}
      updateJoy(e.clientX, e.clientY);
    });
    joyEl.addEventListener('pointermove', (e) => { if (joyPid === e.pointerId) updateJoy(e.clientX, e.clientY); });
    const endJoy = (e) => {
      if (joyPid !== e.pointerId) return;
      joyPid = null; touchMoveX = 0; touchMoveY = 0; touchSprint = false;
      joyKnob.style.transform = 'translate(0px, 0px)';
    };
    joyEl.addEventListener('pointerup', endJoy);
    joyEl.addEventListener('pointercancel', endJoy);

    const aimPad = document.getElementById('touch-aim-pad');
    aimPad.addEventListener('pointerdown', (e) => {
      if (aimPid !== null) return;
      aimPid = e.pointerId; aimLx = e.clientX; aimLy = e.clientY;
      try { aimPad.setPointerCapture(e.pointerId); } catch {}
    });
    aimPad.addEventListener('pointermove', (e) => {
      if (aimPid !== e.pointerId) return;
      const dx = e.clientX - aimLx, dy = e.clientY - aimLy;
      aimLx = e.clientX; aimLy = e.clientY;
      const aimNow = adsToggled && !reloading;
      const ySign = rivalsSettings.invertY ? -1 : 1;
      const sens = (aimNow ? 0.0022 * (computeEffStats(activeW, loadout).adsFov / 76) * rivalsSettings.adsSens : 0.0034) * rivalsSettings.lookSens * rivalsSettings.touchSens;
      yaw -= dx * sens; pitch = THREE.MathUtils.clamp(pitch - dy * sens * ySign, -1.42, 1.42);
      lookDX += dx; lookDY += dy * ySign;
    });
    const endAim = (e) => { if (aimPid === e.pointerId) aimPid = null; };
    aimPad.addEventListener('pointerup', endAim);
    aimPad.addEventListener('pointercancel', endAim);

    const fireBtn = document.getElementById('touch-fire-btn');
    fireBtn.addEventListener('pointerdown', (e) => { e.stopPropagation(); audio.ensure(); mLeft = true; mJust = true; });
    const stopFire = () => { mLeft = false; };
    fireBtn.addEventListener('pointerup', stopFire);
    fireBtn.addEventListener('pointercancel', stopFire);
    fireBtn.addEventListener('pointerleave', stopFire);
    document.getElementById('touch-jump-btn').addEventListener('pointerdown', (e) => { e.stopPropagation(); audio.ensure(); qJump = true; });
    document.getElementById('touch-slide-btn').addEventListener('pointerdown', (e) => { e.stopPropagation(); audio.ensure(); qSlide = true; });
    document.getElementById('touch-reload-btn').addEventListener('pointerdown', (e) => { e.stopPropagation(); audio.ensure(); startReload(); });
    document.getElementById('touch-ads-btn').addEventListener('pointerdown', (e) => { e.stopPropagation(); audio.ensure(); adsToggled = !adsToggled; syncDeviceUi(); });
    document.getElementById('touch-cam-btn').addEventListener('pointerdown', (e) => { e.stopPropagation(); setCam(camMode === 'first' ? 'third' : 'first'); syncDeviceUi(); });

    document.getElementById('reset-btn').onclick = () => resetMatch(isPracticeTrialMode() ? activeW : null);
    document.getElementById('ro-btn').onclick = () => {
      if (gameMode === 'live1v1' || gameMode === 'live2v2') sendMpRaw({ type: 'rematch' });
      else resetMatch(isPracticeTrialMode() ? activeW : null);
    };
    document.getElementById('dock-toggle').onclick = () => {
      const p = document.getElementById('dock-panel'), b = document.getElementById('dock-toggle');
      const hide = p.style.display !== 'none'; p.style.display = hide ? 'none' : 'flex'; b.textContent = hide ? 'Show Controls (H)' : 'Hide Controls (H)';
    };
    document.querySelectorAll('[data-mode]').forEach(b => b.onclick = () => {
      const m = b.dataset.mode;
      const keep = (isPracticeTrialMode() && (m === 'range' || m === 'lab')) ? activeW : null;
      deployMode(m, keep);
    });
    const rerollBotVoteBtn = document.getElementById('reroll-bot-vote-btn');
    if (rerollBotVoteBtn) rerollBotVoteBtn.onclick = rerollSoloBotVote;
    const rangeMapSel = document.getElementById('range-map-select');
    if (rangeMapSel) {
      rangeMapSel.addEventListener('mousedown', (e) => e.stopPropagation());
      rangeMapSel.addEventListener('change', (e) => {
        const val = e.target.value;
        if (MAPS[val]) {
          rangeSelectedMapId = val;
          loadArenaMap(val);
          rangeRoot.visible = gameMode === 'range';
          pBody.pos.set(0, 0, 20); pBody.vel.set(0, 0, 0); yaw = 0; pitch = 0;
          showToast(`Map: ${MAPS[val].name}`, true);
        }
        rangeMapSel.blur();
      });
    }
    const rangeTrySel = document.getElementById('range-try-select');
    if (rangeTrySel) {
      rangeTrySel.addEventListener('mousedown', (e) => e.stopPropagation());
      rangeTrySel.addEventListener('change', (e) => {
        switchTrialWeaponLive(e.target.value);
        rangeTrySel.blur();
      });
    }
    const rangeBuyBtn = document.getElementById('range-buy-btn');
    if (rangeBuyBtn) {
      rangeBuyBtn.addEventListener('mousedown', (e) => e.stopPropagation());
      rangeBuyBtn.onclick = () => {
        buyWeapon(activeW);
        rangeBuyBtn.blur();
      };
    }
    document.querySelectorAll('[data-cam]').forEach(b => b.onclick = () => setCam(b.dataset.cam));
    document.getElementById('slot1-btn').onclick = () => switchW(loadout.primary);
    document.getElementById('slot2-btn').onclick = () => switchW(loadout.secondary);
    document.querySelectorAll('[data-anim]').forEach(b => b.onclick = () => {
      forcedAnim = b.dataset.anim || null;
      if (forcedAnim && camMode === 'first') setCam('orbit');
      if (forcedAnim === 'reload') relT = 0;
      document.querySelectorAll('[data-anim]').forEach(x => {
        x.classList.remove('active-white', 'active-amber');
        if (x === b) x.classList.add(forcedAnim ? 'active-amber' : 'active-white');
      });
    });

    enforceOwnedLoadout();
    inspectedWeapon = loadout.weapon;
    applyAllLoadout();
    applySettings();
    syncAccountUi();
    syncDeviceUi();
    populateRangeMapSelect();
    syncRangeMapUi();
    renderDuelMapVoteUi();
    connectMp();
    if (accountState.username) {
      const cs = document.getElementById('callsign-input');
      if (cs && cs.value === 'Striker') cs.value = accountState.username;
    }
    if (isSupabaseAccountConfigured) {
      const savedSess = loadAuthSession();
      if (savedSess) {
        signInUsernameAccount(savedSess.username, savedSess.passHash, true).then((res) => {
          if (res.profile) hydrateSignedInProfile(res.profile, savedSess.passHash, true);
          else if (res.error && !res.missingTable && res.error.toLowerCase().includes('invalid')) saveAuthSession(null);
        });
      }
    }
    if (!inviteConsumed) setHomeView('duel');

    // --- Main Loop ---
    const clock = new THREE.Clock();
    let hudAcc = 0, pShootLoop = 0;
    const ANIM_NAMES = { idle:'Idle', walk:'Walking', run:'Running', jump:'Jumping', reload:'Reloading', shoot:'Shooting' };

    function tick() {
      requestAnimationFrame(tick);
      const dt = Math.min(clock.getDelta(), 0.05), el = clock.elapsedTime;
      skyMat.uniforms.uTime.value = el;
      for (let i = 0; i < jumpRings.length; i++) jumpRings[i].position.y = (jumpRings[i].userData.baseY ?? 0.35) + Math.sin(el * 4 + i) * 0.12;
      for (let i = 0; i < mapAnimProps.length; i++) mapAnimProps[i].update(el, dt);

      const sp = WEAPON_SPECS[activeW], eff = computeEffStats(activeW, loadout), relDur = eff.reloadDur;

      if (screen === 'home') {
        shootPulse = Math.max(0, shootPulse - dt*8);
        const pv = forcedAnim || 'idle';
        if (pv === 'reload') relT = (relT + dt) % relDur;
        else if (pv === 'shoot') { pShootLoop -= dt; if (pShootLoop <= 0) { pShootLoop = 0.26; shootPulse = 1; } }
        pRig.root.position.set(0, 0, 20);
        pRig.root.rotation.y = Math.sin(el*0.35)*0.25 + orbitYaw*0.4;
        animateRig(pRig, {
          dt, time:el, state:pv, speed:pv==='run'?11:pv==='walk'?7:0, vy:0, fwdDir:1, strDir:0,
          grounded:pv!=='jump', sprinting:pv==='run', sliding:false, reloading:pv==='reload',
          relProg:pv==='reload'?relT/relDur:0, shoot:shootPulse, dip:0, djFlip:0, pitch:0.04, previewBounce:pv==='jump',
        });
        const dist = 3.65;
        camera.position.set(Math.sin(orbitYaw)*Math.cos(orbitPitch)*dist, Math.max(0.5, 1.18+Math.sin(orbitPitch)*dist), 20+Math.cos(orbitYaw)*Math.cos(orbitPitch)*dist);
        camera.lookAt(0, 1.08, 20);
        renderer.render(scene, camera);
        if (homeView === 'loadout' && pvRend && pvPivot) {
          if (!pvDrag) pvYaw += dt * 0.36;
          if (pvHighlight > 0) pvHighlight = Math.max(0, pvHighlight - dt * 2.8);
          if (pvRim) pvRim.intensity = 1.6 + pvHighlight * 1.8;
          pvPivot.rotation.y = pvYaw;
          pvPivot.rotation.x = pvPitch;
          pvRend.render(pvScene, pvCam);
        }
        return;
      }

      const isLiveMode = gameMode === 'live1v1' || gameMode === 'live2v2';
      if (roundState === 'round_over' && !isLiveMode) {
        roundWait -= dt; if (roundWait <= 0) { roundNo++; resetRound(); }
      }

      const canControl = roundState === 'active' && (!isLiveMode || liveAlive);
      const kt = (keys.has('ArrowLeft')?1:0)-(keys.has('ArrowRight')?1:0);
      const kl = (keys.has('ArrowUp')?1:0)-(keys.has('ArrowDown')?1:0);
      if (kt) { yaw += kt*2.4*dt; lookDX -= kt*10; }
      if (kl) { pitch = THREE.MathUtils.clamp(pitch + kl*1.8*dt, -1.42, 1.42); lookDY -= kl*8; }

      const kbFwd = (keys.has('KeyW')?1:0)-(keys.has('KeyS')?1:0);
      const kbStr = (keys.has('KeyD')?1:0)-(keys.has('KeyA')?1:0);
      const fwd = canControl ? THREE.MathUtils.clamp(kbFwd + touchMoveY, -1, 1) : 0;
      const str = canControl ? THREE.MathUtils.clamp(kbStr + touchMoveX, -1, 1) : 0;
      const aimInp = canControl && (mRight || adsToggled) && !reloading;
      const wSpr = canControl && (keys.has('ShiftLeft')||keys.has('ShiftRight')||(keys.has('ControlLeft')&&pBody.slideT<=0)||touchSprint||rivalsSettings.autoSprint) && fwd > 0.15 && !aimInp;
      stamina = (wSpr && (fwd||str)) ? Math.max(0, stamina - 18*dt) : Math.min(100, stamina + 24*dt);
      const spr = wSpr && stamina > 2;
      const adsNow = aimInp && !spr;
      const adsDamp = 1 - Math.exp(-(10.5 * eff.adsSpdMult) * dt);
      adsBlend = THREE.MathUtils.lerp(adsBlend, adsNow ? 1 : 0, adsDamp);

      const wantsFocus = adsNow && (keys.has('ShiftLeft') || keys.has('ShiftRight'));
      if (focusStam <= 0) focusExhausted = true;
      else if (focusStam >= 18) focusExhausted = false;
      isFocusAim = wantsFocus && !focusExhausted && adsBlend > 0.35;
      focusStam = isFocusAim ? Math.max(0, focusStam - 28 * dt) : Math.min(100, focusStam + 34 * dt);

      const pr = stepPhys(pBody, { fwd, str, yaw, sprint:spr, ads:adsNow, jump:qJump&&canControl, slide:qSlide&&canControl, spdMult:eff.moveMult }, dt);
      qJump = false; qSlide = false;
      if (pr.jumped) audio.jump(false);
      if (pr.landed) { landDip = Math.max(landDip, pBody.landInt); landCamDip = Math.max(landCamDip, pBody.landInt); audio.land(); }

      const spd = Math.hypot(pBody.vel.x, pBody.vel.z);
      if (pBody.grounded && spd > 1.2 && pBody.slideT <= 0) {
        pBody.stepAcc += spd*dt; if (pBody.stepAcc >= (spr ? 2.45 : 2.05)) { pBody.stepAcc = 0; audio.step(spr); }
      }

      if (fireCd > 0) fireCd -= dt;
      shootPulse = Math.max(0, shootPulse - dt*8); landDip = Math.max(0, landDip - dt*5.2); landCamDip = Math.max(0, landCamDip - dt*6.5); dynSpread = Math.max(0, dynSpread - dt*0.14);
      const rd = 1 - Math.exp(-13*dt); recPitch = THREE.MathUtils.lerp(recPitch, 0, rd); recYaw = THREE.MathUtils.lerp(recYaw, 0, rd);

      if (reloading) {
        relT += dt; const p = relT/relDur;
        if (p>0.12 && relStage<1) { relStage=1; audio.reload(1); }
        else if (p>0.55 && relStage<2) { relStage=2; audio.reload(2); }
        else if (p>0.82 && relStage<3) { relStage=3; audio.reload(3); }
        if (relT >= relDur) {
          const st = inv[activeW], load = Math.min(effMag(activeW) - st.mag, st.res);
          st.mag += load; st.res -= load; reloading = false; relT = 0;
        }
      }

      for (const hk of Object.keys(ALIEN_HEAT_CFG)) {
        const hc = ALIEN_HEAT_CFG[hk];
        if (alienHeatHold[hk] > 0) alienHeatHold[hk] = Math.max(0, alienHeatHold[hk] - dt);
        else if (alienHeat[hk] > 0) {
          const rate = alienOverheated[hk] ? hc.overheatCoolRate : hc.coolRate;
          alienHeat[hk] = Math.max(0, alienHeat[hk] - rate * dt);
          if (alienOverheated[hk] && alienHeat[hk] <= 0) {
            alienOverheated[hk] = false;
            if (hk === activeW) audio.overheat(true);
          }
        }
      }
      if (screen === 'playing' && ALIEN_MATS) {
        const hv = (alienHeat[activeW] || 0) / 100;
        if (ALIEN_HEAT_CFG[activeW] && (alienOverheated[activeW] || hv > 0.5)) {
          const tHeat = alienOverheated[activeW] ? 1 : Math.min(1, (hv - 0.5) / 0.5);
          ALIEN_MATS.glow.color.setHex(0x39ff9a).lerp(new THREE.Color(tHeat > 0.55 ? 0xff4d4d : 0xfbbf24), tHeat);
          ALIEN_MATS.glowSolid.color.setHex(0x8dffc2).lerp(new THREE.Color(tHeat > 0.55 ? 0xff9f68 : 0xfef08a), tHeat);
          ALIEN_MATS.crystal.emissive.setHex(0x00d977).lerp(new THREE.Color(tHeat > 0.55 ? 0xff3b30 : 0xf59e0b), tHeat);
        } else {
          resetAlienThermalGlow();
        }
      }

      const canF = camMode !== 'orbit' && (!isLiveMode || liveAlive);
      const wantsF = roundState === 'active' && canF && (sp.fireMode === 'auto' ? mLeft : mJust);
      const wasJust = mJust;
      mJust = false;
      if (wantsF && alienOverheated[activeW]) {
        if (wasJust && !reloading) audio.overheat(false);
      } else if (wantsF && !reloading && fireCd <= 0 && burstRem === 0) {
        if (sp.fireMode === 'burst') {
          if (inv[activeW].mag <= 0) startReload();
          else { fireCd = 60 / eff.rpm; burstRem = Math.min(sp.burstCount || 3, inv[activeW].mag); burstT = 0; }
        } else {
          fireCd = 60 / eff.rpm;
          fireSingleShot();
        }
      }
      if (burstRem > 0 && !reloading && !alienOverheated[activeW] && roundState === 'active') {
        burstT -= dt;
        if (burstT <= 0) {
          burstRem--; burstT = eff.burstInt;
          fireSingleShot();
          if (inv[activeW].mag <= 0) burstRem = 0;
        }
      }
      if (hitT > 0) { hitT -= dt; if (hitT <= 0) { hitType = 'none'; hitKill = false; } }
      if (dmgFlash > 0) dmgFlash = Math.max(0, dmgFlash - dt * 2.8);
      if (rDmgFlash > 0) rDmgFlash = Math.max(0, rDmgFlash - dt * 4.2);
      if (rHitT > 0) rHitT = Math.max(0, rHitT - dt);
      dmgRoll = THREE.MathUtils.lerp(dmgRoll, 0, 1 - Math.exp(-16 * dt));

      let pAnim = 'idle';
      if (forcedAnim) {
        pAnim = forcedAnim;
        if (forcedAnim === 'reload') relT = (relT + dt) % relDur;
        else if (forcedAnim === 'shoot') { pShootLoop -= dt; if (pShootLoop <= 0) { pShootLoop = 0.24; shootPulse = 1; flashT = eff.sup?0.026:0.055; } }
      } else if (reloading) pAnim = 'reload';
      else if (!pBody.grounded) pAnim = 'jump';
      else if (shootPulse > 0.35) pAnim = 'shoot';
      else if (spd > 0.6) pAnim = spr ? 'run' : 'walk';

      pRig.root.position.copy(pBody.pos); pRig.root.rotation.y = yaw + Math.PI;
      const relP = (reloading || forcedAnim === 'reload') ? THREE.MathUtils.clamp(relT/relDur, 0, 1) : 0;
      animateRig(pRig, {
        dt, time:el, state:pAnim, speed: forcedAnim==='run'?11.4:forcedAnim==='walk'?7.4:spd, vy:pBody.vel.y,
        fwdDir: forcedAnim?1:fwd, strDir: forcedAnim?0:str, grounded: forcedAnim==='jump'?false:pBody.grounded,
        sprinting: forcedAnim==='run'||spr, sliding: pBody.slideT>0, reloading: reloading||forcedAnim==='reload',
        relProg: relP, shoot: shootPulse, dip: landDip, djFlip: 0, pitch, previewBounce: forcedAnim==='jump',
      });

      const op = OPTICS[loadout.optic], br = BARRELS[loadout.barrel], skObj = STOCKS[loadout.stock];
      const hipFov = rivalsSettings.fov + THREE.MathUtils.clamp(spd/PHYS.SPRINT, 0, 1.3)*7.5 + (pBody.slideT>0?4.5:0);
      const focusFovSc = isFocusAim ? 0.86 : 1.0;
      const thirdAdsFov = Math.max(44, eff.adsFov + 8) * (isFocusAim ? 0.9 : 1.0);
      const tFov = camMode === 'first'
        ? THREE.MathUtils.lerp(hipFov, eff.adsFov * focusFovSc, adsBlend)
        : (camMode === 'third' ? THREE.MathUtils.lerp(hipFov, thirdAdsFov, adsBlend * 0.7) : hipFov);
      if (Math.abs(camera.fov - tFov) > 0.04) { camera.fov = tFov; camera.updateProjectionMatrix(); }
      const isSl = pBody.slideT > 0;
      smoothEye = THREE.MathUtils.lerp(smoothEye, isSl ? PHYS.SLIDE_EYE : PHYS.EYE - landCamDip*0.16, 1-Math.exp(-18*dt));
      smoothRoll = THREE.MathUtils.lerp(smoothRoll, -str*0.024 + (isSl?0.055:0) + THREE.MathUtils.clamp(lookDX*0.00045,-0.02,0.02), 1-Math.exp(-12*dt));
      if (pBody.grounded && spd > 0.6 && !isSl) bobPh += dt*(spr?13:8.4);
      const bAmp = pBody.grounded && !isSl ? Math.min(spd/10, 1.1)*THREE.MathUtils.lerp(0.032,0.003,adsBlend)*(isFocusAim?0.25:1.0) : 0;

      const usesScopeOverlay = activeW === 'sniper' || activeW === 'gauss' || loadout.optic === 'precision';
      const adsSc = usesScopeOverlay && adsBlend >= 0.72 && camMode === 'first' && !reloading;

      if (camMode === 'first') {
        const rx = Math.cos(yaw), rz = -Math.sin(yaw), bx = Math.cos(bobPh)*bAmp*0.35, by = Math.sin(bobPh*2)*bAmp*0.5;
        camera.position.set(pBody.pos.x + rx*bx, pBody.pos.y + smoothEye + by, pBody.pos.z + rz*bx);
        const sSw = adsSc ? (isFocusAim ? 0.12 : 1.0) : 0;
        euler.set(pitch + recPitch + Math.sin(el*1.9)*0.0028*sSw - landCamDip*0.035, yaw + recYaw + Math.cos(el*1.3)*0.0022*sSw, smoothRoll + dmgRoll, 'YXZ');
        camera.quaternion.setFromEuler(euler);
      } else if (camMode === 'third') {
        const cDist = THREE.MathUtils.lerp(3.7, 2.25, adsBlend);
        const sy = Math.sin(yaw), cy = Math.cos(yaw), rx = cy*THREE.MathUtils.lerp(0.68,0.56,adsBlend), rz = -sy*THREE.MathUtils.lerp(0.68,0.56,adsBlend);
        const anc = vA.set(pBody.pos.x, pBody.pos.y + 1.48, pBody.pos.z);
        const des = vB.set(anc.x + sy*cDist*Math.cos(pitch*0.55) + rx, Math.max(0.45, anc.y + 0.35 - Math.sin(pitch)*1.65), anc.z + cy*cDist*Math.cos(pitch*0.55) + rz);
        const dVec = vC.copy(des).sub(anc), ml = dVec.length();
        if (ml > 0.1) { dVec.divideScalar(ml); ray.set(anc, dVec); ray.far = ml; const ch = ray.intersectObjects(worldMeshes, false); if (ch.length>0) des.copy(anc).addScaledVector(dVec, Math.max(0.7, ch[0].distance - 0.25)); }
        thirdCam.lerp(des, 1-Math.exp(-16*dt)); camera.position.copy(thirdCam);
        camera.lookAt(anc.x - sy*8 + rx*0.35, anc.y + Math.sin(pitch)*5.2, anc.z - cy*8 + rz*0.35);
      } else {
        camera.position.set(pBody.pos.x + Math.sin(orbitYaw)*Math.cos(orbitPitch)*3.5, Math.max(0.35, pBody.pos.y+1.1+Math.sin(orbitPitch)*3.5), pBody.pos.z + Math.cos(orbitYaw)*Math.cos(orbitPitch)*3.5);
        camera.lookAt(pBody.pos.x, pBody.pos.y + 1.05, pBody.pos.z);
      }

      if (adsBlend > 0.2 && camMode !== 'orbit') {
        aimTgtScratch.length = 0;
        for (let i=0; i<worldMeshes.length; i++) aimTgtScratch.push(worldMeshes[i]);
        if (gameMode === 'duel' && rHp > 0) for (let i=0; i<rRig.hitMeshes.length; i++) aimTgtScratch.push(rRig.hitMeshes[i]);
        else if (isLiveMode) {
          for (const actor of remoteActors.values()) {
            if (actor.alive && actor.team !== localTeam) for (let i=0; i<actor.rig.hitMeshes.length; i++) aimTgtScratch.push(actor.rig.hitMeshes[i]);
          }
        }
        else if (gameMode === 'range') for (let i=0; i<rangeTargets.length; i++) { const t=rangeTargets[i]; if (t.hp>0) for (let j=0;j<t.hitMeshes.length;j++) aimTgtScratch.push(t.hitMeshes[j]); }
        const aDir = vA.set(0,0,-1).applyQuaternion(camera.quaternion).normalize();
        ray.set(camera.position, aDir); ray.far = 260;
        const aHits = ray.intersectObjects(aimTgtScratch, false);
        if (aHits.length > 0) { aimDistM = Math.round(aHits[0].distance); aimOnTgt = Boolean(aHits[0].object.userData.hitboxType); }
        else { aimDistM = null; aimOnTgt = false; }
      } else { aimDistM = null; aimOnTgt = false; }

      let spectatedActor = null;
      if (isLiveMode && !liveAlive && roundState === 'active') {
        for (const actor of remoteActors.values()) { if (actor.alive && actor.team === localTeam) { spectatedActor = actor; break; } }
        if (!spectatedActor) for (const actor of remoteActors.values()) { if (actor.alive) { spectatedActor = actor; break; } }
        if (spectatedActor) {
          spectatingName = spectatedActor.name;
          const sY = spectatedActor.currentYaw;
          const anc = vA.set(spectatedActor.currentPos.x, spectatedActor.currentPos.y + 1.5, spectatedActor.currentPos.z);
          const cg = vB.set(anc.x + Math.sin(sY)*3.8, anc.y + 0.9, anc.z + Math.cos(sY)*3.8);
          camera.position.lerp(cg, 1 - Math.exp(-10*dt));
          camera.lookAt(anc.x - Math.sin(sY)*6, anc.y, anc.z - Math.cos(sY)*6);
        }
      } else spectatingName = null;

      vmRoot.visible = camMode === 'first' && !adsSc && (!isLiveMode || liveAlive);
      pRig.root.visible = camMode !== 'first' && (!isLiveMode || liveAlive);

      const vm = vmWeapons[activeW], vmD = 1-Math.exp(-16*dt), swD = 1-Math.exp(-11*dt);
      const focusStab = isFocusAim ? 0.28 : 1.0;
      const sc = THREE.MathUtils.lerp(1, 0.16, adsBlend) * focusStab;
      swayX = THREE.MathUtils.lerp(swayX, THREE.MathUtils.clamp(-lookDX*0.0022,-0.045,0.045)*sc, swD);
      swayY = THREE.MathUtils.lerp(swayY, THREE.MathUtils.clamp(lookDY*0.0022,-0.045,0.045)*sc, swD);
      airLag = THREE.MathUtils.lerp(airLag, !pBody.grounded ? THREE.MathUtils.clamp(-pBody.vel.y*0.0045,-0.055,0.055)*THREE.MathUtils.lerp(1,0.35,adsBlend) : 0, swD);
      const vSp = forcedAnim==='run'?11.4:forcedAnim==='walk'?7.4:spd, vSpr = forcedAnim==='run'||spr, vAir = forcedAnim==='jump'||!pBody.grounded, vRel = forcedAnim==='reload'||reloading;
      if (vSp > 0.35 && !vAir && !isSl) vmWalk += dt*(vSpr?13:8.4);
      const bs = (vSp>0.35 && !vAir && !isSl) ? Math.min(vSp/8,1.2)*THREE.MathUtils.lerp(1,0.14,adsBlend)*focusStab : 0;
      const adsOn = adsNow && !vSpr && !vRel;
      if (adsOn && aimOnTgt) { vmRetDot.color.setHex(0x34d399); vmRetHolo.color.setHex(0xfbbf24); vmFiber.color.setHex(0xfbbf24); }
      else { vmRetDot.color.setHex(0xff3b30); vmRetHolo.color.setHex(0x38bdf8); vmFiber.color.setHex(0x34d399); }
      const kRotSc = THREE.MathUtils.lerp(1, 0.42, adsBlend) * (isFocusAim ? 0.78 : 1.0);
      const kZSc = THREE.MathUtils.lerp(1, 0.65, adsBlend);
      let tx = THREE.MathUtils.lerp(vm.hipPos.x, vm.adsPos.x, adsBlend) + Math.cos(vmWalk*0.5)*0.016*bs + swayX;
      let ty = THREE.MathUtils.lerp(vm.hipPos.y, vm.adsPos.y, adsBlend) - Math.abs(Math.sin(vmWalk))*0.02*bs + Math.sin(el*2)*0.0025*THREE.MathUtils.lerp(1,0.16,adsBlend)*focusStab + swayY + airLag - landDip*0.055;
      let tz = THREE.MathUtils.lerp(vm.hipPos.z, vm.adsPos.z, adsBlend) + shootPulse*0.095*kZSc;
      let rx = THREE.MathUtils.lerp(vm.hipRot.x, 0, adsBlend) + shootPulse*0.14*kRotSc + swayY*1.1;
      let ry = THREE.MathUtils.lerp(vm.hipRot.y, 0, adsBlend) - swayX*1.2;
      let rz = THREE.MathUtils.lerp(vm.hipRot.z, 0, adsBlend) - str*THREE.MathUtils.lerp(0.065,0.018,adsBlend) - swayX*0.9;
      if (vSpr && !vRel && !adsNow) { tx -= 0.065; ty -= 0.045; rx -= 0.12; ry += 0.44; rz += 0.24 + Math.cos(vmWalk*0.5)*0.05; }
      if (isSl && !adsOn) { ty -= 0.03; rz += 0.2; ry += 0.14; }
      vm.mag.position.y = vm.restMagY ?? 0;
      vm.mag.position.x = vm.restMagX ?? 0;
      vm.blt.position.z = vm.restBltZ ?? 0;
      if (vm.rotor && shootPulse > 0.02) vm.rotor.rotation.y += dt * 28 * shootPulse;
      _rHandLoc.copy(vm.rh); _lHandLoc.copy(vm.lh);
      if (vRel) {
        rz += 0.44; ry += 0.26; rx += 0.15; ty -= 0.04;
        const sideMag = activeW === 'revolver' || activeW === 'p90' || activeW === 'flak_pistol';
        if (relP < 0.35) { const t1=relP/0.35; if (sideMag){vm.mag.position.x-=t1*0.045;vm.mag.position.y-=t1*0.025;} else vm.mag.position.y -= t1*0.32; _lHandLoc.y -= 0.16*t1; _lHandLoc.z += 0.18*t1; }
        else if (relP < 0.7) { const t2=(relP-0.35)/0.35; if (sideMag){vm.mag.position.x-=(1-t2)*0.045;vm.mag.position.y-=(1-t2)*0.025;} else vm.mag.position.y -= (1-t2)*0.32; _lHandLoc.y -= 0.16*(1-t2); _lHandLoc.z += 0.18*(1-t2); }
        else { const rk=Math.sin(((relP-0.7)/0.3)*Math.PI); vm.blt.position.z += rk*0.085; _lHandLoc.y += 0.055*rk; _lHandLoc.z += 0.14*rk; }
      } else if (shootPulse > 0.05 && sp.fireMode !== 'pump' && sp.fireMode !== 'bolt') {
        vm.blt.position.z += shootPulse * 0.055;
      }
      smoothVmPos.lerp(vA.set(tx,ty,tz), vmD);
      smoothVmRot.x = THREE.MathUtils.lerp(smoothVmRot.x, rx, vmD); smoothVmRot.y = THREE.MathUtils.lerp(smoothVmRot.y, ry, vmD); smoothVmRot.z = THREE.MathUtils.lerp(smoothVmRot.z, rz, vmD);
      gunC.position.copy(smoothVmPos); gunC.rotation.copy(smoothVmRot);

      _gunQuat.setFromEuler(smoothVmRot);
      _rHandR.copy(_rHandLoc).applyQuaternion(_gunQuat).add(smoothVmPos);
      _lHandR.copy(_lHandLoc).applyQuaternion(_gunQuat).add(smoothVmPos);
      rGlove.position.copy(_rHandR); rGlove.quaternion.copy(_gunQuat);
      lGlove.position.copy(_lHandR); lGlove.quaternion.copy(_gunQuat);
      _rElbR.set(THREE.MathUtils.lerp(_rHandR.x,_rShoulder.x,0.55)+0.08, Math.min(_rHandR.y,_rShoulder.y)-0.06, THREE.MathUtils.lerp(_rHandR.z,_rShoulder.z,0.55));
      _lElbR.set(THREE.MathUtils.lerp(_lHandR.x,_lShoulder.x,0.55)-0.09, Math.min(_lHandR.y,_lShoulder.y)-0.07, THREE.MathUtils.lerp(_lHandR.z,_lShoulder.z,0.55));
      placeLimb(rFore, _rHandR, _rElbR); placeLimb(rUpper, _rElbR, _rShoulder);
      placeLimb(lFore, _lHandR, _lElbR); placeLimb(lUpper, _lElbR, _lShoulder);

      if (flashT > 0) { flashT -= dt; muzzleFlash.visible = true; flashMat.opacity = THREE.MathUtils.clamp(flashT/0.055,0,1); muzzleLight.intensity = 3.2*flashMat.opacity; }
      else { muzzleFlash.visible = false; muzzleLight.intensity = 0; }
      lookDX *= 0.25; lookDY *= 0.25;

      if (gameMode === 'duel' && rHp > 0) {
        const diff = BOT_DIFFS[botDifficulty] || BOT_DIFFS.medium;
        const rSp = WEAPON_SPECS[rLoadout.weapon] || WEAPON_SPECS.rifle;
        rRig.root.visible = true; rShoot = Math.max(0, rShoot - dt*7.5); rDip = Math.max(0, rDip - dt*5.2);
        if (rCd > 0) rCd -= dt;
        const dx = pBody.pos.x - rBody.pos.x, dz = pBody.pos.z - rBody.pos.z, dist = Math.hypot(dx, dz) || 1, aY = Math.atan2(-dx, -dz);
        rStT -= dt; if (rStT <= 0) { rStT = diff.strafeMin + Math.random()*diff.strafeSpan; rStrafe = Math.random()>0.5?1:-1; }
        rJpT -= dt; let bj = false; if (rJpT <= 0) { rJpT = diff.jumpMin + Math.random()*diff.jumpSpan; bj = true; }
        rSlideT -= dt; let bSlide = false;
        if (diff.slideChance > 0 && rSlideT <= 0) {
          rSlideT = 2.0 + Math.random()*2.2;
          if (dist < 22 && Math.random() < diff.slideChance) bSlide = true;
        }
        const isCloseWep = rSp.catGroup === 'Shotgun' || rSp.catGroup === 'SMG';
        const isLongWep = rSp.id === 'sniper' || rSp.id === 'dmr';
        const prefFar = isCloseWep ? 10 : isLongWep ? 24 : 16;
        const prefNear = isCloseWep ? 5 : isLongWep ? 14 : 8;
        const fMv = dist > prefFar ? 1 : dist < prefNear ? -0.6 : 0.15;
        const bp = stepPhys(rBody, {
          fwd: roundState==='active' ? fMv : 0,
          str: roundState==='active' ? rStrafe * diff.strafeAmp : 0,
          yaw: aY, sprint: dist > prefFar + 3, ads: false, jump: bj && roundState==='active', slide: bSlide && roundState==='active',
          spdMult: diff.speedMult * (rSp.moveMult || 1),
        }, dt);
        if (bp.landed) rDip = Math.max(rDip, rBody.landInt);
        if (rRel > 0) { rRel -= dt; if (rRel <= 0) rAmmo = rSp.magSize; }
        else if (roundState === 'active' && rCd <= 0 && dist < Math.min(54, rSp.range || 54)) {
          const eo = vA.set(rBody.pos.x, rBody.pos.y+1.48, rBody.pos.z), pt = vB.set(pBody.pos.x, pBody.pos.y+1.25, pBody.pos.z), dr = pt.clone().sub(eo).normalize();
          ray.set(eo, dr); ray.far = dist;
          if (ray.intersectObjects(worldMeshes, false).length === 0) {
            rAmmo--;
            const baseCd = 60 / Math.max(40, rSp.rpm);
            rCd = Math.max(0.09, baseCd * diff.fireDelayMult) + Math.random() * (botDifficulty === 'easy' ? 0.16 : 0.06);
            rShoot = 1;
            audio.shoot(rLoadout.weapon, true);
            rRig.muzzlePoint.getWorldPosition(vC);
            const pCount = rSp.pellets || 1;
            const totalSpread = diff.spread + (pCount > 1 ? rSp.baseSpread * 0.75 : (rSp.baseSpread || 0.008) * 1.4);
            let totalDmg = 0, anyHs = false;
            for (let pi = 0; pi < pCount; pi++) {
              const sd = dr.clone();
              sd.x += (Math.random()-0.5)*totalSpread; sd.y += (Math.random()-0.5)*totalSpread; sd.z += (Math.random()-0.5)*totalSpread; sd.normalize();
              spawnTracer(vC, vC.clone().addScaledVector(sd, Math.min(dist + 2, rSp.range || 60)), rSp.tracerColor || 0xf97316);
              if (Math.abs(sd.dot(dr)) > (pCount > 1 ? 0.994 : 0.9962) && Math.random() < diff.hitScale) {
                const fT = THREE.MathUtils.clamp((dist - (rSp.falloffStart || 25)) / Math.max(1, (rSp.falloffEnd || 60) - (rSp.falloffStart || 25)), 0, 1);
                const fM = THREE.MathUtils.lerp(1.0, rSp.minFalloff || 0.65, fT);
                const isHs = Math.random() < diff.hsChance;
                const rpmScale = rSp.rpm > 850 ? 0.64 : (rSp.id === 'sniper' ? 0.62 : 0.72);
                const perHit = Math.max(pCount > 1 ? 2 : 5, Math.round(rSp.damage * rpmScale * fM * diff.dmgScale * (isHs ? 1.45 : 1)));
                totalDmg += perHit;
                if (isHs) anyHs = true;
              }
            }
            if (totalDmg > 0) damagePlayer(totalDmg, rBody.pos, anyHs, rSp.name);
            if (rAmmo <= 0) {
              if (botDifficulty === 'hard' && rLoadout.weapon === rLoadout.primary && dist < 18 && Math.random() < 0.65) {
                rLoadout.weapon = rLoadout.secondary;
                rRig.applyLoadout(rLoadout);
                rAmmo = WEAPON_SPECS[rLoadout.weapon].magSize;
                rCd = 0.28;
              } else {
                rRelDur = rSp.reloadDur || 1.75;
                rRel = rRelDur;
              }
            }
          }
        }
        const bSp = Math.hypot(rBody.vel.x, rBody.vel.z);
        rRig.root.position.copy(rBody.pos); rRig.root.rotation.y = aY + Math.PI;
        const rFl = rHitT / 0.16;
        rRig.setHitFlash(rFl, rHitHead);
        animateRig(rRig, {
          dt, time:el, state:rRel>0?'reload':!rBody.grounded?'jump':rShoot>0.35?'shoot':bSp>0.6?(dist>prefFar+3?'run':'walk'):'idle',
          speed:bSp, vy:rBody.vel.y, fwdDir:fMv, strDir:rStrafe*diff.strafeAmp, grounded:rBody.grounded, sprinting:dist>prefFar+3, sliding:rBody.slideT>0,
          reloading:rRel>0, relProg:rRel>0?1-rRel/Math.max(0.2, rRelDur):0, shoot:rShoot, dip:rDip, djFlip:0, pitch:Math.atan2(pBody.pos.y-rBody.pos.y, dist),
          hitFlinch:rFl,
        });
      } else if (isLiveMode) {
        const pLerp = 1 - Math.exp(-16 * dt);
        const wW = wrap.clientWidth || window.innerWidth, wH = wrap.clientHeight || window.innerHeight;
        const mRoot = document.getElementById('remote-markers');
        for (const actor of remoteActors.values()) {
          actor.rig.root.visible = actor.alive;
          let mk = markerEls.get(actor.id);
          if (!actor.alive) { if (mk) mk.style.display = 'none'; continue; }
          actor.currentPos.lerp(actor.targetPos, pLerp);
          let dy = actor.targetYaw - actor.currentYaw;
          while (dy > Math.PI) dy -= Math.PI * 2;
          while (dy < -Math.PI) dy += Math.PI * 2;
          actor.currentYaw += dy * pLerp;
          actor.shootPulse = Math.max(0, actor.shootPulse - dt * 7.5);
          actor.hitFlashTimer = Math.max(0, actor.hitFlashTimer - dt);
          const fl = actor.hitFlashTimer / 0.16;
          actor.rig.setHitFlash(fl, actor.hitIsHead);
          actor.rig.root.position.copy(actor.currentPos);
          actor.rig.root.rotation.y = actor.currentYaw + Math.PI;
          const aSpd = Math.hypot(actor.vx, actor.vz);
          animateRig(actor.rig, {
            dt, time: el, state: actor.animState, speed: aSpd, vy: actor.vy, fwdDir: aSpd > 0.4 ? 1 : 0, strDir: 0,
            grounded: actor.grounded, sprinting: actor.sprinting, sliding: actor.sliding, reloading: actor.reloading,
            relProg: actor.reloadProgress, shoot: actor.shootPulse, dip: 0, djFlip: 0, pitch: actor.targetPitch, hitFlinch: fl,
          });
          const hw = vA.set(actor.currentPos.x, actor.currentPos.y + 2.15, actor.currentPos.z);
          const dM = Math.round(hw.distanceTo(camera.position));
          const prj = hw.project(camera);
          const vis = prj.z < 1 && Math.abs(prj.x) <= 0.98 && Math.abs(prj.y) <= 0.98;
          if (!mk) {
            mk = document.createElement('div');
            mk.className = 'remote-marker';
            const tag = document.createElement('div');
            tag.className = 'rm-tag';
            const bar = document.createElement('div');
            bar.style.cssText = 'width:52px;height:4px;border-radius:2px;background:rgba(15,23,42,0.9);overflow:hidden;';
            const fill = document.createElement('div');
            fill.style.height = '100%';
            bar.appendChild(fill);
            mk.append(tag, bar);
            mRoot.appendChild(mk);
            markerEls.set(actor.id, mk);
          }
          if (vis) {
            const isAlly = actor.team === localTeam;
            mk.style.display = 'flex';
            mk.style.left = ((prj.x + 1) * 0.5 * wW) + 'px';
            mk.style.top = ((-prj.y + 1) * 0.5 * wH) + 'px';
            const tag = mk.firstChild;
            tag.className = `rm-tag ${isAlly ? 'ally' : 'enemy'}`;
            tag.textContent = `${actor.name} · ${dM}m`;
            const fill = mk.lastChild.firstChild;
            fill.style.width = `${Math.max(0, Math.min(100, (actor.hp / Math.max(1, actor.maxHp)) * 100))}%`;
            fill.style.background = isAlly ? '#38bdf8' : '#f97316';
          } else mk.style.display = 'none';
        }
        sendMpState(false, spr);
      } else if (gameMode === 'range') {
        rangeTargets.forEach(t => {
          if (t.hp <= 0) {
            t.respawn -= dt;
            if (t.respawn <= 0) {
              t.hp = 100; t.hitFlash = 0; t.group.rotation.x = 0;
              t.chestMat.emissive.setHex(0x000000); t.chestMat.emissiveIntensity = 0;
              t.headMat.emissive.setHex(0xea580c); t.headMat.emissiveIntensity = 0.35;
              t.group.visible = true;
            }
          } else {
            if (t.hitFlash > 0) {
              t.hitFlash = Math.max(0, t.hitFlash - dt);
              const f = t.hitFlash / 0.16;
              t.group.rotation.x = -f * 0.18;
              t.chestMat.emissive.setHex(0xffffff); t.chestMat.emissiveIntensity = f * 1.4;
              t.headMat.emissive.setHex(0xfbbf24); t.headMat.emissiveIntensity = 0.35 + f * 1.5;
            } else {
              t.group.rotation.x = 0;
              t.chestMat.emissive.setHex(0x000000); t.chestMat.emissiveIntensity = 0;
              t.headMat.emissive.setHex(0xea580c); t.headMat.emissiveIntensity = 0.35;
            }
            if (t.moveSpan > 0) t.group.position.x = t.baseX + Math.sin(el*t.speed)*t.moveSpan;
          }
        });
      }

      for (let i=tracers.length-1;i>=0;i--) { const t=tracers[i]; t.life-=dt; if (t.life<=0) { scene.remove(t.m); t.m.material.dispose(); tracers.splice(i,1); } else t.m.material.opacity=t.life/(t.maxLife||0.085); }
      for (let i=sparks.length-1;i>=0;i--) { const s=sparks[i]; s.life-=dt; if (s.life<=0) { scene.remove(s.m); s.m.material.dispose(); sparks.splice(i,1); } else { s.vel.y-=18*dt; s.m.position.addScaledVector(s.vel,dt); s.m.scale.setScalar(Math.max(0.1,s.life*2.5)); } }

      hudAcc += dt;
      if (hudAcc >= 0.05) {
        hudAcc = 0;
        document.getElementById('state-label').textContent = ANIM_NAMES[pAnim];
        document.getElementById('p-score').textContent = pScore; document.getElementById('r-score').textContent = rScore;
        const dDiff = BOT_DIFFS[botDifficulty]?.label || 'Medium';
        const rWShort = WEAPON_SPECS[rLoadout.weapon]?.shortLabel || 'AR';
        document.getElementById('round-label').textContent = `R${roundNo} · First to 3 · ${dDiff} (${rWShort})`;
        document.getElementById('rival-hp-bar').style.width = Math.max(0, Math.min(100, (rHp / Math.max(1, rMaxHp)) * 100)) + '%';
        document.getElementById('rival-hp-bar').style.background = rDmgFlash > 0.08 ? '#fcd34d' : '#f97316';
        document.getElementById('rival-hp-track').style.boxShadow = rDmgFlash > 0.08 ? '0 0 10px rgba(251,191,36,0.9)' : 'none';
        document.getElementById('hp-val').textContent = hp; document.getElementById('hp-bar').style.width = ((hp / maxHp) * 100) + '%';
        const am = document.getElementById('aim-mode-val');
        am.textContent = isFocusAim ? 'FOCUS' : (adsNow ? 'ADS' : (spr ? 'Sprint' : 'Ready'));
        am.style.color = isFocusAim ? '#34d399' : (adsNow ? '#7dd3fc' : '#cbd5e1');
        document.getElementById('stam-bar').style.width = stamina + '%';
        document.getElementById('speed-val').textContent = spd.toFixed(1) + ' m/s';
        document.getElementById('stance-val').textContent = pBody.slideT>0 ? 'Sliding' : (pBody.grounded ? (spr?'Sprint':'Grounded') : 'Airborne');
        document.getElementById('w-name').textContent = sp.name; document.getElementById('w-cat').textContent = `${op.name} · ${br.name} · ${skObj.name}`;
        document.getElementById('ammo-mag').textContent = inv[activeW].mag; document.getElementById('ammo-res').textContent = '/ ' + inv[activeW].res;
        document.getElementById('slot1-ammo').textContent = `${inv[loadout.primary].mag}/${inv[loadout.primary].res}`;
        document.getElementById('slot2-ammo').textContent = `${inv[loadout.secondary].mag}/${inv[loadout.secondary].res}`;
        document.getElementById('slot1-btn').classList.toggle('active-orange', activeW === loadout.primary);
        document.getElementById('slot2-btn').classList.toggle('active-orange', activeW === loadout.secondary);
        const hWrap = document.getElementById('heat-wrap');
        const hWarn = document.getElementById('overheat-warn');
        if (ALIEN_HEAT_CFG[activeW]) {
          const hv = Math.round(alienHeat[activeW] || 0);
          const isOv = Boolean(alienOverheated[activeW]);
          const hCol = isOv ? '#ef4444' : hv >= 65 ? '#fbbf24' : '#39ff9a';
          if (hWrap) {
            hWrap.style.display = 'block';
            document.getElementById('heat-lbl').textContent = isOv ? 'OVERHEATED · COOLING' : 'CORE HEAT';
            document.getElementById('heat-lbl').style.color = isOv ? '#fca5a5' : (hv >= 65 ? '#fde68a' : '#6ee7b7');
            document.getElementById('heat-pct').textContent = hv + '%';
            document.getElementById('heat-pct').style.color = hCol;
            const hb = document.getElementById('heat-bar-fill');
            hb.style.width = hv + '%'; hb.style.background = hCol;
          }
          if (hWarn) {
            if (isOv || (hv >= 70 && camMode !== 'orbit')) {
              hWarn.style.display = 'block';
              hWarn.textContent = isOv ? `OVERHEATED · COOLING (${hv}%)` : `HIGH HEAT (${hv}%)`;
              hWarn.style.color = isOv ? '#fca5a5' : '#fde68a';
              hWarn.style.borderColor = isOv ? 'rgba(239,68,68,0.7)' : 'rgba(251,191,36,0.6)';
            } else hWarn.style.display = 'none';
          }
        } else {
          if (hWrap) hWrap.style.display = 'none';
          if (hWarn) hWarn.style.display = 'none';
        }

        document.getElementById('sniper-scope').style.display = adsSc ? 'flex' : 'none';
        if (adsSc) {
          document.getElementById('scope-ring').style.borderColor = isFocusAim ? 'rgba(52, 211, 153, 0.85)' : 'rgba(56, 189, 248, 0.78)';
          const sDot = document.getElementById('scope-dot');
          sDot.style.background = aimOnTgt ? '#34d399' : (isFocusAim ? '#fcd34d' : '#f97316');
          sDot.style.boxShadow = aimOnTgt ? '0 0 10px #34d399' : (isFocusAim ? '0 0 8px #fcd34d' : '0 0 8px #f97316');
          document.getElementById('scope-zoom').textContent = `${(isFocusAim ? eff.adsZoom * 1.16 : eff.adsZoom).toFixed(1)}×`;
          const sFocusLbl = document.getElementById('scope-focus-lbl');
          sFocusLbl.textContent = isFocusAim ? 'FOCUS STEADY' : 'SHIFT: FOCUS';
          sFocusLbl.style.color = isFocusAim ? '#6ee7b7' : '#cbd5e1';
          const sDist = document.getElementById('scope-dist');
          sDist.textContent = (aimDistM !== null ? `${aimDistM}m` : '--m') + (aimOnTgt ? ' · TARGET' : '');
          sDist.style.color = aimOnTgt ? '#6ee7b7' : '#e2e8f0';
          const sBar = document.getElementById('scope-focus-bar');
          sBar.style.width = focusStam + '%';
          sBar.style.background = isFocusAim ? '#34d399' : '#38bdf8';
          document.getElementById('scope-hint').textContent = `${(activeW === 'sniper' || activeW === 'gauss') ? sp.name + ' Optic' : op.name} · E / RMB Exit`;
        }

        const chEl = document.getElementById('crosshair');
        chEl.style.display = (camMode==='orbit' || adsSc) ? 'none' : 'block';
        chEl.style.transform = `scale(${rivalsSettings.crosshairScale.toFixed(2)})`;
        const outerOp = camMode === 'first' ? Math.max(0, 1 - adsBlend * 1.55) : 1;
        const chTicks = document.getElementById('ch-ticks');
        chTicks.style.display = outerOp > 0.02 ? 'block' : 'none';
        chTicks.style.opacity = outerOp.toFixed(2);
        const chCol = rivalsSettings.crosshairColor || '#ffffff';
        document.getElementById('ch-top').style.background = chCol;
        document.getElementById('ch-bot').style.background = chCol;
        document.getElementById('ch-left').style.background = chCol;
        document.getElementById('ch-right').style.background = chCol;
        const chDot = document.getElementById('ch-dot');
        if (adsBlend > 0.5) {
          chDot.style.width = aimOnTgt ? '4px' : '2px';
          chDot.style.height = aimOnTgt ? '4px' : '2px';
          chDot.style.background = aimOnTgt ? '#6ee7b7' : chCol;
          chDot.style.boxShadow = aimOnTgt ? '0 0 6px #34d399' : '0 0 2px rgba(0,0,0,0.9)';
        } else {
          chDot.style.width = '4px';
          chDot.style.height = '4px';
          chDot.style.background = chCol;
          chDot.style.boxShadow = '0 0 2px rgba(0,0,0,0.9)';
        }
        const showAdsTel = camMode !== 'orbit' && adsBlend > 0.35 && !adsSc && !reloading;
        const adsTel = document.getElementById('ads-telemetry');
        adsTel.style.display = showAdsTel ? 'flex' : 'none';
        if (showAdsTel) {
          document.getElementById('ads-tel-label').textContent =
            sp.pellets > 1 ? 'TIGHT CHOKE' : `${op.name} · ${(isFocusAim ? eff.adsZoom * 1.16 : eff.adsZoom).toFixed(1)}×`;
          const tDist = document.getElementById('ads-tel-dist');
          tDist.textContent = (aimDistM !== null ? `${aimDistM}m` : '--m') + (aimOnTgt ? ' TGT' : '');
          tDist.style.color = aimOnTgt ? '#6ee7b7' : '#e2e8f0';
          const tFocus = document.getElementById('ads-tel-focus');
          tFocus.textContent = isFocusAim ? 'STEADY' : 'SHIFT FOCUS';
          tFocus.style.color = isFocusAim ? '#6ee7b7' : '#94a3b8';
          const tBar = document.getElementById('ads-tel-bar');
          tBar.style.width = focusStam + '%';
          tBar.style.background = isFocusAim ? '#34d399' : '#38bdf8';
        }

        const px = Math.round(THREE.MathUtils.clamp((THREE.MathUtils.lerp(eff.baseSpread, eff.adsSpread, adsBlend) + (spd/PHYS.SPRINT)*eff.moveSpread + (pBody.grounded?0:eff.airSpread) + dynSpread)*620, 4, 54));
        document.getElementById('ch-top').style.top = (-px - 10) + 'px'; document.getElementById('ch-bot').style.top = px + 'px';
        document.getElementById('ch-left').style.left = (-px - 10) + 'px'; document.getElementById('ch-right').style.left = px + 'px';

        const hmw = document.getElementById('hitmarker-wrap');
        if (camMode !== 'orbit' && hitType !== 'none') {
          hmw.style.display = 'block';
          hmw.style.transform = hitKill ? 'scale(1.25)' : (hitType === 'head' ? 'scale(1.1)' : 'scale(1)');
          const hCol = hitKill ? '#ef4444' : (hitType === 'head' ? '#fcd34d' : '#ffffff');
          hmw.querySelectorAll('.hm-bar').forEach(b => { b.style.background = hCol; });
          document.getElementById('hm-elim').style.display = hitKill ? 'block' : 'none';
        } else {
          hmw.style.display = 'none';
        }
        const lowThresh = maxHp * 0.3;
        const lowTint = hp > 0 && hp <= lowThresh ? ((lowThresh - hp) / lowThresh) * 0.28 : 0;
        document.getElementById('damage-vignette').style.opacity = Math.min(0.88, Math.max(dmgFlash * 0.72, lowTint));
        const ddw = document.getElementById('damage-dir-wrap');
        if (dmgFlash > 0.05) {
          ddw.style.display = 'flex';
          document.getElementById('damage-dir').style.opacity = Math.min(1, dmgFlash * 1.15);
          document.getElementById('damage-dir').style.transform = `rotate(${dmgAngle}rad)`;
        } else {
          ddw.style.display = 'none';
        }
        document.getElementById('reload-bar-wrap').style.display = reloading ? 'block' : 'none';
        document.getElementById('reload-bar-fill').style.width = Math.round(relP*100) + '%';

        const sb = document.getElementById('spectate-banner');
        if (isLiveMode && !liveAlive && roundState === 'active') {
          sb.style.display = 'block';
          sb.textContent = spectatingName ? `Eliminated · Spectating ${spectatingName}` : 'Eliminated · Waiting for next round';
        } else sb.style.display = 'none';

        const ro = document.getElementById('round-overlay');
        if (roundState !== 'active') {
          ro.style.display = 'flex';
          const isOver = roundState === 'match_over';
          document.getElementById('ro-sub').textContent = isOver ? 'Match Complete' : `Round ${roundNo} Complete`;
          document.getElementById('ro-title').textContent = roundWinner === 'player' ? (isOver ? 'Victory' : 'Round Won') : (isOver ? 'Defeat' : 'Round Lost');
          document.getElementById('ro-score').textContent = (isLiveMode && liveRoom)
            ? `Alpha ${liveRoom.alphaScore} - ${liveRoom.bravoScore} Bravo`
            : `Score ${pScore} - ${rScore}`;
          const rewEl = document.getElementById('ro-rewards');
          if (rewEl) {
            if (isOver && lastMatchReward) {
              rewEl.style.display = 'flex';
              rewEl.textContent = '';
              const amt = document.createElement('div');
              amt.className = 'font-display';
              amt.style.cssText = `font-size:20px;font-weight:700;color:${lastMatchReward.coins > 0 ? '#fef08a' : '#94a3b8'};`;
              amt.textContent = lastMatchReward.coins > 0 ? `+${lastMatchReward.coins} COINS EARNED` : '+0 COINS';
              const sub = document.createElement('div');
              sub.className = 'font-mono-num';
              sub.style.cssText = 'font-size:11px;color:#fde68a;text-align:center;';
              sub.textContent = (lastMatchReward.tags || []).join(' · ');
              const bal = document.createElement('div');
              bal.className = 'font-mono-num';
              bal.style.cssText = 'font-size:11px;color:#cbd5e1;';
              bal.textContent = `Balance: ${accountState.coins} Coins`;
              rewEl.append(amt, sub, bal);
              rewEl.style.borderColor = lastMatchReward.coins > 0 ? 'rgba(251, 191, 36, 0.55)' : 'rgba(148, 163, 184, 0.25)';
              rewEl.style.background = lastMatchReward.coins > 0 ? 'rgba(120, 53, 15, 0.28)' : 'rgba(15, 23, 42, 0.65)';
            } else {
              rewEl.style.display = 'none';
            }
          }
          const lp = document.getElementById('ro-live-players');
          if (isLiveMode && liveRoom && Array.isArray(liveRoom.players)) {
            lp.style.display = 'block';
            lp.textContent = '';
            for (const pl of liveRoom.players) {
              const row = document.createElement('div');
              row.style.cssText = 'display:flex;justify-content:space-between;gap:16px;padding:3px 0;';
              const nm = document.createElement('span');
              nm.style.cssText = `font-weight:600;color:${pl.team === 'alpha' ? '#7dd3fc' : '#fdba74'};`;
              nm.textContent = pl.name + (pl.id === localPlayerId ? ' (You)' : '');
              const kd = document.createElement('span');
              kd.className = 'font-mono-num';
              kd.style.color = '#cbd5e1';
              kd.textContent = `${pl.kills}K / ${pl.deaths}D`;
              row.append(nm, kd);
              lp.appendChild(row);
            }
          } else lp.style.display = 'none';
          const roBtn = document.getElementById('ro-btn');
          roBtn.textContent = isLiveMode ? 'Rematch' : 'Play Again';
          roBtn.style.display = isOver ? 'inline-block' : 'none';
          document.getElementById('ro-home-btn').style.display = isOver ? 'inline-block' : 'none';
          renderRoMapVoteUi(false);
        } else {
          ro.style.display = 'none';
          const rmv = document.getElementById('ro-map-vote');
          if (rmv) rmv.style.display = 'none';
          lastRoVoteSig = '';
        }
        syncDeviceUi();
      }
      renderer.render(scene, camera);
    }
    tick();
  