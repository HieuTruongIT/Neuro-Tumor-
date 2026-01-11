package database

import (
    "context"
    "log"
    "time"

    "go.mongodb.org/mongo-driver/mongo"
    "go.mongodb.org/mongo-driver/mongo/options"
)

var MongoClient *mongo.Client

func ConnectMongo(uri string) *mongo.Database {
    ctx, cancel := context.WithTimeout(context.Background(), 10*time.Second)
    defer cancel()

    client, err := mongo.Connect(ctx, options.Client().ApplyURI(uri))
    if err != nil {
        log.Fatal("MongoDB connection error:", err)
    }

    MongoClient = client
    log.Println("Connected to MongoDB")

    return MongoClient.Database("neuro_tumor")
}

func GetCollection(database, collection string) *mongo.Collection {
    return MongoClient.Database(database).Collection(collection)
}
