const { spawn, spawnSync } = require('child_process');
const isWin = process.platform === 'win32';

console.log('>> npm install...');
const inst = spawnSync('npm', ['install'], { stdio: 'inherit', shell: true });
if (inst.status !== 0) { console.log('npm install nije uspio'); process.exit(1); }

console.log('>> Pokrećem server...');
const server = spawn('npm', ['start'], { stdio: 'inherit', shell: true });

let cf = null;
let shown = false;

setTimeout(() => {
  console.log('>> Pokrećem cloudflared...');
  cf = spawn('cloudflared', ['tunnel', '--url', 'http://localhost:3000'], { shell: true });

  const onData = d => {
    const m = String(d).match(/https:\/\/[a-z0-9-]+\.trycloudflare\.com/);
    if (m && !shown) {
      shown = true;
      console.log('\n=========================================');
      console.log(' LINK ZA IGRAČE: ' + m[0]);
      console.log('=========================================\n');
      if (isWin) spawnSync('clip', { input: m[0], shell: true });
    }
  };
  cf.stdout.on('data', onData);
  cf.stderr.on('data', onData);
  cf.on('error', () => console.log('cloudflared nije pronađen (provjeri da je instaliran i u PATH-u)'));
}, 2000);

function kill(p) {
  if (!p || !p.pid) return;
  try {
    if (isWin) spawnSync('taskkill', ['/pid', String(p.pid), '/T', '/F'], { shell: true });
    else process.kill(p.pid);
  } catch (e) {}
}

function shutdown() {
  kill(cf);
  kill(server);
  process.exit(0);
}
process.on('SIGINT', shutdown);
process.on('SIGTERM', shutdown);
server.on('exit', shutdown);