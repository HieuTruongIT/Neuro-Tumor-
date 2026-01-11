import React from "react";

export default function Layout({ children, selectedStudio, setShowPreview, showPreview }) {
  return (
    <div className="h-screen bg-[#0c0c0c] text-white flex flex-col">
      <header className="w-full h-16 bg-black border-b border-gray-700 px-6 flex items-center justify-between">
        <div className="flex items-center gap-3 -ml-3">
          <div className="flex items-center space-x-2">
            <img
              src={selectedStudio?.photoURL || "/default-avatar.png"}
              className="w-10 h-10 rounded-xl object-cover"
              alt="Studio Avatar"
            />
            <div className="flex items-center space-x-1 text-lg font-semibold">
              <span className="text-gray-500">{selectedStudio?.name || "AI Studio"}</span>
              <span className="text-gray-400">/</span>
              <span class="material-symbols-outlined">stack_hexagon</span>
              <span className="text-gray-500 text-sm">Opening Studio</span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <label className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#212248] text-[#b39ddb] cursor-pointer text-sm font-semibold">
            <span className="material-symbols-rounded text-[#b39ddb]">cloud_upload</span>
            Explore Library
            <input type="file" multiple className="hidden" />
          </label>

          <button className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0b1f3a] text-[#69b3ff] text-sm font-semibold hover:bg-[#0f2b50]">
            <span className="material-symbols-rounded text-[#69b3ff]">rocket_launch</span>
            Deploy
          </button>
        </div>
      </header>
      {children}
    </div>
  );
}