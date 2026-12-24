import { Link, useNavigate } from "react-router-dom";
import { Cloud, User, Mail, Lock } from "lucide-react";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { registerUser } from "../services/authService";

// 1. ZOD - As regras
const cadastroSchema = z.object({
  name: z.string().min(3, "Nome muito curto"),
  email: z.string().email("Email inválido"),
  password: z.string().min(6, "Palavra-passe tem que ter 6 letras"),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "As palavras-passe não coincidem!",
  path: ["confirmPassword"],
});

type FormData = z.infer<typeof cadastroSchema>;

function Cadastro() {
  const navigate = useNavigate();

  // 2. React Hook Form
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(cadastroSchema),
  });

  // 3. Enviar dados para o backend
  async function handleRegister(data: FormData) {
    try {
      const response = await registerUser({
        name: data.name,
        email: data.email,
        password: data.password,
      });

      console.log("Cadastro realizado:", response);

      navigate("/");
    } catch (error) {
      console.error("Erro ao cadastrar:", error);
    }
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

        <h2 className="text-2xl font-bold text-center mb-2">Criar uma conta</h2>

        <p className="text-gray-400 text-center mb-7">
          Comece a guardar os seus ficheiros com segurança.
        </p>

        <form onSubmit={handleSubmit(handleRegister)} className="space-y-4">

          {[
            { name: "name", label: "Nome completo", placeholder: "Seu nome", icon: User, type: "text" },
            { name: "email", label: "E-mail", placeholder: "seuemail@gmail.com", icon: Mail, type: "email" },
            { name: "password", label: "Palavra-passe", placeholder: "Criar palavra-passe", icon: Lock, type: "password" },
            { name: "confirmPassword", label: "Confirmar palavra-passe", placeholder: "Repetir palavra-passe", icon: Lock, type: "password" },
          ].map((field) => {
            const Icon = field.icon;
            const fieldName = field.name as keyof FormData;

            return (
              <div key={field.name}>
                <label className="text-sm text-gray-300">{field.label}</label>

                <div className="flex items-center gap-3 bg-[#101116] border border-gray-700 rounded-lg px-4 mt-2">
                  <Icon size={18} className="text-gray-400" />

                  <input
                    type={field.type}
                    placeholder={field.placeholder}
                    {...register(fieldName)}
                    className="w-full bg-transparent py-3 outline-none text-white"
                  />
                </div>

                {errors[fieldName] && (
                  <p className="text-red-400 text-sm mt-1">
                    {errors[fieldName]?.message}
                  </p>
                )}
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
          <Link to="/" className="text-blue-400 ml-1">Entrar</Link>
        </p>

      </div>
    </main>
  );
}

export default Cadastro;