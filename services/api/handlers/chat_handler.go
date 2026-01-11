package handlers

import (
    "net/http"
    "services/internal/models"
    "services/internal/services"

    "github.com/gin-gonic/gin"
)

type ChatHandler struct {
    service *services.ChatService
}

func NewChatHandler(service *services.ChatService) *ChatHandler {
    return &ChatHandler{service: service}
}

func (h *ChatHandler) CreateConversation(c *gin.Context) {
    var conv models.Conversation
    if err := c.ShouldBindJSON(&conv); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }
    if err := h.service.CreateConversation(&conv); err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
        return
    }
    c.JSON(http.StatusOK, conv)
}

func (h *ChatHandler) DeleteConversation(c *gin.Context) {
    id := c.Param("id")
    if err := h.service.DeleteConversation(id); err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
        return
    }
    c.Status(http.StatusNoContent)
}

func (h *ChatHandler) GetConversationsByUser(c *gin.Context) {
    userId := c.Param("uid")
    convs, err := h.service.GetConversationsByUser(userId)
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
        return
    }
    c.JSON(http.StatusOK, convs)
}

func (h *ChatHandler) SendMessage(c *gin.Context) {
    convId := c.Param("conversationId")
    var msg models.Message
    if err := c.ShouldBindJSON(&msg); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }
    if err := h.service.SendMessage(convId, msg); err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
        return
    }
    c.JSON(http.StatusOK, msg)
}
