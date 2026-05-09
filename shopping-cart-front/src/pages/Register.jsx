import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../services/api";
import "../styles/register.css";

function Register() {

    const navigate = useNavigate();

    const [form, setForm] = useState({
        name: "",
        lastname: "",
        email: "",
        password: "",
        address: "",
        birthdate: ""
    });

    function handleChange(e) {

        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    }

    async function handleSubmit(e) {

        e.preventDefault();

        try {

            const response = await api.post("/auth/register", form);

            if (response.data?.token) {
                localStorage.setItem("token", response.data.token);
            }

            navigate("/products");

        } catch (error) {

            console.error(error);

            alert("No se pudo registrar el usuario");
        }
    }

    return (

        <div className="register-container">

            <div className="register-card">

                <h1 className="register-title">
                    Crear cuenta
                </h1>

                <p className="register-subtitle">
                    Regístrate para empezar a comprar
                </p>

                <form onSubmit={handleSubmit} className="register-form">

                    <div className="register-row">

                        <input
                            className="register-input"
                            type="text"
                            name="name"
                            placeholder="Nombre"
                            value={form.name}
                            onChange={handleChange}
                        />

                        <input
                            className="register-input"
                            type="text"
                            name="lastname"
                            placeholder="Apellido"
                            value={form.lastname}
                            onChange={handleChange}
                        />

                    </div>

                    <input
                        className="register-input"
                        type="email"
                        name="email"
                        placeholder="Correo electrónico"
                        value={form.email}
                        onChange={handleChange}
                    />

                    <input
                        className="register-input"
                        type="password"
                        name="password"
                        placeholder="Contraseña"
                        value={form.password}
                        onChange={handleChange}
                    />

                    <input
                        className="register-input"
                        type="text"
                        name="address"
                        placeholder="Dirección"
                        value={form.address}
                        onChange={handleChange}
                    />

                    <input
                        className="register-input"
                        type="text"
                        name="birthdate"
                        placeholder="Fecha de nacimiento: 22/12/1993"
                        value={form.birthdate}
                        onChange={handleChange}
                    />

                    <button className="register-button" type="submit">
                        Registrarme
                    </button>

                </form>

                <p className="login-text">
                    ¿Ya tienes cuenta?{" "}
                    <span
                        className="login-link"
                        onClick={() => navigate("/")}
                    >
                        Inicia sesión
                    </span>
                </p>

            </div>

        </div>
    );
}

export default Register;