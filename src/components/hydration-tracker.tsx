import { useHydrationTracker } from '@/hooks/use-hydration-tracker';
import { WaterWaveProgress } from './water-wave-progress';
import { QuickLogButtons } from './quick-log-buttons';
import { DailyTimeline } from './daily-timeline';
import { ReminderCard } from './reminder-card';
import { CelebrationModal } from './celebration-modal';
import { motion } from 'framer-motion';

export function HydrationTracker() {
  const {
    currentDay,
    reminderSettings,
    showCelebration,
    goalAmount,
    progressPercentage,
    addWaterEntry,
    updateReminderSettings,
    closeCelebration,
  } = useHydrationTracker();

  return (
    <div className="min-h-screen w-full bg-[#F5F3EE] relative overflow-hidden">
      {/* Subtle noise texture */}
      <div 
        className="fixed inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto px-6 py-8 space-y-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <h1 className="font-['Outfit'] font-bold text-4xl text-gray-800 mb-2">
            Daily Hydration
          </h1>
          <p className="font-['Manrope'] text-gray-600">
            Stay healthy, stay hydrated
          </p>
        </motion.div>

        {/* Water Wave Progress - Takes up 60% of visual space */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="py-8"
        >
          <WaterWaveProgress
            percentage={progressPercentage}
            currentAmount={currentDay.totalAmount}
            goalAmount={goalAmount}
          />
        </motion.div>

        {/* Quick Log Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <QuickLogButtons onLogWater={addWaterEntry} />
        </motion.div>

        {/* Reminder Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <ReminderCard
            settings={reminderSettings}
            onUpdateSettings={updateReminderSettings}
          />
        </motion.div>

        {/* Daily Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <DailyTimeline entries={currentDay.entries} />
        </motion.div>
      </div>

      {/* Celebration Modal */}
      <CelebrationModal
        isOpen={showCelebration}
        onClose={closeCelebration}
        totalAmount={currentDay.totalAmount}
        entryCount={currentDay.entries.length}
      />
    </div>
  );
}
