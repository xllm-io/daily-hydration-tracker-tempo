import { useState, useEffect, useCallback } from 'react';
import { format } from 'date-fns';

export interface WaterEntry {
  id: string;
  amount: number;
  timestamp: Date;
}

export interface DayData {
  date: string;
  entries: WaterEntry[];
  totalAmount: number;
  goalReached: boolean;
}

export interface ReminderSettings {
  enabled: boolean;
  interval: 30 | 60 | 120; // minutes
  lastReminder?: Date;
}

const GOAL_AMOUNT = 2000; // ml
const STORAGE_KEY = 'hydration-tracker-data';
const REMINDER_KEY = 'hydration-reminder-settings';

export function useHydrationTracker() {
  const [currentDay, setCurrentDay] = useState<DayData>(() => {
    const today = format(new Date(), 'yyyy-MM-dd');
    const stored = localStorage.getItem(STORAGE_KEY);
    
    if (stored) {
      const data = JSON.parse(stored);
      if (data.date === today) {
        return {
          ...data,
          entries: data.entries.map((entry: any) => ({
            ...entry,
            timestamp: new Date(entry.timestamp),
          })),
        };
      }
    }
    
    return {
      date: today,
      entries: [],
      totalAmount: 0,
      goalReached: false,
    };
  });

  const [reminderSettings, setReminderSettings] = useState<ReminderSettings>(() => {
    const stored = localStorage.getItem(REMINDER_KEY);
    if (stored) {
      const settings = JSON.parse(stored);
      return {
        ...settings,
        lastReminder: settings.lastReminder ? new Date(settings.lastReminder) : undefined,
      };
    }
    return {
      enabled: false,
      interval: 60,
    };
  });

  const [showCelebration, setShowCelebration] = useState(false);

  // Save to localStorage whenever data changes
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(currentDay));
  }, [currentDay]);

  useEffect(() => {
    localStorage.setItem(REMINDER_KEY, JSON.stringify(reminderSettings));
  }, [reminderSettings]);

  // Check if it's a new day and reset
  useEffect(() => {
    const checkNewDay = () => {
      const today = format(new Date(), 'yyyy-MM-dd');
      if (currentDay.date !== today) {
        setCurrentDay({
          date: today,
          entries: [],
          totalAmount: 0,
          goalReached: false,
        });
      }
    };

    checkNewDay();
    const interval = setInterval(checkNewDay, 60000); // Check every minute
    return () => clearInterval(interval);
  }, [currentDay.date]);

  const addWaterEntry = useCallback((amount: number) => {
    const newEntry: WaterEntry = {
      id: `${Date.now()}-${Math.random()}`,
      amount,
      timestamp: new Date(),
    };

    setCurrentDay((prev) => {
      const newTotal = prev.totalAmount + amount;
      const wasGoalReached = prev.goalReached;
      const isGoalReached = newTotal >= GOAL_AMOUNT;

      // Show celebration only when goal is first reached
      if (isGoalReached && !wasGoalReached) {
        setTimeout(() => setShowCelebration(true), 300);
      }

      return {
        ...prev,
        entries: [...prev.entries, newEntry],
        totalAmount: newTotal,
        goalReached: isGoalReached,
      };
    });
  }, []);

  const updateReminderSettings = useCallback((settings: Partial<ReminderSettings>) => {
    setReminderSettings((prev) => ({ ...prev, ...settings }));
  }, []);

  const closeCelebration = useCallback(() => {
    setShowCelebration(false);
  }, []);

  const progressPercentage = Math.min((currentDay.totalAmount / GOAL_AMOUNT) * 100, 100);

  return {
    currentDay,
    reminderSettings,
    showCelebration,
    goalAmount: GOAL_AMOUNT,
    progressPercentage,
    addWaterEntry,
    updateReminderSettings,
    closeCelebration,
  };
}
