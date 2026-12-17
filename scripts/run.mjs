// 셸에 상관없이(Windows cmd · PowerShell · macOS) 명령을 돌린다.
//   node scripts/run.mjs --tz UTC -- jest        시간대를 바꿔 실행
//   node scripts/run.mjs --both                  API와 웹 개발 서버를 함께 실행
import { spawn } from 'node:child_process';

const args = process.argv.slice(2);
const env = { ...process.env };
const ti = args.indexOf('--tz');
if (ti >= 0) env.TZ = args[ti + 1];

const run = (cmd) => spawn(cmd, { stdio: 'inherit', shell: true, env });

if (args.includes('--both')) {
  const ps = [run('npm run dev -w api'), run('npm run dev -w web')];
  const stop = () => ps.forEach((p) => p.kill());
  process.on('SIGINT', stop);
  ps.forEach((p) => p.on('exit', (code) => { stop(); process.exitCode = code ?? 0; }));
} else {
  const di = args.indexOf('--');
  const cmd = args.slice(di + 1).join(' ');
  run(cmd).on('exit', (code) => process.exit(code ?? 1));
}
