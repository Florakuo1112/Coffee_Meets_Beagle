import { CameraOff, ClipboardList, MessageCircle, Sparkles } from "lucide-react";
import LoadingFallback from "components/LoadingFallBack";
import petsModulesQuery from "modules/petsModules/hook";
import {
  adopterRequirementsLabel,
  petStyleTagLabel,
  regionLabel,
} from "types/labelTypes";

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

function ExtraPhoto({ src, alt }) {
  return (
    <div className="h-28 overflow-hidden rounded-2xl border border-[#ecdfce] bg-[#faf5f0]">
      <img src={src} alt={alt} className="h-full w-full object-cover" />
    </div>
  );
}

function locationOf(fosterProfile) {
  return regionLabel[fosterProfile?.profile_data?.region] || "尚未填寫";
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

function useMatchedPetProfileByFosterId(fosterId) {
  return petsModulesQuery.getProfileByFosterId(fosterId);
}

function MatchedPetCard({
  pet,
  passCurrentPet,
  analyzePetMatch,
  isAnalyzing,
  lastPet,
}) {
  "use no memo";
  console.log(pet);
  const petId = pet?.pet_id;
  const {
    data: detail,
    isPending,
    isError,
    error,
  } = useMatchedPetProfile(petId);

  const { data: fosterProfile } = useMatchedPetProfileByFosterId(
    detail?.foster_id,
  );

  if (!pet) return null;
  if (isAnalyzing) return <LoadingFallback />;

  const name = detail?.name || pet.name || "未命名";
  const quote = String(pet.headline || "").replace(/^「|」$/g, "");
  const reason = String(pet.reason || "").replace(/^「|」$/g, "");
  const requirementKeys = Array.isArray(
    fosterProfile?.profile_data?.requirements,
  )
    ? fosterProfile.profile_data.requirements
    : [];
  const tags = tagsOf(detail?.personality);
  const images = imagesOf(detail);
  const extraImages = [
    { src: images[1], alt: `${name}正面照` },
    { src: images[2], alt: `${name}側面照` },
  ].filter((item) => item.src);
  const hasCover = Boolean(images[0]);
  const speciesMark = detail?.species === "cat" ? "🐱" : "🐶";
  const facts = [
    ["⏲️ 體重", isPending ? "—" : weightOf(detail)],
    ["🤔 絕育狀態", isPending ? "—" : neuterText(detail)],
    ["📍 所在地區", isPending ? "—" : locationOf(fosterProfile)],
  ];

  const meta = isPending
    ? "正在讀取毛孩資料"
    : `${speciesMark} ${formatBreed(detail?.breed)} · ${genderText[detail?.gender] || "未知"} · ${ageText(detail)}`;

  return (
    <section className="overflow-hidden rounded-[28px] border border-[#ecdfce] bg-white shadow-lg">
      <div className="relative aspect-[5/4] w-full overflow-hidden bg-[#faf5f0] sm:aspect-[16/10]">
        {hasCover ? (
          <img
            src={images[0]}
            alt={`${name}大頭照`}
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 pb-16 text-[#d08431]">
            <CameraOff className="h-8 w-8" aria-hidden />
            <span className="text-sm font-medium">尚無照片</span>
          </div>
        )}
        <div
          className={`absolute inset-x-0 bottom-0 px-5 pb-4 pt-16 sm:px-8 ${
            hasCover
              ? "bg-gradient-to-t from-black/75 via-black/40 to-transparent"
              : ""
          }`}
        >
          <span
            className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold ${
              hasCover
                ? "bg-white/90 text-[#d08431]"
                : "border border-[#dfb585] bg-[#faf5f0] text-[#d08431]"
            }`}
          >
            <Sparkles className="h-3.5 w-3.5" />
            毛孩介紹
          </span>
          <h2
            className={`mt-2 break-words text-2xl font-extrabold tracking-wide ${
              hasCover ? "text-white" : "text-slate-800"
            }`}
          >
            {name}
          </h2>
          <p
            className={`mt-1 text-sm leading-relaxed ${
              hasCover ? "text-white/85" : "text-slate-500"
            }`}
          >
            {meta}
          </p>
        </div>
      </div>

      <div className="@container space-y-5 px-5 py-6 sm:px-8">
        {extraImages.length > 0 && (
          <div
            className={
              extraImages.length > 1 ? "grid grid-cols-2 gap-2.5" : "grid"
            }
          >
            {extraImages.map((item) => (
              <ExtraPhoto key={item.alt} src={item.src} alt={item.alt} />
            ))}
          </div>
        )}

        {(quote || reason) && (
          <div className="rounded-2xl border border-[#dfb585] bg-[#faf5f0] px-4 py-3">
            {quote && (
              <p className="text-center text-sm font-bold leading-relaxed text-[#d08431]">
                「{quote}」
              </p>
            )}

            {reason && (
              <p className="mt-1 text-sm font-medium leading-relaxed text-slate-700">
                {reason}
              </p>
            )}
          </div>
        )}

        {isError ? (
          <p className="text-center text-sm text-rose-500">
            {error?.message || "讀取毛孩資料失敗"}
          </p>
        ) : (
          <>
            <dl className="grid gap-2 @min-[20rem]:grid-cols-3">
              {facts.map(([label, value]) => (
                <div
                  key={label}
                  className="flex items-center justify-between gap-3 rounded-2xl bg-[#FAF7F5] px-3 py-2.5 @min-[20rem]:flex-col @min-[20rem]:justify-center @min-[20rem]:px-2 @min-[20rem]:py-3 @min-[20rem]:text-center"
                >
                  <dt className="text-xs leading-tight text-slate-400">
                    {label}
                  </dt>
                  <dd className="text-sm font-extrabold leading-tight text-slate-800">
                    {value}
                  </dd>
                </div>
              ))}
            </dl>

            {tags.length > 0 && (
              <div className="flex flex-wrap justify-center gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-[#dfb585] bg-[#faf5f0] px-3 py-1 text-sm font-medium text-[#d08431]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}

            <div>
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#d08431]">
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span className="min-w-0 break-words">關於 {name}</span>
              </h3>
              <p className="mt-2 whitespace-pre-wrap text-sm leading-relaxed text-slate-600">
                {isPending ? "正在整理介紹" : detail?.bio?.trim() || "尚未填寫"}
              </p>
            </div>

            <div className="w-full border-t border-dashed border-[#dfb585]" />

            <div>
              <h3 className="flex items-center gap-1.5 text-sm font-bold text-[#d08431]">
                <ClipboardList className="h-4 w-4 shrink-0" />
                <span className="min-w-0 break-words">中途的飼養要求</span>
              </h3>
              {isPending ? (
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  正在整理要求
                </p>
              ) : requirementKeys.length === 0 ? (
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  尚未填寫
                </p>
              ) : (
                <ul className="mt-2 space-y-1.5">
                  {requirementKeys.map((requirement) => (
                    <li
                      key={requirement}
                      className="text-sm leading-relaxed text-slate-600"
                    >
                      ✓ {adopterRequirementsLabel[requirement] || requirement}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </>
        )}

        <div className="flex items-stretch gap-3">
          <button
            type="button"
            onClick={() => passCurrentPet(petId)}
            disabled={!passCurrentPet || isAnalyzing || isPending || isError}
            className="flex flex-1 items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-3 text-sm font-bold text-slate-600 transition hover:border-[#dfb585] hover:text-[#d08431] disabled:opacity-60"
          >
            {lastPet ? "🫶 結束配對" : "😢 看下一隻"}
          </button>
          <button
            type="button"
            onClick={() => analyzePetMatch(detail)}
            disabled={!analyzePetMatch || isAnalyzing || isPending || isError}
            className="flex min-w-0 flex-[1.6] flex-col items-center justify-center gap-0.5 rounded-full bg-pink-500 px-3 py-3 text-sm font-bold leading-tight text-white shadow-md shadow-pink-500/30 transition hover:bg-pink-600 disabled:opacity-60"
          >
            <span className="text-xs font-medium">查看 AI 評估報告</span>
          </button>
        </div>
      </div>
    </section>
  );
}

export default MatchedPetCard;
