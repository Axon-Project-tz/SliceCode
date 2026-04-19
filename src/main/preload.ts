import { contextBridge, ipcRenderer, IpcRendererEvent } from 'electron';

// Expose protected methods that allow the renderer process to use
// the ipcRenderer without exposing the entire object
const api = {
  dialog: {
    openFile: () => ipcRenderer.invoke('dialog:openFile'),
    openFolder: () => ipcRenderer.invoke('dialog:openFolder'),
  },
  file: {
    save: (filePath: string, content: string) =>
      ipcRenderer.invoke('file:save', filePath, content),
  },
  on: (channel: string, callback: (_event: IpcRendererEvent, ...args: unknown[]) => void) => {
    // Restrict event names to prevent access to arbitrary ipc messages
    const validChannels = [
      'project:opened',
      'file:changed',
      'ai:response',
      'ai:thinking',
      'approval:requested',
    ];
    if (validChannels.includes(channel)) {
      ipcRenderer.on(channel, callback);
    }
  },
  once: (channel: string, callback: (_event: IpcRendererEvent, ...args: unknown[]) => void) => {
    const validChannels = [
      'project:opened',
      'file:changed',
      'ai:response',
      'ai:thinking',
      'approval:requested',
    ];
    if (validChannels.includes(channel)) {
      ipcRenderer.once(channel, callback);
    }
  },
  removeListener: (channel: string, callback: (...args: unknown[]) => void) => {
    ipcRenderer.removeListener(channel, callback);
  },
};

contextBridge.exposeInMainWorld('electron', api);

declare global {
  interface Window {
    electron: typeof api;
  }
}
