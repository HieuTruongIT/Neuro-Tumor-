package services

import (
    "services/internal/models"
    "services/internal/repositories"
)

type ChatService struct {
    repo *repositories.ChatRepository
}

func NewChatService(repo *repositories.ChatRepository) *ChatService {
    return &ChatService{repo: repo}
}

func (s *ChatService) CreateConversation(conv *models.Conversation) error {
    return s.repo.CreateConversation(conv)
}

func (s *ChatService) DeleteConversation(id string) error {
    return s.repo.DeleteConversation(id)
}

func (s *ChatService) GetConversationsByUser(userId string) ([]models.Conversation, error) {
    return s.repo.GetConversationsByUser(userId)
}

func (s *ChatService) SendMessage(conversationId string, msg models.Message) error {
    return s.repo.AddMessage(conversationId, msg)
}
