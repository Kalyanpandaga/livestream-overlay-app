from dataclasses import dataclass, field
from typing import Optional, List
from datetime import datetime


@dataclass
class OverlayDTO:
	id: str
	type: str
	content: str
	x: float
	y: float
	width: float
	height: float
	createdAt: Optional[str] = None
	updatedAt: Optional[str] = None


@dataclass
class OverlayCreateDTO:
	type: str
	content: str
	x: float
	y: float
	width: float
	height: float


@dataclass
class OverlayUpdateDTO:
	type: Optional[str] = None
	content: Optional[str] = None
	x: Optional[float] = None
	y: Optional[float] = None
	width: Optional[float] = None
	height: Optional[float] = None


def overlay_dto_from_dict(doc: dict) -> OverlayDTO:
	"""Map a Mongo document to OverlayDTO"""
	return OverlayDTO(
		id=str(doc.get("_id")),
		type=str(doc.get("type")),
		content=str(doc.get("content")),
		x=float(doc.get("x", 0.0)),
		y=float(doc.get("y", 0.0)),
		width=float(doc.get("width", 0.0)),
		height=float(doc.get("height", 0.0)),
		createdAt=doc.get("createdAt").isoformat() if isinstance(doc.get("createdAt"), datetime) else None,
		updatedAt=doc.get("updatedAt").isoformat() if isinstance(doc.get("updatedAt"), datetime) else None,
	)


def overlays_dto_from_list(docs: List[dict]) -> List[OverlayDTO]:
	return [overlay_dto_from_dict(d) for d in docs]
