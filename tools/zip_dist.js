/* tools/zip_dist.js — ZIP для загрузки в консоль Яндекс Игр.
   Внутри: index.html в КОРНЕ архива (требование площадки), без папки dist/, без мусора.
   Запуск: node tools/zip_dist.js [имя.zip] */
const fs=require('fs'), path=require('path'), cp=require('child_process');
const ROOT=path.join(__dirname,'..'), DIST=path.join(ROOT,'dist');
if(!fs.existsSync(path.join(DIST,'index.html'))){ console.error('Нет dist/index.html — сначала node build.js'); process.exit(1); }
const date=new Date().toISOString().slice(0,10).replace(/-/g,'');
const out=process.argv[2]||path.join(ROOT,'build',`star_patrol_${date}.zip`);
fs.mkdirSync(path.dirname(out),{recursive:true});
if(fs.existsSync(out)) fs.rmSync(out);
const list=[];
(function walk(d,base){ for(const f of fs.readdirSync(d).sort()){
  if(/\.DS_Store|thumbs\.db/i.test(f)) continue;
  const p=path.join(d,f), rel=base?base+'/'+f:f;
  if(fs.statSync(p).isDirectory()) walk(p,rel); else list.push(rel); } })(DIST,'');
const script=`
import zipfile,os,sys
d=sys.argv[1]; files=sys.argv[2:]
with zipfile.ZipFile(sys.argv[0],'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
    for f in files: z.write(os.path.join(d,f),f)
`;
const res=cp.spawnSync('python3',['-c',
  `import zipfile,os,sys
d=${JSON.stringify(DIST)}; out=${JSON.stringify(out)}
with zipfile.ZipFile(out,'w',zipfile.ZIP_DEFLATED,compresslevel=9) as z:
    for f in ${JSON.stringify(list)}: z.write(os.path.join(d,f),f)
print('written',out)`,
],{encoding:'utf8'});
if(res.status!==0){ console.error(res.stderr); process.exit(1); }
console.log(res.stdout.trim());
// проверка
const chk=cp.spawnSync('unzip',['-l',out],{encoding:'utf8'});
const lines=chk.stdout.split('\n');
const names=list.slice();
const bad=names.filter(n=>!chk.stdout.includes(n));
const size=fs.statSync(out).size;
console.log('entries:',names.length,'| zip size:',(size/1048576).toFixed(2),'MB','| missing in zip:',bad.length);
console.log('index.html в корне:',names.includes('index.html'));
const dup=names.filter((n,i)=>names.indexOf(n)!==i);
console.log('дубликатов:',dup.length);
const big=names.map(n=>[n,fs.statSync(path.join(DIST,n)).size]).sort((a,b)=>b[1]-a[1]).slice(0,5);
console.log('топ-5 по размеру:'); for(const [n,s] of big) console.log('  ',(s/1024).toFixed(0)+'KB',n);
console.log('ZIP_OK='+String(names.length>0 && bad.length===0 && names.includes('index.html') && dup.length===0));
