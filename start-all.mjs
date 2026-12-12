import { spawn } from 'node:child_process';
const run = (args) => spawn('npm', args, { stdio: 'inherit', shell: true });
run(['run', 'api']);
run(['run', 'dev']);
