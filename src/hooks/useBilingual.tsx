import React, { createContext, useContext, useEffect, useState } from 'react';

const BILINGUAL_STORAGE_KEY = 'vl1_bilingual_v1';

interface BilingualContextValue {
  showBilingual: boolean;
  setShowBilingual: (value: boolean) => void;
  toggleBilingual: () => void;
}

const BilingualContext = createContext<BilingualContextValue>({
  showBilingual: true,
  setShowBilingual: () => {},
  toggleBilingual: () => {},
});

export const BilingualProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [showBilingual, setShowBilingual] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(BILINGUAL_STORAGE_KEY);
      if (saved === 'false') return false;
      return true;
    } catch {
      return true;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BILINGUAL_STORAGE_KEY, String(showBilingual));
    } catch {
      // Ignore storage quota errors
    }
  }, [showBilingual]);

  const toggleBilingual = () => setShowBilingual((prev) => !prev);

  return (
    <BilingualContext.Provider value={{ showBilingual, setShowBilingual, toggleBilingual }}>
      {children}
    </BilingualContext.Provider>
  );
};

export function useBilingual(): BilingualContextValue {
  return useContext(BilingualContext);
}
