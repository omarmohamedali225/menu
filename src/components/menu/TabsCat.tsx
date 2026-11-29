// import { useCategories, useMenu } from "@/features/menu/hooks";
// // import type { CategoriesType } from "@/types/Products";
// import { Tabs } from "antd";
// import { useEffect, useMemo, useRef, useState } from "react";
// import { Grip } from "lucide-react";
// import { Link } from "react-router";
// export default function TabsCat() {
//   const [activeId, setActiveId] = useState<null | string>(null);
//   const visibleSet = useRef(new Set<Element>());
//   const isClickScrolling = useRef(false);

//   const { data: categories, isLoading: categoriesLoad } = useCategories();
//   const { data: products } = useMenu();
//   useEffect(() => {
//     const interSection = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((e) => {
//           if (e.isIntersecting) visibleSet.current.add(e.target);
//           else visibleSet.current.delete(e.target);
//         });
//         const visible = Array.from(visibleSet.current).sort(
//           (a, b) =>
//             a.getBoundingClientRect().top - b.getBoundingClientRect().top,
//         );
//         const target = visible[visible.length - 1];

//         if (target) {
//           const id = target.getAttribute("data-category");
//           if (id && !isClickScrolling.current) {
//             setActiveId(id);
//           }
//         }
//       },
//       {
//         threshold: 0.25,
//         rootMargin: "0px 0px",
//       },
//     );

//     document.querySelectorAll("[data-category]").forEach((e) => {
//       interSection.observe(e);
//     });

//     return () => {
//       interSection.disconnect();
//     };
//   }, [categoriesLoad]);

//   //عشان لما يضغط هو ويعمل سكرول ميحسبش كله يستني لغايه م يوقف يعمنا
//   useEffect(() => {
//     const onScrollEnd = () => (isClickScrolling.current = false);
//     window.addEventListener("scrollend", onScrollEnd);
//     return () => window.removeEventListener("scrollend", onScrollEnd);
//   }, []);

//   // handleTabs
//   const dataTabs = useMemo(() => {
//     const counts = new Map();
//     for (const p of products ?? []) {
//       counts.set(p.category_id, (counts.get(p.category_id) ?? 0) + 1);
//     }

//     return [{ key: "all", label: "جميع الأصناف" }].concat(
//       ...(categories
//         ?.filter((c) => c.is_available && (counts.get(c.id) ?? 0) > 0)
//         .map((cat) => {
//           return {
//             key: cat.slug ?? String(cat.slug),
//             label: cat.name ?? "",
//           };
//         }) ?? []),
//     );
//   }, [categories, products]);

//   // function HandleTapClick(key: string) {
//   //   setActiveId(key);
//   //   isClickScrolling.current = true;
//   //   document
//   //     .querySelector(`[data-category="${key}"]`)
//   //     ?.scrollIntoView({ behavior: "smooth", block: "start" });
//   // }

//   return (
//     <div className="bg-gray-50 sticky top-20 z-50">
//       <div className="flex justify-between py-4">
//         <h1 className="font-bold">تسوق حسب القسم</h1>{" "}
//         <Link to={"/menu/"} className="font-bold text-sm">
//           عرض الكل (0){" "}
//         </Link>{" "}
//       </div>
//       {dataTabs && (
//         <Tabs
//           activeKey={activeId ? activeId : dataTabs[0]?.key}
//           // onTabClick={HandleTapClick}
//           onTabClick={(e,i)=>{
//             console.log(e,i)
//           }}
//           items={dataTabs}
//           direction="rtl"
//           classNames={{
//             indicator: "hidden",
//             header: "mb-0!",
//             item: "[&_.ant-tabs-tab-btn]:font-bold! [&_.ant-tabs-tab-btn]:text-[12px]! [&_.ant-tabs-tab-btn]:text-primary! [&.ant-tabs-tab-active_.ant-tabs-tab-btn]:bg-[#B5122B]! [&.ant-tabs-tab-active_.ant-tabs-tab-btn]:text-white! [&_.ant-tabs-tab-btn]:px-2 [&_.ant-tabs-tab-btn]:py-1 [&_.ant-tabs-tab-btn]:rounded-xl  [&_.ant-tabs-tab-btn]:hover:text-[#00875A]!",
//           }}
//         />
//       )}
//     </div>
//   );
// }
