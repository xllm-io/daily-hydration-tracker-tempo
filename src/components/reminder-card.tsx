import { Bell, BellOff } from 'lucide-react';
import { Switch } from './ui/switch';
import { ReminderSettings } from '@/hooks/use-hydration-tracker';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';

interface ReminderCardProps {
  settings: ReminderSettings;
  onUpdateSettings: (settings: Partial<ReminderSettings>) => void;
}

export function ReminderCard({ settings, onUpdateSettings }: ReminderCardProps) {
  const intervalOptions = [
    { value: 30, label: '30 minutes' },
    { value: 60, label: '1 hour' },
    { value: 120, label: '2 hours' },
  ];

  return (
    <div className="w-full max-w-md mx-auto">
      <div className="bg-[#F5F3EE] rounded-2xl p-6 shadow-[6px_6px_16px_rgba(0,0,0,0.1),-6px_-6px_16px_rgba(255,255,255,0.9)]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            {settings.enabled ? (
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#3AAEB4] to-[#00C9C8] 
                            flex items-center justify-center shadow-[2px_2px_8px_rgba(0,201,200,0.3)]">
                <Bell className="w-6 h-6 text-white" />
              </div>
            ) : (
              <div className="w-12 h-12 rounded-full bg-gray-300 
                            flex items-center justify-center shadow-[inset_2px_2px_6px_rgba(0,0,0,0.1)]">
                <BellOff className="w-6 h-6 text-gray-500" />
              </div>
            )}
            <div>
              <h3 className="font-['Outfit'] font-semibold text-gray-800 text-lg">
                Reminders
              </h3>
              <p className="font-['Manrope'] text-sm text-gray-500">
                {settings.enabled ? 'Active' : 'Inactive'}
              </p>
            </div>
          </div>
          <Switch
            checked={settings.enabled}
            onCheckedChange={(enabled) => onUpdateSettings({ enabled })}
            className="data-[state=checked]:bg-gradient-to-r data-[state=checked]:from-[#3AAEB4] data-[state=checked]:to-[#00C9C8]"
          />
        </div>

        {settings.enabled && (
          <div className="mt-4 pt-4 border-t border-gray-200/50">
            <label className="font-['Manrope'] text-sm text-gray-600 mb-2 block">
              Reminder Interval
            </label>
            <Select
              value={settings.interval.toString()}
              onValueChange={(value) =>
                onUpdateSettings({ interval: parseInt(value) as 30 | 60 | 120 })
              }
            >
              <SelectTrigger className="bg-[#F5F3EE] border-none shadow-[inset_3px_3px_6px_rgba(0,0,0,0.08),inset_-3px_-3px_6px_rgba(255,255,255,0.9)] font-['Manrope']">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-[#F5F3EE] border-none shadow-[6px_6px_16px_rgba(0,0,0,0.15)]">
                {intervalOptions.map((option) => (
                  <SelectItem
                    key={option.value}
                    value={option.value.toString()}
                    className="font-['Manrope'] focus:bg-gradient-to-r focus:from-[#D4F1F4] focus:to-[#B8E8EC] focus:text-gray-800"
                  >
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        )}
      </div>
    </div>
  );
}
