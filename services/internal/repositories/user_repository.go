package repositories

import (
    "context"
    "log"
    "services/internal/models"

    "go.mongodb.org/mongo-driver/bson"
    "go.mongodb.org/mongo-driver/mongo"
    "go.mongodb.org/mongo-driver/mongo/options"
)

type UserRepository struct {
    Collection *mongo.Collection
}

func NewUserRepository(db *mongo.Database) *UserRepository {
    return &UserRepository{
        Collection: db.Collection("users"),
    }
}

func (r *UserRepository) UpsertUser(user *models.User) error {
    ctx := context.Background()
    filter := bson.M{"uid": user.UID}
    update := bson.M{
        "$set": bson.M{
            "email":    user.Email,
            "name":     user.Name,
            "photoURL": user.PhotoURL,
            "provider": user.Provider,
            "uid":      user.UID,
        },
    }
    opts := options.Update().SetUpsert(true)

    _, err := r.Collection.UpdateOne(ctx, filter, update, opts)
    if err != nil {
        log.Println("UpsertUser error:", err)
        return err
    }
    return nil
}
