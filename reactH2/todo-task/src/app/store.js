import { configureStore } from "@reduxjs/toolkit";
import todosReducer from "../features/todo/todoSlice"
import themeReducer from "../features/todo/themeSlice"
export const store = configureStore({
    reducer: {
        todos: todosReducer,
        theme: themeReducer,
    },
});