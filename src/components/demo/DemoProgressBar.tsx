import { motion } from 'framer-motion';
import { Calendar } from 'lucide-react';

export function DemoProgressBar() {
  // Set to show 27 days remaining
  const totalDays = 30;
  const remainingDays = 27;
  const daysElapsed = totalDays - remainingDays;
  const progress = ((totalDays - remainingDays) / totalDays) * 100;

  const startDate = new Date();
  startDate.setDate(startDate.getDate() - daysElapsed);
  const endDate = new Date(startDate);
  endDate.setDate(endDate.getDate() + totalDays);

  return (
    <div className="bg-card border border-border rounded-2xl p-6 mb-8">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h3 className="text-lg font-semibold mb-1">Project Timeline</h3>
          <p className="text-sm text-muted-foreground">
            27 days remaining in your package
          </p>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Calendar className="h-4 w-4" />
          <span>{startDate.toLocaleDateString()} - {endDate.toLocaleDateString()}</span>
        </div>
      </div>

      <div className="relative h-4 bg-background rounded-full overflow-hidden">
        <motion.div
          className="absolute left-0 top-0 h-full bg-accent"
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "easeOut" }}
        />
      </div>

      <div className="flex justify-between mt-2 text-sm text-muted-foreground">
        <span>Start</span>
        <span>{Math.round(progress)}% Complete</span>
        <span>30 Days</span>
      </div>
    </div>
  );
}