import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import { useQueryClient } from "@tanstack/react-query";
import useAuthQuery from "modules/authModules/hook";

function Login({ onStatus }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  // hook 必須在元件頂層呼叫
  const { mutateAsync, isPending } = useAuthQuery.signInWithPassword();

  const handleLogin = async (e) => {
    e.preventDefault();

    try {
      const data = await mutateAsync({ email, password });
      if (!data.user?.id) throw new Error("登入失敗，未取得使用者 ID");

      await queryClient.invalidateQueries({ queryKey: ["get", "userProfile"] });
      navigate({ to: "/profile" });
      alert("登入成功！請開始使用。");
    } catch (error) {
      console.error("登入發生錯誤:", error.message);
      alert("登入失敗：" + error.message);
    }
  };

  return (
    <div className="mx-auto max-w-md bg-white rounded-3xl border border-slate-200 shadow-sm shadow-md overflow-hidden">
      <div className="h-2 w-full bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300"></div>
      <form onSubmit={handleLogin} className="space-y-4 p-6">
        <div className="mb-4">
          <h2 className="text-xl text-center">歡迎回來</h2>
        </div>

        <div>
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full rounded-xl border border-slate-200 p-2 bg-[#FAF7F5]"
          />
        </div>

        <div>
          <input
            type="password"
            placeholder="密碼"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full rounded-xl border border-slate-200 p-2 bg-[#FAF7F5]"
          />
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="w-full rounded-xl bg-pink-500 p-2 font-bold text-white hover:bg-pink-600 disabled:opacity-60"
        >
          {isPending ? "登入中..." : "登入"}
        </button>

        <div className="h-px w-full bg-slate-200" />

        <div className="text-center text-sm text-slate-500">
          <p>
            還沒有帳號嗎？{" "}
            <span
              className="text-pink-500 cursor-pointer"
              onClick={() => onStatus("register")}
            >
              馬上註冊
            </span>
          </p>
        </div>
      </form>
    </div>
  );
}

export default Login;
