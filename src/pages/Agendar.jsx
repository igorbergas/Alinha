import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { HORARIOS, TIPOS } from "../data/consultas.js";
import { IconCalendar, IconCheckCircle, IconServico } from "../components/Icons.jsx";

const DESCRICOES = {
  "Avaliação": "Análise completa da sua coluna.",
  "Ajuste": "Tratamento para alívio de dores.",
  "Retorno": "Continuidade do tratamento.",
};

export default function Agendar({ usuario, consultas, setConsultas }) {
  const navigate = useNavigate();
  const [data, setData] = useState("");
  const [hora, setHora] = useState("");
  const [tipo, setTipo] = useState(TIPOS[0]);

  const hoje = new Date().toISOString().slice(0, 10);
  const ocupados = consultas
    .filter((c) => c.data === data && c.status === "agendada")
    .map((c) => c.hora);

  function confirmar() {
    const nova = { id: Date.now(), pacienteId: usuario.id, data, hora, tipo, status: "agendada" };
    setConsultas([...consultas, nova]);
    navigate("/minhas");
  }

  return (
    <main>
      <div className="agendar">
        <div className="agendar-intro">
          <span className="eyebrow">Agende seu atendimento</span>
          <h2>Escolha o serviço e reserve seu horário</h2>
          <span className="mut">É rápido, fácil e seguro.</span>
          <div className="bar" />
          <div className="card">
            <h3 className="card-title">Tipo de atendimento</h3>
            {TIPOS.map((t) => (
              <button key={t} className={"svc" + (tipo === t ? " sel" : "")} onClick={() => setTipo(t)}>
                <span className="ico-bubble"><IconServico tipo={t} size={22} /></span>
                <span>
                  <strong>{t}</strong>
                  <small>{DESCRICOES[t]}</small>
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className="card">
          <h3 className="card-title"><IconCalendar size={22} /> Dados do agendamento</h3>
          <label>Data</label>
          <input type="date" min={hoje} value={data} onChange={(e) => { setData(e.target.value); setHora(""); }} />
          {data && (
            <>
              <label>Horários</label>
              <div className="slots">
                {HORARIOS.map((h) => {
                  const ocupado = ocupados.includes(h);
                  return (
                    <button key={h} disabled={ocupado} className={ocupado ? "off" : hora === h ? "on" : ""} onClick={() => setHora(h)}>
                      {h}
                    </button>
                  );
                })}
              </div>
            </>
          )}
          <button className="p confirmar" disabled={!data || !hora} onClick={confirmar}>
            <IconCheckCircle size={18} /> Confirmar agendamento
          </button>
        </div>
      </div>
    </main>
  );
}
