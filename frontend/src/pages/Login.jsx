import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { loginUser }
from "../services/authService";

function Login() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({

    mobileNumber: "",
    password: "",
  });

  const handleChange = (e) => {

    setFormData({

      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const response = await loginUser(formData);

      // STORE USER DATA
      if (response.message === "Login Successful") {

  localStorage.setItem(
    "user",
    JSON.stringify(response)
  );

  alert(response.message);

  if (response.role === "ADMIN") {

  window.location.href = "/admin";

} else {

  window.location.href = "/";
}

} else {

  alert(response.message);
}

    } catch (error) {

      console.log(error);

      alert("Login Failed");
    }
  };

  return (

    <div className="container mt-5">

      <div className="row justify-content-center">

        <div className="col-md-5">

          <div className="card p-4 shadow">

            <h3 className="mb-4 text-center">
              Login
            </h3>

            <form onSubmit={handleSubmit}>

              <input
                type="text"
                name="mobileNumber"
                placeholder="Enter Mobile Number"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                className="form-control mb-3"
                onChange={handleChange}
              />

              <button
                className="btn btn-dark w-100"
              >
                Login
              </button>

            </form>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Login;