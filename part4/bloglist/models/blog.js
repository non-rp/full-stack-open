import mongoose from 'mongoose'
import {MONGODB_URI} from '../utils/config.js'

mongoose.connect(MONGODB_URI, { family: 4 })

const blogSchema = mongoose.Schema({
  title: String,
  author: String,
  url: String,
  likes: Number,
})

const Blog = mongoose.model('Blog', blogSchema)

export default Blog