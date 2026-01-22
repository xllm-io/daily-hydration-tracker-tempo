import { format } from 'date-fns';
import { motion } from 'framer-motion';
import { Droplets } from 'lucide-react';
import { WaterEntry } from '@/hooks/use-hydration-tracker';
import { ScrollArea } from './ui/scroll-area';

interface DailyTimelineProps {
  entries: WaterEntry[];
}

export function DailyTimeline({ entries }: DailyTimelineProps) {
  if (entries.length === 0) {
    return (
      <div className="w-full max-w-md mx-auto">
        <div className="bg-[#F5F3EE] rounded-2xl p-6 shadow-[inset_2px_2px_6px_rgba(0,0,0,0.06),inset_-2px_-2px_6px_rgba(255,255,255,0.9)]">
          <div className="text-center text-gray-400 font-['Manrope'] text-sm">
            No water logged yet today
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-[#F5F3EE] rounded-2xl shadow-[inset_2px_2px_6px_rgba(0,0,0,0.06),inset_-2px_-2px_6px_rgba(255,255,255,0.9)]">
        <div className="p-4 border-b border-gray-200/50">
          <h3 className="font-['Outfit'] font-semibold text-gray-700 text-lg">
            Today's Timeline
          </h3>
        </div>
        <ScrollArea className="h-40">
          <div className="p-4 space-y-3">
            {[...entries].reverse().map((entry, index) => (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                className="flex items-center gap-4 bg-white/40 rounded-xl p-3
                         shadow-[2px_2px_6px_rgba(0,0,0,0.05),-2px_-2px_6px_rgba(255,255,255,0.8)]"
              >
                <div className="flex-shrink-0 w-10 h-10 rounded-full bg-gradient-to-br from-[#D4F1F4] to-[#00C9C8]
                              flex items-center justify-center shadow-[2px_2px_6px_rgba(0,201,200,0.2)]">
                  <Droplets className="w-5 h-5 text-white" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-['Outfit'] font-semibold text-gray-800 text-lg">
                    {entry.amount}ml
                  </div>
                  <div className="font-['Manrope'] text-xs text-gray-500">
                    {format(entry.timestamp, 'h:mm a')}
                  </div>
                </div>
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 0.3, delay: index * 0.05 + 0.1 }}
                  className="flex-shrink-0 w-2 h-2 rounded-full bg-gradient-to-br from-[#3AAEB4] to-[#00C9C8]"
                />
              </motion.div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  );
}
