import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
  obtenerPostsRequest,
  crearPostRequest,
  eliminarPostRequest,
} from "../api/postsApi";

// Thunk que trae todos los posts. Este es el unico que se
// deberia disparar una sola vez, cuando se carga la vista.
export const fetchPosts = createAsyncThunk("posts/fetchPosts", async () => {
  return await obtenerPostsRequest();
});

export const crearPost = createAsyncThunk(
  "posts/crearPost",
  async (nuevoPost) => {
    return await crearPostRequest(nuevoPost);
  }
);

export const eliminarPost = createAsyncThunk(
  "posts/eliminarPost",
  async (postId) => {
    return await eliminarPostRequest(postId);
  }
);

const postsSlice = createSlice({
  name: "posts",
  initialState: {
    items: [],
    filtro: "",
    cargando: false,
    error: null,
  },
  reducers: {
    // Reducer sincrono, solo actualiza el texto del filtro.
    // El filtrado real se hace despues, en el componente, con .filter()
    setFiltro: (state, action) => {
      state.filtro = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // --- fetchPosts ---
      .addCase(fetchPosts.pending, (state) => {
        state.cargando = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.cargando = false;
        state.items = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.cargando = false;
        state.error = action.error.message;
      })
      // --- crearPost ---
      .addCase(crearPost.fulfilled, (state, action) => {
        // Lo agregamos al principio de la lista, no volvemos a pedir todo
        state.items.unshift(action.payload);
      })
      // --- eliminarPost ---
      .addCase(eliminarPost.fulfilled, (state, action) => {
        state.items = state.items.filter(
          (post) => post.id !== action.payload.id
        );
      });
  },
});

export const { setFiltro } = postsSlice.actions;
export default postsSlice.reducer;