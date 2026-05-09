import { useNavigate } from "react-router-dom";
import "../styles/header.css";

export default function Header({
    cartCount,
    showCart = true,
    showBack = false
}) {

    const navigate = useNavigate();

    function logout() {

        localStorage.removeItem("token");

        navigate("/");
    }

    return (

        <div className="app-header">

            {
                showBack && (
                    <button
                        className="header-button back-header-button"
                        onClick={() => navigate("/products")}
                    >
                        ← Productos
                    </button>
                )
            }

            {
                showCart && (
                    <button
                        className="header-button cart-header-button"
                        onClick={() => navigate("/cart")}
                    >
                        🛒 Carrito ({cartCount})
                    </button>
                )
            }

            <button
                className="header-button orders-header-button"
                onClick={() => navigate("/orders")}
            >
                📦 Mis órdenes
            </button>
            <button
                className="header-button profile-header-button"
                onClick={() => navigate("/profile")}
            >
                👤 Perfil
            </button>

            <button
                className="header-button logout-header-button"
                onClick={logout}
            >
                Salir
            </button>


        </div>
    );
}