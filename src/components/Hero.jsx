import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

function Hero() {
  const scrollToBeta = () => {
    document.getElementById('beta').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-lightgray via-white to-turquoise/10 pt-32 pb-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-darkblue mb-6 leading-tight">
              Controlá tu presupuesto y tu lista de compras{' '}
              <span className="text-turquoise">juntos</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              La app joven y moderna para parejas y personas que quieren manejar mejor
              su dinero y planificar sus compras semanales.
            </p>
            <button
              onClick={scrollToBeta}
              className="bg-turquoise text-white px-8 py-4 rounded-full text-lg font-semibold hover:bg-turquoise/90 transition-all transform hover:scale-105 shadow-lg flex items-center gap-2 group"
            >
              Unite a la beta gratis
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10">
              <div className="bg-white rounded-3xl shadow-2xl p-8 transform rotate-3 hover:rotate-0 transition-transform">
                <div className="bg-gradient-to-br from-turquoise to-darkblue rounded-2xl p-6 text-white">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm opacity-80">Presupuesto Semanal</span>
                    <span className="text-2xl font-bold">$45.000</span>
                  </div>
                  <div className="h-2 bg-white/30 rounded-full overflow-hidden mb-4">
                    <div className="h-full bg-orange w-2/3"></div>
                  </div>
                  <p className="text-sm opacity-90">Te quedan $15.000 esta semana</p>
                </div>
              </div>

              <div className="absolute -bottom-6 -left-6 bg-white rounded-2xl shadow-xl p-4 transform -rotate-6 hover:rotate-0 transition-transform">
                <p className="text-sm font-semibold text-darkblue mb-2">Lista de compras</p>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded border-2 border-turquoise bg-turquoise"></div>
                    <span className="text-xs text-gray-600 line-through">Leche</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded border-2 border-mediumgray"></div>
                    <span className="text-xs text-gray-600">Pan</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-turquoise/20 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-white to-transparent"></div>
    </section>
  );
}

export default Hero;
