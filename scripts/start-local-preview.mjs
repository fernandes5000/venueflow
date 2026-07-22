import { spawn } from 'node:child_process';

const pnpmCommand = process.platform === 'win32' ? 'pnpm.cmd' : 'pnpm';
const services = [
  spawn(pnpmCommand, ['--dir', 'api', 'start:prod'], {
    env: process.env,
    stdio: 'inherit',
  }),
  spawn(pnpmCommand, ['serve:ssr:venueflow'], {
    env: {
      ...process.env,
      API_URL: process.env['API_URL'] ?? 'http://localhost:3000/api',
      PORT: process.env['PORT'] ?? '4200',
    },
    stdio: 'inherit',
  }),
];

let shuttingDown = false;

function stopServices(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  services.forEach((service) => service.kill(signal));
}

for (const service of services) {
  service.on('exit', (code, signal) => {
    if (shuttingDown) return;
    stopServices('SIGTERM');
    process.exitCode = code ?? (signal ? 1 : 0);
  });
}

process.once('SIGINT', () => stopServices('SIGINT'));
process.once('SIGTERM', () => stopServices('SIGTERM'));
