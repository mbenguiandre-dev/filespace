import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Cloud, User, Mail, Lock } from "lucide-react";

// 1. Tipo do formulário - isto é o que faltava para ser TSX
type FormData = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
};

function  Cadastro() {
  const navigate = useNavigate();

  const [form, setForm] = useState<FormData>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  // 2. Aqui o 'e' agora tem tipo
  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  }

  // 3. Aqui o 'e' do formulário também tem tipo
  function handleRegister(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (form.password !== form.confirmPassword) {
      alert("As palavras-passe não coincidem!");
      return;
    }

    // Cadastro demonstrativo, sem ligação ao servidor.
    navigate("/");
  }

  return (
    <main className="min-h-screen bg-[#0c0d12] flex items-center justify-center p-5">

      <div className="w-full max-w-md bg-[#191a20] border border-gray-800 rounded-2xl p-8 shadow-2xl">

        <div className="flex justify-center items-center gap-2 mb-6">
          <Cloud size={42} className="text-blue-500" />
          <h1 className="text-3xl font-bold">
            Minha <span className="text-blue-500">Nuvem</span>
          </h1>
        </div>

        <h2 className="text-2xl font-bold text-center mb-2">
          Criar uma conta
        </h2>

        <p className="text-gray-400 text-center mb-7">
          Comece a guardar os seus ficheiros com segurança.
        </p>

        <form onSubmit={handleRegister} className="space-y-4">

          {[
            { name: "name", label: "Nome completo", placeholder: "Seu nome", icon: User, type: "text" },
            { name: "email", label: "E-mail", placeholder: "seuemail@gmail.com", icon: Mail, type: "email" },
            { name: "password", label: "Palavra-passe", placeholder: "Criar palavra-passe", icon: Lock, type: "password" },
            { name: "confirmPassword", label: "Confirmar palavra-passe", placeholder: "Repetir palavra-passe", icon: Lock, type: "password" },
          ].map((field) => {
            const Icon = field.icon;
            // Diz ao TSX que field.name é uma das chaves do formulário
            const fieldName = field.name as keyof FormData;

            return (
              <div key={field.name}>
                <label className="text-sm text-gray-300">
                  {field.label}
                </label>

                <div className="flex items-center gap-3 bg-[#101116] border border-gray-700 rounded-lg px-4 mt-2">
                  <Icon size={18} className="text-gray-400" />

                  <input
                    type={field.type}
                    name={field.name}
                    placeholder={field.placeholder}
                    value={form[fieldName]}
                    onChange={handleChange}
                    className="w-full bg-transparent py-3 outline-none text-white"
                    required
                  />
                </div>
              </div>
            );
          })}

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition"
          >
            Criar minha conta
          </button>

        </form>

        <p className="text-center text-gray-400 mt-6">
          Já tens uma conta?
          <Link to="/" className="text-blue-400 ml-1">
            Entrar
          </Link>
        </p>

      </div>
    </main>
  );
}

export default Cadastro;