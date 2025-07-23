import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import DashboardLayout from "../layouts/DashboardLayout";

// Public Pages
import Home from "../pages/Home";
import Shop from "../pages/Shop";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import Invoice from "../pages/Invoice";
import CategoryDetails from "../pages/CategoryDetails";
import Login from "../pages/Login";
import Register from "../pages/Register";

// Private Route
import PrivateRoute from "../components/Shared/PrivateRoute";

// Dashboards
import AdminDashboard from "../pages/Dashboard/Admin/AdminDashboard";
import SellerDashboard from "../pages/Dashboard/Seller/SellerDashboard";
import UserDashboard from "../pages/Dashboard/User/UserDashboard";

// Admin Features
import TotalSalesRevenue from "../pages/Dashboard/Admin/TotalSalesRevenue";
import ManageUsers from "../pages/Dashboard/Admin/ManageUsers";
import ManageCategory from "../pages/Dashboard/Admin/ManageCategory";
import PaymentManagement from "../pages/Dashboard/Admin/PaymentManagement";
import SalesReport from "../pages/Dashboard/Admin/SalesReport";
import AdvertiseBanner from "../pages/Dashboard/Admin/AdvertiseBanner";

// Seller Features
import ManageMedicines from "../pages/Dashboard/Seller/ManageMedicines";
import AddMedicinePage from "../pages/Dashboard/Seller/AddMedicinePage";
import PaymentHistory from "../pages/Dashboard/Seller/PaymentHistory";
import AdvertiseRequest from "../pages/Dashboard/Seller/AdvertiseRequest";

// User Features
import UserPaymentHistory from "../pages/Dashboard/User/UserPaymentHistory"; // ✅ Import user payment history page

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/shop", element: <Shop /> },
      { path: "/cart", element: <PrivateRoute><Cart /></PrivateRoute> },
      { 
        path: "/checkout", 
        element: (
          <PrivateRoute>
            <Checkout />
          </PrivateRoute>
        ),
      },
      { path: "/invoice/:transactionId", element: <PrivateRoute><Invoice /></PrivateRoute> },
      { path: "/category/:id", element: <CategoryDetails /> },
      { path: "/login", element: <Login /> },
      { path: "/register", element: <Register /> },
    ],
  },
  {
    path: "/dashboard",
    element: <PrivateRoute><DashboardLayout /></PrivateRoute>,
    children: [
      // Admin Routes
      { path: "admin", element: <AdminDashboard /> },
      { path: "admin/total-sales", element: <TotalSalesRevenue /> },
      { path: "admin/manage-users", element: <ManageUsers /> },
      { path: "admin/manage-category", element: <ManageCategory /> },
      { path: "admin/payment-management", element: <PaymentManagement /> },
      { path: "admin/sales-report", element: <SalesReport /> },
      { path: "admin/advertise-banner", element: <AdvertiseBanner /> },

      // Seller Routes
      { path: "seller", element: <SellerDashboard /> },
      { path: "seller/manage-medicines", element: <ManageMedicines /> },
      { path: "seller/add-medicine", element: <AddMedicinePage /> },
      { path: "seller/payment-history", element: <PaymentHistory /> },
      { path: "seller/advertise-request", element: <AdvertiseRequest /> },

      // User Routes
      { path: "user", element: <UserDashboard /> },
      { path: "user/payment-history", element: <UserPaymentHistory /> },  
    ],
  },
]);

export default router;
