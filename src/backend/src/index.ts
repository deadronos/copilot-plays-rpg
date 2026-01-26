import express from 'express'
import cors from 'cors'
import { sharedHello } from '@copilot-plays-rpg/shared'

const app = express()
app.use(cors())

app.get('/', (req, res) => {
  res.json({ message: sharedHello() })
})

const port = process.env.PORT ?? 3000
app.listen(port, () => console.log(`backend listening on ${port}`))
