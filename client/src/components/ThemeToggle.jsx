const ThemeToggle = ({ isDarkMode, onToggle }) => {
  return (
    <label
      htmlFor="darkModeToggle"
      className="relative inline-block w-16 md:w-20 h-8 md:h-10 cursor-pointer"
      aria-label="Toggle dark mode"
    >
      <input
        type="checkbox"
        id="darkModeToggle"
        checked={isDarkMode}
        onChange={onToggle}
        className="sr-only"
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault()
            onToggle()
          }
        }}
      />
      <div
        className={`absolute inset-0 rounded-full transition-all duration-300 ${
          isDarkMode
            ? 'bg-gradient-to-r from-purple-900 to-indigo-900'
            : 'bg-gradient-to-r from-indigo-500 to-purple-500'
        } shadow-lg`}
      >
        <div
          className={`absolute top-1 left-1 w-6 h-6 md:w-8 md:h-8 bg-white dark:bg-yellow-400 rounded-full transition-all duration-300 transform ${
            isDarkMode ? 'translate-x-8 md:translate-x-10' : 'translate-x-0'
          } flex items-center justify-center text-lg md:text-xl shadow-md`}
        >
          {isDarkMode ? '🌙' : '🌞'}
        </div>
      </div>
    </label>
  )
}

export default ThemeToggle
