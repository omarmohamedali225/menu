import { sendTelegram } from "@/helpers/telegram";
import { supabase } from "@/lib/supabase";
import { Form, Input } from "antd";
import { useEffect, useState } from "react";
import { FaGoogle } from "react-icons/fa";

export default function Register({
  isLogin,
  handleShowLogin,
}: {
  isLogin: boolean;
  handleShowLogin: () => void;
}) {
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  async function handleSubmit({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) {
    setLoading(true);
    // const { error } = await supabase.auth.signInWithOtp({
    //   email,
    //   options: {
    //     emailRedirectTo: window.location.origin + "/dashboard",
    //   },
    // });
    const { error } = await supabase.auth.signUp({
      email,
      password,
    });
    setLoading(false);
    if (error) {
      setError(error.message);
      throw error;
    }
    setSuccess(true);

    const time = new Date().toLocaleString("ar-EG", {
      timeZone: "Africa/Cairo",
      dateStyle: "short",
      timeStyle: "short",
    });

    sendTelegram(`🍽 منيو جديد اتعمل في السيستم
الوقت: ${time}
الحالة: غير مفعّل ⛔`);
  }

  useEffect(() => {
    function showPage(e: PageTransitionEvent) {
      if (e.persisted) setGoogleLoading(false);
    }
    addEventListener("pageshow", showPage);
    return () => removeEventListener("pageshow", showPage);
  }, []);
  return (
    <div
      style={{ transform: !isLogin ? "rotateY(0)" : "rotateY(180deg)" }}
      className="absolute backface-hidden transition-transform duration-1000 border-t-3 w-full max-w-md p-5 border-primary rounded shadow"
    >
      <h1 className="text-center">تسجيل منيو جديد</h1>
      <p className="text-center mb-5 text-[11px]">ادارة منيو تسهل عليك</p>
      {!success && (
        <Form
          layout="vertical"
          initialValues={{ email: "" }}
          onFinish={handleSubmit}
        >
          <Form.Item
            name={"email"}
            rules={[
              { required: true, message: "الايميل مطلوب" },
              { type: "email", message: "الايميل غير صالح" },
            ]}
            label={"البريد الالكتروني"}
          >
            <Input placeholder="omar@gmail.com" />
          </Form.Item>
          <Form.Item
            name={"password"}
            rules={[
              { required: true, message: "كلمة السر مطلوبة" },
              { min: 6, message: "لازم مش اقل من 6 حروف" },
            ]}
            label={"كلمة السر"}
          >
            <Input placeholder="*******" />
          </Form.Item>
          <button
            disabled={loading}
            className="bg-[#AB081D] text-white bg-linear-to-r px-2 py-1 rounded outline-0 hover:bg-red-500 flex items-center gap-1 transition-colors m-w-20"
          >
            إنشاء منيو
            {loading && (
              <span className="w-4 h-4 border-2 border-l-transparent block rounded-full animate-spin"></span>
            )}
          </button>
        </Form>
      )}
        {error && (
          <p className="text-center text-[11px]">
            {error}
            {/* حدث خطا في التسجيل اعد المحاولة مجددا */}
          </p>
        )}
      <button
        disabled={googleLoading}
        className="bg-white flex items-center justify-center gap-2 shadow p-2 w-full border border-gray-200 my-4"
        onClick={async () => {
          setGoogleLoading(true);
          await supabase.auth.signInWithOAuth({
            provider: "google",
            options: {},
          });
        }}
      >
        {googleLoading ? (
          <span className="mx-auto w-6 h-6 border-2 border-l-transparent block rounded-full animate-spin"></span>
        ) : (
          <>
            <FaGoogle />
            تسجيل عبر جوجل
          </>
        )}
      </button>
      <p onClick={handleShowLogin} className="text-center text-[11px] cursor-pointer">
        {/* <Link to={"/"}> */}
        هل لديك منيو؟ سجل الان
        {/* </Link> */}
      </p>
      {success && (
        <p className="text-center text-[11px]">
          بعتنالك رسالة فيها معرف التسجيل اتحقق منها وهتتحول تلقائي للمنيو الخاص
          بك
        </p>
      )}
    </div>
  );
}
