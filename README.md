# Noder

A chat web page backed by an [n8n](https://n8n.io) AI agent that talks to a model running locally in [Ollama](https://ollama.com). Everything runs on your own computer.

```
Browser (localhost:8080)  ->  n8n agent workflow (localhost:5678)  ->  Ollama (localhost:11434)
```

## Run it on Windows

1. Double-click `setup.bat`. It installs Ollama and Node.js if they are missing (run it a second time if it asks), downloads the model (about 6 GB), installs n8n and loads the workflow.
2. Double-click `start.bat`. The chat page opens at http://localhost:8080 after n8n has started.

## Run it on macOS or Linux

Install Ollama and Node.js 24 or newer, then:

```
ollama pull "$(node -p "require('./config.json').model")"
npm install
npm run setup
npm start
```

## Changing things

- **Model:** edit `model` in `config.json` to any Ollama model name, pull it with `ollama pull <name>`, and run `npm run setup` again.
- **Agent behaviour:** open the n8n editor at http://localhost:5678 (it asks you to create a local account the first time), open "Noder chat agent", and edit the Agent node's system message or attach tools to it. Publish the workflow after editing.
- **Page:** `site/index.html` is a single file with no build step.

## What is in here

| Path | Purpose |
|---|---|
| `n8n/workflow.json` | Chat trigger -> AI Agent, with an Ollama chat model and a 10-message memory |
| `n8n/credentials.json` | The Ollama connection (a local URL, no secret) |
| `scripts/setup.mjs` | Imports the credential and workflow into n8n and publishes the workflow |
| `scripts/start.mjs` | Starts n8n and serves the chat page |
| `site/index.html` | The chat page |
| `data/` | n8n's local database, created on first run and not committed |

n8n and the page listen on `127.0.0.1` only, so they are not reachable from other machines.
