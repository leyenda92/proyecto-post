import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { setFiltro } from "../redux/postsSlice";

function PostFilter() {
  const dispatch = useDispatch();
  const filtro = useSelector((state) => state.posts.filtro);

  return (
    <div className="filtro-container">
      <input
        type="text"
        placeholder="Filtro de Nombre"
        value={filtro}
        onChange={(evento) => dispatch(setFiltro(evento.target.value))}
      />
      <button type="button" onClick={() => dispatch(setFiltro(filtro))}>
        Buscar
      </button>
    </div>
  );
}

export default PostFilter;