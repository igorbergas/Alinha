import { useNavigate, useLocation } from "react-router-dom";
import Logo from "./Logo.jsx";
import { IconLogin, IconLogout } from "./Icons.jsx";

export default function Header({ usuario, sair }) {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const cls = (rota) => "nl" + (pathname === rota ? " ativo" : "");
  return (
    <header>
      <Logo onClick={() => navigate("/")} />
      <nav>
        <button className={cls("/")} onClick={() => navigate("/")}>Início</button>
        {usuario && usuario.perfil === "paciente" && (
          <>
            <button className={cls("/agendar")} onClick={() => navigate("/agendar")}>Agendar</button>
            <button className={cls("/minhas")} onClick={() => navigate("/minhas")}>Minhas consultas</button>
          </>
        )}
        {usuario && usuario.perfil === "admin" && (
          <button className={cls("/admin")} onClick={() => navigate("/admin")}>Painel admin</button>
        )}
        {usuario ? (
          <button className="a" onClick={sair}><IconLogout size={17} /> Sair ({usuario.nome.split(" ")[0]})</button>
        ) : (
          <button className="p" onClick={() => navigate("/login")}><IconLogin size={17} /> Entrar</button>
        )}
      </nav>
    </header>
  );
}
