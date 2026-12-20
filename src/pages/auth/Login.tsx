import { supabase } from "@/lib/supabase";
import { Form, Input } from "antd";
import { useEffect, useState } from "react";
import { FaGoogle } from "react-icons/fa";
import Register from "./Register";
export default function Login() {
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);
  const [error, setError] = useState(false);
  const [success, setSuccess] = useState(false);

  const [isLogin, setIsLogin] = useState(true);

  async function handleSubmit({
    email,
    password,
  }: {
    email: string;
    password: string;
  }) {
    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    setLoading(false);
    if (error) {
      setError(true);
      throw error;
    }
    setSuccess(true);
  }

  useEffect(() => {
    function showPage(e: PageTransitionEvent) {
      if (e.persisted) setGoogleLoading(false);
    }
    addEventListener("pageshow", showPage);
    return () => removeEventListener("pageshow", showPage);
  }, []);

  const handleShowLogin = () => {
    setIsLogin(true);
  }

  return (
    // <div className="relative">
      <div className="relative perspective-distant w-full h-screen flex items-center justify-center bg-gray-100">
        <div
          style={{ transform: isLogin ? "rotateY(0)" : "rotateY(-180deg)" }}
          className="absolute backface-hidden transition-transform duration-1000 w-full max-w-md p-5 border-t-3 shadow border-primary rounded"
        >
          <h1 className="text-center">اهلا بيك في المنصة</h1>
          <p className="text-center mb-5 text-[11px]">ادارة منيو تسهل عليك</p>
          <Form layout="vertical" onFinish={handleSubmit}>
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
                { min: 6, message: "كلمة المرور اقل حاجه 6 حروف" },
              ]}
              label={"كلمة السر"}
            >
              <Input placeholder="*******" />
            </Form.Item>
            <button
              disabled={loading}
              className="bg-[#AB081D] text-white bg-linear-to-r px-2 py-1 rounded outline-0 hover:bg-red-500 flex items-center gap-1 transition-colors m-w-20"
            >
              تسجيل دخول
              {loading && (
                <span className="w-4 h-4 border-2 border-l-transparent block rounded-full animate-spin"></span>
              )}
            </button>
          </Form>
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
          <p
            onClick={() => setIsLogin(false)}
            className="text-center text-[11px] cursor-pointer"
          >
            {/* <Link to={"/register"}>ليس لديك منيو؟ سجل الان </Link> */}
            ليس لديك منيو؟ سجل الان{" "}
          </p>
          {success && (
            <p className="text-center text-[11px]">
              بعتنالك رسالة فيها معرف التسجيل اتحقق منها وهتتحول تلقائي للمنيو
              الخاص بك
            </p>
          )}
          {error && (
            <p className="text-center text-[11px]">الايميل او كلمة السر غلط</p>
          )}
        </div>
        <Register isLogin={isLogin} handleShowLogin={handleShowLogin} />
      </div>
    // </div>
  );
}
