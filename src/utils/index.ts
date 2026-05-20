
import mammoth from 'mammoth';
  import { Poem, Question, QuestionType, ChoiceQuestion, ChoiceQuestionType } from '../types';
  
  const dynasties = ['唐代', '宋代', '元代', '明代', '清代', '汉代', '魏晋', '南北朝'];
  
  const emotions = ['思乡', '爱国', '爱情', '送别', '边塞', '山水田园', '怀古', '咏物'];
  
  const homophones: Record<string, string[]> = {
    '床': ['床', '窗', '床', '创'],
    '明': ['明', '名', '鸣', '铭'],
    '月': ['月', '越', '跃', '乐'],
    '光': ['光', '广', '逛', '犷'],
    '疑': ['疑', '宜', '怡', '仪'],
    '是': ['是', '事', '视', '室'],
    '地': ['地', '第', '帝', '弟'],
    '上': ['上', '尚', '赏', '伤'],
    '霜': ['霜', '双', '爽', '孀'],
    '举': ['举', '巨', '拒', '距'],
    '头': ['头', '投', '偷', '透'],
    '望': ['望', '忘', '妄', '旺'],
    '低': ['低', '滴', '堤', '提'],
    '思': ['思', '斯', '撕', '司'],
    '故': ['故', '顾', '固', '雇'],
    '乡': ['乡', '香', '箱', '厢'],
    '春': ['春', '纯', '醇', '唇'],
    '眠': ['眠', '绵', '棉', '冕'],
    '不': ['不', '布', '步', '部'],
    '觉': ['觉', '决', '绝', '诀'],
    '晓': ['晓', '小', '筱', '骁'],
    '处': ['处', '触', '畜', '矗'],
    '闻': ['闻', '文', '纹', '蚊'],
    '啼': ['啼', '蹄', '提', '题'],
    '鸟': ['鸟', '鸟', '袅', '茑'],
    '夜': ['夜', '业', '叶', '液'],
    '来': ['来', '莱', '赖', '崃'],
    '风': ['风', '枫', '疯', '峰'],
    '雨': ['雨', '语', '宇', '禹'],
    '声': ['声', '生', '升', '牲'],
    '花': ['花', '华', '哗', '划'],
    '落': ['落', '洛', '骆', '络'],
    '知': ['知', '支', '枝', '芝'],
    '多': ['多', '夺', '躲', '跺'],
    '少': ['少', '绍', '哨', '稍'],
    '白': ['白', '百', '柏', '伯'],
    '日': ['日', '目', '木', '墓'],
    '依': ['依', '衣', '伊', '医'],
    '山': ['山', '删', '珊', '舢'],
    '尽': ['尽', '进', '近', '晋'],
    '黄': ['黄', '皇', '煌', '簧'],
    '河': ['河', '和', '合', '核'],
    '入': ['入', '如', '儒', '乳'],
    '海': ['海', '害', '骇', '氦'],
    '流': ['流', '留', '刘', '溜'],
    '欲': ['欲', '遇', '育', '玉'],
    '穷': ['穷', '穹', '琼', '蛩'],
    '千': ['千', '迁', '签', '阡'],
    '里': ['里', '理', '礼', '李'],
    '目': ['目', '木', '墓', '慕'],
    '更': ['更', '耕', '羹', '梗'],
    '层': ['层', '曾', '蹭', '嶒'],
    '楼': ['楼', '娄', '搂', '镂'],
  };
  
  export const generateId = (): string => {
  return Date.now().toString(36) + Math.random().toString(36).substr(2);
};

export const parseWordDocument = async (file: File): Promise<Poem[]> => {
  try {
    const arrayBuffer = await file.arrayBuffer();
    const result = await mammoth.extractRawText({ arrayBuffer });
    const text = result.value;
    
    return parsePoemsFromText(text);
  } catch (error) {
    console.error('解析Word文档失败:', error);
    throw new Error('无法解析Word文档，请检查文件格式');
  }
};

const parsePoemsFromText = (text: string): Poem[] => {
  const poems: Poem[] = [];
  const sections = text.split(/(?=【题目】|【标题】|题目：|标题：|Title:)/i);

  for (const section of sections) {
    if (!section.trim()) continue;

    const titleMatch = section.match(/(?:【题目】|【标题】|题目：|标题：|Title:)\s*([^\n]+)/i);
    const authorMatch = section.match(/(?:【作者】|作者：|Author:)\s*([^\n]+)/i);
    const dynastyMatch = section.match(/(?:【朝代】|朝代：|Dynasty:)\s*([^\n]+)/i);
    const contentMatch = section.match(/(?:【内容】|【正文】|内容：|正文：|Content:)\s*([\s\S]*?)(?=【|Title:|Author:|Dynasty:|Allusions:|Context:|$)/i);
    const allusionsMatch = section.match(/(?:【典故】|典故：|Allusions:)\s*([^\n]+(?:\n[^\n]+)*)/i);
    const contextMatch = section.match(/(?:【背景】|背景：|Context:)\s*([^\n]+(?:\n[^\n]+)*)/i);

    if (titleMatch && contentMatch) {
      const title = titleMatch[1].trim();
      const author = authorMatch ? authorMatch[1].trim() : '佚名';
      const dynasty = dynastyMatch ? dynastyMatch[1].trim() : '未知';
      const contentText = contentMatch[1].trim();
      
      const content = contentText
        .split(/\n+/)
        .map(line => line.trim())
        .filter(line => line);

      const sentences = content;
      
      const allusionsText = allusionsMatch ? allusionsMatch[1].trim() : '';
      const allusions = allusionsText
        ? allusionsText.split(/[；;，,]/).map(a => a.trim()).filter(a => a)
        : [];

      const context = contextMatch ? contextMatch[1].trim() : '';

      poems.push({
        id: generateId(),
        title,
        author,
        dynasty,
        content,
        sentences,
        allusions,
        context,
      });
    }
  }

  return poems;
};

export const generateQuestion = (poems: Poem[]): Question | null => {
  if (poems.length === 0) return null;

  const randomPoem = poems[Math.floor(Math.random() * poems.length)];
  const questionTypes: QuestionType[] = [
    'title-to-poem',
    'sentence-to-poem',
    'allusion-to-poem',
    'author-to-poem',
  ];

  let validTypes = questionTypes.filter(type => {
    if (type === 'allusion-to-poem') {
      return randomPoem.allusions.length > 0;
    }
    return true;
  });

  if (validTypes.length === 0) validTypes = ['title-to-poem'];

  const randomType = validTypes[Math.floor(Math.random() * validTypes.length)];
  
  let prompt = '';

  switch (randomType) {
    case 'title-to-poem':
      prompt = `请回答：这首诗的诗名、朝代、作者是什么？`;
      break;
    case 'sentence-to-poem':
      const randomSentence = randomPoem.sentences[
        Math.floor(Math.random() * randomPoem.sentences.length)
      ];
      prompt = `请回答：包含"${randomSentence}"这首诗的诗名、朝代、作者是什么？`;
      break;
    case 'allusion-to-poem':
      const randomAllusion = randomPoem.allusions[
        Math.floor(Math.random() * randomPoem.allusions.length)
      ];
      prompt = `请回答：与"${randomAllusion}"相关的这首诗的诗名、朝代、作者是什么？`;
      break;
    case 'author-to-poem':
      const contextInfo = randomPoem.context || randomPoem.title;
      prompt = `请回答：${randomPoem.author}的《${contextInfo}》诗名、朝代、作者是什么？`;
      break;
  }

  return {
    id: generateId(),
    poemId: randomPoem.id,
    type: randomType,
    prompt,
    correctAnswer: randomPoem.content,
    correctTitle: randomPoem.title,
    correctDynasty: randomPoem.dynasty,
    correctAuthor: randomPoem.author,
  };
};

export const checkAnswer = (
  userTitle: string,
  userDynasty: string,
  userAuthor: string,
  correctTitle: string,
  correctDynasty: string,
  correctAuthor: string
): { isCorrect: boolean; titleCorrect: boolean; dynastyCorrect: boolean; authorCorrect: boolean } => {
  const safeUserTitle = userTitle || '';
  const safeUserDynasty = userDynasty || '';
  const safeUserAuthor = userAuthor || '';
  const safeCorrectTitle = correctTitle || '';
  const safeCorrectDynasty = correctDynasty || '';
  const safeCorrectAuthor = correctAuthor || '';
  
  const cleanTitle = safeUserTitle.replace(/\s/g, '').replace(/[，。！？；：""''（）【】、]/g, '');
  const cleanDynasty = safeUserDynasty.replace(/\s/g, '').replace(/[，。！？；：""''（）【】、]/g, '');
  const cleanAuthor = safeUserAuthor.replace(/\s/g, '').replace(/[，。！？；：""''（）【】、]/g, '');
  
  const cleanCorrectTitle = safeCorrectTitle.replace(/\s/g, '').replace(/[，。！？；：""''（）【】、]/g, '');
  const cleanCorrectDynasty = safeCorrectDynasty.replace(/\s/g, '').replace(/[，。！？；：""''（）【】、]/g, '');
  const cleanCorrectAuthor = safeCorrectAuthor.replace(/\s/g, '').replace(/[，。！？；：""''（）【】、]/g, '');

  const titleCorrect = cleanTitle === cleanCorrectTitle;
  const dynastyCorrect = cleanDynasty === cleanCorrectDynasty;
  const authorCorrect = cleanAuthor === cleanCorrectAuthor;

  return {
    isCorrect: titleCorrect && dynastyCorrect && authorCorrect,
    titleCorrect,
    dynastyCorrect,
    authorCorrect,
  };
};

export const generateChoiceQuestion = (poems: Poem[]): ChoiceQuestion | null => {
  if (poems.length === 0) return null;

  const randomPoem = poems[Math.floor(Math.random() * poems.length)];
  const questionTypes: ChoiceQuestionType[] = ['dynasty', 'emotion', 'allusion', 'sentence'];
  
  let validTypes = questionTypes.filter(type => {
    if (type === 'allusion') {
      return randomPoem.allusions.length > 0;
    }
    return true;
  });

  if (validTypes.length === 0) validTypes = ['dynasty'];

  const randomType = validTypes[Math.floor(Math.random() * validTypes.length)];
  let prompt = '';
  let options: string[] = [];
  let correctIndex = 0;
  let correctAnswer = '';

  switch (randomType) {
    case 'dynasty':
      correctAnswer = randomPoem.dynasty;
      prompt = `《${randomPoem.title}》的作者${randomPoem.author}是哪个朝代的诗人？`;
      options = generateOptions(correctAnswer, dynasties);
      correctIndex = options.indexOf(correctAnswer);
      break;
      
    case 'emotion':
      const context = randomPoem.context || randomPoem.title;
      const randomEmotion = emotions[Math.floor(Math.random() * emotions.length)];
      correctAnswer = guessEmotion(randomPoem);
      prompt = `《${randomPoem.title}》表达了诗人什么样的情感？`;
      options = generateOptions(correctAnswer, emotions);
      correctIndex = options.indexOf(correctAnswer);
      break;
      
    case 'allusion':
      if (randomPoem.allusions.length > 0) {
        correctAnswer = randomPoem.allusions[0];
        prompt = `《${randomPoem.title}》中包含哪个典故？`;
        const otherAllusions = poems.flatMap(p => p.allusions).filter(a => a !== correctAnswer);
        options = generateOptions(correctAnswer, otherAllusions.length >= 3 ? otherAllusions : emotions);
        correctIndex = options.indexOf(correctAnswer);
      } else {
        return generateChoiceQuestion(poems);
      }
      break;
      
    case 'sentence':
      const randomLineIndex = Math.floor(Math.random() * randomPoem.content.length);
      const originalLine = randomPoem.content[randomLineIndex];
      const modifiedLine = createHomophoneOption(originalLine);
      correctAnswer = originalLine;
      prompt = `《${randomPoem.title}》中的诗句正确写法是？`;
      options = generateSentenceOptions(originalLine);
      correctIndex = options.indexOf(originalLine);
      break;
  }

  return {
    id: generateId(),
    poemId: randomPoem.id,
    type: randomType,
    prompt,
    options,
    correctIndex,
    correctAnswer,
  };
};

const generateOptions = (correct: string, pool: string[]): string[] => {
  const shuffled = [...pool].filter(item => item !== correct).sort(() => Math.random() - 0.5);
  const wrongOptions = shuffled.slice(0, 3);
  const options = [correct, ...wrongOptions].sort(() => Math.random() - 0.5);
  return options;
};

const generateSentenceOptions = (original: string): string[] => {
  const options = [original];
  
  for (let i = 0; i < 3; i++) {
    let modified = original;
    const chars = modified.split('');
    const indicesWithHomophones = chars
      .map((char, index) => ({ char, index }))
      .filter(item => homophones[item.char]);
    
    if (indicesWithHomophones.length > 0) {
      const randomCharInfo = indicesWithHomophones[Math.floor(Math.random() * indicesWithHomophones.length)];
      const homophoneOptions = homophones[randomCharInfo.char].filter(h => h !== randomCharInfo.char);
      if (homophoneOptions.length > 0) {
        const randomHomophone = homophoneOptions[Math.floor(Math.random() * homophoneOptions.length)];
        chars[randomCharInfo.index] = randomHomophone;
        modified = chars.join('');
      }
    }
    
    if (!options.includes(modified)) {
      options.push(modified);
    } else {
      i--;
    }
  }
  
  return options.sort(() => Math.random() - 0.5);
};

const createHomophoneOption = (original: string): string => {
  const chars = original.split('');
  const indicesWithHomophones = chars
    .map((char, index) => ({ char, index }))
    .filter(item => homophones[item.char]);
  
  if (indicesWithHomophones.length > 0) {
    const randomCharInfo = indicesWithHomophones[Math.floor(Math.random() * indicesWithHomophones.length)];
    const homophoneOptions = homophones[randomCharInfo.char].filter(h => h !== randomCharInfo.char);
    if (homophoneOptions.length > 0) {
      const randomHomophone = homophoneOptions[Math.floor(Math.random() * homophoneOptions.length)];
      chars[randomCharInfo.index] = randomHomophone;
    }
  }
  
  return chars.join('');
};

const guessEmotion = (poem: Poem): string => {
  const title = poem.title;
  const context = poem.context;
  
  if (title.includes('思') || title.includes('忆') || context?.includes('思乡')) {
    return '思乡';
  }
  if (title.includes('别') || title.includes('送')) {
    return '送别';
  }
  if (title.includes('月') || context?.includes('愁')) {
    return '思乡';
  }
  if (title.includes('春') || title.includes('花') || title.includes('山水')) {
    return '山水田园';
  }
  if (title.includes('国') || title.includes('塞') || title.includes('征')) {
    return '边塞';
  }
  
  return emotions[Math.floor(Math.random() * emotions.length)];
};

export const getQuestionTypeLabel = (type: QuestionType): string => {
  const labels: Record<QuestionType, string> = {
    'title-to-poem': '诗名题',
    'sentence-to-poem': '诗句题',
    'allusion-to-poem': '典故题',
    'author-to-poem': '作者题',
  };
  return labels[type] || '未知题型';
};

export const getChoiceQuestionTypeLabel = (type: ChoiceQuestionType): string => {
  const labels: Record<ChoiceQuestionType, string> = {
    'dynasty': '朝代题',
    'emotion': '情感题',
    'allusion': '典故题',
    'sentence': '诗句题',
  };
  return labels[type] || '未知题型';
};

const STORAGE_KEY = 'ancient-poetry-quiz-data';

export const saveDataToStorage = (data: any): void => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('保存数据失败:', error);
  }
};

export const loadDataFromStorage = (): any | null => {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.error('加载数据失败:', error);
    return null;
  }
};

export const getSamplePoems = (): Poem[] => {
  return [
    {
      id: 'sample-1',
      title: '静夜思',
      author: '李白',
      dynasty: '唐代',
      content: ['床前明月光', '疑是地上霜', '举头望明月', '低头思故乡'],
      sentences: ['床前明月光', '疑是地上霜', '举头望明月', '低头思故乡'],
      allusions: ['月光思乡'],
      context: '唐代诗人李白的作品，表达了诗人在寂静的月夜思念家乡的感受',
    },
    {
      id: 'sample-2',
      title: '春晓',
      author: '孟浩然',
      dynasty: '唐代',
      content: ['春眠不觉晓', '处处闻啼鸟', '夜来风雨声', '花落知多少'],
      sentences: ['春眠不觉晓', '处处闻啼鸟', '夜来风雨声', '花落知多少'],
      allusions: ['春景'],
      context: '唐代诗人孟浩然的作品，描绘了春天早晨的景象',
    },
    {
      id: 'sample-3',
      title: '登鹳雀楼',
      author: '王之涣',
      dynasty: '唐代',
      content: ['白日依山尽', '黄河入海流', '欲穷千里目', '更上一层楼'],
      sentences: ['白日依山尽', '黄河入海流', '欲穷千里目', '更上一层楼'],
      allusions: ['登高望远'],
      context: '唐代诗人王之涣的作品，表现了积极进取的精神',
    },
  ];
};

