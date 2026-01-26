import express from 'express'
const app = express()
app.get('/', (req, res) => res.json({ ok: true }))
const port = process.env.PORT ?? 3001
app.listen(port, () => console.log(`copilot listening on ${port}`))
