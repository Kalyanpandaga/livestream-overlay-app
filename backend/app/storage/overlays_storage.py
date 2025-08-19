from typing import Tuple, List, Optional, Dict, Any
from datetime import datetime
from bson import ObjectId

from ..db import get_overlays_collection


class OverlaysStorage:
	@staticmethod
	def list_overlays(skip: int, limit: int) -> Tuple[List[dict], int]:
		col = get_overlays_collection()
		total = col.count_documents({})
		items = list(col.find({}).sort("createdAt", -1).skip(skip).limit(limit))
		return items, total

	@staticmethod
	def get_by_id(overlay_id: str) -> Optional[dict]:
		col = get_overlays_collection()
		obj_id = ObjectId(overlay_id)
		return col.find_one({"_id": obj_id})

	@staticmethod
	def create(data: Dict[str, Any]) -> dict:
		col = get_overlays_collection()
		now = datetime.utcnow()
		doc = {**data, "createdAt": now, "updatedAt": now}
		res = col.insert_one(doc)
		return col.find_one({"_id": res.inserted_id})

	@staticmethod
	def update(overlay_id: str, data: Dict[str, Any]) -> Optional[dict]:
		col = get_overlays_collection()
		obj_id = ObjectId(overlay_id)
		update_doc = {**data, "updatedAt": datetime.utcnow()}
		res = col.update_one({"_id": obj_id}, {"$set": update_doc})
		if res.matched_count == 0:
			return None
		return col.find_one({"_id": obj_id})

	@staticmethod
	def delete(overlay_id: str) -> bool:
		col = get_overlays_collection()
		obj_id = ObjectId(overlay_id)
		res = col.delete_one({"_id": obj_id})
		return res.deleted_count > 0
