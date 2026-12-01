import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

export const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const config = JSON.parse(readFileSync(path.join(root, 'config.json'), 'utf8'));
if (process.env.NODER_MODEL) config.model = process.env.NODER_MODEL;
if (process.env.OLLAMA_URL) config.ollamaUrl = process.env.OLLAMA_URL;

export const n8nBin = path.join(root, 'node_modules', 'n8n', 'bin', 'n8n');
export const n8nEnv = {
  ...process.env,
  N8N_USER_FOLDER: path.join(root, 'data'),
  N8N_PORT: String(config.n8nPort),
  N8N_LISTEN_ADDRESS: '127.0.0.1',
  N8N_DIAGNOSTICS_ENABLED: 'false',
  N8N_VERSION_NOTIFICATIONS_ENABLED: 'false',
};
