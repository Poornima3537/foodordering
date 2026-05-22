import API from "../api/axiosConfig";

// PLACE ORDER
export const placeOrder = async (userId) => {

  const response = await API.post(
    `/orders/place/${userId}`
  );

  return response.data;
};

// GET USER ORDERS
export const getUserOrders = async (userId) => {

  const response = await API.get(
    `/orders/${userId}`
  );

  return response.data;
};

// GET ALL ORDERS (ADMIN)
export const getAllOrders = async () => {

  const response = await API.get(
    "/orders"
  );

  return response.data;
};

// UPDATE ORDER STATUS
export const updateOrderStatus = async (
  orderId,
  status
) => {

  const response = await API.put(
    `/orders/${orderId}/status?status=${status}`
  );

  return response.data;
};


