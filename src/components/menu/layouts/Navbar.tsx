import { useCart } from "@/contexts/CartContext";
import { BadgePercent, ShoppingCart } from "lucide-react";
import { motion } from "motion/react";
import { useCartStorage } from "@/hooks/useCartStorage";
import { NumberAr } from "@/helpers/helper";
import { useProfile } from "@/features/menu/hooks";
import { Link, useLocation } from "react-router";
import { FaHeart, FaWhatsapp } from "react-icons/fa";
import MenuMobile from "../MenuMobile";
import { Home, LucideLayoutDashboard } from "lucide-react";
import MobileNavBottom from "../MobileNavBottom";
import { ImageURL } from "../../../../constant";

export default function Navbar() {
  const { handlerOpen } = useCart();
  const { data } = useCartStorage();

  const { data: profile } = useProfile();

  const location = useLocation();

  const url = location.pathname.split("/")[2];

  return (
    <div className="sticky top-0 bg-white z-100 shadow-sm">
      <div className="max-w-4xl mx-auto py-3 px-4 border-b-amber-800">
        <div className="flex items-center justify-between gap-3">
          <div className="flex gap-2 items-center">
            <MenuMobile
              profileName={profile?.name ?? ""}
              logo={profile?.logo ?? ""}
            />
            <MobileNavBottom />
            <motion.img
              animate={{ rotate: 360 }}
              transition={{
                repeat: 1,
                duration: 2,
                ease: "linear",
                type: "spring",
              }}
              src={`${ImageURL}${profile?.logo}`}
              alt="Logo"
              className="w-8 h-8 md:w-14 md:h-14 rounded-full"
            />
            <div className="flex-1 min-w-0">
              <h1 className="text-sm md:text-xl font-bold text-primary">
                {profile?.name}
              </h1>
              <p className="font-medium truncate text-[9px] md:text-[11px] text-gray-500">
                {profile?.slogan}
              </p>
            </div>
          </div>
          <div className="hidden md:block">
            <ul className="flex gap-5">
              <li className="relative">
                {url === undefined && (
                  <motion.div
                    layoutId="underline"
                    className="absolute w-full -bottom-1 h-0.5 bg-[#B5122B] rounded-2xl"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                <Link
                  to={"/" + profile?.id}
                  className="text-sm flex items-center gap-1"
                >
                  <Home size={12} />
                  الرئيسية
                </Link>
              </li>
              <li className="relative">
                {url === "menu" && (
                  <motion.div
                    layoutId="underline"
                    className="absolute w-full -bottom-1 h-0.5 bg-[#B5122B] rounded-2xl"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                <Link
                  to={"/" + profile?.id + "/menu"}
                  className="text-sm flex items-center gap-1"
                >
                  <LucideLayoutDashboard size={12} />
                  كافة المنتجات
                </Link>
              </li>
              <li className="relative">
                {url === "offers" && (
                  <motion.div
                    layoutId="underline"
                    className="absolute w-full -bottom-1 h-0.5 bg-[#B5122B] rounded-2xl"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                <Link
                  to={"/" + profile?.id + "/offers"}
                  className="text-sm flex items-center gap-1"
                >
                  <BadgePercent size={12} />
                  العروض
                </Link>
              </li>
              <li className="relative">
                {url === "favorite" && (
                  <motion.div
                    layoutId="underline"
                    className="absolute w-full -bottom-1 h-0.5 bg-[#B5122B] rounded-2xl"
                    transition={{ type: "spring", stiffness: 500, damping: 35 }}
                  />
                )}
                <Link
                  to={"/" + profile?.id + "/favorite"}
                  className="text-sm flex items-center gap-1"
                >
                  <FaHeart size={12} />
                  المفضلة
                </Link>
              </li>
            </ul>
          </div>
          <div className="space-x-1 hidden md:flex">
            <Link
              to={`https://wa.me/+2${profile?.phone}`}
              target="_blank"
              className="flex items-center gap-1 text-[13px] border border-[#ECEEF1] hover:bg-[#ECEEF1] transition-colors py-1 px-2 rounded-md"
            >
              <FaWhatsapp size={17} className="text-primary" />
              واتساب
            </Link>
            <button
              className="flex items-center gap-2 bg-primary text-white px-2 rounded-md"
              onClick={handlerOpen}
            >
              <span className="relative inline">
                <ShoppingCart size={17} />
                {data.length > 0 && (
                  <span className="absolute -top-3 ltr:-left-4 rtl:-right-4 bg-white text-primary p-0.5 rounded-full min-w-4 h-4 text-[10px] flex justify-center items-center border border-primary">
                    {NumberAr(data.length)}
                  </span>
                )}
              </span>
              السلة
            </button>
          </div>
          <div className="space-x-1 flex md:hidden">
            {/* <Button text={t("btnChangeLocal")} onClick={handleLocal} /> */}
            <Link
              to={`https://wa.me/+2${profile?.phone}`}
              className="flex items-center gap-1 text-[13px] border border-[#ECEEF1] hover:bg-[#ECEEF1] transition-colors py-1 px-2 rounded-md"
            >
              <FaWhatsapp size={22} className="text-primary" />
            </Link>
            <button
              className="flex items-center gap-2 bg-primary text-white px-2 rounded-md"
              onClick={handlerOpen}
            >
              <span className="relative inline">
                <ShoppingCart size={22} />
                {data.length > 0 && (
                  <span className="absolute -top-3 ltr:-left-4 rtl:-right-4 bg-white text-primary p-0.5 rounded-full min-w-4 h-4 text-[10px] flex justify-center items-center border border-primary">
                    {NumberAr(data.length)}
                  </span>
                )}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
