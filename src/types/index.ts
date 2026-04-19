// AI Agent types
export interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  metadata?: Record<string, unknown>;
}

export interface Plan {
  goal: string;
  assumptions: string[];
  affectedFiles: string[];
  steps: PlanStep[];
  risks: string[];
  expectedResults: string[];
}

export interface PlanStep {
  id: string;
  title: string;
  description: string;
  action: string;
  requirements?: string[];
}

export interface ApprovalRequest {
  id: string;
  type: 'file-edit' | 'file-create' | 'file-delete' | 'terminal-command' | 'git-operation';
  description: string;
  details: string;
  affectedItems: string[];
  riskLevel: 'low' | 'medium' | 'high';
  requiresApproval: boolean;
  timestamp: Date;
}

export interface ExecutionResult {
  success: boolean;
  output?: string;
  error?: string;
  changedFiles: string[];
  executedCommands: string[];
}

export interface AIConfig {
  provider: 'anthropic';
  apiKey: string;
  model: string;
  maxTokens: number;
  temperature?: number;
}

export interface WorkspaceContext {
  projectPath: string;
  files: string[];
  configuration: Record<string, unknown>;
  gitStatus?: {
    branch: string;
    dirty: boolean;
    stagedFiles: string[];
  };
}

// Editor types
export interface EditorFile {
  path: string;
  content: string;
  language: string;
  unsaved: boolean;
  lastModified: Date;
}

export interface EditorState {
  openFiles: EditorFile[];
  activeFile: EditorFile | null;
  selection?: {
    start: { line: number; column: number };
    end: { line: number; column: number };
  };
}

export interface Diff {
  filePath: string;
  original: string;
  modified: string;
  changes: DiffChange[];
}

export interface DiffChange {
  type: 'add' | 'remove' | 'modify';
  lineStart: number;
  lineEnd: number;
  content: string;
}

// Terminal types
export interface TerminalSession {
  id: string;
  cwd: string;
  isRunning: boolean;
}

export interface TerminalOutput {
  timestamp: Date;
  type: 'stdout' | 'stderr' | 'exit';
  data: string;
}

// Project types
export interface Project {
  name: string;
  path: string;
  type: 'node' | 'python' | 'web' | 'custom';
  config: Record<string, unknown>;
}

// UI types
export type AIMode = 'chat' | 'plan' | 'agent';

export interface UIState {
  theme: 'dark' | 'light';
  sidebarWidth: number;
  aiPanelWidth: number;
  bottomPanelHeight: number;
  settings: Record<string, unknown>;
}
