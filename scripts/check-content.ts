import fs from 'fs';
import path from 'path';

const FORBIDDEN_WORDS = [
  'نضمن',
  'مضمون',
  'الأفضل',
  'رقم 1',
  'الأول في',
  'آلاف',
  '24/7',
  '٢٤/٧',
  'نسيطر',
  'حمّل الآن',
  'اطلب الآن',
  'خصم على كل',
];

const WRONG_SPELLINGS = [
  'Babbado ',
  'Babbdoo',
  'Babado ',
  'بابادوو',
];

const FORBIDDEN_TOKENS = [
  'blue-',
  'bg-blue',
  'text-blue',
  'border-blue',
  'brown',
  '#0000ff',
];

const PLACEHOLDERS = ['[FILL]', 'TODO:', 'lorem ipsum', 'Lorem ipsum'];

const REQUIRED_LOGO_FILES = [
  'public/brand/logo.svg',
  'public/brand/logo-dark.svg',
  'public/brand/logo-light.svg',
  'public/brand/logo-mark.svg',
];

let errorsCount = 0;

function reportError(file: string, message: string) {
  console.error(`❌ [CONTENT VIOLATION] in ${file}: ${message}`);
  errorsCount++;
}

// 1. Verify required logo files
for (const logoFile of REQUIRED_LOGO_FILES) {
  const fullPath = path.resolve(process.cwd(), logoFile);
  if (!fs.existsSync(fullPath)) {
    reportError(logoFile, `Required official brand logo file is missing.`);
  }
}

// 2. Scan source code files
function scanDirectory(dir: string) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== 'node_modules' && entry.name !== '.next') {
        scanDirectory(fullPath);
      }
    } else if (/\.(tsx?|css)$/.test(entry.name)) {
      // Don't scan the checker script itself
      if (entry.name === 'check-content.ts') continue;

      const content = fs.readFileSync(fullPath, 'utf8');

      // Check forbidden claims
      for (const word of FORBIDDEN_WORDS) {
        if (content.includes(word)) {
          reportError(fullPath, `Contains forbidden claim word: "${word}"`);
        }
      }

      // Check wrong brand spellings
      for (const spelling of WRONG_SPELLINGS) {
        if (content.includes(spelling)) {
          reportError(fullPath, `Contains incorrect brand spelling: "${spelling}"`);
        }
      }

      // Check forbidden color tokens
      for (const token of FORBIDDEN_TOKENS) {
        if (content.includes(token)) {
          reportError(fullPath, `Contains forbidden color token: "${token}"`);
        }
      }

      // Check placeholders
      for (const placeholder of PLACEHOLDERS) {
        if (content.includes(placeholder)) {
          reportError(fullPath, `Contains placeholder text: "${placeholder}"`);
        }
      }
    }
  }
}

scanDirectory(path.resolve(process.cwd(), 'src'));
scanDirectory(path.resolve(process.cwd(), 'app'));

if (errorsCount > 0) {
  console.error(`\n❌ Total content violations found: ${errorsCount}`);
  process.exit(1);
} else {
  console.log('✅ Content verification passed! Zero forbidden claims, spellings, or missing logos.');
  process.exit(0);
}
