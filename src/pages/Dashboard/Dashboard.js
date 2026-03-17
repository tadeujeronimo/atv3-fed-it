// Dashboard.js
// Página protegida que lista usuários vindos de uma API pública
// e mostra informações do usuário autenticado via AuthContext.

import { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../context/AuthContext";
import "./Dashboard.css";

function Dashboard(){

  // Lista de usuários carregada da API pública (placeholder)
  const [usuarios, setUsuarios] = useState([]);

  // Recupera o nome do usuário autenticado e a função de logout
  const {usuario, logout} = useContext(AuthContext);

  // Efeito que carrega os dados ao montar o componente (array vazio como dependência)
  useEffect(()=>{

    // Exemplo simples de fetch; em produção trate erros e loading
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res=>res.json())
      .then(data=>setUsuarios(data));

  },[]);

  return(

    <div className="dashboard">

      <div className="dashboard-header">
        <h1>Dashboard</h1>
        {/* Mostra o nome do usuário atualmente autenticado */}
        <p>Bem vindo, {usuario}</p>
        {/* Botão que dispara o logout via contexto */}
        <button onClick={logout}>Sair</button>
      </div>

      <h2>Usuários da API</h2>

      {/* Renderiza os usuários retornados pela API */}
      {usuarios.map(user=>(
        <div key={user.id} className="user-card">
          {user.name}
        </div>
      ))}

    </div>

  )
}

export default Dashboard;