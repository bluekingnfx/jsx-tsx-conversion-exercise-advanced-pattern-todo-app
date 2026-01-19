# Todo App - JSX to TSX Migration Exercise

## 🎯 Project Purpose
This project is a **learning exercise** focused on converting a React application from JavaScript (JSX) to TypeScript (TSX). The goal is to practice TypeScript fundamentals, type safety, and React + TypeScript integration.

## 📋 Features
- ✅ Add new todo items
- ✅ Mark todos as completed/incomplete
- ✅ View completion summary
- ✅ Visual feedback on task completion
- ✅ Animated success icon on todo submission

## 🏗️ Project Structure
```
src/
├── components/
│   └── Todo/
│       ├── index.tsx                           # Main todo component
│       ├── types.tsx                           # TypeScript type definitions
│       ├── TodoHeading/
│       │   └── index.jsx                       # App heading
│       ├── TodoInputWithSubmitButton/
│       │   ├── index.jsx                       # Input form component
│       │   ├── TodoInput.jsx                   # Input field
│       │   ├── TodoAddBut.jsx                  # Submit button
│       │   └── funcs/
│       │       └── submitTodo.jsx              # Form submission handler
│       ├── TodoInteractionsArea/
│       │   ├── index.jsx                       # Interactions container
│       │   ├── TodosArea.jsx                   # Todo items display area
│       │   └── TodoSummaryCon.tsx              # Completion summary (TSX ✓)
│       │       └── funcs/
│       │           └── changeTodoStatus.jsx    # Toggle completion handler
│       └── TodoParentContainer/
│           └── index.jsx                       # Parent wrapper
└── App.tsx                                     # Root component
```

## 🔧 TypeScript Concepts Practiced

### 1. **Type Definitions**
```typescript
// Defining custom types for todos
export type TodoType = {
    id: number;
    text: string;
    completed: boolean;
}

export type TodosStateType = TodoType[];
```

### 2. **React Component Props Typing**
```typescript
const TodoSummaryCon = ({
    todos
}: {
    todos: TodosStateType
}) => { ... }
```

### 3. **React Event Types**
```typescript
const submitTodo = (
    e: React.FormEvent<HTMLFormElement>,
    // ...other params
) => {
    e.preventDefault()
    // ...logic
}
```

### 4. **State Management with TypeScript**
```typescript
const [todos, setTodos] = useState<TodosStateType>([])
const [todoVal, setTodoVal] = useState<string>("")
const [changeIcon, setChangeIcon] = useState<boolean>(false)
```

### 5. **React Dispatch Types**
```typescript
setTodos: React.Dispatch<React.SetStateAction<TodosStateType>>
setChangeIcon: React.Dispatch<React.SetStateAction<boolean>>
```

## 📚 Key Learning Points

### React + TypeScript Patterns
- **Props are NOT cached** - Fresh values flow from parent on each render
- **Component state IS cached** - Persists across re-renders to preserve user work
- **Derived values** - Calculate directly from props instead of storing in state when possible
- **useEffect for prop synchronization** - Sync state when parent-dependent props change
- **Synthetic Events** - React wraps native events for cross-browser consistency

### When to Use `useState(propValue)`:
✅ **Use when:** Child state should be independent after initialization (e.g., default value from prop, but child controls it)  
❌ **Don't use when:** Value is derived from props and should always stay in sync

### TypeScript Benefits Demonstrated
1. ✅ **Type Safety** - Catch errors at compile time
2. ✅ **IntelliSense** - Better autocomplete and documentation
3. ✅ **Refactoring Confidence** - Safe code changes across the app
4. ✅ **Self-Documenting Code** - Types serve as inline documentation

## 🚀 Getting Started

### Prerequisites
- Node.js (v14+)
- pnpm (or npm/yarn)

### Installation
```bash
pnpm install
```

### Run Development Server
```bash
pnpm run dev
```

### Build for Production
```bash
pnpm run build
```

## 🎓 Migration Notes

### Common JSX → TSX Conversions

**Before (JSX):**
```javascript
const TodoItem = ({ todo, onDelete }) => {
    return <div>{todo.title}</div>
}
```

**After (TSX):**
```typescript
const TodoItem = ({ 
    todo,
    onDelete 
}: {
    todo: TodoType;
    onDelete: (id: number) => void;
}) => {
    return <div>{todo.text}</div>
}
```

### Challenges Encountered
- Event type definitions (`React.FormEvent`, `React.MouseEvent`)
- Proper typing of setState dispatch functions
- Ensuring type consistency across component tree
- Handling derived vs. independent state
- Understanding prop/state "caching" behavior

## 🔍 Code Quality Practices
- Separation of concerns (components, functions, types)
- Reusable type definitions
- Clear prop interfaces
- Functional components with hooks
- Immutable state updates

## 🛠️ Tech Stack
- React 18+
- TypeScript
- Vite
- ESLint

## 📝 License
This is a learning project for educational purposes.

---

**Exercise Goal:** Convert React Todo App from JSX to TSX while learning TypeScript fundamentals and React type patterns.
