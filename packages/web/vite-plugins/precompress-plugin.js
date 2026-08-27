import { promises as fs } from 'node:fs';
import path from 'node:path';
import { promisify } from 'node:util';
import zlib from 'node:zlib';

const brotli = promisify(zlib.brotliCompress);
const gzip = promisify(zlib.gzip);

const COMPRESSIBLE_EXTENSIONS = new Set([
  '.js',
  '.mjs',
  '.css',
  '.html',
  '.svg',
  '.json',
  '.txt',
  '.xml',
  '.webmanifest',
]);

const MIN_SIZE_BYTES = 1024;

async function listFiles(dir) {
  const entries = await fs.readdir(dir, { withFileTypes: true });
  const nested = await Promise.all(
    entries.map((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? listFiles(full) : [full];
    }),
  );
  return nested.flat();
}

async function compressFile(file) {
  const source = await fs.readFile(file);
  if (source.length < MIN_SIZE_BYTES) {
    return;
  }
  const [brotliOutput, gzipOutput] = await Promise.all([
    brotli(source, {
      params: {
        [zlib.constants.BROTLI_PARAM_QUALITY]: 11,
        [zlib.constants.BROTLI_PARAM_SIZE_HINT]: source.length,
      },
    }),
    gzip(source, { level: 9 }),
  ]);
  const writes = [];
  if (brotliOutput.length < source.length) {
    writes.push(fs.writeFile(`${file}.br`, brotliOutput));
  }
  if (gzipOutput.length < source.length) {
    writes.push(fs.writeFile(`${file}.gz`, gzipOutput));
  }
  await Promise.all(writes);
}

export default function precompressPlugin() {
  let outDir = '';
  return {
    name: 'precompress-static-assets',
    apply: 'build',
    configResolved(config) {
      outDir = path.resolve(config.root, config.build.outDir);
    },
    async closeBundle() {
      const files = await listFiles(outDir);
      const targets = files.filter((file) => {
        const ext = path.extname(file);
        return COMPRESSIBLE_EXTENSIONS.has(ext) && !file.endsWith('.map');
      });
      const CONCURRENCY = 8;
      let cursor = 0;
      await Promise.all(
        Array.from({ length: CONCURRENCY }, async () => {
          while (cursor < targets.length) {
            const file = targets[cursor];
            cursor += 1;
            await compressFile(file);
          }
        }),
      );
    },
  };
}
