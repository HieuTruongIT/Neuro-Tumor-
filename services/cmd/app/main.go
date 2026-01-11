package main

import (
	"log"
	"time"

	"services/api/handlers"
	"services/api/routes"
	"services/configs"
	"services/internal/repositories"
	"services/internal/services"
	"services/pkg/database"

	"github.com/gin-contrib/cors"
	"github.com/gin-gonic/gin"
)

func main() {

	cfg := configs.LoadConfig()

	r := gin.Default()

	r.Use(cors.New(cors.Config{
		AllowOriginFunc:  func(origin string) bool { return true },
		AllowMethods:     []string{"GET", "POST", "PUT", "DELETE", "OPTIONS"},
		AllowHeaders:     []string{"Origin", "Content-Type", "Authorization"},
		ExposeHeaders:    []string{"Content-Length"},
		AllowCredentials: true,
		MaxAge:           12 * time.Hour,
	}))

	db := database.ConnectMongo(cfg.MongoURI)

	userRepo := repositories.NewUserRepository(db)
	profileRepo := repositories.NewProfileRepository(database.MongoClient.Database(cfg.Database))
	workspaceRepo := repositories.NewWorkspaceRepository(database.MongoClient.Database(cfg.Database))
	studioRepo := repositories.NewStudioRepository(db)
	// chatRepo := repositories.NewChatRepository(database.MongoClient.Database(cfg.Database))

	userService := services.NewUserService(userRepo)
	profileService := services.NewProfileService(profileRepo)
	workspaceService := services.NewWorkspaceService(workspaceRepo)
	studioService := services.NewStudioService(studioRepo)
	// chatService := services.NewChatService(chatRepo)

	userHandler := handlers.NewUserHandler(userService)
	profileHandler := handlers.NewProfileHandler(profileService)
	workspaceHandler := handlers.NewWorkspaceHandler(workspaceService)
	studioHandler := handlers.NewStudioHandler(studioService)
	// chatHandler := handlers.NewChatHandler(chatService)

	routes.SetupRoutes(r, userHandler, profileHandler, workspaceHandler, studioHandler, nil, nil)

	log.Println("Server running on port", cfg.Port)
	r.Run(":" + cfg.Port)
}
