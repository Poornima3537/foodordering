import API from "../api/axiosConfig";

// ADD TO CART
export const addToCart = async (userId, cartData) => {

  const response = await API.post(
    `/cart/add/${userId}`,
    cartData
  );

  return response.data;
};

// GET CART ITEMS
export const getCartItems = async (userId) => {

  const response = await API.get(
    `/cart/${userId}`
  );

  return response.data;
};

// REMOVE CART ITEM
export const removeCartItem = async (cartItemId) => {

  const response = await API.delete(
    `/cart/remove/${cartItemId}`
  );

  return response.data;
};