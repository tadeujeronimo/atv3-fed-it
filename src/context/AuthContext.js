// AuthContext.js
// Contexto simples para controlar autenticação no app.
// Expondo `usuario`, `login(nome)` e `logout()` através do provider.

import { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }){

  // Estado que guarda o nome do usuário autenticado (ou null se não houver).
  const [usuario, setUsuario] = useState(null);

  // Realiza o login definindo o nome do usuário. Em apps reais isso
  // precisaria validar via API e armazenar token com segurança.
  function login(nome){
    setUsuario(nome);
  }

  // Realiza logout removendo o usuário do estado.
  function logout(){
    setUsuario(null);
  }

  return(
    <AuthContext.Provider value={{usuario, login, logout}}>
      {children}
    </AuthContext.Provider>
  )
}