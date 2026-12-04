import { useMemo } from "react";
import { Clock, Home, Sprout } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { profileSectionLabel, profileLabel } from "types/labelTypes";

const defaultMissingSections = [
  {
    key: "residentCondition",
    title: profileSectionLabel.residentCondition,
    icon: Home,
    iconClass: "bg-orange-50 text-orange-500",
  },
  {
    key: "careCondition",
    title: profileSectionLabel.careCondition,
    icon: Clock,
    iconClass: "bg-violet-50 text-violet-500",
  },
  {
    key: "personality",
    title: profileSectionLabel.personality,
    icon: Sprout,
    iconClass: "bg-emerald-50 text-emerald-500",
  },
];

function ProfileReminderCard({
  percent = 0,
  missingFields = {},
  isUserProfileLoading = false,
}) {
  const navigate = useNavigate();
  const safePercent = Math.min(Math.max(percent, 0), 100);

  // missingFields 不是空陣列的區塊，組成 { title, missingFields, icon, iconClass }
  const missingSections = useMemo(
    () =>
      defaultMissingSections
        .filter((section) => (missingFields[section.key] || []).length > 0)
        .map((section) => ({
          title: section.title,
          missingFields: missingFields[section.key],
          icon: section.icon,
          iconClass: section.iconClass,
        })),
    [missingFields],
  );

  return (
    !isUserProfileLoading && (
      <section className="overflow-hidden rounded-[28px] border border-pink-100 bg-white shadow-lg shadow-pink-100">
        <div className="h-2 w-full bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300" />

        <div className="space-y-5 px-5 py-5 sm:px-6">
          <div className="flex items-center justify-between gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-600">
              <span className="text-sm leading-none">📁</span>
              檔案完整度 {safePercent}%
            </span>
          </div>

          <div>
            <div className="h-2 overflow-hidden rounded-full bg-pink-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#F6339A] to-rose-400"
                style={{ width: `${safePercent}%` }}
              />
            </div>
          </div>

          <div>
            <h2 className="text-xl font-extrabold leading-snug text-slate-800">
              您的領養人檔案還沒填寫完整喔！
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-500">
              完整填寫生活條件與理想毛孩偏好，才能讓 AI
              為您精準評估飼養花費與契合度，並讓中途安心認識您。
            </p>
          </div>

          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-amber-600">
                ⚠️ 尚未填寫的項目
              </h3>
              <span className="text-xs font-medium text-slate-400">
                剩餘 {missingSections.length} 個區塊
              </span>
            </div>

            <ul className="space-y-3 min-h-[216px]">
              {missingSections.map((section) => {
                const Icon = section.icon;
                return (
                  <li
                    key={section.title}
                    className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white p-3"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${section.iconClass}`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-800">
                        {section.title}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-500">
                        {section.missingFields
                          .map((key) => profileLabel[key] || key)
                          .join("、")}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-semibold text-pink-500">
                      待補齊
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <button
            type="button"
            onClick={() => navigate({ to: "/profile" })}
            className="flex w-full items-center justify-center rounded-2xl bg-gradient-to-r from-[#F6339A] to-rose-400 py-3.5 text-base font-bold text-white shadow-md shadow-pink-500/30 transition hover:opacity-95"
          >
            前往編輯個人檔案 →
          </button>
        </div>
      </section>
    )
  );
}

export default ProfileReminderCard;
