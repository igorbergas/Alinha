import { useState } from "react";
import ListaConsultas from "../components/ListaConsultas.jsx";
import { IconUsers, IconCalendar, IconCheckCircle, IconX, IconEdit, IconTrash } from "../components/Icons.jsx";

const vazio = { nome: "", email: "", senha: "", tel: "", perfil: "paciente" };

export default function Admin({ pacientes, setPacientes, consultas, cancelar }) {
  const [aba, setAba] = useState("pacientes");
  const [form, setForm] = useState(vazio);
  const [editId, setEditId] = useState(null);

  const mudar = (campo) => (e) => setForm({ ...form, [campo]: e.target.value });

  function salvar() {
    if (!form.nome || !form.email || !form.senha) return;
    if (editId) {
      setPacientes(pacientes.map((p) => (p.id === editId ? { ...p, ...form } : p)));
    } else {
      setPacientes([...pacientes, { ...form, id: Date.now() }]);
    }
    limpar();
  }

  function limpar() {
    setForm(vazio);
    setEditId(null);
  }

  function editar(p) {
    setEditId(p.id);
    setForm(p);
  }

  function excluir(id) {
    setPacientes(pacientes.filter((p) => p.id !== id));
  }

  // Apenas para exibição nos cartões de resumo
  const agendadas = consultas.filter((c) => c.status === "agendada").length;
  const canceladas = consultas.filter((c) => c.status === "cancelada").length;

  return (
    <main className="dash">
      <aside className="side">
        <div className="side-tit">Painel</div>
        <button className={aba === "pacientes" ? "ativo" : ""} onClick={() => setAba("pacientes")}>
          <IconUsers size={19} /> Usuários ({pacientes.length})
        </button>
        <button className={aba === "consultas" ? "ativo" : ""} onClick={() => setAba("consultas")}>
          <IconCalendar size={19} /> Consultas ({consultas.length})
        </button>
      </aside>

      <section>
        <h2>Painel do administrador</h2>
        <div className="stats">
          <div className="card stat">
            <span className="ico-bubble"><IconCalendar size={22} /></span>
            <span>Total de consultas</span><strong>{consultas.length}</strong>
          </div>
          <div className="card stat ok">
            <span className="ico-bubble"><IconCheckCircle size={22} /></span>
            <span>Agendadas</span><strong>{agendadas}</strong>
          </div>
          <div className="card stat err">
            <span className="ico-bubble"><IconX size={22} /></span>
            <span>Canceladas</span><strong>{canceladas}</strong>
          </div>
          <div className="card stat">
            <span className="ico-bubble"><IconUsers size={22} /></span>
            <span>Usuários</span><strong>{pacientes.length}</strong>
          </div>
        </div>

        {aba === "pacientes" ? (
          <>
            <div className="card">
              <h3>{editId ? "Editar usuário" : "Novo usuário / administrador"}</h3>
              <div className="grid">
                <div><label>Nome</label><input value={form.nome} onChange={mudar("nome")} /></div>
                <div><label>E-mail</label><input value={form.email} onChange={mudar("email")} /></div>
                <div><label>Senha</label><input value={form.senha} onChange={mudar("senha")} /></div>
                <div><label>Telefone</label><input value={form.tel} onChange={mudar("tel")} /></div>
                <div>
                  <label>Perfil</label>
                  <select value={form.perfil} onChange={mudar("perfil")}>
                    <option value="paciente">Paciente</option>
                    <option value="admin">Administrador</option>
                  </select>
                </div>
              </div>
              <p style={{ marginBottom: 0 }} className="item-acoes">
                <button className="p" onClick={salvar}>{editId ? "Salvar" : "Cadastrar"}</button>
                {editId && <button onClick={limpar}>Cancelar</button>}
              </p>
            </div>
            {pacientes.map((p) => (
              <div className="card item" key={p.id}>
                <div className="item-main">
                  <span className="avatar">{p.nome.charAt(0).toUpperCase()}</span>
                  <div>
                    <strong>{p.nome}</strong> <span className="tag">{p.perfil}</span>
                    <div className="mut">{p.email} {p.tel && "· " + p.tel}</div>
                  </div>
                </div>
                <div className="item-acoes">
                  <button onClick={() => editar(p)}><IconEdit size={16} /> Editar</button>
                  <button className="d" onClick={() => excluir(p.id)}><IconTrash size={16} /> Excluir</button>
                </div>
              </div>
            ))}
          </>
        ) : (
          <ListaConsultas lista={consultas} pacientes={pacientes} mostrarPaciente cancelar={cancelar} />
        )}
      </section>
    </main>
  );
}
