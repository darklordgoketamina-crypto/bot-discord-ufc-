import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

const DATA_DIR = path.resolve('data');
const CONFIG_PATH = path.join(DATA_DIR, 'guild-config.json');

function ensureStore() {
  if (!existsSync(DATA_DIR)) {
    mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!existsSync(CONFIG_PATH)) {
    writeFileSync(CONFIG_PATH, JSON.stringify({}, null, 2), 'utf8');
  }
}

function readStore() {
  ensureStore();
  return JSON.parse(readFileSync(CONFIG_PATH, 'utf8'));
}

function writeStore(data) {
  ensureStore();
  writeFileSync(CONFIG_PATH, JSON.stringify(data, null, 2), 'utf8');
}

export function setGuildChannel(guildId, channelId) {
  const config = readStore();
  config[guildId] = { channelId };
  writeStore(config);
}

export function getGuildChannel(guildId) {
  const config = readStore();
  return config[guildId]?.channelId;
}
