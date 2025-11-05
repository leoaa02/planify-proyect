import { motion } from 'framer-motion';
import { ShoppingCart, DollarSign, TrendingUp, Users } from 'lucide-react';

const features = [
  {
    icon: ShoppingCart,
    title: 'Lista de compras compartida',
    description: 'Creá y compartí listas con tu pareja o familia. Todos ven los cambios en tiempo real.',
    color: 'bg-turquoise',
  },
  {
    icon: DollarSign,
    title: 'Presupuesto semanal inteligente',
    description: 'Definí cuánto querés gastar y Planify te ayuda a no pasarte.',
    color: 'bg-orange',
  },
  {
    icon: TrendingUp,
    title: 'Alertas y estadísticas claras',
    description: 'Visualizá tu progreso con gráficos simples y recibí alertas cuando sea necesario.',
    color: 'bg-darkblue',
  },
  {
    icon: Users,
    title: 'Modo pareja o individual',
    description: 'Usá Planify solo o en pareja. Vos decidís cómo organizar tu economía.',
    color: 'bg-turquoise',
  },
];

function Features() {
  return (
    <section id="beneficios" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-darkblue mb-4">
            Tu dinero, tus compras, tu tranquilidad
          </h2>
          <p className="text-xl text-gray-600">
            Todo lo que necesitás para organizarte mejor
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="bg-lightgray/50 rounded-2xl p-6 hover:shadow-xl transition-shadow"
              >
                <div className={`${feature.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
                  <Icon className="text-white" size={28} />
                </div>
                <h3 className="text-xl font-semibold text-darkblue mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Features;
