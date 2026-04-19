# SliceCode Quick Start Guide

## What is SliceCode?

SliceCode is a **premium AI-native IDE** for solo builders. It's a production-ready development environment where an autonomous AI agent (powered by Claude Haiku) is the core interface alongside a full-featured code editor.

Unlike traditional IDEs with AI features bolted on, SliceCode is designed from the ground up to be **AI-first**, with the editor, terminal, files, git, and debugging all orchestrated by the AI agent.

## Key Features

✨ **AI-Native Architecture**
- Chat mode for quick questions
- Plan mode for structured task planning
- Agent mode for autonomous execution
- Approval system with bypass option

🎨 **Premium Design**
- Dark-first interface with purple accents
- Smooth animations and rounded surfaces
- Clean, immersive workspace
- Cozy, modern aesthetic

📝 **Full IDE Capabilities**
- Monaco editor with syntax highlighting
- Multi-file management
- Integrated terminal
- Git integration (git staging, commits, diffs)
- Debugging with breakpoints and inspection
- Search (file, symbol, semantic)
- Settings and themes

🚀 **Developer Focused**
- Built with TypeScript
- Modular, extensible architecture
- Fast performance (< 3s startup)
- Cross-platform (Windows, macOS, Linux)

## Getting Started (5 minutes)

### 1. Clone and Setup

```bash
# Clone the repository
git clone https://github.com/Axon-Project-tz/SliceCode
cd SliceCode

# Install dependencies
pnpm install  # or npm install

# Copy environment file
cp .env.example .env
```

### 2. Get Your API Key

Sign up for Anthropic API and get your Claude API key:
- Visit: https://console.anthropic.com
- Create an account
- Generate an API key
- Copy the key starting with `sk-ant-`

### 3. Configure the API Key

Edit `.env` file:
```env
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

Or add it in the app settings when you first launch.

### 4. Start Development

```bash
# Start the development server (with hot reload)
pnpm dev

# The Electron app will launch automatically
```

### 5. Build for Production

```bash
# Build for all platforms
pnpm build

# Or build for specific platform
pnpm build:win
pnpm build:mac
pnpm build:linux
```

## Project Structure

```
SliceCode/
├── src/
│   ├── main/           # Electron main process
│   ├── renderer/       # React UI and components
│   ├── ai-agent/       # AI agent runtime
│   ├── services/       # File, git, terminal, etc.
│   ├── store/          # Zustand state management
│   ├── types/          # TypeScript definitions
│   └── common/         # Shared utilities
├── public/             # Static assets
├── README.md           # Product specification
├── DEVELOPMENT.md      # Development guide
├── ARCHITECTURE.md     # System architecture
└── package.json        # Dependencies and scripts
```

## Understanding the UI Layout

```
┌─────────────────────────────────────────────────────────┐
│ Project │ Chat │ Plan │ Agent │ Status │ Settings      │ TopBar
├────┬─────────────────────────┬────────────────────────┤
│    │                         │                        │
│ Ex-│     Code Editor / Plans │  AI Chat Panel        │ Main
│ plr│     (with tabs & tabs)  │  (Messages & Input)   │ Layout
│    │                         │                        │
│ Ser│                         │                        │
│ con│                         │                        │
├────┴─────────────────────────┴────────────────────────┤
│ Terminal │ Output │ Debug Console                     │ Bottom
│ (Real shell, command execution, error messages)      │ Panel
└─────────────────────────────────────────────────────────┘
```

- **TopBar**: Project name, AI mode selector, API status
- **LeftPanel**: File explorer, search, git status, symbols
- **CenterPanel**: Code editor with tabs
- **RightPanel**: AI chat, plans, action approvals
- **BottomPanel**: Terminal, build output, debug info

## Using the AI Agent

### Chat Mode
```
You: "How do I add authentication to my app?"
AI: Provides explanation and code snippets
You: "Show me an example with Express"
AI: Generates detailed example code
```

### Plan Mode
```
You: "Build a user authentication system"
AI: Shows structured plan with:
   - Goal
   - Affected files
   - Step-by-step execution
   - Risks
   - Expected results
You: "Approve" → AI executes the plan
```

### Agent Mode
```
You: "Add email authentication with password reset"
AI: 
   1. Asks clarification questions
   2. Shows structured plan
   3. Creates/edits files automatically
   4. Runs tests
   5. Fixes any errors
   6. Reports: "Done. 6 files changed, tests passing"
```

## Common Commands

| Command | Effect |
|---------|--------|
| `Ctrl+Shift+P` | Command palette |
| `Ctrl+P` | Quick file open |
| `Ctrl+F` | Find in file |
| `Ctrl+H` | Find and replace |
| `Ctrl+L` | AI chat focus |
| `Ctrl+`` | Toggle terminal |
| `F2` | Rename symbol |
| `Ctrl+S` | Save file |

## Architecture Highlights

**Three Core Layers:**

1. **Electron Main** - Window management, file I/O, native APIs
2. **React Renderer** - UI components, styling, user interaction
3. **AI Agent** - Claude Haiku integration, task execution

**Key Services:**
- Editor Service (Monaco editor, syntax highlighting)
- File Service (read/write files)
- Terminal Service (run commands, capture output)
- Git Service (staging, commits, diffs)
- Approval Service (manage action approvals)
- Debug Service (breakpoints, inspection)

**State Management:**
- Zustand for global app state
- LocalStorage for persistence
- Session storage for temporary data

## Configuration Files

- `.env` - Environment variables (API keys)
- `.eslintrc.json` - Linting rules
- `.prettierrc` - Code formatting
- `tsconfig.json` - TypeScript configuration
- `package.json` - Dependencies and scripts

## Development Workflow

1. **Make changes** to files in `src/`
2. **Webpack watches** and rebuilds
3. **Electron app hot-reloads** (or manually refresh)
4. **Test in app** - Use DevTools if needed (F12)
5. **Commit changes** with conventional commit messages
6. **Push to GitHub** for version control

## Helpful Resources

- **Development Guide**: See [DEVELOPMENT.md](DEVELOPMENT.md)
- **Architecture Details**: See [ARCHITECTURE.md](ARCHITECTURE.md)
- **Product Spec**: See main [README.md](README.md)
- **Electron Docs**: https://www.electronjs.org/docs
- **React Docs**: https://react.dev
- **Claude API**: https://docs.anthropic.com
- **Monaco Editor**: https://microsoft.github.io/monaco-editor/

## Troubleshooting

### Port 3000 already in use?
```bash
# Change the port in webpack.renderer.js
# Or kill the process using port 3000
```

### API Key not working?
- Check that it starts with `sk-ant-`
- Ensure it's in the `.env` file
- Check the API key is valid in Anthropic console
- Restart the app after changing

### Electron app won't start?
```bash
# Clear cache and reinstall
rm -rf node_modules dist
pnpm install
pnpm dev
```

### TypeScript errors?
```bash
# Type check
pnpm type-check

# Fix linting issues
pnpm lint --fix
```

## Contributing

See [README.md](README.md) for contribution guidelines. In short:
1. Fork the repo
2. Create a feature branch
3. Make your changes
4. Commit with clear messages
5. Push and create a PR

## Next Steps

After setup, consider:
1. Open a sample project (JavaScript, Python, etc.)
2. Try chat mode - ask a coding question
3. Try plan mode - ask to implement a feature
4. Review the code in `src/` to understand architecture
5. Start modifying UI or adding features

## Support

- **Issues**: GitHub Issues for bugs
- **Discussions**: GitHub Discussions for ideas
- **Email**: hello@slicecode.dev (future)

---

**Happy coding!** 🚀 SliceCode is designed to make your development workflow faster and more enjoyable.
