import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import { getWorkspaceByUID } from "../services/workspace_service";
import { getStudiosByWorkspaceUID } from "../services/studio_service";


export default function DashboardTab() {
  const [workspace, setWorkspace] = useState(null);
  const [uid, setUID] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [popup, setPopup] = useState(null);
  const [hovered, setHovered] = useState(null);
  const [studios, setStudios] = useState([]);
  const [studioCount, setStudioCount] = useState(0);
  const [recentActivity, setRecentActivity] = useState([]);
  const [selectedStudio, setSelectedStudio] = useState(null);
  const [loadingStep, setLoadingStep] = useState(null);

  useEffect(() => {
    const storedStudio = localStorage.getItem("selectedStudio");
    if (storedStudio) setSelectedStudio(JSON.parse(storedStudio));
  }, []);


  const navigate = useNavigate();

  const handleOpenInStudio = () => {
    setLoadingStep(1);
    setTimeout(() => setLoadingStep(2), 3000);
    setTimeout(() => setLoadingStep(3), 5000);
    setTimeout(() => {
      window.open("/app.neuro.cloud/studio", "_blank");
      setLoadingStep(null);
    }, 7000);
  };

  useEffect(() => {
    const storedUID = localStorage.getItem("userUID");
    setUID(storedUID);
  }, []);

  useEffect(() => {
    if (!uid) return;

    async function fetchWorkspace() {
      const data = await getWorkspaceByUID(uid);
      setWorkspace(data.workspace || data);
    }

    async function fetchStudios() {
      const data = await getStudiosByWorkspaceUID(uid);
      const studiosArray = Object.keys(data.studios || {}).map((key) => ({
        id: key,
        ...data.studios[key],
      }));
      setStudios(studiosArray);
      setStudioCount(Math.min(data.studioCount, 10));
      setRecentActivity(data.recentActivity || []);
    }

    fetchWorkspace();
    fetchStudios();
  }, [uid]);

  useEffect(() => {
    if (loadingStep) {
      const prevent = (e) => {
        e.stopPropagation();
        e.preventDefault();
      };
      window.addEventListener("click", prevent, true);
      return () => window.removeEventListener("click", prevent, true);
    }
  }, [loadingStep]);

  if (!workspace) return <div></div>;

  const filteredStudios = studios.filter((studio) =>
    studio.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="flex flex-col h-full bg-black text-white p-6">
      <div className="flex items-center justify-between mb-6 w-full">
        <div className="flex items-center gap-3">
          <img
            src={workspace.account?.photoURL || "/default-avatar.png"}
            className="w-15 h-15 rounded-md"
          />
          <div>
            <div className="text-xl font-semibold">{workspace.name}</div>
            <div className="text-xs bg-blue-700 px-2 py-0.5 rounded w-fit mt-1">
              {workspace.workspaceType}
            </div>
          </div>
        </div>
        <button className="px-4 py-2 bg-blue-600 rounded hover:bg-blue-700">
          + Create Studio
        </button>
      </div>

      <div className="flex w-full gap-6">
        <div className="flex flex-col w-4/5">
          <div className="flex items-center gap-4 mb-6">
            <div className="relative w-full">
              <input
                type="text"
                placeholder="Search"
                className="w-full bg-[#1b1b1b] border border-[#333] p-1 pl-10 pr-3 rounded"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              <span className="material-symbols-outlined text-gray-400 absolute left-3 top-1/2 -translate-y-1/2">
                search
              </span>
            </div>
          </div>

          {filteredStudios.map((studio) => (
            <div
              key={studio.id}
              className="bg-[#111] border border-[#222] hover:bg-[#161616] rounded p-4 flex items-center justify-between mb-3 relative cursor-pointer"
              onClick={(e) => {
                if (loadingStep) e.stopPropagation();
              }}
            >
              <div className="flex items-center gap-3">
                <img src={studio.photoURL} className="w-12 h-12 rounded-full" />
                <div>
                  <div className="font-semibold">{studio.name}</div>
                  <div className="flex items-center justify-between mt-1">
                    <div className="text-xs text-gray-500">
                      Deployed {studio.createdTimeAgo}
                    </div>
                    <div className="text-xs text-green-400">
                      {studio.trend ?? "No change"}
                    </div>
                  </div>
                  <div className="border-b border-gray-300 mt-2"></div>
                </div>
              </div>

              <div className="flex gap-2 items-center">
                <button
                  onMouseEnter={() => setHovered(studio.id)}
                  onMouseLeave={() => setHovered(null)}
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedStudio(studio);
                    localStorage.setItem("selectedStudio", JSON.stringify(studio));
                    handleOpenInStudio();
                  }}
                  className="p-1 rounded hover:bg-[#333]"
                >
                  <span className="material-symbols-outlined text-gray-300 text-[20px]">
                    edit_square
                  </span>
                </button>

                {hovered === studio.id && (
                  <div className="absolute bottom-full right-10 mb-1 px-2 py-1 text-xs bg-gray-700 rounded">
                    Edit in studio
                  </div>
                )}

                <button
                  className="p-1 rounded hover:bg-[#333]"
                  onClick={(e) => {
                    e.stopPropagation();
                    setPopup((p) => (p === studio.id ? null : studio.id));
                  }}
                >
                  <span className="material-symbols-outlined text-gray-300 text-[25px]">
                    more_vert
                  </span>
                </button>
              </div>

              {popup === studio.id && (
                <div className="absolute right-0 top-full mt-2 bg-[#222] border border-[#333] rounded shadow-lg w-45">
                  <button className="flex items-center w-full px-3 py-2 gap-2 hover:bg-[#333]">
                    <span className="material-symbols-outlined text-gray-300 text-[18px]">
                      edit_square
                    </span>
                    <span className="text-sm text-white">Rename</span>
                  </button>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedStudio(studio);
                      localStorage.setItem("selectedStudio", JSON.stringify(studio));
                      handleOpenInStudio();
                    }}
                    className="flex items-center w-full px-3 py-2 gap-2 hover:bg-[#333]"
                  >
                    <span className="material-symbols-outlined text-gray-300 text-[18px]">
                      open_in_new
                    </span>
                    <span className="text-sm text-white">Open in Studio</span>
                  </button>

                  <div className="border-t border-gray-700 w-[80%] mx-auto"></div>

                  <button className="flex items-center w-full px-3 py-2 gap-2">
                    <span className="material-symbols-outlined text-red-400 text-[18px]">
                      delete
                    </span>
                    <span className="text-sm text-red-400">Delete</span>
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="w-1/4 flex flex-col gap-6">
          <div className="bg-[#111] border border-[#222] rounded p-4">
            <div className="flex justify-between mb-3">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-blue-500">
                  sticker
                </span>
                <div className="font-semibold">Studio</div>
              </div>
              <button className="px-3 py-1 bg-[#333] rounded hover:bg-[#444]">
                Manage
              </button>
            </div>
            <div className="w-full bg-[#222] rounded h-3">
              <div
                className="bg-blue-500 h-3 rounded"
                style={{ width: `${(studioCount / 10) * 100}%` }}
              />
            </div>
            <div className="text-gray-400 text-sm mt-2">
              {studioCount} of 10 used
            </div>
          </div>

          <div className="bg-[#111] border border-[#222] rounded p-4">
            <div className="flex justify-between mb-3">
              <div className="font-semibold">Recent Activity</div>
              <button className="px-3 py-1 bg-[#333] rounded hover:bg-[#444]">
                View All
              </button>
            </div>
            <div className="flex flex-col gap-4 max-h-[55vh] overflow-y-auto">
              {recentActivity.map((act, i) => (
                <div key={i} className="flex gap-3 items-start">
                  <img
                    src={workspace.account?.photoURL || "/default-avatar.png"}
                    className="w-7 h-7 rounded-full"
                  />
                  <div>
                    <div className="text-xs text-gray-400">
                      {new Date(act.time).toLocaleString()}
                    </div>
                    <div className="text-sm">{act.detail}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {loadingStep && (
        <div className="fixed inset-0 bg-black bg-opacity-70 backdrop-blur-md z-50 flex flex-col items-center justify-center gap-6">
          <div className="relative w-28 h-28 flex items-center justify-center">
            <div
              className="absolute w-28 h-28 rounded-full border-[3px] border-gray-700 border-t-gray-400 animate-spin"
              style={{ animationDuration: "1.1s" }}
            />
            <img
              src={selectedStudio?.photoURL || "/default-avatar.png"}
              className="w-24 h-24 rounded-full shadow-xl"
            />
          </div>

          <div
            key={loadingStep}
            className="text-gray-400 text-xl font-semibold animate-[fadeSlide_0.5s_ease-out]"
          >
            {loadingStep === 1 && "Loading Workspace…"}
            {loadingStep === 2 && "Loading Studio…"}
            {loadingStep === 3 && "Loading Plugins…"}
          </div>

          <style>{`
            @keyframes fadeSlide {
              0% { opacity: 0; transform: translateY(8px); }
              100% { opacity: 1; transform: translateY(0); }
            }
          `}</style>
        </div>
      )}
    </div>
  );
}
