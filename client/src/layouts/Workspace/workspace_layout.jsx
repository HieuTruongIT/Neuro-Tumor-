import React, { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { getWorkspaceByUID } from "../../services/workspace_service";
import { getProfileByUID } from "../../services/profile_service";

import DashboardTab from "../../components/dashboard_workspace";
import ChatbotTab from "../../components/chatbot_workspace";
import MinigameTab from "../../components/minigame_workspace";

import { auth } from "../../firebase/auth_config";
import { onAuthStateChanged } from "firebase/auth";

export default function WorkspaceLayout() {
  const navigate = useNavigate();

  const [workspace, setWorkspace] = useState(null);
  const [collapsed, setCollapsed] = useState(false);
  const [currentTab, setCurrentTab] = useState("Dashboard");
  const [usageExpanded, setUsageExpanded] = useState(false);

  const [uid, setUID] = useState(null);
  const [loadingWorkspace, setLoadingWorkspace] = useState(true);

  const [profile, setProfile] = useState(null);
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const popupRef = useRef(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setUID(user.uid);
      } else {
        window.location.href = "/overview";
      }
    });
    return () => unsubscribe();
  }, []);

  const menuItems = [
    { title: "Dashboard", icon: "dashboard" },
    { title: "Chatbot", icon: "smart_toy" },
    { title: "Mini Games", icon: "sports_esports" },
    { title: "Report", icon: "article" },
    { title: "Help", icon: "help" },
    { title: "Settings", icon: "settings" },
  ];

  useEffect(() => {
    if (!uid) return;

    async function fetchWorkspace() {
      try {
        const data = await getWorkspaceByUID(uid);
        setWorkspace(data.workspace);
      } catch (err) {
        console.error("Failed to fetch workspace:", err);
      } finally {
        setLoadingWorkspace(false);
      }
    }

    fetchWorkspace();
  }, [uid]);

  const avatarURL = workspace?.account?.photoURL || "/default-avatar.png";
  const iconStyle = { fontVariationSettings: "'wght' 700" };

  const usageData = {
    fileStorage: 2,
    messagesEvents: 29,
    tableRows: 43,
    vectorDBStorage: 0,
    aiSpendCurrent: 35.67,
    aiSpendLimit: 100,
  };

  const renderTab = () => {
    switch (currentTab) {
      case "Dashboard":
        return <DashboardTab workspace={workspace} uid={uid} />;
      case "Chatbot":
        return <ChatbotTab workspace={workspace} uid={uid} />;
      case "Mini Games":
        return <MinigameTab workspace={workspace} uid={uid} />;
      default:
        return null;
    }
  };

  const handleAvatarClick = async () => {
    try {
      const profileData = await getProfileByUID(uid);
      setProfile(profileData);
      setShowProfilePopup(!showProfilePopup);
    } catch (error) {
      console.error("Error fetching profile:", error);
    }
  };

  const handleOutsideClick = (e) => {
    if (popupRef.current && !popupRef.current.contains(e.target)) {
      setShowProfilePopup(false);
    }
  };

  const handleSignOut = () => {
    auth.signOut().then(() => {
      navigate("/overview");
    });
  };

  useEffect(() => {
    document.addEventListener("click", handleOutsideClick);
    return () => {
      document.removeEventListener("click", handleOutsideClick);
    };
  }, []);

  if (loadingWorkspace) return <p className="text-white"></p>;

  return (
    <div className="flex h-screen">
      <div
        className={`bg-[#1E1D21] text-white h-full transition-all flex flex-col justify-between ${
          collapsed ? "w-20" : "w-[250px]"
        } relative`}
      >
        <div>
          <div className="flex items-center gap-3 p-3">
            <img
              src={avatarURL}
              alt="avatar"
              className="rounded-md w-10 h-10 cursor-pointer"
              onClick={handleAvatarClick}
            />
            {!collapsed && (
              <div className="flex flex-1 items-center justify-between">
                <div className="flex flex-col overflow-hidden">
                  <h2 className="font-semibold text-white text-sm truncate">
                    {workspace.name}
                  </h2>
                  <p className="text-xs text-white truncate">
                    {workspace.workspaceType}
                  </p>
                </div>
                <span
                  className="material-symbols-outlined text-white"
                  style={{
                    ...iconStyle,
                    fontSize: "16px",
                    cursor: "pointer",
                    marginLeft: "12px",
                  }}
                >
                  expand_all
                </span>
              </div>
            )}
          </div>

          <nav className="mt-6 flex flex-col gap-2 px-2">
            {menuItems.map((item) => {
              const isActive = currentTab === item.title;
              return (
                <div
                  key={item.title}
                  onClick={() => setCurrentTab(item.title)}
                  className={`flex items-center gap-2 px-4 py-2 cursor-pointer text-white ${
                    isActive
                      ? "bg-gray-700 border-l-4 border-blue-500"
                      : "hover:bg-gray-500"
                  }`}
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ ...iconStyle, fontSize: "25px" }}
                  >
                    {item.icon}
                  </span>
                  {!collapsed && (
                    <span className="text-sm truncate">{item.title}</span>
                  )}
                </div>
              );
            })}
          </nav>
        </div>
          {!collapsed && (
            <div className="bg-[#111] border-t border-gray-700 p-4 text-white text-sm w-[230px] mx-auto rounded relative flex flex-col">
              {usageExpanded && (
                <div className="mb-3 flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    <span className="flex items-center gap-1 font-semibold">
                      Active
                    </span>
                    <span
                      className="material-symbols-outlined cursor-pointer"
                      onClick={() => setUsageExpanded(false)}
                    >
                      keyboard_arrow_down
                    </span>
                  </div>

                  {[
                    { label: "Images Upload", value: 55 },
                    { label: "Messages Bot", value: 29 },
                    { label: "Mini Games", value: 43 },
                    { label: "Report", value: 0 },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <div className="flex justify-between mb-1">
                        <span>{label}</span>
                        <span>{value}</span>
                      </div>
                      <div className="w-full bg-[#222] rounded h-2">
                        <div
                          className="bg-blue-500 h-2 rounded"
                          style={{ width: `${value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              )}

              <div
                className="flex flex-col cursor-pointer select-none mt-2"
                onClick={() => {
                  if (!usageExpanded) setUsageExpanded(true);
                }}
              >
                <div className="flex justify-between items-center mb-1">
                  <div className="flex items-center gap-1 font-semibold">
                    <span className="material-symbols-outlined text-blue-500">auto_graph</span>
                     Usage Data
                  </div>

                  {!usageExpanded && (
                    <span
                      className="material-symbols-outlined cursor-pointer"
                      onClick={(e) => {
                        e.stopPropagation();
                        setUsageExpanded(true);
                      }}
                    >
                      keyboard_arrow_up
                    </span>
                  )}
                </div>

                <div className="w-full bg-[#222] rounded h-2 relative">
                  <div
                    className="bg-blue-500 h-2 rounded"
                    style={{
                      width: `${(usageData.aiSpendCurrent / usageData.aiSpendLimit) * 100}%`,
                    }}
                  />
                </div>

                <div className="w-full flex justify-end mt-1">
                  <span className="text-xs text-gray-400">
                    {usageData.aiSpendCurrent.toFixed(2)} / {usageData.aiSpendLimit.toFixed(2)}%
                  </span>
                </div>
              </div>
            </div>
          )}
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex items-center justify-between bg-[#0c0c0f] px-4 h-14 text-white">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCollapsed(!collapsed)}
              className="text-white p-2 hover:bg-gray-700 rounded flex items-center"
            >
              <span
                className="material-symbols-outlined"
                style={{ fontVariationSettings: "'wght' 100" }}
              >
                {collapsed ? "dock_to_right" : "dock_to_left"}
              </span>
            </button>

            <span className="text-white">|</span>

            <div className="flex items-center gap-1 text-sm font-medium truncate">
              <span className="truncate text-gray-600">{workspace.name}</span>
              <span className="text-gray-600">{">"}</span>
              <span className="truncate text-gray-200">{currentTab}</span>
            </div>
          </div>

          <div className="flex items-center gap-4 text-white">
            <span className="material-symbols-outlined cursor-pointer" style={iconStyle}>article</span>
            <span className="material-symbols-outlined cursor-pointer" style={iconStyle}>headset_mic</span>
            <span className="material-symbols-outlined cursor-pointer" style={iconStyle}>notifications</span>
            <img
              src={avatarURL}
              alt="profile"
              className="w-8 h-8 rounded-full"
              onClick={handleAvatarClick}
            />
          </div>
        </div>

        {showProfilePopup && (
          <div
            ref={popupRef}
            className="absolute top-16 right-4 bg-black text-white p-4 rounded-lg shadow-lg z-10 w-66"
          >
            <div className="flex items-center gap-4 pb-4 border-b mb-4">
              <img
                src={profile?.photoURL || avatarURL}
                alt="Profile"
                className="w-12 h-12 rounded-full"
              />
              <div className="flex flex-col">
                <p className="font-semibold text-white">{profile?.name}</p>
                <p className="text-sm text-gray-400">{profile?.email}</p>
              </div>
            </div>
            <div className="flex flex-col gap-2">
              <button className="text-sm text-left flex items-center gap-2 hover:text-blue-500">
                <span className="material-symbols-outlined">settings</span>
                Account Settings
              </button>
              <button className="text-sm text-left flex items-center gap-2 hover:text-blue-500">
                <span className="material-symbols-outlined">link</span>
                Link social accounts
              </button>
              <button className="text-sm text-left flex items-center gap-2 hover:text-blue-500">
                <span className="material-symbols-outlined">lock</span>
                Change password
              </button>
              <button className="text-sm text-left flex items-center gap-2 hover:text-blue-500">
                <span className="material-symbols-outlined">bug_report</span>
                Report a bug
              </button>
              <button className="text-sm text-left flex items-center gap-2 hover:text-blue-500">
                <span className="material-symbols-outlined">palette</span>
                Appearance
              </button>
              <div className="border-t my-2"></div>
              <button
                className="text-sm text-left text-red-500 hover:text-red-700 flex items-center gap-2"
                onClick={handleSignOut}
              >
                <span className="material-symbols-outlined">exit_to_app</span>
                Sign out
              </button>
            </div>
          </div>
        )}

        <div className="w-[90%] h-[1px] bg-gray-300 mx-auto"></div>
        <main className="flex-1 bg-gray-100">{renderTab()}</main>
      </div>
    </div>
  );
}
