from pymongo import MongoClient
from server.core.config import settings

client = MongoClient(settings.MONGO_URI)
db = client[settings.MONGO_DB]
prediction_collection = db["predictions"]
