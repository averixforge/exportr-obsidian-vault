import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const root = new URL('.', import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1');
const chatsDir = join(root, 'vault', 'AI-Chats');
const files = readdirSync(chatsDir).filter((f) => f.endsWith('.md'));
if (files.length < 3) throw new Error('Expected at least 3 sample notes in vault/AI-Chats');

for (const f of files) {
  const txt = readFileSync(join(chatsDir, f), 'utf8');
  if (!txt.startsWith('---')) throw new Error(`${f}: missing YAML frontmatter (check for BOM)`);
  for (const field of ['title:', 'platform:', 'exported_at:', 'tags:']) {
    if (!txt.includes(field)) throw new Error(`${f}: missing ${field}`);
  }
  if (!txt.includes('[!question]') || !txt.includes('[!abstract]')) {
    throw new Error(`${f}: missing Obsidian turn callouts`);
  }
}

for (const req of [
  'vault/Dashboards/AI-Chat-Index.md',
  'vault/Dashboards/Code-And-Research-MOC.md',
  'vault/Templates/AI-Chat-Note-Template.md',
  'vault/.obsidian/snippets/exportr-callouts.css',
]) {
  if (!existsSync(join(root, req))) throw new Error(`Missing required file: ${req}`);
}

console.log(`OK: validated ${files.length} sample AI-chat notes, 2 Dataview dashboards, template, and CSS snippet.`);