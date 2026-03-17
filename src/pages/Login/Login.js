// Login.js
// Página de login simples: armazena o nome no contexto e redireciona
// para o Dashboard. Em aplicativos reais, a autenticação envolveria
// chamada a uma API e armazenamento seguro de tokens.

import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { AuthContext } from "../../context/AuthContext";
import "./Login.css";

function Login(){

  // Nome digitado pelo usuário no campo de input
  const [nome, setNome] = useState("");

  // Recupera a função de login do contexto
  const {login} = useContext(AuthContext);
  const navigate = useNavigate();

  // Ao submeter, chamamos login(nome) e navegamos para o dashboard
  function handleLogin(){
    // Para maior robustez, validar `nome` antes de logar
    login(nome);
    navigate("/dashboard");
  }

  return(

    <div className="login-container">

      <h1>Login</h1>

      {/* Campo controlado que atualiza `nome` */}
      <input
        placeholder="Digite seu nome"
        value={nome}
        onChange={(e)=>setNome(e.target.value)}
      />

      {/* Botão que dispara o login */}
      <button onClick={handleLogin}>
        Entrar
      </button>

    </div>

  )
}

export default Login;