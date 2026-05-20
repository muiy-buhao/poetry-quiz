
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Trash2, RotateCcw, BookOpen } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { getQuestionTypeLabel } from '../utils';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export default function WrongQuestions() {
  const navigate = useNavigate();
  const { wrongQuestions, poems, removeWrongQuestion, clearWrongQuestions } = useStore();

  const handleRemove = (id: string) => {
    if (confirm('确定要从错题集中移除这道题吗？')) {
      removeWrongQuestion(id);
    }
  };

  const handleClearAll = () => {
    if (confirm('确定要清空所有错题吗？')) {
      clearWrongQuestions();
    }
  };

  const getPoemById = (poemId: string) => {
    return poems.find(p => p.id === poemId);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-stone-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate('/')}
              className="p-2 text-stone-500 hover:text-stone-700 hover:bg-white rounded-lg transition-colors"
            >
              <ArrowLeft size={24} />
            </button>
            <div>
              <h1 className="text-2xl font-bold text-stone-800">错题集</h1>
              <p className="text-stone-500">共 {wrongQuestions.length} 道错题</p>
            </div>
          </div>
          {wrongQuestions.length > 0 && (
            <button
              onClick={handleClearAll}
              className="flex items-center gap-2 px-4 py-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors border border-red-200"
            >
              <Trash2 size={18} />
              <span className="text-sm font-medium">清空全部</span>
            </button>
          )}
        </div>

        {wrongQuestions.length === 0 ? (
          <div className="text-center py-20">
            <div className="inline-flex items-center justify-center w-20 h-20 bg-emerald-100 rounded-full mb-4">
              <BookOpen size={40} className="text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold text-stone-800 mb-2">太棒了！</h2>
            <p className="text-stone-500">暂时没有错题，继续保持！</p>
          </div>
        ) : (
          <div className="space-y-4">
            {wrongQuestions.map((wq) => {
              const poem = getPoemById(wq.poemId);
              const isChoiceQuestion = wq.questionType.startsWith('choice-');
              
              return (
                <div
                  key={wq.id}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-stone-100 hover:shadow-xl transition-shadow"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className={cn(
                          "px-3 py-1 rounded-full text-xs font-medium",
                          isChoiceQuestion ? "bg-blue-100 text-blue-600" : "bg-stone-100 text-stone-600"
                        )}>
                          {isChoiceQuestion ? `选择题·${getChoiceQuestionType(wq.questionType)}` : getQuestionTypeLabel(wq.questionType as any)}
                        </span>
                        <span className="text-xs text-stone-400">
                          {new Date(wq.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      <h3 className="font-bold text-lg text-stone-800 mb-2">
                        {wq.prompt}
                      </h3>
                      <p className="text-sm text-stone-600">
                        诗词信息：{wq.poemTitle} · {wq.poemDynasty} · {wq.poemAuthor}
                      </p>
                    </div>
                    <button
                      onClick={() => handleRemove(wq.id)}
                      className="ml-4 p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  {poem && (
                    <div className="bg-stone-50 rounded-xl p-4 mb-4">
                      <h4 className="text-sm font-semibold text-stone-700 mb-2 flex items-center gap-2">
                        <BookOpen size={16} />
                        诗词全文
                      </h4>
                      <div className="text-stone-700 space-y-1">
                        {poem.content.map((line, index) => (
                          <p key={index} className="text-center">{line}</p>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="bg-red-50 border border-red-200 rounded-xl p-4">
                      <h4 className="text-sm font-semibold text-red-600 mb-2">✗ 你的答案</h4>
                      <p className="text-red-700">{wq.userAnswer}</p>
                    </div>
                    <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4">
                      <h4 className="text-sm font-semibold text-emerald-600 mb-2">✓ 正确答案</h4>
                      <p className="text-emerald-700">{wq.correctAnswer}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function getChoiceQuestionType(type: string): string {
  const typeMap: Record<string, string> = {
    'choice-dynasty': '朝代',
    'choice-emotion': '情感',
    'choice-allusion': '典故',
    'choice-sentence': '诗句',
  };
  return typeMap[type] || type;
}
