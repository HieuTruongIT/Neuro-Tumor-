package handlers

import (
    "github.com/gin-gonic/gin"
    "services/internal/services"
)

type ProfileHandler struct {
    Service *services.ProfileService
}

func NewProfileHandler(service *services.ProfileService) *ProfileHandler {
    return &ProfileHandler{Service: service}
}

func (h *ProfileHandler) GetProfileByUID(c *gin.Context) {
    uid := c.Param("uid")

    profile, err := h.Service.GetProfileByUID(c.Request.Context(), uid)
    if err != nil {
        c.JSON(404, gin.H{"error": "Profile not found"})
        return
    }

    c.JSON(200, profile)
}

func (h *ProfileHandler) UpdateProfile(c *gin.Context) {
    uid := c.Param("uid")
    var updateData map[string]interface{}

    if err := c.ShouldBindJSON(&updateData); err != nil {
        c.JSON(400, gin.H{"error": "Invalid request body"})
        return
    }

    updatedProfile, err := h.Service.UpdateProfile(c.Request.Context(), uid, updateData)
    if err != nil {
        c.JSON(404, gin.H{"error": "Profile not found or update failed"})
        return
    }

    c.JSON(200, updatedProfile)
}
