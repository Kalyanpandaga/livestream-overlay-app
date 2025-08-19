import os
from dotenv import load_dotenv

# Load environment variables from .env file
load_dotenv()

class BaseConfig:
	"""Base configuration class"""
	# Flask settings
	SECRET_KEY = os.environ.get('SECRET_KEY', 'dev-secret-key-change-in-production')
	MAX_CONTENT_LENGTH = 1024 * 1024  # 1MB
	# Server
	PORT = int(os.environ.get('PORT', 5001))
	# Mongo
	MONGO_URI = os.environ.get('MONGO_URI', 'mongodb://localhost:27017/')
	DB_NAME = os.environ.get('DB_NAME', 'livestream_overlay')
	# CORS
	ALLOWED_ORIGINS = [o.strip() for o in os.environ.get('ALLOWED_ORIGINS', 'http://localhost:5173').split(',') if o.strip()]
	# Flags
	SEED_ON_START = os.environ.get('SEED_ON_START', 'false').lower() == 'true'


class DevelopmentConfig(BaseConfig):
	DEBUG = True
	FLASK_ENV = 'development'
	ALLOWED_ORIGINS = ['http://localhost:5173', 'http://localhost:3000']


class ProductionConfig(BaseConfig):
	DEBUG = False
	FLASK_ENV = 'production'
	SECRET_KEY = os.environ.get('SECRET_KEY', "production-secret-key")
	if not SECRET_KEY:
		raise ValueError("SECRET_KEY must be set in production")


config = {
	'development': DevelopmentConfig,
	'production': ProductionConfig,
	'default': DevelopmentConfig,
}
