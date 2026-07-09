from flask_sqlalchemy import SQLAlchemy

# Lo dejamos en un archivo aparte para evitar problemas de
# importaciones circulares entre app.py y models.py
db = SQLAlchemy()