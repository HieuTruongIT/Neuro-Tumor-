package services

import (
    "context"
    "services/internal/models"
    "services/internal/repositories"
)

type WorkspaceService struct {
    Repo *repositories.WorkspaceRepository
}

func NewWorkspaceService(repo *repositories.WorkspaceRepository) *WorkspaceService {
    return &WorkspaceService{Repo: repo}
}

func (s *WorkspaceService) GetWorkspaceByUID(ctx context.Context, uid string) (*models.Workspace, error) {
    return s.Repo.GetWorkspaceByUID(ctx, uid)
}
