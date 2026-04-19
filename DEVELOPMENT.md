# SliceCode Development Guide

## Project Overview

SliceCode is an AI-native IDE for solo builders, built with TypeScript, Electron, and React. The architecture is designed around an autonomous AI agent as the core interface, with the code editor being one surface within the larger workspace.

## Architecture Overview

### Core Modules

1. **Main Process** (`src/main/`)
   - Electron main process
   - Window management
   - IPC communication
   - File dialogs and native operations

2. **Renderer** (`src/renderer/`)
   - React UI components
   - Layout system (TopBar, LeftPanel, CenterPanel, RightPanel, BottomPanel)
   - Styling with SCSS modules
   - Integration with Zustand state management

3. **AI Agent** (`src/ai-agent/`)
   - Anthropic API integration
   - Conversation management
   - Plan generation
   - Task execution orchestration

4. **Services** (`src/services/`)
   - Editor service
   - Terminal service
   - Git service
   - File system service
   - Debug service
   - Approval service

5. **State Management** (`src/store/`)
   - Zustand store
   - Persistence middleware
   - Global app state

6. **Types** (`src/types/`)
   - TypeScript interfaces
   - Type definitions for all modules

## Getting Started

### Prerequisites
- Node.js 18+
- pnpm (recommended) or npm
- Git

### Installation

```bash
cd SliceCode
pnpm install
```

### Development

```bash
# Start development server with hot reload
pnpm dev

# Run tests
pnpm test

# Lint code
pnpm lint

# Format code
pnpm format
```

### Building

```bash
# Build for all platforms
pnpm build

# Build for specific platform
pnpm build:win
pnpm build:mac
pnpm build:linux
```

## Key Features to Implement

### Phase 1: Editor Core
- [ ] Monaco editor integration
- [ ] Syntax highlighting for 20+ languages
- [ ] Multi-file tab management
- [ ] File persistence
- [ ] Settings panel

### Phase 2: Workspace
- [ ] File explorer with tree view
- [ ] Project configuration
- [ ] Settings management
- [ ] Theme system

### Phase 3: AI Integration
- [ ] Chat mode UI and logic
- [ ] Plan mode structured document
- [ ] Agent mode with execution
- [ ] Approval system
- [ ] Diff viewing

### Phase 4: IDE Features
- [ ] Integrated terminal
- [ ] Git integration
- [ ] Debugging support
- [ ] Build/run workflows
- [ ] Search (file, symbol, semantic)

### Phase 5: Polish
- [ ] Performance optimization
- [ ] Error handling
- [ ] Logging system
- [ ] Analytics (optional)
- [ ] Plugin system foundation

## Design System

All design tokens are defined in `src/renderer/styles/variables.scss`:

- **Colors**: Dark-first palette with purple accent
- **Spacing**: 4px base unit
- **Typography**: -apple-system font stack with Monaco for code
- **Radius**: From 4px (sm) to 16px (xl)
- **Shadows**: Subtle dark shadows for depth

## State Management with Zustand

The app uses Zustand for state management. Key stores:

- **Project State**: Current project, recent projects, API key
- **Editor State**: Open files, active file, unsaved changes
- **AI State**: Mode (chat/plan/agent), messages, processing state

All state is persisted to localStorage with selective hydration.

## IPC Communication

The main process and renderer communicate via IPC:

- Dialog operations (open file/folder)
- File operations (save, read)
- Terminal commands
- Git operations
- Window control

Safe communication is ensured through context isolation and preload scripts.

## AI Agent Service

The AI agent service (`src/ai-agent/service.ts`) provides:

- Chat functionality with conversation history
- Plan generation for tasks
- Workspace context awareness
- Integration with Anthropic's Claude API

Initialize with an API key and optional workspace context.

## Code Style

- **TypeScript**: Strict mode enabled
- **Linting**: ESLint with TypeScript support
- **Formatting**: Prettier (100 char line width)
- **File structure**: Modular, clear separation of concerns
- **Naming**: camelCase for variables/functions, PascalCase for components/classes

## Performance Goals

- **Startup**: < 3 seconds
- **File open**: < 500ms
- **Search**: < 500ms for 10k files
- **Memory**: < 300MB base
- **Editor**: 60 FPS scrolling, typing

## Common Tasks

### Adding a New Panel

1. Create component in `src/renderer/panels/`
2. Create SCSS module alongside
3. Import in `src/renderer/App.tsx`
4. Add to layout

### Adding a New Service

1. Create service file in `src/services/`
2. Export singleton or factory function
3. Add types to `src/types/`
4. Integrate into relevant components

### Adding API Key Configuration

1. Add input field in settings panel
2. Store in Zustand store
3. Initialize AI agent service with key
4. Use in API calls

### Debugging

Use Chrome DevTools for the renderer process:
- React DevTools browser extension
- Zustand middleware shows state changes
- Webpack source maps for TypeScript

## File Structure

```
src/
├── main/                 # Electron main process
│   ├── index.ts         # Main entry point
│   └── preload.ts       # IPC bridge
├── renderer/            # React UI
│   ├── App.tsx          # Root component
│   ├── index.tsx        # Entry point
│   ├── panels/          # Layout panels
│   ├── components/      # Reusable components
│   ├── styles/          # Design system
│   └── ...
├── ai-agent/            # AI runtime
│   ├── service.ts       # AI service
│   ├── executor/        # Action execution
│   ├── planner/         # Plan generation
│   └── ...
├── services/            # Core services
│   ├── editor/          # Editor operations
│   ├── terminal/        # Terminal integration
│   ├── git/             # Git operations
│   ├── file/            # File system
│   ├── debug/           # Debugging
│   └── approval/        # Approvals
├── store/               # Zustand stores
├── types/               # TypeScript definitions
└── common/              # Shared utilities
```

## Next Steps

1. **Immediate**: Test the build and ensure Electron app launches
2. **Short-term**: Implement Monaco editor integration
3. **Mid-term**: Build file system service and explorer
4. **Long-term**: Full AI agent with execution capabilities

## Resources

- [Electron Documentation](https://www.electronjs.org/docs)
- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org)
- [Zustand Documentation](https://github.com/pmndrs/zustand)
- [Monaco Editor](https://microsoft.github.io/monaco-editor/)
- [Anthropic API](https://docs.anthropic.com)

## Contributing

See main README.md for contribution guidelines.

## Questions?

Refer to the main README.md or open a GitHub discussion.
