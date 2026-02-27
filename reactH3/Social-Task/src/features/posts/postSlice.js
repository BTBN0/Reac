import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchPostsAPI } from "../../services/postAPI";

export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async (_, thunkAPI) => {
    try {
      const data = await fetchPostsAPI();

      // Like + createdAt нэмээд state-д оруулна
      const mapped = data.map((p) => ({
        ...p,
        likes: 0,
        createdAt: Date.now() - p.id * 60000, // fake time
      }));

      return mapped;
    } catch (error) {
      return thunkAPI.rejectWithValue(error.message);
    }
  }
);

const initialState = {
  list: [],
  loading: false,
  error: null,
};

const postSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    addPost: (state, action) => {
      state.list.unshift(action.payload); // хамгийн дээр нэмнэ
    },
    deletePost: (state, action) => {
      state.list = state.list.filter((p) => p.id !== action.payload);
    },
    toggleLike: (state, action) => {
      const post = state.list.find((p) => p.id === action.payload);
      if (post) post.likes += 1; // like count нэмнэ
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload;
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { addPost, deletePost, toggleLike } = postSlice.actions;
export default postSlice.reducer;
