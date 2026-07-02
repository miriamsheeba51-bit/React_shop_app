import React, { useState } from "react";
import img1 from "../images/img1.jpg";
import img2 from "../images/img2.jpg";
import img3 from "../images/img3.jpg";
import img4 from "../images/img4.jpg";
import img5 from "../images/img5.jpg";
import "./Product.css";

const products = [
  {
    image: img1,
    name: "Burger with Fries",
    price: 299,
  },
  {
    image: img2,
    name: "Healthy Salad Bowl",
    price: 249,
  },
  {
    image: img3,
    name: "Chicken Pizza",
    price: 399,
  },
  {
    image: img4,
    name: "Veg Hakka Noodles",
    price: 199,
  },
  {
    image: img5,
    name: "Cheese Burger",
    price: 279,
  },
];

function Product() {
  const [cart, setCart] = useState([]);
  const [total, setTotal] = useState(0);

  const add = (product) => {
    setCart([...cart, product.name]);
    setTotal(total + product.price);
  };

  const remove = (product) => {
    const index = cart.indexOf(product.name);

    if (index !== -1) {
      const newCart = [...cart];
      newCart.splice(index, 1);
      setCart(newCart);
      setTotal(total - product.price);
    }
  };

  return (
    <div className="shop-container">
      <header className="shop-header">
        <h1>🍽️ Sheeba's Food Hub</h1>

        <div className="cart-summary">
          <p>
            🛒 Shopping Cart: <strong>{cart.length}</strong> Items
          </p>
          <p>
            💰 Total Amount: <strong>₹{total}</strong>
          </p>
        </div>
      </header>

      <div className="product-grid">
        {products.map((product) => (
          <div className="product-card" key={product.name}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />
            </div>

            <div className="product-info">
              <h3>{product.name}</h3>

              <p className="product-price">₹{product.price}</p>

              <div className="product-actions">
                <button
                  className="btn-add"
                  onClick={() => add(product)}
                >
                  Add
                </button>

                <button
                  className="btn-remove"
                  onClick={() => remove(product)}
                >
                  Remove
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      <footer className="footer">
        <h3>Developed by Miriam Sheeba ❤️</h3>
      </footer>
    </div>
  );
}

export default Product;