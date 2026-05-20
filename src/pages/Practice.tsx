
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, XCircle, RefreshCw, BookOpenCheck, BookOpen } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { generateQuestion, checkAnswer, getQuestionTypeLabel, generateId } from '../utils';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

export default function Practice() {
  const navigate = useNavigate();
  const { poems, currentQuestion, setCurrentQuestion, addHistory, addWrongQuestion } = useStore();
  const [answerTitle, setAnswerTitle] = useState('');
  const [answerDynasty, setAnswerDynasty] = useState('');
  const [answerAuthor, setAnswerAuthor] = useState('');
  const [showResult, setShowResult] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [resultDetails, setResultDetails] = useState({
    titleCorrect: false,
    dynastyCorrect: false,
    authorCorrect: false,
  });

  useEffect(() => {
    if (!currentQuestion && poems.length > 0) {
      const question = generateQuestion(poems);
      if (question) {
        setCurrentQuestion(question);
      }
    }
  }, [currentQuestion, poems, setCurrentQuestion]);

  const handleSubmit = () => {
    if (!currentQuestion) return;
    
    const result = checkAnswer(
      answerTitle,
      answerDynasty,
      answerAuthor,
      currentQuestion.correctTitle,
      currentQuestion.correctDynasty,
      currentQuestion.correctAuthor
    );
    
    setIsCorrect(result.isCorrect);
    setResultDetails({
      titleCorrect: result.titleCorrect,
      dynastyCorrect: result.dynastyCorrect,
      authorCorrect: result.authorCorrect,
    });
    setShowResult(true);
    
    addHistory({
      poemId: currentQuestion.poemId,
      questionType: currentQuestion.type,
      isCorrect: result.isCorrect,
    });
    
    if (!result.isCorrect) {
      addWrongQuestion({
        id: generateId(),
        poemId: currentQuestion.poemId,
        questionType: currentQuestion.type,
        prompt: currentQuestion.prompt,
        userAnswer: `诗名：${answerTitle}，朝代：${answerDynasty}，作者：${answerAuthor}`,
        correctAnswer: `诗名：${currentQuestion.correctTitle}，朝代：${currentQuestion.correctDynasty}，作者：${currentQuestion.correctAuthor}`,
        poemTitle: currentQuestion.correctTitle,
        poemAuthor: currentQuestion.correctAuthor,
        poemDynasty: currentQuestion.correctDynasty,
        timestamp: Date.now(),
      });
    }
  };

  const handleNext = () => {
    const question = generateQuestion(poems);
    if (question) {
      setCurrentQuestion(question);
      setAnswerTitle('');
      setAnswerDynasty('');
      setAnswerAuthor('');
      setShowResult(false);
      setIsCorrect(false);
      setResultDetails({
        titleCorrect: false,
        dynastyCorrect: false,
        authorCorrect: false,
      });
    }
  };

  if (!currentQuestion) {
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
            <h1 className="text-2xl font-bold text-stone-800">诗词练习</h1>
            <p className="text-stone-500">
              {getQuestionTypeLabel(currentQuestion.type)}
            </p>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-lg border border-stone-100 mb-6">
          <div className="text-center mb-8">
            <h2 className="text-xl font-bold text-stone-800 mb-2">
              题目
            </h2>
            <p className="text-lg text-stone-700">
              {currentQuestion.prompt}
            </p>
          </div>

          {!showResult ? (
            <div className="space-y-4">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    诗名
                  </label>
                  <input
                    type="text"
                    value={answerTitle}
                    onChange={(e) => setAnswerTitle(e.target.value)}
                    placeholder="请输入诗名"
                    className="w-full p-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-stone-800"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    朝代
                  </label>
                  <input
                    type="text"
                    value={answerDynasty}
                    onChange={(e) => setAnswerDynasty(e.target.value)}
                    placeholder="请输入朝代"
                    className="w-full p-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-stone-800"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-stone-700 mb-2">
                    作者
                  </label>
                  <input
                    type="text"
                    value={answerAuthor}
                    onChange={(e) => setAnswerAuthor(e.target.value)}
                    placeholder="请输入作者"
                    className="w-full p-3 border border-stone-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent text-stone-800"
                  />
                </div>
              </div>
              <button
                onClick={handleSubmit}
                disabled={!answerTitle.trim() || !answerDynasty.trim() || !answerAuthor.trim()}
                className="w-full py-4 bg-gradient-to-r from-red-700 to-red-800 text-white font-bold rounded-xl hover:from-red-800 hover:to-red-900 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
              >
                提交答案
              </button>
            </div>
          ) : (
            <div className="space-y-6">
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

              <div className="bg-stone-50 rounded-xl p-6">
                <h3 className="font-bold text-stone-800 mb-4 flex items-center gap-2">
                  <BookOpenCheck size={20} />
                  正确答案
                </h3>
                <div className="space-y-4">
                  <div className={cn(
                    "p-3 rounded-lg",
                    resultDetails.titleCorrect ? "bg-emerald-50 border border-emerald-200" : "bg-red-50 border border-red-200"
                  )}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={resultDetails.titleCorrect ? "text-emerald-600" : "text-red-600"}>
                        {resultDetails.titleCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                      </span>
                      <span className="text-sm font-medium text-stone-600">诗名</span>
                    </div>
                    <p className="text-lg text-stone-800">{currentQuestion.correctTitle}</p>
                  </div>
                  
                  <div className={cn(
                    "p-3 rounded-lg",
                    resultDetails.dynastyCorrect ? "bg-emerald-50 border border-emerald-200" : "bg-red-50 border border-red-200"
                  )}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={resultDetails.dynastyCorrect ? "text-emerald-600" : "text-red-600"}>
                        {resultDetails.dynastyCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                      </span>
                      <span className="text-sm font-medium text-stone-600">朝代</span>
                    </div>
                    <p className="text-lg text-stone-800">{currentQuestion.correctDynasty}</p>
                  </div>
                  
                  <div className={cn(
                    "p-3 rounded-lg",
                    resultDetails.authorCorrect ? "bg-emerald-50 border border-emerald-200" : "bg-red-50 border border-red-200"
                  )}>
                    <div className="flex items-center gap-2 mb-1">
                      <span className={resultDetails.authorCorrect ? "text-emerald-600" : "text-red-600"}>
                        {resultDetails.authorCorrect ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                      </span>
                      <span className="text-sm font-medium text-stone-600">作者</span>
                    </div>
                    <p className="text-lg text-stone-800">{currentQuestion.correctAuthor}</p>
                  </div>
                </div>
              </div>

              <div className="bg-stone-50 rounded-xl p-6">
                <h3 className="font-bold text-stone-800 mb-3 flex items-center gap-2">
                  <BookOpen size={20} />
                  诗词全文
                </h3>
                <div className="text-stone-700 space-y-2">
                  {currentQuestion.correctAnswer.map((line, index) => (
                    <p key={index} className="text-lg text-center">{line}</p>
                  ))}
                </div>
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
            提示：标点符号不影响判断，只需输入诗句内容即可
          </div>
        )}
      </div>
    </div>
  );
}
