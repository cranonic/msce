// types/modules/window/previewer.d.ts

declare module '@mscode/api' {

  export interface PreviewerProps {
    tabId: string;
    filePath: string;
  }

  export interface RegisterPreviewerOptions {
    /** Unique id (auto-prefixed with extension id when no dot) */
    id: string;
    name: string;
    /** e.g. ['.mp3', '.mp4', '.webm'] */
    extensions: string[];
    /** React component */
    component: any;
    /** Higher wins. Default 50. */
    priority?: number;
  }

  export interface PreviewerInfo {
    id: string;
    name: string;
    extensions: string[];
    priority: number;
    extensionId?: string;
  }

  export namespace window {
    /**
     * Register a file previewer from an extension (media, PDF, zip, SQL…).
     * Prefer this over shipping heavy viewers inside the core IDE binary.
     *
     * @example
     * context.subscriptions.push(
     *   window.registerPreviewer({
     *     id: 'vlc',
     *     name: 'VLC Player',
     *     extensions: ['.mp3', '.wav', '.mp4'],
     *     component: MediaPlayerTab,
     *     priority: 50,
     *   })
     * );
     */
    export function registerPreviewer(options: RegisterPreviewerOptions): Disposable;

    /** Debug / settings: currently registered previewers */
    export function listPreviewers(): ReadonlyArray<PreviewerInfo>;
  }
}
