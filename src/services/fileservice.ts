import api from "./api";
import type {
  FileItem,
  FileResponse,
  FileDownloadResponse,
} from "../types/file";

// Listar ficheiros
export const getFiles = async (): Promise<FileResponse> => {
  const response = await api.get<FileResponse>("/api/files");

  return response.data;
};

// Consultar um ficheiro pelo ID
export const getFileById = async (id: string): Promise<FileItem> => {
  const response = await api.get<FileItem>(`/api/files/${id}`);

  return response.data;
};

// Eliminar um ficheiro
export const deleteFile = async (id: string): Promise<void> => {
  await api.delete(`/api/files/${id}`);
};

// Obter URL para descarregar um ficheiro
export const getFileDownloadUrl = async (
  id: string,
): Promise<FileDownloadResponse> => {
  const response = await api.get<FileDownloadResponse>(
    `/api/files/${id}/download-url`,
  );

  return response.data;
};

// Enviar ficheiro para o backend
export const uploadFile = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);

  const response = await api.post("/api/files", formData);

  return response.data;
};