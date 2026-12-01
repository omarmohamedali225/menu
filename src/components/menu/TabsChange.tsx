import { useCategories } from "@/features/menu/hooks";
import { Tabs } from "antd";
import { useMemo, useState } from "react";
import SectionChange from "./SectionChange";

export default function TabsChange() {
  const { data: categories } = useCategories();
  const [select, setSelect] = useState("all");
  const data = useMemo(() => {
    return [{ key: "all", label: "جميع الأصناف والمنتجات" }].concat(
      ...(categories
        ?.filter((c) => c.is_available)
        .map((cat) => {
          return {
            key: cat.id ?? String(cat.id),
            label: cat.name ?? "",
          };
        }) ?? []),
    );
  }, [categories]);


  const CategoryName = useMemo(() => {
    return data.find((e) => e.key === select)?.label ?? "";
  }, [select, data]);
  return (
    <div>
      {/* <div className="flex justify-between py-4 z-10">
        <h1 className="font-bold">تسوق حسب القسم</h1>{" "}
        <Link to={"menu/"} className="font-bold text-sm">
          عرض الكل ({data.length ?? 0}){" "}
        </Link>{" "}
      </div> */}
      {data && (
        <Tabs
          activeKey={select ? select : data[0]?.key}
          // onTabClick={HandleTapClick}
          onTabClick={(e) => {
            setSelect(e);
            console.log(e);
          }}
          items={data}
          direction="rtl"
          classNames={{
            indicator: "hidden",
            header: "mb-0!",
            item: "[&_.ant-tabs-tab-btn]:font-bold! [&_.ant-tabs-tab-btn]:text-[12px]! [&_.ant-tabs-tab-btn]:text-primary! [&.ant-tabs-tab-active_.ant-tabs-tab-btn]:bg-[#B5122B]! [&.ant-tabs-tab-active_.ant-tabs-tab-btn]:text-white! [&_.ant-tabs-tab-btn]:px-2 [&_.ant-tabs-tab-btn]:py-1 [&_.ant-tabs-tab-btn]:rounded-xl  [&_.ant-tabs-tab-btn]:hover:text-[#00875A]!",
          }}
        />
      )}
      <SectionChange categoryKey={select} CategoryName={CategoryName} />
    </div>
  );
}
