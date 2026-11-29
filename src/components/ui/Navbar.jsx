import React, { useState } from 'react'
import {
  setSoundEnabled,
  getSoundEnabled,
  playClickSound,
} from '../../utils/audio'
import {
  HiVolumeUp,
  HiVolumeOff,
  HiExternalLink,
  HiMenu,
  HiX,
} from 'react-icons/hi'
import { BiAtom, BiBookOpen } from 'react-icons/bi'

export function Navbar({ currentSection = 'hero', onNavigate, isMobile = false }) {
  const [soundOn, setSoundOn] = useState(getSoundEnabled())
  const [menuOpen, setMenuOpen] = useState(false)

  const handleToggleSound = () => {
    const newState = !soundOn
    setSoundOn(newState)
    setSoundEnabled(newState)
    if (newState) playClickSound()
  }

  const handleNav = (section) => {
    playClickSound()
    onNavigate && onNavigate(section)
    setMenuOpen(false)
  }

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 px-3 sm:px-8 py-2.5 sm:py-3.5 flex items-center justify-between pointer-events-auto">
        {/* Brand logo & status */}
        <div
          onClick={() => handleNav('hero')}
          className="flex items-center gap-2 sm:gap-3 cursor-pointer group"
        >
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-900 border border-slate-700 flex items-center justify-center">
            <span className="font-mono font-bold text-[10px] sm:text-xs text-slate-100">H.fx</span>
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-xs sm:text-base tracking-tight text-slate-100">
                HERONJI.FX
              </span>
              <span className="hidden sm:inline-block px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-800 text-slate-300 border border-slate-700">
                TOPLULUK
              </span>
            </div>
          </div>
        </div>

        {/* Center Nav Links (Clean Pill) — Desktop */}
        <nav className="glass-panel px-3 sm:px-4 py-1.5 rounded-full hidden sm:flex items-center gap-1.5 sm:gap-3 text-xs sm:text-sm font-medium">
          <button
            onClick={() => handleNav('hero')}
            className={`px-3 py-1 rounded-full transition-all ${
              currentSection === 'hero'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Çalışma Alanı
          </button>

          <button
            onClick={() => handleNav('projects')}
            className={`px-3 py-1 rounded-full transition-all ${
              currentSection === 'projects'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Projeler (5)
          </button>

          <button
            onClick={() => handleNav('about')}
            className={`px-3 py-1 rounded-full transition-all ${
              currentSection === 'about'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Hakkımda
          </button>
        </nav>

        {/* Right controls */}
        <div className="flex items-center gap-1.5 sm:gap-3">
          {/* Sound Toggle */}
          <button
            onClick={handleToggleSound}
            title={soundOn ? 'Sesi Kapat' : 'Sesi Aç'}
            className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-all"
          >
            {soundOn ? <HiVolumeUp className="text-sm" /> : <HiVolumeOff className="text-sm" />}
          </button>

          {/* Live Lab Dedektifi quick button — Desktop */}
          <a
            href="https://lab-dedektifi.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playClickSound()}
            className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 text-xs font-medium transition-all"
          >
            <BiAtom className="text-emerald-400 text-sm" />
            <span>Lab Dedektifi</span>
            <HiExternalLink className="text-slate-400" />
          </a>

          {/* Mobile Hamburger */}
          <button
            onClick={() => {
              playClickSound()
              setMenuOpen(!menuOpen)
            }}
            className="sm:hidden w-7 h-7 rounded-lg bg-slate-900 border border-slate-800 text-slate-400 hover:text-white flex items-center justify-center transition-all"
          >
            {menuOpen ? <HiX className="text-sm" /> : <HiMenu className="text-sm" />}
          </button>
        </div>
      </header>

      {/* Mobile Dropdown Menu */}
      <div
        className={`fixed top-12 left-3 right-3 z-50 sm:hidden transition-all duration-300 pointer-events-auto ${
          menuOpen
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="glass-panel-elevated rounded-xl p-3 flex flex-col gap-1">
          <button
            onClick={() => handleNav('hero')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              currentSection === 'hero'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            🖥️ Çalışma Alanı
          </button>
          <button
            onClick={() => handleNav('projects')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              currentSection === 'projects'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            📂 Projeler (5)
          </button>
          <button
            onClick={() => handleNav('about')}
            className={`w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all ${
              currentSection === 'about'
                ? 'bg-slate-800 text-white'
                : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
            }`}
          >
            👤 Hakkımda
          </button>

          <div className="border-t border-slate-700/50 mt-1 pt-2 flex gap-2">
            <a
              href="https://lab-dedektifi.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClickSound()}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800/70 text-slate-200 text-xs font-medium"
            >
              <BiAtom className="text-emerald-400" />
              <span>Lab</span>
            </a>
            <a
              href="https://yanlisdegil.github.io/Yanlis-Degil/"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playClickSound()}
              className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800/70 text-slate-200 text-xs font-medium"
            >
              <BiBookOpen className="text-sky-400" />
              <span>Y. Değil</span>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
