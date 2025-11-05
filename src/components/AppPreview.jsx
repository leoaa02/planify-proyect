import { motion } from 'framer-motion';
import { Check, Plus } from 'lucide-react';

function AppPreview() {
  return (
    <section id="como-funciona" className="py-20 bg-gradient-to-br from-darkblue to-turquoise text-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Simple, intuitivo y diseñado para vos
            </h2>
            <p className="text-xl text-white/90 mb-8">
              Organizá tu plata sin complicarte. Planeá tus compras, cuidá tu bolsillo.
            </p>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <div className="bg-orange rounded-full p-1 mt-1">
                  <Check size={16} />
                </div>
                <span className="text-lg">Registrate en segundos y empezá a organizar</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-orange rounded-full p-1 mt-1">
                  <Check size={16} />
                </div>
                <span className="text-lg">Agregá tus gastos y listas de compras</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-orange rounded-full p-1 mt-1">
                  <Check size={16} />
                </div>
                <span className="text-lg">Invitá a tu pareja o familia a colaborar</span>
              </li>
              <li className="flex items-start gap-3">
                <div className="bg-orange rounded-full p-1 mt-1">
                  <Check size={16} />
                </div>
                <span className="text-lg">Recibí alertas y visualizá tu progreso</span>
              </li>
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative flex justify-center"
          >
            <div className="relative w-80 h-[600px] bg-gray-900 rounded-[3rem] p-4 shadow-2xl">
              <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
                <div className="bg-gradient-to-br from-turquoise to-darkblue p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-white font-semibold text-lg">Hola, María</h3>
                    <div className="w-10 h-10 bg-white/30 rounded-full"></div>
                  </div>
                  <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4">
                    <p className="text-white/80 text-sm mb-1">Presupuesto mensual</p>
                    <p className="text-white text-3xl font-bold">$180.000</p>
                    <div className="mt-3 h-2 bg-white/30 rounded-full overflow-hidden">
                      <div className="h-full bg-orange w-1/2"></div>
                    </div>
                    <p className="text-white/80 text-sm mt-2">50% usado</p>
                  </div>
                </div>

                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-darkblue">Lista de compras</h4>
                    <button className="bg-turquoise text-white rounded-full p-2">
                      <Plus size={20} />
                    </button>
                  </div>

                  <div className="space-y-3">
                    {['Leche', 'Pan integral', 'Frutas', 'Verduras', 'Arroz'].map((item, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-3 p-3 bg-lightgray rounded-xl"
                      >
                        <div className={`w-5 h-5 rounded border-2 ${index < 2 ? 'border-turquoise bg-turquoise' : 'border-mediumgray'}`}>
                          {index < 2 && <Check size={16} className="text-white" />}
                        </div>
                        <span className={`flex-1 ${index < 2 ? 'line-through text-gray-500' : 'text-darkblue'}`}>
                          {item}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-700 rounded-full"></div>
            </div>

            <div className="absolute -z-10 top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-orange/30 rounded-full blur-3xl"></div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default AppPreview;
