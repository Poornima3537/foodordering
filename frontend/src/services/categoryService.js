import API from "../api/axiosConfig";

// GET ALL CATEGORIES
export const getAllCategories = async () => {

  const response = await API.get(
    "/categories"
  );

  return response.data;
};