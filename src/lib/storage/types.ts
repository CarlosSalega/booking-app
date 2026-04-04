export interface UploadResult {
  url: string;
  key: string;
}

export interface StorageProvider {
  upload(file: File, path: string): Promise<UploadResult>;
  delete(key: string): Promise<void>;
}
