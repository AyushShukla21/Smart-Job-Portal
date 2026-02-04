import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  const logout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("role");
  navigate("/");
};

return (
  <div className="w-full bg-primary text-textlight px-6 py-4 flex justify-between items-center">
    <h1 className="text-xl font-bold">Smart Job Portal</h1>
    <button
      onClick={logout}
      className="bg-accent px-4 py-1 rounded hover:opacity-90"
    >
      Logout
    </button>
  </div>
);
}

export default Navbar;