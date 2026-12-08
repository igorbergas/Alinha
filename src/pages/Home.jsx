import { useNavigate } from "react-router-dom";
import { IconCalendar, IconArrow } from "../components/Icons.jsx";
import colunaAtendimento from "../assets/coluna-atendimento.png";

export default function Home({ usuario }) {
  const navigate = useNavigate();
  return (
    <main className="home-main">
      <section className="hero">
        <div>
          <h1>Sua coluna, bem alinhada.</h1>
          <p>A Alinha é uma clínica de quiropraxia com agendamento online: sem WhatsApp, sem conflito de horários.</p>
          <button className="p big" onClick={() => navigate(usuario ? "/agendar" : "/login")}>
            <IconCalendar size={18} /> Agendar consulta <IconArrow size={18} />
          </button>
        </div>
        <div className="hero-art"><img className="hero-photo" src={colunaAtendimento} alt="Profissional realizando atendimento quiroprático com destaque para a coluna vertebral" /></div>
      </section>

    </main>
  );
}
