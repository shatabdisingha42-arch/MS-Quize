import React, { useState } from 'react';
import { Question, QuizSession } from '../types';
import { CheckCircle, XCircle, ChevronRight, AlertCircle } from 'lucide-react';

interface QuizScreenProps {
  session: QuizSession;
  onAnswer: (questionIndex: number, answerIndex: number) => void;
  onFinish: () => void;
}

const QuizScreen: React.FC<QuizScreenProps> = ({ session, onAnswer, onFinish }) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isRevealed, setIsRevealed] = useState(false);

  const currentQ = session.questions[session.currentQuestionIndex];
  const progress = ((session.currentQuestionIndex + 1) / session.questions.length) * 100;

  const handleSelectOption = (idx: number) => {
    if (isRevealed) return;
    setSelectedIndex(idx);
  };

  const handleConfirm = () => {
    if (selectedIndex === null) return;
    
    // Reveal answer
    setIsRevealed(true);

    // Wait a brief moment before moving on to allow user to see result
    // Or user can click "Next" manually? 
    // UX decision: Let user click Next to control pace, or auto-advance.
    // The prompt says "Efficient loading", "Smooth". 
    // Let's do a manual 'Next' for better feedback loop on harder questions.
    
    // Actually, to make it "instant start" and performant, let's just record it.
    // We will delay the actual "onAnswer" call to the next button press if we want to show feedback.
    // But typically quiz apps show feedback THEN next.
  };

  const handleNext = () => {
    if (selectedIndex !== null) {
      onAnswer(session.currentQuestionIndex, selectedIndex);
      setSelectedIndex(null);
      setIsRevealed(false);
      
      if (session.currentQuestionIndex >= session.questions.length - 1) {
        onFinish();
      }
    }
  };

  return (
    <div className="flex flex-col h-full max-w-2xl mx-auto p-4 md:p-8">
      {/* Top Bar */}
      <div className="flex justify-between items-center mb-6">
        <div className="text-sm font-semibold text-slate-500">
          Question {session.currentQuestionIndex + 1} <span className="text-slate-300">/ {session.questions.length}</span>
        </div>
        <div className="text-sm font-bold text-primary-600">
          Score: {session.score}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full h-1.5 bg-gray-100 rounded-full mb-8 overflow-hidden">
        <div 
          className="h-full bg-primary-500 transition-all duration-300 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Question Card */}
      <div className="flex-1 flex flex-col justify-center mb-8">
        <h2 className="text-2xl md:text-3xl font-bold text-slate-800 leading-tight mb-8">
          {currentQ.text}
        </h2>

        <div className="space-y-3">
          {currentQ.options.map((option, idx) => {
            let containerClass = "bg-white border-gray-200 hover:border-gray-300 hover:bg-gray-50";
            let icon = null;

            if (isRevealed) {
              if (idx === currentQ.correctAnswerIndex) {
                containerClass = "bg-green-50 border-green-500 text-green-700";
                icon = <CheckCircle className="w-5 h-5 text-green-600" />;
              } else if (idx === selectedIndex) {
                containerClass = "bg-red-50 border-red-500 text-red-700";
                icon = <XCircle className="w-5 h-5 text-red-600" />;
              } else {
                containerClass = "opacity-50 border-gray-100";
              }
            } else if (selectedIndex === idx) {
              containerClass = "bg-primary-50 border-primary-500 text-primary-700 shadow-sm ring-1 ring-primary-500";
            }

            return (
              <button
                key={idx}
                onClick={() => handleSelectOption(idx)}
                disabled={isRevealed}
                className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center justify-between group ${containerClass}`}
              >
                <span className="font-medium text-lg">{option}</span>
                {icon}
              </button>
            );
          })}
        </div>
      </div>

      {/* Action Area */}
      <div className="mt-auto h-20">
        {!isRevealed ? (
          <button
            onClick={handleConfirm}
            disabled={selectedIndex === null}
            className={`w-full py-4 rounded-xl font-bold text-white shadow-lg transition-all duration-200 ${
              selectedIndex !== null
                ? 'bg-slate-900 hover:bg-slate-800 transform active:scale-95'
                : 'bg-gray-300 cursor-not-allowed'
            }`}
          >
            Check Answer
          </button>
        ) : (
          <button
            onClick={handleNext}
            className="w-full py-4 rounded-xl font-bold text-white bg-primary-600 hover:bg-primary-500 shadow-lg transform transition active:scale-95 flex items-center justify-center gap-2"
          >
            {session.currentQuestionIndex < session.questions.length - 1 ? 'Next Question' : 'Finish Quiz'}
            <ChevronRight className="w-5 h-5" />
          </button>
        )}
      </div>
    </div>
  );
};

export default QuizScreen;