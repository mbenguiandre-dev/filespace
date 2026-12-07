import {
  Cloud, Folder, Image, Video, FileText,
  Trash2, Settings, LogOut
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useNavigate } from "react-router-dom";

// 1. Tipo das props - diz o que o Sidebar recebe do Dashboard
type SidebarProps = {
  active: string;
  onFilter: (value: string) => void;
};

function Sidebar({ active, onFilter }: SidebarProps) {
  const navigate = useNavigate();

  const menu: { name: string; icon: LucideIcon; value: string }[] = [
    { name: "Todos Ficheiros", icon: Folder, value: "Todos" },
    { name: "Imagens", icon: Image, value: "Imagem" },
    { name: "Vídeos", icon: Video, value: "Vídeo" },
    { name: "Documentos", icon: FileText, value: "Documento" },
    { name: "Lixeira", icon: Trash2, value: "Lixeira" },
  ];

  return (
    <aside className="w-64 shrink-0 bg-[#101116] border border-gray-800 rounded-2xl p-5 flex flex-col min-h-[calc(100vh-40px)]">

      <div className="flex items-center gap-3 justify-center py-6 mb-8">
        <Cloud size={43} className="text-blue-500" />
        <h1 className="text-2xl font-bold leading-6">
          Minha<br />Nuvem
        </h1>
      </div>

      <nav className="space-y-3">
        {menu.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.value}
              onClick={() => onFilter(item.value)}
              className={`w-full flex items-center gap-4 px-4 py-4 rounded-lg text-left transition ${
                active === item.value
                  ? "bg-blue-950 text-white border-l-4 border-blue-500"
                  : "text-gray-400 hover:bg-gray-800"
              }`}
            >
              <Icon size={22} />
              <span className="font-medium">{item.name}</span>
            </button>
          );
        })}
      </nav>

      <div className="mt-auto">

        <div className="bg-[#202126] rounded-xl p-4 mb-6">
          <div className="flex gap-2 items-center text-blue-400 mb-4">
            <Cloud size={22} />
            <span className="text-sm">Armazenamento</span>
          </div>

          <div className="h-2 bg-gray-700 rounded-full overflow-hidden">
            <div className="w-[30%] h-full bg-blue-500 rounded-full" />
          </div>

          <p className="text-center text-sm font-semibold mt-3">
            4.5 GB de 15 GB
          </p>
          <p className="text-center text-xs text-gray-400 mt-1">
            30% utilizado
          </p>
        </div>

        <button className="flex items-center gap-3 text-gray-400 hover:text-white mb-5">
          <Settings size={20} /> Definições
        </button>

        <button
          onClick={() => navigate("/")}
          className="flex items-center gap-3 text-gray-400 hover:text-white"
        >
          <LogOut size={20} /> Sair
        </button>

      </div>
    </aside>
  );
}

export default Sidebar;