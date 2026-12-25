import { Drawer } from "@/components/dashboard/layouts/Drawer";
import DrawerContext, { useDrawer } from "@/contexts/OpenDrawer";
import { useProfile } from "@/features/dashboard/hooks";
import { supabase } from "@/lib/supabase";
import { Avatar, Dropdown, Flex } from "antd";
import { Menu } from "lucide-react";
import { useEffect } from "react";
import { Outlet } from "react-router";
import ActivateProfile from "../ActiveProfile";
import Spinner from "@/components/Spinner";
import MobileNav_dash from "../MobileNavBottomAdmin";
import useAuth from "@/hooks/useAuth";

export default function DashLayout() {
  const { data: profile, isLoading } = useProfile();
  const isActive = Boolean(profile?.name?.trim() && profile?.phone?.trim());
  if (isLoading) {
    return <Spinner />;
  }

  return (
    <Flex>
      <DrawerContext>
        <Drawer />
        <MobileNav_dash/>
        <div className="w-[calc(100%-240px)] max-md:w-full! mr-auto max-md:pb-16">
          <NavDash />
          <div className="mt-17.25"></div>
          {isActive ? <Outlet /> : <ActivateProfile />}
        </div>
      </DrawerContext>
    </Flex>
  );
}

function NavDash() {
  const { handlerOpen } = useDrawer();
  const { data } = useProfile();
  const {claims} = useAuth()
  useEffect(() => {
    if (!data) return;
    document.title = "منيو" + " | " + data?.name;
  }, [data]);
  return (
    <div className="fixed top-0 w-[calc(100%-240px)] max-md:w-full! z-10 bg-white p-5 flex items-center justify-between border-b-2 border-b-gray-100">
      <div className="flex gap-2">
        <Menu
          onClick={handlerOpen}
          className="md:hidden active:scale-95 cursor-pointer"
        />
        <h1 className="text-lg text-primary">لوحه التحكم</h1>
      </div>
      <Dropdown
        menu={{
          items: [
            {
              key: "info_name",
              label: (
                <span className="text-gray-500 text-xs">
                  اسم المنيو : {data?.name}
                </span>
              ),
              style: { cursor: "default", background: "transperant" },
              disabled: true,
            },
            {
              key: "info_id",
              label: (
                <span className="text-gray-500 text-xs">
                  المعرف : {data?.id}
                </span>
              ),
              style: { cursor: "default", background: "transperant" },
              disabled: true,
            },
            { type: "divider" },
            {
              key: 1,
              label: "خروج",
            },
          ],
          onClick: ({ key }) => {
            if (key === "1") {
              supabase.auth.signOut();
            }
          },
        }}
      >
        <Avatar className="cursor-pointer" src={claims?.user_metadata?.avatar_url} size={40}>{data?.name?.at(0)}</Avatar>
      </Dropdown>
    </div>
  );
}
