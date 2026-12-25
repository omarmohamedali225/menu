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
    icon: <Home size={16} />,
  },
  {
    id: crypto.randomUUID(),
    url: "dashboard/products",
    name: "المنتجات",
    icon: <Package size={16} />,
  },
  {
    id: crypto.randomUUID(),
    url: "dashboard/products/add",
    name: "أضافة",
    icon: <Plus size={16} />,
  },
  {
    id: crypto.randomUUID(),
    url: "dashboard/categories",
    name: "التصنيفات",
    icon: <Layers size={16} />,
  },
  {
    id: crypto.randomUUID(),
    url: "dashboard/extras",
    name: "الأضافات",
    icon: <PlusCircle size={16} />,
  },
  {
    id: crypto.randomUUID(),
    url: "dashboard/offers",
    name: "العروض",
    icon: <BadgePercent size={16} />,
  },
  {
    id: crypto.randomUUID(),
    url: "dashboard/settings",
    name: "الإعدادات",
    icon: <Settings size={16} />,
  },
];

export default function MobileNavBottomAdmin() {
  return <MobileNavBottom items={navItems} />;
}

interface ItemsNavMobile {
  id: string;
  url: string;
  name: string;
  icon: React.ReactElement;
}

function MobileNavBottom({ items }: { items: ItemsNavMobile[] }) {
  return (
    <div className="fixed bottom-0 left-[50%] translate-x-[-50%] w-full md:hidden z-100">
      <ul className="flex gap-x-10 overflow-x-auto  items-center scrollbar-none px-2 py-1 bg-white text-primary border border-gray-300">
        {items.map((e) => (
          <li key={e.id} className="z-10 relative flex flex-col items-center">
            <NavLink
              key={e.id}
              to={"/" + e.url}
              end
              className="text-sm flex items-center justify-center flex-col"
            >
              {({ isActive }) => (
                <>
                  {isActive && (
                    <motion.span
                      transition={{
                        type: "spring",
                        stiffness: 400,
                        damping: 30,
                      }}
                      layoutScroll
                      layoutId="nav_mobile"
                      className="absolute -top-1  translate-x-[-50%] left-[50%] from-primary to-transparent from-30% w-[calc(100%+20px)] h-full z-0 bg-linear-to-b"
                    />
                  )}
                  <motion.span
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                    // animate={{ y: isActive ? -13 : 0 }}
                    className="z-10 block bg-white rounded-full p-1"
                  >
                    {e.icon}
                  </motion.span>
                  {e.name}
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </div>
  );
}
