package services

import (
	"context"
	"time"

	"services/internal/models"
	"services/internal/repositories"
)

type StudioService struct {
	repo *repositories.StudioRepository
}

func NewStudioService(r *repositories.StudioRepository) *StudioService {
	return &StudioService{r}
}

func (s *StudioService) GetStudios(ctx context.Context, uid string) (*models.UserStudios, error) {
	return s.repo.GetStudiosByUID(ctx, uid)
}

func (s *StudioService) CreateStudio(ctx context.Context, uid string, studioID string, name string, photoURL string) error {
	studio := models.Studio{
		Name:       name,
		PhotoURL:   photoURL,
		CreatedAt:  time.Now(),
		LastAccess: time.Now(),
	}
	return s.repo.CreateStudio(ctx, uid, studioID, studio)
}

func (s *StudioService) AddRecentActivity(ctx context.Context, uid string, activity map[string]string) error {
    return s.repo.AddRecentActivity(ctx, uid, activity)
}


func (s *StudioService) UpdateStudio(ctx context.Context, uid string, studioId string, data map[string]interface{}) error {
	data["lastAccess"] = time.Now()
	return s.repo.UpdateStudio(ctx, uid, studioId, data)
}

func (s *StudioService) DeleteStudio(ctx context.Context, uid string, studioId string) error {
	return s.repo.DeleteStudio(ctx, uid, studioId)
}
