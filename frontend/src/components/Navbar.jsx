import { Link } from "react-router-dom";

function Navbar() {
    

  const userData = localStorage.getItem("user");

const user = userData
  ? JSON.parse(userData)
  : null;

  const handleLogout = () => {

    localStorage.removeItem("user");

    window.location.href = "/";
  };

  return (

    <nav className="navbar navbar-dark bg-dark px-4">

      <Link
        to="/"
        className="navbar-brand"
      >
        Food Ordering App
      </Link>

     <div>

  {
    user ? (

      <>

        <span className="text-white me-3">

          Welcome, {user.name}

        </span>

        {
          user.role !== "ADMIN" && (

            <>

              <Link
                to="/orders"
                className="btn btn-light me-2"
              >
                Orders
              </Link>

              <Link
                to="/cart"
                className="btn btn-info me-2"
              >
                Cart
              </Link>

            </>

          )
        }

        <button
          className="btn btn-danger"
          onClick={handleLogout}
        >
          Logout
        </button>

      </>

    ) : (

      <>

        <Link
          to="/login"
          className="btn btn-light me-2"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="btn btn-warning"
        >
          Register
        </Link>

      </>

    )
  }

</div>

    </nav>
  );
}

export default Navbar;