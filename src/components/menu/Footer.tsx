import { useProfile } from "@/features/menu/hooks";
import { Tooltip } from "antd";
import { motion } from "motion/react";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";
export default function Footer() {
  const { data: profile } = useProfile();
  return (
    <div className="bg-primary mt-3 p-4 pb-25 md:pb-4">
      <div className="flex gap-2 items-center">
        <motion.img
          animate={{ rotate: 360 }}
          transition={{
            repeat: 1,
            duration: 2,
            ease: "linear",
            type: "spring",
          }}
          src="/gandofly.webp"
          alt="Logo"
          className="w-8 h-8 md:w-14 md:h-14 rounded-full"
        />
        <div className="flex-1 min-w-0">
          <h1 className="text-sm md:text-xl font-bold text-white">
            {profile?.name}
          </h1>
          <p className="font-medium truncate text-[9px] md:text-[11px] text-gray-500">
            أشهى الأكلات المصرية الطازجة.
          </p>
        </div>
        <ul className="flex gap-2">
          <Tooltip title={"facebook"}>
            <li className="bg-gray-50/30 text-white p-2 rounded-full hover:bg-gray-50/40 cursor-pointer">
              <FaFacebook />
            </li>
          </Tooltip>
          <Tooltip title={"whatsapp"}>
            <li className="bg-gray-50/30 text-white p-2 rounded-full hover:bg-gray-50/40 cursor-pointer">
              <FaWhatsapp />
            </li>
          </Tooltip>
          <Tooltip title={"instagram"}>
            <li className="bg-gray-50/30 text-white p-2 rounded-full hover:bg-gray-50/40 cursor-pointer">
            <FaInstagram />
            </li>
          </Tooltip>
        </ul>
      </div>
      <hr className="my-2 text-gray-500" />
      <p className="font-medium truncate text-[9px] md:text-[11px] text-gray-500">
        © 2026 {profile?.name}. جميع الحقوق محفوظة.
      </p>
    </div>
  );
}
