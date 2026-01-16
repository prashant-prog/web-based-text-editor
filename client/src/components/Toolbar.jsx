const Toolbar = ({ onNewFile, onUpload, onSave, onDownload }) => {
  const handleFileSelect = (e) => {
    const file = e.target.files[0]
    if (file) {
      onUpload(file)
    }
    // Reset input to allow selecting the same file again
    e.target.value = ''
  }

  return (
    <div className="flex flex-wrap gap-3 md:gap-4 mb-6 justify-center">
      <button
        onClick={onNewFile}
        className="px-4 md:px-6 py-2 md:py-3 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800"
      >
        New File
      </button>

      <label className="px-4 md:px-6 py-2 md:py-3 bg-green-600 hover:bg-green-700 dark:bg-green-500 dark:hover:bg-green-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800">
        Upload File
        <input
          type="file"
          accept=".txt"
          onChange={handleFileSelect}
          className="hidden"
        />
      </label>

      <button
        onClick={onSave}
        className="px-4 md:px-6 py-2 md:py-3 bg-orange-600 hover:bg-orange-700 dark:bg-orange-500 dark:hover:bg-orange-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800"
      >
        Save
      </button>

      <button
        onClick={onDownload}
        className="px-4 md:px-6 py-2 md:py-3 bg-purple-600 hover:bg-purple-700 dark:bg-purple-500 dark:hover:bg-purple-600 text-white font-semibold rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 dark:focus:ring-offset-slate-800"
      >
        Download
      </button>
    </div>
  )
}

export default Toolbar
