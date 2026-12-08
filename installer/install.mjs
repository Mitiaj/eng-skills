#!/usr/bin/env node
// Interactive installer: pick skills, add what they need, install them with
// `npx skills`, then offer the optional attribution hook.
//
// Usage: npx github:mitiaj/eng-skills [--source <path or owner/repo>] [--dry-run]

import { intro, outro, select, groupMultiselect, confirm, note, log, isCancel, cancel } from '@clack/prompts';
import { readFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { homedir } from 'node:os';
import { readSkills, withDependencies, hasAttributionHook, installHook } from './lib.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const args = process.argv.slice(2);
const flag = (name) => args.indexOf(name);
const source = flag('--source') >= 0 ? args[flag('--source') + 1] : 'mitiaj/eng-skills';
const dryRun = flag('--dry-run') >= 0;

function orExit(value) {
  if (isCancel(value)) {
    cancel('Nothing installed.');
    process.exit(0);
  }
  return value;
}

const deps = JSON.parse(readFileSync(join(root, 'installer', 'deps.json'), 'utf8'));
const groups = readSkills(root);
const allSkills = Object.values(groups).flat().map((s) => s.name);

intro('eng-skills');

const mode = orExit(await select({
  message: 'Which skills do you want?',
  options: [
    { value: 'all', label: 'All skills', hint: `${allSkills.length} skills` },
    { value: 'pick', label: 'Choose skills', hint: 'the skills they need are added for you' },
  ],
}));

let picked = allSkills;
if (mode === 'pick') {
  const options = {};
  for (const [group, skills] of Object.entries(groups)) {
    options[group] = skills.map((s) => ({ value: s.name, label: s.name, hint: s.hint }));
  }
  picked = orExit(await groupMultiselect({
    message: 'Pick skills. Space selects a skill. Select a group name to take the whole group.',
    options,
    required: true,
  }));
}

const { skills, neededBy } = withDependencies(picked, deps);
const added = Object.entries(neededBy);
if (added.length) {
  note(added.map(([skill, by]) => `${skill}  (needed by ${by})`).join('\n'), 'Also installing');
}

const go = orExit(await confirm({ message: `Install ${skills.length} skills for your user with npx skills?` }));
if (!go) {
  cancel('Nothing installed.');
  process.exit(0);
}

const skillArgs = mode === 'all' ? ['--skill', '*'] : skills.flatMap((s) => ['--skill', s]);
const command = ['-y', 'skills@latest', 'add', source, '-g', ...skillArgs];
if (dryRun) {
  log.info(`Dry run: npx ${command.join(' ')}`);
} else {
  const result = spawnSync('npx', command, { stdio: 'inherit' });
  if (result.status !== 0) {
    log.error('npx skills failed. Nothing more to do.');
    process.exit(result.status ?? 1);
  }
}

const settingsPath = join(homedir(), '.claude', 'settings.json');
const settingsText = existsSync(settingsPath) ? readFileSync(settingsPath, 'utf8') : '';
if (hasAttributionHook(settingsText)) {
  log.info('Your Claude Code settings already have an attribution hook. Skipped.');
} else {
  const wantHook = orExit(await confirm({
    message: 'Install the optional attribution hook for Claude Code? It blocks co-author trailers and AI credit lines in commits and MR or PR text, in every repo.',
    initialValue: false,
  }));
  if (wantHook && dryRun) {
    log.info(`Dry run: would copy the hook to ~/.claude/hooks and add it to ${settingsPath}.`);
  } else if (wantHook) {
    try {
      const { target, entry } = installHook(root, homedir());
      log.success(`Hook copied to ${target}.`);
      note(JSON.stringify(entry, null, 2), `Added to hooks.PreToolUse in ${settingsPath} (old file saved as settings.json.bak)`);
    } catch (err) {
      log.error(`Could not install the hook: ${err.message}. The README shows how to add it by hand.`);
    }
  }
}

outro('Done. Run /setup-eng-skills in each repo.');
