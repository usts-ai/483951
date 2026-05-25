import React, { useState } from "react";
import { motion } from "framer-motion";

const footerLinks = {
  decouvrir: [
    { label: "Femme", href: "#" },
    { label: "Homme", href: "#" },
    { label: "Enfants", href: "#" },
    { label: "Tendances", href: "#" },
    { label: "Nouveautes", href: "#" },
  ],
  aide: [
    { label: "Centre d'aide", href: "#" },
    { label: "Livraison", href: "#" },
    { label: "Retours", href: "#" },
    { label: "Guide des tailles", href: "#" },
    { label: "Paiement securise", href: "#" },
  ],
  entreprise: [
    { label: "A propos", href: "#" },
    { label: "Carrieres", href: "#" },
    { label: "Presse", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Contact", href: "#" },
  ],
};

const Footer: React.FC = () => {
  const [email, setEmail] = useState("");

  return (
    <footer className="bg-black text-white">
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.7 }}
        className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
      >
        <div className="py-12 md:py-16 border-b border-white/10">
          <div className="max-w-2xl mx-auto text-center">
            <h3
              className="text-2xl sm:text-3xl md:text-4xl font-black mb-3 md:mb-4"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Rejoignez la communaute
            </h3>
            <p className="text-white/50 text-sm md:text-base mb-6 md:mb-8">
              Inscrivez-vous pour recevoir les dernieres tendances et offres
              exclusives.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Votre email"
                className="flex-1 bg-white/10 border border-white/20 rounded-full px-5 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#E60023] transition-colors"
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-[#E60023] text-white px-6 py-3 rounded-full text-sm font-semibold hover:bg-[#c4001e] transition-colors whitespace-nowrap"
              >
                S{"'"}inscrire
              </motion.button>
            </div>
          </div>
        </div>

        <div className="py-10 md:py-14 grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-10">
          <div className="col-span-2 md:col-span-1 mb-4 md:mb-0">
            <span
              className="text-2xl md:text-3xl font-black tracking-tighter inline-block mb-4 cursor-pointer"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              VESTIO
            </span>
            <p className="text-white/40 text-sm leading-relaxed max-w-xs">
              La plateforme de mode responsable qui connecte acheteurs et
              vendeurs passionnes.
            </p>
            <div className="flex gap-3 mt-5">
              {["instagram", "twitter", "facebook", "tiktok"].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ scale: 1.15, y: -3 }}
                  whileTap={{ scale: 0.9 }}
                  className="w-9 h-9 md:w-10 md:h-10 rounded-full bg-white/10 flex items-center justify-center text-white/60 hover:bg-[#E60023] hover:text-white transition-all duration-300 text-xs font-bold uppercase"
                >
                  {social[0].toUpperCase()}
                </motion.a>
              ))}
            </div>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-4 md:mb-5">
                {title === "decouvrir"
                  ? "Decouvrir"
                  : title === "aide"
                  ? "Aide"
                  : "Entreprise"}
              </h4>
              <ul className="space-y-2 md:space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-white/40 text-sm hover:text-white transition-colors duration-300 relative group inline-block"
                    >
                      {link.label}
                      <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-[#E60023] transition-all duration-300 group-hover:w-full" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="py-6 md:py-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
          <p className="text-white/30 text-xs md:text-sm">
            &copy; 2025 VESTIO. Tous droits reserves.
          </p>
          <div className="flex gap-4 md:gap-6 text-white/30 text-xs md:text-sm">
            <span className="hover:text-white transition-colors cursor-pointer">
              CGU
            </span>
            <span className="hover:text-white transition-colors cursor-pointer">
              Confidentialite
            </span>
            <span className="hover:text-white transition-colors cursor-pointer">
              Cookies
            </span>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};

export default Footer;
