import { readFileSync, readdirSync, existsSync, mkdirSync, copyFileSync, chmodSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Reads skills/<group>/<skill>/SKILL.md and returns { group: [{ name, hint }] }.
export function readSkills(root) {
  const groups = {};
  const skillsDir = join(root, 'skills');
  for (const group of readdirSync(skillsDir).sort()) {
    const groupDir = join(skillsDir, group);
    for (const name of readdirSync(groupDir).sort()) {
      const file = join(groupDir, name, 'SKILL.md');
      if (!existsSync(file)) continue;
      const text = readFileSync(file, 'utf8');
      const match = text.match(/^description:\s*"?(.*?)"?\s*$/m);
      const firstSentence = match ? match[1].split(/(?<=\.)\s/)[0] : '';
      (groups[group] ??= []).push({ name, hint: firstSentence });
    }
  }
  return groups;
}

// Adds every skill that the picked skills need, directly or through another
// skill. Returns the full sorted list, and for each added skill the skill
// that needs it.
export function withDependencies(picked, deps) {
  const all = new Set(picked);
  const neededBy = {};
  const queue = [...picked];
  while (queue.length) {
    const skill = queue.shift();
    for (const dep of deps[skill] ?? []) {
      if (all.has(dep)) continue;
      all.add(dep);
      neededBy[dep] = skill;
      queue.push(dep);
    }
  }
  return { skills: [...all].sort(), neededBy };
}

const HOOK_NAME = 'block-attribution.sh';

// True when settings.json already runs a hook that blocks attribution lines.
export function hasAttributionHook(settingsText) {
  return /block-attribution|block-coauthor/.test(settingsText);
}

// Copies the hook script to <home>/.claude/hooks and adds it to the
// PreToolUse hooks in <home>/.claude/settings.json. Keeps every other
// setting, and saves the old file as settings.json.bak.
export function installHook(root, home) {
  const claudeDir = join(home, '.claude');
  const hooksDir = join(claudeDir, 'hooks');
  const target = join(hooksDir, HOOK_NAME);
  mkdirSync(hooksDir, { recursive: true });
  copyFileSync(join(root, 'skills', 'engineering', 'no-commit-attribution', 'scripts', HOOK_NAME), target);
  chmodSync(target, 0o755);

  const settingsPath = join(claudeDir, 'settings.json');
  const before = existsSync(settingsPath) ? readFileSync(settingsPath, 'utf8') : '{}';
  const settings = JSON.parse(before);
  const entry = {
    matcher: 'Bash',
    hooks: [{ type: 'command', command: `"$HOME/.claude/hooks/${HOOK_NAME}"` }],
  };
  settings.hooks ??= {};
  settings.hooks.PreToolUse ??= [];
  settings.hooks.PreToolUse.push(entry);
  if (existsSync(settingsPath)) writeFileSync(settingsPath + '.bak', before);
  writeFileSync(settingsPath, JSON.stringify(settings, null, 2) + '\n');
  return { target, settingsPath, entry };
}
