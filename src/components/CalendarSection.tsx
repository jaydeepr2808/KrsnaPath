import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar as CalendarIcon, Bell, Star, X, Clock, CheckCircle2 } from "lucide-react";
import emailjs from '@emailjs/browser';
import { useSettings } from "./SettingsProvider";
import { useAuth } from "./AuthProvider";
import { db } from "@/lib/firebase";
import { doc, updateDoc, getDoc } from "firebase/firestore";
import calendarData from "@/data/static-events.json";

interface Event {
  day: string;
  month: string;
  year: number;
  event: string;
  description: string;
  jsDate: Date;
}

// Helper: Parse JSON date to JS Date
const parseEventDate = (day: string, month: string, year: number) => {
  const monthIndex = ["JANUARY", "FEBRUARY", "MARCH", "APRIL", "MAY", "JUNE", "JULY", "AUGUST", "SEPTEMBER", "OCTOBER", "NOVEMBER", "DECEMBER"]
    .indexOf(month.toUpperCase());
  return new Date(year, monthIndex, parseInt(day));
};

const CalendarSection = () => {
  const { theme } = useSettings();
  const { user } = useAuth();
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [emailInput, setEmailInput] = useState("");
  const emailInputRef = useRef<HTMLInputElement>(null);
  
  const [events, setEvents] = useState<Event[]>(() => {
    const now = new Date();
    now.setHours(0, 0, 0, 0); // Start of today

    return calendarData
      .map(item => ({
        ...item,
        jsDate: parseEventDate(item.day, item.month, item.year)
      }))
      .filter(item => item.jsDate >= now)
      .sort((a, b) => a.jsDate.getTime() - b.jsDate.getTime())
      .slice(0, 4);
  });
  const [loading, setLoading] = useState(false);

  // Load subscription status from user profile
  useEffect(() => {
    if (user) {
      const fetchProfile = async () => {
        const userDoc = await getDoc(doc(db, "users", user.uid));
        if (userDoc.exists()) {
          const data = userDoc.data();
          if (data) {
            setIsSubscribed(data.isSubscribed || false);
            setEmailInput(data.email || user.email || "");
          }
        }
      };
      fetchProfile();
    } else {
      // Use setTimeout to avoid synchronous setState in effect warning if needed, 
      // but here it's actually conditional so it should be fine.
      // However, to be extra safe for the linter:
      const timer = setTimeout(() => setIsSubscribed(false), 0);
      return () => clearTimeout(timer);
    }
  }, [user]);

  // Modal State
  const [modalOpen, setModalOpen] = useState(false);
  const [modalConfig, setModalConfig] = useState<{
    type: 'alert' | 'prompt';
    title: string;
    message: string;
    onConfirm: (val?: string) => void;
    placeholder?: string;
    initialValue?: string;
  } | null>(null);
  const [promptValue, setPromptValue] = useState("");

  const showCustomModal = (config: {
    type: 'alert' | 'prompt';
    title: string;
    message: string;
    onConfirm: (val?: string) => void;
    placeholder?: string;
    initialValue?: string;
  }) => {
    setModalConfig(config);
    setPromptValue(config?.initialValue || "");
    setModalOpen(true);
  };

  const getTodayInfo = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const todayEvent = events.find(e => e.jsDate.getTime() === today.getTime());
    return todayEvent ? todayEvent.event : "a peaceful day of devotion";
  };

  const handleSubscribe = async () => {
    if (!user) {
      showCustomModal({
        type: 'alert',
        title: 'Login Required',
        message: 'Please login or create a dashboard to subscribe to divine alerts.',
        onConfirm: () => window.location.href = '/login'
      });
      return;
    }

    if (!emailInput) {
      showCustomModal({
        type: 'alert',
        title: 'Email Required',
        message: 'Please enter a valid email address to join the community.',
        onConfirm: () => {}
      });
      return;
    }

    const performSubscription = async (isSimulated: boolean) => {
      // Configuration IDs
      const SERVICE_ID = 'service_3m4n5rk';
      const TEMPLATE_ID = 'template_0hdqikd';
      const PUBLIC_KEY = 'cHHKrruDpFc4oOuM-';

      if (!isSimulated) {
        const templateParams = {
          to_email: emailInput,
          message: `Hare Krishna! Thank you for subscribing. Today's current holy day is ${getTodayInfo()}`,
        };
        try {
          await emailjs.send(SERVICE_ID, TEMPLATE_ID, templateParams, PUBLIC_KEY);
        } catch (error) {
          console.error("EmailJS Error:", error);
        }
      }
      
      await updateDoc(doc(db, "users", user.uid), {
        isSubscribed: true,
        email: emailInput
      });

      setIsSubscribed(true);
      showCustomModal({
        type: 'alert',
        title: 'Divine Welcome!',
        message: isSimulated 
          ? 'Hare Krishna! Subscription simulated.\n\nNote: Please configure your EmailJS IDs for real emails.'
          : 'Successfully subscribed! Check your inbox for a welcome email.',
        onConfirm: () => {}
      });
    };

    performSubscription(false);
  };

  const handleSetReminder = async (event: Event) => {
    if (!user) {
      showCustomModal({ type: 'alert', title: 'Login Required', message: 'Please login to set reminders.', onConfirm: () => window.location.href = '/login' });
      return;
    }

    if (!isSubscribed) {
      showCustomModal({ type: 'alert', title: 'Subscribers Only', message: 'Please subscribe first to enable reminders!', onConfirm: () => emailInputRef.current?.focus() });
      return;
    }

    showCustomModal({
      type: 'prompt',
      title: 'Set Reminder Time',
      message: `When should we remind you about ${event.event}?`,
      initialValue: "07:00 AM",
      onConfirm: async (customTime?: string) => {
        if (!customTime) return;
        await updateDoc(doc(db, "users", user.uid), { reminderTime: customTime });
        showCustomModal({ type: 'alert', title: 'Reminder Set', message: `Hare Krishna! A reminder is set for ${event.event} at ${customTime}.`, onConfirm: () => {} });
      }
    });
  };

  return (
    <section className="py-24 relative overflow-hidden" id="calendar">
       <AnimatePresence>
         {modalOpen && modalConfig && (
           <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setModalOpen(false)} className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
              <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className={`relative w-full max-w-md overflow-hidden rounded-[2.5rem] border p-8 shadow-2xl transition-colors ${theme === 'Vedic Light' ? 'bg-[#FFFFFF] border-primary/30' : 'bg-[#1A1108] border-white/10'}`}>
                <button onClick={() => setModalOpen(false)} className="absolute top-6 right-6 text-white/20 hover:text-primary transition-colors"><X size={20} /></button>
                <div className="mb-6">
                   <div className="w-12 h-12 bg-primary/20 rounded-2xl flex items-center justify-center text-primary mb-6">{modalConfig.type === 'alert' ? <CheckCircle2 size={24} /> : <Clock size={24} />}</div>
                   <h3 className="text-2xl font-serif font-bold mb-2">{modalConfig.title}</h3>
                   <p className={`text-sm leading-relaxed ${theme === 'Vedic Light' ? 'text-black/60' : 'text-white/40'}`}>{modalConfig.message}</p>
                </div>
                {modalConfig.type === 'prompt' && (
                  <div className="mb-8">
                     <label className="text-[10px] font-bold uppercase tracking-widest text-primary mb-2 block">Select Time</label>
                     <div className="relative">
                        <input type="time" value={promptValue} onChange={(e) => setPromptValue(e.target.value)} className={`w-full px-6 py-4 rounded-2xl border bg-transparent focus:outline-none focus:border-primary transition-all font-bold ${theme === 'Vedic Light' ? 'border-black/10 text-black' : 'border-white/10 text-white'}`} />
                        <Clock className="absolute right-6 top-1/2 -translate-y-1/2 text-white/20 pointer-events-none" size={18} />
                     </div>
                  </div>
                )}
                <div className="flex gap-4">
                   {modalConfig.type === 'prompt' && (
                     <button onClick={() => setModalOpen(false)} className={`flex-1 py-4 rounded-2xl font-bold text-xs uppercase tracking-widest border transition-all ${theme === 'Vedic Light' ? 'border-black/10 text-black/40 hover:bg-black/5' : 'border-white/10 text-white/40 hover:bg-white/5'}`}>Cancel</button>
                   )}
                   <button onClick={() => { setModalOpen(false); modalConfig.onConfirm(promptValue); }} className="flex-1 py-4 bg-primary text-white rounded-2xl font-bold text-xs uppercase tracking-widest divine-glow hover:scale-105 transition-all">Confirm</button>
                </div>
              </motion.div>
           </div>
         )}
       </AnimatePresence>

       <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <CalendarIcon size={18} className="text-primary" />
                <span className="text-xs font-bold uppercase tracking-widest text-primary">Vaishnav Calendar</span>
              </div>
              <h2 className="text-4xl font-serif font-bold">Upcoming Holy Days</h2>
            </div>
            <button className="px-6 py-2 border border-white/10 rounded-full text-sm font-medium hover:bg-white/5 transition-all text-white/60">
              View Full 2026-27 Calendar
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 min-h-[300px]">
            <AnimatePresence mode="popLayout">
              {events.length > 0 ? (
                events.map((event, i) => (
                  <motion.div
                    key={`${event.day}-${event.month}-${event.year}`}
                    layout
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, x: -50 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    className={`glass p-8 rounded-[2.5rem] border-white/5 relative group transition-opacity ${!isSubscribed ? 'opacity-60' : 'opacity-100'}`}
                  >
                    {event.event.toLowerCase().includes('ekadashi') && (
                      <div className="absolute top-6 right-6 text-accent animate-pulse">
                        <Star size={18} fill="currentColor" />
                      </div>
                    )}
                    
                    <div className="text-4xl font-serif font-bold text-primary mb-1">
                      {event.day}
                    </div>
                    <div className="text-xs font-bold text-white/40 uppercase tracking-[0.2em] mb-6">
                      {event.month}
                    </div>
                    
                    <h3 className="text-xl font-bold mb-4 group-hover:text-primary transition-colors line-clamp-1">
                      {event.event}
                    </h3>
                    <p className="text-sm text-white/40 leading-relaxed mb-8 h-12 overflow-hidden text-ellipsis">
                      {event.description}
                    </p>
                    
                    <button 
                      onClick={() => handleSetReminder(event)}
                      className={`w-full py-4 rounded-2xl flex items-center justify-center gap-3 text-[10px] font-bold uppercase tracking-widest border transition-all ${
                        isSubscribed 
                          ? 'bg-primary/10 border-primary/30 hover:bg-primary/20 text-white' 
                          : 'bg-white/5 border-white/5 text-white/20 cursor-not-allowed'
                      }`}
                    >
                      {isSubscribed ? 'Set Reminder' : 'Subscribe to Enable'}
                    </button>
                  </motion.div>
                ))
              ) : !loading && (
                <motion.div 
                  initial={{ opacity: 0 }} 
                  animate={{ opacity: 1 }} 
                  className="col-span-full flex flex-col items-center justify-center py-20 text-center"
                >
                  <CalendarIcon size={48} className="text-white/10 mb-4" />
                  <h3 className="text-xl font-bold text-white/60">No more events this year</h3>
                  <p className="text-white/20 text-sm mt-2">Check back soon for next year&apos;s divine schedule.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-16 p-10 rounded-[3rem] bg-gradient-to-r from-primary/10 to-accent/5 border border-primary/20 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="flex items-center gap-6">
              <div className="w-20 h-20 rounded-3xl bg-primary/20 flex items-center justify-center text-primary">
                 <Bell size={40} />
              </div>
              <div>
                <h4 className="text-2xl font-bold mb-2">Never miss an Ekadashi again</h4>
                <p className="text-white/40 text-sm">Get real-time notifications for fasting times and festival alerts.</p>
              </div>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <input 
                ref={emailInputRef}
                type="email" 
                value={emailInput}
                onChange={(e) => setEmailInput(e.target.value)}
                placeholder="Your spiritual email" 
                className="px-8 py-4 rounded-2xl bg-background border border-white/10 focus:outline-none focus:border-primary transition-all flex-1 md:w-72"
              />
              <button 
                onClick={handleSubscribe}
                className={`px-10 py-4 rounded-2xl font-bold text-sm uppercase tracking-widest transition-all ${isSubscribed ? 'bg-green-500/20 text-green-500 border border-green-500/30' : 'bg-primary text-white divine-glow hover:scale-105'}`}
              >
                {isSubscribed ? 'Subscribed' : 'Join Now'}
              </button>
            </div>
          </div>
       </div>
    </section>
  );
};

export default CalendarSection;


