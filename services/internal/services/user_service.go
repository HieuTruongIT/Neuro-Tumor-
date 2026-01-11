package services

import (
    "services/internal/models"
    "services/internal/repositories"
)

type UserService struct {
    repo *repositories.UserRepository
}

func NewUserService(repo *repositories.UserRepository) *UserService {
    return &UserService{repo: repo}
}

func (s *UserService) SaveUser(user *models.User) error {
    return s.repo.UpsertUser(user)
}
