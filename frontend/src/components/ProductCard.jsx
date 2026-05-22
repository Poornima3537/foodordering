import { addToCart }
from "../services/cartService";
import { useState } from "react";
function ProductCard({ product }) {

  const [quantity, setQuantity] = useState(1);
  const handleAddToCart = async () => {

    // GET LOGGED-IN USER
    const user = JSON.parse(
      localStorage.getItem("user")
    );

    // CHECK LOGIN
    if (!user) {

      alert("Please login first");

      return;
    }

    try {

      const cartData = {

        productId: product.id,
        quantity: quantity,
      };

      const response = await addToCart(
        user.userId,
        cartData
      );

      alert(response);

    } catch (error) {

      console.log(error);

      alert("Failed to add to cart");
    }
  };

  return (

    <div className="card shadow-sm h-100">

      <img
        src="https://via.placeholder.com/300"
        className="card-img-top"
        alt={product.name}
      />

      <div className="card-body">

        <h5 className="card-title">
          {product.name}
        </h5>

        <p className="card-text">
          {product.description}
        </p>

        <h6>
          ₹ {product.price}
        </h6>

       <div className="d-flex align-items-center mb-3">

  <button
    className="btn btn-secondary"
    onClick={() => {

      if (quantity > 1) {

        setQuantity(quantity - 1);
      }
    }}
  >
    -
  </button>

  <span className="mx-3">

    {quantity}

  </span>

  <button
    className="btn btn-secondary"
    onClick={() => {

      setQuantity(quantity + 1);
    }}
  >
    +
  </button>

</div>

        <button
          className="btn btn-primary w-100"
          onClick={handleAddToCart}
        >
          Add To Cart
        </button>

      </div>

    </div>
  );
}

export default ProductCard;