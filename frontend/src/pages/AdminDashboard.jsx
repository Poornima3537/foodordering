import { useEffect, useState }
from "react";

import {
  getAllOrders,updateOrderStatus
}
from "../services/orderService";
import { getAllCategories }
from "../services/categoryService";
import { useNavigate }
from "react-router-dom";
import {
  addProduct,
  getAllProducts,
  deleteProduct, updateProduct
}
from "../services/productService";

function AdminDashboard() {
    const navigate = useNavigate();

  const [categories, setCategories]
    = useState([]);

  const [products, setProducts]
    = useState([]);
    const [orders, setOrders]
  = useState([]);

  const [formData, setFormData]
    = useState({

      name: "",
      description: "",
      price: "",
      stock: "",
      imageUrl: "",
      categoryId: "",
    });

    const [editId, setEditId] = useState(null);

    const [activeSection, setActiveSection]
  = useState("addProduct");
  // FETCH CATEGORIES
  const fetchCategories = async () => {

    try {

      const data = await getAllCategories();

      setCategories(data);

    } catch (error) {

      console.log(error);
    }
  };

  // FETCH PRODUCTS
  const fetchProducts = async () => {

    try {

      const data = await getAllProducts();

      setProducts(data);

    } catch (error) {

      console.log(error);
    }
  };

  // FETCH ALL ORDERS
const fetchOrders = async () => {

  try {

    const data = await getAllOrders();

    setOrders(data);

  } catch (error) {

    console.log(error);
  }
};

  useEffect(() => {

    const user = JSON.parse(
  localStorage.getItem("user")
);


// CHECK ADMIN LOGIN
if (!user || user.role !== "ADMIN") {

  navigate("/login");

  return;
}

    fetchCategories();

    fetchProducts();

    fetchOrders();

  }, []);

  // HANDLE INPUT
  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  // ADD PRODUCT
  const handleSubmit = async (e) => {

  e.preventDefault();

  try {

    if (editId) {

      await updateProduct(
        editId,
        formData
      );

      alert("Product Updated");

    } else {

      await addProduct(formData);

      alert("Product Added");
    }

    // RESET FORM
    setFormData({

      name: "",
      description: "",
      price: "",
      stock: "",
      imageUrl: "",
      categoryId: "",
    });

    setEditId(null);

    fetchProducts();

  } catch (error) {

    console.log(error);
  }
};

  // DELETE PRODUCT
  const handleDelete = async (id) => {

    try {

      await deleteProduct(id);

      alert("Product Deleted");

      fetchProducts();

    } catch (error) {

      console.log(error);
    }
  };

  const handleEdit = (product) => {

     setActiveSection("addProduct");

  setEditId(product.id);

  setFormData({

    name: product.name,
    description: product.description,
    price: product.price,
    stock: product.stock,
    imageUrl: product.imageUrl,
    categoryId: product.categoryId,
  });
};

 return (

  <div className="container-fluid">

    <div className="row">

      {/* SIDEBAR */}

      <div className="col-md-3 bg-dark min-vh-100 p-4">

        <h3 className="text-white mb-4">
          Admin Panel
        </h3>

        <button
          className="btn btn-light w-100 mb-3"
          onClick={() =>
            setActiveSection("addProduct")
          }
        >
          Add Product
        </button>

        <button
          className="btn btn-light w-100 mb-3"
          onClick={() =>
            setActiveSection("manageProducts")
          }
        >
          Manage Products
        </button>

        <button
          className="btn btn-light w-100"
          onClick={() =>
            setActiveSection("customerOrders")
          }
        >
          Customer Orders
        </button>

      </div>

      {/* MAIN CONTENT */}

      <div className="col-md-9 p-4">

        <h2 className="mb-4">
          Admin Dashboard
        </h2>

        {/* ADD PRODUCT */}

        {
          activeSection === "addProduct" && (

            <div className="card p-4">

              <h4 className="mb-3">
                Add Product
              </h4>

              <form onSubmit={handleSubmit}>

                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  placeholder="Product Name"
                  className="form-control mb-3"
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="description"
                  value={formData.description}
                  placeholder="Description"
                  className="form-control mb-3"
                  onChange={handleChange}
                />

                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  placeholder="Price"
                  className="form-control mb-3"
                  onChange={handleChange}
                />

                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  placeholder="Stock"
                  className="form-control mb-3"
                  onChange={handleChange}
                />

                <input
                  type="text"
                  name="imageUrl"
                  value={formData.imageUrl}
                  placeholder="Image URL"
                  className="form-control mb-3"
                  onChange={handleChange}
                />

                <select
                  name="categoryId"
                  value={formData.categoryId}
                  className="form-control mb-3"
                  onChange={handleChange}
                >

                  <option>
                    Select Category
                  </option>

                  {
                    categories.map((category) => (

                      <option
                        key={category.id}
                        value={category.id}
                      >
                        {category.name}
                      </option>
                    ))
                  }

                </select>

                <button className="btn btn-dark">

                  {
                    editId
                      ? "Update Product"
                      : "Add Product"
                  }

                </button>

              </form>

            </div>
          )
        }

        {/* MANAGE PRODUCTS */}

        {
          activeSection === "manageProducts" && (

            <div>

              <h4 className="mb-3">
                Manage Products
              </h4>

              {
                products.map((product) => (

                  <div
                    className="card p-3 mb-3"
                    key={product.id}
                  >

                    <h5>
                      {product.name}
                    </h5>

                    <p>
                      ₹ {product.price}
                    </p>

                    <div>

                      <button
                        className="btn btn-primary me-2"
                        onClick={() =>
                          handleEdit(product)
                        }
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger"
                        onClick={() =>
                          handleDelete(product.id)
                        }
                      >
                        Delete
                      </button>

                    </div>

                  </div>
                ))
              }

            </div>
          )
        }

        {/* CUSTOMER ORDERS */}

        {
          activeSection === "customerOrders" && (

            <div>

              <h4 className="mb-3">
                Customer Orders
              </h4>

              {
                orders.length === 0 ? (

                  <h6>No Orders Found</h6>

                ) : (

                  orders.map((order) => (

                    <div
                      className="card p-3 mb-3"
                      key={order.orderId}
                    >

                      <h5>
                        Order ID:
                        {order.orderId}
                      </h5>

                      <p>
                        Customer:
                        {order.customerName}
                      </p>

                      <p>
                        Amount:
                        ₹ {order.totalAmount}
                      </p>

                      <p>
                        Status:
                        {order.status}
                      </p>

                      <div>

  {
    order.status === "PLACED" && (

      <button
        className="btn btn-warning me-2"
        onClick={async () => {

          await updateOrderStatus(
            order.orderId,
            "PREPARING"
          );

          fetchOrders();
        }}
      >
        Mark Preparing
      </button>
    )
  }

  {
    order.status === "PREPARING" && (

      <button
        className="btn btn-success"
        onClick={async () => {

          await updateOrderStatus(
            order.orderId,
            "DELIVERED"
          );

          fetchOrders();
        }}
      >
        Mark Delivered
      </button>
    )
  }

</div>

                      <p>
                        Ordered At:
                        {order.createdAt}
                      </p>

                    </div>
                  ))
                )
              }

            </div>
          )
        }

      </div>

    </div>

  </div>
);
}

export default AdminDashboard;