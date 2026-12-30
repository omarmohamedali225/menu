import { useProfile } from "@/features/menu/hooks";
import { motion } from "motion/react";
import { ImageURL } from "../../../constant/index";

export default function Header() {
  const { data: profile } = useProfile();

  return (
    <div className="relative select-none">
      {profile?.avatar_url ? (
        <motion.img
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          src={`${ImageURL}${profile?.avatar_url}`}
          fetchPriority="high"
          alt={"banner"}
          className="aspect-12/4 md:aspect-12/3 h-auto rounded-2xl object-cover"
        />
      ) : (
        <div className="w-full aspect-12/4 md:aspect-12/3 rounded-2xl bg-gray-200 animate-pulse" />
      )}
      <div className="absolute inset-0 bg-linear-to-r from-transparent from-10% to-black/50 rounded-2xl flex justify-center flex-col px-5 md:px-10 items-start">
        <motion.h1
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 1 }}
          className="text-white text-lg font-bold"
        >
          {profile?.name}
        </motion.h1>
        <motion.h2
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-white text-[12px] w-[80%]"
        >
          {profile?.description}
        </motion.h2>
        <ul className="">
          <li className="text-white text-[12px]">
            رقم التليفون : {profile?.phone}
          </li>
          {profile?.status ? (
            <li className="text-white text-[10px] shrink-0 bg-green-700 py-0.5 px-2 mt-1 flex items-center gap-2 rounded-full w-fit">
              مفتوح الان
              <span className="w-1 h-1 bg-green-300 animate-ping block rounded-full"></span>{" "}
            </li>
          ) : (
            <li className="text-white text-[10px] shrink-0 bg-red-700 py-0.5 px-2 mt-1 flex items-center gap-2 rounded-full w-fit">
              مغلق
              <span className="w-1 h-1 bg-red-300 block animate-ping rounded-full"></span>{" "}
            </li>
          )}
        </ul>
      </div>
    </div>
  );
}
