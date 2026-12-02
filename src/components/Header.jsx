import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Sparkles, User, Menu, X, PawPrint, LogOut } from "lucide-react";
import useAuthQuery from "modules/authModules/hook";
import defaultAvatar from "../assets/images/default-avatar.svg";

export default function Header({ onSignOut }) {
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { data: userProfile } = useAuthQuery.getUserProfile();
  console.log(userProfile);

  const adaptNavLinks = [
    {
      name: "AI探索毛孩",
      onClick: () => navigate({ to: "/explore" }),
      isHot: true,
    },
    { name: "緣分清單", onClick: () => navigate({ to: "/ai-match" }) },
  ];

  const fosterNavLinks = [
    {
      name: "我的送養清單",
      onClick: () => navigate({ to: "/foster-dashboard" }),
    },
    {
      name: "領養申請審核列表",
      onClick: () => navigate({ to: "/foster-dashboard" }),
    },
  ];

  const navLinks =
    userProfile?.role === "foster" ? fosterNavLinks : adaptNavLinks;

  return (
    <header className="sticky top-0 z-50 w-full border-b border-pink-100 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* 1. 左側：品牌 Logo 區 */}
          <a
            onClick={() => navigate({ to: "/" })}
            className="flex items-center gap-2.5 group"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-pink-500 to-rose-400 flex items-center justify-center text-white shadow-md shadow-pink-500/20 group-hover:scale-105 transition-transform">
              <PawPrint className="w-5 h-5 fill-current" />
            </div>
            <div className="flex flex-col">
              <span className="font-extrabold text-lg tracking-tight text-slate-800 leading-none">
                Coffee Meets <span className="text-pink-500">Beagle</span>
              </span>
              <span className="text-[11px] font-medium text-slate-400 tracking-wider mt-0.5">
                AI PET MATCHING
              </span>
            </div>
          </a>

          {/* 2. 中間：桌面版導覽連結 */}
          {userProfile && (
            <nav className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  onClick={link.onClick}
                  className="relative text-sm font-semibold text-slate-600 hover:text-pink-500 transition-colors flex items-center gap-1.5 py-2 cursor-pointer"
                >
                  {link.isHot && (
                    <span className="inline-flex items-center gap-0.5 px-1 py-0.5 text-[10px] font-bold text-amber-400">
                      <Sparkles className="w-3 h-3 fill-current" />
                    </span>
                  )}
                  {link.name}
                </a>
              ))}
            </nav>
          )}

          {/* 3. 右側：會員互動 / CTA 按鈕區 */}
          <div className="hidden md:flex items-center gap-3">
            {userProfile && (
              // 已登入狀態
              <div className="flex items-center gap-3">
                <a
                  onClick={() => navigate({ to: "/profile" })}
                  className="flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border border-slate-200 hover:border-pink-300 hover:bg-pink-50/50 transition-all cursor-pointer"
                >
                  <div className="size-7 shrink-0 rounded-full object-cover bg-pink-100 overflow-hidden">
                    <img
                      src={userProfile.avatar_url || defaultAvatar}
                      alt="User Avatar"
                      className="size-full object-cover"
                    />
                  </div>

                  <span className="text-sm font-semibold text-slate-700 max-w-[100px] truncate">
                    {userProfile.display_name || "認養人檔案"}
                  </span>
                </a>

                <button
                  onClick={onSignOut}
                  className="p-2 text-slate-400 hover:text-slate-600 rounded-full transition-colors"
                  title="登出"
                >
                  <LogOut className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* 手機版漢堡選單按鈕 */}
          {userProfile && (
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="p-2 rounded-xl text-slate-600 hover:text-pink-500 hover:bg-pink-50 transition-colors"
              >
                {mobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* 手機版展開抽屜選單 */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white border-b border-pink-100 px-4 pt-2 pb-5 space-y-2 shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              onClick={link.onClick}
              className="flex items-center justify-between px-3 py-2.5 rounded-xl text-base font-semibold text-slate-700 hover:text-pink-500 hover:bg-pink-50 transition-colors cursor-pointer"
            >
              <span>{link.name}</span>
              {link.isHot && (
                <span className="px-2 py-0.5 text-xs font-bold bg-pink-500 text-white rounded-full">
                  AI 推薦
                </span>
              )}
            </a>
          ))}

          <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
            {userProfile && (
              <>
                <a
                  onClick={() => navigate({ to: "/profile" })}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-semibold text-slate-700 hover:bg-pink-50 cursor-pointer"
                >
                  <User className="w-5 h-5 text-pink-500" />
                  編輯個人與理想寵物條件
                </a>
                <button
                  onClick={onSignOut}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-xl text-base font-semibold text-rose-500 hover:bg-rose-50 w-full text-left"
                >
                  <LogOut className="w-5 h-5" />
                  登出帳號
                </button>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
