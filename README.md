# SliceCode

> **A premium AI-native IDE for solo builders.** An immersive software-building workspace where an autonomous AI agent is the core interface and the code editor is just one part of a larger, cohesive development environment.

SliceCode is not a traditional code editor with AI bolted on. It's a **next-generation autonomous coding workspace** designed for indie developers and technical founders who want to plan, write, debug, and ship software with the help of a first-class AI agent.

---

## Vision

SliceCode reimagines the developer experience by making the **AI agent the primary interface**, not a sidebar assistant or autocomplete layer. The editor, terminal, files, git, plans, and task execution all live inside one cohesive, beautifully designed environment.

**It should feel like:**
- A beautiful autonomous engineering workspace
- Cursor-level capability with more taste and intention
- An immersive, premium dark workspace with cozy vibes
- Next-gen, not like a traditional IDE
- A command center for building software

---

## Core Philosophy

1. **Taste matters most** — The product is designed with intention, not assembled from parts
2. **Agent-first** — The AI does the work and briefly reports results, not long explanations
3. **Immersive, not cloned** — Original cohesive UI, not a VS Code variant
4. **Full workflow control** — The AI operates across code, files, terminal, debugging, and git
5. **Controlled autonomy** — Default approvals with clear bypass mode for trusted workflows

---

## Key Features

### Visual & UX Design
- **Dark-first** interface with premium, polished aesthetic
- **Rounded corners** and soft surfaces throughout the UI
- **Smooth, expressive motion** that feels professional and fast
- **Minimal clutter** with balanced information density
- **Strong visual hierarchy** in chat and task UIs
- **Cozy, modern vibe** — calm but powerful
- **No corporate feel** — beautiful and intentional

### Core IDE Capabilities
- ✨ **Fast multi-tab editor** with smart syntax highlighting for many languages
- 🧠 **AI-heavy code completion** — context-aware suggestions powered by Claude
- 🔍 **Smart navigation** — go to definition, find references, rename, symbol search
- 📁 **File explorer** with semantic understanding
- 🔎 **Global search** — both traditional and AI-powered semantic search
- ⌨️ **Command palette** for quick access to any action
- ⚙️ **Settings system** with global, project, and task-level AI rules
- 🖥️ **Integrated terminal** — real shell with command approval and output capture
- 🏗️ **Build & run workflows** with full execution control
- 🐛 **Classic debugging** — breakpoints, call stack, variables, watches, debug console
- 🌳 **Git integration** — staging, commits, diff views, branch management
- 🎨 **Theme system** with dark-first built-in themes

### AI Agent System

#### Three Powerful AI Modes

1. **Chat Mode**
   - Lightweight Q&A and explanations
   - Scoped code help
   - Quick edits and suggestions
   - Interactive questioning with structured inputs

2. **Plan Mode**
   - Structured planning documents, not just chat text
   - Clear breakdown of:
     - Goal and assumptions
     - Affected files and areas
     - Step-by-step execution plan
     - Risks and expected results
   - Optional task trees and dependency graphs
   - Approval visualization

3. **Agent Mode** (Full Autonomous Execution)
   - The AI can read and reason over the entire workspace
   - Search code semantically and structurally
   - Edit multiple files with inline diffs
   - Create, delete, and refactor files
   - Run terminal commands with approval
   - Inspect logs, errors, and test failures
   - Debug and retry automatically on failure
   - Git operations and change summaries
   - **Concise responses** — shows what changed, not verbose explanations

#### Agent Capabilities
- Autonomous task execution with context preservation
- Multi-step planning and execution
- Automatic failure detection and retry loops
- Full codebase understanding and navigation
- Terminal command execution with approval
- Real-time compilation error interpretation
- Git-aware operations
- Session-scoped memory (future: persistent memory)

### Approval & Trust System

**Default: Always Ask**
- File edits, creation, deletion
- Terminal command execution
- Dependency installations
- Git operations
- Network access

**Approval UI**
- Inline action cards in the AI panel (not disruptive modals)
- Shows action summary, affected files/command, and risk indicators
- Approve / deny / edit controls
- Optional session-scoped allow behavior

**Bypass Mode**
- Clearly visible "Bypass approvals" toggle
- Scoped to current project/session
- Easy to enable/disable
- Shows active bypass state prominently

### Editing & Diff UX
- **Inline diffs** for all AI-generated changes
- **Block-level acceptance** — accept/reject individual changes
- **Whole-file review** option
- **Changes view** — all modified files grouped by task
- **Quick navigation** between changes
- **Staged vs unstaged** visualization

### Terminal Integration
- Real integrated terminal (not simulated)
- AI can use terminal with approval
- Command execution appears as structured actions
- Output captured and reusable by agent
- Failed commands feed directly into debugging loop
- Transparent and reviewable execution

### Search & Navigation
- **Traditional IDE search** — files, symbols, references
- **AI-enhanced semantic search** — understand code meaning and intent
- **Project navigation** — symbols, dependencies, configs
- **Go to definition / find references / rename** with refactoring
- **Global project search** — AI understands relationships

### Debugging
- **Classic debugging** — breakpoints, call stack, variable inspection
- **AI-guided diagnosis** — "explain why this broke," "propose a fix"
- **Automatic retry loops** — fix and re-run until success or blocked
- **Interactive debugging** with watches and debug console

### Settings & Instruction Layers
- Global AI rules and instructions
- Project-level AI configuration
- Task-specific instructions
- API key management (per-project or global)
- Token/cost usage tracking

### Model & Cost UX
- **Anthropic API key support** (environment, settings, or per-project)
- **Claude Haiku** required; designed for future model expansion
- **Token/cost tracking** visible in UI
- **Model selector** in top bar for easy switching
- **Usage dashboard** showing costs and token consumption

### Empty State & Onboarding
- **Recent projects** quick access
- **"What do you want to build?"** prompt input
- **Starter templates** for quick-start
- **First-run onboarding** for model setup
- **Project creation** with template selection

### Extensibility
- **Strong built-in experience first**
- **Plugin/extension system designed later**
- **AI-native extension architecture** (not VS Code compatibility chase)
- **Curated experience** — fewer bolt-ons, more intentional design

---

## Architecture

### Modular Design
```
┌─────────────────────────────────────────┐
│         Electron Main Process           │
│    (Window, IPC, Native Integration)    │
└─────────────────────────────────────────┘
         │           │           │
    ┌────┴───┬──────┴────┬──────┴─────┐
    │        │           │            │
    ▼        ▼           ▼            ▼
┌────────┬───────────┬─────────┬──────────┐
│ Editor │   Terminal│   Git   │Debugger  │
│  Core  │Integration│Integration│Core    │
└────────┴───────────┴─────────┴──────────┘
    │        │           │            │
    └────────┴───────────┴────────────┘
             │
    ┌────────▼─────────┐
    │  AI Agent Runtime│
    │  (Planning, Exec)│
    └────────┬─────────┘
             │
    ┌────────▼─────────────┐
    │ Model Provider Layer │
    │ (Anthropic, Future)  │
    └──────────────────────┘
    
    ┌──────────────────────┐
    │ Approval System      │
    │ & File Review        │
    └──────────────────────┘
    
    ┌──────────────────────┐
    │ Design System & UI   │
    │ (Cozy, Premium Dark) │
    └──────────────────────┘
```

### Tech Stack
- **Language**: TypeScript
- **Desktop Framework**: Electron
- **UI Framework**: React with custom design system
- **Editor Core**: Monaco Editor with custom syntax highlighting
- **State Management**: Zustand or Context API
- **Build Tool**: Webpack / Vite
- **Package Manager**: pnpm
- **Runtime**: Node.js (latest LTS)

---

## Layout System

### Default AI-Centered Layout
```
┌────────────────────────────────────────────────────────┐
│ Project │ Mode │ Model │ Status │ Approvals │ Minimize  │
├────────┬─────────────────────────────────┬─────────────┤
│        │                                 │             │
│ Files  │         Main Workspace          │   AI Panel  │
│ Search │    (Editor / Diffs / Plans)     │  (Chat /    │
│ Symbols│                                 │   Tasks /   │
│ Git    │                                 │  Approvals) │
│ Control│                                 │             │
│        │                                 │             │
├────────┴─────────────────────────────────┴─────────────┤
│              Integrated Terminal / Output               │
└────────────────────────────────────────────────────────┘
```

- **Left panel**: File explorer, search, symbols, source control
- **Center**: Main workspace (editor, diffs, plan view, execution results)
- **Right panel**: Primary AI interface (chat, plans, actions, approvals)
- **Bottom panel**: Terminal, logs, debug console, output
- **Top bar**: Project context, AI mode, model selector, approval state, execution status

All panels are dockable, but the default layout should feel purposefully designed around AI workflows.

---

## Getting Started

### Prerequisites
- Node.js 18+ 
- pnpm (preferred) or npm
- Git
- For native modules: Python 3.6+ and a C++ compiler (for your platform)

### Quick Start

```bash
# Clone repository
git clone https://github.com/Axon-Project-tz/SliceCode
cd SliceCode

# Install dependencies
pnpm install

# Start development server
pnpm dev

# Build for production
pnpm build
```

### First Run
1. Launch SliceCode
2. Add your Anthropic API key in Settings or during onboarding
3. Create or open a project
4. Start building — delegate tasks to the AI agent or write code manually

---

## Development

### Project Structure
```
SliceCode/
├── src/
│   ├── main/                    # Electron main process
│   ├── renderer/                # React UI
│   │   ├── components/          # UI components
│   │   ├── panels/              # Left, center, right, bottom panels
│   │   ├── ai-panel/            # Chat, plan, agent UIs
│   │   ├── editor/              # Monaco editor integration
│   │   ├── styles/              # Design system
│   │   └── App.tsx
│   ├── common/                  # Shared types and utils
│   ├── ai-agent/                # AI agent runtime
│   │   ├── executor/            # Action execution
│   │   ├── planner/             # Plan generation
│   │   ├── models/              # Model provider layer
│   │   └── context/             # Workspace context builder
│   ├── services/                # Core services
│   │   ├── editor/
│   │   ├── terminal/
│   │   ├── git/
│   │   ├── debug/
│   │   └── approval/
│   └── store/                   # State management
├── public/                       # Static assets
├── build/                        # Build output
├── tests/                        # Test suite
├── .eslintrc.json
├── tsconfig.json
├── package.json
└── README.md
```

### Development Commands
```bash
# Start dev server with hot reload
pnpm dev

# Run tests
pnpm test

# Lint code
pnpm lint

# Format code
pnpm format

# Build for production (all platforms)
pnpm build

# Build for specific platform
pnpm build:win
pnpm build:mac
pnpm build:linux
```

### Code Style
- TypeScript strict mode
- ESLint with recommended rules
- Prettier for formatting
- Conventional commits for git messages
- Clear separation of concerns (editor, AI, terminal, git, etc.)

---

## AI Configuration

### Anthropic API Setup

**Option 1: Environment Variable**
```bash
export ANTHROPIC_API_KEY=sk-ant-...
```

**Option 2: Settings**
- Open SliceCode Settings
- Navigate to "AI & Models"
- Paste your API key

**Option 3: Project Config**
- Create `.slicecode/config.json` in project root:
```json
{
  "ai": {
    "provider": "anthropic",
    "apiKey": "sk-ant-...",
    "model": "claude-3-5-haiku-20241022",
    "maxTokens": 4096
  }
}
```

### Global AI Rules
Set global instructions that apply to all AI operations:
```json
{
  "rules": [
    "Always write TypeScript with strict mode",
    "Prefer modern APIs and avoid deprecated functions",
    "Include error handling for all async operations"
  ]
}
```

### Project AI Rules
Customize AI behavior per project in `.slicecode/config.json`:
```json
{
  "ai": {
    "rules": [
      "Use our custom component library",
      "Follow our code style guide"
    ],
    "frameworks": ["React", "TypeScript"],
    "excludePaths": ["node_modules", "dist", ".git"]
  }
}
```

---

## Features in Detail

### Smart Code Completion
- **Context-aware** suggestions using Claude Haiku
- **Multi-line completions** for functions and blocks
- **Framework-aware** (React, Vue, Angular, etc.)
- **Type-aware** (TypeScript, Python, etc.)
- Accept, reject, or edit suggestions inline

### Syntax Highlighting
Supported languages include:
- JavaScript / TypeScript
- Python
- Java
- C / C++ / C#
- Go
- Rust
- PHP
- Ruby
- Swift
- Kotlin
- HTML / CSS
- JSON / YAML
- SQL
- And many more...

### Plan Mode Example
When you ask the AI to build a feature, it presents a structured plan:

```
GOAL
  Add email authentication with password reset

ASSUMPTIONS
  - Using Node.js/Express backend
  - PostgreSQL database available
  - Nodemailer configured for email

AFFECTED FILES
  - src/routes/auth.ts (new)
  - src/models/User.ts (modify)
  - src/services/email.ts (new)
  - src/middleware/auth.ts (new)
  - package.json (add dependencies)

EXECUTION STEPS
  1. Create User model with email and password fields
  2. Install bcrypt and jsonwebtoken
  3. Build authentication routes (signup, login, forgot-password)
  4. Build email service for password reset
  5. Create auth middleware
  6. Test all endpoints

RISKS
  - Ensure password hashing is secure
  - Email service must be configured correctly

EXPECTED RESULTS
  - Working email signup and login
  - Password reset flow
  - Protected routes with JWT
  - 5-6 files modified
```

### Agent Mode Example
User: "Add authentication to the app"

Agent workflow:
1. **Plan** — "I'll add email auth with JWT. Should take 4 steps."
2. **Ask** — "Do you have a database? What framework?"
3. **Propose** — Shows plan for approval
4. **Execute** — Edits files, creates new files, runs npm install
5. **Test** — Runs tests, fixes failures
6. **Report** — "Done. Added auth flow, login UI, session handling, and protected routes. 7 files changed."

---

## Approval System

### Examples of Approval Prompts

**File Edit**
```
Edit src/auth.ts

Summary: Add login route handler
Lines affected: 15-40
Risk: Medium (authentication code)

[Approve] [Reject] [View Diff]
```

**Terminal Command**
```
npm install bcrypt jsonwebtoken

Risk: Adds dependencies
[Approve] [Reject] [Always allow installs this session]
```

**Git Operation**
```
Stage 3 files and commit "Add authentication"

Files: src/auth.ts, src/models/User.ts, routes/auth.ts
[Approve] [Reject] [Review changes first]
```

### Bypass Mode
Enable "Bypass approvals" in the top bar for trusted sessions:
- Green indicator showing bypass is active
- Can be disabled instantly
- Scoped to current project

---

## Keyboard Shortcuts

| Action | Shortcut |
|--------|----------|
| Command Palette | `Ctrl+Shift+P` / `Cmd+Shift+P` |
| Quick File Open | `Ctrl+P` / `Cmd+P` |
| Find in File | `Ctrl+F` / `Cmd+F` |
| Find & Replace | `Ctrl+H` / `Cmd+H` |
| Go to Line | `Ctrl+G` / `Cmd+G` |
| Go to Definition | `F12` |
| Find References | `Shift+F12` |
| Rename Symbol | `F2` |
| Format Document | `Shift+Alt+F` / `Shift+Option+F` |
| Toggle Terminal | `Ctrl+` ` / `Cmd+` ` |
| AI Chat | `Ctrl+L` / `Cmd+L` |
| Approve Pending Action | `Enter` |
| Reject Pending Action | `Escape` |

---

## Performance Goals

- **Startup time**: < 3 seconds
- **File open**: < 500ms
- **AI response initiation**: < 2 seconds
- **Terminal execution**: Native performance
- **Syntax highlighting**: Incremental, non-blocking
- **Search**: < 500ms for 10k files
- **Memory**: < 300MB base + 50MB per open file

---

## Roadmap

### V1 (Core Foundation)
- ✅ AI-native architecture
- ✅ Chat, Plan, and Agent modes
- ✅ Monaco editor with syntax highlighting
- ✅ File explorer and basic search
- ✅ Integrated terminal
- ✅ Approval system
- ✅ Claude Haiku integration
- ✅ Basic git integration
- ✅ Settings and project configuration

### V1.5 (Enhanced Editing)
- Diff view and inline diffs
- Better symbol navigation
- Code lens and hints
- Debugging with breakpoints
- Advanced search (regex, semantic)

### V2 (Productivity)
- Project templates
- Multi-file refactoring
- AI code review
- Performance profiling
- Version history and rollback

### V3 (Extensibility)
- Plugin marketplace
- Custom themes
- Snippet management
- Custom AI instructions
- Integration API

---

## Contribution Guidelines

We welcome contributions! Please:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Follow our TypeScript and code style guidelines
4. Write tests for new features
5. Commit with clear messages (`git commit -m 'feat: add amazing feature'`)
6. Push to your branch (`git push origin feature/amazing-feature`)
7. Open a Pull Request

### Areas We Need Help
- UI/UX improvements and design polish
- Performance optimization
- Cross-platform testing (Windows, macOS, Linux)
- Plugin system design
- Documentation and tutorials
- Language support and syntax highlighting

---

## License

MIT License — See [LICENSE](LICENSE) file for details

---

## Community

- **GitHub Issues** — Bug reports and feature requests
- **Discussions** — Ideas, questions, and feedback
- **Twitter** — Follow [@SliceCodeIDE](https://twitter.com/slicecodei) for updates

---

## Acknowledgments

Inspired by the best of modern development tools:
- Visual Studio Code's editor excellence
- Cursor's AI capabilities
- Sublime Text's speed and simplicity
- JetBrains IDEs' intelligence
- Beautiful design from across the industry

Built with ❤️ for solo builders and indie developers.

---

## Contact

Questions or feedback? Reach out:
- **Email**: hello@slicecode.dev
- **Issues**: [GitHub Issues](https://github.com/Axon-Project-tz/SliceCode/issues)
- **Discussions**: [GitHub Discussions](https://github.com/Axon-Project-tz/SliceCode/discussions)

---

**SliceCode** — *The AI-native IDE for builders.*