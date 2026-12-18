import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";

import useAuthQuery from "modules/authModules/hook";
import profileModulesQuery from "modules/profileModules/hook";

import { uploadImage } from "utils/uploadImage";
import LoadingFallback from "components/LoadingFallBack";
import Popup from "components/Popup";

import {
  ageLabel,
  budgetLabel,
  catColorLabel,
  companionshipLabel,
  dogColorLabel,
  housingLabel,
  lifestyleTagLabel,
  regionLabel,
  sizeLabel,
  speciesLabel,
} from "types/labelTypes";

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-[#FAF7F5] p-2.5 text-slate-800 outline-none transition focus:border-pink-300 focus:ring-2 focus:ring-pink-100";

const labelClass = "mb-1.5 block text-sm font-medium text-slate-600";

const defaultFormData = {
  region: "",
  housingType: "",
  hasBalconyProtection: false,
  experienceYears: 0,
  dailyCompanionshipTime: "2_to_4",
  monthlyBudget: "3000_5000",
  preferredSpecies: "dog",
  preferredAge: "adult",
  preferredColor: "yellow_brown",
  preferredSize: "any",
  lifestyleTags: [],
  notes: "",
};

function colorsForSpecies(species) {
  return species === "cat" ? catColorLabel : dogColorLabel;
}

function colorForSpecies(species, color) {
  const colors = colorsForSpecies(species);
  return Object.hasOwn(colors, color) ? color : Object.keys(colors)[0];
}

function SectionTitle({ children }) {
  return (
    <h3 className="text-base font-bold text-pink-600 sm:text-lg">{children}</h3>
  );
}

function EditProfile({ setIsEditing }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isSaving, setIsSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [formData, setFormData] = useState(defaultFormData);
  const { mutateAsync: updateProfile } = profileModulesQuery.updateProfile();

  const {
    data: userProfile,
    isPending,
    isError,
    error,
  } = useAuthQuery.getUserProfile();

  useEffect(() => {
    if (!userProfile) return;

    const next = {
      ...defaultFormData,
      ...userProfile.profile_data,
      lifestyleTags: Array.isArray(userProfile.profile_data?.lifestyleTags)
        ? userProfile.profile_data.lifestyleTags
        : [],
    };
    next.preferredColor = colorForSpecies(
      next.preferredSpecies,
      next.preferredColor,
    );

    setFormData(next);
    setDisplayName(userProfile.display_name || "");
    setAvatarUrl(userProfile.avatar_url || "");
  }, [userProfile]);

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

  const handleAvatarChange = async (event) => {
    try {
      if (!userProfile?.id) throw new Error("找不到個人資料，請重新登入");

      const url = await uploadImage(event, {
        bucket: "coffee_meets_beagle_avatars",
        path: (file) =>
          `${userProfile.id}/avatar-${Date.now()}.${file.name.split(".").pop()}`,
        setUploading,
        upsert: false,
      });

      if (!url) return;

      await updateProfile({ id: userProfile.id, avatar_url: url });
      setAvatarUrl(url);
    } catch (err) {
      console.error("照片流程失敗:", err);
      alert(err.message);
    }
  };

  const toggleLifestyleTag = (tag) => {
    setFormData((prev) => {
      const tags = prev.lifestyleTags || [];
      const next = tags.includes(tag)
        ? tags.filter((t) => t !== tag)
        : [...tags, tag];
      return { ...prev, lifestyleTags: next };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (uploading || isSaving) return;
    setIsSaving(true);
    try {
      if (!userProfile?.id) throw new Error("找不到個人資料，請重新登入");

      await updateProfile({
        id: userProfile.id,
        display_name: displayName.trim(),
        profile_data: formData,
        avatar_url: avatarUrl,
      });

      await queryClient.invalidateQueries({ queryKey: ["get", "userProfile"] });
      alert("個人與理想寵物資料儲存成功！");
      setIsEditing(false);
    } catch (err) {
      console.error("儲存失敗:", err.message);
      alert("儲存失敗：" + err.message);
    } finally {
      setIsSaving(false);
    }
  };

  if (isSaving) return <LoadingFallback />;

  return (
    <div className="mx-auto mt-6 pb-10 max-w-lg px-4 sm:px-0">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
        <div className="h-2 w-full bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300" />

        <form onSubmit={handleSave} className="space-y-5 p-6 sm:p-8">
          <h2 className="text-center text-xl font-bold text-slate-800">
            編輯領養人檔案與理想寵物
          </h2>

          {/* 基本資料 */}
          <div>
            <label className={labelClass}>顯示名稱 (Display Name)</label>
            <input
              type="text"
              value={displayName}
              required
              className={fieldClass}
              disabled
            />
          </div>

          <div className="flex items-center gap-4">
            <div className="h-28 w-28 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF7F5] sm:h-32 sm:w-32">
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
              <p className="text-sm font-medium text-slate-600">個人照片</p>
              <label className="mt-2 inline-flex cursor-pointer items-center justify-center rounded-xl bg-pink-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-pink-600">
                {uploading ? "上傳中..." : "選擇照片"}
                <input
                  type="file"
                  accept="image/*"
                  className="sr-only"
                  onChange={handleAvatarChange}
                  disabled={uploading}
                />
              </label>
            </div>
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          {/* 居住環境 */}
          <div className="space-y-4">
            <SectionTitle>🏠 居住環境與安全防護</SectionTitle>

            <div>
              <label className={labelClass}>居住地區</label>
              <select
                value={formData.region || ""}
                onChange={(e) =>
                  setFormData({ ...formData, region: e.target.value })
                }
                className={fieldClass}
              >
                <option value="">請選擇</option>
                {Object.entries(regionLabel).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className={labelClass}>居住型態</label>
              <select
                value={formData.housingType || ""}
                onChange={(e) =>
                  setFormData({ ...formData, housingType: e.target.value })
                }
                className={fieldClass}
              >
                <option value="">請選擇</option>
                {Object.entries(housingLabel).map(([key, value]) => (
                  <option key={key} value={key}>
                    {value}
                  </option>
                ))}
              </select>
            </div>

            <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-[#FAF7F5] p-3 transition hover:border-pink-200">
              <input
                type="checkbox"
                checked={Boolean(formData.hasBalconyProtection)}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    hasBalconyProtection: e.target.checked,
                  })
                }
                className="mt-0.5 h-4 w-4 accent-pink-500"
              />
              <span className="text-sm font-medium text-slate-700">
                陽台與窗戶皆有做好防護網（防墜安全）
              </span>
            </label>
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          {/* 陪伴與照護 */}
          <div className="space-y-4">
            <SectionTitle>⏱️ 陪伴時間與照護準備</SectionTitle>

            <div>
              <label className={labelClass}>養寵物經驗 (年)</label>
              <input
                type="number"
                min="0"
                value={formData.experienceYears ?? 0}
                onChange={(e) =>
                  setFormData({
                    ...formData,
                    experienceYears: Number(e.target.value),
                  })
                }
                className={fieldClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>每日可陪伴時間</label>
                <select
                  value={formData.dailyCompanionshipTime || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      dailyCompanionshipTime: e.target.value,
                    })
                  }
                  className={fieldClass}
                >
                  <option value="">請選擇</option>
                  {Object.entries(companionshipLabel).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>每月預算範圍</label>
                <select
                  value={formData.monthlyBudget || ""}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      monthlyBudget: e.target.value,
                    })
                  }
                  className={fieldClass}
                >
                  <option value="">請選擇</option>
                  {Object.entries(budgetLabel).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          {/* 理想毛孩 */}
          <div className="space-y-4">
            <SectionTitle>🐾 心目中的理想毛孩</SectionTitle>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>物種</label>
                <select
                  value={formData.preferredSpecies}
                  onChange={(e) => {
                    const preferredSpecies = e.target.value;
                    setFormData({
                      ...formData,
                      preferredSpecies,
                      preferredColor: colorForSpecies(
                        preferredSpecies,
                        formData.preferredColor,
                      ),
                    });
                  }}
                  className={fieldClass}
                >
                  {Object.entries(speciesLabel).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>年齡層</label>
                <select
                  value={formData.preferredAge}
                  onChange={(e) =>
                    setFormData({ ...formData, preferredAge: e.target.value })
                  }
                  className={fieldClass}
                >
                  {Object.entries(ageLabel).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div
              className={
                formData.preferredSpecies === "dog"
                  ? "grid grid-cols-1 gap-4 sm:grid-cols-2"
                  : ""
              }
            >
              <div>
                <label className={labelClass}>花色</label>
                <select
                  value={formData.preferredColor}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      preferredColor: e.target.value,
                    })
                  }
                  className={fieldClass}
                >
                  {Object.entries(
                    colorsForSpecies(formData.preferredSpecies),
                  ).map(([key, value]) => (
                    <option key={key} value={key}>
                      {value}
                    </option>
                  ))}
                </select>
              </div>

              {formData.preferredSpecies === "dog" && (
                <div>
                  <label className={labelClass}>體型</label>
                  <select
                    value={formData.preferredSize || "any"}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        preferredSize: e.target.value,
                      })
                    }
                    className={fieldClass}
                  >
                    {Object.entries(sizeLabel).map(([key, value]) => (
                      <option key={key} value={key}>
                        {value}
                      </option>
                    ))}
                  </select>
                </div>
              )}
            </div>
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          {/* 個性與生活風格 */}
          <div className="space-y-4">
            <SectionTitle>🌿 個性與生活風格</SectionTitle>

            <div>
              <div className={labelClass}>
                <p>個性／生活標籤（可複選）</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {Object.entries(lifestyleTagLabel).map(([key, value]) => {
                  const selected = (formData.lifestyleTags || []).includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => toggleLifestyleTag(key)}
                      className={`rounded-full border px-3 py-1.5 text-sm font-medium transition ${
                        selected
                          ? "border-pink-500 bg-pink-50 text-pink-600"
                          : "border-slate-200 bg-[#FAF7F5] text-slate-600 hover:border-pink-200"
                      }`}
                    >
                      {selected ? `✓ ${value}` : value}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label className={labelClass}>自我介紹或對毛孩的期望</label>
              <textarea
                rows={4}
                value={formData.notes || ""}
                onChange={(e) =>
                  setFormData({ ...formData, notes: e.target.value })
                }
                placeholder="例如：我是朝九晚五上班族，周末喜歡宅在家，想找一隻脾氣好、能和原住貓一起玩的毛孩…"
                className={`${fieldClass} resize-y`}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={uploading}
            className="w-full rounded-xl bg-pink-500 p-3 font-bold text-white transition hover:bg-pink-600 disabled:opacity-60"
          >
            儲存設定
          </button>

          <button
            type="button"
            onClick={() => setIsEditing(false)}
            className="w-full rounded-xl border border-slate-200 bg-[#FAF7F5] p-3 font-bold text-slate-600 transition hover:border-slate-300 hover:bg-slate-100"
          >
            返回
          </button>
        </form>
      </div>
    </div>
  );
}

export default EditProfile;
