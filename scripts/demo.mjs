import { spawn } from 'node:child_process'
const server = spawn(
  process.execPath,
  ['node_modules/next/dist/bin/next', 'dev', '--webpack', '-H', '127.0.0.1', '-p', '3000'],
  {
    stdio: 'inherit',
    env: {
      ...process.env,
      APP_URL: 'http://127.0.0.1:3000',
      LOCAL_DEMO: 'true',
      DATA_DIR: 'data/demo',
      OPENAI_API_KEY: '',
      STRIPE_SECRET_KEY: '',
    },
  },
)
server.on('exit', (code) => (process.exitCode = code || 0))
