import { useState, useMemo } from "react";
import { supabase } from "utils/supabaseClient";
import useAuthQuery from "modules/authModules/hook";
import matchesModulesQuery from "modules/matchesModules/hook";
import petsModulesQuery from "modules/petsModules/hook";
import ProfileReminderCard from "components/ProfileReminderCard";
import ExploreCard from "components/ExploreCard";
import MatchedPetCard from "components/MatchedPetCard";
import MatchReport from "components/MatchReport";
import MatchedCompleteCard from "components/MatchedCompleteCard";
import Popup from "components/Popup";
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
  const { mutate: insertPetDecision } = petsModulesQuery.insertPetDecision();
  const [matchedPets, setMatchedPets] = useState([]);
  const [showReport, setShowReport] = useState(false);
  const [report, setReport] = useState(null);
  const [errorMessage, setErrorMessage] = useState("");
  const [hasMatched, setHasMatched] = useState(false);
  const [currentPetIndex, setCurrentPetIndex] = useState(0);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [isMatching, setIsMatching] = useState(false);
  const [isMatchComplete, setIsMatchComplete] = useState(false);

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
      if (!list.length) {
        setErrorMessage("目前沒有適合的毛孩");
        return;
      }
      setMatchedPets(list);
      setCurrentPetIndex(0);
      setHasMatched(true);
      setIsMatchComplete(false);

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
    if (report) {
      setShowReport(true);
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
      setShowReport(true);
      console.log("AI 評估報告：", data?.report ?? data);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const likeCurrentPet = async (intro, lineId) => {
    if (!userProfile || !report || !matchedPets[currentPetIndex]?.pet_id) {
      setErrorMessage("資料尚未載入完成");
      return;
    }
    insertMatch({
      adopter_id: userProfile.id,
      pet_id: matchedPets[currentPetIndex]?.pet_id,
      ai_report: report,
      intro_message: intro,
      line_id: lineId,
      status: "pending",
    });

    insertPetDecision({
      adopter_id: userProfile.id,
      pet_id: matchedPets[currentPetIndex]?.pet_id,
      decision: "like",
    });

    setShowReport(false);
    if (currentPetIndex === matchedPets.length - 1) {
      setIsMatchComplete(true);
      return;
    }
    setCurrentPetIndex((prev) => prev + 1);
    setReport(null);
  };

  const passCurrentPet = async () => {
    if (!userProfile || !matchedPets[currentPetIndex]?.pet_id) {
      setErrorMessage("資料尚未載入完成");
      return;
    }
    insertPetDecision({
      adopter_id: userProfile.id,
      pet_id: matchedPets[currentPetIndex]?.pet_id,
      decision: "pass",
    });
    if (currentPetIndex === matchedPets.length - 1) {
      setIsMatchComplete(true);
      return;
    }
    setCurrentPetIndex((prev) => prev + 1);
    setReport(null);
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

  const isLastPet =
    matchedPets.length > 0 && currentPetIndex === matchedPets.length - 1;

  let card = null;
  if (userProfile && profileCompletionPercent < 100) {
    card = (
      <ProfileReminderCard
        percent={profileCompletionPercent}
        missingFields={missingFields}
        isUserProfileLoading={isUserProfileLoading}
      />
    );
  } else if (userProfile && hasMatched && showReport) {
    card = (
      <MatchReport
        report={report}
        petName={matchedPets[currentPetIndex]?.name || ""}
        likeCurrentPet={likeCurrentPet}
        setShowReport={setShowReport}
      />
    );
  } else if (userProfile && hasMatched && isMatchComplete) {
    card = (
      <MatchedCompleteCard
        adopterName={userProfile.display_name || "領養人"}
        avatarUrl={userProfile.avatar_url}
      />
    );
  } else if (userProfile && hasMatched) {
    card = (
      <MatchedPetCard
        pet={matchedPets[currentPetIndex]}
        passCurrentPet={passCurrentPet}
        analyzePetMatch={analyzePetMatch}
        isAnalyzing={isAnalyzing}
        lastPet={isLastPet}
      />
    );
  } else if (userProfile) {
    card = (
      <ExploreCard
        adopterName={userProfile.display_name || "領養人"}
        avatarUrl={userProfile.avatar_url}
        dailyTime={
          companionshipLabel[
            userProfile.profile_data?.dailyCompanionshipTime
          ] || ""
        }
        onMatch={matchingPet}
        isMatching={isMatching}
      />
    );
  }

  return (
    <>
      <div className="mx-auto mt-6 pb-10 max-w-lg space-y-4 px-4 sm:px-0">
        {card}
      </div>
      {errorMessage && (
        <Popup
          title="錯誤"
          message={errorMessage}
          onConfirm={() => setErrorMessage("")}
          confirmText="確認"
        />
      )}
    </>
  );
}

export default Explore;
