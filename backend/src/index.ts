import express from 'express'
import cors from 'cors'
import bodyParser from 'body-parser'
import calcRouter from './controllers/calcController'

const app = express()
app.use(cors({ origin: process.env.ALLOWED_ORIGIN || '*' }))
app.use(bodyParser.json())

app.use('/api', calcRouter)

const PORT = process.env.PORT ? Number(process.env.PORT) : 8080
app.listen(PORT, () => console.log(`API listening on ${PORT}`))
