// Publishes dist/ to the gh-pages branch (GitHub Pages serves that branch).
import { execSync } from 'node:child_process';
import { writeFileSync } from 'node:fs';

const run = (cmd, cwd = 'dist') => execSync(cmd, { cwd, stdio: 'inherit' });
const remote = execSync('git remote get-url origin').toString().trim();
writeFileSync('dist/.nojekyll', '');
run('git init -q -b gh-pages');
run('git add -A');
run('git -c user.name=NSAkash -c user.email=NSAkash@users.noreply.github.com commit -q -m "Deploy built site"');
run(`git push -f ${remote} gh-pages`);
console.log('Pushed dist/ to gh-pages');
