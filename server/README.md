server/
│
├── api/
│   └── endpoint.py        ← nơi tạo API route
│
├── core/
│   └── config.py          ← cấu hình (Mongo URI, model path)
│
├── data/
│   ├── database.py        ← khởi tạo kết nối MongoDB
│   └── models.py          ← schema dữ liệu
│
├── predict/
│   └── segmentation_predict.py   ← chứa hàm brain_tumor_segmentation_predict
│
├── services/
│   └── predict_service.py ← nơi gọi hàm xử lý logic
│
└── main.py                ← chạy FastAPI app
└── .env                   ← cấu hình env

