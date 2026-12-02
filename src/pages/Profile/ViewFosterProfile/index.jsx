import useAuthQuery from "modules/authModules/hook";
import { PencilSparkles } from "lucide-react";
import { regionLabel, adopterRequirementsLabel } from "types/labelTypes";

function SectionTitle({ children }) {
  return (
    <h3 className="text-base font-bold text-pink-600 sm:text-lg">{children}</h3>
  );
}

function labelOf(labels, value) {
  if (!value) return "尚未填寫";
  return labels[value] || value;
}

function ViewFosterProfile({ setIsEditing }) {
  const { data: userProfile } = useAuthQuery.getUserProfile();

  const displayName = userProfile?.display_name || "";
  const avatarUrl = userProfile?.avatar_url || "";
  const profile = userProfile?.profile_data || {};
  const requirements = Array.isArray(profile.requirements)
    ? profile.requirements
    : [];

  return (
    <div className="mx-auto mt-6 mb-10 max-w-lg px-4 sm:px-0">
      <section className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-md">
        <div className="h-2 w-full bg-gradient-to-r from-[#F6339A] via-pink-400 to-rose-300" />

        <div className="space-y-5 p-6 sm:p-8">
          <div className="flex items-start justify-between gap-3">
            <h2 className="text-xl font-bold text-slate-800">送養人資料</h2>
            <button
              type="button"
              className="text-sm font-semibold text-pink-500 hover:text-pink-600"
              onClick={() => setIsEditing(true)}
            >
              <PencilSparkles className="h-4 w-4" />
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-slate-200 bg-[#FAF7F5]">
              {avatarUrl ? (
                <img
                  src={avatarUrl}
                  alt="個人照片"
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-xs text-slate-400">
                  尚無照片
                </div>
              )}
            </div>
            <div>
              <p className="text-sm font-medium text-slate-500">送養人</p>
              <p className="text-xl font-bold text-slate-800">
                {displayName || "尚未設定名稱"}
              </p>
            </div>
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          <div className="space-y-4">
            <SectionTitle>📍 所在地區 </SectionTitle>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 ms-6">
              <p>{labelOf(regionLabel, profile.region)}</p>
            </div>
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          <div className="space-y-4">
            <SectionTitle>📌 送養基本要求</SectionTitle>
            <div className="grid grid-cols-1">
              {requirements.length === 0 ? (
                <p className="text-slate-800">尚未填寫</p>
              ) : (
                requirements.map((requirement) => (
                  <p key={requirement}>
                    ✓ {labelOf(adopterRequirementsLabel, requirement)}
                  </p>
                ))
              )}
            </div>
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />

          <div className="space-y-4">
            <SectionTitle>📝 中途自介</SectionTitle>
            <div className="ms-6">
              <p className="whitespace-pre-wrap text-slate-800">
                {profile.bio?.trim() || "尚未填寫"}
              </p>
            </div>
          </div>

          <div className="w-full border-t border-dashed border-pink-300" />
        </div>
      </section>
    </div>
  );
}

export default ViewFosterProfile;
