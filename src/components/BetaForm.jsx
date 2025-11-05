import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, CheckCircle2 } from 'lucide-react';

function BetaForm() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setEmail('');
        setSubmitted(false);
      }, 3000);
    }
  };

  return (
    <section id="beta" className="py-20 bg-gradient-to-br from-turquoise to-darkblue text-white">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-2xl mx-auto text-center"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            ¿Querés probar Planify antes que nadie?
          </h2>
          <p className="text-xl text-white/90 mb-10">
            Unite a nuestra lista de espera y sé de los primeros en acceder a la beta gratuita.
          </p>

          {!submitted ? (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <div className="flex-1 relative">
                <Mail className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  required
                  className="w-full pl-12 pr-4 py-4 rounded-full text-darkblue focus:outline-none focus:ring-2 focus:ring-orange"
                />
              </div>
              <button
                type="submit"
                className="bg-orange text-white px-8 py-4 rounded-full font-semibold hover:bg-orange/90 transition-all transform hover:scale-105 shadow-lg whitespace-nowrap"
              >
                Avísenme cuando salga
              </button>
            </form>
          ) : (
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white/20 backdrop-blur-sm rounded-2xl p-8 max-w-md mx-auto"
            >
              <CheckCircle2 className="text-orange mx-auto mb-4" size={64} />
              <h3 className="text-2xl font-bold mb-2">¡Listo!</h3>
              <p className="text-white/90">
                Te avisaremos cuando Planify esté disponible. Revisá tu email.
              </p>
            </motion.div>
          )}

          <p className="text-white/70 text-sm mt-6">
            No spam, solo lo importante. Prometido.
          </p>
        </motion.div>
      </div>
    </section>
  );
}

export default BetaForm;
