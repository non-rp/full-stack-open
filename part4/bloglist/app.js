import express from 'express'
import blogRouter from './controllers/blog.js'
import mongoose from 'mongoose'
import { MONGODB_URI } from './utils/config.js'

mongoose.connect(MONGODB_URI, { family: 4 })

const app = express()

app.use(express.json())
app.use('/api/blogs/', blogRouter)

export default app