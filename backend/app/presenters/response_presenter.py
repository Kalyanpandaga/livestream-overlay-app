from flask import jsonify
from typing import Any, Dict, Optional


def success(data: Optional[Any] = None, message: Optional[str] = None, status_code: int = 200):
	payload: Dict[str, Any] = {}
	if message is not None:
		payload["message"] = message
	if data is not None:
		payload["data"] = data
	return jsonify(payload), status_code


def error(status_code: int, error_code: str, error_message: str, details: Optional[Any] = None):
	payload = {
		"status_code": status_code,
		"error_code": error_code,
		"error_message": error_message,
	}
	if details is not None:
		payload["details"] = details
	return jsonify(payload), status_code
