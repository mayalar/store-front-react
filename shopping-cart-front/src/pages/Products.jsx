import { useEffect, useState } from "react";
import api from "../services/api";
import "../styles/products.css";
import { useNavigate } from "react-router-dom";
import Header from "../components/Header";

export default function Products() {

    const [products, setProducts] = useState([]);
    const [cartCount, setCartCount] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {

        fetchProducts();
        fetchCartCount();

    }, []);

    async function fetchProducts() {

        try {

            const response = await api.get("/products");

            setProducts(response.data);

        } catch (error) {

            console.log(error);
        }
    }


    async function fetchCartCount() {

        try {

            const response = await api.get("/cart");

            const totalItems = response.data.reduce((total, item) => {
                return total + item.quantity;
            }, 0);

            setCartCount(totalItems);

        } catch (error) {

            console.error(error);
        }
    }

    async function addToCart(productId) {

        try {

            await api.post("/cart/add", {
                productId,
                quantity: 1
            });

            await fetchCartCount();
            alert("Producto agregado");

        } catch (error) {

            console.error(error);
        }
    }

    return (
        <>
           <Header cartCount={cartCount} />
            <div className="products-container">

             

                <h1 className="products-title">
                    Productos
                </h1>

                <div className="products-grid">

                    {
                        products.map(product => (

                            <div
                                key={product.id}
                                className="product-card"
                            >

                                <img
                                    src={product.imageUrl}
                                    alt={product.name}
                                    className="product-image"
                                />

                                <div className="product-content">

                                    <h3 className="product-name">
                                        {product.name}
                                    </h3>

                                    <p className="product-description">
                                        {product.description}
                                    </p>

                                    <p className="product-price">
                                        Q{product.price}
                                    </p>

                                    <button
                                        className="product-button"
                                        onClick={() => addToCart(product.id)}
                                    >
                                        Agregar al carrito
                                    </button>

                                </div>

                            </div>
                        ))
                    }

                </div>

            </div>
        </>
    )
}