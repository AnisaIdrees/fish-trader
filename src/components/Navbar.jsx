import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt3, HiX } from 'react-icons/hi'
import { FaWhatsapp } from 'react-icons/fa'
import { FiHome, FiBox, FiAward, FiSettings, FiInfo, FiMail } from 'react-icons/fi'
import theme from '../constants/theme'

const navLinks = [
  { name: 'Home', href: '#home', icon: <FiHome /> },
  { name: 'Products', href: '#products', icon: <FiBox /> },
  { name: 'Quality', href: '#quality', icon: <FiAward /> },
  { name: 'Services', href: '#services', icon: <FiSettings /> },
  { name: 'About', href: '#about', icon: <FiInfo /> },
  { name: 'Contact', href: '#contact', icon: <FiMail /> },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeSection, setActiveSection] = useState('#home')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)

      const sections = navLinks.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 120) {
          setActiveSection(`#${sections[i]}`)
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const whatsappUrl = `https://wa.me/${theme.whatsapp.number}?text=${encodeURIComponent(theme.whatsapp.message)}`

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-white/90 backdrop-blur-xl shadow-lg shadow-black/5'
            : 'bg-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`flex justify-between items-center transition-all duration-500 ${
              scrolled ? 'h-[70px] sm:h-[80px] lg:h-[90px]' : 'h-[80px] sm:h-[90px] lg:h-[100px]'
            }`}
          >
            {/* Logo */}
            <a href="#home" className="shrink-0">
              <img
                src="/anwarlogo.png"
                alt={theme.business.name}
                className={`transition-all duration-500 object-contain ${
                  scrolled ? 'w-[140px] sm:w-[170px] lg:w-[200px]' : 'w-[160px] sm:w-[190px] lg:w-[220px]'
                }`}
              />
            </a>

            {/* Desktop Links */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeSection === link.href
                      ? scrolled
                        ? 'text-primary bg-primary/10'
                        : 'text-white bg-white/15'
                      : scrolled
                        ? 'text-gray hover:text-primary hover:bg-primary/5'
                        : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {link.name}
                </a>
              ))}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 bg-primary text-white ml-3 px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-primary-dark transition-all duration-300 hover:shadow-lg hover:shadow-primary/25"
              >
                <FaWhatsapp className="text-base" />
                Get Quote
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsOpen(true)}
              className={`lg:hidden p-2.5 rounded-xl transition-all duration-300 ${
                scrolled
                  ? 'text-dark-text bg-light-bg hover:bg-primary/10'
                  : 'text-white bg-white/10 hover:bg-white/20'
              }`}
            >
              <HiMenuAlt3 className="text-xl" />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Sidebar */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 lg:hidden"
            />

            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 250 }}
              className="fixed top-0 right-0 h-full w-[280px] sm:w-[320px] bg-white z-50 shadow-2xl lg:hidden flex flex-col"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-5 py-4 border-b border-light-gray/50">
                <span className="text-base font-bold font-heading text-primary-dark">
                  Menu
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  className="w-9 h-9 flex items-center justify-center rounded-xl bg-light-bg text-dark-text hover:bg-red-50 hover:text-red-500 transition-colors"
                >
                  <HiX className="text-lg" />
                </button>
              </div>

              {/* Links */}
              <div className="flex-1 overflow-y-auto py-3 px-4">
                {navLinks.map((link, index) => (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.04 }}
                    className={`flex items-center gap-3 py-3 px-4 rounded-xl mb-1 transition-all duration-200 ${
                      activeSection === link.href
                        ? 'bg-primary/10 text-primary font-semibold'
                        : 'text-dark-text hover:bg-light-bg'
                    }`}
                  >
                    <span className="text-lg">{link.icon}</span>
                    <span className="text-[15px]">{link.name}</span>
                  </motion.a>
                ))}
              </div>

              {/* Bottom CTA */}
              <div className="p-4 border-t border-light-gray/50">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 w-full bg-green-500 text-white py-3 rounded-xl font-semibold hover:bg-green-600 transition-colors text-[15px]"
                >
                  <FaWhatsapp className="text-lg" />
                  WhatsApp pe Message Karein
                </a>
                <p className="text-center text-gray text-[11px] mt-2">{theme.business.phone}</p>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar
