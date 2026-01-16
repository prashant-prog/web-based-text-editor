import express from 'express'
import cors from 'cors'
import multer from 'multer'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const app = express()
const PORT = process.env.PORT || 5000

// Middleware
app.use(cors())
app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Ensure uploads directory exists
const uploadsDir = path.join(__dirname, 'uploads')
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true })
}

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir)
  },
  filename: (req, file, cb) => {
    // Preserve original filename
    cb(null, file.originalname)
  },
})

const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    // Only accept .txt files
    if (path.extname(file.originalname).toLowerCase() === '.txt') {
      cb(null, true)
    } else {
      cb(new Error('Only .txt files are allowed'), false)
    }
  },
  limits: {
    fileSize: 10 * 1024 * 1024, // 10MB limit
  },
})

// API Routes

// POST /api/save - Save text content as a .txt file
app.post('/api/save', (req, res) => {
  try {
    const { filename, content } = req.body

    if (!filename || content === undefined) {
      return res.status(400).json({ error: 'Filename and content are required' })
    }

    // Sanitize filename
    const sanitizedFilename = filename.replace(/[^a-zA-Z0-9._-]/g, '_')
    const filePath = path.join(uploadsDir, sanitizedFilename)

    // Ensure filename ends with .txt
    const finalFilename = sanitizedFilename.endsWith('.txt')
      ? sanitizedFilename
      : `${sanitizedFilename}.txt`
    const finalFilePath = path.join(uploadsDir, finalFilename)

    // Write file
    fs.writeFileSync(finalFilePath, content, 'utf8')

    res.json({
      success: true,
      filename: finalFilename,
      message: 'File saved successfully',
    })
  } catch (error) {
    console.error('Error saving file:', error)
    res.status(500).json({ error: 'Failed to save file' })
  }
})

// POST /api/upload - Upload existing .txt file
app.post('/api/upload', upload.single('file'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' })
    }

    const filePath = path.join(uploadsDir, req.file.filename)

    // Read file content
    const content = fs.readFileSync(filePath, 'utf8')

    res.json({
      success: true,
      filename: req.file.filename,
      content: content,
      message: 'File uploaded successfully',
    })
  } catch (error) {
    console.error('Error uploading file:', error)
    res.status(500).json({ error: 'Failed to upload file' })
  }
})

// GET /api/download/:filename - Download file
app.get('/api/download/:filename', (req, res) => {
  try {
    const filename = req.params.filename
    const filePath = path.join(uploadsDir, filename)

    // Security check: ensure file exists and is within uploads directory
    if (!fs.existsSync(filePath)) {
      return res.status(404).json({ error: 'File not found' })
    }

    // Verify the resolved path is within uploads directory
    const resolvedPath = path.resolve(filePath)
    const resolvedUploadsDir = path.resolve(uploadsDir)
    if (!resolvedPath.startsWith(resolvedUploadsDir)) {
      return res.status(403).json({ error: 'Access denied' })
    }

    res.download(filePath, filename, (err) => {
      if (err) {
        console.error('Error downloading file:', err)
        res.status(500).json({ error: 'Failed to download file' })
      }
    })
  } catch (error) {
    console.error('Error downloading file:', error)
    res.status(500).json({ error: 'Failed to download file' })
  }
})

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Server is running' })
})

// Start server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`)
  console.log(`Uploads directory: ${uploadsDir}`)
})
