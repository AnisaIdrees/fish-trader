import { motion } from 'framer-motion'
import { FaTruck, FaBoxes, FaHandshake, FaWarehouse, FaGlobeAsia } from 'react-icons/fa'
import { MdRestaurant } from 'react-icons/md'

const services = [
  {
    icon: <FaBoxes />,
    title: 'Wholesale Supply',
    description: 'Bulk fish supply at competitive wholesale prices for businesses of all sizes.',
  },
  {
    icon: <MdRestaurant />,
    title: 'Restaurant & Hotel',
    description: 'Regular supply of premium fish to restaurants, hotels, and catering businesses.',
  },
  {
    icon: <FaTruck />,
    title: 'Doorstep Delivery',
    description: 'Reliable delivery service with temperature-controlled vehicles to your location.',
  },
  {
    icon: <FaWarehouse />,
    title: 'Cold Storage',
    description: 'State-of-the-art cold storage facilities to maintain freshness at all times.',
  },
  {
    icon: <FaHandshake />,
    title: 'Custom Orders',
    description: 'Tailored fish orders based on your specific business needs and requirements.',
  },
  {
    icon: <FaGlobeAsia />,
    title: 'Export Services',
    description: 'International export of premium quality fish with proper packaging and certification.',
  },
]

function Services() {
  return (
    <section id="services" className="py-14 sm:py-20 bg-white">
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
            Our Services
          </h2>
          <div className="w-16 sm:w-20 h-1 bg-primary mx-auto mt-3 sm:mt-4 rounded-full"></div>
          <p className="mt-3 sm:mt-4 text-gray max-w-xl mx-auto text-sm sm:text-base">
            Comprehensive fish trading services to meet every business need.
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-5 lg:gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="p-4 sm:p-5 lg:p-6 rounded-xl sm:rounded-2xl bg-light-bg/50 border border-light-gray/50 hover:bg-white hover:shadow-lg hover:border-primary/20 transition-all duration-300 group text-center sm:text-left"
            >
              <div className="w-11 h-11 sm:w-12 sm:h-12 mx-auto sm:mx-0 bg-primary/10 rounded-xl flex items-center justify-center text-primary text-xl sm:text-2xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {service.icon}
              </div>
              <h3 className="mt-3 sm:mt-4 text-[13px] sm:text-base font-semibold text-primary-dark font-heading leading-tight">
                {service.title}
              </h3>
              <p className="mt-1 sm:mt-2 text-gray leading-relaxed text-[11px] sm:text-sm">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Services
