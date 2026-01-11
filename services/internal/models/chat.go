package models

import (
    "go.mongodb.org/mongo-driver/bson/primitive"
    "time"
)

type Message struct {
    ID        primitive.ObjectID `bson:"_id,omitempty" json:"id"`
    Sender    string             `bson:"sender" json:"sender"`   
    Type      string             `bson:"type" json:"type"`       
    Text      string             `bson:"text,omitempty" json:"text"`
    FileURL   string             `bson:"fileUrl,omitempty" json:"fileUrl"`
    FileName  string             `bson:"fileName,omitempty" json:"fileName"`
    Caption   string             `bson:"caption,omitempty" json:"caption"`
    Timestamp time.Time          `bson:"timestamp" json:"timestamp"`
}

type Conversation struct {
    ID        primitive.ObjectID `bson:"_id,omitempty" json:"conversationId"`
    UserID    string             `bson:"userId" json:"userId"`
    Title     string             `bson:"title" json:"title"`
    CreatedAt time.Time          `bson:"createdAt" json:"createdAt"`
    Messages  []Message          `bson:"messages" json:"messages"`
}
