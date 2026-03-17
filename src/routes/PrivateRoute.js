// PrivateRoute.js
// Componente de rota protegida: verifica se há um `usuario` no contexto.
// Se o usuário estiver autenticado, renderiza os filhos; caso contrário,
// redireciona para a página de login.

import { useContext } from "react";
import { Navigate } from "react-router-dom";
import { AuthContext } from "../context/AuthContext";

function PrivateRoute({children}){

  // Verifica presença de usuário no contexto (autenticação básica)
  const {usuario} = useContext(AuthContext);

  // Se houver usuário, renderiza o conteúdo protegido, senão navega para /login
  return usuario ? children : <Navigate to="/login"/>
}

export default PrivateRoute;