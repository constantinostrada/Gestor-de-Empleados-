import { spawn } from 'child_process'
import fs from 'fs'
import net from 'net'
import path from 'path'

export const SERVER_PORT_FILE = path.resolve('.playwright-server-port')
const PID_FILE = path.resolve('.playwright-server.pid')
const READY_TIMEOUT = 15_000
const TEST_DB = path.resolve('data/.test-employees.json')

function getFreePort(): Promise<number> {
  return new Promise((resolve, reject) => {
    const server = net.createServer()
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address()
      if (!addr || typeof addr === 'string') return reject(new Error('No address'))
      const port = addr.port
      server.close(() => resolve(port))
    })
    server.on('error', reject)
  })
}

function waitForServer(url: string, timeout: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const start = Date.now()
    const attempt = () => {
      fetch(`${url}/health`)
        .then(res => {
          if (res.ok) return resolve()
          else schedule()
        })
        .catch(() => schedule())
    }
    const schedule = () => {
      if (Date.now() - start > timeout) {
        return reject(
          new Error(`Server at ${url} did not start within ${timeout}ms`)
        )
      }
      setTimeout(attempt, 250)
    }
    attempt()
  })
}

export default async function globalSetup() {
  // Ensure test data directory exists and start with empty store
  fs.mkdirSync(path.dirname(TEST_DB), { recursive: true })
  fs.writeFileSync(TEST_DB, '[]')

  // Pick a free port to avoid conflicts
  const port = await getFreePort()
  const baseUrl = `http://localhost:${port}`

  // Persist port so tests can read it
  fs.writeFileSync(SERVER_PORT_FILE, String(port))

  const server = spawn('npx', ['tsx', 'server/index.ts'], {
    env: {
      ...process.env,
      PORT: String(port),
      DB_PATH: TEST_DB,
    },
    stdio: 'pipe',
    detached: false,
  })

  server.stdout?.on('data', (d: Buffer) => process.stdout.write(d))
  server.stderr?.on('data', (d: Buffer) => process.stderr.write(d))

  if (server.pid !== undefined) {
    fs.writeFileSync(PID_FILE, String(server.pid))
  }

  // Store reference so teardown can kill the process
  ;(globalThis as Record<string, unknown>).__PLAYWRIGHT_SERVER__ = server

  await waitForServer(baseUrl, READY_TIMEOUT)

  console.log(`\n✅ API server started on ${baseUrl}`)
}
