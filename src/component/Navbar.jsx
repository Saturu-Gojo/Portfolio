import { useState, useEffect } from "react"

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [darkMode, setDarkMode] = useState(
    () => localStorage.getItem("theme") !== "light"
  )

  // Apply theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark")
      localStorage.setItem("theme", "dark")
    } else {
      document.documentElement.classList.remove("dark")
      localStorage.setItem("theme", "light")
    }
  }, [darkMode])

  return (
    <nav className="fixed w-full bg-white dark:bg-slate-900/90 backdrop-blur z-50">

      <div className="max-w-6xl mx-auto flex justify-between items-center p-4">

        {/* Logo */}

        <h1 className="text-xl font-bold text-indigo-500 dark:text-indigo-400">
          Prashasth Singh
        </h1>

        {/* Desktop Menu */}

        <div className="hidden md:flex space-x-6 text-black dark:text-gray-200">

          <a href="#about" className="hover:text-indigo-500 transition">About</a>
          <a href="#achievements" className="hover:text-indigo-500 transition">Achievements</a>
          <a href="#skills" className="hover:text-indigo-500 transition">Skills</a>
          <a href="#experience" className="hover:text-indigo-500 transition">Experience</a>
          <a href="#projects" className="hover:text-indigo-500 transition">Projects</a>
          <a href="#education" className="hover:text-indigo-500 transition">Education</a>
          <a href="#contact" className="hover:text-indigo-500 transition">Contact</a>

          <a
            href="https://linkedin.com/in/prashasth-singh-059610358/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-500 dark:text-blue-400"
          >
            LinkedIn
          </a>

        </div>

        {/* Right Side Buttons */}

        <div className="flex items-center gap-4">

          {/* Theme Toggle */}

          <button
            onClick={() => setDarkMode(!darkMode)}
            className="text-xl"
          >
            {darkMode ? "🌞" : "🌙"}
          </button>

          {/* Mobile Menu Button */}

          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>

        </div>

      </div>

      {/* Mobile Menu */}

      {open && (
        <div className="md:hidden bg-white dark:bg-slate-900 px-6 pb-4 space-y-4 text-black dark:text-gray-200">

          <a href="#about" onClick={() => setOpen(false)} className="block">About</a>
          <a href="#achievements" onClick={() => setOpen(false)} className="block">Achievements</a>
          <a href="#skills" onClick={() => setOpen(false)} className="block">Skills</a>
          <a href="#experience" onClick={() => setOpen(false)} className="block">Experience</a>
          <a href="#projects" onClick={() => setOpen(false)} className="block">Projects</a>
          <a href="#education" onClick={() => setOpen(false)} className="block">Education</a>
          <a href="#contact" onClick={() => setOpen(false)} className="block">Contact</a>

          <a
            href="https://linkedin.com/in/prashasth-singh-059610358/"
            target="_blank"
            rel="noopener noreferrer"
            className="block text-blue-500 dark:text-blue-400"
          >
            LinkedIn
          </a>

        </div>
      )}

    </nav>
  )
}