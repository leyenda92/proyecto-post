import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { crearPost } from "../redux/postsSlice";

function PostForm() {
  const dispatch = useDispatch();

  // Estado local solo para el formulario, no necesita vivir en Redux
  const [nombre, setNombre] = useState("");
  const [descripcion, setDescripcion] = useState("");

  const handleCrear = () => {
    if (!nombre.trim() || !descripcion.trim()) {
      return;
    }
    dispatch(crearPost({ nombre, descripcion }));
    // Limpiamos el formulario despues de crear
    setNombre("");
    setDescripcion("");
  };

  return (
    <div className="form-container">
      <input
        type="text"
        placeholder="Nombre"
        value={nombre}
        onChange={(evento) => setNombre(evento.target.value)}
      />
      <input
        type="text"
        placeholder="Descripcion"
        value={descripcion}
        onChange={(evento) => setDescripcion(evento.target.value)}
      />
      <button type="button" onClick={handleCrear}>
        Crear
      </button>
    </div>
  );
}

export default PostForm;