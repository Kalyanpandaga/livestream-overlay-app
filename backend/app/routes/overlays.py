from flask import Blueprint, request
import logging

from ..presenters.response_presenter import success, error
from ..services.overlays_service import OverlayService
from ..validators import validate_create, validate_update
from ..utils.serializers import parse_object_id
from ..dtos.overlay_dto import OverlayCreateDTO, OverlayUpdateDTO

logger = logging.getLogger(__name__)

overlays_bp = Blueprint('overlays', __name__)


@overlays_bp.get('/')
def list_overlays():
	try:
		page = request.args.get('page', 1, type=int)
		limit = request.args.get('limit', 20, type=int)
		items, total = OverlayService.list_overlays(page, limit)
		data = [i.__dict__ for i in items]
		return success({
			"items": data,
			"page": page,
			"limit": limit,
			"total": total,
			"pages": (total + limit - 1) // limit
		})
	except Exception as e:
		logger.exception("LIST_OVERLAYS_FAILED")
		return error(500, "INTERNAL_ERROR", "Failed to retrieve overlays", str(e))


@overlays_bp.get('/<overlay_id>')
def get_overlay(overlay_id):
	try:
		try:
			parse_object_id(overlay_id)
		except ValueError as e:
			return error(400, "INVALID_ID", "Invalid overlay ID format", str(e))

		item = OverlayService.get_overlay_by_id(overlay_id)
		if not item:
			return error(404, "NOT_FOUND", "Overlay not found")
		return success(item.__dict__)
	except Exception as e:
		logger.exception("GET_OVERLAY_FAILED")
		return error(500, "INTERNAL_ERROR", "Failed to retrieve overlay", str(e))


@overlays_bp.post('')
def create_overlay():
	try:
		payload = request.get_json(silent=True)
		if not payload:
			return error(400, "VALIDATION_ERROR", "Request body is required")

		is_valid, result = validate_create(payload)
		if not is_valid:
			return error(400, "VALIDATION_ERROR", "Invalid overlay data", result)

		dto = OverlayCreateDTO(**result)
		created = OverlayService.create_overlay(dto)
		return success(created.__dict__, "Overlay created successfully!", 201)
	except Exception as e:
		logger.exception("CREATE_OVERLAY_FAILED")
		return error(500, "INTERNAL_ERROR", "Failed to create overlay", str(e))


@overlays_bp.put('/<overlay_id>')
def update_overlay(overlay_id):
	try:
		try:
			parse_object_id(overlay_id)
		except ValueError as e:
			return error(400, "INVALID_ID", "Invalid overlay ID format", str(e))

		payload = request.get_json(silent=True)
		if not payload:
			return error(400, "VALIDATION_ERROR", "Request body is required")

		is_valid, result = validate_update(payload)
		if not is_valid:
			return error(400, "VALIDATION_ERROR", "Invalid update data", result)

		dto = OverlayUpdateDTO(**result)
		updated = OverlayService.update_overlay(overlay_id, dto)
		if not updated:
			return error(404, "NOT_FOUND", "Overlay not found")
		return success(updated.__dict__, "Overlay updated successfully")
	except Exception as e:
		logger.exception("UPDATE_OVERLAY_FAILED")
		return error(500, "INTERNAL_ERROR", "Failed to update overlay", str(e))


@overlays_bp.delete('/<overlay_id>')
def delete_overlay(overlay_id):
	try:
		try:
			parse_object_id(overlay_id)
		except ValueError as e:
			return error(400, "INVALID_ID", "Invalid overlay ID format", str(e))

		deleted = OverlayService.delete_overlay(overlay_id)
		if not deleted:
			return error(404, "NOT_FOUND", "Overlay not found")
		return success({"id": overlay_id}, "Overlay deleted successfully")
	except Exception as e:
		logger.exception("DELETE_OVERLAY_FAILED")
		return error(500, "INTERNAL_ERROR", "Failed to delete overlay", str(e))
