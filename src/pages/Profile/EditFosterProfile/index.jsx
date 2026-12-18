import { useEffect, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";

import useAuthQuery from "modules/authModules/hook";
import profileModulesQuery from "modules/profileModules/hook";

import { uploadImage } from "utils/uploadImage";
import LoadingFallback from "components/LoadingFallBack";

import { adopterRequirementsLabel, regionLabel } from "types/labelTypes";

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-[#FAF7F5] p-2.5 text-slate-800 outline-none transition focus:border-pink-300 focus:ring-2 focus:ring-pink-100";

const labelClass = "mb-1.5 block text-sm font-medium text-slate-600";

const defaultFormData = {
  region: "",
  requirements: [],
  bio: "",
};

function SectionTitle({ children }) {
  return (
    <h3 className="text-base font-bold text-pink-600 sm:text-lg">{children}</h3>
  );
}

function EditFosterProfile({ setIsEditing }) {
  const queryClient = useQueryClient();
  const [isSaving, setIsSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [displayName, setDisplayName] = useState("");
  const [avatarUrl, setAvatarUrl] = useState("");
  const [formData, setFormData] = useState(defaultFormData);
  const { mutateAsync: updateProfile } = profileModulesQuery.updateProfile();
  const { data: userProfile } = useAuthQuery.getUserProfile();

  useEffect(() => {
    if (!userProfile) return;

    setFormData({
      ...defaultFormData,
      ...userProfile.profile_data,
      requirements: Array.isArray(userProfile.profile_data?.requirements)
        ? userProfile.profile_data.requirements
        : [],
      bio: userProfile.profile_data?.bio || "",
      region: userProfile.profile_data?.region || "",
    });
    setDisplayName(userProfile.display_name || "");
    setAvatarUrl(userProfile.avatar_url || "");
  }, [userProfile]);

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

  const toggleRequirement = (key) => {
    setFormData((prev) => {
      const list = prev.requirements || [];
      const next = list.includes(key)
        ? list.filter((item) => item !== key)
        : [...list, key];
      return { ...prev, requirements: next };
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
        avatar_url: avatarUrl,
        profile_data: {
          ...(userProfile.profile_data || {}),
          region: formData.region,
          requirements: formData.requirements,
          bio: formData.bio.trim(),
        },
      });

      await queryClient.invalidateQueries({ queryKey: ["get", "userProfile"] });
      alert("送養人資料儲存成功！");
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
            編輯送養人資料
          </h2>

          <div>
            <label className={labelClass}>顯示名稱</label>
            <input
              type="text"
              value={displayName}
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

          <div className="space-y-4">
            <SectionTitle>📍 所在地區</SectionTitle>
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
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          <div className="space-y-4">
            <SectionTitle>📌 送養基本要求</SectionTitle>
            <div>
              <p className={labelClass}>對領養人的要求（可複選）</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(adopterRequirementsLabel).map(
                  ([key, value]) => {
                    const selected = (formData.requirements || []).includes(
                      key,
                    );
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => toggleRequirement(key)}
                        className={`rounded-full border px-3 py-1.5 text-left text-sm font-medium transition ${
                          selected
                            ? "border-pink-500 bg-pink-50 text-pink-600"
                            : "border-slate-200 bg-[#FAF7F5] text-slate-600 hover:border-pink-200"
                        }`}
                      >
                        {selected ? `✓ ${value}` : value}
                      </button>
                    );
                  },
                )}
              </div>
            </div>
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          <div className="space-y-4">
            <SectionTitle>📝 中途自介</SectionTitle>
            <div>
              <label className={labelClass}>自我介紹</label>
              <textarea
                rows={4}
                value={formData.bio || ""}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
                placeholder="例如：我是北部中途，長期照顧幼貓與成貓，重視家訪與後續追蹤…"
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

export default EditFosterProfile;
