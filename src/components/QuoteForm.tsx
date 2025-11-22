import React, { useState } from 'react';
import { motion } from 'framer-motion';

const QuoteForm: React.FC = () => {
  const [formData, setFormData] = useState({
    type: '',
    surface: '',
    options: [] as string[],
    budget: '',
    nom: '',
    email: '',
    telephone: '',
  });

  const options = [
    'Énergie solaire',
    'Isolation renforcée',
    'Mobilier intégré',
    'Terrasse',
    'Domotique',
    'Jardin',
  ];

  const handleOptionToggle = (option: string) => {
    setFormData((prev) => ({
      ...prev,
      options: prev.options.includes(option)
        ? prev.options.filter((o) => o !== option)
        : [...prev.options, option],
    }));
  };

  return (
    <section
      id="devis"
      className="py-20 sm:py-24 bg-gradient-to-br from-[#355E3B] via-[#4A90E2] to-[#355E3B] relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80)',
          }}
        />
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Demande de Devis Personnalisé
          </h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto">
            Créez votre tiny house sur mesure en quelques clics
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md rounded-3xl shadow-2xl p-8 sm:p-10"
        >
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-[#355E3B] font-semibold mb-2">
                  Type de maison
                </label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({ ...formData, type: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-[#4A90E2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2] text-[#355E3B]"
                >
                  <option value="">Sélectionnez un type</option>
                  <option value="tiny-house">Tiny House</option>
                  <option value="capsule">Capsule Home</option>
                  <option value="sur-mesure">Sur mesure</option>
                </select>
              </div>

              <div>
                <label className="block text-[#355E3B] font-semibold mb-2">
                  Surface souhaitée (m²)
                </label>
                <input
                  type="number"
                  value={formData.surface}
                  onChange={(e) =>
                    setFormData({ ...formData, surface: e.target.value })
                  }
                  placeholder="Ex: 30"
                  className="w-full px-4 py-3 border-2 border-[#4A90E2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2] text-[#355E3B]"
                />
              </div>

              <div>
                <label className="block text-[#355E3B] font-semibold mb-2">
                  Budget estimé
                </label>
                <select
                  value={formData.budget}
                  onChange={(e) =>
                    setFormData({ ...formData, budget: e.target.value })
                  }
                  className="w-full px-4 py-3 border-2 border-[#4A90E2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2] text-[#355E3B]"
                >
                  <option value="">Sélectionnez un budget</option>
                  <option value="30-50">30 000€ - 50 000€</option>
                  <option value="50-70">50 000€ - 70 000€</option>
                  <option value="70-100">70 000€ - 100 000€</option>
                  <option value="100+">Plus de 100 000€</option>
                </select>
              </div>

              <div>
                <label className="block text-[#355E3B] font-semibold mb-2">
                  Nom complet
                </label>
                <input
                  type="text"
                  value={formData.nom}
                  onChange={(e) =>
                    setFormData({ ...formData, nom: e.target.value })
                  }
                  placeholder="Votre nom"
                  className="w-full px-4 py-3 border-2 border-[#4A90E2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2] text-[#355E3B]"
                />
              </div>

              <div>
                <label className="block text-[#355E3B] font-semibold mb-2">
                  Email
                </label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="votre@email.com"
                  className="w-full px-4 py-3 border-2 border-[#4A90E2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2] text-[#355E3B]"
                />
              </div>

              <div>
                <label className="block text-[#355E3B] font-semibold mb-2">
                  Téléphone
                </label>
                <input
                  type="tel"
                  value={formData.telephone}
                  onChange={(e) =>
                    setFormData({ ...formData, telephone: e.target.value })
                  }
                  placeholder="06 12 34 56 78"
                  className="w-full px-4 py-3 border-2 border-[#4A90E2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2] text-[#355E3B]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[#355E3B] font-semibold mb-4">
                Options souhaitées
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {options.map((option) => (
                  <motion.button
                    key={option}
                    type="button"
                    onClick={() => handleOptionToggle(option)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`px-4 py-3 rounded-lg font-medium transition-all ${
                      formData.options.includes(option)
                        ? 'bg-[#4A90E2] text-white shadow-lg'
                        : 'bg-slate-100 text-[#355E3B] hover:bg-slate-200'
                    }`}
                  >
                    {option}
                  </motion.button>
                ))}
              </div>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 bg-gradient-to-r from-[#4A90E2] to-[#355E3B] text-white rounded-lg font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
            >
              Obtenir mon devis gratuit
            </motion.button>
          </form>
        </motion.div>
      </div>
    </section>
  );
};

export default QuoteForm;
