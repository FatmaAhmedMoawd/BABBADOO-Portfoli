import fs from 'fs';
import path from 'path';

const REQUIRED_FILES = [
  'public/brand/logo.svg',
  'public/brand/logo-dark.svg',
  'public/brand/logo-light.svg',
  'public/brand/logo-mark.svg',
];

let failed = false;

for (const file of REQUIRED_FILES) {
  const filePath = path.resolve(process.cwd(), file);
  if (!fs.existsSync(filePath)) {
    console.error(`Missing asset: ${file}`);
    failed = true;
  }
}

if (failed) {
  process.exit(1);
} else {
  console.log('✅ All required brand assets exist.');
  process.exit(0);
}
