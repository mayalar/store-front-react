import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/orders.css";
import Header from "../components/Header";

function Orders() {

    const [orders, setOrders] = useState([]);

    useEffect(() => {
        fetchOrders();
    }, []);

    async function fetchOrders() {

        try {

            const response = await api.get("/orders");

            setOrders(response.data);

        } catch (error) {

            console.error(error);
        }
    }

    return (
        <>
            <Header
                showCart={false}
                showBack={true}
            />

            <div className="orders-container">

                <h1 className="orders-title">
                    Mis Órdenes
                </h1>

                {
                    orders.length === 0 ? (

                        <p className="empty-orders">
                            No tienes órdenes todavía
                        </p>

                    ) : (

                        <div className="orders-grid">

                            {
                                orders.map(order => (

                                    <div
                                        key={order.id}
                                        className="order-card"
                                    >

                                        <div className="order-header">

                                            <h3>
                                                Orden #{order.id}
                                            </h3>

                                            <span className="order-status">
                                                Completada
                                            </span>

                                        </div>

                                        <div className="order-body">

                                            <p>
                                                <strong>Total:</strong>
                                                {" "}
                                                Q{order.total.toFixed(2)}
                                            </p>

                                            <p>
                                                <strong>Fecha:</strong>
                                                {" "}
                                                {
                                                    new Date(order.createdAt)
                                                        .toLocaleString()
                                                }
                                            </p>

                                        </div>

                                    </div>
                                ))
                            }

                        </div>
                    )
                }

            </div>
        </>
    );
}

export default Orders;