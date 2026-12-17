import {
  BadgePercent,
  Home,
  Layers,
  Package,
  Plus,
  PlusCircle,
  Settings,
} from "lucide-react";
import { NavLink } from "react-router";
import { motion } from "motion/react";

const navItems = [
  {
    id: crypto.randomUUID(),
    url: "dashboard",
    name: "الرئيسية",
    icon: <Home />,
  },
  {
    id: crypto.randomUUID(),
    url: "dashboard/products",
    slug: "products",
    name: "المنتجات",
    icon: <Package />,
  },
  {
    id: crypto.randomUUID(),
    url: "dashboard/products/add",
    slug: "addProducts",
    name: "أضافة",
    icon: <Plus />,
  },
  {
    id: crypto.randomUUID(),
    url: "dashboard/categories",
    slug: "categories",
    name: "التصنيفات",
    icon: <Layers />,
  },
  {
    id: crypto.randomUUID(),
    url: "dashboard/extras",
    slug: "extras",
    name: "الأضافات",
    icon: <PlusCircle />,
  },
  {
    id: crypto.randomUUID(),
    url: "dashboard/offers",
    slug: "offers",
    name: "العروض",
    icon: <BadgePercent />,
  },
  {
    id: crypto.randomUUID(),
    url: "dashboard/settings",
    slug: "settings",
    name: "الإعدادات",
    icon: <Settings />,
  },
];

export default function MobileNav_dash() {
  return (
    <div className="fixed bottom-3 left-[50%] translate-x-[-50%] w-[90%] md:hidden z-10">
      <ul className="flex overflow-x-scroll [scrollbar-width:none]:hidden [&::-webkit-scrollbar]:hidden gap-x-10 px-2 py-1 justify-between bg-white text-primary border border-gray-300 rounded-2xl">
        {navItems.map((e) => (
          <li key={e.id} className="z-10 font-bold relative">
            <NavLink
              key={e.id}
              end
              to={"/" + e.url}
              className="text-sm flex items-center justify-center flex-col gap-1"
            >
              {({ isActive }) => (
                <div className="z-10 font-bold relative flex flex-col items-center">
                  {isActive && (
                    <motion.span
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                      layoutId="nav_mobile"
                      className="absolute top-0 border-2 -my-0.5 w-[calc(100%+10px)] h-[calc(100%+5px)] z-0"
                    >
                    </motion.span>
                  )}
                  <motion.span
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    // animate={{ y: isActive ? -13 : 0 }}
                    className="z-10 block"
                  >
                    {e.icon}
                  </motion.span>
                  {e.name}
                </div>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
