import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { adminLogin } from "../utils/adminAuth";

export default function AdminLogin() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");

    if (adminLogin(username, password)) {
      navigate("/admin");
    } else {
      setError("Username atau password salah");
    }
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center"
      style={{ background: "#F5F0E8" }}
    >
      <div
        className="p-8 w-full max-w-md"
        style={{ background: "#EDE5D4", border: "1px solid #D4C9B0" }}
      >
        <h1
          className="text-2xl font-bold mb-6 text-center"
          style={{ color: "#2D3A22", fontFamily: "'Playfair Display', Georgia, serif" }}
        >
          Login Admin
        </h1>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              className="block text-sm mb-2"
              style={{ color: "#8B6355", fontFamily: "'DM Mono', monospace" }}
            >
              Username
            </label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full p-3 border"
              style={{
                background: "#F5F0E8",
                borderColor: "#D4C9B0",
                color: "#2D3A22",
              }}
              required
            />
          </div>

          <div>
            <label
              className="block text-sm mb-2"
              style={{ color: "#8B6355", fontFamily: "'DM Mono', monospace" }}
            >
              Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full p-3 border"
              style={{
                background: "#F5F0E8",
                borderColor: "#D4C9B0",
                color: "#2D3A22",
              }}
              required
            />
          </div>

          {error && (
            <p className="text-sm text-center" style={{ color: "#C4714A" }}>
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 text-white font-medium"
            style={{ background: "#4A5E3A" }}
          >
            Login
          </button>
        </form>

        <p
          className="text-xs text-center mt-6"
          style={{ color: "#8B9E7A", fontFamily: "'DM Mono', monospace" }}
        >
          Default: admin / admin123
        </p>
      </div>
    </div>
  );
}
