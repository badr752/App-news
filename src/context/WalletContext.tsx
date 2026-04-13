import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface WalletContextType {
  balance: number;
  points: number;
  addEarnings: (amount: number, pts: number) => void;
  isTimerActive: boolean;
  setIsTimerActive: (active: boolean) => void;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export function WalletProvider({ children }: { children: ReactNode }) {
  const [balance, setBalance] = useState<number>(() => {
    const saved = localStorage.getItem('news_wallet_balance');
    return saved ? parseFloat(saved) : 0;
  });

  const [points, setPoints] = useState<number>(() => {
    const saved = localStorage.getItem('news_wallet_points');
    return saved ? parseInt(saved) : 0;
  });

  const [isTimerActive, setIsTimerActive] = useState(false);

  useEffect(() => {
    localStorage.setItem('news_wallet_balance', balance.toString());
    localStorage.setItem('news_wallet_points', points.toString());
  }, [balance, points]);

  const addEarnings = (amount: number, pts: number) => {
    setBalance(prev => parseFloat((prev + amount).toFixed(4)));
    setPoints(prev => prev + pts);
  };

  return (
    <WalletContext.Provider value={{ balance, points, addEarnings, isTimerActive, setIsTimerActive }}>
      {children}
    </WalletContext.Provider>
  );
}

export function useWallet() {
  const context = useContext(WalletContext);
  if (context === undefined) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
}
