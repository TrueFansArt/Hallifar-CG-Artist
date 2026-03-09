import React, { useState, useEffect } from 'react';
import MainScreen from './components/MainScreen';

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate asset loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 800);

    return () => clearTimeout(timer);
  }, []);

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black z-[100] flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
            <div className="w-12 h-12 border-2 border-violet-900 border-t-violet-500 rounded-full animate-spin"></div>
            <span className="text-xs uppercase tracking-[0.3em] text-violet-500 animate-pulse">Loading System</span>
        </div>
      </div>
    );
  }

  return (
    <>
      <MainScreen />
    </>
  );
};

export default App;