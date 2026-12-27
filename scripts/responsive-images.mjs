// Run from the repository root with ImageMagick installed.
import { execFileSync } from 'node:child_process';
import { mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, relative, sep } from 'node:path';

const variants = {
  productswebp: [240, 480, 960],
  blogs: [480, 960],
  visualaidswebp: [960],
};

function generate(input) {
  const [folder, file, extra] = relative('public', input).split(sep);
  if (!Object.hasOwn(variants, folder) || extra !== undefined || !file?.endsWith('.webp')) {
    throw new Error('Choose a .webp file directly inside public/productswebp, public/blogs or public/visualaidswebp.');
  }
  const url = `/${folder}/${file}`;
  const source = 'public' + url;
  if (!statSync(source).isFile()) throw new Error(`Expected an image file at ${source}`);

  const metadata = 'src/app/data/image-dimensions.ts';
  const original = readFileSync(metadata, 'utf8');
  const newline = original.includes('\r\n') ? '\r\n' : '\n';
  const lines = original.split(newline);
  const end = lines.lastIndexOf('};');
  if (end < 0 || !original.includes('export const imageDimensions:')) {
    throw new Error(`Unexpected format in ${metadata}`);
  }

  const size = execFileSync('identify', ['-ping', '-format', '%w %h\n', source], {
    encoding: 'utf8',
  }).trim();
  if (!/^[1-9]\d* [1-9]\d*$/.test(size)) throw new Error('Expected a single static image.');
  const [width, height] = size.split(' ').map(Number);
  const widths = variants[folder].filter(w => w < width);
  const outputs = widths.flatMap(w => {
    const output = `public/responsive/${w}${url}`;
    mkdirSync(dirname(output), { recursive: true });
    return ['(', '+clone', '-resize', w + 'x', '-strip', '-quality', '84',
      '-write', output, '+delete', ')'];
  });
  if (outputs.length) execFileSync('convert', [source, ...outputs, 'null:']);

  // Keep every other entry intact, including when replacing an existing image.
  const key = JSON.stringify(url) + ':';
  const index = lines.findIndex(line => line.trimStart().startsWith(key));
  const entry = `  ${key} [${width}, ${height}],`;
  if (index === -1) lines.splice(end, 0, entry);
  else lines[index] = entry;
  const updated = lines.join(newline);
  if (updated !== original) writeFileSync(metadata, updated);
  console.log(`${source} (${width}x${height}) — responsive widths: ${widths.join(', ') || 'none needed'}`);
}

try {
  if (process.argv.length !== 3) {
    throw new Error('Pass exactly one image. Example: npm run images -- public/productswebp/AZIRAP-500.webp');
  }
  generate(process.argv[2]);
} catch (error) {
  console.error(error.message);
  process.exitCode = 1;
}
