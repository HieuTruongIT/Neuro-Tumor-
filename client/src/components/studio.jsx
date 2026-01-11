import React, { useState, useRef, useEffect } from "react";
import brainTumorService from "../services/brainTumor_service";

const MODELS = [
  {
    key: "detection",
    name: "Detection",
    icon: "visibility",
    description: "Detect objects and features in images.",
    speed: "Fast",
    accuracy: "92%",
  },
  {
    key: "classification",
    name: "Classification",
    icon: "category",
    description: "Classify images into predefined categories.",
    speed: "Fast",
    accuracy: "89%",
  },
  {
    key: "segmentation",
    name: "Segmentation",
    icon: "layers",
    description: "Segment images into meaningful regions.",
    speed: "Fast",
    accuracy: "95%",
  },
];

export default function Studio({ setShowPreview, showPreview, setShowResult, showResult }) {
  const [images, setImages] = useState([]);
  const [activeImage, setActiveImage] = useState(null);
  const [selectedModels, setSelectedModels] = useState([]);
  const [activeModel, setActiveModel] = useState(null);
  const [previewWidth, setPreviewWidth] = useState(300);
  const [resultWidth, setResultWidth] = useState(400);

  const [results, setResults] = useState({});
  const [isDeploying, setIsDeploying] = useState(false);
  const [logs, setLogs] = useState([]);

  const [activeTab, setActiveTab] = useState("eventDebugger");
  const [bottomPanelHeight, setBottomPanelHeight] = useState(160);
  const [isBottomPanelPinned, setIsBottomPanelPinned] = useState(false);

  const isResizing = useRef(false);
  const isResizingBottom = useRef(false);
  const currentResizer = useRef(null);

  const addLog = (msg, type = "info") => {
    const color = type === "success" ? "text-green-400" : type === "error" ? "text-red-400" : "text-gray-300";
    setLogs((prev) => [{ msg, color, time: new Date().toLocaleTimeString() }, ...prev]);
  };

  const handleUpload = (e) => {
    const mapped = [...e.target.files].map((f) => ({
      id: Math.random().toString(36).slice(2),
      file: f,
      url: URL.createObjectURL(f),
    }));

    setImages((p) => [...p, ...mapped]);
    if (!activeImage && mapped.length > 0) setActiveImage(mapped[0].id);
  };

  const toggleModel = (key) => {
    setSelectedModels((prev) =>
      prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key]
    );
    if (!activeModel) setActiveModel(key);
  };

  const handleDeploy = async () => {
    if (images.length === 0 || selectedModels.length === 0) {
      addLog("Error: Please upload images and select at least one model.", "error");
      return;
    }

    setIsDeploying(true);
    setShowResult(true);
    addLog("Starting Brain Tumor Prediction...", "info");

    for (const modelKey of selectedModels) {
      addLog(`Running model: ${modelKey.toUpperCase()}`, "info");
      for (const imgObj of images) {
        try {
          addLog(`Processing ${imgObj.file.name}...`, "info");
          const response = await brainTumorService.predictByModel(modelKey, imgObj.file);
          const apiData = response.results[0];

          setResults((prev) => ({
            ...prev,
            [`${imgObj.id}_${modelKey}`]: apiData,
          }));

          addLog(`Success: ${imgObj.file.name} analyzed.`, "success");
        } catch (err) {
          addLog(`Error: ${imgObj.file.name} failed - ${err.message}`, "error");
        }
      }
    }
    setIsDeploying(false);
    addLog("All tasks finished.", "success");
  };

  const onMouseMove = (e) => {
    if (isResizing.current && currentResizer.current === "preview") {
      const w = Math.max(200, Math.min(e.clientX, 600));
      setPreviewWidth(w);
    }
    if (isResizing.current && currentResizer.current === "result") {
      const w = Math.max(250, Math.min(window.innerWidth - e.clientX, 600));
      setResultWidth(w);
    }
    if (isResizingBottom.current && !isBottomPanelPinned) {
      const availableSpace = window.innerHeight - 64;
      const max = availableSpace / 2;
      const newH = availableSpace - (e.clientY - 64);
      const minMainContentHeight = 200;
      if (newH > availableSpace - minMainContentHeight) {
        setBottomPanelHeight(availableSpace - minMainContentHeight);
      } else {
        setBottomPanelHeight(newH < 10 ? 0 : Math.min(newH, max));
      }
    }
  };

  const onMouseUp = () => {
    isResizing.current = false;
    isResizingBottom.current = false;
    currentResizer.current = null;
  };

  return (
    <div className="flex flex-1 overflow-hidden" onMouseMove={onMouseMove} onMouseUp={onMouseUp}>
      <div className="flex relative">
        <aside
          className="bg-[#1e1e1e] p-4 flex flex-col relative transition-all ease-in-out overflow-hidden h-full"
          style={{ width: showPreview ? previewWidth : 0, opacity: showPreview ? 1 : 0 }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-blue-500">photo_library</span>
              <h3 className="font-semibold text-sm">Preview</h3>
            </div>
            {showPreview && (
              <button onClick={() => setShowPreview(false)} className="p-1 rounded-full text-white">
                <span className="material-symbols-outlined">keyboard_double_arrow_left</span>
              </button>
            )}
          </div>

          <div className="text-sm mb-3 border-b border-gray-700 pb-2">
            <span className={images.length > 0 ? "text-white font-semibold" : "text-gray-400"}>
              {images.length === 0 ? "No images uploaded" : `${images.length} image${images.length > 1 ? "s" : ""} uploaded`}
            </span>
          </div>

          <div className="flex-1 overflow-y-auto pr-1 space-y-3">
            {images.map((img) => (
              <div
                key={img.id}
                onClick={() => setActiveImage(img.id)}
                className={`cursor-pointer rounded-lg overflow-hidden border ${activeImage === img.id ? "border-white" : "border-gray-600"}`}
              >
                <img src={img.url} className="w-full h-48 object-cover rounded-md" alt="preview" />
              </div>
            ))}
          </div>

          <div className="mt-3 pt-3 border-t border-gray-700">
            <label className="block w-full text-center py-2 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg cursor-pointer transition-colors text-sm">
              Upload Image
              <input type="file" className="hidden" multiple onChange={handleUpload} accept="image/*" />
            </label>
          </div>

          {showPreview && (
            <div
              className="absolute top-0 right-0 w-1 hover:bg-white h-full cursor-col-resize z-10"
              onMouseDown={() => {
                isResizing.current = true;
                currentResizer.current = "preview";
              }}
            />
          )}
        </aside>

        {!showPreview && (
          <button
            onClick={() => setShowPreview(true)}
            className="text-white absolute top-0 left-0 h-full flex items-center bg-[#1e1e1e] hover:bg-gray-700 border-l border-gray-700 transition-colors z-10"
            style={{ width: "16px" }}
          >
            <span className="material-symbols-outlined text-sm">keyboard_double_arrow_right</span>
          </button>
        )}
      </div>

      <div className="flex flex-1 overflow-hidden h-full">
        <main className="flex-1 flex flex-col p-8 overflow-hidden relative">
          <section className="flex-1 flex flex-col overflow-hidden relative">
            <div className="flex justify-between items-center border-b border-gray-700 pb-3 sticky top-0 bg-[#0a0a0a] z-50">
              <div>
                <div className="flex items-center gap-2 text-lg font-semibold text-white">
                  <span className="material-symbols-rounded">graph_6</span>
                  <span>AI Model Selection</span>
                </div>
                <div className="text-sm text-gray-400">Activate models and click deploy.</div>
              </div>
              
              <button
                onClick={handleDeploy}
                disabled={isDeploying || images.length === 0}
                className={`px-6 py-2 rounded-lg font-bold flex items-center gap-2 transition-all ${
                  isDeploying ? "bg-gray-700 cursor-not-allowed" : "bg-blue-600 hover:bg-blue-500 shadow-lg shadow-blue-500/20"
                }`}
              >
                <span className={`material-symbols-outlined ${isDeploying ? "animate-spin" : ""}`}>
                  {isDeploying ? "autorenew" : "rocket_launch"}
                </span>
                {isDeploying ? "Processing..." : "Deploy Models"}
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
              {MODELS.map((m) => {
                const active = selectedModels.includes(m.key);
                return (
                  <div
                    key={m.key}
                    onClick={() => toggleModel(m.key)}
                    className={`relative p-4 border rounded-xl cursor-pointer transition-all duration-200 ${
                      active ? "bg-blue-900/30 border-blue-500 shadow-lg shadow-blue-500/20" : "bg-gray-800/50 border-gray-700 hover:border-blue-500/50 hover:bg-gray-700/50 hover:scale-[1.02]"
                    }`}
                  >
                    {active && <span className="material-symbols-rounded absolute top-3 right-3 text-blue-400 text-xl">check_circle</span>}
                    <div className="flex items-start gap-4">
                      <span className={`material-symbols-rounded text-3xl transition-colors ${active ? "text-blue-400" : "text-gray-500"}`}>{m.icon}</span>
                      <div>
                        <div className={`text-base font-bold transition-colors ${active ? "text-white" : "text-gray-200"}`}>{m.name}</div>
                        <div className="text-xs text-gray-400 mt-1">{m.description}</div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div
              className="absolute bg-[#1e1e1e] border-t border-gray-700 transition-all z-20"
              style={{ height: bottomPanelHeight, bottom: 0, left: 0, right: 0, width: "100%" }}
            >
              <div
                className="w-full h-2 cursor-row-resize hover:bg-gray-600"
                onMouseDown={() => { if (!isBottomPanelPinned) isResizingBottom.current = true; }}
              />
              <div className="flex items-center mb-2 px-2">
                <div className="flex gap-2">
                  {["eventDebugger", "logs", "json"].map((t) => (
                    <button
                      key={t}
                      onClick={() => setActiveTab(t)}
                      className={`p-2 text-sm ${activeTab === t ? "text-white font-semibold" : "text-gray-400 hover:text-gray-200"}`}
                    >
                      {t.charAt(0).toUpperCase() + t.slice(1)}
                    </button>
                  ))}
                </div>
                <div className="ml-auto flex gap-2 pr-2">
                    <span className="material-symbols-rounded text-gray-500 hover:text-white cursor-pointer" onClick={() => setLogs([])}>cleaning_bucket</span>
                    <span className={`material-symbols-rounded cursor-pointer ${isBottomPanelPinned ? "text-blue-500" : "text-gray-500 hover:text-white"}`} onClick={() => setIsBottomPanelPinned(!isBottomPanelPinned)}>keep</span>
                    <span className="material-symbols-rounded text-gray-500 hover:text-white cursor-pointer" onClick={() => setBottomPanelHeight(0)}>keyboard_double_arrow_down</span>
                </div>
              </div>
              <div className="border-t border-gray-600"></div>
              <div className="text-sm overflow-auto px-3 pb-2 h-[calc(100%-40px)] bg-black/10 font-mono">
                {activeTab === "eventDebugger" && logs.map((log, i) => (
                  <div key={i} className={`py-1 border-b border-white/5 ${log.color}`}>
                    <span className="opacity-50 mr-2">[{log.time}]</span> {log.msg}
                  </div>
                ))}
                {activeTab === "logs" && <p className="p-4 text-center text-gray-500 italic">Console output redirected here.</p>}
                {activeTab === "json" && <pre className="p-2 text-blue-300">{JSON.stringify(results || { message: "No data" }, null, 2)}</pre>}
              </div>
            </div>
            <div style={{ height: bottomPanelHeight }}></div>
          </section>
        </main>

        <aside
          className="bg-[#1e1e1e] p-4 flex flex-col relative transition-all ease-in-out border-l border-gray-700 overflow-hidden h-full"
          style={{ width: showResult ? resultWidth : 0, opacity: showResult ? 1 : 0 }}
        >
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-green-500">done_all</span>
              <h3 className="font-semibold text-sm">Results</h3>
            </div>
            {showResult && (
              <button onClick={() => setShowResult(false)} className="p-1 rounded-full text-white">
                <span className="material-symbols-outlined">keyboard_double_arrow_right</span>
              </button>
            )}
          </div>

          <div className="flex border-b border-gray-700 pb-2 mb-4">
            {selectedModels.map((m) => (
              <button
                key={m}
                onClick={() => setActiveModel(m)}
                className={`px-4 py-1 rounded-lg text-sm text-center flex-1 transition-colors ${activeModel === m ? "bg-white text-black font-semibold" : "text-gray-400 hover:bg-gray-700"}`}
              >
                {m.charAt(0).toUpperCase() + m.slice(1)}
              </button>
            ))}
          </div>

          <div className="overflow-y-auto flex-1 space-y-4 pr-1">
            {images.length === 0 ? (
              <p className="text-gray-500 text-sm">No results available. Click Deploy.</p>
            ) : (
              images.map((img) => {
                const currentResultData = results[`${img.id}_${activeModel}`];
                return (
                  <div key={img.id} className="p-4 rounded-lg border border-gray-700 bg-gray-800/50 w-full space-y-4">
                    <div className="flex items-center gap-2 border-b border-gray-700 pb-2">
                      <img src={img.url} className="w-8 h-8 object-cover rounded shadow" alt="thumb" />
                      <span className="text-[10px] text-gray-400 truncate flex-1">{img.file.name}</span>
                    </div>

                    {!currentResultData ? (
                      <p className="text-gray-600 text-[11px] italic">No data for this model.</p>
                    ) : (
                      <>
                        {activeModel === "classification" && currentResultData.classification_result && (
                          <div className="text-center">
                            <div className="text-xs text-blue-400 font-bold uppercase mb-1">Diagnosis</div>
                            <div className="text-xl font-bold text-white mb-2">{currentResultData.classification_result.label}</div>
                            <div className="text-xs text-gray-500 font-mono">Index: {currentResultData.classification_result.class_index}</div>
                          </div>
                        )}

                        {activeModel === "detection" && currentResultData.detection_result && (
                          <div>
                            <div className="text-xs text-blue-400 font-bold uppercase mb-2">Detection Info</div>
                            <div className="flex justify-between text-sm mb-1">
                              <span>Tumor Detected:</span>
                              <span className={currentResultData.detection_result.tumor_detected ? "text-red-500 font-bold" : "text-green-500 font-bold"}>
                                {currentResultData.detection_result.tumor_detected ? "YES" : "NO"}
                              </span>
                            </div>
                            <div className="flex justify-between text-sm">
                              <span>Confidence:</span>
                              <span className="text-white">{(currentResultData.detection_result.confidence * 100).toFixed(2)}%</span>
                            </div>
                          </div>
                        )}

                        {activeModel === "segmentation" && currentResultData.segmentation_result && (
                          <div>
                            <div className="text-xs text-blue-400 font-bold uppercase mb-2">Segmentation Mask</div>
                            <img 
                              src={`data:image/png;base64,${currentResultData.segmentation_result.segmentation_result || currentResultData.segmentation_result}`} 
                              className="w-full rounded border border-white/10 shadow-lg"
                              alt="Segmented tumor"
                            />
                          </div>
                        )}
                      </>
                    )}
                  </div>
                );
              })
            )}
          </div>

          {showResult && (
            <div
              className="absolute top-0 left-0 w-1 hover:bg-white h-full cursor-col-resize z-10"
              onMouseDown={() => {
                isResizing.current = true;
                currentResizer.current = "result";
              }}
            />
          )}
        </aside>

        {!showResult && (
          <button
            onClick={() => setShowResult(true)}
            className="text-white h-full flex items-center bg-[#1e1e1e] hover:bg-gray-700 border-l border-gray-700 transition-colors z-10"
            style={{ width: "16px" }}
          >
            <span className="material-symbols-outlined text-sm">keyboard_double_arrow_left</span>
          </button>
        )}
      </div>
    </div>
  );
}