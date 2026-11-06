import {readdir, readFile, writeFile} from 'node:fs/promises';
import {createHash} from 'node:crypto';
const files=[];
async function walk(dir){for(const e of await readdir(dir,{withFileTypes:true})){const p=dir+'/'+e.name;if(e.isDirectory())await walk(p);else if(!['sw.js','bundle-report.json'].includes(e.name))files.push(p.slice(5));}}
await walk('dist');files.sort();
const hash=createHash('sha256');
for(const file of files){hash.update(file);hash.update(await readFile('dist/'+file));}
const template=await readFile('public/sw.js','utf8');
hash.update(template);
const version=hash.digest('hex').slice(0,16);
await writeFile('dist/sw.js',template.replace('__BUILD_VERSION__',version).replace('/*__PRECACHE__*/[]',JSON.stringify(files)));
console.log('PWA: '+files.length+' offline assets, version '+version);
