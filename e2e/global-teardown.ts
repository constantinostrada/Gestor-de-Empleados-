import fs from 'fs'
import path from 'path'
import { ChildProcess } from 'child_process'

const PID_FILE = path.resolve('.playwright-server.pid')
const PORT_FILE = path.resolve('.playwright-server-port')
const TEST_DB = path.resolve('data/.test-employees.json')

export default async function globalTeardown() {
  const server = (globalThis as Record<string, unknown>)
    .__PLAYWRIGHT_SERVER__ as ChildProcess | undefined

  if (server) {
    server.kill('SIGTERM')
    // Give it a moment to clean up
    await new Promise<void>(resolve => setTimeout(resolve, 500))
  } else if (fs.existsSync(PID_FILE)) {
    const pid = Number(fs.readFileSync(PID_FILE, 'utf-8').trim())
    try {
      process.kill(pid, 'SIGTERM')
    } catch {
      // Process may have already exited
    }
  }

  for (const file of [TEST_DB, PID_FILE, PORT_FILE]) {
    if (fs.existsSync(file)) {
      fs.unlinkSync(file)
    }
  }
}
