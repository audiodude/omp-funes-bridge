import { lstat, mkdir, mkdtemp, readdir, realpath, rename, rm, stat, unlink, writeFile } from 'node:fs/promises';
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from 'node:path';
import { tmpdir } from 'node:os';

export const OWNER = 'omp-funes-bridge';
export const OMP_VERSION = '19.4.11';
export const FUNES_REPOSITORY = 'https://github.com/audiodude/funes.git';
export const FUNES_REVISION = '8444d01b4b556e35474a034903722606af78ddb3';
export const CONFIG_NAME = 'funes-bridge.json';
export const SERVER_NAME = 'funes_bridge';
export interface Config {
  version: 1;
  agentDir: string;
  roots: string[];
  memoryHome: string;
  funesBin: string;
  binarySha256: string;
  pollMs: number;
  maxChunks: number;
}
export type Scanner = 'scanned' | 'unavailable' | 'failed' | 'mixed';
export interface Receipt {
  signature: string;
  complete: boolean;
  issues: string[];
  session_id: string;
  messages: number;
  chunks: number;
  scanner: Scanner;
  indexed_at: string;
  dependencies: {path: string; signature: string | null}[];
  /** Funes found this incomplete coverage unchangeable by a rerun of the same source. */
  settled: boolean;
}
export type Receipts = Record<string, Receipt>;
export type Phase = 'checking' | 'never-indexed' | 'catching-up' | 'current' | 'stale' | 'failed';
export interface Status {
  phase: Phase;
  operation: 'discover' | 'index' | 'idle';
  roots: string[];
  pending: number;
  source?: string;
  exitCode?: number;
  lastSuccess?: string;
  scanner: Scanner | 'unknown';
  detail?: string;
}

export function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== 'object' || Array.isArray(value)) throw new Error('Expected a JSON object');
  return value as Record<string, unknown>;
}
function absolute(value: unknown): string {
  if (typeof value !== 'string' || !isAbsolute(value)) throw new Error('Expected an absolute local path');
  return resolve(value);
}
export function parseConfig(value: unknown): Config {
  const v = object(value);
  if (v.version !== 1 || !Array.isArray(v.roots) || v.roots.length === 0 || typeof v.binarySha256 !== 'string' || !/^[a-f0-9]{64}$/.test(v.binarySha256)) throw new Error('Unsupported bridge configuration');
  const pollMs = v.pollMs;
  const maxChunks = v.maxChunks;
  if (!Number.isInteger(pollMs) || typeof pollMs !== 'number' || pollMs < 1000 || pollMs > 30000) throw new Error('pollMs must be 1000..30000');
  if (!Number.isInteger(maxChunks) || typeof maxChunks !== 'number' || maxChunks < 1 || maxChunks > 128) throw new Error('maxChunks must be 1..128');
  return {version:1, agentDir:absolute(v.agentDir), roots:[...new Set(v.roots.map(absolute))], memoryHome:absolute(v.memoryHome), funesBin:absolute(v.funesBin), binarySha256:v.binarySha256, pollMs, maxChunks};
}
export async function readConfig(path: string): Promise<Config> {
  return parseConfig(await Bun.file(path).json());
}
export async function readReceipts(home: string): Promise<Receipts> {
  const file = Bun.file(join(home, 'omp-coverage.json'));
  if (!await file.exists()) return {};
  const document = object(await file.json());
  if (document.version !== 1) throw new Error('Unsupported Funes coverage version');
  const units = object(document.units);
  const result: Receipts = {};
  for (const [path, entry] of Object.entries(units)) {
    const v = object(entry);
    if (!isAbsolute(path) || typeof v.signature !== 'string' || typeof v.complete !== 'boolean' || !Array.isArray(v.issues) || !v.issues.every(s => typeof s === 'string') || typeof v.session_id !== 'string' || typeof v.messages !== 'number' || typeof v.chunks !== 'number' || typeof v.indexed_at !== 'string' || typeof v.scanner !== 'string' || !['scanned','unavailable','failed','mixed'].includes(v.scanner) || (v.settled_by !== undefined && typeof v.settled_by !== 'string')) throw new Error('Invalid Funes coverage receipt');
    if (v.policy !== 'omp-text-graph-v2' || !Array.isArray(v.dependencies)) continue;
    const dependencies = v.dependencies.map(value => {
      const dependency = object(value);
      if (dependency.signature !== null && typeof dependency.signature !== 'string') throw new Error('Invalid provenance dependency');
      return {path:absolute(dependency.path),signature:dependency.signature};
    });
    result[path] = {signature:v.signature,complete:v.complete,issues:v.issues,session_id:v.session_id,messages:v.messages,chunks:v.chunks,scanner:v.scanner as Scanner,indexed_at:v.indexed_at,dependencies,settled:!v.complete && typeof v.settled_by === 'string'};
  }
  return result;
}
/**
 * Whether a receipt still covers `signature`: complete with every dependency present and unchanged,
 * or incomplete but settled by Funes (a truncated record, a non-transcript file, a missing owner),
 * which only a change to the source or a recorded dependency, missing ones included, can reopen.
 */
export function receiptHolds(receipt: Receipt | undefined, signature: string, dependency: (path: string) => string | null | undefined): boolean {
  if (!receipt || receipt.signature !== signature) return false;
  if (receipt.complete) return receipt.dependencies.every(d => d.signature !== null && dependency(d.path) === d.signature);
  return receipt.settled && receipt.dependencies.every(d => (dependency(d.path) ?? null) === d.signature);
}
export function inside(path: string, root: string): boolean {
  const rel = relative(root, path);
  return rel === '' || (rel !== '..' && !rel.startsWith(`..${sep}`) && !isAbsolute(rel));
}
export async function signature(path: string): Promise<string> {
  const s = await stat(path, {bigint:true});
  return `${s.size}:${s.mtimeNs}:${s.ctimeNs}:${s.ino}`;
}
/** Resolve missing leaf paths without silently following a future root symlink. */
export async function canonical(path: string): Promise<string> {
  const resolved = resolve(path);
  try { return await realpath(resolved); }
  catch (error) {
    if (!isMissing(error)) throw error;
    if (dirname(resolved) === resolved) throw error;
    return join(await canonical(dirname(resolved)), basename(resolved));
  }
}
export function isMissing(error: unknown): boolean {
  return error instanceof Error && 'code' in error && error.code === 'ENOENT';
}
export async function assertNoSymlink(path: string): Promise<void> {
  try { if ((await lstat(path)).isSymbolicLink()) throw new Error('Refusing to replace a symlink'); }
  catch (error) { if (!isMissing(error)) throw error; }
}
export async function atomicJson(path: string, value: unknown): Promise<void> {
  await mkdir(dirname(path), {recursive:true,mode:0o700});
  await assertNoSymlink(path);
  const temporary = `${path}.${process.pid}.${crypto.randomUUID()}.tmp`;
  try {
    await writeFile(temporary, `${JSON.stringify(value, null, 2)}\n`, {mode:0o600});
    await rename(temporary, path);
  } finally { await unlink(temporary).catch(error => { if (!isMissing(error)) throw error; }); }
}
export async function hashFile(path: string): Promise<string> {
  const hasher = new Bun.CryptoHasher('sha256');
  for await (const bytes of Bun.file(path).stream()) hasher.update(bytes);
  return hasher.digest('hex');
}

/** Probe only an empty, isolated enrollment; never use environment-default history. */
export async function verifyFunesBinary(binary: string): Promise<string> {
  const directory = await realpath(await mkdtemp(join(tmpdir(),'funes-capabilities-')));
  try {
    const scope = join(directory,'scope.json');
    const corpus = join(directory,'corpus');
    const enrollment = JSON.stringify({version:1,roots:{claude:[],codex:[],omp:[]}});
    await writeFile(scope,enrollment,{mode:0o600});
    const before = await hashFile(binary);
    const child = Bun.spawn([binary,'source'],{
      stdin:new Blob([JSON.stringify({protocol:1,op:'capabilities',scope,corpus})]),
      stdout:'pipe',stderr:'ignore',
    });
    const timeout = setTimeout(() => child.kill('SIGKILL'),10000);
    try {
      const output = new Uint8Array(65536);
      let size = 0;
      for await (const chunk of child.stdout) {
        if (size + chunk.length > output.length) {
          child.kill('SIGKILL');
          await child.exited;
          throw new Error('Oversized source capabilities');
        }
        output.set(chunk,size);
        size += chunk.length;
      }
      const text = new TextDecoder('utf-8',{fatal:true}).decode(output.subarray(0,size));
      if (await child.exited !== 0) throw new Error('Source capabilities failed');
      const response = object(JSON.parse(text));
      const result = object(response.result);
      const harnesses = object(result.harnesses);
      if (response.protocol !== 1 || response.ok !== true || result.protocol !== 1 ||
          result.build_revision !== FUNES_REVISION || result.identity !== 'actomasto-v1' ||
          result.local_only !== true || result.metadata_only !== true ||
          result.revision_bound !== true || result.snapshot_enumeration !== true || result.coverage_freshness !== true ||
          harnesses.claude !== 'claude-schema2' || harnesses.codex !== 'codex-0.144.1-schema1' ||
          harnesses.omp !== 'omp-session3-schema1') throw new Error('Unsupported source capabilities');
      const files = await readdir(directory);
      if (files.length !== 1 || files[0] !== 'scope.json' ||
          await Bun.file(scope).text() !== enrollment ||
          await hashFile(binary) !== before) throw new Error('Capability probe changed its inputs');
      return before;
    } finally { clearTimeout(timeout); }
  } catch {
    throw new Error('Requires the pinned audiodude/funes build with read-only local source protocol 1 capabilities');
  } finally { await rm(directory,{recursive:true,force:true}); }
}
