from pymongo import MongoClient
from pymongo.database import Database
from pymongo.collection import Collection
import logging

logger = logging.getLogger(__name__)

# Global MongoDB client
_mongo_client = None
_db = None


def get_mongo_client():
    """Get or create MongoDB client singleton"""
    global _mongo_client
    
    if _mongo_client is None:
        raise RuntimeError("MongoDB client not initialized. Call init_db() first.")
    
    return _mongo_client


def get_db() -> Database:
    """Get database instance"""
    global _db
    
    if _db is None:
        raise RuntimeError("Database not initialized. Call init_db() first.")
    
    return _db


def get_overlays_collection() -> Collection:
    """Get overlays collection"""
    return get_db().overlays


def init_db(app):
    """Initialize MongoDB connection and database"""
    global _mongo_client, _db
    
    try:
        # Create MongoDB client
        mongo_uri = app.config['MONGO_URI']
        db_name = app.config['DB_NAME']
        
        logger.info(f"Connecting to MongoDB: {mongo_uri}")
        
        _mongo_client = MongoClient(
            mongo_uri,
            serverSelectionTimeoutMS=5000,  # 5 second timeout
            connectTimeoutMS=5000,
            socketTimeoutMS=5000
        )
        
        # Test connection
        _mongo_client.admin.command('ping')
        logger.info("MongoDB connection successful")
        
        # Get database
        _db = _mongo_client[db_name]
        
        # Ensure indexes
        _ensure_indexes()
            
    except Exception as e:
        logger.error(f"Failed to initialize MongoDB: {e}")
        raise


def _ensure_indexes():
    """Create necessary database indexes"""
    try:
        collection = get_overlays_collection()
        
        # Index on createdAt for sorting
        collection.create_index([("createdAt", -1)])
        
        # Index on type for filtering
        collection.create_index([("type", 1)])
        
        logger.info("Database indexes created successfully")
        
    except Exception as e:
        logger.error(f"Failed to create indexes: {e}")
        raise


def close_db():
    """Close MongoDB connection"""
    global _mongo_client
    
    if _mongo_client:
        _mongo_client.close()
        logger.info("MongoDB connection closed")
