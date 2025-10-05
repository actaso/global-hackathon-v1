"""
MongoDB connection and database operations
"""

from pymongo import MongoClient
from datetime import datetime
from typing import Dict, List, Optional
import os


class MongoDatabase:
    """MongoDB database handler for traffic monitoring data"""
    
    def __init__(self, connection_string: str = None):
        """
        Initialize MongoDB connection
        
        Args:
            connection_string: MongoDB connection string (default: localhost)
        """
        if connection_string is None:
            connection_string = os.getenv('MONGODB_URI', 'mongodb://localhost:27017/')
        
        self.client = MongoClient(connection_string)
        self.db = self.client['traffic_monitoring']
        
        # Collections
        self.events = self.db['traffic_events']
        self.vehicles = self.db['vehicles']
        self.statistics = self.db['statistics']
        self.leaderboard = self.db['leaderboard']
        
        print(f"✅ Connected to MongoDB: {self.db.name}")
        
        # Create indexes for better query performance
        self._create_indexes()
    
    def _create_indexes(self):
        """Create database indexes"""
        # Events indexes
        self.events.create_index('vehicleId')
        self.events.create_index('timestamp')
        self.events.create_index('isSafe')
        
        # Vehicles indexes
        self.vehicles.create_index('vehicleId', unique=True)
        
        # Leaderboard indexes
        self.leaderboard.create_index('vehicleId', unique=True)
        self.leaderboard.create_index('points')
        self.leaderboard.create_index('rank')
    
    def insert_event(self, event: Dict) -> str:
        """
        Insert a traffic event
        
        Args:
            event: Event data dictionary
            
        Returns:
            Inserted event ID
        """
        event['createdAt'] = datetime.now()
        result = self.events.insert_one(event)
        return str(result.inserted_id)
    
    def insert_events_bulk(self, events: List[Dict]) -> int:
        """
        Insert multiple traffic events
        
        Args:
            events: List of event dictionaries
            
        Returns:
            Number of events inserted
        """
        for event in events:
            event['createdAt'] = datetime.now()
        
        if events:
            result = self.events.insert_many(events)
            return len(result.inserted_ids)
        return 0
    
    def get_events(self, limit: int = 100, skip: int = 0) -> List[Dict]:
        """
        Get traffic events with pagination
        
        Args:
            limit: Maximum number of events to return
            skip: Number of events to skip
            
        Returns:
            List of events
        """
        events = list(self.events.find()
                     .sort('timestamp', -1)
                     .skip(skip)
                     .limit(limit))
        
        # Convert ObjectId to string
        for event in events:
            event['_id'] = str(event['_id'])
        
        return events
    
    def get_latest_events(self, count: int = 10) -> List[Dict]:
        """
        Get latest traffic events
        
        Args:
            count: Number of latest events to return
            
        Returns:
            List of latest events
        """
        return self.get_events(limit=count, skip=0)
    
    def get_events_by_vehicle(self, vehicle_id: str) -> List[Dict]:
        """
        Get all events for a specific vehicle
        
        Args:
            vehicle_id: Vehicle identifier
            
        Returns:
            List of events for the vehicle
        """
        events = list(self.events.find({'vehicleId': vehicle_id})
                     .sort('timestamp', -1))
        
        for event in events:
            event['_id'] = str(event['_id'])
        
        return events
    
    def update_vehicle_stats(self, vehicle_id: str, stats: Dict):
        """
        Update or insert vehicle statistics
        
        Args:
            vehicle_id: Vehicle identifier
            stats: Statistics dictionary
        """
        stats['vehicleId'] = vehicle_id
        stats['updatedAt'] = datetime.now()
        
        self.vehicles.update_one(
            {'vehicleId': vehicle_id},
            {'$set': stats},
            upsert=True
        )
    
    def get_vehicle_stats(self, vehicle_id: str) -> Optional[Dict]:
        """
        Get statistics for a specific vehicle
        
        Args:
            vehicle_id: Vehicle identifier
            
        Returns:
            Vehicle statistics or None
        """
        stats = self.vehicles.find_one({'vehicleId': vehicle_id})
        
        if stats:
            stats['_id'] = str(stats['_id'])
        
        return stats
    
    def update_leaderboard(self, leaderboard_data: List[Dict]):
        """
        Update the entire leaderboard
        
        Args:
            leaderboard_data: List of leaderboard entries
        """
        # Clear existing leaderboard
        self.leaderboard.delete_many({})
        
        # Insert new leaderboard
        for entry in leaderboard_data:
            entry['updatedAt'] = datetime.now()
        
        if leaderboard_data:
            self.leaderboard.insert_many(leaderboard_data)
    
    def get_leaderboard(self, limit: int = 100) -> List[Dict]:
        """
        Get leaderboard sorted by rank
        
        Args:
            limit: Maximum number of entries to return
            
        Returns:
            List of leaderboard entries
        """
        entries = list(self.leaderboard.find()
                      .sort('rank', 1)
                      .limit(limit))
        
        for entry in entries:
            entry['_id'] = str(entry['_id'])
        
        return entries
    
    def update_statistics(self, stats: Dict):
        """
        Update overall statistics
        
        Args:
            stats: Statistics dictionary
        """
        stats['updatedAt'] = datetime.now()
        
        # Store with a fixed ID so we only have one stats document
        self.statistics.update_one(
            {'_id': 'overall'},
            {'$set': stats},
            upsert=True
        )
    
    def get_statistics(self) -> Optional[Dict]:
        """
        Get overall statistics
        
        Returns:
            Statistics dictionary or None
        """
        stats = self.statistics.find_one({'_id': 'overall'})
        
        if stats:
            stats['_id'] = str(stats['_id'])
        
        return stats
    
    def get_summary(self) -> Dict:
        """
        Get a complete summary of all data
        
        Returns:
            Summary dictionary with events, leaderboard, and statistics
        """
        return {
            'recentEvents': self.get_latest_events(10),
            'topDrivers': self.get_leaderboard(10),
            'statistics': self.get_statistics()
        }
    
    def clear_all_data(self):
        """Clear all data from collections (use with caution!)"""
        self.events.delete_many({})
        self.vehicles.delete_many({})
        self.leaderboard.delete_many({})
        self.statistics.delete_many({})
        print("⚠️  All data cleared from MongoDB")
    
    def get_event_count(self) -> int:
        """Get total number of events"""
        return self.events.count_documents({})
    
    def get_safe_event_count(self) -> int:
        """Get number of safe driving events"""
        return self.events.count_documents({'isSafe': True})
    
    def get_violation_count(self) -> int:
        """Get number of violations"""
        return self.events.count_documents({'isSafe': False})
    
    def close(self):
        """Close MongoDB connection"""
        self.client.close()
        print("MongoDB connection closed")


# Global instance
_db_instance = None


def get_db() -> MongoDatabase:
    """Get or create MongoDB database instance"""
    global _db_instance
    
    if _db_instance is None:
        _db_instance = MongoDatabase()
    
    return _db_instance

