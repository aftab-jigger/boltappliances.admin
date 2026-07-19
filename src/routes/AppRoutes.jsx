import { Routes, Route } from "react-router-dom";

import DashboardLayout from "../layouts/DashboardLayout";

import Dashboard from "../pages/dashboard/Dashboard";
import Login from "../pages/auth/Login";

import ProductList from "../pages/products/ProductList";
import AddProduct from "../pages/products/AddProduct";
import EditProduct from "../pages/products/EditProduct";

export default function AppRoutes() {
  return (
    <Routes>
      {/* Public Route */}
      <Route path="/login" element={<Login />} />

      {/* Protected/Admin Routes */}
      <Route path="/" element={<DashboardLayout />}>
        <Route index element={<Dashboard />} />

        <Route path="products">
          <Route index element={<ProductList />} />
          <Route path="new" element={<AddProduct />} />
          <Route path=":id/edit" element={<EditProduct />} />
        </Route>
      </Route>
    </Routes>
  );
}
