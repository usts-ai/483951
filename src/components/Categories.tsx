import React from "react";
import { motion } from "framer-motion";
import { categories } from "../data/mockData";

const Categories: React.FC = () => {
  return (
    <section id="categories" className="py-16 md:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.7 }}
        className="text-center mb-10 md:mb-16"
      >
        <span className="text-[#E60023] text-xs md:text-sm font-semibold tracking-[0.2em] uppercase">
          Explorer
        </span>
        <h2
          className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-gray-900 mt-2 md:mt-3"
          style={{ fontFamily: "'Playfair Display', serif" }}
        >
          Nos Categories
        </h2>
        <p className="text-gray-500 mt-3 md:mt-4 max-w-lg mx-auto text-sm md:text-base">
          Trouvez votre bonheur parmi des milliers d{"'"}articles soigneusement
          selectionnes
        </p>
      </motion.div>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-3 sm:gap-4 md:gap-6">
        {categories.map((cat, i) => (
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: i * 0.1 }}
            whileHover={{ y: -8 }}
            className={`relative overflow-hidden rounded-2xl md:rounded-3xl cursor-pointer group ${
              i === 0 || i === 5 ? "md:row-span-1" : ""
            }`}
            style={{ aspectRatio: i === 0 || i === 3 ? "3/4" : "1/1" }}
          >
            <img
              src={cat.image}
              alt={cat.name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent transition-all duration-500 group-hover:from-black/80" />
            <div className="absolute bottom-0 left-0 right-0 p-4 sm:p-5 md:p-6">
              <h3 className="text-white text-lg sm:text-xl md:text-2xl font-bold tracking-wide">
                {cat.name}
              </h3>
              <p className="text-white/60 text-xs sm:text-sm mt-1">
                {cat.count.toLocaleString("fr-FR")} articles
              </p>
            </div>
            <motion.div
              initial={{ x: "100%" }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute top-4 right-4 bg-white text-black w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
              <svg
                className="w-4 h-4 md:w-5 md:h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
