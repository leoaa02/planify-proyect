import { motion } from 'framer-motion';
import Logo from './Logo';

function Header() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-sm shadow-sm"
    >
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Logo />
        <nav className="hidden md:flex gap-8">
          <a href="#beneficios" className="text-darkblue hover:text-turquoise transition-colors">
            Beneficios
          </a>
          <a href="#como-funciona" className="text-darkblue hover:text-turquoise transition-colors">
            Cómo funciona
          </a>
          <a href="#beta" className="text-darkblue hover:text-turquoise transition-colors">
            Beta
          </a>
        </nav>
        <a
          href="#beta"
          className="bg-turquoise text-white px-6 py-2 rounded-full hover:bg-turquoise/90 transition-all transform hover:scale-105"
        >
          Unite gratis
        </a>
      </div>
    </motion.header>
  );
}

export default Header;
