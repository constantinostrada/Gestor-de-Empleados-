import express, { Request, Response, NextFunction } from 'express'
import employeesRouter from './routes/employees'

const app = express()
const PORT = process.env.PORT ? parseInt(process.env.PORT, 10) : 4000

// ─── Middleware ───────────────────────────────────────────────────────────────

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// ─── Routes ───────────────────────────────────────────────────────────────────

app.use('/employees', employeesRouter)

// ─── 404 handler ─────────────────────────────────────────────────────────────

app.use((_req: Request, res: Response) => {
  res.status(404).json({
    success: false,
    error: 'Route not found',
  })
})

// ─── Global error handler ─────────────────────────────────────────────────────

// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error('[Error]', err.message)
  res.status(500).json({
    success: false,
    error: 'Internal server error',
  })
})

// ─── Start ────────────────────────────────────────────────────────────────────

app.listen(PORT, () => {
  console.log(`✅  Employee API running on http://localhost:${PORT}`)
  console.log(`   GET    /employees`)
  console.log(`   GET    /employees/:id`)
  console.log(`   POST   /employees`)
  console.log(`   PUT    /employees/:id`)
  console.log(`   DELETE /employees/:id`)
})

export default app
