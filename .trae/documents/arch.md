
## 1. Architecture Design
```mermaid
graph TD
    A[Frontend (Tauri + React)] -->|File System Access| B[Local File Storage]
    A -->|Render| C[UI Components]
    B -->|Read/Write| D[Word Documents (.docx)]
    B -->|Store| E[Application Data (JSON)]
    C -->|Use| F[State Management]
```

## 2. Technology Description
- Frontend: React@18 + TypeScript + Tailwind CSS + Vite
- Cross-Platform Framework: Tauri 2.0
- Word Document Parsing: mammoth.js
- Data Storage: Local JSON files
- Packaging: Tauri (Android/iOS/Windows support)

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | Home page - Dashboard and quick start |
| /practice | Practice page - Question and answer interface |
| /library | Library management - Import and manage poems |

## 4. Data Model

### 4.1 Data Model Definition
```mermaid
erDiagram
    POEM {
        string id PK
        string title
        string author
        string[] content
        string[] sentences
        string[] allusions
        string context
    }
    
    QUIZ_HISTORY {
        string id PK
        string poemId FK
        string questionType
        boolean isCorrect
        datetime timestamp
    }
```

### 4.2 Data Structure
```typescript
interface Poem {
  id: string;
  title: string;
  author: string;
  content: string[];  // 全诗内容（逐句）
  sentences: string[];  // 诗中的句子列表
  allusions: string[];  // 典故列表
  context: string;  // 诗歌背景信息
}

type QuestionType = 
  | 'title-to-poem'      // 给出诗名，回答全文
  | 'sentence-to-poem'   // 给出诗句，回答全文
  | 'allusion-to-poem'   // 给出典故，回答全文
  | 'author-to-poem';    // 给出诗人+信息，回答全文

interface Question {
  id: string;
  poemId: string;
  type: QuestionType;
  prompt: string;  // 题目提示
  correctAnswer: string[];  // 正确答案（全诗）
}

interface QuizStats {
  totalQuestions: number;
  correctAnswers: number;
  totalPoems: number;
}
```

## 5. File Structure
```
/workspace
├── src/                    # React frontend code
│   ├── components/        # Reusable components
│   ├── pages/             # Page components
│   ├── hooks/             # Custom hooks
│   ├── utils/             # Utility functions
│   ├── types/             # TypeScript types
│   ├── App.tsx
│   └── main.tsx
├── src-tauri/             # Tauri backend code
│   ├── src/               # Rust code
│   └── Cargo.toml
├── public/                # Static assets
├── package.json
├── vite.config.ts
├── tailwind.config.js
└── tsconfig.json
```

