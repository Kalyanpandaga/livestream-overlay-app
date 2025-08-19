from typing import List, Tuple, Optional

from ..validators import validate_pagination_params
from ..dtos.overlay_dto import (
	OverlayDTO,
	OverlayCreateDTO,
	OverlayUpdateDTO,
	overlay_dto_from_dict,
	overlays_dto_from_list,
)
from ..storage.overlays_storage import OverlaysStorage


class OverlayService:
	@staticmethod
	def list_overlays(page: int = 1, limit: int = 20) -> Tuple[List[OverlayDTO], int]:
		page, limit = validate_pagination_params(page, limit)
		skip = (page - 1) * limit
		docs, total = OverlaysStorage.list_overlays(skip, limit)
		return overlays_dto_from_list(docs), total

	@staticmethod
	def get_overlay_by_id(overlay_id: str) -> Optional[OverlayDTO]:
		doc = OverlaysStorage.get_by_id(overlay_id)
		return overlay_dto_from_dict(doc) if doc else None

	@staticmethod
	def create_overlay(dto: OverlayCreateDTO) -> OverlayDTO:
		doc = OverlaysStorage.create(dto.__dict__)
		return overlay_dto_from_dict(doc)

	@staticmethod
	def update_overlay(overlay_id: str, dto: OverlayUpdateDTO) -> Optional[OverlayDTO]:
		update_payload = {k: v for k, v in dto.__dict__.items() if v is not None}
		doc = OverlaysStorage.update(overlay_id, update_payload)
		return overlay_dto_from_dict(doc) if doc else None

	@staticmethod
	def delete_overlay(overlay_id: str) -> bool:
		return OverlaysStorage.delete(overlay_id)
