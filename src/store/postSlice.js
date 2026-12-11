import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import api from "../services/api";

const initialState = {
  items: [],
  status: "idle",
  error: null,
};

const getErrorMessage = (error) =>
  error.response?.data?.message || "Cannot Run Server";

export const fetchPosts = createAsyncThunk(
  "posts/fetchPosts",
  async (_, { rejectWithValue }) => {
    try {
      const res = await api.get("/posts");
      return res.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const createPost = createAsyncThunk(
  "posts/createPost",
  async (data, { rejectWithValue }) => {
    try {
      const res = await api.post("/posts", data);
      return res.data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

export const toggleLike = createAsyncThunk(
  "posts/toggleLike",
  async (id, { rejectWithValue }) => {
    try {
      const res = await api.post(`/posts/${id}/like`);
      return { id, ...res.data };
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const postsSlice = createSlice({
  name: "posts",
  initialState,
  reducers: {
    postsCleared: (state) => {
      state.items = [];
      state.status = "idle";
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchPosts.pending, (state) => {
        state.status = "Loading";
        state.error = null;
      })
      .addCase(fetchPosts.fulfilled, (state, action) => {
        ((state.status = "succeeded"), (state.items = action.payload));
      })
      .addCase(fetchPosts.rejected, (state, action) => {
        ((state.status = "Failed"), (state.error = action.payload));
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.items = [action.payload, ...state.items];
      })
      .addCase(toggleLike.fulfilled, (state, action) => {
        const post = state.items.find((item) => item.id === action.payload.id);
        if (post) {
          post.likedByMe = action.payload.liked;
          post.likesCount = action.payload.likesCount;
        }
      });
  },
});

export const { postsCleared } = postsSlice.actions;

export default postsSlice.reducer;

export const selectPosts = (state) => state.posts.items;
export const selectPostsStatus = (state) => state.posts.status;
export const selectPostsError = (state) => state.posts.error;
