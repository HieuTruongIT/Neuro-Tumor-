import React, { useState, useEffect, useRef } from "react";
import { getProfileByUID } from "../services/profile_service";
import { useDropzone } from "react-dropzone";
import SpeechRecognition, { useSpeechRecognition } from "react-speech-recognition";
import brainTumorService from "../services/brainTumor_service";

function getGreeting() {
  const hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

export default function ChatbotTab({ uid }) {
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");

  const { transcript, listening, resetTranscript } = useSpeechRecognition();
  const chatEndRef = useRef(null);

  useEffect(() => {
    if (!uid) return;
    async function fetchProfile() {
      try {
        const data = await getProfileByUID(uid);
        setProfile(data);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    }
    fetchProfile();
  }, [uid]);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const { getRootProps: getImageRootProps, getInputProps: getImageInputProps, open: openImagePicker } = useDropzone({
    noClick: true,
    noKeyboard: true,
    accept: { "image/*": [] },
    onDrop: async (acceptedFiles) => {
      const userImageMsgs = acceptedFiles.map(file => ({
        id: Math.random().toString(36).substr(2, 9),
        type: "image",
        content: URL.createObjectURL(file),
        sender: "user",
        fileName: file.name
      }));
      
      setMessages(prev => [...prev, ...userImageMsgs]);

      for (const file of acceptedFiles) {
        const aiMsgId = Math.random().toString(36).substr(2, 9);
        setMessages(prev => [...prev, {
          id: aiMsgId,
          type: "ai_response",
          sender: "ai",
          status: "processing",
          fileName: file.name
        }]);

        try {
          const response = await brainTumorService.detect(file);
          const detectionData = response.results[0]?.detection_result;

          setMessages(prev => prev.map(msg => 
            msg.id === aiMsgId 
            ? { ...msg, status: "success", result: detectionData } 
            : msg
          ));
        } catch (error) {
          setMessages(prev => prev.map(msg => 
            msg.id === aiMsgId 
            ? { ...msg, status: "error" } 
            : msg
          ));
        }
      }
    }
  });

  const { getRootProps: getPDFRootProps, getInputProps: getPDFInputProps, open: openPDFPicker } = useDropzone({
    noClick: true,
    noKeyboard: true,
    accept: { "application/pdf": [] },
    onDrop: (acceptedFiles) => {
      const newMessages = acceptedFiles.map(file => ({
        type: "pdf",
        content: file.name,
        sender: "user",
      }));
      setMessages(prev => [...prev, ...newMessages]);
    }
  });

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { type: "text", content: input, sender: "user" }]);
    setInput("");
    resetTranscript();
  };

  const handleVoice = () => {
    if (!listening) {
      SpeechRecognition.startListening({ continuous: true });
    } else {
      SpeechRecognition.stopListening();
      if (transcript.trim()) {
        setMessages(prev => [...prev, { type: "text", content: transcript, sender: "user" }]);
        resetTranscript();
      }
    }
  };

  if (!uid) return <div className="w-full h-full flex justify-center items-center bg-black"></div>;

  return (
    <div className="w-full h-screen flex flex-col items-center bg-black text-white overflow-hidden p-6 relative">
      
      <div className="w-full max-w-4xl flex flex-col h-full">
        
        {messages.length === 0 && (
          <div className="flex flex-col items-center justify-center flex-1 text-center mb-10">
            {loading ? (
              <div className="animate-pulse flex flex-col items-center">
                <div className="w-16 h-16 bg-gray-800 rounded-full mb-4"></div>
                <div className="w-48 h-4 bg-gray-800 rounded"></div>
              </div>
            ) : (
              profile && (
                <>
                  <img src={profile.photoURL || "/default-avatar.png"} className="w-20 h-20 rounded-full object-cover border-2 border-gray-800 mb-4" alt="profile" />
                  <h1 className="text-2xl font-bold">{getGreeting()}, <span className="text-blue-500">{profile.name}</span></h1>
                  <p className="text-gray-400 mt-2">How can I assist you with your MRI scans today?</p>
                </>
              )
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-10 w-full">
              <div className="p-5 border border-gray-800 rounded-2xl bg-[#0a0a0a] hover:bg-gray-900 transition cursor-pointer">
                <span className="material-symbols-outlined text-purple-400 text-3xl">neurology</span>
                <h4 className="font-semibold mt-2">Q&A Chat</h4>
              </div>
              <div onClick={openImagePicker} className="p-5 border border-gray-800 rounded-2xl bg-[#0a0a0a] hover:bg-gray-900 transition cursor-pointer">
                <span className="material-symbols-outlined text-blue-400 text-3xl">image</span>
                <h4 className="font-semibold mt-2">MRI Analysis</h4>
              </div>
              <div onClick={openPDFPicker} className="p-5 border border-gray-800 rounded-2xl bg-[#0a0a0a] hover:bg-gray-900 transition cursor-pointer">
                <span className="material-symbols-outlined text-red-400 text-3xl">description</span>
                <h4 className="font-semibold mt-2">Report PDF</h4>
              </div>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-y-auto px-2 space-y-6 pb-40 no-scrollbar custom-scroll">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.sender === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`flex gap-3 max-w-[85%] ${msg.sender === "user" ? "flex-row-reverse" : "flex-row"}`}>
                <img 
                  src={msg.sender === "user" ? (profile?.photoURL || "/default-avatar.png") : "https://cdn-icons-png.flaticon.com/512/2593/2593635.png"} 
                  className="w-8 h-8 rounded-full border border-gray-800 bg-gray-900 self-end" 
                />
                <div className={`flex flex-col ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                  {msg.type === "text" && (
                    <div className={`p-3 rounded-2xl text-sm ${msg.sender === "user" ? "bg-blue-600 shadow-lg shadow-blue-900/20" : "bg-[#161616] border border-gray-800"}`}>
                      {msg.content}
                    </div>
                  )}

                  {msg.type === "image" && (
                    <img src={msg.content} className="w-64 h-64 object-cover rounded-2xl border border-gray-800 shadow-xl" />
                  )}

                  {msg.type === "ai_response" && (
                    <div className="bg-[#111111] border border-gray-800 p-4 rounded-2xl w-72 shadow-2xl">
                      <div className="flex items-center gap-2 mb-3">
                        <span className="material-symbols-outlined text-blue-400 text-base">monitoring</span>
                        <span className="text-[10px] text-gray-400 uppercase font-black">AI Diagnosis</span>
                      </div>
                      {msg.status === "processing" ? (
                        <div className="flex items-center gap-3 text-blue-400 text-xs animate-pulse">
                          <div className="w-3 h-3 border-2 border-blue-400 border-t-transparent rounded-full animate-spin"></div>
                          Processing {msg.fileName}...
                        </div>
                      ) : msg.status === "success" ? (
                        <div className="space-y-3">
                          <div className={`p-2.5 rounded-lg border-l-4 ${msg.result.tumor_detected ? "bg-red-500/10 border-red-500" : "bg-green-500/10 border-green-500"}`}>
                            <div className={`text-xs font-black ${msg.result.tumor_detected ? "text-red-500" : "text-green-500"}`}>
                              {msg.result.tumor_detected ? "TUMOR DETECTED" : "NO TUMOR DETECTED"}
                            </div>
                          </div>
                          <div className="flex justify-between text-[11px] text-gray-400 px-1">
                            <span>Confidence Score:</span>
                            <span className="text-white">{(msg.result.confidence * 100).toFixed(2)}%</span>
                          </div>
                        </div>
                      ) : (
                        <div className="text-red-500 text-xs">Error analyzing file.</div>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ))}
          <div ref={chatEndRef}></div>
        </div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 w-[90%] max-w-4xl bg-[#0d0d0d] border border-gray-800 rounded-3xl shadow-2xl p-4">
          <textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && !e.shiftKey && (e.preventDefault(), handleSend())}
            className="w-full h-16 focus:outline-none resize-none text-white p-2 bg-transparent text-sm"
            placeholder="Upload MRI scans or ask questions..."
          />
          <div className="flex justify-between items-center mt-2 pt-3 border-t border-gray-800/50">
            <div className="flex gap-2">
              <button onClick={openPDFPicker} className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-800 rounded-full hover:bg-gray-900 text-[11px] text-gray-300">
                <span className="material-symbols-rounded text-sm text-blue-400">attach_file</span>
                PDF
              </button>
              <button onClick={openImagePicker} className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-800 rounded-full hover:bg-gray-900 text-[11px] text-gray-300">
                <span className="material-symbols-rounded text-sm text-green-400">image</span>
                MRI
              </button>
              <button onClick={handleVoice} className={`flex items-center gap-1.5 px-3 py-1.5 border border-gray-800 rounded-full text-[11px] transition ${listening ? "bg-red-500/10 border-red-500 text-red-500" : "text-gray-300"}`}>
                <span className="material-symbols-rounded text-sm">mic</span>
                Voice
              </button>
            </div>
            <button onClick={handleSend} className="bg-blue-600 hover:bg-blue-700 text-white p-2 rounded-full w-9 h-9 flex items-center justify-center shadow-lg shadow-blue-500/30 transition-all">
              <span className="material-symbols-rounded text-xl">send</span>
            </button>
          </div>
          <input {...getImageInputProps()} />
          <input {...getPDFInputProps()} />
        </div>
      </div>

      <style jsx>{`
        .custom-scroll::-webkit-scrollbar { width: 4px; }
        .custom-scroll::-webkit-scrollbar-track { background: transparent; }
        .custom-scroll::-webkit-scrollbar-thumb { background: #333; border-radius: 10px; }
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}