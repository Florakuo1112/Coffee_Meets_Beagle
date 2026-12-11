import { useState } from "react";
import { Sparkles, X } from "lucide-react";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";

import petsModulesQuery from "modules/petsModules/hook";
import petAPIModulesQuery from "modules/petAPIModules/hook";
import useAuthQuery from "modules/authModules/hook";

import { uploadImage } from "utils/uploadImage";
import LoadingFallback from "components/LoadingFallBack";
import Popup from "components/Popup";
import NoPhoto from "components/NoPhoto";

import {
  catColorLabel,
  dogColorLabel,
  petStyleTagLabel,
  speciesLabel,
} from "types/labelTypes";

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-[#FAF7F5] p-2.5 text-slate-800 outline-none transition focus:border-pink-300 focus:ring-2 focus:ring-pink-100";

const labelClass = "mb-1.5 block text-sm font-medium text-slate-600";

const defaultFormData = {
  name: "",
  species: "dog",
  breed: "",
  color_pattern: "yellow_brown",
  gender: "",
  age: "",
  age_months: "",
  neutered: false,
  personality: [],
  image_url: [],
  bio: "",
  weight_kg: "",
  care_notes: "",
  is_adopted: false,
};

function colorsForSpecies(species) {
  return species === "cat" ? catColorLabel : dogColorLabel;
}

function colorForSpecies(species, color) {
  const colors = colorsForSpecies(species);
  const usable = Object.fromEntries(
    Object.entries(colors).filter(([key]) => key !== "any"),
  );
  return Object.hasOwn(usable, color) ? color : Object.keys(usable)[0];
}

function formatBreedValue(breed) {
  if (!breed) return "";
  if (typeof breed === "object") return breed.zh_name || "";
  return String(breed);
}

function petToFormData(pet) {
  if (!pet) return { ...defaultFormData, image_url: [], personality: [] };

  const species = pet.species || "dog";
  return {
    ...defaultFormData,
    name: pet.name || "",
    species,
    breed: formatBreedValue(pet.breed),
    color_pattern: colorForSpecies(species, pet.color_pattern || ""),
    gender: pet.gender || "",
    age: pet.age ?? "",
    age_months: pet.age_months ?? "",
    neutered: Boolean(pet.neutered),
    personality: Array.isArray(pet.personality) ? pet.personality : [],
    image_url: Array.isArray(pet.image_url)
      ? [...pet.image_url]
      : pet.image_url
        ? [pet.image_url]
        : [],
    bio: pet.bio || "",
    weight_kg: pet.weight_kg ?? "",
    care_notes: pet.care_notes || "",
    is_adopted: Boolean(pet.is_adopted),
  };
}

/** API 只接受圖檔：把已儲存的 image_url 轉成 File */
async function urlToImageFile(url, index) {
  const response = await fetch(url);
  if (!response.ok) throw new Error("無法讀取既有照片，請重新上傳後再辨識");

  const blob = await response.blob();
  const mime = blob.type || "image/jpeg";
  const ext = mime.split("/")[1] || "jpg";
  return new File([blob], `pet-${index + 1}.${ext}`, { type: mime });
}

async function resolveIdentifyImageFiles(localFiles, imageUrls) {
  const files = (localFiles || []).filter(Boolean);
  if (files.length) return files;

  const urls = (imageUrls || []).filter(Boolean);
  if (!urls.length) throw new Error("請先上傳至少一張照片");

  return Promise.all(urls.map((url, index) => urlToImageFile(url, index)));
}

function SectionTitle({ children }) {
  return (
    <h3 className="text-base font-bold text-pink-600 sm:text-lg">{children}</h3>
  );
}

function PhotoSlot({
  src,
  alt,
  emptyText,
  label,
  onChange,
  onRemove,
  uploading,
}) {
  return (
    <div className="flex min-w-0 flex-col items-center gap-2">
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF7F5]">
        {src ? (
          <img src={src} alt={alt} className="h-full w-full object-cover" />
        ) : (
          <NoPhoto text={emptyText} className="h-full w-full" />
        )}
        {src && (
          <button
            type="button"
            onClick={onRemove}
            disabled={uploading}
            className="absolute top-1.5 right-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/55 text-white transition hover:bg-black/70 disabled:opacity-50"
            aria-label={`刪除${label}`}
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
      <p className="text-sm font-medium text-slate-600">{label}</p>
      <label className="inline-flex cursor-pointer items-center justify-center rounded-xl bg-pink-500 px-3 py-1.5 text-sm font-bold text-white transition hover:bg-pink-600">
        {uploading ? "上傳中..." : src ? "更換照片" : "選擇照片"}
        <input
          type="file"
          accept="image/*"
          className="sr-only"
          onChange={onChange}
          disabled={uploading}
        />
      </label>
    </div>
  );
}

function CreateMyPet({ pet = null, onClose }) {
  const isEditing = Boolean(pet?.id);
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [isSaving, setIsSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imageFile, setImageFile] = useState(null);
  const [frontBodyImageFile, setFrontBodyImageFile] = useState(null);
  const [sideBodyImageFile, setSideBodyImageFile] = useState(null);
  const [formData, setFormData] = useState(() => petToFormData(pet));
  const [petId, setPetId] = useState(pet?.pet_API_id || null);

  const {
    data: userProfile,
    isPending,
    isError,
    error,
  } = useAuthQuery.getUserProfile();
  const { mutateAsync: insertPet } = petsModulesQuery.insertPet();
  const { mutateAsync: updatePet } = petsModulesQuery.updatePet();
  const { mutateAsync: createAnimalApiPet, isPending: isCreatingApiPet } =
    petAPIModulesQuery.createAnimalApiPet();
  const { mutateAsync: identifyBreed, isPending: isIdentifying } =
    petAPIModulesQuery.identifyBreed();

  if (isPending) return <LoadingFallback />;
  if (isError) {
    return (
      <Popup
        title="載入失敗"
        message={error?.message || "請重新登入後再試"}
        onConfirm={() => navigate({ to: "/" })}
        confirmText="前往登入"
      />
    );
  }

  if (userProfile?.role && userProfile.role !== "foster") {
    return (
      <Popup
        title="無法使用送養專區"
        message="此功能僅開放給愛爸／愛媽帳號使用"
        onConfirm={() => navigate({ to: "/profile" })}
        confirmText="回到個人檔案"
      />
    );
  }

  const photoIndexByType = {
    profile: 0,
    front_body_photo: 1,
    side_body_photo: 2,
  };

  const handlePhotoChange = async (event, type = "profile") => {
    try {
      if (!userProfile?.id) throw new Error("找不到個人資料，請重新登入");

      const file = event.target.files?.[0];
      if (!file) return;

      if (type === "profile") setImageFile(file);
      else if (type === "front_body_photo") setFrontBodyImageFile(file);
      else if (type === "side_body_photo") setSideBodyImageFile(file);

      const url = await uploadImage(event, {
        bucket: "coffee_meets_beagle_pets",
        path: (file) =>
          `${userProfile.id}/pet-${Date.now()}.${file.name.split(".").pop()}`,
        setUploading,
        upsert: false,
      });

      if (!url) return;

      const index = photoIndexByType[type];
      if (index == null) return;

      setFormData((prev) => {
        const next = [...prev.image_url];
        next[index] = url;
        return { ...prev, image_url: next };
      });
    } catch (uploadError) {
      console.error("浪浪照片上傳失敗:", uploadError);
      alert(uploadError.message);
    } finally {
      // 允許刪除後再選同一張檔案
      event.target.value = "";
    }
  };

  const handlePhotoRemove = (type = "profile") => {
    const index = photoIndexByType[type];
    if (index == null) return;

    if (type === "profile") setImageFile(null);
    else if (type === "front_body_photo") setFrontBodyImageFile(null);
    else if (type === "side_body_photo") setSideBodyImageFile(null);

    setFormData((prev) => {
      const next = [...prev.image_url];
      next[index] = null;
      return { ...prev, image_url: next };
    });
  };

  const togglePersonalityTag = (tag) => {
    setFormData((prev) => {
      const tags = prev.personality || [];
      const next = tags.includes(tag)
        ? tags.filter((item) => item !== tag)
        : [...tags, tag];
      return { ...prev, personality: next };
    });
  };

  const handleSave = async (e) => {
    e.preventDefault();
    if (uploading || isSaving) return;
    if (!formData.name.trim()) {
      alert("請填寫浪浪名字");
      return;
    }

    setIsSaving(true);
    try {
      if (!userProfile?.id) throw new Error("找不到個人資料，請重新登入");

      const payload = {
        name: formData.name.trim(),
        species: formData.species,
        breed: formData.breed.trim() || null,
        color_pattern: formData.color_pattern || null,
        image_url: formData.image_url || null,
        personality:
          Array.isArray(formData.personality) && formData.personality.length
            ? formData.personality
            : null,
        gender: formData.gender || null,
        age: formData.age === "" ? null : Number(formData.age),
        age_months:
          formData.age_months === "" ? null : Number(formData.age_months),
        weight_kg:
          formData.weight_kg === "" ? null : Number(formData.weight_kg),
        neutered: Boolean(formData.neutered),
        is_adopted: Boolean(formData.is_adopted),
        bio: formData.bio.trim() || null,
        care_notes: formData.care_notes.trim() || null,
        pet_API_id: petId,
      };

      if (isEditing) {
        await updatePet({ id: pet.id, ...payload });
        alert("浪浪資料更新成功！");
      } else {
        await insertPet({ foster_id: userProfile.id, ...payload });
        alert("浪浪資料新增成功！");
      }

      await queryClient.invalidateQueries({ queryKey: ["get", "pets"] });
      onClose?.();
    } catch (saveError) {
      console.error(
        isEditing ? "更新浪浪失敗:" : "新增浪浪失敗:",
        saveError.message,
      );
      alert((isEditing ? "更新失敗：" : "新增失敗：") + saveError.message);
    } finally {
      setIsSaving(false);
    }
  };

  if (isSaving || isCreatingApiPet || isIdentifying) return <LoadingFallback />;

  const hasPhotosForIdentify =
    Boolean(imageFile || frontBodyImageFile || sideBodyImageFile) ||
    (formData.image_url || []).some(Boolean);

  const handleIdentifyBreed = async () => {
    try {
      const imageFiles = await resolveIdentifyImageFiles(
        [imageFile, frontBodyImageFile, sideBodyImageFile],
        formData.image_url,
      );

      const hadPetId = Boolean(petId);
      let resolvedPetId = petId;

      if (!resolvedPetId) {
        const petData = await createAnimalApiPet({
          species: formData.species,
        });
        resolvedPetId = petData.id;
        setPetId(resolvedPetId);
        console.log("🐾 The Dog/Cat API petId:", resolvedPetId);
      }

      const { zhBreed } = await identifyBreed({
        species: formData.species,
        imageFiles,
        petId: resolvedPetId,
        replaceImages: hadPetId,
      });
      setFormData((prev) => ({ ...prev, breed: zhBreed }));
    } catch (identifyError) {
      console.error("❌ 發生錯誤:", identifyError);
      alert(identifyError.message || "品種辨識失敗");
    }
  };

  return (
    <div className="mx-auto mt-6 mb-10 max-w-lg px-4 sm:px-0">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
        <div className="h-2 w-full bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300" />

        <form onSubmit={handleSave} className="space-y-5 p-6 sm:p-8">
          <div className="text-center">
            <h2 className="text-xl font-bold text-slate-800">
              {isEditing ? "編輯浪浪資料" : "新增送養浪浪"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              {isEditing
                ? "更新照片與基本資料，讓領養資訊保持最新"
                : "上傳照片並填寫基本資料，讓領養人更快認識牠"}
            </p>
          </div>

          <div className="space-y-4">
            <SectionTitle>📷 浪浪照片</SectionTitle>
            <div className="grid grid-cols-3 gap-3 sm:gap-4">
              <PhotoSlot
                src={formData.image_url[0]}
                alt="浪浪照片"
                emptyText="尚無照片"
                label="大頭照"
                uploading={uploading}
                onChange={(e) => handlePhotoChange(e, "profile")}
                onRemove={() => handlePhotoRemove("profile")}
              />
              <PhotoSlot
                src={formData.image_url[1]}
                alt="浪浪正面照片"
                emptyText="尚無正面照"
                label="正面照"
                uploading={uploading}
                onChange={(e) => handlePhotoChange(e, "front_body_photo")}
                onRemove={() => handlePhotoRemove("front_body_photo")}
              />
              <PhotoSlot
                src={formData.image_url[2]}
                alt="浪浪側面照"
                emptyText="尚無側面照"
                label="側面照"
                uploading={uploading}
                onChange={(e) => handlePhotoChange(e, "side_body_photo")}
                onRemove={() => handlePhotoRemove("side_body_photo")}
              />
            </div>
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          <div className="space-y-4">
            <SectionTitle>🐾 浪浪基本資料</SectionTitle>

            <div>
              <label className={labelClass}>名字</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) =>
                  setFormData({ ...formData, name: e.target.value })
                }
                placeholder="例如：小白、奶茶"
                className={fieldClass}
                required
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>物種</label>
                <select
                  value={formData.species}
                  onChange={(e) => {
                    const species = e.target.value;
                    setFormData({
                      ...formData,
                      species,
                      color_pattern: colorForSpecies(
                        species,
                        formData.color_pattern,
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
                <div className="mb-1.5 flex items-center gap-2">
                  <label className="text-sm font-medium text-slate-600">
                    品種
                  </label>
                  <button
                    type="button"
                    onClick={handleIdentifyBreed}
                    disabled={isIdentifying || !hasPhotosForIdentify}
                    className="inline-flex items-center gap-1 rounded-full border border-pink-200 bg-pink-50 px-2 py-0.5 text-xs font-bold text-pink-500 transition hover:border-pink-300 disabled:opacity-50"
                  >
                    <Sparkles className="h-3 w-3 fill-current text-amber-400" />
                    AI 辨識
                  </button>
                </div>
                <input
                  type="text"
                  value={formData.breed}
                  onChange={(e) =>
                    setFormData({ ...formData, breed: e.target.value })
                  }
                  placeholder="例如：米克斯、柴犬"
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>花色</label>
                <select
                  value={formData.color_pattern}
                  onChange={(e) =>
                    setFormData({ ...formData, color_pattern: e.target.value })
                  }
                  className={fieldClass}
                >
                  {Object.entries(colorsForSpecies(formData.species))
                    .filter(([key]) => key !== "any")
                    .map(([key, value]) => (
                      <option key={key} value={key}>
                        {value}
                      </option>
                    ))}
                </select>
              </div>

              <div>
                <label className={labelClass}>性別</label>
                <select
                  value={formData.gender}
                  onChange={(e) =>
                    setFormData({ ...formData, gender: e.target.value })
                  }
                  className={fieldClass}
                >
                  <option value="">請選擇</option>
                  <option value="male">公</option>
                  <option value="female">母</option>
                  <option value="unknown">未知</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className={labelClass}>年齡（歲）</label>
                <input
                  type="number"
                  min="0"
                  value={formData.age}
                  onChange={(e) =>
                    setFormData({ ...formData, age: e.target.value })
                  }
                  placeholder="例如：2"
                  className={fieldClass}
                />
              </div>

              <div>
                <label className={labelClass}>年齡（月）</label>
                <input
                  type="number"
                  min="0"
                  value={formData.age_months}
                  onChange={(e) =>
                    setFormData({ ...formData, age_months: e.target.value })
                  }
                  placeholder="例如：2"
                  className={fieldClass}
                />
              </div>

              <div>
                <label className={labelClass}>體重（kg）</label>
                <input
                  type="number"
                  min="0"
                  step="0.1"
                  value={formData.weight_kg}
                  onChange={(e) =>
                    setFormData({ ...formData, weight_kg: e.target.value })
                  }
                  placeholder="例如：4.5"
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              <label className="flex w-full cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-[#FAF7F5] p-3 transition hover:border-pink-200">
                <input
                  type="checkbox"
                  checked={formData.neutered}
                  onChange={(e) =>
                    setFormData({ ...formData, neutered: e.target.checked })
                  }
                  className="mt-0.5 h-4 w-4 accent-pink-500"
                />
                <span className="text-sm font-medium text-slate-700">
                  已結紮
                </span>
              </label>

              <label className="flex w-full cursor-pointer items-start gap-3 rounded-xl border border-slate-200 bg-[#FAF7F5] p-3 transition hover:border-pink-200">
                <input
                  type="checkbox"
                  checked={formData.is_adopted}
                  onChange={(e) =>
                    setFormData({ ...formData, is_adopted: e.target.checked })
                  }
                  className="mt-0.5 h-4 w-4 accent-pink-500"
                />
                <span className="text-sm font-medium text-slate-700">
                  已成功送養
                </span>
              </label>
            </div>
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          <div className="space-y-4">
            <SectionTitle>🌿 個性與補充說明</SectionTitle>

            <div>
              <p className={labelClass}>個性標籤（可複選）</p>
              <div className="flex flex-wrap gap-2">
                {Object.entries(petStyleTagLabel).map(([key, value]) => {
                  const selected = (formData.personality || []).includes(key);
                  return (
                    <button
                      key={key}
                      type="button"
                      onClick={() => togglePersonalityTag(key)}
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
              <label className={labelClass}>浪浪介紹</label>
              <textarea
                rows={3}
                value={formData.bio}
                onChange={(e) =>
                  setFormData({ ...formData, bio: e.target.value })
                }
                placeholder="簡單介紹這隻浪浪的故事與個性…"
                className={`${fieldClass} resize-y`}
              />
            </div>

            <div>
              <label className={labelClass}>照護注意事項</label>
              <textarea
                rows={3}
                value={formData.care_notes}
                onChange={(e) =>
                  setFormData({ ...formData, care_notes: e.target.value })
                }
                placeholder="例如：需固定處方飼料、害怕巨大聲響…"
                className={`${fieldClass} resize-y`}
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={uploading || isSaving}
            className="w-full rounded-xl bg-pink-500 p-3 font-bold text-white transition hover:bg-pink-600 disabled:opacity-60"
          >
            {isSaving ? "儲存中..." : isEditing ? "儲存變更" : "新增浪浪資料"}
          </button>

          <button
            type="button"
            onClick={() => onClose?.()}
            disabled={uploading || isSaving}
            className="w-full rounded-xl border border-slate-200 bg-[#FAF7F5] p-3 font-bold text-slate-600 transition hover:border-slate-300 hover:bg-slate-100 disabled:opacity-60"
          >
            返回
          </button>
        </form>
      </div>
    </div>
  );
}

export default CreateMyPet;
