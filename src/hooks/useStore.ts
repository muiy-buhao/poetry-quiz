
import { create } from 'zustand';
import type { AppState, Poem, Question, ChoiceQuestion, WrongQuestion } from '../types';
import {
  saveDataToStorage,
  loadDataFromStorage,
  getSamplePoems,
  generateId,
} from '../utils';

interface Store extends AppState {
  poems: Poem[];
  history: any[];
  wrongQuestions: WrongQuestion[];
  stats: {
    totalQuestions: number;
    correctAnswers: number;
    totalPoems: number;
  };
  currentQuestion: Question | null;
  currentChoiceQuestion: ChoiceQuestion | null;
  setPoems: (poems: Poem[]) => void;
  addPoems: (poems: Poem[]) => void;
  addHistory: (item: any) => void;
  clearHistory: () => void;
  resetStats: () => void;
  setCurrentQuestion: (question: Question | null) => void;
  setCurrentChoiceQuestion: (question: ChoiceQuestion | null) => void;
  resetPoems: () => void;
  addWrongQuestion: (question: WrongQuestion) => void;
  removeWrongQuestion: (id: string) => void;
  clearWrongQuestions: () => void;
  loadFromStorage: () => void;
}

const initialStats = {
  totalQuestions: 0,
  correctAnswers: 0,
  totalPoems: 0,
};

export const useStore = create<Store>((set, get) => {
  const initialPoems = getSamplePoems();
  
  return {
    poems: initialPoems,
    history: [],
    wrongQuestions: [],
    stats: {
      ...initialStats,
      totalPoems: initialPoems.length,
    },
    currentQuestion: null,
    currentChoiceQuestion: null,
    
    setPoems: (poems) => {
      set((state) => {
        const newState = {
          ...state,
          poems,
          stats: {
            ...state.stats,
            totalPoems: poems.length,
          },
        };
        saveDataToStorage(newState);
        return newState;
      });
    },
    
    addPoems: (newPoems) => {
      set((state) => {
        const existingIds = new Set(state.poems.map((p) => p.id));
        const filteredNewPoems = newPoems.filter((p) => !existingIds.has(p.id));
        const allPoems = [...state.poems, ...filteredNewPoems];
        
        const newState = {
          ...state,
          poems: allPoems,
          stats: {
            ...state.stats,
            totalPoems: allPoems.length,
          },
        };
        saveDataToStorage(newState);
        return newState;
      });
    },
    
    addHistory: (item) => {
      set((state) => {
        const historyItem = {
          ...item,
          id: generateId(),
          timestamp: Date.now(),
        };
        
        const newState = {
          ...state,
          history: [...state.history, historyItem],
          stats: {
            ...state.stats,
            totalQuestions: state.stats.totalQuestions + 1,
            correctAnswers: item.isCorrect
              ? state.stats.correctAnswers + 1
              : state.stats.correctAnswers,
          },
        };
        saveDataToStorage(newState);
        return newState;
      });
    },
    
    clearHistory: () => {
      set((state) => {
        const newState = {
          ...state,
          history: [],
        };
        saveDataToStorage(newState);
        return newState;
      });
    },
    
    resetStats: () => {
      set((state) => {
        const newState = {
          ...state,
          history: [],
          stats: {
            ...initialStats,
            totalPoems: state.poems.length,
          },
        };
        saveDataToStorage(newState);
        return newState;
      });
    },
    
    setCurrentQuestion: (question) => {
      set({ currentQuestion: question });
    },
    
    setCurrentChoiceQuestion: (question) => {
      set({ currentChoiceQuestion: question });
    },
    
    resetPoems: () => {
      const defaultPoems = getSamplePoems();
      set((state) => {
        const newState = {
          ...state,
          poems: defaultPoems,
          stats: {
            ...state.stats,
            totalPoems: defaultPoems.length,
          },
        };
        saveDataToStorage(newState);
        return newState;
      });
    },
    
    addWrongQuestion: (question) => {
      set((state) => {
        const existingIndex = state.wrongQuestions.findIndex(
          wq => wq.poemId === question.poemId && wq.questionType === question.questionType
        );
        
        let newWrongQuestions;
        if (existingIndex >= 0) {
          newWrongQuestions = [...state.wrongQuestions];
          newWrongQuestions[existingIndex] = question;
        } else {
          newWrongQuestions = [...state.wrongQuestions, question];
        }
        
        const newState = {
          ...state,
          wrongQuestions: newWrongQuestions,
        };
        saveDataToStorage(newState);
        return newState;
      });
    },
    
    removeWrongQuestion: (id) => {
      set((state) => {
        const newState = {
          ...state,
          wrongQuestions: state.wrongQuestions.filter(wq => wq.id !== id),
        };
        saveDataToStorage(newState);
        return newState;
      });
    },
    
    clearWrongQuestions: () => {
      set((state) => {
        const newState = {
          ...state,
          wrongQuestions: [],
        };
        saveDataToStorage(newState);
        return newState;
      });
    },
    
    loadFromStorage: () => {
      const savedData = loadDataFromStorage();
      if (savedData) {
        const updatedPoems = savedData.poems?.map((poem: any) => ({
          ...poem,
          dynasty: poem.dynasty || '未知',
        })) || [];
        
        const hasValidQuestion = savedData.currentQuestion?.correctTitle && 
                               savedData.currentQuestion?.correctDynasty && 
                               savedData.currentQuestion?.correctAuthor;
        
        set({
          ...savedData,
          poems: updatedPoems,
          currentQuestion: hasValidQuestion ? savedData.currentQuestion : null,
        });
      }
    },
  };
});
