import { useState, useEffect } from 'react'
import Editor from './components/Editor'
import Toolbar from './components/Toolbar'
import ThemeToggle from './components/ThemeToggle'

function App() {
  const [content, setContent] = useState('')
  const [fileName, setFileName] = useState('untitled.txt')
  const [isDarkMode, setIsDarkMode] = useState(false)

  // Load dark mode preference from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme')
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true)
      document.documentElement.classList.add('dark')
    } else {
      setIsDarkMode(false)
      document.documentElement.classList.remove('dark')
    }
  }, [])

  // Handle theme toggle
  const handleThemeToggle = () => {
    const newTheme = !isDarkMode
    setIsDarkMode(newTheme)
    
    if (newTheme) {
      document.documentElement.classList.add('dark')
      localStorage.setItem('theme', 'dark')
    } else {
      document.documentElement.classList.remove('dark')
      localStorage.setItem('theme', 'light')
    }
  }

  // Handle new file
  const handleNewFile = () => {
    setContent('')
    setFileName('untitled.txt')
  }

  // Handle file upload
  const handleFileUpload = async (file) => {
    if (!file.name.toLowerCase().endsWith('.txt')) {
      alert('Please upload a .txt file')
      return
    }

    const formData = new FormData()
    formData.append('file', file)

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        throw new Error('Upload failed')
      }

      const data = await response.json()
      setContent(data.content)
      setFileName(data.filename)
    } catch (error) {
      console.error('Error uploading file:', error)
      alert('Error uploading file. Please try again.')
    }
  }

  // Handle save to server
  const handleSave = async () => {
    try {
      const response = await fetch('/api/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          filename: fileName,
          content: content,
        }),
      })

      if (!response.ok) {
        throw new Error('Save failed')
      }

      const data = await response.json()
      alert(`File saved successfully as ${data.filename}`)
      setFileName(data.filename)
    } catch (error) {
      console.error('Error saving file:', error)
      alert('Error saving file. Please try again.')
    }
  }

  // Handle download
  const handleDownload = () => {
    if (!content.trim() && fileName === 'untitled.txt') {
      const confirmDownload = confirm('The editor is empty. Do you want to download an empty file?')
      if (!confirmDownload) {
        return
      }
    }

    const blob = new Blob([content], { type: 'text/plain' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = fileName
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 flex flex-col p-4 md:p-6 lg:p-8 transition-colors duration-300">
      <div className="max-w-6xl w-full mx-auto bg-white dark:bg-slate-800 rounded-xl shadow-2xl p-6 md:p-8 lg:p-10 flex flex-col flex-1 transition-colors duration-300">
        {/* Header */}
        <header className="text-center mb-6 pb-6 border-b-2 border-gray-200 dark:border-slate-700 transition-colors duration-300">
          <div className="flex justify-between items-center flex-wrap gap-4">
            <div className="flex-1">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-indigo-600 dark:text-indigo-400 mb-2 transition-colors duration-300">
                Text Editor
              </h1>
              <p className="text-gray-600 dark:text-slate-400 text-sm md:text-base transition-colors duration-300">
                Create, edit, and save your text files
              </p>
            </div>
            <ThemeToggle isDarkMode={isDarkMode} onToggle={handleThemeToggle} />
          </div>
        </header>

        {/* Toolbar */}
        <Toolbar
          onNewFile={handleNewFile}
          onUpload={handleFileUpload}
          onSave={handleSave}
          onDownload={handleDownload}
        />

        {/* Editor */}
        <Editor content={content} onChange={setContent} />

        {/* File Info */}
        <div className="mt-4 p-3 bg-gray-50 dark:bg-slate-900 rounded-lg border border-gray-200 dark:border-slate-700 transition-colors duration-300">
          <span className="text-sm text-gray-600 dark:text-slate-400 font-medium">
            {fileName === 'untitled.txt' ? 'No file loaded' : `Editing: ${fileName}`}
          </span>
        </div>
      </div>

      {/* Footer */}
      <footer className="text-center py-6 text-white dark:text-slate-300 text-sm transition-colors duration-300">
        <p className="opacity-90">© 2026 Prashant Sharma. All rights reserved.</p>
      </footer>
    </div>
  )
}

export default App
