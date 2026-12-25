import {
  BadgePercent,
  Home,
  LucideLayoutDashboard,
  ShoppingCart,
} from "lucide-react";
import { FaHeart } from "react-icons/fa";
import { Link, useLocation, useParams } from "react-router";
import { motion } from "motion/react";
import { useCartStorage } from "@/hooks/useCartStorage";
import { useCart } from "@/contexts/CartContext";

const navItems = [
  {
    id: 1,
    name: "الرئيسية",
    icon: <Home size={19} color="#0678EA" />,
    url: "/",
  },
  {
    id: 2,
    name: "أصناف",
    icon: <LucideLayoutDashboard size={19} color="#2BA449" />,
    url: "menu",
  },
  {
    id: 5,
    name: "العروض",
    icon: <BadgePercent size={19} color="#2BA449" />,
    url: "offers",
  },
  {
    id: 4,
    name: "السلة",
    icon: <ShoppingCart size={19} color="#2BA449" />,
    callback: true,
  },
  {
    id: 3,
    name: "المفضلة",
    icon: <FaHeart size={19} color="#E10E48" />,
    url: "favorite",
  },
];

export default function MobileNavBottom() {
  const { tenantId } = useParams();
  const { pathname } = useLocation();

  const { handlerOpen } = useCart();
  const { data } = useCartStorage();

  const uri = pathname.split("/")[2] || "/";

  return (
    <div className="fixed bottom-3 left-[50%] translate-x-[-50%] w-[90%] md:hidden">
      <ul className="flex justify-around items-center px-2 py-1 bg-white text-primary border border-gray-300 rounded-2xl">
        {navItems.map((e) =>
          !e.callback ? (
            <Link
              key={e.id}
              to={"/" + tenantId + "/" + e.url}
              className="text-sm flex items-center justify-center flex-col gap-1"
            >
              <li
                key={e.id}
                className="z-10 font-bold relative flex flex-col items-center"
              >
                {uri === e.url && (
                  <motion.span
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    layoutId="nav_mobile"
                    className="absolute -top-6 translate-x-[-50%] left-[50%] bg-white border-2 border-gray-400 rounded-full w-10 h-10 z-0"
                  />
                )}
                <motion.span
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  animate={{ y: uri === e.url ? -13 : 0 }}
                  className="z-10 block"
                >
                  {e.icon}
                </motion.span>
                {e.name}
              </li>
            </Link>
          ) : (
            <li
              onClick={handlerOpen}
              key={e.id}
              className="z-10 cursor-pointer font-bold relative flex flex-col items-center"
            >
              <span>
                <span className="absolute -top-3 ltr:-left-1 rtl:-right-1 bg-white text-primary p-0.5 rounded-full min-w-4 h-4 text-[10px] flex justify-center items-center border border-gray-300">
                  {data.length}
                </span>
                {e.icon}
              </span>
              {e.name}
            </li>
          ),
        )}
      </ul>
    </div>
  );
}
