package handlers

import (
    "github.com/gin-gonic/gin"
    "services/internal/services"
)

type WorkspaceHandler struct {
    Service *services.WorkspaceService
}

func NewWorkspaceHandler(service *services.WorkspaceService) *WorkspaceHandler {
    return &WorkspaceHandler{Service: service}
}

func (h *WorkspaceHandler) GetWorkspaceByUID(c *gin.Context) {
    uid := c.Param("uid")
    ws, err := h.Service.GetWorkspaceByUID(c.Request.Context(), uid)
    if err != nil {
        c.JSON(404, gin.H{"error": "Workspace not found"})
        return
    }
    c.JSON(200, ws)
}
