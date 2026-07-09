from flask import Blueprint, request, jsonify
from extensions import db
from models import Post

# Blueprint para agrupar todas las rutas relacionadas a posts
posts_bp = Blueprint("posts", __name__, url_prefix="/api/posts")


@posts_bp.route("", methods=["GET"])
def obtener_posts():
    """
    Devuelve la lista completa de posts.
    El frontend solo deberia llamar a este endpoint una vez
    cuando se carga la vista, y despues manejar todo localmente.
    """
    posts = Post.query.order_by(Post.id.desc()).all()
    lista = [post.to_camel_case_dict() for post in posts]
    return jsonify(lista), 200


@posts_bp.route("", methods=["POST"])
def crear_post():
    """
    Crea un post nuevo a partir del body (nombre y descripcion)
    y devuelve el post recien creado, tal como quedo en la BD.
    """
    data = request.get_json(silent=True) or {}
    nombre = data.get("nombre", "").strip()
    descripcion = data.get("descripcion", "").strip()

    if not nombre or not descripcion:
        return jsonify({"error": "Nombre y descripcion son obligatorios"}), 400

    nuevo_post = Post(nombre=nombre, descripcion=descripcion)
    db.session.add(nuevo_post)
    db.session.commit()

    return jsonify(nuevo_post.to_camel_case_dict()), 201


@posts_bp.route("/<int:post_id>", methods=["DELETE"])
def eliminar_post(post_id):
    """
    Elimina un post por id y devuelve el post que se elimino,
    para que el frontend pueda sacarlo de su lista sin
    tener que volver a pedir todo de nuevo.
    """
    post = Post.query.get(post_id)

    if post is None:
        return jsonify({"error": "Post no encontrado"}), 404

    post_eliminado = post.to_camel_case_dict()
    db.session.delete(post)
    db.session.commit()

    return jsonify(post_eliminado), 200