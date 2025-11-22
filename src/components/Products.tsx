import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Product {
  id: number;
  name: string;
  description: string;
  price: string;
  image: string;
  features: string[];
}

const Products: React.FC = () => {
  const [selectedProduct, setSelectedProduct] = useState<number | null>(null);

  const products: Product[] = [
    {
      id: 1,
      name: 'Tiny House Classique',
      description:
        'Une maison compacte et fonctionnelle, parfaite pour une vie minimaliste et écologique.',
      price: 'À partir de 45 000€',
      image:
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=800&q=80',
      features: [
        '20-30 m² habitable',
        'Énergie solaire',
        'Isolation optimale',
        'Mobilier intégré',
      ],
    },
    {
      id: 2,
      name: 'Capsule Home Moderne',
      description:
        'Design contemporain avec grandes baies vitrées et espaces ouverts.',
      price: 'À partir de 55 000€',
      image:
        'https://images.unsplash.com/photo-1600607687644-c7171b42498b?w=800&q=80',
      features: [
        '25-35 m² habitable',
        'Architecture moderne',
        'Équipements haut de gamme',
        'Terrasse intégrée',
      ],
    },
    {
      id: 3,
      name: 'Tiny House Premium',
      description:
        'Le summum du luxe dans un format compact, avec finitions premium.',
      price: 'À partir de 75 000€',
      image:
        'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=800&q=80',
      features: [
        '30-40 m² habitable',
        'Finitions premium',
        'Domotique intégrée',
        'Jardin privatif',
      ],
    },
  ];

  return (
    <section
      id="produits"
      className="py-20 sm:py-24 bg-gradient-to-b from-slate-50 to-white"
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl sm:text-5xl font-bold text-[#355E3B] mb-4">
            Nos Modèles
          </h2>
          <p className="text-xl text-[#7D7D7D] max-w-2xl mx-auto">
            Découvrez notre sélection de tiny houses et capsule homes, toutes
            conçues avec passion et respect de l'environnement
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-10">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              whileHover={{ y: -10 }}
              className="bg-white rounded-2xl shadow-lg overflow-hidden cursor-pointer group"
              onClick={() =>
                setSelectedProduct(
                  selectedProduct === product.id ? null : product.id
                )
              }
            >
              <div className="relative h-64 overflow-hidden">
                <motion.img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.5 }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                <motion.div
                  className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-[#355E3B]"
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{ delay: index * 0.2 }}
                >
                  {product.price}
                </motion.div>
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold text-[#355E3B] mb-2">
                  {product.name}
                </h3>
                <p className="text-[#7D7D7D] mb-4">{product.description}</p>

                <AnimatePresence>
                  {selectedProduct === product.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <ul className="space-y-2 mb-4">
                        {product.features.map((feature, idx) => (
                          <motion.li
                            key={idx}
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            transition={{ delay: idx * 0.1 }}
                            className="flex items-center text-[#4A90E2]"
                          >
                            <span className="mr-2">✓</span>
                            {feature}
                          </motion.li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-[#4A90E2] to-[#355E3B] text-white rounded-lg font-semibold shadow-md hover:shadow-lg transition-all"
                >
                  Personnaliser ce modèle
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Products;
