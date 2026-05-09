import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/cart.css";
import Header from "../components/Header";
import { useNavigate } from "react-router-dom";

export default function Cart() {

    const [cartItems, setCartItems] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchCart();
    }, []);

    async function fetchCart() {

        try {

            const response = await api.get("/cart");

            console.log(response.data);

            setCartItems(response.data);

        } catch (error) {

            console.error(error);
        }
    }

    function calculateTotal() {

        return cartItems.reduce((total, item) => {

            return total + (item.product.price * item.quantity);

        }, 0);
    }

    async function deleteItem(itemId) {

        try {

            await api.delete(`/cart/${itemId}`);

            setCartItems(prevItems =>
                prevItems.filter(item => item.id !== itemId)
            );

        } catch (error) {

            console.error(error);
        }
    }

    async function checkout() {

        try {

            const response = await api.post("/orders/checkout");

            alert("Compra realizada con éxito");

            console.log(response.data);
            navigate("/orders");
        } catch (error) {

            console.error(error);

            alert("No se pudo finalizar la compra");
        }
    }

    return (
        <>
            <Header
                showCart={false}
                showBack={true}
            />
            <div className="cart-container">

                <h1 className="cart-title">
                    Mi Carrito
                </h1>

                {
                    cartItems.length === 0 ? (

                        <p className="empty-cart">
                            Tu carrito está vacío
                        </p>

                    ) : (

                        <>
                            <div className="cart-items">

                                {
                                    cartItems.map(item => (

                                        <div
                                            key={item.id}
                                            className="cart-item"
                                        >

                                            <div className="cart-image-container">

                                                <img
                                                    src={item.product.imageUrl}
                                                    alt={item.product.name}
                                                    className="cart-item-image"
                                                />

                                            </div>

                                            <div className="cart-item-info">

                                                <h3>
                                                    {item.product.name}
                                                </h3>

                                                <p>
                                                    {item.product.description}
                                                </p>

                                                <p>
                                                    Cantidad: {item.quantity}
                                                </p>

                                                <p className="cart-price">
                                                    Q{item.product.price}
                                                </p>
                                                <button
                                                    className="delete-button"
                                                    onClick={() => deleteItem(item.id)}
                                                >
                                                    Eliminar
                                                </button>

                                            </div>

                                        </div>
                                    ))
                                }

                            </div>

                            <div className="cart-summary">

                                <h2>
                                    Total: Q{calculateTotal().toFixed(2)}
                                </h2>

                                <button className="checkout-button" onClick={checkout}>
                                    Finalizar compra
                                </button>

                            </div>
                        </>
                    )
                }

            </div>
        </>
    )
}