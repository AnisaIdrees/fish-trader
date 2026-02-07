import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import { HiChevronDoubleDown } from 'react-icons/hi'
import theme from '../constants/theme'

function Hero() {
  const whatsappUrl = `https://wa.me/${theme.whatsapp.number}?text=${encodeURIComponent(theme.whatsapp.message)}`

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center justify-center overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center scale-105"
        style={{
          backgroundImage: `url('https://img.freepik.com/free-photo/silver-fish-blue-depth-underwater-motion_169016-69982.jpg?t=st=1770455060~exp=1770458660~hmac=55dad328a3400c143df676e804a49ef6849416c67fb4797daa869cc3bfa0120e')`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-primary-dark/40 via-primary-dark/55 to-primary-dark/80"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center w-full px-5 sm:px-8 max-w-4xl mx-auto pt-16 pb-20">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="inline-block bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-1.5 sm:px-5 sm:py-2 mb-5 sm:mb-6"
        >
          <span className="text-white/90 text-xs sm:text-sm font-medium tracking-wide">
            Trusted B2B Fish Supplier
          </span>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-[28px] leading-tight sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white font-heading"
        >
          {theme.business.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-3 sm:mt-5 text-sm sm:text-base md:text-lg text-white/80 max-w-xl mx-auto leading-relaxed"
        >
          {theme.business.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-7 sm:mt-9 flex flex-col sm:flex-row gap-3 justify-center items-center"
        >
          <a
            href="#products"
            className="w-full sm:w-auto bg-primary text-white px-7 py-3 rounded-full text-sm sm:text-base font-semibold hover:bg-primary-light transition-all duration-300 hover:shadow-lg hover:shadow-primary/30 text-center"
          >
            View Products
          </a>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center gap-2 bg-white/95 text-primary-dark px-7 py-3 rounded-full text-sm sm:text-base font-semibold hover:bg-white transition-all duration-300"
          >
            <FaWhatsapp className="text-green-500 text-lg" />
            WhatsApp Us
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#products"
        animate={{ y: [0, 6, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-5 sm:bottom-7 left-1/2 -translate-x-1/2"
      >
        <HiChevronDoubleDown className="text-white/40 text-xl sm:text-2xl" />
      </motion.a>
    </section>
  )
}

export default Hero
