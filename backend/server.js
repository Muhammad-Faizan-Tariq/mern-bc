import dotenv from 'dotenv'
dotenv.config()

import express from 'express'
import cors from 'cors'
import tokenRoutes from './routes/token.js'
import errorHandler from './middlewares/errorHandler.js'
import notFound from './middlewares/notFound.js'
import { logRequest } from './utils/logger.js'
import logger from './utils/logger.js'

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Request logging middleware
app.use(logRequest)

// Routes
app.use('/api', tokenRoutes)

// Health check endpoint
app.get('/health', (req, res) => {
  res.status(200).json({
    success: true,
    message: 'Server is running',
    timestamp: new Date().toISOString()
  })
})

// Handle 404 for API routes
app.use('/api', notFound)

// Global error handler (must be last)
app.use(errorHandler)

const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  logger.info(`🚀 Server is running on port ${PORT}`)
})