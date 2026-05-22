import { useEffect, useState } from "react";

import { useNavigate }
from "react-router-dom";

import { getUserOrders }
from "../services/orderService";

function Orders() {

  const [orders, setOrders] = useState([]);

  const navigate = useNavigate();

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  // FETCH ORDERS
  const fetchOrders = async () => {

    try {

      const data = await getUserOrders(
        user.userId
      );

      setOrders(data);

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

    fetchOrders();

  }, []);

  return (

    <div className="container mt-4">

      <h2 className="mb-4">
        My Orders
      </h2>

      {
        orders.length === 0 ? (

          <h5>No Orders Found</h5>

        ) : (

          orders.map((order) => (

            <div
              className="card mb-3 p-3"
              key={order.orderId}
            >

              <h5>
                Order ID: {order.orderId}
              </h5>

              <p>
                Total Amount:
                ₹ {order.totalAmount}
              </p>

              <p>
                Status:
                {order.status}
              </p>

              <p>
                Ordered At:
                {order.createdAt}
              </p>

            </div>
          ))
        )
      }

    </div>
  );
}

export default Orders;