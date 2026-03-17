// App.js
// Componente raiz da aplicação. Aqui configuramos o provedor de autenticação
// e as rotas da aplicação usando react-router-dom.

import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login/Login";
import Dashboard from "./pages/Dashboard/Dashboard";

import PrivateRoute from "./routes/PrivateRoute";

import { AuthProvider } from "./context/AuthContext";

import "./App.css";

function App(){

  // O AuthProvider disponibiliza o contexto de autenticação (`AuthContext`)
  // para toda a árvore de componentes. Em seguida configuramos o Router e
  // declaramos as rotas públicas e privadas da aplicação.
  return(

    <AuthProvider>

      <BrowserRouter>

        <Routes>

          {/* Rota pública: página de login */}
          <Route path="/login" element={<Login/>}/>

          {/*
            Rota privada: encapsulamos o componente `Dashboard` dentro de
            `PrivateRoute`, que verifica se o usuário está autenticado.
          */}
          <Route
            path="/dashboard"
            element={
              <PrivateRoute>
                <Dashboard/>
              </PrivateRoute>
            }
          />

          {/* Rota curinga: redireciona para login por padrão */}
          <Route path="*" element={<Login/>}/>

        </Routes>

      </BrowserRouter>

    </AuthProvider>

  )
}

export default App;