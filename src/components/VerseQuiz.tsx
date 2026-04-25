"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { HelpCircle, Check, X, Award, ChevronRight } from "lucide-react";
import { getDailyVerse, Question } from "@/lib/verses";
import { useAuth } from "./AuthProvider";
import { recordQuizScore } from "@/lib/firebaseService";

const VerseQuiz = () => {
  const dailyVerse = getDailyVerse();
  const questions: Question[] = dailyVerse.questions;
  const { user } = useAuth();
  
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);
  const [quizComplete, setQuizComplete] = useState(false);

  const saveQuizScore = async (finalScore: number) => {
    if (!user) return;
    await recordQuizScore(user.uid, finalScore, questions.length);
  };

  const handleOptionSelect = (idx: number) => {
    if (selectedOption !== null) return;
    
    setSelectedOption(idx);
    const correct = idx === questions[currentQuestion].answer;
    setIsCorrect(correct);
    if (correct) setScore(score + 1);
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedOption(null);
      setIsCorrect(null);
    } else {
      setQuizComplete(true);
      saveQuizScore(score);
    }
  };

  return (
    <section className="py-24 bg-surface/30">
      <div className="container mx-auto px-6">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-8">
             <HelpCircle className="text-secondary" />
             <span className="text-xs font-bold uppercase tracking-[0.3em] text-white/40">Daily Wisdom Quiz</span>
          </div>

          <motion.div 
            layout
            className="glass p-10 md:p-16 rounded-[3rem] border-white/10 relative overflow-hidden"
          >
             {!quizComplete ? (
               <AnimatePresence mode="wait">
                 <motion.div
                   key={currentQuestion}
                   initial={{ opacity: 0, x: 20 }}
                   animate={{ opacity: 1, x: 0 }}
                   exit={{ opacity: 0, x: -20 }}
                 >
                    <div className="flex justify-between items-center mb-10">
                       <span className="text-xs font-bold text-primary px-3 py-1 bg-primary/10 rounded-full border border-primary/20">
                         Question {currentQuestion + 1} of {questions.length}
                       </span>
                       <div className="text-sm font-medium text-white/40">Score: {score}</div>
                    </div>

                    <h3 className="text-2xl md:text-3xl font-serif font-bold mb-10 leading-snug">
                      {questions[currentQuestion].text}
                    </h3>

                    <div className="space-y-4">
                      {questions[currentQuestion].options.map((opt, i) => (
                        <button
                          key={i}
                          onClick={() => handleOptionSelect(i)}
                          className={`w-full p-6 rounded-2xl border text-left font-medium transition-all flex items-center justify-between group ${
                            selectedOption === i 
                              ? (isCorrect ? "bg-green-500/20 border-green-500 text-white" : "bg-red-500/20 border-red-500 text-white")
                              : (selectedOption !== null && i === questions[currentQuestion].answer ? "bg-green-500/20 border-green-500" : "bg-white/5 border-white/5 hover:bg-white/10")
                          }`}
                        >
                          {opt}
                          {selectedOption === i && (
                            isCorrect ? <Check size={20} className="text-green-500" /> : <X size={20} className="text-red-500" />
                          )}
                        </button>
                      ))}
                    </div>

                    {selectedOption !== null && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="mt-10 pt-10 border-t border-white/10"
                      >
                         <p className="text-white/40 text-sm leading-relaxed mb-8 italic">
                           &quot;{questions[currentQuestion].explanation}&quot;
                         </p>
                         <button 
                           onClick={nextQuestion}
                           className="w-full py-4 bg-primary text-white rounded-full font-bold flex items-center justify-center gap-3 divine-glow"
                         >
                           {currentQuestion === questions.length - 1 ? "Finish Quiz" : "Next Question"}
                           <ChevronRight size={18} />
                         </button>
                      </motion.div>
                    )}
                 </motion.div>
               </AnimatePresence>
             ) : (
               <motion.div 
                 initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="text-center py-10"
               >
                  <div className="w-24 h-24 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-8 text-primary">
                    <Award size={48} />
                  </div>
                  <h3 className="text-4xl font-serif font-bold mb-4">Quiz Complete!</h3>
                  <p className="text-white/40 mb-10">You&apos;ve earned <span className="text-primary font-bold">{score * 50} Karma Points</span> today.</p>
                  
                  <div className="p-8 rounded-3xl bg-white/5 border border-white/10 mb-10">
                     <p className="text-xs uppercase tracking-widest font-bold text-white/20 mb-4">Achievement Unlocked</p>
                     <h4 className="text-xl font-bold text-accent">Gita Learner I</h4>
                  </div>

                  <button 
                    onClick={() => {
                      setQuizComplete(false);
                      setCurrentQuestion(0);
                      setScore(0);
                      setSelectedOption(null);
                      setIsCorrect(null);
                    }}
                    className="px-10 py-4 border border-white/10 rounded-full font-bold hover:bg-white/5 transition-all"
                  >
                    Try Again tomorrow
                  </button>
               </motion.div>
             )}
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VerseQuiz;
