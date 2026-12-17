import { message } from "antd";
import { useEffect, useState, type MouseEvent } from "react";
import { FaCartPlus } from "react-icons/fa";

export default function ButtonAdd({
  onClick,
  status,
}: {
  onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
  status?: boolean;
}) {
  const [active, setActive] = useState(false);
  const [time, setTime] = useState(3);
  useEffect(() => {
    if (time <= 0) return;
    const t = setInterval(() => {
      setTime((prev) => {
        if (prev <= 1) {
          clearInterval(t);
          setActive(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(t);
  }, [active]);

  const start = () => {
    setTime(3);
    setActive(true);
  };
  return (
    <button
      onClick={(e) => {
        if (onClick) {
          e.stopPropagation();
          if (!status) {
            return message.info("المنتج غير متوفر");
          }
          start();
          onClick(e);
        }
      }}
      data-active={active}
      className="group data-[active=true]:w-full float-end relative overflow-hidden w-11 h-11  border-primary border-2 px-1 py-0.5 rounded-lg text-primary cursor-pointer hover:bg-primary hover:text-white transition-[width] duration-150"
    >
      <span className="absolute inset-0 group-data-[active=true]:opacity-0 h-full flex items-center justify-center">
        <FaCartPlus size={15} />
      </span>
      <span className="absolute inset-0 opacity-0 translate-y-3.5 scale-75 group-data-[active=true]:opacity-100 flex items-center justify-center group-data-[active=true]:translate-y-0 transition-transform">
        تمت الاضافة {time}
      </span>
    </button>
  );
}