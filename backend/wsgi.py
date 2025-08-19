from app import create_app

# Create Flask app instance
app = create_app()

if __name__ == "__main__":
    # Run with Flask development server
    app.run(
        host="0.0.0.0", 
        port=int(app.config.get("PORT", 5001)),
        debug=app.config.get("DEBUG", False)
    )
