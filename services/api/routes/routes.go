package routes

import (
	"services/api/handlers"

	"github.com/gin-gonic/gin"
)

func SetupRoutes(
	r *gin.Engine,
	userHandler *handlers.UserHandler,
	profileHandler *handlers.ProfileHandler,
	workspaceHandler *handlers.WorkspaceHandler,
	studioHandler *handlers.StudioHandler,
	chatHandler *handlers.ChatHandler,
	botHandler *handlers.BotHandler,
) {

	api := r.Group("/api/v1")
	{
		user := api.Group("/users")
		{
			user.POST("/auth/method/firebase", userHandler.SaveUser)
		}
		profile := api.Group("/profile")
		{
			profile.GET("/uid/:uid", profileHandler.GetProfileByUID)
			profile.PUT("/uid/:uid", profileHandler.UpdateProfile)
		}
		workspace := api.Group("/workspace")
		{
			workspace.GET("/uid/:uid", workspaceHandler.GetWorkspaceByUID)
		}
		studios := api.Group("/studios/:uid/studios")
		{
			studios.GET("", studioHandler.GetStudios)
			studios.POST("/:studioId", studioHandler.CreateStudio)
			studios.PATCH("/:studioId", studioHandler.UpdateStudio)
			studios.DELETE("/:studioId", studioHandler.DeleteStudio)
		}
		activities := api.Group("/studios/:uid/activities")
		{
			activities.POST("", studioHandler.AddRecentActivity)
		}
		// chat := r.Group("/api/v1/chat")
		// {
		//     chat.POST("/conversation", chatHandler.CreateConversation)
		//     chat.DELETE("/conversation/:id", chatHandler.DeleteConversation)
		//     chat.GET("/conversation/:uid", chatHandler.GetConversationsByUser)
		//     chat.POST("/message/:conversationId", chatHandler.SendMessage)
		//     chat.POST("bots/mybot/mod/channel-webhook/incoming", botHandler.SendMessage)
		//     chat.POST("bots/mybot/mod/channel-webhook/outgoing", botHandler.BotWebhook)
		// }
	}
}
