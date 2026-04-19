import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';

export interface ProjectState {
  currentProject: string | null;
  recentProjects: string[];
  apiKey: string | null;
}

export interface EditorState {
  openFiles: string[];
  activeFile: string | null;
  unsavedFiles: Set<string>;
}

export interface AIState {
  mode: 'chat' | 'plan' | 'agent';
  isProcessing: boolean;
  messages: Array<{ role: 'user' | 'assistant'; content: string }>;
}

export interface AppState extends ProjectState, EditorState, AIState {
  initialize: () => void;
  openProject: (projectPath: string) => void;
  setApiKey: (key: string) => void;
  openFile: (filePath: string) => void;
  closeFile: (filePath: string) => void;
  setActiveFile: (filePath: string | null) => void;
  setAIMode: (mode: 'chat' | 'plan' | 'agent') => void;
  setIsProcessing: (value: boolean) => void;
  addMessage: (role: 'user' | 'assistant', content: string) => void;
}

export const useStore = create<AppState>()(
  devtools(
    persist(
      (set) => ({
        // Project State
        currentProject: null,
        recentProjects: [],
        apiKey: null,

        // Editor State
        openFiles: [],
        activeFile: null,
        unsavedFiles: new Set(),

        // AI State
        mode: 'chat',
        isProcessing: false,
        messages: [],

        // Actions
        initialize: () => {
          // Initialize app state
          const savedApiKey = localStorage.getItem('slicecode_api_key');
          if (savedApiKey) {
            set({ apiKey: savedApiKey });
          }
        },

        openProject: (projectPath: string) => {
          set((state) => {
            const recentProjects = [
              projectPath,
              ...state.recentProjects.filter((p) => p !== projectPath),
            ].slice(0, 10);
            return { currentProject: projectPath, recentProjects };
          });
        },

        setApiKey: (key: string) => {
          localStorage.setItem('slicecode_api_key', key);
          set({ apiKey: key });
        },

        openFile: (filePath: string) => {
          set((state) => {
            if (!state.openFiles.includes(filePath)) {
              return {
                openFiles: [...state.openFiles, filePath],
                activeFile: filePath,
              };
            }
            return { activeFile: filePath };
          });
        },

        closeFile: (filePath: string) => {
          set((state) => {
            const openFiles = state.openFiles.filter((f) => f !== filePath);
            const unsavedFiles = new Set(state.unsavedFiles);
            unsavedFiles.delete(filePath);

            let activeFile = state.activeFile;
            if (activeFile === filePath) {
              activeFile = openFiles.length > 0 ? openFiles[openFiles.length - 1] : null;
            }

            return { openFiles, activeFile, unsavedFiles };
          });
        },

        setActiveFile: (filePath: string | null) => {
          set({ activeFile: filePath });
        },

        setAIMode: (mode: 'chat' | 'plan' | 'agent') => {
          set({ mode });
        },

        setIsProcessing: (value: boolean) => {
          set({ isProcessing: value });
        },

        addMessage: (role: 'user' | 'assistant', content: string) => {
          set((state) => ({
            messages: [...state.messages, { role, content }],
          }));
        },
      }),
      {
        name: 'slicecode-store',
        partialize: (state) => ({
          recentProjects: state.recentProjects,
          apiKey: state.apiKey,
        }),
      }
    )
  )
);
