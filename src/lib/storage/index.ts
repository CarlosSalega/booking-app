import type { StorageProvider } from "./types";

const mockStorageProvider: StorageProvider = {
  async upload(file: File, path: string) {
    const key = `${path}/${Date.now()}-${file.name}`;
    return {
      url: `/uploads/${key}`,
      key,
    };
  },

  async delete(_key: string) {},
};

export function getStorageProvider(): StorageProvider {
  const provider = process.env.STORAGE_PROVIDER ?? "mock";

  switch (provider) {
    case "vercel-blob":
      return mockStorageProvider;
    case "cloudinary":
      return mockStorageProvider;
    default:
      return mockStorageProvider;
  }
}

export type { StorageProvider, UploadResult } from "./types";
