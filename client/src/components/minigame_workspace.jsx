import React, { useState, useRef } from "react";
import Confetti from "react-confetti";

// IMPORT TRỰC TIẾP TỪ Ổ CỨNG (Phải nằm trong thư mục src)
import img1 from "../assets/images/Brain_MRI_Images_For_Segmentation/images/1.png";
import img2 from "../assets/images/Brain_MRI_Images_For_Segmentation/images/2.png";
import img3 from "../assets/images/Brain_MRI_Images_For_Segmentation/images/3.png";
import img4 from "../assets/images/Brain_MRI_Images_For_Segmentation/images/4.png";
import img5 from "../assets/images/Brain_MRI_Images_For_Segmentation/images/5.png";

import mask1 from "../assets/images/Brain_MRI_Images_For_Segmentation/masks/1.png";
import mask2 from "../assets/images/Brain_MRI_Images_For_Segmentation/masks/2.png";
import mask3 from "../assets/images/Brain_MRI_Images_For_Segmentation/masks/3.png";
import mask4 from "../assets/images/Brain_MRI_Images_For_Segmentation/masks/4.png";
import mask5 from "../assets/images/Brain_MRI_Images_For_Segmentation/masks/5.png";

const MinigameTab = () => {
  // Gom ảnh vào mảng để lấy ngẫu nhiên
  const imageLibrary = [img1, img2, img3, img4, img5];
  const maskLibrary = [mask1, mask2, mask3, mask4, mask5];

  const gridSize = 5;
  const [currentIndex, setCurrentIndex] = useState(0); // Chỉ số ảnh hiện tại (0-4)
  const [selectedTiles, setSelectedTiles] = useState([]);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const canvasRef = useRef(null);

  const toggleTile = (r, c) => {
    if (showResult) return;
    const key = `${r}-${c}`;
    setSelectedTiles(prev => 
      prev.includes(key) ? prev.filter(t => t !== key) : [...prev, key]
    );
  };

  const nextLevel = () => {
    const nextIdx = (currentIndex + 1) % 5; // Chuyển sang ảnh tiếp theo, hết 5 ảnh quay lại ảnh 1
    setCurrentIndex(nextIdx);
    setSelectedTiles([]);
    setShowResult(false);
    setScore(0);
  };

  const checkResult = () => {
    const maskImg = new Image();
    maskImg.src = maskLibrary[currentIndex];
    maskImg.crossOrigin = "Anonymous";

    maskImg.onload = () => {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      ctx.drawImage(maskImg, 0, 0, canvas.width, canvas.height);

      let hits = 0;
      selectedTiles.forEach(tileKey => {
        const [r, c] = tileKey.split("-").map(Number);
        const tileW = canvas.width / gridSize;
        const tileH = canvas.height / gridSize;
        const pixelData = ctx.getImageData(c * tileW + 10, r * tileH + 10, tileW - 20, tileH - 20).data;
        
        for (let i = 0; i < pixelData.length; i += 4) {
          if (pixelData[i] > 200) { hits++; break; }
        }
      });
      setScore(hits * 100);
      setShowResult(true);
    };
  };

  return (
    <div className="flex flex-col items-center p-6 bg-[#0f172a] min-h-screen text-white">
      <div className="mb-4 text-center">
        <h2 className="text-2xl font-bold text-blue-400">CHẨN ĐOÁN MRI - MÀN {currentIndex + 1}</h2>
        <p className="text-xs text-gray-500 italic">Dữ liệu được Import trực tiếp từ hệ thống</p>
      </div>
      
      <canvas ref={canvasRef} width={450} height={450} className="hidden" />

      <div className="relative border-4 border-slate-700 rounded-lg overflow-hidden bg-black shadow-2xl" style={{ width: '450px', height: '450px' }}>
        {/* Ảnh MRI Gốc */}
        <img src={imageLibrary[currentIndex]} className="w-full h-full object-cover" alt="MRI" />

        {/* Ảnh Mask hiện lên khi nhấn Check */}
        {showResult && (
          <img 
            src={maskLibrary[currentIndex]} 
            className="absolute inset-0 w-full h-full object-cover opacity-60 mix-blend-screen animate-pulse"
            style={{ filter: 'hue-rotate(120deg) brightness(1.5)' }}
            alt="Mask"
          />
        )}

        {/* Lưới tương tác */}
        <div className="absolute inset-0 grid grid-cols-5 grid-rows-5">
          {Array.from({ length: 25 }).map((_, i) => {
            const r = Math.floor(i / 5), c = i % 5;
            const key = `${r}-${c}`;
            return (
              <div
                key={i}
                onClick={() => toggleTile(r, c)}
                className={`border-[0.5px] border-white/5 cursor-crosshair transition-all
                  ${selectedTiles.includes(key) ? 'bg-red-500/40 border-red-500 shadow-inner' : 'hover:bg-blue-400/20'}`}
              />
            );
          })}
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-4">
        {!showResult ? (
          <button 
            onClick={checkResult}
            disabled={selectedTiles.length === 0}
            className="bg-blue-600 hover:bg-blue-500 disabled:bg-slate-800 px-12 py-3 rounded-full font-bold shadow-lg transition-all active:scale-95"
          >
            KIỂM TRA VỊ TRÍ
          </button>
        ) : (
          <div className="text-center animate-in fade-in zoom-in duration-300">
            {score > 0 && <Confetti width={450} height={450} recycle={false} />}
            <p className={`text-4xl font-black ${score > 0 ? 'text-green-400' : 'text-red-400'}`}>
              {score > 0 ? `TÌM THẤY U! (+${score})` : "SAI VỊ TRÍ!"}
            </p>
            <button 
              onClick={nextLevel}
              className="mt-4 bg-green-600 hover:bg-green-500 px-8 py-2 rounded-full font-bold transition-all"
            >
              CHUYỂN SANG ẢNH TIẾP THEO ➔
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default MinigameTab;