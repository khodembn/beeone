import { useState, type FormEvent } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff, LockKeyhole, Phone, Hexagon } from "lucide-react";
import { authApi } from "../api/auth.api";
import { saveAuth } from "../../../lib/auth.storage";

function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError("");

    if (!identifier.trim() || !password) {
      setError("شماره موبایل یا ایمیل و رمز عبور را وارد کنید.");
      return;
    }

    try {
      setLoading(true);

      const result = await authApi.login({
        identifier: identifier.trim(),
        password,
      });

      saveAuth(result.token, result.user);

      const destination = location.state?.from?.pathname || "/dashboard";
      navigate(destination, { replace: true });
    } catch (err: any) {
      const status = err.response?.status;

      if (status === 401) {
        setError("شماره موبایل یا ایمیل و رمز عبور صحیح نیست.");
      } else if (status === 400) {
        setError("اطلاعات واردشده معتبر نیست.");
      } else if (!err.response) {
        setError("ارتباط با سرور برقرار نشد. اتصال شبکه را بررسی کنید.");
      } else {
        setError(err.response?.data?.message || "ورود انجام نشد. دوباره تلاش کنید.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      dir="rtl"
      className="min-h-screen bg-[#F2F4EC] flex items-center justify-center p-5"
    >
      <div className="w-full max-w-md">
        <div className="bg-white rounded-3xl shadow-xl shadow-[#173E2D]/10 p-7 sm:p-10">
          <div className="flex flex-col items-center mb-8">
            <div className="w-16 h-16 rounded-2xl bg-[#EAF1E8] flex items-center justify-center mb-4">
              <Hexagon size={38} className="text-[#214B36]" />
            </div>

            <h1 className="text-3xl font-bold text-[#214B36]">
              BeeOne
            </h1>

            <p className="text-sm text-gray-500 mt-2">
              سامانه هوشمند مدیریت زنبورستان
            </p>
          </div>

          <div className="mb-7">
            <h2 className="text-xl font-bold text-gray-800">
              خوش آمدید!
            </h2>
            <p className="text-sm text-gray-500 mt-2">
              برای ورود به حساب کاربری خود اطلاعات را وارد کنید.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                شماره موبایل یا ایمیل
              </label>

              <div className="relative">
                <Phone
                  size={19}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                />
                <input
                  type="text"
                  dir="auto"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="شماره موبایل یا ایمیل"
                  autoComplete="username"
                  className="w-full h-12 pr-11 pl-4 rounded-xl border border-gray-200 bg-[#FAFBF8] outline-none focus:border-[#315C40] focus:ring-2 focus:ring-[#315C40]/10 transition"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                رمز عبور
              </label>

              <div className="relative">
                <LockKeyhole
                  size={19}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="رمز عبور خود را وارد کنید"
                  autoComplete="current-password"
                  className="w-full h-12 pr-11 pl-12 rounded-xl border border-gray-200 bg-[#FAFBF8] outline-none focus:border-[#315C40] focus:ring-2 focus:ring-[#315C40]/10 transition"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                  aria-label={showPassword ? "مخفی کردن رمز" : "نمایش رمز"}
                >
                  {showPassword ? <EyeOff size={19} /> : <Eye size={19} />}
                </button>
              </div>
            </div>

            {error && (
              <div className="rounded-xl bg-red-50 border border-red-100 p-3 text-sm text-red-600">
                {error}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full h-12 rounded-xl bg-[#214B36] hover:bg-[#173B29] text-white font-bold transition disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? "در حال ورود..." : "ورود به حساب کاربری"}
            </button>
          </form>

          <div className="mt-8 text-center text-xs text-gray-400">
            BeeOne | مدیریت هوشمند زنبورستان
          </div>
        </div>
      </div>
    </main>
  );
}

export default LoginPage;
