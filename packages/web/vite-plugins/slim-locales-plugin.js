import { promises as fs } from 'node:fs';
import path from 'node:path';

async function slimLocaleFile(file) {
  const raw = await fs.readFile(file, 'utf8');
  const entries = JSON.parse(raw);
  const meaningful = Object.fromEntries(
    Object.entries(entries).filter(
      ([key, value]) => value !== key || key.includes('{'),
    ),
  );
  await fs.writeFile(file, JSON.stringify(meaningful));
}

export default function slimLocalesPlugin() {
  let outDir = '';
  return {
    name: 'slim-locale-files',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const localesDir = path.join(outDir, 'locales');
      const languages = await fs.readdir(localesDir).catch(() => []);
      await Promise.all(
        languages.map(async (language) => {
          const file = path.join(localesDir, language, 'translation.json');
          await slimLocaleFile(file).catch(() => undefined);
        }),
      );
    },
  };
}
