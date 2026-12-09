/* tools/balance_calc.js — аналитическая проверка кривой силы игрока против боссов.
   Модель та же, что в tests/sweep.js: кредиты за пройденные секторы, покупка
   апгрейдов с буфером 1.4x, затем оружие. */
global.window={};
const C = require('/workspace/js/config.js');
const SHIP = C.SHIP;
function sim(L){
  let cr = 0;
  for (let i = 1; i < L; i++) cr += 300 + i * 120 + Math.max(300, 90*i); // бонус за сектор + добыча
  const upg = {};
  const keys = ['hull','shield','engine','speed','dmg','firerate','tractor','cargo','dash','energy','sregen'];
  let go = true;
  while (go) { go = false;
    for (const k of keys) { const lv = upg[k]||0; const c = C.upgCost(k, lv);
      if (lv < C.UPGRADES[k].max && cr >= c*1.4) { cr -= c; upg[k] = lv+1; go = true; } } }
  const wpn = ['blaster'];
  for (const w of ['spread','laser','missile']) if (cr >= C.WEAPONS[w].cost) { cr -= C.WEAPONS[w].cost; wpn.push(w); }
  const st = C.deriveStats({upgrades: upg, weapons: wpn});
  const eff=(w)=>{ const d=C.WEAPONS[w]; return d.cd*(st.fireCd/SHIP.fireCd); };
  const best = wpn.reduce((a,w)=>{ const d=C.WEAPONS[w]; const dps=st.dmg*(d.dmg/SHIP.dmg)*d.n/eff(w); return dps>a.dps?{w,dps}:a; }, {w:'blaster',dps:0});
  const dps = best.dps;
  const d = C.level(L);
  const b = C.BOSSES[Math.max(0, d.bossIdx)];
  const bhp = Math.round(b.hp * (1 + (L-5) * 0.015));
  const bdmg = Math.round(b.dmg * (1 + (L-5) * 0.035));
  const ehp = st.hullMax + st.shieldMax + st.sregen * 8;
  return { L, cr, upg: Object.values(upg).reduce((a,b2)=>a+b2,0), wpn: wpn.length, dps: Math.round(dps),
    ehp: Math.round(ehp), bhp, bdmg, ttk: +(bhp/dps).toFixed(1), survive: +(ehp/bdmg).toFixed(1) };
}
console.log('L  ур.оружие  DPS   EHP   HP босса  TTK,с  урон босса  переживёт,с');
for (const L of [5,10,15,20,25,30,35,40,45,50]) {
  const r = sim(L);
  console.log(`${String(r.L).padStart(2)}  ${r.wpn}        ${String(r.dps).padStart(5)} ${String(r.ehp).padStart(6)} ${String(r.bhp).padStart(9)} ${String(r.ttk).padStart(6)} ${String(r.bdmg).padStart(10)} ${String(r.survive).padStart(10)}`);
}
