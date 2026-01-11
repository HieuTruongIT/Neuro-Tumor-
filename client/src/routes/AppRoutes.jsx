import { createBrowserRouter, RouterProvider, Navigate } from "react-router-dom";
import Overview from "../pages/Overview/overview_page";
import Authentication from "../pages/Authentication/authentication_page";
import WorkspacePage from "../pages/Workspace/workspace_page";
import StudioPage from "../pages/Studio/studio_page";

const router = createBrowserRouter(
  [
    {
      path: "/", 
      element: <Navigate to="overview" replace />, 
    },
    {
      path: "overview",
      element: <Overview />,
    },
    {
      path: "login",
      element: <Authentication />,
    },
    {
      path: "workspace",
      element: <WorkspacePage />,
    },
    {
      path: "studio",
      element: <StudioPage />,
    },
  ],
  {
    basename: "/app.neuro.cloud",
  }
);

export default function AppRouter() {
  return <RouterProvider router={router} />;
}
