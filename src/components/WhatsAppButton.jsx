import { motion } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import theme from '../constants/theme'

function WhatsAppButton() {
  const whatsappUrl = `https://wa.me/${theme.whatsapp.number}?text=${encodeURIComponent(theme.whatsapp.message)}`

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1 }}
      transition={{ delay: 1.5, type: 'spring', stiffness: 200 }}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 w-12 h-12 sm:w-14 sm:h-14 bg-green-500 text-white rounded-full flex items-center justify-center shadow-lg shadow-green-500/30 hover:bg-green-600 transition-colors duration-300"
      title="Chat on WhatsApp"
    >
      <FaWhatsapp className="text-2xl sm:text-3xl" />
      <span className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></span>
    </motion.a>
  )
}

export default WhatsAppButton
