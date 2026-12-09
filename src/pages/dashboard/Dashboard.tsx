import CartHeader from "@/components/dashboard/CartHeader";
import {
  BadgePercent,
  Copy,
  CopyCheck,
  Layers,
  Package,
  PlusCircle,
} from "lucide-react";

import {
  useAllMenu,
  useCategories,
  useExtras,
  useOffer,
  useProfile,
} from "@/features/dashboard/hooks";
import { useMemo, useState } from "react";
import { Button, message } from "antd";
import { Link } from "react-router";

export default function Dashboard() {
  const { data: menu, isLoading: productsLoad } = useAllMenu();
  const { data: categories, isLoading: categoriesLoad } = useCategories();
  const { data: offers, isLoading: offersLoad } = useOffer();
  const { data: extras, isLoading: extrasLoad } = useExtras();

  const dataHeader = useMemo(() => {
    return [
      {
        id: 1,
        title: "المنتجات النشطة",
        count: menu?.length ?? 0,
        countAvailable: menu?.filter((m) => m.is_available).length ?? 0,
        url: "products",
        icon: (
          <div className="bg-green-500/40 w-8 h-8 mr-auto flex items-center justify-center rounded-full">
            <Package size={18} className="text-green-900" />
          </div>
        ),
        loading: productsLoad,
      },

      {
        id: 3,
        title: "التصنيفات النشطة",
        count: categories?.length ?? 0,
        countAvailable: categories?.filter((c) => c.is_available).length ?? 0,
        url: "categories",
        icon: (
          <div className="bg-yellow-500/40 w-8 h-8 mr-auto flex items-center justify-center rounded-full">
            <Layers size={18} className="text-yellow-900" />
          </div>
        ),
        loading: categoriesLoad,
      },

      {
        id: 5,
        title: "العروض",
        count: offers?.length ?? 0,
        countAvailable: offers?.filter((c) => c.is_available).length ?? 0,
        url: "offers",
        icon: (
          <div className="bg-fuchsia-500/40 w-8 h-8 mr-auto flex items-center justify-center rounded-full">
            <BadgePercent size={18} className="text-fuchsia-900 rotate-90" />
          </div>
        ),
        loading: offersLoad,
      },
      {
        id: 7,
        title: "الاضافات",
        count: extras?.length ?? 0,
        countAvailable: extras?.filter((c) => c.is_available).length ?? 0,
        url: "extras",
        icon: (
          <div className="bg-blue-500/40 w-8 h-8 mr-auto flex items-center justify-center rounded-full">
            <PlusCircle size={18} className="text-blue-900 rotate-90" />
          </div>
        ),
        loading: extrasLoad,
      },
    ];
  }, [
    menu,
    categories,
    offers,
    extras,
    productsLoad,
    categoriesLoad,
    offersLoad,
    extrasLoad,
  ]);

  const { data: profile } = useProfile();

  const [copy, setCopy] = useState(false);

  return (
    <div className="p-4 space-y-10">
      <div className="flex items-center justify-between mt-4">
        <div>
          <h1 className="text-xl font-semibold text-primary">مرحبا بك</h1>
          <h2 className="text-xs mt-1 text-mute">
            دي نظره سريعه علي نشاط متجرك واداره المنيو الخاص بيك 🤗.
          </h2>
        </div>
      </div>

      {/* shorts */}
      <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 z-10">
        {dataHeader.map((d) => (
          <CartHeader key={d.id} data={d} />
        ))}
      </div>
      <Link to={window.location.origin + "/" + profile?.id}>
        <Button className="mb-4">فتح المنيو</Button>
      </Link>
      <div
        className="bg-white hover:-translate-y-1 transition-transform shadow border border-gray-200 rounded-lg max-w-sm p-4 cursor-copy"
        onClick={() => {
          setCopy(true);
          navigator.clipboard.writeText(
            window.location.origin + "/" + profile?.id,
          );
          message.success("تم نسخ رابط المنيو");
        }}
      >
        <h1 className="text-lg flex items-center justify-between">
          رابط المنيو جاهز {!copy ? <Copy /> : <CopyCheck />}
        </h1>
        <h2 className="text-[11px]">اضغط اي مكان للنسخ</h2>
        <p className="text-[11px] mt-2">
          {window.location.origin}/{profile?.id}
        </p>
      </div>
    </div>
  );
}


