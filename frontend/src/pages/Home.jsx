import { useEffect, useState }
from "react";

import { getAllProducts }
from "../services/productService";

import { getAllCategories }
from "../services/categoryService";

import ProductCard
from "../components/ProductCard";

function Home() {

  const [products, setProducts] = useState([]);

  const [filteredProducts, setFilteredProducts]
    = useState([]);

  const [categories, setCategories]
    = useState([]);

  const [selectedCategory, setSelectedCategory]
    = useState("All");

  // FETCH PRODUCTS
  const fetchProducts = async () => {

    try {

      const data = await getAllProducts();

      setProducts(data);

      setFilteredProducts(data);

    } catch (error) {

      console.log(error);
    }
  };

  // FETCH CATEGORIES
  const fetchCategories = async () => {

    try {

      const data = await getAllCategories();

      setCategories(data);

    } catch (error) {

      console.log(error);
    }
  };

  // FILTER PRODUCTS
  const filterProducts = (categoryName) => {

    setSelectedCategory(categoryName);

    if (categoryName === "All") {

      setFilteredProducts(products);

    } else {

      const filtered = products.filter(
        (product) =>
          product.categoryName === categoryName
      );

      setFilteredProducts(filtered);
    }
  };

  useEffect(() => {

    fetchProducts();

    fetchCategories();

  }, []);

  return (

    <div className="container mt-4">

      <h2 className="mb-4">
        Food Menu
      </h2>

      {/* CATEGORY FILTERS */}

      <div className="mb-4">

        <button
          className={`btn me-2 ${
            selectedCategory === "All"
              ? "btn-dark"
              : "btn-outline-dark"
          }`}
          onClick={() =>
            filterProducts("All")
          }
        >
          All
        </button>

        {
          categories.map((category) => (

            <button
              key={category.id}
              className={`btn me-2 ${
                selectedCategory === category.name
                  ? "btn-dark"
                  : "btn-outline-dark"
              }`}
              onClick={() =>
                filterProducts(category.name)
              }
            >
              {category.name}
            </button>
          ))
        }

      </div>

      {/* PRODUCTS */}

      <div className="row">

        {
          filteredProducts.map((product) => (

            <div
              className="col-md-4 mb-4"
              key={product.id}
            >

              <ProductCard product={product} />

            </div>
          ))
        }

      </div>

    </div>
  );
}

export default Home;