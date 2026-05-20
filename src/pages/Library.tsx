
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Upload, BookOpen, ArrowLeft, Trash2, FileText, RotateCcw } from 'lucide-react';
import { useStore } from '../hooks/useStore';
import { parseWordDocument } from '../utils';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Poem } from '../types';

function cn(...inputs: any[]) {
  return twMerge(clsx(inputs));
}

const PoemCard = ({ poem, onDelete }: { poem: Poem; onDelete: (id: string) => void }) => (
  <div className="bg-white rounded-xl p-5 shadow-sm border border-stone-200 hover:shadow-md transition-shadow">
    <div className="flex justify-between items-start mb-3">
      <div>
        <h3 className="text-lg font-bold text-stone-800">{poem.title}</h3>
        <p className="text-stone-500 text-sm">{poem.author}</p>
      </div>
      <button
        onClick={() => onDelete(poem.id)}
        className="p-2 text-stone-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors"
      >
        <Trash2 size={18} />
      </button>
    </div>
    <div className="text-stone-700 space-y-1">
      {poem.content.map((line, index) => (
        <p key={index} className="text-sm">{line}</p>
      ))}
    </div>
    {poem.context && (
      <p className="mt-3 text-xs text-stone-400 bg-stone-50 p-2 rounded">
        {poem.context}
      </p>
    )}
  </div>
);

export default function Library() {
  const navigate = useNavigate();
  const { poems, setPoems, addPoems, resetPoems } = useStore();
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleFile = async (file: File) => {
    if (!file.name.endsWith('.docx')) {
      setError('请上传 .docx 格式的Word文档');
      return;
    }

    try {
      setError('');
      const newPoems = await parseWordDocument(file);
      
      if (newPoems.length === 0) {
        setError('未能从文档中解析出诗词，请检查格式');
        return;
      }

      addPoems(newPoems);
      setSuccess(`成功导入 ${newPoems.length} 首诗词！`);
      
      setTimeout(() => {
        setSuccess('');
      }, 3000);
    } catch (err) {
      setError(err instanceof Error ? err.message : '导入失败');
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  };

  const handleDelete = (id: string) => {
    if (confirm('确定要删除这首诗词吗？')) {
      setPoems(poems.filter(p => p.id !== id));
    }
  };

  const handleReset = () => {
    if (confirm('确定要重置题库吗？这将删除所有导入的诗词，只保留预设的三首。')) {
      resetPoems();
      setSuccess('题库已重置为默认诗词！');
      setTimeout(() => {
        setSuccess('');
      }, 3000);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-stone-50 to-stone-100">
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate('/')}
            className="p-2 text-stone-500 hover:text-stone-700 hover:bg-white rounded-lg transition-colors"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="flex-1">
            <h1 className="text-2xl font-bold text-stone-800">题库管理</h1>
            <p className="text-stone-500">共 {poems.length} 首诗词</p>
          </div>
          <button
            onClick={handleReset}
            className="flex items-center gap-2 px-4 py-2 bg-amber-50 text-amber-600 rounded-lg hover:bg-amber-100 transition-colors border border-amber-200"
          >
            <RotateCcw size={18} />
            <span className="text-sm font-medium">重置题库</span>
          </button>
        </div>

        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={cn(
            "mb-8 p-8 rounded-2xl border-2 border-dashed transition-all text-center cursor-pointer",
            isDragging
              ? "border-red-500 bg-red-50"
              : "border-stone-300 bg-white hover:border-stone-400"
          )}
        >
          <input
            type="file"
            accept=".docx"
            onChange={handleFileSelect}
            className="hidden"
            id="file-upload"
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <div className="flex flex-col items-center gap-3">
              <div className={cn(
                "p-4 rounded-full",
                isDragging ? "bg-red-100 text-red-600" : "bg-stone-100 text-stone-600"
              )}>
                <Upload size={32} />
              </div>
              <div>
                <p className="font-semibold text-stone-700">
                  {isDragging ? "松开文件开始导入" : "点击或拖拽上传Word文档"}
                </p>
                <p className="text-sm text-stone-500">
                  支持 .docx 格式
                </p>
              </div>
            </div>
          </label>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-6 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-600">
            {success}
          </div>
        )}

        <div className="bg-white rounded-2xl p-6 shadow-lg border border-stone-100 mb-8">
          <h2 className="text-lg font-bold text-stone-800 mb-4 flex items-center gap-2">
            <FileText size={20} />
            Word文档格式说明
          </h2>
          <div className="text-sm text-stone-600 space-y-4">
            <p>请按照以下格式编写Word文档：</p>
            
            <div className="bg-stone-50 p-4 rounded-lg font-mono text-xs space-y-1">
              <p>Title: 静夜思</p>
              <p>Dynasty: 唐代</p>
              <p>Author: 李白</p>
              <p>Content:</p>
              <p>床前明月光</p>
              <p>疑是地上霜</p>
              <p>举头望明月</p>
              <p>低头思故乡</p>
              <p>Allusions: 月光思乡</p>
              <p>Context: 唐代诗人李白的作品...</p>
            </div>

            <p className="text-stone-500">或者使用中文标签：</p>
            
            <div className="bg-stone-50 p-4 rounded-lg font-mono text-xs space-y-1">
              <p>题目：静夜思</p>
              <p>朝代：唐代</p>
              <p>作者：李白</p>
              <p>内容：</p>
              <p>床前明月光</p>
              <p>疑是地上霜</p>
              <p>举头望明月</p>
              <p>低头思故乡</p>
              <p>典故：月光思乡</p>
              <p>背景：唐代诗人李白的作品...</p>
            </div>

            <div className="bg-blue-50 p-3 rounded-lg text-xs text-blue-600">
              <p><strong>字段说明：</strong></p>
              <ul className="list-disc list-inside space-y-1 mt-2">
                <li><strong>Title / 题目</strong> - 诗名（必填）</li>
                <li><strong>Dynasty / 朝代</strong> - 朝代（如：唐代、宋代）</li>
                <li><strong>Author / 作者</strong> - 作者姓名</li>
                <li><strong>Content / 内容</strong> - 诗词正文，每句一行</li>
                <li><strong>Allusions / 典故</strong> - 相关典故（可选，用于典故选择题）</li>
                <li><strong>Context / 背景</strong> - 背景介绍（可选，用于情感选择题）</li>
              </ul>
            </div>

            <div className="bg-amber-50 p-3 rounded-lg text-xs text-amber-600">
              <p><strong>题型对应字段：</strong></p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
                <div>
                  <p className="font-semibold">填空题：</p>
                  <p>题目 + 朝代 + 作者 + 内容</p>
                </div>
                <div>
                  <p className="font-semibold">朝代选择题：</p>
                  <p>题目 + 朝代</p>
                </div>
                <div>
                  <p className="font-semibold">情感选择题：</p>
                  <p>题目 + 背景（用于推断情感）</p>
                </div>
                <div>
                  <p className="font-semibold">典故选择题：</p>
                  <p>题目 + 典故</p>
                </div>
                <div className="col-span-1 sm:col-span-2">
                  <p className="font-semibold">诗句选择题：</p>
                  <p>题目 + 内容（用于生成同音易错字选项）</p>
                </div>
              </div>
            </div>

            <p className="text-stone-400">
              可以在同一个文档中包含多首诗词，每首诗词使用 Title 或 题目 作为开始标记
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h2 className="text-lg font-bold text-stone-800 flex items-center gap-2">
            <BookOpen size={20} />
            诗词列表
          </h2>
          {poems.length === 0 ? (
            <div className="text-center py-12 text-stone-400">
              <BookOpen size={48} className="mx-auto mb-4 opacity-50" />
              <p>题库为空，请先导入诗词</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {poems.map((poem) => (
                <PoemCard key={poem.id} poem={poem} onDelete={handleDelete} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
