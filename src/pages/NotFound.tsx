import React from 'react';
import { motion } from 'motion/react';
import { AlertCircle, ArrowLeft, Home } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { Logo } from '../components/common/Logo';
import { Button } from '../components/common/UIComponents';

export const NotFound: React.FC = () => {
  const { setCurrentScreen } = useApp();

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-slate-50 dark:bg-[#080B12]">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="max-w-md w-full text-center space-y-6 bg-white dark:bg-[#0E1524] p-8 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl"
      >
        <Logo size="lg" />

        <div className="py-4">
          <span className="text-6xl font-extrabold font-display text-blue-600 dark:text-blue-500">
            404
          </span>
          <h2 className="text-xl font-bold font-display text-slate-900 dark:text-white mt-3">
            Endpoint or Page Not Found
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 leading-relaxed">
            The workspace route or autonomous model pipeline you are looking for has been decommissioned or relocated.
          </p>
        </div>

        <div className="flex items-center justify-center gap-3">
          <Button
            variant="outline"
            size="md"
            leftIcon={<ArrowLeft className="w-4 h-4" />}
            onClick={() => setCurrentScreen('dashboard')}
          >
            Go Back
          </Button>
          <Button
            variant="primary"
            size="md"
            leftIcon={<Home className="w-4 h-4" />}
            onClick={() => setCurrentScreen('dashboard')}
          >
            Return to Dashboard
          </Button>
        </div>
      </motion.div>
    </div>
  );
};
