import { FaFacebook, FaInstagram, FaWhatsapp } from 'react-icons/fa'
import theme from '../constants/theme'

const quickLinks = [
  { name: 'Home', href: '#home' },
  { name: 'Products', href: '#products' },
  { name: 'Quality', href: '#quality' },
  { name: 'Services', href: '#services' },
  { name: 'About', href: '#about' },
  { name: 'Contact', href: '#contact' },
]

function Footer() {
  return (
    <footer className="bg-primary-dark text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <img src="/logoA-removebg-preview.png" alt={theme.business.name} className="h-12 sm:h-14" />
            <h3 className="text-lg sm:text-xl font-bold font-heading mt-2">{theme.business.name}</h3>
            <p className="mt-3 text-white/60 leading-relaxed text-xs sm:text-sm max-w-sm">
              Your trusted partner for premium quality fish supply. Serving businesses with
              freshness and reliability for over a decade.
            </p>
            <div className="flex gap-2.5 mt-5">
              {[
                { icon: <FaFacebook />, href: theme.socials.facebook, hover: 'hover:bg-blue-500' },
                { icon: <FaInstagram />, href: theme.socials.instagram, hover: 'hover:bg-pink-500' },
                { icon: <FaWhatsapp />, href: theme.socials.whatsapp, hover: 'hover:bg-green-500' },
              ].map((social, i) => (
                <a
                  key={i}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-9 h-9 bg-white/10 rounded-full flex items-center justify-center text-sm ${social.hover} transition-colors duration-300`}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm sm:text-base font-semibold font-heading">Quick Links</h4>
            <ul className="mt-3 sm:mt-4 space-y-2 sm:space-y-2.5">
              {quickLinks.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-white/60 hover:text-white transition-colors duration-300 text-xs sm:text-sm"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm sm:text-base font-semibold font-heading">Contact</h4>
            <ul className="mt-3 sm:mt-4 space-y-2 sm:space-y-2.5 text-white/60 text-xs sm:text-sm">
              <li>{theme.business.address}</li>
              <li>{theme.business.phone}</li>
              <li>{theme.business.email}</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 text-center text-white/40 text-[11px] sm:text-xs">
          &copy; {new Date().getFullYear()} {theme.business.name}. All rights reserved.
        </div>
      </div>
    </footer>
  )
}

export default Footer
