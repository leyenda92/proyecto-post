from extensions import db


class Post(db.Model):
    """
    Modelo de un Post.
    Ojo: en la base de datos usamos snake_case (nombre, descripcion,
    created_at), que es la convencion en Python/SQL. Pero cuando
    devolvemos el JSON al frontend, lo pasamos a camelCase porque
    esa es la convencion que se espera en JS/React.
    """
    __tablename__ = "posts"

    id = db.Column(db.Integer, primary_key=True)
    nombre = db.Column(db.String(120), nullable=False)
    descripcion = db.Column(db.Text, nullable=False)
    created_at = db.Column(db.DateTime, server_default=db.func.now())

    def to_camel_case_dict(self):
        """
        Convierte el modelo a un diccionario en camelCase,
        listo para transformarlo a JSON y mandarlo al front.
        """
        return {
            "id": self.id,
            "nombre": self.nombre,
            "descripcion": self.descripcion,
            "createdAt": self.created_at.isoformat() if self.created_at else None,
        }