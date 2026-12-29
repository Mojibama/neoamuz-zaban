/**
 * For models on the device. Types only: no runtime is installed, nothing is downloaded and the
 * app does not depend on any of this. Model files would live outside the APK.
 */
export type LocalModel = {
  id: string;
  sizeBytes: number;
  minMemoryMb: number;
  /** Must permit commercial use before a model is offered. */
  license: string;
  languages: string[];
};

export type LocalModelState = "unsupported" | "not-downloaded" | "downloading" | "ready";

export type LocalModelManager = {
  compatible(): Promise<LocalModel[]>;
  state(modelId: string): Promise<LocalModelState>;
  download(modelId: string, onProgress: (fraction: number) => void, signal?: AbortSignal): Promise<void>;
  remove(modelId: string): Promise<void>;
};
