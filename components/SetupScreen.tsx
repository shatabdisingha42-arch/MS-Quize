import React from 'react';
import { Subject, QuizConfig } from '../types';
import { BookOpen, Globe, Atom, History as HistoryIcon, Newspaper, Play } from 'lucide-react';

interface SetupScreenProps {
  config: QuizConfig;
  setConfig: React.Dispatch<React.SetStateAction<QuizConfig>>;
  onStart: () => void;
}

const SetupScreen: React.FC<SetupScreenProps> = ({ config, setConfig, onStart }) => {

  const handleSubjectSelect = (subject: Subject) => {
    setConfig((prev) => ({ ...prev, subject }));
  };

  const handleLevelChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = parseInt(e.target.value, 10);
    if (isNaN(val)) val = 1;
    if (val < 1) val = 1;
    if (val > 1000) val = 1000;
    setConfig((prev) => ({ ...prev, level: val }));
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setConfig((prev) => ({ ...prev, questionCount: parseInt(e.target.value, 10) }));
  };

  const subjects = [
    { id: Subject.MATHEMATICS, icon: <BookOpen className="w-6 h-6" />, label: "Math" },
    { id: Subject.SCIENCE, icon: <Atom className="w-6 h-6" />, label: "Science" },
    { id: Subject.HISTORY, icon: <HistoryIcon className="w-6 h-6" />, label: "History" },
    { id: Subject.GEOGRAPHY, icon: <Globe className="w-6 h-6" />, label: "Geography" },
    { id: Subject.CURRENT_AFFAIRS, icon: <Newspaper className="w-6 h-6" />, label: "News" },
  ];

  return (
    <div className="flex flex-col h-full max-w-md mx-auto p-6 overflow-y-auto">
      <header className="mb-8 text-center mt-4">
        <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">MS Quiz</h1>
        <p className="text-slate-500 mt-2 text-sm">Challenge your knowledge</p>
      </header>

      {/* Subject Selection */}
      <section className="mb-8">
        <h2 className="text-lg font-semibold text-slate-700 mb-4">Select Subject</h2>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {subjects.map((sub) => (
            <button
              key={sub.id}
              onClick={() => handleSubjectSelect(sub.id)}
              className={`flex flex-col items-center justify-center p-4 rounded-xl transition-all duration-200 border-2 ${
                config.subject === sub.id
                  ? 'border-primary-500 bg-primary-50 text-primary-700 shadow-md transform scale-105'
                  : 'border-gray-200 bg-white text-slate-600 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="mb-2">{sub.icon}</div>
              <span className="text-xs font-medium">{sub.label}</span>
            </button>
          ))}
        </div>
      </section>

      {/* Level Selection */}
      <section className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-slate-700">Difficulty Level</h2>
          <span className="text-primary-600 font-bold text-xl">{config.level}</span>
        </div>
        <div className="bg-white p-4 rounded-xl border border-gray-200 shadow-sm flex items-center gap-4">
          <button 
             onClick={() => setConfig(p => ({...p, level: Math.max(1, p.level - 10)}))}
             className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            -10
          </button>
          <div className="flex-1">
             <input
              type="number"
              min="1"
              max="1000"
              value={config.level}
              onChange={handleLevelChange}
              className="w-full text-center text-3xl font-bold text-slate-800 border-none focus:ring-0 p-0"
            />
            <div className="text-center text-xs text-slate-400 mt-1 uppercase tracking-wider">Scale 1-1000</div>
          </div>
          <button 
             onClick={() => setConfig(p => ({...p, level: Math.min(1000, p.level + 10)}))}
             className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
          >
            +10
          </button>
        </div>
      </section>

      {/* Question Count Slider */}
      <section className="mb-10">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-semibold text-slate-700">Questions</h2>
          <span className="text-primary-600 font-bold text-xl">{config.questionCount}</span>
        </div>
        <div className="bg-white p-6 rounded-xl border border-gray-200 shadow-sm">
          <input
            type="range"
            min="10"
            max="50"
            step="1"
            value={config.questionCount}
            onChange={handleSliderChange}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
          />
          <div className="flex justify-between mt-3 text-xs text-slate-400 font-medium">
            <span>10</span>
            <span>20</span>
            <span>30</span>
            <span>40</span>
            <span>50</span>
          </div>
        </div>
      </section>

      {/* Start Button */}
      <div className="mt-auto pb-4">
        <button
          onClick={onStart}
          className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-4 rounded-xl shadow-lg transform transition active:scale-95 flex items-center justify-center gap-2"
        >
          <span>Start Quiz</span>
          <Play className="w-5 h-5 fill-current" />
        </button>
      </div>
    </div>
  );
};

export default SetupScreen;