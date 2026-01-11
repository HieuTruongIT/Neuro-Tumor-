package handlers

import (
    "log"
    "net/http"
    "services/internal/models"
    "services/internal/services"

    "github.com/gin-gonic/gin"
)

type UserHandler struct {
    userService *services.UserService
}

func NewUserHandler(us *services.UserService) *UserHandler {
    return &UserHandler{userService: us}
}

func (h *UserHandler) SaveUser(c *gin.Context) {
    var user models.User
    if err := c.ShouldBindJSON(&user); err != nil {
        log.Println("BindJSON error:", err)
        c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
        return
    }

    err := h.userService.SaveUser(&user)
    if err != nil {
        log.Println("SaveUser service error:", err)
        c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
        return
    }

    c.JSON(http.StatusOK, gin.H{"message": "User saved successfully", "user": user})
}
