import { useState } from "react";
import { ChevronDown, ChevronUp, Copy, Sparkles } from "lucide-react";
import {
  budgetLabel,
  companionshipLabel,
  housingLabel,
  lifestyleTagLabel,
  matchStatusFosterLabel,
  regionLabel,
} from "types/labelTypes";
import useAuthQuery from "modules/authModules/hook";
import matchesModulesQuery from "modules/matchesModules/hook";
import petsModulesQuery from "modules/petsModules/hook";
import LoadingFallback from "components/LoadingFallBack";
import MatchReport from "components/MatchReport";
import defaultAvatar from "../../assets/images/default-avatar.svg";

const matchStatuses = Object.keys(matchStatusFosterLabel);

function timeAgo(value) {
  if (!value) return "";
  const diff = Date.now() - new Date(value).getTime();
  if (!Number.isFinite(diff)) return "";
  const minutes = Math.floor(diff / 60000);
  if (minutes < 1) return "剛剛";
  if (minutes < 60) return `${minutes} 分鐘前`;
  const hours = Math.floor(minutes / 60);
  if (hours < 24) return `${hours} 小時前`;
  const days = Math.floor(hours / 24);
  return `${days} 天前`;
}

function scoreText(report) {
  const score = Number(report?.score);
  if (!Number.isFinite(score)) return "尚無分數";
  return `${score.toFixed(1)} 分`;
}

function livingText(profile) {
  const region = regionLabel[profile?.region] || "地區未填";
  const housing = housingLabel[profile?.housingType] || "居住型態未填";
  const balcony = profile?.hasBalconyProtection
    ? "已做防墜防護網"
    : "尚未做防墜防護";
  return `${region} · ${housing}（${balcony}）`;
}

function careText(profile) {
  const years = Number(profile?.experienceYears);
  const yearText = Number.isFinite(years) ? `養寵 ${years} 年` : "經驗未填";
  const time =
    companionshipLabel[profile?.dailyCompanionshipTime] || "陪伴時間未填";
  const budget = budgetLabel[profile?.monthlyBudget] || "預算未填";
  return `${yearText} · 每日陪伴 ${time} · 預算 ${budget}`;
}

function tagsOf(profile) {
  const tags = Array.isArray(profile?.lifestyleTags)
    ? profile.lifestyleTags
    : [];
  return tags.filter(Boolean).map((tag) => lifestyleTagLabel[tag] || tag);
}

function speciesMark(species) {
  if (species === "cat") return "🐱";
  if (species === "dog") return "🐶";
  return "🐾";
}

function SubmissionCard({
  match,
  number,
  onStatusChange,
  onReview,
  isUpdating,
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const adopter = match.adopter;
  const profile = adopter?.profile_data || {};
  const pet = match.pet;
  const tags = tagsOf(profile);
  const intro =
    match.intro_message?.trim() || profile.notes?.trim() || "尚未填寫";

  const copyLineId = async () => {
    if (!match.line_id) return;
    await navigator.clipboard.writeText(match.line_id);
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  return (
    <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
      <div className="h-2 w-full bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300" />
      <div className="space-y-4 p-5 sm:p-6">
        <div className="flex items-center gap-3">
          <img
            src={adopter?.avatar_url || defaultAvatar}
            alt={adopter?.display_name || "領養人"}
            className="size-12 min-h-12 min-w-12 max-w-12 shrink-0 rounded-full border border-pink-100 object-cover"
          />
          <div className="min-w-0 flex-1">
            <h2 className="text-base font-bold leading-snug text-slate-800">
              {number}號領養人
              <span className="mx-1 text-slate-400">→</span>
              {speciesMark(pet?.species)} {pet?.name || "未命名浪浪"}
            </h2>
            <p className="mt-2 flex flex-wrap items-center gap-x-2 gap-y-1 text-sm">
              <span className="inline-flex items-center gap-1 rounded-full bg-pink-50 px-2 py-0.5 font-semibold text-pink-500">
                <Sparkles className="h-3.5 w-3.5 shrink-0" />
                AI 契合度：{scoreText(match.ai_report)}
              </span>
              <span className="text-slate-400">
                {timeAgo(match.created_at)}
              </span>
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <select
              value={
                matchStatuses.includes(match.status) ? match.status : "pending"
              }
              disabled={isUpdating}
              onChange={(event) => onStatusChange(match.id, event.target.value)}
              className="rounded-full border border-pink-200 bg-white px-3 py-1.5 text-sm font-semibold text-pink-600 outline-none disabled:opacity-60"
            >
              {matchStatuses.map((status) => (
                <option key={status} value={status}>
                  {matchStatusFosterLabel[status]}
                </option>
              ))}
            </select>
            <button
              type="button"
              onClick={() => setOpen((current) => !current)}
              aria-expanded={open}
              aria-label={open ? "收合申請" : "展開申請"}
              className="flex h-8 w-8 items-center justify-center rounded-full border border-pink-200 text-pink-500 transition hover:bg-pink-50"
            >
              {open ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {open && (
          <>
            <div className="w-full border-t border-dashed border-pink-300" />

            <div className="space-y-2 text-sm leading-relaxed text-slate-700">
              <p>
                <span className="font-semibold text-pink-600">
                  🏡 居住與防護：
                </span>
                {livingText(profile)}
              </p>
              <p>
                <span className="font-semibold text-pink-600">
                  ⏱️ 經驗與預算：
                </span>
                {careText(profile)}
              </p>
            </div>

            {tags.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-pink-200 bg-pink-50 px-3 py-1 text-sm font-medium text-pink-600"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <div className="rounded-2xl border border-dashed border-pink-300 bg-pink-50 px-4 py-3">
              <p className="text-sm font-bold text-pink-600">💬 初步自我介紹</p>
              <p className="mt-1 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                「{intro}」
              </p>
            </div>

            <div className="flex items-center justify-between gap-3">
              <p className="min-w-0 text-sm text-slate-700">
                LINE ID：
                <span className="font-bold text-pink-600">
                  {match.line_id || "尚未留下"}
                </span>
              </p>
              <button
                type="button"
                onClick={copyLineId}
                disabled={!match.line_id}
                className="inline-flex shrink-0 items-center gap-1 rounded-full bg-pink-500 px-3 py-1.5 text-sm font-bold text-white transition hover:bg-pink-600 disabled:opacity-50"
              >
                <Copy className="h-3.5 w-3.5" />
                {copied ? "已複製" : "一鍵複製 LINE ID"}
              </button>
            </div>

            {match.ai_report && (
              <button
                type="button"
                onClick={() => onReview(match)}
                className="w-full rounded-xl border border-pink-200 bg-pink-50 py-2.5 text-sm font-bold text-pink-600 transition hover:bg-pink-100"
              >
                檢視領養人 AI 評估報告
              </button>
            )}
          </>
        )}
      </div>
    </article>
  );
}

function ViewSubmission() {
  const [reviewing, setReviewing] = useState(null);
  const [petFilter, setPetFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [updateError, setUpdateError] = useState("");
  const { data: userProfile, isPending: isProfilePending } =
    useAuthQuery.getUserProfile();
  const { data: pets = [], isPending: isPetsPending } =
    petsModulesQuery.getPetsByFosterId(userProfile?.id);
  const {
    data: matches = [],
    isPending: isMatchesPending,
    isError,
    error,
  } = matchesModulesQuery.getMatchesByFosterId(userProfile?.id);
  const { mutate: updateStatus, isPending: isUpdating } =
    matchesModulesQuery.updateMatchStatus();

  if (
    isProfilePending ||
    (userProfile && (isPetsPending || isMatchesPending))
  ) {
    return <LoadingFallback />;
  }

  if (reviewing?.ai_report) {
    return (
      <div className="mx-auto mt-6 mb-10 max-w-lg px-4 sm:px-0">
        <MatchReport
          report={reviewing.ai_report}
          petName={reviewing.pet?.name || "未命名"}
          setShowReport={() => setReviewing(null)}
          hideLike
          closeLabel="返回申請列表"
        />
      </div>
    );
  }

  const byPet = matches.filter(
    (match) => petFilter === "all" || match.pet?.id === petFilter,
  );
  const visible = byPet.filter(
    (match) => statusFilter === "all" || match.status === statusFilter,
  );
  const counts = {
    all: byPet.length,
    ...Object.fromEntries(
      matchStatuses.map((status) => [
        status,
        byPet.filter((match) => match.status === status).length,
      ]),
    ),
  };

  const changeStatus = (id, status) => {
    setUpdateError("");
    updateStatus(
      { id, status },
      { onError: (err) => setUpdateError(err?.message || "更新狀態失敗") },
    );
  };

  return (
    <div className="mx-auto mt-6 mb-10 max-w-lg space-y-5 px-4 sm:px-0">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
        <div className="h-2 w-full bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300" />
        <div className="space-y-4 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <div>
              <h1 className="text-xl font-bold text-slate-800">
                收到的領養申請
                <span className="ml-2 text-sm font-medium text-slate-400">
                  （共 {visible.length} 份）
                </span>
              </h1>
              <p className="mt-1 text-sm text-slate-500">
                依 AI 契合度與生活條件快速篩選適合領養人
              </p>
            </div>
            <span className="shrink-0 rounded-full border border-pink-200 px-3 py-1 text-sm font-semibold text-pink-600">
              中途審核後台
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block text-sm font-semibold text-pink-600">
              🐾 篩選毛孩
              <select
                value={petFilter}
                onChange={(event) => setPetFilter(event.target.value)}
                className="mt-1.5 w-full rounded-xl border border-pink-200 bg-white px-3 py-2 font-semibold text-pink-600 outline-none"
              >
                <option value="all">全部毛孩</option>
                {pets.map((pet) => (
                  <option key={pet.id} value={pet.id}>
                    {pet.name || "未命名浪浪"}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm font-semibold text-pink-600">
              🚩 處理狀態
              <select
                value={statusFilter}
                onChange={(event) => setStatusFilter(event.target.value)}
                className="mt-1.5 w-full rounded-xl border border-pink-200 bg-white px-3 py-2 font-semibold text-pink-600 outline-none"
              >
                <option value="all">全部狀態（{counts.all}）</option>
                {matchStatuses.map((status) => (
                  <option key={status} value={status}>
                    {matchStatusFosterLabel[status]}（{counts[status]}）
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setStatusFilter("all")}
              className={`rounded-full border px-3 py-1 text-sm font-medium transition ${
                statusFilter === "all"
                  ? "border-pink-500 bg-pink-500 text-white"
                  : "border-pink-100 bg-white text-slate-600 hover:border-pink-200"
              }`}
            >
              全部 · {counts.all}
            </button>
            {matchStatuses.map((status) => (
              <button
                key={status}
                type="button"
                onClick={() => setStatusFilter(status)}
                className={`rounded-full border px-3 py-1 text-sm font-medium transition ${
                  statusFilter === status
                    ? "border-pink-500 bg-pink-500 text-white"
                    : "border-pink-100 bg-white text-slate-600 hover:border-pink-200"
                }`}
              >
                {matchStatusFosterLabel[status]} · {counts[status]}
              </button>
            ))}
          </div>
        </div>
      </section>

      {isError && (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-md">
          <p className="text-slate-500">{error?.message || "讀取申請失敗"}</p>
        </div>
      )}

      {updateError && <p className="text-sm text-rose-500">{updateError}</p>}

      {!isError && visible.length === 0 && (
        <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-md">
          <p className="text-slate-500">這個條件下沒有領養申請</p>
          <p className="mt-2 text-sm text-slate-400">試試切換毛孩或處理狀態</p>
        </div>
      )}

      {visible.map((match) => (
        <SubmissionCard
          key={match.id}
          match={match}
          number={matches.findIndex((item) => item.id === match.id) + 1}
          onStatusChange={changeStatus}
          onReview={setReviewing}
          isUpdating={isUpdating}
        />
      ))}
    </div>
  );
}

export default ViewSubmission;
