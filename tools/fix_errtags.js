/* tools/fix_errtags.js — метка `_e("js/файл:строка")` обязана показывать на
   строку вызова. До DS-074 их правили руками: в play.js накопился сдвиг до
   40+ строк, в ui.js до 60, в ysdk.js до 3. Журнал тихих падений врал, куда
   смотреть. Этот скрипт ставит номер по фактической строке; tests/unit.js
   проверяет то же (в CI), а `npm run fix:errtags` чинит.
   Запуск: node tools/fix_errtags.js [--check] */
const fs=require('fs'), path=require('path');
const ROOT=path.join(__dirname,'..');
const CHECK=process.argv.indexOf('--check')>=0;
const RE=/_e\((["'])js\/([a-z_]+)\.js:(\d+)\1/g;
function isComment(l){ const t=l.trim(); return t.startsWith('//')||t.startsWith('*')||t.startsWith('/*'); }
let bad=0, files=0;
for(const f of fs.readdirSync(path.join(ROOT,'js'))){
  if(!f.endsWith('.js')) continue;
  const p=path.join(ROOT,'js',f), stem=f.replace(/\.js$/,'');
  const lines=fs.readFileSync(p,'utf8').split('\n');
  let touched=false;
  lines.forEach((l,i)=>{
    if(isComment(l)) return;
    lines[i]=l.replace(RE,(m,q,name,num)=>{
      if(name!==stem){ bad++; console.log(`  ${f}:${i+1}: тег ведёт на другой файл js/${name}.js:${num}`); return m; }
      if(+num===i+1) return m;
      bad++;
      console.log(`  ${f}:${i+1}: тег js/${stem}.js:${num} -> :${i+1}`);
      touched=true;
      return '_e('+q+'js/'+stem+'.js:'+(i+1)+q;
    });
  });
  if(!CHECK&&touched){ fs.writeFileSync(p,lines.join('\n')); files++; }
}
console.log((CHECK?'проверка: ':'починено: ')+bad+' расхождений'+(CHECK?'':' в '+files+' файлах'));
if(CHECK&&bad) process.exitCode=1;
