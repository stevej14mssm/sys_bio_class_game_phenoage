import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { 
  Play, 
  BookOpen, 
  Dna, 
  ArrowRight, 
  Sparkles,
  Clock,
  Target,
  Brain
} from 'lucide-react';
import QuizQuestion from '@/components/quiz/QuizQuestion';
import QuizResults from '@/components/quiz/QuizResults';
import BiomarkerCard from '@/components/quiz/BiomarkerCard';
import { quizQuestions, biomarkers } from '@/components/quiz/quizData';

export default function Home() {
  const [view, setView] = useState('home'); // home, quiz, biomarkers, results
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showResult, setShowResult] = useState(false);
  const [expandedBiomarker, setExpandedBiomarker] = useState(null);

  const startQuiz = () => {
    setView('quiz');
    setCurrentQuestion(0);
    setAnswers([]);
    setSelectedAnswer(null);
    setShowResult(false);
  };

  const handleSelectAnswer = (index) => {
    setSelectedAnswer(index);
    setShowResult(true);
    const isCorrect = index === quizQuestions[currentQuestion].correct;
    setAnswers([...answers, { questionId: currentQuestion, selected: index, correct: isCorrect }]);
  };

  const handleNext = () => {
    if (currentQuestion < quizQuestions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setView('results');
    }
  };

  const score = answers.filter(a => a.correct).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-teal-50/30">
      {/* Subtle background pattern */}
      <div className="fixed inset-0 opacity-[0.015] pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
        }} />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 py-8 md:py-16">
        <AnimatePresence mode="wait">
          {/* HOME VIEW */}
          {view === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center"
            >
              {/* Header badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-teal-50 border border-teal-100 rounded-full mb-8"
              >
                <Sparkles className="w-4 h-4 text-teal-600" />
                <span className="text-sm font-medium text-teal-700">Based on Levine et al. 2018</span>
              </motion.div>

              {/* Main heading */}
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-4xl md:text-6xl font-bold text-gray-900 mb-6 tracking-tight"
              >
                The <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-600 to-cyan-600">PhenoAge</span>
                <br />Quiz
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed"
              >
                Test your knowledge about biological aging and the groundbreaking research 
                that redefined how we measure how old we really are.
              </motion.p>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="flex flex-wrap justify-center gap-8 mb-12"
              >
                {[
                  { icon: Clock, label: '~5 min', sublabel: 'to complete' },
                  { icon: Target, label: '10', sublabel: 'questions' },
                  { icon: Brain, label: '9', sublabel: 'biomarkers' }
                ].map((stat, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="p-2 bg-gray-100 rounded-xl">
                      <stat.icon className="w-5 h-5 text-gray-600" />
                    </div>
                    <div className="text-left">
                      <p className="font-semibold text-gray-900">{stat.label}</p>
                      <p className="text-sm text-gray-500">{stat.sublabel}</p>
                    </div>
                  </div>
                ))}
              </motion.div>

              {/* Action buttons */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-col sm:flex-row gap-4 justify-center"
              >
                <Button
                  onClick={startQuiz}
                  size="lg"
                  className="px-8 py-7 text-lg bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 rounded-xl shadow-lg shadow-teal-200 group"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Start Quiz
                  <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button
                  onClick={() => setView('biomarkers')}
                  variant="outline"
                  size="lg"
                  className="px-8 py-7 text-lg border-2 rounded-xl hover:bg-slate-50"
                >
                  <BookOpen className="w-5 h-5 mr-2" />
                  Explore Biomarkers
                </Button>
              </motion.div>

              {/* DNA illustration */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="mt-16 flex justify-center"
              >
                <div className="relative">
                  <div className="absolute inset-0 blur-3xl bg-gradient-to-r from-teal-200/40 to-cyan-200/40 rounded-full" />
                  <Dna className="relative w-32 h-32 text-teal-500/20" strokeWidth={1} />
                </div>
              </motion.div>
            </motion.div>
          )}

          {/* QUIZ VIEW */}
          {view === 'quiz' && (
            <motion.div
              key="quiz"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto"
            >
              {/* Back button */}
              <button
                onClick={() => setView('home')}
                className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-8 transition-colors"
              >
                <ArrowRight className="w-4 h-4 rotate-180" />
                <span>Back to home</span>
              </button>

              <div className="bg-white rounded-3xl shadow-xl shadow-gray-100 border border-gray-100 p-6 md:p-10">
                <QuizQuestion
                  question={quizQuestions[currentQuestion]}
                  questionNumber={currentQuestion + 1}
                  totalQuestions={quizQuestions.length}
                  selectedAnswer={selectedAnswer}
                  onSelectAnswer={handleSelectAnswer}
                  showResult={showResult}
                  onNext={handleNext}
                />
              </div>
            </motion.div>
          )}

          {/* BIOMARKERS VIEW */}
          {view === 'biomarkers' && (
            <motion.div
              key="biomarkers"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              {/* Back button */}
              <button
                onClick={() => setView('home')}
                className="flex items-center gap-2 text-gray-500 hover:text-gray-700 mb-8 transition-colors"
              >
                <ArrowRight className="w-4 h-4 rotate-180" />
                <span>Back to home</span>
              </button>

              <div className="text-center mb-10">
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                  The 9 PhenoAge Biomarkers
                </h2>
                <p className="text-gray-600 max-w-2xl mx-auto">
                  These clinical measurements combine to estimate your biological age. 
                  Tap any card to learn more about each biomarker.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {biomarkers.map((biomarker, index) => (
                  <BiomarkerCard
                    key={biomarker.abbreviation}
                    biomarker={biomarker}
                    index={index}
                    isExpanded={expandedBiomarker === biomarker.abbreviation}
                    onClick={() => setExpandedBiomarker(
                      expandedBiomarker === biomarker.abbreviation ? null : biomarker.abbreviation
                    )}
                  />
                ))}
              </div>

              <div className="mt-10 text-center">
                <Button
                  onClick={startQuiz}
                  className="px-8 py-6 text-lg bg-gradient-to-r from-teal-600 to-teal-500 hover:from-teal-700 hover:to-teal-600 rounded-xl"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Test Your Knowledge
                </Button>
              </div>
            </motion.div>
          )}

          {/* RESULTS VIEW */}
          {view === 'results' && (
            <motion.div
              key="results"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="max-w-2xl mx-auto"
            >
              <div className="bg-white rounded-3xl shadow-xl shadow-gray-100 border border-gray-100 p-6 md:p-10">
                <QuizResults
                  score={score}
                  totalQuestions={quizQuestions.length}
                  onRestart={startQuiz}
                />
                
                <div className="mt-8 pt-8 border-t border-gray-100 text-center">
                  <Button
                    variant="ghost"
                    onClick={() => setView('biomarkers')}
                    className="text-teal-600 hover:text-teal-700"
                  >
                    <BookOpen className="w-4 h-4 mr-2" />
                    Review Biomarkers
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer */}
        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-16 text-center text-sm text-gray-400"
        >
          <p>Based on: Levine ME, et al. (2018). "An epigenetic biomarker of aging for lifespan and healthspan."</p>
          <p className="mt-1">Aging (Albany NY). 10(4):573-591</p>
        </motion.footer>
      </div>
    </div>
  );
}