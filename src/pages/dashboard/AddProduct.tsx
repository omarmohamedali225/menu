import AddCategory from "@/components/dashboard/AddCategory";
import AddExtra from "@/components/dashboard/AddExtra";
import Spinner from "@/components/Spinner";
import {
  useAddProduct,
  useCategories,
  useEdit,
  useExtras,
} from "@/features/dashboard/hooks";
import { NumberAr } from "@/helpers/helper";
import { Form, Input, message, Modal, Select, Upload } from "antd";
import { useMemo, useState } from "react";
import { FaCartPlus } from "react-icons/fa";

interface previewCard {
  img: File | null;
  name: string;
  price: string;
  isExtras?: boolean;
}

export default function AddProduct() {
  const [feilds, setFeilds] = useState<previewCard>({
    img: null,
    name: "",
    price: "0",
    isExtras: false,
  });
  const { mutateAsync: add, isPending, progress } = useAddProduct();
  const { data: categories } = useCategories();
  const { data: extras } = useExtras();
  const { mutateAsync: mutateExtra, isPending: loadExtra } = useEdit();

  const isLoad = isPending || loadExtra;

  const [form] = Form.useForm();

  const categoriesData = useMemo(() => {
    return categories?.map((c) => ({
      key: c.id,
      label: c.name,
      value: c.id,
    }));
  }, [categories]);

  const extrasData = useMemo(() => {
    return extras?.map((e) => ({
      key: e.id,
      label: e.name,
      value: e.id,
    }));
  }, [extras]);

  return (
    <div className="p-4">
      <h1>أضافة منتج جديد</h1>
      <h3 className="text-sm text-mute">اداره اسهل لنظام يفهمك</h3>
      <div className="md:flex gap-2 items-center mt-5 md:mt-0">
        <ItemFake
          img={feilds.img}
          name={feilds.name}
          isExtras={feilds.isExtras}
          price={feilds.price}
        />
        <Form
          form={form}
          initialValues={{
            name: null,
            price: null,
            category: null,
            extras: null,
          }}
          onFinish={async (val) => {
            try {
              const { id } = await add(
                {
                  name: val.name,
                  price: val.price,
                  category_id: val.category,
                  file: feilds.img,
                },
                {
                  onSuccess: () => {
                    message.success("نجح في رفع المنتج");
                  },
                },
              );

              const extras = val.extras ?? [];
              if (extras.length > 0) {
                await mutateExtra(
                  {
                    id: id,
                    extras: val.extras.map((e: number) => e),
                  },
                  {
                    onSuccess: () => {
                      message.success("نجح في رفع الأضافات");
                    },
                  },
                );
              }
              setFeilds({
                name: "",
                price: "",
                img: null,
              });
              form.resetFields();
            } catch {
              message.error("حدث خطأ");
            }
          }}
          layout="vertical"
          classNames={{ root: "flex-1" }}
        >
          <Form.Item className="flex-1" label={"صوره المنتج"}>
            <Upload
              accept="image/*"
              maxCount={1}
              listType="picture-card"
              beforeUpload={(file) => {
                setFeilds((prev) => ({ ...prev, img: file }));
                return false;
              }}
              onRemove={() => setFeilds((prev) => ({ ...prev, img: null }))}
            >
              رفع
            </Upload>
          </Form.Item>
          <Form.Item
            name={"name"}
            className="flex-1"
            label={"الاسم"}
            rules={[
              {
                required: true,
                min: 1,
                message: "اسم المنتج مطلوب",
              },
            ]}
          >
            <Input
              id="name"
              placeholder="كفته او كوارع مثلا"
              onChange={(e) =>
                setFeilds((prev) => ({ ...prev, name: e.target.value }))
              }
            />
          </Form.Item>
          <Form.Item
            name={"category"}
            className="flex-1"
            label={"التصنيف"}
            rules={[
              {
                required: true,
                message: "التصنيف مطلوب",
              },
            ]}
          >
            <Select
              showSearch={{ optionFilterProp: "label" }}
              id="category"
              placeholder="اختار تصنيف"
              options={categoriesData}
              placement="topLeft"
            />
          </Form.Item>
          {categoriesData?.length === 0 && (
            <p className="font-bold text-xs">مفيش تصنيفات متاحة</p>
          )}
          <AddCategory />
          <Form.Item name={"extras"} label={"اضافات"}>
            <Select
              labelInValue
              placeholder="سيبها فاضية لو مش عايز اضافات"
              options={extrasData}
              onChange={(e) =>
                setFeilds((prev) => ({
                  ...prev,
                  isExtras: e.length > 0,
                }))
              }
              mode="multiple"
            />
          </Form.Item>
          {extrasData?.length === 0 && (
            <p className="font-bold text-xs">مفيش اضافات متاحة</p>
          )}
          <AddExtra />
          <Form.Item
            name={"price"}
            className="flex-1"
            label={"السعر"}
            rules={[
              {
                required: true,
                message: "السعر مطلوب",
              },
            ]}
          >
            <Input
              id="price"
              type={"number"}
              placeholder="10 او 40 مثلا"
              onChange={(e) =>
                setFeilds((prev) => ({ ...prev, price: e.target.value }))
              }
            />
          </Form.Item>

          <button
            disabled={isLoad}
            type="submit"
            className="w-full flex justify-center gap-1 mt-2 border-primary border-2 px-2 py-1 rounded-lg text-primary cursor-pointer hover:bg-primary hover:text-white transition-colors duration-150"
          >
            اضافة صنف
            {isLoad && (
              <span className="w-6 h-6 border-2 border-l-transparent block rounded-full animate-spin"></span>
            )}
          </button>
        </Form>
      </div>
      {
        <Modal open={isLoad} closable={false} footer={false}>
          <Spinner />
          <h1 className="text-center">جاري رفع المنتج</h1>
          <p className="text-center">تم رفع {progress} %</p>
        </Modal>
      }
    </div>
  );
}

function ItemFake({ img, name, price, isExtras }: previewCard) {
  return (
    <div className="w-[50%] max-w-60 flex flex-col gap-2 mx-auto">
      <h1 className="font-bold text-center">عارض المنتج لايف</h1>
      <div className="bg-white  flex flex-col rounded-2xl select-none group border border-gray-200 border-primary-100 hover:translate-0.5 transition-transform shadow">
        <div className="relative aspect-1 rounded-t-2xl shrink-0 overflow-hidden">
          {img ? (
            <img
              src={URL.createObjectURL(img)}
              className="w-full h-full aspect-square object-cover transition-transform"
              alt={"image/" + name}
            />
          ) : (
            <div className="flex w-full h-full aspect-square items-center justify-center bg-gray-100 text-gray-400">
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
          )}
          {/* {!product.is_available && (
            <span className="absolute flex-1 top-2 left-2 bg-red-200 text-red-950 px-2 py-1 text-[10px] rounded">
              مش متوفر
            </span>
          )} */}
          {isExtras && (
            <span className="absolute flex-1 bottom-2 right-2 bg-[#FBEACB] text-[#7A2E00] px-2 py-1 text-[10px] rounded">
              إضافات متاحة
            </span>
          )}
        </div>
        <div className="p-2 flex flex-col flex-1  space-y-2">
          <h1>{name}</h1>
          {/* {product.extras.filter((e) => e.is_available).length > 0 && (
              <p className="text-[10px] bg-[#FBEACB] text-[#7A2E00] w-fit py-1 px-2 text-sm rounded-2xl tracking-wider">
                إضافات متاحة
              </p>
            )} */}
          {/* {!product.is_available && (
              <span className="bg-red-300 max-w-fit text-red-950 px-2 py-1 text-[10px] rounded">
                غير متوفر حاليا
              </span>
            )} */}
          <div className="mt-auto">
            <h2 className="text-lg text-primary font-extrabold">
              {NumberAr(price ?? 0)}{" "}
              <small className="font-normal text-xs">ج.م</small>
            </h2>

            <button className="float-end min-w-6 w-max h-6 flex items-center justify-center  border-primary border-2 px-1 py-0.5 rounded-lg text-primary cursor-pointer hover:bg-primary hover:text-white transition-colors duration-150">
              <FaCartPlus size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
