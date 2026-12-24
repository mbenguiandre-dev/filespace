
export type FileItem = {
  id: string;
  name: string;
  contentType: string;
  category: "IMAGE" | "VIDEO" | "DOCUMENT";
  sizeBytes: number;
  checksumSha256: string;
  createdAt: string;
};

export type FileResponse = {
  items: FileItem[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
};
export type FileDownloadResponse = {
  url: string;
  expiresAt: string;
};
