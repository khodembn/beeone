
import {
  Menu,
  Search,
  Bell,
  ChevronDown,
  Sun,
} from "lucide-react";

interface HeaderProps {
  onMenuClick: () => void;
}

function Header({ onMenuClick }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-[#E7EADF] bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      {/* Right section */}
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="rounded-xl p-2 text-[#24452F] hover:bg-[#F2F4EC] lg:hidden"
          aria-label="باز کردن منو"
        >
          <Menu size={25} />
        </button>

        <div>
          <h2 className="text-lg font-bold text-[#24452F]">
            پنل مدیریت
          </h2>
          <p className="hidden text-xs text-gray-400 sm:block">
            مدیریت هوشمند زنبورستان
          </p>
        </div>
      </div>

      {/* Left section */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Search */}
        <div className="hidden items-center gap-2 rounded-xl bg-[#F2F4EC] px-3 py-2.5 md:flex">
          <Search size={18} className="text-gray-400" />
          <input
            type="text"
            placeholder="جست‌وجو..."
            className="w-36 bg-transparent text-sm outline-none placeholder:text-gray-400 lg:w-48"
          />
        </div>

        {/* Date / Weather placeholder */}
        <div className="hidden items-center gap-2 rounded-xl bg-[#F2F4EC] px-3 py-2.5 xl:flex">
          <Sun size={19} className="text-[#E5A91D]" />
          <span className="text-xs text-[#526052]">
            روزی تازه برای زنبورستان
          </span>
        </div>

        {/* Notifications */}
        <button
          className="relative rounded-xl bg-[#F2F4EC] p-2.5 text-[#24452F] hover:bg-[#E9EDDF]"
          aria-label="اعلان‌ها"
        >
          <Bell size={21} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-[#F2F4EC]" />
        </button>

        {/* Profile */}
        <button className="flex items-center gap-2 rounded-xl p-1.5 hover:bg-[#F2F4EC]">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F2B936]/25 text-lg">
            👨‍🌾
          </div>

          <div className="hidden text-right sm:block">
            <p className="text-xs font-bold text-[#303830]">
              زنبوردار
            </p>
            <p className="text-[10px] text-gray-400">
              خوش آمدید
            </p>
          </div>

          <ChevronDown
            size={16}
            className="hidden text-gray-400 sm:block"
          />
        </button>
      </div>
    </header>
  );
}

export default Header;
