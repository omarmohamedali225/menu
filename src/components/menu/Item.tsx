// import Button from "@/components/Button";
import { motion } from "motion/react";
import { useEffect, useState, type MouseEvent } from "react";
import Details from "./Details";
// import { useCartStorage } from "@/hooks/useCartStorage";
import type { ProductWithCategories } from "@/features/menu/api";
import useBack from "@/hooks/useBack";
import { message } from "antd";
import { useCartStorage } from "@/hooks/useCartStorage";
import { NumberAr } from "@/helpers/helper";
import { FaCartPlus } from "react-icons/fa";
// import type { CartType } from "@/types/Products";
import { ImageURL } from "./../../../constant/index";

export default function Item({ product }: { product: ProductWithCategories }) {
  // const { t } = useTranslation();
  const [selectProduct, setSelectProduct] =
    useState<ProductWithCategories | null>(null);
  useEffect(() => {
    document.body.style.overflow = selectProduct ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [selectProduct]);

  const { addEventModal } = useBack(!!selectProduct, () =>
    setSelectProduct(null),
  );

  const { addItem } = useCartStorage();
  // const exist = data.find((e) => e.id === product.id && e.type === "product");

  return (
    <>
      <motion.div
        onClick={() => {
          if (!product.is_available) return message.info("المنتج غير متوفر");
          setSelectProduct(product);
          addEventModal();
        }}
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white flex flex-col rounded-2xl select-none group border border-gray-200 border-primary-100 hover:translate-0.5 transition-transform shadow"
      >
        {!product.image_url ? (
          <div className="flex w-full h-full items-center justify-center bg-gray-100 text-gray-400">
            <svg
              className="h-12 w-12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 15.75l5.16-5.16a2.25 2.25 0 013.18 0l5.16 5.16m-1.5-1.5l1.41-1.41a2.25 2.25 0 013.18 0l2.34 2.34M3.75 21h16.5a1.5 1.5 0 001.5-1.5V4.5a1.5 1.5 0 00-1.5-1.5H3.75a1.5 1.5 0 00-1.5 1.5v15a1.5 1.5 0 001.5 1.5z"
              />
            </svg>
          </div>
        ) : (
          <div className="relative aspect-1 rounded-t-2xl shrink-0 overflow-hidden">
            <img
              src={`${ImageURL}${product.image_url}`}
              className="w-full h-full aspect-square object-cover transition-transform"
              alt={"image-" + product?.name}
              loading="lazy"
            />
            <div className="w-full h-full border"></div>
            {!product.is_available && (
              <span className="absolute flex-1 top-2 left-2 bg-red-200 text-red-950 px-2 py-1 text-[10px] rounded">
                مش متوفر
              </span>
            )}
            {product.extras.filter((e) => e.is_available).length > 0 && (
              <span className="absolute flex-1 bottom-2 right-2 bg-[#FBEACB] text-[#7A2E00] px-2 py-1 text-[10px] rounded">
                إضافات متاحة
              </span>
            )}
          </div>
        )}
        <div className="p-2 flex flex-col flex-1  space-y-2">
          <h1>{product.name}</h1>
          {/* {product.extras.filter((e) => e.is_available).length > 0 && (
            <p className="text-[10px] bg-[#FBEACB] text-[#7A2E00] w-fit py-1 px-2 text-sm rounded-2xl tracking-wider">
              إضافات متاحة
            </p>
          )} */}
          {!product.is_available && (
            <span className="bg-red-300 max-w-fit text-red-950 px-2 py-1 text-[10px] rounded">
              مش متوفر
            </span>
          )}
          <div className="mt-auto">
            <h2 className="text-lg text-primary font-extrabold">
              {NumberAr(product.price)}{" "}
              <small className="font-normal text-xs">ج.م</small>
            </h2>

            {product.extras.length > 0 ? (
              <Btn />
            ) : (
              <Btn
                status={product.is_available ?? false}
                onClick={(e) => {
                  e.stopPropagation();

                  addItem({
                    id: product.id,
                    quantity: 1,
                    type: "product",
                    extra: [],
                  });
                }}
              />
              // <button
              //   onClick={(e) => {
              //     e.stopPropagation();
              //     if (!product.is_available)
              //       return message.info("المنتج غير متوفر");

              //     addItem({
              //       id: product.id,
              //       quantity: 1,
              //       type: "product",
              //       extra: [],
              //     });
              //   }}
              //   className="float-end min-w-11 w-max h-11 flex items-center justify-center  border-primary border-2 px-1 py-0.5 rounded-lg text-primary cursor-pointer hover:bg-primary hover:text-white transition-colors duration-150"
              // >
              //   {/* {exist?.quantity ? (
              //     "اتضاف منه " + NumberAr(exist?.quantity)
              //   ) : (
              //   )} */}
              //   <FaCartPlus size={15} />
              //   {/* <small>{NumberAr(exist?.quantity)}</small> */}
              // </button>
            )}
          </div>
        </div>
      </motion.div>

      {/* model */}
      {selectProduct && (
        <Details
          product={selectProduct}
          onclick={() => {
            setSelectProduct(null);
          }}
        />
      )}
    </>
  );
}

function Btn({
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
