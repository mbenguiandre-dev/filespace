import { Search, Upload, Bell, SlidersHorizontal } from "lucide-react";

// 1. Tipo das props - diz o que o Header recebe do Dashboard
type HeaderProps = {
  search: string;
  setSearch: (value: string) => void;
  onUpload: (e: React.ChangeEvent<HTMLInputElement>) => void;
};

function Header({ search, setSearch, onUpload }: HeaderProps) {
  return (
    <header className="flex flex-wrap items-center justify-between gap-5">

      <div>
        <h2 className="text-3xl font-bold">Todos Ficheiros</h2>
        <p className="text-gray-400 mt-1">Os seus ficheiros na nuvem</p>
      </div>

      <div className="flex flex-wrap items-center gap-3">

        <div className="flex items-center gap-3 bg-[#202126] border border-gray-700 rounded-xl px-4 py-3">
          <Search size={20} className="text-gray-400" />

          <input
            type="search"
            placeholder="Pesquisar em Minha Nuvem..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="bg-transparent outline-none w-48 md:w-64 text-sm"
          />
        </div>

        <label className="bg-blue-600 hover:bg-blue-700 px-5 py-3 rounded-xl cursor-pointer flex items-center gap-2 font-semibold transition">
          <Upload size={20} />
          Upload
          <input
            type="file"
            multiple
            className="hidden"
            onChange={onUpload}
          />
        </label>

        <button className="text-gray-300 hover:text-white p-2">
          <Bell size={23} />
        </button>

        <button className="text-gray-300 hover:text-white p-2">
          <SlidersHorizontal size={23} />
        </button>

        <div className="  size-1.5 text-white w-14 h-14 rounded-full bg-blue-600 flex items-center justify-center font-bold">
          Mbengui
        </div>

      </div>
    </header>
  );
}

export default Header;