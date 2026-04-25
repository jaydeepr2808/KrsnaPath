"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Lock, LogIn } from "lucide-react";
import Link from "next/link";
import { auth } from "@/lib/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/");
    } catch (err: unknown) {
      setError((err as Error).message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(255,153,51,0.05),transparent_70%)]" />
      
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        <div className={`glass p-8 md:p-12 rounded-[3rem] border-white/10 shadow-2xl transition-colors`}>
          <div className="text-center mb-10">
            <h1 className="text-4xl font-serif font-bold mb-3">Divine Login</h1>
            <p className="text-white/40 text-sm">Welcome back to your spiritual journey.</p>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-2xl text-red-500 text-xs font-bold text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-2">Email Address</label>
              <div className="relative">
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="w-full px-6 py-4 rounded-[1.5rem] bg-white/5 border border-white/10 focus:outline-none focus:border-primary transition-all text-white"
                  required
                />
                <Mail className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold uppercase tracking-widest text-primary ml-2">Password</label>
              <div className="relative">
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-6 py-4 rounded-[1.5rem] bg-white/5 border border-white/10 focus:outline-none focus:border-primary transition-all text-white"
                  required
                />
                <Lock className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20" size={18} />
              </div>
            </div>

            <button 
              type="submit"
              className="w-full py-4 bg-primary text-white rounded-[1.5rem] font-bold text-xs uppercase tracking-widest divine-glow hover:scale-[1.02] transition-all flex items-center justify-center gap-2"
            >
              Sign In <LogIn size={16} />
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-white/40 text-xs">
              Don&apos;t have an account?{" "}
              <Link href="/signup" className="text-primary font-bold hover:underline">Create One</Link>
            </p>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
