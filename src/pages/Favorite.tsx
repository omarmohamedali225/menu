import { Button } from "antd";
import { Heart } from "lucide-react";
import { FaHeart } from "react-icons/fa";
import { Link, useParams } from "react-router";

export default function Favorite() {
  const { tenantId } = useParams();
  return (
    <>
      <div className="flex justify-between items-center bg-white shadow border p-2 border-gray-100 rounded-xl">
        <div>
          <div className="flex items-center gap-2">
            <FaHeart className="bg-[#FEE2E2] text-[#EF4444] w-10 h-10 p-2 rounded-xl" />
            <h1 className="font-bold">المفضلة</h1>
            <h2 className="bg-[#FEE2E2] text-[#EF4444] px-2 py-1 rounded-xl text-[12px]">
              0منتج
            </h2>
          </div>
          <p className="text-[12px] mt-1 text-gray-500">
            الأصناف والمنتجات المحفوظة لتسهيل العودة إليها وطلبها لاحقاً
          </p>
        </div>
        <Button
          size="small"
          className="border border-[#EF4444]! text-[red]! text-[12px]! bg-[#FEE2E2]! hover:bg-red-500! hover:text-white!"
        >
          مسح الكل
        </Button>
      </div>
      <div className="mt-2 bg-white border border-dashed border-indigo-200 p-2 flex flex-col items-center justify-center gap-2 min-h-80 rounded-xl">
        <Heart className="text-red-600 bg-red-200 rounded-xl w-10 h-10 p-2 animate-bounce" />
        <h3 className="text-lg font-bold">قائمة المفضلة فارغة حالياً</h3>
        <p className="text-[12px] text-gray-500">
          لم تقم بحفظ أي منتجات بعد. تصفح تشكيلة منتجاتنا المتنوعة وأضف ما يعجبك
          للمفضلة بالضغط على علامة القلب!
        </p>
        <Button className="border border-primary! text-white! text-[12px]! bg-primary! hover:bg-primary/95!">
          <Link to={"/" + tenantId}>تصفح المنتجات الان</Link>
        </Button>
        {/* <Item product={}/> */}
      </div>
    </>
  );
}
