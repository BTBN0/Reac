import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  list: {}, // postId: [comments]
};

const commentSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {
    addComment: (state, action) => {
      const { postId, comment } = action.payload;
      if (!state.list[postId]) state.list[postId] = [];
      state.list[postId].push(comment);
    },
  },
});

export const { addComment } = commentSlice.actions;
export default commentSlice.reducer;
