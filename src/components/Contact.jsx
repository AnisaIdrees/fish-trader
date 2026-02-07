import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp } from 'react-icons/fa'
import theme from '../constants/theme'

const whatsappUrl = `https://wa.me/${theme.whatsapp.number}?text=${encodeURIComponent(theme.whatsapp.message)}`

const contactInfo = [
  {
    icon: <FaPhone />,
    label: 'Phone',
    value: theme.business.phone,
    href: `tel:${theme.business.phone}`,
  },
  {
    icon: <FaWhatsapp />,
    label: 'WhatsApp',
    value: theme.business.phone,
    href: whatsappUrl,
  },
  {
    icon: <FaEnvelope />,
    label: 'Email',
    value: theme.business.email,
    href: `mailto:${theme.business.email}`,
  },
  {
    icon: <FaMapMarkerAlt />,
    label: 'Address',
    value: theme.business.address,
    href: theme.business.mapUrl,
  },
]

function Contact() {
  return (
    <section id="contact" className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 sm:mb-14"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-dark font-heading">
            Contact Us
          </h2>
          <div className="w-16 sm:w-20 h-1 bg-primary mx-auto mt-3 sm:mt-4 rounded-full"></div>
          <p className="mt-3 sm:mt-4 text-gray max-w-xl mx-auto text-sm sm:text-base">
            Ready to order? Have questions? Reach out to us anytime.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
          {/* Contact Info - show first on mobile */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 order-1 lg:order-2"
          >
            {contactInfo.map((item) => (
              <a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col sm:flex-row items-center sm:items-center gap-2 sm:gap-4 p-4 sm:p-5 rounded-xl bg-light-bg/70 border border-light-gray/50 hover:bg-white hover:shadow-md hover:border-primary/20 transition-all duration-300 group text-center sm:text-left"
              >
                <div className="w-10 h-10 sm:w-11 sm:h-11 shrink-0 bg-primary/10 rounded-full flex items-center justify-center text-primary text-base sm:text-lg group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                  {item.icon}
                </div>
                <div>
                  <p className="text-[10px] sm:text-xs text-gray">{item.label}</p>
                  <p className="font-medium text-dark-text text-xs sm:text-sm mt-0.5">{item.value}</p>
                </div>
              </a>
            ))}
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="order-2 lg:order-1"
          >
            <form className="space-y-3 sm:space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <input
                  type="text"
                  placeholder="Your Name"
                  className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-light-gray bg-light-bg/30 focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                />
                <input
                  type="text"
                  placeholder="Company Name"
                  className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-light-gray bg-light-bg/30 focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                <input
                  type="email"
                  placeholder="Email Address"
                  className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-light-gray bg-light-bg/30 focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-light-gray bg-light-bg/30 focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all text-sm"
                />
              </div>
              <textarea
                rows="4"
                placeholder="Your Message..."
                className="w-full px-4 py-2.5 sm:py-3 rounded-xl border border-light-gray bg-light-bg/30 focus:bg-white focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 transition-all resize-none text-sm"
              ></textarea>
              <button
                type="submit"
                className="w-full bg-primary text-white py-2.5 sm:py-3 rounded-xl font-semibold text-sm sm:text-base hover:bg-primary-dark transition-all duration-300 hover:shadow-lg hover:shadow-primary/20"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
