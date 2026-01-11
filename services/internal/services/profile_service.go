package services

import (
    "context"
    "services/internal/models"
    "services/internal/repositories"

    "go.mongodb.org/mongo-driver/bson"
)

type ProfileService struct {
    Repo *repositories.ProfileRepository
}

func NewProfileService(repo *repositories.ProfileRepository) *ProfileService {
    return &ProfileService{Repo: repo}
}

func (s *ProfileService) GetProfileByUID(ctx context.Context, uid string) (*models.Profile, error) {
    return s.Repo.GetProfileByUID(ctx, uid)
}

func (s *ProfileService) UpdateProfile(ctx context.Context, uid string, updateData map[string]interface{}) (*models.Profile, error) {
    return s.Repo.UpdateProfile(ctx, uid, bson.M(updateData))
}

