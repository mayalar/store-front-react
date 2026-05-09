import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/login.css";

export default function Login() {

    const navigate = useNavigate();

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    async function handleLogin(e) {

        e.preventDefault();

        try {

            const response = await api.post("/auth/login", {
                email,
                password
            });

            localStorage.setItem("token", response.data.token);

            navigate("/products");

        } catch (error) {
            console.error("Login error:", error);
            alert("Credenciales inválidas");
        }
    }

    return (

        <div className="login-container">

            <div className="login-card">

                <h1 className="login-title">
                    Iniciar sesión
                </h1>

                <p className="login-subtitle">
                    Bienvenido de nuevo a Store Front
                </p>

                <form onSubmit={handleLogin} className="login-form">

                    <input
                        className="login-input"
                        type="email"
                        placeholder="Correo electrónico"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <input
                        className="login-input"
                        type="password"
                        placeholder="Contraseña"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <button className="login-button" type="submit">
                        Entrar
                    </button>

                </form>

                <p className="register-text">
                    ¿No tienes cuenta?{" "}
                    <span
                        className="register-link"
                        onClick={() => navigate("/register")}
                    >
                        Regístrate
                    </span>
                </p>

            </div>

        </div>
    )
}