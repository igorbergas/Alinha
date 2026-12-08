import { useState } from "react";
import { Routes, Route, Navigate, useNavigate } from "react-router-dom";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import Login from "./pages/Login.jsx";
import Agendar from "./pages/Agendar.jsx";
import Minhas from "./pages/Minhas.jsx";
import Admin from "./pages/Admin.jsx";
import { pacientesIniciais } from "./data/pacientes.js";
import { consultasIniciais } from "./data/consultas.js";

export default function App() {
  const navigate = useNavigate();
  const [usuario, setUsuario] = useState(null);
  const [pacientes, setPacientes] = useState(pacientesIniciais);
  const [consultas, setConsultas] = useState(consultasIniciais);

  function entrar(u) {
    setUsuario(u);
    navigate(u.perfil === "admin" ? "/admin" : "/agendar");
  }

  function sair() {
    setUsuario(null);
    navigate("/");
  }

  function cancelar(id) {
    setConsultas(consultas.map((c) => (c.id === id ? { ...c, status: "cancelada" } : c)));
  }

  const ehPaciente = usuario && usuario.perfil === "paciente";
  const ehAdmin = usuario && usuario.perfil === "admin";

  return (
    <>
      <Header usuario={usuario} sair={sair} />
      <Routes>
        <Route path="/" element={<Home usuario={usuario} />} />
        <Route path="/login" element={<Login pacientes={pacientes} setPacientes={setPacientes} entrar={entrar} />} />
        <Route path="/agendar" element={ehPaciente ? <Agendar usuario={usuario} consultas={consultas} setConsultas={setConsultas} /> : <Navigate to="/login" />} />
        <Route path="/minhas" element={ehPaciente ? <Minhas usuario={usuario} consultas={consultas} pacientes={pacientes} cancelar={cancelar} /> : <Navigate to="/login" />} />
        <Route path="/admin" element={ehAdmin ? <Admin pacientes={pacientes} setPacientes={setPacientes} consultas={consultas} cancelar={cancelar} /> : <Navigate to="/login" />} />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </>
  );
}
