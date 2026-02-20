import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { Trophy, Target, Brain, RefreshCcw, Share2 } from 'lucide-react';
import { cn } from "@/lib/utils";

export default function QuizResults({ score, totalQuestions, onRestart }) {
  const percentage = Math.round((score / totalQuestions) * 100);
  
  const getGrade = () => {
    if (percentage >= 90) return { label: 'Aging Expert', color: 'text-emerald-600', bg: 'bg-emerald-50' };
    if (percentage >= 70) return { label: 'Well Informed', color: 'text-teal-600', bg: 'bg-teal-50' };
    if (percentage >= 50) return { label: 'Getting There', color: 'text-amber-600', bg: 'bg-amber-50' };
    return { label: 'Keep Learning', color: 'text-gray-600', bg: 'bg-gray-50' };
  };
  
  const grade = getGrade();
  
  const insights = [
    {
      icon: Brain,
      title: "PhenoAge Insight",
      text: "Biological age can differ significantly from chronological age based on biomarkers."
    },
    {
      icon: Target,
      title: "Key Finding",
      text: "The 9 biomarkers in PhenoAge predict mortality better than chronological age alone."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className="text-center"
    >
      {/* Score circle */}
      <div className="relative w-48 h-48 mx-auto mb-8">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="#f1f5f9"
            strokeWidth="12"
          />
          <motion.circle
            cx="96"
            cy="96"
            r="88"
            fill="none"
            stroke="url(#gradient)"
            strokeWidth="12"
            strokeLinecap="round"
            initial={{ strokeDasharray: "0 553" }}
            animate={{ strokeDasharray: `${(percentage / 100) * 553} 553` }}
            transition={{ duration: 1.5, ease: "easeOut" }}
          />
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#14b8a6" />
              <stop offset="100%" stopColor="#0d9488" />
            </linearGradient>
          </defs>
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span 
            className="text-5xl font-bold text-gray-900"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
          >
            {percentage}%
          </motion.span>
          <span className="text-gray-500 text-sm">{score}/{totalQuestions} correct</span>
        </div>
      </div>

      {/* Grade badge */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className={cn("inline-flex items-center gap-2 px-6 py-3 rounded-full mb-8", grade.bg)}
      >
        <Trophy className={cn("w-5 h-5", grade.color)} />
        <span className={cn("font-semibold", grade.color)}>{grade.label}</span>
      </motion.div>

      {/* Insights */}
      <div className="grid gap-4 mb-8 max-w-md mx-auto">
        {insights.map((insight, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 + i * 0.1 }}
            className="p-4 bg-gradient-to-br from-slate-50 to-white rounded-xl border border-slate-100 text-left"
          >
            <div className="flex items-start gap-3">
              <div className="p-2 bg-teal-100 rounded-lg">
                <insight.icon className="w-4 h-4 text-teal-600" />
              </div>
              <div>
                <p className="font-medium text-gray-900 text-sm">{insight.title}</p>
                <p className="text-gray-600 text-sm mt-1">{insight.text}</p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Actions */}
      <div className="flex flex-col sm:flex-row gap-3 justify-center">
        <Button
          onClick={onRestart}
          className="px-8 py-6 bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 rounded-xl"
        >
          <RefreshCcw className="w-4 h-4 mr-2" />
          Try Again
        </Button>
      </div>
    </motion.div>
  );
}