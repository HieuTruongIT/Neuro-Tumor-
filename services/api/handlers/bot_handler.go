package handlers

import (
    "services/internal/models"
    "services/internal/services"
    "github.com/gin-gonic/gin"
)

type BotHandler struct {
    service *services.BotService
}

func NewBotHandler(service *services.BotService) *BotHandler {
    return &BotHandler{service: service}
}

func (h *BotHandler) SendMessage(c *gin.Context) {
    var msg models.Message
    if err := c.ShouldBindJSON(&msg); err != nil {
        c.JSON(400, gin.H{"error": "invalid json"})
        return
    }
    err := h.service.SendMessageToBot(msg)
    if err != nil {
        c.JSON(500, gin.H{"error": err.Error()})
        return
    }
    c.Status(200)
}

func (h *BotHandler) BotWebhook(c *gin.Context) {
    var msg models.Message
    if err := c.ShouldBindJSON(&msg); err != nil {
        c.JSON(400, gin.H{"error": "invalid json"})
        return
    }
    h.service.HandleIncomingBotMessage(msg)
    c.Status(200)
}
