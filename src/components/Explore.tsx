"use client";

import React from "react";
import { motion } from "framer-motion";
import { Atom, Globe, Lightbulb } from "lucide-react";

const concepts = [
  {
    title: "Quantum Levitation",
    description: "Utilizing superconductors to trap magnetic fields, allowing objects to float with zero friction.",
    icon: Atom,
    color: "text-primary",
  },
  {
    title: "Dark Energy Propulsion",
    description: "Harnessing the mysterious force that accelerates the expansion of the universe for starship travel.",
    icon: Globe,
    color: "text-secondary",
  },
  {
    title: "Zero-Point Energy",
    description: "Extracting energy from the vacuum of space to create localized gravity-nullification zones.",
    icon: Lightbulb,
    color: "text-accent",
  },
];

export default function Explore() {
  return (
    <section className="py-24 px-4 max-w-7xl mx-auto">
      <div className="text-center mb-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-4 text-white">Explore the Multiverse</h2>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Delve into the theories and experiments that are making antigravity a reality.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {concepts.map((concept, index) => (
          <motion.div
            key={concept.title}
            whileHover={{ y: -10, scale: 1.02 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.2 }}
            className="p-8 glass rounded-3xl border border-white/5 relative group cursor-pointer"
          >
            <div className={`mb-6 p-4 rounded-2xl bg-white/5 inline-block ${concept.color}`}>
              <concept.icon className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold mb-4 text-white">{concept.title}</h3>
            <p className="text-gray-400 leading-relaxed">{concept.description}</p>
            
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-white/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
          </motion.div>
        ))}
      </div>
    </section>
  );
}
