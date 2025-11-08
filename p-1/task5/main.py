from fastapi import FastAPI
from pydantic import BaseModel
from motor.motor_asyncio import AsyncIOMotorClient
from bson import ObjectId

app = FastAPI()

# MongoDB connection
MONGO_URI = "mongodb://localhost:27017"
client = AsyncIOMotorClient(MONGO_URI)
db = client["sports_db"]
players_collection = db["players"]

# Pydantic model
class Player(BaseModel):
    name: str
    position: str
    team: str
    goals: int = 0
    assists: int = 0

# Health endpoint
@app.get("/health")
async def health_check():
    return {"status": "ok"}

# Add player endpoint
@app.post("/players")
async def create_player(player: Player):
    # Convert model to dictionary
    player_dict = player.dict()
    result = await players_collection.insert_one(player_dict)
    return {"message": "Player added", "id": str(result.inserted_id)}
