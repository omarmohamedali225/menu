import Spinner from "@/components/Spinner";
import { useProfile, useUpdateProfile } from "@/features/dashboard/hooks";
import { Button, Form, Input } from "antd";

export default function Settings() {
  const { data: profile, isLoading } = useProfile();
  const { mutate: updateProfile, isPending } = useUpdateProfile();

  if (isLoading)
    return (
      <div className="flex justify-center">
        <Spinner />
      </div>
    );

  return (
    <div className="p-4">
      <h1 className="font-bold">الإعدادات العامة</h1>
      <p className="text-sm text-mute mt-2">اعدادات يتطلع عليها العميل</p>

      <Form
        onFinish={(val) => {
          updateProfile({
            data: {
              name: val.name,
              slogan: val.slogan,
              description: val.description,
              phone: val.phone,
            },
          });
        }}
        initialValues={{
          name: profile?.name,
          slogan: profile?.slogan,
          description: profile?.description,
          phone: profile?.phone,
        }}
        layout="vertical"
        classNames={{ root: "mt-6!" }}
      >
        {/* <Form.Item>
          <AvatarUpload />
        </Form.Item> */}
        <Form.Item label={"اسم المطعم"} name={"name"}>
          <Input placeholder="الكبير" />
        </Form.Item>
        <Form.Item
          label={"شعار المطعم"}
          name={"slogan"}
          help={"هيظهر تحت اسم المطعم"}
        >
          <Input placeholder="أشهى الأكلات المصرية الطازجة." />
        </Form.Item>
        <Form.Item
          label={"وصف المطعم"}
          name={"description"}
          help={"هيظهر في صوره البانر"}
        >
          <Input.TextArea placeholder="أشهى الأكلات المصرية الطازجة." />
        </Form.Item>
        <Form.Item label={"رقم التليفون"} name={"phone"}>
          <Input placeholder="01118466913" type={"number"} />
        </Form.Item>
        {/* <Form.Item label={"صوره الغلاف"}>
          <ImageUpload />
        </Form.Item> */}
        <Button
          disabled={isPending}
          htmlType="submit"
          className="w-full flex justify-center gap-1 mt-2 border-primary border-2 px-2 py-1 rounded-lg text-primary cursor-pointer hover:bg-primary hover:text-white transition-colors duration-150"
        >
          تحديث المعلومات
          {isPending && (
            <span className="w-6 h-6 border-2 border-l-transparent block rounded-full animate-spin"></span>
          )}
        </Button>
      </Form>
    </div>
  );
}

// function AvatarUpload() {
//   const [fileSet, setFileList] = useState<UploadFile[]>([
//     { url: "/public/logo.webp", uid: "-1", status: "done", name: "default" },
//   ]);

//   return (
//     <Upload
//       classNames={{ root: "mt-2!" }}
//       fileList={fileSet}
//       accept="image/*"
//       maxCount={1}
//       beforeUpload={(file) => {
//         setFileList([
//           {
//             url: URL.createObjectURL(file),
//             name: file.name,
//             uid: file.uid,
//             status: "done",
//           },
//         ]);
//         return false;
//       }}
//       listType="picture-card"
//       onRemove={() =>
//         setFileList([
//           {
//             url: "/public/logo.webp",
//             uid: "-1",
//             status: "done",
//             name: "default",
//           },
//         ])
//       }
//     >
//       تغير
//     </Upload>
//   );
// }
