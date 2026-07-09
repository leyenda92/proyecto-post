from flask import Flask
from flask_cors import CORS
from config import Config
from extensions import db
from routes.posts import posts_bp


def create_app():
    """
    Factory de la app. La usamos para poder crear la app
    de forma limpia y que sea facil de testear despues.
    """
    app = Flask(__name__)
    app.config.from_object(Config)

    if app.debug:
        app.logger.info(f"Base de datos activa: {app.config['SQLALCHEMY_DATABASE_URI']}")

    # Habilitamos CORS porque el frontend corre en otro puerto
    CORS(app)

    db.init_app(app)

    with app.app_context():
        # Se puedes comentar esta linea y usar init_db.sql a mano
        db.create_all()
    app.register_blueprint(posts_bp)
    return app


if __name__ == "__main__":
    app = create_app()
    app.run(debug=True, port=5000)