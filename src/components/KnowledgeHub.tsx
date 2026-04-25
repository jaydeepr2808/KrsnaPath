"use client";

import React from "react";
import { motion } from "framer-motion";
import { BookOpen, CheckCircle2, ChevronRight, Clock } from "lucide-react";

const articles = [
  {
    title: "Einstein's Field Equations",
    summary: "Understanding the curvature of spacetime and where gravity comes from.",
    time: "5 min read",
    progress: 100,
  },
  {
    title: "The Casimir Effect",
    summary: "How vacuum fluctuations can produce measurable forces between plates.",
    time: "8 min read",
    progress: 40,
  },
  {
    title: "Warp Drive Engineering",
    summary: "The practicalities of Alcubierre drives and negative mass matter.",
    time: "12 min read",
    progress: 0,
  },
];

export default function KnowledgeHub() {
  return (
    <section className="py-24 px-4 bg-white/[0.02]">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-secondary font-bold uppercase tracking-widest text-sm mb-2 block">Research</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white">Knowledge Hub</h2>
          </div>
          <button className="text-primary font-bold flex items-center gap-2 group">
            View All Research <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="space-y-6">
          {articles.map((article, index) => (
            <motion.div
              key={article.title}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group p-6 md:p-8 glass rounded-3xl border border-white/5 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 hover:bg-white/5 transition-colors cursor-pointer"
            >
              <div className="flex items-start gap-6 max-w-3xl">
                <div className="hidden md:flex flex-shrink-0 w-16 h-16 rounded-2xl bg-secondary/10 items-center justify-center text-secondary">
                  <BookOpen className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-secondary transition-colors underline-offset-4 group-hover:underline">
                    {article.title}
                  </h3>
                  <p className="text-gray-400 mb-4">{article.summary}</p>
                  <div className="flex items-center gap-4 text-sm text-gray-500">
                    <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {article.time}</span>
                    {article.progress === 100 && (
                      <span className="flex items-center gap-1.5 text-green-500 font-medium">
                        <CheckCircle2 className="w-4 h-4" /> Completed
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="w-full md:w-48">
                <div className="flex justify-between items-center mb-2">
                  <span className="text-xs text-gray-500 uppercase font-bold">Progress</span>
                  <span className="text-xs text-white font-bold">{article.progress}%</span>
                </div>
                <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${article.progress}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, delay: 0.5 }}
                    className="h-full bg-gradient-to-r from-secondary to-primary"
                  />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
