import os
from flask import Flask, request
from flask_cors import CORS
import logging

from .config import config
from .db import init_db
from .routes import health_bp, overlays_bp
from .presenters.response_presenter import error


def create_app(config_name=None):
	if config_name is None:
		config_name = os.environ.get('FLASK_ENV', 'development')

	app = Flask(__name__)
	app.config.from_object(config[config_name])

	init_db(app)

	CORS(
		app,
		resources={r"/api/*": {"origins": app.config['ALLOWED_ORIGINS']}},
		supports_credentials=True,
		methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
		allow_headers=["Content-Type", "Authorization"],
	)

	app.register_blueprint(health_bp, url_prefix='/api/health')
	app.register_blueprint(overlays_bp, url_prefix='/api/overlays')

	logging.basicConfig(level=logging.INFO,
						format='%(asctime)s %(levelname)s %(name)s %(message)s')

	@app.errorhandler(400)
	def handle_400(e):
		return error(400, "BAD_REQUEST", "Bad request - validation failed", str(e))

	@app.errorhandler(404)
	def handle_404(e):
		return error(404, "NOT_FOUND", "Resource not found", str(e))

	@app.errorhandler(500)
	def handle_500(e):
		return error(500, "INTERNAL_ERROR", "Internal server error", str(e))

	@app.before_request
	def log_request():
		app.logger.info(f"{request.method} {request.path}")

	@app.after_request
	def log_response(response):
		app.logger.info(f"{response.status_code} {request.method} {request.path}")
		return response

	return app
