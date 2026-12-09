import { useProfile, useUpdateProfile } from "@/features/dashboard/hooks";
import { Button, Form, Input } from "antd";

export default function ActivateProfile() {
  const { data: profile } = useProfile();
  const { mutate: updateProfile, isPending: loadUpdateProfile } =
    useUpdateProfile();
  return (
    <div className="flex p-5! flex-col bg-white hover:-translate-y-1 transition-transform rounded-lg shadow border border-gray-200">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-[12px] text-mute">كمل خطوات تفعيل المنيو</h1>
          <h2 className="text-2xl font-bold text-primary"></h2>
          <Form
            layout="vertical"
            className="mt-4!"
            initialValues={{
              name: profile?.name ?? "",
              phone: profile?.phone ?? "",
            }}
            onFinish={(val) => {
              updateProfile({ data: { name: val.name, phone: val.phone } });
            }}
          >
            <Form.Item
              label={"اسم المنيو"}
              name={"name"}
              rules={[{ required: true, message: "مطلوب" }]}
              extra="ده هيظهر للمستخدم كعنوان خاص بيك"
            >
              <Input placeholder="المستعار" />
            </Form.Item>
            <Form.Item
              label={"رقم الهاتف"}
              name="phone"
              rules={[{ required: true, message: "مطلوب" }]}
              extra="رقم الهاتف بنستخدمه عشان نحول العملاء للواتس اب الخاص بيك"
            >
              <Input placeholder="01*" />
            </Form.Item>
            <Button htmlType="submit" disabled={loadUpdateProfile}>
              تفعيل
              {loadUpdateProfile && (
                <span className="w-4 h-4 border-2 border-l-transparent block rounded-full animate-spin"></span>
              )}
            </Button>
          </Form>
        </div>
      </div>
    </div>
  );
}
