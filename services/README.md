 services/                    # Tên dự án 
├── api/                          # API Layer
│   ├── handlers/                 # Xử lý HTTP requests
│   ├── middleware/               # Middleware cho API
│   └── routes/                   # Định nghĩa routes
├── cmd/                          # Application entry points
│   ├── main.go/                      # Main application
├── configs/                      # Cấu hình ứng dụng
│   ├── config.go
│   └── config.yaml
├── internal/                     # Private application code
│   ├── models/                   # Data models
│   ├── repositories/             # Data access layer
│   ├── services/                 # Business logic
│   ├── utils/                    # Utility functions
├── pkg/                          # Public library code
│   ├── database/                 # Database utilities
│   ├── auth/                     # Authentication
│   └── imageprocessing/          # Image processing
├── migrations/                   # Database migrations
├── scripts/                      # Build and deployment scripts
├── tests/                        # Test files
├── docs/                         # Documentation
├── deployments/                  # Deployment configurations
├── .gitignore
├── LICENSE
├── README.md
├── go.mod
└── Makefile                     # Build automation