import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import useAuthQuery from "modules/authModules/hook";
import matchesModulesQuery from "modules/matchesModules/hook";
import { CameraOff } from "lucide-react";
import MatchReport from "components/MatchReport";
import LoadingFallback from "components/LoadingFallBack";
import { regionLabel, genderLabel, matchStatusLabel } from "types/labelTypes";
import NoPhoto from "components/NoPhoto";

const matchStatuses = Object.keys(matchStatusLabel);

const filters = [
  { id: "all", label: "🐾 全部" },
  ...Object.entries(matchStatusLabel).map(([id, label]) => ({ id, label })),
];

function breedText(breed) {
  if (!breed) return "尚未填寫";
  if (typeof breed === "object") return breed.zh_name || "尚未填寫";
  return String(breed);
}

function ageText(pet) {
  const years = Number(pet?.age);
  const months = Number(pet?.age_months);
  const hasYears = pet?.age != null && pet.age !== "" && Number.isFinite(years);
  const hasMonths =
    pet?.age_months != null && pet.age_months !== "" && Number.isFinite(months);
  if (hasYears && years) return `${years}歲`;
  if (hasMonths && months) return `${months}個月`;
  if (hasYears || hasMonths) return "0歲";
  return "年齡未填";
}

function photoOf(pet) {
  if (Array.isArray(pet?.image_url)) return pet.image_url.find(Boolean) || "";
  return pet?.image_url || "";
}

function matchState(match) {
  if (matchStatuses.includes(match.status)) return match.status;
  return "pending";
}

function scoreText(report) {
  const score = Number(report?.score);
  if (!Number.isFinite(score)) return "尚未填寫";
  return `${score.toFixed(1)} 分`;
}

function lineNote(match) {
  return match.line_id ? `留給中途的 LINE：${match.line_id}` : "";
}

function noteOf(match, state) {
  const line = lineNote(match);
  if (state === matchStatusLabel.adopted)
    return "這隻毛孩已經順利被你領養囉！🎉";
  if (state === matchStatusLabel.rejected) return "這次申請沒有通過。";
  if (state === matchStatusLabel.contacting) {
    return line ? `中途正在和你聯絡。\n${line}` : "中途正在和你聯絡。";
  }
  if (state === matchStatusLabel.considering) {
    return line ? `中途正在考慮這份申請。\n${line}` : "中途正在考慮這份申請。";
  }
  return line || "申請已送出，等待中途回覆。";
}

const statusView = {
  pending: {
    label: [matchStatusLabel.pending],
    className: "bg-emerald-50 text-emerald-700",
  },
  considering: {
    label: matchStatusLabel.considering,
    className: "bg-amber-50 text-amber-700",
  },
  contacting: {
    label: matchStatusLabel.contacting,
    className: "bg-rose-100 text-rose-700",
  },
  rejected: {
    label: matchStatusLabel.rejected,
    className: "bg-slate-100 text-slate-500",
  },
  adopted: {
    label: matchStatusLabel.adopted,
    className: "bg-[#d08431] text-white",
  },
};

function LikeCard({ match, onReview }) {
  const pet = match.pet;
  const state = matchState(match);
  const status = statusView[state];
  const photo = photoOf(pet);
  const place = regionLabel[match.foster?.profile_data?.region] || "尚未填寫";
  const closed = state === "adopted" || state === "rejected";

  const petName = pet?.name || "未命名浪浪";

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
      <div
        className={`h-2 w-full ${
          closed
            ? "bg-slate-200"
            : "bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300"
        }`}
      />
      <div className="flex gap-4 p-4">
        <div
          className={`relative min-w-0 flex-1 self-stretch overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF7F5] ${closed ? "opacity-60" : ""}`}
        >
          {photo ? (
            <img
              src={photo}
              alt={petName}
              className="absolute inset-0 h-full w-full object-cover"
            />
          ) : (
            <NoPhoto
              text="尚無照片"
              className="absolute inset-0 h-full w-full rounded-none border-0"
            />
          )}
        </div>

        <div className="flex min-w-0 flex-1 flex-col">
          <div className="flex flex-1 flex-col gap-3">
            <div className="flex items-start justify-between gap-2">
              <h2 className="text-base font-bold leading-snug text-slate-800">
                {petName}
                <span className="ml-1 text-sm font-medium text-slate-500">
                  · {ageText(pet)} · {genderLabel[pet?.gender] || "未知"}
                </span>
              </h2>
              <span
                className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ${status.className}`}
              >
                {status.label}
              </span>
            </div>

            <p className="text-sm text-slate-700">
              {breedText(pet?.breed)} · {place}
            </p>
            <p className="text-sm font-semibold text-pink-600">
              AI 契合度：{scoreText(match.ai_report)}
            </p>

            <div className="w-full border-t border-dashed border-pink-300" />

            <p className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
              {noteOf(match, state)}
            </p>

            {state !== "adopted" && match.ai_report && (
              <button
                type="button"
                onClick={() => onReview(match)}
                className="mt-auto w-full rounded-xl border border-pink-200 bg-pink-50 py-2.5 text-sm font-bold text-pink-600 transition hover:bg-pink-100"
              >
                ✨ 重看 AI 評估報告
              </button>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

function MyLikes() {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all");
  const [reviewing, setReviewing] = useState(null);
  const { data: userProfile, isPending: isProfilePending } =
    useAuthQuery.getUserProfile();
  const {
    data: matches = [],
    isPending: isMatchesPending,
    isError,
    error,
  } = matchesModulesQuery.getMatches(userProfile?.id);

  if (isProfilePending || (userProfile && isMatchesPending)) {
    return <LoadingFallback />;
  }

  if (reviewing?.ai_report) {
    return (
      <div className="mx-auto mt-6 pb-10 max-w-lg px-4 sm:px-0">
        <MatchReport
          report={reviewing.ai_report}
          petName={reviewing.pet?.name || "未命名"}
          setShowReport={() => setReviewing(null)}
          hideLike
        />
      </div>
    );
  }

  const visible = matches.filter(
    (match) => filter === "all" || matchState(match) === filter,
  );
  const counts = Object.fromEntries(
    filters.map((item) => [
      item.id,
      item.id === "all"
        ? matches.length
        : matches.filter((match) => matchState(match) === item.id).length,
    ]),
  );

  return (
    <div className="mx-auto mt-6 pb-10 max-w-lg space-y-5 px-4 sm:px-0">
      <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
        <div className="h-2 w-full bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300" />
        <div className="space-y-4 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h2 className="text-xl font-bold text-slate-800">我的緣分清單</h2>
              <p className="mt-1 text-sm text-slate-500">
                {matches.length > 0
                  ? filter === "all"
                    ? `共 ${matches.length} 隻，往下看看你喜歡過的毛孩`
                    : `篩選結果 ${visible.length} 隻（全部共 ${matches.length} 隻）`
                  : "還沒有送出喜歡的毛孩"}
              </p>
            </div>
            <button
              type="button"
              className="shrink-0 rounded-xl bg-pink-500 px-4 py-2 text-sm font-bold text-white transition hover:bg-pink-600"
              onClick={() => navigate({ to: "/explore" })}
            >
              去探索
            </button>
          </div>

          <div className="flex flex-wrap gap-2">
            {filters
              .filter((item) => counts[item.id] > 0)
              .map((item) => {
                const selected = filter === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setFilter(item.id)}
                    className={`rounded-full border px-3 py-1 text-sm font-medium transition ${
                      selected
                        ? "border-pink-200 bg-pink-50 text-pink-600"
                        : "border-slate-200 bg-[#FAF7F5] text-slate-600 hover:border-pink-200"
                    }`}
                  >
                    {item.label} ({counts[item.id]})
                  </button>
                );
              })}
          </div>
        </div>
      </div>

      {isError && (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-md">
          <p className="text-slate-500">
            {error?.message || "讀取緣分清單失敗"}
          </p>
        </div>
      )}

      {!isError && visible.length === 0 && (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-md">
          <p className="text-slate-500">
            {matches.length === 0
              ? "哎呀呀～目前沒有喜歡過的毛孩"
              : "這個篩選條件下沒有毛孩"}
          </p>
          <p className="mt-2 text-sm text-slate-400">
            {matches.length === 0
              ? "點右上角「去探索」開始找尋緣分"
              : "試試切換其他標籤"}
          </p>
        </div>
      )}

      {visible.length > 0 && (
        <div className="space-y-5">
          {visible.map((match) => (
            <LikeCard key={match.id} match={match} onReview={setReviewing} />
          ))}
        </div>
      )}
    </div>
  );
}

export default MyLikes;
