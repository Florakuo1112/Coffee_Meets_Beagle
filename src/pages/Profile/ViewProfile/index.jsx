import LoadingFallback from "components/LoadingFallBack";
import useAuthQuery from "modules/authModules/hook";
import { useNavigate } from "@tanstack/react-router";
import { PencilSparkles } from "lucide-react";

import {
  ageLabel,
  budgetLabel,
  catColorLabel,
  companionshipLabel,
  dogColorLabel,
  housingLabel,
  lifestyleTagLabel,
  sizeLabel,
  speciesLabel,
  regionLabel,
} from "types/labelTypes";

import Popup from "components/Popup";

function labelOf(labels, value) {
  if (!value) return "尚未填寫";
  return labels[value] || value;
}

function Field({ label, value }) {
  return (
    <div>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-1 text-slate-800">{value}</p>
    </div>
  );
}

function SectionTitle({ children }) {
  return (
    <h3 className="text-base font-bold text-pink-600 sm:text-lg">{children}</h3>
  );
}

export default function ViewProfile({ setIsEditing }) {
  const navigate = useNavigate();
  const {
    data: userProfile,
    isPending,
    isError,
    error,
  } = useAuthQuery.getUserProfile();

  if (isPending) return <LoadingFallback />;

  if (isError) {
    return (
      <Popup
        title="載入個人資料失敗"
        message={error?.message || "請重新登入後再試"}
        onConfirm={() => navigate({ to: "/login" })}
        confirmText="前往登入"
      />
    );
  }

  const displayName = userProfile?.display_name || "";
  const avatarUrl = userProfile?.avatar_url || "";
  const profile = userProfile?.profile_data || {};
  const lifestyleTags = Array.isArray(profile.lifestyleTags)
    ? profile.lifestyleTags
    : [];

  return (
    <div className="mx-auto mt-6 pb-10 max-w-lg px-4 sm:px-0">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
        <div className="h-2 w-full bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300" />

        <div className="space-y-5 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-xl font-bold text-slate-800">領養人檔案</h2>
            <button
              type="button"
              className="text-sm font-semibold text-pink-500 hover:text-pink-600"
              onClick={() => setIsEditing(true)}
            >
              <PencilSparkles className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF7F5]">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="個人照片"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-slate-400">
                  尚無照片
                </div>
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">領養人</p>
              <p className="text-xl font-bold text-slate-800">
                {displayName || "尚未設定名稱"}
              </p>
            </div>
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          <div className="space-y-4">
            <SectionTitle>🏠 居住環境與安全防護</SectionTitle>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="居住地區"
                value={labelOf(regionLabel, profile.region)}
              />
              <Field
                label="居住型態"
                value={labelOf(housingLabel, profile.housingType)}
              />
            </div>
            <Field
              label="防墜安全"
              value={
                profile.hasBalconyProtection
                  ? "陽台與窗戶已做好防護網"
                  : "尚未設定防護網"
              }
            />
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          <div className="space-y-4">
            <SectionTitle>⏱️ 陪伴時間與照護準備</SectionTitle>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="養寵物經驗"
                value={`${profile.experienceYears || 0} 年`}
              />
              <Field
                label="每日可陪伴時間"
                value={labelOf(
                  companionshipLabel,
                  profile.dailyCompanionshipTime,
                )}
              />
              <Field
                label="每月預算範圍"
                value={labelOf(budgetLabel, profile.monthlyBudget)}
              />
            </div>
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          <div className="space-y-4">
            <SectionTitle>🐾 心目中的理想毛孩</SectionTitle>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field
                label="物種"
                value={labelOf(speciesLabel, profile.preferredSpecies)}
              />
              <Field
                label="年齡層"
                value={labelOf(ageLabel, profile.preferredAge)}
              />
              <Field
                label="花色"
                value={labelOf(
                  profile.preferredSpecies === "cat"
                    ? catColorLabel
                    : dogColorLabel,
                  profile.preferredColor,
                )}
              />
              {profile.preferredSpecies === "dog" && (
                <Field
                  label="體型"
                  value={labelOf(sizeLabel, profile.preferredSize)}
                />
              )}
            </div>
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          <div className="space-y-4">
            <SectionTitle>🌿 個性與生活風格</SectionTitle>
            <div>
              <p className="text-sm font-medium text-slate-500">
                個性／生活標籤
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {lifestyleTags.length === 0 ? (
                  <p className="text-slate-800">尚未填寫</p>
                ) : (
                  lifestyleTags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-sm font-medium text-pink-600"
                    >
                      {lifestyleTagLabel[tag] || tag}
                    </span>
                  ))
                )}
              </div>
            </div>
            <Field
              label="自我介紹或對毛孩的期望"
              value={profile.notes || "尚未填寫"}
            />
          </div>
        </div>
      </section>
    </div>
  );
}
