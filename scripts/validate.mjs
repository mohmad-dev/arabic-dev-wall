#!/usr/bin/env node
// Validate every developers/<username>.json profile. No dependencies.
import { readdirSync, readFileSync } from 'node:fs';
import { join, basename } from 'node:path';
import { fileURLToPath } from 'node:url';

const dir = fileURLToPath(new URL('../developers/', import.meta.url));
const files = readdirSync(dir).filter(f => f.endsWith('.json') && !f.startsWith('_'));
let errors = 0;
if (!files.length) { console.error('❌ No developer cards found.'); process.exit(1); }
const seen = new Set();

for (const file of files) {
  const username = basename(file, '.json');
  const fail = msg => { console.error(`❌ ${file}: ${msg}`); errors++; };
  let data;
  try { data = JSON.parse(readFileSync(join(dir, file), 'utf8')); }
  catch (e) { fail(`invalid JSON (${e.message})`); continue; }

  if (!/^[A-Za-z0-9](?:[A-Za-z0-9-]{0,37}[A-Za-z0-9])?$/.test(username))
    fail('file name must be your exact GitHub username (case included)');
  if (seen.has(username.toLowerCase())) fail('duplicate profile');
  seen.add(username.toLowerCase());

  if (typeof data.name !== 'string' || !data.name.trim() || data.name.length > 60)
    fail('"name" is required (max 60 chars)');
  if (typeof data.country !== 'string' || !data.country.trim())
    fail('"country" is required');
  if (!Array.isArray(data.stack) || data.stack.length < 1 || data.stack.length > 8 ||
      data.stack.some(s => typeof s !== 'string' || !s.trim() || s.length > 30))
    fail('"stack" must be an array of 1-8 short strings');
  if (data.github !== username)
    fail(`"github" must match the file name ("${username}")`);
  if (data.portfolio !== undefined &&
      (typeof data.portfolio !== 'string' || !/^https:\/\/[^\s]+$/.test(data.portfolio)))
    fail('"portfolio" must be an https URL');
  if (data.tagline !== undefined &&
      (typeof data.tagline !== 'string' || data.tagline.length > 120))
    fail('"tagline" max 120 chars');
  if (data.lookingForWork !== undefined && typeof data.lookingForWork !== 'boolean')
    fail('"lookingForWork" must be true or false');
  for (const k of ['twitter', 'linkedin'])
    if (data[k] !== undefined && (typeof data[k] !== 'string' || /[\s/]/.test(data[k])))
      fail(`"${k}" must be a username only, no URL or spaces`);
  const allowed = ['name','country','stack','github','portfolio','tagline','lookingForWork','twitter','linkedin'];
  for (const k of Object.keys(data)) if (!allowed.includes(k)) fail(`unknown field "${k}"`);
}
console.log(errors ? `\n${errors} error(s) in ${files.length} profile(s)` : `✅ ${files.length} profile(s) valid`);
process.exit(errors ? 1 : 0);
