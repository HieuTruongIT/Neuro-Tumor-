package repositories

import (
    "bytes"
    "encoding/json"
    "net/http"
    "services/internal/models"
)

type BotRepository struct {
    BotpressURL string
}

func NewBotRepository(url string) *BotRepository {
    return &BotRepository{BotpressURL: url}
}

func (r *BotRepository) SendMessage(msg models.Message) error {
    jsonData, _ := json.Marshal(msg)
    resp, err := http.Post(r.BotpressURL, "application/json", bytes.NewBuffer(jsonData))
    if err != nil {
        return err
    }
    defer resp.Body.Close()
    return nil
}
