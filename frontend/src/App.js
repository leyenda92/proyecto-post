import React, { useEffect } from "react";
import { useDispatch , useSelector} from "react-redux";
import { fetchPosts } from "./redux/postsSlice";
import PostFilter from "./components/PostFilter";
import PostList from "./components/PostList";
import PostForm from "./components/PostForm";

function App() {
  const dispatch = useDispatch();
  const { cargando, error } = useSelector((state) => state.posts);
  // El array vacio [] es clave aca: esto hace que fetchPosts
  // se dispare solo una vez, cuando el componente se monta.
  useEffect(() => {
    dispatch(fetchPosts());
  }, [dispatch]);

  return (
    <div className="app-container">
      <h1>Aplicación Post</h1>
      {cargando && <p>Cargando posts...</p>}
      {error && <p style={{ color: "red" }}>Error al cargar posts: {error}</p>}
      <PostFilter />
      <PostList />
      <PostForm />
    </div>
  );
}

export default App;