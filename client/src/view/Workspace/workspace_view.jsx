import { useEffect } from "react"; 
import { useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import WorkspaceLayout from "../../layouts/Workspace/workspace_layout";
import { getAuth } from "firebase/auth";

export default function WorkspaceView() {
  const location = useLocation();
  const auth = getAuth();
  const uid = auth.currentUser?.uid;

  useEffect(() => {
    if (location.state?.toastMessage) {
      toast.success(location.state.toastMessage);
    }
  }, [location.state]);

  if (!uid) return <div></div>;

  return <WorkspaceLayout uid={uid} />;
}
