import fs from 'node:fs';
import path from 'node:path';
const projectRoot = path.resolve(process.argv[2] ?? process.cwd());
const backupsRoot = path.join(path.dirname(projectRoot), 'morventic7-globe-backups');
if (!fs.existsSync(backupsRoot)) throw new Error('No globe backups found.');
const backupName = process.argv[3] || fs.readdirSync(backupsRoot).filter(x => fs.existsSync(path.join(backupsRoot,x,'manifest.json'))).sort().at(-1);
if (!backupName) throw new Error('No complete backup available.');
const backup = path.join(backupsRoot, backupName);
const manifest = JSON.parse(fs.readFileSync(path.join(backup,'manifest.json'),'utf8'));
if (path.resolve(manifest.projectRoot) !== projectRoot) throw new Error('Backup belongs to a different project root.');
for (const [from, to] of [['Experience.jsx','src/Experience.jsx'],['brand-theme.css','src/brand-theme.css']]) {
  fs.copyFileSync(path.join(backup,from),path.join(projectRoot,to));
}
console.log(`GLOBE_MOTION_ROLLBACK_PASS\nRestored from ${backup}`);
