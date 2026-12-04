import { MessageCircle, Sparkles } from "lucide-react";
import NoPhoto from "components/NoPhoto";
import petsModulesQuery from "modules/petsModules/hook";
import { petStyleTagLabel } from "types/labelTypes";

const genderText = {
  male: "🧸男森",
  female: "🎀女森",
  unknown: "未知",
};

function formatBreed(breed) {
  if (!breed) return "品種未填";
  if (typeof breed === "object") return breed.zh_name || "品種未填";
  return String(breed);
}

function totalMonths(pet) {
  const years = Number(pet?.age);
  const months = Number(pet?.age_months);
  const hasYears = pet?.age != null && pet.age !== "" && Number.isFinite(years);
  const hasMonths =
    pet?.age_months != null && pet.age_months !== "" && Number.isFinite(months);
  if (!hasYears && !hasMonths) return null;
  return (hasYears ? years : 0) * 12 + (hasMonths ? months : 0);
}

function ageText(pet) {
  const years = Number(pet?.age);
  const months = Number(pet?.age_months);
  const hasYears = pet?.age != null && pet.age !== "" && Number.isFinite(years);
  const hasMonths =
    pet?.age_months != null && pet.age_months !== "" && Number.isFinite(months);
  if (!hasYears && !hasMonths) return "年齡未填";

  const parts = [];
  if (hasYears && years) parts.push(`${years} 歲`);
  if (hasMonths && months) parts.push(`${months} 個月`);
  if (!parts.length) parts.push("0 歲");

  const total = totalMonths(pet);
  const animal =
    pet?.species === "cat" ? "貓" : pet?.species === "dog" ? "犬" : "";
  if (!animal || total == null) return parts.join(" ");
  const stage =
    total < 12 ? `幼${animal}` : total < 84 ? `成${animal}` : `熟齡${animal}`;
  return `${parts.join(" ")}（${stage}）`;
}

function imagesOf(pet) {
  return Array.isArray(pet?.image_url)
    ? pet.image_url
    : pet?.image_url
      ? [pet.image_url]
      : [];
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

function locationOf(pet) {
  return (
    pet?.region || pet?.location || pet?.city || pet?.district || "尚未填寫"
  );
}

function weightOf(pet) {
  if (pet?.weight_kg == null || pet.weight_kg === "") return "尚未填寫";
  const weight = Number(pet.weight_kg);
  return Number.isFinite(weight)
    ? `${weight.toFixed(1)} kg`
    : `${pet.weight_kg} kg`;
}

function neuterText(pet) {
  if (pet?.neutered == null) return "尚未填寫";
  return pet.neutered ? "👌已完成" : "❌未絕育";
}

function tagsOf(personality) {
  const list = Array.isArray(personality)
    ? personality
    : personality
      ? [personality]
      : [];
  return list.filter(Boolean).map((tag) => petStyleTagLabel[tag] || tag);
}

function useMatchedPetProfile(petId) {
  return petsModulesQuery.getPetProfile(petId);
}

function MatchedPetCard({ pet, onNext, onSelect }) {
  "use no memo";

  const petId = pet?.pet_id || pet?.id;
  const {
    data: detail,
    isPending,
    isError,
    error,
  } = useMatchedPetProfile(petId);

  if (!pet) return null;

  const name = detail?.name || pet.name || "未命名";
  const quote = String(pet.headline || "").replace(/^「|」$/g, "");
  const tags = tagsOf(detail?.personality);
  const images = imagesOf(detail);
  const speciesMark = detail?.species === "cat" ? "🐱" : "🐶";

  return (
    <section className="overflow-hidden rounded-[28px] border border-pink-100 bg-white shadow-lg shadow-pink-100">
      <div className="px-5 py-6 sm:px-8">
        <div className="text-center">
          <span className="inline-flex items-center gap-1 rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold text-pink-500">
            <Sparkles className="h-3.5 w-3.5" />
            本次精選毛孩介紹
          </span>
        </div>

        <div className="my-5 flex flex-col items-center text-center">
          <div className="grid w-full grid-cols-3 gap-2.5 sm:gap-4">
            <PhotoThumb
              src={images[0]}
              alt={`${name}大頭照`}
              emptyText="尚無照片"
            />
            <PhotoThumb
              src={images[1]}
              alt={`${name}正面照`}
              emptyText="尚無正面照"
            />
            <PhotoThumb
              src={images[2]}
              alt={`${name}側面照`}
              emptyText="尚無側面照"
            />
          </div>

          <h2 className="mt-4 text-2xl font-extrabold tracking-wide text-slate-800">
            {name}
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            {isPending
              ? "正在讀取毛孩資料"
              : `${speciesMark} ${formatBreed(detail?.breed)} · ${genderText[detail?.gender] || "未知"} · ${ageText(detail)}`}
          </p>
        </div>

        {quote && (
          <p className="mt-5 rounded-2xl border border-dashed border-pink-300 bg-pink-50 px-4 py-3 text-center text-sm font-medium leading-relaxed text-pink-500">
            「{quote}」
          </p>
        )}

        {isError ? (
          <p className="mt-5 text-center text-sm text-rose-500">
            {error?.message || "讀取毛孩資料失敗"}
          </p>
        ) : (
          <>
            <div className="mt-5 grid grid-cols-3 gap-2.5">
              {[
                ["⏲️ 體重", isPending ? "—" : weightOf(detail)],
                ["🤔 絕育狀態", isPending ? "—" : neuterText(detail)],
                ["📍 所在地區", isPending ? "—" : locationOf(detail)],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-2xl bg-[#FAF7F5] px-2 py-3.5 text-center"
                >
                  <p className="text-xs text-slate-400">{label}</p>
                  <p className="mt-1 text-sm font-extrabold text-slate-800">
                    {value}
                  </p>
                </div>
              ))}
            </div>

            {tags.length > 0 && (
              <div className="mt-4 flex flex-wrap justify-center gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-pink-200 px-3 py-1 text-sm font-medium text-pink-500"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div className="mt-5">
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-pink-500">
                <MessageCircle className="h-4 w-4" />
                關於 {name}
              </h3>
              <p className="mt-2 text-sm leading-7 text-slate-600">
                {isPending
                  ? "正在整理介紹"
                  : detail?.bio?.trim() || pet.reason || "尚未填寫"}
              </p>
            </div>
          </>
        )}

        <div className="mt-6 flex gap-3">
          <button
            type="button"
            onClick={onNext}
            disabled={!onNext}
            className="flex-1 rounded-full border border-slate-200 bg-white py-3 text-sm font-bold text-slate-600 transition hover:border-pink-200 hover:text-pink-500 disabled:opacity-60"
          >
            😢 看下一隻毛孩
          </button>
          <button
            type="button"
            onClick={() => onSelect?.(detail || pet)}
            disabled={isPending || isError}
            className="flex-[1.6] rounded-full bg-pink-500 py-3 text-sm font-bold text-white shadow-md shadow-pink-500/30 transition hover:bg-pink-600 disabled:opacity-60"
          >
            🤍喜歡{name}，查看AI 評估報告
          </button>
        </div>
      </div>
    </section>
  );
}

export default MatchedPetCard;
