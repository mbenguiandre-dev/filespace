import { Link, useNavigate } from "react-router-dom";
import { Cloud, Mail, Lock } from "lucide-react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";

// 1. ZOD - As regras do login
const loginSchema = z.object({
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Palavra-passe tem que ter 6 letras"),
});

type LoginData = z.infer<typeof loginSchema>;

function Login() {
  const navigate = useNavigate();

  // 2. HOOK FORM - Liga o Zod
  const { register, handleSubmit, formState: { errors } } = useForm<LoginData>({
    resolver: zodResolver(loginSchema),
  });

  // 3. Se passar, vem para aqui
  function handleLogin(data: LoginData) {
    console.log(data);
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

        <h2 className="text-2xl font-bold mb-2 text-center">Bem-vindo de volta!</h2>
        <p className="text-gray-400 text-center mb-8">
          Entre na sua conta para aceder aos seus ficheiros.
        </p>

        <form onSubmit={handleSubmit(handleLogin)} className="space-y-5">

          <div>
            <label className="text-sm text-gray-300">E-mail</label>
            <div className="flex items-center gap-3 bg-[#101116] border border-gray-700 rounded-lg px-4 mt-2">
              <Mail size={19} className="text-gray-400" />
              <input
                type="email"
                placeholder="seuemail@gmail.com"
                {...register("email")}
                className="w-full bg-transparent py-3 outline-none text-white"
              />
            </div>
            {errors.email && <p className="text-red-400 text-sm mt-1">{errors.email.message}</p>}
          </div>

          <div>
            <label className="text-sm text-gray-300">Palavra-passe</label>
            <div className="flex items-center gap-3 bg-[#101116] border border-gray-700 rounded-lg px-4 mt-2">
              <Lock size={19} className="text-gray-400" />
              <input
                type="password"
                placeholder="A sua palavra-passe"
                {...register("password")}
                className="w-full bg-transparent py-3 outline-none text-white"
              />
            </div>
            {errors.password && <p className="text-red-400 text-sm mt-1">{errors.password.message}</p>}
          </div>

          <div className="text-center">
            <a href="#" className="text-blue-400 text-sm">Esqueceu a palavra-passe?</a>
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
          <Link to="/cadastro" className="text-blue-400 ml-1">Criar conta</Link>
        </p>

      </div>
    </main>
  );
}

export default Login;