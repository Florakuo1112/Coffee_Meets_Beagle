import { useMemo, useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { PencilSparkles } from "lucide-react";

import useAuthQuery from "modules/authModules/hook";
import petsModulesQuery from "modules/petsModules/hook";

import LoadingFallback from "components/LoadingFallBack";
import Popup from "components/Popup";
import NoPhoto from "components/NoPhoto";

import {
  catColorLabel,
  dogColorLabel,
  petStyleTagLabel,
  speciesLabel,
} from "types/labelTypes";

const PET_FILTERS = [
  { key: "cat", label: "🐱 貓" },
  { key: "dog", label: "🐶狗" },
  { key: "available", label: "⏳ 未送養" },
  { key: "adopted", label: "🏡 已送養" },
  { key: "all", label: "🐾 全部" },
];

function filterPets(pets, filterKey) {
  switch (filterKey) {
    case "cat":
      return pets.filter((pet) => pet.species === "cat");
    case "dog":
      return pets.filter((pet) => pet.species === "dog");
    case "available":
      return pets.filter((pet) => !pet.is_adopted);
    case "adopted":
      return pets.filter((pet) => Boolean(pet.is_adopted));
    case "all":
    default:
      return pets;
  }
}

const genderLabel = {
  male: "公",
  female: "母",
  unknown: "未知",
};

function colorsForSpecies(species) {
  return species === "cat" ? catColorLabel : dogColorLabel;
}

function labelOf(labels, value) {
  if (value == null || value === "") return "尚未填寫";
  return labels[value] || value;
}

function formatPersonality(personality) {
  if (!personality) return "尚未填寫";
  if (Array.isArray(personality)) {
    const text = personality
      .filter(Boolean)
      .map((tag) => petStyleTagLabel[tag] || tag)
      .join("、");
    return text || "尚未填寫";
  }
  return petStyleTagLabel[personality] || String(personality);
}

function formatBreed(breed) {
  if (!breed) return "尚未填寫";
  if (typeof breed === "object") return breed.zh_name || "尚未填寫";
  return String(breed);
}

function SectionTitle({ children }) {
  return (
    <h3 className="text-base font-bold text-pink-600 sm:text-lg">{children}</h3>
  );
}

function Field({ label, value }) {
  return (
    <div>
      <p className="text-sm font-medium text-slate-500">{label}</p>
      <p className="mt-1 whitespace-pre-wrap text-slate-800">{value}</p>
    </div>
  );
}

function PhotoThumb({ src, alt, emptyText }) {
  return (
    <div className="aspect-square w-full overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF7F5]">
      {src ? (
        <img src={src} alt={alt} className="h-full w-full object-cover" />
      ) : (
        <NoPhoto text={emptyText} className="h-full w-full" />
      )}
    </div>
  );
}

function PetCard({ pet, onEdit }) {
  const colorLabels = colorsForSpecies(pet.species);
  const images = Array.isArray(pet.image_url)
    ? pet.image_url
    : pet.image_url
      ? [pet.image_url]
      : [];

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
      <div className="h-2 w-full bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300" />

      <div className="space-y-5 p-6 sm:p-8">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold text-slate-800">
              {pet.name || "未命名浪浪"}
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              品種：{formatBreed(pet.breed)}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                pet.is_adopted
                  ? "bg-slate-100 text-slate-600"
                  : "bg-pink-50 text-pink-600"
              }`}
            >
              {pet.is_adopted ? "已送養" : "待領養"}
            </span>
            <button
              type="button"
              className="text-pink-500 transition hover:text-pink-600"
              onClick={() => onEdit?.(pet)}
              aria-label="編輯浪浪"
            >
              <PencilSparkles className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <SectionTitle>📷 浪浪照片</SectionTitle>
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            <PhotoThumb
              src={images[0]}
              alt={`${pet.name || "浪浪"}大頭照`}
              emptyText="尚無照片"
            />
            <PhotoThumb
              src={images[1]}
              alt={`${pet.name || "浪浪"}正面照`}
              emptyText="尚無正面照"
            />
            <PhotoThumb
              src={images[2]}
              alt={`${pet.name || "浪浪"}側面照`}
              emptyText="尚無側面照"
            />
          </div>
        </div>

        <div className="w-full border-t border-dashed border-pink-300" />

        <div className="space-y-4">
          <SectionTitle>🐾 浪浪基本資料</SectionTitle>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <Field label="物種" value={labelOf(speciesLabel, pet.species)} />
            <Field label="品種" value={formatBreed(pet.breed)} />
            <Field
              label="花色"
              value={labelOf(colorLabels, pet.color_pattern)}
            />
            <Field label="性別" value={labelOf(genderLabel, pet.gender)} />
            <Field
              label="年齡"
              value={
                pet.age == null && pet.age_months == null
                  ? "尚未填寫"
                  : `${pet.age ? `${pet.age} 歲` : "0歲"} ${pet.age_months ? `${pet.age_months} 個月` : ""}`
              }
            />

            <Field
              label="體重（kg）"
              value={
                pet.weight_kg == null || pet.weight_kg === ""
                  ? "尚未填寫"
                  : `${pet.weight_kg} kg`
              }
            />
            <Field label="結紮" value={pet.neutered ? "已結紮" : "尚未結紮"} />
            <Field
              label="送養狀態"
              value={pet.is_adopted ? "已成功送養" : "待領養"}
            />
          </div>
        </div>

        <div className="w-full border-t border-dashed border-pink-300" />

        <div className="space-y-4">
          <SectionTitle>🌿 個性與補充說明</SectionTitle>
          <Field label="個性標籤" value={formatPersonality(pet.personality)} />
          <Field label="浪浪介紹" value={pet.bio?.trim() || "尚未填寫"} />
          <Field
            label="照護注意事項"
            value={pet.care_notes?.trim() || "尚未填寫"}
          />
          <Field label="其他說明" value={pet.other?.trim() || "尚未填寫"} />
        </div>
      </div>
    </article>
  );
}

function ViewMyPet({ onCreate, onEdit }) {
  const navigate = useNavigate();
  const [filterKey, setFilterKey] = useState("all");
  const {
    data: userProfile,
    isPending,
    isError,
    error,
  } = useAuthQuery.getUserProfile();
  const {
    data: pets,
    isPending: isPetsPending,
    isError: isPetsError,
    error: petsError,
  } = petsModulesQuery.getPetsByFosterId(userProfile?.id);

  const petList = pets || [];
  const filteredPets = useMemo(
    () => filterPets(petList, filterKey),
    [petList, filterKey],
  );

  if (isPending || isPetsPending) return <LoadingFallback />;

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

  if (isPetsError) {
    return (
      <Popup
        title="載入浪浪資料失敗"
        message={petsError?.message || "請稍後再試"}
        onConfirm={() => navigate({ to: "/foster-dashboard" })}
        confirmText="重新整理"
      />
    );
  }

  return (
    <div className="mx-auto mt-6 pb-10 max-w-lg space-y-5 px-4 sm:px-0">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
        <div className="h-2 w-full bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300" />
        <div className="space-y-4 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-800">
                {userProfile?.display_name || "送養人"}的浪浪
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                {petList.length > 0
                  ? filterKey === "all"
                    ? `共 ${petList.length} 隻，往下瀏覽所有資料`
                    : `篩選結果 ${filteredPets.length} 隻（全部共 ${petList.length} 隻）`
                  : "尚未新增任何浪浪"}
              </p>
            </div>
            <button
              type="button"
              className="shrink-0 rounded-xl bg-pink-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-pink-600"
              onClick={() => onCreate?.()}
            >
              新增浪浪
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {PET_FILTERS.map((filter) => {
              const selected = filterKey === filter.key;
              return (
                <button
                  key={filter.key}
                  type="button"
                  onClick={() => setFilterKey(filter.key)}
                  className={`rounded-full border px-3 py-1 text-sm font-medium transition ${
                    selected
                      ? "border-pink-200 bg-pink-50 text-pink-600"
                      : "border-slate-200 bg-[#FAF7F5] text-slate-600 hover:border-pink-200"
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {petList.length === 0 ? (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-md">
          <p className="text-slate-500">目前沒有浪浪資料</p>
          <p className="mt-2 text-sm text-slate-400">
            點右上角「新增浪浪」開始建立資料
          </p>
        </div>
      ) : filteredPets.length === 0 ? (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-md">
          <p className="text-slate-500">這個篩選條件下沒有浪浪</p>
          <p className="mt-2 text-sm text-slate-400">試試切換其他標籤</p>
        </div>
      ) : (
        <div className="space-y-5">
          {filteredPets.map((pet) => (
            <PetCard key={pet.id} pet={pet} onEdit={onEdit} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewMyPet;
