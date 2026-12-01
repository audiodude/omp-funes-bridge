import { expect, test } from 'bun:test';
import { mkdtemp, mkdir, rm, stat, symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { canonical, inside, receiptHolds, type Receipt } from '../src/config.ts';

test('missing direct root descendants retain their first basename character',async () => {
  const path = `/omp-funes-missing-${crypto.randomUUID()}/sessions`;
  expect(await canonical(path)).toBe(path);
});

test('canonical enrollment resolves existing symlink ancestors without accepting prefix siblings',async () => {
  const root = await mkdtemp(join(tmpdir(),'funes-boundary-'));
  try {
    await mkdir(join(root,'real'));
    await symlink(join(root,'real'),join(root,'alias'));
    const enrolled = await canonical(join(root,'alias','sessions'));
    expect(enrolled).toBe(join(root,'real','sessions'));
    expect(inside(join(enrolled,'child','session.jsonl'),enrolled)).toBe(true);
    expect(inside(`${enrolled}-other/session.jsonl`,enrolled)).toBe(false);
  } finally { await rm(root,{recursive:true,force:true}); }
});

test('atomic metadata stays private even with an unrestricted caller umask',async () => {
  const root = await mkdtemp(join(tmpdir(),'funes-permissions-'));
  try {
    const path = join(root,'metadata.json');
    const module = new URL('../src/config.ts',import.meta.url).href;
    const child = Bun.spawn([process.execPath,'--eval',
      `import {atomicJson} from ${JSON.stringify(module)}; process.umask(0); await atomicJson(${JSON.stringify(path)},{});`
    ],{stdout:'ignore',stderr:'inherit'});
    expect(await child.exited).toBe(0);
    expect((await stat(path)).mode & 0o777).toBe(0o600);
  } finally { await rm(root,{recursive:true,force:true}); }
});

test('settled incomplete receipts hold until the source or a recorded dependency changes',() => {
  const owner = '/sessions/owner.jsonl';
  const receipt: Receipt = {signature:'1:2:3:4',complete:false,issues:['incomplete final JSONL record'],session_id:'s',messages:1,chunks:1,scanner:'scanned',indexed_at:'',dependencies:[{path:owner,signature:null}],settled:true};
  const missing = (): undefined => undefined;
  expect(receiptHolds(receipt,'1:2:3:4',missing)).toBe(true);
  expect(receiptHolds(receipt,'1:2:3:5',missing)).toBe(false);
  expect(receiptHolds(receipt,'1:2:3:4',() => '9:9:9:9')).toBe(false);
  expect(receiptHolds({...receipt,settled:false},'1:2:3:4',missing)).toBe(false);
  // Complete coverage still needs every dependency present.
  expect(receiptHolds({...receipt,complete:true,issues:[]},'1:2:3:4',missing)).toBe(false);
  const complete = {...receipt,complete:true,issues:[],dependencies:[{path:owner,signature:'5:6:7:8'}]};
  expect(receiptHolds(complete,'1:2:3:4',() => '5:6:7:8')).toBe(true);
  expect(receiptHolds(complete,'1:2:3:4',() => '5:6:7:9')).toBe(false);
});
