import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

function Testimonial() {
  return (
    <section className="py-20 bg-lightgray/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-4xl mx-auto text-center"
        >
          <div className="bg-gradient-to-br from-turquoise to-orange w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-8">
            <Quote className="text-white" size={40} />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-darkblue mb-6">
            Cuidar tus finanzas puede ser fácil y hasta divertido
          </h2>
          <p className="text-xl text-gray-600">
            Porque ahorrar también se puede disfrutar. Planify hace que organizar tu
            presupuesto y tus compras sea simple y sin estrés.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default Testimonial;
