import express from 'express'
import cors from 'cors'
import employeesRouter from './routes/employees'

const app = express()
const PORT = process.env.PORT ? Number(process.env.PORT) : 4000

app.use(cors())
app.use(express.json())

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' })
})

app.use('/employees', employeesRouter)

app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`)
})

export default app
