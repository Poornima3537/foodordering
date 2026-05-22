import API from "../api/axiosConfig";

// GET ALL PRODUCTS
export const getAllProducts = async () => {

  const response = await API.get("/products");

  return response.data;
};


// ADD PRODUCT
export const addProduct = async (productData) => {

  const response = await API.post(
    "/products",
    productData
  );

  return response.data;
};

// DELETE PRODUCT
export const deleteProduct = async (id) => {

  const response = await API.delete(
    `/products/${id}`
  );

  return response.data;
};


// UPDATE PRODUCT
export const updateProduct = async (
  id,
  productData
) => {

  const response = await API.put(
    `/products/${id}`,
    productData
  );

  return response.data;
};