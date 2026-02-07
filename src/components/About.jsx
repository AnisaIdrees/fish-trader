import { motion } from 'framer-motion'
import { FaFish, FaUsers, FaTrophy, FaCalendarAlt } from 'react-icons/fa'
import theme from '../constants/theme'

const stats = [
  { icon: <FaCalendarAlt />, value: '10+', label: 'Years Experience' },
  { icon: <FaUsers />, value: '500+', label: 'Happy Clients' },
  { icon: <FaFish />, value: '50+', label: 'Fish Varieties' },
  { icon: <FaTrophy />, value: '100%', label: 'Quality Assured' },
]

function About() {
  return (
    <section id="about" className="py-14 sm:py-20 bg-light-bg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://thumbs.dreamstime.com/b/fresh-raw-atlantic-saltwater-fishes-prawns-seafood-restaurant-cooled-funchal-madeira-303534100.jpg"
                alt="Fresh fish market"
                className="w-full h-[220px] sm:h-[300px] lg:h-[400px] object-cover"
                loading="lazy"
              />
            </div>
            <div className="absolute -bottom-3 -right-3 sm:-bottom-5 sm:-right-5 bg-primary text-white p-3 sm:p-5 rounded-xl sm:rounded-2xl shadow-lg">
              <p className="text-xl sm:text-2xl font-bold font-heading">10+</p>
              <p className="text-[10px] sm:text-xs mt-0.5">Years of Trust</p>
            </div>
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-dark font-heading">
              About {theme.business.name}
            </h2>
            <div className="w-16 sm:w-20 h-1 bg-primary mt-3 sm:mt-4 rounded-full"></div>
            <p className="mt-4 sm:mt-5 text-gray leading-relaxed text-sm sm:text-base">
              With over a decade of experience in fish trading, <strong className="text-dark-text">{theme.business.name}</strong> has
              been the trusted supplier for restaurants, hotels, and businesses across the region.
            </p>
            <p className="mt-3 text-gray leading-relaxed text-sm sm:text-base">
              Our commitment to freshness, quality, and reliability has made us the preferred choice.
              From fresh catches to processed fish products, we deliver excellence every day.
            </p>
            <p className="mt-3 text-gray leading-relaxed text-sm sm:text-base">
              Led by <strong className="text-dark-text">Anwar</strong>, our team ensures every order meets the highest
              standards and is delivered on time, every time.
            </p>

            <a
              href="#contact"
              className="inline-block mt-5 sm:mt-7 bg-primary text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full text-sm sm:text-base font-semibold hover:bg-primary-dark transition-all duration-300 hover:shadow-lg"
            >
              Get In Touch
            </a>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mt-12 sm:mt-16 grid grid-cols-4 gap-2 sm:gap-5 lg:gap-8"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="text-center bg-white rounded-xl sm:rounded-2xl p-3 sm:p-5 shadow-sm">
              <div className="text-lg sm:text-2xl text-primary mx-auto mb-1 sm:mb-2">{stat.icon}</div>
              <p className="text-lg sm:text-2xl md:text-3xl font-bold text-primary-dark font-heading">{stat.value}</p>
              <p className="mt-0.5 text-gray text-[9px] sm:text-xs">{stat.label}</p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

export default About
