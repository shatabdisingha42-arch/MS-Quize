import React, { useState, useCallback } from 'react';
import { AppState, QuizConfig, QuizSession, Subject } from './types';
import SetupScreen from './components/SetupScreen';
import QuizScreen from './components/QuizScreen';
import ResultScreen from './components/ResultScreen';
import { generateQuestions } from './services/geminiService';
import { Loader2, AlertTriangle } from 'lucide-react';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.SETUP);
  const [config, setConfig] = useState<QuizConfig>({
    subject: Subject.MATHEMATICS,
    level: 100,
    questionCount: 10
  });
  const [session, setSession] = useState<QuizSession | null>(null);
  const [errorMsg, setErrorMsg] = useState<string>('');

  const startQuiz = useCallback(async () => {
    setAppState(AppState.LOADING);
    setErrorMsg('');
    
    try {
      const questions = await generateQuestions(config.subject, config.level, config.questionCount);
      setSession({
        questions,
        currentQuestionIndex: 0,
        answers: [],
        score: 0
      });
      setAppState(AppState.QUIZ);
    } catch (e: any) {
      setErrorMsg(e.message || "Something went wrong.");
      setAppState(AppState.ERROR);
    }
  }, [config]);

  const handleAnswer = useCallback((qIndex: number, aIndex: number) => {
    setSession(prev => {
      if (!prev) return null;
      const isCorrect = prev.questions[qIndex].correctAnswerIndex === aIndex;
      return {
        ...prev,
        answers: [...prev.answers, aIndex],
        currentQuestionIndex: prev.currentQuestionIndex + 1,
        score: isCorrect ? prev.score + 1 : prev.score
      };
    });
  }, []);

  const handleFinish = useCallback(() => {
    setAppState(AppState.RESULTS);
  }, []);

  const handleRestart = useCallback(() => {
    // Re-use current config but fetch new questions? Or same questions?
    // "Play Again" usually implies same settings, new questions.
    startQuiz();
  }, [startQuiz]);

  const handleHome = useCallback(() => {
    setAppState(AppState.SETUP);
    setSession(null);
  }, []);

  // -- RENDER HELPERS --

  if (appState === AppState.LOADING) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-white p-8 text-center">
        <Loader2 className="w-12 h-12 text-primary-500 animate-spin mb-6" />
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Generating Quiz...</h2>
        <p className="text-slate-500 max-w-xs">
          Crafting {config.questionCount} {config.subject} questions at difficulty level {config.level}.
        </p>
      </div>
    );
  }

  if (appState === AppState.ERROR) {
    return (
      <div className="h-full w-full flex flex-col items-center justify-center bg-red-50 p-8 text-center">
        <div className="bg-red-100 p-4 rounded-full mb-6">
            <AlertTriangle className="w-12 h-12 text-red-600" />
        </div>
        <h2 className="text-2xl font-bold text-red-800 mb-2">Ooops!</h2>
        <p className="text-red-600 mb-8 max-w-xs">{errorMsg}</p>
        <button 
          onClick={handleHome}
          className="px-8 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition"
        >
          Try Again
        </button>
      </div>
    );
  }

  return (
    <div className="h-full w-full bg-gray-50 flex items-center justify-center">
       {/* Main Container */}
       <div className="w-full h-full md:h-[90vh] md:w-[600px] md:max-w-2xl bg-white md:rounded-2xl md:shadow-2xl overflow-hidden relative flex flex-col">
          
          {appState === AppState.SETUP && (
            <SetupScreen 
              config={config} 
              setConfig={setConfig} 
              onStart={startQuiz} 
            />
          )}

          {appState === AppState.QUIZ && session && (
            <QuizScreen 
              session={session} 
              onAnswer={handleAnswer} 
              onFinish={handleFinish} 
            />
          )}

          {appState === AppState.RESULTS && session && (
            <ResultScreen 
              session={session} 
              onRestart={handleRestart} 
              onHome={handleHome} 
            />
          )}
       </div>
    </div>
  );
};

export default App;