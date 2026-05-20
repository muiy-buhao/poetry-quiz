
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle, RefreshCw, BookOpenCheck } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { generateChoiceQuestion, getChoiceQuestionTypeLabel, generateId } from '../utils';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export default function ChoicePractice() {
  const navigate = useNavigate();
  const { poems, currentChoiceQuestion, setCurrentChoiceQuestion, addHistory, addWrongQuestion } = useStore();
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);

  useEffect(() => {
    if (!currentChoiceQuestion && poems.length > 0) {
      const question = generateChoiceQuestion(poems);
      if (question) {
        setCurrentChoiceQuestion(question);
      }
    }
  }, [currentChoiceQuestion, poems, setCurrentChoiceQuestion]);

  const handleSelect = (index: number) => {
    if (showResult) return;
    setSelectedOption(index);
  };

  const handleSubmit = () => {
    if (!currentChoiceQuestion || selectedOption === null) return;
    
    const correct = selectedOption === currentChoiceQuestion.correctIndex;
    setIsCorrect(correct);
    setShowResult(true);
    
    addHistory({
      poemId: currentChoiceQuestion.poemId,
      questionType: `choice-${currentChoiceQuestion.type}`,
      isCorrect: correct,
    });
    
    if (!correct) {
      const poem = poems.find(p => p.id === currentChoiceQuestion.poemId);
      addWrongQuestion({
        id: generateId(),
        poemId: currentChoiceQuestion.poemId,
        questionType: `choice-${currentChoiceQuestion.type}`,
        prompt: currentChoiceQuestion.prompt,
        userAnswer: `${String.fromCharCode(65 + selectedOption)}. ${currentChoiceQuestion.options[selectedOption]}`,
        correctAnswer: `${String.fromCharCode(65 + currentChoiceQuestion.correctIndex)}. ${currentChoiceQuestion.correctAnswer}`,
        poemTitle: poem?.title || '未知',
        poemAuthor: poem?.author || '未知',
        poemDynasty: poem?.dynasty || '未知',
        timestamp: Date.now(),
      });
    }
  };

  const handleNext = () => {
    const question = generateChoiceQuestion(poems);
    if (question) {
      setCurrentChoiceQuestion(question);
      setSelectedOption(null);
      setShowResult(false);
      setIsCorrect(false);
    }
  };

  if (!currentChoiceQuestion) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-stone-50 to-stone-100 flex items-center justify-center">
        <div className="text-center">
          <p className="text-stone-500 mb-4">题库为空，请先导入诗词</p>
          <button
            onClick={() => navigate('/')}
            className="px-6 py-2 bg-red-700 text-white rounded-lg hover:bg-red-800 transition-colors"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-stone-100">
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/')}
            className="p-2 text-stone-500 hover:text-stone-700 hover:bg-white rounded-lg transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div>
            <h1 className="text-2xl font-bold text-stone-800">选择题练习</h1>
            <p className="text-stone-500">
              {getChoiceQuestionTypeLabel(currentChoiceQuestion.type)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg border border-stone-100 mb-6">
          <div className="text-center mb-8">
            <h2 className="text-xl font-bold text-stone-800 mb-2">
              题目
            </h2>
            <p className="text-lg text-stone-700">
              {currentChoiceQuestion.prompt}
            </p>
          </div>

          <div className="space-y-4 mb-6">
            {currentChoiceQuestion.options.map((option, index) => (
              <button
                key={index}
                onClick={() => handleSelect(index)}
                disabled={showResult}
                className={cn(
                  "w-full p-4 rounded-xl border-2 text-left transition-all",
                  showResult
                    ? index === currentChoiceQuestion.correctIndex
                      ? "border-emerald-500 bg-emerald-50 text-emerald-700"
                      : selectedOption === index
                      ? "border-red-500 bg-red-50 text-red-700"
                      : "border-stone-200 bg-white text-stone-500"
                    : selectedOption === index
                    ? "border-red-500 bg-red-50 text-stone-800"
                    : "border-stone-200 bg-white text-stone-800 hover:border-stone-300"
                )}
              >
                <div className="flex items-center gap-4">
                  <div className={cn(
                    "w-8 h-8 rounded-full flex items-center justify-center font-bold",
                    showResult
                      ? index === currentChoiceQuestion.correctIndex
                        ? "bg-emerald-500 text-white"
                        : selectedOption === index
                        ? "bg-red-500 text-white"
                        : "bg-stone-200 text-stone-500"
                      : selectedOption === index
                      ? "bg-red-500 text-white"
                      : "bg-stone-200 text-stone-600"
                  )}>
                    {String.fromCharCode(65 + index)}
                  </div>
                  <span className="flex-1 text-lg">{option}</span>
                  {showResult && index === currentChoiceQuestion.correctIndex && (
                    <CheckCircle2 size={24} className="text-emerald-500" />
                  )}
                  {showResult && selectedOption === index && index !== currentChoiceQuestion.correctIndex && (
                    <XCircle size={24} className="text-red-500" />
                  )}
                </div>
              </button>
            ))}
          </div>

          {!showResult ? (
            <button
              onClick={handleSubmit}
              disabled={selectedOption === null}
              className="w-full py-4 bg-gradient-to-r from-red-700 to-red-800 text-white font-bold rounded-xl hover:from-red-800 hover:to-red-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
            >
              提交答案
            </button>
          ) : (
            <div className="space-y-4">
              <div className={cn(
                "p-6 rounded-xl text-center",
                isCorrect ? "bg-emerald-50 border border-emerald-200" : "bg-red-50 border border-red-200"
              )}>
                {isCorrect ? (
                  <div className="flex items-center justify-center gap-3 text-emerald-600">
                    <CheckCircle2 size={32} />
                    <span className="text-xl font-bold">回答正确！</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center gap-3 text-red-600">
                    <XCircle size={32} />
                    <span className="text-xl font-bold">回答错误</span>
                  </div>
                )}
              </div>

              <button
                onClick={handleNext}
                className="w-full py-4 bg-gradient-to-r from-stone-700 to-stone-800 text-white font-bold rounded-xl hover:from-stone-800 hover:to-stone-900 transition-all shadow-lg flex items-center justify-center gap-2"
              >
                <RefreshCw size={20} />
                下一题
              </button>
            </div>
          )}
        </div>

        {showResult && !isCorrect && (
          <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 text-amber-700 text-sm text-center">
            正确答案：{String.fromCharCode(65 + currentChoiceQuestion.correctIndex)}. {currentChoiceQuestion.correctAnswer}
          </div>
        )}
      </div>
    </div>
  );
}
