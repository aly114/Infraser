import { Link, Route, Routes } from "react-router-dom";
import { useAuth } from "./auth-context";
import { Home } from "./pages/Home";
import { ResourceDetail } from "./pages/ResourceDetail";
import { Login } from "./pages/Login";
import { Account } from "./pages/Account";

export function App() {
  const { user, logout } = useAuth();

  return (
    <div className="app">
      <header className="nav">
        <Link to="/" className="brand">
          Infraser
        </Link>
        <nav>
          {user ? (
            <>
              <Link to="/account">{user.isPremium ? "Premium ★" : "Cont"}</Link>
              <button className="linklike" onClick={logout}>
                Ieșire
              </button>
            </>
          ) : (
            <Link to="/login">Autentificare</Link>
          )}
        </nav>
      </header>

      <main className="content">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/r/:slug" element={<ResourceDetail />} />
          <Route path="/login" element={<Login />} />
          <Route path="/account" element={<Account />} />
        </Routes>
      </main>

      <footer className="footer">Infraser — învățare practică pentru ingineri la început de drum</footer>
    </div>
  );
}
