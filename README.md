# Ryze AI - Deterministic UI Generator

A controlled AI system that converts natural language UI requests into React code using **only** fixed, pre-defined components through a multi-step AI agent pipeline.

## 🎯 Core Concept

Ryze AI is **NOT** a general UI generator. It's a **deterministic system** that:

1. Takes natural language UI requests
2. Converts them into structured plans
3. Generates React code using **ONLY 8 fixed components**
4. Shows live preview with explanation
5. Maintains version history for rollback

### Why Deterministic?

- ✅ **Predictable output** - AI can only compose from fixed components
- ✅ **No hallucination** - Whitelist validation prevents invalid components
- ✅ **Consistent styling** - All styling is hardcoded in components
- ✅ **Safety** - Validation prevents script injection and malicious code

---

## 🏗️ Architecture Overview

### System Flow

```
User Request (Natural Language)
        ↓
   [Planner Agent] ← Converts to JSON component tree
        ↓
   [Validator] ← Checks whitelist & safety
        ↓
   [Generator Agent] ← Converts JSON to React code
        ↓
   [Explainer Agent] ← Generates human explanation
        ↓
   Live Preview + Code + Explanation
```

### Multi-Step Agent Pipeline (MANDATORY)

The system uses **three separate AI agents** working sequentially:

#### 1. **Planner Agent** (`/api/planner`)
- **Input**: Natural language UI description
- **Output**: Structured JSON component tree
- **Model**: GPT-4o-mini with JSON mode
- **Purpose**: Convert ambiguous requests into deterministic plans

#### 2. **Generator Agent** (`/api/generator`)
- **Input**: Validated JSON plan
- **Output**: Executable React/TypeScript code
- **Model**: GPT-4o-mini
- **Purpose**: Transform structured plans into working code
- **Safety**: Whitelist validation before generation

#### 3. **Explainer Agent** (`/api/explainer`)
- **Input**: JSON plan
- **Output**: Human-readable explanation
- **Model**: GPT-4o-mini
- **Purpose**: Explain design decisions and component choices

### Why Three Agents?

- **Separation of concerns** - Each agent has a single, focused responsibility
- **Better validation** - Structured data between steps enables safety checks
- **Explainability** - Separate explainer provides reasoning transparency
- **Easier debugging** - Problems isolated to specific pipeline stages

---

## 🧩 Deterministic Component Library

The system can **ONLY** use these 8 components:

| Component | Props | Purpose |
|-----------|-------|---------|
| `Button` | `label: string` | Interactive buttons |
| `Card` | `title: string, children?: ReactNode` | Container cards |
| `Input` | `placeholder?: string` | Text input fields |
| `Table` | `headers: string[], rows: string[][]` | Data tables |
| `Modal` | `title: string, children?: ReactNode` | Overlay dialogs |
| `Sidebar` | `children?: ReactNode` | Side navigation |
| `Navbar` | `title: string` | Top navigation |
| `Chart` | None | Chart placeholder |

### Key Constraints

- 🔒 **Fixed styling** - All Tailwind classes are hardcoded
- 🔒 **No inline styles** - AI cannot add custom styles
- 🔒 **No new components** - AI cannot create components not in whitelist
- 🔒 **Whitelist validation** - All plans checked before code generation

**Location**: `components/ui/`

---

## 📁 Project Structure

```
ryze-ai-ui/
├── app/
│   ├── page.tsx              # Main UI (chat + code + preview)
│   ├── api/
│   │   ├── planner/route.ts   # AI Agent 1: Natural language → JSON
│   │   ├── generator/route.ts # AI Agent 2: JSON → React code
│   │   └── explainer/route.ts # AI Agent 3: Plan → Explanation
│
├── components/
│   ├── ui/                    # 🔒 Deterministic component library
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── Input.tsx
│   │   ├── Table.tsx
│   │   ├── Modal.tsx
│   │   ├── Sidebar.tsx
│   │   ├── Navbar.tsx
│   │   └── Chart.tsx
│   ├── ChatPanel.tsx          # Chat interface
│   ├── CodePanel.tsx          # Monaco code editor
│   └── PreviewPanel.tsx       # Live React preview
│
├── lib/
│   ├── componentSchema.ts     # Whitelist of allowed components
│   ├── validatePlan.ts        # Safety validation logic
│   ├── versionStore.ts        # In-memory version history
│   └── prompts.ts             # AI agent prompt templates
│
├── types/
│   └── plan.ts                # TypeScript type definitions
│
└── .env.local                 # OpenAI API key (you must create this)
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- OpenAI API key ([get one here](https://platform.openai.com/api-keys))

### Installation

1. **Clone or navigate to the project**:
   ```bash
   cd ryze-ai-ui
   ```

2. **Install dependencies** (already done if you followed setup):
   ```bash
   npm install
   ```

3. **Configure OpenAI API Key**:
   
   Create or edit `.env.local` file in the project root:
   ```
   OPENAI_API_KEY=your_actual_api_key_here
   ```
   
   ⚠️ **Important**: Never commit `.env.local` to version control!

4. **Run development server**:
   ```bash
   npm run dev
   ```

5. **Open in browser**:
   ```
   http://localhost:3000
   ```

---

## 💡 Usage Examples

### Example 1: Login Form

**User Request**: "Create a login form with email and password"

**System Output**:
- ✅ JSON Plan with Card, Input (×2), Button components
- ✅ React code using only whitelisted components
- ✅ Live preview of working form
- ✅ Explanation of component choices

### Example 2: Dashboard

**User Request**: "Build a dashboard with cards and a data table"

**System Output**:
- ✅ JSON Plan with Navbar, Card (×3), Table components
- ✅ Validated against whitelist
- ✅ Clean React code with proper imports
- ✅ Explanation of layout decisions

### Example 3: Invalid Request

**User Request**: "Create a form with custom gradient buttons"

**System Response**:
- ❌ Uses standard Button component (no custom styling allowed)
- ✅ Validation prevents inline styles
- ✅ Explanation clarifies deterministic constraints

---

## 🛡️ Safety & Validation

### Whitelist Validation

Every generated plan is validated against the allowed component whitelist **before** code generation:

```typescript
// lib/validatePlan.ts
- ✅ Component type in whitelist
- ✅ Maximum nesting depth (10 levels)
- ✅ No script injection attempts
- ✅ No malicious props
```

### Protection Against

- 🛡️ **Component hallucination** - Only whitelisted components allowed
- 🛡️ **Script injection** - Props scanned for `<script>`, `javascript:`, etc.
- 🛡️ **Deep nesting** - Max 10 levels to prevent stack overflow
- 🛡️ **Invalid JSON** - Structured validation before processing

---

## 🕐 Version History & Rollback

### Features

- 📝 **Automatic versioning** - Every generation saved
- ⏮️ **One-click rollback** - Restore any previous version
- 💾 **In-memory storage** - Fast access (lost on restart)

### How to Use

1. Generate multiple UIs
2. Click "Show History" in top-right
3. Click any version to restore it
4. Code, preview, and explanation are restored

---

## 🎨 UI Layout

```
┌─────────────────────────────────────────────────────────┐
│  Ryze AI - Deterministic UI Generator    [Show History] │
├───────────────┬─────────────────────────────────────────┤
│               │  Generated Code                          │
│   Chat        │  ┌─────────────────────────────────┐    │
│   Panel       │  │ import Button from "@/..."      │    │
│               │  │ export default function() {...  │    │
│   [Messages]  │  └─────────────────────────────────┘    │
│               ├─────────────────────────────────────────┤
│   [Input]     │  Live Preview                            │
│   [Generate]  │  ┌─────────────────────────────────┐    │
│               │  │  [Rendered UI appears here]     │    │
│               │  └─────────────────────────────────┘    │
└───────────────┴─────────────────────────────────────────┘
```

Claude Artifacts-style interface with:
- **Left**: Chat panel with conversation
- **Top-right**: Monaco code editor
- **Bottom-right**: Live React preview

---

## ⚙️ Technical Details

### Technologies Used

- **Next.js 15** - React framework with App Router
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling utilities
- **OpenAI GPT-4o-mini** - AI agents
- **Monaco Editor** - Code editor (from VS Code)
- **React** - UI framework

### API Endpoints

| Endpoint | Method | Input | Output |
|----------|--------|-------|--------|
| `/api/planner` | POST | `{ message: string }` | `{ plan: UIPlan }` |
| `/api/generator` | POST | `{ plan: UIPlan }` | `{ code: string }` |
| `/api/explainer` | POST | `{ plan: UIPlan }` | `{ explanation: string }` |

### Type Definitions

```typescript
type ComponentNode = {
  type: string;              // Component name (e.g., "Button")
  props?: Record<string, any>;
  children?: ComponentNode[];
};

type UIPlan = {
  root: ComponentNode;
  description: string;
};
```

---

## 🚧 Limitations

### By Design

1. **Limited to 8 components** - Intentional constraint for determinism
2. **No custom styling** - All styles are hardcoded in components
3. **Basic components** - Simple implementations (no variants/sizes)

### Current Implementation

1. **In-memory storage** - Version history lost on server restart
2. **No authentication** - Single-user system (out of scope)
3. **Basic validation** - Lightweight prompt injection prevention
4. **No component variants** - E.g., can't specify Button color/size

### Model Limitations

1. **GPT-4o-mini** - May struggle with very complex layouts
2. **Composition limits** - AI understanding of component combinations
3. **Prompt adherence** - Occasional deviation from instructions

---

## 🔮 Future Improvements

### Short Term

1. **Persistent storage** - Save versions to database (e.g., SQLite, PostgreSQL)
2. **Component variants** - Add size/color props (e.g., `Button` with `variant="primary"`)
3. **Advanced validation** - Use Zod schemas for strict type checking
4. **Better error handling** - User-friendly error messages

### Medium Term

1. **User authentication** - Multi-user support with NextAuth.js
2. **Project management** - Save multiple projects
3. **Export functionality** - Download generated code as standalone files
4. **Component playground** - Live component documentation

### Long Term

1. **Expanded component library** - Add 10-20 more components
2. **Theme system** - Allow color scheme customization
3. **Advanced AI** - Use GPT-4 for better quality
4. **Collaborative editing** - Real-time multiplayer

---

## 📚 Assignment Context

This project fulfills the following requirements:

✅ **Multi-step AI agent pipeline** - Planner → Generator → Explainer  
✅ **Deterministic component system** - 8 fixed components with whitelist  
✅ **Safety validation** - Whitelist checking + injection prevention  
✅ **Live preview** - Real-time React rendering  
✅ **Code generation** - Executable React/TypeScript  
✅ **Explainability** - Human-readable explanations  
✅ **Version history** - Rollback functionality  
✅ **Claude-style UI** - Chat + Code + Preview layout  

---

## 🤝 Contributing

This is an assignment project. For educational purposes:

1. Study the multi-step agent architecture
2. Understand deterministic constraints
3. Explore validation mechanisms
4. Experiment with component composition

---

## 📄 License

MIT License - Educational Project

---

## 🙋 FAQ

**Q: Why only 8 components?**  
A: Determinism requirement. Fixed library prevents AI hallucination.

**Q: Can I add more components?**  
A: Yes! Add to `components/ui/` and update `lib/componentSchema.ts` whitelist.

**Q: Why three separate AI agents?**  
A: Separation of concerns, better validation, explainability, easier debugging.

**Q: What if AI generates invalid code?**  
A: Validation catches it before reaching the generator. Shows error in chat.

**Q: Can I use GPT-4 instead of GPT-4o-mini?**  
A: Yes! Change model in `app/api/*/route.ts` files.

**Q: Is this production-ready?**  
A: No. It's an educational proof-of-concept. Needs auth, persistence, better security.

---

## 📞 Support

For issues or questions:
1. Check this README
2. Review code comments
3. Test with simple examples first
4. Verify OpenAI API key is correct

---

**Built with ❤️ as a demonstration of controlled AI code generation**
