import { Link } from "react-router";
import Item from "./Item";
import { useProductFeatured } from "@/features/menu/hooks";
import { ChevronLeft } from "lucide-react";
import { useMemo } from "react";

export default function SectionChangeSticky({
  categoryKey,
}: {
  categoryKey: string;
}) {
  const { data: productFeatured, isLoading } = useProductFeatured({
    categoryKey,
  });

  const Products = useMemo(
    () =>
      productFeatured?.data.map((product) => (
        <Item product={product} key={product.id} />
      )),
    [productFeatured],
  );

  if (isLoading) {
    return <ProductCardSkeleton />;
  }

  return (
    <>
      <div className="flex justify-between py-4">
        <h1 className="font-bold">منتجات مختارة</h1>{" "}
        <Link to={"menu"} className="font-bold text-sm flex items-center gap-2">
          عرض الكل <ChevronLeft size={12} />{" "}
        </Link>{" "}
      </div>
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {Products}
      </section>
    </>
  );
}

export function ProductCardSkeleton() {
  return (
    <section className="grid mt-4 grid-cols-2 sm:grid-cols-3 gap-4">
      {Array.from({ length: 4 }).map((_, i) => (
        <div
          key={i}
          className="animate-pulse overflow-hidden rounded-2xl bg-white shadow-sm"
        >
          <div className="aspect-4/3 w-full bg-gray-200" />
          <div className="space-y-2 p-3">
            <div className="h-4 w-3/4 rounded bg-gray-200" />
            <div className="h-3 w-full rounded bg-gray-200" />
            <div className="h-4 w-1/3 rounded bg-gray-200" />
          </div>
        </div>
      ))}
    </section>
  );
}
