package models

import "time"

type Studio struct {
	Name       string    `json:"name" bson:"name"`
	PhotoURL   string    `json:"photoURL" bson:"photoURL"`
	CreatedAt  time.Time `json:"createdAt" bson:"createdAt"`
	LastAccess time.Time `json:"lastAccess" bson:"lastAccess"`
}

type UserStudios struct {
	StudioCount    int64               `json:"studioCount" bson:"studioCount"`
	Studios        map[string]Studio   `json:"studios" bson:"studios"`
	RecentActivity []map[string]string `json:"recentActivity" bson:"recentActivity"`
}

