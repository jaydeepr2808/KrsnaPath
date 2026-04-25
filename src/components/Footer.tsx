"use client";

import { MessageCircle, Globe, Mail, Heart, MapPin, Phone } from "lucide-react";
import Link from "next/link";

const Footer = () => {
  return (
    <footer className="bg-background pt-24 pb-12 border-t border-white/5 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand Col */}
          <div className="space-y-6">
            <Link href="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
                <span className="text-white text-xl font-bold">ॐ</span>
              </div>
              <span className="text-2xl font-serif font-bold tracking-wider text-white">
                KRSNA
              </span>
            </Link>
            <p className="text-white/40 text-sm leading-relaxed">
              Dedicated to spreading the divine message of Bhagavad Gita and 
              promoting a life of Krishna Consciousness through technology and art.
            </p>
            <div className="flex gap-4">
              {[MessageCircle, Globe, Mail].map((Icon, i) => (
                <button key={i} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary/20 hover:text-primary transition-all border border-white/5">
                  <Icon size={18} />
                </button>
              ))}
            </div>
          </div>

          {/* Links Col 1 */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Resources</h4>
            <ul className="space-y-4">
              {["Daily Verse", "Gita Chapters", "Krishna Lilas", "Chanting Guide", "Bhakti Yoga"].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-white/40 hover:text-primary transition-colors text-sm">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links Col 2 */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Community</h4>
            <ul className="space-y-4">
              {["Events & Festivals", "Local Temples", "Discussion Forum", "Volunteer", "Donate"].map((link) => (
                <li key={link}>
                  <Link href="#" className="text-white/40 hover:text-primary transition-colors text-sm">{link}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Col */}
          <div>
            <h4 className="text-white font-bold mb-6 text-sm uppercase tracking-widest">Connect</h4>
            <ul className="space-y-4 text-sm">
              <li className="flex items-center gap-3 text-white/40">
                <MapPin size={18} className="text-primary" /> 
                Sri Sri Radha Giridhariji Anand, Gujarat, India
              </li>
              <li className="flex items-center gap-3 text-white/40">
                <Phone size={18} className="text-primary" />
                +91 9313532749
              </li>

              <li className="flex items-center gap-3 text-white/40">
                <Mail size={18} className="text-primary" />
                wisdom@krsna.com
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-white/20 text-xs">
            © 2026 KRSNA Platform. All rights reserved. Made with <Heart size={10} className="inline text-red-500" fill="currentColor" /> for Sri Krishna.
          </p>
          <div className="flex gap-8 text-xs text-white/20 uppercase tracking-widest font-bold">
            <Link href="#" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link href="#" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
