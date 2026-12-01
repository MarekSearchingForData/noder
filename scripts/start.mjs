// Starts n8n and a small static server for the chat page.
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { root, config, n8nBin, n8nEnv } from './common.mjs';

const n8n = spawn(process.execPath, [n8nBin, 'start'], { env: n8nEnv, stdio: 'inherit' });
n8n.on('exit', (code) => process.exit(code ?? 0));
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => n8n.kill(sig));

const types = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css' };
const siteDir = path.join(root, 'site');
createServer(async (req, res) => {
  const url = new URL(req.url, 'http://x');
  if (url.pathname === '/config.json') {
    res.writeHead(200, { 'content-type': 'application/json' });
    return res.end(JSON.stringify({
      chatUrl: `http://localhost:${config.n8nPort}/webhook/noder-chat/chat`,
      model: config.model,
    }));
  }
  const file = path.join(siteDir, path.normalize(url.pathname === '/' ? 'index.html' : url.pathname));
  if (!file.startsWith(siteDir)) { res.writeHead(403); return res.end(); }
  try {
    const body = await readFile(file);
    res.writeHead(200, { 'content-type': types[path.extname(file)] ?? 'application/octet-stream' });
    res.end(body);
  } catch {
    res.writeHead(404); res.end('Not found');
  }
}).listen(config.sitePort, '127.0.0.1', () => {
  console.log(`\nChat page:  http://localhost:${config.sitePort}\nn8n editor: http://localhost:${config.n8nPort}\n`);
});
