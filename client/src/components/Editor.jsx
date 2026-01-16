const Editor = ({ content, onChange }) => {
  return (
    <div className="flex-1 mb-4 border-2 border-gray-300 dark:border-slate-600 rounded-lg overflow-hidden bg-gray-50 dark:bg-slate-900 transition-colors duration-300">
      <textarea
        id="textEditor"
        value={content}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Start typing or upload a file to begin editing..."
        className="w-full h-full min-h-[400px] md:min-h-[500px] p-4 md:p-6 border-none outline-none font-mono text-base md:text-lg leading-relaxed resize-y bg-white dark:bg-slate-900 text-gray-900 dark:text-slate-100 placeholder-gray-400 dark:placeholder-slate-500 transition-colors duration-300 focus:bg-gray-50 dark:focus:bg-slate-800"
      />
    </div>
  )
}

export default Editor
