from bson import ObjectId
from datetime import datetime
from typing import Dict, Any, Union


def to_str_id(doc: Dict[str, Any]) -> Dict[str, Any]:
    """Convert ObjectId to string in a document"""
    if doc and '_id' in doc:
        doc['_id'] = str(doc['_id'])
    return doc


def parse_object_id(id_str: str) -> ObjectId:
    """Parse string ID to ObjectId with validation"""
    try:
        return ObjectId(id_str)
    except Exception as e:
        raise ValueError(f"Invalid ObjectId format: {id_str}")


def overlay_to_json(doc: Dict[str, Any]) -> Dict[str, Any]:
    """Convert overlay document to JSON-serializable format"""
    if not doc:
        return {}
    
    # Convert ObjectId to string
    result = to_str_id(doc.copy())
    
    # Convert dates to ISO strings
    if 'createdAt' in result and isinstance(result['createdAt'], datetime):
        result['createdAt'] = result['createdAt'].isoformat()
    
    if 'updatedAt' in result and isinstance(result['updatedAt'], datetime):
        result['updatedAt'] = result['updatedAt'].isoformat()
    
    return result


def overlays_to_json(docs: list) -> list:
    """Convert list of overlay documents to JSON-serializable format"""
    return [overlay_to_json(doc) for doc in docs]


def sanitize_string(value: Any) -> str:
    """Sanitize string input by trimming whitespace"""
    if value is None:
        return ""
    return str(value).strip()


def sanitize_number(value: Any, min_value: int = 0) -> int:
    """Sanitize number input with minimum value constraint"""
    try:
        num = int(float(value))
        return max(num, min_value)
    except (ValueError, TypeError):
        return min_value
    
def sanitize_float(value: Any, min_value: float = 0.0) -> float:
    """Sanitize number input with minimum value constraint (keeps floats)"""
    try:
        num = float(value)
        return max(num, min_value)
    except (ValueError, TypeError):
        return min_value
