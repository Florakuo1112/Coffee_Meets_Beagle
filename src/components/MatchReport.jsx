import { useState } from "react";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  HeartHandshake,
  ShieldAlert,
  Stethoscope,
  Utensils,
  Wallet,
} from "lucide-react";
import SendLikePopUp from "components/SendLikePopUp";

const SETUP_ITEM_LABELS = {
  vaccines: "核心疫苗",
  neuter_spay: "絕育手術",
  litter_box: "便盆 / 貓砂盆",
  carrier: "安全外出籠",
  scratcher: "玩具 / 抓板",
  deworming: "基礎體內外驅蟲",
};

function SectionTitle({ icon: Icon, children }) {
  return (
    <h3 className="flex items-center gap-2 text-base font-bold text-pink-600 sm:text-lg">
      {Icon && <Icon className="h-4 w-4" />}
      {children}
    </h3>
  );
}

function Card({ children }) {
  return (
    <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
      <div className="space-y-4 p-6 sm:p-8">{children}</div>
    </section>
  );
}

function foodList(items, fallbackName, fallbackPrice) {
  if (Array.isArray(items) && items.length) {
    return items
      .filter((item) => item?.name || item?.price)
      .slice(0, 2)
      .map((item) => ({ name: item.name || "", price: item.price || "" }));
  }
  if (fallbackName) return [{ name: fallbackName, price: fallbackPrice || "" }];
  return [];
}

function isUnavailableFood(food) {
  const name = food?.name || "";
  return !name || name.includes("沒有符合") || name.includes("不排濕食");
}

function MatchReport({
  report,
  petName,
  likeCurrentPet,
  setShowReport,
  hideLike = false,
  closeLabel = hideLike ? "返回緣分清單" : "關閉",
}) {
  const [showSetupDetails, setShowSetupDetails] = useState(false);
  const [showSendLikePopUp, setShowSendLikePopUp] = useState(false);
  const [isLiked, setIsLiked] = useState(false);
  const isLowMatch = report.score < 6;
  const scorePercentage = Math.min(Math.max((report.score / 10) * 100, 0), 100);
  const radius = 34;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset =
    circumference - (scorePercentage / 100) * circumference;

  const recommendation = report.royal_canin_recommendation ?? {};
  const dryFoods = foodList(
    recommendation.dry_foods,
    recommendation.dry_food_name,
    recommendation.dry_food_price,
  );
  const wetFoods = foodList(
    recommendation.wet_foods,
    recommendation.wet_food_name,
    recommendation.wet_food_price,
  ).filter((food) => !isUnavailableFood(food) && food.price !== "NT$ 0");

  return (
    <div className="w-full space-y-5">
      <Card>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <span
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold ${
              isLowMatch
                ? "bg-yellow-300 text-slate-600"
                : "bg-green-300 text-slate-600"
            }`}
          >
            {isLowMatch ? "🚨建議審慎評估" : "😊 高度生活契合"}
          </span>
          <span className="text-sm text-slate-500">評估對象：{petName}</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="relative flex h-24 w-24 shrink-0 items-center justify-center">
            <svg className="h-24 w-24 -rotate-90" viewBox="0 0 84 84">
              <circle
                cx="42"
                cy="42"
                r={radius}
                stroke={isLowMatch ? "#e5e5e5" : "#fce7f3"}
                strokeWidth="7"
                fill="transparent"
              />
              <circle
                cx="42"
                cy="42"
                r={radius}
                stroke={isLowMatch ? "#94a3b8" : "#F6339A"}
                strokeWidth="7"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                strokeLinecap="round"
                fill="transparent"
                className="transition-all duration-700 ease-out"
              />
            </svg>
            <div className="absolute flex flex-col items-center">
              <span className="text-2xl font-extrabold leading-none text-slate-800">
                {report.score.toFixed(1)}
              </span>
              <span className="mt-0.5 text-xs font-medium text-slate-500">
                / 10 分
              </span>
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-xl font-bold leading-snug text-slate-800">
              {report.headline}
            </h2>
            <p className="mt-1 text-sm leading-relaxed text-slate-500">
              結合雙方作息、活動量、飲食配方與長期醫療預算的綜合模擬結果。
            </p>
          </div>
        </div>
      </Card>

      <Card>
        <div className="space-y-3">
          <SectionTitle icon={AlertTriangle}>領養前必看</SectionTitle>
          <ul className="space-y-2">
            {report.cautions.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-sm leading-relaxed text-slate-800"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-400" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full border-t border-dashed border-pink-300" />

        <div className="space-y-3">
          <SectionTitle icon={CheckCircle2}>契合亮點</SectionTitle>
          <ul className="space-y-2">
            {report.highlights.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-2 text-sm leading-relaxed text-slate-800"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-pink-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </Card>

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <SectionTitle icon={HeartHandshake}>照護與陪伴需求</SectionTitle>
          <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-pink-300 bg-[#faf5f0] px-3 py-1 text-sm font-medium text-pink-600">
            <Clock className="h-3.5 w-3.5" />
            每日 {report.care_companionship.daily_hours_needed}
          </span>
        </div>
        <p className="text-sm leading-relaxed text-slate-800">
          {report.care_companionship.companionship_match_note}
        </p>
        <div className="flex flex-wrap gap-2">
          {report.care_companionship.care_focus_tags.map((tag, idx) => (
            <span
              key={idx}
              className="rounded-full border border-pink-300 bg-[#faf5f0] px-3 py-1 text-sm font-medium text-pink-600"
            >
              {tag}
            </span>
          ))}
        </div>
      </Card>

      <Card>
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <SectionTitle icon={Utensils}>法國皇家營養方案</SectionTitle>
            <p className="mt-1 text-sm text-slate-500">依毛孩年齡與體重配置</p>
          </div>
          <span className="shrink-0 rounded-full bg-red-500 px-3 py-1 text-xs font-semibold text-white">
            👑 Royal Canin
          </span>
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {dryFoods.map((food, index) => (
            <div
              key={`dry-${food.name}`}
              className="rounded-2xl border border-[#ecdfce] bg-[#faf5f0] p-3"
            >
              <p className="text-sm font-medium text-slate-500">
                {dryFoods.length > 1 ? `推薦乾糧 ${index + 1}` : "推薦乾糧"}
              </p>
              <p className="mt-1 text-sm font-bold text-slate-800">
                {food.name}
              </p>
              <p className="mt-1 text-sm font-semibold text-pink-600">
                {food.price}
              </p>
            </div>
          ))}

          {wetFoods.map((food, index) => (
            <div
              key={`wet-${food.name}`}
              className="rounded-2xl border border-[#ecdfce] bg-[#faf5f0] p-3"
            >
              <p className="text-sm font-medium text-slate-500">
                {wetFoods.length > 1 ? `搭配濕食 ${index + 1}` : "搭配濕食"}
              </p>
              <p className="mt-1 text-sm font-bold text-slate-800">
                {food.name}
              </p>
              <p className="mt-1 text-sm font-semibold text-pink-600">
                {food.price}
              </p>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-slate-200 bg-[#FAF7F5] p-3 text-sm leading-relaxed text-slate-800">
          <p className="font-medium text-slate-500">每日餵食計畫</p>
          <p className="mt-1">{recommendation.daily_mixed_feeding_plan}</p>
          <div className="my-3 w-full border-t border-dashed border-pink-300" />
          <p>{recommendation.reason}</p>
        </div>
      </Card>

      <Card>
        <div>
          <SectionTitle icon={Wallet}>養寵財務</SectionTitle>
          <p className="mt-1 text-sm text-slate-500">台幣行情估算</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-[#FAF7F5] p-4">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm font-medium text-slate-500">
              預估每月固定開銷
            </span>
            <span className="text-lg font-bold text-pink-600">
              {report.monthly_expenses.total_range}
            </span>
          </div>
          <div className="mt-3 space-y-2 border-t border-dashed border-pink-300 pt-3 text-sm">
            <div className="flex justify-between gap-3 text-slate-800">
              <span>乾飼料月費</span>
              <span className="font-semibold">
                {report.monthly_expenses.dry_food_monthly}
              </span>
            </div>
            {report.monthly_expenses.wet_food_monthly !== "NT$ 0" && (
              <div className="flex justify-between gap-3 text-slate-800">
                <span>濕食餐包月費</span>
                <span className="font-semibold">
                  {report.monthly_expenses.wet_food_monthly}
                </span>
              </div>
            )}
            <div className="flex justify-between gap-3 text-slate-800">
              <span>日常耗材與清潔</span>
              <span className="font-semibold">
                {report.monthly_expenses.litter_and_consumables}
              </span>
            </div>
          </div>
          <p className="mt-3 text-sm leading-relaxed text-slate-800">
            {report.monthly_expenses.budget_comparison_note}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-[#FAF7F5] p-4">
          <button
            type="button"
            onClick={() => setShowSetupDetails(!showSetupDetails)}
            className="flex w-full items-center justify-between gap-3 text-left"
          >
            <div>
              <p className="text-sm font-bold text-slate-800">
                領養初期一次性準備金
              </p>
              <p className="mt-1 text-sm text-slate-500">
                {showSetupDetails ? "收合" : "展開"} 6 項裝備與基礎醫療明細
              </p>
            </div>
            <div className="flex shrink-0 items-center gap-1 text-pink-600">
              <span className="text-sm font-bold">
                {report.initial_setup_cost.total_range}
              </span>
              {showSetupDetails ? (
                <ChevronUp className="h-4 w-4" />
              ) : (
                <ChevronDown className="h-4 w-4" />
              )}
            </div>
          </button>

          {showSetupDetails && (
            <div className="mt-3 grid grid-cols-1 gap-3 border-t border-dashed border-pink-300 pt-3 sm:grid-cols-2">
              {Object.keys(report.initial_setup_cost.items).map((key) => {
                const val = report.initial_setup_cost.items[key];
                const isDone = val.includes("已完成") || val.includes("NT$ 0");
                return (
                  <div
                    key={key}
                    className="rounded-2xl border border-slate-200 bg-white p-3"
                  >
                    <p className="text-sm font-medium text-slate-500">
                      {SETUP_ITEM_LABELS[key]}
                    </p>
                    <p
                      className={`mt-1 text-sm font-semibold ${isDone ? "text-pink-600" : "text-slate-800"}`}
                    >
                      {val}
                    </p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <div className="space-y-3">
          <SectionTitle icon={Stethoscope}>年度健檢與醫療準備金</SectionTitle>
          <div className="space-y-3 text-sm leading-relaxed text-slate-800">
            <div className="rounded-2xl border border-slate-200 bg-[#FAF7F5] p-3">
              <p className="font-medium text-slate-500">年度健檢與洗牙</p>
              <p className="mt-1">
                {report.medical_and_health_reserve.annual_checkup_and_dental}
              </p>
            </div>
            <div className="rounded-2xl border border-slate-200 bg-[#FAF7F5] p-3">
              <p className="font-medium text-slate-500">突發疾病與急診</p>
              <p className="mt-1">
                {report.medical_and_health_reserve.sudden_illness_cost_estimate}
              </p>
            </div>
            <div className="flex items-start gap-2 rounded-2xl border border-pink-300 bg-[#faf5f0] p-3 font-medium text-pink-600">
              <ShieldAlert className="mt-0.5 h-4 w-4 shrink-0" />
              <span>
                {report.medical_and_health_reserve.recommended_emergency_fund}
              </span>
            </div>
          </div>
        </div>
      </Card>

      <div className="flex items-stretch gap-3">
        <button
          type="button"
          onClick={() => setShowReport(false)}
          disabled={!setShowReport}
          className="flex flex-1 items-center justify-center rounded-full border border-slate-200 bg-white px-3 py-3 text-sm font-bold text-slate-600 transition hover:border-pink-300 hover:text-pink-600 disabled:opacity-60"
        >
          {closeLabel}
        </button>
        {!hideLike && (
          <button
            type="button"
            onClick={() => setShowSendLikePopUp(true)}
            className="flex min-w-0 flex-1 flex-col items-center justify-center gap-0.5 rounded-full bg-pink-500 px-3 py-3 text-sm font-bold leading-tight text-white shadow-md shadow-pink-500/30 transition hover:bg-pink-600 disabled:opacity-60"
          >
            <span className="text-xs font-medium">🤍送出喜歡</span>
          </button>
        )}
      </div>

      {showSendLikePopUp && (
        <SendLikePopUp
          closePopUp={() => setShowSendLikePopUp(false)}
          likeCurrentPet={likeCurrentPet}
          setIsLiked={() => setIsLiked(true)}
        />
      )}
    </div>
  );
}

export default MatchReport;
