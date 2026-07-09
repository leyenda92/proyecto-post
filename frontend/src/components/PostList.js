import React  from "react";
import { useDispatch, useSelector } from "react-redux";
import { eliminarPost  } from "../redux/postsSlice";

function PostList() {
  const dispatch = useDispatch();
  const { items, filtro } = useSelector((state) => state.posts);

  // Filtro local, no le pegamos de nuevo al backend para esto
  const postsFiltrados = items.filter((post) =>
    post.nombre.toLowerCase().includes(filtro.toLowerCase())
  );

  const handleEliminar = (postId) => {
    dispatch(eliminarPost(postId));
  };

  return (
    <table className="tabla-posts">
      <thead>
        <tr>
          <th>Nombre</th>
          <th>Descripción</th>
          <th>Acción</th>
        </tr>
      </thead>
      <tbody>
        {postsFiltrados.length === 0 && (
          <tr>
            <td colSpan="3">No hay posts para mostrar</td>
          </tr>
        )}
        {postsFiltrados.map((post) => (
          <tr key={post.id}>
            <td>{post.nombre}</td>
            <td>{post.descripcion}</td>
            <td>
              <button type="button" onClick={() => handleEliminar(post.id)}>
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PostList;