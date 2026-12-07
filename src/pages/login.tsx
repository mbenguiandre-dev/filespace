import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Cloud, Mail, Lock } from "lucide-react";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  // Aqui o 'e' agora tem tipo - era este o erro
  function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!email || !password) return;

    // Navegação temporária para testar o Front-end.
    navigate("/dashboard");
  }

  return (
    <main className="min-h-screen bg-[#0c0d12] flex items-center justify-center p-5">

      <div className="w-full max-w-md bg-[#191a20] border border-gray-800 rounded-2xl p-8 shadow-2xl">

        <div className="flex justify-center items-center gap-2 mb-8">
          <Cloud size={45} className="text-blue-500" />
          <h1 className="text-3xl font-bold">
            Minha <span className="text-blue-500">Nuvem</span>
          </h1>
        </div>

        <h2 className="text-2xl font-bold mb-2 text-center">
          Bem-vindo de volta!
        </h2>

        <p className="text-gray-400 text-center mb-8">
          Entre na sua conta para aceder aos seus ficheiros.
        </p>

        <form onSubmit={handleLogin} className="space-y-5">

          <div>
            <label className="text-sm text-gray-300">E-mail</label>
            <div className="flex items-center gap-3 bg-[#101116] border border-gray-700 rounded-lg px-4 mt-2">
              <Mail size={19} className="text-gray-400" />
              <input
                type="email"
                placeholder="seuemail@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-transparent py-3 outline-none text-white"
                required
              />
            </div>
          </div>

          <div>
            <label className="text-sm text-gray-300">Palavra-passe</label>
            <div className="flex items-center gap-3 bg-[#101116] border border-gray-700 rounded-lg px-4 mt-2">
              <Lock size={19} className="text-gray-400" />
              <input
                type="password"
                placeholder="A sua palavra-passe"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-transparent py-3 outline-none text-white"
                required
              />
            </div>
          </div>

          <div className="text-center">
            <a href="#" className="text-blue-400 text-sm ">
              Esqueceu a palavra-passe?
            </a>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 py-3 rounded-lg font-semibold transition"
          >
            Entrar na plataforma
          </button>

        </form>

        <p className="text-center text-gray-400 mt-7">
          Ainda não tens conta?
          <Link to="/cadastro" className="text-blue-400 ml-1">
            Criar conta
          </Link>
        </p>

      </div>
    </main>
  );
}

export default Login;