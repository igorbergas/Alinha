import ListaConsultas from "../components/ListaConsultas.jsx";

export default function Minhas({ usuario, consultas, pacientes, cancelar }) {
  const minhas = consultas.filter((c) => c.pacienteId === usuario.id);
  return (
    <main>
      <h2>Minhas consultas</h2>
      <ListaConsultas lista={minhas} pacientes={pacientes} cancelar={cancelar} />
    </main>
  );
}
