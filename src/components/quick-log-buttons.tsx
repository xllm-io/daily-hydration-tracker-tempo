import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from './ui/dialog';

interface QuickLogButtonsProps {
  onLogWater: (amount: number) => void;
}

export function QuickLogButtons({ onLogWater }: QuickLogButtonsProps) {
  const [customAmount, setCustomAmount] = useState('');
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const presetAmounts = [250, 500, 750];

  const handlePresetClick = (amount: number) => {
    onLogWater(amount);
  };

  const handleCustomSubmit = () => {
    const amount = parseInt(customAmount);
    if (amount > 0 && amount <= 2000) {
      onLogWater(amount);
      setCustomAmount('');
      setIsDialogOpen(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-[#F5F3EE] rounded-[2rem] p-3 shadow-[inset_4px_4px_8px_rgba(0,0,0,0.08),inset_-4px_-4px_8px_rgba(255,255,255,0.9)]">
        <div className="flex items-center justify-between gap-3">
          {presetAmounts.map((amount) => (
            <motion.button
              key={amount}
              whileTap={{ scale: 0.95 }}
              onClick={() => handlePresetClick(amount)}
              className="flex-1 bg-[#F5F3EE] rounded-2xl py-4 px-4 font-['Manrope'] font-semibold text-gray-700 text-lg
                       shadow-[6px_6px_12px_rgba(0,0,0,0.1),-6px_-6px_12px_rgba(255,255,255,0.9)]
                       hover:shadow-[4px_4px_8px_rgba(0,0,0,0.1),-4px_-4px_8px_rgba(255,255,255,0.9)]
                       active:shadow-[inset_4px_4px_8px_rgba(0,0,0,0.1),inset_-4px_-4px_8px_rgba(255,255,255,0.9)]
                       transition-all duration-200"
            >
              <div className="flex flex-col items-center gap-1">
                <span className="text-2xl font-['Outfit'] font-bold">{amount}</span>
                <span className="text-xs text-gray-500">ml</span>
              </div>
            </motion.button>
          ))}

          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <motion.button
                whileTap={{ scale: 0.95 }}
                className="flex-1 bg-[#F5F3EE] rounded-2xl py-4 px-4 font-['Manrope'] font-semibold text-gray-700 text-lg
                         shadow-[6px_6px_12px_rgba(0,0,0,0.1),-6px_-6px_12px_rgba(255,255,255,0.9)]
                         hover:shadow-[4px_4px_8px_rgba(0,0,0,0.1),-4px_-4px_8px_rgba(255,255,255,0.9)]
                         active:shadow-[inset_4px_4px_8px_rgba(0,0,0,0.1),inset_-4px_-4px_8px_rgba(255,255,255,0.9)]
                         transition-all duration-200"
              >
                <div className="flex flex-col items-center gap-1">
                  <Plus className="w-6 h-6" />
                  <span className="text-xs text-gray-500">custom</span>
                </div>
              </motion.button>
            </DialogTrigger>
            <DialogContent className="bg-[#F5F3EE] border-none shadow-[8px_8px_20px_rgba(0,0,0,0.15),-8px_-8px_20px_rgba(255,255,255,0.9)]">
              <DialogHeader>
                <DialogTitle className="font-['Outfit'] text-2xl text-gray-800">
                  Add Custom Amount
                </DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div className="space-y-2">
                  <label className="font-['Manrope'] text-sm text-gray-600">
                    Amount (ml)
                  </label>
                  <Input
                    type="number"
                    min="1"
                    max="2000"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    placeholder="Enter amount"
                    className="bg-[#F5F3EE] border-none shadow-[inset_4px_4px_8px_rgba(0,0,0,0.08),inset_-4px_-4px_8px_rgba(255,255,255,0.9)] font-['Manrope']"
                  />
                </div>
                <Button
                  onClick={handleCustomSubmit}
                  disabled={!customAmount || parseInt(customAmount) <= 0}
                  className="w-full bg-gradient-to-r from-[#3AAEB4] to-[#00C9C8] text-white font-['Manrope'] font-semibold
                           shadow-[4px_4px_12px_rgba(0,201,200,0.3)] hover:shadow-[6px_6px_16px_rgba(0,201,200,0.4)]
                           hover:from-[#29A4AA] hover:to-[#00B5B4] transition-all duration-300"
                >
                  Add Water
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </div>
  );
}
