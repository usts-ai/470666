import React, { useState } from 'react';
import { motion } from 'framer-motion';

const AppointmentForm: React.FC = () => {
  const [formData, setFormData] = useState({
    date: '',
    heure: '',
    nom: '',
    email: '',
    telephone: '',
    message: '',
  });

  const heures = [
    '09:00',
    '10:00',
    '11:00',
    '14:00',
    '15:00',
    '16:00',
    '17:00',
  ];

  return (
    <section
      id="contact"
      className="py-20 sm:py-24 bg-gradient-to-b from-white to-slate-50"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-[#355E3B] mb-4">
            Prendre Rendez-vous
          </h2>
          <p className="text-xl text-[#7D7D7D] max-w-2xl mx-auto">
            Visitez notre showroom ou planifiez une consultation personnalisée
            avec notre équipe
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-gradient-to-br from-[#4A90E2] to-[#355E3B] rounded-3xl p-8 text-white"
          >
            <h3 className="text-3xl font-bold mb-6">Pourquoi nous choisir ?</h3>
            <ul className="space-y-4">
              {[
                'Expertise de plus de 10 ans',
                'Maisons certifiées et écologiques',
                'Accompagnement personnalisé',
                'Finitions haut de gamme',
                'Service après-vente garanti',
              ].map((item, index) => (
                <motion.li
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center"
                >
                  <span className="mr-3 text-2xl">✓</span>
                  {item}
                </motion.li>
              ))}
            </ul>

            <div className="mt-8 p-6 bg-white/10 backdrop-blur-sm rounded-xl">
              <h4 className="font-bold text-lg mb-2">Nos horaires</h4>
              <p className="text-white/90">Lundi - Vendredi : 9h - 18h</p>
              <p className="text-white/90">Samedi : 10h - 16h</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="bg-white rounded-3xl shadow-xl p-8"
          >
            <form className="space-y-6">
              <div>
                <label className="block text-[#355E3B] font-semibold mb-2">
                  Date souhaitée
                </label>
                <input
                  type="date"
                  value={formData.date}
                  onChange={(e) =>
                    setFormData({ ...formData, date: e.target.value })
                  }
                  min={new Date().toISOString().split('T')[0]}
                  className="w-full px-4 py-3 border-2 border-[#4A90E2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2] text-[#355E3B]"
                />
              </div>

              <div>
                <label className="block text-[#355E3B] font-semibold mb-2">
                  Heure souhaitée
                </label>
                <div className="grid grid-cols-4 gap-2">
                  {heures.map((heure) => (
                    <motion.button
                      key={heure}
                      type="button"
                      onClick={() =>
                        setFormData({ ...formData, heure })
                      }
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className={`px-4 py-2 rounded-lg font-medium transition-all ${
                        formData.heure === heure
                          ? 'bg-[#4A90E2] text-white shadow-lg'
                          : 'bg-slate-100 text-[#355E3B] hover:bg-slate-200'
                      }`}
                    >
                      {heure}
                    </motion.button>
                  ))}
                </div>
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

              <div>
                <label className="block text-[#355E3B] font-semibold mb-2">
                  Message (optionnel)
                </label>
                <textarea
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                  placeholder="Dites-nous en plus sur votre projet..."
                  rows={4}
                  className="w-full px-4 py-3 border-2 border-[#4A90E2] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#4A90E2] text-[#355E3B] resize-none"
                />
              </div>

              <motion.button
                type="button"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className="w-full py-4 bg-gradient-to-r from-[#4A90E2] to-[#355E3B] text-white rounded-lg font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
              >
                Confirmer le rendez-vous
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AppointmentForm;
