package repositories

import (
    "context"
    "services/internal/models"
    "time"

    "go.mongodb.org/mongo-driver/bson"
    "go.mongodb.org/mongo-driver/bson/primitive"
    "go.mongodb.org/mongo-driver/mongo"
)

type ChatRepository struct {
    collection *mongo.Collection
}

func NewChatRepository(db *mongo.Database) *ChatRepository {
    return &ChatRepository{
        collection: db.Collection("chatbot_message"),
    }
}

func (r *ChatRepository) CreateConversation(conv *models.Conversation) error {
    conv.ID = primitive.NewObjectID()
    conv.CreatedAt = time.Now()
    conv.Messages = []models.Message{}
    _, err := r.collection.InsertOne(context.Background(), conv)
    return err
}

func (r *ChatRepository) DeleteConversation(id string) error {
    oid, err := primitive.ObjectIDFromHex(id)
    if err != nil {
        return err
    }
    _, err = r.collection.DeleteOne(context.Background(), bson.M{"_id": oid})
    return err
}

func (r *ChatRepository) GetConversationsByUser(userId string) ([]models.Conversation, error) {
    ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
    defer cancel()

    cursor, err := r.collection.Find(ctx, bson.M{"userId": userId})
    if err != nil {
        return nil, err
    }
    defer cursor.Close(ctx)

    var convs []models.Conversation
    if err := cursor.All(ctx, &convs); err != nil {
        return nil, err
    }
    return convs, nil
}

func (r *ChatRepository) AddMessage(conversationId string, msg models.Message) error {
    oid, err := primitive.ObjectIDFromHex(conversationId)
    if err != nil {
        return err
    }
    msg.ID = primitive.NewObjectID()
    msg.Timestamp = time.Now()
    _, err = r.collection.UpdateOne(
        context.Background(),
        bson.M{"_id": oid},
        bson.M{"$push": bson.M{"messages": msg}},
    )
    return err
}
