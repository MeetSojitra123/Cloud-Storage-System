import React from "react";

function Login({ showToast }) {
  const handleGoogleLogin = () => {
    showToast("Redirecting to Google auth...", "info");
    let apiBase = import.meta.env.VITE_API_URL || "http://localhost:5000";
    if (apiBase.endsWith("/")) {
      apiBase = apiBase.slice(0, -1);
    }
    setTimeout(() => {
      window.location.href = `${apiBase}/auth/google`;
    }, 500);
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h1>Cloud Storage</h1>
        <p>Sign in to upload and manage your files securely.</p>
        
        <button className="btn-google" onClick={handleGoogleLogin}>
          <svg width="18" height="18" viewBox="0 0 24 24" style={{ marginRight: "4px" }}>
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v3.927h6.6c-.29 1.5-.143 2.5-.97 3.4v2.77h6.57c3.84-3.537 6.045-8.74 6.045-14.027z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.97-1.08 7.96-2.91l-6.57-2.77c-1.99 1.334-4.53 2.126-7.39 2.126-5.69 0-10.51-3.84-12.23-9.01H1.21v3.01C4.42 20.73 7.82 24 12 24z"
            />
            <path
              fill="#FBBC05"
              d="M5.77 14.33a7.18 7.18 0 0 1 0-4.66V6.66H1.21a11.977 11.977 0 0 0 0 10.68l4.56-3.01z"
            />
            <path
              fill="#EA4335"
              d="M12 4.77c1.77 0 3.35.61 4.6 1.8l3.43-3.43C17.96 1.19 15.24 0 12 0 7.82 0 4.42 3.27 1.21 9.67l4.56 3.01c1.72-5.17 6.54-9.01 12.23-9.01z"
            />
          </svg>
          Sign In with Google
        </button>
      </div>
    </div>
  );
}

export default Login;
