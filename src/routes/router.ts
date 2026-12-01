import AuthGuards from "@/guards/AuthGuards";
import DashboardLayout from "@/components/dashboard/layouts/DashLayout";
import RootLayout from "@/components/menu/layouts/RootLayout";
import Categories from "@/pages/Categories";
import Dashboard from "@/pages/Dashboard";
import Extras from "@/pages/Extras";
import Menu from "@/pages/Menu";
import Offers from "@/pages/Offers";
import Products from "@/pages/Products";
import { createBrowserRouter } from "react-router";
import NotFound from "@/pages/NotFound";
import AllMenu from "@/pages/AllMenu";
import Favorite from "@/pages/Favorite";
import GuestGuards from "@/guards/GuestGuards";
import Register from "@/pages/auth/Register";
import Login from "@/pages/auth/Login";
import AddProduct from "@/pages/AddProduct";
import EditProduct from "@/pages/EditProduct";

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    path: "/:tenantId",
    children: [
      { index: true, Component: Menu },
      { path: "menu", Component: AllMenu },
      { path: "favorite", Component: Favorite },
    ],
  },
  {
    Component: AuthGuards,
    children: [
      {
        Component: DashboardLayout,
        path: "/dashboard",
        children: [
          { index: true, Component: Dashboard },
          { path: "products", Component: Products },
          { path: "products/add", Component: AddProduct },
          { path: "products/edit/:id", Component: EditProduct },
          { path: "categories", Component: Categories },
          { path: "extras", Component: Extras },
          { path: "offers", Component: Offers },
        ],
      },
    ],
  },
  {
    Component: GuestGuards,
    children: [
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/",
        Component: Login,
      },
    ],
  },
  {
    path: "*",
    Component: NotFound,
  },
]);
