package models

import "go.mongodb.org/mongo-driver/bson/primitive"

type Profile struct {
    ID        primitive.ObjectID `bson:"_id,omitempty" json:"id"`
    Email     string             `bson:"email" json:"email"`
    Name      string             `bson:"name" json:"name"`
    PhotoURL  string             `bson:"photoURL" json:"photoURL"`
    Provider  string             `bson:"provider" json:"provider"`
    UID       string             `bson:"uid" json:"uid"`
}
