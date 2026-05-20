
import { useNavigate } from 'react-router-dom';
import { BookOpen, Trophy, ScrollText, Play, BookOpenCheck, List, AlertCircle } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

const StatCard = ({
  icon: Icon,
  label,
  value,
  bgColor,
  textColor,
  subValue,
}: {
  icon: any;
  label: string;
  value: string | number;
  bgColor: string;
  textColor: string;
  subValue?: string;
}) => (
  <div className={cn(
    "p-6 rounded-2xl shadow-lg border border-stone-100 transition-all duration-300 hover:shadow-xl",
    bgColor
  )}>
    <div className="flex items-center gap-4">
      <div className={cn(
        "p-3 rounded-full",
        textColor
      )}>
        <Icon size={28} />
      </div>
      <div>
        <p className="text-stone-500 text-sm">{label}</p>
        <h3 className="text-3xl font-bold text-stone-800 mt-1">{value}</h3>
        {subValue && <p className="text-xs text-stone-400 mt-1">{subValue}</p>}
      </div>
    </div>
  </div>
);

const ActionButton = ({
  icon: Icon,
  label,
  description,
  onClick,
  primary = false,
}: {
  icon: any;
  label: string;
  description: string;
  onClick: () => void;
  primary?: boolean;
}) => (
  <button
    onClick={onClick}
    className={cn(
      "w-full p-6 rounded-2xl text-left transition-all duration-300 shadow-lg border",
      primary
        ? "bg-gradient-to-r from-red-700 to-red-800 hover:from-red-800 hover:to-red-900 text-white border-red-700 hover:shadow-xl hover:-translate-y-1"
        : "bg-white hover:bg-stone-50 text-stone-800 border-stone-200 hover:border-stone-300 hover:shadow-md"
    )}
  >
    <div className="flex items-start gap-4">
      <div className={cn(
        "p-3 rounded-xl",
        primary ? "bg-white/20" : "bg-stone-100"
      )}>
        <Icon size={24} />
      </div>
      <div className="flex-1">
        <h3 className="font-bold text-lg mb-1">{label}</h3>
        <p className={cn(
          "text-sm opacity-80",
          primary ? "text-white/80" : "text-stone-500"
        )}>
          {description}
        </p>
      </div>
    </div>
  </button>
);

export default function Home() {
  const navigate = useNavigate();
  const { stats, poems, wrongQuestions } = useStore();

  const accuracy = stats.totalQuestions > 0
    ? Math.round((stats.correctAnswers / stats.totalQuestions) * 100)
    : 0;

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-stone-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <header className="text-center mb-10">
          <h1 className="text-4xl font-bold text-stone-800 mb-2">
            诗词雅韵
          </h1>
          <p className="text-stone-500">
            腹有诗书气自华，最是书香能致远
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <StatCard
            icon={BookOpen}
            label="题库诗词"
            value={stats.totalPoems}
            bgColor="bg-white"
            textColor="bg-amber-100 text-amber-600"
          />
          <StatCard
            icon={Trophy}
            label="答题总数"
            value={stats.totalQuestions}
            bgColor="bg-white"
            textColor="bg-emerald-100 text-emerald-600"
          />
          <StatCard
            icon={ScrollText}
            label="正确率"
            value={`${accuracy}%`}
            bgColor="bg-white"
            textColor="bg-blue-100 text-blue-600"
            subValue={stats.totalQuestions > 0 ? `${stats.correctAnswers} 题正确` : '开始答题吧'}
          />
          <StatCard
            icon={AlertCircle}
            label="错题数量"
            value={wrongQuestions.length}
            bgColor="bg-white"
            textColor={wrongQuestions.length > 0 ? "bg-red-100 text-red-600" : "bg-emerald-100 text-emerald-600"}
            subValue={wrongQuestions.length > 0 ? '需要加强练习' : '暂无错题'}
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <ActionButton
            icon={Play}
            label="开始答题"
            description={poems.length > 0 ? "回答诗名、朝代、作者" : "请先导入题库"}
            primary
            onClick={() => poems.length > 0 && navigate('/practice')}
          />
          <ActionButton
            icon={List}
            label="选择题练习"
            description={poems.length > 0 ? "朝代、情感、典故、诗句" : "请先导入题库"}
            onClick={() => poems.length > 0 && navigate('/choice')}
          />
          <ActionButton
            icon={BookOpenCheck}
            label="题库管理"
            description="导入Word文档，添加或更新诗词"
            onClick={() => navigate('/library')}
          />
          <ActionButton
            icon={AlertCircle}
            label="错题集"
            description={wrongQuestions.length > 0 ? `查看 ${wrongQuestions.length} 道错题` : '暂无错题'}
            onClick={() => navigate('/wrong')}
          />
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-stone-100 mb-6">
          <h2 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
            <ScrollText size={20} />
            填空题题型
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-stone-50 rounded-xl">
              <h3 className="font-semibold text-stone-700 mb-1">诗名题</h3>
              <p className="text-sm text-stone-500">根据提示回答诗名、朝代、作者</p>
            </div>
            <div className="p-4 bg-stone-50 rounded-xl">
              <h3 className="font-semibold text-stone-700 mb-1">诗句题</h3>
              <p className="text-sm text-stone-500">根据诗句回答诗名、朝代、作者</p>
            </div>
            <div className="p-4 bg-stone-50 rounded-xl">
              <h3 className="font-semibold text-stone-700 mb-1">典故题</h3>
              <p className="text-sm text-stone-500">根据典故回答诗名、朝代、作者</p>
            </div>
            <div className="p-4 bg-stone-50 rounded-xl">
              <h3 className="font-semibold text-stone-700 mb-1">作者题</h3>
              <p className="text-sm text-stone-500">根据作者回答诗名、朝代、作者</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-stone-100">
          <h2 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
            <List size={20} />
            选择题题型
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 bg-blue-50 rounded-xl">
              <h3 className="font-semibold text-blue-700 mb-1">朝代题</h3>
              <p className="text-sm text-blue-600">选择诗人所属的朝代</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-xl">
              <h3 className="font-semibold text-blue-700 mb-1">情感题</h3>
              <p className="text-sm text-blue-600">选择诗词表达的情感</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-xl">
              <h3 className="font-semibold text-blue-700 mb-1">典故题</h3>
              <p className="text-sm text-blue-600">选择诗词中包含的典故</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-xl">
              <h3 className="font-semibold text-blue-700 mb-1">诗句题</h3>
              <p className="text-sm text-blue-600">选择诗句的正确写法（同音易错字）</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
