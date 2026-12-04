import { useState, useMemo } from "react";
import { supabase } from "utils/supabaseClient";
import useAuthQuery from "modules/authModules/hook";
import matchesModulesQuery from "modules/matchesModules/hook";
import ProfileReminderCard from "components/ProfileReminderCard";
import ExploreCard from "components/ExploreCard";
import MatchedPetCard from "components/MatchedPetCard";
import MatchReport from "components/MatchReport";

import { companionshipLabel } from "types/labelTypes";

const requiredFieldsMap = {
  residentCondition: ["region", "hasBalconyProtection", "housingType"],
  careCondition: ["dailyCompanionshipTime", "experienceYears", "monthlyBudget"],
  personality: ["notes"],
};

const requiredFields = Object.values(requiredFieldsMap).flat();

function isFieldMissing(value) {
  if (typeof value === "boolean" || typeof value === "number") return false;
  if (Array.isArray(value)) return value.length === 0;
  return value == null || String(value).trim() === "";
}

function Explore() {
  const { data: userProfile, isLoading: isUserProfileLoading } =
    useAuthQuery.getUserProfile();
  const { mutate: insertMatch } = matchesModulesQuery.insertMatch();
  const [matchedPets, setMatchedPets] = useState([]);
  const [showReport, setShowReport] = useState(false);
  const [report, setReport] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [hasMatched, setHasMatched] = useState(false);
  const [currentPetIndex, setCurrentPetIndex] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isMatching, setIsMatching] = useState(false);

  const matchingPet = async () => {
    if (!userProfile) {
      setErrorMessage("資料尚未載入完成");
      return;
    }
    setIsMatching(true);
    setErrorMessage("");
    try {
      const { data, error } = await supabase.functions.invoke(
        "recommend-pets",
        {
          body: {
            adopterProfile: userProfile,
          },
        },
      );
      if (error) {
        console.error("recommend-pets error:", error);
        setErrorMessage(
          error.message || "配對失敗（可能是 CORS / Function 設定）",
        );
        return;
      }
      const list = Array.isArray(data?.matches)
        ? data.matches
        : Array.isArray(data)
          ? data
          : [];
      setMatchedPets(list);
      setCurrentPetIndex(0);
      setHasMatched(list.length > 0);
      if (!list.length) setErrorMessage("目前沒有適合的毛孩");
      console.log("AI 配對結果：", list);
    } finally {
      setIsMatching(false);
    }
  };

  const analyzePetMatch = async (selectedPet) => {
    if (!userProfile || !selectedPet) {
      setErrorMessage("資料尚未載入完成");
      return;
    }

    setIsAnalyzing(true);
    setErrorMessage("");
    try {
      const { data, error } = await supabase.functions.invoke(
        "analyze-pet-match",
        {
          body: {
            adopterProfile: userProfile,
            petInfo: selectedPet,
          },
        },
      );

      if (error) {
        console.error("analyze-pet-match error:", error);
        setErrorMessage(
          error.message || "評估失敗（可能是 CORS / Function 設定）",
        );
        return;
      }

      setReport(data?.report ?? data);
      insertMatch({
        adopter_id: userProfile.id,
        pet_id: selectedPet.id, // 或 pet_id
        ai_report: data?.report ?? data, // 若表有這個欄位
      });
      setShowReport(true);
      console.log("AI 評估報告：", data?.report ?? data);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const { profileCompletionPercent, missingFields } = useMemo(() => {
    const buildMissingMap = (profileData = {}) =>
      Object.fromEntries(
        Object.entries(requiredFieldsMap).map(([section, keys]) => [
          section,
          keys.filter((key) => isFieldMissing(profileData[key])),
        ]),
      );

    if (!userProfile?.profile_data) {
      return {
        profileCompletionPercent: 0,
        missingFields: buildMissingMap(),
      };
    }

    const missing = buildMissingMap(userProfile.profile_data);
    const missingCount = Object.values(missing).flat().length;

    return {
      missingFields: missing,
      profileCompletionPercent: Math.round(
        ((requiredFields.length - missingCount) / requiredFields.length) * 100,
      ),
    };
  }, [userProfile]);

  return (
    <div className="mx-auto mt-6 mb-10 max-w-lg space-y-4 px-4 sm:px-0">
      {profileCompletionPercent < 100 && !hasMatched ? (
        <ProfileReminderCard
          percent={profileCompletionPercent}
          missingFields={missingFields}
          isUserProfileLoading={isUserProfileLoading}
        />
      ) : hasMatched ? (
        showReport ? (
          <MatchReport
            report={report}
            petName={matchedPets[currentPetIndex]?.name || ""}
          />
        ) : (
          <MatchedPetCard
            pet={matchedPets[currentPetIndex]}
            onNext={() =>
              setCurrentPetIndex((index) =>
                matchedPets.length ? (index + 1) % matchedPets.length : 0,
              )
            }
            onSelect={analyzePetMatch}
          />
        )
      ) : (
        <ExploreCard
          adopterName={userProfile?.display_name || "領養人"}
          avatarUrl={userProfile?.avatar_url}
          dailyTime={
            companionshipLabel[
              userProfile?.profile_data?.dailyCompanionshipTime
            ] || ""
          }
          onMatch={matchingPet}
          isMatching={isMatching}
        />
      )}

      {errorMessage && <p className="text-sm text-rose-500">{errorMessage}</p>}
    </div>
  );
}

export default Explore;
