// Loads the Ollama credential and the chat workflow into n8n, then publishes the workflow.
import { spawnSync } from 'node:child_process';
import { mkdtempSync, readFileSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { root, config, n8nBin, n8nEnv } from './common.mjs';

const tmp = mkdtempSync(path.join(os.tmpdir(), 'noder-'));
const fill = (name) => {
  const text = readFileSync(path.join(root, 'n8n', name), 'utf8')
    .replaceAll('__MODEL__', config.model)
    .replaceAll('__OLLAMA_URL__', config.ollamaUrl);
  const out = path.join(tmp, name);
  writeFileSync(out, text);
  return out;
};
const n8n = (...args) => {
  console.log(`> n8n ${args.join(' ')}`);
  const r = spawnSync(process.execPath, [n8nBin, ...args], { env: n8nEnv, stdio: 'inherit' });
  if (r.status !== 0) process.exit(r.status ?? 1);
};

n8n('import:credentials', `--input=${fill('credentials.json')}`);
n8n('import:workflow', `--input=${fill('workflow.json')}`);
n8n('publish:workflow', '--id=noderChatAgent01');
console.log(`\nDone. Model: ${config.model}\nRun "npm start" next.`);
