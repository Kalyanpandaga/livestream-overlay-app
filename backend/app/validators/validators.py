from typing import Dict, Any, Tuple, List, Union
from ..utils.serializers import sanitize_string, sanitize_float


def validate_create(payload: Dict[str, Any]) -> Tuple[bool, Union[Dict[str, Any], List[str]]]:
    errors: List[str] = []
    required_fields = ['type', 'content', 'x', 'y', 'width', 'height']
    for field in required_fields:
        if field not in payload:
            errors.append(f"Missing required field: {field}")
    if errors:
        return False, errors

    overlay_type = payload.get('type')
    if overlay_type not in ['text', 'image']:
        errors.append("Field 'type' must be either 'text' or 'image'")

    content = sanitize_string(payload.get('content'))
    if not content:
        errors.append("Field 'content' cannot be empty")

    x = sanitize_float(payload.get('x'), 0.0)
    y = sanitize_float(payload.get('y'), 0.0)
    width = sanitize_float(payload.get('width'), 0.0)
    height = sanitize_float(payload.get('height'), 0.0)

    if width <= 0:
        errors.append("Field 'width' must be greater than 0")
    if height <= 0:
        errors.append("Field 'height' must be greater than 0")

    if errors:
        return False, errors

    return True, {
        'type': overlay_type,
        'content': content,
        'x': x,
        'y': y,
        'width': width,
        'height': height,
    }


def validate_update(payload: Dict[str, Any]) -> Tuple[bool, Union[Dict[str, Any], List[str]]]:
    errors: List[str] = []
    sanitized: Dict[str, Any] = {}

    if 'type' in payload:
        overlay_type = payload.get('type')
        if overlay_type not in ['text', 'image']:
            errors.append("Field 'type' must be either 'text' or 'image'")
        else:
            sanitized['type'] = overlay_type

    if 'content' in payload:
        content = sanitize_string(payload.get('content'))
        if not content:
            errors.append("Field 'content' cannot be empty")
        else:
            sanitized['content'] = content

    if 'x' in payload:
        sanitized['x'] = sanitize_float(payload.get('x'), 0.0)
    if 'y' in payload:
        sanitized['y'] = sanitize_float(payload.get('y'), 0.0)
    if 'width' in payload:
        width = sanitize_float(payload.get('width'), 0.0)
        if width <= 0:
            errors.append("Field 'width' must be greater than 0")
        else:
            sanitized['width'] = width
    if 'height' in payload:
        height = sanitize_float(payload.get('height'), 0.0)
        if height <= 0:
            errors.append("Field 'height' must be greater than 0")
        else:
            sanitized['height'] = height

    if errors:
        return False, errors
    return True, sanitized



def validate_pagination_params(page: Any, limit: Any) -> Tuple[int, int]:
	try:
		page = max(1, int(page)) if page is not None else 1
	except (ValueError, TypeError):
		page = 1
	try:
		limit = max(1, min(100, int(limit))) if limit is not None else 20
	except (ValueError, TypeError):
		limit = 20
	return page, limit
