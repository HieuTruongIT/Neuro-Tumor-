package configs

import (
    "log"
    "os"
)

type Config struct {
    MongoURI string
    Port     string
    Database string
}

func LoadConfig() *Config {
    mongoURI := os.Getenv("MONGO_URI")
    if mongoURI == "" {
        mongoURI = "mongodb+srv://hieutruong:6NuoteWibVqHzQ9G@cluster0.4rorway.mongodb.net/"
    }

    port := os.Getenv("PORT")
    if port == "" {
        port = "8080"
    }

    database := os.Getenv("MONGO_DB")
    if database == "" {
        database = "neuro_tumor" 
    }

    cfg := &Config{
        MongoURI: mongoURI,
        Port:     port,
        Database: database,
    }

    log.Println("Loaded config:", cfg)
    return cfg
}

