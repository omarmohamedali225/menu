import { BadgePercent, Home, LucideLayoutDashboard, Menu } from "lucide-react";
import { FaHeart } from "react-icons/fa";
import { MdKeyboardArrowLeft } from "react-icons/md";
import { Link, useParams } from "react-router";
import { motion } from "motion/react";
import { Button, Modal } from "antd";
import { useState } from "react";
import { ImageURL } from "../../../constant";

export default function MenuMobile({ profileName,logo }: { profileName: string,logo:string }) {
  const [open, setOpen] = useState(false);
  const { tenantId } = useParams();

  return (
    <div className="md:hidden">
      <Button
        size="small"
        className="flex items-center gap-1 border! border-transparent! hover:bg-[#ECEEF1]! transition-colors py-1! px-2! rounded-md!"
        onClick={() => setOpen(true)}
      >
        <Menu size={22} />
      </Button>
      <Modal
        open={open}
        footer
        centered
        onCancel={() => setOpen(false)}
        maskTransitionName=""
        transitionName=""
        width={400}
        title={
          <div className="flex gap-2 items-center">
            <motion.img
              animate={{ rotate: 360 }}
              transition={{
                repeat: 1,
                duration: 2,
                ease: "linear",
                type: "spring",
              }}
              src={`${ImageURL}${logo}`}
              alt="Logo"
              className="w-10 h-10 rounded-full"
            />
            <div className="flex-1 min-w-0">
              <h1 className=" font-bold text-primary">{profileName}</h1>
              <p className="font-medium truncate text-[10px] text-[#92400e99]">
                جندوفلي في السي فود... ملوش حدود 🔥❤️
              </p>
            </div>
          </div>
        }
        classNames={{
          header: "bg-white! p-2!",
          container: "bg-[#ECEFF1]! p-0! rounded-xl! overflow-hidden",
          close: "w-2! h-2!",
          root: "rounded",
        }}
      >
        <div className="flex flex-col">
          <div className="m-3 rounded-2xl bg-white shadow overflow-hidden">
            <ul className="flex flex-col">
              <li className={"hover:bg-[#F1F1F3] p-2"}>
                <Link
                  to={"/" + tenantId}
                  onClick={() => setOpen(false)}
                  className="flex justify-between text-primary! items-center"
                >
                  <div className="flex gap-2 item-center font-main">
                    <Home
                      size={27}
                      className="bg-[#0678EA] p-1 rounded"
                      color="white"
                    />
                    الرئيسية
                  </div>
                  <MdKeyboardArrowLeft />
                </Link>
              </li>
              <hr className="text-gray-300" />
              <li className={"hover:bg-[#F1F1F3] p-2"}>
                <Link
                  to={"/" + tenantId + "/menu"}
                  onClick={() => setOpen(false)}
                  className="flex justify-between text-primary! items-center"
                >
                  <div className="flex gap-2 item-center font-main">
                    <LucideLayoutDashboard
                      size={27}
                      className="bg-[#2BA449] p-1 rounded"
                      color="white"
                    />
                    أصناف
                  </div>
                  <MdKeyboardArrowLeft />
                </Link>
              </li>
              <hr className="text-gray-300" />
              <li className={"hover:bg-[#F1F1F3] p-2"}>
                <Link
                  to={"/" + tenantId + "/offers"}
                  onClick={() => setOpen(false)}
                  className="flex justify-between text-primary! items-center"
                >
                  <div className="flex gap-2 item-center font-main">
                    <BadgePercent
                      size={27}
                      className="bg-[#2BA449] p-1 rounded"
                      color="white"
                    />
                    العروض
                  </div>
                  <MdKeyboardArrowLeft />
                </Link>
              </li>
              <hr className="text-gray-300" />
              <li className={"hover:bg-[#F1F1F3] p-2"}>
                <Link
                  onClick={() => setOpen(false)}
                  to={"/" + tenantId + "/favorite"}
                  className="flex justify-between text-primary! items-center"
                >
                  <div className="flex gap-2 item-center font-main">
                    <FaHeart
                      size={27}
                      className="bg-[#E10E48] p-1 rounded"
                      color="white"
                    />
                    المفضلة
                  </div>
                  <MdKeyboardArrowLeft />
                </Link>
              </li>
            </ul>
          </div>
          {/* <div className="m-3 rounded-2xl bg-white shadow overflow-hidden">
            <ul className="flex flex-col">
              <li className={"hover:bg-[#F1F1F3] p-2"}>
                <Link
                  to={"/"}
                  className="flex justify-between text-primary! items-center"
                >
                  <div className="flex gap-2 item-center font-main">
                    <IoMdPerson
                      size={27}
                      className="bg-[#A34ECF] p-1 rounded"
                      color="white"
                    />
                    طلباتي
                  </div>
                  <MdKeyboardArrowLeft />
                </Link>
              </li>
            </ul>
          </div> */}
        </div>
      </Modal>
    </div>
  );
}
