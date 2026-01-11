package models

type User struct {
    UID      string `json:"uid" bson:"uid"`
    Name     string `json:"name" bson:"name"`
    Email    string `json:"email" bson:"email"`
    PhotoURL string `json:"photoURL" bson:"photoURL"`
    Provider string `json:"provider" bson:"provider"`
}
