import { useState, useEffect } from "react";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import "./App.css";

function App() {
  const [token, setToken] = useState(localStorage.getItem("token") || null);
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem("user");
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });
  const [toasts, setToasts] = useState([]);

  // Toast Helper
  const showToast = (message, type = "info") => {
    const id = Date.now() + Math.random().toString(36).substr(2, 5);
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 3000);
  };

  // Google OAuth callback parameter extractor
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const urlToken = params.get("token");
    const urlName = params.get("name");
    const urlEmail = params.get("email");
    const urlPhoto = params.get("photo");

    if (urlToken) {
      const userData = {
        name: (urlName && urlName !== "undefined") ? urlName : "User",
        email: (urlEmail && urlEmail !== "undefined") ? urlEmail : "",
        photo: (urlPhoto && urlPhoto !== "undefined") ? urlPhoto : ""
      };

      localStorage.setItem("token", urlToken);
      localStorage.setItem("user", JSON.stringify(userData));
      
      setToken(urlToken);
      setUser(userData);
      
      showToast(`Signed in as ${userData.name}`, "success");
      
      // Clear query string
      window.history.replaceState({}, document.title, window.location.pathname);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
    showToast("Signed out", "info");
  };

  return (
    <>
      {token ? (
        <Dashboard 
          user={user} 
          token={token} 
          onLogout={handleLogout} 
          showToast={showToast} 
        />
      ) : (
        <Login 
          showToast={showToast} 
        />
      )}

      {/* Toasts overlay */}
      <div className="toast-container">
        {toasts.map((t) => (
          <div key={t.id} className={`toast-message toast-${t.type}`}>
            {t.message}
          </div>
        ))}
      </div>
    </>
  );
}

export default App;