from flask import Blueprint, current_app
from datetime import datetime
import time

from ..presenters.response_presenter import success

# Store start time for uptime calculation
START_TIME = time.time()

health_bp = Blueprint('health', __name__)


@health_bp.get('/')
def health_check():
	uptime_seconds = int(time.time() - START_TIME)
	if uptime_seconds < 60:
		uptime_str = f"{uptime_seconds}s"
	elif uptime_seconds < 3600:
		minutes = uptime_seconds // 60
		seconds = uptime_seconds % 60
		uptime_str = f"{minutes}m {seconds}s"
	else:
		hours = uptime_seconds // 3600
		minutes = (uptime_seconds % 3600) // 60
		uptime_str = f"{hours}h {minutes}m"

	env_value = current_app.config.get('FLASK_ENV', 'development')

	return success({
		"status": "ok",
		"uptime": uptime_str,
		"uptimeSec": uptime_seconds,
		"timestamp": datetime.utcnow().isoformat(),
		"env": env_value,
		"service": "Livestream Overlay API"
	})


@health_bp.get('/ping')
def ping():
	return success({
		"message": "pong",
		"timestamp": datetime.utcnow().isoformat()
	})
