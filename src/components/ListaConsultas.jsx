import { IconCalendar, IconX } from "./Icons.jsx";

export default function ListaConsultas({ lista, pacientes, mostrarPaciente, cancelar }) {
  if (lista.length === 0) return <p className="mut vazio">Nenhuma consulta.</p>;

  return lista.map((c) => {
    const paciente = pacientes.find((p) => p.id === c.pacienteId);
    return (
      <div className="card item" key={c.id}>
        <div className="item-main">
          <span className="ico-bubble"><IconCalendar size={22} /></span>
          <div>
            <strong>{c.data.split("-").reverse().join("/")} às {c.hora}</strong> · {c.tipo}
            {mostrarPaciente && <div className="mut">{paciente ? paciente.nome : "Paciente removido"}</div>}
          </div>
        </div>
        <div className="item-acoes">
          <span className={"tag " + (c.status === "cancelada" ? "c" : "agendada")}>{c.status}</span>
          {c.status === "agendada" && (
            <button className="d" onClick={() => cancelar(c.id)}><IconX size={16} /> Cancelar</button>
          )}
        </div>
      </div>
    );
  });
}
