// src/routes/routes.jsx
import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

import Home from "../pages/Home";
import Shop from "../pages/Shop";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import Invoice from "../pages/Invoice";
import CategoryDetails from "../pages/CategoryDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";

import PrivateRoute from "../components/Shared/PrivateRoute";
import AdminDashboard from "../pages/Dashboard/Admin/AdminDashboard";
import SellerDashboard from "../pages/Dashboard/Seller/SellerDashboard";
import UserDashboard from "../pages/Dashboard/User/UserDashboard";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/shop", element: <Shop /> },
      { path: "/cart", element: <PrivateRoute><Cart /></PrivateRoute> },
      { path: "/checkout", element: <PrivateRoute><Checkout /></PrivateRoute> },
      { path: "/invoice", element: <PrivateRoute><Invoice /></PrivateRoute> },
      { path: "/category/:id", element: <CategoryDetails /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
    ],
  },
  {
    path: "/dashboard",
    element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
    children: [
      // Admin routes
      { path: "admin", element: <AdminDashboard /> },

      // Seller routes
      { path: "seller", element: <SellerDashboard /> },

      // User routes
      { path: "user", element: <UserDashboard /> },
    ],
  },
]);

export default router;
