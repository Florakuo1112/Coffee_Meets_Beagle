import { useState } from "react";
import { Info } from "lucide-react";

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-[#FAF7F5] p-2.5 text-slate-800 outline-none transition focus:border-pink-300 focus:ring-2 focus:ring-pink-100";

const labelClass =
  "mb-1.5 ms-2 block text-left text-sm font-medium text-slate-600";

function SendLikePopUp({ closePopUp, likeCurrentPet, setIsLiked }) {
  const [intro, setIntro] = useState("");
  const [lineId, setLineId] = useState("");

  const canSubmit = intro.trim() && lineId.trim();

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!canSubmit) return;
    likeCurrentPet?.(intro.trim(), lineId.trim());
    setIsLiked(true);
    closePopUp();
  };

  return (
    <div className="fixed inset-0 z-[99] flex items-center justify-center bg-black/40 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm overflow-hidden rounded-2xl bg-white shadow-xl text-center"
        role="dialog"
        aria-modal="true"
        aria-labelledby="send-like-title"
      >
        <div className="h-1.5 w-full bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300" />

        <div className="space-y-4 p-5">
          <div>
            <h3
              id="send-like-title"
              className="text-lg font-extrabold text-slate-800"
            >
              跟寄養家庭打個招呼吧!
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
              簡單介紹自己，並留下 LINE ID，方便對方與你聯繫
            </p>
          </div>

          <div>
            <label htmlFor="adopter-intro" className={labelClass}>
              自我介紹
              <span className="ml-1 font-normal text-slate-400">
                （給寄養家庭看）
              </span>
            </label>
            <textarea
              id="adopter-intro"
              rows={4}
              value={intro}
              onChange={(event) => setIntro(event.target.value)}
              placeholder="例如：我住台北，平日晚上與假日都能陪伴，有養過小動物的經驗…"
              className={`${fieldClass} resize-y leading-relaxed`}
            />
          </div>

          <div>
            <input
              id="line-id"
              type="text"
              value={lineId}
              onChange={(event) => setLineId(event.target.value)}
              placeholder="你的 LINE ID"
              autoComplete="off"
              className={fieldClass}
            />
          </div>

          <div className="flex justify-center gap-2 rounded-xl border border-dashed border-pink-200 bg-pink-50 text-xs leading-relaxed text-pink-600 py-1">
            <Info className="mt-0.5 h-3.5 w-3.5 shrink-0" />
            <span>
              送出後，寄養家庭會看到你的介紹與LINE，
              <br />
              再決定是否進一步聯繫。
            </span>
          </div>

          <div className="flex gap-2.5 pt-1">
            <button
              type="button"
              onClick={closePopUp}
              className="flex-1 rounded-full border border-slate-200 bg-white py-2.5 text-sm font-bold text-slate-600 transition hover:border-pink-200 hover:text-pink-500 disabled:opacity-60"
            >
              取消
            </button>
            <button
              type="submit"
              disabled={!canSubmit}
              className="flex-1 rounded-full bg-pink-500 py-2.5 text-sm font-bold text-white shadow-md shadow-pink-500/30 transition hover:bg-pink-600 disabled:opacity-60"
            >
              送出喜歡
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default SendLikePopUp;
