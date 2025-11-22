import React from 'react';
import { motion } from 'framer-motion';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    entreprise: [
      { label: 'À propos', href: '#' },
      { label: 'Notre équipe', href: '#' },
      { label: 'Nos réalisations', href: '#' },
      { label: 'Blog', href: '#' },
    ],
    services: [
      { label: 'Tiny Houses', href: '#produits' },
      { label: 'Capsule Homes', href: '#produits' },
      { label: 'Sur mesure', href: '#devis' },
      { label: 'Conseil', href: '#contact' },
    ],
    legal: [
      { label: 'Mentions légales', href: '#' },
      { label: 'CGV', href: '#' },
      { label: 'Politique de confidentialité', href: '#' },
      { label: 'Cookies', href: '#' },
    ],
  };

  const socialLinks = [
    { name: 'Facebook', icon: 'F' },
    { name: 'Instagram', icon: 'I' },
    { name: 'LinkedIn', icon: 'L' },
    { name: 'YouTube', icon: 'Y' },
  ];

  return (
    <footer className="bg-gradient-to-br from-[#355E3B] via-[#2d4f32] to-[#1a2e1e] text-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-[#4A90E2] to-[#D2B48C] rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">TH</span>
              </div>
              <span className="text-2xl font-bold">TinyHomes</span>
            </div>
            <p className="text-white/80 mb-4">
              Créateurs de tiny houses et capsule homes écologiques, conçues
              pour une vie durable et authentique.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.name}
                  href="#"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.2, y: -2 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-full flex items-center justify-center transition-colors backdrop-blur-sm"
                  aria-label={social.name}
                >
                  <span className="font-bold">{social.icon}</span>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h3 className="text-xl font-bold mb-4 text-[#D2B48C]">Entreprise</h3>
            <ul className="space-y-2">
              {links.entreprise.map((link, index) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-[#D2B48C] transition-colors inline-block"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold mb-4 text-[#D2B48C]">Services</h3>
            <ul className="space-y-2">
              {links.services.map((link, index) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-[#D2B48C] transition-colors inline-block"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h3 className="text-xl font-bold mb-4 text-[#D2B48C]">Informations</h3>
            <ul className="space-y-2">
              {links.legal.map((link, index) => (
                <motion.li
                  key={link.label}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                >
                  <a
                    href={link.href}
                    className="text-white/80 hover:text-[#D2B48C] transition-colors inline-block"
                  >
                    {link.label}
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-6 p-4 bg-white/10 backdrop-blur-sm rounded-lg">
              <p className="text-sm font-semibold mb-1">Contact</p>
              <p className="text-sm text-white/80">contact@tinyhomes.fr</p>
              <p className="text-sm text-white/80">01 23 45 67 89</p>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="mt-12 pt-8 border-t border-white/20 text-center text-white/60 text-sm"
        >
          <p>
            © {currentYear} TinyHomes. Tous droits réservés. | Conçu avec
            passion pour une vie durable
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
