import React from 'react';
import { QuizSession } from '../types';
import { Trophy, RefreshCw, Home } from 'lucide-react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';

interface ResultScreenProps {
  session: QuizSession;
  onRestart: () => void;
  onHome: () => void;
}

const ResultScreen: React.FC<ResultScreenProps> = ({ session, onRestart, onHome }) => {
  const total = session.questions.length;
  const score = session.score;
  const percentage = Math.round((score / total) * 100);

  const data = [
    { name: 'Correct', value: score },
    { name: 'Incorrect', value: total - score },
  ];

  const COLORS = ['#10b981', '#ef4444'];

  let message = "Keep trying!";
  if (percentage >= 90) message = "Outstanding!";
  else if (percentage >= 70) message = "Great Job!";
  else if (percentage >= 50) message = "Good Effort!";

  return (
    <div className="flex flex-col items-center justify-center h-full max-w-md mx-auto p-6 animate-in fade-in duration-500">
      
      <div className="mb-6 p-4 bg-yellow-100 rounded-full">
        <Trophy className="w-12 h-12 text-yellow-600" />
      </div>

      <h1 className="text-3xl font-bold text-slate-800 mb-2">{message}</h1>
      <p className="text-slate-500 mb-8">You completed the quiz!</p>

      <div className="w-full h-64 mb-8 relative">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
              stroke="none"
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
        {/* Center Text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="text-4xl font-bold text-slate-800">{percentage}%</span>
          <span className="text-xs text-slate-400 font-medium uppercase">Accuracy</span>
        </div>
      </div>

      <div className="w-full bg-white p-4 rounded-xl shadow-sm border border-gray-100 mb-8 flex justify-around">
        <div className="text-center">
            <div className="text-2xl font-bold text-slate-800">{score}</div>
            <div className="text-xs text-slate-500 uppercase">Correct</div>
        </div>
        <div className="w-px bg-gray-200"></div>
        <div className="text-center">
            <div className="text-2xl font-bold text-slate-800">{total}</div>
            <div className="text-xs text-slate-500 uppercase">Total</div>
        </div>
      </div>

      <div className="w-full space-y-3">
        <button
          onClick={onRestart}
          className="w-full py-4 rounded-xl font-bold text-white bg-slate-900 hover:bg-slate-800 shadow-lg transform transition active:scale-95 flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-5 h-5" />
          <span>Play Again (Same Settings)</span>
        </button>
        
        <button
          onClick={onHome}
          className="w-full py-4 rounded-xl font-bold text-slate-600 bg-white border border-gray-200 hover:bg-gray-50 transition active:scale-95 flex items-center justify-center gap-2"
        >
          <Home className="w-5 h-5" />
          <span>New Quiz</span>
        </button>
      </div>
    </div>
  );
};

export default ResultScreen;