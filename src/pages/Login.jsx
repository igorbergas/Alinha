import { useState } from "react";
import { IconUser, IconLogin } from "../components/Icons.jsx";

export default function Login({ pacientes, setPacientes, entrar }) {
  const [modo, setModo] = useState("login");
  const [form, setForm] = useState({ nome: "", email: "", senha: "", tel: "" });
  const [erro, setErro] = useState("");

  const mudar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

  function enviar() {
    setErro("");
    if (modo === "login") {
      const usuario = pacientes.find((p) => p.email === form.email && p.senha === form.senha);
      if (!usuario) return setErro("E-mail ou senha incorretos.");
      entrar(usuario);
    } else {
      if (!form.nome || !form.email || !form.senha) return setErro("Preencha nome, e-mail e senha.");
      if (pacientes.find((p) => p.email === form.email)) return setErro("E-mail já cadastrado.");
      const novo = { id: Date.now(), ...form, perfil: "paciente" };
      setPacientes([...pacientes, novo]);
      entrar(novo);
    }
  }

  return (
    <main>
      <div className="card auth">
        <div className="auth-top">
          <span className="ico-bubble"><IconUser size={26} /></span>
          <h2>{modo === "login" ? "Bem-vindo de volta" : "Crie sua conta"}</h2>
          <span className="mut">{modo === "login" ? "Entre para agendar seu atendimento." : "É rápido, fácil e seguro."}</span>
        </div>
        <div className="tabs">
          <button className={modo === "login" ? "p" : ""} onClick={() => setModo("login")}>Entrar</button>
          <button className={modo === "cad" ? "p" : ""} onClick={() => setModo("cad")}>Cadastrar</button>
        </div>
        {modo === "cad" && (
          <>
            <label>Nome</label>
            <input value={form.nome} onChange={mudar("nome")} placeholder="Digite seu nome..." />
            <label>Telefone</label>
            <input value={form.tel} onChange={mudar("tel")} placeholder="(00) 00000-0000" />
          </>
        )}
        <label>E-mail</label>
        <input value={form.email} onChange={mudar("email")} placeholder="voce@email.com" />
        <label>Senha</label>
        <input type="password" value={form.senha} onChange={mudar("senha")} />
        {erro && <p className="er">{erro}</p>}
        <button className="p full" onClick={enviar}>
          <IconLogin size={18} /> {modo === "login" ? "Entrar" : "Criar conta"}
        </button>
        <p className="mut" style={{ fontSize: 13, marginBottom: 0 }}>Teste: ana@email.com / 123 · admin@alinha.com / admin123</p>
      </div>
    </main>
  );
}
