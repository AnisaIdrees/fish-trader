import { motion } from 'framer-motion'
import { GiIceCube, GiFishBucket, GiCheckedShield } from 'react-icons/gi'
import { MdVerified } from 'react-icons/md'

const qualities = [
  {
    icon: <GiFishBucket />,
    title: 'Fresh Catch Daily',
    description: 'Freshest fish sourced directly from harbors and fishermen every day.',
  },
  {
    icon: <GiIceCube />,
    title: 'Cold Chain Maintained',
    description: 'Temperature-controlled supply chain ensures perfect condition.',
  },
  {
    icon: <GiCheckedShield />,
    title: 'Hygiene Certified',
    description: 'Strict hygiene standards with regular quality inspections.',
  },
  {
    icon: <MdVerified />,
    title: 'Quality Guaranteed',
    description: 'Premium grade fish guaranteed. Not satisfied? We make it right.',
  },
]

function Quality() {
  return (
    <section id="quality" className="py-14 sm:py-20 bg-light-bg">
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
            Our Fish Quality
          </h2>
          <div className="w-16 sm:w-20 h-1 bg-primary mx-auto mt-3 sm:mt-4 rounded-full"></div>
          <p className="mt-3 sm:mt-4 text-gray max-w-xl mx-auto text-sm sm:text-base">
            We take pride in delivering the highest quality fish to businesses across the region.
          </p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6">
          {qualities.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-xl sm:rounded-2xl p-4 sm:p-6 lg:p-8 text-center shadow-sm hover:shadow-lg transition-all duration-300 group border border-transparent hover:border-primary/10"
            >
              <div className="w-12 h-12 sm:w-14 sm:h-14 mx-auto bg-primary/10 rounded-xl sm:rounded-full flex items-center justify-center text-primary text-2xl sm:text-3xl group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {item.icon}
              </div>
              <h3 className="mt-3 sm:mt-5 text-[13px] sm:text-base lg:text-lg font-semibold text-primary-dark font-heading leading-tight">
                {item.title}
              </h3>
              <p className="mt-1.5 sm:mt-2.5 text-gray leading-relaxed text-[11px] sm:text-sm">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Quality
