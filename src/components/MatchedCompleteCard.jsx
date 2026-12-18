import { Heart, PawPrint, Sparkles } from "lucide-react";
import defaultAvatar from "../assets/images/default-avatar.svg";
import { useNavigate } from "@tanstack/react-router";

const nextSteps = [
  {
    title: "回看已產生的 AI 評估報告",
    detail: "檢視契合度、月開銷與準備金試算",
  },
  {
    title: "明天再來解鎖新的精選配對",
    detail: "AI 會依你的生活作息重新推薦合拍浪浪",
  },
  {
    title: "想調整條件就先更新個人資料",
    detail: "陪伴時間、預算或居住條件都可再微調",
  },
];

function DashedLine() {
  return (
    <span
      aria-hidden
      className="h-0.5 w-5 sm:w-8"
      style={{
        backgroundImage:
          "repeating-linear-gradient(90deg, #f9a8d4 0 4px, transparent 4px 8px)",
        backgroundSize: "8px 2px",
        backgroundRepeat: "repeat-x",
        backgroundPosition: "0 0",
      }}
    />
  );
}

function MatchedCompleteCard({ adopterName = "領養人", avatarUrl }) {
  const navigate = useNavigate();
  const onViewMatches = () => {
    navigate({
      to: "/myLikes",
    });
  };
  return (
    <section className="overflow-hidden rounded-[28px] border border-pink-100 bg-white shadow-lg shadow-pink-100">
      <div className="h-2 w-full bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300" />

      <div className="space-y-6 px-5 py-6 sm:px-8">
        <div className="text-center">
          <span className="inline-flex rounded-full bg-pink-50 px-3 py-1 text-xs font-semibold tracking-wide text-pink-600">
            MATCH COMPLETE · 配對結束
          </span>
          <h2 className="mt-4 text-xl font-extrabold text-slate-800">
            今天的精選毛孩都看過囉
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-500">
            喜歡的毛孩評估報告已為你保存，下次再來也能繼續配對新浪浪
          </p>
        </div>

        <div className="flex items-center justify-center gap-3 sm:gap-5">
          <div className="relative pb-3">
            <div className="h-24 w-24 overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF7F5]">
              <img
                src={avatarUrl || defaultAvatar}
                alt={adopterName}
                className="h-full w-full object-cover"
              />
            </div>
            <span className="absolute bottom-0 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-semibold text-slate-700 shadow-sm">
              {adopterName}
            </span>
          </div>

          <div className="flex flex-col items-center text-pink-300">
            <div className="flex items-center">
              <DashedLine />
              <span className="mx-1 flex h-8 w-8 items-center justify-center rounded-full bg-pink-50 text-pink-500">
                <Heart className="h-4 w-4 fill-current" />
              </span>
              <DashedLine />
            </div>
            <span className="mt-1 text-xs font-medium text-slate-400">
              已結束
            </span>
          </div>

          <div className="flex h-24 w-24 flex-col items-center justify-center rounded-2xl border-2 border-dashed border-pink-300 bg-pink-50 text-center text-pink-500">
            <PawPrint className="h-6 w-6" />
            <p className="mt-1 text-xs font-bold leading-tight">精選毛孩</p>
            <p className="text-[11px] font-medium text-pink-400">已瀏覽完畢</p>
          </div>
        </div>

        <div>
          <h3 className="flex items-center gap-1.5 text-sm font-bold text-pink-600">
            <Sparkles className="h-4 w-4" />
            你可以接著做這些事
          </h3>
          <ol className="mt-4 space-y-4">
            {nextSteps.map((item, index) => (
              <li key={item.title} className="flex gap-3">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-pink-500 text-xs font-bold text-white">
                  {index + 1}
                </span>
                <div>
                  <p className="text-sm font-bold text-slate-800">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-sm leading-relaxed text-slate-500">
                    {item.detail}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <button
          type="button"
          onClick={onViewMatches}
          disabled={!onViewMatches}
          className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#F6339A] to-rose-400 py-3.5 text-base font-bold text-white shadow-md shadow-pink-500/30 transition hover:opacity-95 disabled:opacity-60"
        >
          <Sparkles className="h-4 w-4 fill-current" />
          查看我的配對紀錄
        </button>
      </div>
    </section>
  );
}

export default MatchedCompleteCard;
