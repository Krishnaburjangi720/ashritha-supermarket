import fs from 'node:fs';
import path from 'node:path';

const outDir = path.resolve(import.meta.dirname, '..', 'out');

function flattenNextSegmentDirs(currentDir) {
  if (!fs.existsSync(currentDir)) {
    return;
  }

  for (const entry of fs.readdirSync(currentDir, { withFileTypes: true })) {
    const fullPath = path.join(currentDir, entry.name);
    if (!entry.isDirectory()) {
      continue;
    }

    if (entry.name.startsWith('__next.')) {
      const files = [];
      const walk = (dir, prefixParts) => {
        for (const inner of fs.readdirSync(dir, { withFileTypes: true })) {
          const innerPath = path.join(dir, inner.name);
          if (inner.isDirectory()) {
            walk(innerPath, [...prefixParts, inner.name]);
          } else if (inner.name.endsWith('.txt')) {
            files.push({
              src: innerPath,
              dest: path.join(
                currentDir,
                [entry.name, ...prefixParts, inner.name].join('.'),
              ),
            });
          }
        }
      };

      walk(fullPath, []);
      for (const file of files) {
        fs.copyFileSync(file.src, file.dest);
      }
      fs.rmSync(fullPath, { recursive: true, force: true });
    } else {
      flattenNextSegmentDirs(fullPath);
    }
  }
}

flattenNextSegmentDirs(outDir);
