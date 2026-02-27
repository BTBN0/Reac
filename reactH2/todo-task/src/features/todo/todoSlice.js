import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import {
    fetchTodosAPI,
    addTodoAPI,
    toggleTodoAPI,
    deleteTodoAPI,
} from "./todoAPI";

// 1) GET todos
export const fetchTodos = createAsyncThunk("todo/fetchTodos", async () => {
    const res = await fetchTodosAPI();
    return res.data;
});

// 2) POST todo
export const addTodo = createAsyncThunk("todo/addTodo", async (text) => {
    const newTodo = { text, done: false };
    const res = await addTodoAPI(newTodo);
    return res.data;
});

// 3) PATCH toggle
export const toggleTodo = createAsyncThunk(
    "todo/toggleTodo",
    async (todo) => {
        const res = await toggleTodoAPI(todo.id, !todo.done);
        return { ...todo, done: !todo.done };
    }
);

// 4) DELETE todo
export const deleteTodo = createAsyncThunk("todo/deleteTodo", async (id) => {
    await deleteTodoAPI(id);
    return id;
});

const todosSlice = createSlice({
    name: "todo",
    initialState: {
        items: [],
        loading: false,
        error: null,
    },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // fetch
            .addCase(fetchTodos.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchTodos.fulfilled, (state, action) => {
                state.loading = false;
                state.items = action.payload;
            })
            .addCase(fetchTodos.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            })

            // add
            .addCase(addTodo.fulfilled, (state, action) => {
                state.items.push(action.payload);
            })

            // toggle
            .addCase(toggleTodo.fulfilled, (state, action) => {
                const index = state.items.findIndex((t) => t.id === action.payload.id);
                if (index !== -1) state.items[index] = action.payload;
            })

            // delete
            .addCase(deleteTodo.fulfilled, (state, action) => {
                state.items = state.items.filter((t) => t.id !== action.payload);
            });
    },
});

export default todosSlice.reducer;
