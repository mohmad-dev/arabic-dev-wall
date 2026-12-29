#!/usr/bin/env node
// Print wall statistics: totals, countries, and most common stack tags.
// Usage: node scripts/stats.mjs
import{readdirSync,readFileSync}from'node:fs';
import{join}from'node:path';
import{fileURLToPath}from'node:url';
import{profileStats}from'./lib/profile-stats.mjs';
const dir=fileURLToPath(new URL('../developers/',import.meta.url));
const profiles=readdirSync(dir).filter(f=>f.endsWith('.json')&&!f.startsWith('_')).map(f=>JSON.parse(readFileSync(join(dir,f),'utf8')));
const stats=profileStats(profiles);
console.log('Developers:',stats.total,'| Looking for work:',stats.lookingForWork);
console.log('By country:',stats.byCountry.map(([c,n])=>c+' ('+n+')').join(', ')||'none');
console.log('Top stack:',stats.topStack.slice(0,10).map(([t,n])=>t+' ('+n+')').join(', ')||'none');
