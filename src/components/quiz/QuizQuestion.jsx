import React from 'react';
import { motion } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { CheckCircle2, XCircle } from 'lucide-react';

export default function QuizQuestion({ 
  question, 
  questionNumber, 
  totalQuestions, 
  selectedAnswer, 
  onSelectAnswer, 
  showResult,
  onNext 
}) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="w-full"
    >
      {/* Progress indicator */}
      <div className="flex items-center gap-2 mb-8">
        <span className="text-sm font-medium text-teal-600">
          Question {questionNumber} of {totalQuestions}
        </span>
        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <motion.div 
            className="h-full bg-gradient-to-r from-teal-500 to-teal-400"
            initial={{ width: 0 }}
            animate={{ width: `${(questionNumber / totalQuestions) * 100}%` }}
            transition={{ duration: 0.5 }}
          />
        </div>
      </div>

      {/* Question */}
      <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 mb-8 leading-tight">
        {question.question}
      </h2>

      {/* Options */}
      <div className="space-y-3 mb-8">
        {question.options.map((option, index) => {
          const isSelected = selectedAnswer === index;
          const isCorrect = index === question.correct;
          const showCorrectness = showResult && (isSelected || isCorrect);
          
          return (
            <motion.button
              key={index}
              whileHover={!showResult ? { scale: 1.01 } : {}}
              whileTap={!showResult ? { scale: 0.99 } : {}}
              onClick={() => !showResult && onSelectAnswer(index)}
              disabled={showResult}
              className={cn(
                "w-full p-4 md:p-5 rounded-2xl border-2 text-left transition-all duration-200",
                "flex items-center gap-4",
                !showResult && !isSelected && "border-gray-200 hover:border-teal-300 hover:bg-teal-50/30",
                !showResult && isSelected && "border-teal-500 bg-teal-50",
                showResult && isCorrect && "border-emerald-500 bg-emerald-50",
                showResult && isSelected && !isCorrect && "border-red-400 bg-red-50"
              )}
            >
              <span className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold shrink-0",
                !showResult && !isSelected && "bg-gray-100 text-gray-600",
                !showResult && isSelected && "bg-teal-500 text-white",
                showResult && isCorrect && "bg-emerald-500 text-white",
                showResult && isSelected && !isCorrect && "bg-red-400 text-white"
              )}>
                {showCorrectness ? (
                  isCorrect ? <CheckCircle2 className="w-5 h-5" /> : <XCircle className="w-5 h-5" />
                ) : (
                  String.fromCharCode(65 + index)
                )}
              </span>
              <span className={cn(
                "text-base md:text-lg",
                showResult && isCorrect && "text-emerald-800 font-medium",
                showResult && isSelected && !isCorrect && "text-red-700"
              )}>
                {option}
              </span>
            </motion.button>
          );
        })}
      </div>

      {/* Explanation */}
      {showResult && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="p-5 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl mb-6 border border-slate-200"
        >
          <p className="text-sm font-semibold text-slate-600 mb-2">💡 Learn More</p>
          <p className="text-slate-700 leading-relaxed">{question.explanation}</p>
        </motion.div>
      )}

      {/* Next button */}
      {showResult && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <Button
            onClick={onNext}
            className="w-full py-6 text-lg bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 rounded-xl"
          >
            {questionNumber === totalQuestions ? 'See Results' : 'Next Question'}
          </Button>
        </motion.div>
      )}
    </motion.div>
  );
}