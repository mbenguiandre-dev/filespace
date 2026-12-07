import { MoreHorizontal, Image, FileText, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";

// 1. Tipo do ficheiro - tem de ser igual ao do Dashboard.tsx
type FileItem = {
  id: string | number;
  name: string;
  size: string;
  date: string;
  type: string;
  preview?: string | null;
};

// 2. Tipo das props - diz que o FileCard recebe um 'file'
type FileCardProps = {
  file: FileItem;
};

function FileCard({ file }: FileCardProps) {
  const icons: Record<string, LucideIcon> = {
    Imagem: Image,
    Vídeo: Video,
    Documento: FileText,
  };

  const Icon = icons[file.type] || FileText;

  return (
    <article className="bg-[#202126] border border-gray-700 rounded-2xl p-4 hover:border-blue-500 transition group">

      <div className="flex justify-end">
        <button className="text-gray-400 hover:text-white">
          <MoreHorizontal />
        </button>
      </div>

      <div className="h-36 flex items-center justify-center mb-4 overflow-hidden rounded-xl bg-[#15161b]">

        {file.preview ? (
          <img
            src={file.preview}
            alt={file.name}
            className="w-full h-full object-cover"
          />
        ) : (
          <Icon size={65} className="text-blue-500" />
        )}

      </div>

      <h3 className="font-semibold truncate">
        {file.name}
      </h3>

      <div className="flex items-center gap-2 text-sm text-gray-400 mt-2">
        <Icon size={17} className="text-blue-400" />
        <span>{file.size} · {file.date} · {file.type}</span>
      </div>

    </article>
  );
}

export default FileCard;