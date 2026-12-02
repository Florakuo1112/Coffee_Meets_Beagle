import { useEffect, useState } from "react";
import { supabase } from "utils/supabaseClient";
import useAuthQuery from "modules/authModules/hook";
import petsModulesQuery from "modules/petsModules/hook";

function Explore() {
  const { data: userProfile } = useAuthQuery.getUserProfile();
  const { data: petProfile } = petsModulesQuery.getPetProfile(
    "09a63aff-11f2-4f7a-99d8-7f079a25e225",
  );
  const [report, setReport] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    if (!userProfile || !petProfile) return;

    let cancelled = false;

    async function analyzePetMatch() {
      setErrorMessage("");
      const { data, error } = await supabase.functions.invoke(
        "analyze-pet-match",
        {
          body: {
            adopterProfile: userProfile,
            petInfo: petProfile,
          },
        },
      );

      if (cancelled) return;

      if (error) {
        console.error("analyze-pet-match error:", error);
        setErrorMessage(
          error.message || "評估失敗（可能是 CORS / Function 設定）",
        );
        return;
      }

      setReport(data?.report ?? data);
      console.log("AI 評估報告：", data?.report ?? data);
    }

    analyzePetMatch();
    return () => {
      cancelled = true;
    };
  }, [userProfile, petProfile]);

  return (
    <div className="mx-auto mt-6 mb-10 max-w-lg space-y-4 px-4 sm:px-0">
      <h1 className="text-xl font-bold text-slate-800">Explore</h1>
      {/* {!petId && (
        <p className="text-sm text-slate-500">
          尚未指定 petId，無法載入浪浪資料
        </p>
      )} */}
      {errorMessage && <p className="text-sm text-rose-500">{errorMessage}</p>}
      {report && (
        <pre className="overflow-auto rounded-xl border border-slate-200 bg-[#FAF7F5] p-4 text-sm text-slate-700">
          {typeof report === "string"
            ? report
            : JSON.stringify(report, null, 2)}
        </pre>
      )}
    </div>
  );
}

export default Explore;
