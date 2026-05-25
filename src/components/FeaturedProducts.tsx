import React from "react";
import { motion } from "framer-motion";
import { products } from "../data/mockData";

const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
  return (
    <div className="flex items-center gap-0.5">
      {[1, 2, 3, 4, 5].map((star) => (
        <svg
          key={star}
          className={`w-3 h-3 md:w-3.5 md:h-3.5 ${
            star <= rating ? "text-[#FF6F00]" : "text-gray-300"
          }`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
      <span className="text-xs text-gray-400 ml-1">{rating}</span>
    </div>
  );
};

const FeaturedProducts: React.FC = () => {
  return (
    <section id="products" className="py-16 md:py-24 bg-[#fafafa]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7 }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-10 md:mb-16 gap-4"
        >
          <div>
            <span className="text-[#E60023] text-xs md:text-sm font-semibold tracking-[0.2em] uppercase">
              Selection
            </span>
            <h2
              className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mt-2 md:mt-3"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              A la une
            </h2>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="text-[#E60023] font-semibold text-sm border-b-2 border-[#E60023] pb-0.5 self-start sm:self-auto hover:text-[#c4001e] transition-colors"
          >
            Voir tout
          </motion.button>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 md:gap-6">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-xl md:rounded-2xl bg-gray-100 aspect-[3/4] mb-3 md:mb-4">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />

                {product.isNew && (
                  <span className="absolute top-2 left-2 md:top-3 md:left-3 bg-[#E60023] text-white text-[10px] md:text-xs font-bold px-2 py-0.5 md:px-3 md:py-1 rounded-full">
                    Nouveau
                  </span>
                )}

                {product.originalPrice && (
                  <span className="absolute top-2 right-2 md:top-3 md:right-3 bg-[#FF6F00] text-white text-[10px] md:text-xs font-bold px-2 py-0.5 md:px-3 md:py-1 rounded-full">
                    -{Math.round((1 - product.price / product.originalPrice) * 100)}%
                  </span>
                )}

                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileHover={{ opacity: 1, y: 0 }}
                  className="absolute bottom-3 left-3 right-3 hidden md:block"
                >
                  <button className="w-full bg-white text-black py-2.5 rounded-xl font-semibold text-sm hover:bg-gray-100 transition-colors shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-4 group-hover:translate-y-0">
                    Ajouter au panier
                  </button>
                </motion.div>
              </div>

              <div className="px-1">
                <p className="text-[10px] md:text-xs text-gray-400 uppercase tracking-wider">
                  {product.category} &middot; {product.seller}
                </p>
                <h3 className="text-sm md:text-base font-semibold text-gray-900 mt-0.5 md:mt-1 group-hover:text-[#E60023] transition-colors line-clamp-1">
                  {product.name}
                </h3>
                <div className="flex items-center gap-2 mt-1 md:mt-2">
                  <span className="text-sm md:text-lg font-bold text-gray-900">
                    {product.price.toFixed(2)} &euro;
                  </span>
                  {product.originalPrice && (
                    <span className="text-xs md:text-sm text-gray-400 line-through">
                      {product.originalPrice.toFixed(2)} &euro;
                    </span>
                  )}
                </div>
                <div className="mt-1 md:mt-2">
                  <StarRating rating={Math.floor(product.rating)} />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
