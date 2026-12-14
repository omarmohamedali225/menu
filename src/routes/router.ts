import AuthGuards from "@/guards/AuthGuards";
import DashboardLayout from "@/components/dashboard/layouts/DashLayout";
import RootLayout from "@/components/menu/layouts/RootLayout";
import Categories from "@/pages/dashboard/Categories";
import Dashboard from "@/pages/dashboard/Dashboard";
import Extras from "@/pages/dashboard/Extras";
import Menu from "@/pages/Menu";
import Offers from "@/pages/dashboard/Offers";
import Products from "@/pages/dashboard/Products";
import { createBrowserRouter } from "react-router";
import NotFound from "@/pages/NotFound";
import AllMenu from "@/pages/AllMenu";
import Favorite from "@/pages/Favorite";
import GuestGuards from "@/guards/GuestGuards";
import Login from "@/pages/auth/Login";
import AddProduct from "@/pages/dashboard/AddProduct";
import EditProduct from "@/pages/dashboard/EditProduct";
import MenuOffers from "@/pages/MenuOffers";
import Settings from "@/pages/dashboard/Settings";
import Register from "@/pages/auth/Register";

export const router = createBrowserRouter([
  {
    Component: RootLayout,
    path: "/:tenantId",
    children: [
      { index: true, Component: Menu },
      { path: "menu", Component: AllMenu },
      { path: "favorite", Component: Favorite },
      { path: "offers", Component: MenuOffers },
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
          { path: "settings", Component: Settings },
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
