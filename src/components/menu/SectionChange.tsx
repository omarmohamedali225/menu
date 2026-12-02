import { CircleCheckBig } from "lucide-react";
import Item from "./Item";
import { useProductsScroll } from "@/features/menu/hooks";
import { useEffect, useMemo, useRef } from "react";

export default function SectionChange({
  categoryKey,
  CategoryName,
}: {
  categoryKey: string;
  CategoryName: string;
}) {
  const {
    data: products,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
  } = useProductsScroll({ categoryKey });
  const loadRef = useRef<HTMLParagraphElement>(null);
  const stateRef = useRef({hasNextPage, fetchNextPage, isFetchingNextPage});
  const data = useMemo(() => {
    return products?.pages.flatMap((e) => e.data) ?? [];
  }, [products]);

  useEffect(() => {
    const el = loadRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const {hasNextPage, fetchNextPage, isFetchingNextPage} = stateRef.current
        if (entry.isIntersecting && !isFetchingNextPage && hasNextPage) {
          fetchNextPage();
        }
      },
      {
        rootMargin: "200px",
      },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [isLoading,data.length]);


  if (isLoading) {
    return <ProductCardSkeleton />;
  }
  return (
    <>
      <div className="flex justify-between py-4">
        <h1 className="font-bold">
          {CategoryName}{" "}
          <span className="text-[12px] text-gray-500 font-medium">
            {products?.pages[0].count} منتج متاح
          </span>
        </h1>{" "}
      </div>
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {data?.map((product) => (
          <Item product={product} key={product.id} />
        ))}
      </section>
      <div ref={loadRef} className="h-1" />
      {isFetchingNextPage && (
        <p className="flex items-center justify-center gap-1 mt-2 text-sm text-gray-400">
          <span className="w-4 h-4 border-2 border-l-transparent block rounded-full animate-spin"></span>
          جاري تحميل المزيد من المنتجات...
        </p>
      )}
      {!hasNextPage && !isLoading && (
        <p className="flex items-center justify-center gap-1 mt-2 text-sm text-gray-400">
          <CircleCheckBig size={16} className="text-green-600" />
          تم عرض جميع المنتجات المتاحة ({products?.pages[0]?.count} منتج)
        </p>
      )}
    </>
  );
}
export function ProductCardSkeleton() {
  return (
    <>
      <div className="flex mt-2 animate-pulse items-center gap-2 py-2">
        <div className="h-5 w-32 rounded bg-gray-200" />
        <div className="h-4 w-20 rounded bg-gray-200" />
      </div>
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
    </>
  );
}
