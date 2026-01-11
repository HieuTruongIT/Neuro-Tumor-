package services

import (
    "services/internal/models"
    "services/internal/repositories"
)

type BotService struct {
    repo *repositories.BotRepository
}

func NewBotService(repo *repositories.BotRepository) *BotService {
    return &BotService{repo: repo}
}

func (s *BotService) SendMessageToBot(msg models.Message) error {
    return s.repo.SendMessage(msg)
}

func (s *BotService) HandleIncomingBotMessage(msg models.Message) {
}
