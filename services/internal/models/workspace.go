package models

import "go.mongodb.org/mongo-driver/bson/primitive"

type Workspace struct {
    ID        primitive.ObjectID `bson:"_id,omitempty" json:"id"`
    Workspace struct {
        WorkspaceID   string `bson:"workspaceId" json:"workspaceId"`
        Name          string `bson:"name" json:"name"`
        WorkspaceType string `bson:"workspaceType" json:"workspaceType"`
        Account       struct {
            UID      string `bson:"uid" json:"uid"`
            Email    string `bson:"email" json:"email"`
            PhotoURL string `bson:"photoURL" json:"photoURL"`
        } `bson:"account" json:"account"`
    } `bson:"workspace" json:"workspace"`
}
