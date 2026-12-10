
import {
  LayoutDashboard,
  MapPinned,
  Hexagon,
  ClipboardList,
  Bug,
  Utensils,
  FlaskConical,
  Crown,
  Droplets,
  Settings,
  LogOut,
  X,
  Command,
} from "lucide-react";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const menuItems = [
  { label: "داشبورد", icon: LayoutDashboard, active: true },
  { label: "زنبورستان‌ها", icon: MapPinned },
  { label: "مدیریت کندوها", icon: Hexagon },
  { label: "بازدیدهای کندو", icon: ClipboardList },
  { label: "بیماری‌ها", icon: Bug },
  { label: "تغذیه", icon: Utensils },
  { label: "درمان‌ها", icon: FlaskConical },
  { label: "مدیریت ملکه‌ها", icon: Crown },
  { label: "برداشت عسل", icon: Droplets },
];

function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
        />
      )}

      <aside
        className={`
          fixed right-0 top-0 z-50 flex h-screen w-72 flex-col
          bg-[#24452F] text-white shadow-xl
          transition-transform duration-300
          lg:translate-x-0
          ${isOpen ? "translate-x-0" : "translate-x-full"}
        `}
      >
        {/* Brand */}
        <div className="flex h-20 items-center justify-between border-b border-white/10 px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2B936] text-[#24452F]">
              <Command size={27} />
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-wide">
                BeeOne
              </h1>
              <p className="text-xs text-white/60">
                Smart Beekeeping
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="rounded-lg p-2 hover:bg-white/10 lg:hidden"
            aria-label="بستن منو"
          >
            <X size={22} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-4 px-3 text-xs font-semibold text-white/40">
            منوی اصلی
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <button
                  key={item.label}
                  onClick={onClose}
                  disabled={!item.active}
                  className={`
                    flex w-full items-center gap-3 rounded-xl px-4 py-3
                    text-sm font-medium transition-all
                    ${
                      item.active
                        ? "bg-[#F2B936] text-[#24452F] shadow-md"
                        : "text-white/75 hover:bg-white/10 hover:text-white disabled:cursor-default"
                    }
                  `}
                >
                  <Icon size={20} />
                  <span>{item.label}</span>

                  {!item.active && (
                    <span className="mr-auto text-[10px] text-white/35">
                      به‌زودی
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="mt-8 border-t border-white/10 pt-6">
            <p className="mb-4 px-3 text-xs font-semibold text-white/40">
              تنظیمات
            </p>

            <button
              disabled
              className="flex w-full cursor-default items-center gap-3 rounded-xl px-4 py-3 text-sm text-white/75"
            >
              <Settings size={20} />
              تنظیمات سیستم
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-white/10 p-4">
          <div className="flex items-center gap-3 rounded-xl bg-white/5 p-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F2B936] text-lg">
              👨‍🌾
            </div>

            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">
                زنبوردار
              </p>
              <p className="text-xs text-white/50">
                حساب کاربری
              </p>
            </div>

            <LogOut size={19} className="text-white/50" />
          </div>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
