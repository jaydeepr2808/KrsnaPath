import { db } from "./firebase";
import { 
  doc, 
  updateDoc, 
  setDoc, 
  getDoc, 
  increment, 
  arrayUnion, 
  Timestamp
} from "firebase/firestore";

/**
 * Spiritual Service for KRSNA Platform
 */

// Helper: Ensure User Stats Document Exists
const ensureUserStatsDoc = async (userId: string) => {
  const userRef = doc(db, "user_stats", userId);
  const docSnap = await getDoc(userRef);
  
  if (!docSnap.exists()) {
    await setDoc(userRef, {
      totalRounds: 0,
      monthlyRounds: 0,
      recentChanting: [],
      wisdomHistory: [],
      bhaktiStreak: 1,
      lastActiveDate: Timestamp.now(),
      lastMonthReset: Timestamp.now()
    });
  }
  return userRef;
};

// 1. Save Chanting Session
export const saveChantingSession = async (userId: string, rounds: number, beads: number) => {
  const today = new Date();
  
  try {
    const userRef = await ensureUserStatsDoc(userId);
    const docSnap = await getDoc(userRef);
    const data = docSnap.data();
    
    let lastReset = data?.lastMonthReset?.toDate() || new Date();
    
    // Check if we need to reset monthly rounds
    if (today.getMonth() !== lastReset.getMonth() || today.getFullYear() !== lastReset.getFullYear()) {
      await updateDoc(userRef, { 
        monthlyRounds: rounds,
        lastMonthReset: Timestamp.now()
      });
    } else {
      await updateDoc(userRef, { 
        monthlyRounds: increment(rounds) 
      });
    }

    await updateDoc(userRef, {
      totalRounds: increment(rounds),
      recentChanting: arrayUnion({ date: today.toISOString(), rounds, beads }),
      lastActiveDate: Timestamp.now()
    });
    
    await calculateStreak(userId);
  } catch (error) {
    console.error("Error saving chanting session:", error);
  }
};

// 4. Record Daily Login
export const recordDailyLogin = async (userId: string) => {
  try {
    const userRef = await ensureUserStatsDoc(userId);
    await calculateStreak(userId);
    await updateDoc(userRef, {
      lastActiveDate: Timestamp.now()
    });
  } catch (error) {
    console.error("Error recording daily login:", error);
  }
};

// 2. Record Quiz Score
export const recordQuizScore = async (userId: string, score: number, total: number) => {
  try {
    const userRef = await ensureUserStatsDoc(userId);
    await updateDoc(userRef, {
      wisdomHistory: arrayUnion({ 
        date: new Date().toISOString(), 
        score, 
        total, 
        type: "quiz" 
      }),
      lastActiveDate: Timestamp.now()
    });
  } catch (error) {
    console.error("Error recording quiz score:", error);
  }
};

// 3. Mark Verse as Learned
export const markVerseAsRead = async (userId: string, verseRef: string) => {
  try {
    const userRef = await ensureUserStatsDoc(userId);
    await updateDoc(userRef, {
      wisdomHistory: arrayUnion({ 
        date: new Date().toISOString(), 
        reference: verseRef, 
        type: "read" 
      }),
      lastActiveDate: Timestamp.now()
    });
  } catch (error) {
    console.error("Error marking verse as read:", error);
  }
};

// Utility: Calculate Bhakti Streak
const calculateStreak = async (userId: string) => {
  const userRef = doc(db, "user_stats", userId);
  const docSnap = await getDoc(userRef);
  if (!docSnap.exists()) return;

  const data = docSnap.data();
  if (!data.lastActiveDate) return;

  const lastActive = data.lastActiveDate.toDate();
  const today = new Date();
  
  // Set times to midnight for accurate day comparison
  const d1 = new Date(lastActive.getFullYear(), lastActive.getMonth(), lastActive.getDate());
  const d2 = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  
  const diffTime = d2.getTime() - d1.getTime();
  const diffDays = Math.floor(diffTime / (1000 * 60 * 60 * 24));

  if (diffDays === 0) {
    // Already active today, do nothing
    return;
  } else if (diffDays === 1) {
    // Consecutive day
    await updateDoc(userRef, { bhaktiStreak: increment(1) });
  } else {
    // Gap found, reset streak
    await updateDoc(userRef, { bhaktiStreak: 1 });
  }
};

