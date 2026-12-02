import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import useAuthQuery from "modules/authModules/hook";
import profileModulesQuery from "modules/profileModules/hook";
import { ArrowRight } from "lucide-react";

function Register({ onStatus }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [role, setRole] = useState("adopter"); // 預設為領養人
  const { mutateAsync: signUp, isPending } = useAuthQuery.signUp();
  const { mutateAsync: insertProfile } = profileModulesQuery.insertProfile();

  const handleRegister = async (e) => {
    e.preventDefault();

    try {
      const data = await signUp({ email, password });
      if (!data.user?.id) throw new Error("註冊失敗，未取得使用者 ID");

      await insertProfile({
        id: data.user.id,
        display_name: displayName,
        role: role,
        profile_data: role === "adopter" ? { hasBalconyProtection: false } : {},
      });

      alert("註冊成功！請登入或開始使用。");
      // 導向到首頁或登入頁
      navigate({ to: "/" });
    } catch (error) {
      console.error("註冊發生錯誤:", error.message);
      alert("註冊失敗：" + error.message);
    }
  };

  return (
    <div className="mx-auto max-w-md bg-white rounded-3xl border border-slate-200 shadow-sm shadow-md overflow-hidden">
      <div className="h-2 w-full bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300"></div>
      <form onSubmit={handleRegister} className="p-6 space-y-4">
        <div className="mb-4">
          <h2 className="text-xl text-center">馬上註冊</h2>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setRole("adopter")}
            className={`rounded-xl border-1 p-4 text-left transition-colors  ${
              role === "adopter"
                ? "border-pink-500 bg-pink-50"
                : "border-slate-200 bg-[#FAF7F5] hover:border-pink-200"
            }`}
          >
            <p className="text-2xl text-center">🐶</p>
            <p
              className={`mt-2 text-sm font-bold text-center ${
                role === "adopter" ? "text-pink-600" : "text-slate-800"
              }`}
            >
              我要領養
            </p>
            <p className="mt-0.5 text-xs text-slate-500 text-center">
              尋找命定毛孩
            </p>
          </button>
          <button
            type="button"
            onClick={() => setRole("foster")}
            className={`rounded-xl border-1 p-4 text-left transition-colors ${
              role === "foster"
                ? "border-pink-500 bg-pink-50"
                : "border-slate-200 bg-[#FAF7F5] hover:border-pink-200"
            }`}
          >
            <p className="text-2xl text-center">🏡</p>
            <p
              className={`mt-2 text-sm font-bold text-center ${
                role === "foster" ? "text-pink-600" : "text-slate-800"
              }`}
            >
              我要送養
            </p>
            <p className="mt-0.5 text-xs text-slate-500 text-center">
              幫浪浪找家
            </p>
          </button>
        </div>

        <div>
          <input
            type="text"
            value={displayName}
            onChange={(e) => setDisplayName(e.target.value)}
            required
            className="border border-slate-200 p-2 w-full rounded-xl bg-[#FAF7F5]"
            placeholder="稱呼"
          />
        </div>

        <div>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="border border-slate-200 p-2 w-full rounded-xl bg-[#FAF7F5]"
            placeholder="Email"
          />
        </div>

        <div>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="border border-slate-200 p-2 w-full rounded-xl bg-[#FAF7F5]"
            placeholder="密碼"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-xl bg-pink-500 p-2  text-white hover:bg-pink-600 disabled:opacity-60"
        >
          {isPending ? (
            "註冊中..."
          ) : (
            <div className="flex items-center justify-center gap-2">
              <p>建立帳號並繼續</p>
              <ArrowRight className="w-4 h-4" />
            </div>
          )}
        </button>

        <div className="h-px w-full bg-slate-200" />

        <div className="text-center text-sm text-slate-500">
          <p>
            已是會員？{" "}
            <span
              className="text-pink-500 cursor-pointer"
              onClick={() => onStatus("login")}
            >
              登入
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Register;
