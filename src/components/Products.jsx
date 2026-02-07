import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaWhatsapp } from 'react-icons/fa'
import theme from '../constants/theme'

const categories = ['All', 'Sea Fish', 'Shellfish']

const products = [
  {
    name: 'Black Paplet',
    category: 'Sea Fish',
    image: 'https://i.ytimg.com/vi/uwtI7ynhX8Y/hqdefault.jpg',
    description: 'Premium black pomfret, rich in flavor and perfect for restaurants.',
  },
  {
    name: 'White Paplet',
    category: 'Sea Fish',
    image: 'https://5.imimg.com/data5/SELLER/Default/2024/9/448345758/DU/WP/JF/162016762/white-poplet-fish-1000x1000.jpeg',
    description: 'Fresh white pomfret, the most popular choice for fine dining.',
  },
  {
    name: 'Surmai',
    category: 'Sea Fish',
    image: 'https://tse1.mm.bing.net/th/id/OIP.ZfYFjgvaKja3YS8KGXAY7QHaC4?pid=Api&P=0&h=220',
    description: 'King fish steaks, ideal for grilling, frying and BBQ.',
  },
  {
    name: 'Safaid Kund',
    category: 'Sea Fish',
    image: 'https://tse4.mm.bing.net/th/id/OIP.LNE6Bcp0A2rT-Pq17tgjSAHaEK?pid=Api&P=0&h=220',
    description: 'Premium quality white croaker, great taste and firm texture.',
  },
  {
    name: 'Tigger Jinga',
    category: 'Shellfish',
    image: 'https://bombayfreshfish.com/wp-content/uploads/2022/10/Tiger-OS-LR-e1665066847187.jpg',
    description: 'Large tiger prawns, cleaned and deveined on request.',
  },
  {
    name: 'Kekra',
    category: 'Shellfish',
    image: 'https://anbarfish.com/wp-content/uploads/2023/10/Fresh-Mud-Crab.jpg',
    description: 'Fresh mud crab, perfect for seafood platters and bulk orders.',
  },
]

function Products() {
  const [activeCategory, setActiveCategory] = useState('All')

  const filtered = activeCategory === 'All'
    ? products
    : products.filter((p) => p.category === activeCategory)

  return (
    <section id="products" className="py-14 sm:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-12"
        >
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary-dark font-heading">
            Our Fish Products
          </h2>
          <div className="w-16 sm:w-20 h-1 bg-primary mx-auto mt-3 sm:mt-4 rounded-full"></div>
          <p className="mt-3 sm:mt-4 text-gray max-w-xl mx-auto text-sm sm:text-base">
            Browse our wide range of premium quality fish for wholesale and bulk orders.
          </p>
        </motion.div>

        {/* Category Filter - horizontal scroll on mobile */}
        <div className="flex gap-2 mb-8 sm:mb-10 overflow-x-auto hide-scrollbar pb-2 sm:justify-center sm:flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`shrink-0 px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-primary text-white shadow-md shadow-primary/20'
                  : 'bg-light-bg text-gray hover:bg-primary/10 hover:text-primary'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div layout className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.div
                key={product.name}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="bg-white rounded-xl sm:rounded-2xl overflow-hidden border border-light-gray/70 hover:shadow-xl transition-all duration-300 group"
              >
                {/* Image */}
                <div className="relative h-32 sm:h-44 lg:h-48 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    loading="lazy"
                  />
                  <div className="absolute top-2 left-2 sm:top-3 sm:left-3">
                    <span className="bg-primary-dark/80 backdrop-blur-sm text-white text-[10px] sm:text-xs font-medium px-2 py-0.5 sm:px-3 sm:py-1 rounded-full">
                      {product.category}
                    </span>
                  </div>
                </div>

                {/* Info */}
                <div className="p-3 sm:p-4">
                  <h3 className="text-sm sm:text-base font-semibold text-primary-dark font-heading leading-tight">
                    {product.name}
                  </h3>
                  <p className="mt-1 sm:mt-2 text-gray text-[11px] sm:text-sm leading-relaxed line-clamp-2 hidden sm:block">
                    {product.description}
                  </p>
                  <a
                    href={`https://wa.me/${theme.whatsapp.number}?text=${encodeURIComponent(`Hi, I'm interested in ${product.name}. Please share the details.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 sm:mt-3 flex items-center justify-center gap-1.5 w-full bg-primary/10 text-primary py-2 rounded-lg sm:rounded-xl text-[11px] sm:text-sm font-semibold hover:bg-primary hover:text-white transition-all duration-300"
                  >
                    <FaWhatsapp className="text-xs sm:text-sm" />
                    Inquire Now
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}

export default Products
