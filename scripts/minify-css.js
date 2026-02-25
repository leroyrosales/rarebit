import { readFileSync, writeFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import CleanCSS from 'clean-css';

/* Only minify in CI so the repo keeps readable CSS; deploy gets minified copy. */
if (!process.env.CI) {
  console.log('Skipping CSS minify (run in CI for production).');
  process.exit(0);
}

const __dirname = dirname(fileURLToPath(import.meta.url));
const cssPath = join(__dirname, '..', 'src', 'css', 'index.css');
const css = readFileSync(cssPath, 'utf8');
const { styles } = new CleanCSS({ level: 2 }).minify(css);
writeFileSync(cssPath, styles);
