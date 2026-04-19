# SliceCode Architecture

## System Overview

SliceCode is built on a modern, modular architecture that separates concerns cleanly while maintaining tight integration between the AI agent and the IDE components.

```
┌─────────────────────────────────────────────────────────────┐
│                    Electron Main Process                     │
│          (Window Management, File I/O, Native APIs)         │
└──────────────────────┬──────────────────────────────────────┘
                       │ IPC Communication
┌──────────────────────▼──────────────────────────────────────┐
│                     React Renderer                           │
│   ┌──────────┬──────────────┬──────────┬──────────────┐    │
│   │  TopBar  │  LeftPanel   │ Center   │  RightPanel  │    │
│   │          │ (Explorer)   │ (Editor) │   (AI Chat)  │    │
│   └──────────┴──────────────┴──────────┴──────────────┘    │
│   ┌──────────────────────────────────────────────────────┐  │
│   │         BottomPanel (Terminal / Output / Debug)       │  │
│   └──────────────────────────────────────────────────────┘  │
└────────────────────────┬─────────────────────────────────────┘
                         │
        ┌────────────────┼────────────────┐
        │                │                │
┌───────▼─────┐  ┌──────▼──────┐  ┌─────▼────────┐
│ AI Agent    │  │  Services   │  │ State Mgmt   │
│ Runtime     │  │  (File,     │  │ (Zustand)    │
│ (Anthropic) │  │   Git,      │  │              │
│             │  │   Terminal) │  │              │
└─────────────┘  └─────────────┘  └──────────────┘
```

## Module Breakdown

### 1. Main Process (`src/main/`)

**Responsibilities:**
- Create and manage Electron windows
- Handle IPC communication with renderer
- Native file dialogs and operations
- App lifecycle management
- Window state persistence

**Key Files:**
- `index.ts`: Main entry point and window creation
- `preload.ts`: Secure IPC bridge using context isolation

**IPC Channels:**
- `dialog:openFile` - Open file picker
- `dialog:openFolder` - Open folder picker  
- `file:save` - Save file to disk
- `editor:*` - Editor operations
- `git:*` - Git operations
- `terminal:*` - Terminal commands

### 2. Renderer (`src/renderer/`)

**Responsibilities:**
- Render UI using React
- Manage user interactions
- Display AI responses and editor
- Coordinate between panels
- Apply styling and design system

**Layout Structure:**
```
App (root)
├── TopBar (project, mode selector, status)
├── MainLayout
│   ├── LeftPanel (explorer, search, git)
│   ├── CenterPanel (editor, diffs, plans)
│   ├── RightPanel (AI chat, actions, approvals)
├── BottomPanel (terminal, output, debug)
```

**Styling:**
- SCSS modules for component styles
- Centralized design system in `styles/variables.scss`
- Dark-first premium aesthetic
- Rounded corners and smooth animations

### 3. AI Agent (`src/ai-agent/`)

**Responsibilities:**
- Manage conversation history
- Generate plans and execute tasks
- Interface with Anthropic API
- Maintain workspace context
- Execute approved actions

**Architecture:**

```
AIAgentService
├── Conversation Management
│   ├── Message history
│   ├── System prompts
│   └── Context awareness
├── API Communication
│   └── Anthropic integration
├── Task Execution
│   ├── Plan generation
│   ├── Action proposals
│   └── Result interpretation
└── Workspace Context
    ├── Project understanding
    ├── File structure
    └── Git status
```

**Key Methods:**
- `chat()` - Interactive conversation
- `generatePlan()` - Structured task planning
- `executeTask()` - Autonomous task execution (future)

### 4. Services (`src/services/`)

#### File System Service
- Read/write files
- Directory operations
- Watch for changes
- Handle binary files

#### Editor Service
- Syntax highlighting
- Code completion
- Navigation (go to definition, etc.)
- Diff generation

#### Terminal Service
- Spawn shell processes
- Capture output
- Handle errors
- Support multiple sessions

#### Git Service
- Stage/unstage files
- Create commits
- Manage branches
- Diff operations
- Push/pull

#### Approval Service
- Queue approval requests
- Track approvals
- Enforce policies
- Bypass management

#### Debug Service
- Breakpoint management
- Variable inspection
- Call stack navigation
- Debug protocol integration

### 5. State Management (`src/store/`)

**Zustand-based Global State:**

```typescript
AppState {
  // Project
  currentProject: string
  recentProjects: string[]
  apiKey: string
  
  // Editor
  openFiles: EditorFile[]
  activeFile: EditorFile | null
  
  // AI
  mode: 'chat' | 'plan' | 'agent'
  isProcessing: boolean
  messages: Message[]
  
  // Actions
  initialize()
  openProject()
  openFile()
  setAIMode()
  // ...
}
```

**Persistence:**
- LocalStorage for API keys, recent projects
- Session storage for temporary state
- Selective hydration on startup

## Data Flow

### User Sends Message to AI

```
User Input
    ↓
RightPanel component
    ↓
Zustand action: addMessage()
    ↓
AIAgentService.chat()
    ↓
Anthropic API call
    ↓
Response received
    ↓
Store: add assistant message
    ↓
UI updates to show response
```

### AI Requests Approval

```
AIAgentService generates action
    ↓
Create ApprovalRequest object
    ↓
emit: approval:requested
    ↓
UI shows approval card
    ↓
User approves/rejects
    ↓
Store: update approval state
    ↓
AIAgentService resumes/cancels
```

### File Edit Operation

```
Editor detects change
    ↓
EditorService.onFileChanged()
    ↓
Store: mark file as unsaved
    ↓
User saves (Ctrl+S)
    ↓
EditorService.save()
    ↓
IPC: file:save
    ↓
Main process writes file
    ↓
Store: mark file as saved
    ↓
UI updates tab appearance
```

## AI Modes

### Chat Mode
- Lightweight conversation
- Single-turn or multi-turn
- User-initiated questions
- Real-time responses
- No file modifications without approval

### Plan Mode
- Structured task planning
- Shows goal, steps, risks
- Visual representation
- User can adjust plan
- Ask for approval before execution

### Agent Mode
- Full autonomous execution
- Can modify files, run commands
- Self-healing on errors
- Session context maintained
- Reports results concisely

## Security Model

**Context Isolation:**
- Main process and renderer isolated
- Preload script acts as secure bridge
- Only approved IPC channels exposed

**API Key Protection:**
- Never logged or transmitted unnecessarily
- Stored in OS keychain (future enhancement)
- Environment variables for development

**Command Execution:**
- Terminal commands require approval by default
- Can enable "bypass mode" for trusted sessions
- Commands logged for debugging
- Output captured and sanitized

**File Access:**
- Limited to project directory
- Path validation to prevent escape
- Permissions model for future extensions

## Performance Considerations

1. **Editor Performance**
   - Virtual scrolling for large files
   - Incremental syntax highlighting
   - Debounced save operations
   - Code splitting for features

2. **AI Performance**
   - Message history pruning
   - Token counting before API calls
   - Response streaming (future)
   - Caching for common queries

3. **Memory Management**
   - Limit open files count
   - Worker threads for heavy operations
   - Proper cleanup on unmount
   - Monitor memory usage

4. **UI Performance**
   - React.memo for expensive components
   - Zustand selectors for fine-grained updates
   - CSS containment for layout
   - GPU-accelerated animations

## Extension Points

### Current
- Theme system (dark mode)
- Settings page
- Keyboard shortcuts
- Command palette

### Future
- Plugin API
- Custom language support
- Debugger adapters
- Terminal shell selection
- Custom themes/styles

## Error Handling

**User-Facing Errors:**
- Toast notifications for non-critical
- Modal dialogs for critical failures
- Suggestion for recovery actions

**Internal Errors:**
- Logged to console (dev) or file (prod)
- Analytics (if enabled)
- Retry logic for transient failures
- Graceful degradation

## Testing Strategy

**Unit Tests:**
- Individual services
- Store actions
- Utility functions

**Integration Tests:**
- Service interactions
- AI agent workflows
- File operations with git

**E2E Tests:**
- Full app workflows
- Multi-step tasks
- AI operations

**Performance Tests:**
- Startup time
- File load time
- Search performance
- Memory usage

## Deployment

**Build Process:**
1. Webpack builds main process
2. Webpack serves/builds renderer
3. Electron builder packages for platforms
4. Code signing (macOS, Windows)
5. Auto-updater setup

**Platform-Specific:**
- Windows: NSIS installer + portable
- macOS: DMG + auto-update
- Linux: AppImage + deb package

## Future Architecture Changes

1. **Plugin System**
   - Sandboxed extension environment
   - API for plugins to extend IDE

2. **Multi-Window Support**
   - Multiple editor windows
   - Cross-window file sharing
   - Workspace projects

3. **Collaborative Features**
   - Real-time collaboration
   - Shared cursors/selections
   - Conflict resolution

4. **Advanced AI Features**
   - Vision for UI debugging
   - Multi-model support
   - Agent memory persistence
   - Custom instructions per project

5. **Performance Improvements**
   - Tree-sitter for parsing
   - Language server protocol
   - Incremental builds
   - Memory-mapped files

## Code Organization Principles

1. **Separation of Concerns**
   - UI components separate from logic
   - Services handle all I/O
   - AI logic isolated from UI

2. **Single Responsibility**
   - Each module has clear purpose
   - Services do one thing well
   - Components manage their own state

3. **Dependency Injection**
   - Services don't create dependencies
   - Easier to test and mock
   - Loose coupling

4. **Clear Interfaces**
   - Exported types for all modules
   - Documented APIs
   - Version compatibility in mind
