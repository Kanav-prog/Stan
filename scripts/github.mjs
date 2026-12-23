import { execFileSync } from 'node:child_process'
function git(...args) {
  return execFileSync('git', args, {
    encoding: 'utf8',
    stdio: ['inherit', 'pipe', 'inherit'],
  }).trim()
}
function check(condition, message) {
  if (!condition) throw new Error(message)
}
const target = 'https://github.com/Kanav-prog/Stan.git'
check(
  git('rev-parse', '--show-toplevel').replaceAll('\\', '/') === process.cwd().replaceAll('\\', '/'),
  'Open the extracted Git project root.',
)
check(git('branch', '--show-current') === 'main', 'Switch to main first.')
check(!git('status', '--porcelain'), 'Commit or set aside changes first.')
check(+git('rev-list', '--count', 'HEAD') >= 150, 'Missing project history.')
if (!git('remote').split('\n').includes('origin')) git('remote', 'add', 'origin', target)
check(
  git('remote', 'get-url', 'origin') === target &&
    git('remote', 'get-url', '--push', 'origin') === target,
  'Unexpected origin. Check the repository URL.',
)
git('fetch', 'origin', 'main')
const remote = git('rev-parse', 'FETCH_HEAD')
if (git('rev-list', '--count', remote, '--not', 'HEAD') !== '0') {
  check(
    git('ls-tree', '-r', '--name-only', remote) === 'README.md' &&
      git('show', remote + ':README.md').trim() === '# Stan',
    'Remote has other changes. Merge manually before publishing.',
  )
  git(
    '-c',
    'user.name=Sprig Builder',
    '-c',
    'user.email=builder@sprig.invalid',
    'merge',
    '--allow-unrelated-histories',
    '--no-edit',
    '-X',
    'ours',
    remote,
    '-m',
    'Preserve the original Stan repository and add the Sprig MVP',
  )
}
git('push', '-u', 'origin', 'main')
check(
  git('ls-remote', 'origin', 'refs/heads/main').split(/\s/)[0] === git('rev-parse', 'HEAD'),
  'Could not verify remote main.',
)
console.log('Verified', git('rev-list', '--count', 'HEAD'), 'commits at', target)
