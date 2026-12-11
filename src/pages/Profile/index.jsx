import { useState } from "react";
import { useNavigate } from "@tanstack/react-router";
import useAuthQuery from "modules/authModules/hook";
import LoadingFallback from "components/LoadingFallBack";
import Popup from "components/Popup";
import EditProfile from "./EditProfile";
import ViewProfile from "./ViewProfile";
import ViewFosterProfile from "./ViewFosterProfile";
import EditFosterProfile from "./EditFosterProfile";

export default function Profile() {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);

  const { data: session, isPending: isSessionPending } =
    useAuthQuery.getSession();
  const {
    data: userProfile,
    isPending: isProfilePending,
    isError,
    error,
  } = useAuthQuery.getUserProfile();

  // 1) 先等 session 查完
  if (isSessionPending) return <LoadingFallback />;

  // 2) 沒登入 → 導回首頁登入／註冊
  if (!session) {
    return (
      <Popup
        title="尚未登入"
        message="請先登入後再查看個人檔案"
        onConfirm={() => navigate({ to: "/" })}
        confirmText="前往登入"
      />
    );
  }

  // 3) 已登入才等 profile（此時 enabled 才會是 true）
  if (isProfilePending) return <LoadingFallback />;

  if (isError) {
    return (
      <Popup
        title="載入失敗"
        message={error?.message || "請重新登入後再試"}
        onConfirm={() => navigate({ to: "/" })}
        confirmText="前往登入"
      />
    );
  }

  const role = userProfile?.role;
  if (!role) return <p>尚無角色資料</p>;

  return (
    <div>
      {role === "adopter" &&
        (isEditing ? (
          <EditProfile setIsEditing={setIsEditing} />
        ) : (
          <ViewProfile setIsEditing={setIsEditing} />
        ))}

      {role === "foster" &&
        (isEditing ? (
          <EditFosterProfile setIsEditing={setIsEditing} />
        ) : (
          <ViewFosterProfile setIsEditing={setIsEditing} />
        ))}
    </div>
  );
}
