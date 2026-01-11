package repositories

import (
    "context"

    "services/internal/models"
    "go.mongodb.org/mongo-driver/bson"
    "go.mongodb.org/mongo-driver/mongo"

    "go.mongodb.org/mongo-driver/mongo/options"
)

type ProfileRepository struct {
    Collection *mongo.Collection
}

func NewProfileRepository(db *mongo.Database) *ProfileRepository {
    return &ProfileRepository{
        Collection: db.Collection("profile_accounts"),
    }
}


func (r *ProfileRepository) GetProfileByUID(ctx context.Context, uid string) (*models.Profile, error) {
    var profile models.Profile
    err := r.Collection.FindOne(ctx, bson.M{"uid": uid}).Decode(&profile)
    if err != nil {
        return nil, err
    }
    return &profile, nil
}

func (r *ProfileRepository) UpdateProfile(ctx context.Context, uid string, updateData bson.M) (*models.Profile, error) {
    filter := bson.M{"uid": uid}
    update := bson.M{"$set": updateData}
    var updatedProfile models.Profile
    err := r.Collection.FindOneAndUpdate(ctx, filter, update, options.FindOneAndUpdate().SetReturnDocument(options.After)).Decode(&updatedProfile)
    if err != nil {
        return nil, err
    }
    return &updatedProfile, nil
}
