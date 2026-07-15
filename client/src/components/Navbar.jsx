import { Link, useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/");
  };

  return (
    <nav className="bg-gray-950 border-b border-gray-800 px-8 py-4">

      <div className="max-w-7xl mx-auto flex justify-between items-center">

        {/* Logo */}
        <Link
          to="/"
          className="text-2xl font-bold"
        >
          <span className="text-blue-500">
            FraudLens  
          </span>{" "}
         <span className="text-red-500">
           AI
          </span> 
        </Link>

        {token ? (
          <div className="flex items-center gap-6">

            <Link
              to="/dashboard"
             className="text-white hover:text-blue-400 transition"
            >
              Dashboard
            </Link>

            <Link
              to="/ocr"
              className="text-white hover:text-blue-400 transition"
            >
              OCR
            </Link>

            <Link
              to="/url-scanner"
              className="text-white hover:text-blue-400 transition"
            >
              URL Scanner
            </Link>

            <Link
              to="/cases"
             className="text-white hover:text-blue-400 transition"
            >
              Cases
            </Link>

            <Link
              to="/analytics"
              className="text-white hover:text-blue-400 transition"
            >
              Analytics
            </Link>

            <div className="h-8 w-px bg-gray-700"></div>

            <div className="flex items-center gap-3">

              <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold">
                {user?.name?.charAt(0)?.toUpperCase()}
              </div>

              <div className="text-right">
                <p className="font-medium text-white">
                  {user?.name}
                </p>

                <p className="text-xs text-gray-400">
                  {user?.email}
                </p>
              </div>

              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-lg transition"
              >
                Logout
              </button>

            </div>

          </div>
        ) : (
          <div className="flex gap-3">

            <Link
              to="/login"
              className="bg-blue-600 hover:bg-blue-700 px-5 py-2 rounded-lg transition"
            >
              Login
            </Link>

            <Link
              to="/register"
              className="bg-green-600 hover:bg-green-700 px-5 py-2 rounded-lg transition"
            >
              Register
            </Link>

          </div>
        )}

      </div>

    </nav>
  );
}

export default Navbar;