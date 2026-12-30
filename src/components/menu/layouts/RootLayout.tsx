import Cart from "@/components/menu/Cart";
import Navbar from "@/components/menu/layouts/Navbar";
import CartContext from "@/contexts/CartContext";
import { Outlet } from "react-router";
import StorageCartContext from "@/hooks/useCartStorage";
import { useExistTenant, useProfile } from "@/features/menu/hooks";
import { useEffect } from "react";
import Footer from "../Footer";
import { FavProvider } from "@/hooks/useFavorite";

export default function RootLayout() {
  const { data, isError, isLoading } = useExistTenant();
  const { data: profile, isLoading: loadProfile } = useProfile();

  useEffect(() => {
    document.title = "جاري التحميل...";
    if (!loadProfile) {
      document.title = "منيو | " + profile?.name;
    }
  }, [profile,loadProfile]);

  const isActive = Boolean(profile?.name?.trim() && profile?.phone?.trim());

  if (!isActive && !loadProfile) {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center">
        <h1 className="font-bold">المنيو مش مفعل دلوقتي</h1>
        <p>اتصل بصاحب المنيو وقوله لو تعرفه</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center gap-1 justify-center px-4">
        <span className="w-6 h-6 border-2 border-l-transparent block rounded-full animate-spin"></span>
        جاري تحميل المنيو
      </div>
    );
  }

  if (isError || data === false) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <p className="text-center text-lg">المنيو غير متوفر</p>
      </div>
    );
  }

  return (
    <CartContext>
      <StorageCartContext>
        <FavProvider>
          <Navbar />
          <Cart />
          <div className="max-w-4xl mx-auto pt-3 px-4 w-full flex-1">
            <Outlet />
          </div>
          <Footer />
        </FavProvider>
      </StorageCartContext>
    </CartContext>
  );
}
