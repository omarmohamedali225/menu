import ButtonAdd from "@/components/menu/ButtonAdd";
import type { OffersTypeApi } from "@/features/menu/api";
import { useOffer } from "@/features/menu/hooks";
import { NumberAr } from "@/helpers/helper";
import { useCartStorage } from "@/hooks/useCartStorage";

export default function MenuOffers() {
  const { data: offers } = useOffer();

  if (offers?.length === 0) {
    return <p className="text-center mt-2">لا يتوفر عروض متاحة في المنيو</p>;
  }

  return (
    <>
      <div className="flex justify-between py-4">
        <h1 className="font-bold">
          جميع العروض المتاحة{" "}
          <span className="text-[12px] text-gray-500 font-medium">
            {offers?.length} من العروض متاحة
          </span>
        </h1>{" "}
      </div>
      <section className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
        {offers?.map((offer) => (
          <ItemOffer offer={offer} />
        ))}
      </section>
    </>
  );
}

function ItemOffer({ offer }: { offer: OffersTypeApi }) {
  const { addItem } = useCartStorage();
  return (
    <div className="bg-white flex flex-col rounded-2xl select-none group border border-gray-200 border-primary-100 hover:translate-0.5 transition-transform shadow">
      <div className="flex relative aspect-3/2 items-center justify-center bg-gray-100 text-gray-400">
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
        <span className="absolute top-2 left-2 bg-accent px-2 rounded-2xl text-black/50 shadow">
          عرض علشانك
        </span>
      </div>
      <div className="p-2 flex flex-col flex-1  space-y-2">
        <h1 className="font-bold">{offer.title}</h1>
        <p className="text-sm text-mute font-semibold">{offer.description}</p>

        <div className="mt-auto">
          <h2 className="text-lg text-primary font-extrabold">
            {NumberAr(offer.price)}{" "}
            <small className="font-normal text-xs">ج.م</small>
          </h2>

          {/* <button
            onClick={(e) => {
              e.stopPropagation();
              addItem({
                id: offer.id,
                quantity: 1,
                type: "offer",
                extra: [],
              });
            }}
            className="float-end min-w-11 w-max h-11 flex items-center justify-center  border-primary border-2 px-1 py-0.5 rounded-lg text-primary cursor-pointer hover:bg-primary hover:text-white transition-colors duration-150"
          >
            <FaCartPlus size={15} />
          </button> */}
          <ButtonAdd
            status={offer.is_available}
            onClick={(e) => {
              e.stopPropagation();
              addItem({
                id: offer.id,
                quantity: 1,
                type: "offer",
                extra: [],
              });
            }}
          />
        </div>
      </div>
    </div>
  );
}
