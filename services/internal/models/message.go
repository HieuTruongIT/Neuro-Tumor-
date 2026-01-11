package models

type BotMessage struct {
    Type      string `json:"type"`
    Text      string `json:"text"`
    User      string `json:"user"`
    SessionID string `json:"sessionId"`
}
