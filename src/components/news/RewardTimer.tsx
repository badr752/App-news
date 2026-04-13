import { useEffect, useState } from "react";
import { useWallet } from "@/src/context/WalletContext";
import { motion, AnimatePresence } from "motion/react";
import { Coins, CheckCircle2 } from "lucide-react";
import { Progress } from "@/src/components/ui/progress";

export function RewardTimer() {
  const { addEarnings, setIsTimerActive } = useWallet();
  const [progress, setProgress] = useState(0);
  const [earned, setEarned] = useState(false);
  const DURATION = 30; // 30 seconds to earn

  useEffect(() => {
    setIsTimerActive(true);
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          handleEarn();
          return 100;
        }
        return prev + (100 / DURATION);
      });
    }, 1000);

    return () => {
      clearInterval(interval);
      setIsTimerActive(false);
    };
  }, []);

  const handleEarn = () => {
    addEarnings(0.001, 10); // Earn $0.001 and 10 points
    setEarned(true);
    setTimeout(() => setEarned(false), 5000);
  };

  return (
    <div className="fixed bottom-6 left-6 z-50">
      <AnimatePresence>
        {earned ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="bg-green-600 text-white p-4 rounded-2xl shadow-2xl flex items-center gap-3"
          >
            <CheckCircle2 className="h-6 w-6" />
            <div>
              <p className="font-bold text-sm">مبروك! ربحت مكافأة</p>
              <p className="text-xs opacity-90">+0.001$ | +10 نقطة</p>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="bg-background border p-4 rounded-2xl shadow-xl w-64 space-y-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="bg-yellow-500/20 p-1.5 rounded-lg">
                  <Coins className="h-4 w-4 text-yellow-600" />
                </div>
                <span className="text-xs font-bold">مكافأة القراءة</span>
              </div>
              <span className="text-[10px] font-mono text-muted-foreground">
                {Math.ceil((100 - progress) / (100 / DURATION))}s
              </span>
            </div>
            <Progress value={progress} className="h-1.5" />
            <p className="text-[10px] text-muted-foreground text-center">
              ابقَ في الصفحة لتربح المال والنقاط
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
