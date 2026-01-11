package repositories

import (
    "context"
    "services/internal/models"
    "go.mongodb.org/mongo-driver/bson"
    "go.mongodb.org/mongo-driver/mongo"
)

type WorkspaceRepository struct {
    Collection *mongo.Collection
}

func NewWorkspaceRepository(db *mongo.Database) *WorkspaceRepository {
    return &WorkspaceRepository{
        Collection: db.Collection("workspace"),
    }
}

func (r *WorkspaceRepository) GetWorkspaceByUID(ctx context.Context, uid string) (*models.Workspace, error) {
    var ws models.Workspace
    err := r.Collection.FindOne(ctx, bson.M{"workspace.account.uid": uid}).Decode(&ws)
    if err != nil {
        return nil, err
    }
    return &ws, nil
}
