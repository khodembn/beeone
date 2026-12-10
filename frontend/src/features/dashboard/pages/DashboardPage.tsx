
import {
  ArrowLeft,
  Sparkles,
  MapPinned,
  Hexagon,
  Bug,
  FlaskConical,
  RefreshCw,
} from "lucide-react";

import { useDashboardSummary } from "../hooks/useDashboardSummary";

function DashboardPage() {
  const { data, isLoading, isError, refetch } = useDashboardSummary();

  const stats = [
    {
      title: "تعداد زنبورستان‌ها",
      value: data?.apiaryCount,
      icon: MapPinned,
      color: "bg-amber-50 text-amber-600",
    },
    {
      title: "تعداد کل کندوها",
      value: data?.hiveCount,
      icon: Hexagon,
      color: "bg-green-50 text-green-700",
    },
    {
      title: "بیماری‌های فعال",
      value: data?.activeDiseaseCount,
      icon: Bug,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "درمان‌های در حال انجام",
      value: data?.ongoingTreatmentCount,
      icon: FlaskConical,
      color: "bg-blue-50 text-blue-600",
    },
  ];

  return (
    <div className="mx-auto max-w-[1600px] space-y-6">

      {/* Welcome */}
      <section className="relative overflow-hidden rounded-3xl bg-[#24452F] p-6 text-white shadow-sm sm:p-8">
        <div className="relative z-10 max-w-xl">
          <div className="mb-4 flex items-center gap-2 text-[#F2B936]">
            <Sparkles size={19} />
            <span className="text-sm font-medium">
              مدیریت هوشمند زنبورستان
            </span>
          </div>

          <h1 className="text-2xl font-bold leading-relaxed sm:text-3xl">
            به BeeOne خوش آمدید! 🐝
          </h1>

          <p className="mt-3 text-sm leading-7 text-white/70 sm:text-base">
            تمام اطلاعات زنبورستان خود را در یک نگاه مدیریت کنید.
            از وضعیت کندوها تا بازدیدها و برداشت عسل.
          </p>

          <button className="mt-6 flex items-center gap-2 rounded-xl bg-[#F2B936] px-5 py-3 text-sm font-bold text-[#24452F] transition hover:bg-[#e4aa25]">
            مشاهده زنبورستان‌ها
            <ArrowLeft size={17} />
          </button>
        </div>

        <div className="pointer-events-none absolute -left-10 -top-20 h-64 w-64 rounded-full border-[35px] border-white/5" />
        <div className="pointer-events-none absolute -bottom-24 left-40 h-64 w-64 rounded-full border-[35px] border-[#F2B936]/10" />
        <div className="pointer-events-none absolute bottom-5 left-8 hidden text-8xl opacity-20 md:block">
          🐝
        </div>
      </section>

      {/* Statistics */}
      <section>
        <div className="mb-5 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-[#24452F]">
              نمای کلی زنبورستان
            </h2>
            <p className="mt-1 text-xs text-gray-500">
              آمار واقعی اطلاعات ثبت‌شده شما
            </p>
          </div>

          <button
            onClick={() => refetch()}
            disabled={isLoading}
            className="flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-xs text-[#24452F] shadow-sm hover:bg-gray-50 disabled:opacity-50"
          >
            <RefreshCw
              size={15}
              className={isLoading ? "animate-spin" : ""}
            />
            بروزرسانی
          </button>
        </div>

        {isError ? (
          <div className="rounded-2xl border border-red-100 bg-white p-6 text-center">
            <p className="font-semibold text-red-600">
              دریافت اطلاعات داشبورد ناموفق بود.
            </p>
            <p className="mt-2 text-sm text-gray-500">
              اتصال سرور و وضعیت ورود خود را بررسی کنید.
            </p>
            <button
              onClick={() => refetch()}
              className="mt-4 rounded-lg bg-[#24452F] px-5 py-2 text-sm text-white"
            >
              تلاش مجدد
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-[#E7EADF] bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="flex items-center justify-between">
                    <div className={`rounded-xl p-3 ${item.color}`}>
                      <Icon size={23} />
                    </div>
                  </div>

                  <p className="mt-5 text-sm text-gray-500">
                    {item.title}
                  </p>

                  <p className="mt-2 text-3xl font-bold text-[#24452F]">
                    {isLoading ? (
                      <span className="inline-block h-9 w-16 animate-pulse rounded-lg bg-[#F2F4EC]" />
                    ) : (
                      (item.value ?? 0).toLocaleString("fa-IR")
                    )}
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Additional statistics */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-[#E7EADF] bg-white p-6">
          <h3 className="font-bold text-[#24452F]">
            وضعیت کندوها
          </h3>

          <div className="mt-6 space-y-4">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-gray-500">کندوهای فعال</span>
                <span className="font-bold text-green-700">
                  {isLoading ? "..." : (data?.activeHiveCount ?? 0).toLocaleString("fa-IR")}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-green-600 transition-all"
                  style={{
                    width: `${
                      data && data.hiveCount > 0
                        ? (data.activeHiveCount / data.hiveCount) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="text-gray-500">کندوهای غیرفعال</span>
                <span className="font-bold text-gray-600">
                  {isLoading ? "..." : (data?.inactiveHiveCount ?? 0).toLocaleString("fa-IR")}
                </span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-gray-100">
                <div
                  className="h-full rounded-full bg-gray-400 transition-all"
                  style={{
                    width: `${
                      data && data.hiveCount > 0
                        ? (data.inactiveHiveCount / data.hiveCount) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-[#E7EADF] bg-white p-6">
          <h3 className="font-bold text-[#24452F]">
            عملکرد ماه جاری
          </h3>

          <div className="mt-6 grid grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#F2F4EC] p-4">
              <p className="text-xs text-gray-500">
                بازدیدهای ماهانه
              </p>
              <p className="mt-3 text-2xl font-bold text-[#24452F]">
                {isLoading
                  ? "..."
                  : (data?.monthlyVisitCount ?? 0).toLocaleString("fa-IR")}
              </p>
            </div>

            <div className="rounded-xl bg-[#FFF7E5] p-4">
              <p className="text-xs text-gray-500">
                مجموع برداشت عسل
              </p>
              <p className="mt-3 text-2xl font-bold text-[#A8750D]">
                {isLoading
                  ? "..."
                  : (data?.totalHarvest ?? 0).toLocaleString("fa-IR")}
              </p>
              <p className="mt-1 text-xs text-gray-400">
                کیلوگرم
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}

export default DashboardPage;
