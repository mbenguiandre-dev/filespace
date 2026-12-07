import { useMemo, useState } from "react";
import Sidebar from "../components/siderbar";
import Header from "../components/header";
import FileCard from "../components/filecard";

// 1. Tipo do ficheiro - isto é o que faltava para ser TSX
type FileItem = {
  id: string | number;
  name: string;
  size: string;
  date: string;
  type: string;
  preview?: string | null;
};

const initialFiles: FileItem[] = [
  {
    id: 1,
    name: "Ferias_Praia.jpg",
    size: "2.1 MB",
    date: "12 out 2024",
    type: "Imagem",
    preview: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=600",
  },
  {
    id: 2,
    name: "Video_Reuniao.mp4",
    size: "45.3 MB",
    date: "10 out 2024",
    type: "Vídeo",
    preview: "https://images.unsplash.com/photo-1517502884422-41eaead166d4?w=600",
  },
  {
    id: 3,
    name: "Relatorio_Q3.pdf",
    size: "1.8 MB",
    date: "09 out 2024",
    type: "Documento",
  },
  {
    id: 4,
    name: "Projeto_Design.png",
    size: "3.4 MB",
    date: "08 out 2024",
    type: "Imagem",
    preview: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600",
  },
  {
    id: 5,
    name: "Foto_Perfil.png",
    size: "1.2 MB",
    date: "07 out 2024",
    type: "Imagem",
    preview: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600",
  },
  {
    id: 6,
    name: "Apresentacao.pptx",
    size: "5.6 MB",
    date: "05 out 2024",
    type: "Documento",
  },
];

function Dashboard() {
  const [files, setFiles] = useState<FileItem[]>(initialFiles);
  const [search, setSearch] = useState<string>("");
  const [activeFilter, setActiveFilter] = useState<string>("Todos");
  const [sort, setSort] = useState<string>("Recentes");

  // 2. Aqui o 'e' agora tem tipo - era este o erro principal
  function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const selectedFiles = Array.from(e.target.files || []);

    const newFiles: FileItem[] = selectedFiles.map((file) => {
      let type = "Documento";

      if (file.type.startsWith("image/")) type = "Imagem";
      else if (file.type.startsWith("video/")) type = "Vídeo";

      return {
        id: crypto.randomUUID(),
        name: file.name,
        size: `${(file.size / (1024 * 1024)).toFixed(2)} MB`,
        date: "Agora",
        type,
        preview: file.type.startsWith("image/")
          ? URL.createObjectURL(file)
          : null,
      };
    });

    setFiles((prev) => [...newFiles, ...prev]);
    e.target.value = "";
  }

  const filteredFiles = useMemo(() => {
    let result = files.filter((file) => {
      const matchesSearch = file.name
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchesCategory =
        activeFilter === "Todos" || file.type === activeFilter;

      return matchesSearch && matchesCategory;
    });

    if (sort === "Nome") {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    if (sort === "Tamanho") {
      result = [...result].sort((a, b) =>
        parseFloat(b.size) - parseFloat(a.size)
      );
    }

    return result;
  }, [files, search, activeFilter, sort]);

  return (
    <main className="min-h-screen bg-[#0c0d12] p-5">
      <div className="max-w-[1600px] mx-auto flex gap-8">
        <div className="hidden lg:block">
          <Sidebar
            active={activeFilter}
            onFilter={setActiveFilter}
          />
        </div>

        <section className="flex-1 min-w-0 space-y-8">
          <Header
            search={search}
            setSearch={setSearch}
            onUpload={handleUpload}
          />

          <div className="flex flex-wrap items-center gap-3 bg-[#191a20] p-2 rounded-xl">
            {["Recentes", "Nome", "Tamanho"].map((item) => (
              <button
                key={item}
                onClick={() => setSort(item)}
                className={`px-5 py-3 rounded-lg font-semibold transition ${
                  sort === item
                    ? "bg-blue-600 text-white"
                    : "bg-[#303136] text-gray-300 hover:bg-gray-700"
                }`}
              >
                {item}
              </button>
            ))}
          </div>

          <div className="flex justify-between items-center">
            <h2 className="text-xl font-semibold">
              {activeFilter === "Todos" ? "Todos os ficheiros" : activeFilter}
            </h2>

            <span className="text-gray-400 text-sm">
              {filteredFiles.length} ficheiros
            </span>
          </div>

          {filteredFiles.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-5">
              {filteredFiles.map((file) => (
                <FileCard key={file.id} file={file} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-gray-400">
              Nenhum ficheiro encontrado.
            </div>
          )}
        </section>
      </div>
    </main>
  );
}

export default Dashboard;