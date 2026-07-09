// Centralizamos todas las llamadas al backend.
// Asi si cambia la URL o algo del fetch, lo tocamos en un solo lugar.

const RAIZ_API = process.env.REACT_APP_API_URL || "http://localhost:5000/api";
const BASE_URL = `${RAIZ_API}/posts`; 

export async function obtenerPostsRequest() {
  const respuesta = await fetch(BASE_URL);
  if (!respuesta.ok) {
    throw new Error("No se pudo obtener la lista de posts");
  }
  return respuesta.json();
}

export async function crearPostRequest(nuevoPost) {
  const respuesta = await fetch(BASE_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nuevoPost),
  });
  if (!respuesta.ok) {
    throw new Error("No se pudo crear el post");
  }
  return respuesta.json();
}

export async function eliminarPostRequest(postId) {
  const respuesta = await fetch(`${BASE_URL}/${postId}`, {
    method: "DELETE",
  });
  if (!respuesta.ok) {
    throw new Error("No se pudo eliminar el post");
  }
  return respuesta.json();
}