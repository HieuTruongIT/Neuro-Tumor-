package handlers

import (
	"net/http"
	"services/internal/services"

	"github.com/gin-gonic/gin"
)

type StudioHandler struct {
	svc *services.StudioService
}

func NewStudioHandler(svc *services.StudioService) *StudioHandler {
	return &StudioHandler{svc}
}

func (h *StudioHandler) GetStudios(c *gin.Context) {
	uid := c.Param("uid")

	data, err := h.svc.GetStudios(c.Request.Context(), uid)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, data)
}

func (h *StudioHandler) CreateStudio(c *gin.Context) {
	uid := c.Param("uid")
	studioId := c.Param("studioId")

	var body struct {
		Name     string `json:"name"`
		PhotoURL string `json:"photoURL"`
	}

	if err := c.ShouldBindJSON(&body); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}

	err := h.svc.CreateStudio(c.Request.Context(), uid, studioId, body.Name, body.PhotoURL)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusCreated, gin.H{"message": "Studio created successfully"})
}

func (h *StudioHandler) UpdateStudio(c *gin.Context) {
	uid := c.Param("uid")
	studioId := c.Param("studioId")

	var updates map[string]interface{}
	if err := c.ShouldBindJSON(&updates); err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
		return
	}

	err := h.svc.UpdateStudio(c.Request.Context(), uid, studioId, updates)
	if err != nil {
		c.JSON(http.StatusBadRequest, gin.H{"error": err.Error()})
		return
	}

	c.JSON(http.StatusOK, gin.H{"message": "Studio updated successfully"})
}

func (h *StudioHandler) AddRecentActivity(c *gin.Context) {
    uid := c.Param("uid")

    var activity map[string]string
    if err := c.ShouldBindJSON(&activity); err != nil {
        c.JSON(http.StatusBadRequest, gin.H{"error": "Invalid request body"})
        return
    }

    err := h.svc.AddRecentActivity(c.Request.Context(), uid, activity)
    if err != nil {
        c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
        return
    }

    c.JSON(http.StatusOK, gin.H{"message": "Activity added successfully"})
}


func (h *StudioHandler) DeleteStudio(c *gin.Context) {
	uid := c.Param("uid")
	studioId := c.Param("studioId")

	err := h.svc.DeleteStudio(c.Request.Context(), uid, studioId)
	if err != nil {
		c.JSON(http.StatusInternalServerError, gin.H{"error": err.Error()})
		return
	}

	c.Status(http.StatusNoContent)
}
