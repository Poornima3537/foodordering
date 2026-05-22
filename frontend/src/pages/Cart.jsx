import { useEffect, useState } from "react";
import { useNavigate }
from "react-router-dom";
import {
  getCartItems,
  removeCartItem,
} from "../services/cartService";

import { placeOrder }
from "../services/orderService";

function Cart() {
    const navigate = useNavigate();

  const [cartItems, setCartItems] = useState([]);

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // FETCH CART ITEMS
  const fetchCartItems = async () => {

    try {

      const data = await getCartItems(
        user.userId
      );

      setCartItems(data);

    } catch (error) {

      console.log(error);
    }
  };

  // REMOVE ITEM
  const handleRemove = async (cartItemId) => {

    try {

      const response = await removeCartItem(
        cartItemId
      );

      alert(response);

      fetchCartItems();

    } catch (error) {

      console.log(error);
    }
  };

  // PLACE ORDER
  const handlePlaceOrder = async () => {

    try {

      const response = await placeOrder(
        user.userId
      );

      alert(response);

      fetchCartItems();

    } catch (error) {

      console.log(error);
    }
  };

  useEffect(() => {

    // CHECK LOGIN
  if (!user) {

    navigate("/login");

    return;
  }

    fetchCartItems();

  }, []);

  return (

    <div className="container mt-4">

      <h2 className="mb-4">
        My Cart
      </h2>

      {
        cartItems.length === 0 ? (

          <h5>Cart is empty</h5>

        ) : (

          <>

            {
              cartItems.map((item) => (

                <div
                  className="card mb-3 p-3"
                  key={item.cartItemId}
                >

                  <h5>
                    {item.productName}
                  </h5>

                  <p>
                    Quantity: {item.quantity}
                  </p>

                  <p>
                    Price: ₹ {item.price}
                  </p>

                  <p>
                    Total: ₹ {item.totalPrice}
                  </p>

                  <button
                    className="btn btn-danger"
                    onClick={() =>
                      handleRemove(item.cartItemId)
                    }
                  >
                    Remove
                  </button>

                </div>
              ))
            }

            <button
              className="btn btn-success"
              onClick={handlePlaceOrder}
            >
              Place Order
            </button>

          </>

        )
      }

    </div>
  );
}

export default Cart;