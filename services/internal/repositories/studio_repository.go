package repositories

import (
    "context"
    "errors"
    "time"

    "services/internal/models"

    "go.mongodb.org/mongo-driver/bson"
    "go.mongodb.org/mongo-driver/mongo"

	"go.mongodb.org/mongo-driver/mongo/options"
)

type StudioRepository struct {
    db *mongo.Database
}

func NewStudioRepository(db *mongo.Database) *StudioRepository {
    return &StudioRepository{db}
}

func (r *StudioRepository) GetStudiosByUID(ctx context.Context, uid string) (*models.UserStudios, error) {
    var userStudios models.UserStudios
    err := r.db.Collection("studio").FindOne(ctx, bson.M{"_id": uid}).Decode(&userStudios)
    if err != nil {
        if errors.Is(err, mongo.ErrNoDocuments) {
            return &models.UserStudios{
                StudioCount:    0,
                Studios:        map[string]models.Studio{},
                RecentActivity: []map[string]string{},
            }, nil
        }
        return nil, err
    }
    return &userStudios, nil
}

func (r *StudioRepository) CreateStudio(ctx context.Context, uid string, studioId string, data models.Studio) error {
    update := bson.M{
        "$set": bson.M{
            "studios." + studioId: data,
        },
        "$inc": bson.M{
            "studioCount": 1,
        },
    }

    opts := options.Update().SetUpsert(true)
    _, err := r.db.Collection("studio").UpdateByID(ctx, uid, update, opts)
    return err
}

func (r *StudioRepository) UpdateStudio(ctx context.Context, uid string, studioId string, data map[string]interface{}) error {
    data["lastAccess"] = time.Now()

    update := bson.M{}
    for k, v := range data {
        update["studios."+studioId+"."+k] = v
    }

    _, err := r.db.Collection("studio").UpdateByID(ctx, uid, bson.M{"$set": update})
    return err
}

func (r *StudioRepository) AddRecentActivity(ctx context.Context, uid string, activity map[string]string) error {
    update := bson.M{
        "$push": bson.M{
            "recentActivity": activity,
        },
    }
    _, err := r.db.Collection("studio").UpdateByID(ctx, uid, update)
    return err
}


func (r *StudioRepository) DeleteStudio(ctx context.Context, uid string, studioId string) error {
    update := bson.M{
        "$unset": bson.M{
            "studios." + uid + ".studios." + studioId: "",
        },
        "$inc": bson.M{
            "studios." + uid + ".studioCount": -1,
        },
    }

    _, err := r.db.Collection("studio").UpdateByID(ctx, uid, update)
    return err
}

