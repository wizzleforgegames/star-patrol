/* tools/store_assets.js — скриншоты и обложка для витрины Яндекс Игр.
   Пишет в store/: скриншоты 1920x1080 + icon_512/1024 + cover_1920x1080 + banner_1080x600.
   Запуск: NODE_PATH=/workspace/node_modules node tools/store_assets.js */
const {chromium}=require('playwright-core');
const fs=require('fs'), path=require('path');
const EXE=process.env.CHROME||'/root/.cache/ms-playwright/chromium-1248/chrome-linux64/chrome';
const OUT=path.join(__dirname,'..','store');
fs.mkdirSync(OUT,{recursive:true});

const ART=`(function(){
  var A=window.A, C=window.C;
  function bg(ctx,w,h,seed){
    var g=ctx.createRadialGradient(w*0.42,h*0.36,Math.min(w,h)*0.05,w*0.5,h*0.5,Math.max(w,h)*0.85);
    g.addColorStop(0,'#1b2a52'); g.addColorStop(0.45,'#0d1428'); g.addColorStop(1,'#04060d');
    ctx.fillStyle=g; ctx.fillRect(0,0,w,h);
    var rnd=seed; function r(){ rnd=(rnd*1103515245+12345)&0x7fffffff; return rnd/0x7fffffff; }
    for(var i=0;i<Math.round(w*h/9000);i++){
      var x=r()*w,y=r()*h,s=r()*1.8+0.4,a=0.25+r()*0.6;
      ctx.fillStyle='rgba(255,255,255,'+a.toFixed(2)+')'; ctx.fillRect(x,y,s,s);
    }
    var neb=ctx.createRadialGradient(w*0.72,h*0.28,10,w*0.72,h*0.28,w*0.42);
    neb.addColorStop(0,'rgba(120,90,220,0.22)'); neb.addColorStop(1,'rgba(120,90,220,0)');
    ctx.fillStyle=neb; ctx.fillRect(0,0,w,h);
    var neb2=ctx.createRadialGradient(w*0.2,h*0.75,10,w*0.2,h*0.75,w*0.35);
    neb2.addColorStop(0,'rgba(60,190,220,0.16)'); neb2.addColorStop(1,'rgba(60,190,220,0)');
    ctx.fillStyle=neb2; ctx.fillRect(0,0,w,h);
  }
  function planet(ctx,cx,cy,R){
    ctx.save();
    var g=ctx.createRadialGradient(cx-R*0.35,cy-R*0.4,R*0.1,cx,cy,R);
    g.addColorStop(0,'#6f5bb0'); g.addColorStop(0.55,'#3a2f68'); g.addColorStop(1,'#150f2c');
    ctx.beginPath(); ctx.arc(cx,cy,R,0,6.2832); ctx.fillStyle=g; ctx.fill();
    ctx.clip();
    for(var i=0;i<7;i++){ ctx.globalAlpha=0.10+0.05*i;
      ctx.fillStyle=i%2?'#8fd8ff':'#2b1f4d';
      ctx.beginPath(); ctx.ellipse(cx-R+R*0.3*i, cy-R*0.2+R*0.22*i, R*0.9, R*0.13, -0.25, 0, 6.2832); ctx.fill(); }
    ctx.globalAlpha=1; ctx.restore();
    ctx.save(); ctx.globalCompositeOperation='lighter';
    var rim=ctx.createRadialGradient(cx,cy,R*0.92,cx,cy,R*1.12);
    rim.addColorStop(0,'rgba(140,200,255,0)'); rim.addColorStop(0.5,'rgba(140,200,255,0.30)'); rim.addColorStop(1,'rgba(140,200,255,0)');
    ctx.fillStyle=rim; ctx.beginPath(); ctx.arc(cx,cy,R*1.12,0,6.2832); ctx.fill(); ctx.restore();
  }
  function zone(ctx,x,y,r,t){
    ctx.save();
    var g=ctx.createRadialGradient(x,y,r*0.1,x,y,r);
    g.addColorStop(0,'rgba(255,179,71,0.20)'); g.addColorStop(1,'rgba(255,179,71,0)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,6.2832); ctx.fill();
    ctx.setLineDash([r*0.07,r*0.09]); ctx.strokeStyle='rgba(255,190,90,0.55)'; ctx.lineWidth=Math.max(1.5,r*0.014);
    ctx.beginPath(); ctx.arc(x,y,r,0,6.2832); ctx.stroke(); ctx.restore();
  }
  function field(ctx,w,h,seed,types){
    var rnd=seed; function r(){ rnd=(rnd*1103515245+12345)&0x7fffffff; return rnd/0x7fffffff; }
    for(var i=0;i<types.length;i++){
      var t=types[i];
      for(var j=0;j<t.n;j++){
        var x=t.x0+r()*t.w, y=t.y0+r()*t.h, s=t.s0+r()*t.s1;
        A.debris(ctx,x,y,t.k,s,r()*6.28);
      }
    }
  }
  window.__art={bg:bg,planet:planet,zone:zone,field:field};
})();`;

function artCanvas(w,h,draw){
  // canvas вешается в DOM: снимок элемента не упирается в tainted-canvas (file://)
  return `(function(){ document.getElementById('artshot')&&document.getElementById('artshot').remove(); ${ART}
    var cv=document.createElement('canvas'); cv.width=${w}; cv.height=${h}; cv.id='artshot';
    cv.style.cssText='position:fixed;left:0;top:0;z-index:99999;width:${w}px;height:${h}px';
    var ctx=cv.getContext('2d'); ${draw}
    document.body.appendChild(cv); return true; })()`;
}

(async()=>{
  const b=await chromium.launch({executablePath:EXE,args:['--no-sandbox','--disable-dev-shm-usage','--force-device-scale-factor=1']});
  const ctx=await b.newContext({viewport:{width:1920,height:1080},deviceScaleFactor:1});
  const p=await ctx.newPage();
  const errs=[]; p.on('pageerror',e=>errs.push('PAGEERR '+e.message)); p.on('console',m=>{if(m.type()==='error')errs.push(m.text());});
  await p.goto('file://'+path.resolve(__dirname,'..','dist','index.html'));
  await p.waitForTimeout(1500);
  // витрина Яндекса — русская: язык площадки в браузере может быть EN, фиксируем RU
  await p.evaluate(()=>{ window.strings_set('ru'); try{ window.G.Game.setLang('ru'); }catch(e){} });
  const shot=async n=>{ const f=path.join(OUT,n); await p.screenshot({path:f}); console.log('shot',n); };
  const shotArt=async n=>{ const f=path.join(OUT,n);
    await p.locator('#artshot').screenshot({path:f}); await p.evaluate(()=>document.getElementById('artshot').remove());
    console.log('art',n); };

  // 1) меню
  await p.evaluate(()=>{window.UI.showMenu();}); await p.waitForTimeout(900);
  await shot('screenshot_menu_1920x1080.png');

  // 2) бой: сектор с горячей зоной, корабль в зоне, чуть прогресса
  await p.evaluate(()=>{
    const G=window.G.Game; G.save=window.S.load(); G.save.bestSector=12; G.save.clearedSectors=12;
    G.save.credits=4200; G.save.upgrades={cargo:2,engine:2,magnet:2,hull:2};
    G.startSector(6);
    G.missionProgress=Math.round(G.mission.goal*0.45); G.cargo=6; G.combo=7; G.comboMult=1.7; G.comboTimer=6;
    if(G.zones&&G.zones[0]){ G.player.x=G.zones[0].x-90; G.player.y=G.zones[0].y-40; }
    G.player.credits=4200;
  });
  for(let i=0;i<160;i++) await p.evaluate(()=>{const G=window.G.Game;G.update(1/60,performance.now());});
  await p.waitForTimeout(400); await shot('screenshot_battle_1920x1080.png');

  // 3) магазин
  await p.evaluate(()=>{window.UI.showShop();}); await p.waitForTimeout(500);
  await shot('screenshot_shop_1920x1080.png');

  // 4) прогресс: достижения/кодекс
  await p.evaluate(()=>{window.UI.showProgress('ach');}); await p.waitForTimeout(500);
  await shot('screenshot_achievements_1920x1080.png');
  await p.evaluate(()=>{window.UI.showProgress('codex');}); await p.waitForTimeout(500);
  await shot('screenshot_codex_1920x1080.png');

  // 5) экран результата
  await p.evaluate(()=>{const G=window.G.Game; G.state='result'; G.resultWon=true;
    G.runStats={debris:118,asteroids:24,delivered:2,credits:1840,score:5230,combo:12,time:52};
    window.UI.showResult(true);}); await p.waitForTimeout(500);
  await shot('screenshot_result_1920x1080.png');

  // 6) иконка 1024 -> 512
  await p.evaluate(artCanvas(1024,1024,`
    __art.bg(ctx,1024,1024,7);
    __art.planet(ctx,860,900,430);
    __art.zone(ctx,470,520,300,0);
    __art.field(ctx,1024,1024,11,[
      {k:'scrap',n:5,x0:120,y0:120,w:760,h:760,s0:34,s1:26},
      {k:'circuit',n:4,x0:120,y0:120,w:760,h:760,s0:36,s1:24},
      {k:'magnet',n:3,x0:300,y0:300,w:420,h:420,s0:40,s1:22},
      {k:'crystal',n:3,x0:300,y0:300,w:420,h:420,s0:44,s1:22},
      {k:'fuel',n:2,x0:300,y0:300,w:420,h:420,s0:46,s1:20},
      {k:'quantum',n:2,x0:330,y0:330,w:380,h:380,s0:50,s1:20}]);
    A.ship(ctx,470,520,-0.55,150,'default',performance.now(),true);
    var v=ctx.createRadialGradient(512,512,300,512,512,760);
    v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(0,0,0,0.55)');
    ctx.fillStyle=v; ctx.fillRect(0,0,1024,1024);
  `  ));
  await shotArt('icon_1024.png');
  await p.evaluate(artCanvas(512,512,`
    __art.bg(ctx,512,512,7);
    __art.planet(ctx,430,450,215);
    __art.zone(ctx,235,260,150,0);
    __art.field(ctx,512,512,11,[
      {k:'scrap',n:4,x0:60,y0:60,w:380,h:380,s0:20,s1:12},
      {k:'circuit',n:3,x0:60,y0:60,w:380,h:380,s0:20,s1:10},
      {k:'crystal',n:2,x0:150,y0:150,w:210,h:210,s0:24,s1:10},
      {k:'quantum',n:1,x0:170,y0:170,w:170,h:170,s0:26,s1:8}]);
    A.ship(ctx,235,260,-0.55,86,'default',performance.now(),true);
    var v=ctx.createRadialGradient(256,256,150,256,256,380);
    v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(0,0,0,0.55)');
    ctx.fillStyle=v; ctx.fillRect(0,0,512,512);
  `  ));
  await shotArt('icon_512.png');

  // 7) обложка 16:9 с заголовком
  await p.evaluate(artCanvas(1920,1080,`
    __art.bg(ctx,1920,1080,23);
    __art.planet(ctx,1660,980,520);
    __art.zone(ctx,760,600,330,0);
    __art.field(ctx,1920,1080,31,[
      {k:'scrap',n:9,x0:120,y0:260,w:1500,h:760,s0:30,s1:22},
      {k:'circuit',n:7,x0:120,y0:260,w:1500,h:760,s0:32,s1:20},
      {k:'magnet',n:5,x0:520,y0:380,w:640,h:480,s0:34,s1:20},
      {k:'crystal',n:5,x0:520,y0:380,w:640,h:480,s0:38,s1:20},
      {k:'fuel',n:3,x0:520,y0:380,w:640,h:480,s0:40,s1:18},
      {k:'quantum',n:3,x0:560,y0:400,w:560,h:440,s0:44,s1:18}]);
    A.ship(ctx,760,600,-0.5,150,'default',performance.now(),true);
    ctx.save();
    ctx.textAlign='center'; ctx.textBaseline='middle';
    try{ ctx.letterSpacing='10px'; }catch(e){}
    try{ ctx.letterSpacing='8px'; }catch(e){}
    ctx.font='900 100px "Segoe UI",Roboto,Arial,sans-serif';
    ctx.fillStyle='rgba(0,0,0,0.55)'; ctx.fillText('ОРБИТАЛЬНЫЙ МУСОРЩИК',964,152);
    ctx.fillStyle='#eaf2ff'; ctx.fillText('ОРБИТАЛЬНЫЙ МУСОРЩИК',960,146);
    try{ ctx.letterSpacing='3px'; }catch(e){}
    ctx.font='600 40px "Segoe UI",Roboto,Arial,sans-serif';
    ctx.fillStyle='#9fd8ff'; ctx.fillText('Собирай обломки · Прокачивай корабль · 12 секторов',960,236);
    ctx.restore();
    var v=ctx.createRadialGradient(960,540,420,960,540,1250);
    v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(0,0,0,0.6)');
    ctx.fillStyle=v; ctx.fillRect(0,0,1920,1080);
  `  ));
  await shotArt('cover_1920x1080.png');

  // 8) вертикальный баннер 1080x1920 (мобильные placements)
  await p.evaluate(artCanvas(1080,1920,`
    __art.bg(ctx,1080,1920,17);
    __art.planet(ctx,900,1700,560);
    __art.zone(ctx,470,900,330,0);
    __art.field(ctx,1080,1920,41,[
      {k:'scrap',n:8,x0:80,y0:520,w:920,h:1200,s0:30,s1:22},
      {k:'circuit',n:6,x0:80,y0:520,w:920,h:1200,s0:32,s1:20},
      {k:'crystal',n:5,x0:280,y0:700,w:520,h:800,s0:38,s1:20},
      {k:'quantum',n:3,x0:300,y0:720,w:480,h:760,s0:44,s1:18}]);
    A.ship(ctx,470,900,-0.5,150,'default',performance.now(),true);
    ctx.save(); ctx.textAlign='center'; ctx.textBaseline='middle';
    try{ ctx.letterSpacing='8px'; }catch(e){}
    ctx.font='900 92px "Segoe UI",Roboto,Arial,sans-serif';
    ctx.fillStyle='rgba(0,0,0,0.55)'; ctx.fillText('ОРБИТАЛЬНЫЙ',544,244); ctx.fillText('МУСОРЩИК',544,354);
    ctx.fillStyle='#eaf2ff'; ctx.fillText('ОРБИТАЛЬНЫЙ',540,240); ctx.fillText('МУСОРЩИК',540,350);
    ctx.restore();
    var v=ctx.createRadialGradient(540,960,380,540,960,1300);
    v.addColorStop(0,'rgba(0,0,0,0)'); v.addColorStop(1,'rgba(0,0,0,0.6)');
    ctx.fillStyle=v; ctx.fillRect(0,0,1080,1920);
  `  ));
  await shotArt('banner_1080x1920.png');

  console.log('errors',errs.slice(0,5));
  await b.close();
})().catch(e=>{console.error('FAIL',e);process.exit(1);});
