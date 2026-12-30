import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const projectRoot = path.resolve(process.argv[2] ?? process.cwd());
const skipChecks = process.argv.includes('--skip-checks');
const files = ['src/Experience.jsx', 'src/brand-theme.css'];
const [jsxPath, cssPath] = files.map(f => path.join(projectRoot, f));
for (const file of [jsxPath, cssPath]) {
  if (!fs.existsSync(file)) throw new Error(`Missing project file: ${file}\nRun this against your Morventic7 React app root.`);
}
const read = (file) => fs.readFileSync(file, 'utf8');
const source = read(jsxPath);
const style = read(cssPath);
if (source.includes('className="earth-map-track"')) {
  console.log('Globe motion is already installed. No files changed.');
  process.exit(0);
}

const svgTag = '<svg viewBox="0 0 480 350" fill="none">';
if (source.split(svgTag).length !== 2) throw new Error('Expected original export globe SVG not found exactly once. No files changed.');
const landOpen = '              <g fill="url(#land)">';
const landClose = '              </g>';
const begin = source.indexOf(landOpen);
const end = source.indexOf(landClose, begin + landOpen.length);
if (begin === -1 || end === -1 || source.indexOf(landOpen, begin + 1) !== -1) {
  throw new Error('Expected original SVG continent group not found exactly once. No files changed.');
}
const body = source.slice(begin + landOpen.length, end).replace(/^\r?\n/, '').replace(/\s+$/, '');
if ((body.match(/<path\b/g) ?? []).length < 2 || body.includes('<g')) {
  throw new Error('Globe markup differs from the approved source. No files changed.');
}
const newGroup = [
  '              <g className="earth-map-track" fill="url(#land)">',
  '                {[0, 360].map((offset) => (',
  '                  <g key={offset} transform={`translate(${offset} 0)`}>',
  body,
  '                  </g>',
  '                ))}',
  '              </g>',
].join('\n');
let newSource = source.replace(svgTag, '<svg className="route-globe" viewBox="0 0 480 350" fill="none">');
newSource = newSource.slice(0, newSource.indexOf(landOpen)) + newGroup + newSource.slice(newSource.indexOf(landClose, newSource.indexOf(landOpen) + landOpen.length) + landClose.length);

const marker = '/* MORVENTIC_EXPORT_GLOBE_MOTION_V1 */';
if (style.includes(marker)) throw new Error('Globe CSS already present; source needs review. No files changed.');
const globeCSS = `
${marker}
/* Outside sways from one side to the other, like a floating globe.
   Geography glides behind the circular clipping mask for an actual spinning-sphere impression.
   One full world period = the horizontal width of each repeated world map. */
.route-art .route-globe,
.route-art .earth-map-track { will-change: transform; }
@keyframes mr-globe-come-go {
  0%, 100% { transform: translate3d(-16px, 2px, 0); }
  50% { transform: translate3d(16px, -6px, 0); }
}
@keyframes mr-globe-world-rotate {
  from { transform: translateX(0); }
  to { transform: translateX(-360px); }
}
@media (prefers-reduced-motion: no-preference) {
  html[data-motion="on"] .route-art .route-globe {
    animation: mr-globe-come-go 8s ease-in-out infinite;
  }
  html[data-motion="on"] .route-art .earth-map-track {
    animation: mr-globe-world-rotate 26s linear infinite;
  }
}
html[data-motion="off"] .route-art .route-globe,
html[data-motion="off"] .route-art .earth-map-track {
  animation: none !important;
  transform: none !important;
}
@media (prefers-reduced-motion: reduce) {
  .route-art .route-globe, .route-art .earth-map-track {
    animation: none !important;
    transform: none !important;
  }
}
/* END_MORVENTIC_EXPORT_GLOBE_MOTION_V1 */
`;
const newStyle = style.trimEnd() + '\n' + globeCSS;
if (!newSource.includes('className="earth-map-track"') || !newStyle.includes('mr-globe-world-rotate')) {
  throw new Error('Patch integrity check failed. No files changed.');
}

const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
const backup = path.join(path.dirname(projectRoot), 'morventic7-globe-backups', timestamp);
fs.mkdirSync(backup, { recursive: true });
fs.writeFileSync(path.join(backup, 'Experience.jsx'), source, 'utf8');
fs.writeFileSync(path.join(backup, 'brand-theme.css'), style, 'utf8');
fs.writeFileSync(path.join(backup, 'manifest.json'), JSON.stringify({ projectRoot, date: new Date().toISOString(), files }, null, 2), 'utf8');
try {
  fs.writeFileSync(jsxPath, newSource, 'utf8');
  fs.writeFileSync(cssPath, newStyle, 'utf8');
  if (!skipChecks) {
    const npm = process.platform === 'win32' ? 'npm.cmd' : 'npm';
    for (const args of [['run','check'], ['run','build']]) {
      console.log(`Running npm ${args.join(' ')} ...`);
      execFileSync(npm, args, { cwd: projectRoot, stdio: 'inherit' });
    }
  }
  console.log(`\nGLOBE_MOTION_PATCH_PASS\nBackup: ${backup}`);
  console.log('Globe: side-to-side motion, rotating inner world map, pause/resume and reduced-motion support.');
} catch (err) {
  fs.writeFileSync(jsxPath, source, 'utf8');
  fs.writeFileSync(cssPath, style, 'utf8');
  console.error('PATCH_ROLLED_BACK: build/check failed, originals restored from backup.');
  throw err;
}
